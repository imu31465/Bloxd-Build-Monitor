/*! For license information please see 75ii39.302.fdab389a.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  42467: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => GW,
      e: () => kW,
      g: () => Sx
    });
    var eJ, sJ = Object.defineProperty,
      nJ = (JJ, ZJ, cJ) => ((JJ, ZJ, cJ) => ZJ in JJ ? sJ(JJ, ZJ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cJ
      }) : JJ[ZJ] = cJ)(JJ, "symbol" !== typeof ZJ ? ZJ + "" : ZJ, cJ),
      WJ = Object.defineProperty,
      PJ = (JJ, ZJ, cJ) => ((JJ, ZJ, cJ) => ZJ in JJ ? WJ(JJ, ZJ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cJ
      }) : JJ[ZJ] = cJ)(JJ, "symbol" !== typeof ZJ ? ZJ + "" : ZJ, cJ),
      xJ = (JJ => (JJ[JJ.Document = 0] = "Document", JJ[JJ.DocumentType = 1] = "DocumentType", JJ[JJ.Element = 2] = "Element", JJ[JJ.Text = 3] = "Text", JJ[JJ.CDATA = 4] = "CDATA", JJ[JJ.Comment = 5] = "Comment", JJ))(xJ || {});
    const FJ = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      iJ = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      hJ = {},
      SJ = {};

    function RJ(JJ) {
      if (hJ[JJ]) return hJ[JJ];
      const ZJ = globalThis[JJ],
        cJ = ZJ.prototype,
        eJ = JJ in FJ ? FJ[JJ] : void 0,
        sJ = Boolean(eJ && eJ.every((JJ => {
          var ZJ, eJ;
          return Boolean(null == (eJ = null == (ZJ = Object.getOwnPropertyDescriptor(cJ, JJ)) ? void 0 : ZJ.get) ? void 0 : eJ.toString().includes("[native code]"))
        }))),
        nJ = JJ in iJ ? iJ[JJ] : void 0,
        WJ = Boolean(nJ && nJ.every((JJ => {
          var ZJ;
          return "function" === typeof cJ[JJ] && (null == (ZJ = cJ[JJ]) ? void 0 : ZJ.toString().includes("[native code]"))
        })));
      if (sJ && WJ && !globalThis.Zone) return hJ[JJ] = ZJ.prototype, ZJ.prototype;
      try {
        const eJ = document.createElement("iframe");
        eJ.style.display = "none", document.body.appendChild(eJ);
        const sJ = eJ.contentWindow;
        if (!sJ) return ZJ.prototype;
        const nJ = sJ[JJ].prototype;
        if (!nJ) return eJ.remove(), cJ;
        const WJ = navigator.userAgent;
        return WJ.includes("Safari") && !WJ.includes("Chrome") ? (eJ.classList.add("rr-block"), eJ.setAttribute("__rrwebUntaintedMutationObserver", ""), SJ[JJ] = () => eJ.remove()) : eJ.remove(), hJ[JJ] = nJ
      } catch {
        return cJ
      }
    }
    const CJ = {};

    function tJ(JJ, ZJ, cJ) {
      var eJ, sJ;
      const nJ = null == (eJ = CJ[JJ]) ? void 0 : eJ[cJ];
      if (nJ) return nJ.call(ZJ);
      const WJ = RJ(JJ),
        PJ = null == (sJ = Object.getOwnPropertyDescriptor(WJ, cJ)) ? void 0 : sJ.get;
      return PJ ? ((CJ[JJ] || (CJ[JJ] = {}))[cJ] = PJ, PJ.call(ZJ)) : ZJ[cJ]
    }
    const gJ = {};

    function pJ(JJ, ZJ, cJ) {
      const eJ = `${JJ}.${String(cJ)}`;
      if (gJ[eJ]) return gJ[eJ].bind(ZJ);
      const sJ = RJ(JJ)[cJ];
      return "function" !== typeof sJ ? ZJ[cJ] : (gJ[eJ] = sJ, sJ.bind(ZJ))
    }
    let qJ = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (qJ = () => (new Date).getTime());
    const jJ = {
      ownerDocument: function(JJ) {
        return tJ("Node", JJ, "ownerDocument")
      },
      childNodes: function(JJ) {
        return tJ("Node", JJ, "childNodes")
      },
      parentNode: function(JJ) {
        return tJ("Node", JJ, "parentNode")
      },
      parentElement: function(JJ) {
        return tJ("Node", JJ, "parentElement")
      },
      textContent: function(JJ) {
        return tJ("Node", JJ, "textContent")
      },
      firstChild: function(JJ) {
        return tJ("Node", JJ, "firstChild")
      },
      lastChild: function(JJ) {
        return tJ("Node", JJ, "lastChild")
      },
      nextSibling: function(JJ) {
        return tJ("Node", JJ, "nextSibling")
      },
      previousSibling: function(JJ) {
        return tJ("Node", JJ, "previousSibling")
      },
      contains: function(JJ, ZJ) {
        return pJ("Node", JJ, "contains")(ZJ)
      },
      getRootNode: function(JJ) {
        return pJ("Node", JJ, "getRootNode")()
      },
      host: function(JJ) {
        return JJ && "host" in JJ ? tJ("ShadowRoot", JJ, "host") : null
      },
      styleSheets: function(JJ) {
        return JJ.styleSheets
      },
      shadowRoot: function(JJ) {
        return JJ && "shadowRoot" in JJ ? tJ("Element", JJ, "shadowRoot") : null
      },
      querySelector: function(JJ, ZJ) {
        return tJ("Element", JJ, "querySelector")(ZJ)
      },
      querySelectorAll: function(JJ, ZJ) {
        return tJ("Element", JJ, "querySelectorAll")(ZJ)
      },
      nowTimestamp: qJ,
      mutationObserverCtor: function() {
        return [RJ("MutationObserver").constructor, SJ.MutationObserver ?? (() => {})]
      },
      patch: function(JJ, ZJ, cJ) {
        try {
          if (!(ZJ in JJ)) return () => {};
          const eJ = JJ[ZJ],
            sJ = cJ(eJ);
          return "function" === typeof sJ && (sJ.prototype = sJ.prototype || {}, Object.defineProperties(sJ, {
            __rrweb_original__: {
              enumerable: !1,
              value: eJ
            }
          })), JJ[ZJ] = sJ, () => {
            JJ[ZJ] = eJ
          }
        } catch {
          return () => {}
        }
      }
    };

    function IJ(JJ) {
      return JJ.nodeType === JJ.ELEMENT_NODE
    }

    function wJ(JJ) {
      const ZJ = JJ && "host" in JJ && "mode" in JJ && jJ.host(JJ) || null;
      return Boolean(ZJ && "shadowRoot" in ZJ && jJ.shadowRoot(ZJ) === JJ)
    }

    function LJ(JJ) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(JJ)
    }

    function AJ(JJ) {
      try {
        const cJ = JJ.rules || JJ.cssRules;
        if (!cJ) return null;
        let eJ = JJ.href;
        !eJ && JJ.ownerNode && (eJ = JJ.ownerNode.baseURI);
        const sJ = Array.from(cJ, (JJ => bJ(JJ, eJ))).join("");
        return (ZJ = sJ).includes(" background-clip: text;") && !ZJ.includes(" -webkit-background-clip: text;") && (ZJ = ZJ.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), ZJ
      } catch (cJ) {
        return null
      }
      var ZJ
    }

    function bJ(JJ, ZJ) {
      if (function(JJ) {
          return "styleSheet" in JJ
        }(JJ)) {
        let ZJ;
        try {
          ZJ = AJ(JJ.styleSheet) || function(JJ) {
            const {
              cssText: ZJ
            } = JJ;
            if (ZJ.split('"').length < 3) return ZJ;
            const cJ = ["@import", `url(${JSON.stringify(JJ.href)})`];
            return "" === JJ.layerName ? cJ.push("layer") : JJ.layerName && cJ.push(`layer(${JJ.layerName})`), JJ.supportsText && cJ.push(`supports(${JJ.supportsText})`), JJ.media.length && cJ.push(JJ.media.mediaText), cJ.join(" ") + ";"
          }(JJ)
        } catch (cJ) {
          ZJ = JJ.cssText
        }
        return JJ.styleSheet.href ? YJ(ZJ, JJ.styleSheet.href) : ZJ
      } {
        let cJ = JJ.cssText;
        return function(JJ) {
          return "selectorText" in JJ
        }(JJ) && JJ.selectorText.includes(":") && (cJ = function(JJ) {
          const ZJ = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return JJ.replace(ZJ, "$1\\$2")
        }(cJ)), ZJ ? YJ(cJ, ZJ) : cJ
      }
    }
    class EJ {
      constructor() {
        PJ(this, "idNodeMap", new Map), PJ(this, "nodeMetaMap", new WeakMap)
      }
      getId(JJ) {
        var ZJ;
        if (!JJ) return -1;
        return (null == (ZJ = this.getMeta(JJ)) ? void 0 : ZJ.id) ?? -1
      }
      weJ(JJ) {
        return this.idNodeMap.get(JJ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(JJ) {
        return this.nodeMetaMap.get(JJ) || null
      }
      removeNodeFromMap(JJ) {
        const ZJ = this.getId(JJ);
        this.idNodeMap.delete(ZJ), JJ.childNodes && JJ.childNodes.forEach((JJ => this.removeNodeFromMap(JJ)))
      }
      has(JJ) {
        return this.idNodeMap.has(JJ)
      }
      hasNode(JJ) {
        return this.nodeMetaMap.has(JJ)
      }
      add(JJ, ZJ) {
        const cJ = ZJ.id;
        this.idNodeMap.set(cJ, JJ), this.nodeMetaMap.set(JJ, ZJ)
      }
      replace(JJ, ZJ) {
        const cJ = this.weJ(JJ);
        if (cJ) {
          const JJ = this.nodeMetaMap.get(cJ);
          JJ && this.nodeMetaMap.set(ZJ, JJ)
        }
        this.idNodeMap.set(JJ, ZJ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function HJ() {
      return new EJ
    }

    function aJ(JJ) {
      let {
        element: ZJ,
        maskInputOptions: cJ,
        tagName: eJ,
        type: sJ,
        value: nJ,
        maskInputFn: WJ
      } = JJ, PJ = nJ || "";
      const xJ = sJ && vJ(sJ);
      return (cJ[eJ.toLowerCase()] || xJ && cJ[xJ]) && (PJ = WJ ? WJ(PJ, ZJ) : "*".repeat(PJ.length)), PJ
    }

    function vJ(JJ) {
      return JJ.toLowerCase()
    }
    const zJ = "__rrweb_original__";

    function QJ(JJ) {
      const ZJ = JJ.type;
      return JJ.hasAttribute("data-rr-is-password") ? "password" : ZJ ? vJ(ZJ) : null
    }

    function VJ(JJ, ZJ) {
      let cJ;
      try {
        cJ = new URL(JJ, ZJ ?? window.location.href)
      } catch (sJ) {
        return null
      }
      const eJ = cJ.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == eJ ? void 0 : eJ[1]) ?? null
    }
    const GJ = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      kJ = /^(?:[a-z+]+:)?\/\//i,
      dJ = /^www\..*/i,
      MJ = /^(data:)([^,]*),(.*)/i;

    function YJ(JJ, ZJ) {
      return (JJ || "").replace(GJ, ((JJ, cJ, eJ, sJ, nJ, WJ) => {
        const PJ = eJ || nJ || WJ,
          xJ = cJ || sJ || "";
        if (!PJ) return JJ;
        if (kJ.test(PJ) || dJ.test(PJ)) return `url(${xJ}${PJ}${xJ})`;
        if (MJ.test(PJ)) return `url(${xJ}${PJ}${xJ})`;
        if ("/" === PJ[0]) return `url(${xJ}${function(JJ){let ZJ="";return ZJ=JJ.indexOf("//")>-1?JJ.split("/").slice(0,3).join("/"):JJ.split("/")[0],ZJ=ZJ.split("?")[0],ZJ}(ZJ)+PJ}${xJ})`;
        const FJ = PJ.split("#")[0],
          iJ = PJ.substring(FJ.length),
          hJ = ZJ.split("#")[0].split("/"),
          SJ = FJ.split("/");
        hJ.pop();
        for (const ZJ of SJ) "." !== ZJ && (".." === ZJ ? hJ.pop() : hJ.push(ZJ));
        return `url(${xJ}${hJ.join("/")}${iJ}${xJ})`
      }))
    }
    const uJ = "(?:/\\*[^*]*\\*/)|[\\s;]",
      OJ = new RegExp(`${uJ}|\\b(0)px?`, "g"),
      KJ = new RegExp(uJ, "g");

    function lJ(JJ) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? JJ.replace(KJ, "") : JJ.replace(OJ, "$1")
    }

    function NJ(JJ, ZJ) {
      return function(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const eJ = Array.from(ZJ.childNodes),
          sJ = [];
        let nJ = 0;
        if (eJ.length > 1 && JJ && "string" === typeof JJ) {
          let ZJ = lJ(JJ, cJ);
          const WJ = ZJ.length / JJ.length;
          for (let PJ = 1; PJ < eJ.length; PJ++)
            if (eJ[PJ].textContent && "string" === typeof eJ[PJ].textContent) {
              const xJ = lJ(eJ[PJ].textContent, cJ),
                FJ = 100;
              let iJ = 3;
              for (; iJ < xJ.length && (xJ[iJ].match(/[a-zA-Z0-9]/) || -1 !== xJ.indexOf(xJ.substring(0, iJ), 1)); iJ++);
              for (; iJ < xJ.length; iJ++) {
                let hJ = xJ.substring(0, iJ),
                  SJ = ZJ.split(hJ),
                  RJ = -1;
                if (2 === SJ.length) RJ = SJ[0].length;
                else if (SJ.length > 2 && "" === SJ[0] && "" !== eJ[PJ - 1].textContent) RJ = ZJ.indexOf(hJ, 1);
                else if (1 === SJ.length) {
                  if (hJ = hJ.substring(0, hJ.length - 1), SJ = ZJ.split(hJ), SJ.length <= 1) return sJ.push(JJ), sJ;
                  iJ = FJ + 1
                } else iJ === xJ.length - 1 && (RJ = ZJ.indexOf(hJ));
                if (SJ.length >= 2 && iJ > FJ) {
                  const JJ = eJ[PJ - 1].textContent;
                  if (JJ && "string" === typeof JJ) {
                    const cJ = lJ(JJ).length;
                    RJ = ZJ.indexOf(hJ, cJ)
                  } - 1 === RJ && (RJ = SJ[0].length)
                }
                if (-1 !== RJ) {
                  let PJ = Math.floor(RJ / WJ);
                  for (; PJ > 0 && PJ < JJ.length;) {
                    if (nJ += 1, nJ > 50 * eJ.length) return sJ.push(JJ), sJ;
                    const xJ = lJ(JJ.substring(0, PJ), cJ);
                    if (xJ.length === RJ) {
                      sJ.push(JJ.substring(0, PJ)), JJ = JJ.substring(PJ), ZJ = ZJ.substring(RJ);
                      break
                    }
                    xJ.length < RJ ? PJ += Math.max(1, Math.floor((RJ - xJ.length) / WJ)) : PJ -= Math.max(1, Math.floor((xJ.length - RJ) * WJ))
                  }
                  break
                }
              }
            }
        }
        return sJ.push(JJ), sJ
      }(JJ, ZJ).join("/* rr_split */")
    }
    let yJ = 1;
    const DJ = new RegExp("[^a-z0-9-_:]");

    function BJ() {
      return yJ++
    }
    let rJ, mJ;
    const fJ = /^[^ \t\n\r\u000c]+/,
      XJ = /^[, \t\n\r\u000c]+/;
    const UJ = new WeakMap;

    function TJ(JJ, ZJ) {
      return ZJ && "" !== ZJ.trim() ? JZ(JJ, ZJ) : ZJ
    }

    function oJ(JJ) {
      return Boolean("svg" === JJ.tagName || JJ.ownerSVGElement)
    }

    function JZ(JJ, ZJ) {
      let cJ = UJ.get(JJ);
      if (cJ || (cJ = JJ.createElement("a"), UJ.set(JJ, cJ)), ZJ) {
        if (ZJ.startsWith("blob:") || ZJ.startsWith("data:")) return ZJ
      } else ZJ = "";
      return cJ.setAttribute("href", ZJ), cJ.href
    }

    function ZZ(JJ, ZJ, cJ, eJ) {
      return eJ ? "src" === cJ || "href" === cJ && ("use" !== ZJ || "#" !== eJ[0]) || "xlink:href" === cJ && "#" !== eJ[0] || "background" === cJ && ["table", "td", "th"].includes(ZJ) ? TJ(JJ, eJ) : "srcset" === cJ ? function(JJ, ZJ) {
        if ("" === ZJ.trim()) return ZJ;
        let cJ = 0;

        function eJ(JJ) {
          let eJ;
          const sJ = JJ.exec(ZJ.substring(cJ));
          return sJ ? (eJ = sJ[0], cJ += eJ.length, eJ) : ""
        }
        const sJ = [];
        for (; eJ(XJ), !(cJ >= ZJ.length);) {
          let nJ = eJ(fJ);
          if ("," === nJ.slice(-1)) nJ = TJ(JJ, nJ.substring(0, nJ.length - 1)), sJ.push(nJ);
          else {
            let eJ = "";
            nJ = TJ(JJ, nJ);
            let WJ = !1;
            for (;;) {
              const JJ = ZJ.charAt(cJ);
              if ("" === JJ) {
                sJ.push((nJ + eJ).trim());
                break
              }
              if (WJ) ")" === JJ && (WJ = !1);
              else {
                if ("," === JJ) {
                  cJ += 1, sJ.push((nJ + eJ).trim());
                  break
                }
                "(" === JJ && (WJ = !0)
              }
              eJ += JJ, cJ += 1
            }
          }
        }
        return sJ.join(", ")
      }(JJ, eJ) : "style" === cJ ? YJ(eJ, JZ(JJ)) : "object" === ZJ && "data" === cJ ? TJ(JJ, eJ) : eJ : eJ
    }

    function cZ(JJ, ZJ, cJ) {
      return ["video", "audio"].includes(JJ) && "autoplay" === vJ(ZJ)
    }

    function eZ(JJ, ZJ, cJ) {
      if (!JJ) return !1;
      if (JJ.nodeType !== JJ.ELEMENT_NODE) return !!cJ && eZ(jJ.parentNode(JJ), ZJ, cJ);
      for (let eJ = JJ.classList.length; eJ--;) {
        const cJ = JJ.classList[eJ];
        if (ZJ.test(cJ)) return !0
      }
      return !!cJ && eZ(jJ.parentNode(JJ), ZJ, cJ)
    }

    function sZ(JJ, ZJ, cJ, eJ) {
      let sJ;
      if (IJ(JJ)) {
        if (sJ = JJ, !jJ.childNodes(sJ).length) return !1
      } else {
        if (null === jJ.parentElement(JJ)) return !1;
        sJ = jJ.parentElement(JJ)
      }
      try {
        if ("string" === typeof ZJ) {
          if (eJ) {
            if (sJ.closest(`.${ZJ}`)) return !0
          } else if (sJ.classList.contains(ZJ)) return !0
        } else if (eZ(sJ, ZJ, eJ)) return !0;
        if (cJ)
          if (eJ) {
            if (sJ.closest(cJ)) return !0
          } else if (sJ.matches(cJ)) return !0
      } catch (nJ) {}
      return !1
    }

    function nZ(JJ, ZJ) {
      const {
        doc: cJ,
        mirror: eJ,
        blockClass: sJ,
        blockSelector: nJ,
        needsMask: WJ,
        inlineStylesheet: PJ,
        maskInputOptions: FJ = {},
        maskTextFn: iJ,
        maskInputFn: hJ,
        dataURLOptions: SJ = {},
        inlineImages: RJ,
        recordCanvas: CJ,
        keepIframeSrcFn: tJ,
        newlyAddedElement: gJ = !1,
        cssCaptured: pJ = !1
      } = ZJ, qJ = function(JJ, ZJ) {
        if (!ZJ.hasNode(JJ)) return;
        const cJ = ZJ.getId(JJ);
        return 1 === cJ ? void 0 : cJ
      }(cJ, eJ);
      switch (JJ.nodeType) {
        case JJ.DOCUMENT_NODE:
          return "CSS1Compat" !== JJ.compatMode ? {
            type: xJ.Document,
            childNodes: [],
            compatMode: JJ.compatMode
          } : {
            type: xJ.Document,
            childNodes: []
          };
        case JJ.DOCUMENT_TYPE_NODE:
          return {
            type: xJ.DocumentType, name: JJ.name, publicId: JJ.publicId, systemId: JJ.systemId, rootId: qJ
          };
        case JJ.ELEMENT_NODE:
          return function(JJ, ZJ) {
            const {
              doc: cJ,
              blockClass: eJ,
              blockSelector: sJ,
              inlineStylesheet: nJ,
              maskInputOptions: WJ = {},
              maskInputFn: PJ,
              dataURLOptions: FJ = {},
              inlineImages: iJ,
              recordCanvas: hJ,
              keepIframeSrcFn: SJ,
              newlyAddedElement: RJ = !1,
              rootId: CJ
            } = ZJ, tJ = function(JJ, ZJ, cJ) {
              try {
                if ("string" === typeof ZJ) {
                  if (JJ.classList.contains(ZJ)) return !0
                } else
                  for (let cJ = JJ.classList.length; cJ--;) {
                    const eJ = JJ.classList[cJ];
                    if (ZJ.test(eJ)) return !0
                  }
                if (cJ) return JJ.matches(cJ)
              } catch (eJ) {}
              return !1
            }(JJ, eJ, sJ), gJ = function(JJ) {
              if (JJ instanceof HTMLFormElement) return "form";
              const ZJ = vJ(JJ.tagName);
              return DJ.test(ZJ) ? "div" : ZJ
            }(JJ);
            let pJ = {};
            const qJ = JJ.attributes.length;
            for (let xJ = 0; xJ < qJ; xJ++) {
              const ZJ = JJ.attributes[xJ];
              cZ(gJ, ZJ.name, ZJ.value) || (pJ[ZJ.name] = ZZ(cJ, gJ, vJ(ZJ.name), ZJ.value))
            }
            if ("link" === gJ && nJ) {
              const ZJ = Array.from(cJ.styleSheets).find((ZJ => ZJ.href === JJ.href));
              let eJ = null;
              ZJ && (eJ = AJ(ZJ)), eJ && (delete pJ.rel, delete pJ.href, pJ._cssText = eJ)
            }
            if ("style" === gJ && JJ.sheet) {
              let ZJ = AJ(JJ.sheet);
              ZJ && (JJ.childNodes.length > 1 && (ZJ = NJ(ZJ, JJ)), pJ._cssText = ZJ)
            }
            if (["input", "textarea", "select"].includes(gJ)) {
              const ZJ = JJ.value,
                cJ = JJ.checked;
              "radio" !== pJ.type && "checkbox" !== pJ.type && "submit" !== pJ.type && "button" !== pJ.type && ZJ ? pJ.value = aJ({
                element: JJ,
                type: QJ(JJ),
                tagName: gJ,
                value: ZJ,
                maskInputOptions: WJ,
                maskInputFn: PJ
              }) : cJ && (pJ.checked = cJ)
            }
            "option" === gJ && (JJ.selected && !WJ.select ? pJ.selected = !0 : delete pJ.selected);
            "dialog" === gJ && JJ.open && (pJ.rr_open_mode = JJ.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === gJ && hJ)
              if ("2d" === JJ.__context)(function(JJ) {
                const ZJ = JJ.getContext("2d");
                if (!ZJ) return !0;
                for (let cJ = 0; cJ < JJ.width; cJ += 50)
                  for (let eJ = 0; eJ < JJ.height; eJ += 50) {
                    const sJ = ZJ.getImageData,
                      nJ = zJ in sJ ? sJ[zJ] : sJ;
                    if (new Uint32Array(nJ.call(ZJ, cJ, eJ, Math.min(50, JJ.width - cJ), Math.min(50, JJ.height - eJ)).data.buffer).some((JJ => 0 !== JJ))) return !1
                  }
                return !0
              })(JJ) || (pJ.rr_dataURL = JJ.toDataURL(FJ.type, FJ.quality));
              else if (!("__context" in JJ)) {
              const ZJ = JJ.toDataURL(FJ.type, FJ.quality),
                eJ = cJ.createElement("canvas");
              eJ.width = JJ.width, eJ.height = JJ.height;
              ZJ !== eJ.toDataURL(FJ.type, FJ.quality) && (pJ.rr_dataURL = ZJ)
            }
            if ("img" === gJ && iJ) {
              rJ || (rJ = cJ.createElement("canvas"), mJ = rJ.getContext("2d"));
              const ZJ = JJ,
                eJ = ZJ.currentSrc || ZJ.getAttribute("src") || "<unknown-src>",
                sJ = ZJ.crossOrigin,
                nJ = () => {
                  ZJ.removeEventListener("load", nJ);
                  try {
                    rJ.width = ZJ.naturalWidth, rJ.height = ZJ.naturalHeight, mJ.drawImage(ZJ, 0, 0), pJ.rr_dataURL = rJ.toDataURL(FJ.type, FJ.quality)
                  } catch (JJ) {
                    if ("anonymous" !== ZJ.crossOrigin) return ZJ.crossOrigin = "anonymous", void(ZJ.complete && 0 !== ZJ.naturalWidth ? nJ() : ZJ.addEventListener("load", nJ));
                    console.warn(`Cannot inline img src=${eJ}! Error: ${JJ}`)
                  }
                  "anonymous" === ZJ.crossOrigin && (sJ ? pJ.crossOrigin = sJ : ZJ.removeAttribute("crossorigin"))
                };
              ZJ.complete && 0 !== ZJ.naturalWidth ? nJ() : ZJ.addEventListener("load", nJ)
            }
            if (["audio", "video"].includes(gJ)) {
              const ZJ = pJ;
              ZJ.rr_mediaState = JJ.paused ? "paused" : "played", ZJ.rr_mediaCurrentTime = JJ.currentTime, ZJ.rr_mediaPlaybackRate = JJ.playbackRate, ZJ.rr_mediaMuted = JJ.muted, ZJ.rr_mediaLoop = JJ.loop, ZJ.rr_mediaVolume = JJ.volume
            }
            RJ || (JJ.scrollLeft && (pJ.rr_scrollLeft = JJ.scrollLeft), JJ.scrollTop && (pJ.rr_scrollTop = JJ.scrollTop));
            if (tJ) {
              const {
                width: ZJ,
                height: cJ
              } = JJ.getBoundingClientRect();
              pJ = {
                class: pJ.class,
                rr_width: `${ZJ}px`,
                rr_height: `${cJ}px`
              }
            }
            "iframe" !== gJ || SJ(pJ.src) || (JJ.contentDocument || (pJ.rr_src = pJ.src), delete pJ.src);
            let jJ;
            try {
              customElements.get(gJ) && (jJ = !0)
            } catch (IJ) {}
            return {
              type: xJ.Element,
              tagName: gJ,
              attributes: pJ,
              childNodes: [],
              isSVG: oJ(JJ) || void 0,
              needBlock: tJ,
              rootId: CJ,
              isCustom: jJ
            }
          }(JJ, {
            doc: cJ,
            blockClass: sJ,
            blockSelector: nJ,
            inlineStylesheet: PJ,
            maskInputOptions: FJ,
            maskInputFn: hJ,
            dataURLOptions: SJ,
            inlineImages: RJ,
            recordCanvas: CJ,
            keepIframeSrcFn: tJ,
            newlyAddedElement: gJ,
            rootId: qJ
          });
        case JJ.TEXT_NODE:
          return function(JJ, ZJ) {
            const {
              needsMask: cJ,
              maskTextFn: eJ,
              rootId: sJ,
              cssCaptured: nJ
            } = ZJ, WJ = jJ.parentNode(JJ), PJ = WJ && WJ.tagName;
            let FJ = "";
            const iJ = "STYLE" === PJ || void 0,
              hJ = "SCRIPT" === PJ || void 0;
            hJ ? FJ = "SCRIPT_PLACEHOLDER" : nJ || (FJ = jJ.textContent(JJ), iJ && FJ && (FJ = YJ(FJ, JZ(ZJ.doc))));
            !iJ && !hJ && FJ && cJ && (FJ = eJ ? eJ(FJ, jJ.parentElement(JJ)) : FJ.replace(/[\S]/g, "*"));
            return {
              type: xJ.Text,
              textContent: FJ || "",
              rootId: sJ
            }
          }(JJ, {
            doc: cJ,
            needsMask: WJ,
            maskTextFn: iJ,
            rootId: qJ,
            cssCaptured: pJ
          });
        case JJ.CDATA_SECTION_NODE:
          return {
            type: xJ.CDATA, textContent: "", rootId: qJ
          };
        case JJ.COMMENT_NODE:
          return {
            type: xJ.Comment, textContent: jJ.textContent(JJ) || "", rootId: qJ
          };
        default:
          return !1
      }
    }

    function WZ(JJ) {
      return void 0 === JJ || null === JJ ? "" : JJ.toLowerCase()
    }

    function PZ(JJ) {
      return !0 === JJ || "all" === JJ ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === JJ,
        headMetaDescKeywords: "all" === JJ,
        headTitleMutations: "all" === JJ
      } : JJ || {}
    }

    function xZ(JJ, ZJ) {
      const {
        doc: cJ,
        mirror: eJ,
        blockClass: sJ,
        blockSelector: nJ,
        maskTextClass: WJ,
        maskTextSelector: PJ,
        skipChild: FJ = !1,
        inlineStylesheet: iJ = !0,
        maskInputOptions: hJ = {},
        maskTextFn: SJ,
        maskInputFn: RJ,
        slimDOMOptions: CJ,
        dataURLOptions: tJ = {},
        inlineImages: gJ = !1,
        recordCanvas: pJ = !1,
        onSerialize: qJ,
        onIframeLoad: AJ,
        iframeLoadTimeout: bJ = 5e3,
        onStylesheetLoad: EJ,
        stylesheetLoadTimeout: HJ = 5e3,
        keepIframeSrcFn: aJ = () => !1,
        newlyAddedElement: vJ = !1,
        cssCaptured: zJ = !1
      } = ZJ;
      let {
        needsMask: QJ
      } = ZJ, {
        preserveWhiteSpace: GJ = !0
      } = ZJ;
      if (!QJ) {
        QJ = sZ(JJ, WJ, PJ, void 0 === QJ)
      }
      const kJ = nZ(JJ, {
        doc: cJ,
        mirror: eJ,
        blockClass: sJ,
        blockSelector: nJ,
        needsMask: QJ,
        inlineStylesheet: iJ,
        maskInputOptions: hJ,
        maskTextFn: SJ,
        maskInputFn: RJ,
        dataURLOptions: tJ,
        inlineImages: gJ,
        recordCanvas: pJ,
        keepIframeSrcFn: aJ,
        newlyAddedElement: vJ,
        cssCaptured: zJ
      });
      if (!kJ) return console.warn(JJ, "not serialized"), null;
      let dJ;
      dJ = eJ.hasNode(JJ) ? eJ.getId(JJ) : function(JJ, ZJ) {
        if (ZJ.comment && JJ.type === xJ.Comment) return !0;
        if (JJ.type === xJ.Element) {
          if (ZJ.script && ("script" === JJ.tagName || "link" === JJ.tagName && ("preload" === JJ.attributes.rel && "script" === JJ.attributes.as || "modulepreload" === JJ.attributes.rel) || "link" === JJ.tagName && "prefetch" === JJ.attributes.rel && "string" === typeof JJ.attributes.href && "js" === VJ(JJ.attributes.href))) return !0;
          if (ZJ.headFavicon && ("link" === JJ.tagName && "shortcut icon" === JJ.attributes.rel || "meta" === JJ.tagName && (WZ(JJ.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === WZ(JJ.attributes.name) || "icon" === WZ(JJ.attributes.rel) || "apple-touch-icon" === WZ(JJ.attributes.rel) || "shortcut icon" === WZ(JJ.attributes.rel)))) return !0;
          if ("meta" === JJ.tagName) {
            if (ZJ.headMetaDescKeywords && WZ(JJ.attributes.name).match(/^description|keywords$/)) return !0;
            if (ZJ.headMetaSocial && (WZ(JJ.attributes.property).match(/^(og|twitter|fb):/) || WZ(JJ.attributes.name).match(/^(og|twitter):/) || "pinterest" === WZ(JJ.attributes.name))) return !0;
            if (ZJ.headMetaRobots && ("robots" === WZ(JJ.attributes.name) || "googlebot" === WZ(JJ.attributes.name) || "bingbot" === WZ(JJ.attributes.name))) return !0;
            if (ZJ.headMetaHttpEquiv && void 0 !== JJ.attributes["http-equiv"]) return !0;
            if (ZJ.headMetaAuthorship && ("author" === WZ(JJ.attributes.name) || "generator" === WZ(JJ.attributes.name) || "framework" === WZ(JJ.attributes.name) || "publisher" === WZ(JJ.attributes.name) || "progid" === WZ(JJ.attributes.name) || WZ(JJ.attributes.property).match(/^article:/) || WZ(JJ.attributes.property).match(/^product:/))) return !0;
            if (ZJ.headMetaVerification && ("google-site-verification" === WZ(JJ.attributes.name) || "yandex-verification" === WZ(JJ.attributes.name) || "csrf-token" === WZ(JJ.attributes.name) || "p:domain_verify" === WZ(JJ.attributes.name) || "verify-v1" === WZ(JJ.attributes.name) || "verification" === WZ(JJ.attributes.name) || "shopify-checkout-api-token" === WZ(JJ.attributes.name))) return !0
          }
        }
        return !1
      }(kJ, CJ) || !GJ && kJ.type === xJ.Text && !kJ.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : BJ();
      const MJ = Object.assign(kJ, {
        id: dJ
      });
      if (eJ.add(JJ, MJ), -2 === dJ) return null;
      qJ && qJ(JJ);
      let YJ = !FJ;
      if (MJ.type === xJ.Element) {
        YJ = YJ && !MJ.needBlock, delete MJ.needBlock;
        const ZJ = jJ.shadowRoot(JJ);
        ZJ && LJ(ZJ) && (MJ.isShadowHost = !0)
      }
      if ((MJ.type === xJ.Document || MJ.type === xJ.Element) && YJ) {
        CJ.headWhitespace && MJ.type === xJ.Element && "head" === MJ.tagName && (GJ = !1);
        const ZJ = {
          doc: cJ,
          mirror: eJ,
          blockClass: sJ,
          blockSelector: nJ,
          needsMask: QJ,
          maskTextClass: WJ,
          maskTextSelector: PJ,
          skipChild: FJ,
          inlineStylesheet: iJ,
          maskInputOptions: hJ,
          maskTextFn: SJ,
          maskInputFn: RJ,
          slimDOMOptions: CJ,
          dataURLOptions: tJ,
          inlineImages: gJ,
          recordCanvas: pJ,
          preserveWhiteSpace: GJ,
          onSerialize: qJ,
          onIframeLoad: AJ,
          iframeLoadTimeout: bJ,
          onStylesheetLoad: EJ,
          stylesheetLoadTimeout: HJ,
          keepIframeSrcFn: aJ,
          cssCaptured: !1
        };
        if (MJ.type === xJ.Element && "textarea" === MJ.tagName && void 0 !== MJ.attributes.value);
        else {
          MJ.type === xJ.Element && void 0 !== MJ.attributes._cssText && "string" === typeof MJ.attributes._cssText && (ZJ.cssCaptured = !0);
          for (const cJ of Array.from(jJ.childNodes(JJ))) {
            const JJ = xZ(cJ, ZJ);
            JJ && MJ.childNodes.push(JJ)
          }
        }
        let wJ = null;
        if (IJ(JJ) && (wJ = jJ.shadowRoot(JJ)))
          for (const JJ of Array.from(jJ.childNodes(wJ))) {
            const cJ = xZ(JJ, ZJ);
            cJ && (LJ(wJ) && (cJ.isShadow = !0), MJ.childNodes.push(cJ))
          }
      }
      const uJ = jJ.parentNode(JJ);
      return uJ && wJ(uJ) && LJ(uJ) && (MJ.isShadow = !0), MJ.type === xJ.Element && "iframe" === MJ.tagName && function(JJ, ZJ, cJ) {
        const eJ = JJ.contentWindow;
        if (!eJ) return;
        let sJ, nJ = !1;
        try {
          sJ = eJ.document.readyState
        } catch (PJ) {
          return
        }
        if ("complete" !== sJ) {
          const eJ = setTimeout((() => {
            nJ || (ZJ(), nJ = !0)
          }), cJ);
          return void JJ.addEventListener("load", (() => {
            clearTimeout(eJ), nJ = !0, ZJ()
          }))
        }
        const WJ = "about:blank";
        if (eJ.location.href !== WJ || JJ.src === WJ || "" === JJ.src) return setTimeout(ZJ, 0), JJ.addEventListener("load", ZJ);
        JJ.addEventListener("load", ZJ)
      }(JJ, (() => {
        const ZJ = JJ.contentDocument;
        if (ZJ && AJ) {
          const cJ = xZ(ZJ, {
            doc: ZJ,
            mirror: eJ,
            blockClass: sJ,
            blockSelector: nJ,
            needsMask: QJ,
            maskTextClass: WJ,
            maskTextSelector: PJ,
            skipChild: !1,
            inlineStylesheet: iJ,
            maskInputOptions: hJ,
            maskTextFn: SJ,
            maskInputFn: RJ,
            slimDOMOptions: CJ,
            dataURLOptions: tJ,
            inlineImages: gJ,
            recordCanvas: pJ,
            preserveWhiteSpace: GJ,
            onSerialize: qJ,
            onIframeLoad: AJ,
            iframeLoadTimeout: bJ,
            onStylesheetLoad: EJ,
            stylesheetLoadTimeout: HJ,
            keepIframeSrcFn: aJ
          });
          cJ && AJ(JJ, cJ)
        }
      }), bJ), MJ.type === xJ.Element && "link" === MJ.tagName && "string" === typeof MJ.attributes.rel && ("stylesheet" === MJ.attributes.rel || "preload" === MJ.attributes.rel && "string" === typeof MJ.attributes.href && "css" === VJ(MJ.attributes.href)) && function(JJ, ZJ, cJ) {
        let eJ, sJ = !1;
        try {
          eJ = JJ.sheet
        } catch (WJ) {
          return
        }
        if (eJ) return;
        const nJ = setTimeout((() => {
          sJ || (ZJ(), sJ = !0)
        }), cJ);
        JJ.addEventListener("load", (() => {
          clearTimeout(nJ), sJ = !0, ZJ()
        }))
      }(JJ, (() => {
        if (EJ) {
          const ZJ = xZ(JJ, {
            doc: cJ,
            mirror: eJ,
            blockClass: sJ,
            blockSelector: nJ,
            needsMask: QJ,
            maskTextClass: WJ,
            maskTextSelector: PJ,
            skipChild: !1,
            inlineStylesheet: iJ,
            maskInputOptions: hJ,
            maskTextFn: SJ,
            maskInputFn: RJ,
            slimDOMOptions: CJ,
            dataURLOptions: tJ,
            inlineImages: gJ,
            recordCanvas: pJ,
            preserveWhiteSpace: GJ,
            onSerialize: qJ,
            onIframeLoad: AJ,
            iframeLoadTimeout: bJ,
            onStylesheetLoad: EJ,
            stylesheetLoadTimeout: HJ,
            keepIframeSrcFn: aJ
          });
          ZJ && EJ(JJ, ZJ)
        }
      }), HJ), MJ
    }
    const FZ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      iZ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(JJ) {
            JJ.params.match(FZ) && (JJ.params = JJ.params.replace(FZ, "$1-$2"))
          }
        })
      },
      hZ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const JJ = [];
          return {
            Rule: function(ZJ) {
              -1 === JJ.indexOf(ZJ) && (JJ.push(ZJ), ZJ.selectors.forEach((function(JJ) {
                JJ.includes(":hover") && (ZJ.selector += ",\n" + JJ.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function SZ(JJ) {
      return JJ && JJ.__esModule && Object.prototype.hasOwnProperty.call(JJ, "default") ? JJ.default : JJ
    }

    function RZ(JJ) {
      if (JJ.__esModule) return JJ;
      var ZJ = JJ.default;
      if ("function" == typeof ZJ) {
        var cJ = function JJ() {
          return this instanceof JJ ? Reflect.construct(ZJ, arguments, this.constructor) : ZJ.apply(this, arguments)
        };
        cJ.prototype = ZJ.prototype
      } else cJ = {};
      return Object.defineProperty(cJ, "__esModule", {
        value: !0
      }), Object.keys(JJ).forEach((function(ZJ) {
        var eJ = Object.getOwnPropertyDescriptor(JJ, ZJ);
        Object.defineProperty(cJ, ZJ, eJ.get ? eJ : {
          enumerable: !0,
          get: function() {
            return JJ[ZJ]
          }
        })
      })), cJ
    }
    var CZ, tZ = {
      exports: {}
    };

    function gZ() {
      if (CZ) return tZ.exports;
      CZ = 1;
      var JJ = String,
        ZJ = function() {
          return {
            isColorSupported: !1,
            reset: JJ,
            bold: JJ,
            dim: JJ,
            italic: JJ,
            underline: JJ,
            inverse: JJ,
            hidden: JJ,
            strikethrough: JJ,
            black: JJ,
            red: JJ,
            green: JJ,
            yellow: JJ,
            blue: JJ,
            magenta: JJ,
            cyan: JJ,
            white: JJ,
            gray: JJ,
            bgBlack: JJ,
            bgRed: JJ,
            bgGreen: JJ,
            bgYellow: JJ,
            bgBlue: JJ,
            bgMagenta: JJ,
            bgCyan: JJ,
            bgWhite: JJ
          }
        };
      return tZ.exports = ZJ(), tZ.exports.createColors = ZJ, tZ.exports
    }
    const pZ = RZ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var qZ, jZ;

    function IZ() {
      if (jZ) return qZ;
      jZ = 1;
      let JJ = gZ(),
        ZJ = pZ;
      class cJ extends Error {
        constructor(JJ, ZJ, eJ, sJ, nJ, WJ) {
          super(JJ), this.name = "CssSyntaxError", this.reason = JJ, nJ && (this.file = nJ), sJ && (this.source = sJ), WJ && (this.plugin = WJ), "undefined" !== typeof ZJ && "undefined" !== typeof eJ && ("number" === typeof ZJ ? (this.line = ZJ, this.column = eJ) : (this.line = ZJ.line, this.column = ZJ.column, this.endLine = eJ.line, this.endColumn = eJ.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, cJ)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(cJ) {
          if (!this.source) return "";
          let eJ = this.source;
          null == cJ && (cJ = JJ.isColorSupported), ZJ && cJ && (eJ = ZJ(eJ));
          let sJ, nJ, WJ = eJ.split(/\r?\n/),
            PJ = Math.max(this.line - 3, 0),
            xJ = Math.min(this.line + 2, WJ.length),
            FJ = String(xJ).length;
          if (cJ) {
            let {
              bold: ZJ,
              gray: cJ,
              red: eJ
            } = JJ.createColors(!0);
            sJ = JJ => ZJ(eJ(JJ)), nJ = JJ => cJ(JJ)
          } else sJ = nJ = JJ => JJ;
          return WJ.slice(PJ, xJ).map(((JJ, ZJ) => {
            let cJ = PJ + 1 + ZJ,
              eJ = " " + (" " + cJ).slice(-FJ) + " | ";
            if (cJ === this.line) {
              let ZJ = nJ(eJ.replace(/\d/g, " ")) + JJ.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sJ(">") + nJ(eJ) + JJ + "\n " + ZJ + sJ("^")
            }
            return " " + nJ(eJ) + JJ
          })).join("\n")
        }
        toString() {
          let JJ = this.showSourceCode();
          return JJ && (JJ = "\n\n" + JJ + "\n"), this.name + ": " + this.message + JJ
        }
      }
      return qZ = cJ, cJ.default = cJ, qZ
    }
    var wZ, LZ, AZ, bZ, EZ, HZ, aZ, vZ, zZ, QZ, VZ, GZ, kZ, dZ, MZ, YZ, uZ, OZ, KZ, lZ, NZ, yZ, DZ, BZ, rZ, mZ, fZ, XZ, UZ, TZ, oZ, Jc, Zc, cc, ec, sc, nc, Wc, Pc, xc, Fc, ic, hc, Sc, Rc, Cc, tc, gc, pc, qc, jc, Ic, wc, Lc = {};

    function Ac() {
      return wZ || (wZ = 1, Lc.isClean = Symbol("isClean"), Lc.my = Symbol("my")), Lc
    }

    function bc() {
      if (AZ) return LZ;
      AZ = 1;
      const JJ = {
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
      class ZJ {
        constructor(JJ) {
          this.builder = JJ
        }
        atrule(JJ, ZJ) {
          let cJ = "@" + JJ.name,
            eJ = JJ.params ? this.rawValue(JJ, "params") : "";
          if ("undefined" !== typeof JJ.raws.afterName ? cJ += JJ.raws.afterName : eJ && (cJ += " "), JJ.nodes) this.block(JJ, cJ + eJ);
          else {
            let sJ = (JJ.raws.between || "") + (ZJ ? ";" : "");
            this.builder(cJ + eJ + sJ, JJ)
          }
        }
        beforeAfter(JJ, ZJ) {
          let cJ;
          cJ = "decl" === JJ.type ? this.raw(JJ, null, "beforeDecl") : "comment" === JJ.type ? this.raw(JJ, null, "beforeComment") : "before" === ZJ ? this.raw(JJ, null, "beforeRule") : this.raw(JJ, null, "beforeClose");
          let eJ = JJ.parent,
            sJ = 0;
          for (; eJ && "root" !== eJ.type;) sJ += 1, eJ = eJ.parent;
          if (cJ.includes("\n")) {
            let ZJ = this.raw(JJ, null, "indent");
            if (ZJ.length)
              for (let JJ = 0; JJ < sJ; JJ++) cJ += ZJ
          }
          return cJ
        }
        block(JJ, ZJ) {
          let cJ, eJ = this.raw(JJ, "between", "beforeOpen");
          this.builder(ZJ + eJ + "{", JJ, "start"), JJ.nodes && JJ.nodes.length ? (this.body(JJ), cJ = this.raw(JJ, "after")) : cJ = this.raw(JJ, "after", "emptyBody"), cJ && this.builder(cJ), this.builder("}", JJ, "end")
        }
        body(JJ) {
          let ZJ = JJ.nodes.length - 1;
          for (; ZJ > 0 && "comment" === JJ.nodes[ZJ].type;) ZJ -= 1;
          let cJ = this.raw(JJ, "semicolon");
          for (let eJ = 0; eJ < JJ.nodes.length; eJ++) {
            let sJ = JJ.nodes[eJ],
              nJ = this.raw(sJ, "before");
            nJ && this.builder(nJ), this.stringify(sJ, ZJ !== eJ || cJ)
          }
        }
        comment(JJ) {
          let ZJ = this.raw(JJ, "left", "commentLeft"),
            cJ = this.raw(JJ, "right", "commentRight");
          this.builder("/*" + ZJ + JJ.text + cJ + "*/", JJ)
        }
        decl(JJ, ZJ) {
          let cJ = this.raw(JJ, "between", "colon"),
            eJ = JJ.prop + cJ + this.rawValue(JJ, "value");
          JJ.important && (eJ += JJ.raws.important || " !important"), ZJ && (eJ += ";"), this.builder(eJ, JJ)
        }
        document(JJ) {
          this.body(JJ)
        }
        raw(ZJ, cJ, eJ) {
          let sJ;
          if (eJ || (eJ = cJ), cJ && (sJ = ZJ.raws[cJ], "undefined" !== typeof sJ)) return sJ;
          let nJ = ZJ.parent;
          if ("before" === eJ) {
            if (!nJ || "root" === nJ.type && nJ.first === ZJ) return "";
            if (nJ && "document" === nJ.type) return ""
          }
          if (!nJ) return JJ[eJ];
          let WJ = ZJ.root();
          if (WJ.rawCache || (WJ.rawCache = {}), "undefined" !== typeof WJ.rawCache[eJ]) return WJ.rawCache[eJ];
          if ("before" === eJ || "after" === eJ) return this.beforeAfter(ZJ, eJ);
          {
            let JJ = "raw" + ((PJ = eJ)[0].toUpperCase() + PJ.slice(1));
            this[JJ] ? sJ = this[JJ](WJ, ZJ) : WJ.walk((JJ => {
              if (sJ = JJ.raws[cJ], "undefined" !== typeof sJ) return !1
            }))
          }
          var PJ;
          return "undefined" === typeof sJ && (sJ = JJ[eJ]), WJ.rawCache[eJ] = sJ, sJ
        }
        rawBeforeClose(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && JJ.nodes.length > 0 && "undefined" !== typeof JJ.raws.after) return ZJ = JJ.raws.after, ZJ.includes("\n") && (ZJ = ZJ.replace(/[^\n]+$/, "")), !1
          })), ZJ && (ZJ = ZJ.replace(/\S/g, "")), ZJ
        }
        rawBeforeComment(JJ, ZJ) {
          let cJ;
          return JJ.walkComments((JJ => {
            if ("undefined" !== typeof JJ.raws.before) return cJ = JJ.raws.before, cJ.includes("\n") && (cJ = cJ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof cJ ? cJ = this.raw(ZJ, null, "beforeDecl") : cJ && (cJ = cJ.replace(/\S/g, "")), cJ
        }
        rawBeforeDecl(JJ, ZJ) {
          let cJ;
          return JJ.walkDecls((JJ => {
            if ("undefined" !== typeof JJ.raws.before) return cJ = JJ.raws.before, cJ.includes("\n") && (cJ = cJ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof cJ ? cJ = this.raw(ZJ, null, "beforeRule") : cJ && (cJ = cJ.replace(/\S/g, "")), cJ
        }
        rawBeforeOpen(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if ("decl" !== JJ.type && (ZJ = JJ.raws.between, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawBeforeRule(JJ) {
          let ZJ;
          return JJ.walk((cJ => {
            if (cJ.nodes && (cJ.parent !== JJ || JJ.first !== cJ) && "undefined" !== typeof cJ.raws.before) return ZJ = cJ.raws.before, ZJ.includes("\n") && (ZJ = ZJ.replace(/[^\n]+$/, "")), !1
          })), ZJ && (ZJ = ZJ.replace(/\S/g, "")), ZJ
        }
        rawColon(JJ) {
          let ZJ;
          return JJ.walkDecls((JJ => {
            if ("undefined" !== typeof JJ.raws.between) return ZJ = JJ.raws.between.replace(/[^\s:]/g, ""), !1
          })), ZJ
        }
        rawEmptyBody(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && 0 === JJ.nodes.length && (ZJ = JJ.raws.after, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawIndent(JJ) {
          if (JJ.raws.indent) return JJ.raws.indent;
          let ZJ;
          return JJ.walk((cJ => {
            let eJ = cJ.parent;
            if (eJ && eJ !== JJ && eJ.parent && eJ.parent === JJ && "undefined" !== typeof cJ.raws.before) {
              let JJ = cJ.raws.before.split("\n");
              return ZJ = JJ[JJ.length - 1], ZJ = ZJ.replace(/\S/g, ""), !1
            }
          })), ZJ
        }
        rawSemicolon(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && JJ.nodes.length && "decl" === JJ.last.type && (ZJ = JJ.raws.semicolon, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawValue(JJ, ZJ) {
          let cJ = JJ[ZJ],
            eJ = JJ.raws[ZJ];
          return eJ && eJ.value === cJ ? eJ.raw : cJ
        }
        root(JJ) {
          this.body(JJ), JJ.raws.after && this.builder(JJ.raws.after)
        }
        rule(JJ) {
          this.block(JJ, this.rawValue(JJ, "selector")), JJ.raws.ownSemicolon && this.builder(JJ.raws.ownSemicolon, JJ, "end")
        }
        stringify(JJ, ZJ) {
          if (!this[JJ.type]) throw new Error("Unknown AST node type " + JJ.type + ". Maybe you need to change PostCSS stringifier.");
          this[JJ.type](JJ, ZJ)
        }
      }
      return LZ = ZJ, ZJ.default = ZJ, LZ
    }

    function Ec() {
      if (EZ) return bZ;
      EZ = 1;
      let JJ = bc();

      function ZJ(ZJ, cJ) {
        new JJ(cJ).stringify(ZJ)
      }
      return bZ = ZJ, ZJ.default = ZJ, bZ
    }

    function Hc() {
      if (aZ) return HZ;
      aZ = 1;
      let {
        isClean: JJ,
        my: ZJ
      } = Ac(), cJ = IZ(), eJ = bc(), sJ = Ec();

      function nJ(JJ, ZJ) {
        let cJ = new JJ.constructor;
        for (let eJ in JJ) {
          if (!Object.prototype.hasOwnProperty.call(JJ, eJ)) continue;
          if ("proxyCache" === eJ) continue;
          let sJ = JJ[eJ],
            WJ = typeof sJ;
          "parent" === eJ && "object" === WJ ? ZJ && (cJ[eJ] = ZJ) : "source" === eJ ? cJ[eJ] = sJ : Array.isArray(sJ) ? cJ[eJ] = sJ.map((JJ => nJ(JJ, cJ))) : ("object" === WJ && null !== sJ && (sJ = nJ(sJ)), cJ[eJ] = sJ)
        }
        return cJ
      }
      class WJ {
        constructor() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[JJ] = !1, this[ZJ] = !0;
          for (let JJ in cJ)
            if ("nodes" === JJ) {
              this.nodes = [];
              for (let ZJ of cJ[JJ]) "function" === typeof ZJ.clone ? this.append(ZJ.clone()) : this.append(ZJ)
            } else this[JJ] = cJ[JJ]
        }
        addToError(JJ) {
          if (JJ.postcssNode = this, JJ.stack && this.source && /\n\s{4}at /.test(JJ.stack)) {
            let ZJ = this.source;
            JJ.stack = JJ.stack.replace(/\n\s{4}at /, `$&${ZJ.input.from}:${ZJ.start.line}:${ZJ.start.column}$&`)
          }
          return JJ
        }
        after(JJ) {
          return this.parent.insertAfter(this, JJ), this
        }
        assign() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ZJ in JJ) this[ZJ] = JJ[ZJ];
          return this
        }
        before(JJ) {
          return this.parent.insertBefore(this, JJ), this
        }
        cleanRaws(JJ) {
          delete this.raws.before, delete this.raws.after, JJ || delete this.raws.between
        }
        clone() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = nJ(this);
          for (let cJ in JJ) ZJ[cJ] = JJ[cJ];
          return ZJ
        }
        cloneAfter() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = this.clone(JJ);
          return this.parent.insertAfter(this, ZJ), ZJ
        }
        cloneBefore() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = this.clone(JJ);
          return this.parent.insertBefore(this, ZJ), ZJ
        }
        error(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: cJ,
              start: eJ
            } = this.rangeBy(ZJ);
            return this.source.input.error(JJ, {
              column: eJ.column,
              line: eJ.line
            }, {
              column: cJ.column,
              line: cJ.line
            }, ZJ)
          }
          return new cJ(JJ)
        }
        getProxyProcessor() {
          return {
            get: (JJ, ZJ) => "proxyOf" === ZJ ? JJ : "root" === ZJ ? () => JJ.root().toProxy() : JJ[ZJ],
            set: (JJ, ZJ, cJ) => (JJ[ZJ] === cJ || (JJ[ZJ] = cJ, "prop" !== ZJ && "value" !== ZJ && "name" !== ZJ && "params" !== ZJ && "important" !== ZJ && "text" !== ZJ || JJ.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[JJ]) {
            this[JJ] = !1;
            let ZJ = this;
            for (; ZJ = ZJ.parent;) ZJ[JJ] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let JJ = this.parent.index(this);
          return this.parent.nodes[JJ + 1]
        }
        positionBy(JJ, ZJ) {
          let cJ = this.source.start;
          if (JJ.index) cJ = this.positionInside(JJ.index, ZJ);
          else if (JJ.word) {
            let eJ = (ZJ = this.toString()).indexOf(JJ.word); - 1 !== eJ && (cJ = this.positionInside(eJ, ZJ))
          }
          return cJ
        }
        positionInside(JJ, ZJ) {
          let cJ = ZJ || this.toString(),
            eJ = this.source.start.column,
            sJ = this.source.start.line;
          for (let nJ = 0; nJ < JJ; nJ++) "\n" === cJ[nJ] ? (eJ = 1, sJ += 1) : eJ += 1;
          return {
            column: eJ,
            line: sJ
          }
        }
        prev() {
          if (!this.parent) return;
          let JJ = this.parent.index(this);
          return this.parent.nodes[JJ - 1]
        }
        rangeBy(JJ) {
          let ZJ = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            cJ = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ZJ.column + 1,
              line: ZJ.line
            };
          if (JJ.word) {
            let eJ = this.toString(),
              sJ = eJ.indexOf(JJ.word); - 1 !== sJ && (ZJ = this.positionInside(sJ, eJ), cJ = this.positionInside(sJ + JJ.word.length, eJ))
          } else JJ.start ? ZJ = {
            column: JJ.start.column,
            line: JJ.start.line
          } : JJ.index && (ZJ = this.positionInside(JJ.index)), JJ.end ? cJ = {
            column: JJ.end.column,
            line: JJ.end.line
          } : "number" === typeof JJ.endIndex ? cJ = this.positionInside(JJ.endIndex) : JJ.index && (cJ = this.positionInside(JJ.index + 1));
          return (cJ.line < ZJ.line || cJ.line === ZJ.line && cJ.column <= ZJ.column) && (cJ = {
            column: ZJ.column + 1,
            line: ZJ.line
          }), {
            end: cJ,
            start: ZJ
          }
        }
        raw(JJ, ZJ) {
          return (new eJ).raw(this, JJ, ZJ)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let eJ = this,
              sJ = !1;
            for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
            for (let JJ of ZJ) JJ === this ? sJ = !0 : sJ ? (this.parent.insertAfter(eJ, JJ), eJ = JJ) : this.parent.insertBefore(eJ, JJ);
            sJ || this.remove()
          }
          return this
        }
        root() {
          let JJ = this;
          for (; JJ.parent && "document" !== JJ.parent.type;) JJ = JJ.parent;
          return JJ
        }
        toJSON(JJ, ZJ) {
          let cJ = {},
            eJ = null == ZJ;
          ZJ = ZJ || new Map;
          let sJ = 0;
          for (let nJ in this) {
            if (!Object.prototype.hasOwnProperty.call(this, nJ)) continue;
            if ("parent" === nJ || "proxyCache" === nJ) continue;
            let JJ = this[nJ];
            if (Array.isArray(JJ)) cJ[nJ] = JJ.map((JJ => "object" === typeof JJ && JJ.toJSON ? JJ.toJSON(null, ZJ) : JJ));
            else if ("object" === typeof JJ && JJ.toJSON) cJ[nJ] = JJ.toJSON(null, ZJ);
            else if ("source" === nJ) {
              let eJ = ZJ.get(JJ.input);
              null == eJ && (eJ = sJ, ZJ.set(JJ.input, sJ), sJ++), cJ[nJ] = {
                end: JJ.end,
                inputId: eJ,
                start: JJ.start
              }
            } else cJ[nJ] = JJ
          }
          return eJ && (cJ.inputs = [...ZJ.keys()].map((JJ => JJ.toJSON()))), cJ
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ;
          JJ.stringify && (JJ = JJ.stringify);
          let ZJ = "";
          return JJ(this, (JJ => {
            ZJ += JJ
          })), ZJ
        }
        warn(JJ, ZJ, cJ) {
          let eJ = {
            node: this
          };
          for (let sJ in cJ) eJ[sJ] = cJ[sJ];
          return JJ.warn(ZJ, eJ)
        }
        get proxyOf() {
          return this
        }
      }
      return HZ = WJ, WJ.default = WJ, HZ
    }

    function ac() {
      if (zZ) return vZ;
      zZ = 1;
      let JJ = Hc();
      class ZJ extends JJ {
        constructor(JJ) {
          JJ && "undefined" !== typeof JJ.value && "string" !== typeof JJ.value && (JJ = {
            ...JJ,
            value: String(JJ.value)
          }), super(JJ), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return vZ = ZJ, ZJ.default = ZJ, vZ
    }

    function vc() {
      if (VZ) return QZ;
      VZ = 1;
      return QZ = {
        nanoid: function() {
          let JJ = "",
            ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ZJ--;) JJ += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return JJ
        },
        customAlphabet: function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let cJ = "",
              eJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZJ;
            for (; eJ--;) cJ += JJ[Math.random() * JJ.length | 0];
            return cJ
          }
        }
      }, QZ
    }

    function zc() {
      if (kZ) return GZ;
      kZ = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = pZ, {
        existsSync: cJ,
        readFileSync: eJ
      } = pZ, {
        dirname: sJ,
        join: nJ
      } = pZ;
      class WJ {
        constructor(JJ, ZJ) {
          if (!1 === ZJ.map) return;
          this.loadAnnotation(JJ), this.inline = this.startWith(this.annotation, "data:");
          let cJ = ZJ.map ? ZJ.map.prev : void 0,
            eJ = this.loadMap(ZJ.from, cJ);
          !this.mapFile && ZJ.from && (this.mapFile = ZJ.from), this.mapFile && (this.root = sJ(this.mapFile)), eJ && (this.text = eJ)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new JJ(this.text)), this.consumerCache
        }
        decodeInline(JJ) {
          if (/^data:application\/json;charset=utf-?8,/.test(JJ) || /^data:application\/json,/.test(JJ)) return decodeURIComponent(JJ.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(JJ) || /^data:application\/json;base64,/.test(JJ)) return ZJ = JJ.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ZJ, "base64").toString() : window.atob(ZJ);
          var ZJ;
          let cJ = JJ.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + cJ)
        }
        getAnnotationURL(JJ) {
          return JJ.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(JJ) {
          return "object" === typeof JJ && ("string" === typeof JJ.mappings || "string" === typeof JJ._mappings || Array.isArray(JJ.sections))
        }
        loadAnnotation(JJ) {
          let ZJ = JJ.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ZJ) return;
          let cJ = JJ.lastIndexOf(ZJ.pop()),
            eJ = JJ.indexOf("*/", cJ);
          cJ > -1 && eJ > -1 && (this.annotation = this.getAnnotationURL(JJ.substring(cJ, eJ)))
        }
        loadFile(JJ) {
          if (this.root = sJ(JJ), cJ(JJ)) return this.mapFile = JJ, eJ(JJ, "utf-8").toString().trim()
        }
        loadMap(cJ, eJ) {
          if (!1 === eJ) return !1;
          if (eJ) {
            if ("string" === typeof eJ) return eJ;
            if ("function" !== typeof eJ) {
              if (eJ instanceof JJ) return ZJ.fromSourceMap(eJ).toString();
              if (eJ instanceof ZJ) return eJ.toString();
              if (this.isMap(eJ)) return JSON.stringify(eJ);
              throw new Error("Unsupported previous source map format: " + eJ.toString())
            } {
              let JJ = eJ(cJ);
              if (JJ) {
                let ZJ = this.loadFile(JJ);
                if (!ZJ) throw new Error("Unable to load previous source map: " + JJ.toString());
                return ZJ
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let JJ = this.annotation;
              return cJ && (JJ = nJ(sJ(cJ), JJ)), this.loadFile(JJ)
            }
          }
        }
        startWith(JJ, ZJ) {
          return !!JJ && JJ.substr(0, ZJ.length) === ZJ
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return GZ = WJ, WJ.default = WJ, GZ
    }

    function Qc() {
      if (MZ) return dZ;
      MZ = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = pZ, {
        fileURLToPath: cJ,
        pathToFileURL: eJ
      } = pZ, {
        isAbsolute: sJ,
        resolve: nJ
      } = pZ, {
        nanoid: WJ
      } = vc(), PJ = pZ, xJ = IZ(), FJ = zc(), iJ = Symbol("fromOffsetCache"), hJ = Boolean(JJ && ZJ), SJ = Boolean(nJ && sJ);
      class RJ {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === JJ || "undefined" === typeof JJ || "object" === typeof JJ && !JJ.toString) throw new Error(`PostCSS received ${JJ} instead of CSS string`);
          if (this.css = JJ.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ZJ.from && (!SJ || /^\w+:\/\//.test(ZJ.from) || sJ(ZJ.from) ? this.file = ZJ.from : this.file = nJ(ZJ.from)), SJ && hJ) {
            let JJ = new FJ(this.css, ZJ);
            if (JJ.text) {
              this.map = JJ;
              let ZJ = JJ.consumer().file;
              !this.file && ZJ && (this.file = this.mapResolve(ZJ))
            }
          }
          this.file || (this.id = "<input css " + WJ(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(JJ, ZJ, cJ) {
          let sJ, nJ, WJ, PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ZJ && "object" === typeof ZJ) {
            let JJ = ZJ,
              eJ = cJ;
            if ("number" === typeof JJ.offset) {
              let eJ = this.fromOffset(JJ.offset);
              ZJ = eJ.line, cJ = eJ.col
            } else ZJ = JJ.line, cJ = JJ.column;
            if ("number" === typeof eJ.offset) {
              let JJ = this.fromOffset(eJ.offset);
              nJ = JJ.line, WJ = JJ.col
            } else nJ = eJ.line, WJ = eJ.column
          } else if (!cJ) {
            let JJ = this.fromOffset(ZJ);
            ZJ = JJ.line, cJ = JJ.col
          }
          let FJ = this.origin(ZJ, cJ, nJ, WJ);
          return sJ = FJ ? new xJ(JJ, void 0 === FJ.endLine ? FJ.line : {
            column: FJ.column,
            line: FJ.line
          }, void 0 === FJ.endLine ? FJ.column : {
            column: FJ.endColumn,
            line: FJ.endLine
          }, FJ.source, FJ.file, PJ.plugin) : new xJ(JJ, void 0 === nJ ? ZJ : {
            column: cJ,
            line: ZJ
          }, void 0 === nJ ? cJ : {
            column: WJ,
            line: nJ
          }, this.css, this.file, PJ.plugin), sJ.input = {
            column: cJ,
            endColumn: WJ,
            endLine: nJ,
            line: ZJ,
            source: this.css
          }, this.file && (eJ && (sJ.input.url = eJ(this.file).toString()), sJ.input.file = this.file), sJ
        }
        fromOffset(JJ) {
          let ZJ, cJ;
          if (this[iJ]) cJ = this[iJ];
          else {
            let JJ = this.css.split("\n");
            cJ = new Array(JJ.length);
            let ZJ = 0;
            for (let eJ = 0, sJ = JJ.length; eJ < sJ; eJ++) cJ[eJ] = ZJ, ZJ += JJ[eJ].length + 1;
            this[iJ] = cJ
          }
          ZJ = cJ[cJ.length - 1];
          let eJ = 0;
          if (JJ >= ZJ) eJ = cJ.length - 1;
          else {
            let ZJ, sJ = cJ.length - 2;
            for (; eJ < sJ;)
              if (ZJ = eJ + (sJ - eJ >> 1), JJ < cJ[ZJ]) sJ = ZJ - 1;
              else {
                if (!(JJ >= cJ[ZJ + 1])) {
                  eJ = ZJ;
                  break
                }
                eJ = ZJ + 1
              }
          }
          return {
            col: JJ - cJ[eJ] + 1,
            line: eJ + 1
          }
        }
        mapResolve(JJ) {
          return /^\w+:\/\//.test(JJ) ? JJ : nJ(this.map.consumer().sourceRoot || this.map.root || ".", JJ)
        }
        origin(JJ, ZJ, nJ, WJ) {
          if (!this.map) return !1;
          let PJ, xJ, FJ = this.map.consumer(),
            iJ = FJ.originalPositionFor({
              column: ZJ,
              line: JJ
            });
          if (!iJ.source) return !1;
          "number" === typeof nJ && (PJ = FJ.originalPositionFor({
            column: WJ,
            line: nJ
          })), xJ = sJ(iJ.source) ? eJ(iJ.source) : new URL(iJ.source, this.map.consumer().sourceRoot || eJ(this.map.mapFile));
          let hJ = {
            column: iJ.column,
            endColumn: PJ && PJ.column,
            endLine: PJ && PJ.line,
            line: iJ.line,
            url: xJ.toString()
          };
          if ("file:" === xJ.protocol) {
            if (!cJ) throw new Error("file: protocol is not available in this PostCSS build");
            hJ.file = cJ(xJ)
          }
          let SJ = FJ.sourceContentFor(iJ.source);
          return SJ && (hJ.source = SJ), hJ
        }
        toJSON() {
          let JJ = {};
          for (let ZJ of ["hasBOM", "css", "file", "id"]) null != this[ZJ] && (JJ[ZJ] = this[ZJ]);
          return this.map && (JJ.map = {
            ...this.map
          }, JJ.map.consumerCache && (JJ.map.consumerCache = void 0)), JJ
        }
        get from() {
          return this.file || this.id
        }
      }
      return dZ = RJ, RJ.default = RJ, PJ && PJ.registerInput && PJ.registerInput(RJ), dZ
    }

    function Vc() {
      if (uZ) return YZ;
      uZ = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = pZ, {
        dirname: cJ,
        relative: eJ,
        resolve: sJ,
        sep: nJ
      } = pZ, {
        pathToFileURL: WJ
      } = pZ, PJ = Qc(), xJ = Boolean(JJ && ZJ), FJ = Boolean(cJ && sJ && eJ && nJ);
      return YZ = class {
        constructor(JJ, ZJ, cJ, eJ) {
          this.stringify = JJ, this.mapOpts = cJ.map || {}, this.root = ZJ, this.opts = cJ, this.css = eJ, this.originalCSS = eJ, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let JJ;
          JJ = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ZJ = "\n";
          this.css.includes("\r\n") && (ZJ = "\r\n"), this.css += ZJ + "/*# sourceMappingURL=" + JJ + " */"
        }
        applyPrevMaps() {
          for (let ZJ of this.previous()) {
            let eJ, sJ = this.toUrl(this.path(ZJ.file)),
              nJ = ZJ.root || cJ(ZJ.file);
            !1 === this.mapOpts.sourcesContent ? (eJ = new JJ(ZJ.text), eJ.sourcesContent && (eJ.sourcesContent = null)) : eJ = ZJ.consumer(), this.map.applySourceMap(eJ, sJ, this.toUrl(this.path(nJ)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let JJ;
              for (let ZJ = this.root.nodes.length - 1; ZJ >= 0; ZJ--) JJ = this.root.nodes[ZJ], "comment" === JJ.type && 0 === JJ.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ZJ)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), FJ && xJ && this.isMap()) return this.generateMap();
          {
            let JJ = "";
            return this.stringify(this.root, (ZJ => {
              JJ += ZJ
            })), [JJ]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let JJ = this.previous()[0].consumer();
            JJ.file = this.outputFile(), this.map = ZJ.fromSourceMap(JJ, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ZJ({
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
          this.css = "", this.map = new ZJ({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let JJ, cJ, eJ = 1,
            sJ = 1,
            nJ = "<no source>",
            WJ = {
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
          this.stringify(this.root, ((ZJ, PJ, xJ) => {
            if (this.css += ZJ, PJ && "end" !== xJ && (WJ.generated.line = eJ, WJ.generated.column = sJ - 1, PJ.source && PJ.source.start ? (WJ.source = this.sourcePath(PJ), WJ.original.line = PJ.source.start.line, WJ.original.column = PJ.source.start.column - 1, this.map.addMapping(WJ)) : (WJ.source = nJ, WJ.original.line = 1, WJ.original.column = 0, this.map.addMapping(WJ))), JJ = ZJ.match(/\n/g), JJ ? (eJ += JJ.length, cJ = ZJ.lastIndexOf("\n"), sJ = ZJ.length - cJ) : sJ += ZJ.length, PJ && "start" !== xJ) {
              let JJ = PJ.parent || {
                raws: {}
              };
              ("decl" === PJ.type || "atrule" === PJ.type && !PJ.nodes) && PJ === JJ.last && !JJ.raws.semicolon || (PJ.source && PJ.source.end ? (WJ.source = this.sourcePath(PJ), WJ.original.line = PJ.source.end.line, WJ.original.column = PJ.source.end.column - 1, WJ.generated.line = eJ, WJ.generated.column = sJ - 2, this.map.addMapping(WJ)) : (WJ.source = nJ, WJ.original.line = 1, WJ.original.column = 0, WJ.generated.line = eJ, WJ.generated.column = sJ - 1, this.map.addMapping(WJ)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((JJ => JJ.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let JJ = this.mapOpts.annotation;
          return ("undefined" === typeof JJ || !0 === JJ) && (!this.previous().length || this.previous().some((JJ => JJ.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((JJ => JJ.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(JJ) {
          if (this.mapOpts.absolute) return JJ;
          if (60 === JJ.charCodeAt(0)) return JJ;
          if (/^\w+:\/\//.test(JJ)) return JJ;
          let ZJ = this.memoizedPaths.get(JJ);
          if (ZJ) return ZJ;
          let nJ = this.opts.to ? cJ(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (nJ = cJ(sJ(nJ, this.mapOpts.annotation)));
          let WJ = eJ(nJ, JJ);
          return this.memoizedPaths.set(JJ, WJ), WJ
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((JJ => {
              if (JJ.source && JJ.source.input.map) {
                let ZJ = JJ.source.input.map;
                this.previousMaps.includes(ZJ) || this.previousMaps.push(ZJ)
              }
            }));
            else {
              let JJ = new PJ(this.originalCSS, this.opts);
              JJ.map && this.previousMaps.push(JJ.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let JJ = {};
          if (this.root) this.root.walk((ZJ => {
            if (ZJ.source) {
              let cJ = ZJ.source.input.from;
              if (cJ && !JJ[cJ]) {
                JJ[cJ] = !0;
                let eJ = this.usesFileUrls ? this.toFileUrl(cJ) : this.toUrl(this.path(cJ));
                this.map.setSourceContent(eJ, ZJ.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let JJ = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(JJ, this.css)
          }
        }
        sourcePath(JJ) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(JJ.source.input.from) : this.toUrl(this.path(JJ.source.input.from))
        }
        toBase64(JJ) {
          return Buffer ? Buffer.from(JJ).toString("base64") : window.btoa(unescape(encodeURIComponent(JJ)))
        }
        toFileUrl(JJ) {
          let ZJ = this.memoizedFileURLs.get(JJ);
          if (ZJ) return ZJ;
          if (WJ) {
            let ZJ = WJ(JJ).toString();
            return this.memoizedFileURLs.set(JJ, ZJ), ZJ
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(JJ) {
          let ZJ = this.memoizedURLs.get(JJ);
          if (ZJ) return ZJ;
          "\\" === nJ && (JJ = JJ.replace(/\\/g, "/"));
          let cJ = encodeURI(JJ).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(JJ, cJ), cJ
        }
      }
    }

    function Gc() {
      if (KZ) return OZ;
      KZ = 1;
      let JJ = Hc();
      class ZJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "comment"
        }
      }
      return OZ = ZJ, ZJ.default = ZJ, OZ
    }

    function kc() {
      if (NZ) return lZ;
      NZ = 1;
      let JJ, ZJ, cJ, eJ, {
          isClean: sJ,
          my: nJ
        } = Ac(),
        WJ = ac(),
        PJ = Gc(),
        xJ = Hc();

      function FJ(JJ) {
        return JJ.map((JJ => (JJ.nodes && (JJ.nodes = FJ(JJ.nodes)), delete JJ.source, JJ)))
      }

      function iJ(JJ) {
        if (JJ[sJ] = !1, JJ.proxyOf.nodes)
          for (let ZJ of JJ.proxyOf.nodes) iJ(ZJ)
      }
      class hJ extends xJ {
        append() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          for (let eJ of ZJ) {
            let JJ = this.normalize(eJ, this.last);
            for (let ZJ of JJ) this.proxyOf.nodes.push(ZJ)
          }
          return this.markDirty(), this
        }
        cleanRaws(JJ) {
          if (super.cleanRaws(JJ), this.nodes)
            for (let ZJ of this.nodes) ZJ.cleanRaws(JJ)
        }
        each(JJ) {
          if (!this.proxyOf.nodes) return;
          let ZJ, cJ, eJ = this.getIterator();
          for (; this.indexes[eJ] < this.proxyOf.nodes.length && (ZJ = this.indexes[eJ], cJ = JJ(this.proxyOf.nodes[ZJ], ZJ), !1 !== cJ);) this.indexes[eJ] += 1;
          return delete this.indexes[eJ], cJ
        }
        every(JJ) {
          return this.nodes.every(JJ)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let JJ = this.lastEach;
          return this.indexes[JJ] = 0, JJ
        }
        getProxyProcessor() {
          return {
            get: (JJ, ZJ) => "proxyOf" === ZJ ? JJ : JJ[ZJ] ? "each" === ZJ || "string" === typeof ZJ && ZJ.startsWith("walk") ? function() {
              for (var cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
              return JJ[ZJ](...eJ.map((JJ => "function" === typeof JJ ? (ZJ, cJ) => JJ(ZJ.toProxy(), cJ) : JJ)))
            } : "every" === ZJ || "some" === ZJ ? cJ => JJ[ZJ]((function(JJ) {
              for (var ZJ = arguments.length, eJ = new Array(ZJ > 1 ? ZJ - 1 : 0), sJ = 1; sJ < ZJ; sJ++) eJ[sJ - 1] = arguments[sJ];
              return cJ(JJ.toProxy(), ...eJ)
            })) : "root" === ZJ ? () => JJ.root().toProxy() : "nodes" === ZJ ? JJ.nodes.map((JJ => JJ.toProxy())) : "first" === ZJ || "last" === ZJ ? JJ[ZJ].toProxy() : JJ[ZJ] : JJ[ZJ],
            set: (JJ, ZJ, cJ) => (JJ[ZJ] === cJ || (JJ[ZJ] = cJ, "name" !== ZJ && "params" !== ZJ && "selector" !== ZJ || JJ.markDirty()), !0)
          }
        }
        index(JJ) {
          return "number" === typeof JJ ? JJ : (JJ.proxyOf && (JJ = JJ.proxyOf), this.proxyOf.nodes.indexOf(JJ))
        }
        insertAfter(JJ, ZJ) {
          let cJ, eJ = this.index(JJ),
            sJ = this.normalize(ZJ, this.proxyOf.nodes[eJ]).reverse();
          eJ = this.index(JJ);
          for (let nJ of sJ) this.proxyOf.nodes.splice(eJ + 1, 0, nJ);
          for (let nJ in this.indexes) cJ = this.indexes[nJ], eJ < cJ && (this.indexes[nJ] = cJ + sJ.length);
          return this.markDirty(), this
        }
        insertBefore(JJ, ZJ) {
          let cJ, eJ = this.index(JJ),
            sJ = 0 === eJ && "prepend",
            nJ = this.normalize(ZJ, this.proxyOf.nodes[eJ], sJ).reverse();
          eJ = this.index(JJ);
          for (let WJ of nJ) this.proxyOf.nodes.splice(eJ, 0, WJ);
          for (let WJ in this.indexes) cJ = this.indexes[WJ], eJ <= cJ && (this.indexes[WJ] = cJ + nJ.length);
          return this.markDirty(), this
        }
        normalize(eJ, xJ) {
          if ("string" === typeof eJ) eJ = FJ(JJ(eJ).nodes);
          else if ("undefined" === typeof eJ) eJ = [];
          else if (Array.isArray(eJ)) {
            eJ = eJ.slice(0);
            for (let JJ of eJ) JJ.parent && JJ.parent.removeChild(JJ, "ignore")
          } else if ("root" === eJ.type && "document" !== this.type) {
            eJ = eJ.nodes.slice(0);
            for (let JJ of eJ) JJ.parent && JJ.parent.removeChild(JJ, "ignore")
          } else if (eJ.type) eJ = [eJ];
          else if (eJ.prop) {
            if ("undefined" === typeof eJ.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof eJ.value && (eJ.value = String(eJ.value)), eJ = [new WJ(eJ)]
          } else if (eJ.selector) eJ = [new ZJ(eJ)];
          else if (eJ.name) eJ = [new cJ(eJ)];
          else {
            if (!eJ.text) throw new Error("Unknown node type in node creation");
            eJ = [new PJ(eJ)]
          }
          return eJ.map((JJ => (JJ[nJ] || hJ.rebuild(JJ), (JJ = JJ.proxyOf).parent && JJ.parent.removeChild(JJ), JJ[sJ] && iJ(JJ), "undefined" === typeof JJ.raws.before && xJ && "undefined" !== typeof xJ.raws.before && (JJ.raws.before = xJ.raws.before.replace(/\S/g, "")), JJ.parent = this.proxyOf, JJ)))
        }
        prepend() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          ZJ = ZJ.reverse();
          for (let eJ of ZJ) {
            let JJ = this.normalize(eJ, this.first, "prepend").reverse();
            for (let ZJ of JJ) this.proxyOf.nodes.unshift(ZJ);
            for (let ZJ in this.indexes) this.indexes[ZJ] = this.indexes[ZJ] + JJ.length
          }
          return this.markDirty(), this
        }
        push(JJ) {
          return JJ.parent = this, this.proxyOf.nodes.push(JJ), this
        }
        removeAll() {
          for (let JJ of this.proxyOf.nodes) JJ.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(JJ) {
          let ZJ;
          JJ = this.index(JJ), this.proxyOf.nodes[JJ].parent = void 0, this.proxyOf.nodes.splice(JJ, 1);
          for (let cJ in this.indexes) ZJ = this.indexes[cJ], ZJ >= JJ && (this.indexes[cJ] = ZJ - 1);
          return this.markDirty(), this
        }
        replaceValues(JJ, ZJ, cJ) {
          return cJ || (cJ = ZJ, ZJ = {}), this.walkDecls((eJ => {
            ZJ.props && !ZJ.props.includes(eJ.prop) || ZJ.fast && !eJ.value.includes(ZJ.fast) || (eJ.value = eJ.value.replace(JJ, cJ))
          })), this.markDirty(), this
        }
        some(JJ) {
          return this.nodes.some(JJ)
        }
        walk(JJ) {
          return this.each(((ZJ, cJ) => {
            let eJ;
            try {
              eJ = JJ(ZJ, cJ)
            } catch (sJ) {
              throw ZJ.addToError(sJ)
            }
            return !1 !== eJ && ZJ.walk && (eJ = ZJ.walk(JJ)), eJ
          }))
        }
        walkAtRules(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("atrule" === cJ.type && JJ.test(cJ.name)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("atrule" === cJ.type && cJ.name === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("atrule" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        walkComments(JJ) {
          return this.walk(((ZJ, cJ) => {
            if ("comment" === ZJ.type) return JJ(ZJ, cJ)
          }))
        }
        walkDecls(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("decl" === cJ.type && JJ.test(cJ.prop)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("decl" === cJ.type && cJ.prop === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("decl" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        walkRules(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("rule" === cJ.type && JJ.test(cJ.selector)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("rule" === cJ.type && cJ.selector === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("rule" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hJ.registerParse = ZJ => {
        JJ = ZJ
      }, hJ.registerRule = JJ => {
        ZJ = JJ
      }, hJ.registerAtRule = JJ => {
        cJ = JJ
      }, hJ.registerRoot = JJ => {
        eJ = JJ
      }, lZ = hJ, hJ.default = hJ, hJ.rebuild = JJ => {
        "atrule" === JJ.type ? Object.setPrototypeOf(JJ, cJ.prototype) : "rule" === JJ.type ? Object.setPrototypeOf(JJ, ZJ.prototype) : "decl" === JJ.type ? Object.setPrototypeOf(JJ, WJ.prototype) : "comment" === JJ.type ? Object.setPrototypeOf(JJ, PJ.prototype) : "root" === JJ.type && Object.setPrototypeOf(JJ, eJ.prototype), JJ[nJ] = !0, JJ.nodes && JJ.nodes.forEach((JJ => {
          hJ.rebuild(JJ)
        }))
      }, lZ
    }

    function dc() {
      if (DZ) return yZ;
      DZ = 1;
      let JJ, ZJ, cJ = kc();
      class eJ extends cJ {
        constructor(JJ) {
          super({
            type: "document",
            ...JJ
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new JJ(new ZJ, this, cJ).stringify()
        }
      }
      return eJ.registerLazyResult = ZJ => {
        JJ = ZJ
      }, eJ.registerProcessor = JJ => {
        ZJ = JJ
      }, yZ = eJ, eJ.default = eJ, yZ
    }

    function Mc() {
      if (rZ) return BZ;
      rZ = 1;
      let JJ = {};
      return BZ = function(ZJ) {
        JJ[ZJ] || (JJ[ZJ] = !0, "undefined" !== typeof console && console.warn && console.warn(ZJ))
      }
    }

    function Yc() {
      if (fZ) return mZ;
      fZ = 1;
      class JJ {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = JJ, ZJ.node && ZJ.node.source) {
            let JJ = ZJ.node.rangeBy(ZJ);
            this.line = JJ.start.line, this.column = JJ.start.column, this.endLine = JJ.end.line, this.endColumn = JJ.end.column
          }
          for (let cJ in ZJ) this[cJ] = ZJ[cJ]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return mZ = JJ, JJ.default = JJ, mZ
    }

    function uc() {
      if (UZ) return XZ;
      UZ = 1;
      let JJ = Yc();
      class ZJ {
        constructor(JJ, ZJ, cJ) {
          this.processor = JJ, this.messages = [], this.root = ZJ, this.opts = cJ, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          cJ.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (cJ.plugin = this.lastPlugin.postcssPlugin);
          let eJ = new JJ(ZJ, cJ);
          return this.messages.push(eJ), eJ
        }
        warnings() {
          return this.messages.filter((JJ => "warning" === JJ.type))
        }
        get content() {
          return this.css
        }
      }
      return XZ = ZJ, ZJ.default = ZJ, XZ
    }

    function Oc() {
      if (Zc) return Jc;
      Zc = 1;
      let JJ = kc();
      class ZJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Jc = ZJ, ZJ.default = ZJ, JJ.registerAtRule(ZJ), Jc
    }

    function Kc() {
      if (ec) return cc;
      ec = 1;
      let JJ, ZJ, cJ = kc();
      class eJ extends cJ {
        constructor(JJ) {
          super(JJ), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(JJ, ZJ, cJ) {
          let eJ = super.normalize(JJ);
          if (ZJ)
            if ("prepend" === cJ) this.nodes.length > 1 ? ZJ.raws.before = this.nodes[1].raws.before : delete ZJ.raws.before;
            else if (this.first !== ZJ)
            for (let sJ of eJ) sJ.raws.before = ZJ.raws.before;
          return eJ
        }
        removeChild(JJ, ZJ) {
          let cJ = this.index(JJ);
          return !ZJ && 0 === cJ && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[cJ].raws.before), super.removeChild(JJ)
        }
        toResult() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new JJ(new ZJ, this, cJ).stringify()
        }
      }
      return eJ.registerLazyResult = ZJ => {
        JJ = ZJ
      }, eJ.registerProcessor = JJ => {
        ZJ = JJ
      }, cc = eJ, eJ.default = eJ, cJ.registerRoot(eJ), cc
    }

    function lc() {
      if (nc) return sc;
      nc = 1;
      let JJ = {
        comma: ZJ => JJ.split(ZJ, [","], !0),
        space: ZJ => JJ.split(ZJ, [" ", "\n", "\t"]),
        split(JJ, ZJ, cJ) {
          let eJ = [],
            sJ = "",
            nJ = !1,
            WJ = 0,
            PJ = !1,
            xJ = "",
            FJ = !1;
          for (let iJ of JJ) FJ ? FJ = !1 : "\\" === iJ ? FJ = !0 : PJ ? iJ === xJ && (PJ = !1) : '"' === iJ || "'" === iJ ? (PJ = !0, xJ = iJ) : "(" === iJ ? WJ += 1 : ")" === iJ ? WJ > 0 && (WJ -= 1) : 0 === WJ && ZJ.includes(iJ) && (nJ = !0), nJ ? ("" !== sJ && eJ.push(sJ.trim()), sJ = "", nJ = !1) : sJ += iJ;
          return (cJ || "" !== sJ) && eJ.push(sJ.trim()), eJ
        }
      };
      return sc = JJ, JJ.default = JJ, sc
    }

    function Nc() {
      if (Pc) return Wc;
      Pc = 1;
      let JJ = kc(),
        ZJ = lc();
      class cJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ZJ.comma(this.selector)
        }
        set selectors(JJ) {
          let ZJ = this.selector ? this.selector.match(/,\s*/) : null,
            cJ = ZJ ? ZJ[0] : "," + this.raw("between", "beforeOpen");
          this.selector = JJ.join(cJ)
        }
      }
      return Wc = cJ, cJ.default = cJ, JJ.registerRule(cJ), Wc
    }

    function yc() {
      if (Fc) return xc;
      Fc = 1;
      let JJ = ac(),
        ZJ = function() {
          if (oZ) return TZ;
          oZ = 1;
          const JJ = "'".charCodeAt(0),
            ZJ = '"'.charCodeAt(0),
            cJ = "\\".charCodeAt(0),
            eJ = "/".charCodeAt(0),
            sJ = "\n".charCodeAt(0),
            nJ = " ".charCodeAt(0),
            WJ = "\f".charCodeAt(0),
            PJ = "\t".charCodeAt(0),
            xJ = "\r".charCodeAt(0),
            FJ = "[".charCodeAt(0),
            iJ = "]".charCodeAt(0),
            hJ = "(".charCodeAt(0),
            SJ = ")".charCodeAt(0),
            RJ = "{".charCodeAt(0),
            CJ = "}".charCodeAt(0),
            tJ = ";".charCodeAt(0),
            gJ = "*".charCodeAt(0),
            pJ = ":".charCodeAt(0),
            qJ = "@".charCodeAt(0),
            jJ = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            IJ = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wJ = /.[\r\n"'(/\\]/,
            LJ = /[\da-f]/i;
          return TZ = function(AJ) {
            let bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              MJ = AJ.css.valueOf(),
              YJ = dJ.ignoreErrors,
              uJ = MJ.length,
              OJ = 0,
              KJ = [],
              lJ = [];

            function NJ(JJ) {
              throw AJ.error("Unclosed " + JJ, OJ)
            }
            return {
              back: function(JJ) {
                lJ.push(JJ)
              },
              endOfFile: function() {
                return 0 === lJ.length && OJ >= uJ
              },
              nextToken: function(AJ) {
                if (lJ.length) return lJ.pop();
                if (OJ >= uJ) return;
                let dJ = !!AJ && AJ.ignoreUnclosed;
                switch (bJ = MJ.charCodeAt(OJ), bJ) {
                  case sJ:
                  case nJ:
                  case PJ:
                  case xJ:
                  case WJ:
                    EJ = OJ;
                    do {
                      EJ += 1, bJ = MJ.charCodeAt(EJ)
                    } while (bJ === nJ || bJ === sJ || bJ === PJ || bJ === xJ || bJ === WJ);
                    kJ = ["space", MJ.slice(OJ, EJ)], OJ = EJ - 1;
                    break;
                  case FJ:
                  case iJ:
                  case RJ:
                  case CJ:
                  case pJ:
                  case tJ:
                  case SJ: {
                    let JJ = String.fromCharCode(bJ);
                    kJ = [JJ, JJ, OJ];
                    break
                  }
                  case hJ:
                    if (VJ = KJ.length ? KJ.pop()[1] : "", GJ = MJ.charCodeAt(OJ + 1), "url" === VJ && GJ !== JJ && GJ !== ZJ && GJ !== nJ && GJ !== sJ && GJ !== PJ && GJ !== WJ && GJ !== xJ) {
                      EJ = OJ;
                      do {
                        if (zJ = !1, EJ = MJ.indexOf(")", EJ + 1), -1 === EJ) {
                          if (YJ || dJ) {
                            EJ = OJ;
                            break
                          }
                          NJ("bracket")
                        }
                        for (QJ = EJ; MJ.charCodeAt(QJ - 1) === cJ;) QJ -= 1, zJ = !zJ
                      } while (zJ);
                      kJ = ["brackets", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ
                    } else EJ = MJ.indexOf(")", OJ + 1), aJ = MJ.slice(OJ, EJ + 1), -1 === EJ || wJ.test(aJ) ? kJ = ["(", "(", OJ] : (kJ = ["brackets", aJ, OJ, EJ], OJ = EJ);
                    break;
                  case JJ:
                  case ZJ:
                    HJ = bJ === JJ ? "'" : '"', EJ = OJ;
                    do {
                      if (zJ = !1, EJ = MJ.indexOf(HJ, EJ + 1), -1 === EJ) {
                        if (YJ || dJ) {
                          EJ = OJ + 1;
                          break
                        }
                        NJ("string")
                      }
                      for (QJ = EJ; MJ.charCodeAt(QJ - 1) === cJ;) QJ -= 1, zJ = !zJ
                    } while (zJ);
                    kJ = ["string", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  case qJ:
                    jJ.lastIndex = OJ + 1, jJ.test(MJ), EJ = 0 === jJ.lastIndex ? MJ.length - 1 : jJ.lastIndex - 2, kJ = ["at-word", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  case cJ:
                    for (EJ = OJ, vJ = !0; MJ.charCodeAt(EJ + 1) === cJ;) EJ += 1, vJ = !vJ;
                    if (bJ = MJ.charCodeAt(EJ + 1), vJ && bJ !== eJ && bJ !== nJ && bJ !== sJ && bJ !== PJ && bJ !== xJ && bJ !== WJ && (EJ += 1, LJ.test(MJ.charAt(EJ)))) {
                      for (; LJ.test(MJ.charAt(EJ + 1));) EJ += 1;
                      MJ.charCodeAt(EJ + 1) === nJ && (EJ += 1)
                    }
                    kJ = ["word", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  default:
                    bJ === eJ && MJ.charCodeAt(OJ + 1) === gJ ? (EJ = MJ.indexOf("*/", OJ + 2) + 1, 0 === EJ && (YJ || dJ ? EJ = MJ.length : NJ("comment")), kJ = ["comment", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ) : (IJ.lastIndex = OJ + 1, IJ.test(MJ), EJ = 0 === IJ.lastIndex ? MJ.length - 1 : IJ.lastIndex - 2, kJ = ["word", MJ.slice(OJ, EJ + 1), OJ, EJ], KJ.push(kJ), OJ = EJ)
                }
                return OJ++, kJ
              },
              position: function() {
                return OJ
              }
            }
          }, TZ
        }(),
        cJ = Gc(),
        eJ = Oc(),
        sJ = Kc(),
        nJ = Nc();
      const WJ = {
        empty: !0,
        space: !0
      };
      return xc = class {
        constructor(JJ) {
          this.input = JJ, this.root = new sJ, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: JJ,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(JJ) {
          let ZJ, cJ, sJ, nJ = new eJ;
          nJ.name = JJ[1].slice(1), "" === nJ.name && this.unnamedAtrule(nJ, JJ), this.init(nJ, JJ[2]);
          let WJ = !1,
            PJ = !1,
            xJ = [],
            FJ = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ZJ = (JJ = this.tokenizer.nextToken())[0], "(" === ZJ || "[" === ZJ ? FJ.push("(" === ZJ ? ")" : "]") : "{" === ZJ && FJ.length > 0 ? FJ.push("}") : ZJ === FJ[FJ.length - 1] && FJ.pop(), 0 === FJ.length) {
              if (";" === ZJ) {
                nJ.source.end = this.vI(JJ[2]), nJ.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ZJ) {
                PJ = !0;
                break
              }
              if ("}" === ZJ) {
                if (xJ.length > 0) {
                  for (sJ = xJ.length - 1, cJ = xJ[sJ]; cJ && "space" === cJ[0];) cJ = xJ[--sJ];
                  cJ && (nJ.source.end = this.vI(cJ[3] || cJ[2]), nJ.source.end.offset++)
                }
                this.end(JJ);
                break
              }
              xJ.push(JJ)
            } else xJ.push(JJ);
            if (this.tokenizer.endOfFile()) {
              WJ = !0;
              break
            }
          }
          nJ.raws.between = this.spacesAndCommentsFromEnd(xJ), xJ.length ? (nJ.raws.afterName = this.spacesAndCommentsFromStart(xJ), this.raw(nJ, "params", xJ), WJ && (JJ = xJ[xJ.length - 1], nJ.source.end = this.vI(JJ[3] || JJ[2]), nJ.source.end.offset++, this.spaces = nJ.raws.between, nJ.raws.between = "")) : (nJ.raws.afterName = "", nJ.params = ""), PJ && (nJ.nodes = [], this.current = nJ)
        }
        checkMissedSemicolon(JJ) {
          let ZJ = this.colon(JJ);
          if (!1 === ZJ) return;
          let cJ, eJ = 0;
          for (let sJ = ZJ - 1; sJ >= 0 && (cJ = JJ[sJ], "space" === cJ[0] || (eJ += 1, 2 !== eJ)); sJ--);
          throw this.input.error("Missed semicolon", "word" === cJ[0] ? cJ[3] + 1 : cJ[2])
        }
        colon(JJ) {
          let ZJ, cJ, eJ, sJ = 0;
          for (let [nJ, WJ] of JJ.entries()) {
            if (ZJ = WJ, cJ = ZJ[0], "(" === cJ && (sJ += 1), ")" === cJ && (sJ -= 1), 0 === sJ && ":" === cJ) {
              if (eJ) {
                if ("word" === eJ[0] && "progid" === eJ[1]) continue;
                return nJ
              }
              this.doubleColon(ZJ)
            }
            eJ = ZJ
          }
          return !1
        }
        comment(JJ) {
          let ZJ = new cJ;
          this.init(ZJ, JJ[2]), ZJ.source.end = this.vI(JJ[3] || JJ[2]), ZJ.source.end.offset++;
          let eJ = JJ[1].slice(2, -2);
          if (/^\s*$/.test(eJ)) ZJ.text = "", ZJ.raws.left = eJ, ZJ.raws.right = "";
          else {
            let JJ = eJ.match(/^(\s*)([^]*\S)(\s*)$/);
            ZJ.text = JJ[2], ZJ.raws.left = JJ[1], ZJ.raws.right = JJ[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ZJ(this.input)
        }
        decl(ZJ, cJ) {
          let eJ = new JJ;
          this.init(eJ, ZJ[0][2]);
          let sJ, nJ = ZJ[ZJ.length - 1];
          for (";" === nJ[0] && (this.semicolon = !0, ZJ.pop()), eJ.source.end = this.vI(nJ[3] || nJ[2] || function(JJ) {
              for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) {
                let cJ = JJ[ZJ],
                  eJ = cJ[3] || cJ[2];
                if (eJ) return eJ
              }
            }(ZJ)), eJ.source.end.offset++;
            "word" !== ZJ[0][0];) 1 === ZJ.length && this.unknownWord(ZJ), eJ.raws.before += ZJ.shift()[1];
          for (eJ.source.start = this.vI(ZJ[0][2]), eJ.prop = ""; ZJ.length;) {
            let JJ = ZJ[0][0];
            if (":" === JJ || "space" === JJ || "comment" === JJ) break;
            eJ.prop += ZJ.shift()[1]
          }
          for (eJ.raws.between = ""; ZJ.length;) {
            if (sJ = ZJ.shift(), ":" === sJ[0]) {
              eJ.raws.between += sJ[1];
              break
            }
            "word" === sJ[0] && /\w/.test(sJ[1]) && this.unknownWord([sJ]), eJ.raws.between += sJ[1]
          }
          "_" !== eJ.prop[0] && "*" !== eJ.prop[0] || (eJ.raws.before += eJ.prop[0], eJ.prop = eJ.prop.slice(1));
          let WJ, PJ = [];
          for (; ZJ.length && (WJ = ZJ[0][0], "space" === WJ || "comment" === WJ);) PJ.push(ZJ.shift());
          this.precheckMissedSemicolon(ZJ);
          for (let JJ = ZJ.length - 1; JJ >= 0; JJ--) {
            if (sJ = ZJ[JJ], "!important" === sJ[1].toLowerCase()) {
              eJ.important = !0;
              let cJ = this.stringFrom(ZJ, JJ);
              cJ = this.spacesFromEnd(ZJ) + cJ, " !important" !== cJ && (eJ.raws.important = cJ);
              break
            }
            if ("important" === sJ[1].toLowerCase()) {
              let cJ = ZJ.slice(0),
                sJ = "";
              for (let ZJ = JJ; ZJ > 0; ZJ--) {
                let JJ = cJ[ZJ][0];
                if (0 === sJ.trim().indexOf("!") && "space" !== JJ) break;
                sJ = cJ.pop()[1] + sJ
              }
              0 === sJ.trim().indexOf("!") && (eJ.important = !0, eJ.raws.important = sJ, ZJ = cJ)
            }
            if ("space" !== sJ[0] && "comment" !== sJ[0]) break
          }
          ZJ.some((JJ => "space" !== JJ[0] && "comment" !== JJ[0])) && (eJ.raws.between += PJ.map((JJ => JJ[1])).join(""), PJ = []), this.raw(eJ, "value", PJ.concat(ZJ), cJ), eJ.value.includes(":") && !cJ && this.checkMissedSemicolon(ZJ)
        }
        doubleColon(JJ) {
          throw this.input.error("Double colon", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + JJ[1].length
          })
        }
        emptyRule(JJ) {
          let ZJ = new nJ;
          this.init(ZJ, JJ[2]), ZJ.selector = "", ZJ.raws.between = "", this.current = ZJ
        }
        end(JJ) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.vI(JJ[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(JJ)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.vI(this.tokenizer.position())
        }
        freeSemicolon(JJ) {
          if (this.spaces += JJ[1], this.current.nodes) {
            let JJ = this.current.nodes[this.current.nodes.length - 1];
            JJ && "rule" === JJ.type && !JJ.raws.ownSemicolon && (JJ.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        vI(JJ) {
          let ZJ = this.input.fromOffset(JJ);
          return {
            column: ZJ.col,
            line: ZJ.line,
            offset: JJ
          }
        }
        init(JJ, ZJ) {
          this.current.push(JJ), JJ.source = {
            input: this.input,
            start: this.vI(ZJ)
          }, JJ.raws.before = this.spaces, this.spaces = "", "comment" !== JJ.type && (this.semicolon = !1)
        }
        other(JJ) {
          let ZJ = !1,
            cJ = null,
            eJ = !1,
            sJ = null,
            nJ = [],
            WJ = JJ[1].startsWith("--"),
            PJ = [],
            xJ = JJ;
          for (; xJ;) {
            if (cJ = xJ[0], PJ.push(xJ), "(" === cJ || "[" === cJ) sJ || (sJ = xJ), nJ.push("(" === cJ ? ")" : "]");
            else if (WJ && eJ && "{" === cJ) sJ || (sJ = xJ), nJ.push("}");
            else if (0 === nJ.length) {
              if (";" === cJ) {
                if (eJ) return void this.decl(PJ, WJ);
                break
              }
              if ("{" === cJ) return void this.rule(PJ);
              if ("}" === cJ) {
                this.tokenizer.back(PJ.pop()), ZJ = !0;
                break
              }
              ":" === cJ && (eJ = !0)
            } else cJ === nJ[nJ.length - 1] && (nJ.pop(), 0 === nJ.length && (sJ = null));
            xJ = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ZJ = !0), nJ.length > 0 && this.unclosedBracket(sJ), ZJ && eJ) {
            if (!WJ)
              for (; PJ.length && (xJ = PJ[PJ.length - 1][0], "space" === xJ || "comment" === xJ);) this.tokenizer.back(PJ.pop());
            this.decl(PJ, WJ)
          } else this.unknownWord(PJ)
        }
        parse() {
          let JJ;
          for (; !this.tokenizer.endOfFile();) switch (JJ = this.tokenizer.nextToken(), JJ[0]) {
            case "space":
              this.spaces += JJ[1];
              break;
            case ";":
              this.freeSemicolon(JJ);
              break;
            case "}":
              this.end(JJ);
              break;
            case "comment":
              this.comment(JJ);
              break;
            case "at-word":
              this.atrule(JJ);
              break;
            case "{":
              this.emptyRule(JJ);
              break;
            default:
              this.other(JJ)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(JJ, ZJ, cJ, eJ) {
          let sJ, nJ, PJ, xJ, FJ = cJ.length,
            iJ = "",
            hJ = !0;
          for (let SJ = 0; SJ < FJ; SJ += 1) sJ = cJ[SJ], nJ = sJ[0], "space" !== nJ || SJ !== FJ - 1 || eJ ? "comment" === nJ ? (xJ = cJ[SJ - 1] ? cJ[SJ - 1][0] : "empty", PJ = cJ[SJ + 1] ? cJ[SJ + 1][0] : "empty", WJ[xJ] || WJ[PJ] || "," === iJ.slice(-1) ? hJ = !1 : iJ += sJ[1]) : iJ += sJ[1] : hJ = !1;
          if (!hJ) {
            let eJ = cJ.reduce(((JJ, ZJ) => JJ + ZJ[1]), "");
            JJ.raws[ZJ] = {
              raw: eJ,
              value: iJ
            }
          }
          JJ[ZJ] = iJ
        }
        rule(JJ) {
          JJ.pop();
          let ZJ = new nJ;
          this.init(ZJ, JJ[0][2]), ZJ.raws.between = this.spacesAndCommentsFromEnd(JJ), this.raw(ZJ, "selector", JJ), this.current = ZJ
        }
        spacesAndCommentsFromEnd(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[JJ.length - 1][0], "space" === ZJ || "comment" === ZJ);) cJ = JJ.pop()[1] + cJ;
          return cJ
        }
        spacesAndCommentsFromStart(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[0][0], "space" === ZJ || "comment" === ZJ);) cJ += JJ.shift()[1];
          return cJ
        }
        spacesFromEnd(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[JJ.length - 1][0], "space" === ZJ);) cJ = JJ.pop()[1] + cJ;
          return cJ
        }
        stringFrom(JJ, ZJ) {
          let cJ = "";
          for (let eJ = ZJ; eJ < JJ.length; eJ++) cJ += JJ[eJ][1];
          return JJ.splice(ZJ, JJ.length - ZJ), cJ
        }
        unclosedBlock() {
          let JJ = this.current.source.start;
          throw this.input.error("Unclosed block", JJ.line, JJ.column)
        }
        unclosedBracket(JJ) {
          throw this.input.error("Unclosed bracket", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + 1
          })
        }
        unexpectedClose(JJ) {
          throw this.input.error("Unexpected }", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + 1
          })
        }
        unknownWord(JJ) {
          throw this.input.error("Unknown word", {
            offset: JJ[0][2]
          }, {
            offset: JJ[0][2] + JJ[0][1].length
          })
        }
        unnamedAtrule(JJ, ZJ) {
          throw this.input.error("At-rule without name", {
            offset: ZJ[2]
          }, {
            offset: ZJ[2] + ZJ[1].length
          })
        }
      }
    }

    function Dc() {
      if (hc) return ic;
      hc = 1;
      let JJ = kc(),
        ZJ = yc(),
        cJ = Qc();

      function eJ(JJ, eJ) {
        let sJ = new cJ(JJ, eJ),
          nJ = new ZJ(sJ);
        try {
          nJ.parse()
        } catch (WJ) {
          throw WJ
        }
        return nJ.root
      }
      return ic = eJ, eJ.default = eJ, JJ.registerParse(eJ), ic
    }

    function Bc() {
      if (Rc) return Sc;
      Rc = 1;
      let {
        isClean: JJ,
        my: ZJ
      } = Ac(), cJ = Vc(), eJ = Ec(), sJ = kc(), nJ = dc(), WJ = (Mc(), uc()), PJ = Dc(), xJ = Kc();
      const FJ = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        iJ = {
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
        hJ = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function SJ(JJ) {
        return "object" === typeof JJ && "function" === typeof JJ.then
      }

      function RJ(JJ) {
        let ZJ = !1,
          cJ = FJ[JJ.type];
        return "decl" === JJ.type ? ZJ = JJ.prop.toLowerCase() : "atrule" === JJ.type && (ZJ = JJ.name.toLowerCase()), ZJ && JJ.append ? [cJ, cJ + "-" + ZJ, 0, cJ + "Exit", cJ + "Exit-" + ZJ] : ZJ ? [cJ, cJ + "-" + ZJ, cJ + "Exit", cJ + "Exit-" + ZJ] : JJ.append ? [cJ, 0, cJ + "Exit"] : [cJ, cJ + "Exit"]
      }

      function CJ(JJ) {
        let ZJ;
        return ZJ = "document" === JJ.type ? ["Document", 0, "DocumentExit"] : "root" === JJ.type ? ["Root", 0, "RootExit"] : RJ(JJ), {
          eventIndex: 0,
          events: ZJ,
          iterator: 0,
          node: JJ,
          visitorIndex: 0,
          visitors: []
        }
      }

      function tJ(ZJ) {
        return ZJ[JJ] = !1, ZJ.nodes && ZJ.nodes.forEach((JJ => tJ(JJ))), ZJ
      }
      let gJ = {};
      class pJ {
        constructor(JJ, cJ, eJ) {
          let nJ;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof cJ || null === cJ || "root" !== cJ.type && "document" !== cJ.type)
            if (cJ instanceof pJ || cJ instanceof WJ) nJ = tJ(cJ.root), cJ.map && ("undefined" === typeof eJ.map && (eJ.map = {}), eJ.map.inline || (eJ.map.inline = !1), eJ.map.prev = cJ.map);
            else {
              let JJ = PJ;
              eJ.syntax && (JJ = eJ.syntax.parse), eJ.parser && (JJ = eJ.parser), JJ.parse && (JJ = JJ.parse);
              try {
                nJ = JJ(cJ, eJ)
              } catch (xJ) {
                this.processed = !0, this.error = xJ
              }
              nJ && !nJ[ZJ] && sJ.rebuild(nJ)
            }
          else nJ = tJ(cJ);
          this.result = new WJ(JJ, nJ, eJ), this.helpers = {
            ...gJ,
            postcss: gJ,
            result: this.result
          }, this.plugins = this.processor.plugins.map((JJ => "object" === typeof JJ && JJ.prepare ? {
            ...JJ,
            ...JJ.prepare(this.result)
          } : JJ))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (JJ) {
          return this.async().catch(JJ)
        } finally(JJ) {
          return this.async().then(JJ, JJ)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(JJ, ZJ) {
          let cJ = this.result.lastPlugin;
          try {
            ZJ && ZJ.addToError(JJ), this.error = JJ, "CssSyntaxError" !== JJ.name || JJ.plugin ? cJ.postcssVersion : (JJ.plugin = cJ.postcssPlugin, JJ.setMessage())
          } catch (eJ) {
            console && console.error && console.error(eJ)
          }
          return JJ
        }
        prepareVisitors() {
          this.listeners = {};
          let JJ = (JJ, ZJ, cJ) => {
            this.listeners[ZJ] || (this.listeners[ZJ] = []), this.listeners[ZJ].push([JJ, cJ])
          };
          for (let ZJ of this.plugins)
            if ("object" === typeof ZJ)
              for (let cJ in ZJ) {
                if (!iJ[cJ] && /^[A-Z]/.test(cJ)) throw new Error(`Unknown event ${cJ} in ${ZJ.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hJ[cJ])
                  if ("object" === typeof ZJ[cJ])
                    for (let eJ in ZJ[cJ]) JJ(ZJ, "*" === eJ ? cJ : cJ + "-" + eJ.toLowerCase(), ZJ[cJ][eJ]);
                  else "function" === typeof ZJ[cJ] && JJ(ZJ, cJ, ZJ[cJ])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let JJ = 0; JJ < this.plugins.length; JJ++) {
            let cJ = this.plugins[JJ],
              eJ = this.runOnRoot(cJ);
            if (SJ(eJ)) try {
              await eJ
            } catch (ZJ) {
              throw this.handleError(ZJ)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ZJ = this.result.root;
            for (; !ZJ[JJ];) {
              ZJ[JJ] = !0;
              let eJ = [CJ(ZJ)];
              for (; eJ.length > 0;) {
                let JJ = this.visitTick(eJ);
                if (SJ(JJ)) try {
                  await JJ
                } catch (cJ) {
                  let JJ = eJ[eJ.length - 1].node;
                  throw this.handleError(cJ, JJ)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [JJ, eJ] of this.listeners.OnceExit) {
                this.result.lastPlugin = JJ;
                try {
                  if ("document" === ZJ.type) {
                    let JJ = ZJ.nodes.map((JJ => eJ(JJ, this.helpers)));
                    await Promise.all(JJ)
                  } else await eJ(ZJ, this.helpers)
                } catch (cJ) {
                  throw this.handleError(cJ)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(JJ) {
          this.result.lastPlugin = JJ;
          try {
            if ("object" === typeof JJ && JJ.Once) {
              if ("document" === this.result.root.type) {
                let ZJ = this.result.root.nodes.map((ZJ => JJ.Once(ZJ, this.helpers)));
                return SJ(ZJ[0]) ? Promise.all(ZJ) : ZJ
              }
              return JJ.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof JJ) return JJ(this.result.root, this.result)
          } catch (ZJ) {
            throw this.handleError(ZJ)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let JJ = this.result.opts,
            ZJ = eJ;
          JJ.syntax && (ZJ = JJ.syntax.stringify), JJ.stringifier && (ZJ = JJ.stringifier), ZJ.stringify && (ZJ = ZJ.stringify);
          let sJ = new cJ(ZJ, this.result.root, this.result.opts).generate();
          return this.result.css = sJ[0], this.result.map = sJ[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let JJ of this.plugins) {
            if (SJ(this.runOnRoot(JJ))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ZJ = this.result.root;
            for (; !ZJ[JJ];) ZJ[JJ] = !0, this.walkSync(ZJ);
            if (this.listeners.OnceExit)
              if ("document" === ZJ.type)
                for (let JJ of ZJ.nodes) this.visitSync(this.listeners.OnceExit, JJ);
              else this.visitSync(this.listeners.OnceExit, ZJ)
          }
          return this.result
        }
        then(JJ, ZJ) {
          return this.async().then(JJ, ZJ)
        }
        toString() {
          return this.css
        }
        visitSync(JJ, ZJ) {
          for (let [eJ, sJ] of JJ) {
            let JJ;
            this.result.lastPlugin = eJ;
            try {
              JJ = sJ(ZJ, this.helpers)
            } catch (cJ) {
              throw this.handleError(cJ, ZJ.proxyOf)
            }
            if ("root" !== ZJ.type && "document" !== ZJ.type && !ZJ.parent) return !0;
            if (SJ(JJ)) throw this.getAsyncError()
          }
        }
        visitTick(ZJ) {
          let cJ = ZJ[ZJ.length - 1],
            {
              node: eJ,
              visitors: sJ
            } = cJ;
          if ("root" !== eJ.type && "document" !== eJ.type && !eJ.parent) return void ZJ.pop();
          if (sJ.length > 0 && cJ.visitorIndex < sJ.length) {
            let [JJ, ZJ] = sJ[cJ.visitorIndex];
            cJ.visitorIndex += 1, cJ.visitorIndex === sJ.length && (cJ.visitors = [], cJ.visitorIndex = 0), this.result.lastPlugin = JJ;
            try {
              return ZJ(eJ.toProxy(), this.helpers)
            } catch (WJ) {
              throw this.handleError(WJ, eJ)
            }
          }
          if (0 !== cJ.iterator) {
            let sJ, nJ = cJ.iterator;
            for (; sJ = eJ.nodes[eJ.indexes[nJ]];)
              if (eJ.indexes[nJ] += 1, !sJ[JJ]) return sJ[JJ] = !0, void ZJ.push(CJ(sJ));
            cJ.iterator = 0, delete eJ.indexes[nJ]
          }
          let nJ = cJ.events;
          for (; cJ.eventIndex < nJ.length;) {
            let ZJ = nJ[cJ.eventIndex];
            if (cJ.eventIndex += 1, 0 === ZJ) return void(eJ.nodes && eJ.nodes.length && (eJ[JJ] = !0, cJ.iterator = eJ.getIterator()));
            if (this.listeners[ZJ]) return void(cJ.visitors = this.listeners[ZJ])
          }
          ZJ.pop()
        }
        walkSync(ZJ) {
          ZJ[JJ] = !0;
          let cJ = RJ(ZJ);
          for (let eJ of cJ)
            if (0 === eJ) ZJ.nodes && ZJ.each((ZJ => {
              ZJ[JJ] || this.walkSync(ZJ)
            }));
            else {
              let JJ = this.listeners[eJ];
              if (JJ && this.visitSync(JJ, ZJ.toProxy())) return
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
      return pJ.registerPostcss = JJ => {
        gJ = JJ
      }, Sc = pJ, pJ.default = pJ, xJ.registerLazyResult(pJ), nJ.registerLazyResult(pJ), Sc
    }

    function rc() {
      if (pc) return gc;
      pc = 1;
      let JJ = function() {
          if (tc) return Cc;
          tc = 1;
          let JJ = Vc(),
            ZJ = Ec(),
            cJ = (Mc(), Dc());
          const eJ = uc();
          class sJ {
            constructor(cJ, sJ, nJ) {
              let WJ;
              sJ = sJ.toString(), this.stringified = !1, this._processor = cJ, this._css = sJ, this._opts = nJ, this._map = void 0;
              let PJ = ZJ;
              this.result = new eJ(this._processor, WJ, this._opts), this.result.css = sJ;
              let xJ = this;
              Object.defineProperty(this.result, "root", {
                get: () => xJ.root
              });
              let FJ = new JJ(PJ, WJ, this._opts, sJ);
              if (FJ.isMap()) {
                let [JJ, ZJ] = FJ.generate();
                JJ && (this.result.css = JJ), ZJ && (this.result.map = ZJ)
              } else FJ.clearAnnotation(), this.result.css = FJ.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (JJ) {
              return this.async().catch(JJ)
            } finally(JJ) {
              return this.async().then(JJ, JJ)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(JJ, ZJ) {
              return this.async().then(JJ, ZJ)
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
              let JJ, ZJ = cJ;
              try {
                JJ = ZJ(this._css, this._opts)
              } catch (eJ) {
                this.error = eJ
              }
              if (this.error) throw this.error;
              return this._root = JJ, JJ
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Cc = sJ, sJ.default = sJ, Cc
        }(),
        ZJ = Bc(),
        cJ = dc(),
        eJ = Kc();
      class sJ {
        constructor() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(JJ)
        }
        normalize(JJ) {
          let ZJ = [];
          for (let cJ of JJ)
            if (!0 === cJ.postcss ? cJ = cJ() : cJ.postcss && (cJ = cJ.postcss), "object" === typeof cJ && Array.isArray(cJ.plugins)) ZJ = ZJ.concat(cJ.plugins);
            else if ("object" === typeof cJ && cJ.postcssPlugin) ZJ.push(cJ);
          else if ("function" === typeof cJ) ZJ.push(cJ);
          else {
            if ("object" !== typeof cJ || !cJ.parse && !cJ.stringify) throw new Error(cJ + " is not a PostCSS plugin")
          }
          return ZJ
        }
        process(cJ) {
          let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || eJ.parser || eJ.stringifier || eJ.syntax ? new ZJ(this, cJ, eJ) : new JJ(this, cJ, eJ)
        }
        use(JJ) {
          return this.plugins = this.plugins.concat(this.normalize([JJ])), this
        }
      }
      return gc = sJ, sJ.default = sJ, eJ.registerProcessor(sJ), cJ.registerProcessor(sJ), gc
    }
    const mc = SZ(function() {
      if (wc) return Ic;
      wc = 1;
      let JJ = IZ(),
        ZJ = ac(),
        cJ = Bc(),
        eJ = kc(),
        sJ = rc(),
        nJ = Ec(),
        WJ = function() {
          if (jc) return qc;
          jc = 1;
          let JJ = ac(),
            ZJ = zc(),
            cJ = Gc(),
            eJ = Oc(),
            sJ = Qc(),
            nJ = Kc(),
            WJ = Nc();

          function PJ(xJ, FJ) {
            if (Array.isArray(xJ)) return xJ.map((JJ => PJ(JJ)));
            let {
              inputs: iJ,
              ...hJ
            } = xJ;
            if (iJ) {
              FJ = [];
              for (let JJ of iJ) {
                let cJ = {
                  ...JJ,
                  __proto__: sJ.prototype
                };
                cJ.map && (cJ.map = {
                  ...cJ.map,
                  __proto__: ZJ.prototype
                }), FJ.push(cJ)
              }
            }
            if (hJ.nodes && (hJ.nodes = xJ.nodes.map((JJ => PJ(JJ, FJ)))), hJ.source) {
              let {
                inputId: JJ,
                ...ZJ
              } = hJ.source;
              hJ.source = ZJ, null != JJ && (hJ.source.input = FJ[JJ])
            }
            if ("root" === hJ.type) return new nJ(hJ);
            if ("decl" === hJ.type) return new JJ(hJ);
            if ("rule" === hJ.type) return new WJ(hJ);
            if ("comment" === hJ.type) return new cJ(hJ);
            if ("atrule" === hJ.type) return new eJ(hJ);
            throw new Error("Unknown node type: " + xJ.type)
          }
          return qc = PJ, PJ.default = PJ, qc
        }(),
        PJ = dc(),
        xJ = Yc(),
        FJ = Gc(),
        iJ = Oc(),
        hJ = uc(),
        SJ = Qc(),
        RJ = Dc(),
        CJ = lc(),
        tJ = Nc(),
        gJ = Kc(),
        pJ = Hc();

      function qJ() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return 1 === ZJ.length && Array.isArray(ZJ[0]) && (ZJ = ZJ[0]), new sJ(ZJ)
      }
      return qJ.plugin = function(JJ, ZJ) {
        let cJ, eJ = !1;

        function nJ() {
          console && console.warn && !eJ && (eJ = !0, console.warn(JJ + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(JJ + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let cJ = ZJ(...arguments);
          return cJ.postcssPlugin = JJ, cJ.postcssVersion = (new sJ).version, cJ
        }
        return Object.defineProperty(nJ, "postcss", {
          get: () => (cJ || (cJ = nJ()), cJ)
        }), nJ.process = function(JJ, ZJ, cJ) {
          return qJ([nJ(cJ)]).process(JJ, ZJ)
        }, nJ
      }, qJ.stringify = nJ, qJ.parse = RJ, qJ.fromJSON = WJ, qJ.list = CJ, qJ.comment = JJ => new FJ(JJ), qJ.atRule = JJ => new iJ(JJ), qJ.decl = JJ => new ZJ(JJ), qJ.rule = JJ => new tJ(JJ), qJ.root = JJ => new gJ(JJ), qJ.document = JJ => new PJ(JJ), qJ.CssSyntaxError = JJ, qJ.Declaration = ZJ, qJ.HO = eJ, qJ.Processor = sJ, qJ.Document = PJ, qJ.Comment = FJ, qJ.Warning = xJ, qJ.AtRule = iJ, qJ.Result = hJ, qJ.Input = SJ, qJ.Rule = tJ, qJ.Root = gJ, qJ.Node = pJ, cJ.registerPostcss(qJ), Ic = qJ, qJ.default = qJ, Ic
    }());
    mc.stringify, mc.fromJSON, mc.plugin, mc.parse, mc.list, mc.document, mc.comment, mc.atRule, mc.rule, mc.decl, mc.root, mc.CssSyntaxError, mc.Declaration, mc.HO, mc.Processor, mc.Document, mc.Comment, mc.Warning, mc.AtRule, mc.Result, mc.Input, mc.Rule, mc.Root, mc.Node;
    const fc = {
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

    function Xc(JJ, ZJ) {
      const cJ = null == ZJ ? void 0 : ZJ.stylesWithHoverClass.get(JJ);
      if (cJ) return cJ;
      let eJ = JJ;
      try {
        eJ = mc([iZ, hZ]).process(JJ).css
      } catch (sJ) {
        console.warn("Failed to adapt css for replay", sJ)
      }
      return null == ZJ || ZJ.stylesWithHoverClass.set(JJ, eJ), eJ
    }

    function Uc() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Tc = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      oc = new WeakSet;

    function Je(JJ) {
      if (JJ.UNSAFE_allowUnprotectedRebuild) return;
      const ZJ = JJ.doc.defaultView;
      if (ZJ && (!oc.has(JJ.doc) || ! function(JJ) {
          if (!JJ || "IFRAME" !== JJ.tagName) return !1;
          if (!("sandbox" in JJ)) return !1;
          const ZJ = Array.from(JJ.sandbox);
          return 1 === ZJ.length && "allow-same-origin" === ZJ[0]
        }(ZJ.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ze(JJ, ZJ, cJ, eJ) {
      const {
        doc: sJ,
        hackCss: nJ,
        cache: WJ
      } = eJ;
      JJ.childNodes.length ? function(JJ, ZJ, cJ, eJ) {
        const sJ = [];
        for (const iJ of JJ.childNodes) iJ.type === xJ.Text && sJ.push(iJ);
        const nJ = ZJ.split("/* rr_split */");
        for (; nJ.length > 1 && nJ.length > sJ.length;) nJ.splice(-2, 2, nJ.slice(-2).join(""));
        let WJ = "";
        cJ && (WJ = Xc(nJ.join(""), eJ));
        let PJ = 0,
          FJ = -1;
        for (let xJ = 0; xJ < sJ.length && xJ !== nJ.length; xJ++) {
          const JJ = sJ[xJ];
          let ZJ = nJ[xJ];
          const eJ = xJ < nJ.length - 1 ? nJ[xJ + 1] : null;
          if (cJ && eJ) {
            let JJ = PJ,
              cJ = eJ.length;
            cJ = Math.min(cJ, 30);
            let sJ = !1;
            for (; cJ > 2; cJ--) {
              const ZJ = eJ.substring(0, cJ),
                nJ = WJ.substring(PJ).indexOf(ZJ);
              if (sJ = -1 !== nJ, sJ) {
                JJ += nJ;
                break
              }
            }
            sJ || (JJ += ZJ.length), ZJ = WJ.substring(PJ, JJ), PJ = JJ
          } else cJ && (ZJ = WJ.substring(PJ)); - 1 !== FJ && (ZJ = ZJ.substring(FJ)), eJ && (-1 !== FJ || ZJ.endsWith("0p") && eJ.startsWith("x")) && (FJ = eJ.indexOf("}"), -1 !== FJ && (FJ += 1, ZJ += eJ.substring(0, FJ))), JJ.textContent = ZJ
        }
      }(JJ, cJ, nJ, WJ) : (nJ && (cJ = Xc(cJ, WJ)), ZJ.appendChild(sJ.createTextNode(cJ)))
    }

    function ce(JJ, ZJ) {
      var cJ;
      const {
        doc: eJ,
        hackCss: sJ,
        cache: nJ
      } = ZJ;
      switch (JJ.type) {
        case xJ.Document:
          return eJ.implementation.createDocument(null, "", null);
        case xJ.DocumentType:
          return eJ.implementation.createDocumentType(JJ.name || "html", JJ.publicId, JJ.systemId);
        case xJ.Element: {
          const sJ = function(JJ) {
            let ZJ = fc[JJ.tagName] ? fc[JJ.tagName] : JJ.tagName;
            return "link" === ZJ && JJ.attributes._cssText && (ZJ = "style"), ZJ
          }(JJ);
          let nJ;
          JJ.isSVG ? nJ = eJ.createElementNS("http://www.w3.org/2000/svg", sJ) : (JJ.isCustom && (null == (cJ = eJ.defaultView) ? void 0 : cJ.customElements) && !eJ.defaultView.customElements.get(JJ.tagName) && eJ.defaultView.customElements.define(JJ.tagName, class extends eJ.defaultView.HTMLElement {}), nJ = eJ.createElement(sJ));
          const PJ = {};
          for (const cJ in JJ.attributes) {
            if (!Object.prototype.hasOwnProperty.call(JJ.attributes, cJ)) continue;
            let xJ = JJ.attributes[cJ];
            if (("option" !== sJ || "selected" !== cJ || !1 !== xJ) && null !== xJ)
              if (!0 === xJ && (xJ = ""), cJ.startsWith("rr_")) PJ[cJ] = xJ;
              else {
                if ("string" !== typeof xJ);
                else {
                  if ("style" === sJ && "_cssText" === cJ) {
                    Ze(JJ, nJ, xJ, ZJ);
                    continue
                  }
                  if ("textarea" === sJ && "value" === cJ) {
                    nJ.appendChild(eJ.createTextNode(xJ)), JJ.childNodes = [];
                    continue
                  }
                }
                try {
                  if (JJ.isSVG && "xlink:href" === cJ) nJ.setAttributeNS("http://www.w3.org/1999/xlink", cJ, xJ.toString());
                  else if ("onload" === cJ || "onclick" === cJ || "onmouse" === cJ.substring(0, 7)) nJ.setAttribute("_" + cJ, xJ.toString());
                  else {
                    if ("meta" === sJ && "Content-Security-Policy" === JJ.attributes["http-equiv"] && "content" === cJ) {
                      nJ.setAttribute("csp-content", xJ.toString());
                      continue
                    }
                    "link" === sJ && ("preload" === JJ.attributes.rel && "script" === JJ.attributes.as || "modulepreload" === JJ.attributes.rel) || "link" === sJ && "prefetch" === JJ.attributes.rel && "string" === typeof JJ.attributes.href && "js" === VJ(JJ.attributes.href) || ("img" === sJ && JJ.attributes.srcset && JJ.attributes.rr_dataURL ? nJ.setAttribute("rrweb-original-srcset", JJ.attributes.srcset) : nJ.setAttribute(cJ, xJ.toString()))
                  }
                } catch (WJ) {}
              }
          }
          for (const ZJ in PJ) {
            const cJ = PJ[ZJ];
            if ("canvas" === sJ && "rr_dataURL" === ZJ) {
              const JJ = eJ.createElement("img");
              JJ.onload = () => {
                const ZJ = nJ.getContext("2d");
                ZJ && ZJ.drawImage(JJ, 0, 0, JJ.width, JJ.height)
              }, JJ.src = cJ.toString(), nJ.RRNodeType && (nJ.rr_dataURL = cJ.toString())
            } else if ("img" === sJ && "rr_dataURL" === ZJ) {
              const ZJ = nJ;
              ZJ.currentSrc.startsWith("data:") || (ZJ.setAttribute("rrweb-original-src", JJ.attributes.src), ZJ.src = cJ.toString())
            }
            if ("rr_width" === ZJ) nJ.style.setProperty("width", cJ.toString());
            else if ("rr_height" === ZJ) nJ.style.setProperty("height", cJ.toString());
            else if ("rr_mediaCurrentTime" === ZJ && "number" === typeof cJ) nJ.currentTime = cJ;
            else if ("rr_mediaState" === ZJ) switch (cJ) {
              case "played":
                nJ.play().catch((JJ => console.warn("media playback error", JJ)));
                break;
              case "paused":
                nJ.pause()
            } else "rr_mediaPlaybackRate" === ZJ && "number" === typeof cJ ? nJ.playbackRate = cJ : "rr_mediaMuted" === ZJ && "boolean" === typeof cJ ? nJ.muted = cJ : "rr_mediaLoop" === ZJ && "boolean" === typeof cJ ? nJ.loop = cJ : "rr_mediaVolume" === ZJ && "number" === typeof cJ ? nJ.volume = cJ : "rr_open_mode" === ZJ && nJ.setAttribute("rr_open_mode", cJ)
          }
          if (JJ.isShadowHost)
            if (nJ.shadowRoot)
              for (; nJ.shadowRoot.firstChild;) nJ.shadowRoot.removeChild(nJ.shadowRoot.firstChild);
            else nJ.attachShadow({
              mode: "open"
            });
          return "input" !== sJ && "textarea" !== sJ || nJ.setAttribute("autocomplete", "off"), nJ
        }
        case xJ.Text:
          return JJ.isStyle && sJ ? eJ.createTextNode(Xc(JJ.textContent, nJ)) : eJ.createTextNode(JJ.textContent);
        case xJ.CDATA:
          return eJ.createCDATASection(JJ.textContent);
        case xJ.Comment:
          return eJ.createComment(JJ.textContent);
        default:
          return null
      }
    }

    function ee(JJ, ZJ) {
      const {
        doc: cJ,
        mirror: eJ,
        skipChild: sJ = !1,
        hackCss: nJ = !0,
        afterAppend: WJ,
        cache: PJ
      } = ZJ;
      if (eJ.has(JJ.id)) {
        const ZJ = eJ.weJ(JJ.id),
          cJ = eJ.getMeta(ZJ);
        if (iJ = JJ, (FJ = cJ) && iJ && FJ.type === iJ.type && (FJ.type === xJ.Document ? FJ.compatMode === iJ.compatMode : FJ.type === xJ.DocumentType ? FJ.name === iJ.name && FJ.publicId === iJ.publicId && FJ.systemId === iJ.systemId : FJ.type === xJ.Comment || FJ.type === xJ.Text || FJ.type === xJ.CDATA ? FJ.textContent === iJ.textContent : FJ.type === xJ.Element && FJ.tagName === iJ.tagName && JSON.stringify(FJ.attributes) === JSON.stringify(iJ.attributes) && FJ.isSVG === iJ.isSVG && FJ.needBlock === iJ.needBlock)) return eJ.weJ(JJ.id)
      }
      var FJ, iJ;
      let hJ = ce(JJ, {
        doc: cJ,
        hackCss: nJ,
        cache: PJ
      });
      if (!hJ) return null;
      if (JJ.rootId && eJ.weJ(JJ.rootId) !== cJ && eJ.replace(JJ.rootId, cJ), JJ.type === xJ.Document && (cJ.close(), cJ.open(), "BackCompat" === JJ.compatMode && JJ.childNodes && JJ.childNodes[0].type !== xJ.DocumentType && (JJ.childNodes[0].type === xJ.Element && "xmlns" in JJ.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === JJ.childNodes[0].attributes.xmlns ? cJ.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : cJ.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), hJ = cJ), eJ.add(hJ, JJ), (JJ.type === xJ.Document || JJ.type === xJ.Element) && !sJ)
        for (const SJ of JJ.childNodes) {
          const ZJ = ee(SJ, {
            doc: cJ,
            mirror: eJ,
            skipChild: !1,
            hackCss: nJ,
            afterAppend: WJ,
            cache: PJ
          });
          if (ZJ) {
            if (SJ.isShadow && IJ(hJ) && hJ.shadowRoot) hJ.shadowRoot.appendChild(ZJ);
            else if (JJ.type === xJ.Document && SJ.type == xJ.Element) {
              const JJ = ZJ;
              let cJ = null;
              JJ.childNodes.forEach((JJ => {
                "BODY" === JJ.nodeName && (cJ = JJ)
              })), cJ ? (JJ.removeChild(cJ), hJ.appendChild(ZJ), JJ.appendChild(cJ)) : hJ.appendChild(ZJ)
            } else hJ.appendChild(ZJ);
            WJ && WJ(ZJ, SJ.id)
          } else console.warn("Failed to rebuild", SJ)
        }
      return hJ
    }

    function se(JJ, ZJ) {
      Je(ZJ);
      const {
        doc: cJ,
        onVisit: eJ,
        hackCss: sJ = !0,
        afterAppend: nJ,
        cache: WJ,
        mirror: PJ = new EJ
      } = ZJ, FJ = ee(JJ, {
        doc: cJ,
        mirror: PJ,
        skipChild: !1,
        hackCss: sJ,
        afterAppend: nJ,
        cache: WJ
      });
      return function(JJ, ZJ) {
        for (const eJ of JJ.getIds()) JJ.has(eJ) && (cJ = JJ.weJ(eJ), ZJ(cJ));
        var cJ
      }(PJ, (JJ => {
        eJ && eJ(JJ),
          function(JJ, ZJ) {
            const cJ = ZJ.getMeta(JJ);
            if ((null == cJ ? void 0 : cJ.type) !== xJ.Element) return;
            const eJ = JJ;
            for (const sJ in cJ.attributes) {
              if (!Object.prototype.hasOwnProperty.call(cJ.attributes, sJ) || !sJ.startsWith("rr_")) continue;
              const JJ = cJ.attributes[sJ];
              "rr_scrollLeft" === sJ && (eJ.scrollLeft = JJ), "rr_scrollTop" === sJ && (eJ.scrollTop = JJ)
            }
          }(JJ, PJ)
      })), FJ
    }
    var ne = Object.defineProperty,
      We = (JJ, ZJ, cJ) => ((JJ, ZJ, cJ) => ZJ in JJ ? ne(JJ, ZJ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cJ
      }) : JJ[ZJ] = cJ)(JJ, "symbol" !== typeof ZJ ? ZJ + "" : ZJ, cJ),
      Pe = Object.defineProperty,
      xe = (JJ, ZJ, cJ) => ((JJ, ZJ, cJ) => ZJ in JJ ? Pe(JJ, ZJ, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: cJ
      }) : JJ[ZJ] = cJ)(JJ, "symbol" !== typeof ZJ ? ZJ + "" : ZJ, cJ);
    Date.now().toString();
    let Fe = class {
      constructor() {
        xe(this, "idNodeMap", new Map), xe(this, "nodeMetaMap", new WeakMap)
      }
      getId(JJ) {
        var ZJ;
        if (!JJ) return -1;
        return (null == (ZJ = this.getMeta(JJ)) ? void 0 : ZJ.id) ?? -1
      }
      weJ(JJ) {
        return this.idNodeMap.get(JJ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(JJ) {
        return this.nodeMetaMap.get(JJ) || null
      }
      removeNodeFromMap(JJ) {
        const ZJ = this.getId(JJ);
        this.idNodeMap.delete(ZJ), JJ.childNodes && JJ.childNodes.forEach((JJ => this.removeNodeFromMap(JJ)))
      }
      has(JJ) {
        return this.idNodeMap.has(JJ)
      }
      hasNode(JJ) {
        return this.nodeMetaMap.has(JJ)
      }
      add(JJ, ZJ) {
        const cJ = ZJ.id;
        this.idNodeMap.set(cJ, JJ), this.nodeMetaMap.set(JJ, ZJ)
      }
      replace(JJ, ZJ) {
        const cJ = this.weJ(JJ);
        if (cJ) {
          const JJ = this.nodeMetaMap.get(cJ);
          JJ && this.nodeMetaMap.set(ZJ, JJ)
        }
        this.idNodeMap.set(JJ, ZJ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function ie(JJ) {
      return JJ && JJ.__esModule && Object.prototype.hasOwnProperty.call(JJ, "default") ? JJ.default : JJ
    }

    function he(JJ) {
      if (JJ.__esModule) return JJ;
      var ZJ = JJ.default;
      if ("function" == typeof ZJ) {
        var cJ = function JJ() {
          return this instanceof JJ ? Reflect.construct(ZJ, arguments, this.constructor) : ZJ.apply(this, arguments)
        };
        cJ.prototype = ZJ.prototype
      } else cJ = {};
      return Object.defineProperty(cJ, "__esModule", {
        value: !0
      }), Object.keys(JJ).forEach((function(ZJ) {
        var eJ = Object.getOwnPropertyDescriptor(JJ, ZJ);
        Object.defineProperty(cJ, ZJ, eJ.get ? eJ : {
          enumerable: !0,
          get: function() {
            return JJ[ZJ]
          }
        })
      })), cJ
    }
    var Se, Re = {
      exports: {}
    };

    function Ce() {
      if (Se) return Re.exports;
      Se = 1;
      var JJ = String,
        ZJ = function() {
          return {
            isColorSupported: !1,
            reset: JJ,
            bold: JJ,
            dim: JJ,
            italic: JJ,
            underline: JJ,
            inverse: JJ,
            hidden: JJ,
            strikethrough: JJ,
            black: JJ,
            red: JJ,
            green: JJ,
            yellow: JJ,
            blue: JJ,
            magenta: JJ,
            cyan: JJ,
            white: JJ,
            gray: JJ,
            bgBlack: JJ,
            bgRed: JJ,
            bgGreen: JJ,
            bgYellow: JJ,
            bgBlue: JJ,
            bgMagenta: JJ,
            bgCyan: JJ,
            bgWhite: JJ
          }
        };
      return Re.exports = ZJ(), Re.exports.createColors = ZJ, Re.exports
    }
    const te = he(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ge, pe;

    function qe() {
      if (pe) return ge;
      pe = 1;
      let JJ = Ce(),
        ZJ = te;
      class cJ extends Error {
        constructor(JJ, ZJ, eJ, sJ, nJ, WJ) {
          super(JJ), this.name = "CssSyntaxError", this.reason = JJ, nJ && (this.file = nJ), sJ && (this.source = sJ), WJ && (this.plugin = WJ), "undefined" !== typeof ZJ && "undefined" !== typeof eJ && ("number" === typeof ZJ ? (this.line = ZJ, this.column = eJ) : (this.line = ZJ.line, this.column = ZJ.column, this.endLine = eJ.line, this.endColumn = eJ.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, cJ)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(cJ) {
          if (!this.source) return "";
          let eJ = this.source;
          null == cJ && (cJ = JJ.isColorSupported), ZJ && cJ && (eJ = ZJ(eJ));
          let sJ, nJ, WJ = eJ.split(/\r?\n/),
            PJ = Math.max(this.line - 3, 0),
            xJ = Math.min(this.line + 2, WJ.length),
            FJ = String(xJ).length;
          if (cJ) {
            let {
              bold: ZJ,
              gray: cJ,
              red: eJ
            } = JJ.createColors(!0);
            sJ = JJ => ZJ(eJ(JJ)), nJ = JJ => cJ(JJ)
          } else sJ = nJ = JJ => JJ;
          return WJ.slice(PJ, xJ).map(((JJ, ZJ) => {
            let cJ = PJ + 1 + ZJ,
              eJ = " " + (" " + cJ).slice(-FJ) + " | ";
            if (cJ === this.line) {
              let ZJ = nJ(eJ.replace(/\d/g, " ")) + JJ.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sJ(">") + nJ(eJ) + JJ + "\n " + ZJ + sJ("^")
            }
            return " " + nJ(eJ) + JJ
          })).join("\n")
        }
        toString() {
          let JJ = this.showSourceCode();
          return JJ && (JJ = "\n\n" + JJ + "\n"), this.name + ": " + this.message + JJ
        }
      }
      return ge = cJ, cJ.default = cJ, ge
    }
    var je, Ie, we, Le, Ae, be, Ee, He, ae, ve, ze, Qe, Ve, Ge, ke, de, Me, Ye, ue, Oe, Ke, le, Ne, ye, De, Be, re, me, fe, Xe, Ue, Te, oe, Zs, cs, es, ss, ns, Ws, Ps, xs, Fs, is, hs, Ss, Rs, Cs, ts, gs, ps, qs, Is, ws, Ls = {};

    function As() {
      return je || (je = 1, Ls.isClean = Symbol("isClean"), Ls.my = Symbol("my")), Ls
    }

    function bs() {
      if (we) return Ie;
      we = 1;
      const JJ = {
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
      class ZJ {
        constructor(JJ) {
          this.builder = JJ
        }
        atrule(JJ, ZJ) {
          let cJ = "@" + JJ.name,
            eJ = JJ.params ? this.rawValue(JJ, "params") : "";
          if ("undefined" !== typeof JJ.raws.afterName ? cJ += JJ.raws.afterName : eJ && (cJ += " "), JJ.nodes) this.block(JJ, cJ + eJ);
          else {
            let sJ = (JJ.raws.between || "") + (ZJ ? ";" : "");
            this.builder(cJ + eJ + sJ, JJ)
          }
        }
        beforeAfter(JJ, ZJ) {
          let cJ;
          cJ = "decl" === JJ.type ? this.raw(JJ, null, "beforeDecl") : "comment" === JJ.type ? this.raw(JJ, null, "beforeComment") : "before" === ZJ ? this.raw(JJ, null, "beforeRule") : this.raw(JJ, null, "beforeClose");
          let eJ = JJ.parent,
            sJ = 0;
          for (; eJ && "root" !== eJ.type;) sJ += 1, eJ = eJ.parent;
          if (cJ.includes("\n")) {
            let ZJ = this.raw(JJ, null, "indent");
            if (ZJ.length)
              for (let JJ = 0; JJ < sJ; JJ++) cJ += ZJ
          }
          return cJ
        }
        block(JJ, ZJ) {
          let cJ, eJ = this.raw(JJ, "between", "beforeOpen");
          this.builder(ZJ + eJ + "{", JJ, "start"), JJ.nodes && JJ.nodes.length ? (this.body(JJ), cJ = this.raw(JJ, "after")) : cJ = this.raw(JJ, "after", "emptyBody"), cJ && this.builder(cJ), this.builder("}", JJ, "end")
        }
        body(JJ) {
          let ZJ = JJ.nodes.length - 1;
          for (; ZJ > 0 && "comment" === JJ.nodes[ZJ].type;) ZJ -= 1;
          let cJ = this.raw(JJ, "semicolon");
          for (let eJ = 0; eJ < JJ.nodes.length; eJ++) {
            let sJ = JJ.nodes[eJ],
              nJ = this.raw(sJ, "before");
            nJ && this.builder(nJ), this.stringify(sJ, ZJ !== eJ || cJ)
          }
        }
        comment(JJ) {
          let ZJ = this.raw(JJ, "left", "commentLeft"),
            cJ = this.raw(JJ, "right", "commentRight");
          this.builder("/*" + ZJ + JJ.text + cJ + "*/", JJ)
        }
        decl(JJ, ZJ) {
          let cJ = this.raw(JJ, "between", "colon"),
            eJ = JJ.prop + cJ + this.rawValue(JJ, "value");
          JJ.important && (eJ += JJ.raws.important || " !important"), ZJ && (eJ += ";"), this.builder(eJ, JJ)
        }
        document(JJ) {
          this.body(JJ)
        }
        raw(ZJ, cJ, eJ) {
          let sJ;
          if (eJ || (eJ = cJ), cJ && (sJ = ZJ.raws[cJ], "undefined" !== typeof sJ)) return sJ;
          let nJ = ZJ.parent;
          if ("before" === eJ) {
            if (!nJ || "root" === nJ.type && nJ.first === ZJ) return "";
            if (nJ && "document" === nJ.type) return ""
          }
          if (!nJ) return JJ[eJ];
          let WJ = ZJ.root();
          if (WJ.rawCache || (WJ.rawCache = {}), "undefined" !== typeof WJ.rawCache[eJ]) return WJ.rawCache[eJ];
          if ("before" === eJ || "after" === eJ) return this.beforeAfter(ZJ, eJ);
          {
            let JJ = "raw" + ((PJ = eJ)[0].toUpperCase() + PJ.slice(1));
            this[JJ] ? sJ = this[JJ](WJ, ZJ) : WJ.walk((JJ => {
              if (sJ = JJ.raws[cJ], "undefined" !== typeof sJ) return !1
            }))
          }
          var PJ;
          return "undefined" === typeof sJ && (sJ = JJ[eJ]), WJ.rawCache[eJ] = sJ, sJ
        }
        rawBeforeClose(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && JJ.nodes.length > 0 && "undefined" !== typeof JJ.raws.after) return ZJ = JJ.raws.after, ZJ.includes("\n") && (ZJ = ZJ.replace(/[^\n]+$/, "")), !1
          })), ZJ && (ZJ = ZJ.replace(/\S/g, "")), ZJ
        }
        rawBeforeComment(JJ, ZJ) {
          let cJ;
          return JJ.walkComments((JJ => {
            if ("undefined" !== typeof JJ.raws.before) return cJ = JJ.raws.before, cJ.includes("\n") && (cJ = cJ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof cJ ? cJ = this.raw(ZJ, null, "beforeDecl") : cJ && (cJ = cJ.replace(/\S/g, "")), cJ
        }
        rawBeforeDecl(JJ, ZJ) {
          let cJ;
          return JJ.walkDecls((JJ => {
            if ("undefined" !== typeof JJ.raws.before) return cJ = JJ.raws.before, cJ.includes("\n") && (cJ = cJ.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof cJ ? cJ = this.raw(ZJ, null, "beforeRule") : cJ && (cJ = cJ.replace(/\S/g, "")), cJ
        }
        rawBeforeOpen(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if ("decl" !== JJ.type && (ZJ = JJ.raws.between, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawBeforeRule(JJ) {
          let ZJ;
          return JJ.walk((cJ => {
            if (cJ.nodes && (cJ.parent !== JJ || JJ.first !== cJ) && "undefined" !== typeof cJ.raws.before) return ZJ = cJ.raws.before, ZJ.includes("\n") && (ZJ = ZJ.replace(/[^\n]+$/, "")), !1
          })), ZJ && (ZJ = ZJ.replace(/\S/g, "")), ZJ
        }
        rawColon(JJ) {
          let ZJ;
          return JJ.walkDecls((JJ => {
            if ("undefined" !== typeof JJ.raws.between) return ZJ = JJ.raws.between.replace(/[^\s:]/g, ""), !1
          })), ZJ
        }
        rawEmptyBody(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && 0 === JJ.nodes.length && (ZJ = JJ.raws.after, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawIndent(JJ) {
          if (JJ.raws.indent) return JJ.raws.indent;
          let ZJ;
          return JJ.walk((cJ => {
            let eJ = cJ.parent;
            if (eJ && eJ !== JJ && eJ.parent && eJ.parent === JJ && "undefined" !== typeof cJ.raws.before) {
              let JJ = cJ.raws.before.split("\n");
              return ZJ = JJ[JJ.length - 1], ZJ = ZJ.replace(/\S/g, ""), !1
            }
          })), ZJ
        }
        rawSemicolon(JJ) {
          let ZJ;
          return JJ.walk((JJ => {
            if (JJ.nodes && JJ.nodes.length && "decl" === JJ.last.type && (ZJ = JJ.raws.semicolon, "undefined" !== typeof ZJ)) return !1
          })), ZJ
        }
        rawValue(JJ, ZJ) {
          let cJ = JJ[ZJ],
            eJ = JJ.raws[ZJ];
          return eJ && eJ.value === cJ ? eJ.raw : cJ
        }
        root(JJ) {
          this.body(JJ), JJ.raws.after && this.builder(JJ.raws.after)
        }
        rule(JJ) {
          this.block(JJ, this.rawValue(JJ, "selector")), JJ.raws.ownSemicolon && this.builder(JJ.raws.ownSemicolon, JJ, "end")
        }
        stringify(JJ, ZJ) {
          if (!this[JJ.type]) throw new Error("Unknown AST node type " + JJ.type + ". Maybe you need to change PostCSS stringifier.");
          this[JJ.type](JJ, ZJ)
        }
      }
      return Ie = ZJ, ZJ.default = ZJ, Ie
    }

    function Es() {
      if (Ae) return Le;
      Ae = 1;
      let JJ = bs();

      function ZJ(ZJ, cJ) {
        new JJ(cJ).stringify(ZJ)
      }
      return Le = ZJ, ZJ.default = ZJ, Le
    }

    function Hs() {
      if (Ee) return be;
      Ee = 1;
      let {
        isClean: JJ,
        my: ZJ
      } = As(), cJ = qe(), eJ = bs(), sJ = Es();

      function nJ(JJ, ZJ) {
        let cJ = new JJ.constructor;
        for (let eJ in JJ) {
          if (!Object.prototype.hasOwnProperty.call(JJ, eJ)) continue;
          if ("proxyCache" === eJ) continue;
          let sJ = JJ[eJ],
            WJ = typeof sJ;
          "parent" === eJ && "object" === WJ ? ZJ && (cJ[eJ] = ZJ) : "source" === eJ ? cJ[eJ] = sJ : Array.isArray(sJ) ? cJ[eJ] = sJ.map((JJ => nJ(JJ, cJ))) : ("object" === WJ && null !== sJ && (sJ = nJ(sJ)), cJ[eJ] = sJ)
        }
        return cJ
      }
      class WJ {
        constructor() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[JJ] = !1, this[ZJ] = !0;
          for (let JJ in cJ)
            if ("nodes" === JJ) {
              this.nodes = [];
              for (let ZJ of cJ[JJ]) "function" === typeof ZJ.clone ? this.append(ZJ.clone()) : this.append(ZJ)
            } else this[JJ] = cJ[JJ]
        }
        addToError(JJ) {
          if (JJ.postcssNode = this, JJ.stack && this.source && /\n\s{4}at /.test(JJ.stack)) {
            let ZJ = this.source;
            JJ.stack = JJ.stack.replace(/\n\s{4}at /, `$&${ZJ.input.from}:${ZJ.start.line}:${ZJ.start.column}$&`)
          }
          return JJ
        }
        after(JJ) {
          return this.parent.insertAfter(this, JJ), this
        }
        assign() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let ZJ in JJ) this[ZJ] = JJ[ZJ];
          return this
        }
        before(JJ) {
          return this.parent.insertBefore(this, JJ), this
        }
        cleanRaws(JJ) {
          delete this.raws.before, delete this.raws.after, JJ || delete this.raws.between
        }
        clone() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = nJ(this);
          for (let cJ in JJ) ZJ[cJ] = JJ[cJ];
          return ZJ
        }
        cloneAfter() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = this.clone(JJ);
          return this.parent.insertAfter(this, ZJ), ZJ
        }
        cloneBefore() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            ZJ = this.clone(JJ);
          return this.parent.insertBefore(this, ZJ), ZJ
        }
        error(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: cJ,
              start: eJ
            } = this.rangeBy(ZJ);
            return this.source.input.error(JJ, {
              column: eJ.column,
              line: eJ.line
            }, {
              column: cJ.column,
              line: cJ.line
            }, ZJ)
          }
          return new cJ(JJ)
        }
        getProxyProcessor() {
          return {
            get: (JJ, ZJ) => "proxyOf" === ZJ ? JJ : "root" === ZJ ? () => JJ.root().toProxy() : JJ[ZJ],
            set: (JJ, ZJ, cJ) => (JJ[ZJ] === cJ || (JJ[ZJ] = cJ, "prop" !== ZJ && "value" !== ZJ && "name" !== ZJ && "params" !== ZJ && "important" !== ZJ && "text" !== ZJ || JJ.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[JJ]) {
            this[JJ] = !1;
            let ZJ = this;
            for (; ZJ = ZJ.parent;) ZJ[JJ] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let JJ = this.parent.index(this);
          return this.parent.nodes[JJ + 1]
        }
        positionBy(JJ, ZJ) {
          let cJ = this.source.start;
          if (JJ.index) cJ = this.positionInside(JJ.index, ZJ);
          else if (JJ.word) {
            let eJ = (ZJ = this.toString()).indexOf(JJ.word); - 1 !== eJ && (cJ = this.positionInside(eJ, ZJ))
          }
          return cJ
        }
        positionInside(JJ, ZJ) {
          let cJ = ZJ || this.toString(),
            eJ = this.source.start.column,
            sJ = this.source.start.line;
          for (let nJ = 0; nJ < JJ; nJ++) "\n" === cJ[nJ] ? (eJ = 1, sJ += 1) : eJ += 1;
          return {
            column: eJ,
            line: sJ
          }
        }
        prev() {
          if (!this.parent) return;
          let JJ = this.parent.index(this);
          return this.parent.nodes[JJ - 1]
        }
        rangeBy(JJ) {
          let ZJ = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            cJ = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: ZJ.column + 1,
              line: ZJ.line
            };
          if (JJ.word) {
            let eJ = this.toString(),
              sJ = eJ.indexOf(JJ.word); - 1 !== sJ && (ZJ = this.positionInside(sJ, eJ), cJ = this.positionInside(sJ + JJ.word.length, eJ))
          } else JJ.start ? ZJ = {
            column: JJ.start.column,
            line: JJ.start.line
          } : JJ.index && (ZJ = this.positionInside(JJ.index)), JJ.end ? cJ = {
            column: JJ.end.column,
            line: JJ.end.line
          } : "number" === typeof JJ.endIndex ? cJ = this.positionInside(JJ.endIndex) : JJ.index && (cJ = this.positionInside(JJ.index + 1));
          return (cJ.line < ZJ.line || cJ.line === ZJ.line && cJ.column <= ZJ.column) && (cJ = {
            column: ZJ.column + 1,
            line: ZJ.line
          }), {
            end: cJ,
            start: ZJ
          }
        }
        raw(JJ, ZJ) {
          return (new eJ).raw(this, JJ, ZJ)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let eJ = this,
              sJ = !1;
            for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
            for (let JJ of ZJ) JJ === this ? sJ = !0 : sJ ? (this.parent.insertAfter(eJ, JJ), eJ = JJ) : this.parent.insertBefore(eJ, JJ);
            sJ || this.remove()
          }
          return this
        }
        root() {
          let JJ = this;
          for (; JJ.parent && "document" !== JJ.parent.type;) JJ = JJ.parent;
          return JJ
        }
        toJSON(JJ, ZJ) {
          let cJ = {},
            eJ = null == ZJ;
          ZJ = ZJ || new Map;
          let sJ = 0;
          for (let nJ in this) {
            if (!Object.prototype.hasOwnProperty.call(this, nJ)) continue;
            if ("parent" === nJ || "proxyCache" === nJ) continue;
            let JJ = this[nJ];
            if (Array.isArray(JJ)) cJ[nJ] = JJ.map((JJ => "object" === typeof JJ && JJ.toJSON ? JJ.toJSON(null, ZJ) : JJ));
            else if ("object" === typeof JJ && JJ.toJSON) cJ[nJ] = JJ.toJSON(null, ZJ);
            else if ("source" === nJ) {
              let eJ = ZJ.get(JJ.input);
              null == eJ && (eJ = sJ, ZJ.set(JJ.input, sJ), sJ++), cJ[nJ] = {
                end: JJ.end,
                inputId: eJ,
                start: JJ.start
              }
            } else cJ[nJ] = JJ
          }
          return eJ && (cJ.inputs = [...ZJ.keys()].map((JJ => JJ.toJSON()))), cJ
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sJ;
          JJ.stringify && (JJ = JJ.stringify);
          let ZJ = "";
          return JJ(this, (JJ => {
            ZJ += JJ
          })), ZJ
        }
        warn(JJ, ZJ, cJ) {
          let eJ = {
            node: this
          };
          for (let sJ in cJ) eJ[sJ] = cJ[sJ];
          return JJ.warn(ZJ, eJ)
        }
        get proxyOf() {
          return this
        }
      }
      return be = WJ, WJ.default = WJ, be
    }

    function as() {
      if (ae) return He;
      ae = 1;
      let JJ = Hs();
      class ZJ extends JJ {
        constructor(JJ) {
          JJ && "undefined" !== typeof JJ.value && "string" !== typeof JJ.value && (JJ = {
            ...JJ,
            value: String(JJ.value)
          }), super(JJ), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return He = ZJ, ZJ.default = ZJ, He
    }

    function vs() {
      if (ze) return ve;
      ze = 1;
      return ve = {
        nanoid: function() {
          let JJ = "",
            ZJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; ZJ--;) JJ += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return JJ
        },
        customAlphabet: function(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let cJ = "",
              eJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZJ;
            for (; eJ--;) cJ += JJ[Math.random() * JJ.length | 0];
            return cJ
          }
        }
      }, ve
    }

    function zs() {
      if (Ve) return Qe;
      Ve = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = te, {
        existsSync: cJ,
        readFileSync: eJ
      } = te, {
        dirname: sJ,
        join: nJ
      } = te;
      class WJ {
        constructor(JJ, ZJ) {
          if (!1 === ZJ.map) return;
          this.loadAnnotation(JJ), this.inline = this.startWith(this.annotation, "data:");
          let cJ = ZJ.map ? ZJ.map.prev : void 0,
            eJ = this.loadMap(ZJ.from, cJ);
          !this.mapFile && ZJ.from && (this.mapFile = ZJ.from), this.mapFile && (this.root = sJ(this.mapFile)), eJ && (this.text = eJ)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new JJ(this.text)), this.consumerCache
        }
        decodeInline(JJ) {
          if (/^data:application\/json;charset=utf-?8,/.test(JJ) || /^data:application\/json,/.test(JJ)) return decodeURIComponent(JJ.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(JJ) || /^data:application\/json;base64,/.test(JJ)) return ZJ = JJ.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(ZJ, "base64").toString() : window.atob(ZJ);
          var ZJ;
          let cJ = JJ.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + cJ)
        }
        getAnnotationURL(JJ) {
          return JJ.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(JJ) {
          return "object" === typeof JJ && ("string" === typeof JJ.mappings || "string" === typeof JJ._mappings || Array.isArray(JJ.sections))
        }
        loadAnnotation(JJ) {
          let ZJ = JJ.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!ZJ) return;
          let cJ = JJ.lastIndexOf(ZJ.pop()),
            eJ = JJ.indexOf("*/", cJ);
          cJ > -1 && eJ > -1 && (this.annotation = this.getAnnotationURL(JJ.substring(cJ, eJ)))
        }
        loadFile(JJ) {
          if (this.root = sJ(JJ), cJ(JJ)) return this.mapFile = JJ, eJ(JJ, "utf-8").toString().trim()
        }
        loadMap(cJ, eJ) {
          if (!1 === eJ) return !1;
          if (eJ) {
            if ("string" === typeof eJ) return eJ;
            if ("function" !== typeof eJ) {
              if (eJ instanceof JJ) return ZJ.fromSourceMap(eJ).toString();
              if (eJ instanceof ZJ) return eJ.toString();
              if (this.isMap(eJ)) return JSON.stringify(eJ);
              throw new Error("Unsupported previous source map format: " + eJ.toString())
            } {
              let JJ = eJ(cJ);
              if (JJ) {
                let ZJ = this.loadFile(JJ);
                if (!ZJ) throw new Error("Unable to load previous source map: " + JJ.toString());
                return ZJ
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let JJ = this.annotation;
              return cJ && (JJ = nJ(sJ(cJ), JJ)), this.loadFile(JJ)
            }
          }
        }
        startWith(JJ, ZJ) {
          return !!JJ && JJ.substr(0, ZJ.length) === ZJ
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Qe = WJ, WJ.default = WJ, Qe
    }

    function Qs() {
      if (ke) return Ge;
      ke = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = te, {
        fileURLToPath: cJ,
        pathToFileURL: eJ
      } = te, {
        isAbsolute: sJ,
        resolve: nJ
      } = te, {
        nanoid: WJ
      } = vs(), PJ = te, xJ = qe(), FJ = zs(), iJ = Symbol("fromOffsetCache"), hJ = Boolean(JJ && ZJ), SJ = Boolean(nJ && sJ);
      class RJ {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === JJ || "undefined" === typeof JJ || "object" === typeof JJ && !JJ.toString) throw new Error(`PostCSS received ${JJ} instead of CSS string`);
          if (this.css = JJ.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, ZJ.from && (!SJ || /^\w+:\/\//.test(ZJ.from) || sJ(ZJ.from) ? this.file = ZJ.from : this.file = nJ(ZJ.from)), SJ && hJ) {
            let JJ = new FJ(this.css, ZJ);
            if (JJ.text) {
              this.map = JJ;
              let ZJ = JJ.consumer().file;
              !this.file && ZJ && (this.file = this.mapResolve(ZJ))
            }
          }
          this.file || (this.id = "<input css " + WJ(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(JJ, ZJ, cJ) {
          let sJ, nJ, WJ, PJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (ZJ && "object" === typeof ZJ) {
            let JJ = ZJ,
              eJ = cJ;
            if ("number" === typeof JJ.offset) {
              let eJ = this.fromOffset(JJ.offset);
              ZJ = eJ.line, cJ = eJ.col
            } else ZJ = JJ.line, cJ = JJ.column;
            if ("number" === typeof eJ.offset) {
              let JJ = this.fromOffset(eJ.offset);
              nJ = JJ.line, WJ = JJ.col
            } else nJ = eJ.line, WJ = eJ.column
          } else if (!cJ) {
            let JJ = this.fromOffset(ZJ);
            ZJ = JJ.line, cJ = JJ.col
          }
          let FJ = this.origin(ZJ, cJ, nJ, WJ);
          return sJ = FJ ? new xJ(JJ, void 0 === FJ.endLine ? FJ.line : {
            column: FJ.column,
            line: FJ.line
          }, void 0 === FJ.endLine ? FJ.column : {
            column: FJ.endColumn,
            line: FJ.endLine
          }, FJ.source, FJ.file, PJ.plugin) : new xJ(JJ, void 0 === nJ ? ZJ : {
            column: cJ,
            line: ZJ
          }, void 0 === nJ ? cJ : {
            column: WJ,
            line: nJ
          }, this.css, this.file, PJ.plugin), sJ.input = {
            column: cJ,
            endColumn: WJ,
            endLine: nJ,
            line: ZJ,
            source: this.css
          }, this.file && (eJ && (sJ.input.url = eJ(this.file).toString()), sJ.input.file = this.file), sJ
        }
        fromOffset(JJ) {
          let ZJ, cJ;
          if (this[iJ]) cJ = this[iJ];
          else {
            let JJ = this.css.split("\n");
            cJ = new Array(JJ.length);
            let ZJ = 0;
            for (let eJ = 0, sJ = JJ.length; eJ < sJ; eJ++) cJ[eJ] = ZJ, ZJ += JJ[eJ].length + 1;
            this[iJ] = cJ
          }
          ZJ = cJ[cJ.length - 1];
          let eJ = 0;
          if (JJ >= ZJ) eJ = cJ.length - 1;
          else {
            let ZJ, sJ = cJ.length - 2;
            for (; eJ < sJ;)
              if (ZJ = eJ + (sJ - eJ >> 1), JJ < cJ[ZJ]) sJ = ZJ - 1;
              else {
                if (!(JJ >= cJ[ZJ + 1])) {
                  eJ = ZJ;
                  break
                }
                eJ = ZJ + 1
              }
          }
          return {
            col: JJ - cJ[eJ] + 1,
            line: eJ + 1
          }
        }
        mapResolve(JJ) {
          return /^\w+:\/\//.test(JJ) ? JJ : nJ(this.map.consumer().sourceRoot || this.map.root || ".", JJ)
        }
        origin(JJ, ZJ, nJ, WJ) {
          if (!this.map) return !1;
          let PJ, xJ, FJ = this.map.consumer(),
            iJ = FJ.originalPositionFor({
              column: ZJ,
              line: JJ
            });
          if (!iJ.source) return !1;
          "number" === typeof nJ && (PJ = FJ.originalPositionFor({
            column: WJ,
            line: nJ
          })), xJ = sJ(iJ.source) ? eJ(iJ.source) : new URL(iJ.source, this.map.consumer().sourceRoot || eJ(this.map.mapFile));
          let hJ = {
            column: iJ.column,
            endColumn: PJ && PJ.column,
            endLine: PJ && PJ.line,
            line: iJ.line,
            url: xJ.toString()
          };
          if ("file:" === xJ.protocol) {
            if (!cJ) throw new Error("file: protocol is not available in this PostCSS build");
            hJ.file = cJ(xJ)
          }
          let SJ = FJ.sourceContentFor(iJ.source);
          return SJ && (hJ.source = SJ), hJ
        }
        toJSON() {
          let JJ = {};
          for (let ZJ of ["hasBOM", "css", "file", "id"]) null != this[ZJ] && (JJ[ZJ] = this[ZJ]);
          return this.map && (JJ.map = {
            ...this.map
          }, JJ.map.consumerCache && (JJ.map.consumerCache = void 0)), JJ
        }
        get from() {
          return this.file || this.id
        }
      }
      return Ge = RJ, RJ.default = RJ, PJ && PJ.registerInput && PJ.registerInput(RJ), Ge
    }

    function Vs() {
      if (Me) return de;
      Me = 1;
      let {
        SourceMapConsumer: JJ,
        SourceMapGenerator: ZJ
      } = te, {
        dirname: cJ,
        relative: eJ,
        resolve: sJ,
        sep: nJ
      } = te, {
        pathToFileURL: WJ
      } = te, PJ = Qs(), xJ = Boolean(JJ && ZJ), FJ = Boolean(cJ && sJ && eJ && nJ);
      return de = class {
        constructor(JJ, ZJ, cJ, eJ) {
          this.stringify = JJ, this.mapOpts = cJ.map || {}, this.root = ZJ, this.opts = cJ, this.css = eJ, this.originalCSS = eJ, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let JJ;
          JJ = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let ZJ = "\n";
          this.css.includes("\r\n") && (ZJ = "\r\n"), this.css += ZJ + "/*# sourceMappingURL=" + JJ + " */"
        }
        applyPrevMaps() {
          for (let ZJ of this.previous()) {
            let eJ, sJ = this.toUrl(this.path(ZJ.file)),
              nJ = ZJ.root || cJ(ZJ.file);
            !1 === this.mapOpts.sourcesContent ? (eJ = new JJ(ZJ.text), eJ.sourcesContent && (eJ.sourcesContent = null)) : eJ = ZJ.consumer(), this.map.applySourceMap(eJ, sJ, this.toUrl(this.path(nJ)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let JJ;
              for (let ZJ = this.root.nodes.length - 1; ZJ >= 0; ZJ--) JJ = this.root.nodes[ZJ], "comment" === JJ.type && 0 === JJ.text.indexOf("# sourceMappingURL=") && this.root.removeChild(ZJ)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), FJ && xJ && this.isMap()) return this.generateMap();
          {
            let JJ = "";
            return this.stringify(this.root, (ZJ => {
              JJ += ZJ
            })), [JJ]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let JJ = this.previous()[0].consumer();
            JJ.file = this.outputFile(), this.map = ZJ.fromSourceMap(JJ, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new ZJ({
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
          this.css = "", this.map = new ZJ({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let JJ, cJ, eJ = 1,
            sJ = 1,
            nJ = "<no source>",
            WJ = {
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
          this.stringify(this.root, ((ZJ, PJ, xJ) => {
            if (this.css += ZJ, PJ && "end" !== xJ && (WJ.generated.line = eJ, WJ.generated.column = sJ - 1, PJ.source && PJ.source.start ? (WJ.source = this.sourcePath(PJ), WJ.original.line = PJ.source.start.line, WJ.original.column = PJ.source.start.column - 1, this.map.addMapping(WJ)) : (WJ.source = nJ, WJ.original.line = 1, WJ.original.column = 0, this.map.addMapping(WJ))), JJ = ZJ.match(/\n/g), JJ ? (eJ += JJ.length, cJ = ZJ.lastIndexOf("\n"), sJ = ZJ.length - cJ) : sJ += ZJ.length, PJ && "start" !== xJ) {
              let JJ = PJ.parent || {
                raws: {}
              };
              ("decl" === PJ.type || "atrule" === PJ.type && !PJ.nodes) && PJ === JJ.last && !JJ.raws.semicolon || (PJ.source && PJ.source.end ? (WJ.source = this.sourcePath(PJ), WJ.original.line = PJ.source.end.line, WJ.original.column = PJ.source.end.column - 1, WJ.generated.line = eJ, WJ.generated.column = sJ - 2, this.map.addMapping(WJ)) : (WJ.source = nJ, WJ.original.line = 1, WJ.original.column = 0, WJ.generated.line = eJ, WJ.generated.column = sJ - 1, this.map.addMapping(WJ)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((JJ => JJ.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let JJ = this.mapOpts.annotation;
          return ("undefined" === typeof JJ || !0 === JJ) && (!this.previous().length || this.previous().some((JJ => JJ.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((JJ => JJ.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(JJ) {
          if (this.mapOpts.absolute) return JJ;
          if (60 === JJ.charCodeAt(0)) return JJ;
          if (/^\w+:\/\//.test(JJ)) return JJ;
          let ZJ = this.memoizedPaths.get(JJ);
          if (ZJ) return ZJ;
          let nJ = this.opts.to ? cJ(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (nJ = cJ(sJ(nJ, this.mapOpts.annotation)));
          let WJ = eJ(nJ, JJ);
          return this.memoizedPaths.set(JJ, WJ), WJ
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((JJ => {
              if (JJ.source && JJ.source.input.map) {
                let ZJ = JJ.source.input.map;
                this.previousMaps.includes(ZJ) || this.previousMaps.push(ZJ)
              }
            }));
            else {
              let JJ = new PJ(this.originalCSS, this.opts);
              JJ.map && this.previousMaps.push(JJ.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let JJ = {};
          if (this.root) this.root.walk((ZJ => {
            if (ZJ.source) {
              let cJ = ZJ.source.input.from;
              if (cJ && !JJ[cJ]) {
                JJ[cJ] = !0;
                let eJ = this.usesFileUrls ? this.toFileUrl(cJ) : this.toUrl(this.path(cJ));
                this.map.setSourceContent(eJ, ZJ.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let JJ = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(JJ, this.css)
          }
        }
        sourcePath(JJ) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(JJ.source.input.from) : this.toUrl(this.path(JJ.source.input.from))
        }
        toBase64(JJ) {
          return Buffer ? Buffer.from(JJ).toString("base64") : window.btoa(unescape(encodeURIComponent(JJ)))
        }
        toFileUrl(JJ) {
          let ZJ = this.memoizedFileURLs.get(JJ);
          if (ZJ) return ZJ;
          if (WJ) {
            let ZJ = WJ(JJ).toString();
            return this.memoizedFileURLs.set(JJ, ZJ), ZJ
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(JJ) {
          let ZJ = this.memoizedURLs.get(JJ);
          if (ZJ) return ZJ;
          "\\" === nJ && (JJ = JJ.replace(/\\/g, "/"));
          let cJ = encodeURI(JJ).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(JJ, cJ), cJ
        }
      }
    }

    function Gs() {
      if (ue) return Ye;
      ue = 1;
      let JJ = Hs();
      class ZJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "comment"
        }
      }
      return Ye = ZJ, ZJ.default = ZJ, Ye
    }

    function ks() {
      if (Ke) return Oe;
      Ke = 1;
      let JJ, ZJ, cJ, eJ, {
          isClean: sJ,
          my: nJ
        } = As(),
        WJ = as(),
        PJ = Gs(),
        xJ = Hs();

      function FJ(JJ) {
        return JJ.map((JJ => (JJ.nodes && (JJ.nodes = FJ(JJ.nodes)), delete JJ.source, JJ)))
      }

      function iJ(JJ) {
        if (JJ[sJ] = !1, JJ.proxyOf.nodes)
          for (let ZJ of JJ.proxyOf.nodes) iJ(ZJ)
      }
      class hJ extends xJ {
        append() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          for (let eJ of ZJ) {
            let JJ = this.normalize(eJ, this.last);
            for (let ZJ of JJ) this.proxyOf.nodes.push(ZJ)
          }
          return this.markDirty(), this
        }
        cleanRaws(JJ) {
          if (super.cleanRaws(JJ), this.nodes)
            for (let ZJ of this.nodes) ZJ.cleanRaws(JJ)
        }
        each(JJ) {
          if (!this.proxyOf.nodes) return;
          let ZJ, cJ, eJ = this.getIterator();
          for (; this.indexes[eJ] < this.proxyOf.nodes.length && (ZJ = this.indexes[eJ], cJ = JJ(this.proxyOf.nodes[ZJ], ZJ), !1 !== cJ);) this.indexes[eJ] += 1;
          return delete this.indexes[eJ], cJ
        }
        every(JJ) {
          return this.nodes.every(JJ)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let JJ = this.lastEach;
          return this.indexes[JJ] = 0, JJ
        }
        getProxyProcessor() {
          return {
            get: (JJ, ZJ) => "proxyOf" === ZJ ? JJ : JJ[ZJ] ? "each" === ZJ || "string" === typeof ZJ && ZJ.startsWith("walk") ? function() {
              for (var cJ = arguments.length, eJ = new Array(cJ), sJ = 0; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
              return JJ[ZJ](...eJ.map((JJ => "function" === typeof JJ ? (ZJ, cJ) => JJ(ZJ.toProxy(), cJ) : JJ)))
            } : "every" === ZJ || "some" === ZJ ? cJ => JJ[ZJ]((function(JJ) {
              for (var ZJ = arguments.length, eJ = new Array(ZJ > 1 ? ZJ - 1 : 0), sJ = 1; sJ < ZJ; sJ++) eJ[sJ - 1] = arguments[sJ];
              return cJ(JJ.toProxy(), ...eJ)
            })) : "root" === ZJ ? () => JJ.root().toProxy() : "nodes" === ZJ ? JJ.nodes.map((JJ => JJ.toProxy())) : "first" === ZJ || "last" === ZJ ? JJ[ZJ].toProxy() : JJ[ZJ] : JJ[ZJ],
            set: (JJ, ZJ, cJ) => (JJ[ZJ] === cJ || (JJ[ZJ] = cJ, "name" !== ZJ && "params" !== ZJ && "selector" !== ZJ || JJ.markDirty()), !0)
          }
        }
        index(JJ) {
          return "number" === typeof JJ ? JJ : (JJ.proxyOf && (JJ = JJ.proxyOf), this.proxyOf.nodes.indexOf(JJ))
        }
        insertAfter(JJ, ZJ) {
          let cJ, eJ = this.index(JJ),
            sJ = this.normalize(ZJ, this.proxyOf.nodes[eJ]).reverse();
          eJ = this.index(JJ);
          for (let nJ of sJ) this.proxyOf.nodes.splice(eJ + 1, 0, nJ);
          for (let nJ in this.indexes) cJ = this.indexes[nJ], eJ < cJ && (this.indexes[nJ] = cJ + sJ.length);
          return this.markDirty(), this
        }
        insertBefore(JJ, ZJ) {
          let cJ, eJ = this.index(JJ),
            sJ = 0 === eJ && "prepend",
            nJ = this.normalize(ZJ, this.proxyOf.nodes[eJ], sJ).reverse();
          eJ = this.index(JJ);
          for (let WJ of nJ) this.proxyOf.nodes.splice(eJ, 0, WJ);
          for (let WJ in this.indexes) cJ = this.indexes[WJ], eJ <= cJ && (this.indexes[WJ] = cJ + nJ.length);
          return this.markDirty(), this
        }
        normalize(eJ, xJ) {
          if ("string" === typeof eJ) eJ = FJ(JJ(eJ).nodes);
          else if ("undefined" === typeof eJ) eJ = [];
          else if (Array.isArray(eJ)) {
            eJ = eJ.slice(0);
            for (let JJ of eJ) JJ.parent && JJ.parent.removeChild(JJ, "ignore")
          } else if ("root" === eJ.type && "document" !== this.type) {
            eJ = eJ.nodes.slice(0);
            for (let JJ of eJ) JJ.parent && JJ.parent.removeChild(JJ, "ignore")
          } else if (eJ.type) eJ = [eJ];
          else if (eJ.prop) {
            if ("undefined" === typeof eJ.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof eJ.value && (eJ.value = String(eJ.value)), eJ = [new WJ(eJ)]
          } else if (eJ.selector) eJ = [new ZJ(eJ)];
          else if (eJ.name) eJ = [new cJ(eJ)];
          else {
            if (!eJ.text) throw new Error("Unknown node type in node creation");
            eJ = [new PJ(eJ)]
          }
          return eJ.map((JJ => (JJ[nJ] || hJ.rebuild(JJ), (JJ = JJ.proxyOf).parent && JJ.parent.removeChild(JJ), JJ[sJ] && iJ(JJ), "undefined" === typeof JJ.raws.before && xJ && "undefined" !== typeof xJ.raws.before && (JJ.raws.before = xJ.raws.before.replace(/\S/g, "")), JJ.parent = this.proxyOf, JJ)))
        }
        prepend() {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          ZJ = ZJ.reverse();
          for (let eJ of ZJ) {
            let JJ = this.normalize(eJ, this.first, "prepend").reverse();
            for (let ZJ of JJ) this.proxyOf.nodes.unshift(ZJ);
            for (let ZJ in this.indexes) this.indexes[ZJ] = this.indexes[ZJ] + JJ.length
          }
          return this.markDirty(), this
        }
        push(JJ) {
          return JJ.parent = this, this.proxyOf.nodes.push(JJ), this
        }
        removeAll() {
          for (let JJ of this.proxyOf.nodes) JJ.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(JJ) {
          let ZJ;
          JJ = this.index(JJ), this.proxyOf.nodes[JJ].parent = void 0, this.proxyOf.nodes.splice(JJ, 1);
          for (let cJ in this.indexes) ZJ = this.indexes[cJ], ZJ >= JJ && (this.indexes[cJ] = ZJ - 1);
          return this.markDirty(), this
        }
        replaceValues(JJ, ZJ, cJ) {
          return cJ || (cJ = ZJ, ZJ = {}), this.walkDecls((eJ => {
            ZJ.props && !ZJ.props.includes(eJ.prop) || ZJ.fast && !eJ.value.includes(ZJ.fast) || (eJ.value = eJ.value.replace(JJ, cJ))
          })), this.markDirty(), this
        }
        some(JJ) {
          return this.nodes.some(JJ)
        }
        walk(JJ) {
          return this.each(((ZJ, cJ) => {
            let eJ;
            try {
              eJ = JJ(ZJ, cJ)
            } catch (sJ) {
              throw ZJ.addToError(sJ)
            }
            return !1 !== eJ && ZJ.walk && (eJ = ZJ.walk(JJ)), eJ
          }))
        }
        walkAtRules(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("atrule" === cJ.type && JJ.test(cJ.name)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("atrule" === cJ.type && cJ.name === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("atrule" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        walkComments(JJ) {
          return this.walk(((ZJ, cJ) => {
            if ("comment" === ZJ.type) return JJ(ZJ, cJ)
          }))
        }
        walkDecls(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("decl" === cJ.type && JJ.test(cJ.prop)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("decl" === cJ.type && cJ.prop === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("decl" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        walkRules(JJ, ZJ) {
          return ZJ ? JJ instanceof RegExp ? this.walk(((cJ, eJ) => {
            if ("rule" === cJ.type && JJ.test(cJ.selector)) return ZJ(cJ, eJ)
          })) : this.walk(((cJ, eJ) => {
            if ("rule" === cJ.type && cJ.selector === JJ) return ZJ(cJ, eJ)
          })) : (ZJ = JJ, this.walk(((JJ, cJ) => {
            if ("rule" === JJ.type) return ZJ(JJ, cJ)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hJ.registerParse = ZJ => {
        JJ = ZJ
      }, hJ.registerRule = JJ => {
        ZJ = JJ
      }, hJ.registerAtRule = JJ => {
        cJ = JJ
      }, hJ.registerRoot = JJ => {
        eJ = JJ
      }, Oe = hJ, hJ.default = hJ, hJ.rebuild = JJ => {
        "atrule" === JJ.type ? Object.setPrototypeOf(JJ, cJ.prototype) : "rule" === JJ.type ? Object.setPrototypeOf(JJ, ZJ.prototype) : "decl" === JJ.type ? Object.setPrototypeOf(JJ, WJ.prototype) : "comment" === JJ.type ? Object.setPrototypeOf(JJ, PJ.prototype) : "root" === JJ.type && Object.setPrototypeOf(JJ, eJ.prototype), JJ[nJ] = !0, JJ.nodes && JJ.nodes.forEach((JJ => {
          hJ.rebuild(JJ)
        }))
      }, Oe
    }

    function ds() {
      if (Ne) return le;
      Ne = 1;
      let JJ, ZJ, cJ = ks();
      class eJ extends cJ {
        constructor(JJ) {
          super({
            type: "document",
            ...JJ
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new JJ(new ZJ, this, cJ).stringify()
        }
      }
      return eJ.registerLazyResult = ZJ => {
        JJ = ZJ
      }, eJ.registerProcessor = JJ => {
        ZJ = JJ
      }, le = eJ, eJ.default = eJ, le
    }

    function Ms() {
      if (De) return ye;
      De = 1;
      let JJ = {};
      return ye = function(ZJ) {
        JJ[ZJ] || (JJ[ZJ] = !0, "undefined" !== typeof console && console.warn && console.warn(ZJ))
      }
    }

    function Ys() {
      if (re) return Be;
      re = 1;
      class JJ {
        constructor(JJ) {
          let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = JJ, ZJ.node && ZJ.node.source) {
            let JJ = ZJ.node.rangeBy(ZJ);
            this.line = JJ.start.line, this.column = JJ.start.column, this.endLine = JJ.end.line, this.endColumn = JJ.end.column
          }
          for (let cJ in ZJ) this[cJ] = ZJ[cJ]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Be = JJ, JJ.default = JJ, Be
    }

    function us() {
      if (fe) return me;
      fe = 1;
      let JJ = Ys();
      class ZJ {
        constructor(JJ, ZJ, cJ) {
          this.processor = JJ, this.messages = [], this.root = ZJ, this.opts = cJ, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(ZJ) {
          let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          cJ.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (cJ.plugin = this.lastPlugin.postcssPlugin);
          let eJ = new JJ(ZJ, cJ);
          return this.messages.push(eJ), eJ
        }
        warnings() {
          return this.messages.filter((JJ => "warning" === JJ.type))
        }
        get content() {
          return this.css
        }
      }
      return me = ZJ, ZJ.default = ZJ, me
    }

    function Os() {
      if (oe) return Te;
      oe = 1;
      let JJ = ks();
      class ZJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Te = ZJ, ZJ.default = ZJ, JJ.registerAtRule(ZJ), Te
    }

    function Ks() {
      if (cs) return Zs;
      cs = 1;
      let JJ, ZJ, cJ = ks();
      class eJ extends cJ {
        constructor(JJ) {
          super(JJ), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(JJ, ZJ, cJ) {
          let eJ = super.normalize(JJ);
          if (ZJ)
            if ("prepend" === cJ) this.nodes.length > 1 ? ZJ.raws.before = this.nodes[1].raws.before : delete ZJ.raws.before;
            else if (this.first !== ZJ)
            for (let sJ of eJ) sJ.raws.before = ZJ.raws.before;
          return eJ
        }
        removeChild(JJ, ZJ) {
          let cJ = this.index(JJ);
          return !ZJ && 0 === cJ && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[cJ].raws.before), super.removeChild(JJ)
        }
        toResult() {
          let cJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new JJ(new ZJ, this, cJ).stringify()
        }
      }
      return eJ.registerLazyResult = ZJ => {
        JJ = ZJ
      }, eJ.registerProcessor = JJ => {
        ZJ = JJ
      }, Zs = eJ, eJ.default = eJ, cJ.registerRoot(eJ), Zs
    }

    function ls() {
      if (ss) return es;
      ss = 1;
      let JJ = {
        comma: ZJ => JJ.split(ZJ, [","], !0),
        space: ZJ => JJ.split(ZJ, [" ", "\n", "\t"]),
        split(JJ, ZJ, cJ) {
          let eJ = [],
            sJ = "",
            nJ = !1,
            WJ = 0,
            PJ = !1,
            xJ = "",
            FJ = !1;
          for (let iJ of JJ) FJ ? FJ = !1 : "\\" === iJ ? FJ = !0 : PJ ? iJ === xJ && (PJ = !1) : '"' === iJ || "'" === iJ ? (PJ = !0, xJ = iJ) : "(" === iJ ? WJ += 1 : ")" === iJ ? WJ > 0 && (WJ -= 1) : 0 === WJ && ZJ.includes(iJ) && (nJ = !0), nJ ? ("" !== sJ && eJ.push(sJ.trim()), sJ = "", nJ = !1) : sJ += iJ;
          return (cJ || "" !== sJ) && eJ.push(sJ.trim()), eJ
        }
      };
      return es = JJ, JJ.default = JJ, es
    }

    function Ns() {
      if (Ws) return ns;
      Ws = 1;
      let JJ = ks(),
        ZJ = ls();
      class cJ extends JJ {
        constructor(JJ) {
          super(JJ), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return ZJ.comma(this.selector)
        }
        set selectors(JJ) {
          let ZJ = this.selector ? this.selector.match(/,\s*/) : null,
            cJ = ZJ ? ZJ[0] : "," + this.raw("between", "beforeOpen");
          this.selector = JJ.join(cJ)
        }
      }
      return ns = cJ, cJ.default = cJ, JJ.registerRule(cJ), ns
    }

    function ys() {
      if (xs) return Ps;
      xs = 1;
      let JJ = as(),
        ZJ = function() {
          if (Ue) return Xe;
          Ue = 1;
          const JJ = "'".charCodeAt(0),
            ZJ = '"'.charCodeAt(0),
            cJ = "\\".charCodeAt(0),
            eJ = "/".charCodeAt(0),
            sJ = "\n".charCodeAt(0),
            nJ = " ".charCodeAt(0),
            WJ = "\f".charCodeAt(0),
            PJ = "\t".charCodeAt(0),
            xJ = "\r".charCodeAt(0),
            FJ = "[".charCodeAt(0),
            iJ = "]".charCodeAt(0),
            hJ = "(".charCodeAt(0),
            SJ = ")".charCodeAt(0),
            RJ = "{".charCodeAt(0),
            CJ = "}".charCodeAt(0),
            tJ = ";".charCodeAt(0),
            gJ = "*".charCodeAt(0),
            pJ = ":".charCodeAt(0),
            qJ = "@".charCodeAt(0),
            jJ = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            IJ = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            wJ = /.[\r\n"'(/\\]/,
            LJ = /[\da-f]/i;
          return Xe = function(AJ) {
            let bJ, EJ, HJ, aJ, vJ, zJ, QJ, VJ, GJ, kJ, dJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              MJ = AJ.css.valueOf(),
              YJ = dJ.ignoreErrors,
              uJ = MJ.length,
              OJ = 0,
              KJ = [],
              lJ = [];

            function NJ(JJ) {
              throw AJ.error("Unclosed " + JJ, OJ)
            }
            return {
              back: function(JJ) {
                lJ.push(JJ)
              },
              endOfFile: function() {
                return 0 === lJ.length && OJ >= uJ
              },
              nextToken: function(AJ) {
                if (lJ.length) return lJ.pop();
                if (OJ >= uJ) return;
                let dJ = !!AJ && AJ.ignoreUnclosed;
                switch (bJ = MJ.charCodeAt(OJ), bJ) {
                  case sJ:
                  case nJ:
                  case PJ:
                  case xJ:
                  case WJ:
                    EJ = OJ;
                    do {
                      EJ += 1, bJ = MJ.charCodeAt(EJ)
                    } while (bJ === nJ || bJ === sJ || bJ === PJ || bJ === xJ || bJ === WJ);
                    kJ = ["space", MJ.slice(OJ, EJ)], OJ = EJ - 1;
                    break;
                  case FJ:
                  case iJ:
                  case RJ:
                  case CJ:
                  case pJ:
                  case tJ:
                  case SJ: {
                    let JJ = String.fromCharCode(bJ);
                    kJ = [JJ, JJ, OJ];
                    break
                  }
                  case hJ:
                    if (VJ = KJ.length ? KJ.pop()[1] : "", GJ = MJ.charCodeAt(OJ + 1), "url" === VJ && GJ !== JJ && GJ !== ZJ && GJ !== nJ && GJ !== sJ && GJ !== PJ && GJ !== WJ && GJ !== xJ) {
                      EJ = OJ;
                      do {
                        if (zJ = !1, EJ = MJ.indexOf(")", EJ + 1), -1 === EJ) {
                          if (YJ || dJ) {
                            EJ = OJ;
                            break
                          }
                          NJ("bracket")
                        }
                        for (QJ = EJ; MJ.charCodeAt(QJ - 1) === cJ;) QJ -= 1, zJ = !zJ
                      } while (zJ);
                      kJ = ["brackets", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ
                    } else EJ = MJ.indexOf(")", OJ + 1), aJ = MJ.slice(OJ, EJ + 1), -1 === EJ || wJ.test(aJ) ? kJ = ["(", "(", OJ] : (kJ = ["brackets", aJ, OJ, EJ], OJ = EJ);
                    break;
                  case JJ:
                  case ZJ:
                    HJ = bJ === JJ ? "'" : '"', EJ = OJ;
                    do {
                      if (zJ = !1, EJ = MJ.indexOf(HJ, EJ + 1), -1 === EJ) {
                        if (YJ || dJ) {
                          EJ = OJ + 1;
                          break
                        }
                        NJ("string")
                      }
                      for (QJ = EJ; MJ.charCodeAt(QJ - 1) === cJ;) QJ -= 1, zJ = !zJ
                    } while (zJ);
                    kJ = ["string", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  case qJ:
                    jJ.lastIndex = OJ + 1, jJ.test(MJ), EJ = 0 === jJ.lastIndex ? MJ.length - 1 : jJ.lastIndex - 2, kJ = ["at-word", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  case cJ:
                    for (EJ = OJ, vJ = !0; MJ.charCodeAt(EJ + 1) === cJ;) EJ += 1, vJ = !vJ;
                    if (bJ = MJ.charCodeAt(EJ + 1), vJ && bJ !== eJ && bJ !== nJ && bJ !== sJ && bJ !== PJ && bJ !== xJ && bJ !== WJ && (EJ += 1, LJ.test(MJ.charAt(EJ)))) {
                      for (; LJ.test(MJ.charAt(EJ + 1));) EJ += 1;
                      MJ.charCodeAt(EJ + 1) === nJ && (EJ += 1)
                    }
                    kJ = ["word", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ;
                    break;
                  default:
                    bJ === eJ && MJ.charCodeAt(OJ + 1) === gJ ? (EJ = MJ.indexOf("*/", OJ + 2) + 1, 0 === EJ && (YJ || dJ ? EJ = MJ.length : NJ("comment")), kJ = ["comment", MJ.slice(OJ, EJ + 1), OJ, EJ], OJ = EJ) : (IJ.lastIndex = OJ + 1, IJ.test(MJ), EJ = 0 === IJ.lastIndex ? MJ.length - 1 : IJ.lastIndex - 2, kJ = ["word", MJ.slice(OJ, EJ + 1), OJ, EJ], KJ.push(kJ), OJ = EJ)
                }
                return OJ++, kJ
              },
              position: function() {
                return OJ
              }
            }
          }, Xe
        }(),
        cJ = Gs(),
        eJ = Os(),
        sJ = Ks(),
        nJ = Ns();
      const WJ = {
        empty: !0,
        space: !0
      };
      return Ps = class {
        constructor(JJ) {
          this.input = JJ, this.root = new sJ, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: JJ,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(JJ) {
          let ZJ, cJ, sJ, nJ = new eJ;
          nJ.name = JJ[1].slice(1), "" === nJ.name && this.unnamedAtrule(nJ, JJ), this.init(nJ, JJ[2]);
          let WJ = !1,
            PJ = !1,
            xJ = [],
            FJ = [];
          for (; !this.tokenizer.endOfFile();) {
            if (ZJ = (JJ = this.tokenizer.nextToken())[0], "(" === ZJ || "[" === ZJ ? FJ.push("(" === ZJ ? ")" : "]") : "{" === ZJ && FJ.length > 0 ? FJ.push("}") : ZJ === FJ[FJ.length - 1] && FJ.pop(), 0 === FJ.length) {
              if (";" === ZJ) {
                nJ.source.end = this.vI(JJ[2]), nJ.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === ZJ) {
                PJ = !0;
                break
              }
              if ("}" === ZJ) {
                if (xJ.length > 0) {
                  for (sJ = xJ.length - 1, cJ = xJ[sJ]; cJ && "space" === cJ[0];) cJ = xJ[--sJ];
                  cJ && (nJ.source.end = this.vI(cJ[3] || cJ[2]), nJ.source.end.offset++)
                }
                this.end(JJ);
                break
              }
              xJ.push(JJ)
            } else xJ.push(JJ);
            if (this.tokenizer.endOfFile()) {
              WJ = !0;
              break
            }
          }
          nJ.raws.between = this.spacesAndCommentsFromEnd(xJ), xJ.length ? (nJ.raws.afterName = this.spacesAndCommentsFromStart(xJ), this.raw(nJ, "params", xJ), WJ && (JJ = xJ[xJ.length - 1], nJ.source.end = this.vI(JJ[3] || JJ[2]), nJ.source.end.offset++, this.spaces = nJ.raws.between, nJ.raws.between = "")) : (nJ.raws.afterName = "", nJ.params = ""), PJ && (nJ.nodes = [], this.current = nJ)
        }
        checkMissedSemicolon(JJ) {
          let ZJ = this.colon(JJ);
          if (!1 === ZJ) return;
          let cJ, eJ = 0;
          for (let sJ = ZJ - 1; sJ >= 0 && (cJ = JJ[sJ], "space" === cJ[0] || (eJ += 1, 2 !== eJ)); sJ--);
          throw this.input.error("Missed semicolon", "word" === cJ[0] ? cJ[3] + 1 : cJ[2])
        }
        colon(JJ) {
          let ZJ, cJ, eJ, sJ = 0;
          for (let [nJ, WJ] of JJ.entries()) {
            if (ZJ = WJ, cJ = ZJ[0], "(" === cJ && (sJ += 1), ")" === cJ && (sJ -= 1), 0 === sJ && ":" === cJ) {
              if (eJ) {
                if ("word" === eJ[0] && "progid" === eJ[1]) continue;
                return nJ
              }
              this.doubleColon(ZJ)
            }
            eJ = ZJ
          }
          return !1
        }
        comment(JJ) {
          let ZJ = new cJ;
          this.init(ZJ, JJ[2]), ZJ.source.end = this.vI(JJ[3] || JJ[2]), ZJ.source.end.offset++;
          let eJ = JJ[1].slice(2, -2);
          if (/^\s*$/.test(eJ)) ZJ.text = "", ZJ.raws.left = eJ, ZJ.raws.right = "";
          else {
            let JJ = eJ.match(/^(\s*)([^]*\S)(\s*)$/);
            ZJ.text = JJ[2], ZJ.raws.left = JJ[1], ZJ.raws.right = JJ[3]
          }
        }
        createTokenizer() {
          this.tokenizer = ZJ(this.input)
        }
        decl(ZJ, cJ) {
          let eJ = new JJ;
          this.init(eJ, ZJ[0][2]);
          let sJ, nJ = ZJ[ZJ.length - 1];
          for (";" === nJ[0] && (this.semicolon = !0, ZJ.pop()), eJ.source.end = this.vI(nJ[3] || nJ[2] || function(JJ) {
              for (let ZJ = JJ.length - 1; ZJ >= 0; ZJ--) {
                let cJ = JJ[ZJ],
                  eJ = cJ[3] || cJ[2];
                if (eJ) return eJ
              }
            }(ZJ)), eJ.source.end.offset++;
            "word" !== ZJ[0][0];) 1 === ZJ.length && this.unknownWord(ZJ), eJ.raws.before += ZJ.shift()[1];
          for (eJ.source.start = this.vI(ZJ[0][2]), eJ.prop = ""; ZJ.length;) {
            let JJ = ZJ[0][0];
            if (":" === JJ || "space" === JJ || "comment" === JJ) break;
            eJ.prop += ZJ.shift()[1]
          }
          for (eJ.raws.between = ""; ZJ.length;) {
            if (sJ = ZJ.shift(), ":" === sJ[0]) {
              eJ.raws.between += sJ[1];
              break
            }
            "word" === sJ[0] && /\w/.test(sJ[1]) && this.unknownWord([sJ]), eJ.raws.between += sJ[1]
          }
          "_" !== eJ.prop[0] && "*" !== eJ.prop[0] || (eJ.raws.before += eJ.prop[0], eJ.prop = eJ.prop.slice(1));
          let WJ, PJ = [];
          for (; ZJ.length && (WJ = ZJ[0][0], "space" === WJ || "comment" === WJ);) PJ.push(ZJ.shift());
          this.precheckMissedSemicolon(ZJ);
          for (let JJ = ZJ.length - 1; JJ >= 0; JJ--) {
            if (sJ = ZJ[JJ], "!important" === sJ[1].toLowerCase()) {
              eJ.important = !0;
              let cJ = this.stringFrom(ZJ, JJ);
              cJ = this.spacesFromEnd(ZJ) + cJ, " !important" !== cJ && (eJ.raws.important = cJ);
              break
            }
            if ("important" === sJ[1].toLowerCase()) {
              let cJ = ZJ.slice(0),
                sJ = "";
              for (let ZJ = JJ; ZJ > 0; ZJ--) {
                let JJ = cJ[ZJ][0];
                if (0 === sJ.trim().indexOf("!") && "space" !== JJ) break;
                sJ = cJ.pop()[1] + sJ
              }
              0 === sJ.trim().indexOf("!") && (eJ.important = !0, eJ.raws.important = sJ, ZJ = cJ)
            }
            if ("space" !== sJ[0] && "comment" !== sJ[0]) break
          }
          ZJ.some((JJ => "space" !== JJ[0] && "comment" !== JJ[0])) && (eJ.raws.between += PJ.map((JJ => JJ[1])).join(""), PJ = []), this.raw(eJ, "value", PJ.concat(ZJ), cJ), eJ.value.includes(":") && !cJ && this.checkMissedSemicolon(ZJ)
        }
        doubleColon(JJ) {
          throw this.input.error("Double colon", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + JJ[1].length
          })
        }
        emptyRule(JJ) {
          let ZJ = new nJ;
          this.init(ZJ, JJ[2]), ZJ.selector = "", ZJ.raws.between = "", this.current = ZJ
        }
        end(JJ) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.vI(JJ[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(JJ)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.vI(this.tokenizer.position())
        }
        freeSemicolon(JJ) {
          if (this.spaces += JJ[1], this.current.nodes) {
            let JJ = this.current.nodes[this.current.nodes.length - 1];
            JJ && "rule" === JJ.type && !JJ.raws.ownSemicolon && (JJ.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        vI(JJ) {
          let ZJ = this.input.fromOffset(JJ);
          return {
            column: ZJ.col,
            line: ZJ.line,
            offset: JJ
          }
        }
        init(JJ, ZJ) {
          this.current.push(JJ), JJ.source = {
            input: this.input,
            start: this.vI(ZJ)
          }, JJ.raws.before = this.spaces, this.spaces = "", "comment" !== JJ.type && (this.semicolon = !1)
        }
        other(JJ) {
          let ZJ = !1,
            cJ = null,
            eJ = !1,
            sJ = null,
            nJ = [],
            WJ = JJ[1].startsWith("--"),
            PJ = [],
            xJ = JJ;
          for (; xJ;) {
            if (cJ = xJ[0], PJ.push(xJ), "(" === cJ || "[" === cJ) sJ || (sJ = xJ), nJ.push("(" === cJ ? ")" : "]");
            else if (WJ && eJ && "{" === cJ) sJ || (sJ = xJ), nJ.push("}");
            else if (0 === nJ.length) {
              if (";" === cJ) {
                if (eJ) return void this.decl(PJ, WJ);
                break
              }
              if ("{" === cJ) return void this.rule(PJ);
              if ("}" === cJ) {
                this.tokenizer.back(PJ.pop()), ZJ = !0;
                break
              }
              ":" === cJ && (eJ = !0)
            } else cJ === nJ[nJ.length - 1] && (nJ.pop(), 0 === nJ.length && (sJ = null));
            xJ = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (ZJ = !0), nJ.length > 0 && this.unclosedBracket(sJ), ZJ && eJ) {
            if (!WJ)
              for (; PJ.length && (xJ = PJ[PJ.length - 1][0], "space" === xJ || "comment" === xJ);) this.tokenizer.back(PJ.pop());
            this.decl(PJ, WJ)
          } else this.unknownWord(PJ)
        }
        parse() {
          let JJ;
          for (; !this.tokenizer.endOfFile();) switch (JJ = this.tokenizer.nextToken(), JJ[0]) {
            case "space":
              this.spaces += JJ[1];
              break;
            case ";":
              this.freeSemicolon(JJ);
              break;
            case "}":
              this.end(JJ);
              break;
            case "comment":
              this.comment(JJ);
              break;
            case "at-word":
              this.atrule(JJ);
              break;
            case "{":
              this.emptyRule(JJ);
              break;
            default:
              this.other(JJ)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(JJ, ZJ, cJ, eJ) {
          let sJ, nJ, PJ, xJ, FJ = cJ.length,
            iJ = "",
            hJ = !0;
          for (let SJ = 0; SJ < FJ; SJ += 1) sJ = cJ[SJ], nJ = sJ[0], "space" !== nJ || SJ !== FJ - 1 || eJ ? "comment" === nJ ? (xJ = cJ[SJ - 1] ? cJ[SJ - 1][0] : "empty", PJ = cJ[SJ + 1] ? cJ[SJ + 1][0] : "empty", WJ[xJ] || WJ[PJ] || "," === iJ.slice(-1) ? hJ = !1 : iJ += sJ[1]) : iJ += sJ[1] : hJ = !1;
          if (!hJ) {
            let eJ = cJ.reduce(((JJ, ZJ) => JJ + ZJ[1]), "");
            JJ.raws[ZJ] = {
              raw: eJ,
              value: iJ
            }
          }
          JJ[ZJ] = iJ
        }
        rule(JJ) {
          JJ.pop();
          let ZJ = new nJ;
          this.init(ZJ, JJ[0][2]), ZJ.raws.between = this.spacesAndCommentsFromEnd(JJ), this.raw(ZJ, "selector", JJ), this.current = ZJ
        }
        spacesAndCommentsFromEnd(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[JJ.length - 1][0], "space" === ZJ || "comment" === ZJ);) cJ = JJ.pop()[1] + cJ;
          return cJ
        }
        spacesAndCommentsFromStart(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[0][0], "space" === ZJ || "comment" === ZJ);) cJ += JJ.shift()[1];
          return cJ
        }
        spacesFromEnd(JJ) {
          let ZJ, cJ = "";
          for (; JJ.length && (ZJ = JJ[JJ.length - 1][0], "space" === ZJ);) cJ = JJ.pop()[1] + cJ;
          return cJ
        }
        stringFrom(JJ, ZJ) {
          let cJ = "";
          for (let eJ = ZJ; eJ < JJ.length; eJ++) cJ += JJ[eJ][1];
          return JJ.splice(ZJ, JJ.length - ZJ), cJ
        }
        unclosedBlock() {
          let JJ = this.current.source.start;
          throw this.input.error("Unclosed block", JJ.line, JJ.column)
        }
        unclosedBracket(JJ) {
          throw this.input.error("Unclosed bracket", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + 1
          })
        }
        unexpectedClose(JJ) {
          throw this.input.error("Unexpected }", {
            offset: JJ[2]
          }, {
            offset: JJ[2] + 1
          })
        }
        unknownWord(JJ) {
          throw this.input.error("Unknown word", {
            offset: JJ[0][2]
          }, {
            offset: JJ[0][2] + JJ[0][1].length
          })
        }
        unnamedAtrule(JJ, ZJ) {
          throw this.input.error("At-rule without name", {
            offset: ZJ[2]
          }, {
            offset: ZJ[2] + ZJ[1].length
          })
        }
      }
    }

    function Ds() {
      if (is) return Fs;
      is = 1;
      let JJ = ks(),
        ZJ = ys(),
        cJ = Qs();

      function eJ(JJ, eJ) {
        let sJ = new cJ(JJ, eJ),
          nJ = new ZJ(sJ);
        try {
          nJ.parse()
        } catch (WJ) {
          throw WJ
        }
        return nJ.root
      }
      return Fs = eJ, eJ.default = eJ, JJ.registerParse(eJ), Fs
    }

    function Bs() {
      if (Ss) return hs;
      Ss = 1;
      let {
        isClean: JJ,
        my: ZJ
      } = As(), cJ = Vs(), eJ = Es(), sJ = ks(), nJ = ds(), WJ = (Ms(), us()), PJ = Ds(), xJ = Ks();
      const FJ = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        iJ = {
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
        hJ = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function SJ(JJ) {
        return "object" === typeof JJ && "function" === typeof JJ.then
      }

      function RJ(JJ) {
        let ZJ = !1,
          cJ = FJ[JJ.type];
        return "decl" === JJ.type ? ZJ = JJ.prop.toLowerCase() : "atrule" === JJ.type && (ZJ = JJ.name.toLowerCase()), ZJ && JJ.append ? [cJ, cJ + "-" + ZJ, 0, cJ + "Exit", cJ + "Exit-" + ZJ] : ZJ ? [cJ, cJ + "-" + ZJ, cJ + "Exit", cJ + "Exit-" + ZJ] : JJ.append ? [cJ, 0, cJ + "Exit"] : [cJ, cJ + "Exit"]
      }

      function CJ(JJ) {
        let ZJ;
        return ZJ = "document" === JJ.type ? ["Document", 0, "DocumentExit"] : "root" === JJ.type ? ["Root", 0, "RootExit"] : RJ(JJ), {
          eventIndex: 0,
          events: ZJ,
          iterator: 0,
          node: JJ,
          visitorIndex: 0,
          visitors: []
        }
      }

      function tJ(ZJ) {
        return ZJ[JJ] = !1, ZJ.nodes && ZJ.nodes.forEach((JJ => tJ(JJ))), ZJ
      }
      let gJ = {};
      class pJ {
        constructor(JJ, cJ, eJ) {
          let nJ;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof cJ || null === cJ || "root" !== cJ.type && "document" !== cJ.type)
            if (cJ instanceof pJ || cJ instanceof WJ) nJ = tJ(cJ.root), cJ.map && ("undefined" === typeof eJ.map && (eJ.map = {}), eJ.map.inline || (eJ.map.inline = !1), eJ.map.prev = cJ.map);
            else {
              let JJ = PJ;
              eJ.syntax && (JJ = eJ.syntax.parse), eJ.parser && (JJ = eJ.parser), JJ.parse && (JJ = JJ.parse);
              try {
                nJ = JJ(cJ, eJ)
              } catch (xJ) {
                this.processed = !0, this.error = xJ
              }
              nJ && !nJ[ZJ] && sJ.rebuild(nJ)
            }
          else nJ = tJ(cJ);
          this.result = new WJ(JJ, nJ, eJ), this.helpers = {
            ...gJ,
            postcss: gJ,
            result: this.result
          }, this.plugins = this.processor.plugins.map((JJ => "object" === typeof JJ && JJ.prepare ? {
            ...JJ,
            ...JJ.prepare(this.result)
          } : JJ))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (JJ) {
          return this.async().catch(JJ)
        } finally(JJ) {
          return this.async().then(JJ, JJ)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(JJ, ZJ) {
          let cJ = this.result.lastPlugin;
          try {
            ZJ && ZJ.addToError(JJ), this.error = JJ, "CssSyntaxError" !== JJ.name || JJ.plugin ? cJ.postcssVersion : (JJ.plugin = cJ.postcssPlugin, JJ.setMessage())
          } catch (eJ) {
            console && console.error && console.error(eJ)
          }
          return JJ
        }
        prepareVisitors() {
          this.listeners = {};
          let JJ = (JJ, ZJ, cJ) => {
            this.listeners[ZJ] || (this.listeners[ZJ] = []), this.listeners[ZJ].push([JJ, cJ])
          };
          for (let ZJ of this.plugins)
            if ("object" === typeof ZJ)
              for (let cJ in ZJ) {
                if (!iJ[cJ] && /^[A-Z]/.test(cJ)) throw new Error(`Unknown event ${cJ} in ${ZJ.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hJ[cJ])
                  if ("object" === typeof ZJ[cJ])
                    for (let eJ in ZJ[cJ]) JJ(ZJ, "*" === eJ ? cJ : cJ + "-" + eJ.toLowerCase(), ZJ[cJ][eJ]);
                  else "function" === typeof ZJ[cJ] && JJ(ZJ, cJ, ZJ[cJ])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let JJ = 0; JJ < this.plugins.length; JJ++) {
            let cJ = this.plugins[JJ],
              eJ = this.runOnRoot(cJ);
            if (SJ(eJ)) try {
              await eJ
            } catch (ZJ) {
              throw this.handleError(ZJ)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ZJ = this.result.root;
            for (; !ZJ[JJ];) {
              ZJ[JJ] = !0;
              let eJ = [CJ(ZJ)];
              for (; eJ.length > 0;) {
                let JJ = this.visitTick(eJ);
                if (SJ(JJ)) try {
                  await JJ
                } catch (cJ) {
                  let JJ = eJ[eJ.length - 1].node;
                  throw this.handleError(cJ, JJ)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [JJ, eJ] of this.listeners.OnceExit) {
                this.result.lastPlugin = JJ;
                try {
                  if ("document" === ZJ.type) {
                    let JJ = ZJ.nodes.map((JJ => eJ(JJ, this.helpers)));
                    await Promise.all(JJ)
                  } else await eJ(ZJ, this.helpers)
                } catch (cJ) {
                  throw this.handleError(cJ)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(JJ) {
          this.result.lastPlugin = JJ;
          try {
            if ("object" === typeof JJ && JJ.Once) {
              if ("document" === this.result.root.type) {
                let ZJ = this.result.root.nodes.map((ZJ => JJ.Once(ZJ, this.helpers)));
                return SJ(ZJ[0]) ? Promise.all(ZJ) : ZJ
              }
              return JJ.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof JJ) return JJ(this.result.root, this.result)
          } catch (ZJ) {
            throw this.handleError(ZJ)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let JJ = this.result.opts,
            ZJ = eJ;
          JJ.syntax && (ZJ = JJ.syntax.stringify), JJ.stringifier && (ZJ = JJ.stringifier), ZJ.stringify && (ZJ = ZJ.stringify);
          let sJ = new cJ(ZJ, this.result.root, this.result.opts).generate();
          return this.result.css = sJ[0], this.result.map = sJ[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let JJ of this.plugins) {
            if (SJ(this.runOnRoot(JJ))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let ZJ = this.result.root;
            for (; !ZJ[JJ];) ZJ[JJ] = !0, this.walkSync(ZJ);
            if (this.listeners.OnceExit)
              if ("document" === ZJ.type)
                for (let JJ of ZJ.nodes) this.visitSync(this.listeners.OnceExit, JJ);
              else this.visitSync(this.listeners.OnceExit, ZJ)
          }
          return this.result
        }
        then(JJ, ZJ) {
          return this.async().then(JJ, ZJ)
        }
        toString() {
          return this.css
        }
        visitSync(JJ, ZJ) {
          for (let [eJ, sJ] of JJ) {
            let JJ;
            this.result.lastPlugin = eJ;
            try {
              JJ = sJ(ZJ, this.helpers)
            } catch (cJ) {
              throw this.handleError(cJ, ZJ.proxyOf)
            }
            if ("root" !== ZJ.type && "document" !== ZJ.type && !ZJ.parent) return !0;
            if (SJ(JJ)) throw this.getAsyncError()
          }
        }
        visitTick(ZJ) {
          let cJ = ZJ[ZJ.length - 1],
            {
              node: eJ,
              visitors: sJ
            } = cJ;
          if ("root" !== eJ.type && "document" !== eJ.type && !eJ.parent) return void ZJ.pop();
          if (sJ.length > 0 && cJ.visitorIndex < sJ.length) {
            let [JJ, ZJ] = sJ[cJ.visitorIndex];
            cJ.visitorIndex += 1, cJ.visitorIndex === sJ.length && (cJ.visitors = [], cJ.visitorIndex = 0), this.result.lastPlugin = JJ;
            try {
              return ZJ(eJ.toProxy(), this.helpers)
            } catch (WJ) {
              throw this.handleError(WJ, eJ)
            }
          }
          if (0 !== cJ.iterator) {
            let sJ, nJ = cJ.iterator;
            for (; sJ = eJ.nodes[eJ.indexes[nJ]];)
              if (eJ.indexes[nJ] += 1, !sJ[JJ]) return sJ[JJ] = !0, void ZJ.push(CJ(sJ));
            cJ.iterator = 0, delete eJ.indexes[nJ]
          }
          let nJ = cJ.events;
          for (; cJ.eventIndex < nJ.length;) {
            let ZJ = nJ[cJ.eventIndex];
            if (cJ.eventIndex += 1, 0 === ZJ) return void(eJ.nodes && eJ.nodes.length && (eJ[JJ] = !0, cJ.iterator = eJ.getIterator()));
            if (this.listeners[ZJ]) return void(cJ.visitors = this.listeners[ZJ])
          }
          ZJ.pop()
        }
        walkSync(ZJ) {
          ZJ[JJ] = !0;
          let cJ = RJ(ZJ);
          for (let eJ of cJ)
            if (0 === eJ) ZJ.nodes && ZJ.each((ZJ => {
              ZJ[JJ] || this.walkSync(ZJ)
            }));
            else {
              let JJ = this.listeners[eJ];
              if (JJ && this.visitSync(JJ, ZJ.toProxy())) return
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
      return pJ.registerPostcss = JJ => {
        gJ = JJ
      }, hs = pJ, pJ.default = pJ, xJ.registerLazyResult(pJ), nJ.registerLazyResult(pJ), hs
    }

    function rs() {
      if (gs) return ts;
      gs = 1;
      let JJ = function() {
          if (Cs) return Rs;
          Cs = 1;
          let JJ = Vs(),
            ZJ = Es(),
            cJ = (Ms(), Ds());
          const eJ = us();
          class sJ {
            constructor(cJ, sJ, nJ) {
              let WJ;
              sJ = sJ.toString(), this.stringified = !1, this._processor = cJ, this._css = sJ, this._opts = nJ, this._map = void 0;
              let PJ = ZJ;
              this.result = new eJ(this._processor, WJ, this._opts), this.result.css = sJ;
              let xJ = this;
              Object.defineProperty(this.result, "root", {
                get: () => xJ.root
              });
              let FJ = new JJ(PJ, WJ, this._opts, sJ);
              if (FJ.isMap()) {
                let [JJ, ZJ] = FJ.generate();
                JJ && (this.result.css = JJ), ZJ && (this.result.map = ZJ)
              } else FJ.clearAnnotation(), this.result.css = FJ.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (JJ) {
              return this.async().catch(JJ)
            } finally(JJ) {
              return this.async().then(JJ, JJ)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(JJ, ZJ) {
              return this.async().then(JJ, ZJ)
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
              let JJ, ZJ = cJ;
              try {
                JJ = ZJ(this._css, this._opts)
              } catch (eJ) {
                this.error = eJ
              }
              if (this.error) throw this.error;
              return this._root = JJ, JJ
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Rs = sJ, sJ.default = sJ, Rs
        }(),
        ZJ = Bs(),
        cJ = ds(),
        eJ = Ks();
      class sJ {
        constructor() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(JJ)
        }
        normalize(JJ) {
          let ZJ = [];
          for (let cJ of JJ)
            if (!0 === cJ.postcss ? cJ = cJ() : cJ.postcss && (cJ = cJ.postcss), "object" === typeof cJ && Array.isArray(cJ.plugins)) ZJ = ZJ.concat(cJ.plugins);
            else if ("object" === typeof cJ && cJ.postcssPlugin) ZJ.push(cJ);
          else if ("function" === typeof cJ) ZJ.push(cJ);
          else {
            if ("object" !== typeof cJ || !cJ.parse && !cJ.stringify) throw new Error(cJ + " is not a PostCSS plugin")
          }
          return ZJ
        }
        process(cJ) {
          let eJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || eJ.parser || eJ.stringifier || eJ.syntax ? new ZJ(this, cJ, eJ) : new JJ(this, cJ, eJ)
        }
        use(JJ) {
          return this.plugins = this.plugins.concat(this.normalize([JJ])), this
        }
      }
      return ts = sJ, sJ.default = sJ, eJ.registerProcessor(sJ), cJ.registerProcessor(sJ), ts
    }
    const ms = ie(function() {
      if (ws) return Is;
      ws = 1;
      let JJ = qe(),
        ZJ = as(),
        cJ = Bs(),
        eJ = ks(),
        sJ = rs(),
        nJ = Es(),
        WJ = function() {
          if (qs) return ps;
          qs = 1;
          let JJ = as(),
            ZJ = zs(),
            cJ = Gs(),
            eJ = Os(),
            sJ = Qs(),
            nJ = Ks(),
            WJ = Ns();

          function PJ(xJ, FJ) {
            if (Array.isArray(xJ)) return xJ.map((JJ => PJ(JJ)));
            let {
              inputs: iJ,
              ...hJ
            } = xJ;
            if (iJ) {
              FJ = [];
              for (let JJ of iJ) {
                let cJ = {
                  ...JJ,
                  __proto__: sJ.prototype
                };
                cJ.map && (cJ.map = {
                  ...cJ.map,
                  __proto__: ZJ.prototype
                }), FJ.push(cJ)
              }
            }
            if (hJ.nodes && (hJ.nodes = xJ.nodes.map((JJ => PJ(JJ, FJ)))), hJ.source) {
              let {
                inputId: JJ,
                ...ZJ
              } = hJ.source;
              hJ.source = ZJ, null != JJ && (hJ.source.input = FJ[JJ])
            }
            if ("root" === hJ.type) return new nJ(hJ);
            if ("decl" === hJ.type) return new JJ(hJ);
            if ("rule" === hJ.type) return new WJ(hJ);
            if ("comment" === hJ.type) return new cJ(hJ);
            if ("atrule" === hJ.type) return new eJ(hJ);
            throw new Error("Unknown node type: " + xJ.type)
          }
          return ps = PJ, PJ.default = PJ, ps
        }(),
        PJ = ds(),
        xJ = Ys(),
        FJ = Gs(),
        iJ = Os(),
        hJ = us(),
        SJ = Qs(),
        RJ = Ds(),
        CJ = ls(),
        tJ = Ns(),
        gJ = Ks(),
        pJ = Hs();

      function qJ() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        return 1 === ZJ.length && Array.isArray(ZJ[0]) && (ZJ = ZJ[0]), new sJ(ZJ)
      }
      return qJ.plugin = function(JJ, ZJ) {
        let cJ, eJ = !1;

        function nJ() {
          console && console.warn && !eJ && (eJ = !0, console.warn(JJ + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(JJ + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let cJ = ZJ(...arguments);
          return cJ.postcssPlugin = JJ, cJ.postcssVersion = (new sJ).version, cJ
        }
        return Object.defineProperty(nJ, "postcss", {
          get: () => (cJ || (cJ = nJ()), cJ)
        }), nJ.process = function(JJ, ZJ, cJ) {
          return qJ([nJ(cJ)]).process(JJ, ZJ)
        }, nJ
      }, qJ.stringify = nJ, qJ.parse = RJ, qJ.fromJSON = WJ, qJ.list = CJ, qJ.comment = JJ => new FJ(JJ), qJ.atRule = JJ => new iJ(JJ), qJ.decl = JJ => new ZJ(JJ), qJ.rule = JJ => new tJ(JJ), qJ.root = JJ => new gJ(JJ), qJ.document = JJ => new PJ(JJ), qJ.CssSyntaxError = JJ, qJ.Declaration = ZJ, qJ.HO = eJ, qJ.Processor = sJ, qJ.Document = PJ, qJ.Comment = FJ, qJ.Warning = xJ, qJ.AtRule = iJ, qJ.Result = hJ, qJ.Input = SJ, qJ.Rule = tJ, qJ.Root = gJ, qJ.Node = pJ, cJ.registerPostcss(qJ), Is = qJ, qJ.default = qJ, Is
    }());
    ms.stringify, ms.fromJSON, ms.plugin, ms.parse, ms.list, ms.document, ms.comment, ms.atRule, ms.rule, ms.decl, ms.root, ms.CssSyntaxError, ms.Declaration, ms.HO, ms.Processor, ms.Document, ms.Comment, ms.Warning, ms.AtRule, ms.Result, ms.Input, ms.Rule, ms.Root, ms.Node;
    var fs = (JJ => (JJ[JJ.Document = 0] = "Document", JJ[JJ.DocumentType = 1] = "DocumentType", JJ[JJ.Element = 2] = "Element", JJ[JJ.Text = 3] = "Text", JJ[JJ.CDATA = 4] = "CDATA", JJ[JJ.Comment = 5] = "Comment", JJ))(fs || {});

    function Xs(JJ) {
      const ZJ = [];
      for (const cJ in JJ) {
        const eJ = JJ[cJ];
        if ("string" !== typeof eJ) continue;
        const sJ = Zn(cJ);
        ZJ.push(`${sJ}: ${eJ};`)
      }
      return ZJ.join(" ")
    }
    const Us = /-([a-z])/g,
      Ts = /^--[a-zA-Z0-9-]+$/,
      os = JJ => Ts.test(JJ) ? JJ : JJ.replace(Us, ((JJ, ZJ) => ZJ ? ZJ.toUpperCase() : "")),
      Jn = /\B([A-Z])/g,
      Zn = JJ => JJ.replace(Jn, "-$1").toLowerCase();
    class cn {
      constructor() {
        We(this, "parentElement", null), We(this, "parentNode", null), We(this, "ownerDocument"), We(this, "firstChild", null), We(this, "lastChild", null), We(this, "previousSibling", null), We(this, "nextSibling", null), We(this, "ELEMENT_NODE", 1), We(this, "TEXT_NODE", 3), We(this, "nodeType"), We(this, "nodeName"), We(this, "RRNodeType")
      }
      get childNodes() {
        const JJ = [];
        let ZJ = this.firstChild;
        for (; ZJ;) JJ.push(ZJ), ZJ = ZJ.nextSibling;
        return JJ
      }
      contains(JJ) {
        if (!(JJ instanceof cn)) return !1;
        if (JJ.ownerDocument !== this.ownerDocument) return !1;
        if (JJ === this) return !0;
        for (; JJ.parentNode;) {
          if (JJ.parentNode === this) return !0;
          JJ = JJ.parentNode
        }
        return !1
      }
      appendChild(JJ) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(JJ, ZJ) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(JJ) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class en extends cn {
      constructor() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        super(ZJ), We(this, "nodeType", 9), We(this, "nodeName", "#document"), We(this, "compatMode", "CSS1Compat"), We(this, "RRNodeType", fs.Document), We(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((JJ => JJ.RRNodeType === fs.Element && "HTML" === JJ.tagName)) || null
      }
      get body() {
        var JJ;
        return (null == (JJ = this.documentElement) ? void 0 : JJ.childNodes.find((JJ => JJ.RRNodeType === fs.Element && "BODY" === JJ.tagName))) || null
      }
      get head() {
        var JJ;
        return (null == (JJ = this.documentElement) ? void 0 : JJ.childNodes.find((JJ => JJ.RRNodeType === fs.Element && "HEAD" === JJ.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(JJ) {
        const ZJ = JJ.RRNodeType;
        if ((ZJ === fs.Element || ZJ === fs.DocumentType) && this.childNodes.some((JJ => JJ.RRNodeType === ZJ))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${ZJ===fs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const cJ = Rn(this, JJ);
        return cJ.parentElement = null, cJ
      }
      insertBefore(JJ, ZJ) {
        const cJ = JJ.RRNodeType;
        if ((cJ === fs.Element || cJ === fs.DocumentType) && this.childNodes.some((JJ => JJ.RRNodeType === cJ))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${cJ===fs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const eJ = Cn(this, JJ, ZJ);
        return eJ.parentElement = null, eJ
      }
      removeChild(JJ) {
        return tn(this, JJ)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(JJ) {
        let ZJ;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === JJ ? ZJ = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === JJ && (ZJ = "-//W3C//DTD HTML 4.0 Transitional//EN"), ZJ) {
          const JJ = this.createDocumentType("html", ZJ, "");
          this.open(), this.appendChild(JJ)
        }
      }
      createDocument(JJ, ZJ, cJ) {
        return new en
      }
      createDocumentType(JJ, ZJ, cJ) {
        const eJ = new sn(JJ, ZJ, cJ);
        return eJ.ownerDocument = this, eJ
      }
      createElement(JJ) {
        const ZJ = new nn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      createElementNS(JJ, ZJ) {
        return this.createElement(ZJ)
      }
      createTextNode(JJ) {
        const ZJ = new xn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      createComment(JJ) {
        const ZJ = new Fn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      createCDATASection(JJ) {
        const ZJ = new hn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      toString() {
        return "RRDocument"
      }
    }
    class sn extends cn {
      constructor(JJ, ZJ, cJ) {
        super(), We(this, "nodeType", 10), We(this, "RRNodeType", fs.DocumentType), We(this, "name"), We(this, "publicId"), We(this, "systemId"), We(this, "textContent", null), this.name = JJ, this.publicId = ZJ, this.systemId = cJ, this.nodeName = JJ
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class nn extends cn {
      constructor(JJ) {
        super(), We(this, "nodeType", 1), We(this, "RRNodeType", fs.Element), We(this, "tagName"), We(this, "attributes", {}), We(this, "shadowRoot", null), We(this, "scrollLeft"), We(this, "scrollTop"), this.tagName = JJ.toUpperCase(), this.nodeName = JJ.toUpperCase()
      }
      get textContent() {
        let JJ = "";
        return this.childNodes.forEach((ZJ => JJ += ZJ.textContent)), JJ
      }
      set textContent(JJ) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(JJ))
      }
      get classList() {
        return new Sn(this.attributes.class, (JJ => {
          this.attributes.class = JJ
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const JJ = this.attributes.style ? function(JJ) {
            const ZJ = {},
              cJ = /:(.+)/;
            return JJ.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(JJ) {
              if (JJ) {
                const eJ = JJ.split(cJ);
                eJ.length > 1 && (ZJ[os(eJ[0].trim())] = eJ[1].trim())
              }
            })), ZJ
          }(this.attributes.style) : {},
          ZJ = /\B([A-Z])/g;
        return JJ.setProperty = (cJ, eJ, sJ) => {
          if (ZJ.test(cJ)) return;
          const nJ = os(cJ);
          eJ ? JJ[nJ] = eJ : delete JJ[nJ], "important" === sJ && (JJ[nJ] += " !important"), this.attributes.style = Xs(JJ)
        }, JJ.removeProperty = cJ => {
          if (ZJ.test(cJ)) return "";
          const eJ = os(cJ),
            sJ = JJ[eJ] || "";
          return delete JJ[eJ], this.attributes.style = Xs(JJ), sJ
        }, JJ
      }
      getAttribute(JJ) {
        return void 0 === this.attributes[JJ] ? null : this.attributes[JJ]
      }
      setAttribute(JJ, ZJ) {
        this.attributes[JJ] = ZJ
      }
      setAttributeNS(JJ, ZJ, cJ) {
        this.setAttribute(ZJ, cJ)
      }
      removeAttribute(JJ) {
        delete this.attributes[JJ]
      }
      appendChild(JJ) {
        return Rn(this, JJ)
      }
      insertBefore(JJ, ZJ) {
        return Cn(this, JJ, ZJ)
      }
      removeChild(JJ) {
        return tn(this, JJ)
      }
      attachShadow(JJ) {
        const ZJ = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = ZJ, ZJ
      }
      dispatchEvent(JJ) {
        return !0
      }
      toString() {
        let JJ = "";
        for (const ZJ in this.attributes) JJ += `${ZJ}="${this.attributes[ZJ]}" `;
        return `${this.tagName} ${JJ}`
      }
    }
    class Wn extends nn {
      constructor() {
        super(...arguments), We(this, "currentTime"), We(this, "volume"), We(this, "paused"), We(this, "muted"), We(this, "playbackRate"), We(this, "loop")
      }
      attachShadow(JJ) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Pn extends nn {
      constructor() {
        super(...arguments), We(this, "tagName", "DIALOG"), We(this, "nodeName", "DIALOG")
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
    class xn extends cn {
      constructor(JJ) {
        super(), We(this, "nodeType", 3), We(this, "nodeName", "#text"), We(this, "RRNodeType", fs.Text), We(this, "data"), this.data = JJ
      }
      get textContent() {
        return this.data
      }
      set textContent(JJ) {
        this.data = JJ
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Fn extends cn {
      constructor(JJ) {
        super(), We(this, "nodeType", 8), We(this, "nodeName", "#comment"), We(this, "RRNodeType", fs.Comment), We(this, "data"), this.data = JJ
      }
      get textContent() {
        return this.data
      }
      set textContent(JJ) {
        this.data = JJ
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class hn extends cn {
      constructor(JJ) {
        super(), We(this, "nodeName", "#cdata-section"), We(this, "nodeType", 4), We(this, "RRNodeType", fs.CDATA), We(this, "data"), this.data = JJ
      }
      get textContent() {
        return this.data
      }
      set textContent(JJ) {
        this.data = JJ
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Sn {
      constructor(JJ, ZJ) {
        var cJ = this;
        if (We(this, "onChange"), We(this, "classes", []), We(this, "add", (function() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            for (const sJ of ZJ) {
              const JJ = String(sJ);
              cJ.classes.indexOf(JJ) >= 0 || cJ.classes.push(JJ)
            }
            cJ.onChange && cJ.onChange(cJ.classes.join(" "))
          })), We(this, "remove", (function() {
            for (var JJ = arguments.length, ZJ = new Array(JJ), eJ = 0; eJ < JJ; eJ++) ZJ[eJ] = arguments[eJ];
            cJ.classes = cJ.classes.filter((JJ => -1 === ZJ.indexOf(JJ))), cJ.onChange && cJ.onChange(cJ.classes.join(" "))
          })), JJ) {
          const ZJ = JJ.trim().split(/\s+/);
          this.classes.push(...ZJ)
        }
        this.onChange = ZJ
      }
    }

    function Rn(JJ, ZJ) {
      return ZJ.parentNode && ZJ.parentNode.removeChild(ZJ), JJ.lastChild ? (JJ.lastChild.nextSibling = ZJ, ZJ.previousSibling = JJ.lastChild) : (JJ.firstChild = ZJ, ZJ.previousSibling = null), JJ.lastChild = ZJ, ZJ.nextSibling = null, ZJ.parentNode = JJ, ZJ.parentElement = JJ, ZJ.ownerDocument = JJ.ownerDocument, ZJ
    }

    function Cn(JJ, ZJ, cJ) {
      if (!cJ) return Rn(JJ, ZJ);
      if (cJ.parentNode !== JJ) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return ZJ === cJ || (ZJ.parentNode && ZJ.parentNode.removeChild(ZJ), ZJ.previousSibling = cJ.previousSibling, cJ.previousSibling = ZJ, ZJ.nextSibling = cJ, ZJ.previousSibling ? ZJ.previousSibling.nextSibling = ZJ : JJ.firstChild = ZJ, ZJ.parentElement = JJ, ZJ.parentNode = JJ, ZJ.ownerDocument = JJ.ownerDocument), ZJ
    }

    function tn(JJ, ZJ) {
      if (ZJ.parentNode !== JJ) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return ZJ.previousSibling ? ZJ.previousSibling.nextSibling = ZJ.nextSibling : JJ.firstChild = ZJ.nextSibling, ZJ.nextSibling ? ZJ.nextSibling.previousSibling = ZJ.previousSibling : JJ.lastChild = ZJ.previousSibling, ZJ.previousSibling = null, ZJ.nextSibling = null, ZJ.parentElement = null, ZJ.parentNode = null, ZJ
    }
    var gn = (JJ => (JJ[JJ.PLACEHOLDER = 0] = "PLACEHOLDER", JJ[JJ.ELEMENT_NODE = 1] = "ELEMENT_NODE", JJ[JJ.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", JJ[JJ.TEXT_NODE = 3] = "TEXT_NODE", JJ[JJ.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", JJ[JJ.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", JJ[JJ.ENTITY_NODE = 6] = "ENTITY_NODE", JJ[JJ.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", JJ[JJ.COMMENT_NODE = 8] = "COMMENT_NODE", JJ[JJ.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", JJ[JJ.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", JJ[JJ.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", JJ))(gn || {});
    const pn = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      qn = {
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
    let jn = null;

    function In(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZJ.mirror || ZJ.ownerDocument.mirror;
      JJ = function(JJ, ZJ, cJ, eJ) {
          var sJ;
          cJ.afterAppend && !jn && (jn = new WeakSet, setTimeout((() => {
            jn = null
          }), 0));
          if (!An(JJ, ZJ)) {
            const nJ = Ln(ZJ, cJ.mirror, eJ);
            null == (sJ = JJ.parentNode) || sJ.replaceChild(nJ, JJ), JJ = nJ
          }
          switch (ZJ.RRNodeType) {
            case fs.Document:
              if (!bn(JJ, ZJ, cJ.mirror, eJ)) {
                const sJ = eJ.getMeta(ZJ);
                sJ && (cJ.mirror.removeNodeFromMap(JJ), JJ.close(), JJ.open(), cJ.mirror.add(JJ, sJ), null == jn || jn.add(JJ))
              }
              break;
            case fs.Element: {
              const sJ = JJ,
                nJ = ZJ;
              switch (nJ.tagName) {
                case "IFRAME": {
                  const sJ = JJ.contentDocument;
                  if (!sJ) break;
                  In(sJ, ZJ.contentDocument, cJ, eJ);
                  break
                }
              }
              nJ.shadowRoot && (sJ.shadowRoot || sJ.attachShadow({
                  mode: "open"
                }), wn(sJ.shadowRoot, nJ.shadowRoot, cJ, eJ)),
                function(JJ, ZJ, cJ) {
                  const eJ = JJ.attributes,
                    sJ = ZJ.attributes;
                  for (const WJ in sJ) {
                    const eJ = sJ[WJ],
                      PJ = cJ.getMeta(ZJ);
                    if ((null == PJ ? void 0 : PJ.isSVG) && pn[WJ]) JJ.setAttributeNS(pn[WJ], WJ, eJ);
                    else if ("CANVAS" === ZJ.tagName && "rr_dataURL" === WJ) {
                      const ZJ = document.createElement("img");
                      ZJ.src = eJ, ZJ.onload = () => {
                        const cJ = JJ.getContext("2d");
                        cJ && cJ.drawImage(ZJ, 0, 0, ZJ.width, ZJ.height)
                      }
                    } else {
                      if ("IFRAME" === ZJ.tagName && "srcdoc" === WJ) continue;
                      try {
                        JJ.setAttribute(WJ, eJ)
                      } catch (nJ) {
                        console.warn(nJ)
                      }
                    }
                  }
                  for (const {
                      name: WJ
                    }
                    of Array.from(eJ)) WJ in sJ || JJ.removeAttribute(WJ);
                  ZJ.scrollLeft && (JJ.scrollLeft = ZJ.scrollLeft), ZJ.scrollTop && (JJ.scrollTop = ZJ.scrollTop)
                }(sJ, nJ, eJ);
              break
            }
          }
          return JJ
        }(JJ, ZJ, cJ, eJ), wn(JJ, ZJ, cJ, eJ),
        function(JJ, ZJ, cJ) {
          var eJ;
          switch (ZJ.RRNodeType) {
            case fs.Document: {
              const JJ = ZJ.scrollData;
              JJ && cJ.applyScroll(JJ, !0);
              break
            }
            case fs.Element: {
              const eJ = JJ,
                nJ = ZJ;
              switch (nJ.scrollData && cJ.applyScroll(nJ.scrollData, !0), nJ.inputData && cJ.applyInput(nJ.inputData), nJ.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const ZJ = JJ,
                    cJ = nJ;
                  void 0 !== cJ.paused && (cJ.paused ? ZJ.pause() : ZJ.play()), void 0 !== cJ.muted && (ZJ.muted = cJ.muted), void 0 !== cJ.volume && (ZJ.volume = cJ.volume), void 0 !== cJ.currentTime && (ZJ.currentTime = cJ.currentTime), void 0 !== cJ.playbackRate && (ZJ.playbackRate = cJ.playbackRate), void 0 !== cJ.loop && (ZJ.loop = cJ.loop);
                  break
                }
                case "CANVAS": {
                  const sJ = ZJ;
                  if (null !== sJ.rr_dataURL) {
                    const JJ = document.createElement("img");
                    JJ.onload = () => {
                      const ZJ = eJ.getContext("2d");
                      ZJ && ZJ.drawImage(JJ, 0, 0, JJ.width, JJ.height)
                    }, JJ.src = sJ.rr_dataURL
                  }
                  sJ.canvasMutations.forEach((ZJ => cJ.applyCanvas(ZJ.event, ZJ.mutation, JJ)));
                  break
                }
                case "STYLE": {
                  const JJ = eJ.sheet;
                  JJ && ZJ.rules.forEach((ZJ => cJ.applyStyleSheetMutation(ZJ, JJ)));
                  break
                }
                case "DIALOG": {
                  const JJ = eJ,
                    ZJ = nJ,
                    cJ = JJ.open,
                    WJ = JJ.matches("dialog:modal"),
                    PJ = ZJ.open,
                    xJ = ZJ.isModal,
                    FJ = WJ !== xJ,
                    iJ = cJ !== PJ;
                  if ((FJ || cJ && iJ) && JJ.close(), PJ && (iJ || FJ)) try {
                    xJ ? JJ.showModal() : JJ.show()
                  } catch (sJ) {
                    console.warn(sJ)
                  }
                  break
                }
              }
              break
            }
            case fs.Text:
            case fs.Comment:
            case fs.CDATA:
              JJ.textContent !== ZJ.data && (JJ.textContent = ZJ.data)
          }(null == jn ? void 0 : jn.has(JJ)) && (jn.delete(JJ), null == (eJ = cJ.afterAppend) || eJ.call(cJ, JJ, cJ.mirror.getId(JJ)))
        }(JJ, ZJ, cJ)
    }

    function wn(JJ, ZJ, cJ, eJ) {
      const sJ = Array.from(JJ.childNodes),
        nJ = ZJ.childNodes;
      if (0 === sJ.length && 0 === nJ.length) return;
      let WJ, PJ, xJ = 0,
        FJ = sJ.length - 1,
        iJ = 0,
        hJ = nJ.length - 1,
        SJ = sJ[xJ],
        RJ = sJ[FJ],
        CJ = nJ[iJ],
        tJ = nJ[hJ];
      for (; xJ <= FJ && iJ <= hJ;)
        if (void 0 === SJ) SJ = sJ[++xJ];
        else if (void 0 === RJ) RJ = sJ[--FJ];
      else if (bn(SJ, CJ, cJ.mirror, eJ)) SJ = sJ[++xJ], CJ = nJ[++iJ];
      else if (bn(RJ, tJ, cJ.mirror, eJ)) RJ = sJ[--FJ], tJ = nJ[--hJ];
      else if (bn(SJ, tJ, cJ.mirror, eJ)) {
        try {
          JJ.insertBefore(SJ, RJ.nextSibling)
        } catch (qJ) {
          console.warn(qJ)
        }
        SJ = sJ[++xJ], tJ = nJ[--hJ]
      } else if (bn(RJ, CJ, cJ.mirror, eJ)) {
        try {
          JJ.insertBefore(RJ, SJ)
        } catch (qJ) {
          console.warn(qJ)
        }
        RJ = sJ[--FJ], CJ = nJ[++iJ]
      } else {
        if (!WJ) {
          WJ = {};
          for (let JJ = xJ; JJ <= FJ; JJ++) {
            const ZJ = sJ[JJ];
            ZJ && cJ.mirror.hasNode(ZJ) && (WJ[cJ.mirror.getId(ZJ)] = JJ)
          }
        }
        PJ = WJ[eJ.getId(CJ)];
        const ZJ = sJ[PJ];
        if (void 0 !== PJ && ZJ && bn(ZJ, CJ, cJ.mirror, eJ)) {
          try {
            JJ.insertBefore(ZJ, SJ)
          } catch (qJ) {
            console.warn(qJ)
          }
          sJ[PJ] = void 0
        } else {
          const ZJ = Ln(CJ, cJ.mirror, eJ);
          "#document" === JJ.nodeName && SJ && (ZJ.nodeType === ZJ.DOCUMENT_TYPE_NODE && SJ.nodeType === SJ.DOCUMENT_TYPE_NODE || ZJ.nodeType === ZJ.ELEMENT_NODE && SJ.nodeType === SJ.ELEMENT_NODE) && (JJ.removeChild(SJ), cJ.mirror.removeNodeFromMap(SJ), SJ = sJ[++xJ]);
          try {
            JJ.insertBefore(ZJ, SJ || null)
          } catch (qJ) {
            console.warn(qJ)
          }
        }
        CJ = nJ[++iJ]
      }
      if (xJ > FJ) {
        const ZJ = nJ[hJ + 1];
        let sJ = null;
        for (ZJ && (sJ = cJ.mirror.weJ(eJ.getId(ZJ))); iJ <= hJ; ++iJ) {
          const ZJ = Ln(nJ[iJ], cJ.mirror, eJ);
          try {
            JJ.insertBefore(ZJ, sJ)
          } catch (qJ) {
            console.warn(qJ)
          }
        }
      } else if (iJ > hJ)
        for (; xJ <= FJ; xJ++) {
          const ZJ = sJ[xJ];
          if (ZJ && ZJ.parentNode === JJ) try {
            JJ.removeChild(ZJ), cJ.mirror.removeNodeFromMap(ZJ)
          } catch (qJ) {
            console.warn(qJ)
          }
        }
      let gJ = JJ.firstChild,
        pJ = ZJ.firstChild;
      for (; null !== gJ && null !== pJ;) In(gJ, pJ, cJ, eJ), gJ = gJ.nextSibling, pJ = pJ.nextSibling
    }

    function Ln(JJ, ZJ, cJ) {
      const eJ = cJ.getId(JJ),
        sJ = cJ.getMeta(JJ);
      let nJ = null;
      if (eJ > -1 && (nJ = ZJ.weJ(eJ)), null !== nJ && An(nJ, JJ)) return nJ;
      switch (JJ.RRNodeType) {
        case fs.Document:
          nJ = new Document;
          break;
        case fs.DocumentType:
          nJ = document.implementation.createDocumentType(JJ.name, JJ.publicId, JJ.systemId);
          break;
        case fs.Element: {
          let ZJ = JJ.tagName.toLowerCase();
          ZJ = qn[ZJ] || ZJ, nJ = sJ && "isSVG" in sJ && (null == sJ ? void 0 : sJ.isSVG) ? document.createElementNS(pn.svg, ZJ) : document.createElement(JJ.tagName);
          break
        }
        case fs.Text:
          nJ = document.createTextNode(JJ.data);
          break;
        case fs.Comment:
          nJ = document.createComment(JJ.data);
          break;
        case fs.CDATA:
          nJ = document.createCDATASection(JJ.data)
      }
      sJ && ZJ.add(nJ, {
        ...sJ
      });
      try {
        null == jn || jn.add(nJ)
      } catch (WJ) {}
      return nJ
    }

    function An(JJ, ZJ) {
      return JJ.nodeType === ZJ.nodeType && (JJ.nodeType !== JJ.ELEMENT_NODE || JJ.tagName.toUpperCase() === ZJ.tagName)
    }

    function bn(JJ, ZJ, cJ, eJ) {
      const sJ = cJ.getId(JJ),
        nJ = eJ.getId(ZJ);
      return -1 !== sJ && sJ === nJ && An(JJ, ZJ)
    }
    class En extends en {
      constructor(JJ) {
        super(), We(this, "UNSERIALIZED_STARTING_ID", -2), We(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), We(this, "mirror", new On), We(this, "scrollData", null), JJ && (this.mirror = JJ)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(JJ, ZJ, cJ) {
        return new En
      }
      createDocumentType(JJ, ZJ, cJ) {
        const eJ = new Hn(JJ, ZJ, cJ);
        return eJ.ownerDocument = this, eJ
      }
      createElement(JJ) {
        const ZJ = JJ.toUpperCase();
        let cJ;
        switch (ZJ) {
          case "AUDIO":
          case "VIDEO":
            cJ = new vn(ZJ);
            break;
          case "IFRAME":
            cJ = new Gn(ZJ, this.mirror);
            break;
          case "CANVAS":
            cJ = new Qn(ZJ);
            break;
          case "STYLE":
            cJ = new Vn(ZJ);
            break;
          case "DIALOG":
            cJ = new zn(ZJ);
            break;
          default:
            cJ = new an(ZJ)
        }
        return cJ.ownerDocument = this, cJ
      }
      createComment(JJ) {
        const ZJ = new dn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      createCDATASection(JJ) {
        const ZJ = new Mn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      createTextNode(JJ) {
        const ZJ = new kn(JJ);
        return ZJ.ownerDocument = this, ZJ
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Hn = sn;
    class an extends nn {
      constructor() {
        super(...arguments), We(this, "inputData", null), We(this, "scrollData", null)
      }
    }
    class vn extends Wn {}
    class zn extends Pn {}
    class Qn extends an {
      constructor() {
        super(...arguments), We(this, "rr_dataURL", null), We(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Vn extends an {
      constructor() {
        super(...arguments), We(this, "rules", [])
      }
    }
    class Gn extends an {
      constructor(JJ, ZJ) {
        super(JJ), We(this, "contentDocument", new En), this.contentDocument.mirror = ZJ
      }
    }
    const kn = xn,
      dn = Fn,
      Mn = hn;

    function Yn(JJ, ZJ, cJ, eJ) {
      let sJ;
      switch (JJ.nodeType) {
        case gn.DOCUMENT_NODE:
          eJ && "IFRAME" === eJ.nodeName ? sJ = eJ.contentDocument : (sJ = ZJ, sJ.compatMode = JJ.compatMode);
          break;
        case gn.DOCUMENT_TYPE_NODE: {
          const cJ = JJ;
          sJ = ZJ.createDocumentType(cJ.name, cJ.publicId, cJ.systemId);
          break
        }
        case gn.ELEMENT_NODE: {
          const cJ = JJ,
            eJ = (nJ = cJ) instanceof HTMLFormElement ? "FORM" : nJ.tagName.toUpperCase();
          sJ = ZJ.createElement(eJ);
          const WJ = sJ;
          for (const {
              name: JJ,
              value: ZJ
            }
            of Array.from(cJ.attributes)) WJ.attributes[JJ] = ZJ;
          cJ.scrollLeft && (WJ.scrollLeft = cJ.scrollLeft), cJ.scrollTop && (WJ.scrollTop = cJ.scrollTop);
          break
        }
        case gn.TEXT_NODE:
          sJ = ZJ.createTextNode(JJ.textContent || "");
          break;
        case gn.CDATA_SECTION_NODE:
          sJ = ZJ.createCDATASection(JJ.data);
          break;
        case gn.COMMENT_NODE:
          sJ = ZJ.createComment(JJ.textContent || "");
          break;
        case gn.DOCUMENT_FRAGMENT_NODE:
          sJ = eJ.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var nJ;
      let WJ = cJ.getMeta(JJ);
      return ZJ instanceof En && (WJ || (WJ = Kn(sJ, ZJ.unserializedId), cJ.add(JJ, WJ)), ZJ.mirror.add(sJ, {
        ...WJ
      })), sJ
    }

    function un(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Fe,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new En;
      return function JJ(eJ, sJ) {
        const nJ = Yn(eJ, cJ, ZJ, sJ);
        if (null !== nJ)
          if ("IFRAME" !== (null == sJ ? void 0 : sJ.nodeName) && eJ.nodeType !== gn.DOCUMENT_FRAGMENT_NODE && (null == sJ || sJ.appendChild(nJ), nJ.parentNode = sJ, nJ.parentElement = sJ), "IFRAME" === eJ.nodeName) {
            const ZJ = eJ.contentDocument;
            ZJ && JJ(ZJ, nJ)
          } else eJ.nodeType !== gn.DOCUMENT_NODE && eJ.nodeType !== gn.ELEMENT_NODE && eJ.nodeType !== gn.DOCUMENT_FRAGMENT_NODE || (eJ.nodeType === gn.ELEMENT_NODE && eJ.shadowRoot && JJ(eJ.shadowRoot, nJ), eJ.childNodes.forEach((ZJ => JJ(ZJ, nJ))))
      }(JJ, null), cJ
    }
    class On {
      constructor() {
        We(this, "idNodeMap", new Map), We(this, "nodeMetaMap", new WeakMap)
      }
      getId(JJ) {
        var ZJ;
        if (!JJ) return -1;
        return (null == (ZJ = this.getMeta(JJ)) ? void 0 : ZJ.id) ?? -1
      }
      weJ(JJ) {
        return this.idNodeMap.get(JJ) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(JJ) {
        return this.nodeMetaMap.get(JJ) || null
      }
      removeNodeFromMap(JJ) {
        const ZJ = this.getId(JJ);
        this.idNodeMap.delete(ZJ), JJ.childNodes && JJ.childNodes.forEach((JJ => this.removeNodeFromMap(JJ)))
      }
      has(JJ) {
        return this.idNodeMap.has(JJ)
      }
      hasNode(JJ) {
        return this.nodeMetaMap.has(JJ)
      }
      add(JJ, ZJ) {
        const cJ = ZJ.id;
        this.idNodeMap.set(cJ, JJ), this.nodeMetaMap.set(JJ, ZJ)
      }
      replace(JJ, ZJ) {
        const cJ = this.weJ(JJ);
        if (cJ) {
          const JJ = this.nodeMetaMap.get(cJ);
          JJ && this.nodeMetaMap.set(ZJ, JJ)
        }
        this.idNodeMap.set(JJ, ZJ)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Kn(JJ, ZJ) {
      switch (JJ.RRNodeType) {
        case fs.Document:
          return {
            id: ZJ, type: JJ.RRNodeType, childNodes: []
          };
        case fs.DocumentType: {
          const cJ = JJ;
          return {
            id: ZJ,
            type: JJ.RRNodeType,
            name: cJ.name,
            publicId: cJ.publicId,
            systemId: cJ.systemId
          }
        }
        case fs.Element:
          return {
            id: ZJ, type: JJ.RRNodeType, tagName: JJ.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case fs.Text:
        case fs.Comment:
          return {
            id: ZJ, type: JJ.RRNodeType, textContent: JJ.textContent || ""
          };
        case fs.CDATA:
          return {
            id: ZJ, type: JJ.RRNodeType, textContent: ""
          }
      }
    }
    const Nn = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      yn = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Dn = {},
      Bn = {};

    function rn(JJ) {
      if (Dn[JJ]) return Dn[JJ];
      const ZJ = globalThis[JJ],
        cJ = ZJ.prototype,
        eJ = JJ in Nn ? Nn[JJ] : void 0,
        sJ = Boolean(eJ && eJ.every((JJ => {
          var ZJ, eJ;
          return Boolean(null == (eJ = null == (ZJ = Object.getOwnPropertyDescriptor(cJ, JJ)) ? void 0 : ZJ.get) ? void 0 : eJ.toString().includes("[native code]"))
        }))),
        nJ = JJ in yn ? yn[JJ] : void 0,
        WJ = Boolean(nJ && nJ.every((JJ => {
          var ZJ;
          return "function" === typeof cJ[JJ] && (null == (ZJ = cJ[JJ]) ? void 0 : ZJ.toString().includes("[native code]"))
        })));
      if (sJ && WJ && !globalThis.Zone) return Dn[JJ] = ZJ.prototype, ZJ.prototype;
      try {
        const eJ = document.createElement("iframe");
        eJ.style.display = "none", document.body.appendChild(eJ);
        const sJ = eJ.contentWindow;
        if (!sJ) return ZJ.prototype;
        const nJ = sJ[JJ].prototype;
        if (!nJ) return eJ.remove(), cJ;
        const WJ = navigator.userAgent;
        return WJ.includes("Safari") && !WJ.includes("Chrome") ? (eJ.classList.add("rr-block"), eJ.setAttribute("__rrwebUntaintedMutationObserver", ""), Bn[JJ] = () => eJ.remove()) : eJ.remove(), Dn[JJ] = nJ
      } catch {
        return cJ
      }
    }
    const mn = {};

    function fn(JJ, ZJ, cJ) {
      var eJ, sJ;
      const nJ = null == (eJ = mn[JJ]) ? void 0 : eJ[cJ];
      if (nJ) return nJ.call(ZJ);
      const WJ = rn(JJ),
        PJ = null == (sJ = Object.getOwnPropertyDescriptor(WJ, cJ)) ? void 0 : sJ.get;
      return PJ ? ((mn[JJ] || (mn[JJ] = {}))[cJ] = PJ, PJ.call(ZJ)) : ZJ[cJ]
    }
    const Xn = {};

    function Un(JJ, ZJ, cJ) {
      const eJ = `${JJ}.${String(cJ)}`;
      if (Xn[eJ]) return Xn[eJ].bind(ZJ);
      const sJ = rn(JJ)[cJ];
      return "function" !== typeof sJ ? ZJ[cJ] : (Xn[eJ] = sJ, sJ.bind(ZJ))
    }

    function Tn() {
      return [rn("MutationObserver").constructor, Bn.MutationObserver ?? (() => {})]
    }
    let JW = Date.now;

    function ZW(JJ, ZJ, cJ) {
      try {
        if (!(ZJ in JJ)) return () => {};
        const eJ = JJ[ZJ],
          sJ = cJ(eJ);
        return "function" === typeof sJ && (sJ.prototype = sJ.prototype || {}, Object.defineProperties(sJ, {
          __rrweb_original__: {
            enumerable: !1,
            value: eJ
          }
        })), JJ[ZJ] = sJ, () => {
          JJ[ZJ] = eJ
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (JW = () => (new Date).getTime());
    const cW = {
      ownerDocument: function(JJ) {
        return fn("Node", JJ, "ownerDocument")
      },
      childNodes: function(JJ) {
        return fn("Node", JJ, "childNodes")
      },
      parentNode: function(JJ) {
        return fn("Node", JJ, "parentNode")
      },
      parentElement: function(JJ) {
        return fn("Node", JJ, "parentElement")
      },
      textContent: function(JJ) {
        return fn("Node", JJ, "textContent")
      },
      firstChild: function(JJ) {
        return fn("Node", JJ, "firstChild")
      },
      lastChild: function(JJ) {
        return fn("Node", JJ, "lastChild")
      },
      nextSibling: function(JJ) {
        return fn("Node", JJ, "nextSibling")
      },
      previousSibling: function(JJ) {
        return fn("Node", JJ, "previousSibling")
      },
      contains: function(JJ, ZJ) {
        return Un("Node", JJ, "contains")(ZJ)
      },
      getRootNode: function(JJ) {
        return Un("Node", JJ, "getRootNode")()
      },
      host: function(JJ) {
        return JJ && "host" in JJ ? fn("ShadowRoot", JJ, "host") : null
      },
      styleSheets: function(JJ) {
        return JJ.styleSheets
      },
      shadowRoot: function(JJ) {
        return JJ && "shadowRoot" in JJ ? fn("Element", JJ, "shadowRoot") : null
      },
      querySelector: function(JJ, ZJ) {
        return fn("Element", JJ, "querySelector")(ZJ)
      },
      querySelectorAll: function(JJ, ZJ) {
        return fn("Element", JJ, "querySelectorAll")(ZJ)
      },
      nowTimestamp: JW,
      mutationObserverCtor: Tn,
      patch: ZW
    };

    function eW(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const eJ = {
        capture: !0,
        passive: !0
      };
      return cJ.addEventListener(JJ, ZJ, eJ), () => cJ.removeEventListener(JJ, ZJ, eJ)
    }
    const sW = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let nW = {
      map: {},
      getId: () => (console.error(sW), -1),
      weJ: () => (console.error(sW), null),
      removeNodeFromMap() {
        console.error(sW)
      },
      has: () => (console.error(sW), !1),
      reset() {
        console.error(sW)
      }
    };

    function WW(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        eJ = null,
        sJ = 0;
      return function() {
        for (var nJ = arguments.length, WJ = new Array(nJ), PJ = 0; PJ < nJ; PJ++) WJ[PJ] = arguments[PJ];
        const xJ = Date.now();
        sJ || !1 !== cJ.leading || (sJ = xJ);
        const FJ = ZJ - (xJ - sJ),
          iJ = this;
        FJ <= 0 || FJ > ZJ ? (eJ && (clearTimeout(eJ), eJ = null), sJ = xJ, JJ.apply(iJ, WJ)) : eJ || !1 === cJ.trailing || (eJ = setTimeout((() => {
          sJ = !1 === cJ.leading ? 0 : Date.now(), eJ = null, JJ.apply(iJ, WJ)
        }), FJ))
      }
    }

    function PW(JJ, ZJ, cJ, eJ) {
      let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const nJ = sJ.Object.getOwnPropertyDescriptor(JJ, ZJ);
      return sJ.Object.defineProperty(JJ, ZJ, eJ ? cJ : {
        set(JJ) {
          setTimeout((() => {
            cJ.set.call(this, JJ)
          }), 0), nJ && nJ.set && nJ.set.call(this, JJ)
        }
      }), () => PW(JJ, ZJ, nJ || {}, !0)
    }

    function xW(JJ) {
      var ZJ, cJ, eJ, sJ;
      const nJ = JJ.document;
      return {
        left: nJ.scrollingElement ? nJ.scrollingElement.scrollLeft : void 0 !== JJ.pageXOffset ? JJ.pageXOffset : nJ.documentElement.scrollLeft || (null == nJ ? void 0 : nJ.body) && (null == (ZJ = cW.parentElement(nJ.body)) ? void 0 : ZJ.scrollLeft) || (null == (cJ = null == nJ ? void 0 : nJ.body) ? void 0 : cJ.scrollLeft) || 0,
        top: nJ.scrollingElement ? nJ.scrollingElement.scrollTop : void 0 !== JJ.pageYOffset ? JJ.pageYOffset : (null == nJ ? void 0 : nJ.documentElement.scrollTop) || (null == nJ ? void 0 : nJ.body) && (null == (eJ = cW.parentElement(nJ.body)) ? void 0 : eJ.scrollTop) || (null == (sJ = null == nJ ? void 0 : nJ.body) ? void 0 : sJ.scrollTop) || 0
      }
    }

    function FW() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function iW() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function hW(JJ) {
      if (!JJ) return null;
      return JJ.nodeType === JJ.ELEMENT_NODE ? JJ : cW.parentElement(JJ)
    }

    function SW(JJ, ZJ, cJ, eJ) {
      if (!JJ) return !1;
      const sJ = hW(JJ);
      if (!sJ) return !1;
      try {
        if ("string" === typeof ZJ) {
          if (sJ.classList.contains(ZJ)) return !0;
          if (eJ && null !== sJ.closest("." + ZJ)) return !0
        } else if (eZ(sJ, ZJ, eJ)) return !0
      } catch (nJ) {}
      if (cJ) {
        if (sJ.matches(cJ)) return !0;
        if (eJ && null !== sJ.closest(cJ)) return !0
      }
      return !1
    }

    function RW(JJ, ZJ) {
      return -1 !== ZJ.getId(JJ)
    }

    function CW(JJ, ZJ, cJ) {
      return !("TITLE" !== JJ.tagName || !cJ.headTitleMutations) || -2 === ZJ.getId(JJ)
    }

    function tW(JJ, ZJ) {
      if (wJ(JJ)) return !1;
      const cJ = ZJ.getId(JJ);
      if (!ZJ.has(cJ)) return !0;
      const eJ = cW.parentNode(JJ);
      return (!eJ || eJ.nodeType !== JJ.DOCUMENT_NODE) && (!eJ || tW(eJ, ZJ))
    }

    function gW(JJ) {
      return Boolean(JJ.changedTouches)
    }

    function pW() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in JJ && !JJ.NodeList.prototype.forEach && (JJ.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in JJ && !JJ.DOMTokenList.prototype.forEach && (JJ.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function qW(JJ) {
      const ZJ = {},
        cJ = (JJ, cJ) => {
          const eJ = {
            value: JJ,
            parent: cJ,
            children: []
          };
          return ZJ[JJ.node.id] = eJ, eJ
        },
        eJ = [];
      for (const sJ of JJ) {
        const {
          nextId: JJ,
          parentId: nJ
        } = sJ;
        if (JJ && JJ in ZJ) {
          const nJ = ZJ[JJ];
          if (nJ.parent) {
            const JJ = nJ.parent.children.indexOf(nJ);
            nJ.parent.children.splice(JJ, 0, cJ(sJ, nJ.parent))
          } else {
            const JJ = eJ.indexOf(nJ);
            eJ.splice(JJ, 0, cJ(sJ, null))
          }
        } else if (nJ in ZJ) {
          const JJ = ZJ[nJ];
          JJ.children.push(cJ(sJ, JJ))
        } else eJ.push(cJ(sJ, null))
      }
      return eJ
    }

    function jW(JJ, ZJ) {
      ZJ(JJ.value);
      for (let cJ = JJ.children.length - 1; cJ >= 0; cJ--) jW(JJ.children[cJ], ZJ)
    }

    function IW(JJ, ZJ) {
      return Boolean("IFRAME" === JJ.nodeName && ZJ.getMeta(JJ))
    }

    function wW(JJ, ZJ) {
      return Boolean("LINK" === JJ.nodeName && JJ.nodeType === JJ.ELEMENT_NODE && JJ.getAttribute && "stylesheet" === JJ.getAttribute("rel") && ZJ.getMeta(JJ))
    }

    function LW(JJ, ZJ) {
      var cJ, eJ;
      const sJ = null == (eJ = null == (cJ = JJ.ownerDocument) ? void 0 : cJ.defaultView) ? void 0 : eJ.frameElement;
      if (!sJ || sJ === ZJ) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const nJ = sJ.getBoundingClientRect(),
        WJ = LW(sJ, ZJ),
        PJ = nJ.height / sJ.clientHeight;
      return {
        x: nJ.x * WJ.relativeScale + WJ.x,
        y: nJ.y * WJ.relativeScale + WJ.y,
        relativeScale: PJ,
        absoluteScale: WJ.absoluteScale * PJ
      }
    }

    function AW(JJ) {
      return !!JJ && (JJ instanceof cn && "shadowRoot" in JJ ? Boolean(JJ.shadowRoot) : Boolean(cW.shadowRoot(JJ)))
    }

    function bW(JJ, ZJ) {
      const cJ = null == JJ ? void 0 : JJ[ZJ[0]];
      return cJ ? 1 === ZJ.length ? cJ : bW(cJ.cssRules, ZJ.slice(1)) : null
    }

    function EW(JJ) {
      const ZJ = [...JJ],
        cJ = ZJ.pop();
      return {
        positions: ZJ,
        index: cJ
      }
    }

    function HW(JJ) {
      const ZJ = new Set,
        cJ = [];
      for (let eJ = JJ.length; eJ--;) {
        const sJ = JJ[eJ];
        ZJ.has(sJ.id) || (cJ.push(sJ), ZJ.add(sJ.id))
      }
      return cJ
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (nW = new Proxy(nW, {
      get: (JJ, ZJ, cJ) => ("map" === ZJ && console.error(sW), Reflect.get(JJ, ZJ, cJ))
    }));
    class aW {
      constructor() {
        nJ(this, "id", 1), nJ(this, "styleIDMap", new WeakMap), nJ(this, "idStyleMap", new Map)
      }
      getId(JJ) {
        return this.styleIDMap.get(JJ) ?? -1
      }
      has(JJ) {
        return this.styleIDMap.has(JJ)
      }
      add(JJ, ZJ) {
        if (this.has(JJ)) return this.getId(JJ);
        let cJ;
        return cJ = void 0 === ZJ ? this.id++ : ZJ, this.styleIDMap.set(JJ, cJ), this.idStyleMap.set(cJ, JJ), cJ
      }
      getStyle(JJ) {
        return this.idStyleMap.get(JJ) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function vW(JJ) {
      var ZJ;
      let cJ = null;
      return "getRootNode" in JJ && (null == (ZJ = cW.getRootNode(JJ)) ? void 0 : ZJ.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && cW.host(cW.getRootNode(JJ)) && (cJ = cW.host(cW.getRootNode(JJ))), cJ
    }

    function zW(JJ) {
      let ZJ, cJ = JJ;
      for (; ZJ = vW(cJ);) cJ = ZJ;
      return cJ
    }

    function QW(JJ) {
      const ZJ = cW.ownerDocument(JJ);
      if (!ZJ) return !1;
      const cJ = zW(JJ);
      return cW.contains(ZJ, cJ)
    }

    function VW(JJ) {
      const ZJ = cW.ownerDocument(JJ);
      return !!ZJ && (cW.contains(ZJ, JJ) || QW(JJ))
    }
    Symbol.toStringTag;
    var GW = (JJ => (JJ[JJ.DomContentLoaded = 0] = "DomContentLoaded", JJ[JJ.Load = 1] = "Load", JJ[JJ.FullSnapshot = 2] = "FullSnapshot", JJ[JJ.IncrementalSnapshot = 3] = "IncrementalSnapshot", JJ[JJ.Meta = 4] = "Meta", JJ[JJ.Custom = 5] = "Custom", JJ[JJ.Plugin = 6] = "Plugin", JJ[JJ.Asset = 7] = "Asset", JJ))(GW || {}),
      kW = (JJ => (JJ[JJ.Mutation = 0] = "Mutation", JJ[JJ.MouseMove = 1] = "MouseMove", JJ[JJ.MouseInteraction = 2] = "MouseInteraction", JJ[JJ.Scroll = 3] = "Scroll", JJ[JJ.ViewportResize = 4] = "ViewportResize", JJ[JJ.Input = 5] = "Input", JJ[JJ.TouchMove = 6] = "TouchMove", JJ[JJ.MediaInteraction = 7] = "MediaInteraction", JJ[JJ.StyleSheetRule = 8] = "StyleSheetRule", JJ[JJ.CanvasMutation = 9] = "CanvasMutation", JJ[JJ.Font = 10] = "Font", JJ[JJ.Log = 11] = "Log", JJ[JJ.Drag = 12] = "Drag", JJ[JJ.StyleDeclaration = 13] = "StyleDeclaration", JJ[JJ.Selection = 14] = "Selection", JJ[JJ.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", JJ[JJ.CustomElement = 16] = "CustomElement", JJ))(kW || {}),
      dW = (JJ => (JJ[JJ.MouseUp = 0] = "MouseUp", JJ[JJ.MouseDown = 1] = "MouseDown", JJ[JJ.Click = 2] = "Click", JJ[JJ.ContextMenu = 3] = "ContextMenu", JJ[JJ.DblClick = 4] = "DblClick", JJ[JJ.Focus = 5] = "Focus", JJ[JJ.Blur = 6] = "Blur", JJ[JJ.TouchStart = 7] = "TouchStart", JJ[JJ.TouchMove_Departed = 8] = "TouchMove_Departed", JJ[JJ.TouchEnd = 9] = "TouchEnd", JJ[JJ.TouchCancel = 10] = "TouchCancel", JJ))(dW || {}),
      MW = (JJ => (JJ[JJ.Mouse = 0] = "Mouse", JJ[JJ.Pen = 1] = "Pen", JJ[JJ.Touch = 2] = "Touch", JJ))(MW || {}),
      YW = (JJ => (JJ[JJ["2D"] = 0] = "2D", JJ[JJ.WebGL = 1] = "WebGL", JJ[JJ.WebGL2 = 2] = "WebGL2", JJ))(YW || {}),
      uW = (JJ => (JJ[JJ.Play = 0] = "Play", JJ[JJ.Pause = 1] = "Pause", JJ[JJ.Seeked = 2] = "Seeked", JJ[JJ.VolumeChange = 3] = "VolumeChange", JJ[JJ.RateChange = 4] = "RateChange", JJ))(uW || {}),
      OW = (JJ => (JJ.Start = "start", JJ.Pause = "pause", JJ.Resume = "resume", JJ.Resize = "resize", JJ.Finish = "finish", JJ.FullsnapshotRebuilded = "fullsnapshot-rebuilded", JJ.LoadStylesheetStart = "load-stylesheet-start", JJ.LoadStylesheetEnd = "load-stylesheet-end", JJ.SkipStart = "skip-start", JJ.SkipEnd = "skip-end", JJ.MouseInteraction = "mouse-interaction", JJ.EventCast = "event-cast", JJ.CustomEvent = "custom-event", JJ.Flush = "flush", JJ.StateChange = "state-change", JJ.PlayBack = "play-back", JJ.Destroy = "destroy", JJ))(OW || {}),
      KW = (JJ => (JJ[JJ.Document = 0] = "Document", JJ[JJ.DocumentType = 1] = "DocumentType", JJ[JJ.Element = 2] = "Element", JJ[JJ.Text = 3] = "Text", JJ[JJ.CDATA = 4] = "CDATA", JJ[JJ.Comment = 5] = "Comment", JJ))(KW || {});
    const lW = (JJ, ZJ) => `${JJ}@${ZJ}`;
    class NW {
      constructor() {
        nJ(this, "frozen", !1), nJ(this, "locked", !1), nJ(this, "texts", []), nJ(this, "attributes", []), nJ(this, "attributeMap", new WeakMap), nJ(this, "removes", []), nJ(this, "mapRemoves", []), nJ(this, "movedMap", {}), nJ(this, "addedSet", new Set), nJ(this, "movedSet", new Set), nJ(this, "droppedSet", new Set), nJ(this, "removesSubTreeCache", new Set), nJ(this, "mutationCb"), nJ(this, "blockClass"), nJ(this, "blockSelector"), nJ(this, "maskTextClass"), nJ(this, "maskTextSelector"), nJ(this, "inlineStylesheet"), nJ(this, "maskInputOptions"), nJ(this, "maskTextFn"), nJ(this, "maskInputFn"), nJ(this, "keepIframeSrcFn"), nJ(this, "recordCanvas"), nJ(this, "inlineImages"), nJ(this, "slimDOMOptions"), nJ(this, "dataURLOptions"), nJ(this, "doc"), nJ(this, "mirror"), nJ(this, "iframeManager"), nJ(this, "stylesheetManager"), nJ(this, "shadowDomManager"), nJ(this, "canvasManager"), nJ(this, "processedNodeManager"), nJ(this, "unattachedDoc"), nJ(this, "processMutations", (JJ => {
          JJ.forEach(this.processMutation), this.emit()
        })), nJ(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const JJ = [],
            ZJ = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const hJ of this.movedSet) {
            const JJ = cW.parentNode(hJ);
            this.removesSubTreeCache.has(JJ) && !this.movedSet.has(JJ) || this.addedSet.add(hJ)
          }
          let cJ = null,
            eJ = null,
            sJ = -1,
            nJ = null,
            WJ = !1;
          const PJ = new Set,
            xJ = this.addedSet.values();
          let FJ = xJ.next();
          for (; this.addedSet.size;) {
            if (null !== cJ && this.addedSet.has(cW.previousSibling(cJ))) nJ = cJ, cJ = cW.previousSibling(cJ);
            else {
              for (this.addedSet.has(FJ.value) || (FJ = xJ.next()), cJ = FJ.value; eJ = cW.parentNode(cJ), this.addedSet.has(eJ);) cJ = eJ;
              if (PJ.has(eJ)) eJ = null;
              else if (eJ) {
                if (VW(eJ) ? (WJ = DW(this.droppedSet, eJ) || this.removesSubTreeCache.has(eJ), WJ && DW(this.movedSet, cJ) && (WJ = !1)) : WJ = !0, this.addedSet.has(cW.lastChild(eJ))) cJ = cW.lastChild(eJ), nJ = null;
                else
                  for (; nJ = cW.nextSibling(cJ), this.addedSet.has(nJ);) cJ = nJ;
                if (sJ = wJ(eJ) ? this.mirror.getId(vW(cJ)) : this.mirror.getId(eJ), -1 === sJ && eJ.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const JJ = cW.host(eJ);
                  sJ = this.mirror.getId(JJ)
                }
              }
            }
            if (this.addedSet.delete(cJ), !eJ || -1 === sJ) {
              PJ.add(cJ);
              continue
            }
            if (WJ) {
              this.droppedSet.add(cJ);
              continue
            }
            let iJ = !1;
            if (cJ.nodeType === Node.TEXT_NODE) {
              const JJ = eJ.tagName;
              if ("TEXTAREA" === JJ) continue;
              "STYLE" === JJ && ZJ.has(sJ) && (iJ = !0)
            }
            let hJ = nJ ? this.mirror.getId(nJ) : null;
            for (; - 2 === hJ;) nJ = nJ && cW.nextSibling(nJ), hJ = nJ && this.mirror.getId(nJ);
            if (-1 === hJ) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", nJ), cJ = null;
              continue
            }
            const SJ = xZ(cJ, {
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
              onSerialize: JJ => {
                IW(JJ, this.mirror) && this.iframeManager.addIframe(JJ), wW(JJ, this.mirror) && this.stylesheetManager.trackLinkElement(JJ), AW(cJ) && this.shadowDomManager.addShadowRoot(cW.shadowRoot(cJ), this.doc)
              },
              onIframeLoad: (JJ, ZJ) => {
                this.iframeManager.attachIframe(JJ, ZJ), this.shadowDomManager.observeAttachShadow(JJ)
              },
              onStylesheetLoad: (JJ, ZJ) => {
                this.stylesheetManager.attachLinkElement(JJ, ZJ)
              },
              cssCaptured: iJ
            });
            SJ && (JJ.push({
              parentId: sJ,
              nextId: hJ,
              node: SJ
            }), ZJ.add(SJ.id))
          }
          const iJ = {
            texts: this.texts.map((JJ => {
              const ZJ = JJ.node,
                cJ = cW.parentNode(ZJ);
              return cJ && "TEXTAREA" === cJ.tagName && this.genTextAreaValueMutation(cJ), {
                id: this.mirror.getId(ZJ),
                value: JJ.value
              }
            })).filter((JJ => !ZJ.has(JJ.id))).filter((JJ => this.mirror.has(JJ.id))),
            attributes: this.attributes.map((JJ => {
              const {
                attributes: ZJ
              } = JJ;
              if ("string" === typeof ZJ.style) {
                const cJ = JSON.stringify(JJ.styleDiff),
                  eJ = JSON.stringify(JJ._unchangedStyles);
                cJ.length < ZJ.style.length && (cJ + eJ).split("var(").length === ZJ.style.split("var(").length && (ZJ.style = JJ.styleDiff)
              }
              return {
                id: this.mirror.getId(JJ.node),
                attributes: ZJ
              }
            })).filter((JJ => !ZJ.has(JJ.id))).filter((JJ => this.mirror.has(JJ.id))),
            removes: this.removes,
            adds: JJ
          };
          (iJ.texts.length || iJ.attributes.length || iJ.removes.length || iJ.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(iJ))
        })), nJ(this, "genTextAreaValueMutation", (JJ => {
          let ZJ = this.attributeMap.get(JJ);
          ZJ || (ZJ = {
            node: JJ,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(ZJ), this.attributeMap.set(JJ, ZJ));
          const cJ = Array.from(cW.childNodes(JJ), (JJ => cW.textContent(JJ) || "")).join("");
          ZJ.attributes.value = aJ({
            element: JJ,
            maskInputOptions: this.maskInputOptions,
            tagName: JJ.tagName,
            type: QJ(JJ),
            value: cJ,
            maskInputFn: this.maskInputFn
          })
        })), nJ(this, "processMutation", (JJ => {
          if (!CW(JJ.target, this.mirror, this.slimDOMOptions)) switch (JJ.type) {
            case "characterData": {
              const ZJ = cW.textContent(JJ.target);
              SW(JJ.target, this.blockClass, this.blockSelector, !1) || ZJ === JJ.oldValue || this.texts.push({
                value: sZ(JJ.target, this.maskTextClass, this.maskTextSelector, !0) && ZJ ? this.maskTextFn ? this.maskTextFn(ZJ, hW(JJ.target)) : ZJ.replace(/[\S]/g, "*") : ZJ,
                node: JJ.target
              });
              break
            }
            case "attributes": {
              const cJ = JJ.target,
                eJ = vJ(cJ.tagName);
              let sJ = JJ.attributeName,
                nJ = JJ.target.getAttribute(sJ);
              if ("value" === sJ) {
                const JJ = QJ(cJ);
                nJ = aJ({
                  element: cJ,
                  maskInputOptions: this.maskInputOptions,
                  tagName: cJ.tagName,
                  type: JJ,
                  value: nJ,
                  maskInputFn: this.maskInputFn
                })
              }
              if (SW(JJ.target, this.blockClass, this.blockSelector, !1) || nJ === JJ.oldValue) return;
              let WJ = this.attributeMap.get(JJ.target);
              if ("iframe" === eJ && "src" === sJ && !this.keepIframeSrcFn(nJ)) {
                if (cJ.contentDocument) return;
                sJ = "rr_src"
              }
              if (WJ || (WJ = {
                  node: JJ.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(WJ), this.attributeMap.set(JJ.target, WJ)), "type" === sJ && "input" === eJ && "password" === (JJ.oldValue || "").toLowerCase() && cJ.setAttribute("data-rr-is-password", "true"), !cZ(eJ, sJ))
                if (WJ.attributes[sJ] = ZZ(this.doc, eJ, vJ(sJ), nJ), "style" === sJ) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (ZJ) {
                    this.unattachedDoc = this.doc
                  }
                  const eJ = this.unattachedDoc.createElement("span");
                  JJ.oldValue && eJ.setAttribute("style", JJ.oldValue);
                  for (const JJ of Array.from(cJ.style)) {
                    const ZJ = cJ.style.getPropertyValue(JJ),
                      sJ = cJ.style.getPropertyPriority(JJ);
                    ZJ !== eJ.style.getPropertyValue(JJ) || sJ !== eJ.style.getPropertyPriority(JJ) ? WJ.styleDiff[JJ] = "" === sJ ? ZJ : [ZJ, sJ] : WJ._unchangedStyles[JJ] = [ZJ, sJ]
                  }
                  for (const JJ of Array.from(eJ.style)) "" === cJ.style.getPropertyValue(JJ) && (WJ.styleDiff[JJ] = !1)
                } else "open" === sJ && "DIALOG" === cJ.tagName && (cJ.matches("dialog:modal") ? WJ.attributes.rr_open_mode = "modal" : WJ.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (SW(JJ.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === JJ.target.tagName) return void this.genTextAreaValueMutation(JJ.target);
              JJ.addedNodes.forEach((ZJ => this.genAdds(ZJ, JJ.target))), JJ.removedNodes.forEach((ZJ => {
                const cJ = this.mirror.getId(ZJ),
                  eJ = wJ(JJ.target) ? this.mirror.getId(cW.host(JJ.target)) : this.mirror.getId(JJ.target);
                SW(JJ.target, this.blockClass, this.blockSelector, !1) || CW(ZJ, this.mirror, this.slimDOMOptions) || !RW(ZJ, this.mirror) || (this.addedSet.has(ZJ) ? (yW(this.addedSet, ZJ), this.droppedSet.add(ZJ)) : this.addedSet.has(JJ.target) && -1 === cJ || tW(JJ.target, this.mirror) || (this.movedSet.has(ZJ) && this.movedMap[lW(cJ, eJ)] ? yW(this.movedSet, ZJ) : (this.removes.push({
                  parentId: eJ,
                  id: cJ,
                  isShadow: !(!wJ(JJ.target) || !LJ(JJ.target)) || void 0
                }), function(JJ, ZJ) {
                  const cJ = [JJ];
                  for (; cJ.length;) {
                    const JJ = cJ.pop();
                    ZJ.has(JJ) || (ZJ.add(JJ), cW.childNodes(JJ).forEach((JJ => cJ.push(JJ))))
                  }
                }(ZJ, this.removesSubTreeCache))), this.mapRemoves.push(ZJ))
              }))
          }
        })), nJ(this, "genAdds", ((JJ, ZJ) => {
          if (!this.processedNodeManager.inOtherBuffer(JJ, this) && !this.addedSet.has(JJ) && !this.movedSet.has(JJ)) {
            if (this.mirror.hasNode(JJ)) {
              if (CW(JJ, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(JJ);
              let cJ = null;
              ZJ && this.mirror.hasNode(ZJ) && (cJ = this.mirror.getId(ZJ)), cJ && -1 !== cJ && (this.movedMap[lW(this.mirror.getId(JJ), cJ)] = !0)
            } else this.addedSet.add(JJ), this.droppedSet.delete(JJ);
            SW(JJ, this.blockClass, this.blockSelector, !1) || (cW.childNodes(JJ).forEach((JJ => this.genAdds(JJ))), AW(JJ) && cW.childNodes(cW.shadowRoot(JJ)).forEach((ZJ => {
              this.processedNodeManager.add(ZJ, this), this.genAdds(ZJ, JJ)
            })))
          }
        }))
      }
      init(JJ) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((ZJ => {
          this[ZJ] = JJ[ZJ]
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

    function yW(JJ, ZJ) {
      JJ.delete(ZJ), cW.childNodes(ZJ).forEach((ZJ => yW(JJ, ZJ)))
    }

    function DW(JJ, ZJ) {
      return 0 !== JJ.size && BW(JJ, ZJ)
    }

    function BW(JJ, ZJ) {
      if (JJ.has(ZJ)) return !0;
      const cJ = cW.parentNode(ZJ);
      return !!cJ && BW(JJ, cJ)
    }
    let rW;
    const mW = JJ => {
        if (!rW) return JJ;
        return function() {
          try {
            return JJ(...arguments)
          } catch (ZJ) {
            if (rW && !0 === rW(ZJ)) return;
            throw ZJ
          }
        }
      },
      fW = [];

    function XW(JJ) {
      try {
        if ("composedPath" in JJ) {
          const ZJ = JJ.composedPath();
          if (ZJ.length) return ZJ[0]
        } else if ("path" in JJ && JJ.path.length) return JJ.path[0]
      } catch {}
      return JJ && JJ.target
    }

    function UW(JJ, ZJ) {
      const cJ = new NW;
      fW.push(cJ), cJ.init(JJ);
      const [eJ, sJ] = Tn(), nJ = new eJ(mW(cJ.processMutations.bind(cJ)));
      return nJ.observe(ZJ, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [nJ, sJ]
    }

    function TW(JJ) {
      let {
        mouseInteractionCb: ZJ,
        doc: cJ,
        mirror: eJ,
        blockClass: sJ,
        blockSelector: nJ,
        sampling: WJ
      } = JJ;
      if (!1 === WJ.mouseInteraction) return () => {};
      const PJ = !0 === WJ.mouseInteraction || void 0 === WJ.mouseInteraction ? {} : WJ.mouseInteraction,
        xJ = [];
      let FJ = null;
      return Object.keys(dW).filter((JJ => Number.isNaN(Number(JJ)) && !JJ.endsWith("_Departed") && !1 !== PJ[JJ])).forEach((JJ => {
        let WJ = vJ(JJ);
        const PJ = (JJ => cJ => {
          const WJ = XW(cJ);
          if (SW(WJ, sJ, nJ, !0)) return;
          let PJ = null,
            xJ = JJ;
          if ("pointerType" in cJ) {
            switch (cJ.pointerType) {
              case "mouse":
                PJ = MW.Mouse;
                break;
              case "touch":
                PJ = MW.Touch;
                break;
              case "pen":
                PJ = MW.Pen
            }
            PJ === MW.Touch ? dW[JJ] === dW.MouseDown ? xJ = "TouchStart" : dW[JJ] === dW.MouseUp && (xJ = "TouchEnd") : MW.Pen
          } else gW(cJ) && (PJ = MW.Touch);
          null !== PJ ? (FJ = PJ, (xJ.startsWith("Touch") && PJ === MW.Touch || xJ.startsWith("Mouse") && PJ === MW.Mouse) && (PJ = null)) : dW[JJ] === dW.Click && (PJ = FJ, FJ = null);
          const iJ = gW(cJ) ? cJ.changedTouches[0] : cJ;
          if (!iJ) return;
          const hJ = eJ.getId(WJ),
            {
              clientX: SJ,
              clientY: RJ
            } = iJ;
          mW(ZJ)({
            type: dW[xJ],
            id: hJ,
            x: SJ,
            y: RJ,
            ...null !== PJ && {
              pointerType: PJ
            }
          })
        })(JJ);
        if (window.PointerEvent) switch (dW[JJ]) {
          case dW.MouseDown:
          case dW.MouseUp:
            WJ = WJ.replace("mouse", "pointer");
            break;
          case dW.TouchStart:
          case dW.TouchEnd:
            return
        }
        xJ.push(eW(WJ, PJ, cJ))
      })), mW((() => {
        xJ.forEach((JJ => JJ()))
      }))
    }

    function oW(JJ) {
      let {
        scrollCb: ZJ,
        doc: cJ,
        mirror: eJ,
        blockClass: sJ,
        blockSelector: nJ,
        sampling: WJ
      } = JJ;
      const PJ = mW(WW(mW((JJ => {
        const WJ = XW(JJ);
        if (!WJ || SW(WJ, sJ, nJ, !0)) return;
        const PJ = eJ.getId(WJ);
        if (WJ === cJ && cJ.defaultView) {
          const JJ = xW(cJ.defaultView);
          ZJ({
            id: PJ,
            x: JJ.left,
            y: JJ.top
          })
        } else ZJ({
          id: PJ,
          x: WJ.scrollLeft,
          y: WJ.scrollTop
        })
      })), WJ.scroll || 100));
      return eW("scroll", PJ, cJ)
    }
    const JP = ["INPUT", "TEXTAREA", "SELECT"],
      ZP = new WeakMap;

    function cP(JJ) {
      return function JJ(ZJ, cJ) {
        if (WP("CSSGroupingRule") && ZJ.parentRule instanceof CSSGroupingRule || WP("CSSMediaRule") && ZJ.parentRule instanceof CSSMediaRule || WP("CSSSupportsRule") && ZJ.parentRule instanceof CSSSupportsRule || WP("CSSConditionRule") && ZJ.parentRule instanceof CSSConditionRule) {
          const eJ = Array.from(ZJ.parentRule.cssRules).indexOf(ZJ);
          return cJ.unshift(eJ), JJ(ZJ.parentRule, cJ)
        }
        if (ZJ.parentStyleSheet) {
          const JJ = Array.from(ZJ.parentStyleSheet.cssRules).indexOf(ZJ);
          cJ.unshift(JJ)
        }
        return cJ
      }(JJ, [])
    }

    function eP(JJ, ZJ, cJ) {
      let eJ, sJ;
      return JJ ? (JJ.ownerNode ? eJ = ZJ.getId(JJ.ownerNode) : sJ = cJ.getId(JJ), {
        styleId: sJ,
        id: eJ
      }) : {}
    }

    function sP(JJ, ZJ) {
      let {
        mirror: cJ,
        stylesheetManager: eJ
      } = JJ;
      var sJ, nJ, WJ;
      let PJ = null;
      PJ = "#document" === ZJ.nodeName ? cJ.getId(ZJ) : cJ.getId(cW.host(ZJ));
      const xJ = "#document" === ZJ.nodeName ? null == (sJ = ZJ.defaultView) ? void 0 : sJ.Document : null == (WJ = null == (nJ = ZJ.ownerDocument) ? void 0 : nJ.defaultView) ? void 0 : WJ.ShadowRoot,
        FJ = (null == xJ ? void 0 : xJ.prototype) ? Object.getOwnPropertyDescriptor(null == xJ ? void 0 : xJ.prototype, "adoptedStyleSheets") : void 0;
      return null !== PJ && -1 !== PJ && xJ && FJ ? (Object.defineProperty(ZJ, "adoptedStyleSheets", {
        configurable: FJ.configurable,
        enumerable: FJ.enumerable,
        get() {
          var JJ;
          return null == (JJ = FJ.get) ? void 0 : JJ.call(this)
        },
        set(JJ) {
          var ZJ;
          const cJ = null == (ZJ = FJ.set) ? void 0 : ZJ.call(this, JJ);
          if (null !== PJ && -1 !== PJ) try {
            eJ.adoptStyleSheets(JJ, PJ)
          } catch (sJ) {}
          return cJ
        }
      }), mW((() => {
        Object.defineProperty(ZJ, "adoptedStyleSheets", {
          configurable: FJ.configurable,
          enumerable: FJ.enumerable,
          get: FJ.get,
          set: FJ.set
        })
      }))) : () => {}
    }

    function nP(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const cJ = JJ.doc.defaultView;
      if (!cJ) return () => {};
      let eJ;
      ! function(JJ, ZJ) {
        const {
          mutationCb: cJ,
          mousemoveCb: eJ,
          mouseInteractionCb: sJ,
          scrollCb: nJ,
          viewportResizeCb: WJ,
          inputCb: PJ,
          mediaInteractionCb: xJ,
          styleSheetRuleCb: FJ,
          styleDeclarationCb: iJ,
          canvasMutationCb: hJ,
          fontCb: SJ,
          selectionCb: RJ,
          customElementCb: CJ
        } = JJ;
        JJ.mutationCb = function() {
          ZJ.mutation && ZJ.mutation(...arguments), cJ(...arguments)
        }, JJ.mousemoveCb = function() {
          ZJ.mousemove && ZJ.mousemove(...arguments), eJ(...arguments)
        }, JJ.mouseInteractionCb = function() {
          ZJ.mouseInteraction && ZJ.mouseInteraction(...arguments), sJ(...arguments)
        }, JJ.scrollCb = function() {
          ZJ.scroll && ZJ.scroll(...arguments), nJ(...arguments)
        }, JJ.viewportResizeCb = function() {
          ZJ.viewportResize && ZJ.viewportResize(...arguments), WJ(...arguments)
        }, JJ.inputCb = function() {
          ZJ.input && ZJ.input(...arguments), PJ(...arguments)
        }, JJ.mediaInteractionCb = function() {
          ZJ.mediaInteaction && ZJ.mediaInteaction(...arguments), xJ(...arguments)
        }, JJ.styleSheetRuleCb = function() {
          ZJ.styleSheetRule && ZJ.styleSheetRule(...arguments), FJ(...arguments)
        }, JJ.styleDeclarationCb = function() {
          ZJ.styleDeclaration && ZJ.styleDeclaration(...arguments), iJ(...arguments)
        }, JJ.canvasMutationCb = function() {
          ZJ.canvasMutation && ZJ.canvasMutation(...arguments), hJ(...arguments)
        }, JJ.fontCb = function() {
          ZJ.font && ZJ.font(...arguments), SJ(...arguments)
        }, JJ.selectionCb = function() {
          ZJ.selection && ZJ.selection(...arguments), RJ(...arguments)
        }, JJ.customElementCb = function() {
          ZJ.customElement && ZJ.customElement(...arguments), CJ(...arguments)
        }
      }(JJ, ZJ);
      let sJ = () => {};
      JJ.recordDOM && ([eJ, sJ] = UW(JJ, JJ.doc));
      const nJ = function(JJ) {
          let {
            mousemoveCb: ZJ,
            sampling: cJ,
            doc: eJ,
            mirror: sJ
          } = JJ;
          if (!1 === cJ.mousemove) return () => {};
          const nJ = "number" === typeof cJ.mousemove ? cJ.mousemove : 50,
            WJ = "number" === typeof cJ.mousemoveCallback ? cJ.mousemoveCallback : 500;
          let PJ, xJ = [];
          const FJ = WW(mW((JJ => {
              const cJ = Date.now() - PJ;
              ZJ(xJ.map((JJ => (JJ.timeOffset -= cJ, JJ))), JJ), xJ = [], PJ = null
            })), WJ),
            iJ = mW(WW(mW((JJ => {
              const ZJ = XW(JJ),
                {
                  clientX: cJ,
                  clientY: eJ
                } = gW(JJ) ? JJ.changedTouches[0] : JJ;
              PJ || (PJ = JW()), xJ.push({
                x: cJ,
                y: eJ,
                id: sJ.getId(ZJ),
                timeOffset: JW() - PJ
              }), FJ("undefined" !== typeof DragEvent && JJ instanceof DragEvent ? kW.Drag : JJ instanceof MouseEvent ? kW.MouseMove : kW.TouchMove)
            })), nJ, {
              trailing: !1
            })),
            hJ = [eW("mousemove", iJ, eJ), eW("touchmove", iJ, eJ), eW("drag", iJ, eJ)];
          return mW((() => {
            hJ.forEach((JJ => JJ()))
          }))
        }(JJ),
        WJ = TW(JJ),
        PJ = oW(JJ),
        xJ = function(JJ, ZJ) {
          let {
            viewportResizeCb: cJ
          } = JJ, {
            win: eJ
          } = ZJ, sJ = -1, nJ = -1;
          return eW("resize", mW(WW(mW((() => {
            const JJ = FW(),
              ZJ = iW();
            sJ === JJ && nJ === ZJ || (cJ({
              width: Number(ZJ),
              height: Number(JJ)
            }), sJ = JJ, nJ = ZJ)
          })), 200)), eJ)
        }(JJ, {
          win: cJ
        }),
        FJ = function(JJ) {
          let {
            inputCb: ZJ,
            doc: cJ,
            mirror: eJ,
            blockClass: sJ,
            blockSelector: nJ,
            ignoreClass: WJ,
            ignoreSelector: PJ,
            maskInputOptions: xJ,
            maskInputFn: FJ,
            sampling: iJ,
            userTriggeredOnInput: hJ
          } = JJ;

          function SJ(JJ) {
            let ZJ = XW(JJ);
            const eJ = JJ.isTrusted,
              iJ = ZJ && ZJ.tagName;
            if (ZJ && "OPTION" === iJ && (ZJ = cW.parentElement(ZJ)), !ZJ || !iJ || JP.indexOf(iJ) < 0 || SW(ZJ, sJ, nJ, !0)) return;
            if (ZJ.classList.contains(WJ) || PJ && ZJ.matches(PJ)) return;
            let SJ = ZJ.value,
              CJ = !1;
            const tJ = QJ(ZJ) || "";
            "radio" === tJ || "checkbox" === tJ ? CJ = ZJ.checked : (xJ[iJ.toLowerCase()] || xJ[tJ]) && (SJ = aJ({
              element: ZJ,
              maskInputOptions: xJ,
              tagName: iJ,
              type: tJ,
              value: SJ,
              maskInputFn: FJ
            })), RJ(ZJ, hJ ? {
              text: SJ,
              isChecked: CJ,
              userTriggered: eJ
            } : {
              text: SJ,
              isChecked: CJ
            });
            const gJ = ZJ.name;
            "radio" === tJ && gJ && CJ && cJ.querySelectorAll(`input[type="radio"][name="${gJ}"]`).forEach((JJ => {
              if (JJ !== ZJ) {
                const ZJ = JJ.value;
                RJ(JJ, hJ ? {
                  text: ZJ,
                  isChecked: !CJ,
                  userTriggered: !1
                } : {
                  text: ZJ,
                  isChecked: !CJ
                })
              }
            }))
          }

          function RJ(JJ, cJ) {
            const sJ = ZP.get(JJ);
            if (!sJ || sJ.text !== cJ.text || sJ.isChecked !== cJ.isChecked) {
              ZP.set(JJ, cJ);
              const sJ = eJ.getId(JJ);
              mW(ZJ)({
                ...cJ,
                id: sJ
              })
            }
          }
          const CJ = ("last" === iJ.input ? ["change"] : ["input", "change"]).map((JJ => eW(JJ, mW(SJ), cJ))),
            tJ = cJ.defaultView;
          if (!tJ) return () => {
            CJ.forEach((JJ => JJ()))
          };
          const gJ = tJ.Object.getOwnPropertyDescriptor(tJ.HTMLInputElement.prototype, "value"),
            pJ = [
              [tJ.HTMLInputElement.prototype, "value"],
              [tJ.HTMLInputElement.prototype, "checked"],
              [tJ.HTMLSelectElement.prototype, "value"],
              [tJ.HTMLTextAreaElement.prototype, "value"],
              [tJ.HTMLSelectElement.prototype, "selectedIndex"],
              [tJ.HTMLOptionElement.prototype, "selected"]
            ];
          return gJ && gJ.set && CJ.push(...pJ.map((JJ => PW(JJ[0], JJ[1], {
            set() {
              mW(SJ)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, tJ)))), mW((() => {
            CJ.forEach((JJ => JJ()))
          }))
        }(JJ),
        iJ = function(JJ) {
          let {
            mediaInteractionCb: ZJ,
            blockClass: cJ,
            blockSelector: eJ,
            mirror: sJ,
            sampling: nJ,
            doc: WJ
          } = JJ;
          const PJ = mW((JJ => WW(mW((nJ => {
              const WJ = XW(nJ);
              if (!WJ || SW(WJ, cJ, eJ, !0)) return;
              const {
                currentTime: PJ,
                volume: xJ,
                muted: FJ,
                playbackRate: iJ,
                loop: hJ
              } = WJ;
              ZJ({
                type: JJ,
                id: sJ.getId(WJ),
                currentTime: PJ,
                volume: xJ,
                muted: FJ,
                playbackRate: iJ,
                loop: hJ
              })
            })), nJ.media || 500))),
            xJ = [eW("play", PJ(uW.Play), WJ), eW("pause", PJ(uW.Pause), WJ), eW("seeked", PJ(uW.Seeked), WJ), eW("volumechange", PJ(uW.VolumeChange), WJ), eW("ratechange", PJ(uW.RateChange), WJ)];
          return mW((() => {
            xJ.forEach((JJ => JJ()))
          }))
        }(JJ);
      let hJ = () => {},
        SJ = () => {},
        RJ = () => {},
        CJ = () => {};
      JJ.recordDOM && (hJ = function(JJ, ZJ) {
        let {
          styleSheetRuleCb: cJ,
          mirror: eJ,
          stylesheetManager: sJ
        } = JJ, {
          win: nJ
        } = ZJ;
        if (!nJ.CSSStyleSheet || !nJ.CSSStyleSheet.prototype) return () => {};
        const WJ = nJ.CSSStyleSheet.prototype.insertRule;
        nJ.CSSStyleSheet.prototype.insertRule = new Proxy(WJ, {
          apply: mW(((JJ, ZJ, nJ) => {
            const [WJ, PJ] = nJ, {
              id: xJ,
              styleId: FJ
            } = eP(ZJ, eJ, sJ.styleMirror);
            return (xJ && -1 !== xJ || FJ && -1 !== FJ) && cJ({
              id: xJ,
              styleId: FJ,
              adds: [{
                rule: WJ,
                index: PJ
              }]
            }), JJ.apply(ZJ, nJ)
          }))
        }), nJ.CSSStyleSheet.prototype.addRule = function(JJ, ZJ) {
          let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const eJ = `${JJ} { ${ZJ} }`;
          return nJ.CSSStyleSheet.prototype.insertRule.apply(this, [eJ, cJ])
        };
        const PJ = nJ.CSSStyleSheet.prototype.deleteRule;
        let xJ, FJ;
        nJ.CSSStyleSheet.prototype.deleteRule = new Proxy(PJ, {
          apply: mW(((JJ, ZJ, nJ) => {
            const [WJ] = nJ, {
              id: PJ,
              styleId: xJ
            } = eP(ZJ, eJ, sJ.styleMirror);
            return (PJ && -1 !== PJ || xJ && -1 !== xJ) && cJ({
              id: PJ,
              styleId: xJ,
              removes: [{
                index: WJ
              }]
            }), JJ.apply(ZJ, nJ)
          }))
        }), nJ.CSSStyleSheet.prototype.removeRule = function(JJ) {
          return nJ.CSSStyleSheet.prototype.deleteRule.apply(this, [JJ])
        }, nJ.CSSStyleSheet.prototype.replace && (xJ = nJ.CSSStyleSheet.prototype.replace, nJ.CSSStyleSheet.prototype.replace = new Proxy(xJ, {
          apply: mW(((JJ, ZJ, nJ) => {
            const [WJ] = nJ, {
              id: PJ,
              styleId: xJ
            } = eP(ZJ, eJ, sJ.styleMirror);
            return (PJ && -1 !== PJ || xJ && -1 !== xJ) && cJ({
              id: PJ,
              styleId: xJ,
              replace: WJ
            }), JJ.apply(ZJ, nJ)
          }))
        })), nJ.CSSStyleSheet.prototype.replaceSync && (FJ = nJ.CSSStyleSheet.prototype.replaceSync, nJ.CSSStyleSheet.prototype.replaceSync = new Proxy(FJ, {
          apply: mW(((JJ, ZJ, nJ) => {
            const [WJ] = nJ, {
              id: PJ,
              styleId: xJ
            } = eP(ZJ, eJ, sJ.styleMirror);
            return (PJ && -1 !== PJ || xJ && -1 !== xJ) && cJ({
              id: PJ,
              styleId: xJ,
              replaceSync: WJ
            }), JJ.apply(ZJ, nJ)
          }))
        }));
        const iJ = {};
        PP("CSSGroupingRule") ? iJ.CSSGroupingRule = nJ.CSSGroupingRule : (PP("CSSMediaRule") && (iJ.CSSMediaRule = nJ.CSSMediaRule), PP("CSSConditionRule") && (iJ.CSSConditionRule = nJ.CSSConditionRule), PP("CSSSupportsRule") && (iJ.CSSSupportsRule = nJ.CSSSupportsRule));
        const hJ = {};
        return Object.entries(iJ).forEach((JJ => {
          let [ZJ, nJ] = JJ;
          hJ[ZJ] = {
            insertRule: nJ.prototype.insertRule,
            deleteRule: nJ.prototype.deleteRule
          }, nJ.prototype.insertRule = new Proxy(hJ[ZJ].insertRule, {
            apply: mW(((JJ, ZJ, nJ) => {
              const [WJ, PJ] = nJ, {
                id: xJ,
                styleId: FJ
              } = eP(ZJ.parentStyleSheet, eJ, sJ.styleMirror);
              return (xJ && -1 !== xJ || FJ && -1 !== FJ) && cJ({
                id: xJ,
                styleId: FJ,
                adds: [{
                  rule: WJ,
                  index: [...cP(ZJ), PJ || 0]
                }]
              }), JJ.apply(ZJ, nJ)
            }))
          }), nJ.prototype.deleteRule = new Proxy(hJ[ZJ].deleteRule, {
            apply: mW(((JJ, ZJ, nJ) => {
              const [WJ] = nJ, {
                id: PJ,
                styleId: xJ
              } = eP(ZJ.parentStyleSheet, eJ, sJ.styleMirror);
              return (PJ && -1 !== PJ || xJ && -1 !== xJ) && cJ({
                id: PJ,
                styleId: xJ,
                removes: [{
                  index: [...cP(ZJ), WJ]
                }]
              }), JJ.apply(ZJ, nJ)
            }))
          })
        })), mW((() => {
          nJ.CSSStyleSheet.prototype.insertRule = WJ, nJ.CSSStyleSheet.prototype.deleteRule = PJ, xJ && (nJ.CSSStyleSheet.prototype.replace = xJ), FJ && (nJ.CSSStyleSheet.prototype.replaceSync = FJ), Object.entries(iJ).forEach((JJ => {
            let [ZJ, cJ] = JJ;
            cJ.prototype.insertRule = hJ[ZJ].insertRule, cJ.prototype.deleteRule = hJ[ZJ].deleteRule
          }))
        }))
      }(JJ, {
        win: cJ
      }), SJ = sP(JJ, JJ.doc), RJ = function(JJ, ZJ) {
        let {
          styleDeclarationCb: cJ,
          mirror: eJ,
          ignoreCSSAttributes: sJ,
          stylesheetManager: nJ
        } = JJ, {
          win: WJ
        } = ZJ;
        const PJ = WJ.CSSStyleDeclaration.prototype.setProperty;
        WJ.CSSStyleDeclaration.prototype.setProperty = new Proxy(PJ, {
          apply: mW(((JJ, ZJ, WJ) => {
            var xJ;
            const [FJ, iJ, hJ] = WJ;
            if (sJ.has(FJ)) return PJ.apply(ZJ, [FJ, iJ, hJ]);
            const {
              id: SJ,
              styleId: RJ
            } = eP(null == (xJ = ZJ.parentRule) ? void 0 : xJ.parentStyleSheet, eJ, nJ.styleMirror);
            return (SJ && -1 !== SJ || RJ && -1 !== RJ) && cJ({
              id: SJ,
              styleId: RJ,
              set: {
                property: FJ,
                value: iJ,
                priority: hJ
              },
              index: cP(ZJ.parentRule)
            }), JJ.apply(ZJ, WJ)
          }))
        });
        const xJ = WJ.CSSStyleDeclaration.prototype.removeProperty;
        return WJ.CSSStyleDeclaration.prototype.removeProperty = new Proxy(xJ, {
          apply: mW(((JJ, ZJ, WJ) => {
            var PJ;
            const [FJ] = WJ;
            if (sJ.has(FJ)) return xJ.apply(ZJ, [FJ]);
            const {
              id: iJ,
              styleId: hJ
            } = eP(null == (PJ = ZJ.parentRule) ? void 0 : PJ.parentStyleSheet, eJ, nJ.styleMirror);
            return (iJ && -1 !== iJ || hJ && -1 !== hJ) && cJ({
              id: iJ,
              styleId: hJ,
              remove: {
                property: FJ
              },
              index: cP(ZJ.parentRule)
            }), JJ.apply(ZJ, WJ)
          }))
        }), mW((() => {
          WJ.CSSStyleDeclaration.prototype.setProperty = PJ, WJ.CSSStyleDeclaration.prototype.removeProperty = xJ
        }))
      }(JJ, {
        win: cJ
      }), JJ.collectFonts && (CJ = function(JJ) {
        let {
          fontCb: ZJ,
          doc: cJ
        } = JJ;
        const eJ = cJ.defaultView;
        if (!eJ) return () => {};
        const sJ = [],
          nJ = new WeakMap,
          WJ = eJ.FontFace;
        eJ.FontFace = function(JJ, ZJ, cJ) {
          const eJ = new WJ(JJ, ZJ, cJ);
          return nJ.set(eJ, {
            family: JJ,
            buffer: "string" !== typeof ZJ,
            descriptors: cJ,
            fontSource: "string" === typeof ZJ ? ZJ : JSON.stringify(Array.from(new Uint8Array(ZJ)))
          }), eJ
        };
        const PJ = ZW(cJ.fonts, "add", (function(JJ) {
          return function(cJ) {
            return setTimeout(mW((() => {
              const JJ = nJ.get(cJ);
              JJ && (ZJ(JJ), nJ.delete(cJ))
            })), 0), JJ.apply(this, [cJ])
          }
        }));
        return sJ.push((() => {
          eJ.FontFace = WJ
        })), sJ.push(PJ), mW((() => {
          sJ.forEach((JJ => JJ()))
        }))
      }(JJ)));
      const tJ = function(JJ) {
          const {
            doc: ZJ,
            mirror: cJ,
            blockClass: eJ,
            blockSelector: sJ,
            selectionCb: nJ
          } = JJ;
          let WJ = !0;
          const PJ = mW((() => {
            const JJ = ZJ.getSelection();
            if (!JJ || WJ && (null == JJ ? void 0 : JJ.isCollapsed)) return;
            WJ = JJ.isCollapsed || !1;
            const PJ = [],
              xJ = JJ.rangeCount || 0;
            for (let ZJ = 0; ZJ < xJ; ZJ++) {
              const nJ = JJ.getRangeAt(ZJ),
                {
                  startContainer: WJ,
                  startOffset: xJ,
                  endContainer: FJ,
                  endOffset: iJ
                } = nJ;
              SW(WJ, eJ, sJ, !0) || SW(FJ, eJ, sJ, !0) || PJ.push({
                start: cJ.getId(WJ),
                startOffset: xJ,
                end: cJ.getId(FJ),
                endOffset: iJ
              })
            }
            nJ({
              Mg: PJ
            })
          }));
          return PJ(), eW("selectionchange", PJ)
        }(JJ),
        gJ = function(JJ) {
          let {
            doc: ZJ,
            customElementCb: cJ
          } = JJ;
          const eJ = ZJ.defaultView;
          return eJ && eJ.customElements ? ZW(eJ.customElements, "define", (function(JJ) {
            return function(ZJ, eJ, sJ) {
              try {
                cJ({
                  define: {
                    name: ZJ
                  }
                })
              } catch (nJ) {
                console.warn(`Custom element callback failed for ${ZJ}`)
              }
              return JJ.apply(this, [ZJ, eJ, sJ])
            }
          })) : () => {}
        }(JJ),
        pJ = [];
      for (const qJ of JJ.plugins) pJ.push(qJ.observer(qJ.callback, cJ, qJ.options));
      return mW((() => {
        fW.forEach((JJ => JJ.reset())), null == eJ || eJ.disconnect(), sJ(), nJ(), WJ(), PJ(), xJ(), FJ(), iJ(), hJ(), SJ(), RJ(), CJ(), tJ(), gJ(), pJ.forEach((JJ => JJ()))
      }))
    }

    function WP(JJ) {
      return "undefined" !== typeof window[JJ]
    }

    function PP(JJ) {
      return Boolean("undefined" !== typeof window[JJ] && window[JJ].prototype && "insertRule" in window[JJ].prototype && "deleteRule" in window[JJ].prototype)
    }
    class xP {
      constructor(JJ) {
        nJ(this, "iframeIdToRemoteIdMap", new WeakMap), nJ(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = JJ
      }
      getId(JJ, ZJ, cJ, eJ) {
        const sJ = cJ || this.getIdToRemoteIdMap(JJ),
          nJ = eJ || this.getRemoteIdToIdMap(JJ);
        let WJ = sJ.get(ZJ);
        return WJ || (WJ = this.generateIdFn(), sJ.set(ZJ, WJ), nJ.set(WJ, ZJ)), WJ
      }
      getIds(JJ, ZJ) {
        const cJ = this.getIdToRemoteIdMap(JJ),
          eJ = this.getRemoteIdToIdMap(JJ);
        return ZJ.map((ZJ => this.getId(JJ, ZJ, cJ, eJ)))
      }
      getRemoteId(JJ, ZJ, cJ) {
        const eJ = cJ || this.getRemoteIdToIdMap(JJ);
        if ("number" !== typeof ZJ) return ZJ;
        const sJ = eJ.get(ZJ);
        return sJ || -1
      }
      getRemoteIds(JJ, ZJ) {
        const cJ = this.getRemoteIdToIdMap(JJ);
        return ZJ.map((ZJ => this.getRemoteId(JJ, ZJ, cJ)))
      }
      reset(JJ) {
        if (!JJ) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(JJ), this.iframeRemoteIdToIdMap.delete(JJ)
      }
      getIdToRemoteIdMap(JJ) {
        let ZJ = this.iframeIdToRemoteIdMap.get(JJ);
        return ZJ || (ZJ = new Map, this.iframeIdToRemoteIdMap.set(JJ, ZJ)), ZJ
      }
      getRemoteIdToIdMap(JJ) {
        let ZJ = this.iframeRemoteIdToIdMap.get(JJ);
        return ZJ || (ZJ = new Map, this.iframeRemoteIdToIdMap.set(JJ, ZJ)), ZJ
      }
    }
    class FP {
      constructor(JJ) {
        nJ(this, "iframes", new WeakMap), nJ(this, "crossOriginIframeMap", new WeakMap), nJ(this, "crossOriginIframeMirror", new xP(BJ)), nJ(this, "crossOriginIframeStyleMirror"), nJ(this, "crossOriginIframeRootIdMap", new WeakMap), nJ(this, "mirror"), nJ(this, "mutationCb"), nJ(this, "wrappedEmit"), nJ(this, "loadListener"), nJ(this, "stylesheetManager"), nJ(this, "recordCrossOriginIframes"), this.mutationCb = JJ.mutationCb, this.wrappedEmit = JJ.wrappedEmit, this.stylesheetManager = JJ.stylesheetManager, this.recordCrossOriginIframes = JJ.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xP(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = JJ.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(JJ) {
        this.iframes.set(JJ, !0), JJ.contentWindow && this.crossOriginIframeMap.set(JJ.contentWindow, JJ)
      }
      addLoadListener(JJ) {
        this.loadListener = JJ
      }
      attachIframe(JJ, ZJ) {
        var cJ, eJ;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(JJ),
            nextId: null,
            node: ZJ
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (cJ = JJ.contentWindow) || cJ.addEventListener("message", this.handleMessage.bind(this))), null == (eJ = this.loadListener) || eJ.call(this, JJ), JJ.contentDocument && JJ.contentDocument.adoptedStyleSheets && JJ.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(JJ.contentDocument.adoptedStyleSheets, this.mirror.getId(JJ.contentDocument))
      }
      handleMessage(JJ) {
        const ZJ = JJ;
        if ("rrweb" !== ZJ.data.type || ZJ.origin !== ZJ.data.origin) return;
        if (!JJ.source) return;
        const cJ = this.crossOriginIframeMap.get(JJ.source);
        if (!cJ) return;
        const eJ = this.transformCrossOriginEvent(cJ, ZJ.data.event);
        eJ && this.wrappedEmit(eJ, ZJ.data.isCheckout)
      }
      transformCrossOriginEvent(JJ, ZJ) {
        var cJ;
        switch (ZJ.type) {
          case GW.FullSnapshot: {
            this.crossOriginIframeMirror.reset(JJ), this.crossOriginIframeStyleMirror.reset(JJ), this.replaceIdOnNode(ZJ.data.node, JJ);
            const cJ = ZJ.data.node.id;
            return this.crossOriginIframeRootIdMap.set(JJ, cJ), this.patchRootIdOnNode(ZJ.data.node, cJ), {
              timestamp: ZJ.timestamp,
              type: GW.IncrementalSnapshot,
              data: {
                source: kW.Mutation,
                adds: [{
                  parentId: this.mirror.getId(JJ),
                  nextId: null,
                  node: ZJ.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case GW.Meta:
          case GW.Load:
          case GW.DomContentLoaded:
            return !1;
          case GW.Plugin:
            return ZJ;
          case GW.Custom:
            return this.replaceIds(ZJ.data.payload, JJ, ["id", "parentId", "previousId", "nextId"]), ZJ;
          case GW.IncrementalSnapshot:
            switch (ZJ.data.source) {
              case kW.Mutation:
                return ZJ.data.adds.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(ZJ.node, JJ);
                  const cJ = this.crossOriginIframeRootIdMap.get(JJ);
                  cJ && this.patchRootIdOnNode(ZJ.node, cJ)
                })), ZJ.data.removes.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["parentId", "id"])
                })), ZJ.data.attributes.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["id"])
                })), ZJ.data.texts.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["id"])
                })), ZJ;
              case kW.Drag:
              case kW.TouchMove:
              case kW.MouseMove:
                return ZJ.data.positions.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["id"])
                })), ZJ;
              case kW.ViewportResize:
                return !1;
              case kW.MediaInteraction:
              case kW.MouseInteraction:
              case kW.Scroll:
              case kW.CanvasMutation:
              case kW.Input:
                return this.replaceIds(ZJ.data, JJ, ["id"]), ZJ;
              case kW.StyleSheetRule:
              case kW.StyleDeclaration:
                return this.replaceIds(ZJ.data, JJ, ["id"]), this.replaceStyleIds(ZJ.data, JJ, ["styleId"]), ZJ;
              case kW.Font:
                return ZJ;
              case kW.Selection:
                return ZJ.data.Mg.forEach((ZJ => {
                  this.replaceIds(ZJ, JJ, ["start", "end"])
                })), ZJ;
              case kW.AdoptedStyleSheet:
                return this.replaceIds(ZJ.data, JJ, ["id"]), this.replaceStyleIds(ZJ.data, JJ, ["styleIds"]), null == (cJ = ZJ.data.styles) || cJ.forEach((ZJ => {
                  this.replaceStyleIds(ZJ, JJ, ["styleId"])
                })), ZJ
            }
        }
        return !1
      }
      replace(JJ, ZJ, cJ, eJ) {
        for (const sJ of eJ)(Array.isArray(ZJ[sJ]) || "number" === typeof ZJ[sJ]) && (Array.isArray(ZJ[sJ]) ? ZJ[sJ] = JJ.getIds(cJ, ZJ[sJ]) : ZJ[sJ] = JJ.getId(cJ, ZJ[sJ]));
        return ZJ
      }
      replaceIds(JJ, ZJ, cJ) {
        return this.replace(this.crossOriginIframeMirror, JJ, ZJ, cJ)
      }
      replaceStyleIds(JJ, ZJ, cJ) {
        return this.replace(this.crossOriginIframeStyleMirror, JJ, ZJ, cJ)
      }
      replaceIdOnNode(JJ, ZJ) {
        this.replaceIds(JJ, ZJ, ["id", "rootId"]), "childNodes" in JJ && JJ.childNodes.forEach((JJ => {
          this.replaceIdOnNode(JJ, ZJ)
        }))
      }
      patchRootIdOnNode(JJ, ZJ) {
        JJ.type === KW.Document || JJ.rootId || (JJ.rootId = ZJ), "childNodes" in JJ && JJ.childNodes.forEach((JJ => {
          this.patchRootIdOnNode(JJ, ZJ)
        }))
      }
    }
    class iP {
      constructor(JJ) {
        nJ(this, "shadowDoms", new WeakSet), nJ(this, "mutationCb"), nJ(this, "scrollCb"), nJ(this, "bypassOptions"), nJ(this, "mirror"), nJ(this, "restoreHandlers", []), this.mutationCb = JJ.mutationCb, this.scrollCb = JJ.scrollCb, this.bypassOptions = JJ.bypassOptions, this.mirror = JJ.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(JJ, ZJ) {
        if (!LJ(JJ)) return;
        if (this.shadowDoms.has(JJ)) return;
        this.shadowDoms.add(JJ);
        const [cJ] = UW({
          ...this.bypassOptions,
          doc: ZJ,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, JJ);
        this.restoreHandlers.push((() => cJ.disconnect())), this.restoreHandlers.push(oW({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: JJ,
          mirror: this.mirror
        })), setTimeout((() => {
          JJ.adoptedStyleSheets && JJ.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(JJ.adoptedStyleSheets, this.mirror.getId(cW.host(JJ))), this.restoreHandlers.push(sP({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, JJ))
        }), 0)
      }
      observeAttachShadow(JJ) {
        JJ.contentWindow && JJ.contentDocument && this.patchAttachShadow(JJ.contentWindow.Element, JJ.contentDocument)
      }
      patchAttachShadow(JJ, ZJ) {
        const cJ = this;
        this.restoreHandlers.push(ZW(JJ.prototype, "attachShadow", (function(JJ) {
          return function(eJ) {
            const sJ = JJ.call(this, eJ),
              nJ = cW.shadowRoot(this);
            return nJ && VW(this) && cJ.addShadowRoot(nJ, ZJ), sJ
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((JJ => {
          try {
            JJ()
          } catch (ZJ) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var hP = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", SP = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), RP = 0; RP < 64; RP++) SP[hP.charCodeAt(RP)] = RP;
    const CP = new Map;
    const tP = (JJ, ZJ, cJ) => {
      if (!JJ || !qP(JJ, ZJ) && "object" !== typeof JJ) return;
      const eJ = function(JJ, ZJ) {
        let cJ = CP.get(JJ);
        return cJ || (cJ = new Map, CP.set(JJ, cJ)), cJ.has(ZJ) || cJ.set(ZJ, []), cJ.get(ZJ)
      }(cJ, JJ.constructor.name);
      let sJ = eJ.indexOf(JJ);
      return -1 === sJ && (sJ = eJ.length, eJ.push(JJ)), sJ
    };

    function gP(JJ, ZJ, cJ) {
      if (JJ instanceof Array) return JJ.map((JJ => gP(JJ, ZJ, cJ)));
      if (null === JJ) return JJ;
      if (JJ instanceof Float32Array || JJ instanceof Float64Array || JJ instanceof Int32Array || JJ instanceof Uint32Array || JJ instanceof Uint8Array || JJ instanceof Uint16Array || JJ instanceof Int16Array || JJ instanceof Int8Array || JJ instanceof Uint8ClampedArray) {
        return {
          rr_type: JJ.constructor.name,
          args: [Object.values(JJ)]
        }
      }
      if (JJ instanceof ArrayBuffer) {
        return {
          rr_type: JJ.constructor.name,
          base64: function(JJ) {
            var ZJ, cJ = new Uint8Array(JJ),
              eJ = cJ.length,
              sJ = "";
            for (ZJ = 0; ZJ < eJ; ZJ += 3) sJ += hP[cJ[ZJ] >> 2], sJ += hP[(3 & cJ[ZJ]) << 4 | cJ[ZJ + 1] >> 4], sJ += hP[(15 & cJ[ZJ + 1]) << 2 | cJ[ZJ + 2] >> 6], sJ += hP[63 & cJ[ZJ + 2]];
            return eJ % 3 === 2 ? sJ = sJ.substring(0, sJ.length - 1) + "=" : eJ % 3 === 1 && (sJ = sJ.substring(0, sJ.length - 2) + "=="), sJ
          }(JJ)
        }
      }
      if (JJ instanceof DataView) {
        return {
          rr_type: JJ.constructor.name,
          args: [gP(JJ.buffer, ZJ, cJ), JJ.byteOffset, JJ.byteLength]
        }
      }
      if (JJ instanceof HTMLImageElement) {
        const ZJ = JJ.constructor.name,
          {
            src: cJ
          } = JJ;
        return {
          rr_type: ZJ,
          src: cJ
        }
      }
      if (JJ instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: JJ.toDataURL()
        }
      }
      if (JJ instanceof ImageData) {
        return {
          rr_type: JJ.constructor.name,
          args: [gP(JJ.data, ZJ, cJ), JJ.width, JJ.height]
        }
      }
      if (qP(JJ, ZJ) || "object" === typeof JJ) {
        return {
          rr_type: JJ.constructor.name,
          index: tP(JJ, ZJ, cJ)
        }
      }
      return JJ
    }
    const pP = (JJ, ZJ, cJ) => JJ.map((JJ => gP(JJ, ZJ, cJ))),
      qP = (JJ, ZJ) => {
        const cJ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((JJ => "function" === typeof ZJ[JJ]));
        return Boolean(cJ.find((cJ => JJ instanceof ZJ[cJ])))
      };

    function jP(JJ, ZJ, cJ, eJ) {
      const sJ = [];
      try {
        const nJ = ZW(JJ.HTMLCanvasElement.prototype, "getContext", (function(JJ) {
          return function(sJ) {
            for (var nJ = arguments.length, WJ = new Array(nJ > 1 ? nJ - 1 : 0), PJ = 1; PJ < nJ; PJ++) WJ[PJ - 1] = arguments[PJ];
            if (!SW(this, ZJ, cJ, !0)) {
              const JJ = function(JJ) {
                return "experimental-webgl" === JJ ? "webgl" : JJ
              }(sJ);
              if ("__context" in this || (this.__context = JJ), eJ && ["webgl", "webgl2"].includes(JJ))
                if (WJ[0] && "object" === typeof WJ[0]) {
                  const JJ = WJ[0];
                  JJ.preserveDrawingBuffer || (JJ.preserveDrawingBuffer = !0)
                } else WJ.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return JJ.apply(this, [sJ, ...WJ])
          }
        }));
        sJ.push(nJ)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        sJ.forEach((JJ => JJ()))
      }
    }

    function IP(JJ, ZJ, cJ, eJ, sJ, nJ) {
      const WJ = [],
        PJ = Object.getOwnPropertyNames(JJ);
      for (const xJ of PJ)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(xJ)) try {
          if ("function" !== typeof JJ[xJ]) continue;
          const PJ = ZW(JJ, xJ, (function(JJ) {
            return function() {
              for (var WJ = arguments.length, PJ = new Array(WJ), FJ = 0; FJ < WJ; FJ++) PJ[FJ] = arguments[FJ];
              const iJ = JJ.apply(this, PJ);
              if (tP(iJ, nJ, this), "tagName" in this.canvas && !SW(this.canvas, eJ, sJ, !0)) {
                const JJ = pP(PJ, nJ, this),
                  eJ = {
                    type: ZJ,
                    property: xJ,
                    args: JJ
                  };
                cJ(this.canvas, eJ)
              }
              return iJ
            }
          }));
          WJ.push(PJ)
        } catch {
          const eJ = PW(JJ, xJ, {
            set(JJ) {
              cJ(this.canvas, {
                type: ZJ,
                property: xJ,
                args: [JJ],
                setter: !0
              })
            }
          });
          WJ.push(eJ)
        }
      return WJ
    }
    const wP = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      LP = "undefined" !== typeof self && self.Blob && new Blob([wP], {
        type: "text/javascript;charset=utf-8"
      });

    function AP(JJ) {
      let ZJ;
      try {
        if (ZJ = LP && (self.URL || self.webkitURL).createObjectURL(LP), !ZJ) throw "";
        const cJ = new Worker(ZJ, {
          name: null == JJ ? void 0 : JJ.name
        });
        return cJ.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(ZJ)
        })), cJ
      } catch (cJ) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(wP), {
          name: null == JJ ? void 0 : JJ.name
        })
      } finally {
        ZJ && (self.URL || self.webkitURL).revokeObjectURL(ZJ)
      }
    }
    class bP {
      constructor(JJ) {
        nJ(this, "pendingCanvasMutations", new Map), nJ(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), nJ(this, "mirror"), nJ(this, "mutationCb"), nJ(this, "resetObservers"), nJ(this, "frozen", !1), nJ(this, "locked", !1), nJ(this, "processMutation", ((JJ, ZJ) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(JJ) || this.pendingCanvasMutations.set(JJ, []), this.pendingCanvasMutations.get(JJ).push(ZJ)
        }));
        const {
          sampling: ZJ = "all",
          win: cJ,
          blockClass: eJ,
          blockSelector: sJ,
          recordCanvas: WJ,
          dataURLOptions: PJ
        } = JJ;
        this.mutationCb = JJ.mutationCb, this.mirror = JJ.mirror, WJ && "all" === ZJ && this.initCanvasMutationObserver(cJ, eJ, sJ), WJ && "number" === typeof ZJ && this.initCanvasFPSObserver(ZJ, cJ, eJ, sJ, {
          dataURLOptions: PJ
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
      initCanvasFPSObserver(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = jP(ZJ, cJ, eJ, !0),
          WJ = new Map,
          PJ = new AP;
        PJ.onmessage = JJ => {
          const {
            id: ZJ
          } = JJ.data;
          if (WJ.set(ZJ, !1), !("base64" in JJ.data)) return;
          const {
            base64: cJ,
            type: eJ,
            width: sJ,
            height: nJ
          } = JJ.data;
          this.mutationCb({
            id: ZJ,
            type: YW["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, sJ, nJ]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: cJ
                  }],
                  type: eJ
                }]
              }, 0, 0]
            }]
          })
        };
        const xJ = 1e3 / JJ;
        let FJ, iJ = 0;
        const hJ = JJ => {
          iJ && JJ - iJ < xJ || (iJ = JJ, (() => {
            const JJ = [];
            return ZJ.document.querySelectorAll("canvas").forEach((ZJ => {
              SW(ZJ, cJ, eJ, !0) || JJ.push(ZJ)
            })), JJ
          })().forEach((async JJ => {
            var ZJ;
            const cJ = this.mirror.getId(JJ);
            if (WJ.get(cJ)) return;
            if (0 === JJ.width || 0 === JJ.height) return;
            if (WJ.set(cJ, !0), ["webgl", "webgl2"].includes(JJ.__context)) {
              const cJ = JJ.getContext(JJ.__context);
              !1 === (null == (ZJ = null == cJ ? void 0 : cJ.getContextAttributes()) ? void 0 : ZJ.preserveDrawingBuffer) && cJ.clear(cJ.COLOR_BUFFER_BIT)
            }
            const eJ = await createImageBitmap(JJ);
            PJ.postMessage({
              id: cJ,
              bitmap: eJ,
              width: JJ.width,
              height: JJ.height,
              dataURLOptions: sJ.dataURLOptions
            }, [eJ])
          }))), FJ = requestAnimationFrame(hJ)
        };
        FJ = requestAnimationFrame(hJ), this.resetObservers = () => {
          nJ(), cancelAnimationFrame(FJ)
        }
      }
      initCanvasMutationObserver(JJ, ZJ, cJ) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const eJ = jP(JJ, ZJ, cJ, !1),
          sJ = function(JJ, ZJ, cJ, eJ) {
            const sJ = [],
              nJ = Object.getOwnPropertyNames(ZJ.CanvasRenderingContext2D.prototype);
            for (const WJ of nJ) try {
              if ("function" !== typeof ZJ.CanvasRenderingContext2D.prototype[WJ]) continue;
              const nJ = ZW(ZJ.CanvasRenderingContext2D.prototype, WJ, (function(sJ) {
                return function() {
                  for (var nJ = arguments.length, PJ = new Array(nJ), xJ = 0; xJ < nJ; xJ++) PJ[xJ] = arguments[xJ];
                  return SW(this.canvas, cJ, eJ, !0) || setTimeout((() => {
                    const cJ = pP(PJ, ZJ, this);
                    JJ(this.canvas, {
                      type: YW["2D"],
                      property: WJ,
                      args: cJ
                    })
                  }), 0), sJ.apply(this, PJ)
                }
              }));
              sJ.push(nJ)
            } catch {
              const cJ = PW(ZJ.CanvasRenderingContext2D.prototype, WJ, {
                set(ZJ) {
                  JJ(this.canvas, {
                    type: YW["2D"],
                    property: WJ,
                    args: [ZJ],
                    setter: !0
                  })
                }
              });
              sJ.push(cJ)
            }
            return () => {
              sJ.forEach((JJ => JJ()))
            }
          }(this.processMutation.bind(this), JJ, ZJ, cJ),
          nJ = function(JJ, ZJ, cJ, eJ) {
            const sJ = [];
            return "undefined" !== typeof ZJ.WebGLRenderingContext && sJ.push(...IP(ZJ.WebGLRenderingContext.prototype, YW.WebGL, JJ, cJ, eJ, ZJ)), "undefined" !== typeof ZJ.WebGL2RenderingContext && sJ.push(...IP(ZJ.WebGL2RenderingContext.prototype, YW.WebGL2, JJ, cJ, eJ, ZJ)), () => {
              sJ.forEach((JJ => JJ()))
            }
          }(this.processMutation.bind(this), JJ, ZJ, cJ);
        this.resetObservers = () => {
          eJ(), sJ(), nJ()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const JJ = ZJ => {
          this.rafStamps.latestId = ZJ, requestAnimationFrame(JJ)
        };
        requestAnimationFrame(JJ)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((JJ, ZJ) => {
          const cJ = this.mirror.getId(ZJ);
          this.flushPendingCanvasMutationFor(ZJ, cJ)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(JJ, ZJ) {
        if (this.frozen || this.locked) return;
        const cJ = this.pendingCanvasMutations.get(JJ);
        if (!cJ || -1 === ZJ) return;
        const eJ = cJ.map((JJ => {
            const {
              type: ZJ,
              ...cJ
            } = JJ;
            return cJ
          })),
          {
            type: sJ
          } = cJ[0];
        this.mutationCb({
          id: ZJ,
          type: sJ,
          commands: eJ
        }), this.pendingCanvasMutations.delete(JJ)
      }
    }
    class EP {
      constructor(JJ) {
        nJ(this, "trackedLinkElements", new WeakSet), nJ(this, "mutationCb"), nJ(this, "adoptedStyleSheetCb"), nJ(this, "styleMirror", new aW), this.mutationCb = JJ.mutationCb, this.adoptedStyleSheetCb = JJ.adoptedStyleSheetCb
      }
      attachLinkElement(JJ, ZJ) {
        "_cssText" in ZJ.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: ZJ.id,
            attributes: ZJ.attributes
          }]
        }), this.trackLinkElement(JJ)
      }
      trackLinkElement(JJ) {
        this.trackedLinkElements.has(JJ) || (this.trackedLinkElements.add(JJ), this.trackStylesheetInLinkElement(JJ))
      }
      adoptStyleSheets(JJ, ZJ) {
        if (0 === JJ.length) return;
        const cJ = {
            id: ZJ,
            styleIds: []
          },
          eJ = [];
        for (const sJ of JJ) {
          let JJ;
          this.styleMirror.has(sJ) ? JJ = this.styleMirror.getId(sJ) : (JJ = this.styleMirror.add(sJ), eJ.push({
            styleId: JJ,
            rules: Array.from(sJ.rules || CSSRule, ((JJ, ZJ) => ({
              rule: bJ(JJ, sJ.href),
              index: ZJ
            })))
          })), cJ.styleIds.push(JJ)
        }
        eJ.length > 0 && (cJ.styles = eJ), this.adoptedStyleSheetCb(cJ)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(JJ) {}
    }
    class HP {
      constructor() {
        nJ(this, "nodeMap", new WeakMap), nJ(this, "active", !1)
      }
      inOtherBuffer(JJ, ZJ) {
        const cJ = this.nodeMap.get(JJ);
        return cJ && Array.from(cJ).some((JJ => JJ !== ZJ))
      }
      add(JJ, ZJ) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(JJ, (this.nodeMap.get(JJ) || new Set).add(ZJ))
      }
      destroy() {}
    }
    let aP, vP, zP, QP = !1;
    try {
      if (2 !== Array.from([1], (JJ => 2 * JJ))[0]) {
        const JJ = document.createElement("iframe");
        document.body.appendChild(JJ), Array.from = (null == (eJ = JJ.contentWindow) ? void 0 : eJ.Array.from) || Array.from, document.body.removeChild(JJ)
      }
    } catch (gx) {
      console.debug("Unable to override Array.from", gx)
    }
    const VP = HJ();

    function GP() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: ZJ,
        checkoutEveryNms: cJ,
        checkoutEveryNth: eJ,
        blockClass: sJ = "rr-block",
        blockSelector: nJ = null,
        ignoreClass: WJ = "rr-ignore",
        ignoreSelector: PJ = null,
        maskTextClass: xJ = "rr-mask",
        maskTextSelector: FJ = null,
        inlineStylesheet: iJ = !0,
        maskAllInputs: hJ,
        maskInputOptions: SJ,
        slimDOMOptions: RJ,
        maskInputFn: CJ,
        maskTextFn: tJ,
        hooks: gJ,
        packFn: pJ,
        sampling: qJ = {},
        dataURLOptions: jJ = {},
        mousemoveWait: IJ,
        recordDOM: wJ = !0,
        recordCanvas: LJ = !1,
        recordCrossOriginIframes: AJ = !1,
        recordAfter: bJ = ("DOMContentLoaded" === JJ.recordAfter ? JJ.recordAfter : "load"),
        userTriggeredOnInput: HJ = !1,
        collectFonts: aJ = !1,
        inlineImages: vJ = !1,
        plugins: zJ,
        keepIframeSrcFn: QJ = () => !1,
        ignoreCSSAttributes: VJ = new Set([]),
        errorHandler: GJ
      } = JJ;
      rW = GJ;
      const kJ = !AJ || window.parent === window;
      let dJ = !1;
      if (!kJ) try {
        window.parent.document && (dJ = !1)
      } catch (fJ) {
        dJ = !0
      }
      if (kJ && !ZJ) throw new Error("emit function is required");
      if (!kJ && !dJ) return () => {};
      void 0 !== IJ && void 0 === qJ.mousemove && (qJ.mousemove = IJ), VP.reset();
      const MJ = !0 === hJ ? {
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
        } : void 0 !== SJ ? SJ : {
          password: !0
        },
        YJ = PZ(RJ);
      let uJ;
      pW();
      let OJ = 0;
      const KJ = JJ => {
        for (const ZJ of zJ || []) ZJ.eventProcessor && (JJ = ZJ.eventProcessor(JJ));
        return pJ && !dJ && (JJ = pJ(JJ)), JJ
      };
      aP = (JJ, sJ) => {
        var nJ;
        const WJ = JJ;
        if (WJ.timestamp = JW(), !(null == (nJ = fW[0]) ? void 0 : nJ.isFrozen()) || WJ.type === GW.FullSnapshot || WJ.type === GW.IncrementalSnapshot && WJ.data.source === kW.Mutation || fW.forEach((JJ => JJ.unfreeze())), kJ) null == ZJ || ZJ(KJ(WJ), sJ);
        else if (dJ) {
          const JJ = {
            type: "rrweb",
            event: KJ(WJ),
            origin: window.location.origin,
            isCheckout: sJ
          };
          window.parent.postMessage(JJ, "*")
        }
        if (WJ.type === GW.FullSnapshot) uJ = WJ, OJ = 0;
        else if (WJ.type === GW.IncrementalSnapshot) {
          if (WJ.data.source === kW.Mutation && WJ.data.isAttachIframe) return;
          OJ++;
          const JJ = eJ && OJ >= eJ,
            ZJ = cJ && WJ.timestamp - uJ.timestamp > cJ;
          (JJ || ZJ) && vP(!0)
        }
      };
      const lJ = JJ => {
          aP({
            type: GW.IncrementalSnapshot,
            data: {
              source: kW.Mutation,
              ...JJ
            }
          })
        },
        NJ = JJ => aP({
          type: GW.IncrementalSnapshot,
          data: {
            source: kW.Scroll,
            ...JJ
          }
        }),
        yJ = JJ => aP({
          type: GW.IncrementalSnapshot,
          data: {
            source: kW.CanvasMutation,
            ...JJ
          }
        }),
        DJ = new EP({
          mutationCb: lJ,
          adoptedStyleSheetCb: JJ => aP({
            type: GW.IncrementalSnapshot,
            data: {
              source: kW.AdoptedStyleSheet,
              ...JJ
            }
          })
        }),
        BJ = new FP({
          mirror: VP,
          mutationCb: lJ,
          stylesheetManager: DJ,
          recordCrossOriginIframes: AJ,
          wrappedEmit: aP
        });
      for (const EJ of zJ || []) EJ.getMirror && EJ.getMirror({
        nodeMirror: VP,
        crossOriginIframeMirror: BJ.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: BJ.crossOriginIframeStyleMirror
      });
      const rJ = new HP;
      zP = new bP({
        recordCanvas: LJ,
        mutationCb: yJ,
        win: window,
        blockClass: sJ,
        blockSelector: nJ,
        mirror: VP,
        sampling: qJ.canvas,
        dataURLOptions: jJ
      });
      const mJ = new iP({
        mutationCb: lJ,
        scrollCb: NJ,
        bypassOptions: {
          blockClass: sJ,
          blockSelector: nJ,
          maskTextClass: xJ,
          maskTextSelector: FJ,
          inlineStylesheet: iJ,
          maskInputOptions: MJ,
          dataURLOptions: jJ,
          maskTextFn: tJ,
          maskInputFn: CJ,
          recordCanvas: LJ,
          inlineImages: vJ,
          sampling: qJ,
          slimDOMOptions: YJ,
          iframeManager: BJ,
          stylesheetManager: DJ,
          canvasManager: zP,
          keepIframeSrcFn: QJ,
          processedNodeManager: rJ
        },
        mirror: VP
      });
      vP = function() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!wJ) return;
        aP({
          type: GW.Meta,
          data: {
            href: window.location.href,
            width: iW(),
            height: FW()
          }
        }, JJ), DJ.reset(), mJ.init(), fW.forEach((JJ => JJ.lock()));
        const ZJ = function(JJ, ZJ) {
          const {
            mirror: cJ = new EJ,
            blockClass: eJ = "rr-block",
            blockSelector: sJ = null,
            maskTextClass: nJ = "rr-mask",
            maskTextSelector: WJ = null,
            inlineStylesheet: PJ = !0,
            inlineImages: xJ = !1,
            recordCanvas: FJ = !1,
            maskAllInputs: iJ = !1,
            maskTextFn: hJ,
            maskInputFn: SJ,
            slimDOM: RJ = !1,
            dataURLOptions: CJ,
            preserveWhiteSpace: tJ,
            onSerialize: gJ,
            onIframeLoad: pJ,
            iframeLoadTimeout: qJ,
            onStylesheetLoad: jJ,
            stylesheetLoadTimeout: IJ,
            keepIframeSrcFn: wJ = () => !1
          } = ZJ;
          return xZ(JJ, {
            doc: JJ,
            mirror: cJ,
            blockClass: eJ,
            blockSelector: sJ,
            maskTextClass: nJ,
            maskTextSelector: WJ,
            skipChild: !1,
            inlineStylesheet: PJ,
            maskInputOptions: !0 === iJ ? {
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
            } : !1 === iJ ? {
              password: !0
            } : iJ,
            maskTextFn: hJ,
            maskInputFn: SJ,
            slimDOMOptions: PZ(RJ),
            dataURLOptions: CJ,
            inlineImages: xJ,
            recordCanvas: FJ,
            preserveWhiteSpace: tJ,
            onSerialize: gJ,
            onIframeLoad: pJ,
            iframeLoadTimeout: qJ,
            onStylesheetLoad: jJ,
            stylesheetLoadTimeout: IJ,
            keepIframeSrcFn: wJ,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: VP,
          blockClass: sJ,
          blockSelector: nJ,
          maskTextClass: xJ,
          maskTextSelector: FJ,
          inlineStylesheet: iJ,
          maskAllInputs: MJ,
          maskTextFn: tJ,
          maskInputFn: CJ,
          slimDOM: YJ,
          dataURLOptions: jJ,
          recordCanvas: LJ,
          inlineImages: vJ,
          onSerialize: JJ => {
            IW(JJ, VP) && BJ.addIframe(JJ), wW(JJ, VP) && DJ.trackLinkElement(JJ), AW(JJ) && mJ.addShadowRoot(cW.shadowRoot(JJ), document)
          },
          onIframeLoad: (JJ, ZJ) => {
            BJ.attachIframe(JJ, ZJ), mJ.observeAttachShadow(JJ)
          },
          onStylesheetLoad: (JJ, ZJ) => {
            DJ.attachLinkElement(JJ, ZJ)
          },
          keepIframeSrcFn: QJ
        });
        if (!ZJ) return console.warn("Failed to snapshot the document");
        aP({
          type: GW.FullSnapshot,
          data: {
            node: ZJ,
            initialOffset: xW(window)
          }
        }, JJ), fW.forEach((JJ => JJ.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && DJ.adoptStyleSheets(document.adoptedStyleSheets, VP.getId(document))
      };
      try {
        const JJ = [],
          ZJ = JJ => {
            var ZJ;
            return mW(nP)({
              mutationCb: lJ,
              mousemoveCb: (JJ, ZJ) => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: ZJ,
                  positions: JJ
                }
              }),
              mouseInteractionCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.MouseInteraction,
                  ...JJ
                }
              }),
              scrollCb: NJ,
              viewportResizeCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.ViewportResize,
                  ...JJ
                }
              }),
              inputCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.Input,
                  ...JJ
                }
              }),
              mediaInteractionCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.MediaInteraction,
                  ...JJ
                }
              }),
              styleSheetRuleCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.StyleSheetRule,
                  ...JJ
                }
              }),
              styleDeclarationCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.StyleDeclaration,
                  ...JJ
                }
              }),
              canvasMutationCb: yJ,
              fontCb: JJ => aP({
                type: GW.IncrementalSnapshot,
                data: {
                  source: kW.Font,
                  ...JJ
                }
              }),
              selectionCb: JJ => {
                aP({
                  type: GW.IncrementalSnapshot,
                  data: {
                    source: kW.Selection,
                    ...JJ
                  }
                })
              },
              customElementCb: JJ => {
                aP({
                  type: GW.IncrementalSnapshot,
                  data: {
                    source: kW.CustomElement,
                    ...JJ
                  }
                })
              },
              blockClass: sJ,
              ignoreClass: WJ,
              ignoreSelector: PJ,
              maskTextClass: xJ,
              maskTextSelector: FJ,
              maskInputOptions: MJ,
              inlineStylesheet: iJ,
              sampling: qJ,
              recordDOM: wJ,
              recordCanvas: LJ,
              inlineImages: vJ,
              userTriggeredOnInput: HJ,
              collectFonts: aJ,
              doc: JJ,
              maskInputFn: CJ,
              maskTextFn: tJ,
              keepIframeSrcFn: QJ,
              blockSelector: nJ,
              slimDOMOptions: YJ,
              dataURLOptions: jJ,
              mirror: VP,
              iframeManager: BJ,
              stylesheetManager: DJ,
              shadowDomManager: mJ,
              processedNodeManager: rJ,
              canvasManager: zP,
              ignoreCSSAttributes: VJ,
              plugins: (null == (ZJ = null == zJ ? void 0 : zJ.filter((JJ => JJ.observer))) ? void 0 : ZJ.map((JJ => ({
                observer: JJ.observer,
                options: JJ.options,
                callback: ZJ => aP({
                  type: GW.Plugin,
                  data: {
                    plugin: JJ.name,
                    payload: ZJ
                  }
                })
              })))) || []
            }, gJ)
          };
        BJ.addLoadListener((cJ => {
          try {
            JJ.push(ZJ(cJ.contentDocument))
          } catch (eJ) {
            console.warn(eJ)
          }
        }));
        const cJ = () => {
          vP(), JJ.push(ZJ(document)), QP = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? cJ() : (JJ.push(eW("DOMContentLoaded", (() => {
          aP({
            type: GW.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === bJ && cJ()
        }))), JJ.push(eW("load", (() => {
          aP({
            type: GW.Load,
            data: {}
          }), "load" === bJ && cJ()
        }), window))), () => {
          JJ.forEach((JJ => {
            try {
              JJ()
            } catch (ZJ) {
              String(ZJ).toLowerCase().includes("cross-origin") || console.warn(ZJ)
            }
          })), rJ.destroy(), QP = !1, rW = void 0
        }
      } catch (XJ) {
        console.warn(XJ)
      }
    }

    function kP() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in ZJ.documentElement.style && !0 !== JJ.__forceSmoothScrollPolyfill__) return;
      const cJ = JJ.HTMLElement || JJ.Element,
        eJ = {
          scroll: JJ.scroll || JJ.scrollTo,
          scrollBy: JJ.scrollBy,
          elementScroll: cJ.prototype.scroll || PJ,
          scrollIntoView: cJ.prototype.scrollIntoView
        },
        sJ = JJ.performance && JJ.performance.now ? JJ.performance.now.bind(JJ.performance) : Date.now;
      const nJ = (WJ = JJ.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(WJ) ? 1 : 0);
      var WJ;

      function PJ(JJ, ZJ) {
        this.scrollLeft = JJ, this.scrollTop = ZJ
      }

      function xJ(JJ) {
        if (null === JJ || "object" !== typeof JJ || void 0 === JJ.behavior || "auto" === JJ.behavior || "instant" === JJ.behavior) return !0;
        if ("object" === typeof JJ && "smooth" === JJ.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + JJ.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function FJ(JJ, ZJ) {
        return "Y" === ZJ ? JJ.clientHeight + nJ < JJ.scrollHeight : "X" === ZJ ? JJ.clientWidth + nJ < JJ.scrollWidth : void 0
      }

      function iJ(ZJ, cJ) {
        const eJ = JJ.getComputedStyle(ZJ, null)["overflow" + cJ];
        return "auto" === eJ || "scroll" === eJ
      }

      function hJ(JJ) {
        const ZJ = FJ(JJ, "Y") && iJ(JJ, "Y"),
          cJ = FJ(JJ, "X") && iJ(JJ, "X");
        return ZJ || cJ
      }

      function SJ(ZJ) {
        let cJ, eJ, nJ, WJ = (sJ() - ZJ.startTime) / 468;
        var PJ;
        WJ = WJ > 1 ? 1 : WJ, PJ = WJ, cJ = .5 * (1 - Math.cos(Math.PI * PJ)), eJ = ZJ.startX + (ZJ.x - ZJ.startX) * cJ, nJ = ZJ.startY + (ZJ.y - ZJ.startY) * cJ, ZJ.method.call(ZJ.scrollable, eJ, nJ), eJ === ZJ.x && nJ === ZJ.y || JJ.requestAnimationFrame(SJ.bind(JJ, ZJ))
      }

      function RJ(cJ, nJ, WJ) {
        let xJ, FJ, iJ, hJ;
        const RJ = sJ();
        cJ === ZJ.body ? (xJ = JJ, FJ = JJ.scrollX || JJ.pageXOffset, iJ = JJ.scrollY || JJ.pageYOffset, hJ = eJ.scroll) : (xJ = cJ, FJ = cJ.scrollLeft, iJ = cJ.scrollTop, hJ = PJ), SJ({
          scrollable: xJ,
          method: hJ,
          startTime: RJ,
          startX: FJ,
          startY: iJ,
          x: nJ,
          y: WJ
        })
      }
      JJ.scroll = JJ.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== xJ(arguments[0]) ? RJ.call(JJ, ZJ.body, void 0 !== arguments[0].left ? ~~arguments[0].left : JJ.scrollX || JJ.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : JJ.scrollY || JJ.pageYOffset) : eJ.scroll.call(JJ, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : JJ.scrollX || JJ.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : JJ.scrollY || JJ.pageYOffset))
      }, JJ.scrollBy = function() {
        void 0 !== arguments[0] && (xJ(arguments[0]) ? eJ.scrollBy.call(JJ, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : RJ.call(JJ, ZJ.body, ~~arguments[0].left + (JJ.scrollX || JJ.pageXOffset), ~~arguments[0].top + (JJ.scrollY || JJ.pageYOffset)))
      }, cJ.prototype.scroll = cJ.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === xJ(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void eJ.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const JJ = arguments[0].left,
          ZJ = arguments[0].top;
        RJ.call(this, this, "undefined" === typeof JJ ? this.scrollLeft : ~~JJ, "undefined" === typeof ZJ ? this.scrollTop : ~~ZJ)
      }, cJ.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== xJ(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : eJ.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, cJ.prototype.scrollIntoView = function() {
        if (!0 === xJ(arguments[0])) return void eJ.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const cJ = function(JJ) {
            for (; JJ !== ZJ.body && !1 === hJ(JJ);) JJ = JJ.parentNode || JJ.host;
            return JJ
          }(this),
          sJ = cJ.getBoundingClientRect(),
          nJ = this.getBoundingClientRect();
        cJ !== ZJ.body ? (RJ.call(this, cJ, cJ.scrollLeft + nJ.left - sJ.left, cJ.scrollTop + nJ.top - sJ.top), "fixed" !== JJ.getComputedStyle(cJ).position && JJ.scrollBy({
          left: sJ.left,
          top: sJ.top,
          behavior: "smooth"
        })) : JJ.scrollBy({
          left: nJ.left,
          top: nJ.top,
          behavior: "smooth"
        })
      }
    }
    GP.addCustomEvent = (JJ, ZJ) => {
      if (!QP) throw new Error("please add custom event after start recording");
      aP({
        type: GW.Custom,
        data: {
          tag: JJ,
          payload: ZJ
        }
      })
    }, GP.freezePage = () => {
      fW.forEach((JJ => JJ.freeze()))
    }, GP.takeFullSnapshot = JJ => {
      if (!QP) throw new Error("please take full snapshot after start recording");
      vP(JJ)
    }, GP.mirror = VP;
    class dP {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          ZJ = arguments.length > 1 ? arguments[1] : void 0;
        nJ(this, "timeOffset", 0), nJ(this, "speed"), nJ(this, "actions"), nJ(this, "raf", null), nJ(this, "lastTimestamp"), this.actions = JJ, this.speed = ZJ.speed
      }
      addAction(JJ) {
        const ZJ = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= JJ.delay) this.actions.push(JJ);
        else {
          const ZJ = this.findActionIndex(JJ);
          this.actions.splice(ZJ, 0, JJ)
        }
        ZJ && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const JJ = performance.now();
        for (this.timeOffset += (JJ - this.lastTimestamp) * this.speed, this.lastTimestamp = JJ; this.actions.length;) {
          const JJ = this.actions[0];
          if (!(this.timeOffset >= JJ.delay)) break;
          this.actions.shift(), JJ.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(JJ) {
        this.speed = JJ
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(JJ) {
        let ZJ = 0,
          cJ = this.actions.length - 1;
        for (; ZJ <= cJ;) {
          const eJ = Math.floor((ZJ + cJ) / 2);
          if (this.actions[eJ].delay < JJ.delay) ZJ = eJ + 1;
          else {
            if (!(this.actions[eJ].delay > JJ.delay)) return eJ + 1;
            cJ = eJ - 1
          }
        }
        return ZJ
      }
    }

    function MP(JJ, ZJ) {
      if (JJ.type === GW.IncrementalSnapshot && JJ.data.source === kW.MouseMove && JJ.data.positions && JJ.data.positions.length) {
        const cJ = JJ.data.positions[0].timeOffset,
          eJ = JJ.timestamp + cJ;
        return JJ.delay = eJ - ZJ, eJ - ZJ
      }
      return JJ.delay = JJ.timestamp - ZJ, JJ.delay
    }

    function YP(JJ, ZJ) {
      var cJ = "function" == typeof Symbol && JJ[Symbol.iterator];
      if (!cJ) return JJ;
      var eJ, sJ, nJ = cJ.call(JJ),
        WJ = [];
      try {
        for (;
          (void 0 === ZJ || ZJ-- > 0) && !(eJ = nJ.next()).done;) WJ.push(eJ.value)
      } catch (PJ) {
        sJ = {
          error: PJ
        }
      } finally {
        try {
          eJ && !eJ.done && (cJ = nJ.return) && cJ.call(nJ)
        } finally {
          if (sJ) throw sJ.error
        }
      }
      return WJ
    }
    var uP, OP;
    (OP = uP || (uP = {}))[OP.NotStarted = 0] = "NotStarted", OP[OP.Running = 1] = "Running", OP[OP.Stopped = 2] = "Stopped";
    var KP = {
      type: "xstate.init"
    };

    function lP(JJ) {
      return void 0 === JJ ? [] : [].concat(JJ)
    }

    function NP(JJ) {
      return {
        type: "xstate.assign",
        assignment: JJ
      }
    }

    function yP(JJ, ZJ) {
      return "string" == typeof(JJ = "string" == typeof JJ && ZJ && ZJ[JJ] ? ZJ[JJ] : JJ) ? {
        type: JJ
      } : "function" == typeof JJ ? {
        type: JJ.name,
        exec: JJ
      } : JJ
    }

    function DP(JJ) {
      return function(ZJ) {
        return JJ === ZJ
      }
    }

    function BP(JJ) {
      return "string" == typeof JJ ? {
        type: JJ
      } : JJ
    }

    function rP(JJ, ZJ) {
      return {
        value: JJ,
        context: ZJ,
        actions: [],
        changed: !1,
        matches: DP(JJ)
      }
    }

    function mP(JJ, ZJ, cJ) {
      var eJ = ZJ,
        sJ = !1;
      return [JJ.filter((function(JJ) {
        if ("xstate.assign" === JJ.type) {
          sJ = !0;
          var ZJ = Object.assign({}, eJ);
          return "function" == typeof JJ.assignment ? ZJ = JJ.assignment(eJ, cJ) : Object.keys(JJ.assignment).forEach((function(sJ) {
            ZJ[sJ] = "function" == typeof JJ.assignment[sJ] ? JJ.assignment[sJ](eJ, cJ) : JJ.assignment[sJ]
          })), eJ = ZJ, !1
        }
        return !0
      })), eJ, sJ]
    }

    function fP(JJ, ZJ) {
      void 0 === ZJ && (ZJ = {});
      var cJ = YP(mP(lP(JJ.states[JJ.initial].entry).map((function(JJ) {
          return yP(JJ, ZJ.actions)
        })), JJ.context, KP), 2),
        eJ = cJ[0],
        sJ = cJ[1],
        nJ = {
          config: JJ,
          _options: ZJ,
          initialState: {
            value: JJ.initial,
            actions: eJ,
            context: sJ,
            matches: DP(JJ.initial)
          },
          transition: function(ZJ, cJ) {
            var eJ, sJ, WJ = "string" == typeof ZJ ? {
                value: ZJ,
                context: JJ.context
              } : ZJ,
              PJ = WJ.value,
              xJ = WJ.context,
              FJ = BP(cJ),
              iJ = JJ.states[PJ];
            if (iJ.on) {
              var hJ = lP(iJ.on[FJ.type]);
              try {
                for (var SJ = function(JJ) {
                    var ZJ = "function" == typeof Symbol && Symbol.iterator,
                      cJ = ZJ && JJ[ZJ],
                      eJ = 0;
                    if (cJ) return cJ.call(JJ);
                    if (JJ && "number" == typeof JJ.length) return {
                      next: function() {
                        return JJ && eJ >= JJ.length && (JJ = void 0), {
                          value: JJ && JJ[eJ++],
                          done: !JJ
                        }
                      }
                    };
                    throw new TypeError(ZJ ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(hJ), RJ = SJ.next(); !RJ.done; RJ = SJ.next()) {
                  var CJ = RJ.value;
                  if (void 0 === CJ) return rP(PJ, xJ);
                  var tJ = "string" == typeof CJ ? {
                      target: CJ
                    } : CJ,
                    gJ = tJ.target,
                    pJ = tJ.actions,
                    qJ = void 0 === pJ ? [] : pJ,
                    jJ = tJ.cond,
                    IJ = void 0 === jJ ? function() {
                      return !0
                    } : jJ,
                    wJ = void 0 === gJ,
                    LJ = null != gJ ? gJ : PJ,
                    AJ = JJ.states[LJ];
                  if (IJ(xJ, FJ)) {
                    var bJ = YP(mP((wJ ? lP(qJ) : [].concat(iJ.exit, qJ, AJ.entry).filter((function(JJ) {
                        return JJ
                      }))).map((function(JJ) {
                        return yP(JJ, nJ._options.actions)
                      })), xJ, FJ), 3),
                      EJ = bJ[0],
                      HJ = bJ[1],
                      aJ = bJ[2],
                      vJ = null != gJ ? gJ : PJ;
                    return {
                      value: vJ,
                      context: HJ,
                      actions: EJ,
                      changed: gJ !== PJ || EJ.length > 0 || aJ,
                      matches: DP(vJ)
                    }
                  }
                }
              } catch (OP) {
                eJ = {
                  error: OP
                }
              } finally {
                try {
                  RJ && !RJ.done && (sJ = SJ.return) && sJ.call(SJ)
                } finally {
                  if (eJ) throw eJ.error
                }
              }
            }
            return rP(PJ, xJ)
          }
        };
      return nJ
    }
    var XP = function(JJ, ZJ) {
      return JJ.actions.forEach((function(cJ) {
        var eJ = cJ.exec;
        return eJ && eJ(JJ.context, ZJ)
      }))
    };

    function UP(JJ) {
      var ZJ = JJ.initialState,
        cJ = uP.NotStarted,
        eJ = new Set,
        sJ = {
          _machine: JJ,
          send: function(sJ) {
            cJ === uP.Running && (ZJ = JJ.transition(ZJ, sJ), XP(ZJ, BP(sJ)), eJ.forEach((function(JJ) {
              return JJ(ZJ)
            })))
          },
          subscribe: function(JJ) {
            return eJ.add(JJ), JJ(ZJ), {
              unsubscribe: function() {
                return eJ.delete(JJ)
              }
            }
          },
          start: function(eJ) {
            if (eJ) {
              var nJ = "object" == typeof eJ ? eJ : {
                context: JJ.config.context,
                value: eJ
              };
              ZJ = {
                value: nJ.value,
                actions: [],
                context: nJ.context,
                matches: DP(nJ.value)
              }
            }
            return cJ = uP.Running, XP(ZJ, KP), sJ
          },
          stop: function() {
            return cJ = uP.Stopped, eJ.clear(), sJ
          },
          get state() {
            return ZJ
          },
          get status() {
            return cJ
          }
        };
      return sJ
    }

    function TP(JJ, ZJ) {
      let {
        getCastFn: cJ,
        applyEventsSynchronously: eJ,
        emitter: sJ
      } = ZJ;
      return UP(fP({
        id: "player",
        context: JJ,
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
          castEvent: NP({
            lastPlayedEvent: (JJ, ZJ) => "CAST_EVENT" === ZJ.type ? ZJ.payload.event : JJ.lastPlayedEvent
          }),
          recordTimeOffset: NP(((JJ, ZJ) => {
            let cJ = JJ.timeOffset;
            return "payload" in ZJ && "timeOffset" in ZJ.payload && (cJ = ZJ.payload.timeOffset), {
              ...JJ,
              timeOffset: cJ,
              baselineTime: JJ.events[0].timestamp + cJ
            }
          })),
          play(JJ) {
            var ZJ;
            const {
              timer: nJ,
              events: WJ,
              baselineTime: PJ,
              lastPlayedEvent: xJ
            } = JJ;
            nJ.clear();
            for (const cJ of WJ) MP(cJ, PJ);
            const FJ = function(JJ, ZJ) {
              for (let cJ = JJ.length - 1; cJ >= 0; cJ--) {
                const eJ = JJ[cJ];
                if (eJ.type === GW.Meta && eJ.timestamp <= ZJ) return JJ.slice(cJ)
              }
              return JJ
            }(WJ, PJ);
            let iJ = null == xJ ? void 0 : xJ.timestamp;
            (null == xJ ? void 0 : xJ.type) === GW.IncrementalSnapshot && xJ.data.source === kW.MouseMove && (iJ = xJ.timestamp + (null == (ZJ = xJ.data.positions[0]) ? void 0 : ZJ.timeOffset)), PJ < (iJ || 0) && sJ.emit(OW.PlayBack);
            const hJ = new Array;
            for (const eJ of FJ)
              if (!(iJ && iJ < PJ && (eJ.timestamp <= iJ || eJ === xJ)))
                if (eJ.timestamp < PJ) hJ.push(eJ);
                else {
                  const JJ = cJ(eJ, !1);
                  nJ.addAction({
                    doAction: () => {
                      JJ()
                    },
                    delay: eJ.delay
                  })
                } eJ(hJ), sJ.emit(OW.Flush), nJ.start()
          },
          pause(JJ) {
            JJ.timer.clear()
          },
          resetLastPlayedEvent: NP((JJ => ({
            ...JJ,
            lastPlayedEvent: null
          }))),
          startLive: NP({
            baselineTime: (JJ, ZJ) => (JJ.timer.start(), "TO_LIVE" === ZJ.type && ZJ.payload.baselineTime ? ZJ.payload.baselineTime : Date.now())
          }),
          addEvent: NP(((JJ, ZJ) => {
            const {
              baselineTime: eJ,
              timer: sJ,
              events: nJ
            } = JJ;
            if ("ADD_EVENT" === ZJ.type) {
              const {
                event: JJ
              } = ZJ.payload;
              MP(JJ, eJ);
              let WJ = nJ.length - 1;
              if (!nJ[WJ] || nJ[WJ].timestamp <= JJ.timestamp) nJ.push(JJ);
              else {
                let ZJ = -1,
                  cJ = 0;
                for (; cJ <= WJ;) {
                  const ZJ = Math.floor((cJ + WJ) / 2);
                  nJ[ZJ].timestamp <= JJ.timestamp ? cJ = ZJ + 1 : WJ = ZJ - 1
                } - 1 === ZJ && (ZJ = cJ), nJ.splice(ZJ, 0, JJ)
              }
              const PJ = JJ.timestamp < eJ,
                xJ = cJ(JJ, PJ);
              PJ ? xJ() : sJ.isActive() && sJ.addAction({
                doAction: () => {
                  xJ()
                },
                delay: JJ.delay
              })
            }
            return {
              ...JJ,
              events: nJ
            }
          }))
        }
      }))
    }
    const oP = new Map;

    function Jx(JJ, ZJ) {
      let cJ = oP.get(JJ);
      return cJ || (cJ = new Map, oP.set(JJ, cJ)), cJ.has(ZJ) || cJ.set(ZJ, []), cJ.get(ZJ)
    }

    function Zx(JJ, ZJ, cJ) {
      return async eJ => {
        if (eJ && "object" === typeof eJ && "rr_type" in eJ) {
          if (cJ && (cJ.isUnchanged = !1), "ImageBitmap" === eJ.rr_type && "args" in eJ) {
            const sJ = await Zx(JJ, ZJ, cJ)(eJ.args);
            return await createImageBitmap.apply(null, sJ)
          }
          if ("index" in eJ) {
            if (cJ || null === ZJ) return eJ;
            const {
              rr_type: JJ,
              index: sJ
            } = eJ;
            return Jx(ZJ, JJ)[sJ]
          }
          if ("args" in eJ) {
            const {
              rr_type: sJ,
              args: nJ
            } = eJ;
            return new(0, window[sJ])(...await Promise.all(nJ.map(Zx(JJ, ZJ, cJ))))
          }
          if ("base64" in eJ) return function(JJ) {
            var ZJ, cJ, eJ, sJ, nJ, WJ = .75 * JJ.length,
              PJ = JJ.length,
              xJ = 0;
            "=" === JJ[JJ.length - 1] && (WJ--, "=" === JJ[JJ.length - 2] && WJ--);
            var FJ = new ArrayBuffer(WJ),
              iJ = new Uint8Array(FJ);
            for (ZJ = 0; ZJ < PJ; ZJ += 4) cJ = SP[JJ.charCodeAt(ZJ)], eJ = SP[JJ.charCodeAt(ZJ + 1)], sJ = SP[JJ.charCodeAt(ZJ + 2)], nJ = SP[JJ.charCodeAt(ZJ + 3)], iJ[xJ++] = cJ << 2 | eJ >> 4, iJ[xJ++] = (15 & eJ) << 4 | sJ >> 2, iJ[xJ++] = (3 & sJ) << 6 | 63 & nJ;
            return FJ
          }(eJ.base64);
          if ("src" in eJ) {
            const ZJ = JJ.get(eJ.src);
            if (ZJ) return ZJ;
            {
              const ZJ = new Image;
              return ZJ.src = eJ.src, JJ.set(eJ.src, ZJ), ZJ
            }
          }
          if ("data" in eJ && "Blob" === eJ.rr_type) {
            const sJ = await Promise.all(eJ.data.map(Zx(JJ, ZJ, cJ)));
            return new Blob(sJ, {
              type: eJ.type
            })
          }
        } else if (Array.isArray(eJ)) {
          return await Promise.all(eJ.map(Zx(JJ, ZJ, cJ)))
        }
        return eJ
      }
    }
    const cx = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ex(JJ) {
      let {
        mutation: ZJ,
        target: cJ,
        type: eJ,
        imageMap: sJ,
        errorHandler: nJ
      } = JJ;
      try {
        const JJ = function(JJ, ZJ) {
          try {
            return ZJ === YW.WebGL ? JJ.getContext("webgl") || JJ.getContext("experimental-webgl") : JJ.getContext("webgl2")
          } catch (cJ) {
            return null
          }
        }(cJ, eJ);
        if (!JJ) return;
        if (ZJ.setter) return void(JJ[ZJ.property] = ZJ.args[0]);
        const nJ = JJ[ZJ.property],
          WJ = await Promise.all(ZJ.args.map(Zx(sJ, JJ)));
        ! function(JJ, ZJ) {
          if (!(null == ZJ ? void 0 : ZJ.constructor)) return;
          const {
            name: cJ
          } = ZJ.constructor;
          if (!cx.includes(cJ)) return;
          const eJ = Jx(JJ, cJ);
          eJ.includes(ZJ) || eJ.push(ZJ)
        }(JJ, nJ.apply(JJ, WJ))
      } catch (WJ) {
        nJ(ZJ, WJ)
      }
    }
    async function sx(JJ) {
      let {
        event: ZJ,
        mutation: cJ,
        target: eJ,
        imageMap: sJ,
        canvasEventMap: nJ,
        errorHandler: WJ
      } = JJ;
      try {
        const JJ = nJ.get(ZJ) || cJ,
          PJ = "commands" in JJ ? JJ.commands : [JJ];
        if ([YW.WebGL, YW.WebGL2].includes(cJ.type)) {
          for (let JJ = 0; JJ < PJ.length; JJ++) {
            const ZJ = PJ[JJ];
            await ex({
              mutation: ZJ,
              type: cJ.type,
              target: eJ,
              imageMap: sJ,
              errorHandler: WJ
            })
          }
          return
        }
        await async function(JJ) {
          let {
            event: ZJ,
            mutations: cJ,
            target: eJ,
            imageMap: sJ,
            errorHandler: nJ
          } = JJ;
          const WJ = eJ.getContext("2d");
          if (!WJ) return void nJ(cJ[0], new Error("Canvas context is null"));
          const PJ = cJ.map((async JJ => Promise.all(JJ.args.map(Zx(sJ, WJ)))));
          (await Promise.all(PJ)).forEach(((JJ, eJ) => {
            const PJ = cJ[eJ];
            try {
              if (PJ.setter) return void(WJ[PJ.property] = PJ.args[0]);
              const cJ = WJ[PJ.property];
              "drawImage" === PJ.property && "string" === typeof PJ.args[0] ? (sJ.get(ZJ), cJ.apply(WJ, PJ.args)) : cJ.apply(WJ, JJ)
            } catch (xJ) {
              nJ(PJ, xJ)
            }
          }))
        }({
          event: ZJ,
          mutations: PJ,
          target: eJ,
          imageMap: sJ,
          errorHandler: WJ
        })
      } catch (PJ) {
        WJ(cJ, PJ)
      }
    }
    class nx {
      constructor(JJ) {
        nJ(this, "mediaMap", new Map), nJ(this, "warn"), nJ(this, "service"), nJ(this, "speedService"), nJ(this, "emitter"), nJ(this, "getCurrentTime"), nJ(this, "metadataCallbackMap", new Map), this.warn = JJ.warn, this.service = JJ.service, this.speedService = JJ.speedService, this.emitter = JJ.emitter, this.getCurrentTime = JJ.getCurrentTime, this.emitter.on(OW.Start, this.start.bind(this)), this.emitter.on(OW.SkipStart, this.start.bind(this)), this.emitter.on(OW.Pause, this.pause.bind(this)), this.emitter.on(OW.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((ZJ, cJ) => {
          this.syncTargetWithState(cJ), JJ.pause && cJ.pause()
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
      seekTo(JJ) {
        let {
          time: ZJ,
          target: cJ,
          mediaState: eJ
        } = JJ;
        if (eJ.isPlaying) {
          const JJ = (ZJ - eJ.lastInteractionTimeOffset) / 1e3 * eJ.playbackRate,
            sJ = "duration" in cJ && cJ.duration;
          if (Number.isNaN(sJ)) return void this.waitForMetadata(cJ);
          let nJ = eJ.currentTimeAtLastInteraction + JJ;
          cJ.loop && !1 !== sJ && (nJ %= sJ), cJ.currentTime = nJ
        } else cJ.pause(), cJ.currentTime = eJ.currentTimeAtLastInteraction
      }
      waitForMetadata(JJ) {
        if (this.metadataCallbackMap.has(JJ)) return;
        if (!("addEventListener" in JJ)) return;
        const ZJ = () => {
          this.metadataCallbackMap.delete(JJ);
          const ZJ = this.mediaMap.get(JJ);
          ZJ && this.seekTo({
            time: this.getCurrentTime(),
            target: JJ,
            mediaState: ZJ
          })
        };
        this.metadataCallbackMap.set(JJ, ZJ), JJ.addEventListener("loadedmetadata", ZJ, {
          once: !0
        })
      }
      getMediaStateFromMutation(JJ) {
        let {
          target: ZJ,
          timeOffset: cJ,
          mutation: eJ
        } = JJ;
        const sJ = this.mediaMap.get(ZJ),
          {
            type: nJ,
            playbackRate: WJ,
            currentTime: PJ,
            muted: xJ,
            volume: FJ,
            loop: iJ
          } = eJ;
        return {
          isPlaying: nJ === uW.Play || nJ !== uW.Pause && ((null == sJ ? void 0 : sJ.isPlaying) || null !== ZJ.getAttribute("autoplay")),
          currentTimeAtLastInteraction: PJ ?? (null == sJ ? void 0 : sJ.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: cJ,
          playbackRate: WJ ?? (null == sJ ? void 0 : sJ.playbackRate) ?? 1,
          volume: FJ ?? (null == sJ ? void 0 : sJ.volume) ?? 1,
          muted: xJ ?? (null == sJ ? void 0 : sJ.muted) ?? null === ZJ.getAttribute("muted"),
          loop: iJ ?? (null == sJ ? void 0 : sJ.loop) ?? null === ZJ.getAttribute("loop")
        }
      }
      syncTargetWithState(JJ) {
        const ZJ = this.mediaMap.get(JJ);
        if (!ZJ) return;
        const {
          muted: cJ,
          loop: eJ,
          volume: sJ,
          isPlaying: nJ
        } = ZJ, WJ = this.service.state.matches("paused"), PJ = ZJ.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: JJ,
            mediaState: ZJ
          }), JJ.volume !== sJ && (JJ.volume = sJ), JJ.muted = cJ, JJ.loop = eJ, JJ.playbackRate !== PJ && (JJ.playbackRate = PJ), nJ && !WJ ? JJ.play() : JJ.pause()
        } catch (xJ) {
          this.warn(`Failed to replay media interactions: ${xJ.message||xJ}`)
        }
      }
      addMediaElements(JJ, ZJ, cJ) {
        if (!["AUDIO", "VIDEO"].includes(JJ.nodeName)) return;
        const eJ = JJ,
          sJ = cJ.getMeta(eJ);
        if (!sJ || !("attributes" in sJ)) return;
        const nJ = this.service.state.matches("paused"),
          WJ = sJ.attributes;
        let PJ = !1;
        PJ = WJ.rr_mediaState ? "played" === WJ.rr_mediaState : null !== eJ.getAttribute("autoplay"), PJ && nJ && eJ.pause();
        let xJ = 1;
        "number" === typeof WJ.rr_mediaPlaybackRate && (xJ = WJ.rr_mediaPlaybackRate);
        let FJ = !1;
        FJ = "boolean" === typeof WJ.rr_mediaMuted ? WJ.rr_mediaMuted : null !== eJ.getAttribute("muted");
        let iJ = !1;
        iJ = "boolean" === typeof WJ.rr_mediaLoop ? WJ.rr_mediaLoop : null !== eJ.getAttribute("loop");
        let hJ = 1;
        "number" === typeof WJ.rr_mediaVolume && (hJ = WJ.rr_mediaVolume);
        let SJ = 0;
        "number" === typeof WJ.rr_mediaCurrentTime && (SJ = WJ.rr_mediaCurrentTime), this.mediaMap.set(eJ, {
          isPlaying: PJ,
          currentTimeAtLastInteraction: SJ,
          lastInteractionTimeOffset: ZJ,
          playbackRate: xJ,
          volume: hJ,
          muted: FJ,
          loop: iJ
        }), this.syncTargetWithState(eJ)
      }
      mediaMutation(JJ) {
        let {
          target: ZJ,
          timeOffset: cJ,
          mutation: eJ
        } = JJ;
        this.mediaMap.set(ZJ, this.getMediaStateFromMutation({
          target: ZJ,
          timeOffset: cJ,
          mutation: eJ
        })), this.syncTargetWithState(ZJ)
      }
      isSupportedMediaElement(JJ) {
        return ["AUDIO", "VIDEO"].includes(JJ.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Wx(JJ, ZJ) {
      if ("DIALOG" !== JJ.nodeName || JJ instanceof cn) return;
      const cJ = JJ,
        eJ = cJ.open,
        sJ = eJ && cJ.matches("dialog:modal"),
        nJ = cJ.getAttribute("rr_open_mode"),
        WJ = "string" === typeof(null == ZJ ? void 0 : ZJ.attributes.open) || "string" === typeof cJ.getAttribute("open"),
        PJ = "modal" === nJ;
      eJ && !(sJ && "non-modal" === nJ || !sJ && PJ) || (cJ.isConnected ? (eJ && cJ.close(), WJ && (PJ ? cJ.showModal() : cJ.show())) : console.warn("dialog is not attached to the dom", cJ))
    }

    function Px(JJ, ZJ) {
      if ("DIALOG" !== JJ.nodeName || JJ instanceof cn) return;
      const cJ = JJ;
      cJ.isConnected ? null === ZJ.attributes.open && (cJ.removeAttribute("open"), cJ.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", cJ)
    }
    const xx = function(JJ) {
        return {
          all: JJ = JJ || new Map,
          on: function(ZJ, cJ) {
            var eJ = JJ.get(ZJ);
            eJ ? eJ.push(cJ) : JJ.set(ZJ, [cJ])
          },
          off: function(ZJ, cJ) {
            var eJ = JJ.get(ZJ);
            eJ && (cJ ? eJ.splice(eJ.indexOf(cJ) >>> 0, 1) : JJ.set(ZJ, []))
          },
          emit: function(ZJ, cJ) {
            var eJ = JJ.get(ZJ);
            eJ && eJ.slice().map((function(JJ) {
              JJ(cJ)
            })), (eJ = JJ.get("*")) && eJ.slice().map((function(JJ) {
              JJ(ZJ, cJ)
            }))
          }
        }
      },
      Fx = "[replayer]",
      ix = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function hx(JJ) {
      return JJ.type == GW.IncrementalSnapshot && (JJ.data.source == kW.TouchMove || JJ.data.source == kW.MouseInteraction && JJ.data.type == dW.TouchStart)
    }
    class Sx {
      constructor(JJ, ZJ) {
        var cJ = this;
        if (nJ(this, "wrapper"), nJ(this, "iframe"), nJ(this, "UNSAFE_replayCanvas", !1), nJ(this, "service"), nJ(this, "speedService"), nJ(this, "config"), nJ(this, "usingVirtualDom", !1), nJ(this, "virtualDom", new En), nJ(this, "mouse"), nJ(this, "mouseTail", null), nJ(this, "tailPositions", []), nJ(this, "emitter", xx()), nJ(this, "nextUserInteractionEvent"), nJ(this, "legacy_missingNodeRetryMap", {}), nJ(this, "cache", Uc()), nJ(this, "imageMap", new Map), nJ(this, "canvasEventMap", new Map), nJ(this, "mirror", HJ()), nJ(this, "styleMirror", new aW), nJ(this, "mediaManager"), nJ(this, "firstFullSnapshot", null), nJ(this, "newDocumentQueue", []), nJ(this, "mousePos", null), nJ(this, "touchActive", null), nJ(this, "lastMouseDownEvent", null), nJ(this, "lastHoveredRootNode"), nJ(this, "lastSelectionData", null), nJ(this, "constructedStyleMutations", []), nJ(this, "adoptedStyleSheets", []), nJ(this, "handleResize", (JJ => {
            this.iframe.style.display = "inherit";
            for (const ZJ of [this.mouseTail, this.iframe]) ZJ && (ZJ.setAttribute("width", String(JJ.width)), ZJ.setAttribute("height", String(JJ.height)))
          })), nJ(this, "applyEventsSynchronously", (JJ => {
            for (const ZJ of JJ) {
              switch (ZJ.type) {
                case GW.DomContentLoaded:
                case GW.Load:
                  continue;
                case GW.FullSnapshot:
                case GW.Meta:
                case GW.Plugin:
                case GW.IncrementalSnapshot:
              }
              this.getCastFn(ZJ, !0)()
            }
          })), nJ(this, "getCastFn", (function(JJ) {
            let ZJ, eJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (JJ.type) {
              case GW.DomContentLoaded:
              case GW.Load:
                break;
              case GW.Custom:
                ZJ = () => {
                  cJ.emitter.emit(OW.CustomEvent, JJ)
                };
                break;
              case GW.Meta:
                ZJ = () => cJ.emitter.emit(OW.Resize, {
                  width: JJ.data.width,
                  height: JJ.data.height
                });
                break;
              case GW.FullSnapshot:
                ZJ = () => {
                  var ZJ;
                  if (cJ.firstFullSnapshot) {
                    if (cJ.firstFullSnapshot === JJ) return void(cJ.firstFullSnapshot = !0)
                  } else cJ.firstFullSnapshot = !0;
                  cJ.mediaManager.reset(), cJ.styleMirror.reset(), cJ.rebuildFullSnapshot(JJ, eJ), null == (ZJ = cJ.iframe.contentWindow) || ZJ.scrollTo(JJ.data.initialOffset)
                };
                break;
              case GW.IncrementalSnapshot:
                ZJ = () => {
                  if (cJ.applyIncremental(JJ, eJ), !eJ && (JJ === cJ.nextUserInteractionEvent && (cJ.nextUserInteractionEvent = null, cJ.backToNormal()), cJ.config.skipInactive && !cJ.nextUserInteractionEvent)) {
                    for (const ZJ of cJ.service.state.context.events)
                      if (!(ZJ.timestamp <= JJ.timestamp) && cJ.isUserInteraction(ZJ)) {
                        ZJ.delay - JJ.delay > cJ.config.inactivePeriodThreshold * cJ.speedService.state.context.timer.speed && (cJ.nextUserInteractionEvent = ZJ);
                        break
                      } if (cJ.nextUserInteractionEvent) {
                      const ZJ = cJ.nextUserInteractionEvent.delay - JJ.delay,
                        eJ = {
                          speed: Math.min(Math.round(ZJ / 5e3), cJ.config.maxSpeed)
                        };
                      cJ.speedService.send({
                        type: "FAST_FORWARD",
                        payload: eJ
                      }), cJ.emitter.emit(OW.SkipStart, eJ)
                    }
                  }
                }
            }
            return () => {
              ZJ && ZJ();
              for (const ZJ of cJ.config.plugins || []) ZJ.handler && ZJ.handler(JJ, eJ, {
                replayer: cJ
              });
              cJ.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: JJ
                }
              });
              const sJ = cJ.service.state.context.events.length - 1;
              if (!cJ.config.liveMode && JJ === cJ.service.state.context.events[sJ]) {
                const ZJ = () => {
                  sJ < cJ.service.state.context.events.length - 1 || (cJ.backToNormal(), cJ.service.send("END"), cJ.emitter.emit(OW.Finish))
                };
                let eJ = 50;
                JJ.type === GW.IncrementalSnapshot && JJ.data.source === kW.MouseMove && JJ.data.positions.length && (eJ += Math.max(0, -JJ.data.positions[0].timeOffset)), setTimeout(ZJ, eJ)
              }
              cJ.emitter.emit(OW.EventCast, JJ)
            }
          })), !(null == ZJ ? void 0 : ZJ.liveMode) && JJ.length < 2) throw new Error("Replayer need at least 2 events.");
        const eJ = {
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
          mouseTail: ix,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, eJ, ZJ), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(OW.Resize, this.handleResize), this.setupDom();
        for (const nJ of this.config.plugins || []) nJ.getMirror && nJ.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(OW.Flush, (() => {
          if (this.usingVirtualDom) {
            const cJ = {
              mirror: this.mirror,
              applyCanvas: (JJ, ZJ, cJ) => {
                sx({
                  event: JJ,
                  mutation: ZJ,
                  target: cJ,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (JJ, ZJ) => {
                JJ.source === kW.StyleSheetRule ? this.applyStyleSheetRule(JJ, ZJ) : JJ.source === kW.StyleDeclaration && this.applyStyleDeclaration(JJ, ZJ)
              },
              afterAppend: (JJ, ZJ) => {
                for (const cJ of this.config.plugins || []) cJ.onBuild && cJ.onBuild(JJ, {
                  id: ZJ,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              In(this.iframe.contentDocument, this.virtualDom, cJ, this.virtualDom.mirror)
            } catch (JJ) {
              this.warn(JJ)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const JJ in this.legacy_missingNodeRetryMap) try {
                const ZJ = this.legacy_missingNodeRetryMap[JJ],
                  eJ = Ln(ZJ.node, this.mirror, this.virtualDom.mirror);
                In(eJ, ZJ.node, cJ, this.virtualDom.mirror), ZJ.node = eJ
              } catch (ZJ) {
                this.warn(ZJ)
              }
            this.constructedStyleMutations.forEach((JJ => {
              this.applyStyleSheetMutation(JJ)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((JJ => {
              this.applyAdoptedStyleSheet(JJ)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [JJ, ZJ] = this.lastMouseDownEvent;
            JJ.dispatchEvent(ZJ)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(OW.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const sJ = new dP([], {
          speed: this.config.speed
        });
        this.service = TP({
          events: JJ.map((JJ => ZJ && ZJ.unpackFn ? ZJ.unpackFn(JJ) : JJ)).sort(((JJ, ZJ) => JJ.timestamp - ZJ.timestamp)),
          timer: sJ,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((JJ => {
          this.emitter.emit(OW.StateChange, {
            player: JJ
          })
        })), this.speedService = UP(fP({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: sJ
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
            setSpeed: (JJ, ZJ) => {
              "payload" in ZJ && JJ.timer.setSpeed(ZJ.payload.speed)
            },
            recordSpeed: NP({
              normalSpeed: JJ => JJ.timer.speed
            }),
            restoreSpeed: JJ => {
              JJ.timer.setSpeed(JJ.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((JJ => {
          this.emitter.emit(OW.StateChange, {
            speed: JJ
          })
        })), this.mediaManager = new nx({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const WJ = this.service.state.context.events.find((JJ => JJ.type === GW.Meta)),
          PJ = this.service.state.context.events.find((JJ => JJ.type === GW.FullSnapshot));
        if (WJ) {
          const {
            width: JJ,
            height: ZJ
          } = WJ.data;
          setTimeout((() => {
            this.emitter.emit(OW.Resize, {
              width: JJ,
              height: ZJ
            })
          }), 0)
        }
        PJ && setTimeout((() => {
          var JJ;
          this.firstFullSnapshot || (this.firstFullSnapshot = PJ, this.rebuildFullSnapshot(PJ), null == (JJ = this.iframe.contentWindow) || JJ.scrollTo(PJ.data.initialOffset))
        }), 1), this.service.state.context.events.find(hx) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(JJ, ZJ) {
        return this.emitter.on(JJ, ZJ), this
      }
      off(JJ, ZJ) {
        return this.emitter.off(JJ, ZJ), this
      }
      setConfig(JJ) {
        Object.keys(JJ).forEach((ZJ => {
          JJ[ZJ], this.config[ZJ] = JJ[ZJ]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof JJ.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: JJ.speed
          }
        }), "undefined" !== typeof JJ.mouseTail && (!1 === JJ.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const JJ = this.service.state.context.events[0],
          ZJ = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: JJ.timestamp,
          endTime: ZJ.timestamp,
          totalTime: ZJ.timestamp - JJ.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: JJ,
          events: ZJ
        } = this.service.state.context;
        return JJ - ZJ[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var ZJ, cJ;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: JJ
          }
        }), null == (cJ = null == (ZJ = this.iframe.contentDocument) ? void 0 : ZJ.getElementsByTagName("html")[0]) || cJ.classList.remove("rrweb-paused"), this.emitter.emit(OW.Start)
      }
      pause(JJ) {
        var ZJ, cJ;
        void 0 === JJ && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof JJ && (this.play(JJ), this.service.send({
          type: "PAUSE"
        })), null == (cJ = null == (ZJ = this.iframe.contentDocument) ? void 0 : ZJ.getElementsByTagName("html")[0]) || cJ.classList.add("rrweb-paused"), this.emitter.emit(OW.Pause)
      }
      resume() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(JJ), this.emitter.emit(OW.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(OW.Destroy)
      }
      startLive(JJ) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: JJ
          }
        })
      }
      addEvent(JJ) {
        const ZJ = this.config.unpackFn ? this.config.unpackFn(JJ) : JJ;
        hx(ZJ) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: ZJ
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
        this.cache = Uc()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(JJ) {
          var ZJ;
          if (!JJ.root.isConnected) throw new Error(Tc);
          const cJ = JJ.root.ownerDocument.createElement("iframe");
          for (const [sJ, nJ] of Object.entries(JJ.iframeAttributes || {})) "sandbox" !== sJ && cJ.setAttribute(sJ, nJ);
          cJ.setAttribute("sandbox", "allow-same-origin"), JJ.root.appendChild(cJ);
          const eJ = cJ.contentDocument;
          if (!eJ || !cJ.contentWindow) throw null == (ZJ = cJ.parentNode) || ZJ.removeChild(cJ), new Error(Tc);
          return oc.add(eJ), cJ
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (kP(this.iframe.contentWindow, this.iframe.contentDocument), pW(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const cJ = [],
          eJ = new Set,
          sJ = (ZJ, sJ) => {
            if ("DIALOG" === ZJ.nodeName && eJ.add(ZJ), this.collectIframeAndAttachDocument(cJ, ZJ), this.mediaManager.isSupportedMediaElement(ZJ)) {
              const {
                events: cJ
              } = this.service.state.context;
              this.mediaManager.addMediaElements(ZJ, JJ.timestamp - cJ[0].timestamp, this.mirror)
            }
            for (const JJ of this.config.plugins || []) JJ.onBuild && JJ.onBuild(ZJ, {
              id: sJ,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), se(JJ.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: sJ,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), sJ(this.iframe.contentDocument, JJ.data.node.id);
        for (const {
            mutationInQueue: PJ,
            builtNode: xJ
          }
          of cJ) this.attachDocumentToIframe(PJ, xJ), this.newDocumentQueue = this.newDocumentQueue.filter((JJ => JJ !== PJ));
        const {
          documentElement: nJ,
          head: WJ
        } = this.iframe.contentDocument;
        this.insertStyleRules(nJ, WJ), eJ.forEach((JJ => Wx(JJ))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(OW.FullsnapshotRebuilded, JJ), ZJ || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(JJ, ZJ) {
        var cJ;
        const eJ = (sJ = this.config.blockClass, [`.${sJ} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var sJ;
        if (this.config.pauseAnimation && eJ.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), eJ.length)
          if (this.usingVirtualDom) {
            const cJ = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(cJ, Kn(cJ, this.virtualDom.unserializedId)), JJ.insertBefore(cJ, ZJ), cJ.rules.push({
              source: kW.StyleSheetRule,
              adds: eJ.map(((JJ, ZJ) => ({
                rule: JJ,
                index: ZJ
              })))
            })
          } else {
            const sJ = document.createElement("style");
            JJ.insertBefore(sJ, ZJ);
            for (let JJ = 0; JJ < eJ.length; JJ++) null == (cJ = sJ.sheet) || cJ.insertRule(eJ[JJ], JJ)
          }
      }
      attachDocumentToIframe(JJ, ZJ) {
        const cJ = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          eJ = [],
          sJ = new Set,
          nJ = (JJ, nJ) => {
            "DIALOG" === JJ.nodeName && sJ.add(JJ), this.collectIframeAndAttachDocument(eJ, JJ);
            const WJ = cJ.getMeta(JJ);
            if ((null == WJ ? void 0 : WJ.type) === KW.Element && "HTML" === (null == WJ ? void 0 : WJ.tagName.toUpperCase())) {
              const {
                documentElement: JJ,
                head: cJ
              } = ZJ.contentDocument;
              this.insertStyleRules(JJ, cJ)
            }
            if (!this.usingVirtualDom)
              for (const ZJ of this.config.plugins || []) ZJ.onBuild && ZJ.onBuild(JJ, {
                id: nJ,
                replayer: this
              })
          };
        ee(JJ.node, {
          doc: ZJ.contentDocument,
          mirror: cJ,
          hackCss: !0,
          skipChild: !1,
          afterAppend: nJ,
          cache: this.cache
        }), nJ(ZJ.contentDocument, JJ.node.id);
        for (const {
            mutationInQueue: WJ,
            builtNode: PJ
          }
          of eJ) this.attachDocumentToIframe(WJ, PJ), this.newDocumentQueue = this.newDocumentQueue.filter((JJ => JJ !== WJ));
        sJ.forEach((JJ => Wx(JJ)))
      }
      collectIframeAndAttachDocument(JJ, ZJ) {
        if (IW(ZJ, this.mirror)) {
          const cJ = this.newDocumentQueue.find((JJ => JJ.parentId === this.mirror.getId(ZJ)));
          cJ && JJ.push({
            mutationInQueue: cJ,
            builtNode: ZJ
          })
        }
      }
      waitForStylesheetLoad() {
        var JJ;
        const ZJ = null == (JJ = this.iframe.contentDocument) ? void 0 : JJ.head;
        if (ZJ) {
          const JJ = new Set;
          let cJ, eJ = this.service.state;
          const sJ = () => {
            eJ = this.service.state
          };
          this.emitter.on(OW.Start, sJ), this.emitter.on(OW.Pause, sJ);
          const nJ = () => {
            this.emitter.off(OW.Start, sJ), this.emitter.off(OW.Pause, sJ)
          };
          ZJ.querySelectorAll('link[rel="stylesheet"]').forEach((ZJ => {
            ZJ.sheet || (JJ.add(ZJ), ZJ.addEventListener("load", (() => {
              JJ.delete(ZJ), 0 === JJ.size && -1 !== cJ && (eJ.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(OW.LoadStylesheetEnd), cJ && clearTimeout(cJ), nJ())
            })))
          })), JJ.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(OW.LoadStylesheetStart), cJ = setTimeout((() => {
            eJ.matches("playing") && this.play(this.getCurrentTime()), cJ = -1, nJ()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const JJ = [];
        for (const ZJ of this.service.state.context.events)
          if (ZJ.type === GW.IncrementalSnapshot && ZJ.data.source === kW.CanvasMutation) {
            JJ.push(this.deserializeAndPreloadCanvasEvents(ZJ.data, ZJ));
            ("commands" in ZJ.data ? ZJ.data.commands : [ZJ.data]).forEach((JJ => {
              this.preloadImages(JJ, ZJ)
            }))
          } return Promise.all(JJ)
      }
      preloadImages(JJ, ZJ) {
        if ("drawImage" === JJ.property && "string" === typeof JJ.args[0] && !this.imageMap.has(ZJ)) {
          const JJ = document.createElement("canvas"),
            ZJ = JJ.getContext("2d"),
            cJ = null == ZJ ? void 0 : ZJ.createImageData(JJ.width, JJ.height);
          null == ZJ || ZJ.putImageData(cJ, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(JJ, ZJ) {
        if (!this.canvasEventMap.has(ZJ)) {
          const cJ = {
            isUnchanged: !0
          };
          if ("commands" in JJ) {
            const eJ = await Promise.all(JJ.commands.map((async JJ => {
              const ZJ = await Promise.all(JJ.args.map(Zx(this.imageMap, null, cJ)));
              return {
                ...JJ,
                args: ZJ
              }
            })));
            !1 === cJ.isUnchanged && this.canvasEventMap.set(ZJ, {
              ...JJ,
              commands: eJ
            })
          } else {
            const eJ = await Promise.all(JJ.args.map(Zx(this.imageMap, null, cJ)));
            !1 === cJ.isUnchanged && this.canvasEventMap.set(ZJ, {
              ...JJ,
              args: eJ
            })
          }
        }
      }
      applyIncremental(JJ, ZJ) {
        var cJ, eJ, sJ;
        const {
          data: nJ
        } = JJ;
        switch (nJ.source) {
          case kW.Mutation:
            try {
              this.applyMutation(nJ, ZJ)
            } catch (WJ) {
              this.warn(`Exception in mutation ${WJ.message||WJ}`, nJ)
            }
            break;
          case kW.Drag:
          case kW.TouchMove:
          case kW.MouseMove:
            if (ZJ) {
              const JJ = nJ.positions[nJ.positions.length - 1];
              this.mousePos = {
                x: JJ.x,
                y: JJ.y,
                id: JJ.id,
                debugData: nJ
              }
            } else nJ.positions.forEach((cJ => {
              const eJ = {
                doAction: () => {
                  this.moveAndHover(cJ.x, cJ.y, cJ.id, ZJ, nJ)
                },
                delay: cJ.timeOffset + JJ.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(eJ)
            })), this.timer.addAction({
              doAction() {},
              delay: JJ.delay - (null == (cJ = nJ.positions[0]) ? void 0 : cJ.timeOffset)
            });
            break;
          case kW.MouseInteraction: {
            if (-1 === nJ.id) break;
            const JJ = new Event(vJ(dW[nJ.type])),
              cJ = this.mirror.weJ(nJ.id);
            if (!cJ) return this.debugNodeNotFound(nJ, nJ.id);
            this.emitter.emit(OW.MouseInteraction, {
              type: nJ.type,
              target: cJ
            });
            const {
              triggerFocus: eJ
            } = this.config;
            switch (nJ.type) {
              case dW.Blur:
                "blur" in cJ && cJ.blur();
                break;
              case dW.Focus:
                eJ && cJ.focus && cJ.focus({
                  preventScroll: !0
                });
                break;
              case dW.Click:
              case dW.TouchStart:
              case dW.TouchEnd:
              case dW.MouseDown:
              case dW.MouseUp:
                ZJ ? (nJ.type === dW.TouchStart ? this.touchActive = !0 : nJ.type === dW.TouchEnd && (this.touchActive = !1), nJ.type === dW.MouseDown ? this.lastMouseDownEvent = [cJ, JJ] : nJ.type === dW.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: nJ.x || 0,
                  y: nJ.y || 0,
                  id: nJ.id,
                  debugData: nJ
                }) : (nJ.type === dW.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(nJ.x || 0, nJ.y || 0, nJ.id, ZJ, nJ), nJ.type === dW.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : nJ.type === dW.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : nJ.type === dW.TouchEnd ? this.mouse.classList.remove("touch-active") : cJ.dispatchEvent(JJ));
                break;
              case dW.TouchCancel:
                ZJ ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                cJ.dispatchEvent(JJ)
            }
            break
          }
          case kW.Scroll:
            if (-1 === nJ.id) break;
            if (this.usingVirtualDom) {
              const JJ = this.virtualDom.mirror.weJ(nJ.id);
              if (!JJ) return this.debugNodeNotFound(nJ, nJ.id);
              JJ.scrollData = nJ;
              break
            }
            this.applyScroll(nJ, ZJ);
            break;
          case kW.ViewportResize:
            this.emitter.emit(OW.Resize, {
              width: nJ.width,
              height: nJ.height
            });
            break;
          case kW.Input:
            if (-1 === nJ.id) break;
            if (this.usingVirtualDom) {
              const JJ = this.virtualDom.mirror.weJ(nJ.id);
              if (!JJ) return this.debugNodeNotFound(nJ, nJ.id);
              JJ.inputData = nJ;
              break
            }
            this.applyInput(nJ);
            break;
          case kW.MediaInteraction: {
            const ZJ = this.usingVirtualDom ? this.virtualDom.mirror.weJ(nJ.id) : this.mirror.weJ(nJ.id);
            if (!ZJ) return this.debugNodeNotFound(nJ, nJ.id);
            const cJ = ZJ,
              {
                events: eJ
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: cJ,
              timeOffset: JJ.timestamp - eJ[0].timestamp,
              mutation: nJ
            });
            break
          }
          case kW.StyleSheetRule:
          case kW.StyleDeclaration:
            this.usingVirtualDom ? nJ.styleId ? this.constructedStyleMutations.push(nJ) : nJ.id && (null == (eJ = this.virtualDom.mirror.weJ(nJ.id)) || eJ.rules.push(nJ)) : this.applyStyleSheetMutation(nJ);
            break;
          case kW.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const ZJ = this.virtualDom.mirror.weJ(nJ.id);
              if (!ZJ) return this.debugNodeNotFound(nJ, nJ.id);
              ZJ.canvasMutations.push({
                event: JJ,
                mutation: nJ
              })
            } else {
              const ZJ = this.mirror.weJ(nJ.id);
              if (!ZJ) return this.debugNodeNotFound(nJ, nJ.id);
              sx({
                event: JJ,
                mutation: nJ,
                target: ZJ,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case kW.Font:
            try {
              const JJ = new FontFace(nJ.family, nJ.buffer ? new Uint8Array(JSON.parse(nJ.fontSource)) : nJ.fontSource, nJ.descriptors);
              null == (sJ = this.iframe.contentDocument) || sJ.fonts.add(JJ)
            } catch (WJ) {
              this.warn(WJ)
            }
            break;
          case kW.Selection:
            if (ZJ) {
              this.lastSelectionData = nJ;
              break
            }
            this.applySelection(nJ);
            break;
          case kW.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(nJ) : this.applyAdoptedStyleSheet(nJ)
        }
      }
      applyMutation(JJ, ZJ) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && ZJ && (this.usingVirtualDom = !0, un(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const xJ in this.legacy_missingNodeRetryMap) try {
            const JJ = this.legacy_missingNodeRetryMap[xJ],
              ZJ = Yn(JJ.node, this.virtualDom, this.mirror);
            ZJ && (JJ.node = ZJ)
          } catch (PJ) {
            this.warn(PJ)
          }
        const cJ = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        JJ.removes = JJ.removes.filter((ZJ => !!cJ.weJ(ZJ.id) || (this.warnNodeNotFound(JJ, ZJ.id), !1))), JJ.removes.forEach((ZJ => {
          var eJ;
          const sJ = cJ.weJ(ZJ.id);
          if (!sJ) return;
          let nJ = cJ.weJ(ZJ.parentId);
          if (!nJ) return this.warnNodeNotFound(JJ, ZJ.parentId);
          if (ZJ.isShadow && AW(nJ) && (nJ = nJ.shadowRoot), cJ.removeNodeFromMap(sJ), nJ) try {
            nJ.removeChild(sJ), this.usingVirtualDom && "#text" === sJ.nodeName && "STYLE" === nJ.nodeName && (null == (eJ = nJ.rules) ? void 0 : eJ.length) > 0 && (nJ.rules = [])
          } catch (PJ) {
            if (!(PJ instanceof DOMException)) throw PJ;
            this.warn("parent could not remove child in mutation", nJ, sJ, JJ)
          }
        }));
        const eJ = {
            ...this.legacy_missingNodeRetryMap
          },
          sJ = [],
          nJ = JJ => {
            var ZJ, nJ;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let WJ = cJ.weJ(JJ.parentId);
            if (!WJ) return JJ.node.type === KW.Document ? this.newDocumentQueue.push(JJ) : sJ.push(JJ);
            JJ.node.isShadow && (AW(WJ) || WJ.attachShadow({
              mode: "open"
            }), WJ = WJ.shadowRoot);
            let PJ = null,
              xJ = null;
            if (JJ.previousId && (PJ = cJ.weJ(JJ.previousId)), JJ.nextId && (xJ = cJ.weJ(JJ.nextId)), (JJ => {
                let ZJ = null;
                return JJ.nextId && (ZJ = cJ.weJ(JJ.nextId)), null !== JJ.nextId && void 0 !== JJ.nextId && -1 !== JJ.nextId && !ZJ
              })(JJ)) return sJ.push(JJ);
            if (JJ.node.rootId && !cJ.weJ(JJ.node.rootId)) return;
            const FJ = JJ.node.rootId ? cJ.weJ(JJ.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (IW(WJ, cJ)) return void this.attachDocumentToIframe(JJ, WJ);
            const iJ = (JJ, ZJ) => {
                if (!this.usingVirtualDom) {
                  Wx(JJ);
                  for (const cJ of this.config.plugins || []) cJ.onBuild && cJ.onBuild(JJ, {
                    id: ZJ,
                    replayer: this
                  })
                }
              },
              hJ = ee(JJ.node, {
                doc: FJ,
                mirror: cJ,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: iJ
              });
            if (-1 === JJ.previousId || -1 === JJ.nextId) return void(eJ[JJ.node.id] = {
              node: hJ,
              mutation: JJ
            });
            const SJ = cJ.getMeta(WJ);
            if (SJ && SJ.type === KW.Element && JJ.node.type === KW.Text) {
              const JJ = Array.isArray(WJ.childNodes) ? WJ.childNodes : Array.from(WJ.childNodes);
              if ("textarea" === SJ.tagName)
                for (const ZJ of JJ) ZJ.nodeType === WJ.TEXT_NODE && WJ.removeChild(ZJ);
              else if ("style" === SJ.tagName && 1 === JJ.length)
                for (const ZJ of JJ) ZJ.nodeType !== WJ.TEXT_NODE || cJ.hasNode(ZJ) || (hJ.textContent = ZJ.textContent, WJ.removeChild(ZJ))
            } else if ((null == SJ ? void 0 : SJ.type) === KW.Document) {
              const cJ = WJ;
              JJ.node.type === KW.DocumentType && (null == (ZJ = cJ.childNodes[0]) ? void 0 : ZJ.nodeType) === Node.DOCUMENT_TYPE_NODE && cJ.removeChild(cJ.childNodes[0]), "HTML" === hJ.nodeName && cJ.documentElement && cJ.removeChild(cJ.documentElement)
            }
            if (PJ && PJ.nextSibling && PJ.nextSibling.parentNode ? WJ.insertBefore(hJ, PJ.nextSibling) : xJ && xJ.parentNode ? WJ.contains(xJ) ? WJ.insertBefore(hJ, xJ) : WJ.insertBefore(hJ, null) : WJ.appendChild(hJ), iJ(hJ, JJ.node.id), this.usingVirtualDom && "#text" === hJ.nodeName && "STYLE" === WJ.nodeName && (null == (nJ = WJ.rules) ? void 0 : nJ.length) > 0 && (WJ.rules = []), IW(hJ, this.mirror)) {
              const JJ = this.mirror.getId(hJ),
                ZJ = this.newDocumentQueue.find((ZJ => ZJ.parentId === JJ));
              ZJ && (this.attachDocumentToIframe(ZJ, hJ), this.newDocumentQueue = this.newDocumentQueue.filter((JJ => JJ !== ZJ)))
            }(JJ.previousId || JJ.nextId) && this.legacy_resolveMissingNode(eJ, WJ, hJ, JJ)
          };
        JJ.adds.forEach((JJ => {
          nJ(JJ)
        }));
        const WJ = Date.now();
        for (; sJ.length;) {
          const JJ = qW(sJ);
          if (sJ.length = 0, Date.now() - WJ > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", JJ);
            break
          }
          for (const ZJ of JJ) {
            cJ.weJ(ZJ.value.parentId) ? jW(ZJ, (JJ => {
              nJ(JJ)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", ZJ)
          }
        }
        Object.keys(eJ).length && Object.assign(this.legacy_missingNodeRetryMap, eJ), HW(JJ.texts).forEach((ZJ => {
          var eJ;
          const sJ = cJ.weJ(ZJ.id);
          if (!sJ) {
            if (JJ.removes.find((JJ => JJ.id === ZJ.id))) return;
            return this.warnNodeNotFound(JJ, ZJ.id)
          }
          const nJ = sJ.parentElement;
          if (ZJ.value && nJ && "STYLE" === nJ.tagName ? sJ.textContent = Xc(ZJ.value, this.cache) : sJ.textContent = ZJ.value, this.usingVirtualDom) {
            const JJ = sJ.parentNode;
            (null == (eJ = null == JJ ? void 0 : JJ.rules) ? void 0 : eJ.length) > 0 && (JJ.rules = [])
          }
        })), JJ.attributes.forEach((ZJ => {
          var eJ;
          const sJ = cJ.weJ(ZJ.id);
          if (!sJ) {
            if (JJ.removes.find((JJ => JJ.id === ZJ.id))) return;
            return this.warnNodeNotFound(JJ, ZJ.id)
          }
          for (const JJ in ZJ.attributes)
            if ("string" === typeof JJ) {
              const WJ = ZJ.attributes[JJ];
              if (null === WJ) sJ.removeAttribute(JJ), "open" === JJ && Px(sJ, ZJ);
              else if ("string" === typeof WJ) try {
                if ("_cssText" === JJ && ("LINK" === sJ.nodeName || "STYLE" === sJ.nodeName)) try {
                  const JJ = cJ.getMeta(sJ),
                    eJ = ee({
                      ...JJ,
                      attributes: {
                        ...JJ.attributes,
                        ...ZJ.attributes
                      }
                    }, {
                      doc: sJ.ownerDocument,
                      mirror: cJ,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(JJ.attributes, ZJ.attributes);
                  const nJ = sJ.nextSibling,
                    WJ = sJ.parentNode;
                  if (eJ && WJ) {
                    WJ.removeChild(sJ), WJ.insertBefore(eJ, nJ), cJ.replace(ZJ.id, eJ);
                    break
                  }
                } catch (nJ) {}
                if ("value" === JJ && "TEXTAREA" === sJ.nodeName) {
                  const JJ = sJ;
                  JJ.childNodes.forEach((ZJ => JJ.removeChild(ZJ)));
                  const ZJ = null == (eJ = sJ.ownerDocument) ? void 0 : eJ.createTextNode(WJ);
                  ZJ && JJ.appendChild(ZJ)
                } else sJ.setAttribute(JJ, WJ);
                "rr_open_mode" === JJ && "DIALOG" === sJ.nodeName && Wx(sJ, ZJ)
              } catch (PJ) {
                this.warn("An error occurred may due to the checkout feature.", PJ)
              } else if ("style" === JJ) {
                const JJ = WJ,
                  ZJ = sJ;
                for (const cJ in JJ)
                  if (!1 === JJ[cJ]) ZJ.style.removeProperty(cJ);
                  else if (JJ[cJ] instanceof Array) {
                  const eJ = JJ[cJ];
                  ZJ.style.setProperty(cJ, eJ[0], eJ[1])
                } else {
                  const eJ = JJ[cJ];
                  ZJ.style.setProperty(cJ, eJ)
                }
              }
            }
        }))
      }
      applyScroll(JJ, ZJ) {
        var cJ, eJ;
        const sJ = this.mirror.weJ(JJ.id);
        if (!sJ) return this.debugNodeNotFound(JJ, JJ.id);
        const nJ = this.mirror.getMeta(sJ);
        if (sJ === this.iframe.contentDocument) null == (cJ = this.iframe.contentWindow) || cJ.scrollTo({
          top: JJ.y,
          left: JJ.x,
          behavior: ZJ ? "auto" : "smooth"
        });
        else if ((null == nJ ? void 0 : nJ.type) === KW.Document) null == (eJ = sJ.defaultView) || eJ.scrollTo({
          top: JJ.y,
          left: JJ.x,
          behavior: ZJ ? "auto" : "smooth"
        });
        else try {
          sJ.scrollTo({
            top: JJ.y,
            left: JJ.x,
            behavior: ZJ ? "auto" : "smooth"
          })
        } catch (WJ) {}
      }
      applyInput(JJ) {
        const ZJ = this.mirror.weJ(JJ.id);
        if (!ZJ) return this.debugNodeNotFound(JJ, JJ.id);
        try {
          ZJ.checked = JJ.isChecked, ZJ.value = JJ.text
        } catch (cJ) {}
      }
      applySelection(JJ) {
        try {
          const ZJ = new Set,
            cJ = JJ.Mg.map((JJ => {
              let {
                start: cJ,
                startOffset: eJ,
                end: sJ,
                endOffset: nJ
              } = JJ;
              const WJ = this.mirror.weJ(cJ),
                PJ = this.mirror.weJ(sJ);
              if (!WJ || !PJ) return;
              const xJ = new Range;
              xJ.setStart(WJ, eJ), xJ.setEnd(PJ, nJ);
              const FJ = WJ.ownerDocument,
                iJ = null == FJ ? void 0 : FJ.getSelection();
              return iJ && ZJ.add(iJ), {
                range: xJ,
                selection: iJ
              }
            }));
          ZJ.forEach((JJ => JJ.removeAllRanges())), cJ.forEach((JJ => {
            var ZJ;
            return JJ && (null == (ZJ = JJ.selection) ? void 0 : ZJ.addRange(JJ.range))
          }))
        } catch (ZJ) {}
      }
      applyStyleSheetMutation(JJ) {
        var ZJ;
        let cJ = null;
        JJ.styleId ? cJ = this.styleMirror.getStyle(JJ.styleId) : JJ.id && (cJ = (null == (ZJ = this.mirror.weJ(JJ.id)) ? void 0 : ZJ.sheet) || null), cJ && (JJ.source === kW.StyleSheetRule ? this.applyStyleSheetRule(JJ, cJ) : JJ.source === kW.StyleDeclaration && this.applyStyleDeclaration(JJ, cJ))
      }
      applyStyleSheetRule(JJ, ZJ) {
        var cJ, eJ, sJ, nJ;
        if (null == (cJ = JJ.adds) || cJ.forEach((JJ => {
            let {
              rule: cJ,
              index: eJ
            } = JJ;
            try {
              if (Array.isArray(eJ)) {
                const {
                  positions: JJ,
                  index: sJ
                } = EW(eJ), nJ = bW(ZJ.cssRules, JJ);
                null == nJ || nJ.insertRule(cJ, sJ)
              } else {
                const JJ = void 0 === eJ ? void 0 : Math.min(eJ, ZJ.cssRules.length);
                null == ZJ || ZJ.insertRule(cJ, JJ)
              }
            } catch (sJ) {}
          })), null == (eJ = JJ.removes) || eJ.forEach((JJ => {
            let {
              index: cJ
            } = JJ;
            try {
              if (Array.isArray(cJ)) {
                const {
                  positions: JJ,
                  index: eJ
                } = EW(cJ), sJ = bW(ZJ.cssRules, JJ);
                null == sJ || sJ.deleteRule(eJ || 0)
              } else null == ZJ || ZJ.deleteRule(cJ)
            } catch (eJ) {}
          })), "string" === typeof JJ.replace) try {
          null == (sJ = ZJ.replace) || sJ.call(ZJ, JJ.replace)
        } catch (WJ) {}
        if ("string" === typeof JJ.replaceSync) try {
          null == (nJ = ZJ.replaceSync) || nJ.call(ZJ, JJ.replaceSync)
        } catch (WJ) {}
      }
      applyStyleDeclaration(JJ, ZJ) {
        if (JJ.set) {
          const cJ = bW(ZJ.rules, JJ.index);
          (null == cJ ? void 0 : cJ.style) && cJ.style.setProperty(JJ.set.property, JJ.set.value, JJ.set.priority)
        }
        if (JJ.remove) {
          const cJ = bW(ZJ.rules, JJ.index);
          (null == cJ ? void 0 : cJ.style) && cJ.style.removeProperty(JJ.remove.property)
        }
      }
      applyAdoptedStyleSheet(JJ) {
        var ZJ;
        const cJ = this.mirror.weJ(JJ.id);
        if (!cJ) return;
        null == (ZJ = JJ.styles) || ZJ.forEach((JJ => {
          var ZJ;
          let eJ = null,
            sJ = null;
          if (AW(cJ) ? sJ = (null == (ZJ = cJ.ownerDocument) ? void 0 : ZJ.defaultView) || null : "#document" === cJ.nodeName && (sJ = cJ.defaultView), sJ) try {
            eJ = new sJ.CSSStyleSheet, this.styleMirror.add(eJ, JJ.styleId), this.applyStyleSheetRule({
              source: kW.StyleSheetRule,
              adds: JJ.rules
            }, eJ)
          } catch (nJ) {}
        }));
        let eJ = 0;
        const sJ = (JJ, ZJ) => {
          const cJ = ZJ.map((JJ => this.styleMirror.getStyle(JJ))).filter((JJ => null !== JJ));
          AW(JJ) ? JJ.shadowRoot.adoptedStyleSheets = cJ : "#document" === JJ.nodeName && (JJ.adoptedStyleSheets = cJ), cJ.length !== ZJ.length && eJ < 10 && (setTimeout((() => sJ(JJ, ZJ)), 0 + 100 * eJ), eJ++)
        };
        sJ(cJ, JJ.styleIds)
      }
      legacy_resolveMissingNode(JJ, ZJ, cJ, eJ) {
        const {
          previousId: sJ,
          nextId: nJ
        } = eJ, WJ = sJ && JJ[sJ], PJ = nJ && JJ[nJ];
        if (WJ) {
          const {
            node: eJ,
            mutation: sJ
          } = WJ;
          ZJ.insertBefore(eJ, cJ), delete JJ[sJ.node.id], delete this.legacy_missingNodeRetryMap[sJ.node.id], (sJ.previousId || sJ.nextId) && this.legacy_resolveMissingNode(JJ, ZJ, eJ, sJ)
        }
        if (PJ) {
          const {
            node: eJ,
            mutation: sJ
          } = PJ;
          ZJ.insertBefore(eJ, cJ.nextSibling), delete JJ[sJ.node.id], delete this.legacy_missingNodeRetryMap[sJ.node.id], (sJ.previousId || sJ.nextId) && this.legacy_resolveMissingNode(JJ, ZJ, eJ, sJ)
        }
      }
      moveAndHover(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = this.mirror.weJ(cJ);
        if (!nJ) return this.debugNodeNotFound(sJ, cJ);
        const WJ = LW(nJ, this.iframe),
          PJ = JJ * WJ.absoluteScale + WJ.x,
          xJ = ZJ * WJ.absoluteScale + WJ.y;
        this.mouse.style.left = `${PJ}px`, this.mouse.style.top = `${xJ}px`, eJ || this.drawMouseTail({
          x: PJ,
          y: xJ
        }), this.hoverElements(nJ)
      }
      drawMouseTail(JJ) {
        if (!this.mouseTail) return;
        const {
          lineCap: ZJ,
          lineWidth: cJ,
          strokeStyle: eJ,
          duration: sJ
        } = !0 === this.config.mouseTail ? ix : Object.assign({}, ix, this.config.mouseTail), nJ = () => {
          if (!this.mouseTail) return;
          const JJ = this.mouseTail.getContext("2d");
          JJ && this.tailPositions.length && (JJ.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), JJ.beginPath(), JJ.lineWidth = cJ, JJ.lineCap = ZJ, JJ.strokeStyle = eJ, JJ.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((ZJ => JJ.lineTo(ZJ.x, ZJ.y))), JJ.stroke())
        };
        this.tailPositions.push(JJ), nJ(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((ZJ => ZJ !== JJ)), nJ()
        }), sJ / this.speedService.state.context.timer.speed)
      }
      hoverElements(JJ) {
        var ZJ;
        null == (ZJ = this.lastHoveredRootNode || this.iframe.contentDocument) || ZJ.querySelectorAll(".\\:hover").forEach((JJ => {
          JJ.classList.remove(":hover")
        })), this.lastHoveredRootNode = JJ.getRootNode();
        let cJ = JJ;
        for (; cJ;) cJ.classList && cJ.classList.add(":hover"), cJ = cJ.parentElement
      }
      isUserInteraction(JJ) {
        return JJ.type === GW.IncrementalSnapshot && (JJ.data.source > kW.Mutation && JJ.data.source <= kW.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(OW.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(JJ, ZJ) {
        this.warn(`Node with id '${ZJ}' not found. `, JJ)
      }
      warnCanvasMutationFailed(JJ, ZJ) {
        this.warn("Has error on canvas update", ZJ, "canvas mutation:", JJ)
      }
      debugNodeNotFound(JJ, ZJ) {
        this.debug(`Node with id '${ZJ}' not found. `, JJ)
      }
      warn() {
        if (this.config.showWarning) {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.config.logger.warn(Fx, ...ZJ)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
          this.config.logger.log(Fx, ...ZJ)
        }
      }
    }
    const {
      addCustomEvent: Rx
    } = GP, {
      freezePage: Cx
    } = GP, {
      takeFullSnapshot: tx
    } = GP
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);