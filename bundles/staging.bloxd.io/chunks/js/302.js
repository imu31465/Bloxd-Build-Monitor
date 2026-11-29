/*! For license information please see rsoc6a.302.f415ad89.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  42465: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => FA,
      d: () => xA,
      f: () => Ni
    });
    var fX, aX = Object.defineProperty,
      nX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? aX(XX, RX, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: CX
      }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX),
      AX = Object.defineProperty,
      oX = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? AX(XX, RX, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: CX
      }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX),
      iX = (XX => (XX[XX.Document = 0] = "Document", XX[XX.DocumentType = 1] = "DocumentType", XX[XX.Element = 2] = "Element", XX[XX.Text = 3] = "Text", XX[XX.CDATA = 4] = "CDATA", XX[XX.Comment = 5] = "Comment", XX))(iX || {});
    const LX = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      cX = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      dX = {},
      hX = {};

    function PX(XX) {
      if (dX[XX]) return dX[XX];
      const RX = globalThis[XX],
        CX = RX.prototype,
        fX = XX in LX ? LX[XX] : void 0,
        aX = Boolean(fX && fX.every((XX => {
          var RX, fX;
          return Boolean(null == (fX = null == (RX = Object.getOwnPropertyDescriptor(CX, XX)) ? void 0 : RX.get) ? void 0 : fX.toString().includes("[native code]"))
        }))),
        nX = XX in cX ? cX[XX] : void 0,
        AX = Boolean(nX && nX.every((XX => {
          var RX;
          return "function" === typeof CX[XX] && (null == (RX = CX[XX]) ? void 0 : RX.toString().includes("[native code]"))
        })));
      if (aX && AX && !globalThis.Zone) return dX[XX] = RX.prototype, RX.prototype;
      try {
        const fX = document.createElement("iframe");
        fX.style.display = "none", document.body.appendChild(fX);
        const aX = fX.contentWindow;
        if (!aX) return RX.prototype;
        const nX = aX[XX].prototype;
        if (!nX) return fX.remove(), CX;
        const AX = navigator.userAgent;
        return AX.includes("Safari") && !AX.includes("Chrome") ? (fX.classList.add("rr-block"), fX.setAttribute("__rrwebUntaintedMutationObserver", ""), hX[XX] = () => fX.remove()) : fX.remove(), dX[XX] = nX
      } catch {
        return CX
      }
    }
    const GX = {};

    function NX(XX, RX, CX) {
      var fX, aX;
      const nX = null == (fX = GX[XX]) ? void 0 : fX[CX];
      if (nX) return nX.call(RX);
      const AX = PX(XX),
        oX = null == (aX = Object.getOwnPropertyDescriptor(AX, CX)) ? void 0 : aX.get;
      return oX ? ((GX[XX] || (GX[XX] = {}))[CX] = oX, oX.call(RX)) : RX[CX]
    }
    const eX = {};

    function bX(XX, RX, CX) {
      const fX = `${XX}.${String(CX)}`;
      if (eX[fX]) return eX[fX].bind(RX);
      const aX = PX(XX)[CX];
      return "function" !== typeof aX ? RX[CX] : (eX[fX] = aX, aX.bind(RX))
    }
    let QX = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (QX = () => (new Date).getTime());
    const TX = {
      ownerDocument: function(XX) {
        return NX("Node", XX, "ownerDocument")
      },
      childNodes: function(XX) {
        return NX("Node", XX, "childNodes")
      },
      parentNode: function(XX) {
        return NX("Node", XX, "parentNode")
      },
      parentElement: function(XX) {
        return NX("Node", XX, "parentElement")
      },
      textContent: function(XX) {
        return NX("Node", XX, "textContent")
      },
      firstChild: function(XX) {
        return NX("Node", XX, "firstChild")
      },
      lastChild: function(XX) {
        return NX("Node", XX, "lastChild")
      },
      nextSibling: function(XX) {
        return NX("Node", XX, "nextSibling")
      },
      previousSibling: function(XX) {
        return NX("Node", XX, "previousSibling")
      },
      contains: function(XX, RX) {
        return bX("Node", XX, "contains")(RX)
      },
      getRootNode: function(XX) {
        return bX("Node", XX, "getRootNode")()
      },
      host: function(XX) {
        return XX && "host" in XX ? NX("ShadowRoot", XX, "host") : null
      },
      styleSheets: function(XX) {
        return XX.styleSheets
      },
      shadowRoot: function(XX) {
        return XX && "shadowRoot" in XX ? NX("Element", XX, "shadowRoot") : null
      },
      querySelector: function(XX, RX) {
        return NX("Element", XX, "querySelector")(RX)
      },
      querySelectorAll: function(XX, RX) {
        return NX("Element", XX, "querySelectorAll")(RX)
      },
      nowTimestamp: QX,
      mutationObserverCtor: function() {
        return [PX("MutationObserver").constructor, hX.MutationObserver ?? (() => {})]
      },
      patch: function(XX, RX, CX) {
        try {
          if (!(RX in XX)) return () => {};
          const fX = XX[RX],
            aX = CX(fX);
          return "function" === typeof aX && (aX.prototype = aX.prototype || {}, Object.defineProperties(aX, {
            __rrweb_original__: {
              enumerable: !1,
              value: fX
            }
          })), XX[RX] = aX, () => {
            XX[RX] = fX
          }
        } catch {
          return () => {}
        }
      }
    };

    function uX(XX) {
      return XX.nodeType === XX.ELEMENT_NODE
    }

    function jX(XX) {
      const RX = XX && "host" in XX && "mode" in XX && TX.host(XX) || null;
      return Boolean(RX && "shadowRoot" in RX && TX.shadowRoot(RX) === XX)
    }

    function SX(XX) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(XX)
    }

    function zX(XX) {
      try {
        const CX = XX.rules || XX.cssRules;
        if (!CX) return null;
        let fX = XX.href;
        !fX && XX.ownerNode && (fX = XX.ownerNode.baseURI);
        const aX = Array.from(CX, (XX => WX(XX, fX))).join("");
        return (RX = aX).includes(" background-clip: text;") && !RX.includes(" -webkit-background-clip: text;") && (RX = RX.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), RX
      } catch (CX) {
        return null
      }
      var RX
    }

    function WX(XX, RX) {
      if (function(XX) {
          return "styleSheet" in XX
        }(XX)) {
        let RX;
        try {
          RX = zX(XX.styleSheet) || function(XX) {
            const {
              cssText: RX
            } = XX;
            if (RX.split('"').length < 3) return RX;
            const CX = ["@import", `url(${JSON.stringify(XX.href)})`];
            return "" === XX.layerName ? CX.push("layer") : XX.layerName && CX.push(`layer(${XX.layerName})`), XX.supportsText && CX.push(`supports(${XX.supportsText})`), XX.media.length && CX.push(XX.media.mediaText), CX.join(" ") + ";"
          }(XX)
        } catch (CX) {
          RX = XX.cssText
        }
        return XX.styleSheet.href ? mX(RX, XX.styleSheet.href) : RX
      } {
        let CX = XX.cssText;
        return function(XX) {
          return "selectorText" in XX
        }(XX) && XX.selectorText.includes(":") && (CX = function(XX) {
          const RX = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return XX.replace(RX, "$1\\$2")
        }(CX)), RX ? mX(CX, RX) : CX
      }
    }
    class ZX {
      constructor() {
        oX(this, "idNodeMap", new Map), oX(this, "nodeMetaMap", new WeakMap)
      }
      getId(XX) {
        var RX;
        if (!XX) return -1;
        return (null == (RX = this.getMeta(XX)) ? void 0 : RX.id) ?? -1
      }
      CfX(XX) {
        return this.idNodeMap.get(XX) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(XX) {
        return this.nodeMetaMap.get(XX) || null
      }
      removeNodeFromMap(XX) {
        const RX = this.getId(XX);
        this.idNodeMap.delete(RX), XX.childNodes && XX.childNodes.forEach((XX => this.removeNodeFromMap(XX)))
      }
      has(XX) {
        return this.idNodeMap.has(XX)
      }
      hasNode(XX) {
        return this.nodeMetaMap.has(XX)
      }
      add(XX, RX) {
        const CX = RX.id;
        this.idNodeMap.set(CX, XX), this.nodeMetaMap.set(XX, RX)
      }
      replace(XX, RX) {
        const CX = this.CfX(XX);
        if (CX) {
          const XX = this.nodeMetaMap.get(CX);
          XX && this.nodeMetaMap.set(RX, XX)
        }
        this.idNodeMap.set(XX, RX)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function JX() {
      return new ZX
    }

    function pX(XX) {
      let {
        element: RX,
        maskInputOptions: CX,
        tagName: fX,
        type: aX,
        value: nX,
        maskInputFn: AX
      } = XX, oX = nX || "";
      const iX = aX && BX(aX);
      return (CX[fX.toLowerCase()] || iX && CX[iX]) && (oX = AX ? AX(oX, RX) : "*".repeat(oX.length)), oX
    }

    function BX(XX) {
      return XX.toLowerCase()
    }
    const VX = "__rrweb_original__";

    function MX(XX) {
      const RX = XX.type;
      return XX.hasAttribute("data-rr-is-password") ? "password" : RX ? BX(RX) : null
    }

    function UX(XX, RX) {
      let CX;
      try {
        CX = new URL(XX, RX ?? window.location.href)
      } catch (aX) {
        return null
      }
      const fX = CX.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == fX ? void 0 : fX[1]) ?? null
    }
    const FX = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      xX = /^(?:[a-z+]+:)?\/\//i,
      yX = /^www\..*/i,
      kX = /^(data:)([^,]*),(.*)/i;

    function mX(XX, RX) {
      return (XX || "").replace(FX, ((XX, CX, fX, aX, nX, AX) => {
        const oX = fX || nX || AX,
          iX = CX || aX || "";
        if (!oX) return XX;
        if (xX.test(oX) || yX.test(oX)) return `url(${iX}${oX}${iX})`;
        if (kX.test(oX)) return `url(${iX}${oX}${iX})`;
        if ("/" === oX[0]) return `url(${iX}${function(XX){let RX="";return RX=XX.indexOf("//")>-1?XX.split("/").slice(0,3).join("/"):XX.split("/")[0],RX=RX.split("?")[0],RX}(RX)+oX}${iX})`;
        const LX = oX.split("#")[0],
          cX = oX.substring(LX.length),
          dX = RX.split("#")[0].split("/"),
          hX = LX.split("/");
        dX.pop();
        for (const RX of hX) "." !== RX && (".." === RX ? dX.pop() : dX.push(RX));
        return `url(${iX}${dX.join("/")}${cX}${iX})`
      }))
    }
    const vX = "(?:/\\*[^*]*\\*/)|[\\s;]",
      KX = new RegExp(`${vX}|\\b(0)px?`, "g"),
      qX = new RegExp(vX, "g");

    function lX(XX) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? XX.replace(qX, "") : XX.replace(KX, "$1")
    }

    function YX(XX, RX) {
      return function(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const fX = Array.from(RX.childNodes),
          aX = [];
        let nX = 0;
        if (fX.length > 1 && XX && "string" === typeof XX) {
          let RX = lX(XX, CX);
          const AX = RX.length / XX.length;
          for (let oX = 1; oX < fX.length; oX++)
            if (fX[oX].textContent && "string" === typeof fX[oX].textContent) {
              const iX = lX(fX[oX].textContent, CX),
                LX = 100;
              let cX = 3;
              for (; cX < iX.length && (iX[cX].match(/[a-zA-Z0-9]/) || -1 !== iX.indexOf(iX.substring(0, cX), 1)); cX++);
              for (; cX < iX.length; cX++) {
                let dX = iX.substring(0, cX),
                  hX = RX.split(dX),
                  PX = -1;
                if (2 === hX.length) PX = hX[0].length;
                else if (hX.length > 2 && "" === hX[0] && "" !== fX[oX - 1].textContent) PX = RX.indexOf(dX, 1);
                else if (1 === hX.length) {
                  if (dX = dX.substring(0, dX.length - 1), hX = RX.split(dX), hX.length <= 1) return aX.push(XX), aX;
                  cX = LX + 1
                } else cX === iX.length - 1 && (PX = RX.indexOf(dX));
                if (hX.length >= 2 && cX > LX) {
                  const XX = fX[oX - 1].textContent;
                  if (XX && "string" === typeof XX) {
                    const CX = lX(XX).length;
                    PX = RX.indexOf(dX, CX)
                  } - 1 === PX && (PX = hX[0].length)
                }
                if (-1 !== PX) {
                  let oX = Math.floor(PX / AX);
                  for (; oX > 0 && oX < XX.length;) {
                    if (nX += 1, nX > 50 * fX.length) return aX.push(XX), aX;
                    const iX = lX(XX.substring(0, oX), CX);
                    if (iX.length === PX) {
                      aX.push(XX.substring(0, oX)), XX = XX.substring(oX), RX = RX.substring(PX);
                      break
                    }
                    iX.length < PX ? oX += Math.max(1, Math.floor((PX - iX.length) / AX)) : oX -= Math.max(1, Math.floor((iX.length - PX) * AX))
                  }
                  break
                }
              }
            }
        }
        return aX.push(XX), aX
      }(XX, RX).join("/* rr_split */")
    }
    let DX = 1;
    const IX = new RegExp("[^a-z0-9-_:]");

    function wX() {
      return DX++
    }
    let HX, sX;
    const OX = /^[^ \t\n\r\u000c]+/,
      gX = /^[, \t\n\r\u000c]+/;
    const EX = new WeakMap;

    function tX(XX, RX) {
      return RX && "" !== RX.trim() ? XR(XX, RX) : RX
    }

    function rX(XX) {
      return Boolean("svg" === XX.tagName || XX.ownerSVGElement)
    }

    function XR(XX, RX) {
      let CX = EX.get(XX);
      if (CX || (CX = XX.createElement("a"), EX.set(XX, CX)), RX) {
        if (RX.startsWith("blob:") || RX.startsWith("data:")) return RX
      } else RX = "";
      return CX.setAttribute("href", RX), CX.href
    }

    function RR(XX, RX, CX, fX) {
      return fX ? "src" === CX || "href" === CX && ("use" !== RX || "#" !== fX[0]) || "xlink:href" === CX && "#" !== fX[0] || "background" === CX && ["table", "td", "th"].includes(RX) ? tX(XX, fX) : "srcset" === CX ? function(XX, RX) {
        if ("" === RX.trim()) return RX;
        let CX = 0;

        function fX(XX) {
          let fX;
          const aX = XX.exec(RX.substring(CX));
          return aX ? (fX = aX[0], CX += fX.length, fX) : ""
        }
        const aX = [];
        for (; fX(gX), !(CX >= RX.length);) {
          let nX = fX(OX);
          if ("," === nX.slice(-1)) nX = tX(XX, nX.substring(0, nX.length - 1)), aX.push(nX);
          else {
            let fX = "";
            nX = tX(XX, nX);
            let AX = !1;
            for (;;) {
              const XX = RX.charAt(CX);
              if ("" === XX) {
                aX.push((nX + fX).trim());
                break
              }
              if (AX) ")" === XX && (AX = !1);
              else {
                if ("," === XX) {
                  CX += 1, aX.push((nX + fX).trim());
                  break
                }
                "(" === XX && (AX = !0)
              }
              fX += XX, CX += 1
            }
          }
        }
        return aX.join(", ")
      }(XX, fX) : "style" === CX ? mX(fX, XR(XX)) : "object" === RX && "data" === CX ? tX(XX, fX) : fX : fX
    }

    function CR(XX, RX, CX) {
      return ["video", "audio"].includes(XX) && "autoplay" === BX(RX)
    }

    function fR(XX, RX, CX) {
      if (!XX) return !1;
      if (XX.nodeType !== XX.ELEMENT_NODE) return !!CX && fR(TX.parentNode(XX), RX, CX);
      for (let fX = XX.classList.length; fX--;) {
        const CX = XX.classList[fX];
        if (RX.test(CX)) return !0
      }
      return !!CX && fR(TX.parentNode(XX), RX, CX)
    }

    function aR(XX, RX, CX, fX) {
      let aX;
      if (uX(XX)) {
        if (aX = XX, !TX.childNodes(aX).length) return !1
      } else {
        if (null === TX.parentElement(XX)) return !1;
        aX = TX.parentElement(XX)
      }
      try {
        if ("string" === typeof RX) {
          if (fX) {
            if (aX.closest(`.${RX}`)) return !0
          } else if (aX.classList.contains(RX)) return !0
        } else if (fR(aX, RX, fX)) return !0;
        if (CX)
          if (fX) {
            if (aX.closest(CX)) return !0
          } else if (aX.matches(CX)) return !0
      } catch (nX) {}
      return !1
    }

    function nR(XX, RX) {
      const {
        doc: CX,
        mirror: fX,
        blockClass: aX,
        blockSelector: nX,
        needsMask: AX,
        inlineStylesheet: oX,
        maskInputOptions: LX = {},
        maskTextFn: cX,
        maskInputFn: dX,
        dataURLOptions: hX = {},
        inlineImages: PX,
        recordCanvas: GX,
        keepIframeSrcFn: NX,
        newlyAddedElement: eX = !1,
        cssCaptured: bX = !1
      } = RX, QX = function(XX, RX) {
        if (!RX.hasNode(XX)) return;
        const CX = RX.getId(XX);
        return 1 === CX ? void 0 : CX
      }(CX, fX);
      switch (XX.nodeType) {
        case XX.DOCUMENT_NODE:
          return "CSS1Compat" !== XX.compatMode ? {
            type: iX.Document,
            childNodes: [],
            compatMode: XX.compatMode
          } : {
            type: iX.Document,
            childNodes: []
          };
        case XX.DOCUMENT_TYPE_NODE:
          return {
            type: iX.DocumentType, name: XX.name, publicId: XX.publicId, systemId: XX.systemId, rootId: QX
          };
        case XX.ELEMENT_NODE:
          return function(XX, RX) {
            const {
              doc: CX,
              blockClass: fX,
              blockSelector: aX,
              inlineStylesheet: nX,
              maskInputOptions: AX = {},
              maskInputFn: oX,
              dataURLOptions: LX = {},
              inlineImages: cX,
              recordCanvas: dX,
              keepIframeSrcFn: hX,
              newlyAddedElement: PX = !1,
              rootId: GX
            } = RX, NX = function(XX, RX, CX) {
              try {
                if ("string" === typeof RX) {
                  if (XX.classList.contains(RX)) return !0
                } else
                  for (let CX = XX.classList.length; CX--;) {
                    const fX = XX.classList[CX];
                    if (RX.test(fX)) return !0
                  }
                if (CX) return XX.matches(CX)
              } catch (fX) {}
              return !1
            }(XX, fX, aX), eX = function(XX) {
              if (XX instanceof HTMLFormElement) return "form";
              const RX = BX(XX.tagName);
              return IX.test(RX) ? "div" : RX
            }(XX);
            let bX = {};
            const QX = XX.attributes.length;
            for (let iX = 0; iX < QX; iX++) {
              const RX = XX.attributes[iX];
              CR(eX, RX.name, RX.value) || (bX[RX.name] = RR(CX, eX, BX(RX.name), RX.value))
            }
            if ("link" === eX && nX) {
              const RX = Array.from(CX.styleSheets).find((RX => RX.href === XX.href));
              let fX = null;
              RX && (fX = zX(RX)), fX && (delete bX.rel, delete bX.href, bX._cssText = fX)
            }
            if ("style" === eX && XX.sheet) {
              let RX = zX(XX.sheet);
              RX && (XX.childNodes.length > 1 && (RX = YX(RX, XX)), bX._cssText = RX)
            }
            if (["input", "textarea", "select"].includes(eX)) {
              const RX = XX.value,
                CX = XX.checked;
              "radio" !== bX.type && "checkbox" !== bX.type && "submit" !== bX.type && "button" !== bX.type && RX ? bX.value = pX({
                element: XX,
                type: MX(XX),
                tagName: eX,
                value: RX,
                maskInputOptions: AX,
                maskInputFn: oX
              }) : CX && (bX.checked = CX)
            }
            "option" === eX && (XX.selected && !AX.select ? bX.selected = !0 : delete bX.selected);
            "dialog" === eX && XX.open && (bX.rr_open_mode = XX.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === eX && dX)
              if ("2d" === XX.__context)(function(XX) {
                const RX = XX.getContext("2d");
                if (!RX) return !0;
                for (let CX = 0; CX < XX.width; CX += 50)
                  for (let fX = 0; fX < XX.height; fX += 50) {
                    const aX = RX.getImageData,
                      nX = VX in aX ? aX[VX] : aX;
                    if (new Uint32Array(nX.call(RX, CX, fX, Math.min(50, XX.width - CX), Math.min(50, XX.height - fX)).data.buffer).some((XX => 0 !== XX))) return !1
                  }
                return !0
              })(XX) || (bX.rr_dataURL = XX.toDataURL(LX.type, LX.quality));
              else if (!("__context" in XX)) {
              const RX = XX.toDataURL(LX.type, LX.quality),
                fX = CX.createElement("canvas");
              fX.width = XX.width, fX.height = XX.height;
              RX !== fX.toDataURL(LX.type, LX.quality) && (bX.rr_dataURL = RX)
            }
            if ("img" === eX && cX) {
              HX || (HX = CX.createElement("canvas"), sX = HX.getContext("2d"));
              const RX = XX,
                fX = RX.currentSrc || RX.getAttribute("src") || "<unknown-src>",
                aX = RX.crossOrigin,
                nX = () => {
                  RX.removeEventListener("load", nX);
                  try {
                    HX.width = RX.naturalWidth, HX.height = RX.naturalHeight, sX.drawImage(RX, 0, 0), bX.rr_dataURL = HX.toDataURL(LX.type, LX.quality)
                  } catch (XX) {
                    if ("anonymous" !== RX.crossOrigin) return RX.crossOrigin = "anonymous", void(RX.complete && 0 !== RX.naturalWidth ? nX() : RX.addEventListener("load", nX));
                    console.warn(`Cannot inline img src=${fX}! Error: ${XX}`)
                  }
                  "anonymous" === RX.crossOrigin && (aX ? bX.crossOrigin = aX : RX.removeAttribute("crossorigin"))
                };
              RX.complete && 0 !== RX.naturalWidth ? nX() : RX.addEventListener("load", nX)
            }
            if (["audio", "video"].includes(eX)) {
              const RX = bX;
              RX.rr_mediaState = XX.paused ? "paused" : "played", RX.rr_mediaCurrentTime = XX.currentTime, RX.rr_mediaPlaybackRate = XX.playbackRate, RX.rr_mediaMuted = XX.muted, RX.rr_mediaLoop = XX.loop, RX.rr_mediaVolume = XX.volume
            }
            PX || (XX.scrollLeft && (bX.rr_scrollLeft = XX.scrollLeft), XX.scrollTop && (bX.rr_scrollTop = XX.scrollTop));
            if (NX) {
              const {
                width: RX,
                height: CX
              } = XX.getBoundingClientRect();
              bX = {
                class: bX.class,
                rr_width: `${RX}px`,
                rr_height: `${CX}px`
              }
            }
            "iframe" !== eX || hX(bX.src) || (XX.contentDocument || (bX.rr_src = bX.src), delete bX.src);
            let TX;
            try {
              customElements.get(eX) && (TX = !0)
            } catch (uX) {}
            return {
              type: iX.Element,
              tagName: eX,
              attributes: bX,
              childNodes: [],
              isSVG: rX(XX) || void 0,
              needBlock: NX,
              rootId: GX,
              isCustom: TX
            }
          }(XX, {
            doc: CX,
            blockClass: aX,
            blockSelector: nX,
            inlineStylesheet: oX,
            maskInputOptions: LX,
            maskInputFn: dX,
            dataURLOptions: hX,
            inlineImages: PX,
            recordCanvas: GX,
            keepIframeSrcFn: NX,
            newlyAddedElement: eX,
            rootId: QX
          });
        case XX.TEXT_NODE:
          return function(XX, RX) {
            const {
              needsMask: CX,
              maskTextFn: fX,
              rootId: aX,
              cssCaptured: nX
            } = RX, AX = TX.parentNode(XX), oX = AX && AX.tagName;
            let LX = "";
            const cX = "STYLE" === oX || void 0,
              dX = "SCRIPT" === oX || void 0;
            dX ? LX = "SCRIPT_PLACEHOLDER" : nX || (LX = TX.textContent(XX), cX && LX && (LX = mX(LX, XR(RX.doc))));
            !cX && !dX && LX && CX && (LX = fX ? fX(LX, TX.parentElement(XX)) : LX.replace(/[\S]/g, "*"));
            return {
              type: iX.Text,
              textContent: LX || "",
              rootId: aX
            }
          }(XX, {
            doc: CX,
            needsMask: AX,
            maskTextFn: cX,
            rootId: QX,
            cssCaptured: bX
          });
        case XX.CDATA_SECTION_NODE:
          return {
            type: iX.CDATA, textContent: "", rootId: QX
          };
        case XX.COMMENT_NODE:
          return {
            type: iX.Comment, textContent: TX.textContent(XX) || "", rootId: QX
          };
        default:
          return !1
      }
    }

    function AR(XX) {
      return void 0 === XX || null === XX ? "" : XX.toLowerCase()
    }

    function oR(XX) {
      return !0 === XX || "all" === XX ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === XX,
        headMetaDescKeywords: "all" === XX,
        headTitleMutations: "all" === XX
      } : XX || {}
    }

    function iR(XX, RX) {
      const {
        doc: CX,
        mirror: fX,
        blockClass: aX,
        blockSelector: nX,
        maskTextClass: AX,
        maskTextSelector: oX,
        skipChild: LX = !1,
        inlineStylesheet: cX = !0,
        maskInputOptions: dX = {},
        maskTextFn: hX,
        maskInputFn: PX,
        slimDOMOptions: GX,
        dataURLOptions: NX = {},
        inlineImages: eX = !1,
        recordCanvas: bX = !1,
        onSerialize: QX,
        onIframeLoad: zX,
        iframeLoadTimeout: WX = 5e3,
        onStylesheetLoad: ZX,
        stylesheetLoadTimeout: JX = 5e3,
        keepIframeSrcFn: pX = () => !1,
        newlyAddedElement: BX = !1,
        cssCaptured: VX = !1
      } = RX;
      let {
        needsMask: MX
      } = RX, {
        preserveWhiteSpace: FX = !0
      } = RX;
      if (!MX) {
        MX = aR(XX, AX, oX, void 0 === MX)
      }
      const xX = nR(XX, {
        doc: CX,
        mirror: fX,
        blockClass: aX,
        blockSelector: nX,
        needsMask: MX,
        inlineStylesheet: cX,
        maskInputOptions: dX,
        maskTextFn: hX,
        maskInputFn: PX,
        dataURLOptions: NX,
        inlineImages: eX,
        recordCanvas: bX,
        keepIframeSrcFn: pX,
        newlyAddedElement: BX,
        cssCaptured: VX
      });
      if (!xX) return console.warn(XX, "not serialized"), null;
      let yX;
      yX = fX.hasNode(XX) ? fX.getId(XX) : function(XX, RX) {
        if (RX.comment && XX.type === iX.Comment) return !0;
        if (XX.type === iX.Element) {
          if (RX.script && ("script" === XX.tagName || "link" === XX.tagName && ("preload" === XX.attributes.rel && "script" === XX.attributes.as || "modulepreload" === XX.attributes.rel) || "link" === XX.tagName && "prefetch" === XX.attributes.rel && "string" === typeof XX.attributes.href && "js" === UX(XX.attributes.href))) return !0;
          if (RX.headFavicon && ("link" === XX.tagName && "shortcut icon" === XX.attributes.rel || "meta" === XX.tagName && (AR(XX.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === AR(XX.attributes.name) || "icon" === AR(XX.attributes.rel) || "apple-touch-icon" === AR(XX.attributes.rel) || "shortcut icon" === AR(XX.attributes.rel)))) return !0;
          if ("meta" === XX.tagName) {
            if (RX.headMetaDescKeywords && AR(XX.attributes.name).match(/^description|keywords$/)) return !0;
            if (RX.headMetaSocial && (AR(XX.attributes.property).match(/^(og|twitter|fb):/) || AR(XX.attributes.name).match(/^(og|twitter):/) || "pinterest" === AR(XX.attributes.name))) return !0;
            if (RX.headMetaRobots && ("robots" === AR(XX.attributes.name) || "googlebot" === AR(XX.attributes.name) || "bingbot" === AR(XX.attributes.name))) return !0;
            if (RX.headMetaHttpEquiv && void 0 !== XX.attributes["http-equiv"]) return !0;
            if (RX.headMetaAuthorship && ("author" === AR(XX.attributes.name) || "generator" === AR(XX.attributes.name) || "framework" === AR(XX.attributes.name) || "publisher" === AR(XX.attributes.name) || "progid" === AR(XX.attributes.name) || AR(XX.attributes.property).match(/^article:/) || AR(XX.attributes.property).match(/^product:/))) return !0;
            if (RX.headMetaVerification && ("google-site-verification" === AR(XX.attributes.name) || "yandex-verification" === AR(XX.attributes.name) || "csrf-token" === AR(XX.attributes.name) || "p:domain_verify" === AR(XX.attributes.name) || "verify-v1" === AR(XX.attributes.name) || "verification" === AR(XX.attributes.name) || "shopify-checkout-api-token" === AR(XX.attributes.name))) return !0
          }
        }
        return !1
      }(xX, GX) || !FX && xX.type === iX.Text && !xX.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wX();
      const kX = Object.assign(xX, {
        id: yX
      });
      if (fX.add(XX, kX), -2 === yX) return null;
      QX && QX(XX);
      let mX = !LX;
      if (kX.type === iX.Element) {
        mX = mX && !kX.needBlock, delete kX.needBlock;
        const RX = TX.shadowRoot(XX);
        RX && SX(RX) && (kX.isShadowHost = !0)
      }
      if ((kX.type === iX.Document || kX.type === iX.Element) && mX) {
        GX.headWhitespace && kX.type === iX.Element && "head" === kX.tagName && (FX = !1);
        const RX = {
          doc: CX,
          mirror: fX,
          blockClass: aX,
          blockSelector: nX,
          needsMask: MX,
          maskTextClass: AX,
          maskTextSelector: oX,
          skipChild: LX,
          inlineStylesheet: cX,
          maskInputOptions: dX,
          maskTextFn: hX,
          maskInputFn: PX,
          slimDOMOptions: GX,
          dataURLOptions: NX,
          inlineImages: eX,
          recordCanvas: bX,
          preserveWhiteSpace: FX,
          onSerialize: QX,
          onIframeLoad: zX,
          iframeLoadTimeout: WX,
          onStylesheetLoad: ZX,
          stylesheetLoadTimeout: JX,
          keepIframeSrcFn: pX,
          cssCaptured: !1
        };
        if (kX.type === iX.Element && "textarea" === kX.tagName && void 0 !== kX.attributes.value);
        else {
          kX.type === iX.Element && void 0 !== kX.attributes._cssText && "string" === typeof kX.attributes._cssText && (RX.cssCaptured = !0);
          for (const CX of Array.from(TX.childNodes(XX))) {
            const XX = iR(CX, RX);
            XX && kX.childNodes.push(XX)
          }
        }
        let jX = null;
        if (uX(XX) && (jX = TX.shadowRoot(XX)))
          for (const XX of Array.from(TX.childNodes(jX))) {
            const CX = iR(XX, RX);
            CX && (SX(jX) && (CX.isShadow = !0), kX.childNodes.push(CX))
          }
      }
      const vX = TX.parentNode(XX);
      return vX && jX(vX) && SX(vX) && (kX.isShadow = !0), kX.type === iX.Element && "iframe" === kX.tagName && function(XX, RX, CX) {
        const fX = XX.contentWindow;
        if (!fX) return;
        let aX, nX = !1;
        try {
          aX = fX.document.readyState
        } catch (oX) {
          return
        }
        if ("complete" !== aX) {
          const fX = setTimeout((() => {
            nX || (RX(), nX = !0)
          }), CX);
          return void XX.addEventListener("load", (() => {
            clearTimeout(fX), nX = !0, RX()
          }))
        }
        const AX = "about:blank";
        if (fX.location.href !== AX || XX.src === AX || "" === XX.src) return setTimeout(RX, 0), XX.addEventListener("load", RX);
        XX.addEventListener("load", RX)
      }(XX, (() => {
        const RX = XX.contentDocument;
        if (RX && zX) {
          const CX = iR(RX, {
            doc: RX,
            mirror: fX,
            blockClass: aX,
            blockSelector: nX,
            needsMask: MX,
            maskTextClass: AX,
            maskTextSelector: oX,
            skipChild: !1,
            inlineStylesheet: cX,
            maskInputOptions: dX,
            maskTextFn: hX,
            maskInputFn: PX,
            slimDOMOptions: GX,
            dataURLOptions: NX,
            inlineImages: eX,
            recordCanvas: bX,
            preserveWhiteSpace: FX,
            onSerialize: QX,
            onIframeLoad: zX,
            iframeLoadTimeout: WX,
            onStylesheetLoad: ZX,
            stylesheetLoadTimeout: JX,
            keepIframeSrcFn: pX
          });
          CX && zX(XX, CX)
        }
      }), WX), kX.type === iX.Element && "link" === kX.tagName && "string" === typeof kX.attributes.rel && ("stylesheet" === kX.attributes.rel || "preload" === kX.attributes.rel && "string" === typeof kX.attributes.href && "css" === UX(kX.attributes.href)) && function(XX, RX, CX) {
        let fX, aX = !1;
        try {
          fX = XX.sheet
        } catch (AX) {
          return
        }
        if (fX) return;
        const nX = setTimeout((() => {
          aX || (RX(), aX = !0)
        }), CX);
        XX.addEventListener("load", (() => {
          clearTimeout(nX), aX = !0, RX()
        }))
      }(XX, (() => {
        if (ZX) {
          const RX = iR(XX, {
            doc: CX,
            mirror: fX,
            blockClass: aX,
            blockSelector: nX,
            needsMask: MX,
            maskTextClass: AX,
            maskTextSelector: oX,
            skipChild: !1,
            inlineStylesheet: cX,
            maskInputOptions: dX,
            maskTextFn: hX,
            maskInputFn: PX,
            slimDOMOptions: GX,
            dataURLOptions: NX,
            inlineImages: eX,
            recordCanvas: bX,
            preserveWhiteSpace: FX,
            onSerialize: QX,
            onIframeLoad: zX,
            iframeLoadTimeout: WX,
            onStylesheetLoad: ZX,
            stylesheetLoadTimeout: JX,
            keepIframeSrcFn: pX
          });
          RX && ZX(XX, RX)
        }
      }), JX), kX
    }
    const LR = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      cR = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(XX) {
            XX.params.match(LR) && (XX.params = XX.params.replace(LR, "$1-$2"))
          }
        })
      },
      dR = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const XX = [];
          return {
            Rule: function(RX) {
              -1 === XX.indexOf(RX) && (XX.push(RX), RX.selectors.forEach((function(XX) {
                XX.includes(":hover") && (RX.selector += ",\n" + XX.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function hR(XX) {
      return XX && XX.__esModule && Object.prototype.hasOwnProperty.call(XX, "default") ? XX.default : XX
    }

    function PR(XX) {
      if (XX.__esModule) return XX;
      var RX = XX.default;
      if ("function" == typeof RX) {
        var CX = function XX() {
          return this instanceof XX ? Reflect.construct(RX, arguments, this.constructor) : RX.apply(this, arguments)
        };
        CX.prototype = RX.prototype
      } else CX = {};
      return Object.defineProperty(CX, "__esModule", {
        value: !0
      }), Object.keys(XX).forEach((function(RX) {
        var fX = Object.getOwnPropertyDescriptor(XX, RX);
        Object.defineProperty(CX, RX, fX.get ? fX : {
          enumerable: !0,
          get: function() {
            return XX[RX]
          }
        })
      })), CX
    }
    var GR, NR = {
      exports: {}
    };

    function eR() {
      if (GR) return NR.exports;
      GR = 1;
      var XX = String,
        RX = function() {
          return {
            isColorSupported: !1,
            reset: XX,
            bold: XX,
            dim: XX,
            italic: XX,
            underline: XX,
            inverse: XX,
            hidden: XX,
            strikethrough: XX,
            black: XX,
            red: XX,
            green: XX,
            yellow: XX,
            blue: XX,
            magenta: XX,
            cyan: XX,
            white: XX,
            gray: XX,
            bgBlack: XX,
            bgRed: XX,
            bgGreen: XX,
            bgYellow: XX,
            bgBlue: XX,
            bgMagenta: XX,
            bgCyan: XX,
            bgWhite: XX
          }
        };
      return NR.exports = RX(), NR.exports.createColors = RX, NR.exports
    }
    const bR = PR(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var QR, TR;

    function uR() {
      if (TR) return QR;
      TR = 1;
      let XX = eR(),
        RX = bR;
      class CX extends Error {
        constructor(XX, RX, fX, aX, nX, AX) {
          super(XX), this.name = "CssSyntaxError", this.reason = XX, nX && (this.file = nX), aX && (this.source = aX), AX && (this.plugin = AX), "undefined" !== typeof RX && "undefined" !== typeof fX && ("number" === typeof RX ? (this.line = RX, this.column = fX) : (this.line = RX.line, this.column = RX.column, this.endLine = fX.line, this.endColumn = fX.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, CX)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(CX) {
          if (!this.source) return "";
          let fX = this.source;
          null == CX && (CX = XX.isColorSupported), RX && CX && (fX = RX(fX));
          let aX, nX, AX = fX.split(/\r?\n/),
            oX = Math.max(this.line - 3, 0),
            iX = Math.min(this.line + 2, AX.length),
            LX = String(iX).length;
          if (CX) {
            let {
              bold: RX,
              gray: CX,
              red: fX
            } = XX.createColors(!0);
            aX = XX => RX(fX(XX)), nX = XX => CX(XX)
          } else aX = nX = XX => XX;
          return AX.slice(oX, iX).map(((XX, RX) => {
            let CX = oX + 1 + RX,
              fX = " " + (" " + CX).slice(-LX) + " | ";
            if (CX === this.line) {
              let RX = nX(fX.replace(/\d/g, " ")) + XX.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aX(">") + nX(fX) + XX + "\n " + RX + aX("^")
            }
            return " " + nX(fX) + XX
          })).join("\n")
        }
        toString() {
          let XX = this.showSourceCode();
          return XX && (XX = "\n\n" + XX + "\n"), this.name + ": " + this.message + XX
        }
      }
      return QR = CX, CX.default = CX, QR
    }
    var jR, SR, zR, WR, ZR, JR, pR, BR, VR, MR, UR, FR, xR, yR, kR, mR, vR, KR, qR, lR, YR, DR, IR, wR, HR, sR, OR, gR, ER, tR, rR, XC, RC, CC, fC, aC, nC, AC, oC, iC, LC, cC, dC, hC, PC, GC, NC, eC, bC, QC, TC, uC, jC, SC = {};

    function zC() {
      return jR || (jR = 1, SC.isClean = Symbol("isClean"), SC.my = Symbol("my")), SC
    }

    function WC() {
      if (zR) return SR;
      zR = 1;
      const XX = {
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
      class RX {
        constructor(XX) {
          this.builder = XX
        }
        atrule(XX, RX) {
          let CX = "@" + XX.name,
            fX = XX.params ? this.rawValue(XX, "params") : "";
          if ("undefined" !== typeof XX.raws.afterName ? CX += XX.raws.afterName : fX && (CX += " "), XX.nodes) this.block(XX, CX + fX);
          else {
            let aX = (XX.raws.between || "") + (RX ? ";" : "");
            this.builder(CX + fX + aX, XX)
          }
        }
        beforeAfter(XX, RX) {
          let CX;
          CX = "decl" === XX.type ? this.raw(XX, null, "beforeDecl") : "comment" === XX.type ? this.raw(XX, null, "beforeComment") : "before" === RX ? this.raw(XX, null, "beforeRule") : this.raw(XX, null, "beforeClose");
          let fX = XX.parent,
            aX = 0;
          for (; fX && "root" !== fX.type;) aX += 1, fX = fX.parent;
          if (CX.includes("\n")) {
            let RX = this.raw(XX, null, "indent");
            if (RX.length)
              for (let XX = 0; XX < aX; XX++) CX += RX
          }
          return CX
        }
        block(XX, RX) {
          let CX, fX = this.raw(XX, "between", "beforeOpen");
          this.builder(RX + fX + "{", XX, "start"), XX.nodes && XX.nodes.length ? (this.body(XX), CX = this.raw(XX, "after")) : CX = this.raw(XX, "after", "emptyBody"), CX && this.builder(CX), this.builder("}", XX, "end")
        }
        body(XX) {
          let RX = XX.nodes.length - 1;
          for (; RX > 0 && "comment" === XX.nodes[RX].type;) RX -= 1;
          let CX = this.raw(XX, "semicolon");
          for (let fX = 0; fX < XX.nodes.length; fX++) {
            let aX = XX.nodes[fX],
              nX = this.raw(aX, "before");
            nX && this.builder(nX), this.stringify(aX, RX !== fX || CX)
          }
        }
        comment(XX) {
          let RX = this.raw(XX, "left", "commentLeft"),
            CX = this.raw(XX, "right", "commentRight");
          this.builder("/*" + RX + XX.text + CX + "*/", XX)
        }
        decl(XX, RX) {
          let CX = this.raw(XX, "between", "colon"),
            fX = XX.prop + CX + this.rawValue(XX, "value");
          XX.important && (fX += XX.raws.important || " !important"), RX && (fX += ";"), this.builder(fX, XX)
        }
        document(XX) {
          this.body(XX)
        }
        raw(RX, CX, fX) {
          let aX;
          if (fX || (fX = CX), CX && (aX = RX.raws[CX], "undefined" !== typeof aX)) return aX;
          let nX = RX.parent;
          if ("before" === fX) {
            if (!nX || "root" === nX.type && nX.first === RX) return "";
            if (nX && "document" === nX.type) return ""
          }
          if (!nX) return XX[fX];
          let AX = RX.root();
          if (AX.rawCache || (AX.rawCache = {}), "undefined" !== typeof AX.rawCache[fX]) return AX.rawCache[fX];
          if ("before" === fX || "after" === fX) return this.beforeAfter(RX, fX);
          {
            let XX = "raw" + ((oX = fX)[0].toUpperCase() + oX.slice(1));
            this[XX] ? aX = this[XX](AX, RX) : AX.walk((XX => {
              if (aX = XX.raws[CX], "undefined" !== typeof aX) return !1
            }))
          }
          var oX;
          return "undefined" === typeof aX && (aX = XX[fX]), AX.rawCache[fX] = aX, aX
        }
        rawBeforeClose(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && XX.nodes.length > 0 && "undefined" !== typeof XX.raws.after) return RX = XX.raws.after, RX.includes("\n") && (RX = RX.replace(/[^\n]+$/, "")), !1
          })), RX && (RX = RX.replace(/\S/g, "")), RX
        }
        rawBeforeComment(XX, RX) {
          let CX;
          return XX.walkComments((XX => {
            if ("undefined" !== typeof XX.raws.before) return CX = XX.raws.before, CX.includes("\n") && (CX = CX.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof CX ? CX = this.raw(RX, null, "beforeDecl") : CX && (CX = CX.replace(/\S/g, "")), CX
        }
        rawBeforeDecl(XX, RX) {
          let CX;
          return XX.walkDecls((XX => {
            if ("undefined" !== typeof XX.raws.before) return CX = XX.raws.before, CX.includes("\n") && (CX = CX.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof CX ? CX = this.raw(RX, null, "beforeRule") : CX && (CX = CX.replace(/\S/g, "")), CX
        }
        rawBeforeOpen(XX) {
          let RX;
          return XX.walk((XX => {
            if ("decl" !== XX.type && (RX = XX.raws.between, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawBeforeRule(XX) {
          let RX;
          return XX.walk((CX => {
            if (CX.nodes && (CX.parent !== XX || XX.first !== CX) && "undefined" !== typeof CX.raws.before) return RX = CX.raws.before, RX.includes("\n") && (RX = RX.replace(/[^\n]+$/, "")), !1
          })), RX && (RX = RX.replace(/\S/g, "")), RX
        }
        rawColon(XX) {
          let RX;
          return XX.walkDecls((XX => {
            if ("undefined" !== typeof XX.raws.between) return RX = XX.raws.between.replace(/[^\s:]/g, ""), !1
          })), RX
        }
        rawEmptyBody(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && 0 === XX.nodes.length && (RX = XX.raws.after, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawIndent(XX) {
          if (XX.raws.indent) return XX.raws.indent;
          let RX;
          return XX.walk((CX => {
            let fX = CX.parent;
            if (fX && fX !== XX && fX.parent && fX.parent === XX && "undefined" !== typeof CX.raws.before) {
              let XX = CX.raws.before.split("\n");
              return RX = XX[XX.length - 1], RX = RX.replace(/\S/g, ""), !1
            }
          })), RX
        }
        rawSemicolon(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && XX.nodes.length && "decl" === XX.last.type && (RX = XX.raws.semicolon, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawValue(XX, RX) {
          let CX = XX[RX],
            fX = XX.raws[RX];
          return fX && fX.value === CX ? fX.raw : CX
        }
        root(XX) {
          this.body(XX), XX.raws.after && this.builder(XX.raws.after)
        }
        rule(XX) {
          this.block(XX, this.rawValue(XX, "selector")), XX.raws.ownSemicolon && this.builder(XX.raws.ownSemicolon, XX, "end")
        }
        stringify(XX, RX) {
          if (!this[XX.type]) throw new Error("Unknown AST node type " + XX.type + ". Maybe you need to change PostCSS stringifier.");
          this[XX.type](XX, RX)
        }
      }
      return SR = RX, RX.default = RX, SR
    }

    function ZC() {
      if (ZR) return WR;
      ZR = 1;
      let XX = WC();

      function RX(RX, CX) {
        new XX(CX).stringify(RX)
      }
      return WR = RX, RX.default = RX, WR
    }

    function JC() {
      if (pR) return JR;
      pR = 1;
      let {
        isClean: XX,
        my: RX
      } = zC(), CX = uR(), fX = WC(), aX = ZC();

      function nX(XX, RX) {
        let CX = new XX.constructor;
        for (let fX in XX) {
          if (!Object.prototype.hasOwnProperty.call(XX, fX)) continue;
          if ("proxyCache" === fX) continue;
          let aX = XX[fX],
            AX = typeof aX;
          "parent" === fX && "object" === AX ? RX && (CX[fX] = RX) : "source" === fX ? CX[fX] = aX : Array.isArray(aX) ? CX[fX] = aX.map((XX => nX(XX, CX))) : ("object" === AX && null !== aX && (aX = nX(aX)), CX[fX] = aX)
        }
        return CX
      }
      class AX {
        constructor() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[XX] = !1, this[RX] = !0;
          for (let XX in CX)
            if ("nodes" === XX) {
              this.nodes = [];
              for (let RX of CX[XX]) "function" === typeof RX.clone ? this.append(RX.clone()) : this.append(RX)
            } else this[XX] = CX[XX]
        }
        addToError(XX) {
          if (XX.postcssNode = this, XX.stack && this.source && /\n\s{4}at /.test(XX.stack)) {
            let RX = this.source;
            XX.stack = XX.stack.replace(/\n\s{4}at /, `$&${RX.input.from}:${RX.start.line}:${RX.start.column}$&`)
          }
          return XX
        }
        after(XX) {
          return this.parent.insertAfter(this, XX), this
        }
        assign() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let RX in XX) this[RX] = XX[RX];
          return this
        }
        before(XX) {
          return this.parent.insertBefore(this, XX), this
        }
        cleanRaws(XX) {
          delete this.raws.before, delete this.raws.after, XX || delete this.raws.between
        }
        clone() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = nX(this);
          for (let CX in XX) RX[CX] = XX[CX];
          return RX
        }
        cloneAfter() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = this.clone(XX);
          return this.parent.insertAfter(this, RX), RX
        }
        cloneBefore() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = this.clone(XX);
          return this.parent.insertBefore(this, RX), RX
        }
        error(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: CX,
              start: fX
            } = this.rangeBy(RX);
            return this.source.input.error(XX, {
              column: fX.column,
              line: fX.line
            }, {
              column: CX.column,
              line: CX.line
            }, RX)
          }
          return new CX(XX)
        }
        getProxyProcessor() {
          return {
            get: (XX, RX) => "proxyOf" === RX ? XX : "root" === RX ? () => XX.root().toProxy() : XX[RX],
            set: (XX, RX, CX) => (XX[RX] === CX || (XX[RX] = CX, "prop" !== RX && "value" !== RX && "name" !== RX && "params" !== RX && "important" !== RX && "text" !== RX || XX.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[XX]) {
            this[XX] = !1;
            let RX = this;
            for (; RX = RX.parent;) RX[XX] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let XX = this.parent.index(this);
          return this.parent.nodes[XX + 1]
        }
        positionBy(XX, RX) {
          let CX = this.source.start;
          if (XX.index) CX = this.positionInside(XX.index, RX);
          else if (XX.word) {
            let fX = (RX = this.toString()).indexOf(XX.word); - 1 !== fX && (CX = this.positionInside(fX, RX))
          }
          return CX
        }
        positionInside(XX, RX) {
          let CX = RX || this.toString(),
            fX = this.source.start.column,
            aX = this.source.start.line;
          for (let nX = 0; nX < XX; nX++) "\n" === CX[nX] ? (fX = 1, aX += 1) : fX += 1;
          return {
            column: fX,
            line: aX
          }
        }
        prev() {
          if (!this.parent) return;
          let XX = this.parent.index(this);
          return this.parent.nodes[XX - 1]
        }
        rangeBy(XX) {
          let RX = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            CX = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: RX.column + 1,
              line: RX.line
            };
          if (XX.word) {
            let fX = this.toString(),
              aX = fX.indexOf(XX.word); - 1 !== aX && (RX = this.positionInside(aX, fX), CX = this.positionInside(aX + XX.word.length, fX))
          } else XX.start ? RX = {
            column: XX.start.column,
            line: XX.start.line
          } : XX.index && (RX = this.positionInside(XX.index)), XX.end ? CX = {
            column: XX.end.column,
            line: XX.end.line
          } : "number" === typeof XX.endIndex ? CX = this.positionInside(XX.endIndex) : XX.index && (CX = this.positionInside(XX.index + 1));
          return (CX.line < RX.line || CX.line === RX.line && CX.column <= RX.column) && (CX = {
            column: RX.column + 1,
            line: RX.line
          }), {
            end: CX,
            start: RX
          }
        }
        raw(XX, RX) {
          return (new fX).raw(this, XX, RX)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let fX = this,
              aX = !1;
            for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
            for (let XX of RX) XX === this ? aX = !0 : aX ? (this.parent.insertAfter(fX, XX), fX = XX) : this.parent.insertBefore(fX, XX);
            aX || this.remove()
          }
          return this
        }
        root() {
          let XX = this;
          for (; XX.parent && "document" !== XX.parent.type;) XX = XX.parent;
          return XX
        }
        toJSON(XX, RX) {
          let CX = {},
            fX = null == RX;
          RX = RX || new Map;
          let aX = 0;
          for (let nX in this) {
            if (!Object.prototype.hasOwnProperty.call(this, nX)) continue;
            if ("parent" === nX || "proxyCache" === nX) continue;
            let XX = this[nX];
            if (Array.isArray(XX)) CX[nX] = XX.map((XX => "object" === typeof XX && XX.toJSON ? XX.toJSON(null, RX) : XX));
            else if ("object" === typeof XX && XX.toJSON) CX[nX] = XX.toJSON(null, RX);
            else if ("source" === nX) {
              let fX = RX.get(XX.input);
              null == fX && (fX = aX, RX.set(XX.input, aX), aX++), CX[nX] = {
                end: XX.end,
                inputId: fX,
                start: XX.start
              }
            } else CX[nX] = XX
          }
          return fX && (CX.inputs = [...RX.keys()].map((XX => XX.toJSON()))), CX
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aX;
          XX.stringify && (XX = XX.stringify);
          let RX = "";
          return XX(this, (XX => {
            RX += XX
          })), RX
        }
        warn(XX, RX, CX) {
          let fX = {
            node: this
          };
          for (let aX in CX) fX[aX] = CX[aX];
          return XX.warn(RX, fX)
        }
        get proxyOf() {
          return this
        }
      }
      return JR = AX, AX.default = AX, JR
    }

    function pC() {
      if (VR) return BR;
      VR = 1;
      let XX = JC();
      class RX extends XX {
        constructor(XX) {
          XX && "undefined" !== typeof XX.value && "string" !== typeof XX.value && (XX = {
            ...XX,
            value: String(XX.value)
          }), super(XX), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return BR = RX, RX.default = RX, BR
    }

    function BC() {
      if (UR) return MR;
      UR = 1;
      return MR = {
        nanoid: function() {
          let XX = "",
            RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; RX--;) XX += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return XX
        },
        customAlphabet: function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let CX = "",
              fX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RX;
            for (; fX--;) CX += XX[Math.random() * XX.length | 0];
            return CX
          }
        }
      }, MR
    }

    function VC() {
      if (xR) return FR;
      xR = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bR, {
        existsSync: CX,
        readFileSync: fX
      } = bR, {
        dirname: aX,
        join: nX
      } = bR;
      class AX {
        constructor(XX, RX) {
          if (!1 === RX.map) return;
          this.loadAnnotation(XX), this.inline = this.startWith(this.annotation, "data:");
          let CX = RX.map ? RX.map.prev : void 0,
            fX = this.loadMap(RX.from, CX);
          !this.mapFile && RX.from && (this.mapFile = RX.from), this.mapFile && (this.root = aX(this.mapFile)), fX && (this.text = fX)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new XX(this.text)), this.consumerCache
        }
        decodeInline(XX) {
          if (/^data:application\/json;charset=utf-?8,/.test(XX) || /^data:application\/json,/.test(XX)) return decodeURIComponent(XX.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(XX) || /^data:application\/json;base64,/.test(XX)) return RX = XX.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(RX, "base64").toString() : window.atob(RX);
          var RX;
          let CX = XX.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + CX)
        }
        getAnnotationURL(XX) {
          return XX.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(XX) {
          return "object" === typeof XX && ("string" === typeof XX.mappings || "string" === typeof XX._mappings || Array.isArray(XX.sections))
        }
        loadAnnotation(XX) {
          let RX = XX.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!RX) return;
          let CX = XX.lastIndexOf(RX.pop()),
            fX = XX.indexOf("*/", CX);
          CX > -1 && fX > -1 && (this.annotation = this.getAnnotationURL(XX.substring(CX, fX)))
        }
        loadFile(XX) {
          if (this.root = aX(XX), CX(XX)) return this.mapFile = XX, fX(XX, "utf-8").toString().trim()
        }
        loadMap(CX, fX) {
          if (!1 === fX) return !1;
          if (fX) {
            if ("string" === typeof fX) return fX;
            if ("function" !== typeof fX) {
              if (fX instanceof XX) return RX.fromSourceMap(fX).toString();
              if (fX instanceof RX) return fX.toString();
              if (this.isMap(fX)) return JSON.stringify(fX);
              throw new Error("Unsupported previous source map format: " + fX.toString())
            } {
              let XX = fX(CX);
              if (XX) {
                let RX = this.loadFile(XX);
                if (!RX) throw new Error("Unable to load previous source map: " + XX.toString());
                return RX
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let XX = this.annotation;
              return CX && (XX = nX(aX(CX), XX)), this.loadFile(XX)
            }
          }
        }
        startWith(XX, RX) {
          return !!XX && XX.substr(0, RX.length) === RX
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return FR = AX, AX.default = AX, FR
    }

    function MC() {
      if (kR) return yR;
      kR = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bR, {
        fileURLToPath: CX,
        pathToFileURL: fX
      } = bR, {
        isAbsolute: aX,
        resolve: nX
      } = bR, {
        nanoid: AX
      } = BC(), oX = bR, iX = uR(), LX = VC(), cX = Symbol("fromOffsetCache"), dX = Boolean(XX && RX), hX = Boolean(nX && aX);
      class PX {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === XX || "undefined" === typeof XX || "object" === typeof XX && !XX.toString) throw new Error(`PostCSS received ${XX} instead of CSS string`);
          if (this.css = XX.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, RX.from && (!hX || /^\w+:\/\//.test(RX.from) || aX(RX.from) ? this.file = RX.from : this.file = nX(RX.from)), hX && dX) {
            let XX = new LX(this.css, RX);
            if (XX.text) {
              this.map = XX;
              let RX = XX.consumer().file;
              !this.file && RX && (this.file = this.mapResolve(RX))
            }
          }
          this.file || (this.id = "<input css " + AX(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(XX, RX, CX) {
          let aX, nX, AX, oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (RX && "object" === typeof RX) {
            let XX = RX,
              fX = CX;
            if ("number" === typeof XX.offset) {
              let fX = this.fromOffset(XX.offset);
              RX = fX.line, CX = fX.col
            } else RX = XX.line, CX = XX.column;
            if ("number" === typeof fX.offset) {
              let XX = this.fromOffset(fX.offset);
              nX = XX.line, AX = XX.col
            } else nX = fX.line, AX = fX.column
          } else if (!CX) {
            let XX = this.fromOffset(RX);
            RX = XX.line, CX = XX.col
          }
          let LX = this.origin(RX, CX, nX, AX);
          return aX = LX ? new iX(XX, void 0 === LX.endLine ? LX.line : {
            column: LX.column,
            line: LX.line
          }, void 0 === LX.endLine ? LX.column : {
            column: LX.endColumn,
            line: LX.endLine
          }, LX.source, LX.file, oX.plugin) : new iX(XX, void 0 === nX ? RX : {
            column: CX,
            line: RX
          }, void 0 === nX ? CX : {
            column: AX,
            line: nX
          }, this.css, this.file, oX.plugin), aX.input = {
            column: CX,
            endColumn: AX,
            endLine: nX,
            line: RX,
            source: this.css
          }, this.file && (fX && (aX.input.url = fX(this.file).toString()), aX.input.file = this.file), aX
        }
        fromOffset(XX) {
          let RX, CX;
          if (this[cX]) CX = this[cX];
          else {
            let XX = this.css.split("\n");
            CX = new Array(XX.length);
            let RX = 0;
            for (let fX = 0, aX = XX.length; fX < aX; fX++) CX[fX] = RX, RX += XX[fX].length + 1;
            this[cX] = CX
          }
          RX = CX[CX.length - 1];
          let fX = 0;
          if (XX >= RX) fX = CX.length - 1;
          else {
            let RX, aX = CX.length - 2;
            for (; fX < aX;)
              if (RX = fX + (aX - fX >> 1), XX < CX[RX]) aX = RX - 1;
              else {
                if (!(XX >= CX[RX + 1])) {
                  fX = RX;
                  break
                }
                fX = RX + 1
              }
          }
          return {
            col: XX - CX[fX] + 1,
            line: fX + 1
          }
        }
        mapResolve(XX) {
          return /^\w+:\/\//.test(XX) ? XX : nX(this.map.consumer().sourceRoot || this.map.root || ".", XX)
        }
        origin(XX, RX, nX, AX) {
          if (!this.map) return !1;
          let oX, iX, LX = this.map.consumer(),
            cX = LX.originalPositionFor({
              column: RX,
              line: XX
            });
          if (!cX.source) return !1;
          "number" === typeof nX && (oX = LX.originalPositionFor({
            column: AX,
            line: nX
          })), iX = aX(cX.source) ? fX(cX.source) : new URL(cX.source, this.map.consumer().sourceRoot || fX(this.map.mapFile));
          let dX = {
            column: cX.column,
            endColumn: oX && oX.column,
            endLine: oX && oX.line,
            line: cX.line,
            url: iX.toString()
          };
          if ("file:" === iX.protocol) {
            if (!CX) throw new Error("file: protocol is not available in this PostCSS build");
            dX.file = CX(iX)
          }
          let hX = LX.sourceContentFor(cX.source);
          return hX && (dX.source = hX), dX
        }
        toJSON() {
          let XX = {};
          for (let RX of ["hasBOM", "css", "file", "id"]) null != this[RX] && (XX[RX] = this[RX]);
          return this.map && (XX.map = {
            ...this.map
          }, XX.map.consumerCache && (XX.map.consumerCache = void 0)), XX
        }
        get from() {
          return this.file || this.id
        }
      }
      return yR = PX, PX.default = PX, oX && oX.registerInput && oX.registerInput(PX), yR
    }

    function UC() {
      if (vR) return mR;
      vR = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bR, {
        dirname: CX,
        relative: fX,
        resolve: aX,
        sep: nX
      } = bR, {
        pathToFileURL: AX
      } = bR, oX = MC(), iX = Boolean(XX && RX), LX = Boolean(CX && aX && fX && nX);
      return mR = class {
        constructor(XX, RX, CX, fX) {
          this.stringify = XX, this.mapOpts = CX.map || {}, this.root = RX, this.opts = CX, this.css = fX, this.originalCSS = fX, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let XX;
          XX = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let RX = "\n";
          this.css.includes("\r\n") && (RX = "\r\n"), this.css += RX + "/*# sourceMappingURL=" + XX + " */"
        }
        applyPrevMaps() {
          for (let RX of this.previous()) {
            let fX, aX = this.toUrl(this.path(RX.file)),
              nX = RX.root || CX(RX.file);
            !1 === this.mapOpts.sourcesContent ? (fX = new XX(RX.text), fX.sourcesContent && (fX.sourcesContent = null)) : fX = RX.consumer(), this.map.applySourceMap(fX, aX, this.toUrl(this.path(nX)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let XX;
              for (let RX = this.root.nodes.length - 1; RX >= 0; RX--) XX = this.root.nodes[RX], "comment" === XX.type && 0 === XX.text.indexOf("# sourceMappingURL=") && this.root.removeChild(RX)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), LX && iX && this.isMap()) return this.generateMap();
          {
            let XX = "";
            return this.stringify(this.root, (RX => {
              XX += RX
            })), [XX]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let XX = this.previous()[0].consumer();
            XX.file = this.outputFile(), this.map = RX.fromSourceMap(XX, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new RX({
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
          this.css = "", this.map = new RX({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let XX, CX, fX = 1,
            aX = 1,
            nX = "<no source>",
            AX = {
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
          this.stringify(this.root, ((RX, oX, iX) => {
            if (this.css += RX, oX && "end" !== iX && (AX.generated.line = fX, AX.generated.column = aX - 1, oX.source && oX.source.start ? (AX.source = this.sourcePath(oX), AX.original.line = oX.source.start.line, AX.original.column = oX.source.start.column - 1, this.map.addMapping(AX)) : (AX.source = nX, AX.original.line = 1, AX.original.column = 0, this.map.addMapping(AX))), XX = RX.match(/\n/g), XX ? (fX += XX.length, CX = RX.lastIndexOf("\n"), aX = RX.length - CX) : aX += RX.length, oX && "start" !== iX) {
              let XX = oX.parent || {
                raws: {}
              };
              ("decl" === oX.type || "atrule" === oX.type && !oX.nodes) && oX === XX.last && !XX.raws.semicolon || (oX.source && oX.source.end ? (AX.source = this.sourcePath(oX), AX.original.line = oX.source.end.line, AX.original.column = oX.source.end.column - 1, AX.generated.line = fX, AX.generated.column = aX - 2, this.map.addMapping(AX)) : (AX.source = nX, AX.original.line = 1, AX.original.column = 0, AX.generated.line = fX, AX.generated.column = aX - 1, this.map.addMapping(AX)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((XX => XX.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let XX = this.mapOpts.annotation;
          return ("undefined" === typeof XX || !0 === XX) && (!this.previous().length || this.previous().some((XX => XX.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((XX => XX.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(XX) {
          if (this.mapOpts.absolute) return XX;
          if (60 === XX.charCodeAt(0)) return XX;
          if (/^\w+:\/\//.test(XX)) return XX;
          let RX = this.memoizedPaths.get(XX);
          if (RX) return RX;
          let nX = this.opts.to ? CX(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (nX = CX(aX(nX, this.mapOpts.annotation)));
          let AX = fX(nX, XX);
          return this.memoizedPaths.set(XX, AX), AX
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((XX => {
              if (XX.source && XX.source.input.map) {
                let RX = XX.source.input.map;
                this.previousMaps.includes(RX) || this.previousMaps.push(RX)
              }
            }));
            else {
              let XX = new oX(this.originalCSS, this.opts);
              XX.map && this.previousMaps.push(XX.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let XX = {};
          if (this.root) this.root.walk((RX => {
            if (RX.source) {
              let CX = RX.source.input.from;
              if (CX && !XX[CX]) {
                XX[CX] = !0;
                let fX = this.usesFileUrls ? this.toFileUrl(CX) : this.toUrl(this.path(CX));
                this.map.setSourceContent(fX, RX.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let XX = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(XX, this.css)
          }
        }
        sourcePath(XX) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(XX.source.input.from) : this.toUrl(this.path(XX.source.input.from))
        }
        toBase64(XX) {
          return Buffer ? Buffer.from(XX).toString("base64") : window.btoa(unescape(encodeURIComponent(XX)))
        }
        toFileUrl(XX) {
          let RX = this.memoizedFileURLs.get(XX);
          if (RX) return RX;
          if (AX) {
            let RX = AX(XX).toString();
            return this.memoizedFileURLs.set(XX, RX), RX
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(XX) {
          let RX = this.memoizedURLs.get(XX);
          if (RX) return RX;
          "\\" === nX && (XX = XX.replace(/\\/g, "/"));
          let CX = encodeURI(XX).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(XX, CX), CX
        }
      }
    }

    function FC() {
      if (qR) return KR;
      qR = 1;
      let XX = JC();
      class RX extends XX {
        constructor(XX) {
          super(XX), this.type = "comment"
        }
      }
      return KR = RX, RX.default = RX, KR
    }

    function xC() {
      if (YR) return lR;
      YR = 1;
      let XX, RX, CX, fX, {
          isClean: aX,
          my: nX
        } = zC(),
        AX = pC(),
        oX = FC(),
        iX = JC();

      function LX(XX) {
        return XX.map((XX => (XX.nodes && (XX.nodes = LX(XX.nodes)), delete XX.source, XX)))
      }

      function cX(XX) {
        if (XX[aX] = !1, XX.proxyOf.nodes)
          for (let RX of XX.proxyOf.nodes) cX(RX)
      }
      class dX extends iX {
        append() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          for (let fX of RX) {
            let XX = this.normalize(fX, this.last);
            for (let RX of XX) this.proxyOf.nodes.push(RX)
          }
          return this.markDirty(), this
        }
        cleanRaws(XX) {
          if (super.cleanRaws(XX), this.nodes)
            for (let RX of this.nodes) RX.cleanRaws(XX)
        }
        each(XX) {
          if (!this.proxyOf.nodes) return;
          let RX, CX, fX = this.getIterator();
          for (; this.indexes[fX] < this.proxyOf.nodes.length && (RX = this.indexes[fX], CX = XX(this.proxyOf.nodes[RX], RX), !1 !== CX);) this.indexes[fX] += 1;
          return delete this.indexes[fX], CX
        }
        every(XX) {
          return this.nodes.every(XX)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let XX = this.lastEach;
          return this.indexes[XX] = 0, XX
        }
        getProxyProcessor() {
          return {
            get: (XX, RX) => "proxyOf" === RX ? XX : XX[RX] ? "each" === RX || "string" === typeof RX && RX.startsWith("walk") ? function() {
              for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
              return XX[RX](...fX.map((XX => "function" === typeof XX ? (RX, CX) => XX(RX.toProxy(), CX) : XX)))
            } : "every" === RX || "some" === RX ? CX => XX[RX]((function(XX) {
              for (var RX = arguments.length, fX = new Array(RX > 1 ? RX - 1 : 0), aX = 1; aX < RX; aX++) fX[aX - 1] = arguments[aX];
              return CX(XX.toProxy(), ...fX)
            })) : "root" === RX ? () => XX.root().toProxy() : "nodes" === RX ? XX.nodes.map((XX => XX.toProxy())) : "first" === RX || "last" === RX ? XX[RX].toProxy() : XX[RX] : XX[RX],
            set: (XX, RX, CX) => (XX[RX] === CX || (XX[RX] = CX, "name" !== RX && "params" !== RX && "selector" !== RX || XX.markDirty()), !0)
          }
        }
        index(XX) {
          return "number" === typeof XX ? XX : (XX.proxyOf && (XX = XX.proxyOf), this.proxyOf.nodes.indexOf(XX))
        }
        insertAfter(XX, RX) {
          let CX, fX = this.index(XX),
            aX = this.normalize(RX, this.proxyOf.nodes[fX]).reverse();
          fX = this.index(XX);
          for (let nX of aX) this.proxyOf.nodes.splice(fX + 1, 0, nX);
          for (let nX in this.indexes) CX = this.indexes[nX], fX < CX && (this.indexes[nX] = CX + aX.length);
          return this.markDirty(), this
        }
        insertBefore(XX, RX) {
          let CX, fX = this.index(XX),
            aX = 0 === fX && "prepend",
            nX = this.normalize(RX, this.proxyOf.nodes[fX], aX).reverse();
          fX = this.index(XX);
          for (let AX of nX) this.proxyOf.nodes.splice(fX, 0, AX);
          for (let AX in this.indexes) CX = this.indexes[AX], fX <= CX && (this.indexes[AX] = CX + nX.length);
          return this.markDirty(), this
        }
        normalize(fX, iX) {
          if ("string" === typeof fX) fX = LX(XX(fX).nodes);
          else if ("undefined" === typeof fX) fX = [];
          else if (Array.isArray(fX)) {
            fX = fX.slice(0);
            for (let XX of fX) XX.parent && XX.parent.removeChild(XX, "ignore")
          } else if ("root" === fX.type && "document" !== this.type) {
            fX = fX.nodes.slice(0);
            for (let XX of fX) XX.parent && XX.parent.removeChild(XX, "ignore")
          } else if (fX.type) fX = [fX];
          else if (fX.prop) {
            if ("undefined" === typeof fX.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof fX.value && (fX.value = String(fX.value)), fX = [new AX(fX)]
          } else if (fX.selector) fX = [new RX(fX)];
          else if (fX.name) fX = [new CX(fX)];
          else {
            if (!fX.text) throw new Error("Unknown node type in node creation");
            fX = [new oX(fX)]
          }
          return fX.map((XX => (XX[nX] || dX.rebuild(XX), (XX = XX.proxyOf).parent && XX.parent.removeChild(XX), XX[aX] && cX(XX), "undefined" === typeof XX.raws.before && iX && "undefined" !== typeof iX.raws.before && (XX.raws.before = iX.raws.before.replace(/\S/g, "")), XX.parent = this.proxyOf, XX)))
        }
        prepend() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          RX = RX.reverse();
          for (let fX of RX) {
            let XX = this.normalize(fX, this.first, "prepend").reverse();
            for (let RX of XX) this.proxyOf.nodes.unshift(RX);
            for (let RX in this.indexes) this.indexes[RX] = this.indexes[RX] + XX.length
          }
          return this.markDirty(), this
        }
        push(XX) {
          return XX.parent = this, this.proxyOf.nodes.push(XX), this
        }
        removeAll() {
          for (let XX of this.proxyOf.nodes) XX.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(XX) {
          let RX;
          XX = this.index(XX), this.proxyOf.nodes[XX].parent = void 0, this.proxyOf.nodes.splice(XX, 1);
          for (let CX in this.indexes) RX = this.indexes[CX], RX >= XX && (this.indexes[CX] = RX - 1);
          return this.markDirty(), this
        }
        replaceValues(XX, RX, CX) {
          return CX || (CX = RX, RX = {}), this.walkDecls((fX => {
            RX.props && !RX.props.includes(fX.prop) || RX.fast && !fX.value.includes(RX.fast) || (fX.value = fX.value.replace(XX, CX))
          })), this.markDirty(), this
        }
        some(XX) {
          return this.nodes.some(XX)
        }
        walk(XX) {
          return this.each(((RX, CX) => {
            let fX;
            try {
              fX = XX(RX, CX)
            } catch (aX) {
              throw RX.addToError(aX)
            }
            return !1 !== fX && RX.walk && (fX = RX.walk(XX)), fX
          }))
        }
        walkAtRules(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("atrule" === CX.type && XX.test(CX.name)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("atrule" === CX.type && CX.name === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("atrule" === XX.type) return RX(XX, CX)
          })))
        }
        walkComments(XX) {
          return this.walk(((RX, CX) => {
            if ("comment" === RX.type) return XX(RX, CX)
          }))
        }
        walkDecls(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("decl" === CX.type && XX.test(CX.prop)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("decl" === CX.type && CX.prop === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("decl" === XX.type) return RX(XX, CX)
          })))
        }
        walkRules(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("rule" === CX.type && XX.test(CX.selector)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("rule" === CX.type && CX.selector === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("rule" === XX.type) return RX(XX, CX)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return dX.registerParse = RX => {
        XX = RX
      }, dX.registerRule = XX => {
        RX = XX
      }, dX.registerAtRule = XX => {
        CX = XX
      }, dX.registerRoot = XX => {
        fX = XX
      }, lR = dX, dX.default = dX, dX.rebuild = XX => {
        "atrule" === XX.type ? Object.setPrototypeOf(XX, CX.prototype) : "rule" === XX.type ? Object.setPrototypeOf(XX, RX.prototype) : "decl" === XX.type ? Object.setPrototypeOf(XX, AX.prototype) : "comment" === XX.type ? Object.setPrototypeOf(XX, oX.prototype) : "root" === XX.type && Object.setPrototypeOf(XX, fX.prototype), XX[nX] = !0, XX.nodes && XX.nodes.forEach((XX => {
          dX.rebuild(XX)
        }))
      }, lR
    }

    function yC() {
      if (IR) return DR;
      IR = 1;
      let XX, RX, CX = xC();
      class fX extends CX {
        constructor(XX) {
          super({
            type: "document",
            ...XX
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new XX(new RX, this, CX).stringify()
        }
      }
      return fX.registerLazyResult = RX => {
        XX = RX
      }, fX.registerProcessor = XX => {
        RX = XX
      }, DR = fX, fX.default = fX, DR
    }

    function kC() {
      if (HR) return wR;
      HR = 1;
      let XX = {};
      return wR = function(RX) {
        XX[RX] || (XX[RX] = !0, "undefined" !== typeof console && console.warn && console.warn(RX))
      }
    }

    function mC() {
      if (OR) return sR;
      OR = 1;
      class XX {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = XX, RX.node && RX.node.source) {
            let XX = RX.node.rangeBy(RX);
            this.line = XX.start.line, this.column = XX.start.column, this.endLine = XX.end.line, this.endColumn = XX.end.column
          }
          for (let CX in RX) this[CX] = RX[CX]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return sR = XX, XX.default = XX, sR
    }

    function vC() {
      if (ER) return gR;
      ER = 1;
      let XX = mC();
      class RX {
        constructor(XX, RX, CX) {
          this.processor = XX, this.messages = [], this.root = RX, this.opts = CX, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          CX.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (CX.plugin = this.lastPlugin.postcssPlugin);
          let fX = new XX(RX, CX);
          return this.messages.push(fX), fX
        }
        warnings() {
          return this.messages.filter((XX => "warning" === XX.type))
        }
        get content() {
          return this.css
        }
      }
      return gR = RX, RX.default = RX, gR
    }

    function KC() {
      if (RC) return XC;
      RC = 1;
      let XX = xC();
      class RX extends XX {
        constructor(XX) {
          super(XX), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return XC = RX, RX.default = RX, XX.registerAtRule(RX), XC
    }

    function qC() {
      if (fC) return CC;
      fC = 1;
      let XX, RX, CX = xC();
      class fX extends CX {
        constructor(XX) {
          super(XX), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(XX, RX, CX) {
          let fX = super.normalize(XX);
          if (RX)
            if ("prepend" === CX) this.nodes.length > 1 ? RX.raws.before = this.nodes[1].raws.before : delete RX.raws.before;
            else if (this.first !== RX)
            for (let aX of fX) aX.raws.before = RX.raws.before;
          return fX
        }
        removeChild(XX, RX) {
          let CX = this.index(XX);
          return !RX && 0 === CX && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[CX].raws.before), super.removeChild(XX)
        }
        toResult() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new XX(new RX, this, CX).stringify()
        }
      }
      return fX.registerLazyResult = RX => {
        XX = RX
      }, fX.registerProcessor = XX => {
        RX = XX
      }, CC = fX, fX.default = fX, CX.registerRoot(fX), CC
    }

    function lC() {
      if (nC) return aC;
      nC = 1;
      let XX = {
        comma: RX => XX.split(RX, [","], !0),
        space: RX => XX.split(RX, [" ", "\n", "\t"]),
        split(XX, RX, CX) {
          let fX = [],
            aX = "",
            nX = !1,
            AX = 0,
            oX = !1,
            iX = "",
            LX = !1;
          for (let cX of XX) LX ? LX = !1 : "\\" === cX ? LX = !0 : oX ? cX === iX && (oX = !1) : '"' === cX || "'" === cX ? (oX = !0, iX = cX) : "(" === cX ? AX += 1 : ")" === cX ? AX > 0 && (AX -= 1) : 0 === AX && RX.includes(cX) && (nX = !0), nX ? ("" !== aX && fX.push(aX.trim()), aX = "", nX = !1) : aX += cX;
          return (CX || "" !== aX) && fX.push(aX.trim()), fX
        }
      };
      return aC = XX, XX.default = XX, aC
    }

    function YC() {
      if (oC) return AC;
      oC = 1;
      let XX = xC(),
        RX = lC();
      class CX extends XX {
        constructor(XX) {
          super(XX), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return RX.comma(this.selector)
        }
        set selectors(XX) {
          let RX = this.selector ? this.selector.match(/,\s*/) : null,
            CX = RX ? RX[0] : "," + this.raw("between", "beforeOpen");
          this.selector = XX.join(CX)
        }
      }
      return AC = CX, CX.default = CX, XX.registerRule(CX), AC
    }

    function DC() {
      if (LC) return iC;
      LC = 1;
      let XX = pC(),
        RX = function() {
          if (rR) return tR;
          rR = 1;
          const XX = "'".charCodeAt(0),
            RX = '"'.charCodeAt(0),
            CX = "\\".charCodeAt(0),
            fX = "/".charCodeAt(0),
            aX = "\n".charCodeAt(0),
            nX = " ".charCodeAt(0),
            AX = "\f".charCodeAt(0),
            oX = "\t".charCodeAt(0),
            iX = "\r".charCodeAt(0),
            LX = "[".charCodeAt(0),
            cX = "]".charCodeAt(0),
            dX = "(".charCodeAt(0),
            hX = ")".charCodeAt(0),
            PX = "{".charCodeAt(0),
            GX = "}".charCodeAt(0),
            NX = ";".charCodeAt(0),
            eX = "*".charCodeAt(0),
            bX = ":".charCodeAt(0),
            QX = "@".charCodeAt(0),
            TX = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            uX = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            jX = /.[\r\n"'(/\\]/,
            SX = /[\da-f]/i;
          return tR = function(zX) {
            let WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              kX = zX.css.valueOf(),
              mX = yX.ignoreErrors,
              vX = kX.length,
              KX = 0,
              qX = [],
              lX = [];

            function YX(XX) {
              throw zX.error("Unclosed " + XX, KX)
            }
            return {
              back: function(XX) {
                lX.push(XX)
              },
              endOfFile: function() {
                return 0 === lX.length && KX >= vX
              },
              nextToken: function(zX) {
                if (lX.length) return lX.pop();
                if (KX >= vX) return;
                let yX = !!zX && zX.ignoreUnclosed;
                switch (WX = kX.charCodeAt(KX), WX) {
                  case aX:
                  case nX:
                  case oX:
                  case iX:
                  case AX:
                    ZX = KX;
                    do {
                      ZX += 1, WX = kX.charCodeAt(ZX)
                    } while (WX === nX || WX === aX || WX === oX || WX === iX || WX === AX);
                    xX = ["space", kX.slice(KX, ZX)], KX = ZX - 1;
                    break;
                  case LX:
                  case cX:
                  case PX:
                  case GX:
                  case bX:
                  case NX:
                  case hX: {
                    let XX = String.fromCharCode(WX);
                    xX = [XX, XX, KX];
                    break
                  }
                  case dX:
                    if (UX = qX.length ? qX.pop()[1] : "", FX = kX.charCodeAt(KX + 1), "url" === UX && FX !== XX && FX !== RX && FX !== nX && FX !== aX && FX !== oX && FX !== AX && FX !== iX) {
                      ZX = KX;
                      do {
                        if (VX = !1, ZX = kX.indexOf(")", ZX + 1), -1 === ZX) {
                          if (mX || yX) {
                            ZX = KX;
                            break
                          }
                          YX("bracket")
                        }
                        for (MX = ZX; kX.charCodeAt(MX - 1) === CX;) MX -= 1, VX = !VX
                      } while (VX);
                      xX = ["brackets", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX
                    } else ZX = kX.indexOf(")", KX + 1), pX = kX.slice(KX, ZX + 1), -1 === ZX || jX.test(pX) ? xX = ["(", "(", KX] : (xX = ["brackets", pX, KX, ZX], KX = ZX);
                    break;
                  case XX:
                  case RX:
                    JX = WX === XX ? "'" : '"', ZX = KX;
                    do {
                      if (VX = !1, ZX = kX.indexOf(JX, ZX + 1), -1 === ZX) {
                        if (mX || yX) {
                          ZX = KX + 1;
                          break
                        }
                        YX("string")
                      }
                      for (MX = ZX; kX.charCodeAt(MX - 1) === CX;) MX -= 1, VX = !VX
                    } while (VX);
                    xX = ["string", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  case QX:
                    TX.lastIndex = KX + 1, TX.test(kX), ZX = 0 === TX.lastIndex ? kX.length - 1 : TX.lastIndex - 2, xX = ["at-word", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  case CX:
                    for (ZX = KX, BX = !0; kX.charCodeAt(ZX + 1) === CX;) ZX += 1, BX = !BX;
                    if (WX = kX.charCodeAt(ZX + 1), BX && WX !== fX && WX !== nX && WX !== aX && WX !== oX && WX !== iX && WX !== AX && (ZX += 1, SX.test(kX.charAt(ZX)))) {
                      for (; SX.test(kX.charAt(ZX + 1));) ZX += 1;
                      kX.charCodeAt(ZX + 1) === nX && (ZX += 1)
                    }
                    xX = ["word", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  default:
                    WX === fX && kX.charCodeAt(KX + 1) === eX ? (ZX = kX.indexOf("*/", KX + 2) + 1, 0 === ZX && (mX || yX ? ZX = kX.length : YX("comment")), xX = ["comment", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX) : (uX.lastIndex = KX + 1, uX.test(kX), ZX = 0 === uX.lastIndex ? kX.length - 1 : uX.lastIndex - 2, xX = ["word", kX.slice(KX, ZX + 1), KX, ZX], qX.push(xX), KX = ZX)
                }
                return KX++, xX
              },
              position: function() {
                return KX
              }
            }
          }, tR
        }(),
        CX = FC(),
        fX = KC(),
        aX = qC(),
        nX = YC();
      const AX = {
        empty: !0,
        space: !0
      };
      return iC = class {
        constructor(XX) {
          this.input = XX, this.root = new aX, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: XX,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(XX) {
          let RX, CX, aX, nX = new fX;
          nX.name = XX[1].slice(1), "" === nX.name && this.unnamedAtrule(nX, XX), this.init(nX, XX[2]);
          let AX = !1,
            oX = !1,
            iX = [],
            LX = [];
          for (; !this.tokenizer.endOfFile();) {
            if (RX = (XX = this.tokenizer.nextToken())[0], "(" === RX || "[" === RX ? LX.push("(" === RX ? ")" : "]") : "{" === RX && LX.length > 0 ? LX.push("}") : RX === LX[LX.length - 1] && LX.pop(), 0 === LX.length) {
              if (";" === RX) {
                nX.source.end = this.iW(XX[2]), nX.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === RX) {
                oX = !0;
                break
              }
              if ("}" === RX) {
                if (iX.length > 0) {
                  for (aX = iX.length - 1, CX = iX[aX]; CX && "space" === CX[0];) CX = iX[--aX];
                  CX && (nX.source.end = this.iW(CX[3] || CX[2]), nX.source.end.offset++)
                }
                this.end(XX);
                break
              }
              iX.push(XX)
            } else iX.push(XX);
            if (this.tokenizer.endOfFile()) {
              AX = !0;
              break
            }
          }
          nX.raws.between = this.spacesAndCommentsFromEnd(iX), iX.length ? (nX.raws.afterName = this.spacesAndCommentsFromStart(iX), this.raw(nX, "params", iX), AX && (XX = iX[iX.length - 1], nX.source.end = this.iW(XX[3] || XX[2]), nX.source.end.offset++, this.spaces = nX.raws.between, nX.raws.between = "")) : (nX.raws.afterName = "", nX.params = ""), oX && (nX.nodes = [], this.current = nX)
        }
        checkMissedSemicolon(XX) {
          let RX = this.colon(XX);
          if (!1 === RX) return;
          let CX, fX = 0;
          for (let aX = RX - 1; aX >= 0 && (CX = XX[aX], "space" === CX[0] || (fX += 1, 2 !== fX)); aX--);
          throw this.input.error("Missed semicolon", "word" === CX[0] ? CX[3] + 1 : CX[2])
        }
        colon(XX) {
          let RX, CX, fX, aX = 0;
          for (let [nX, AX] of XX.entries()) {
            if (RX = AX, CX = RX[0], "(" === CX && (aX += 1), ")" === CX && (aX -= 1), 0 === aX && ":" === CX) {
              if (fX) {
                if ("word" === fX[0] && "progid" === fX[1]) continue;
                return nX
              }
              this.doubleColon(RX)
            }
            fX = RX
          }
          return !1
        }
        comment(XX) {
          let RX = new CX;
          this.init(RX, XX[2]), RX.source.end = this.iW(XX[3] || XX[2]), RX.source.end.offset++;
          let fX = XX[1].slice(2, -2);
          if (/^\s*$/.test(fX)) RX.text = "", RX.raws.left = fX, RX.raws.right = "";
          else {
            let XX = fX.match(/^(\s*)([^]*\S)(\s*)$/);
            RX.text = XX[2], RX.raws.left = XX[1], RX.raws.right = XX[3]
          }
        }
        createTokenizer() {
          this.tokenizer = RX(this.input)
        }
        decl(RX, CX) {
          let fX = new XX;
          this.init(fX, RX[0][2]);
          let aX, nX = RX[RX.length - 1];
          for (";" === nX[0] && (this.semicolon = !0, RX.pop()), fX.source.end = this.iW(nX[3] || nX[2] || function(XX) {
              for (let RX = XX.length - 1; RX >= 0; RX--) {
                let CX = XX[RX],
                  fX = CX[3] || CX[2];
                if (fX) return fX
              }
            }(RX)), fX.source.end.offset++;
            "word" !== RX[0][0];) 1 === RX.length && this.unknownWord(RX), fX.raws.before += RX.shift()[1];
          for (fX.source.start = this.iW(RX[0][2]), fX.prop = ""; RX.length;) {
            let XX = RX[0][0];
            if (":" === XX || "space" === XX || "comment" === XX) break;
            fX.prop += RX.shift()[1]
          }
          for (fX.raws.between = ""; RX.length;) {
            if (aX = RX.shift(), ":" === aX[0]) {
              fX.raws.between += aX[1];
              break
            }
            "word" === aX[0] && /\w/.test(aX[1]) && this.unknownWord([aX]), fX.raws.between += aX[1]
          }
          "_" !== fX.prop[0] && "*" !== fX.prop[0] || (fX.raws.before += fX.prop[0], fX.prop = fX.prop.slice(1));
          let AX, oX = [];
          for (; RX.length && (AX = RX[0][0], "space" === AX || "comment" === AX);) oX.push(RX.shift());
          this.precheckMissedSemicolon(RX);
          for (let XX = RX.length - 1; XX >= 0; XX--) {
            if (aX = RX[XX], "!important" === aX[1].toLowerCase()) {
              fX.important = !0;
              let CX = this.stringFrom(RX, XX);
              CX = this.spacesFromEnd(RX) + CX, " !important" !== CX && (fX.raws.important = CX);
              break
            }
            if ("important" === aX[1].toLowerCase()) {
              let CX = RX.slice(0),
                aX = "";
              for (let RX = XX; RX > 0; RX--) {
                let XX = CX[RX][0];
                if (0 === aX.trim().indexOf("!") && "space" !== XX) break;
                aX = CX.pop()[1] + aX
              }
              0 === aX.trim().indexOf("!") && (fX.important = !0, fX.raws.important = aX, RX = CX)
            }
            if ("space" !== aX[0] && "comment" !== aX[0]) break
          }
          RX.some((XX => "space" !== XX[0] && "comment" !== XX[0])) && (fX.raws.between += oX.map((XX => XX[1])).join(""), oX = []), this.raw(fX, "value", oX.concat(RX), CX), fX.value.includes(":") && !CX && this.checkMissedSemicolon(RX)
        }
        doubleColon(XX) {
          throw this.input.error("Double colon", {
            offset: XX[2]
          }, {
            offset: XX[2] + XX[1].length
          })
        }
        emptyRule(XX) {
          let RX = new nX;
          this.init(RX, XX[2]), RX.selector = "", RX.raws.between = "", this.current = RX
        }
        end(XX) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.iW(XX[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(XX)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.iW(this.tokenizer.position())
        }
        freeSemicolon(XX) {
          if (this.spaces += XX[1], this.current.nodes) {
            let XX = this.current.nodes[this.current.nodes.length - 1];
            XX && "rule" === XX.type && !XX.raws.ownSemicolon && (XX.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        iW(XX) {
          let RX = this.input.fromOffset(XX);
          return {
            column: RX.col,
            line: RX.line,
            offset: XX
          }
        }
        init(XX, RX) {
          this.current.push(XX), XX.source = {
            input: this.input,
            start: this.iW(RX)
          }, XX.raws.before = this.spaces, this.spaces = "", "comment" !== XX.type && (this.semicolon = !1)
        }
        other(XX) {
          let RX = !1,
            CX = null,
            fX = !1,
            aX = null,
            nX = [],
            AX = XX[1].startsWith("--"),
            oX = [],
            iX = XX;
          for (; iX;) {
            if (CX = iX[0], oX.push(iX), "(" === CX || "[" === CX) aX || (aX = iX), nX.push("(" === CX ? ")" : "]");
            else if (AX && fX && "{" === CX) aX || (aX = iX), nX.push("}");
            else if (0 === nX.length) {
              if (";" === CX) {
                if (fX) return void this.decl(oX, AX);
                break
              }
              if ("{" === CX) return void this.rule(oX);
              if ("}" === CX) {
                this.tokenizer.back(oX.pop()), RX = !0;
                break
              }
              ":" === CX && (fX = !0)
            } else CX === nX[nX.length - 1] && (nX.pop(), 0 === nX.length && (aX = null));
            iX = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (RX = !0), nX.length > 0 && this.unclosedBracket(aX), RX && fX) {
            if (!AX)
              for (; oX.length && (iX = oX[oX.length - 1][0], "space" === iX || "comment" === iX);) this.tokenizer.back(oX.pop());
            this.decl(oX, AX)
          } else this.unknownWord(oX)
        }
        parse() {
          let XX;
          for (; !this.tokenizer.endOfFile();) switch (XX = this.tokenizer.nextToken(), XX[0]) {
            case "space":
              this.spaces += XX[1];
              break;
            case ";":
              this.freeSemicolon(XX);
              break;
            case "}":
              this.end(XX);
              break;
            case "comment":
              this.comment(XX);
              break;
            case "at-word":
              this.atrule(XX);
              break;
            case "{":
              this.emptyRule(XX);
              break;
            default:
              this.other(XX)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(XX, RX, CX, fX) {
          let aX, nX, oX, iX, LX = CX.length,
            cX = "",
            dX = !0;
          for (let hX = 0; hX < LX; hX += 1) aX = CX[hX], nX = aX[0], "space" !== nX || hX !== LX - 1 || fX ? "comment" === nX ? (iX = CX[hX - 1] ? CX[hX - 1][0] : "empty", oX = CX[hX + 1] ? CX[hX + 1][0] : "empty", AX[iX] || AX[oX] || "," === cX.slice(-1) ? dX = !1 : cX += aX[1]) : cX += aX[1] : dX = !1;
          if (!dX) {
            let fX = CX.reduce(((XX, RX) => XX + RX[1]), "");
            XX.raws[RX] = {
              raw: fX,
              value: cX
            }
          }
          XX[RX] = cX
        }
        rule(XX) {
          XX.pop();
          let RX = new nX;
          this.init(RX, XX[0][2]), RX.raws.between = this.spacesAndCommentsFromEnd(XX), this.raw(RX, "selector", XX), this.current = RX
        }
        spacesAndCommentsFromEnd(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[XX.length - 1][0], "space" === RX || "comment" === RX);) CX = XX.pop()[1] + CX;
          return CX
        }
        spacesAndCommentsFromStart(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[0][0], "space" === RX || "comment" === RX);) CX += XX.shift()[1];
          return CX
        }
        spacesFromEnd(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[XX.length - 1][0], "space" === RX);) CX = XX.pop()[1] + CX;
          return CX
        }
        stringFrom(XX, RX) {
          let CX = "";
          for (let fX = RX; fX < XX.length; fX++) CX += XX[fX][1];
          return XX.splice(RX, XX.length - RX), CX
        }
        unclosedBlock() {
          let XX = this.current.source.start;
          throw this.input.error("Unclosed block", XX.line, XX.column)
        }
        unclosedBracket(XX) {
          throw this.input.error("Unclosed bracket", {
            offset: XX[2]
          }, {
            offset: XX[2] + 1
          })
        }
        unexpectedClose(XX) {
          throw this.input.error("Unexpected }", {
            offset: XX[2]
          }, {
            offset: XX[2] + 1
          })
        }
        unknownWord(XX) {
          throw this.input.error("Unknown word", {
            offset: XX[0][2]
          }, {
            offset: XX[0][2] + XX[0][1].length
          })
        }
        unnamedAtrule(XX, RX) {
          throw this.input.error("At-rule without name", {
            offset: RX[2]
          }, {
            offset: RX[2] + RX[1].length
          })
        }
      }
    }

    function IC() {
      if (dC) return cC;
      dC = 1;
      let XX = xC(),
        RX = DC(),
        CX = MC();

      function fX(XX, fX) {
        let aX = new CX(XX, fX),
          nX = new RX(aX);
        try {
          nX.parse()
        } catch (AX) {
          throw AX
        }
        return nX.root
      }
      return cC = fX, fX.default = fX, XX.registerParse(fX), cC
    }

    function wC() {
      if (PC) return hC;
      PC = 1;
      let {
        isClean: XX,
        my: RX
      } = zC(), CX = UC(), fX = ZC(), aX = xC(), nX = yC(), AX = (kC(), vC()), oX = IC(), iX = qC();
      const LX = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        cX = {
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
        dX = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hX(XX) {
        return "object" === typeof XX && "function" === typeof XX.then
      }

      function PX(XX) {
        let RX = !1,
          CX = LX[XX.type];
        return "decl" === XX.type ? RX = XX.prop.toLowerCase() : "atrule" === XX.type && (RX = XX.name.toLowerCase()), RX && XX.append ? [CX, CX + "-" + RX, 0, CX + "Exit", CX + "Exit-" + RX] : RX ? [CX, CX + "-" + RX, CX + "Exit", CX + "Exit-" + RX] : XX.append ? [CX, 0, CX + "Exit"] : [CX, CX + "Exit"]
      }

      function GX(XX) {
        let RX;
        return RX = "document" === XX.type ? ["Document", 0, "DocumentExit"] : "root" === XX.type ? ["Root", 0, "RootExit"] : PX(XX), {
          eventIndex: 0,
          events: RX,
          iterator: 0,
          node: XX,
          visitorIndex: 0,
          visitors: []
        }
      }

      function NX(RX) {
        return RX[XX] = !1, RX.nodes && RX.nodes.forEach((XX => NX(XX))), RX
      }
      let eX = {};
      class bX {
        constructor(XX, CX, fX) {
          let nX;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof CX || null === CX || "root" !== CX.type && "document" !== CX.type)
            if (CX instanceof bX || CX instanceof AX) nX = NX(CX.root), CX.map && ("undefined" === typeof fX.map && (fX.map = {}), fX.map.inline || (fX.map.inline = !1), fX.map.prev = CX.map);
            else {
              let XX = oX;
              fX.syntax && (XX = fX.syntax.parse), fX.parser && (XX = fX.parser), XX.parse && (XX = XX.parse);
              try {
                nX = XX(CX, fX)
              } catch (iX) {
                this.processed = !0, this.error = iX
              }
              nX && !nX[RX] && aX.rebuild(nX)
            }
          else nX = NX(CX);
          this.result = new AX(XX, nX, fX), this.helpers = {
            ...eX,
            postcss: eX,
            result: this.result
          }, this.plugins = this.processor.plugins.map((XX => "object" === typeof XX && XX.prepare ? {
            ...XX,
            ...XX.prepare(this.result)
          } : XX))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (XX) {
          return this.async().catch(XX)
        } finally(XX) {
          return this.async().then(XX, XX)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(XX, RX) {
          let CX = this.result.lastPlugin;
          try {
            RX && RX.addToError(XX), this.error = XX, "CssSyntaxError" !== XX.name || XX.plugin ? CX.postcssVersion : (XX.plugin = CX.postcssPlugin, XX.setMessage())
          } catch (fX) {
            console && console.error && console.error(fX)
          }
          return XX
        }
        prepareVisitors() {
          this.listeners = {};
          let XX = (XX, RX, CX) => {
            this.listeners[RX] || (this.listeners[RX] = []), this.listeners[RX].push([XX, CX])
          };
          for (let RX of this.plugins)
            if ("object" === typeof RX)
              for (let CX in RX) {
                if (!cX[CX] && /^[A-Z]/.test(CX)) throw new Error(`Unknown event ${CX} in ${RX.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!dX[CX])
                  if ("object" === typeof RX[CX])
                    for (let fX in RX[CX]) XX(RX, "*" === fX ? CX : CX + "-" + fX.toLowerCase(), RX[CX][fX]);
                  else "function" === typeof RX[CX] && XX(RX, CX, RX[CX])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let XX = 0; XX < this.plugins.length; XX++) {
            let CX = this.plugins[XX],
              fX = this.runOnRoot(CX);
            if (hX(fX)) try {
              await fX
            } catch (RX) {
              throw this.handleError(RX)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RX = this.result.root;
            for (; !RX[XX];) {
              RX[XX] = !0;
              let fX = [GX(RX)];
              for (; fX.length > 0;) {
                let XX = this.visitTick(fX);
                if (hX(XX)) try {
                  await XX
                } catch (CX) {
                  let XX = fX[fX.length - 1].node;
                  throw this.handleError(CX, XX)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [XX, fX] of this.listeners.OnceExit) {
                this.result.lastPlugin = XX;
                try {
                  if ("document" === RX.type) {
                    let XX = RX.nodes.map((XX => fX(XX, this.helpers)));
                    await Promise.all(XX)
                  } else await fX(RX, this.helpers)
                } catch (CX) {
                  throw this.handleError(CX)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(XX) {
          this.result.lastPlugin = XX;
          try {
            if ("object" === typeof XX && XX.Once) {
              if ("document" === this.result.root.type) {
                let RX = this.result.root.nodes.map((RX => XX.Once(RX, this.helpers)));
                return hX(RX[0]) ? Promise.all(RX) : RX
              }
              return XX.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof XX) return XX(this.result.root, this.result)
          } catch (RX) {
            throw this.handleError(RX)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let XX = this.result.opts,
            RX = fX;
          XX.syntax && (RX = XX.syntax.stringify), XX.stringifier && (RX = XX.stringifier), RX.stringify && (RX = RX.stringify);
          let aX = new CX(RX, this.result.root, this.result.opts).generate();
          return this.result.css = aX[0], this.result.map = aX[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let XX of this.plugins) {
            if (hX(this.runOnRoot(XX))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RX = this.result.root;
            for (; !RX[XX];) RX[XX] = !0, this.walkSync(RX);
            if (this.listeners.OnceExit)
              if ("document" === RX.type)
                for (let XX of RX.nodes) this.visitSync(this.listeners.OnceExit, XX);
              else this.visitSync(this.listeners.OnceExit, RX)
          }
          return this.result
        }
        then(XX, RX) {
          return this.async().then(XX, RX)
        }
        toString() {
          return this.css
        }
        visitSync(XX, RX) {
          for (let [fX, aX] of XX) {
            let XX;
            this.result.lastPlugin = fX;
            try {
              XX = aX(RX, this.helpers)
            } catch (CX) {
              throw this.handleError(CX, RX.proxyOf)
            }
            if ("root" !== RX.type && "document" !== RX.type && !RX.parent) return !0;
            if (hX(XX)) throw this.getAsyncError()
          }
        }
        visitTick(RX) {
          let CX = RX[RX.length - 1],
            {
              node: fX,
              visitors: aX
            } = CX;
          if ("root" !== fX.type && "document" !== fX.type && !fX.parent) return void RX.pop();
          if (aX.length > 0 && CX.visitorIndex < aX.length) {
            let [XX, RX] = aX[CX.visitorIndex];
            CX.visitorIndex += 1, CX.visitorIndex === aX.length && (CX.visitors = [], CX.visitorIndex = 0), this.result.lastPlugin = XX;
            try {
              return RX(fX.toProxy(), this.helpers)
            } catch (AX) {
              throw this.handleError(AX, fX)
            }
          }
          if (0 !== CX.iterator) {
            let aX, nX = CX.iterator;
            for (; aX = fX.nodes[fX.indexes[nX]];)
              if (fX.indexes[nX] += 1, !aX[XX]) return aX[XX] = !0, void RX.push(GX(aX));
            CX.iterator = 0, delete fX.indexes[nX]
          }
          let nX = CX.events;
          for (; CX.eventIndex < nX.length;) {
            let RX = nX[CX.eventIndex];
            if (CX.eventIndex += 1, 0 === RX) return void(fX.nodes && fX.nodes.length && (fX[XX] = !0, CX.iterator = fX.getIterator()));
            if (this.listeners[RX]) return void(CX.visitors = this.listeners[RX])
          }
          RX.pop()
        }
        walkSync(RX) {
          RX[XX] = !0;
          let CX = PX(RX);
          for (let fX of CX)
            if (0 === fX) RX.nodes && RX.each((RX => {
              RX[XX] || this.walkSync(RX)
            }));
            else {
              let XX = this.listeners[fX];
              if (XX && this.visitSync(XX, RX.toProxy())) return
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
      return bX.registerPostcss = XX => {
        eX = XX
      }, hC = bX, bX.default = bX, iX.registerLazyResult(bX), nX.registerLazyResult(bX), hC
    }

    function HC() {
      if (bC) return eC;
      bC = 1;
      let XX = function() {
          if (NC) return GC;
          NC = 1;
          let XX = UC(),
            RX = ZC(),
            CX = (kC(), IC());
          const fX = vC();
          class aX {
            constructor(CX, aX, nX) {
              let AX;
              aX = aX.toString(), this.stringified = !1, this._processor = CX, this._css = aX, this._opts = nX, this._map = void 0;
              let oX = RX;
              this.result = new fX(this._processor, AX, this._opts), this.result.css = aX;
              let iX = this;
              Object.defineProperty(this.result, "root", {
                get: () => iX.root
              });
              let LX = new XX(oX, AX, this._opts, aX);
              if (LX.isMap()) {
                let [XX, RX] = LX.generate();
                XX && (this.result.css = XX), RX && (this.result.map = RX)
              } else LX.clearAnnotation(), this.result.css = LX.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (XX) {
              return this.async().catch(XX)
            } finally(XX) {
              return this.async().then(XX, XX)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(XX, RX) {
              return this.async().then(XX, RX)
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
              let XX, RX = CX;
              try {
                XX = RX(this._css, this._opts)
              } catch (fX) {
                this.error = fX
              }
              if (this.error) throw this.error;
              return this._root = XX, XX
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return GC = aX, aX.default = aX, GC
        }(),
        RX = wC(),
        CX = yC(),
        fX = qC();
      class aX {
        constructor() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(XX)
        }
        normalize(XX) {
          let RX = [];
          for (let CX of XX)
            if (!0 === CX.postcss ? CX = CX() : CX.postcss && (CX = CX.postcss), "object" === typeof CX && Array.isArray(CX.plugins)) RX = RX.concat(CX.plugins);
            else if ("object" === typeof CX && CX.postcssPlugin) RX.push(CX);
          else if ("function" === typeof CX) RX.push(CX);
          else {
            if ("object" !== typeof CX || !CX.parse && !CX.stringify) throw new Error(CX + " is not a PostCSS plugin")
          }
          return RX
        }
        process(CX) {
          let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || fX.parser || fX.stringifier || fX.syntax ? new RX(this, CX, fX) : new XX(this, CX, fX)
        }
        use(XX) {
          return this.plugins = this.plugins.concat(this.normalize([XX])), this
        }
      }
      return eC = aX, aX.default = aX, fX.registerProcessor(aX), CX.registerProcessor(aX), eC
    }
    const sC = hR(function() {
      if (jC) return uC;
      jC = 1;
      let XX = uR(),
        RX = pC(),
        CX = wC(),
        fX = xC(),
        aX = HC(),
        nX = ZC(),
        AX = function() {
          if (TC) return QC;
          TC = 1;
          let XX = pC(),
            RX = VC(),
            CX = FC(),
            fX = KC(),
            aX = MC(),
            nX = qC(),
            AX = YC();

          function oX(iX, LX) {
            if (Array.isArray(iX)) return iX.map((XX => oX(XX)));
            let {
              inputs: cX,
              ...dX
            } = iX;
            if (cX) {
              LX = [];
              for (let XX of cX) {
                let CX = {
                  ...XX,
                  __proto__: aX.prototype
                };
                CX.map && (CX.map = {
                  ...CX.map,
                  __proto__: RX.prototype
                }), LX.push(CX)
              }
            }
            if (dX.nodes && (dX.nodes = iX.nodes.map((XX => oX(XX, LX)))), dX.source) {
              let {
                inputId: XX,
                ...RX
              } = dX.source;
              dX.source = RX, null != XX && (dX.source.input = LX[XX])
            }
            if ("root" === dX.type) return new nX(dX);
            if ("decl" === dX.type) return new XX(dX);
            if ("rule" === dX.type) return new AX(dX);
            if ("comment" === dX.type) return new CX(dX);
            if ("atrule" === dX.type) return new fX(dX);
            throw new Error("Unknown node type: " + iX.type)
          }
          return QC = oX, oX.default = oX, QC
        }(),
        oX = yC(),
        iX = mC(),
        LX = FC(),
        cX = KC(),
        dX = vC(),
        hX = MC(),
        PX = IC(),
        GX = lC(),
        NX = YC(),
        eX = qC(),
        bX = JC();

      function QX() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return 1 === RX.length && Array.isArray(RX[0]) && (RX = RX[0]), new aX(RX)
      }
      return QX.plugin = function(XX, RX) {
        let CX, fX = !1;

        function nX() {
          console && console.warn && !fX && (fX = !0, console.warn(XX + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(XX + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let CX = RX(...arguments);
          return CX.postcssPlugin = XX, CX.postcssVersion = (new aX).version, CX
        }
        return Object.defineProperty(nX, "postcss", {
          get: () => (CX || (CX = nX()), CX)
        }), nX.process = function(XX, RX, CX) {
          return QX([nX(CX)]).process(XX, RX)
        }, nX
      }, QX.stringify = nX, QX.parse = PX, QX.fromJSON = AX, QX.list = GX, QX.comment = XX => new LX(XX), QX.atRule = XX => new cX(XX), QX.decl = XX => new RX(XX), QX.rule = XX => new NX(XX), QX.root = XX => new eX(XX), QX.document = XX => new oX(XX), QX.CssSyntaxError = XX, QX.Declaration = RX, QX.Fk = fX, QX.Processor = aX, QX.Document = oX, QX.Comment = LX, QX.Warning = iX, QX.AtRule = cX, QX.Result = dX, QX.Input = hX, QX.Rule = NX, QX.Root = eX, QX.Node = bX, CX.registerPostcss(QX), uC = QX, QX.default = QX, uC
    }());
    sC.stringify, sC.fromJSON, sC.plugin, sC.parse, sC.list, sC.document, sC.comment, sC.atRule, sC.rule, sC.decl, sC.root, sC.CssSyntaxError, sC.Declaration, sC.Fk, sC.Processor, sC.Document, sC.Comment, sC.Warning, sC.AtRule, sC.Result, sC.Input, sC.Rule, sC.Root, sC.Node;
    const OC = {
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

    function gC(XX, RX) {
      const CX = null == RX ? void 0 : RX.stylesWithHoverClass.get(XX);
      if (CX) return CX;
      let fX = XX;
      try {
        fX = sC([cR, dR]).process(XX).css
      } catch (aX) {
        console.warn("Failed to adapt css for replay", aX)
      }
      return null == RX || RX.stylesWithHoverClass.set(XX, fX), fX
    }

    function EC() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const tC = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      rC = new WeakSet;

    function Xf(XX) {
      if (XX.UNSAFE_allowUnprotectedRebuild) return;
      const RX = XX.doc.defaultView;
      if (RX && (!rC.has(XX.doc) || ! function(XX) {
          if (!XX || "IFRAME" !== XX.tagName) return !1;
          if (!("sandbox" in XX)) return !1;
          const RX = Array.from(XX.sandbox);
          return 1 === RX.length && "allow-same-origin" === RX[0]
        }(RX.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Rf(XX, RX, CX, fX) {
      const {
        doc: aX,
        hackCss: nX,
        cache: AX
      } = fX;
      XX.childNodes.length ? function(XX, RX, CX, fX) {
        const aX = [];
        for (const cX of XX.childNodes) cX.type === iX.Text && aX.push(cX);
        const nX = RX.split("/* rr_split */");
        for (; nX.length > 1 && nX.length > aX.length;) nX.splice(-2, 2, nX.slice(-2).join(""));
        let AX = "";
        CX && (AX = gC(nX.join(""), fX));
        let oX = 0,
          LX = -1;
        for (let iX = 0; iX < aX.length && iX !== nX.length; iX++) {
          const XX = aX[iX];
          let RX = nX[iX];
          const fX = iX < nX.length - 1 ? nX[iX + 1] : null;
          if (CX && fX) {
            let XX = oX,
              CX = fX.length;
            CX = Math.min(CX, 30);
            let aX = !1;
            for (; CX > 2; CX--) {
              const RX = fX.substring(0, CX),
                nX = AX.substring(oX).indexOf(RX);
              if (aX = -1 !== nX, aX) {
                XX += nX;
                break
              }
            }
            aX || (XX += RX.length), RX = AX.substring(oX, XX), oX = XX
          } else CX && (RX = AX.substring(oX)); - 1 !== LX && (RX = RX.substring(LX)), fX && (-1 !== LX || RX.endsWith("0p") && fX.startsWith("x")) && (LX = fX.indexOf("}"), -1 !== LX && (LX += 1, RX += fX.substring(0, LX))), XX.textContent = RX
        }
      }(XX, CX, nX, AX) : (nX && (CX = gC(CX, AX)), RX.appendChild(aX.createTextNode(CX)))
    }

    function Cf(XX, RX) {
      var CX;
      const {
        doc: fX,
        hackCss: aX,
        cache: nX
      } = RX;
      switch (XX.type) {
        case iX.Document:
          return fX.implementation.createDocument(null, "", null);
        case iX.DocumentType:
          return fX.implementation.createDocumentType(XX.name || "html", XX.publicId, XX.systemId);
        case iX.Element: {
          const aX = function(XX) {
            let RX = OC[XX.tagName] ? OC[XX.tagName] : XX.tagName;
            return "link" === RX && XX.attributes._cssText && (RX = "style"), RX
          }(XX);
          let nX;
          XX.isSVG ? nX = fX.createElementNS("http://www.w3.org/2000/svg", aX) : (XX.isCustom && (null == (CX = fX.defaultView) ? void 0 : CX.customElements) && !fX.defaultView.customElements.get(XX.tagName) && fX.defaultView.customElements.define(XX.tagName, class extends fX.defaultView.HTMLElement {}), nX = fX.createElement(aX));
          const oX = {};
          for (const CX in XX.attributes) {
            if (!Object.prototype.hasOwnProperty.call(XX.attributes, CX)) continue;
            let iX = XX.attributes[CX];
            if (("option" !== aX || "selected" !== CX || !1 !== iX) && null !== iX)
              if (!0 === iX && (iX = ""), CX.startsWith("rr_")) oX[CX] = iX;
              else {
                if ("string" !== typeof iX);
                else {
                  if ("style" === aX && "_cssText" === CX) {
                    Rf(XX, nX, iX, RX);
                    continue
                  }
                  if ("textarea" === aX && "value" === CX) {
                    nX.appendChild(fX.createTextNode(iX)), XX.childNodes = [];
                    continue
                  }
                }
                try {
                  if (XX.isSVG && "xlink:href" === CX) nX.setAttributeNS("http://www.w3.org/1999/xlink", CX, iX.toString());
                  else if ("onload" === CX || "onclick" === CX || "onmouse" === CX.substring(0, 7)) nX.setAttribute("_" + CX, iX.toString());
                  else {
                    if ("meta" === aX && "Content-Security-Policy" === XX.attributes["http-equiv"] && "content" === CX) {
                      nX.setAttribute("csp-content", iX.toString());
                      continue
                    }
                    "link" === aX && ("preload" === XX.attributes.rel && "script" === XX.attributes.as || "modulepreload" === XX.attributes.rel) || "link" === aX && "prefetch" === XX.attributes.rel && "string" === typeof XX.attributes.href && "js" === UX(XX.attributes.href) || ("img" === aX && XX.attributes.srcset && XX.attributes.rr_dataURL ? nX.setAttribute("rrweb-original-srcset", XX.attributes.srcset) : nX.setAttribute(CX, iX.toString()))
                  }
                } catch (AX) {}
              }
          }
          for (const RX in oX) {
            const CX = oX[RX];
            if ("canvas" === aX && "rr_dataURL" === RX) {
              const XX = fX.createElement("img");
              XX.onload = () => {
                const RX = nX.getContext("2d");
                RX && RX.drawImage(XX, 0, 0, XX.width, XX.height)
              }, XX.src = CX.toString(), nX.RRNodeType && (nX.rr_dataURL = CX.toString())
            } else if ("img" === aX && "rr_dataURL" === RX) {
              const RX = nX;
              RX.currentSrc.startsWith("data:") || (RX.setAttribute("rrweb-original-src", XX.attributes.src), RX.src = CX.toString())
            }
            if ("rr_width" === RX) nX.style.setProperty("width", CX.toString());
            else if ("rr_height" === RX) nX.style.setProperty("height", CX.toString());
            else if ("rr_mediaCurrentTime" === RX && "number" === typeof CX) nX.currentTime = CX;
            else if ("rr_mediaState" === RX) switch (CX) {
              case "played":
                nX.play().catch((XX => console.warn("media playback error", XX)));
                break;
              case "paused":
                nX.pause()
            } else "rr_mediaPlaybackRate" === RX && "number" === typeof CX ? nX.playbackRate = CX : "rr_mediaMuted" === RX && "boolean" === typeof CX ? nX.muted = CX : "rr_mediaLoop" === RX && "boolean" === typeof CX ? nX.loop = CX : "rr_mediaVolume" === RX && "number" === typeof CX ? nX.volume = CX : "rr_open_mode" === RX && nX.setAttribute("rr_open_mode", CX)
          }
          if (XX.isShadowHost)
            if (nX.shadowRoot)
              for (; nX.shadowRoot.firstChild;) nX.shadowRoot.removeChild(nX.shadowRoot.firstChild);
            else nX.attachShadow({
              mode: "open"
            });
          return "input" !== aX && "textarea" !== aX || nX.setAttribute("autocomplete", "off"), nX
        }
        case iX.Text:
          return XX.isStyle && aX ? fX.createTextNode(gC(XX.textContent, nX)) : fX.createTextNode(XX.textContent);
        case iX.CDATA:
          return fX.createCDATASection(XX.textContent);
        case iX.Comment:
          return fX.createComment(XX.textContent);
        default:
          return null
      }
    }

    function ff(XX, RX) {
      const {
        doc: CX,
        mirror: fX,
        skipChild: aX = !1,
        hackCss: nX = !0,
        afterAppend: AX,
        cache: oX
      } = RX;
      if (fX.has(XX.id)) {
        const RX = fX.CfX(XX.id),
          CX = fX.getMeta(RX);
        if (cX = XX, (LX = CX) && cX && LX.type === cX.type && (LX.type === iX.Document ? LX.compatMode === cX.compatMode : LX.type === iX.DocumentType ? LX.name === cX.name && LX.publicId === cX.publicId && LX.systemId === cX.systemId : LX.type === iX.Comment || LX.type === iX.Text || LX.type === iX.CDATA ? LX.textContent === cX.textContent : LX.type === iX.Element && LX.tagName === cX.tagName && JSON.stringify(LX.attributes) === JSON.stringify(cX.attributes) && LX.isSVG === cX.isSVG && LX.needBlock === cX.needBlock)) return fX.CfX(XX.id)
      }
      var LX, cX;
      let dX = Cf(XX, {
        doc: CX,
        hackCss: nX,
        cache: oX
      });
      if (!dX) return null;
      if (XX.rootId && fX.CfX(XX.rootId) !== CX && fX.replace(XX.rootId, CX), XX.type === iX.Document && (CX.close(), CX.open(), "BackCompat" === XX.compatMode && XX.childNodes && XX.childNodes[0].type !== iX.DocumentType && (XX.childNodes[0].type === iX.Element && "xmlns" in XX.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === XX.childNodes[0].attributes.xmlns ? CX.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : CX.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), dX = CX), fX.add(dX, XX), (XX.type === iX.Document || XX.type === iX.Element) && !aX)
        for (const hX of XX.childNodes) {
          const RX = ff(hX, {
            doc: CX,
            mirror: fX,
            skipChild: !1,
            hackCss: nX,
            afterAppend: AX,
            cache: oX
          });
          if (RX) {
            if (hX.isShadow && uX(dX) && dX.shadowRoot) dX.shadowRoot.appendChild(RX);
            else if (XX.type === iX.Document && hX.type == iX.Element) {
              const XX = RX;
              let CX = null;
              XX.childNodes.forEach((XX => {
                "BODY" === XX.nodeName && (CX = XX)
              })), CX ? (XX.removeChild(CX), dX.appendChild(RX), XX.appendChild(CX)) : dX.appendChild(RX)
            } else dX.appendChild(RX);
            AX && AX(RX, hX.id)
          } else console.warn("Failed to rebuild", hX)
        }
      return dX
    }

    function af(XX, RX) {
      Xf(RX);
      const {
        doc: CX,
        onVisit: fX,
        hackCss: aX = !0,
        afterAppend: nX,
        cache: AX,
        mirror: oX = new ZX
      } = RX, LX = ff(XX, {
        doc: CX,
        mirror: oX,
        skipChild: !1,
        hackCss: aX,
        afterAppend: nX,
        cache: AX
      });
      return function(XX, RX) {
        for (const fX of XX.getIds()) XX.has(fX) && (CX = XX.CfX(fX), RX(CX));
        var CX
      }(oX, (XX => {
        fX && fX(XX),
          function(XX, RX) {
            const CX = RX.getMeta(XX);
            if ((null == CX ? void 0 : CX.type) !== iX.Element) return;
            const fX = XX;
            for (const aX in CX.attributes) {
              if (!Object.prototype.hasOwnProperty.call(CX.attributes, aX) || !aX.startsWith("rr_")) continue;
              const XX = CX.attributes[aX];
              "rr_scrollLeft" === aX && (fX.scrollLeft = XX), "rr_scrollTop" === aX && (fX.scrollTop = XX)
            }
          }(XX, oX)
      })), LX
    }
    var nf = Object.defineProperty,
      Af = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? nf(XX, RX, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: CX
      }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX),
      of = Object.defineProperty,
      Lf = (XX, RX, CX) => ((XX, RX, CX) => RX in XX ? of(XX, RX, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: CX
      }) : XX[RX] = CX)(XX, "symbol" !== typeof RX ? RX + "" : RX, CX);
    Date.now().toString();
    let df = class {
      constructor() {
        Lf(this, "idNodeMap", new Map), Lf(this, "nodeMetaMap", new WeakMap)
      }
      getId(XX) {
        var RX;
        if (!XX) return -1;
        return (null == (RX = this.getMeta(XX)) ? void 0 : RX.id) ?? -1
      }
      CfX(XX) {
        return this.idNodeMap.get(XX) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(XX) {
        return this.nodeMetaMap.get(XX) || null
      }
      removeNodeFromMap(XX) {
        const RX = this.getId(XX);
        this.idNodeMap.delete(RX), XX.childNodes && XX.childNodes.forEach((XX => this.removeNodeFromMap(XX)))
      }
      has(XX) {
        return this.idNodeMap.has(XX)
      }
      hasNode(XX) {
        return this.nodeMetaMap.has(XX)
      }
      add(XX, RX) {
        const CX = RX.id;
        this.idNodeMap.set(CX, XX), this.nodeMetaMap.set(XX, RX)
      }
      replace(XX, RX) {
        const CX = this.CfX(XX);
        if (CX) {
          const XX = this.nodeMetaMap.get(CX);
          XX && this.nodeMetaMap.set(RX, XX)
        }
        this.idNodeMap.set(XX, RX)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function hf(XX) {
      return XX && XX.__esModule && Object.prototype.hasOwnProperty.call(XX, "default") ? XX.default : XX
    }

    function Pf(XX) {
      if (XX.__esModule) return XX;
      var RX = XX.default;
      if ("function" == typeof RX) {
        var CX = function XX() {
          return this instanceof XX ? Reflect.construct(RX, arguments, this.constructor) : RX.apply(this, arguments)
        };
        CX.prototype = RX.prototype
      } else CX = {};
      return Object.defineProperty(CX, "__esModule", {
        value: !0
      }), Object.keys(XX).forEach((function(RX) {
        var fX = Object.getOwnPropertyDescriptor(XX, RX);
        Object.defineProperty(CX, RX, fX.get ? fX : {
          enumerable: !0,
          get: function() {
            return XX[RX]
          }
        })
      })), CX
    }
    var Gf, Nf = {
      exports: {}
    };

    function ef() {
      if (Gf) return Nf.exports;
      Gf = 1;
      var XX = String,
        RX = function() {
          return {
            isColorSupported: !1,
            reset: XX,
            bold: XX,
            dim: XX,
            italic: XX,
            underline: XX,
            inverse: XX,
            hidden: XX,
            strikethrough: XX,
            black: XX,
            red: XX,
            green: XX,
            yellow: XX,
            blue: XX,
            magenta: XX,
            cyan: XX,
            white: XX,
            gray: XX,
            bgBlack: XX,
            bgRed: XX,
            bgGreen: XX,
            bgYellow: XX,
            bgBlue: XX,
            bgMagenta: XX,
            bgCyan: XX,
            bgWhite: XX
          }
        };
      return Nf.exports = RX(), Nf.exports.createColors = RX, Nf.exports
    }
    const bf = Pf(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Qf, Tf;

    function uf() {
      if (Tf) return Qf;
      Tf = 1;
      let XX = ef(),
        RX = bf;
      class CX extends Error {
        constructor(XX, RX, fX, aX, nX, AX) {
          super(XX), this.name = "CssSyntaxError", this.reason = XX, nX && (this.file = nX), aX && (this.source = aX), AX && (this.plugin = AX), "undefined" !== typeof RX && "undefined" !== typeof fX && ("number" === typeof RX ? (this.line = RX, this.column = fX) : (this.line = RX.line, this.column = RX.column, this.endLine = fX.line, this.endColumn = fX.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, CX)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(CX) {
          if (!this.source) return "";
          let fX = this.source;
          null == CX && (CX = XX.isColorSupported), RX && CX && (fX = RX(fX));
          let aX, nX, AX = fX.split(/\r?\n/),
            oX = Math.max(this.line - 3, 0),
            iX = Math.min(this.line + 2, AX.length),
            LX = String(iX).length;
          if (CX) {
            let {
              bold: RX,
              gray: CX,
              red: fX
            } = XX.createColors(!0);
            aX = XX => RX(fX(XX)), nX = XX => CX(XX)
          } else aX = nX = XX => XX;
          return AX.slice(oX, iX).map(((XX, RX) => {
            let CX = oX + 1 + RX,
              fX = " " + (" " + CX).slice(-LX) + " | ";
            if (CX === this.line) {
              let RX = nX(fX.replace(/\d/g, " ")) + XX.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aX(">") + nX(fX) + XX + "\n " + RX + aX("^")
            }
            return " " + nX(fX) + XX
          })).join("\n")
        }
        toString() {
          let XX = this.showSourceCode();
          return XX && (XX = "\n\n" + XX + "\n"), this.name + ": " + this.message + XX
        }
      }
      return Qf = CX, CX.default = CX, Qf
    }
    var jf, Sf, zf, Wf, Zf, Jf, pf, Bf, Vf, Mf, Uf, Ff, xf, yf, kf, mf, vf, Kf, qf, lf, Yf, Df, If, wf, Hf, sf, Of, gf, Ef, tf, rf, Xa, Ra, Ca, fa, aa, na, Aa, oa, ia, La, ca, da, ha, Pa, Ga, Na, ea, ba, Qa, Ta, ua, ja, Sa = {};

    function za() {
      return jf || (jf = 1, Sa.isClean = Symbol("isClean"), Sa.my = Symbol("my")), Sa
    }

    function Wa() {
      if (zf) return Sf;
      zf = 1;
      const XX = {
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
      class RX {
        constructor(XX) {
          this.builder = XX
        }
        atrule(XX, RX) {
          let CX = "@" + XX.name,
            fX = XX.params ? this.rawValue(XX, "params") : "";
          if ("undefined" !== typeof XX.raws.afterName ? CX += XX.raws.afterName : fX && (CX += " "), XX.nodes) this.block(XX, CX + fX);
          else {
            let aX = (XX.raws.between || "") + (RX ? ";" : "");
            this.builder(CX + fX + aX, XX)
          }
        }
        beforeAfter(XX, RX) {
          let CX;
          CX = "decl" === XX.type ? this.raw(XX, null, "beforeDecl") : "comment" === XX.type ? this.raw(XX, null, "beforeComment") : "before" === RX ? this.raw(XX, null, "beforeRule") : this.raw(XX, null, "beforeClose");
          let fX = XX.parent,
            aX = 0;
          for (; fX && "root" !== fX.type;) aX += 1, fX = fX.parent;
          if (CX.includes("\n")) {
            let RX = this.raw(XX, null, "indent");
            if (RX.length)
              for (let XX = 0; XX < aX; XX++) CX += RX
          }
          return CX
        }
        block(XX, RX) {
          let CX, fX = this.raw(XX, "between", "beforeOpen");
          this.builder(RX + fX + "{", XX, "start"), XX.nodes && XX.nodes.length ? (this.body(XX), CX = this.raw(XX, "after")) : CX = this.raw(XX, "after", "emptyBody"), CX && this.builder(CX), this.builder("}", XX, "end")
        }
        body(XX) {
          let RX = XX.nodes.length - 1;
          for (; RX > 0 && "comment" === XX.nodes[RX].type;) RX -= 1;
          let CX = this.raw(XX, "semicolon");
          for (let fX = 0; fX < XX.nodes.length; fX++) {
            let aX = XX.nodes[fX],
              nX = this.raw(aX, "before");
            nX && this.builder(nX), this.stringify(aX, RX !== fX || CX)
          }
        }
        comment(XX) {
          let RX = this.raw(XX, "left", "commentLeft"),
            CX = this.raw(XX, "right", "commentRight");
          this.builder("/*" + RX + XX.text + CX + "*/", XX)
        }
        decl(XX, RX) {
          let CX = this.raw(XX, "between", "colon"),
            fX = XX.prop + CX + this.rawValue(XX, "value");
          XX.important && (fX += XX.raws.important || " !important"), RX && (fX += ";"), this.builder(fX, XX)
        }
        document(XX) {
          this.body(XX)
        }
        raw(RX, CX, fX) {
          let aX;
          if (fX || (fX = CX), CX && (aX = RX.raws[CX], "undefined" !== typeof aX)) return aX;
          let nX = RX.parent;
          if ("before" === fX) {
            if (!nX || "root" === nX.type && nX.first === RX) return "";
            if (nX && "document" === nX.type) return ""
          }
          if (!nX) return XX[fX];
          let AX = RX.root();
          if (AX.rawCache || (AX.rawCache = {}), "undefined" !== typeof AX.rawCache[fX]) return AX.rawCache[fX];
          if ("before" === fX || "after" === fX) return this.beforeAfter(RX, fX);
          {
            let XX = "raw" + ((oX = fX)[0].toUpperCase() + oX.slice(1));
            this[XX] ? aX = this[XX](AX, RX) : AX.walk((XX => {
              if (aX = XX.raws[CX], "undefined" !== typeof aX) return !1
            }))
          }
          var oX;
          return "undefined" === typeof aX && (aX = XX[fX]), AX.rawCache[fX] = aX, aX
        }
        rawBeforeClose(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && XX.nodes.length > 0 && "undefined" !== typeof XX.raws.after) return RX = XX.raws.after, RX.includes("\n") && (RX = RX.replace(/[^\n]+$/, "")), !1
          })), RX && (RX = RX.replace(/\S/g, "")), RX
        }
        rawBeforeComment(XX, RX) {
          let CX;
          return XX.walkComments((XX => {
            if ("undefined" !== typeof XX.raws.before) return CX = XX.raws.before, CX.includes("\n") && (CX = CX.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof CX ? CX = this.raw(RX, null, "beforeDecl") : CX && (CX = CX.replace(/\S/g, "")), CX
        }
        rawBeforeDecl(XX, RX) {
          let CX;
          return XX.walkDecls((XX => {
            if ("undefined" !== typeof XX.raws.before) return CX = XX.raws.before, CX.includes("\n") && (CX = CX.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof CX ? CX = this.raw(RX, null, "beforeRule") : CX && (CX = CX.replace(/\S/g, "")), CX
        }
        rawBeforeOpen(XX) {
          let RX;
          return XX.walk((XX => {
            if ("decl" !== XX.type && (RX = XX.raws.between, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawBeforeRule(XX) {
          let RX;
          return XX.walk((CX => {
            if (CX.nodes && (CX.parent !== XX || XX.first !== CX) && "undefined" !== typeof CX.raws.before) return RX = CX.raws.before, RX.includes("\n") && (RX = RX.replace(/[^\n]+$/, "")), !1
          })), RX && (RX = RX.replace(/\S/g, "")), RX
        }
        rawColon(XX) {
          let RX;
          return XX.walkDecls((XX => {
            if ("undefined" !== typeof XX.raws.between) return RX = XX.raws.between.replace(/[^\s:]/g, ""), !1
          })), RX
        }
        rawEmptyBody(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && 0 === XX.nodes.length && (RX = XX.raws.after, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawIndent(XX) {
          if (XX.raws.indent) return XX.raws.indent;
          let RX;
          return XX.walk((CX => {
            let fX = CX.parent;
            if (fX && fX !== XX && fX.parent && fX.parent === XX && "undefined" !== typeof CX.raws.before) {
              let XX = CX.raws.before.split("\n");
              return RX = XX[XX.length - 1], RX = RX.replace(/\S/g, ""), !1
            }
          })), RX
        }
        rawSemicolon(XX) {
          let RX;
          return XX.walk((XX => {
            if (XX.nodes && XX.nodes.length && "decl" === XX.last.type && (RX = XX.raws.semicolon, "undefined" !== typeof RX)) return !1
          })), RX
        }
        rawValue(XX, RX) {
          let CX = XX[RX],
            fX = XX.raws[RX];
          return fX && fX.value === CX ? fX.raw : CX
        }
        root(XX) {
          this.body(XX), XX.raws.after && this.builder(XX.raws.after)
        }
        rule(XX) {
          this.block(XX, this.rawValue(XX, "selector")), XX.raws.ownSemicolon && this.builder(XX.raws.ownSemicolon, XX, "end")
        }
        stringify(XX, RX) {
          if (!this[XX.type]) throw new Error("Unknown AST node type " + XX.type + ". Maybe you need to change PostCSS stringifier.");
          this[XX.type](XX, RX)
        }
      }
      return Sf = RX, RX.default = RX, Sf
    }

    function Za() {
      if (Zf) return Wf;
      Zf = 1;
      let XX = Wa();

      function RX(RX, CX) {
        new XX(CX).stringify(RX)
      }
      return Wf = RX, RX.default = RX, Wf
    }

    function Ja() {
      if (pf) return Jf;
      pf = 1;
      let {
        isClean: XX,
        my: RX
      } = za(), CX = uf(), fX = Wa(), aX = Za();

      function nX(XX, RX) {
        let CX = new XX.constructor;
        for (let fX in XX) {
          if (!Object.prototype.hasOwnProperty.call(XX, fX)) continue;
          if ("proxyCache" === fX) continue;
          let aX = XX[fX],
            AX = typeof aX;
          "parent" === fX && "object" === AX ? RX && (CX[fX] = RX) : "source" === fX ? CX[fX] = aX : Array.isArray(aX) ? CX[fX] = aX.map((XX => nX(XX, CX))) : ("object" === AX && null !== aX && (aX = nX(aX)), CX[fX] = aX)
        }
        return CX
      }
      class AX {
        constructor() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[XX] = !1, this[RX] = !0;
          for (let XX in CX)
            if ("nodes" === XX) {
              this.nodes = [];
              for (let RX of CX[XX]) "function" === typeof RX.clone ? this.append(RX.clone()) : this.append(RX)
            } else this[XX] = CX[XX]
        }
        addToError(XX) {
          if (XX.postcssNode = this, XX.stack && this.source && /\n\s{4}at /.test(XX.stack)) {
            let RX = this.source;
            XX.stack = XX.stack.replace(/\n\s{4}at /, `$&${RX.input.from}:${RX.start.line}:${RX.start.column}$&`)
          }
          return XX
        }
        after(XX) {
          return this.parent.insertAfter(this, XX), this
        }
        assign() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let RX in XX) this[RX] = XX[RX];
          return this
        }
        before(XX) {
          return this.parent.insertBefore(this, XX), this
        }
        cleanRaws(XX) {
          delete this.raws.before, delete this.raws.after, XX || delete this.raws.between
        }
        clone() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = nX(this);
          for (let CX in XX) RX[CX] = XX[CX];
          return RX
        }
        cloneAfter() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = this.clone(XX);
          return this.parent.insertAfter(this, RX), RX
        }
        cloneBefore() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RX = this.clone(XX);
          return this.parent.insertBefore(this, RX), RX
        }
        error(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: CX,
              start: fX
            } = this.rangeBy(RX);
            return this.source.input.error(XX, {
              column: fX.column,
              line: fX.line
            }, {
              column: CX.column,
              line: CX.line
            }, RX)
          }
          return new CX(XX)
        }
        getProxyProcessor() {
          return {
            get: (XX, RX) => "proxyOf" === RX ? XX : "root" === RX ? () => XX.root().toProxy() : XX[RX],
            set: (XX, RX, CX) => (XX[RX] === CX || (XX[RX] = CX, "prop" !== RX && "value" !== RX && "name" !== RX && "params" !== RX && "important" !== RX && "text" !== RX || XX.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[XX]) {
            this[XX] = !1;
            let RX = this;
            for (; RX = RX.parent;) RX[XX] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let XX = this.parent.index(this);
          return this.parent.nodes[XX + 1]
        }
        positionBy(XX, RX) {
          let CX = this.source.start;
          if (XX.index) CX = this.positionInside(XX.index, RX);
          else if (XX.word) {
            let fX = (RX = this.toString()).indexOf(XX.word); - 1 !== fX && (CX = this.positionInside(fX, RX))
          }
          return CX
        }
        positionInside(XX, RX) {
          let CX = RX || this.toString(),
            fX = this.source.start.column,
            aX = this.source.start.line;
          for (let nX = 0; nX < XX; nX++) "\n" === CX[nX] ? (fX = 1, aX += 1) : fX += 1;
          return {
            column: fX,
            line: aX
          }
        }
        prev() {
          if (!this.parent) return;
          let XX = this.parent.index(this);
          return this.parent.nodes[XX - 1]
        }
        rangeBy(XX) {
          let RX = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            CX = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: RX.column + 1,
              line: RX.line
            };
          if (XX.word) {
            let fX = this.toString(),
              aX = fX.indexOf(XX.word); - 1 !== aX && (RX = this.positionInside(aX, fX), CX = this.positionInside(aX + XX.word.length, fX))
          } else XX.start ? RX = {
            column: XX.start.column,
            line: XX.start.line
          } : XX.index && (RX = this.positionInside(XX.index)), XX.end ? CX = {
            column: XX.end.column,
            line: XX.end.line
          } : "number" === typeof XX.endIndex ? CX = this.positionInside(XX.endIndex) : XX.index && (CX = this.positionInside(XX.index + 1));
          return (CX.line < RX.line || CX.line === RX.line && CX.column <= RX.column) && (CX = {
            column: RX.column + 1,
            line: RX.line
          }), {
            end: CX,
            start: RX
          }
        }
        raw(XX, RX) {
          return (new fX).raw(this, XX, RX)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let fX = this,
              aX = !1;
            for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
            for (let XX of RX) XX === this ? aX = !0 : aX ? (this.parent.insertAfter(fX, XX), fX = XX) : this.parent.insertBefore(fX, XX);
            aX || this.remove()
          }
          return this
        }
        root() {
          let XX = this;
          for (; XX.parent && "document" !== XX.parent.type;) XX = XX.parent;
          return XX
        }
        toJSON(XX, RX) {
          let CX = {},
            fX = null == RX;
          RX = RX || new Map;
          let aX = 0;
          for (let nX in this) {
            if (!Object.prototype.hasOwnProperty.call(this, nX)) continue;
            if ("parent" === nX || "proxyCache" === nX) continue;
            let XX = this[nX];
            if (Array.isArray(XX)) CX[nX] = XX.map((XX => "object" === typeof XX && XX.toJSON ? XX.toJSON(null, RX) : XX));
            else if ("object" === typeof XX && XX.toJSON) CX[nX] = XX.toJSON(null, RX);
            else if ("source" === nX) {
              let fX = RX.get(XX.input);
              null == fX && (fX = aX, RX.set(XX.input, aX), aX++), CX[nX] = {
                end: XX.end,
                inputId: fX,
                start: XX.start
              }
            } else CX[nX] = XX
          }
          return fX && (CX.inputs = [...RX.keys()].map((XX => XX.toJSON()))), CX
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aX;
          XX.stringify && (XX = XX.stringify);
          let RX = "";
          return XX(this, (XX => {
            RX += XX
          })), RX
        }
        warn(XX, RX, CX) {
          let fX = {
            node: this
          };
          for (let aX in CX) fX[aX] = CX[aX];
          return XX.warn(RX, fX)
        }
        get proxyOf() {
          return this
        }
      }
      return Jf = AX, AX.default = AX, Jf
    }

    function pa() {
      if (Vf) return Bf;
      Vf = 1;
      let XX = Ja();
      class RX extends XX {
        constructor(XX) {
          XX && "undefined" !== typeof XX.value && "string" !== typeof XX.value && (XX = {
            ...XX,
            value: String(XX.value)
          }), super(XX), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Bf = RX, RX.default = RX, Bf
    }

    function Ba() {
      if (Uf) return Mf;
      Uf = 1;
      return Mf = {
        nanoid: function() {
          let XX = "",
            RX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; RX--;) XX += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return XX
        },
        customAlphabet: function(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let CX = "",
              fX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RX;
            for (; fX--;) CX += XX[Math.random() * XX.length | 0];
            return CX
          }
        }
      }, Mf
    }

    function Va() {
      if (xf) return Ff;
      xf = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bf, {
        existsSync: CX,
        readFileSync: fX
      } = bf, {
        dirname: aX,
        join: nX
      } = bf;
      class AX {
        constructor(XX, RX) {
          if (!1 === RX.map) return;
          this.loadAnnotation(XX), this.inline = this.startWith(this.annotation, "data:");
          let CX = RX.map ? RX.map.prev : void 0,
            fX = this.loadMap(RX.from, CX);
          !this.mapFile && RX.from && (this.mapFile = RX.from), this.mapFile && (this.root = aX(this.mapFile)), fX && (this.text = fX)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new XX(this.text)), this.consumerCache
        }
        decodeInline(XX) {
          if (/^data:application\/json;charset=utf-?8,/.test(XX) || /^data:application\/json,/.test(XX)) return decodeURIComponent(XX.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(XX) || /^data:application\/json;base64,/.test(XX)) return RX = XX.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(RX, "base64").toString() : window.atob(RX);
          var RX;
          let CX = XX.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + CX)
        }
        getAnnotationURL(XX) {
          return XX.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(XX) {
          return "object" === typeof XX && ("string" === typeof XX.mappings || "string" === typeof XX._mappings || Array.isArray(XX.sections))
        }
        loadAnnotation(XX) {
          let RX = XX.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!RX) return;
          let CX = XX.lastIndexOf(RX.pop()),
            fX = XX.indexOf("*/", CX);
          CX > -1 && fX > -1 && (this.annotation = this.getAnnotationURL(XX.substring(CX, fX)))
        }
        loadFile(XX) {
          if (this.root = aX(XX), CX(XX)) return this.mapFile = XX, fX(XX, "utf-8").toString().trim()
        }
        loadMap(CX, fX) {
          if (!1 === fX) return !1;
          if (fX) {
            if ("string" === typeof fX) return fX;
            if ("function" !== typeof fX) {
              if (fX instanceof XX) return RX.fromSourceMap(fX).toString();
              if (fX instanceof RX) return fX.toString();
              if (this.isMap(fX)) return JSON.stringify(fX);
              throw new Error("Unsupported previous source map format: " + fX.toString())
            } {
              let XX = fX(CX);
              if (XX) {
                let RX = this.loadFile(XX);
                if (!RX) throw new Error("Unable to load previous source map: " + XX.toString());
                return RX
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let XX = this.annotation;
              return CX && (XX = nX(aX(CX), XX)), this.loadFile(XX)
            }
          }
        }
        startWith(XX, RX) {
          return !!XX && XX.substr(0, RX.length) === RX
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ff = AX, AX.default = AX, Ff
    }

    function Ma() {
      if (kf) return yf;
      kf = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bf, {
        fileURLToPath: CX,
        pathToFileURL: fX
      } = bf, {
        isAbsolute: aX,
        resolve: nX
      } = bf, {
        nanoid: AX
      } = Ba(), oX = bf, iX = uf(), LX = Va(), cX = Symbol("fromOffsetCache"), dX = Boolean(XX && RX), hX = Boolean(nX && aX);
      class PX {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === XX || "undefined" === typeof XX || "object" === typeof XX && !XX.toString) throw new Error(`PostCSS received ${XX} instead of CSS string`);
          if (this.css = XX.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, RX.from && (!hX || /^\w+:\/\//.test(RX.from) || aX(RX.from) ? this.file = RX.from : this.file = nX(RX.from)), hX && dX) {
            let XX = new LX(this.css, RX);
            if (XX.text) {
              this.map = XX;
              let RX = XX.consumer().file;
              !this.file && RX && (this.file = this.mapResolve(RX))
            }
          }
          this.file || (this.id = "<input css " + AX(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(XX, RX, CX) {
          let aX, nX, AX, oX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (RX && "object" === typeof RX) {
            let XX = RX,
              fX = CX;
            if ("number" === typeof XX.offset) {
              let fX = this.fromOffset(XX.offset);
              RX = fX.line, CX = fX.col
            } else RX = XX.line, CX = XX.column;
            if ("number" === typeof fX.offset) {
              let XX = this.fromOffset(fX.offset);
              nX = XX.line, AX = XX.col
            } else nX = fX.line, AX = fX.column
          } else if (!CX) {
            let XX = this.fromOffset(RX);
            RX = XX.line, CX = XX.col
          }
          let LX = this.origin(RX, CX, nX, AX);
          return aX = LX ? new iX(XX, void 0 === LX.endLine ? LX.line : {
            column: LX.column,
            line: LX.line
          }, void 0 === LX.endLine ? LX.column : {
            column: LX.endColumn,
            line: LX.endLine
          }, LX.source, LX.file, oX.plugin) : new iX(XX, void 0 === nX ? RX : {
            column: CX,
            line: RX
          }, void 0 === nX ? CX : {
            column: AX,
            line: nX
          }, this.css, this.file, oX.plugin), aX.input = {
            column: CX,
            endColumn: AX,
            endLine: nX,
            line: RX,
            source: this.css
          }, this.file && (fX && (aX.input.url = fX(this.file).toString()), aX.input.file = this.file), aX
        }
        fromOffset(XX) {
          let RX, CX;
          if (this[cX]) CX = this[cX];
          else {
            let XX = this.css.split("\n");
            CX = new Array(XX.length);
            let RX = 0;
            for (let fX = 0, aX = XX.length; fX < aX; fX++) CX[fX] = RX, RX += XX[fX].length + 1;
            this[cX] = CX
          }
          RX = CX[CX.length - 1];
          let fX = 0;
          if (XX >= RX) fX = CX.length - 1;
          else {
            let RX, aX = CX.length - 2;
            for (; fX < aX;)
              if (RX = fX + (aX - fX >> 1), XX < CX[RX]) aX = RX - 1;
              else {
                if (!(XX >= CX[RX + 1])) {
                  fX = RX;
                  break
                }
                fX = RX + 1
              }
          }
          return {
            col: XX - CX[fX] + 1,
            line: fX + 1
          }
        }
        mapResolve(XX) {
          return /^\w+:\/\//.test(XX) ? XX : nX(this.map.consumer().sourceRoot || this.map.root || ".", XX)
        }
        origin(XX, RX, nX, AX) {
          if (!this.map) return !1;
          let oX, iX, LX = this.map.consumer(),
            cX = LX.originalPositionFor({
              column: RX,
              line: XX
            });
          if (!cX.source) return !1;
          "number" === typeof nX && (oX = LX.originalPositionFor({
            column: AX,
            line: nX
          })), iX = aX(cX.source) ? fX(cX.source) : new URL(cX.source, this.map.consumer().sourceRoot || fX(this.map.mapFile));
          let dX = {
            column: cX.column,
            endColumn: oX && oX.column,
            endLine: oX && oX.line,
            line: cX.line,
            url: iX.toString()
          };
          if ("file:" === iX.protocol) {
            if (!CX) throw new Error("file: protocol is not available in this PostCSS build");
            dX.file = CX(iX)
          }
          let hX = LX.sourceContentFor(cX.source);
          return hX && (dX.source = hX), dX
        }
        toJSON() {
          let XX = {};
          for (let RX of ["hasBOM", "css", "file", "id"]) null != this[RX] && (XX[RX] = this[RX]);
          return this.map && (XX.map = {
            ...this.map
          }, XX.map.consumerCache && (XX.map.consumerCache = void 0)), XX
        }
        get from() {
          return this.file || this.id
        }
      }
      return yf = PX, PX.default = PX, oX && oX.registerInput && oX.registerInput(PX), yf
    }

    function Ua() {
      if (vf) return mf;
      vf = 1;
      let {
        SourceMapConsumer: XX,
        SourceMapGenerator: RX
      } = bf, {
        dirname: CX,
        relative: fX,
        resolve: aX,
        sep: nX
      } = bf, {
        pathToFileURL: AX
      } = bf, oX = Ma(), iX = Boolean(XX && RX), LX = Boolean(CX && aX && fX && nX);
      return mf = class {
        constructor(XX, RX, CX, fX) {
          this.stringify = XX, this.mapOpts = CX.map || {}, this.root = RX, this.opts = CX, this.css = fX, this.originalCSS = fX, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let XX;
          XX = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let RX = "\n";
          this.css.includes("\r\n") && (RX = "\r\n"), this.css += RX + "/*# sourceMappingURL=" + XX + " */"
        }
        applyPrevMaps() {
          for (let RX of this.previous()) {
            let fX, aX = this.toUrl(this.path(RX.file)),
              nX = RX.root || CX(RX.file);
            !1 === this.mapOpts.sourcesContent ? (fX = new XX(RX.text), fX.sourcesContent && (fX.sourcesContent = null)) : fX = RX.consumer(), this.map.applySourceMap(fX, aX, this.toUrl(this.path(nX)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let XX;
              for (let RX = this.root.nodes.length - 1; RX >= 0; RX--) XX = this.root.nodes[RX], "comment" === XX.type && 0 === XX.text.indexOf("# sourceMappingURL=") && this.root.removeChild(RX)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), LX && iX && this.isMap()) return this.generateMap();
          {
            let XX = "";
            return this.stringify(this.root, (RX => {
              XX += RX
            })), [XX]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let XX = this.previous()[0].consumer();
            XX.file = this.outputFile(), this.map = RX.fromSourceMap(XX, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new RX({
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
          this.css = "", this.map = new RX({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let XX, CX, fX = 1,
            aX = 1,
            nX = "<no source>",
            AX = {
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
          this.stringify(this.root, ((RX, oX, iX) => {
            if (this.css += RX, oX && "end" !== iX && (AX.generated.line = fX, AX.generated.column = aX - 1, oX.source && oX.source.start ? (AX.source = this.sourcePath(oX), AX.original.line = oX.source.start.line, AX.original.column = oX.source.start.column - 1, this.map.addMapping(AX)) : (AX.source = nX, AX.original.line = 1, AX.original.column = 0, this.map.addMapping(AX))), XX = RX.match(/\n/g), XX ? (fX += XX.length, CX = RX.lastIndexOf("\n"), aX = RX.length - CX) : aX += RX.length, oX && "start" !== iX) {
              let XX = oX.parent || {
                raws: {}
              };
              ("decl" === oX.type || "atrule" === oX.type && !oX.nodes) && oX === XX.last && !XX.raws.semicolon || (oX.source && oX.source.end ? (AX.source = this.sourcePath(oX), AX.original.line = oX.source.end.line, AX.original.column = oX.source.end.column - 1, AX.generated.line = fX, AX.generated.column = aX - 2, this.map.addMapping(AX)) : (AX.source = nX, AX.original.line = 1, AX.original.column = 0, AX.generated.line = fX, AX.generated.column = aX - 1, this.map.addMapping(AX)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((XX => XX.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let XX = this.mapOpts.annotation;
          return ("undefined" === typeof XX || !0 === XX) && (!this.previous().length || this.previous().some((XX => XX.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((XX => XX.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(XX) {
          if (this.mapOpts.absolute) return XX;
          if (60 === XX.charCodeAt(0)) return XX;
          if (/^\w+:\/\//.test(XX)) return XX;
          let RX = this.memoizedPaths.get(XX);
          if (RX) return RX;
          let nX = this.opts.to ? CX(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (nX = CX(aX(nX, this.mapOpts.annotation)));
          let AX = fX(nX, XX);
          return this.memoizedPaths.set(XX, AX), AX
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((XX => {
              if (XX.source && XX.source.input.map) {
                let RX = XX.source.input.map;
                this.previousMaps.includes(RX) || this.previousMaps.push(RX)
              }
            }));
            else {
              let XX = new oX(this.originalCSS, this.opts);
              XX.map && this.previousMaps.push(XX.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let XX = {};
          if (this.root) this.root.walk((RX => {
            if (RX.source) {
              let CX = RX.source.input.from;
              if (CX && !XX[CX]) {
                XX[CX] = !0;
                let fX = this.usesFileUrls ? this.toFileUrl(CX) : this.toUrl(this.path(CX));
                this.map.setSourceContent(fX, RX.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let XX = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(XX, this.css)
          }
        }
        sourcePath(XX) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(XX.source.input.from) : this.toUrl(this.path(XX.source.input.from))
        }
        toBase64(XX) {
          return Buffer ? Buffer.from(XX).toString("base64") : window.btoa(unescape(encodeURIComponent(XX)))
        }
        toFileUrl(XX) {
          let RX = this.memoizedFileURLs.get(XX);
          if (RX) return RX;
          if (AX) {
            let RX = AX(XX).toString();
            return this.memoizedFileURLs.set(XX, RX), RX
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(XX) {
          let RX = this.memoizedURLs.get(XX);
          if (RX) return RX;
          "\\" === nX && (XX = XX.replace(/\\/g, "/"));
          let CX = encodeURI(XX).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(XX, CX), CX
        }
      }
    }

    function Fa() {
      if (qf) return Kf;
      qf = 1;
      let XX = Ja();
      class RX extends XX {
        constructor(XX) {
          super(XX), this.type = "comment"
        }
      }
      return Kf = RX, RX.default = RX, Kf
    }

    function xa() {
      if (Yf) return lf;
      Yf = 1;
      let XX, RX, CX, fX, {
          isClean: aX,
          my: nX
        } = za(),
        AX = pa(),
        oX = Fa(),
        iX = Ja();

      function LX(XX) {
        return XX.map((XX => (XX.nodes && (XX.nodes = LX(XX.nodes)), delete XX.source, XX)))
      }

      function cX(XX) {
        if (XX[aX] = !1, XX.proxyOf.nodes)
          for (let RX of XX.proxyOf.nodes) cX(RX)
      }
      class dX extends iX {
        append() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          for (let fX of RX) {
            let XX = this.normalize(fX, this.last);
            for (let RX of XX) this.proxyOf.nodes.push(RX)
          }
          return this.markDirty(), this
        }
        cleanRaws(XX) {
          if (super.cleanRaws(XX), this.nodes)
            for (let RX of this.nodes) RX.cleanRaws(XX)
        }
        each(XX) {
          if (!this.proxyOf.nodes) return;
          let RX, CX, fX = this.getIterator();
          for (; this.indexes[fX] < this.proxyOf.nodes.length && (RX = this.indexes[fX], CX = XX(this.proxyOf.nodes[RX], RX), !1 !== CX);) this.indexes[fX] += 1;
          return delete this.indexes[fX], CX
        }
        every(XX) {
          return this.nodes.every(XX)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let XX = this.lastEach;
          return this.indexes[XX] = 0, XX
        }
        getProxyProcessor() {
          return {
            get: (XX, RX) => "proxyOf" === RX ? XX : XX[RX] ? "each" === RX || "string" === typeof RX && RX.startsWith("walk") ? function() {
              for (var CX = arguments.length, fX = new Array(CX), aX = 0; aX < CX; aX++) fX[aX] = arguments[aX];
              return XX[RX](...fX.map((XX => "function" === typeof XX ? (RX, CX) => XX(RX.toProxy(), CX) : XX)))
            } : "every" === RX || "some" === RX ? CX => XX[RX]((function(XX) {
              for (var RX = arguments.length, fX = new Array(RX > 1 ? RX - 1 : 0), aX = 1; aX < RX; aX++) fX[aX - 1] = arguments[aX];
              return CX(XX.toProxy(), ...fX)
            })) : "root" === RX ? () => XX.root().toProxy() : "nodes" === RX ? XX.nodes.map((XX => XX.toProxy())) : "first" === RX || "last" === RX ? XX[RX].toProxy() : XX[RX] : XX[RX],
            set: (XX, RX, CX) => (XX[RX] === CX || (XX[RX] = CX, "name" !== RX && "params" !== RX && "selector" !== RX || XX.markDirty()), !0)
          }
        }
        index(XX) {
          return "number" === typeof XX ? XX : (XX.proxyOf && (XX = XX.proxyOf), this.proxyOf.nodes.indexOf(XX))
        }
        insertAfter(XX, RX) {
          let CX, fX = this.index(XX),
            aX = this.normalize(RX, this.proxyOf.nodes[fX]).reverse();
          fX = this.index(XX);
          for (let nX of aX) this.proxyOf.nodes.splice(fX + 1, 0, nX);
          for (let nX in this.indexes) CX = this.indexes[nX], fX < CX && (this.indexes[nX] = CX + aX.length);
          return this.markDirty(), this
        }
        insertBefore(XX, RX) {
          let CX, fX = this.index(XX),
            aX = 0 === fX && "prepend",
            nX = this.normalize(RX, this.proxyOf.nodes[fX], aX).reverse();
          fX = this.index(XX);
          for (let AX of nX) this.proxyOf.nodes.splice(fX, 0, AX);
          for (let AX in this.indexes) CX = this.indexes[AX], fX <= CX && (this.indexes[AX] = CX + nX.length);
          return this.markDirty(), this
        }
        normalize(fX, iX) {
          if ("string" === typeof fX) fX = LX(XX(fX).nodes);
          else if ("undefined" === typeof fX) fX = [];
          else if (Array.isArray(fX)) {
            fX = fX.slice(0);
            for (let XX of fX) XX.parent && XX.parent.removeChild(XX, "ignore")
          } else if ("root" === fX.type && "document" !== this.type) {
            fX = fX.nodes.slice(0);
            for (let XX of fX) XX.parent && XX.parent.removeChild(XX, "ignore")
          } else if (fX.type) fX = [fX];
          else if (fX.prop) {
            if ("undefined" === typeof fX.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof fX.value && (fX.value = String(fX.value)), fX = [new AX(fX)]
          } else if (fX.selector) fX = [new RX(fX)];
          else if (fX.name) fX = [new CX(fX)];
          else {
            if (!fX.text) throw new Error("Unknown node type in node creation");
            fX = [new oX(fX)]
          }
          return fX.map((XX => (XX[nX] || dX.rebuild(XX), (XX = XX.proxyOf).parent && XX.parent.removeChild(XX), XX[aX] && cX(XX), "undefined" === typeof XX.raws.before && iX && "undefined" !== typeof iX.raws.before && (XX.raws.before = iX.raws.before.replace(/\S/g, "")), XX.parent = this.proxyOf, XX)))
        }
        prepend() {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          RX = RX.reverse();
          for (let fX of RX) {
            let XX = this.normalize(fX, this.first, "prepend").reverse();
            for (let RX of XX) this.proxyOf.nodes.unshift(RX);
            for (let RX in this.indexes) this.indexes[RX] = this.indexes[RX] + XX.length
          }
          return this.markDirty(), this
        }
        push(XX) {
          return XX.parent = this, this.proxyOf.nodes.push(XX), this
        }
        removeAll() {
          for (let XX of this.proxyOf.nodes) XX.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(XX) {
          let RX;
          XX = this.index(XX), this.proxyOf.nodes[XX].parent = void 0, this.proxyOf.nodes.splice(XX, 1);
          for (let CX in this.indexes) RX = this.indexes[CX], RX >= XX && (this.indexes[CX] = RX - 1);
          return this.markDirty(), this
        }
        replaceValues(XX, RX, CX) {
          return CX || (CX = RX, RX = {}), this.walkDecls((fX => {
            RX.props && !RX.props.includes(fX.prop) || RX.fast && !fX.value.includes(RX.fast) || (fX.value = fX.value.replace(XX, CX))
          })), this.markDirty(), this
        }
        some(XX) {
          return this.nodes.some(XX)
        }
        walk(XX) {
          return this.each(((RX, CX) => {
            let fX;
            try {
              fX = XX(RX, CX)
            } catch (aX) {
              throw RX.addToError(aX)
            }
            return !1 !== fX && RX.walk && (fX = RX.walk(XX)), fX
          }))
        }
        walkAtRules(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("atrule" === CX.type && XX.test(CX.name)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("atrule" === CX.type && CX.name === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("atrule" === XX.type) return RX(XX, CX)
          })))
        }
        walkComments(XX) {
          return this.walk(((RX, CX) => {
            if ("comment" === RX.type) return XX(RX, CX)
          }))
        }
        walkDecls(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("decl" === CX.type && XX.test(CX.prop)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("decl" === CX.type && CX.prop === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("decl" === XX.type) return RX(XX, CX)
          })))
        }
        walkRules(XX, RX) {
          return RX ? XX instanceof RegExp ? this.walk(((CX, fX) => {
            if ("rule" === CX.type && XX.test(CX.selector)) return RX(CX, fX)
          })) : this.walk(((CX, fX) => {
            if ("rule" === CX.type && CX.selector === XX) return RX(CX, fX)
          })) : (RX = XX, this.walk(((XX, CX) => {
            if ("rule" === XX.type) return RX(XX, CX)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return dX.registerParse = RX => {
        XX = RX
      }, dX.registerRule = XX => {
        RX = XX
      }, dX.registerAtRule = XX => {
        CX = XX
      }, dX.registerRoot = XX => {
        fX = XX
      }, lf = dX, dX.default = dX, dX.rebuild = XX => {
        "atrule" === XX.type ? Object.setPrototypeOf(XX, CX.prototype) : "rule" === XX.type ? Object.setPrototypeOf(XX, RX.prototype) : "decl" === XX.type ? Object.setPrototypeOf(XX, AX.prototype) : "comment" === XX.type ? Object.setPrototypeOf(XX, oX.prototype) : "root" === XX.type && Object.setPrototypeOf(XX, fX.prototype), XX[nX] = !0, XX.nodes && XX.nodes.forEach((XX => {
          dX.rebuild(XX)
        }))
      }, lf
    }

    function ya() {
      if (If) return Df;
      If = 1;
      let XX, RX, CX = xa();
      class fX extends CX {
        constructor(XX) {
          super({
            type: "document",
            ...XX
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new XX(new RX, this, CX).stringify()
        }
      }
      return fX.registerLazyResult = RX => {
        XX = RX
      }, fX.registerProcessor = XX => {
        RX = XX
      }, Df = fX, fX.default = fX, Df
    }

    function ka() {
      if (Hf) return wf;
      Hf = 1;
      let XX = {};
      return wf = function(RX) {
        XX[RX] || (XX[RX] = !0, "undefined" !== typeof console && console.warn && console.warn(RX))
      }
    }

    function ma() {
      if (Of) return sf;
      Of = 1;
      class XX {
        constructor(XX) {
          let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = XX, RX.node && RX.node.source) {
            let XX = RX.node.rangeBy(RX);
            this.line = XX.start.line, this.column = XX.start.column, this.endLine = XX.end.line, this.endColumn = XX.end.column
          }
          for (let CX in RX) this[CX] = RX[CX]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return sf = XX, XX.default = XX, sf
    }

    function va() {
      if (Ef) return gf;
      Ef = 1;
      let XX = ma();
      class RX {
        constructor(XX, RX, CX) {
          this.processor = XX, this.messages = [], this.root = RX, this.opts = CX, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(RX) {
          let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          CX.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (CX.plugin = this.lastPlugin.postcssPlugin);
          let fX = new XX(RX, CX);
          return this.messages.push(fX), fX
        }
        warnings() {
          return this.messages.filter((XX => "warning" === XX.type))
        }
        get content() {
          return this.css
        }
      }
      return gf = RX, RX.default = RX, gf
    }

    function Ka() {
      if (Ra) return Xa;
      Ra = 1;
      let XX = xa();
      class RX extends XX {
        constructor(XX) {
          super(XX), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Xa = RX, RX.default = RX, XX.registerAtRule(RX), Xa
    }

    function qa() {
      if (fa) return Ca;
      fa = 1;
      let XX, RX, CX = xa();
      class fX extends CX {
        constructor(XX) {
          super(XX), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(XX, RX, CX) {
          let fX = super.normalize(XX);
          if (RX)
            if ("prepend" === CX) this.nodes.length > 1 ? RX.raws.before = this.nodes[1].raws.before : delete RX.raws.before;
            else if (this.first !== RX)
            for (let aX of fX) aX.raws.before = RX.raws.before;
          return fX
        }
        removeChild(XX, RX) {
          let CX = this.index(XX);
          return !RX && 0 === CX && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[CX].raws.before), super.removeChild(XX)
        }
        toResult() {
          let CX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new XX(new RX, this, CX).stringify()
        }
      }
      return fX.registerLazyResult = RX => {
        XX = RX
      }, fX.registerProcessor = XX => {
        RX = XX
      }, Ca = fX, fX.default = fX, CX.registerRoot(fX), Ca
    }

    function la() {
      if (na) return aa;
      na = 1;
      let XX = {
        comma: RX => XX.split(RX, [","], !0),
        space: RX => XX.split(RX, [" ", "\n", "\t"]),
        split(XX, RX, CX) {
          let fX = [],
            aX = "",
            nX = !1,
            AX = 0,
            oX = !1,
            iX = "",
            LX = !1;
          for (let cX of XX) LX ? LX = !1 : "\\" === cX ? LX = !0 : oX ? cX === iX && (oX = !1) : '"' === cX || "'" === cX ? (oX = !0, iX = cX) : "(" === cX ? AX += 1 : ")" === cX ? AX > 0 && (AX -= 1) : 0 === AX && RX.includes(cX) && (nX = !0), nX ? ("" !== aX && fX.push(aX.trim()), aX = "", nX = !1) : aX += cX;
          return (CX || "" !== aX) && fX.push(aX.trim()), fX
        }
      };
      return aa = XX, XX.default = XX, aa
    }

    function Ya() {
      if (oa) return Aa;
      oa = 1;
      let XX = xa(),
        RX = la();
      class CX extends XX {
        constructor(XX) {
          super(XX), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return RX.comma(this.selector)
        }
        set selectors(XX) {
          let RX = this.selector ? this.selector.match(/,\s*/) : null,
            CX = RX ? RX[0] : "," + this.raw("between", "beforeOpen");
          this.selector = XX.join(CX)
        }
      }
      return Aa = CX, CX.default = CX, XX.registerRule(CX), Aa
    }

    function Da() {
      if (La) return ia;
      La = 1;
      let XX = pa(),
        RX = function() {
          if (rf) return tf;
          rf = 1;
          const XX = "'".charCodeAt(0),
            RX = '"'.charCodeAt(0),
            CX = "\\".charCodeAt(0),
            fX = "/".charCodeAt(0),
            aX = "\n".charCodeAt(0),
            nX = " ".charCodeAt(0),
            AX = "\f".charCodeAt(0),
            oX = "\t".charCodeAt(0),
            iX = "\r".charCodeAt(0),
            LX = "[".charCodeAt(0),
            cX = "]".charCodeAt(0),
            dX = "(".charCodeAt(0),
            hX = ")".charCodeAt(0),
            PX = "{".charCodeAt(0),
            GX = "}".charCodeAt(0),
            NX = ";".charCodeAt(0),
            eX = "*".charCodeAt(0),
            bX = ":".charCodeAt(0),
            QX = "@".charCodeAt(0),
            TX = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            uX = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            jX = /.[\r\n"'(/\\]/,
            SX = /[\da-f]/i;
          return tf = function(zX) {
            let WX, ZX, JX, pX, BX, VX, MX, UX, FX, xX, yX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              kX = zX.css.valueOf(),
              mX = yX.ignoreErrors,
              vX = kX.length,
              KX = 0,
              qX = [],
              lX = [];

            function YX(XX) {
              throw zX.error("Unclosed " + XX, KX)
            }
            return {
              back: function(XX) {
                lX.push(XX)
              },
              endOfFile: function() {
                return 0 === lX.length && KX >= vX
              },
              nextToken: function(zX) {
                if (lX.length) return lX.pop();
                if (KX >= vX) return;
                let yX = !!zX && zX.ignoreUnclosed;
                switch (WX = kX.charCodeAt(KX), WX) {
                  case aX:
                  case nX:
                  case oX:
                  case iX:
                  case AX:
                    ZX = KX;
                    do {
                      ZX += 1, WX = kX.charCodeAt(ZX)
                    } while (WX === nX || WX === aX || WX === oX || WX === iX || WX === AX);
                    xX = ["space", kX.slice(KX, ZX)], KX = ZX - 1;
                    break;
                  case LX:
                  case cX:
                  case PX:
                  case GX:
                  case bX:
                  case NX:
                  case hX: {
                    let XX = String.fromCharCode(WX);
                    xX = [XX, XX, KX];
                    break
                  }
                  case dX:
                    if (UX = qX.length ? qX.pop()[1] : "", FX = kX.charCodeAt(KX + 1), "url" === UX && FX !== XX && FX !== RX && FX !== nX && FX !== aX && FX !== oX && FX !== AX && FX !== iX) {
                      ZX = KX;
                      do {
                        if (VX = !1, ZX = kX.indexOf(")", ZX + 1), -1 === ZX) {
                          if (mX || yX) {
                            ZX = KX;
                            break
                          }
                          YX("bracket")
                        }
                        for (MX = ZX; kX.charCodeAt(MX - 1) === CX;) MX -= 1, VX = !VX
                      } while (VX);
                      xX = ["brackets", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX
                    } else ZX = kX.indexOf(")", KX + 1), pX = kX.slice(KX, ZX + 1), -1 === ZX || jX.test(pX) ? xX = ["(", "(", KX] : (xX = ["brackets", pX, KX, ZX], KX = ZX);
                    break;
                  case XX:
                  case RX:
                    JX = WX === XX ? "'" : '"', ZX = KX;
                    do {
                      if (VX = !1, ZX = kX.indexOf(JX, ZX + 1), -1 === ZX) {
                        if (mX || yX) {
                          ZX = KX + 1;
                          break
                        }
                        YX("string")
                      }
                      for (MX = ZX; kX.charCodeAt(MX - 1) === CX;) MX -= 1, VX = !VX
                    } while (VX);
                    xX = ["string", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  case QX:
                    TX.lastIndex = KX + 1, TX.test(kX), ZX = 0 === TX.lastIndex ? kX.length - 1 : TX.lastIndex - 2, xX = ["at-word", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  case CX:
                    for (ZX = KX, BX = !0; kX.charCodeAt(ZX + 1) === CX;) ZX += 1, BX = !BX;
                    if (WX = kX.charCodeAt(ZX + 1), BX && WX !== fX && WX !== nX && WX !== aX && WX !== oX && WX !== iX && WX !== AX && (ZX += 1, SX.test(kX.charAt(ZX)))) {
                      for (; SX.test(kX.charAt(ZX + 1));) ZX += 1;
                      kX.charCodeAt(ZX + 1) === nX && (ZX += 1)
                    }
                    xX = ["word", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX;
                    break;
                  default:
                    WX === fX && kX.charCodeAt(KX + 1) === eX ? (ZX = kX.indexOf("*/", KX + 2) + 1, 0 === ZX && (mX || yX ? ZX = kX.length : YX("comment")), xX = ["comment", kX.slice(KX, ZX + 1), KX, ZX], KX = ZX) : (uX.lastIndex = KX + 1, uX.test(kX), ZX = 0 === uX.lastIndex ? kX.length - 1 : uX.lastIndex - 2, xX = ["word", kX.slice(KX, ZX + 1), KX, ZX], qX.push(xX), KX = ZX)
                }
                return KX++, xX
              },
              position: function() {
                return KX
              }
            }
          }, tf
        }(),
        CX = Fa(),
        fX = Ka(),
        aX = qa(),
        nX = Ya();
      const AX = {
        empty: !0,
        space: !0
      };
      return ia = class {
        constructor(XX) {
          this.input = XX, this.root = new aX, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: XX,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(XX) {
          let RX, CX, aX, nX = new fX;
          nX.name = XX[1].slice(1), "" === nX.name && this.unnamedAtrule(nX, XX), this.init(nX, XX[2]);
          let AX = !1,
            oX = !1,
            iX = [],
            LX = [];
          for (; !this.tokenizer.endOfFile();) {
            if (RX = (XX = this.tokenizer.nextToken())[0], "(" === RX || "[" === RX ? LX.push("(" === RX ? ")" : "]") : "{" === RX && LX.length > 0 ? LX.push("}") : RX === LX[LX.length - 1] && LX.pop(), 0 === LX.length) {
              if (";" === RX) {
                nX.source.end = this.iW(XX[2]), nX.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === RX) {
                oX = !0;
                break
              }
              if ("}" === RX) {
                if (iX.length > 0) {
                  for (aX = iX.length - 1, CX = iX[aX]; CX && "space" === CX[0];) CX = iX[--aX];
                  CX && (nX.source.end = this.iW(CX[3] || CX[2]), nX.source.end.offset++)
                }
                this.end(XX);
                break
              }
              iX.push(XX)
            } else iX.push(XX);
            if (this.tokenizer.endOfFile()) {
              AX = !0;
              break
            }
          }
          nX.raws.between = this.spacesAndCommentsFromEnd(iX), iX.length ? (nX.raws.afterName = this.spacesAndCommentsFromStart(iX), this.raw(nX, "params", iX), AX && (XX = iX[iX.length - 1], nX.source.end = this.iW(XX[3] || XX[2]), nX.source.end.offset++, this.spaces = nX.raws.between, nX.raws.between = "")) : (nX.raws.afterName = "", nX.params = ""), oX && (nX.nodes = [], this.current = nX)
        }
        checkMissedSemicolon(XX) {
          let RX = this.colon(XX);
          if (!1 === RX) return;
          let CX, fX = 0;
          for (let aX = RX - 1; aX >= 0 && (CX = XX[aX], "space" === CX[0] || (fX += 1, 2 !== fX)); aX--);
          throw this.input.error("Missed semicolon", "word" === CX[0] ? CX[3] + 1 : CX[2])
        }
        colon(XX) {
          let RX, CX, fX, aX = 0;
          for (let [nX, AX] of XX.entries()) {
            if (RX = AX, CX = RX[0], "(" === CX && (aX += 1), ")" === CX && (aX -= 1), 0 === aX && ":" === CX) {
              if (fX) {
                if ("word" === fX[0] && "progid" === fX[1]) continue;
                return nX
              }
              this.doubleColon(RX)
            }
            fX = RX
          }
          return !1
        }
        comment(XX) {
          let RX = new CX;
          this.init(RX, XX[2]), RX.source.end = this.iW(XX[3] || XX[2]), RX.source.end.offset++;
          let fX = XX[1].slice(2, -2);
          if (/^\s*$/.test(fX)) RX.text = "", RX.raws.left = fX, RX.raws.right = "";
          else {
            let XX = fX.match(/^(\s*)([^]*\S)(\s*)$/);
            RX.text = XX[2], RX.raws.left = XX[1], RX.raws.right = XX[3]
          }
        }
        createTokenizer() {
          this.tokenizer = RX(this.input)
        }
        decl(RX, CX) {
          let fX = new XX;
          this.init(fX, RX[0][2]);
          let aX, nX = RX[RX.length - 1];
          for (";" === nX[0] && (this.semicolon = !0, RX.pop()), fX.source.end = this.iW(nX[3] || nX[2] || function(XX) {
              for (let RX = XX.length - 1; RX >= 0; RX--) {
                let CX = XX[RX],
                  fX = CX[3] || CX[2];
                if (fX) return fX
              }
            }(RX)), fX.source.end.offset++;
            "word" !== RX[0][0];) 1 === RX.length && this.unknownWord(RX), fX.raws.before += RX.shift()[1];
          for (fX.source.start = this.iW(RX[0][2]), fX.prop = ""; RX.length;) {
            let XX = RX[0][0];
            if (":" === XX || "space" === XX || "comment" === XX) break;
            fX.prop += RX.shift()[1]
          }
          for (fX.raws.between = ""; RX.length;) {
            if (aX = RX.shift(), ":" === aX[0]) {
              fX.raws.between += aX[1];
              break
            }
            "word" === aX[0] && /\w/.test(aX[1]) && this.unknownWord([aX]), fX.raws.between += aX[1]
          }
          "_" !== fX.prop[0] && "*" !== fX.prop[0] || (fX.raws.before += fX.prop[0], fX.prop = fX.prop.slice(1));
          let AX, oX = [];
          for (; RX.length && (AX = RX[0][0], "space" === AX || "comment" === AX);) oX.push(RX.shift());
          this.precheckMissedSemicolon(RX);
          for (let XX = RX.length - 1; XX >= 0; XX--) {
            if (aX = RX[XX], "!important" === aX[1].toLowerCase()) {
              fX.important = !0;
              let CX = this.stringFrom(RX, XX);
              CX = this.spacesFromEnd(RX) + CX, " !important" !== CX && (fX.raws.important = CX);
              break
            }
            if ("important" === aX[1].toLowerCase()) {
              let CX = RX.slice(0),
                aX = "";
              for (let RX = XX; RX > 0; RX--) {
                let XX = CX[RX][0];
                if (0 === aX.trim().indexOf("!") && "space" !== XX) break;
                aX = CX.pop()[1] + aX
              }
              0 === aX.trim().indexOf("!") && (fX.important = !0, fX.raws.important = aX, RX = CX)
            }
            if ("space" !== aX[0] && "comment" !== aX[0]) break
          }
          RX.some((XX => "space" !== XX[0] && "comment" !== XX[0])) && (fX.raws.between += oX.map((XX => XX[1])).join(""), oX = []), this.raw(fX, "value", oX.concat(RX), CX), fX.value.includes(":") && !CX && this.checkMissedSemicolon(RX)
        }
        doubleColon(XX) {
          throw this.input.error("Double colon", {
            offset: XX[2]
          }, {
            offset: XX[2] + XX[1].length
          })
        }
        emptyRule(XX) {
          let RX = new nX;
          this.init(RX, XX[2]), RX.selector = "", RX.raws.between = "", this.current = RX
        }
        end(XX) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.iW(XX[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(XX)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.iW(this.tokenizer.position())
        }
        freeSemicolon(XX) {
          if (this.spaces += XX[1], this.current.nodes) {
            let XX = this.current.nodes[this.current.nodes.length - 1];
            XX && "rule" === XX.type && !XX.raws.ownSemicolon && (XX.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        iW(XX) {
          let RX = this.input.fromOffset(XX);
          return {
            column: RX.col,
            line: RX.line,
            offset: XX
          }
        }
        init(XX, RX) {
          this.current.push(XX), XX.source = {
            input: this.input,
            start: this.iW(RX)
          }, XX.raws.before = this.spaces, this.spaces = "", "comment" !== XX.type && (this.semicolon = !1)
        }
        other(XX) {
          let RX = !1,
            CX = null,
            fX = !1,
            aX = null,
            nX = [],
            AX = XX[1].startsWith("--"),
            oX = [],
            iX = XX;
          for (; iX;) {
            if (CX = iX[0], oX.push(iX), "(" === CX || "[" === CX) aX || (aX = iX), nX.push("(" === CX ? ")" : "]");
            else if (AX && fX && "{" === CX) aX || (aX = iX), nX.push("}");
            else if (0 === nX.length) {
              if (";" === CX) {
                if (fX) return void this.decl(oX, AX);
                break
              }
              if ("{" === CX) return void this.rule(oX);
              if ("}" === CX) {
                this.tokenizer.back(oX.pop()), RX = !0;
                break
              }
              ":" === CX && (fX = !0)
            } else CX === nX[nX.length - 1] && (nX.pop(), 0 === nX.length && (aX = null));
            iX = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (RX = !0), nX.length > 0 && this.unclosedBracket(aX), RX && fX) {
            if (!AX)
              for (; oX.length && (iX = oX[oX.length - 1][0], "space" === iX || "comment" === iX);) this.tokenizer.back(oX.pop());
            this.decl(oX, AX)
          } else this.unknownWord(oX)
        }
        parse() {
          let XX;
          for (; !this.tokenizer.endOfFile();) switch (XX = this.tokenizer.nextToken(), XX[0]) {
            case "space":
              this.spaces += XX[1];
              break;
            case ";":
              this.freeSemicolon(XX);
              break;
            case "}":
              this.end(XX);
              break;
            case "comment":
              this.comment(XX);
              break;
            case "at-word":
              this.atrule(XX);
              break;
            case "{":
              this.emptyRule(XX);
              break;
            default:
              this.other(XX)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(XX, RX, CX, fX) {
          let aX, nX, oX, iX, LX = CX.length,
            cX = "",
            dX = !0;
          for (let hX = 0; hX < LX; hX += 1) aX = CX[hX], nX = aX[0], "space" !== nX || hX !== LX - 1 || fX ? "comment" === nX ? (iX = CX[hX - 1] ? CX[hX - 1][0] : "empty", oX = CX[hX + 1] ? CX[hX + 1][0] : "empty", AX[iX] || AX[oX] || "," === cX.slice(-1) ? dX = !1 : cX += aX[1]) : cX += aX[1] : dX = !1;
          if (!dX) {
            let fX = CX.reduce(((XX, RX) => XX + RX[1]), "");
            XX.raws[RX] = {
              raw: fX,
              value: cX
            }
          }
          XX[RX] = cX
        }
        rule(XX) {
          XX.pop();
          let RX = new nX;
          this.init(RX, XX[0][2]), RX.raws.between = this.spacesAndCommentsFromEnd(XX), this.raw(RX, "selector", XX), this.current = RX
        }
        spacesAndCommentsFromEnd(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[XX.length - 1][0], "space" === RX || "comment" === RX);) CX = XX.pop()[1] + CX;
          return CX
        }
        spacesAndCommentsFromStart(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[0][0], "space" === RX || "comment" === RX);) CX += XX.shift()[1];
          return CX
        }
        spacesFromEnd(XX) {
          let RX, CX = "";
          for (; XX.length && (RX = XX[XX.length - 1][0], "space" === RX);) CX = XX.pop()[1] + CX;
          return CX
        }
        stringFrom(XX, RX) {
          let CX = "";
          for (let fX = RX; fX < XX.length; fX++) CX += XX[fX][1];
          return XX.splice(RX, XX.length - RX), CX
        }
        unclosedBlock() {
          let XX = this.current.source.start;
          throw this.input.error("Unclosed block", XX.line, XX.column)
        }
        unclosedBracket(XX) {
          throw this.input.error("Unclosed bracket", {
            offset: XX[2]
          }, {
            offset: XX[2] + 1
          })
        }
        unexpectedClose(XX) {
          throw this.input.error("Unexpected }", {
            offset: XX[2]
          }, {
            offset: XX[2] + 1
          })
        }
        unknownWord(XX) {
          throw this.input.error("Unknown word", {
            offset: XX[0][2]
          }, {
            offset: XX[0][2] + XX[0][1].length
          })
        }
        unnamedAtrule(XX, RX) {
          throw this.input.error("At-rule without name", {
            offset: RX[2]
          }, {
            offset: RX[2] + RX[1].length
          })
        }
      }
    }

    function Ia() {
      if (da) return ca;
      da = 1;
      let XX = xa(),
        RX = Da(),
        CX = Ma();

      function fX(XX, fX) {
        let aX = new CX(XX, fX),
          nX = new RX(aX);
        try {
          nX.parse()
        } catch (AX) {
          throw AX
        }
        return nX.root
      }
      return ca = fX, fX.default = fX, XX.registerParse(fX), ca
    }

    function wa() {
      if (Pa) return ha;
      Pa = 1;
      let {
        isClean: XX,
        my: RX
      } = za(), CX = Ua(), fX = Za(), aX = xa(), nX = ya(), AX = (ka(), va()), oX = Ia(), iX = qa();
      const LX = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        cX = {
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
        dX = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hX(XX) {
        return "object" === typeof XX && "function" === typeof XX.then
      }

      function PX(XX) {
        let RX = !1,
          CX = LX[XX.type];
        return "decl" === XX.type ? RX = XX.prop.toLowerCase() : "atrule" === XX.type && (RX = XX.name.toLowerCase()), RX && XX.append ? [CX, CX + "-" + RX, 0, CX + "Exit", CX + "Exit-" + RX] : RX ? [CX, CX + "-" + RX, CX + "Exit", CX + "Exit-" + RX] : XX.append ? [CX, 0, CX + "Exit"] : [CX, CX + "Exit"]
      }

      function GX(XX) {
        let RX;
        return RX = "document" === XX.type ? ["Document", 0, "DocumentExit"] : "root" === XX.type ? ["Root", 0, "RootExit"] : PX(XX), {
          eventIndex: 0,
          events: RX,
          iterator: 0,
          node: XX,
          visitorIndex: 0,
          visitors: []
        }
      }

      function NX(RX) {
        return RX[XX] = !1, RX.nodes && RX.nodes.forEach((XX => NX(XX))), RX
      }
      let eX = {};
      class bX {
        constructor(XX, CX, fX) {
          let nX;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof CX || null === CX || "root" !== CX.type && "document" !== CX.type)
            if (CX instanceof bX || CX instanceof AX) nX = NX(CX.root), CX.map && ("undefined" === typeof fX.map && (fX.map = {}), fX.map.inline || (fX.map.inline = !1), fX.map.prev = CX.map);
            else {
              let XX = oX;
              fX.syntax && (XX = fX.syntax.parse), fX.parser && (XX = fX.parser), XX.parse && (XX = XX.parse);
              try {
                nX = XX(CX, fX)
              } catch (iX) {
                this.processed = !0, this.error = iX
              }
              nX && !nX[RX] && aX.rebuild(nX)
            }
          else nX = NX(CX);
          this.result = new AX(XX, nX, fX), this.helpers = {
            ...eX,
            postcss: eX,
            result: this.result
          }, this.plugins = this.processor.plugins.map((XX => "object" === typeof XX && XX.prepare ? {
            ...XX,
            ...XX.prepare(this.result)
          } : XX))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (XX) {
          return this.async().catch(XX)
        } finally(XX) {
          return this.async().then(XX, XX)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(XX, RX) {
          let CX = this.result.lastPlugin;
          try {
            RX && RX.addToError(XX), this.error = XX, "CssSyntaxError" !== XX.name || XX.plugin ? CX.postcssVersion : (XX.plugin = CX.postcssPlugin, XX.setMessage())
          } catch (fX) {
            console && console.error && console.error(fX)
          }
          return XX
        }
        prepareVisitors() {
          this.listeners = {};
          let XX = (XX, RX, CX) => {
            this.listeners[RX] || (this.listeners[RX] = []), this.listeners[RX].push([XX, CX])
          };
          for (let RX of this.plugins)
            if ("object" === typeof RX)
              for (let CX in RX) {
                if (!cX[CX] && /^[A-Z]/.test(CX)) throw new Error(`Unknown event ${CX} in ${RX.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!dX[CX])
                  if ("object" === typeof RX[CX])
                    for (let fX in RX[CX]) XX(RX, "*" === fX ? CX : CX + "-" + fX.toLowerCase(), RX[CX][fX]);
                  else "function" === typeof RX[CX] && XX(RX, CX, RX[CX])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let XX = 0; XX < this.plugins.length; XX++) {
            let CX = this.plugins[XX],
              fX = this.runOnRoot(CX);
            if (hX(fX)) try {
              await fX
            } catch (RX) {
              throw this.handleError(RX)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RX = this.result.root;
            for (; !RX[XX];) {
              RX[XX] = !0;
              let fX = [GX(RX)];
              for (; fX.length > 0;) {
                let XX = this.visitTick(fX);
                if (hX(XX)) try {
                  await XX
                } catch (CX) {
                  let XX = fX[fX.length - 1].node;
                  throw this.handleError(CX, XX)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [XX, fX] of this.listeners.OnceExit) {
                this.result.lastPlugin = XX;
                try {
                  if ("document" === RX.type) {
                    let XX = RX.nodes.map((XX => fX(XX, this.helpers)));
                    await Promise.all(XX)
                  } else await fX(RX, this.helpers)
                } catch (CX) {
                  throw this.handleError(CX)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(XX) {
          this.result.lastPlugin = XX;
          try {
            if ("object" === typeof XX && XX.Once) {
              if ("document" === this.result.root.type) {
                let RX = this.result.root.nodes.map((RX => XX.Once(RX, this.helpers)));
                return hX(RX[0]) ? Promise.all(RX) : RX
              }
              return XX.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof XX) return XX(this.result.root, this.result)
          } catch (RX) {
            throw this.handleError(RX)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let XX = this.result.opts,
            RX = fX;
          XX.syntax && (RX = XX.syntax.stringify), XX.stringifier && (RX = XX.stringifier), RX.stringify && (RX = RX.stringify);
          let aX = new CX(RX, this.result.root, this.result.opts).generate();
          return this.result.css = aX[0], this.result.map = aX[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let XX of this.plugins) {
            if (hX(this.runOnRoot(XX))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RX = this.result.root;
            for (; !RX[XX];) RX[XX] = !0, this.walkSync(RX);
            if (this.listeners.OnceExit)
              if ("document" === RX.type)
                for (let XX of RX.nodes) this.visitSync(this.listeners.OnceExit, XX);
              else this.visitSync(this.listeners.OnceExit, RX)
          }
          return this.result
        }
        then(XX, RX) {
          return this.async().then(XX, RX)
        }
        toString() {
          return this.css
        }
        visitSync(XX, RX) {
          for (let [fX, aX] of XX) {
            let XX;
            this.result.lastPlugin = fX;
            try {
              XX = aX(RX, this.helpers)
            } catch (CX) {
              throw this.handleError(CX, RX.proxyOf)
            }
            if ("root" !== RX.type && "document" !== RX.type && !RX.parent) return !0;
            if (hX(XX)) throw this.getAsyncError()
          }
        }
        visitTick(RX) {
          let CX = RX[RX.length - 1],
            {
              node: fX,
              visitors: aX
            } = CX;
          if ("root" !== fX.type && "document" !== fX.type && !fX.parent) return void RX.pop();
          if (aX.length > 0 && CX.visitorIndex < aX.length) {
            let [XX, RX] = aX[CX.visitorIndex];
            CX.visitorIndex += 1, CX.visitorIndex === aX.length && (CX.visitors = [], CX.visitorIndex = 0), this.result.lastPlugin = XX;
            try {
              return RX(fX.toProxy(), this.helpers)
            } catch (AX) {
              throw this.handleError(AX, fX)
            }
          }
          if (0 !== CX.iterator) {
            let aX, nX = CX.iterator;
            for (; aX = fX.nodes[fX.indexes[nX]];)
              if (fX.indexes[nX] += 1, !aX[XX]) return aX[XX] = !0, void RX.push(GX(aX));
            CX.iterator = 0, delete fX.indexes[nX]
          }
          let nX = CX.events;
          for (; CX.eventIndex < nX.length;) {
            let RX = nX[CX.eventIndex];
            if (CX.eventIndex += 1, 0 === RX) return void(fX.nodes && fX.nodes.length && (fX[XX] = !0, CX.iterator = fX.getIterator()));
            if (this.listeners[RX]) return void(CX.visitors = this.listeners[RX])
          }
          RX.pop()
        }
        walkSync(RX) {
          RX[XX] = !0;
          let CX = PX(RX);
          for (let fX of CX)
            if (0 === fX) RX.nodes && RX.each((RX => {
              RX[XX] || this.walkSync(RX)
            }));
            else {
              let XX = this.listeners[fX];
              if (XX && this.visitSync(XX, RX.toProxy())) return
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
      return bX.registerPostcss = XX => {
        eX = XX
      }, ha = bX, bX.default = bX, iX.registerLazyResult(bX), nX.registerLazyResult(bX), ha
    }

    function Ha() {
      if (ba) return ea;
      ba = 1;
      let XX = function() {
          if (Na) return Ga;
          Na = 1;
          let XX = Ua(),
            RX = Za(),
            CX = (ka(), Ia());
          const fX = va();
          class aX {
            constructor(CX, aX, nX) {
              let AX;
              aX = aX.toString(), this.stringified = !1, this._processor = CX, this._css = aX, this._opts = nX, this._map = void 0;
              let oX = RX;
              this.result = new fX(this._processor, AX, this._opts), this.result.css = aX;
              let iX = this;
              Object.defineProperty(this.result, "root", {
                get: () => iX.root
              });
              let LX = new XX(oX, AX, this._opts, aX);
              if (LX.isMap()) {
                let [XX, RX] = LX.generate();
                XX && (this.result.css = XX), RX && (this.result.map = RX)
              } else LX.clearAnnotation(), this.result.css = LX.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (XX) {
              return this.async().catch(XX)
            } finally(XX) {
              return this.async().then(XX, XX)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(XX, RX) {
              return this.async().then(XX, RX)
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
              let XX, RX = CX;
              try {
                XX = RX(this._css, this._opts)
              } catch (fX) {
                this.error = fX
              }
              if (this.error) throw this.error;
              return this._root = XX, XX
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ga = aX, aX.default = aX, Ga
        }(),
        RX = wa(),
        CX = ya(),
        fX = qa();
      class aX {
        constructor() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(XX)
        }
        normalize(XX) {
          let RX = [];
          for (let CX of XX)
            if (!0 === CX.postcss ? CX = CX() : CX.postcss && (CX = CX.postcss), "object" === typeof CX && Array.isArray(CX.plugins)) RX = RX.concat(CX.plugins);
            else if ("object" === typeof CX && CX.postcssPlugin) RX.push(CX);
          else if ("function" === typeof CX) RX.push(CX);
          else {
            if ("object" !== typeof CX || !CX.parse && !CX.stringify) throw new Error(CX + " is not a PostCSS plugin")
          }
          return RX
        }
        process(CX) {
          let fX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || fX.parser || fX.stringifier || fX.syntax ? new RX(this, CX, fX) : new XX(this, CX, fX)
        }
        use(XX) {
          return this.plugins = this.plugins.concat(this.normalize([XX])), this
        }
      }
      return ea = aX, aX.default = aX, fX.registerProcessor(aX), CX.registerProcessor(aX), ea
    }
    const sa = hf(function() {
      if (ja) return ua;
      ja = 1;
      let XX = uf(),
        RX = pa(),
        CX = wa(),
        fX = xa(),
        aX = Ha(),
        nX = Za(),
        AX = function() {
          if (Ta) return Qa;
          Ta = 1;
          let XX = pa(),
            RX = Va(),
            CX = Fa(),
            fX = Ka(),
            aX = Ma(),
            nX = qa(),
            AX = Ya();

          function oX(iX, LX) {
            if (Array.isArray(iX)) return iX.map((XX => oX(XX)));
            let {
              inputs: cX,
              ...dX
            } = iX;
            if (cX) {
              LX = [];
              for (let XX of cX) {
                let CX = {
                  ...XX,
                  __proto__: aX.prototype
                };
                CX.map && (CX.map = {
                  ...CX.map,
                  __proto__: RX.prototype
                }), LX.push(CX)
              }
            }
            if (dX.nodes && (dX.nodes = iX.nodes.map((XX => oX(XX, LX)))), dX.source) {
              let {
                inputId: XX,
                ...RX
              } = dX.source;
              dX.source = RX, null != XX && (dX.source.input = LX[XX])
            }
            if ("root" === dX.type) return new nX(dX);
            if ("decl" === dX.type) return new XX(dX);
            if ("rule" === dX.type) return new AX(dX);
            if ("comment" === dX.type) return new CX(dX);
            if ("atrule" === dX.type) return new fX(dX);
            throw new Error("Unknown node type: " + iX.type)
          }
          return Qa = oX, oX.default = oX, Qa
        }(),
        oX = ya(),
        iX = ma(),
        LX = Fa(),
        cX = Ka(),
        dX = va(),
        hX = Ma(),
        PX = Ia(),
        GX = la(),
        NX = Ya(),
        eX = qa(),
        bX = Ja();

      function QX() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        return 1 === RX.length && Array.isArray(RX[0]) && (RX = RX[0]), new aX(RX)
      }
      return QX.plugin = function(XX, RX) {
        let CX, fX = !1;

        function nX() {
          console && console.warn && !fX && (fX = !0, console.warn(XX + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(XX + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let CX = RX(...arguments);
          return CX.postcssPlugin = XX, CX.postcssVersion = (new aX).version, CX
        }
        return Object.defineProperty(nX, "postcss", {
          get: () => (CX || (CX = nX()), CX)
        }), nX.process = function(XX, RX, CX) {
          return QX([nX(CX)]).process(XX, RX)
        }, nX
      }, QX.stringify = nX, QX.parse = PX, QX.fromJSON = AX, QX.list = GX, QX.comment = XX => new LX(XX), QX.atRule = XX => new cX(XX), QX.decl = XX => new RX(XX), QX.rule = XX => new NX(XX), QX.root = XX => new eX(XX), QX.document = XX => new oX(XX), QX.CssSyntaxError = XX, QX.Declaration = RX, QX.Fk = fX, QX.Processor = aX, QX.Document = oX, QX.Comment = LX, QX.Warning = iX, QX.AtRule = cX, QX.Result = dX, QX.Input = hX, QX.Rule = NX, QX.Root = eX, QX.Node = bX, CX.registerPostcss(QX), ua = QX, QX.default = QX, ua
    }());
    sa.stringify, sa.fromJSON, sa.plugin, sa.parse, sa.list, sa.document, sa.comment, sa.atRule, sa.rule, sa.decl, sa.root, sa.CssSyntaxError, sa.Declaration, sa.Fk, sa.Processor, sa.Document, sa.Comment, sa.Warning, sa.AtRule, sa.Result, sa.Input, sa.Rule, sa.Root, sa.Node;
    var Oa = (XX => (XX[XX.Document = 0] = "Document", XX[XX.DocumentType = 1] = "DocumentType", XX[XX.Element = 2] = "Element", XX[XX.Text = 3] = "Text", XX[XX.CDATA = 4] = "CDATA", XX[XX.Comment = 5] = "Comment", XX))(Oa || {});

    function ga(XX) {
      const RX = [];
      for (const CX in XX) {
        const fX = XX[CX];
        if ("string" !== typeof fX) continue;
        const aX = Rn(CX);
        RX.push(`${aX}: ${fX};`)
      }
      return RX.join(" ")
    }
    const Ea = /-([a-z])/g,
      ta = /^--[a-zA-Z0-9-]+$/,
      ra = XX => ta.test(XX) ? XX : XX.replace(Ea, ((XX, RX) => RX ? RX.toUpperCase() : "")),
      Xn = /\B([A-Z])/g,
      Rn = XX => XX.replace(Xn, "-$1").toLowerCase();
    class Cn {
      constructor() {
        Af(this, "parentElement", null), Af(this, "parentNode", null), Af(this, "ownerDocument"), Af(this, "firstChild", null), Af(this, "lastChild", null), Af(this, "previousSibling", null), Af(this, "nextSibling", null), Af(this, "ELEMENT_NODE", 1), Af(this, "TEXT_NODE", 3), Af(this, "nodeType"), Af(this, "nodeName"), Af(this, "RRNodeType")
      }
      get childNodes() {
        const XX = [];
        let RX = this.firstChild;
        for (; RX;) XX.push(RX), RX = RX.nextSibling;
        return XX
      }
      contains(XX) {
        if (!(XX instanceof Cn)) return !1;
        if (XX.ownerDocument !== this.ownerDocument) return !1;
        if (XX === this) return !0;
        for (; XX.parentNode;) {
          if (XX.parentNode === this) return !0;
          XX = XX.parentNode
        }
        return !1
      }
      appendChild(XX) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(XX, RX) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(XX) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class fn extends Cn {
      constructor() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        super(RX), Af(this, "nodeType", 9), Af(this, "nodeName", "#document"), Af(this, "compatMode", "CSS1Compat"), Af(this, "RRNodeType", Oa.Document), Af(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((XX => XX.RRNodeType === Oa.Element && "HTML" === XX.tagName)) || null
      }
      get body() {
        var XX;
        return (null == (XX = this.documentElement) ? void 0 : XX.childNodes.find((XX => XX.RRNodeType === Oa.Element && "BODY" === XX.tagName))) || null
      }
      get head() {
        var XX;
        return (null == (XX = this.documentElement) ? void 0 : XX.childNodes.find((XX => XX.RRNodeType === Oa.Element && "HEAD" === XX.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(XX) {
        const RX = XX.RRNodeType;
        if ((RX === Oa.Element || RX === Oa.DocumentType) && this.childNodes.some((XX => XX.RRNodeType === RX))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${RX===Oa.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const CX = Gn(this, XX);
        return CX.parentElement = null, CX
      }
      insertBefore(XX, RX) {
        const CX = XX.RRNodeType;
        if ((CX === Oa.Element || CX === Oa.DocumentType) && this.childNodes.some((XX => XX.RRNodeType === CX))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${CX===Oa.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const fX = Nn(this, XX, RX);
        return fX.parentElement = null, fX
      }
      removeChild(XX) {
        return en(this, XX)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(XX) {
        let RX;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === XX ? RX = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === XX && (RX = "-//W3C//DTD HTML 4.0 Transitional//EN"), RX) {
          const XX = this.createDocumentType("html", RX, "");
          this.open(), this.appendChild(XX)
        }
      }
      createDocument(XX, RX, CX) {
        return new fn
      }
      createDocumentType(XX, RX, CX) {
        const fX = new an(XX, RX, CX);
        return fX.ownerDocument = this, fX
      }
      createElement(XX) {
        const RX = new nn(XX);
        return RX.ownerDocument = this, RX
      }
      createElementNS(XX, RX) {
        return this.createElement(RX)
      }
      createTextNode(XX) {
        const RX = new cn(XX);
        return RX.ownerDocument = this, RX
      }
      createComment(XX) {
        const RX = new dn(XX);
        return RX.ownerDocument = this, RX
      }
      createCDATASection(XX) {
        const RX = new hn(XX);
        return RX.ownerDocument = this, RX
      }
      toString() {
        return "RRDocument"
      }
    }
    class an extends Cn {
      constructor(XX, RX, CX) {
        super(), Af(this, "nodeType", 10), Af(this, "RRNodeType", Oa.DocumentType), Af(this, "name"), Af(this, "publicId"), Af(this, "systemId"), Af(this, "textContent", null), this.name = XX, this.publicId = RX, this.systemId = CX, this.nodeName = XX
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class nn extends Cn {
      constructor(XX) {
        super(), Af(this, "nodeType", 1), Af(this, "RRNodeType", Oa.Element), Af(this, "tagName"), Af(this, "attributes", {}), Af(this, "shadowRoot", null), Af(this, "scrollLeft"), Af(this, "scrollTop"), this.tagName = XX.toUpperCase(), this.nodeName = XX.toUpperCase()
      }
      get textContent() {
        let XX = "";
        return this.childNodes.forEach((RX => XX += RX.textContent)), XX
      }
      set textContent(XX) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(XX))
      }
      get classList() {
        return new Pn(this.attributes.class, (XX => {
          this.attributes.class = XX
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const XX = this.attributes.style ? function(XX) {
            const RX = {},
              CX = /:(.+)/;
            return XX.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(XX) {
              if (XX) {
                const fX = XX.split(CX);
                fX.length > 1 && (RX[ra(fX[0].trim())] = fX[1].trim())
              }
            })), RX
          }(this.attributes.style) : {},
          RX = /\B([A-Z])/g;
        return XX.setProperty = (CX, fX, aX) => {
          if (RX.test(CX)) return;
          const nX = ra(CX);
          fX ? XX[nX] = fX : delete XX[nX], "important" === aX && (XX[nX] += " !important"), this.attributes.style = ga(XX)
        }, XX.removeProperty = CX => {
          if (RX.test(CX)) return "";
          const fX = ra(CX),
            aX = XX[fX] || "";
          return delete XX[fX], this.attributes.style = ga(XX), aX
        }, XX
      }
      getAttribute(XX) {
        return void 0 === this.attributes[XX] ? null : this.attributes[XX]
      }
      setAttribute(XX, RX) {
        this.attributes[XX] = RX
      }
      setAttributeNS(XX, RX, CX) {
        this.setAttribute(RX, CX)
      }
      removeAttribute(XX) {
        delete this.attributes[XX]
      }
      appendChild(XX) {
        return Gn(this, XX)
      }
      insertBefore(XX, RX) {
        return Nn(this, XX, RX)
      }
      removeChild(XX) {
        return en(this, XX)
      }
      attachShadow(XX) {
        const RX = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = RX, RX
      }
      dispatchEvent(XX) {
        return !0
      }
      toString() {
        let XX = "";
        for (const RX in this.attributes) XX += `${RX}="${this.attributes[RX]}" `;
        return `${this.tagName} ${XX}`
      }
    }
    class An extends nn {
      constructor() {
        super(...arguments), Af(this, "currentTime"), Af(this, "volume"), Af(this, "paused"), Af(this, "muted"), Af(this, "playbackRate"), Af(this, "loop")
      }
      attachShadow(XX) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Ln extends nn {
      constructor() {
        super(...arguments), Af(this, "tagName", "DIALOG"), Af(this, "nodeName", "DIALOG")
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
    class cn extends Cn {
      constructor(XX) {
        super(), Af(this, "nodeType", 3), Af(this, "nodeName", "#text"), Af(this, "RRNodeType", Oa.Text), Af(this, "data"), this.data = XX
      }
      get textContent() {
        return this.data
      }
      set textContent(XX) {
        this.data = XX
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class dn extends Cn {
      constructor(XX) {
        super(), Af(this, "nodeType", 8), Af(this, "nodeName", "#comment"), Af(this, "RRNodeType", Oa.Comment), Af(this, "data"), this.data = XX
      }
      get textContent() {
        return this.data
      }
      set textContent(XX) {
        this.data = XX
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class hn extends Cn {
      constructor(XX) {
        super(), Af(this, "nodeName", "#cdata-section"), Af(this, "nodeType", 4), Af(this, "RRNodeType", Oa.CDATA), Af(this, "data"), this.data = XX
      }
      get textContent() {
        return this.data
      }
      set textContent(XX) {
        this.data = XX
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class Pn {
      constructor(XX, RX) {
        var CX = this;
        if (Af(this, "onChange"), Af(this, "classes", []), Af(this, "add", (function() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            for (const aX of RX) {
              const XX = String(aX);
              CX.classes.indexOf(XX) >= 0 || CX.classes.push(XX)
            }
            CX.onChange && CX.onChange(CX.classes.join(" "))
          })), Af(this, "remove", (function() {
            for (var XX = arguments.length, RX = new Array(XX), fX = 0; fX < XX; fX++) RX[fX] = arguments[fX];
            CX.classes = CX.classes.filter((XX => -1 === RX.indexOf(XX))), CX.onChange && CX.onChange(CX.classes.join(" "))
          })), XX) {
          const RX = XX.trim().split(/\s+/);
          this.classes.push(...RX)
        }
        this.onChange = RX
      }
    }

    function Gn(XX, RX) {
      return RX.parentNode && RX.parentNode.removeChild(RX), XX.lastChild ? (XX.lastChild.nextSibling = RX, RX.previousSibling = XX.lastChild) : (XX.firstChild = RX, RX.previousSibling = null), XX.lastChild = RX, RX.nextSibling = null, RX.parentNode = XX, RX.parentElement = XX, RX.ownerDocument = XX.ownerDocument, RX
    }

    function Nn(XX, RX, CX) {
      if (!CX) return Gn(XX, RX);
      if (CX.parentNode !== XX) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return RX === CX || (RX.parentNode && RX.parentNode.removeChild(RX), RX.previousSibling = CX.previousSibling, CX.previousSibling = RX, RX.nextSibling = CX, RX.previousSibling ? RX.previousSibling.nextSibling = RX : XX.firstChild = RX, RX.parentElement = XX, RX.parentNode = XX, RX.ownerDocument = XX.ownerDocument), RX
    }

    function en(XX, RX) {
      if (RX.parentNode !== XX) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return RX.previousSibling ? RX.previousSibling.nextSibling = RX.nextSibling : XX.firstChild = RX.nextSibling, RX.nextSibling ? RX.nextSibling.previousSibling = RX.previousSibling : XX.lastChild = RX.previousSibling, RX.previousSibling = null, RX.nextSibling = null, RX.parentElement = null, RX.parentNode = null, RX
    }
    var bn = (XX => (XX[XX.PLACEHOLDER = 0] = "PLACEHOLDER", XX[XX.ELEMENT_NODE = 1] = "ELEMENT_NODE", XX[XX.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", XX[XX.TEXT_NODE = 3] = "TEXT_NODE", XX[XX.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", XX[XX.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", XX[XX.ENTITY_NODE = 6] = "ENTITY_NODE", XX[XX.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", XX[XX.COMMENT_NODE = 8] = "COMMENT_NODE", XX[XX.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", XX[XX.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", XX[XX.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", XX))(bn || {});
    const Qn = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Tn = {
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
    let un = null;

    function jn(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RX.mirror || RX.ownerDocument.mirror;
      XX = function(XX, RX, CX, fX) {
          var aX;
          CX.afterAppend && !un && (un = new WeakSet, setTimeout((() => {
            un = null
          }), 0));
          if (!Wn(XX, RX)) {
            const nX = zn(RX, CX.mirror, fX);
            null == (aX = XX.parentNode) || aX.replaceChild(nX, XX), XX = nX
          }
          switch (RX.RRNodeType) {
            case Oa.Document:
              if (!Zn(XX, RX, CX.mirror, fX)) {
                const aX = fX.getMeta(RX);
                aX && (CX.mirror.removeNodeFromMap(XX), XX.close(), XX.open(), CX.mirror.add(XX, aX), null == un || un.add(XX))
              }
              break;
            case Oa.Element: {
              const aX = XX,
                nX = RX;
              switch (nX.tagName) {
                case "IFRAME": {
                  const aX = XX.contentDocument;
                  if (!aX) break;
                  jn(aX, RX.contentDocument, CX, fX);
                  break
                }
              }
              nX.shadowRoot && (aX.shadowRoot || aX.attachShadow({
                  mode: "open"
                }), Sn(aX.shadowRoot, nX.shadowRoot, CX, fX)),
                function(XX, RX, CX) {
                  const fX = XX.attributes,
                    aX = RX.attributes;
                  for (const AX in aX) {
                    const fX = aX[AX],
                      oX = CX.getMeta(RX);
                    if ((null == oX ? void 0 : oX.isSVG) && Qn[AX]) XX.setAttributeNS(Qn[AX], AX, fX);
                    else if ("CANVAS" === RX.tagName && "rr_dataURL" === AX) {
                      const RX = document.createElement("img");
                      RX.src = fX, RX.onload = () => {
                        const CX = XX.getContext("2d");
                        CX && CX.drawImage(RX, 0, 0, RX.width, RX.height)
                      }
                    } else {
                      if ("IFRAME" === RX.tagName && "srcdoc" === AX) continue;
                      try {
                        XX.setAttribute(AX, fX)
                      } catch (nX) {
                        console.warn(nX)
                      }
                    }
                  }
                  for (const {
                      name: AX
                    }
                    of Array.from(fX)) AX in aX || XX.removeAttribute(AX);
                  RX.scrollLeft && (XX.scrollLeft = RX.scrollLeft), RX.scrollTop && (XX.scrollTop = RX.scrollTop)
                }(aX, nX, fX);
              break
            }
          }
          return XX
        }(XX, RX, CX, fX), Sn(XX, RX, CX, fX),
        function(XX, RX, CX) {
          var fX;
          switch (RX.RRNodeType) {
            case Oa.Document: {
              const XX = RX.scrollData;
              XX && CX.applyScroll(XX, !0);
              break
            }
            case Oa.Element: {
              const fX = XX,
                nX = RX;
              switch (nX.scrollData && CX.applyScroll(nX.scrollData, !0), nX.inputData && CX.applyInput(nX.inputData), nX.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const RX = XX,
                    CX = nX;
                  void 0 !== CX.paused && (CX.paused ? RX.pause() : RX.play()), void 0 !== CX.muted && (RX.muted = CX.muted), void 0 !== CX.volume && (RX.volume = CX.volume), void 0 !== CX.currentTime && (RX.currentTime = CX.currentTime), void 0 !== CX.playbackRate && (RX.playbackRate = CX.playbackRate), void 0 !== CX.loop && (RX.loop = CX.loop);
                  break
                }
                case "CANVAS": {
                  const aX = RX;
                  if (null !== aX.rr_dataURL) {
                    const XX = document.createElement("img");
                    XX.onload = () => {
                      const RX = fX.getContext("2d");
                      RX && RX.drawImage(XX, 0, 0, XX.width, XX.height)
                    }, XX.src = aX.rr_dataURL
                  }
                  aX.canvasMutations.forEach((RX => CX.applyCanvas(RX.event, RX.mutation, XX)));
                  break
                }
                case "STYLE": {
                  const XX = fX.sheet;
                  XX && RX.rules.forEach((RX => CX.applyStyleSheetMutation(RX, XX)));
                  break
                }
                case "DIALOG": {
                  const XX = fX,
                    RX = nX,
                    CX = XX.open,
                    AX = XX.matches("dialog:modal"),
                    oX = RX.open,
                    iX = RX.isModal,
                    LX = AX !== iX,
                    cX = CX !== oX;
                  if ((LX || CX && cX) && XX.close(), oX && (cX || LX)) try {
                    iX ? XX.showModal() : XX.show()
                  } catch (aX) {
                    console.warn(aX)
                  }
                  break
                }
              }
              break
            }
            case Oa.Text:
            case Oa.Comment:
            case Oa.CDATA:
              XX.textContent !== RX.data && (XX.textContent = RX.data)
          }(null == un ? void 0 : un.has(XX)) && (un.delete(XX), null == (fX = CX.afterAppend) || fX.call(CX, XX, CX.mirror.getId(XX)))
        }(XX, RX, CX)
    }

    function Sn(XX, RX, CX, fX) {
      const aX = Array.from(XX.childNodes),
        nX = RX.childNodes;
      if (0 === aX.length && 0 === nX.length) return;
      let AX, oX, iX = 0,
        LX = aX.length - 1,
        cX = 0,
        dX = nX.length - 1,
        hX = aX[iX],
        PX = aX[LX],
        GX = nX[cX],
        NX = nX[dX];
      for (; iX <= LX && cX <= dX;)
        if (void 0 === hX) hX = aX[++iX];
        else if (void 0 === PX) PX = aX[--LX];
      else if (Zn(hX, GX, CX.mirror, fX)) hX = aX[++iX], GX = nX[++cX];
      else if (Zn(PX, NX, CX.mirror, fX)) PX = aX[--LX], NX = nX[--dX];
      else if (Zn(hX, NX, CX.mirror, fX)) {
        try {
          XX.insertBefore(hX, PX.nextSibling)
        } catch (QX) {
          console.warn(QX)
        }
        hX = aX[++iX], NX = nX[--dX]
      } else if (Zn(PX, GX, CX.mirror, fX)) {
        try {
          XX.insertBefore(PX, hX)
        } catch (QX) {
          console.warn(QX)
        }
        PX = aX[--LX], GX = nX[++cX]
      } else {
        if (!AX) {
          AX = {};
          for (let XX = iX; XX <= LX; XX++) {
            const RX = aX[XX];
            RX && CX.mirror.hasNode(RX) && (AX[CX.mirror.getId(RX)] = XX)
          }
        }
        oX = AX[fX.getId(GX)];
        const RX = aX[oX];
        if (void 0 !== oX && RX && Zn(RX, GX, CX.mirror, fX)) {
          try {
            XX.insertBefore(RX, hX)
          } catch (QX) {
            console.warn(QX)
          }
          aX[oX] = void 0
        } else {
          const RX = zn(GX, CX.mirror, fX);
          "#document" === XX.nodeName && hX && (RX.nodeType === RX.DOCUMENT_TYPE_NODE && hX.nodeType === hX.DOCUMENT_TYPE_NODE || RX.nodeType === RX.ELEMENT_NODE && hX.nodeType === hX.ELEMENT_NODE) && (XX.removeChild(hX), CX.mirror.removeNodeFromMap(hX), hX = aX[++iX]);
          try {
            XX.insertBefore(RX, hX || null)
          } catch (QX) {
            console.warn(QX)
          }
        }
        GX = nX[++cX]
      }
      if (iX > LX) {
        const RX = nX[dX + 1];
        let aX = null;
        for (RX && (aX = CX.mirror.CfX(fX.getId(RX))); cX <= dX; ++cX) {
          const RX = zn(nX[cX], CX.mirror, fX);
          try {
            XX.insertBefore(RX, aX)
          } catch (QX) {
            console.warn(QX)
          }
        }
      } else if (cX > dX)
        for (; iX <= LX; iX++) {
          const RX = aX[iX];
          if (RX && RX.parentNode === XX) try {
            XX.removeChild(RX), CX.mirror.removeNodeFromMap(RX)
          } catch (QX) {
            console.warn(QX)
          }
        }
      let eX = XX.firstChild,
        bX = RX.firstChild;
      for (; null !== eX && null !== bX;) jn(eX, bX, CX, fX), eX = eX.nextSibling, bX = bX.nextSibling
    }

    function zn(XX, RX, CX) {
      const fX = CX.getId(XX),
        aX = CX.getMeta(XX);
      let nX = null;
      if (fX > -1 && (nX = RX.CfX(fX)), null !== nX && Wn(nX, XX)) return nX;
      switch (XX.RRNodeType) {
        case Oa.Document:
          nX = new Document;
          break;
        case Oa.DocumentType:
          nX = document.implementation.createDocumentType(XX.name, XX.publicId, XX.systemId);
          break;
        case Oa.Element: {
          let RX = XX.tagName.toLowerCase();
          RX = Tn[RX] || RX, nX = aX && "isSVG" in aX && (null == aX ? void 0 : aX.isSVG) ? document.createElementNS(Qn.svg, RX) : document.createElement(XX.tagName);
          break
        }
        case Oa.Text:
          nX = document.createTextNode(XX.data);
          break;
        case Oa.Comment:
          nX = document.createComment(XX.data);
          break;
        case Oa.CDATA:
          nX = document.createCDATASection(XX.data)
      }
      aX && RX.add(nX, {
        ...aX
      });
      try {
        null == un || un.add(nX)
      } catch (AX) {}
      return nX
    }

    function Wn(XX, RX) {
      return XX.nodeType === RX.nodeType && (XX.nodeType !== XX.ELEMENT_NODE || XX.tagName.toUpperCase() === RX.tagName)
    }

    function Zn(XX, RX, CX, fX) {
      const aX = CX.getId(XX),
        nX = fX.getId(RX);
      return -1 !== aX && aX === nX && Wn(XX, RX)
    }
    class Jn extends fn {
      constructor(XX) {
        super(), Af(this, "UNSERIALIZED_STARTING_ID", -2), Af(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Af(this, "mirror", new qn), Af(this, "scrollData", null), XX && (this.mirror = XX)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(XX, RX, CX) {
        return new Jn
      }
      createDocumentType(XX, RX, CX) {
        const fX = new pn(XX, RX, CX);
        return fX.ownerDocument = this, fX
      }
      createElement(XX) {
        const RX = XX.toUpperCase();
        let CX;
        switch (RX) {
          case "AUDIO":
          case "VIDEO":
            CX = new Vn(RX);
            break;
          case "IFRAME":
            CX = new xn(RX, this.mirror);
            break;
          case "CANVAS":
            CX = new Un(RX);
            break;
          case "STYLE":
            CX = new Fn(RX);
            break;
          case "DIALOG":
            CX = new Mn(RX);
            break;
          default:
            CX = new Bn(RX)
        }
        return CX.ownerDocument = this, CX
      }
      createComment(XX) {
        const RX = new kn(XX);
        return RX.ownerDocument = this, RX
      }
      createCDATASection(XX) {
        const RX = new mn(XX);
        return RX.ownerDocument = this, RX
      }
      createTextNode(XX) {
        const RX = new yn(XX);
        return RX.ownerDocument = this, RX
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const pn = an;
    class Bn extends nn {
      constructor() {
        super(...arguments), Af(this, "inputData", null), Af(this, "scrollData", null)
      }
    }
    class Vn extends An {}
    class Mn extends Ln {}
    class Un extends Bn {
      constructor() {
        super(...arguments), Af(this, "rr_dataURL", null), Af(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Fn extends Bn {
      constructor() {
        super(...arguments), Af(this, "rules", [])
      }
    }
    class xn extends Bn {
      constructor(XX, RX) {
        super(XX), Af(this, "contentDocument", new Jn), this.contentDocument.mirror = RX
      }
    }
    const yn = cn,
      kn = dn,
      mn = hn;

    function vn(XX, RX, CX, fX) {
      let aX;
      switch (XX.nodeType) {
        case bn.DOCUMENT_NODE:
          fX && "IFRAME" === fX.nodeName ? aX = fX.contentDocument : (aX = RX, aX.compatMode = XX.compatMode);
          break;
        case bn.DOCUMENT_TYPE_NODE: {
          const CX = XX;
          aX = RX.createDocumentType(CX.name, CX.publicId, CX.systemId);
          break
        }
        case bn.ELEMENT_NODE: {
          const CX = XX,
            fX = (nX = CX) instanceof HTMLFormElement ? "FORM" : nX.tagName.toUpperCase();
          aX = RX.createElement(fX);
          const AX = aX;
          for (const {
              name: XX,
              value: RX
            }
            of Array.from(CX.attributes)) AX.attributes[XX] = RX;
          CX.scrollLeft && (AX.scrollLeft = CX.scrollLeft), CX.scrollTop && (AX.scrollTop = CX.scrollTop);
          break
        }
        case bn.TEXT_NODE:
          aX = RX.createTextNode(XX.textContent || "");
          break;
        case bn.CDATA_SECTION_NODE:
          aX = RX.createCDATASection(XX.data);
          break;
        case bn.COMMENT_NODE:
          aX = RX.createComment(XX.textContent || "");
          break;
        case bn.DOCUMENT_FRAGMENT_NODE:
          aX = fX.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var nX;
      let AX = CX.getMeta(XX);
      return RX instanceof Jn && (AX || (AX = Yn(aX, RX.unserializedId), CX.add(XX, AX)), RX.mirror.add(aX, {
        ...AX
      })), aX
    }

    function Kn(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new df,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Jn;
      return function XX(fX, aX) {
        const nX = vn(fX, CX, RX, aX);
        if (null !== nX)
          if ("IFRAME" !== (null == aX ? void 0 : aX.nodeName) && fX.nodeType !== bn.DOCUMENT_FRAGMENT_NODE && (null == aX || aX.appendChild(nX), nX.parentNode = aX, nX.parentElement = aX), "IFRAME" === fX.nodeName) {
            const RX = fX.contentDocument;
            RX && XX(RX, nX)
          } else fX.nodeType !== bn.DOCUMENT_NODE && fX.nodeType !== bn.ELEMENT_NODE && fX.nodeType !== bn.DOCUMENT_FRAGMENT_NODE || (fX.nodeType === bn.ELEMENT_NODE && fX.shadowRoot && XX(fX.shadowRoot, nX), fX.childNodes.forEach((RX => XX(RX, nX))))
      }(XX, null), CX
    }
    class qn {
      constructor() {
        Af(this, "idNodeMap", new Map), Af(this, "nodeMetaMap", new WeakMap)
      }
      getId(XX) {
        var RX;
        if (!XX) return -1;
        return (null == (RX = this.getMeta(XX)) ? void 0 : RX.id) ?? -1
      }
      CfX(XX) {
        return this.idNodeMap.get(XX) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(XX) {
        return this.nodeMetaMap.get(XX) || null
      }
      removeNodeFromMap(XX) {
        const RX = this.getId(XX);
        this.idNodeMap.delete(RX), XX.childNodes && XX.childNodes.forEach((XX => this.removeNodeFromMap(XX)))
      }
      has(XX) {
        return this.idNodeMap.has(XX)
      }
      hasNode(XX) {
        return this.nodeMetaMap.has(XX)
      }
      add(XX, RX) {
        const CX = RX.id;
        this.idNodeMap.set(CX, XX), this.nodeMetaMap.set(XX, RX)
      }
      replace(XX, RX) {
        const CX = this.CfX(XX);
        if (CX) {
          const XX = this.nodeMetaMap.get(CX);
          XX && this.nodeMetaMap.set(RX, XX)
        }
        this.idNodeMap.set(XX, RX)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Yn(XX, RX) {
      switch (XX.RRNodeType) {
        case Oa.Document:
          return {
            id: RX, type: XX.RRNodeType, childNodes: []
          };
        case Oa.DocumentType: {
          const CX = XX;
          return {
            id: RX,
            type: XX.RRNodeType,
            name: CX.name,
            publicId: CX.publicId,
            systemId: CX.systemId
          }
        }
        case Oa.Element:
          return {
            id: RX, type: XX.RRNodeType, tagName: XX.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Oa.Text:
        case Oa.Comment:
          return {
            id: RX, type: XX.RRNodeType, textContent: XX.textContent || ""
          };
        case Oa.CDATA:
          return {
            id: RX, type: XX.RRNodeType, textContent: ""
          }
      }
    }
    const Dn = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      In = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      wn = {},
      Hn = {};

    function sn(XX) {
      if (wn[XX]) return wn[XX];
      const RX = globalThis[XX],
        CX = RX.prototype,
        fX = XX in Dn ? Dn[XX] : void 0,
        aX = Boolean(fX && fX.every((XX => {
          var RX, fX;
          return Boolean(null == (fX = null == (RX = Object.getOwnPropertyDescriptor(CX, XX)) ? void 0 : RX.get) ? void 0 : fX.toString().includes("[native code]"))
        }))),
        nX = XX in In ? In[XX] : void 0,
        AX = Boolean(nX && nX.every((XX => {
          var RX;
          return "function" === typeof CX[XX] && (null == (RX = CX[XX]) ? void 0 : RX.toString().includes("[native code]"))
        })));
      if (aX && AX && !globalThis.Zone) return wn[XX] = RX.prototype, RX.prototype;
      try {
        const fX = document.createElement("iframe");
        fX.style.display = "none", document.body.appendChild(fX);
        const aX = fX.contentWindow;
        if (!aX) return RX.prototype;
        const nX = aX[XX].prototype;
        if (!nX) return fX.remove(), CX;
        const AX = navigator.userAgent;
        return AX.includes("Safari") && !AX.includes("Chrome") ? (fX.classList.add("rr-block"), fX.setAttribute("__rrwebUntaintedMutationObserver", ""), Hn[XX] = () => fX.remove()) : fX.remove(), wn[XX] = nX
      } catch {
        return CX
      }
    }
    const On = {};

    function gn(XX, RX, CX) {
      var fX, aX;
      const nX = null == (fX = On[XX]) ? void 0 : fX[CX];
      if (nX) return nX.call(RX);
      const AX = sn(XX),
        oX = null == (aX = Object.getOwnPropertyDescriptor(AX, CX)) ? void 0 : aX.get;
      return oX ? ((On[XX] || (On[XX] = {}))[CX] = oX, oX.call(RX)) : RX[CX]
    }
    const En = {};

    function tn(XX, RX, CX) {
      const fX = `${XX}.${String(CX)}`;
      if (En[fX]) return En[fX].bind(RX);
      const aX = sn(XX)[CX];
      return "function" !== typeof aX ? RX[CX] : (En[fX] = aX, aX.bind(RX))
    }

    function rn() {
      return [sn("MutationObserver").constructor, Hn.MutationObserver ?? (() => {})]
    }
    let XA = Date.now;

    function RA(XX, RX, CX) {
      try {
        if (!(RX in XX)) return () => {};
        const fX = XX[RX],
          aX = CX(fX);
        return "function" === typeof aX && (aX.prototype = aX.prototype || {}, Object.defineProperties(aX, {
          __rrweb_original__: {
            enumerable: !1,
            value: fX
          }
        })), XX[RX] = aX, () => {
          XX[RX] = fX
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (XA = () => (new Date).getTime());
    const CA = {
      ownerDocument: function(XX) {
        return gn("Node", XX, "ownerDocument")
      },
      childNodes: function(XX) {
        return gn("Node", XX, "childNodes")
      },
      parentNode: function(XX) {
        return gn("Node", XX, "parentNode")
      },
      parentElement: function(XX) {
        return gn("Node", XX, "parentElement")
      },
      textContent: function(XX) {
        return gn("Node", XX, "textContent")
      },
      firstChild: function(XX) {
        return gn("Node", XX, "firstChild")
      },
      lastChild: function(XX) {
        return gn("Node", XX, "lastChild")
      },
      nextSibling: function(XX) {
        return gn("Node", XX, "nextSibling")
      },
      previousSibling: function(XX) {
        return gn("Node", XX, "previousSibling")
      },
      contains: function(XX, RX) {
        return tn("Node", XX, "contains")(RX)
      },
      getRootNode: function(XX) {
        return tn("Node", XX, "getRootNode")()
      },
      host: function(XX) {
        return XX && "host" in XX ? gn("ShadowRoot", XX, "host") : null
      },
      styleSheets: function(XX) {
        return XX.styleSheets
      },
      shadowRoot: function(XX) {
        return XX && "shadowRoot" in XX ? gn("Element", XX, "shadowRoot") : null
      },
      querySelector: function(XX, RX) {
        return gn("Element", XX, "querySelector")(RX)
      },
      querySelectorAll: function(XX, RX) {
        return gn("Element", XX, "querySelectorAll")(RX)
      },
      nowTimestamp: XA,
      mutationObserverCtor: rn,
      patch: RA
    };

    function fA(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const fX = {
        capture: !0,
        passive: !0
      };
      return CX.addEventListener(XX, RX, fX), () => CX.removeEventListener(XX, RX, fX)
    }
    const aA = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let nA = {
      map: {},
      getId: () => (console.error(aA), -1),
      CfX: () => (console.error(aA), null),
      removeNodeFromMap() {
        console.error(aA)
      },
      has: () => (console.error(aA), !1),
      reset() {
        console.error(aA)
      }
    };

    function AA(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        fX = null,
        aX = 0;
      return function() {
        for (var nX = arguments.length, AX = new Array(nX), oX = 0; oX < nX; oX++) AX[oX] = arguments[oX];
        const iX = Date.now();
        aX || !1 !== CX.leading || (aX = iX);
        const LX = RX - (iX - aX),
          cX = this;
        LX <= 0 || LX > RX ? (fX && (clearTimeout(fX), fX = null), aX = iX, XX.apply(cX, AX)) : fX || !1 === CX.trailing || (fX = setTimeout((() => {
          aX = !1 === CX.leading ? 0 : Date.now(), fX = null, XX.apply(cX, AX)
        }), LX))
      }
    }

    function oA(XX, RX, CX, fX) {
      let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const nX = aX.Object.getOwnPropertyDescriptor(XX, RX);
      return aX.Object.defineProperty(XX, RX, fX ? CX : {
        set(XX) {
          setTimeout((() => {
            CX.set.call(this, XX)
          }), 0), nX && nX.set && nX.set.call(this, XX)
        }
      }), () => oA(XX, RX, nX || {}, !0)
    }

    function iA(XX) {
      var RX, CX, fX, aX;
      const nX = XX.document;
      return {
        left: nX.scrollingElement ? nX.scrollingElement.scrollLeft : void 0 !== XX.pageXOffset ? XX.pageXOffset : nX.documentElement.scrollLeft || (null == nX ? void 0 : nX.body) && (null == (RX = CA.parentElement(nX.body)) ? void 0 : RX.scrollLeft) || (null == (CX = null == nX ? void 0 : nX.body) ? void 0 : CX.scrollLeft) || 0,
        top: nX.scrollingElement ? nX.scrollingElement.scrollTop : void 0 !== XX.pageYOffset ? XX.pageYOffset : (null == nX ? void 0 : nX.documentElement.scrollTop) || (null == nX ? void 0 : nX.body) && (null == (fX = CA.parentElement(nX.body)) ? void 0 : fX.scrollTop) || (null == (aX = null == nX ? void 0 : nX.body) ? void 0 : aX.scrollTop) || 0
      }
    }

    function LA() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function cA() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function dA(XX) {
      if (!XX) return null;
      return XX.nodeType === XX.ELEMENT_NODE ? XX : CA.parentElement(XX)
    }

    function hA(XX, RX, CX, fX) {
      if (!XX) return !1;
      const aX = dA(XX);
      if (!aX) return !1;
      try {
        if ("string" === typeof RX) {
          if (aX.classList.contains(RX)) return !0;
          if (fX && null !== aX.closest("." + RX)) return !0
        } else if (fR(aX, RX, fX)) return !0
      } catch (nX) {}
      if (CX) {
        if (aX.matches(CX)) return !0;
        if (fX && null !== aX.closest(CX)) return !0
      }
      return !1
    }

    function PA(XX, RX) {
      return -1 !== RX.getId(XX)
    }

    function GA(XX, RX, CX) {
      return !("TITLE" !== XX.tagName || !CX.headTitleMutations) || -2 === RX.getId(XX)
    }

    function NA(XX, RX) {
      if (jX(XX)) return !1;
      const CX = RX.getId(XX);
      if (!RX.has(CX)) return !0;
      const fX = CA.parentNode(XX);
      return (!fX || fX.nodeType !== XX.DOCUMENT_NODE) && (!fX || NA(fX, RX))
    }

    function eA(XX) {
      return Boolean(XX.changedTouches)
    }

    function bA() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in XX && !XX.NodeList.prototype.forEach && (XX.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in XX && !XX.DOMTokenList.prototype.forEach && (XX.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function QA(XX) {
      const RX = {},
        CX = (XX, CX) => {
          const fX = {
            value: XX,
            parent: CX,
            children: []
          };
          return RX[XX.node.id] = fX, fX
        },
        fX = [];
      for (const aX of XX) {
        const {
          nextId: XX,
          parentId: nX
        } = aX;
        if (XX && XX in RX) {
          const nX = RX[XX];
          if (nX.parent) {
            const XX = nX.parent.children.indexOf(nX);
            nX.parent.children.splice(XX, 0, CX(aX, nX.parent))
          } else {
            const XX = fX.indexOf(nX);
            fX.splice(XX, 0, CX(aX, null))
          }
        } else if (nX in RX) {
          const XX = RX[nX];
          XX.children.push(CX(aX, XX))
        } else fX.push(CX(aX, null))
      }
      return fX
    }

    function TA(XX, RX) {
      RX(XX.value);
      for (let CX = XX.children.length - 1; CX >= 0; CX--) TA(XX.children[CX], RX)
    }

    function uA(XX, RX) {
      return Boolean("IFRAME" === XX.nodeName && RX.getMeta(XX))
    }

    function jA(XX, RX) {
      return Boolean("LINK" === XX.nodeName && XX.nodeType === XX.ELEMENT_NODE && XX.getAttribute && "stylesheet" === XX.getAttribute("rel") && RX.getMeta(XX))
    }

    function SA(XX, RX) {
      var CX, fX;
      const aX = null == (fX = null == (CX = XX.ownerDocument) ? void 0 : CX.defaultView) ? void 0 : fX.frameElement;
      if (!aX || aX === RX) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const nX = aX.getBoundingClientRect(),
        AX = SA(aX, RX),
        oX = nX.height / aX.clientHeight;
      return {
        x: nX.x * AX.relativeScale + AX.x,
        y: nX.y * AX.relativeScale + AX.y,
        relativeScale: oX,
        absoluteScale: AX.absoluteScale * oX
      }
    }

    function zA(XX) {
      return !!XX && (XX instanceof Cn && "shadowRoot" in XX ? Boolean(XX.shadowRoot) : Boolean(CA.shadowRoot(XX)))
    }

    function WA(XX, RX) {
      const CX = null == XX ? void 0 : XX[RX[0]];
      return CX ? 1 === RX.length ? CX : WA(CX.cssRules, RX.slice(1)) : null
    }

    function ZA(XX) {
      const RX = [...XX],
        CX = RX.pop();
      return {
        positions: RX,
        index: CX
      }
    }

    function JA(XX) {
      const RX = new Set,
        CX = [];
      for (let fX = XX.length; fX--;) {
        const aX = XX[fX];
        RX.has(aX.id) || (CX.push(aX), RX.add(aX.id))
      }
      return CX
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (nA = new Proxy(nA, {
      get: (XX, RX, CX) => ("map" === RX && console.error(aA), Reflect.get(XX, RX, CX))
    }));
    class pA {
      constructor() {
        nX(this, "id", 1), nX(this, "styleIDMap", new WeakMap), nX(this, "idStyleMap", new Map)
      }
      getId(XX) {
        return this.styleIDMap.get(XX) ?? -1
      }
      has(XX) {
        return this.styleIDMap.has(XX)
      }
      add(XX, RX) {
        if (this.has(XX)) return this.getId(XX);
        let CX;
        return CX = void 0 === RX ? this.id++ : RX, this.styleIDMap.set(XX, CX), this.idStyleMap.set(CX, XX), CX
      }
      getStyle(XX) {
        return this.idStyleMap.get(XX) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function BA(XX) {
      var RX;
      let CX = null;
      return "getRootNode" in XX && (null == (RX = CA.getRootNode(XX)) ? void 0 : RX.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && CA.host(CA.getRootNode(XX)) && (CX = CA.host(CA.getRootNode(XX))), CX
    }

    function VA(XX) {
      let RX, CX = XX;
      for (; RX = BA(CX);) CX = RX;
      return CX
    }

    function MA(XX) {
      const RX = CA.ownerDocument(XX);
      if (!RX) return !1;
      const CX = VA(XX);
      return CA.contains(RX, CX)
    }

    function UA(XX) {
      const RX = CA.ownerDocument(XX);
      return !!RX && (CA.contains(RX, XX) || MA(XX))
    }
    Symbol.toStringTag;
    var FA = (XX => (XX[XX.DomContentLoaded = 0] = "DomContentLoaded", XX[XX.Load = 1] = "Load", XX[XX.FullSnapshot = 2] = "FullSnapshot", XX[XX.IncrementalSnapshot = 3] = "IncrementalSnapshot", XX[XX.Meta = 4] = "Meta", XX[XX.Custom = 5] = "Custom", XX[XX.Plugin = 6] = "Plugin", XX[XX.Asset = 7] = "Asset", XX))(FA || {}),
      xA = (XX => (XX[XX.Mutation = 0] = "Mutation", XX[XX.MouseMove = 1] = "MouseMove", XX[XX.MouseInteraction = 2] = "MouseInteraction", XX[XX.Scroll = 3] = "Scroll", XX[XX.ViewportResize = 4] = "ViewportResize", XX[XX.Input = 5] = "Input", XX[XX.TouchMove = 6] = "TouchMove", XX[XX.MediaInteraction = 7] = "MediaInteraction", XX[XX.StyleSheetRule = 8] = "StyleSheetRule", XX[XX.CanvasMutation = 9] = "CanvasMutation", XX[XX.Font = 10] = "Font", XX[XX.Log = 11] = "Log", XX[XX.Drag = 12] = "Drag", XX[XX.StyleDeclaration = 13] = "StyleDeclaration", XX[XX.Selection = 14] = "Selection", XX[XX.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", XX[XX.CustomElement = 16] = "CustomElement", XX))(xA || {}),
      yA = (XX => (XX[XX.MouseUp = 0] = "MouseUp", XX[XX.MouseDown = 1] = "MouseDown", XX[XX.Click = 2] = "Click", XX[XX.ContextMenu = 3] = "ContextMenu", XX[XX.DblClick = 4] = "DblClick", XX[XX.Focus = 5] = "Focus", XX[XX.Blur = 6] = "Blur", XX[XX.TouchStart = 7] = "TouchStart", XX[XX.TouchMove_Departed = 8] = "TouchMove_Departed", XX[XX.TouchEnd = 9] = "TouchEnd", XX[XX.TouchCancel = 10] = "TouchCancel", XX))(yA || {}),
      kA = (XX => (XX[XX.Mouse = 0] = "Mouse", XX[XX.Pen = 1] = "Pen", XX[XX.Touch = 2] = "Touch", XX))(kA || {}),
      mA = (XX => (XX[XX["2D"] = 0] = "2D", XX[XX.WebGL = 1] = "WebGL", XX[XX.WebGL2 = 2] = "WebGL2", XX))(mA || {}),
      vA = (XX => (XX[XX.Play = 0] = "Play", XX[XX.Pause = 1] = "Pause", XX[XX.Seeked = 2] = "Seeked", XX[XX.VolumeChange = 3] = "VolumeChange", XX[XX.RateChange = 4] = "RateChange", XX))(vA || {}),
      KA = (XX => (XX.Start = "start", XX.Pause = "pause", XX.Resume = "resume", XX.Resize = "resize", XX.Finish = "finish", XX.FullsnapshotRebuilded = "fullsnapshot-rebuilded", XX.LoadStylesheetStart = "load-stylesheet-start", XX.LoadStylesheetEnd = "load-stylesheet-end", XX.SkipStart = "skip-start", XX.SkipEnd = "skip-end", XX.MouseInteraction = "mouse-interaction", XX.EventCast = "event-cast", XX.CustomEvent = "custom-event", XX.Flush = "flush", XX.StateChange = "state-change", XX.PlayBack = "play-back", XX.Destroy = "destroy", XX))(KA || {}),
      qA = (XX => (XX[XX.Document = 0] = "Document", XX[XX.DocumentType = 1] = "DocumentType", XX[XX.Element = 2] = "Element", XX[XX.Text = 3] = "Text", XX[XX.CDATA = 4] = "CDATA", XX[XX.Comment = 5] = "Comment", XX))(qA || {});
    const lA = (XX, RX) => `${XX}@${RX}`;
    class YA {
      constructor() {
        nX(this, "frozen", !1), nX(this, "locked", !1), nX(this, "texts", []), nX(this, "attributes", []), nX(this, "attributeMap", new WeakMap), nX(this, "removes", []), nX(this, "mapRemoves", []), nX(this, "movedMap", {}), nX(this, "addedSet", new Set), nX(this, "movedSet", new Set), nX(this, "droppedSet", new Set), nX(this, "removesSubTreeCache", new Set), nX(this, "mutationCb"), nX(this, "blockClass"), nX(this, "blockSelector"), nX(this, "maskTextClass"), nX(this, "maskTextSelector"), nX(this, "inlineStylesheet"), nX(this, "maskInputOptions"), nX(this, "maskTextFn"), nX(this, "maskInputFn"), nX(this, "keepIframeSrcFn"), nX(this, "recordCanvas"), nX(this, "inlineImages"), nX(this, "slimDOMOptions"), nX(this, "dataURLOptions"), nX(this, "doc"), nX(this, "mirror"), nX(this, "iframeManager"), nX(this, "stylesheetManager"), nX(this, "shadowDomManager"), nX(this, "canvasManager"), nX(this, "processedNodeManager"), nX(this, "unattachedDoc"), nX(this, "processMutations", (XX => {
          XX.forEach(this.processMutation), this.emit()
        })), nX(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const XX = [],
            RX = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const dX of this.movedSet) {
            const XX = CA.parentNode(dX);
            this.removesSubTreeCache.has(XX) && !this.movedSet.has(XX) || this.addedSet.add(dX)
          }
          let CX = null,
            fX = null,
            aX = -1,
            nX = null,
            AX = !1;
          const oX = new Set,
            iX = this.addedSet.values();
          let LX = iX.next();
          for (; this.addedSet.size;) {
            if (null !== CX && this.addedSet.has(CA.previousSibling(CX))) nX = CX, CX = CA.previousSibling(CX);
            else {
              for (this.addedSet.has(LX.value) || (LX = iX.next()), CX = LX.value; fX = CA.parentNode(CX), this.addedSet.has(fX);) CX = fX;
              if (oX.has(fX)) fX = null;
              else if (fX) {
                if (UA(fX) ? (AX = IA(this.droppedSet, fX) || this.removesSubTreeCache.has(fX), AX && IA(this.movedSet, CX) && (AX = !1)) : AX = !0, this.addedSet.has(CA.lastChild(fX))) CX = CA.lastChild(fX), nX = null;
                else
                  for (; nX = CA.nextSibling(CX), this.addedSet.has(nX);) CX = nX;
                if (aX = jX(fX) ? this.mirror.getId(BA(CX)) : this.mirror.getId(fX), -1 === aX && fX.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const XX = CA.host(fX);
                  aX = this.mirror.getId(XX)
                }
              }
            }
            if (this.addedSet.delete(CX), !fX || -1 === aX) {
              oX.add(CX);
              continue
            }
            if (AX) {
              this.droppedSet.add(CX);
              continue
            }
            let cX = !1;
            if (CX.nodeType === Node.TEXT_NODE) {
              const XX = fX.tagName;
              if ("TEXTAREA" === XX) continue;
              "STYLE" === XX && RX.has(aX) && (cX = !0)
            }
            let dX = nX ? this.mirror.getId(nX) : null;
            for (; - 2 === dX;) nX = nX && CA.nextSibling(nX), dX = nX && this.mirror.getId(nX);
            if (-1 === dX) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", nX), CX = null;
              continue
            }
            const hX = iR(CX, {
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
              onSerialize: XX => {
                uA(XX, this.mirror) && this.iframeManager.addIframe(XX), jA(XX, this.mirror) && this.stylesheetManager.trackLinkElement(XX), zA(CX) && this.shadowDomManager.addShadowRoot(CA.shadowRoot(CX), this.doc)
              },
              onIframeLoad: (XX, RX) => {
                this.iframeManager.attachIframe(XX, RX), this.shadowDomManager.observeAttachShadow(XX)
              },
              onStylesheetLoad: (XX, RX) => {
                this.stylesheetManager.attachLinkElement(XX, RX)
              },
              cssCaptured: cX
            });
            hX && (XX.push({
              parentId: aX,
              nextId: dX,
              node: hX
            }), RX.add(hX.id))
          }
          const cX = {
            texts: this.texts.map((XX => {
              const RX = XX.node,
                CX = CA.parentNode(RX);
              return CX && "TEXTAREA" === CX.tagName && this.genTextAreaValueMutation(CX), {
                id: this.mirror.getId(RX),
                value: XX.value
              }
            })).filter((XX => !RX.has(XX.id))).filter((XX => this.mirror.has(XX.id))),
            attributes: this.attributes.map((XX => {
              const {
                attributes: RX
              } = XX;
              if ("string" === typeof RX.style) {
                const CX = JSON.stringify(XX.styleDiff),
                  fX = JSON.stringify(XX._unchangedStyles);
                CX.length < RX.style.length && (CX + fX).split("var(").length === RX.style.split("var(").length && (RX.style = XX.styleDiff)
              }
              return {
                id: this.mirror.getId(XX.node),
                attributes: RX
              }
            })).filter((XX => !RX.has(XX.id))).filter((XX => this.mirror.has(XX.id))),
            removes: this.removes,
            adds: XX
          };
          (cX.texts.length || cX.attributes.length || cX.removes.length || cX.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(cX))
        })), nX(this, "genTextAreaValueMutation", (XX => {
          let RX = this.attributeMap.get(XX);
          RX || (RX = {
            node: XX,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(RX), this.attributeMap.set(XX, RX));
          const CX = Array.from(CA.childNodes(XX), (XX => CA.textContent(XX) || "")).join("");
          RX.attributes.value = pX({
            element: XX,
            maskInputOptions: this.maskInputOptions,
            tagName: XX.tagName,
            type: MX(XX),
            value: CX,
            maskInputFn: this.maskInputFn
          })
        })), nX(this, "processMutation", (XX => {
          if (!GA(XX.target, this.mirror, this.slimDOMOptions)) switch (XX.type) {
            case "characterData": {
              const RX = CA.textContent(XX.target);
              hA(XX.target, this.blockClass, this.blockSelector, !1) || RX === XX.oldValue || this.texts.push({
                value: aR(XX.target, this.maskTextClass, this.maskTextSelector, !0) && RX ? this.maskTextFn ? this.maskTextFn(RX, dA(XX.target)) : RX.replace(/[\S]/g, "*") : RX,
                node: XX.target
              });
              break
            }
            case "attributes": {
              const CX = XX.target,
                fX = BX(CX.tagName);
              let aX = XX.attributeName,
                nX = XX.target.getAttribute(aX);
              if ("value" === aX) {
                const XX = MX(CX);
                nX = pX({
                  element: CX,
                  maskInputOptions: this.maskInputOptions,
                  tagName: CX.tagName,
                  type: XX,
                  value: nX,
                  maskInputFn: this.maskInputFn
                })
              }
              if (hA(XX.target, this.blockClass, this.blockSelector, !1) || nX === XX.oldValue) return;
              let AX = this.attributeMap.get(XX.target);
              if ("iframe" === fX && "src" === aX && !this.keepIframeSrcFn(nX)) {
                if (CX.contentDocument) return;
                aX = "rr_src"
              }
              if (AX || (AX = {
                  node: XX.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(AX), this.attributeMap.set(XX.target, AX)), "type" === aX && "input" === fX && "password" === (XX.oldValue || "").toLowerCase() && CX.setAttribute("data-rr-is-password", "true"), !CR(fX, aX))
                if (AX.attributes[aX] = RR(this.doc, fX, BX(aX), nX), "style" === aX) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (RX) {
                    this.unattachedDoc = this.doc
                  }
                  const fX = this.unattachedDoc.createElement("span");
                  XX.oldValue && fX.setAttribute("style", XX.oldValue);
                  for (const XX of Array.from(CX.style)) {
                    const RX = CX.style.getPropertyValue(XX),
                      aX = CX.style.getPropertyPriority(XX);
                    RX !== fX.style.getPropertyValue(XX) || aX !== fX.style.getPropertyPriority(XX) ? AX.styleDiff[XX] = "" === aX ? RX : [RX, aX] : AX._unchangedStyles[XX] = [RX, aX]
                  }
                  for (const XX of Array.from(fX.style)) "" === CX.style.getPropertyValue(XX) && (AX.styleDiff[XX] = !1)
                } else "open" === aX && "DIALOG" === CX.tagName && (CX.matches("dialog:modal") ? AX.attributes.rr_open_mode = "modal" : AX.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (hA(XX.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === XX.target.tagName) return void this.genTextAreaValueMutation(XX.target);
              XX.addedNodes.forEach((RX => this.genAdds(RX, XX.target))), XX.removedNodes.forEach((RX => {
                const CX = this.mirror.getId(RX),
                  fX = jX(XX.target) ? this.mirror.getId(CA.host(XX.target)) : this.mirror.getId(XX.target);
                hA(XX.target, this.blockClass, this.blockSelector, !1) || GA(RX, this.mirror, this.slimDOMOptions) || !PA(RX, this.mirror) || (this.addedSet.has(RX) ? (DA(this.addedSet, RX), this.droppedSet.add(RX)) : this.addedSet.has(XX.target) && -1 === CX || NA(XX.target, this.mirror) || (this.movedSet.has(RX) && this.movedMap[lA(CX, fX)] ? DA(this.movedSet, RX) : (this.removes.push({
                  parentId: fX,
                  id: CX,
                  isShadow: !(!jX(XX.target) || !SX(XX.target)) || void 0
                }), function(XX, RX) {
                  const CX = [XX];
                  for (; CX.length;) {
                    const XX = CX.pop();
                    RX.has(XX) || (RX.add(XX), CA.childNodes(XX).forEach((XX => CX.push(XX))))
                  }
                }(RX, this.removesSubTreeCache))), this.mapRemoves.push(RX))
              }))
          }
        })), nX(this, "genAdds", ((XX, RX) => {
          if (!this.processedNodeManager.inOtherBuffer(XX, this) && !this.addedSet.has(XX) && !this.movedSet.has(XX)) {
            if (this.mirror.hasNode(XX)) {
              if (GA(XX, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(XX);
              let CX = null;
              RX && this.mirror.hasNode(RX) && (CX = this.mirror.getId(RX)), CX && -1 !== CX && (this.movedMap[lA(this.mirror.getId(XX), CX)] = !0)
            } else this.addedSet.add(XX), this.droppedSet.delete(XX);
            hA(XX, this.blockClass, this.blockSelector, !1) || (CA.childNodes(XX).forEach((XX => this.genAdds(XX))), zA(XX) && CA.childNodes(CA.shadowRoot(XX)).forEach((RX => {
              this.processedNodeManager.add(RX, this), this.genAdds(RX, XX)
            })))
          }
        }))
      }
      init(XX) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((RX => {
          this[RX] = XX[RX]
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

    function DA(XX, RX) {
      XX.delete(RX), CA.childNodes(RX).forEach((RX => DA(XX, RX)))
    }

    function IA(XX, RX) {
      return 0 !== XX.size && wA(XX, RX)
    }

    function wA(XX, RX) {
      if (XX.has(RX)) return !0;
      const CX = CA.parentNode(RX);
      return !!CX && wA(XX, CX)
    }
    let HA;
    const sA = XX => {
        if (!HA) return XX;
        return function() {
          try {
            return XX(...arguments)
          } catch (RX) {
            if (HA && !0 === HA(RX)) return;
            throw RX
          }
        }
      },
      OA = [];

    function gA(XX) {
      try {
        if ("composedPath" in XX) {
          const RX = XX.composedPath();
          if (RX.length) return RX[0]
        } else if ("path" in XX && XX.path.length) return XX.path[0]
      } catch {}
      return XX && XX.target
    }

    function EA(XX, RX) {
      const CX = new YA;
      OA.push(CX), CX.init(XX);
      const [fX, aX] = rn(), nX = new fX(sA(CX.processMutations.bind(CX)));
      return nX.observe(RX, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [nX, aX]
    }

    function tA(XX) {
      let {
        mouseInteractionCb: RX,
        doc: CX,
        mirror: fX,
        blockClass: aX,
        blockSelector: nX,
        sampling: AX
      } = XX;
      if (!1 === AX.mouseInteraction) return () => {};
      const oX = !0 === AX.mouseInteraction || void 0 === AX.mouseInteraction ? {} : AX.mouseInteraction,
        iX = [];
      let LX = null;
      return Object.keys(yA).filter((XX => Number.isNaN(Number(XX)) && !XX.endsWith("_Departed") && !1 !== oX[XX])).forEach((XX => {
        let AX = BX(XX);
        const oX = (XX => CX => {
          const AX = gA(CX);
          if (hA(AX, aX, nX, !0)) return;
          let oX = null,
            iX = XX;
          if ("pointerType" in CX) {
            switch (CX.pointerType) {
              case "mouse":
                oX = kA.Mouse;
                break;
              case "touch":
                oX = kA.Touch;
                break;
              case "pen":
                oX = kA.Pen
            }
            oX === kA.Touch ? yA[XX] === yA.MouseDown ? iX = "TouchStart" : yA[XX] === yA.MouseUp && (iX = "TouchEnd") : kA.Pen
          } else eA(CX) && (oX = kA.Touch);
          null !== oX ? (LX = oX, (iX.startsWith("Touch") && oX === kA.Touch || iX.startsWith("Mouse") && oX === kA.Mouse) && (oX = null)) : yA[XX] === yA.Click && (oX = LX, LX = null);
          const cX = eA(CX) ? CX.changedTouches[0] : CX;
          if (!cX) return;
          const dX = fX.getId(AX),
            {
              clientX: hX,
              clientY: PX
            } = cX;
          sA(RX)({
            type: yA[iX],
            id: dX,
            x: hX,
            y: PX,
            ...null !== oX && {
              pointerType: oX
            }
          })
        })(XX);
        if (window.PointerEvent) switch (yA[XX]) {
          case yA.MouseDown:
          case yA.MouseUp:
            AX = AX.replace("mouse", "pointer");
            break;
          case yA.TouchStart:
          case yA.TouchEnd:
            return
        }
        iX.push(fA(AX, oX, CX))
      })), sA((() => {
        iX.forEach((XX => XX()))
      }))
    }

    function rA(XX) {
      let {
        scrollCb: RX,
        doc: CX,
        mirror: fX,
        blockClass: aX,
        blockSelector: nX,
        sampling: AX
      } = XX;
      const oX = sA(AA(sA((XX => {
        const AX = gA(XX);
        if (!AX || hA(AX, aX, nX, !0)) return;
        const oX = fX.getId(AX);
        if (AX === CX && CX.defaultView) {
          const XX = iA(CX.defaultView);
          RX({
            id: oX,
            x: XX.left,
            y: XX.top
          })
        } else RX({
          id: oX,
          x: AX.scrollLeft,
          y: AX.scrollTop
        })
      })), AX.scroll || 100));
      return fA("scroll", oX, CX)
    }
    const Xo = ["INPUT", "TEXTAREA", "SELECT"],
      Ro = new WeakMap;

    function Co(XX) {
      return function XX(RX, CX) {
        if (Ao("CSSGroupingRule") && RX.parentRule instanceof CSSGroupingRule || Ao("CSSMediaRule") && RX.parentRule instanceof CSSMediaRule || Ao("CSSSupportsRule") && RX.parentRule instanceof CSSSupportsRule || Ao("CSSConditionRule") && RX.parentRule instanceof CSSConditionRule) {
          const fX = Array.from(RX.parentRule.cssRules).indexOf(RX);
          return CX.unshift(fX), XX(RX.parentRule, CX)
        }
        if (RX.parentStyleSheet) {
          const XX = Array.from(RX.parentStyleSheet.cssRules).indexOf(RX);
          CX.unshift(XX)
        }
        return CX
      }(XX, [])
    }

    function fo(XX, RX, CX) {
      let fX, aX;
      return XX ? (XX.ownerNode ? fX = RX.getId(XX.ownerNode) : aX = CX.getId(XX), {
        styleId: aX,
        id: fX
      }) : {}
    }

    function ao(XX, RX) {
      let {
        mirror: CX,
        stylesheetManager: fX
      } = XX;
      var aX, nX, AX;
      let oX = null;
      oX = "#document" === RX.nodeName ? CX.getId(RX) : CX.getId(CA.host(RX));
      const iX = "#document" === RX.nodeName ? null == (aX = RX.defaultView) ? void 0 : aX.Document : null == (AX = null == (nX = RX.ownerDocument) ? void 0 : nX.defaultView) ? void 0 : AX.ShadowRoot,
        LX = (null == iX ? void 0 : iX.prototype) ? Object.getOwnPropertyDescriptor(null == iX ? void 0 : iX.prototype, "adoptedStyleSheets") : void 0;
      return null !== oX && -1 !== oX && iX && LX ? (Object.defineProperty(RX, "adoptedStyleSheets", {
        configurable: LX.configurable,
        enumerable: LX.enumerable,
        get() {
          var XX;
          return null == (XX = LX.get) ? void 0 : XX.call(this)
        },
        set(XX) {
          var RX;
          const CX = null == (RX = LX.set) ? void 0 : RX.call(this, XX);
          if (null !== oX && -1 !== oX) try {
            fX.adoptStyleSheets(XX, oX)
          } catch (aX) {}
          return CX
        }
      }), sA((() => {
        Object.defineProperty(RX, "adoptedStyleSheets", {
          configurable: LX.configurable,
          enumerable: LX.enumerable,
          get: LX.get,
          set: LX.set
        })
      }))) : () => {}
    }

    function no(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const CX = XX.doc.defaultView;
      if (!CX) return () => {};
      let fX;
      ! function(XX, RX) {
        const {
          mutationCb: CX,
          mousemoveCb: fX,
          mouseInteractionCb: aX,
          scrollCb: nX,
          viewportResizeCb: AX,
          inputCb: oX,
          mediaInteractionCb: iX,
          styleSheetRuleCb: LX,
          styleDeclarationCb: cX,
          canvasMutationCb: dX,
          fontCb: hX,
          selectionCb: PX,
          customElementCb: GX
        } = XX;
        XX.mutationCb = function() {
          RX.mutation && RX.mutation(...arguments), CX(...arguments)
        }, XX.mousemoveCb = function() {
          RX.mousemove && RX.mousemove(...arguments), fX(...arguments)
        }, XX.mouseInteractionCb = function() {
          RX.mouseInteraction && RX.mouseInteraction(...arguments), aX(...arguments)
        }, XX.scrollCb = function() {
          RX.scroll && RX.scroll(...arguments), nX(...arguments)
        }, XX.viewportResizeCb = function() {
          RX.viewportResize && RX.viewportResize(...arguments), AX(...arguments)
        }, XX.inputCb = function() {
          RX.input && RX.input(...arguments), oX(...arguments)
        }, XX.mediaInteractionCb = function() {
          RX.mediaInteaction && RX.mediaInteaction(...arguments), iX(...arguments)
        }, XX.styleSheetRuleCb = function() {
          RX.styleSheetRule && RX.styleSheetRule(...arguments), LX(...arguments)
        }, XX.styleDeclarationCb = function() {
          RX.styleDeclaration && RX.styleDeclaration(...arguments), cX(...arguments)
        }, XX.canvasMutationCb = function() {
          RX.canvasMutation && RX.canvasMutation(...arguments), dX(...arguments)
        }, XX.fontCb = function() {
          RX.font && RX.font(...arguments), hX(...arguments)
        }, XX.selectionCb = function() {
          RX.selection && RX.selection(...arguments), PX(...arguments)
        }, XX.customElementCb = function() {
          RX.customElement && RX.customElement(...arguments), GX(...arguments)
        }
      }(XX, RX);
      let aX = () => {};
      XX.recordDOM && ([fX, aX] = EA(XX, XX.doc));
      const nX = function(XX) {
          let {
            mousemoveCb: RX,
            sampling: CX,
            doc: fX,
            mirror: aX
          } = XX;
          if (!1 === CX.mousemove) return () => {};
          const nX = "number" === typeof CX.mousemove ? CX.mousemove : 50,
            AX = "number" === typeof CX.mousemoveCallback ? CX.mousemoveCallback : 500;
          let oX, iX = [];
          const LX = AA(sA((XX => {
              const CX = Date.now() - oX;
              RX(iX.map((XX => (XX.timeOffset -= CX, XX))), XX), iX = [], oX = null
            })), AX),
            cX = sA(AA(sA((XX => {
              const RX = gA(XX),
                {
                  clientX: CX,
                  clientY: fX
                } = eA(XX) ? XX.changedTouches[0] : XX;
              oX || (oX = XA()), iX.push({
                x: CX,
                y: fX,
                id: aX.getId(RX),
                timeOffset: XA() - oX
              }), LX("undefined" !== typeof DragEvent && XX instanceof DragEvent ? xA.Drag : XX instanceof MouseEvent ? xA.MouseMove : xA.TouchMove)
            })), nX, {
              trailing: !1
            })),
            dX = [fA("mousemove", cX, fX), fA("touchmove", cX, fX), fA("drag", cX, fX)];
          return sA((() => {
            dX.forEach((XX => XX()))
          }))
        }(XX),
        AX = tA(XX),
        oX = rA(XX),
        iX = function(XX, RX) {
          let {
            viewportResizeCb: CX
          } = XX, {
            win: fX
          } = RX, aX = -1, nX = -1;
          return fA("resize", sA(AA(sA((() => {
            const XX = LA(),
              RX = cA();
            aX === XX && nX === RX || (CX({
              width: Number(RX),
              height: Number(XX)
            }), aX = XX, nX = RX)
          })), 200)), fX)
        }(XX, {
          win: CX
        }),
        LX = function(XX) {
          let {
            inputCb: RX,
            doc: CX,
            mirror: fX,
            blockClass: aX,
            blockSelector: nX,
            ignoreClass: AX,
            ignoreSelector: oX,
            maskInputOptions: iX,
            maskInputFn: LX,
            sampling: cX,
            userTriggeredOnInput: dX
          } = XX;

          function hX(XX) {
            let RX = gA(XX);
            const fX = XX.isTrusted,
              cX = RX && RX.tagName;
            if (RX && "OPTION" === cX && (RX = CA.parentElement(RX)), !RX || !cX || Xo.indexOf(cX) < 0 || hA(RX, aX, nX, !0)) return;
            if (RX.classList.contains(AX) || oX && RX.matches(oX)) return;
            let hX = RX.value,
              GX = !1;
            const NX = MX(RX) || "";
            "radio" === NX || "checkbox" === NX ? GX = RX.checked : (iX[cX.toLowerCase()] || iX[NX]) && (hX = pX({
              element: RX,
              maskInputOptions: iX,
              tagName: cX,
              type: NX,
              value: hX,
              maskInputFn: LX
            })), PX(RX, dX ? {
              text: hX,
              isChecked: GX,
              userTriggered: fX
            } : {
              text: hX,
              isChecked: GX
            });
            const eX = RX.name;
            "radio" === NX && eX && GX && CX.querySelectorAll(`input[type="radio"][name="${eX}"]`).forEach((XX => {
              if (XX !== RX) {
                const RX = XX.value;
                PX(XX, dX ? {
                  text: RX,
                  isChecked: !GX,
                  userTriggered: !1
                } : {
                  text: RX,
                  isChecked: !GX
                })
              }
            }))
          }

          function PX(XX, CX) {
            const aX = Ro.get(XX);
            if (!aX || aX.text !== CX.text || aX.isChecked !== CX.isChecked) {
              Ro.set(XX, CX);
              const aX = fX.getId(XX);
              sA(RX)({
                ...CX,
                id: aX
              })
            }
          }
          const GX = ("last" === cX.input ? ["change"] : ["input", "change"]).map((XX => fA(XX, sA(hX), CX))),
            NX = CX.defaultView;
          if (!NX) return () => {
            GX.forEach((XX => XX()))
          };
          const eX = NX.Object.getOwnPropertyDescriptor(NX.HTMLInputElement.prototype, "value"),
            bX = [
              [NX.HTMLInputElement.prototype, "value"],
              [NX.HTMLInputElement.prototype, "checked"],
              [NX.HTMLSelectElement.prototype, "value"],
              [NX.HTMLTextAreaElement.prototype, "value"],
              [NX.HTMLSelectElement.prototype, "selectedIndex"],
              [NX.HTMLOptionElement.prototype, "selected"]
            ];
          return eX && eX.set && GX.push(...bX.map((XX => oA(XX[0], XX[1], {
            set() {
              sA(hX)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, NX)))), sA((() => {
            GX.forEach((XX => XX()))
          }))
        }(XX),
        cX = function(XX) {
          let {
            mediaInteractionCb: RX,
            blockClass: CX,
            blockSelector: fX,
            mirror: aX,
            sampling: nX,
            doc: AX
          } = XX;
          const oX = sA((XX => AA(sA((nX => {
              const AX = gA(nX);
              if (!AX || hA(AX, CX, fX, !0)) return;
              const {
                currentTime: oX,
                volume: iX,
                muted: LX,
                playbackRate: cX,
                loop: dX
              } = AX;
              RX({
                type: XX,
                id: aX.getId(AX),
                currentTime: oX,
                volume: iX,
                muted: LX,
                playbackRate: cX,
                loop: dX
              })
            })), nX.media || 500))),
            iX = [fA("play", oX(vA.Play), AX), fA("pause", oX(vA.Pause), AX), fA("seeked", oX(vA.Seeked), AX), fA("volumechange", oX(vA.VolumeChange), AX), fA("ratechange", oX(vA.RateChange), AX)];
          return sA((() => {
            iX.forEach((XX => XX()))
          }))
        }(XX);
      let dX = () => {},
        hX = () => {},
        PX = () => {},
        GX = () => {};
      XX.recordDOM && (dX = function(XX, RX) {
        let {
          styleSheetRuleCb: CX,
          mirror: fX,
          stylesheetManager: aX
        } = XX, {
          win: nX
        } = RX;
        if (!nX.CSSStyleSheet || !nX.CSSStyleSheet.prototype) return () => {};
        const AX = nX.CSSStyleSheet.prototype.insertRule;
        nX.CSSStyleSheet.prototype.insertRule = new Proxy(AX, {
          apply: sA(((XX, RX, nX) => {
            const [AX, oX] = nX, {
              id: iX,
              styleId: LX
            } = fo(RX, fX, aX.styleMirror);
            return (iX && -1 !== iX || LX && -1 !== LX) && CX({
              id: iX,
              styleId: LX,
              adds: [{
                rule: AX,
                index: oX
              }]
            }), XX.apply(RX, nX)
          }))
        }), nX.CSSStyleSheet.prototype.addRule = function(XX, RX) {
          let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const fX = `${XX} { ${RX} }`;
          return nX.CSSStyleSheet.prototype.insertRule.apply(this, [fX, CX])
        };
        const oX = nX.CSSStyleSheet.prototype.deleteRule;
        let iX, LX;
        nX.CSSStyleSheet.prototype.deleteRule = new Proxy(oX, {
          apply: sA(((XX, RX, nX) => {
            const [AX] = nX, {
              id: oX,
              styleId: iX
            } = fo(RX, fX, aX.styleMirror);
            return (oX && -1 !== oX || iX && -1 !== iX) && CX({
              id: oX,
              styleId: iX,
              removes: [{
                index: AX
              }]
            }), XX.apply(RX, nX)
          }))
        }), nX.CSSStyleSheet.prototype.removeRule = function(XX) {
          return nX.CSSStyleSheet.prototype.deleteRule.apply(this, [XX])
        }, nX.CSSStyleSheet.prototype.replace && (iX = nX.CSSStyleSheet.prototype.replace, nX.CSSStyleSheet.prototype.replace = new Proxy(iX, {
          apply: sA(((XX, RX, nX) => {
            const [AX] = nX, {
              id: oX,
              styleId: iX
            } = fo(RX, fX, aX.styleMirror);
            return (oX && -1 !== oX || iX && -1 !== iX) && CX({
              id: oX,
              styleId: iX,
              replace: AX
            }), XX.apply(RX, nX)
          }))
        })), nX.CSSStyleSheet.prototype.replaceSync && (LX = nX.CSSStyleSheet.prototype.replaceSync, nX.CSSStyleSheet.prototype.replaceSync = new Proxy(LX, {
          apply: sA(((XX, RX, nX) => {
            const [AX] = nX, {
              id: oX,
              styleId: iX
            } = fo(RX, fX, aX.styleMirror);
            return (oX && -1 !== oX || iX && -1 !== iX) && CX({
              id: oX,
              styleId: iX,
              replaceSync: AX
            }), XX.apply(RX, nX)
          }))
        }));
        const cX = {};
        oo("CSSGroupingRule") ? cX.CSSGroupingRule = nX.CSSGroupingRule : (oo("CSSMediaRule") && (cX.CSSMediaRule = nX.CSSMediaRule), oo("CSSConditionRule") && (cX.CSSConditionRule = nX.CSSConditionRule), oo("CSSSupportsRule") && (cX.CSSSupportsRule = nX.CSSSupportsRule));
        const dX = {};
        return Object.entries(cX).forEach((XX => {
          let [RX, nX] = XX;
          dX[RX] = {
            insertRule: nX.prototype.insertRule,
            deleteRule: nX.prototype.deleteRule
          }, nX.prototype.insertRule = new Proxy(dX[RX].insertRule, {
            apply: sA(((XX, RX, nX) => {
              const [AX, oX] = nX, {
                id: iX,
                styleId: LX
              } = fo(RX.parentStyleSheet, fX, aX.styleMirror);
              return (iX && -1 !== iX || LX && -1 !== LX) && CX({
                id: iX,
                styleId: LX,
                adds: [{
                  rule: AX,
                  index: [...Co(RX), oX || 0]
                }]
              }), XX.apply(RX, nX)
            }))
          }), nX.prototype.deleteRule = new Proxy(dX[RX].deleteRule, {
            apply: sA(((XX, RX, nX) => {
              const [AX] = nX, {
                id: oX,
                styleId: iX
              } = fo(RX.parentStyleSheet, fX, aX.styleMirror);
              return (oX && -1 !== oX || iX && -1 !== iX) && CX({
                id: oX,
                styleId: iX,
                removes: [{
                  index: [...Co(RX), AX]
                }]
              }), XX.apply(RX, nX)
            }))
          })
        })), sA((() => {
          nX.CSSStyleSheet.prototype.insertRule = AX, nX.CSSStyleSheet.prototype.deleteRule = oX, iX && (nX.CSSStyleSheet.prototype.replace = iX), LX && (nX.CSSStyleSheet.prototype.replaceSync = LX), Object.entries(cX).forEach((XX => {
            let [RX, CX] = XX;
            CX.prototype.insertRule = dX[RX].insertRule, CX.prototype.deleteRule = dX[RX].deleteRule
          }))
        }))
      }(XX, {
        win: CX
      }), hX = ao(XX, XX.doc), PX = function(XX, RX) {
        let {
          styleDeclarationCb: CX,
          mirror: fX,
          ignoreCSSAttributes: aX,
          stylesheetManager: nX
        } = XX, {
          win: AX
        } = RX;
        const oX = AX.CSSStyleDeclaration.prototype.setProperty;
        AX.CSSStyleDeclaration.prototype.setProperty = new Proxy(oX, {
          apply: sA(((XX, RX, AX) => {
            var iX;
            const [LX, cX, dX] = AX;
            if (aX.has(LX)) return oX.apply(RX, [LX, cX, dX]);
            const {
              id: hX,
              styleId: PX
            } = fo(null == (iX = RX.parentRule) ? void 0 : iX.parentStyleSheet, fX, nX.styleMirror);
            return (hX && -1 !== hX || PX && -1 !== PX) && CX({
              id: hX,
              styleId: PX,
              set: {
                property: LX,
                value: cX,
                priority: dX
              },
              index: Co(RX.parentRule)
            }), XX.apply(RX, AX)
          }))
        });
        const iX = AX.CSSStyleDeclaration.prototype.removeProperty;
        return AX.CSSStyleDeclaration.prototype.removeProperty = new Proxy(iX, {
          apply: sA(((XX, RX, AX) => {
            var oX;
            const [LX] = AX;
            if (aX.has(LX)) return iX.apply(RX, [LX]);
            const {
              id: cX,
              styleId: dX
            } = fo(null == (oX = RX.parentRule) ? void 0 : oX.parentStyleSheet, fX, nX.styleMirror);
            return (cX && -1 !== cX || dX && -1 !== dX) && CX({
              id: cX,
              styleId: dX,
              remove: {
                property: LX
              },
              index: Co(RX.parentRule)
            }), XX.apply(RX, AX)
          }))
        }), sA((() => {
          AX.CSSStyleDeclaration.prototype.setProperty = oX, AX.CSSStyleDeclaration.prototype.removeProperty = iX
        }))
      }(XX, {
        win: CX
      }), XX.collectFonts && (GX = function(XX) {
        let {
          fontCb: RX,
          doc: CX
        } = XX;
        const fX = CX.defaultView;
        if (!fX) return () => {};
        const aX = [],
          nX = new WeakMap,
          AX = fX.FontFace;
        fX.FontFace = function(XX, RX, CX) {
          const fX = new AX(XX, RX, CX);
          return nX.set(fX, {
            family: XX,
            buffer: "string" !== typeof RX,
            descriptors: CX,
            fontSource: "string" === typeof RX ? RX : JSON.stringify(Array.from(new Uint8Array(RX)))
          }), fX
        };
        const oX = RA(CX.fonts, "add", (function(XX) {
          return function(CX) {
            return setTimeout(sA((() => {
              const XX = nX.get(CX);
              XX && (RX(XX), nX.delete(CX))
            })), 0), XX.apply(this, [CX])
          }
        }));
        return aX.push((() => {
          fX.FontFace = AX
        })), aX.push(oX), sA((() => {
          aX.forEach((XX => XX()))
        }))
      }(XX)));
      const NX = function(XX) {
          const {
            doc: RX,
            mirror: CX,
            blockClass: fX,
            blockSelector: aX,
            selectionCb: nX
          } = XX;
          let AX = !0;
          const oX = sA((() => {
            const XX = RX.getSelection();
            if (!XX || AX && (null == XX ? void 0 : XX.isCollapsed)) return;
            AX = XX.isCollapsed || !1;
            const oX = [],
              iX = XX.rangeCount || 0;
            for (let RX = 0; RX < iX; RX++) {
              const nX = XX.getRangeAt(RX),
                {
                  startContainer: AX,
                  startOffset: iX,
                  endContainer: LX,
                  endOffset: cX
                } = nX;
              hA(AX, fX, aX, !0) || hA(LX, fX, aX, !0) || oX.push({
                start: CX.getId(AX),
                startOffset: iX,
                end: CX.getId(LX),
                endOffset: cX
              })
            }
            nX({
              Je: oX
            })
          }));
          return oX(), fA("selectionchange", oX)
        }(XX),
        eX = function(XX) {
          let {
            doc: RX,
            customElementCb: CX
          } = XX;
          const fX = RX.defaultView;
          return fX && fX.customElements ? RA(fX.customElements, "define", (function(XX) {
            return function(RX, fX, aX) {
              try {
                CX({
                  define: {
                    name: RX
                  }
                })
              } catch (nX) {
                console.warn(`Custom element callback failed for ${RX}`)
              }
              return XX.apply(this, [RX, fX, aX])
            }
          })) : () => {}
        }(XX),
        bX = [];
      for (const QX of XX.plugins) bX.push(QX.observer(QX.callback, CX, QX.options));
      return sA((() => {
        OA.forEach((XX => XX.reset())), null == fX || fX.disconnect(), aX(), nX(), AX(), oX(), iX(), LX(), cX(), dX(), hX(), PX(), GX(), NX(), eX(), bX.forEach((XX => XX()))
      }))
    }

    function Ao(XX) {
      return "undefined" !== typeof window[XX]
    }

    function oo(XX) {
      return Boolean("undefined" !== typeof window[XX] && window[XX].prototype && "insertRule" in window[XX].prototype && "deleteRule" in window[XX].prototype)
    }
    class io {
      constructor(XX) {
        nX(this, "iframeIdToRemoteIdMap", new WeakMap), nX(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = XX
      }
      getId(XX, RX, CX, fX) {
        const aX = CX || this.getIdToRemoteIdMap(XX),
          nX = fX || this.getRemoteIdToIdMap(XX);
        let AX = aX.get(RX);
        return AX || (AX = this.generateIdFn(), aX.set(RX, AX), nX.set(AX, RX)), AX
      }
      getIds(XX, RX) {
        const CX = this.getIdToRemoteIdMap(XX),
          fX = this.getRemoteIdToIdMap(XX);
        return RX.map((RX => this.getId(XX, RX, CX, fX)))
      }
      getRemoteId(XX, RX, CX) {
        const fX = CX || this.getRemoteIdToIdMap(XX);
        if ("number" !== typeof RX) return RX;
        const aX = fX.get(RX);
        return aX || -1
      }
      getRemoteIds(XX, RX) {
        const CX = this.getRemoteIdToIdMap(XX);
        return RX.map((RX => this.getRemoteId(XX, RX, CX)))
      }
      reset(XX) {
        if (!XX) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(XX), this.iframeRemoteIdToIdMap.delete(XX)
      }
      getIdToRemoteIdMap(XX) {
        let RX = this.iframeIdToRemoteIdMap.get(XX);
        return RX || (RX = new Map, this.iframeIdToRemoteIdMap.set(XX, RX)), RX
      }
      getRemoteIdToIdMap(XX) {
        let RX = this.iframeRemoteIdToIdMap.get(XX);
        return RX || (RX = new Map, this.iframeRemoteIdToIdMap.set(XX, RX)), RX
      }
    }
    class Lo {
      constructor(XX) {
        nX(this, "iframes", new WeakMap), nX(this, "crossOriginIframeMap", new WeakMap), nX(this, "crossOriginIframeMirror", new io(wX)), nX(this, "crossOriginIframeStyleMirror"), nX(this, "crossOriginIframeRootIdMap", new WeakMap), nX(this, "mirror"), nX(this, "mutationCb"), nX(this, "wrappedEmit"), nX(this, "loadListener"), nX(this, "stylesheetManager"), nX(this, "recordCrossOriginIframes"), this.mutationCb = XX.mutationCb, this.wrappedEmit = XX.wrappedEmit, this.stylesheetManager = XX.stylesheetManager, this.recordCrossOriginIframes = XX.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new io(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = XX.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(XX) {
        this.iframes.set(XX, !0), XX.contentWindow && this.crossOriginIframeMap.set(XX.contentWindow, XX)
      }
      addLoadListener(XX) {
        this.loadListener = XX
      }
      attachIframe(XX, RX) {
        var CX, fX;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(XX),
            nextId: null,
            node: RX
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (CX = XX.contentWindow) || CX.addEventListener("message", this.handleMessage.bind(this))), null == (fX = this.loadListener) || fX.call(this, XX), XX.contentDocument && XX.contentDocument.adoptedStyleSheets && XX.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(XX.contentDocument.adoptedStyleSheets, this.mirror.getId(XX.contentDocument))
      }
      handleMessage(XX) {
        const RX = XX;
        if ("rrweb" !== RX.data.type || RX.origin !== RX.data.origin) return;
        if (!XX.source) return;
        const CX = this.crossOriginIframeMap.get(XX.source);
        if (!CX) return;
        const fX = this.transformCrossOriginEvent(CX, RX.data.event);
        fX && this.wrappedEmit(fX, RX.data.isCheckout)
      }
      transformCrossOriginEvent(XX, RX) {
        var CX;
        switch (RX.type) {
          case FA.FullSnapshot: {
            this.crossOriginIframeMirror.reset(XX), this.crossOriginIframeStyleMirror.reset(XX), this.replaceIdOnNode(RX.data.node, XX);
            const CX = RX.data.node.id;
            return this.crossOriginIframeRootIdMap.set(XX, CX), this.patchRootIdOnNode(RX.data.node, CX), {
              timestamp: RX.timestamp,
              type: FA.IncrementalSnapshot,
              data: {
                source: xA.Mutation,
                adds: [{
                  parentId: this.mirror.getId(XX),
                  nextId: null,
                  node: RX.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case FA.Meta:
          case FA.Load:
          case FA.DomContentLoaded:
            return !1;
          case FA.Plugin:
            return RX;
          case FA.Custom:
            return this.replaceIds(RX.data.payload, XX, ["id", "parentId", "previousId", "nextId"]), RX;
          case FA.IncrementalSnapshot:
            switch (RX.data.source) {
              case xA.Mutation:
                return RX.data.adds.forEach((RX => {
                  this.replaceIds(RX, XX, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(RX.node, XX);
                  const CX = this.crossOriginIframeRootIdMap.get(XX);
                  CX && this.patchRootIdOnNode(RX.node, CX)
                })), RX.data.removes.forEach((RX => {
                  this.replaceIds(RX, XX, ["parentId", "id"])
                })), RX.data.attributes.forEach((RX => {
                  this.replaceIds(RX, XX, ["id"])
                })), RX.data.texts.forEach((RX => {
                  this.replaceIds(RX, XX, ["id"])
                })), RX;
              case xA.Drag:
              case xA.TouchMove:
              case xA.MouseMove:
                return RX.data.positions.forEach((RX => {
                  this.replaceIds(RX, XX, ["id"])
                })), RX;
              case xA.ViewportResize:
                return !1;
              case xA.MediaInteraction:
              case xA.MouseInteraction:
              case xA.Scroll:
              case xA.CanvasMutation:
              case xA.Input:
                return this.replaceIds(RX.data, XX, ["id"]), RX;
              case xA.StyleSheetRule:
              case xA.StyleDeclaration:
                return this.replaceIds(RX.data, XX, ["id"]), this.replaceStyleIds(RX.data, XX, ["styleId"]), RX;
              case xA.Font:
                return RX;
              case xA.Selection:
                return RX.data.Je.forEach((RX => {
                  this.replaceIds(RX, XX, ["start", "end"])
                })), RX;
              case xA.AdoptedStyleSheet:
                return this.replaceIds(RX.data, XX, ["id"]), this.replaceStyleIds(RX.data, XX, ["styleIds"]), null == (CX = RX.data.styles) || CX.forEach((RX => {
                  this.replaceStyleIds(RX, XX, ["styleId"])
                })), RX
            }
        }
        return !1
      }
      replace(XX, RX, CX, fX) {
        for (const aX of fX)(Array.isArray(RX[aX]) || "number" === typeof RX[aX]) && (Array.isArray(RX[aX]) ? RX[aX] = XX.getIds(CX, RX[aX]) : RX[aX] = XX.getId(CX, RX[aX]));
        return RX
      }
      replaceIds(XX, RX, CX) {
        return this.replace(this.crossOriginIframeMirror, XX, RX, CX)
      }
      replaceStyleIds(XX, RX, CX) {
        return this.replace(this.crossOriginIframeStyleMirror, XX, RX, CX)
      }
      replaceIdOnNode(XX, RX) {
        this.replaceIds(XX, RX, ["id", "rootId"]), "childNodes" in XX && XX.childNodes.forEach((XX => {
          this.replaceIdOnNode(XX, RX)
        }))
      }
      patchRootIdOnNode(XX, RX) {
        XX.type === qA.Document || XX.rootId || (XX.rootId = RX), "childNodes" in XX && XX.childNodes.forEach((XX => {
          this.patchRootIdOnNode(XX, RX)
        }))
      }
    }
    class co {
      constructor(XX) {
        nX(this, "shadowDoms", new WeakSet), nX(this, "mutationCb"), nX(this, "scrollCb"), nX(this, "bypassOptions"), nX(this, "mirror"), nX(this, "restoreHandlers", []), this.mutationCb = XX.mutationCb, this.scrollCb = XX.scrollCb, this.bypassOptions = XX.bypassOptions, this.mirror = XX.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(XX, RX) {
        if (!SX(XX)) return;
        if (this.shadowDoms.has(XX)) return;
        this.shadowDoms.add(XX);
        const [CX] = EA({
          ...this.bypassOptions,
          doc: RX,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, XX);
        this.restoreHandlers.push((() => CX.disconnect())), this.restoreHandlers.push(rA({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: XX,
          mirror: this.mirror
        })), setTimeout((() => {
          XX.adoptedStyleSheets && XX.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(XX.adoptedStyleSheets, this.mirror.getId(CA.host(XX))), this.restoreHandlers.push(ao({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, XX))
        }), 0)
      }
      observeAttachShadow(XX) {
        XX.contentWindow && XX.contentDocument && this.patchAttachShadow(XX.contentWindow.Element, XX.contentDocument)
      }
      patchAttachShadow(XX, RX) {
        const CX = this;
        this.restoreHandlers.push(RA(XX.prototype, "attachShadow", (function(XX) {
          return function(fX) {
            const aX = XX.call(this, fX),
              nX = CA.shadowRoot(this);
            return nX && UA(this) && CX.addShadowRoot(nX, RX), aX
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((XX => {
          try {
            XX()
          } catch (RX) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var ho = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Po = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Go = 0; Go < 64; Go++) Po[ho.charCodeAt(Go)] = Go;
    const No = new Map;
    const eo = (XX, RX, CX) => {
      if (!XX || !To(XX, RX) && "object" !== typeof XX) return;
      const fX = function(XX, RX) {
        let CX = No.get(XX);
        return CX || (CX = new Map, No.set(XX, CX)), CX.has(RX) || CX.set(RX, []), CX.get(RX)
      }(CX, XX.constructor.name);
      let aX = fX.indexOf(XX);
      return -1 === aX && (aX = fX.length, fX.push(XX)), aX
    };

    function bo(XX, RX, CX) {
      if (XX instanceof Array) return XX.map((XX => bo(XX, RX, CX)));
      if (null === XX) return XX;
      if (XX instanceof Float32Array || XX instanceof Float64Array || XX instanceof Int32Array || XX instanceof Uint32Array || XX instanceof Uint8Array || XX instanceof Uint16Array || XX instanceof Int16Array || XX instanceof Int8Array || XX instanceof Uint8ClampedArray) {
        return {
          rr_type: XX.constructor.name,
          args: [Object.values(XX)]
        }
      }
      if (XX instanceof ArrayBuffer) {
        return {
          rr_type: XX.constructor.name,
          base64: function(XX) {
            var RX, CX = new Uint8Array(XX),
              fX = CX.length,
              aX = "";
            for (RX = 0; RX < fX; RX += 3) aX += ho[CX[RX] >> 2], aX += ho[(3 & CX[RX]) << 4 | CX[RX + 1] >> 4], aX += ho[(15 & CX[RX + 1]) << 2 | CX[RX + 2] >> 6], aX += ho[63 & CX[RX + 2]];
            return fX % 3 === 2 ? aX = aX.substring(0, aX.length - 1) + "=" : fX % 3 === 1 && (aX = aX.substring(0, aX.length - 2) + "=="), aX
          }(XX)
        }
      }
      if (XX instanceof DataView) {
        return {
          rr_type: XX.constructor.name,
          args: [bo(XX.buffer, RX, CX), XX.byteOffset, XX.byteLength]
        }
      }
      if (XX instanceof HTMLImageElement) {
        const RX = XX.constructor.name,
          {
            src: CX
          } = XX;
        return {
          rr_type: RX,
          src: CX
        }
      }
      if (XX instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: XX.toDataURL()
        }
      }
      if (XX instanceof ImageData) {
        return {
          rr_type: XX.constructor.name,
          args: [bo(XX.data, RX, CX), XX.width, XX.height]
        }
      }
      if (To(XX, RX) || "object" === typeof XX) {
        return {
          rr_type: XX.constructor.name,
          index: eo(XX, RX, CX)
        }
      }
      return XX
    }
    const Qo = (XX, RX, CX) => XX.map((XX => bo(XX, RX, CX))),
      To = (XX, RX) => {
        const CX = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((XX => "function" === typeof RX[XX]));
        return Boolean(CX.find((CX => XX instanceof RX[CX])))
      };

    function uo(XX, RX, CX, fX) {
      const aX = [];
      try {
        const nX = RA(XX.HTMLCanvasElement.prototype, "getContext", (function(XX) {
          return function(aX) {
            for (var nX = arguments.length, AX = new Array(nX > 1 ? nX - 1 : 0), oX = 1; oX < nX; oX++) AX[oX - 1] = arguments[oX];
            if (!hA(this, RX, CX, !0)) {
              const XX = function(XX) {
                return "experimental-webgl" === XX ? "webgl" : XX
              }(aX);
              if ("__context" in this || (this.__context = XX), fX && ["webgl", "webgl2"].includes(XX))
                if (AX[0] && "object" === typeof AX[0]) {
                  const XX = AX[0];
                  XX.preserveDrawingBuffer || (XX.preserveDrawingBuffer = !0)
                } else AX.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return XX.apply(this, [aX, ...AX])
          }
        }));
        aX.push(nX)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        aX.forEach((XX => XX()))
      }
    }

    function jo(XX, RX, CX, fX, aX, nX) {
      const AX = [],
        oX = Object.getOwnPropertyNames(XX);
      for (const iX of oX)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(iX)) try {
          if ("function" !== typeof XX[iX]) continue;
          const oX = RA(XX, iX, (function(XX) {
            return function() {
              for (var AX = arguments.length, oX = new Array(AX), LX = 0; LX < AX; LX++) oX[LX] = arguments[LX];
              const cX = XX.apply(this, oX);
              if (eo(cX, nX, this), "tagName" in this.canvas && !hA(this.canvas, fX, aX, !0)) {
                const XX = Qo(oX, nX, this),
                  fX = {
                    type: RX,
                    property: iX,
                    args: XX
                  };
                CX(this.canvas, fX)
              }
              return cX
            }
          }));
          AX.push(oX)
        } catch {
          const fX = oA(XX, iX, {
            set(XX) {
              CX(this.canvas, {
                type: RX,
                property: iX,
                args: [XX],
                setter: !0
              })
            }
          });
          AX.push(fX)
        }
      return AX
    }
    const So = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      zo = "undefined" !== typeof self && self.Blob && new Blob([So], {
        type: "text/javascript;charset=utf-8"
      });

    function Wo(XX) {
      let RX;
      try {
        if (RX = zo && (self.URL || self.webkitURL).createObjectURL(zo), !RX) throw "";
        const CX = new Worker(RX, {
          name: null == XX ? void 0 : XX.name
        });
        return CX.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(RX)
        })), CX
      } catch (CX) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(So), {
          name: null == XX ? void 0 : XX.name
        })
      } finally {
        RX && (self.URL || self.webkitURL).revokeObjectURL(RX)
      }
    }
    class Zo {
      constructor(XX) {
        nX(this, "pendingCanvasMutations", new Map), nX(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), nX(this, "mirror"), nX(this, "mutationCb"), nX(this, "resetObservers"), nX(this, "frozen", !1), nX(this, "locked", !1), nX(this, "processMutation", ((XX, RX) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(XX) || this.pendingCanvasMutations.set(XX, []), this.pendingCanvasMutations.get(XX).push(RX)
        }));
        const {
          sampling: RX = "all",
          win: CX,
          blockClass: fX,
          blockSelector: aX,
          recordCanvas: AX,
          dataURLOptions: oX
        } = XX;
        this.mutationCb = XX.mutationCb, this.mirror = XX.mirror, AX && "all" === RX && this.initCanvasMutationObserver(CX, fX, aX), AX && "number" === typeof RX && this.initCanvasFPSObserver(RX, CX, fX, aX, {
          dataURLOptions: oX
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
      initCanvasFPSObserver(XX, RX, CX, fX, aX) {
        const nX = uo(RX, CX, fX, !0),
          AX = new Map,
          oX = new Wo;
        oX.onmessage = XX => {
          const {
            id: RX
          } = XX.data;
          if (AX.set(RX, !1), !("base64" in XX.data)) return;
          const {
            base64: CX,
            type: fX,
            width: aX,
            height: nX
          } = XX.data;
          this.mutationCb({
            id: RX,
            type: mA["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, aX, nX]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: CX
                  }],
                  type: fX
                }]
              }, 0, 0]
            }]
          })
        };
        const iX = 1e3 / XX;
        let LX, cX = 0;
        const dX = XX => {
          cX && XX - cX < iX || (cX = XX, (() => {
            const XX = [];
            return RX.document.querySelectorAll("canvas").forEach((RX => {
              hA(RX, CX, fX, !0) || XX.push(RX)
            })), XX
          })().forEach((async XX => {
            var RX;
            const CX = this.mirror.getId(XX);
            if (AX.get(CX)) return;
            if (0 === XX.width || 0 === XX.height) return;
            if (AX.set(CX, !0), ["webgl", "webgl2"].includes(XX.__context)) {
              const CX = XX.getContext(XX.__context);
              !1 === (null == (RX = null == CX ? void 0 : CX.getContextAttributes()) ? void 0 : RX.preserveDrawingBuffer) && CX.clear(CX.COLOR_BUFFER_BIT)
            }
            const fX = await createImageBitmap(XX);
            oX.postMessage({
              id: CX,
              bitmap: fX,
              width: XX.width,
              height: XX.height,
              dataURLOptions: aX.dataURLOptions
            }, [fX])
          }))), LX = requestAnimationFrame(dX)
        };
        LX = requestAnimationFrame(dX), this.resetObservers = () => {
          nX(), cancelAnimationFrame(LX)
        }
      }
      initCanvasMutationObserver(XX, RX, CX) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const fX = uo(XX, RX, CX, !1),
          aX = function(XX, RX, CX, fX) {
            const aX = [],
              nX = Object.getOwnPropertyNames(RX.CanvasRenderingContext2D.prototype);
            for (const AX of nX) try {
              if ("function" !== typeof RX.CanvasRenderingContext2D.prototype[AX]) continue;
              const nX = RA(RX.CanvasRenderingContext2D.prototype, AX, (function(aX) {
                return function() {
                  for (var nX = arguments.length, oX = new Array(nX), iX = 0; iX < nX; iX++) oX[iX] = arguments[iX];
                  return hA(this.canvas, CX, fX, !0) || setTimeout((() => {
                    const CX = Qo(oX, RX, this);
                    XX(this.canvas, {
                      type: mA["2D"],
                      property: AX,
                      args: CX
                    })
                  }), 0), aX.apply(this, oX)
                }
              }));
              aX.push(nX)
            } catch {
              const CX = oA(RX.CanvasRenderingContext2D.prototype, AX, {
                set(RX) {
                  XX(this.canvas, {
                    type: mA["2D"],
                    property: AX,
                    args: [RX],
                    setter: !0
                  })
                }
              });
              aX.push(CX)
            }
            return () => {
              aX.forEach((XX => XX()))
            }
          }(this.processMutation.bind(this), XX, RX, CX),
          nX = function(XX, RX, CX, fX) {
            const aX = [];
            return "undefined" !== typeof RX.WebGLRenderingContext && aX.push(...jo(RX.WebGLRenderingContext.prototype, mA.WebGL, XX, CX, fX, RX)), "undefined" !== typeof RX.WebGL2RenderingContext && aX.push(...jo(RX.WebGL2RenderingContext.prototype, mA.WebGL2, XX, CX, fX, RX)), () => {
              aX.forEach((XX => XX()))
            }
          }(this.processMutation.bind(this), XX, RX, CX);
        this.resetObservers = () => {
          fX(), aX(), nX()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const XX = RX => {
          this.rafStamps.latestId = RX, requestAnimationFrame(XX)
        };
        requestAnimationFrame(XX)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((XX, RX) => {
          const CX = this.mirror.getId(RX);
          this.flushPendingCanvasMutationFor(RX, CX)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(XX, RX) {
        if (this.frozen || this.locked) return;
        const CX = this.pendingCanvasMutations.get(XX);
        if (!CX || -1 === RX) return;
        const fX = CX.map((XX => {
            const {
              type: RX,
              ...CX
            } = XX;
            return CX
          })),
          {
            type: aX
          } = CX[0];
        this.mutationCb({
          id: RX,
          type: aX,
          commands: fX
        }), this.pendingCanvasMutations.delete(XX)
      }
    }
    class Jo {
      constructor(XX) {
        nX(this, "trackedLinkElements", new WeakSet), nX(this, "mutationCb"), nX(this, "adoptedStyleSheetCb"), nX(this, "styleMirror", new pA), this.mutationCb = XX.mutationCb, this.adoptedStyleSheetCb = XX.adoptedStyleSheetCb
      }
      attachLinkElement(XX, RX) {
        "_cssText" in RX.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: RX.id,
            attributes: RX.attributes
          }]
        }), this.trackLinkElement(XX)
      }
      trackLinkElement(XX) {
        this.trackedLinkElements.has(XX) || (this.trackedLinkElements.add(XX), this.trackStylesheetInLinkElement(XX))
      }
      adoptStyleSheets(XX, RX) {
        if (0 === XX.length) return;
        const CX = {
            id: RX,
            styleIds: []
          },
          fX = [];
        for (const aX of XX) {
          let XX;
          this.styleMirror.has(aX) ? XX = this.styleMirror.getId(aX) : (XX = this.styleMirror.add(aX), fX.push({
            styleId: XX,
            rules: Array.from(aX.rules || CSSRule, ((XX, RX) => ({
              rule: WX(XX, aX.href),
              index: RX
            })))
          })), CX.styleIds.push(XX)
        }
        fX.length > 0 && (CX.styles = fX), this.adoptedStyleSheetCb(CX)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(XX) {}
    }
    class po {
      constructor() {
        nX(this, "nodeMap", new WeakMap), nX(this, "active", !1)
      }
      inOtherBuffer(XX, RX) {
        const CX = this.nodeMap.get(XX);
        return CX && Array.from(CX).some((XX => XX !== RX))
      }
      add(XX, RX) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(XX, (this.nodeMap.get(XX) || new Set).add(RX))
      }
      destroy() {}
    }
    let Bo, Vo, Mo, Uo = !1;
    try {
      if (2 !== Array.from([1], (XX => 2 * XX))[0]) {
        const XX = document.createElement("iframe");
        document.body.appendChild(XX), Array.from = (null == (fX = XX.contentWindow) ? void 0 : fX.Array.from) || Array.from, document.body.removeChild(XX)
      }
    } catch (Ti) {
      console.debug("Unable to override Array.from", Ti)
    }
    const Fo = JX();

    function xo() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: RX,
        checkoutEveryNms: CX,
        checkoutEveryNth: fX,
        blockClass: aX = "rr-block",
        blockSelector: nX = null,
        ignoreClass: AX = "rr-ignore",
        ignoreSelector: oX = null,
        maskTextClass: iX = "rr-mask",
        maskTextSelector: LX = null,
        inlineStylesheet: cX = !0,
        maskAllInputs: dX,
        maskInputOptions: hX,
        slimDOMOptions: PX,
        maskInputFn: GX,
        maskTextFn: NX,
        hooks: eX,
        packFn: bX,
        sampling: QX = {},
        dataURLOptions: TX = {},
        mousemoveWait: uX,
        recordDOM: jX = !0,
        recordCanvas: SX = !1,
        recordCrossOriginIframes: zX = !1,
        recordAfter: WX = ("DOMContentLoaded" === XX.recordAfter ? XX.recordAfter : "load"),
        userTriggeredOnInput: JX = !1,
        collectFonts: pX = !1,
        inlineImages: BX = !1,
        plugins: VX,
        keepIframeSrcFn: MX = () => !1,
        ignoreCSSAttributes: UX = new Set([]),
        errorHandler: FX
      } = XX;
      HA = FX;
      const xX = !zX || window.parent === window;
      let yX = !1;
      if (!xX) try {
        window.parent.document && (yX = !1)
      } catch (OX) {
        yX = !0
      }
      if (xX && !RX) throw new Error("emit function is required");
      if (!xX && !yX) return () => {};
      void 0 !== uX && void 0 === QX.mousemove && (QX.mousemove = uX), Fo.reset();
      const kX = !0 === dX ? {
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
        } : void 0 !== hX ? hX : {
          password: !0
        },
        mX = oR(PX);
      let vX;
      bA();
      let KX = 0;
      const qX = XX => {
        for (const RX of VX || []) RX.eventProcessor && (XX = RX.eventProcessor(XX));
        return bX && !yX && (XX = bX(XX)), XX
      };
      Bo = (XX, aX) => {
        var nX;
        const AX = XX;
        if (AX.timestamp = XA(), !(null == (nX = OA[0]) ? void 0 : nX.isFrozen()) || AX.type === FA.FullSnapshot || AX.type === FA.IncrementalSnapshot && AX.data.source === xA.Mutation || OA.forEach((XX => XX.unfreeze())), xX) null == RX || RX(qX(AX), aX);
        else if (yX) {
          const XX = {
            type: "rrweb",
            event: qX(AX),
            origin: window.location.origin,
            isCheckout: aX
          };
          window.parent.postMessage(XX, "*")
        }
        if (AX.type === FA.FullSnapshot) vX = AX, KX = 0;
        else if (AX.type === FA.IncrementalSnapshot) {
          if (AX.data.source === xA.Mutation && AX.data.isAttachIframe) return;
          KX++;
          const XX = fX && KX >= fX,
            RX = CX && AX.timestamp - vX.timestamp > CX;
          (XX || RX) && Vo(!0)
        }
      };
      const lX = XX => {
          Bo({
            type: FA.IncrementalSnapshot,
            data: {
              source: xA.Mutation,
              ...XX
            }
          })
        },
        YX = XX => Bo({
          type: FA.IncrementalSnapshot,
          data: {
            source: xA.Scroll,
            ...XX
          }
        }),
        DX = XX => Bo({
          type: FA.IncrementalSnapshot,
          data: {
            source: xA.CanvasMutation,
            ...XX
          }
        }),
        IX = new Jo({
          mutationCb: lX,
          adoptedStyleSheetCb: XX => Bo({
            type: FA.IncrementalSnapshot,
            data: {
              source: xA.AdoptedStyleSheet,
              ...XX
            }
          })
        }),
        wX = new Lo({
          mirror: Fo,
          mutationCb: lX,
          stylesheetManager: IX,
          recordCrossOriginIframes: zX,
          wrappedEmit: Bo
        });
      for (const ZX of VX || []) ZX.getMirror && ZX.getMirror({
        nodeMirror: Fo,
        crossOriginIframeMirror: wX.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: wX.crossOriginIframeStyleMirror
      });
      const HX = new po;
      Mo = new Zo({
        recordCanvas: SX,
        mutationCb: DX,
        win: window,
        blockClass: aX,
        blockSelector: nX,
        mirror: Fo,
        sampling: QX.canvas,
        dataURLOptions: TX
      });
      const sX = new co({
        mutationCb: lX,
        scrollCb: YX,
        bypassOptions: {
          blockClass: aX,
          blockSelector: nX,
          maskTextClass: iX,
          maskTextSelector: LX,
          inlineStylesheet: cX,
          maskInputOptions: kX,
          dataURLOptions: TX,
          maskTextFn: NX,
          maskInputFn: GX,
          recordCanvas: SX,
          inlineImages: BX,
          sampling: QX,
          slimDOMOptions: mX,
          iframeManager: wX,
          stylesheetManager: IX,
          canvasManager: Mo,
          keepIframeSrcFn: MX,
          processedNodeManager: HX
        },
        mirror: Fo
      });
      Vo = function() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!jX) return;
        Bo({
          type: FA.Meta,
          data: {
            href: window.location.href,
            width: cA(),
            height: LA()
          }
        }, XX), IX.reset(), sX.init(), OA.forEach((XX => XX.lock()));
        const RX = function(XX, RX) {
          const {
            mirror: CX = new ZX,
            blockClass: fX = "rr-block",
            blockSelector: aX = null,
            maskTextClass: nX = "rr-mask",
            maskTextSelector: AX = null,
            inlineStylesheet: oX = !0,
            inlineImages: iX = !1,
            recordCanvas: LX = !1,
            maskAllInputs: cX = !1,
            maskTextFn: dX,
            maskInputFn: hX,
            slimDOM: PX = !1,
            dataURLOptions: GX,
            preserveWhiteSpace: NX,
            onSerialize: eX,
            onIframeLoad: bX,
            iframeLoadTimeout: QX,
            onStylesheetLoad: TX,
            stylesheetLoadTimeout: uX,
            keepIframeSrcFn: jX = () => !1
          } = RX;
          return iR(XX, {
            doc: XX,
            mirror: CX,
            blockClass: fX,
            blockSelector: aX,
            maskTextClass: nX,
            maskTextSelector: AX,
            skipChild: !1,
            inlineStylesheet: oX,
            maskInputOptions: !0 === cX ? {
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
            } : !1 === cX ? {
              password: !0
            } : cX,
            maskTextFn: dX,
            maskInputFn: hX,
            slimDOMOptions: oR(PX),
            dataURLOptions: GX,
            inlineImages: iX,
            recordCanvas: LX,
            preserveWhiteSpace: NX,
            onSerialize: eX,
            onIframeLoad: bX,
            iframeLoadTimeout: QX,
            onStylesheetLoad: TX,
            stylesheetLoadTimeout: uX,
            keepIframeSrcFn: jX,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Fo,
          blockClass: aX,
          blockSelector: nX,
          maskTextClass: iX,
          maskTextSelector: LX,
          inlineStylesheet: cX,
          maskAllInputs: kX,
          maskTextFn: NX,
          maskInputFn: GX,
          slimDOM: mX,
          dataURLOptions: TX,
          recordCanvas: SX,
          inlineImages: BX,
          onSerialize: XX => {
            uA(XX, Fo) && wX.addIframe(XX), jA(XX, Fo) && IX.trackLinkElement(XX), zA(XX) && sX.addShadowRoot(CA.shadowRoot(XX), document)
          },
          onIframeLoad: (XX, RX) => {
            wX.attachIframe(XX, RX), sX.observeAttachShadow(XX)
          },
          onStylesheetLoad: (XX, RX) => {
            IX.attachLinkElement(XX, RX)
          },
          keepIframeSrcFn: MX
        });
        if (!RX) return console.warn("Failed to snapshot the document");
        Bo({
          type: FA.FullSnapshot,
          data: {
            node: RX,
            initialOffset: iA(window)
          }
        }, XX), OA.forEach((XX => XX.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && IX.adoptStyleSheets(document.adoptedStyleSheets, Fo.getId(document))
      };
      try {
        const XX = [],
          RX = XX => {
            var RX;
            return sA(no)({
              mutationCb: lX,
              mousemoveCb: (XX, RX) => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: RX,
                  positions: XX
                }
              }),
              mouseInteractionCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.MouseInteraction,
                  ...XX
                }
              }),
              scrollCb: YX,
              viewportResizeCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.ViewportResize,
                  ...XX
                }
              }),
              inputCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.Input,
                  ...XX
                }
              }),
              mediaInteractionCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.MediaInteraction,
                  ...XX
                }
              }),
              styleSheetRuleCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.StyleSheetRule,
                  ...XX
                }
              }),
              styleDeclarationCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.StyleDeclaration,
                  ...XX
                }
              }),
              canvasMutationCb: DX,
              fontCb: XX => Bo({
                type: FA.IncrementalSnapshot,
                data: {
                  source: xA.Font,
                  ...XX
                }
              }),
              selectionCb: XX => {
                Bo({
                  type: FA.IncrementalSnapshot,
                  data: {
                    source: xA.Selection,
                    ...XX
                  }
                })
              },
              customElementCb: XX => {
                Bo({
                  type: FA.IncrementalSnapshot,
                  data: {
                    source: xA.CustomElement,
                    ...XX
                  }
                })
              },
              blockClass: aX,
              ignoreClass: AX,
              ignoreSelector: oX,
              maskTextClass: iX,
              maskTextSelector: LX,
              maskInputOptions: kX,
              inlineStylesheet: cX,
              sampling: QX,
              recordDOM: jX,
              recordCanvas: SX,
              inlineImages: BX,
              userTriggeredOnInput: JX,
              collectFonts: pX,
              doc: XX,
              maskInputFn: GX,
              maskTextFn: NX,
              keepIframeSrcFn: MX,
              blockSelector: nX,
              slimDOMOptions: mX,
              dataURLOptions: TX,
              mirror: Fo,
              iframeManager: wX,
              stylesheetManager: IX,
              shadowDomManager: sX,
              processedNodeManager: HX,
              canvasManager: Mo,
              ignoreCSSAttributes: UX,
              plugins: (null == (RX = null == VX ? void 0 : VX.filter((XX => XX.observer))) ? void 0 : RX.map((XX => ({
                observer: XX.observer,
                options: XX.options,
                callback: RX => Bo({
                  type: FA.Plugin,
                  data: {
                    plugin: XX.name,
                    payload: RX
                  }
                })
              })))) || []
            }, eX)
          };
        wX.addLoadListener((CX => {
          try {
            XX.push(RX(CX.contentDocument))
          } catch (fX) {
            console.warn(fX)
          }
        }));
        const CX = () => {
          Vo(), XX.push(RX(document)), Uo = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? CX() : (XX.push(fA("DOMContentLoaded", (() => {
          Bo({
            type: FA.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === WX && CX()
        }))), XX.push(fA("load", (() => {
          Bo({
            type: FA.Load,
            data: {}
          }), "load" === WX && CX()
        }), window))), () => {
          XX.forEach((XX => {
            try {
              XX()
            } catch (RX) {
              String(RX).toLowerCase().includes("cross-origin") || console.warn(RX)
            }
          })), HX.destroy(), Uo = !1, HA = void 0
        }
      } catch (gX) {
        console.warn(gX)
      }
    }

    function yo() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in RX.documentElement.style && !0 !== XX.__forceSmoothScrollPolyfill__) return;
      const CX = XX.HTMLElement || XX.Element,
        fX = {
          scroll: XX.scroll || XX.scrollTo,
          scrollBy: XX.scrollBy,
          elementScroll: CX.prototype.scroll || oX,
          scrollIntoView: CX.prototype.scrollIntoView
        },
        aX = XX.performance && XX.performance.now ? XX.performance.now.bind(XX.performance) : Date.now;
      const nX = (AX = XX.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(AX) ? 1 : 0);
      var AX;

      function oX(XX, RX) {
        this.scrollLeft = XX, this.scrollTop = RX
      }

      function iX(XX) {
        if (null === XX || "object" !== typeof XX || void 0 === XX.behavior || "auto" === XX.behavior || "instant" === XX.behavior) return !0;
        if ("object" === typeof XX && "smooth" === XX.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + XX.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function LX(XX, RX) {
        return "Y" === RX ? XX.clientHeight + nX < XX.scrollHeight : "X" === RX ? XX.clientWidth + nX < XX.scrollWidth : void 0
      }

      function cX(RX, CX) {
        const fX = XX.getComputedStyle(RX, null)["overflow" + CX];
        return "auto" === fX || "scroll" === fX
      }

      function dX(XX) {
        const RX = LX(XX, "Y") && cX(XX, "Y"),
          CX = LX(XX, "X") && cX(XX, "X");
        return RX || CX
      }

      function hX(RX) {
        let CX, fX, nX, AX = (aX() - RX.startTime) / 468;
        var oX;
        AX = AX > 1 ? 1 : AX, oX = AX, CX = .5 * (1 - Math.cos(Math.PI * oX)), fX = RX.startX + (RX.x - RX.startX) * CX, nX = RX.startY + (RX.y - RX.startY) * CX, RX.method.call(RX.scrollable, fX, nX), fX === RX.x && nX === RX.y || XX.requestAnimationFrame(hX.bind(XX, RX))
      }

      function PX(CX, nX, AX) {
        let iX, LX, cX, dX;
        const PX = aX();
        CX === RX.body ? (iX = XX, LX = XX.scrollX || XX.pageXOffset, cX = XX.scrollY || XX.pageYOffset, dX = fX.scroll) : (iX = CX, LX = CX.scrollLeft, cX = CX.scrollTop, dX = oX), hX({
          scrollable: iX,
          method: dX,
          startTime: PX,
          startX: LX,
          startY: cX,
          x: nX,
          y: AX
        })
      }
      XX.scroll = XX.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== iX(arguments[0]) ? PX.call(XX, RX.body, void 0 !== arguments[0].left ? ~~arguments[0].left : XX.scrollX || XX.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : XX.scrollY || XX.pageYOffset) : fX.scroll.call(XX, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : XX.scrollX || XX.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : XX.scrollY || XX.pageYOffset))
      }, XX.scrollBy = function() {
        void 0 !== arguments[0] && (iX(arguments[0]) ? fX.scrollBy.call(XX, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : PX.call(XX, RX.body, ~~arguments[0].left + (XX.scrollX || XX.pageXOffset), ~~arguments[0].top + (XX.scrollY || XX.pageYOffset)))
      }, CX.prototype.scroll = CX.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === iX(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void fX.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const XX = arguments[0].left,
          RX = arguments[0].top;
        PX.call(this, this, "undefined" === typeof XX ? this.scrollLeft : ~~XX, "undefined" === typeof RX ? this.scrollTop : ~~RX)
      }, CX.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== iX(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : fX.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, CX.prototype.scrollIntoView = function() {
        if (!0 === iX(arguments[0])) return void fX.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const CX = function(XX) {
            for (; XX !== RX.body && !1 === dX(XX);) XX = XX.parentNode || XX.host;
            return XX
          }(this),
          aX = CX.getBoundingClientRect(),
          nX = this.getBoundingClientRect();
        CX !== RX.body ? (PX.call(this, CX, CX.scrollLeft + nX.left - aX.left, CX.scrollTop + nX.top - aX.top), "fixed" !== XX.getComputedStyle(CX).position && XX.scrollBy({
          left: aX.left,
          top: aX.top,
          behavior: "smooth"
        })) : XX.scrollBy({
          left: nX.left,
          top: nX.top,
          behavior: "smooth"
        })
      }
    }
    xo.addCustomEvent = (XX, RX) => {
      if (!Uo) throw new Error("please add custom event after start recording");
      Bo({
        type: FA.Custom,
        data: {
          tag: XX,
          payload: RX
        }
      })
    }, xo.freezePage = () => {
      OA.forEach((XX => XX.freeze()))
    }, xo.takeFullSnapshot = XX => {
      if (!Uo) throw new Error("please take full snapshot after start recording");
      Vo(XX)
    }, xo.mirror = Fo;
    class ko {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          RX = arguments.length > 1 ? arguments[1] : void 0;
        nX(this, "timeOffset", 0), nX(this, "speed"), nX(this, "actions"), nX(this, "raf", null), nX(this, "lastTimestamp"), this.actions = XX, this.speed = RX.speed
      }
      addAction(XX) {
        const RX = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= XX.delay) this.actions.push(XX);
        else {
          const RX = this.findActionIndex(XX);
          this.actions.splice(RX, 0, XX)
        }
        RX && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const XX = performance.now();
        for (this.timeOffset += (XX - this.lastTimestamp) * this.speed, this.lastTimestamp = XX; this.actions.length;) {
          const XX = this.actions[0];
          if (!(this.timeOffset >= XX.delay)) break;
          this.actions.shift(), XX.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(XX) {
        this.speed = XX
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(XX) {
        let RX = 0,
          CX = this.actions.length - 1;
        for (; RX <= CX;) {
          const fX = Math.floor((RX + CX) / 2);
          if (this.actions[fX].delay < XX.delay) RX = fX + 1;
          else {
            if (!(this.actions[fX].delay > XX.delay)) return fX + 1;
            CX = fX - 1
          }
        }
        return RX
      }
    }

    function mo(XX, RX) {
      if (XX.type === FA.IncrementalSnapshot && XX.data.source === xA.MouseMove && XX.data.positions && XX.data.positions.length) {
        const CX = XX.data.positions[0].timeOffset,
          fX = XX.timestamp + CX;
        return XX.delay = fX - RX, fX - RX
      }
      return XX.delay = XX.timestamp - RX, XX.delay
    }

    function vo(XX, RX) {
      var CX = "function" == typeof Symbol && XX[Symbol.iterator];
      if (!CX) return XX;
      var fX, aX, nX = CX.call(XX),
        AX = [];
      try {
        for (;
          (void 0 === RX || RX-- > 0) && !(fX = nX.next()).done;) AX.push(fX.value)
      } catch (oX) {
        aX = {
          error: oX
        }
      } finally {
        try {
          fX && !fX.done && (CX = nX.return) && CX.call(nX)
        } finally {
          if (aX) throw aX.error
        }
      }
      return AX
    }
    var Ko, qo;
    (qo = Ko || (Ko = {}))[qo.NotStarted = 0] = "NotStarted", qo[qo.Running = 1] = "Running", qo[qo.Stopped = 2] = "Stopped";
    var Yo = {
      type: "xstate.init"
    };

    function Do(XX) {
      return void 0 === XX ? [] : [].concat(XX)
    }

    function Io(XX) {
      return {
        type: "xstate.assign",
        assignment: XX
      }
    }

    function wo(XX, RX) {
      return "string" == typeof(XX = "string" == typeof XX && RX && RX[XX] ? RX[XX] : XX) ? {
        type: XX
      } : "function" == typeof XX ? {
        type: XX.name,
        exec: XX
      } : XX
    }

    function Ho(XX) {
      return function(RX) {
        return XX === RX
      }
    }

    function so(XX) {
      return "string" == typeof XX ? {
        type: XX
      } : XX
    }

    function Oo(XX, RX) {
      return {
        value: XX,
        context: RX,
        actions: [],
        changed: !1,
        matches: Ho(XX)
      }
    }

    function go(XX, RX, CX) {
      var fX = RX,
        aX = !1;
      return [XX.filter((function(XX) {
        if ("xstate.assign" === XX.type) {
          aX = !0;
          var RX = Object.assign({}, fX);
          return "function" == typeof XX.assignment ? RX = XX.assignment(fX, CX) : Object.keys(XX.assignment).forEach((function(aX) {
            RX[aX] = "function" == typeof XX.assignment[aX] ? XX.assignment[aX](fX, CX) : XX.assignment[aX]
          })), fX = RX, !1
        }
        return !0
      })), fX, aX]
    }

    function Eo(XX, RX) {
      void 0 === RX && (RX = {});
      var CX = vo(go(Do(XX.states[XX.initial].entry).map((function(XX) {
          return wo(XX, RX.actions)
        })), XX.context, Yo), 2),
        fX = CX[0],
        aX = CX[1],
        nX = {
          config: XX,
          _options: RX,
          initialState: {
            value: XX.initial,
            actions: fX,
            context: aX,
            matches: Ho(XX.initial)
          },
          transition: function(RX, CX) {
            var fX, aX, AX = "string" == typeof RX ? {
                value: RX,
                context: XX.context
              } : RX,
              oX = AX.value,
              iX = AX.context,
              LX = so(CX),
              cX = XX.states[oX];
            if (cX.on) {
              var dX = Do(cX.on[LX.type]);
              try {
                for (var hX = function(XX) {
                    var RX = "function" == typeof Symbol && Symbol.iterator,
                      CX = RX && XX[RX],
                      fX = 0;
                    if (CX) return CX.call(XX);
                    if (XX && "number" == typeof XX.length) return {
                      next: function() {
                        return XX && fX >= XX.length && (XX = void 0), {
                          value: XX && XX[fX++],
                          done: !XX
                        }
                      }
                    };
                    throw new TypeError(RX ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(dX), PX = hX.next(); !PX.done; PX = hX.next()) {
                  var GX = PX.value;
                  if (void 0 === GX) return Oo(oX, iX);
                  var NX = "string" == typeof GX ? {
                      target: GX
                    } : GX,
                    eX = NX.target,
                    bX = NX.actions,
                    QX = void 0 === bX ? [] : bX,
                    TX = NX.cond,
                    uX = void 0 === TX ? function() {
                      return !0
                    } : TX,
                    jX = void 0 === eX,
                    SX = null != eX ? eX : oX,
                    zX = XX.states[SX];
                  if (uX(iX, LX)) {
                    var WX = vo(go((jX ? Do(QX) : [].concat(cX.exit, QX, zX.entry).filter((function(XX) {
                        return XX
                      }))).map((function(XX) {
                        return wo(XX, nX._options.actions)
                      })), iX, LX), 3),
                      ZX = WX[0],
                      JX = WX[1],
                      pX = WX[2],
                      BX = null != eX ? eX : oX;
                    return {
                      value: BX,
                      context: JX,
                      actions: ZX,
                      changed: eX !== oX || ZX.length > 0 || pX,
                      matches: Ho(BX)
                    }
                  }
                }
              } catch (qo) {
                fX = {
                  error: qo
                }
              } finally {
                try {
                  PX && !PX.done && (aX = hX.return) && aX.call(hX)
                } finally {
                  if (fX) throw fX.error
                }
              }
            }
            return Oo(oX, iX)
          }
        };
      return nX
    }
    var to = function(XX, RX) {
      return XX.actions.forEach((function(CX) {
        var fX = CX.exec;
        return fX && fX(XX.context, RX)
      }))
    };

    function ro(XX) {
      var RX = XX.initialState,
        CX = Ko.NotStarted,
        fX = new Set,
        aX = {
          _machine: XX,
          send: function(aX) {
            CX === Ko.Running && (RX = XX.transition(RX, aX), to(RX, so(aX)), fX.forEach((function(XX) {
              return XX(RX)
            })))
          },
          subscribe: function(XX) {
            return fX.add(XX), XX(RX), {
              unsubscribe: function() {
                return fX.delete(XX)
              }
            }
          },
          start: function(fX) {
            if (fX) {
              var nX = "object" == typeof fX ? fX : {
                context: XX.config.context,
                value: fX
              };
              RX = {
                value: nX.value,
                actions: [],
                context: nX.context,
                matches: Ho(nX.value)
              }
            }
            return CX = Ko.Running, to(RX, Yo), aX
          },
          stop: function() {
            return CX = Ko.Stopped, fX.clear(), aX
          },
          get state() {
            return RX
          },
          get status() {
            return CX
          }
        };
      return aX
    }

    function Xi(XX, RX) {
      let {
        getCastFn: CX,
        applyEventsSynchronously: fX,
        emitter: aX
      } = RX;
      return ro(Eo({
        id: "player",
        context: XX,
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
          castEvent: Io({
            lastPlayedEvent: (XX, RX) => "CAST_EVENT" === RX.type ? RX.payload.event : XX.lastPlayedEvent
          }),
          recordTimeOffset: Io(((XX, RX) => {
            let CX = XX.timeOffset;
            return "payload" in RX && "timeOffset" in RX.payload && (CX = RX.payload.timeOffset), {
              ...XX,
              timeOffset: CX,
              baselineTime: XX.events[0].timestamp + CX
            }
          })),
          play(XX) {
            var RX;
            const {
              timer: nX,
              events: AX,
              baselineTime: oX,
              lastPlayedEvent: iX
            } = XX;
            nX.clear();
            for (const CX of AX) mo(CX, oX);
            const LX = function(XX, RX) {
              for (let CX = XX.length - 1; CX >= 0; CX--) {
                const fX = XX[CX];
                if (fX.type === FA.Meta && fX.timestamp <= RX) return XX.slice(CX)
              }
              return XX
            }(AX, oX);
            let cX = null == iX ? void 0 : iX.timestamp;
            (null == iX ? void 0 : iX.type) === FA.IncrementalSnapshot && iX.data.source === xA.MouseMove && (cX = iX.timestamp + (null == (RX = iX.data.positions[0]) ? void 0 : RX.timeOffset)), oX < (cX || 0) && aX.emit(KA.PlayBack);
            const dX = new Array;
            for (const fX of LX)
              if (!(cX && cX < oX && (fX.timestamp <= cX || fX === iX)))
                if (fX.timestamp < oX) dX.push(fX);
                else {
                  const XX = CX(fX, !1);
                  nX.addAction({
                    doAction: () => {
                      XX()
                    },
                    delay: fX.delay
                  })
                } fX(dX), aX.emit(KA.Flush), nX.start()
          },
          pause(XX) {
            XX.timer.clear()
          },
          resetLastPlayedEvent: Io((XX => ({
            ...XX,
            lastPlayedEvent: null
          }))),
          startLive: Io({
            baselineTime: (XX, RX) => (XX.timer.start(), "TO_LIVE" === RX.type && RX.payload.baselineTime ? RX.payload.baselineTime : Date.now())
          }),
          addEvent: Io(((XX, RX) => {
            const {
              baselineTime: fX,
              timer: aX,
              events: nX
            } = XX;
            if ("ADD_EVENT" === RX.type) {
              const {
                event: XX
              } = RX.payload;
              mo(XX, fX);
              let AX = nX.length - 1;
              if (!nX[AX] || nX[AX].timestamp <= XX.timestamp) nX.push(XX);
              else {
                let RX = -1,
                  CX = 0;
                for (; CX <= AX;) {
                  const RX = Math.floor((CX + AX) / 2);
                  nX[RX].timestamp <= XX.timestamp ? CX = RX + 1 : AX = RX - 1
                } - 1 === RX && (RX = CX), nX.splice(RX, 0, XX)
              }
              const oX = XX.timestamp < fX,
                iX = CX(XX, oX);
              oX ? iX() : aX.isActive() && aX.addAction({
                doAction: () => {
                  iX()
                },
                delay: XX.delay
              })
            }
            return {
              ...XX,
              events: nX
            }
          }))
        }
      }))
    }
    const Ri = new Map;

    function Ci(XX, RX) {
      let CX = Ri.get(XX);
      return CX || (CX = new Map, Ri.set(XX, CX)), CX.has(RX) || CX.set(RX, []), CX.get(RX)
    }

    function fi(XX, RX, CX) {
      return async fX => {
        if (fX && "object" === typeof fX && "rr_type" in fX) {
          if (CX && (CX.isUnchanged = !1), "ImageBitmap" === fX.rr_type && "args" in fX) {
            const aX = await fi(XX, RX, CX)(fX.args);
            return await createImageBitmap.apply(null, aX)
          }
          if ("index" in fX) {
            if (CX || null === RX) return fX;
            const {
              rr_type: XX,
              index: aX
            } = fX;
            return Ci(RX, XX)[aX]
          }
          if ("args" in fX) {
            const {
              rr_type: aX,
              args: nX
            } = fX;
            return new(0, window[aX])(...await Promise.all(nX.map(fi(XX, RX, CX))))
          }
          if ("base64" in fX) return function(XX) {
            var RX, CX, fX, aX, nX, AX = .75 * XX.length,
              oX = XX.length,
              iX = 0;
            "=" === XX[XX.length - 1] && (AX--, "=" === XX[XX.length - 2] && AX--);
            var LX = new ArrayBuffer(AX),
              cX = new Uint8Array(LX);
            for (RX = 0; RX < oX; RX += 4) CX = Po[XX.charCodeAt(RX)], fX = Po[XX.charCodeAt(RX + 1)], aX = Po[XX.charCodeAt(RX + 2)], nX = Po[XX.charCodeAt(RX + 3)], cX[iX++] = CX << 2 | fX >> 4, cX[iX++] = (15 & fX) << 4 | aX >> 2, cX[iX++] = (3 & aX) << 6 | 63 & nX;
            return LX
          }(fX.base64);
          if ("src" in fX) {
            const RX = XX.get(fX.src);
            if (RX) return RX;
            {
              const RX = new Image;
              return RX.src = fX.src, XX.set(fX.src, RX), RX
            }
          }
          if ("data" in fX && "Blob" === fX.rr_type) {
            const aX = await Promise.all(fX.data.map(fi(XX, RX, CX)));
            return new Blob(aX, {
              type: fX.type
            })
          }
        } else if (Array.isArray(fX)) {
          return await Promise.all(fX.map(fi(XX, RX, CX)))
        }
        return fX
      }
    }
    const ai = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ni(XX) {
      let {
        mutation: RX,
        target: CX,
        type: fX,
        imageMap: aX,
        errorHandler: nX
      } = XX;
      try {
        const XX = function(XX, RX) {
          try {
            return RX === mA.WebGL ? XX.getContext("webgl") || XX.getContext("experimental-webgl") : XX.getContext("webgl2")
          } catch (CX) {
            return null
          }
        }(CX, fX);
        if (!XX) return;
        if (RX.setter) return void(XX[RX.property] = RX.args[0]);
        const nX = XX[RX.property],
          AX = await Promise.all(RX.args.map(fi(aX, XX)));
        ! function(XX, RX) {
          if (!(null == RX ? void 0 : RX.constructor)) return;
          const {
            name: CX
          } = RX.constructor;
          if (!ai.includes(CX)) return;
          const fX = Ci(XX, CX);
          fX.includes(RX) || fX.push(RX)
        }(XX, nX.apply(XX, AX))
      } catch (AX) {
        nX(RX, AX)
      }
    }
    async function Ai(XX) {
      let {
        event: RX,
        mutation: CX,
        target: fX,
        imageMap: aX,
        canvasEventMap: nX,
        errorHandler: AX
      } = XX;
      try {
        const XX = nX.get(RX) || CX,
          oX = "commands" in XX ? XX.commands : [XX];
        if ([mA.WebGL, mA.WebGL2].includes(CX.type)) {
          for (let XX = 0; XX < oX.length; XX++) {
            const RX = oX[XX];
            await ni({
              mutation: RX,
              type: CX.type,
              target: fX,
              imageMap: aX,
              errorHandler: AX
            })
          }
          return
        }
        await async function(XX) {
          let {
            event: RX,
            mutations: CX,
            target: fX,
            imageMap: aX,
            errorHandler: nX
          } = XX;
          const AX = fX.getContext("2d");
          if (!AX) return void nX(CX[0], new Error("Canvas context is null"));
          const oX = CX.map((async XX => Promise.all(XX.args.map(fi(aX, AX)))));
          (await Promise.all(oX)).forEach(((XX, fX) => {
            const oX = CX[fX];
            try {
              if (oX.setter) return void(AX[oX.property] = oX.args[0]);
              const CX = AX[oX.property];
              "drawImage" === oX.property && "string" === typeof oX.args[0] ? (aX.get(RX), CX.apply(AX, oX.args)) : CX.apply(AX, XX)
            } catch (iX) {
              nX(oX, iX)
            }
          }))
        }({
          event: RX,
          mutations: oX,
          target: fX,
          imageMap: aX,
          errorHandler: AX
        })
      } catch (oX) {
        AX(CX, oX)
      }
    }
    class oi {
      constructor(XX) {
        nX(this, "mediaMap", new Map), nX(this, "warn"), nX(this, "service"), nX(this, "speedService"), nX(this, "emitter"), nX(this, "getCurrentTime"), nX(this, "metadataCallbackMap", new Map), this.warn = XX.warn, this.service = XX.service, this.speedService = XX.speedService, this.emitter = XX.emitter, this.getCurrentTime = XX.getCurrentTime, this.emitter.on(KA.Start, this.start.bind(this)), this.emitter.on(KA.SkipStart, this.start.bind(this)), this.emitter.on(KA.Pause, this.pause.bind(this)), this.emitter.on(KA.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((RX, CX) => {
          this.syncTargetWithState(CX), XX.pause && CX.pause()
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
      seekTo(XX) {
        let {
          time: RX,
          target: CX,
          mediaState: fX
        } = XX;
        if (fX.isPlaying) {
          const XX = (RX - fX.lastInteractionTimeOffset) / 1e3 * fX.playbackRate,
            aX = "duration" in CX && CX.duration;
          if (Number.isNaN(aX)) return void this.waitForMetadata(CX);
          let nX = fX.currentTimeAtLastInteraction + XX;
          CX.loop && !1 !== aX && (nX %= aX), CX.currentTime = nX
        } else CX.pause(), CX.currentTime = fX.currentTimeAtLastInteraction
      }
      waitForMetadata(XX) {
        if (this.metadataCallbackMap.has(XX)) return;
        if (!("addEventListener" in XX)) return;
        const RX = () => {
          this.metadataCallbackMap.delete(XX);
          const RX = this.mediaMap.get(XX);
          RX && this.seekTo({
            time: this.getCurrentTime(),
            target: XX,
            mediaState: RX
          })
        };
        this.metadataCallbackMap.set(XX, RX), XX.addEventListener("loadedmetadata", RX, {
          once: !0
        })
      }
      getMediaStateFromMutation(XX) {
        let {
          target: RX,
          timeOffset: CX,
          mutation: fX
        } = XX;
        const aX = this.mediaMap.get(RX),
          {
            type: nX,
            playbackRate: AX,
            currentTime: oX,
            muted: iX,
            volume: LX,
            loop: cX
          } = fX;
        return {
          isPlaying: nX === vA.Play || nX !== vA.Pause && ((null == aX ? void 0 : aX.isPlaying) || null !== RX.getAttribute("autoplay")),
          currentTimeAtLastInteraction: oX ?? (null == aX ? void 0 : aX.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: CX,
          playbackRate: AX ?? (null == aX ? void 0 : aX.playbackRate) ?? 1,
          volume: LX ?? (null == aX ? void 0 : aX.volume) ?? 1,
          muted: iX ?? (null == aX ? void 0 : aX.muted) ?? null === RX.getAttribute("muted"),
          loop: cX ?? (null == aX ? void 0 : aX.loop) ?? null === RX.getAttribute("loop")
        }
      }
      syncTargetWithState(XX) {
        const RX = this.mediaMap.get(XX);
        if (!RX) return;
        const {
          muted: CX,
          loop: fX,
          volume: aX,
          isPlaying: nX
        } = RX, AX = this.service.state.matches("paused"), oX = RX.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: XX,
            mediaState: RX
          }), XX.volume !== aX && (XX.volume = aX), XX.muted = CX, XX.loop = fX, XX.playbackRate !== oX && (XX.playbackRate = oX), nX && !AX ? XX.play() : XX.pause()
        } catch (iX) {
          this.warn(`Failed to replay media interactions: ${iX.message||iX}`)
        }
      }
      addMediaElements(XX, RX, CX) {
        if (!["AUDIO", "VIDEO"].includes(XX.nodeName)) return;
        const fX = XX,
          aX = CX.getMeta(fX);
        if (!aX || !("attributes" in aX)) return;
        const nX = this.service.state.matches("paused"),
          AX = aX.attributes;
        let oX = !1;
        oX = AX.rr_mediaState ? "played" === AX.rr_mediaState : null !== fX.getAttribute("autoplay"), oX && nX && fX.pause();
        let iX = 1;
        "number" === typeof AX.rr_mediaPlaybackRate && (iX = AX.rr_mediaPlaybackRate);
        let LX = !1;
        LX = "boolean" === typeof AX.rr_mediaMuted ? AX.rr_mediaMuted : null !== fX.getAttribute("muted");
        let cX = !1;
        cX = "boolean" === typeof AX.rr_mediaLoop ? AX.rr_mediaLoop : null !== fX.getAttribute("loop");
        let dX = 1;
        "number" === typeof AX.rr_mediaVolume && (dX = AX.rr_mediaVolume);
        let hX = 0;
        "number" === typeof AX.rr_mediaCurrentTime && (hX = AX.rr_mediaCurrentTime), this.mediaMap.set(fX, {
          isPlaying: oX,
          currentTimeAtLastInteraction: hX,
          lastInteractionTimeOffset: RX,
          playbackRate: iX,
          volume: dX,
          muted: LX,
          loop: cX
        }), this.syncTargetWithState(fX)
      }
      mediaMutation(XX) {
        let {
          target: RX,
          timeOffset: CX,
          mutation: fX
        } = XX;
        this.mediaMap.set(RX, this.getMediaStateFromMutation({
          target: RX,
          timeOffset: CX,
          mutation: fX
        })), this.syncTargetWithState(RX)
      }
      isSupportedMediaElement(XX) {
        return ["AUDIO", "VIDEO"].includes(XX.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function ii(XX, RX) {
      if ("DIALOG" !== XX.nodeName || XX instanceof Cn) return;
      const CX = XX,
        fX = CX.open,
        aX = fX && CX.matches("dialog:modal"),
        nX = CX.getAttribute("rr_open_mode"),
        AX = "string" === typeof(null == RX ? void 0 : RX.attributes.open) || "string" === typeof CX.getAttribute("open"),
        oX = "modal" === nX;
      fX && !(aX && "non-modal" === nX || !aX && oX) || (CX.isConnected ? (fX && CX.close(), AX && (oX ? CX.showModal() : CX.show())) : console.warn("dialog is not attached to the dom", CX))
    }

    function Li(XX, RX) {
      if ("DIALOG" !== XX.nodeName || XX instanceof Cn) return;
      const CX = XX;
      CX.isConnected ? null === RX.attributes.open && (CX.removeAttribute("open"), CX.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", CX)
    }
    const ci = function(XX) {
        return {
          all: XX = XX || new Map,
          on: function(RX, CX) {
            var fX = XX.get(RX);
            fX ? fX.push(CX) : XX.set(RX, [CX])
          },
          off: function(RX, CX) {
            var fX = XX.get(RX);
            fX && (CX ? fX.splice(fX.indexOf(CX) >>> 0, 1) : XX.set(RX, []))
          },
          emit: function(RX, CX) {
            var fX = XX.get(RX);
            fX && fX.slice().map((function(XX) {
              XX(CX)
            })), (fX = XX.get("*")) && fX.slice().map((function(XX) {
              XX(RX, CX)
            }))
          }
        }
      },
      di = "[replayer]",
      Pi = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Gi(XX) {
      return XX.type == FA.IncrementalSnapshot && (XX.data.source == xA.TouchMove || XX.data.source == xA.MouseInteraction && XX.data.type == yA.TouchStart)
    }
    class Ni {
      constructor(XX, RX) {
        var CX = this;
        if (nX(this, "wrapper"), nX(this, "iframe"), nX(this, "UNSAFE_replayCanvas", !1), nX(this, "service"), nX(this, "speedService"), nX(this, "config"), nX(this, "usingVirtualDom", !1), nX(this, "virtualDom", new Jn), nX(this, "mouse"), nX(this, "mouseTail", null), nX(this, "tailPositions", []), nX(this, "emitter", ci()), nX(this, "nextUserInteractionEvent"), nX(this, "legacy_missingNodeRetryMap", {}), nX(this, "cache", EC()), nX(this, "imageMap", new Map), nX(this, "canvasEventMap", new Map), nX(this, "mirror", JX()), nX(this, "styleMirror", new pA), nX(this, "mediaManager"), nX(this, "firstFullSnapshot", null), nX(this, "newDocumentQueue", []), nX(this, "mousePos", null), nX(this, "touchActive", null), nX(this, "lastMouseDownEvent", null), nX(this, "lastHoveredRootNode"), nX(this, "lastSelectionData", null), nX(this, "constructedStyleMutations", []), nX(this, "adoptedStyleSheets", []), nX(this, "handleResize", (XX => {
            this.iframe.style.display = "inherit";
            for (const RX of [this.mouseTail, this.iframe]) RX && (RX.setAttribute("width", String(XX.width)), RX.setAttribute("height", String(XX.height)))
          })), nX(this, "applyEventsSynchronously", (XX => {
            for (const RX of XX) {
              switch (RX.type) {
                case FA.DomContentLoaded:
                case FA.Load:
                  continue;
                case FA.FullSnapshot:
                case FA.Meta:
                case FA.Plugin:
                case FA.IncrementalSnapshot:
              }
              this.getCastFn(RX, !0)()
            }
          })), nX(this, "getCastFn", (function(XX) {
            let RX, fX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (XX.type) {
              case FA.DomContentLoaded:
              case FA.Load:
                break;
              case FA.Custom:
                RX = () => {
                  CX.emitter.emit(KA.CustomEvent, XX)
                };
                break;
              case FA.Meta:
                RX = () => CX.emitter.emit(KA.Resize, {
                  width: XX.data.width,
                  height: XX.data.height
                });
                break;
              case FA.FullSnapshot:
                RX = () => {
                  var RX;
                  if (CX.firstFullSnapshot) {
                    if (CX.firstFullSnapshot === XX) return void(CX.firstFullSnapshot = !0)
                  } else CX.firstFullSnapshot = !0;
                  CX.mediaManager.reset(), CX.styleMirror.reset(), CX.rebuildFullSnapshot(XX, fX), null == (RX = CX.iframe.contentWindow) || RX.scrollTo(XX.data.initialOffset)
                };
                break;
              case FA.IncrementalSnapshot:
                RX = () => {
                  if (CX.applyIncremental(XX, fX), !fX && (XX === CX.nextUserInteractionEvent && (CX.nextUserInteractionEvent = null, CX.backToNormal()), CX.config.skipInactive && !CX.nextUserInteractionEvent)) {
                    for (const RX of CX.service.state.context.events)
                      if (!(RX.timestamp <= XX.timestamp) && CX.isUserInteraction(RX)) {
                        RX.delay - XX.delay > CX.config.inactivePeriodThreshold * CX.speedService.state.context.timer.speed && (CX.nextUserInteractionEvent = RX);
                        break
                      } if (CX.nextUserInteractionEvent) {
                      const RX = CX.nextUserInteractionEvent.delay - XX.delay,
                        fX = {
                          speed: Math.min(Math.round(RX / 5e3), CX.config.maxSpeed)
                        };
                      CX.speedService.send({
                        type: "FAST_FORWARD",
                        payload: fX
                      }), CX.emitter.emit(KA.SkipStart, fX)
                    }
                  }
                }
            }
            return () => {
              RX && RX();
              for (const RX of CX.config.plugins || []) RX.handler && RX.handler(XX, fX, {
                replayer: CX
              });
              CX.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: XX
                }
              });
              const aX = CX.service.state.context.events.length - 1;
              if (!CX.config.liveMode && XX === CX.service.state.context.events[aX]) {
                const RX = () => {
                  aX < CX.service.state.context.events.length - 1 || (CX.backToNormal(), CX.service.send("END"), CX.emitter.emit(KA.Finish))
                };
                let fX = 50;
                XX.type === FA.IncrementalSnapshot && XX.data.source === xA.MouseMove && XX.data.positions.length && (fX += Math.max(0, -XX.data.positions[0].timeOffset)), setTimeout(RX, fX)
              }
              CX.emitter.emit(KA.EventCast, XX)
            }
          })), !(null == RX ? void 0 : RX.liveMode) && XX.length < 2) throw new Error("Replayer need at least 2 events.");
        const fX = {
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
          mouseTail: Pi,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, fX, RX), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(KA.Resize, this.handleResize), this.setupDom();
        for (const nX of this.config.plugins || []) nX.getMirror && nX.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(KA.Flush, (() => {
          if (this.usingVirtualDom) {
            const CX = {
              mirror: this.mirror,
              applyCanvas: (XX, RX, CX) => {
                Ai({
                  event: XX,
                  mutation: RX,
                  target: CX,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (XX, RX) => {
                XX.source === xA.StyleSheetRule ? this.applyStyleSheetRule(XX, RX) : XX.source === xA.StyleDeclaration && this.applyStyleDeclaration(XX, RX)
              },
              afterAppend: (XX, RX) => {
                for (const CX of this.config.plugins || []) CX.onBuild && CX.onBuild(XX, {
                  id: RX,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              jn(this.iframe.contentDocument, this.virtualDom, CX, this.virtualDom.mirror)
            } catch (XX) {
              this.warn(XX)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const XX in this.legacy_missingNodeRetryMap) try {
                const RX = this.legacy_missingNodeRetryMap[XX],
                  fX = zn(RX.node, this.mirror, this.virtualDom.mirror);
                jn(fX, RX.node, CX, this.virtualDom.mirror), RX.node = fX
              } catch (RX) {
                this.warn(RX)
              }
            this.constructedStyleMutations.forEach((XX => {
              this.applyStyleSheetMutation(XX)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((XX => {
              this.applyAdoptedStyleSheet(XX)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [XX, RX] = this.lastMouseDownEvent;
            XX.dispatchEvent(RX)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(KA.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const aX = new ko([], {
          speed: this.config.speed
        });
        this.service = Xi({
          events: XX.map((XX => RX && RX.unpackFn ? RX.unpackFn(XX) : XX)).sort(((XX, RX) => XX.timestamp - RX.timestamp)),
          timer: aX,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((XX => {
          this.emitter.emit(KA.StateChange, {
            player: XX
          })
        })), this.speedService = ro(Eo({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: aX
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
            setSpeed: (XX, RX) => {
              "payload" in RX && XX.timer.setSpeed(RX.payload.speed)
            },
            recordSpeed: Io({
              normalSpeed: XX => XX.timer.speed
            }),
            restoreSpeed: XX => {
              XX.timer.setSpeed(XX.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((XX => {
          this.emitter.emit(KA.StateChange, {
            speed: XX
          })
        })), this.mediaManager = new oi({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const AX = this.service.state.context.events.find((XX => XX.type === FA.Meta)),
          oX = this.service.state.context.events.find((XX => XX.type === FA.FullSnapshot));
        if (AX) {
          const {
            width: XX,
            height: RX
          } = AX.data;
          setTimeout((() => {
            this.emitter.emit(KA.Resize, {
              width: XX,
              height: RX
            })
          }), 0)
        }
        oX && setTimeout((() => {
          var XX;
          this.firstFullSnapshot || (this.firstFullSnapshot = oX, this.rebuildFullSnapshot(oX), null == (XX = this.iframe.contentWindow) || XX.scrollTo(oX.data.initialOffset))
        }), 1), this.service.state.context.events.find(Gi) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(XX, RX) {
        return this.emitter.on(XX, RX), this
      }
      off(XX, RX) {
        return this.emitter.off(XX, RX), this
      }
      setConfig(XX) {
        Object.keys(XX).forEach((RX => {
          XX[RX], this.config[RX] = XX[RX]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof XX.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: XX.speed
          }
        }), "undefined" !== typeof XX.mouseTail && (!1 === XX.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const XX = this.service.state.context.events[0],
          RX = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: XX.timestamp,
          endTime: RX.timestamp,
          totalTime: RX.timestamp - XX.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: XX,
          events: RX
        } = this.service.state.context;
        return XX - RX[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var RX, CX;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: XX
          }
        }), null == (CX = null == (RX = this.iframe.contentDocument) ? void 0 : RX.getElementsByTagName("html")[0]) || CX.classList.remove("rrweb-paused"), this.emitter.emit(KA.Start)
      }
      pause(XX) {
        var RX, CX;
        void 0 === XX && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof XX && (this.play(XX), this.service.send({
          type: "PAUSE"
        })), null == (CX = null == (RX = this.iframe.contentDocument) ? void 0 : RX.getElementsByTagName("html")[0]) || CX.classList.add("rrweb-paused"), this.emitter.emit(KA.Pause)
      }
      resume() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(XX), this.emitter.emit(KA.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(KA.Destroy)
      }
      startLive(XX) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: XX
          }
        })
      }
      addEvent(XX) {
        const RX = this.config.unpackFn ? this.config.unpackFn(XX) : XX;
        Gi(RX) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: RX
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
        this.cache = EC()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(XX) {
          var RX;
          if (!XX.root.isConnected) throw new Error(tC);
          const CX = XX.root.ownerDocument.createElement("iframe");
          for (const [aX, nX] of Object.entries(XX.iframeAttributes || {})) "sandbox" !== aX && CX.setAttribute(aX, nX);
          CX.setAttribute("sandbox", "allow-same-origin"), XX.root.appendChild(CX);
          const fX = CX.contentDocument;
          if (!fX || !CX.contentWindow) throw null == (RX = CX.parentNode) || RX.removeChild(CX), new Error(tC);
          return rC.add(fX), CX
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (yo(this.iframe.contentWindow, this.iframe.contentDocument), bA(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const CX = [],
          fX = new Set,
          aX = (RX, aX) => {
            if ("DIALOG" === RX.nodeName && fX.add(RX), this.collectIframeAndAttachDocument(CX, RX), this.mediaManager.isSupportedMediaElement(RX)) {
              const {
                events: CX
              } = this.service.state.context;
              this.mediaManager.addMediaElements(RX, XX.timestamp - CX[0].timestamp, this.mirror)
            }
            for (const XX of this.config.plugins || []) XX.onBuild && XX.onBuild(RX, {
              id: aX,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), af(XX.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: aX,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), aX(this.iframe.contentDocument, XX.data.node.id);
        for (const {
            mutationInQueue: oX,
            builtNode: iX
          }
          of CX) this.attachDocumentToIframe(oX, iX), this.newDocumentQueue = this.newDocumentQueue.filter((XX => XX !== oX));
        const {
          documentElement: nX,
          head: AX
        } = this.iframe.contentDocument;
        this.insertStyleRules(nX, AX), fX.forEach((XX => ii(XX))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(KA.FullsnapshotRebuilded, XX), RX || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(XX, RX) {
        var CX;
        const fX = (aX = this.config.blockClass, [`.${aX} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var aX;
        if (this.config.pauseAnimation && fX.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), fX.length)
          if (this.usingVirtualDom) {
            const CX = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(CX, Yn(CX, this.virtualDom.unserializedId)), XX.insertBefore(CX, RX), CX.rules.push({
              source: xA.StyleSheetRule,
              adds: fX.map(((XX, RX) => ({
                rule: XX,
                index: RX
              })))
            })
          } else {
            const aX = document.createElement("style");
            XX.insertBefore(aX, RX);
            for (let XX = 0; XX < fX.length; XX++) null == (CX = aX.sheet) || CX.insertRule(fX[XX], XX)
          }
      }
      attachDocumentToIframe(XX, RX) {
        const CX = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          fX = [],
          aX = new Set,
          nX = (XX, nX) => {
            "DIALOG" === XX.nodeName && aX.add(XX), this.collectIframeAndAttachDocument(fX, XX);
            const AX = CX.getMeta(XX);
            if ((null == AX ? void 0 : AX.type) === qA.Element && "HTML" === (null == AX ? void 0 : AX.tagName.toUpperCase())) {
              const {
                documentElement: XX,
                head: CX
              } = RX.contentDocument;
              this.insertStyleRules(XX, CX)
            }
            if (!this.usingVirtualDom)
              for (const RX of this.config.plugins || []) RX.onBuild && RX.onBuild(XX, {
                id: nX,
                replayer: this
              })
          };
        ff(XX.node, {
          doc: RX.contentDocument,
          mirror: CX,
          hackCss: !0,
          skipChild: !1,
          afterAppend: nX,
          cache: this.cache
        }), nX(RX.contentDocument, XX.node.id);
        for (const {
            mutationInQueue: AX,
            builtNode: oX
          }
          of fX) this.attachDocumentToIframe(AX, oX), this.newDocumentQueue = this.newDocumentQueue.filter((XX => XX !== AX));
        aX.forEach((XX => ii(XX)))
      }
      collectIframeAndAttachDocument(XX, RX) {
        if (uA(RX, this.mirror)) {
          const CX = this.newDocumentQueue.find((XX => XX.parentId === this.mirror.getId(RX)));
          CX && XX.push({
            mutationInQueue: CX,
            builtNode: RX
          })
        }
      }
      waitForStylesheetLoad() {
        var XX;
        const RX = null == (XX = this.iframe.contentDocument) ? void 0 : XX.head;
        if (RX) {
          const XX = new Set;
          let CX, fX = this.service.state;
          const aX = () => {
            fX = this.service.state
          };
          this.emitter.on(KA.Start, aX), this.emitter.on(KA.Pause, aX);
          const nX = () => {
            this.emitter.off(KA.Start, aX), this.emitter.off(KA.Pause, aX)
          };
          RX.querySelectorAll('link[rel="stylesheet"]').forEach((RX => {
            RX.sheet || (XX.add(RX), RX.addEventListener("load", (() => {
              XX.delete(RX), 0 === XX.size && -1 !== CX && (fX.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(KA.LoadStylesheetEnd), CX && clearTimeout(CX), nX())
            })))
          })), XX.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(KA.LoadStylesheetStart), CX = setTimeout((() => {
            fX.matches("playing") && this.play(this.getCurrentTime()), CX = -1, nX()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const XX = [];
        for (const RX of this.service.state.context.events)
          if (RX.type === FA.IncrementalSnapshot && RX.data.source === xA.CanvasMutation) {
            XX.push(this.deserializeAndPreloadCanvasEvents(RX.data, RX));
            ("commands" in RX.data ? RX.data.commands : [RX.data]).forEach((XX => {
              this.preloadImages(XX, RX)
            }))
          } return Promise.all(XX)
      }
      preloadImages(XX, RX) {
        if ("drawImage" === XX.property && "string" === typeof XX.args[0] && !this.imageMap.has(RX)) {
          const XX = document.createElement("canvas"),
            RX = XX.getContext("2d"),
            CX = null == RX ? void 0 : RX.createImageData(XX.width, XX.height);
          null == RX || RX.putImageData(CX, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(XX, RX) {
        if (!this.canvasEventMap.has(RX)) {
          const CX = {
            isUnchanged: !0
          };
          if ("commands" in XX) {
            const fX = await Promise.all(XX.commands.map((async XX => {
              const RX = await Promise.all(XX.args.map(fi(this.imageMap, null, CX)));
              return {
                ...XX,
                args: RX
              }
            })));
            !1 === CX.isUnchanged && this.canvasEventMap.set(RX, {
              ...XX,
              commands: fX
            })
          } else {
            const fX = await Promise.all(XX.args.map(fi(this.imageMap, null, CX)));
            !1 === CX.isUnchanged && this.canvasEventMap.set(RX, {
              ...XX,
              args: fX
            })
          }
        }
      }
      applyIncremental(XX, RX) {
        var CX, fX, aX;
        const {
          data: nX
        } = XX;
        switch (nX.source) {
          case xA.Mutation:
            try {
              this.applyMutation(nX, RX)
            } catch (AX) {
              this.warn(`Exception in mutation ${AX.message||AX}`, nX)
            }
            break;
          case xA.Drag:
          case xA.TouchMove:
          case xA.MouseMove:
            if (RX) {
              const XX = nX.positions[nX.positions.length - 1];
              this.mousePos = {
                x: XX.x,
                y: XX.y,
                id: XX.id,
                debugData: nX
              }
            } else nX.positions.forEach((CX => {
              const fX = {
                doAction: () => {
                  this.moveAndHover(CX.x, CX.y, CX.id, RX, nX)
                },
                delay: CX.timeOffset + XX.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(fX)
            })), this.timer.addAction({
              doAction() {},
              delay: XX.delay - (null == (CX = nX.positions[0]) ? void 0 : CX.timeOffset)
            });
            break;
          case xA.MouseInteraction: {
            if (-1 === nX.id) break;
            const XX = new Event(BX(yA[nX.type])),
              CX = this.mirror.CfX(nX.id);
            if (!CX) return this.debugNodeNotFound(nX, nX.id);
            this.emitter.emit(KA.MouseInteraction, {
              type: nX.type,
              target: CX
            });
            const {
              triggerFocus: fX
            } = this.config;
            switch (nX.type) {
              case yA.Blur:
                "blur" in CX && CX.blur();
                break;
              case yA.Focus:
                fX && CX.focus && CX.focus({
                  preventScroll: !0
                });
                break;
              case yA.Click:
              case yA.TouchStart:
              case yA.TouchEnd:
              case yA.MouseDown:
              case yA.MouseUp:
                RX ? (nX.type === yA.TouchStart ? this.touchActive = !0 : nX.type === yA.TouchEnd && (this.touchActive = !1), nX.type === yA.MouseDown ? this.lastMouseDownEvent = [CX, XX] : nX.type === yA.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: nX.x || 0,
                  y: nX.y || 0,
                  id: nX.id,
                  debugData: nX
                }) : (nX.type === yA.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(nX.x || 0, nX.y || 0, nX.id, RX, nX), nX.type === yA.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : nX.type === yA.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : nX.type === yA.TouchEnd ? this.mouse.classList.remove("touch-active") : CX.dispatchEvent(XX));
                break;
              case yA.TouchCancel:
                RX ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                CX.dispatchEvent(XX)
            }
            break
          }
          case xA.Scroll:
            if (-1 === nX.id) break;
            if (this.usingVirtualDom) {
              const XX = this.virtualDom.mirror.CfX(nX.id);
              if (!XX) return this.debugNodeNotFound(nX, nX.id);
              XX.scrollData = nX;
              break
            }
            this.applyScroll(nX, RX);
            break;
          case xA.ViewportResize:
            this.emitter.emit(KA.Resize, {
              width: nX.width,
              height: nX.height
            });
            break;
          case xA.Input:
            if (-1 === nX.id) break;
            if (this.usingVirtualDom) {
              const XX = this.virtualDom.mirror.CfX(nX.id);
              if (!XX) return this.debugNodeNotFound(nX, nX.id);
              XX.inputData = nX;
              break
            }
            this.applyInput(nX);
            break;
          case xA.MediaInteraction: {
            const RX = this.usingVirtualDom ? this.virtualDom.mirror.CfX(nX.id) : this.mirror.CfX(nX.id);
            if (!RX) return this.debugNodeNotFound(nX, nX.id);
            const CX = RX,
              {
                events: fX
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: CX,
              timeOffset: XX.timestamp - fX[0].timestamp,
              mutation: nX
            });
            break
          }
          case xA.StyleSheetRule:
          case xA.StyleDeclaration:
            this.usingVirtualDom ? nX.styleId ? this.constructedStyleMutations.push(nX) : nX.id && (null == (fX = this.virtualDom.mirror.CfX(nX.id)) || fX.rules.push(nX)) : this.applyStyleSheetMutation(nX);
            break;
          case xA.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const RX = this.virtualDom.mirror.CfX(nX.id);
              if (!RX) return this.debugNodeNotFound(nX, nX.id);
              RX.canvasMutations.push({
                event: XX,
                mutation: nX
              })
            } else {
              const RX = this.mirror.CfX(nX.id);
              if (!RX) return this.debugNodeNotFound(nX, nX.id);
              Ai({
                event: XX,
                mutation: nX,
                target: RX,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case xA.Font:
            try {
              const XX = new FontFace(nX.family, nX.buffer ? new Uint8Array(JSON.parse(nX.fontSource)) : nX.fontSource, nX.descriptors);
              null == (aX = this.iframe.contentDocument) || aX.fonts.add(XX)
            } catch (AX) {
              this.warn(AX)
            }
            break;
          case xA.Selection:
            if (RX) {
              this.lastSelectionData = nX;
              break
            }
            this.applySelection(nX);
            break;
          case xA.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(nX) : this.applyAdoptedStyleSheet(nX)
        }
      }
      applyMutation(XX, RX) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && RX && (this.usingVirtualDom = !0, Kn(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const iX in this.legacy_missingNodeRetryMap) try {
            const XX = this.legacy_missingNodeRetryMap[iX],
              RX = vn(XX.node, this.virtualDom, this.mirror);
            RX && (XX.node = RX)
          } catch (oX) {
            this.warn(oX)
          }
        const CX = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        XX.removes = XX.removes.filter((RX => !!CX.CfX(RX.id) || (this.warnNodeNotFound(XX, RX.id), !1))), XX.removes.forEach((RX => {
          var fX;
          const aX = CX.CfX(RX.id);
          if (!aX) return;
          let nX = CX.CfX(RX.parentId);
          if (!nX) return this.warnNodeNotFound(XX, RX.parentId);
          if (RX.isShadow && zA(nX) && (nX = nX.shadowRoot), CX.removeNodeFromMap(aX), nX) try {
            nX.removeChild(aX), this.usingVirtualDom && "#text" === aX.nodeName && "STYLE" === nX.nodeName && (null == (fX = nX.rules) ? void 0 : fX.length) > 0 && (nX.rules = [])
          } catch (oX) {
            if (!(oX instanceof DOMException)) throw oX;
            this.warn("parent could not remove child in mutation", nX, aX, XX)
          }
        }));
        const fX = {
            ...this.legacy_missingNodeRetryMap
          },
          aX = [],
          nX = XX => {
            var RX, nX;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let AX = CX.CfX(XX.parentId);
            if (!AX) return XX.node.type === qA.Document ? this.newDocumentQueue.push(XX) : aX.push(XX);
            XX.node.isShadow && (zA(AX) || AX.attachShadow({
              mode: "open"
            }), AX = AX.shadowRoot);
            let oX = null,
              iX = null;
            if (XX.previousId && (oX = CX.CfX(XX.previousId)), XX.nextId && (iX = CX.CfX(XX.nextId)), (XX => {
                let RX = null;
                return XX.nextId && (RX = CX.CfX(XX.nextId)), null !== XX.nextId && void 0 !== XX.nextId && -1 !== XX.nextId && !RX
              })(XX)) return aX.push(XX);
            if (XX.node.rootId && !CX.CfX(XX.node.rootId)) return;
            const LX = XX.node.rootId ? CX.CfX(XX.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (uA(AX, CX)) return void this.attachDocumentToIframe(XX, AX);
            const cX = (XX, RX) => {
                if (!this.usingVirtualDom) {
                  ii(XX);
                  for (const CX of this.config.plugins || []) CX.onBuild && CX.onBuild(XX, {
                    id: RX,
                    replayer: this
                  })
                }
              },
              dX = ff(XX.node, {
                doc: LX,
                mirror: CX,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: cX
              });
            if (-1 === XX.previousId || -1 === XX.nextId) return void(fX[XX.node.id] = {
              node: dX,
              mutation: XX
            });
            const hX = CX.getMeta(AX);
            if (hX && hX.type === qA.Element && XX.node.type === qA.Text) {
              const XX = Array.isArray(AX.childNodes) ? AX.childNodes : Array.from(AX.childNodes);
              if ("textarea" === hX.tagName)
                for (const RX of XX) RX.nodeType === AX.TEXT_NODE && AX.removeChild(RX);
              else if ("style" === hX.tagName && 1 === XX.length)
                for (const RX of XX) RX.nodeType !== AX.TEXT_NODE || CX.hasNode(RX) || (dX.textContent = RX.textContent, AX.removeChild(RX))
            } else if ((null == hX ? void 0 : hX.type) === qA.Document) {
              const CX = AX;
              XX.node.type === qA.DocumentType && (null == (RX = CX.childNodes[0]) ? void 0 : RX.nodeType) === Node.DOCUMENT_TYPE_NODE && CX.removeChild(CX.childNodes[0]), "HTML" === dX.nodeName && CX.documentElement && CX.removeChild(CX.documentElement)
            }
            if (oX && oX.nextSibling && oX.nextSibling.parentNode ? AX.insertBefore(dX, oX.nextSibling) : iX && iX.parentNode ? AX.contains(iX) ? AX.insertBefore(dX, iX) : AX.insertBefore(dX, null) : AX.appendChild(dX), cX(dX, XX.node.id), this.usingVirtualDom && "#text" === dX.nodeName && "STYLE" === AX.nodeName && (null == (nX = AX.rules) ? void 0 : nX.length) > 0 && (AX.rules = []), uA(dX, this.mirror)) {
              const XX = this.mirror.getId(dX),
                RX = this.newDocumentQueue.find((RX => RX.parentId === XX));
              RX && (this.attachDocumentToIframe(RX, dX), this.newDocumentQueue = this.newDocumentQueue.filter((XX => XX !== RX)))
            }(XX.previousId || XX.nextId) && this.legacy_resolveMissingNode(fX, AX, dX, XX)
          };
        XX.adds.forEach((XX => {
          nX(XX)
        }));
        const AX = Date.now();
        for (; aX.length;) {
          const XX = QA(aX);
          if (aX.length = 0, Date.now() - AX > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", XX);
            break
          }
          for (const RX of XX) {
            CX.CfX(RX.value.parentId) ? TA(RX, (XX => {
              nX(XX)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", RX)
          }
        }
        Object.keys(fX).length && Object.assign(this.legacy_missingNodeRetryMap, fX), JA(XX.texts).forEach((RX => {
          var fX;
          const aX = CX.CfX(RX.id);
          if (!aX) {
            if (XX.removes.find((XX => XX.id === RX.id))) return;
            return this.warnNodeNotFound(XX, RX.id)
          }
          const nX = aX.parentElement;
          if (RX.value && nX && "STYLE" === nX.tagName ? aX.textContent = gC(RX.value, this.cache) : aX.textContent = RX.value, this.usingVirtualDom) {
            const XX = aX.parentNode;
            (null == (fX = null == XX ? void 0 : XX.rules) ? void 0 : fX.length) > 0 && (XX.rules = [])
          }
        })), XX.attributes.forEach((RX => {
          var fX;
          const aX = CX.CfX(RX.id);
          if (!aX) {
            if (XX.removes.find((XX => XX.id === RX.id))) return;
            return this.warnNodeNotFound(XX, RX.id)
          }
          for (const XX in RX.attributes)
            if ("string" === typeof XX) {
              const AX = RX.attributes[XX];
              if (null === AX) aX.removeAttribute(XX), "open" === XX && Li(aX, RX);
              else if ("string" === typeof AX) try {
                if ("_cssText" === XX && ("LINK" === aX.nodeName || "STYLE" === aX.nodeName)) try {
                  const XX = CX.getMeta(aX),
                    fX = ff({
                      ...XX,
                      attributes: {
                        ...XX.attributes,
                        ...RX.attributes
                      }
                    }, {
                      doc: aX.ownerDocument,
                      mirror: CX,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(XX.attributes, RX.attributes);
                  const nX = aX.nextSibling,
                    AX = aX.parentNode;
                  if (fX && AX) {
                    AX.removeChild(aX), AX.insertBefore(fX, nX), CX.replace(RX.id, fX);
                    break
                  }
                } catch (nX) {}
                if ("value" === XX && "TEXTAREA" === aX.nodeName) {
                  const XX = aX;
                  XX.childNodes.forEach((RX => XX.removeChild(RX)));
                  const RX = null == (fX = aX.ownerDocument) ? void 0 : fX.createTextNode(AX);
                  RX && XX.appendChild(RX)
                } else aX.setAttribute(XX, AX);
                "rr_open_mode" === XX && "DIALOG" === aX.nodeName && ii(aX, RX)
              } catch (oX) {
                this.warn("An error occurred may due to the checkout feature.", oX)
              } else if ("style" === XX) {
                const XX = AX,
                  RX = aX;
                for (const CX in XX)
                  if (!1 === XX[CX]) RX.style.removeProperty(CX);
                  else if (XX[CX] instanceof Array) {
                  const fX = XX[CX];
                  RX.style.setProperty(CX, fX[0], fX[1])
                } else {
                  const fX = XX[CX];
                  RX.style.setProperty(CX, fX)
                }
              }
            }
        }))
      }
      applyScroll(XX, RX) {
        var CX, fX;
        const aX = this.mirror.CfX(XX.id);
        if (!aX) return this.debugNodeNotFound(XX, XX.id);
        const nX = this.mirror.getMeta(aX);
        if (aX === this.iframe.contentDocument) null == (CX = this.iframe.contentWindow) || CX.scrollTo({
          top: XX.y,
          left: XX.x,
          behavior: RX ? "auto" : "smooth"
        });
        else if ((null == nX ? void 0 : nX.type) === qA.Document) null == (fX = aX.defaultView) || fX.scrollTo({
          top: XX.y,
          left: XX.x,
          behavior: RX ? "auto" : "smooth"
        });
        else try {
          aX.scrollTo({
            top: XX.y,
            left: XX.x,
            behavior: RX ? "auto" : "smooth"
          })
        } catch (AX) {}
      }
      applyInput(XX) {
        const RX = this.mirror.CfX(XX.id);
        if (!RX) return this.debugNodeNotFound(XX, XX.id);
        try {
          RX.checked = XX.isChecked, RX.value = XX.text
        } catch (CX) {}
      }
      applySelection(XX) {
        try {
          const RX = new Set,
            CX = XX.Je.map((XX => {
              let {
                start: CX,
                startOffset: fX,
                end: aX,
                endOffset: nX
              } = XX;
              const AX = this.mirror.CfX(CX),
                oX = this.mirror.CfX(aX);
              if (!AX || !oX) return;
              const iX = new Range;
              iX.setStart(AX, fX), iX.setEnd(oX, nX);
              const LX = AX.ownerDocument,
                cX = null == LX ? void 0 : LX.getSelection();
              return cX && RX.add(cX), {
                range: iX,
                selection: cX
              }
            }));
          RX.forEach((XX => XX.removeAllRanges())), CX.forEach((XX => {
            var RX;
            return XX && (null == (RX = XX.selection) ? void 0 : RX.addRange(XX.range))
          }))
        } catch (RX) {}
      }
      applyStyleSheetMutation(XX) {
        var RX;
        let CX = null;
        XX.styleId ? CX = this.styleMirror.getStyle(XX.styleId) : XX.id && (CX = (null == (RX = this.mirror.CfX(XX.id)) ? void 0 : RX.sheet) || null), CX && (XX.source === xA.StyleSheetRule ? this.applyStyleSheetRule(XX, CX) : XX.source === xA.StyleDeclaration && this.applyStyleDeclaration(XX, CX))
      }
      applyStyleSheetRule(XX, RX) {
        var CX, fX, aX, nX;
        if (null == (CX = XX.adds) || CX.forEach((XX => {
            let {
              rule: CX,
              index: fX
            } = XX;
            try {
              if (Array.isArray(fX)) {
                const {
                  positions: XX,
                  index: aX
                } = ZA(fX), nX = WA(RX.cssRules, XX);
                null == nX || nX.insertRule(CX, aX)
              } else {
                const XX = void 0 === fX ? void 0 : Math.min(fX, RX.cssRules.length);
                null == RX || RX.insertRule(CX, XX)
              }
            } catch (aX) {}
          })), null == (fX = XX.removes) || fX.forEach((XX => {
            let {
              index: CX
            } = XX;
            try {
              if (Array.isArray(CX)) {
                const {
                  positions: XX,
                  index: fX
                } = ZA(CX), aX = WA(RX.cssRules, XX);
                null == aX || aX.deleteRule(fX || 0)
              } else null == RX || RX.deleteRule(CX)
            } catch (fX) {}
          })), "string" === typeof XX.replace) try {
          null == (aX = RX.replace) || aX.call(RX, XX.replace)
        } catch (AX) {}
        if ("string" === typeof XX.replaceSync) try {
          null == (nX = RX.replaceSync) || nX.call(RX, XX.replaceSync)
        } catch (AX) {}
      }
      applyStyleDeclaration(XX, RX) {
        if (XX.set) {
          const CX = WA(RX.rules, XX.index);
          (null == CX ? void 0 : CX.style) && CX.style.setProperty(XX.set.property, XX.set.value, XX.set.priority)
        }
        if (XX.remove) {
          const CX = WA(RX.rules, XX.index);
          (null == CX ? void 0 : CX.style) && CX.style.removeProperty(XX.remove.property)
        }
      }
      applyAdoptedStyleSheet(XX) {
        var RX;
        const CX = this.mirror.CfX(XX.id);
        if (!CX) return;
        null == (RX = XX.styles) || RX.forEach((XX => {
          var RX;
          let fX = null,
            aX = null;
          if (zA(CX) ? aX = (null == (RX = CX.ownerDocument) ? void 0 : RX.defaultView) || null : "#document" === CX.nodeName && (aX = CX.defaultView), aX) try {
            fX = new aX.CSSStyleSheet, this.styleMirror.add(fX, XX.styleId), this.applyStyleSheetRule({
              source: xA.StyleSheetRule,
              adds: XX.rules
            }, fX)
          } catch (nX) {}
        }));
        let fX = 0;
        const aX = (XX, RX) => {
          const CX = RX.map((XX => this.styleMirror.getStyle(XX))).filter((XX => null !== XX));
          zA(XX) ? XX.shadowRoot.adoptedStyleSheets = CX : "#document" === XX.nodeName && (XX.adoptedStyleSheets = CX), CX.length !== RX.length && fX < 10 && (setTimeout((() => aX(XX, RX)), 0 + 100 * fX), fX++)
        };
        aX(CX, XX.styleIds)
      }
      legacy_resolveMissingNode(XX, RX, CX, fX) {
        const {
          previousId: aX,
          nextId: nX
        } = fX, AX = aX && XX[aX], oX = nX && XX[nX];
        if (AX) {
          const {
            node: fX,
            mutation: aX
          } = AX;
          RX.insertBefore(fX, CX), delete XX[aX.node.id], delete this.legacy_missingNodeRetryMap[aX.node.id], (aX.previousId || aX.nextId) && this.legacy_resolveMissingNode(XX, RX, fX, aX)
        }
        if (oX) {
          const {
            node: fX,
            mutation: aX
          } = oX;
          RX.insertBefore(fX, CX.nextSibling), delete XX[aX.node.id], delete this.legacy_missingNodeRetryMap[aX.node.id], (aX.previousId || aX.nextId) && this.legacy_resolveMissingNode(XX, RX, fX, aX)
        }
      }
      moveAndHover(XX, RX, CX, fX, aX) {
        const nX = this.mirror.CfX(CX);
        if (!nX) return this.debugNodeNotFound(aX, CX);
        const AX = SA(nX, this.iframe),
          oX = XX * AX.absoluteScale + AX.x,
          iX = RX * AX.absoluteScale + AX.y;
        this.mouse.style.left = `${oX}px`, this.mouse.style.top = `${iX}px`, fX || this.drawMouseTail({
          x: oX,
          y: iX
        }), this.hoverElements(nX)
      }
      drawMouseTail(XX) {
        if (!this.mouseTail) return;
        const {
          lineCap: RX,
          lineWidth: CX,
          strokeStyle: fX,
          duration: aX
        } = !0 === this.config.mouseTail ? Pi : Object.assign({}, Pi, this.config.mouseTail), nX = () => {
          if (!this.mouseTail) return;
          const XX = this.mouseTail.getContext("2d");
          XX && this.tailPositions.length && (XX.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), XX.beginPath(), XX.lineWidth = CX, XX.lineCap = RX, XX.strokeStyle = fX, XX.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((RX => XX.lineTo(RX.x, RX.y))), XX.stroke())
        };
        this.tailPositions.push(XX), nX(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((RX => RX !== XX)), nX()
        }), aX / this.speedService.state.context.timer.speed)
      }
      hoverElements(XX) {
        var RX;
        null == (RX = this.lastHoveredRootNode || this.iframe.contentDocument) || RX.querySelectorAll(".\\:hover").forEach((XX => {
          XX.classList.remove(":hover")
        })), this.lastHoveredRootNode = XX.getRootNode();
        let CX = XX;
        for (; CX;) CX.classList && CX.classList.add(":hover"), CX = CX.parentElement
      }
      isUserInteraction(XX) {
        return XX.type === FA.IncrementalSnapshot && (XX.data.source > xA.Mutation && XX.data.source <= xA.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(KA.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(XX, RX) {
        this.warn(`Node with id '${RX}' not found. `, XX)
      }
      warnCanvasMutationFailed(XX, RX) {
        this.warn("Has error on canvas update", RX, "canvas mutation:", XX)
      }
      debugNodeNotFound(XX, RX) {
        this.debug(`Node with id '${RX}' not found. `, XX)
      }
      warn() {
        if (this.config.showWarning) {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.config.logger.warn(di, ...RX)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
          this.config.logger.log(di, ...RX)
        }
      }
    }
    const {
      addCustomEvent: ei
    } = xo, {
      freezePage: bi
    } = xo, {
      takeFullSnapshot: Qi
    } = xo
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);