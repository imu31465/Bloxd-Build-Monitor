/*! For license information please see e4gpbt.317.6bae8804.chunk.js.LICENSE.txt */
export const id = 317;
export const ids = [317];
export const modules = {
  43805: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => aI,
      c: () => iI,
      e: () => cg
    });
    var tV, pV = Object.defineProperty,
      fV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? pV(VV, XV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: PV
      }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
      IV = Object.defineProperty,
      SV = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? IV(VV, XV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: PV
      }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
      gV = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(gV || {});
    const jV = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      ZV = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      cV = {},
      bV = {};

    function kV(VV) {
      if (cV[VV]) return cV[VV];
      const XV = globalThis[VV],
        PV = XV.prototype,
        tV = VV in jV ? jV[VV] : void 0,
        pV = Boolean(tV && tV.every((VV => {
          var XV, tV;
          return Boolean(null == (tV = null == (XV = Object.getOwnPropertyDescriptor(PV, VV)) ? void 0 : XV.get) ? void 0 : tV.toString().includes("[native code]"))
        }))),
        fV = VV in ZV ? ZV[VV] : void 0,
        IV = Boolean(fV && fV.every((VV => {
          var XV;
          return "function" === typeof PV[VV] && (null == (XV = PV[VV]) ? void 0 : XV.toString().includes("[native code]"))
        })));
      if (pV && IV && !globalThis.Zone) return cV[VV] = XV.prototype, XV.prototype;
      try {
        const tV = document.createElement("iframe");
        tV.style.display = "none", document.body.appendChild(tV);
        const pV = tV.contentWindow;
        if (!pV) return XV.prototype;
        const fV = pV[VV].prototype;
        if (!fV) return tV.remove(), PV;
        const IV = navigator.userAgent;
        return IV.includes("Safari") && !IV.includes("Chrome") ? (tV.classList.add("rr-block"), tV.setAttribute("__rrwebUntaintedMutationObserver", ""), bV[VV] = () => tV.remove()) : tV.remove(), cV[VV] = fV
      } catch {
        return PV
      }
    }
    const LV = {};

    function TV(VV, XV, PV) {
      var tV, pV;
      const fV = null == (tV = LV[VV]) ? void 0 : tV[PV];
      if (fV) return fV.call(XV);
      const IV = kV(VV),
        SV = null == (pV = Object.getOwnPropertyDescriptor(IV, PV)) ? void 0 : pV.get;
      return SV ? ((LV[VV] || (LV[VV] = {}))[PV] = SV, SV.call(XV)) : XV[PV]
    }
    const wV = {};

    function nV(VV, XV, PV) {
      const tV = `${VV}.${String(PV)}`;
      if (wV[tV]) return wV[tV].bind(XV);
      const pV = kV(VV)[PV];
      return "function" !== typeof pV ? XV[PV] : (wV[tV] = pV, pV.bind(XV))
    }
    let eV = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (eV = () => (new Date).getTime());
    const sV = {
      ownerDocument: function(VV) {
        return TV("Node", VV, "ownerDocument")
      },
      childNodes: function(VV) {
        return TV("Node", VV, "childNodes")
      },
      parentNode: function(VV) {
        return TV("Node", VV, "parentNode")
      },
      parentElement: function(VV) {
        return TV("Node", VV, "parentElement")
      },
      textContent: function(VV) {
        return TV("Node", VV, "textContent")
      },
      firstChild: function(VV) {
        return TV("Node", VV, "firstChild")
      },
      lastChild: function(VV) {
        return TV("Node", VV, "lastChild")
      },
      nextSibling: function(VV) {
        return TV("Node", VV, "nextSibling")
      },
      previousSibling: function(VV) {
        return TV("Node", VV, "previousSibling")
      },
      contains: function(VV, XV) {
        return nV("Node", VV, "contains")(XV)
      },
      getRootNode: function(VV) {
        return nV("Node", VV, "getRootNode")()
      },
      host: function(VV) {
        return VV && "host" in VV ? TV("ShadowRoot", VV, "host") : null
      },
      styleSheets: function(VV) {
        return VV.styleSheets
      },
      shadowRoot: function(VV) {
        return VV && "shadowRoot" in VV ? TV("Element", VV, "shadowRoot") : null
      },
      querySelector: function(VV, XV) {
        return TV("Element", VV, "querySelector")(XV)
      },
      querySelectorAll: function(VV, XV) {
        return TV("Element", VV, "querySelectorAll")(XV)
      },
      nowTimestamp: eV,
      mutationObserverCtor: function() {
        return [kV("MutationObserver").constructor, bV.MutationObserver ?? (() => {})]
      },
      patch: function(VV, XV, PV) {
        try {
          if (!(XV in VV)) return () => {};
          const tV = VV[XV],
            pV = PV(tV);
          return "function" === typeof pV && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
            __rrweb_original__: {
              enumerable: !1,
              value: tV
            }
          })), VV[XV] = pV, () => {
            VV[XV] = tV
          }
        } catch {
          return () => {}
        }
      }
    };

    function YV(VV) {
      return VV.nodeType === VV.ELEMENT_NODE
    }

    function UV(VV) {
      const XV = VV && "host" in VV && "mode" in VV && sV.host(VV) || null;
      return Boolean(XV && "shadowRoot" in XV && sV.shadowRoot(XV) === VV)
    }

    function CV(VV) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(VV)
    }

    function lV(VV) {
      try {
        const PV = VV.rules || VV.cssRules;
        if (!PV) return null;
        let tV = VV.href;
        !tV && VV.ownerNode && (tV = VV.ownerNode.baseURI);
        const pV = Array.from(PV, (VV => EV(VV, tV))).join("");
        return (XV = pV).includes(" background-clip: text;") && !XV.includes(" -webkit-background-clip: text;") && (XV = XV.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), XV
      } catch (PV) {
        return null
      }
      var XV
    }

    function EV(VV, XV) {
      if (function(VV) {
          return "styleSheet" in VV
        }(VV)) {
        let XV;
        try {
          XV = lV(VV.styleSheet) || function(VV) {
            const {
              cssText: XV
            } = VV;
            if (XV.split('"').length < 3) return XV;
            const PV = ["@import", `url(${JSON.stringify(VV.href)})`];
            return "" === VV.layerName ? PV.push("layer") : VV.layerName && PV.push(`layer(${VV.layerName})`), VV.supportsText && PV.push(`supports(${VV.supportsText})`), VV.media.length && PV.push(VV.media.mediaText), PV.join(" ") + ";"
          }(VV)
        } catch (PV) {
          XV = VV.cssText
        }
        return VV.styleSheet.href ? DV(XV, VV.styleSheet.href) : XV
      } {
        let PV = VV.cssText;
        return function(VV) {
          return "selectorText" in VV
        }(VV) && VV.selectorText.includes(":") && (PV = function(VV) {
          const XV = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return VV.replace(XV, "$1\\$2")
        }(PV)), XV ? DV(PV, XV) : PV
      }
    }
    class OV {
      constructor() {
        SV(this, "idNodeMap", new Map), SV(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var XV;
        if (!VV) return -1;
        return (null == (XV = this.getMeta(VV)) ? void 0 : XV.id) ?? -1
      }
      xpV(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const XV = this.getId(VV);
        this.idNodeMap.delete(XV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, XV) {
        const PV = XV.id;
        this.idNodeMap.set(PV, VV), this.nodeMetaMap.set(VV, XV)
      }
      replace(VV, XV) {
        const PV = this.xpV(VV);
        if (PV) {
          const VV = this.nodeMetaMap.get(PV);
          VV && this.nodeMetaMap.set(XV, VV)
        }
        this.idNodeMap.set(VV, XV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function FV() {
      return new OV
    }

    function KV(VV) {
      let {
        element: XV,
        maskInputOptions: PV,
        tagName: tV,
        type: pV,
        value: fV,
        maskInputFn: IV
      } = VV, SV = fV || "";
      const gV = pV && rV(pV);
      return (PV[tV.toLowerCase()] || gV && PV[gV]) && (SV = IV ? IV(SV, XV) : "*".repeat(SV.length)), SV
    }

    function rV(VV) {
      return VV.toLowerCase()
    }
    const WV = "__rrweb_original__";

    function dV(VV) {
      const XV = VV.type;
      return VV.hasAttribute("data-rr-is-password") ? "password" : XV ? rV(XV) : null
    }

    function aV(VV, XV) {
      let PV;
      try {
        PV = new URL(VV, XV ?? window.location.href)
      } catch (pV) {
        return null
      }
      const tV = PV.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == tV ? void 0 : tV[1]) ?? null
    }
    const iV = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      zV = /^(?:[a-z+]+:)?\/\//i,
      uV = /^www\..*/i,
      vV = /^(data:)([^,]*),(.*)/i;

    function DV(VV, XV) {
      return (VV || "").replace(iV, ((VV, PV, tV, pV, fV, IV) => {
        const SV = tV || fV || IV,
          gV = PV || pV || "";
        if (!SV) return VV;
        if (zV.test(SV) || uV.test(SV)) return `url(${gV}${SV}${gV})`;
        if (vV.test(SV)) return `url(${gV}${SV}${gV})`;
        if ("/" === SV[0]) return `url(${gV}${function(VV){let XV="";return XV=VV.indexOf("//")>-1?VV.split("/").slice(0,3).join("/"):VV.split("/")[0],XV=XV.split("?")[0],XV}(XV)+SV}${gV})`;
        const jV = SV.split("#")[0],
          ZV = SV.substring(jV.length),
          cV = XV.split("#")[0].split("/"),
          bV = jV.split("/");
        cV.pop();
        for (const XV of bV) "." !== XV && (".." === XV ? cV.pop() : cV.push(XV));
        return `url(${gV}${cV.join("/")}${ZV}${gV})`
      }))
    }
    const BV = "(?:/\\*[^*]*\\*/)|[\\s;]",
      QV = new RegExp(`${BV}|\\b(0)px?`, "g"),
      oV = new RegExp(BV, "g");

    function hV(VV) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? VV.replace(oV, "") : VV.replace(QV, "$1")
    }

    function qV(VV, XV) {
      return function(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tV = Array.from(XV.childNodes),
          pV = [];
        let fV = 0;
        if (tV.length > 1 && VV && "string" === typeof VV) {
          let XV = hV(VV, PV);
          const IV = XV.length / VV.length;
          for (let SV = 1; SV < tV.length; SV++)
            if (tV[SV].textContent && "string" === typeof tV[SV].textContent) {
              const gV = hV(tV[SV].textContent, PV),
                jV = 100;
              let ZV = 3;
              for (; ZV < gV.length && (gV[ZV].match(/[a-zA-Z0-9]/) || -1 !== gV.indexOf(gV.substring(0, ZV), 1)); ZV++);
              for (; ZV < gV.length; ZV++) {
                let cV = gV.substring(0, ZV),
                  bV = XV.split(cV),
                  kV = -1;
                if (2 === bV.length) kV = bV[0].length;
                else if (bV.length > 2 && "" === bV[0] && "" !== tV[SV - 1].textContent) kV = XV.indexOf(cV, 1);
                else if (1 === bV.length) {
                  if (cV = cV.substring(0, cV.length - 1), bV = XV.split(cV), bV.length <= 1) return pV.push(VV), pV;
                  ZV = jV + 1
                } else ZV === gV.length - 1 && (kV = XV.indexOf(cV));
                if (bV.length >= 2 && ZV > jV) {
                  const VV = tV[SV - 1].textContent;
                  if (VV && "string" === typeof VV) {
                    const PV = hV(VV).length;
                    kV = XV.indexOf(cV, PV)
                  } - 1 === kV && (kV = bV[0].length)
                }
                if (-1 !== kV) {
                  let SV = Math.floor(kV / IV);
                  for (; SV > 0 && SV < VV.length;) {
                    if (fV += 1, fV > 50 * tV.length) return pV.push(VV), pV;
                    const gV = hV(VV.substring(0, SV), PV);
                    if (gV.length === kV) {
                      pV.push(VV.substring(0, SV)), VV = VV.substring(SV), XV = XV.substring(kV);
                      break
                    }
                    gV.length < kV ? SV += Math.max(1, Math.floor((kV - gV.length) / IV)) : SV -= Math.max(1, Math.floor((gV.length - kV) * IV))
                  }
                  break
                }
              }
            }
        }
        return pV.push(VV), pV
      }(VV, XV).join("/* rr_split */")
    }
    let GV = 1;
    const JV = new RegExp("[^a-z0-9-_:]");

    function NV() {
      return GV++
    }
    let RV, MV;
    const AV = /^[^ \t\n\r\u000c]+/,
      yV = /^[, \t\n\r\u000c]+/;
    const xV = new WeakMap;

    function HV(VV, XV) {
      return XV && "" !== XV.trim() ? VX(VV, XV) : XV
    }

    function mV(VV) {
      return Boolean("svg" === VV.tagName || VV.ownerSVGElement)
    }

    function VX(VV, XV) {
      let PV = xV.get(VV);
      if (PV || (PV = VV.createElement("a"), xV.set(VV, PV)), XV) {
        if (XV.startsWith("blob:") || XV.startsWith("data:")) return XV
      } else XV = "";
      return PV.setAttribute("href", XV), PV.href
    }

    function XX(VV, XV, PV, tV) {
      return tV ? "src" === PV || "href" === PV && ("use" !== XV || "#" !== tV[0]) || "xlink:href" === PV && "#" !== tV[0] || "background" === PV && ["table", "td", "th"].includes(XV) ? HV(VV, tV) : "srcset" === PV ? function(VV, XV) {
        if ("" === XV.trim()) return XV;
        let PV = 0;

        function tV(VV) {
          let tV;
          const pV = VV.exec(XV.substring(PV));
          return pV ? (tV = pV[0], PV += tV.length, tV) : ""
        }
        const pV = [];
        for (; tV(yV), !(PV >= XV.length);) {
          let fV = tV(AV);
          if ("," === fV.slice(-1)) fV = HV(VV, fV.substring(0, fV.length - 1)), pV.push(fV);
          else {
            let tV = "";
            fV = HV(VV, fV);
            let IV = !1;
            for (;;) {
              const VV = XV.charAt(PV);
              if ("" === VV) {
                pV.push((fV + tV).trim());
                break
              }
              if (IV) ")" === VV && (IV = !1);
              else {
                if ("," === VV) {
                  PV += 1, pV.push((fV + tV).trim());
                  break
                }
                "(" === VV && (IV = !0)
              }
              tV += VV, PV += 1
            }
          }
        }
        return pV.join(", ")
      }(VV, tV) : "style" === PV ? DV(tV, VX(VV)) : "object" === XV && "data" === PV ? HV(VV, tV) : tV : tV
    }

    function PX(VV, XV, PV) {
      return ["video", "audio"].includes(VV) && "autoplay" === rV(XV)
    }

    function tX(VV, XV, PV) {
      if (!VV) return !1;
      if (VV.nodeType !== VV.ELEMENT_NODE) return !!PV && tX(sV.parentNode(VV), XV, PV);
      for (let tV = VV.classList.length; tV--;) {
        const PV = VV.classList[tV];
        if (XV.test(PV)) return !0
      }
      return !!PV && tX(sV.parentNode(VV), XV, PV)
    }

    function pX(VV, XV, PV, tV) {
      let pV;
      if (YV(VV)) {
        if (pV = VV, !sV.childNodes(pV).length) return !1
      } else {
        if (null === sV.parentElement(VV)) return !1;
        pV = sV.parentElement(VV)
      }
      try {
        if ("string" === typeof XV) {
          if (tV) {
            if (pV.closest(`.${XV}`)) return !0
          } else if (pV.classList.contains(XV)) return !0
        } else if (tX(pV, XV, tV)) return !0;
        if (PV)
          if (tV) {
            if (pV.closest(PV)) return !0
          } else if (pV.matches(PV)) return !0
      } catch (fV) {}
      return !1
    }

    function fX(VV, XV) {
      const {
        doc: PV,
        mirror: tV,
        blockClass: pV,
        blockSelector: fV,
        needsMask: IV,
        inlineStylesheet: SV,
        maskInputOptions: jV = {},
        maskTextFn: ZV,
        maskInputFn: cV,
        dataURLOptions: bV = {},
        inlineImages: kV,
        recordCanvas: LV,
        keepIframeSrcFn: TV,
        newlyAddedElement: wV = !1,
        cssCaptured: nV = !1
      } = XV, eV = function(VV, XV) {
        if (!XV.hasNode(VV)) return;
        const PV = XV.getId(VV);
        return 1 === PV ? void 0 : PV
      }(PV, tV);
      switch (VV.nodeType) {
        case VV.DOCUMENT_NODE:
          return "CSS1Compat" !== VV.compatMode ? {
            type: gV.Document,
            childNodes: [],
            compatMode: VV.compatMode
          } : {
            type: gV.Document,
            childNodes: []
          };
        case VV.DOCUMENT_TYPE_NODE:
          return {
            type: gV.DocumentType, name: VV.name, publicId: VV.publicId, systemId: VV.systemId, rootId: eV
          };
        case VV.ELEMENT_NODE:
          return function(VV, XV) {
            const {
              doc: PV,
              blockClass: tV,
              blockSelector: pV,
              inlineStylesheet: fV,
              maskInputOptions: IV = {},
              maskInputFn: SV,
              dataURLOptions: jV = {},
              inlineImages: ZV,
              recordCanvas: cV,
              keepIframeSrcFn: bV,
              newlyAddedElement: kV = !1,
              rootId: LV
            } = XV, TV = function(VV, XV, PV) {
              try {
                if ("string" === typeof XV) {
                  if (VV.classList.contains(XV)) return !0
                } else
                  for (let PV = VV.classList.length; PV--;) {
                    const tV = VV.classList[PV];
                    if (XV.test(tV)) return !0
                  }
                if (PV) return VV.matches(PV)
              } catch (tV) {}
              return !1
            }(VV, tV, pV), wV = function(VV) {
              if (VV instanceof HTMLFormElement) return "form";
              const XV = rV(VV.tagName);
              return JV.test(XV) ? "div" : XV
            }(VV);
            let nV = {};
            const eV = VV.attributes.length;
            for (let gV = 0; gV < eV; gV++) {
              const XV = VV.attributes[gV];
              PX(wV, XV.name, XV.value) || (nV[XV.name] = XX(PV, wV, rV(XV.name), XV.value))
            }
            if ("link" === wV && fV) {
              const XV = Array.from(PV.styleSheets).find((XV => XV.href === VV.href));
              let tV = null;
              XV && (tV = lV(XV)), tV && (delete nV.rel, delete nV.href, nV._cssText = tV)
            }
            if ("style" === wV && VV.sheet) {
              let XV = lV(VV.sheet);
              XV && (VV.childNodes.length > 1 && (XV = qV(XV, VV)), nV._cssText = XV)
            }
            if (["input", "textarea", "select"].includes(wV)) {
              const XV = VV.value,
                PV = VV.checked;
              "radio" !== nV.type && "checkbox" !== nV.type && "submit" !== nV.type && "button" !== nV.type && XV ? nV.value = KV({
                element: VV,
                type: dV(VV),
                tagName: wV,
                value: XV,
                maskInputOptions: IV,
                maskInputFn: SV
              }) : PV && (nV.checked = PV)
            }
            "option" === wV && (VV.selected && !IV.select ? nV.selected = !0 : delete nV.selected);
            "dialog" === wV && VV.open && (nV.rr_open_mode = VV.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === wV && cV)
              if ("2d" === VV.__context)(function(VV) {
                const XV = VV.getContext("2d");
                if (!XV) return !0;
                for (let PV = 0; PV < VV.width; PV += 50)
                  for (let tV = 0; tV < VV.height; tV += 50) {
                    const pV = XV.getImageData,
                      fV = WV in pV ? pV[WV] : pV;
                    if (new Uint32Array(fV.call(XV, PV, tV, Math.min(50, VV.width - PV), Math.min(50, VV.height - tV)).data.buffer).some((VV => 0 !== VV))) return !1
                  }
                return !0
              })(VV) || (nV.rr_dataURL = VV.toDataURL(jV.type, jV.quality));
              else if (!("__context" in VV)) {
              const XV = VV.toDataURL(jV.type, jV.quality),
                tV = PV.createElement("canvas");
              tV.width = VV.width, tV.height = VV.height;
              XV !== tV.toDataURL(jV.type, jV.quality) && (nV.rr_dataURL = XV)
            }
            if ("img" === wV && ZV) {
              RV || (RV = PV.createElement("canvas"), MV = RV.getContext("2d"));
              const XV = VV,
                tV = XV.currentSrc || XV.getAttribute("src") || "<unknown-src>",
                pV = XV.crossOrigin,
                fV = () => {
                  XV.removeEventListener("load", fV);
                  try {
                    RV.width = XV.naturalWidth, RV.height = XV.naturalHeight, MV.drawImage(XV, 0, 0), nV.rr_dataURL = RV.toDataURL(jV.type, jV.quality)
                  } catch (VV) {
                    if ("anonymous" !== XV.crossOrigin) return XV.crossOrigin = "anonymous", void(XV.complete && 0 !== XV.naturalWidth ? fV() : XV.addEventListener("load", fV));
                    console.warn(`Cannot inline img src=${tV}! Error: ${VV}`)
                  }
                  "anonymous" === XV.crossOrigin && (pV ? nV.crossOrigin = pV : XV.removeAttribute("crossorigin"))
                };
              XV.complete && 0 !== XV.naturalWidth ? fV() : XV.addEventListener("load", fV)
            }
            if (["audio", "video"].includes(wV)) {
              const XV = nV;
              XV.rr_mediaState = VV.paused ? "paused" : "played", XV.rr_mediaCurrentTime = VV.currentTime, XV.rr_mediaPlaybackRate = VV.playbackRate, XV.rr_mediaMuted = VV.muted, XV.rr_mediaLoop = VV.loop, XV.rr_mediaVolume = VV.volume
            }
            kV || (VV.scrollLeft && (nV.rr_scrollLeft = VV.scrollLeft), VV.scrollTop && (nV.rr_scrollTop = VV.scrollTop));
            if (TV) {
              const {
                width: XV,
                height: PV
              } = VV.getBoundingClientRect();
              nV = {
                class: nV.class,
                rr_width: `${XV}px`,
                rr_height: `${PV}px`
              }
            }
            "iframe" !== wV || bV(nV.src) || (VV.contentDocument || (nV.rr_src = nV.src), delete nV.src);
            let sV;
            try {
              customElements.get(wV) && (sV = !0)
            } catch (YV) {}
            return {
              type: gV.Element,
              tagName: wV,
              attributes: nV,
              childNodes: [],
              isSVG: mV(VV) || void 0,
              needBlock: TV,
              rootId: LV,
              isCustom: sV
            }
          }(VV, {
            doc: PV,
            blockClass: pV,
            blockSelector: fV,
            inlineStylesheet: SV,
            maskInputOptions: jV,
            maskInputFn: cV,
            dataURLOptions: bV,
            inlineImages: kV,
            recordCanvas: LV,
            keepIframeSrcFn: TV,
            newlyAddedElement: wV,
            rootId: eV
          });
        case VV.TEXT_NODE:
          return function(VV, XV) {
            const {
              needsMask: PV,
              maskTextFn: tV,
              rootId: pV,
              cssCaptured: fV
            } = XV, IV = sV.parentNode(VV), SV = IV && IV.tagName;
            let jV = "";
            const ZV = "STYLE" === SV || void 0,
              cV = "SCRIPT" === SV || void 0;
            cV ? jV = "SCRIPT_PLACEHOLDER" : fV || (jV = sV.textContent(VV), ZV && jV && (jV = DV(jV, VX(XV.doc))));
            !ZV && !cV && jV && PV && (jV = tV ? tV(jV, sV.parentElement(VV)) : jV.replace(/[\S]/g, "*"));
            return {
              type: gV.Text,
              textContent: jV || "",
              rootId: pV
            }
          }(VV, {
            doc: PV,
            needsMask: IV,
            maskTextFn: ZV,
            rootId: eV,
            cssCaptured: nV
          });
        case VV.CDATA_SECTION_NODE:
          return {
            type: gV.CDATA, textContent: "", rootId: eV
          };
        case VV.COMMENT_NODE:
          return {
            type: gV.Comment, textContent: sV.textContent(VV) || "", rootId: eV
          };
        default:
          return !1
      }
    }

    function IX(VV) {
      return void 0 === VV || null === VV ? "" : VV.toLowerCase()
    }

    function SX(VV) {
      return !0 === VV || "all" === VV ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === VV,
        headMetaDescKeywords: "all" === VV,
        headTitleMutations: "all" === VV
      } : VV || {}
    }

    function gX(VV, XV) {
      const {
        doc: PV,
        mirror: tV,
        blockClass: pV,
        blockSelector: fV,
        maskTextClass: IV,
        maskTextSelector: SV,
        skipChild: jV = !1,
        inlineStylesheet: ZV = !0,
        maskInputOptions: cV = {},
        maskTextFn: bV,
        maskInputFn: kV,
        slimDOMOptions: LV,
        dataURLOptions: TV = {},
        inlineImages: wV = !1,
        recordCanvas: nV = !1,
        onSerialize: eV,
        onIframeLoad: lV,
        iframeLoadTimeout: EV = 5e3,
        onStylesheetLoad: OV,
        stylesheetLoadTimeout: FV = 5e3,
        keepIframeSrcFn: KV = () => !1,
        newlyAddedElement: rV = !1,
        cssCaptured: WV = !1
      } = XV;
      let {
        needsMask: dV
      } = XV, {
        preserveWhiteSpace: iV = !0
      } = XV;
      if (!dV) {
        dV = pX(VV, IV, SV, void 0 === dV)
      }
      const zV = fX(VV, {
        doc: PV,
        mirror: tV,
        blockClass: pV,
        blockSelector: fV,
        needsMask: dV,
        inlineStylesheet: ZV,
        maskInputOptions: cV,
        maskTextFn: bV,
        maskInputFn: kV,
        dataURLOptions: TV,
        inlineImages: wV,
        recordCanvas: nV,
        keepIframeSrcFn: KV,
        newlyAddedElement: rV,
        cssCaptured: WV
      });
      if (!zV) return console.warn(VV, "not serialized"), null;
      let uV;
      uV = tV.hasNode(VV) ? tV.getId(VV) : function(VV, XV) {
        if (XV.comment && VV.type === gV.Comment) return !0;
        if (VV.type === gV.Element) {
          if (XV.script && ("script" === VV.tagName || "link" === VV.tagName && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === VV.tagName && "prefetch" === VV.attributes.rel && "string" === typeof VV.attributes.href && "js" === aV(VV.attributes.href))) return !0;
          if (XV.headFavicon && ("link" === VV.tagName && "shortcut icon" === VV.attributes.rel || "meta" === VV.tagName && (IX(VV.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === IX(VV.attributes.name) || "icon" === IX(VV.attributes.rel) || "apple-touch-icon" === IX(VV.attributes.rel) || "shortcut icon" === IX(VV.attributes.rel)))) return !0;
          if ("meta" === VV.tagName) {
            if (XV.headMetaDescKeywords && IX(VV.attributes.name).match(/^description|keywords$/)) return !0;
            if (XV.headMetaSocial && (IX(VV.attributes.property).match(/^(og|twitter|fb):/) || IX(VV.attributes.name).match(/^(og|twitter):/) || "pinterest" === IX(VV.attributes.name))) return !0;
            if (XV.headMetaRobots && ("robots" === IX(VV.attributes.name) || "googlebot" === IX(VV.attributes.name) || "bingbot" === IX(VV.attributes.name))) return !0;
            if (XV.headMetaHttpEquiv && void 0 !== VV.attributes["http-equiv"]) return !0;
            if (XV.headMetaAuthorship && ("author" === IX(VV.attributes.name) || "generator" === IX(VV.attributes.name) || "framework" === IX(VV.attributes.name) || "publisher" === IX(VV.attributes.name) || "progid" === IX(VV.attributes.name) || IX(VV.attributes.property).match(/^article:/) || IX(VV.attributes.property).match(/^product:/))) return !0;
            if (XV.headMetaVerification && ("google-site-verification" === IX(VV.attributes.name) || "yandex-verification" === IX(VV.attributes.name) || "csrf-token" === IX(VV.attributes.name) || "p:domain_verify" === IX(VV.attributes.name) || "verify-v1" === IX(VV.attributes.name) || "verification" === IX(VV.attributes.name) || "shopify-checkout-api-token" === IX(VV.attributes.name))) return !0
          }
        }
        return !1
      }(zV, LV) || !iV && zV.type === gV.Text && !zV.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : NV();
      const vV = Object.assign(zV, {
        id: uV
      });
      if (tV.add(VV, vV), -2 === uV) return null;
      eV && eV(VV);
      let DV = !jV;
      if (vV.type === gV.Element) {
        DV = DV && !vV.needBlock, delete vV.needBlock;
        const XV = sV.shadowRoot(VV);
        XV && CV(XV) && (vV.isShadowHost = !0)
      }
      if ((vV.type === gV.Document || vV.type === gV.Element) && DV) {
        LV.headWhitespace && vV.type === gV.Element && "head" === vV.tagName && (iV = !1);
        const XV = {
          doc: PV,
          mirror: tV,
          blockClass: pV,
          blockSelector: fV,
          needsMask: dV,
          maskTextClass: IV,
          maskTextSelector: SV,
          skipChild: jV,
          inlineStylesheet: ZV,
          maskInputOptions: cV,
          maskTextFn: bV,
          maskInputFn: kV,
          slimDOMOptions: LV,
          dataURLOptions: TV,
          inlineImages: wV,
          recordCanvas: nV,
          preserveWhiteSpace: iV,
          onSerialize: eV,
          onIframeLoad: lV,
          iframeLoadTimeout: EV,
          onStylesheetLoad: OV,
          stylesheetLoadTimeout: FV,
          keepIframeSrcFn: KV,
          cssCaptured: !1
        };
        if (vV.type === gV.Element && "textarea" === vV.tagName && void 0 !== vV.attributes.value);
        else {
          vV.type === gV.Element && void 0 !== vV.attributes._cssText && "string" === typeof vV.attributes._cssText && (XV.cssCaptured = !0);
          for (const PV of Array.from(sV.childNodes(VV))) {
            const VV = gX(PV, XV);
            VV && vV.childNodes.push(VV)
          }
        }
        let UV = null;
        if (YV(VV) && (UV = sV.shadowRoot(VV)))
          for (const VV of Array.from(sV.childNodes(UV))) {
            const PV = gX(VV, XV);
            PV && (CV(UV) && (PV.isShadow = !0), vV.childNodes.push(PV))
          }
      }
      const BV = sV.parentNode(VV);
      return BV && UV(BV) && CV(BV) && (vV.isShadow = !0), vV.type === gV.Element && "iframe" === vV.tagName && function(VV, XV, PV) {
        const tV = VV.contentWindow;
        if (!tV) return;
        let pV, fV = !1;
        try {
          pV = tV.document.readyState
        } catch (SV) {
          return
        }
        if ("complete" !== pV) {
          const tV = setTimeout((() => {
            fV || (XV(), fV = !0)
          }), PV);
          return void VV.addEventListener("load", (() => {
            clearTimeout(tV), fV = !0, XV()
          }))
        }
        const IV = "about:blank";
        if (tV.location.href !== IV || VV.src === IV || "" === VV.src) return setTimeout(XV, 0), VV.addEventListener("load", XV);
        VV.addEventListener("load", XV)
      }(VV, (() => {
        const XV = VV.contentDocument;
        if (XV && lV) {
          const PV = gX(XV, {
            doc: XV,
            mirror: tV,
            blockClass: pV,
            blockSelector: fV,
            needsMask: dV,
            maskTextClass: IV,
            maskTextSelector: SV,
            skipChild: !1,
            inlineStylesheet: ZV,
            maskInputOptions: cV,
            maskTextFn: bV,
            maskInputFn: kV,
            slimDOMOptions: LV,
            dataURLOptions: TV,
            inlineImages: wV,
            recordCanvas: nV,
            preserveWhiteSpace: iV,
            onSerialize: eV,
            onIframeLoad: lV,
            iframeLoadTimeout: EV,
            onStylesheetLoad: OV,
            stylesheetLoadTimeout: FV,
            keepIframeSrcFn: KV
          });
          PV && lV(VV, PV)
        }
      }), EV), vV.type === gV.Element && "link" === vV.tagName && "string" === typeof vV.attributes.rel && ("stylesheet" === vV.attributes.rel || "preload" === vV.attributes.rel && "string" === typeof vV.attributes.href && "css" === aV(vV.attributes.href)) && function(VV, XV, PV) {
        let tV, pV = !1;
        try {
          tV = VV.sheet
        } catch (IV) {
          return
        }
        if (tV) return;
        const fV = setTimeout((() => {
          pV || (XV(), pV = !0)
        }), PV);
        VV.addEventListener("load", (() => {
          clearTimeout(fV), pV = !0, XV()
        }))
      }(VV, (() => {
        if (OV) {
          const XV = gX(VV, {
            doc: PV,
            mirror: tV,
            blockClass: pV,
            blockSelector: fV,
            needsMask: dV,
            maskTextClass: IV,
            maskTextSelector: SV,
            skipChild: !1,
            inlineStylesheet: ZV,
            maskInputOptions: cV,
            maskTextFn: bV,
            maskInputFn: kV,
            slimDOMOptions: LV,
            dataURLOptions: TV,
            inlineImages: wV,
            recordCanvas: nV,
            preserveWhiteSpace: iV,
            onSerialize: eV,
            onIframeLoad: lV,
            iframeLoadTimeout: EV,
            onStylesheetLoad: OV,
            stylesheetLoadTimeout: FV,
            keepIframeSrcFn: KV
          });
          XV && OV(VV, XV)
        }
      }), FV), vV
    }
    const jX = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      ZX = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(VV) {
            VV.params.match(jX) && (VV.params = VV.params.replace(jX, "$1-$2"))
          }
        })
      },
      cX = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const VV = [];
          return {
            Rule: function(XV) {
              -1 === VV.indexOf(XV) && (VV.push(XV), XV.selectors.forEach((function(VV) {
                VV.includes(":hover") && (XV.selector += ",\n" + VV.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function bX(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }

    function kX(VV) {
      if (VV.__esModule) return VV;
      var XV = VV.default;
      if ("function" == typeof XV) {
        var PV = function VV() {
          return this instanceof VV ? Reflect.construct(XV, arguments, this.constructor) : XV.apply(this, arguments)
        };
        PV.prototype = XV.prototype
      } else PV = {};
      return Object.defineProperty(PV, "__esModule", {
        value: !0
      }), Object.keys(VV).forEach((function(XV) {
        var tV = Object.getOwnPropertyDescriptor(VV, XV);
        Object.defineProperty(PV, XV, tV.get ? tV : {
          enumerable: !0,
          get: function() {
            return VV[XV]
          }
        })
      })), PV
    }
    var LX, TX = {
      exports: {}
    };

    function wX() {
      if (LX) return TX.exports;
      LX = 1;
      var VV = String,
        XV = function() {
          return {
            isColorSupported: !1,
            reset: VV,
            bold: VV,
            dim: VV,
            italic: VV,
            underline: VV,
            inverse: VV,
            hidden: VV,
            strikethrough: VV,
            black: VV,
            red: VV,
            green: VV,
            yellow: VV,
            blue: VV,
            magenta: VV,
            cyan: VV,
            white: VV,
            gray: VV,
            bgBlack: VV,
            bgRed: VV,
            bgGreen: VV,
            bgYellow: VV,
            bgBlue: VV,
            bgMagenta: VV,
            bgCyan: VV,
            bgWhite: VV
          }
        };
      return TX.exports = XV(), TX.exports.createColors = XV, TX.exports
    }
    const nX = kX(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var eX, sX;

    function YX() {
      if (sX) return eX;
      sX = 1;
      let VV = wX(),
        XV = nX;
      class PV extends Error {
        constructor(VV, XV, tV, pV, fV, IV) {
          super(VV), this.name = "CssSyntaxError", this.reason = VV, fV && (this.file = fV), pV && (this.source = pV), IV && (this.plugin = IV), "undefined" !== typeof XV && "undefined" !== typeof tV && ("number" === typeof XV ? (this.line = XV, this.column = tV) : (this.line = XV.line, this.column = XV.column, this.endLine = tV.line, this.endColumn = tV.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, PV)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(PV) {
          if (!this.source) return "";
          let tV = this.source;
          null == PV && (PV = VV.isColorSupported), XV && PV && (tV = XV(tV));
          let pV, fV, IV = tV.split(/\r?\n/),
            SV = Math.max(this.line - 3, 0),
            gV = Math.min(this.line + 2, IV.length),
            jV = String(gV).length;
          if (PV) {
            let {
              bold: XV,
              gray: PV,
              red: tV
            } = VV.createColors(!0);
            pV = VV => XV(tV(VV)), fV = VV => PV(VV)
          } else pV = fV = VV => VV;
          return IV.slice(SV, gV).map(((VV, XV) => {
            let PV = SV + 1 + XV,
              tV = " " + (" " + PV).slice(-jV) + " | ";
            if (PV === this.line) {
              let XV = fV(tV.replace(/\d/g, " ")) + VV.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return pV(">") + fV(tV) + VV + "\n " + XV + pV("^")
            }
            return " " + fV(tV) + VV
          })).join("\n")
        }
        toString() {
          let VV = this.showSourceCode();
          return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
        }
      }
      return eX = PV, PV.default = PV, eX
    }
    var UX, CX, lX, EX, OX, FX, KX, rX, WX, dX, aX, iX, zX, uX, vX, DX, BX, QX, oX, hX, qX, GX, JX, NX, RX, MX, AX, yX, xX, HX, mX, VP, XP, PP, tP, pP, fP, IP, SP, gP, jP, ZP, cP, bP, kP, LP, TP, wP, nP, eP, sP, YP, UP, CP = {};

    function lP() {
      return UX || (UX = 1, CP.isClean = Symbol("isClean"), CP.my = Symbol("my")), CP
    }

    function EP() {
      if (lX) return CX;
      lX = 1;
      const VV = {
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
      class XV {
        constructor(VV) {
          this.builder = VV
        }
        atrule(VV, XV) {
          let PV = "@" + VV.name,
            tV = VV.params ? this.rawValue(VV, "params") : "";
          if ("undefined" !== typeof VV.raws.afterName ? PV += VV.raws.afterName : tV && (PV += " "), VV.nodes) this.block(VV, PV + tV);
          else {
            let pV = (VV.raws.between || "") + (XV ? ";" : "");
            this.builder(PV + tV + pV, VV)
          }
        }
        beforeAfter(VV, XV) {
          let PV;
          PV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === XV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
          let tV = VV.parent,
            pV = 0;
          for (; tV && "root" !== tV.type;) pV += 1, tV = tV.parent;
          if (PV.includes("\n")) {
            let XV = this.raw(VV, null, "indent");
            if (XV.length)
              for (let VV = 0; VV < pV; VV++) PV += XV
          }
          return PV
        }
        block(VV, XV) {
          let PV, tV = this.raw(VV, "between", "beforeOpen");
          this.builder(XV + tV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), PV = this.raw(VV, "after")) : PV = this.raw(VV, "after", "emptyBody"), PV && this.builder(PV), this.builder("}", VV, "end")
        }
        body(VV) {
          let XV = VV.nodes.length - 1;
          for (; XV > 0 && "comment" === VV.nodes[XV].type;) XV -= 1;
          let PV = this.raw(VV, "semicolon");
          for (let tV = 0; tV < VV.nodes.length; tV++) {
            let pV = VV.nodes[tV],
              fV = this.raw(pV, "before");
            fV && this.builder(fV), this.stringify(pV, XV !== tV || PV)
          }
        }
        comment(VV) {
          let XV = this.raw(VV, "left", "commentLeft"),
            PV = this.raw(VV, "right", "commentRight");
          this.builder("/*" + XV + VV.text + PV + "*/", VV)
        }
        decl(VV, XV) {
          let PV = this.raw(VV, "between", "colon"),
            tV = VV.prop + PV + this.rawValue(VV, "value");
          VV.important && (tV += VV.raws.important || " !important"), XV && (tV += ";"), this.builder(tV, VV)
        }
        document(VV) {
          this.body(VV)
        }
        raw(XV, PV, tV) {
          let pV;
          if (tV || (tV = PV), PV && (pV = XV.raws[PV], "undefined" !== typeof pV)) return pV;
          let fV = XV.parent;
          if ("before" === tV) {
            if (!fV || "root" === fV.type && fV.first === XV) return "";
            if (fV && "document" === fV.type) return ""
          }
          if (!fV) return VV[tV];
          let IV = XV.root();
          if (IV.rawCache || (IV.rawCache = {}), "undefined" !== typeof IV.rawCache[tV]) return IV.rawCache[tV];
          if ("before" === tV || "after" === tV) return this.beforeAfter(XV, tV);
          {
            let VV = "raw" + ((SV = tV)[0].toUpperCase() + SV.slice(1));
            this[VV] ? pV = this[VV](IV, XV) : IV.walk((VV => {
              if (pV = VV.raws[PV], "undefined" !== typeof pV) return !1
            }))
          }
          var SV;
          return "undefined" === typeof pV && (pV = VV[tV]), IV.rawCache[tV] = pV, pV
        }
        rawBeforeClose(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return XV = VV.raws.after, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
          })), XV && (XV = XV.replace(/\S/g, "")), XV
        }
        rawBeforeComment(VV, XV) {
          let PV;
          return VV.walkComments((VV => {
            if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeDecl") : PV && (PV = PV.replace(/\S/g, "")), PV
        }
        rawBeforeDecl(VV, XV) {
          let PV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeRule") : PV && (PV = PV.replace(/\S/g, "")), PV
        }
        rawBeforeOpen(VV) {
          let XV;
          return VV.walk((VV => {
            if ("decl" !== VV.type && (XV = VV.raws.between, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawBeforeRule(VV) {
          let XV;
          return VV.walk((PV => {
            if (PV.nodes && (PV.parent !== VV || VV.first !== PV) && "undefined" !== typeof PV.raws.before) return XV = PV.raws.before, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
          })), XV && (XV = XV.replace(/\S/g, "")), XV
        }
        rawColon(VV) {
          let XV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.between) return XV = VV.raws.between.replace(/[^\s:]/g, ""), !1
          })), XV
        }
        rawEmptyBody(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && 0 === VV.nodes.length && (XV = VV.raws.after, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawIndent(VV) {
          if (VV.raws.indent) return VV.raws.indent;
          let XV;
          return VV.walk((PV => {
            let tV = PV.parent;
            if (tV && tV !== VV && tV.parent && tV.parent === VV && "undefined" !== typeof PV.raws.before) {
              let VV = PV.raws.before.split("\n");
              return XV = VV[VV.length - 1], XV = XV.replace(/\S/g, ""), !1
            }
          })), XV
        }
        rawSemicolon(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (XV = VV.raws.semicolon, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawValue(VV, XV) {
          let PV = VV[XV],
            tV = VV.raws[XV];
          return tV && tV.value === PV ? tV.raw : PV
        }
        root(VV) {
          this.body(VV), VV.raws.after && this.builder(VV.raws.after)
        }
        rule(VV) {
          this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
        }
        stringify(VV, XV) {
          if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
          this[VV.type](VV, XV)
        }
      }
      return CX = XV, XV.default = XV, CX
    }

    function OP() {
      if (OX) return EX;
      OX = 1;
      let VV = EP();

      function XV(XV, PV) {
        new VV(PV).stringify(XV)
      }
      return EX = XV, XV.default = XV, EX
    }

    function FP() {
      if (KX) return FX;
      KX = 1;
      let {
        isClean: VV,
        my: XV
      } = lP(), PV = YX(), tV = EP(), pV = OP();

      function fV(VV, XV) {
        let PV = new VV.constructor;
        for (let tV in VV) {
          if (!Object.prototype.hasOwnProperty.call(VV, tV)) continue;
          if ("proxyCache" === tV) continue;
          let pV = VV[tV],
            IV = typeof pV;
          "parent" === tV && "object" === IV ? XV && (PV[tV] = XV) : "source" === tV ? PV[tV] = pV : Array.isArray(pV) ? PV[tV] = pV.map((VV => fV(VV, PV))) : ("object" === IV && null !== pV && (pV = fV(pV)), PV[tV] = pV)
        }
        return PV
      }
      class IV {
        constructor() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[VV] = !1, this[XV] = !0;
          for (let VV in PV)
            if ("nodes" === VV) {
              this.nodes = [];
              for (let XV of PV[VV]) "function" === typeof XV.clone ? this.append(XV.clone()) : this.append(XV)
            } else this[VV] = PV[VV]
        }
        addToError(VV) {
          if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
            let XV = this.source;
            VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${XV.input.from}:${XV.start.line}:${XV.start.column}$&`)
          }
          return VV
        }
        after(VV) {
          return this.parent.insertAfter(this, VV), this
        }
        assign() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let XV in VV) this[XV] = VV[XV];
          return this
        }
        before(VV) {
          return this.parent.insertBefore(this, VV), this
        }
        cleanRaws(VV) {
          delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
        }
        clone() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = fV(this);
          for (let PV in VV) XV[PV] = VV[PV];
          return XV
        }
        cloneAfter() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = this.clone(VV);
          return this.parent.insertAfter(this, XV), XV
        }
        cloneBefore() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = this.clone(VV);
          return this.parent.insertBefore(this, XV), XV
        }
        error(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: PV,
              start: tV
            } = this.rangeBy(XV);
            return this.source.input.error(VV, {
              column: tV.column,
              line: tV.line
            }, {
              column: PV.column,
              line: PV.line
            }, XV)
          }
          return new PV(VV)
        }
        getProxyProcessor() {
          return {
            get: (VV, XV) => "proxyOf" === XV ? VV : "root" === XV ? () => VV.root().toProxy() : VV[XV],
            set: (VV, XV, PV) => (VV[XV] === PV || (VV[XV] = PV, "prop" !== XV && "value" !== XV && "name" !== XV && "params" !== XV && "important" !== XV && "text" !== XV || VV.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[VV]) {
            this[VV] = !1;
            let XV = this;
            for (; XV = XV.parent;) XV[VV] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV + 1]
        }
        positionBy(VV, XV) {
          let PV = this.source.start;
          if (VV.index) PV = this.positionInside(VV.index, XV);
          else if (VV.word) {
            let tV = (XV = this.toString()).indexOf(VV.word); - 1 !== tV && (PV = this.positionInside(tV, XV))
          }
          return PV
        }
        positionInside(VV, XV) {
          let PV = XV || this.toString(),
            tV = this.source.start.column,
            pV = this.source.start.line;
          for (let fV = 0; fV < VV; fV++) "\n" === PV[fV] ? (tV = 1, pV += 1) : tV += 1;
          return {
            column: tV,
            line: pV
          }
        }
        prev() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV - 1]
        }
        rangeBy(VV) {
          let XV = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            PV = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: XV.column + 1,
              line: XV.line
            };
          if (VV.word) {
            let tV = this.toString(),
              pV = tV.indexOf(VV.word); - 1 !== pV && (XV = this.positionInside(pV, tV), PV = this.positionInside(pV + VV.word.length, tV))
          } else VV.start ? XV = {
            column: VV.start.column,
            line: VV.start.line
          } : VV.index && (XV = this.positionInside(VV.index)), VV.end ? PV = {
            column: VV.end.column,
            line: VV.end.line
          } : "number" === typeof VV.endIndex ? PV = this.positionInside(VV.endIndex) : VV.index && (PV = this.positionInside(VV.index + 1));
          return (PV.line < XV.line || PV.line === XV.line && PV.column <= XV.column) && (PV = {
            column: XV.column + 1,
            line: XV.line
          }), {
            end: PV,
            start: XV
          }
        }
        raw(VV, XV) {
          return (new tV).raw(this, VV, XV)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tV = this,
              pV = !1;
            for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
            for (let VV of XV) VV === this ? pV = !0 : pV ? (this.parent.insertAfter(tV, VV), tV = VV) : this.parent.insertBefore(tV, VV);
            pV || this.remove()
          }
          return this
        }
        root() {
          let VV = this;
          for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
          return VV
        }
        toJSON(VV, XV) {
          let PV = {},
            tV = null == XV;
          XV = XV || new Map;
          let pV = 0;
          for (let fV in this) {
            if (!Object.prototype.hasOwnProperty.call(this, fV)) continue;
            if ("parent" === fV || "proxyCache" === fV) continue;
            let VV = this[fV];
            if (Array.isArray(VV)) PV[fV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, XV) : VV));
            else if ("object" === typeof VV && VV.toJSON) PV[fV] = VV.toJSON(null, XV);
            else if ("source" === fV) {
              let tV = XV.get(VV.input);
              null == tV && (tV = pV, XV.set(VV.input, pV), pV++), PV[fV] = {
                end: VV.end,
                inputId: tV,
                start: VV.start
              }
            } else PV[fV] = VV
          }
          return tV && (PV.inputs = [...XV.keys()].map((VV => VV.toJSON()))), PV
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV;
          VV.stringify && (VV = VV.stringify);
          let XV = "";
          return VV(this, (VV => {
            XV += VV
          })), XV
        }
        warn(VV, XV, PV) {
          let tV = {
            node: this
          };
          for (let pV in PV) tV[pV] = PV[pV];
          return VV.warn(XV, tV)
        }
        get proxyOf() {
          return this
        }
      }
      return FX = IV, IV.default = IV, FX
    }

    function KP() {
      if (WX) return rX;
      WX = 1;
      let VV = FP();
      class XV extends VV {
        constructor(VV) {
          VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
            ...VV,
            value: String(VV.value)
          }), super(VV), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return rX = XV, XV.default = XV, rX
    }

    function rP() {
      if (aX) return dX;
      aX = 1;
      return dX = {
        nanoid: function() {
          let VV = "",
            XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; XV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return VV
        },
        customAlphabet: function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let PV = "",
              tV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XV;
            for (; tV--;) PV += VV[Math.random() * VV.length | 0];
            return PV
          }
        }
      }, dX
    }

    function WP() {
      if (zX) return iX;
      zX = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = nX, {
        existsSync: PV,
        readFileSync: tV
      } = nX, {
        dirname: pV,
        join: fV
      } = nX;
      class IV {
        constructor(VV, XV) {
          if (!1 === XV.map) return;
          this.loadAnnotation(VV), this.inline = this.startWith(this.annotation, "data:");
          let PV = XV.map ? XV.map.prev : void 0,
            tV = this.loadMap(XV.from, PV);
          !this.mapFile && XV.from && (this.mapFile = XV.from), this.mapFile && (this.root = pV(this.mapFile)), tV && (this.text = tV)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new VV(this.text)), this.consumerCache
        }
        decodeInline(VV) {
          if (/^data:application\/json;charset=utf-?8,/.test(VV) || /^data:application\/json,/.test(VV)) return decodeURIComponent(VV.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(VV) || /^data:application\/json;base64,/.test(VV)) return XV = VV.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(XV, "base64").toString() : window.atob(XV);
          var XV;
          let PV = VV.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + PV)
        }
        getAnnotationURL(VV) {
          return VV.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(VV) {
          return "object" === typeof VV && ("string" === typeof VV.mappings || "string" === typeof VV._mappings || Array.isArray(VV.sections))
        }
        loadAnnotation(VV) {
          let XV = VV.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!XV) return;
          let PV = VV.lastIndexOf(XV.pop()),
            tV = VV.indexOf("*/", PV);
          PV > -1 && tV > -1 && (this.annotation = this.getAnnotationURL(VV.substring(PV, tV)))
        }
        loadFile(VV) {
          if (this.root = pV(VV), PV(VV)) return this.mapFile = VV, tV(VV, "utf-8").toString().trim()
        }
        loadMap(PV, tV) {
          if (!1 === tV) return !1;
          if (tV) {
            if ("string" === typeof tV) return tV;
            if ("function" !== typeof tV) {
              if (tV instanceof VV) return XV.fromSourceMap(tV).toString();
              if (tV instanceof XV) return tV.toString();
              if (this.isMap(tV)) return JSON.stringify(tV);
              throw new Error("Unsupported previous source map format: " + tV.toString())
            } {
              let VV = tV(PV);
              if (VV) {
                let XV = this.loadFile(VV);
                if (!XV) throw new Error("Unable to load previous source map: " + VV.toString());
                return XV
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let VV = this.annotation;
              return PV && (VV = fV(pV(PV), VV)), this.loadFile(VV)
            }
          }
        }
        startWith(VV, XV) {
          return !!VV && VV.substr(0, XV.length) === XV
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return iX = IV, IV.default = IV, iX
    }

    function dP() {
      if (vX) return uX;
      vX = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = nX, {
        fileURLToPath: PV,
        pathToFileURL: tV
      } = nX, {
        isAbsolute: pV,
        resolve: fV
      } = nX, {
        nanoid: IV
      } = rP(), SV = nX, gV = YX(), jV = WP(), ZV = Symbol("fromOffsetCache"), cV = Boolean(VV && XV), bV = Boolean(fV && pV);
      class kV {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
          if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, XV.from && (!bV || /^\w+:\/\//.test(XV.from) || pV(XV.from) ? this.file = XV.from : this.file = fV(XV.from)), bV && cV) {
            let VV = new jV(this.css, XV);
            if (VV.text) {
              this.map = VV;
              let XV = VV.consumer().file;
              !this.file && XV && (this.file = this.mapResolve(XV))
            }
          }
          this.file || (this.id = "<input css " + IV(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(VV, XV, PV) {
          let pV, fV, IV, SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (XV && "object" === typeof XV) {
            let VV = XV,
              tV = PV;
            if ("number" === typeof VV.offset) {
              let tV = this.fromOffset(VV.offset);
              XV = tV.line, PV = tV.col
            } else XV = VV.line, PV = VV.column;
            if ("number" === typeof tV.offset) {
              let VV = this.fromOffset(tV.offset);
              fV = VV.line, IV = VV.col
            } else fV = tV.line, IV = tV.column
          } else if (!PV) {
            let VV = this.fromOffset(XV);
            XV = VV.line, PV = VV.col
          }
          let jV = this.origin(XV, PV, fV, IV);
          return pV = jV ? new gV(VV, void 0 === jV.endLine ? jV.line : {
            column: jV.column,
            line: jV.line
          }, void 0 === jV.endLine ? jV.column : {
            column: jV.endColumn,
            line: jV.endLine
          }, jV.source, jV.file, SV.plugin) : new gV(VV, void 0 === fV ? XV : {
            column: PV,
            line: XV
          }, void 0 === fV ? PV : {
            column: IV,
            line: fV
          }, this.css, this.file, SV.plugin), pV.input = {
            column: PV,
            endColumn: IV,
            endLine: fV,
            line: XV,
            source: this.css
          }, this.file && (tV && (pV.input.url = tV(this.file).toString()), pV.input.file = this.file), pV
        }
        fromOffset(VV) {
          let XV, PV;
          if (this[ZV]) PV = this[ZV];
          else {
            let VV = this.css.split("\n");
            PV = new Array(VV.length);
            let XV = 0;
            for (let tV = 0, pV = VV.length; tV < pV; tV++) PV[tV] = XV, XV += VV[tV].length + 1;
            this[ZV] = PV
          }
          XV = PV[PV.length - 1];
          let tV = 0;
          if (VV >= XV) tV = PV.length - 1;
          else {
            let XV, pV = PV.length - 2;
            for (; tV < pV;)
              if (XV = tV + (pV - tV >> 1), VV < PV[XV]) pV = XV - 1;
              else {
                if (!(VV >= PV[XV + 1])) {
                  tV = XV;
                  break
                }
                tV = XV + 1
              }
          }
          return {
            col: VV - PV[tV] + 1,
            line: tV + 1
          }
        }
        mapResolve(VV) {
          return /^\w+:\/\//.test(VV) ? VV : fV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
        }
        origin(VV, XV, fV, IV) {
          if (!this.map) return !1;
          let SV, gV, jV = this.map.consumer(),
            ZV = jV.originalPositionFor({
              column: XV,
              line: VV
            });
          if (!ZV.source) return !1;
          "number" === typeof fV && (SV = jV.originalPositionFor({
            column: IV,
            line: fV
          })), gV = pV(ZV.source) ? tV(ZV.source) : new URL(ZV.source, this.map.consumer().sourceRoot || tV(this.map.mapFile));
          let cV = {
            column: ZV.column,
            endColumn: SV && SV.column,
            endLine: SV && SV.line,
            line: ZV.line,
            url: gV.toString()
          };
          if ("file:" === gV.protocol) {
            if (!PV) throw new Error("file: protocol is not available in this PostCSS build");
            cV.file = PV(gV)
          }
          let bV = jV.sourceContentFor(ZV.source);
          return bV && (cV.source = bV), cV
        }
        toJSON() {
          let VV = {};
          for (let XV of ["hasBOM", "css", "file", "id"]) null != this[XV] && (VV[XV] = this[XV]);
          return this.map && (VV.map = {
            ...this.map
          }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
        }
        get from() {
          return this.file || this.id
        }
      }
      return uX = kV, kV.default = kV, SV && SV.registerInput && SV.registerInput(kV), uX
    }

    function aP() {
      if (BX) return DX;
      BX = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = nX, {
        dirname: PV,
        relative: tV,
        resolve: pV,
        sep: fV
      } = nX, {
        pathToFileURL: IV
      } = nX, SV = dP(), gV = Boolean(VV && XV), jV = Boolean(PV && pV && tV && fV);
      return DX = class {
        constructor(VV, XV, PV, tV) {
          this.stringify = VV, this.mapOpts = PV.map || {}, this.root = XV, this.opts = PV, this.css = tV, this.originalCSS = tV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let VV;
          VV = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let XV = "\n";
          this.css.includes("\r\n") && (XV = "\r\n"), this.css += XV + "/*# sourceMappingURL=" + VV + " */"
        }
        applyPrevMaps() {
          for (let XV of this.previous()) {
            let tV, pV = this.toUrl(this.path(XV.file)),
              fV = XV.root || PV(XV.file);
            !1 === this.mapOpts.sourcesContent ? (tV = new VV(XV.text), tV.sourcesContent && (tV.sourcesContent = null)) : tV = XV.consumer(), this.map.applySourceMap(tV, pV, this.toUrl(this.path(fV)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let VV;
              for (let XV = this.root.nodes.length - 1; XV >= 0; XV--) VV = this.root.nodes[XV], "comment" === VV.type && 0 === VV.text.indexOf("# sourceMappingURL=") && this.root.removeChild(XV)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), jV && gV && this.isMap()) return this.generateMap();
          {
            let VV = "";
            return this.stringify(this.root, (XV => {
              VV += XV
            })), [VV]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let VV = this.previous()[0].consumer();
            VV.file = this.outputFile(), this.map = XV.fromSourceMap(VV, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new XV({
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
          this.css = "", this.map = new XV({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let VV, PV, tV = 1,
            pV = 1,
            fV = "<no source>",
            IV = {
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
          this.stringify(this.root, ((XV, SV, gV) => {
            if (this.css += XV, SV && "end" !== gV && (IV.generated.line = tV, IV.generated.column = pV - 1, SV.source && SV.source.start ? (IV.source = this.sourcePath(SV), IV.original.line = SV.source.start.line, IV.original.column = SV.source.start.column - 1, this.map.addMapping(IV)) : (IV.source = fV, IV.original.line = 1, IV.original.column = 0, this.map.addMapping(IV))), VV = XV.match(/\n/g), VV ? (tV += VV.length, PV = XV.lastIndexOf("\n"), pV = XV.length - PV) : pV += XV.length, SV && "start" !== gV) {
              let VV = SV.parent || {
                raws: {}
              };
              ("decl" === SV.type || "atrule" === SV.type && !SV.nodes) && SV === VV.last && !VV.raws.semicolon || (SV.source && SV.source.end ? (IV.source = this.sourcePath(SV), IV.original.line = SV.source.end.line, IV.original.column = SV.source.end.column - 1, IV.generated.line = tV, IV.generated.column = pV - 2, this.map.addMapping(IV)) : (IV.source = fV, IV.original.line = 1, IV.original.column = 0, IV.generated.line = tV, IV.generated.column = pV - 1, this.map.addMapping(IV)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((VV => VV.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let VV = this.mapOpts.annotation;
          return ("undefined" === typeof VV || !0 === VV) && (!this.previous().length || this.previous().some((VV => VV.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((VV => VV.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(VV) {
          if (this.mapOpts.absolute) return VV;
          if (60 === VV.charCodeAt(0)) return VV;
          if (/^\w+:\/\//.test(VV)) return VV;
          let XV = this.memoizedPaths.get(VV);
          if (XV) return XV;
          let fV = this.opts.to ? PV(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (fV = PV(pV(fV, this.mapOpts.annotation)));
          let IV = tV(fV, VV);
          return this.memoizedPaths.set(VV, IV), IV
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((VV => {
              if (VV.source && VV.source.input.map) {
                let XV = VV.source.input.map;
                this.previousMaps.includes(XV) || this.previousMaps.push(XV)
              }
            }));
            else {
              let VV = new SV(this.originalCSS, this.opts);
              VV.map && this.previousMaps.push(VV.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let VV = {};
          if (this.root) this.root.walk((XV => {
            if (XV.source) {
              let PV = XV.source.input.from;
              if (PV && !VV[PV]) {
                VV[PV] = !0;
                let tV = this.usesFileUrls ? this.toFileUrl(PV) : this.toUrl(this.path(PV));
                this.map.setSourceContent(tV, XV.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let VV = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(VV, this.css)
          }
        }
        sourcePath(VV) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(VV.source.input.from) : this.toUrl(this.path(VV.source.input.from))
        }
        toBase64(VV) {
          return Buffer ? Buffer.from(VV).toString("base64") : window.btoa(unescape(encodeURIComponent(VV)))
        }
        toFileUrl(VV) {
          let XV = this.memoizedFileURLs.get(VV);
          if (XV) return XV;
          if (IV) {
            let XV = IV(VV).toString();
            return this.memoizedFileURLs.set(VV, XV), XV
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(VV) {
          let XV = this.memoizedURLs.get(VV);
          if (XV) return XV;
          "\\" === fV && (VV = VV.replace(/\\/g, "/"));
          let PV = encodeURI(VV).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(VV, PV), PV
        }
      }
    }

    function iP() {
      if (oX) return QX;
      oX = 1;
      let VV = FP();
      class XV extends VV {
        constructor(VV) {
          super(VV), this.type = "comment"
        }
      }
      return QX = XV, XV.default = XV, QX
    }

    function zP() {
      if (qX) return hX;
      qX = 1;
      let VV, XV, PV, tV, {
          isClean: pV,
          my: fV
        } = lP(),
        IV = KP(),
        SV = iP(),
        gV = FP();

      function jV(VV) {
        return VV.map((VV => (VV.nodes && (VV.nodes = jV(VV.nodes)), delete VV.source, VV)))
      }

      function ZV(VV) {
        if (VV[pV] = !1, VV.proxyOf.nodes)
          for (let XV of VV.proxyOf.nodes) ZV(XV)
      }
      class cV extends gV {
        append() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          for (let tV of XV) {
            let VV = this.normalize(tV, this.last);
            for (let XV of VV) this.proxyOf.nodes.push(XV)
          }
          return this.markDirty(), this
        }
        cleanRaws(VV) {
          if (super.cleanRaws(VV), this.nodes)
            for (let XV of this.nodes) XV.cleanRaws(VV)
        }
        each(VV) {
          if (!this.proxyOf.nodes) return;
          let XV, PV, tV = this.getIterator();
          for (; this.indexes[tV] < this.proxyOf.nodes.length && (XV = this.indexes[tV], PV = VV(this.proxyOf.nodes[XV], XV), !1 !== PV);) this.indexes[tV] += 1;
          return delete this.indexes[tV], PV
        }
        every(VV) {
          return this.nodes.every(VV)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let VV = this.lastEach;
          return this.indexes[VV] = 0, VV
        }
        getProxyProcessor() {
          return {
            get: (VV, XV) => "proxyOf" === XV ? VV : VV[XV] ? "each" === XV || "string" === typeof XV && XV.startsWith("walk") ? function() {
              for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
              return VV[XV](...tV.map((VV => "function" === typeof VV ? (XV, PV) => VV(XV.toProxy(), PV) : VV)))
            } : "every" === XV || "some" === XV ? PV => VV[XV]((function(VV) {
              for (var XV = arguments.length, tV = new Array(XV > 1 ? XV - 1 : 0), pV = 1; pV < XV; pV++) tV[pV - 1] = arguments[pV];
              return PV(VV.toProxy(), ...tV)
            })) : "root" === XV ? () => VV.root().toProxy() : "nodes" === XV ? VV.nodes.map((VV => VV.toProxy())) : "first" === XV || "last" === XV ? VV[XV].toProxy() : VV[XV] : VV[XV],
            set: (VV, XV, PV) => (VV[XV] === PV || (VV[XV] = PV, "name" !== XV && "params" !== XV && "selector" !== XV || VV.markDirty()), !0)
          }
        }
        index(VV) {
          return "number" === typeof VV ? VV : (VV.proxyOf && (VV = VV.proxyOf), this.proxyOf.nodes.indexOf(VV))
        }
        insertAfter(VV, XV) {
          let PV, tV = this.index(VV),
            pV = this.normalize(XV, this.proxyOf.nodes[tV]).reverse();
          tV = this.index(VV);
          for (let fV of pV) this.proxyOf.nodes.splice(tV + 1, 0, fV);
          for (let fV in this.indexes) PV = this.indexes[fV], tV < PV && (this.indexes[fV] = PV + pV.length);
          return this.markDirty(), this
        }
        insertBefore(VV, XV) {
          let PV, tV = this.index(VV),
            pV = 0 === tV && "prepend",
            fV = this.normalize(XV, this.proxyOf.nodes[tV], pV).reverse();
          tV = this.index(VV);
          for (let IV of fV) this.proxyOf.nodes.splice(tV, 0, IV);
          for (let IV in this.indexes) PV = this.indexes[IV], tV <= PV && (this.indexes[IV] = PV + fV.length);
          return this.markDirty(), this
        }
        normalize(tV, gV) {
          if ("string" === typeof tV) tV = jV(VV(tV).nodes);
          else if ("undefined" === typeof tV) tV = [];
          else if (Array.isArray(tV)) {
            tV = tV.slice(0);
            for (let VV of tV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if ("root" === tV.type && "document" !== this.type) {
            tV = tV.nodes.slice(0);
            for (let VV of tV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if (tV.type) tV = [tV];
          else if (tV.prop) {
            if ("undefined" === typeof tV.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tV.value && (tV.value = String(tV.value)), tV = [new IV(tV)]
          } else if (tV.selector) tV = [new XV(tV)];
          else if (tV.name) tV = [new PV(tV)];
          else {
            if (!tV.text) throw new Error("Unknown node type in node creation");
            tV = [new SV(tV)]
          }
          return tV.map((VV => (VV[fV] || cV.rebuild(VV), (VV = VV.proxyOf).parent && VV.parent.removeChild(VV), VV[pV] && ZV(VV), "undefined" === typeof VV.raws.before && gV && "undefined" !== typeof gV.raws.before && (VV.raws.before = gV.raws.before.replace(/\S/g, "")), VV.parent = this.proxyOf, VV)))
        }
        prepend() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          XV = XV.reverse();
          for (let tV of XV) {
            let VV = this.normalize(tV, this.first, "prepend").reverse();
            for (let XV of VV) this.proxyOf.nodes.unshift(XV);
            for (let XV in this.indexes) this.indexes[XV] = this.indexes[XV] + VV.length
          }
          return this.markDirty(), this
        }
        push(VV) {
          return VV.parent = this, this.proxyOf.nodes.push(VV), this
        }
        removeAll() {
          for (let VV of this.proxyOf.nodes) VV.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(VV) {
          let XV;
          VV = this.index(VV), this.proxyOf.nodes[VV].parent = void 0, this.proxyOf.nodes.splice(VV, 1);
          for (let PV in this.indexes) XV = this.indexes[PV], XV >= VV && (this.indexes[PV] = XV - 1);
          return this.markDirty(), this
        }
        replaceValues(VV, XV, PV) {
          return PV || (PV = XV, XV = {}), this.walkDecls((tV => {
            XV.props && !XV.props.includes(tV.prop) || XV.fast && !tV.value.includes(XV.fast) || (tV.value = tV.value.replace(VV, PV))
          })), this.markDirty(), this
        }
        some(VV) {
          return this.nodes.some(VV)
        }
        walk(VV) {
          return this.each(((XV, PV) => {
            let tV;
            try {
              tV = VV(XV, PV)
            } catch (pV) {
              throw XV.addToError(pV)
            }
            return !1 !== tV && XV.walk && (tV = XV.walk(VV)), tV
          }))
        }
        walkAtRules(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("atrule" === PV.type && VV.test(PV.name)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("atrule" === PV.type && PV.name === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("atrule" === VV.type) return XV(VV, PV)
          })))
        }
        walkComments(VV) {
          return this.walk(((XV, PV) => {
            if ("comment" === XV.type) return VV(XV, PV)
          }))
        }
        walkDecls(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("decl" === PV.type && VV.test(PV.prop)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("decl" === PV.type && PV.prop === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("decl" === VV.type) return XV(VV, PV)
          })))
        }
        walkRules(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("rule" === PV.type && VV.test(PV.selector)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("rule" === PV.type && PV.selector === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("rule" === VV.type) return XV(VV, PV)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return cV.registerParse = XV => {
        VV = XV
      }, cV.registerRule = VV => {
        XV = VV
      }, cV.registerAtRule = VV => {
        PV = VV
      }, cV.registerRoot = VV => {
        tV = VV
      }, hX = cV, cV.default = cV, cV.rebuild = VV => {
        "atrule" === VV.type ? Object.setPrototypeOf(VV, PV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, XV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, IV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, SV.prototype) : "root" === VV.type && Object.setPrototypeOf(VV, tV.prototype), VV[fV] = !0, VV.nodes && VV.nodes.forEach((VV => {
          cV.rebuild(VV)
        }))
      }, hX
    }

    function uP() {
      if (JX) return GX;
      JX = 1;
      let VV, XV, PV = zP();
      class tV extends PV {
        constructor(VV) {
          super({
            type: "document",
            ...VV
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new XV, this, PV).stringify()
        }
      }
      return tV.registerLazyResult = XV => {
        VV = XV
      }, tV.registerProcessor = VV => {
        XV = VV
      }, GX = tV, tV.default = tV, GX
    }

    function vP() {
      if (RX) return NX;
      RX = 1;
      let VV = {};
      return NX = function(XV) {
        VV[XV] || (VV[XV] = !0, "undefined" !== typeof console && console.warn && console.warn(XV))
      }
    }

    function DP() {
      if (AX) return MX;
      AX = 1;
      class VV {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = VV, XV.node && XV.node.source) {
            let VV = XV.node.rangeBy(XV);
            this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
          }
          for (let PV in XV) this[PV] = XV[PV]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return MX = VV, VV.default = VV, MX
    }

    function BP() {
      if (xX) return yX;
      xX = 1;
      let VV = DP();
      class XV {
        constructor(VV, XV, PV) {
          this.processor = VV, this.messages = [], this.root = XV, this.opts = PV, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          PV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (PV.plugin = this.lastPlugin.postcssPlugin);
          let tV = new VV(XV, PV);
          return this.messages.push(tV), tV
        }
        warnings() {
          return this.messages.filter((VV => "warning" === VV.type))
        }
        get content() {
          return this.css
        }
      }
      return yX = XV, XV.default = XV, yX
    }

    function QP() {
      if (XP) return VP;
      XP = 1;
      let VV = zP();
      class XV extends VV {
        constructor(VV) {
          super(VV), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return VP = XV, XV.default = XV, VV.registerAtRule(XV), VP
    }

    function oP() {
      if (tP) return PP;
      tP = 1;
      let VV, XV, PV = zP();
      class tV extends PV {
        constructor(VV) {
          super(VV), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(VV, XV, PV) {
          let tV = super.normalize(VV);
          if (XV)
            if ("prepend" === PV) this.nodes.length > 1 ? XV.raws.before = this.nodes[1].raws.before : delete XV.raws.before;
            else if (this.first !== XV)
            for (let pV of tV) pV.raws.before = XV.raws.before;
          return tV
        }
        removeChild(VV, XV) {
          let PV = this.index(VV);
          return !XV && 0 === PV && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[PV].raws.before), super.removeChild(VV)
        }
        toResult() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new XV, this, PV).stringify()
        }
      }
      return tV.registerLazyResult = XV => {
        VV = XV
      }, tV.registerProcessor = VV => {
        XV = VV
      }, PP = tV, tV.default = tV, PV.registerRoot(tV), PP
    }

    function hP() {
      if (fP) return pP;
      fP = 1;
      let VV = {
        comma: XV => VV.split(XV, [","], !0),
        space: XV => VV.split(XV, [" ", "\n", "\t"]),
        split(VV, XV, PV) {
          let tV = [],
            pV = "",
            fV = !1,
            IV = 0,
            SV = !1,
            gV = "",
            jV = !1;
          for (let ZV of VV) jV ? jV = !1 : "\\" === ZV ? jV = !0 : SV ? ZV === gV && (SV = !1) : '"' === ZV || "'" === ZV ? (SV = !0, gV = ZV) : "(" === ZV ? IV += 1 : ")" === ZV ? IV > 0 && (IV -= 1) : 0 === IV && XV.includes(ZV) && (fV = !0), fV ? ("" !== pV && tV.push(pV.trim()), pV = "", fV = !1) : pV += ZV;
          return (PV || "" !== pV) && tV.push(pV.trim()), tV
        }
      };
      return pP = VV, VV.default = VV, pP
    }

    function qP() {
      if (SP) return IP;
      SP = 1;
      let VV = zP(),
        XV = hP();
      class PV extends VV {
        constructor(VV) {
          super(VV), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return XV.comma(this.selector)
        }
        set selectors(VV) {
          let XV = this.selector ? this.selector.match(/,\s*/) : null,
            PV = XV ? XV[0] : "," + this.raw("between", "beforeOpen");
          this.selector = VV.join(PV)
        }
      }
      return IP = PV, PV.default = PV, VV.registerRule(PV), IP
    }

    function GP() {
      if (jP) return gP;
      jP = 1;
      let VV = KP(),
        XV = function() {
          if (mX) return HX;
          mX = 1;
          const VV = "'".charCodeAt(0),
            XV = '"'.charCodeAt(0),
            PV = "\\".charCodeAt(0),
            tV = "/".charCodeAt(0),
            pV = "\n".charCodeAt(0),
            fV = " ".charCodeAt(0),
            IV = "\f".charCodeAt(0),
            SV = "\t".charCodeAt(0),
            gV = "\r".charCodeAt(0),
            jV = "[".charCodeAt(0),
            ZV = "]".charCodeAt(0),
            cV = "(".charCodeAt(0),
            bV = ")".charCodeAt(0),
            kV = "{".charCodeAt(0),
            LV = "}".charCodeAt(0),
            TV = ";".charCodeAt(0),
            wV = "*".charCodeAt(0),
            nV = ":".charCodeAt(0),
            eV = "@".charCodeAt(0),
            sV = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YV = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            UV = /.[\r\n"'(/\\]/,
            CV = /[\da-f]/i;
          return HX = function(lV) {
            let EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              vV = lV.css.valueOf(),
              DV = uV.ignoreErrors,
              BV = vV.length,
              QV = 0,
              oV = [],
              hV = [];

            function qV(VV) {
              throw lV.error("Unclosed " + VV, QV)
            }
            return {
              back: function(VV) {
                hV.push(VV)
              },
              endOfFile: function() {
                return 0 === hV.length && QV >= BV
              },
              nextToken: function(lV) {
                if (hV.length) return hV.pop();
                if (QV >= BV) return;
                let uV = !!lV && lV.ignoreUnclosed;
                switch (EV = vV.charCodeAt(QV), EV) {
                  case pV:
                  case fV:
                  case SV:
                  case gV:
                  case IV:
                    OV = QV;
                    do {
                      OV += 1, EV = vV.charCodeAt(OV)
                    } while (EV === fV || EV === pV || EV === SV || EV === gV || EV === IV);
                    zV = ["space", vV.slice(QV, OV)], QV = OV - 1;
                    break;
                  case jV:
                  case ZV:
                  case kV:
                  case LV:
                  case nV:
                  case TV:
                  case bV: {
                    let VV = String.fromCharCode(EV);
                    zV = [VV, VV, QV];
                    break
                  }
                  case cV:
                    if (aV = oV.length ? oV.pop()[1] : "", iV = vV.charCodeAt(QV + 1), "url" === aV && iV !== VV && iV !== XV && iV !== fV && iV !== pV && iV !== SV && iV !== IV && iV !== gV) {
                      OV = QV;
                      do {
                        if (WV = !1, OV = vV.indexOf(")", OV + 1), -1 === OV) {
                          if (DV || uV) {
                            OV = QV;
                            break
                          }
                          qV("bracket")
                        }
                        for (dV = OV; vV.charCodeAt(dV - 1) === PV;) dV -= 1, WV = !WV
                      } while (WV);
                      zV = ["brackets", vV.slice(QV, OV + 1), QV, OV], QV = OV
                    } else OV = vV.indexOf(")", QV + 1), KV = vV.slice(QV, OV + 1), -1 === OV || UV.test(KV) ? zV = ["(", "(", QV] : (zV = ["brackets", KV, QV, OV], QV = OV);
                    break;
                  case VV:
                  case XV:
                    FV = EV === VV ? "'" : '"', OV = QV;
                    do {
                      if (WV = !1, OV = vV.indexOf(FV, OV + 1), -1 === OV) {
                        if (DV || uV) {
                          OV = QV + 1;
                          break
                        }
                        qV("string")
                      }
                      for (dV = OV; vV.charCodeAt(dV - 1) === PV;) dV -= 1, WV = !WV
                    } while (WV);
                    zV = ["string", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  case eV:
                    sV.lastIndex = QV + 1, sV.test(vV), OV = 0 === sV.lastIndex ? vV.length - 1 : sV.lastIndex - 2, zV = ["at-word", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  case PV:
                    for (OV = QV, rV = !0; vV.charCodeAt(OV + 1) === PV;) OV += 1, rV = !rV;
                    if (EV = vV.charCodeAt(OV + 1), rV && EV !== tV && EV !== fV && EV !== pV && EV !== SV && EV !== gV && EV !== IV && (OV += 1, CV.test(vV.charAt(OV)))) {
                      for (; CV.test(vV.charAt(OV + 1));) OV += 1;
                      vV.charCodeAt(OV + 1) === fV && (OV += 1)
                    }
                    zV = ["word", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  default:
                    EV === tV && vV.charCodeAt(QV + 1) === wV ? (OV = vV.indexOf("*/", QV + 2) + 1, 0 === OV && (DV || uV ? OV = vV.length : qV("comment")), zV = ["comment", vV.slice(QV, OV + 1), QV, OV], QV = OV) : (YV.lastIndex = QV + 1, YV.test(vV), OV = 0 === YV.lastIndex ? vV.length - 1 : YV.lastIndex - 2, zV = ["word", vV.slice(QV, OV + 1), QV, OV], oV.push(zV), QV = OV)
                }
                return QV++, zV
              },
              position: function() {
                return QV
              }
            }
          }, HX
        }(),
        PV = iP(),
        tV = QP(),
        pV = oP(),
        fV = qP();
      const IV = {
        empty: !0,
        space: !0
      };
      return gP = class {
        constructor(VV) {
          this.input = VV, this.root = new pV, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: VV,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(VV) {
          let XV, PV, pV, fV = new tV;
          fV.name = VV[1].slice(1), "" === fV.name && this.unnamedAtrule(fV, VV), this.init(fV, VV[2]);
          let IV = !1,
            SV = !1,
            gV = [],
            jV = [];
          for (; !this.tokenizer.endOfFile();) {
            if (XV = (VV = this.tokenizer.nextToken())[0], "(" === XV || "[" === XV ? jV.push("(" === XV ? ")" : "]") : "{" === XV && jV.length > 0 ? jV.push("}") : XV === jV[jV.length - 1] && jV.pop(), 0 === jV.length) {
              if (";" === XV) {
                fV.source.end = this.jU(VV[2]), fV.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === XV) {
                SV = !0;
                break
              }
              if ("}" === XV) {
                if (gV.length > 0) {
                  for (pV = gV.length - 1, PV = gV[pV]; PV && "space" === PV[0];) PV = gV[--pV];
                  PV && (fV.source.end = this.jU(PV[3] || PV[2]), fV.source.end.offset++)
                }
                this.end(VV);
                break
              }
              gV.push(VV)
            } else gV.push(VV);
            if (this.tokenizer.endOfFile()) {
              IV = !0;
              break
            }
          }
          fV.raws.between = this.spacesAndCommentsFromEnd(gV), gV.length ? (fV.raws.afterName = this.spacesAndCommentsFromStart(gV), this.raw(fV, "params", gV), IV && (VV = gV[gV.length - 1], fV.source.end = this.jU(VV[3] || VV[2]), fV.source.end.offset++, this.spaces = fV.raws.between, fV.raws.between = "")) : (fV.raws.afterName = "", fV.params = ""), SV && (fV.nodes = [], this.current = fV)
        }
        checkMissedSemicolon(VV) {
          let XV = this.colon(VV);
          if (!1 === XV) return;
          let PV, tV = 0;
          for (let pV = XV - 1; pV >= 0 && (PV = VV[pV], "space" === PV[0] || (tV += 1, 2 !== tV)); pV--);
          throw this.input.error("Missed semicolon", "word" === PV[0] ? PV[3] + 1 : PV[2])
        }
        colon(VV) {
          let XV, PV, tV, pV = 0;
          for (let [fV, IV] of VV.entries()) {
            if (XV = IV, PV = XV[0], "(" === PV && (pV += 1), ")" === PV && (pV -= 1), 0 === pV && ":" === PV) {
              if (tV) {
                if ("word" === tV[0] && "progid" === tV[1]) continue;
                return fV
              }
              this.doubleColon(XV)
            }
            tV = XV
          }
          return !1
        }
        comment(VV) {
          let XV = new PV;
          this.init(XV, VV[2]), XV.source.end = this.jU(VV[3] || VV[2]), XV.source.end.offset++;
          let tV = VV[1].slice(2, -2);
          if (/^\s*$/.test(tV)) XV.text = "", XV.raws.left = tV, XV.raws.right = "";
          else {
            let VV = tV.match(/^(\s*)([^]*\S)(\s*)$/);
            XV.text = VV[2], XV.raws.left = VV[1], XV.raws.right = VV[3]
          }
        }
        createTokenizer() {
          this.tokenizer = XV(this.input)
        }
        decl(XV, PV) {
          let tV = new VV;
          this.init(tV, XV[0][2]);
          let pV, fV = XV[XV.length - 1];
          for (";" === fV[0] && (this.semicolon = !0, XV.pop()), tV.source.end = this.jU(fV[3] || fV[2] || function(VV) {
              for (let XV = VV.length - 1; XV >= 0; XV--) {
                let PV = VV[XV],
                  tV = PV[3] || PV[2];
                if (tV) return tV
              }
            }(XV)), tV.source.end.offset++;
            "word" !== XV[0][0];) 1 === XV.length && this.unknownWord(XV), tV.raws.before += XV.shift()[1];
          for (tV.source.start = this.jU(XV[0][2]), tV.prop = ""; XV.length;) {
            let VV = XV[0][0];
            if (":" === VV || "space" === VV || "comment" === VV) break;
            tV.prop += XV.shift()[1]
          }
          for (tV.raws.between = ""; XV.length;) {
            if (pV = XV.shift(), ":" === pV[0]) {
              tV.raws.between += pV[1];
              break
            }
            "word" === pV[0] && /\w/.test(pV[1]) && this.unknownWord([pV]), tV.raws.between += pV[1]
          }
          "_" !== tV.prop[0] && "*" !== tV.prop[0] || (tV.raws.before += tV.prop[0], tV.prop = tV.prop.slice(1));
          let IV, SV = [];
          for (; XV.length && (IV = XV[0][0], "space" === IV || "comment" === IV);) SV.push(XV.shift());
          this.precheckMissedSemicolon(XV);
          for (let VV = XV.length - 1; VV >= 0; VV--) {
            if (pV = XV[VV], "!important" === pV[1].toLowerCase()) {
              tV.important = !0;
              let PV = this.stringFrom(XV, VV);
              PV = this.spacesFromEnd(XV) + PV, " !important" !== PV && (tV.raws.important = PV);
              break
            }
            if ("important" === pV[1].toLowerCase()) {
              let PV = XV.slice(0),
                pV = "";
              for (let XV = VV; XV > 0; XV--) {
                let VV = PV[XV][0];
                if (0 === pV.trim().indexOf("!") && "space" !== VV) break;
                pV = PV.pop()[1] + pV
              }
              0 === pV.trim().indexOf("!") && (tV.important = !0, tV.raws.important = pV, XV = PV)
            }
            if ("space" !== pV[0] && "comment" !== pV[0]) break
          }
          XV.some((VV => "space" !== VV[0] && "comment" !== VV[0])) && (tV.raws.between += SV.map((VV => VV[1])).join(""), SV = []), this.raw(tV, "value", SV.concat(XV), PV), tV.value.includes(":") && !PV && this.checkMissedSemicolon(XV)
        }
        doubleColon(VV) {
          throw this.input.error("Double colon", {
            offset: VV[2]
          }, {
            offset: VV[2] + VV[1].length
          })
        }
        emptyRule(VV) {
          let XV = new fV;
          this.init(XV, VV[2]), XV.selector = "", XV.raws.between = "", this.current = XV
        }
        end(VV) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jU(VV[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(VV)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jU(this.tokenizer.position())
        }
        freeSemicolon(VV) {
          if (this.spaces += VV[1], this.current.nodes) {
            let VV = this.current.nodes[this.current.nodes.length - 1];
            VV && "rule" === VV.type && !VV.raws.ownSemicolon && (VV.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        jU(VV) {
          let XV = this.input.fromOffset(VV);
          return {
            column: XV.col,
            line: XV.line,
            offset: VV
          }
        }
        init(VV, XV) {
          this.current.push(VV), VV.source = {
            input: this.input,
            start: this.jU(XV)
          }, VV.raws.before = this.spaces, this.spaces = "", "comment" !== VV.type && (this.semicolon = !1)
        }
        other(VV) {
          let XV = !1,
            PV = null,
            tV = !1,
            pV = null,
            fV = [],
            IV = VV[1].startsWith("--"),
            SV = [],
            gV = VV;
          for (; gV;) {
            if (PV = gV[0], SV.push(gV), "(" === PV || "[" === PV) pV || (pV = gV), fV.push("(" === PV ? ")" : "]");
            else if (IV && tV && "{" === PV) pV || (pV = gV), fV.push("}");
            else if (0 === fV.length) {
              if (";" === PV) {
                if (tV) return void this.decl(SV, IV);
                break
              }
              if ("{" === PV) return void this.rule(SV);
              if ("}" === PV) {
                this.tokenizer.back(SV.pop()), XV = !0;
                break
              }
              ":" === PV && (tV = !0)
            } else PV === fV[fV.length - 1] && (fV.pop(), 0 === fV.length && (pV = null));
            gV = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (XV = !0), fV.length > 0 && this.unclosedBracket(pV), XV && tV) {
            if (!IV)
              for (; SV.length && (gV = SV[SV.length - 1][0], "space" === gV || "comment" === gV);) this.tokenizer.back(SV.pop());
            this.decl(SV, IV)
          } else this.unknownWord(SV)
        }
        parse() {
          let VV;
          for (; !this.tokenizer.endOfFile();) switch (VV = this.tokenizer.nextToken(), VV[0]) {
            case "space":
              this.spaces += VV[1];
              break;
            case ";":
              this.freeSemicolon(VV);
              break;
            case "}":
              this.end(VV);
              break;
            case "comment":
              this.comment(VV);
              break;
            case "at-word":
              this.atrule(VV);
              break;
            case "{":
              this.emptyRule(VV);
              break;
            default:
              this.other(VV)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(VV, XV, PV, tV) {
          let pV, fV, SV, gV, jV = PV.length,
            ZV = "",
            cV = !0;
          for (let bV = 0; bV < jV; bV += 1) pV = PV[bV], fV = pV[0], "space" !== fV || bV !== jV - 1 || tV ? "comment" === fV ? (gV = PV[bV - 1] ? PV[bV - 1][0] : "empty", SV = PV[bV + 1] ? PV[bV + 1][0] : "empty", IV[gV] || IV[SV] || "," === ZV.slice(-1) ? cV = !1 : ZV += pV[1]) : ZV += pV[1] : cV = !1;
          if (!cV) {
            let tV = PV.reduce(((VV, XV) => VV + XV[1]), "");
            VV.raws[XV] = {
              raw: tV,
              value: ZV
            }
          }
          VV[XV] = ZV
        }
        rule(VV) {
          VV.pop();
          let XV = new fV;
          this.init(XV, VV[0][2]), XV.raws.between = this.spacesAndCommentsFromEnd(VV), this.raw(XV, "selector", VV), this.current = XV
        }
        spacesAndCommentsFromEnd(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[VV.length - 1][0], "space" === XV || "comment" === XV);) PV = VV.pop()[1] + PV;
          return PV
        }
        spacesAndCommentsFromStart(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[0][0], "space" === XV || "comment" === XV);) PV += VV.shift()[1];
          return PV
        }
        spacesFromEnd(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[VV.length - 1][0], "space" === XV);) PV = VV.pop()[1] + PV;
          return PV
        }
        stringFrom(VV, XV) {
          let PV = "";
          for (let tV = XV; tV < VV.length; tV++) PV += VV[tV][1];
          return VV.splice(XV, VV.length - XV), PV
        }
        unclosedBlock() {
          let VV = this.current.source.start;
          throw this.input.error("Unclosed block", VV.line, VV.column)
        }
        unclosedBracket(VV) {
          throw this.input.error("Unclosed bracket", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unexpectedClose(VV) {
          throw this.input.error("Unexpected }", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unknownWord(VV) {
          throw this.input.error("Unknown word", {
            offset: VV[0][2]
          }, {
            offset: VV[0][2] + VV[0][1].length
          })
        }
        unnamedAtrule(VV, XV) {
          throw this.input.error("At-rule without name", {
            offset: XV[2]
          }, {
            offset: XV[2] + XV[1].length
          })
        }
      }
    }

    function JP() {
      if (cP) return ZP;
      cP = 1;
      let VV = zP(),
        XV = GP(),
        PV = dP();

      function tV(VV, tV) {
        let pV = new PV(VV, tV),
          fV = new XV(pV);
        try {
          fV.parse()
        } catch (IV) {
          throw IV
        }
        return fV.root
      }
      return ZP = tV, tV.default = tV, VV.registerParse(tV), ZP
    }

    function NP() {
      if (kP) return bP;
      kP = 1;
      let {
        isClean: VV,
        my: XV
      } = lP(), PV = aP(), tV = OP(), pV = zP(), fV = uP(), IV = (vP(), BP()), SV = JP(), gV = oP();
      const jV = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ZV = {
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
        cV = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bV(VV) {
        return "object" === typeof VV && "function" === typeof VV.then
      }

      function kV(VV) {
        let XV = !1,
          PV = jV[VV.type];
        return "decl" === VV.type ? XV = VV.prop.toLowerCase() : "atrule" === VV.type && (XV = VV.name.toLowerCase()), XV && VV.append ? [PV, PV + "-" + XV, 0, PV + "Exit", PV + "Exit-" + XV] : XV ? [PV, PV + "-" + XV, PV + "Exit", PV + "Exit-" + XV] : VV.append ? [PV, 0, PV + "Exit"] : [PV, PV + "Exit"]
      }

      function LV(VV) {
        let XV;
        return XV = "document" === VV.type ? ["Document", 0, "DocumentExit"] : "root" === VV.type ? ["Root", 0, "RootExit"] : kV(VV), {
          eventIndex: 0,
          events: XV,
          iterator: 0,
          node: VV,
          visitorIndex: 0,
          visitors: []
        }
      }

      function TV(XV) {
        return XV[VV] = !1, XV.nodes && XV.nodes.forEach((VV => TV(VV))), XV
      }
      let wV = {};
      class nV {
        constructor(VV, PV, tV) {
          let fV;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof PV || null === PV || "root" !== PV.type && "document" !== PV.type)
            if (PV instanceof nV || PV instanceof IV) fV = TV(PV.root), PV.map && ("undefined" === typeof tV.map && (tV.map = {}), tV.map.inline || (tV.map.inline = !1), tV.map.prev = PV.map);
            else {
              let VV = SV;
              tV.syntax && (VV = tV.syntax.parse), tV.parser && (VV = tV.parser), VV.parse && (VV = VV.parse);
              try {
                fV = VV(PV, tV)
              } catch (gV) {
                this.processed = !0, this.error = gV
              }
              fV && !fV[XV] && pV.rebuild(fV)
            }
          else fV = TV(PV);
          this.result = new IV(VV, fV, tV), this.helpers = {
            ...wV,
            postcss: wV,
            result: this.result
          }, this.plugins = this.processor.plugins.map((VV => "object" === typeof VV && VV.prepare ? {
            ...VV,
            ...VV.prepare(this.result)
          } : VV))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (VV) {
          return this.async().catch(VV)
        } finally(VV) {
          return this.async().then(VV, VV)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(VV, XV) {
          let PV = this.result.lastPlugin;
          try {
            XV && XV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? PV.postcssVersion : (VV.plugin = PV.postcssPlugin, VV.setMessage())
          } catch (tV) {
            console && console.error && console.error(tV)
          }
          return VV
        }
        prepareVisitors() {
          this.listeners = {};
          let VV = (VV, XV, PV) => {
            this.listeners[XV] || (this.listeners[XV] = []), this.listeners[XV].push([VV, PV])
          };
          for (let XV of this.plugins)
            if ("object" === typeof XV)
              for (let PV in XV) {
                if (!ZV[PV] && /^[A-Z]/.test(PV)) throw new Error(`Unknown event ${PV} in ${XV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!cV[PV])
                  if ("object" === typeof XV[PV])
                    for (let tV in XV[PV]) VV(XV, "*" === tV ? PV : PV + "-" + tV.toLowerCase(), XV[PV][tV]);
                  else "function" === typeof XV[PV] && VV(XV, PV, XV[PV])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let VV = 0; VV < this.plugins.length; VV++) {
            let PV = this.plugins[VV],
              tV = this.runOnRoot(PV);
            if (bV(tV)) try {
              await tV
            } catch (XV) {
              throw this.handleError(XV)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let XV = this.result.root;
            for (; !XV[VV];) {
              XV[VV] = !0;
              let tV = [LV(XV)];
              for (; tV.length > 0;) {
                let VV = this.visitTick(tV);
                if (bV(VV)) try {
                  await VV
                } catch (PV) {
                  let VV = tV[tV.length - 1].node;
                  throw this.handleError(PV, VV)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [VV, tV] of this.listeners.OnceExit) {
                this.result.lastPlugin = VV;
                try {
                  if ("document" === XV.type) {
                    let VV = XV.nodes.map((VV => tV(VV, this.helpers)));
                    await Promise.all(VV)
                  } else await tV(XV, this.helpers)
                } catch (PV) {
                  throw this.handleError(PV)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(VV) {
          this.result.lastPlugin = VV;
          try {
            if ("object" === typeof VV && VV.Once) {
              if ("document" === this.result.root.type) {
                let XV = this.result.root.nodes.map((XV => VV.Once(XV, this.helpers)));
                return bV(XV[0]) ? Promise.all(XV) : XV
              }
              return VV.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof VV) return VV(this.result.root, this.result)
          } catch (XV) {
            throw this.handleError(XV)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let VV = this.result.opts,
            XV = tV;
          VV.syntax && (XV = VV.syntax.stringify), VV.stringifier && (XV = VV.stringifier), XV.stringify && (XV = XV.stringify);
          let pV = new PV(XV, this.result.root, this.result.opts).generate();
          return this.result.css = pV[0], this.result.map = pV[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let VV of this.plugins) {
            if (bV(this.runOnRoot(VV))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let XV = this.result.root;
            for (; !XV[VV];) XV[VV] = !0, this.walkSync(XV);
            if (this.listeners.OnceExit)
              if ("document" === XV.type)
                for (let VV of XV.nodes) this.visitSync(this.listeners.OnceExit, VV);
              else this.visitSync(this.listeners.OnceExit, XV)
          }
          return this.result
        }
        then(VV, XV) {
          return this.async().then(VV, XV)
        }
        toString() {
          return this.css
        }
        visitSync(VV, XV) {
          for (let [tV, pV] of VV) {
            let VV;
            this.result.lastPlugin = tV;
            try {
              VV = pV(XV, this.helpers)
            } catch (PV) {
              throw this.handleError(PV, XV.proxyOf)
            }
            if ("root" !== XV.type && "document" !== XV.type && !XV.parent) return !0;
            if (bV(VV)) throw this.getAsyncError()
          }
        }
        visitTick(XV) {
          let PV = XV[XV.length - 1],
            {
              node: tV,
              visitors: pV
            } = PV;
          if ("root" !== tV.type && "document" !== tV.type && !tV.parent) return void XV.pop();
          if (pV.length > 0 && PV.visitorIndex < pV.length) {
            let [VV, XV] = pV[PV.visitorIndex];
            PV.visitorIndex += 1, PV.visitorIndex === pV.length && (PV.visitors = [], PV.visitorIndex = 0), this.result.lastPlugin = VV;
            try {
              return XV(tV.toProxy(), this.helpers)
            } catch (IV) {
              throw this.handleError(IV, tV)
            }
          }
          if (0 !== PV.iterator) {
            let pV, fV = PV.iterator;
            for (; pV = tV.nodes[tV.indexes[fV]];)
              if (tV.indexes[fV] += 1, !pV[VV]) return pV[VV] = !0, void XV.push(LV(pV));
            PV.iterator = 0, delete tV.indexes[fV]
          }
          let fV = PV.events;
          for (; PV.eventIndex < fV.length;) {
            let XV = fV[PV.eventIndex];
            if (PV.eventIndex += 1, 0 === XV) return void(tV.nodes && tV.nodes.length && (tV[VV] = !0, PV.iterator = tV.getIterator()));
            if (this.listeners[XV]) return void(PV.visitors = this.listeners[XV])
          }
          XV.pop()
        }
        walkSync(XV) {
          XV[VV] = !0;
          let PV = kV(XV);
          for (let tV of PV)
            if (0 === tV) XV.nodes && XV.each((XV => {
              XV[VV] || this.walkSync(XV)
            }));
            else {
              let VV = this.listeners[tV];
              if (VV && this.visitSync(VV, XV.toProxy())) return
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
      return nV.registerPostcss = VV => {
        wV = VV
      }, bP = nV, nV.default = nV, gV.registerLazyResult(nV), fV.registerLazyResult(nV), bP
    }

    function RP() {
      if (nP) return wP;
      nP = 1;
      let VV = function() {
          if (TP) return LP;
          TP = 1;
          let VV = aP(),
            XV = OP(),
            PV = (vP(), JP());
          const tV = BP();
          class pV {
            constructor(PV, pV, fV) {
              let IV;
              pV = pV.toString(), this.stringified = !1, this._processor = PV, this._css = pV, this._opts = fV, this._map = void 0;
              let SV = XV;
              this.result = new tV(this._processor, IV, this._opts), this.result.css = pV;
              let gV = this;
              Object.defineProperty(this.result, "root", {
                get: () => gV.root
              });
              let jV = new VV(SV, IV, this._opts, pV);
              if (jV.isMap()) {
                let [VV, XV] = jV.generate();
                VV && (this.result.css = VV), XV && (this.result.map = XV)
              } else jV.clearAnnotation(), this.result.css = jV.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (VV) {
              return this.async().catch(VV)
            } finally(VV) {
              return this.async().then(VV, VV)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(VV, XV) {
              return this.async().then(VV, XV)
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
              let VV, XV = PV;
              try {
                VV = XV(this._css, this._opts)
              } catch (tV) {
                this.error = tV
              }
              if (this.error) throw this.error;
              return this._root = VV, VV
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return LP = pV, pV.default = pV, LP
        }(),
        XV = NP(),
        PV = uP(),
        tV = oP();
      class pV {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(VV)
        }
        normalize(VV) {
          let XV = [];
          for (let PV of VV)
            if (!0 === PV.postcss ? PV = PV() : PV.postcss && (PV = PV.postcss), "object" === typeof PV && Array.isArray(PV.plugins)) XV = XV.concat(PV.plugins);
            else if ("object" === typeof PV && PV.postcssPlugin) XV.push(PV);
          else if ("function" === typeof PV) XV.push(PV);
          else {
            if ("object" !== typeof PV || !PV.parse && !PV.stringify) throw new Error(PV + " is not a PostCSS plugin")
          }
          return XV
        }
        process(PV) {
          let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tV.parser || tV.stringifier || tV.syntax ? new XV(this, PV, tV) : new VV(this, PV, tV)
        }
        use(VV) {
          return this.plugins = this.plugins.concat(this.normalize([VV])), this
        }
      }
      return wP = pV, pV.default = pV, tV.registerProcessor(pV), PV.registerProcessor(pV), wP
    }
    const MP = bX(function() {
      if (UP) return YP;
      UP = 1;
      let VV = YX(),
        XV = KP(),
        PV = NP(),
        tV = zP(),
        pV = RP(),
        fV = OP(),
        IV = function() {
          if (sP) return eP;
          sP = 1;
          let VV = KP(),
            XV = WP(),
            PV = iP(),
            tV = QP(),
            pV = dP(),
            fV = oP(),
            IV = qP();

          function SV(gV, jV) {
            if (Array.isArray(gV)) return gV.map((VV => SV(VV)));
            let {
              inputs: ZV,
              ...cV
            } = gV;
            if (ZV) {
              jV = [];
              for (let VV of ZV) {
                let PV = {
                  ...VV,
                  __proto__: pV.prototype
                };
                PV.map && (PV.map = {
                  ...PV.map,
                  __proto__: XV.prototype
                }), jV.push(PV)
              }
            }
            if (cV.nodes && (cV.nodes = gV.nodes.map((VV => SV(VV, jV)))), cV.source) {
              let {
                inputId: VV,
                ...XV
              } = cV.source;
              cV.source = XV, null != VV && (cV.source.input = jV[VV])
            }
            if ("root" === cV.type) return new fV(cV);
            if ("decl" === cV.type) return new VV(cV);
            if ("rule" === cV.type) return new IV(cV);
            if ("comment" === cV.type) return new PV(cV);
            if ("atrule" === cV.type) return new tV(cV);
            throw new Error("Unknown node type: " + gV.type)
          }
          return eP = SV, SV.default = SV, eP
        }(),
        SV = uP(),
        gV = DP(),
        jV = iP(),
        ZV = QP(),
        cV = BP(),
        bV = dP(),
        kV = JP(),
        LV = hP(),
        TV = qP(),
        wV = oP(),
        nV = FP();

      function eV() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return 1 === XV.length && Array.isArray(XV[0]) && (XV = XV[0]), new pV(XV)
      }
      return eV.plugin = function(VV, XV) {
        let PV, tV = !1;

        function fV() {
          console && console.warn && !tV && (tV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(VV + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let PV = XV(...arguments);
          return PV.postcssPlugin = VV, PV.postcssVersion = (new pV).version, PV
        }
        return Object.defineProperty(fV, "postcss", {
          get: () => (PV || (PV = fV()), PV)
        }), fV.process = function(VV, XV, PV) {
          return eV([fV(PV)]).process(VV, XV)
        }, fV
      }, eV.stringify = fV, eV.parse = kV, eV.fromJSON = IV, eV.list = LV, eV.comment = VV => new jV(VV), eV.atRule = VV => new ZV(VV), eV.decl = VV => new XV(VV), eV.rule = VV => new TV(VV), eV.root = VV => new wV(VV), eV.document = VV => new SV(VV), eV.CssSyntaxError = VV, eV.Declaration = XV, eV.xR = tV, eV.Processor = pV, eV.Document = SV, eV.Comment = jV, eV.Warning = gV, eV.AtRule = ZV, eV.Result = cV, eV.Input = bV, eV.Rule = TV, eV.Root = wV, eV.Node = nV, PV.registerPostcss(eV), YP = eV, eV.default = eV, YP
    }());
    MP.stringify, MP.fromJSON, MP.plugin, MP.parse, MP.list, MP.document, MP.comment, MP.atRule, MP.rule, MP.decl, MP.root, MP.CssSyntaxError, MP.Declaration, MP.xR, MP.Processor, MP.Document, MP.Comment, MP.Warning, MP.AtRule, MP.Result, MP.Input, MP.Rule, MP.Root, MP.Node;
    const AP = {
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

    function yP(VV, XV) {
      const PV = null == XV ? void 0 : XV.stylesWithHoverClass.get(VV);
      if (PV) return PV;
      let tV = VV;
      try {
        tV = MP([ZX, cX]).process(VV).css
      } catch (pV) {
        console.warn("Failed to adapt css for replay", pV)
      }
      return null == XV || XV.stylesWithHoverClass.set(VV, tV), tV
    }

    function xP() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const HP = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      mP = new WeakSet;

    function Vt(VV) {
      if (VV.UNSAFE_allowUnprotectedRebuild) return;
      const XV = VV.doc.defaultView;
      if (XV && (!mP.has(VV.doc) || ! function(VV) {
          if (!VV || "IFRAME" !== VV.tagName) return !1;
          if (!("sandbox" in VV)) return !1;
          const XV = Array.from(VV.sandbox);
          return 1 === XV.length && "allow-same-origin" === XV[0]
        }(XV.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Xt(VV, XV, PV, tV) {
      const {
        doc: pV,
        hackCss: fV,
        cache: IV
      } = tV;
      VV.childNodes.length ? function(VV, XV, PV, tV) {
        const pV = [];
        for (const ZV of VV.childNodes) ZV.type === gV.Text && pV.push(ZV);
        const fV = XV.split("/* rr_split */");
        for (; fV.length > 1 && fV.length > pV.length;) fV.splice(-2, 2, fV.slice(-2).join(""));
        let IV = "";
        PV && (IV = yP(fV.join(""), tV));
        let SV = 0,
          jV = -1;
        for (let gV = 0; gV < pV.length && gV !== fV.length; gV++) {
          const VV = pV[gV];
          let XV = fV[gV];
          const tV = gV < fV.length - 1 ? fV[gV + 1] : null;
          if (PV && tV) {
            let VV = SV,
              PV = tV.length;
            PV = Math.min(PV, 30);
            let pV = !1;
            for (; PV > 2; PV--) {
              const XV = tV.substring(0, PV),
                fV = IV.substring(SV).indexOf(XV);
              if (pV = -1 !== fV, pV) {
                VV += fV;
                break
              }
            }
            pV || (VV += XV.length), XV = IV.substring(SV, VV), SV = VV
          } else PV && (XV = IV.substring(SV)); - 1 !== jV && (XV = XV.substring(jV)), tV && (-1 !== jV || XV.endsWith("0p") && tV.startsWith("x")) && (jV = tV.indexOf("}"), -1 !== jV && (jV += 1, XV += tV.substring(0, jV))), VV.textContent = XV
        }
      }(VV, PV, fV, IV) : (fV && (PV = yP(PV, IV)), XV.appendChild(pV.createTextNode(PV)))
    }

    function Pt(VV, XV) {
      var PV;
      const {
        doc: tV,
        hackCss: pV,
        cache: fV
      } = XV;
      switch (VV.type) {
        case gV.Document:
          return tV.implementation.createDocument(null, "", null);
        case gV.DocumentType:
          return tV.implementation.createDocumentType(VV.name || "html", VV.publicId, VV.systemId);
        case gV.Element: {
          const pV = function(VV) {
            let XV = AP[VV.tagName] ? AP[VV.tagName] : VV.tagName;
            return "link" === XV && VV.attributes._cssText && (XV = "style"), XV
          }(VV);
          let fV;
          VV.isSVG ? fV = tV.createElementNS("http://www.w3.org/2000/svg", pV) : (VV.isCustom && (null == (PV = tV.defaultView) ? void 0 : PV.customElements) && !tV.defaultView.customElements.get(VV.tagName) && tV.defaultView.customElements.define(VV.tagName, class extends tV.defaultView.HTMLElement {}), fV = tV.createElement(pV));
          const SV = {};
          for (const PV in VV.attributes) {
            if (!Object.prototype.hasOwnProperty.call(VV.attributes, PV)) continue;
            let gV = VV.attributes[PV];
            if (("option" !== pV || "selected" !== PV || !1 !== gV) && null !== gV)
              if (!0 === gV && (gV = ""), PV.startsWith("rr_")) SV[PV] = gV;
              else {
                if ("string" !== typeof gV);
                else {
                  if ("style" === pV && "_cssText" === PV) {
                    Xt(VV, fV, gV, XV);
                    continue
                  }
                  if ("textarea" === pV && "value" === PV) {
                    fV.appendChild(tV.createTextNode(gV)), VV.childNodes = [];
                    continue
                  }
                }
                try {
                  if (VV.isSVG && "xlink:href" === PV) fV.setAttributeNS("http://www.w3.org/1999/xlink", PV, gV.toString());
                  else if ("onload" === PV || "onclick" === PV || "onmouse" === PV.substring(0, 7)) fV.setAttribute("_" + PV, gV.toString());
                  else {
                    if ("meta" === pV && "Content-Security-Policy" === VV.attributes["http-equiv"] && "content" === PV) {
                      fV.setAttribute("csp-content", gV.toString());
                      continue
                    }
                    "link" === pV && ("preload" === VV.attributes.rel && "script" === VV.attributes.as || "modulepreload" === VV.attributes.rel) || "link" === pV && "prefetch" === VV.attributes.rel && "string" === typeof VV.attributes.href && "js" === aV(VV.attributes.href) || ("img" === pV && VV.attributes.srcset && VV.attributes.rr_dataURL ? fV.setAttribute("rrweb-original-srcset", VV.attributes.srcset) : fV.setAttribute(PV, gV.toString()))
                  }
                } catch (IV) {}
              }
          }
          for (const XV in SV) {
            const PV = SV[XV];
            if ("canvas" === pV && "rr_dataURL" === XV) {
              const VV = tV.createElement("img");
              VV.onload = () => {
                const XV = fV.getContext("2d");
                XV && XV.drawImage(VV, 0, 0, VV.width, VV.height)
              }, VV.src = PV.toString(), fV.RRNodeType && (fV.rr_dataURL = PV.toString())
            } else if ("img" === pV && "rr_dataURL" === XV) {
              const XV = fV;
              XV.currentSrc.startsWith("data:") || (XV.setAttribute("rrweb-original-src", VV.attributes.src), XV.src = PV.toString())
            }
            if ("rr_width" === XV) fV.style.setProperty("width", PV.toString());
            else if ("rr_height" === XV) fV.style.setProperty("height", PV.toString());
            else if ("rr_mediaCurrentTime" === XV && "number" === typeof PV) fV.currentTime = PV;
            else if ("rr_mediaState" === XV) switch (PV) {
              case "played":
                fV.play().catch((VV => console.warn("media playback error", VV)));
                break;
              case "paused":
                fV.pause()
            } else "rr_mediaPlaybackRate" === XV && "number" === typeof PV ? fV.playbackRate = PV : "rr_mediaMuted" === XV && "boolean" === typeof PV ? fV.muted = PV : "rr_mediaLoop" === XV && "boolean" === typeof PV ? fV.loop = PV : "rr_mediaVolume" === XV && "number" === typeof PV ? fV.volume = PV : "rr_open_mode" === XV && fV.setAttribute("rr_open_mode", PV)
          }
          if (VV.isShadowHost)
            if (fV.shadowRoot)
              for (; fV.shadowRoot.firstChild;) fV.shadowRoot.removeChild(fV.shadowRoot.firstChild);
            else fV.attachShadow({
              mode: "open"
            });
          return "input" !== pV && "textarea" !== pV || fV.setAttribute("autocomplete", "off"), fV
        }
        case gV.Text:
          return VV.isStyle && pV ? tV.createTextNode(yP(VV.textContent, fV)) : tV.createTextNode(VV.textContent);
        case gV.CDATA:
          return tV.createCDATASection(VV.textContent);
        case gV.Comment:
          return tV.createComment(VV.textContent);
        default:
          return null
      }
    }

    function tt(VV, XV) {
      const {
        doc: PV,
        mirror: tV,
        skipChild: pV = !1,
        hackCss: fV = !0,
        afterAppend: IV,
        cache: SV
      } = XV;
      if (tV.has(VV.id)) {
        const XV = tV.xpV(VV.id),
          PV = tV.getMeta(XV);
        if (ZV = VV, (jV = PV) && ZV && jV.type === ZV.type && (jV.type === gV.Document ? jV.compatMode === ZV.compatMode : jV.type === gV.DocumentType ? jV.name === ZV.name && jV.publicId === ZV.publicId && jV.systemId === ZV.systemId : jV.type === gV.Comment || jV.type === gV.Text || jV.type === gV.CDATA ? jV.textContent === ZV.textContent : jV.type === gV.Element && jV.tagName === ZV.tagName && JSON.stringify(jV.attributes) === JSON.stringify(ZV.attributes) && jV.isSVG === ZV.isSVG && jV.needBlock === ZV.needBlock)) return tV.xpV(VV.id)
      }
      var jV, ZV;
      let cV = Pt(VV, {
        doc: PV,
        hackCss: fV,
        cache: SV
      });
      if (!cV) return null;
      if (VV.rootId && tV.xpV(VV.rootId) !== PV && tV.replace(VV.rootId, PV), VV.type === gV.Document && (PV.close(), PV.open(), "BackCompat" === VV.compatMode && VV.childNodes && VV.childNodes[0].type !== gV.DocumentType && (VV.childNodes[0].type === gV.Element && "xmlns" in VV.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === VV.childNodes[0].attributes.xmlns ? PV.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : PV.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), cV = PV), tV.add(cV, VV), (VV.type === gV.Document || VV.type === gV.Element) && !pV)
        for (const bV of VV.childNodes) {
          const XV = tt(bV, {
            doc: PV,
            mirror: tV,
            skipChild: !1,
            hackCss: fV,
            afterAppend: IV,
            cache: SV
          });
          if (XV) {
            if (bV.isShadow && YV(cV) && cV.shadowRoot) cV.shadowRoot.appendChild(XV);
            else if (VV.type === gV.Document && bV.type == gV.Element) {
              const VV = XV;
              let PV = null;
              VV.childNodes.forEach((VV => {
                "BODY" === VV.nodeName && (PV = VV)
              })), PV ? (VV.removeChild(PV), cV.appendChild(XV), VV.appendChild(PV)) : cV.appendChild(XV)
            } else cV.appendChild(XV);
            IV && IV(XV, bV.id)
          } else console.warn("Failed to rebuild", bV)
        }
      return cV
    }

    function pt(VV, XV) {
      Vt(XV);
      const {
        doc: PV,
        onVisit: tV,
        hackCss: pV = !0,
        afterAppend: fV,
        cache: IV,
        mirror: SV = new OV
      } = XV, jV = tt(VV, {
        doc: PV,
        mirror: SV,
        skipChild: !1,
        hackCss: pV,
        afterAppend: fV,
        cache: IV
      });
      return function(VV, XV) {
        for (const tV of VV.getIds()) VV.has(tV) && (PV = VV.xpV(tV), XV(PV));
        var PV
      }(SV, (VV => {
        tV && tV(VV),
          function(VV, XV) {
            const PV = XV.getMeta(VV);
            if ((null == PV ? void 0 : PV.type) !== gV.Element) return;
            const tV = VV;
            for (const pV in PV.attributes) {
              if (!Object.prototype.hasOwnProperty.call(PV.attributes, pV) || !pV.startsWith("rr_")) continue;
              const VV = PV.attributes[pV];
              "rr_scrollLeft" === pV && (tV.scrollLeft = VV), "rr_scrollTop" === pV && (tV.scrollTop = VV)
            }
          }(VV, SV)
      })), jV
    }
    var ft = Object.defineProperty,
      It = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? ft(VV, XV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: PV
      }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV),
      St = Object.defineProperty,
      gt = (VV, XV, PV) => ((VV, XV, PV) => XV in VV ? St(VV, XV, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: PV
      }) : VV[XV] = PV)(VV, "symbol" !== typeof XV ? XV + "" : XV, PV);
    Date.now().toString();
    let jt = class {
      constructor() {
        gt(this, "idNodeMap", new Map), gt(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var XV;
        if (!VV) return -1;
        return (null == (XV = this.getMeta(VV)) ? void 0 : XV.id) ?? -1
      }
      xpV(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const XV = this.getId(VV);
        this.idNodeMap.delete(XV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, XV) {
        const PV = XV.id;
        this.idNodeMap.set(PV, VV), this.nodeMetaMap.set(VV, XV)
      }
      replace(VV, XV) {
        const PV = this.xpV(VV);
        if (PV) {
          const VV = this.nodeMetaMap.get(PV);
          VV && this.nodeMetaMap.set(XV, VV)
        }
        this.idNodeMap.set(VV, XV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Zt(VV) {
      return VV && VV.__esModule && Object.prototype.hasOwnProperty.call(VV, "default") ? VV.default : VV
    }

    function ct(VV) {
      if (VV.__esModule) return VV;
      var XV = VV.default;
      if ("function" == typeof XV) {
        var PV = function VV() {
          return this instanceof VV ? Reflect.construct(XV, arguments, this.constructor) : XV.apply(this, arguments)
        };
        PV.prototype = XV.prototype
      } else PV = {};
      return Object.defineProperty(PV, "__esModule", {
        value: !0
      }), Object.keys(VV).forEach((function(XV) {
        var tV = Object.getOwnPropertyDescriptor(VV, XV);
        Object.defineProperty(PV, XV, tV.get ? tV : {
          enumerable: !0,
          get: function() {
            return VV[XV]
          }
        })
      })), PV
    }
    var bt, kt = {
      exports: {}
    };

    function Lt() {
      if (bt) return kt.exports;
      bt = 1;
      var VV = String,
        XV = function() {
          return {
            isColorSupported: !1,
            reset: VV,
            bold: VV,
            dim: VV,
            italic: VV,
            underline: VV,
            inverse: VV,
            hidden: VV,
            strikethrough: VV,
            black: VV,
            red: VV,
            green: VV,
            yellow: VV,
            blue: VV,
            magenta: VV,
            cyan: VV,
            white: VV,
            gray: VV,
            bgBlack: VV,
            bgRed: VV,
            bgGreen: VV,
            bgYellow: VV,
            bgBlue: VV,
            bgMagenta: VV,
            bgCyan: VV,
            bgWhite: VV
          }
        };
      return kt.exports = XV(), kt.exports.createColors = XV, kt.exports
    }
    const Tt = ct(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var wt, nt;

    function et() {
      if (nt) return wt;
      nt = 1;
      let VV = Lt(),
        XV = Tt;
      class PV extends Error {
        constructor(VV, XV, tV, pV, fV, IV) {
          super(VV), this.name = "CssSyntaxError", this.reason = VV, fV && (this.file = fV), pV && (this.source = pV), IV && (this.plugin = IV), "undefined" !== typeof XV && "undefined" !== typeof tV && ("number" === typeof XV ? (this.line = XV, this.column = tV) : (this.line = XV.line, this.column = XV.column, this.endLine = tV.line, this.endColumn = tV.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, PV)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(PV) {
          if (!this.source) return "";
          let tV = this.source;
          null == PV && (PV = VV.isColorSupported), XV && PV && (tV = XV(tV));
          let pV, fV, IV = tV.split(/\r?\n/),
            SV = Math.max(this.line - 3, 0),
            gV = Math.min(this.line + 2, IV.length),
            jV = String(gV).length;
          if (PV) {
            let {
              bold: XV,
              gray: PV,
              red: tV
            } = VV.createColors(!0);
            pV = VV => XV(tV(VV)), fV = VV => PV(VV)
          } else pV = fV = VV => VV;
          return IV.slice(SV, gV).map(((VV, XV) => {
            let PV = SV + 1 + XV,
              tV = " " + (" " + PV).slice(-jV) + " | ";
            if (PV === this.line) {
              let XV = fV(tV.replace(/\d/g, " ")) + VV.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return pV(">") + fV(tV) + VV + "\n " + XV + pV("^")
            }
            return " " + fV(tV) + VV
          })).join("\n")
        }
        toString() {
          let VV = this.showSourceCode();
          return VV && (VV = "\n\n" + VV + "\n"), this.name + ": " + this.message + VV
        }
      }
      return wt = PV, PV.default = PV, wt
    }
    var st, Yt, Ut, Ct, lt, Et, Ot, Ft, Kt, rt, Wt, dt, it, zt, ut, vt, Dt, Bt, Qt, ot, ht, qt, Gt, Jt, Nt, Rt, Mt, At, yt, xt, Ht, mt, Vp, Xp, Pp, tp, pp, fp, Ip, Sp, gp, jp, Zp, cp, bp, kp, Lp, Tp, wp, np, ep, sp, Yp, Up = {};

    function Cp() {
      return st || (st = 1, Up.isClean = Symbol("isClean"), Up.my = Symbol("my")), Up
    }

    function lp() {
      if (Ut) return Yt;
      Ut = 1;
      const VV = {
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
      class XV {
        constructor(VV) {
          this.builder = VV
        }
        atrule(VV, XV) {
          let PV = "@" + VV.name,
            tV = VV.params ? this.rawValue(VV, "params") : "";
          if ("undefined" !== typeof VV.raws.afterName ? PV += VV.raws.afterName : tV && (PV += " "), VV.nodes) this.block(VV, PV + tV);
          else {
            let pV = (VV.raws.between || "") + (XV ? ";" : "");
            this.builder(PV + tV + pV, VV)
          }
        }
        beforeAfter(VV, XV) {
          let PV;
          PV = "decl" === VV.type ? this.raw(VV, null, "beforeDecl") : "comment" === VV.type ? this.raw(VV, null, "beforeComment") : "before" === XV ? this.raw(VV, null, "beforeRule") : this.raw(VV, null, "beforeClose");
          let tV = VV.parent,
            pV = 0;
          for (; tV && "root" !== tV.type;) pV += 1, tV = tV.parent;
          if (PV.includes("\n")) {
            let XV = this.raw(VV, null, "indent");
            if (XV.length)
              for (let VV = 0; VV < pV; VV++) PV += XV
          }
          return PV
        }
        block(VV, XV) {
          let PV, tV = this.raw(VV, "between", "beforeOpen");
          this.builder(XV + tV + "{", VV, "start"), VV.nodes && VV.nodes.length ? (this.body(VV), PV = this.raw(VV, "after")) : PV = this.raw(VV, "after", "emptyBody"), PV && this.builder(PV), this.builder("}", VV, "end")
        }
        body(VV) {
          let XV = VV.nodes.length - 1;
          for (; XV > 0 && "comment" === VV.nodes[XV].type;) XV -= 1;
          let PV = this.raw(VV, "semicolon");
          for (let tV = 0; tV < VV.nodes.length; tV++) {
            let pV = VV.nodes[tV],
              fV = this.raw(pV, "before");
            fV && this.builder(fV), this.stringify(pV, XV !== tV || PV)
          }
        }
        comment(VV) {
          let XV = this.raw(VV, "left", "commentLeft"),
            PV = this.raw(VV, "right", "commentRight");
          this.builder("/*" + XV + VV.text + PV + "*/", VV)
        }
        decl(VV, XV) {
          let PV = this.raw(VV, "between", "colon"),
            tV = VV.prop + PV + this.rawValue(VV, "value");
          VV.important && (tV += VV.raws.important || " !important"), XV && (tV += ";"), this.builder(tV, VV)
        }
        document(VV) {
          this.body(VV)
        }
        raw(XV, PV, tV) {
          let pV;
          if (tV || (tV = PV), PV && (pV = XV.raws[PV], "undefined" !== typeof pV)) return pV;
          let fV = XV.parent;
          if ("before" === tV) {
            if (!fV || "root" === fV.type && fV.first === XV) return "";
            if (fV && "document" === fV.type) return ""
          }
          if (!fV) return VV[tV];
          let IV = XV.root();
          if (IV.rawCache || (IV.rawCache = {}), "undefined" !== typeof IV.rawCache[tV]) return IV.rawCache[tV];
          if ("before" === tV || "after" === tV) return this.beforeAfter(XV, tV);
          {
            let VV = "raw" + ((SV = tV)[0].toUpperCase() + SV.slice(1));
            this[VV] ? pV = this[VV](IV, XV) : IV.walk((VV => {
              if (pV = VV.raws[PV], "undefined" !== typeof pV) return !1
            }))
          }
          var SV;
          return "undefined" === typeof pV && (pV = VV[tV]), IV.rawCache[tV] = pV, pV
        }
        rawBeforeClose(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length > 0 && "undefined" !== typeof VV.raws.after) return XV = VV.raws.after, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
          })), XV && (XV = XV.replace(/\S/g, "")), XV
        }
        rawBeforeComment(VV, XV) {
          let PV;
          return VV.walkComments((VV => {
            if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeDecl") : PV && (PV = PV.replace(/\S/g, "")), PV
        }
        rawBeforeDecl(VV, XV) {
          let PV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.before) return PV = VV.raws.before, PV.includes("\n") && (PV = PV.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof PV ? PV = this.raw(XV, null, "beforeRule") : PV && (PV = PV.replace(/\S/g, "")), PV
        }
        rawBeforeOpen(VV) {
          let XV;
          return VV.walk((VV => {
            if ("decl" !== VV.type && (XV = VV.raws.between, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawBeforeRule(VV) {
          let XV;
          return VV.walk((PV => {
            if (PV.nodes && (PV.parent !== VV || VV.first !== PV) && "undefined" !== typeof PV.raws.before) return XV = PV.raws.before, XV.includes("\n") && (XV = XV.replace(/[^\n]+$/, "")), !1
          })), XV && (XV = XV.replace(/\S/g, "")), XV
        }
        rawColon(VV) {
          let XV;
          return VV.walkDecls((VV => {
            if ("undefined" !== typeof VV.raws.between) return XV = VV.raws.between.replace(/[^\s:]/g, ""), !1
          })), XV
        }
        rawEmptyBody(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && 0 === VV.nodes.length && (XV = VV.raws.after, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawIndent(VV) {
          if (VV.raws.indent) return VV.raws.indent;
          let XV;
          return VV.walk((PV => {
            let tV = PV.parent;
            if (tV && tV !== VV && tV.parent && tV.parent === VV && "undefined" !== typeof PV.raws.before) {
              let VV = PV.raws.before.split("\n");
              return XV = VV[VV.length - 1], XV = XV.replace(/\S/g, ""), !1
            }
          })), XV
        }
        rawSemicolon(VV) {
          let XV;
          return VV.walk((VV => {
            if (VV.nodes && VV.nodes.length && "decl" === VV.last.type && (XV = VV.raws.semicolon, "undefined" !== typeof XV)) return !1
          })), XV
        }
        rawValue(VV, XV) {
          let PV = VV[XV],
            tV = VV.raws[XV];
          return tV && tV.value === PV ? tV.raw : PV
        }
        root(VV) {
          this.body(VV), VV.raws.after && this.builder(VV.raws.after)
        }
        rule(VV) {
          this.block(VV, this.rawValue(VV, "selector")), VV.raws.ownSemicolon && this.builder(VV.raws.ownSemicolon, VV, "end")
        }
        stringify(VV, XV) {
          if (!this[VV.type]) throw new Error("Unknown AST node type " + VV.type + ". Maybe you need to change PostCSS stringifier.");
          this[VV.type](VV, XV)
        }
      }
      return Yt = XV, XV.default = XV, Yt
    }

    function Ep() {
      if (lt) return Ct;
      lt = 1;
      let VV = lp();

      function XV(XV, PV) {
        new VV(PV).stringify(XV)
      }
      return Ct = XV, XV.default = XV, Ct
    }

    function Op() {
      if (Ot) return Et;
      Ot = 1;
      let {
        isClean: VV,
        my: XV
      } = Cp(), PV = et(), tV = lp(), pV = Ep();

      function fV(VV, XV) {
        let PV = new VV.constructor;
        for (let tV in VV) {
          if (!Object.prototype.hasOwnProperty.call(VV, tV)) continue;
          if ("proxyCache" === tV) continue;
          let pV = VV[tV],
            IV = typeof pV;
          "parent" === tV && "object" === IV ? XV && (PV[tV] = XV) : "source" === tV ? PV[tV] = pV : Array.isArray(pV) ? PV[tV] = pV.map((VV => fV(VV, PV))) : ("object" === IV && null !== pV && (pV = fV(pV)), PV[tV] = pV)
        }
        return PV
      }
      class IV {
        constructor() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[VV] = !1, this[XV] = !0;
          for (let VV in PV)
            if ("nodes" === VV) {
              this.nodes = [];
              for (let XV of PV[VV]) "function" === typeof XV.clone ? this.append(XV.clone()) : this.append(XV)
            } else this[VV] = PV[VV]
        }
        addToError(VV) {
          if (VV.postcssNode = this, VV.stack && this.source && /\n\s{4}at /.test(VV.stack)) {
            let XV = this.source;
            VV.stack = VV.stack.replace(/\n\s{4}at /, `$&${XV.input.from}:${XV.start.line}:${XV.start.column}$&`)
          }
          return VV
        }
        after(VV) {
          return this.parent.insertAfter(this, VV), this
        }
        assign() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let XV in VV) this[XV] = VV[XV];
          return this
        }
        before(VV) {
          return this.parent.insertBefore(this, VV), this
        }
        cleanRaws(VV) {
          delete this.raws.before, delete this.raws.after, VV || delete this.raws.between
        }
        clone() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = fV(this);
          for (let PV in VV) XV[PV] = VV[PV];
          return XV
        }
        cloneAfter() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = this.clone(VV);
          return this.parent.insertAfter(this, XV), XV
        }
        cloneBefore() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            XV = this.clone(VV);
          return this.parent.insertBefore(this, XV), XV
        }
        error(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: PV,
              start: tV
            } = this.rangeBy(XV);
            return this.source.input.error(VV, {
              column: tV.column,
              line: tV.line
            }, {
              column: PV.column,
              line: PV.line
            }, XV)
          }
          return new PV(VV)
        }
        getProxyProcessor() {
          return {
            get: (VV, XV) => "proxyOf" === XV ? VV : "root" === XV ? () => VV.root().toProxy() : VV[XV],
            set: (VV, XV, PV) => (VV[XV] === PV || (VV[XV] = PV, "prop" !== XV && "value" !== XV && "name" !== XV && "params" !== XV && "important" !== XV && "text" !== XV || VV.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[VV]) {
            this[VV] = !1;
            let XV = this;
            for (; XV = XV.parent;) XV[VV] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV + 1]
        }
        positionBy(VV, XV) {
          let PV = this.source.start;
          if (VV.index) PV = this.positionInside(VV.index, XV);
          else if (VV.word) {
            let tV = (XV = this.toString()).indexOf(VV.word); - 1 !== tV && (PV = this.positionInside(tV, XV))
          }
          return PV
        }
        positionInside(VV, XV) {
          let PV = XV || this.toString(),
            tV = this.source.start.column,
            pV = this.source.start.line;
          for (let fV = 0; fV < VV; fV++) "\n" === PV[fV] ? (tV = 1, pV += 1) : tV += 1;
          return {
            column: tV,
            line: pV
          }
        }
        prev() {
          if (!this.parent) return;
          let VV = this.parent.index(this);
          return this.parent.nodes[VV - 1]
        }
        rangeBy(VV) {
          let XV = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            PV = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: XV.column + 1,
              line: XV.line
            };
          if (VV.word) {
            let tV = this.toString(),
              pV = tV.indexOf(VV.word); - 1 !== pV && (XV = this.positionInside(pV, tV), PV = this.positionInside(pV + VV.word.length, tV))
          } else VV.start ? XV = {
            column: VV.start.column,
            line: VV.start.line
          } : VV.index && (XV = this.positionInside(VV.index)), VV.end ? PV = {
            column: VV.end.column,
            line: VV.end.line
          } : "number" === typeof VV.endIndex ? PV = this.positionInside(VV.endIndex) : VV.index && (PV = this.positionInside(VV.index + 1));
          return (PV.line < XV.line || PV.line === XV.line && PV.column <= XV.column) && (PV = {
            column: XV.column + 1,
            line: XV.line
          }), {
            end: PV,
            start: XV
          }
        }
        raw(VV, XV) {
          return (new tV).raw(this, VV, XV)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tV = this,
              pV = !1;
            for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
            for (let VV of XV) VV === this ? pV = !0 : pV ? (this.parent.insertAfter(tV, VV), tV = VV) : this.parent.insertBefore(tV, VV);
            pV || this.remove()
          }
          return this
        }
        root() {
          let VV = this;
          for (; VV.parent && "document" !== VV.parent.type;) VV = VV.parent;
          return VV
        }
        toJSON(VV, XV) {
          let PV = {},
            tV = null == XV;
          XV = XV || new Map;
          let pV = 0;
          for (let fV in this) {
            if (!Object.prototype.hasOwnProperty.call(this, fV)) continue;
            if ("parent" === fV || "proxyCache" === fV) continue;
            let VV = this[fV];
            if (Array.isArray(VV)) PV[fV] = VV.map((VV => "object" === typeof VV && VV.toJSON ? VV.toJSON(null, XV) : VV));
            else if ("object" === typeof VV && VV.toJSON) PV[fV] = VV.toJSON(null, XV);
            else if ("source" === fV) {
              let tV = XV.get(VV.input);
              null == tV && (tV = pV, XV.set(VV.input, pV), pV++), PV[fV] = {
                end: VV.end,
                inputId: tV,
                start: VV.start
              }
            } else PV[fV] = VV
          }
          return tV && (PV.inputs = [...XV.keys()].map((VV => VV.toJSON()))), PV
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pV;
          VV.stringify && (VV = VV.stringify);
          let XV = "";
          return VV(this, (VV => {
            XV += VV
          })), XV
        }
        warn(VV, XV, PV) {
          let tV = {
            node: this
          };
          for (let pV in PV) tV[pV] = PV[pV];
          return VV.warn(XV, tV)
        }
        get proxyOf() {
          return this
        }
      }
      return Et = IV, IV.default = IV, Et
    }

    function Fp() {
      if (Kt) return Ft;
      Kt = 1;
      let VV = Op();
      class XV extends VV {
        constructor(VV) {
          VV && "undefined" !== typeof VV.value && "string" !== typeof VV.value && (VV = {
            ...VV,
            value: String(VV.value)
          }), super(VV), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Ft = XV, XV.default = XV, Ft
    }

    function Kp() {
      if (Wt) return rt;
      Wt = 1;
      return rt = {
        nanoid: function() {
          let VV = "",
            XV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; XV--;) VV += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return VV
        },
        customAlphabet: function(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let PV = "",
              tV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XV;
            for (; tV--;) PV += VV[Math.random() * VV.length | 0];
            return PV
          }
        }
      }, rt
    }

    function rp() {
      if (it) return dt;
      it = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = Tt, {
        existsSync: PV,
        readFileSync: tV
      } = Tt, {
        dirname: pV,
        join: fV
      } = Tt;
      class IV {
        constructor(VV, XV) {
          if (!1 === XV.map) return;
          this.loadAnnotation(VV), this.inline = this.startWith(this.annotation, "data:");
          let PV = XV.map ? XV.map.prev : void 0,
            tV = this.loadMap(XV.from, PV);
          !this.mapFile && XV.from && (this.mapFile = XV.from), this.mapFile && (this.root = pV(this.mapFile)), tV && (this.text = tV)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new VV(this.text)), this.consumerCache
        }
        decodeInline(VV) {
          if (/^data:application\/json;charset=utf-?8,/.test(VV) || /^data:application\/json,/.test(VV)) return decodeURIComponent(VV.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(VV) || /^data:application\/json;base64,/.test(VV)) return XV = VV.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(XV, "base64").toString() : window.atob(XV);
          var XV;
          let PV = VV.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + PV)
        }
        getAnnotationURL(VV) {
          return VV.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(VV) {
          return "object" === typeof VV && ("string" === typeof VV.mappings || "string" === typeof VV._mappings || Array.isArray(VV.sections))
        }
        loadAnnotation(VV) {
          let XV = VV.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!XV) return;
          let PV = VV.lastIndexOf(XV.pop()),
            tV = VV.indexOf("*/", PV);
          PV > -1 && tV > -1 && (this.annotation = this.getAnnotationURL(VV.substring(PV, tV)))
        }
        loadFile(VV) {
          if (this.root = pV(VV), PV(VV)) return this.mapFile = VV, tV(VV, "utf-8").toString().trim()
        }
        loadMap(PV, tV) {
          if (!1 === tV) return !1;
          if (tV) {
            if ("string" === typeof tV) return tV;
            if ("function" !== typeof tV) {
              if (tV instanceof VV) return XV.fromSourceMap(tV).toString();
              if (tV instanceof XV) return tV.toString();
              if (this.isMap(tV)) return JSON.stringify(tV);
              throw new Error("Unsupported previous source map format: " + tV.toString())
            } {
              let VV = tV(PV);
              if (VV) {
                let XV = this.loadFile(VV);
                if (!XV) throw new Error("Unable to load previous source map: " + VV.toString());
                return XV
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let VV = this.annotation;
              return PV && (VV = fV(pV(PV), VV)), this.loadFile(VV)
            }
          }
        }
        startWith(VV, XV) {
          return !!VV && VV.substr(0, XV.length) === XV
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return dt = IV, IV.default = IV, dt
    }

    function Wp() {
      if (ut) return zt;
      ut = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = Tt, {
        fileURLToPath: PV,
        pathToFileURL: tV
      } = Tt, {
        isAbsolute: pV,
        resolve: fV
      } = Tt, {
        nanoid: IV
      } = Kp(), SV = Tt, gV = et(), jV = rp(), ZV = Symbol("fromOffsetCache"), cV = Boolean(VV && XV), bV = Boolean(fV && pV);
      class kV {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === VV || "undefined" === typeof VV || "object" === typeof VV && !VV.toString) throw new Error(`PostCSS received ${VV} instead of CSS string`);
          if (this.css = VV.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, XV.from && (!bV || /^\w+:\/\//.test(XV.from) || pV(XV.from) ? this.file = XV.from : this.file = fV(XV.from)), bV && cV) {
            let VV = new jV(this.css, XV);
            if (VV.text) {
              this.map = VV;
              let XV = VV.consumer().file;
              !this.file && XV && (this.file = this.mapResolve(XV))
            }
          }
          this.file || (this.id = "<input css " + IV(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(VV, XV, PV) {
          let pV, fV, IV, SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (XV && "object" === typeof XV) {
            let VV = XV,
              tV = PV;
            if ("number" === typeof VV.offset) {
              let tV = this.fromOffset(VV.offset);
              XV = tV.line, PV = tV.col
            } else XV = VV.line, PV = VV.column;
            if ("number" === typeof tV.offset) {
              let VV = this.fromOffset(tV.offset);
              fV = VV.line, IV = VV.col
            } else fV = tV.line, IV = tV.column
          } else if (!PV) {
            let VV = this.fromOffset(XV);
            XV = VV.line, PV = VV.col
          }
          let jV = this.origin(XV, PV, fV, IV);
          return pV = jV ? new gV(VV, void 0 === jV.endLine ? jV.line : {
            column: jV.column,
            line: jV.line
          }, void 0 === jV.endLine ? jV.column : {
            column: jV.endColumn,
            line: jV.endLine
          }, jV.source, jV.file, SV.plugin) : new gV(VV, void 0 === fV ? XV : {
            column: PV,
            line: XV
          }, void 0 === fV ? PV : {
            column: IV,
            line: fV
          }, this.css, this.file, SV.plugin), pV.input = {
            column: PV,
            endColumn: IV,
            endLine: fV,
            line: XV,
            source: this.css
          }, this.file && (tV && (pV.input.url = tV(this.file).toString()), pV.input.file = this.file), pV
        }
        fromOffset(VV) {
          let XV, PV;
          if (this[ZV]) PV = this[ZV];
          else {
            let VV = this.css.split("\n");
            PV = new Array(VV.length);
            let XV = 0;
            for (let tV = 0, pV = VV.length; tV < pV; tV++) PV[tV] = XV, XV += VV[tV].length + 1;
            this[ZV] = PV
          }
          XV = PV[PV.length - 1];
          let tV = 0;
          if (VV >= XV) tV = PV.length - 1;
          else {
            let XV, pV = PV.length - 2;
            for (; tV < pV;)
              if (XV = tV + (pV - tV >> 1), VV < PV[XV]) pV = XV - 1;
              else {
                if (!(VV >= PV[XV + 1])) {
                  tV = XV;
                  break
                }
                tV = XV + 1
              }
          }
          return {
            col: VV - PV[tV] + 1,
            line: tV + 1
          }
        }
        mapResolve(VV) {
          return /^\w+:\/\//.test(VV) ? VV : fV(this.map.consumer().sourceRoot || this.map.root || ".", VV)
        }
        origin(VV, XV, fV, IV) {
          if (!this.map) return !1;
          let SV, gV, jV = this.map.consumer(),
            ZV = jV.originalPositionFor({
              column: XV,
              line: VV
            });
          if (!ZV.source) return !1;
          "number" === typeof fV && (SV = jV.originalPositionFor({
            column: IV,
            line: fV
          })), gV = pV(ZV.source) ? tV(ZV.source) : new URL(ZV.source, this.map.consumer().sourceRoot || tV(this.map.mapFile));
          let cV = {
            column: ZV.column,
            endColumn: SV && SV.column,
            endLine: SV && SV.line,
            line: ZV.line,
            url: gV.toString()
          };
          if ("file:" === gV.protocol) {
            if (!PV) throw new Error("file: protocol is not available in this PostCSS build");
            cV.file = PV(gV)
          }
          let bV = jV.sourceContentFor(ZV.source);
          return bV && (cV.source = bV), cV
        }
        toJSON() {
          let VV = {};
          for (let XV of ["hasBOM", "css", "file", "id"]) null != this[XV] && (VV[XV] = this[XV]);
          return this.map && (VV.map = {
            ...this.map
          }, VV.map.consumerCache && (VV.map.consumerCache = void 0)), VV
        }
        get from() {
          return this.file || this.id
        }
      }
      return zt = kV, kV.default = kV, SV && SV.registerInput && SV.registerInput(kV), zt
    }

    function dp() {
      if (Dt) return vt;
      Dt = 1;
      let {
        SourceMapConsumer: VV,
        SourceMapGenerator: XV
      } = Tt, {
        dirname: PV,
        relative: tV,
        resolve: pV,
        sep: fV
      } = Tt, {
        pathToFileURL: IV
      } = Tt, SV = Wp(), gV = Boolean(VV && XV), jV = Boolean(PV && pV && tV && fV);
      return vt = class {
        constructor(VV, XV, PV, tV) {
          this.stringify = VV, this.mapOpts = PV.map || {}, this.root = XV, this.opts = PV, this.css = tV, this.originalCSS = tV, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let VV;
          VV = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let XV = "\n";
          this.css.includes("\r\n") && (XV = "\r\n"), this.css += XV + "/*# sourceMappingURL=" + VV + " */"
        }
        applyPrevMaps() {
          for (let XV of this.previous()) {
            let tV, pV = this.toUrl(this.path(XV.file)),
              fV = XV.root || PV(XV.file);
            !1 === this.mapOpts.sourcesContent ? (tV = new VV(XV.text), tV.sourcesContent && (tV.sourcesContent = null)) : tV = XV.consumer(), this.map.applySourceMap(tV, pV, this.toUrl(this.path(fV)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let VV;
              for (let XV = this.root.nodes.length - 1; XV >= 0; XV--) VV = this.root.nodes[XV], "comment" === VV.type && 0 === VV.text.indexOf("# sourceMappingURL=") && this.root.removeChild(XV)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), jV && gV && this.isMap()) return this.generateMap();
          {
            let VV = "";
            return this.stringify(this.root, (XV => {
              VV += XV
            })), [VV]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let VV = this.previous()[0].consumer();
            VV.file = this.outputFile(), this.map = XV.fromSourceMap(VV, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new XV({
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
          this.css = "", this.map = new XV({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let VV, PV, tV = 1,
            pV = 1,
            fV = "<no source>",
            IV = {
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
          this.stringify(this.root, ((XV, SV, gV) => {
            if (this.css += XV, SV && "end" !== gV && (IV.generated.line = tV, IV.generated.column = pV - 1, SV.source && SV.source.start ? (IV.source = this.sourcePath(SV), IV.original.line = SV.source.start.line, IV.original.column = SV.source.start.column - 1, this.map.addMapping(IV)) : (IV.source = fV, IV.original.line = 1, IV.original.column = 0, this.map.addMapping(IV))), VV = XV.match(/\n/g), VV ? (tV += VV.length, PV = XV.lastIndexOf("\n"), pV = XV.length - PV) : pV += XV.length, SV && "start" !== gV) {
              let VV = SV.parent || {
                raws: {}
              };
              ("decl" === SV.type || "atrule" === SV.type && !SV.nodes) && SV === VV.last && !VV.raws.semicolon || (SV.source && SV.source.end ? (IV.source = this.sourcePath(SV), IV.original.line = SV.source.end.line, IV.original.column = SV.source.end.column - 1, IV.generated.line = tV, IV.generated.column = pV - 2, this.map.addMapping(IV)) : (IV.source = fV, IV.original.line = 1, IV.original.column = 0, IV.generated.line = tV, IV.generated.column = pV - 1, this.map.addMapping(IV)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((VV => VV.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let VV = this.mapOpts.annotation;
          return ("undefined" === typeof VV || !0 === VV) && (!this.previous().length || this.previous().some((VV => VV.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((VV => VV.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(VV) {
          if (this.mapOpts.absolute) return VV;
          if (60 === VV.charCodeAt(0)) return VV;
          if (/^\w+:\/\//.test(VV)) return VV;
          let XV = this.memoizedPaths.get(VV);
          if (XV) return XV;
          let fV = this.opts.to ? PV(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (fV = PV(pV(fV, this.mapOpts.annotation)));
          let IV = tV(fV, VV);
          return this.memoizedPaths.set(VV, IV), IV
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((VV => {
              if (VV.source && VV.source.input.map) {
                let XV = VV.source.input.map;
                this.previousMaps.includes(XV) || this.previousMaps.push(XV)
              }
            }));
            else {
              let VV = new SV(this.originalCSS, this.opts);
              VV.map && this.previousMaps.push(VV.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let VV = {};
          if (this.root) this.root.walk((XV => {
            if (XV.source) {
              let PV = XV.source.input.from;
              if (PV && !VV[PV]) {
                VV[PV] = !0;
                let tV = this.usesFileUrls ? this.toFileUrl(PV) : this.toUrl(this.path(PV));
                this.map.setSourceContent(tV, XV.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let VV = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(VV, this.css)
          }
        }
        sourcePath(VV) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(VV.source.input.from) : this.toUrl(this.path(VV.source.input.from))
        }
        toBase64(VV) {
          return Buffer ? Buffer.from(VV).toString("base64") : window.btoa(unescape(encodeURIComponent(VV)))
        }
        toFileUrl(VV) {
          let XV = this.memoizedFileURLs.get(VV);
          if (XV) return XV;
          if (IV) {
            let XV = IV(VV).toString();
            return this.memoizedFileURLs.set(VV, XV), XV
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(VV) {
          let XV = this.memoizedURLs.get(VV);
          if (XV) return XV;
          "\\" === fV && (VV = VV.replace(/\\/g, "/"));
          let PV = encodeURI(VV).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(VV, PV), PV
        }
      }
    }

    function ap() {
      if (Qt) return Bt;
      Qt = 1;
      let VV = Op();
      class XV extends VV {
        constructor(VV) {
          super(VV), this.type = "comment"
        }
      }
      return Bt = XV, XV.default = XV, Bt
    }

    function ip() {
      if (ht) return ot;
      ht = 1;
      let VV, XV, PV, tV, {
          isClean: pV,
          my: fV
        } = Cp(),
        IV = Fp(),
        SV = ap(),
        gV = Op();

      function jV(VV) {
        return VV.map((VV => (VV.nodes && (VV.nodes = jV(VV.nodes)), delete VV.source, VV)))
      }

      function ZV(VV) {
        if (VV[pV] = !1, VV.proxyOf.nodes)
          for (let XV of VV.proxyOf.nodes) ZV(XV)
      }
      class cV extends gV {
        append() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          for (let tV of XV) {
            let VV = this.normalize(tV, this.last);
            for (let XV of VV) this.proxyOf.nodes.push(XV)
          }
          return this.markDirty(), this
        }
        cleanRaws(VV) {
          if (super.cleanRaws(VV), this.nodes)
            for (let XV of this.nodes) XV.cleanRaws(VV)
        }
        each(VV) {
          if (!this.proxyOf.nodes) return;
          let XV, PV, tV = this.getIterator();
          for (; this.indexes[tV] < this.proxyOf.nodes.length && (XV = this.indexes[tV], PV = VV(this.proxyOf.nodes[XV], XV), !1 !== PV);) this.indexes[tV] += 1;
          return delete this.indexes[tV], PV
        }
        every(VV) {
          return this.nodes.every(VV)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let VV = this.lastEach;
          return this.indexes[VV] = 0, VV
        }
        getProxyProcessor() {
          return {
            get: (VV, XV) => "proxyOf" === XV ? VV : VV[XV] ? "each" === XV || "string" === typeof XV && XV.startsWith("walk") ? function() {
              for (var PV = arguments.length, tV = new Array(PV), pV = 0; pV < PV; pV++) tV[pV] = arguments[pV];
              return VV[XV](...tV.map((VV => "function" === typeof VV ? (XV, PV) => VV(XV.toProxy(), PV) : VV)))
            } : "every" === XV || "some" === XV ? PV => VV[XV]((function(VV) {
              for (var XV = arguments.length, tV = new Array(XV > 1 ? XV - 1 : 0), pV = 1; pV < XV; pV++) tV[pV - 1] = arguments[pV];
              return PV(VV.toProxy(), ...tV)
            })) : "root" === XV ? () => VV.root().toProxy() : "nodes" === XV ? VV.nodes.map((VV => VV.toProxy())) : "first" === XV || "last" === XV ? VV[XV].toProxy() : VV[XV] : VV[XV],
            set: (VV, XV, PV) => (VV[XV] === PV || (VV[XV] = PV, "name" !== XV && "params" !== XV && "selector" !== XV || VV.markDirty()), !0)
          }
        }
        index(VV) {
          return "number" === typeof VV ? VV : (VV.proxyOf && (VV = VV.proxyOf), this.proxyOf.nodes.indexOf(VV))
        }
        insertAfter(VV, XV) {
          let PV, tV = this.index(VV),
            pV = this.normalize(XV, this.proxyOf.nodes[tV]).reverse();
          tV = this.index(VV);
          for (let fV of pV) this.proxyOf.nodes.splice(tV + 1, 0, fV);
          for (let fV in this.indexes) PV = this.indexes[fV], tV < PV && (this.indexes[fV] = PV + pV.length);
          return this.markDirty(), this
        }
        insertBefore(VV, XV) {
          let PV, tV = this.index(VV),
            pV = 0 === tV && "prepend",
            fV = this.normalize(XV, this.proxyOf.nodes[tV], pV).reverse();
          tV = this.index(VV);
          for (let IV of fV) this.proxyOf.nodes.splice(tV, 0, IV);
          for (let IV in this.indexes) PV = this.indexes[IV], tV <= PV && (this.indexes[IV] = PV + fV.length);
          return this.markDirty(), this
        }
        normalize(tV, gV) {
          if ("string" === typeof tV) tV = jV(VV(tV).nodes);
          else if ("undefined" === typeof tV) tV = [];
          else if (Array.isArray(tV)) {
            tV = tV.slice(0);
            for (let VV of tV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if ("root" === tV.type && "document" !== this.type) {
            tV = tV.nodes.slice(0);
            for (let VV of tV) VV.parent && VV.parent.removeChild(VV, "ignore")
          } else if (tV.type) tV = [tV];
          else if (tV.prop) {
            if ("undefined" === typeof tV.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tV.value && (tV.value = String(tV.value)), tV = [new IV(tV)]
          } else if (tV.selector) tV = [new XV(tV)];
          else if (tV.name) tV = [new PV(tV)];
          else {
            if (!tV.text) throw new Error("Unknown node type in node creation");
            tV = [new SV(tV)]
          }
          return tV.map((VV => (VV[fV] || cV.rebuild(VV), (VV = VV.proxyOf).parent && VV.parent.removeChild(VV), VV[pV] && ZV(VV), "undefined" === typeof VV.raws.before && gV && "undefined" !== typeof gV.raws.before && (VV.raws.before = gV.raws.before.replace(/\S/g, "")), VV.parent = this.proxyOf, VV)))
        }
        prepend() {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          XV = XV.reverse();
          for (let tV of XV) {
            let VV = this.normalize(tV, this.first, "prepend").reverse();
            for (let XV of VV) this.proxyOf.nodes.unshift(XV);
            for (let XV in this.indexes) this.indexes[XV] = this.indexes[XV] + VV.length
          }
          return this.markDirty(), this
        }
        push(VV) {
          return VV.parent = this, this.proxyOf.nodes.push(VV), this
        }
        removeAll() {
          for (let VV of this.proxyOf.nodes) VV.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(VV) {
          let XV;
          VV = this.index(VV), this.proxyOf.nodes[VV].parent = void 0, this.proxyOf.nodes.splice(VV, 1);
          for (let PV in this.indexes) XV = this.indexes[PV], XV >= VV && (this.indexes[PV] = XV - 1);
          return this.markDirty(), this
        }
        replaceValues(VV, XV, PV) {
          return PV || (PV = XV, XV = {}), this.walkDecls((tV => {
            XV.props && !XV.props.includes(tV.prop) || XV.fast && !tV.value.includes(XV.fast) || (tV.value = tV.value.replace(VV, PV))
          })), this.markDirty(), this
        }
        some(VV) {
          return this.nodes.some(VV)
        }
        walk(VV) {
          return this.each(((XV, PV) => {
            let tV;
            try {
              tV = VV(XV, PV)
            } catch (pV) {
              throw XV.addToError(pV)
            }
            return !1 !== tV && XV.walk && (tV = XV.walk(VV)), tV
          }))
        }
        walkAtRules(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("atrule" === PV.type && VV.test(PV.name)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("atrule" === PV.type && PV.name === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("atrule" === VV.type) return XV(VV, PV)
          })))
        }
        walkComments(VV) {
          return this.walk(((XV, PV) => {
            if ("comment" === XV.type) return VV(XV, PV)
          }))
        }
        walkDecls(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("decl" === PV.type && VV.test(PV.prop)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("decl" === PV.type && PV.prop === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("decl" === VV.type) return XV(VV, PV)
          })))
        }
        walkRules(VV, XV) {
          return XV ? VV instanceof RegExp ? this.walk(((PV, tV) => {
            if ("rule" === PV.type && VV.test(PV.selector)) return XV(PV, tV)
          })) : this.walk(((PV, tV) => {
            if ("rule" === PV.type && PV.selector === VV) return XV(PV, tV)
          })) : (XV = VV, this.walk(((VV, PV) => {
            if ("rule" === VV.type) return XV(VV, PV)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return cV.registerParse = XV => {
        VV = XV
      }, cV.registerRule = VV => {
        XV = VV
      }, cV.registerAtRule = VV => {
        PV = VV
      }, cV.registerRoot = VV => {
        tV = VV
      }, ot = cV, cV.default = cV, cV.rebuild = VV => {
        "atrule" === VV.type ? Object.setPrototypeOf(VV, PV.prototype) : "rule" === VV.type ? Object.setPrototypeOf(VV, XV.prototype) : "decl" === VV.type ? Object.setPrototypeOf(VV, IV.prototype) : "comment" === VV.type ? Object.setPrototypeOf(VV, SV.prototype) : "root" === VV.type && Object.setPrototypeOf(VV, tV.prototype), VV[fV] = !0, VV.nodes && VV.nodes.forEach((VV => {
          cV.rebuild(VV)
        }))
      }, ot
    }

    function zp() {
      if (Gt) return qt;
      Gt = 1;
      let VV, XV, PV = ip();
      class tV extends PV {
        constructor(VV) {
          super({
            type: "document",
            ...VV
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new XV, this, PV).stringify()
        }
      }
      return tV.registerLazyResult = XV => {
        VV = XV
      }, tV.registerProcessor = VV => {
        XV = VV
      }, qt = tV, tV.default = tV, qt
    }

    function vp() {
      if (Nt) return Jt;
      Nt = 1;
      let VV = {};
      return Jt = function(XV) {
        VV[XV] || (VV[XV] = !0, "undefined" !== typeof console && console.warn && console.warn(XV))
      }
    }

    function Dp() {
      if (Mt) return Rt;
      Mt = 1;
      class VV {
        constructor(VV) {
          let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = VV, XV.node && XV.node.source) {
            let VV = XV.node.rangeBy(XV);
            this.line = VV.start.line, this.column = VV.start.column, this.endLine = VV.end.line, this.endColumn = VV.end.column
          }
          for (let PV in XV) this[PV] = XV[PV]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Rt = VV, VV.default = VV, Rt
    }

    function Bp() {
      if (yt) return At;
      yt = 1;
      let VV = Dp();
      class XV {
        constructor(VV, XV, PV) {
          this.processor = VV, this.messages = [], this.root = XV, this.opts = PV, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(XV) {
          let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          PV.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (PV.plugin = this.lastPlugin.postcssPlugin);
          let tV = new VV(XV, PV);
          return this.messages.push(tV), tV
        }
        warnings() {
          return this.messages.filter((VV => "warning" === VV.type))
        }
        get content() {
          return this.css
        }
      }
      return At = XV, XV.default = XV, At
    }

    function Qp() {
      if (Vp) return mt;
      Vp = 1;
      let VV = ip();
      class XV extends VV {
        constructor(VV) {
          super(VV), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return mt = XV, XV.default = XV, VV.registerAtRule(XV), mt
    }

    function op() {
      if (Pp) return Xp;
      Pp = 1;
      let VV, XV, PV = ip();
      class tV extends PV {
        constructor(VV) {
          super(VV), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(VV, XV, PV) {
          let tV = super.normalize(VV);
          if (XV)
            if ("prepend" === PV) this.nodes.length > 1 ? XV.raws.before = this.nodes[1].raws.before : delete XV.raws.before;
            else if (this.first !== XV)
            for (let pV of tV) pV.raws.before = XV.raws.before;
          return tV
        }
        removeChild(VV, XV) {
          let PV = this.index(VV);
          return !XV && 0 === PV && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[PV].raws.before), super.removeChild(VV)
        }
        toResult() {
          let PV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new VV(new XV, this, PV).stringify()
        }
      }
      return tV.registerLazyResult = XV => {
        VV = XV
      }, tV.registerProcessor = VV => {
        XV = VV
      }, Xp = tV, tV.default = tV, PV.registerRoot(tV), Xp
    }

    function hp() {
      if (pp) return tp;
      pp = 1;
      let VV = {
        comma: XV => VV.split(XV, [","], !0),
        space: XV => VV.split(XV, [" ", "\n", "\t"]),
        split(VV, XV, PV) {
          let tV = [],
            pV = "",
            fV = !1,
            IV = 0,
            SV = !1,
            gV = "",
            jV = !1;
          for (let ZV of VV) jV ? jV = !1 : "\\" === ZV ? jV = !0 : SV ? ZV === gV && (SV = !1) : '"' === ZV || "'" === ZV ? (SV = !0, gV = ZV) : "(" === ZV ? IV += 1 : ")" === ZV ? IV > 0 && (IV -= 1) : 0 === IV && XV.includes(ZV) && (fV = !0), fV ? ("" !== pV && tV.push(pV.trim()), pV = "", fV = !1) : pV += ZV;
          return (PV || "" !== pV) && tV.push(pV.trim()), tV
        }
      };
      return tp = VV, VV.default = VV, tp
    }

    function qp() {
      if (Ip) return fp;
      Ip = 1;
      let VV = ip(),
        XV = hp();
      class PV extends VV {
        constructor(VV) {
          super(VV), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return XV.comma(this.selector)
        }
        set selectors(VV) {
          let XV = this.selector ? this.selector.match(/,\s*/) : null,
            PV = XV ? XV[0] : "," + this.raw("between", "beforeOpen");
          this.selector = VV.join(PV)
        }
      }
      return fp = PV, PV.default = PV, VV.registerRule(PV), fp
    }

    function Gp() {
      if (gp) return Sp;
      gp = 1;
      let VV = Fp(),
        XV = function() {
          if (Ht) return xt;
          Ht = 1;
          const VV = "'".charCodeAt(0),
            XV = '"'.charCodeAt(0),
            PV = "\\".charCodeAt(0),
            tV = "/".charCodeAt(0),
            pV = "\n".charCodeAt(0),
            fV = " ".charCodeAt(0),
            IV = "\f".charCodeAt(0),
            SV = "\t".charCodeAt(0),
            gV = "\r".charCodeAt(0),
            jV = "[".charCodeAt(0),
            ZV = "]".charCodeAt(0),
            cV = "(".charCodeAt(0),
            bV = ")".charCodeAt(0),
            kV = "{".charCodeAt(0),
            LV = "}".charCodeAt(0),
            TV = ";".charCodeAt(0),
            wV = "*".charCodeAt(0),
            nV = ":".charCodeAt(0),
            eV = "@".charCodeAt(0),
            sV = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YV = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            UV = /.[\r\n"'(/\\]/,
            CV = /[\da-f]/i;
          return xt = function(lV) {
            let EV, OV, FV, KV, rV, WV, dV, aV, iV, zV, uV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              vV = lV.css.valueOf(),
              DV = uV.ignoreErrors,
              BV = vV.length,
              QV = 0,
              oV = [],
              hV = [];

            function qV(VV) {
              throw lV.error("Unclosed " + VV, QV)
            }
            return {
              back: function(VV) {
                hV.push(VV)
              },
              endOfFile: function() {
                return 0 === hV.length && QV >= BV
              },
              nextToken: function(lV) {
                if (hV.length) return hV.pop();
                if (QV >= BV) return;
                let uV = !!lV && lV.ignoreUnclosed;
                switch (EV = vV.charCodeAt(QV), EV) {
                  case pV:
                  case fV:
                  case SV:
                  case gV:
                  case IV:
                    OV = QV;
                    do {
                      OV += 1, EV = vV.charCodeAt(OV)
                    } while (EV === fV || EV === pV || EV === SV || EV === gV || EV === IV);
                    zV = ["space", vV.slice(QV, OV)], QV = OV - 1;
                    break;
                  case jV:
                  case ZV:
                  case kV:
                  case LV:
                  case nV:
                  case TV:
                  case bV: {
                    let VV = String.fromCharCode(EV);
                    zV = [VV, VV, QV];
                    break
                  }
                  case cV:
                    if (aV = oV.length ? oV.pop()[1] : "", iV = vV.charCodeAt(QV + 1), "url" === aV && iV !== VV && iV !== XV && iV !== fV && iV !== pV && iV !== SV && iV !== IV && iV !== gV) {
                      OV = QV;
                      do {
                        if (WV = !1, OV = vV.indexOf(")", OV + 1), -1 === OV) {
                          if (DV || uV) {
                            OV = QV;
                            break
                          }
                          qV("bracket")
                        }
                        for (dV = OV; vV.charCodeAt(dV - 1) === PV;) dV -= 1, WV = !WV
                      } while (WV);
                      zV = ["brackets", vV.slice(QV, OV + 1), QV, OV], QV = OV
                    } else OV = vV.indexOf(")", QV + 1), KV = vV.slice(QV, OV + 1), -1 === OV || UV.test(KV) ? zV = ["(", "(", QV] : (zV = ["brackets", KV, QV, OV], QV = OV);
                    break;
                  case VV:
                  case XV:
                    FV = EV === VV ? "'" : '"', OV = QV;
                    do {
                      if (WV = !1, OV = vV.indexOf(FV, OV + 1), -1 === OV) {
                        if (DV || uV) {
                          OV = QV + 1;
                          break
                        }
                        qV("string")
                      }
                      for (dV = OV; vV.charCodeAt(dV - 1) === PV;) dV -= 1, WV = !WV
                    } while (WV);
                    zV = ["string", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  case eV:
                    sV.lastIndex = QV + 1, sV.test(vV), OV = 0 === sV.lastIndex ? vV.length - 1 : sV.lastIndex - 2, zV = ["at-word", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  case PV:
                    for (OV = QV, rV = !0; vV.charCodeAt(OV + 1) === PV;) OV += 1, rV = !rV;
                    if (EV = vV.charCodeAt(OV + 1), rV && EV !== tV && EV !== fV && EV !== pV && EV !== SV && EV !== gV && EV !== IV && (OV += 1, CV.test(vV.charAt(OV)))) {
                      for (; CV.test(vV.charAt(OV + 1));) OV += 1;
                      vV.charCodeAt(OV + 1) === fV && (OV += 1)
                    }
                    zV = ["word", vV.slice(QV, OV + 1), QV, OV], QV = OV;
                    break;
                  default:
                    EV === tV && vV.charCodeAt(QV + 1) === wV ? (OV = vV.indexOf("*/", QV + 2) + 1, 0 === OV && (DV || uV ? OV = vV.length : qV("comment")), zV = ["comment", vV.slice(QV, OV + 1), QV, OV], QV = OV) : (YV.lastIndex = QV + 1, YV.test(vV), OV = 0 === YV.lastIndex ? vV.length - 1 : YV.lastIndex - 2, zV = ["word", vV.slice(QV, OV + 1), QV, OV], oV.push(zV), QV = OV)
                }
                return QV++, zV
              },
              position: function() {
                return QV
              }
            }
          }, xt
        }(),
        PV = ap(),
        tV = Qp(),
        pV = op(),
        fV = qp();
      const IV = {
        empty: !0,
        space: !0
      };
      return Sp = class {
        constructor(VV) {
          this.input = VV, this.root = new pV, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: VV,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(VV) {
          let XV, PV, pV, fV = new tV;
          fV.name = VV[1].slice(1), "" === fV.name && this.unnamedAtrule(fV, VV), this.init(fV, VV[2]);
          let IV = !1,
            SV = !1,
            gV = [],
            jV = [];
          for (; !this.tokenizer.endOfFile();) {
            if (XV = (VV = this.tokenizer.nextToken())[0], "(" === XV || "[" === XV ? jV.push("(" === XV ? ")" : "]") : "{" === XV && jV.length > 0 ? jV.push("}") : XV === jV[jV.length - 1] && jV.pop(), 0 === jV.length) {
              if (";" === XV) {
                fV.source.end = this.jU(VV[2]), fV.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === XV) {
                SV = !0;
                break
              }
              if ("}" === XV) {
                if (gV.length > 0) {
                  for (pV = gV.length - 1, PV = gV[pV]; PV && "space" === PV[0];) PV = gV[--pV];
                  PV && (fV.source.end = this.jU(PV[3] || PV[2]), fV.source.end.offset++)
                }
                this.end(VV);
                break
              }
              gV.push(VV)
            } else gV.push(VV);
            if (this.tokenizer.endOfFile()) {
              IV = !0;
              break
            }
          }
          fV.raws.between = this.spacesAndCommentsFromEnd(gV), gV.length ? (fV.raws.afterName = this.spacesAndCommentsFromStart(gV), this.raw(fV, "params", gV), IV && (VV = gV[gV.length - 1], fV.source.end = this.jU(VV[3] || VV[2]), fV.source.end.offset++, this.spaces = fV.raws.between, fV.raws.between = "")) : (fV.raws.afterName = "", fV.params = ""), SV && (fV.nodes = [], this.current = fV)
        }
        checkMissedSemicolon(VV) {
          let XV = this.colon(VV);
          if (!1 === XV) return;
          let PV, tV = 0;
          for (let pV = XV - 1; pV >= 0 && (PV = VV[pV], "space" === PV[0] || (tV += 1, 2 !== tV)); pV--);
          throw this.input.error("Missed semicolon", "word" === PV[0] ? PV[3] + 1 : PV[2])
        }
        colon(VV) {
          let XV, PV, tV, pV = 0;
          for (let [fV, IV] of VV.entries()) {
            if (XV = IV, PV = XV[0], "(" === PV && (pV += 1), ")" === PV && (pV -= 1), 0 === pV && ":" === PV) {
              if (tV) {
                if ("word" === tV[0] && "progid" === tV[1]) continue;
                return fV
              }
              this.doubleColon(XV)
            }
            tV = XV
          }
          return !1
        }
        comment(VV) {
          let XV = new PV;
          this.init(XV, VV[2]), XV.source.end = this.jU(VV[3] || VV[2]), XV.source.end.offset++;
          let tV = VV[1].slice(2, -2);
          if (/^\s*$/.test(tV)) XV.text = "", XV.raws.left = tV, XV.raws.right = "";
          else {
            let VV = tV.match(/^(\s*)([^]*\S)(\s*)$/);
            XV.text = VV[2], XV.raws.left = VV[1], XV.raws.right = VV[3]
          }
        }
        createTokenizer() {
          this.tokenizer = XV(this.input)
        }
        decl(XV, PV) {
          let tV = new VV;
          this.init(tV, XV[0][2]);
          let pV, fV = XV[XV.length - 1];
          for (";" === fV[0] && (this.semicolon = !0, XV.pop()), tV.source.end = this.jU(fV[3] || fV[2] || function(VV) {
              for (let XV = VV.length - 1; XV >= 0; XV--) {
                let PV = VV[XV],
                  tV = PV[3] || PV[2];
                if (tV) return tV
              }
            }(XV)), tV.source.end.offset++;
            "word" !== XV[0][0];) 1 === XV.length && this.unknownWord(XV), tV.raws.before += XV.shift()[1];
          for (tV.source.start = this.jU(XV[0][2]), tV.prop = ""; XV.length;) {
            let VV = XV[0][0];
            if (":" === VV || "space" === VV || "comment" === VV) break;
            tV.prop += XV.shift()[1]
          }
          for (tV.raws.between = ""; XV.length;) {
            if (pV = XV.shift(), ":" === pV[0]) {
              tV.raws.between += pV[1];
              break
            }
            "word" === pV[0] && /\w/.test(pV[1]) && this.unknownWord([pV]), tV.raws.between += pV[1]
          }
          "_" !== tV.prop[0] && "*" !== tV.prop[0] || (tV.raws.before += tV.prop[0], tV.prop = tV.prop.slice(1));
          let IV, SV = [];
          for (; XV.length && (IV = XV[0][0], "space" === IV || "comment" === IV);) SV.push(XV.shift());
          this.precheckMissedSemicolon(XV);
          for (let VV = XV.length - 1; VV >= 0; VV--) {
            if (pV = XV[VV], "!important" === pV[1].toLowerCase()) {
              tV.important = !0;
              let PV = this.stringFrom(XV, VV);
              PV = this.spacesFromEnd(XV) + PV, " !important" !== PV && (tV.raws.important = PV);
              break
            }
            if ("important" === pV[1].toLowerCase()) {
              let PV = XV.slice(0),
                pV = "";
              for (let XV = VV; XV > 0; XV--) {
                let VV = PV[XV][0];
                if (0 === pV.trim().indexOf("!") && "space" !== VV) break;
                pV = PV.pop()[1] + pV
              }
              0 === pV.trim().indexOf("!") && (tV.important = !0, tV.raws.important = pV, XV = PV)
            }
            if ("space" !== pV[0] && "comment" !== pV[0]) break
          }
          XV.some((VV => "space" !== VV[0] && "comment" !== VV[0])) && (tV.raws.between += SV.map((VV => VV[1])).join(""), SV = []), this.raw(tV, "value", SV.concat(XV), PV), tV.value.includes(":") && !PV && this.checkMissedSemicolon(XV)
        }
        doubleColon(VV) {
          throw this.input.error("Double colon", {
            offset: VV[2]
          }, {
            offset: VV[2] + VV[1].length
          })
        }
        emptyRule(VV) {
          let XV = new fV;
          this.init(XV, VV[2]), XV.selector = "", XV.raws.between = "", this.current = XV
        }
        end(VV) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.jU(VV[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(VV)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.jU(this.tokenizer.position())
        }
        freeSemicolon(VV) {
          if (this.spaces += VV[1], this.current.nodes) {
            let VV = this.current.nodes[this.current.nodes.length - 1];
            VV && "rule" === VV.type && !VV.raws.ownSemicolon && (VV.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        jU(VV) {
          let XV = this.input.fromOffset(VV);
          return {
            column: XV.col,
            line: XV.line,
            offset: VV
          }
        }
        init(VV, XV) {
          this.current.push(VV), VV.source = {
            input: this.input,
            start: this.jU(XV)
          }, VV.raws.before = this.spaces, this.spaces = "", "comment" !== VV.type && (this.semicolon = !1)
        }
        other(VV) {
          let XV = !1,
            PV = null,
            tV = !1,
            pV = null,
            fV = [],
            IV = VV[1].startsWith("--"),
            SV = [],
            gV = VV;
          for (; gV;) {
            if (PV = gV[0], SV.push(gV), "(" === PV || "[" === PV) pV || (pV = gV), fV.push("(" === PV ? ")" : "]");
            else if (IV && tV && "{" === PV) pV || (pV = gV), fV.push("}");
            else if (0 === fV.length) {
              if (";" === PV) {
                if (tV) return void this.decl(SV, IV);
                break
              }
              if ("{" === PV) return void this.rule(SV);
              if ("}" === PV) {
                this.tokenizer.back(SV.pop()), XV = !0;
                break
              }
              ":" === PV && (tV = !0)
            } else PV === fV[fV.length - 1] && (fV.pop(), 0 === fV.length && (pV = null));
            gV = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (XV = !0), fV.length > 0 && this.unclosedBracket(pV), XV && tV) {
            if (!IV)
              for (; SV.length && (gV = SV[SV.length - 1][0], "space" === gV || "comment" === gV);) this.tokenizer.back(SV.pop());
            this.decl(SV, IV)
          } else this.unknownWord(SV)
        }
        parse() {
          let VV;
          for (; !this.tokenizer.endOfFile();) switch (VV = this.tokenizer.nextToken(), VV[0]) {
            case "space":
              this.spaces += VV[1];
              break;
            case ";":
              this.freeSemicolon(VV);
              break;
            case "}":
              this.end(VV);
              break;
            case "comment":
              this.comment(VV);
              break;
            case "at-word":
              this.atrule(VV);
              break;
            case "{":
              this.emptyRule(VV);
              break;
            default:
              this.other(VV)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(VV, XV, PV, tV) {
          let pV, fV, SV, gV, jV = PV.length,
            ZV = "",
            cV = !0;
          for (let bV = 0; bV < jV; bV += 1) pV = PV[bV], fV = pV[0], "space" !== fV || bV !== jV - 1 || tV ? "comment" === fV ? (gV = PV[bV - 1] ? PV[bV - 1][0] : "empty", SV = PV[bV + 1] ? PV[bV + 1][0] : "empty", IV[gV] || IV[SV] || "," === ZV.slice(-1) ? cV = !1 : ZV += pV[1]) : ZV += pV[1] : cV = !1;
          if (!cV) {
            let tV = PV.reduce(((VV, XV) => VV + XV[1]), "");
            VV.raws[XV] = {
              raw: tV,
              value: ZV
            }
          }
          VV[XV] = ZV
        }
        rule(VV) {
          VV.pop();
          let XV = new fV;
          this.init(XV, VV[0][2]), XV.raws.between = this.spacesAndCommentsFromEnd(VV), this.raw(XV, "selector", VV), this.current = XV
        }
        spacesAndCommentsFromEnd(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[VV.length - 1][0], "space" === XV || "comment" === XV);) PV = VV.pop()[1] + PV;
          return PV
        }
        spacesAndCommentsFromStart(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[0][0], "space" === XV || "comment" === XV);) PV += VV.shift()[1];
          return PV
        }
        spacesFromEnd(VV) {
          let XV, PV = "";
          for (; VV.length && (XV = VV[VV.length - 1][0], "space" === XV);) PV = VV.pop()[1] + PV;
          return PV
        }
        stringFrom(VV, XV) {
          let PV = "";
          for (let tV = XV; tV < VV.length; tV++) PV += VV[tV][1];
          return VV.splice(XV, VV.length - XV), PV
        }
        unclosedBlock() {
          let VV = this.current.source.start;
          throw this.input.error("Unclosed block", VV.line, VV.column)
        }
        unclosedBracket(VV) {
          throw this.input.error("Unclosed bracket", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unexpectedClose(VV) {
          throw this.input.error("Unexpected }", {
            offset: VV[2]
          }, {
            offset: VV[2] + 1
          })
        }
        unknownWord(VV) {
          throw this.input.error("Unknown word", {
            offset: VV[0][2]
          }, {
            offset: VV[0][2] + VV[0][1].length
          })
        }
        unnamedAtrule(VV, XV) {
          throw this.input.error("At-rule without name", {
            offset: XV[2]
          }, {
            offset: XV[2] + XV[1].length
          })
        }
      }
    }

    function Jp() {
      if (Zp) return jp;
      Zp = 1;
      let VV = ip(),
        XV = Gp(),
        PV = Wp();

      function tV(VV, tV) {
        let pV = new PV(VV, tV),
          fV = new XV(pV);
        try {
          fV.parse()
        } catch (IV) {
          throw IV
        }
        return fV.root
      }
      return jp = tV, tV.default = tV, VV.registerParse(tV), jp
    }

    function Np() {
      if (bp) return cp;
      bp = 1;
      let {
        isClean: VV,
        my: XV
      } = Cp(), PV = dp(), tV = Ep(), pV = ip(), fV = zp(), IV = (vp(), Bp()), SV = Jp(), gV = op();
      const jV = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        ZV = {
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
        cV = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function bV(VV) {
        return "object" === typeof VV && "function" === typeof VV.then
      }

      function kV(VV) {
        let XV = !1,
          PV = jV[VV.type];
        return "decl" === VV.type ? XV = VV.prop.toLowerCase() : "atrule" === VV.type && (XV = VV.name.toLowerCase()), XV && VV.append ? [PV, PV + "-" + XV, 0, PV + "Exit", PV + "Exit-" + XV] : XV ? [PV, PV + "-" + XV, PV + "Exit", PV + "Exit-" + XV] : VV.append ? [PV, 0, PV + "Exit"] : [PV, PV + "Exit"]
      }

      function LV(VV) {
        let XV;
        return XV = "document" === VV.type ? ["Document", 0, "DocumentExit"] : "root" === VV.type ? ["Root", 0, "RootExit"] : kV(VV), {
          eventIndex: 0,
          events: XV,
          iterator: 0,
          node: VV,
          visitorIndex: 0,
          visitors: []
        }
      }

      function TV(XV) {
        return XV[VV] = !1, XV.nodes && XV.nodes.forEach((VV => TV(VV))), XV
      }
      let wV = {};
      class nV {
        constructor(VV, PV, tV) {
          let fV;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof PV || null === PV || "root" !== PV.type && "document" !== PV.type)
            if (PV instanceof nV || PV instanceof IV) fV = TV(PV.root), PV.map && ("undefined" === typeof tV.map && (tV.map = {}), tV.map.inline || (tV.map.inline = !1), tV.map.prev = PV.map);
            else {
              let VV = SV;
              tV.syntax && (VV = tV.syntax.parse), tV.parser && (VV = tV.parser), VV.parse && (VV = VV.parse);
              try {
                fV = VV(PV, tV)
              } catch (gV) {
                this.processed = !0, this.error = gV
              }
              fV && !fV[XV] && pV.rebuild(fV)
            }
          else fV = TV(PV);
          this.result = new IV(VV, fV, tV), this.helpers = {
            ...wV,
            postcss: wV,
            result: this.result
          }, this.plugins = this.processor.plugins.map((VV => "object" === typeof VV && VV.prepare ? {
            ...VV,
            ...VV.prepare(this.result)
          } : VV))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (VV) {
          return this.async().catch(VV)
        } finally(VV) {
          return this.async().then(VV, VV)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(VV, XV) {
          let PV = this.result.lastPlugin;
          try {
            XV && XV.addToError(VV), this.error = VV, "CssSyntaxError" !== VV.name || VV.plugin ? PV.postcssVersion : (VV.plugin = PV.postcssPlugin, VV.setMessage())
          } catch (tV) {
            console && console.error && console.error(tV)
          }
          return VV
        }
        prepareVisitors() {
          this.listeners = {};
          let VV = (VV, XV, PV) => {
            this.listeners[XV] || (this.listeners[XV] = []), this.listeners[XV].push([VV, PV])
          };
          for (let XV of this.plugins)
            if ("object" === typeof XV)
              for (let PV in XV) {
                if (!ZV[PV] && /^[A-Z]/.test(PV)) throw new Error(`Unknown event ${PV} in ${XV.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!cV[PV])
                  if ("object" === typeof XV[PV])
                    for (let tV in XV[PV]) VV(XV, "*" === tV ? PV : PV + "-" + tV.toLowerCase(), XV[PV][tV]);
                  else "function" === typeof XV[PV] && VV(XV, PV, XV[PV])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let VV = 0; VV < this.plugins.length; VV++) {
            let PV = this.plugins[VV],
              tV = this.runOnRoot(PV);
            if (bV(tV)) try {
              await tV
            } catch (XV) {
              throw this.handleError(XV)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let XV = this.result.root;
            for (; !XV[VV];) {
              XV[VV] = !0;
              let tV = [LV(XV)];
              for (; tV.length > 0;) {
                let VV = this.visitTick(tV);
                if (bV(VV)) try {
                  await VV
                } catch (PV) {
                  let VV = tV[tV.length - 1].node;
                  throw this.handleError(PV, VV)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [VV, tV] of this.listeners.OnceExit) {
                this.result.lastPlugin = VV;
                try {
                  if ("document" === XV.type) {
                    let VV = XV.nodes.map((VV => tV(VV, this.helpers)));
                    await Promise.all(VV)
                  } else await tV(XV, this.helpers)
                } catch (PV) {
                  throw this.handleError(PV)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(VV) {
          this.result.lastPlugin = VV;
          try {
            if ("object" === typeof VV && VV.Once) {
              if ("document" === this.result.root.type) {
                let XV = this.result.root.nodes.map((XV => VV.Once(XV, this.helpers)));
                return bV(XV[0]) ? Promise.all(XV) : XV
              }
              return VV.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof VV) return VV(this.result.root, this.result)
          } catch (XV) {
            throw this.handleError(XV)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let VV = this.result.opts,
            XV = tV;
          VV.syntax && (XV = VV.syntax.stringify), VV.stringifier && (XV = VV.stringifier), XV.stringify && (XV = XV.stringify);
          let pV = new PV(XV, this.result.root, this.result.opts).generate();
          return this.result.css = pV[0], this.result.map = pV[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let VV of this.plugins) {
            if (bV(this.runOnRoot(VV))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let XV = this.result.root;
            for (; !XV[VV];) XV[VV] = !0, this.walkSync(XV);
            if (this.listeners.OnceExit)
              if ("document" === XV.type)
                for (let VV of XV.nodes) this.visitSync(this.listeners.OnceExit, VV);
              else this.visitSync(this.listeners.OnceExit, XV)
          }
          return this.result
        }
        then(VV, XV) {
          return this.async().then(VV, XV)
        }
        toString() {
          return this.css
        }
        visitSync(VV, XV) {
          for (let [tV, pV] of VV) {
            let VV;
            this.result.lastPlugin = tV;
            try {
              VV = pV(XV, this.helpers)
            } catch (PV) {
              throw this.handleError(PV, XV.proxyOf)
            }
            if ("root" !== XV.type && "document" !== XV.type && !XV.parent) return !0;
            if (bV(VV)) throw this.getAsyncError()
          }
        }
        visitTick(XV) {
          let PV = XV[XV.length - 1],
            {
              node: tV,
              visitors: pV
            } = PV;
          if ("root" !== tV.type && "document" !== tV.type && !tV.parent) return void XV.pop();
          if (pV.length > 0 && PV.visitorIndex < pV.length) {
            let [VV, XV] = pV[PV.visitorIndex];
            PV.visitorIndex += 1, PV.visitorIndex === pV.length && (PV.visitors = [], PV.visitorIndex = 0), this.result.lastPlugin = VV;
            try {
              return XV(tV.toProxy(), this.helpers)
            } catch (IV) {
              throw this.handleError(IV, tV)
            }
          }
          if (0 !== PV.iterator) {
            let pV, fV = PV.iterator;
            for (; pV = tV.nodes[tV.indexes[fV]];)
              if (tV.indexes[fV] += 1, !pV[VV]) return pV[VV] = !0, void XV.push(LV(pV));
            PV.iterator = 0, delete tV.indexes[fV]
          }
          let fV = PV.events;
          for (; PV.eventIndex < fV.length;) {
            let XV = fV[PV.eventIndex];
            if (PV.eventIndex += 1, 0 === XV) return void(tV.nodes && tV.nodes.length && (tV[VV] = !0, PV.iterator = tV.getIterator()));
            if (this.listeners[XV]) return void(PV.visitors = this.listeners[XV])
          }
          XV.pop()
        }
        walkSync(XV) {
          XV[VV] = !0;
          let PV = kV(XV);
          for (let tV of PV)
            if (0 === tV) XV.nodes && XV.each((XV => {
              XV[VV] || this.walkSync(XV)
            }));
            else {
              let VV = this.listeners[tV];
              if (VV && this.visitSync(VV, XV.toProxy())) return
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
      return nV.registerPostcss = VV => {
        wV = VV
      }, cp = nV, nV.default = nV, gV.registerLazyResult(nV), fV.registerLazyResult(nV), cp
    }

    function Rp() {
      if (wp) return Tp;
      wp = 1;
      let VV = function() {
          if (Lp) return kp;
          Lp = 1;
          let VV = dp(),
            XV = Ep(),
            PV = (vp(), Jp());
          const tV = Bp();
          class pV {
            constructor(PV, pV, fV) {
              let IV;
              pV = pV.toString(), this.stringified = !1, this._processor = PV, this._css = pV, this._opts = fV, this._map = void 0;
              let SV = XV;
              this.result = new tV(this._processor, IV, this._opts), this.result.css = pV;
              let gV = this;
              Object.defineProperty(this.result, "root", {
                get: () => gV.root
              });
              let jV = new VV(SV, IV, this._opts, pV);
              if (jV.isMap()) {
                let [VV, XV] = jV.generate();
                VV && (this.result.css = VV), XV && (this.result.map = XV)
              } else jV.clearAnnotation(), this.result.css = jV.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (VV) {
              return this.async().catch(VV)
            } finally(VV) {
              return this.async().then(VV, VV)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(VV, XV) {
              return this.async().then(VV, XV)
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
              let VV, XV = PV;
              try {
                VV = XV(this._css, this._opts)
              } catch (tV) {
                this.error = tV
              }
              if (this.error) throw this.error;
              return this._root = VV, VV
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return kp = pV, pV.default = pV, kp
        }(),
        XV = Np(),
        PV = zp(),
        tV = op();
      class pV {
        constructor() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(VV)
        }
        normalize(VV) {
          let XV = [];
          for (let PV of VV)
            if (!0 === PV.postcss ? PV = PV() : PV.postcss && (PV = PV.postcss), "object" === typeof PV && Array.isArray(PV.plugins)) XV = XV.concat(PV.plugins);
            else if ("object" === typeof PV && PV.postcssPlugin) XV.push(PV);
          else if ("function" === typeof PV) XV.push(PV);
          else {
            if ("object" !== typeof PV || !PV.parse && !PV.stringify) throw new Error(PV + " is not a PostCSS plugin")
          }
          return XV
        }
        process(PV) {
          let tV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tV.parser || tV.stringifier || tV.syntax ? new XV(this, PV, tV) : new VV(this, PV, tV)
        }
        use(VV) {
          return this.plugins = this.plugins.concat(this.normalize([VV])), this
        }
      }
      return Tp = pV, pV.default = pV, tV.registerProcessor(pV), PV.registerProcessor(pV), Tp
    }
    const Mp = Zt(function() {
      if (Yp) return sp;
      Yp = 1;
      let VV = et(),
        XV = Fp(),
        PV = Np(),
        tV = ip(),
        pV = Rp(),
        fV = Ep(),
        IV = function() {
          if (ep) return np;
          ep = 1;
          let VV = Fp(),
            XV = rp(),
            PV = ap(),
            tV = Qp(),
            pV = Wp(),
            fV = op(),
            IV = qp();

          function SV(gV, jV) {
            if (Array.isArray(gV)) return gV.map((VV => SV(VV)));
            let {
              inputs: ZV,
              ...cV
            } = gV;
            if (ZV) {
              jV = [];
              for (let VV of ZV) {
                let PV = {
                  ...VV,
                  __proto__: pV.prototype
                };
                PV.map && (PV.map = {
                  ...PV.map,
                  __proto__: XV.prototype
                }), jV.push(PV)
              }
            }
            if (cV.nodes && (cV.nodes = gV.nodes.map((VV => SV(VV, jV)))), cV.source) {
              let {
                inputId: VV,
                ...XV
              } = cV.source;
              cV.source = XV, null != VV && (cV.source.input = jV[VV])
            }
            if ("root" === cV.type) return new fV(cV);
            if ("decl" === cV.type) return new VV(cV);
            if ("rule" === cV.type) return new IV(cV);
            if ("comment" === cV.type) return new PV(cV);
            if ("atrule" === cV.type) return new tV(cV);
            throw new Error("Unknown node type: " + gV.type)
          }
          return np = SV, SV.default = SV, np
        }(),
        SV = zp(),
        gV = Dp(),
        jV = ap(),
        ZV = Qp(),
        cV = Bp(),
        bV = Wp(),
        kV = Jp(),
        LV = hp(),
        TV = qp(),
        wV = op(),
        nV = Op();

      function eV() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        return 1 === XV.length && Array.isArray(XV[0]) && (XV = XV[0]), new pV(XV)
      }
      return eV.plugin = function(VV, XV) {
        let PV, tV = !1;

        function fV() {
          console && console.warn && !tV && (tV = !0, console.warn(VV + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(VV + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let PV = XV(...arguments);
          return PV.postcssPlugin = VV, PV.postcssVersion = (new pV).version, PV
        }
        return Object.defineProperty(fV, "postcss", {
          get: () => (PV || (PV = fV()), PV)
        }), fV.process = function(VV, XV, PV) {
          return eV([fV(PV)]).process(VV, XV)
        }, fV
      }, eV.stringify = fV, eV.parse = kV, eV.fromJSON = IV, eV.list = LV, eV.comment = VV => new jV(VV), eV.atRule = VV => new ZV(VV), eV.decl = VV => new XV(VV), eV.rule = VV => new TV(VV), eV.root = VV => new wV(VV), eV.document = VV => new SV(VV), eV.CssSyntaxError = VV, eV.Declaration = XV, eV.xR = tV, eV.Processor = pV, eV.Document = SV, eV.Comment = jV, eV.Warning = gV, eV.AtRule = ZV, eV.Result = cV, eV.Input = bV, eV.Rule = TV, eV.Root = wV, eV.Node = nV, PV.registerPostcss(eV), sp = eV, eV.default = eV, sp
    }());
    Mp.stringify, Mp.fromJSON, Mp.plugin, Mp.parse, Mp.list, Mp.document, Mp.comment, Mp.atRule, Mp.rule, Mp.decl, Mp.root, Mp.CssSyntaxError, Mp.Declaration, Mp.xR, Mp.Processor, Mp.Document, Mp.Comment, Mp.Warning, Mp.AtRule, Mp.Result, Mp.Input, Mp.Rule, Mp.Root, Mp.Node;
    var Ap = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(Ap || {});

    function yp(VV) {
      const XV = [];
      for (const PV in VV) {
        const tV = VV[PV];
        if ("string" !== typeof tV) continue;
        const pV = Xf(PV);
        XV.push(`${pV}: ${tV};`)
      }
      return XV.join(" ")
    }
    const xp = /-([a-z])/g,
      Hp = /^--[a-zA-Z0-9-]+$/,
      mp = VV => Hp.test(VV) ? VV : VV.replace(xp, ((VV, XV) => XV ? XV.toUpperCase() : "")),
      Vf = /\B([A-Z])/g,
      Xf = VV => VV.replace(Vf, "-$1").toLowerCase();
    class Pf {
      constructor() {
        It(this, "parentElement", null), It(this, "parentNode", null), It(this, "ownerDocument"), It(this, "firstChild", null), It(this, "lastChild", null), It(this, "previousSibling", null), It(this, "nextSibling", null), It(this, "ELEMENT_NODE", 1), It(this, "TEXT_NODE", 3), It(this, "nodeType"), It(this, "nodeName"), It(this, "RRNodeType")
      }
      get childNodes() {
        const VV = [];
        let XV = this.firstChild;
        for (; XV;) VV.push(XV), XV = XV.nextSibling;
        return VV
      }
      contains(VV) {
        if (!(VV instanceof Pf)) return !1;
        if (VV.ownerDocument !== this.ownerDocument) return !1;
        if (VV === this) return !0;
        for (; VV.parentNode;) {
          if (VV.parentNode === this) return !0;
          VV = VV.parentNode
        }
        return !1
      }
      appendChild(VV) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(VV, XV) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(VV) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class tf extends Pf {
      constructor() {
        for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
        super(XV), It(this, "nodeType", 9), It(this, "nodeName", "#document"), It(this, "compatMode", "CSS1Compat"), It(this, "RRNodeType", Ap.Document), It(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((VV => VV.RRNodeType === Ap.Element && "HTML" === VV.tagName)) || null
      }
      get body() {
        var VV;
        return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ap.Element && "BODY" === VV.tagName))) || null
      }
      get head() {
        var VV;
        return (null == (VV = this.documentElement) ? void 0 : VV.childNodes.find((VV => VV.RRNodeType === Ap.Element && "HEAD" === VV.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(VV) {
        const XV = VV.RRNodeType;
        if ((XV === Ap.Element || XV === Ap.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === XV))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${XV===Ap.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const PV = kf(this, VV);
        return PV.parentElement = null, PV
      }
      insertBefore(VV, XV) {
        const PV = VV.RRNodeType;
        if ((PV === Ap.Element || PV === Ap.DocumentType) && this.childNodes.some((VV => VV.RRNodeType === PV))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${PV===Ap.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const tV = Lf(this, VV, XV);
        return tV.parentElement = null, tV
      }
      removeChild(VV) {
        return Tf(this, VV)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(VV) {
        let XV;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === VV ? XV = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === VV && (XV = "-//W3C//DTD HTML 4.0 Transitional//EN"), XV) {
          const VV = this.createDocumentType("html", XV, "");
          this.open(), this.appendChild(VV)
        }
      }
      createDocument(VV, XV, PV) {
        return new tf
      }
      createDocumentType(VV, XV, PV) {
        const tV = new pf(VV, XV, PV);
        return tV.ownerDocument = this, tV
      }
      createElement(VV) {
        const XV = new ff(VV);
        return XV.ownerDocument = this, XV
      }
      createElementNS(VV, XV) {
        return this.createElement(XV)
      }
      createTextNode(VV) {
        const XV = new gf(VV);
        return XV.ownerDocument = this, XV
      }
      createComment(VV) {
        const XV = new jf(VV);
        return XV.ownerDocument = this, XV
      }
      createCDATASection(VV) {
        const XV = new Zf(VV);
        return XV.ownerDocument = this, XV
      }
      toString() {
        return "RRDocument"
      }
    }
    class pf extends Pf {
      constructor(VV, XV, PV) {
        super(), It(this, "nodeType", 10), It(this, "RRNodeType", Ap.DocumentType), It(this, "name"), It(this, "publicId"), It(this, "systemId"), It(this, "textContent", null), this.name = VV, this.publicId = XV, this.systemId = PV, this.nodeName = VV
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class ff extends Pf {
      constructor(VV) {
        super(), It(this, "nodeType", 1), It(this, "RRNodeType", Ap.Element), It(this, "tagName"), It(this, "attributes", {}), It(this, "shadowRoot", null), It(this, "scrollLeft"), It(this, "scrollTop"), this.tagName = VV.toUpperCase(), this.nodeName = VV.toUpperCase()
      }
      get textContent() {
        let VV = "";
        return this.childNodes.forEach((XV => VV += XV.textContent)), VV
      }
      set textContent(VV) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(VV))
      }
      get classList() {
        return new bf(this.attributes.class, (VV => {
          this.attributes.class = VV
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const VV = this.attributes.style ? function(VV) {
            const XV = {},
              PV = /:(.+)/;
            return VV.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(VV) {
              if (VV) {
                const tV = VV.split(PV);
                tV.length > 1 && (XV[mp(tV[0].trim())] = tV[1].trim())
              }
            })), XV
          }(this.attributes.style) : {},
          XV = /\B([A-Z])/g;
        return VV.setProperty = (PV, tV, pV) => {
          if (XV.test(PV)) return;
          const fV = mp(PV);
          tV ? VV[fV] = tV : delete VV[fV], "important" === pV && (VV[fV] += " !important"), this.attributes.style = yp(VV)
        }, VV.removeProperty = PV => {
          if (XV.test(PV)) return "";
          const tV = mp(PV),
            pV = VV[tV] || "";
          return delete VV[tV], this.attributes.style = yp(VV), pV
        }, VV
      }
      getAttribute(VV) {
        return void 0 === this.attributes[VV] ? null : this.attributes[VV]
      }
      setAttribute(VV, XV) {
        this.attributes[VV] = XV
      }
      setAttributeNS(VV, XV, PV) {
        this.setAttribute(XV, PV)
      }
      removeAttribute(VV) {
        delete this.attributes[VV]
      }
      appendChild(VV) {
        return kf(this, VV)
      }
      insertBefore(VV, XV) {
        return Lf(this, VV, XV)
      }
      removeChild(VV) {
        return Tf(this, VV)
      }
      attachShadow(VV) {
        const XV = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = XV, XV
      }
      dispatchEvent(VV) {
        return !0
      }
      toString() {
        let VV = "";
        for (const XV in this.attributes) VV += `${XV}="${this.attributes[XV]}" `;
        return `${this.tagName} ${VV}`
      }
    }
    class If extends ff {
      constructor() {
        super(...arguments), It(this, "currentTime"), It(this, "volume"), It(this, "paused"), It(this, "muted"), It(this, "playbackRate"), It(this, "loop")
      }
      attachShadow(VV) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Sf extends ff {
      constructor() {
        super(...arguments), It(this, "tagName", "DIALOG"), It(this, "nodeName", "DIALOG")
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
    class gf extends Pf {
      constructor(VV) {
        super(), It(this, "nodeType", 3), It(this, "nodeName", "#text"), It(this, "RRNodeType", Ap.Text), It(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class jf extends Pf {
      constructor(VV) {
        super(), It(this, "nodeType", 8), It(this, "nodeName", "#comment"), It(this, "RRNodeType", Ap.Comment), It(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Zf extends Pf {
      constructor(VV) {
        super(), It(this, "nodeName", "#cdata-section"), It(this, "nodeType", 4), It(this, "RRNodeType", Ap.CDATA), It(this, "data"), this.data = VV
      }
      get textContent() {
        return this.data
      }
      set textContent(VV) {
        this.data = VV
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class bf {
      constructor(VV, XV) {
        var PV = this;
        if (It(this, "onChange"), It(this, "classes", []), It(this, "add", (function() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            for (const pV of XV) {
              const VV = String(pV);
              PV.classes.indexOf(VV) >= 0 || PV.classes.push(VV)
            }
            PV.onChange && PV.onChange(PV.classes.join(" "))
          })), It(this, "remove", (function() {
            for (var VV = arguments.length, XV = new Array(VV), tV = 0; tV < VV; tV++) XV[tV] = arguments[tV];
            PV.classes = PV.classes.filter((VV => -1 === XV.indexOf(VV))), PV.onChange && PV.onChange(PV.classes.join(" "))
          })), VV) {
          const XV = VV.trim().split(/\s+/);
          this.classes.push(...XV)
        }
        this.onChange = XV
      }
    }

    function kf(VV, XV) {
      return XV.parentNode && XV.parentNode.removeChild(XV), VV.lastChild ? (VV.lastChild.nextSibling = XV, XV.previousSibling = VV.lastChild) : (VV.firstChild = XV, XV.previousSibling = null), VV.lastChild = XV, XV.nextSibling = null, XV.parentNode = VV, XV.parentElement = VV, XV.ownerDocument = VV.ownerDocument, XV
    }

    function Lf(VV, XV, PV) {
      if (!PV) return kf(VV, XV);
      if (PV.parentNode !== VV) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return XV === PV || (XV.parentNode && XV.parentNode.removeChild(XV), XV.previousSibling = PV.previousSibling, PV.previousSibling = XV, XV.nextSibling = PV, XV.previousSibling ? XV.previousSibling.nextSibling = XV : VV.firstChild = XV, XV.parentElement = VV, XV.parentNode = VV, XV.ownerDocument = VV.ownerDocument), XV
    }

    function Tf(VV, XV) {
      if (XV.parentNode !== VV) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return XV.previousSibling ? XV.previousSibling.nextSibling = XV.nextSibling : VV.firstChild = XV.nextSibling, XV.nextSibling ? XV.nextSibling.previousSibling = XV.previousSibling : VV.lastChild = XV.previousSibling, XV.previousSibling = null, XV.nextSibling = null, XV.parentElement = null, XV.parentNode = null, XV
    }
    var wf = (VV => (VV[VV.PLACEHOLDER = 0] = "PLACEHOLDER", VV[VV.ELEMENT_NODE = 1] = "ELEMENT_NODE", VV[VV.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", VV[VV.TEXT_NODE = 3] = "TEXT_NODE", VV[VV.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", VV[VV.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", VV[VV.ENTITY_NODE = 6] = "ENTITY_NODE", VV[VV.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", VV[VV.COMMENT_NODE = 8] = "COMMENT_NODE", VV[VV.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", VV[VV.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", VV[VV.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", VV))(wf || {});
    const nf = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      ef = {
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
    let sf = null;

    function Yf(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : XV.mirror || XV.ownerDocument.mirror;
      VV = function(VV, XV, PV, tV) {
          var pV;
          PV.afterAppend && !sf && (sf = new WeakSet, setTimeout((() => {
            sf = null
          }), 0));
          if (!lf(VV, XV)) {
            const fV = Cf(XV, PV.mirror, tV);
            null == (pV = VV.parentNode) || pV.replaceChild(fV, VV), VV = fV
          }
          switch (XV.RRNodeType) {
            case Ap.Document:
              if (!Ef(VV, XV, PV.mirror, tV)) {
                const pV = tV.getMeta(XV);
                pV && (PV.mirror.removeNodeFromMap(VV), VV.close(), VV.open(), PV.mirror.add(VV, pV), null == sf || sf.add(VV))
              }
              break;
            case Ap.Element: {
              const pV = VV,
                fV = XV;
              switch (fV.tagName) {
                case "IFRAME": {
                  const pV = VV.contentDocument;
                  if (!pV) break;
                  Yf(pV, XV.contentDocument, PV, tV);
                  break
                }
              }
              fV.shadowRoot && (pV.shadowRoot || pV.attachShadow({
                  mode: "open"
                }), Uf(pV.shadowRoot, fV.shadowRoot, PV, tV)),
                function(VV, XV, PV) {
                  const tV = VV.attributes,
                    pV = XV.attributes;
                  for (const IV in pV) {
                    const tV = pV[IV],
                      SV = PV.getMeta(XV);
                    if ((null == SV ? void 0 : SV.isSVG) && nf[IV]) VV.setAttributeNS(nf[IV], IV, tV);
                    else if ("CANVAS" === XV.tagName && "rr_dataURL" === IV) {
                      const XV = document.createElement("img");
                      XV.src = tV, XV.onload = () => {
                        const PV = VV.getContext("2d");
                        PV && PV.drawImage(XV, 0, 0, XV.width, XV.height)
                      }
                    } else {
                      if ("IFRAME" === XV.tagName && "srcdoc" === IV) continue;
                      try {
                        VV.setAttribute(IV, tV)
                      } catch (fV) {
                        console.warn(fV)
                      }
                    }
                  }
                  for (const {
                      name: IV
                    }
                    of Array.from(tV)) IV in pV || VV.removeAttribute(IV);
                  XV.scrollLeft && (VV.scrollLeft = XV.scrollLeft), XV.scrollTop && (VV.scrollTop = XV.scrollTop)
                }(pV, fV, tV);
              break
            }
          }
          return VV
        }(VV, XV, PV, tV), Uf(VV, XV, PV, tV),
        function(VV, XV, PV) {
          var tV;
          switch (XV.RRNodeType) {
            case Ap.Document: {
              const VV = XV.scrollData;
              VV && PV.applyScroll(VV, !0);
              break
            }
            case Ap.Element: {
              const tV = VV,
                fV = XV;
              switch (fV.scrollData && PV.applyScroll(fV.scrollData, !0), fV.inputData && PV.applyInput(fV.inputData), fV.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const XV = VV,
                    PV = fV;
                  void 0 !== PV.paused && (PV.paused ? XV.pause() : XV.play()), void 0 !== PV.muted && (XV.muted = PV.muted), void 0 !== PV.volume && (XV.volume = PV.volume), void 0 !== PV.currentTime && (XV.currentTime = PV.currentTime), void 0 !== PV.playbackRate && (XV.playbackRate = PV.playbackRate), void 0 !== PV.loop && (XV.loop = PV.loop);
                  break
                }
                case "CANVAS": {
                  const pV = XV;
                  if (null !== pV.rr_dataURL) {
                    const VV = document.createElement("img");
                    VV.onload = () => {
                      const XV = tV.getContext("2d");
                      XV && XV.drawImage(VV, 0, 0, VV.width, VV.height)
                    }, VV.src = pV.rr_dataURL
                  }
                  pV.canvasMutations.forEach((XV => PV.applyCanvas(XV.event, XV.mutation, VV)));
                  break
                }
                case "STYLE": {
                  const VV = tV.sheet;
                  VV && XV.rules.forEach((XV => PV.applyStyleSheetMutation(XV, VV)));
                  break
                }
                case "DIALOG": {
                  const VV = tV,
                    XV = fV,
                    PV = VV.open,
                    IV = VV.matches("dialog:modal"),
                    SV = XV.open,
                    gV = XV.isModal,
                    jV = IV !== gV,
                    ZV = PV !== SV;
                  if ((jV || PV && ZV) && VV.close(), SV && (ZV || jV)) try {
                    gV ? VV.showModal() : VV.show()
                  } catch (pV) {
                    console.warn(pV)
                  }
                  break
                }
              }
              break
            }
            case Ap.Text:
            case Ap.Comment:
            case Ap.CDATA:
              VV.textContent !== XV.data && (VV.textContent = XV.data)
          }(null == sf ? void 0 : sf.has(VV)) && (sf.delete(VV), null == (tV = PV.afterAppend) || tV.call(PV, VV, PV.mirror.getId(VV)))
        }(VV, XV, PV)
    }

    function Uf(VV, XV, PV, tV) {
      const pV = Array.from(VV.childNodes),
        fV = XV.childNodes;
      if (0 === pV.length && 0 === fV.length) return;
      let IV, SV, gV = 0,
        jV = pV.length - 1,
        ZV = 0,
        cV = fV.length - 1,
        bV = pV[gV],
        kV = pV[jV],
        LV = fV[ZV],
        TV = fV[cV];
      for (; gV <= jV && ZV <= cV;)
        if (void 0 === bV) bV = pV[++gV];
        else if (void 0 === kV) kV = pV[--jV];
      else if (Ef(bV, LV, PV.mirror, tV)) bV = pV[++gV], LV = fV[++ZV];
      else if (Ef(kV, TV, PV.mirror, tV)) kV = pV[--jV], TV = fV[--cV];
      else if (Ef(bV, TV, PV.mirror, tV)) {
        try {
          VV.insertBefore(bV, kV.nextSibling)
        } catch (eV) {
          console.warn(eV)
        }
        bV = pV[++gV], TV = fV[--cV]
      } else if (Ef(kV, LV, PV.mirror, tV)) {
        try {
          VV.insertBefore(kV, bV)
        } catch (eV) {
          console.warn(eV)
        }
        kV = pV[--jV], LV = fV[++ZV]
      } else {
        if (!IV) {
          IV = {};
          for (let VV = gV; VV <= jV; VV++) {
            const XV = pV[VV];
            XV && PV.mirror.hasNode(XV) && (IV[PV.mirror.getId(XV)] = VV)
          }
        }
        SV = IV[tV.getId(LV)];
        const XV = pV[SV];
        if (void 0 !== SV && XV && Ef(XV, LV, PV.mirror, tV)) {
          try {
            VV.insertBefore(XV, bV)
          } catch (eV) {
            console.warn(eV)
          }
          pV[SV] = void 0
        } else {
          const XV = Cf(LV, PV.mirror, tV);
          "#document" === VV.nodeName && bV && (XV.nodeType === XV.DOCUMENT_TYPE_NODE && bV.nodeType === bV.DOCUMENT_TYPE_NODE || XV.nodeType === XV.ELEMENT_NODE && bV.nodeType === bV.ELEMENT_NODE) && (VV.removeChild(bV), PV.mirror.removeNodeFromMap(bV), bV = pV[++gV]);
          try {
            VV.insertBefore(XV, bV || null)
          } catch (eV) {
            console.warn(eV)
          }
        }
        LV = fV[++ZV]
      }
      if (gV > jV) {
        const XV = fV[cV + 1];
        let pV = null;
        for (XV && (pV = PV.mirror.xpV(tV.getId(XV))); ZV <= cV; ++ZV) {
          const XV = Cf(fV[ZV], PV.mirror, tV);
          try {
            VV.insertBefore(XV, pV)
          } catch (eV) {
            console.warn(eV)
          }
        }
      } else if (ZV > cV)
        for (; gV <= jV; gV++) {
          const XV = pV[gV];
          if (XV && XV.parentNode === VV) try {
            VV.removeChild(XV), PV.mirror.removeNodeFromMap(XV)
          } catch (eV) {
            console.warn(eV)
          }
        }
      let wV = VV.firstChild,
        nV = XV.firstChild;
      for (; null !== wV && null !== nV;) Yf(wV, nV, PV, tV), wV = wV.nextSibling, nV = nV.nextSibling
    }

    function Cf(VV, XV, PV) {
      const tV = PV.getId(VV),
        pV = PV.getMeta(VV);
      let fV = null;
      if (tV > -1 && (fV = XV.xpV(tV)), null !== fV && lf(fV, VV)) return fV;
      switch (VV.RRNodeType) {
        case Ap.Document:
          fV = new Document;
          break;
        case Ap.DocumentType:
          fV = document.implementation.createDocumentType(VV.name, VV.publicId, VV.systemId);
          break;
        case Ap.Element: {
          let XV = VV.tagName.toLowerCase();
          XV = ef[XV] || XV, fV = pV && "isSVG" in pV && (null == pV ? void 0 : pV.isSVG) ? document.createElementNS(nf.svg, XV) : document.createElement(VV.tagName);
          break
        }
        case Ap.Text:
          fV = document.createTextNode(VV.data);
          break;
        case Ap.Comment:
          fV = document.createComment(VV.data);
          break;
        case Ap.CDATA:
          fV = document.createCDATASection(VV.data)
      }
      pV && XV.add(fV, {
        ...pV
      });
      try {
        null == sf || sf.add(fV)
      } catch (IV) {}
      return fV
    }

    function lf(VV, XV) {
      return VV.nodeType === XV.nodeType && (VV.nodeType !== VV.ELEMENT_NODE || VV.tagName.toUpperCase() === XV.tagName)
    }

    function Ef(VV, XV, PV, tV) {
      const pV = PV.getId(VV),
        fV = tV.getId(XV);
      return -1 !== pV && pV === fV && lf(VV, XV)
    }
    class Of extends tf {
      constructor(VV) {
        super(), It(this, "UNSERIALIZED_STARTING_ID", -2), It(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), It(this, "mirror", new of), It(this, "scrollData", null), VV && (this.mirror = VV)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(VV, XV, PV) {
        return new Of
      }
      createDocumentType(VV, XV, PV) {
        const tV = new Ff(VV, XV, PV);
        return tV.ownerDocument = this, tV
      }
      createElement(VV) {
        const XV = VV.toUpperCase();
        let PV;
        switch (XV) {
          case "AUDIO":
          case "VIDEO":
            PV = new rf(XV);
            break;
          case "IFRAME":
            PV = new zf(XV, this.mirror);
            break;
          case "CANVAS":
            PV = new df(XV);
            break;
          case "STYLE":
            PV = new af(XV);
            break;
          case "DIALOG":
            PV = new Wf(XV);
            break;
          default:
            PV = new Kf(XV)
        }
        return PV.ownerDocument = this, PV
      }
      createComment(VV) {
        const XV = new vf(VV);
        return XV.ownerDocument = this, XV
      }
      createCDATASection(VV) {
        const XV = new Df(VV);
        return XV.ownerDocument = this, XV
      }
      createTextNode(VV) {
        const XV = new uf(VV);
        return XV.ownerDocument = this, XV
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Ff = pf;
    class Kf extends ff {
      constructor() {
        super(...arguments), It(this, "inputData", null), It(this, "scrollData", null)
      }
    }
    class rf extends If {}
    class Wf extends Sf {}
    class df extends Kf {
      constructor() {
        super(...arguments), It(this, "rr_dataURL", null), It(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class af extends Kf {
      constructor() {
        super(...arguments), It(this, "rules", [])
      }
    }
    class zf extends Kf {
      constructor(VV, XV) {
        super(VV), It(this, "contentDocument", new Of), this.contentDocument.mirror = XV
      }
    }
    const uf = gf,
      vf = jf,
      Df = Zf;

    function Bf(VV, XV, PV, tV) {
      let pV;
      switch (VV.nodeType) {
        case wf.DOCUMENT_NODE:
          tV && "IFRAME" === tV.nodeName ? pV = tV.contentDocument : (pV = XV, pV.compatMode = VV.compatMode);
          break;
        case wf.DOCUMENT_TYPE_NODE: {
          const PV = VV;
          pV = XV.createDocumentType(PV.name, PV.publicId, PV.systemId);
          break
        }
        case wf.ELEMENT_NODE: {
          const PV = VV,
            tV = (fV = PV) instanceof HTMLFormElement ? "FORM" : fV.tagName.toUpperCase();
          pV = XV.createElement(tV);
          const IV = pV;
          for (const {
              name: VV,
              value: XV
            }
            of Array.from(PV.attributes)) IV.attributes[VV] = XV;
          PV.scrollLeft && (IV.scrollLeft = PV.scrollLeft), PV.scrollTop && (IV.scrollTop = PV.scrollTop);
          break
        }
        case wf.TEXT_NODE:
          pV = XV.createTextNode(VV.textContent || "");
          break;
        case wf.CDATA_SECTION_NODE:
          pV = XV.createCDATASection(VV.data);
          break;
        case wf.COMMENT_NODE:
          pV = XV.createComment(VV.textContent || "");
          break;
        case wf.DOCUMENT_FRAGMENT_NODE:
          pV = tV.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var fV;
      let IV = PV.getMeta(VV);
      return XV instanceof Of && (IV || (IV = hf(pV, XV.unserializedId), PV.add(VV, IV)), XV.mirror.add(pV, {
        ...IV
      })), pV
    }

    function Qf(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new jt,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Of;
      return function VV(tV, pV) {
        const fV = Bf(tV, PV, XV, pV);
        if (null !== fV)
          if ("IFRAME" !== (null == pV ? void 0 : pV.nodeName) && tV.nodeType !== wf.DOCUMENT_FRAGMENT_NODE && (null == pV || pV.appendChild(fV), fV.parentNode = pV, fV.parentElement = pV), "IFRAME" === tV.nodeName) {
            const XV = tV.contentDocument;
            XV && VV(XV, fV)
          } else tV.nodeType !== wf.DOCUMENT_NODE && tV.nodeType !== wf.ELEMENT_NODE && tV.nodeType !== wf.DOCUMENT_FRAGMENT_NODE || (tV.nodeType === wf.ELEMENT_NODE && tV.shadowRoot && VV(tV.shadowRoot, fV), tV.childNodes.forEach((XV => VV(XV, fV))))
      }(VV, null), PV
    }
    class of {
      constructor() {
        It(this, "idNodeMap", new Map), It(this, "nodeMetaMap", new WeakMap)
      }
      getId(VV) {
        var XV;
        if (!VV) return -1;
        return (null == (XV = this.getMeta(VV)) ? void 0 : XV.id) ?? -1
      }
      xpV(VV) {
        return this.idNodeMap.get(VV) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(VV) {
        return this.nodeMetaMap.get(VV) || null
      }
      removeNodeFromMap(VV) {
        const XV = this.getId(VV);
        this.idNodeMap.delete(XV), VV.childNodes && VV.childNodes.forEach((VV => this.removeNodeFromMap(VV)))
      }
      has(VV) {
        return this.idNodeMap.has(VV)
      }
      hasNode(VV) {
        return this.nodeMetaMap.has(VV)
      }
      add(VV, XV) {
        const PV = XV.id;
        this.idNodeMap.set(PV, VV), this.nodeMetaMap.set(VV, XV)
      }
      replace(VV, XV) {
        const PV = this.xpV(VV);
        if (PV) {
          const VV = this.nodeMetaMap.get(PV);
          VV && this.nodeMetaMap.set(XV, VV)
        }
        this.idNodeMap.set(VV, XV)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function hf(VV, XV) {
      switch (VV.RRNodeType) {
        case Ap.Document:
          return {
            id: XV, type: VV.RRNodeType, childNodes: []
          };
        case Ap.DocumentType: {
          const PV = VV;
          return {
            id: XV,
            type: VV.RRNodeType,
            name: PV.name,
            publicId: PV.publicId,
            systemId: PV.systemId
          }
        }
        case Ap.Element:
          return {
            id: XV, type: VV.RRNodeType, tagName: VV.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Ap.Text:
        case Ap.Comment:
          return {
            id: XV, type: VV.RRNodeType, textContent: VV.textContent || ""
          };
        case Ap.CDATA:
          return {
            id: XV, type: VV.RRNodeType, textContent: ""
          }
      }
    }
    const qf = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Gf = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Jf = {},
      Nf = {};

    function Rf(VV) {
      if (Jf[VV]) return Jf[VV];
      const XV = globalThis[VV],
        PV = XV.prototype,
        tV = VV in qf ? qf[VV] : void 0,
        pV = Boolean(tV && tV.every((VV => {
          var XV, tV;
          return Boolean(null == (tV = null == (XV = Object.getOwnPropertyDescriptor(PV, VV)) ? void 0 : XV.get) ? void 0 : tV.toString().includes("[native code]"))
        }))),
        fV = VV in Gf ? Gf[VV] : void 0,
        IV = Boolean(fV && fV.every((VV => {
          var XV;
          return "function" === typeof PV[VV] && (null == (XV = PV[VV]) ? void 0 : XV.toString().includes("[native code]"))
        })));
      if (pV && IV && !globalThis.Zone) return Jf[VV] = XV.prototype, XV.prototype;
      try {
        const tV = document.createElement("iframe");
        tV.style.display = "none", document.body.appendChild(tV);
        const pV = tV.contentWindow;
        if (!pV) return XV.prototype;
        const fV = pV[VV].prototype;
        if (!fV) return tV.remove(), PV;
        const IV = navigator.userAgent;
        return IV.includes("Safari") && !IV.includes("Chrome") ? (tV.classList.add("rr-block"), tV.setAttribute("__rrwebUntaintedMutationObserver", ""), Nf[VV] = () => tV.remove()) : tV.remove(), Jf[VV] = fV
      } catch {
        return PV
      }
    }
    const Mf = {};

    function Af(VV, XV, PV) {
      var tV, pV;
      const fV = null == (tV = Mf[VV]) ? void 0 : tV[PV];
      if (fV) return fV.call(XV);
      const IV = Rf(VV),
        SV = null == (pV = Object.getOwnPropertyDescriptor(IV, PV)) ? void 0 : pV.get;
      return SV ? ((Mf[VV] || (Mf[VV] = {}))[PV] = SV, SV.call(XV)) : XV[PV]
    }
    const yf = {};

    function xf(VV, XV, PV) {
      const tV = `${VV}.${String(PV)}`;
      if (yf[tV]) return yf[tV].bind(XV);
      const pV = Rf(VV)[PV];
      return "function" !== typeof pV ? XV[PV] : (yf[tV] = pV, pV.bind(XV))
    }

    function Hf() {
      return [Rf("MutationObserver").constructor, Nf.MutationObserver ?? (() => {})]
    }
    let mf = Date.now;

    function VI(VV, XV, PV) {
      try {
        if (!(XV in VV)) return () => {};
        const tV = VV[XV],
          pV = PV(tV);
        return "function" === typeof pV && (pV.prototype = pV.prototype || {}, Object.defineProperties(pV, {
          __rrweb_original__: {
            enumerable: !1,
            value: tV
          }
        })), VV[XV] = pV, () => {
          VV[XV] = tV
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (mf = () => (new Date).getTime());
    const XI = {
      ownerDocument: function(VV) {
        return Af("Node", VV, "ownerDocument")
      },
      childNodes: function(VV) {
        return Af("Node", VV, "childNodes")
      },
      parentNode: function(VV) {
        return Af("Node", VV, "parentNode")
      },
      parentElement: function(VV) {
        return Af("Node", VV, "parentElement")
      },
      textContent: function(VV) {
        return Af("Node", VV, "textContent")
      },
      firstChild: function(VV) {
        return Af("Node", VV, "firstChild")
      },
      lastChild: function(VV) {
        return Af("Node", VV, "lastChild")
      },
      nextSibling: function(VV) {
        return Af("Node", VV, "nextSibling")
      },
      previousSibling: function(VV) {
        return Af("Node", VV, "previousSibling")
      },
      contains: function(VV, XV) {
        return xf("Node", VV, "contains")(XV)
      },
      getRootNode: function(VV) {
        return xf("Node", VV, "getRootNode")()
      },
      host: function(VV) {
        return VV && "host" in VV ? Af("ShadowRoot", VV, "host") : null
      },
      styleSheets: function(VV) {
        return VV.styleSheets
      },
      shadowRoot: function(VV) {
        return VV && "shadowRoot" in VV ? Af("Element", VV, "shadowRoot") : null
      },
      querySelector: function(VV, XV) {
        return Af("Element", VV, "querySelector")(XV)
      },
      querySelectorAll: function(VV, XV) {
        return Af("Element", VV, "querySelectorAll")(XV)
      },
      nowTimestamp: mf,
      mutationObserverCtor: Hf,
      patch: VI
    };

    function PI(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const tV = {
        capture: !0,
        passive: !0
      };
      return PV.addEventListener(VV, XV, tV), () => PV.removeEventListener(VV, XV, tV)
    }
    const tI = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let pI = {
      map: {},
      getId: () => (console.error(tI), -1),
      xpV: () => (console.error(tI), null),
      removeNodeFromMap() {
        console.error(tI)
      },
      has: () => (console.error(tI), !1),
      reset() {
        console.error(tI)
      }
    };

    function fI(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tV = null,
        pV = 0;
      return function() {
        for (var fV = arguments.length, IV = new Array(fV), SV = 0; SV < fV; SV++) IV[SV] = arguments[SV];
        const gV = Date.now();
        pV || !1 !== PV.leading || (pV = gV);
        const jV = XV - (gV - pV),
          ZV = this;
        jV <= 0 || jV > XV ? (tV && (clearTimeout(tV), tV = null), pV = gV, VV.apply(ZV, IV)) : tV || !1 === PV.trailing || (tV = setTimeout((() => {
          pV = !1 === PV.leading ? 0 : Date.now(), tV = null, VV.apply(ZV, IV)
        }), jV))
      }
    }

    function II(VV, XV, PV, tV) {
      let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const fV = pV.Object.getOwnPropertyDescriptor(VV, XV);
      return pV.Object.defineProperty(VV, XV, tV ? PV : {
        set(VV) {
          setTimeout((() => {
            PV.set.call(this, VV)
          }), 0), fV && fV.set && fV.set.call(this, VV)
        }
      }), () => II(VV, XV, fV || {}, !0)
    }

    function SI(VV) {
      var XV, PV, tV, pV;
      const fV = VV.document;
      return {
        left: fV.scrollingElement ? fV.scrollingElement.scrollLeft : void 0 !== VV.pageXOffset ? VV.pageXOffset : fV.documentElement.scrollLeft || (null == fV ? void 0 : fV.body) && (null == (XV = XI.parentElement(fV.body)) ? void 0 : XV.scrollLeft) || (null == (PV = null == fV ? void 0 : fV.body) ? void 0 : PV.scrollLeft) || 0,
        top: fV.scrollingElement ? fV.scrollingElement.scrollTop : void 0 !== VV.pageYOffset ? VV.pageYOffset : (null == fV ? void 0 : fV.documentElement.scrollTop) || (null == fV ? void 0 : fV.body) && (null == (tV = XI.parentElement(fV.body)) ? void 0 : tV.scrollTop) || (null == (pV = null == fV ? void 0 : fV.body) ? void 0 : pV.scrollTop) || 0
      }
    }

    function gI() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function jI() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function ZI(VV) {
      if (!VV) return null;
      return VV.nodeType === VV.ELEMENT_NODE ? VV : XI.parentElement(VV)
    }

    function cI(VV, XV, PV, tV) {
      if (!VV) return !1;
      const pV = ZI(VV);
      if (!pV) return !1;
      try {
        if ("string" === typeof XV) {
          if (pV.classList.contains(XV)) return !0;
          if (tV && null !== pV.closest("." + XV)) return !0
        } else if (tX(pV, XV, tV)) return !0
      } catch (fV) {}
      if (PV) {
        if (pV.matches(PV)) return !0;
        if (tV && null !== pV.closest(PV)) return !0
      }
      return !1
    }

    function bI(VV, XV) {
      return -1 !== XV.getId(VV)
    }

    function kI(VV, XV, PV) {
      return !("TITLE" !== VV.tagName || !PV.headTitleMutations) || -2 === XV.getId(VV)
    }

    function LI(VV, XV) {
      if (UV(VV)) return !1;
      const PV = XV.getId(VV);
      if (!XV.has(PV)) return !0;
      const tV = XI.parentNode(VV);
      return (!tV || tV.nodeType !== VV.DOCUMENT_NODE) && (!tV || LI(tV, XV))
    }

    function TI(VV) {
      return Boolean(VV.changedTouches)
    }

    function wI() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in VV && !VV.NodeList.prototype.forEach && (VV.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in VV && !VV.DOMTokenList.prototype.forEach && (VV.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function nI(VV) {
      const XV = {},
        PV = (VV, PV) => {
          const tV = {
            value: VV,
            parent: PV,
            children: []
          };
          return XV[VV.node.id] = tV, tV
        },
        tV = [];
      for (const pV of VV) {
        const {
          nextId: VV,
          parentId: fV
        } = pV;
        if (VV && VV in XV) {
          const fV = XV[VV];
          if (fV.parent) {
            const VV = fV.parent.children.indexOf(fV);
            fV.parent.children.splice(VV, 0, PV(pV, fV.parent))
          } else {
            const VV = tV.indexOf(fV);
            tV.splice(VV, 0, PV(pV, null))
          }
        } else if (fV in XV) {
          const VV = XV[fV];
          VV.children.push(PV(pV, VV))
        } else tV.push(PV(pV, null))
      }
      return tV
    }

    function eI(VV, XV) {
      XV(VV.value);
      for (let PV = VV.children.length - 1; PV >= 0; PV--) eI(VV.children[PV], XV)
    }

    function sI(VV, XV) {
      return Boolean("IFRAME" === VV.nodeName && XV.getMeta(VV))
    }

    function YI(VV, XV) {
      return Boolean("LINK" === VV.nodeName && VV.nodeType === VV.ELEMENT_NODE && VV.getAttribute && "stylesheet" === VV.getAttribute("rel") && XV.getMeta(VV))
    }

    function UI(VV, XV) {
      var PV, tV;
      const pV = null == (tV = null == (PV = VV.ownerDocument) ? void 0 : PV.defaultView) ? void 0 : tV.frameElement;
      if (!pV || pV === XV) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const fV = pV.getBoundingClientRect(),
        IV = UI(pV, XV),
        SV = fV.height / pV.clientHeight;
      return {
        x: fV.x * IV.relativeScale + IV.x,
        y: fV.y * IV.relativeScale + IV.y,
        relativeScale: SV,
        absoluteScale: IV.absoluteScale * SV
      }
    }

    function CI(VV) {
      return !!VV && (VV instanceof Pf && "shadowRoot" in VV ? Boolean(VV.shadowRoot) : Boolean(XI.shadowRoot(VV)))
    }

    function lI(VV, XV) {
      const PV = null == VV ? void 0 : VV[XV[0]];
      return PV ? 1 === XV.length ? PV : lI(PV.cssRules, XV.slice(1)) : null
    }

    function EI(VV) {
      const XV = [...VV],
        PV = XV.pop();
      return {
        positions: XV,
        index: PV
      }
    }

    function OI(VV) {
      const XV = new Set,
        PV = [];
      for (let tV = VV.length; tV--;) {
        const pV = VV[tV];
        XV.has(pV.id) || (PV.push(pV), XV.add(pV.id))
      }
      return PV
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (pI = new Proxy(pI, {
      get: (VV, XV, PV) => ("map" === XV && console.error(tI), Reflect.get(VV, XV, PV))
    }));
    class FI {
      constructor() {
        fV(this, "id", 1), fV(this, "styleIDMap", new WeakMap), fV(this, "idStyleMap", new Map)
      }
      getId(VV) {
        return this.styleIDMap.get(VV) ?? -1
      }
      has(VV) {
        return this.styleIDMap.has(VV)
      }
      add(VV, XV) {
        if (this.has(VV)) return this.getId(VV);
        let PV;
        return PV = void 0 === XV ? this.id++ : XV, this.styleIDMap.set(VV, PV), this.idStyleMap.set(PV, VV), PV
      }
      getStyle(VV) {
        return this.idStyleMap.get(VV) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function KI(VV) {
      var XV;
      let PV = null;
      return "getRootNode" in VV && (null == (XV = XI.getRootNode(VV)) ? void 0 : XV.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && XI.host(XI.getRootNode(VV)) && (PV = XI.host(XI.getRootNode(VV))), PV
    }

    function rI(VV) {
      let XV, PV = VV;
      for (; XV = KI(PV);) PV = XV;
      return PV
    }

    function WI(VV) {
      const XV = XI.ownerDocument(VV);
      if (!XV) return !1;
      const PV = rI(VV);
      return XI.contains(XV, PV)
    }

    function dI(VV) {
      const XV = XI.ownerDocument(VV);
      return !!XV && (XI.contains(XV, VV) || WI(VV))
    }
    Symbol.toStringTag;
    var aI = (VV => (VV[VV.DomContentLoaded = 0] = "DomContentLoaded", VV[VV.Load = 1] = "Load", VV[VV.FullSnapshot = 2] = "FullSnapshot", VV[VV.IncrementalSnapshot = 3] = "IncrementalSnapshot", VV[VV.Meta = 4] = "Meta", VV[VV.Custom = 5] = "Custom", VV[VV.Plugin = 6] = "Plugin", VV[VV.Asset = 7] = "Asset", VV))(aI || {}),
      iI = (VV => (VV[VV.Mutation = 0] = "Mutation", VV[VV.MouseMove = 1] = "MouseMove", VV[VV.MouseInteraction = 2] = "MouseInteraction", VV[VV.Scroll = 3] = "Scroll", VV[VV.ViewportResize = 4] = "ViewportResize", VV[VV.Input = 5] = "Input", VV[VV.TouchMove = 6] = "TouchMove", VV[VV.MediaInteraction = 7] = "MediaInteraction", VV[VV.StyleSheetRule = 8] = "StyleSheetRule", VV[VV.CanvasMutation = 9] = "CanvasMutation", VV[VV.Font = 10] = "Font", VV[VV.Log = 11] = "Log", VV[VV.Drag = 12] = "Drag", VV[VV.StyleDeclaration = 13] = "StyleDeclaration", VV[VV.Selection = 14] = "Selection", VV[VV.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", VV[VV.CustomElement = 16] = "CustomElement", VV))(iI || {}),
      zI = (VV => (VV[VV.MouseUp = 0] = "MouseUp", VV[VV.MouseDown = 1] = "MouseDown", VV[VV.Click = 2] = "Click", VV[VV.ContextMenu = 3] = "ContextMenu", VV[VV.DblClick = 4] = "DblClick", VV[VV.Focus = 5] = "Focus", VV[VV.Blur = 6] = "Blur", VV[VV.TouchStart = 7] = "TouchStart", VV[VV.TouchMove_Departed = 8] = "TouchMove_Departed", VV[VV.TouchEnd = 9] = "TouchEnd", VV[VV.TouchCancel = 10] = "TouchCancel", VV))(zI || {}),
      uI = (VV => (VV[VV.Mouse = 0] = "Mouse", VV[VV.Pen = 1] = "Pen", VV[VV.Touch = 2] = "Touch", VV))(uI || {}),
      vI = (VV => (VV[VV["2D"] = 0] = "2D", VV[VV.WebGL = 1] = "WebGL", VV[VV.WebGL2 = 2] = "WebGL2", VV))(vI || {}),
      DI = (VV => (VV[VV.Play = 0] = "Play", VV[VV.Pause = 1] = "Pause", VV[VV.Seeked = 2] = "Seeked", VV[VV.VolumeChange = 3] = "VolumeChange", VV[VV.RateChange = 4] = "RateChange", VV))(DI || {}),
      BI = (VV => (VV.Start = "start", VV.Pause = "pause", VV.Resume = "resume", VV.Resize = "resize", VV.Finish = "finish", VV.FullsnapshotRebuilded = "fullsnapshot-rebuilded", VV.LoadStylesheetStart = "load-stylesheet-start", VV.LoadStylesheetEnd = "load-stylesheet-end", VV.SkipStart = "skip-start", VV.SkipEnd = "skip-end", VV.MouseInteraction = "mouse-interaction", VV.EventCast = "event-cast", VV.CustomEvent = "custom-event", VV.Flush = "flush", VV.StateChange = "state-change", VV.PlayBack = "play-back", VV.Destroy = "destroy", VV))(BI || {}),
      QI = (VV => (VV[VV.Document = 0] = "Document", VV[VV.DocumentType = 1] = "DocumentType", VV[VV.Element = 2] = "Element", VV[VV.Text = 3] = "Text", VV[VV.CDATA = 4] = "CDATA", VV[VV.Comment = 5] = "Comment", VV))(QI || {});
    const oI = (VV, XV) => `${VV}@${XV}`;
    class hI {
      constructor() {
        fV(this, "frozen", !1), fV(this, "locked", !1), fV(this, "texts", []), fV(this, "attributes", []), fV(this, "attributeMap", new WeakMap), fV(this, "removes", []), fV(this, "mapRemoves", []), fV(this, "movedMap", {}), fV(this, "addedSet", new Set), fV(this, "movedSet", new Set), fV(this, "droppedSet", new Set), fV(this, "removesSubTreeCache", new Set), fV(this, "mutationCb"), fV(this, "blockClass"), fV(this, "blockSelector"), fV(this, "maskTextClass"), fV(this, "maskTextSelector"), fV(this, "inlineStylesheet"), fV(this, "maskInputOptions"), fV(this, "maskTextFn"), fV(this, "maskInputFn"), fV(this, "keepIframeSrcFn"), fV(this, "recordCanvas"), fV(this, "inlineImages"), fV(this, "slimDOMOptions"), fV(this, "dataURLOptions"), fV(this, "doc"), fV(this, "mirror"), fV(this, "iframeManager"), fV(this, "stylesheetManager"), fV(this, "shadowDomManager"), fV(this, "canvasManager"), fV(this, "processedNodeManager"), fV(this, "unattachedDoc"), fV(this, "processMutations", (VV => {
          VV.forEach(this.processMutation), this.emit()
        })), fV(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const VV = [],
            XV = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const cV of this.movedSet) {
            const VV = XI.parentNode(cV);
            this.removesSubTreeCache.has(VV) && !this.movedSet.has(VV) || this.addedSet.add(cV)
          }
          let PV = null,
            tV = null,
            pV = -1,
            fV = null,
            IV = !1;
          const SV = new Set,
            gV = this.addedSet.values();
          let jV = gV.next();
          for (; this.addedSet.size;) {
            if (null !== PV && this.addedSet.has(XI.previousSibling(PV))) fV = PV, PV = XI.previousSibling(PV);
            else {
              for (this.addedSet.has(jV.value) || (jV = gV.next()), PV = jV.value; tV = XI.parentNode(PV), this.addedSet.has(tV);) PV = tV;
              if (SV.has(tV)) tV = null;
              else if (tV) {
                if (dI(tV) ? (IV = GI(this.droppedSet, tV) || this.removesSubTreeCache.has(tV), IV && GI(this.movedSet, PV) && (IV = !1)) : IV = !0, this.addedSet.has(XI.lastChild(tV))) PV = XI.lastChild(tV), fV = null;
                else
                  for (; fV = XI.nextSibling(PV), this.addedSet.has(fV);) PV = fV;
                if (pV = UV(tV) ? this.mirror.getId(KI(PV)) : this.mirror.getId(tV), -1 === pV && tV.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const VV = XI.host(tV);
                  pV = this.mirror.getId(VV)
                }
              }
            }
            if (this.addedSet.delete(PV), !tV || -1 === pV) {
              SV.add(PV);
              continue
            }
            if (IV) {
              this.droppedSet.add(PV);
              continue
            }
            let ZV = !1;
            if (PV.nodeType === Node.TEXT_NODE) {
              const VV = tV.tagName;
              if ("TEXTAREA" === VV) continue;
              "STYLE" === VV && XV.has(pV) && (ZV = !0)
            }
            let cV = fV ? this.mirror.getId(fV) : null;
            for (; - 2 === cV;) fV = fV && XI.nextSibling(fV), cV = fV && this.mirror.getId(fV);
            if (-1 === cV) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", fV), PV = null;
              continue
            }
            const bV = gX(PV, {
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
              onSerialize: VV => {
                sI(VV, this.mirror) && this.iframeManager.addIframe(VV), YI(VV, this.mirror) && this.stylesheetManager.trackLinkElement(VV), CI(PV) && this.shadowDomManager.addShadowRoot(XI.shadowRoot(PV), this.doc)
              },
              onIframeLoad: (VV, XV) => {
                this.iframeManager.attachIframe(VV, XV), this.shadowDomManager.observeAttachShadow(VV)
              },
              onStylesheetLoad: (VV, XV) => {
                this.stylesheetManager.attachLinkElement(VV, XV)
              },
              cssCaptured: ZV
            });
            bV && (VV.push({
              parentId: pV,
              nextId: cV,
              node: bV
            }), XV.add(bV.id))
          }
          const ZV = {
            texts: this.texts.map((VV => {
              const XV = VV.node,
                PV = XI.parentNode(XV);
              return PV && "TEXTAREA" === PV.tagName && this.genTextAreaValueMutation(PV), {
                id: this.mirror.getId(XV),
                value: VV.value
              }
            })).filter((VV => !XV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
            attributes: this.attributes.map((VV => {
              const {
                attributes: XV
              } = VV;
              if ("string" === typeof XV.style) {
                const PV = JSON.stringify(VV.styleDiff),
                  tV = JSON.stringify(VV._unchangedStyles);
                PV.length < XV.style.length && (PV + tV).split("var(").length === XV.style.split("var(").length && (XV.style = VV.styleDiff)
              }
              return {
                id: this.mirror.getId(VV.node),
                attributes: XV
              }
            })).filter((VV => !XV.has(VV.id))).filter((VV => this.mirror.has(VV.id))),
            removes: this.removes,
            adds: VV
          };
          (ZV.texts.length || ZV.attributes.length || ZV.removes.length || ZV.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(ZV))
        })), fV(this, "genTextAreaValueMutation", (VV => {
          let XV = this.attributeMap.get(VV);
          XV || (XV = {
            node: VV,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(XV), this.attributeMap.set(VV, XV));
          const PV = Array.from(XI.childNodes(VV), (VV => XI.textContent(VV) || "")).join("");
          XV.attributes.value = KV({
            element: VV,
            maskInputOptions: this.maskInputOptions,
            tagName: VV.tagName,
            type: dV(VV),
            value: PV,
            maskInputFn: this.maskInputFn
          })
        })), fV(this, "processMutation", (VV => {
          if (!kI(VV.target, this.mirror, this.slimDOMOptions)) switch (VV.type) {
            case "characterData": {
              const XV = XI.textContent(VV.target);
              cI(VV.target, this.blockClass, this.blockSelector, !1) || XV === VV.oldValue || this.texts.push({
                value: pX(VV.target, this.maskTextClass, this.maskTextSelector, !0) && XV ? this.maskTextFn ? this.maskTextFn(XV, ZI(VV.target)) : XV.replace(/[\S]/g, "*") : XV,
                node: VV.target
              });
              break
            }
            case "attributes": {
              const PV = VV.target,
                tV = rV(PV.tagName);
              let pV = VV.attributeName,
                fV = VV.target.getAttribute(pV);
              if ("value" === pV) {
                const VV = dV(PV);
                fV = KV({
                  element: PV,
                  maskInputOptions: this.maskInputOptions,
                  tagName: PV.tagName,
                  type: VV,
                  value: fV,
                  maskInputFn: this.maskInputFn
                })
              }
              if (cI(VV.target, this.blockClass, this.blockSelector, !1) || fV === VV.oldValue) return;
              let IV = this.attributeMap.get(VV.target);
              if ("iframe" === tV && "src" === pV && !this.keepIframeSrcFn(fV)) {
                if (PV.contentDocument) return;
                pV = "rr_src"
              }
              if (IV || (IV = {
                  node: VV.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(IV), this.attributeMap.set(VV.target, IV)), "type" === pV && "input" === tV && "password" === (VV.oldValue || "").toLowerCase() && PV.setAttribute("data-rr-is-password", "true"), !PX(tV, pV))
                if (IV.attributes[pV] = XX(this.doc, tV, rV(pV), fV), "style" === pV) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (XV) {
                    this.unattachedDoc = this.doc
                  }
                  const tV = this.unattachedDoc.createElement("span");
                  VV.oldValue && tV.setAttribute("style", VV.oldValue);
                  for (const VV of Array.from(PV.style)) {
                    const XV = PV.style.getPropertyValue(VV),
                      pV = PV.style.getPropertyPriority(VV);
                    XV !== tV.style.getPropertyValue(VV) || pV !== tV.style.getPropertyPriority(VV) ? IV.styleDiff[VV] = "" === pV ? XV : [XV, pV] : IV._unchangedStyles[VV] = [XV, pV]
                  }
                  for (const VV of Array.from(tV.style)) "" === PV.style.getPropertyValue(VV) && (IV.styleDiff[VV] = !1)
                } else "open" === pV && "DIALOG" === PV.tagName && (PV.matches("dialog:modal") ? IV.attributes.rr_open_mode = "modal" : IV.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (cI(VV.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === VV.target.tagName) return void this.genTextAreaValueMutation(VV.target);
              VV.addedNodes.forEach((XV => this.genAdds(XV, VV.target))), VV.removedNodes.forEach((XV => {
                const PV = this.mirror.getId(XV),
                  tV = UV(VV.target) ? this.mirror.getId(XI.host(VV.target)) : this.mirror.getId(VV.target);
                cI(VV.target, this.blockClass, this.blockSelector, !1) || kI(XV, this.mirror, this.slimDOMOptions) || !bI(XV, this.mirror) || (this.addedSet.has(XV) ? (qI(this.addedSet, XV), this.droppedSet.add(XV)) : this.addedSet.has(VV.target) && -1 === PV || LI(VV.target, this.mirror) || (this.movedSet.has(XV) && this.movedMap[oI(PV, tV)] ? qI(this.movedSet, XV) : (this.removes.push({
                  parentId: tV,
                  id: PV,
                  isShadow: !(!UV(VV.target) || !CV(VV.target)) || void 0
                }), function(VV, XV) {
                  const PV = [VV];
                  for (; PV.length;) {
                    const VV = PV.pop();
                    XV.has(VV) || (XV.add(VV), XI.childNodes(VV).forEach((VV => PV.push(VV))))
                  }
                }(XV, this.removesSubTreeCache))), this.mapRemoves.push(XV))
              }))
          }
        })), fV(this, "genAdds", ((VV, XV) => {
          if (!this.processedNodeManager.inOtherBuffer(VV, this) && !this.addedSet.has(VV) && !this.movedSet.has(VV)) {
            if (this.mirror.hasNode(VV)) {
              if (kI(VV, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(VV);
              let PV = null;
              XV && this.mirror.hasNode(XV) && (PV = this.mirror.getId(XV)), PV && -1 !== PV && (this.movedMap[oI(this.mirror.getId(VV), PV)] = !0)
            } else this.addedSet.add(VV), this.droppedSet.delete(VV);
            cI(VV, this.blockClass, this.blockSelector, !1) || (XI.childNodes(VV).forEach((VV => this.genAdds(VV))), CI(VV) && XI.childNodes(XI.shadowRoot(VV)).forEach((XV => {
              this.processedNodeManager.add(XV, this), this.genAdds(XV, VV)
            })))
          }
        }))
      }
      init(VV) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((XV => {
          this[XV] = VV[XV]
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

    function qI(VV, XV) {
      VV.delete(XV), XI.childNodes(XV).forEach((XV => qI(VV, XV)))
    }

    function GI(VV, XV) {
      return 0 !== VV.size && JI(VV, XV)
    }

    function JI(VV, XV) {
      if (VV.has(XV)) return !0;
      const PV = XI.parentNode(XV);
      return !!PV && JI(VV, PV)
    }
    let NI;
    const RI = VV => {
        if (!NI) return VV;
        return function() {
          try {
            return VV(...arguments)
          } catch (XV) {
            if (NI && !0 === NI(XV)) return;
            throw XV
          }
        }
      },
      MI = [];

    function AI(VV) {
      try {
        if ("composedPath" in VV) {
          const XV = VV.composedPath();
          if (XV.length) return XV[0]
        } else if ("path" in VV && VV.path.length) return VV.path[0]
      } catch {}
      return VV && VV.target
    }

    function yI(VV, XV) {
      const PV = new hI;
      MI.push(PV), PV.init(VV);
      const [tV, pV] = Hf(), fV = new tV(RI(PV.processMutations.bind(PV)));
      return fV.observe(XV, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [fV, pV]
    }

    function xI(VV) {
      let {
        mouseInteractionCb: XV,
        doc: PV,
        mirror: tV,
        blockClass: pV,
        blockSelector: fV,
        sampling: IV
      } = VV;
      if (!1 === IV.mouseInteraction) return () => {};
      const SV = !0 === IV.mouseInteraction || void 0 === IV.mouseInteraction ? {} : IV.mouseInteraction,
        gV = [];
      let jV = null;
      return Object.keys(zI).filter((VV => Number.isNaN(Number(VV)) && !VV.endsWith("_Departed") && !1 !== SV[VV])).forEach((VV => {
        let IV = rV(VV);
        const SV = (VV => PV => {
          const IV = AI(PV);
          if (cI(IV, pV, fV, !0)) return;
          let SV = null,
            gV = VV;
          if ("pointerType" in PV) {
            switch (PV.pointerType) {
              case "mouse":
                SV = uI.Mouse;
                break;
              case "touch":
                SV = uI.Touch;
                break;
              case "pen":
                SV = uI.Pen
            }
            SV === uI.Touch ? zI[VV] === zI.MouseDown ? gV = "TouchStart" : zI[VV] === zI.MouseUp && (gV = "TouchEnd") : uI.Pen
          } else TI(PV) && (SV = uI.Touch);
          null !== SV ? (jV = SV, (gV.startsWith("Touch") && SV === uI.Touch || gV.startsWith("Mouse") && SV === uI.Mouse) && (SV = null)) : zI[VV] === zI.Click && (SV = jV, jV = null);
          const ZV = TI(PV) ? PV.changedTouches[0] : PV;
          if (!ZV) return;
          const cV = tV.getId(IV),
            {
              clientX: bV,
              clientY: kV
            } = ZV;
          RI(XV)({
            type: zI[gV],
            id: cV,
            x: bV,
            y: kV,
            ...null !== SV && {
              pointerType: SV
            }
          })
        })(VV);
        if (window.PointerEvent) switch (zI[VV]) {
          case zI.MouseDown:
          case zI.MouseUp:
            IV = IV.replace("mouse", "pointer");
            break;
          case zI.TouchStart:
          case zI.TouchEnd:
            return
        }
        gV.push(PI(IV, SV, PV))
      })), RI((() => {
        gV.forEach((VV => VV()))
      }))
    }

    function HI(VV) {
      let {
        scrollCb: XV,
        doc: PV,
        mirror: tV,
        blockClass: pV,
        blockSelector: fV,
        sampling: IV
      } = VV;
      const SV = RI(fI(RI((VV => {
        const IV = AI(VV);
        if (!IV || cI(IV, pV, fV, !0)) return;
        const SV = tV.getId(IV);
        if (IV === PV && PV.defaultView) {
          const VV = SI(PV.defaultView);
          XV({
            id: SV,
            x: VV.left,
            y: VV.top
          })
        } else XV({
          id: SV,
          x: IV.scrollLeft,
          y: IV.scrollTop
        })
      })), IV.scroll || 100));
      return PI("scroll", SV, PV)
    }
    const mI = ["INPUT", "TEXTAREA", "SELECT"],
      VS = new WeakMap;

    function XS(VV) {
      return function VV(XV, PV) {
        if (fS("CSSGroupingRule") && XV.parentRule instanceof CSSGroupingRule || fS("CSSMediaRule") && XV.parentRule instanceof CSSMediaRule || fS("CSSSupportsRule") && XV.parentRule instanceof CSSSupportsRule || fS("CSSConditionRule") && XV.parentRule instanceof CSSConditionRule) {
          const tV = Array.from(XV.parentRule.cssRules).indexOf(XV);
          return PV.unshift(tV), VV(XV.parentRule, PV)
        }
        if (XV.parentStyleSheet) {
          const VV = Array.from(XV.parentStyleSheet.cssRules).indexOf(XV);
          PV.unshift(VV)
        }
        return PV
      }(VV, [])
    }

    function PS(VV, XV, PV) {
      let tV, pV;
      return VV ? (VV.ownerNode ? tV = XV.getId(VV.ownerNode) : pV = PV.getId(VV), {
        styleId: pV,
        id: tV
      }) : {}
    }

    function tS(VV, XV) {
      let {
        mirror: PV,
        stylesheetManager: tV
      } = VV;
      var pV, fV, IV;
      let SV = null;
      SV = "#document" === XV.nodeName ? PV.getId(XV) : PV.getId(XI.host(XV));
      const gV = "#document" === XV.nodeName ? null == (pV = XV.defaultView) ? void 0 : pV.Document : null == (IV = null == (fV = XV.ownerDocument) ? void 0 : fV.defaultView) ? void 0 : IV.ShadowRoot,
        jV = (null == gV ? void 0 : gV.prototype) ? Object.getOwnPropertyDescriptor(null == gV ? void 0 : gV.prototype, "adoptedStyleSheets") : void 0;
      return null !== SV && -1 !== SV && gV && jV ? (Object.defineProperty(XV, "adoptedStyleSheets", {
        configurable: jV.configurable,
        enumerable: jV.enumerable,
        get() {
          var VV;
          return null == (VV = jV.get) ? void 0 : VV.call(this)
        },
        set(VV) {
          var XV;
          const PV = null == (XV = jV.set) ? void 0 : XV.call(this, VV);
          if (null !== SV && -1 !== SV) try {
            tV.adoptStyleSheets(VV, SV)
          } catch (pV) {}
          return PV
        }
      }), RI((() => {
        Object.defineProperty(XV, "adoptedStyleSheets", {
          configurable: jV.configurable,
          enumerable: jV.enumerable,
          get: jV.get,
          set: jV.set
        })
      }))) : () => {}
    }

    function pS(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const PV = VV.doc.defaultView;
      if (!PV) return () => {};
      let tV;
      ! function(VV, XV) {
        const {
          mutationCb: PV,
          mousemoveCb: tV,
          mouseInteractionCb: pV,
          scrollCb: fV,
          viewportResizeCb: IV,
          inputCb: SV,
          mediaInteractionCb: gV,
          styleSheetRuleCb: jV,
          styleDeclarationCb: ZV,
          canvasMutationCb: cV,
          fontCb: bV,
          selectionCb: kV,
          customElementCb: LV
        } = VV;
        VV.mutationCb = function() {
          XV.mutation && XV.mutation(...arguments), PV(...arguments)
        }, VV.mousemoveCb = function() {
          XV.mousemove && XV.mousemove(...arguments), tV(...arguments)
        }, VV.mouseInteractionCb = function() {
          XV.mouseInteraction && XV.mouseInteraction(...arguments), pV(...arguments)
        }, VV.scrollCb = function() {
          XV.scroll && XV.scroll(...arguments), fV(...arguments)
        }, VV.viewportResizeCb = function() {
          XV.viewportResize && XV.viewportResize(...arguments), IV(...arguments)
        }, VV.inputCb = function() {
          XV.input && XV.input(...arguments), SV(...arguments)
        }, VV.mediaInteractionCb = function() {
          XV.mediaInteaction && XV.mediaInteaction(...arguments), gV(...arguments)
        }, VV.styleSheetRuleCb = function() {
          XV.styleSheetRule && XV.styleSheetRule(...arguments), jV(...arguments)
        }, VV.styleDeclarationCb = function() {
          XV.styleDeclaration && XV.styleDeclaration(...arguments), ZV(...arguments)
        }, VV.canvasMutationCb = function() {
          XV.canvasMutation && XV.canvasMutation(...arguments), cV(...arguments)
        }, VV.fontCb = function() {
          XV.font && XV.font(...arguments), bV(...arguments)
        }, VV.selectionCb = function() {
          XV.selection && XV.selection(...arguments), kV(...arguments)
        }, VV.customElementCb = function() {
          XV.customElement && XV.customElement(...arguments), LV(...arguments)
        }
      }(VV, XV);
      let pV = () => {};
      VV.recordDOM && ([tV, pV] = yI(VV, VV.doc));
      const fV = function(VV) {
          let {
            mousemoveCb: XV,
            sampling: PV,
            doc: tV,
            mirror: pV
          } = VV;
          if (!1 === PV.mousemove) return () => {};
          const fV = "number" === typeof PV.mousemove ? PV.mousemove : 50,
            IV = "number" === typeof PV.mousemoveCallback ? PV.mousemoveCallback : 500;
          let SV, gV = [];
          const jV = fI(RI((VV => {
              const PV = Date.now() - SV;
              XV(gV.map((VV => (VV.timeOffset -= PV, VV))), VV), gV = [], SV = null
            })), IV),
            ZV = RI(fI(RI((VV => {
              const XV = AI(VV),
                {
                  clientX: PV,
                  clientY: tV
                } = TI(VV) ? VV.changedTouches[0] : VV;
              SV || (SV = mf()), gV.push({
                x: PV,
                y: tV,
                id: pV.getId(XV),
                timeOffset: mf() - SV
              }), jV("undefined" !== typeof DragEvent && VV instanceof DragEvent ? iI.Drag : VV instanceof MouseEvent ? iI.MouseMove : iI.TouchMove)
            })), fV, {
              trailing: !1
            })),
            cV = [PI("mousemove", ZV, tV), PI("touchmove", ZV, tV), PI("drag", ZV, tV)];
          return RI((() => {
            cV.forEach((VV => VV()))
          }))
        }(VV),
        IV = xI(VV),
        SV = HI(VV),
        gV = function(VV, XV) {
          let {
            viewportResizeCb: PV
          } = VV, {
            win: tV
          } = XV, pV = -1, fV = -1;
          return PI("resize", RI(fI(RI((() => {
            const VV = gI(),
              XV = jI();
            pV === VV && fV === XV || (PV({
              width: Number(XV),
              height: Number(VV)
            }), pV = VV, fV = XV)
          })), 200)), tV)
        }(VV, {
          win: PV
        }),
        jV = function(VV) {
          let {
            inputCb: XV,
            doc: PV,
            mirror: tV,
            blockClass: pV,
            blockSelector: fV,
            ignoreClass: IV,
            ignoreSelector: SV,
            maskInputOptions: gV,
            maskInputFn: jV,
            sampling: ZV,
            userTriggeredOnInput: cV
          } = VV;

          function bV(VV) {
            let XV = AI(VV);
            const tV = VV.isTrusted,
              ZV = XV && XV.tagName;
            if (XV && "OPTION" === ZV && (XV = XI.parentElement(XV)), !XV || !ZV || mI.indexOf(ZV) < 0 || cI(XV, pV, fV, !0)) return;
            if (XV.classList.contains(IV) || SV && XV.matches(SV)) return;
            let bV = XV.value,
              LV = !1;
            const TV = dV(XV) || "";
            "radio" === TV || "checkbox" === TV ? LV = XV.checked : (gV[ZV.toLowerCase()] || gV[TV]) && (bV = KV({
              element: XV,
              maskInputOptions: gV,
              tagName: ZV,
              type: TV,
              value: bV,
              maskInputFn: jV
            })), kV(XV, cV ? {
              text: bV,
              isChecked: LV,
              userTriggered: tV
            } : {
              text: bV,
              isChecked: LV
            });
            const wV = XV.name;
            "radio" === TV && wV && LV && PV.querySelectorAll(`input[type="radio"][name="${wV}"]`).forEach((VV => {
              if (VV !== XV) {
                const XV = VV.value;
                kV(VV, cV ? {
                  text: XV,
                  isChecked: !LV,
                  userTriggered: !1
                } : {
                  text: XV,
                  isChecked: !LV
                })
              }
            }))
          }

          function kV(VV, PV) {
            const pV = VS.get(VV);
            if (!pV || pV.text !== PV.text || pV.isChecked !== PV.isChecked) {
              VS.set(VV, PV);
              const pV = tV.getId(VV);
              RI(XV)({
                ...PV,
                id: pV
              })
            }
          }
          const LV = ("last" === ZV.input ? ["change"] : ["input", "change"]).map((VV => PI(VV, RI(bV), PV))),
            TV = PV.defaultView;
          if (!TV) return () => {
            LV.forEach((VV => VV()))
          };
          const wV = TV.Object.getOwnPropertyDescriptor(TV.HTMLInputElement.prototype, "value"),
            nV = [
              [TV.HTMLInputElement.prototype, "value"],
              [TV.HTMLInputElement.prototype, "checked"],
              [TV.HTMLSelectElement.prototype, "value"],
              [TV.HTMLTextAreaElement.prototype, "value"],
              [TV.HTMLSelectElement.prototype, "selectedIndex"],
              [TV.HTMLOptionElement.prototype, "selected"]
            ];
          return wV && wV.set && LV.push(...nV.map((VV => II(VV[0], VV[1], {
            set() {
              RI(bV)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, TV)))), RI((() => {
            LV.forEach((VV => VV()))
          }))
        }(VV),
        ZV = function(VV) {
          let {
            mediaInteractionCb: XV,
            blockClass: PV,
            blockSelector: tV,
            mirror: pV,
            sampling: fV,
            doc: IV
          } = VV;
          const SV = RI((VV => fI(RI((fV => {
              const IV = AI(fV);
              if (!IV || cI(IV, PV, tV, !0)) return;
              const {
                currentTime: SV,
                volume: gV,
                muted: jV,
                playbackRate: ZV,
                loop: cV
              } = IV;
              XV({
                type: VV,
                id: pV.getId(IV),
                currentTime: SV,
                volume: gV,
                muted: jV,
                playbackRate: ZV,
                loop: cV
              })
            })), fV.media || 500))),
            gV = [PI("play", SV(DI.Play), IV), PI("pause", SV(DI.Pause), IV), PI("seeked", SV(DI.Seeked), IV), PI("volumechange", SV(DI.VolumeChange), IV), PI("ratechange", SV(DI.RateChange), IV)];
          return RI((() => {
            gV.forEach((VV => VV()))
          }))
        }(VV);
      let cV = () => {},
        bV = () => {},
        kV = () => {},
        LV = () => {};
      VV.recordDOM && (cV = function(VV, XV) {
        let {
          styleSheetRuleCb: PV,
          mirror: tV,
          stylesheetManager: pV
        } = VV, {
          win: fV
        } = XV;
        if (!fV.CSSStyleSheet || !fV.CSSStyleSheet.prototype) return () => {};
        const IV = fV.CSSStyleSheet.prototype.insertRule;
        fV.CSSStyleSheet.prototype.insertRule = new Proxy(IV, {
          apply: RI(((VV, XV, fV) => {
            const [IV, SV] = fV, {
              id: gV,
              styleId: jV
            } = PS(XV, tV, pV.styleMirror);
            return (gV && -1 !== gV || jV && -1 !== jV) && PV({
              id: gV,
              styleId: jV,
              adds: [{
                rule: IV,
                index: SV
              }]
            }), VV.apply(XV, fV)
          }))
        }), fV.CSSStyleSheet.prototype.addRule = function(VV, XV) {
          let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const tV = `${VV} { ${XV} }`;
          return fV.CSSStyleSheet.prototype.insertRule.apply(this, [tV, PV])
        };
        const SV = fV.CSSStyleSheet.prototype.deleteRule;
        let gV, jV;
        fV.CSSStyleSheet.prototype.deleteRule = new Proxy(SV, {
          apply: RI(((VV, XV, fV) => {
            const [IV] = fV, {
              id: SV,
              styleId: gV
            } = PS(XV, tV, pV.styleMirror);
            return (SV && -1 !== SV || gV && -1 !== gV) && PV({
              id: SV,
              styleId: gV,
              removes: [{
                index: IV
              }]
            }), VV.apply(XV, fV)
          }))
        }), fV.CSSStyleSheet.prototype.removeRule = function(VV) {
          return fV.CSSStyleSheet.prototype.deleteRule.apply(this, [VV])
        }, fV.CSSStyleSheet.prototype.replace && (gV = fV.CSSStyleSheet.prototype.replace, fV.CSSStyleSheet.prototype.replace = new Proxy(gV, {
          apply: RI(((VV, XV, fV) => {
            const [IV] = fV, {
              id: SV,
              styleId: gV
            } = PS(XV, tV, pV.styleMirror);
            return (SV && -1 !== SV || gV && -1 !== gV) && PV({
              id: SV,
              styleId: gV,
              replace: IV
            }), VV.apply(XV, fV)
          }))
        })), fV.CSSStyleSheet.prototype.replaceSync && (jV = fV.CSSStyleSheet.prototype.replaceSync, fV.CSSStyleSheet.prototype.replaceSync = new Proxy(jV, {
          apply: RI(((VV, XV, fV) => {
            const [IV] = fV, {
              id: SV,
              styleId: gV
            } = PS(XV, tV, pV.styleMirror);
            return (SV && -1 !== SV || gV && -1 !== gV) && PV({
              id: SV,
              styleId: gV,
              replaceSync: IV
            }), VV.apply(XV, fV)
          }))
        }));
        const ZV = {};
        IS("CSSGroupingRule") ? ZV.CSSGroupingRule = fV.CSSGroupingRule : (IS("CSSMediaRule") && (ZV.CSSMediaRule = fV.CSSMediaRule), IS("CSSConditionRule") && (ZV.CSSConditionRule = fV.CSSConditionRule), IS("CSSSupportsRule") && (ZV.CSSSupportsRule = fV.CSSSupportsRule));
        const cV = {};
        return Object.entries(ZV).forEach((VV => {
          let [XV, fV] = VV;
          cV[XV] = {
            insertRule: fV.prototype.insertRule,
            deleteRule: fV.prototype.deleteRule
          }, fV.prototype.insertRule = new Proxy(cV[XV].insertRule, {
            apply: RI(((VV, XV, fV) => {
              const [IV, SV] = fV, {
                id: gV,
                styleId: jV
              } = PS(XV.parentStyleSheet, tV, pV.styleMirror);
              return (gV && -1 !== gV || jV && -1 !== jV) && PV({
                id: gV,
                styleId: jV,
                adds: [{
                  rule: IV,
                  index: [...XS(XV), SV || 0]
                }]
              }), VV.apply(XV, fV)
            }))
          }), fV.prototype.deleteRule = new Proxy(cV[XV].deleteRule, {
            apply: RI(((VV, XV, fV) => {
              const [IV] = fV, {
                id: SV,
                styleId: gV
              } = PS(XV.parentStyleSheet, tV, pV.styleMirror);
              return (SV && -1 !== SV || gV && -1 !== gV) && PV({
                id: SV,
                styleId: gV,
                removes: [{
                  index: [...XS(XV), IV]
                }]
              }), VV.apply(XV, fV)
            }))
          })
        })), RI((() => {
          fV.CSSStyleSheet.prototype.insertRule = IV, fV.CSSStyleSheet.prototype.deleteRule = SV, gV && (fV.CSSStyleSheet.prototype.replace = gV), jV && (fV.CSSStyleSheet.prototype.replaceSync = jV), Object.entries(ZV).forEach((VV => {
            let [XV, PV] = VV;
            PV.prototype.insertRule = cV[XV].insertRule, PV.prototype.deleteRule = cV[XV].deleteRule
          }))
        }))
      }(VV, {
        win: PV
      }), bV = tS(VV, VV.doc), kV = function(VV, XV) {
        let {
          styleDeclarationCb: PV,
          mirror: tV,
          ignoreCSSAttributes: pV,
          stylesheetManager: fV
        } = VV, {
          win: IV
        } = XV;
        const SV = IV.CSSStyleDeclaration.prototype.setProperty;
        IV.CSSStyleDeclaration.prototype.setProperty = new Proxy(SV, {
          apply: RI(((VV, XV, IV) => {
            var gV;
            const [jV, ZV, cV] = IV;
            if (pV.has(jV)) return SV.apply(XV, [jV, ZV, cV]);
            const {
              id: bV,
              styleId: kV
            } = PS(null == (gV = XV.parentRule) ? void 0 : gV.parentStyleSheet, tV, fV.styleMirror);
            return (bV && -1 !== bV || kV && -1 !== kV) && PV({
              id: bV,
              styleId: kV,
              set: {
                property: jV,
                value: ZV,
                priority: cV
              },
              index: XS(XV.parentRule)
            }), VV.apply(XV, IV)
          }))
        });
        const gV = IV.CSSStyleDeclaration.prototype.removeProperty;
        return IV.CSSStyleDeclaration.prototype.removeProperty = new Proxy(gV, {
          apply: RI(((VV, XV, IV) => {
            var SV;
            const [jV] = IV;
            if (pV.has(jV)) return gV.apply(XV, [jV]);
            const {
              id: ZV,
              styleId: cV
            } = PS(null == (SV = XV.parentRule) ? void 0 : SV.parentStyleSheet, tV, fV.styleMirror);
            return (ZV && -1 !== ZV || cV && -1 !== cV) && PV({
              id: ZV,
              styleId: cV,
              remove: {
                property: jV
              },
              index: XS(XV.parentRule)
            }), VV.apply(XV, IV)
          }))
        }), RI((() => {
          IV.CSSStyleDeclaration.prototype.setProperty = SV, IV.CSSStyleDeclaration.prototype.removeProperty = gV
        }))
      }(VV, {
        win: PV
      }), VV.collectFonts && (LV = function(VV) {
        let {
          fontCb: XV,
          doc: PV
        } = VV;
        const tV = PV.defaultView;
        if (!tV) return () => {};
        const pV = [],
          fV = new WeakMap,
          IV = tV.FontFace;
        tV.FontFace = function(VV, XV, PV) {
          const tV = new IV(VV, XV, PV);
          return fV.set(tV, {
            family: VV,
            buffer: "string" !== typeof XV,
            descriptors: PV,
            fontSource: "string" === typeof XV ? XV : JSON.stringify(Array.from(new Uint8Array(XV)))
          }), tV
        };
        const SV = VI(PV.fonts, "add", (function(VV) {
          return function(PV) {
            return setTimeout(RI((() => {
              const VV = fV.get(PV);
              VV && (XV(VV), fV.delete(PV))
            })), 0), VV.apply(this, [PV])
          }
        }));
        return pV.push((() => {
          tV.FontFace = IV
        })), pV.push(SV), RI((() => {
          pV.forEach((VV => VV()))
        }))
      }(VV)));
      const TV = function(VV) {
          const {
            doc: XV,
            mirror: PV,
            blockClass: tV,
            blockSelector: pV,
            selectionCb: fV
          } = VV;
          let IV = !0;
          const SV = RI((() => {
            const VV = XV.getSelection();
            if (!VV || IV && (null == VV ? void 0 : VV.isCollapsed)) return;
            IV = VV.isCollapsed || !1;
            const SV = [],
              gV = VV.rangeCount || 0;
            for (let XV = 0; XV < gV; XV++) {
              const fV = VV.getRangeAt(XV),
                {
                  startContainer: IV,
                  startOffset: gV,
                  endContainer: jV,
                  endOffset: ZV
                } = fV;
              cI(IV, tV, pV, !0) || cI(jV, tV, pV, !0) || SV.push({
                start: PV.getId(IV),
                startOffset: gV,
                end: PV.getId(jV),
                endOffset: ZV
              })
            }
            fV({
              Lw: SV
            })
          }));
          return SV(), PI("selectionchange", SV)
        }(VV),
        wV = function(VV) {
          let {
            doc: XV,
            customElementCb: PV
          } = VV;
          const tV = XV.defaultView;
          return tV && tV.customElements ? VI(tV.customElements, "define", (function(VV) {
            return function(XV, tV, pV) {
              try {
                PV({
                  define: {
                    name: XV
                  }
                })
              } catch (fV) {
                console.warn(`Custom element callback failed for ${XV}`)
              }
              return VV.apply(this, [XV, tV, pV])
            }
          })) : () => {}
        }(VV),
        nV = [];
      for (const eV of VV.plugins) nV.push(eV.observer(eV.callback, PV, eV.options));
      return RI((() => {
        MI.forEach((VV => VV.reset())), null == tV || tV.disconnect(), pV(), fV(), IV(), SV(), gV(), jV(), ZV(), cV(), bV(), kV(), LV(), TV(), wV(), nV.forEach((VV => VV()))
      }))
    }

    function fS(VV) {
      return "undefined" !== typeof window[VV]
    }

    function IS(VV) {
      return Boolean("undefined" !== typeof window[VV] && window[VV].prototype && "insertRule" in window[VV].prototype && "deleteRule" in window[VV].prototype)
    }
    class SS {
      constructor(VV) {
        fV(this, "iframeIdToRemoteIdMap", new WeakMap), fV(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = VV
      }
      getId(VV, XV, PV, tV) {
        const pV = PV || this.getIdToRemoteIdMap(VV),
          fV = tV || this.getRemoteIdToIdMap(VV);
        let IV = pV.get(XV);
        return IV || (IV = this.generateIdFn(), pV.set(XV, IV), fV.set(IV, XV)), IV
      }
      getIds(VV, XV) {
        const PV = this.getIdToRemoteIdMap(VV),
          tV = this.getRemoteIdToIdMap(VV);
        return XV.map((XV => this.getId(VV, XV, PV, tV)))
      }
      getRemoteId(VV, XV, PV) {
        const tV = PV || this.getRemoteIdToIdMap(VV);
        if ("number" !== typeof XV) return XV;
        const pV = tV.get(XV);
        return pV || -1
      }
      getRemoteIds(VV, XV) {
        const PV = this.getRemoteIdToIdMap(VV);
        return XV.map((XV => this.getRemoteId(VV, XV, PV)))
      }
      reset(VV) {
        if (!VV) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(VV), this.iframeRemoteIdToIdMap.delete(VV)
      }
      getIdToRemoteIdMap(VV) {
        let XV = this.iframeIdToRemoteIdMap.get(VV);
        return XV || (XV = new Map, this.iframeIdToRemoteIdMap.set(VV, XV)), XV
      }
      getRemoteIdToIdMap(VV) {
        let XV = this.iframeRemoteIdToIdMap.get(VV);
        return XV || (XV = new Map, this.iframeRemoteIdToIdMap.set(VV, XV)), XV
      }
    }
    class gS {
      constructor(VV) {
        fV(this, "iframes", new WeakMap), fV(this, "crossOriginIframeMap", new WeakMap), fV(this, "crossOriginIframeMirror", new SS(NV)), fV(this, "crossOriginIframeStyleMirror"), fV(this, "crossOriginIframeRootIdMap", new WeakMap), fV(this, "mirror"), fV(this, "mutationCb"), fV(this, "wrappedEmit"), fV(this, "loadListener"), fV(this, "stylesheetManager"), fV(this, "recordCrossOriginIframes"), this.mutationCb = VV.mutationCb, this.wrappedEmit = VV.wrappedEmit, this.stylesheetManager = VV.stylesheetManager, this.recordCrossOriginIframes = VV.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new SS(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = VV.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(VV) {
        this.iframes.set(VV, !0), VV.contentWindow && this.crossOriginIframeMap.set(VV.contentWindow, VV)
      }
      addLoadListener(VV) {
        this.loadListener = VV
      }
      attachIframe(VV, XV) {
        var PV, tV;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(VV),
            nextId: null,
            node: XV
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (PV = VV.contentWindow) || PV.addEventListener("message", this.handleMessage.bind(this))), null == (tV = this.loadListener) || tV.call(this, VV), VV.contentDocument && VV.contentDocument.adoptedStyleSheets && VV.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(VV.contentDocument.adoptedStyleSheets, this.mirror.getId(VV.contentDocument))
      }
      handleMessage(VV) {
        const XV = VV;
        if ("rrweb" !== XV.data.type || XV.origin !== XV.data.origin) return;
        if (!VV.source) return;
        const PV = this.crossOriginIframeMap.get(VV.source);
        if (!PV) return;
        const tV = this.transformCrossOriginEvent(PV, XV.data.event);
        tV && this.wrappedEmit(tV, XV.data.isCheckout)
      }
      transformCrossOriginEvent(VV, XV) {
        var PV;
        switch (XV.type) {
          case aI.FullSnapshot: {
            this.crossOriginIframeMirror.reset(VV), this.crossOriginIframeStyleMirror.reset(VV), this.replaceIdOnNode(XV.data.node, VV);
            const PV = XV.data.node.id;
            return this.crossOriginIframeRootIdMap.set(VV, PV), this.patchRootIdOnNode(XV.data.node, PV), {
              timestamp: XV.timestamp,
              type: aI.IncrementalSnapshot,
              data: {
                source: iI.Mutation,
                adds: [{
                  parentId: this.mirror.getId(VV),
                  nextId: null,
                  node: XV.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case aI.Meta:
          case aI.Load:
          case aI.DomContentLoaded:
            return !1;
          case aI.Plugin:
            return XV;
          case aI.Custom:
            return this.replaceIds(XV.data.payload, VV, ["id", "parentId", "previousId", "nextId"]), XV;
          case aI.IncrementalSnapshot:
            switch (XV.data.source) {
              case iI.Mutation:
                return XV.data.adds.forEach((XV => {
                  this.replaceIds(XV, VV, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(XV.node, VV);
                  const PV = this.crossOriginIframeRootIdMap.get(VV);
                  PV && this.patchRootIdOnNode(XV.node, PV)
                })), XV.data.removes.forEach((XV => {
                  this.replaceIds(XV, VV, ["parentId", "id"])
                })), XV.data.attributes.forEach((XV => {
                  this.replaceIds(XV, VV, ["id"])
                })), XV.data.texts.forEach((XV => {
                  this.replaceIds(XV, VV, ["id"])
                })), XV;
              case iI.Drag:
              case iI.TouchMove:
              case iI.MouseMove:
                return XV.data.positions.forEach((XV => {
                  this.replaceIds(XV, VV, ["id"])
                })), XV;
              case iI.ViewportResize:
                return !1;
              case iI.MediaInteraction:
              case iI.MouseInteraction:
              case iI.Scroll:
              case iI.CanvasMutation:
              case iI.Input:
                return this.replaceIds(XV.data, VV, ["id"]), XV;
              case iI.StyleSheetRule:
              case iI.StyleDeclaration:
                return this.replaceIds(XV.data, VV, ["id"]), this.replaceStyleIds(XV.data, VV, ["styleId"]), XV;
              case iI.Font:
                return XV;
              case iI.Selection:
                return XV.data.Lw.forEach((XV => {
                  this.replaceIds(XV, VV, ["start", "end"])
                })), XV;
              case iI.AdoptedStyleSheet:
                return this.replaceIds(XV.data, VV, ["id"]), this.replaceStyleIds(XV.data, VV, ["styleIds"]), null == (PV = XV.data.styles) || PV.forEach((XV => {
                  this.replaceStyleIds(XV, VV, ["styleId"])
                })), XV
            }
        }
        return !1
      }
      replace(VV, XV, PV, tV) {
        for (const pV of tV)(Array.isArray(XV[pV]) || "number" === typeof XV[pV]) && (Array.isArray(XV[pV]) ? XV[pV] = VV.getIds(PV, XV[pV]) : XV[pV] = VV.getId(PV, XV[pV]));
        return XV
      }
      replaceIds(VV, XV, PV) {
        return this.replace(this.crossOriginIframeMirror, VV, XV, PV)
      }
      replaceStyleIds(VV, XV, PV) {
        return this.replace(this.crossOriginIframeStyleMirror, VV, XV, PV)
      }
      replaceIdOnNode(VV, XV) {
        this.replaceIds(VV, XV, ["id", "rootId"]), "childNodes" in VV && VV.childNodes.forEach((VV => {
          this.replaceIdOnNode(VV, XV)
        }))
      }
      patchRootIdOnNode(VV, XV) {
        VV.type === QI.Document || VV.rootId || (VV.rootId = XV), "childNodes" in VV && VV.childNodes.forEach((VV => {
          this.patchRootIdOnNode(VV, XV)
        }))
      }
    }
    class jS {
      constructor(VV) {
        fV(this, "shadowDoms", new WeakSet), fV(this, "mutationCb"), fV(this, "scrollCb"), fV(this, "bypassOptions"), fV(this, "mirror"), fV(this, "restoreHandlers", []), this.mutationCb = VV.mutationCb, this.scrollCb = VV.scrollCb, this.bypassOptions = VV.bypassOptions, this.mirror = VV.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(VV, XV) {
        if (!CV(VV)) return;
        if (this.shadowDoms.has(VV)) return;
        this.shadowDoms.add(VV);
        const [PV] = yI({
          ...this.bypassOptions,
          doc: XV,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, VV);
        this.restoreHandlers.push((() => PV.disconnect())), this.restoreHandlers.push(HI({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: VV,
          mirror: this.mirror
        })), setTimeout((() => {
          VV.adoptedStyleSheets && VV.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(VV.adoptedStyleSheets, this.mirror.getId(XI.host(VV))), this.restoreHandlers.push(tS({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, VV))
        }), 0)
      }
      observeAttachShadow(VV) {
        VV.contentWindow && VV.contentDocument && this.patchAttachShadow(VV.contentWindow.Element, VV.contentDocument)
      }
      patchAttachShadow(VV, XV) {
        const PV = this;
        this.restoreHandlers.push(VI(VV.prototype, "attachShadow", (function(VV) {
          return function(tV) {
            const pV = VV.call(this, tV),
              fV = XI.shadowRoot(this);
            return fV && dI(this) && PV.addShadowRoot(fV, XV), pV
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((VV => {
          try {
            VV()
          } catch (XV) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var ZS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", cS = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), bS = 0; bS < 64; bS++) cS[ZS.charCodeAt(bS)] = bS;
    const kS = new Map;
    const LS = (VV, XV, PV) => {
      if (!VV || !nS(VV, XV) && "object" !== typeof VV) return;
      const tV = function(VV, XV) {
        let PV = kS.get(VV);
        return PV || (PV = new Map, kS.set(VV, PV)), PV.has(XV) || PV.set(XV, []), PV.get(XV)
      }(PV, VV.constructor.name);
      let pV = tV.indexOf(VV);
      return -1 === pV && (pV = tV.length, tV.push(VV)), pV
    };

    function TS(VV, XV, PV) {
      if (VV instanceof Array) return VV.map((VV => TS(VV, XV, PV)));
      if (null === VV) return VV;
      if (VV instanceof Float32Array || VV instanceof Float64Array || VV instanceof Int32Array || VV instanceof Uint32Array || VV instanceof Uint8Array || VV instanceof Uint16Array || VV instanceof Int16Array || VV instanceof Int8Array || VV instanceof Uint8ClampedArray) {
        return {
          rr_type: VV.constructor.name,
          args: [Object.values(VV)]
        }
      }
      if (VV instanceof ArrayBuffer) {
        return {
          rr_type: VV.constructor.name,
          base64: function(VV) {
            var XV, PV = new Uint8Array(VV),
              tV = PV.length,
              pV = "";
            for (XV = 0; XV < tV; XV += 3) pV += ZS[PV[XV] >> 2], pV += ZS[(3 & PV[XV]) << 4 | PV[XV + 1] >> 4], pV += ZS[(15 & PV[XV + 1]) << 2 | PV[XV + 2] >> 6], pV += ZS[63 & PV[XV + 2]];
            return tV % 3 === 2 ? pV = pV.substring(0, pV.length - 1) + "=" : tV % 3 === 1 && (pV = pV.substring(0, pV.length - 2) + "=="), pV
          }(VV)
        }
      }
      if (VV instanceof DataView) {
        return {
          rr_type: VV.constructor.name,
          args: [TS(VV.buffer, XV, PV), VV.byteOffset, VV.byteLength]
        }
      }
      if (VV instanceof HTMLImageElement) {
        const XV = VV.constructor.name,
          {
            src: PV
          } = VV;
        return {
          rr_type: XV,
          src: PV
        }
      }
      if (VV instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: VV.toDataURL()
        }
      }
      if (VV instanceof ImageData) {
        return {
          rr_type: VV.constructor.name,
          args: [TS(VV.data, XV, PV), VV.width, VV.height]
        }
      }
      if (nS(VV, XV) || "object" === typeof VV) {
        return {
          rr_type: VV.constructor.name,
          index: LS(VV, XV, PV)
        }
      }
      return VV
    }
    const wS = (VV, XV, PV) => VV.map((VV => TS(VV, XV, PV))),
      nS = (VV, XV) => {
        const PV = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((VV => "function" === typeof XV[VV]));
        return Boolean(PV.find((PV => VV instanceof XV[PV])))
      };

    function eS(VV, XV, PV, tV) {
      const pV = [];
      try {
        const fV = VI(VV.HTMLCanvasElement.prototype, "getContext", (function(VV) {
          return function(pV) {
            for (var fV = arguments.length, IV = new Array(fV > 1 ? fV - 1 : 0), SV = 1; SV < fV; SV++) IV[SV - 1] = arguments[SV];
            if (!cI(this, XV, PV, !0)) {
              const VV = function(VV) {
                return "experimental-webgl" === VV ? "webgl" : VV
              }(pV);
              if ("__context" in this || (this.__context = VV), tV && ["webgl", "webgl2"].includes(VV))
                if (IV[0] && "object" === typeof IV[0]) {
                  const VV = IV[0];
                  VV.preserveDrawingBuffer || (VV.preserveDrawingBuffer = !0)
                } else IV.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return VV.apply(this, [pV, ...IV])
          }
        }));
        pV.push(fV)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        pV.forEach((VV => VV()))
      }
    }

    function sS(VV, XV, PV, tV, pV, fV) {
      const IV = [],
        SV = Object.getOwnPropertyNames(VV);
      for (const gV of SV)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(gV)) try {
          if ("function" !== typeof VV[gV]) continue;
          const SV = VI(VV, gV, (function(VV) {
            return function() {
              for (var IV = arguments.length, SV = new Array(IV), jV = 0; jV < IV; jV++) SV[jV] = arguments[jV];
              const ZV = VV.apply(this, SV);
              if (LS(ZV, fV, this), "tagName" in this.canvas && !cI(this.canvas, tV, pV, !0)) {
                const VV = wS(SV, fV, this),
                  tV = {
                    type: XV,
                    property: gV,
                    args: VV
                  };
                PV(this.canvas, tV)
              }
              return ZV
            }
          }));
          IV.push(SV)
        } catch {
          const tV = II(VV, gV, {
            set(VV) {
              PV(this.canvas, {
                type: XV,
                property: gV,
                args: [VV],
                setter: !0
              })
            }
          });
          IV.push(tV)
        }
      return IV
    }
    const YS = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      US = "undefined" !== typeof self && self.Blob && new Blob([YS], {
        type: "text/javascript;charset=utf-8"
      });

    function CS(VV) {
      let XV;
      try {
        if (XV = US && (self.URL || self.webkitURL).createObjectURL(US), !XV) throw "";
        const PV = new Worker(XV, {
          name: null == VV ? void 0 : VV.name
        });
        return PV.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(XV)
        })), PV
      } catch (PV) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(YS), {
          name: null == VV ? void 0 : VV.name
        })
      } finally {
        XV && (self.URL || self.webkitURL).revokeObjectURL(XV)
      }
    }
    class lS {
      constructor(VV) {
        fV(this, "pendingCanvasMutations", new Map), fV(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), fV(this, "mirror"), fV(this, "mutationCb"), fV(this, "resetObservers"), fV(this, "frozen", !1), fV(this, "locked", !1), fV(this, "processMutation", ((VV, XV) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(VV) || this.pendingCanvasMutations.set(VV, []), this.pendingCanvasMutations.get(VV).push(XV)
        }));
        const {
          sampling: XV = "all",
          win: PV,
          blockClass: tV,
          blockSelector: pV,
          recordCanvas: IV,
          dataURLOptions: SV
        } = VV;
        this.mutationCb = VV.mutationCb, this.mirror = VV.mirror, IV && "all" === XV && this.initCanvasMutationObserver(PV, tV, pV), IV && "number" === typeof XV && this.initCanvasFPSObserver(XV, PV, tV, pV, {
          dataURLOptions: SV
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
      initCanvasFPSObserver(VV, XV, PV, tV, pV) {
        const fV = eS(XV, PV, tV, !0),
          IV = new Map,
          SV = new CS;
        SV.onmessage = VV => {
          const {
            id: XV
          } = VV.data;
          if (IV.set(XV, !1), !("base64" in VV.data)) return;
          const {
            base64: PV,
            type: tV,
            width: pV,
            height: fV
          } = VV.data;
          this.mutationCb({
            id: XV,
            type: vI["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, pV, fV]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: PV
                  }],
                  type: tV
                }]
              }, 0, 0]
            }]
          })
        };
        const gV = 1e3 / VV;
        let jV, ZV = 0;
        const cV = VV => {
          ZV && VV - ZV < gV || (ZV = VV, (() => {
            const VV = [];
            return XV.document.querySelectorAll("canvas").forEach((XV => {
              cI(XV, PV, tV, !0) || VV.push(XV)
            })), VV
          })().forEach((async VV => {
            var XV;
            const PV = this.mirror.getId(VV);
            if (IV.get(PV)) return;
            if (0 === VV.width || 0 === VV.height) return;
            if (IV.set(PV, !0), ["webgl", "webgl2"].includes(VV.__context)) {
              const PV = VV.getContext(VV.__context);
              !1 === (null == (XV = null == PV ? void 0 : PV.getContextAttributes()) ? void 0 : XV.preserveDrawingBuffer) && PV.clear(PV.COLOR_BUFFER_BIT)
            }
            const tV = await createImageBitmap(VV);
            SV.postMessage({
              id: PV,
              bitmap: tV,
              width: VV.width,
              height: VV.height,
              dataURLOptions: pV.dataURLOptions
            }, [tV])
          }))), jV = requestAnimationFrame(cV)
        };
        jV = requestAnimationFrame(cV), this.resetObservers = () => {
          fV(), cancelAnimationFrame(jV)
        }
      }
      initCanvasMutationObserver(VV, XV, PV) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const tV = eS(VV, XV, PV, !1),
          pV = function(VV, XV, PV, tV) {
            const pV = [],
              fV = Object.getOwnPropertyNames(XV.CanvasRenderingContext2D.prototype);
            for (const IV of fV) try {
              if ("function" !== typeof XV.CanvasRenderingContext2D.prototype[IV]) continue;
              const fV = VI(XV.CanvasRenderingContext2D.prototype, IV, (function(pV) {
                return function() {
                  for (var fV = arguments.length, SV = new Array(fV), gV = 0; gV < fV; gV++) SV[gV] = arguments[gV];
                  return cI(this.canvas, PV, tV, !0) || setTimeout((() => {
                    const PV = wS(SV, XV, this);
                    VV(this.canvas, {
                      type: vI["2D"],
                      property: IV,
                      args: PV
                    })
                  }), 0), pV.apply(this, SV)
                }
              }));
              pV.push(fV)
            } catch {
              const PV = II(XV.CanvasRenderingContext2D.prototype, IV, {
                set(XV) {
                  VV(this.canvas, {
                    type: vI["2D"],
                    property: IV,
                    args: [XV],
                    setter: !0
                  })
                }
              });
              pV.push(PV)
            }
            return () => {
              pV.forEach((VV => VV()))
            }
          }(this.processMutation.bind(this), VV, XV, PV),
          fV = function(VV, XV, PV, tV) {
            const pV = [];
            return "undefined" !== typeof XV.WebGLRenderingContext && pV.push(...sS(XV.WebGLRenderingContext.prototype, vI.WebGL, VV, PV, tV, XV)), "undefined" !== typeof XV.WebGL2RenderingContext && pV.push(...sS(XV.WebGL2RenderingContext.prototype, vI.WebGL2, VV, PV, tV, XV)), () => {
              pV.forEach((VV => VV()))
            }
          }(this.processMutation.bind(this), VV, XV, PV);
        this.resetObservers = () => {
          tV(), pV(), fV()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const VV = XV => {
          this.rafStamps.latestId = XV, requestAnimationFrame(VV)
        };
        requestAnimationFrame(VV)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((VV, XV) => {
          const PV = this.mirror.getId(XV);
          this.flushPendingCanvasMutationFor(XV, PV)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(VV, XV) {
        if (this.frozen || this.locked) return;
        const PV = this.pendingCanvasMutations.get(VV);
        if (!PV || -1 === XV) return;
        const tV = PV.map((VV => {
            const {
              type: XV,
              ...PV
            } = VV;
            return PV
          })),
          {
            type: pV
          } = PV[0];
        this.mutationCb({
          id: XV,
          type: pV,
          commands: tV
        }), this.pendingCanvasMutations.delete(VV)
      }
    }
    class ES {
      constructor(VV) {
        fV(this, "trackedLinkElements", new WeakSet), fV(this, "mutationCb"), fV(this, "adoptedStyleSheetCb"), fV(this, "styleMirror", new FI), this.mutationCb = VV.mutationCb, this.adoptedStyleSheetCb = VV.adoptedStyleSheetCb
      }
      attachLinkElement(VV, XV) {
        "_cssText" in XV.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: XV.id,
            attributes: XV.attributes
          }]
        }), this.trackLinkElement(VV)
      }
      trackLinkElement(VV) {
        this.trackedLinkElements.has(VV) || (this.trackedLinkElements.add(VV), this.trackStylesheetInLinkElement(VV))
      }
      adoptStyleSheets(VV, XV) {
        if (0 === VV.length) return;
        const PV = {
            id: XV,
            styleIds: []
          },
          tV = [];
        for (const pV of VV) {
          let VV;
          this.styleMirror.has(pV) ? VV = this.styleMirror.getId(pV) : (VV = this.styleMirror.add(pV), tV.push({
            styleId: VV,
            rules: Array.from(pV.rules || CSSRule, ((VV, XV) => ({
              rule: EV(VV, pV.href),
              index: XV
            })))
          })), PV.styleIds.push(VV)
        }
        tV.length > 0 && (PV.styles = tV), this.adoptedStyleSheetCb(PV)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(VV) {}
    }
    class OS {
      constructor() {
        fV(this, "nodeMap", new WeakMap), fV(this, "active", !1)
      }
      inOtherBuffer(VV, XV) {
        const PV = this.nodeMap.get(VV);
        return PV && Array.from(PV).some((VV => VV !== XV))
      }
      add(VV, XV) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(VV, (this.nodeMap.get(VV) || new Set).add(XV))
      }
      destroy() {}
    }
    let FS, KS, rS, WS = !1;
    try {
      if (2 !== Array.from([1], (VV => 2 * VV))[0]) {
        const VV = document.createElement("iframe");
        document.body.appendChild(VV), Array.from = (null == (tV = VV.contentWindow) ? void 0 : tV.Array.from) || Array.from, document.body.removeChild(VV)
      }
    } catch (Tg) {
      console.debug("Unable to override Array.from", Tg)
    }
    const dS = FV();

    function aS() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: XV,
        checkoutEveryNms: PV,
        checkoutEveryNth: tV,
        blockClass: pV = "rr-block",
        blockSelector: fV = null,
        ignoreClass: IV = "rr-ignore",
        ignoreSelector: SV = null,
        maskTextClass: gV = "rr-mask",
        maskTextSelector: jV = null,
        inlineStylesheet: ZV = !0,
        maskAllInputs: cV,
        maskInputOptions: bV,
        slimDOMOptions: kV,
        maskInputFn: LV,
        maskTextFn: TV,
        hooks: wV,
        packFn: nV,
        sampling: eV = {},
        dataURLOptions: sV = {},
        mousemoveWait: YV,
        recordDOM: UV = !0,
        recordCanvas: CV = !1,
        recordCrossOriginIframes: lV = !1,
        recordAfter: EV = ("DOMContentLoaded" === VV.recordAfter ? VV.recordAfter : "load"),
        userTriggeredOnInput: FV = !1,
        collectFonts: KV = !1,
        inlineImages: rV = !1,
        plugins: WV,
        keepIframeSrcFn: dV = () => !1,
        ignoreCSSAttributes: aV = new Set([]),
        errorHandler: iV
      } = VV;
      NI = iV;
      const zV = !lV || window.parent === window;
      let uV = !1;
      if (!zV) try {
        window.parent.document && (uV = !1)
      } catch (AV) {
        uV = !0
      }
      if (zV && !XV) throw new Error("emit function is required");
      if (!zV && !uV) return () => {};
      void 0 !== YV && void 0 === eV.mousemove && (eV.mousemove = YV), dS.reset();
      const vV = !0 === cV ? {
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
        } : void 0 !== bV ? bV : {
          password: !0
        },
        DV = SX(kV);
      let BV;
      wI();
      let QV = 0;
      const oV = VV => {
        for (const XV of WV || []) XV.eventProcessor && (VV = XV.eventProcessor(VV));
        return nV && !uV && (VV = nV(VV)), VV
      };
      FS = (VV, pV) => {
        var fV;
        const IV = VV;
        if (IV.timestamp = mf(), !(null == (fV = MI[0]) ? void 0 : fV.isFrozen()) || IV.type === aI.FullSnapshot || IV.type === aI.IncrementalSnapshot && IV.data.source === iI.Mutation || MI.forEach((VV => VV.unfreeze())), zV) null == XV || XV(oV(IV), pV);
        else if (uV) {
          const VV = {
            type: "rrweb",
            event: oV(IV),
            origin: window.location.origin,
            isCheckout: pV
          };
          window.parent.postMessage(VV, "*")
        }
        if (IV.type === aI.FullSnapshot) BV = IV, QV = 0;
        else if (IV.type === aI.IncrementalSnapshot) {
          if (IV.data.source === iI.Mutation && IV.data.isAttachIframe) return;
          QV++;
          const VV = tV && QV >= tV,
            XV = PV && IV.timestamp - BV.timestamp > PV;
          (VV || XV) && KS(!0)
        }
      };
      const hV = VV => {
          FS({
            type: aI.IncrementalSnapshot,
            data: {
              source: iI.Mutation,
              ...VV
            }
          })
        },
        qV = VV => FS({
          type: aI.IncrementalSnapshot,
          data: {
            source: iI.Scroll,
            ...VV
          }
        }),
        GV = VV => FS({
          type: aI.IncrementalSnapshot,
          data: {
            source: iI.CanvasMutation,
            ...VV
          }
        }),
        JV = new ES({
          mutationCb: hV,
          adoptedStyleSheetCb: VV => FS({
            type: aI.IncrementalSnapshot,
            data: {
              source: iI.AdoptedStyleSheet,
              ...VV
            }
          })
        }),
        NV = new gS({
          mirror: dS,
          mutationCb: hV,
          stylesheetManager: JV,
          recordCrossOriginIframes: lV,
          wrappedEmit: FS
        });
      for (const OV of WV || []) OV.getMirror && OV.getMirror({
        nodeMirror: dS,
        crossOriginIframeMirror: NV.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: NV.crossOriginIframeStyleMirror
      });
      const RV = new OS;
      rS = new lS({
        recordCanvas: CV,
        mutationCb: GV,
        win: window,
        blockClass: pV,
        blockSelector: fV,
        mirror: dS,
        sampling: eV.canvas,
        dataURLOptions: sV
      });
      const MV = new jS({
        mutationCb: hV,
        scrollCb: qV,
        bypassOptions: {
          blockClass: pV,
          blockSelector: fV,
          maskTextClass: gV,
          maskTextSelector: jV,
          inlineStylesheet: ZV,
          maskInputOptions: vV,
          dataURLOptions: sV,
          maskTextFn: TV,
          maskInputFn: LV,
          recordCanvas: CV,
          inlineImages: rV,
          sampling: eV,
          slimDOMOptions: DV,
          iframeManager: NV,
          stylesheetManager: JV,
          canvasManager: rS,
          keepIframeSrcFn: dV,
          processedNodeManager: RV
        },
        mirror: dS
      });
      KS = function() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!UV) return;
        FS({
          type: aI.Meta,
          data: {
            href: window.location.href,
            width: jI(),
            height: gI()
          }
        }, VV), JV.reset(), MV.init(), MI.forEach((VV => VV.lock()));
        const XV = function(VV, XV) {
          const {
            mirror: PV = new OV,
            blockClass: tV = "rr-block",
            blockSelector: pV = null,
            maskTextClass: fV = "rr-mask",
            maskTextSelector: IV = null,
            inlineStylesheet: SV = !0,
            inlineImages: gV = !1,
            recordCanvas: jV = !1,
            maskAllInputs: ZV = !1,
            maskTextFn: cV,
            maskInputFn: bV,
            slimDOM: kV = !1,
            dataURLOptions: LV,
            preserveWhiteSpace: TV,
            onSerialize: wV,
            onIframeLoad: nV,
            iframeLoadTimeout: eV,
            onStylesheetLoad: sV,
            stylesheetLoadTimeout: YV,
            keepIframeSrcFn: UV = () => !1
          } = XV;
          return gX(VV, {
            doc: VV,
            mirror: PV,
            blockClass: tV,
            blockSelector: pV,
            maskTextClass: fV,
            maskTextSelector: IV,
            skipChild: !1,
            inlineStylesheet: SV,
            maskInputOptions: !0 === ZV ? {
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
            } : !1 === ZV ? {
              password: !0
            } : ZV,
            maskTextFn: cV,
            maskInputFn: bV,
            slimDOMOptions: SX(kV),
            dataURLOptions: LV,
            inlineImages: gV,
            recordCanvas: jV,
            preserveWhiteSpace: TV,
            onSerialize: wV,
            onIframeLoad: nV,
            iframeLoadTimeout: eV,
            onStylesheetLoad: sV,
            stylesheetLoadTimeout: YV,
            keepIframeSrcFn: UV,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: dS,
          blockClass: pV,
          blockSelector: fV,
          maskTextClass: gV,
          maskTextSelector: jV,
          inlineStylesheet: ZV,
          maskAllInputs: vV,
          maskTextFn: TV,
          maskInputFn: LV,
          slimDOM: DV,
          dataURLOptions: sV,
          recordCanvas: CV,
          inlineImages: rV,
          onSerialize: VV => {
            sI(VV, dS) && NV.addIframe(VV), YI(VV, dS) && JV.trackLinkElement(VV), CI(VV) && MV.addShadowRoot(XI.shadowRoot(VV), document)
          },
          onIframeLoad: (VV, XV) => {
            NV.attachIframe(VV, XV), MV.observeAttachShadow(VV)
          },
          onStylesheetLoad: (VV, XV) => {
            JV.attachLinkElement(VV, XV)
          },
          keepIframeSrcFn: dV
        });
        if (!XV) return console.warn("Failed to snapshot the document");
        FS({
          type: aI.FullSnapshot,
          data: {
            node: XV,
            initialOffset: SI(window)
          }
        }, VV), MI.forEach((VV => VV.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && JV.adoptStyleSheets(document.adoptedStyleSheets, dS.getId(document))
      };
      try {
        const VV = [],
          XV = VV => {
            var XV;
            return RI(pS)({
              mutationCb: hV,
              mousemoveCb: (VV, XV) => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: XV,
                  positions: VV
                }
              }),
              mouseInteractionCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.MouseInteraction,
                  ...VV
                }
              }),
              scrollCb: qV,
              viewportResizeCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.ViewportResize,
                  ...VV
                }
              }),
              inputCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.Input,
                  ...VV
                }
              }),
              mediaInteractionCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.MediaInteraction,
                  ...VV
                }
              }),
              styleSheetRuleCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.StyleSheetRule,
                  ...VV
                }
              }),
              styleDeclarationCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.StyleDeclaration,
                  ...VV
                }
              }),
              canvasMutationCb: GV,
              fontCb: VV => FS({
                type: aI.IncrementalSnapshot,
                data: {
                  source: iI.Font,
                  ...VV
                }
              }),
              selectionCb: VV => {
                FS({
                  type: aI.IncrementalSnapshot,
                  data: {
                    source: iI.Selection,
                    ...VV
                  }
                })
              },
              customElementCb: VV => {
                FS({
                  type: aI.IncrementalSnapshot,
                  data: {
                    source: iI.CustomElement,
                    ...VV
                  }
                })
              },
              blockClass: pV,
              ignoreClass: IV,
              ignoreSelector: SV,
              maskTextClass: gV,
              maskTextSelector: jV,
              maskInputOptions: vV,
              inlineStylesheet: ZV,
              sampling: eV,
              recordDOM: UV,
              recordCanvas: CV,
              inlineImages: rV,
              userTriggeredOnInput: FV,
              collectFonts: KV,
              doc: VV,
              maskInputFn: LV,
              maskTextFn: TV,
              keepIframeSrcFn: dV,
              blockSelector: fV,
              slimDOMOptions: DV,
              dataURLOptions: sV,
              mirror: dS,
              iframeManager: NV,
              stylesheetManager: JV,
              shadowDomManager: MV,
              processedNodeManager: RV,
              canvasManager: rS,
              ignoreCSSAttributes: aV,
              plugins: (null == (XV = null == WV ? void 0 : WV.filter((VV => VV.observer))) ? void 0 : XV.map((VV => ({
                observer: VV.observer,
                options: VV.options,
                callback: XV => FS({
                  type: aI.Plugin,
                  data: {
                    plugin: VV.name,
                    payload: XV
                  }
                })
              })))) || []
            }, wV)
          };
        NV.addLoadListener((PV => {
          try {
            VV.push(XV(PV.contentDocument))
          } catch (tV) {
            console.warn(tV)
          }
        }));
        const PV = () => {
          KS(), VV.push(XV(document)), WS = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? PV() : (VV.push(PI("DOMContentLoaded", (() => {
          FS({
            type: aI.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === EV && PV()
        }))), VV.push(PI("load", (() => {
          FS({
            type: aI.Load,
            data: {}
          }), "load" === EV && PV()
        }), window))), () => {
          VV.forEach((VV => {
            try {
              VV()
            } catch (XV) {
              String(XV).toLowerCase().includes("cross-origin") || console.warn(XV)
            }
          })), RV.destroy(), WS = !1, NI = void 0
        }
      } catch (yV) {
        console.warn(yV)
      }
    }

    function iS() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in XV.documentElement.style && !0 !== VV.__forceSmoothScrollPolyfill__) return;
      const PV = VV.HTMLElement || VV.Element,
        tV = {
          scroll: VV.scroll || VV.scrollTo,
          scrollBy: VV.scrollBy,
          elementScroll: PV.prototype.scroll || SV,
          scrollIntoView: PV.prototype.scrollIntoView
        },
        pV = VV.performance && VV.performance.now ? VV.performance.now.bind(VV.performance) : Date.now;
      const fV = (IV = VV.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(IV) ? 1 : 0);
      var IV;

      function SV(VV, XV) {
        this.scrollLeft = VV, this.scrollTop = XV
      }

      function gV(VV) {
        if (null === VV || "object" !== typeof VV || void 0 === VV.behavior || "auto" === VV.behavior || "instant" === VV.behavior) return !0;
        if ("object" === typeof VV && "smooth" === VV.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + VV.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function jV(VV, XV) {
        return "Y" === XV ? VV.clientHeight + fV < VV.scrollHeight : "X" === XV ? VV.clientWidth + fV < VV.scrollWidth : void 0
      }

      function ZV(XV, PV) {
        const tV = VV.getComputedStyle(XV, null)["overflow" + PV];
        return "auto" === tV || "scroll" === tV
      }

      function cV(VV) {
        const XV = jV(VV, "Y") && ZV(VV, "Y"),
          PV = jV(VV, "X") && ZV(VV, "X");
        return XV || PV
      }

      function bV(XV) {
        let PV, tV, fV, IV = (pV() - XV.startTime) / 468;
        var SV;
        IV = IV > 1 ? 1 : IV, SV = IV, PV = .5 * (1 - Math.cos(Math.PI * SV)), tV = XV.startX + (XV.x - XV.startX) * PV, fV = XV.startY + (XV.y - XV.startY) * PV, XV.method.call(XV.scrollable, tV, fV), tV === XV.x && fV === XV.y || VV.requestAnimationFrame(bV.bind(VV, XV))
      }

      function kV(PV, fV, IV) {
        let gV, jV, ZV, cV;
        const kV = pV();
        PV === XV.body ? (gV = VV, jV = VV.scrollX || VV.pageXOffset, ZV = VV.scrollY || VV.pageYOffset, cV = tV.scroll) : (gV = PV, jV = PV.scrollLeft, ZV = PV.scrollTop, cV = SV), bV({
          scrollable: gV,
          method: cV,
          startTime: kV,
          startX: jV,
          startY: ZV,
          x: fV,
          y: IV
        })
      }
      VV.scroll = VV.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== gV(arguments[0]) ? kV.call(VV, XV.body, void 0 !== arguments[0].left ? ~~arguments[0].left : VV.scrollX || VV.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : VV.scrollY || VV.pageYOffset) : tV.scroll.call(VV, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : VV.scrollX || VV.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : VV.scrollY || VV.pageYOffset))
      }, VV.scrollBy = function() {
        void 0 !== arguments[0] && (gV(arguments[0]) ? tV.scrollBy.call(VV, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : kV.call(VV, XV.body, ~~arguments[0].left + (VV.scrollX || VV.pageXOffset), ~~arguments[0].top + (VV.scrollY || VV.pageYOffset)))
      }, PV.prototype.scroll = PV.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === gV(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void tV.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const VV = arguments[0].left,
          XV = arguments[0].top;
        kV.call(this, this, "undefined" === typeof VV ? this.scrollLeft : ~~VV, "undefined" === typeof XV ? this.scrollTop : ~~XV)
      }, PV.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== gV(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : tV.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, PV.prototype.scrollIntoView = function() {
        if (!0 === gV(arguments[0])) return void tV.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const PV = function(VV) {
            for (; VV !== XV.body && !1 === cV(VV);) VV = VV.parentNode || VV.host;
            return VV
          }(this),
          pV = PV.getBoundingClientRect(),
          fV = this.getBoundingClientRect();
        PV !== XV.body ? (kV.call(this, PV, PV.scrollLeft + fV.left - pV.left, PV.scrollTop + fV.top - pV.top), "fixed" !== VV.getComputedStyle(PV).position && VV.scrollBy({
          left: pV.left,
          top: pV.top,
          behavior: "smooth"
        })) : VV.scrollBy({
          left: fV.left,
          top: fV.top,
          behavior: "smooth"
        })
      }
    }
    aS.addCustomEvent = (VV, XV) => {
      if (!WS) throw new Error("please add custom event after start recording");
      FS({
        type: aI.Custom,
        data: {
          tag: VV,
          payload: XV
        }
      })
    }, aS.freezePage = () => {
      MI.forEach((VV => VV.freeze()))
    }, aS.takeFullSnapshot = VV => {
      if (!WS) throw new Error("please take full snapshot after start recording");
      KS(VV)
    }, aS.mirror = dS;
    class zS {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          XV = arguments.length > 1 ? arguments[1] : void 0;
        fV(this, "timeOffset", 0), fV(this, "speed"), fV(this, "actions"), fV(this, "raf", null), fV(this, "lastTimestamp"), this.actions = VV, this.speed = XV.speed
      }
      addAction(VV) {
        const XV = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= VV.delay) this.actions.push(VV);
        else {
          const XV = this.findActionIndex(VV);
          this.actions.splice(XV, 0, VV)
        }
        XV && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const VV = performance.now();
        for (this.timeOffset += (VV - this.lastTimestamp) * this.speed, this.lastTimestamp = VV; this.actions.length;) {
          const VV = this.actions[0];
          if (!(this.timeOffset >= VV.delay)) break;
          this.actions.shift(), VV.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(VV) {
        this.speed = VV
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(VV) {
        let XV = 0,
          PV = this.actions.length - 1;
        for (; XV <= PV;) {
          const tV = Math.floor((XV + PV) / 2);
          if (this.actions[tV].delay < VV.delay) XV = tV + 1;
          else {
            if (!(this.actions[tV].delay > VV.delay)) return tV + 1;
            PV = tV - 1
          }
        }
        return XV
      }
    }

    function uS(VV, XV) {
      if (VV.type === aI.IncrementalSnapshot && VV.data.source === iI.MouseMove && VV.data.positions && VV.data.positions.length) {
        const PV = VV.data.positions[0].timeOffset,
          tV = VV.timestamp + PV;
        return VV.delay = tV - XV, tV - XV
      }
      return VV.delay = VV.timestamp - XV, VV.delay
    }

    function vS(VV, XV) {
      var PV = "function" == typeof Symbol && VV[Symbol.iterator];
      if (!PV) return VV;
      var tV, pV, fV = PV.call(VV),
        IV = [];
      try {
        for (;
          (void 0 === XV || XV-- > 0) && !(tV = fV.next()).done;) IV.push(tV.value)
      } catch (SV) {
        pV = {
          error: SV
        }
      } finally {
        try {
          tV && !tV.done && (PV = fV.return) && PV.call(fV)
        } finally {
          if (pV) throw pV.error
        }
      }
      return IV
    }
    var DS, BS;
    (BS = DS || (DS = {}))[BS.NotStarted = 0] = "NotStarted", BS[BS.Running = 1] = "Running", BS[BS.Stopped = 2] = "Stopped";
    var QS = {
      type: "xstate.init"
    };

    function oS(VV) {
      return void 0 === VV ? [] : [].concat(VV)
    }

    function hS(VV) {
      return {
        type: "xstate.assign",
        assignment: VV
      }
    }

    function qS(VV, XV) {
      return "string" == typeof(VV = "string" == typeof VV && XV && XV[VV] ? XV[VV] : VV) ? {
        type: VV
      } : "function" == typeof VV ? {
        type: VV.name,
        exec: VV
      } : VV
    }

    function GS(VV) {
      return function(XV) {
        return VV === XV
      }
    }

    function JS(VV) {
      return "string" == typeof VV ? {
        type: VV
      } : VV
    }

    function NS(VV, XV) {
      return {
        value: VV,
        context: XV,
        actions: [],
        changed: !1,
        matches: GS(VV)
      }
    }

    function RS(VV, XV, PV) {
      var tV = XV,
        pV = !1;
      return [VV.filter((function(VV) {
        if ("xstate.assign" === VV.type) {
          pV = !0;
          var XV = Object.assign({}, tV);
          return "function" == typeof VV.assignment ? XV = VV.assignment(tV, PV) : Object.keys(VV.assignment).forEach((function(pV) {
            XV[pV] = "function" == typeof VV.assignment[pV] ? VV.assignment[pV](tV, PV) : VV.assignment[pV]
          })), tV = XV, !1
        }
        return !0
      })), tV, pV]
    }

    function MS(VV, XV) {
      void 0 === XV && (XV = {});
      var PV = vS(RS(oS(VV.states[VV.initial].entry).map((function(VV) {
          return qS(VV, XV.actions)
        })), VV.context, QS), 2),
        tV = PV[0],
        pV = PV[1],
        fV = {
          config: VV,
          _options: XV,
          initialState: {
            value: VV.initial,
            actions: tV,
            context: pV,
            matches: GS(VV.initial)
          },
          transition: function(XV, PV) {
            var tV, pV, IV = "string" == typeof XV ? {
                value: XV,
                context: VV.context
              } : XV,
              SV = IV.value,
              gV = IV.context,
              jV = JS(PV),
              ZV = VV.states[SV];
            if (ZV.on) {
              var cV = oS(ZV.on[jV.type]);
              try {
                for (var bV = function(VV) {
                    var XV = "function" == typeof Symbol && Symbol.iterator,
                      PV = XV && VV[XV],
                      tV = 0;
                    if (PV) return PV.call(VV);
                    if (VV && "number" == typeof VV.length) return {
                      next: function() {
                        return VV && tV >= VV.length && (VV = void 0), {
                          value: VV && VV[tV++],
                          done: !VV
                        }
                      }
                    };
                    throw new TypeError(XV ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(cV), kV = bV.next(); !kV.done; kV = bV.next()) {
                  var LV = kV.value;
                  if (void 0 === LV) return NS(SV, gV);
                  var TV = "string" == typeof LV ? {
                      target: LV
                    } : LV,
                    wV = TV.target,
                    nV = TV.actions,
                    eV = void 0 === nV ? [] : nV,
                    sV = TV.cond,
                    YV = void 0 === sV ? function() {
                      return !0
                    } : sV,
                    UV = void 0 === wV,
                    CV = null != wV ? wV : SV,
                    lV = VV.states[CV];
                  if (YV(gV, jV)) {
                    var EV = vS(RS((UV ? oS(eV) : [].concat(ZV.exit, eV, lV.entry).filter((function(VV) {
                        return VV
                      }))).map((function(VV) {
                        return qS(VV, fV._options.actions)
                      })), gV, jV), 3),
                      OV = EV[0],
                      FV = EV[1],
                      KV = EV[2],
                      rV = null != wV ? wV : SV;
                    return {
                      value: rV,
                      context: FV,
                      actions: OV,
                      changed: wV !== SV || OV.length > 0 || KV,
                      matches: GS(rV)
                    }
                  }
                }
              } catch (BS) {
                tV = {
                  error: BS
                }
              } finally {
                try {
                  kV && !kV.done && (pV = bV.return) && pV.call(bV)
                } finally {
                  if (tV) throw tV.error
                }
              }
            }
            return NS(SV, gV)
          }
        };
      return fV
    }
    var AS = function(VV, XV) {
      return VV.actions.forEach((function(PV) {
        var tV = PV.exec;
        return tV && tV(VV.context, XV)
      }))
    };

    function yS(VV) {
      var XV = VV.initialState,
        PV = DS.NotStarted,
        tV = new Set,
        pV = {
          _machine: VV,
          send: function(pV) {
            PV === DS.Running && (XV = VV.transition(XV, pV), AS(XV, JS(pV)), tV.forEach((function(VV) {
              return VV(XV)
            })))
          },
          subscribe: function(VV) {
            return tV.add(VV), VV(XV), {
              unsubscribe: function() {
                return tV.delete(VV)
              }
            }
          },
          start: function(tV) {
            if (tV) {
              var fV = "object" == typeof tV ? tV : {
                context: VV.config.context,
                value: tV
              };
              XV = {
                value: fV.value,
                actions: [],
                context: fV.context,
                matches: GS(fV.value)
              }
            }
            return PV = DS.Running, AS(XV, QS), pV
          },
          stop: function() {
            return PV = DS.Stopped, tV.clear(), pV
          },
          get state() {
            return XV
          },
          get status() {
            return PV
          }
        };
      return pV
    }

    function xS(VV, XV) {
      let {
        getCastFn: PV,
        applyEventsSynchronously: tV,
        emitter: pV
      } = XV;
      return yS(MS({
        id: "player",
        context: VV,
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
          castEvent: hS({
            lastPlayedEvent: (VV, XV) => "CAST_EVENT" === XV.type ? XV.payload.event : VV.lastPlayedEvent
          }),
          recordTimeOffset: hS(((VV, XV) => {
            let PV = VV.timeOffset;
            return "payload" in XV && "timeOffset" in XV.payload && (PV = XV.payload.timeOffset), {
              ...VV,
              timeOffset: PV,
              baselineTime: VV.events[0].timestamp + PV
            }
          })),
          play(VV) {
            var XV;
            const {
              timer: fV,
              events: IV,
              baselineTime: SV,
              lastPlayedEvent: gV
            } = VV;
            fV.clear();
            for (const PV of IV) uS(PV, SV);
            const jV = function(VV, XV) {
              for (let PV = VV.length - 1; PV >= 0; PV--) {
                const tV = VV[PV];
                if (tV.type === aI.Meta && tV.timestamp <= XV) return VV.slice(PV)
              }
              return VV
            }(IV, SV);
            let ZV = null == gV ? void 0 : gV.timestamp;
            (null == gV ? void 0 : gV.type) === aI.IncrementalSnapshot && gV.data.source === iI.MouseMove && (ZV = gV.timestamp + (null == (XV = gV.data.positions[0]) ? void 0 : XV.timeOffset)), SV < (ZV || 0) && pV.emit(BI.PlayBack);
            const cV = new Array;
            for (const tV of jV)
              if (!(ZV && ZV < SV && (tV.timestamp <= ZV || tV === gV)))
                if (tV.timestamp < SV) cV.push(tV);
                else {
                  const VV = PV(tV, !1);
                  fV.addAction({
                    doAction: () => {
                      VV()
                    },
                    delay: tV.delay
                  })
                } tV(cV), pV.emit(BI.Flush), fV.start()
          },
          pause(VV) {
            VV.timer.clear()
          },
          resetLastPlayedEvent: hS((VV => ({
            ...VV,
            lastPlayedEvent: null
          }))),
          startLive: hS({
            baselineTime: (VV, XV) => (VV.timer.start(), "TO_LIVE" === XV.type && XV.payload.baselineTime ? XV.payload.baselineTime : Date.now())
          }),
          addEvent: hS(((VV, XV) => {
            const {
              baselineTime: tV,
              timer: pV,
              events: fV
            } = VV;
            if ("ADD_EVENT" === XV.type) {
              const {
                event: VV
              } = XV.payload;
              uS(VV, tV);
              let IV = fV.length - 1;
              if (!fV[IV] || fV[IV].timestamp <= VV.timestamp) fV.push(VV);
              else {
                let XV = -1,
                  PV = 0;
                for (; PV <= IV;) {
                  const XV = Math.floor((PV + IV) / 2);
                  fV[XV].timestamp <= VV.timestamp ? PV = XV + 1 : IV = XV - 1
                } - 1 === XV && (XV = PV), fV.splice(XV, 0, VV)
              }
              const SV = VV.timestamp < tV,
                gV = PV(VV, SV);
              SV ? gV() : pV.isActive() && pV.addAction({
                doAction: () => {
                  gV()
                },
                delay: VV.delay
              })
            }
            return {
              ...VV,
              events: fV
            }
          }))
        }
      }))
    }
    const HS = new Map;

    function mS(VV, XV) {
      let PV = HS.get(VV);
      return PV || (PV = new Map, HS.set(VV, PV)), PV.has(XV) || PV.set(XV, []), PV.get(XV)
    }

    function Vg(VV, XV, PV) {
      return async tV => {
        if (tV && "object" === typeof tV && "rr_type" in tV) {
          if (PV && (PV.isUnchanged = !1), "ImageBitmap" === tV.rr_type && "args" in tV) {
            const pV = await Vg(VV, XV, PV)(tV.args);
            return await createImageBitmap.apply(null, pV)
          }
          if ("index" in tV) {
            if (PV || null === XV) return tV;
            const {
              rr_type: VV,
              index: pV
            } = tV;
            return mS(XV, VV)[pV]
          }
          if ("args" in tV) {
            const {
              rr_type: pV,
              args: fV
            } = tV;
            return new(0, window[pV])(...await Promise.all(fV.map(Vg(VV, XV, PV))))
          }
          if ("base64" in tV) return function(VV) {
            var XV, PV, tV, pV, fV, IV = .75 * VV.length,
              SV = VV.length,
              gV = 0;
            "=" === VV[VV.length - 1] && (IV--, "=" === VV[VV.length - 2] && IV--);
            var jV = new ArrayBuffer(IV),
              ZV = new Uint8Array(jV);
            for (XV = 0; XV < SV; XV += 4) PV = cS[VV.charCodeAt(XV)], tV = cS[VV.charCodeAt(XV + 1)], pV = cS[VV.charCodeAt(XV + 2)], fV = cS[VV.charCodeAt(XV + 3)], ZV[gV++] = PV << 2 | tV >> 4, ZV[gV++] = (15 & tV) << 4 | pV >> 2, ZV[gV++] = (3 & pV) << 6 | 63 & fV;
            return jV
          }(tV.base64);
          if ("src" in tV) {
            const XV = VV.get(tV.src);
            if (XV) return XV;
            {
              const XV = new Image;
              return XV.src = tV.src, VV.set(tV.src, XV), XV
            }
          }
          if ("data" in tV && "Blob" === tV.rr_type) {
            const pV = await Promise.all(tV.data.map(Vg(VV, XV, PV)));
            return new Blob(pV, {
              type: tV.type
            })
          }
        } else if (Array.isArray(tV)) {
          return await Promise.all(tV.map(Vg(VV, XV, PV)))
        }
        return tV
      }
    }
    const Xg = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Pg(VV) {
      let {
        mutation: XV,
        target: PV,
        type: tV,
        imageMap: pV,
        errorHandler: fV
      } = VV;
      try {
        const VV = function(VV, XV) {
          try {
            return XV === vI.WebGL ? VV.getContext("webgl") || VV.getContext("experimental-webgl") : VV.getContext("webgl2")
          } catch (PV) {
            return null
          }
        }(PV, tV);
        if (!VV) return;
        if (XV.setter) return void(VV[XV.property] = XV.args[0]);
        const fV = VV[XV.property],
          IV = await Promise.all(XV.args.map(Vg(pV, VV)));
        ! function(VV, XV) {
          if (!(null == XV ? void 0 : XV.constructor)) return;
          const {
            name: PV
          } = XV.constructor;
          if (!Xg.includes(PV)) return;
          const tV = mS(VV, PV);
          tV.includes(XV) || tV.push(XV)
        }(VV, fV.apply(VV, IV))
      } catch (IV) {
        fV(XV, IV)
      }
    }
    async function tg(VV) {
      let {
        event: XV,
        mutation: PV,
        target: tV,
        imageMap: pV,
        canvasEventMap: fV,
        errorHandler: IV
      } = VV;
      try {
        const VV = fV.get(XV) || PV,
          SV = "commands" in VV ? VV.commands : [VV];
        if ([vI.WebGL, vI.WebGL2].includes(PV.type)) {
          for (let VV = 0; VV < SV.length; VV++) {
            const XV = SV[VV];
            await Pg({
              mutation: XV,
              type: PV.type,
              target: tV,
              imageMap: pV,
              errorHandler: IV
            })
          }
          return
        }
        await async function(VV) {
          let {
            event: XV,
            mutations: PV,
            target: tV,
            imageMap: pV,
            errorHandler: fV
          } = VV;
          const IV = tV.getContext("2d");
          if (!IV) return void fV(PV[0], new Error("Canvas context is null"));
          const SV = PV.map((async VV => Promise.all(VV.args.map(Vg(pV, IV)))));
          (await Promise.all(SV)).forEach(((VV, tV) => {
            const SV = PV[tV];
            try {
              if (SV.setter) return void(IV[SV.property] = SV.args[0]);
              const PV = IV[SV.property];
              "drawImage" === SV.property && "string" === typeof SV.args[0] ? (pV.get(XV), PV.apply(IV, SV.args)) : PV.apply(IV, VV)
            } catch (gV) {
              fV(SV, gV)
            }
          }))
        }({
          event: XV,
          mutations: SV,
          target: tV,
          imageMap: pV,
          errorHandler: IV
        })
      } catch (SV) {
        IV(PV, SV)
      }
    }
    class pg {
      constructor(VV) {
        fV(this, "mediaMap", new Map), fV(this, "warn"), fV(this, "service"), fV(this, "speedService"), fV(this, "emitter"), fV(this, "getCurrentTime"), fV(this, "metadataCallbackMap", new Map), this.warn = VV.warn, this.service = VV.service, this.speedService = VV.speedService, this.emitter = VV.emitter, this.getCurrentTime = VV.getCurrentTime, this.emitter.on(BI.Start, this.start.bind(this)), this.emitter.on(BI.SkipStart, this.start.bind(this)), this.emitter.on(BI.Pause, this.pause.bind(this)), this.emitter.on(BI.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((XV, PV) => {
          this.syncTargetWithState(PV), VV.pause && PV.pause()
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
      seekTo(VV) {
        let {
          time: XV,
          target: PV,
          mediaState: tV
        } = VV;
        if (tV.isPlaying) {
          const VV = (XV - tV.lastInteractionTimeOffset) / 1e3 * tV.playbackRate,
            pV = "duration" in PV && PV.duration;
          if (Number.isNaN(pV)) return void this.waitForMetadata(PV);
          let fV = tV.currentTimeAtLastInteraction + VV;
          PV.loop && !1 !== pV && (fV %= pV), PV.currentTime = fV
        } else PV.pause(), PV.currentTime = tV.currentTimeAtLastInteraction
      }
      waitForMetadata(VV) {
        if (this.metadataCallbackMap.has(VV)) return;
        if (!("addEventListener" in VV)) return;
        const XV = () => {
          this.metadataCallbackMap.delete(VV);
          const XV = this.mediaMap.get(VV);
          XV && this.seekTo({
            time: this.getCurrentTime(),
            target: VV,
            mediaState: XV
          })
        };
        this.metadataCallbackMap.set(VV, XV), VV.addEventListener("loadedmetadata", XV, {
          once: !0
        })
      }
      getMediaStateFromMutation(VV) {
        let {
          target: XV,
          timeOffset: PV,
          mutation: tV
        } = VV;
        const pV = this.mediaMap.get(XV),
          {
            type: fV,
            playbackRate: IV,
            currentTime: SV,
            muted: gV,
            volume: jV,
            loop: ZV
          } = tV;
        return {
          isPlaying: fV === DI.Play || fV !== DI.Pause && ((null == pV ? void 0 : pV.isPlaying) || null !== XV.getAttribute("autoplay")),
          currentTimeAtLastInteraction: SV ?? (null == pV ? void 0 : pV.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: PV,
          playbackRate: IV ?? (null == pV ? void 0 : pV.playbackRate) ?? 1,
          volume: jV ?? (null == pV ? void 0 : pV.volume) ?? 1,
          muted: gV ?? (null == pV ? void 0 : pV.muted) ?? null === XV.getAttribute("muted"),
          loop: ZV ?? (null == pV ? void 0 : pV.loop) ?? null === XV.getAttribute("loop")
        }
      }
      syncTargetWithState(VV) {
        const XV = this.mediaMap.get(VV);
        if (!XV) return;
        const {
          muted: PV,
          loop: tV,
          volume: pV,
          isPlaying: fV
        } = XV, IV = this.service.state.matches("paused"), SV = XV.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: VV,
            mediaState: XV
          }), VV.volume !== pV && (VV.volume = pV), VV.muted = PV, VV.loop = tV, VV.playbackRate !== SV && (VV.playbackRate = SV), fV && !IV ? VV.play() : VV.pause()
        } catch (gV) {
          this.warn(`Failed to replay media interactions: ${gV.message||gV}`)
        }
      }
      addMediaElements(VV, XV, PV) {
        if (!["AUDIO", "VIDEO"].includes(VV.nodeName)) return;
        const tV = VV,
          pV = PV.getMeta(tV);
        if (!pV || !("attributes" in pV)) return;
        const fV = this.service.state.matches("paused"),
          IV = pV.attributes;
        let SV = !1;
        SV = IV.rr_mediaState ? "played" === IV.rr_mediaState : null !== tV.getAttribute("autoplay"), SV && fV && tV.pause();
        let gV = 1;
        "number" === typeof IV.rr_mediaPlaybackRate && (gV = IV.rr_mediaPlaybackRate);
        let jV = !1;
        jV = "boolean" === typeof IV.rr_mediaMuted ? IV.rr_mediaMuted : null !== tV.getAttribute("muted");
        let ZV = !1;
        ZV = "boolean" === typeof IV.rr_mediaLoop ? IV.rr_mediaLoop : null !== tV.getAttribute("loop");
        let cV = 1;
        "number" === typeof IV.rr_mediaVolume && (cV = IV.rr_mediaVolume);
        let bV = 0;
        "number" === typeof IV.rr_mediaCurrentTime && (bV = IV.rr_mediaCurrentTime), this.mediaMap.set(tV, {
          isPlaying: SV,
          currentTimeAtLastInteraction: bV,
          lastInteractionTimeOffset: XV,
          playbackRate: gV,
          volume: cV,
          muted: jV,
          loop: ZV
        }), this.syncTargetWithState(tV)
      }
      mediaMutation(VV) {
        let {
          target: XV,
          timeOffset: PV,
          mutation: tV
        } = VV;
        this.mediaMap.set(XV, this.getMediaStateFromMutation({
          target: XV,
          timeOffset: PV,
          mutation: tV
        })), this.syncTargetWithState(XV)
      }
      isSupportedMediaElement(VV) {
        return ["AUDIO", "VIDEO"].includes(VV.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function fg(VV, XV) {
      if ("DIALOG" !== VV.nodeName || VV instanceof Pf) return;
      const PV = VV,
        tV = PV.open,
        pV = tV && PV.matches("dialog:modal"),
        fV = PV.getAttribute("rr_open_mode"),
        IV = "string" === typeof(null == XV ? void 0 : XV.attributes.open) || "string" === typeof PV.getAttribute("open"),
        SV = "modal" === fV;
      tV && !(pV && "non-modal" === fV || !pV && SV) || (PV.isConnected ? (tV && PV.close(), IV && (SV ? PV.showModal() : PV.show())) : console.warn("dialog is not attached to the dom", PV))
    }

    function Ig(VV, XV) {
      if ("DIALOG" !== VV.nodeName || VV instanceof Pf) return;
      const PV = VV;
      PV.isConnected ? null === XV.attributes.open && (PV.removeAttribute("open"), PV.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", PV)
    }
    const Sg = function(VV) {
        return {
          all: VV = VV || new Map,
          on: function(XV, PV) {
            var tV = VV.get(XV);
            tV ? tV.push(PV) : VV.set(XV, [PV])
          },
          off: function(XV, PV) {
            var tV = VV.get(XV);
            tV && (PV ? tV.splice(tV.indexOf(PV) >>> 0, 1) : VV.set(XV, []))
          },
          emit: function(XV, PV) {
            var tV = VV.get(XV);
            tV && tV.slice().map((function(VV) {
              VV(PV)
            })), (tV = VV.get("*")) && tV.slice().map((function(VV) {
              VV(XV, PV)
            }))
          }
        }
      },
      gg = "[replayer]",
      jg = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Zg(VV) {
      return VV.type == aI.IncrementalSnapshot && (VV.data.source == iI.TouchMove || VV.data.source == iI.MouseInteraction && VV.data.type == zI.TouchStart)
    }
    class cg {
      constructor(VV, XV) {
        var PV = this;
        if (fV(this, "wrapper"), fV(this, "iframe"), fV(this, "UNSAFE_replayCanvas", !1), fV(this, "service"), fV(this, "speedService"), fV(this, "config"), fV(this, "usingVirtualDom", !1), fV(this, "virtualDom", new Of), fV(this, "mouse"), fV(this, "mouseTail", null), fV(this, "tailPositions", []), fV(this, "emitter", Sg()), fV(this, "nextUserInteractionEvent"), fV(this, "legacy_missingNodeRetryMap", {}), fV(this, "cache", xP()), fV(this, "imageMap", new Map), fV(this, "canvasEventMap", new Map), fV(this, "mirror", FV()), fV(this, "styleMirror", new FI), fV(this, "mediaManager"), fV(this, "firstFullSnapshot", null), fV(this, "newDocumentQueue", []), fV(this, "mousePos", null), fV(this, "touchActive", null), fV(this, "lastMouseDownEvent", null), fV(this, "lastHoveredRootNode"), fV(this, "lastSelectionData", null), fV(this, "constructedStyleMutations", []), fV(this, "adoptedStyleSheets", []), fV(this, "handleResize", (VV => {
            this.iframe.style.display = "inherit";
            for (const XV of [this.mouseTail, this.iframe]) XV && (XV.setAttribute("width", String(VV.width)), XV.setAttribute("height", String(VV.height)))
          })), fV(this, "applyEventsSynchronously", (VV => {
            for (const XV of VV) {
              switch (XV.type) {
                case aI.DomContentLoaded:
                case aI.Load:
                  continue;
                case aI.FullSnapshot:
                case aI.Meta:
                case aI.Plugin:
                case aI.IncrementalSnapshot:
              }
              this.getCastFn(XV, !0)()
            }
          })), fV(this, "getCastFn", (function(VV) {
            let XV, tV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (VV.type) {
              case aI.DomContentLoaded:
              case aI.Load:
                break;
              case aI.Custom:
                XV = () => {
                  PV.emitter.emit(BI.CustomEvent, VV)
                };
                break;
              case aI.Meta:
                XV = () => PV.emitter.emit(BI.Resize, {
                  width: VV.data.width,
                  height: VV.data.height
                });
                break;
              case aI.FullSnapshot:
                XV = () => {
                  var XV;
                  if (PV.firstFullSnapshot) {
                    if (PV.firstFullSnapshot === VV) return void(PV.firstFullSnapshot = !0)
                  } else PV.firstFullSnapshot = !0;
                  PV.mediaManager.reset(), PV.styleMirror.reset(), PV.rebuildFullSnapshot(VV, tV), null == (XV = PV.iframe.contentWindow) || XV.scrollTo(VV.data.initialOffset)
                };
                break;
              case aI.IncrementalSnapshot:
                XV = () => {
                  if (PV.applyIncremental(VV, tV), !tV && (VV === PV.nextUserInteractionEvent && (PV.nextUserInteractionEvent = null, PV.backToNormal()), PV.config.skipInactive && !PV.nextUserInteractionEvent)) {
                    for (const XV of PV.service.state.context.events)
                      if (!(XV.timestamp <= VV.timestamp) && PV.isUserInteraction(XV)) {
                        XV.delay - VV.delay > PV.config.inactivePeriodThreshold * PV.speedService.state.context.timer.speed && (PV.nextUserInteractionEvent = XV);
                        break
                      } if (PV.nextUserInteractionEvent) {
                      const XV = PV.nextUserInteractionEvent.delay - VV.delay,
                        tV = {
                          speed: Math.min(Math.round(XV / 5e3), PV.config.maxSpeed)
                        };
                      PV.speedService.send({
                        type: "FAST_FORWARD",
                        payload: tV
                      }), PV.emitter.emit(BI.SkipStart, tV)
                    }
                  }
                }
            }
            return () => {
              XV && XV();
              for (const XV of PV.config.plugins || []) XV.handler && XV.handler(VV, tV, {
                replayer: PV
              });
              PV.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: VV
                }
              });
              const pV = PV.service.state.context.events.length - 1;
              if (!PV.config.liveMode && VV === PV.service.state.context.events[pV]) {
                const XV = () => {
                  pV < PV.service.state.context.events.length - 1 || (PV.backToNormal(), PV.service.send("END"), PV.emitter.emit(BI.Finish))
                };
                let tV = 50;
                VV.type === aI.IncrementalSnapshot && VV.data.source === iI.MouseMove && VV.data.positions.length && (tV += Math.max(0, -VV.data.positions[0].timeOffset)), setTimeout(XV, tV)
              }
              PV.emitter.emit(BI.EventCast, VV)
            }
          })), !(null == XV ? void 0 : XV.liveMode) && VV.length < 2) throw new Error("Replayer need at least 2 events.");
        const tV = {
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
          mouseTail: jg,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, tV, XV), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(BI.Resize, this.handleResize), this.setupDom();
        for (const fV of this.config.plugins || []) fV.getMirror && fV.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(BI.Flush, (() => {
          if (this.usingVirtualDom) {
            const PV = {
              mirror: this.mirror,
              applyCanvas: (VV, XV, PV) => {
                tg({
                  event: VV,
                  mutation: XV,
                  target: PV,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (VV, XV) => {
                VV.source === iI.StyleSheetRule ? this.applyStyleSheetRule(VV, XV) : VV.source === iI.StyleDeclaration && this.applyStyleDeclaration(VV, XV)
              },
              afterAppend: (VV, XV) => {
                for (const PV of this.config.plugins || []) PV.onBuild && PV.onBuild(VV, {
                  id: XV,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Yf(this.iframe.contentDocument, this.virtualDom, PV, this.virtualDom.mirror)
            } catch (VV) {
              this.warn(VV)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const VV in this.legacy_missingNodeRetryMap) try {
                const XV = this.legacy_missingNodeRetryMap[VV],
                  tV = Cf(XV.node, this.mirror, this.virtualDom.mirror);
                Yf(tV, XV.node, PV, this.virtualDom.mirror), XV.node = tV
              } catch (XV) {
                this.warn(XV)
              }
            this.constructedStyleMutations.forEach((VV => {
              this.applyStyleSheetMutation(VV)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((VV => {
              this.applyAdoptedStyleSheet(VV)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [VV, XV] = this.lastMouseDownEvent;
            VV.dispatchEvent(XV)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(BI.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const pV = new zS([], {
          speed: this.config.speed
        });
        this.service = xS({
          events: VV.map((VV => XV && XV.unpackFn ? XV.unpackFn(VV) : VV)).sort(((VV, XV) => VV.timestamp - XV.timestamp)),
          timer: pV,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((VV => {
          this.emitter.emit(BI.StateChange, {
            player: VV
          })
        })), this.speedService = yS(MS({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: pV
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
            setSpeed: (VV, XV) => {
              "payload" in XV && VV.timer.setSpeed(XV.payload.speed)
            },
            recordSpeed: hS({
              normalSpeed: VV => VV.timer.speed
            }),
            restoreSpeed: VV => {
              VV.timer.setSpeed(VV.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((VV => {
          this.emitter.emit(BI.StateChange, {
            speed: VV
          })
        })), this.mediaManager = new pg({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const IV = this.service.state.context.events.find((VV => VV.type === aI.Meta)),
          SV = this.service.state.context.events.find((VV => VV.type === aI.FullSnapshot));
        if (IV) {
          const {
            width: VV,
            height: XV
          } = IV.data;
          setTimeout((() => {
            this.emitter.emit(BI.Resize, {
              width: VV,
              height: XV
            })
          }), 0)
        }
        SV && setTimeout((() => {
          var VV;
          this.firstFullSnapshot || (this.firstFullSnapshot = SV, this.rebuildFullSnapshot(SV), null == (VV = this.iframe.contentWindow) || VV.scrollTo(SV.data.initialOffset))
        }), 1), this.service.state.context.events.find(Zg) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(VV, XV) {
        return this.emitter.on(VV, XV), this
      }
      off(VV, XV) {
        return this.emitter.off(VV, XV), this
      }
      setConfig(VV) {
        Object.keys(VV).forEach((XV => {
          VV[XV], this.config[XV] = VV[XV]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof VV.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: VV.speed
          }
        }), "undefined" !== typeof VV.mouseTail && (!1 === VV.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const VV = this.service.state.context.events[0],
          XV = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: VV.timestamp,
          endTime: XV.timestamp,
          totalTime: XV.timestamp - VV.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: VV,
          events: XV
        } = this.service.state.context;
        return VV - XV[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var XV, PV;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: VV
          }
        }), null == (PV = null == (XV = this.iframe.contentDocument) ? void 0 : XV.getElementsByTagName("html")[0]) || PV.classList.remove("rrweb-paused"), this.emitter.emit(BI.Start)
      }
      pause(VV) {
        var XV, PV;
        void 0 === VV && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof VV && (this.play(VV), this.service.send({
          type: "PAUSE"
        })), null == (PV = null == (XV = this.iframe.contentDocument) ? void 0 : XV.getElementsByTagName("html")[0]) || PV.classList.add("rrweb-paused"), this.emitter.emit(BI.Pause)
      }
      resume() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(VV), this.emitter.emit(BI.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(BI.Destroy)
      }
      startLive(VV) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: VV
          }
        })
      }
      addEvent(VV) {
        const XV = this.config.unpackFn ? this.config.unpackFn(VV) : VV;
        Zg(XV) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: XV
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
        this.cache = xP()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(VV) {
          var XV;
          if (!VV.root.isConnected) throw new Error(HP);
          const PV = VV.root.ownerDocument.createElement("iframe");
          for (const [pV, fV] of Object.entries(VV.iframeAttributes || {})) "sandbox" !== pV && PV.setAttribute(pV, fV);
          PV.setAttribute("sandbox", "allow-same-origin"), VV.root.appendChild(PV);
          const tV = PV.contentDocument;
          if (!tV || !PV.contentWindow) throw null == (XV = PV.parentNode) || XV.removeChild(PV), new Error(HP);
          return mP.add(tV), PV
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (iS(this.iframe.contentWindow, this.iframe.contentDocument), wI(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const PV = [],
          tV = new Set,
          pV = (XV, pV) => {
            if ("DIALOG" === XV.nodeName && tV.add(XV), this.collectIframeAndAttachDocument(PV, XV), this.mediaManager.isSupportedMediaElement(XV)) {
              const {
                events: PV
              } = this.service.state.context;
              this.mediaManager.addMediaElements(XV, VV.timestamp - PV[0].timestamp, this.mirror)
            }
            for (const VV of this.config.plugins || []) VV.onBuild && VV.onBuild(XV, {
              id: pV,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), pt(VV.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: pV,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), pV(this.iframe.contentDocument, VV.data.node.id);
        for (const {
            mutationInQueue: SV,
            builtNode: gV
          }
          of PV) this.attachDocumentToIframe(SV, gV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== SV));
        const {
          documentElement: fV,
          head: IV
        } = this.iframe.contentDocument;
        this.insertStyleRules(fV, IV), tV.forEach((VV => fg(VV))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(BI.FullsnapshotRebuilded, VV), XV || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(VV, XV) {
        var PV;
        const tV = (pV = this.config.blockClass, [`.${pV} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var pV;
        if (this.config.pauseAnimation && tV.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), tV.length)
          if (this.usingVirtualDom) {
            const PV = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(PV, hf(PV, this.virtualDom.unserializedId)), VV.insertBefore(PV, XV), PV.rules.push({
              source: iI.StyleSheetRule,
              adds: tV.map(((VV, XV) => ({
                rule: VV,
                index: XV
              })))
            })
          } else {
            const pV = document.createElement("style");
            VV.insertBefore(pV, XV);
            for (let VV = 0; VV < tV.length; VV++) null == (PV = pV.sheet) || PV.insertRule(tV[VV], VV)
          }
      }
      attachDocumentToIframe(VV, XV) {
        const PV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          tV = [],
          pV = new Set,
          fV = (VV, fV) => {
            "DIALOG" === VV.nodeName && pV.add(VV), this.collectIframeAndAttachDocument(tV, VV);
            const IV = PV.getMeta(VV);
            if ((null == IV ? void 0 : IV.type) === QI.Element && "HTML" === (null == IV ? void 0 : IV.tagName.toUpperCase())) {
              const {
                documentElement: VV,
                head: PV
              } = XV.contentDocument;
              this.insertStyleRules(VV, PV)
            }
            if (!this.usingVirtualDom)
              for (const XV of this.config.plugins || []) XV.onBuild && XV.onBuild(VV, {
                id: fV,
                replayer: this
              })
          };
        tt(VV.node, {
          doc: XV.contentDocument,
          mirror: PV,
          hackCss: !0,
          skipChild: !1,
          afterAppend: fV,
          cache: this.cache
        }), fV(XV.contentDocument, VV.node.id);
        for (const {
            mutationInQueue: IV,
            builtNode: SV
          }
          of tV) this.attachDocumentToIframe(IV, SV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== IV));
        pV.forEach((VV => fg(VV)))
      }
      collectIframeAndAttachDocument(VV, XV) {
        if (sI(XV, this.mirror)) {
          const PV = this.newDocumentQueue.find((VV => VV.parentId === this.mirror.getId(XV)));
          PV && VV.push({
            mutationInQueue: PV,
            builtNode: XV
          })
        }
      }
      waitForStylesheetLoad() {
        var VV;
        const XV = null == (VV = this.iframe.contentDocument) ? void 0 : VV.head;
        if (XV) {
          const VV = new Set;
          let PV, tV = this.service.state;
          const pV = () => {
            tV = this.service.state
          };
          this.emitter.on(BI.Start, pV), this.emitter.on(BI.Pause, pV);
          const fV = () => {
            this.emitter.off(BI.Start, pV), this.emitter.off(BI.Pause, pV)
          };
          XV.querySelectorAll('link[rel="stylesheet"]').forEach((XV => {
            XV.sheet || (VV.add(XV), XV.addEventListener("load", (() => {
              VV.delete(XV), 0 === VV.size && -1 !== PV && (tV.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(BI.LoadStylesheetEnd), PV && clearTimeout(PV), fV())
            })))
          })), VV.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(BI.LoadStylesheetStart), PV = setTimeout((() => {
            tV.matches("playing") && this.play(this.getCurrentTime()), PV = -1, fV()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const VV = [];
        for (const XV of this.service.state.context.events)
          if (XV.type === aI.IncrementalSnapshot && XV.data.source === iI.CanvasMutation) {
            VV.push(this.deserializeAndPreloadCanvasEvents(XV.data, XV));
            ("commands" in XV.data ? XV.data.commands : [XV.data]).forEach((VV => {
              this.preloadImages(VV, XV)
            }))
          } return Promise.all(VV)
      }
      preloadImages(VV, XV) {
        if ("drawImage" === VV.property && "string" === typeof VV.args[0] && !this.imageMap.has(XV)) {
          const VV = document.createElement("canvas"),
            XV = VV.getContext("2d"),
            PV = null == XV ? void 0 : XV.createImageData(VV.width, VV.height);
          null == XV || XV.putImageData(PV, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(VV, XV) {
        if (!this.canvasEventMap.has(XV)) {
          const PV = {
            isUnchanged: !0
          };
          if ("commands" in VV) {
            const tV = await Promise.all(VV.commands.map((async VV => {
              const XV = await Promise.all(VV.args.map(Vg(this.imageMap, null, PV)));
              return {
                ...VV,
                args: XV
              }
            })));
            !1 === PV.isUnchanged && this.canvasEventMap.set(XV, {
              ...VV,
              commands: tV
            })
          } else {
            const tV = await Promise.all(VV.args.map(Vg(this.imageMap, null, PV)));
            !1 === PV.isUnchanged && this.canvasEventMap.set(XV, {
              ...VV,
              args: tV
            })
          }
        }
      }
      applyIncremental(VV, XV) {
        var PV, tV, pV;
        const {
          data: fV
        } = VV;
        switch (fV.source) {
          case iI.Mutation:
            try {
              this.applyMutation(fV, XV)
            } catch (IV) {
              this.warn(`Exception in mutation ${IV.message||IV}`, fV)
            }
            break;
          case iI.Drag:
          case iI.TouchMove:
          case iI.MouseMove:
            if (XV) {
              const VV = fV.positions[fV.positions.length - 1];
              this.mousePos = {
                x: VV.x,
                y: VV.y,
                id: VV.id,
                debugData: fV
              }
            } else fV.positions.forEach((PV => {
              const tV = {
                doAction: () => {
                  this.moveAndHover(PV.x, PV.y, PV.id, XV, fV)
                },
                delay: PV.timeOffset + VV.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(tV)
            })), this.timer.addAction({
              doAction() {},
              delay: VV.delay - (null == (PV = fV.positions[0]) ? void 0 : PV.timeOffset)
            });
            break;
          case iI.MouseInteraction: {
            if (-1 === fV.id) break;
            const VV = new Event(rV(zI[fV.type])),
              PV = this.mirror.xpV(fV.id);
            if (!PV) return this.debugNodeNotFound(fV, fV.id);
            this.emitter.emit(BI.MouseInteraction, {
              type: fV.type,
              target: PV
            });
            const {
              triggerFocus: tV
            } = this.config;
            switch (fV.type) {
              case zI.Blur:
                "blur" in PV && PV.blur();
                break;
              case zI.Focus:
                tV && PV.focus && PV.focus({
                  preventScroll: !0
                });
                break;
              case zI.Click:
              case zI.TouchStart:
              case zI.TouchEnd:
              case zI.MouseDown:
              case zI.MouseUp:
                XV ? (fV.type === zI.TouchStart ? this.touchActive = !0 : fV.type === zI.TouchEnd && (this.touchActive = !1), fV.type === zI.MouseDown ? this.lastMouseDownEvent = [PV, VV] : fV.type === zI.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: fV.x || 0,
                  y: fV.y || 0,
                  id: fV.id,
                  debugData: fV
                }) : (fV.type === zI.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(fV.x || 0, fV.y || 0, fV.id, XV, fV), fV.type === zI.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : fV.type === zI.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : fV.type === zI.TouchEnd ? this.mouse.classList.remove("touch-active") : PV.dispatchEvent(VV));
                break;
              case zI.TouchCancel:
                XV ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                PV.dispatchEvent(VV)
            }
            break
          }
          case iI.Scroll:
            if (-1 === fV.id) break;
            if (this.usingVirtualDom) {
              const VV = this.virtualDom.mirror.xpV(fV.id);
              if (!VV) return this.debugNodeNotFound(fV, fV.id);
              VV.scrollData = fV;
              break
            }
            this.applyScroll(fV, XV);
            break;
          case iI.ViewportResize:
            this.emitter.emit(BI.Resize, {
              width: fV.width,
              height: fV.height
            });
            break;
          case iI.Input:
            if (-1 === fV.id) break;
            if (this.usingVirtualDom) {
              const VV = this.virtualDom.mirror.xpV(fV.id);
              if (!VV) return this.debugNodeNotFound(fV, fV.id);
              VV.inputData = fV;
              break
            }
            this.applyInput(fV);
            break;
          case iI.MediaInteraction: {
            const XV = this.usingVirtualDom ? this.virtualDom.mirror.xpV(fV.id) : this.mirror.xpV(fV.id);
            if (!XV) return this.debugNodeNotFound(fV, fV.id);
            const PV = XV,
              {
                events: tV
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: PV,
              timeOffset: VV.timestamp - tV[0].timestamp,
              mutation: fV
            });
            break
          }
          case iI.StyleSheetRule:
          case iI.StyleDeclaration:
            this.usingVirtualDom ? fV.styleId ? this.constructedStyleMutations.push(fV) : fV.id && (null == (tV = this.virtualDom.mirror.xpV(fV.id)) || tV.rules.push(fV)) : this.applyStyleSheetMutation(fV);
            break;
          case iI.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const XV = this.virtualDom.mirror.xpV(fV.id);
              if (!XV) return this.debugNodeNotFound(fV, fV.id);
              XV.canvasMutations.push({
                event: VV,
                mutation: fV
              })
            } else {
              const XV = this.mirror.xpV(fV.id);
              if (!XV) return this.debugNodeNotFound(fV, fV.id);
              tg({
                event: VV,
                mutation: fV,
                target: XV,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case iI.Font:
            try {
              const VV = new FontFace(fV.family, fV.buffer ? new Uint8Array(JSON.parse(fV.fontSource)) : fV.fontSource, fV.descriptors);
              null == (pV = this.iframe.contentDocument) || pV.fonts.add(VV)
            } catch (IV) {
              this.warn(IV)
            }
            break;
          case iI.Selection:
            if (XV) {
              this.lastSelectionData = fV;
              break
            }
            this.applySelection(fV);
            break;
          case iI.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(fV) : this.applyAdoptedStyleSheet(fV)
        }
      }
      applyMutation(VV, XV) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && XV && (this.usingVirtualDom = !0, Qf(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const gV in this.legacy_missingNodeRetryMap) try {
            const VV = this.legacy_missingNodeRetryMap[gV],
              XV = Bf(VV.node, this.virtualDom, this.mirror);
            XV && (VV.node = XV)
          } catch (SV) {
            this.warn(SV)
          }
        const PV = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        VV.removes = VV.removes.filter((XV => !!PV.xpV(XV.id) || (this.warnNodeNotFound(VV, XV.id), !1))), VV.removes.forEach((XV => {
          var tV;
          const pV = PV.xpV(XV.id);
          if (!pV) return;
          let fV = PV.xpV(XV.parentId);
          if (!fV) return this.warnNodeNotFound(VV, XV.parentId);
          if (XV.isShadow && CI(fV) && (fV = fV.shadowRoot), PV.removeNodeFromMap(pV), fV) try {
            fV.removeChild(pV), this.usingVirtualDom && "#text" === pV.nodeName && "STYLE" === fV.nodeName && (null == (tV = fV.rules) ? void 0 : tV.length) > 0 && (fV.rules = [])
          } catch (SV) {
            if (!(SV instanceof DOMException)) throw SV;
            this.warn("parent could not remove child in mutation", fV, pV, VV)
          }
        }));
        const tV = {
            ...this.legacy_missingNodeRetryMap
          },
          pV = [],
          fV = VV => {
            var XV, fV;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let IV = PV.xpV(VV.parentId);
            if (!IV) return VV.node.type === QI.Document ? this.newDocumentQueue.push(VV) : pV.push(VV);
            VV.node.isShadow && (CI(IV) || IV.attachShadow({
              mode: "open"
            }), IV = IV.shadowRoot);
            let SV = null,
              gV = null;
            if (VV.previousId && (SV = PV.xpV(VV.previousId)), VV.nextId && (gV = PV.xpV(VV.nextId)), (VV => {
                let XV = null;
                return VV.nextId && (XV = PV.xpV(VV.nextId)), null !== VV.nextId && void 0 !== VV.nextId && -1 !== VV.nextId && !XV
              })(VV)) return pV.push(VV);
            if (VV.node.rootId && !PV.xpV(VV.node.rootId)) return;
            const jV = VV.node.rootId ? PV.xpV(VV.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (sI(IV, PV)) return void this.attachDocumentToIframe(VV, IV);
            const ZV = (VV, XV) => {
                if (!this.usingVirtualDom) {
                  fg(VV);
                  for (const PV of this.config.plugins || []) PV.onBuild && PV.onBuild(VV, {
                    id: XV,
                    replayer: this
                  })
                }
              },
              cV = tt(VV.node, {
                doc: jV,
                mirror: PV,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: ZV
              });
            if (-1 === VV.previousId || -1 === VV.nextId) return void(tV[VV.node.id] = {
              node: cV,
              mutation: VV
            });
            const bV = PV.getMeta(IV);
            if (bV && bV.type === QI.Element && VV.node.type === QI.Text) {
              const VV = Array.isArray(IV.childNodes) ? IV.childNodes : Array.from(IV.childNodes);
              if ("textarea" === bV.tagName)
                for (const XV of VV) XV.nodeType === IV.TEXT_NODE && IV.removeChild(XV);
              else if ("style" === bV.tagName && 1 === VV.length)
                for (const XV of VV) XV.nodeType !== IV.TEXT_NODE || PV.hasNode(XV) || (cV.textContent = XV.textContent, IV.removeChild(XV))
            } else if ((null == bV ? void 0 : bV.type) === QI.Document) {
              const PV = IV;
              VV.node.type === QI.DocumentType && (null == (XV = PV.childNodes[0]) ? void 0 : XV.nodeType) === Node.DOCUMENT_TYPE_NODE && PV.removeChild(PV.childNodes[0]), "HTML" === cV.nodeName && PV.documentElement && PV.removeChild(PV.documentElement)
            }
            if (SV && SV.nextSibling && SV.nextSibling.parentNode ? IV.insertBefore(cV, SV.nextSibling) : gV && gV.parentNode ? IV.contains(gV) ? IV.insertBefore(cV, gV) : IV.insertBefore(cV, null) : IV.appendChild(cV), ZV(cV, VV.node.id), this.usingVirtualDom && "#text" === cV.nodeName && "STYLE" === IV.nodeName && (null == (fV = IV.rules) ? void 0 : fV.length) > 0 && (IV.rules = []), sI(cV, this.mirror)) {
              const VV = this.mirror.getId(cV),
                XV = this.newDocumentQueue.find((XV => XV.parentId === VV));
              XV && (this.attachDocumentToIframe(XV, cV), this.newDocumentQueue = this.newDocumentQueue.filter((VV => VV !== XV)))
            }(VV.previousId || VV.nextId) && this.legacy_resolveMissingNode(tV, IV, cV, VV)
          };
        VV.adds.forEach((VV => {
          fV(VV)
        }));
        const IV = Date.now();
        for (; pV.length;) {
          const VV = nI(pV);
          if (pV.length = 0, Date.now() - IV > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", VV);
            break
          }
          for (const XV of VV) {
            PV.xpV(XV.value.parentId) ? eI(XV, (VV => {
              fV(VV)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", XV)
          }
        }
        Object.keys(tV).length && Object.assign(this.legacy_missingNodeRetryMap, tV), OI(VV.texts).forEach((XV => {
          var tV;
          const pV = PV.xpV(XV.id);
          if (!pV) {
            if (VV.removes.find((VV => VV.id === XV.id))) return;
            return this.warnNodeNotFound(VV, XV.id)
          }
          const fV = pV.parentElement;
          if (XV.value && fV && "STYLE" === fV.tagName ? pV.textContent = yP(XV.value, this.cache) : pV.textContent = XV.value, this.usingVirtualDom) {
            const VV = pV.parentNode;
            (null == (tV = null == VV ? void 0 : VV.rules) ? void 0 : tV.length) > 0 && (VV.rules = [])
          }
        })), VV.attributes.forEach((XV => {
          var tV;
          const pV = PV.xpV(XV.id);
          if (!pV) {
            if (VV.removes.find((VV => VV.id === XV.id))) return;
            return this.warnNodeNotFound(VV, XV.id)
          }
          for (const VV in XV.attributes)
            if ("string" === typeof VV) {
              const IV = XV.attributes[VV];
              if (null === IV) pV.removeAttribute(VV), "open" === VV && Ig(pV, XV);
              else if ("string" === typeof IV) try {
                if ("_cssText" === VV && ("LINK" === pV.nodeName || "STYLE" === pV.nodeName)) try {
                  const VV = PV.getMeta(pV),
                    tV = tt({
                      ...VV,
                      attributes: {
                        ...VV.attributes,
                        ...XV.attributes
                      }
                    }, {
                      doc: pV.ownerDocument,
                      mirror: PV,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(VV.attributes, XV.attributes);
                  const fV = pV.nextSibling,
                    IV = pV.parentNode;
                  if (tV && IV) {
                    IV.removeChild(pV), IV.insertBefore(tV, fV), PV.replace(XV.id, tV);
                    break
                  }
                } catch (fV) {}
                if ("value" === VV && "TEXTAREA" === pV.nodeName) {
                  const VV = pV;
                  VV.childNodes.forEach((XV => VV.removeChild(XV)));
                  const XV = null == (tV = pV.ownerDocument) ? void 0 : tV.createTextNode(IV);
                  XV && VV.appendChild(XV)
                } else pV.setAttribute(VV, IV);
                "rr_open_mode" === VV && "DIALOG" === pV.nodeName && fg(pV, XV)
              } catch (SV) {
                this.warn("An error occurred may due to the checkout feature.", SV)
              } else if ("style" === VV) {
                const VV = IV,
                  XV = pV;
                for (const PV in VV)
                  if (!1 === VV[PV]) XV.style.removeProperty(PV);
                  else if (VV[PV] instanceof Array) {
                  const tV = VV[PV];
                  XV.style.setProperty(PV, tV[0], tV[1])
                } else {
                  const tV = VV[PV];
                  XV.style.setProperty(PV, tV)
                }
              }
            }
        }))
      }
      applyScroll(VV, XV) {
        var PV, tV;
        const pV = this.mirror.xpV(VV.id);
        if (!pV) return this.debugNodeNotFound(VV, VV.id);
        const fV = this.mirror.getMeta(pV);
        if (pV === this.iframe.contentDocument) null == (PV = this.iframe.contentWindow) || PV.scrollTo({
          top: VV.y,
          left: VV.x,
          behavior: XV ? "auto" : "smooth"
        });
        else if ((null == fV ? void 0 : fV.type) === QI.Document) null == (tV = pV.defaultView) || tV.scrollTo({
          top: VV.y,
          left: VV.x,
          behavior: XV ? "auto" : "smooth"
        });
        else try {
          pV.scrollTo({
            top: VV.y,
            left: VV.x,
            behavior: XV ? "auto" : "smooth"
          })
        } catch (IV) {}
      }
      applyInput(VV) {
        const XV = this.mirror.xpV(VV.id);
        if (!XV) return this.debugNodeNotFound(VV, VV.id);
        try {
          XV.checked = VV.isChecked, XV.value = VV.text
        } catch (PV) {}
      }
      applySelection(VV) {
        try {
          const XV = new Set,
            PV = VV.Lw.map((VV => {
              let {
                start: PV,
                startOffset: tV,
                end: pV,
                endOffset: fV
              } = VV;
              const IV = this.mirror.xpV(PV),
                SV = this.mirror.xpV(pV);
              if (!IV || !SV) return;
              const gV = new Range;
              gV.setStart(IV, tV), gV.setEnd(SV, fV);
              const jV = IV.ownerDocument,
                ZV = null == jV ? void 0 : jV.getSelection();
              return ZV && XV.add(ZV), {
                range: gV,
                selection: ZV
              }
            }));
          XV.forEach((VV => VV.removeAllRanges())), PV.forEach((VV => {
            var XV;
            return VV && (null == (XV = VV.selection) ? void 0 : XV.addRange(VV.range))
          }))
        } catch (XV) {}
      }
      applyStyleSheetMutation(VV) {
        var XV;
        let PV = null;
        VV.styleId ? PV = this.styleMirror.getStyle(VV.styleId) : VV.id && (PV = (null == (XV = this.mirror.xpV(VV.id)) ? void 0 : XV.sheet) || null), PV && (VV.source === iI.StyleSheetRule ? this.applyStyleSheetRule(VV, PV) : VV.source === iI.StyleDeclaration && this.applyStyleDeclaration(VV, PV))
      }
      applyStyleSheetRule(VV, XV) {
        var PV, tV, pV, fV;
        if (null == (PV = VV.adds) || PV.forEach((VV => {
            let {
              rule: PV,
              index: tV
            } = VV;
            try {
              if (Array.isArray(tV)) {
                const {
                  positions: VV,
                  index: pV
                } = EI(tV), fV = lI(XV.cssRules, VV);
                null == fV || fV.insertRule(PV, pV)
              } else {
                const VV = void 0 === tV ? void 0 : Math.min(tV, XV.cssRules.length);
                null == XV || XV.insertRule(PV, VV)
              }
            } catch (pV) {}
          })), null == (tV = VV.removes) || tV.forEach((VV => {
            let {
              index: PV
            } = VV;
            try {
              if (Array.isArray(PV)) {
                const {
                  positions: VV,
                  index: tV
                } = EI(PV), pV = lI(XV.cssRules, VV);
                null == pV || pV.deleteRule(tV || 0)
              } else null == XV || XV.deleteRule(PV)
            } catch (tV) {}
          })), "string" === typeof VV.replace) try {
          null == (pV = XV.replace) || pV.call(XV, VV.replace)
        } catch (IV) {}
        if ("string" === typeof VV.replaceSync) try {
          null == (fV = XV.replaceSync) || fV.call(XV, VV.replaceSync)
        } catch (IV) {}
      }
      applyStyleDeclaration(VV, XV) {
        if (VV.set) {
          const PV = lI(XV.rules, VV.index);
          (null == PV ? void 0 : PV.style) && PV.style.setProperty(VV.set.property, VV.set.value, VV.set.priority)
        }
        if (VV.remove) {
          const PV = lI(XV.rules, VV.index);
          (null == PV ? void 0 : PV.style) && PV.style.removeProperty(VV.remove.property)
        }
      }
      applyAdoptedStyleSheet(VV) {
        var XV;
        const PV = this.mirror.xpV(VV.id);
        if (!PV) return;
        null == (XV = VV.styles) || XV.forEach((VV => {
          var XV;
          let tV = null,
            pV = null;
          if (CI(PV) ? pV = (null == (XV = PV.ownerDocument) ? void 0 : XV.defaultView) || null : "#document" === PV.nodeName && (pV = PV.defaultView), pV) try {
            tV = new pV.CSSStyleSheet, this.styleMirror.add(tV, VV.styleId), this.applyStyleSheetRule({
              source: iI.StyleSheetRule,
              adds: VV.rules
            }, tV)
          } catch (fV) {}
        }));
        let tV = 0;
        const pV = (VV, XV) => {
          const PV = XV.map((VV => this.styleMirror.getStyle(VV))).filter((VV => null !== VV));
          CI(VV) ? VV.shadowRoot.adoptedStyleSheets = PV : "#document" === VV.nodeName && (VV.adoptedStyleSheets = PV), PV.length !== XV.length && tV < 10 && (setTimeout((() => pV(VV, XV)), 0 + 100 * tV), tV++)
        };
        pV(PV, VV.styleIds)
      }
      legacy_resolveMissingNode(VV, XV, PV, tV) {
        const {
          previousId: pV,
          nextId: fV
        } = tV, IV = pV && VV[pV], SV = fV && VV[fV];
        if (IV) {
          const {
            node: tV,
            mutation: pV
          } = IV;
          XV.insertBefore(tV, PV), delete VV[pV.node.id], delete this.legacy_missingNodeRetryMap[pV.node.id], (pV.previousId || pV.nextId) && this.legacy_resolveMissingNode(VV, XV, tV, pV)
        }
        if (SV) {
          const {
            node: tV,
            mutation: pV
          } = SV;
          XV.insertBefore(tV, PV.nextSibling), delete VV[pV.node.id], delete this.legacy_missingNodeRetryMap[pV.node.id], (pV.previousId || pV.nextId) && this.legacy_resolveMissingNode(VV, XV, tV, pV)
        }
      }
      moveAndHover(VV, XV, PV, tV, pV) {
        const fV = this.mirror.xpV(PV);
        if (!fV) return this.debugNodeNotFound(pV, PV);
        const IV = UI(fV, this.iframe),
          SV = VV * IV.absoluteScale + IV.x,
          gV = XV * IV.absoluteScale + IV.y;
        this.mouse.style.left = `${SV}px`, this.mouse.style.top = `${gV}px`, tV || this.drawMouseTail({
          x: SV,
          y: gV
        }), this.hoverElements(fV)
      }
      drawMouseTail(VV) {
        if (!this.mouseTail) return;
        const {
          lineCap: XV,
          lineWidth: PV,
          strokeStyle: tV,
          duration: pV
        } = !0 === this.config.mouseTail ? jg : Object.assign({}, jg, this.config.mouseTail), fV = () => {
          if (!this.mouseTail) return;
          const VV = this.mouseTail.getContext("2d");
          VV && this.tailPositions.length && (VV.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), VV.beginPath(), VV.lineWidth = PV, VV.lineCap = XV, VV.strokeStyle = tV, VV.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((XV => VV.lineTo(XV.x, XV.y))), VV.stroke())
        };
        this.tailPositions.push(VV), fV(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((XV => XV !== VV)), fV()
        }), pV / this.speedService.state.context.timer.speed)
      }
      hoverElements(VV) {
        var XV;
        null == (XV = this.lastHoveredRootNode || this.iframe.contentDocument) || XV.querySelectorAll(".\\:hover").forEach((VV => {
          VV.classList.remove(":hover")
        })), this.lastHoveredRootNode = VV.getRootNode();
        let PV = VV;
        for (; PV;) PV.classList && PV.classList.add(":hover"), PV = PV.parentElement
      }
      isUserInteraction(VV) {
        return VV.type === aI.IncrementalSnapshot && (VV.data.source > iI.Mutation && VV.data.source <= iI.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(BI.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(VV, XV) {
        this.warn(`Node with id '${XV}' not found. `, VV)
      }
      warnCanvasMutationFailed(VV, XV) {
        this.warn("Has error on canvas update", XV, "canvas mutation:", VV)
      }
      debugNodeNotFound(VV, XV) {
        this.debug(`Node with id '${XV}' not found. `, VV)
      }
      warn() {
        if (this.config.showWarning) {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.config.logger.warn(gg, ...XV)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var VV = arguments.length, XV = new Array(VV), PV = 0; PV < VV; PV++) XV[PV] = arguments[PV];
          this.config.logger.log(gg, ...XV)
        }
      }
    }
    const {
      addCustomEvent: bg
    } = aS, {
      freezePage: kg
    } = aS, {
      takeFullSnapshot: Lg
    } = aS
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);