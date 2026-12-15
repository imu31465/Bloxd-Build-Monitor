/*! For license information please see bgtm8b.323.1cdc5d04.chunk.js.LICENSE.txt */
export const id = 323;
export const ids = [323];
export const modules = {
  42729: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => pn,
      d: () => mn,
      e: () => jn,
      h: () => tB
    });
    var kO, LO = Object.defineProperty,
      zO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? LO(OO, yO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: EO
      }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO),
      nO = Object.defineProperty,
      dO = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? nO(OO, yO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: EO
      }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO),
      BO = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(BO || {});
    const HO = {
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
      hO = {},
      VO = {};

    function tO(OO) {
      if (hO[OO]) return hO[OO];
      const yO = globalThis[OO],
        EO = yO.prototype,
        kO = OO in HO ? HO[OO] : void 0,
        LO = Boolean(kO && kO.every((OO => {
          var yO, kO;
          return Boolean(null == (kO = null == (yO = Object.getOwnPropertyDescriptor(EO, OO)) ? void 0 : yO.get) ? void 0 : kO.toString().includes("[native code]"))
        }))),
        zO = OO in QO ? QO[OO] : void 0,
        nO = Boolean(zO && zO.every((OO => {
          var yO;
          return "function" === typeof EO[OO] && (null == (yO = EO[OO]) ? void 0 : yO.toString().includes("[native code]"))
        })));
      if (LO && nO && !globalThis.Zone) return hO[OO] = yO.prototype, yO.prototype;
      try {
        const kO = document.createElement("iframe");
        kO.style.display = "none", document.body.appendChild(kO);
        const LO = kO.contentWindow;
        if (!LO) return yO.prototype;
        const zO = LO[OO].prototype;
        if (!zO) return kO.remove(), EO;
        const nO = navigator.userAgent;
        return nO.includes("Safari") && !nO.includes("Chrome") ? (kO.classList.add("rr-block"), kO.setAttribute("__rrwebUntaintedMutationObserver", ""), VO[OO] = () => kO.remove()) : kO.remove(), hO[OO] = zO
      } catch {
        return EO
      }
    }
    const gO = {};

    function wO(OO, yO, EO) {
      var kO, LO;
      const zO = null == (kO = gO[OO]) ? void 0 : kO[EO];
      if (zO) return zO.call(yO);
      const nO = tO(OO),
        dO = null == (LO = Object.getOwnPropertyDescriptor(nO, EO)) ? void 0 : LO.get;
      return dO ? ((gO[OO] || (gO[OO] = {}))[EO] = dO, dO.call(yO)) : yO[EO]
    }
    const bO = {};

    function DO(OO, yO, EO) {
      const kO = `${OO}.${String(EO)}`;
      if (bO[kO]) return bO[kO].bind(yO);
      const LO = tO(OO)[EO];
      return "function" !== typeof LO ? yO[EO] : (bO[kO] = LO, LO.bind(yO))
    }
    let UO = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (UO = () => (new Date).getTime());
    const RO = {
      ownerDocument: function(OO) {
        return wO("Node", OO, "ownerDocument")
      },
      childNodes: function(OO) {
        return wO("Node", OO, "childNodes")
      },
      parentNode: function(OO) {
        return wO("Node", OO, "parentNode")
      },
      parentElement: function(OO) {
        return wO("Node", OO, "parentElement")
      },
      textContent: function(OO) {
        return wO("Node", OO, "textContent")
      },
      firstChild: function(OO) {
        return wO("Node", OO, "firstChild")
      },
      lastChild: function(OO) {
        return wO("Node", OO, "lastChild")
      },
      nextSibling: function(OO) {
        return wO("Node", OO, "nextSibling")
      },
      previousSibling: function(OO) {
        return wO("Node", OO, "previousSibling")
      },
      contains: function(OO, yO) {
        return DO("Node", OO, "contains")(yO)
      },
      getRootNode: function(OO) {
        return DO("Node", OO, "getRootNode")()
      },
      host: function(OO) {
        return OO && "host" in OO ? wO("ShadowRoot", OO, "host") : null
      },
      styleSheets: function(OO) {
        return OO.styleSheets
      },
      shadowRoot: function(OO) {
        return OO && "shadowRoot" in OO ? wO("Element", OO, "shadowRoot") : null
      },
      querySelector: function(OO, yO) {
        return wO("Element", OO, "querySelector")(yO)
      },
      querySelectorAll: function(OO, yO) {
        return wO("Element", OO, "querySelectorAll")(yO)
      },
      nowTimestamp: UO,
      mutationObserverCtor: function() {
        return [tO("MutationObserver").constructor, VO.MutationObserver ?? (() => {})]
      },
      patch: function(OO, yO, EO) {
        try {
          if (!(yO in OO)) return () => {};
          const kO = OO[yO],
            LO = EO(kO);
          return "function" === typeof LO && (LO.prototype = LO.prototype || {}, Object.defineProperties(LO, {
            __rrweb_original__: {
              enumerable: !1,
              value: kO
            }
          })), OO[yO] = LO, () => {
            OO[yO] = kO
          }
        } catch {
          return () => {}
        }
      }
    };

    function KO(OO) {
      return OO.nodeType === OO.ELEMENT_NODE
    }

    function cO(OO) {
      const yO = OO && "host" in OO && "mode" in OO && RO.host(OO) || null;
      return Boolean(yO && "shadowRoot" in yO && RO.shadowRoot(yO) === OO)
    }

    function FO(OO) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(OO)
    }

    function fO(OO) {
      try {
        const EO = OO.rules || OO.cssRules;
        if (!EO) return null;
        let kO = OO.href;
        !kO && OO.ownerNode && (kO = OO.ownerNode.baseURI);
        const LO = Array.from(EO, (OO => GO(OO, kO))).join("");
        return (yO = LO).includes(" background-clip: text;") && !yO.includes(" -webkit-background-clip: text;") && (yO = yO.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), yO
      } catch (EO) {
        return null
      }
      var yO
    }

    function GO(OO, yO) {
      if (function(OO) {
          return "styleSheet" in OO
        }(OO)) {
        let yO;
        try {
          yO = fO(OO.styleSheet) || function(OO) {
            const {
              cssText: yO
            } = OO;
            if (yO.split('"').length < 3) return yO;
            const EO = ["@import", `url(${JSON.stringify(OO.href)})`];
            return "" === OO.layerName ? EO.push("layer") : OO.layerName && EO.push(`layer(${OO.layerName})`), OO.supportsText && EO.push(`supports(${OO.supportsText})`), OO.media.length && EO.push(OO.media.mediaText), EO.join(" ") + ";"
          }(OO)
        } catch (EO) {
          yO = OO.cssText
        }
        return OO.styleSheet.href ? uO(yO, OO.styleSheet.href) : yO
      } {
        let EO = OO.cssText;
        return function(OO) {
          return "selectorText" in OO
        }(OO) && OO.selectorText.includes(":") && (EO = function(OO) {
          const yO = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return OO.replace(yO, "$1\\$2")
        }(EO)), yO ? uO(EO, yO) : EO
      }
    }
    class ZO {
      constructor() {
        dO(this, "idNodeMap", new Map), dO(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var yO;
        if (!OO) return -1;
        return (null == (yO = this.getMeta(OO)) ? void 0 : yO.id) ?? -1
      }
      mN(OO) {
        return this.idNodeMap.get(OO) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(OO) {
        return this.nodeMetaMap.get(OO) || null
      }
      removeNodeFromMap(OO) {
        const yO = this.getId(OO);
        this.idNodeMap.delete(yO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, yO) {
        const EO = yO.id;
        this.idNodeMap.set(EO, OO), this.nodeMetaMap.set(OO, yO)
      }
      replace(OO, yO) {
        const EO = this.mN(OO);
        if (EO) {
          const OO = this.nodeMetaMap.get(EO);
          OO && this.nodeMetaMap.set(yO, OO)
        }
        this.idNodeMap.set(OO, yO)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function vO() {
      return new ZO
    }

    function JO(OO) {
      let {
        element: yO,
        maskInputOptions: EO,
        tagName: kO,
        type: LO,
        value: zO,
        maskInputFn: nO
      } = OO, dO = zO || "";
      const BO = LO && pO(LO);
      return (EO[kO.toLowerCase()] || BO && EO[BO]) && (dO = nO ? nO(dO, yO) : "*".repeat(dO.length)), dO
    }

    function pO(OO) {
      return OO.toLowerCase()
    }
    const mO = "__rrweb_original__";

    function jO(OO) {
      const yO = OO.type;
      return OO.hasAttribute("data-rr-is-password") ? "password" : yO ? pO(yO) : null
    }

    function sO(OO, yO) {
      let EO;
      try {
        EO = new URL(OO, yO ?? window.location.href)
      } catch (LO) {
        return null
      }
      const kO = EO.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == kO ? void 0 : kO[1]) ?? null
    }
    const oO = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      iO = /^(?:[a-z+]+:)?\/\//i,
      lO = /^www\..*/i,
      TO = /^(data:)([^,]*),(.*)/i;

    function uO(OO, yO) {
      return (OO || "").replace(oO, ((OO, EO, kO, LO, zO, nO) => {
        const dO = kO || zO || nO,
          BO = EO || LO || "";
        if (!dO) return OO;
        if (iO.test(dO) || lO.test(dO)) return `url(${BO}${dO}${BO})`;
        if (TO.test(dO)) return `url(${BO}${dO}${BO})`;
        if ("/" === dO[0]) return `url(${BO}${function(OO){let yO="";return yO=OO.indexOf("//")>-1?OO.split("/").slice(0,3).join("/"):OO.split("/")[0],yO=yO.split("?")[0],yO}(yO)+dO}${BO})`;
        const HO = dO.split("#")[0],
          QO = dO.substring(HO.length),
          hO = yO.split("#")[0].split("/"),
          VO = HO.split("/");
        hO.pop();
        for (const yO of VO) "." !== yO && (".." === yO ? hO.pop() : hO.push(yO));
        return `url(${BO}${hO.join("/")}${QO}${BO})`
      }))
    }
    const qO = "(?:/\\*[^*]*\\*/)|[\\s;]",
      xO = new RegExp(`${qO}|\\b(0)px?`, "g"),
      NO = new RegExp(qO, "g");

    function IO(OO) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? OO.replace(NO, "") : OO.replace(xO, "$1")
    }

    function YO(OO, yO) {
      return function(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kO = Array.from(yO.childNodes),
          LO = [];
        let zO = 0;
        if (kO.length > 1 && OO && "string" === typeof OO) {
          let yO = IO(OO, EO);
          const nO = yO.length / OO.length;
          for (let dO = 1; dO < kO.length; dO++)
            if (kO[dO].textContent && "string" === typeof kO[dO].textContent) {
              const BO = IO(kO[dO].textContent, EO),
                HO = 100;
              let QO = 3;
              for (; QO < BO.length && (BO[QO].match(/[a-zA-Z0-9]/) || -1 !== BO.indexOf(BO.substring(0, QO), 1)); QO++);
              for (; QO < BO.length; QO++) {
                let hO = BO.substring(0, QO),
                  VO = yO.split(hO),
                  tO = -1;
                if (2 === VO.length) tO = VO[0].length;
                else if (VO.length > 2 && "" === VO[0] && "" !== kO[dO - 1].textContent) tO = yO.indexOf(hO, 1);
                else if (1 === VO.length) {
                  if (hO = hO.substring(0, hO.length - 1), VO = yO.split(hO), VO.length <= 1) return LO.push(OO), LO;
                  QO = HO + 1
                } else QO === BO.length - 1 && (tO = yO.indexOf(hO));
                if (VO.length >= 2 && QO > HO) {
                  const OO = kO[dO - 1].textContent;
                  if (OO && "string" === typeof OO) {
                    const EO = IO(OO).length;
                    tO = yO.indexOf(hO, EO)
                  } - 1 === tO && (tO = VO[0].length)
                }
                if (-1 !== tO) {
                  let dO = Math.floor(tO / nO);
                  for (; dO > 0 && dO < OO.length;) {
                    if (zO += 1, zO > 50 * kO.length) return LO.push(OO), LO;
                    const BO = IO(OO.substring(0, dO), EO);
                    if (BO.length === tO) {
                      LO.push(OO.substring(0, dO)), OO = OO.substring(dO), yO = yO.substring(tO);
                      break
                    }
                    BO.length < tO ? dO += Math.max(1, Math.floor((tO - BO.length) / nO)) : dO -= Math.max(1, Math.floor((BO.length - tO) * nO))
                  }
                  break
                }
              }
            }
        }
        return LO.push(OO), LO
      }(OO, yO).join("/* rr_split */")
    }
    let XO = 1;
    const aO = new RegExp("[^a-z0-9-_:]");

    function CO() {
      return XO++
    }
    let PO, rO;
    const WO = /^[^ \t\n\r\u000c]+/,
      AO = /^[, \t\n\r\u000c]+/;
    const eO = new WeakMap;

    function SO(OO, yO) {
      return yO && "" !== yO.trim() ? Oy(OO, yO) : yO
    }

    function MO(OO) {
      return Boolean("svg" === OO.tagName || OO.ownerSVGElement)
    }

    function Oy(OO, yO) {
      let EO = eO.get(OO);
      if (EO || (EO = OO.createElement("a"), eO.set(OO, EO)), yO) {
        if (yO.startsWith("blob:") || yO.startsWith("data:")) return yO
      } else yO = "";
      return EO.setAttribute("href", yO), EO.href
    }

    function yy(OO, yO, EO, kO) {
      return kO ? "src" === EO || "href" === EO && ("use" !== yO || "#" !== kO[0]) || "xlink:href" === EO && "#" !== kO[0] || "background" === EO && ["table", "td", "th"].includes(yO) ? SO(OO, kO) : "srcset" === EO ? function(OO, yO) {
        if ("" === yO.trim()) return yO;
        let EO = 0;

        function kO(OO) {
          let kO;
          const LO = OO.exec(yO.substring(EO));
          return LO ? (kO = LO[0], EO += kO.length, kO) : ""
        }
        const LO = [];
        for (; kO(AO), !(EO >= yO.length);) {
          let zO = kO(WO);
          if ("," === zO.slice(-1)) zO = SO(OO, zO.substring(0, zO.length - 1)), LO.push(zO);
          else {
            let kO = "";
            zO = SO(OO, zO);
            let nO = !1;
            for (;;) {
              const OO = yO.charAt(EO);
              if ("" === OO) {
                LO.push((zO + kO).trim());
                break
              }
              if (nO) ")" === OO && (nO = !1);
              else {
                if ("," === OO) {
                  EO += 1, LO.push((zO + kO).trim());
                  break
                }
                "(" === OO && (nO = !0)
              }
              kO += OO, EO += 1
            }
          }
        }
        return LO.join(", ")
      }(OO, kO) : "style" === EO ? uO(kO, Oy(OO)) : "object" === yO && "data" === EO ? SO(OO, kO) : kO : kO
    }

    function Ey(OO, yO, EO) {
      return ["video", "audio"].includes(OO) && "autoplay" === pO(yO)
    }

    function ky(OO, yO, EO) {
      if (!OO) return !1;
      if (OO.nodeType !== OO.ELEMENT_NODE) return !!EO && ky(RO.parentNode(OO), yO, EO);
      for (let kO = OO.classList.length; kO--;) {
        const EO = OO.classList[kO];
        if (yO.test(EO)) return !0
      }
      return !!EO && ky(RO.parentNode(OO), yO, EO)
    }

    function Ly(OO, yO, EO, kO) {
      let LO;
      if (KO(OO)) {
        if (LO = OO, !RO.childNodes(LO).length) return !1
      } else {
        if (null === RO.parentElement(OO)) return !1;
        LO = RO.parentElement(OO)
      }
      try {
        if ("string" === typeof yO) {
          if (kO) {
            if (LO.closest(`.${yO}`)) return !0
          } else if (LO.classList.contains(yO)) return !0
        } else if (ky(LO, yO, kO)) return !0;
        if (EO)
          if (kO) {
            if (LO.closest(EO)) return !0
          } else if (LO.matches(EO)) return !0
      } catch (zO) {}
      return !1
    }

    function zy(OO, yO) {
      const {
        doc: EO,
        mirror: kO,
        blockClass: LO,
        blockSelector: zO,
        needsMask: nO,
        inlineStylesheet: dO,
        maskInputOptions: HO = {},
        maskTextFn: QO,
        maskInputFn: hO,
        dataURLOptions: VO = {},
        inlineImages: tO,
        recordCanvas: gO,
        keepIframeSrcFn: wO,
        newlyAddedElement: bO = !1,
        cssCaptured: DO = !1
      } = yO, UO = function(OO, yO) {
        if (!yO.hasNode(OO)) return;
        const EO = yO.getId(OO);
        return 1 === EO ? void 0 : EO
      }(EO, kO);
      switch (OO.nodeType) {
        case OO.DOCUMENT_NODE:
          return "CSS1Compat" !== OO.compatMode ? {
            type: BO.Document,
            childNodes: [],
            compatMode: OO.compatMode
          } : {
            type: BO.Document,
            childNodes: []
          };
        case OO.DOCUMENT_TYPE_NODE:
          return {
            type: BO.DocumentType, name: OO.name, publicId: OO.publicId, systemId: OO.systemId, rootId: UO
          };
        case OO.ELEMENT_NODE:
          return function(OO, yO) {
            const {
              doc: EO,
              blockClass: kO,
              blockSelector: LO,
              inlineStylesheet: zO,
              maskInputOptions: nO = {},
              maskInputFn: dO,
              dataURLOptions: HO = {},
              inlineImages: QO,
              recordCanvas: hO,
              keepIframeSrcFn: VO,
              newlyAddedElement: tO = !1,
              rootId: gO
            } = yO, wO = function(OO, yO, EO) {
              try {
                if ("string" === typeof yO) {
                  if (OO.classList.contains(yO)) return !0
                } else
                  for (let EO = OO.classList.length; EO--;) {
                    const kO = OO.classList[EO];
                    if (yO.test(kO)) return !0
                  }
                if (EO) return OO.matches(EO)
              } catch (kO) {}
              return !1
            }(OO, kO, LO), bO = function(OO) {
              if (OO instanceof HTMLFormElement) return "form";
              const yO = pO(OO.tagName);
              return aO.test(yO) ? "div" : yO
            }(OO);
            let DO = {};
            const UO = OO.attributes.length;
            for (let BO = 0; BO < UO; BO++) {
              const yO = OO.attributes[BO];
              Ey(bO, yO.name, yO.value) || (DO[yO.name] = yy(EO, bO, pO(yO.name), yO.value))
            }
            if ("link" === bO && zO) {
              const yO = Array.from(EO.styleSheets).find((yO => yO.href === OO.href));
              let kO = null;
              yO && (kO = fO(yO)), kO && (delete DO.rel, delete DO.href, DO._cssText = kO)
            }
            if ("style" === bO && OO.sheet) {
              let yO = fO(OO.sheet);
              yO && (OO.childNodes.length > 1 && (yO = YO(yO, OO)), DO._cssText = yO)
            }
            if (["input", "textarea", "select"].includes(bO)) {
              const yO = OO.value,
                EO = OO.checked;
              "radio" !== DO.type && "checkbox" !== DO.type && "submit" !== DO.type && "button" !== DO.type && yO ? DO.value = JO({
                element: OO,
                type: jO(OO),
                tagName: bO,
                value: yO,
                maskInputOptions: nO,
                maskInputFn: dO
              }) : EO && (DO.checked = EO)
            }
            "option" === bO && (OO.selected && !nO.select ? DO.selected = !0 : delete DO.selected);
            "dialog" === bO && OO.open && (DO.rr_open_mode = OO.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === bO && hO)
              if ("2d" === OO.__context)(function(OO) {
                const yO = OO.getContext("2d");
                if (!yO) return !0;
                for (let EO = 0; EO < OO.width; EO += 50)
                  for (let kO = 0; kO < OO.height; kO += 50) {
                    const LO = yO.getImageData,
                      zO = mO in LO ? LO[mO] : LO;
                    if (new Uint32Array(zO.call(yO, EO, kO, Math.min(50, OO.width - EO), Math.min(50, OO.height - kO)).data.buffer).some((OO => 0 !== OO))) return !1
                  }
                return !0
              })(OO) || (DO.rr_dataURL = OO.toDataURL(HO.type, HO.quality));
              else if (!("__context" in OO)) {
              const yO = OO.toDataURL(HO.type, HO.quality),
                kO = EO.createElement("canvas");
              kO.width = OO.width, kO.height = OO.height;
              yO !== kO.toDataURL(HO.type, HO.quality) && (DO.rr_dataURL = yO)
            }
            if ("img" === bO && QO) {
              PO || (PO = EO.createElement("canvas"), rO = PO.getContext("2d"));
              const yO = OO,
                kO = yO.currentSrc || yO.getAttribute("src") || "<unknown-src>",
                LO = yO.crossOrigin,
                zO = () => {
                  yO.removeEventListener("load", zO);
                  try {
                    PO.width = yO.naturalWidth, PO.height = yO.naturalHeight, rO.drawImage(yO, 0, 0), DO.rr_dataURL = PO.toDataURL(HO.type, HO.quality)
                  } catch (OO) {
                    if ("anonymous" !== yO.crossOrigin) return yO.crossOrigin = "anonymous", void(yO.complete && 0 !== yO.naturalWidth ? zO() : yO.addEventListener("load", zO));
                    console.warn(`Cannot inline img src=${kO}! Error: ${OO}`)
                  }
                  "anonymous" === yO.crossOrigin && (LO ? DO.crossOrigin = LO : yO.removeAttribute("crossorigin"))
                };
              yO.complete && 0 !== yO.naturalWidth ? zO() : yO.addEventListener("load", zO)
            }
            if (["audio", "video"].includes(bO)) {
              const yO = DO;
              yO.rr_mediaState = OO.paused ? "paused" : "played", yO.rr_mediaCurrentTime = OO.currentTime, yO.rr_mediaPlaybackRate = OO.playbackRate, yO.rr_mediaMuted = OO.muted, yO.rr_mediaLoop = OO.loop, yO.rr_mediaVolume = OO.volume
            }
            tO || (OO.scrollLeft && (DO.rr_scrollLeft = OO.scrollLeft), OO.scrollTop && (DO.rr_scrollTop = OO.scrollTop));
            if (wO) {
              const {
                width: yO,
                height: EO
              } = OO.getBoundingClientRect();
              DO = {
                class: DO.class,
                rr_width: `${yO}px`,
                rr_height: `${EO}px`
              }
            }
            "iframe" !== bO || VO(DO.src) || (OO.contentDocument || (DO.rr_src = DO.src), delete DO.src);
            let RO;
            try {
              customElements.get(bO) && (RO = !0)
            } catch (KO) {}
            return {
              type: BO.Element,
              tagName: bO,
              attributes: DO,
              childNodes: [],
              isSVG: MO(OO) || void 0,
              needBlock: wO,
              rootId: gO,
              isCustom: RO
            }
          }(OO, {
            doc: EO,
            blockClass: LO,
            blockSelector: zO,
            inlineStylesheet: dO,
            maskInputOptions: HO,
            maskInputFn: hO,
            dataURLOptions: VO,
            inlineImages: tO,
            recordCanvas: gO,
            keepIframeSrcFn: wO,
            newlyAddedElement: bO,
            rootId: UO
          });
        case OO.TEXT_NODE:
          return function(OO, yO) {
            const {
              needsMask: EO,
              maskTextFn: kO,
              rootId: LO,
              cssCaptured: zO
            } = yO, nO = RO.parentNode(OO), dO = nO && nO.tagName;
            let HO = "";
            const QO = "STYLE" === dO || void 0,
              hO = "SCRIPT" === dO || void 0;
            hO ? HO = "SCRIPT_PLACEHOLDER" : zO || (HO = RO.textContent(OO), QO && HO && (HO = uO(HO, Oy(yO.doc))));
            !QO && !hO && HO && EO && (HO = kO ? kO(HO, RO.parentElement(OO)) : HO.replace(/[\S]/g, "*"));
            return {
              type: BO.Text,
              textContent: HO || "",
              rootId: LO
            }
          }(OO, {
            doc: EO,
            needsMask: nO,
            maskTextFn: QO,
            rootId: UO,
            cssCaptured: DO
          });
        case OO.CDATA_SECTION_NODE:
          return {
            type: BO.CDATA, textContent: "", rootId: UO
          };
        case OO.COMMENT_NODE:
          return {
            type: BO.Comment, textContent: RO.textContent(OO) || "", rootId: UO
          };
        default:
          return !1
      }
    }

    function ny(OO) {
      return void 0 === OO || null === OO ? "" : OO.toLowerCase()
    }

    function dy(OO) {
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

    function By(OO, yO) {
      const {
        doc: EO,
        mirror: kO,
        blockClass: LO,
        blockSelector: zO,
        maskTextClass: nO,
        maskTextSelector: dO,
        skipChild: HO = !1,
        inlineStylesheet: QO = !0,
        maskInputOptions: hO = {},
        maskTextFn: VO,
        maskInputFn: tO,
        slimDOMOptions: gO,
        dataURLOptions: wO = {},
        inlineImages: bO = !1,
        recordCanvas: DO = !1,
        onSerialize: UO,
        onIframeLoad: fO,
        iframeLoadTimeout: GO = 5e3,
        onStylesheetLoad: ZO,
        stylesheetLoadTimeout: vO = 5e3,
        keepIframeSrcFn: JO = () => !1,
        newlyAddedElement: pO = !1,
        cssCaptured: mO = !1
      } = yO;
      let {
        needsMask: jO
      } = yO, {
        preserveWhiteSpace: oO = !0
      } = yO;
      if (!jO) {
        jO = Ly(OO, nO, dO, void 0 === jO)
      }
      const iO = zy(OO, {
        doc: EO,
        mirror: kO,
        blockClass: LO,
        blockSelector: zO,
        needsMask: jO,
        inlineStylesheet: QO,
        maskInputOptions: hO,
        maskTextFn: VO,
        maskInputFn: tO,
        dataURLOptions: wO,
        inlineImages: bO,
        recordCanvas: DO,
        keepIframeSrcFn: JO,
        newlyAddedElement: pO,
        cssCaptured: mO
      });
      if (!iO) return console.warn(OO, "not serialized"), null;
      let lO;
      lO = kO.hasNode(OO) ? kO.getId(OO) : function(OO, yO) {
        if (yO.comment && OO.type === BO.Comment) return !0;
        if (OO.type === BO.Element) {
          if (yO.script && ("script" === OO.tagName || "link" === OO.tagName && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === OO.tagName && "prefetch" === OO.attributes.rel && "string" === typeof OO.attributes.href && "js" === sO(OO.attributes.href))) return !0;
          if (yO.headFavicon && ("link" === OO.tagName && "shortcut icon" === OO.attributes.rel || "meta" === OO.tagName && (ny(OO.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ny(OO.attributes.name) || "icon" === ny(OO.attributes.rel) || "apple-touch-icon" === ny(OO.attributes.rel) || "shortcut icon" === ny(OO.attributes.rel)))) return !0;
          if ("meta" === OO.tagName) {
            if (yO.headMetaDescKeywords && ny(OO.attributes.name).match(/^description|keywords$/)) return !0;
            if (yO.headMetaSocial && (ny(OO.attributes.property).match(/^(og|twitter|fb):/) || ny(OO.attributes.name).match(/^(og|twitter):/) || "pinterest" === ny(OO.attributes.name))) return !0;
            if (yO.headMetaRobots && ("robots" === ny(OO.attributes.name) || "googlebot" === ny(OO.attributes.name) || "bingbot" === ny(OO.attributes.name))) return !0;
            if (yO.headMetaHttpEquiv && void 0 !== OO.attributes["http-equiv"]) return !0;
            if (yO.headMetaAuthorship && ("author" === ny(OO.attributes.name) || "generator" === ny(OO.attributes.name) || "framework" === ny(OO.attributes.name) || "publisher" === ny(OO.attributes.name) || "progid" === ny(OO.attributes.name) || ny(OO.attributes.property).match(/^article:/) || ny(OO.attributes.property).match(/^product:/))) return !0;
            if (yO.headMetaVerification && ("google-site-verification" === ny(OO.attributes.name) || "yandex-verification" === ny(OO.attributes.name) || "csrf-token" === ny(OO.attributes.name) || "p:domain_verify" === ny(OO.attributes.name) || "verify-v1" === ny(OO.attributes.name) || "verification" === ny(OO.attributes.name) || "shopify-checkout-api-token" === ny(OO.attributes.name))) return !0
          }
        }
        return !1
      }(iO, gO) || !oO && iO.type === BO.Text && !iO.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : CO();
      const TO = Object.assign(iO, {
        id: lO
      });
      if (kO.add(OO, TO), -2 === lO) return null;
      UO && UO(OO);
      let uO = !HO;
      if (TO.type === BO.Element) {
        uO = uO && !TO.needBlock, delete TO.needBlock;
        const yO = RO.shadowRoot(OO);
        yO && FO(yO) && (TO.isShadowHost = !0)
      }
      if ((TO.type === BO.Document || TO.type === BO.Element) && uO) {
        gO.headWhitespace && TO.type === BO.Element && "head" === TO.tagName && (oO = !1);
        const yO = {
          doc: EO,
          mirror: kO,
          blockClass: LO,
          blockSelector: zO,
          needsMask: jO,
          maskTextClass: nO,
          maskTextSelector: dO,
          skipChild: HO,
          inlineStylesheet: QO,
          maskInputOptions: hO,
          maskTextFn: VO,
          maskInputFn: tO,
          slimDOMOptions: gO,
          dataURLOptions: wO,
          inlineImages: bO,
          recordCanvas: DO,
          preserveWhiteSpace: oO,
          onSerialize: UO,
          onIframeLoad: fO,
          iframeLoadTimeout: GO,
          onStylesheetLoad: ZO,
          stylesheetLoadTimeout: vO,
          keepIframeSrcFn: JO,
          cssCaptured: !1
        };
        if (TO.type === BO.Element && "textarea" === TO.tagName && void 0 !== TO.attributes.value);
        else {
          TO.type === BO.Element && void 0 !== TO.attributes._cssText && "string" === typeof TO.attributes._cssText && (yO.cssCaptured = !0);
          for (const EO of Array.from(RO.childNodes(OO))) {
            const OO = By(EO, yO);
            OO && TO.childNodes.push(OO)
          }
        }
        let cO = null;
        if (KO(OO) && (cO = RO.shadowRoot(OO)))
          for (const OO of Array.from(RO.childNodes(cO))) {
            const EO = By(OO, yO);
            EO && (FO(cO) && (EO.isShadow = !0), TO.childNodes.push(EO))
          }
      }
      const qO = RO.parentNode(OO);
      return qO && cO(qO) && FO(qO) && (TO.isShadow = !0), TO.type === BO.Element && "iframe" === TO.tagName && function(OO, yO, EO) {
        const kO = OO.contentWindow;
        if (!kO) return;
        let LO, zO = !1;
        try {
          LO = kO.document.readyState
        } catch (dO) {
          return
        }
        if ("complete" !== LO) {
          const kO = setTimeout((() => {
            zO || (yO(), zO = !0)
          }), EO);
          return void OO.addEventListener("load", (() => {
            clearTimeout(kO), zO = !0, yO()
          }))
        }
        const nO = "about:blank";
        if (kO.location.href !== nO || OO.src === nO || "" === OO.src) return setTimeout(yO, 0), OO.addEventListener("load", yO);
        OO.addEventListener("load", yO)
      }(OO, (() => {
        const yO = OO.contentDocument;
        if (yO && fO) {
          const EO = By(yO, {
            doc: yO,
            mirror: kO,
            blockClass: LO,
            blockSelector: zO,
            needsMask: jO,
            maskTextClass: nO,
            maskTextSelector: dO,
            skipChild: !1,
            inlineStylesheet: QO,
            maskInputOptions: hO,
            maskTextFn: VO,
            maskInputFn: tO,
            slimDOMOptions: gO,
            dataURLOptions: wO,
            inlineImages: bO,
            recordCanvas: DO,
            preserveWhiteSpace: oO,
            onSerialize: UO,
            onIframeLoad: fO,
            iframeLoadTimeout: GO,
            onStylesheetLoad: ZO,
            stylesheetLoadTimeout: vO,
            keepIframeSrcFn: JO
          });
          EO && fO(OO, EO)
        }
      }), GO), TO.type === BO.Element && "link" === TO.tagName && "string" === typeof TO.attributes.rel && ("stylesheet" === TO.attributes.rel || "preload" === TO.attributes.rel && "string" === typeof TO.attributes.href && "css" === sO(TO.attributes.href)) && function(OO, yO, EO) {
        let kO, LO = !1;
        try {
          kO = OO.sheet
        } catch (nO) {
          return
        }
        if (kO) return;
        const zO = setTimeout((() => {
          LO || (yO(), LO = !0)
        }), EO);
        OO.addEventListener("load", (() => {
          clearTimeout(zO), LO = !0, yO()
        }))
      }(OO, (() => {
        if (ZO) {
          const yO = By(OO, {
            doc: EO,
            mirror: kO,
            blockClass: LO,
            blockSelector: zO,
            needsMask: jO,
            maskTextClass: nO,
            maskTextSelector: dO,
            skipChild: !1,
            inlineStylesheet: QO,
            maskInputOptions: hO,
            maskTextFn: VO,
            maskInputFn: tO,
            slimDOMOptions: gO,
            dataURLOptions: wO,
            inlineImages: bO,
            recordCanvas: DO,
            preserveWhiteSpace: oO,
            onSerialize: UO,
            onIframeLoad: fO,
            iframeLoadTimeout: GO,
            onStylesheetLoad: ZO,
            stylesheetLoadTimeout: vO,
            keepIframeSrcFn: JO
          });
          yO && ZO(OO, yO)
        }
      }), vO), TO
    }
    const Hy = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Qy = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(OO) {
            OO.params.match(Hy) && (OO.params = OO.params.replace(Hy, "$1-$2"))
          }
        })
      },
      hy = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const OO = [];
          return {
            Rule: function(yO) {
              -1 === OO.indexOf(yO) && (OO.push(yO), yO.selectors.forEach((function(OO) {
                OO.includes(":hover") && (yO.selector += ",\n" + OO.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function Vy(OO) {
      return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
    }

    function ty(OO) {
      if (OO.__esModule) return OO;
      var yO = OO.default;
      if ("function" == typeof yO) {
        var EO = function OO() {
          return this instanceof OO ? Reflect.construct(yO, arguments, this.constructor) : yO.apply(this, arguments)
        };
        EO.prototype = yO.prototype
      } else EO = {};
      return Object.defineProperty(EO, "__esModule", {
        value: !0
      }), Object.keys(OO).forEach((function(yO) {
        var kO = Object.getOwnPropertyDescriptor(OO, yO);
        Object.defineProperty(EO, yO, kO.get ? kO : {
          enumerable: !0,
          get: function() {
            return OO[yO]
          }
        })
      })), EO
    }
    var gy, wy = {
      exports: {}
    };

    function by() {
      if (gy) return wy.exports;
      gy = 1;
      var OO = String,
        yO = function() {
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
      return wy.exports = yO(), wy.exports.createColors = yO, wy.exports
    }
    const Dy = ty(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Uy, Ry;

    function Ky() {
      if (Ry) return Uy;
      Ry = 1;
      let OO = by(),
        yO = Dy;
      class EO extends Error {
        constructor(OO, yO, kO, LO, zO, nO) {
          super(OO), this.name = "CssSyntaxError", this.reason = OO, zO && (this.file = zO), LO && (this.source = LO), nO && (this.plugin = nO), "undefined" !== typeof yO && "undefined" !== typeof kO && ("number" === typeof yO ? (this.line = yO, this.column = kO) : (this.line = yO.line, this.column = yO.column, this.endLine = kO.line, this.endColumn = kO.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, EO)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(EO) {
          if (!this.source) return "";
          let kO = this.source;
          null == EO && (EO = OO.isColorSupported), yO && EO && (kO = yO(kO));
          let LO, zO, nO = kO.split(/\r?\n/),
            dO = Math.max(this.line - 3, 0),
            BO = Math.min(this.line + 2, nO.length),
            HO = String(BO).length;
          if (EO) {
            let {
              bold: yO,
              gray: EO,
              red: kO
            } = OO.createColors(!0);
            LO = OO => yO(kO(OO)), zO = OO => EO(OO)
          } else LO = zO = OO => OO;
          return nO.slice(dO, BO).map(((OO, yO) => {
            let EO = dO + 1 + yO,
              kO = " " + (" " + EO).slice(-HO) + " | ";
            if (EO === this.line) {
              let yO = zO(kO.replace(/\d/g, " ")) + OO.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return LO(">") + zO(kO) + OO + "\n " + yO + LO("^")
            }
            return " " + zO(kO) + OO
          })).join("\n")
        }
        toString() {
          let OO = this.showSourceCode();
          return OO && (OO = "\n\n" + OO + "\n"), this.name + ": " + this.message + OO
        }
      }
      return Uy = EO, EO.default = EO, Uy
    }
    var cy, Fy, fy, Gy, Zy, vy, Jy, py, my, jy, sy, oy, iy, ly, Ty, uy, qy, xy, Ny, Iy, Yy, Xy, ay, Cy, Py, ry, Wy, Ay, ey, Sy, My, OE, yE, EE, kE, LE, zE, nE, dE, BE, HE, QE, hE, VE, tE, gE, wE, bE, DE, UE, RE, KE, cE, FE = {};

    function fE() {
      return cy || (cy = 1, FE.isClean = Symbol("isClean"), FE.my = Symbol("my")), FE
    }

    function GE() {
      if (fy) return Fy;
      fy = 1;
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
      class yO {
        constructor(OO) {
          this.builder = OO
        }
        atrule(OO, yO) {
          let EO = "@" + OO.name,
            kO = OO.params ? this.rawValue(OO, "params") : "";
          if ("undefined" !== typeof OO.raws.afterName ? EO += OO.raws.afterName : kO && (EO += " "), OO.nodes) this.block(OO, EO + kO);
          else {
            let LO = (OO.raws.between || "") + (yO ? ";" : "");
            this.builder(EO + kO + LO, OO)
          }
        }
        beforeAfter(OO, yO) {
          let EO;
          EO = "decl" === OO.type ? this.raw(OO, null, "beforeDecl") : "comment" === OO.type ? this.raw(OO, null, "beforeComment") : "before" === yO ? this.raw(OO, null, "beforeRule") : this.raw(OO, null, "beforeClose");
          let kO = OO.parent,
            LO = 0;
          for (; kO && "root" !== kO.type;) LO += 1, kO = kO.parent;
          if (EO.includes("\n")) {
            let yO = this.raw(OO, null, "indent");
            if (yO.length)
              for (let OO = 0; OO < LO; OO++) EO += yO
          }
          return EO
        }
        block(OO, yO) {
          let EO, kO = this.raw(OO, "between", "beforeOpen");
          this.builder(yO + kO + "{", OO, "start"), OO.nodes && OO.nodes.length ? (this.body(OO), EO = this.raw(OO, "after")) : EO = this.raw(OO, "after", "emptyBody"), EO && this.builder(EO), this.builder("}", OO, "end")
        }
        body(OO) {
          let yO = OO.nodes.length - 1;
          for (; yO > 0 && "comment" === OO.nodes[yO].type;) yO -= 1;
          let EO = this.raw(OO, "semicolon");
          for (let kO = 0; kO < OO.nodes.length; kO++) {
            let LO = OO.nodes[kO],
              zO = this.raw(LO, "before");
            zO && this.builder(zO), this.stringify(LO, yO !== kO || EO)
          }
        }
        comment(OO) {
          let yO = this.raw(OO, "left", "commentLeft"),
            EO = this.raw(OO, "right", "commentRight");
          this.builder("/*" + yO + OO.text + EO + "*/", OO)
        }
        decl(OO, yO) {
          let EO = this.raw(OO, "between", "colon"),
            kO = OO.prop + EO + this.rawValue(OO, "value");
          OO.important && (kO += OO.raws.important || " !important"), yO && (kO += ";"), this.builder(kO, OO)
        }
        document(OO) {
          this.body(OO)
        }
        raw(yO, EO, kO) {
          let LO;
          if (kO || (kO = EO), EO && (LO = yO.raws[EO], "undefined" !== typeof LO)) return LO;
          let zO = yO.parent;
          if ("before" === kO) {
            if (!zO || "root" === zO.type && zO.first === yO) return "";
            if (zO && "document" === zO.type) return ""
          }
          if (!zO) return OO[kO];
          let nO = yO.root();
          if (nO.rawCache || (nO.rawCache = {}), "undefined" !== typeof nO.rawCache[kO]) return nO.rawCache[kO];
          if ("before" === kO || "after" === kO) return this.beforeAfter(yO, kO);
          {
            let OO = "raw" + ((dO = kO)[0].toUpperCase() + dO.slice(1));
            this[OO] ? LO = this[OO](nO, yO) : nO.walk((OO => {
              if (LO = OO.raws[EO], "undefined" !== typeof LO) return !1
            }))
          }
          var dO;
          return "undefined" === typeof LO && (LO = OO[kO]), nO.rawCache[kO] = LO, LO
        }
        rawBeforeClose(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length > 0 && "undefined" !== typeof OO.raws.after) return yO = OO.raws.after, yO.includes("\n") && (yO = yO.replace(/[^\n]+$/, "")), !1
          })), yO && (yO = yO.replace(/\S/g, "")), yO
        }
        rawBeforeComment(OO, yO) {
          let EO;
          return OO.walkComments((OO => {
            if ("undefined" !== typeof OO.raws.before) return EO = OO.raws.before, EO.includes("\n") && (EO = EO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof EO ? EO = this.raw(yO, null, "beforeDecl") : EO && (EO = EO.replace(/\S/g, "")), EO
        }
        rawBeforeDecl(OO, yO) {
          let EO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.before) return EO = OO.raws.before, EO.includes("\n") && (EO = EO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof EO ? EO = this.raw(yO, null, "beforeRule") : EO && (EO = EO.replace(/\S/g, "")), EO
        }
        rawBeforeOpen(OO) {
          let yO;
          return OO.walk((OO => {
            if ("decl" !== OO.type && (yO = OO.raws.between, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawBeforeRule(OO) {
          let yO;
          return OO.walk((EO => {
            if (EO.nodes && (EO.parent !== OO || OO.first !== EO) && "undefined" !== typeof EO.raws.before) return yO = EO.raws.before, yO.includes("\n") && (yO = yO.replace(/[^\n]+$/, "")), !1
          })), yO && (yO = yO.replace(/\S/g, "")), yO
        }
        rawColon(OO) {
          let yO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.between) return yO = OO.raws.between.replace(/[^\s:]/g, ""), !1
          })), yO
        }
        rawEmptyBody(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && 0 === OO.nodes.length && (yO = OO.raws.after, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawIndent(OO) {
          if (OO.raws.indent) return OO.raws.indent;
          let yO;
          return OO.walk((EO => {
            let kO = EO.parent;
            if (kO && kO !== OO && kO.parent && kO.parent === OO && "undefined" !== typeof EO.raws.before) {
              let OO = EO.raws.before.split("\n");
              return yO = OO[OO.length - 1], yO = yO.replace(/\S/g, ""), !1
            }
          })), yO
        }
        rawSemicolon(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length && "decl" === OO.last.type && (yO = OO.raws.semicolon, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawValue(OO, yO) {
          let EO = OO[yO],
            kO = OO.raws[yO];
          return kO && kO.value === EO ? kO.raw : EO
        }
        root(OO) {
          this.body(OO), OO.raws.after && this.builder(OO.raws.after)
        }
        rule(OO) {
          this.block(OO, this.rawValue(OO, "selector")), OO.raws.ownSemicolon && this.builder(OO.raws.ownSemicolon, OO, "end")
        }
        stringify(OO, yO) {
          if (!this[OO.type]) throw new Error("Unknown AST node type " + OO.type + ". Maybe you need to change PostCSS stringifier.");
          this[OO.type](OO, yO)
        }
      }
      return Fy = yO, yO.default = yO, Fy
    }

    function ZE() {
      if (Zy) return Gy;
      Zy = 1;
      let OO = GE();

      function yO(yO, EO) {
        new OO(EO).stringify(yO)
      }
      return Gy = yO, yO.default = yO, Gy
    }

    function vE() {
      if (Jy) return vy;
      Jy = 1;
      let {
        isClean: OO,
        my: yO
      } = fE(), EO = Ky(), kO = GE(), LO = ZE();

      function zO(OO, yO) {
        let EO = new OO.constructor;
        for (let kO in OO) {
          if (!Object.prototype.hasOwnProperty.call(OO, kO)) continue;
          if ("proxyCache" === kO) continue;
          let LO = OO[kO],
            nO = typeof LO;
          "parent" === kO && "object" === nO ? yO && (EO[kO] = yO) : "source" === kO ? EO[kO] = LO : Array.isArray(LO) ? EO[kO] = LO.map((OO => zO(OO, EO))) : ("object" === nO && null !== LO && (LO = zO(LO)), EO[kO] = LO)
        }
        return EO
      }
      class nO {
        constructor() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[OO] = !1, this[yO] = !0;
          for (let OO in EO)
            if ("nodes" === OO) {
              this.nodes = [];
              for (let yO of EO[OO]) "function" === typeof yO.clone ? this.append(yO.clone()) : this.append(yO)
            } else this[OO] = EO[OO]
        }
        addToError(OO) {
          if (OO.postcssNode = this, OO.stack && this.source && /\n\s{4}at /.test(OO.stack)) {
            let yO = this.source;
            OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${yO.input.from}:${yO.start.line}:${yO.start.column}$&`)
          }
          return OO
        }
        after(OO) {
          return this.parent.insertAfter(this, OO), this
        }
        assign() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let yO in OO) this[yO] = OO[yO];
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
            yO = zO(this);
          for (let EO in OO) yO[EO] = OO[EO];
          return yO
        }
        cloneAfter() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            yO = this.clone(OO);
          return this.parent.insertAfter(this, yO), yO
        }
        cloneBefore() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            yO = this.clone(OO);
          return this.parent.insertBefore(this, yO), yO
        }
        error(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: EO,
              start: kO
            } = this.rangeBy(yO);
            return this.source.input.error(OO, {
              column: kO.column,
              line: kO.line
            }, {
              column: EO.column,
              line: EO.line
            }, yO)
          }
          return new EO(OO)
        }
        getProxyProcessor() {
          return {
            get: (OO, yO) => "proxyOf" === yO ? OO : "root" === yO ? () => OO.root().toProxy() : OO[yO],
            set: (OO, yO, EO) => (OO[yO] === EO || (OO[yO] = EO, "prop" !== yO && "value" !== yO && "name" !== yO && "params" !== yO && "important" !== yO && "text" !== yO || OO.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[OO]) {
            this[OO] = !1;
            let yO = this;
            for (; yO = yO.parent;) yO[OO] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO + 1]
        }
        positionBy(OO, yO) {
          let EO = this.source.start;
          if (OO.index) EO = this.positionInside(OO.index, yO);
          else if (OO.word) {
            let kO = (yO = this.toString()).indexOf(OO.word); - 1 !== kO && (EO = this.positionInside(kO, yO))
          }
          return EO
        }
        positionInside(OO, yO) {
          let EO = yO || this.toString(),
            kO = this.source.start.column,
            LO = this.source.start.line;
          for (let zO = 0; zO < OO; zO++) "\n" === EO[zO] ? (kO = 1, LO += 1) : kO += 1;
          return {
            column: kO,
            line: LO
          }
        }
        prev() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO - 1]
        }
        rangeBy(OO) {
          let yO = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            EO = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: yO.column + 1,
              line: yO.line
            };
          if (OO.word) {
            let kO = this.toString(),
              LO = kO.indexOf(OO.word); - 1 !== LO && (yO = this.positionInside(LO, kO), EO = this.positionInside(LO + OO.word.length, kO))
          } else OO.start ? yO = {
            column: OO.start.column,
            line: OO.start.line
          } : OO.index && (yO = this.positionInside(OO.index)), OO.end ? EO = {
            column: OO.end.column,
            line: OO.end.line
          } : "number" === typeof OO.endIndex ? EO = this.positionInside(OO.endIndex) : OO.index && (EO = this.positionInside(OO.index + 1));
          return (EO.line < yO.line || EO.line === yO.line && EO.column <= yO.column) && (EO = {
            column: yO.column + 1,
            line: yO.line
          }), {
            end: EO,
            start: yO
          }
        }
        raw(OO, yO) {
          return (new kO).raw(this, OO, yO)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kO = this,
              LO = !1;
            for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
            for (let OO of yO) OO === this ? LO = !0 : LO ? (this.parent.insertAfter(kO, OO), kO = OO) : this.parent.insertBefore(kO, OO);
            LO || this.remove()
          }
          return this
        }
        root() {
          let OO = this;
          for (; OO.parent && "document" !== OO.parent.type;) OO = OO.parent;
          return OO
        }
        toJSON(OO, yO) {
          let EO = {},
            kO = null == yO;
          yO = yO || new Map;
          let LO = 0;
          for (let zO in this) {
            if (!Object.prototype.hasOwnProperty.call(this, zO)) continue;
            if ("parent" === zO || "proxyCache" === zO) continue;
            let OO = this[zO];
            if (Array.isArray(OO)) EO[zO] = OO.map((OO => "object" === typeof OO && OO.toJSON ? OO.toJSON(null, yO) : OO));
            else if ("object" === typeof OO && OO.toJSON) EO[zO] = OO.toJSON(null, yO);
            else if ("source" === zO) {
              let kO = yO.get(OO.input);
              null == kO && (kO = LO, yO.set(OO.input, LO), LO++), EO[zO] = {
                end: OO.end,
                inputId: kO,
                start: OO.start
              }
            } else EO[zO] = OO
          }
          return kO && (EO.inputs = [...yO.keys()].map((OO => OO.toJSON()))), EO
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO;
          OO.stringify && (OO = OO.stringify);
          let yO = "";
          return OO(this, (OO => {
            yO += OO
          })), yO
        }
        warn(OO, yO, EO) {
          let kO = {
            node: this
          };
          for (let LO in EO) kO[LO] = EO[LO];
          return OO.warn(yO, kO)
        }
        get proxyOf() {
          return this
        }
      }
      return vy = nO, nO.default = nO, vy
    }

    function JE() {
      if (my) return py;
      my = 1;
      let OO = vE();
      class yO extends OO {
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
      return py = yO, yO.default = yO, py
    }

    function pE() {
      if (sy) return jy;
      sy = 1;
      return jy = {
        nanoid: function() {
          let OO = "",
            yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; yO--;) OO += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return OO
        },
        customAlphabet: function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let EO = "",
              kO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yO;
            for (; kO--;) EO += OO[Math.random() * OO.length | 0];
            return EO
          }
        }
      }, jy
    }

    function mE() {
      if (iy) return oy;
      iy = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = Dy, {
        existsSync: EO,
        readFileSync: kO
      } = Dy, {
        dirname: LO,
        join: zO
      } = Dy;
      class nO {
        constructor(OO, yO) {
          if (!1 === yO.map) return;
          this.loadAnnotation(OO), this.inline = this.startWith(this.annotation, "data:");
          let EO = yO.map ? yO.map.prev : void 0,
            kO = this.loadMap(yO.from, EO);
          !this.mapFile && yO.from && (this.mapFile = yO.from), this.mapFile && (this.root = LO(this.mapFile)), kO && (this.text = kO)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new OO(this.text)), this.consumerCache
        }
        decodeInline(OO) {
          if (/^data:application\/json;charset=utf-?8,/.test(OO) || /^data:application\/json,/.test(OO)) return decodeURIComponent(OO.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(OO) || /^data:application\/json;base64,/.test(OO)) return yO = OO.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(yO, "base64").toString() : window.atob(yO);
          var yO;
          let EO = OO.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + EO)
        }
        getAnnotationURL(OO) {
          return OO.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(OO) {
          return "object" === typeof OO && ("string" === typeof OO.mappings || "string" === typeof OO._mappings || Array.isArray(OO.sections))
        }
        loadAnnotation(OO) {
          let yO = OO.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!yO) return;
          let EO = OO.lastIndexOf(yO.pop()),
            kO = OO.indexOf("*/", EO);
          EO > -1 && kO > -1 && (this.annotation = this.getAnnotationURL(OO.substring(EO, kO)))
        }
        loadFile(OO) {
          if (this.root = LO(OO), EO(OO)) return this.mapFile = OO, kO(OO, "utf-8").toString().trim()
        }
        loadMap(EO, kO) {
          if (!1 === kO) return !1;
          if (kO) {
            if ("string" === typeof kO) return kO;
            if ("function" !== typeof kO) {
              if (kO instanceof OO) return yO.fromSourceMap(kO).toString();
              if (kO instanceof yO) return kO.toString();
              if (this.isMap(kO)) return JSON.stringify(kO);
              throw new Error("Unsupported previous source map format: " + kO.toString())
            } {
              let OO = kO(EO);
              if (OO) {
                let yO = this.loadFile(OO);
                if (!yO) throw new Error("Unable to load previous source map: " + OO.toString());
                return yO
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let OO = this.annotation;
              return EO && (OO = zO(LO(EO), OO)), this.loadFile(OO)
            }
          }
        }
        startWith(OO, yO) {
          return !!OO && OO.substr(0, yO.length) === yO
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return oy = nO, nO.default = nO, oy
    }

    function jE() {
      if (Ty) return ly;
      Ty = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = Dy, {
        fileURLToPath: EO,
        pathToFileURL: kO
      } = Dy, {
        isAbsolute: LO,
        resolve: zO
      } = Dy, {
        nanoid: nO
      } = pE(), dO = Dy, BO = Ky(), HO = mE(), QO = Symbol("fromOffsetCache"), hO = Boolean(OO && yO), VO = Boolean(zO && LO);
      class tO {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
          if (this.css = OO.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, yO.from && (!VO || /^\w+:\/\//.test(yO.from) || LO(yO.from) ? this.file = yO.from : this.file = zO(yO.from)), VO && hO) {
            let OO = new HO(this.css, yO);
            if (OO.text) {
              this.map = OO;
              let yO = OO.consumer().file;
              !this.file && yO && (this.file = this.mapResolve(yO))
            }
          }
          this.file || (this.id = "<input css " + nO(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(OO, yO, EO) {
          let LO, zO, nO, dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (yO && "object" === typeof yO) {
            let OO = yO,
              kO = EO;
            if ("number" === typeof OO.offset) {
              let kO = this.fromOffset(OO.offset);
              yO = kO.line, EO = kO.col
            } else yO = OO.line, EO = OO.column;
            if ("number" === typeof kO.offset) {
              let OO = this.fromOffset(kO.offset);
              zO = OO.line, nO = OO.col
            } else zO = kO.line, nO = kO.column
          } else if (!EO) {
            let OO = this.fromOffset(yO);
            yO = OO.line, EO = OO.col
          }
          let HO = this.origin(yO, EO, zO, nO);
          return LO = HO ? new BO(OO, void 0 === HO.endLine ? HO.line : {
            column: HO.column,
            line: HO.line
          }, void 0 === HO.endLine ? HO.column : {
            column: HO.endColumn,
            line: HO.endLine
          }, HO.source, HO.file, dO.plugin) : new BO(OO, void 0 === zO ? yO : {
            column: EO,
            line: yO
          }, void 0 === zO ? EO : {
            column: nO,
            line: zO
          }, this.css, this.file, dO.plugin), LO.input = {
            column: EO,
            endColumn: nO,
            endLine: zO,
            line: yO,
            source: this.css
          }, this.file && (kO && (LO.input.url = kO(this.file).toString()), LO.input.file = this.file), LO
        }
        fromOffset(OO) {
          let yO, EO;
          if (this[QO]) EO = this[QO];
          else {
            let OO = this.css.split("\n");
            EO = new Array(OO.length);
            let yO = 0;
            for (let kO = 0, LO = OO.length; kO < LO; kO++) EO[kO] = yO, yO += OO[kO].length + 1;
            this[QO] = EO
          }
          yO = EO[EO.length - 1];
          let kO = 0;
          if (OO >= yO) kO = EO.length - 1;
          else {
            let yO, LO = EO.length - 2;
            for (; kO < LO;)
              if (yO = kO + (LO - kO >> 1), OO < EO[yO]) LO = yO - 1;
              else {
                if (!(OO >= EO[yO + 1])) {
                  kO = yO;
                  break
                }
                kO = yO + 1
              }
          }
          return {
            col: OO - EO[kO] + 1,
            line: kO + 1
          }
        }
        mapResolve(OO) {
          return /^\w+:\/\//.test(OO) ? OO : zO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
        }
        origin(OO, yO, zO, nO) {
          if (!this.map) return !1;
          let dO, BO, HO = this.map.consumer(),
            QO = HO.originalPositionFor({
              column: yO,
              line: OO
            });
          if (!QO.source) return !1;
          "number" === typeof zO && (dO = HO.originalPositionFor({
            column: nO,
            line: zO
          })), BO = LO(QO.source) ? kO(QO.source) : new URL(QO.source, this.map.consumer().sourceRoot || kO(this.map.mapFile));
          let hO = {
            column: QO.column,
            endColumn: dO && dO.column,
            endLine: dO && dO.line,
            line: QO.line,
            url: BO.toString()
          };
          if ("file:" === BO.protocol) {
            if (!EO) throw new Error("file: protocol is not available in this PostCSS build");
            hO.file = EO(BO)
          }
          let VO = HO.sourceContentFor(QO.source);
          return VO && (hO.source = VO), hO
        }
        toJSON() {
          let OO = {};
          for (let yO of ["hasBOM", "css", "file", "id"]) null != this[yO] && (OO[yO] = this[yO]);
          return this.map && (OO.map = {
            ...this.map
          }, OO.map.consumerCache && (OO.map.consumerCache = void 0)), OO
        }
        get from() {
          return this.file || this.id
        }
      }
      return ly = tO, tO.default = tO, dO && dO.registerInput && dO.registerInput(tO), ly
    }

    function sE() {
      if (qy) return uy;
      qy = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = Dy, {
        dirname: EO,
        relative: kO,
        resolve: LO,
        sep: zO
      } = Dy, {
        pathToFileURL: nO
      } = Dy, dO = jE(), BO = Boolean(OO && yO), HO = Boolean(EO && LO && kO && zO);
      return uy = class {
        constructor(OO, yO, EO, kO) {
          this.stringify = OO, this.mapOpts = EO.map || {}, this.root = yO, this.opts = EO, this.css = kO, this.originalCSS = kO, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let OO;
          OO = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let yO = "\n";
          this.css.includes("\r\n") && (yO = "\r\n"), this.css += yO + "/*# sourceMappingURL=" + OO + " */"
        }
        applyPrevMaps() {
          for (let yO of this.previous()) {
            let kO, LO = this.toUrl(this.path(yO.file)),
              zO = yO.root || EO(yO.file);
            !1 === this.mapOpts.sourcesContent ? (kO = new OO(yO.text), kO.sourcesContent && (kO.sourcesContent = null)) : kO = yO.consumer(), this.map.applySourceMap(kO, LO, this.toUrl(this.path(zO)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let OO;
              for (let yO = this.root.nodes.length - 1; yO >= 0; yO--) OO = this.root.nodes[yO], "comment" === OO.type && 0 === OO.text.indexOf("# sourceMappingURL=") && this.root.removeChild(yO)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), HO && BO && this.isMap()) return this.generateMap();
          {
            let OO = "";
            return this.stringify(this.root, (yO => {
              OO += yO
            })), [OO]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let OO = this.previous()[0].consumer();
            OO.file = this.outputFile(), this.map = yO.fromSourceMap(OO, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new yO({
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
          this.css = "", this.map = new yO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let OO, EO, kO = 1,
            LO = 1,
            zO = "<no source>",
            nO = {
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
          this.stringify(this.root, ((yO, dO, BO) => {
            if (this.css += yO, dO && "end" !== BO && (nO.generated.line = kO, nO.generated.column = LO - 1, dO.source && dO.source.start ? (nO.source = this.sourcePath(dO), nO.original.line = dO.source.start.line, nO.original.column = dO.source.start.column - 1, this.map.addMapping(nO)) : (nO.source = zO, nO.original.line = 1, nO.original.column = 0, this.map.addMapping(nO))), OO = yO.match(/\n/g), OO ? (kO += OO.length, EO = yO.lastIndexOf("\n"), LO = yO.length - EO) : LO += yO.length, dO && "start" !== BO) {
              let OO = dO.parent || {
                raws: {}
              };
              ("decl" === dO.type || "atrule" === dO.type && !dO.nodes) && dO === OO.last && !OO.raws.semicolon || (dO.source && dO.source.end ? (nO.source = this.sourcePath(dO), nO.original.line = dO.source.end.line, nO.original.column = dO.source.end.column - 1, nO.generated.line = kO, nO.generated.column = LO - 2, this.map.addMapping(nO)) : (nO.source = zO, nO.original.line = 1, nO.original.column = 0, nO.generated.line = kO, nO.generated.column = LO - 1, this.map.addMapping(nO)))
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
          let yO = this.memoizedPaths.get(OO);
          if (yO) return yO;
          let zO = this.opts.to ? EO(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (zO = EO(LO(zO, this.mapOpts.annotation)));
          let nO = kO(zO, OO);
          return this.memoizedPaths.set(OO, nO), nO
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((OO => {
              if (OO.source && OO.source.input.map) {
                let yO = OO.source.input.map;
                this.previousMaps.includes(yO) || this.previousMaps.push(yO)
              }
            }));
            else {
              let OO = new dO(this.originalCSS, this.opts);
              OO.map && this.previousMaps.push(OO.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let OO = {};
          if (this.root) this.root.walk((yO => {
            if (yO.source) {
              let EO = yO.source.input.from;
              if (EO && !OO[EO]) {
                OO[EO] = !0;
                let kO = this.usesFileUrls ? this.toFileUrl(EO) : this.toUrl(this.path(EO));
                this.map.setSourceContent(kO, yO.source.input.css)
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
          let yO = this.memoizedFileURLs.get(OO);
          if (yO) return yO;
          if (nO) {
            let yO = nO(OO).toString();
            return this.memoizedFileURLs.set(OO, yO), yO
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(OO) {
          let yO = this.memoizedURLs.get(OO);
          if (yO) return yO;
          "\\" === zO && (OO = OO.replace(/\\/g, "/"));
          let EO = encodeURI(OO).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(OO, EO), EO
        }
      }
    }

    function oE() {
      if (Ny) return xy;
      Ny = 1;
      let OO = vE();
      class yO extends OO {
        constructor(OO) {
          super(OO), this.type = "comment"
        }
      }
      return xy = yO, yO.default = yO, xy
    }

    function iE() {
      if (Yy) return Iy;
      Yy = 1;
      let OO, yO, EO, kO, {
          isClean: LO,
          my: zO
        } = fE(),
        nO = JE(),
        dO = oE(),
        BO = vE();

      function HO(OO) {
        return OO.map((OO => (OO.nodes && (OO.nodes = HO(OO.nodes)), delete OO.source, OO)))
      }

      function QO(OO) {
        if (OO[LO] = !1, OO.proxyOf.nodes)
          for (let yO of OO.proxyOf.nodes) QO(yO)
      }
      class hO extends BO {
        append() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          for (let kO of yO) {
            let OO = this.normalize(kO, this.last);
            for (let yO of OO) this.proxyOf.nodes.push(yO)
          }
          return this.markDirty(), this
        }
        cleanRaws(OO) {
          if (super.cleanRaws(OO), this.nodes)
            for (let yO of this.nodes) yO.cleanRaws(OO)
        }
        each(OO) {
          if (!this.proxyOf.nodes) return;
          let yO, EO, kO = this.getIterator();
          for (; this.indexes[kO] < this.proxyOf.nodes.length && (yO = this.indexes[kO], EO = OO(this.proxyOf.nodes[yO], yO), !1 !== EO);) this.indexes[kO] += 1;
          return delete this.indexes[kO], EO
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
            get: (OO, yO) => "proxyOf" === yO ? OO : OO[yO] ? "each" === yO || "string" === typeof yO && yO.startsWith("walk") ? function() {
              for (var EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
              return OO[yO](...kO.map((OO => "function" === typeof OO ? (yO, EO) => OO(yO.toProxy(), EO) : OO)))
            } : "every" === yO || "some" === yO ? EO => OO[yO]((function(OO) {
              for (var yO = arguments.length, kO = new Array(yO > 1 ? yO - 1 : 0), LO = 1; LO < yO; LO++) kO[LO - 1] = arguments[LO];
              return EO(OO.toProxy(), ...kO)
            })) : "root" === yO ? () => OO.root().toProxy() : "nodes" === yO ? OO.nodes.map((OO => OO.toProxy())) : "first" === yO || "last" === yO ? OO[yO].toProxy() : OO[yO] : OO[yO],
            set: (OO, yO, EO) => (OO[yO] === EO || (OO[yO] = EO, "name" !== yO && "params" !== yO && "selector" !== yO || OO.markDirty()), !0)
          }
        }
        index(OO) {
          return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
        }
        insertAfter(OO, yO) {
          let EO, kO = this.index(OO),
            LO = this.normalize(yO, this.proxyOf.nodes[kO]).reverse();
          kO = this.index(OO);
          for (let zO of LO) this.proxyOf.nodes.splice(kO + 1, 0, zO);
          for (let zO in this.indexes) EO = this.indexes[zO], kO < EO && (this.indexes[zO] = EO + LO.length);
          return this.markDirty(), this
        }
        insertBefore(OO, yO) {
          let EO, kO = this.index(OO),
            LO = 0 === kO && "prepend",
            zO = this.normalize(yO, this.proxyOf.nodes[kO], LO).reverse();
          kO = this.index(OO);
          for (let nO of zO) this.proxyOf.nodes.splice(kO, 0, nO);
          for (let nO in this.indexes) EO = this.indexes[nO], kO <= EO && (this.indexes[nO] = EO + zO.length);
          return this.markDirty(), this
        }
        normalize(kO, BO) {
          if ("string" === typeof kO) kO = HO(OO(kO).nodes);
          else if ("undefined" === typeof kO) kO = [];
          else if (Array.isArray(kO)) {
            kO = kO.slice(0);
            for (let OO of kO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if ("root" === kO.type && "document" !== this.type) {
            kO = kO.nodes.slice(0);
            for (let OO of kO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if (kO.type) kO = [kO];
          else if (kO.prop) {
            if ("undefined" === typeof kO.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kO.value && (kO.value = String(kO.value)), kO = [new nO(kO)]
          } else if (kO.selector) kO = [new yO(kO)];
          else if (kO.name) kO = [new EO(kO)];
          else {
            if (!kO.text) throw new Error("Unknown node type in node creation");
            kO = [new dO(kO)]
          }
          return kO.map((OO => (OO[zO] || hO.rebuild(OO), (OO = OO.proxyOf).parent && OO.parent.removeChild(OO), OO[LO] && QO(OO), "undefined" === typeof OO.raws.before && BO && "undefined" !== typeof BO.raws.before && (OO.raws.before = BO.raws.before.replace(/\S/g, "")), OO.parent = this.proxyOf, OO)))
        }
        prepend() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          yO = yO.reverse();
          for (let kO of yO) {
            let OO = this.normalize(kO, this.first, "prepend").reverse();
            for (let yO of OO) this.proxyOf.nodes.unshift(yO);
            for (let yO in this.indexes) this.indexes[yO] = this.indexes[yO] + OO.length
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
          let yO;
          OO = this.index(OO), this.proxyOf.nodes[OO].parent = void 0, this.proxyOf.nodes.splice(OO, 1);
          for (let EO in this.indexes) yO = this.indexes[EO], yO >= OO && (this.indexes[EO] = yO - 1);
          return this.markDirty(), this
        }
        replaceValues(OO, yO, EO) {
          return EO || (EO = yO, yO = {}), this.walkDecls((kO => {
            yO.props && !yO.props.includes(kO.prop) || yO.fast && !kO.value.includes(yO.fast) || (kO.value = kO.value.replace(OO, EO))
          })), this.markDirty(), this
        }
        some(OO) {
          return this.nodes.some(OO)
        }
        walk(OO) {
          return this.each(((yO, EO) => {
            let kO;
            try {
              kO = OO(yO, EO)
            } catch (LO) {
              throw yO.addToError(LO)
            }
            return !1 !== kO && yO.walk && (kO = yO.walk(OO)), kO
          }))
        }
        walkAtRules(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("atrule" === EO.type && OO.test(EO.name)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("atrule" === EO.type && EO.name === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("atrule" === OO.type) return yO(OO, EO)
          })))
        }
        walkComments(OO) {
          return this.walk(((yO, EO) => {
            if ("comment" === yO.type) return OO(yO, EO)
          }))
        }
        walkDecls(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("decl" === EO.type && OO.test(EO.prop)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("decl" === EO.type && EO.prop === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("decl" === OO.type) return yO(OO, EO)
          })))
        }
        walkRules(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("rule" === EO.type && OO.test(EO.selector)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("rule" === EO.type && EO.selector === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("rule" === OO.type) return yO(OO, EO)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hO.registerParse = yO => {
        OO = yO
      }, hO.registerRule = OO => {
        yO = OO
      }, hO.registerAtRule = OO => {
        EO = OO
      }, hO.registerRoot = OO => {
        kO = OO
      }, Iy = hO, hO.default = hO, hO.rebuild = OO => {
        "atrule" === OO.type ? Object.setPrototypeOf(OO, EO.prototype) : "rule" === OO.type ? Object.setPrototypeOf(OO, yO.prototype) : "decl" === OO.type ? Object.setPrototypeOf(OO, nO.prototype) : "comment" === OO.type ? Object.setPrototypeOf(OO, dO.prototype) : "root" === OO.type && Object.setPrototypeOf(OO, kO.prototype), OO[zO] = !0, OO.nodes && OO.nodes.forEach((OO => {
          hO.rebuild(OO)
        }))
      }, Iy
    }

    function lE() {
      if (ay) return Xy;
      ay = 1;
      let OO, yO, EO = iE();
      class kO extends EO {
        constructor(OO) {
          super({
            type: "document",
            ...OO
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new yO, this, EO).stringify()
        }
      }
      return kO.registerLazyResult = yO => {
        OO = yO
      }, kO.registerProcessor = OO => {
        yO = OO
      }, Xy = kO, kO.default = kO, Xy
    }

    function TE() {
      if (Py) return Cy;
      Py = 1;
      let OO = {};
      return Cy = function(yO) {
        OO[yO] || (OO[yO] = !0, "undefined" !== typeof console && console.warn && console.warn(yO))
      }
    }

    function uE() {
      if (Wy) return ry;
      Wy = 1;
      class OO {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = OO, yO.node && yO.node.source) {
            let OO = yO.node.rangeBy(yO);
            this.line = OO.start.line, this.column = OO.start.column, this.endLine = OO.end.line, this.endColumn = OO.end.column
          }
          for (let EO in yO) this[EO] = yO[EO]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ry = OO, OO.default = OO, ry
    }

    function qE() {
      if (ey) return Ay;
      ey = 1;
      let OO = uE();
      class yO {
        constructor(OO, yO, EO) {
          this.processor = OO, this.messages = [], this.root = yO, this.opts = EO, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(yO) {
          let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          EO.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (EO.plugin = this.lastPlugin.postcssPlugin);
          let kO = new OO(yO, EO);
          return this.messages.push(kO), kO
        }
        warnings() {
          return this.messages.filter((OO => "warning" === OO.type))
        }
        get content() {
          return this.css
        }
      }
      return Ay = yO, yO.default = yO, Ay
    }

    function xE() {
      if (yE) return OE;
      yE = 1;
      let OO = iE();
      class yO extends OO {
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
      return OE = yO, yO.default = yO, OO.registerAtRule(yO), OE
    }

    function NE() {
      if (kE) return EE;
      kE = 1;
      let OO, yO, EO = iE();
      class kO extends EO {
        constructor(OO) {
          super(OO), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(OO, yO, EO) {
          let kO = super.normalize(OO);
          if (yO)
            if ("prepend" === EO) this.nodes.length > 1 ? yO.raws.before = this.nodes[1].raws.before : delete yO.raws.before;
            else if (this.first !== yO)
            for (let LO of kO) LO.raws.before = yO.raws.before;
          return kO
        }
        removeChild(OO, yO) {
          let EO = this.index(OO);
          return !yO && 0 === EO && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[EO].raws.before), super.removeChild(OO)
        }
        toResult() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new yO, this, EO).stringify()
        }
      }
      return kO.registerLazyResult = yO => {
        OO = yO
      }, kO.registerProcessor = OO => {
        yO = OO
      }, EE = kO, kO.default = kO, EO.registerRoot(kO), EE
    }

    function IE() {
      if (zE) return LE;
      zE = 1;
      let OO = {
        comma: yO => OO.split(yO, [","], !0),
        space: yO => OO.split(yO, [" ", "\n", "\t"]),
        split(OO, yO, EO) {
          let kO = [],
            LO = "",
            zO = !1,
            nO = 0,
            dO = !1,
            BO = "",
            HO = !1;
          for (let QO of OO) HO ? HO = !1 : "\\" === QO ? HO = !0 : dO ? QO === BO && (dO = !1) : '"' === QO || "'" === QO ? (dO = !0, BO = QO) : "(" === QO ? nO += 1 : ")" === QO ? nO > 0 && (nO -= 1) : 0 === nO && yO.includes(QO) && (zO = !0), zO ? ("" !== LO && kO.push(LO.trim()), LO = "", zO = !1) : LO += QO;
          return (EO || "" !== LO) && kO.push(LO.trim()), kO
        }
      };
      return LE = OO, OO.default = OO, LE
    }

    function YE() {
      if (dE) return nE;
      dE = 1;
      let OO = iE(),
        yO = IE();
      class EO extends OO {
        constructor(OO) {
          super(OO), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return yO.comma(this.selector)
        }
        set selectors(OO) {
          let yO = this.selector ? this.selector.match(/,\s*/) : null,
            EO = yO ? yO[0] : "," + this.raw("between", "beforeOpen");
          this.selector = OO.join(EO)
        }
      }
      return nE = EO, EO.default = EO, OO.registerRule(EO), nE
    }

    function XE() {
      if (HE) return BE;
      HE = 1;
      let OO = JE(),
        yO = function() {
          if (My) return Sy;
          My = 1;
          const OO = "'".charCodeAt(0),
            yO = '"'.charCodeAt(0),
            EO = "\\".charCodeAt(0),
            kO = "/".charCodeAt(0),
            LO = "\n".charCodeAt(0),
            zO = " ".charCodeAt(0),
            nO = "\f".charCodeAt(0),
            dO = "\t".charCodeAt(0),
            BO = "\r".charCodeAt(0),
            HO = "[".charCodeAt(0),
            QO = "]".charCodeAt(0),
            hO = "(".charCodeAt(0),
            VO = ")".charCodeAt(0),
            tO = "{".charCodeAt(0),
            gO = "}".charCodeAt(0),
            wO = ";".charCodeAt(0),
            bO = "*".charCodeAt(0),
            DO = ":".charCodeAt(0),
            UO = "@".charCodeAt(0),
            RO = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            KO = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            cO = /.[\r\n"'(/\\]/,
            FO = /[\da-f]/i;
          return Sy = function(fO) {
            let GO, ZO, vO, JO, pO, mO, jO, sO, oO, iO, lO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              TO = fO.css.valueOf(),
              uO = lO.ignoreErrors,
              qO = TO.length,
              xO = 0,
              NO = [],
              IO = [];

            function YO(OO) {
              throw fO.error("Unclosed " + OO, xO)
            }
            return {
              back: function(OO) {
                IO.push(OO)
              },
              endOfFile: function() {
                return 0 === IO.length && xO >= qO
              },
              nextToken: function(fO) {
                if (IO.length) return IO.pop();
                if (xO >= qO) return;
                let lO = !!fO && fO.ignoreUnclosed;
                switch (GO = TO.charCodeAt(xO), GO) {
                  case LO:
                  case zO:
                  case dO:
                  case BO:
                  case nO:
                    ZO = xO;
                    do {
                      ZO += 1, GO = TO.charCodeAt(ZO)
                    } while (GO === zO || GO === LO || GO === dO || GO === BO || GO === nO);
                    iO = ["space", TO.slice(xO, ZO)], xO = ZO - 1;
                    break;
                  case HO:
                  case QO:
                  case tO:
                  case gO:
                  case DO:
                  case wO:
                  case VO: {
                    let OO = String.fromCharCode(GO);
                    iO = [OO, OO, xO];
                    break
                  }
                  case hO:
                    if (sO = NO.length ? NO.pop()[1] : "", oO = TO.charCodeAt(xO + 1), "url" === sO && oO !== OO && oO !== yO && oO !== zO && oO !== LO && oO !== dO && oO !== nO && oO !== BO) {
                      ZO = xO;
                      do {
                        if (mO = !1, ZO = TO.indexOf(")", ZO + 1), -1 === ZO) {
                          if (uO || lO) {
                            ZO = xO;
                            break
                          }
                          YO("bracket")
                        }
                        for (jO = ZO; TO.charCodeAt(jO - 1) === EO;) jO -= 1, mO = !mO
                      } while (mO);
                      iO = ["brackets", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO
                    } else ZO = TO.indexOf(")", xO + 1), JO = TO.slice(xO, ZO + 1), -1 === ZO || cO.test(JO) ? iO = ["(", "(", xO] : (iO = ["brackets", JO, xO, ZO], xO = ZO);
                    break;
                  case OO:
                  case yO:
                    vO = GO === OO ? "'" : '"', ZO = xO;
                    do {
                      if (mO = !1, ZO = TO.indexOf(vO, ZO + 1), -1 === ZO) {
                        if (uO || lO) {
                          ZO = xO + 1;
                          break
                        }
                        YO("string")
                      }
                      for (jO = ZO; TO.charCodeAt(jO - 1) === EO;) jO -= 1, mO = !mO
                    } while (mO);
                    iO = ["string", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  case UO:
                    RO.lastIndex = xO + 1, RO.test(TO), ZO = 0 === RO.lastIndex ? TO.length - 1 : RO.lastIndex - 2, iO = ["at-word", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  case EO:
                    for (ZO = xO, pO = !0; TO.charCodeAt(ZO + 1) === EO;) ZO += 1, pO = !pO;
                    if (GO = TO.charCodeAt(ZO + 1), pO && GO !== kO && GO !== zO && GO !== LO && GO !== dO && GO !== BO && GO !== nO && (ZO += 1, FO.test(TO.charAt(ZO)))) {
                      for (; FO.test(TO.charAt(ZO + 1));) ZO += 1;
                      TO.charCodeAt(ZO + 1) === zO && (ZO += 1)
                    }
                    iO = ["word", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  default:
                    GO === kO && TO.charCodeAt(xO + 1) === bO ? (ZO = TO.indexOf("*/", xO + 2) + 1, 0 === ZO && (uO || lO ? ZO = TO.length : YO("comment")), iO = ["comment", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO) : (KO.lastIndex = xO + 1, KO.test(TO), ZO = 0 === KO.lastIndex ? TO.length - 1 : KO.lastIndex - 2, iO = ["word", TO.slice(xO, ZO + 1), xO, ZO], NO.push(iO), xO = ZO)
                }
                return xO++, iO
              },
              position: function() {
                return xO
              }
            }
          }, Sy
        }(),
        EO = oE(),
        kO = xE(),
        LO = NE(),
        zO = YE();
      const nO = {
        empty: !0,
        space: !0
      };
      return BE = class {
        constructor(OO) {
          this.input = OO, this.root = new LO, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: OO,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(OO) {
          let yO, EO, LO, zO = new kO;
          zO.name = OO[1].slice(1), "" === zO.name && this.unnamedAtrule(zO, OO), this.init(zO, OO[2]);
          let nO = !1,
            dO = !1,
            BO = [],
            HO = [];
          for (; !this.tokenizer.endOfFile();) {
            if (yO = (OO = this.tokenizer.nextToken())[0], "(" === yO || "[" === yO ? HO.push("(" === yO ? ")" : "]") : "{" === yO && HO.length > 0 ? HO.push("}") : yO === HO[HO.length - 1] && HO.pop(), 0 === HO.length) {
              if (";" === yO) {
                zO.source.end = this.oR(OO[2]), zO.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === yO) {
                dO = !0;
                break
              }
              if ("}" === yO) {
                if (BO.length > 0) {
                  for (LO = BO.length - 1, EO = BO[LO]; EO && "space" === EO[0];) EO = BO[--LO];
                  EO && (zO.source.end = this.oR(EO[3] || EO[2]), zO.source.end.offset++)
                }
                this.end(OO);
                break
              }
              BO.push(OO)
            } else BO.push(OO);
            if (this.tokenizer.endOfFile()) {
              nO = !0;
              break
            }
          }
          zO.raws.between = this.spacesAndCommentsFromEnd(BO), BO.length ? (zO.raws.afterName = this.spacesAndCommentsFromStart(BO), this.raw(zO, "params", BO), nO && (OO = BO[BO.length - 1], zO.source.end = this.oR(OO[3] || OO[2]), zO.source.end.offset++, this.spaces = zO.raws.between, zO.raws.between = "")) : (zO.raws.afterName = "", zO.params = ""), dO && (zO.nodes = [], this.current = zO)
        }
        checkMissedSemicolon(OO) {
          let yO = this.colon(OO);
          if (!1 === yO) return;
          let EO, kO = 0;
          for (let LO = yO - 1; LO >= 0 && (EO = OO[LO], "space" === EO[0] || (kO += 1, 2 !== kO)); LO--);
          throw this.input.error("Missed semicolon", "word" === EO[0] ? EO[3] + 1 : EO[2])
        }
        colon(OO) {
          let yO, EO, kO, LO = 0;
          for (let [zO, nO] of OO.entries()) {
            if (yO = nO, EO = yO[0], "(" === EO && (LO += 1), ")" === EO && (LO -= 1), 0 === LO && ":" === EO) {
              if (kO) {
                if ("word" === kO[0] && "progid" === kO[1]) continue;
                return zO
              }
              this.doubleColon(yO)
            }
            kO = yO
          }
          return !1
        }
        comment(OO) {
          let yO = new EO;
          this.init(yO, OO[2]), yO.source.end = this.oR(OO[3] || OO[2]), yO.source.end.offset++;
          let kO = OO[1].slice(2, -2);
          if (/^\s*$/.test(kO)) yO.text = "", yO.raws.left = kO, yO.raws.right = "";
          else {
            let OO = kO.match(/^(\s*)([^]*\S)(\s*)$/);
            yO.text = OO[2], yO.raws.left = OO[1], yO.raws.right = OO[3]
          }
        }
        createTokenizer() {
          this.tokenizer = yO(this.input)
        }
        decl(yO, EO) {
          let kO = new OO;
          this.init(kO, yO[0][2]);
          let LO, zO = yO[yO.length - 1];
          for (";" === zO[0] && (this.semicolon = !0, yO.pop()), kO.source.end = this.oR(zO[3] || zO[2] || function(OO) {
              for (let yO = OO.length - 1; yO >= 0; yO--) {
                let EO = OO[yO],
                  kO = EO[3] || EO[2];
                if (kO) return kO
              }
            }(yO)), kO.source.end.offset++;
            "word" !== yO[0][0];) 1 === yO.length && this.unknownWord(yO), kO.raws.before += yO.shift()[1];
          for (kO.source.start = this.oR(yO[0][2]), kO.prop = ""; yO.length;) {
            let OO = yO[0][0];
            if (":" === OO || "space" === OO || "comment" === OO) break;
            kO.prop += yO.shift()[1]
          }
          for (kO.raws.between = ""; yO.length;) {
            if (LO = yO.shift(), ":" === LO[0]) {
              kO.raws.between += LO[1];
              break
            }
            "word" === LO[0] && /\w/.test(LO[1]) && this.unknownWord([LO]), kO.raws.between += LO[1]
          }
          "_" !== kO.prop[0] && "*" !== kO.prop[0] || (kO.raws.before += kO.prop[0], kO.prop = kO.prop.slice(1));
          let nO, dO = [];
          for (; yO.length && (nO = yO[0][0], "space" === nO || "comment" === nO);) dO.push(yO.shift());
          this.precheckMissedSemicolon(yO);
          for (let OO = yO.length - 1; OO >= 0; OO--) {
            if (LO = yO[OO], "!important" === LO[1].toLowerCase()) {
              kO.important = !0;
              let EO = this.stringFrom(yO, OO);
              EO = this.spacesFromEnd(yO) + EO, " !important" !== EO && (kO.raws.important = EO);
              break
            }
            if ("important" === LO[1].toLowerCase()) {
              let EO = yO.slice(0),
                LO = "";
              for (let yO = OO; yO > 0; yO--) {
                let OO = EO[yO][0];
                if (0 === LO.trim().indexOf("!") && "space" !== OO) break;
                LO = EO.pop()[1] + LO
              }
              0 === LO.trim().indexOf("!") && (kO.important = !0, kO.raws.important = LO, yO = EO)
            }
            if ("space" !== LO[0] && "comment" !== LO[0]) break
          }
          yO.some((OO => "space" !== OO[0] && "comment" !== OO[0])) && (kO.raws.between += dO.map((OO => OO[1])).join(""), dO = []), this.raw(kO, "value", dO.concat(yO), EO), kO.value.includes(":") && !EO && this.checkMissedSemicolon(yO)
        }
        doubleColon(OO) {
          throw this.input.error("Double colon", {
            offset: OO[2]
          }, {
            offset: OO[2] + OO[1].length
          })
        }
        emptyRule(OO) {
          let yO = new zO;
          this.init(yO, OO[2]), yO.selector = "", yO.raws.between = "", this.current = yO
        }
        end(OO) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oR(OO[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(OO)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oR(this.tokenizer.position())
        }
        freeSemicolon(OO) {
          if (this.spaces += OO[1], this.current.nodes) {
            let OO = this.current.nodes[this.current.nodes.length - 1];
            OO && "rule" === OO.type && !OO.raws.ownSemicolon && (OO.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oR(OO) {
          let yO = this.input.fromOffset(OO);
          return {
            column: yO.col,
            line: yO.line,
            offset: OO
          }
        }
        init(OO, yO) {
          this.current.push(OO), OO.source = {
            input: this.input,
            start: this.oR(yO)
          }, OO.raws.before = this.spaces, this.spaces = "", "comment" !== OO.type && (this.semicolon = !1)
        }
        other(OO) {
          let yO = !1,
            EO = null,
            kO = !1,
            LO = null,
            zO = [],
            nO = OO[1].startsWith("--"),
            dO = [],
            BO = OO;
          for (; BO;) {
            if (EO = BO[0], dO.push(BO), "(" === EO || "[" === EO) LO || (LO = BO), zO.push("(" === EO ? ")" : "]");
            else if (nO && kO && "{" === EO) LO || (LO = BO), zO.push("}");
            else if (0 === zO.length) {
              if (";" === EO) {
                if (kO) return void this.decl(dO, nO);
                break
              }
              if ("{" === EO) return void this.rule(dO);
              if ("}" === EO) {
                this.tokenizer.back(dO.pop()), yO = !0;
                break
              }
              ":" === EO && (kO = !0)
            } else EO === zO[zO.length - 1] && (zO.pop(), 0 === zO.length && (LO = null));
            BO = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (yO = !0), zO.length > 0 && this.unclosedBracket(LO), yO && kO) {
            if (!nO)
              for (; dO.length && (BO = dO[dO.length - 1][0], "space" === BO || "comment" === BO);) this.tokenizer.back(dO.pop());
            this.decl(dO, nO)
          } else this.unknownWord(dO)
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
        raw(OO, yO, EO, kO) {
          let LO, zO, dO, BO, HO = EO.length,
            QO = "",
            hO = !0;
          for (let VO = 0; VO < HO; VO += 1) LO = EO[VO], zO = LO[0], "space" !== zO || VO !== HO - 1 || kO ? "comment" === zO ? (BO = EO[VO - 1] ? EO[VO - 1][0] : "empty", dO = EO[VO + 1] ? EO[VO + 1][0] : "empty", nO[BO] || nO[dO] || "," === QO.slice(-1) ? hO = !1 : QO += LO[1]) : QO += LO[1] : hO = !1;
          if (!hO) {
            let kO = EO.reduce(((OO, yO) => OO + yO[1]), "");
            OO.raws[yO] = {
              raw: kO,
              value: QO
            }
          }
          OO[yO] = QO
        }
        rule(OO) {
          OO.pop();
          let yO = new zO;
          this.init(yO, OO[0][2]), yO.raws.between = this.spacesAndCommentsFromEnd(OO), this.raw(yO, "selector", OO), this.current = yO
        }
        spacesAndCommentsFromEnd(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[OO.length - 1][0], "space" === yO || "comment" === yO);) EO = OO.pop()[1] + EO;
          return EO
        }
        spacesAndCommentsFromStart(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[0][0], "space" === yO || "comment" === yO);) EO += OO.shift()[1];
          return EO
        }
        spacesFromEnd(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[OO.length - 1][0], "space" === yO);) EO = OO.pop()[1] + EO;
          return EO
        }
        stringFrom(OO, yO) {
          let EO = "";
          for (let kO = yO; kO < OO.length; kO++) EO += OO[kO][1];
          return OO.splice(yO, OO.length - yO), EO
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
        unnamedAtrule(OO, yO) {
          throw this.input.error("At-rule without name", {
            offset: yO[2]
          }, {
            offset: yO[2] + yO[1].length
          })
        }
      }
    }

    function aE() {
      if (hE) return QE;
      hE = 1;
      let OO = iE(),
        yO = XE(),
        EO = jE();

      function kO(OO, kO) {
        let LO = new EO(OO, kO),
          zO = new yO(LO);
        try {
          zO.parse()
        } catch (nO) {
          throw nO
        }
        return zO.root
      }
      return QE = kO, kO.default = kO, OO.registerParse(kO), QE
    }

    function CE() {
      if (tE) return VE;
      tE = 1;
      let {
        isClean: OO,
        my: yO
      } = fE(), EO = sE(), kO = ZE(), LO = iE(), zO = lE(), nO = (TE(), qE()), dO = aE(), BO = NE();
      const HO = {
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
        hO = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function VO(OO) {
        return "object" === typeof OO && "function" === typeof OO.then
      }

      function tO(OO) {
        let yO = !1,
          EO = HO[OO.type];
        return "decl" === OO.type ? yO = OO.prop.toLowerCase() : "atrule" === OO.type && (yO = OO.name.toLowerCase()), yO && OO.append ? [EO, EO + "-" + yO, 0, EO + "Exit", EO + "Exit-" + yO] : yO ? [EO, EO + "-" + yO, EO + "Exit", EO + "Exit-" + yO] : OO.append ? [EO, 0, EO + "Exit"] : [EO, EO + "Exit"]
      }

      function gO(OO) {
        let yO;
        return yO = "document" === OO.type ? ["Document", 0, "DocumentExit"] : "root" === OO.type ? ["Root", 0, "RootExit"] : tO(OO), {
          eventIndex: 0,
          events: yO,
          iterator: 0,
          node: OO,
          visitorIndex: 0,
          visitors: []
        }
      }

      function wO(yO) {
        return yO[OO] = !1, yO.nodes && yO.nodes.forEach((OO => wO(OO))), yO
      }
      let bO = {};
      class DO {
        constructor(OO, EO, kO) {
          let zO;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof EO || null === EO || "root" !== EO.type && "document" !== EO.type)
            if (EO instanceof DO || EO instanceof nO) zO = wO(EO.root), EO.map && ("undefined" === typeof kO.map && (kO.map = {}), kO.map.inline || (kO.map.inline = !1), kO.map.prev = EO.map);
            else {
              let OO = dO;
              kO.syntax && (OO = kO.syntax.parse), kO.parser && (OO = kO.parser), OO.parse && (OO = OO.parse);
              try {
                zO = OO(EO, kO)
              } catch (BO) {
                this.processed = !0, this.error = BO
              }
              zO && !zO[yO] && LO.rebuild(zO)
            }
          else zO = wO(EO);
          this.result = new nO(OO, zO, kO), this.helpers = {
            ...bO,
            postcss: bO,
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
        handleError(OO, yO) {
          let EO = this.result.lastPlugin;
          try {
            yO && yO.addToError(OO), this.error = OO, "CssSyntaxError" !== OO.name || OO.plugin ? EO.postcssVersion : (OO.plugin = EO.postcssPlugin, OO.setMessage())
          } catch (kO) {
            console && console.error && console.error(kO)
          }
          return OO
        }
        prepareVisitors() {
          this.listeners = {};
          let OO = (OO, yO, EO) => {
            this.listeners[yO] || (this.listeners[yO] = []), this.listeners[yO].push([OO, EO])
          };
          for (let yO of this.plugins)
            if ("object" === typeof yO)
              for (let EO in yO) {
                if (!QO[EO] && /^[A-Z]/.test(EO)) throw new Error(`Unknown event ${EO} in ${yO.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hO[EO])
                  if ("object" === typeof yO[EO])
                    for (let kO in yO[EO]) OO(yO, "*" === kO ? EO : EO + "-" + kO.toLowerCase(), yO[EO][kO]);
                  else "function" === typeof yO[EO] && OO(yO, EO, yO[EO])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let OO = 0; OO < this.plugins.length; OO++) {
            let EO = this.plugins[OO],
              kO = this.runOnRoot(EO);
            if (VO(kO)) try {
              await kO
            } catch (yO) {
              throw this.handleError(yO)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let yO = this.result.root;
            for (; !yO[OO];) {
              yO[OO] = !0;
              let kO = [gO(yO)];
              for (; kO.length > 0;) {
                let OO = this.visitTick(kO);
                if (VO(OO)) try {
                  await OO
                } catch (EO) {
                  let OO = kO[kO.length - 1].node;
                  throw this.handleError(EO, OO)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [OO, kO] of this.listeners.OnceExit) {
                this.result.lastPlugin = OO;
                try {
                  if ("document" === yO.type) {
                    let OO = yO.nodes.map((OO => kO(OO, this.helpers)));
                    await Promise.all(OO)
                  } else await kO(yO, this.helpers)
                } catch (EO) {
                  throw this.handleError(EO)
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
                let yO = this.result.root.nodes.map((yO => OO.Once(yO, this.helpers)));
                return VO(yO[0]) ? Promise.all(yO) : yO
              }
              return OO.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof OO) return OO(this.result.root, this.result)
          } catch (yO) {
            throw this.handleError(yO)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let OO = this.result.opts,
            yO = kO;
          OO.syntax && (yO = OO.syntax.stringify), OO.stringifier && (yO = OO.stringifier), yO.stringify && (yO = yO.stringify);
          let LO = new EO(yO, this.result.root, this.result.opts).generate();
          return this.result.css = LO[0], this.result.map = LO[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let OO of this.plugins) {
            if (VO(this.runOnRoot(OO))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let yO = this.result.root;
            for (; !yO[OO];) yO[OO] = !0, this.walkSync(yO);
            if (this.listeners.OnceExit)
              if ("document" === yO.type)
                for (let OO of yO.nodes) this.visitSync(this.listeners.OnceExit, OO);
              else this.visitSync(this.listeners.OnceExit, yO)
          }
          return this.result
        }
        then(OO, yO) {
          return this.async().then(OO, yO)
        }
        toString() {
          return this.css
        }
        visitSync(OO, yO) {
          for (let [kO, LO] of OO) {
            let OO;
            this.result.lastPlugin = kO;
            try {
              OO = LO(yO, this.helpers)
            } catch (EO) {
              throw this.handleError(EO, yO.proxyOf)
            }
            if ("root" !== yO.type && "document" !== yO.type && !yO.parent) return !0;
            if (VO(OO)) throw this.getAsyncError()
          }
        }
        visitTick(yO) {
          let EO = yO[yO.length - 1],
            {
              node: kO,
              visitors: LO
            } = EO;
          if ("root" !== kO.type && "document" !== kO.type && !kO.parent) return void yO.pop();
          if (LO.length > 0 && EO.visitorIndex < LO.length) {
            let [OO, yO] = LO[EO.visitorIndex];
            EO.visitorIndex += 1, EO.visitorIndex === LO.length && (EO.visitors = [], EO.visitorIndex = 0), this.result.lastPlugin = OO;
            try {
              return yO(kO.toProxy(), this.helpers)
            } catch (nO) {
              throw this.handleError(nO, kO)
            }
          }
          if (0 !== EO.iterator) {
            let LO, zO = EO.iterator;
            for (; LO = kO.nodes[kO.indexes[zO]];)
              if (kO.indexes[zO] += 1, !LO[OO]) return LO[OO] = !0, void yO.push(gO(LO));
            EO.iterator = 0, delete kO.indexes[zO]
          }
          let zO = EO.events;
          for (; EO.eventIndex < zO.length;) {
            let yO = zO[EO.eventIndex];
            if (EO.eventIndex += 1, 0 === yO) return void(kO.nodes && kO.nodes.length && (kO[OO] = !0, EO.iterator = kO.getIterator()));
            if (this.listeners[yO]) return void(EO.visitors = this.listeners[yO])
          }
          yO.pop()
        }
        walkSync(yO) {
          yO[OO] = !0;
          let EO = tO(yO);
          for (let kO of EO)
            if (0 === kO) yO.nodes && yO.each((yO => {
              yO[OO] || this.walkSync(yO)
            }));
            else {
              let OO = this.listeners[kO];
              if (OO && this.visitSync(OO, yO.toProxy())) return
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
      return DO.registerPostcss = OO => {
        bO = OO
      }, VE = DO, DO.default = DO, BO.registerLazyResult(DO), zO.registerLazyResult(DO), VE
    }

    function PE() {
      if (DE) return bE;
      DE = 1;
      let OO = function() {
          if (wE) return gE;
          wE = 1;
          let OO = sE(),
            yO = ZE(),
            EO = (TE(), aE());
          const kO = qE();
          class LO {
            constructor(EO, LO, zO) {
              let nO;
              LO = LO.toString(), this.stringified = !1, this._processor = EO, this._css = LO, this._opts = zO, this._map = void 0;
              let dO = yO;
              this.result = new kO(this._processor, nO, this._opts), this.result.css = LO;
              let BO = this;
              Object.defineProperty(this.result, "root", {
                get: () => BO.root
              });
              let HO = new OO(dO, nO, this._opts, LO);
              if (HO.isMap()) {
                let [OO, yO] = HO.generate();
                OO && (this.result.css = OO), yO && (this.result.map = yO)
              } else HO.clearAnnotation(), this.result.css = HO.css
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
            then(OO, yO) {
              return this.async().then(OO, yO)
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
              let OO, yO = EO;
              try {
                OO = yO(this._css, this._opts)
              } catch (kO) {
                this.error = kO
              }
              if (this.error) throw this.error;
              return this._root = OO, OO
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return gE = LO, LO.default = LO, gE
        }(),
        yO = CE(),
        EO = lE(),
        kO = NE();
      class LO {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(OO)
        }
        normalize(OO) {
          let yO = [];
          for (let EO of OO)
            if (!0 === EO.postcss ? EO = EO() : EO.postcss && (EO = EO.postcss), "object" === typeof EO && Array.isArray(EO.plugins)) yO = yO.concat(EO.plugins);
            else if ("object" === typeof EO && EO.postcssPlugin) yO.push(EO);
          else if ("function" === typeof EO) yO.push(EO);
          else {
            if ("object" !== typeof EO || !EO.parse && !EO.stringify) throw new Error(EO + " is not a PostCSS plugin")
          }
          return yO
        }
        process(EO) {
          let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kO.parser || kO.stringifier || kO.syntax ? new yO(this, EO, kO) : new OO(this, EO, kO)
        }
        use(OO) {
          return this.plugins = this.plugins.concat(this.normalize([OO])), this
        }
      }
      return bE = LO, LO.default = LO, kO.registerProcessor(LO), EO.registerProcessor(LO), bE
    }
    const rE = Vy(function() {
      if (cE) return KE;
      cE = 1;
      let OO = Ky(),
        yO = JE(),
        EO = CE(),
        kO = iE(),
        LO = PE(),
        zO = ZE(),
        nO = function() {
          if (RE) return UE;
          RE = 1;
          let OO = JE(),
            yO = mE(),
            EO = oE(),
            kO = xE(),
            LO = jE(),
            zO = NE(),
            nO = YE();

          function dO(BO, HO) {
            if (Array.isArray(BO)) return BO.map((OO => dO(OO)));
            let {
              inputs: QO,
              ...hO
            } = BO;
            if (QO) {
              HO = [];
              for (let OO of QO) {
                let EO = {
                  ...OO,
                  __proto__: LO.prototype
                };
                EO.map && (EO.map = {
                  ...EO.map,
                  __proto__: yO.prototype
                }), HO.push(EO)
              }
            }
            if (hO.nodes && (hO.nodes = BO.nodes.map((OO => dO(OO, HO)))), hO.source) {
              let {
                inputId: OO,
                ...yO
              } = hO.source;
              hO.source = yO, null != OO && (hO.source.input = HO[OO])
            }
            if ("root" === hO.type) return new zO(hO);
            if ("decl" === hO.type) return new OO(hO);
            if ("rule" === hO.type) return new nO(hO);
            if ("comment" === hO.type) return new EO(hO);
            if ("atrule" === hO.type) return new kO(hO);
            throw new Error("Unknown node type: " + BO.type)
          }
          return UE = dO, dO.default = dO, UE
        }(),
        dO = lE(),
        BO = uE(),
        HO = oE(),
        QO = xE(),
        hO = qE(),
        VO = jE(),
        tO = aE(),
        gO = IE(),
        wO = YE(),
        bO = NE(),
        DO = vE();

      function UO() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return 1 === yO.length && Array.isArray(yO[0]) && (yO = yO[0]), new LO(yO)
      }
      return UO.plugin = function(OO, yO) {
        let EO, kO = !1;

        function zO() {
          console && console.warn && !kO && (kO = !0, console.warn(OO + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let EO = yO(...arguments);
          return EO.postcssPlugin = OO, EO.postcssVersion = (new LO).version, EO
        }
        return Object.defineProperty(zO, "postcss", {
          get: () => (EO || (EO = zO()), EO)
        }), zO.process = function(OO, yO, EO) {
          return UO([zO(EO)]).process(OO, yO)
        }, zO
      }, UO.stringify = zO, UO.parse = tO, UO.fromJSON = nO, UO.list = gO, UO.comment = OO => new HO(OO), UO.atRule = OO => new QO(OO), UO.decl = OO => new yO(OO), UO.rule = OO => new wO(OO), UO.root = OO => new bO(OO), UO.document = OO => new dO(OO), UO.CssSyntaxError = OO, UO.Declaration = yO, UO.dLO = kO, UO.Processor = LO, UO.Document = dO, UO.Comment = HO, UO.Warning = BO, UO.AtRule = QO, UO.Result = hO, UO.Input = VO, UO.Rule = wO, UO.Root = bO, UO.Node = DO, EO.registerPostcss(UO), KE = UO, UO.default = UO, KE
    }());
    rE.stringify, rE.fromJSON, rE.plugin, rE.parse, rE.list, rE.document, rE.comment, rE.atRule, rE.rule, rE.decl, rE.root, rE.CssSyntaxError, rE.Declaration, rE.dLO, rE.Processor, rE.Document, rE.Comment, rE.Warning, rE.AtRule, rE.Result, rE.Input, rE.Rule, rE.Root, rE.Node;
    const WE = {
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

    function AE(OO, yO) {
      const EO = null == yO ? void 0 : yO.stylesWithHoverClass.get(OO);
      if (EO) return EO;
      let kO = OO;
      try {
        kO = rE([Qy, hy]).process(OO).css
      } catch (LO) {
        console.warn("Failed to adapt css for replay", LO)
      }
      return null == yO || yO.stylesWithHoverClass.set(OO, kO), kO
    }

    function eE() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const SE = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      ME = new WeakSet;

    function Ok(OO) {
      if (OO.UNSAFE_allowUnprotectedRebuild) return;
      const yO = OO.doc.defaultView;
      if (yO && (!ME.has(OO.doc) || ! function(OO) {
          if (!OO || "IFRAME" !== OO.tagName) return !1;
          if (!("sandbox" in OO)) return !1;
          const yO = Array.from(OO.sandbox);
          return 1 === yO.length && "allow-same-origin" === yO[0]
        }(yO.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function yk(OO, yO, EO, kO) {
      const {
        doc: LO,
        hackCss: zO,
        cache: nO
      } = kO;
      OO.childNodes.length ? function(OO, yO, EO, kO) {
        const LO = [];
        for (const QO of OO.childNodes) QO.type === BO.Text && LO.push(QO);
        const zO = yO.split("/* rr_split */");
        for (; zO.length > 1 && zO.length > LO.length;) zO.splice(-2, 2, zO.slice(-2).join(""));
        let nO = "";
        EO && (nO = AE(zO.join(""), kO));
        let dO = 0,
          HO = -1;
        for (let BO = 0; BO < LO.length && BO !== zO.length; BO++) {
          const OO = LO[BO];
          let yO = zO[BO];
          const kO = BO < zO.length - 1 ? zO[BO + 1] : null;
          if (EO && kO) {
            let OO = dO,
              EO = kO.length;
            EO = Math.min(EO, 30);
            let LO = !1;
            for (; EO > 2; EO--) {
              const yO = kO.substring(0, EO),
                zO = nO.substring(dO).indexOf(yO);
              if (LO = -1 !== zO, LO) {
                OO += zO;
                break
              }
            }
            LO || (OO += yO.length), yO = nO.substring(dO, OO), dO = OO
          } else EO && (yO = nO.substring(dO)); - 1 !== HO && (yO = yO.substring(HO)), kO && (-1 !== HO || yO.endsWith("0p") && kO.startsWith("x")) && (HO = kO.indexOf("}"), -1 !== HO && (HO += 1, yO += kO.substring(0, HO))), OO.textContent = yO
        }
      }(OO, EO, zO, nO) : (zO && (EO = AE(EO, nO)), yO.appendChild(LO.createTextNode(EO)))
    }

    function Ek(OO, yO) {
      var EO;
      const {
        doc: kO,
        hackCss: LO,
        cache: zO
      } = yO;
      switch (OO.type) {
        case BO.Document:
          return kO.implementation.createDocument(null, "", null);
        case BO.DocumentType:
          return kO.implementation.createDocumentType(OO.name || "html", OO.publicId, OO.systemId);
        case BO.Element: {
          const LO = function(OO) {
            let yO = WE[OO.tagName] ? WE[OO.tagName] : OO.tagName;
            return "link" === yO && OO.attributes._cssText && (yO = "style"), yO
          }(OO);
          let zO;
          OO.isSVG ? zO = kO.createElementNS("http://www.w3.org/2000/svg", LO) : (OO.isCustom && (null == (EO = kO.defaultView) ? void 0 : EO.customElements) && !kO.defaultView.customElements.get(OO.tagName) && kO.defaultView.customElements.define(OO.tagName, class extends kO.defaultView.HTMLElement {}), zO = kO.createElement(LO));
          const dO = {};
          for (const EO in OO.attributes) {
            if (!Object.prototype.hasOwnProperty.call(OO.attributes, EO)) continue;
            let BO = OO.attributes[EO];
            if (("option" !== LO || "selected" !== EO || !1 !== BO) && null !== BO)
              if (!0 === BO && (BO = ""), EO.startsWith("rr_")) dO[EO] = BO;
              else {
                if ("string" !== typeof BO);
                else {
                  if ("style" === LO && "_cssText" === EO) {
                    yk(OO, zO, BO, yO);
                    continue
                  }
                  if ("textarea" === LO && "value" === EO) {
                    zO.appendChild(kO.createTextNode(BO)), OO.childNodes = [];
                    continue
                  }
                }
                try {
                  if (OO.isSVG && "xlink:href" === EO) zO.setAttributeNS("http://www.w3.org/1999/xlink", EO, BO.toString());
                  else if ("onload" === EO || "onclick" === EO || "onmouse" === EO.substring(0, 7)) zO.setAttribute("_" + EO, BO.toString());
                  else {
                    if ("meta" === LO && "Content-Security-Policy" === OO.attributes["http-equiv"] && "content" === EO) {
                      zO.setAttribute("csp-content", BO.toString());
                      continue
                    }
                    "link" === LO && ("preload" === OO.attributes.rel && "script" === OO.attributes.as || "modulepreload" === OO.attributes.rel) || "link" === LO && "prefetch" === OO.attributes.rel && "string" === typeof OO.attributes.href && "js" === sO(OO.attributes.href) || ("img" === LO && OO.attributes.srcset && OO.attributes.rr_dataURL ? zO.setAttribute("rrweb-original-srcset", OO.attributes.srcset) : zO.setAttribute(EO, BO.toString()))
                  }
                } catch (nO) {}
              }
          }
          for (const yO in dO) {
            const EO = dO[yO];
            if ("canvas" === LO && "rr_dataURL" === yO) {
              const OO = kO.createElement("img");
              OO.onload = () => {
                const yO = zO.getContext("2d");
                yO && yO.drawImage(OO, 0, 0, OO.width, OO.height)
              }, OO.src = EO.toString(), zO.RRNodeType && (zO.rr_dataURL = EO.toString())
            } else if ("img" === LO && "rr_dataURL" === yO) {
              const yO = zO;
              yO.currentSrc.startsWith("data:") || (yO.setAttribute("rrweb-original-src", OO.attributes.src), yO.src = EO.toString())
            }
            if ("rr_width" === yO) zO.style.setProperty("width", EO.toString());
            else if ("rr_height" === yO) zO.style.setProperty("height", EO.toString());
            else if ("rr_mediaCurrentTime" === yO && "number" === typeof EO) zO.currentTime = EO;
            else if ("rr_mediaState" === yO) switch (EO) {
              case "played":
                zO.play().catch((OO => console.warn("media playback error", OO)));
                break;
              case "paused":
                zO.pause()
            } else "rr_mediaPlaybackRate" === yO && "number" === typeof EO ? zO.playbackRate = EO : "rr_mediaMuted" === yO && "boolean" === typeof EO ? zO.muted = EO : "rr_mediaLoop" === yO && "boolean" === typeof EO ? zO.loop = EO : "rr_mediaVolume" === yO && "number" === typeof EO ? zO.volume = EO : "rr_open_mode" === yO && zO.setAttribute("rr_open_mode", EO)
          }
          if (OO.isShadowHost)
            if (zO.shadowRoot)
              for (; zO.shadowRoot.firstChild;) zO.shadowRoot.removeChild(zO.shadowRoot.firstChild);
            else zO.attachShadow({
              mode: "open"
            });
          return "input" !== LO && "textarea" !== LO || zO.setAttribute("autocomplete", "off"), zO
        }
        case BO.Text:
          return OO.isStyle && LO ? kO.createTextNode(AE(OO.textContent, zO)) : kO.createTextNode(OO.textContent);
        case BO.CDATA:
          return kO.createCDATASection(OO.textContent);
        case BO.Comment:
          return kO.createComment(OO.textContent);
        default:
          return null
      }
    }

    function kk(OO, yO) {
      const {
        doc: EO,
        mirror: kO,
        skipChild: LO = !1,
        hackCss: zO = !0,
        afterAppend: nO,
        cache: dO
      } = yO;
      if (kO.has(OO.id)) {
        const yO = kO.mN(OO.id),
          EO = kO.getMeta(yO);
        if (QO = OO, (HO = EO) && QO && HO.type === QO.type && (HO.type === BO.Document ? HO.compatMode === QO.compatMode : HO.type === BO.DocumentType ? HO.name === QO.name && HO.publicId === QO.publicId && HO.systemId === QO.systemId : HO.type === BO.Comment || HO.type === BO.Text || HO.type === BO.CDATA ? HO.textContent === QO.textContent : HO.type === BO.Element && HO.tagName === QO.tagName && JSON.stringify(HO.attributes) === JSON.stringify(QO.attributes) && HO.isSVG === QO.isSVG && HO.needBlock === QO.needBlock)) return kO.mN(OO.id)
      }
      var HO, QO;
      let hO = Ek(OO, {
        doc: EO,
        hackCss: zO,
        cache: dO
      });
      if (!hO) return null;
      if (OO.rootId && kO.mN(OO.rootId) !== EO && kO.replace(OO.rootId, EO), OO.type === BO.Document && (EO.close(), EO.open(), "BackCompat" === OO.compatMode && OO.childNodes && OO.childNodes[0].type !== BO.DocumentType && (OO.childNodes[0].type === BO.Element && "xmlns" in OO.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === OO.childNodes[0].attributes.xmlns ? EO.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : EO.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), hO = EO), kO.add(hO, OO), (OO.type === BO.Document || OO.type === BO.Element) && !LO)
        for (const VO of OO.childNodes) {
          const yO = kk(VO, {
            doc: EO,
            mirror: kO,
            skipChild: !1,
            hackCss: zO,
            afterAppend: nO,
            cache: dO
          });
          if (yO) {
            if (VO.isShadow && KO(hO) && hO.shadowRoot) hO.shadowRoot.appendChild(yO);
            else if (OO.type === BO.Document && VO.type == BO.Element) {
              const OO = yO;
              let EO = null;
              OO.childNodes.forEach((OO => {
                "BODY" === OO.nodeName && (EO = OO)
              })), EO ? (OO.removeChild(EO), hO.appendChild(yO), OO.appendChild(EO)) : hO.appendChild(yO)
            } else hO.appendChild(yO);
            nO && nO(yO, VO.id)
          } else console.warn("Failed to rebuild", VO)
        }
      return hO
    }

    function Lk(OO, yO) {
      Ok(yO);
      const {
        doc: EO,
        onVisit: kO,
        hackCss: LO = !0,
        afterAppend: zO,
        cache: nO,
        mirror: dO = new ZO
      } = yO, HO = kk(OO, {
        doc: EO,
        mirror: dO,
        skipChild: !1,
        hackCss: LO,
        afterAppend: zO,
        cache: nO
      });
      return function(OO, yO) {
        for (const kO of OO.getIds()) OO.has(kO) && (EO = OO.mN(kO), yO(EO));
        var EO
      }(dO, (OO => {
        kO && kO(OO),
          function(OO, yO) {
            const EO = yO.getMeta(OO);
            if ((null == EO ? void 0 : EO.type) !== BO.Element) return;
            const kO = OO;
            for (const LO in EO.attributes) {
              if (!Object.prototype.hasOwnProperty.call(EO.attributes, LO) || !LO.startsWith("rr_")) continue;
              const OO = EO.attributes[LO];
              "rr_scrollLeft" === LO && (kO.scrollLeft = OO), "rr_scrollTop" === LO && (kO.scrollTop = OO)
            }
          }(OO, dO)
      })), HO
    }
    var zk = Object.defineProperty,
      nk = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? zk(OO, yO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: EO
      }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO),
      dk = Object.defineProperty,
      Bk = (OO, yO, EO) => ((OO, yO, EO) => yO in OO ? dk(OO, yO, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: EO
      }) : OO[yO] = EO)(OO, "symbol" !== typeof yO ? yO + "" : yO, EO);
    Date.now().toString();
    let Hk = class {
      constructor() {
        Bk(this, "idNodeMap", new Map), Bk(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var yO;
        if (!OO) return -1;
        return (null == (yO = this.getMeta(OO)) ? void 0 : yO.id) ?? -1
      }
      mN(OO) {
        return this.idNodeMap.get(OO) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(OO) {
        return this.nodeMetaMap.get(OO) || null
      }
      removeNodeFromMap(OO) {
        const yO = this.getId(OO);
        this.idNodeMap.delete(yO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, yO) {
        const EO = yO.id;
        this.idNodeMap.set(EO, OO), this.nodeMetaMap.set(OO, yO)
      }
      replace(OO, yO) {
        const EO = this.mN(OO);
        if (EO) {
          const OO = this.nodeMetaMap.get(EO);
          OO && this.nodeMetaMap.set(yO, OO)
        }
        this.idNodeMap.set(OO, yO)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Qk(OO) {
      return OO && OO.__esModule && Object.prototype.hasOwnProperty.call(OO, "default") ? OO.default : OO
    }

    function hk(OO) {
      if (OO.__esModule) return OO;
      var yO = OO.default;
      if ("function" == typeof yO) {
        var EO = function OO() {
          return this instanceof OO ? Reflect.construct(yO, arguments, this.constructor) : yO.apply(this, arguments)
        };
        EO.prototype = yO.prototype
      } else EO = {};
      return Object.defineProperty(EO, "__esModule", {
        value: !0
      }), Object.keys(OO).forEach((function(yO) {
        var kO = Object.getOwnPropertyDescriptor(OO, yO);
        Object.defineProperty(EO, yO, kO.get ? kO : {
          enumerable: !0,
          get: function() {
            return OO[yO]
          }
        })
      })), EO
    }
    var Vk, tk = {
      exports: {}
    };

    function gk() {
      if (Vk) return tk.exports;
      Vk = 1;
      var OO = String,
        yO = function() {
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
      return tk.exports = yO(), tk.exports.createColors = yO, tk.exports
    }
    const wk = hk(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var bk, Dk;

    function Uk() {
      if (Dk) return bk;
      Dk = 1;
      let OO = gk(),
        yO = wk;
      class EO extends Error {
        constructor(OO, yO, kO, LO, zO, nO) {
          super(OO), this.name = "CssSyntaxError", this.reason = OO, zO && (this.file = zO), LO && (this.source = LO), nO && (this.plugin = nO), "undefined" !== typeof yO && "undefined" !== typeof kO && ("number" === typeof yO ? (this.line = yO, this.column = kO) : (this.line = yO.line, this.column = yO.column, this.endLine = kO.line, this.endColumn = kO.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, EO)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(EO) {
          if (!this.source) return "";
          let kO = this.source;
          null == EO && (EO = OO.isColorSupported), yO && EO && (kO = yO(kO));
          let LO, zO, nO = kO.split(/\r?\n/),
            dO = Math.max(this.line - 3, 0),
            BO = Math.min(this.line + 2, nO.length),
            HO = String(BO).length;
          if (EO) {
            let {
              bold: yO,
              gray: EO,
              red: kO
            } = OO.createColors(!0);
            LO = OO => yO(kO(OO)), zO = OO => EO(OO)
          } else LO = zO = OO => OO;
          return nO.slice(dO, BO).map(((OO, yO) => {
            let EO = dO + 1 + yO,
              kO = " " + (" " + EO).slice(-HO) + " | ";
            if (EO === this.line) {
              let yO = zO(kO.replace(/\d/g, " ")) + OO.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return LO(">") + zO(kO) + OO + "\n " + yO + LO("^")
            }
            return " " + zO(kO) + OO
          })).join("\n")
        }
        toString() {
          let OO = this.showSourceCode();
          return OO && (OO = "\n\n" + OO + "\n"), this.name + ": " + this.message + OO
        }
      }
      return bk = EO, EO.default = EO, bk
    }
    var Rk, Kk, ck, Fk, fk, Gk, Zk, vk, Jk, pk, mk, jk, sk, ik, lk, Tk, uk, qk, xk, Nk, Ik, Yk, Xk, ak, Ck, Pk, rk, Wk, Ak, ek, Sk, Mk, OL, yL, EL, kL, LL, zL, nL, dL, BL, HL, QL, hL, VL, tL, gL, wL, bL, DL, UL, RL, KL, cL = {};

    function FL() {
      return Rk || (Rk = 1, cL.isClean = Symbol("isClean"), cL.my = Symbol("my")), cL
    }

    function fL() {
      if (ck) return Kk;
      ck = 1;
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
      class yO {
        constructor(OO) {
          this.builder = OO
        }
        atrule(OO, yO) {
          let EO = "@" + OO.name,
            kO = OO.params ? this.rawValue(OO, "params") : "";
          if ("undefined" !== typeof OO.raws.afterName ? EO += OO.raws.afterName : kO && (EO += " "), OO.nodes) this.block(OO, EO + kO);
          else {
            let LO = (OO.raws.between || "") + (yO ? ";" : "");
            this.builder(EO + kO + LO, OO)
          }
        }
        beforeAfter(OO, yO) {
          let EO;
          EO = "decl" === OO.type ? this.raw(OO, null, "beforeDecl") : "comment" === OO.type ? this.raw(OO, null, "beforeComment") : "before" === yO ? this.raw(OO, null, "beforeRule") : this.raw(OO, null, "beforeClose");
          let kO = OO.parent,
            LO = 0;
          for (; kO && "root" !== kO.type;) LO += 1, kO = kO.parent;
          if (EO.includes("\n")) {
            let yO = this.raw(OO, null, "indent");
            if (yO.length)
              for (let OO = 0; OO < LO; OO++) EO += yO
          }
          return EO
        }
        block(OO, yO) {
          let EO, kO = this.raw(OO, "between", "beforeOpen");
          this.builder(yO + kO + "{", OO, "start"), OO.nodes && OO.nodes.length ? (this.body(OO), EO = this.raw(OO, "after")) : EO = this.raw(OO, "after", "emptyBody"), EO && this.builder(EO), this.builder("}", OO, "end")
        }
        body(OO) {
          let yO = OO.nodes.length - 1;
          for (; yO > 0 && "comment" === OO.nodes[yO].type;) yO -= 1;
          let EO = this.raw(OO, "semicolon");
          for (let kO = 0; kO < OO.nodes.length; kO++) {
            let LO = OO.nodes[kO],
              zO = this.raw(LO, "before");
            zO && this.builder(zO), this.stringify(LO, yO !== kO || EO)
          }
        }
        comment(OO) {
          let yO = this.raw(OO, "left", "commentLeft"),
            EO = this.raw(OO, "right", "commentRight");
          this.builder("/*" + yO + OO.text + EO + "*/", OO)
        }
        decl(OO, yO) {
          let EO = this.raw(OO, "between", "colon"),
            kO = OO.prop + EO + this.rawValue(OO, "value");
          OO.important && (kO += OO.raws.important || " !important"), yO && (kO += ";"), this.builder(kO, OO)
        }
        document(OO) {
          this.body(OO)
        }
        raw(yO, EO, kO) {
          let LO;
          if (kO || (kO = EO), EO && (LO = yO.raws[EO], "undefined" !== typeof LO)) return LO;
          let zO = yO.parent;
          if ("before" === kO) {
            if (!zO || "root" === zO.type && zO.first === yO) return "";
            if (zO && "document" === zO.type) return ""
          }
          if (!zO) return OO[kO];
          let nO = yO.root();
          if (nO.rawCache || (nO.rawCache = {}), "undefined" !== typeof nO.rawCache[kO]) return nO.rawCache[kO];
          if ("before" === kO || "after" === kO) return this.beforeAfter(yO, kO);
          {
            let OO = "raw" + ((dO = kO)[0].toUpperCase() + dO.slice(1));
            this[OO] ? LO = this[OO](nO, yO) : nO.walk((OO => {
              if (LO = OO.raws[EO], "undefined" !== typeof LO) return !1
            }))
          }
          var dO;
          return "undefined" === typeof LO && (LO = OO[kO]), nO.rawCache[kO] = LO, LO
        }
        rawBeforeClose(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length > 0 && "undefined" !== typeof OO.raws.after) return yO = OO.raws.after, yO.includes("\n") && (yO = yO.replace(/[^\n]+$/, "")), !1
          })), yO && (yO = yO.replace(/\S/g, "")), yO
        }
        rawBeforeComment(OO, yO) {
          let EO;
          return OO.walkComments((OO => {
            if ("undefined" !== typeof OO.raws.before) return EO = OO.raws.before, EO.includes("\n") && (EO = EO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof EO ? EO = this.raw(yO, null, "beforeDecl") : EO && (EO = EO.replace(/\S/g, "")), EO
        }
        rawBeforeDecl(OO, yO) {
          let EO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.before) return EO = OO.raws.before, EO.includes("\n") && (EO = EO.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof EO ? EO = this.raw(yO, null, "beforeRule") : EO && (EO = EO.replace(/\S/g, "")), EO
        }
        rawBeforeOpen(OO) {
          let yO;
          return OO.walk((OO => {
            if ("decl" !== OO.type && (yO = OO.raws.between, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawBeforeRule(OO) {
          let yO;
          return OO.walk((EO => {
            if (EO.nodes && (EO.parent !== OO || OO.first !== EO) && "undefined" !== typeof EO.raws.before) return yO = EO.raws.before, yO.includes("\n") && (yO = yO.replace(/[^\n]+$/, "")), !1
          })), yO && (yO = yO.replace(/\S/g, "")), yO
        }
        rawColon(OO) {
          let yO;
          return OO.walkDecls((OO => {
            if ("undefined" !== typeof OO.raws.between) return yO = OO.raws.between.replace(/[^\s:]/g, ""), !1
          })), yO
        }
        rawEmptyBody(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && 0 === OO.nodes.length && (yO = OO.raws.after, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawIndent(OO) {
          if (OO.raws.indent) return OO.raws.indent;
          let yO;
          return OO.walk((EO => {
            let kO = EO.parent;
            if (kO && kO !== OO && kO.parent && kO.parent === OO && "undefined" !== typeof EO.raws.before) {
              let OO = EO.raws.before.split("\n");
              return yO = OO[OO.length - 1], yO = yO.replace(/\S/g, ""), !1
            }
          })), yO
        }
        rawSemicolon(OO) {
          let yO;
          return OO.walk((OO => {
            if (OO.nodes && OO.nodes.length && "decl" === OO.last.type && (yO = OO.raws.semicolon, "undefined" !== typeof yO)) return !1
          })), yO
        }
        rawValue(OO, yO) {
          let EO = OO[yO],
            kO = OO.raws[yO];
          return kO && kO.value === EO ? kO.raw : EO
        }
        root(OO) {
          this.body(OO), OO.raws.after && this.builder(OO.raws.after)
        }
        rule(OO) {
          this.block(OO, this.rawValue(OO, "selector")), OO.raws.ownSemicolon && this.builder(OO.raws.ownSemicolon, OO, "end")
        }
        stringify(OO, yO) {
          if (!this[OO.type]) throw new Error("Unknown AST node type " + OO.type + ". Maybe you need to change PostCSS stringifier.");
          this[OO.type](OO, yO)
        }
      }
      return Kk = yO, yO.default = yO, Kk
    }

    function GL() {
      if (fk) return Fk;
      fk = 1;
      let OO = fL();

      function yO(yO, EO) {
        new OO(EO).stringify(yO)
      }
      return Fk = yO, yO.default = yO, Fk
    }

    function ZL() {
      if (Zk) return Gk;
      Zk = 1;
      let {
        isClean: OO,
        my: yO
      } = FL(), EO = Uk(), kO = fL(), LO = GL();

      function zO(OO, yO) {
        let EO = new OO.constructor;
        for (let kO in OO) {
          if (!Object.prototype.hasOwnProperty.call(OO, kO)) continue;
          if ("proxyCache" === kO) continue;
          let LO = OO[kO],
            nO = typeof LO;
          "parent" === kO && "object" === nO ? yO && (EO[kO] = yO) : "source" === kO ? EO[kO] = LO : Array.isArray(LO) ? EO[kO] = LO.map((OO => zO(OO, EO))) : ("object" === nO && null !== LO && (LO = zO(LO)), EO[kO] = LO)
        }
        return EO
      }
      class nO {
        constructor() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[OO] = !1, this[yO] = !0;
          for (let OO in EO)
            if ("nodes" === OO) {
              this.nodes = [];
              for (let yO of EO[OO]) "function" === typeof yO.clone ? this.append(yO.clone()) : this.append(yO)
            } else this[OO] = EO[OO]
        }
        addToError(OO) {
          if (OO.postcssNode = this, OO.stack && this.source && /\n\s{4}at /.test(OO.stack)) {
            let yO = this.source;
            OO.stack = OO.stack.replace(/\n\s{4}at /, `$&${yO.input.from}:${yO.start.line}:${yO.start.column}$&`)
          }
          return OO
        }
        after(OO) {
          return this.parent.insertAfter(this, OO), this
        }
        assign() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let yO in OO) this[yO] = OO[yO];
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
            yO = zO(this);
          for (let EO in OO) yO[EO] = OO[EO];
          return yO
        }
        cloneAfter() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            yO = this.clone(OO);
          return this.parent.insertAfter(this, yO), yO
        }
        cloneBefore() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            yO = this.clone(OO);
          return this.parent.insertBefore(this, yO), yO
        }
        error(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: EO,
              start: kO
            } = this.rangeBy(yO);
            return this.source.input.error(OO, {
              column: kO.column,
              line: kO.line
            }, {
              column: EO.column,
              line: EO.line
            }, yO)
          }
          return new EO(OO)
        }
        getProxyProcessor() {
          return {
            get: (OO, yO) => "proxyOf" === yO ? OO : "root" === yO ? () => OO.root().toProxy() : OO[yO],
            set: (OO, yO, EO) => (OO[yO] === EO || (OO[yO] = EO, "prop" !== yO && "value" !== yO && "name" !== yO && "params" !== yO && "important" !== yO && "text" !== yO || OO.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[OO]) {
            this[OO] = !1;
            let yO = this;
            for (; yO = yO.parent;) yO[OO] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO + 1]
        }
        positionBy(OO, yO) {
          let EO = this.source.start;
          if (OO.index) EO = this.positionInside(OO.index, yO);
          else if (OO.word) {
            let kO = (yO = this.toString()).indexOf(OO.word); - 1 !== kO && (EO = this.positionInside(kO, yO))
          }
          return EO
        }
        positionInside(OO, yO) {
          let EO = yO || this.toString(),
            kO = this.source.start.column,
            LO = this.source.start.line;
          for (let zO = 0; zO < OO; zO++) "\n" === EO[zO] ? (kO = 1, LO += 1) : kO += 1;
          return {
            column: kO,
            line: LO
          }
        }
        prev() {
          if (!this.parent) return;
          let OO = this.parent.index(this);
          return this.parent.nodes[OO - 1]
        }
        rangeBy(OO) {
          let yO = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            EO = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: yO.column + 1,
              line: yO.line
            };
          if (OO.word) {
            let kO = this.toString(),
              LO = kO.indexOf(OO.word); - 1 !== LO && (yO = this.positionInside(LO, kO), EO = this.positionInside(LO + OO.word.length, kO))
          } else OO.start ? yO = {
            column: OO.start.column,
            line: OO.start.line
          } : OO.index && (yO = this.positionInside(OO.index)), OO.end ? EO = {
            column: OO.end.column,
            line: OO.end.line
          } : "number" === typeof OO.endIndex ? EO = this.positionInside(OO.endIndex) : OO.index && (EO = this.positionInside(OO.index + 1));
          return (EO.line < yO.line || EO.line === yO.line && EO.column <= yO.column) && (EO = {
            column: yO.column + 1,
            line: yO.line
          }), {
            end: EO,
            start: yO
          }
        }
        raw(OO, yO) {
          return (new kO).raw(this, OO, yO)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kO = this,
              LO = !1;
            for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
            for (let OO of yO) OO === this ? LO = !0 : LO ? (this.parent.insertAfter(kO, OO), kO = OO) : this.parent.insertBefore(kO, OO);
            LO || this.remove()
          }
          return this
        }
        root() {
          let OO = this;
          for (; OO.parent && "document" !== OO.parent.type;) OO = OO.parent;
          return OO
        }
        toJSON(OO, yO) {
          let EO = {},
            kO = null == yO;
          yO = yO || new Map;
          let LO = 0;
          for (let zO in this) {
            if (!Object.prototype.hasOwnProperty.call(this, zO)) continue;
            if ("parent" === zO || "proxyCache" === zO) continue;
            let OO = this[zO];
            if (Array.isArray(OO)) EO[zO] = OO.map((OO => "object" === typeof OO && OO.toJSON ? OO.toJSON(null, yO) : OO));
            else if ("object" === typeof OO && OO.toJSON) EO[zO] = OO.toJSON(null, yO);
            else if ("source" === zO) {
              let kO = yO.get(OO.input);
              null == kO && (kO = LO, yO.set(OO.input, LO), LO++), EO[zO] = {
                end: OO.end,
                inputId: kO,
                start: OO.start
              }
            } else EO[zO] = OO
          }
          return kO && (EO.inputs = [...yO.keys()].map((OO => OO.toJSON()))), EO
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LO;
          OO.stringify && (OO = OO.stringify);
          let yO = "";
          return OO(this, (OO => {
            yO += OO
          })), yO
        }
        warn(OO, yO, EO) {
          let kO = {
            node: this
          };
          for (let LO in EO) kO[LO] = EO[LO];
          return OO.warn(yO, kO)
        }
        get proxyOf() {
          return this
        }
      }
      return Gk = nO, nO.default = nO, Gk
    }

    function vL() {
      if (Jk) return vk;
      Jk = 1;
      let OO = ZL();
      class yO extends OO {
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
      return vk = yO, yO.default = yO, vk
    }

    function JL() {
      if (mk) return pk;
      mk = 1;
      return pk = {
        nanoid: function() {
          let OO = "",
            yO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; yO--;) OO += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return OO
        },
        customAlphabet: function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let EO = "",
              kO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yO;
            for (; kO--;) EO += OO[Math.random() * OO.length | 0];
            return EO
          }
        }
      }, pk
    }

    function pL() {
      if (sk) return jk;
      sk = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = wk, {
        existsSync: EO,
        readFileSync: kO
      } = wk, {
        dirname: LO,
        join: zO
      } = wk;
      class nO {
        constructor(OO, yO) {
          if (!1 === yO.map) return;
          this.loadAnnotation(OO), this.inline = this.startWith(this.annotation, "data:");
          let EO = yO.map ? yO.map.prev : void 0,
            kO = this.loadMap(yO.from, EO);
          !this.mapFile && yO.from && (this.mapFile = yO.from), this.mapFile && (this.root = LO(this.mapFile)), kO && (this.text = kO)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new OO(this.text)), this.consumerCache
        }
        decodeInline(OO) {
          if (/^data:application\/json;charset=utf-?8,/.test(OO) || /^data:application\/json,/.test(OO)) return decodeURIComponent(OO.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(OO) || /^data:application\/json;base64,/.test(OO)) return yO = OO.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(yO, "base64").toString() : window.atob(yO);
          var yO;
          let EO = OO.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + EO)
        }
        getAnnotationURL(OO) {
          return OO.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(OO) {
          return "object" === typeof OO && ("string" === typeof OO.mappings || "string" === typeof OO._mappings || Array.isArray(OO.sections))
        }
        loadAnnotation(OO) {
          let yO = OO.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!yO) return;
          let EO = OO.lastIndexOf(yO.pop()),
            kO = OO.indexOf("*/", EO);
          EO > -1 && kO > -1 && (this.annotation = this.getAnnotationURL(OO.substring(EO, kO)))
        }
        loadFile(OO) {
          if (this.root = LO(OO), EO(OO)) return this.mapFile = OO, kO(OO, "utf-8").toString().trim()
        }
        loadMap(EO, kO) {
          if (!1 === kO) return !1;
          if (kO) {
            if ("string" === typeof kO) return kO;
            if ("function" !== typeof kO) {
              if (kO instanceof OO) return yO.fromSourceMap(kO).toString();
              if (kO instanceof yO) return kO.toString();
              if (this.isMap(kO)) return JSON.stringify(kO);
              throw new Error("Unsupported previous source map format: " + kO.toString())
            } {
              let OO = kO(EO);
              if (OO) {
                let yO = this.loadFile(OO);
                if (!yO) throw new Error("Unable to load previous source map: " + OO.toString());
                return yO
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let OO = this.annotation;
              return EO && (OO = zO(LO(EO), OO)), this.loadFile(OO)
            }
          }
        }
        startWith(OO, yO) {
          return !!OO && OO.substr(0, yO.length) === yO
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return jk = nO, nO.default = nO, jk
    }

    function mL() {
      if (lk) return ik;
      lk = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = wk, {
        fileURLToPath: EO,
        pathToFileURL: kO
      } = wk, {
        isAbsolute: LO,
        resolve: zO
      } = wk, {
        nanoid: nO
      } = JL(), dO = wk, BO = Uk(), HO = pL(), QO = Symbol("fromOffsetCache"), hO = Boolean(OO && yO), VO = Boolean(zO && LO);
      class tO {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === OO || "undefined" === typeof OO || "object" === typeof OO && !OO.toString) throw new Error(`PostCSS received ${OO} instead of CSS string`);
          if (this.css = OO.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, yO.from && (!VO || /^\w+:\/\//.test(yO.from) || LO(yO.from) ? this.file = yO.from : this.file = zO(yO.from)), VO && hO) {
            let OO = new HO(this.css, yO);
            if (OO.text) {
              this.map = OO;
              let yO = OO.consumer().file;
              !this.file && yO && (this.file = this.mapResolve(yO))
            }
          }
          this.file || (this.id = "<input css " + nO(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(OO, yO, EO) {
          let LO, zO, nO, dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (yO && "object" === typeof yO) {
            let OO = yO,
              kO = EO;
            if ("number" === typeof OO.offset) {
              let kO = this.fromOffset(OO.offset);
              yO = kO.line, EO = kO.col
            } else yO = OO.line, EO = OO.column;
            if ("number" === typeof kO.offset) {
              let OO = this.fromOffset(kO.offset);
              zO = OO.line, nO = OO.col
            } else zO = kO.line, nO = kO.column
          } else if (!EO) {
            let OO = this.fromOffset(yO);
            yO = OO.line, EO = OO.col
          }
          let HO = this.origin(yO, EO, zO, nO);
          return LO = HO ? new BO(OO, void 0 === HO.endLine ? HO.line : {
            column: HO.column,
            line: HO.line
          }, void 0 === HO.endLine ? HO.column : {
            column: HO.endColumn,
            line: HO.endLine
          }, HO.source, HO.file, dO.plugin) : new BO(OO, void 0 === zO ? yO : {
            column: EO,
            line: yO
          }, void 0 === zO ? EO : {
            column: nO,
            line: zO
          }, this.css, this.file, dO.plugin), LO.input = {
            column: EO,
            endColumn: nO,
            endLine: zO,
            line: yO,
            source: this.css
          }, this.file && (kO && (LO.input.url = kO(this.file).toString()), LO.input.file = this.file), LO
        }
        fromOffset(OO) {
          let yO, EO;
          if (this[QO]) EO = this[QO];
          else {
            let OO = this.css.split("\n");
            EO = new Array(OO.length);
            let yO = 0;
            for (let kO = 0, LO = OO.length; kO < LO; kO++) EO[kO] = yO, yO += OO[kO].length + 1;
            this[QO] = EO
          }
          yO = EO[EO.length - 1];
          let kO = 0;
          if (OO >= yO) kO = EO.length - 1;
          else {
            let yO, LO = EO.length - 2;
            for (; kO < LO;)
              if (yO = kO + (LO - kO >> 1), OO < EO[yO]) LO = yO - 1;
              else {
                if (!(OO >= EO[yO + 1])) {
                  kO = yO;
                  break
                }
                kO = yO + 1
              }
          }
          return {
            col: OO - EO[kO] + 1,
            line: kO + 1
          }
        }
        mapResolve(OO) {
          return /^\w+:\/\//.test(OO) ? OO : zO(this.map.consumer().sourceRoot || this.map.root || ".", OO)
        }
        origin(OO, yO, zO, nO) {
          if (!this.map) return !1;
          let dO, BO, HO = this.map.consumer(),
            QO = HO.originalPositionFor({
              column: yO,
              line: OO
            });
          if (!QO.source) return !1;
          "number" === typeof zO && (dO = HO.originalPositionFor({
            column: nO,
            line: zO
          })), BO = LO(QO.source) ? kO(QO.source) : new URL(QO.source, this.map.consumer().sourceRoot || kO(this.map.mapFile));
          let hO = {
            column: QO.column,
            endColumn: dO && dO.column,
            endLine: dO && dO.line,
            line: QO.line,
            url: BO.toString()
          };
          if ("file:" === BO.protocol) {
            if (!EO) throw new Error("file: protocol is not available in this PostCSS build");
            hO.file = EO(BO)
          }
          let VO = HO.sourceContentFor(QO.source);
          return VO && (hO.source = VO), hO
        }
        toJSON() {
          let OO = {};
          for (let yO of ["hasBOM", "css", "file", "id"]) null != this[yO] && (OO[yO] = this[yO]);
          return this.map && (OO.map = {
            ...this.map
          }, OO.map.consumerCache && (OO.map.consumerCache = void 0)), OO
        }
        get from() {
          return this.file || this.id
        }
      }
      return ik = tO, tO.default = tO, dO && dO.registerInput && dO.registerInput(tO), ik
    }

    function jL() {
      if (uk) return Tk;
      uk = 1;
      let {
        SourceMapConsumer: OO,
        SourceMapGenerator: yO
      } = wk, {
        dirname: EO,
        relative: kO,
        resolve: LO,
        sep: zO
      } = wk, {
        pathToFileURL: nO
      } = wk, dO = mL(), BO = Boolean(OO && yO), HO = Boolean(EO && LO && kO && zO);
      return Tk = class {
        constructor(OO, yO, EO, kO) {
          this.stringify = OO, this.mapOpts = EO.map || {}, this.root = yO, this.opts = EO, this.css = kO, this.originalCSS = kO, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let OO;
          OO = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let yO = "\n";
          this.css.includes("\r\n") && (yO = "\r\n"), this.css += yO + "/*# sourceMappingURL=" + OO + " */"
        }
        applyPrevMaps() {
          for (let yO of this.previous()) {
            let kO, LO = this.toUrl(this.path(yO.file)),
              zO = yO.root || EO(yO.file);
            !1 === this.mapOpts.sourcesContent ? (kO = new OO(yO.text), kO.sourcesContent && (kO.sourcesContent = null)) : kO = yO.consumer(), this.map.applySourceMap(kO, LO, this.toUrl(this.path(zO)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let OO;
              for (let yO = this.root.nodes.length - 1; yO >= 0; yO--) OO = this.root.nodes[yO], "comment" === OO.type && 0 === OO.text.indexOf("# sourceMappingURL=") && this.root.removeChild(yO)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), HO && BO && this.isMap()) return this.generateMap();
          {
            let OO = "";
            return this.stringify(this.root, (yO => {
              OO += yO
            })), [OO]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let OO = this.previous()[0].consumer();
            OO.file = this.outputFile(), this.map = yO.fromSourceMap(OO, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new yO({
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
          this.css = "", this.map = new yO({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let OO, EO, kO = 1,
            LO = 1,
            zO = "<no source>",
            nO = {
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
          this.stringify(this.root, ((yO, dO, BO) => {
            if (this.css += yO, dO && "end" !== BO && (nO.generated.line = kO, nO.generated.column = LO - 1, dO.source && dO.source.start ? (nO.source = this.sourcePath(dO), nO.original.line = dO.source.start.line, nO.original.column = dO.source.start.column - 1, this.map.addMapping(nO)) : (nO.source = zO, nO.original.line = 1, nO.original.column = 0, this.map.addMapping(nO))), OO = yO.match(/\n/g), OO ? (kO += OO.length, EO = yO.lastIndexOf("\n"), LO = yO.length - EO) : LO += yO.length, dO && "start" !== BO) {
              let OO = dO.parent || {
                raws: {}
              };
              ("decl" === dO.type || "atrule" === dO.type && !dO.nodes) && dO === OO.last && !OO.raws.semicolon || (dO.source && dO.source.end ? (nO.source = this.sourcePath(dO), nO.original.line = dO.source.end.line, nO.original.column = dO.source.end.column - 1, nO.generated.line = kO, nO.generated.column = LO - 2, this.map.addMapping(nO)) : (nO.source = zO, nO.original.line = 1, nO.original.column = 0, nO.generated.line = kO, nO.generated.column = LO - 1, this.map.addMapping(nO)))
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
          let yO = this.memoizedPaths.get(OO);
          if (yO) return yO;
          let zO = this.opts.to ? EO(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (zO = EO(LO(zO, this.mapOpts.annotation)));
          let nO = kO(zO, OO);
          return this.memoizedPaths.set(OO, nO), nO
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((OO => {
              if (OO.source && OO.source.input.map) {
                let yO = OO.source.input.map;
                this.previousMaps.includes(yO) || this.previousMaps.push(yO)
              }
            }));
            else {
              let OO = new dO(this.originalCSS, this.opts);
              OO.map && this.previousMaps.push(OO.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let OO = {};
          if (this.root) this.root.walk((yO => {
            if (yO.source) {
              let EO = yO.source.input.from;
              if (EO && !OO[EO]) {
                OO[EO] = !0;
                let kO = this.usesFileUrls ? this.toFileUrl(EO) : this.toUrl(this.path(EO));
                this.map.setSourceContent(kO, yO.source.input.css)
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
          let yO = this.memoizedFileURLs.get(OO);
          if (yO) return yO;
          if (nO) {
            let yO = nO(OO).toString();
            return this.memoizedFileURLs.set(OO, yO), yO
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(OO) {
          let yO = this.memoizedURLs.get(OO);
          if (yO) return yO;
          "\\" === zO && (OO = OO.replace(/\\/g, "/"));
          let EO = encodeURI(OO).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(OO, EO), EO
        }
      }
    }

    function sL() {
      if (xk) return qk;
      xk = 1;
      let OO = ZL();
      class yO extends OO {
        constructor(OO) {
          super(OO), this.type = "comment"
        }
      }
      return qk = yO, yO.default = yO, qk
    }

    function oL() {
      if (Ik) return Nk;
      Ik = 1;
      let OO, yO, EO, kO, {
          isClean: LO,
          my: zO
        } = FL(),
        nO = vL(),
        dO = sL(),
        BO = ZL();

      function HO(OO) {
        return OO.map((OO => (OO.nodes && (OO.nodes = HO(OO.nodes)), delete OO.source, OO)))
      }

      function QO(OO) {
        if (OO[LO] = !1, OO.proxyOf.nodes)
          for (let yO of OO.proxyOf.nodes) QO(yO)
      }
      class hO extends BO {
        append() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          for (let kO of yO) {
            let OO = this.normalize(kO, this.last);
            for (let yO of OO) this.proxyOf.nodes.push(yO)
          }
          return this.markDirty(), this
        }
        cleanRaws(OO) {
          if (super.cleanRaws(OO), this.nodes)
            for (let yO of this.nodes) yO.cleanRaws(OO)
        }
        each(OO) {
          if (!this.proxyOf.nodes) return;
          let yO, EO, kO = this.getIterator();
          for (; this.indexes[kO] < this.proxyOf.nodes.length && (yO = this.indexes[kO], EO = OO(this.proxyOf.nodes[yO], yO), !1 !== EO);) this.indexes[kO] += 1;
          return delete this.indexes[kO], EO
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
            get: (OO, yO) => "proxyOf" === yO ? OO : OO[yO] ? "each" === yO || "string" === typeof yO && yO.startsWith("walk") ? function() {
              for (var EO = arguments.length, kO = new Array(EO), LO = 0; LO < EO; LO++) kO[LO] = arguments[LO];
              return OO[yO](...kO.map((OO => "function" === typeof OO ? (yO, EO) => OO(yO.toProxy(), EO) : OO)))
            } : "every" === yO || "some" === yO ? EO => OO[yO]((function(OO) {
              for (var yO = arguments.length, kO = new Array(yO > 1 ? yO - 1 : 0), LO = 1; LO < yO; LO++) kO[LO - 1] = arguments[LO];
              return EO(OO.toProxy(), ...kO)
            })) : "root" === yO ? () => OO.root().toProxy() : "nodes" === yO ? OO.nodes.map((OO => OO.toProxy())) : "first" === yO || "last" === yO ? OO[yO].toProxy() : OO[yO] : OO[yO],
            set: (OO, yO, EO) => (OO[yO] === EO || (OO[yO] = EO, "name" !== yO && "params" !== yO && "selector" !== yO || OO.markDirty()), !0)
          }
        }
        index(OO) {
          return "number" === typeof OO ? OO : (OO.proxyOf && (OO = OO.proxyOf), this.proxyOf.nodes.indexOf(OO))
        }
        insertAfter(OO, yO) {
          let EO, kO = this.index(OO),
            LO = this.normalize(yO, this.proxyOf.nodes[kO]).reverse();
          kO = this.index(OO);
          for (let zO of LO) this.proxyOf.nodes.splice(kO + 1, 0, zO);
          for (let zO in this.indexes) EO = this.indexes[zO], kO < EO && (this.indexes[zO] = EO + LO.length);
          return this.markDirty(), this
        }
        insertBefore(OO, yO) {
          let EO, kO = this.index(OO),
            LO = 0 === kO && "prepend",
            zO = this.normalize(yO, this.proxyOf.nodes[kO], LO).reverse();
          kO = this.index(OO);
          for (let nO of zO) this.proxyOf.nodes.splice(kO, 0, nO);
          for (let nO in this.indexes) EO = this.indexes[nO], kO <= EO && (this.indexes[nO] = EO + zO.length);
          return this.markDirty(), this
        }
        normalize(kO, BO) {
          if ("string" === typeof kO) kO = HO(OO(kO).nodes);
          else if ("undefined" === typeof kO) kO = [];
          else if (Array.isArray(kO)) {
            kO = kO.slice(0);
            for (let OO of kO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if ("root" === kO.type && "document" !== this.type) {
            kO = kO.nodes.slice(0);
            for (let OO of kO) OO.parent && OO.parent.removeChild(OO, "ignore")
          } else if (kO.type) kO = [kO];
          else if (kO.prop) {
            if ("undefined" === typeof kO.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kO.value && (kO.value = String(kO.value)), kO = [new nO(kO)]
          } else if (kO.selector) kO = [new yO(kO)];
          else if (kO.name) kO = [new EO(kO)];
          else {
            if (!kO.text) throw new Error("Unknown node type in node creation");
            kO = [new dO(kO)]
          }
          return kO.map((OO => (OO[zO] || hO.rebuild(OO), (OO = OO.proxyOf).parent && OO.parent.removeChild(OO), OO[LO] && QO(OO), "undefined" === typeof OO.raws.before && BO && "undefined" !== typeof BO.raws.before && (OO.raws.before = BO.raws.before.replace(/\S/g, "")), OO.parent = this.proxyOf, OO)))
        }
        prepend() {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          yO = yO.reverse();
          for (let kO of yO) {
            let OO = this.normalize(kO, this.first, "prepend").reverse();
            for (let yO of OO) this.proxyOf.nodes.unshift(yO);
            for (let yO in this.indexes) this.indexes[yO] = this.indexes[yO] + OO.length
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
          let yO;
          OO = this.index(OO), this.proxyOf.nodes[OO].parent = void 0, this.proxyOf.nodes.splice(OO, 1);
          for (let EO in this.indexes) yO = this.indexes[EO], yO >= OO && (this.indexes[EO] = yO - 1);
          return this.markDirty(), this
        }
        replaceValues(OO, yO, EO) {
          return EO || (EO = yO, yO = {}), this.walkDecls((kO => {
            yO.props && !yO.props.includes(kO.prop) || yO.fast && !kO.value.includes(yO.fast) || (kO.value = kO.value.replace(OO, EO))
          })), this.markDirty(), this
        }
        some(OO) {
          return this.nodes.some(OO)
        }
        walk(OO) {
          return this.each(((yO, EO) => {
            let kO;
            try {
              kO = OO(yO, EO)
            } catch (LO) {
              throw yO.addToError(LO)
            }
            return !1 !== kO && yO.walk && (kO = yO.walk(OO)), kO
          }))
        }
        walkAtRules(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("atrule" === EO.type && OO.test(EO.name)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("atrule" === EO.type && EO.name === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("atrule" === OO.type) return yO(OO, EO)
          })))
        }
        walkComments(OO) {
          return this.walk(((yO, EO) => {
            if ("comment" === yO.type) return OO(yO, EO)
          }))
        }
        walkDecls(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("decl" === EO.type && OO.test(EO.prop)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("decl" === EO.type && EO.prop === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("decl" === OO.type) return yO(OO, EO)
          })))
        }
        walkRules(OO, yO) {
          return yO ? OO instanceof RegExp ? this.walk(((EO, kO) => {
            if ("rule" === EO.type && OO.test(EO.selector)) return yO(EO, kO)
          })) : this.walk(((EO, kO) => {
            if ("rule" === EO.type && EO.selector === OO) return yO(EO, kO)
          })) : (yO = OO, this.walk(((OO, EO) => {
            if ("rule" === OO.type) return yO(OO, EO)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hO.registerParse = yO => {
        OO = yO
      }, hO.registerRule = OO => {
        yO = OO
      }, hO.registerAtRule = OO => {
        EO = OO
      }, hO.registerRoot = OO => {
        kO = OO
      }, Nk = hO, hO.default = hO, hO.rebuild = OO => {
        "atrule" === OO.type ? Object.setPrototypeOf(OO, EO.prototype) : "rule" === OO.type ? Object.setPrototypeOf(OO, yO.prototype) : "decl" === OO.type ? Object.setPrototypeOf(OO, nO.prototype) : "comment" === OO.type ? Object.setPrototypeOf(OO, dO.prototype) : "root" === OO.type && Object.setPrototypeOf(OO, kO.prototype), OO[zO] = !0, OO.nodes && OO.nodes.forEach((OO => {
          hO.rebuild(OO)
        }))
      }, Nk
    }

    function iL() {
      if (Xk) return Yk;
      Xk = 1;
      let OO, yO, EO = oL();
      class kO extends EO {
        constructor(OO) {
          super({
            type: "document",
            ...OO
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new yO, this, EO).stringify()
        }
      }
      return kO.registerLazyResult = yO => {
        OO = yO
      }, kO.registerProcessor = OO => {
        yO = OO
      }, Yk = kO, kO.default = kO, Yk
    }

    function lL() {
      if (Ck) return ak;
      Ck = 1;
      let OO = {};
      return ak = function(yO) {
        OO[yO] || (OO[yO] = !0, "undefined" !== typeof console && console.warn && console.warn(yO))
      }
    }

    function TL() {
      if (rk) return Pk;
      rk = 1;
      class OO {
        constructor(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = OO, yO.node && yO.node.source) {
            let OO = yO.node.rangeBy(yO);
            this.line = OO.start.line, this.column = OO.start.column, this.endLine = OO.end.line, this.endColumn = OO.end.column
          }
          for (let EO in yO) this[EO] = yO[EO]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Pk = OO, OO.default = OO, Pk
    }

    function uL() {
      if (Ak) return Wk;
      Ak = 1;
      let OO = TL();
      class yO {
        constructor(OO, yO, EO) {
          this.processor = OO, this.messages = [], this.root = yO, this.opts = EO, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(yO) {
          let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          EO.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (EO.plugin = this.lastPlugin.postcssPlugin);
          let kO = new OO(yO, EO);
          return this.messages.push(kO), kO
        }
        warnings() {
          return this.messages.filter((OO => "warning" === OO.type))
        }
        get content() {
          return this.css
        }
      }
      return Wk = yO, yO.default = yO, Wk
    }

    function qL() {
      if (OL) return Mk;
      OL = 1;
      let OO = oL();
      class yO extends OO {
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
      return Mk = yO, yO.default = yO, OO.registerAtRule(yO), Mk
    }

    function xL() {
      if (EL) return yL;
      EL = 1;
      let OO, yO, EO = oL();
      class kO extends EO {
        constructor(OO) {
          super(OO), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(OO, yO, EO) {
          let kO = super.normalize(OO);
          if (yO)
            if ("prepend" === EO) this.nodes.length > 1 ? yO.raws.before = this.nodes[1].raws.before : delete yO.raws.before;
            else if (this.first !== yO)
            for (let LO of kO) LO.raws.before = yO.raws.before;
          return kO
        }
        removeChild(OO, yO) {
          let EO = this.index(OO);
          return !yO && 0 === EO && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[EO].raws.before), super.removeChild(OO)
        }
        toResult() {
          let EO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new OO(new yO, this, EO).stringify()
        }
      }
      return kO.registerLazyResult = yO => {
        OO = yO
      }, kO.registerProcessor = OO => {
        yO = OO
      }, yL = kO, kO.default = kO, EO.registerRoot(kO), yL
    }

    function NL() {
      if (LL) return kL;
      LL = 1;
      let OO = {
        comma: yO => OO.split(yO, [","], !0),
        space: yO => OO.split(yO, [" ", "\n", "\t"]),
        split(OO, yO, EO) {
          let kO = [],
            LO = "",
            zO = !1,
            nO = 0,
            dO = !1,
            BO = "",
            HO = !1;
          for (let QO of OO) HO ? HO = !1 : "\\" === QO ? HO = !0 : dO ? QO === BO && (dO = !1) : '"' === QO || "'" === QO ? (dO = !0, BO = QO) : "(" === QO ? nO += 1 : ")" === QO ? nO > 0 && (nO -= 1) : 0 === nO && yO.includes(QO) && (zO = !0), zO ? ("" !== LO && kO.push(LO.trim()), LO = "", zO = !1) : LO += QO;
          return (EO || "" !== LO) && kO.push(LO.trim()), kO
        }
      };
      return kL = OO, OO.default = OO, kL
    }

    function IL() {
      if (nL) return zL;
      nL = 1;
      let OO = oL(),
        yO = NL();
      class EO extends OO {
        constructor(OO) {
          super(OO), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return yO.comma(this.selector)
        }
        set selectors(OO) {
          let yO = this.selector ? this.selector.match(/,\s*/) : null,
            EO = yO ? yO[0] : "," + this.raw("between", "beforeOpen");
          this.selector = OO.join(EO)
        }
      }
      return zL = EO, EO.default = EO, OO.registerRule(EO), zL
    }

    function YL() {
      if (BL) return dL;
      BL = 1;
      let OO = vL(),
        yO = function() {
          if (Sk) return ek;
          Sk = 1;
          const OO = "'".charCodeAt(0),
            yO = '"'.charCodeAt(0),
            EO = "\\".charCodeAt(0),
            kO = "/".charCodeAt(0),
            LO = "\n".charCodeAt(0),
            zO = " ".charCodeAt(0),
            nO = "\f".charCodeAt(0),
            dO = "\t".charCodeAt(0),
            BO = "\r".charCodeAt(0),
            HO = "[".charCodeAt(0),
            QO = "]".charCodeAt(0),
            hO = "(".charCodeAt(0),
            VO = ")".charCodeAt(0),
            tO = "{".charCodeAt(0),
            gO = "}".charCodeAt(0),
            wO = ";".charCodeAt(0),
            bO = "*".charCodeAt(0),
            DO = ":".charCodeAt(0),
            UO = "@".charCodeAt(0),
            RO = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            KO = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            cO = /.[\r\n"'(/\\]/,
            FO = /[\da-f]/i;
          return ek = function(fO) {
            let GO, ZO, vO, JO, pO, mO, jO, sO, oO, iO, lO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              TO = fO.css.valueOf(),
              uO = lO.ignoreErrors,
              qO = TO.length,
              xO = 0,
              NO = [],
              IO = [];

            function YO(OO) {
              throw fO.error("Unclosed " + OO, xO)
            }
            return {
              back: function(OO) {
                IO.push(OO)
              },
              endOfFile: function() {
                return 0 === IO.length && xO >= qO
              },
              nextToken: function(fO) {
                if (IO.length) return IO.pop();
                if (xO >= qO) return;
                let lO = !!fO && fO.ignoreUnclosed;
                switch (GO = TO.charCodeAt(xO), GO) {
                  case LO:
                  case zO:
                  case dO:
                  case BO:
                  case nO:
                    ZO = xO;
                    do {
                      ZO += 1, GO = TO.charCodeAt(ZO)
                    } while (GO === zO || GO === LO || GO === dO || GO === BO || GO === nO);
                    iO = ["space", TO.slice(xO, ZO)], xO = ZO - 1;
                    break;
                  case HO:
                  case QO:
                  case tO:
                  case gO:
                  case DO:
                  case wO:
                  case VO: {
                    let OO = String.fromCharCode(GO);
                    iO = [OO, OO, xO];
                    break
                  }
                  case hO:
                    if (sO = NO.length ? NO.pop()[1] : "", oO = TO.charCodeAt(xO + 1), "url" === sO && oO !== OO && oO !== yO && oO !== zO && oO !== LO && oO !== dO && oO !== nO && oO !== BO) {
                      ZO = xO;
                      do {
                        if (mO = !1, ZO = TO.indexOf(")", ZO + 1), -1 === ZO) {
                          if (uO || lO) {
                            ZO = xO;
                            break
                          }
                          YO("bracket")
                        }
                        for (jO = ZO; TO.charCodeAt(jO - 1) === EO;) jO -= 1, mO = !mO
                      } while (mO);
                      iO = ["brackets", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO
                    } else ZO = TO.indexOf(")", xO + 1), JO = TO.slice(xO, ZO + 1), -1 === ZO || cO.test(JO) ? iO = ["(", "(", xO] : (iO = ["brackets", JO, xO, ZO], xO = ZO);
                    break;
                  case OO:
                  case yO:
                    vO = GO === OO ? "'" : '"', ZO = xO;
                    do {
                      if (mO = !1, ZO = TO.indexOf(vO, ZO + 1), -1 === ZO) {
                        if (uO || lO) {
                          ZO = xO + 1;
                          break
                        }
                        YO("string")
                      }
                      for (jO = ZO; TO.charCodeAt(jO - 1) === EO;) jO -= 1, mO = !mO
                    } while (mO);
                    iO = ["string", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  case UO:
                    RO.lastIndex = xO + 1, RO.test(TO), ZO = 0 === RO.lastIndex ? TO.length - 1 : RO.lastIndex - 2, iO = ["at-word", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  case EO:
                    for (ZO = xO, pO = !0; TO.charCodeAt(ZO + 1) === EO;) ZO += 1, pO = !pO;
                    if (GO = TO.charCodeAt(ZO + 1), pO && GO !== kO && GO !== zO && GO !== LO && GO !== dO && GO !== BO && GO !== nO && (ZO += 1, FO.test(TO.charAt(ZO)))) {
                      for (; FO.test(TO.charAt(ZO + 1));) ZO += 1;
                      TO.charCodeAt(ZO + 1) === zO && (ZO += 1)
                    }
                    iO = ["word", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO;
                    break;
                  default:
                    GO === kO && TO.charCodeAt(xO + 1) === bO ? (ZO = TO.indexOf("*/", xO + 2) + 1, 0 === ZO && (uO || lO ? ZO = TO.length : YO("comment")), iO = ["comment", TO.slice(xO, ZO + 1), xO, ZO], xO = ZO) : (KO.lastIndex = xO + 1, KO.test(TO), ZO = 0 === KO.lastIndex ? TO.length - 1 : KO.lastIndex - 2, iO = ["word", TO.slice(xO, ZO + 1), xO, ZO], NO.push(iO), xO = ZO)
                }
                return xO++, iO
              },
              position: function() {
                return xO
              }
            }
          }, ek
        }(),
        EO = sL(),
        kO = qL(),
        LO = xL(),
        zO = IL();
      const nO = {
        empty: !0,
        space: !0
      };
      return dL = class {
        constructor(OO) {
          this.input = OO, this.root = new LO, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: OO,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(OO) {
          let yO, EO, LO, zO = new kO;
          zO.name = OO[1].slice(1), "" === zO.name && this.unnamedAtrule(zO, OO), this.init(zO, OO[2]);
          let nO = !1,
            dO = !1,
            BO = [],
            HO = [];
          for (; !this.tokenizer.endOfFile();) {
            if (yO = (OO = this.tokenizer.nextToken())[0], "(" === yO || "[" === yO ? HO.push("(" === yO ? ")" : "]") : "{" === yO && HO.length > 0 ? HO.push("}") : yO === HO[HO.length - 1] && HO.pop(), 0 === HO.length) {
              if (";" === yO) {
                zO.source.end = this.oR(OO[2]), zO.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === yO) {
                dO = !0;
                break
              }
              if ("}" === yO) {
                if (BO.length > 0) {
                  for (LO = BO.length - 1, EO = BO[LO]; EO && "space" === EO[0];) EO = BO[--LO];
                  EO && (zO.source.end = this.oR(EO[3] || EO[2]), zO.source.end.offset++)
                }
                this.end(OO);
                break
              }
              BO.push(OO)
            } else BO.push(OO);
            if (this.tokenizer.endOfFile()) {
              nO = !0;
              break
            }
          }
          zO.raws.between = this.spacesAndCommentsFromEnd(BO), BO.length ? (zO.raws.afterName = this.spacesAndCommentsFromStart(BO), this.raw(zO, "params", BO), nO && (OO = BO[BO.length - 1], zO.source.end = this.oR(OO[3] || OO[2]), zO.source.end.offset++, this.spaces = zO.raws.between, zO.raws.between = "")) : (zO.raws.afterName = "", zO.params = ""), dO && (zO.nodes = [], this.current = zO)
        }
        checkMissedSemicolon(OO) {
          let yO = this.colon(OO);
          if (!1 === yO) return;
          let EO, kO = 0;
          for (let LO = yO - 1; LO >= 0 && (EO = OO[LO], "space" === EO[0] || (kO += 1, 2 !== kO)); LO--);
          throw this.input.error("Missed semicolon", "word" === EO[0] ? EO[3] + 1 : EO[2])
        }
        colon(OO) {
          let yO, EO, kO, LO = 0;
          for (let [zO, nO] of OO.entries()) {
            if (yO = nO, EO = yO[0], "(" === EO && (LO += 1), ")" === EO && (LO -= 1), 0 === LO && ":" === EO) {
              if (kO) {
                if ("word" === kO[0] && "progid" === kO[1]) continue;
                return zO
              }
              this.doubleColon(yO)
            }
            kO = yO
          }
          return !1
        }
        comment(OO) {
          let yO = new EO;
          this.init(yO, OO[2]), yO.source.end = this.oR(OO[3] || OO[2]), yO.source.end.offset++;
          let kO = OO[1].slice(2, -2);
          if (/^\s*$/.test(kO)) yO.text = "", yO.raws.left = kO, yO.raws.right = "";
          else {
            let OO = kO.match(/^(\s*)([^]*\S)(\s*)$/);
            yO.text = OO[2], yO.raws.left = OO[1], yO.raws.right = OO[3]
          }
        }
        createTokenizer() {
          this.tokenizer = yO(this.input)
        }
        decl(yO, EO) {
          let kO = new OO;
          this.init(kO, yO[0][2]);
          let LO, zO = yO[yO.length - 1];
          for (";" === zO[0] && (this.semicolon = !0, yO.pop()), kO.source.end = this.oR(zO[3] || zO[2] || function(OO) {
              for (let yO = OO.length - 1; yO >= 0; yO--) {
                let EO = OO[yO],
                  kO = EO[3] || EO[2];
                if (kO) return kO
              }
            }(yO)), kO.source.end.offset++;
            "word" !== yO[0][0];) 1 === yO.length && this.unknownWord(yO), kO.raws.before += yO.shift()[1];
          for (kO.source.start = this.oR(yO[0][2]), kO.prop = ""; yO.length;) {
            let OO = yO[0][0];
            if (":" === OO || "space" === OO || "comment" === OO) break;
            kO.prop += yO.shift()[1]
          }
          for (kO.raws.between = ""; yO.length;) {
            if (LO = yO.shift(), ":" === LO[0]) {
              kO.raws.between += LO[1];
              break
            }
            "word" === LO[0] && /\w/.test(LO[1]) && this.unknownWord([LO]), kO.raws.between += LO[1]
          }
          "_" !== kO.prop[0] && "*" !== kO.prop[0] || (kO.raws.before += kO.prop[0], kO.prop = kO.prop.slice(1));
          let nO, dO = [];
          for (; yO.length && (nO = yO[0][0], "space" === nO || "comment" === nO);) dO.push(yO.shift());
          this.precheckMissedSemicolon(yO);
          for (let OO = yO.length - 1; OO >= 0; OO--) {
            if (LO = yO[OO], "!important" === LO[1].toLowerCase()) {
              kO.important = !0;
              let EO = this.stringFrom(yO, OO);
              EO = this.spacesFromEnd(yO) + EO, " !important" !== EO && (kO.raws.important = EO);
              break
            }
            if ("important" === LO[1].toLowerCase()) {
              let EO = yO.slice(0),
                LO = "";
              for (let yO = OO; yO > 0; yO--) {
                let OO = EO[yO][0];
                if (0 === LO.trim().indexOf("!") && "space" !== OO) break;
                LO = EO.pop()[1] + LO
              }
              0 === LO.trim().indexOf("!") && (kO.important = !0, kO.raws.important = LO, yO = EO)
            }
            if ("space" !== LO[0] && "comment" !== LO[0]) break
          }
          yO.some((OO => "space" !== OO[0] && "comment" !== OO[0])) && (kO.raws.between += dO.map((OO => OO[1])).join(""), dO = []), this.raw(kO, "value", dO.concat(yO), EO), kO.value.includes(":") && !EO && this.checkMissedSemicolon(yO)
        }
        doubleColon(OO) {
          throw this.input.error("Double colon", {
            offset: OO[2]
          }, {
            offset: OO[2] + OO[1].length
          })
        }
        emptyRule(OO) {
          let yO = new zO;
          this.init(yO, OO[2]), yO.selector = "", yO.raws.between = "", this.current = yO
        }
        end(OO) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.oR(OO[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(OO)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.oR(this.tokenizer.position())
        }
        freeSemicolon(OO) {
          if (this.spaces += OO[1], this.current.nodes) {
            let OO = this.current.nodes[this.current.nodes.length - 1];
            OO && "rule" === OO.type && !OO.raws.ownSemicolon && (OO.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        oR(OO) {
          let yO = this.input.fromOffset(OO);
          return {
            column: yO.col,
            line: yO.line,
            offset: OO
          }
        }
        init(OO, yO) {
          this.current.push(OO), OO.source = {
            input: this.input,
            start: this.oR(yO)
          }, OO.raws.before = this.spaces, this.spaces = "", "comment" !== OO.type && (this.semicolon = !1)
        }
        other(OO) {
          let yO = !1,
            EO = null,
            kO = !1,
            LO = null,
            zO = [],
            nO = OO[1].startsWith("--"),
            dO = [],
            BO = OO;
          for (; BO;) {
            if (EO = BO[0], dO.push(BO), "(" === EO || "[" === EO) LO || (LO = BO), zO.push("(" === EO ? ")" : "]");
            else if (nO && kO && "{" === EO) LO || (LO = BO), zO.push("}");
            else if (0 === zO.length) {
              if (";" === EO) {
                if (kO) return void this.decl(dO, nO);
                break
              }
              if ("{" === EO) return void this.rule(dO);
              if ("}" === EO) {
                this.tokenizer.back(dO.pop()), yO = !0;
                break
              }
              ":" === EO && (kO = !0)
            } else EO === zO[zO.length - 1] && (zO.pop(), 0 === zO.length && (LO = null));
            BO = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (yO = !0), zO.length > 0 && this.unclosedBracket(LO), yO && kO) {
            if (!nO)
              for (; dO.length && (BO = dO[dO.length - 1][0], "space" === BO || "comment" === BO);) this.tokenizer.back(dO.pop());
            this.decl(dO, nO)
          } else this.unknownWord(dO)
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
        raw(OO, yO, EO, kO) {
          let LO, zO, dO, BO, HO = EO.length,
            QO = "",
            hO = !0;
          for (let VO = 0; VO < HO; VO += 1) LO = EO[VO], zO = LO[0], "space" !== zO || VO !== HO - 1 || kO ? "comment" === zO ? (BO = EO[VO - 1] ? EO[VO - 1][0] : "empty", dO = EO[VO + 1] ? EO[VO + 1][0] : "empty", nO[BO] || nO[dO] || "," === QO.slice(-1) ? hO = !1 : QO += LO[1]) : QO += LO[1] : hO = !1;
          if (!hO) {
            let kO = EO.reduce(((OO, yO) => OO + yO[1]), "");
            OO.raws[yO] = {
              raw: kO,
              value: QO
            }
          }
          OO[yO] = QO
        }
        rule(OO) {
          OO.pop();
          let yO = new zO;
          this.init(yO, OO[0][2]), yO.raws.between = this.spacesAndCommentsFromEnd(OO), this.raw(yO, "selector", OO), this.current = yO
        }
        spacesAndCommentsFromEnd(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[OO.length - 1][0], "space" === yO || "comment" === yO);) EO = OO.pop()[1] + EO;
          return EO
        }
        spacesAndCommentsFromStart(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[0][0], "space" === yO || "comment" === yO);) EO += OO.shift()[1];
          return EO
        }
        spacesFromEnd(OO) {
          let yO, EO = "";
          for (; OO.length && (yO = OO[OO.length - 1][0], "space" === yO);) EO = OO.pop()[1] + EO;
          return EO
        }
        stringFrom(OO, yO) {
          let EO = "";
          for (let kO = yO; kO < OO.length; kO++) EO += OO[kO][1];
          return OO.splice(yO, OO.length - yO), EO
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
        unnamedAtrule(OO, yO) {
          throw this.input.error("At-rule without name", {
            offset: yO[2]
          }, {
            offset: yO[2] + yO[1].length
          })
        }
      }
    }

    function XL() {
      if (QL) return HL;
      QL = 1;
      let OO = oL(),
        yO = YL(),
        EO = mL();

      function kO(OO, kO) {
        let LO = new EO(OO, kO),
          zO = new yO(LO);
        try {
          zO.parse()
        } catch (nO) {
          throw nO
        }
        return zO.root
      }
      return HL = kO, kO.default = kO, OO.registerParse(kO), HL
    }

    function aL() {
      if (VL) return hL;
      VL = 1;
      let {
        isClean: OO,
        my: yO
      } = FL(), EO = jL(), kO = GL(), LO = oL(), zO = iL(), nO = (lL(), uL()), dO = XL(), BO = xL();
      const HO = {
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
        hO = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function VO(OO) {
        return "object" === typeof OO && "function" === typeof OO.then
      }

      function tO(OO) {
        let yO = !1,
          EO = HO[OO.type];
        return "decl" === OO.type ? yO = OO.prop.toLowerCase() : "atrule" === OO.type && (yO = OO.name.toLowerCase()), yO && OO.append ? [EO, EO + "-" + yO, 0, EO + "Exit", EO + "Exit-" + yO] : yO ? [EO, EO + "-" + yO, EO + "Exit", EO + "Exit-" + yO] : OO.append ? [EO, 0, EO + "Exit"] : [EO, EO + "Exit"]
      }

      function gO(OO) {
        let yO;
        return yO = "document" === OO.type ? ["Document", 0, "DocumentExit"] : "root" === OO.type ? ["Root", 0, "RootExit"] : tO(OO), {
          eventIndex: 0,
          events: yO,
          iterator: 0,
          node: OO,
          visitorIndex: 0,
          visitors: []
        }
      }

      function wO(yO) {
        return yO[OO] = !1, yO.nodes && yO.nodes.forEach((OO => wO(OO))), yO
      }
      let bO = {};
      class DO {
        constructor(OO, EO, kO) {
          let zO;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof EO || null === EO || "root" !== EO.type && "document" !== EO.type)
            if (EO instanceof DO || EO instanceof nO) zO = wO(EO.root), EO.map && ("undefined" === typeof kO.map && (kO.map = {}), kO.map.inline || (kO.map.inline = !1), kO.map.prev = EO.map);
            else {
              let OO = dO;
              kO.syntax && (OO = kO.syntax.parse), kO.parser && (OO = kO.parser), OO.parse && (OO = OO.parse);
              try {
                zO = OO(EO, kO)
              } catch (BO) {
                this.processed = !0, this.error = BO
              }
              zO && !zO[yO] && LO.rebuild(zO)
            }
          else zO = wO(EO);
          this.result = new nO(OO, zO, kO), this.helpers = {
            ...bO,
            postcss: bO,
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
        handleError(OO, yO) {
          let EO = this.result.lastPlugin;
          try {
            yO && yO.addToError(OO), this.error = OO, "CssSyntaxError" !== OO.name || OO.plugin ? EO.postcssVersion : (OO.plugin = EO.postcssPlugin, OO.setMessage())
          } catch (kO) {
            console && console.error && console.error(kO)
          }
          return OO
        }
        prepareVisitors() {
          this.listeners = {};
          let OO = (OO, yO, EO) => {
            this.listeners[yO] || (this.listeners[yO] = []), this.listeners[yO].push([OO, EO])
          };
          for (let yO of this.plugins)
            if ("object" === typeof yO)
              for (let EO in yO) {
                if (!QO[EO] && /^[A-Z]/.test(EO)) throw new Error(`Unknown event ${EO} in ${yO.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hO[EO])
                  if ("object" === typeof yO[EO])
                    for (let kO in yO[EO]) OO(yO, "*" === kO ? EO : EO + "-" + kO.toLowerCase(), yO[EO][kO]);
                  else "function" === typeof yO[EO] && OO(yO, EO, yO[EO])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let OO = 0; OO < this.plugins.length; OO++) {
            let EO = this.plugins[OO],
              kO = this.runOnRoot(EO);
            if (VO(kO)) try {
              await kO
            } catch (yO) {
              throw this.handleError(yO)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let yO = this.result.root;
            for (; !yO[OO];) {
              yO[OO] = !0;
              let kO = [gO(yO)];
              for (; kO.length > 0;) {
                let OO = this.visitTick(kO);
                if (VO(OO)) try {
                  await OO
                } catch (EO) {
                  let OO = kO[kO.length - 1].node;
                  throw this.handleError(EO, OO)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [OO, kO] of this.listeners.OnceExit) {
                this.result.lastPlugin = OO;
                try {
                  if ("document" === yO.type) {
                    let OO = yO.nodes.map((OO => kO(OO, this.helpers)));
                    await Promise.all(OO)
                  } else await kO(yO, this.helpers)
                } catch (EO) {
                  throw this.handleError(EO)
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
                let yO = this.result.root.nodes.map((yO => OO.Once(yO, this.helpers)));
                return VO(yO[0]) ? Promise.all(yO) : yO
              }
              return OO.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof OO) return OO(this.result.root, this.result)
          } catch (yO) {
            throw this.handleError(yO)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let OO = this.result.opts,
            yO = kO;
          OO.syntax && (yO = OO.syntax.stringify), OO.stringifier && (yO = OO.stringifier), yO.stringify && (yO = yO.stringify);
          let LO = new EO(yO, this.result.root, this.result.opts).generate();
          return this.result.css = LO[0], this.result.map = LO[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let OO of this.plugins) {
            if (VO(this.runOnRoot(OO))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let yO = this.result.root;
            for (; !yO[OO];) yO[OO] = !0, this.walkSync(yO);
            if (this.listeners.OnceExit)
              if ("document" === yO.type)
                for (let OO of yO.nodes) this.visitSync(this.listeners.OnceExit, OO);
              else this.visitSync(this.listeners.OnceExit, yO)
          }
          return this.result
        }
        then(OO, yO) {
          return this.async().then(OO, yO)
        }
        toString() {
          return this.css
        }
        visitSync(OO, yO) {
          for (let [kO, LO] of OO) {
            let OO;
            this.result.lastPlugin = kO;
            try {
              OO = LO(yO, this.helpers)
            } catch (EO) {
              throw this.handleError(EO, yO.proxyOf)
            }
            if ("root" !== yO.type && "document" !== yO.type && !yO.parent) return !0;
            if (VO(OO)) throw this.getAsyncError()
          }
        }
        visitTick(yO) {
          let EO = yO[yO.length - 1],
            {
              node: kO,
              visitors: LO
            } = EO;
          if ("root" !== kO.type && "document" !== kO.type && !kO.parent) return void yO.pop();
          if (LO.length > 0 && EO.visitorIndex < LO.length) {
            let [OO, yO] = LO[EO.visitorIndex];
            EO.visitorIndex += 1, EO.visitorIndex === LO.length && (EO.visitors = [], EO.visitorIndex = 0), this.result.lastPlugin = OO;
            try {
              return yO(kO.toProxy(), this.helpers)
            } catch (nO) {
              throw this.handleError(nO, kO)
            }
          }
          if (0 !== EO.iterator) {
            let LO, zO = EO.iterator;
            for (; LO = kO.nodes[kO.indexes[zO]];)
              if (kO.indexes[zO] += 1, !LO[OO]) return LO[OO] = !0, void yO.push(gO(LO));
            EO.iterator = 0, delete kO.indexes[zO]
          }
          let zO = EO.events;
          for (; EO.eventIndex < zO.length;) {
            let yO = zO[EO.eventIndex];
            if (EO.eventIndex += 1, 0 === yO) return void(kO.nodes && kO.nodes.length && (kO[OO] = !0, EO.iterator = kO.getIterator()));
            if (this.listeners[yO]) return void(EO.visitors = this.listeners[yO])
          }
          yO.pop()
        }
        walkSync(yO) {
          yO[OO] = !0;
          let EO = tO(yO);
          for (let kO of EO)
            if (0 === kO) yO.nodes && yO.each((yO => {
              yO[OO] || this.walkSync(yO)
            }));
            else {
              let OO = this.listeners[kO];
              if (OO && this.visitSync(OO, yO.toProxy())) return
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
      return DO.registerPostcss = OO => {
        bO = OO
      }, hL = DO, DO.default = DO, BO.registerLazyResult(DO), zO.registerLazyResult(DO), hL
    }

    function CL() {
      if (bL) return wL;
      bL = 1;
      let OO = function() {
          if (gL) return tL;
          gL = 1;
          let OO = jL(),
            yO = GL(),
            EO = (lL(), XL());
          const kO = uL();
          class LO {
            constructor(EO, LO, zO) {
              let nO;
              LO = LO.toString(), this.stringified = !1, this._processor = EO, this._css = LO, this._opts = zO, this._map = void 0;
              let dO = yO;
              this.result = new kO(this._processor, nO, this._opts), this.result.css = LO;
              let BO = this;
              Object.defineProperty(this.result, "root", {
                get: () => BO.root
              });
              let HO = new OO(dO, nO, this._opts, LO);
              if (HO.isMap()) {
                let [OO, yO] = HO.generate();
                OO && (this.result.css = OO), yO && (this.result.map = yO)
              } else HO.clearAnnotation(), this.result.css = HO.css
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
            then(OO, yO) {
              return this.async().then(OO, yO)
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
              let OO, yO = EO;
              try {
                OO = yO(this._css, this._opts)
              } catch (kO) {
                this.error = kO
              }
              if (this.error) throw this.error;
              return this._root = OO, OO
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return tL = LO, LO.default = LO, tL
        }(),
        yO = aL(),
        EO = iL(),
        kO = xL();
      class LO {
        constructor() {
          let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(OO)
        }
        normalize(OO) {
          let yO = [];
          for (let EO of OO)
            if (!0 === EO.postcss ? EO = EO() : EO.postcss && (EO = EO.postcss), "object" === typeof EO && Array.isArray(EO.plugins)) yO = yO.concat(EO.plugins);
            else if ("object" === typeof EO && EO.postcssPlugin) yO.push(EO);
          else if ("function" === typeof EO) yO.push(EO);
          else {
            if ("object" !== typeof EO || !EO.parse && !EO.stringify) throw new Error(EO + " is not a PostCSS plugin")
          }
          return yO
        }
        process(EO) {
          let kO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kO.parser || kO.stringifier || kO.syntax ? new yO(this, EO, kO) : new OO(this, EO, kO)
        }
        use(OO) {
          return this.plugins = this.plugins.concat(this.normalize([OO])), this
        }
      }
      return wL = LO, LO.default = LO, kO.registerProcessor(LO), EO.registerProcessor(LO), wL
    }
    const PL = Qk(function() {
      if (KL) return RL;
      KL = 1;
      let OO = Uk(),
        yO = vL(),
        EO = aL(),
        kO = oL(),
        LO = CL(),
        zO = GL(),
        nO = function() {
          if (UL) return DL;
          UL = 1;
          let OO = vL(),
            yO = pL(),
            EO = sL(),
            kO = qL(),
            LO = mL(),
            zO = xL(),
            nO = IL();

          function dO(BO, HO) {
            if (Array.isArray(BO)) return BO.map((OO => dO(OO)));
            let {
              inputs: QO,
              ...hO
            } = BO;
            if (QO) {
              HO = [];
              for (let OO of QO) {
                let EO = {
                  ...OO,
                  __proto__: LO.prototype
                };
                EO.map && (EO.map = {
                  ...EO.map,
                  __proto__: yO.prototype
                }), HO.push(EO)
              }
            }
            if (hO.nodes && (hO.nodes = BO.nodes.map((OO => dO(OO, HO)))), hO.source) {
              let {
                inputId: OO,
                ...yO
              } = hO.source;
              hO.source = yO, null != OO && (hO.source.input = HO[OO])
            }
            if ("root" === hO.type) return new zO(hO);
            if ("decl" === hO.type) return new OO(hO);
            if ("rule" === hO.type) return new nO(hO);
            if ("comment" === hO.type) return new EO(hO);
            if ("atrule" === hO.type) return new kO(hO);
            throw new Error("Unknown node type: " + BO.type)
          }
          return DL = dO, dO.default = dO, DL
        }(),
        dO = iL(),
        BO = TL(),
        HO = sL(),
        QO = qL(),
        hO = uL(),
        VO = mL(),
        tO = XL(),
        gO = NL(),
        wO = IL(),
        bO = xL(),
        DO = ZL();

      function UO() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        return 1 === yO.length && Array.isArray(yO[0]) && (yO = yO[0]), new LO(yO)
      }
      return UO.plugin = function(OO, yO) {
        let EO, kO = !1;

        function zO() {
          console && console.warn && !kO && (kO = !0, console.warn(OO + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let EO = yO(...arguments);
          return EO.postcssPlugin = OO, EO.postcssVersion = (new LO).version, EO
        }
        return Object.defineProperty(zO, "postcss", {
          get: () => (EO || (EO = zO()), EO)
        }), zO.process = function(OO, yO, EO) {
          return UO([zO(EO)]).process(OO, yO)
        }, zO
      }, UO.stringify = zO, UO.parse = tO, UO.fromJSON = nO, UO.list = gO, UO.comment = OO => new HO(OO), UO.atRule = OO => new QO(OO), UO.decl = OO => new yO(OO), UO.rule = OO => new wO(OO), UO.root = OO => new bO(OO), UO.document = OO => new dO(OO), UO.CssSyntaxError = OO, UO.Declaration = yO, UO.dLO = kO, UO.Processor = LO, UO.Document = dO, UO.Comment = HO, UO.Warning = BO, UO.AtRule = QO, UO.Result = hO, UO.Input = VO, UO.Rule = wO, UO.Root = bO, UO.Node = DO, EO.registerPostcss(UO), RL = UO, UO.default = UO, RL
    }());
    PL.stringify, PL.fromJSON, PL.plugin, PL.parse, PL.list, PL.document, PL.comment, PL.atRule, PL.rule, PL.decl, PL.root, PL.CssSyntaxError, PL.Declaration, PL.dLO, PL.Processor, PL.Document, PL.Comment, PL.Warning, PL.AtRule, PL.Result, PL.Input, PL.Rule, PL.Root, PL.Node;
    var rL = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(rL || {});

    function WL(OO) {
      const yO = [];
      for (const EO in OO) {
        const kO = OO[EO];
        if ("string" !== typeof kO) continue;
        const LO = Oz(EO);
        yO.push(`${LO}: ${kO};`)
      }
      return yO.join(" ")
    }
    const AL = /-([a-z])/g,
      eL = /^--[a-zA-Z0-9-]+$/,
      SL = OO => eL.test(OO) ? OO : OO.replace(AL, ((OO, yO) => yO ? yO.toUpperCase() : "")),
      ML = /\B([A-Z])/g,
      Oz = OO => OO.replace(ML, "-$1").toLowerCase();
    class yz {
      constructor() {
        nk(this, "parentElement", null), nk(this, "parentNode", null), nk(this, "ownerDocument"), nk(this, "firstChild", null), nk(this, "lastChild", null), nk(this, "previousSibling", null), nk(this, "nextSibling", null), nk(this, "ELEMENT_NODE", 1), nk(this, "TEXT_NODE", 3), nk(this, "nodeType"), nk(this, "nodeName"), nk(this, "RRNodeType")
      }
      get childNodes() {
        const OO = [];
        let yO = this.firstChild;
        for (; yO;) OO.push(yO), yO = yO.nextSibling;
        return OO
      }
      contains(OO) {
        if (!(OO instanceof yz)) return !1;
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
      insertBefore(OO, yO) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(OO) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Ez extends yz {
      constructor() {
        for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
        super(yO), nk(this, "nodeType", 9), nk(this, "nodeName", "#document"), nk(this, "compatMode", "CSS1Compat"), nk(this, "RRNodeType", rL.Document), nk(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((OO => OO.RRNodeType === rL.Element && "HTML" === OO.tagName)) || null
      }
      get body() {
        var OO;
        return (null == (OO = this.documentElement) ? void 0 : OO.childNodes.find((OO => OO.RRNodeType === rL.Element && "BODY" === OO.tagName))) || null
      }
      get head() {
        var OO;
        return (null == (OO = this.documentElement) ? void 0 : OO.childNodes.find((OO => OO.RRNodeType === rL.Element && "HEAD" === OO.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(OO) {
        const yO = OO.RRNodeType;
        if ((yO === rL.Element || yO === rL.DocumentType) && this.childNodes.some((OO => OO.RRNodeType === yO))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${yO===rL.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const EO = hz(this, OO);
        return EO.parentElement = null, EO
      }
      insertBefore(OO, yO) {
        const EO = OO.RRNodeType;
        if ((EO === rL.Element || EO === rL.DocumentType) && this.childNodes.some((OO => OO.RRNodeType === EO))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${EO===rL.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const kO = Vz(this, OO, yO);
        return kO.parentElement = null, kO
      }
      removeChild(OO) {
        return tz(this, OO)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(OO) {
        let yO;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === OO ? yO = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === OO && (yO = "-//W3C//DTD HTML 4.0 Transitional//EN"), yO) {
          const OO = this.createDocumentType("html", yO, "");
          this.open(), this.appendChild(OO)
        }
      }
      createDocument(OO, yO, EO) {
        return new Ez
      }
      createDocumentType(OO, yO, EO) {
        const kO = new kz(OO, yO, EO);
        return kO.ownerDocument = this, kO
      }
      createElement(OO) {
        const yO = new Lz(OO);
        return yO.ownerDocument = this, yO
      }
      createElementNS(OO, yO) {
        return this.createElement(yO)
      }
      createTextNode(OO) {
        const yO = new dz(OO);
        return yO.ownerDocument = this, yO
      }
      createComment(OO) {
        const yO = new Bz(OO);
        return yO.ownerDocument = this, yO
      }
      createCDATASection(OO) {
        const yO = new Hz(OO);
        return yO.ownerDocument = this, yO
      }
      toString() {
        return "RRDocument"
      }
    }
    class kz extends yz {
      constructor(OO, yO, EO) {
        super(), nk(this, "nodeType", 10), nk(this, "RRNodeType", rL.DocumentType), nk(this, "name"), nk(this, "publicId"), nk(this, "systemId"), nk(this, "textContent", null), this.name = OO, this.publicId = yO, this.systemId = EO, this.nodeName = OO
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Lz extends yz {
      constructor(OO) {
        super(), nk(this, "nodeType", 1), nk(this, "RRNodeType", rL.Element), nk(this, "tagName"), nk(this, "attributes", {}), nk(this, "shadowRoot", null), nk(this, "scrollLeft"), nk(this, "scrollTop"), this.tagName = OO.toUpperCase(), this.nodeName = OO.toUpperCase()
      }
      get textContent() {
        let OO = "";
        return this.childNodes.forEach((yO => OO += yO.textContent)), OO
      }
      set textContent(OO) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(OO))
      }
      get classList() {
        return new Qz(this.attributes.class, (OO => {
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
            const yO = {},
              EO = /:(.+)/;
            return OO.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(OO) {
              if (OO) {
                const kO = OO.split(EO);
                kO.length > 1 && (yO[SL(kO[0].trim())] = kO[1].trim())
              }
            })), yO
          }(this.attributes.style) : {},
          yO = /\B([A-Z])/g;
        return OO.setProperty = (EO, kO, LO) => {
          if (yO.test(EO)) return;
          const zO = SL(EO);
          kO ? OO[zO] = kO : delete OO[zO], "important" === LO && (OO[zO] += " !important"), this.attributes.style = WL(OO)
        }, OO.removeProperty = EO => {
          if (yO.test(EO)) return "";
          const kO = SL(EO),
            LO = OO[kO] || "";
          return delete OO[kO], this.attributes.style = WL(OO), LO
        }, OO
      }
      getAttribute(OO) {
        return void 0 === this.attributes[OO] ? null : this.attributes[OO]
      }
      setAttribute(OO, yO) {
        this.attributes[OO] = yO
      }
      setAttributeNS(OO, yO, EO) {
        this.setAttribute(yO, EO)
      }
      removeAttribute(OO) {
        delete this.attributes[OO]
      }
      appendChild(OO) {
        return hz(this, OO)
      }
      insertBefore(OO, yO) {
        return Vz(this, OO, yO)
      }
      removeChild(OO) {
        return tz(this, OO)
      }
      attachShadow(OO) {
        const yO = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = yO, yO
      }
      dispatchEvent(OO) {
        return !0
      }
      toString() {
        let OO = "";
        for (const yO in this.attributes) OO += `${yO}="${this.attributes[yO]}" `;
        return `${this.tagName} ${OO}`
      }
    }
    class zz extends Lz {
      constructor() {
        super(...arguments), nk(this, "currentTime"), nk(this, "volume"), nk(this, "paused"), nk(this, "muted"), nk(this, "playbackRate"), nk(this, "loop")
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
    class nz extends Lz {
      constructor() {
        super(...arguments), nk(this, "tagName", "DIALOG"), nk(this, "nodeName", "DIALOG")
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
    class dz extends yz {
      constructor(OO) {
        super(), nk(this, "nodeType", 3), nk(this, "nodeName", "#text"), nk(this, "RRNodeType", rL.Text), nk(this, "data"), this.data = OO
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
    class Bz extends yz {
      constructor(OO) {
        super(), nk(this, "nodeType", 8), nk(this, "nodeName", "#comment"), nk(this, "RRNodeType", rL.Comment), nk(this, "data"), this.data = OO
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
    class Hz extends yz {
      constructor(OO) {
        super(), nk(this, "nodeName", "#cdata-section"), nk(this, "nodeType", 4), nk(this, "RRNodeType", rL.CDATA), nk(this, "data"), this.data = OO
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
    class Qz {
      constructor(OO, yO) {
        var EO = this;
        if (nk(this, "onChange"), nk(this, "classes", []), nk(this, "add", (function() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            for (const LO of yO) {
              const OO = String(LO);
              EO.classes.indexOf(OO) >= 0 || EO.classes.push(OO)
            }
            EO.onChange && EO.onChange(EO.classes.join(" "))
          })), nk(this, "remove", (function() {
            for (var OO = arguments.length, yO = new Array(OO), kO = 0; kO < OO; kO++) yO[kO] = arguments[kO];
            EO.classes = EO.classes.filter((OO => -1 === yO.indexOf(OO))), EO.onChange && EO.onChange(EO.classes.join(" "))
          })), OO) {
          const yO = OO.trim().split(/\s+/);
          this.classes.push(...yO)
        }
        this.onChange = yO
      }
    }

    function hz(OO, yO) {
      return yO.parentNode && yO.parentNode.removeChild(yO), OO.lastChild ? (OO.lastChild.nextSibling = yO, yO.previousSibling = OO.lastChild) : (OO.firstChild = yO, yO.previousSibling = null), OO.lastChild = yO, yO.nextSibling = null, yO.parentNode = OO, yO.parentElement = OO, yO.ownerDocument = OO.ownerDocument, yO
    }

    function Vz(OO, yO, EO) {
      if (!EO) return hz(OO, yO);
      if (EO.parentNode !== OO) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return yO === EO || (yO.parentNode && yO.parentNode.removeChild(yO), yO.previousSibling = EO.previousSibling, EO.previousSibling = yO, yO.nextSibling = EO, yO.previousSibling ? yO.previousSibling.nextSibling = yO : OO.firstChild = yO, yO.parentElement = OO, yO.parentNode = OO, yO.ownerDocument = OO.ownerDocument), yO
    }

    function tz(OO, yO) {
      if (yO.parentNode !== OO) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return yO.previousSibling ? yO.previousSibling.nextSibling = yO.nextSibling : OO.firstChild = yO.nextSibling, yO.nextSibling ? yO.nextSibling.previousSibling = yO.previousSibling : OO.lastChild = yO.previousSibling, yO.previousSibling = null, yO.nextSibling = null, yO.parentElement = null, yO.parentNode = null, yO
    }
    var gz = (OO => (OO[OO.PLACEHOLDER = 0] = "PLACEHOLDER", OO[OO.ELEMENT_NODE = 1] = "ELEMENT_NODE", OO[OO.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", OO[OO.TEXT_NODE = 3] = "TEXT_NODE", OO[OO.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", OO[OO.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", OO[OO.ENTITY_NODE = 6] = "ENTITY_NODE", OO[OO.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", OO[OO.COMMENT_NODE = 8] = "COMMENT_NODE", OO[OO.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", OO[OO.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", OO[OO.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", OO))(gz || {});
    const wz = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      bz = {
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
    let Dz = null;

    function Uz(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : yO.mirror || yO.ownerDocument.mirror;
      OO = function(OO, yO, EO, kO) {
          var LO;
          EO.afterAppend && !Dz && (Dz = new WeakSet, setTimeout((() => {
            Dz = null
          }), 0));
          if (!cz(OO, yO)) {
            const zO = Kz(yO, EO.mirror, kO);
            null == (LO = OO.parentNode) || LO.replaceChild(zO, OO), OO = zO
          }
          switch (yO.RRNodeType) {
            case rL.Document:
              if (!Fz(OO, yO, EO.mirror, kO)) {
                const LO = kO.getMeta(yO);
                LO && (EO.mirror.removeNodeFromMap(OO), OO.close(), OO.open(), EO.mirror.add(OO, LO), null == Dz || Dz.add(OO))
              }
              break;
            case rL.Element: {
              const LO = OO,
                zO = yO;
              switch (zO.tagName) {
                case "IFRAME": {
                  const LO = OO.contentDocument;
                  if (!LO) break;
                  Uz(LO, yO.contentDocument, EO, kO);
                  break
                }
              }
              zO.shadowRoot && (LO.shadowRoot || LO.attachShadow({
                  mode: "open"
                }), Rz(LO.shadowRoot, zO.shadowRoot, EO, kO)),
                function(OO, yO, EO) {
                  const kO = OO.attributes,
                    LO = yO.attributes;
                  for (const nO in LO) {
                    const kO = LO[nO],
                      dO = EO.getMeta(yO);
                    if ((null == dO ? void 0 : dO.isSVG) && wz[nO]) OO.setAttributeNS(wz[nO], nO, kO);
                    else if ("CANVAS" === yO.tagName && "rr_dataURL" === nO) {
                      const yO = document.createElement("img");
                      yO.src = kO, yO.onload = () => {
                        const EO = OO.getContext("2d");
                        EO && EO.drawImage(yO, 0, 0, yO.width, yO.height)
                      }
                    } else {
                      if ("IFRAME" === yO.tagName && "srcdoc" === nO) continue;
                      try {
                        OO.setAttribute(nO, kO)
                      } catch (zO) {
                        console.warn(zO)
                      }
                    }
                  }
                  for (const {
                      name: nO
                    }
                    of Array.from(kO)) nO in LO || OO.removeAttribute(nO);
                  yO.scrollLeft && (OO.scrollLeft = yO.scrollLeft), yO.scrollTop && (OO.scrollTop = yO.scrollTop)
                }(LO, zO, kO);
              break
            }
          }
          return OO
        }(OO, yO, EO, kO), Rz(OO, yO, EO, kO),
        function(OO, yO, EO) {
          var kO;
          switch (yO.RRNodeType) {
            case rL.Document: {
              const OO = yO.scrollData;
              OO && EO.applyScroll(OO, !0);
              break
            }
            case rL.Element: {
              const kO = OO,
                zO = yO;
              switch (zO.scrollData && EO.applyScroll(zO.scrollData, !0), zO.inputData && EO.applyInput(zO.inputData), zO.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const yO = OO,
                    EO = zO;
                  void 0 !== EO.paused && (EO.paused ? yO.pause() : yO.play()), void 0 !== EO.muted && (yO.muted = EO.muted), void 0 !== EO.volume && (yO.volume = EO.volume), void 0 !== EO.currentTime && (yO.currentTime = EO.currentTime), void 0 !== EO.playbackRate && (yO.playbackRate = EO.playbackRate), void 0 !== EO.loop && (yO.loop = EO.loop);
                  break
                }
                case "CANVAS": {
                  const LO = yO;
                  if (null !== LO.rr_dataURL) {
                    const OO = document.createElement("img");
                    OO.onload = () => {
                      const yO = kO.getContext("2d");
                      yO && yO.drawImage(OO, 0, 0, OO.width, OO.height)
                    }, OO.src = LO.rr_dataURL
                  }
                  LO.canvasMutations.forEach((yO => EO.applyCanvas(yO.event, yO.mutation, OO)));
                  break
                }
                case "STYLE": {
                  const OO = kO.sheet;
                  OO && yO.rules.forEach((yO => EO.applyStyleSheetMutation(yO, OO)));
                  break
                }
                case "DIALOG": {
                  const OO = kO,
                    yO = zO,
                    EO = OO.open,
                    nO = OO.matches("dialog:modal"),
                    dO = yO.open,
                    BO = yO.isModal,
                    HO = nO !== BO,
                    QO = EO !== dO;
                  if ((HO || EO && QO) && OO.close(), dO && (QO || HO)) try {
                    BO ? OO.showModal() : OO.show()
                  } catch (LO) {
                    console.warn(LO)
                  }
                  break
                }
              }
              break
            }
            case rL.Text:
            case rL.Comment:
            case rL.CDATA:
              OO.textContent !== yO.data && (OO.textContent = yO.data)
          }(null == Dz ? void 0 : Dz.has(OO)) && (Dz.delete(OO), null == (kO = EO.afterAppend) || kO.call(EO, OO, EO.mirror.getId(OO)))
        }(OO, yO, EO)
    }

    function Rz(OO, yO, EO, kO) {
      const LO = Array.from(OO.childNodes),
        zO = yO.childNodes;
      if (0 === LO.length && 0 === zO.length) return;
      let nO, dO, BO = 0,
        HO = LO.length - 1,
        QO = 0,
        hO = zO.length - 1,
        VO = LO[BO],
        tO = LO[HO],
        gO = zO[QO],
        wO = zO[hO];
      for (; BO <= HO && QO <= hO;)
        if (void 0 === VO) VO = LO[++BO];
        else if (void 0 === tO) tO = LO[--HO];
      else if (Fz(VO, gO, EO.mirror, kO)) VO = LO[++BO], gO = zO[++QO];
      else if (Fz(tO, wO, EO.mirror, kO)) tO = LO[--HO], wO = zO[--hO];
      else if (Fz(VO, wO, EO.mirror, kO)) {
        try {
          OO.insertBefore(VO, tO.nextSibling)
        } catch (UO) {
          console.warn(UO)
        }
        VO = LO[++BO], wO = zO[--hO]
      } else if (Fz(tO, gO, EO.mirror, kO)) {
        try {
          OO.insertBefore(tO, VO)
        } catch (UO) {
          console.warn(UO)
        }
        tO = LO[--HO], gO = zO[++QO]
      } else {
        if (!nO) {
          nO = {};
          for (let OO = BO; OO <= HO; OO++) {
            const yO = LO[OO];
            yO && EO.mirror.hasNode(yO) && (nO[EO.mirror.getId(yO)] = OO)
          }
        }
        dO = nO[kO.getId(gO)];
        const yO = LO[dO];
        if (void 0 !== dO && yO && Fz(yO, gO, EO.mirror, kO)) {
          try {
            OO.insertBefore(yO, VO)
          } catch (UO) {
            console.warn(UO)
          }
          LO[dO] = void 0
        } else {
          const yO = Kz(gO, EO.mirror, kO);
          "#document" === OO.nodeName && VO && (yO.nodeType === yO.DOCUMENT_TYPE_NODE && VO.nodeType === VO.DOCUMENT_TYPE_NODE || yO.nodeType === yO.ELEMENT_NODE && VO.nodeType === VO.ELEMENT_NODE) && (OO.removeChild(VO), EO.mirror.removeNodeFromMap(VO), VO = LO[++BO]);
          try {
            OO.insertBefore(yO, VO || null)
          } catch (UO) {
            console.warn(UO)
          }
        }
        gO = zO[++QO]
      }
      if (BO > HO) {
        const yO = zO[hO + 1];
        let LO = null;
        for (yO && (LO = EO.mirror.mN(kO.getId(yO))); QO <= hO; ++QO) {
          const yO = Kz(zO[QO], EO.mirror, kO);
          try {
            OO.insertBefore(yO, LO)
          } catch (UO) {
            console.warn(UO)
          }
        }
      } else if (QO > hO)
        for (; BO <= HO; BO++) {
          const yO = LO[BO];
          if (yO && yO.parentNode === OO) try {
            OO.removeChild(yO), EO.mirror.removeNodeFromMap(yO)
          } catch (UO) {
            console.warn(UO)
          }
        }
      let bO = OO.firstChild,
        DO = yO.firstChild;
      for (; null !== bO && null !== DO;) Uz(bO, DO, EO, kO), bO = bO.nextSibling, DO = DO.nextSibling
    }

    function Kz(OO, yO, EO) {
      const kO = EO.getId(OO),
        LO = EO.getMeta(OO);
      let zO = null;
      if (kO > -1 && (zO = yO.mN(kO)), null !== zO && cz(zO, OO)) return zO;
      switch (OO.RRNodeType) {
        case rL.Document:
          zO = new Document;
          break;
        case rL.DocumentType:
          zO = document.implementation.createDocumentType(OO.name, OO.publicId, OO.systemId);
          break;
        case rL.Element: {
          let yO = OO.tagName.toLowerCase();
          yO = bz[yO] || yO, zO = LO && "isSVG" in LO && (null == LO ? void 0 : LO.isSVG) ? document.createElementNS(wz.svg, yO) : document.createElement(OO.tagName);
          break
        }
        case rL.Text:
          zO = document.createTextNode(OO.data);
          break;
        case rL.Comment:
          zO = document.createComment(OO.data);
          break;
        case rL.CDATA:
          zO = document.createCDATASection(OO.data)
      }
      LO && yO.add(zO, {
        ...LO
      });
      try {
        null == Dz || Dz.add(zO)
      } catch (nO) {}
      return zO
    }

    function cz(OO, yO) {
      return OO.nodeType === yO.nodeType && (OO.nodeType !== OO.ELEMENT_NODE || OO.tagName.toUpperCase() === yO.tagName)
    }

    function Fz(OO, yO, EO, kO) {
      const LO = EO.getId(OO),
        zO = kO.getId(yO);
      return -1 !== LO && LO === zO && cz(OO, yO)
    }
    class fz extends Ez {
      constructor(OO) {
        super(), nk(this, "UNSERIALIZED_STARTING_ID", -2), nk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), nk(this, "mirror", new uz), nk(this, "scrollData", null), OO && (this.mirror = OO)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(OO, yO, EO) {
        return new fz
      }
      createDocumentType(OO, yO, EO) {
        const kO = new Gz(OO, yO, EO);
        return kO.ownerDocument = this, kO
      }
      createElement(OO) {
        const yO = OO.toUpperCase();
        let EO;
        switch (yO) {
          case "AUDIO":
          case "VIDEO":
            EO = new vz(yO);
            break;
          case "IFRAME":
            EO = new jz(yO, this.mirror);
            break;
          case "CANVAS":
            EO = new pz(yO);
            break;
          case "STYLE":
            EO = new mz(yO);
            break;
          case "DIALOG":
            EO = new Jz(yO);
            break;
          default:
            EO = new Zz(yO)
        }
        return EO.ownerDocument = this, EO
      }
      createComment(OO) {
        const yO = new oz(OO);
        return yO.ownerDocument = this, yO
      }
      createCDATASection(OO) {
        const yO = new iz(OO);
        return yO.ownerDocument = this, yO
      }
      createTextNode(OO) {
        const yO = new sz(OO);
        return yO.ownerDocument = this, yO
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Gz = kz;
    class Zz extends Lz {
      constructor() {
        super(...arguments), nk(this, "inputData", null), nk(this, "scrollData", null)
      }
    }
    class vz extends zz {}
    class Jz extends nz {}
    class pz extends Zz {
      constructor() {
        super(...arguments), nk(this, "rr_dataURL", null), nk(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class mz extends Zz {
      constructor() {
        super(...arguments), nk(this, "rules", [])
      }
    }
    class jz extends Zz {
      constructor(OO, yO) {
        super(OO), nk(this, "contentDocument", new fz), this.contentDocument.mirror = yO
      }
    }
    const sz = dz,
      oz = Bz,
      iz = Hz;

    function lz(OO, yO, EO, kO) {
      let LO;
      switch (OO.nodeType) {
        case gz.DOCUMENT_NODE:
          kO && "IFRAME" === kO.nodeName ? LO = kO.contentDocument : (LO = yO, LO.compatMode = OO.compatMode);
          break;
        case gz.DOCUMENT_TYPE_NODE: {
          const EO = OO;
          LO = yO.createDocumentType(EO.name, EO.publicId, EO.systemId);
          break
        }
        case gz.ELEMENT_NODE: {
          const EO = OO,
            kO = (zO = EO) instanceof HTMLFormElement ? "FORM" : zO.tagName.toUpperCase();
          LO = yO.createElement(kO);
          const nO = LO;
          for (const {
              name: OO,
              value: yO
            }
            of Array.from(EO.attributes)) nO.attributes[OO] = yO;
          EO.scrollLeft && (nO.scrollLeft = EO.scrollLeft), EO.scrollTop && (nO.scrollTop = EO.scrollTop);
          break
        }
        case gz.TEXT_NODE:
          LO = yO.createTextNode(OO.textContent || "");
          break;
        case gz.CDATA_SECTION_NODE:
          LO = yO.createCDATASection(OO.data);
          break;
        case gz.COMMENT_NODE:
          LO = yO.createComment(OO.textContent || "");
          break;
        case gz.DOCUMENT_FRAGMENT_NODE:
          LO = kO.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var zO;
      let nO = EO.getMeta(OO);
      return yO instanceof fz && (nO || (nO = qz(LO, yO.unserializedId), EO.add(OO, nO)), yO.mirror.add(LO, {
        ...nO
      })), LO
    }

    function Tz(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Hk,
        EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new fz;
      return function OO(kO, LO) {
        const zO = lz(kO, EO, yO, LO);
        if (null !== zO)
          if ("IFRAME" !== (null == LO ? void 0 : LO.nodeName) && kO.nodeType !== gz.DOCUMENT_FRAGMENT_NODE && (null == LO || LO.appendChild(zO), zO.parentNode = LO, zO.parentElement = LO), "IFRAME" === kO.nodeName) {
            const yO = kO.contentDocument;
            yO && OO(yO, zO)
          } else kO.nodeType !== gz.DOCUMENT_NODE && kO.nodeType !== gz.ELEMENT_NODE && kO.nodeType !== gz.DOCUMENT_FRAGMENT_NODE || (kO.nodeType === gz.ELEMENT_NODE && kO.shadowRoot && OO(kO.shadowRoot, zO), kO.childNodes.forEach((yO => OO(yO, zO))))
      }(OO, null), EO
    }
    class uz {
      constructor() {
        nk(this, "idNodeMap", new Map), nk(this, "nodeMetaMap", new WeakMap)
      }
      getId(OO) {
        var yO;
        if (!OO) return -1;
        return (null == (yO = this.getMeta(OO)) ? void 0 : yO.id) ?? -1
      }
      mN(OO) {
        return this.idNodeMap.get(OO) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(OO) {
        return this.nodeMetaMap.get(OO) || null
      }
      removeNodeFromMap(OO) {
        const yO = this.getId(OO);
        this.idNodeMap.delete(yO), OO.childNodes && OO.childNodes.forEach((OO => this.removeNodeFromMap(OO)))
      }
      has(OO) {
        return this.idNodeMap.has(OO)
      }
      hasNode(OO) {
        return this.nodeMetaMap.has(OO)
      }
      add(OO, yO) {
        const EO = yO.id;
        this.idNodeMap.set(EO, OO), this.nodeMetaMap.set(OO, yO)
      }
      replace(OO, yO) {
        const EO = this.mN(OO);
        if (EO) {
          const OO = this.nodeMetaMap.get(EO);
          OO && this.nodeMetaMap.set(yO, OO)
        }
        this.idNodeMap.set(OO, yO)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function qz(OO, yO) {
      switch (OO.RRNodeType) {
        case rL.Document:
          return {
            id: yO, type: OO.RRNodeType, childNodes: []
          };
        case rL.DocumentType: {
          const EO = OO;
          return {
            id: yO,
            type: OO.RRNodeType,
            name: EO.name,
            publicId: EO.publicId,
            systemId: EO.systemId
          }
        }
        case rL.Element:
          return {
            id: yO, type: OO.RRNodeType, tagName: OO.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case rL.Text:
        case rL.Comment:
          return {
            id: yO, type: OO.RRNodeType, textContent: OO.textContent || ""
          };
        case rL.CDATA:
          return {
            id: yO, type: OO.RRNodeType, textContent: ""
          }
      }
    }
    const xz = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Nz = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Iz = {},
      Yz = {};

    function Xz(OO) {
      if (Iz[OO]) return Iz[OO];
      const yO = globalThis[OO],
        EO = yO.prototype,
        kO = OO in xz ? xz[OO] : void 0,
        LO = Boolean(kO && kO.every((OO => {
          var yO, kO;
          return Boolean(null == (kO = null == (yO = Object.getOwnPropertyDescriptor(EO, OO)) ? void 0 : yO.get) ? void 0 : kO.toString().includes("[native code]"))
        }))),
        zO = OO in Nz ? Nz[OO] : void 0,
        nO = Boolean(zO && zO.every((OO => {
          var yO;
          return "function" === typeof EO[OO] && (null == (yO = EO[OO]) ? void 0 : yO.toString().includes("[native code]"))
        })));
      if (LO && nO && !globalThis.Zone) return Iz[OO] = yO.prototype, yO.prototype;
      try {
        const kO = document.createElement("iframe");
        kO.style.display = "none", document.body.appendChild(kO);
        const LO = kO.contentWindow;
        if (!LO) return yO.prototype;
        const zO = LO[OO].prototype;
        if (!zO) return kO.remove(), EO;
        const nO = navigator.userAgent;
        return nO.includes("Safari") && !nO.includes("Chrome") ? (kO.classList.add("rr-block"), kO.setAttribute("__rrwebUntaintedMutationObserver", ""), Yz[OO] = () => kO.remove()) : kO.remove(), Iz[OO] = zO
      } catch {
        return EO
      }
    }
    const az = {};

    function Cz(OO, yO, EO) {
      var kO, LO;
      const zO = null == (kO = az[OO]) ? void 0 : kO[EO];
      if (zO) return zO.call(yO);
      const nO = Xz(OO),
        dO = null == (LO = Object.getOwnPropertyDescriptor(nO, EO)) ? void 0 : LO.get;
      return dO ? ((az[OO] || (az[OO] = {}))[EO] = dO, dO.call(yO)) : yO[EO]
    }
    const Pz = {};

    function rz(OO, yO, EO) {
      const kO = `${OO}.${String(EO)}`;
      if (Pz[kO]) return Pz[kO].bind(yO);
      const LO = Xz(OO)[EO];
      return "function" !== typeof LO ? yO[EO] : (Pz[kO] = LO, LO.bind(yO))
    }

    function Wz() {
      return [Xz("MutationObserver").constructor, Yz.MutationObserver ?? (() => {})]
    }
    let Az = Date.now;

    function ez(OO, yO, EO) {
      try {
        if (!(yO in OO)) return () => {};
        const kO = OO[yO],
          LO = EO(kO);
        return "function" === typeof LO && (LO.prototype = LO.prototype || {}, Object.defineProperties(LO, {
          __rrweb_original__: {
            enumerable: !1,
            value: kO
          }
        })), OO[yO] = LO, () => {
          OO[yO] = kO
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Az = () => (new Date).getTime());
    const Sz = {
      ownerDocument: function(OO) {
        return Cz("Node", OO, "ownerDocument")
      },
      childNodes: function(OO) {
        return Cz("Node", OO, "childNodes")
      },
      parentNode: function(OO) {
        return Cz("Node", OO, "parentNode")
      },
      parentElement: function(OO) {
        return Cz("Node", OO, "parentElement")
      },
      textContent: function(OO) {
        return Cz("Node", OO, "textContent")
      },
      firstChild: function(OO) {
        return Cz("Node", OO, "firstChild")
      },
      lastChild: function(OO) {
        return Cz("Node", OO, "lastChild")
      },
      nextSibling: function(OO) {
        return Cz("Node", OO, "nextSibling")
      },
      previousSibling: function(OO) {
        return Cz("Node", OO, "previousSibling")
      },
      contains: function(OO, yO) {
        return rz("Node", OO, "contains")(yO)
      },
      getRootNode: function(OO) {
        return rz("Node", OO, "getRootNode")()
      },
      host: function(OO) {
        return OO && "host" in OO ? Cz("ShadowRoot", OO, "host") : null
      },
      styleSheets: function(OO) {
        return OO.styleSheets
      },
      shadowRoot: function(OO) {
        return OO && "shadowRoot" in OO ? Cz("Element", OO, "shadowRoot") : null
      },
      querySelector: function(OO, yO) {
        return Cz("Element", OO, "querySelector")(yO)
      },
      querySelectorAll: function(OO, yO) {
        return Cz("Element", OO, "querySelectorAll")(yO)
      },
      nowTimestamp: Az,
      mutationObserverCtor: Wz,
      patch: ez
    };

    function Mz(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const kO = {
        capture: !0,
        passive: !0
      };
      return EO.addEventListener(OO, yO, kO), () => EO.removeEventListener(OO, yO, kO)
    }
    const On = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let yn = {
      map: {},
      getId: () => (console.error(On), -1),
      mN: () => (console.error(On), null),
      removeNodeFromMap() {
        console.error(On)
      },
      has: () => (console.error(On), !1),
      reset() {
        console.error(On)
      }
    };

    function En(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kO = null,
        LO = 0;
      return function() {
        for (var zO = arguments.length, nO = new Array(zO), dO = 0; dO < zO; dO++) nO[dO] = arguments[dO];
        const BO = Date.now();
        LO || !1 !== EO.leading || (LO = BO);
        const HO = yO - (BO - LO),
          QO = this;
        HO <= 0 || HO > yO ? (kO && (clearTimeout(kO), kO = null), LO = BO, OO.apply(QO, nO)) : kO || !1 === EO.trailing || (kO = setTimeout((() => {
          LO = !1 === EO.leading ? 0 : Date.now(), kO = null, OO.apply(QO, nO)
        }), HO))
      }
    }

    function kn(OO, yO, EO, kO) {
      let LO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const zO = LO.Object.getOwnPropertyDescriptor(OO, yO);
      return LO.Object.defineProperty(OO, yO, kO ? EO : {
        set(OO) {
          setTimeout((() => {
            EO.set.call(this, OO)
          }), 0), zO && zO.set && zO.set.call(this, OO)
        }
      }), () => kn(OO, yO, zO || {}, !0)
    }

    function Ln(OO) {
      var yO, EO, kO, LO;
      const zO = OO.document;
      return {
        left: zO.scrollingElement ? zO.scrollingElement.scrollLeft : void 0 !== OO.pageXOffset ? OO.pageXOffset : zO.documentElement.scrollLeft || (null == zO ? void 0 : zO.body) && (null == (yO = Sz.parentElement(zO.body)) ? void 0 : yO.scrollLeft) || (null == (EO = null == zO ? void 0 : zO.body) ? void 0 : EO.scrollLeft) || 0,
        top: zO.scrollingElement ? zO.scrollingElement.scrollTop : void 0 !== OO.pageYOffset ? OO.pageYOffset : (null == zO ? void 0 : zO.documentElement.scrollTop) || (null == zO ? void 0 : zO.body) && (null == (kO = Sz.parentElement(zO.body)) ? void 0 : kO.scrollTop) || (null == (LO = null == zO ? void 0 : zO.body) ? void 0 : LO.scrollTop) || 0
      }
    }

    function zn() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function nn() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function dn(OO) {
      if (!OO) return null;
      return OO.nodeType === OO.ELEMENT_NODE ? OO : Sz.parentElement(OO)
    }

    function Bn(OO, yO, EO, kO) {
      if (!OO) return !1;
      const LO = dn(OO);
      if (!LO) return !1;
      try {
        if ("string" === typeof yO) {
          if (LO.classList.contains(yO)) return !0;
          if (kO && null !== LO.closest("." + yO)) return !0
        } else if (ky(LO, yO, kO)) return !0
      } catch (zO) {}
      if (EO) {
        if (LO.matches(EO)) return !0;
        if (kO && null !== LO.closest(EO)) return !0
      }
      return !1
    }

    function Hn(OO, yO) {
      return -1 !== yO.getId(OO)
    }

    function Qn(OO, yO, EO) {
      return !("TITLE" !== OO.tagName || !EO.headTitleMutations) || -2 === yO.getId(OO)
    }

    function hn(OO, yO) {
      if (cO(OO)) return !1;
      const EO = yO.getId(OO);
      if (!yO.has(EO)) return !0;
      const kO = Sz.parentNode(OO);
      return (!kO || kO.nodeType !== OO.DOCUMENT_NODE) && (!kO || hn(kO, yO))
    }

    function Vn(OO) {
      return Boolean(OO.changedTouches)
    }

    function tn() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in OO && !OO.NodeList.prototype.forEach && (OO.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in OO && !OO.DOMTokenList.prototype.forEach && (OO.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function gn(OO) {
      const yO = {},
        EO = (OO, EO) => {
          const kO = {
            value: OO,
            parent: EO,
            children: []
          };
          return yO[OO.node.id] = kO, kO
        },
        kO = [];
      for (const LO of OO) {
        const {
          nextId: OO,
          parentId: zO
        } = LO;
        if (OO && OO in yO) {
          const zO = yO[OO];
          if (zO.parent) {
            const OO = zO.parent.children.indexOf(zO);
            zO.parent.children.splice(OO, 0, EO(LO, zO.parent))
          } else {
            const OO = kO.indexOf(zO);
            kO.splice(OO, 0, EO(LO, null))
          }
        } else if (zO in yO) {
          const OO = yO[zO];
          OO.children.push(EO(LO, OO))
        } else kO.push(EO(LO, null))
      }
      return kO
    }

    function wn(OO, yO) {
      yO(OO.value);
      for (let EO = OO.children.length - 1; EO >= 0; EO--) wn(OO.children[EO], yO)
    }

    function bn(OO, yO) {
      return Boolean("IFRAME" === OO.nodeName && yO.getMeta(OO))
    }

    function Dn(OO, yO) {
      return Boolean("LINK" === OO.nodeName && OO.nodeType === OO.ELEMENT_NODE && OO.getAttribute && "stylesheet" === OO.getAttribute("rel") && yO.getMeta(OO))
    }

    function Un(OO, yO) {
      var EO, kO;
      const LO = null == (kO = null == (EO = OO.ownerDocument) ? void 0 : EO.defaultView) ? void 0 : kO.frameElement;
      if (!LO || LO === yO) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const zO = LO.getBoundingClientRect(),
        nO = Un(LO, yO),
        dO = zO.height / LO.clientHeight;
      return {
        x: zO.x * nO.relativeScale + nO.x,
        y: zO.y * nO.relativeScale + nO.y,
        relativeScale: dO,
        absoluteScale: nO.absoluteScale * dO
      }
    }

    function Rn(OO) {
      return !!OO && (OO instanceof yz && "shadowRoot" in OO ? Boolean(OO.shadowRoot) : Boolean(Sz.shadowRoot(OO)))
    }

    function Kn(OO, yO) {
      const EO = null == OO ? void 0 : OO[yO[0]];
      return EO ? 1 === yO.length ? EO : Kn(EO.cssRules, yO.slice(1)) : null
    }

    function cn(OO) {
      const yO = [...OO],
        EO = yO.pop();
      return {
        positions: yO,
        index: EO
      }
    }

    function Fn(OO) {
      const yO = new Set,
        EO = [];
      for (let kO = OO.length; kO--;) {
        const LO = OO[kO];
        yO.has(LO.id) || (EO.push(LO), yO.add(LO.id))
      }
      return EO
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (yn = new Proxy(yn, {
      get: (OO, yO, EO) => ("map" === yO && console.error(On), Reflect.get(OO, yO, EO))
    }));
    class fn {
      constructor() {
        zO(this, "id", 1), zO(this, "styleIDMap", new WeakMap), zO(this, "idStyleMap", new Map)
      }
      getId(OO) {
        return this.styleIDMap.get(OO) ?? -1
      }
      has(OO) {
        return this.styleIDMap.has(OO)
      }
      add(OO, yO) {
        if (this.has(OO)) return this.getId(OO);
        let EO;
        return EO = void 0 === yO ? this.id++ : yO, this.styleIDMap.set(OO, EO), this.idStyleMap.set(EO, OO), EO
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

    function Gn(OO) {
      var yO;
      let EO = null;
      return "getRootNode" in OO && (null == (yO = Sz.getRootNode(OO)) ? void 0 : yO.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Sz.host(Sz.getRootNode(OO)) && (EO = Sz.host(Sz.getRootNode(OO))), EO
    }

    function Zn(OO) {
      let yO, EO = OO;
      for (; yO = Gn(EO);) EO = yO;
      return EO
    }

    function vn(OO) {
      const yO = Sz.ownerDocument(OO);
      if (!yO) return !1;
      const EO = Zn(OO);
      return Sz.contains(yO, EO)
    }

    function Jn(OO) {
      const yO = Sz.ownerDocument(OO);
      return !!yO && (Sz.contains(yO, OO) || vn(OO))
    }
    Symbol.toStringTag;
    var pn = (OO => (OO[OO.DomContentLoaded = 0] = "DomContentLoaded", OO[OO.Load = 1] = "Load", OO[OO.FullSnapshot = 2] = "FullSnapshot", OO[OO.IncrementalSnapshot = 3] = "IncrementalSnapshot", OO[OO.Meta = 4] = "Meta", OO[OO.Custom = 5] = "Custom", OO[OO.Plugin = 6] = "Plugin", OO[OO.Asset = 7] = "Asset", OO))(pn || {}),
      mn = (OO => (OO[OO.Mutation = 0] = "Mutation", OO[OO.MouseMove = 1] = "MouseMove", OO[OO.MouseInteraction = 2] = "MouseInteraction", OO[OO.Scroll = 3] = "Scroll", OO[OO.ViewportResize = 4] = "ViewportResize", OO[OO.Input = 5] = "Input", OO[OO.TouchMove = 6] = "TouchMove", OO[OO.MediaInteraction = 7] = "MediaInteraction", OO[OO.StyleSheetRule = 8] = "StyleSheetRule", OO[OO.CanvasMutation = 9] = "CanvasMutation", OO[OO.Font = 10] = "Font", OO[OO.Log = 11] = "Log", OO[OO.Drag = 12] = "Drag", OO[OO.StyleDeclaration = 13] = "StyleDeclaration", OO[OO.Selection = 14] = "Selection", OO[OO.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", OO[OO.CustomElement = 16] = "CustomElement", OO))(mn || {}),
      jn = (OO => (OO[OO.MouseUp = 0] = "MouseUp", OO[OO.MouseDown = 1] = "MouseDown", OO[OO.Click = 2] = "Click", OO[OO.ContextMenu = 3] = "ContextMenu", OO[OO.DblClick = 4] = "DblClick", OO[OO.Focus = 5] = "Focus", OO[OO.Blur = 6] = "Blur", OO[OO.TouchStart = 7] = "TouchStart", OO[OO.TouchMove_Departed = 8] = "TouchMove_Departed", OO[OO.TouchEnd = 9] = "TouchEnd", OO[OO.TouchCancel = 10] = "TouchCancel", OO))(jn || {}),
      sn = (OO => (OO[OO.Mouse = 0] = "Mouse", OO[OO.Pen = 1] = "Pen", OO[OO.Touch = 2] = "Touch", OO))(sn || {}),
      Tn = (OO => (OO[OO["2D"] = 0] = "2D", OO[OO.WebGL = 1] = "WebGL", OO[OO.WebGL2 = 2] = "WebGL2", OO))(Tn || {}),
      un = (OO => (OO[OO.Play = 0] = "Play", OO[OO.Pause = 1] = "Pause", OO[OO.Seeked = 2] = "Seeked", OO[OO.VolumeChange = 3] = "VolumeChange", OO[OO.RateChange = 4] = "RateChange", OO))(un || {}),
      qn = (OO => (OO.Start = "start", OO.Pause = "pause", OO.Resume = "resume", OO.Resize = "resize", OO.Finish = "finish", OO.FullsnapshotRebuilded = "fullsnapshot-rebuilded", OO.LoadStylesheetStart = "load-stylesheet-start", OO.LoadStylesheetEnd = "load-stylesheet-end", OO.SkipStart = "skip-start", OO.SkipEnd = "skip-end", OO.MouseInteraction = "mouse-interaction", OO.EventCast = "event-cast", OO.CustomEvent = "custom-event", OO.Flush = "flush", OO.StateChange = "state-change", OO.PlayBack = "play-back", OO.Destroy = "destroy", OO))(qn || {}),
      xn = (OO => (OO[OO.Document = 0] = "Document", OO[OO.DocumentType = 1] = "DocumentType", OO[OO.Element = 2] = "Element", OO[OO.Text = 3] = "Text", OO[OO.CDATA = 4] = "CDATA", OO[OO.Comment = 5] = "Comment", OO))(xn || {});
    const Nn = (OO, yO) => `${OO}@${yO}`;
    class In {
      constructor() {
        zO(this, "frozen", !1), zO(this, "locked", !1), zO(this, "texts", []), zO(this, "attributes", []), zO(this, "attributeMap", new WeakMap), zO(this, "removes", []), zO(this, "mapRemoves", []), zO(this, "movedMap", {}), zO(this, "addedSet", new Set), zO(this, "movedSet", new Set), zO(this, "droppedSet", new Set), zO(this, "removesSubTreeCache", new Set), zO(this, "mutationCb"), zO(this, "blockClass"), zO(this, "blockSelector"), zO(this, "maskTextClass"), zO(this, "maskTextSelector"), zO(this, "inlineStylesheet"), zO(this, "maskInputOptions"), zO(this, "maskTextFn"), zO(this, "maskInputFn"), zO(this, "keepIframeSrcFn"), zO(this, "recordCanvas"), zO(this, "inlineImages"), zO(this, "slimDOMOptions"), zO(this, "dataURLOptions"), zO(this, "doc"), zO(this, "mirror"), zO(this, "iframeManager"), zO(this, "stylesheetManager"), zO(this, "shadowDomManager"), zO(this, "canvasManager"), zO(this, "processedNodeManager"), zO(this, "unattachedDoc"), zO(this, "processMutations", (OO => {
          OO.forEach(this.processMutation), this.emit()
        })), zO(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const OO = [],
            yO = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const hO of this.movedSet) {
            const OO = Sz.parentNode(hO);
            this.removesSubTreeCache.has(OO) && !this.movedSet.has(OO) || this.addedSet.add(hO)
          }
          let EO = null,
            kO = null,
            LO = -1,
            zO = null,
            nO = !1;
          const dO = new Set,
            BO = this.addedSet.values();
          let HO = BO.next();
          for (; this.addedSet.size;) {
            if (null !== EO && this.addedSet.has(Sz.previousSibling(EO))) zO = EO, EO = Sz.previousSibling(EO);
            else {
              for (this.addedSet.has(HO.value) || (HO = BO.next()), EO = HO.value; kO = Sz.parentNode(EO), this.addedSet.has(kO);) EO = kO;
              if (dO.has(kO)) kO = null;
              else if (kO) {
                if (Jn(kO) ? (nO = Xn(this.droppedSet, kO) || this.removesSubTreeCache.has(kO), nO && Xn(this.movedSet, EO) && (nO = !1)) : nO = !0, this.addedSet.has(Sz.lastChild(kO))) EO = Sz.lastChild(kO), zO = null;
                else
                  for (; zO = Sz.nextSibling(EO), this.addedSet.has(zO);) EO = zO;
                if (LO = cO(kO) ? this.mirror.getId(Gn(EO)) : this.mirror.getId(kO), -1 === LO && kO.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const OO = Sz.host(kO);
                  LO = this.mirror.getId(OO)
                }
              }
            }
            if (this.addedSet.delete(EO), !kO || -1 === LO) {
              dO.add(EO);
              continue
            }
            if (nO) {
              this.droppedSet.add(EO);
              continue
            }
            let QO = !1;
            if (EO.nodeType === Node.TEXT_NODE) {
              const OO = kO.tagName;
              if ("TEXTAREA" === OO) continue;
              "STYLE" === OO && yO.has(LO) && (QO = !0)
            }
            let hO = zO ? this.mirror.getId(zO) : null;
            for (; - 2 === hO;) zO = zO && Sz.nextSibling(zO), hO = zO && this.mirror.getId(zO);
            if (-1 === hO) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", zO), EO = null;
              continue
            }
            const VO = By(EO, {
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
                bn(OO, this.mirror) && this.iframeManager.addIframe(OO), Dn(OO, this.mirror) && this.stylesheetManager.trackLinkElement(OO), Rn(EO) && this.shadowDomManager.addShadowRoot(Sz.shadowRoot(EO), this.doc)
              },
              onIframeLoad: (OO, yO) => {
                this.iframeManager.attachIframe(OO, yO), this.shadowDomManager.observeAttachShadow(OO)
              },
              onStylesheetLoad: (OO, yO) => {
                this.stylesheetManager.attachLinkElement(OO, yO)
              },
              cssCaptured: QO
            });
            VO && (OO.push({
              parentId: LO,
              nextId: hO,
              node: VO
            }), yO.add(VO.id))
          }
          const QO = {
            texts: this.texts.map((OO => {
              const yO = OO.node,
                EO = Sz.parentNode(yO);
              return EO && "TEXTAREA" === EO.tagName && this.genTextAreaValueMutation(EO), {
                id: this.mirror.getId(yO),
                value: OO.value
              }
            })).filter((OO => !yO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
            attributes: this.attributes.map((OO => {
              const {
                attributes: yO
              } = OO;
              if ("string" === typeof yO.style) {
                const EO = JSON.stringify(OO.styleDiff),
                  kO = JSON.stringify(OO._unchangedStyles);
                EO.length < yO.style.length && (EO + kO).split("var(").length === yO.style.split("var(").length && (yO.style = OO.styleDiff)
              }
              return {
                id: this.mirror.getId(OO.node),
                attributes: yO
              }
            })).filter((OO => !yO.has(OO.id))).filter((OO => this.mirror.has(OO.id))),
            removes: this.removes,
            adds: OO
          };
          (QO.texts.length || QO.attributes.length || QO.removes.length || QO.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(QO))
        })), zO(this, "genTextAreaValueMutation", (OO => {
          let yO = this.attributeMap.get(OO);
          yO || (yO = {
            node: OO,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(yO), this.attributeMap.set(OO, yO));
          const EO = Array.from(Sz.childNodes(OO), (OO => Sz.textContent(OO) || "")).join("");
          yO.attributes.value = JO({
            element: OO,
            maskInputOptions: this.maskInputOptions,
            tagName: OO.tagName,
            type: jO(OO),
            value: EO,
            maskInputFn: this.maskInputFn
          })
        })), zO(this, "processMutation", (OO => {
          if (!Qn(OO.target, this.mirror, this.slimDOMOptions)) switch (OO.type) {
            case "characterData": {
              const yO = Sz.textContent(OO.target);
              Bn(OO.target, this.blockClass, this.blockSelector, !1) || yO === OO.oldValue || this.texts.push({
                value: Ly(OO.target, this.maskTextClass, this.maskTextSelector, !0) && yO ? this.maskTextFn ? this.maskTextFn(yO, dn(OO.target)) : yO.replace(/[\S]/g, "*") : yO,
                node: OO.target
              });
              break
            }
            case "attributes": {
              const EO = OO.target,
                kO = pO(EO.tagName);
              let LO = OO.attributeName,
                zO = OO.target.getAttribute(LO);
              if ("value" === LO) {
                const OO = jO(EO);
                zO = JO({
                  element: EO,
                  maskInputOptions: this.maskInputOptions,
                  tagName: EO.tagName,
                  type: OO,
                  value: zO,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Bn(OO.target, this.blockClass, this.blockSelector, !1) || zO === OO.oldValue) return;
              let nO = this.attributeMap.get(OO.target);
              if ("iframe" === kO && "src" === LO && !this.keepIframeSrcFn(zO)) {
                if (EO.contentDocument) return;
                LO = "rr_src"
              }
              if (nO || (nO = {
                  node: OO.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(nO), this.attributeMap.set(OO.target, nO)), "type" === LO && "input" === kO && "password" === (OO.oldValue || "").toLowerCase() && EO.setAttribute("data-rr-is-password", "true"), !Ey(kO, LO))
                if (nO.attributes[LO] = yy(this.doc, kO, pO(LO), zO), "style" === LO) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (yO) {
                    this.unattachedDoc = this.doc
                  }
                  const kO = this.unattachedDoc.createElement("span");
                  OO.oldValue && kO.setAttribute("style", OO.oldValue);
                  for (const OO of Array.from(EO.style)) {
                    const yO = EO.style.getPropertyValue(OO),
                      LO = EO.style.getPropertyPriority(OO);
                    yO !== kO.style.getPropertyValue(OO) || LO !== kO.style.getPropertyPriority(OO) ? nO.styleDiff[OO] = "" === LO ? yO : [yO, LO] : nO._unchangedStyles[OO] = [yO, LO]
                  }
                  for (const OO of Array.from(kO.style)) "" === EO.style.getPropertyValue(OO) && (nO.styleDiff[OO] = !1)
                } else "open" === LO && "DIALOG" === EO.tagName && (EO.matches("dialog:modal") ? nO.attributes.rr_open_mode = "modal" : nO.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Bn(OO.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === OO.target.tagName) return void this.genTextAreaValueMutation(OO.target);
              OO.addedNodes.forEach((yO => this.genAdds(yO, OO.target))), OO.removedNodes.forEach((yO => {
                const EO = this.mirror.getId(yO),
                  kO = cO(OO.target) ? this.mirror.getId(Sz.host(OO.target)) : this.mirror.getId(OO.target);
                Bn(OO.target, this.blockClass, this.blockSelector, !1) || Qn(yO, this.mirror, this.slimDOMOptions) || !Hn(yO, this.mirror) || (this.addedSet.has(yO) ? (Yn(this.addedSet, yO), this.droppedSet.add(yO)) : this.addedSet.has(OO.target) && -1 === EO || hn(OO.target, this.mirror) || (this.movedSet.has(yO) && this.movedMap[Nn(EO, kO)] ? Yn(this.movedSet, yO) : (this.removes.push({
                  parentId: kO,
                  id: EO,
                  isShadow: !(!cO(OO.target) || !FO(OO.target)) || void 0
                }), function(OO, yO) {
                  const EO = [OO];
                  for (; EO.length;) {
                    const OO = EO.pop();
                    yO.has(OO) || (yO.add(OO), Sz.childNodes(OO).forEach((OO => EO.push(OO))))
                  }
                }(yO, this.removesSubTreeCache))), this.mapRemoves.push(yO))
              }))
          }
        })), zO(this, "genAdds", ((OO, yO) => {
          if (!this.processedNodeManager.inOtherBuffer(OO, this) && !this.addedSet.has(OO) && !this.movedSet.has(OO)) {
            if (this.mirror.hasNode(OO)) {
              if (Qn(OO, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(OO);
              let EO = null;
              yO && this.mirror.hasNode(yO) && (EO = this.mirror.getId(yO)), EO && -1 !== EO && (this.movedMap[Nn(this.mirror.getId(OO), EO)] = !0)
            } else this.addedSet.add(OO), this.droppedSet.delete(OO);
            Bn(OO, this.blockClass, this.blockSelector, !1) || (Sz.childNodes(OO).forEach((OO => this.genAdds(OO))), Rn(OO) && Sz.childNodes(Sz.shadowRoot(OO)).forEach((yO => {
              this.processedNodeManager.add(yO, this), this.genAdds(yO, OO)
            })))
          }
        }))
      }
      init(OO) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((yO => {
          this[yO] = OO[yO]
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

    function Yn(OO, yO) {
      OO.delete(yO), Sz.childNodes(yO).forEach((yO => Yn(OO, yO)))
    }

    function Xn(OO, yO) {
      return 0 !== OO.size && an(OO, yO)
    }

    function an(OO, yO) {
      if (OO.has(yO)) return !0;
      const EO = Sz.parentNode(yO);
      return !!EO && an(OO, EO)
    }
    let Cn;
    const Pn = OO => {
        if (!Cn) return OO;
        return function() {
          try {
            return OO(...arguments)
          } catch (yO) {
            if (Cn && !0 === Cn(yO)) return;
            throw yO
          }
        }
      },
      rn = [];

    function Wn(OO) {
      try {
        if ("composedPath" in OO) {
          const yO = OO.composedPath();
          if (yO.length) return yO[0]
        } else if ("path" in OO && OO.path.length) return OO.path[0]
      } catch {}
      return OO && OO.target
    }

    function An(OO, yO) {
      const EO = new In;
      rn.push(EO), EO.init(OO);
      const [kO, LO] = Wz(), zO = new kO(Pn(EO.processMutations.bind(EO)));
      return zO.observe(yO, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [zO, LO]
    }

    function en(OO) {
      let {
        mouseInteractionCb: yO,
        doc: EO,
        mirror: kO,
        blockClass: LO,
        blockSelector: zO,
        sampling: nO
      } = OO;
      if (!1 === nO.mouseInteraction) return () => {};
      const dO = !0 === nO.mouseInteraction || void 0 === nO.mouseInteraction ? {} : nO.mouseInteraction,
        BO = [];
      let HO = null;
      return Object.keys(jn).filter((OO => Number.isNaN(Number(OO)) && !OO.endsWith("_Departed") && !1 !== dO[OO])).forEach((OO => {
        let nO = pO(OO);
        const dO = (OO => EO => {
          const nO = Wn(EO);
          if (Bn(nO, LO, zO, !0)) return;
          let dO = null,
            BO = OO;
          if ("pointerType" in EO) {
            switch (EO.pointerType) {
              case "mouse":
                dO = sn.Mouse;
                break;
              case "touch":
                dO = sn.Touch;
                break;
              case "pen":
                dO = sn.Pen
            }
            dO === sn.Touch ? jn[OO] === jn.MouseDown ? BO = "TouchStart" : jn[OO] === jn.MouseUp && (BO = "TouchEnd") : sn.Pen
          } else Vn(EO) && (dO = sn.Touch);
          null !== dO ? (HO = dO, (BO.startsWith("Touch") && dO === sn.Touch || BO.startsWith("Mouse") && dO === sn.Mouse) && (dO = null)) : jn[OO] === jn.Click && (dO = HO, HO = null);
          const QO = Vn(EO) ? EO.changedTouches[0] : EO;
          if (!QO) return;
          const hO = kO.getId(nO),
            {
              clientX: VO,
              clientY: tO
            } = QO;
          Pn(yO)({
            type: jn[BO],
            id: hO,
            x: VO,
            y: tO,
            ...null !== dO && {
              pointerType: dO
            }
          })
        })(OO);
        if (window.PointerEvent) switch (jn[OO]) {
          case jn.MouseDown:
          case jn.MouseUp:
            nO = nO.replace("mouse", "pointer");
            break;
          case jn.TouchStart:
          case jn.TouchEnd:
            return
        }
        BO.push(Mz(nO, dO, EO))
      })), Pn((() => {
        BO.forEach((OO => OO()))
      }))
    }

    function Sn(OO) {
      let {
        scrollCb: yO,
        doc: EO,
        mirror: kO,
        blockClass: LO,
        blockSelector: zO,
        sampling: nO
      } = OO;
      const dO = Pn(En(Pn((OO => {
        const nO = Wn(OO);
        if (!nO || Bn(nO, LO, zO, !0)) return;
        const dO = kO.getId(nO);
        if (nO === EO && EO.defaultView) {
          const OO = Ln(EO.defaultView);
          yO({
            id: dO,
            x: OO.left,
            y: OO.top
          })
        } else yO({
          id: dO,
          x: nO.scrollLeft,
          y: nO.scrollTop
        })
      })), nO.scroll || 100));
      return Mz("scroll", dO, EO)
    }
    const Mn = ["INPUT", "TEXTAREA", "SELECT"],
      Od = new WeakMap;

    function yd(OO) {
      return function OO(yO, EO) {
        if (zd("CSSGroupingRule") && yO.parentRule instanceof CSSGroupingRule || zd("CSSMediaRule") && yO.parentRule instanceof CSSMediaRule || zd("CSSSupportsRule") && yO.parentRule instanceof CSSSupportsRule || zd("CSSConditionRule") && yO.parentRule instanceof CSSConditionRule) {
          const kO = Array.from(yO.parentRule.cssRules).indexOf(yO);
          return EO.unshift(kO), OO(yO.parentRule, EO)
        }
        if (yO.parentStyleSheet) {
          const OO = Array.from(yO.parentStyleSheet.cssRules).indexOf(yO);
          EO.unshift(OO)
        }
        return EO
      }(OO, [])
    }

    function Ed(OO, yO, EO) {
      let kO, LO;
      return OO ? (OO.ownerNode ? kO = yO.getId(OO.ownerNode) : LO = EO.getId(OO), {
        styleId: LO,
        id: kO
      }) : {}
    }

    function kd(OO, yO) {
      let {
        mirror: EO,
        stylesheetManager: kO
      } = OO;
      var LO, zO, nO;
      let dO = null;
      dO = "#document" === yO.nodeName ? EO.getId(yO) : EO.getId(Sz.host(yO));
      const BO = "#document" === yO.nodeName ? null == (LO = yO.defaultView) ? void 0 : LO.Document : null == (nO = null == (zO = yO.ownerDocument) ? void 0 : zO.defaultView) ? void 0 : nO.ShadowRoot,
        HO = (null == BO ? void 0 : BO.prototype) ? Object.getOwnPropertyDescriptor(null == BO ? void 0 : BO.prototype, "adoptedStyleSheets") : void 0;
      return null !== dO && -1 !== dO && BO && HO ? (Object.defineProperty(yO, "adoptedStyleSheets", {
        configurable: HO.configurable,
        enumerable: HO.enumerable,
        get() {
          var OO;
          return null == (OO = HO.get) ? void 0 : OO.call(this)
        },
        set(OO) {
          var yO;
          const EO = null == (yO = HO.set) ? void 0 : yO.call(this, OO);
          if (null !== dO && -1 !== dO) try {
            kO.adoptStyleSheets(OO, dO)
          } catch (LO) {}
          return EO
        }
      }), Pn((() => {
        Object.defineProperty(yO, "adoptedStyleSheets", {
          configurable: HO.configurable,
          enumerable: HO.enumerable,
          get: HO.get,
          set: HO.set
        })
      }))) : () => {}
    }

    function Ld(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const EO = OO.doc.defaultView;
      if (!EO) return () => {};
      let kO;
      ! function(OO, yO) {
        const {
          mutationCb: EO,
          mousemoveCb: kO,
          mouseInteractionCb: LO,
          scrollCb: zO,
          viewportResizeCb: nO,
          inputCb: dO,
          mediaInteractionCb: BO,
          styleSheetRuleCb: HO,
          styleDeclarationCb: QO,
          canvasMutationCb: hO,
          fontCb: VO,
          selectionCb: tO,
          customElementCb: gO
        } = OO;
        OO.mutationCb = function() {
          yO.mutation && yO.mutation(...arguments), EO(...arguments)
        }, OO.mousemoveCb = function() {
          yO.mousemove && yO.mousemove(...arguments), kO(...arguments)
        }, OO.mouseInteractionCb = function() {
          yO.mouseInteraction && yO.mouseInteraction(...arguments), LO(...arguments)
        }, OO.scrollCb = function() {
          yO.scroll && yO.scroll(...arguments), zO(...arguments)
        }, OO.viewportResizeCb = function() {
          yO.viewportResize && yO.viewportResize(...arguments), nO(...arguments)
        }, OO.inputCb = function() {
          yO.input && yO.input(...arguments), dO(...arguments)
        }, OO.mediaInteractionCb = function() {
          yO.mediaInteaction && yO.mediaInteaction(...arguments), BO(...arguments)
        }, OO.styleSheetRuleCb = function() {
          yO.styleSheetRule && yO.styleSheetRule(...arguments), HO(...arguments)
        }, OO.styleDeclarationCb = function() {
          yO.styleDeclaration && yO.styleDeclaration(...arguments), QO(...arguments)
        }, OO.canvasMutationCb = function() {
          yO.canvasMutation && yO.canvasMutation(...arguments), hO(...arguments)
        }, OO.fontCb = function() {
          yO.font && yO.font(...arguments), VO(...arguments)
        }, OO.selectionCb = function() {
          yO.selection && yO.selection(...arguments), tO(...arguments)
        }, OO.customElementCb = function() {
          yO.customElement && yO.customElement(...arguments), gO(...arguments)
        }
      }(OO, yO);
      let LO = () => {};
      OO.recordDOM && ([kO, LO] = An(OO, OO.doc));
      const zO = function(OO) {
          let {
            mousemoveCb: yO,
            sampling: EO,
            doc: kO,
            mirror: LO
          } = OO;
          if (!1 === EO.mousemove) return () => {};
          const zO = "number" === typeof EO.mousemove ? EO.mousemove : 50,
            nO = "number" === typeof EO.mousemoveCallback ? EO.mousemoveCallback : 500;
          let dO, BO = [];
          const HO = En(Pn((OO => {
              const EO = Date.now() - dO;
              yO(BO.map((OO => (OO.timeOffset -= EO, OO))), OO), BO = [], dO = null
            })), nO),
            QO = Pn(En(Pn((OO => {
              const yO = Wn(OO),
                {
                  clientX: EO,
                  clientY: kO
                } = Vn(OO) ? OO.changedTouches[0] : OO;
              dO || (dO = Az()), BO.push({
                x: EO,
                y: kO,
                id: LO.getId(yO),
                timeOffset: Az() - dO
              }), HO("undefined" !== typeof DragEvent && OO instanceof DragEvent ? mn.Drag : OO instanceof MouseEvent ? mn.MouseMove : mn.TouchMove)
            })), zO, {
              trailing: !1
            })),
            hO = [Mz("mousemove", QO, kO), Mz("touchmove", QO, kO), Mz("drag", QO, kO)];
          return Pn((() => {
            hO.forEach((OO => OO()))
          }))
        }(OO),
        nO = en(OO),
        dO = Sn(OO),
        BO = function(OO, yO) {
          let {
            viewportResizeCb: EO
          } = OO, {
            win: kO
          } = yO, LO = -1, zO = -1;
          return Mz("resize", Pn(En(Pn((() => {
            const OO = zn(),
              yO = nn();
            LO === OO && zO === yO || (EO({
              width: Number(yO),
              height: Number(OO)
            }), LO = OO, zO = yO)
          })), 200)), kO)
        }(OO, {
          win: EO
        }),
        HO = function(OO) {
          let {
            inputCb: yO,
            doc: EO,
            mirror: kO,
            blockClass: LO,
            blockSelector: zO,
            ignoreClass: nO,
            ignoreSelector: dO,
            maskInputOptions: BO,
            maskInputFn: HO,
            sampling: QO,
            userTriggeredOnInput: hO
          } = OO;

          function VO(OO) {
            let yO = Wn(OO);
            const kO = OO.isTrusted,
              QO = yO && yO.tagName;
            if (yO && "OPTION" === QO && (yO = Sz.parentElement(yO)), !yO || !QO || Mn.indexOf(QO) < 0 || Bn(yO, LO, zO, !0)) return;
            if (yO.classList.contains(nO) || dO && yO.matches(dO)) return;
            let VO = yO.value,
              gO = !1;
            const wO = jO(yO) || "";
            "radio" === wO || "checkbox" === wO ? gO = yO.checked : (BO[QO.toLowerCase()] || BO[wO]) && (VO = JO({
              element: yO,
              maskInputOptions: BO,
              tagName: QO,
              type: wO,
              value: VO,
              maskInputFn: HO
            })), tO(yO, hO ? {
              text: VO,
              isChecked: gO,
              userTriggered: kO
            } : {
              text: VO,
              isChecked: gO
            });
            const bO = yO.name;
            "radio" === wO && bO && gO && EO.querySelectorAll(`input[type="radio"][name="${bO}"]`).forEach((OO => {
              if (OO !== yO) {
                const yO = OO.value;
                tO(OO, hO ? {
                  text: yO,
                  isChecked: !gO,
                  userTriggered: !1
                } : {
                  text: yO,
                  isChecked: !gO
                })
              }
            }))
          }

          function tO(OO, EO) {
            const LO = Od.get(OO);
            if (!LO || LO.text !== EO.text || LO.isChecked !== EO.isChecked) {
              Od.set(OO, EO);
              const LO = kO.getId(OO);
              Pn(yO)({
                ...EO,
                id: LO
              })
            }
          }
          const gO = ("last" === QO.input ? ["change"] : ["input", "change"]).map((OO => Mz(OO, Pn(VO), EO))),
            wO = EO.defaultView;
          if (!wO) return () => {
            gO.forEach((OO => OO()))
          };
          const bO = wO.Object.getOwnPropertyDescriptor(wO.HTMLInputElement.prototype, "value"),
            DO = [
              [wO.HTMLInputElement.prototype, "value"],
              [wO.HTMLInputElement.prototype, "checked"],
              [wO.HTMLSelectElement.prototype, "value"],
              [wO.HTMLTextAreaElement.prototype, "value"],
              [wO.HTMLSelectElement.prototype, "selectedIndex"],
              [wO.HTMLOptionElement.prototype, "selected"]
            ];
          return bO && bO.set && gO.push(...DO.map((OO => kn(OO[0], OO[1], {
            set() {
              Pn(VO)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, wO)))), Pn((() => {
            gO.forEach((OO => OO()))
          }))
        }(OO),
        QO = function(OO) {
          let {
            mediaInteractionCb: yO,
            blockClass: EO,
            blockSelector: kO,
            mirror: LO,
            sampling: zO,
            doc: nO
          } = OO;
          const dO = Pn((OO => En(Pn((zO => {
              const nO = Wn(zO);
              if (!nO || Bn(nO, EO, kO, !0)) return;
              const {
                currentTime: dO,
                volume: BO,
                muted: HO,
                playbackRate: QO,
                loop: hO
              } = nO;
              yO({
                type: OO,
                id: LO.getId(nO),
                currentTime: dO,
                volume: BO,
                muted: HO,
                playbackRate: QO,
                loop: hO
              })
            })), zO.media || 500))),
            BO = [Mz("play", dO(un.Play), nO), Mz("pause", dO(un.Pause), nO), Mz("seeked", dO(un.Seeked), nO), Mz("volumechange", dO(un.VolumeChange), nO), Mz("ratechange", dO(un.RateChange), nO)];
          return Pn((() => {
            BO.forEach((OO => OO()))
          }))
        }(OO);
      let hO = () => {},
        VO = () => {},
        tO = () => {},
        gO = () => {};
      OO.recordDOM && (hO = function(OO, yO) {
        let {
          styleSheetRuleCb: EO,
          mirror: kO,
          stylesheetManager: LO
        } = OO, {
          win: zO
        } = yO;
        if (!zO.CSSStyleSheet || !zO.CSSStyleSheet.prototype) return () => {};
        const nO = zO.CSSStyleSheet.prototype.insertRule;
        zO.CSSStyleSheet.prototype.insertRule = new Proxy(nO, {
          apply: Pn(((OO, yO, zO) => {
            const [nO, dO] = zO, {
              id: BO,
              styleId: HO
            } = Ed(yO, kO, LO.styleMirror);
            return (BO && -1 !== BO || HO && -1 !== HO) && EO({
              id: BO,
              styleId: HO,
              adds: [{
                rule: nO,
                index: dO
              }]
            }), OO.apply(yO, zO)
          }))
        }), zO.CSSStyleSheet.prototype.addRule = function(OO, yO) {
          let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const kO = `${OO} { ${yO} }`;
          return zO.CSSStyleSheet.prototype.insertRule.apply(this, [kO, EO])
        };
        const dO = zO.CSSStyleSheet.prototype.deleteRule;
        let BO, HO;
        zO.CSSStyleSheet.prototype.deleteRule = new Proxy(dO, {
          apply: Pn(((OO, yO, zO) => {
            const [nO] = zO, {
              id: dO,
              styleId: BO
            } = Ed(yO, kO, LO.styleMirror);
            return (dO && -1 !== dO || BO && -1 !== BO) && EO({
              id: dO,
              styleId: BO,
              removes: [{
                index: nO
              }]
            }), OO.apply(yO, zO)
          }))
        }), zO.CSSStyleSheet.prototype.removeRule = function(OO) {
          return zO.CSSStyleSheet.prototype.deleteRule.apply(this, [OO])
        }, zO.CSSStyleSheet.prototype.replace && (BO = zO.CSSStyleSheet.prototype.replace, zO.CSSStyleSheet.prototype.replace = new Proxy(BO, {
          apply: Pn(((OO, yO, zO) => {
            const [nO] = zO, {
              id: dO,
              styleId: BO
            } = Ed(yO, kO, LO.styleMirror);
            return (dO && -1 !== dO || BO && -1 !== BO) && EO({
              id: dO,
              styleId: BO,
              replace: nO
            }), OO.apply(yO, zO)
          }))
        })), zO.CSSStyleSheet.prototype.replaceSync && (HO = zO.CSSStyleSheet.prototype.replaceSync, zO.CSSStyleSheet.prototype.replaceSync = new Proxy(HO, {
          apply: Pn(((OO, yO, zO) => {
            const [nO] = zO, {
              id: dO,
              styleId: BO
            } = Ed(yO, kO, LO.styleMirror);
            return (dO && -1 !== dO || BO && -1 !== BO) && EO({
              id: dO,
              styleId: BO,
              replaceSync: nO
            }), OO.apply(yO, zO)
          }))
        }));
        const QO = {};
        nd("CSSGroupingRule") ? QO.CSSGroupingRule = zO.CSSGroupingRule : (nd("CSSMediaRule") && (QO.CSSMediaRule = zO.CSSMediaRule), nd("CSSConditionRule") && (QO.CSSConditionRule = zO.CSSConditionRule), nd("CSSSupportsRule") && (QO.CSSSupportsRule = zO.CSSSupportsRule));
        const hO = {};
        return Object.entries(QO).forEach((OO => {
          let [yO, zO] = OO;
          hO[yO] = {
            insertRule: zO.prototype.insertRule,
            deleteRule: zO.prototype.deleteRule
          }, zO.prototype.insertRule = new Proxy(hO[yO].insertRule, {
            apply: Pn(((OO, yO, zO) => {
              const [nO, dO] = zO, {
                id: BO,
                styleId: HO
              } = Ed(yO.parentStyleSheet, kO, LO.styleMirror);
              return (BO && -1 !== BO || HO && -1 !== HO) && EO({
                id: BO,
                styleId: HO,
                adds: [{
                  rule: nO,
                  index: [...yd(yO), dO || 0]
                }]
              }), OO.apply(yO, zO)
            }))
          }), zO.prototype.deleteRule = new Proxy(hO[yO].deleteRule, {
            apply: Pn(((OO, yO, zO) => {
              const [nO] = zO, {
                id: dO,
                styleId: BO
              } = Ed(yO.parentStyleSheet, kO, LO.styleMirror);
              return (dO && -1 !== dO || BO && -1 !== BO) && EO({
                id: dO,
                styleId: BO,
                removes: [{
                  index: [...yd(yO), nO]
                }]
              }), OO.apply(yO, zO)
            }))
          })
        })), Pn((() => {
          zO.CSSStyleSheet.prototype.insertRule = nO, zO.CSSStyleSheet.prototype.deleteRule = dO, BO && (zO.CSSStyleSheet.prototype.replace = BO), HO && (zO.CSSStyleSheet.prototype.replaceSync = HO), Object.entries(QO).forEach((OO => {
            let [yO, EO] = OO;
            EO.prototype.insertRule = hO[yO].insertRule, EO.prototype.deleteRule = hO[yO].deleteRule
          }))
        }))
      }(OO, {
        win: EO
      }), VO = kd(OO, OO.doc), tO = function(OO, yO) {
        let {
          styleDeclarationCb: EO,
          mirror: kO,
          ignoreCSSAttributes: LO,
          stylesheetManager: zO
        } = OO, {
          win: nO
        } = yO;
        const dO = nO.CSSStyleDeclaration.prototype.setProperty;
        nO.CSSStyleDeclaration.prototype.setProperty = new Proxy(dO, {
          apply: Pn(((OO, yO, nO) => {
            var BO;
            const [HO, QO, hO] = nO;
            if (LO.has(HO)) return dO.apply(yO, [HO, QO, hO]);
            const {
              id: VO,
              styleId: tO
            } = Ed(null == (BO = yO.parentRule) ? void 0 : BO.parentStyleSheet, kO, zO.styleMirror);
            return (VO && -1 !== VO || tO && -1 !== tO) && EO({
              id: VO,
              styleId: tO,
              set: {
                property: HO,
                value: QO,
                priority: hO
              },
              index: yd(yO.parentRule)
            }), OO.apply(yO, nO)
          }))
        });
        const BO = nO.CSSStyleDeclaration.prototype.removeProperty;
        return nO.CSSStyleDeclaration.prototype.removeProperty = new Proxy(BO, {
          apply: Pn(((OO, yO, nO) => {
            var dO;
            const [HO] = nO;
            if (LO.has(HO)) return BO.apply(yO, [HO]);
            const {
              id: QO,
              styleId: hO
            } = Ed(null == (dO = yO.parentRule) ? void 0 : dO.parentStyleSheet, kO, zO.styleMirror);
            return (QO && -1 !== QO || hO && -1 !== hO) && EO({
              id: QO,
              styleId: hO,
              remove: {
                property: HO
              },
              index: yd(yO.parentRule)
            }), OO.apply(yO, nO)
          }))
        }), Pn((() => {
          nO.CSSStyleDeclaration.prototype.setProperty = dO, nO.CSSStyleDeclaration.prototype.removeProperty = BO
        }))
      }(OO, {
        win: EO
      }), OO.collectFonts && (gO = function(OO) {
        let {
          fontCb: yO,
          doc: EO
        } = OO;
        const kO = EO.defaultView;
        if (!kO) return () => {};
        const LO = [],
          zO = new WeakMap,
          nO = kO.FontFace;
        kO.FontFace = function(OO, yO, EO) {
          const kO = new nO(OO, yO, EO);
          return zO.set(kO, {
            family: OO,
            buffer: "string" !== typeof yO,
            descriptors: EO,
            fontSource: "string" === typeof yO ? yO : JSON.stringify(Array.from(new Uint8Array(yO)))
          }), kO
        };
        const dO = ez(EO.fonts, "add", (function(OO) {
          return function(EO) {
            return setTimeout(Pn((() => {
              const OO = zO.get(EO);
              OO && (yO(OO), zO.delete(EO))
            })), 0), OO.apply(this, [EO])
          }
        }));
        return LO.push((() => {
          kO.FontFace = nO
        })), LO.push(dO), Pn((() => {
          LO.forEach((OO => OO()))
        }))
      }(OO)));
      const wO = function(OO) {
          const {
            doc: yO,
            mirror: EO,
            blockClass: kO,
            blockSelector: LO,
            selectionCb: zO
          } = OO;
          let nO = !0;
          const dO = Pn((() => {
            const OO = yO.getSelection();
            if (!OO || nO && (null == OO ? void 0 : OO.isCollapsed)) return;
            nO = OO.isCollapsed || !1;
            const dO = [],
              BO = OO.rangeCount || 0;
            for (let yO = 0; yO < BO; yO++) {
              const zO = OO.getRangeAt(yO),
                {
                  startContainer: nO,
                  startOffset: BO,
                  endContainer: HO,
                  endOffset: QO
                } = zO;
              Bn(nO, kO, LO, !0) || Bn(HO, kO, LO, !0) || dO.push({
                start: EO.getId(nO),
                startOffset: BO,
                end: EO.getId(HO),
                endOffset: QO
              })
            }
            zO({
              zV: dO
            })
          }));
          return dO(), Mz("selectionchange", dO)
        }(OO),
        bO = function(OO) {
          let {
            doc: yO,
            customElementCb: EO
          } = OO;
          const kO = yO.defaultView;
          return kO && kO.customElements ? ez(kO.customElements, "define", (function(OO) {
            return function(yO, kO, LO) {
              try {
                EO({
                  define: {
                    name: yO
                  }
                })
              } catch (zO) {
                console.warn(`Custom element callback failed for ${yO}`)
              }
              return OO.apply(this, [yO, kO, LO])
            }
          })) : () => {}
        }(OO),
        DO = [];
      for (const UO of OO.plugins) DO.push(UO.observer(UO.callback, EO, UO.options));
      return Pn((() => {
        rn.forEach((OO => OO.reset())), null == kO || kO.disconnect(), LO(), zO(), nO(), dO(), BO(), HO(), QO(), hO(), VO(), tO(), gO(), wO(), bO(), DO.forEach((OO => OO()))
      }))
    }

    function zd(OO) {
      return "undefined" !== typeof window[OO]
    }

    function nd(OO) {
      return Boolean("undefined" !== typeof window[OO] && window[OO].prototype && "insertRule" in window[OO].prototype && "deleteRule" in window[OO].prototype)
    }
    class dd {
      constructor(OO) {
        zO(this, "iframeIdToRemoteIdMap", new WeakMap), zO(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = OO
      }
      getId(OO, yO, EO, kO) {
        const LO = EO || this.getIdToRemoteIdMap(OO),
          zO = kO || this.getRemoteIdToIdMap(OO);
        let nO = LO.get(yO);
        return nO || (nO = this.generateIdFn(), LO.set(yO, nO), zO.set(nO, yO)), nO
      }
      getIds(OO, yO) {
        const EO = this.getIdToRemoteIdMap(OO),
          kO = this.getRemoteIdToIdMap(OO);
        return yO.map((yO => this.getId(OO, yO, EO, kO)))
      }
      getRemoteId(OO, yO, EO) {
        const kO = EO || this.getRemoteIdToIdMap(OO);
        if ("number" !== typeof yO) return yO;
        const LO = kO.get(yO);
        return LO || -1
      }
      getRemoteIds(OO, yO) {
        const EO = this.getRemoteIdToIdMap(OO);
        return yO.map((yO => this.getRemoteId(OO, yO, EO)))
      }
      reset(OO) {
        if (!OO) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(OO), this.iframeRemoteIdToIdMap.delete(OO)
      }
      getIdToRemoteIdMap(OO) {
        let yO = this.iframeIdToRemoteIdMap.get(OO);
        return yO || (yO = new Map, this.iframeIdToRemoteIdMap.set(OO, yO)), yO
      }
      getRemoteIdToIdMap(OO) {
        let yO = this.iframeRemoteIdToIdMap.get(OO);
        return yO || (yO = new Map, this.iframeRemoteIdToIdMap.set(OO, yO)), yO
      }
    }
    class Bd {
      constructor(OO) {
        zO(this, "iframes", new WeakMap), zO(this, "crossOriginIframeMap", new WeakMap), zO(this, "crossOriginIframeMirror", new dd(CO)), zO(this, "crossOriginIframeStyleMirror"), zO(this, "crossOriginIframeRootIdMap", new WeakMap), zO(this, "mirror"), zO(this, "mutationCb"), zO(this, "wrappedEmit"), zO(this, "loadListener"), zO(this, "stylesheetManager"), zO(this, "recordCrossOriginIframes"), this.mutationCb = OO.mutationCb, this.wrappedEmit = OO.wrappedEmit, this.stylesheetManager = OO.stylesheetManager, this.recordCrossOriginIframes = OO.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new dd(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = OO.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(OO) {
        this.iframes.set(OO, !0), OO.contentWindow && this.crossOriginIframeMap.set(OO.contentWindow, OO)
      }
      addLoadListener(OO) {
        this.loadListener = OO
      }
      attachIframe(OO, yO) {
        var EO, kO;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(OO),
            nextId: null,
            node: yO
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (EO = OO.contentWindow) || EO.addEventListener("message", this.handleMessage.bind(this))), null == (kO = this.loadListener) || kO.call(this, OO), OO.contentDocument && OO.contentDocument.adoptedStyleSheets && OO.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(OO.contentDocument.adoptedStyleSheets, this.mirror.getId(OO.contentDocument))
      }
      handleMessage(OO) {
        const yO = OO;
        if ("rrweb" !== yO.data.type || yO.origin !== yO.data.origin) return;
        if (!OO.source) return;
        const EO = this.crossOriginIframeMap.get(OO.source);
        if (!EO) return;
        const kO = this.transformCrossOriginEvent(EO, yO.data.event);
        kO && this.wrappedEmit(kO, yO.data.isCheckout)
      }
      transformCrossOriginEvent(OO, yO) {
        var EO;
        switch (yO.type) {
          case pn.FullSnapshot: {
            this.crossOriginIframeMirror.reset(OO), this.crossOriginIframeStyleMirror.reset(OO), this.replaceIdOnNode(yO.data.node, OO);
            const EO = yO.data.node.id;
            return this.crossOriginIframeRootIdMap.set(OO, EO), this.patchRootIdOnNode(yO.data.node, EO), {
              timestamp: yO.timestamp,
              type: pn.IncrementalSnapshot,
              data: {
                source: mn.Mutation,
                adds: [{
                  parentId: this.mirror.getId(OO),
                  nextId: null,
                  node: yO.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case pn.Meta:
          case pn.Load:
          case pn.DomContentLoaded:
            return !1;
          case pn.Plugin:
            return yO;
          case pn.Custom:
            return this.replaceIds(yO.data.payload, OO, ["id", "parentId", "previousId", "nextId"]), yO;
          case pn.IncrementalSnapshot:
            switch (yO.data.source) {
              case mn.Mutation:
                return yO.data.adds.forEach((yO => {
                  this.replaceIds(yO, OO, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(yO.node, OO);
                  const EO = this.crossOriginIframeRootIdMap.get(OO);
                  EO && this.patchRootIdOnNode(yO.node, EO)
                })), yO.data.removes.forEach((yO => {
                  this.replaceIds(yO, OO, ["parentId", "id"])
                })), yO.data.attributes.forEach((yO => {
                  this.replaceIds(yO, OO, ["id"])
                })), yO.data.texts.forEach((yO => {
                  this.replaceIds(yO, OO, ["id"])
                })), yO;
              case mn.Drag:
              case mn.TouchMove:
              case mn.MouseMove:
                return yO.data.positions.forEach((yO => {
                  this.replaceIds(yO, OO, ["id"])
                })), yO;
              case mn.ViewportResize:
                return !1;
              case mn.MediaInteraction:
              case mn.MouseInteraction:
              case mn.Scroll:
              case mn.CanvasMutation:
              case mn.Input:
                return this.replaceIds(yO.data, OO, ["id"]), yO;
              case mn.StyleSheetRule:
              case mn.StyleDeclaration:
                return this.replaceIds(yO.data, OO, ["id"]), this.replaceStyleIds(yO.data, OO, ["styleId"]), yO;
              case mn.Font:
                return yO;
              case mn.Selection:
                return yO.data.zV.forEach((yO => {
                  this.replaceIds(yO, OO, ["start", "end"])
                })), yO;
              case mn.AdoptedStyleSheet:
                return this.replaceIds(yO.data, OO, ["id"]), this.replaceStyleIds(yO.data, OO, ["styleIds"]), null == (EO = yO.data.styles) || EO.forEach((yO => {
                  this.replaceStyleIds(yO, OO, ["styleId"])
                })), yO
            }
        }
        return !1
      }
      replace(OO, yO, EO, kO) {
        for (const LO of kO)(Array.isArray(yO[LO]) || "number" === typeof yO[LO]) && (Array.isArray(yO[LO]) ? yO[LO] = OO.getIds(EO, yO[LO]) : yO[LO] = OO.getId(EO, yO[LO]));
        return yO
      }
      replaceIds(OO, yO, EO) {
        return this.replace(this.crossOriginIframeMirror, OO, yO, EO)
      }
      replaceStyleIds(OO, yO, EO) {
        return this.replace(this.crossOriginIframeStyleMirror, OO, yO, EO)
      }
      replaceIdOnNode(OO, yO) {
        this.replaceIds(OO, yO, ["id", "rootId"]), "childNodes" in OO && OO.childNodes.forEach((OO => {
          this.replaceIdOnNode(OO, yO)
        }))
      }
      patchRootIdOnNode(OO, yO) {
        OO.type === xn.Document || OO.rootId || (OO.rootId = yO), "childNodes" in OO && OO.childNodes.forEach((OO => {
          this.patchRootIdOnNode(OO, yO)
        }))
      }
    }
    class Hd {
      constructor(OO) {
        zO(this, "shadowDoms", new WeakSet), zO(this, "mutationCb"), zO(this, "scrollCb"), zO(this, "bypassOptions"), zO(this, "mirror"), zO(this, "restoreHandlers", []), this.mutationCb = OO.mutationCb, this.scrollCb = OO.scrollCb, this.bypassOptions = OO.bypassOptions, this.mirror = OO.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(OO, yO) {
        if (!FO(OO)) return;
        if (this.shadowDoms.has(OO)) return;
        this.shadowDoms.add(OO);
        const [EO] = An({
          ...this.bypassOptions,
          doc: yO,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, OO);
        this.restoreHandlers.push((() => EO.disconnect())), this.restoreHandlers.push(Sn({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: OO,
          mirror: this.mirror
        })), setTimeout((() => {
          OO.adoptedStyleSheets && OO.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(OO.adoptedStyleSheets, this.mirror.getId(Sz.host(OO))), this.restoreHandlers.push(kd({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, OO))
        }), 0)
      }
      observeAttachShadow(OO) {
        OO.contentWindow && OO.contentDocument && this.patchAttachShadow(OO.contentWindow.Element, OO.contentDocument)
      }
      patchAttachShadow(OO, yO) {
        const EO = this;
        this.restoreHandlers.push(ez(OO.prototype, "attachShadow", (function(OO) {
          return function(kO) {
            const LO = OO.call(this, kO),
              zO = Sz.shadowRoot(this);
            return zO && Jn(this) && EO.addShadowRoot(zO, yO), LO
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((OO => {
          try {
            OO()
          } catch (yO) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Qd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", hd = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), Vd = 0; Vd < 64; Vd++) hd[Qd.charCodeAt(Vd)] = Vd;
    const td = new Map;
    const gd = (OO, yO, EO) => {
      if (!OO || !Dd(OO, yO) && "object" !== typeof OO) return;
      const kO = function(OO, yO) {
        let EO = td.get(OO);
        return EO || (EO = new Map, td.set(OO, EO)), EO.has(yO) || EO.set(yO, []), EO.get(yO)
      }(EO, OO.constructor.name);
      let LO = kO.indexOf(OO);
      return -1 === LO && (LO = kO.length, kO.push(OO)), LO
    };

    function wd(OO, yO, EO) {
      if (OO instanceof Array) return OO.map((OO => wd(OO, yO, EO)));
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
            var yO, EO = new Uint8Array(OO),
              kO = EO.length,
              LO = "";
            for (yO = 0; yO < kO; yO += 3) LO += Qd[EO[yO] >> 2], LO += Qd[(3 & EO[yO]) << 4 | EO[yO + 1] >> 4], LO += Qd[(15 & EO[yO + 1]) << 2 | EO[yO + 2] >> 6], LO += Qd[63 & EO[yO + 2]];
            return kO % 3 === 2 ? LO = LO.substring(0, LO.length - 1) + "=" : kO % 3 === 1 && (LO = LO.substring(0, LO.length - 2) + "=="), LO
          }(OO)
        }
      }
      if (OO instanceof DataView) {
        return {
          rr_type: OO.constructor.name,
          args: [wd(OO.buffer, yO, EO), OO.byteOffset, OO.byteLength]
        }
      }
      if (OO instanceof HTMLImageElement) {
        const yO = OO.constructor.name,
          {
            src: EO
          } = OO;
        return {
          rr_type: yO,
          src: EO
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
          args: [wd(OO.data, yO, EO), OO.width, OO.height]
        }
      }
      if (Dd(OO, yO) || "object" === typeof OO) {
        return {
          rr_type: OO.constructor.name,
          index: gd(OO, yO, EO)
        }
      }
      return OO
    }
    const bd = (OO, yO, EO) => OO.map((OO => wd(OO, yO, EO))),
      Dd = (OO, yO) => {
        const EO = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((OO => "function" === typeof yO[OO]));
        return Boolean(EO.find((EO => OO instanceof yO[EO])))
      };

    function Ud(OO, yO, EO, kO) {
      const LO = [];
      try {
        const zO = ez(OO.HTMLCanvasElement.prototype, "getContext", (function(OO) {
          return function(LO) {
            for (var zO = arguments.length, nO = new Array(zO > 1 ? zO - 1 : 0), dO = 1; dO < zO; dO++) nO[dO - 1] = arguments[dO];
            if (!Bn(this, yO, EO, !0)) {
              const OO = function(OO) {
                return "experimental-webgl" === OO ? "webgl" : OO
              }(LO);
              if ("__context" in this || (this.__context = OO), kO && ["webgl", "webgl2"].includes(OO))
                if (nO[0] && "object" === typeof nO[0]) {
                  const OO = nO[0];
                  OO.preserveDrawingBuffer || (OO.preserveDrawingBuffer = !0)
                } else nO.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return OO.apply(this, [LO, ...nO])
          }
        }));
        LO.push(zO)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        LO.forEach((OO => OO()))
      }
    }

    function Rd(OO, yO, EO, kO, LO, zO) {
      const nO = [],
        dO = Object.getOwnPropertyNames(OO);
      for (const BO of dO)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(BO)) try {
          if ("function" !== typeof OO[BO]) continue;
          const dO = ez(OO, BO, (function(OO) {
            return function() {
              for (var nO = arguments.length, dO = new Array(nO), HO = 0; HO < nO; HO++) dO[HO] = arguments[HO];
              const QO = OO.apply(this, dO);
              if (gd(QO, zO, this), "tagName" in this.canvas && !Bn(this.canvas, kO, LO, !0)) {
                const OO = bd(dO, zO, this),
                  kO = {
                    type: yO,
                    property: BO,
                    args: OO
                  };
                EO(this.canvas, kO)
              }
              return QO
            }
          }));
          nO.push(dO)
        } catch {
          const kO = kn(OO, BO, {
            set(OO) {
              EO(this.canvas, {
                type: yO,
                property: BO,
                args: [OO],
                setter: !0
              })
            }
          });
          nO.push(kO)
        }
      return nO
    }
    const Kd = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      cd = "undefined" !== typeof self && self.Blob && new Blob([Kd], {
        type: "text/javascript;charset=utf-8"
      });

    function Fd(OO) {
      let yO;
      try {
        if (yO = cd && (self.URL || self.webkitURL).createObjectURL(cd), !yO) throw "";
        const EO = new Worker(yO, {
          name: null == OO ? void 0 : OO.name
        });
        return EO.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(yO)
        })), EO
      } catch (EO) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Kd), {
          name: null == OO ? void 0 : OO.name
        })
      } finally {
        yO && (self.URL || self.webkitURL).revokeObjectURL(yO)
      }
    }
    class fd {
      constructor(OO) {
        zO(this, "pendingCanvasMutations", new Map), zO(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), zO(this, "mirror"), zO(this, "mutationCb"), zO(this, "resetObservers"), zO(this, "frozen", !1), zO(this, "locked", !1), zO(this, "processMutation", ((OO, yO) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(OO) || this.pendingCanvasMutations.set(OO, []), this.pendingCanvasMutations.get(OO).push(yO)
        }));
        const {
          sampling: yO = "all",
          win: EO,
          blockClass: kO,
          blockSelector: LO,
          recordCanvas: nO,
          dataURLOptions: dO
        } = OO;
        this.mutationCb = OO.mutationCb, this.mirror = OO.mirror, nO && "all" === yO && this.initCanvasMutationObserver(EO, kO, LO), nO && "number" === typeof yO && this.initCanvasFPSObserver(yO, EO, kO, LO, {
          dataURLOptions: dO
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
      initCanvasFPSObserver(OO, yO, EO, kO, LO) {
        const zO = Ud(yO, EO, kO, !0),
          nO = new Map,
          dO = new Fd;
        dO.onmessage = OO => {
          const {
            id: yO
          } = OO.data;
          if (nO.set(yO, !1), !("base64" in OO.data)) return;
          const {
            base64: EO,
            type: kO,
            width: LO,
            height: zO
          } = OO.data;
          this.mutationCb({
            id: yO,
            type: Tn["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, LO, zO]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: EO
                  }],
                  type: kO
                }]
              }, 0, 0]
            }]
          })
        };
        const BO = 1e3 / OO;
        let HO, QO = 0;
        const hO = OO => {
          QO && OO - QO < BO || (QO = OO, (() => {
            const OO = [];
            return yO.document.querySelectorAll("canvas").forEach((yO => {
              Bn(yO, EO, kO, !0) || OO.push(yO)
            })), OO
          })().forEach((async OO => {
            var yO;
            const EO = this.mirror.getId(OO);
            if (nO.get(EO)) return;
            if (0 === OO.width || 0 === OO.height) return;
            if (nO.set(EO, !0), ["webgl", "webgl2"].includes(OO.__context)) {
              const EO = OO.getContext(OO.__context);
              !1 === (null == (yO = null == EO ? void 0 : EO.getContextAttributes()) ? void 0 : yO.preserveDrawingBuffer) && EO.clear(EO.COLOR_BUFFER_BIT)
            }
            const kO = await createImageBitmap(OO);
            dO.postMessage({
              id: EO,
              bitmap: kO,
              width: OO.width,
              height: OO.height,
              dataURLOptions: LO.dataURLOptions
            }, [kO])
          }))), HO = requestAnimationFrame(hO)
        };
        HO = requestAnimationFrame(hO), this.resetObservers = () => {
          zO(), cancelAnimationFrame(HO)
        }
      }
      initCanvasMutationObserver(OO, yO, EO) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const kO = Ud(OO, yO, EO, !1),
          LO = function(OO, yO, EO, kO) {
            const LO = [],
              zO = Object.getOwnPropertyNames(yO.CanvasRenderingContext2D.prototype);
            for (const nO of zO) try {
              if ("function" !== typeof yO.CanvasRenderingContext2D.prototype[nO]) continue;
              const zO = ez(yO.CanvasRenderingContext2D.prototype, nO, (function(LO) {
                return function() {
                  for (var zO = arguments.length, dO = new Array(zO), BO = 0; BO < zO; BO++) dO[BO] = arguments[BO];
                  return Bn(this.canvas, EO, kO, !0) || setTimeout((() => {
                    const EO = bd(dO, yO, this);
                    OO(this.canvas, {
                      type: Tn["2D"],
                      property: nO,
                      args: EO
                    })
                  }), 0), LO.apply(this, dO)
                }
              }));
              LO.push(zO)
            } catch {
              const EO = kn(yO.CanvasRenderingContext2D.prototype, nO, {
                set(yO) {
                  OO(this.canvas, {
                    type: Tn["2D"],
                    property: nO,
                    args: [yO],
                    setter: !0
                  })
                }
              });
              LO.push(EO)
            }
            return () => {
              LO.forEach((OO => OO()))
            }
          }(this.processMutation.bind(this), OO, yO, EO),
          zO = function(OO, yO, EO, kO) {
            const LO = [];
            return "undefined" !== typeof yO.WebGLRenderingContext && LO.push(...Rd(yO.WebGLRenderingContext.prototype, Tn.WebGL, OO, EO, kO, yO)), "undefined" !== typeof yO.WebGL2RenderingContext && LO.push(...Rd(yO.WebGL2RenderingContext.prototype, Tn.WebGL2, OO, EO, kO, yO)), () => {
              LO.forEach((OO => OO()))
            }
          }(this.processMutation.bind(this), OO, yO, EO);
        this.resetObservers = () => {
          kO(), LO(), zO()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const OO = yO => {
          this.rafStamps.latestId = yO, requestAnimationFrame(OO)
        };
        requestAnimationFrame(OO)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((OO, yO) => {
          const EO = this.mirror.getId(yO);
          this.flushPendingCanvasMutationFor(yO, EO)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(OO, yO) {
        if (this.frozen || this.locked) return;
        const EO = this.pendingCanvasMutations.get(OO);
        if (!EO || -1 === yO) return;
        const kO = EO.map((OO => {
            const {
              type: yO,
              ...EO
            } = OO;
            return EO
          })),
          {
            type: LO
          } = EO[0];
        this.mutationCb({
          id: yO,
          type: LO,
          commands: kO
        }), this.pendingCanvasMutations.delete(OO)
      }
    }
    class Gd {
      constructor(OO) {
        zO(this, "trackedLinkElements", new WeakSet), zO(this, "mutationCb"), zO(this, "adoptedStyleSheetCb"), zO(this, "styleMirror", new fn), this.mutationCb = OO.mutationCb, this.adoptedStyleSheetCb = OO.adoptedStyleSheetCb
      }
      attachLinkElement(OO, yO) {
        "_cssText" in yO.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: yO.id,
            attributes: yO.attributes
          }]
        }), this.trackLinkElement(OO)
      }
      trackLinkElement(OO) {
        this.trackedLinkElements.has(OO) || (this.trackedLinkElements.add(OO), this.trackStylesheetInLinkElement(OO))
      }
      adoptStyleSheets(OO, yO) {
        if (0 === OO.length) return;
        const EO = {
            id: yO,
            styleIds: []
          },
          kO = [];
        for (const LO of OO) {
          let OO;
          this.styleMirror.has(LO) ? OO = this.styleMirror.getId(LO) : (OO = this.styleMirror.add(LO), kO.push({
            styleId: OO,
            rules: Array.from(LO.rules || CSSRule, ((OO, yO) => ({
              rule: GO(OO, LO.href),
              index: yO
            })))
          })), EO.styleIds.push(OO)
        }
        kO.length > 0 && (EO.styles = kO), this.adoptedStyleSheetCb(EO)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(OO) {}
    }
    class Zd {
      constructor() {
        zO(this, "nodeMap", new WeakMap), zO(this, "active", !1)
      }
      inOtherBuffer(OO, yO) {
        const EO = this.nodeMap.get(OO);
        return EO && Array.from(EO).some((OO => OO !== yO))
      }
      add(OO, yO) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(OO, (this.nodeMap.get(OO) || new Set).add(yO))
      }
      destroy() {}
    }
    let vd, Jd, pd, md = !1;
    try {
      if (2 !== Array.from([1], (OO => 2 * OO))[0]) {
        const OO = document.createElement("iframe");
        document.body.appendChild(OO), Array.from = (null == (kO = OO.contentWindow) ? void 0 : kO.Array.from) || Array.from, document.body.removeChild(OO)
      }
    } catch (DB) {
      console.debug("Unable to override Array.from", DB)
    }
    const jd = vO();

    function sd() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: yO,
        checkoutEveryNms: EO,
        checkoutEveryNth: kO,
        blockClass: LO = "rr-block",
        blockSelector: zO = null,
        ignoreClass: nO = "rr-ignore",
        ignoreSelector: dO = null,
        maskTextClass: BO = "rr-mask",
        maskTextSelector: HO = null,
        inlineStylesheet: QO = !0,
        maskAllInputs: hO,
        maskInputOptions: VO,
        slimDOMOptions: tO,
        maskInputFn: gO,
        maskTextFn: wO,
        hooks: bO,
        packFn: DO,
        sampling: UO = {},
        dataURLOptions: RO = {},
        mousemoveWait: KO,
        recordDOM: cO = !0,
        recordCanvas: FO = !1,
        recordCrossOriginIframes: fO = !1,
        recordAfter: GO = ("DOMContentLoaded" === OO.recordAfter ? OO.recordAfter : "load"),
        userTriggeredOnInput: vO = !1,
        collectFonts: JO = !1,
        inlineImages: pO = !1,
        plugins: mO,
        keepIframeSrcFn: jO = () => !1,
        ignoreCSSAttributes: sO = new Set([]),
        errorHandler: oO
      } = OO;
      Cn = oO;
      const iO = !fO || window.parent === window;
      let lO = !1;
      if (!iO) try {
        window.parent.document && (lO = !1)
      } catch (WO) {
        lO = !0
      }
      if (iO && !yO) throw new Error("emit function is required");
      if (!iO && !lO) return () => {};
      void 0 !== KO && void 0 === UO.mousemove && (UO.mousemove = KO), jd.reset();
      const TO = !0 === hO ? {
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
        } : void 0 !== VO ? VO : {
          password: !0
        },
        uO = dy(tO);
      let qO;
      tn();
      let xO = 0;
      const NO = OO => {
        for (const yO of mO || []) yO.eventProcessor && (OO = yO.eventProcessor(OO));
        return DO && !lO && (OO = DO(OO)), OO
      };
      vd = (OO, LO) => {
        var zO;
        const nO = OO;
        if (nO.timestamp = Az(), !(null == (zO = rn[0]) ? void 0 : zO.isFrozen()) || nO.type === pn.FullSnapshot || nO.type === pn.IncrementalSnapshot && nO.data.source === mn.Mutation || rn.forEach((OO => OO.unfreeze())), iO) null == yO || yO(NO(nO), LO);
        else if (lO) {
          const OO = {
            type: "rrweb",
            event: NO(nO),
            origin: window.location.origin,
            isCheckout: LO
          };
          window.parent.postMessage(OO, "*")
        }
        if (nO.type === pn.FullSnapshot) qO = nO, xO = 0;
        else if (nO.type === pn.IncrementalSnapshot) {
          if (nO.data.source === mn.Mutation && nO.data.isAttachIframe) return;
          xO++;
          const OO = kO && xO >= kO,
            yO = EO && nO.timestamp - qO.timestamp > EO;
          (OO || yO) && Jd(!0)
        }
      };
      const IO = OO => {
          vd({
            type: pn.IncrementalSnapshot,
            data: {
              source: mn.Mutation,
              ...OO
            }
          })
        },
        YO = OO => vd({
          type: pn.IncrementalSnapshot,
          data: {
            source: mn.Scroll,
            ...OO
          }
        }),
        XO = OO => vd({
          type: pn.IncrementalSnapshot,
          data: {
            source: mn.CanvasMutation,
            ...OO
          }
        }),
        aO = new Gd({
          mutationCb: IO,
          adoptedStyleSheetCb: OO => vd({
            type: pn.IncrementalSnapshot,
            data: {
              source: mn.AdoptedStyleSheet,
              ...OO
            }
          })
        }),
        CO = new Bd({
          mirror: jd,
          mutationCb: IO,
          stylesheetManager: aO,
          recordCrossOriginIframes: fO,
          wrappedEmit: vd
        });
      for (const ZO of mO || []) ZO.getMirror && ZO.getMirror({
        nodeMirror: jd,
        crossOriginIframeMirror: CO.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: CO.crossOriginIframeStyleMirror
      });
      const PO = new Zd;
      pd = new fd({
        recordCanvas: FO,
        mutationCb: XO,
        win: window,
        blockClass: LO,
        blockSelector: zO,
        mirror: jd,
        sampling: UO.canvas,
        dataURLOptions: RO
      });
      const rO = new Hd({
        mutationCb: IO,
        scrollCb: YO,
        bypassOptions: {
          blockClass: LO,
          blockSelector: zO,
          maskTextClass: BO,
          maskTextSelector: HO,
          inlineStylesheet: QO,
          maskInputOptions: TO,
          dataURLOptions: RO,
          maskTextFn: wO,
          maskInputFn: gO,
          recordCanvas: FO,
          inlineImages: pO,
          sampling: UO,
          slimDOMOptions: uO,
          iframeManager: CO,
          stylesheetManager: aO,
          canvasManager: pd,
          keepIframeSrcFn: jO,
          processedNodeManager: PO
        },
        mirror: jd
      });
      Jd = function() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!cO) return;
        vd({
          type: pn.Meta,
          data: {
            href: window.location.href,
            width: nn(),
            height: zn()
          }
        }, OO), aO.reset(), rO.init(), rn.forEach((OO => OO.lock()));
        const yO = function(OO, yO) {
          const {
            mirror: EO = new ZO,
            blockClass: kO = "rr-block",
            blockSelector: LO = null,
            maskTextClass: zO = "rr-mask",
            maskTextSelector: nO = null,
            inlineStylesheet: dO = !0,
            inlineImages: BO = !1,
            recordCanvas: HO = !1,
            maskAllInputs: QO = !1,
            maskTextFn: hO,
            maskInputFn: VO,
            slimDOM: tO = !1,
            dataURLOptions: gO,
            preserveWhiteSpace: wO,
            onSerialize: bO,
            onIframeLoad: DO,
            iframeLoadTimeout: UO,
            onStylesheetLoad: RO,
            stylesheetLoadTimeout: KO,
            keepIframeSrcFn: cO = () => !1
          } = yO;
          return By(OO, {
            doc: OO,
            mirror: EO,
            blockClass: kO,
            blockSelector: LO,
            maskTextClass: zO,
            maskTextSelector: nO,
            skipChild: !1,
            inlineStylesheet: dO,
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
            maskTextFn: hO,
            maskInputFn: VO,
            slimDOMOptions: dy(tO),
            dataURLOptions: gO,
            inlineImages: BO,
            recordCanvas: HO,
            preserveWhiteSpace: wO,
            onSerialize: bO,
            onIframeLoad: DO,
            iframeLoadTimeout: UO,
            onStylesheetLoad: RO,
            stylesheetLoadTimeout: KO,
            keepIframeSrcFn: cO,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: jd,
          blockClass: LO,
          blockSelector: zO,
          maskTextClass: BO,
          maskTextSelector: HO,
          inlineStylesheet: QO,
          maskAllInputs: TO,
          maskTextFn: wO,
          maskInputFn: gO,
          slimDOM: uO,
          dataURLOptions: RO,
          recordCanvas: FO,
          inlineImages: pO,
          onSerialize: OO => {
            bn(OO, jd) && CO.addIframe(OO), Dn(OO, jd) && aO.trackLinkElement(OO), Rn(OO) && rO.addShadowRoot(Sz.shadowRoot(OO), document)
          },
          onIframeLoad: (OO, yO) => {
            CO.attachIframe(OO, yO), rO.observeAttachShadow(OO)
          },
          onStylesheetLoad: (OO, yO) => {
            aO.attachLinkElement(OO, yO)
          },
          keepIframeSrcFn: jO
        });
        if (!yO) return console.warn("Failed to snapshot the document");
        vd({
          type: pn.FullSnapshot,
          data: {
            node: yO,
            initialOffset: Ln(window)
          }
        }, OO), rn.forEach((OO => OO.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && aO.adoptStyleSheets(document.adoptedStyleSheets, jd.getId(document))
      };
      try {
        const OO = [],
          yO = OO => {
            var yO;
            return Pn(Ld)({
              mutationCb: IO,
              mousemoveCb: (OO, yO) => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: yO,
                  positions: OO
                }
              }),
              mouseInteractionCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.MouseInteraction,
                  ...OO
                }
              }),
              scrollCb: YO,
              viewportResizeCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.ViewportResize,
                  ...OO
                }
              }),
              inputCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.Input,
                  ...OO
                }
              }),
              mediaInteractionCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.MediaInteraction,
                  ...OO
                }
              }),
              styleSheetRuleCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.StyleSheetRule,
                  ...OO
                }
              }),
              styleDeclarationCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.StyleDeclaration,
                  ...OO
                }
              }),
              canvasMutationCb: XO,
              fontCb: OO => vd({
                type: pn.IncrementalSnapshot,
                data: {
                  source: mn.Font,
                  ...OO
                }
              }),
              selectionCb: OO => {
                vd({
                  type: pn.IncrementalSnapshot,
                  data: {
                    source: mn.Selection,
                    ...OO
                  }
                })
              },
              customElementCb: OO => {
                vd({
                  type: pn.IncrementalSnapshot,
                  data: {
                    source: mn.CustomElement,
                    ...OO
                  }
                })
              },
              blockClass: LO,
              ignoreClass: nO,
              ignoreSelector: dO,
              maskTextClass: BO,
              maskTextSelector: HO,
              maskInputOptions: TO,
              inlineStylesheet: QO,
              sampling: UO,
              recordDOM: cO,
              recordCanvas: FO,
              inlineImages: pO,
              userTriggeredOnInput: vO,
              collectFonts: JO,
              doc: OO,
              maskInputFn: gO,
              maskTextFn: wO,
              keepIframeSrcFn: jO,
              blockSelector: zO,
              slimDOMOptions: uO,
              dataURLOptions: RO,
              mirror: jd,
              iframeManager: CO,
              stylesheetManager: aO,
              shadowDomManager: rO,
              processedNodeManager: PO,
              canvasManager: pd,
              ignoreCSSAttributes: sO,
              plugins: (null == (yO = null == mO ? void 0 : mO.filter((OO => OO.observer))) ? void 0 : yO.map((OO => ({
                observer: OO.observer,
                options: OO.options,
                callback: yO => vd({
                  type: pn.Plugin,
                  data: {
                    plugin: OO.name,
                    payload: yO
                  }
                })
              })))) || []
            }, bO)
          };
        CO.addLoadListener((EO => {
          try {
            OO.push(yO(EO.contentDocument))
          } catch (kO) {
            console.warn(kO)
          }
        }));
        const EO = () => {
          Jd(), OO.push(yO(document)), md = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? EO() : (OO.push(Mz("DOMContentLoaded", (() => {
          vd({
            type: pn.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === GO && EO()
        }))), OO.push(Mz("load", (() => {
          vd({
            type: pn.Load,
            data: {}
          }), "load" === GO && EO()
        }), window))), () => {
          OO.forEach((OO => {
            try {
              OO()
            } catch (yO) {
              String(yO).toLowerCase().includes("cross-origin") || console.warn(yO)
            }
          })), PO.destroy(), md = !1, Cn = void 0
        }
      } catch (AO) {
        console.warn(AO)
      }
    }

    function od() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in yO.documentElement.style && !0 !== OO.__forceSmoothScrollPolyfill__) return;
      const EO = OO.HTMLElement || OO.Element,
        kO = {
          scroll: OO.scroll || OO.scrollTo,
          scrollBy: OO.scrollBy,
          elementScroll: EO.prototype.scroll || dO,
          scrollIntoView: EO.prototype.scrollIntoView
        },
        LO = OO.performance && OO.performance.now ? OO.performance.now.bind(OO.performance) : Date.now;
      const zO = (nO = OO.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(nO) ? 1 : 0);
      var nO;

      function dO(OO, yO) {
        this.scrollLeft = OO, this.scrollTop = yO
      }

      function BO(OO) {
        if (null === OO || "object" !== typeof OO || void 0 === OO.behavior || "auto" === OO.behavior || "instant" === OO.behavior) return !0;
        if ("object" === typeof OO && "smooth" === OO.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + OO.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function HO(OO, yO) {
        return "Y" === yO ? OO.clientHeight + zO < OO.scrollHeight : "X" === yO ? OO.clientWidth + zO < OO.scrollWidth : void 0
      }

      function QO(yO, EO) {
        const kO = OO.getComputedStyle(yO, null)["overflow" + EO];
        return "auto" === kO || "scroll" === kO
      }

      function hO(OO) {
        const yO = HO(OO, "Y") && QO(OO, "Y"),
          EO = HO(OO, "X") && QO(OO, "X");
        return yO || EO
      }

      function VO(yO) {
        let EO, kO, zO, nO = (LO() - yO.startTime) / 468;
        var dO;
        nO = nO > 1 ? 1 : nO, dO = nO, EO = .5 * (1 - Math.cos(Math.PI * dO)), kO = yO.startX + (yO.x - yO.startX) * EO, zO = yO.startY + (yO.y - yO.startY) * EO, yO.method.call(yO.scrollable, kO, zO), kO === yO.x && zO === yO.y || OO.requestAnimationFrame(VO.bind(OO, yO))
      }

      function tO(EO, zO, nO) {
        let BO, HO, QO, hO;
        const tO = LO();
        EO === yO.body ? (BO = OO, HO = OO.scrollX || OO.pageXOffset, QO = OO.scrollY || OO.pageYOffset, hO = kO.scroll) : (BO = EO, HO = EO.scrollLeft, QO = EO.scrollTop, hO = dO), VO({
          scrollable: BO,
          method: hO,
          startTime: tO,
          startX: HO,
          startY: QO,
          x: zO,
          y: nO
        })
      }
      OO.scroll = OO.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== BO(arguments[0]) ? tO.call(OO, yO.body, void 0 !== arguments[0].left ? ~~arguments[0].left : OO.scrollX || OO.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : OO.scrollY || OO.pageYOffset) : kO.scroll.call(OO, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : OO.scrollX || OO.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : OO.scrollY || OO.pageYOffset))
      }, OO.scrollBy = function() {
        void 0 !== arguments[0] && (BO(arguments[0]) ? kO.scrollBy.call(OO, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : tO.call(OO, yO.body, ~~arguments[0].left + (OO.scrollX || OO.pageXOffset), ~~arguments[0].top + (OO.scrollY || OO.pageYOffset)))
      }, EO.prototype.scroll = EO.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === BO(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void kO.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const OO = arguments[0].left,
          yO = arguments[0].top;
        tO.call(this, this, "undefined" === typeof OO ? this.scrollLeft : ~~OO, "undefined" === typeof yO ? this.scrollTop : ~~yO)
      }, EO.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== BO(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : kO.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, EO.prototype.scrollIntoView = function() {
        if (!0 === BO(arguments[0])) return void kO.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const EO = function(OO) {
            for (; OO !== yO.body && !1 === hO(OO);) OO = OO.parentNode || OO.host;
            return OO
          }(this),
          LO = EO.getBoundingClientRect(),
          zO = this.getBoundingClientRect();
        EO !== yO.body ? (tO.call(this, EO, EO.scrollLeft + zO.left - LO.left, EO.scrollTop + zO.top - LO.top), "fixed" !== OO.getComputedStyle(EO).position && OO.scrollBy({
          left: LO.left,
          top: LO.top,
          behavior: "smooth"
        })) : OO.scrollBy({
          left: zO.left,
          top: zO.top,
          behavior: "smooth"
        })
      }
    }
    sd.addCustomEvent = (OO, yO) => {
      if (!md) throw new Error("please add custom event after start recording");
      vd({
        type: pn.Custom,
        data: {
          tag: OO,
          payload: yO
        }
      })
    }, sd.freezePage = () => {
      rn.forEach((OO => OO.freeze()))
    }, sd.takeFullSnapshot = OO => {
      if (!md) throw new Error("please take full snapshot after start recording");
      Jd(OO)
    }, sd.mirror = jd;
    class ld {
      constructor() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          yO = arguments.length > 1 ? arguments[1] : void 0;
        zO(this, "timeOffset", 0), zO(this, "speed"), zO(this, "actions"), zO(this, "raf", null), zO(this, "lastTimestamp"), this.actions = OO, this.speed = yO.speed
      }
      addAction(OO) {
        const yO = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= OO.delay) this.actions.push(OO);
        else {
          const yO = this.findActionIndex(OO);
          this.actions.splice(yO, 0, OO)
        }
        yO && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let yO = 0,
          EO = this.actions.length - 1;
        for (; yO <= EO;) {
          const kO = Math.floor((yO + EO) / 2);
          if (this.actions[kO].delay < OO.delay) yO = kO + 1;
          else {
            if (!(this.actions[kO].delay > OO.delay)) return kO + 1;
            EO = kO - 1
          }
        }
        return yO
      }
    }

    function Td(OO, yO) {
      if (OO.type === pn.IncrementalSnapshot && OO.data.source === mn.MouseMove && OO.data.positions && OO.data.positions.length) {
        const EO = OO.data.positions[0].timeOffset,
          kO = OO.timestamp + EO;
        return OO.delay = kO - yO, kO - yO
      }
      return OO.delay = OO.timestamp - yO, OO.delay
    }

    function ud(OO, yO) {
      var EO = "function" == typeof Symbol && OO[Symbol.iterator];
      if (!EO) return OO;
      var kO, LO, zO = EO.call(OO),
        nO = [];
      try {
        for (;
          (void 0 === yO || yO-- > 0) && !(kO = zO.next()).done;) nO.push(kO.value)
      } catch (dO) {
        LO = {
          error: dO
        }
      } finally {
        try {
          kO && !kO.done && (EO = zO.return) && EO.call(zO)
        } finally {
          if (LO) throw LO.error
        }
      }
      return nO
    }
    var qd, xd;
    (xd = qd || (qd = {}))[xd.NotStarted = 0] = "NotStarted", xd[xd.Running = 1] = "Running", xd[xd.Stopped = 2] = "Stopped";
    var Nd = {
      type: "xstate.init"
    };

    function Id(OO) {
      return void 0 === OO ? [] : [].concat(OO)
    }

    function Yd(OO) {
      return {
        type: "xstate.assign",
        assignment: OO
      }
    }

    function Xd(OO, yO) {
      return "string" == typeof(OO = "string" == typeof OO && yO && yO[OO] ? yO[OO] : OO) ? {
        type: OO
      } : "function" == typeof OO ? {
        type: OO.name,
        exec: OO
      } : OO
    }

    function Cd(OO) {
      return function(yO) {
        return OO === yO
      }
    }

    function Pd(OO) {
      return "string" == typeof OO ? {
        type: OO
      } : OO
    }

    function rd(OO, yO) {
      return {
        value: OO,
        context: yO,
        actions: [],
        changed: !1,
        matches: Cd(OO)
      }
    }

    function Wd(OO, yO, EO) {
      var kO = yO,
        LO = !1;
      return [OO.filter((function(OO) {
        if ("xstate.assign" === OO.type) {
          LO = !0;
          var yO = Object.assign({}, kO);
          return "function" == typeof OO.assignment ? yO = OO.assignment(kO, EO) : Object.keys(OO.assignment).forEach((function(LO) {
            yO[LO] = "function" == typeof OO.assignment[LO] ? OO.assignment[LO](kO, EO) : OO.assignment[LO]
          })), kO = yO, !1
        }
        return !0
      })), kO, LO]
    }

    function Ad(OO, yO) {
      void 0 === yO && (yO = {});
      var EO = ud(Wd(Id(OO.states[OO.initial].entry).map((function(OO) {
          return Xd(OO, yO.actions)
        })), OO.context, Nd), 2),
        kO = EO[0],
        LO = EO[1],
        zO = {
          config: OO,
          _options: yO,
          initialState: {
            value: OO.initial,
            actions: kO,
            context: LO,
            matches: Cd(OO.initial)
          },
          transition: function(yO, EO) {
            var kO, LO, nO = "string" == typeof yO ? {
                value: yO,
                context: OO.context
              } : yO,
              dO = nO.value,
              BO = nO.context,
              HO = Pd(EO),
              QO = OO.states[dO];
            if (QO.on) {
              var hO = Id(QO.on[HO.type]);
              try {
                for (var VO = function(OO) {
                    var yO = "function" == typeof Symbol && Symbol.iterator,
                      EO = yO && OO[yO],
                      kO = 0;
                    if (EO) return EO.call(OO);
                    if (OO && "number" == typeof OO.length) return {
                      next: function() {
                        return OO && kO >= OO.length && (OO = void 0), {
                          value: OO && OO[kO++],
                          done: !OO
                        }
                      }
                    };
                    throw new TypeError(yO ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(hO), tO = VO.next(); !tO.done; tO = VO.next()) {
                  var gO = tO.value;
                  if (void 0 === gO) return rd(dO, BO);
                  var wO = "string" == typeof gO ? {
                      target: gO
                    } : gO,
                    bO = wO.target,
                    DO = wO.actions,
                    UO = void 0 === DO ? [] : DO,
                    RO = wO.cond,
                    KO = void 0 === RO ? function() {
                      return !0
                    } : RO,
                    cO = void 0 === bO,
                    FO = null != bO ? bO : dO,
                    fO = OO.states[FO];
                  if (KO(BO, HO)) {
                    var GO = ud(Wd((cO ? Id(UO) : [].concat(QO.exit, UO, fO.entry).filter((function(OO) {
                        return OO
                      }))).map((function(OO) {
                        return Xd(OO, zO._options.actions)
                      })), BO, HO), 3),
                      ZO = GO[0],
                      vO = GO[1],
                      JO = GO[2],
                      pO = null != bO ? bO : dO;
                    return {
                      value: pO,
                      context: vO,
                      actions: ZO,
                      changed: bO !== dO || ZO.length > 0 || JO,
                      matches: Cd(pO)
                    }
                  }
                }
              } catch (xd) {
                kO = {
                  error: xd
                }
              } finally {
                try {
                  tO && !tO.done && (LO = VO.return) && LO.call(VO)
                } finally {
                  if (kO) throw kO.error
                }
              }
            }
            return rd(dO, BO)
          }
        };
      return zO
    }
    var ed = function(OO, yO) {
      return OO.actions.forEach((function(EO) {
        var kO = EO.exec;
        return kO && kO(OO.context, yO)
      }))
    };

    function Sd(OO) {
      var yO = OO.initialState,
        EO = qd.NotStarted,
        kO = new Set,
        LO = {
          _machine: OO,
          send: function(LO) {
            EO === qd.Running && (yO = OO.transition(yO, LO), ed(yO, Pd(LO)), kO.forEach((function(OO) {
              return OO(yO)
            })))
          },
          subscribe: function(OO) {
            return kO.add(OO), OO(yO), {
              unsubscribe: function() {
                return kO.delete(OO)
              }
            }
          },
          start: function(kO) {
            if (kO) {
              var zO = "object" == typeof kO ? kO : {
                context: OO.config.context,
                value: kO
              };
              yO = {
                value: zO.value,
                actions: [],
                context: zO.context,
                matches: Cd(zO.value)
              }
            }
            return EO = qd.Running, ed(yO, Nd), LO
          },
          stop: function() {
            return EO = qd.Stopped, kO.clear(), LO
          },
          get state() {
            return yO
          },
          get status() {
            return EO
          }
        };
      return LO
    }

    function Md(OO, yO) {
      let {
        getCastFn: EO,
        applyEventsSynchronously: kO,
        emitter: LO
      } = yO;
      return Sd(Ad({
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
          castEvent: Yd({
            lastPlayedEvent: (OO, yO) => "CAST_EVENT" === yO.type ? yO.payload.event : OO.lastPlayedEvent
          }),
          recordTimeOffset: Yd(((OO, yO) => {
            let EO = OO.timeOffset;
            return "payload" in yO && "timeOffset" in yO.payload && (EO = yO.payload.timeOffset), {
              ...OO,
              timeOffset: EO,
              baselineTime: OO.events[0].timestamp + EO
            }
          })),
          play(OO) {
            var yO;
            const {
              timer: zO,
              events: nO,
              baselineTime: dO,
              lastPlayedEvent: BO
            } = OO;
            zO.clear();
            for (const EO of nO) Td(EO, dO);
            const HO = function(OO, yO) {
              for (let EO = OO.length - 1; EO >= 0; EO--) {
                const kO = OO[EO];
                if (kO.type === pn.Meta && kO.timestamp <= yO) return OO.slice(EO)
              }
              return OO
            }(nO, dO);
            let QO = null == BO ? void 0 : BO.timestamp;
            (null == BO ? void 0 : BO.type) === pn.IncrementalSnapshot && BO.data.source === mn.MouseMove && (QO = BO.timestamp + (null == (yO = BO.data.positions[0]) ? void 0 : yO.timeOffset)), dO < (QO || 0) && LO.emit(qn.PlayBack);
            const hO = new Array;
            for (const kO of HO)
              if (!(QO && QO < dO && (kO.timestamp <= QO || kO === BO)))
                if (kO.timestamp < dO) hO.push(kO);
                else {
                  const OO = EO(kO, !1);
                  zO.addAction({
                    doAction: () => {
                      OO()
                    },
                    delay: kO.delay
                  })
                } kO(hO), LO.emit(qn.Flush), zO.start()
          },
          pause(OO) {
            OO.timer.clear()
          },
          resetLastPlayedEvent: Yd((OO => ({
            ...OO,
            lastPlayedEvent: null
          }))),
          startLive: Yd({
            baselineTime: (OO, yO) => (OO.timer.start(), "TO_LIVE" === yO.type && yO.payload.baselineTime ? yO.payload.baselineTime : Date.now())
          }),
          addEvent: Yd(((OO, yO) => {
            const {
              baselineTime: kO,
              timer: LO,
              events: zO
            } = OO;
            if ("ADD_EVENT" === yO.type) {
              const {
                event: OO
              } = yO.payload;
              Td(OO, kO);
              let nO = zO.length - 1;
              if (!zO[nO] || zO[nO].timestamp <= OO.timestamp) zO.push(OO);
              else {
                let yO = -1,
                  EO = 0;
                for (; EO <= nO;) {
                  const yO = Math.floor((EO + nO) / 2);
                  zO[yO].timestamp <= OO.timestamp ? EO = yO + 1 : nO = yO - 1
                } - 1 === yO && (yO = EO), zO.splice(yO, 0, OO)
              }
              const dO = OO.timestamp < kO,
                BO = EO(OO, dO);
              dO ? BO() : LO.isActive() && LO.addAction({
                doAction: () => {
                  BO()
                },
                delay: OO.delay
              })
            }
            return {
              ...OO,
              events: zO
            }
          }))
        }
      }))
    }
    const OB = new Map;

    function yB(OO, yO) {
      let EO = OB.get(OO);
      return EO || (EO = new Map, OB.set(OO, EO)), EO.has(yO) || EO.set(yO, []), EO.get(yO)
    }

    function EB(OO, yO, EO) {
      return async kO => {
        if (kO && "object" === typeof kO && "rr_type" in kO) {
          if (EO && (EO.isUnchanged = !1), "ImageBitmap" === kO.rr_type && "args" in kO) {
            const LO = await EB(OO, yO, EO)(kO.args);
            return await createImageBitmap.apply(null, LO)
          }
          if ("index" in kO) {
            if (EO || null === yO) return kO;
            const {
              rr_type: OO,
              index: LO
            } = kO;
            return yB(yO, OO)[LO]
          }
          if ("args" in kO) {
            const {
              rr_type: LO,
              args: zO
            } = kO;
            return new(0, window[LO])(...await Promise.all(zO.map(EB(OO, yO, EO))))
          }
          if ("base64" in kO) return function(OO) {
            var yO, EO, kO, LO, zO, nO = .75 * OO.length,
              dO = OO.length,
              BO = 0;
            "=" === OO[OO.length - 1] && (nO--, "=" === OO[OO.length - 2] && nO--);
            var HO = new ArrayBuffer(nO),
              QO = new Uint8Array(HO);
            for (yO = 0; yO < dO; yO += 4) EO = hd[OO.charCodeAt(yO)], kO = hd[OO.charCodeAt(yO + 1)], LO = hd[OO.charCodeAt(yO + 2)], zO = hd[OO.charCodeAt(yO + 3)], QO[BO++] = EO << 2 | kO >> 4, QO[BO++] = (15 & kO) << 4 | LO >> 2, QO[BO++] = (3 & LO) << 6 | 63 & zO;
            return HO
          }(kO.base64);
          if ("src" in kO) {
            const yO = OO.get(kO.src);
            if (yO) return yO;
            {
              const yO = new Image;
              return yO.src = kO.src, OO.set(kO.src, yO), yO
            }
          }
          if ("data" in kO && "Blob" === kO.rr_type) {
            const LO = await Promise.all(kO.data.map(EB(OO, yO, EO)));
            return new Blob(LO, {
              type: kO.type
            })
          }
        } else if (Array.isArray(kO)) {
          return await Promise.all(kO.map(EB(OO, yO, EO)))
        }
        return kO
      }
    }
    const kB = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function LB(OO) {
      let {
        mutation: yO,
        target: EO,
        type: kO,
        imageMap: LO,
        errorHandler: zO
      } = OO;
      try {
        const OO = function(OO, yO) {
          try {
            return yO === Tn.WebGL ? OO.getContext("webgl") || OO.getContext("experimental-webgl") : OO.getContext("webgl2")
          } catch (EO) {
            return null
          }
        }(EO, kO);
        if (!OO) return;
        if (yO.setter) return void(OO[yO.property] = yO.args[0]);
        const zO = OO[yO.property],
          nO = await Promise.all(yO.args.map(EB(LO, OO)));
        ! function(OO, yO) {
          if (!(null == yO ? void 0 : yO.constructor)) return;
          const {
            name: EO
          } = yO.constructor;
          if (!kB.includes(EO)) return;
          const kO = yB(OO, EO);
          kO.includes(yO) || kO.push(yO)
        }(OO, zO.apply(OO, nO))
      } catch (nO) {
        zO(yO, nO)
      }
    }
    async function zB(OO) {
      let {
        event: yO,
        mutation: EO,
        target: kO,
        imageMap: LO,
        canvasEventMap: zO,
        errorHandler: nO
      } = OO;
      try {
        const OO = zO.get(yO) || EO,
          dO = "commands" in OO ? OO.commands : [OO];
        if ([Tn.WebGL, Tn.WebGL2].includes(EO.type)) {
          for (let OO = 0; OO < dO.length; OO++) {
            const yO = dO[OO];
            await LB({
              mutation: yO,
              type: EO.type,
              target: kO,
              imageMap: LO,
              errorHandler: nO
            })
          }
          return
        }
        await async function(OO) {
          let {
            event: yO,
            mutations: EO,
            target: kO,
            imageMap: LO,
            errorHandler: zO
          } = OO;
          const nO = kO.getContext("2d");
          if (!nO) return void zO(EO[0], new Error("Canvas context is null"));
          const dO = EO.map((async OO => Promise.all(OO.args.map(EB(LO, nO)))));
          (await Promise.all(dO)).forEach(((OO, kO) => {
            const dO = EO[kO];
            try {
              if (dO.setter) return void(nO[dO.property] = dO.args[0]);
              const EO = nO[dO.property];
              "drawImage" === dO.property && "string" === typeof dO.args[0] ? (LO.get(yO), EO.apply(nO, dO.args)) : EO.apply(nO, OO)
            } catch (BO) {
              zO(dO, BO)
            }
          }))
        }({
          event: yO,
          mutations: dO,
          target: kO,
          imageMap: LO,
          errorHandler: nO
        })
      } catch (dO) {
        nO(EO, dO)
      }
    }
    class nB {
      constructor(OO) {
        zO(this, "mediaMap", new Map), zO(this, "warn"), zO(this, "service"), zO(this, "speedService"), zO(this, "emitter"), zO(this, "getCurrentTime"), zO(this, "metadataCallbackMap", new Map), this.warn = OO.warn, this.service = OO.service, this.speedService = OO.speedService, this.emitter = OO.emitter, this.getCurrentTime = OO.getCurrentTime, this.emitter.on(qn.Start, this.start.bind(this)), this.emitter.on(qn.SkipStart, this.start.bind(this)), this.emitter.on(qn.Pause, this.pause.bind(this)), this.emitter.on(qn.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((yO, EO) => {
          this.syncTargetWithState(EO), OO.pause && EO.pause()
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
          time: yO,
          target: EO,
          mediaState: kO
        } = OO;
        if (kO.isPlaying) {
          const OO = (yO - kO.lastInteractionTimeOffset) / 1e3 * kO.playbackRate,
            LO = "duration" in EO && EO.duration;
          if (Number.isNaN(LO)) return void this.waitForMetadata(EO);
          let zO = kO.currentTimeAtLastInteraction + OO;
          EO.loop && !1 !== LO && (zO %= LO), EO.currentTime = zO
        } else EO.pause(), EO.currentTime = kO.currentTimeAtLastInteraction
      }
      waitForMetadata(OO) {
        if (this.metadataCallbackMap.has(OO)) return;
        if (!("addEventListener" in OO)) return;
        const yO = () => {
          this.metadataCallbackMap.delete(OO);
          const yO = this.mediaMap.get(OO);
          yO && this.seekTo({
            time: this.getCurrentTime(),
            target: OO,
            mediaState: yO
          })
        };
        this.metadataCallbackMap.set(OO, yO), OO.addEventListener("loadedmetadata", yO, {
          once: !0
        })
      }
      getMediaStateFromMutation(OO) {
        let {
          target: yO,
          timeOffset: EO,
          mutation: kO
        } = OO;
        const LO = this.mediaMap.get(yO),
          {
            type: zO,
            playbackRate: nO,
            currentTime: dO,
            muted: BO,
            volume: HO,
            loop: QO
          } = kO;
        return {
          isPlaying: zO === un.Play || zO !== un.Pause && ((null == LO ? void 0 : LO.isPlaying) || null !== yO.getAttribute("autoplay")),
          currentTimeAtLastInteraction: dO ?? (null == LO ? void 0 : LO.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: EO,
          playbackRate: nO ?? (null == LO ? void 0 : LO.playbackRate) ?? 1,
          volume: HO ?? (null == LO ? void 0 : LO.volume) ?? 1,
          muted: BO ?? (null == LO ? void 0 : LO.muted) ?? null === yO.getAttribute("muted"),
          loop: QO ?? (null == LO ? void 0 : LO.loop) ?? null === yO.getAttribute("loop")
        }
      }
      syncTargetWithState(OO) {
        const yO = this.mediaMap.get(OO);
        if (!yO) return;
        const {
          muted: EO,
          loop: kO,
          volume: LO,
          isPlaying: zO
        } = yO, nO = this.service.state.matches("paused"), dO = yO.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: OO,
            mediaState: yO
          }), OO.volume !== LO && (OO.volume = LO), OO.muted = EO, OO.loop = kO, OO.playbackRate !== dO && (OO.playbackRate = dO), zO && !nO ? OO.play() : OO.pause()
        } catch (BO) {
          this.warn(`Failed to replay media interactions: ${BO.message||BO}`)
        }
      }
      addMediaElements(OO, yO, EO) {
        if (!["AUDIO", "VIDEO"].includes(OO.nodeName)) return;
        const kO = OO,
          LO = EO.getMeta(kO);
        if (!LO || !("attributes" in LO)) return;
        const zO = this.service.state.matches("paused"),
          nO = LO.attributes;
        let dO = !1;
        dO = nO.rr_mediaState ? "played" === nO.rr_mediaState : null !== kO.getAttribute("autoplay"), dO && zO && kO.pause();
        let BO = 1;
        "number" === typeof nO.rr_mediaPlaybackRate && (BO = nO.rr_mediaPlaybackRate);
        let HO = !1;
        HO = "boolean" === typeof nO.rr_mediaMuted ? nO.rr_mediaMuted : null !== kO.getAttribute("muted");
        let QO = !1;
        QO = "boolean" === typeof nO.rr_mediaLoop ? nO.rr_mediaLoop : null !== kO.getAttribute("loop");
        let hO = 1;
        "number" === typeof nO.rr_mediaVolume && (hO = nO.rr_mediaVolume);
        let VO = 0;
        "number" === typeof nO.rr_mediaCurrentTime && (VO = nO.rr_mediaCurrentTime), this.mediaMap.set(kO, {
          isPlaying: dO,
          currentTimeAtLastInteraction: VO,
          lastInteractionTimeOffset: yO,
          playbackRate: BO,
          volume: hO,
          muted: HO,
          loop: QO
        }), this.syncTargetWithState(kO)
      }
      mediaMutation(OO) {
        let {
          target: yO,
          timeOffset: EO,
          mutation: kO
        } = OO;
        this.mediaMap.set(yO, this.getMediaStateFromMutation({
          target: yO,
          timeOffset: EO,
          mutation: kO
        })), this.syncTargetWithState(yO)
      }
      isSupportedMediaElement(OO) {
        return ["AUDIO", "VIDEO"].includes(OO.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function dB(OO, yO) {
      if ("DIALOG" !== OO.nodeName || OO instanceof yz) return;
      const EO = OO,
        kO = EO.open,
        LO = kO && EO.matches("dialog:modal"),
        zO = EO.getAttribute("rr_open_mode"),
        nO = "string" === typeof(null == yO ? void 0 : yO.attributes.open) || "string" === typeof EO.getAttribute("open"),
        dO = "modal" === zO;
      kO && !(LO && "non-modal" === zO || !LO && dO) || (EO.isConnected ? (kO && EO.close(), nO && (dO ? EO.showModal() : EO.show())) : console.warn("dialog is not attached to the dom", EO))
    }

    function BB(OO, yO) {
      if ("DIALOG" !== OO.nodeName || OO instanceof yz) return;
      const EO = OO;
      EO.isConnected ? null === yO.attributes.open && (EO.removeAttribute("open"), EO.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", EO)
    }
    const HB = function(OO) {
        return {
          all: OO = OO || new Map,
          on: function(yO, EO) {
            var kO = OO.get(yO);
            kO ? kO.push(EO) : OO.set(yO, [EO])
          },
          off: function(yO, EO) {
            var kO = OO.get(yO);
            kO && (EO ? kO.splice(kO.indexOf(EO) >>> 0, 1) : OO.set(yO, []))
          },
          emit: function(yO, EO) {
            var kO = OO.get(yO);
            kO && kO.slice().map((function(OO) {
              OO(EO)
            })), (kO = OO.get("*")) && kO.slice().map((function(OO) {
              OO(yO, EO)
            }))
          }
        }
      },
      QB = "[replayer]",
      hB = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function VB(OO) {
      return OO.type == pn.IncrementalSnapshot && (OO.data.source == mn.TouchMove || OO.data.source == mn.MouseInteraction && OO.data.type == jn.TouchStart)
    }
    class tB {
      constructor(OO, yO) {
        var EO = this;
        if (zO(this, "wrapper"), zO(this, "iframe"), zO(this, "UNSAFE_replayCanvas", !1), zO(this, "service"), zO(this, "speedService"), zO(this, "config"), zO(this, "usingVirtualDom", !1), zO(this, "virtualDom", new fz), zO(this, "mouse"), zO(this, "mouseTail", null), zO(this, "tailPositions", []), zO(this, "emitter", HB()), zO(this, "nextUserInteractionEvent"), zO(this, "legacy_missingNodeRetryMap", {}), zO(this, "cache", eE()), zO(this, "imageMap", new Map), zO(this, "canvasEventMap", new Map), zO(this, "mirror", vO()), zO(this, "styleMirror", new fn), zO(this, "mediaManager"), zO(this, "firstFullSnapshot", null), zO(this, "newDocumentQueue", []), zO(this, "mousePos", null), zO(this, "touchActive", null), zO(this, "lastMouseDownEvent", null), zO(this, "lastHoveredRootNode"), zO(this, "lastSelectionData", null), zO(this, "constructedStyleMutations", []), zO(this, "adoptedStyleSheets", []), zO(this, "handleResize", (OO => {
            this.iframe.style.display = "inherit";
            for (const yO of [this.mouseTail, this.iframe]) yO && (yO.setAttribute("width", String(OO.width)), yO.setAttribute("height", String(OO.height)))
          })), zO(this, "applyEventsSynchronously", (OO => {
            for (const yO of OO) {
              switch (yO.type) {
                case pn.DomContentLoaded:
                case pn.Load:
                  continue;
                case pn.FullSnapshot:
                case pn.Meta:
                case pn.Plugin:
                case pn.IncrementalSnapshot:
              }
              this.getCastFn(yO, !0)()
            }
          })), zO(this, "getCastFn", (function(OO) {
            let yO, kO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (OO.type) {
              case pn.DomContentLoaded:
              case pn.Load:
                break;
              case pn.Custom:
                yO = () => {
                  EO.emitter.emit(qn.CustomEvent, OO)
                };
                break;
              case pn.Meta:
                yO = () => EO.emitter.emit(qn.Resize, {
                  width: OO.data.width,
                  height: OO.data.height
                });
                break;
              case pn.FullSnapshot:
                yO = () => {
                  var yO;
                  if (EO.firstFullSnapshot) {
                    if (EO.firstFullSnapshot === OO) return void(EO.firstFullSnapshot = !0)
                  } else EO.firstFullSnapshot = !0;
                  EO.mediaManager.reset(), EO.styleMirror.reset(), EO.rebuildFullSnapshot(OO, kO), null == (yO = EO.iframe.contentWindow) || yO.scrollTo(OO.data.initialOffset)
                };
                break;
              case pn.IncrementalSnapshot:
                yO = () => {
                  if (EO.applyIncremental(OO, kO), !kO && (OO === EO.nextUserInteractionEvent && (EO.nextUserInteractionEvent = null, EO.backToNormal()), EO.config.skipInactive && !EO.nextUserInteractionEvent)) {
                    for (const yO of EO.service.state.context.events)
                      if (!(yO.timestamp <= OO.timestamp) && EO.isUserInteraction(yO)) {
                        yO.delay - OO.delay > EO.config.inactivePeriodThreshold * EO.speedService.state.context.timer.speed && (EO.nextUserInteractionEvent = yO);
                        break
                      } if (EO.nextUserInteractionEvent) {
                      const yO = EO.nextUserInteractionEvent.delay - OO.delay,
                        kO = {
                          speed: Math.min(Math.round(yO / 5e3), EO.config.maxSpeed)
                        };
                      EO.speedService.send({
                        type: "FAST_FORWARD",
                        payload: kO
                      }), EO.emitter.emit(qn.SkipStart, kO)
                    }
                  }
                }
            }
            return () => {
              yO && yO();
              for (const yO of EO.config.plugins || []) yO.handler && yO.handler(OO, kO, {
                replayer: EO
              });
              EO.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: OO
                }
              });
              const LO = EO.service.state.context.events.length - 1;
              if (!EO.config.liveMode && OO === EO.service.state.context.events[LO]) {
                const yO = () => {
                  LO < EO.service.state.context.events.length - 1 || (EO.backToNormal(), EO.service.send("END"), EO.emitter.emit(qn.Finish))
                };
                let kO = 50;
                OO.type === pn.IncrementalSnapshot && OO.data.source === mn.MouseMove && OO.data.positions.length && (kO += Math.max(0, -OO.data.positions[0].timeOffset)), setTimeout(yO, kO)
              }
              EO.emitter.emit(qn.EventCast, OO)
            }
          })), !(null == yO ? void 0 : yO.liveMode) && OO.length < 2) throw new Error("Replayer need at least 2 events.");
        const kO = {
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
          mouseTail: hB,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, kO, yO), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(qn.Resize, this.handleResize), this.setupDom();
        for (const zO of this.config.plugins || []) zO.getMirror && zO.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(qn.Flush, (() => {
          if (this.usingVirtualDom) {
            const EO = {
              mirror: this.mirror,
              applyCanvas: (OO, yO, EO) => {
                zB({
                  event: OO,
                  mutation: yO,
                  target: EO,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (OO, yO) => {
                OO.source === mn.StyleSheetRule ? this.applyStyleSheetRule(OO, yO) : OO.source === mn.StyleDeclaration && this.applyStyleDeclaration(OO, yO)
              },
              afterAppend: (OO, yO) => {
                for (const EO of this.config.plugins || []) EO.onBuild && EO.onBuild(OO, {
                  id: yO,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Uz(this.iframe.contentDocument, this.virtualDom, EO, this.virtualDom.mirror)
            } catch (OO) {
              this.warn(OO)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const OO in this.legacy_missingNodeRetryMap) try {
                const yO = this.legacy_missingNodeRetryMap[OO],
                  kO = Kz(yO.node, this.mirror, this.virtualDom.mirror);
                Uz(kO, yO.node, EO, this.virtualDom.mirror), yO.node = kO
              } catch (yO) {
                this.warn(yO)
              }
            this.constructedStyleMutations.forEach((OO => {
              this.applyStyleSheetMutation(OO)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((OO => {
              this.applyAdoptedStyleSheet(OO)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [OO, yO] = this.lastMouseDownEvent;
            OO.dispatchEvent(yO)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(qn.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const LO = new ld([], {
          speed: this.config.speed
        });
        this.service = Md({
          events: OO.map((OO => yO && yO.unpackFn ? yO.unpackFn(OO) : OO)).sort(((OO, yO) => OO.timestamp - yO.timestamp)),
          timer: LO,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((OO => {
          this.emitter.emit(qn.StateChange, {
            player: OO
          })
        })), this.speedService = Sd(Ad({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: LO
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
            setSpeed: (OO, yO) => {
              "payload" in yO && OO.timer.setSpeed(yO.payload.speed)
            },
            recordSpeed: Yd({
              normalSpeed: OO => OO.timer.speed
            }),
            restoreSpeed: OO => {
              OO.timer.setSpeed(OO.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((OO => {
          this.emitter.emit(qn.StateChange, {
            speed: OO
          })
        })), this.mediaManager = new nB({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const nO = this.service.state.context.events.find((OO => OO.type === pn.Meta)),
          dO = this.service.state.context.events.find((OO => OO.type === pn.FullSnapshot));
        if (nO) {
          const {
            width: OO,
            height: yO
          } = nO.data;
          setTimeout((() => {
            this.emitter.emit(qn.Resize, {
              width: OO,
              height: yO
            })
          }), 0)
        }
        dO && setTimeout((() => {
          var OO;
          this.firstFullSnapshot || (this.firstFullSnapshot = dO, this.rebuildFullSnapshot(dO), null == (OO = this.iframe.contentWindow) || OO.scrollTo(dO.data.initialOffset))
        }), 1), this.service.state.context.events.find(VB) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(OO, yO) {
        return this.emitter.on(OO, yO), this
      }
      off(OO, yO) {
        return this.emitter.off(OO, yO), this
      }
      setConfig(OO) {
        Object.keys(OO).forEach((yO => {
          OO[yO], this.config[yO] = OO[yO]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof OO.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: OO.speed
          }
        }), "undefined" !== typeof OO.mouseTail && (!1 === OO.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const OO = this.service.state.context.events[0],
          yO = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: OO.timestamp,
          endTime: yO.timestamp,
          totalTime: yO.timestamp - OO.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: OO,
          events: yO
        } = this.service.state.context;
        return OO - yO[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var yO, EO;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: OO
          }
        }), null == (EO = null == (yO = this.iframe.contentDocument) ? void 0 : yO.getElementsByTagName("html")[0]) || EO.classList.remove("rrweb-paused"), this.emitter.emit(qn.Start)
      }
      pause(OO) {
        var yO, EO;
        void 0 === OO && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof OO && (this.play(OO), this.service.send({
          type: "PAUSE"
        })), null == (EO = null == (yO = this.iframe.contentDocument) ? void 0 : yO.getElementsByTagName("html")[0]) || EO.classList.add("rrweb-paused"), this.emitter.emit(qn.Pause)
      }
      resume() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(OO), this.emitter.emit(qn.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(qn.Destroy)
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
        const yO = this.config.unpackFn ? this.config.unpackFn(OO) : OO;
        VB(yO) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: yO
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
        this.cache = eE()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(OO) {
          var yO;
          if (!OO.root.isConnected) throw new Error(SE);
          const EO = OO.root.ownerDocument.createElement("iframe");
          for (const [LO, zO] of Object.entries(OO.iframeAttributes || {})) "sandbox" !== LO && EO.setAttribute(LO, zO);
          EO.setAttribute("sandbox", "allow-same-origin"), OO.root.appendChild(EO);
          const kO = EO.contentDocument;
          if (!kO || !EO.contentWindow) throw null == (yO = EO.parentNode) || yO.removeChild(EO), new Error(SE);
          return ME.add(kO), EO
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (od(this.iframe.contentWindow, this.iframe.contentDocument), tn(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const EO = [],
          kO = new Set,
          LO = (yO, LO) => {
            if ("DIALOG" === yO.nodeName && kO.add(yO), this.collectIframeAndAttachDocument(EO, yO), this.mediaManager.isSupportedMediaElement(yO)) {
              const {
                events: EO
              } = this.service.state.context;
              this.mediaManager.addMediaElements(yO, OO.timestamp - EO[0].timestamp, this.mirror)
            }
            for (const OO of this.config.plugins || []) OO.onBuild && OO.onBuild(yO, {
              id: LO,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Lk(OO.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: LO,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), LO(this.iframe.contentDocument, OO.data.node.id);
        for (const {
            mutationInQueue: dO,
            builtNode: BO
          }
          of EO) this.attachDocumentToIframe(dO, BO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== dO));
        const {
          documentElement: zO,
          head: nO
        } = this.iframe.contentDocument;
        this.insertStyleRules(zO, nO), kO.forEach((OO => dB(OO))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(qn.FullsnapshotRebuilded, OO), yO || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(OO, yO) {
        var EO;
        const kO = (LO = this.config.blockClass, [`.${LO} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var LO;
        if (this.config.pauseAnimation && kO.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), kO.length)
          if (this.usingVirtualDom) {
            const EO = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(EO, qz(EO, this.virtualDom.unserializedId)), OO.insertBefore(EO, yO), EO.rules.push({
              source: mn.StyleSheetRule,
              adds: kO.map(((OO, yO) => ({
                rule: OO,
                index: yO
              })))
            })
          } else {
            const LO = document.createElement("style");
            OO.insertBefore(LO, yO);
            for (let OO = 0; OO < kO.length; OO++) null == (EO = LO.sheet) || EO.insertRule(kO[OO], OO)
          }
      }
      attachDocumentToIframe(OO, yO) {
        const EO = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          kO = [],
          LO = new Set,
          zO = (OO, zO) => {
            "DIALOG" === OO.nodeName && LO.add(OO), this.collectIframeAndAttachDocument(kO, OO);
            const nO = EO.getMeta(OO);
            if ((null == nO ? void 0 : nO.type) === xn.Element && "HTML" === (null == nO ? void 0 : nO.tagName.toUpperCase())) {
              const {
                documentElement: OO,
                head: EO
              } = yO.contentDocument;
              this.insertStyleRules(OO, EO)
            }
            if (!this.usingVirtualDom)
              for (const yO of this.config.plugins || []) yO.onBuild && yO.onBuild(OO, {
                id: zO,
                replayer: this
              })
          };
        kk(OO.node, {
          doc: yO.contentDocument,
          mirror: EO,
          hackCss: !0,
          skipChild: !1,
          afterAppend: zO,
          cache: this.cache
        }), zO(yO.contentDocument, OO.node.id);
        for (const {
            mutationInQueue: nO,
            builtNode: dO
          }
          of kO) this.attachDocumentToIframe(nO, dO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== nO));
        LO.forEach((OO => dB(OO)))
      }
      collectIframeAndAttachDocument(OO, yO) {
        if (bn(yO, this.mirror)) {
          const EO = this.newDocumentQueue.find((OO => OO.parentId === this.mirror.getId(yO)));
          EO && OO.push({
            mutationInQueue: EO,
            builtNode: yO
          })
        }
      }
      waitForStylesheetLoad() {
        var OO;
        const yO = null == (OO = this.iframe.contentDocument) ? void 0 : OO.head;
        if (yO) {
          const OO = new Set;
          let EO, kO = this.service.state;
          const LO = () => {
            kO = this.service.state
          };
          this.emitter.on(qn.Start, LO), this.emitter.on(qn.Pause, LO);
          const zO = () => {
            this.emitter.off(qn.Start, LO), this.emitter.off(qn.Pause, LO)
          };
          yO.querySelectorAll('link[rel="stylesheet"]').forEach((yO => {
            yO.sheet || (OO.add(yO), yO.addEventListener("load", (() => {
              OO.delete(yO), 0 === OO.size && -1 !== EO && (kO.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(qn.LoadStylesheetEnd), EO && clearTimeout(EO), zO())
            })))
          })), OO.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(qn.LoadStylesheetStart), EO = setTimeout((() => {
            kO.matches("playing") && this.play(this.getCurrentTime()), EO = -1, zO()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const OO = [];
        for (const yO of this.service.state.context.events)
          if (yO.type === pn.IncrementalSnapshot && yO.data.source === mn.CanvasMutation) {
            OO.push(this.deserializeAndPreloadCanvasEvents(yO.data, yO));
            ("commands" in yO.data ? yO.data.commands : [yO.data]).forEach((OO => {
              this.preloadImages(OO, yO)
            }))
          } return Promise.all(OO)
      }
      preloadImages(OO, yO) {
        if ("drawImage" === OO.property && "string" === typeof OO.args[0] && !this.imageMap.has(yO)) {
          const OO = document.createElement("canvas"),
            yO = OO.getContext("2d"),
            EO = null == yO ? void 0 : yO.createImageData(OO.width, OO.height);
          null == yO || yO.putImageData(EO, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(OO, yO) {
        if (!this.canvasEventMap.has(yO)) {
          const EO = {
            isUnchanged: !0
          };
          if ("commands" in OO) {
            const kO = await Promise.all(OO.commands.map((async OO => {
              const yO = await Promise.all(OO.args.map(EB(this.imageMap, null, EO)));
              return {
                ...OO,
                args: yO
              }
            })));
            !1 === EO.isUnchanged && this.canvasEventMap.set(yO, {
              ...OO,
              commands: kO
            })
          } else {
            const kO = await Promise.all(OO.args.map(EB(this.imageMap, null, EO)));
            !1 === EO.isUnchanged && this.canvasEventMap.set(yO, {
              ...OO,
              args: kO
            })
          }
        }
      }
      applyIncremental(OO, yO) {
        var EO, kO, LO;
        const {
          data: zO
        } = OO;
        switch (zO.source) {
          case mn.Mutation:
            try {
              this.applyMutation(zO, yO)
            } catch (nO) {
              this.warn(`Exception in mutation ${nO.message||nO}`, zO)
            }
            break;
          case mn.Drag:
          case mn.TouchMove:
          case mn.MouseMove:
            if (yO) {
              const OO = zO.positions[zO.positions.length - 1];
              this.mousePos = {
                x: OO.x,
                y: OO.y,
                id: OO.id,
                debugData: zO
              }
            } else zO.positions.forEach((EO => {
              const kO = {
                doAction: () => {
                  this.moveAndHover(EO.x, EO.y, EO.id, yO, zO)
                },
                delay: EO.timeOffset + OO.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(kO)
            })), this.timer.addAction({
              doAction() {},
              delay: OO.delay - (null == (EO = zO.positions[0]) ? void 0 : EO.timeOffset)
            });
            break;
          case mn.MouseInteraction: {
            if (-1 === zO.id) break;
            const OO = new Event(pO(jn[zO.type])),
              EO = this.mirror.mN(zO.id);
            if (!EO) return this.debugNodeNotFound(zO, zO.id);
            this.emitter.emit(qn.MouseInteraction, {
              type: zO.type,
              target: EO
            });
            const {
              triggerFocus: kO
            } = this.config;
            switch (zO.type) {
              case jn.Blur:
                "blur" in EO && EO.blur();
                break;
              case jn.Focus:
                kO && EO.focus && EO.focus({
                  preventScroll: !0
                });
                break;
              case jn.Click:
              case jn.TouchStart:
              case jn.TouchEnd:
              case jn.MouseDown:
              case jn.MouseUp:
                yO ? (zO.type === jn.TouchStart ? this.touchActive = !0 : zO.type === jn.TouchEnd && (this.touchActive = !1), zO.type === jn.MouseDown ? this.lastMouseDownEvent = [EO, OO] : zO.type === jn.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: zO.x || 0,
                  y: zO.y || 0,
                  id: zO.id,
                  debugData: zO
                }) : (zO.type === jn.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(zO.x || 0, zO.y || 0, zO.id, yO, zO), zO.type === jn.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : zO.type === jn.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : zO.type === jn.TouchEnd ? this.mouse.classList.remove("touch-active") : EO.dispatchEvent(OO));
                break;
              case jn.TouchCancel:
                yO ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                EO.dispatchEvent(OO)
            }
            break
          }
          case mn.Scroll:
            if (-1 === zO.id) break;
            if (this.usingVirtualDom) {
              const OO = this.virtualDom.mirror.mN(zO.id);
              if (!OO) return this.debugNodeNotFound(zO, zO.id);
              OO.scrollData = zO;
              break
            }
            this.applyScroll(zO, yO);
            break;
          case mn.ViewportResize:
            this.emitter.emit(qn.Resize, {
              width: zO.width,
              height: zO.height
            });
            break;
          case mn.Input:
            if (-1 === zO.id) break;
            if (this.usingVirtualDom) {
              const OO = this.virtualDom.mirror.mN(zO.id);
              if (!OO) return this.debugNodeNotFound(zO, zO.id);
              OO.inputData = zO;
              break
            }
            this.applyInput(zO);
            break;
          case mn.MediaInteraction: {
            const yO = this.usingVirtualDom ? this.virtualDom.mirror.mN(zO.id) : this.mirror.mN(zO.id);
            if (!yO) return this.debugNodeNotFound(zO, zO.id);
            const EO = yO,
              {
                events: kO
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: EO,
              timeOffset: OO.timestamp - kO[0].timestamp,
              mutation: zO
            });
            break
          }
          case mn.StyleSheetRule:
          case mn.StyleDeclaration:
            this.usingVirtualDom ? zO.styleId ? this.constructedStyleMutations.push(zO) : zO.id && (null == (kO = this.virtualDom.mirror.mN(zO.id)) || kO.rules.push(zO)) : this.applyStyleSheetMutation(zO);
            break;
          case mn.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const yO = this.virtualDom.mirror.mN(zO.id);
              if (!yO) return this.debugNodeNotFound(zO, zO.id);
              yO.canvasMutations.push({
                event: OO,
                mutation: zO
              })
            } else {
              const yO = this.mirror.mN(zO.id);
              if (!yO) return this.debugNodeNotFound(zO, zO.id);
              zB({
                event: OO,
                mutation: zO,
                target: yO,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case mn.Font:
            try {
              const OO = new FontFace(zO.family, zO.buffer ? new Uint8Array(JSON.parse(zO.fontSource)) : zO.fontSource, zO.descriptors);
              null == (LO = this.iframe.contentDocument) || LO.fonts.add(OO)
            } catch (nO) {
              this.warn(nO)
            }
            break;
          case mn.Selection:
            if (yO) {
              this.lastSelectionData = zO;
              break
            }
            this.applySelection(zO);
            break;
          case mn.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(zO) : this.applyAdoptedStyleSheet(zO)
        }
      }
      applyMutation(OO, yO) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && yO && (this.usingVirtualDom = !0, Tz(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const BO in this.legacy_missingNodeRetryMap) try {
            const OO = this.legacy_missingNodeRetryMap[BO],
              yO = lz(OO.node, this.virtualDom, this.mirror);
            yO && (OO.node = yO)
          } catch (dO) {
            this.warn(dO)
          }
        const EO = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        OO.removes = OO.removes.filter((yO => !!EO.mN(yO.id) || (this.warnNodeNotFound(OO, yO.id), !1))), OO.removes.forEach((yO => {
          var kO;
          const LO = EO.mN(yO.id);
          if (!LO) return;
          let zO = EO.mN(yO.parentId);
          if (!zO) return this.warnNodeNotFound(OO, yO.parentId);
          if (yO.isShadow && Rn(zO) && (zO = zO.shadowRoot), EO.removeNodeFromMap(LO), zO) try {
            zO.removeChild(LO), this.usingVirtualDom && "#text" === LO.nodeName && "STYLE" === zO.nodeName && (null == (kO = zO.rules) ? void 0 : kO.length) > 0 && (zO.rules = [])
          } catch (dO) {
            if (!(dO instanceof DOMException)) throw dO;
            this.warn("parent could not remove child in mutation", zO, LO, OO)
          }
        }));
        const kO = {
            ...this.legacy_missingNodeRetryMap
          },
          LO = [],
          zO = OO => {
            var yO, zO;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let nO = EO.mN(OO.parentId);
            if (!nO) return OO.node.type === xn.Document ? this.newDocumentQueue.push(OO) : LO.push(OO);
            OO.node.isShadow && (Rn(nO) || nO.attachShadow({
              mode: "open"
            }), nO = nO.shadowRoot);
            let dO = null,
              BO = null;
            if (OO.previousId && (dO = EO.mN(OO.previousId)), OO.nextId && (BO = EO.mN(OO.nextId)), (OO => {
                let yO = null;
                return OO.nextId && (yO = EO.mN(OO.nextId)), null !== OO.nextId && void 0 !== OO.nextId && -1 !== OO.nextId && !yO
              })(OO)) return LO.push(OO);
            if (OO.node.rootId && !EO.mN(OO.node.rootId)) return;
            const HO = OO.node.rootId ? EO.mN(OO.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (bn(nO, EO)) return void this.attachDocumentToIframe(OO, nO);
            const QO = (OO, yO) => {
                if (!this.usingVirtualDom) {
                  dB(OO);
                  for (const EO of this.config.plugins || []) EO.onBuild && EO.onBuild(OO, {
                    id: yO,
                    replayer: this
                  })
                }
              },
              hO = kk(OO.node, {
                doc: HO,
                mirror: EO,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: QO
              });
            if (-1 === OO.previousId || -1 === OO.nextId) return void(kO[OO.node.id] = {
              node: hO,
              mutation: OO
            });
            const VO = EO.getMeta(nO);
            if (VO && VO.type === xn.Element && OO.node.type === xn.Text) {
              const OO = Array.isArray(nO.childNodes) ? nO.childNodes : Array.from(nO.childNodes);
              if ("textarea" === VO.tagName)
                for (const yO of OO) yO.nodeType === nO.TEXT_NODE && nO.removeChild(yO);
              else if ("style" === VO.tagName && 1 === OO.length)
                for (const yO of OO) yO.nodeType !== nO.TEXT_NODE || EO.hasNode(yO) || (hO.textContent = yO.textContent, nO.removeChild(yO))
            } else if ((null == VO ? void 0 : VO.type) === xn.Document) {
              const EO = nO;
              OO.node.type === xn.DocumentType && (null == (yO = EO.childNodes[0]) ? void 0 : yO.nodeType) === Node.DOCUMENT_TYPE_NODE && EO.removeChild(EO.childNodes[0]), "HTML" === hO.nodeName && EO.documentElement && EO.removeChild(EO.documentElement)
            }
            if (dO && dO.nextSibling && dO.nextSibling.parentNode ? nO.insertBefore(hO, dO.nextSibling) : BO && BO.parentNode ? nO.contains(BO) ? nO.insertBefore(hO, BO) : nO.insertBefore(hO, null) : nO.appendChild(hO), QO(hO, OO.node.id), this.usingVirtualDom && "#text" === hO.nodeName && "STYLE" === nO.nodeName && (null == (zO = nO.rules) ? void 0 : zO.length) > 0 && (nO.rules = []), bn(hO, this.mirror)) {
              const OO = this.mirror.getId(hO),
                yO = this.newDocumentQueue.find((yO => yO.parentId === OO));
              yO && (this.attachDocumentToIframe(yO, hO), this.newDocumentQueue = this.newDocumentQueue.filter((OO => OO !== yO)))
            }(OO.previousId || OO.nextId) && this.legacy_resolveMissingNode(kO, nO, hO, OO)
          };
        OO.adds.forEach((OO => {
          zO(OO)
        }));
        const nO = Date.now();
        for (; LO.length;) {
          const OO = gn(LO);
          if (LO.length = 0, Date.now() - nO > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", OO);
            break
          }
          for (const yO of OO) {
            EO.mN(yO.value.parentId) ? wn(yO, (OO => {
              zO(OO)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", yO)
          }
        }
        Object.keys(kO).length && Object.assign(this.legacy_missingNodeRetryMap, kO), Fn(OO.texts).forEach((yO => {
          var kO;
          const LO = EO.mN(yO.id);
          if (!LO) {
            if (OO.removes.find((OO => OO.id === yO.id))) return;
            return this.warnNodeNotFound(OO, yO.id)
          }
          const zO = LO.parentElement;
          if (yO.value && zO && "STYLE" === zO.tagName ? LO.textContent = AE(yO.value, this.cache) : LO.textContent = yO.value, this.usingVirtualDom) {
            const OO = LO.parentNode;
            (null == (kO = null == OO ? void 0 : OO.rules) ? void 0 : kO.length) > 0 && (OO.rules = [])
          }
        })), OO.attributes.forEach((yO => {
          var kO;
          const LO = EO.mN(yO.id);
          if (!LO) {
            if (OO.removes.find((OO => OO.id === yO.id))) return;
            return this.warnNodeNotFound(OO, yO.id)
          }
          for (const OO in yO.attributes)
            if ("string" === typeof OO) {
              const nO = yO.attributes[OO];
              if (null === nO) LO.removeAttribute(OO), "open" === OO && BB(LO, yO);
              else if ("string" === typeof nO) try {
                if ("_cssText" === OO && ("LINK" === LO.nodeName || "STYLE" === LO.nodeName)) try {
                  const OO = EO.getMeta(LO),
                    kO = kk({
                      ...OO,
                      attributes: {
                        ...OO.attributes,
                        ...yO.attributes
                      }
                    }, {
                      doc: LO.ownerDocument,
                      mirror: EO,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(OO.attributes, yO.attributes);
                  const zO = LO.nextSibling,
                    nO = LO.parentNode;
                  if (kO && nO) {
                    nO.removeChild(LO), nO.insertBefore(kO, zO), EO.replace(yO.id, kO);
                    break
                  }
                } catch (zO) {}
                if ("value" === OO && "TEXTAREA" === LO.nodeName) {
                  const OO = LO;
                  OO.childNodes.forEach((yO => OO.removeChild(yO)));
                  const yO = null == (kO = LO.ownerDocument) ? void 0 : kO.createTextNode(nO);
                  yO && OO.appendChild(yO)
                } else LO.setAttribute(OO, nO);
                "rr_open_mode" === OO && "DIALOG" === LO.nodeName && dB(LO, yO)
              } catch (dO) {
                this.warn("An error occurred may due to the checkout feature.", dO)
              } else if ("style" === OO) {
                const OO = nO,
                  yO = LO;
                for (const EO in OO)
                  if (!1 === OO[EO]) yO.style.removeProperty(EO);
                  else if (OO[EO] instanceof Array) {
                  const kO = OO[EO];
                  yO.style.setProperty(EO, kO[0], kO[1])
                } else {
                  const kO = OO[EO];
                  yO.style.setProperty(EO, kO)
                }
              }
            }
        }))
      }
      applyScroll(OO, yO) {
        var EO, kO;
        const LO = this.mirror.mN(OO.id);
        if (!LO) return this.debugNodeNotFound(OO, OO.id);
        const zO = this.mirror.getMeta(LO);
        if (LO === this.iframe.contentDocument) null == (EO = this.iframe.contentWindow) || EO.scrollTo({
          top: OO.y,
          left: OO.x,
          behavior: yO ? "auto" : "smooth"
        });
        else if ((null == zO ? void 0 : zO.type) === xn.Document) null == (kO = LO.defaultView) || kO.scrollTo({
          top: OO.y,
          left: OO.x,
          behavior: yO ? "auto" : "smooth"
        });
        else try {
          LO.scrollTo({
            top: OO.y,
            left: OO.x,
            behavior: yO ? "auto" : "smooth"
          })
        } catch (nO) {}
      }
      applyInput(OO) {
        const yO = this.mirror.mN(OO.id);
        if (!yO) return this.debugNodeNotFound(OO, OO.id);
        try {
          yO.checked = OO.isChecked, yO.value = OO.text
        } catch (EO) {}
      }
      applySelection(OO) {
        try {
          const yO = new Set,
            EO = OO.zV.map((OO => {
              let {
                start: EO,
                startOffset: kO,
                end: LO,
                endOffset: zO
              } = OO;
              const nO = this.mirror.mN(EO),
                dO = this.mirror.mN(LO);
              if (!nO || !dO) return;
              const BO = new Range;
              BO.setStart(nO, kO), BO.setEnd(dO, zO);
              const HO = nO.ownerDocument,
                QO = null == HO ? void 0 : HO.getSelection();
              return QO && yO.add(QO), {
                range: BO,
                selection: QO
              }
            }));
          yO.forEach((OO => OO.removeAllRanges())), EO.forEach((OO => {
            var yO;
            return OO && (null == (yO = OO.selection) ? void 0 : yO.addRange(OO.range))
          }))
        } catch (yO) {}
      }
      applyStyleSheetMutation(OO) {
        var yO;
        let EO = null;
        OO.styleId ? EO = this.styleMirror.getStyle(OO.styleId) : OO.id && (EO = (null == (yO = this.mirror.mN(OO.id)) ? void 0 : yO.sheet) || null), EO && (OO.source === mn.StyleSheetRule ? this.applyStyleSheetRule(OO, EO) : OO.source === mn.StyleDeclaration && this.applyStyleDeclaration(OO, EO))
      }
      applyStyleSheetRule(OO, yO) {
        var EO, kO, LO, zO;
        if (null == (EO = OO.adds) || EO.forEach((OO => {
            let {
              rule: EO,
              index: kO
            } = OO;
            try {
              if (Array.isArray(kO)) {
                const {
                  positions: OO,
                  index: LO
                } = cn(kO), zO = Kn(yO.cssRules, OO);
                null == zO || zO.insertRule(EO, LO)
              } else {
                const OO = void 0 === kO ? void 0 : Math.min(kO, yO.cssRules.length);
                null == yO || yO.insertRule(EO, OO)
              }
            } catch (LO) {}
          })), null == (kO = OO.removes) || kO.forEach((OO => {
            let {
              index: EO
            } = OO;
            try {
              if (Array.isArray(EO)) {
                const {
                  positions: OO,
                  index: kO
                } = cn(EO), LO = Kn(yO.cssRules, OO);
                null == LO || LO.deleteRule(kO || 0)
              } else null == yO || yO.deleteRule(EO)
            } catch (kO) {}
          })), "string" === typeof OO.replace) try {
          null == (LO = yO.replace) || LO.call(yO, OO.replace)
        } catch (nO) {}
        if ("string" === typeof OO.replaceSync) try {
          null == (zO = yO.replaceSync) || zO.call(yO, OO.replaceSync)
        } catch (nO) {}
      }
      applyStyleDeclaration(OO, yO) {
        if (OO.set) {
          const EO = Kn(yO.rules, OO.index);
          (null == EO ? void 0 : EO.style) && EO.style.setProperty(OO.set.property, OO.set.value, OO.set.priority)
        }
        if (OO.remove) {
          const EO = Kn(yO.rules, OO.index);
          (null == EO ? void 0 : EO.style) && EO.style.removeProperty(OO.remove.property)
        }
      }
      applyAdoptedStyleSheet(OO) {
        var yO;
        const EO = this.mirror.mN(OO.id);
        if (!EO) return;
        null == (yO = OO.styles) || yO.forEach((OO => {
          var yO;
          let kO = null,
            LO = null;
          if (Rn(EO) ? LO = (null == (yO = EO.ownerDocument) ? void 0 : yO.defaultView) || null : "#document" === EO.nodeName && (LO = EO.defaultView), LO) try {
            kO = new LO.CSSStyleSheet, this.styleMirror.add(kO, OO.styleId), this.applyStyleSheetRule({
              source: mn.StyleSheetRule,
              adds: OO.rules
            }, kO)
          } catch (zO) {}
        }));
        let kO = 0;
        const LO = (OO, yO) => {
          const EO = yO.map((OO => this.styleMirror.getStyle(OO))).filter((OO => null !== OO));
          Rn(OO) ? OO.shadowRoot.adoptedStyleSheets = EO : "#document" === OO.nodeName && (OO.adoptedStyleSheets = EO), EO.length !== yO.length && kO < 10 && (setTimeout((() => LO(OO, yO)), 0 + 100 * kO), kO++)
        };
        LO(EO, OO.styleIds)
      }
      legacy_resolveMissingNode(OO, yO, EO, kO) {
        const {
          previousId: LO,
          nextId: zO
        } = kO, nO = LO && OO[LO], dO = zO && OO[zO];
        if (nO) {
          const {
            node: kO,
            mutation: LO
          } = nO;
          yO.insertBefore(kO, EO), delete OO[LO.node.id], delete this.legacy_missingNodeRetryMap[LO.node.id], (LO.previousId || LO.nextId) && this.legacy_resolveMissingNode(OO, yO, kO, LO)
        }
        if (dO) {
          const {
            node: kO,
            mutation: LO
          } = dO;
          yO.insertBefore(kO, EO.nextSibling), delete OO[LO.node.id], delete this.legacy_missingNodeRetryMap[LO.node.id], (LO.previousId || LO.nextId) && this.legacy_resolveMissingNode(OO, yO, kO, LO)
        }
      }
      moveAndHover(OO, yO, EO, kO, LO) {
        const zO = this.mirror.mN(EO);
        if (!zO) return this.debugNodeNotFound(LO, EO);
        const nO = Un(zO, this.iframe),
          dO = OO * nO.absoluteScale + nO.x,
          BO = yO * nO.absoluteScale + nO.y;
        this.mouse.style.left = `${dO}px`, this.mouse.style.top = `${BO}px`, kO || this.drawMouseTail({
          x: dO,
          y: BO
        }), this.hoverElements(zO)
      }
      drawMouseTail(OO) {
        if (!this.mouseTail) return;
        const {
          lineCap: yO,
          lineWidth: EO,
          strokeStyle: kO,
          duration: LO
        } = !0 === this.config.mouseTail ? hB : Object.assign({}, hB, this.config.mouseTail), zO = () => {
          if (!this.mouseTail) return;
          const OO = this.mouseTail.getContext("2d");
          OO && this.tailPositions.length && (OO.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), OO.beginPath(), OO.lineWidth = EO, OO.lineCap = yO, OO.strokeStyle = kO, OO.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((yO => OO.lineTo(yO.x, yO.y))), OO.stroke())
        };
        this.tailPositions.push(OO), zO(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((yO => yO !== OO)), zO()
        }), LO / this.speedService.state.context.timer.speed)
      }
      hoverElements(OO) {
        var yO;
        null == (yO = this.lastHoveredRootNode || this.iframe.contentDocument) || yO.querySelectorAll(".\\:hover").forEach((OO => {
          OO.classList.remove(":hover")
        })), this.lastHoveredRootNode = OO.getRootNode();
        let EO = OO;
        for (; EO;) EO.classList && EO.classList.add(":hover"), EO = EO.parentElement
      }
      isUserInteraction(OO) {
        return OO.type === pn.IncrementalSnapshot && (OO.data.source > mn.Mutation && OO.data.source <= mn.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(qn.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(OO, yO) {
        this.warn(`Node with id '${yO}' not found. `, OO)
      }
      warnCanvasMutationFailed(OO, yO) {
        this.warn("Has error on canvas update", yO, "canvas mutation:", OO)
      }
      debugNodeNotFound(OO, yO) {
        this.debug(`Node with id '${yO}' not found. `, OO)
      }
      warn() {
        if (this.config.showWarning) {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.config.logger.warn(QB, ...yO)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var OO = arguments.length, yO = new Array(OO), EO = 0; EO < OO; EO++) yO[EO] = arguments[EO];
          this.config.logger.log(QB, ...yO)
        }
      }
    }
    const {
      addCustomEvent: gB
    } = sd, {
      freezePage: wB
    } = sd, {
      takeFullSnapshot: bB
    } = sd
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);