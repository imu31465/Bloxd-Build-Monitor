/*! For license information please see li2brt.316.cfb27360.chunk.js.LICENSE.txt */
export const id = 316;
export const ids = [316];
export const modules = {
  41762: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => Lx,
      e: () => Ex,
      h: () => ix,
      l: () => VG
    });
    var dT, yT = Object.defineProperty,
      rT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? yT(TT, wT, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: NT
      }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
      xT = Object.defineProperty,
      YT = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? xT(TT, wT, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: NT
      }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
      GT = (TT => (TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT))(GT || {});
    const oT = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      VT = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      hT = {},
      mT = {};

    function WT(TT) {
      if (hT[TT]) return hT[TT];
      const wT = globalThis[TT],
        NT = wT.prototype,
        dT = TT in oT ? oT[TT] : void 0,
        yT = Boolean(dT && dT.every((TT => {
          var wT, dT;
          return Boolean(null == (dT = null == (wT = Object.getOwnPropertyDescriptor(NT, TT)) ? void 0 : wT.get) ? void 0 : dT.toString().includes("[native code]"))
        }))),
        rT = TT in VT ? VT[TT] : void 0,
        xT = Boolean(rT && rT.every((TT => {
          var wT;
          return "function" === typeof NT[TT] && (null == (wT = NT[TT]) ? void 0 : wT.toString().includes("[native code]"))
        })));
      if (yT && xT && !globalThis.Zone) return hT[TT] = wT.prototype, wT.prototype;
      try {
        const dT = document.createElement("iframe");
        dT.style.display = "none", document.body.appendChild(dT);
        const yT = dT.contentWindow;
        if (!yT) return wT.prototype;
        const rT = yT[TT].prototype;
        if (!rT) return dT.remove(), NT;
        const xT = navigator.userAgent;
        return xT.includes("Safari") && !xT.includes("Chrome") ? (dT.classList.add("rr-block"), dT.setAttribute("__rrwebUntaintedMutationObserver", ""), mT[TT] = () => dT.remove()) : dT.remove(), hT[TT] = rT
      } catch {
        return NT
      }
    }
    const BT = {};

    function FT(TT, wT, NT) {
      var dT, yT;
      const rT = null == (dT = BT[TT]) ? void 0 : dT[NT];
      if (rT) return rT.call(wT);
      const xT = WT(TT),
        YT = null == (yT = Object.getOwnPropertyDescriptor(xT, NT)) ? void 0 : yT.get;
      return YT ? ((BT[TT] || (BT[TT] = {}))[NT] = YT, YT.call(wT)) : wT[NT]
    }
    const RT = {};

    function ST(TT, wT, NT) {
      const dT = `${TT}.${String(NT)}`;
      if (RT[dT]) return RT[dT].bind(wT);
      const yT = WT(TT)[NT];
      return "function" !== typeof yT ? wT[NT] : (RT[dT] = yT, yT.bind(wT))
    }
    let AT = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (AT = () => (new Date).getTime());
    const DT = {
      ownerDocument: function(TT) {
        return FT("Node", TT, "ownerDocument")
      },
      childNodes: function(TT) {
        return FT("Node", TT, "childNodes")
      },
      parentNode: function(TT) {
        return FT("Node", TT, "parentNode")
      },
      parentElement: function(TT) {
        return FT("Node", TT, "parentElement")
      },
      textContent: function(TT) {
        return FT("Node", TT, "textContent")
      },
      firstChild: function(TT) {
        return FT("Node", TT, "firstChild")
      },
      lastChild: function(TT) {
        return FT("Node", TT, "lastChild")
      },
      nextSibling: function(TT) {
        return FT("Node", TT, "nextSibling")
      },
      previousSibling: function(TT) {
        return FT("Node", TT, "previousSibling")
      },
      contains: function(TT, wT) {
        return ST("Node", TT, "contains")(wT)
      },
      getRootNode: function(TT) {
        return ST("Node", TT, "getRootNode")()
      },
      host: function(TT) {
        return TT && "host" in TT ? FT("ShadowRoot", TT, "host") : null
      },
      styleSheets: function(TT) {
        return TT.styleSheets
      },
      shadowRoot: function(TT) {
        return TT && "shadowRoot" in TT ? FT("Element", TT, "shadowRoot") : null
      },
      querySelector: function(TT, wT) {
        return FT("Element", TT, "querySelector")(wT)
      },
      querySelectorAll: function(TT, wT) {
        return FT("Element", TT, "querySelectorAll")(wT)
      },
      nowTimestamp: AT,
      mutationObserverCtor: function() {
        return [WT("MutationObserver").constructor, mT.MutationObserver ?? (() => {})]
      },
      patch: function(TT, wT, NT) {
        try {
          if (!(wT in TT)) return () => {};
          const dT = TT[wT],
            yT = NT(dT);
          return "function" === typeof yT && (yT.prototype = yT.prototype || {}, Object.defineProperties(yT, {
            __rrweb_original__: {
              enumerable: !1,
              value: dT
            }
          })), TT[wT] = yT, () => {
            TT[wT] = dT
          }
        } catch {
          return () => {}
        }
      }
    };

    function MT(TT) {
      return TT.nodeType === TT.ELEMENT_NODE
    }

    function uT(TT) {
      const wT = TT && "host" in TT && "mode" in TT && DT.host(TT) || null;
      return Boolean(wT && "shadowRoot" in wT && DT.shadowRoot(wT) === TT)
    }

    function fT(TT) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(TT)
    }

    function kT(TT) {
      try {
        const NT = TT.rules || TT.cssRules;
        if (!NT) return null;
        let dT = TT.href;
        !dT && TT.ownerNode && (dT = TT.ownerNode.baseURI);
        const yT = Array.from(NT, (TT => XT(TT, dT))).join("");
        return (wT = yT).includes(" background-clip: text;") && !wT.includes(" -webkit-background-clip: text;") && (wT = wT.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), wT
      } catch (NT) {
        return null
      }
      var wT
    }

    function XT(TT, wT) {
      if (function(TT) {
          return "styleSheet" in TT
        }(TT)) {
        let wT;
        try {
          wT = kT(TT.styleSheet) || function(TT) {
            const {
              cssText: wT
            } = TT;
            if (wT.split('"').length < 3) return wT;
            const NT = ["@import", `url(${JSON.stringify(TT.href)})`];
            return "" === TT.layerName ? NT.push("layer") : TT.layerName && NT.push(`layer(${TT.layerName})`), TT.supportsText && NT.push(`supports(${TT.supportsText})`), TT.media.length && NT.push(TT.media.mediaText), NT.join(" ") + ";"
          }(TT)
        } catch (NT) {
          wT = TT.cssText
        }
        return TT.styleSheet.href ? PT(wT, TT.styleSheet.href) : wT
      } {
        let NT = TT.cssText;
        return function(TT) {
          return "selectorText" in TT
        }(TT) && TT.selectorText.includes(":") && (NT = function(TT) {
          const wT = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return TT.replace(wT, "$1\\$2")
        }(NT)), wT ? PT(NT, wT) : NT
      }
    }
    class UT {
      constructor() {
        YT(this, "idNodeMap", new Map), YT(this, "nodeMetaMap", new WeakMap)
      }
      getId(TT) {
        var wT;
        if (!TT) return -1;
        return (null == (wT = this.getMeta(TT)) ? void 0 : wT.id) ?? -1
      }
      YH(TT) {
        return this.idNodeMap.get(TT) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(TT) {
        return this.nodeMetaMap.get(TT) || null
      }
      removeNodeFromMap(TT) {
        const wT = this.getId(TT);
        this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT)))
      }
      has(TT) {
        return this.idNodeMap.has(TT)
      }
      hasNode(TT) {
        return this.nodeMetaMap.has(TT)
      }
      add(TT, wT) {
        const NT = wT.id;
        this.idNodeMap.set(NT, TT), this.nodeMetaMap.set(TT, wT)
      }
      replace(TT, wT) {
        const NT = this.YH(TT);
        if (NT) {
          const TT = this.nodeMetaMap.get(NT);
          TT && this.nodeMetaMap.set(wT, TT)
        }
        this.idNodeMap.set(TT, wT)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function lT() {
      return new UT
    }

    function bT(TT) {
      let {
        element: wT,
        maskInputOptions: NT,
        tagName: dT,
        type: yT,
        value: rT,
        maskInputFn: xT
      } = TT, YT = rT || "";
      const GT = yT && gT(yT);
      return (NT[dT.toLowerCase()] || GT && NT[GT]) && (YT = xT ? xT(YT, wT) : "*".repeat(YT.length)), YT
    }

    function gT(TT) {
      return TT.toLowerCase()
    }
    const eT = "__rrweb_original__";

    function LT(TT) {
      const wT = TT.type;
      return TT.hasAttribute("data-rr-is-password") ? "password" : wT ? gT(wT) : null
    }

    function ET(TT, wT) {
      let NT;
      try {
        NT = new URL(TT, wT ?? window.location.href)
      } catch (yT) {
        return null
      }
      const dT = NT.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == dT ? void 0 : dT[1]) ?? null
    }
    const iT = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      cT = /^(?:[a-z+]+:)?\/\//i,
      KT = /^www\..*/i,
      jT = /^(data:)([^,]*),(.*)/i;

    function PT(TT, wT) {
      return (TT || "").replace(iT, ((TT, NT, dT, yT, rT, xT) => {
        const YT = dT || rT || xT,
          GT = NT || yT || "";
        if (!YT) return TT;
        if (cT.test(YT) || KT.test(YT)) return `url(${GT}${YT}${GT})`;
        if (jT.test(YT)) return `url(${GT}${YT}${GT})`;
        if ("/" === YT[0]) return `url(${GT}${function(TT){let wT="";return wT=TT.indexOf("//")>-1?TT.split("/").slice(0,3).join("/"):TT.split("/")[0],wT=wT.split("?")[0],wT}(wT)+YT}${GT})`;
        const oT = YT.split("#")[0],
          VT = YT.substring(oT.length),
          hT = wT.split("#")[0].split("/"),
          mT = oT.split("/");
        hT.pop();
        for (const wT of mT) "." !== wT && (".." === wT ? hT.pop() : hT.push(wT));
        return `url(${GT}${hT.join("/")}${VT}${GT})`
      }))
    }
    const qT = "(?:/\\*[^*]*\\*/)|[\\s;]",
      zT = new RegExp(`${qT}|\\b(0)px?`, "g"),
      sT = new RegExp(qT, "g");

    function aT(TT) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? TT.replace(sT, "") : TT.replace(zT, "$1")
    }

    function pT(TT, wT) {
      return function(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = Array.from(wT.childNodes),
          yT = [];
        let rT = 0;
        if (dT.length > 1 && TT && "string" === typeof TT) {
          let wT = aT(TT, NT);
          const xT = wT.length / TT.length;
          for (let YT = 1; YT < dT.length; YT++)
            if (dT[YT].textContent && "string" === typeof dT[YT].textContent) {
              const GT = aT(dT[YT].textContent, NT),
                oT = 100;
              let VT = 3;
              for (; VT < GT.length && (GT[VT].match(/[a-zA-Z0-9]/) || -1 !== GT.indexOf(GT.substring(0, VT), 1)); VT++);
              for (; VT < GT.length; VT++) {
                let hT = GT.substring(0, VT),
                  mT = wT.split(hT),
                  WT = -1;
                if (2 === mT.length) WT = mT[0].length;
                else if (mT.length > 2 && "" === mT[0] && "" !== dT[YT - 1].textContent) WT = wT.indexOf(hT, 1);
                else if (1 === mT.length) {
                  if (hT = hT.substring(0, hT.length - 1), mT = wT.split(hT), mT.length <= 1) return yT.push(TT), yT;
                  VT = oT + 1
                } else VT === GT.length - 1 && (WT = wT.indexOf(hT));
                if (mT.length >= 2 && VT > oT) {
                  const TT = dT[YT - 1].textContent;
                  if (TT && "string" === typeof TT) {
                    const NT = aT(TT).length;
                    WT = wT.indexOf(hT, NT)
                  } - 1 === WT && (WT = mT[0].length)
                }
                if (-1 !== WT) {
                  let YT = Math.floor(WT / xT);
                  for (; YT > 0 && YT < TT.length;) {
                    if (rT += 1, rT > 50 * dT.length) return yT.push(TT), yT;
                    const GT = aT(TT.substring(0, YT), NT);
                    if (GT.length === WT) {
                      yT.push(TT.substring(0, YT)), TT = TT.substring(YT), wT = wT.substring(WT);
                      break
                    }
                    GT.length < WT ? YT += Math.max(1, Math.floor((WT - GT.length) / xT)) : YT -= Math.max(1, Math.floor((GT.length - WT) * xT))
                  }
                  break
                }
              }
            }
        }
        return yT.push(TT), yT
      }(TT, wT).join("/* rr_split */")
    }
    let nT = 1;
    const vT = new RegExp("[^a-z0-9-_:]");

    function JT() {
      return nT++
    }
    let OT, CT;
    const ZT = /^[^ \t\n\r\u000c]+/,
      IT = /^[, \t\n\r\u000c]+/;
    const tT = new WeakMap;

    function QT(TT, wT) {
      return wT && "" !== wT.trim() ? Tw(TT, wT) : wT
    }

    function HT(TT) {
      return Boolean("svg" === TT.tagName || TT.ownerSVGElement)
    }

    function Tw(TT, wT) {
      let NT = tT.get(TT);
      if (NT || (NT = TT.createElement("a"), tT.set(TT, NT)), wT) {
        if (wT.startsWith("blob:") || wT.startsWith("data:")) return wT
      } else wT = "";
      return NT.setAttribute("href", wT), NT.href
    }

    function ww(TT, wT, NT, dT) {
      return dT ? "src" === NT || "href" === NT && ("use" !== wT || "#" !== dT[0]) || "xlink:href" === NT && "#" !== dT[0] || "background" === NT && ["table", "td", "th"].includes(wT) ? QT(TT, dT) : "srcset" === NT ? function(TT, wT) {
        if ("" === wT.trim()) return wT;
        let NT = 0;

        function dT(TT) {
          let dT;
          const yT = TT.exec(wT.substring(NT));
          return yT ? (dT = yT[0], NT += dT.length, dT) : ""
        }
        const yT = [];
        for (; dT(IT), !(NT >= wT.length);) {
          let rT = dT(ZT);
          if ("," === rT.slice(-1)) rT = QT(TT, rT.substring(0, rT.length - 1)), yT.push(rT);
          else {
            let dT = "";
            rT = QT(TT, rT);
            let xT = !1;
            for (;;) {
              const TT = wT.charAt(NT);
              if ("" === TT) {
                yT.push((rT + dT).trim());
                break
              }
              if (xT) ")" === TT && (xT = !1);
              else {
                if ("," === TT) {
                  NT += 1, yT.push((rT + dT).trim());
                  break
                }
                "(" === TT && (xT = !0)
              }
              dT += TT, NT += 1
            }
          }
        }
        return yT.join(", ")
      }(TT, dT) : "style" === NT ? PT(dT, Tw(TT)) : "object" === wT && "data" === NT ? QT(TT, dT) : dT : dT
    }

    function Nw(TT, wT, NT) {
      return ["video", "audio"].includes(TT) && "autoplay" === gT(wT)
    }

    function dw(TT, wT, NT) {
      if (!TT) return !1;
      if (TT.nodeType !== TT.ELEMENT_NODE) return !!NT && dw(DT.parentNode(TT), wT, NT);
      for (let dT = TT.classList.length; dT--;) {
        const NT = TT.classList[dT];
        if (wT.test(NT)) return !0
      }
      return !!NT && dw(DT.parentNode(TT), wT, NT)
    }

    function yw(TT, wT, NT, dT) {
      let yT;
      if (MT(TT)) {
        if (yT = TT, !DT.childNodes(yT).length) return !1
      } else {
        if (null === DT.parentElement(TT)) return !1;
        yT = DT.parentElement(TT)
      }
      try {
        if ("string" === typeof wT) {
          if (dT) {
            if (yT.closest(`.${wT}`)) return !0
          } else if (yT.classList.contains(wT)) return !0
        } else if (dw(yT, wT, dT)) return !0;
        if (NT)
          if (dT) {
            if (yT.closest(NT)) return !0
          } else if (yT.matches(NT)) return !0
      } catch (rT) {}
      return !1
    }

    function rw(TT, wT) {
      const {
        doc: NT,
        mirror: dT,
        blockClass: yT,
        blockSelector: rT,
        needsMask: xT,
        inlineStylesheet: YT,
        maskInputOptions: oT = {},
        maskTextFn: VT,
        maskInputFn: hT,
        dataURLOptions: mT = {},
        inlineImages: WT,
        recordCanvas: BT,
        keepIframeSrcFn: FT,
        newlyAddedElement: RT = !1,
        cssCaptured: ST = !1
      } = wT, AT = function(TT, wT) {
        if (!wT.hasNode(TT)) return;
        const NT = wT.getId(TT);
        return 1 === NT ? void 0 : NT
      }(NT, dT);
      switch (TT.nodeType) {
        case TT.DOCUMENT_NODE:
          return "CSS1Compat" !== TT.compatMode ? {
            type: GT.Document,
            childNodes: [],
            compatMode: TT.compatMode
          } : {
            type: GT.Document,
            childNodes: []
          };
        case TT.DOCUMENT_TYPE_NODE:
          return {
            type: GT.DocumentType, name: TT.name, publicId: TT.publicId, systemId: TT.systemId, rootId: AT
          };
        case TT.ELEMENT_NODE:
          return function(TT, wT) {
            const {
              doc: NT,
              blockClass: dT,
              blockSelector: yT,
              inlineStylesheet: rT,
              maskInputOptions: xT = {},
              maskInputFn: YT,
              dataURLOptions: oT = {},
              inlineImages: VT,
              recordCanvas: hT,
              keepIframeSrcFn: mT,
              newlyAddedElement: WT = !1,
              rootId: BT
            } = wT, FT = function(TT, wT, NT) {
              try {
                if ("string" === typeof wT) {
                  if (TT.classList.contains(wT)) return !0
                } else
                  for (let NT = TT.classList.length; NT--;) {
                    const dT = TT.classList[NT];
                    if (wT.test(dT)) return !0
                  }
                if (NT) return TT.matches(NT)
              } catch (dT) {}
              return !1
            }(TT, dT, yT), RT = function(TT) {
              if (TT instanceof HTMLFormElement) return "form";
              const wT = gT(TT.tagName);
              return vT.test(wT) ? "div" : wT
            }(TT);
            let ST = {};
            const AT = TT.attributes.length;
            for (let GT = 0; GT < AT; GT++) {
              const wT = TT.attributes[GT];
              Nw(RT, wT.name, wT.value) || (ST[wT.name] = ww(NT, RT, gT(wT.name), wT.value))
            }
            if ("link" === RT && rT) {
              const wT = Array.from(NT.styleSheets).find((wT => wT.href === TT.href));
              let dT = null;
              wT && (dT = kT(wT)), dT && (delete ST.rel, delete ST.href, ST._cssText = dT)
            }
            if ("style" === RT && TT.sheet) {
              let wT = kT(TT.sheet);
              wT && (TT.childNodes.length > 1 && (wT = pT(wT, TT)), ST._cssText = wT)
            }
            if (["input", "textarea", "select"].includes(RT)) {
              const wT = TT.value,
                NT = TT.checked;
              "radio" !== ST.type && "checkbox" !== ST.type && "submit" !== ST.type && "button" !== ST.type && wT ? ST.value = bT({
                element: TT,
                type: LT(TT),
                tagName: RT,
                value: wT,
                maskInputOptions: xT,
                maskInputFn: YT
              }) : NT && (ST.checked = NT)
            }
            "option" === RT && (TT.selected && !xT.select ? ST.selected = !0 : delete ST.selected);
            "dialog" === RT && TT.open && (ST.rr_open_mode = TT.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === RT && hT)
              if ("2d" === TT.__context)(function(TT) {
                const wT = TT.getContext("2d");
                if (!wT) return !0;
                for (let NT = 0; NT < TT.width; NT += 50)
                  for (let dT = 0; dT < TT.height; dT += 50) {
                    const yT = wT.getImageData,
                      rT = eT in yT ? yT[eT] : yT;
                    if (new Uint32Array(rT.call(wT, NT, dT, Math.min(50, TT.width - NT), Math.min(50, TT.height - dT)).data.buffer).some((TT => 0 !== TT))) return !1
                  }
                return !0
              })(TT) || (ST.rr_dataURL = TT.toDataURL(oT.type, oT.quality));
              else if (!("__context" in TT)) {
              const wT = TT.toDataURL(oT.type, oT.quality),
                dT = NT.createElement("canvas");
              dT.width = TT.width, dT.height = TT.height;
              wT !== dT.toDataURL(oT.type, oT.quality) && (ST.rr_dataURL = wT)
            }
            if ("img" === RT && VT) {
              OT || (OT = NT.createElement("canvas"), CT = OT.getContext("2d"));
              const wT = TT,
                dT = wT.currentSrc || wT.getAttribute("src") || "<unknown-src>",
                yT = wT.crossOrigin,
                rT = () => {
                  wT.removeEventListener("load", rT);
                  try {
                    OT.width = wT.naturalWidth, OT.height = wT.naturalHeight, CT.drawImage(wT, 0, 0), ST.rr_dataURL = OT.toDataURL(oT.type, oT.quality)
                  } catch (TT) {
                    if ("anonymous" !== wT.crossOrigin) return wT.crossOrigin = "anonymous", void(wT.complete && 0 !== wT.naturalWidth ? rT() : wT.addEventListener("load", rT));
                    console.warn(`Cannot inline img src=${dT}! Error: ${TT}`)
                  }
                  "anonymous" === wT.crossOrigin && (yT ? ST.crossOrigin = yT : wT.removeAttribute("crossorigin"))
                };
              wT.complete && 0 !== wT.naturalWidth ? rT() : wT.addEventListener("load", rT)
            }
            if (["audio", "video"].includes(RT)) {
              const wT = ST;
              wT.rr_mediaState = TT.paused ? "paused" : "played", wT.rr_mediaCurrentTime = TT.currentTime, wT.rr_mediaPlaybackRate = TT.playbackRate, wT.rr_mediaMuted = TT.muted, wT.rr_mediaLoop = TT.loop, wT.rr_mediaVolume = TT.volume
            }
            WT || (TT.scrollLeft && (ST.rr_scrollLeft = TT.scrollLeft), TT.scrollTop && (ST.rr_scrollTop = TT.scrollTop));
            if (FT) {
              const {
                width: wT,
                height: NT
              } = TT.getBoundingClientRect();
              ST = {
                class: ST.class,
                rr_width: `${wT}px`,
                rr_height: `${NT}px`
              }
            }
            "iframe" !== RT || mT(ST.src) || (TT.contentDocument || (ST.rr_src = ST.src), delete ST.src);
            let DT;
            try {
              customElements.get(RT) && (DT = !0)
            } catch (MT) {}
            return {
              type: GT.Element,
              tagName: RT,
              attributes: ST,
              childNodes: [],
              isSVG: HT(TT) || void 0,
              needBlock: FT,
              rootId: BT,
              isCustom: DT
            }
          }(TT, {
            doc: NT,
            blockClass: yT,
            blockSelector: rT,
            inlineStylesheet: YT,
            maskInputOptions: oT,
            maskInputFn: hT,
            dataURLOptions: mT,
            inlineImages: WT,
            recordCanvas: BT,
            keepIframeSrcFn: FT,
            newlyAddedElement: RT,
            rootId: AT
          });
        case TT.TEXT_NODE:
          return function(TT, wT) {
            const {
              needsMask: NT,
              maskTextFn: dT,
              rootId: yT,
              cssCaptured: rT
            } = wT, xT = DT.parentNode(TT), YT = xT && xT.tagName;
            let oT = "";
            const VT = "STYLE" === YT || void 0,
              hT = "SCRIPT" === YT || void 0;
            hT ? oT = "SCRIPT_PLACEHOLDER" : rT || (oT = DT.textContent(TT), VT && oT && (oT = PT(oT, Tw(wT.doc))));
            !VT && !hT && oT && NT && (oT = dT ? dT(oT, DT.parentElement(TT)) : oT.replace(/[\S]/g, "*"));
            return {
              type: GT.Text,
              textContent: oT || "",
              rootId: yT
            }
          }(TT, {
            doc: NT,
            needsMask: xT,
            maskTextFn: VT,
            rootId: AT,
            cssCaptured: ST
          });
        case TT.CDATA_SECTION_NODE:
          return {
            type: GT.CDATA, textContent: "", rootId: AT
          };
        case TT.COMMENT_NODE:
          return {
            type: GT.Comment, textContent: DT.textContent(TT) || "", rootId: AT
          };
        default:
          return !1
      }
    }

    function xw(TT) {
      return void 0 === TT || null === TT ? "" : TT.toLowerCase()
    }

    function Yw(TT) {
      return !0 === TT || "all" === TT ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === TT,
        headMetaDescKeywords: "all" === TT,
        headTitleMutations: "all" === TT
      } : TT || {}
    }

    function Gw(TT, wT) {
      const {
        doc: NT,
        mirror: dT,
        blockClass: yT,
        blockSelector: rT,
        maskTextClass: xT,
        maskTextSelector: YT,
        skipChild: oT = !1,
        inlineStylesheet: VT = !0,
        maskInputOptions: hT = {},
        maskTextFn: mT,
        maskInputFn: WT,
        slimDOMOptions: BT,
        dataURLOptions: FT = {},
        inlineImages: RT = !1,
        recordCanvas: ST = !1,
        onSerialize: AT,
        onIframeLoad: kT,
        iframeLoadTimeout: XT = 5e3,
        onStylesheetLoad: UT,
        stylesheetLoadTimeout: lT = 5e3,
        keepIframeSrcFn: bT = () => !1,
        newlyAddedElement: gT = !1,
        cssCaptured: eT = !1
      } = wT;
      let {
        needsMask: LT
      } = wT, {
        preserveWhiteSpace: iT = !0
      } = wT;
      if (!LT) {
        LT = yw(TT, xT, YT, void 0 === LT)
      }
      const cT = rw(TT, {
        doc: NT,
        mirror: dT,
        blockClass: yT,
        blockSelector: rT,
        needsMask: LT,
        inlineStylesheet: VT,
        maskInputOptions: hT,
        maskTextFn: mT,
        maskInputFn: WT,
        dataURLOptions: FT,
        inlineImages: RT,
        recordCanvas: ST,
        keepIframeSrcFn: bT,
        newlyAddedElement: gT,
        cssCaptured: eT
      });
      if (!cT) return console.warn(TT, "not serialized"), null;
      let KT;
      KT = dT.hasNode(TT) ? dT.getId(TT) : function(TT, wT) {
        if (wT.comment && TT.type === GT.Comment) return !0;
        if (TT.type === GT.Element) {
          if (wT.script && ("script" === TT.tagName || "link" === TT.tagName && ("preload" === TT.attributes.rel && "script" === TT.attributes.as || "modulepreload" === TT.attributes.rel) || "link" === TT.tagName && "prefetch" === TT.attributes.rel && "string" === typeof TT.attributes.href && "js" === ET(TT.attributes.href))) return !0;
          if (wT.headFavicon && ("link" === TT.tagName && "shortcut icon" === TT.attributes.rel || "meta" === TT.tagName && (xw(TT.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === xw(TT.attributes.name) || "icon" === xw(TT.attributes.rel) || "apple-touch-icon" === xw(TT.attributes.rel) || "shortcut icon" === xw(TT.attributes.rel)))) return !0;
          if ("meta" === TT.tagName) {
            if (wT.headMetaDescKeywords && xw(TT.attributes.name).match(/^description|keywords$/)) return !0;
            if (wT.headMetaSocial && (xw(TT.attributes.property).match(/^(og|twitter|fb):/) || xw(TT.attributes.name).match(/^(og|twitter):/) || "pinterest" === xw(TT.attributes.name))) return !0;
            if (wT.headMetaRobots && ("robots" === xw(TT.attributes.name) || "googlebot" === xw(TT.attributes.name) || "bingbot" === xw(TT.attributes.name))) return !0;
            if (wT.headMetaHttpEquiv && void 0 !== TT.attributes["http-equiv"]) return !0;
            if (wT.headMetaAuthorship && ("author" === xw(TT.attributes.name) || "generator" === xw(TT.attributes.name) || "framework" === xw(TT.attributes.name) || "publisher" === xw(TT.attributes.name) || "progid" === xw(TT.attributes.name) || xw(TT.attributes.property).match(/^article:/) || xw(TT.attributes.property).match(/^product:/))) return !0;
            if (wT.headMetaVerification && ("google-site-verification" === xw(TT.attributes.name) || "yandex-verification" === xw(TT.attributes.name) || "csrf-token" === xw(TT.attributes.name) || "p:domain_verify" === xw(TT.attributes.name) || "verify-v1" === xw(TT.attributes.name) || "verification" === xw(TT.attributes.name) || "shopify-checkout-api-token" === xw(TT.attributes.name))) return !0
          }
        }
        return !1
      }(cT, BT) || !iT && cT.type === GT.Text && !cT.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : JT();
      const jT = Object.assign(cT, {
        id: KT
      });
      if (dT.add(TT, jT), -2 === KT) return null;
      AT && AT(TT);
      let PT = !oT;
      if (jT.type === GT.Element) {
        PT = PT && !jT.needBlock, delete jT.needBlock;
        const wT = DT.shadowRoot(TT);
        wT && fT(wT) && (jT.isShadowHost = !0)
      }
      if ((jT.type === GT.Document || jT.type === GT.Element) && PT) {
        BT.headWhitespace && jT.type === GT.Element && "head" === jT.tagName && (iT = !1);
        const wT = {
          doc: NT,
          mirror: dT,
          blockClass: yT,
          blockSelector: rT,
          needsMask: LT,
          maskTextClass: xT,
          maskTextSelector: YT,
          skipChild: oT,
          inlineStylesheet: VT,
          maskInputOptions: hT,
          maskTextFn: mT,
          maskInputFn: WT,
          slimDOMOptions: BT,
          dataURLOptions: FT,
          inlineImages: RT,
          recordCanvas: ST,
          preserveWhiteSpace: iT,
          onSerialize: AT,
          onIframeLoad: kT,
          iframeLoadTimeout: XT,
          onStylesheetLoad: UT,
          stylesheetLoadTimeout: lT,
          keepIframeSrcFn: bT,
          cssCaptured: !1
        };
        if (jT.type === GT.Element && "textarea" === jT.tagName && void 0 !== jT.attributes.value);
        else {
          jT.type === GT.Element && void 0 !== jT.attributes._cssText && "string" === typeof jT.attributes._cssText && (wT.cssCaptured = !0);
          for (const NT of Array.from(DT.childNodes(TT))) {
            const TT = Gw(NT, wT);
            TT && jT.childNodes.push(TT)
          }
        }
        let uT = null;
        if (MT(TT) && (uT = DT.shadowRoot(TT)))
          for (const TT of Array.from(DT.childNodes(uT))) {
            const NT = Gw(TT, wT);
            NT && (fT(uT) && (NT.isShadow = !0), jT.childNodes.push(NT))
          }
      }
      const qT = DT.parentNode(TT);
      return qT && uT(qT) && fT(qT) && (jT.isShadow = !0), jT.type === GT.Element && "iframe" === jT.tagName && function(TT, wT, NT) {
        const dT = TT.contentWindow;
        if (!dT) return;
        let yT, rT = !1;
        try {
          yT = dT.document.readyState
        } catch (YT) {
          return
        }
        if ("complete" !== yT) {
          const dT = setTimeout((() => {
            rT || (wT(), rT = !0)
          }), NT);
          return void TT.addEventListener("load", (() => {
            clearTimeout(dT), rT = !0, wT()
          }))
        }
        const xT = "about:blank";
        if (dT.location.href !== xT || TT.src === xT || "" === TT.src) return setTimeout(wT, 0), TT.addEventListener("load", wT);
        TT.addEventListener("load", wT)
      }(TT, (() => {
        const wT = TT.contentDocument;
        if (wT && kT) {
          const NT = Gw(wT, {
            doc: wT,
            mirror: dT,
            blockClass: yT,
            blockSelector: rT,
            needsMask: LT,
            maskTextClass: xT,
            maskTextSelector: YT,
            skipChild: !1,
            inlineStylesheet: VT,
            maskInputOptions: hT,
            maskTextFn: mT,
            maskInputFn: WT,
            slimDOMOptions: BT,
            dataURLOptions: FT,
            inlineImages: RT,
            recordCanvas: ST,
            preserveWhiteSpace: iT,
            onSerialize: AT,
            onIframeLoad: kT,
            iframeLoadTimeout: XT,
            onStylesheetLoad: UT,
            stylesheetLoadTimeout: lT,
            keepIframeSrcFn: bT
          });
          NT && kT(TT, NT)
        }
      }), XT), jT.type === GT.Element && "link" === jT.tagName && "string" === typeof jT.attributes.rel && ("stylesheet" === jT.attributes.rel || "preload" === jT.attributes.rel && "string" === typeof jT.attributes.href && "css" === ET(jT.attributes.href)) && function(TT, wT, NT) {
        let dT, yT = !1;
        try {
          dT = TT.sheet
        } catch (xT) {
          return
        }
        if (dT) return;
        const rT = setTimeout((() => {
          yT || (wT(), yT = !0)
        }), NT);
        TT.addEventListener("load", (() => {
          clearTimeout(rT), yT = !0, wT()
        }))
      }(TT, (() => {
        if (UT) {
          const wT = Gw(TT, {
            doc: NT,
            mirror: dT,
            blockClass: yT,
            blockSelector: rT,
            needsMask: LT,
            maskTextClass: xT,
            maskTextSelector: YT,
            skipChild: !1,
            inlineStylesheet: VT,
            maskInputOptions: hT,
            maskTextFn: mT,
            maskInputFn: WT,
            slimDOMOptions: BT,
            dataURLOptions: FT,
            inlineImages: RT,
            recordCanvas: ST,
            preserveWhiteSpace: iT,
            onSerialize: AT,
            onIframeLoad: kT,
            iframeLoadTimeout: XT,
            onStylesheetLoad: UT,
            stylesheetLoadTimeout: lT,
            keepIframeSrcFn: bT
          });
          wT && UT(TT, wT)
        }
      }), lT), jT
    }
    const ow = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Vw = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(TT) {
            TT.params.match(ow) && (TT.params = TT.params.replace(ow, "$1-$2"))
          }
        })
      },
      hw = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const TT = [];
          return {
            Rule: function(wT) {
              -1 === TT.indexOf(wT) && (TT.push(wT), wT.selectors.forEach((function(TT) {
                TT.includes(":hover") && (wT.selector += ",\n" + TT.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function mw(TT) {
      return TT && TT.__esModule && Object.prototype.hasOwnProperty.call(TT, "default") ? TT.default : TT
    }

    function Ww(TT) {
      if (TT.__esModule) return TT;
      var wT = TT.default;
      if ("function" == typeof wT) {
        var NT = function TT() {
          return this instanceof TT ? Reflect.construct(wT, arguments, this.constructor) : wT.apply(this, arguments)
        };
        NT.prototype = wT.prototype
      } else NT = {};
      return Object.defineProperty(NT, "__esModule", {
        value: !0
      }), Object.keys(TT).forEach((function(wT) {
        var dT = Object.getOwnPropertyDescriptor(TT, wT);
        Object.defineProperty(NT, wT, dT.get ? dT : {
          enumerable: !0,
          get: function() {
            return TT[wT]
          }
        })
      })), NT
    }
    var Bw, Fw = {
      exports: {}
    };

    function Rw() {
      if (Bw) return Fw.exports;
      Bw = 1;
      var TT = String,
        wT = function() {
          return {
            isColorSupported: !1,
            reset: TT,
            bold: TT,
            dim: TT,
            italic: TT,
            underline: TT,
            inverse: TT,
            hidden: TT,
            strikethrough: TT,
            black: TT,
            red: TT,
            green: TT,
            yellow: TT,
            blue: TT,
            magenta: TT,
            cyan: TT,
            white: TT,
            gray: TT,
            bgBlack: TT,
            bgRed: TT,
            bgGreen: TT,
            bgYellow: TT,
            bgBlue: TT,
            bgMagenta: TT,
            bgCyan: TT,
            bgWhite: TT
          }
        };
      return Fw.exports = wT(), Fw.exports.createColors = wT, Fw.exports
    }
    const Sw = Ww(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Aw, Dw;

    function Mw() {
      if (Dw) return Aw;
      Dw = 1;
      let TT = Rw(),
        wT = Sw;
      class NT extends Error {
        constructor(TT, wT, dT, yT, rT, xT) {
          super(TT), this.name = "CssSyntaxError", this.reason = TT, rT && (this.file = rT), yT && (this.source = yT), xT && (this.plugin = xT), "undefined" !== typeof wT && "undefined" !== typeof dT && ("number" === typeof wT ? (this.line = wT, this.column = dT) : (this.line = wT.line, this.column = wT.column, this.endLine = dT.line, this.endColumn = dT.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, NT)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(NT) {
          if (!this.source) return "";
          let dT = this.source;
          null == NT && (NT = TT.isColorSupported), wT && NT && (dT = wT(dT));
          let yT, rT, xT = dT.split(/\r?\n/),
            YT = Math.max(this.line - 3, 0),
            GT = Math.min(this.line + 2, xT.length),
            oT = String(GT).length;
          if (NT) {
            let {
              bold: wT,
              gray: NT,
              red: dT
            } = TT.createColors(!0);
            yT = TT => wT(dT(TT)), rT = TT => NT(TT)
          } else yT = rT = TT => TT;
          return xT.slice(YT, GT).map(((TT, wT) => {
            let NT = YT + 1 + wT,
              dT = " " + (" " + NT).slice(-oT) + " | ";
            if (NT === this.line) {
              let wT = rT(dT.replace(/\d/g, " ")) + TT.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return yT(">") + rT(dT) + TT + "\n " + wT + yT("^")
            }
            return " " + rT(dT) + TT
          })).join("\n")
        }
        toString() {
          let TT = this.showSourceCode();
          return TT && (TT = "\n\n" + TT + "\n"), this.name + ": " + this.message + TT
        }
      }
      return Aw = NT, NT.default = NT, Aw
    }
    var uw, fw, kw, Xw, Uw, lw, bw, gw, ew, Lw, Ew, iw, Kw, jw, Pw, qw, zw, sw, aw, pw, nw, vw, Jw, Ow, Cw, Zw, Iw, tw, Qw, Hw, TN, wN, NN, dN, yN, rN, xN, YN, GN, oN, VN, hN, mN, WN, BN, FN, RN, SN, AN, DN, MN, uN, fN, kN = {};

    function XN() {
      return uw || (uw = 1, kN.isClean = Symbol("isClean"), kN.my = Symbol("my")), kN
    }

    function UN() {
      if (kw) return fw;
      kw = 1;
      const TT = {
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
      class wT {
        constructor(TT) {
          this.builder = TT
        }
        atrule(TT, wT) {
          let NT = "@" + TT.name,
            dT = TT.params ? this.rawValue(TT, "params") : "";
          if ("undefined" !== typeof TT.raws.afterName ? NT += TT.raws.afterName : dT && (NT += " "), TT.nodes) this.block(TT, NT + dT);
          else {
            let yT = (TT.raws.between || "") + (wT ? ";" : "");
            this.builder(NT + dT + yT, TT)
          }
        }
        beforeAfter(TT, wT) {
          let NT;
          NT = "decl" === TT.type ? this.raw(TT, null, "beforeDecl") : "comment" === TT.type ? this.raw(TT, null, "beforeComment") : "before" === wT ? this.raw(TT, null, "beforeRule") : this.raw(TT, null, "beforeClose");
          let dT = TT.parent,
            yT = 0;
          for (; dT && "root" !== dT.type;) yT += 1, dT = dT.parent;
          if (NT.includes("\n")) {
            let wT = this.raw(TT, null, "indent");
            if (wT.length)
              for (let TT = 0; TT < yT; TT++) NT += wT
          }
          return NT
        }
        block(TT, wT) {
          let NT, dT = this.raw(TT, "between", "beforeOpen");
          this.builder(wT + dT + "{", TT, "start"), TT.nodes && TT.nodes.length ? (this.body(TT), NT = this.raw(TT, "after")) : NT = this.raw(TT, "after", "emptyBody"), NT && this.builder(NT), this.builder("}", TT, "end")
        }
        body(TT) {
          let wT = TT.nodes.length - 1;
          for (; wT > 0 && "comment" === TT.nodes[wT].type;) wT -= 1;
          let NT = this.raw(TT, "semicolon");
          for (let dT = 0; dT < TT.nodes.length; dT++) {
            let yT = TT.nodes[dT],
              rT = this.raw(yT, "before");
            rT && this.builder(rT), this.stringify(yT, wT !== dT || NT)
          }
        }
        comment(TT) {
          let wT = this.raw(TT, "left", "commentLeft"),
            NT = this.raw(TT, "right", "commentRight");
          this.builder("/*" + wT + TT.text + NT + "*/", TT)
        }
        decl(TT, wT) {
          let NT = this.raw(TT, "between", "colon"),
            dT = TT.prop + NT + this.rawValue(TT, "value");
          TT.important && (dT += TT.raws.important || " !important"), wT && (dT += ";"), this.builder(dT, TT)
        }
        document(TT) {
          this.body(TT)
        }
        raw(wT, NT, dT) {
          let yT;
          if (dT || (dT = NT), NT && (yT = wT.raws[NT], "undefined" !== typeof yT)) return yT;
          let rT = wT.parent;
          if ("before" === dT) {
            if (!rT || "root" === rT.type && rT.first === wT) return "";
            if (rT && "document" === rT.type) return ""
          }
          if (!rT) return TT[dT];
          let xT = wT.root();
          if (xT.rawCache || (xT.rawCache = {}), "undefined" !== typeof xT.rawCache[dT]) return xT.rawCache[dT];
          if ("before" === dT || "after" === dT) return this.beforeAfter(wT, dT);
          {
            let TT = "raw" + ((YT = dT)[0].toUpperCase() + YT.slice(1));
            this[TT] ? yT = this[TT](xT, wT) : xT.walk((TT => {
              if (yT = TT.raws[NT], "undefined" !== typeof yT) return !1
            }))
          }
          var YT;
          return "undefined" === typeof yT && (yT = TT[dT]), xT.rawCache[dT] = yT, yT
        }
        rawBeforeClose(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && TT.nodes.length > 0 && "undefined" !== typeof TT.raws.after) return wT = TT.raws.after, wT.includes("\n") && (wT = wT.replace(/[^\n]+$/, "")), !1
          })), wT && (wT = wT.replace(/\S/g, "")), wT
        }
        rawBeforeComment(TT, wT) {
          let NT;
          return TT.walkComments((TT => {
            if ("undefined" !== typeof TT.raws.before) return NT = TT.raws.before, NT.includes("\n") && (NT = NT.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof NT ? NT = this.raw(wT, null, "beforeDecl") : NT && (NT = NT.replace(/\S/g, "")), NT
        }
        rawBeforeDecl(TT, wT) {
          let NT;
          return TT.walkDecls((TT => {
            if ("undefined" !== typeof TT.raws.before) return NT = TT.raws.before, NT.includes("\n") && (NT = NT.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof NT ? NT = this.raw(wT, null, "beforeRule") : NT && (NT = NT.replace(/\S/g, "")), NT
        }
        rawBeforeOpen(TT) {
          let wT;
          return TT.walk((TT => {
            if ("decl" !== TT.type && (wT = TT.raws.between, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawBeforeRule(TT) {
          let wT;
          return TT.walk((NT => {
            if (NT.nodes && (NT.parent !== TT || TT.first !== NT) && "undefined" !== typeof NT.raws.before) return wT = NT.raws.before, wT.includes("\n") && (wT = wT.replace(/[^\n]+$/, "")), !1
          })), wT && (wT = wT.replace(/\S/g, "")), wT
        }
        rawColon(TT) {
          let wT;
          return TT.walkDecls((TT => {
            if ("undefined" !== typeof TT.raws.between) return wT = TT.raws.between.replace(/[^\s:]/g, ""), !1
          })), wT
        }
        rawEmptyBody(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && 0 === TT.nodes.length && (wT = TT.raws.after, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawIndent(TT) {
          if (TT.raws.indent) return TT.raws.indent;
          let wT;
          return TT.walk((NT => {
            let dT = NT.parent;
            if (dT && dT !== TT && dT.parent && dT.parent === TT && "undefined" !== typeof NT.raws.before) {
              let TT = NT.raws.before.split("\n");
              return wT = TT[TT.length - 1], wT = wT.replace(/\S/g, ""), !1
            }
          })), wT
        }
        rawSemicolon(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && TT.nodes.length && "decl" === TT.last.type && (wT = TT.raws.semicolon, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawValue(TT, wT) {
          let NT = TT[wT],
            dT = TT.raws[wT];
          return dT && dT.value === NT ? dT.raw : NT
        }
        root(TT) {
          this.body(TT), TT.raws.after && this.builder(TT.raws.after)
        }
        rule(TT) {
          this.block(TT, this.rawValue(TT, "selector")), TT.raws.ownSemicolon && this.builder(TT.raws.ownSemicolon, TT, "end")
        }
        stringify(TT, wT) {
          if (!this[TT.type]) throw new Error("Unknown AST node type " + TT.type + ". Maybe you need to change PostCSS stringifier.");
          this[TT.type](TT, wT)
        }
      }
      return fw = wT, wT.default = wT, fw
    }

    function lN() {
      if (Uw) return Xw;
      Uw = 1;
      let TT = UN();

      function wT(wT, NT) {
        new TT(NT).stringify(wT)
      }
      return Xw = wT, wT.default = wT, Xw
    }

    function bN() {
      if (bw) return lw;
      bw = 1;
      let {
        isClean: TT,
        my: wT
      } = XN(), NT = Mw(), dT = UN(), yT = lN();

      function rT(TT, wT) {
        let NT = new TT.constructor;
        for (let dT in TT) {
          if (!Object.prototype.hasOwnProperty.call(TT, dT)) continue;
          if ("proxyCache" === dT) continue;
          let yT = TT[dT],
            xT = typeof yT;
          "parent" === dT && "object" === xT ? wT && (NT[dT] = wT) : "source" === dT ? NT[dT] = yT : Array.isArray(yT) ? NT[dT] = yT.map((TT => rT(TT, NT))) : ("object" === xT && null !== yT && (yT = rT(yT)), NT[dT] = yT)
        }
        return NT
      }
      class xT {
        constructor() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[TT] = !1, this[wT] = !0;
          for (let TT in NT)
            if ("nodes" === TT) {
              this.nodes = [];
              for (let wT of NT[TT]) "function" === typeof wT.clone ? this.append(wT.clone()) : this.append(wT)
            } else this[TT] = NT[TT]
        }
        addToError(TT) {
          if (TT.postcssNode = this, TT.stack && this.source && /\n\s{4}at /.test(TT.stack)) {
            let wT = this.source;
            TT.stack = TT.stack.replace(/\n\s{4}at /, `$&${wT.input.from}:${wT.start.line}:${wT.start.column}$&`)
          }
          return TT
        }
        after(TT) {
          return this.parent.insertAfter(this, TT), this
        }
        assign() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let wT in TT) this[wT] = TT[wT];
          return this
        }
        before(TT) {
          return this.parent.insertBefore(this, TT), this
        }
        cleanRaws(TT) {
          delete this.raws.before, delete this.raws.after, TT || delete this.raws.between
        }
        clone() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = rT(this);
          for (let NT in TT) wT[NT] = TT[NT];
          return wT
        }
        cloneAfter() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = this.clone(TT);
          return this.parent.insertAfter(this, wT), wT
        }
        cloneBefore() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = this.clone(TT);
          return this.parent.insertBefore(this, wT), wT
        }
        error(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: NT,
              start: dT
            } = this.rangeBy(wT);
            return this.source.input.error(TT, {
              column: dT.column,
              line: dT.line
            }, {
              column: NT.column,
              line: NT.line
            }, wT)
          }
          return new NT(TT)
        }
        getProxyProcessor() {
          return {
            get: (TT, wT) => "proxyOf" === wT ? TT : "root" === wT ? () => TT.root().toProxy() : TT[wT],
            set: (TT, wT, NT) => (TT[wT] === NT || (TT[wT] = NT, "prop" !== wT && "value" !== wT && "name" !== wT && "params" !== wT && "important" !== wT && "text" !== wT || TT.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[TT]) {
            this[TT] = !1;
            let wT = this;
            for (; wT = wT.parent;) wT[TT] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let TT = this.parent.index(this);
          return this.parent.nodes[TT + 1]
        }
        positionBy(TT, wT) {
          let NT = this.source.start;
          if (TT.index) NT = this.positionInside(TT.index, wT);
          else if (TT.word) {
            let dT = (wT = this.toString()).indexOf(TT.word); - 1 !== dT && (NT = this.positionInside(dT, wT))
          }
          return NT
        }
        positionInside(TT, wT) {
          let NT = wT || this.toString(),
            dT = this.source.start.column,
            yT = this.source.start.line;
          for (let rT = 0; rT < TT; rT++) "\n" === NT[rT] ? (dT = 1, yT += 1) : dT += 1;
          return {
            column: dT,
            line: yT
          }
        }
        prev() {
          if (!this.parent) return;
          let TT = this.parent.index(this);
          return this.parent.nodes[TT - 1]
        }
        rangeBy(TT) {
          let wT = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            NT = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: wT.column + 1,
              line: wT.line
            };
          if (TT.word) {
            let dT = this.toString(),
              yT = dT.indexOf(TT.word); - 1 !== yT && (wT = this.positionInside(yT, dT), NT = this.positionInside(yT + TT.word.length, dT))
          } else TT.start ? wT = {
            column: TT.start.column,
            line: TT.start.line
          } : TT.index && (wT = this.positionInside(TT.index)), TT.end ? NT = {
            column: TT.end.column,
            line: TT.end.line
          } : "number" === typeof TT.endIndex ? NT = this.positionInside(TT.endIndex) : TT.index && (NT = this.positionInside(TT.index + 1));
          return (NT.line < wT.line || NT.line === wT.line && NT.column <= wT.column) && (NT = {
            column: wT.column + 1,
            line: wT.line
          }), {
            end: NT,
            start: wT
          }
        }
        raw(TT, wT) {
          return (new dT).raw(this, TT, wT)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dT = this,
              yT = !1;
            for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
            for (let TT of wT) TT === this ? yT = !0 : yT ? (this.parent.insertAfter(dT, TT), dT = TT) : this.parent.insertBefore(dT, TT);
            yT || this.remove()
          }
          return this
        }
        root() {
          let TT = this;
          for (; TT.parent && "document" !== TT.parent.type;) TT = TT.parent;
          return TT
        }
        toJSON(TT, wT) {
          let NT = {},
            dT = null == wT;
          wT = wT || new Map;
          let yT = 0;
          for (let rT in this) {
            if (!Object.prototype.hasOwnProperty.call(this, rT)) continue;
            if ("parent" === rT || "proxyCache" === rT) continue;
            let TT = this[rT];
            if (Array.isArray(TT)) NT[rT] = TT.map((TT => "object" === typeof TT && TT.toJSON ? TT.toJSON(null, wT) : TT));
            else if ("object" === typeof TT && TT.toJSON) NT[rT] = TT.toJSON(null, wT);
            else if ("source" === rT) {
              let dT = wT.get(TT.input);
              null == dT && (dT = yT, wT.set(TT.input, yT), yT++), NT[rT] = {
                end: TT.end,
                inputId: dT,
                start: TT.start
              }
            } else NT[rT] = TT
          }
          return dT && (NT.inputs = [...wT.keys()].map((TT => TT.toJSON()))), NT
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
          TT.stringify && (TT = TT.stringify);
          let wT = "";
          return TT(this, (TT => {
            wT += TT
          })), wT
        }
        warn(TT, wT, NT) {
          let dT = {
            node: this
          };
          for (let yT in NT) dT[yT] = NT[yT];
          return TT.warn(wT, dT)
        }
        get proxyOf() {
          return this
        }
      }
      return lw = xT, xT.default = xT, lw
    }

    function gN() {
      if (ew) return gw;
      ew = 1;
      let TT = bN();
      class wT extends TT {
        constructor(TT) {
          TT && "undefined" !== typeof TT.value && "string" !== typeof TT.value && (TT = {
            ...TT,
            value: String(TT.value)
          }), super(TT), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return gw = wT, wT.default = wT, gw
    }

    function eN() {
      if (Ew) return Lw;
      Ew = 1;
      return Lw = {
        nanoid: function() {
          let TT = "",
            wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; wT--;) TT += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return TT
        },
        customAlphabet: function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let NT = "",
              dT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wT;
            for (; dT--;) NT += TT[Math.random() * TT.length | 0];
            return NT
          }
        }
      }, Lw
    }

    function LN() {
      if (Kw) return iw;
      Kw = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Sw, {
        existsSync: NT,
        readFileSync: dT
      } = Sw, {
        dirname: yT,
        join: rT
      } = Sw;
      class xT {
        constructor(TT, wT) {
          if (!1 === wT.map) return;
          this.loadAnnotation(TT), this.inline = this.startWith(this.annotation, "data:");
          let NT = wT.map ? wT.map.prev : void 0,
            dT = this.loadMap(wT.from, NT);
          !this.mapFile && wT.from && (this.mapFile = wT.from), this.mapFile && (this.root = yT(this.mapFile)), dT && (this.text = dT)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new TT(this.text)), this.consumerCache
        }
        decodeInline(TT) {
          if (/^data:application\/json;charset=utf-?8,/.test(TT) || /^data:application\/json,/.test(TT)) return decodeURIComponent(TT.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(TT) || /^data:application\/json;base64,/.test(TT)) return wT = TT.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(wT, "base64").toString() : window.atob(wT);
          var wT;
          let NT = TT.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + NT)
        }
        getAnnotationURL(TT) {
          return TT.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(TT) {
          return "object" === typeof TT && ("string" === typeof TT.mappings || "string" === typeof TT._mappings || Array.isArray(TT.sections))
        }
        loadAnnotation(TT) {
          let wT = TT.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!wT) return;
          let NT = TT.lastIndexOf(wT.pop()),
            dT = TT.indexOf("*/", NT);
          NT > -1 && dT > -1 && (this.annotation = this.getAnnotationURL(TT.substring(NT, dT)))
        }
        loadFile(TT) {
          if (this.root = yT(TT), NT(TT)) return this.mapFile = TT, dT(TT, "utf-8").toString().trim()
        }
        loadMap(NT, dT) {
          if (!1 === dT) return !1;
          if (dT) {
            if ("string" === typeof dT) return dT;
            if ("function" !== typeof dT) {
              if (dT instanceof TT) return wT.fromSourceMap(dT).toString();
              if (dT instanceof wT) return dT.toString();
              if (this.isMap(dT)) return JSON.stringify(dT);
              throw new Error("Unsupported previous source map format: " + dT.toString())
            } {
              let TT = dT(NT);
              if (TT) {
                let wT = this.loadFile(TT);
                if (!wT) throw new Error("Unable to load previous source map: " + TT.toString());
                return wT
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let TT = this.annotation;
              return NT && (TT = rT(yT(NT), TT)), this.loadFile(TT)
            }
          }
        }
        startWith(TT, wT) {
          return !!TT && TT.substr(0, wT.length) === wT
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return iw = xT, xT.default = xT, iw
    }

    function EN() {
      if (Pw) return jw;
      Pw = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Sw, {
        fileURLToPath: NT,
        pathToFileURL: dT
      } = Sw, {
        isAbsolute: yT,
        resolve: rT
      } = Sw, {
        nanoid: xT
      } = eN(), YT = Sw, GT = Mw(), oT = LN(), VT = Symbol("fromOffsetCache"), hT = Boolean(TT && wT), mT = Boolean(rT && yT);
      class WT {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === TT || "undefined" === typeof TT || "object" === typeof TT && !TT.toString) throw new Error(`PostCSS received ${TT} instead of CSS string`);
          if (this.css = TT.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, wT.from && (!mT || /^\w+:\/\//.test(wT.from) || yT(wT.from) ? this.file = wT.from : this.file = rT(wT.from)), mT && hT) {
            let TT = new oT(this.css, wT);
            if (TT.text) {
              this.map = TT;
              let wT = TT.consumer().file;
              !this.file && wT && (this.file = this.mapResolve(wT))
            }
          }
          this.file || (this.id = "<input css " + xT(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(TT, wT, NT) {
          let yT, rT, xT, YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (wT && "object" === typeof wT) {
            let TT = wT,
              dT = NT;
            if ("number" === typeof TT.offset) {
              let dT = this.fromOffset(TT.offset);
              wT = dT.line, NT = dT.col
            } else wT = TT.line, NT = TT.column;
            if ("number" === typeof dT.offset) {
              let TT = this.fromOffset(dT.offset);
              rT = TT.line, xT = TT.col
            } else rT = dT.line, xT = dT.column
          } else if (!NT) {
            let TT = this.fromOffset(wT);
            wT = TT.line, NT = TT.col
          }
          let oT = this.origin(wT, NT, rT, xT);
          return yT = oT ? new GT(TT, void 0 === oT.endLine ? oT.line : {
            column: oT.column,
            line: oT.line
          }, void 0 === oT.endLine ? oT.column : {
            column: oT.endColumn,
            line: oT.endLine
          }, oT.source, oT.file, YT.plugin) : new GT(TT, void 0 === rT ? wT : {
            column: NT,
            line: wT
          }, void 0 === rT ? NT : {
            column: xT,
            line: rT
          }, this.css, this.file, YT.plugin), yT.input = {
            column: NT,
            endColumn: xT,
            endLine: rT,
            line: wT,
            source: this.css
          }, this.file && (dT && (yT.input.url = dT(this.file).toString()), yT.input.file = this.file), yT
        }
        fromOffset(TT) {
          let wT, NT;
          if (this[VT]) NT = this[VT];
          else {
            let TT = this.css.split("\n");
            NT = new Array(TT.length);
            let wT = 0;
            for (let dT = 0, yT = TT.length; dT < yT; dT++) NT[dT] = wT, wT += TT[dT].length + 1;
            this[VT] = NT
          }
          wT = NT[NT.length - 1];
          let dT = 0;
          if (TT >= wT) dT = NT.length - 1;
          else {
            let wT, yT = NT.length - 2;
            for (; dT < yT;)
              if (wT = dT + (yT - dT >> 1), TT < NT[wT]) yT = wT - 1;
              else {
                if (!(TT >= NT[wT + 1])) {
                  dT = wT;
                  break
                }
                dT = wT + 1
              }
          }
          return {
            col: TT - NT[dT] + 1,
            line: dT + 1
          }
        }
        mapResolve(TT) {
          return /^\w+:\/\//.test(TT) ? TT : rT(this.map.consumer().sourceRoot || this.map.root || ".", TT)
        }
        origin(TT, wT, rT, xT) {
          if (!this.map) return !1;
          let YT, GT, oT = this.map.consumer(),
            VT = oT.originalPositionFor({
              column: wT,
              line: TT
            });
          if (!VT.source) return !1;
          "number" === typeof rT && (YT = oT.originalPositionFor({
            column: xT,
            line: rT
          })), GT = yT(VT.source) ? dT(VT.source) : new URL(VT.source, this.map.consumer().sourceRoot || dT(this.map.mapFile));
          let hT = {
            column: VT.column,
            endColumn: YT && YT.column,
            endLine: YT && YT.line,
            line: VT.line,
            url: GT.toString()
          };
          if ("file:" === GT.protocol) {
            if (!NT) throw new Error("file: protocol is not available in this PostCSS build");
            hT.file = NT(GT)
          }
          let mT = oT.sourceContentFor(VT.source);
          return mT && (hT.source = mT), hT
        }
        toJSON() {
          let TT = {};
          for (let wT of ["hasBOM", "css", "file", "id"]) null != this[wT] && (TT[wT] = this[wT]);
          return this.map && (TT.map = {
            ...this.map
          }, TT.map.consumerCache && (TT.map.consumerCache = void 0)), TT
        }
        get from() {
          return this.file || this.id
        }
      }
      return jw = WT, WT.default = WT, YT && YT.registerInput && YT.registerInput(WT), jw
    }

    function iN() {
      if (zw) return qw;
      zw = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Sw, {
        dirname: NT,
        relative: dT,
        resolve: yT,
        sep: rT
      } = Sw, {
        pathToFileURL: xT
      } = Sw, YT = EN(), GT = Boolean(TT && wT), oT = Boolean(NT && yT && dT && rT);
      return qw = class {
        constructor(TT, wT, NT, dT) {
          this.stringify = TT, this.mapOpts = NT.map || {}, this.root = wT, this.opts = NT, this.css = dT, this.originalCSS = dT, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let TT;
          TT = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let wT = "\n";
          this.css.includes("\r\n") && (wT = "\r\n"), this.css += wT + "/*# sourceMappingURL=" + TT + " */"
        }
        applyPrevMaps() {
          for (let wT of this.previous()) {
            let dT, yT = this.toUrl(this.path(wT.file)),
              rT = wT.root || NT(wT.file);
            !1 === this.mapOpts.sourcesContent ? (dT = new TT(wT.text), dT.sourcesContent && (dT.sourcesContent = null)) : dT = wT.consumer(), this.map.applySourceMap(dT, yT, this.toUrl(this.path(rT)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let TT;
              for (let wT = this.root.nodes.length - 1; wT >= 0; wT--) TT = this.root.nodes[wT], "comment" === TT.type && 0 === TT.text.indexOf("# sourceMappingURL=") && this.root.removeChild(wT)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), oT && GT && this.isMap()) return this.generateMap();
          {
            let TT = "";
            return this.stringify(this.root, (wT => {
              TT += wT
            })), [TT]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let TT = this.previous()[0].consumer();
            TT.file = this.outputFile(), this.map = wT.fromSourceMap(TT, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new wT({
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
          this.css = "", this.map = new wT({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let TT, NT, dT = 1,
            yT = 1,
            rT = "<no source>",
            xT = {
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
          this.stringify(this.root, ((wT, YT, GT) => {
            if (this.css += wT, YT && "end" !== GT && (xT.generated.line = dT, xT.generated.column = yT - 1, YT.source && YT.source.start ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.start.line, xT.original.column = YT.source.start.column - 1, this.map.addMapping(xT)) : (xT.source = rT, xT.original.line = 1, xT.original.column = 0, this.map.addMapping(xT))), TT = wT.match(/\n/g), TT ? (dT += TT.length, NT = wT.lastIndexOf("\n"), yT = wT.length - NT) : yT += wT.length, YT && "start" !== GT) {
              let TT = YT.parent || {
                raws: {}
              };
              ("decl" === YT.type || "atrule" === YT.type && !YT.nodes) && YT === TT.last && !TT.raws.semicolon || (YT.source && YT.source.end ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.end.line, xT.original.column = YT.source.end.column - 1, xT.generated.line = dT, xT.generated.column = yT - 2, this.map.addMapping(xT)) : (xT.source = rT, xT.original.line = 1, xT.original.column = 0, xT.generated.line = dT, xT.generated.column = yT - 1, this.map.addMapping(xT)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((TT => TT.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let TT = this.mapOpts.annotation;
          return ("undefined" === typeof TT || !0 === TT) && (!this.previous().length || this.previous().some((TT => TT.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((TT => TT.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(TT) {
          if (this.mapOpts.absolute) return TT;
          if (60 === TT.charCodeAt(0)) return TT;
          if (/^\w+:\/\//.test(TT)) return TT;
          let wT = this.memoizedPaths.get(TT);
          if (wT) return wT;
          let rT = this.opts.to ? NT(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (rT = NT(yT(rT, this.mapOpts.annotation)));
          let xT = dT(rT, TT);
          return this.memoizedPaths.set(TT, xT), xT
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((TT => {
              if (TT.source && TT.source.input.map) {
                let wT = TT.source.input.map;
                this.previousMaps.includes(wT) || this.previousMaps.push(wT)
              }
            }));
            else {
              let TT = new YT(this.originalCSS, this.opts);
              TT.map && this.previousMaps.push(TT.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let TT = {};
          if (this.root) this.root.walk((wT => {
            if (wT.source) {
              let NT = wT.source.input.from;
              if (NT && !TT[NT]) {
                TT[NT] = !0;
                let dT = this.usesFileUrls ? this.toFileUrl(NT) : this.toUrl(this.path(NT));
                this.map.setSourceContent(dT, wT.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let TT = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(TT, this.css)
          }
        }
        sourcePath(TT) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(TT.source.input.from) : this.toUrl(this.path(TT.source.input.from))
        }
        toBase64(TT) {
          return Buffer ? Buffer.from(TT).toString("base64") : window.btoa(unescape(encodeURIComponent(TT)))
        }
        toFileUrl(TT) {
          let wT = this.memoizedFileURLs.get(TT);
          if (wT) return wT;
          if (xT) {
            let wT = xT(TT).toString();
            return this.memoizedFileURLs.set(TT, wT), wT
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(TT) {
          let wT = this.memoizedURLs.get(TT);
          if (wT) return wT;
          "\\" === rT && (TT = TT.replace(/\\/g, "/"));
          let NT = encodeURI(TT).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(TT, NT), NT
        }
      }
    }

    function cN() {
      if (aw) return sw;
      aw = 1;
      let TT = bN();
      class wT extends TT {
        constructor(TT) {
          super(TT), this.type = "comment"
        }
      }
      return sw = wT, wT.default = wT, sw
    }

    function KN() {
      if (nw) return pw;
      nw = 1;
      let TT, wT, NT, dT, {
          isClean: yT,
          my: rT
        } = XN(),
        xT = gN(),
        YT = cN(),
        GT = bN();

      function oT(TT) {
        return TT.map((TT => (TT.nodes && (TT.nodes = oT(TT.nodes)), delete TT.source, TT)))
      }

      function VT(TT) {
        if (TT[yT] = !1, TT.proxyOf.nodes)
          for (let wT of TT.proxyOf.nodes) VT(wT)
      }
      class hT extends GT {
        append() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          for (let dT of wT) {
            let TT = this.normalize(dT, this.last);
            for (let wT of TT) this.proxyOf.nodes.push(wT)
          }
          return this.markDirty(), this
        }
        cleanRaws(TT) {
          if (super.cleanRaws(TT), this.nodes)
            for (let wT of this.nodes) wT.cleanRaws(TT)
        }
        each(TT) {
          if (!this.proxyOf.nodes) return;
          let wT, NT, dT = this.getIterator();
          for (; this.indexes[dT] < this.proxyOf.nodes.length && (wT = this.indexes[dT], NT = TT(this.proxyOf.nodes[wT], wT), !1 !== NT);) this.indexes[dT] += 1;
          return delete this.indexes[dT], NT
        }
        every(TT) {
          return this.nodes.every(TT)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let TT = this.lastEach;
          return this.indexes[TT] = 0, TT
        }
        getProxyProcessor() {
          return {
            get: (TT, wT) => "proxyOf" === wT ? TT : TT[wT] ? "each" === wT || "string" === typeof wT && wT.startsWith("walk") ? function() {
              for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
              return TT[wT](...dT.map((TT => "function" === typeof TT ? (wT, NT) => TT(wT.toProxy(), NT) : TT)))
            } : "every" === wT || "some" === wT ? NT => TT[wT]((function(TT) {
              for (var wT = arguments.length, dT = new Array(wT > 1 ? wT - 1 : 0), yT = 1; yT < wT; yT++) dT[yT - 1] = arguments[yT];
              return NT(TT.toProxy(), ...dT)
            })) : "root" === wT ? () => TT.root().toProxy() : "nodes" === wT ? TT.nodes.map((TT => TT.toProxy())) : "first" === wT || "last" === wT ? TT[wT].toProxy() : TT[wT] : TT[wT],
            set: (TT, wT, NT) => (TT[wT] === NT || (TT[wT] = NT, "name" !== wT && "params" !== wT && "selector" !== wT || TT.markDirty()), !0)
          }
        }
        index(TT) {
          return "number" === typeof TT ? TT : (TT.proxyOf && (TT = TT.proxyOf), this.proxyOf.nodes.indexOf(TT))
        }
        insertAfter(TT, wT) {
          let NT, dT = this.index(TT),
            yT = this.normalize(wT, this.proxyOf.nodes[dT]).reverse();
          dT = this.index(TT);
          for (let rT of yT) this.proxyOf.nodes.splice(dT + 1, 0, rT);
          for (let rT in this.indexes) NT = this.indexes[rT], dT < NT && (this.indexes[rT] = NT + yT.length);
          return this.markDirty(), this
        }
        insertBefore(TT, wT) {
          let NT, dT = this.index(TT),
            yT = 0 === dT && "prepend",
            rT = this.normalize(wT, this.proxyOf.nodes[dT], yT).reverse();
          dT = this.index(TT);
          for (let xT of rT) this.proxyOf.nodes.splice(dT, 0, xT);
          for (let xT in this.indexes) NT = this.indexes[xT], dT <= NT && (this.indexes[xT] = NT + rT.length);
          return this.markDirty(), this
        }
        normalize(dT, GT) {
          if ("string" === typeof dT) dT = oT(TT(dT).nodes);
          else if ("undefined" === typeof dT) dT = [];
          else if (Array.isArray(dT)) {
            dT = dT.slice(0);
            for (let TT of dT) TT.parent && TT.parent.removeChild(TT, "ignore")
          } else if ("root" === dT.type && "document" !== this.type) {
            dT = dT.nodes.slice(0);
            for (let TT of dT) TT.parent && TT.parent.removeChild(TT, "ignore")
          } else if (dT.type) dT = [dT];
          else if (dT.prop) {
            if ("undefined" === typeof dT.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dT.value && (dT.value = String(dT.value)), dT = [new xT(dT)]
          } else if (dT.selector) dT = [new wT(dT)];
          else if (dT.name) dT = [new NT(dT)];
          else {
            if (!dT.text) throw new Error("Unknown node type in node creation");
            dT = [new YT(dT)]
          }
          return dT.map((TT => (TT[rT] || hT.rebuild(TT), (TT = TT.proxyOf).parent && TT.parent.removeChild(TT), TT[yT] && VT(TT), "undefined" === typeof TT.raws.before && GT && "undefined" !== typeof GT.raws.before && (TT.raws.before = GT.raws.before.replace(/\S/g, "")), TT.parent = this.proxyOf, TT)))
        }
        prepend() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          wT = wT.reverse();
          for (let dT of wT) {
            let TT = this.normalize(dT, this.first, "prepend").reverse();
            for (let wT of TT) this.proxyOf.nodes.unshift(wT);
            for (let wT in this.indexes) this.indexes[wT] = this.indexes[wT] + TT.length
          }
          return this.markDirty(), this
        }
        push(TT) {
          return TT.parent = this, this.proxyOf.nodes.push(TT), this
        }
        removeAll() {
          for (let TT of this.proxyOf.nodes) TT.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(TT) {
          let wT;
          TT = this.index(TT), this.proxyOf.nodes[TT].parent = void 0, this.proxyOf.nodes.splice(TT, 1);
          for (let NT in this.indexes) wT = this.indexes[NT], wT >= TT && (this.indexes[NT] = wT - 1);
          return this.markDirty(), this
        }
        replaceValues(TT, wT, NT) {
          return NT || (NT = wT, wT = {}), this.walkDecls((dT => {
            wT.props && !wT.props.includes(dT.prop) || wT.fast && !dT.value.includes(wT.fast) || (dT.value = dT.value.replace(TT, NT))
          })), this.markDirty(), this
        }
        some(TT) {
          return this.nodes.some(TT)
        }
        walk(TT) {
          return this.each(((wT, NT) => {
            let dT;
            try {
              dT = TT(wT, NT)
            } catch (yT) {
              throw wT.addToError(yT)
            }
            return !1 !== dT && wT.walk && (dT = wT.walk(TT)), dT
          }))
        }
        walkAtRules(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("atrule" === NT.type && TT.test(NT.name)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("atrule" === NT.type && NT.name === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("atrule" === TT.type) return wT(TT, NT)
          })))
        }
        walkComments(TT) {
          return this.walk(((wT, NT) => {
            if ("comment" === wT.type) return TT(wT, NT)
          }))
        }
        walkDecls(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("decl" === NT.type && TT.test(NT.prop)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("decl" === NT.type && NT.prop === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("decl" === TT.type) return wT(TT, NT)
          })))
        }
        walkRules(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("rule" === NT.type && TT.test(NT.selector)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("rule" === NT.type && NT.selector === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("rule" === TT.type) return wT(TT, NT)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hT.registerParse = wT => {
        TT = wT
      }, hT.registerRule = TT => {
        wT = TT
      }, hT.registerAtRule = TT => {
        NT = TT
      }, hT.registerRoot = TT => {
        dT = TT
      }, pw = hT, hT.default = hT, hT.rebuild = TT => {
        "atrule" === TT.type ? Object.setPrototypeOf(TT, NT.prototype) : "rule" === TT.type ? Object.setPrototypeOf(TT, wT.prototype) : "decl" === TT.type ? Object.setPrototypeOf(TT, xT.prototype) : "comment" === TT.type ? Object.setPrototypeOf(TT, YT.prototype) : "root" === TT.type && Object.setPrototypeOf(TT, dT.prototype), TT[rT] = !0, TT.nodes && TT.nodes.forEach((TT => {
          hT.rebuild(TT)
        }))
      }, pw
    }

    function jN() {
      if (Jw) return vw;
      Jw = 1;
      let TT, wT, NT = KN();
      class dT extends NT {
        constructor(TT) {
          super({
            type: "document",
            ...TT
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new TT(new wT, this, NT).stringify()
        }
      }
      return dT.registerLazyResult = wT => {
        TT = wT
      }, dT.registerProcessor = TT => {
        wT = TT
      }, vw = dT, dT.default = dT, vw
    }

    function PN() {
      if (Cw) return Ow;
      Cw = 1;
      let TT = {};
      return Ow = function(wT) {
        TT[wT] || (TT[wT] = !0, "undefined" !== typeof console && console.warn && console.warn(wT))
      }
    }

    function qN() {
      if (Iw) return Zw;
      Iw = 1;
      class TT {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = TT, wT.node && wT.node.source) {
            let TT = wT.node.rangeBy(wT);
            this.line = TT.start.line, this.column = TT.start.column, this.endLine = TT.end.line, this.endColumn = TT.end.column
          }
          for (let NT in wT) this[NT] = wT[NT]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Zw = TT, TT.default = TT, Zw
    }

    function zN() {
      if (Qw) return tw;
      Qw = 1;
      let TT = qN();
      class wT {
        constructor(TT, wT, NT) {
          this.processor = TT, this.messages = [], this.root = wT, this.opts = NT, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(wT) {
          let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          NT.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (NT.plugin = this.lastPlugin.postcssPlugin);
          let dT = new TT(wT, NT);
          return this.messages.push(dT), dT
        }
        warnings() {
          return this.messages.filter((TT => "warning" === TT.type))
        }
        get content() {
          return this.css
        }
      }
      return tw = wT, wT.default = wT, tw
    }

    function sN() {
      if (NN) return wN;
      NN = 1;
      let TT = KN();
      class wT extends TT {
        constructor(TT) {
          super(TT), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return wN = wT, wT.default = wT, TT.registerAtRule(wT), wN
    }

    function aN() {
      if (yN) return dN;
      yN = 1;
      let TT, wT, NT = KN();
      class dT extends NT {
        constructor(TT) {
          super(TT), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(TT, wT, NT) {
          let dT = super.normalize(TT);
          if (wT)
            if ("prepend" === NT) this.nodes.length > 1 ? wT.raws.before = this.nodes[1].raws.before : delete wT.raws.before;
            else if (this.first !== wT)
            for (let yT of dT) yT.raws.before = wT.raws.before;
          return dT
        }
        removeChild(TT, wT) {
          let NT = this.index(TT);
          return !wT && 0 === NT && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[NT].raws.before), super.removeChild(TT)
        }
        toResult() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new TT(new wT, this, NT).stringify()
        }
      }
      return dT.registerLazyResult = wT => {
        TT = wT
      }, dT.registerProcessor = TT => {
        wT = TT
      }, dN = dT, dT.default = dT, NT.registerRoot(dT), dN
    }

    function pN() {
      if (xN) return rN;
      xN = 1;
      let TT = {
        comma: wT => TT.split(wT, [","], !0),
        space: wT => TT.split(wT, [" ", "\n", "\t"]),
        split(TT, wT, NT) {
          let dT = [],
            yT = "",
            rT = !1,
            xT = 0,
            YT = !1,
            GT = "",
            oT = !1;
          for (let VT of TT) oT ? oT = !1 : "\\" === VT ? oT = !0 : YT ? VT === GT && (YT = !1) : '"' === VT || "'" === VT ? (YT = !0, GT = VT) : "(" === VT ? xT += 1 : ")" === VT ? xT > 0 && (xT -= 1) : 0 === xT && wT.includes(VT) && (rT = !0), rT ? ("" !== yT && dT.push(yT.trim()), yT = "", rT = !1) : yT += VT;
          return (NT || "" !== yT) && dT.push(yT.trim()), dT
        }
      };
      return rN = TT, TT.default = TT, rN
    }

    function nN() {
      if (GN) return YN;
      GN = 1;
      let TT = KN(),
        wT = pN();
      class NT extends TT {
        constructor(TT) {
          super(TT), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return wT.comma(this.selector)
        }
        set selectors(TT) {
          let wT = this.selector ? this.selector.match(/,\s*/) : null,
            NT = wT ? wT[0] : "," + this.raw("between", "beforeOpen");
          this.selector = TT.join(NT)
        }
      }
      return YN = NT, NT.default = NT, TT.registerRule(NT), YN
    }

    function vN() {
      if (VN) return oN;
      VN = 1;
      let TT = gN(),
        wT = function() {
          if (TN) return Hw;
          TN = 1;
          const TT = "'".charCodeAt(0),
            wT = '"'.charCodeAt(0),
            NT = "\\".charCodeAt(0),
            dT = "/".charCodeAt(0),
            yT = "\n".charCodeAt(0),
            rT = " ".charCodeAt(0),
            xT = "\f".charCodeAt(0),
            YT = "\t".charCodeAt(0),
            GT = "\r".charCodeAt(0),
            oT = "[".charCodeAt(0),
            VT = "]".charCodeAt(0),
            hT = "(".charCodeAt(0),
            mT = ")".charCodeAt(0),
            WT = "{".charCodeAt(0),
            BT = "}".charCodeAt(0),
            FT = ";".charCodeAt(0),
            RT = "*".charCodeAt(0),
            ST = ":".charCodeAt(0),
            AT = "@".charCodeAt(0),
            DT = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            MT = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            uT = /.[\r\n"'(/\\]/,
            fT = /[\da-f]/i;
          return Hw = function(kT) {
            let XT, UT, lT, bT, gT, eT, LT, ET, iT, cT, KT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              jT = kT.css.valueOf(),
              PT = KT.ignoreErrors,
              qT = jT.length,
              zT = 0,
              sT = [],
              aT = [];

            function pT(TT) {
              throw kT.error("Unclosed " + TT, zT)
            }
            return {
              back: function(TT) {
                aT.push(TT)
              },
              endOfFile: function() {
                return 0 === aT.length && zT >= qT
              },
              nextToken: function(kT) {
                if (aT.length) return aT.pop();
                if (zT >= qT) return;
                let KT = !!kT && kT.ignoreUnclosed;
                switch (XT = jT.charCodeAt(zT), XT) {
                  case yT:
                  case rT:
                  case YT:
                  case GT:
                  case xT:
                    UT = zT;
                    do {
                      UT += 1, XT = jT.charCodeAt(UT)
                    } while (XT === rT || XT === yT || XT === YT || XT === GT || XT === xT);
                    cT = ["space", jT.slice(zT, UT)], zT = UT - 1;
                    break;
                  case oT:
                  case VT:
                  case WT:
                  case BT:
                  case ST:
                  case FT:
                  case mT: {
                    let TT = String.fromCharCode(XT);
                    cT = [TT, TT, zT];
                    break
                  }
                  case hT:
                    if (ET = sT.length ? sT.pop()[1] : "", iT = jT.charCodeAt(zT + 1), "url" === ET && iT !== TT && iT !== wT && iT !== rT && iT !== yT && iT !== YT && iT !== xT && iT !== GT) {
                      UT = zT;
                      do {
                        if (eT = !1, UT = jT.indexOf(")", UT + 1), -1 === UT) {
                          if (PT || KT) {
                            UT = zT;
                            break
                          }
                          pT("bracket")
                        }
                        for (LT = UT; jT.charCodeAt(LT - 1) === NT;) LT -= 1, eT = !eT
                      } while (eT);
                      cT = ["brackets", jT.slice(zT, UT + 1), zT, UT], zT = UT
                    } else UT = jT.indexOf(")", zT + 1), bT = jT.slice(zT, UT + 1), -1 === UT || uT.test(bT) ? cT = ["(", "(", zT] : (cT = ["brackets", bT, zT, UT], zT = UT);
                    break;
                  case TT:
                  case wT:
                    lT = XT === TT ? "'" : '"', UT = zT;
                    do {
                      if (eT = !1, UT = jT.indexOf(lT, UT + 1), -1 === UT) {
                        if (PT || KT) {
                          UT = zT + 1;
                          break
                        }
                        pT("string")
                      }
                      for (LT = UT; jT.charCodeAt(LT - 1) === NT;) LT -= 1, eT = !eT
                    } while (eT);
                    cT = ["string", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  case AT:
                    DT.lastIndex = zT + 1, DT.test(jT), UT = 0 === DT.lastIndex ? jT.length - 1 : DT.lastIndex - 2, cT = ["at-word", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  case NT:
                    for (UT = zT, gT = !0; jT.charCodeAt(UT + 1) === NT;) UT += 1, gT = !gT;
                    if (XT = jT.charCodeAt(UT + 1), gT && XT !== dT && XT !== rT && XT !== yT && XT !== YT && XT !== GT && XT !== xT && (UT += 1, fT.test(jT.charAt(UT)))) {
                      for (; fT.test(jT.charAt(UT + 1));) UT += 1;
                      jT.charCodeAt(UT + 1) === rT && (UT += 1)
                    }
                    cT = ["word", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  default:
                    XT === dT && jT.charCodeAt(zT + 1) === RT ? (UT = jT.indexOf("*/", zT + 2) + 1, 0 === UT && (PT || KT ? UT = jT.length : pT("comment")), cT = ["comment", jT.slice(zT, UT + 1), zT, UT], zT = UT) : (MT.lastIndex = zT + 1, MT.test(jT), UT = 0 === MT.lastIndex ? jT.length - 1 : MT.lastIndex - 2, cT = ["word", jT.slice(zT, UT + 1), zT, UT], sT.push(cT), zT = UT)
                }
                return zT++, cT
              },
              position: function() {
                return zT
              }
            }
          }, Hw
        }(),
        NT = cN(),
        dT = sN(),
        yT = aN(),
        rT = nN();
      const xT = {
        empty: !0,
        space: !0
      };
      return oN = class {
        constructor(TT) {
          this.input = TT, this.root = new yT, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: TT,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(TT) {
          let wT, NT, yT, rT = new dT;
          rT.name = TT[1].slice(1), "" === rT.name && this.unnamedAtrule(rT, TT), this.init(rT, TT[2]);
          let xT = !1,
            YT = !1,
            GT = [],
            oT = [];
          for (; !this.tokenizer.endOfFile();) {
            if (wT = (TT = this.tokenizer.nextToken())[0], "(" === wT || "[" === wT ? oT.push("(" === wT ? ")" : "]") : "{" === wT && oT.length > 0 ? oT.push("}") : wT === oT[oT.length - 1] && oT.pop(), 0 === oT.length) {
              if (";" === wT) {
                rT.source.end = this.XM(TT[2]), rT.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === wT) {
                YT = !0;
                break
              }
              if ("}" === wT) {
                if (GT.length > 0) {
                  for (yT = GT.length - 1, NT = GT[yT]; NT && "space" === NT[0];) NT = GT[--yT];
                  NT && (rT.source.end = this.XM(NT[3] || NT[2]), rT.source.end.offset++)
                }
                this.end(TT);
                break
              }
              GT.push(TT)
            } else GT.push(TT);
            if (this.tokenizer.endOfFile()) {
              xT = !0;
              break
            }
          }
          rT.raws.between = this.spacesAndCommentsFromEnd(GT), GT.length ? (rT.raws.afterName = this.spacesAndCommentsFromStart(GT), this.raw(rT, "params", GT), xT && (TT = GT[GT.length - 1], rT.source.end = this.XM(TT[3] || TT[2]), rT.source.end.offset++, this.spaces = rT.raws.between, rT.raws.between = "")) : (rT.raws.afterName = "", rT.params = ""), YT && (rT.nodes = [], this.current = rT)
        }
        checkMissedSemicolon(TT) {
          let wT = this.colon(TT);
          if (!1 === wT) return;
          let NT, dT = 0;
          for (let yT = wT - 1; yT >= 0 && (NT = TT[yT], "space" === NT[0] || (dT += 1, 2 !== dT)); yT--);
          throw this.input.error("Missed semicolon", "word" === NT[0] ? NT[3] + 1 : NT[2])
        }
        colon(TT) {
          let wT, NT, dT, yT = 0;
          for (let [rT, xT] of TT.entries()) {
            if (wT = xT, NT = wT[0], "(" === NT && (yT += 1), ")" === NT && (yT -= 1), 0 === yT && ":" === NT) {
              if (dT) {
                if ("word" === dT[0] && "progid" === dT[1]) continue;
                return rT
              }
              this.doubleColon(wT)
            }
            dT = wT
          }
          return !1
        }
        comment(TT) {
          let wT = new NT;
          this.init(wT, TT[2]), wT.source.end = this.XM(TT[3] || TT[2]), wT.source.end.offset++;
          let dT = TT[1].slice(2, -2);
          if (/^\s*$/.test(dT)) wT.text = "", wT.raws.left = dT, wT.raws.right = "";
          else {
            let TT = dT.match(/^(\s*)([^]*\S)(\s*)$/);
            wT.text = TT[2], wT.raws.left = TT[1], wT.raws.right = TT[3]
          }
        }
        createTokenizer() {
          this.tokenizer = wT(this.input)
        }
        decl(wT, NT) {
          let dT = new TT;
          this.init(dT, wT[0][2]);
          let yT, rT = wT[wT.length - 1];
          for (";" === rT[0] && (this.semicolon = !0, wT.pop()), dT.source.end = this.XM(rT[3] || rT[2] || function(TT) {
              for (let wT = TT.length - 1; wT >= 0; wT--) {
                let NT = TT[wT],
                  dT = NT[3] || NT[2];
                if (dT) return dT
              }
            }(wT)), dT.source.end.offset++;
            "word" !== wT[0][0];) 1 === wT.length && this.unknownWord(wT), dT.raws.before += wT.shift()[1];
          for (dT.source.start = this.XM(wT[0][2]), dT.prop = ""; wT.length;) {
            let TT = wT[0][0];
            if (":" === TT || "space" === TT || "comment" === TT) break;
            dT.prop += wT.shift()[1]
          }
          for (dT.raws.between = ""; wT.length;) {
            if (yT = wT.shift(), ":" === yT[0]) {
              dT.raws.between += yT[1];
              break
            }
            "word" === yT[0] && /\w/.test(yT[1]) && this.unknownWord([yT]), dT.raws.between += yT[1]
          }
          "_" !== dT.prop[0] && "*" !== dT.prop[0] || (dT.raws.before += dT.prop[0], dT.prop = dT.prop.slice(1));
          let xT, YT = [];
          for (; wT.length && (xT = wT[0][0], "space" === xT || "comment" === xT);) YT.push(wT.shift());
          this.precheckMissedSemicolon(wT);
          for (let TT = wT.length - 1; TT >= 0; TT--) {
            if (yT = wT[TT], "!important" === yT[1].toLowerCase()) {
              dT.important = !0;
              let NT = this.stringFrom(wT, TT);
              NT = this.spacesFromEnd(wT) + NT, " !important" !== NT && (dT.raws.important = NT);
              break
            }
            if ("important" === yT[1].toLowerCase()) {
              let NT = wT.slice(0),
                yT = "";
              for (let wT = TT; wT > 0; wT--) {
                let TT = NT[wT][0];
                if (0 === yT.trim().indexOf("!") && "space" !== TT) break;
                yT = NT.pop()[1] + yT
              }
              0 === yT.trim().indexOf("!") && (dT.important = !0, dT.raws.important = yT, wT = NT)
            }
            if ("space" !== yT[0] && "comment" !== yT[0]) break
          }
          wT.some((TT => "space" !== TT[0] && "comment" !== TT[0])) && (dT.raws.between += YT.map((TT => TT[1])).join(""), YT = []), this.raw(dT, "value", YT.concat(wT), NT), dT.value.includes(":") && !NT && this.checkMissedSemicolon(wT)
        }
        doubleColon(TT) {
          throw this.input.error("Double colon", {
            offset: TT[2]
          }, {
            offset: TT[2] + TT[1].length
          })
        }
        emptyRule(TT) {
          let wT = new rT;
          this.init(wT, TT[2]), wT.selector = "", wT.raws.between = "", this.current = wT
        }
        end(TT) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.XM(TT[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(TT)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.XM(this.tokenizer.position())
        }
        freeSemicolon(TT) {
          if (this.spaces += TT[1], this.current.nodes) {
            let TT = this.current.nodes[this.current.nodes.length - 1];
            TT && "rule" === TT.type && !TT.raws.ownSemicolon && (TT.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        XM(TT) {
          let wT = this.input.fromOffset(TT);
          return {
            column: wT.col,
            line: wT.line,
            offset: TT
          }
        }
        init(TT, wT) {
          this.current.push(TT), TT.source = {
            input: this.input,
            start: this.XM(wT)
          }, TT.raws.before = this.spaces, this.spaces = "", "comment" !== TT.type && (this.semicolon = !1)
        }
        other(TT) {
          let wT = !1,
            NT = null,
            dT = !1,
            yT = null,
            rT = [],
            xT = TT[1].startsWith("--"),
            YT = [],
            GT = TT;
          for (; GT;) {
            if (NT = GT[0], YT.push(GT), "(" === NT || "[" === NT) yT || (yT = GT), rT.push("(" === NT ? ")" : "]");
            else if (xT && dT && "{" === NT) yT || (yT = GT), rT.push("}");
            else if (0 === rT.length) {
              if (";" === NT) {
                if (dT) return void this.decl(YT, xT);
                break
              }
              if ("{" === NT) return void this.rule(YT);
              if ("}" === NT) {
                this.tokenizer.back(YT.pop()), wT = !0;
                break
              }
              ":" === NT && (dT = !0)
            } else NT === rT[rT.length - 1] && (rT.pop(), 0 === rT.length && (yT = null));
            GT = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (wT = !0), rT.length > 0 && this.unclosedBracket(yT), wT && dT) {
            if (!xT)
              for (; YT.length && (GT = YT[YT.length - 1][0], "space" === GT || "comment" === GT);) this.tokenizer.back(YT.pop());
            this.decl(YT, xT)
          } else this.unknownWord(YT)
        }
        parse() {
          let TT;
          for (; !this.tokenizer.endOfFile();) switch (TT = this.tokenizer.nextToken(), TT[0]) {
            case "space":
              this.spaces += TT[1];
              break;
            case ";":
              this.freeSemicolon(TT);
              break;
            case "}":
              this.end(TT);
              break;
            case "comment":
              this.comment(TT);
              break;
            case "at-word":
              this.atrule(TT);
              break;
            case "{":
              this.emptyRule(TT);
              break;
            default:
              this.other(TT)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(TT, wT, NT, dT) {
          let yT, rT, YT, GT, oT = NT.length,
            VT = "",
            hT = !0;
          for (let mT = 0; mT < oT; mT += 1) yT = NT[mT], rT = yT[0], "space" !== rT || mT !== oT - 1 || dT ? "comment" === rT ? (GT = NT[mT - 1] ? NT[mT - 1][0] : "empty", YT = NT[mT + 1] ? NT[mT + 1][0] : "empty", xT[GT] || xT[YT] || "," === VT.slice(-1) ? hT = !1 : VT += yT[1]) : VT += yT[1] : hT = !1;
          if (!hT) {
            let dT = NT.reduce(((TT, wT) => TT + wT[1]), "");
            TT.raws[wT] = {
              raw: dT,
              value: VT
            }
          }
          TT[wT] = VT
        }
        rule(TT) {
          TT.pop();
          let wT = new rT;
          this.init(wT, TT[0][2]), wT.raws.between = this.spacesAndCommentsFromEnd(TT), this.raw(wT, "selector", TT), this.current = wT
        }
        spacesAndCommentsFromEnd(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT || "comment" === wT);) NT = TT.pop()[1] + NT;
          return NT
        }
        spacesAndCommentsFromStart(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[0][0], "space" === wT || "comment" === wT);) NT += TT.shift()[1];
          return NT
        }
        spacesFromEnd(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT);) NT = TT.pop()[1] + NT;
          return NT
        }
        stringFrom(TT, wT) {
          let NT = "";
          for (let dT = wT; dT < TT.length; dT++) NT += TT[dT][1];
          return TT.splice(wT, TT.length - wT), NT
        }
        unclosedBlock() {
          let TT = this.current.source.start;
          throw this.input.error("Unclosed block", TT.line, TT.column)
        }
        unclosedBracket(TT) {
          throw this.input.error("Unclosed bracket", {
            offset: TT[2]
          }, {
            offset: TT[2] + 1
          })
        }
        unexpectedClose(TT) {
          throw this.input.error("Unexpected }", {
            offset: TT[2]
          }, {
            offset: TT[2] + 1
          })
        }
        unknownWord(TT) {
          throw this.input.error("Unknown word", {
            offset: TT[0][2]
          }, {
            offset: TT[0][2] + TT[0][1].length
          })
        }
        unnamedAtrule(TT, wT) {
          throw this.input.error("At-rule without name", {
            offset: wT[2]
          }, {
            offset: wT[2] + wT[1].length
          })
        }
      }
    }

    function JN() {
      if (mN) return hN;
      mN = 1;
      let TT = KN(),
        wT = vN(),
        NT = EN();

      function dT(TT, dT) {
        let yT = new NT(TT, dT),
          rT = new wT(yT);
        try {
          rT.parse()
        } catch (xT) {
          throw xT
        }
        return rT.root
      }
      return hN = dT, dT.default = dT, TT.registerParse(dT), hN
    }

    function ON() {
      if (BN) return WN;
      BN = 1;
      let {
        isClean: TT,
        my: wT
      } = XN(), NT = iN(), dT = lN(), yT = KN(), rT = jN(), xT = (PN(), zN()), YT = JN(), GT = aN();
      const oT = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        VT = {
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
        hT = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function mT(TT) {
        return "object" === typeof TT && "function" === typeof TT.then
      }

      function WT(TT) {
        let wT = !1,
          NT = oT[TT.type];
        return "decl" === TT.type ? wT = TT.prop.toLowerCase() : "atrule" === TT.type && (wT = TT.name.toLowerCase()), wT && TT.append ? [NT, NT + "-" + wT, 0, NT + "Exit", NT + "Exit-" + wT] : wT ? [NT, NT + "-" + wT, NT + "Exit", NT + "Exit-" + wT] : TT.append ? [NT, 0, NT + "Exit"] : [NT, NT + "Exit"]
      }

      function BT(TT) {
        let wT;
        return wT = "document" === TT.type ? ["Document", 0, "DocumentExit"] : "root" === TT.type ? ["Root", 0, "RootExit"] : WT(TT), {
          eventIndex: 0,
          events: wT,
          iterator: 0,
          node: TT,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FT(wT) {
        return wT[TT] = !1, wT.nodes && wT.nodes.forEach((TT => FT(TT))), wT
      }
      let RT = {};
      class ST {
        constructor(TT, NT, dT) {
          let rT;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof NT || null === NT || "root" !== NT.type && "document" !== NT.type)
            if (NT instanceof ST || NT instanceof xT) rT = FT(NT.root), NT.map && ("undefined" === typeof dT.map && (dT.map = {}), dT.map.inline || (dT.map.inline = !1), dT.map.prev = NT.map);
            else {
              let TT = YT;
              dT.syntax && (TT = dT.syntax.parse), dT.parser && (TT = dT.parser), TT.parse && (TT = TT.parse);
              try {
                rT = TT(NT, dT)
              } catch (GT) {
                this.processed = !0, this.error = GT
              }
              rT && !rT[wT] && yT.rebuild(rT)
            }
          else rT = FT(NT);
          this.result = new xT(TT, rT, dT), this.helpers = {
            ...RT,
            postcss: RT,
            result: this.result
          }, this.plugins = this.processor.plugins.map((TT => "object" === typeof TT && TT.prepare ? {
            ...TT,
            ...TT.prepare(this.result)
          } : TT))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (TT) {
          return this.async().catch(TT)
        } finally(TT) {
          return this.async().then(TT, TT)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(TT, wT) {
          let NT = this.result.lastPlugin;
          try {
            wT && wT.addToError(TT), this.error = TT, "CssSyntaxError" !== TT.name || TT.plugin ? NT.postcssVersion : (TT.plugin = NT.postcssPlugin, TT.setMessage())
          } catch (dT) {
            console && console.error && console.error(dT)
          }
          return TT
        }
        prepareVisitors() {
          this.listeners = {};
          let TT = (TT, wT, NT) => {
            this.listeners[wT] || (this.listeners[wT] = []), this.listeners[wT].push([TT, NT])
          };
          for (let wT of this.plugins)
            if ("object" === typeof wT)
              for (let NT in wT) {
                if (!VT[NT] && /^[A-Z]/.test(NT)) throw new Error(`Unknown event ${NT} in ${wT.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hT[NT])
                  if ("object" === typeof wT[NT])
                    for (let dT in wT[NT]) TT(wT, "*" === dT ? NT : NT + "-" + dT.toLowerCase(), wT[NT][dT]);
                  else "function" === typeof wT[NT] && TT(wT, NT, wT[NT])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let TT = 0; TT < this.plugins.length; TT++) {
            let NT = this.plugins[TT],
              dT = this.runOnRoot(NT);
            if (mT(dT)) try {
              await dT
            } catch (wT) {
              throw this.handleError(wT)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wT = this.result.root;
            for (; !wT[TT];) {
              wT[TT] = !0;
              let dT = [BT(wT)];
              for (; dT.length > 0;) {
                let TT = this.visitTick(dT);
                if (mT(TT)) try {
                  await TT
                } catch (NT) {
                  let TT = dT[dT.length - 1].node;
                  throw this.handleError(NT, TT)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [TT, dT] of this.listeners.OnceExit) {
                this.result.lastPlugin = TT;
                try {
                  if ("document" === wT.type) {
                    let TT = wT.nodes.map((TT => dT(TT, this.helpers)));
                    await Promise.all(TT)
                  } else await dT(wT, this.helpers)
                } catch (NT) {
                  throw this.handleError(NT)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(TT) {
          this.result.lastPlugin = TT;
          try {
            if ("object" === typeof TT && TT.Once) {
              if ("document" === this.result.root.type) {
                let wT = this.result.root.nodes.map((wT => TT.Once(wT, this.helpers)));
                return mT(wT[0]) ? Promise.all(wT) : wT
              }
              return TT.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof TT) return TT(this.result.root, this.result)
          } catch (wT) {
            throw this.handleError(wT)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let TT = this.result.opts,
            wT = dT;
          TT.syntax && (wT = TT.syntax.stringify), TT.stringifier && (wT = TT.stringifier), wT.stringify && (wT = wT.stringify);
          let yT = new NT(wT, this.result.root, this.result.opts).generate();
          return this.result.css = yT[0], this.result.map = yT[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let TT of this.plugins) {
            if (mT(this.runOnRoot(TT))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wT = this.result.root;
            for (; !wT[TT];) wT[TT] = !0, this.walkSync(wT);
            if (this.listeners.OnceExit)
              if ("document" === wT.type)
                for (let TT of wT.nodes) this.visitSync(this.listeners.OnceExit, TT);
              else this.visitSync(this.listeners.OnceExit, wT)
          }
          return this.result
        }
        then(TT, wT) {
          return this.async().then(TT, wT)
        }
        toString() {
          return this.css
        }
        visitSync(TT, wT) {
          for (let [dT, yT] of TT) {
            let TT;
            this.result.lastPlugin = dT;
            try {
              TT = yT(wT, this.helpers)
            } catch (NT) {
              throw this.handleError(NT, wT.proxyOf)
            }
            if ("root" !== wT.type && "document" !== wT.type && !wT.parent) return !0;
            if (mT(TT)) throw this.getAsyncError()
          }
        }
        visitTick(wT) {
          let NT = wT[wT.length - 1],
            {
              node: dT,
              visitors: yT
            } = NT;
          if ("root" !== dT.type && "document" !== dT.type && !dT.parent) return void wT.pop();
          if (yT.length > 0 && NT.visitorIndex < yT.length) {
            let [TT, wT] = yT[NT.visitorIndex];
            NT.visitorIndex += 1, NT.visitorIndex === yT.length && (NT.visitors = [], NT.visitorIndex = 0), this.result.lastPlugin = TT;
            try {
              return wT(dT.toProxy(), this.helpers)
            } catch (xT) {
              throw this.handleError(xT, dT)
            }
          }
          if (0 !== NT.iterator) {
            let yT, rT = NT.iterator;
            for (; yT = dT.nodes[dT.indexes[rT]];)
              if (dT.indexes[rT] += 1, !yT[TT]) return yT[TT] = !0, void wT.push(BT(yT));
            NT.iterator = 0, delete dT.indexes[rT]
          }
          let rT = NT.events;
          for (; NT.eventIndex < rT.length;) {
            let wT = rT[NT.eventIndex];
            if (NT.eventIndex += 1, 0 === wT) return void(dT.nodes && dT.nodes.length && (dT[TT] = !0, NT.iterator = dT.getIterator()));
            if (this.listeners[wT]) return void(NT.visitors = this.listeners[wT])
          }
          wT.pop()
        }
        walkSync(wT) {
          wT[TT] = !0;
          let NT = WT(wT);
          for (let dT of NT)
            if (0 === dT) wT.nodes && wT.each((wT => {
              wT[TT] || this.walkSync(wT)
            }));
            else {
              let TT = this.listeners[dT];
              if (TT && this.visitSync(TT, wT.toProxy())) return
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
      return ST.registerPostcss = TT => {
        RT = TT
      }, WN = ST, ST.default = ST, GT.registerLazyResult(ST), rT.registerLazyResult(ST), WN
    }

    function CN() {
      if (AN) return SN;
      AN = 1;
      let TT = function() {
          if (RN) return FN;
          RN = 1;
          let TT = iN(),
            wT = lN(),
            NT = (PN(), JN());
          const dT = zN();
          class yT {
            constructor(NT, yT, rT) {
              let xT;
              yT = yT.toString(), this.stringified = !1, this._processor = NT, this._css = yT, this._opts = rT, this._map = void 0;
              let YT = wT;
              this.result = new dT(this._processor, xT, this._opts), this.result.css = yT;
              let GT = this;
              Object.defineProperty(this.result, "root", {
                get: () => GT.root
              });
              let oT = new TT(YT, xT, this._opts, yT);
              if (oT.isMap()) {
                let [TT, wT] = oT.generate();
                TT && (this.result.css = TT), wT && (this.result.map = wT)
              } else oT.clearAnnotation(), this.result.css = oT.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (TT) {
              return this.async().catch(TT)
            } finally(TT) {
              return this.async().then(TT, TT)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(TT, wT) {
              return this.async().then(TT, wT)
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
              let TT, wT = NT;
              try {
                TT = wT(this._css, this._opts)
              } catch (dT) {
                this.error = dT
              }
              if (this.error) throw this.error;
              return this._root = TT, TT
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return FN = yT, yT.default = yT, FN
        }(),
        wT = ON(),
        NT = jN(),
        dT = aN();
      class yT {
        constructor() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(TT)
        }
        normalize(TT) {
          let wT = [];
          for (let NT of TT)
            if (!0 === NT.postcss ? NT = NT() : NT.postcss && (NT = NT.postcss), "object" === typeof NT && Array.isArray(NT.plugins)) wT = wT.concat(NT.plugins);
            else if ("object" === typeof NT && NT.postcssPlugin) wT.push(NT);
          else if ("function" === typeof NT) wT.push(NT);
          else {
            if ("object" !== typeof NT || !NT.parse && !NT.stringify) throw new Error(NT + " is not a PostCSS plugin")
          }
          return wT
        }
        process(NT) {
          let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dT.parser || dT.stringifier || dT.syntax ? new wT(this, NT, dT) : new TT(this, NT, dT)
        }
        use(TT) {
          return this.plugins = this.plugins.concat(this.normalize([TT])), this
        }
      }
      return SN = yT, yT.default = yT, dT.registerProcessor(yT), NT.registerProcessor(yT), SN
    }
    const ZN = mw(function() {
      if (fN) return uN;
      fN = 1;
      let TT = Mw(),
        wT = gN(),
        NT = ON(),
        dT = KN(),
        yT = CN(),
        rT = lN(),
        xT = function() {
          if (MN) return DN;
          MN = 1;
          let TT = gN(),
            wT = LN(),
            NT = cN(),
            dT = sN(),
            yT = EN(),
            rT = aN(),
            xT = nN();

          function YT(GT, oT) {
            if (Array.isArray(GT)) return GT.map((TT => YT(TT)));
            let {
              inputs: VT,
              ...hT
            } = GT;
            if (VT) {
              oT = [];
              for (let TT of VT) {
                let NT = {
                  ...TT,
                  __proto__: yT.prototype
                };
                NT.map && (NT.map = {
                  ...NT.map,
                  __proto__: wT.prototype
                }), oT.push(NT)
              }
            }
            if (hT.nodes && (hT.nodes = GT.nodes.map((TT => YT(TT, oT)))), hT.source) {
              let {
                inputId: TT,
                ...wT
              } = hT.source;
              hT.source = wT, null != TT && (hT.source.input = oT[TT])
            }
            if ("root" === hT.type) return new rT(hT);
            if ("decl" === hT.type) return new TT(hT);
            if ("rule" === hT.type) return new xT(hT);
            if ("comment" === hT.type) return new NT(hT);
            if ("atrule" === hT.type) return new dT(hT);
            throw new Error("Unknown node type: " + GT.type)
          }
          return DN = YT, YT.default = YT, DN
        }(),
        YT = jN(),
        GT = qN(),
        oT = cN(),
        VT = sN(),
        hT = zN(),
        mT = EN(),
        WT = JN(),
        BT = pN(),
        FT = nN(),
        RT = aN(),
        ST = bN();

      function AT() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return 1 === wT.length && Array.isArray(wT[0]) && (wT = wT[0]), new yT(wT)
      }
      return AT.plugin = function(TT, wT) {
        let NT, dT = !1;

        function rT() {
          console && console.warn && !dT && (dT = !0, console.warn(TT + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(TT + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let NT = wT(...arguments);
          return NT.postcssPlugin = TT, NT.postcssVersion = (new yT).version, NT
        }
        return Object.defineProperty(rT, "postcss", {
          get: () => (NT || (NT = rT()), NT)
        }), rT.process = function(TT, wT, NT) {
          return AT([rT(NT)]).process(TT, wT)
        }, rT
      }, AT.stringify = rT, AT.parse = WT, AT.fromJSON = xT, AT.list = BT, AT.comment = TT => new oT(TT), AT.atRule = TT => new VT(TT), AT.decl = TT => new wT(TT), AT.rule = TT => new FT(TT), AT.root = TT => new RT(TT), AT.document = TT => new YT(TT), AT.CssSyntaxError = TT, AT.Declaration = wT, AT.eyT = dT, AT.Processor = yT, AT.Document = YT, AT.Comment = oT, AT.Warning = GT, AT.AtRule = VT, AT.Result = hT, AT.Input = mT, AT.Rule = FT, AT.Root = RT, AT.Node = ST, NT.registerPostcss(AT), uN = AT, AT.default = AT, uN
    }());
    ZN.stringify, ZN.fromJSON, ZN.plugin, ZN.parse, ZN.list, ZN.document, ZN.comment, ZN.atRule, ZN.rule, ZN.decl, ZN.root, ZN.CssSyntaxError, ZN.Declaration, ZN.eyT, ZN.Processor, ZN.Document, ZN.Comment, ZN.Warning, ZN.AtRule, ZN.Result, ZN.Input, ZN.Rule, ZN.Root, ZN.Node;
    const IN = {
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

    function tN(TT, wT) {
      const NT = null == wT ? void 0 : wT.stylesWithHoverClass.get(TT);
      if (NT) return NT;
      let dT = TT;
      try {
        dT = ZN([Vw, hw]).process(TT).css
      } catch (yT) {
        console.warn("Failed to adapt css for replay", yT)
      }
      return null == wT || wT.stylesWithHoverClass.set(TT, dT), dT
    }

    function QN() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const HN = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Td = new WeakSet;

    function wd(TT) {
      if (TT.UNSAFE_allowUnprotectedRebuild) return;
      const wT = TT.doc.defaultView;
      if (wT && (!Td.has(TT.doc) || ! function(TT) {
          if (!TT || "IFRAME" !== TT.tagName) return !1;
          if (!("sandbox" in TT)) return !1;
          const wT = Array.from(TT.sandbox);
          return 1 === wT.length && "allow-same-origin" === wT[0]
        }(wT.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Nd(TT, wT, NT, dT) {
      const {
        doc: yT,
        hackCss: rT,
        cache: xT
      } = dT;
      TT.childNodes.length ? function(TT, wT, NT, dT) {
        const yT = [];
        for (const VT of TT.childNodes) VT.type === GT.Text && yT.push(VT);
        const rT = wT.split("/* rr_split */");
        for (; rT.length > 1 && rT.length > yT.length;) rT.splice(-2, 2, rT.slice(-2).join(""));
        let xT = "";
        NT && (xT = tN(rT.join(""), dT));
        let YT = 0,
          oT = -1;
        for (let GT = 0; GT < yT.length && GT !== rT.length; GT++) {
          const TT = yT[GT];
          let wT = rT[GT];
          const dT = GT < rT.length - 1 ? rT[GT + 1] : null;
          if (NT && dT) {
            let TT = YT,
              NT = dT.length;
            NT = Math.min(NT, 30);
            let yT = !1;
            for (; NT > 2; NT--) {
              const wT = dT.substring(0, NT),
                rT = xT.substring(YT).indexOf(wT);
              if (yT = -1 !== rT, yT) {
                TT += rT;
                break
              }
            }
            yT || (TT += wT.length), wT = xT.substring(YT, TT), YT = TT
          } else NT && (wT = xT.substring(YT)); - 1 !== oT && (wT = wT.substring(oT)), dT && (-1 !== oT || wT.endsWith("0p") && dT.startsWith("x")) && (oT = dT.indexOf("}"), -1 !== oT && (oT += 1, wT += dT.substring(0, oT))), TT.textContent = wT
        }
      }(TT, NT, rT, xT) : (rT && (NT = tN(NT, xT)), wT.appendChild(yT.createTextNode(NT)))
    }

    function dd(TT, wT) {
      var NT;
      const {
        doc: dT,
        hackCss: yT,
        cache: rT
      } = wT;
      switch (TT.type) {
        case GT.Document:
          return dT.implementation.createDocument(null, "", null);
        case GT.DocumentType:
          return dT.implementation.createDocumentType(TT.name || "html", TT.publicId, TT.systemId);
        case GT.Element: {
          const yT = function(TT) {
            let wT = IN[TT.tagName] ? IN[TT.tagName] : TT.tagName;
            return "link" === wT && TT.attributes._cssText && (wT = "style"), wT
          }(TT);
          let rT;
          TT.isSVG ? rT = dT.createElementNS("http://www.w3.org/2000/svg", yT) : (TT.isCustom && (null == (NT = dT.defaultView) ? void 0 : NT.customElements) && !dT.defaultView.customElements.get(TT.tagName) && dT.defaultView.customElements.define(TT.tagName, class extends dT.defaultView.HTMLElement {}), rT = dT.createElement(yT));
          const YT = {};
          for (const NT in TT.attributes) {
            if (!Object.prototype.hasOwnProperty.call(TT.attributes, NT)) continue;
            let GT = TT.attributes[NT];
            if (("option" !== yT || "selected" !== NT || !1 !== GT) && null !== GT)
              if (!0 === GT && (GT = ""), NT.startsWith("rr_")) YT[NT] = GT;
              else {
                if ("string" !== typeof GT);
                else {
                  if ("style" === yT && "_cssText" === NT) {
                    Nd(TT, rT, GT, wT);
                    continue
                  }
                  if ("textarea" === yT && "value" === NT) {
                    rT.appendChild(dT.createTextNode(GT)), TT.childNodes = [];
                    continue
                  }
                }
                try {
                  if (TT.isSVG && "xlink:href" === NT) rT.setAttributeNS("http://www.w3.org/1999/xlink", NT, GT.toString());
                  else if ("onload" === NT || "onclick" === NT || "onmouse" === NT.substring(0, 7)) rT.setAttribute("_" + NT, GT.toString());
                  else {
                    if ("meta" === yT && "Content-Security-Policy" === TT.attributes["http-equiv"] && "content" === NT) {
                      rT.setAttribute("csp-content", GT.toString());
                      continue
                    }
                    "link" === yT && ("preload" === TT.attributes.rel && "script" === TT.attributes.as || "modulepreload" === TT.attributes.rel) || "link" === yT && "prefetch" === TT.attributes.rel && "string" === typeof TT.attributes.href && "js" === ET(TT.attributes.href) || ("img" === yT && TT.attributes.srcset && TT.attributes.rr_dataURL ? rT.setAttribute("rrweb-original-srcset", TT.attributes.srcset) : rT.setAttribute(NT, GT.toString()))
                  }
                } catch (xT) {}
              }
          }
          for (const wT in YT) {
            const NT = YT[wT];
            if ("canvas" === yT && "rr_dataURL" === wT) {
              const TT = dT.createElement("img");
              TT.onload = () => {
                const wT = rT.getContext("2d");
                wT && wT.drawImage(TT, 0, 0, TT.width, TT.height)
              }, TT.src = NT.toString(), rT.RRNodeType && (rT.rr_dataURL = NT.toString())
            } else if ("img" === yT && "rr_dataURL" === wT) {
              const wT = rT;
              wT.currentSrc.startsWith("data:") || (wT.setAttribute("rrweb-original-src", TT.attributes.src), wT.src = NT.toString())
            }
            if ("rr_width" === wT) rT.style.setProperty("width", NT.toString());
            else if ("rr_height" === wT) rT.style.setProperty("height", NT.toString());
            else if ("rr_mediaCurrentTime" === wT && "number" === typeof NT) rT.currentTime = NT;
            else if ("rr_mediaState" === wT) switch (NT) {
              case "played":
                rT.play().catch((TT => console.warn("media playback error", TT)));
                break;
              case "paused":
                rT.pause()
            } else "rr_mediaPlaybackRate" === wT && "number" === typeof NT ? rT.playbackRate = NT : "rr_mediaMuted" === wT && "boolean" === typeof NT ? rT.muted = NT : "rr_mediaLoop" === wT && "boolean" === typeof NT ? rT.loop = NT : "rr_mediaVolume" === wT && "number" === typeof NT ? rT.volume = NT : "rr_open_mode" === wT && rT.setAttribute("rr_open_mode", NT)
          }
          if (TT.isShadowHost)
            if (rT.shadowRoot)
              for (; rT.shadowRoot.firstChild;) rT.shadowRoot.removeChild(rT.shadowRoot.firstChild);
            else rT.attachShadow({
              mode: "open"
            });
          return "input" !== yT && "textarea" !== yT || rT.setAttribute("autocomplete", "off"), rT
        }
        case GT.Text:
          return TT.isStyle && yT ? dT.createTextNode(tN(TT.textContent, rT)) : dT.createTextNode(TT.textContent);
        case GT.CDATA:
          return dT.createCDATASection(TT.textContent);
        case GT.Comment:
          return dT.createComment(TT.textContent);
        default:
          return null
      }
    }

    function yd(TT, wT) {
      const {
        doc: NT,
        mirror: dT,
        skipChild: yT = !1,
        hackCss: rT = !0,
        afterAppend: xT,
        cache: YT
      } = wT;
      if (dT.has(TT.id)) {
        const wT = dT.YH(TT.id),
          NT = dT.getMeta(wT);
        if (VT = TT, (oT = NT) && VT && oT.type === VT.type && (oT.type === GT.Document ? oT.compatMode === VT.compatMode : oT.type === GT.DocumentType ? oT.name === VT.name && oT.publicId === VT.publicId && oT.systemId === VT.systemId : oT.type === GT.Comment || oT.type === GT.Text || oT.type === GT.CDATA ? oT.textContent === VT.textContent : oT.type === GT.Element && oT.tagName === VT.tagName && JSON.stringify(oT.attributes) === JSON.stringify(VT.attributes) && oT.isSVG === VT.isSVG && oT.needBlock === VT.needBlock)) return dT.YH(TT.id)
      }
      var oT, VT;
      let hT = dd(TT, {
        doc: NT,
        hackCss: rT,
        cache: YT
      });
      if (!hT) return null;
      if (TT.rootId && dT.YH(TT.rootId) !== NT && dT.replace(TT.rootId, NT), TT.type === GT.Document && (NT.close(), NT.open(), "BackCompat" === TT.compatMode && TT.childNodes && TT.childNodes[0].type !== GT.DocumentType && (TT.childNodes[0].type === GT.Element && "xmlns" in TT.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === TT.childNodes[0].attributes.xmlns ? NT.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : NT.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), hT = NT), dT.add(hT, TT), (TT.type === GT.Document || TT.type === GT.Element) && !yT)
        for (const mT of TT.childNodes) {
          const wT = yd(mT, {
            doc: NT,
            mirror: dT,
            skipChild: !1,
            hackCss: rT,
            afterAppend: xT,
            cache: YT
          });
          if (wT) {
            if (mT.isShadow && MT(hT) && hT.shadowRoot) hT.shadowRoot.appendChild(wT);
            else if (TT.type === GT.Document && mT.type == GT.Element) {
              const TT = wT;
              let NT = null;
              TT.childNodes.forEach((TT => {
                "BODY" === TT.nodeName && (NT = TT)
              })), NT ? (TT.removeChild(NT), hT.appendChild(wT), TT.appendChild(NT)) : hT.appendChild(wT)
            } else hT.appendChild(wT);
            xT && xT(wT, mT.id)
          } else console.warn("Failed to rebuild", mT)
        }
      return hT
    }

    function rd(TT, wT) {
      wd(wT);
      const {
        doc: NT,
        onVisit: dT,
        hackCss: yT = !0,
        afterAppend: rT,
        cache: xT,
        mirror: YT = new UT
      } = wT, oT = yd(TT, {
        doc: NT,
        mirror: YT,
        skipChild: !1,
        hackCss: yT,
        afterAppend: rT,
        cache: xT
      });
      return function(TT, wT) {
        for (const dT of TT.getIds()) TT.has(dT) && (NT = TT.YH(dT), wT(NT));
        var NT
      }(YT, (TT => {
        dT && dT(TT),
          function(TT, wT) {
            const NT = wT.getMeta(TT);
            if ((null == NT ? void 0 : NT.type) !== GT.Element) return;
            const dT = TT;
            for (const yT in NT.attributes) {
              if (!Object.prototype.hasOwnProperty.call(NT.attributes, yT) || !yT.startsWith("rr_")) continue;
              const TT = NT.attributes[yT];
              "rr_scrollLeft" === yT && (dT.scrollLeft = TT), "rr_scrollTop" === yT && (dT.scrollTop = TT)
            }
          }(TT, YT)
      })), oT
    }
    var xd = Object.defineProperty,
      Yd = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? xd(TT, wT, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: NT
      }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT),
      Gd = Object.defineProperty,
      od = (TT, wT, NT) => ((TT, wT, NT) => wT in TT ? Gd(TT, wT, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: NT
      }) : TT[wT] = NT)(TT, "symbol" !== typeof wT ? wT + "" : wT, NT);
    Date.now().toString();
    let Vd = class {
      constructor() {
        od(this, "idNodeMap", new Map), od(this, "nodeMetaMap", new WeakMap)
      }
      getId(TT) {
        var wT;
        if (!TT) return -1;
        return (null == (wT = this.getMeta(TT)) ? void 0 : wT.id) ?? -1
      }
      YH(TT) {
        return this.idNodeMap.get(TT) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(TT) {
        return this.nodeMetaMap.get(TT) || null
      }
      removeNodeFromMap(TT) {
        const wT = this.getId(TT);
        this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT)))
      }
      has(TT) {
        return this.idNodeMap.has(TT)
      }
      hasNode(TT) {
        return this.nodeMetaMap.has(TT)
      }
      add(TT, wT) {
        const NT = wT.id;
        this.idNodeMap.set(NT, TT), this.nodeMetaMap.set(TT, wT)
      }
      replace(TT, wT) {
        const NT = this.YH(TT);
        if (NT) {
          const TT = this.nodeMetaMap.get(NT);
          TT && this.nodeMetaMap.set(wT, TT)
        }
        this.idNodeMap.set(TT, wT)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function hd(TT) {
      return TT && TT.__esModule && Object.prototype.hasOwnProperty.call(TT, "default") ? TT.default : TT
    }

    function md(TT) {
      if (TT.__esModule) return TT;
      var wT = TT.default;
      if ("function" == typeof wT) {
        var NT = function TT() {
          return this instanceof TT ? Reflect.construct(wT, arguments, this.constructor) : wT.apply(this, arguments)
        };
        NT.prototype = wT.prototype
      } else NT = {};
      return Object.defineProperty(NT, "__esModule", {
        value: !0
      }), Object.keys(TT).forEach((function(wT) {
        var dT = Object.getOwnPropertyDescriptor(TT, wT);
        Object.defineProperty(NT, wT, dT.get ? dT : {
          enumerable: !0,
          get: function() {
            return TT[wT]
          }
        })
      })), NT
    }
    var Wd, Bd = {
      exports: {}
    };

    function Fd() {
      if (Wd) return Bd.exports;
      Wd = 1;
      var TT = String,
        wT = function() {
          return {
            isColorSupported: !1,
            reset: TT,
            bold: TT,
            dim: TT,
            italic: TT,
            underline: TT,
            inverse: TT,
            hidden: TT,
            strikethrough: TT,
            black: TT,
            red: TT,
            green: TT,
            yellow: TT,
            blue: TT,
            magenta: TT,
            cyan: TT,
            white: TT,
            gray: TT,
            bgBlack: TT,
            bgRed: TT,
            bgGreen: TT,
            bgYellow: TT,
            bgBlue: TT,
            bgMagenta: TT,
            bgCyan: TT,
            bgWhite: TT
          }
        };
      return Bd.exports = wT(), Bd.exports.createColors = wT, Bd.exports
    }
    const Rd = md(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Sd, Ad;

    function Dd() {
      if (Ad) return Sd;
      Ad = 1;
      let TT = Fd(),
        wT = Rd;
      class NT extends Error {
        constructor(TT, wT, dT, yT, rT, xT) {
          super(TT), this.name = "CssSyntaxError", this.reason = TT, rT && (this.file = rT), yT && (this.source = yT), xT && (this.plugin = xT), "undefined" !== typeof wT && "undefined" !== typeof dT && ("number" === typeof wT ? (this.line = wT, this.column = dT) : (this.line = wT.line, this.column = wT.column, this.endLine = dT.line, this.endColumn = dT.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, NT)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(NT) {
          if (!this.source) return "";
          let dT = this.source;
          null == NT && (NT = TT.isColorSupported), wT && NT && (dT = wT(dT));
          let yT, rT, xT = dT.split(/\r?\n/),
            YT = Math.max(this.line - 3, 0),
            GT = Math.min(this.line + 2, xT.length),
            oT = String(GT).length;
          if (NT) {
            let {
              bold: wT,
              gray: NT,
              red: dT
            } = TT.createColors(!0);
            yT = TT => wT(dT(TT)), rT = TT => NT(TT)
          } else yT = rT = TT => TT;
          return xT.slice(YT, GT).map(((TT, wT) => {
            let NT = YT + 1 + wT,
              dT = " " + (" " + NT).slice(-oT) + " | ";
            if (NT === this.line) {
              let wT = rT(dT.replace(/\d/g, " ")) + TT.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return yT(">") + rT(dT) + TT + "\n " + wT + yT("^")
            }
            return " " + rT(dT) + TT
          })).join("\n")
        }
        toString() {
          let TT = this.showSourceCode();
          return TT && (TT = "\n\n" + TT + "\n"), this.name + ": " + this.message + TT
        }
      }
      return Sd = NT, NT.default = NT, Sd
    }
    var Md, ud, fd, kd, Xd, Ud, ld, bd, gd, ed, Ld, Ed, cd, Kd, jd, Pd, qd, zd, sd, pd, nd, vd, Jd, Od, Cd, Zd, Id, td, Qd, Hd, Ty, wy, Ny, dy, yy, ry, xy, Yy, Gy, oy, Vy, hy, my, Wy, By, Fy, Ry, Sy, Ay, Dy, My, uy, fy, ky = {};

    function Xy() {
      return Md || (Md = 1, ky.isClean = Symbol("isClean"), ky.my = Symbol("my")), ky
    }

    function Uy() {
      if (fd) return ud;
      fd = 1;
      const TT = {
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
      class wT {
        constructor(TT) {
          this.builder = TT
        }
        atrule(TT, wT) {
          let NT = "@" + TT.name,
            dT = TT.params ? this.rawValue(TT, "params") : "";
          if ("undefined" !== typeof TT.raws.afterName ? NT += TT.raws.afterName : dT && (NT += " "), TT.nodes) this.block(TT, NT + dT);
          else {
            let yT = (TT.raws.between || "") + (wT ? ";" : "");
            this.builder(NT + dT + yT, TT)
          }
        }
        beforeAfter(TT, wT) {
          let NT;
          NT = "decl" === TT.type ? this.raw(TT, null, "beforeDecl") : "comment" === TT.type ? this.raw(TT, null, "beforeComment") : "before" === wT ? this.raw(TT, null, "beforeRule") : this.raw(TT, null, "beforeClose");
          let dT = TT.parent,
            yT = 0;
          for (; dT && "root" !== dT.type;) yT += 1, dT = dT.parent;
          if (NT.includes("\n")) {
            let wT = this.raw(TT, null, "indent");
            if (wT.length)
              for (let TT = 0; TT < yT; TT++) NT += wT
          }
          return NT
        }
        block(TT, wT) {
          let NT, dT = this.raw(TT, "between", "beforeOpen");
          this.builder(wT + dT + "{", TT, "start"), TT.nodes && TT.nodes.length ? (this.body(TT), NT = this.raw(TT, "after")) : NT = this.raw(TT, "after", "emptyBody"), NT && this.builder(NT), this.builder("}", TT, "end")
        }
        body(TT) {
          let wT = TT.nodes.length - 1;
          for (; wT > 0 && "comment" === TT.nodes[wT].type;) wT -= 1;
          let NT = this.raw(TT, "semicolon");
          for (let dT = 0; dT < TT.nodes.length; dT++) {
            let yT = TT.nodes[dT],
              rT = this.raw(yT, "before");
            rT && this.builder(rT), this.stringify(yT, wT !== dT || NT)
          }
        }
        comment(TT) {
          let wT = this.raw(TT, "left", "commentLeft"),
            NT = this.raw(TT, "right", "commentRight");
          this.builder("/*" + wT + TT.text + NT + "*/", TT)
        }
        decl(TT, wT) {
          let NT = this.raw(TT, "between", "colon"),
            dT = TT.prop + NT + this.rawValue(TT, "value");
          TT.important && (dT += TT.raws.important || " !important"), wT && (dT += ";"), this.builder(dT, TT)
        }
        document(TT) {
          this.body(TT)
        }
        raw(wT, NT, dT) {
          let yT;
          if (dT || (dT = NT), NT && (yT = wT.raws[NT], "undefined" !== typeof yT)) return yT;
          let rT = wT.parent;
          if ("before" === dT) {
            if (!rT || "root" === rT.type && rT.first === wT) return "";
            if (rT && "document" === rT.type) return ""
          }
          if (!rT) return TT[dT];
          let xT = wT.root();
          if (xT.rawCache || (xT.rawCache = {}), "undefined" !== typeof xT.rawCache[dT]) return xT.rawCache[dT];
          if ("before" === dT || "after" === dT) return this.beforeAfter(wT, dT);
          {
            let TT = "raw" + ((YT = dT)[0].toUpperCase() + YT.slice(1));
            this[TT] ? yT = this[TT](xT, wT) : xT.walk((TT => {
              if (yT = TT.raws[NT], "undefined" !== typeof yT) return !1
            }))
          }
          var YT;
          return "undefined" === typeof yT && (yT = TT[dT]), xT.rawCache[dT] = yT, yT
        }
        rawBeforeClose(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && TT.nodes.length > 0 && "undefined" !== typeof TT.raws.after) return wT = TT.raws.after, wT.includes("\n") && (wT = wT.replace(/[^\n]+$/, "")), !1
          })), wT && (wT = wT.replace(/\S/g, "")), wT
        }
        rawBeforeComment(TT, wT) {
          let NT;
          return TT.walkComments((TT => {
            if ("undefined" !== typeof TT.raws.before) return NT = TT.raws.before, NT.includes("\n") && (NT = NT.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof NT ? NT = this.raw(wT, null, "beforeDecl") : NT && (NT = NT.replace(/\S/g, "")), NT
        }
        rawBeforeDecl(TT, wT) {
          let NT;
          return TT.walkDecls((TT => {
            if ("undefined" !== typeof TT.raws.before) return NT = TT.raws.before, NT.includes("\n") && (NT = NT.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof NT ? NT = this.raw(wT, null, "beforeRule") : NT && (NT = NT.replace(/\S/g, "")), NT
        }
        rawBeforeOpen(TT) {
          let wT;
          return TT.walk((TT => {
            if ("decl" !== TT.type && (wT = TT.raws.between, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawBeforeRule(TT) {
          let wT;
          return TT.walk((NT => {
            if (NT.nodes && (NT.parent !== TT || TT.first !== NT) && "undefined" !== typeof NT.raws.before) return wT = NT.raws.before, wT.includes("\n") && (wT = wT.replace(/[^\n]+$/, "")), !1
          })), wT && (wT = wT.replace(/\S/g, "")), wT
        }
        rawColon(TT) {
          let wT;
          return TT.walkDecls((TT => {
            if ("undefined" !== typeof TT.raws.between) return wT = TT.raws.between.replace(/[^\s:]/g, ""), !1
          })), wT
        }
        rawEmptyBody(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && 0 === TT.nodes.length && (wT = TT.raws.after, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawIndent(TT) {
          if (TT.raws.indent) return TT.raws.indent;
          let wT;
          return TT.walk((NT => {
            let dT = NT.parent;
            if (dT && dT !== TT && dT.parent && dT.parent === TT && "undefined" !== typeof NT.raws.before) {
              let TT = NT.raws.before.split("\n");
              return wT = TT[TT.length - 1], wT = wT.replace(/\S/g, ""), !1
            }
          })), wT
        }
        rawSemicolon(TT) {
          let wT;
          return TT.walk((TT => {
            if (TT.nodes && TT.nodes.length && "decl" === TT.last.type && (wT = TT.raws.semicolon, "undefined" !== typeof wT)) return !1
          })), wT
        }
        rawValue(TT, wT) {
          let NT = TT[wT],
            dT = TT.raws[wT];
          return dT && dT.value === NT ? dT.raw : NT
        }
        root(TT) {
          this.body(TT), TT.raws.after && this.builder(TT.raws.after)
        }
        rule(TT) {
          this.block(TT, this.rawValue(TT, "selector")), TT.raws.ownSemicolon && this.builder(TT.raws.ownSemicolon, TT, "end")
        }
        stringify(TT, wT) {
          if (!this[TT.type]) throw new Error("Unknown AST node type " + TT.type + ". Maybe you need to change PostCSS stringifier.");
          this[TT.type](TT, wT)
        }
      }
      return ud = wT, wT.default = wT, ud
    }

    function ly() {
      if (Xd) return kd;
      Xd = 1;
      let TT = Uy();

      function wT(wT, NT) {
        new TT(NT).stringify(wT)
      }
      return kd = wT, wT.default = wT, kd
    }

    function by() {
      if (ld) return Ud;
      ld = 1;
      let {
        isClean: TT,
        my: wT
      } = Xy(), NT = Dd(), dT = Uy(), yT = ly();

      function rT(TT, wT) {
        let NT = new TT.constructor;
        for (let dT in TT) {
          if (!Object.prototype.hasOwnProperty.call(TT, dT)) continue;
          if ("proxyCache" === dT) continue;
          let yT = TT[dT],
            xT = typeof yT;
          "parent" === dT && "object" === xT ? wT && (NT[dT] = wT) : "source" === dT ? NT[dT] = yT : Array.isArray(yT) ? NT[dT] = yT.map((TT => rT(TT, NT))) : ("object" === xT && null !== yT && (yT = rT(yT)), NT[dT] = yT)
        }
        return NT
      }
      class xT {
        constructor() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[TT] = !1, this[wT] = !0;
          for (let TT in NT)
            if ("nodes" === TT) {
              this.nodes = [];
              for (let wT of NT[TT]) "function" === typeof wT.clone ? this.append(wT.clone()) : this.append(wT)
            } else this[TT] = NT[TT]
        }
        addToError(TT) {
          if (TT.postcssNode = this, TT.stack && this.source && /\n\s{4}at /.test(TT.stack)) {
            let wT = this.source;
            TT.stack = TT.stack.replace(/\n\s{4}at /, `$&${wT.input.from}:${wT.start.line}:${wT.start.column}$&`)
          }
          return TT
        }
        after(TT) {
          return this.parent.insertAfter(this, TT), this
        }
        assign() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let wT in TT) this[wT] = TT[wT];
          return this
        }
        before(TT) {
          return this.parent.insertBefore(this, TT), this
        }
        cleanRaws(TT) {
          delete this.raws.before, delete this.raws.after, TT || delete this.raws.between
        }
        clone() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = rT(this);
          for (let NT in TT) wT[NT] = TT[NT];
          return wT
        }
        cloneAfter() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = this.clone(TT);
          return this.parent.insertAfter(this, wT), wT
        }
        cloneBefore() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            wT = this.clone(TT);
          return this.parent.insertBefore(this, wT), wT
        }
        error(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: NT,
              start: dT
            } = this.rangeBy(wT);
            return this.source.input.error(TT, {
              column: dT.column,
              line: dT.line
            }, {
              column: NT.column,
              line: NT.line
            }, wT)
          }
          return new NT(TT)
        }
        getProxyProcessor() {
          return {
            get: (TT, wT) => "proxyOf" === wT ? TT : "root" === wT ? () => TT.root().toProxy() : TT[wT],
            set: (TT, wT, NT) => (TT[wT] === NT || (TT[wT] = NT, "prop" !== wT && "value" !== wT && "name" !== wT && "params" !== wT && "important" !== wT && "text" !== wT || TT.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[TT]) {
            this[TT] = !1;
            let wT = this;
            for (; wT = wT.parent;) wT[TT] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let TT = this.parent.index(this);
          return this.parent.nodes[TT + 1]
        }
        positionBy(TT, wT) {
          let NT = this.source.start;
          if (TT.index) NT = this.positionInside(TT.index, wT);
          else if (TT.word) {
            let dT = (wT = this.toString()).indexOf(TT.word); - 1 !== dT && (NT = this.positionInside(dT, wT))
          }
          return NT
        }
        positionInside(TT, wT) {
          let NT = wT || this.toString(),
            dT = this.source.start.column,
            yT = this.source.start.line;
          for (let rT = 0; rT < TT; rT++) "\n" === NT[rT] ? (dT = 1, yT += 1) : dT += 1;
          return {
            column: dT,
            line: yT
          }
        }
        prev() {
          if (!this.parent) return;
          let TT = this.parent.index(this);
          return this.parent.nodes[TT - 1]
        }
        rangeBy(TT) {
          let wT = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            NT = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: wT.column + 1,
              line: wT.line
            };
          if (TT.word) {
            let dT = this.toString(),
              yT = dT.indexOf(TT.word); - 1 !== yT && (wT = this.positionInside(yT, dT), NT = this.positionInside(yT + TT.word.length, dT))
          } else TT.start ? wT = {
            column: TT.start.column,
            line: TT.start.line
          } : TT.index && (wT = this.positionInside(TT.index)), TT.end ? NT = {
            column: TT.end.column,
            line: TT.end.line
          } : "number" === typeof TT.endIndex ? NT = this.positionInside(TT.endIndex) : TT.index && (NT = this.positionInside(TT.index + 1));
          return (NT.line < wT.line || NT.line === wT.line && NT.column <= wT.column) && (NT = {
            column: wT.column + 1,
            line: wT.line
          }), {
            end: NT,
            start: wT
          }
        }
        raw(TT, wT) {
          return (new dT).raw(this, TT, wT)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let dT = this,
              yT = !1;
            for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
            for (let TT of wT) TT === this ? yT = !0 : yT ? (this.parent.insertAfter(dT, TT), dT = TT) : this.parent.insertBefore(dT, TT);
            yT || this.remove()
          }
          return this
        }
        root() {
          let TT = this;
          for (; TT.parent && "document" !== TT.parent.type;) TT = TT.parent;
          return TT
        }
        toJSON(TT, wT) {
          let NT = {},
            dT = null == wT;
          wT = wT || new Map;
          let yT = 0;
          for (let rT in this) {
            if (!Object.prototype.hasOwnProperty.call(this, rT)) continue;
            if ("parent" === rT || "proxyCache" === rT) continue;
            let TT = this[rT];
            if (Array.isArray(TT)) NT[rT] = TT.map((TT => "object" === typeof TT && TT.toJSON ? TT.toJSON(null, wT) : TT));
            else if ("object" === typeof TT && TT.toJSON) NT[rT] = TT.toJSON(null, wT);
            else if ("source" === rT) {
              let dT = wT.get(TT.input);
              null == dT && (dT = yT, wT.set(TT.input, yT), yT++), NT[rT] = {
                end: TT.end,
                inputId: dT,
                start: TT.start
              }
            } else NT[rT] = TT
          }
          return dT && (NT.inputs = [...wT.keys()].map((TT => TT.toJSON()))), NT
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : yT;
          TT.stringify && (TT = TT.stringify);
          let wT = "";
          return TT(this, (TT => {
            wT += TT
          })), wT
        }
        warn(TT, wT, NT) {
          let dT = {
            node: this
          };
          for (let yT in NT) dT[yT] = NT[yT];
          return TT.warn(wT, dT)
        }
        get proxyOf() {
          return this
        }
      }
      return Ud = xT, xT.default = xT, Ud
    }

    function gy() {
      if (gd) return bd;
      gd = 1;
      let TT = by();
      class wT extends TT {
        constructor(TT) {
          TT && "undefined" !== typeof TT.value && "string" !== typeof TT.value && (TT = {
            ...TT,
            value: String(TT.value)
          }), super(TT), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return bd = wT, wT.default = wT, bd
    }

    function ey() {
      if (Ld) return ed;
      Ld = 1;
      return ed = {
        nanoid: function() {
          let TT = "",
            wT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; wT--;) TT += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return TT
        },
        customAlphabet: function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let NT = "",
              dT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wT;
            for (; dT--;) NT += TT[Math.random() * TT.length | 0];
            return NT
          }
        }
      }, ed
    }

    function Ly() {
      if (cd) return Ed;
      cd = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Rd, {
        existsSync: NT,
        readFileSync: dT
      } = Rd, {
        dirname: yT,
        join: rT
      } = Rd;
      class xT {
        constructor(TT, wT) {
          if (!1 === wT.map) return;
          this.loadAnnotation(TT), this.inline = this.startWith(this.annotation, "data:");
          let NT = wT.map ? wT.map.prev : void 0,
            dT = this.loadMap(wT.from, NT);
          !this.mapFile && wT.from && (this.mapFile = wT.from), this.mapFile && (this.root = yT(this.mapFile)), dT && (this.text = dT)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new TT(this.text)), this.consumerCache
        }
        decodeInline(TT) {
          if (/^data:application\/json;charset=utf-?8,/.test(TT) || /^data:application\/json,/.test(TT)) return decodeURIComponent(TT.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(TT) || /^data:application\/json;base64,/.test(TT)) return wT = TT.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(wT, "base64").toString() : window.atob(wT);
          var wT;
          let NT = TT.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + NT)
        }
        getAnnotationURL(TT) {
          return TT.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(TT) {
          return "object" === typeof TT && ("string" === typeof TT.mappings || "string" === typeof TT._mappings || Array.isArray(TT.sections))
        }
        loadAnnotation(TT) {
          let wT = TT.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!wT) return;
          let NT = TT.lastIndexOf(wT.pop()),
            dT = TT.indexOf("*/", NT);
          NT > -1 && dT > -1 && (this.annotation = this.getAnnotationURL(TT.substring(NT, dT)))
        }
        loadFile(TT) {
          if (this.root = yT(TT), NT(TT)) return this.mapFile = TT, dT(TT, "utf-8").toString().trim()
        }
        loadMap(NT, dT) {
          if (!1 === dT) return !1;
          if (dT) {
            if ("string" === typeof dT) return dT;
            if ("function" !== typeof dT) {
              if (dT instanceof TT) return wT.fromSourceMap(dT).toString();
              if (dT instanceof wT) return dT.toString();
              if (this.isMap(dT)) return JSON.stringify(dT);
              throw new Error("Unsupported previous source map format: " + dT.toString())
            } {
              let TT = dT(NT);
              if (TT) {
                let wT = this.loadFile(TT);
                if (!wT) throw new Error("Unable to load previous source map: " + TT.toString());
                return wT
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let TT = this.annotation;
              return NT && (TT = rT(yT(NT), TT)), this.loadFile(TT)
            }
          }
        }
        startWith(TT, wT) {
          return !!TT && TT.substr(0, wT.length) === wT
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Ed = xT, xT.default = xT, Ed
    }

    function Ey() {
      if (jd) return Kd;
      jd = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Rd, {
        fileURLToPath: NT,
        pathToFileURL: dT
      } = Rd, {
        isAbsolute: yT,
        resolve: rT
      } = Rd, {
        nanoid: xT
      } = ey(), YT = Rd, GT = Dd(), oT = Ly(), VT = Symbol("fromOffsetCache"), hT = Boolean(TT && wT), mT = Boolean(rT && yT);
      class WT {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === TT || "undefined" === typeof TT || "object" === typeof TT && !TT.toString) throw new Error(`PostCSS received ${TT} instead of CSS string`);
          if (this.css = TT.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, wT.from && (!mT || /^\w+:\/\//.test(wT.from) || yT(wT.from) ? this.file = wT.from : this.file = rT(wT.from)), mT && hT) {
            let TT = new oT(this.css, wT);
            if (TT.text) {
              this.map = TT;
              let wT = TT.consumer().file;
              !this.file && wT && (this.file = this.mapResolve(wT))
            }
          }
          this.file || (this.id = "<input css " + xT(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(TT, wT, NT) {
          let yT, rT, xT, YT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (wT && "object" === typeof wT) {
            let TT = wT,
              dT = NT;
            if ("number" === typeof TT.offset) {
              let dT = this.fromOffset(TT.offset);
              wT = dT.line, NT = dT.col
            } else wT = TT.line, NT = TT.column;
            if ("number" === typeof dT.offset) {
              let TT = this.fromOffset(dT.offset);
              rT = TT.line, xT = TT.col
            } else rT = dT.line, xT = dT.column
          } else if (!NT) {
            let TT = this.fromOffset(wT);
            wT = TT.line, NT = TT.col
          }
          let oT = this.origin(wT, NT, rT, xT);
          return yT = oT ? new GT(TT, void 0 === oT.endLine ? oT.line : {
            column: oT.column,
            line: oT.line
          }, void 0 === oT.endLine ? oT.column : {
            column: oT.endColumn,
            line: oT.endLine
          }, oT.source, oT.file, YT.plugin) : new GT(TT, void 0 === rT ? wT : {
            column: NT,
            line: wT
          }, void 0 === rT ? NT : {
            column: xT,
            line: rT
          }, this.css, this.file, YT.plugin), yT.input = {
            column: NT,
            endColumn: xT,
            endLine: rT,
            line: wT,
            source: this.css
          }, this.file && (dT && (yT.input.url = dT(this.file).toString()), yT.input.file = this.file), yT
        }
        fromOffset(TT) {
          let wT, NT;
          if (this[VT]) NT = this[VT];
          else {
            let TT = this.css.split("\n");
            NT = new Array(TT.length);
            let wT = 0;
            for (let dT = 0, yT = TT.length; dT < yT; dT++) NT[dT] = wT, wT += TT[dT].length + 1;
            this[VT] = NT
          }
          wT = NT[NT.length - 1];
          let dT = 0;
          if (TT >= wT) dT = NT.length - 1;
          else {
            let wT, yT = NT.length - 2;
            for (; dT < yT;)
              if (wT = dT + (yT - dT >> 1), TT < NT[wT]) yT = wT - 1;
              else {
                if (!(TT >= NT[wT + 1])) {
                  dT = wT;
                  break
                }
                dT = wT + 1
              }
          }
          return {
            col: TT - NT[dT] + 1,
            line: dT + 1
          }
        }
        mapResolve(TT) {
          return /^\w+:\/\//.test(TT) ? TT : rT(this.map.consumer().sourceRoot || this.map.root || ".", TT)
        }
        origin(TT, wT, rT, xT) {
          if (!this.map) return !1;
          let YT, GT, oT = this.map.consumer(),
            VT = oT.originalPositionFor({
              column: wT,
              line: TT
            });
          if (!VT.source) return !1;
          "number" === typeof rT && (YT = oT.originalPositionFor({
            column: xT,
            line: rT
          })), GT = yT(VT.source) ? dT(VT.source) : new URL(VT.source, this.map.consumer().sourceRoot || dT(this.map.mapFile));
          let hT = {
            column: VT.column,
            endColumn: YT && YT.column,
            endLine: YT && YT.line,
            line: VT.line,
            url: GT.toString()
          };
          if ("file:" === GT.protocol) {
            if (!NT) throw new Error("file: protocol is not available in this PostCSS build");
            hT.file = NT(GT)
          }
          let mT = oT.sourceContentFor(VT.source);
          return mT && (hT.source = mT), hT
        }
        toJSON() {
          let TT = {};
          for (let wT of ["hasBOM", "css", "file", "id"]) null != this[wT] && (TT[wT] = this[wT]);
          return this.map && (TT.map = {
            ...this.map
          }, TT.map.consumerCache && (TT.map.consumerCache = void 0)), TT
        }
        get from() {
          return this.file || this.id
        }
      }
      return Kd = WT, WT.default = WT, YT && YT.registerInput && YT.registerInput(WT), Kd
    }

    function iy() {
      if (qd) return Pd;
      qd = 1;
      let {
        SourceMapConsumer: TT,
        SourceMapGenerator: wT
      } = Rd, {
        dirname: NT,
        relative: dT,
        resolve: yT,
        sep: rT
      } = Rd, {
        pathToFileURL: xT
      } = Rd, YT = Ey(), GT = Boolean(TT && wT), oT = Boolean(NT && yT && dT && rT);
      return Pd = class {
        constructor(TT, wT, NT, dT) {
          this.stringify = TT, this.mapOpts = NT.map || {}, this.root = wT, this.opts = NT, this.css = dT, this.originalCSS = dT, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let TT;
          TT = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let wT = "\n";
          this.css.includes("\r\n") && (wT = "\r\n"), this.css += wT + "/*# sourceMappingURL=" + TT + " */"
        }
        applyPrevMaps() {
          for (let wT of this.previous()) {
            let dT, yT = this.toUrl(this.path(wT.file)),
              rT = wT.root || NT(wT.file);
            !1 === this.mapOpts.sourcesContent ? (dT = new TT(wT.text), dT.sourcesContent && (dT.sourcesContent = null)) : dT = wT.consumer(), this.map.applySourceMap(dT, yT, this.toUrl(this.path(rT)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let TT;
              for (let wT = this.root.nodes.length - 1; wT >= 0; wT--) TT = this.root.nodes[wT], "comment" === TT.type && 0 === TT.text.indexOf("# sourceMappingURL=") && this.root.removeChild(wT)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), oT && GT && this.isMap()) return this.generateMap();
          {
            let TT = "";
            return this.stringify(this.root, (wT => {
              TT += wT
            })), [TT]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let TT = this.previous()[0].consumer();
            TT.file = this.outputFile(), this.map = wT.fromSourceMap(TT, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new wT({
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
          this.css = "", this.map = new wT({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let TT, NT, dT = 1,
            yT = 1,
            rT = "<no source>",
            xT = {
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
          this.stringify(this.root, ((wT, YT, GT) => {
            if (this.css += wT, YT && "end" !== GT && (xT.generated.line = dT, xT.generated.column = yT - 1, YT.source && YT.source.start ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.start.line, xT.original.column = YT.source.start.column - 1, this.map.addMapping(xT)) : (xT.source = rT, xT.original.line = 1, xT.original.column = 0, this.map.addMapping(xT))), TT = wT.match(/\n/g), TT ? (dT += TT.length, NT = wT.lastIndexOf("\n"), yT = wT.length - NT) : yT += wT.length, YT && "start" !== GT) {
              let TT = YT.parent || {
                raws: {}
              };
              ("decl" === YT.type || "atrule" === YT.type && !YT.nodes) && YT === TT.last && !TT.raws.semicolon || (YT.source && YT.source.end ? (xT.source = this.sourcePath(YT), xT.original.line = YT.source.end.line, xT.original.column = YT.source.end.column - 1, xT.generated.line = dT, xT.generated.column = yT - 2, this.map.addMapping(xT)) : (xT.source = rT, xT.original.line = 1, xT.original.column = 0, xT.generated.line = dT, xT.generated.column = yT - 1, this.map.addMapping(xT)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((TT => TT.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let TT = this.mapOpts.annotation;
          return ("undefined" === typeof TT || !0 === TT) && (!this.previous().length || this.previous().some((TT => TT.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((TT => TT.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(TT) {
          if (this.mapOpts.absolute) return TT;
          if (60 === TT.charCodeAt(0)) return TT;
          if (/^\w+:\/\//.test(TT)) return TT;
          let wT = this.memoizedPaths.get(TT);
          if (wT) return wT;
          let rT = this.opts.to ? NT(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (rT = NT(yT(rT, this.mapOpts.annotation)));
          let xT = dT(rT, TT);
          return this.memoizedPaths.set(TT, xT), xT
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((TT => {
              if (TT.source && TT.source.input.map) {
                let wT = TT.source.input.map;
                this.previousMaps.includes(wT) || this.previousMaps.push(wT)
              }
            }));
            else {
              let TT = new YT(this.originalCSS, this.opts);
              TT.map && this.previousMaps.push(TT.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let TT = {};
          if (this.root) this.root.walk((wT => {
            if (wT.source) {
              let NT = wT.source.input.from;
              if (NT && !TT[NT]) {
                TT[NT] = !0;
                let dT = this.usesFileUrls ? this.toFileUrl(NT) : this.toUrl(this.path(NT));
                this.map.setSourceContent(dT, wT.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let TT = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(TT, this.css)
          }
        }
        sourcePath(TT) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(TT.source.input.from) : this.toUrl(this.path(TT.source.input.from))
        }
        toBase64(TT) {
          return Buffer ? Buffer.from(TT).toString("base64") : window.btoa(unescape(encodeURIComponent(TT)))
        }
        toFileUrl(TT) {
          let wT = this.memoizedFileURLs.get(TT);
          if (wT) return wT;
          if (xT) {
            let wT = xT(TT).toString();
            return this.memoizedFileURLs.set(TT, wT), wT
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(TT) {
          let wT = this.memoizedURLs.get(TT);
          if (wT) return wT;
          "\\" === rT && (TT = TT.replace(/\\/g, "/"));
          let NT = encodeURI(TT).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(TT, NT), NT
        }
      }
    }

    function cy() {
      if (sd) return zd;
      sd = 1;
      let TT = by();
      class wT extends TT {
        constructor(TT) {
          super(TT), this.type = "comment"
        }
      }
      return zd = wT, wT.default = wT, zd
    }

    function Ky() {
      if (nd) return pd;
      nd = 1;
      let TT, wT, NT, dT, {
          isClean: yT,
          my: rT
        } = Xy(),
        xT = gy(),
        YT = cy(),
        GT = by();

      function oT(TT) {
        return TT.map((TT => (TT.nodes && (TT.nodes = oT(TT.nodes)), delete TT.source, TT)))
      }

      function VT(TT) {
        if (TT[yT] = !1, TT.proxyOf.nodes)
          for (let wT of TT.proxyOf.nodes) VT(wT)
      }
      class hT extends GT {
        append() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          for (let dT of wT) {
            let TT = this.normalize(dT, this.last);
            for (let wT of TT) this.proxyOf.nodes.push(wT)
          }
          return this.markDirty(), this
        }
        cleanRaws(TT) {
          if (super.cleanRaws(TT), this.nodes)
            for (let wT of this.nodes) wT.cleanRaws(TT)
        }
        each(TT) {
          if (!this.proxyOf.nodes) return;
          let wT, NT, dT = this.getIterator();
          for (; this.indexes[dT] < this.proxyOf.nodes.length && (wT = this.indexes[dT], NT = TT(this.proxyOf.nodes[wT], wT), !1 !== NT);) this.indexes[dT] += 1;
          return delete this.indexes[dT], NT
        }
        every(TT) {
          return this.nodes.every(TT)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let TT = this.lastEach;
          return this.indexes[TT] = 0, TT
        }
        getProxyProcessor() {
          return {
            get: (TT, wT) => "proxyOf" === wT ? TT : TT[wT] ? "each" === wT || "string" === typeof wT && wT.startsWith("walk") ? function() {
              for (var NT = arguments.length, dT = new Array(NT), yT = 0; yT < NT; yT++) dT[yT] = arguments[yT];
              return TT[wT](...dT.map((TT => "function" === typeof TT ? (wT, NT) => TT(wT.toProxy(), NT) : TT)))
            } : "every" === wT || "some" === wT ? NT => TT[wT]((function(TT) {
              for (var wT = arguments.length, dT = new Array(wT > 1 ? wT - 1 : 0), yT = 1; yT < wT; yT++) dT[yT - 1] = arguments[yT];
              return NT(TT.toProxy(), ...dT)
            })) : "root" === wT ? () => TT.root().toProxy() : "nodes" === wT ? TT.nodes.map((TT => TT.toProxy())) : "first" === wT || "last" === wT ? TT[wT].toProxy() : TT[wT] : TT[wT],
            set: (TT, wT, NT) => (TT[wT] === NT || (TT[wT] = NT, "name" !== wT && "params" !== wT && "selector" !== wT || TT.markDirty()), !0)
          }
        }
        index(TT) {
          return "number" === typeof TT ? TT : (TT.proxyOf && (TT = TT.proxyOf), this.proxyOf.nodes.indexOf(TT))
        }
        insertAfter(TT, wT) {
          let NT, dT = this.index(TT),
            yT = this.normalize(wT, this.proxyOf.nodes[dT]).reverse();
          dT = this.index(TT);
          for (let rT of yT) this.proxyOf.nodes.splice(dT + 1, 0, rT);
          for (let rT in this.indexes) NT = this.indexes[rT], dT < NT && (this.indexes[rT] = NT + yT.length);
          return this.markDirty(), this
        }
        insertBefore(TT, wT) {
          let NT, dT = this.index(TT),
            yT = 0 === dT && "prepend",
            rT = this.normalize(wT, this.proxyOf.nodes[dT], yT).reverse();
          dT = this.index(TT);
          for (let xT of rT) this.proxyOf.nodes.splice(dT, 0, xT);
          for (let xT in this.indexes) NT = this.indexes[xT], dT <= NT && (this.indexes[xT] = NT + rT.length);
          return this.markDirty(), this
        }
        normalize(dT, GT) {
          if ("string" === typeof dT) dT = oT(TT(dT).nodes);
          else if ("undefined" === typeof dT) dT = [];
          else if (Array.isArray(dT)) {
            dT = dT.slice(0);
            for (let TT of dT) TT.parent && TT.parent.removeChild(TT, "ignore")
          } else if ("root" === dT.type && "document" !== this.type) {
            dT = dT.nodes.slice(0);
            for (let TT of dT) TT.parent && TT.parent.removeChild(TT, "ignore")
          } else if (dT.type) dT = [dT];
          else if (dT.prop) {
            if ("undefined" === typeof dT.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof dT.value && (dT.value = String(dT.value)), dT = [new xT(dT)]
          } else if (dT.selector) dT = [new wT(dT)];
          else if (dT.name) dT = [new NT(dT)];
          else {
            if (!dT.text) throw new Error("Unknown node type in node creation");
            dT = [new YT(dT)]
          }
          return dT.map((TT => (TT[rT] || hT.rebuild(TT), (TT = TT.proxyOf).parent && TT.parent.removeChild(TT), TT[yT] && VT(TT), "undefined" === typeof TT.raws.before && GT && "undefined" !== typeof GT.raws.before && (TT.raws.before = GT.raws.before.replace(/\S/g, "")), TT.parent = this.proxyOf, TT)))
        }
        prepend() {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          wT = wT.reverse();
          for (let dT of wT) {
            let TT = this.normalize(dT, this.first, "prepend").reverse();
            for (let wT of TT) this.proxyOf.nodes.unshift(wT);
            for (let wT in this.indexes) this.indexes[wT] = this.indexes[wT] + TT.length
          }
          return this.markDirty(), this
        }
        push(TT) {
          return TT.parent = this, this.proxyOf.nodes.push(TT), this
        }
        removeAll() {
          for (let TT of this.proxyOf.nodes) TT.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(TT) {
          let wT;
          TT = this.index(TT), this.proxyOf.nodes[TT].parent = void 0, this.proxyOf.nodes.splice(TT, 1);
          for (let NT in this.indexes) wT = this.indexes[NT], wT >= TT && (this.indexes[NT] = wT - 1);
          return this.markDirty(), this
        }
        replaceValues(TT, wT, NT) {
          return NT || (NT = wT, wT = {}), this.walkDecls((dT => {
            wT.props && !wT.props.includes(dT.prop) || wT.fast && !dT.value.includes(wT.fast) || (dT.value = dT.value.replace(TT, NT))
          })), this.markDirty(), this
        }
        some(TT) {
          return this.nodes.some(TT)
        }
        walk(TT) {
          return this.each(((wT, NT) => {
            let dT;
            try {
              dT = TT(wT, NT)
            } catch (yT) {
              throw wT.addToError(yT)
            }
            return !1 !== dT && wT.walk && (dT = wT.walk(TT)), dT
          }))
        }
        walkAtRules(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("atrule" === NT.type && TT.test(NT.name)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("atrule" === NT.type && NT.name === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("atrule" === TT.type) return wT(TT, NT)
          })))
        }
        walkComments(TT) {
          return this.walk(((wT, NT) => {
            if ("comment" === wT.type) return TT(wT, NT)
          }))
        }
        walkDecls(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("decl" === NT.type && TT.test(NT.prop)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("decl" === NT.type && NT.prop === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("decl" === TT.type) return wT(TT, NT)
          })))
        }
        walkRules(TT, wT) {
          return wT ? TT instanceof RegExp ? this.walk(((NT, dT) => {
            if ("rule" === NT.type && TT.test(NT.selector)) return wT(NT, dT)
          })) : this.walk(((NT, dT) => {
            if ("rule" === NT.type && NT.selector === TT) return wT(NT, dT)
          })) : (wT = TT, this.walk(((TT, NT) => {
            if ("rule" === TT.type) return wT(TT, NT)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return hT.registerParse = wT => {
        TT = wT
      }, hT.registerRule = TT => {
        wT = TT
      }, hT.registerAtRule = TT => {
        NT = TT
      }, hT.registerRoot = TT => {
        dT = TT
      }, pd = hT, hT.default = hT, hT.rebuild = TT => {
        "atrule" === TT.type ? Object.setPrototypeOf(TT, NT.prototype) : "rule" === TT.type ? Object.setPrototypeOf(TT, wT.prototype) : "decl" === TT.type ? Object.setPrototypeOf(TT, xT.prototype) : "comment" === TT.type ? Object.setPrototypeOf(TT, YT.prototype) : "root" === TT.type && Object.setPrototypeOf(TT, dT.prototype), TT[rT] = !0, TT.nodes && TT.nodes.forEach((TT => {
          hT.rebuild(TT)
        }))
      }, pd
    }

    function jy() {
      if (Jd) return vd;
      Jd = 1;
      let TT, wT, NT = Ky();
      class dT extends NT {
        constructor(TT) {
          super({
            type: "document",
            ...TT
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new TT(new wT, this, NT).stringify()
        }
      }
      return dT.registerLazyResult = wT => {
        TT = wT
      }, dT.registerProcessor = TT => {
        wT = TT
      }, vd = dT, dT.default = dT, vd
    }

    function Py() {
      if (Cd) return Od;
      Cd = 1;
      let TT = {};
      return Od = function(wT) {
        TT[wT] || (TT[wT] = !0, "undefined" !== typeof console && console.warn && console.warn(wT))
      }
    }

    function qy() {
      if (Id) return Zd;
      Id = 1;
      class TT {
        constructor(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = TT, wT.node && wT.node.source) {
            let TT = wT.node.rangeBy(wT);
            this.line = TT.start.line, this.column = TT.start.column, this.endLine = TT.end.line, this.endColumn = TT.end.column
          }
          for (let NT in wT) this[NT] = wT[NT]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Zd = TT, TT.default = TT, Zd
    }

    function zy() {
      if (Qd) return td;
      Qd = 1;
      let TT = qy();
      class wT {
        constructor(TT, wT, NT) {
          this.processor = TT, this.messages = [], this.root = wT, this.opts = NT, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(wT) {
          let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          NT.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (NT.plugin = this.lastPlugin.postcssPlugin);
          let dT = new TT(wT, NT);
          return this.messages.push(dT), dT
        }
        warnings() {
          return this.messages.filter((TT => "warning" === TT.type))
        }
        get content() {
          return this.css
        }
      }
      return td = wT, wT.default = wT, td
    }

    function sy() {
      if (Ny) return wy;
      Ny = 1;
      let TT = Ky();
      class wT extends TT {
        constructor(TT) {
          super(TT), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return wy = wT, wT.default = wT, TT.registerAtRule(wT), wy
    }

    function ay() {
      if (yy) return dy;
      yy = 1;
      let TT, wT, NT = Ky();
      class dT extends NT {
        constructor(TT) {
          super(TT), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(TT, wT, NT) {
          let dT = super.normalize(TT);
          if (wT)
            if ("prepend" === NT) this.nodes.length > 1 ? wT.raws.before = this.nodes[1].raws.before : delete wT.raws.before;
            else if (this.first !== wT)
            for (let yT of dT) yT.raws.before = wT.raws.before;
          return dT
        }
        removeChild(TT, wT) {
          let NT = this.index(TT);
          return !wT && 0 === NT && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[NT].raws.before), super.removeChild(TT)
        }
        toResult() {
          let NT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new TT(new wT, this, NT).stringify()
        }
      }
      return dT.registerLazyResult = wT => {
        TT = wT
      }, dT.registerProcessor = TT => {
        wT = TT
      }, dy = dT, dT.default = dT, NT.registerRoot(dT), dy
    }

    function py() {
      if (xy) return ry;
      xy = 1;
      let TT = {
        comma: wT => TT.split(wT, [","], !0),
        space: wT => TT.split(wT, [" ", "\n", "\t"]),
        split(TT, wT, NT) {
          let dT = [],
            yT = "",
            rT = !1,
            xT = 0,
            YT = !1,
            GT = "",
            oT = !1;
          for (let VT of TT) oT ? oT = !1 : "\\" === VT ? oT = !0 : YT ? VT === GT && (YT = !1) : '"' === VT || "'" === VT ? (YT = !0, GT = VT) : "(" === VT ? xT += 1 : ")" === VT ? xT > 0 && (xT -= 1) : 0 === xT && wT.includes(VT) && (rT = !0), rT ? ("" !== yT && dT.push(yT.trim()), yT = "", rT = !1) : yT += VT;
          return (NT || "" !== yT) && dT.push(yT.trim()), dT
        }
      };
      return ry = TT, TT.default = TT, ry
    }

    function ny() {
      if (Gy) return Yy;
      Gy = 1;
      let TT = Ky(),
        wT = py();
      class NT extends TT {
        constructor(TT) {
          super(TT), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return wT.comma(this.selector)
        }
        set selectors(TT) {
          let wT = this.selector ? this.selector.match(/,\s*/) : null,
            NT = wT ? wT[0] : "," + this.raw("between", "beforeOpen");
          this.selector = TT.join(NT)
        }
      }
      return Yy = NT, NT.default = NT, TT.registerRule(NT), Yy
    }

    function vy() {
      if (Vy) return oy;
      Vy = 1;
      let TT = gy(),
        wT = function() {
          if (Ty) return Hd;
          Ty = 1;
          const TT = "'".charCodeAt(0),
            wT = '"'.charCodeAt(0),
            NT = "\\".charCodeAt(0),
            dT = "/".charCodeAt(0),
            yT = "\n".charCodeAt(0),
            rT = " ".charCodeAt(0),
            xT = "\f".charCodeAt(0),
            YT = "\t".charCodeAt(0),
            GT = "\r".charCodeAt(0),
            oT = "[".charCodeAt(0),
            VT = "]".charCodeAt(0),
            hT = "(".charCodeAt(0),
            mT = ")".charCodeAt(0),
            WT = "{".charCodeAt(0),
            BT = "}".charCodeAt(0),
            FT = ";".charCodeAt(0),
            RT = "*".charCodeAt(0),
            ST = ":".charCodeAt(0),
            AT = "@".charCodeAt(0),
            DT = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            MT = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            uT = /.[\r\n"'(/\\]/,
            fT = /[\da-f]/i;
          return Hd = function(kT) {
            let XT, UT, lT, bT, gT, eT, LT, ET, iT, cT, KT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              jT = kT.css.valueOf(),
              PT = KT.ignoreErrors,
              qT = jT.length,
              zT = 0,
              sT = [],
              aT = [];

            function pT(TT) {
              throw kT.error("Unclosed " + TT, zT)
            }
            return {
              back: function(TT) {
                aT.push(TT)
              },
              endOfFile: function() {
                return 0 === aT.length && zT >= qT
              },
              nextToken: function(kT) {
                if (aT.length) return aT.pop();
                if (zT >= qT) return;
                let KT = !!kT && kT.ignoreUnclosed;
                switch (XT = jT.charCodeAt(zT), XT) {
                  case yT:
                  case rT:
                  case YT:
                  case GT:
                  case xT:
                    UT = zT;
                    do {
                      UT += 1, XT = jT.charCodeAt(UT)
                    } while (XT === rT || XT === yT || XT === YT || XT === GT || XT === xT);
                    cT = ["space", jT.slice(zT, UT)], zT = UT - 1;
                    break;
                  case oT:
                  case VT:
                  case WT:
                  case BT:
                  case ST:
                  case FT:
                  case mT: {
                    let TT = String.fromCharCode(XT);
                    cT = [TT, TT, zT];
                    break
                  }
                  case hT:
                    if (ET = sT.length ? sT.pop()[1] : "", iT = jT.charCodeAt(zT + 1), "url" === ET && iT !== TT && iT !== wT && iT !== rT && iT !== yT && iT !== YT && iT !== xT && iT !== GT) {
                      UT = zT;
                      do {
                        if (eT = !1, UT = jT.indexOf(")", UT + 1), -1 === UT) {
                          if (PT || KT) {
                            UT = zT;
                            break
                          }
                          pT("bracket")
                        }
                        for (LT = UT; jT.charCodeAt(LT - 1) === NT;) LT -= 1, eT = !eT
                      } while (eT);
                      cT = ["brackets", jT.slice(zT, UT + 1), zT, UT], zT = UT
                    } else UT = jT.indexOf(")", zT + 1), bT = jT.slice(zT, UT + 1), -1 === UT || uT.test(bT) ? cT = ["(", "(", zT] : (cT = ["brackets", bT, zT, UT], zT = UT);
                    break;
                  case TT:
                  case wT:
                    lT = XT === TT ? "'" : '"', UT = zT;
                    do {
                      if (eT = !1, UT = jT.indexOf(lT, UT + 1), -1 === UT) {
                        if (PT || KT) {
                          UT = zT + 1;
                          break
                        }
                        pT("string")
                      }
                      for (LT = UT; jT.charCodeAt(LT - 1) === NT;) LT -= 1, eT = !eT
                    } while (eT);
                    cT = ["string", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  case AT:
                    DT.lastIndex = zT + 1, DT.test(jT), UT = 0 === DT.lastIndex ? jT.length - 1 : DT.lastIndex - 2, cT = ["at-word", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  case NT:
                    for (UT = zT, gT = !0; jT.charCodeAt(UT + 1) === NT;) UT += 1, gT = !gT;
                    if (XT = jT.charCodeAt(UT + 1), gT && XT !== dT && XT !== rT && XT !== yT && XT !== YT && XT !== GT && XT !== xT && (UT += 1, fT.test(jT.charAt(UT)))) {
                      for (; fT.test(jT.charAt(UT + 1));) UT += 1;
                      jT.charCodeAt(UT + 1) === rT && (UT += 1)
                    }
                    cT = ["word", jT.slice(zT, UT + 1), zT, UT], zT = UT;
                    break;
                  default:
                    XT === dT && jT.charCodeAt(zT + 1) === RT ? (UT = jT.indexOf("*/", zT + 2) + 1, 0 === UT && (PT || KT ? UT = jT.length : pT("comment")), cT = ["comment", jT.slice(zT, UT + 1), zT, UT], zT = UT) : (MT.lastIndex = zT + 1, MT.test(jT), UT = 0 === MT.lastIndex ? jT.length - 1 : MT.lastIndex - 2, cT = ["word", jT.slice(zT, UT + 1), zT, UT], sT.push(cT), zT = UT)
                }
                return zT++, cT
              },
              position: function() {
                return zT
              }
            }
          }, Hd
        }(),
        NT = cy(),
        dT = sy(),
        yT = ay(),
        rT = ny();
      const xT = {
        empty: !0,
        space: !0
      };
      return oy = class {
        constructor(TT) {
          this.input = TT, this.root = new yT, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: TT,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(TT) {
          let wT, NT, yT, rT = new dT;
          rT.name = TT[1].slice(1), "" === rT.name && this.unnamedAtrule(rT, TT), this.init(rT, TT[2]);
          let xT = !1,
            YT = !1,
            GT = [],
            oT = [];
          for (; !this.tokenizer.endOfFile();) {
            if (wT = (TT = this.tokenizer.nextToken())[0], "(" === wT || "[" === wT ? oT.push("(" === wT ? ")" : "]") : "{" === wT && oT.length > 0 ? oT.push("}") : wT === oT[oT.length - 1] && oT.pop(), 0 === oT.length) {
              if (";" === wT) {
                rT.source.end = this.XM(TT[2]), rT.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === wT) {
                YT = !0;
                break
              }
              if ("}" === wT) {
                if (GT.length > 0) {
                  for (yT = GT.length - 1, NT = GT[yT]; NT && "space" === NT[0];) NT = GT[--yT];
                  NT && (rT.source.end = this.XM(NT[3] || NT[2]), rT.source.end.offset++)
                }
                this.end(TT);
                break
              }
              GT.push(TT)
            } else GT.push(TT);
            if (this.tokenizer.endOfFile()) {
              xT = !0;
              break
            }
          }
          rT.raws.between = this.spacesAndCommentsFromEnd(GT), GT.length ? (rT.raws.afterName = this.spacesAndCommentsFromStart(GT), this.raw(rT, "params", GT), xT && (TT = GT[GT.length - 1], rT.source.end = this.XM(TT[3] || TT[2]), rT.source.end.offset++, this.spaces = rT.raws.between, rT.raws.between = "")) : (rT.raws.afterName = "", rT.params = ""), YT && (rT.nodes = [], this.current = rT)
        }
        checkMissedSemicolon(TT) {
          let wT = this.colon(TT);
          if (!1 === wT) return;
          let NT, dT = 0;
          for (let yT = wT - 1; yT >= 0 && (NT = TT[yT], "space" === NT[0] || (dT += 1, 2 !== dT)); yT--);
          throw this.input.error("Missed semicolon", "word" === NT[0] ? NT[3] + 1 : NT[2])
        }
        colon(TT) {
          let wT, NT, dT, yT = 0;
          for (let [rT, xT] of TT.entries()) {
            if (wT = xT, NT = wT[0], "(" === NT && (yT += 1), ")" === NT && (yT -= 1), 0 === yT && ":" === NT) {
              if (dT) {
                if ("word" === dT[0] && "progid" === dT[1]) continue;
                return rT
              }
              this.doubleColon(wT)
            }
            dT = wT
          }
          return !1
        }
        comment(TT) {
          let wT = new NT;
          this.init(wT, TT[2]), wT.source.end = this.XM(TT[3] || TT[2]), wT.source.end.offset++;
          let dT = TT[1].slice(2, -2);
          if (/^\s*$/.test(dT)) wT.text = "", wT.raws.left = dT, wT.raws.right = "";
          else {
            let TT = dT.match(/^(\s*)([^]*\S)(\s*)$/);
            wT.text = TT[2], wT.raws.left = TT[1], wT.raws.right = TT[3]
          }
        }
        createTokenizer() {
          this.tokenizer = wT(this.input)
        }
        decl(wT, NT) {
          let dT = new TT;
          this.init(dT, wT[0][2]);
          let yT, rT = wT[wT.length - 1];
          for (";" === rT[0] && (this.semicolon = !0, wT.pop()), dT.source.end = this.XM(rT[3] || rT[2] || function(TT) {
              for (let wT = TT.length - 1; wT >= 0; wT--) {
                let NT = TT[wT],
                  dT = NT[3] || NT[2];
                if (dT) return dT
              }
            }(wT)), dT.source.end.offset++;
            "word" !== wT[0][0];) 1 === wT.length && this.unknownWord(wT), dT.raws.before += wT.shift()[1];
          for (dT.source.start = this.XM(wT[0][2]), dT.prop = ""; wT.length;) {
            let TT = wT[0][0];
            if (":" === TT || "space" === TT || "comment" === TT) break;
            dT.prop += wT.shift()[1]
          }
          for (dT.raws.between = ""; wT.length;) {
            if (yT = wT.shift(), ":" === yT[0]) {
              dT.raws.between += yT[1];
              break
            }
            "word" === yT[0] && /\w/.test(yT[1]) && this.unknownWord([yT]), dT.raws.between += yT[1]
          }
          "_" !== dT.prop[0] && "*" !== dT.prop[0] || (dT.raws.before += dT.prop[0], dT.prop = dT.prop.slice(1));
          let xT, YT = [];
          for (; wT.length && (xT = wT[0][0], "space" === xT || "comment" === xT);) YT.push(wT.shift());
          this.precheckMissedSemicolon(wT);
          for (let TT = wT.length - 1; TT >= 0; TT--) {
            if (yT = wT[TT], "!important" === yT[1].toLowerCase()) {
              dT.important = !0;
              let NT = this.stringFrom(wT, TT);
              NT = this.spacesFromEnd(wT) + NT, " !important" !== NT && (dT.raws.important = NT);
              break
            }
            if ("important" === yT[1].toLowerCase()) {
              let NT = wT.slice(0),
                yT = "";
              for (let wT = TT; wT > 0; wT--) {
                let TT = NT[wT][0];
                if (0 === yT.trim().indexOf("!") && "space" !== TT) break;
                yT = NT.pop()[1] + yT
              }
              0 === yT.trim().indexOf("!") && (dT.important = !0, dT.raws.important = yT, wT = NT)
            }
            if ("space" !== yT[0] && "comment" !== yT[0]) break
          }
          wT.some((TT => "space" !== TT[0] && "comment" !== TT[0])) && (dT.raws.between += YT.map((TT => TT[1])).join(""), YT = []), this.raw(dT, "value", YT.concat(wT), NT), dT.value.includes(":") && !NT && this.checkMissedSemicolon(wT)
        }
        doubleColon(TT) {
          throw this.input.error("Double colon", {
            offset: TT[2]
          }, {
            offset: TT[2] + TT[1].length
          })
        }
        emptyRule(TT) {
          let wT = new rT;
          this.init(wT, TT[2]), wT.selector = "", wT.raws.between = "", this.current = wT
        }
        end(TT) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.XM(TT[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(TT)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.XM(this.tokenizer.position())
        }
        freeSemicolon(TT) {
          if (this.spaces += TT[1], this.current.nodes) {
            let TT = this.current.nodes[this.current.nodes.length - 1];
            TT && "rule" === TT.type && !TT.raws.ownSemicolon && (TT.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        XM(TT) {
          let wT = this.input.fromOffset(TT);
          return {
            column: wT.col,
            line: wT.line,
            offset: TT
          }
        }
        init(TT, wT) {
          this.current.push(TT), TT.source = {
            input: this.input,
            start: this.XM(wT)
          }, TT.raws.before = this.spaces, this.spaces = "", "comment" !== TT.type && (this.semicolon = !1)
        }
        other(TT) {
          let wT = !1,
            NT = null,
            dT = !1,
            yT = null,
            rT = [],
            xT = TT[1].startsWith("--"),
            YT = [],
            GT = TT;
          for (; GT;) {
            if (NT = GT[0], YT.push(GT), "(" === NT || "[" === NT) yT || (yT = GT), rT.push("(" === NT ? ")" : "]");
            else if (xT && dT && "{" === NT) yT || (yT = GT), rT.push("}");
            else if (0 === rT.length) {
              if (";" === NT) {
                if (dT) return void this.decl(YT, xT);
                break
              }
              if ("{" === NT) return void this.rule(YT);
              if ("}" === NT) {
                this.tokenizer.back(YT.pop()), wT = !0;
                break
              }
              ":" === NT && (dT = !0)
            } else NT === rT[rT.length - 1] && (rT.pop(), 0 === rT.length && (yT = null));
            GT = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (wT = !0), rT.length > 0 && this.unclosedBracket(yT), wT && dT) {
            if (!xT)
              for (; YT.length && (GT = YT[YT.length - 1][0], "space" === GT || "comment" === GT);) this.tokenizer.back(YT.pop());
            this.decl(YT, xT)
          } else this.unknownWord(YT)
        }
        parse() {
          let TT;
          for (; !this.tokenizer.endOfFile();) switch (TT = this.tokenizer.nextToken(), TT[0]) {
            case "space":
              this.spaces += TT[1];
              break;
            case ";":
              this.freeSemicolon(TT);
              break;
            case "}":
              this.end(TT);
              break;
            case "comment":
              this.comment(TT);
              break;
            case "at-word":
              this.atrule(TT);
              break;
            case "{":
              this.emptyRule(TT);
              break;
            default:
              this.other(TT)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(TT, wT, NT, dT) {
          let yT, rT, YT, GT, oT = NT.length,
            VT = "",
            hT = !0;
          for (let mT = 0; mT < oT; mT += 1) yT = NT[mT], rT = yT[0], "space" !== rT || mT !== oT - 1 || dT ? "comment" === rT ? (GT = NT[mT - 1] ? NT[mT - 1][0] : "empty", YT = NT[mT + 1] ? NT[mT + 1][0] : "empty", xT[GT] || xT[YT] || "," === VT.slice(-1) ? hT = !1 : VT += yT[1]) : VT += yT[1] : hT = !1;
          if (!hT) {
            let dT = NT.reduce(((TT, wT) => TT + wT[1]), "");
            TT.raws[wT] = {
              raw: dT,
              value: VT
            }
          }
          TT[wT] = VT
        }
        rule(TT) {
          TT.pop();
          let wT = new rT;
          this.init(wT, TT[0][2]), wT.raws.between = this.spacesAndCommentsFromEnd(TT), this.raw(wT, "selector", TT), this.current = wT
        }
        spacesAndCommentsFromEnd(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT || "comment" === wT);) NT = TT.pop()[1] + NT;
          return NT
        }
        spacesAndCommentsFromStart(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[0][0], "space" === wT || "comment" === wT);) NT += TT.shift()[1];
          return NT
        }
        spacesFromEnd(TT) {
          let wT, NT = "";
          for (; TT.length && (wT = TT[TT.length - 1][0], "space" === wT);) NT = TT.pop()[1] + NT;
          return NT
        }
        stringFrom(TT, wT) {
          let NT = "";
          for (let dT = wT; dT < TT.length; dT++) NT += TT[dT][1];
          return TT.splice(wT, TT.length - wT), NT
        }
        unclosedBlock() {
          let TT = this.current.source.start;
          throw this.input.error("Unclosed block", TT.line, TT.column)
        }
        unclosedBracket(TT) {
          throw this.input.error("Unclosed bracket", {
            offset: TT[2]
          }, {
            offset: TT[2] + 1
          })
        }
        unexpectedClose(TT) {
          throw this.input.error("Unexpected }", {
            offset: TT[2]
          }, {
            offset: TT[2] + 1
          })
        }
        unknownWord(TT) {
          throw this.input.error("Unknown word", {
            offset: TT[0][2]
          }, {
            offset: TT[0][2] + TT[0][1].length
          })
        }
        unnamedAtrule(TT, wT) {
          throw this.input.error("At-rule without name", {
            offset: wT[2]
          }, {
            offset: wT[2] + wT[1].length
          })
        }
      }
    }

    function Jy() {
      if (my) return hy;
      my = 1;
      let TT = Ky(),
        wT = vy(),
        NT = Ey();

      function dT(TT, dT) {
        let yT = new NT(TT, dT),
          rT = new wT(yT);
        try {
          rT.parse()
        } catch (xT) {
          throw xT
        }
        return rT.root
      }
      return hy = dT, dT.default = dT, TT.registerParse(dT), hy
    }

    function Oy() {
      if (By) return Wy;
      By = 1;
      let {
        isClean: TT,
        my: wT
      } = Xy(), NT = iy(), dT = ly(), yT = Ky(), rT = jy(), xT = (Py(), zy()), YT = Jy(), GT = ay();
      const oT = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        VT = {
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
        hT = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function mT(TT) {
        return "object" === typeof TT && "function" === typeof TT.then
      }

      function WT(TT) {
        let wT = !1,
          NT = oT[TT.type];
        return "decl" === TT.type ? wT = TT.prop.toLowerCase() : "atrule" === TT.type && (wT = TT.name.toLowerCase()), wT && TT.append ? [NT, NT + "-" + wT, 0, NT + "Exit", NT + "Exit-" + wT] : wT ? [NT, NT + "-" + wT, NT + "Exit", NT + "Exit-" + wT] : TT.append ? [NT, 0, NT + "Exit"] : [NT, NT + "Exit"]
      }

      function BT(TT) {
        let wT;
        return wT = "document" === TT.type ? ["Document", 0, "DocumentExit"] : "root" === TT.type ? ["Root", 0, "RootExit"] : WT(TT), {
          eventIndex: 0,
          events: wT,
          iterator: 0,
          node: TT,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FT(wT) {
        return wT[TT] = !1, wT.nodes && wT.nodes.forEach((TT => FT(TT))), wT
      }
      let RT = {};
      class ST {
        constructor(TT, NT, dT) {
          let rT;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof NT || null === NT || "root" !== NT.type && "document" !== NT.type)
            if (NT instanceof ST || NT instanceof xT) rT = FT(NT.root), NT.map && ("undefined" === typeof dT.map && (dT.map = {}), dT.map.inline || (dT.map.inline = !1), dT.map.prev = NT.map);
            else {
              let TT = YT;
              dT.syntax && (TT = dT.syntax.parse), dT.parser && (TT = dT.parser), TT.parse && (TT = TT.parse);
              try {
                rT = TT(NT, dT)
              } catch (GT) {
                this.processed = !0, this.error = GT
              }
              rT && !rT[wT] && yT.rebuild(rT)
            }
          else rT = FT(NT);
          this.result = new xT(TT, rT, dT), this.helpers = {
            ...RT,
            postcss: RT,
            result: this.result
          }, this.plugins = this.processor.plugins.map((TT => "object" === typeof TT && TT.prepare ? {
            ...TT,
            ...TT.prepare(this.result)
          } : TT))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (TT) {
          return this.async().catch(TT)
        } finally(TT) {
          return this.async().then(TT, TT)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(TT, wT) {
          let NT = this.result.lastPlugin;
          try {
            wT && wT.addToError(TT), this.error = TT, "CssSyntaxError" !== TT.name || TT.plugin ? NT.postcssVersion : (TT.plugin = NT.postcssPlugin, TT.setMessage())
          } catch (dT) {
            console && console.error && console.error(dT)
          }
          return TT
        }
        prepareVisitors() {
          this.listeners = {};
          let TT = (TT, wT, NT) => {
            this.listeners[wT] || (this.listeners[wT] = []), this.listeners[wT].push([TT, NT])
          };
          for (let wT of this.plugins)
            if ("object" === typeof wT)
              for (let NT in wT) {
                if (!VT[NT] && /^[A-Z]/.test(NT)) throw new Error(`Unknown event ${NT} in ${wT.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!hT[NT])
                  if ("object" === typeof wT[NT])
                    for (let dT in wT[NT]) TT(wT, "*" === dT ? NT : NT + "-" + dT.toLowerCase(), wT[NT][dT]);
                  else "function" === typeof wT[NT] && TT(wT, NT, wT[NT])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let TT = 0; TT < this.plugins.length; TT++) {
            let NT = this.plugins[TT],
              dT = this.runOnRoot(NT);
            if (mT(dT)) try {
              await dT
            } catch (wT) {
              throw this.handleError(wT)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wT = this.result.root;
            for (; !wT[TT];) {
              wT[TT] = !0;
              let dT = [BT(wT)];
              for (; dT.length > 0;) {
                let TT = this.visitTick(dT);
                if (mT(TT)) try {
                  await TT
                } catch (NT) {
                  let TT = dT[dT.length - 1].node;
                  throw this.handleError(NT, TT)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [TT, dT] of this.listeners.OnceExit) {
                this.result.lastPlugin = TT;
                try {
                  if ("document" === wT.type) {
                    let TT = wT.nodes.map((TT => dT(TT, this.helpers)));
                    await Promise.all(TT)
                  } else await dT(wT, this.helpers)
                } catch (NT) {
                  throw this.handleError(NT)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(TT) {
          this.result.lastPlugin = TT;
          try {
            if ("object" === typeof TT && TT.Once) {
              if ("document" === this.result.root.type) {
                let wT = this.result.root.nodes.map((wT => TT.Once(wT, this.helpers)));
                return mT(wT[0]) ? Promise.all(wT) : wT
              }
              return TT.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof TT) return TT(this.result.root, this.result)
          } catch (wT) {
            throw this.handleError(wT)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let TT = this.result.opts,
            wT = dT;
          TT.syntax && (wT = TT.syntax.stringify), TT.stringifier && (wT = TT.stringifier), wT.stringify && (wT = wT.stringify);
          let yT = new NT(wT, this.result.root, this.result.opts).generate();
          return this.result.css = yT[0], this.result.map = yT[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let TT of this.plugins) {
            if (mT(this.runOnRoot(TT))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let wT = this.result.root;
            for (; !wT[TT];) wT[TT] = !0, this.walkSync(wT);
            if (this.listeners.OnceExit)
              if ("document" === wT.type)
                for (let TT of wT.nodes) this.visitSync(this.listeners.OnceExit, TT);
              else this.visitSync(this.listeners.OnceExit, wT)
          }
          return this.result
        }
        then(TT, wT) {
          return this.async().then(TT, wT)
        }
        toString() {
          return this.css
        }
        visitSync(TT, wT) {
          for (let [dT, yT] of TT) {
            let TT;
            this.result.lastPlugin = dT;
            try {
              TT = yT(wT, this.helpers)
            } catch (NT) {
              throw this.handleError(NT, wT.proxyOf)
            }
            if ("root" !== wT.type && "document" !== wT.type && !wT.parent) return !0;
            if (mT(TT)) throw this.getAsyncError()
          }
        }
        visitTick(wT) {
          let NT = wT[wT.length - 1],
            {
              node: dT,
              visitors: yT
            } = NT;
          if ("root" !== dT.type && "document" !== dT.type && !dT.parent) return void wT.pop();
          if (yT.length > 0 && NT.visitorIndex < yT.length) {
            let [TT, wT] = yT[NT.visitorIndex];
            NT.visitorIndex += 1, NT.visitorIndex === yT.length && (NT.visitors = [], NT.visitorIndex = 0), this.result.lastPlugin = TT;
            try {
              return wT(dT.toProxy(), this.helpers)
            } catch (xT) {
              throw this.handleError(xT, dT)
            }
          }
          if (0 !== NT.iterator) {
            let yT, rT = NT.iterator;
            for (; yT = dT.nodes[dT.indexes[rT]];)
              if (dT.indexes[rT] += 1, !yT[TT]) return yT[TT] = !0, void wT.push(BT(yT));
            NT.iterator = 0, delete dT.indexes[rT]
          }
          let rT = NT.events;
          for (; NT.eventIndex < rT.length;) {
            let wT = rT[NT.eventIndex];
            if (NT.eventIndex += 1, 0 === wT) return void(dT.nodes && dT.nodes.length && (dT[TT] = !0, NT.iterator = dT.getIterator()));
            if (this.listeners[wT]) return void(NT.visitors = this.listeners[wT])
          }
          wT.pop()
        }
        walkSync(wT) {
          wT[TT] = !0;
          let NT = WT(wT);
          for (let dT of NT)
            if (0 === dT) wT.nodes && wT.each((wT => {
              wT[TT] || this.walkSync(wT)
            }));
            else {
              let TT = this.listeners[dT];
              if (TT && this.visitSync(TT, wT.toProxy())) return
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
      return ST.registerPostcss = TT => {
        RT = TT
      }, Wy = ST, ST.default = ST, GT.registerLazyResult(ST), rT.registerLazyResult(ST), Wy
    }

    function Cy() {
      if (Ay) return Sy;
      Ay = 1;
      let TT = function() {
          if (Ry) return Fy;
          Ry = 1;
          let TT = iy(),
            wT = ly(),
            NT = (Py(), Jy());
          const dT = zy();
          class yT {
            constructor(NT, yT, rT) {
              let xT;
              yT = yT.toString(), this.stringified = !1, this._processor = NT, this._css = yT, this._opts = rT, this._map = void 0;
              let YT = wT;
              this.result = new dT(this._processor, xT, this._opts), this.result.css = yT;
              let GT = this;
              Object.defineProperty(this.result, "root", {
                get: () => GT.root
              });
              let oT = new TT(YT, xT, this._opts, yT);
              if (oT.isMap()) {
                let [TT, wT] = oT.generate();
                TT && (this.result.css = TT), wT && (this.result.map = wT)
              } else oT.clearAnnotation(), this.result.css = oT.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (TT) {
              return this.async().catch(TT)
            } finally(TT) {
              return this.async().then(TT, TT)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(TT, wT) {
              return this.async().then(TT, wT)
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
              let TT, wT = NT;
              try {
                TT = wT(this._css, this._opts)
              } catch (dT) {
                this.error = dT
              }
              if (this.error) throw this.error;
              return this._root = TT, TT
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Fy = yT, yT.default = yT, Fy
        }(),
        wT = Oy(),
        NT = jy(),
        dT = ay();
      class yT {
        constructor() {
          let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(TT)
        }
        normalize(TT) {
          let wT = [];
          for (let NT of TT)
            if (!0 === NT.postcss ? NT = NT() : NT.postcss && (NT = NT.postcss), "object" === typeof NT && Array.isArray(NT.plugins)) wT = wT.concat(NT.plugins);
            else if ("object" === typeof NT && NT.postcssPlugin) wT.push(NT);
          else if ("function" === typeof NT) wT.push(NT);
          else {
            if ("object" !== typeof NT || !NT.parse && !NT.stringify) throw new Error(NT + " is not a PostCSS plugin")
          }
          return wT
        }
        process(NT) {
          let dT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || dT.parser || dT.stringifier || dT.syntax ? new wT(this, NT, dT) : new TT(this, NT, dT)
        }
        use(TT) {
          return this.plugins = this.plugins.concat(this.normalize([TT])), this
        }
      }
      return Sy = yT, yT.default = yT, dT.registerProcessor(yT), NT.registerProcessor(yT), Sy
    }
    const Zy = hd(function() {
      if (fy) return uy;
      fy = 1;
      let TT = Dd(),
        wT = gy(),
        NT = Oy(),
        dT = Ky(),
        yT = Cy(),
        rT = ly(),
        xT = function() {
          if (My) return Dy;
          My = 1;
          let TT = gy(),
            wT = Ly(),
            NT = cy(),
            dT = sy(),
            yT = Ey(),
            rT = ay(),
            xT = ny();

          function YT(GT, oT) {
            if (Array.isArray(GT)) return GT.map((TT => YT(TT)));
            let {
              inputs: VT,
              ...hT
            } = GT;
            if (VT) {
              oT = [];
              for (let TT of VT) {
                let NT = {
                  ...TT,
                  __proto__: yT.prototype
                };
                NT.map && (NT.map = {
                  ...NT.map,
                  __proto__: wT.prototype
                }), oT.push(NT)
              }
            }
            if (hT.nodes && (hT.nodes = GT.nodes.map((TT => YT(TT, oT)))), hT.source) {
              let {
                inputId: TT,
                ...wT
              } = hT.source;
              hT.source = wT, null != TT && (hT.source.input = oT[TT])
            }
            if ("root" === hT.type) return new rT(hT);
            if ("decl" === hT.type) return new TT(hT);
            if ("rule" === hT.type) return new xT(hT);
            if ("comment" === hT.type) return new NT(hT);
            if ("atrule" === hT.type) return new dT(hT);
            throw new Error("Unknown node type: " + GT.type)
          }
          return Dy = YT, YT.default = YT, Dy
        }(),
        YT = jy(),
        GT = qy(),
        oT = cy(),
        VT = sy(),
        hT = zy(),
        mT = Ey(),
        WT = Jy(),
        BT = py(),
        FT = ny(),
        RT = ay(),
        ST = by();

      function AT() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return 1 === wT.length && Array.isArray(wT[0]) && (wT = wT[0]), new yT(wT)
      }
      return AT.plugin = function(TT, wT) {
        let NT, dT = !1;

        function rT() {
          console && console.warn && !dT && (dT = !0, console.warn(TT + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(TT + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let NT = wT(...arguments);
          return NT.postcssPlugin = TT, NT.postcssVersion = (new yT).version, NT
        }
        return Object.defineProperty(rT, "postcss", {
          get: () => (NT || (NT = rT()), NT)
        }), rT.process = function(TT, wT, NT) {
          return AT([rT(NT)]).process(TT, wT)
        }, rT
      }, AT.stringify = rT, AT.parse = WT, AT.fromJSON = xT, AT.list = BT, AT.comment = TT => new oT(TT), AT.atRule = TT => new VT(TT), AT.decl = TT => new wT(TT), AT.rule = TT => new FT(TT), AT.root = TT => new RT(TT), AT.document = TT => new YT(TT), AT.CssSyntaxError = TT, AT.Declaration = wT, AT.eyT = dT, AT.Processor = yT, AT.Document = YT, AT.Comment = oT, AT.Warning = GT, AT.AtRule = VT, AT.Result = hT, AT.Input = mT, AT.Rule = FT, AT.Root = RT, AT.Node = ST, NT.registerPostcss(AT), uy = AT, AT.default = AT, uy
    }());
    Zy.stringify, Zy.fromJSON, Zy.plugin, Zy.parse, Zy.list, Zy.document, Zy.comment, Zy.atRule, Zy.rule, Zy.decl, Zy.root, Zy.CssSyntaxError, Zy.Declaration, Zy.eyT, Zy.Processor, Zy.Document, Zy.Comment, Zy.Warning, Zy.AtRule, Zy.Result, Zy.Input, Zy.Rule, Zy.Root, Zy.Node;
    var Iy = (TT => (TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT))(Iy || {});

    function ty(TT) {
      const wT = [];
      for (const NT in TT) {
        const dT = TT[NT];
        if ("string" !== typeof dT) continue;
        const yT = Nr(NT);
        wT.push(`${yT}: ${dT};`)
      }
      return wT.join(" ")
    }
    const Qy = /-([a-z])/g,
      Hy = /^--[a-zA-Z0-9-]+$/,
      Tr = TT => Hy.test(TT) ? TT : TT.replace(Qy, ((TT, wT) => wT ? wT.toUpperCase() : "")),
      wr = /\B([A-Z])/g,
      Nr = TT => TT.replace(wr, "-$1").toLowerCase();
    class dr {
      constructor() {
        Yd(this, "parentElement", null), Yd(this, "parentNode", null), Yd(this, "ownerDocument"), Yd(this, "firstChild", null), Yd(this, "lastChild", null), Yd(this, "previousSibling", null), Yd(this, "nextSibling", null), Yd(this, "ELEMENT_NODE", 1), Yd(this, "TEXT_NODE", 3), Yd(this, "nodeType"), Yd(this, "nodeName"), Yd(this, "RRNodeType")
      }
      get childNodes() {
        const TT = [];
        let wT = this.firstChild;
        for (; wT;) TT.push(wT), wT = wT.nextSibling;
        return TT
      }
      contains(TT) {
        if (!(TT instanceof dr)) return !1;
        if (TT.ownerDocument !== this.ownerDocument) return !1;
        if (TT === this) return !0;
        for (; TT.parentNode;) {
          if (TT.parentNode === this) return !0;
          TT = TT.parentNode
        }
        return !1
      }
      appendChild(TT) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(TT, wT) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(TT) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class yr extends dr {
      constructor() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        super(wT), Yd(this, "nodeType", 9), Yd(this, "nodeName", "#document"), Yd(this, "compatMode", "CSS1Compat"), Yd(this, "RRNodeType", Iy.Document), Yd(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((TT => TT.RRNodeType === Iy.Element && "HTML" === TT.tagName)) || null
      }
      get body() {
        var TT;
        return (null == (TT = this.documentElement) ? void 0 : TT.childNodes.find((TT => TT.RRNodeType === Iy.Element && "BODY" === TT.tagName))) || null
      }
      get head() {
        var TT;
        return (null == (TT = this.documentElement) ? void 0 : TT.childNodes.find((TT => TT.RRNodeType === Iy.Element && "HEAD" === TT.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(TT) {
        const wT = TT.RRNodeType;
        if ((wT === Iy.Element || wT === Iy.DocumentType) && this.childNodes.some((TT => TT.RRNodeType === wT))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${wT===Iy.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const NT = Wr(this, TT);
        return NT.parentElement = null, NT
      }
      insertBefore(TT, wT) {
        const NT = TT.RRNodeType;
        if ((NT === Iy.Element || NT === Iy.DocumentType) && this.childNodes.some((TT => TT.RRNodeType === NT))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${NT===Iy.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const dT = Br(this, TT, wT);
        return dT.parentElement = null, dT
      }
      removeChild(TT) {
        return Fr(this, TT)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(TT) {
        let wT;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === TT ? wT = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === TT && (wT = "-//W3C//DTD HTML 4.0 Transitional//EN"), wT) {
          const TT = this.createDocumentType("html", wT, "");
          this.open(), this.appendChild(TT)
        }
      }
      createDocument(TT, wT, NT) {
        return new yr
      }
      createDocumentType(TT, wT, NT) {
        const dT = new rr(TT, wT, NT);
        return dT.ownerDocument = this, dT
      }
      createElement(TT) {
        const wT = new xr(TT);
        return wT.ownerDocument = this, wT
      }
      createElementNS(TT, wT) {
        return this.createElement(wT)
      }
      createTextNode(TT) {
        const wT = new or(TT);
        return wT.ownerDocument = this, wT
      }
      createComment(TT) {
        const wT = new Vr(TT);
        return wT.ownerDocument = this, wT
      }
      createCDATASection(TT) {
        const wT = new hr(TT);
        return wT.ownerDocument = this, wT
      }
      toString() {
        return "RRDocument"
      }
    }
    class rr extends dr {
      constructor(TT, wT, NT) {
        super(), Yd(this, "nodeType", 10), Yd(this, "RRNodeType", Iy.DocumentType), Yd(this, "name"), Yd(this, "publicId"), Yd(this, "systemId"), Yd(this, "textContent", null), this.name = TT, this.publicId = wT, this.systemId = NT, this.nodeName = TT
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class xr extends dr {
      constructor(TT) {
        super(), Yd(this, "nodeType", 1), Yd(this, "RRNodeType", Iy.Element), Yd(this, "tagName"), Yd(this, "attributes", {}), Yd(this, "shadowRoot", null), Yd(this, "scrollLeft"), Yd(this, "scrollTop"), this.tagName = TT.toUpperCase(), this.nodeName = TT.toUpperCase()
      }
      get textContent() {
        let TT = "";
        return this.childNodes.forEach((wT => TT += wT.textContent)), TT
      }
      set textContent(TT) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(TT))
      }
      get classList() {
        return new mr(this.attributes.class, (TT => {
          this.attributes.class = TT
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const TT = this.attributes.style ? function(TT) {
            const wT = {},
              NT = /:(.+)/;
            return TT.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(TT) {
              if (TT) {
                const dT = TT.split(NT);
                dT.length > 1 && (wT[Tr(dT[0].trim())] = dT[1].trim())
              }
            })), wT
          }(this.attributes.style) : {},
          wT = /\B([A-Z])/g;
        return TT.setProperty = (NT, dT, yT) => {
          if (wT.test(NT)) return;
          const rT = Tr(NT);
          dT ? TT[rT] = dT : delete TT[rT], "important" === yT && (TT[rT] += " !important"), this.attributes.style = ty(TT)
        }, TT.removeProperty = NT => {
          if (wT.test(NT)) return "";
          const dT = Tr(NT),
            yT = TT[dT] || "";
          return delete TT[dT], this.attributes.style = ty(TT), yT
        }, TT
      }
      getAttribute(TT) {
        return void 0 === this.attributes[TT] ? null : this.attributes[TT]
      }
      setAttribute(TT, wT) {
        this.attributes[TT] = wT
      }
      setAttributeNS(TT, wT, NT) {
        this.setAttribute(wT, NT)
      }
      removeAttribute(TT) {
        delete this.attributes[TT]
      }
      appendChild(TT) {
        return Wr(this, TT)
      }
      insertBefore(TT, wT) {
        return Br(this, TT, wT)
      }
      removeChild(TT) {
        return Fr(this, TT)
      }
      attachShadow(TT) {
        const wT = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = wT, wT
      }
      dispatchEvent(TT) {
        return !0
      }
      toString() {
        let TT = "";
        for (const wT in this.attributes) TT += `${wT}="${this.attributes[wT]}" `;
        return `${this.tagName} ${TT}`
      }
    }
    class Yr extends xr {
      constructor() {
        super(...arguments), Yd(this, "currentTime"), Yd(this, "volume"), Yd(this, "paused"), Yd(this, "muted"), Yd(this, "playbackRate"), Yd(this, "loop")
      }
      attachShadow(TT) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class Gr extends xr {
      constructor() {
        super(...arguments), Yd(this, "tagName", "DIALOG"), Yd(this, "nodeName", "DIALOG")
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
    class or extends dr {
      constructor(TT) {
        super(), Yd(this, "nodeType", 3), Yd(this, "nodeName", "#text"), Yd(this, "RRNodeType", Iy.Text), Yd(this, "data"), this.data = TT
      }
      get textContent() {
        return this.data
      }
      set textContent(TT) {
        this.data = TT
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Vr extends dr {
      constructor(TT) {
        super(), Yd(this, "nodeType", 8), Yd(this, "nodeName", "#comment"), Yd(this, "RRNodeType", Iy.Comment), Yd(this, "data"), this.data = TT
      }
      get textContent() {
        return this.data
      }
      set textContent(TT) {
        this.data = TT
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class hr extends dr {
      constructor(TT) {
        super(), Yd(this, "nodeName", "#cdata-section"), Yd(this, "nodeType", 4), Yd(this, "RRNodeType", Iy.CDATA), Yd(this, "data"), this.data = TT
      }
      get textContent() {
        return this.data
      }
      set textContent(TT) {
        this.data = TT
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class mr {
      constructor(TT, wT) {
        var NT = this;
        if (Yd(this, "onChange"), Yd(this, "classes", []), Yd(this, "add", (function() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            for (const yT of wT) {
              const TT = String(yT);
              NT.classes.indexOf(TT) >= 0 || NT.classes.push(TT)
            }
            NT.onChange && NT.onChange(NT.classes.join(" "))
          })), Yd(this, "remove", (function() {
            for (var TT = arguments.length, wT = new Array(TT), dT = 0; dT < TT; dT++) wT[dT] = arguments[dT];
            NT.classes = NT.classes.filter((TT => -1 === wT.indexOf(TT))), NT.onChange && NT.onChange(NT.classes.join(" "))
          })), TT) {
          const wT = TT.trim().split(/\s+/);
          this.classes.push(...wT)
        }
        this.onChange = wT
      }
    }

    function Wr(TT, wT) {
      return wT.parentNode && wT.parentNode.removeChild(wT), TT.lastChild ? (TT.lastChild.nextSibling = wT, wT.previousSibling = TT.lastChild) : (TT.firstChild = wT, wT.previousSibling = null), TT.lastChild = wT, wT.nextSibling = null, wT.parentNode = TT, wT.parentElement = TT, wT.ownerDocument = TT.ownerDocument, wT
    }

    function Br(TT, wT, NT) {
      if (!NT) return Wr(TT, wT);
      if (NT.parentNode !== TT) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return wT === NT || (wT.parentNode && wT.parentNode.removeChild(wT), wT.previousSibling = NT.previousSibling, NT.previousSibling = wT, wT.nextSibling = NT, wT.previousSibling ? wT.previousSibling.nextSibling = wT : TT.firstChild = wT, wT.parentElement = TT, wT.parentNode = TT, wT.ownerDocument = TT.ownerDocument), wT
    }

    function Fr(TT, wT) {
      if (wT.parentNode !== TT) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return wT.previousSibling ? wT.previousSibling.nextSibling = wT.nextSibling : TT.firstChild = wT.nextSibling, wT.nextSibling ? wT.nextSibling.previousSibling = wT.previousSibling : TT.lastChild = wT.previousSibling, wT.previousSibling = null, wT.nextSibling = null, wT.parentElement = null, wT.parentNode = null, wT
    }
    var Rr = (TT => (TT[TT.PLACEHOLDER = 0] = "PLACEHOLDER", TT[TT.ELEMENT_NODE = 1] = "ELEMENT_NODE", TT[TT.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", TT[TT.TEXT_NODE = 3] = "TEXT_NODE", TT[TT.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", TT[TT.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", TT[TT.ENTITY_NODE = 6] = "ENTITY_NODE", TT[TT.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", TT[TT.COMMENT_NODE = 8] = "COMMENT_NODE", TT[TT.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", TT[TT.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", TT[TT.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", TT))(Rr || {});
    const Sr = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Ar = {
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
    let Dr = null;

    function Mr(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wT.mirror || wT.ownerDocument.mirror;
      TT = function(TT, wT, NT, dT) {
          var yT;
          NT.afterAppend && !Dr && (Dr = new WeakSet, setTimeout((() => {
            Dr = null
          }), 0));
          if (!kr(TT, wT)) {
            const rT = fr(wT, NT.mirror, dT);
            null == (yT = TT.parentNode) || yT.replaceChild(rT, TT), TT = rT
          }
          switch (wT.RRNodeType) {
            case Iy.Document:
              if (!Xr(TT, wT, NT.mirror, dT)) {
                const yT = dT.getMeta(wT);
                yT && (NT.mirror.removeNodeFromMap(TT), TT.close(), TT.open(), NT.mirror.add(TT, yT), null == Dr || Dr.add(TT))
              }
              break;
            case Iy.Element: {
              const yT = TT,
                rT = wT;
              switch (rT.tagName) {
                case "IFRAME": {
                  const yT = TT.contentDocument;
                  if (!yT) break;
                  Mr(yT, wT.contentDocument, NT, dT);
                  break
                }
              }
              rT.shadowRoot && (yT.shadowRoot || yT.attachShadow({
                  mode: "open"
                }), ur(yT.shadowRoot, rT.shadowRoot, NT, dT)),
                function(TT, wT, NT) {
                  const dT = TT.attributes,
                    yT = wT.attributes;
                  for (const xT in yT) {
                    const dT = yT[xT],
                      YT = NT.getMeta(wT);
                    if ((null == YT ? void 0 : YT.isSVG) && Sr[xT]) TT.setAttributeNS(Sr[xT], xT, dT);
                    else if ("CANVAS" === wT.tagName && "rr_dataURL" === xT) {
                      const wT = document.createElement("img");
                      wT.src = dT, wT.onload = () => {
                        const NT = TT.getContext("2d");
                        NT && NT.drawImage(wT, 0, 0, wT.width, wT.height)
                      }
                    } else {
                      if ("IFRAME" === wT.tagName && "srcdoc" === xT) continue;
                      try {
                        TT.setAttribute(xT, dT)
                      } catch (rT) {
                        console.warn(rT)
                      }
                    }
                  }
                  for (const {
                      name: xT
                    }
                    of Array.from(dT)) xT in yT || TT.removeAttribute(xT);
                  wT.scrollLeft && (TT.scrollLeft = wT.scrollLeft), wT.scrollTop && (TT.scrollTop = wT.scrollTop)
                }(yT, rT, dT);
              break
            }
          }
          return TT
        }(TT, wT, NT, dT), ur(TT, wT, NT, dT),
        function(TT, wT, NT) {
          var dT;
          switch (wT.RRNodeType) {
            case Iy.Document: {
              const TT = wT.scrollData;
              TT && NT.applyScroll(TT, !0);
              break
            }
            case Iy.Element: {
              const dT = TT,
                rT = wT;
              switch (rT.scrollData && NT.applyScroll(rT.scrollData, !0), rT.inputData && NT.applyInput(rT.inputData), rT.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const wT = TT,
                    NT = rT;
                  void 0 !== NT.paused && (NT.paused ? wT.pause() : wT.play()), void 0 !== NT.muted && (wT.muted = NT.muted), void 0 !== NT.volume && (wT.volume = NT.volume), void 0 !== NT.currentTime && (wT.currentTime = NT.currentTime), void 0 !== NT.playbackRate && (wT.playbackRate = NT.playbackRate), void 0 !== NT.loop && (wT.loop = NT.loop);
                  break
                }
                case "CANVAS": {
                  const yT = wT;
                  if (null !== yT.rr_dataURL) {
                    const TT = document.createElement("img");
                    TT.onload = () => {
                      const wT = dT.getContext("2d");
                      wT && wT.drawImage(TT, 0, 0, TT.width, TT.height)
                    }, TT.src = yT.rr_dataURL
                  }
                  yT.canvasMutations.forEach((wT => NT.applyCanvas(wT.event, wT.mutation, TT)));
                  break
                }
                case "STYLE": {
                  const TT = dT.sheet;
                  TT && wT.rules.forEach((wT => NT.applyStyleSheetMutation(wT, TT)));
                  break
                }
                case "DIALOG": {
                  const TT = dT,
                    wT = rT,
                    NT = TT.open,
                    xT = TT.matches("dialog:modal"),
                    YT = wT.open,
                    GT = wT.isModal,
                    oT = xT !== GT,
                    VT = NT !== YT;
                  if ((oT || NT && VT) && TT.close(), YT && (VT || oT)) try {
                    GT ? TT.showModal() : TT.show()
                  } catch (yT) {
                    console.warn(yT)
                  }
                  break
                }
              }
              break
            }
            case Iy.Text:
            case Iy.Comment:
            case Iy.CDATA:
              TT.textContent !== wT.data && (TT.textContent = wT.data)
          }(null == Dr ? void 0 : Dr.has(TT)) && (Dr.delete(TT), null == (dT = NT.afterAppend) || dT.call(NT, TT, NT.mirror.getId(TT)))
        }(TT, wT, NT)
    }

    function ur(TT, wT, NT, dT) {
      const yT = Array.from(TT.childNodes),
        rT = wT.childNodes;
      if (0 === yT.length && 0 === rT.length) return;
      let xT, YT, GT = 0,
        oT = yT.length - 1,
        VT = 0,
        hT = rT.length - 1,
        mT = yT[GT],
        WT = yT[oT],
        BT = rT[VT],
        FT = rT[hT];
      for (; GT <= oT && VT <= hT;)
        if (void 0 === mT) mT = yT[++GT];
        else if (void 0 === WT) WT = yT[--oT];
      else if (Xr(mT, BT, NT.mirror, dT)) mT = yT[++GT], BT = rT[++VT];
      else if (Xr(WT, FT, NT.mirror, dT)) WT = yT[--oT], FT = rT[--hT];
      else if (Xr(mT, FT, NT.mirror, dT)) {
        try {
          TT.insertBefore(mT, WT.nextSibling)
        } catch (AT) {
          console.warn(AT)
        }
        mT = yT[++GT], FT = rT[--hT]
      } else if (Xr(WT, BT, NT.mirror, dT)) {
        try {
          TT.insertBefore(WT, mT)
        } catch (AT) {
          console.warn(AT)
        }
        WT = yT[--oT], BT = rT[++VT]
      } else {
        if (!xT) {
          xT = {};
          for (let TT = GT; TT <= oT; TT++) {
            const wT = yT[TT];
            wT && NT.mirror.hasNode(wT) && (xT[NT.mirror.getId(wT)] = TT)
          }
        }
        YT = xT[dT.getId(BT)];
        const wT = yT[YT];
        if (void 0 !== YT && wT && Xr(wT, BT, NT.mirror, dT)) {
          try {
            TT.insertBefore(wT, mT)
          } catch (AT) {
            console.warn(AT)
          }
          yT[YT] = void 0
        } else {
          const wT = fr(BT, NT.mirror, dT);
          "#document" === TT.nodeName && mT && (wT.nodeType === wT.DOCUMENT_TYPE_NODE && mT.nodeType === mT.DOCUMENT_TYPE_NODE || wT.nodeType === wT.ELEMENT_NODE && mT.nodeType === mT.ELEMENT_NODE) && (TT.removeChild(mT), NT.mirror.removeNodeFromMap(mT), mT = yT[++GT]);
          try {
            TT.insertBefore(wT, mT || null)
          } catch (AT) {
            console.warn(AT)
          }
        }
        BT = rT[++VT]
      }
      if (GT > oT) {
        const wT = rT[hT + 1];
        let yT = null;
        for (wT && (yT = NT.mirror.YH(dT.getId(wT))); VT <= hT; ++VT) {
          const wT = fr(rT[VT], NT.mirror, dT);
          try {
            TT.insertBefore(wT, yT)
          } catch (AT) {
            console.warn(AT)
          }
        }
      } else if (VT > hT)
        for (; GT <= oT; GT++) {
          const wT = yT[GT];
          if (wT && wT.parentNode === TT) try {
            TT.removeChild(wT), NT.mirror.removeNodeFromMap(wT)
          } catch (AT) {
            console.warn(AT)
          }
        }
      let RT = TT.firstChild,
        ST = wT.firstChild;
      for (; null !== RT && null !== ST;) Mr(RT, ST, NT, dT), RT = RT.nextSibling, ST = ST.nextSibling
    }

    function fr(TT, wT, NT) {
      const dT = NT.getId(TT),
        yT = NT.getMeta(TT);
      let rT = null;
      if (dT > -1 && (rT = wT.YH(dT)), null !== rT && kr(rT, TT)) return rT;
      switch (TT.RRNodeType) {
        case Iy.Document:
          rT = new Document;
          break;
        case Iy.DocumentType:
          rT = document.implementation.createDocumentType(TT.name, TT.publicId, TT.systemId);
          break;
        case Iy.Element: {
          let wT = TT.tagName.toLowerCase();
          wT = Ar[wT] || wT, rT = yT && "isSVG" in yT && (null == yT ? void 0 : yT.isSVG) ? document.createElementNS(Sr.svg, wT) : document.createElement(TT.tagName);
          break
        }
        case Iy.Text:
          rT = document.createTextNode(TT.data);
          break;
        case Iy.Comment:
          rT = document.createComment(TT.data);
          break;
        case Iy.CDATA:
          rT = document.createCDATASection(TT.data)
      }
      yT && wT.add(rT, {
        ...yT
      });
      try {
        null == Dr || Dr.add(rT)
      } catch (xT) {}
      return rT
    }

    function kr(TT, wT) {
      return TT.nodeType === wT.nodeType && (TT.nodeType !== TT.ELEMENT_NODE || TT.tagName.toUpperCase() === wT.tagName)
    }

    function Xr(TT, wT, NT, dT) {
      const yT = NT.getId(TT),
        rT = dT.getId(wT);
      return -1 !== yT && yT === rT && kr(TT, wT)
    }
    class Ur extends yr {
      constructor(TT) {
        super(), Yd(this, "UNSERIALIZED_STARTING_ID", -2), Yd(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Yd(this, "mirror", new zr), Yd(this, "scrollData", null), TT && (this.mirror = TT)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(TT, wT, NT) {
        return new Ur
      }
      createDocumentType(TT, wT, NT) {
        const dT = new lr(TT, wT, NT);
        return dT.ownerDocument = this, dT
      }
      createElement(TT) {
        const wT = TT.toUpperCase();
        let NT;
        switch (wT) {
          case "AUDIO":
          case "VIDEO":
            NT = new gr(wT);
            break;
          case "IFRAME":
            NT = new ir(wT, this.mirror);
            break;
          case "CANVAS":
            NT = new Lr(wT);
            break;
          case "STYLE":
            NT = new Er(wT);
            break;
          case "DIALOG":
            NT = new er(wT);
            break;
          default:
            NT = new br(wT)
        }
        return NT.ownerDocument = this, NT
      }
      createComment(TT) {
        const wT = new Kr(TT);
        return wT.ownerDocument = this, wT
      }
      createCDATASection(TT) {
        const wT = new jr(TT);
        return wT.ownerDocument = this, wT
      }
      createTextNode(TT) {
        const wT = new cr(TT);
        return wT.ownerDocument = this, wT
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const lr = rr;
    class br extends xr {
      constructor() {
        super(...arguments), Yd(this, "inputData", null), Yd(this, "scrollData", null)
      }
    }
    class gr extends Yr {}
    class er extends Gr {}
    class Lr extends br {
      constructor() {
        super(...arguments), Yd(this, "rr_dataURL", null), Yd(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Er extends br {
      constructor() {
        super(...arguments), Yd(this, "rules", [])
      }
    }
    class ir extends br {
      constructor(TT, wT) {
        super(TT), Yd(this, "contentDocument", new Ur), this.contentDocument.mirror = wT
      }
    }
    const cr = or,
      Kr = Vr,
      jr = hr;

    function Pr(TT, wT, NT, dT) {
      let yT;
      switch (TT.nodeType) {
        case Rr.DOCUMENT_NODE:
          dT && "IFRAME" === dT.nodeName ? yT = dT.contentDocument : (yT = wT, yT.compatMode = TT.compatMode);
          break;
        case Rr.DOCUMENT_TYPE_NODE: {
          const NT = TT;
          yT = wT.createDocumentType(NT.name, NT.publicId, NT.systemId);
          break
        }
        case Rr.ELEMENT_NODE: {
          const NT = TT,
            dT = (rT = NT) instanceof HTMLFormElement ? "FORM" : rT.tagName.toUpperCase();
          yT = wT.createElement(dT);
          const xT = yT;
          for (const {
              name: TT,
              value: wT
            }
            of Array.from(NT.attributes)) xT.attributes[TT] = wT;
          NT.scrollLeft && (xT.scrollLeft = NT.scrollLeft), NT.scrollTop && (xT.scrollTop = NT.scrollTop);
          break
        }
        case Rr.TEXT_NODE:
          yT = wT.createTextNode(TT.textContent || "");
          break;
        case Rr.CDATA_SECTION_NODE:
          yT = wT.createCDATASection(TT.data);
          break;
        case Rr.COMMENT_NODE:
          yT = wT.createComment(TT.textContent || "");
          break;
        case Rr.DOCUMENT_FRAGMENT_NODE:
          yT = dT.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var rT;
      let xT = NT.getMeta(TT);
      return wT instanceof Ur && (xT || (xT = sr(yT, wT.unserializedId), NT.add(TT, xT)), wT.mirror.add(yT, {
        ...xT
      })), yT
    }

    function qr(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Vd,
        NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ur;
      return function TT(dT, yT) {
        const rT = Pr(dT, NT, wT, yT);
        if (null !== rT)
          if ("IFRAME" !== (null == yT ? void 0 : yT.nodeName) && dT.nodeType !== Rr.DOCUMENT_FRAGMENT_NODE && (null == yT || yT.appendChild(rT), rT.parentNode = yT, rT.parentElement = yT), "IFRAME" === dT.nodeName) {
            const wT = dT.contentDocument;
            wT && TT(wT, rT)
          } else dT.nodeType !== Rr.DOCUMENT_NODE && dT.nodeType !== Rr.ELEMENT_NODE && dT.nodeType !== Rr.DOCUMENT_FRAGMENT_NODE || (dT.nodeType === Rr.ELEMENT_NODE && dT.shadowRoot && TT(dT.shadowRoot, rT), dT.childNodes.forEach((wT => TT(wT, rT))))
      }(TT, null), NT
    }
    class zr {
      constructor() {
        Yd(this, "idNodeMap", new Map), Yd(this, "nodeMetaMap", new WeakMap)
      }
      getId(TT) {
        var wT;
        if (!TT) return -1;
        return (null == (wT = this.getMeta(TT)) ? void 0 : wT.id) ?? -1
      }
      YH(TT) {
        return this.idNodeMap.get(TT) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(TT) {
        return this.nodeMetaMap.get(TT) || null
      }
      removeNodeFromMap(TT) {
        const wT = this.getId(TT);
        this.idNodeMap.delete(wT), TT.childNodes && TT.childNodes.forEach((TT => this.removeNodeFromMap(TT)))
      }
      has(TT) {
        return this.idNodeMap.has(TT)
      }
      hasNode(TT) {
        return this.nodeMetaMap.has(TT)
      }
      add(TT, wT) {
        const NT = wT.id;
        this.idNodeMap.set(NT, TT), this.nodeMetaMap.set(TT, wT)
      }
      replace(TT, wT) {
        const NT = this.YH(TT);
        if (NT) {
          const TT = this.nodeMetaMap.get(NT);
          TT && this.nodeMetaMap.set(wT, TT)
        }
        this.idNodeMap.set(TT, wT)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function sr(TT, wT) {
      switch (TT.RRNodeType) {
        case Iy.Document:
          return {
            id: wT, type: TT.RRNodeType, childNodes: []
          };
        case Iy.DocumentType: {
          const NT = TT;
          return {
            id: wT,
            type: TT.RRNodeType,
            name: NT.name,
            publicId: NT.publicId,
            systemId: NT.systemId
          }
        }
        case Iy.Element:
          return {
            id: wT, type: TT.RRNodeType, tagName: TT.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Iy.Text:
        case Iy.Comment:
          return {
            id: wT, type: TT.RRNodeType, textContent: TT.textContent || ""
          };
        case Iy.CDATA:
          return {
            id: wT, type: TT.RRNodeType, textContent: ""
          }
      }
    }
    const ar = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      pr = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      nr = {},
      vr = {};

    function Jr(TT) {
      if (nr[TT]) return nr[TT];
      const wT = globalThis[TT],
        NT = wT.prototype,
        dT = TT in ar ? ar[TT] : void 0,
        yT = Boolean(dT && dT.every((TT => {
          var wT, dT;
          return Boolean(null == (dT = null == (wT = Object.getOwnPropertyDescriptor(NT, TT)) ? void 0 : wT.get) ? void 0 : dT.toString().includes("[native code]"))
        }))),
        rT = TT in pr ? pr[TT] : void 0,
        xT = Boolean(rT && rT.every((TT => {
          var wT;
          return "function" === typeof NT[TT] && (null == (wT = NT[TT]) ? void 0 : wT.toString().includes("[native code]"))
        })));
      if (yT && xT && !globalThis.Zone) return nr[TT] = wT.prototype, wT.prototype;
      try {
        const dT = document.createElement("iframe");
        dT.style.display = "none", document.body.appendChild(dT);
        const yT = dT.contentWindow;
        if (!yT) return wT.prototype;
        const rT = yT[TT].prototype;
        if (!rT) return dT.remove(), NT;
        const xT = navigator.userAgent;
        return xT.includes("Safari") && !xT.includes("Chrome") ? (dT.classList.add("rr-block"), dT.setAttribute("__rrwebUntaintedMutationObserver", ""), vr[TT] = () => dT.remove()) : dT.remove(), nr[TT] = rT
      } catch {
        return NT
      }
    }
    const Or = {};

    function Cr(TT, wT, NT) {
      var dT, yT;
      const rT = null == (dT = Or[TT]) ? void 0 : dT[NT];
      if (rT) return rT.call(wT);
      const xT = Jr(TT),
        YT = null == (yT = Object.getOwnPropertyDescriptor(xT, NT)) ? void 0 : yT.get;
      return YT ? ((Or[TT] || (Or[TT] = {}))[NT] = YT, YT.call(wT)) : wT[NT]
    }
    const Zr = {};

    function Ir(TT, wT, NT) {
      const dT = `${TT}.${String(NT)}`;
      if (Zr[dT]) return Zr[dT].bind(wT);
      const yT = Jr(TT)[NT];
      return "function" !== typeof yT ? wT[NT] : (Zr[dT] = yT, yT.bind(wT))
    }

    function tr() {
      return [Jr("MutationObserver").constructor, vr.MutationObserver ?? (() => {})]
    }
    let Qr = Date.now;

    function Hr(TT, wT, NT) {
      try {
        if (!(wT in TT)) return () => {};
        const dT = TT[wT],
          yT = NT(dT);
        return "function" === typeof yT && (yT.prototype = yT.prototype || {}, Object.defineProperties(yT, {
          __rrweb_original__: {
            enumerable: !1,
            value: dT
          }
        })), TT[wT] = yT, () => {
          TT[wT] = dT
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Qr = () => (new Date).getTime());
    const Tx = {
      ownerDocument: function(TT) {
        return Cr("Node", TT, "ownerDocument")
      },
      childNodes: function(TT) {
        return Cr("Node", TT, "childNodes")
      },
      parentNode: function(TT) {
        return Cr("Node", TT, "parentNode")
      },
      parentElement: function(TT) {
        return Cr("Node", TT, "parentElement")
      },
      textContent: function(TT) {
        return Cr("Node", TT, "textContent")
      },
      firstChild: function(TT) {
        return Cr("Node", TT, "firstChild")
      },
      lastChild: function(TT) {
        return Cr("Node", TT, "lastChild")
      },
      nextSibling: function(TT) {
        return Cr("Node", TT, "nextSibling")
      },
      previousSibling: function(TT) {
        return Cr("Node", TT, "previousSibling")
      },
      contains: function(TT, wT) {
        return Ir("Node", TT, "contains")(wT)
      },
      getRootNode: function(TT) {
        return Ir("Node", TT, "getRootNode")()
      },
      host: function(TT) {
        return TT && "host" in TT ? Cr("ShadowRoot", TT, "host") : null
      },
      styleSheets: function(TT) {
        return TT.styleSheets
      },
      shadowRoot: function(TT) {
        return TT && "shadowRoot" in TT ? Cr("Element", TT, "shadowRoot") : null
      },
      querySelector: function(TT, wT) {
        return Cr("Element", TT, "querySelector")(wT)
      },
      querySelectorAll: function(TT, wT) {
        return Cr("Element", TT, "querySelectorAll")(wT)
      },
      nowTimestamp: Qr,
      mutationObserverCtor: tr,
      patch: Hr
    };

    function wx(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const dT = {
        capture: !0,
        passive: !0
      };
      return NT.addEventListener(TT, wT, dT), () => NT.removeEventListener(TT, wT, dT)
    }
    const Nx = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let dx = {
      map: {},
      getId: () => (console.error(Nx), -1),
      YH: () => (console.error(Nx), null),
      removeNodeFromMap() {
        console.error(Nx)
      },
      has: () => (console.error(Nx), !1),
      reset() {
        console.error(Nx)
      }
    };

    function yx(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        dT = null,
        yT = 0;
      return function() {
        for (var rT = arguments.length, xT = new Array(rT), YT = 0; YT < rT; YT++) xT[YT] = arguments[YT];
        const GT = Date.now();
        yT || !1 !== NT.leading || (yT = GT);
        const oT = wT - (GT - yT),
          VT = this;
        oT <= 0 || oT > wT ? (dT && (clearTimeout(dT), dT = null), yT = GT, TT.apply(VT, xT)) : dT || !1 === NT.trailing || (dT = setTimeout((() => {
          yT = !1 === NT.leading ? 0 : Date.now(), dT = null, TT.apply(VT, xT)
        }), oT))
      }
    }

    function rx(TT, wT, NT, dT) {
      let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const rT = yT.Object.getOwnPropertyDescriptor(TT, wT);
      return yT.Object.defineProperty(TT, wT, dT ? NT : {
        set(TT) {
          setTimeout((() => {
            NT.set.call(this, TT)
          }), 0), rT && rT.set && rT.set.call(this, TT)
        }
      }), () => rx(TT, wT, rT || {}, !0)
    }

    function xx(TT) {
      var wT, NT, dT, yT;
      const rT = TT.document;
      return {
        left: rT.scrollingElement ? rT.scrollingElement.scrollLeft : void 0 !== TT.pageXOffset ? TT.pageXOffset : rT.documentElement.scrollLeft || (null == rT ? void 0 : rT.body) && (null == (wT = Tx.parentElement(rT.body)) ? void 0 : wT.scrollLeft) || (null == (NT = null == rT ? void 0 : rT.body) ? void 0 : NT.scrollLeft) || 0,
        top: rT.scrollingElement ? rT.scrollingElement.scrollTop : void 0 !== TT.pageYOffset ? TT.pageYOffset : (null == rT ? void 0 : rT.documentElement.scrollTop) || (null == rT ? void 0 : rT.body) && (null == (dT = Tx.parentElement(rT.body)) ? void 0 : dT.scrollTop) || (null == (yT = null == rT ? void 0 : rT.body) ? void 0 : yT.scrollTop) || 0
      }
    }

    function Yx() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Gx() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function ox(TT) {
      if (!TT) return null;
      return TT.nodeType === TT.ELEMENT_NODE ? TT : Tx.parentElement(TT)
    }

    function Vx(TT, wT, NT, dT) {
      if (!TT) return !1;
      const yT = ox(TT);
      if (!yT) return !1;
      try {
        if ("string" === typeof wT) {
          if (yT.classList.contains(wT)) return !0;
          if (dT && null !== yT.closest("." + wT)) return !0
        } else if (dw(yT, wT, dT)) return !0
      } catch (rT) {}
      if (NT) {
        if (yT.matches(NT)) return !0;
        if (dT && null !== yT.closest(NT)) return !0
      }
      return !1
    }

    function hx(TT, wT) {
      return -1 !== wT.getId(TT)
    }

    function mx(TT, wT, NT) {
      return !("TITLE" !== TT.tagName || !NT.headTitleMutations) || -2 === wT.getId(TT)
    }

    function Wx(TT, wT) {
      if (uT(TT)) return !1;
      const NT = wT.getId(TT);
      if (!wT.has(NT)) return !0;
      const dT = Tx.parentNode(TT);
      return (!dT || dT.nodeType !== TT.DOCUMENT_NODE) && (!dT || Wx(dT, wT))
    }

    function Bx(TT) {
      return Boolean(TT.changedTouches)
    }

    function Fx() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in TT && !TT.NodeList.prototype.forEach && (TT.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in TT && !TT.DOMTokenList.prototype.forEach && (TT.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Rx(TT) {
      const wT = {},
        NT = (TT, NT) => {
          const dT = {
            value: TT,
            parent: NT,
            children: []
          };
          return wT[TT.node.id] = dT, dT
        },
        dT = [];
      for (const yT of TT) {
        const {
          nextId: TT,
          parentId: rT
        } = yT;
        if (TT && TT in wT) {
          const rT = wT[TT];
          if (rT.parent) {
            const TT = rT.parent.children.indexOf(rT);
            rT.parent.children.splice(TT, 0, NT(yT, rT.parent))
          } else {
            const TT = dT.indexOf(rT);
            dT.splice(TT, 0, NT(yT, null))
          }
        } else if (rT in wT) {
          const TT = wT[rT];
          TT.children.push(NT(yT, TT))
        } else dT.push(NT(yT, null))
      }
      return dT
    }

    function Sx(TT, wT) {
      wT(TT.value);
      for (let NT = TT.children.length - 1; NT >= 0; NT--) Sx(TT.children[NT], wT)
    }

    function Ax(TT, wT) {
      return Boolean("IFRAME" === TT.nodeName && wT.getMeta(TT))
    }

    function Dx(TT, wT) {
      return Boolean("LINK" === TT.nodeName && TT.nodeType === TT.ELEMENT_NODE && TT.getAttribute && "stylesheet" === TT.getAttribute("rel") && wT.getMeta(TT))
    }

    function Mx(TT, wT) {
      var NT, dT;
      const yT = null == (dT = null == (NT = TT.ownerDocument) ? void 0 : NT.defaultView) ? void 0 : dT.frameElement;
      if (!yT || yT === wT) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const rT = yT.getBoundingClientRect(),
        xT = Mx(yT, wT),
        YT = rT.height / yT.clientHeight;
      return {
        x: rT.x * xT.relativeScale + xT.x,
        y: rT.y * xT.relativeScale + xT.y,
        relativeScale: YT,
        absoluteScale: xT.absoluteScale * YT
      }
    }

    function ux(TT) {
      return !!TT && (TT instanceof dr && "shadowRoot" in TT ? Boolean(TT.shadowRoot) : Boolean(Tx.shadowRoot(TT)))
    }

    function fx(TT, wT) {
      const NT = null == TT ? void 0 : TT[wT[0]];
      return NT ? 1 === wT.length ? NT : fx(NT.cssRules, wT.slice(1)) : null
    }

    function kx(TT) {
      const wT = [...TT],
        NT = wT.pop();
      return {
        positions: wT,
        index: NT
      }
    }

    function Xx(TT) {
      const wT = new Set,
        NT = [];
      for (let dT = TT.length; dT--;) {
        const yT = TT[dT];
        wT.has(yT.id) || (NT.push(yT), wT.add(yT.id))
      }
      return NT
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (dx = new Proxy(dx, {
      get: (TT, wT, NT) => ("map" === wT && console.error(Nx), Reflect.get(TT, wT, NT))
    }));
    class Ux {
      constructor() {
        rT(this, "id", 1), rT(this, "styleIDMap", new WeakMap), rT(this, "idStyleMap", new Map)
      }
      getId(TT) {
        return this.styleIDMap.get(TT) ?? -1
      }
      has(TT) {
        return this.styleIDMap.has(TT)
      }
      add(TT, wT) {
        if (this.has(TT)) return this.getId(TT);
        let NT;
        return NT = void 0 === wT ? this.id++ : wT, this.styleIDMap.set(TT, NT), this.idStyleMap.set(NT, TT), NT
      }
      getStyle(TT) {
        return this.idStyleMap.get(TT) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function lx(TT) {
      var wT;
      let NT = null;
      return "getRootNode" in TT && (null == (wT = Tx.getRootNode(TT)) ? void 0 : wT.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Tx.host(Tx.getRootNode(TT)) && (NT = Tx.host(Tx.getRootNode(TT))), NT
    }

    function bx(TT) {
      let wT, NT = TT;
      for (; wT = lx(NT);) NT = wT;
      return NT
    }

    function gx(TT) {
      const wT = Tx.ownerDocument(TT);
      if (!wT) return !1;
      const NT = bx(TT);
      return Tx.contains(wT, NT)
    }

    function ex(TT) {
      const wT = Tx.ownerDocument(TT);
      return !!wT && (Tx.contains(wT, TT) || gx(TT))
    }
    Symbol.toStringTag;
    var Lx = (TT => (TT[TT.DomContentLoaded = 0] = "DomContentLoaded", TT[TT.Load = 1] = "Load", TT[TT.FullSnapshot = 2] = "FullSnapshot", TT[TT.IncrementalSnapshot = 3] = "IncrementalSnapshot", TT[TT.Meta = 4] = "Meta", TT[TT.Custom = 5] = "Custom", TT[TT.Plugin = 6] = "Plugin", TT[TT.Asset = 7] = "Asset", TT))(Lx || {}),
      Ex = (TT => (TT[TT.Mutation = 0] = "Mutation", TT[TT.MouseMove = 1] = "MouseMove", TT[TT.MouseInteraction = 2] = "MouseInteraction", TT[TT.Scroll = 3] = "Scroll", TT[TT.ViewportResize = 4] = "ViewportResize", TT[TT.Input = 5] = "Input", TT[TT.TouchMove = 6] = "TouchMove", TT[TT.MediaInteraction = 7] = "MediaInteraction", TT[TT.StyleSheetRule = 8] = "StyleSheetRule", TT[TT.CanvasMutation = 9] = "CanvasMutation", TT[TT.Font = 10] = "Font", TT[TT.Log = 11] = "Log", TT[TT.Drag = 12] = "Drag", TT[TT.StyleDeclaration = 13] = "StyleDeclaration", TT[TT.Selection = 14] = "Selection", TT[TT.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", TT[TT.CustomElement = 16] = "CustomElement", TT))(Ex || {}),
      ix = (TT => (TT[TT.MouseUp = 0] = "MouseUp", TT[TT.MouseDown = 1] = "MouseDown", TT[TT.Click = 2] = "Click", TT[TT.ContextMenu = 3] = "ContextMenu", TT[TT.DblClick = 4] = "DblClick", TT[TT.Focus = 5] = "Focus", TT[TT.Blur = 6] = "Blur", TT[TT.TouchStart = 7] = "TouchStart", TT[TT.TouchMove_Departed = 8] = "TouchMove_Departed", TT[TT.TouchEnd = 9] = "TouchEnd", TT[TT.TouchCancel = 10] = "TouchCancel", TT))(ix || {}),
      cx = (TT => (TT[TT.Mouse = 0] = "Mouse", TT[TT.Pen = 1] = "Pen", TT[TT.Touch = 2] = "Touch", TT))(cx || {}),
      Kx = (TT => (TT[TT["2D"] = 0] = "2D", TT[TT.WebGL = 1] = "WebGL", TT[TT.WebGL2 = 2] = "WebGL2", TT))(Kx || {}),
      jx = (TT => (TT[TT.Play = 0] = "Play", TT[TT.Pause = 1] = "Pause", TT[TT.Seeked = 2] = "Seeked", TT[TT.VolumeChange = 3] = "VolumeChange", TT[TT.RateChange = 4] = "RateChange", TT))(jx || {}),
      Px = (TT => (TT.Start = "start", TT.Pause = "pause", TT.Resume = "resume", TT.Resize = "resize", TT.Finish = "finish", TT.FullsnapshotRebuilded = "fullsnapshot-rebuilded", TT.LoadStylesheetStart = "load-stylesheet-start", TT.LoadStylesheetEnd = "load-stylesheet-end", TT.SkipStart = "skip-start", TT.SkipEnd = "skip-end", TT.MouseInteraction = "mouse-interaction", TT.EventCast = "event-cast", TT.CustomEvent = "custom-event", TT.Flush = "flush", TT.StateChange = "state-change", TT.PlayBack = "play-back", TT.Destroy = "destroy", TT))(Px || {}),
      qx = (TT => (TT[TT.Document = 0] = "Document", TT[TT.DocumentType = 1] = "DocumentType", TT[TT.Element = 2] = "Element", TT[TT.Text = 3] = "Text", TT[TT.CDATA = 4] = "CDATA", TT[TT.Comment = 5] = "Comment", TT))(qx || {});
    const zx = (TT, wT) => `${TT}@${wT}`;
    class sx {
      constructor() {
        rT(this, "frozen", !1), rT(this, "locked", !1), rT(this, "texts", []), rT(this, "attributes", []), rT(this, "attributeMap", new WeakMap), rT(this, "removes", []), rT(this, "mapRemoves", []), rT(this, "movedMap", {}), rT(this, "addedSet", new Set), rT(this, "movedSet", new Set), rT(this, "droppedSet", new Set), rT(this, "removesSubTreeCache", new Set), rT(this, "mutationCb"), rT(this, "blockClass"), rT(this, "blockSelector"), rT(this, "maskTextClass"), rT(this, "maskTextSelector"), rT(this, "inlineStylesheet"), rT(this, "maskInputOptions"), rT(this, "maskTextFn"), rT(this, "maskInputFn"), rT(this, "keepIframeSrcFn"), rT(this, "recordCanvas"), rT(this, "inlineImages"), rT(this, "slimDOMOptions"), rT(this, "dataURLOptions"), rT(this, "doc"), rT(this, "mirror"), rT(this, "iframeManager"), rT(this, "stylesheetManager"), rT(this, "shadowDomManager"), rT(this, "canvasManager"), rT(this, "processedNodeManager"), rT(this, "unattachedDoc"), rT(this, "processMutations", (TT => {
          TT.forEach(this.processMutation), this.emit()
        })), rT(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const TT = [],
            wT = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const hT of this.movedSet) {
            const TT = Tx.parentNode(hT);
            this.removesSubTreeCache.has(TT) && !this.movedSet.has(TT) || this.addedSet.add(hT)
          }
          let NT = null,
            dT = null,
            yT = -1,
            rT = null,
            xT = !1;
          const YT = new Set,
            GT = this.addedSet.values();
          let oT = GT.next();
          for (; this.addedSet.size;) {
            if (null !== NT && this.addedSet.has(Tx.previousSibling(NT))) rT = NT, NT = Tx.previousSibling(NT);
            else {
              for (this.addedSet.has(oT.value) || (oT = GT.next()), NT = oT.value; dT = Tx.parentNode(NT), this.addedSet.has(dT);) NT = dT;
              if (YT.has(dT)) dT = null;
              else if (dT) {
                if (ex(dT) ? (xT = px(this.droppedSet, dT) || this.removesSubTreeCache.has(dT), xT && px(this.movedSet, NT) && (xT = !1)) : xT = !0, this.addedSet.has(Tx.lastChild(dT))) NT = Tx.lastChild(dT), rT = null;
                else
                  for (; rT = Tx.nextSibling(NT), this.addedSet.has(rT);) NT = rT;
                if (yT = uT(dT) ? this.mirror.getId(lx(NT)) : this.mirror.getId(dT), -1 === yT && dT.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const TT = Tx.host(dT);
                  yT = this.mirror.getId(TT)
                }
              }
            }
            if (this.addedSet.delete(NT), !dT || -1 === yT) {
              YT.add(NT);
              continue
            }
            if (xT) {
              this.droppedSet.add(NT);
              continue
            }
            let VT = !1;
            if (NT.nodeType === Node.TEXT_NODE) {
              const TT = dT.tagName;
              if ("TEXTAREA" === TT) continue;
              "STYLE" === TT && wT.has(yT) && (VT = !0)
            }
            let hT = rT ? this.mirror.getId(rT) : null;
            for (; - 2 === hT;) rT = rT && Tx.nextSibling(rT), hT = rT && this.mirror.getId(rT);
            if (-1 === hT) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", rT), NT = null;
              continue
            }
            const mT = Gw(NT, {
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
              onSerialize: TT => {
                Ax(TT, this.mirror) && this.iframeManager.addIframe(TT), Dx(TT, this.mirror) && this.stylesheetManager.trackLinkElement(TT), ux(NT) && this.shadowDomManager.addShadowRoot(Tx.shadowRoot(NT), this.doc)
              },
              onIframeLoad: (TT, wT) => {
                this.iframeManager.attachIframe(TT, wT), this.shadowDomManager.observeAttachShadow(TT)
              },
              onStylesheetLoad: (TT, wT) => {
                this.stylesheetManager.attachLinkElement(TT, wT)
              },
              cssCaptured: VT
            });
            mT && (TT.push({
              parentId: yT,
              nextId: hT,
              node: mT
            }), wT.add(mT.id))
          }
          const VT = {
            texts: this.texts.map((TT => {
              const wT = TT.node,
                NT = Tx.parentNode(wT);
              return NT && "TEXTAREA" === NT.tagName && this.genTextAreaValueMutation(NT), {
                id: this.mirror.getId(wT),
                value: TT.value
              }
            })).filter((TT => !wT.has(TT.id))).filter((TT => this.mirror.has(TT.id))),
            attributes: this.attributes.map((TT => {
              const {
                attributes: wT
              } = TT;
              if ("string" === typeof wT.style) {
                const NT = JSON.stringify(TT.styleDiff),
                  dT = JSON.stringify(TT._unchangedStyles);
                NT.length < wT.style.length && (NT + dT).split("var(").length === wT.style.split("var(").length && (wT.style = TT.styleDiff)
              }
              return {
                id: this.mirror.getId(TT.node),
                attributes: wT
              }
            })).filter((TT => !wT.has(TT.id))).filter((TT => this.mirror.has(TT.id))),
            removes: this.removes,
            adds: TT
          };
          (VT.texts.length || VT.attributes.length || VT.removes.length || VT.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(VT))
        })), rT(this, "genTextAreaValueMutation", (TT => {
          let wT = this.attributeMap.get(TT);
          wT || (wT = {
            node: TT,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(wT), this.attributeMap.set(TT, wT));
          const NT = Array.from(Tx.childNodes(TT), (TT => Tx.textContent(TT) || "")).join("");
          wT.attributes.value = bT({
            element: TT,
            maskInputOptions: this.maskInputOptions,
            tagName: TT.tagName,
            type: LT(TT),
            value: NT,
            maskInputFn: this.maskInputFn
          })
        })), rT(this, "processMutation", (TT => {
          if (!mx(TT.target, this.mirror, this.slimDOMOptions)) switch (TT.type) {
            case "characterData": {
              const wT = Tx.textContent(TT.target);
              Vx(TT.target, this.blockClass, this.blockSelector, !1) || wT === TT.oldValue || this.texts.push({
                value: yw(TT.target, this.maskTextClass, this.maskTextSelector, !0) && wT ? this.maskTextFn ? this.maskTextFn(wT, ox(TT.target)) : wT.replace(/[\S]/g, "*") : wT,
                node: TT.target
              });
              break
            }
            case "attributes": {
              const NT = TT.target,
                dT = gT(NT.tagName);
              let yT = TT.attributeName,
                rT = TT.target.getAttribute(yT);
              if ("value" === yT) {
                const TT = LT(NT);
                rT = bT({
                  element: NT,
                  maskInputOptions: this.maskInputOptions,
                  tagName: NT.tagName,
                  type: TT,
                  value: rT,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Vx(TT.target, this.blockClass, this.blockSelector, !1) || rT === TT.oldValue) return;
              let xT = this.attributeMap.get(TT.target);
              if ("iframe" === dT && "src" === yT && !this.keepIframeSrcFn(rT)) {
                if (NT.contentDocument) return;
                yT = "rr_src"
              }
              if (xT || (xT = {
                  node: TT.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(xT), this.attributeMap.set(TT.target, xT)), "type" === yT && "input" === dT && "password" === (TT.oldValue || "").toLowerCase() && NT.setAttribute("data-rr-is-password", "true"), !Nw(dT, yT))
                if (xT.attributes[yT] = ww(this.doc, dT, gT(yT), rT), "style" === yT) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (wT) {
                    this.unattachedDoc = this.doc
                  }
                  const dT = this.unattachedDoc.createElement("span");
                  TT.oldValue && dT.setAttribute("style", TT.oldValue);
                  for (const TT of Array.from(NT.style)) {
                    const wT = NT.style.getPropertyValue(TT),
                      yT = NT.style.getPropertyPriority(TT);
                    wT !== dT.style.getPropertyValue(TT) || yT !== dT.style.getPropertyPriority(TT) ? xT.styleDiff[TT] = "" === yT ? wT : [wT, yT] : xT._unchangedStyles[TT] = [wT, yT]
                  }
                  for (const TT of Array.from(dT.style)) "" === NT.style.getPropertyValue(TT) && (xT.styleDiff[TT] = !1)
                } else "open" === yT && "DIALOG" === NT.tagName && (NT.matches("dialog:modal") ? xT.attributes.rr_open_mode = "modal" : xT.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Vx(TT.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === TT.target.tagName) return void this.genTextAreaValueMutation(TT.target);
              TT.addedNodes.forEach((wT => this.genAdds(wT, TT.target))), TT.removedNodes.forEach((wT => {
                const NT = this.mirror.getId(wT),
                  dT = uT(TT.target) ? this.mirror.getId(Tx.host(TT.target)) : this.mirror.getId(TT.target);
                Vx(TT.target, this.blockClass, this.blockSelector, !1) || mx(wT, this.mirror, this.slimDOMOptions) || !hx(wT, this.mirror) || (this.addedSet.has(wT) ? (ax(this.addedSet, wT), this.droppedSet.add(wT)) : this.addedSet.has(TT.target) && -1 === NT || Wx(TT.target, this.mirror) || (this.movedSet.has(wT) && this.movedMap[zx(NT, dT)] ? ax(this.movedSet, wT) : (this.removes.push({
                  parentId: dT,
                  id: NT,
                  isShadow: !(!uT(TT.target) || !fT(TT.target)) || void 0
                }), function(TT, wT) {
                  const NT = [TT];
                  for (; NT.length;) {
                    const TT = NT.pop();
                    wT.has(TT) || (wT.add(TT), Tx.childNodes(TT).forEach((TT => NT.push(TT))))
                  }
                }(wT, this.removesSubTreeCache))), this.mapRemoves.push(wT))
              }))
          }
        })), rT(this, "genAdds", ((TT, wT) => {
          if (!this.processedNodeManager.inOtherBuffer(TT, this) && !this.addedSet.has(TT) && !this.movedSet.has(TT)) {
            if (this.mirror.hasNode(TT)) {
              if (mx(TT, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(TT);
              let NT = null;
              wT && this.mirror.hasNode(wT) && (NT = this.mirror.getId(wT)), NT && -1 !== NT && (this.movedMap[zx(this.mirror.getId(TT), NT)] = !0)
            } else this.addedSet.add(TT), this.droppedSet.delete(TT);
            Vx(TT, this.blockClass, this.blockSelector, !1) || (Tx.childNodes(TT).forEach((TT => this.genAdds(TT))), ux(TT) && Tx.childNodes(Tx.shadowRoot(TT)).forEach((wT => {
              this.processedNodeManager.add(wT, this), this.genAdds(wT, TT)
            })))
          }
        }))
      }
      init(TT) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((wT => {
          this[wT] = TT[wT]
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

    function ax(TT, wT) {
      TT.delete(wT), Tx.childNodes(wT).forEach((wT => ax(TT, wT)))
    }

    function px(TT, wT) {
      return 0 !== TT.size && nx(TT, wT)
    }

    function nx(TT, wT) {
      if (TT.has(wT)) return !0;
      const NT = Tx.parentNode(wT);
      return !!NT && nx(TT, NT)
    }
    let vx;
    const Jx = TT => {
        if (!vx) return TT;
        return function() {
          try {
            return TT(...arguments)
          } catch (wT) {
            if (vx && !0 === vx(wT)) return;
            throw wT
          }
        }
      },
      Ox = [];

    function Cx(TT) {
      try {
        if ("composedPath" in TT) {
          const wT = TT.composedPath();
          if (wT.length) return wT[0]
        } else if ("path" in TT && TT.path.length) return TT.path[0]
      } catch {}
      return TT && TT.target
    }

    function Zx(TT, wT) {
      const NT = new sx;
      Ox.push(NT), NT.init(TT);
      const [dT, yT] = tr(), rT = new dT(Jx(NT.processMutations.bind(NT)));
      return rT.observe(wT, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [rT, yT]
    }

    function Ix(TT) {
      let {
        mouseInteractionCb: wT,
        doc: NT,
        mirror: dT,
        blockClass: yT,
        blockSelector: rT,
        sampling: xT
      } = TT;
      if (!1 === xT.mouseInteraction) return () => {};
      const YT = !0 === xT.mouseInteraction || void 0 === xT.mouseInteraction ? {} : xT.mouseInteraction,
        GT = [];
      let oT = null;
      return Object.keys(ix).filter((TT => Number.isNaN(Number(TT)) && !TT.endsWith("_Departed") && !1 !== YT[TT])).forEach((TT => {
        let xT = gT(TT);
        const YT = (TT => NT => {
          const xT = Cx(NT);
          if (Vx(xT, yT, rT, !0)) return;
          let YT = null,
            GT = TT;
          if ("pointerType" in NT) {
            switch (NT.pointerType) {
              case "mouse":
                YT = cx.Mouse;
                break;
              case "touch":
                YT = cx.Touch;
                break;
              case "pen":
                YT = cx.Pen
            }
            YT === cx.Touch ? ix[TT] === ix.MouseDown ? GT = "TouchStart" : ix[TT] === ix.MouseUp && (GT = "TouchEnd") : cx.Pen
          } else Bx(NT) && (YT = cx.Touch);
          null !== YT ? (oT = YT, (GT.startsWith("Touch") && YT === cx.Touch || GT.startsWith("Mouse") && YT === cx.Mouse) && (YT = null)) : ix[TT] === ix.Click && (YT = oT, oT = null);
          const VT = Bx(NT) ? NT.changedTouches[0] : NT;
          if (!VT) return;
          const hT = dT.getId(xT),
            {
              clientX: mT,
              clientY: WT
            } = VT;
          Jx(wT)({
            type: ix[GT],
            id: hT,
            x: mT,
            y: WT,
            ...null !== YT && {
              pointerType: YT
            }
          })
        })(TT);
        if (window.PointerEvent) switch (ix[TT]) {
          case ix.MouseDown:
          case ix.MouseUp:
            xT = xT.replace("mouse", "pointer");
            break;
          case ix.TouchStart:
          case ix.TouchEnd:
            return
        }
        GT.push(wx(xT, YT, NT))
      })), Jx((() => {
        GT.forEach((TT => TT()))
      }))
    }

    function tx(TT) {
      let {
        scrollCb: wT,
        doc: NT,
        mirror: dT,
        blockClass: yT,
        blockSelector: rT,
        sampling: xT
      } = TT;
      const YT = Jx(yx(Jx((TT => {
        const xT = Cx(TT);
        if (!xT || Vx(xT, yT, rT, !0)) return;
        const YT = dT.getId(xT);
        if (xT === NT && NT.defaultView) {
          const TT = xx(NT.defaultView);
          wT({
            id: YT,
            x: TT.left,
            y: TT.top
          })
        } else wT({
          id: YT,
          x: xT.scrollLeft,
          y: xT.scrollTop
        })
      })), xT.scroll || 100));
      return wx("scroll", YT, NT)
    }
    const Qx = ["INPUT", "TEXTAREA", "SELECT"],
      Hx = new WeakMap;

    function TY(TT) {
      return function TT(wT, NT) {
        if (yY("CSSGroupingRule") && wT.parentRule instanceof CSSGroupingRule || yY("CSSMediaRule") && wT.parentRule instanceof CSSMediaRule || yY("CSSSupportsRule") && wT.parentRule instanceof CSSSupportsRule || yY("CSSConditionRule") && wT.parentRule instanceof CSSConditionRule) {
          const dT = Array.from(wT.parentRule.cssRules).indexOf(wT);
          return NT.unshift(dT), TT(wT.parentRule, NT)
        }
        if (wT.parentStyleSheet) {
          const TT = Array.from(wT.parentStyleSheet.cssRules).indexOf(wT);
          NT.unshift(TT)
        }
        return NT
      }(TT, [])
    }

    function wY(TT, wT, NT) {
      let dT, yT;
      return TT ? (TT.ownerNode ? dT = wT.getId(TT.ownerNode) : yT = NT.getId(TT), {
        styleId: yT,
        id: dT
      }) : {}
    }

    function NY(TT, wT) {
      let {
        mirror: NT,
        stylesheetManager: dT
      } = TT;
      var yT, rT, xT;
      let YT = null;
      YT = "#document" === wT.nodeName ? NT.getId(wT) : NT.getId(Tx.host(wT));
      const GT = "#document" === wT.nodeName ? null == (yT = wT.defaultView) ? void 0 : yT.Document : null == (xT = null == (rT = wT.ownerDocument) ? void 0 : rT.defaultView) ? void 0 : xT.ShadowRoot,
        oT = (null == GT ? void 0 : GT.prototype) ? Object.getOwnPropertyDescriptor(null == GT ? void 0 : GT.prototype, "adoptedStyleSheets") : void 0;
      return null !== YT && -1 !== YT && GT && oT ? (Object.defineProperty(wT, "adoptedStyleSheets", {
        configurable: oT.configurable,
        enumerable: oT.enumerable,
        get() {
          var TT;
          return null == (TT = oT.get) ? void 0 : TT.call(this)
        },
        set(TT) {
          var wT;
          const NT = null == (wT = oT.set) ? void 0 : wT.call(this, TT);
          if (null !== YT && -1 !== YT) try {
            dT.adoptStyleSheets(TT, YT)
          } catch (yT) {}
          return NT
        }
      }), Jx((() => {
        Object.defineProperty(wT, "adoptedStyleSheets", {
          configurable: oT.configurable,
          enumerable: oT.enumerable,
          get: oT.get,
          set: oT.set
        })
      }))) : () => {}
    }

    function dY(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const NT = TT.doc.defaultView;
      if (!NT) return () => {};
      let dT;
      ! function(TT, wT) {
        const {
          mutationCb: NT,
          mousemoveCb: dT,
          mouseInteractionCb: yT,
          scrollCb: rT,
          viewportResizeCb: xT,
          inputCb: YT,
          mediaInteractionCb: GT,
          styleSheetRuleCb: oT,
          styleDeclarationCb: VT,
          canvasMutationCb: hT,
          fontCb: mT,
          selectionCb: WT,
          customElementCb: BT
        } = TT;
        TT.mutationCb = function() {
          wT.mutation && wT.mutation(...arguments), NT(...arguments)
        }, TT.mousemoveCb = function() {
          wT.mousemove && wT.mousemove(...arguments), dT(...arguments)
        }, TT.mouseInteractionCb = function() {
          wT.mouseInteraction && wT.mouseInteraction(...arguments), yT(...arguments)
        }, TT.scrollCb = function() {
          wT.scroll && wT.scroll(...arguments), rT(...arguments)
        }, TT.viewportResizeCb = function() {
          wT.viewportResize && wT.viewportResize(...arguments), xT(...arguments)
        }, TT.inputCb = function() {
          wT.input && wT.input(...arguments), YT(...arguments)
        }, TT.mediaInteractionCb = function() {
          wT.mediaInteaction && wT.mediaInteaction(...arguments), GT(...arguments)
        }, TT.styleSheetRuleCb = function() {
          wT.styleSheetRule && wT.styleSheetRule(...arguments), oT(...arguments)
        }, TT.styleDeclarationCb = function() {
          wT.styleDeclaration && wT.styleDeclaration(...arguments), VT(...arguments)
        }, TT.canvasMutationCb = function() {
          wT.canvasMutation && wT.canvasMutation(...arguments), hT(...arguments)
        }, TT.fontCb = function() {
          wT.font && wT.font(...arguments), mT(...arguments)
        }, TT.selectionCb = function() {
          wT.selection && wT.selection(...arguments), WT(...arguments)
        }, TT.customElementCb = function() {
          wT.customElement && wT.customElement(...arguments), BT(...arguments)
        }
      }(TT, wT);
      let yT = () => {};
      TT.recordDOM && ([dT, yT] = Zx(TT, TT.doc));
      const rT = function(TT) {
          let {
            mousemoveCb: wT,
            sampling: NT,
            doc: dT,
            mirror: yT
          } = TT;
          if (!1 === NT.mousemove) return () => {};
          const rT = "number" === typeof NT.mousemove ? NT.mousemove : 50,
            xT = "number" === typeof NT.mousemoveCallback ? NT.mousemoveCallback : 500;
          let YT, GT = [];
          const oT = yx(Jx((TT => {
              const NT = Date.now() - YT;
              wT(GT.map((TT => (TT.timeOffset -= NT, TT))), TT), GT = [], YT = null
            })), xT),
            VT = Jx(yx(Jx((TT => {
              const wT = Cx(TT),
                {
                  clientX: NT,
                  clientY: dT
                } = Bx(TT) ? TT.changedTouches[0] : TT;
              YT || (YT = Qr()), GT.push({
                x: NT,
                y: dT,
                id: yT.getId(wT),
                timeOffset: Qr() - YT
              }), oT("undefined" !== typeof DragEvent && TT instanceof DragEvent ? Ex.Drag : TT instanceof MouseEvent ? Ex.MouseMove : Ex.TouchMove)
            })), rT, {
              trailing: !1
            })),
            hT = [wx("mousemove", VT, dT), wx("touchmove", VT, dT), wx("drag", VT, dT)];
          return Jx((() => {
            hT.forEach((TT => TT()))
          }))
        }(TT),
        xT = Ix(TT),
        YT = tx(TT),
        GT = function(TT, wT) {
          let {
            viewportResizeCb: NT
          } = TT, {
            win: dT
          } = wT, yT = -1, rT = -1;
          return wx("resize", Jx(yx(Jx((() => {
            const TT = Yx(),
              wT = Gx();
            yT === TT && rT === wT || (NT({
              width: Number(wT),
              height: Number(TT)
            }), yT = TT, rT = wT)
          })), 200)), dT)
        }(TT, {
          win: NT
        }),
        oT = function(TT) {
          let {
            inputCb: wT,
            doc: NT,
            mirror: dT,
            blockClass: yT,
            blockSelector: rT,
            ignoreClass: xT,
            ignoreSelector: YT,
            maskInputOptions: GT,
            maskInputFn: oT,
            sampling: VT,
            userTriggeredOnInput: hT
          } = TT;

          function mT(TT) {
            let wT = Cx(TT);
            const dT = TT.isTrusted,
              VT = wT && wT.tagName;
            if (wT && "OPTION" === VT && (wT = Tx.parentElement(wT)), !wT || !VT || Qx.indexOf(VT) < 0 || Vx(wT, yT, rT, !0)) return;
            if (wT.classList.contains(xT) || YT && wT.matches(YT)) return;
            let mT = wT.value,
              BT = !1;
            const FT = LT(wT) || "";
            "radio" === FT || "checkbox" === FT ? BT = wT.checked : (GT[VT.toLowerCase()] || GT[FT]) && (mT = bT({
              element: wT,
              maskInputOptions: GT,
              tagName: VT,
              type: FT,
              value: mT,
              maskInputFn: oT
            })), WT(wT, hT ? {
              text: mT,
              isChecked: BT,
              userTriggered: dT
            } : {
              text: mT,
              isChecked: BT
            });
            const RT = wT.name;
            "radio" === FT && RT && BT && NT.querySelectorAll(`input[type="radio"][name="${RT}"]`).forEach((TT => {
              if (TT !== wT) {
                const wT = TT.value;
                WT(TT, hT ? {
                  text: wT,
                  isChecked: !BT,
                  userTriggered: !1
                } : {
                  text: wT,
                  isChecked: !BT
                })
              }
            }))
          }

          function WT(TT, NT) {
            const yT = Hx.get(TT);
            if (!yT || yT.text !== NT.text || yT.isChecked !== NT.isChecked) {
              Hx.set(TT, NT);
              const yT = dT.getId(TT);
              Jx(wT)({
                ...NT,
                id: yT
              })
            }
          }
          const BT = ("last" === VT.input ? ["change"] : ["input", "change"]).map((TT => wx(TT, Jx(mT), NT))),
            FT = NT.defaultView;
          if (!FT) return () => {
            BT.forEach((TT => TT()))
          };
          const RT = FT.Object.getOwnPropertyDescriptor(FT.HTMLInputElement.prototype, "value"),
            ST = [
              [FT.HTMLInputElement.prototype, "value"],
              [FT.HTMLInputElement.prototype, "checked"],
              [FT.HTMLSelectElement.prototype, "value"],
              [FT.HTMLTextAreaElement.prototype, "value"],
              [FT.HTMLSelectElement.prototype, "selectedIndex"],
              [FT.HTMLOptionElement.prototype, "selected"]
            ];
          return RT && RT.set && BT.push(...ST.map((TT => rx(TT[0], TT[1], {
            set() {
              Jx(mT)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, FT)))), Jx((() => {
            BT.forEach((TT => TT()))
          }))
        }(TT),
        VT = function(TT) {
          let {
            mediaInteractionCb: wT,
            blockClass: NT,
            blockSelector: dT,
            mirror: yT,
            sampling: rT,
            doc: xT
          } = TT;
          const YT = Jx((TT => yx(Jx((rT => {
              const xT = Cx(rT);
              if (!xT || Vx(xT, NT, dT, !0)) return;
              const {
                currentTime: YT,
                volume: GT,
                muted: oT,
                playbackRate: VT,
                loop: hT
              } = xT;
              wT({
                type: TT,
                id: yT.getId(xT),
                currentTime: YT,
                volume: GT,
                muted: oT,
                playbackRate: VT,
                loop: hT
              })
            })), rT.media || 500))),
            GT = [wx("play", YT(jx.Play), xT), wx("pause", YT(jx.Pause), xT), wx("seeked", YT(jx.Seeked), xT), wx("volumechange", YT(jx.VolumeChange), xT), wx("ratechange", YT(jx.RateChange), xT)];
          return Jx((() => {
            GT.forEach((TT => TT()))
          }))
        }(TT);
      let hT = () => {},
        mT = () => {},
        WT = () => {},
        BT = () => {};
      TT.recordDOM && (hT = function(TT, wT) {
        let {
          styleSheetRuleCb: NT,
          mirror: dT,
          stylesheetManager: yT
        } = TT, {
          win: rT
        } = wT;
        if (!rT.CSSStyleSheet || !rT.CSSStyleSheet.prototype) return () => {};
        const xT = rT.CSSStyleSheet.prototype.insertRule;
        rT.CSSStyleSheet.prototype.insertRule = new Proxy(xT, {
          apply: Jx(((TT, wT, rT) => {
            const [xT, YT] = rT, {
              id: GT,
              styleId: oT
            } = wY(wT, dT, yT.styleMirror);
            return (GT && -1 !== GT || oT && -1 !== oT) && NT({
              id: GT,
              styleId: oT,
              adds: [{
                rule: xT,
                index: YT
              }]
            }), TT.apply(wT, rT)
          }))
        }), rT.CSSStyleSheet.prototype.addRule = function(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const dT = `${TT} { ${wT} }`;
          return rT.CSSStyleSheet.prototype.insertRule.apply(this, [dT, NT])
        };
        const YT = rT.CSSStyleSheet.prototype.deleteRule;
        let GT, oT;
        rT.CSSStyleSheet.prototype.deleteRule = new Proxy(YT, {
          apply: Jx(((TT, wT, rT) => {
            const [xT] = rT, {
              id: YT,
              styleId: GT
            } = wY(wT, dT, yT.styleMirror);
            return (YT && -1 !== YT || GT && -1 !== GT) && NT({
              id: YT,
              styleId: GT,
              removes: [{
                index: xT
              }]
            }), TT.apply(wT, rT)
          }))
        }), rT.CSSStyleSheet.prototype.removeRule = function(TT) {
          return rT.CSSStyleSheet.prototype.deleteRule.apply(this, [TT])
        }, rT.CSSStyleSheet.prototype.replace && (GT = rT.CSSStyleSheet.prototype.replace, rT.CSSStyleSheet.prototype.replace = new Proxy(GT, {
          apply: Jx(((TT, wT, rT) => {
            const [xT] = rT, {
              id: YT,
              styleId: GT
            } = wY(wT, dT, yT.styleMirror);
            return (YT && -1 !== YT || GT && -1 !== GT) && NT({
              id: YT,
              styleId: GT,
              replace: xT
            }), TT.apply(wT, rT)
          }))
        })), rT.CSSStyleSheet.prototype.replaceSync && (oT = rT.CSSStyleSheet.prototype.replaceSync, rT.CSSStyleSheet.prototype.replaceSync = new Proxy(oT, {
          apply: Jx(((TT, wT, rT) => {
            const [xT] = rT, {
              id: YT,
              styleId: GT
            } = wY(wT, dT, yT.styleMirror);
            return (YT && -1 !== YT || GT && -1 !== GT) && NT({
              id: YT,
              styleId: GT,
              replaceSync: xT
            }), TT.apply(wT, rT)
          }))
        }));
        const VT = {};
        rY("CSSGroupingRule") ? VT.CSSGroupingRule = rT.CSSGroupingRule : (rY("CSSMediaRule") && (VT.CSSMediaRule = rT.CSSMediaRule), rY("CSSConditionRule") && (VT.CSSConditionRule = rT.CSSConditionRule), rY("CSSSupportsRule") && (VT.CSSSupportsRule = rT.CSSSupportsRule));
        const hT = {};
        return Object.entries(VT).forEach((TT => {
          let [wT, rT] = TT;
          hT[wT] = {
            insertRule: rT.prototype.insertRule,
            deleteRule: rT.prototype.deleteRule
          }, rT.prototype.insertRule = new Proxy(hT[wT].insertRule, {
            apply: Jx(((TT, wT, rT) => {
              const [xT, YT] = rT, {
                id: GT,
                styleId: oT
              } = wY(wT.parentStyleSheet, dT, yT.styleMirror);
              return (GT && -1 !== GT || oT && -1 !== oT) && NT({
                id: GT,
                styleId: oT,
                adds: [{
                  rule: xT,
                  index: [...TY(wT), YT || 0]
                }]
              }), TT.apply(wT, rT)
            }))
          }), rT.prototype.deleteRule = new Proxy(hT[wT].deleteRule, {
            apply: Jx(((TT, wT, rT) => {
              const [xT] = rT, {
                id: YT,
                styleId: GT
              } = wY(wT.parentStyleSheet, dT, yT.styleMirror);
              return (YT && -1 !== YT || GT && -1 !== GT) && NT({
                id: YT,
                styleId: GT,
                removes: [{
                  index: [...TY(wT), xT]
                }]
              }), TT.apply(wT, rT)
            }))
          })
        })), Jx((() => {
          rT.CSSStyleSheet.prototype.insertRule = xT, rT.CSSStyleSheet.prototype.deleteRule = YT, GT && (rT.CSSStyleSheet.prototype.replace = GT), oT && (rT.CSSStyleSheet.prototype.replaceSync = oT), Object.entries(VT).forEach((TT => {
            let [wT, NT] = TT;
            NT.prototype.insertRule = hT[wT].insertRule, NT.prototype.deleteRule = hT[wT].deleteRule
          }))
        }))
      }(TT, {
        win: NT
      }), mT = NY(TT, TT.doc), WT = function(TT, wT) {
        let {
          styleDeclarationCb: NT,
          mirror: dT,
          ignoreCSSAttributes: yT,
          stylesheetManager: rT
        } = TT, {
          win: xT
        } = wT;
        const YT = xT.CSSStyleDeclaration.prototype.setProperty;
        xT.CSSStyleDeclaration.prototype.setProperty = new Proxy(YT, {
          apply: Jx(((TT, wT, xT) => {
            var GT;
            const [oT, VT, hT] = xT;
            if (yT.has(oT)) return YT.apply(wT, [oT, VT, hT]);
            const {
              id: mT,
              styleId: WT
            } = wY(null == (GT = wT.parentRule) ? void 0 : GT.parentStyleSheet, dT, rT.styleMirror);
            return (mT && -1 !== mT || WT && -1 !== WT) && NT({
              id: mT,
              styleId: WT,
              set: {
                property: oT,
                value: VT,
                priority: hT
              },
              index: TY(wT.parentRule)
            }), TT.apply(wT, xT)
          }))
        });
        const GT = xT.CSSStyleDeclaration.prototype.removeProperty;
        return xT.CSSStyleDeclaration.prototype.removeProperty = new Proxy(GT, {
          apply: Jx(((TT, wT, xT) => {
            var YT;
            const [oT] = xT;
            if (yT.has(oT)) return GT.apply(wT, [oT]);
            const {
              id: VT,
              styleId: hT
            } = wY(null == (YT = wT.parentRule) ? void 0 : YT.parentStyleSheet, dT, rT.styleMirror);
            return (VT && -1 !== VT || hT && -1 !== hT) && NT({
              id: VT,
              styleId: hT,
              remove: {
                property: oT
              },
              index: TY(wT.parentRule)
            }), TT.apply(wT, xT)
          }))
        }), Jx((() => {
          xT.CSSStyleDeclaration.prototype.setProperty = YT, xT.CSSStyleDeclaration.prototype.removeProperty = GT
        }))
      }(TT, {
        win: NT
      }), TT.collectFonts && (BT = function(TT) {
        let {
          fontCb: wT,
          doc: NT
        } = TT;
        const dT = NT.defaultView;
        if (!dT) return () => {};
        const yT = [],
          rT = new WeakMap,
          xT = dT.FontFace;
        dT.FontFace = function(TT, wT, NT) {
          const dT = new xT(TT, wT, NT);
          return rT.set(dT, {
            family: TT,
            buffer: "string" !== typeof wT,
            descriptors: NT,
            fontSource: "string" === typeof wT ? wT : JSON.stringify(Array.from(new Uint8Array(wT)))
          }), dT
        };
        const YT = Hr(NT.fonts, "add", (function(TT) {
          return function(NT) {
            return setTimeout(Jx((() => {
              const TT = rT.get(NT);
              TT && (wT(TT), rT.delete(NT))
            })), 0), TT.apply(this, [NT])
          }
        }));
        return yT.push((() => {
          dT.FontFace = xT
        })), yT.push(YT), Jx((() => {
          yT.forEach((TT => TT()))
        }))
      }(TT)));
      const FT = function(TT) {
          const {
            doc: wT,
            mirror: NT,
            blockClass: dT,
            blockSelector: yT,
            selectionCb: rT
          } = TT;
          let xT = !0;
          const YT = Jx((() => {
            const TT = wT.getSelection();
            if (!TT || xT && (null == TT ? void 0 : TT.isCollapsed)) return;
            xT = TT.isCollapsed || !1;
            const YT = [],
              GT = TT.rangeCount || 0;
            for (let wT = 0; wT < GT; wT++) {
              const rT = TT.getRangeAt(wT),
                {
                  startContainer: xT,
                  startOffset: GT,
                  endContainer: oT,
                  endOffset: VT
                } = rT;
              Vx(xT, dT, yT, !0) || Vx(oT, dT, yT, !0) || YT.push({
                start: NT.getId(xT),
                startOffset: GT,
                end: NT.getId(oT),
                endOffset: VT
              })
            }
            rT({
              Am: YT
            })
          }));
          return YT(), wx("selectionchange", YT)
        }(TT),
        RT = function(TT) {
          let {
            doc: wT,
            customElementCb: NT
          } = TT;
          const dT = wT.defaultView;
          return dT && dT.customElements ? Hr(dT.customElements, "define", (function(TT) {
            return function(wT, dT, yT) {
              try {
                NT({
                  define: {
                    name: wT
                  }
                })
              } catch (rT) {
                console.warn(`Custom element callback failed for ${wT}`)
              }
              return TT.apply(this, [wT, dT, yT])
            }
          })) : () => {}
        }(TT),
        ST = [];
      for (const AT of TT.plugins) ST.push(AT.observer(AT.callback, NT, AT.options));
      return Jx((() => {
        Ox.forEach((TT => TT.reset())), null == dT || dT.disconnect(), yT(), rT(), xT(), YT(), GT(), oT(), VT(), hT(), mT(), WT(), BT(), FT(), RT(), ST.forEach((TT => TT()))
      }))
    }

    function yY(TT) {
      return "undefined" !== typeof window[TT]
    }

    function rY(TT) {
      return Boolean("undefined" !== typeof window[TT] && window[TT].prototype && "insertRule" in window[TT].prototype && "deleteRule" in window[TT].prototype)
    }
    class xY {
      constructor(TT) {
        rT(this, "iframeIdToRemoteIdMap", new WeakMap), rT(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = TT
      }
      getId(TT, wT, NT, dT) {
        const yT = NT || this.getIdToRemoteIdMap(TT),
          rT = dT || this.getRemoteIdToIdMap(TT);
        let xT = yT.get(wT);
        return xT || (xT = this.generateIdFn(), yT.set(wT, xT), rT.set(xT, wT)), xT
      }
      getIds(TT, wT) {
        const NT = this.getIdToRemoteIdMap(TT),
          dT = this.getRemoteIdToIdMap(TT);
        return wT.map((wT => this.getId(TT, wT, NT, dT)))
      }
      getRemoteId(TT, wT, NT) {
        const dT = NT || this.getRemoteIdToIdMap(TT);
        if ("number" !== typeof wT) return wT;
        const yT = dT.get(wT);
        return yT || -1
      }
      getRemoteIds(TT, wT) {
        const NT = this.getRemoteIdToIdMap(TT);
        return wT.map((wT => this.getRemoteId(TT, wT, NT)))
      }
      reset(TT) {
        if (!TT) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(TT), this.iframeRemoteIdToIdMap.delete(TT)
      }
      getIdToRemoteIdMap(TT) {
        let wT = this.iframeIdToRemoteIdMap.get(TT);
        return wT || (wT = new Map, this.iframeIdToRemoteIdMap.set(TT, wT)), wT
      }
      getRemoteIdToIdMap(TT) {
        let wT = this.iframeRemoteIdToIdMap.get(TT);
        return wT || (wT = new Map, this.iframeRemoteIdToIdMap.set(TT, wT)), wT
      }
    }
    class YY {
      constructor(TT) {
        rT(this, "iframes", new WeakMap), rT(this, "crossOriginIframeMap", new WeakMap), rT(this, "crossOriginIframeMirror", new xY(JT)), rT(this, "crossOriginIframeStyleMirror"), rT(this, "crossOriginIframeRootIdMap", new WeakMap), rT(this, "mirror"), rT(this, "mutationCb"), rT(this, "wrappedEmit"), rT(this, "loadListener"), rT(this, "stylesheetManager"), rT(this, "recordCrossOriginIframes"), this.mutationCb = TT.mutationCb, this.wrappedEmit = TT.wrappedEmit, this.stylesheetManager = TT.stylesheetManager, this.recordCrossOriginIframes = TT.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xY(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = TT.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(TT) {
        this.iframes.set(TT, !0), TT.contentWindow && this.crossOriginIframeMap.set(TT.contentWindow, TT)
      }
      addLoadListener(TT) {
        this.loadListener = TT
      }
      attachIframe(TT, wT) {
        var NT, dT;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(TT),
            nextId: null,
            node: wT
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (NT = TT.contentWindow) || NT.addEventListener("message", this.handleMessage.bind(this))), null == (dT = this.loadListener) || dT.call(this, TT), TT.contentDocument && TT.contentDocument.adoptedStyleSheets && TT.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(TT.contentDocument.adoptedStyleSheets, this.mirror.getId(TT.contentDocument))
      }
      handleMessage(TT) {
        const wT = TT;
        if ("rrweb" !== wT.data.type || wT.origin !== wT.data.origin) return;
        if (!TT.source) return;
        const NT = this.crossOriginIframeMap.get(TT.source);
        if (!NT) return;
        const dT = this.transformCrossOriginEvent(NT, wT.data.event);
        dT && this.wrappedEmit(dT, wT.data.isCheckout)
      }
      transformCrossOriginEvent(TT, wT) {
        var NT;
        switch (wT.type) {
          case Lx.FullSnapshot: {
            this.crossOriginIframeMirror.reset(TT), this.crossOriginIframeStyleMirror.reset(TT), this.replaceIdOnNode(wT.data.node, TT);
            const NT = wT.data.node.id;
            return this.crossOriginIframeRootIdMap.set(TT, NT), this.patchRootIdOnNode(wT.data.node, NT), {
              timestamp: wT.timestamp,
              type: Lx.IncrementalSnapshot,
              data: {
                source: Ex.Mutation,
                adds: [{
                  parentId: this.mirror.getId(TT),
                  nextId: null,
                  node: wT.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Lx.Meta:
          case Lx.Load:
          case Lx.DomContentLoaded:
            return !1;
          case Lx.Plugin:
            return wT;
          case Lx.Custom:
            return this.replaceIds(wT.data.payload, TT, ["id", "parentId", "previousId", "nextId"]), wT;
          case Lx.IncrementalSnapshot:
            switch (wT.data.source) {
              case Ex.Mutation:
                return wT.data.adds.forEach((wT => {
                  this.replaceIds(wT, TT, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(wT.node, TT);
                  const NT = this.crossOriginIframeRootIdMap.get(TT);
                  NT && this.patchRootIdOnNode(wT.node, NT)
                })), wT.data.removes.forEach((wT => {
                  this.replaceIds(wT, TT, ["parentId", "id"])
                })), wT.data.attributes.forEach((wT => {
                  this.replaceIds(wT, TT, ["id"])
                })), wT.data.texts.forEach((wT => {
                  this.replaceIds(wT, TT, ["id"])
                })), wT;
              case Ex.Drag:
              case Ex.TouchMove:
              case Ex.MouseMove:
                return wT.data.positions.forEach((wT => {
                  this.replaceIds(wT, TT, ["id"])
                })), wT;
              case Ex.ViewportResize:
                return !1;
              case Ex.MediaInteraction:
              case Ex.MouseInteraction:
              case Ex.Scroll:
              case Ex.CanvasMutation:
              case Ex.Input:
                return this.replaceIds(wT.data, TT, ["id"]), wT;
              case Ex.StyleSheetRule:
              case Ex.StyleDeclaration:
                return this.replaceIds(wT.data, TT, ["id"]), this.replaceStyleIds(wT.data, TT, ["styleId"]), wT;
              case Ex.Font:
                return wT;
              case Ex.Selection:
                return wT.data.Am.forEach((wT => {
                  this.replaceIds(wT, TT, ["start", "end"])
                })), wT;
              case Ex.AdoptedStyleSheet:
                return this.replaceIds(wT.data, TT, ["id"]), this.replaceStyleIds(wT.data, TT, ["styleIds"]), null == (NT = wT.data.styles) || NT.forEach((wT => {
                  this.replaceStyleIds(wT, TT, ["styleId"])
                })), wT
            }
        }
        return !1
      }
      replace(TT, wT, NT, dT) {
        for (const yT of dT)(Array.isArray(wT[yT]) || "number" === typeof wT[yT]) && (Array.isArray(wT[yT]) ? wT[yT] = TT.getIds(NT, wT[yT]) : wT[yT] = TT.getId(NT, wT[yT]));
        return wT
      }
      replaceIds(TT, wT, NT) {
        return this.replace(this.crossOriginIframeMirror, TT, wT, NT)
      }
      replaceStyleIds(TT, wT, NT) {
        return this.replace(this.crossOriginIframeStyleMirror, TT, wT, NT)
      }
      replaceIdOnNode(TT, wT) {
        this.replaceIds(TT, wT, ["id", "rootId"]), "childNodes" in TT && TT.childNodes.forEach((TT => {
          this.replaceIdOnNode(TT, wT)
        }))
      }
      patchRootIdOnNode(TT, wT) {
        TT.type === qx.Document || TT.rootId || (TT.rootId = wT), "childNodes" in TT && TT.childNodes.forEach((TT => {
          this.patchRootIdOnNode(TT, wT)
        }))
      }
    }
    class GY {
      constructor(TT) {
        rT(this, "shadowDoms", new WeakSet), rT(this, "mutationCb"), rT(this, "scrollCb"), rT(this, "bypassOptions"), rT(this, "mirror"), rT(this, "restoreHandlers", []), this.mutationCb = TT.mutationCb, this.scrollCb = TT.scrollCb, this.bypassOptions = TT.bypassOptions, this.mirror = TT.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(TT, wT) {
        if (!fT(TT)) return;
        if (this.shadowDoms.has(TT)) return;
        this.shadowDoms.add(TT);
        const [NT] = Zx({
          ...this.bypassOptions,
          doc: wT,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, TT);
        this.restoreHandlers.push((() => NT.disconnect())), this.restoreHandlers.push(tx({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: TT,
          mirror: this.mirror
        })), setTimeout((() => {
          TT.adoptedStyleSheets && TT.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(TT.adoptedStyleSheets, this.mirror.getId(Tx.host(TT))), this.restoreHandlers.push(NY({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, TT))
        }), 0)
      }
      observeAttachShadow(TT) {
        TT.contentWindow && TT.contentDocument && this.patchAttachShadow(TT.contentWindow.Element, TT.contentDocument)
      }
      patchAttachShadow(TT, wT) {
        const NT = this;
        this.restoreHandlers.push(Hr(TT.prototype, "attachShadow", (function(TT) {
          return function(dT) {
            const yT = TT.call(this, dT),
              rT = Tx.shadowRoot(this);
            return rT && ex(this) && NT.addShadowRoot(rT, wT), yT
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((TT => {
          try {
            TT()
          } catch (wT) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var oY = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", VY = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), hY = 0; hY < 64; hY++) VY[oY.charCodeAt(hY)] = hY;
    const mY = new Map;
    const WY = (TT, wT, NT) => {
      if (!TT || !RY(TT, wT) && "object" !== typeof TT) return;
      const dT = function(TT, wT) {
        let NT = mY.get(TT);
        return NT || (NT = new Map, mY.set(TT, NT)), NT.has(wT) || NT.set(wT, []), NT.get(wT)
      }(NT, TT.constructor.name);
      let yT = dT.indexOf(TT);
      return -1 === yT && (yT = dT.length, dT.push(TT)), yT
    };

    function BY(TT, wT, NT) {
      if (TT instanceof Array) return TT.map((TT => BY(TT, wT, NT)));
      if (null === TT) return TT;
      if (TT instanceof Float32Array || TT instanceof Float64Array || TT instanceof Int32Array || TT instanceof Uint32Array || TT instanceof Uint8Array || TT instanceof Uint16Array || TT instanceof Int16Array || TT instanceof Int8Array || TT instanceof Uint8ClampedArray) {
        return {
          rr_type: TT.constructor.name,
          args: [Object.values(TT)]
        }
      }
      if (TT instanceof ArrayBuffer) {
        return {
          rr_type: TT.constructor.name,
          base64: function(TT) {
            var wT, NT = new Uint8Array(TT),
              dT = NT.length,
              yT = "";
            for (wT = 0; wT < dT; wT += 3) yT += oY[NT[wT] >> 2], yT += oY[(3 & NT[wT]) << 4 | NT[wT + 1] >> 4], yT += oY[(15 & NT[wT + 1]) << 2 | NT[wT + 2] >> 6], yT += oY[63 & NT[wT + 2]];
            return dT % 3 === 2 ? yT = yT.substring(0, yT.length - 1) + "=" : dT % 3 === 1 && (yT = yT.substring(0, yT.length - 2) + "=="), yT
          }(TT)
        }
      }
      if (TT instanceof DataView) {
        return {
          rr_type: TT.constructor.name,
          args: [BY(TT.buffer, wT, NT), TT.byteOffset, TT.byteLength]
        }
      }
      if (TT instanceof HTMLImageElement) {
        const wT = TT.constructor.name,
          {
            src: NT
          } = TT;
        return {
          rr_type: wT,
          src: NT
        }
      }
      if (TT instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: TT.toDataURL()
        }
      }
      if (TT instanceof ImageData) {
        return {
          rr_type: TT.constructor.name,
          args: [BY(TT.data, wT, NT), TT.width, TT.height]
        }
      }
      if (RY(TT, wT) || "object" === typeof TT) {
        return {
          rr_type: TT.constructor.name,
          index: WY(TT, wT, NT)
        }
      }
      return TT
    }
    const FY = (TT, wT, NT) => TT.map((TT => BY(TT, wT, NT))),
      RY = (TT, wT) => {
        const NT = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((TT => "function" === typeof wT[TT]));
        return Boolean(NT.find((NT => TT instanceof wT[NT])))
      };

    function SY(TT, wT, NT, dT) {
      const yT = [];
      try {
        const rT = Hr(TT.HTMLCanvasElement.prototype, "getContext", (function(TT) {
          return function(yT) {
            for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
            if (!Vx(this, wT, NT, !0)) {
              const TT = function(TT) {
                return "experimental-webgl" === TT ? "webgl" : TT
              }(yT);
              if ("__context" in this || (this.__context = TT), dT && ["webgl", "webgl2"].includes(TT))
                if (xT[0] && "object" === typeof xT[0]) {
                  const TT = xT[0];
                  TT.preserveDrawingBuffer || (TT.preserveDrawingBuffer = !0)
                } else xT.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return TT.apply(this, [yT, ...xT])
          }
        }));
        yT.push(rT)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        yT.forEach((TT => TT()))
      }
    }

    function AY(TT, wT, NT, dT, yT, rT) {
      const xT = [],
        YT = Object.getOwnPropertyNames(TT);
      for (const GT of YT)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(GT)) try {
          if ("function" !== typeof TT[GT]) continue;
          const YT = Hr(TT, GT, (function(TT) {
            return function() {
              for (var xT = arguments.length, YT = new Array(xT), oT = 0; oT < xT; oT++) YT[oT] = arguments[oT];
              const VT = TT.apply(this, YT);
              if (WY(VT, rT, this), "tagName" in this.canvas && !Vx(this.canvas, dT, yT, !0)) {
                const TT = FY(YT, rT, this),
                  dT = {
                    type: wT,
                    property: GT,
                    args: TT
                  };
                NT(this.canvas, dT)
              }
              return VT
            }
          }));
          xT.push(YT)
        } catch {
          const dT = rx(TT, GT, {
            set(TT) {
              NT(this.canvas, {
                type: wT,
                property: GT,
                args: [TT],
                setter: !0
              })
            }
          });
          xT.push(dT)
        }
      return xT
    }
    const DY = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      MY = "undefined" !== typeof self && self.Blob && new Blob([DY], {
        type: "text/javascript;charset=utf-8"
      });

    function uY(TT) {
      let wT;
      try {
        if (wT = MY && (self.URL || self.webkitURL).createObjectURL(MY), !wT) throw "";
        const NT = new Worker(wT, {
          name: null == TT ? void 0 : TT.name
        });
        return NT.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(wT)
        })), NT
      } catch (NT) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(DY), {
          name: null == TT ? void 0 : TT.name
        })
      } finally {
        wT && (self.URL || self.webkitURL).revokeObjectURL(wT)
      }
    }
    class fY {
      constructor(TT) {
        rT(this, "pendingCanvasMutations", new Map), rT(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), rT(this, "mirror"), rT(this, "mutationCb"), rT(this, "resetObservers"), rT(this, "frozen", !1), rT(this, "locked", !1), rT(this, "processMutation", ((TT, wT) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(TT) || this.pendingCanvasMutations.set(TT, []), this.pendingCanvasMutations.get(TT).push(wT)
        }));
        const {
          sampling: wT = "all",
          win: NT,
          blockClass: dT,
          blockSelector: yT,
          recordCanvas: xT,
          dataURLOptions: YT
        } = TT;
        this.mutationCb = TT.mutationCb, this.mirror = TT.mirror, xT && "all" === wT && this.initCanvasMutationObserver(NT, dT, yT), xT && "number" === typeof wT && this.initCanvasFPSObserver(wT, NT, dT, yT, {
          dataURLOptions: YT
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
      initCanvasFPSObserver(TT, wT, NT, dT, yT) {
        const rT = SY(wT, NT, dT, !0),
          xT = new Map,
          YT = new uY;
        YT.onmessage = TT => {
          const {
            id: wT
          } = TT.data;
          if (xT.set(wT, !1), !("base64" in TT.data)) return;
          const {
            base64: NT,
            type: dT,
            width: yT,
            height: rT
          } = TT.data;
          this.mutationCb({
            id: wT,
            type: Kx["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, yT, rT]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: NT
                  }],
                  type: dT
                }]
              }, 0, 0]
            }]
          })
        };
        const GT = 1e3 / TT;
        let oT, VT = 0;
        const hT = TT => {
          VT && TT - VT < GT || (VT = TT, (() => {
            const TT = [];
            return wT.document.querySelectorAll("canvas").forEach((wT => {
              Vx(wT, NT, dT, !0) || TT.push(wT)
            })), TT
          })().forEach((async TT => {
            var wT;
            const NT = this.mirror.getId(TT);
            if (xT.get(NT)) return;
            if (0 === TT.width || 0 === TT.height) return;
            if (xT.set(NT, !0), ["webgl", "webgl2"].includes(TT.__context)) {
              const NT = TT.getContext(TT.__context);
              !1 === (null == (wT = null == NT ? void 0 : NT.getContextAttributes()) ? void 0 : wT.preserveDrawingBuffer) && NT.clear(NT.COLOR_BUFFER_BIT)
            }
            const dT = await createImageBitmap(TT);
            YT.postMessage({
              id: NT,
              bitmap: dT,
              width: TT.width,
              height: TT.height,
              dataURLOptions: yT.dataURLOptions
            }, [dT])
          }))), oT = requestAnimationFrame(hT)
        };
        oT = requestAnimationFrame(hT), this.resetObservers = () => {
          rT(), cancelAnimationFrame(oT)
        }
      }
      initCanvasMutationObserver(TT, wT, NT) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const dT = SY(TT, wT, NT, !1),
          yT = function(TT, wT, NT, dT) {
            const yT = [],
              rT = Object.getOwnPropertyNames(wT.CanvasRenderingContext2D.prototype);
            for (const xT of rT) try {
              if ("function" !== typeof wT.CanvasRenderingContext2D.prototype[xT]) continue;
              const rT = Hr(wT.CanvasRenderingContext2D.prototype, xT, (function(yT) {
                return function() {
                  for (var rT = arguments.length, YT = new Array(rT), GT = 0; GT < rT; GT++) YT[GT] = arguments[GT];
                  return Vx(this.canvas, NT, dT, !0) || setTimeout((() => {
                    const NT = FY(YT, wT, this);
                    TT(this.canvas, {
                      type: Kx["2D"],
                      property: xT,
                      args: NT
                    })
                  }), 0), yT.apply(this, YT)
                }
              }));
              yT.push(rT)
            } catch {
              const NT = rx(wT.CanvasRenderingContext2D.prototype, xT, {
                set(wT) {
                  TT(this.canvas, {
                    type: Kx["2D"],
                    property: xT,
                    args: [wT],
                    setter: !0
                  })
                }
              });
              yT.push(NT)
            }
            return () => {
              yT.forEach((TT => TT()))
            }
          }(this.processMutation.bind(this), TT, wT, NT),
          rT = function(TT, wT, NT, dT) {
            const yT = [];
            return "undefined" !== typeof wT.WebGLRenderingContext && yT.push(...AY(wT.WebGLRenderingContext.prototype, Kx.WebGL, TT, NT, dT, wT)), "undefined" !== typeof wT.WebGL2RenderingContext && yT.push(...AY(wT.WebGL2RenderingContext.prototype, Kx.WebGL2, TT, NT, dT, wT)), () => {
              yT.forEach((TT => TT()))
            }
          }(this.processMutation.bind(this), TT, wT, NT);
        this.resetObservers = () => {
          dT(), yT(), rT()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const TT = wT => {
          this.rafStamps.latestId = wT, requestAnimationFrame(TT)
        };
        requestAnimationFrame(TT)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((TT, wT) => {
          const NT = this.mirror.getId(wT);
          this.flushPendingCanvasMutationFor(wT, NT)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(TT, wT) {
        if (this.frozen || this.locked) return;
        const NT = this.pendingCanvasMutations.get(TT);
        if (!NT || -1 === wT) return;
        const dT = NT.map((TT => {
            const {
              type: wT,
              ...NT
            } = TT;
            return NT
          })),
          {
            type: yT
          } = NT[0];
        this.mutationCb({
          id: wT,
          type: yT,
          commands: dT
        }), this.pendingCanvasMutations.delete(TT)
      }
    }
    class kY {
      constructor(TT) {
        rT(this, "trackedLinkElements", new WeakSet), rT(this, "mutationCb"), rT(this, "adoptedStyleSheetCb"), rT(this, "styleMirror", new Ux), this.mutationCb = TT.mutationCb, this.adoptedStyleSheetCb = TT.adoptedStyleSheetCb
      }
      attachLinkElement(TT, wT) {
        "_cssText" in wT.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: wT.id,
            attributes: wT.attributes
          }]
        }), this.trackLinkElement(TT)
      }
      trackLinkElement(TT) {
        this.trackedLinkElements.has(TT) || (this.trackedLinkElements.add(TT), this.trackStylesheetInLinkElement(TT))
      }
      adoptStyleSheets(TT, wT) {
        if (0 === TT.length) return;
        const NT = {
            id: wT,
            styleIds: []
          },
          dT = [];
        for (const yT of TT) {
          let TT;
          this.styleMirror.has(yT) ? TT = this.styleMirror.getId(yT) : (TT = this.styleMirror.add(yT), dT.push({
            styleId: TT,
            rules: Array.from(yT.rules || CSSRule, ((TT, wT) => ({
              rule: XT(TT, yT.href),
              index: wT
            })))
          })), NT.styleIds.push(TT)
        }
        dT.length > 0 && (NT.styles = dT), this.adoptedStyleSheetCb(NT)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(TT) {}
    }
    class XY {
      constructor() {
        rT(this, "nodeMap", new WeakMap), rT(this, "active", !1)
      }
      inOtherBuffer(TT, wT) {
        const NT = this.nodeMap.get(TT);
        return NT && Array.from(NT).some((TT => TT !== wT))
      }
      add(TT, wT) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(TT, (this.nodeMap.get(TT) || new Set).add(wT))
      }
      destroy() {}
    }
    let UY, lY, bY, gY = !1;
    try {
      if (2 !== Array.from([1], (TT => 2 * TT))[0]) {
        const TT = document.createElement("iframe");
        document.body.appendChild(TT), Array.from = (null == (dT = TT.contentWindow) ? void 0 : dT.Array.from) || Array.from, document.body.removeChild(TT)
      }
    } catch (BG) {
      console.debug("Unable to override Array.from", BG)
    }
    const eY = lT();

    function LY() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: wT,
        checkoutEveryNms: NT,
        checkoutEveryNth: dT,
        blockClass: yT = "rr-block",
        blockSelector: rT = null,
        ignoreClass: xT = "rr-ignore",
        ignoreSelector: YT = null,
        maskTextClass: GT = "rr-mask",
        maskTextSelector: oT = null,
        inlineStylesheet: VT = !0,
        maskAllInputs: hT,
        maskInputOptions: mT,
        slimDOMOptions: WT,
        maskInputFn: BT,
        maskTextFn: FT,
        hooks: RT,
        packFn: ST,
        sampling: AT = {},
        dataURLOptions: DT = {},
        mousemoveWait: MT,
        recordDOM: uT = !0,
        recordCanvas: fT = !1,
        recordCrossOriginIframes: kT = !1,
        recordAfter: XT = ("DOMContentLoaded" === TT.recordAfter ? TT.recordAfter : "load"),
        userTriggeredOnInput: lT = !1,
        collectFonts: bT = !1,
        inlineImages: gT = !1,
        plugins: eT,
        keepIframeSrcFn: LT = () => !1,
        ignoreCSSAttributes: ET = new Set([]),
        errorHandler: iT
      } = TT;
      vx = iT;
      const cT = !kT || window.parent === window;
      let KT = !1;
      if (!cT) try {
        window.parent.document && (KT = !1)
      } catch (ZT) {
        KT = !0
      }
      if (cT && !wT) throw new Error("emit function is required");
      if (!cT && !KT) return () => {};
      void 0 !== MT && void 0 === AT.mousemove && (AT.mousemove = MT), eY.reset();
      const jT = !0 === hT ? {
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
        } : void 0 !== mT ? mT : {
          password: !0
        },
        PT = Yw(WT);
      let qT;
      Fx();
      let zT = 0;
      const sT = TT => {
        for (const wT of eT || []) wT.eventProcessor && (TT = wT.eventProcessor(TT));
        return ST && !KT && (TT = ST(TT)), TT
      };
      UY = (TT, yT) => {
        var rT;
        const xT = TT;
        if (xT.timestamp = Qr(), !(null == (rT = Ox[0]) ? void 0 : rT.isFrozen()) || xT.type === Lx.FullSnapshot || xT.type === Lx.IncrementalSnapshot && xT.data.source === Ex.Mutation || Ox.forEach((TT => TT.unfreeze())), cT) null == wT || wT(sT(xT), yT);
        else if (KT) {
          const TT = {
            type: "rrweb",
            event: sT(xT),
            origin: window.location.origin,
            isCheckout: yT
          };
          window.parent.postMessage(TT, "*")
        }
        if (xT.type === Lx.FullSnapshot) qT = xT, zT = 0;
        else if (xT.type === Lx.IncrementalSnapshot) {
          if (xT.data.source === Ex.Mutation && xT.data.isAttachIframe) return;
          zT++;
          const TT = dT && zT >= dT,
            wT = NT && xT.timestamp - qT.timestamp > NT;
          (TT || wT) && lY(!0)
        }
      };
      const aT = TT => {
          UY({
            type: Lx.IncrementalSnapshot,
            data: {
              source: Ex.Mutation,
              ...TT
            }
          })
        },
        pT = TT => UY({
          type: Lx.IncrementalSnapshot,
          data: {
            source: Ex.Scroll,
            ...TT
          }
        }),
        nT = TT => UY({
          type: Lx.IncrementalSnapshot,
          data: {
            source: Ex.CanvasMutation,
            ...TT
          }
        }),
        vT = new kY({
          mutationCb: aT,
          adoptedStyleSheetCb: TT => UY({
            type: Lx.IncrementalSnapshot,
            data: {
              source: Ex.AdoptedStyleSheet,
              ...TT
            }
          })
        }),
        JT = new YY({
          mirror: eY,
          mutationCb: aT,
          stylesheetManager: vT,
          recordCrossOriginIframes: kT,
          wrappedEmit: UY
        });
      for (const UT of eT || []) UT.getMirror && UT.getMirror({
        nodeMirror: eY,
        crossOriginIframeMirror: JT.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: JT.crossOriginIframeStyleMirror
      });
      const OT = new XY;
      bY = new fY({
        recordCanvas: fT,
        mutationCb: nT,
        win: window,
        blockClass: yT,
        blockSelector: rT,
        mirror: eY,
        sampling: AT.canvas,
        dataURLOptions: DT
      });
      const CT = new GY({
        mutationCb: aT,
        scrollCb: pT,
        bypassOptions: {
          blockClass: yT,
          blockSelector: rT,
          maskTextClass: GT,
          maskTextSelector: oT,
          inlineStylesheet: VT,
          maskInputOptions: jT,
          dataURLOptions: DT,
          maskTextFn: FT,
          maskInputFn: BT,
          recordCanvas: fT,
          inlineImages: gT,
          sampling: AT,
          slimDOMOptions: PT,
          iframeManager: JT,
          stylesheetManager: vT,
          canvasManager: bY,
          keepIframeSrcFn: LT,
          processedNodeManager: OT
        },
        mirror: eY
      });
      lY = function() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!uT) return;
        UY({
          type: Lx.Meta,
          data: {
            href: window.location.href,
            width: Gx(),
            height: Yx()
          }
        }, TT), vT.reset(), CT.init(), Ox.forEach((TT => TT.lock()));
        const wT = function(TT, wT) {
          const {
            mirror: NT = new UT,
            blockClass: dT = "rr-block",
            blockSelector: yT = null,
            maskTextClass: rT = "rr-mask",
            maskTextSelector: xT = null,
            inlineStylesheet: YT = !0,
            inlineImages: GT = !1,
            recordCanvas: oT = !1,
            maskAllInputs: VT = !1,
            maskTextFn: hT,
            maskInputFn: mT,
            slimDOM: WT = !1,
            dataURLOptions: BT,
            preserveWhiteSpace: FT,
            onSerialize: RT,
            onIframeLoad: ST,
            iframeLoadTimeout: AT,
            onStylesheetLoad: DT,
            stylesheetLoadTimeout: MT,
            keepIframeSrcFn: uT = () => !1
          } = wT;
          return Gw(TT, {
            doc: TT,
            mirror: NT,
            blockClass: dT,
            blockSelector: yT,
            maskTextClass: rT,
            maskTextSelector: xT,
            skipChild: !1,
            inlineStylesheet: YT,
            maskInputOptions: !0 === VT ? {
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
            } : !1 === VT ? {
              password: !0
            } : VT,
            maskTextFn: hT,
            maskInputFn: mT,
            slimDOMOptions: Yw(WT),
            dataURLOptions: BT,
            inlineImages: GT,
            recordCanvas: oT,
            preserveWhiteSpace: FT,
            onSerialize: RT,
            onIframeLoad: ST,
            iframeLoadTimeout: AT,
            onStylesheetLoad: DT,
            stylesheetLoadTimeout: MT,
            keepIframeSrcFn: uT,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: eY,
          blockClass: yT,
          blockSelector: rT,
          maskTextClass: GT,
          maskTextSelector: oT,
          inlineStylesheet: VT,
          maskAllInputs: jT,
          maskTextFn: FT,
          maskInputFn: BT,
          slimDOM: PT,
          dataURLOptions: DT,
          recordCanvas: fT,
          inlineImages: gT,
          onSerialize: TT => {
            Ax(TT, eY) && JT.addIframe(TT), Dx(TT, eY) && vT.trackLinkElement(TT), ux(TT) && CT.addShadowRoot(Tx.shadowRoot(TT), document)
          },
          onIframeLoad: (TT, wT) => {
            JT.attachIframe(TT, wT), CT.observeAttachShadow(TT)
          },
          onStylesheetLoad: (TT, wT) => {
            vT.attachLinkElement(TT, wT)
          },
          keepIframeSrcFn: LT
        });
        if (!wT) return console.warn("Failed to snapshot the document");
        UY({
          type: Lx.FullSnapshot,
          data: {
            node: wT,
            initialOffset: xx(window)
          }
        }, TT), Ox.forEach((TT => TT.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && vT.adoptStyleSheets(document.adoptedStyleSheets, eY.getId(document))
      };
      try {
        const TT = [],
          wT = TT => {
            var wT;
            return Jx(dY)({
              mutationCb: aT,
              mousemoveCb: (TT, wT) => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: wT,
                  positions: TT
                }
              }),
              mouseInteractionCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.MouseInteraction,
                  ...TT
                }
              }),
              scrollCb: pT,
              viewportResizeCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.ViewportResize,
                  ...TT
                }
              }),
              inputCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.Input,
                  ...TT
                }
              }),
              mediaInteractionCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.MediaInteraction,
                  ...TT
                }
              }),
              styleSheetRuleCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.StyleSheetRule,
                  ...TT
                }
              }),
              styleDeclarationCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.StyleDeclaration,
                  ...TT
                }
              }),
              canvasMutationCb: nT,
              fontCb: TT => UY({
                type: Lx.IncrementalSnapshot,
                data: {
                  source: Ex.Font,
                  ...TT
                }
              }),
              selectionCb: TT => {
                UY({
                  type: Lx.IncrementalSnapshot,
                  data: {
                    source: Ex.Selection,
                    ...TT
                  }
                })
              },
              customElementCb: TT => {
                UY({
                  type: Lx.IncrementalSnapshot,
                  data: {
                    source: Ex.CustomElement,
                    ...TT
                  }
                })
              },
              blockClass: yT,
              ignoreClass: xT,
              ignoreSelector: YT,
              maskTextClass: GT,
              maskTextSelector: oT,
              maskInputOptions: jT,
              inlineStylesheet: VT,
              sampling: AT,
              recordDOM: uT,
              recordCanvas: fT,
              inlineImages: gT,
              userTriggeredOnInput: lT,
              collectFonts: bT,
              doc: TT,
              maskInputFn: BT,
              maskTextFn: FT,
              keepIframeSrcFn: LT,
              blockSelector: rT,
              slimDOMOptions: PT,
              dataURLOptions: DT,
              mirror: eY,
              iframeManager: JT,
              stylesheetManager: vT,
              shadowDomManager: CT,
              processedNodeManager: OT,
              canvasManager: bY,
              ignoreCSSAttributes: ET,
              plugins: (null == (wT = null == eT ? void 0 : eT.filter((TT => TT.observer))) ? void 0 : wT.map((TT => ({
                observer: TT.observer,
                options: TT.options,
                callback: wT => UY({
                  type: Lx.Plugin,
                  data: {
                    plugin: TT.name,
                    payload: wT
                  }
                })
              })))) || []
            }, RT)
          };
        JT.addLoadListener((NT => {
          try {
            TT.push(wT(NT.contentDocument))
          } catch (dT) {
            console.warn(dT)
          }
        }));
        const NT = () => {
          lY(), TT.push(wT(document)), gY = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? NT() : (TT.push(wx("DOMContentLoaded", (() => {
          UY({
            type: Lx.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === XT && NT()
        }))), TT.push(wx("load", (() => {
          UY({
            type: Lx.Load,
            data: {}
          }), "load" === XT && NT()
        }), window))), () => {
          TT.forEach((TT => {
            try {
              TT()
            } catch (wT) {
              String(wT).toLowerCase().includes("cross-origin") || console.warn(wT)
            }
          })), OT.destroy(), gY = !1, vx = void 0
        }
      } catch (IT) {
        console.warn(IT)
      }
    }

    function EY() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in wT.documentElement.style && !0 !== TT.__forceSmoothScrollPolyfill__) return;
      const NT = TT.HTMLElement || TT.Element,
        dT = {
          scroll: TT.scroll || TT.scrollTo,
          scrollBy: TT.scrollBy,
          elementScroll: NT.prototype.scroll || YT,
          scrollIntoView: NT.prototype.scrollIntoView
        },
        yT = TT.performance && TT.performance.now ? TT.performance.now.bind(TT.performance) : Date.now;
      const rT = (xT = TT.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(xT) ? 1 : 0);
      var xT;

      function YT(TT, wT) {
        this.scrollLeft = TT, this.scrollTop = wT
      }

      function GT(TT) {
        if (null === TT || "object" !== typeof TT || void 0 === TT.behavior || "auto" === TT.behavior || "instant" === TT.behavior) return !0;
        if ("object" === typeof TT && "smooth" === TT.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + TT.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function oT(TT, wT) {
        return "Y" === wT ? TT.clientHeight + rT < TT.scrollHeight : "X" === wT ? TT.clientWidth + rT < TT.scrollWidth : void 0
      }

      function VT(wT, NT) {
        const dT = TT.getComputedStyle(wT, null)["overflow" + NT];
        return "auto" === dT || "scroll" === dT
      }

      function hT(TT) {
        const wT = oT(TT, "Y") && VT(TT, "Y"),
          NT = oT(TT, "X") && VT(TT, "X");
        return wT || NT
      }

      function mT(wT) {
        let NT, dT, rT, xT = (yT() - wT.startTime) / 468;
        var YT;
        xT = xT > 1 ? 1 : xT, YT = xT, NT = .5 * (1 - Math.cos(Math.PI * YT)), dT = wT.startX + (wT.x - wT.startX) * NT, rT = wT.startY + (wT.y - wT.startY) * NT, wT.method.call(wT.scrollable, dT, rT), dT === wT.x && rT === wT.y || TT.requestAnimationFrame(mT.bind(TT, wT))
      }

      function WT(NT, rT, xT) {
        let GT, oT, VT, hT;
        const WT = yT();
        NT === wT.body ? (GT = TT, oT = TT.scrollX || TT.pageXOffset, VT = TT.scrollY || TT.pageYOffset, hT = dT.scroll) : (GT = NT, oT = NT.scrollLeft, VT = NT.scrollTop, hT = YT), mT({
          scrollable: GT,
          method: hT,
          startTime: WT,
          startX: oT,
          startY: VT,
          x: rT,
          y: xT
        })
      }
      TT.scroll = TT.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== GT(arguments[0]) ? WT.call(TT, wT.body, void 0 !== arguments[0].left ? ~~arguments[0].left : TT.scrollX || TT.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : TT.scrollY || TT.pageYOffset) : dT.scroll.call(TT, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : TT.scrollX || TT.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : TT.scrollY || TT.pageYOffset))
      }, TT.scrollBy = function() {
        void 0 !== arguments[0] && (GT(arguments[0]) ? dT.scrollBy.call(TT, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : WT.call(TT, wT.body, ~~arguments[0].left + (TT.scrollX || TT.pageXOffset), ~~arguments[0].top + (TT.scrollY || TT.pageYOffset)))
      }, NT.prototype.scroll = NT.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === GT(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void dT.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const TT = arguments[0].left,
          wT = arguments[0].top;
        WT.call(this, this, "undefined" === typeof TT ? this.scrollLeft : ~~TT, "undefined" === typeof wT ? this.scrollTop : ~~wT)
      }, NT.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== GT(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : dT.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, NT.prototype.scrollIntoView = function() {
        if (!0 === GT(arguments[0])) return void dT.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const NT = function(TT) {
            for (; TT !== wT.body && !1 === hT(TT);) TT = TT.parentNode || TT.host;
            return TT
          }(this),
          yT = NT.getBoundingClientRect(),
          rT = this.getBoundingClientRect();
        NT !== wT.body ? (WT.call(this, NT, NT.scrollLeft + rT.left - yT.left, NT.scrollTop + rT.top - yT.top), "fixed" !== TT.getComputedStyle(NT).position && TT.scrollBy({
          left: yT.left,
          top: yT.top,
          behavior: "smooth"
        })) : TT.scrollBy({
          left: rT.left,
          top: rT.top,
          behavior: "smooth"
        })
      }
    }
    LY.addCustomEvent = (TT, wT) => {
      if (!gY) throw new Error("please add custom event after start recording");
      UY({
        type: Lx.Custom,
        data: {
          tag: TT,
          payload: wT
        }
      })
    }, LY.freezePage = () => {
      Ox.forEach((TT => TT.freeze()))
    }, LY.takeFullSnapshot = TT => {
      if (!gY) throw new Error("please take full snapshot after start recording");
      lY(TT)
    }, LY.mirror = eY;
    class iY {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          wT = arguments.length > 1 ? arguments[1] : void 0;
        rT(this, "timeOffset", 0), rT(this, "speed"), rT(this, "actions"), rT(this, "raf", null), rT(this, "lastTimestamp"), this.actions = TT, this.speed = wT.speed
      }
      addAction(TT) {
        const wT = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= TT.delay) this.actions.push(TT);
        else {
          const wT = this.findActionIndex(TT);
          this.actions.splice(wT, 0, TT)
        }
        wT && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const TT = performance.now();
        for (this.timeOffset += (TT - this.lastTimestamp) * this.speed, this.lastTimestamp = TT; this.actions.length;) {
          const TT = this.actions[0];
          if (!(this.timeOffset >= TT.delay)) break;
          this.actions.shift(), TT.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(TT) {
        this.speed = TT
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(TT) {
        let wT = 0,
          NT = this.actions.length - 1;
        for (; wT <= NT;) {
          const dT = Math.floor((wT + NT) / 2);
          if (this.actions[dT].delay < TT.delay) wT = dT + 1;
          else {
            if (!(this.actions[dT].delay > TT.delay)) return dT + 1;
            NT = dT - 1
          }
        }
        return wT
      }
    }

    function cY(TT, wT) {
      if (TT.type === Lx.IncrementalSnapshot && TT.data.source === Ex.MouseMove && TT.data.positions && TT.data.positions.length) {
        const NT = TT.data.positions[0].timeOffset,
          dT = TT.timestamp + NT;
        return TT.delay = dT - wT, dT - wT
      }
      return TT.delay = TT.timestamp - wT, TT.delay
    }

    function KY(TT, wT) {
      var NT = "function" == typeof Symbol && TT[Symbol.iterator];
      if (!NT) return TT;
      var dT, yT, rT = NT.call(TT),
        xT = [];
      try {
        for (;
          (void 0 === wT || wT-- > 0) && !(dT = rT.next()).done;) xT.push(dT.value)
      } catch (YT) {
        yT = {
          error: YT
        }
      } finally {
        try {
          dT && !dT.done && (NT = rT.return) && NT.call(rT)
        } finally {
          if (yT) throw yT.error
        }
      }
      return xT
    }
    var jY, PY;
    (PY = jY || (jY = {}))[PY.NotStarted = 0] = "NotStarted", PY[PY.Running = 1] = "Running", PY[PY.Stopped = 2] = "Stopped";
    var qY = {
      type: "xstate.init"
    };

    function zY(TT) {
      return void 0 === TT ? [] : [].concat(TT)
    }

    function sY(TT) {
      return {
        type: "xstate.assign",
        assignment: TT
      }
    }

    function aY(TT, wT) {
      return "string" == typeof(TT = "string" == typeof TT && wT && wT[TT] ? wT[TT] : TT) ? {
        type: TT
      } : "function" == typeof TT ? {
        type: TT.name,
        exec: TT
      } : TT
    }

    function pY(TT) {
      return function(wT) {
        return TT === wT
      }
    }

    function nY(TT) {
      return "string" == typeof TT ? {
        type: TT
      } : TT
    }

    function vY(TT, wT) {
      return {
        value: TT,
        context: wT,
        actions: [],
        changed: !1,
        matches: pY(TT)
      }
    }

    function JY(TT, wT, NT) {
      var dT = wT,
        yT = !1;
      return [TT.filter((function(TT) {
        if ("xstate.assign" === TT.type) {
          yT = !0;
          var wT = Object.assign({}, dT);
          return "function" == typeof TT.assignment ? wT = TT.assignment(dT, NT) : Object.keys(TT.assignment).forEach((function(yT) {
            wT[yT] = "function" == typeof TT.assignment[yT] ? TT.assignment[yT](dT, NT) : TT.assignment[yT]
          })), dT = wT, !1
        }
        return !0
      })), dT, yT]
    }

    function OY(TT, wT) {
      void 0 === wT && (wT = {});
      var NT = KY(JY(zY(TT.states[TT.initial].entry).map((function(TT) {
          return aY(TT, wT.actions)
        })), TT.context, qY), 2),
        dT = NT[0],
        yT = NT[1],
        rT = {
          config: TT,
          _options: wT,
          initialState: {
            value: TT.initial,
            actions: dT,
            context: yT,
            matches: pY(TT.initial)
          },
          transition: function(wT, NT) {
            var dT, yT, xT = "string" == typeof wT ? {
                value: wT,
                context: TT.context
              } : wT,
              YT = xT.value,
              GT = xT.context,
              oT = nY(NT),
              VT = TT.states[YT];
            if (VT.on) {
              var hT = zY(VT.on[oT.type]);
              try {
                for (var mT = function(TT) {
                    var wT = "function" == typeof Symbol && Symbol.iterator,
                      NT = wT && TT[wT],
                      dT = 0;
                    if (NT) return NT.call(TT);
                    if (TT && "number" == typeof TT.length) return {
                      next: function() {
                        return TT && dT >= TT.length && (TT = void 0), {
                          value: TT && TT[dT++],
                          done: !TT
                        }
                      }
                    };
                    throw new TypeError(wT ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(hT), WT = mT.next(); !WT.done; WT = mT.next()) {
                  var BT = WT.value;
                  if (void 0 === BT) return vY(YT, GT);
                  var FT = "string" == typeof BT ? {
                      target: BT
                    } : BT,
                    RT = FT.target,
                    ST = FT.actions,
                    AT = void 0 === ST ? [] : ST,
                    DT = FT.cond,
                    MT = void 0 === DT ? function() {
                      return !0
                    } : DT,
                    uT = void 0 === RT,
                    fT = null != RT ? RT : YT,
                    kT = TT.states[fT];
                  if (MT(GT, oT)) {
                    var XT = KY(JY((uT ? zY(AT) : [].concat(VT.exit, AT, kT.entry).filter((function(TT) {
                        return TT
                      }))).map((function(TT) {
                        return aY(TT, rT._options.actions)
                      })), GT, oT), 3),
                      UT = XT[0],
                      lT = XT[1],
                      bT = XT[2],
                      gT = null != RT ? RT : YT;
                    return {
                      value: gT,
                      context: lT,
                      actions: UT,
                      changed: RT !== YT || UT.length > 0 || bT,
                      matches: pY(gT)
                    }
                  }
                }
              } catch (PY) {
                dT = {
                  error: PY
                }
              } finally {
                try {
                  WT && !WT.done && (yT = mT.return) && yT.call(mT)
                } finally {
                  if (dT) throw dT.error
                }
              }
            }
            return vY(YT, GT)
          }
        };
      return rT
    }
    var CY = function(TT, wT) {
      return TT.actions.forEach((function(NT) {
        var dT = NT.exec;
        return dT && dT(TT.context, wT)
      }))
    };

    function ZY(TT) {
      var wT = TT.initialState,
        NT = jY.NotStarted,
        dT = new Set,
        yT = {
          _machine: TT,
          send: function(yT) {
            NT === jY.Running && (wT = TT.transition(wT, yT), CY(wT, nY(yT)), dT.forEach((function(TT) {
              return TT(wT)
            })))
          },
          subscribe: function(TT) {
            return dT.add(TT), TT(wT), {
              unsubscribe: function() {
                return dT.delete(TT)
              }
            }
          },
          start: function(dT) {
            if (dT) {
              var rT = "object" == typeof dT ? dT : {
                context: TT.config.context,
                value: dT
              };
              wT = {
                value: rT.value,
                actions: [],
                context: rT.context,
                matches: pY(rT.value)
              }
            }
            return NT = jY.Running, CY(wT, qY), yT
          },
          stop: function() {
            return NT = jY.Stopped, dT.clear(), yT
          },
          get state() {
            return wT
          },
          get status() {
            return NT
          }
        };
      return yT
    }

    function IY(TT, wT) {
      let {
        getCastFn: NT,
        applyEventsSynchronously: dT,
        emitter: yT
      } = wT;
      return ZY(OY({
        id: "player",
        context: TT,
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
          castEvent: sY({
            lastPlayedEvent: (TT, wT) => "CAST_EVENT" === wT.type ? wT.payload.event : TT.lastPlayedEvent
          }),
          recordTimeOffset: sY(((TT, wT) => {
            let NT = TT.timeOffset;
            return "payload" in wT && "timeOffset" in wT.payload && (NT = wT.payload.timeOffset), {
              ...TT,
              timeOffset: NT,
              baselineTime: TT.events[0].timestamp + NT
            }
          })),
          play(TT) {
            var wT;
            const {
              timer: rT,
              events: xT,
              baselineTime: YT,
              lastPlayedEvent: GT
            } = TT;
            rT.clear();
            for (const NT of xT) cY(NT, YT);
            const oT = function(TT, wT) {
              for (let NT = TT.length - 1; NT >= 0; NT--) {
                const dT = TT[NT];
                if (dT.type === Lx.Meta && dT.timestamp <= wT) return TT.slice(NT)
              }
              return TT
            }(xT, YT);
            let VT = null == GT ? void 0 : GT.timestamp;
            (null == GT ? void 0 : GT.type) === Lx.IncrementalSnapshot && GT.data.source === Ex.MouseMove && (VT = GT.timestamp + (null == (wT = GT.data.positions[0]) ? void 0 : wT.timeOffset)), YT < (VT || 0) && yT.emit(Px.PlayBack);
            const hT = new Array;
            for (const dT of oT)
              if (!(VT && VT < YT && (dT.timestamp <= VT || dT === GT)))
                if (dT.timestamp < YT) hT.push(dT);
                else {
                  const TT = NT(dT, !1);
                  rT.addAction({
                    doAction: () => {
                      TT()
                    },
                    delay: dT.delay
                  })
                } dT(hT), yT.emit(Px.Flush), rT.start()
          },
          pause(TT) {
            TT.timer.clear()
          },
          resetLastPlayedEvent: sY((TT => ({
            ...TT,
            lastPlayedEvent: null
          }))),
          startLive: sY({
            baselineTime: (TT, wT) => (TT.timer.start(), "TO_LIVE" === wT.type && wT.payload.baselineTime ? wT.payload.baselineTime : Date.now())
          }),
          addEvent: sY(((TT, wT) => {
            const {
              baselineTime: dT,
              timer: yT,
              events: rT
            } = TT;
            if ("ADD_EVENT" === wT.type) {
              const {
                event: TT
              } = wT.payload;
              cY(TT, dT);
              let xT = rT.length - 1;
              if (!rT[xT] || rT[xT].timestamp <= TT.timestamp) rT.push(TT);
              else {
                let wT = -1,
                  NT = 0;
                for (; NT <= xT;) {
                  const wT = Math.floor((NT + xT) / 2);
                  rT[wT].timestamp <= TT.timestamp ? NT = wT + 1 : xT = wT - 1
                } - 1 === wT && (wT = NT), rT.splice(wT, 0, TT)
              }
              const YT = TT.timestamp < dT,
                GT = NT(TT, YT);
              YT ? GT() : yT.isActive() && yT.addAction({
                doAction: () => {
                  GT()
                },
                delay: TT.delay
              })
            }
            return {
              ...TT,
              events: rT
            }
          }))
        }
      }))
    }
    const tY = new Map;

    function QY(TT, wT) {
      let NT = tY.get(TT);
      return NT || (NT = new Map, tY.set(TT, NT)), NT.has(wT) || NT.set(wT, []), NT.get(wT)
    }

    function HY(TT, wT, NT) {
      return async dT => {
        if (dT && "object" === typeof dT && "rr_type" in dT) {
          if (NT && (NT.isUnchanged = !1), "ImageBitmap" === dT.rr_type && "args" in dT) {
            const yT = await HY(TT, wT, NT)(dT.args);
            return await createImageBitmap.apply(null, yT)
          }
          if ("index" in dT) {
            if (NT || null === wT) return dT;
            const {
              rr_type: TT,
              index: yT
            } = dT;
            return QY(wT, TT)[yT]
          }
          if ("args" in dT) {
            const {
              rr_type: yT,
              args: rT
            } = dT;
            return new(0, window[yT])(...await Promise.all(rT.map(HY(TT, wT, NT))))
          }
          if ("base64" in dT) return function(TT) {
            var wT, NT, dT, yT, rT, xT = .75 * TT.length,
              YT = TT.length,
              GT = 0;
            "=" === TT[TT.length - 1] && (xT--, "=" === TT[TT.length - 2] && xT--);
            var oT = new ArrayBuffer(xT),
              VT = new Uint8Array(oT);
            for (wT = 0; wT < YT; wT += 4) NT = VY[TT.charCodeAt(wT)], dT = VY[TT.charCodeAt(wT + 1)], yT = VY[TT.charCodeAt(wT + 2)], rT = VY[TT.charCodeAt(wT + 3)], VT[GT++] = NT << 2 | dT >> 4, VT[GT++] = (15 & dT) << 4 | yT >> 2, VT[GT++] = (3 & yT) << 6 | 63 & rT;
            return oT
          }(dT.base64);
          if ("src" in dT) {
            const wT = TT.get(dT.src);
            if (wT) return wT;
            {
              const wT = new Image;
              return wT.src = dT.src, TT.set(dT.src, wT), wT
            }
          }
          if ("data" in dT && "Blob" === dT.rr_type) {
            const yT = await Promise.all(dT.data.map(HY(TT, wT, NT)));
            return new Blob(yT, {
              type: dT.type
            })
          }
        } else if (Array.isArray(dT)) {
          return await Promise.all(dT.map(HY(TT, wT, NT)))
        }
        return dT
      }
    }
    const TG = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function wG(TT) {
      let {
        mutation: wT,
        target: NT,
        type: dT,
        imageMap: yT,
        errorHandler: rT
      } = TT;
      try {
        const TT = function(TT, wT) {
          try {
            return wT === Kx.WebGL ? TT.getContext("webgl") || TT.getContext("experimental-webgl") : TT.getContext("webgl2")
          } catch (NT) {
            return null
          }
        }(NT, dT);
        if (!TT) return;
        if (wT.setter) return void(TT[wT.property] = wT.args[0]);
        const rT = TT[wT.property],
          xT = await Promise.all(wT.args.map(HY(yT, TT)));
        ! function(TT, wT) {
          if (!(null == wT ? void 0 : wT.constructor)) return;
          const {
            name: NT
          } = wT.constructor;
          if (!TG.includes(NT)) return;
          const dT = QY(TT, NT);
          dT.includes(wT) || dT.push(wT)
        }(TT, rT.apply(TT, xT))
      } catch (xT) {
        rT(wT, xT)
      }
    }
    async function NG(TT) {
      let {
        event: wT,
        mutation: NT,
        target: dT,
        imageMap: yT,
        canvasEventMap: rT,
        errorHandler: xT
      } = TT;
      try {
        const TT = rT.get(wT) || NT,
          YT = "commands" in TT ? TT.commands : [TT];
        if ([Kx.WebGL, Kx.WebGL2].includes(NT.type)) {
          for (let TT = 0; TT < YT.length; TT++) {
            const wT = YT[TT];
            await wG({
              mutation: wT,
              type: NT.type,
              target: dT,
              imageMap: yT,
              errorHandler: xT
            })
          }
          return
        }
        await async function(TT) {
          let {
            event: wT,
            mutations: NT,
            target: dT,
            imageMap: yT,
            errorHandler: rT
          } = TT;
          const xT = dT.getContext("2d");
          if (!xT) return void rT(NT[0], new Error("Canvas context is null"));
          const YT = NT.map((async TT => Promise.all(TT.args.map(HY(yT, xT)))));
          (await Promise.all(YT)).forEach(((TT, dT) => {
            const YT = NT[dT];
            try {
              if (YT.setter) return void(xT[YT.property] = YT.args[0]);
              const NT = xT[YT.property];
              "drawImage" === YT.property && "string" === typeof YT.args[0] ? (yT.get(wT), NT.apply(xT, YT.args)) : NT.apply(xT, TT)
            } catch (GT) {
              rT(YT, GT)
            }
          }))
        }({
          event: wT,
          mutations: YT,
          target: dT,
          imageMap: yT,
          errorHandler: xT
        })
      } catch (YT) {
        xT(NT, YT)
      }
    }
    class dG {
      constructor(TT) {
        rT(this, "mediaMap", new Map), rT(this, "warn"), rT(this, "service"), rT(this, "speedService"), rT(this, "emitter"), rT(this, "getCurrentTime"), rT(this, "metadataCallbackMap", new Map), this.warn = TT.warn, this.service = TT.service, this.speedService = TT.speedService, this.emitter = TT.emitter, this.getCurrentTime = TT.getCurrentTime, this.emitter.on(Px.Start, this.start.bind(this)), this.emitter.on(Px.SkipStart, this.start.bind(this)), this.emitter.on(Px.Pause, this.pause.bind(this)), this.emitter.on(Px.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((wT, NT) => {
          this.syncTargetWithState(NT), TT.pause && NT.pause()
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
      seekTo(TT) {
        let {
          time: wT,
          target: NT,
          mediaState: dT
        } = TT;
        if (dT.isPlaying) {
          const TT = (wT - dT.lastInteractionTimeOffset) / 1e3 * dT.playbackRate,
            yT = "duration" in NT && NT.duration;
          if (Number.isNaN(yT)) return void this.waitForMetadata(NT);
          let rT = dT.currentTimeAtLastInteraction + TT;
          NT.loop && !1 !== yT && (rT %= yT), NT.currentTime = rT
        } else NT.pause(), NT.currentTime = dT.currentTimeAtLastInteraction
      }
      waitForMetadata(TT) {
        if (this.metadataCallbackMap.has(TT)) return;
        if (!("addEventListener" in TT)) return;
        const wT = () => {
          this.metadataCallbackMap.delete(TT);
          const wT = this.mediaMap.get(TT);
          wT && this.seekTo({
            time: this.getCurrentTime(),
            target: TT,
            mediaState: wT
          })
        };
        this.metadataCallbackMap.set(TT, wT), TT.addEventListener("loadedmetadata", wT, {
          once: !0
        })
      }
      getMediaStateFromMutation(TT) {
        let {
          target: wT,
          timeOffset: NT,
          mutation: dT
        } = TT;
        const yT = this.mediaMap.get(wT),
          {
            type: rT,
            playbackRate: xT,
            currentTime: YT,
            muted: GT,
            volume: oT,
            loop: VT
          } = dT;
        return {
          isPlaying: rT === jx.Play || rT !== jx.Pause && ((null == yT ? void 0 : yT.isPlaying) || null !== wT.getAttribute("autoplay")),
          currentTimeAtLastInteraction: YT ?? (null == yT ? void 0 : yT.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: NT,
          playbackRate: xT ?? (null == yT ? void 0 : yT.playbackRate) ?? 1,
          volume: oT ?? (null == yT ? void 0 : yT.volume) ?? 1,
          muted: GT ?? (null == yT ? void 0 : yT.muted) ?? null === wT.getAttribute("muted"),
          loop: VT ?? (null == yT ? void 0 : yT.loop) ?? null === wT.getAttribute("loop")
        }
      }
      syncTargetWithState(TT) {
        const wT = this.mediaMap.get(TT);
        if (!wT) return;
        const {
          muted: NT,
          loop: dT,
          volume: yT,
          isPlaying: rT
        } = wT, xT = this.service.state.matches("paused"), YT = wT.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: TT,
            mediaState: wT
          }), TT.volume !== yT && (TT.volume = yT), TT.muted = NT, TT.loop = dT, TT.playbackRate !== YT && (TT.playbackRate = YT), rT && !xT ? TT.play() : TT.pause()
        } catch (GT) {
          this.warn(`Failed to replay media interactions: ${GT.message||GT}`)
        }
      }
      addMediaElements(TT, wT, NT) {
        if (!["AUDIO", "VIDEO"].includes(TT.nodeName)) return;
        const dT = TT,
          yT = NT.getMeta(dT);
        if (!yT || !("attributes" in yT)) return;
        const rT = this.service.state.matches("paused"),
          xT = yT.attributes;
        let YT = !1;
        YT = xT.rr_mediaState ? "played" === xT.rr_mediaState : null !== dT.getAttribute("autoplay"), YT && rT && dT.pause();
        let GT = 1;
        "number" === typeof xT.rr_mediaPlaybackRate && (GT = xT.rr_mediaPlaybackRate);
        let oT = !1;
        oT = "boolean" === typeof xT.rr_mediaMuted ? xT.rr_mediaMuted : null !== dT.getAttribute("muted");
        let VT = !1;
        VT = "boolean" === typeof xT.rr_mediaLoop ? xT.rr_mediaLoop : null !== dT.getAttribute("loop");
        let hT = 1;
        "number" === typeof xT.rr_mediaVolume && (hT = xT.rr_mediaVolume);
        let mT = 0;
        "number" === typeof xT.rr_mediaCurrentTime && (mT = xT.rr_mediaCurrentTime), this.mediaMap.set(dT, {
          isPlaying: YT,
          currentTimeAtLastInteraction: mT,
          lastInteractionTimeOffset: wT,
          playbackRate: GT,
          volume: hT,
          muted: oT,
          loop: VT
        }), this.syncTargetWithState(dT)
      }
      mediaMutation(TT) {
        let {
          target: wT,
          timeOffset: NT,
          mutation: dT
        } = TT;
        this.mediaMap.set(wT, this.getMediaStateFromMutation({
          target: wT,
          timeOffset: NT,
          mutation: dT
        })), this.syncTargetWithState(wT)
      }
      isSupportedMediaElement(TT) {
        return ["AUDIO", "VIDEO"].includes(TT.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function yG(TT, wT) {
      if ("DIALOG" !== TT.nodeName || TT instanceof dr) return;
      const NT = TT,
        dT = NT.open,
        yT = dT && NT.matches("dialog:modal"),
        rT = NT.getAttribute("rr_open_mode"),
        xT = "string" === typeof(null == wT ? void 0 : wT.attributes.open) || "string" === typeof NT.getAttribute("open"),
        YT = "modal" === rT;
      dT && !(yT && "non-modal" === rT || !yT && YT) || (NT.isConnected ? (dT && NT.close(), xT && (YT ? NT.showModal() : NT.show())) : console.warn("dialog is not attached to the dom", NT))
    }

    function rG(TT, wT) {
      if ("DIALOG" !== TT.nodeName || TT instanceof dr) return;
      const NT = TT;
      NT.isConnected ? null === wT.attributes.open && (NT.removeAttribute("open"), NT.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", NT)
    }
    const xG = function(TT) {
        return {
          all: TT = TT || new Map,
          on: function(wT, NT) {
            var dT = TT.get(wT);
            dT ? dT.push(NT) : TT.set(wT, [NT])
          },
          off: function(wT, NT) {
            var dT = TT.get(wT);
            dT && (NT ? dT.splice(dT.indexOf(NT) >>> 0, 1) : TT.set(wT, []))
          },
          emit: function(wT, NT) {
            var dT = TT.get(wT);
            dT && dT.slice().map((function(TT) {
              TT(NT)
            })), (dT = TT.get("*")) && dT.slice().map((function(TT) {
              TT(wT, NT)
            }))
          }
        }
      },
      YG = "[replayer]",
      GG = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function oG(TT) {
      return TT.type == Lx.IncrementalSnapshot && (TT.data.source == Ex.TouchMove || TT.data.source == Ex.MouseInteraction && TT.data.type == ix.TouchStart)
    }
    class VG {
      constructor(TT, wT) {
        var NT = this;
        if (rT(this, "wrapper"), rT(this, "iframe"), rT(this, "UNSAFE_replayCanvas", !1), rT(this, "service"), rT(this, "speedService"), rT(this, "config"), rT(this, "usingVirtualDom", !1), rT(this, "virtualDom", new Ur), rT(this, "mouse"), rT(this, "mouseTail", null), rT(this, "tailPositions", []), rT(this, "emitter", xG()), rT(this, "nextUserInteractionEvent"), rT(this, "legacy_missingNodeRetryMap", {}), rT(this, "cache", QN()), rT(this, "imageMap", new Map), rT(this, "canvasEventMap", new Map), rT(this, "mirror", lT()), rT(this, "styleMirror", new Ux), rT(this, "mediaManager"), rT(this, "firstFullSnapshot", null), rT(this, "newDocumentQueue", []), rT(this, "mousePos", null), rT(this, "touchActive", null), rT(this, "lastMouseDownEvent", null), rT(this, "lastHoveredRootNode"), rT(this, "lastSelectionData", null), rT(this, "constructedStyleMutations", []), rT(this, "adoptedStyleSheets", []), rT(this, "handleResize", (TT => {
            this.iframe.style.display = "inherit";
            for (const wT of [this.mouseTail, this.iframe]) wT && (wT.setAttribute("width", String(TT.width)), wT.setAttribute("height", String(TT.height)))
          })), rT(this, "applyEventsSynchronously", (TT => {
            for (const wT of TT) {
              switch (wT.type) {
                case Lx.DomContentLoaded:
                case Lx.Load:
                  continue;
                case Lx.FullSnapshot:
                case Lx.Meta:
                case Lx.Plugin:
                case Lx.IncrementalSnapshot:
              }
              this.getCastFn(wT, !0)()
            }
          })), rT(this, "getCastFn", (function(TT) {
            let wT, dT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (TT.type) {
              case Lx.DomContentLoaded:
              case Lx.Load:
                break;
              case Lx.Custom:
                wT = () => {
                  NT.emitter.emit(Px.CustomEvent, TT)
                };
                break;
              case Lx.Meta:
                wT = () => NT.emitter.emit(Px.Resize, {
                  width: TT.data.width,
                  height: TT.data.height
                });
                break;
              case Lx.FullSnapshot:
                wT = () => {
                  var wT;
                  if (NT.firstFullSnapshot) {
                    if (NT.firstFullSnapshot === TT) return void(NT.firstFullSnapshot = !0)
                  } else NT.firstFullSnapshot = !0;
                  NT.mediaManager.reset(), NT.styleMirror.reset(), NT.rebuildFullSnapshot(TT, dT), null == (wT = NT.iframe.contentWindow) || wT.scrollTo(TT.data.initialOffset)
                };
                break;
              case Lx.IncrementalSnapshot:
                wT = () => {
                  if (NT.applyIncremental(TT, dT), !dT && (TT === NT.nextUserInteractionEvent && (NT.nextUserInteractionEvent = null, NT.backToNormal()), NT.config.skipInactive && !NT.nextUserInteractionEvent)) {
                    for (const wT of NT.service.state.context.events)
                      if (!(wT.timestamp <= TT.timestamp) && NT.isUserInteraction(wT)) {
                        wT.delay - TT.delay > NT.config.inactivePeriodThreshold * NT.speedService.state.context.timer.speed && (NT.nextUserInteractionEvent = wT);
                        break
                      } if (NT.nextUserInteractionEvent) {
                      const wT = NT.nextUserInteractionEvent.delay - TT.delay,
                        dT = {
                          speed: Math.min(Math.round(wT / 5e3), NT.config.maxSpeed)
                        };
                      NT.speedService.send({
                        type: "FAST_FORWARD",
                        payload: dT
                      }), NT.emitter.emit(Px.SkipStart, dT)
                    }
                  }
                }
            }
            return () => {
              wT && wT();
              for (const wT of NT.config.plugins || []) wT.handler && wT.handler(TT, dT, {
                replayer: NT
              });
              NT.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: TT
                }
              });
              const yT = NT.service.state.context.events.length - 1;
              if (!NT.config.liveMode && TT === NT.service.state.context.events[yT]) {
                const wT = () => {
                  yT < NT.service.state.context.events.length - 1 || (NT.backToNormal(), NT.service.send("END"), NT.emitter.emit(Px.Finish))
                };
                let dT = 50;
                TT.type === Lx.IncrementalSnapshot && TT.data.source === Ex.MouseMove && TT.data.positions.length && (dT += Math.max(0, -TT.data.positions[0].timeOffset)), setTimeout(wT, dT)
              }
              NT.emitter.emit(Px.EventCast, TT)
            }
          })), !(null == wT ? void 0 : wT.liveMode) && TT.length < 2) throw new Error("Replayer need at least 2 events.");
        const dT = {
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
          mouseTail: GG,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, dT, wT), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Px.Resize, this.handleResize), this.setupDom();
        for (const rT of this.config.plugins || []) rT.getMirror && rT.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Px.Flush, (() => {
          if (this.usingVirtualDom) {
            const NT = {
              mirror: this.mirror,
              applyCanvas: (TT, wT, NT) => {
                NG({
                  event: TT,
                  mutation: wT,
                  target: NT,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (TT, wT) => {
                TT.source === Ex.StyleSheetRule ? this.applyStyleSheetRule(TT, wT) : TT.source === Ex.StyleDeclaration && this.applyStyleDeclaration(TT, wT)
              },
              afterAppend: (TT, wT) => {
                for (const NT of this.config.plugins || []) NT.onBuild && NT.onBuild(TT, {
                  id: wT,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Mr(this.iframe.contentDocument, this.virtualDom, NT, this.virtualDom.mirror)
            } catch (TT) {
              this.warn(TT)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const TT in this.legacy_missingNodeRetryMap) try {
                const wT = this.legacy_missingNodeRetryMap[TT],
                  dT = fr(wT.node, this.mirror, this.virtualDom.mirror);
                Mr(dT, wT.node, NT, this.virtualDom.mirror), wT.node = dT
              } catch (wT) {
                this.warn(wT)
              }
            this.constructedStyleMutations.forEach((TT => {
              this.applyStyleSheetMutation(TT)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((TT => {
              this.applyAdoptedStyleSheet(TT)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [TT, wT] = this.lastMouseDownEvent;
            TT.dispatchEvent(wT)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Px.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const yT = new iY([], {
          speed: this.config.speed
        });
        this.service = IY({
          events: TT.map((TT => wT && wT.unpackFn ? wT.unpackFn(TT) : TT)).sort(((TT, wT) => TT.timestamp - wT.timestamp)),
          timer: yT,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((TT => {
          this.emitter.emit(Px.StateChange, {
            player: TT
          })
        })), this.speedService = ZY(OY({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: yT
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
            setSpeed: (TT, wT) => {
              "payload" in wT && TT.timer.setSpeed(wT.payload.speed)
            },
            recordSpeed: sY({
              normalSpeed: TT => TT.timer.speed
            }),
            restoreSpeed: TT => {
              TT.timer.setSpeed(TT.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((TT => {
          this.emitter.emit(Px.StateChange, {
            speed: TT
          })
        })), this.mediaManager = new dG({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const xT = this.service.state.context.events.find((TT => TT.type === Lx.Meta)),
          YT = this.service.state.context.events.find((TT => TT.type === Lx.FullSnapshot));
        if (xT) {
          const {
            width: TT,
            height: wT
          } = xT.data;
          setTimeout((() => {
            this.emitter.emit(Px.Resize, {
              width: TT,
              height: wT
            })
          }), 0)
        }
        YT && setTimeout((() => {
          var TT;
          this.firstFullSnapshot || (this.firstFullSnapshot = YT, this.rebuildFullSnapshot(YT), null == (TT = this.iframe.contentWindow) || TT.scrollTo(YT.data.initialOffset))
        }), 1), this.service.state.context.events.find(oG) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(TT, wT) {
        return this.emitter.on(TT, wT), this
      }
      off(TT, wT) {
        return this.emitter.off(TT, wT), this
      }
      setConfig(TT) {
        Object.keys(TT).forEach((wT => {
          TT[wT], this.config[wT] = TT[wT]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof TT.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: TT.speed
          }
        }), "undefined" !== typeof TT.mouseTail && (!1 === TT.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const TT = this.service.state.context.events[0],
          wT = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: TT.timestamp,
          endTime: wT.timestamp,
          totalTime: wT.timestamp - TT.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: TT,
          events: wT
        } = this.service.state.context;
        return TT - wT[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var wT, NT;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: TT
          }
        }), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.remove("rrweb-paused"), this.emitter.emit(Px.Start)
      }
      pause(TT) {
        var wT, NT;
        void 0 === TT && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof TT && (this.play(TT), this.service.send({
          type: "PAUSE"
        })), null == (NT = null == (wT = this.iframe.contentDocument) ? void 0 : wT.getElementsByTagName("html")[0]) || NT.classList.add("rrweb-paused"), this.emitter.emit(Px.Pause)
      }
      resume() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(TT), this.emitter.emit(Px.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Px.Destroy)
      }
      startLive(TT) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: TT
          }
        })
      }
      addEvent(TT) {
        const wT = this.config.unpackFn ? this.config.unpackFn(TT) : TT;
        oG(wT) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: wT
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
        this.cache = QN()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(TT) {
          var wT;
          if (!TT.root.isConnected) throw new Error(HN);
          const NT = TT.root.ownerDocument.createElement("iframe");
          for (const [yT, rT] of Object.entries(TT.iframeAttributes || {})) "sandbox" !== yT && NT.setAttribute(yT, rT);
          NT.setAttribute("sandbox", "allow-same-origin"), TT.root.appendChild(NT);
          const dT = NT.contentDocument;
          if (!dT || !NT.contentWindow) throw null == (wT = NT.parentNode) || wT.removeChild(NT), new Error(HN);
          return Td.add(dT), NT
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (EY(this.iframe.contentWindow, this.iframe.contentDocument), Fx(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const NT = [],
          dT = new Set,
          yT = (wT, yT) => {
            if ("DIALOG" === wT.nodeName && dT.add(wT), this.collectIframeAndAttachDocument(NT, wT), this.mediaManager.isSupportedMediaElement(wT)) {
              const {
                events: NT
              } = this.service.state.context;
              this.mediaManager.addMediaElements(wT, TT.timestamp - NT[0].timestamp, this.mirror)
            }
            for (const TT of this.config.plugins || []) TT.onBuild && TT.onBuild(wT, {
              id: yT,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), rd(TT.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: yT,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), yT(this.iframe.contentDocument, TT.data.node.id);
        for (const {
            mutationInQueue: YT,
            builtNode: GT
          }
          of NT) this.attachDocumentToIframe(YT, GT), this.newDocumentQueue = this.newDocumentQueue.filter((TT => TT !== YT));
        const {
          documentElement: rT,
          head: xT
        } = this.iframe.contentDocument;
        this.insertStyleRules(rT, xT), dT.forEach((TT => yG(TT))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Px.FullsnapshotRebuilded, TT), wT || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(TT, wT) {
        var NT;
        const dT = (yT = this.config.blockClass, [`.${yT} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var yT;
        if (this.config.pauseAnimation && dT.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), dT.length)
          if (this.usingVirtualDom) {
            const NT = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(NT, sr(NT, this.virtualDom.unserializedId)), TT.insertBefore(NT, wT), NT.rules.push({
              source: Ex.StyleSheetRule,
              adds: dT.map(((TT, wT) => ({
                rule: TT,
                index: wT
              })))
            })
          } else {
            const yT = document.createElement("style");
            TT.insertBefore(yT, wT);
            for (let TT = 0; TT < dT.length; TT++) null == (NT = yT.sheet) || NT.insertRule(dT[TT], TT)
          }
      }
      attachDocumentToIframe(TT, wT) {
        const NT = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          dT = [],
          yT = new Set,
          rT = (TT, rT) => {
            "DIALOG" === TT.nodeName && yT.add(TT), this.collectIframeAndAttachDocument(dT, TT);
            const xT = NT.getMeta(TT);
            if ((null == xT ? void 0 : xT.type) === qx.Element && "HTML" === (null == xT ? void 0 : xT.tagName.toUpperCase())) {
              const {
                documentElement: TT,
                head: NT
              } = wT.contentDocument;
              this.insertStyleRules(TT, NT)
            }
            if (!this.usingVirtualDom)
              for (const wT of this.config.plugins || []) wT.onBuild && wT.onBuild(TT, {
                id: rT,
                replayer: this
              })
          };
        yd(TT.node, {
          doc: wT.contentDocument,
          mirror: NT,
          hackCss: !0,
          skipChild: !1,
          afterAppend: rT,
          cache: this.cache
        }), rT(wT.contentDocument, TT.node.id);
        for (const {
            mutationInQueue: xT,
            builtNode: YT
          }
          of dT) this.attachDocumentToIframe(xT, YT), this.newDocumentQueue = this.newDocumentQueue.filter((TT => TT !== xT));
        yT.forEach((TT => yG(TT)))
      }
      collectIframeAndAttachDocument(TT, wT) {
        if (Ax(wT, this.mirror)) {
          const NT = this.newDocumentQueue.find((TT => TT.parentId === this.mirror.getId(wT)));
          NT && TT.push({
            mutationInQueue: NT,
            builtNode: wT
          })
        }
      }
      waitForStylesheetLoad() {
        var TT;
        const wT = null == (TT = this.iframe.contentDocument) ? void 0 : TT.head;
        if (wT) {
          const TT = new Set;
          let NT, dT = this.service.state;
          const yT = () => {
            dT = this.service.state
          };
          this.emitter.on(Px.Start, yT), this.emitter.on(Px.Pause, yT);
          const rT = () => {
            this.emitter.off(Px.Start, yT), this.emitter.off(Px.Pause, yT)
          };
          wT.querySelectorAll('link[rel="stylesheet"]').forEach((wT => {
            wT.sheet || (TT.add(wT), wT.addEventListener("load", (() => {
              TT.delete(wT), 0 === TT.size && -1 !== NT && (dT.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Px.LoadStylesheetEnd), NT && clearTimeout(NT), rT())
            })))
          })), TT.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Px.LoadStylesheetStart), NT = setTimeout((() => {
            dT.matches("playing") && this.play(this.getCurrentTime()), NT = -1, rT()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const TT = [];
        for (const wT of this.service.state.context.events)
          if (wT.type === Lx.IncrementalSnapshot && wT.data.source === Ex.CanvasMutation) {
            TT.push(this.deserializeAndPreloadCanvasEvents(wT.data, wT));
            ("commands" in wT.data ? wT.data.commands : [wT.data]).forEach((TT => {
              this.preloadImages(TT, wT)
            }))
          } return Promise.all(TT)
      }
      preloadImages(TT, wT) {
        if ("drawImage" === TT.property && "string" === typeof TT.args[0] && !this.imageMap.has(wT)) {
          const TT = document.createElement("canvas"),
            wT = TT.getContext("2d"),
            NT = null == wT ? void 0 : wT.createImageData(TT.width, TT.height);
          null == wT || wT.putImageData(NT, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(TT, wT) {
        if (!this.canvasEventMap.has(wT)) {
          const NT = {
            isUnchanged: !0
          };
          if ("commands" in TT) {
            const dT = await Promise.all(TT.commands.map((async TT => {
              const wT = await Promise.all(TT.args.map(HY(this.imageMap, null, NT)));
              return {
                ...TT,
                args: wT
              }
            })));
            !1 === NT.isUnchanged && this.canvasEventMap.set(wT, {
              ...TT,
              commands: dT
            })
          } else {
            const dT = await Promise.all(TT.args.map(HY(this.imageMap, null, NT)));
            !1 === NT.isUnchanged && this.canvasEventMap.set(wT, {
              ...TT,
              args: dT
            })
          }
        }
      }
      applyIncremental(TT, wT) {
        var NT, dT, yT;
        const {
          data: rT
        } = TT;
        switch (rT.source) {
          case Ex.Mutation:
            try {
              this.applyMutation(rT, wT)
            } catch (xT) {
              this.warn(`Exception in mutation ${xT.message||xT}`, rT)
            }
            break;
          case Ex.Drag:
          case Ex.TouchMove:
          case Ex.MouseMove:
            if (wT) {
              const TT = rT.positions[rT.positions.length - 1];
              this.mousePos = {
                x: TT.x,
                y: TT.y,
                id: TT.id,
                debugData: rT
              }
            } else rT.positions.forEach((NT => {
              const dT = {
                doAction: () => {
                  this.moveAndHover(NT.x, NT.y, NT.id, wT, rT)
                },
                delay: NT.timeOffset + TT.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(dT)
            })), this.timer.addAction({
              doAction() {},
              delay: TT.delay - (null == (NT = rT.positions[0]) ? void 0 : NT.timeOffset)
            });
            break;
          case Ex.MouseInteraction: {
            if (-1 === rT.id) break;
            const TT = new Event(gT(ix[rT.type])),
              NT = this.mirror.YH(rT.id);
            if (!NT) return this.debugNodeNotFound(rT, rT.id);
            this.emitter.emit(Px.MouseInteraction, {
              type: rT.type,
              target: NT
            });
            const {
              triggerFocus: dT
            } = this.config;
            switch (rT.type) {
              case ix.Blur:
                "blur" in NT && NT.blur();
                break;
              case ix.Focus:
                dT && NT.focus && NT.focus({
                  preventScroll: !0
                });
                break;
              case ix.Click:
              case ix.TouchStart:
              case ix.TouchEnd:
              case ix.MouseDown:
              case ix.MouseUp:
                wT ? (rT.type === ix.TouchStart ? this.touchActive = !0 : rT.type === ix.TouchEnd && (this.touchActive = !1), rT.type === ix.MouseDown ? this.lastMouseDownEvent = [NT, TT] : rT.type === ix.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: rT.x || 0,
                  y: rT.y || 0,
                  id: rT.id,
                  debugData: rT
                }) : (rT.type === ix.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(rT.x || 0, rT.y || 0, rT.id, wT, rT), rT.type === ix.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : rT.type === ix.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : rT.type === ix.TouchEnd ? this.mouse.classList.remove("touch-active") : NT.dispatchEvent(TT));
                break;
              case ix.TouchCancel:
                wT ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                NT.dispatchEvent(TT)
            }
            break
          }
          case Ex.Scroll:
            if (-1 === rT.id) break;
            if (this.usingVirtualDom) {
              const TT = this.virtualDom.mirror.YH(rT.id);
              if (!TT) return this.debugNodeNotFound(rT, rT.id);
              TT.scrollData = rT;
              break
            }
            this.applyScroll(rT, wT);
            break;
          case Ex.ViewportResize:
            this.emitter.emit(Px.Resize, {
              width: rT.width,
              height: rT.height
            });
            break;
          case Ex.Input:
            if (-1 === rT.id) break;
            if (this.usingVirtualDom) {
              const TT = this.virtualDom.mirror.YH(rT.id);
              if (!TT) return this.debugNodeNotFound(rT, rT.id);
              TT.inputData = rT;
              break
            }
            this.applyInput(rT);
            break;
          case Ex.MediaInteraction: {
            const wT = this.usingVirtualDom ? this.virtualDom.mirror.YH(rT.id) : this.mirror.YH(rT.id);
            if (!wT) return this.debugNodeNotFound(rT, rT.id);
            const NT = wT,
              {
                events: dT
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: NT,
              timeOffset: TT.timestamp - dT[0].timestamp,
              mutation: rT
            });
            break
          }
          case Ex.StyleSheetRule:
          case Ex.StyleDeclaration:
            this.usingVirtualDom ? rT.styleId ? this.constructedStyleMutations.push(rT) : rT.id && (null == (dT = this.virtualDom.mirror.YH(rT.id)) || dT.rules.push(rT)) : this.applyStyleSheetMutation(rT);
            break;
          case Ex.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const wT = this.virtualDom.mirror.YH(rT.id);
              if (!wT) return this.debugNodeNotFound(rT, rT.id);
              wT.canvasMutations.push({
                event: TT,
                mutation: rT
              })
            } else {
              const wT = this.mirror.YH(rT.id);
              if (!wT) return this.debugNodeNotFound(rT, rT.id);
              NG({
                event: TT,
                mutation: rT,
                target: wT,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Ex.Font:
            try {
              const TT = new FontFace(rT.family, rT.buffer ? new Uint8Array(JSON.parse(rT.fontSource)) : rT.fontSource, rT.descriptors);
              null == (yT = this.iframe.contentDocument) || yT.fonts.add(TT)
            } catch (xT) {
              this.warn(xT)
            }
            break;
          case Ex.Selection:
            if (wT) {
              this.lastSelectionData = rT;
              break
            }
            this.applySelection(rT);
            break;
          case Ex.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(rT) : this.applyAdoptedStyleSheet(rT)
        }
      }
      applyMutation(TT, wT) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && wT && (this.usingVirtualDom = !0, qr(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const GT in this.legacy_missingNodeRetryMap) try {
            const TT = this.legacy_missingNodeRetryMap[GT],
              wT = Pr(TT.node, this.virtualDom, this.mirror);
            wT && (TT.node = wT)
          } catch (YT) {
            this.warn(YT)
          }
        const NT = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        TT.removes = TT.removes.filter((wT => !!NT.YH(wT.id) || (this.warnNodeNotFound(TT, wT.id), !1))), TT.removes.forEach((wT => {
          var dT;
          const yT = NT.YH(wT.id);
          if (!yT) return;
          let rT = NT.YH(wT.parentId);
          if (!rT) return this.warnNodeNotFound(TT, wT.parentId);
          if (wT.isShadow && ux(rT) && (rT = rT.shadowRoot), NT.removeNodeFromMap(yT), rT) try {
            rT.removeChild(yT), this.usingVirtualDom && "#text" === yT.nodeName && "STYLE" === rT.nodeName && (null == (dT = rT.rules) ? void 0 : dT.length) > 0 && (rT.rules = [])
          } catch (YT) {
            if (!(YT instanceof DOMException)) throw YT;
            this.warn("parent could not remove child in mutation", rT, yT, TT)
          }
        }));
        const dT = {
            ...this.legacy_missingNodeRetryMap
          },
          yT = [],
          rT = TT => {
            var wT, rT;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let xT = NT.YH(TT.parentId);
            if (!xT) return TT.node.type === qx.Document ? this.newDocumentQueue.push(TT) : yT.push(TT);
            TT.node.isShadow && (ux(xT) || xT.attachShadow({
              mode: "open"
            }), xT = xT.shadowRoot);
            let YT = null,
              GT = null;
            if (TT.previousId && (YT = NT.YH(TT.previousId)), TT.nextId && (GT = NT.YH(TT.nextId)), (TT => {
                let wT = null;
                return TT.nextId && (wT = NT.YH(TT.nextId)), null !== TT.nextId && void 0 !== TT.nextId && -1 !== TT.nextId && !wT
              })(TT)) return yT.push(TT);
            if (TT.node.rootId && !NT.YH(TT.node.rootId)) return;
            const oT = TT.node.rootId ? NT.YH(TT.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Ax(xT, NT)) return void this.attachDocumentToIframe(TT, xT);
            const VT = (TT, wT) => {
                if (!this.usingVirtualDom) {
                  yG(TT);
                  for (const NT of this.config.plugins || []) NT.onBuild && NT.onBuild(TT, {
                    id: wT,
                    replayer: this
                  })
                }
              },
              hT = yd(TT.node, {
                doc: oT,
                mirror: NT,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: VT
              });
            if (-1 === TT.previousId || -1 === TT.nextId) return void(dT[TT.node.id] = {
              node: hT,
              mutation: TT
            });
            const mT = NT.getMeta(xT);
            if (mT && mT.type === qx.Element && TT.node.type === qx.Text) {
              const TT = Array.isArray(xT.childNodes) ? xT.childNodes : Array.from(xT.childNodes);
              if ("textarea" === mT.tagName)
                for (const wT of TT) wT.nodeType === xT.TEXT_NODE && xT.removeChild(wT);
              else if ("style" === mT.tagName && 1 === TT.length)
                for (const wT of TT) wT.nodeType !== xT.TEXT_NODE || NT.hasNode(wT) || (hT.textContent = wT.textContent, xT.removeChild(wT))
            } else if ((null == mT ? void 0 : mT.type) === qx.Document) {
              const NT = xT;
              TT.node.type === qx.DocumentType && (null == (wT = NT.childNodes[0]) ? void 0 : wT.nodeType) === Node.DOCUMENT_TYPE_NODE && NT.removeChild(NT.childNodes[0]), "HTML" === hT.nodeName && NT.documentElement && NT.removeChild(NT.documentElement)
            }
            if (YT && YT.nextSibling && YT.nextSibling.parentNode ? xT.insertBefore(hT, YT.nextSibling) : GT && GT.parentNode ? xT.contains(GT) ? xT.insertBefore(hT, GT) : xT.insertBefore(hT, null) : xT.appendChild(hT), VT(hT, TT.node.id), this.usingVirtualDom && "#text" === hT.nodeName && "STYLE" === xT.nodeName && (null == (rT = xT.rules) ? void 0 : rT.length) > 0 && (xT.rules = []), Ax(hT, this.mirror)) {
              const TT = this.mirror.getId(hT),
                wT = this.newDocumentQueue.find((wT => wT.parentId === TT));
              wT && (this.attachDocumentToIframe(wT, hT), this.newDocumentQueue = this.newDocumentQueue.filter((TT => TT !== wT)))
            }(TT.previousId || TT.nextId) && this.legacy_resolveMissingNode(dT, xT, hT, TT)
          };
        TT.adds.forEach((TT => {
          rT(TT)
        }));
        const xT = Date.now();
        for (; yT.length;) {
          const TT = Rx(yT);
          if (yT.length = 0, Date.now() - xT > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", TT);
            break
          }
          for (const wT of TT) {
            NT.YH(wT.value.parentId) ? Sx(wT, (TT => {
              rT(TT)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", wT)
          }
        }
        Object.keys(dT).length && Object.assign(this.legacy_missingNodeRetryMap, dT), Xx(TT.texts).forEach((wT => {
          var dT;
          const yT = NT.YH(wT.id);
          if (!yT) {
            if (TT.removes.find((TT => TT.id === wT.id))) return;
            return this.warnNodeNotFound(TT, wT.id)
          }
          const rT = yT.parentElement;
          if (wT.value && rT && "STYLE" === rT.tagName ? yT.textContent = tN(wT.value, this.cache) : yT.textContent = wT.value, this.usingVirtualDom) {
            const TT = yT.parentNode;
            (null == (dT = null == TT ? void 0 : TT.rules) ? void 0 : dT.length) > 0 && (TT.rules = [])
          }
        })), TT.attributes.forEach((wT => {
          var dT;
          const yT = NT.YH(wT.id);
          if (!yT) {
            if (TT.removes.find((TT => TT.id === wT.id))) return;
            return this.warnNodeNotFound(TT, wT.id)
          }
          for (const TT in wT.attributes)
            if ("string" === typeof TT) {
              const xT = wT.attributes[TT];
              if (null === xT) yT.removeAttribute(TT), "open" === TT && rG(yT, wT);
              else if ("string" === typeof xT) try {
                if ("_cssText" === TT && ("LINK" === yT.nodeName || "STYLE" === yT.nodeName)) try {
                  const TT = NT.getMeta(yT),
                    dT = yd({
                      ...TT,
                      attributes: {
                        ...TT.attributes,
                        ...wT.attributes
                      }
                    }, {
                      doc: yT.ownerDocument,
                      mirror: NT,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(TT.attributes, wT.attributes);
                  const rT = yT.nextSibling,
                    xT = yT.parentNode;
                  if (dT && xT) {
                    xT.removeChild(yT), xT.insertBefore(dT, rT), NT.replace(wT.id, dT);
                    break
                  }
                } catch (rT) {}
                if ("value" === TT && "TEXTAREA" === yT.nodeName) {
                  const TT = yT;
                  TT.childNodes.forEach((wT => TT.removeChild(wT)));
                  const wT = null == (dT = yT.ownerDocument) ? void 0 : dT.createTextNode(xT);
                  wT && TT.appendChild(wT)
                } else yT.setAttribute(TT, xT);
                "rr_open_mode" === TT && "DIALOG" === yT.nodeName && yG(yT, wT)
              } catch (YT) {
                this.warn("An error occurred may due to the checkout feature.", YT)
              } else if ("style" === TT) {
                const TT = xT,
                  wT = yT;
                for (const NT in TT)
                  if (!1 === TT[NT]) wT.style.removeProperty(NT);
                  else if (TT[NT] instanceof Array) {
                  const dT = TT[NT];
                  wT.style.setProperty(NT, dT[0], dT[1])
                } else {
                  const dT = TT[NT];
                  wT.style.setProperty(NT, dT)
                }
              }
            }
        }))
      }
      applyScroll(TT, wT) {
        var NT, dT;
        const yT = this.mirror.YH(TT.id);
        if (!yT) return this.debugNodeNotFound(TT, TT.id);
        const rT = this.mirror.getMeta(yT);
        if (yT === this.iframe.contentDocument) null == (NT = this.iframe.contentWindow) || NT.scrollTo({
          top: TT.y,
          left: TT.x,
          behavior: wT ? "auto" : "smooth"
        });
        else if ((null == rT ? void 0 : rT.type) === qx.Document) null == (dT = yT.defaultView) || dT.scrollTo({
          top: TT.y,
          left: TT.x,
          behavior: wT ? "auto" : "smooth"
        });
        else try {
          yT.scrollTo({
            top: TT.y,
            left: TT.x,
            behavior: wT ? "auto" : "smooth"
          })
        } catch (xT) {}
      }
      applyInput(TT) {
        const wT = this.mirror.YH(TT.id);
        if (!wT) return this.debugNodeNotFound(TT, TT.id);
        try {
          wT.checked = TT.isChecked, wT.value = TT.text
        } catch (NT) {}
      }
      applySelection(TT) {
        try {
          const wT = new Set,
            NT = TT.Am.map((TT => {
              let {
                start: NT,
                startOffset: dT,
                end: yT,
                endOffset: rT
              } = TT;
              const xT = this.mirror.YH(NT),
                YT = this.mirror.YH(yT);
              if (!xT || !YT) return;
              const GT = new Range;
              GT.setStart(xT, dT), GT.setEnd(YT, rT);
              const oT = xT.ownerDocument,
                VT = null == oT ? void 0 : oT.getSelection();
              return VT && wT.add(VT), {
                range: GT,
                selection: VT
              }
            }));
          wT.forEach((TT => TT.removeAllRanges())), NT.forEach((TT => {
            var wT;
            return TT && (null == (wT = TT.selection) ? void 0 : wT.addRange(TT.range))
          }))
        } catch (wT) {}
      }
      applyStyleSheetMutation(TT) {
        var wT;
        let NT = null;
        TT.styleId ? NT = this.styleMirror.getStyle(TT.styleId) : TT.id && (NT = (null == (wT = this.mirror.YH(TT.id)) ? void 0 : wT.sheet) || null), NT && (TT.source === Ex.StyleSheetRule ? this.applyStyleSheetRule(TT, NT) : TT.source === Ex.StyleDeclaration && this.applyStyleDeclaration(TT, NT))
      }
      applyStyleSheetRule(TT, wT) {
        var NT, dT, yT, rT;
        if (null == (NT = TT.adds) || NT.forEach((TT => {
            let {
              rule: NT,
              index: dT
            } = TT;
            try {
              if (Array.isArray(dT)) {
                const {
                  positions: TT,
                  index: yT
                } = kx(dT), rT = fx(wT.cssRules, TT);
                null == rT || rT.insertRule(NT, yT)
              } else {
                const TT = void 0 === dT ? void 0 : Math.min(dT, wT.cssRules.length);
                null == wT || wT.insertRule(NT, TT)
              }
            } catch (yT) {}
          })), null == (dT = TT.removes) || dT.forEach((TT => {
            let {
              index: NT
            } = TT;
            try {
              if (Array.isArray(NT)) {
                const {
                  positions: TT,
                  index: dT
                } = kx(NT), yT = fx(wT.cssRules, TT);
                null == yT || yT.deleteRule(dT || 0)
              } else null == wT || wT.deleteRule(NT)
            } catch (dT) {}
          })), "string" === typeof TT.replace) try {
          null == (yT = wT.replace) || yT.call(wT, TT.replace)
        } catch (xT) {}
        if ("string" === typeof TT.replaceSync) try {
          null == (rT = wT.replaceSync) || rT.call(wT, TT.replaceSync)
        } catch (xT) {}
      }
      applyStyleDeclaration(TT, wT) {
        if (TT.set) {
          const NT = fx(wT.rules, TT.index);
          (null == NT ? void 0 : NT.style) && NT.style.setProperty(TT.set.property, TT.set.value, TT.set.priority)
        }
        if (TT.remove) {
          const NT = fx(wT.rules, TT.index);
          (null == NT ? void 0 : NT.style) && NT.style.removeProperty(TT.remove.property)
        }
      }
      applyAdoptedStyleSheet(TT) {
        var wT;
        const NT = this.mirror.YH(TT.id);
        if (!NT) return;
        null == (wT = TT.styles) || wT.forEach((TT => {
          var wT;
          let dT = null,
            yT = null;
          if (ux(NT) ? yT = (null == (wT = NT.ownerDocument) ? void 0 : wT.defaultView) || null : "#document" === NT.nodeName && (yT = NT.defaultView), yT) try {
            dT = new yT.CSSStyleSheet, this.styleMirror.add(dT, TT.styleId), this.applyStyleSheetRule({
              source: Ex.StyleSheetRule,
              adds: TT.rules
            }, dT)
          } catch (rT) {}
        }));
        let dT = 0;
        const yT = (TT, wT) => {
          const NT = wT.map((TT => this.styleMirror.getStyle(TT))).filter((TT => null !== TT));
          ux(TT) ? TT.shadowRoot.adoptedStyleSheets = NT : "#document" === TT.nodeName && (TT.adoptedStyleSheets = NT), NT.length !== wT.length && dT < 10 && (setTimeout((() => yT(TT, wT)), 0 + 100 * dT), dT++)
        };
        yT(NT, TT.styleIds)
      }
      legacy_resolveMissingNode(TT, wT, NT, dT) {
        const {
          previousId: yT,
          nextId: rT
        } = dT, xT = yT && TT[yT], YT = rT && TT[rT];
        if (xT) {
          const {
            node: dT,
            mutation: yT
          } = xT;
          wT.insertBefore(dT, NT), delete TT[yT.node.id], delete this.legacy_missingNodeRetryMap[yT.node.id], (yT.previousId || yT.nextId) && this.legacy_resolveMissingNode(TT, wT, dT, yT)
        }
        if (YT) {
          const {
            node: dT,
            mutation: yT
          } = YT;
          wT.insertBefore(dT, NT.nextSibling), delete TT[yT.node.id], delete this.legacy_missingNodeRetryMap[yT.node.id], (yT.previousId || yT.nextId) && this.legacy_resolveMissingNode(TT, wT, dT, yT)
        }
      }
      moveAndHover(TT, wT, NT, dT, yT) {
        const rT = this.mirror.YH(NT);
        if (!rT) return this.debugNodeNotFound(yT, NT);
        const xT = Mx(rT, this.iframe),
          YT = TT * xT.absoluteScale + xT.x,
          GT = wT * xT.absoluteScale + xT.y;
        this.mouse.style.left = `${YT}px`, this.mouse.style.top = `${GT}px`, dT || this.drawMouseTail({
          x: YT,
          y: GT
        }), this.hoverElements(rT)
      }
      drawMouseTail(TT) {
        if (!this.mouseTail) return;
        const {
          lineCap: wT,
          lineWidth: NT,
          strokeStyle: dT,
          duration: yT
        } = !0 === this.config.mouseTail ? GG : Object.assign({}, GG, this.config.mouseTail), rT = () => {
          if (!this.mouseTail) return;
          const TT = this.mouseTail.getContext("2d");
          TT && this.tailPositions.length && (TT.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), TT.beginPath(), TT.lineWidth = NT, TT.lineCap = wT, TT.strokeStyle = dT, TT.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((wT => TT.lineTo(wT.x, wT.y))), TT.stroke())
        };
        this.tailPositions.push(TT), rT(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((wT => wT !== TT)), rT()
        }), yT / this.speedService.state.context.timer.speed)
      }
      hoverElements(TT) {
        var wT;
        null == (wT = this.lastHoveredRootNode || this.iframe.contentDocument) || wT.querySelectorAll(".\\:hover").forEach((TT => {
          TT.classList.remove(":hover")
        })), this.lastHoveredRootNode = TT.getRootNode();
        let NT = TT;
        for (; NT;) NT.classList && NT.classList.add(":hover"), NT = NT.parentElement
      }
      isUserInteraction(TT) {
        return TT.type === Lx.IncrementalSnapshot && (TT.data.source > Ex.Mutation && TT.data.source <= Ex.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Px.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(TT, wT) {
        this.warn(`Node with id '${wT}' not found. `, TT)
      }
      warnCanvasMutationFailed(TT, wT) {
        this.warn("Has error on canvas update", wT, "canvas mutation:", TT)
      }
      debugNodeNotFound(TT, wT) {
        this.debug(`Node with id '${wT}' not found. `, TT)
      }
      warn() {
        if (this.config.showWarning) {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.config.logger.warn(YG, ...wT)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
          this.config.logger.log(YG, ...wT)
        }
      }
    }
    const {
      addCustomEvent: hG
    } = LY, {
      freezePage: mG
    } = LY, {
      takeFullSnapshot: WG
    } = LY
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);