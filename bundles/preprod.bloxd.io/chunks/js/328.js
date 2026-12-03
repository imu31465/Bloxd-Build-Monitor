/*! For license information please see 0vgmun.328.259ccbbe.chunk.js.LICENSE.txt */
export const id = 328;
export const ids = [328];
export const modules = {
  44137: (II, RI, sI) => {
    sI.d(RI, {
      e: () => je,
      h: () => ne,
      l: () => OM
    });
    var WI, QI = Object.defineProperty,
      TI = (II, RI, sI) => ((II, RI, sI) => RI in II ? QI(II, RI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: sI
      }) : II[RI] = sI)(II, "symbol" !== typeof RI ? RI + "" : RI, sI),
      eI = Object.defineProperty,
      gI = (II, RI, sI) => ((II, RI, sI) => RI in II ? eI(II, RI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: sI
      }) : II[RI] = sI)(II, "symbol" !== typeof RI ? RI + "" : RI, sI),
      MI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(MI || {});
    const OI = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      lI = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      AI = {},
      cI = {};

    function zI(II) {
      if (AI[II]) return AI[II];
      const RI = globalThis[II],
        sI = RI.prototype,
        WI = II in OI ? OI[II] : void 0,
        QI = Boolean(WI && WI.every((II => {
          var RI, WI;
          return Boolean(null == (WI = null == (RI = Object.getOwnPropertyDescriptor(sI, II)) ? void 0 : RI.get) ? void 0 : WI.toString().includes("[native code]"))
        }))),
        TI = II in lI ? lI[II] : void 0,
        eI = Boolean(TI && TI.every((II => {
          var RI;
          return "function" === typeof sI[II] && (null == (RI = sI[II]) ? void 0 : RI.toString().includes("[native code]"))
        })));
      if (QI && eI && !globalThis.Zone) return AI[II] = RI.prototype, RI.prototype;
      try {
        const WI = document.createElement("iframe");
        WI.style.display = "none", document.body.appendChild(WI);
        const QI = WI.contentWindow;
        if (!QI) return RI.prototype;
        const TI = QI[II].prototype;
        if (!TI) return WI.remove(), sI;
        const eI = navigator.userAgent;
        return eI.includes("Safari") && !eI.includes("Chrome") ? (WI.classList.add("rr-block"), WI.setAttribute("__rrwebUntaintedMutationObserver", ""), cI[II] = () => WI.remove()) : WI.remove(), AI[II] = TI
      } catch {
        return sI
      }
    }
    const JI = {};

    function qI(II, RI, sI) {
      var WI, QI;
      const TI = null == (WI = JI[II]) ? void 0 : WI[sI];
      if (TI) return TI.call(RI);
      const eI = zI(II),
        gI = null == (QI = Object.getOwnPropertyDescriptor(eI, sI)) ? void 0 : QI.get;
      return gI ? ((JI[II] || (JI[II] = {}))[sI] = gI, gI.call(RI)) : RI[sI]
    }
    const XI = {};

    function wI(II, RI, sI) {
      const WI = `${II}.${String(sI)}`;
      if (XI[WI]) return XI[WI].bind(RI);
      const QI = zI(II)[sI];
      return "function" !== typeof QI ? RI[sI] : (XI[WI] = QI, QI.bind(RI))
    }
    let EI = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (EI = () => (new Date).getTime());
    const kI = {
      ownerDocument: function(II) {
        return qI("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return qI("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return qI("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return qI("Node", II, "parentElement")
      },
      textContent: function(II) {
        return qI("Node", II, "textContent")
      },
      firstChild: function(II) {
        return qI("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return qI("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return qI("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return qI("Node", II, "previousSibling")
      },
      contains: function(II, RI) {
        return wI("Node", II, "contains")(RI)
      },
      getRootNode: function(II) {
        return wI("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? qI("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? qI("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, RI) {
        return qI("Element", II, "querySelector")(RI)
      },
      querySelectorAll: function(II, RI) {
        return qI("Element", II, "querySelectorAll")(RI)
      },
      nowTimestamp: EI,
      mutationObserverCtor: function() {
        return [zI("MutationObserver").constructor, cI.MutationObserver ?? (() => {})]
      },
      patch: function(II, RI, sI) {
        try {
          if (!(RI in II)) return () => {};
          const WI = II[RI],
            QI = sI(WI);
          return "function" === typeof QI && (QI.prototype = QI.prototype || {}, Object.defineProperties(QI, {
            __rrweb_original__: {
              enumerable: !1,
              value: WI
            }
          })), II[RI] = QI, () => {
            II[RI] = WI
          }
        } catch {
          return () => {}
        }
      }
    };

    function bI(II) {
      return II.nodeType === II.ELEMENT_NODE
    }

    function xI(II) {
      const RI = II && "host" in II && "mode" in II && kI.host(II) || null;
      return Boolean(RI && "shadowRoot" in RI && kI.shadowRoot(RI) === II)
    }

    function SI(II) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(II)
    }

    function HI(II) {
      try {
        const sI = II.rules || II.cssRules;
        if (!sI) return null;
        let WI = II.href;
        !WI && II.ownerNode && (WI = II.ownerNode.baseURI);
        const QI = Array.from(sI, (II => pI(II, WI))).join("");
        return (RI = QI).includes(" background-clip: text;") && !RI.includes(" -webkit-background-clip: text;") && (RI = RI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), RI
      } catch (sI) {
        return null
      }
      var RI
    }

    function pI(II, RI) {
      if (function(II) {
          return "styleSheet" in II
        }(II)) {
        let RI;
        try {
          RI = HI(II.styleSheet) || function(II) {
            const {
              cssText: RI
            } = II;
            if (RI.split('"').length < 3) return RI;
            const sI = ["@import", `url(${JSON.stringify(II.href)})`];
            return "" === II.layerName ? sI.push("layer") : II.layerName && sI.push(`layer(${II.layerName})`), II.supportsText && sI.push(`supports(${II.supportsText})`), II.media.length && sI.push(II.media.mediaText), sI.join(" ") + ";"
          }(II)
        } catch (sI) {
          RI = II.cssText
        }
        return II.styleSheet.href ? mI(RI, II.styleSheet.href) : RI
      } {
        let sI = II.cssText;
        return function(II) {
          return "selectorText" in II
        }(II) && II.selectorText.includes(":") && (sI = function(II) {
          const RI = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return II.replace(RI, "$1\\$2")
        }(sI)), RI ? mI(sI, RI) : sI
      }
    }
    class vI {
      constructor() {
        gI(this, "idNodeMap", new Map), gI(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var RI;
        if (!II) return -1;
        return (null == (RI = this.getMeta(II)) ? void 0 : RI.id) ?? -1
      }
      mTI(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const RI = this.getId(II);
        this.idNodeMap.delete(RI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, RI) {
        const sI = RI.id;
        this.idNodeMap.set(sI, II), this.nodeMetaMap.set(II, RI)
      }
      replace(II, RI) {
        const sI = this.mTI(II);
        if (sI) {
          const II = this.nodeMetaMap.get(sI);
          II && this.nodeMetaMap.set(RI, II)
        }
        this.idNodeMap.set(II, RI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function KI() {
      return new vI
    }

    function rI(II) {
      let {
        element: RI,
        maskInputOptions: sI,
        tagName: WI,
        type: QI,
        value: TI,
        maskInputFn: eI
      } = II, gI = TI || "";
      const MI = QI && dI(QI);
      return (sI[WI.toLowerCase()] || MI && sI[MI]) && (gI = eI ? eI(gI, RI) : "*".repeat(gI.length)), gI
    }

    function dI(II) {
      return II.toLowerCase()
    }
    const jI = "__rrweb_original__";

    function nI(II) {
      const RI = II.type;
      return II.hasAttribute("data-rr-is-password") ? "password" : RI ? dI(RI) : null
    }

    function ZI(II, RI) {
      let sI;
      try {
        sI = new URL(II, RI ?? window.location.href)
      } catch (QI) {
        return null
      }
      const WI = sI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == WI ? void 0 : WI[1]) ?? null
    }
    const LI = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      CI = /^(?:[a-z+]+:)?\/\//i,
      FI = /^www\..*/i,
      iI = /^(data:)([^,]*),(.*)/i;

    function mI(II, RI) {
      return (II || "").replace(LI, ((II, sI, WI, QI, TI, eI) => {
        const gI = WI || TI || eI,
          MI = sI || QI || "";
        if (!gI) return II;
        if (CI.test(gI) || FI.test(gI)) return `url(${MI}${gI}${MI})`;
        if (iI.test(gI)) return `url(${MI}${gI}${MI})`;
        if ("/" === gI[0]) return `url(${MI}${function(II){let RI="";return RI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],RI=RI.split("?")[0],RI}(RI)+gI}${MI})`;
        const OI = gI.split("#")[0],
          lI = gI.substring(OI.length),
          AI = RI.split("#")[0].split("/"),
          cI = OI.split("/");
        AI.pop();
        for (const RI of cI) "." !== RI && (".." === RI ? AI.pop() : AI.push(RI));
        return `url(${MI}${AI.join("/")}${lI}${MI})`
      }))
    }
    const VI = "(?:/\\*[^*]*\\*/)|[\\s;]",
      DI = new RegExp(`${VI}|\\b(0)px?`, "g"),
      BI = new RegExp(VI, "g");

    function tI(II) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(BI, "") : II.replace(DI, "$1")
    }

    function fI(II, RI) {
      return function(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const WI = Array.from(RI.childNodes),
          QI = [];
        let TI = 0;
        if (WI.length > 1 && II && "string" === typeof II) {
          let RI = tI(II, sI);
          const eI = RI.length / II.length;
          for (let gI = 1; gI < WI.length; gI++)
            if (WI[gI].textContent && "string" === typeof WI[gI].textContent) {
              const MI = tI(WI[gI].textContent, sI),
                OI = 100;
              let lI = 3;
              for (; lI < MI.length && (MI[lI].match(/[a-zA-Z0-9]/) || -1 !== MI.indexOf(MI.substring(0, lI), 1)); lI++);
              for (; lI < MI.length; lI++) {
                let AI = MI.substring(0, lI),
                  cI = RI.split(AI),
                  zI = -1;
                if (2 === cI.length) zI = cI[0].length;
                else if (cI.length > 2 && "" === cI[0] && "" !== WI[gI - 1].textContent) zI = RI.indexOf(AI, 1);
                else if (1 === cI.length) {
                  if (AI = AI.substring(0, AI.length - 1), cI = RI.split(AI), cI.length <= 1) return QI.push(II), QI;
                  lI = OI + 1
                } else lI === MI.length - 1 && (zI = RI.indexOf(AI));
                if (cI.length >= 2 && lI > OI) {
                  const II = WI[gI - 1].textContent;
                  if (II && "string" === typeof II) {
                    const sI = tI(II).length;
                    zI = RI.indexOf(AI, sI)
                  } - 1 === zI && (zI = cI[0].length)
                }
                if (-1 !== zI) {
                  let gI = Math.floor(zI / eI);
                  for (; gI > 0 && gI < II.length;) {
                    if (TI += 1, TI > 50 * WI.length) return QI.push(II), QI;
                    const MI = tI(II.substring(0, gI), sI);
                    if (MI.length === zI) {
                      QI.push(II.substring(0, gI)), II = II.substring(gI), RI = RI.substring(zI);
                      break
                    }
                    MI.length < zI ? gI += Math.max(1, Math.floor((zI - MI.length) / eI)) : gI -= Math.max(1, Math.floor((MI.length - zI) * eI))
                  }
                  break
                }
              }
            }
        }
        return QI.push(II), QI
      }(II, RI).join("/* rr_split */")
    }
    let YI = 1;
    const UI = new RegExp("[^a-z0-9-_:]");

    function GI() {
      return YI++
    }
    let uI, NI;
    const aI = /^[^ \t\n\r\u000c]+/,
      oI = /^[, \t\n\r\u000c]+/;
    const PI = new WeakMap;

    function yI(II, RI) {
      return RI && "" !== RI.trim() ? IR(II, RI) : RI
    }

    function hI(II) {
      return Boolean("svg" === II.tagName || II.ownerSVGElement)
    }

    function IR(II, RI) {
      let sI = PI.get(II);
      if (sI || (sI = II.createElement("a"), PI.set(II, sI)), RI) {
        if (RI.startsWith("blob:") || RI.startsWith("data:")) return RI
      } else RI = "";
      return sI.setAttribute("href", RI), sI.href
    }

    function RR(II, RI, sI, WI) {
      return WI ? "src" === sI || "href" === sI && ("use" !== RI || "#" !== WI[0]) || "xlink:href" === sI && "#" !== WI[0] || "background" === sI && ["table", "td", "th"].includes(RI) ? yI(II, WI) : "srcset" === sI ? function(II, RI) {
        if ("" === RI.trim()) return RI;
        let sI = 0;

        function WI(II) {
          let WI;
          const QI = II.exec(RI.substring(sI));
          return QI ? (WI = QI[0], sI += WI.length, WI) : ""
        }
        const QI = [];
        for (; WI(oI), !(sI >= RI.length);) {
          let TI = WI(aI);
          if ("," === TI.slice(-1)) TI = yI(II, TI.substring(0, TI.length - 1)), QI.push(TI);
          else {
            let WI = "";
            TI = yI(II, TI);
            let eI = !1;
            for (;;) {
              const II = RI.charAt(sI);
              if ("" === II) {
                QI.push((TI + WI).trim());
                break
              }
              if (eI) ")" === II && (eI = !1);
              else {
                if ("," === II) {
                  sI += 1, QI.push((TI + WI).trim());
                  break
                }
                "(" === II && (eI = !0)
              }
              WI += II, sI += 1
            }
          }
        }
        return QI.join(", ")
      }(II, WI) : "style" === sI ? mI(WI, IR(II)) : "object" === RI && "data" === sI ? yI(II, WI) : WI : WI
    }

    function sR(II, RI, sI) {
      return ["video", "audio"].includes(II) && "autoplay" === dI(RI)
    }

    function WR(II, RI, sI) {
      if (!II) return !1;
      if (II.nodeType !== II.ELEMENT_NODE) return !!sI && WR(kI.parentNode(II), RI, sI);
      for (let WI = II.classList.length; WI--;) {
        const sI = II.classList[WI];
        if (RI.test(sI)) return !0
      }
      return !!sI && WR(kI.parentNode(II), RI, sI)
    }

    function QR(II, RI, sI, WI) {
      let QI;
      if (bI(II)) {
        if (QI = II, !kI.childNodes(QI).length) return !1
      } else {
        if (null === kI.parentElement(II)) return !1;
        QI = kI.parentElement(II)
      }
      try {
        if ("string" === typeof RI) {
          if (WI) {
            if (QI.closest(`.${RI}`)) return !0
          } else if (QI.classList.contains(RI)) return !0
        } else if (WR(QI, RI, WI)) return !0;
        if (sI)
          if (WI) {
            if (QI.closest(sI)) return !0
          } else if (QI.matches(sI)) return !0
      } catch (TI) {}
      return !1
    }

    function TR(II, RI) {
      const {
        doc: sI,
        mirror: WI,
        blockClass: QI,
        blockSelector: TI,
        needsMask: eI,
        inlineStylesheet: gI,
        maskInputOptions: OI = {},
        maskTextFn: lI,
        maskInputFn: AI,
        dataURLOptions: cI = {},
        inlineImages: zI,
        recordCanvas: JI,
        keepIframeSrcFn: qI,
        newlyAddedElement: XI = !1,
        cssCaptured: wI = !1
      } = RI, EI = function(II, RI) {
        if (!RI.hasNode(II)) return;
        const sI = RI.getId(II);
        return 1 === sI ? void 0 : sI
      }(sI, WI);
      switch (II.nodeType) {
        case II.DOCUMENT_NODE:
          return "CSS1Compat" !== II.compatMode ? {
            type: MI.Document,
            childNodes: [],
            compatMode: II.compatMode
          } : {
            type: MI.Document,
            childNodes: []
          };
        case II.DOCUMENT_TYPE_NODE:
          return {
            type: MI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: EI
          };
        case II.ELEMENT_NODE:
          return function(II, RI) {
            const {
              doc: sI,
              blockClass: WI,
              blockSelector: QI,
              inlineStylesheet: TI,
              maskInputOptions: eI = {},
              maskInputFn: gI,
              dataURLOptions: OI = {},
              inlineImages: lI,
              recordCanvas: AI,
              keepIframeSrcFn: cI,
              newlyAddedElement: zI = !1,
              rootId: JI
            } = RI, qI = function(II, RI, sI) {
              try {
                if ("string" === typeof RI) {
                  if (II.classList.contains(RI)) return !0
                } else
                  for (let sI = II.classList.length; sI--;) {
                    const WI = II.classList[sI];
                    if (RI.test(WI)) return !0
                  }
                if (sI) return II.matches(sI)
              } catch (WI) {}
              return !1
            }(II, WI, QI), XI = function(II) {
              if (II instanceof HTMLFormElement) return "form";
              const RI = dI(II.tagName);
              return UI.test(RI) ? "div" : RI
            }(II);
            let wI = {};
            const EI = II.attributes.length;
            for (let MI = 0; MI < EI; MI++) {
              const RI = II.attributes[MI];
              sR(XI, RI.name, RI.value) || (wI[RI.name] = RR(sI, XI, dI(RI.name), RI.value))
            }
            if ("link" === XI && TI) {
              const RI = Array.from(sI.styleSheets).find((RI => RI.href === II.href));
              let WI = null;
              RI && (WI = HI(RI)), WI && (delete wI.rel, delete wI.href, wI._cssText = WI)
            }
            if ("style" === XI && II.sheet) {
              let RI = HI(II.sheet);
              RI && (II.childNodes.length > 1 && (RI = fI(RI, II)), wI._cssText = RI)
            }
            if (["input", "textarea", "select"].includes(XI)) {
              const RI = II.value,
                sI = II.checked;
              "radio" !== wI.type && "checkbox" !== wI.type && "submit" !== wI.type && "button" !== wI.type && RI ? wI.value = rI({
                element: II,
                type: nI(II),
                tagName: XI,
                value: RI,
                maskInputOptions: eI,
                maskInputFn: gI
              }) : sI && (wI.checked = sI)
            }
            "option" === XI && (II.selected && !eI.select ? wI.selected = !0 : delete wI.selected);
            "dialog" === XI && II.open && (wI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === XI && AI)
              if ("2d" === II.__context)(function(II) {
                const RI = II.getContext("2d");
                if (!RI) return !0;
                for (let sI = 0; sI < II.width; sI += 50)
                  for (let WI = 0; WI < II.height; WI += 50) {
                    const QI = RI.getImageData,
                      TI = jI in QI ? QI[jI] : QI;
                    if (new Uint32Array(TI.call(RI, sI, WI, Math.min(50, II.width - sI), Math.min(50, II.height - WI)).data.buffer).some((II => 0 !== II))) return !1
                  }
                return !0
              })(II) || (wI.rr_dataURL = II.toDataURL(OI.type, OI.quality));
              else if (!("__context" in II)) {
              const RI = II.toDataURL(OI.type, OI.quality),
                WI = sI.createElement("canvas");
              WI.width = II.width, WI.height = II.height;
              RI !== WI.toDataURL(OI.type, OI.quality) && (wI.rr_dataURL = RI)
            }
            if ("img" === XI && lI) {
              uI || (uI = sI.createElement("canvas"), NI = uI.getContext("2d"));
              const RI = II,
                WI = RI.currentSrc || RI.getAttribute("src") || "<unknown-src>",
                QI = RI.crossOrigin,
                TI = () => {
                  RI.removeEventListener("load", TI);
                  try {
                    uI.width = RI.naturalWidth, uI.height = RI.naturalHeight, NI.drawImage(RI, 0, 0), wI.rr_dataURL = uI.toDataURL(OI.type, OI.quality)
                  } catch (II) {
                    if ("anonymous" !== RI.crossOrigin) return RI.crossOrigin = "anonymous", void(RI.complete && 0 !== RI.naturalWidth ? TI() : RI.addEventListener("load", TI));
                    console.warn(`Cannot inline img src=${WI}! Error: ${II}`)
                  }
                  "anonymous" === RI.crossOrigin && (QI ? wI.crossOrigin = QI : RI.removeAttribute("crossorigin"))
                };
              RI.complete && 0 !== RI.naturalWidth ? TI() : RI.addEventListener("load", TI)
            }
            if (["audio", "video"].includes(XI)) {
              const RI = wI;
              RI.rr_mediaState = II.paused ? "paused" : "played", RI.rr_mediaCurrentTime = II.currentTime, RI.rr_mediaPlaybackRate = II.playbackRate, RI.rr_mediaMuted = II.muted, RI.rr_mediaLoop = II.loop, RI.rr_mediaVolume = II.volume
            }
            zI || (II.scrollLeft && (wI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (wI.rr_scrollTop = II.scrollTop));
            if (qI) {
              const {
                width: RI,
                height: sI
              } = II.getBoundingClientRect();
              wI = {
                class: wI.class,
                rr_width: `${RI}px`,
                rr_height: `${sI}px`
              }
            }
            "iframe" !== XI || cI(wI.src) || (II.contentDocument || (wI.rr_src = wI.src), delete wI.src);
            let kI;
            try {
              customElements.get(XI) && (kI = !0)
            } catch (bI) {}
            return {
              type: MI.Element,
              tagName: XI,
              attributes: wI,
              childNodes: [],
              isSVG: hI(II) || void 0,
              needBlock: qI,
              rootId: JI,
              isCustom: kI
            }
          }(II, {
            doc: sI,
            blockClass: QI,
            blockSelector: TI,
            inlineStylesheet: gI,
            maskInputOptions: OI,
            maskInputFn: AI,
            dataURLOptions: cI,
            inlineImages: zI,
            recordCanvas: JI,
            keepIframeSrcFn: qI,
            newlyAddedElement: XI,
            rootId: EI
          });
        case II.TEXT_NODE:
          return function(II, RI) {
            const {
              needsMask: sI,
              maskTextFn: WI,
              rootId: QI,
              cssCaptured: TI
            } = RI, eI = kI.parentNode(II), gI = eI && eI.tagName;
            let OI = "";
            const lI = "STYLE" === gI || void 0,
              AI = "SCRIPT" === gI || void 0;
            AI ? OI = "SCRIPT_PLACEHOLDER" : TI || (OI = kI.textContent(II), lI && OI && (OI = mI(OI, IR(RI.doc))));
            !lI && !AI && OI && sI && (OI = WI ? WI(OI, kI.parentElement(II)) : OI.replace(/[\S]/g, "*"));
            return {
              type: MI.Text,
              textContent: OI || "",
              rootId: QI
            }
          }(II, {
            doc: sI,
            needsMask: eI,
            maskTextFn: lI,
            rootId: EI,
            cssCaptured: wI
          });
        case II.CDATA_SECTION_NODE:
          return {
            type: MI.CDATA, textContent: "", rootId: EI
          };
        case II.COMMENT_NODE:
          return {
            type: MI.Comment, textContent: kI.textContent(II) || "", rootId: EI
          };
        default:
          return !1
      }
    }

    function eR(II) {
      return void 0 === II || null === II ? "" : II.toLowerCase()
    }

    function gR(II) {
      return !0 === II || "all" === II ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === II,
        headMetaDescKeywords: "all" === II,
        headTitleMutations: "all" === II
      } : II || {}
    }

    function MR(II, RI) {
      const {
        doc: sI,
        mirror: WI,
        blockClass: QI,
        blockSelector: TI,
        maskTextClass: eI,
        maskTextSelector: gI,
        skipChild: OI = !1,
        inlineStylesheet: lI = !0,
        maskInputOptions: AI = {},
        maskTextFn: cI,
        maskInputFn: zI,
        slimDOMOptions: JI,
        dataURLOptions: qI = {},
        inlineImages: XI = !1,
        recordCanvas: wI = !1,
        onSerialize: EI,
        onIframeLoad: HI,
        iframeLoadTimeout: pI = 5e3,
        onStylesheetLoad: vI,
        stylesheetLoadTimeout: KI = 5e3,
        keepIframeSrcFn: rI = () => !1,
        newlyAddedElement: dI = !1,
        cssCaptured: jI = !1
      } = RI;
      let {
        needsMask: nI
      } = RI, {
        preserveWhiteSpace: LI = !0
      } = RI;
      if (!nI) {
        nI = QR(II, eI, gI, void 0 === nI)
      }
      const CI = TR(II, {
        doc: sI,
        mirror: WI,
        blockClass: QI,
        blockSelector: TI,
        needsMask: nI,
        inlineStylesheet: lI,
        maskInputOptions: AI,
        maskTextFn: cI,
        maskInputFn: zI,
        dataURLOptions: qI,
        inlineImages: XI,
        recordCanvas: wI,
        keepIframeSrcFn: rI,
        newlyAddedElement: dI,
        cssCaptured: jI
      });
      if (!CI) return console.warn(II, "not serialized"), null;
      let FI;
      FI = WI.hasNode(II) ? WI.getId(II) : function(II, RI) {
        if (RI.comment && II.type === MI.Comment) return !0;
        if (II.type === MI.Element) {
          if (RI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === ZI(II.attributes.href))) return !0;
          if (RI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (eR(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === eR(II.attributes.name) || "icon" === eR(II.attributes.rel) || "apple-touch-icon" === eR(II.attributes.rel) || "shortcut icon" === eR(II.attributes.rel)))) return !0;
          if ("meta" === II.tagName) {
            if (RI.headMetaDescKeywords && eR(II.attributes.name).match(/^description|keywords$/)) return !0;
            if (RI.headMetaSocial && (eR(II.attributes.property).match(/^(og|twitter|fb):/) || eR(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === eR(II.attributes.name))) return !0;
            if (RI.headMetaRobots && ("robots" === eR(II.attributes.name) || "googlebot" === eR(II.attributes.name) || "bingbot" === eR(II.attributes.name))) return !0;
            if (RI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
            if (RI.headMetaAuthorship && ("author" === eR(II.attributes.name) || "generator" === eR(II.attributes.name) || "framework" === eR(II.attributes.name) || "publisher" === eR(II.attributes.name) || "progid" === eR(II.attributes.name) || eR(II.attributes.property).match(/^article:/) || eR(II.attributes.property).match(/^product:/))) return !0;
            if (RI.headMetaVerification && ("google-site-verification" === eR(II.attributes.name) || "yandex-verification" === eR(II.attributes.name) || "csrf-token" === eR(II.attributes.name) || "p:domain_verify" === eR(II.attributes.name) || "verify-v1" === eR(II.attributes.name) || "verification" === eR(II.attributes.name) || "shopify-checkout-api-token" === eR(II.attributes.name))) return !0
          }
        }
        return !1
      }(CI, JI) || !LI && CI.type === MI.Text && !CI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : GI();
      const iI = Object.assign(CI, {
        id: FI
      });
      if (WI.add(II, iI), -2 === FI) return null;
      EI && EI(II);
      let mI = !OI;
      if (iI.type === MI.Element) {
        mI = mI && !iI.needBlock, delete iI.needBlock;
        const RI = kI.shadowRoot(II);
        RI && SI(RI) && (iI.isShadowHost = !0)
      }
      if ((iI.type === MI.Document || iI.type === MI.Element) && mI) {
        JI.headWhitespace && iI.type === MI.Element && "head" === iI.tagName && (LI = !1);
        const RI = {
          doc: sI,
          mirror: WI,
          blockClass: QI,
          blockSelector: TI,
          needsMask: nI,
          maskTextClass: eI,
          maskTextSelector: gI,
          skipChild: OI,
          inlineStylesheet: lI,
          maskInputOptions: AI,
          maskTextFn: cI,
          maskInputFn: zI,
          slimDOMOptions: JI,
          dataURLOptions: qI,
          inlineImages: XI,
          recordCanvas: wI,
          preserveWhiteSpace: LI,
          onSerialize: EI,
          onIframeLoad: HI,
          iframeLoadTimeout: pI,
          onStylesheetLoad: vI,
          stylesheetLoadTimeout: KI,
          keepIframeSrcFn: rI,
          cssCaptured: !1
        };
        if (iI.type === MI.Element && "textarea" === iI.tagName && void 0 !== iI.attributes.value);
        else {
          iI.type === MI.Element && void 0 !== iI.attributes._cssText && "string" === typeof iI.attributes._cssText && (RI.cssCaptured = !0);
          for (const sI of Array.from(kI.childNodes(II))) {
            const II = MR(sI, RI);
            II && iI.childNodes.push(II)
          }
        }
        let xI = null;
        if (bI(II) && (xI = kI.shadowRoot(II)))
          for (const II of Array.from(kI.childNodes(xI))) {
            const sI = MR(II, RI);
            sI && (SI(xI) && (sI.isShadow = !0), iI.childNodes.push(sI))
          }
      }
      const VI = kI.parentNode(II);
      return VI && xI(VI) && SI(VI) && (iI.isShadow = !0), iI.type === MI.Element && "iframe" === iI.tagName && function(II, RI, sI) {
        const WI = II.contentWindow;
        if (!WI) return;
        let QI, TI = !1;
        try {
          QI = WI.document.readyState
        } catch (gI) {
          return
        }
        if ("complete" !== QI) {
          const WI = setTimeout((() => {
            TI || (RI(), TI = !0)
          }), sI);
          return void II.addEventListener("load", (() => {
            clearTimeout(WI), TI = !0, RI()
          }))
        }
        const eI = "about:blank";
        if (WI.location.href !== eI || II.src === eI || "" === II.src) return setTimeout(RI, 0), II.addEventListener("load", RI);
        II.addEventListener("load", RI)
      }(II, (() => {
        const RI = II.contentDocument;
        if (RI && HI) {
          const sI = MR(RI, {
            doc: RI,
            mirror: WI,
            blockClass: QI,
            blockSelector: TI,
            needsMask: nI,
            maskTextClass: eI,
            maskTextSelector: gI,
            skipChild: !1,
            inlineStylesheet: lI,
            maskInputOptions: AI,
            maskTextFn: cI,
            maskInputFn: zI,
            slimDOMOptions: JI,
            dataURLOptions: qI,
            inlineImages: XI,
            recordCanvas: wI,
            preserveWhiteSpace: LI,
            onSerialize: EI,
            onIframeLoad: HI,
            iframeLoadTimeout: pI,
            onStylesheetLoad: vI,
            stylesheetLoadTimeout: KI,
            keepIframeSrcFn: rI
          });
          sI && HI(II, sI)
        }
      }), pI), iI.type === MI.Element && "link" === iI.tagName && "string" === typeof iI.attributes.rel && ("stylesheet" === iI.attributes.rel || "preload" === iI.attributes.rel && "string" === typeof iI.attributes.href && "css" === ZI(iI.attributes.href)) && function(II, RI, sI) {
        let WI, QI = !1;
        try {
          WI = II.sheet
        } catch (eI) {
          return
        }
        if (WI) return;
        const TI = setTimeout((() => {
          QI || (RI(), QI = !0)
        }), sI);
        II.addEventListener("load", (() => {
          clearTimeout(TI), QI = !0, RI()
        }))
      }(II, (() => {
        if (vI) {
          const RI = MR(II, {
            doc: sI,
            mirror: WI,
            blockClass: QI,
            blockSelector: TI,
            needsMask: nI,
            maskTextClass: eI,
            maskTextSelector: gI,
            skipChild: !1,
            inlineStylesheet: lI,
            maskInputOptions: AI,
            maskTextFn: cI,
            maskInputFn: zI,
            slimDOMOptions: JI,
            dataURLOptions: qI,
            inlineImages: XI,
            recordCanvas: wI,
            preserveWhiteSpace: LI,
            onSerialize: EI,
            onIframeLoad: HI,
            iframeLoadTimeout: pI,
            onStylesheetLoad: vI,
            stylesheetLoadTimeout: KI,
            keepIframeSrcFn: rI
          });
          RI && vI(II, RI)
        }
      }), KI), iI
    }
    const OR = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      lR = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(II) {
            II.params.match(OR) && (II.params = II.params.replace(OR, "$1-$2"))
          }
        })
      },
      AR = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const II = [];
          return {
            Rule: function(RI) {
              -1 === II.indexOf(RI) && (II.push(RI), RI.selectors.forEach((function(II) {
                II.includes(":hover") && (RI.selector += ",\n" + II.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function cR(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function zR(II) {
      if (II.__esModule) return II;
      var RI = II.default;
      if ("function" == typeof RI) {
        var sI = function II() {
          return this instanceof II ? Reflect.construct(RI, arguments, this.constructor) : RI.apply(this, arguments)
        };
        sI.prototype = RI.prototype
      } else sI = {};
      return Object.defineProperty(sI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(RI) {
        var WI = Object.getOwnPropertyDescriptor(II, RI);
        Object.defineProperty(sI, RI, WI.get ? WI : {
          enumerable: !0,
          get: function() {
            return II[RI]
          }
        })
      })), sI
    }
    var JR, qR = {
      exports: {}
    };

    function XR() {
      if (JR) return qR.exports;
      JR = 1;
      var II = String,
        RI = function() {
          return {
            isColorSupported: !1,
            reset: II,
            bold: II,
            dim: II,
            italic: II,
            underline: II,
            inverse: II,
            hidden: II,
            strikethrough: II,
            black: II,
            red: II,
            green: II,
            yellow: II,
            blue: II,
            magenta: II,
            cyan: II,
            white: II,
            gray: II,
            bgBlack: II,
            bgRed: II,
            bgGreen: II,
            bgYellow: II,
            bgBlue: II,
            bgMagenta: II,
            bgCyan: II,
            bgWhite: II
          }
        };
      return qR.exports = RI(), qR.exports.createColors = RI, qR.exports
    }
    const wR = zR(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var ER, kR;

    function bR() {
      if (kR) return ER;
      kR = 1;
      let II = XR(),
        RI = wR;
      class sI extends Error {
        constructor(II, RI, WI, QI, TI, eI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, TI && (this.file = TI), QI && (this.source = QI), eI && (this.plugin = eI), "undefined" !== typeof RI && "undefined" !== typeof WI && ("number" === typeof RI ? (this.line = RI, this.column = WI) : (this.line = RI.line, this.column = RI.column, this.endLine = WI.line, this.endColumn = WI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, sI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(sI) {
          if (!this.source) return "";
          let WI = this.source;
          null == sI && (sI = II.isColorSupported), RI && sI && (WI = RI(WI));
          let QI, TI, eI = WI.split(/\r?\n/),
            gI = Math.max(this.line - 3, 0),
            MI = Math.min(this.line + 2, eI.length),
            OI = String(MI).length;
          if (sI) {
            let {
              bold: RI,
              gray: sI,
              red: WI
            } = II.createColors(!0);
            QI = II => RI(WI(II)), TI = II => sI(II)
          } else QI = TI = II => II;
          return eI.slice(gI, MI).map(((II, RI) => {
            let sI = gI + 1 + RI,
              WI = " " + (" " + sI).slice(-OI) + " | ";
            if (sI === this.line) {
              let RI = TI(WI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return QI(">") + TI(WI) + II + "\n " + RI + QI("^")
            }
            return " " + TI(WI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return ER = sI, sI.default = sI, ER
    }
    var xR, SR, HR, pR, vR, KR, rR, dR, jR, nR, ZR, LR, CR, FR, iR, mR, VR, DR, BR, tR, fR, YR, UR, GR, uR, NR, aR, oR, PR, yR, hR, Is, Rs, ss, Ws, Qs, Ts, es, gs, Ms, Os, ls, As, cs, zs, qs, Xs, ws, Es, ks, bs, xs, Ss, Hs = {};

    function ps() {
      return xR || (xR = 1, Hs.isClean = Symbol("isClean"), Hs.my = Symbol("my")), Hs
    }

    function vs() {
      if (HR) return SR;
      HR = 1;
      const II = {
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
      class RI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, RI) {
          let sI = "@" + II.name,
            WI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? sI += II.raws.afterName : WI && (sI += " "), II.nodes) this.block(II, sI + WI);
          else {
            let QI = (II.raws.between || "") + (RI ? ";" : "");
            this.builder(sI + WI + QI, II)
          }
        }
        beforeAfter(II, RI) {
          let sI;
          sI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === RI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let WI = II.parent,
            QI = 0;
          for (; WI && "root" !== WI.type;) QI += 1, WI = WI.parent;
          if (sI.includes("\n")) {
            let RI = this.raw(II, null, "indent");
            if (RI.length)
              for (let II = 0; II < QI; II++) sI += RI
          }
          return sI
        }
        block(II, RI) {
          let sI, WI = this.raw(II, "between", "beforeOpen");
          this.builder(RI + WI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), sI = this.raw(II, "after")) : sI = this.raw(II, "after", "emptyBody"), sI && this.builder(sI), this.builder("}", II, "end")
        }
        body(II) {
          let RI = II.nodes.length - 1;
          for (; RI > 0 && "comment" === II.nodes[RI].type;) RI -= 1;
          let sI = this.raw(II, "semicolon");
          for (let WI = 0; WI < II.nodes.length; WI++) {
            let QI = II.nodes[WI],
              TI = this.raw(QI, "before");
            TI && this.builder(TI), this.stringify(QI, RI !== WI || sI)
          }
        }
        comment(II) {
          let RI = this.raw(II, "left", "commentLeft"),
            sI = this.raw(II, "right", "commentRight");
          this.builder("/*" + RI + II.text + sI + "*/", II)
        }
        decl(II, RI) {
          let sI = this.raw(II, "between", "colon"),
            WI = II.prop + sI + this.rawValue(II, "value");
          II.important && (WI += II.raws.important || " !important"), RI && (WI += ";"), this.builder(WI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(RI, sI, WI) {
          let QI;
          if (WI || (WI = sI), sI && (QI = RI.raws[sI], "undefined" !== typeof QI)) return QI;
          let TI = RI.parent;
          if ("before" === WI) {
            if (!TI || "root" === TI.type && TI.first === RI) return "";
            if (TI && "document" === TI.type) return ""
          }
          if (!TI) return II[WI];
          let eI = RI.root();
          if (eI.rawCache || (eI.rawCache = {}), "undefined" !== typeof eI.rawCache[WI]) return eI.rawCache[WI];
          if ("before" === WI || "after" === WI) return this.beforeAfter(RI, WI);
          {
            let II = "raw" + ((gI = WI)[0].toUpperCase() + gI.slice(1));
            this[II] ? QI = this[II](eI, RI) : eI.walk((II => {
              if (QI = II.raws[sI], "undefined" !== typeof QI) return !1
            }))
          }
          var gI;
          return "undefined" === typeof QI && (QI = II[WI]), eI.rawCache[WI] = QI, QI
        }
        rawBeforeClose(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return RI = II.raws.after, RI.includes("\n") && (RI = RI.replace(/[^\n]+$/, "")), !1
          })), RI && (RI = RI.replace(/\S/g, "")), RI
        }
        rawBeforeComment(II, RI) {
          let sI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return sI = II.raws.before, sI.includes("\n") && (sI = sI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof sI ? sI = this.raw(RI, null, "beforeDecl") : sI && (sI = sI.replace(/\S/g, "")), sI
        }
        rawBeforeDecl(II, RI) {
          let sI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return sI = II.raws.before, sI.includes("\n") && (sI = sI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof sI ? sI = this.raw(RI, null, "beforeRule") : sI && (sI = sI.replace(/\S/g, "")), sI
        }
        rawBeforeOpen(II) {
          let RI;
          return II.walk((II => {
            if ("decl" !== II.type && (RI = II.raws.between, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawBeforeRule(II) {
          let RI;
          return II.walk((sI => {
            if (sI.nodes && (sI.parent !== II || II.first !== sI) && "undefined" !== typeof sI.raws.before) return RI = sI.raws.before, RI.includes("\n") && (RI = RI.replace(/[^\n]+$/, "")), !1
          })), RI && (RI = RI.replace(/\S/g, "")), RI
        }
        rawColon(II) {
          let RI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return RI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), RI
        }
        rawEmptyBody(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (RI = II.raws.after, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let RI;
          return II.walk((sI => {
            let WI = sI.parent;
            if (WI && WI !== II && WI.parent && WI.parent === II && "undefined" !== typeof sI.raws.before) {
              let II = sI.raws.before.split("\n");
              return RI = II[II.length - 1], RI = RI.replace(/\S/g, ""), !1
            }
          })), RI
        }
        rawSemicolon(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (RI = II.raws.semicolon, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawValue(II, RI) {
          let sI = II[RI],
            WI = II.raws[RI];
          return WI && WI.value === sI ? WI.raw : sI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, RI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, RI)
        }
      }
      return SR = RI, RI.default = RI, SR
    }

    function Ks() {
      if (vR) return pR;
      vR = 1;
      let II = vs();

      function RI(RI, sI) {
        new II(sI).stringify(RI)
      }
      return pR = RI, RI.default = RI, pR
    }

    function rs() {
      if (rR) return KR;
      rR = 1;
      let {
        isClean: II,
        my: RI
      } = ps(), sI = bR(), WI = vs(), QI = Ks();

      function TI(II, RI) {
        let sI = new II.constructor;
        for (let WI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, WI)) continue;
          if ("proxyCache" === WI) continue;
          let QI = II[WI],
            eI = typeof QI;
          "parent" === WI && "object" === eI ? RI && (sI[WI] = RI) : "source" === WI ? sI[WI] = QI : Array.isArray(QI) ? sI[WI] = QI.map((II => TI(II, sI))) : ("object" === eI && null !== QI && (QI = TI(QI)), sI[WI] = QI)
        }
        return sI
      }
      class eI {
        constructor() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[RI] = !0;
          for (let II in sI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let RI of sI[II]) "function" === typeof RI.clone ? this.append(RI.clone()) : this.append(RI)
            } else this[II] = sI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let RI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${RI.input.from}:${RI.start.line}:${RI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let RI in II) this[RI] = II[RI];
          return this
        }
        before(II) {
          return this.parent.insertBefore(this, II), this
        }
        cleanRaws(II) {
          delete this.raws.before, delete this.raws.after, II || delete this.raws.between
        }
        clone() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = TI(this);
          for (let sI in II) RI[sI] = II[sI];
          return RI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = this.clone(II);
          return this.parent.insertAfter(this, RI), RI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = this.clone(II);
          return this.parent.insertBefore(this, RI), RI
        }
        error(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: sI,
              start: WI
            } = this.rangeBy(RI);
            return this.source.input.error(II, {
              column: WI.column,
              line: WI.line
            }, {
              column: sI.column,
              line: sI.line
            }, RI)
          }
          return new sI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, RI) => "proxyOf" === RI ? II : "root" === RI ? () => II.root().toProxy() : II[RI],
            set: (II, RI, sI) => (II[RI] === sI || (II[RI] = sI, "prop" !== RI && "value" !== RI && "name" !== RI && "params" !== RI && "important" !== RI && "text" !== RI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let RI = this;
            for (; RI = RI.parent;) RI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, RI) {
          let sI = this.source.start;
          if (II.index) sI = this.positionInside(II.index, RI);
          else if (II.word) {
            let WI = (RI = this.toString()).indexOf(II.word); - 1 !== WI && (sI = this.positionInside(WI, RI))
          }
          return sI
        }
        positionInside(II, RI) {
          let sI = RI || this.toString(),
            WI = this.source.start.column,
            QI = this.source.start.line;
          for (let TI = 0; TI < II; TI++) "\n" === sI[TI] ? (WI = 1, QI += 1) : WI += 1;
          return {
            column: WI,
            line: QI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let RI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            sI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: RI.column + 1,
              line: RI.line
            };
          if (II.word) {
            let WI = this.toString(),
              QI = WI.indexOf(II.word); - 1 !== QI && (RI = this.positionInside(QI, WI), sI = this.positionInside(QI + II.word.length, WI))
          } else II.start ? RI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (RI = this.positionInside(II.index)), II.end ? sI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? sI = this.positionInside(II.endIndex) : II.index && (sI = this.positionInside(II.index + 1));
          return (sI.line < RI.line || sI.line === RI.line && sI.column <= RI.column) && (sI = {
            column: RI.column + 1,
            line: RI.line
          }), {
            end: sI,
            start: RI
          }
        }
        raw(II, RI) {
          return (new WI).raw(this, II, RI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let WI = this,
              QI = !1;
            for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
            for (let II of RI) II === this ? QI = !0 : QI ? (this.parent.insertAfter(WI, II), WI = II) : this.parent.insertBefore(WI, II);
            QI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, RI) {
          let sI = {},
            WI = null == RI;
          RI = RI || new Map;
          let QI = 0;
          for (let TI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, TI)) continue;
            if ("parent" === TI || "proxyCache" === TI) continue;
            let II = this[TI];
            if (Array.isArray(II)) sI[TI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, RI) : II));
            else if ("object" === typeof II && II.toJSON) sI[TI] = II.toJSON(null, RI);
            else if ("source" === TI) {
              let WI = RI.get(II.input);
              null == WI && (WI = QI, RI.set(II.input, QI), QI++), sI[TI] = {
                end: II.end,
                inputId: WI,
                start: II.start
              }
            } else sI[TI] = II
          }
          return WI && (sI.inputs = [...RI.keys()].map((II => II.toJSON()))), sI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QI;
          II.stringify && (II = II.stringify);
          let RI = "";
          return II(this, (II => {
            RI += II
          })), RI
        }
        warn(II, RI, sI) {
          let WI = {
            node: this
          };
          for (let QI in sI) WI[QI] = sI[QI];
          return II.warn(RI, WI)
        }
        get proxyOf() {
          return this
        }
      }
      return KR = eI, eI.default = eI, KR
    }

    function ds() {
      if (jR) return dR;
      jR = 1;
      let II = rs();
      class RI extends II {
        constructor(II) {
          II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
            ...II,
            value: String(II.value)
          }), super(II), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return dR = RI, RI.default = RI, dR
    }

    function ns() {
      if (ZR) return nR;
      ZR = 1;
      return nR = {
        nanoid: function() {
          let II = "",
            RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; RI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let sI = "",
              WI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RI;
            for (; WI--;) sI += II[Math.random() * II.length | 0];
            return sI
          }
        }
      }, nR
    }

    function Zs() {
      if (CR) return LR;
      CR = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wR, {
        existsSync: sI,
        readFileSync: WI
      } = wR, {
        dirname: QI,
        join: TI
      } = wR;
      class eI {
        constructor(II, RI) {
          if (!1 === RI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let sI = RI.map ? RI.map.prev : void 0,
            WI = this.loadMap(RI.from, sI);
          !this.mapFile && RI.from && (this.mapFile = RI.from), this.mapFile && (this.root = QI(this.mapFile)), WI && (this.text = WI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return RI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(RI, "base64").toString() : window.atob(RI);
          var RI;
          let sI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + sI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let RI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!RI) return;
          let sI = II.lastIndexOf(RI.pop()),
            WI = II.indexOf("*/", sI);
          sI > -1 && WI > -1 && (this.annotation = this.getAnnotationURL(II.substring(sI, WI)))
        }
        loadFile(II) {
          if (this.root = QI(II), sI(II)) return this.mapFile = II, WI(II, "utf-8").toString().trim()
        }
        loadMap(sI, WI) {
          if (!1 === WI) return !1;
          if (WI) {
            if ("string" === typeof WI) return WI;
            if ("function" !== typeof WI) {
              if (WI instanceof II) return RI.fromSourceMap(WI).toString();
              if (WI instanceof RI) return WI.toString();
              if (this.isMap(WI)) return JSON.stringify(WI);
              throw new Error("Unsupported previous source map format: " + WI.toString())
            } {
              let II = WI(sI);
              if (II) {
                let RI = this.loadFile(II);
                if (!RI) throw new Error("Unable to load previous source map: " + II.toString());
                return RI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return sI && (II = TI(QI(sI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, RI) {
          return !!II && II.substr(0, RI.length) === RI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return LR = eI, eI.default = eI, LR
    }

    function Ls() {
      if (iR) return FR;
      iR = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wR, {
        fileURLToPath: sI,
        pathToFileURL: WI
      } = wR, {
        isAbsolute: QI,
        resolve: TI
      } = wR, {
        nanoid: eI
      } = ns(), gI = wR, MI = bR(), OI = Zs(), lI = Symbol("fromOffsetCache"), AI = Boolean(II && RI), cI = Boolean(TI && QI);
      class zI {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, RI.from && (!cI || /^\w+:\/\//.test(RI.from) || QI(RI.from) ? this.file = RI.from : this.file = TI(RI.from)), cI && AI) {
            let II = new OI(this.css, RI);
            if (II.text) {
              this.map = II;
              let RI = II.consumer().file;
              !this.file && RI && (this.file = this.mapResolve(RI))
            }
          }
          this.file || (this.id = "<input css " + eI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, RI, sI) {
          let QI, TI, eI, gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (RI && "object" === typeof RI) {
            let II = RI,
              WI = sI;
            if ("number" === typeof II.offset) {
              let WI = this.fromOffset(II.offset);
              RI = WI.line, sI = WI.col
            } else RI = II.line, sI = II.column;
            if ("number" === typeof WI.offset) {
              let II = this.fromOffset(WI.offset);
              TI = II.line, eI = II.col
            } else TI = WI.line, eI = WI.column
          } else if (!sI) {
            let II = this.fromOffset(RI);
            RI = II.line, sI = II.col
          }
          let OI = this.origin(RI, sI, TI, eI);
          return QI = OI ? new MI(II, void 0 === OI.endLine ? OI.line : {
            column: OI.column,
            line: OI.line
          }, void 0 === OI.endLine ? OI.column : {
            column: OI.endColumn,
            line: OI.endLine
          }, OI.source, OI.file, gI.plugin) : new MI(II, void 0 === TI ? RI : {
            column: sI,
            line: RI
          }, void 0 === TI ? sI : {
            column: eI,
            line: TI
          }, this.css, this.file, gI.plugin), QI.input = {
            column: sI,
            endColumn: eI,
            endLine: TI,
            line: RI,
            source: this.css
          }, this.file && (WI && (QI.input.url = WI(this.file).toString()), QI.input.file = this.file), QI
        }
        fromOffset(II) {
          let RI, sI;
          if (this[lI]) sI = this[lI];
          else {
            let II = this.css.split("\n");
            sI = new Array(II.length);
            let RI = 0;
            for (let WI = 0, QI = II.length; WI < QI; WI++) sI[WI] = RI, RI += II[WI].length + 1;
            this[lI] = sI
          }
          RI = sI[sI.length - 1];
          let WI = 0;
          if (II >= RI) WI = sI.length - 1;
          else {
            let RI, QI = sI.length - 2;
            for (; WI < QI;)
              if (RI = WI + (QI - WI >> 1), II < sI[RI]) QI = RI - 1;
              else {
                if (!(II >= sI[RI + 1])) {
                  WI = RI;
                  break
                }
                WI = RI + 1
              }
          }
          return {
            col: II - sI[WI] + 1,
            line: WI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : TI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, RI, TI, eI) {
          if (!this.map) return !1;
          let gI, MI, OI = this.map.consumer(),
            lI = OI.originalPositionFor({
              column: RI,
              line: II
            });
          if (!lI.source) return !1;
          "number" === typeof TI && (gI = OI.originalPositionFor({
            column: eI,
            line: TI
          })), MI = QI(lI.source) ? WI(lI.source) : new URL(lI.source, this.map.consumer().sourceRoot || WI(this.map.mapFile));
          let AI = {
            column: lI.column,
            endColumn: gI && gI.column,
            endLine: gI && gI.line,
            line: lI.line,
            url: MI.toString()
          };
          if ("file:" === MI.protocol) {
            if (!sI) throw new Error("file: protocol is not available in this PostCSS build");
            AI.file = sI(MI)
          }
          let cI = OI.sourceContentFor(lI.source);
          return cI && (AI.source = cI), AI
        }
        toJSON() {
          let II = {};
          for (let RI of ["hasBOM", "css", "file", "id"]) null != this[RI] && (II[RI] = this[RI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return FR = zI, zI.default = zI, gI && gI.registerInput && gI.registerInput(zI), FR
    }

    function Cs() {
      if (VR) return mR;
      VR = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wR, {
        dirname: sI,
        relative: WI,
        resolve: QI,
        sep: TI
      } = wR, {
        pathToFileURL: eI
      } = wR, gI = Ls(), MI = Boolean(II && RI), OI = Boolean(sI && QI && WI && TI);
      return mR = class {
        constructor(II, RI, sI, WI) {
          this.stringify = II, this.mapOpts = sI.map || {}, this.root = RI, this.opts = sI, this.css = WI, this.originalCSS = WI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let RI = "\n";
          this.css.includes("\r\n") && (RI = "\r\n"), this.css += RI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let RI of this.previous()) {
            let WI, QI = this.toUrl(this.path(RI.file)),
              TI = RI.root || sI(RI.file);
            !1 === this.mapOpts.sourcesContent ? (WI = new II(RI.text), WI.sourcesContent && (WI.sourcesContent = null)) : WI = RI.consumer(), this.map.applySourceMap(WI, QI, this.toUrl(this.path(TI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let RI = this.root.nodes.length - 1; RI >= 0; RI--) II = this.root.nodes[RI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(RI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), OI && MI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (RI => {
              II += RI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = RI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new RI({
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
          this.css = "", this.map = new RI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, sI, WI = 1,
            QI = 1,
            TI = "<no source>",
            eI = {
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
          this.stringify(this.root, ((RI, gI, MI) => {
            if (this.css += RI, gI && "end" !== MI && (eI.generated.line = WI, eI.generated.column = QI - 1, gI.source && gI.source.start ? (eI.source = this.sourcePath(gI), eI.original.line = gI.source.start.line, eI.original.column = gI.source.start.column - 1, this.map.addMapping(eI)) : (eI.source = TI, eI.original.line = 1, eI.original.column = 0, this.map.addMapping(eI))), II = RI.match(/\n/g), II ? (WI += II.length, sI = RI.lastIndexOf("\n"), QI = RI.length - sI) : QI += RI.length, gI && "start" !== MI) {
              let II = gI.parent || {
                raws: {}
              };
              ("decl" === gI.type || "atrule" === gI.type && !gI.nodes) && gI === II.last && !II.raws.semicolon || (gI.source && gI.source.end ? (eI.source = this.sourcePath(gI), eI.original.line = gI.source.end.line, eI.original.column = gI.source.end.column - 1, eI.generated.line = WI, eI.generated.column = QI - 2, this.map.addMapping(eI)) : (eI.source = TI, eI.original.line = 1, eI.original.column = 0, eI.generated.line = WI, eI.generated.column = QI - 1, this.map.addMapping(eI)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((II => II.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let II = this.mapOpts.annotation;
          return ("undefined" === typeof II || !0 === II) && (!this.previous().length || this.previous().some((II => II.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((II => II.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(II) {
          if (this.mapOpts.absolute) return II;
          if (60 === II.charCodeAt(0)) return II;
          if (/^\w+:\/\//.test(II)) return II;
          let RI = this.memoizedPaths.get(II);
          if (RI) return RI;
          let TI = this.opts.to ? sI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (TI = sI(QI(TI, this.mapOpts.annotation)));
          let eI = WI(TI, II);
          return this.memoizedPaths.set(II, eI), eI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let RI = II.source.input.map;
                this.previousMaps.includes(RI) || this.previousMaps.push(RI)
              }
            }));
            else {
              let II = new gI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((RI => {
            if (RI.source) {
              let sI = RI.source.input.from;
              if (sI && !II[sI]) {
                II[sI] = !0;
                let WI = this.usesFileUrls ? this.toFileUrl(sI) : this.toUrl(this.path(sI));
                this.map.setSourceContent(WI, RI.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let II = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(II, this.css)
          }
        }
        sourcePath(II) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(II.source.input.from) : this.toUrl(this.path(II.source.input.from))
        }
        toBase64(II) {
          return Buffer ? Buffer.from(II).toString("base64") : window.btoa(unescape(encodeURIComponent(II)))
        }
        toFileUrl(II) {
          let RI = this.memoizedFileURLs.get(II);
          if (RI) return RI;
          if (eI) {
            let RI = eI(II).toString();
            return this.memoizedFileURLs.set(II, RI), RI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let RI = this.memoizedURLs.get(II);
          if (RI) return RI;
          "\\" === TI && (II = II.replace(/\\/g, "/"));
          let sI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, sI), sI
        }
      }
    }

    function Fs() {
      if (BR) return DR;
      BR = 1;
      let II = rs();
      class RI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return DR = RI, RI.default = RI, DR
    }

    function is() {
      if (fR) return tR;
      fR = 1;
      let II, RI, sI, WI, {
          isClean: QI,
          my: TI
        } = ps(),
        eI = ds(),
        gI = Fs(),
        MI = rs();

      function OI(II) {
        return II.map((II => (II.nodes && (II.nodes = OI(II.nodes)), delete II.source, II)))
      }

      function lI(II) {
        if (II[QI] = !1, II.proxyOf.nodes)
          for (let RI of II.proxyOf.nodes) lI(RI)
      }
      class AI extends MI {
        append() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          for (let WI of RI) {
            let II = this.normalize(WI, this.last);
            for (let RI of II) this.proxyOf.nodes.push(RI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let RI of this.nodes) RI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let RI, sI, WI = this.getIterator();
          for (; this.indexes[WI] < this.proxyOf.nodes.length && (RI = this.indexes[WI], sI = II(this.proxyOf.nodes[RI], RI), !1 !== sI);) this.indexes[WI] += 1;
          return delete this.indexes[WI], sI
        }
        every(II) {
          return this.nodes.every(II)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let II = this.lastEach;
          return this.indexes[II] = 0, II
        }
        getProxyProcessor() {
          return {
            get: (II, RI) => "proxyOf" === RI ? II : II[RI] ? "each" === RI || "string" === typeof RI && RI.startsWith("walk") ? function() {
              for (var sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
              return II[RI](...WI.map((II => "function" === typeof II ? (RI, sI) => II(RI.toProxy(), sI) : II)))
            } : "every" === RI || "some" === RI ? sI => II[RI]((function(II) {
              for (var RI = arguments.length, WI = new Array(RI > 1 ? RI - 1 : 0), QI = 1; QI < RI; QI++) WI[QI - 1] = arguments[QI];
              return sI(II.toProxy(), ...WI)
            })) : "root" === RI ? () => II.root().toProxy() : "nodes" === RI ? II.nodes.map((II => II.toProxy())) : "first" === RI || "last" === RI ? II[RI].toProxy() : II[RI] : II[RI],
            set: (II, RI, sI) => (II[RI] === sI || (II[RI] = sI, "name" !== RI && "params" !== RI && "selector" !== RI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, RI) {
          let sI, WI = this.index(II),
            QI = this.normalize(RI, this.proxyOf.nodes[WI]).reverse();
          WI = this.index(II);
          for (let TI of QI) this.proxyOf.nodes.splice(WI + 1, 0, TI);
          for (let TI in this.indexes) sI = this.indexes[TI], WI < sI && (this.indexes[TI] = sI + QI.length);
          return this.markDirty(), this
        }
        insertBefore(II, RI) {
          let sI, WI = this.index(II),
            QI = 0 === WI && "prepend",
            TI = this.normalize(RI, this.proxyOf.nodes[WI], QI).reverse();
          WI = this.index(II);
          for (let eI of TI) this.proxyOf.nodes.splice(WI, 0, eI);
          for (let eI in this.indexes) sI = this.indexes[eI], WI <= sI && (this.indexes[eI] = sI + TI.length);
          return this.markDirty(), this
        }
        normalize(WI, MI) {
          if ("string" === typeof WI) WI = OI(II(WI).nodes);
          else if ("undefined" === typeof WI) WI = [];
          else if (Array.isArray(WI)) {
            WI = WI.slice(0);
            for (let II of WI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === WI.type && "document" !== this.type) {
            WI = WI.nodes.slice(0);
            for (let II of WI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (WI.type) WI = [WI];
          else if (WI.prop) {
            if ("undefined" === typeof WI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof WI.value && (WI.value = String(WI.value)), WI = [new eI(WI)]
          } else if (WI.selector) WI = [new RI(WI)];
          else if (WI.name) WI = [new sI(WI)];
          else {
            if (!WI.text) throw new Error("Unknown node type in node creation");
            WI = [new gI(WI)]
          }
          return WI.map((II => (II[TI] || AI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[QI] && lI(II), "undefined" === typeof II.raws.before && MI && "undefined" !== typeof MI.raws.before && (II.raws.before = MI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          RI = RI.reverse();
          for (let WI of RI) {
            let II = this.normalize(WI, this.first, "prepend").reverse();
            for (let RI of II) this.proxyOf.nodes.unshift(RI);
            for (let RI in this.indexes) this.indexes[RI] = this.indexes[RI] + II.length
          }
          return this.markDirty(), this
        }
        push(II) {
          return II.parent = this, this.proxyOf.nodes.push(II), this
        }
        removeAll() {
          for (let II of this.proxyOf.nodes) II.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(II) {
          let RI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let sI in this.indexes) RI = this.indexes[sI], RI >= II && (this.indexes[sI] = RI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, RI, sI) {
          return sI || (sI = RI, RI = {}), this.walkDecls((WI => {
            RI.props && !RI.props.includes(WI.prop) || RI.fast && !WI.value.includes(RI.fast) || (WI.value = WI.value.replace(II, sI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((RI, sI) => {
            let WI;
            try {
              WI = II(RI, sI)
            } catch (QI) {
              throw RI.addToError(QI)
            }
            return !1 !== WI && RI.walk && (WI = RI.walk(II)), WI
          }))
        }
        walkAtRules(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("atrule" === sI.type && II.test(sI.name)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("atrule" === sI.type && sI.name === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("atrule" === II.type) return RI(II, sI)
          })))
        }
        walkComments(II) {
          return this.walk(((RI, sI) => {
            if ("comment" === RI.type) return II(RI, sI)
          }))
        }
        walkDecls(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("decl" === sI.type && II.test(sI.prop)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("decl" === sI.type && sI.prop === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("decl" === II.type) return RI(II, sI)
          })))
        }
        walkRules(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("rule" === sI.type && II.test(sI.selector)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("rule" === sI.type && sI.selector === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("rule" === II.type) return RI(II, sI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return AI.registerParse = RI => {
        II = RI
      }, AI.registerRule = II => {
        RI = II
      }, AI.registerAtRule = II => {
        sI = II
      }, AI.registerRoot = II => {
        WI = II
      }, tR = AI, AI.default = AI, AI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, sI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, RI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, eI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, gI.prototype) : "root" === II.type && Object.setPrototypeOf(II, WI.prototype), II[TI] = !0, II.nodes && II.nodes.forEach((II => {
          AI.rebuild(II)
        }))
      }, tR
    }

    function ms() {
      if (UR) return YR;
      UR = 1;
      let II, RI, sI = is();
      class WI extends sI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new RI, this, sI).stringify()
        }
      }
      return WI.registerLazyResult = RI => {
        II = RI
      }, WI.registerProcessor = II => {
        RI = II
      }, YR = WI, WI.default = WI, YR
    }

    function Vs() {
      if (uR) return GR;
      uR = 1;
      let II = {};
      return GR = function(RI) {
        II[RI] || (II[RI] = !0, "undefined" !== typeof console && console.warn && console.warn(RI))
      }
    }

    function Ds() {
      if (aR) return NR;
      aR = 1;
      class II {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, RI.node && RI.node.source) {
            let II = RI.node.rangeBy(RI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let sI in RI) this[sI] = RI[sI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return NR = II, II.default = II, NR
    }

    function Bs() {
      if (PR) return oR;
      PR = 1;
      let II = Ds();
      class RI {
        constructor(II, RI, sI) {
          this.processor = II, this.messages = [], this.root = RI, this.opts = sI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          sI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (sI.plugin = this.lastPlugin.postcssPlugin);
          let WI = new II(RI, sI);
          return this.messages.push(WI), WI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return oR = RI, RI.default = RI, oR
    }

    function ts() {
      if (Rs) return Is;
      Rs = 1;
      let II = is();
      class RI extends II {
        constructor(II) {
          super(II), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Is = RI, RI.default = RI, II.registerAtRule(RI), Is
    }

    function fs() {
      if (Ws) return ss;
      Ws = 1;
      let II, RI, sI = is();
      class WI extends sI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, RI, sI) {
          let WI = super.normalize(II);
          if (RI)
            if ("prepend" === sI) this.nodes.length > 1 ? RI.raws.before = this.nodes[1].raws.before : delete RI.raws.before;
            else if (this.first !== RI)
            for (let QI of WI) QI.raws.before = RI.raws.before;
          return WI
        }
        removeChild(II, RI) {
          let sI = this.index(II);
          return !RI && 0 === sI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[sI].raws.before), super.removeChild(II)
        }
        toResult() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new RI, this, sI).stringify()
        }
      }
      return WI.registerLazyResult = RI => {
        II = RI
      }, WI.registerProcessor = II => {
        RI = II
      }, ss = WI, WI.default = WI, sI.registerRoot(WI), ss
    }

    function Ys() {
      if (Ts) return Qs;
      Ts = 1;
      let II = {
        comma: RI => II.split(RI, [","], !0),
        space: RI => II.split(RI, [" ", "\n", "\t"]),
        split(II, RI, sI) {
          let WI = [],
            QI = "",
            TI = !1,
            eI = 0,
            gI = !1,
            MI = "",
            OI = !1;
          for (let lI of II) OI ? OI = !1 : "\\" === lI ? OI = !0 : gI ? lI === MI && (gI = !1) : '"' === lI || "'" === lI ? (gI = !0, MI = lI) : "(" === lI ? eI += 1 : ")" === lI ? eI > 0 && (eI -= 1) : 0 === eI && RI.includes(lI) && (TI = !0), TI ? ("" !== QI && WI.push(QI.trim()), QI = "", TI = !1) : QI += lI;
          return (sI || "" !== QI) && WI.push(QI.trim()), WI
        }
      };
      return Qs = II, II.default = II, Qs
    }

    function Us() {
      if (gs) return es;
      gs = 1;
      let II = is(),
        RI = Ys();
      class sI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return RI.comma(this.selector)
        }
        set selectors(II) {
          let RI = this.selector ? this.selector.match(/,\s*/) : null,
            sI = RI ? RI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(sI)
        }
      }
      return es = sI, sI.default = sI, II.registerRule(sI), es
    }

    function Gs() {
      if (Os) return Ms;
      Os = 1;
      let II = ds(),
        RI = function() {
          if (hR) return yR;
          hR = 1;
          const II = "'".charCodeAt(0),
            RI = '"'.charCodeAt(0),
            sI = "\\".charCodeAt(0),
            WI = "/".charCodeAt(0),
            QI = "\n".charCodeAt(0),
            TI = " ".charCodeAt(0),
            eI = "\f".charCodeAt(0),
            gI = "\t".charCodeAt(0),
            MI = "\r".charCodeAt(0),
            OI = "[".charCodeAt(0),
            lI = "]".charCodeAt(0),
            AI = "(".charCodeAt(0),
            cI = ")".charCodeAt(0),
            zI = "{".charCodeAt(0),
            JI = "}".charCodeAt(0),
            qI = ";".charCodeAt(0),
            XI = "*".charCodeAt(0),
            wI = ":".charCodeAt(0),
            EI = "@".charCodeAt(0),
            kI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            bI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            xI = /.[\r\n"'(/\\]/,
            SI = /[\da-f]/i;
          return yR = function(HI) {
            let pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              iI = HI.css.valueOf(),
              mI = FI.ignoreErrors,
              VI = iI.length,
              DI = 0,
              BI = [],
              tI = [];

            function fI(II) {
              throw HI.error("Unclosed " + II, DI)
            }
            return {
              back: function(II) {
                tI.push(II)
              },
              endOfFile: function() {
                return 0 === tI.length && DI >= VI
              },
              nextToken: function(HI) {
                if (tI.length) return tI.pop();
                if (DI >= VI) return;
                let FI = !!HI && HI.ignoreUnclosed;
                switch (pI = iI.charCodeAt(DI), pI) {
                  case QI:
                  case TI:
                  case gI:
                  case MI:
                  case eI:
                    vI = DI;
                    do {
                      vI += 1, pI = iI.charCodeAt(vI)
                    } while (pI === TI || pI === QI || pI === gI || pI === MI || pI === eI);
                    CI = ["space", iI.slice(DI, vI)], DI = vI - 1;
                    break;
                  case OI:
                  case lI:
                  case zI:
                  case JI:
                  case wI:
                  case qI:
                  case cI: {
                    let II = String.fromCharCode(pI);
                    CI = [II, II, DI];
                    break
                  }
                  case AI:
                    if (ZI = BI.length ? BI.pop()[1] : "", LI = iI.charCodeAt(DI + 1), "url" === ZI && LI !== II && LI !== RI && LI !== TI && LI !== QI && LI !== gI && LI !== eI && LI !== MI) {
                      vI = DI;
                      do {
                        if (jI = !1, vI = iI.indexOf(")", vI + 1), -1 === vI) {
                          if (mI || FI) {
                            vI = DI;
                            break
                          }
                          fI("bracket")
                        }
                        for (nI = vI; iI.charCodeAt(nI - 1) === sI;) nI -= 1, jI = !jI
                      } while (jI);
                      CI = ["brackets", iI.slice(DI, vI + 1), DI, vI], DI = vI
                    } else vI = iI.indexOf(")", DI + 1), rI = iI.slice(DI, vI + 1), -1 === vI || xI.test(rI) ? CI = ["(", "(", DI] : (CI = ["brackets", rI, DI, vI], DI = vI);
                    break;
                  case II:
                  case RI:
                    KI = pI === II ? "'" : '"', vI = DI;
                    do {
                      if (jI = !1, vI = iI.indexOf(KI, vI + 1), -1 === vI) {
                        if (mI || FI) {
                          vI = DI + 1;
                          break
                        }
                        fI("string")
                      }
                      for (nI = vI; iI.charCodeAt(nI - 1) === sI;) nI -= 1, jI = !jI
                    } while (jI);
                    CI = ["string", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  case EI:
                    kI.lastIndex = DI + 1, kI.test(iI), vI = 0 === kI.lastIndex ? iI.length - 1 : kI.lastIndex - 2, CI = ["at-word", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  case sI:
                    for (vI = DI, dI = !0; iI.charCodeAt(vI + 1) === sI;) vI += 1, dI = !dI;
                    if (pI = iI.charCodeAt(vI + 1), dI && pI !== WI && pI !== TI && pI !== QI && pI !== gI && pI !== MI && pI !== eI && (vI += 1, SI.test(iI.charAt(vI)))) {
                      for (; SI.test(iI.charAt(vI + 1));) vI += 1;
                      iI.charCodeAt(vI + 1) === TI && (vI += 1)
                    }
                    CI = ["word", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  default:
                    pI === WI && iI.charCodeAt(DI + 1) === XI ? (vI = iI.indexOf("*/", DI + 2) + 1, 0 === vI && (mI || FI ? vI = iI.length : fI("comment")), CI = ["comment", iI.slice(DI, vI + 1), DI, vI], DI = vI) : (bI.lastIndex = DI + 1, bI.test(iI), vI = 0 === bI.lastIndex ? iI.length - 1 : bI.lastIndex - 2, CI = ["word", iI.slice(DI, vI + 1), DI, vI], BI.push(CI), DI = vI)
                }
                return DI++, CI
              },
              position: function() {
                return DI
              }
            }
          }, yR
        }(),
        sI = Fs(),
        WI = ts(),
        QI = fs(),
        TI = Us();
      const eI = {
        empty: !0,
        space: !0
      };
      return Ms = class {
        constructor(II) {
          this.input = II, this.root = new QI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let RI, sI, QI, TI = new WI;
          TI.name = II[1].slice(1), "" === TI.name && this.unnamedAtrule(TI, II), this.init(TI, II[2]);
          let eI = !1,
            gI = !1,
            MI = [],
            OI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (RI = (II = this.tokenizer.nextToken())[0], "(" === RI || "[" === RI ? OI.push("(" === RI ? ")" : "]") : "{" === RI && OI.length > 0 ? OI.push("}") : RI === OI[OI.length - 1] && OI.pop(), 0 === OI.length) {
              if (";" === RI) {
                TI.source.end = this.Fk(II[2]), TI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === RI) {
                gI = !0;
                break
              }
              if ("}" === RI) {
                if (MI.length > 0) {
                  for (QI = MI.length - 1, sI = MI[QI]; sI && "space" === sI[0];) sI = MI[--QI];
                  sI && (TI.source.end = this.Fk(sI[3] || sI[2]), TI.source.end.offset++)
                }
                this.end(II);
                break
              }
              MI.push(II)
            } else MI.push(II);
            if (this.tokenizer.endOfFile()) {
              eI = !0;
              break
            }
          }
          TI.raws.between = this.spacesAndCommentsFromEnd(MI), MI.length ? (TI.raws.afterName = this.spacesAndCommentsFromStart(MI), this.raw(TI, "params", MI), eI && (II = MI[MI.length - 1], TI.source.end = this.Fk(II[3] || II[2]), TI.source.end.offset++, this.spaces = TI.raws.between, TI.raws.between = "")) : (TI.raws.afterName = "", TI.params = ""), gI && (TI.nodes = [], this.current = TI)
        }
        checkMissedSemicolon(II) {
          let RI = this.colon(II);
          if (!1 === RI) return;
          let sI, WI = 0;
          for (let QI = RI - 1; QI >= 0 && (sI = II[QI], "space" === sI[0] || (WI += 1, 2 !== WI)); QI--);
          throw this.input.error("Missed semicolon", "word" === sI[0] ? sI[3] + 1 : sI[2])
        }
        colon(II) {
          let RI, sI, WI, QI = 0;
          for (let [TI, eI] of II.entries()) {
            if (RI = eI, sI = RI[0], "(" === sI && (QI += 1), ")" === sI && (QI -= 1), 0 === QI && ":" === sI) {
              if (WI) {
                if ("word" === WI[0] && "progid" === WI[1]) continue;
                return TI
              }
              this.doubleColon(RI)
            }
            WI = RI
          }
          return !1
        }
        comment(II) {
          let RI = new sI;
          this.init(RI, II[2]), RI.source.end = this.Fk(II[3] || II[2]), RI.source.end.offset++;
          let WI = II[1].slice(2, -2);
          if (/^\s*$/.test(WI)) RI.text = "", RI.raws.left = WI, RI.raws.right = "";
          else {
            let II = WI.match(/^(\s*)([^]*\S)(\s*)$/);
            RI.text = II[2], RI.raws.left = II[1], RI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = RI(this.input)
        }
        decl(RI, sI) {
          let WI = new II;
          this.init(WI, RI[0][2]);
          let QI, TI = RI[RI.length - 1];
          for (";" === TI[0] && (this.semicolon = !0, RI.pop()), WI.source.end = this.Fk(TI[3] || TI[2] || function(II) {
              for (let RI = II.length - 1; RI >= 0; RI--) {
                let sI = II[RI],
                  WI = sI[3] || sI[2];
                if (WI) return WI
              }
            }(RI)), WI.source.end.offset++;
            "word" !== RI[0][0];) 1 === RI.length && this.unknownWord(RI), WI.raws.before += RI.shift()[1];
          for (WI.source.start = this.Fk(RI[0][2]), WI.prop = ""; RI.length;) {
            let II = RI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            WI.prop += RI.shift()[1]
          }
          for (WI.raws.between = ""; RI.length;) {
            if (QI = RI.shift(), ":" === QI[0]) {
              WI.raws.between += QI[1];
              break
            }
            "word" === QI[0] && /\w/.test(QI[1]) && this.unknownWord([QI]), WI.raws.between += QI[1]
          }
          "_" !== WI.prop[0] && "*" !== WI.prop[0] || (WI.raws.before += WI.prop[0], WI.prop = WI.prop.slice(1));
          let eI, gI = [];
          for (; RI.length && (eI = RI[0][0], "space" === eI || "comment" === eI);) gI.push(RI.shift());
          this.precheckMissedSemicolon(RI);
          for (let II = RI.length - 1; II >= 0; II--) {
            if (QI = RI[II], "!important" === QI[1].toLowerCase()) {
              WI.important = !0;
              let sI = this.stringFrom(RI, II);
              sI = this.spacesFromEnd(RI) + sI, " !important" !== sI && (WI.raws.important = sI);
              break
            }
            if ("important" === QI[1].toLowerCase()) {
              let sI = RI.slice(0),
                QI = "";
              for (let RI = II; RI > 0; RI--) {
                let II = sI[RI][0];
                if (0 === QI.trim().indexOf("!") && "space" !== II) break;
                QI = sI.pop()[1] + QI
              }
              0 === QI.trim().indexOf("!") && (WI.important = !0, WI.raws.important = QI, RI = sI)
            }
            if ("space" !== QI[0] && "comment" !== QI[0]) break
          }
          RI.some((II => "space" !== II[0] && "comment" !== II[0])) && (WI.raws.between += gI.map((II => II[1])).join(""), gI = []), this.raw(WI, "value", gI.concat(RI), sI), WI.value.includes(":") && !sI && this.checkMissedSemicolon(RI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let RI = new TI;
          this.init(RI, II[2]), RI.selector = "", RI.raws.between = "", this.current = RI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fk(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fk(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fk(II) {
          let RI = this.input.fromOffset(II);
          return {
            column: RI.col,
            line: RI.line,
            offset: II
          }
        }
        init(II, RI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.Fk(RI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let RI = !1,
            sI = null,
            WI = !1,
            QI = null,
            TI = [],
            eI = II[1].startsWith("--"),
            gI = [],
            MI = II;
          for (; MI;) {
            if (sI = MI[0], gI.push(MI), "(" === sI || "[" === sI) QI || (QI = MI), TI.push("(" === sI ? ")" : "]");
            else if (eI && WI && "{" === sI) QI || (QI = MI), TI.push("}");
            else if (0 === TI.length) {
              if (";" === sI) {
                if (WI) return void this.decl(gI, eI);
                break
              }
              if ("{" === sI) return void this.rule(gI);
              if ("}" === sI) {
                this.tokenizer.back(gI.pop()), RI = !0;
                break
              }
              ":" === sI && (WI = !0)
            } else sI === TI[TI.length - 1] && (TI.pop(), 0 === TI.length && (QI = null));
            MI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (RI = !0), TI.length > 0 && this.unclosedBracket(QI), RI && WI) {
            if (!eI)
              for (; gI.length && (MI = gI[gI.length - 1][0], "space" === MI || "comment" === MI);) this.tokenizer.back(gI.pop());
            this.decl(gI, eI)
          } else this.unknownWord(gI)
        }
        parse() {
          let II;
          for (; !this.tokenizer.endOfFile();) switch (II = this.tokenizer.nextToken(), II[0]) {
            case "space":
              this.spaces += II[1];
              break;
            case ";":
              this.freeSemicolon(II);
              break;
            case "}":
              this.end(II);
              break;
            case "comment":
              this.comment(II);
              break;
            case "at-word":
              this.atrule(II);
              break;
            case "{":
              this.emptyRule(II);
              break;
            default:
              this.other(II)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(II, RI, sI, WI) {
          let QI, TI, gI, MI, OI = sI.length,
            lI = "",
            AI = !0;
          for (let cI = 0; cI < OI; cI += 1) QI = sI[cI], TI = QI[0], "space" !== TI || cI !== OI - 1 || WI ? "comment" === TI ? (MI = sI[cI - 1] ? sI[cI - 1][0] : "empty", gI = sI[cI + 1] ? sI[cI + 1][0] : "empty", eI[MI] || eI[gI] || "," === lI.slice(-1) ? AI = !1 : lI += QI[1]) : lI += QI[1] : AI = !1;
          if (!AI) {
            let WI = sI.reduce(((II, RI) => II + RI[1]), "");
            II.raws[RI] = {
              raw: WI,
              value: lI
            }
          }
          II[RI] = lI
        }
        rule(II) {
          II.pop();
          let RI = new TI;
          this.init(RI, II[0][2]), RI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(RI, "selector", II), this.current = RI
        }
        spacesAndCommentsFromEnd(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[II.length - 1][0], "space" === RI || "comment" === RI);) sI = II.pop()[1] + sI;
          return sI
        }
        spacesAndCommentsFromStart(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[0][0], "space" === RI || "comment" === RI);) sI += II.shift()[1];
          return sI
        }
        spacesFromEnd(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[II.length - 1][0], "space" === RI);) sI = II.pop()[1] + sI;
          return sI
        }
        stringFrom(II, RI) {
          let sI = "";
          for (let WI = RI; WI < II.length; WI++) sI += II[WI][1];
          return II.splice(RI, II.length - RI), sI
        }
        unclosedBlock() {
          let II = this.current.source.start;
          throw this.input.error("Unclosed block", II.line, II.column)
        }
        unclosedBracket(II) {
          throw this.input.error("Unclosed bracket", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unexpectedClose(II) {
          throw this.input.error("Unexpected }", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unknownWord(II) {
          throw this.input.error("Unknown word", {
            offset: II[0][2]
          }, {
            offset: II[0][2] + II[0][1].length
          })
        }
        unnamedAtrule(II, RI) {
          throw this.input.error("At-rule without name", {
            offset: RI[2]
          }, {
            offset: RI[2] + RI[1].length
          })
        }
      }
    }

    function us() {
      if (As) return ls;
      As = 1;
      let II = is(),
        RI = Gs(),
        sI = Ls();

      function WI(II, WI) {
        let QI = new sI(II, WI),
          TI = new RI(QI);
        try {
          TI.parse()
        } catch (eI) {
          throw eI
        }
        return TI.root
      }
      return ls = WI, WI.default = WI, II.registerParse(WI), ls
    }

    function Ns() {
      if (zs) return cs;
      zs = 1;
      let {
        isClean: II,
        my: RI
      } = ps(), sI = Cs(), WI = Ks(), QI = is(), TI = ms(), eI = (Vs(), Bs()), gI = us(), MI = fs();
      const OI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        lI = {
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
        AI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function cI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function zI(II) {
        let RI = !1,
          sI = OI[II.type];
        return "decl" === II.type ? RI = II.prop.toLowerCase() : "atrule" === II.type && (RI = II.name.toLowerCase()), RI && II.append ? [sI, sI + "-" + RI, 0, sI + "Exit", sI + "Exit-" + RI] : RI ? [sI, sI + "-" + RI, sI + "Exit", sI + "Exit-" + RI] : II.append ? [sI, 0, sI + "Exit"] : [sI, sI + "Exit"]
      }

      function JI(II) {
        let RI;
        return RI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : zI(II), {
          eventIndex: 0,
          events: RI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function qI(RI) {
        return RI[II] = !1, RI.nodes && RI.nodes.forEach((II => qI(II))), RI
      }
      let XI = {};
      class wI {
        constructor(II, sI, WI) {
          let TI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof sI || null === sI || "root" !== sI.type && "document" !== sI.type)
            if (sI instanceof wI || sI instanceof eI) TI = qI(sI.root), sI.map && ("undefined" === typeof WI.map && (WI.map = {}), WI.map.inline || (WI.map.inline = !1), WI.map.prev = sI.map);
            else {
              let II = gI;
              WI.syntax && (II = WI.syntax.parse), WI.parser && (II = WI.parser), II.parse && (II = II.parse);
              try {
                TI = II(sI, WI)
              } catch (MI) {
                this.processed = !0, this.error = MI
              }
              TI && !TI[RI] && QI.rebuild(TI)
            }
          else TI = qI(sI);
          this.result = new eI(II, TI, WI), this.helpers = {
            ...XI,
            postcss: XI,
            result: this.result
          }, this.plugins = this.processor.plugins.map((II => "object" === typeof II && II.prepare ? {
            ...II,
            ...II.prepare(this.result)
          } : II))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (II) {
          return this.async().catch(II)
        } finally(II) {
          return this.async().then(II, II)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(II, RI) {
          let sI = this.result.lastPlugin;
          try {
            RI && RI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? sI.postcssVersion : (II.plugin = sI.postcssPlugin, II.setMessage())
          } catch (WI) {
            console && console.error && console.error(WI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, RI, sI) => {
            this.listeners[RI] || (this.listeners[RI] = []), this.listeners[RI].push([II, sI])
          };
          for (let RI of this.plugins)
            if ("object" === typeof RI)
              for (let sI in RI) {
                if (!lI[sI] && /^[A-Z]/.test(sI)) throw new Error(`Unknown event ${sI} in ${RI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!AI[sI])
                  if ("object" === typeof RI[sI])
                    for (let WI in RI[sI]) II(RI, "*" === WI ? sI : sI + "-" + WI.toLowerCase(), RI[sI][WI]);
                  else "function" === typeof RI[sI] && II(RI, sI, RI[sI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let sI = this.plugins[II],
              WI = this.runOnRoot(sI);
            if (cI(WI)) try {
              await WI
            } catch (RI) {
              throw this.handleError(RI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RI = this.result.root;
            for (; !RI[II];) {
              RI[II] = !0;
              let WI = [JI(RI)];
              for (; WI.length > 0;) {
                let II = this.visitTick(WI);
                if (cI(II)) try {
                  await II
                } catch (sI) {
                  let II = WI[WI.length - 1].node;
                  throw this.handleError(sI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, WI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === RI.type) {
                    let II = RI.nodes.map((II => WI(II, this.helpers)));
                    await Promise.all(II)
                  } else await WI(RI, this.helpers)
                } catch (sI) {
                  throw this.handleError(sI)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(II) {
          this.result.lastPlugin = II;
          try {
            if ("object" === typeof II && II.Once) {
              if ("document" === this.result.root.type) {
                let RI = this.result.root.nodes.map((RI => II.Once(RI, this.helpers)));
                return cI(RI[0]) ? Promise.all(RI) : RI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (RI) {
            throw this.handleError(RI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            RI = WI;
          II.syntax && (RI = II.syntax.stringify), II.stringifier && (RI = II.stringifier), RI.stringify && (RI = RI.stringify);
          let QI = new sI(RI, this.result.root, this.result.opts).generate();
          return this.result.css = QI[0], this.result.map = QI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (cI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RI = this.result.root;
            for (; !RI[II];) RI[II] = !0, this.walkSync(RI);
            if (this.listeners.OnceExit)
              if ("document" === RI.type)
                for (let II of RI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, RI)
          }
          return this.result
        }
        then(II, RI) {
          return this.async().then(II, RI)
        }
        toString() {
          return this.css
        }
        visitSync(II, RI) {
          for (let [WI, QI] of II) {
            let II;
            this.result.lastPlugin = WI;
            try {
              II = QI(RI, this.helpers)
            } catch (sI) {
              throw this.handleError(sI, RI.proxyOf)
            }
            if ("root" !== RI.type && "document" !== RI.type && !RI.parent) return !0;
            if (cI(II)) throw this.getAsyncError()
          }
        }
        visitTick(RI) {
          let sI = RI[RI.length - 1],
            {
              node: WI,
              visitors: QI
            } = sI;
          if ("root" !== WI.type && "document" !== WI.type && !WI.parent) return void RI.pop();
          if (QI.length > 0 && sI.visitorIndex < QI.length) {
            let [II, RI] = QI[sI.visitorIndex];
            sI.visitorIndex += 1, sI.visitorIndex === QI.length && (sI.visitors = [], sI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return RI(WI.toProxy(), this.helpers)
            } catch (eI) {
              throw this.handleError(eI, WI)
            }
          }
          if (0 !== sI.iterator) {
            let QI, TI = sI.iterator;
            for (; QI = WI.nodes[WI.indexes[TI]];)
              if (WI.indexes[TI] += 1, !QI[II]) return QI[II] = !0, void RI.push(JI(QI));
            sI.iterator = 0, delete WI.indexes[TI]
          }
          let TI = sI.events;
          for (; sI.eventIndex < TI.length;) {
            let RI = TI[sI.eventIndex];
            if (sI.eventIndex += 1, 0 === RI) return void(WI.nodes && WI.nodes.length && (WI[II] = !0, sI.iterator = WI.getIterator()));
            if (this.listeners[RI]) return void(sI.visitors = this.listeners[RI])
          }
          RI.pop()
        }
        walkSync(RI) {
          RI[II] = !0;
          let sI = zI(RI);
          for (let WI of sI)
            if (0 === WI) RI.nodes && RI.each((RI => {
              RI[II] || this.walkSync(RI)
            }));
            else {
              let II = this.listeners[WI];
              if (II && this.visitSync(II, RI.toProxy())) return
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
      return wI.registerPostcss = II => {
        XI = II
      }, cs = wI, wI.default = wI, MI.registerLazyResult(wI), TI.registerLazyResult(wI), cs
    }

    function as() {
      if (Es) return ws;
      Es = 1;
      let II = function() {
          if (Xs) return qs;
          Xs = 1;
          let II = Cs(),
            RI = Ks(),
            sI = (Vs(), us());
          const WI = Bs();
          class QI {
            constructor(sI, QI, TI) {
              let eI;
              QI = QI.toString(), this.stringified = !1, this._processor = sI, this._css = QI, this._opts = TI, this._map = void 0;
              let gI = RI;
              this.result = new WI(this._processor, eI, this._opts), this.result.css = QI;
              let MI = this;
              Object.defineProperty(this.result, "root", {
                get: () => MI.root
              });
              let OI = new II(gI, eI, this._opts, QI);
              if (OI.isMap()) {
                let [II, RI] = OI.generate();
                II && (this.result.css = II), RI && (this.result.map = RI)
              } else OI.clearAnnotation(), this.result.css = OI.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (II) {
              return this.async().catch(II)
            } finally(II) {
              return this.async().then(II, II)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(II, RI) {
              return this.async().then(II, RI)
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
              let II, RI = sI;
              try {
                II = RI(this._css, this._opts)
              } catch (WI) {
                this.error = WI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return qs = QI, QI.default = QI, qs
        }(),
        RI = Ns(),
        sI = ms(),
        WI = fs();
      class QI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let RI = [];
          for (let sI of II)
            if (!0 === sI.postcss ? sI = sI() : sI.postcss && (sI = sI.postcss), "object" === typeof sI && Array.isArray(sI.plugins)) RI = RI.concat(sI.plugins);
            else if ("object" === typeof sI && sI.postcssPlugin) RI.push(sI);
          else if ("function" === typeof sI) RI.push(sI);
          else {
            if ("object" !== typeof sI || !sI.parse && !sI.stringify) throw new Error(sI + " is not a PostCSS plugin")
          }
          return RI
        }
        process(sI) {
          let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || WI.parser || WI.stringifier || WI.syntax ? new RI(this, sI, WI) : new II(this, sI, WI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return ws = QI, QI.default = QI, WI.registerProcessor(QI), sI.registerProcessor(QI), ws
    }
    const os = cR(function() {
      if (Ss) return xs;
      Ss = 1;
      let II = bR(),
        RI = ds(),
        sI = Ns(),
        WI = is(),
        QI = as(),
        TI = Ks(),
        eI = function() {
          if (bs) return ks;
          bs = 1;
          let II = ds(),
            RI = Zs(),
            sI = Fs(),
            WI = ts(),
            QI = Ls(),
            TI = fs(),
            eI = Us();

          function gI(MI, OI) {
            if (Array.isArray(MI)) return MI.map((II => gI(II)));
            let {
              inputs: lI,
              ...AI
            } = MI;
            if (lI) {
              OI = [];
              for (let II of lI) {
                let sI = {
                  ...II,
                  __proto__: QI.prototype
                };
                sI.map && (sI.map = {
                  ...sI.map,
                  __proto__: RI.prototype
                }), OI.push(sI)
              }
            }
            if (AI.nodes && (AI.nodes = MI.nodes.map((II => gI(II, OI)))), AI.source) {
              let {
                inputId: II,
                ...RI
              } = AI.source;
              AI.source = RI, null != II && (AI.source.input = OI[II])
            }
            if ("root" === AI.type) return new TI(AI);
            if ("decl" === AI.type) return new II(AI);
            if ("rule" === AI.type) return new eI(AI);
            if ("comment" === AI.type) return new sI(AI);
            if ("atrule" === AI.type) return new WI(AI);
            throw new Error("Unknown node type: " + MI.type)
          }
          return ks = gI, gI.default = gI, ks
        }(),
        gI = ms(),
        MI = Ds(),
        OI = Fs(),
        lI = ts(),
        AI = Bs(),
        cI = Ls(),
        zI = us(),
        JI = Ys(),
        qI = Us(),
        XI = fs(),
        wI = rs();

      function EI() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return 1 === RI.length && Array.isArray(RI[0]) && (RI = RI[0]), new QI(RI)
      }
      return EI.plugin = function(II, RI) {
        let sI, WI = !1;

        function TI() {
          console && console.warn && !WI && (WI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(II + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let sI = RI(...arguments);
          return sI.postcssPlugin = II, sI.postcssVersion = (new QI).version, sI
        }
        return Object.defineProperty(TI, "postcss", {
          get: () => (sI || (sI = TI()), sI)
        }), TI.process = function(II, RI, sI) {
          return EI([TI(sI)]).process(II, RI)
        }, TI
      }, EI.stringify = TI, EI.parse = zI, EI.fromJSON = eI, EI.list = JI, EI.comment = II => new OI(II), EI.atRule = II => new lI(II), EI.decl = II => new RI(II), EI.rule = II => new qI(II), EI.root = II => new XI(II), EI.document = II => new gI(II), EI.CssSyntaxError = II, EI.Declaration = RI, EI.iN = WI, EI.Processor = QI, EI.Document = gI, EI.Comment = OI, EI.Warning = MI, EI.AtRule = lI, EI.Result = AI, EI.Input = cI, EI.Rule = qI, EI.Root = XI, EI.Node = wI, sI.registerPostcss(EI), xs = EI, EI.default = EI, xs
    }());
    os.stringify, os.fromJSON, os.plugin, os.parse, os.list, os.document, os.comment, os.atRule, os.rule, os.decl, os.root, os.CssSyntaxError, os.Declaration, os.iN, os.Processor, os.Document, os.Comment, os.Warning, os.AtRule, os.Result, os.Input, os.Rule, os.Root, os.Node;
    const Ps = {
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

    function ys(II, RI) {
      const sI = null == RI ? void 0 : RI.stylesWithHoverClass.get(II);
      if (sI) return sI;
      let WI = II;
      try {
        WI = os([lR, AR]).process(II).css
      } catch (QI) {
        console.warn("Failed to adapt css for replay", QI)
      }
      return null == RI || RI.stylesWithHoverClass.set(II, WI), WI
    }

    function hs() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const IW = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      RW = new WeakSet;

    function sW(II) {
      if (II.UNSAFE_allowUnprotectedRebuild) return;
      const RI = II.doc.defaultView;
      if (RI && (!RW.has(II.doc) || ! function(II) {
          if (!II || "IFRAME" !== II.tagName) return !1;
          if (!("sandbox" in II)) return !1;
          const RI = Array.from(II.sandbox);
          return 1 === RI.length && "allow-same-origin" === RI[0]
        }(RI.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function WW(II, RI, sI, WI) {
      const {
        doc: QI,
        hackCss: TI,
        cache: eI
      } = WI;
      II.childNodes.length ? function(II, RI, sI, WI) {
        const QI = [];
        for (const lI of II.childNodes) lI.type === MI.Text && QI.push(lI);
        const TI = RI.split("/* rr_split */");
        for (; TI.length > 1 && TI.length > QI.length;) TI.splice(-2, 2, TI.slice(-2).join(""));
        let eI = "";
        sI && (eI = ys(TI.join(""), WI));
        let gI = 0,
          OI = -1;
        for (let MI = 0; MI < QI.length && MI !== TI.length; MI++) {
          const II = QI[MI];
          let RI = TI[MI];
          const WI = MI < TI.length - 1 ? TI[MI + 1] : null;
          if (sI && WI) {
            let II = gI,
              sI = WI.length;
            sI = Math.min(sI, 30);
            let QI = !1;
            for (; sI > 2; sI--) {
              const RI = WI.substring(0, sI),
                TI = eI.substring(gI).indexOf(RI);
              if (QI = -1 !== TI, QI) {
                II += TI;
                break
              }
            }
            QI || (II += RI.length), RI = eI.substring(gI, II), gI = II
          } else sI && (RI = eI.substring(gI)); - 1 !== OI && (RI = RI.substring(OI)), WI && (-1 !== OI || RI.endsWith("0p") && WI.startsWith("x")) && (OI = WI.indexOf("}"), -1 !== OI && (OI += 1, RI += WI.substring(0, OI))), II.textContent = RI
        }
      }(II, sI, TI, eI) : (TI && (sI = ys(sI, eI)), RI.appendChild(QI.createTextNode(sI)))
    }

    function QW(II, RI) {
      var sI;
      const {
        doc: WI,
        hackCss: QI,
        cache: TI
      } = RI;
      switch (II.type) {
        case MI.Document:
          return WI.implementation.createDocument(null, "", null);
        case MI.DocumentType:
          return WI.implementation.createDocumentType(II.name || "html", II.publicId, II.systemId);
        case MI.Element: {
          const QI = function(II) {
            let RI = Ps[II.tagName] ? Ps[II.tagName] : II.tagName;
            return "link" === RI && II.attributes._cssText && (RI = "style"), RI
          }(II);
          let TI;
          II.isSVG ? TI = WI.createElementNS("http://www.w3.org/2000/svg", QI) : (II.isCustom && (null == (sI = WI.defaultView) ? void 0 : sI.customElements) && !WI.defaultView.customElements.get(II.tagName) && WI.defaultView.customElements.define(II.tagName, class extends WI.defaultView.HTMLElement {}), TI = WI.createElement(QI));
          const gI = {};
          for (const sI in II.attributes) {
            if (!Object.prototype.hasOwnProperty.call(II.attributes, sI)) continue;
            let MI = II.attributes[sI];
            if (("option" !== QI || "selected" !== sI || !1 !== MI) && null !== MI)
              if (!0 === MI && (MI = ""), sI.startsWith("rr_")) gI[sI] = MI;
              else {
                if ("string" !== typeof MI);
                else {
                  if ("style" === QI && "_cssText" === sI) {
                    WW(II, TI, MI, RI);
                    continue
                  }
                  if ("textarea" === QI && "value" === sI) {
                    TI.appendChild(WI.createTextNode(MI)), II.childNodes = [];
                    continue
                  }
                }
                try {
                  if (II.isSVG && "xlink:href" === sI) TI.setAttributeNS("http://www.w3.org/1999/xlink", sI, MI.toString());
                  else if ("onload" === sI || "onclick" === sI || "onmouse" === sI.substring(0, 7)) TI.setAttribute("_" + sI, MI.toString());
                  else {
                    if ("meta" === QI && "Content-Security-Policy" === II.attributes["http-equiv"] && "content" === sI) {
                      TI.setAttribute("csp-content", MI.toString());
                      continue
                    }
                    "link" === QI && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === QI && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === ZI(II.attributes.href) || ("img" === QI && II.attributes.srcset && II.attributes.rr_dataURL ? TI.setAttribute("rrweb-original-srcset", II.attributes.srcset) : TI.setAttribute(sI, MI.toString()))
                  }
                } catch (eI) {}
              }
          }
          for (const RI in gI) {
            const sI = gI[RI];
            if ("canvas" === QI && "rr_dataURL" === RI) {
              const II = WI.createElement("img");
              II.onload = () => {
                const RI = TI.getContext("2d");
                RI && RI.drawImage(II, 0, 0, II.width, II.height)
              }, II.src = sI.toString(), TI.RRNodeType && (TI.rr_dataURL = sI.toString())
            } else if ("img" === QI && "rr_dataURL" === RI) {
              const RI = TI;
              RI.currentSrc.startsWith("data:") || (RI.setAttribute("rrweb-original-src", II.attributes.src), RI.src = sI.toString())
            }
            if ("rr_width" === RI) TI.style.setProperty("width", sI.toString());
            else if ("rr_height" === RI) TI.style.setProperty("height", sI.toString());
            else if ("rr_mediaCurrentTime" === RI && "number" === typeof sI) TI.currentTime = sI;
            else if ("rr_mediaState" === RI) switch (sI) {
              case "played":
                TI.play().catch((II => console.warn("media playback error", II)));
                break;
              case "paused":
                TI.pause()
            } else "rr_mediaPlaybackRate" === RI && "number" === typeof sI ? TI.playbackRate = sI : "rr_mediaMuted" === RI && "boolean" === typeof sI ? TI.muted = sI : "rr_mediaLoop" === RI && "boolean" === typeof sI ? TI.loop = sI : "rr_mediaVolume" === RI && "number" === typeof sI ? TI.volume = sI : "rr_open_mode" === RI && TI.setAttribute("rr_open_mode", sI)
          }
          if (II.isShadowHost)
            if (TI.shadowRoot)
              for (; TI.shadowRoot.firstChild;) TI.shadowRoot.removeChild(TI.shadowRoot.firstChild);
            else TI.attachShadow({
              mode: "open"
            });
          return "input" !== QI && "textarea" !== QI || TI.setAttribute("autocomplete", "off"), TI
        }
        case MI.Text:
          return II.isStyle && QI ? WI.createTextNode(ys(II.textContent, TI)) : WI.createTextNode(II.textContent);
        case MI.CDATA:
          return WI.createCDATASection(II.textContent);
        case MI.Comment:
          return WI.createComment(II.textContent);
        default:
          return null
      }
    }

    function TW(II, RI) {
      const {
        doc: sI,
        mirror: WI,
        skipChild: QI = !1,
        hackCss: TI = !0,
        afterAppend: eI,
        cache: gI
      } = RI;
      if (WI.has(II.id)) {
        const RI = WI.mTI(II.id),
          sI = WI.getMeta(RI);
        if (lI = II, (OI = sI) && lI && OI.type === lI.type && (OI.type === MI.Document ? OI.compatMode === lI.compatMode : OI.type === MI.DocumentType ? OI.name === lI.name && OI.publicId === lI.publicId && OI.systemId === lI.systemId : OI.type === MI.Comment || OI.type === MI.Text || OI.type === MI.CDATA ? OI.textContent === lI.textContent : OI.type === MI.Element && OI.tagName === lI.tagName && JSON.stringify(OI.attributes) === JSON.stringify(lI.attributes) && OI.isSVG === lI.isSVG && OI.needBlock === lI.needBlock)) return WI.mTI(II.id)
      }
      var OI, lI;
      let AI = QW(II, {
        doc: sI,
        hackCss: TI,
        cache: gI
      });
      if (!AI) return null;
      if (II.rootId && WI.mTI(II.rootId) !== sI && WI.replace(II.rootId, sI), II.type === MI.Document && (sI.close(), sI.open(), "BackCompat" === II.compatMode && II.childNodes && II.childNodes[0].type !== MI.DocumentType && (II.childNodes[0].type === MI.Element && "xmlns" in II.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === II.childNodes[0].attributes.xmlns ? sI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : sI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), AI = sI), WI.add(AI, II), (II.type === MI.Document || II.type === MI.Element) && !QI)
        for (const cI of II.childNodes) {
          const RI = TW(cI, {
            doc: sI,
            mirror: WI,
            skipChild: !1,
            hackCss: TI,
            afterAppend: eI,
            cache: gI
          });
          if (RI) {
            if (cI.isShadow && bI(AI) && AI.shadowRoot) AI.shadowRoot.appendChild(RI);
            else if (II.type === MI.Document && cI.type == MI.Element) {
              const II = RI;
              let sI = null;
              II.childNodes.forEach((II => {
                "BODY" === II.nodeName && (sI = II)
              })), sI ? (II.removeChild(sI), AI.appendChild(RI), II.appendChild(sI)) : AI.appendChild(RI)
            } else AI.appendChild(RI);
            eI && eI(RI, cI.id)
          } else console.warn("Failed to rebuild", cI)
        }
      return AI
    }

    function eW(II, RI) {
      sW(RI);
      const {
        doc: sI,
        onVisit: WI,
        hackCss: QI = !0,
        afterAppend: TI,
        cache: eI,
        mirror: gI = new vI
      } = RI, OI = TW(II, {
        doc: sI,
        mirror: gI,
        skipChild: !1,
        hackCss: QI,
        afterAppend: TI,
        cache: eI
      });
      return function(II, RI) {
        for (const WI of II.getIds()) II.has(WI) && (sI = II.mTI(WI), RI(sI));
        var sI
      }(gI, (II => {
        WI && WI(II),
          function(II, RI) {
            const sI = RI.getMeta(II);
            if ((null == sI ? void 0 : sI.type) !== MI.Element) return;
            const WI = II;
            for (const QI in sI.attributes) {
              if (!Object.prototype.hasOwnProperty.call(sI.attributes, QI) || !QI.startsWith("rr_")) continue;
              const II = sI.attributes[QI];
              "rr_scrollLeft" === QI && (WI.scrollLeft = II), "rr_scrollTop" === QI && (WI.scrollTop = II)
            }
          }(II, gI)
      })), OI
    }
    var gW = Object.defineProperty,
      MW = (II, RI, sI) => ((II, RI, sI) => RI in II ? gW(II, RI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: sI
      }) : II[RI] = sI)(II, "symbol" !== typeof RI ? RI + "" : RI, sI),
      OW = Object.defineProperty,
      lW = (II, RI, sI) => ((II, RI, sI) => RI in II ? OW(II, RI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: sI
      }) : II[RI] = sI)(II, "symbol" !== typeof RI ? RI + "" : RI, sI);
    Date.now().toString();
    let AW = class {
      constructor() {
        lW(this, "idNodeMap", new Map), lW(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var RI;
        if (!II) return -1;
        return (null == (RI = this.getMeta(II)) ? void 0 : RI.id) ?? -1
      }
      mTI(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const RI = this.getId(II);
        this.idNodeMap.delete(RI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, RI) {
        const sI = RI.id;
        this.idNodeMap.set(sI, II), this.nodeMetaMap.set(II, RI)
      }
      replace(II, RI) {
        const sI = this.mTI(II);
        if (sI) {
          const II = this.nodeMetaMap.get(sI);
          II && this.nodeMetaMap.set(RI, II)
        }
        this.idNodeMap.set(II, RI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function cW(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function zW(II) {
      if (II.__esModule) return II;
      var RI = II.default;
      if ("function" == typeof RI) {
        var sI = function II() {
          return this instanceof II ? Reflect.construct(RI, arguments, this.constructor) : RI.apply(this, arguments)
        };
        sI.prototype = RI.prototype
      } else sI = {};
      return Object.defineProperty(sI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(RI) {
        var WI = Object.getOwnPropertyDescriptor(II, RI);
        Object.defineProperty(sI, RI, WI.get ? WI : {
          enumerable: !0,
          get: function() {
            return II[RI]
          }
        })
      })), sI
    }
    var JW, qW = {
      exports: {}
    };

    function XW() {
      if (JW) return qW.exports;
      JW = 1;
      var II = String,
        RI = function() {
          return {
            isColorSupported: !1,
            reset: II,
            bold: II,
            dim: II,
            italic: II,
            underline: II,
            inverse: II,
            hidden: II,
            strikethrough: II,
            black: II,
            red: II,
            green: II,
            yellow: II,
            blue: II,
            magenta: II,
            cyan: II,
            white: II,
            gray: II,
            bgBlack: II,
            bgRed: II,
            bgGreen: II,
            bgYellow: II,
            bgBlue: II,
            bgMagenta: II,
            bgCyan: II,
            bgWhite: II
          }
        };
      return qW.exports = RI(), qW.exports.createColors = RI, qW.exports
    }
    const wW = zW(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var EW, kW;

    function bW() {
      if (kW) return EW;
      kW = 1;
      let II = XW(),
        RI = wW;
      class sI extends Error {
        constructor(II, RI, WI, QI, TI, eI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, TI && (this.file = TI), QI && (this.source = QI), eI && (this.plugin = eI), "undefined" !== typeof RI && "undefined" !== typeof WI && ("number" === typeof RI ? (this.line = RI, this.column = WI) : (this.line = RI.line, this.column = RI.column, this.endLine = WI.line, this.endColumn = WI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, sI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(sI) {
          if (!this.source) return "";
          let WI = this.source;
          null == sI && (sI = II.isColorSupported), RI && sI && (WI = RI(WI));
          let QI, TI, eI = WI.split(/\r?\n/),
            gI = Math.max(this.line - 3, 0),
            MI = Math.min(this.line + 2, eI.length),
            OI = String(MI).length;
          if (sI) {
            let {
              bold: RI,
              gray: sI,
              red: WI
            } = II.createColors(!0);
            QI = II => RI(WI(II)), TI = II => sI(II)
          } else QI = TI = II => II;
          return eI.slice(gI, MI).map(((II, RI) => {
            let sI = gI + 1 + RI,
              WI = " " + (" " + sI).slice(-OI) + " | ";
            if (sI === this.line) {
              let RI = TI(WI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return QI(">") + TI(WI) + II + "\n " + RI + QI("^")
            }
            return " " + TI(WI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return EW = sI, sI.default = sI, EW
    }
    var xW, SW, HW, pW, vW, KW, rW, dW, jW, nW, ZW, LW, CW, FW, iW, mW, VW, DW, BW, tW, fW, YW, UW, GW, uW, NW, aW, oW, PW, yW, hW, IQ, RQ, sQ, WQ, QQ, TQ, eQ, gQ, MQ, OQ, lQ, AQ, cQ, zQ, JQ, qQ, XQ, wQ, EQ, kQ, bQ, xQ, SQ = {};

    function HQ() {
      return xW || (xW = 1, SQ.isClean = Symbol("isClean"), SQ.my = Symbol("my")), SQ
    }

    function pQ() {
      if (HW) return SW;
      HW = 1;
      const II = {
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
      class RI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, RI) {
          let sI = "@" + II.name,
            WI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? sI += II.raws.afterName : WI && (sI += " "), II.nodes) this.block(II, sI + WI);
          else {
            let QI = (II.raws.between || "") + (RI ? ";" : "");
            this.builder(sI + WI + QI, II)
          }
        }
        beforeAfter(II, RI) {
          let sI;
          sI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === RI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let WI = II.parent,
            QI = 0;
          for (; WI && "root" !== WI.type;) QI += 1, WI = WI.parent;
          if (sI.includes("\n")) {
            let RI = this.raw(II, null, "indent");
            if (RI.length)
              for (let II = 0; II < QI; II++) sI += RI
          }
          return sI
        }
        block(II, RI) {
          let sI, WI = this.raw(II, "between", "beforeOpen");
          this.builder(RI + WI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), sI = this.raw(II, "after")) : sI = this.raw(II, "after", "emptyBody"), sI && this.builder(sI), this.builder("}", II, "end")
        }
        body(II) {
          let RI = II.nodes.length - 1;
          for (; RI > 0 && "comment" === II.nodes[RI].type;) RI -= 1;
          let sI = this.raw(II, "semicolon");
          for (let WI = 0; WI < II.nodes.length; WI++) {
            let QI = II.nodes[WI],
              TI = this.raw(QI, "before");
            TI && this.builder(TI), this.stringify(QI, RI !== WI || sI)
          }
        }
        comment(II) {
          let RI = this.raw(II, "left", "commentLeft"),
            sI = this.raw(II, "right", "commentRight");
          this.builder("/*" + RI + II.text + sI + "*/", II)
        }
        decl(II, RI) {
          let sI = this.raw(II, "between", "colon"),
            WI = II.prop + sI + this.rawValue(II, "value");
          II.important && (WI += II.raws.important || " !important"), RI && (WI += ";"), this.builder(WI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(RI, sI, WI) {
          let QI;
          if (WI || (WI = sI), sI && (QI = RI.raws[sI], "undefined" !== typeof QI)) return QI;
          let TI = RI.parent;
          if ("before" === WI) {
            if (!TI || "root" === TI.type && TI.first === RI) return "";
            if (TI && "document" === TI.type) return ""
          }
          if (!TI) return II[WI];
          let eI = RI.root();
          if (eI.rawCache || (eI.rawCache = {}), "undefined" !== typeof eI.rawCache[WI]) return eI.rawCache[WI];
          if ("before" === WI || "after" === WI) return this.beforeAfter(RI, WI);
          {
            let II = "raw" + ((gI = WI)[0].toUpperCase() + gI.slice(1));
            this[II] ? QI = this[II](eI, RI) : eI.walk((II => {
              if (QI = II.raws[sI], "undefined" !== typeof QI) return !1
            }))
          }
          var gI;
          return "undefined" === typeof QI && (QI = II[WI]), eI.rawCache[WI] = QI, QI
        }
        rawBeforeClose(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return RI = II.raws.after, RI.includes("\n") && (RI = RI.replace(/[^\n]+$/, "")), !1
          })), RI && (RI = RI.replace(/\S/g, "")), RI
        }
        rawBeforeComment(II, RI) {
          let sI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return sI = II.raws.before, sI.includes("\n") && (sI = sI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof sI ? sI = this.raw(RI, null, "beforeDecl") : sI && (sI = sI.replace(/\S/g, "")), sI
        }
        rawBeforeDecl(II, RI) {
          let sI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return sI = II.raws.before, sI.includes("\n") && (sI = sI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof sI ? sI = this.raw(RI, null, "beforeRule") : sI && (sI = sI.replace(/\S/g, "")), sI
        }
        rawBeforeOpen(II) {
          let RI;
          return II.walk((II => {
            if ("decl" !== II.type && (RI = II.raws.between, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawBeforeRule(II) {
          let RI;
          return II.walk((sI => {
            if (sI.nodes && (sI.parent !== II || II.first !== sI) && "undefined" !== typeof sI.raws.before) return RI = sI.raws.before, RI.includes("\n") && (RI = RI.replace(/[^\n]+$/, "")), !1
          })), RI && (RI = RI.replace(/\S/g, "")), RI
        }
        rawColon(II) {
          let RI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return RI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), RI
        }
        rawEmptyBody(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (RI = II.raws.after, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let RI;
          return II.walk((sI => {
            let WI = sI.parent;
            if (WI && WI !== II && WI.parent && WI.parent === II && "undefined" !== typeof sI.raws.before) {
              let II = sI.raws.before.split("\n");
              return RI = II[II.length - 1], RI = RI.replace(/\S/g, ""), !1
            }
          })), RI
        }
        rawSemicolon(II) {
          let RI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (RI = II.raws.semicolon, "undefined" !== typeof RI)) return !1
          })), RI
        }
        rawValue(II, RI) {
          let sI = II[RI],
            WI = II.raws[RI];
          return WI && WI.value === sI ? WI.raw : sI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, RI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, RI)
        }
      }
      return SW = RI, RI.default = RI, SW
    }

    function vQ() {
      if (vW) return pW;
      vW = 1;
      let II = pQ();

      function RI(RI, sI) {
        new II(sI).stringify(RI)
      }
      return pW = RI, RI.default = RI, pW
    }

    function KQ() {
      if (rW) return KW;
      rW = 1;
      let {
        isClean: II,
        my: RI
      } = HQ(), sI = bW(), WI = pQ(), QI = vQ();

      function TI(II, RI) {
        let sI = new II.constructor;
        for (let WI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, WI)) continue;
          if ("proxyCache" === WI) continue;
          let QI = II[WI],
            eI = typeof QI;
          "parent" === WI && "object" === eI ? RI && (sI[WI] = RI) : "source" === WI ? sI[WI] = QI : Array.isArray(QI) ? sI[WI] = QI.map((II => TI(II, sI))) : ("object" === eI && null !== QI && (QI = TI(QI)), sI[WI] = QI)
        }
        return sI
      }
      class eI {
        constructor() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[RI] = !0;
          for (let II in sI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let RI of sI[II]) "function" === typeof RI.clone ? this.append(RI.clone()) : this.append(RI)
            } else this[II] = sI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let RI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${RI.input.from}:${RI.start.line}:${RI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let RI in II) this[RI] = II[RI];
          return this
        }
        before(II) {
          return this.parent.insertBefore(this, II), this
        }
        cleanRaws(II) {
          delete this.raws.before, delete this.raws.after, II || delete this.raws.between
        }
        clone() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = TI(this);
          for (let sI in II) RI[sI] = II[sI];
          return RI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = this.clone(II);
          return this.parent.insertAfter(this, RI), RI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            RI = this.clone(II);
          return this.parent.insertBefore(this, RI), RI
        }
        error(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: sI,
              start: WI
            } = this.rangeBy(RI);
            return this.source.input.error(II, {
              column: WI.column,
              line: WI.line
            }, {
              column: sI.column,
              line: sI.line
            }, RI)
          }
          return new sI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, RI) => "proxyOf" === RI ? II : "root" === RI ? () => II.root().toProxy() : II[RI],
            set: (II, RI, sI) => (II[RI] === sI || (II[RI] = sI, "prop" !== RI && "value" !== RI && "name" !== RI && "params" !== RI && "important" !== RI && "text" !== RI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let RI = this;
            for (; RI = RI.parent;) RI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, RI) {
          let sI = this.source.start;
          if (II.index) sI = this.positionInside(II.index, RI);
          else if (II.word) {
            let WI = (RI = this.toString()).indexOf(II.word); - 1 !== WI && (sI = this.positionInside(WI, RI))
          }
          return sI
        }
        positionInside(II, RI) {
          let sI = RI || this.toString(),
            WI = this.source.start.column,
            QI = this.source.start.line;
          for (let TI = 0; TI < II; TI++) "\n" === sI[TI] ? (WI = 1, QI += 1) : WI += 1;
          return {
            column: WI,
            line: QI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let RI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            sI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: RI.column + 1,
              line: RI.line
            };
          if (II.word) {
            let WI = this.toString(),
              QI = WI.indexOf(II.word); - 1 !== QI && (RI = this.positionInside(QI, WI), sI = this.positionInside(QI + II.word.length, WI))
          } else II.start ? RI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (RI = this.positionInside(II.index)), II.end ? sI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? sI = this.positionInside(II.endIndex) : II.index && (sI = this.positionInside(II.index + 1));
          return (sI.line < RI.line || sI.line === RI.line && sI.column <= RI.column) && (sI = {
            column: RI.column + 1,
            line: RI.line
          }), {
            end: sI,
            start: RI
          }
        }
        raw(II, RI) {
          return (new WI).raw(this, II, RI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let WI = this,
              QI = !1;
            for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
            for (let II of RI) II === this ? QI = !0 : QI ? (this.parent.insertAfter(WI, II), WI = II) : this.parent.insertBefore(WI, II);
            QI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, RI) {
          let sI = {},
            WI = null == RI;
          RI = RI || new Map;
          let QI = 0;
          for (let TI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, TI)) continue;
            if ("parent" === TI || "proxyCache" === TI) continue;
            let II = this[TI];
            if (Array.isArray(II)) sI[TI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, RI) : II));
            else if ("object" === typeof II && II.toJSON) sI[TI] = II.toJSON(null, RI);
            else if ("source" === TI) {
              let WI = RI.get(II.input);
              null == WI && (WI = QI, RI.set(II.input, QI), QI++), sI[TI] = {
                end: II.end,
                inputId: WI,
                start: II.start
              }
            } else sI[TI] = II
          }
          return WI && (sI.inputs = [...RI.keys()].map((II => II.toJSON()))), sI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QI;
          II.stringify && (II = II.stringify);
          let RI = "";
          return II(this, (II => {
            RI += II
          })), RI
        }
        warn(II, RI, sI) {
          let WI = {
            node: this
          };
          for (let QI in sI) WI[QI] = sI[QI];
          return II.warn(RI, WI)
        }
        get proxyOf() {
          return this
        }
      }
      return KW = eI, eI.default = eI, KW
    }

    function rQ() {
      if (jW) return dW;
      jW = 1;
      let II = KQ();
      class RI extends II {
        constructor(II) {
          II && "undefined" !== typeof II.value && "string" !== typeof II.value && (II = {
            ...II,
            value: String(II.value)
          }), super(II), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return dW = RI, RI.default = RI, dW
    }

    function dQ() {
      if (ZW) return nW;
      ZW = 1;
      return nW = {
        nanoid: function() {
          let II = "",
            RI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; RI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let sI = "",
              WI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : RI;
            for (; WI--;) sI += II[Math.random() * II.length | 0];
            return sI
          }
        }
      }, nW
    }

    function jQ() {
      if (CW) return LW;
      CW = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wW, {
        existsSync: sI,
        readFileSync: WI
      } = wW, {
        dirname: QI,
        join: TI
      } = wW;
      class eI {
        constructor(II, RI) {
          if (!1 === RI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let sI = RI.map ? RI.map.prev : void 0,
            WI = this.loadMap(RI.from, sI);
          !this.mapFile && RI.from && (this.mapFile = RI.from), this.mapFile && (this.root = QI(this.mapFile)), WI && (this.text = WI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return RI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(RI, "base64").toString() : window.atob(RI);
          var RI;
          let sI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + sI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let RI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!RI) return;
          let sI = II.lastIndexOf(RI.pop()),
            WI = II.indexOf("*/", sI);
          sI > -1 && WI > -1 && (this.annotation = this.getAnnotationURL(II.substring(sI, WI)))
        }
        loadFile(II) {
          if (this.root = QI(II), sI(II)) return this.mapFile = II, WI(II, "utf-8").toString().trim()
        }
        loadMap(sI, WI) {
          if (!1 === WI) return !1;
          if (WI) {
            if ("string" === typeof WI) return WI;
            if ("function" !== typeof WI) {
              if (WI instanceof II) return RI.fromSourceMap(WI).toString();
              if (WI instanceof RI) return WI.toString();
              if (this.isMap(WI)) return JSON.stringify(WI);
              throw new Error("Unsupported previous source map format: " + WI.toString())
            } {
              let II = WI(sI);
              if (II) {
                let RI = this.loadFile(II);
                if (!RI) throw new Error("Unable to load previous source map: " + II.toString());
                return RI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return sI && (II = TI(QI(sI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, RI) {
          return !!II && II.substr(0, RI.length) === RI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return LW = eI, eI.default = eI, LW
    }

    function nQ() {
      if (iW) return FW;
      iW = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wW, {
        fileURLToPath: sI,
        pathToFileURL: WI
      } = wW, {
        isAbsolute: QI,
        resolve: TI
      } = wW, {
        nanoid: eI
      } = dQ(), gI = wW, MI = bW(), OI = jQ(), lI = Symbol("fromOffsetCache"), AI = Boolean(II && RI), cI = Boolean(TI && QI);
      class zI {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, RI.from && (!cI || /^\w+:\/\//.test(RI.from) || QI(RI.from) ? this.file = RI.from : this.file = TI(RI.from)), cI && AI) {
            let II = new OI(this.css, RI);
            if (II.text) {
              this.map = II;
              let RI = II.consumer().file;
              !this.file && RI && (this.file = this.mapResolve(RI))
            }
          }
          this.file || (this.id = "<input css " + eI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, RI, sI) {
          let QI, TI, eI, gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (RI && "object" === typeof RI) {
            let II = RI,
              WI = sI;
            if ("number" === typeof II.offset) {
              let WI = this.fromOffset(II.offset);
              RI = WI.line, sI = WI.col
            } else RI = II.line, sI = II.column;
            if ("number" === typeof WI.offset) {
              let II = this.fromOffset(WI.offset);
              TI = II.line, eI = II.col
            } else TI = WI.line, eI = WI.column
          } else if (!sI) {
            let II = this.fromOffset(RI);
            RI = II.line, sI = II.col
          }
          let OI = this.origin(RI, sI, TI, eI);
          return QI = OI ? new MI(II, void 0 === OI.endLine ? OI.line : {
            column: OI.column,
            line: OI.line
          }, void 0 === OI.endLine ? OI.column : {
            column: OI.endColumn,
            line: OI.endLine
          }, OI.source, OI.file, gI.plugin) : new MI(II, void 0 === TI ? RI : {
            column: sI,
            line: RI
          }, void 0 === TI ? sI : {
            column: eI,
            line: TI
          }, this.css, this.file, gI.plugin), QI.input = {
            column: sI,
            endColumn: eI,
            endLine: TI,
            line: RI,
            source: this.css
          }, this.file && (WI && (QI.input.url = WI(this.file).toString()), QI.input.file = this.file), QI
        }
        fromOffset(II) {
          let RI, sI;
          if (this[lI]) sI = this[lI];
          else {
            let II = this.css.split("\n");
            sI = new Array(II.length);
            let RI = 0;
            for (let WI = 0, QI = II.length; WI < QI; WI++) sI[WI] = RI, RI += II[WI].length + 1;
            this[lI] = sI
          }
          RI = sI[sI.length - 1];
          let WI = 0;
          if (II >= RI) WI = sI.length - 1;
          else {
            let RI, QI = sI.length - 2;
            for (; WI < QI;)
              if (RI = WI + (QI - WI >> 1), II < sI[RI]) QI = RI - 1;
              else {
                if (!(II >= sI[RI + 1])) {
                  WI = RI;
                  break
                }
                WI = RI + 1
              }
          }
          return {
            col: II - sI[WI] + 1,
            line: WI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : TI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, RI, TI, eI) {
          if (!this.map) return !1;
          let gI, MI, OI = this.map.consumer(),
            lI = OI.originalPositionFor({
              column: RI,
              line: II
            });
          if (!lI.source) return !1;
          "number" === typeof TI && (gI = OI.originalPositionFor({
            column: eI,
            line: TI
          })), MI = QI(lI.source) ? WI(lI.source) : new URL(lI.source, this.map.consumer().sourceRoot || WI(this.map.mapFile));
          let AI = {
            column: lI.column,
            endColumn: gI && gI.column,
            endLine: gI && gI.line,
            line: lI.line,
            url: MI.toString()
          };
          if ("file:" === MI.protocol) {
            if (!sI) throw new Error("file: protocol is not available in this PostCSS build");
            AI.file = sI(MI)
          }
          let cI = OI.sourceContentFor(lI.source);
          return cI && (AI.source = cI), AI
        }
        toJSON() {
          let II = {};
          for (let RI of ["hasBOM", "css", "file", "id"]) null != this[RI] && (II[RI] = this[RI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return FW = zI, zI.default = zI, gI && gI.registerInput && gI.registerInput(zI), FW
    }

    function ZQ() {
      if (VW) return mW;
      VW = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: RI
      } = wW, {
        dirname: sI,
        relative: WI,
        resolve: QI,
        sep: TI
      } = wW, {
        pathToFileURL: eI
      } = wW, gI = nQ(), MI = Boolean(II && RI), OI = Boolean(sI && QI && WI && TI);
      return mW = class {
        constructor(II, RI, sI, WI) {
          this.stringify = II, this.mapOpts = sI.map || {}, this.root = RI, this.opts = sI, this.css = WI, this.originalCSS = WI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let RI = "\n";
          this.css.includes("\r\n") && (RI = "\r\n"), this.css += RI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let RI of this.previous()) {
            let WI, QI = this.toUrl(this.path(RI.file)),
              TI = RI.root || sI(RI.file);
            !1 === this.mapOpts.sourcesContent ? (WI = new II(RI.text), WI.sourcesContent && (WI.sourcesContent = null)) : WI = RI.consumer(), this.map.applySourceMap(WI, QI, this.toUrl(this.path(TI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let RI = this.root.nodes.length - 1; RI >= 0; RI--) II = this.root.nodes[RI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(RI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), OI && MI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (RI => {
              II += RI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = RI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new RI({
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
          this.css = "", this.map = new RI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, sI, WI = 1,
            QI = 1,
            TI = "<no source>",
            eI = {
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
          this.stringify(this.root, ((RI, gI, MI) => {
            if (this.css += RI, gI && "end" !== MI && (eI.generated.line = WI, eI.generated.column = QI - 1, gI.source && gI.source.start ? (eI.source = this.sourcePath(gI), eI.original.line = gI.source.start.line, eI.original.column = gI.source.start.column - 1, this.map.addMapping(eI)) : (eI.source = TI, eI.original.line = 1, eI.original.column = 0, this.map.addMapping(eI))), II = RI.match(/\n/g), II ? (WI += II.length, sI = RI.lastIndexOf("\n"), QI = RI.length - sI) : QI += RI.length, gI && "start" !== MI) {
              let II = gI.parent || {
                raws: {}
              };
              ("decl" === gI.type || "atrule" === gI.type && !gI.nodes) && gI === II.last && !II.raws.semicolon || (gI.source && gI.source.end ? (eI.source = this.sourcePath(gI), eI.original.line = gI.source.end.line, eI.original.column = gI.source.end.column - 1, eI.generated.line = WI, eI.generated.column = QI - 2, this.map.addMapping(eI)) : (eI.source = TI, eI.original.line = 1, eI.original.column = 0, eI.generated.line = WI, eI.generated.column = QI - 1, this.map.addMapping(eI)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((II => II.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let II = this.mapOpts.annotation;
          return ("undefined" === typeof II || !0 === II) && (!this.previous().length || this.previous().some((II => II.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((II => II.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(II) {
          if (this.mapOpts.absolute) return II;
          if (60 === II.charCodeAt(0)) return II;
          if (/^\w+:\/\//.test(II)) return II;
          let RI = this.memoizedPaths.get(II);
          if (RI) return RI;
          let TI = this.opts.to ? sI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (TI = sI(QI(TI, this.mapOpts.annotation)));
          let eI = WI(TI, II);
          return this.memoizedPaths.set(II, eI), eI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let RI = II.source.input.map;
                this.previousMaps.includes(RI) || this.previousMaps.push(RI)
              }
            }));
            else {
              let II = new gI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((RI => {
            if (RI.source) {
              let sI = RI.source.input.from;
              if (sI && !II[sI]) {
                II[sI] = !0;
                let WI = this.usesFileUrls ? this.toFileUrl(sI) : this.toUrl(this.path(sI));
                this.map.setSourceContent(WI, RI.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let II = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(II, this.css)
          }
        }
        sourcePath(II) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(II.source.input.from) : this.toUrl(this.path(II.source.input.from))
        }
        toBase64(II) {
          return Buffer ? Buffer.from(II).toString("base64") : window.btoa(unescape(encodeURIComponent(II)))
        }
        toFileUrl(II) {
          let RI = this.memoizedFileURLs.get(II);
          if (RI) return RI;
          if (eI) {
            let RI = eI(II).toString();
            return this.memoizedFileURLs.set(II, RI), RI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let RI = this.memoizedURLs.get(II);
          if (RI) return RI;
          "\\" === TI && (II = II.replace(/\\/g, "/"));
          let sI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, sI), sI
        }
      }
    }

    function LQ() {
      if (BW) return DW;
      BW = 1;
      let II = KQ();
      class RI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return DW = RI, RI.default = RI, DW
    }

    function CQ() {
      if (fW) return tW;
      fW = 1;
      let II, RI, sI, WI, {
          isClean: QI,
          my: TI
        } = HQ(),
        eI = rQ(),
        gI = LQ(),
        MI = KQ();

      function OI(II) {
        return II.map((II => (II.nodes && (II.nodes = OI(II.nodes)), delete II.source, II)))
      }

      function lI(II) {
        if (II[QI] = !1, II.proxyOf.nodes)
          for (let RI of II.proxyOf.nodes) lI(RI)
      }
      class AI extends MI {
        append() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          for (let WI of RI) {
            let II = this.normalize(WI, this.last);
            for (let RI of II) this.proxyOf.nodes.push(RI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let RI of this.nodes) RI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let RI, sI, WI = this.getIterator();
          for (; this.indexes[WI] < this.proxyOf.nodes.length && (RI = this.indexes[WI], sI = II(this.proxyOf.nodes[RI], RI), !1 !== sI);) this.indexes[WI] += 1;
          return delete this.indexes[WI], sI
        }
        every(II) {
          return this.nodes.every(II)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let II = this.lastEach;
          return this.indexes[II] = 0, II
        }
        getProxyProcessor() {
          return {
            get: (II, RI) => "proxyOf" === RI ? II : II[RI] ? "each" === RI || "string" === typeof RI && RI.startsWith("walk") ? function() {
              for (var sI = arguments.length, WI = new Array(sI), QI = 0; QI < sI; QI++) WI[QI] = arguments[QI];
              return II[RI](...WI.map((II => "function" === typeof II ? (RI, sI) => II(RI.toProxy(), sI) : II)))
            } : "every" === RI || "some" === RI ? sI => II[RI]((function(II) {
              for (var RI = arguments.length, WI = new Array(RI > 1 ? RI - 1 : 0), QI = 1; QI < RI; QI++) WI[QI - 1] = arguments[QI];
              return sI(II.toProxy(), ...WI)
            })) : "root" === RI ? () => II.root().toProxy() : "nodes" === RI ? II.nodes.map((II => II.toProxy())) : "first" === RI || "last" === RI ? II[RI].toProxy() : II[RI] : II[RI],
            set: (II, RI, sI) => (II[RI] === sI || (II[RI] = sI, "name" !== RI && "params" !== RI && "selector" !== RI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, RI) {
          let sI, WI = this.index(II),
            QI = this.normalize(RI, this.proxyOf.nodes[WI]).reverse();
          WI = this.index(II);
          for (let TI of QI) this.proxyOf.nodes.splice(WI + 1, 0, TI);
          for (let TI in this.indexes) sI = this.indexes[TI], WI < sI && (this.indexes[TI] = sI + QI.length);
          return this.markDirty(), this
        }
        insertBefore(II, RI) {
          let sI, WI = this.index(II),
            QI = 0 === WI && "prepend",
            TI = this.normalize(RI, this.proxyOf.nodes[WI], QI).reverse();
          WI = this.index(II);
          for (let eI of TI) this.proxyOf.nodes.splice(WI, 0, eI);
          for (let eI in this.indexes) sI = this.indexes[eI], WI <= sI && (this.indexes[eI] = sI + TI.length);
          return this.markDirty(), this
        }
        normalize(WI, MI) {
          if ("string" === typeof WI) WI = OI(II(WI).nodes);
          else if ("undefined" === typeof WI) WI = [];
          else if (Array.isArray(WI)) {
            WI = WI.slice(0);
            for (let II of WI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === WI.type && "document" !== this.type) {
            WI = WI.nodes.slice(0);
            for (let II of WI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (WI.type) WI = [WI];
          else if (WI.prop) {
            if ("undefined" === typeof WI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof WI.value && (WI.value = String(WI.value)), WI = [new eI(WI)]
          } else if (WI.selector) WI = [new RI(WI)];
          else if (WI.name) WI = [new sI(WI)];
          else {
            if (!WI.text) throw new Error("Unknown node type in node creation");
            WI = [new gI(WI)]
          }
          return WI.map((II => (II[TI] || AI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[QI] && lI(II), "undefined" === typeof II.raws.before && MI && "undefined" !== typeof MI.raws.before && (II.raws.before = MI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          RI = RI.reverse();
          for (let WI of RI) {
            let II = this.normalize(WI, this.first, "prepend").reverse();
            for (let RI of II) this.proxyOf.nodes.unshift(RI);
            for (let RI in this.indexes) this.indexes[RI] = this.indexes[RI] + II.length
          }
          return this.markDirty(), this
        }
        push(II) {
          return II.parent = this, this.proxyOf.nodes.push(II), this
        }
        removeAll() {
          for (let II of this.proxyOf.nodes) II.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(II) {
          let RI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let sI in this.indexes) RI = this.indexes[sI], RI >= II && (this.indexes[sI] = RI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, RI, sI) {
          return sI || (sI = RI, RI = {}), this.walkDecls((WI => {
            RI.props && !RI.props.includes(WI.prop) || RI.fast && !WI.value.includes(RI.fast) || (WI.value = WI.value.replace(II, sI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((RI, sI) => {
            let WI;
            try {
              WI = II(RI, sI)
            } catch (QI) {
              throw RI.addToError(QI)
            }
            return !1 !== WI && RI.walk && (WI = RI.walk(II)), WI
          }))
        }
        walkAtRules(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("atrule" === sI.type && II.test(sI.name)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("atrule" === sI.type && sI.name === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("atrule" === II.type) return RI(II, sI)
          })))
        }
        walkComments(II) {
          return this.walk(((RI, sI) => {
            if ("comment" === RI.type) return II(RI, sI)
          }))
        }
        walkDecls(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("decl" === sI.type && II.test(sI.prop)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("decl" === sI.type && sI.prop === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("decl" === II.type) return RI(II, sI)
          })))
        }
        walkRules(II, RI) {
          return RI ? II instanceof RegExp ? this.walk(((sI, WI) => {
            if ("rule" === sI.type && II.test(sI.selector)) return RI(sI, WI)
          })) : this.walk(((sI, WI) => {
            if ("rule" === sI.type && sI.selector === II) return RI(sI, WI)
          })) : (RI = II, this.walk(((II, sI) => {
            if ("rule" === II.type) return RI(II, sI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return AI.registerParse = RI => {
        II = RI
      }, AI.registerRule = II => {
        RI = II
      }, AI.registerAtRule = II => {
        sI = II
      }, AI.registerRoot = II => {
        WI = II
      }, tW = AI, AI.default = AI, AI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, sI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, RI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, eI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, gI.prototype) : "root" === II.type && Object.setPrototypeOf(II, WI.prototype), II[TI] = !0, II.nodes && II.nodes.forEach((II => {
          AI.rebuild(II)
        }))
      }, tW
    }

    function FQ() {
      if (UW) return YW;
      UW = 1;
      let II, RI, sI = CQ();
      class WI extends sI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new RI, this, sI).stringify()
        }
      }
      return WI.registerLazyResult = RI => {
        II = RI
      }, WI.registerProcessor = II => {
        RI = II
      }, YW = WI, WI.default = WI, YW
    }

    function iQ() {
      if (uW) return GW;
      uW = 1;
      let II = {};
      return GW = function(RI) {
        II[RI] || (II[RI] = !0, "undefined" !== typeof console && console.warn && console.warn(RI))
      }
    }

    function mQ() {
      if (aW) return NW;
      aW = 1;
      class II {
        constructor(II) {
          let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, RI.node && RI.node.source) {
            let II = RI.node.rangeBy(RI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let sI in RI) this[sI] = RI[sI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return NW = II, II.default = II, NW
    }

    function VQ() {
      if (PW) return oW;
      PW = 1;
      let II = mQ();
      class RI {
        constructor(II, RI, sI) {
          this.processor = II, this.messages = [], this.root = RI, this.opts = sI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(RI) {
          let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          sI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (sI.plugin = this.lastPlugin.postcssPlugin);
          let WI = new II(RI, sI);
          return this.messages.push(WI), WI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return oW = RI, RI.default = RI, oW
    }

    function DQ() {
      if (RQ) return IQ;
      RQ = 1;
      let II = CQ();
      class RI extends II {
        constructor(II) {
          super(II), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return IQ = RI, RI.default = RI, II.registerAtRule(RI), IQ
    }

    function BQ() {
      if (WQ) return sQ;
      WQ = 1;
      let II, RI, sI = CQ();
      class WI extends sI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, RI, sI) {
          let WI = super.normalize(II);
          if (RI)
            if ("prepend" === sI) this.nodes.length > 1 ? RI.raws.before = this.nodes[1].raws.before : delete RI.raws.before;
            else if (this.first !== RI)
            for (let QI of WI) QI.raws.before = RI.raws.before;
          return WI
        }
        removeChild(II, RI) {
          let sI = this.index(II);
          return !RI && 0 === sI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[sI].raws.before), super.removeChild(II)
        }
        toResult() {
          let sI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new RI, this, sI).stringify()
        }
      }
      return WI.registerLazyResult = RI => {
        II = RI
      }, WI.registerProcessor = II => {
        RI = II
      }, sQ = WI, WI.default = WI, sI.registerRoot(WI), sQ
    }

    function tQ() {
      if (TQ) return QQ;
      TQ = 1;
      let II = {
        comma: RI => II.split(RI, [","], !0),
        space: RI => II.split(RI, [" ", "\n", "\t"]),
        split(II, RI, sI) {
          let WI = [],
            QI = "",
            TI = !1,
            eI = 0,
            gI = !1,
            MI = "",
            OI = !1;
          for (let lI of II) OI ? OI = !1 : "\\" === lI ? OI = !0 : gI ? lI === MI && (gI = !1) : '"' === lI || "'" === lI ? (gI = !0, MI = lI) : "(" === lI ? eI += 1 : ")" === lI ? eI > 0 && (eI -= 1) : 0 === eI && RI.includes(lI) && (TI = !0), TI ? ("" !== QI && WI.push(QI.trim()), QI = "", TI = !1) : QI += lI;
          return (sI || "" !== QI) && WI.push(QI.trim()), WI
        }
      };
      return QQ = II, II.default = II, QQ
    }

    function fQ() {
      if (gQ) return eQ;
      gQ = 1;
      let II = CQ(),
        RI = tQ();
      class sI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return RI.comma(this.selector)
        }
        set selectors(II) {
          let RI = this.selector ? this.selector.match(/,\s*/) : null,
            sI = RI ? RI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(sI)
        }
      }
      return eQ = sI, sI.default = sI, II.registerRule(sI), eQ
    }

    function YQ() {
      if (OQ) return MQ;
      OQ = 1;
      let II = rQ(),
        RI = function() {
          if (hW) return yW;
          hW = 1;
          const II = "'".charCodeAt(0),
            RI = '"'.charCodeAt(0),
            sI = "\\".charCodeAt(0),
            WI = "/".charCodeAt(0),
            QI = "\n".charCodeAt(0),
            TI = " ".charCodeAt(0),
            eI = "\f".charCodeAt(0),
            gI = "\t".charCodeAt(0),
            MI = "\r".charCodeAt(0),
            OI = "[".charCodeAt(0),
            lI = "]".charCodeAt(0),
            AI = "(".charCodeAt(0),
            cI = ")".charCodeAt(0),
            zI = "{".charCodeAt(0),
            JI = "}".charCodeAt(0),
            qI = ";".charCodeAt(0),
            XI = "*".charCodeAt(0),
            wI = ":".charCodeAt(0),
            EI = "@".charCodeAt(0),
            kI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            bI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            xI = /.[\r\n"'(/\\]/,
            SI = /[\da-f]/i;
          return yW = function(HI) {
            let pI, vI, KI, rI, dI, jI, nI, ZI, LI, CI, FI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              iI = HI.css.valueOf(),
              mI = FI.ignoreErrors,
              VI = iI.length,
              DI = 0,
              BI = [],
              tI = [];

            function fI(II) {
              throw HI.error("Unclosed " + II, DI)
            }
            return {
              back: function(II) {
                tI.push(II)
              },
              endOfFile: function() {
                return 0 === tI.length && DI >= VI
              },
              nextToken: function(HI) {
                if (tI.length) return tI.pop();
                if (DI >= VI) return;
                let FI = !!HI && HI.ignoreUnclosed;
                switch (pI = iI.charCodeAt(DI), pI) {
                  case QI:
                  case TI:
                  case gI:
                  case MI:
                  case eI:
                    vI = DI;
                    do {
                      vI += 1, pI = iI.charCodeAt(vI)
                    } while (pI === TI || pI === QI || pI === gI || pI === MI || pI === eI);
                    CI = ["space", iI.slice(DI, vI)], DI = vI - 1;
                    break;
                  case OI:
                  case lI:
                  case zI:
                  case JI:
                  case wI:
                  case qI:
                  case cI: {
                    let II = String.fromCharCode(pI);
                    CI = [II, II, DI];
                    break
                  }
                  case AI:
                    if (ZI = BI.length ? BI.pop()[1] : "", LI = iI.charCodeAt(DI + 1), "url" === ZI && LI !== II && LI !== RI && LI !== TI && LI !== QI && LI !== gI && LI !== eI && LI !== MI) {
                      vI = DI;
                      do {
                        if (jI = !1, vI = iI.indexOf(")", vI + 1), -1 === vI) {
                          if (mI || FI) {
                            vI = DI;
                            break
                          }
                          fI("bracket")
                        }
                        for (nI = vI; iI.charCodeAt(nI - 1) === sI;) nI -= 1, jI = !jI
                      } while (jI);
                      CI = ["brackets", iI.slice(DI, vI + 1), DI, vI], DI = vI
                    } else vI = iI.indexOf(")", DI + 1), rI = iI.slice(DI, vI + 1), -1 === vI || xI.test(rI) ? CI = ["(", "(", DI] : (CI = ["brackets", rI, DI, vI], DI = vI);
                    break;
                  case II:
                  case RI:
                    KI = pI === II ? "'" : '"', vI = DI;
                    do {
                      if (jI = !1, vI = iI.indexOf(KI, vI + 1), -1 === vI) {
                        if (mI || FI) {
                          vI = DI + 1;
                          break
                        }
                        fI("string")
                      }
                      for (nI = vI; iI.charCodeAt(nI - 1) === sI;) nI -= 1, jI = !jI
                    } while (jI);
                    CI = ["string", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  case EI:
                    kI.lastIndex = DI + 1, kI.test(iI), vI = 0 === kI.lastIndex ? iI.length - 1 : kI.lastIndex - 2, CI = ["at-word", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  case sI:
                    for (vI = DI, dI = !0; iI.charCodeAt(vI + 1) === sI;) vI += 1, dI = !dI;
                    if (pI = iI.charCodeAt(vI + 1), dI && pI !== WI && pI !== TI && pI !== QI && pI !== gI && pI !== MI && pI !== eI && (vI += 1, SI.test(iI.charAt(vI)))) {
                      for (; SI.test(iI.charAt(vI + 1));) vI += 1;
                      iI.charCodeAt(vI + 1) === TI && (vI += 1)
                    }
                    CI = ["word", iI.slice(DI, vI + 1), DI, vI], DI = vI;
                    break;
                  default:
                    pI === WI && iI.charCodeAt(DI + 1) === XI ? (vI = iI.indexOf("*/", DI + 2) + 1, 0 === vI && (mI || FI ? vI = iI.length : fI("comment")), CI = ["comment", iI.slice(DI, vI + 1), DI, vI], DI = vI) : (bI.lastIndex = DI + 1, bI.test(iI), vI = 0 === bI.lastIndex ? iI.length - 1 : bI.lastIndex - 2, CI = ["word", iI.slice(DI, vI + 1), DI, vI], BI.push(CI), DI = vI)
                }
                return DI++, CI
              },
              position: function() {
                return DI
              }
            }
          }, yW
        }(),
        sI = LQ(),
        WI = DQ(),
        QI = BQ(),
        TI = fQ();
      const eI = {
        empty: !0,
        space: !0
      };
      return MQ = class {
        constructor(II) {
          this.input = II, this.root = new QI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let RI, sI, QI, TI = new WI;
          TI.name = II[1].slice(1), "" === TI.name && this.unnamedAtrule(TI, II), this.init(TI, II[2]);
          let eI = !1,
            gI = !1,
            MI = [],
            OI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (RI = (II = this.tokenizer.nextToken())[0], "(" === RI || "[" === RI ? OI.push("(" === RI ? ")" : "]") : "{" === RI && OI.length > 0 ? OI.push("}") : RI === OI[OI.length - 1] && OI.pop(), 0 === OI.length) {
              if (";" === RI) {
                TI.source.end = this.Fk(II[2]), TI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === RI) {
                gI = !0;
                break
              }
              if ("}" === RI) {
                if (MI.length > 0) {
                  for (QI = MI.length - 1, sI = MI[QI]; sI && "space" === sI[0];) sI = MI[--QI];
                  sI && (TI.source.end = this.Fk(sI[3] || sI[2]), TI.source.end.offset++)
                }
                this.end(II);
                break
              }
              MI.push(II)
            } else MI.push(II);
            if (this.tokenizer.endOfFile()) {
              eI = !0;
              break
            }
          }
          TI.raws.between = this.spacesAndCommentsFromEnd(MI), MI.length ? (TI.raws.afterName = this.spacesAndCommentsFromStart(MI), this.raw(TI, "params", MI), eI && (II = MI[MI.length - 1], TI.source.end = this.Fk(II[3] || II[2]), TI.source.end.offset++, this.spaces = TI.raws.between, TI.raws.between = "")) : (TI.raws.afterName = "", TI.params = ""), gI && (TI.nodes = [], this.current = TI)
        }
        checkMissedSemicolon(II) {
          let RI = this.colon(II);
          if (!1 === RI) return;
          let sI, WI = 0;
          for (let QI = RI - 1; QI >= 0 && (sI = II[QI], "space" === sI[0] || (WI += 1, 2 !== WI)); QI--);
          throw this.input.error("Missed semicolon", "word" === sI[0] ? sI[3] + 1 : sI[2])
        }
        colon(II) {
          let RI, sI, WI, QI = 0;
          for (let [TI, eI] of II.entries()) {
            if (RI = eI, sI = RI[0], "(" === sI && (QI += 1), ")" === sI && (QI -= 1), 0 === QI && ":" === sI) {
              if (WI) {
                if ("word" === WI[0] && "progid" === WI[1]) continue;
                return TI
              }
              this.doubleColon(RI)
            }
            WI = RI
          }
          return !1
        }
        comment(II) {
          let RI = new sI;
          this.init(RI, II[2]), RI.source.end = this.Fk(II[3] || II[2]), RI.source.end.offset++;
          let WI = II[1].slice(2, -2);
          if (/^\s*$/.test(WI)) RI.text = "", RI.raws.left = WI, RI.raws.right = "";
          else {
            let II = WI.match(/^(\s*)([^]*\S)(\s*)$/);
            RI.text = II[2], RI.raws.left = II[1], RI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = RI(this.input)
        }
        decl(RI, sI) {
          let WI = new II;
          this.init(WI, RI[0][2]);
          let QI, TI = RI[RI.length - 1];
          for (";" === TI[0] && (this.semicolon = !0, RI.pop()), WI.source.end = this.Fk(TI[3] || TI[2] || function(II) {
              for (let RI = II.length - 1; RI >= 0; RI--) {
                let sI = II[RI],
                  WI = sI[3] || sI[2];
                if (WI) return WI
              }
            }(RI)), WI.source.end.offset++;
            "word" !== RI[0][0];) 1 === RI.length && this.unknownWord(RI), WI.raws.before += RI.shift()[1];
          for (WI.source.start = this.Fk(RI[0][2]), WI.prop = ""; RI.length;) {
            let II = RI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            WI.prop += RI.shift()[1]
          }
          for (WI.raws.between = ""; RI.length;) {
            if (QI = RI.shift(), ":" === QI[0]) {
              WI.raws.between += QI[1];
              break
            }
            "word" === QI[0] && /\w/.test(QI[1]) && this.unknownWord([QI]), WI.raws.between += QI[1]
          }
          "_" !== WI.prop[0] && "*" !== WI.prop[0] || (WI.raws.before += WI.prop[0], WI.prop = WI.prop.slice(1));
          let eI, gI = [];
          for (; RI.length && (eI = RI[0][0], "space" === eI || "comment" === eI);) gI.push(RI.shift());
          this.precheckMissedSemicolon(RI);
          for (let II = RI.length - 1; II >= 0; II--) {
            if (QI = RI[II], "!important" === QI[1].toLowerCase()) {
              WI.important = !0;
              let sI = this.stringFrom(RI, II);
              sI = this.spacesFromEnd(RI) + sI, " !important" !== sI && (WI.raws.important = sI);
              break
            }
            if ("important" === QI[1].toLowerCase()) {
              let sI = RI.slice(0),
                QI = "";
              for (let RI = II; RI > 0; RI--) {
                let II = sI[RI][0];
                if (0 === QI.trim().indexOf("!") && "space" !== II) break;
                QI = sI.pop()[1] + QI
              }
              0 === QI.trim().indexOf("!") && (WI.important = !0, WI.raws.important = QI, RI = sI)
            }
            if ("space" !== QI[0] && "comment" !== QI[0]) break
          }
          RI.some((II => "space" !== II[0] && "comment" !== II[0])) && (WI.raws.between += gI.map((II => II[1])).join(""), gI = []), this.raw(WI, "value", gI.concat(RI), sI), WI.value.includes(":") && !sI && this.checkMissedSemicolon(RI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let RI = new TI;
          this.init(RI, II[2]), RI.selector = "", RI.raws.between = "", this.current = RI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Fk(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Fk(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Fk(II) {
          let RI = this.input.fromOffset(II);
          return {
            column: RI.col,
            line: RI.line,
            offset: II
          }
        }
        init(II, RI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.Fk(RI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let RI = !1,
            sI = null,
            WI = !1,
            QI = null,
            TI = [],
            eI = II[1].startsWith("--"),
            gI = [],
            MI = II;
          for (; MI;) {
            if (sI = MI[0], gI.push(MI), "(" === sI || "[" === sI) QI || (QI = MI), TI.push("(" === sI ? ")" : "]");
            else if (eI && WI && "{" === sI) QI || (QI = MI), TI.push("}");
            else if (0 === TI.length) {
              if (";" === sI) {
                if (WI) return void this.decl(gI, eI);
                break
              }
              if ("{" === sI) return void this.rule(gI);
              if ("}" === sI) {
                this.tokenizer.back(gI.pop()), RI = !0;
                break
              }
              ":" === sI && (WI = !0)
            } else sI === TI[TI.length - 1] && (TI.pop(), 0 === TI.length && (QI = null));
            MI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (RI = !0), TI.length > 0 && this.unclosedBracket(QI), RI && WI) {
            if (!eI)
              for (; gI.length && (MI = gI[gI.length - 1][0], "space" === MI || "comment" === MI);) this.tokenizer.back(gI.pop());
            this.decl(gI, eI)
          } else this.unknownWord(gI)
        }
        parse() {
          let II;
          for (; !this.tokenizer.endOfFile();) switch (II = this.tokenizer.nextToken(), II[0]) {
            case "space":
              this.spaces += II[1];
              break;
            case ";":
              this.freeSemicolon(II);
              break;
            case "}":
              this.end(II);
              break;
            case "comment":
              this.comment(II);
              break;
            case "at-word":
              this.atrule(II);
              break;
            case "{":
              this.emptyRule(II);
              break;
            default:
              this.other(II)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(II, RI, sI, WI) {
          let QI, TI, gI, MI, OI = sI.length,
            lI = "",
            AI = !0;
          for (let cI = 0; cI < OI; cI += 1) QI = sI[cI], TI = QI[0], "space" !== TI || cI !== OI - 1 || WI ? "comment" === TI ? (MI = sI[cI - 1] ? sI[cI - 1][0] : "empty", gI = sI[cI + 1] ? sI[cI + 1][0] : "empty", eI[MI] || eI[gI] || "," === lI.slice(-1) ? AI = !1 : lI += QI[1]) : lI += QI[1] : AI = !1;
          if (!AI) {
            let WI = sI.reduce(((II, RI) => II + RI[1]), "");
            II.raws[RI] = {
              raw: WI,
              value: lI
            }
          }
          II[RI] = lI
        }
        rule(II) {
          II.pop();
          let RI = new TI;
          this.init(RI, II[0][2]), RI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(RI, "selector", II), this.current = RI
        }
        spacesAndCommentsFromEnd(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[II.length - 1][0], "space" === RI || "comment" === RI);) sI = II.pop()[1] + sI;
          return sI
        }
        spacesAndCommentsFromStart(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[0][0], "space" === RI || "comment" === RI);) sI += II.shift()[1];
          return sI
        }
        spacesFromEnd(II) {
          let RI, sI = "";
          for (; II.length && (RI = II[II.length - 1][0], "space" === RI);) sI = II.pop()[1] + sI;
          return sI
        }
        stringFrom(II, RI) {
          let sI = "";
          for (let WI = RI; WI < II.length; WI++) sI += II[WI][1];
          return II.splice(RI, II.length - RI), sI
        }
        unclosedBlock() {
          let II = this.current.source.start;
          throw this.input.error("Unclosed block", II.line, II.column)
        }
        unclosedBracket(II) {
          throw this.input.error("Unclosed bracket", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unexpectedClose(II) {
          throw this.input.error("Unexpected }", {
            offset: II[2]
          }, {
            offset: II[2] + 1
          })
        }
        unknownWord(II) {
          throw this.input.error("Unknown word", {
            offset: II[0][2]
          }, {
            offset: II[0][2] + II[0][1].length
          })
        }
        unnamedAtrule(II, RI) {
          throw this.input.error("At-rule without name", {
            offset: RI[2]
          }, {
            offset: RI[2] + RI[1].length
          })
        }
      }
    }

    function UQ() {
      if (AQ) return lQ;
      AQ = 1;
      let II = CQ(),
        RI = YQ(),
        sI = nQ();

      function WI(II, WI) {
        let QI = new sI(II, WI),
          TI = new RI(QI);
        try {
          TI.parse()
        } catch (eI) {
          throw eI
        }
        return TI.root
      }
      return lQ = WI, WI.default = WI, II.registerParse(WI), lQ
    }

    function GQ() {
      if (zQ) return cQ;
      zQ = 1;
      let {
        isClean: II,
        my: RI
      } = HQ(), sI = ZQ(), WI = vQ(), QI = CQ(), TI = FQ(), eI = (iQ(), VQ()), gI = UQ(), MI = BQ();
      const OI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        lI = {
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
        AI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function cI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function zI(II) {
        let RI = !1,
          sI = OI[II.type];
        return "decl" === II.type ? RI = II.prop.toLowerCase() : "atrule" === II.type && (RI = II.name.toLowerCase()), RI && II.append ? [sI, sI + "-" + RI, 0, sI + "Exit", sI + "Exit-" + RI] : RI ? [sI, sI + "-" + RI, sI + "Exit", sI + "Exit-" + RI] : II.append ? [sI, 0, sI + "Exit"] : [sI, sI + "Exit"]
      }

      function JI(II) {
        let RI;
        return RI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : zI(II), {
          eventIndex: 0,
          events: RI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function qI(RI) {
        return RI[II] = !1, RI.nodes && RI.nodes.forEach((II => qI(II))), RI
      }
      let XI = {};
      class wI {
        constructor(II, sI, WI) {
          let TI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof sI || null === sI || "root" !== sI.type && "document" !== sI.type)
            if (sI instanceof wI || sI instanceof eI) TI = qI(sI.root), sI.map && ("undefined" === typeof WI.map && (WI.map = {}), WI.map.inline || (WI.map.inline = !1), WI.map.prev = sI.map);
            else {
              let II = gI;
              WI.syntax && (II = WI.syntax.parse), WI.parser && (II = WI.parser), II.parse && (II = II.parse);
              try {
                TI = II(sI, WI)
              } catch (MI) {
                this.processed = !0, this.error = MI
              }
              TI && !TI[RI] && QI.rebuild(TI)
            }
          else TI = qI(sI);
          this.result = new eI(II, TI, WI), this.helpers = {
            ...XI,
            postcss: XI,
            result: this.result
          }, this.plugins = this.processor.plugins.map((II => "object" === typeof II && II.prepare ? {
            ...II,
            ...II.prepare(this.result)
          } : II))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (II) {
          return this.async().catch(II)
        } finally(II) {
          return this.async().then(II, II)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(II, RI) {
          let sI = this.result.lastPlugin;
          try {
            RI && RI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? sI.postcssVersion : (II.plugin = sI.postcssPlugin, II.setMessage())
          } catch (WI) {
            console && console.error && console.error(WI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, RI, sI) => {
            this.listeners[RI] || (this.listeners[RI] = []), this.listeners[RI].push([II, sI])
          };
          for (let RI of this.plugins)
            if ("object" === typeof RI)
              for (let sI in RI) {
                if (!lI[sI] && /^[A-Z]/.test(sI)) throw new Error(`Unknown event ${sI} in ${RI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!AI[sI])
                  if ("object" === typeof RI[sI])
                    for (let WI in RI[sI]) II(RI, "*" === WI ? sI : sI + "-" + WI.toLowerCase(), RI[sI][WI]);
                  else "function" === typeof RI[sI] && II(RI, sI, RI[sI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let sI = this.plugins[II],
              WI = this.runOnRoot(sI);
            if (cI(WI)) try {
              await WI
            } catch (RI) {
              throw this.handleError(RI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RI = this.result.root;
            for (; !RI[II];) {
              RI[II] = !0;
              let WI = [JI(RI)];
              for (; WI.length > 0;) {
                let II = this.visitTick(WI);
                if (cI(II)) try {
                  await II
                } catch (sI) {
                  let II = WI[WI.length - 1].node;
                  throw this.handleError(sI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, WI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === RI.type) {
                    let II = RI.nodes.map((II => WI(II, this.helpers)));
                    await Promise.all(II)
                  } else await WI(RI, this.helpers)
                } catch (sI) {
                  throw this.handleError(sI)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(II) {
          this.result.lastPlugin = II;
          try {
            if ("object" === typeof II && II.Once) {
              if ("document" === this.result.root.type) {
                let RI = this.result.root.nodes.map((RI => II.Once(RI, this.helpers)));
                return cI(RI[0]) ? Promise.all(RI) : RI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (RI) {
            throw this.handleError(RI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            RI = WI;
          II.syntax && (RI = II.syntax.stringify), II.stringifier && (RI = II.stringifier), RI.stringify && (RI = RI.stringify);
          let QI = new sI(RI, this.result.root, this.result.opts).generate();
          return this.result.css = QI[0], this.result.map = QI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (cI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let RI = this.result.root;
            for (; !RI[II];) RI[II] = !0, this.walkSync(RI);
            if (this.listeners.OnceExit)
              if ("document" === RI.type)
                for (let II of RI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, RI)
          }
          return this.result
        }
        then(II, RI) {
          return this.async().then(II, RI)
        }
        toString() {
          return this.css
        }
        visitSync(II, RI) {
          for (let [WI, QI] of II) {
            let II;
            this.result.lastPlugin = WI;
            try {
              II = QI(RI, this.helpers)
            } catch (sI) {
              throw this.handleError(sI, RI.proxyOf)
            }
            if ("root" !== RI.type && "document" !== RI.type && !RI.parent) return !0;
            if (cI(II)) throw this.getAsyncError()
          }
        }
        visitTick(RI) {
          let sI = RI[RI.length - 1],
            {
              node: WI,
              visitors: QI
            } = sI;
          if ("root" !== WI.type && "document" !== WI.type && !WI.parent) return void RI.pop();
          if (QI.length > 0 && sI.visitorIndex < QI.length) {
            let [II, RI] = QI[sI.visitorIndex];
            sI.visitorIndex += 1, sI.visitorIndex === QI.length && (sI.visitors = [], sI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return RI(WI.toProxy(), this.helpers)
            } catch (eI) {
              throw this.handleError(eI, WI)
            }
          }
          if (0 !== sI.iterator) {
            let QI, TI = sI.iterator;
            for (; QI = WI.nodes[WI.indexes[TI]];)
              if (WI.indexes[TI] += 1, !QI[II]) return QI[II] = !0, void RI.push(JI(QI));
            sI.iterator = 0, delete WI.indexes[TI]
          }
          let TI = sI.events;
          for (; sI.eventIndex < TI.length;) {
            let RI = TI[sI.eventIndex];
            if (sI.eventIndex += 1, 0 === RI) return void(WI.nodes && WI.nodes.length && (WI[II] = !0, sI.iterator = WI.getIterator()));
            if (this.listeners[RI]) return void(sI.visitors = this.listeners[RI])
          }
          RI.pop()
        }
        walkSync(RI) {
          RI[II] = !0;
          let sI = zI(RI);
          for (let WI of sI)
            if (0 === WI) RI.nodes && RI.each((RI => {
              RI[II] || this.walkSync(RI)
            }));
            else {
              let II = this.listeners[WI];
              if (II && this.visitSync(II, RI.toProxy())) return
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
      return wI.registerPostcss = II => {
        XI = II
      }, cQ = wI, wI.default = wI, MI.registerLazyResult(wI), TI.registerLazyResult(wI), cQ
    }

    function uQ() {
      if (wQ) return XQ;
      wQ = 1;
      let II = function() {
          if (qQ) return JQ;
          qQ = 1;
          let II = ZQ(),
            RI = vQ(),
            sI = (iQ(), UQ());
          const WI = VQ();
          class QI {
            constructor(sI, QI, TI) {
              let eI;
              QI = QI.toString(), this.stringified = !1, this._processor = sI, this._css = QI, this._opts = TI, this._map = void 0;
              let gI = RI;
              this.result = new WI(this._processor, eI, this._opts), this.result.css = QI;
              let MI = this;
              Object.defineProperty(this.result, "root", {
                get: () => MI.root
              });
              let OI = new II(gI, eI, this._opts, QI);
              if (OI.isMap()) {
                let [II, RI] = OI.generate();
                II && (this.result.css = II), RI && (this.result.map = RI)
              } else OI.clearAnnotation(), this.result.css = OI.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (II) {
              return this.async().catch(II)
            } finally(II) {
              return this.async().then(II, II)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(II, RI) {
              return this.async().then(II, RI)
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
              let II, RI = sI;
              try {
                II = RI(this._css, this._opts)
              } catch (WI) {
                this.error = WI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return JQ = QI, QI.default = QI, JQ
        }(),
        RI = GQ(),
        sI = FQ(),
        WI = BQ();
      class QI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let RI = [];
          for (let sI of II)
            if (!0 === sI.postcss ? sI = sI() : sI.postcss && (sI = sI.postcss), "object" === typeof sI && Array.isArray(sI.plugins)) RI = RI.concat(sI.plugins);
            else if ("object" === typeof sI && sI.postcssPlugin) RI.push(sI);
          else if ("function" === typeof sI) RI.push(sI);
          else {
            if ("object" !== typeof sI || !sI.parse && !sI.stringify) throw new Error(sI + " is not a PostCSS plugin")
          }
          return RI
        }
        process(sI) {
          let WI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || WI.parser || WI.stringifier || WI.syntax ? new RI(this, sI, WI) : new II(this, sI, WI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return XQ = QI, QI.default = QI, WI.registerProcessor(QI), sI.registerProcessor(QI), XQ
    }
    const NQ = cW(function() {
      if (xQ) return bQ;
      xQ = 1;
      let II = bW(),
        RI = rQ(),
        sI = GQ(),
        WI = CQ(),
        QI = uQ(),
        TI = vQ(),
        eI = function() {
          if (kQ) return EQ;
          kQ = 1;
          let II = rQ(),
            RI = jQ(),
            sI = LQ(),
            WI = DQ(),
            QI = nQ(),
            TI = BQ(),
            eI = fQ();

          function gI(MI, OI) {
            if (Array.isArray(MI)) return MI.map((II => gI(II)));
            let {
              inputs: lI,
              ...AI
            } = MI;
            if (lI) {
              OI = [];
              for (let II of lI) {
                let sI = {
                  ...II,
                  __proto__: QI.prototype
                };
                sI.map && (sI.map = {
                  ...sI.map,
                  __proto__: RI.prototype
                }), OI.push(sI)
              }
            }
            if (AI.nodes && (AI.nodes = MI.nodes.map((II => gI(II, OI)))), AI.source) {
              let {
                inputId: II,
                ...RI
              } = AI.source;
              AI.source = RI, null != II && (AI.source.input = OI[II])
            }
            if ("root" === AI.type) return new TI(AI);
            if ("decl" === AI.type) return new II(AI);
            if ("rule" === AI.type) return new eI(AI);
            if ("comment" === AI.type) return new sI(AI);
            if ("atrule" === AI.type) return new WI(AI);
            throw new Error("Unknown node type: " + MI.type)
          }
          return EQ = gI, gI.default = gI, EQ
        }(),
        gI = FQ(),
        MI = mQ(),
        OI = LQ(),
        lI = DQ(),
        AI = VQ(),
        cI = nQ(),
        zI = UQ(),
        JI = tQ(),
        qI = fQ(),
        XI = BQ(),
        wI = KQ();

      function EI() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        return 1 === RI.length && Array.isArray(RI[0]) && (RI = RI[0]), new QI(RI)
      }
      return EI.plugin = function(II, RI) {
        let sI, WI = !1;

        function TI() {
          console && console.warn && !WI && (WI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(II + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let sI = RI(...arguments);
          return sI.postcssPlugin = II, sI.postcssVersion = (new QI).version, sI
        }
        return Object.defineProperty(TI, "postcss", {
          get: () => (sI || (sI = TI()), sI)
        }), TI.process = function(II, RI, sI) {
          return EI([TI(sI)]).process(II, RI)
        }, TI
      }, EI.stringify = TI, EI.parse = zI, EI.fromJSON = eI, EI.list = JI, EI.comment = II => new OI(II), EI.atRule = II => new lI(II), EI.decl = II => new RI(II), EI.rule = II => new qI(II), EI.root = II => new XI(II), EI.document = II => new gI(II), EI.CssSyntaxError = II, EI.Declaration = RI, EI.iN = WI, EI.Processor = QI, EI.Document = gI, EI.Comment = OI, EI.Warning = MI, EI.AtRule = lI, EI.Result = AI, EI.Input = cI, EI.Rule = qI, EI.Root = XI, EI.Node = wI, sI.registerPostcss(EI), bQ = EI, EI.default = EI, bQ
    }());
    NQ.stringify, NQ.fromJSON, NQ.plugin, NQ.parse, NQ.list, NQ.document, NQ.comment, NQ.atRule, NQ.rule, NQ.decl, NQ.root, NQ.CssSyntaxError, NQ.Declaration, NQ.iN, NQ.Processor, NQ.Document, NQ.Comment, NQ.Warning, NQ.AtRule, NQ.Result, NQ.Input, NQ.Rule, NQ.Root, NQ.Node;
    var aQ = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(aQ || {});

    function oQ(II) {
      const RI = [];
      for (const sI in II) {
        const WI = II[sI];
        if ("string" !== typeof WI) continue;
        const QI = RT(sI);
        RI.push(`${QI}: ${WI};`)
      }
      return RI.join(" ")
    }
    const PQ = /-([a-z])/g,
      yQ = /^--[a-zA-Z0-9-]+$/,
      hQ = II => yQ.test(II) ? II : II.replace(PQ, ((II, RI) => RI ? RI.toUpperCase() : "")),
      IT = /\B([A-Z])/g,
      RT = II => II.replace(IT, "-$1").toLowerCase();
    class sT {
      constructor() {
        MW(this, "parentElement", null), MW(this, "parentNode", null), MW(this, "ownerDocument"), MW(this, "firstChild", null), MW(this, "lastChild", null), MW(this, "previousSibling", null), MW(this, "nextSibling", null), MW(this, "ELEMENT_NODE", 1), MW(this, "TEXT_NODE", 3), MW(this, "nodeType"), MW(this, "nodeName"), MW(this, "RRNodeType")
      }
      get childNodes() {
        const II = [];
        let RI = this.firstChild;
        for (; RI;) II.push(RI), RI = RI.nextSibling;
        return II
      }
      contains(II) {
        if (!(II instanceof sT)) return !1;
        if (II.ownerDocument !== this.ownerDocument) return !1;
        if (II === this) return !0;
        for (; II.parentNode;) {
          if (II.parentNode === this) return !0;
          II = II.parentNode
        }
        return !1
      }
      appendChild(II) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(II, RI) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(II) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class WT extends sT {
      constructor() {
        for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
        super(RI), MW(this, "nodeType", 9), MW(this, "nodeName", "#document"), MW(this, "compatMode", "CSS1Compat"), MW(this, "RRNodeType", aQ.Document), MW(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((II => II.RRNodeType === aQ.Element && "HTML" === II.tagName)) || null
      }
      get body() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === aQ.Element && "BODY" === II.tagName))) || null
      }
      get head() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === aQ.Element && "HEAD" === II.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(II) {
        const RI = II.RRNodeType;
        if ((RI === aQ.Element || RI === aQ.DocumentType) && this.childNodes.some((II => II.RRNodeType === RI))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${RI===aQ.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const sI = cT(this, II);
        return sI.parentElement = null, sI
      }
      insertBefore(II, RI) {
        const sI = II.RRNodeType;
        if ((sI === aQ.Element || sI === aQ.DocumentType) && this.childNodes.some((II => II.RRNodeType === sI))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${sI===aQ.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const WI = zT(this, II, RI);
        return WI.parentElement = null, WI
      }
      removeChild(II) {
        return JT(this, II)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(II) {
        let RI;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === II ? RI = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === II && (RI = "-//W3C//DTD HTML 4.0 Transitional//EN"), RI) {
          const II = this.createDocumentType("html", RI, "");
          this.open(), this.appendChild(II)
        }
      }
      createDocument(II, RI, sI) {
        return new WT
      }
      createDocumentType(II, RI, sI) {
        const WI = new QT(II, RI, sI);
        return WI.ownerDocument = this, WI
      }
      createElement(II) {
        const RI = new TT(II);
        return RI.ownerDocument = this, RI
      }
      createElementNS(II, RI) {
        return this.createElement(RI)
      }
      createTextNode(II) {
        const RI = new MT(II);
        return RI.ownerDocument = this, RI
      }
      createComment(II) {
        const RI = new OT(II);
        return RI.ownerDocument = this, RI
      }
      createCDATASection(II) {
        const RI = new lT(II);
        return RI.ownerDocument = this, RI
      }
      toString() {
        return "RRDocument"
      }
    }
    class QT extends sT {
      constructor(II, RI, sI) {
        super(), MW(this, "nodeType", 10), MW(this, "RRNodeType", aQ.DocumentType), MW(this, "name"), MW(this, "publicId"), MW(this, "systemId"), MW(this, "textContent", null), this.name = II, this.publicId = RI, this.systemId = sI, this.nodeName = II
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class TT extends sT {
      constructor(II) {
        super(), MW(this, "nodeType", 1), MW(this, "RRNodeType", aQ.Element), MW(this, "tagName"), MW(this, "attributes", {}), MW(this, "shadowRoot", null), MW(this, "scrollLeft"), MW(this, "scrollTop"), this.tagName = II.toUpperCase(), this.nodeName = II.toUpperCase()
      }
      get textContent() {
        let II = "";
        return this.childNodes.forEach((RI => II += RI.textContent)), II
      }
      set textContent(II) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(II))
      }
      get classList() {
        return new AT(this.attributes.class, (II => {
          this.attributes.class = II
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const II = this.attributes.style ? function(II) {
            const RI = {},
              sI = /:(.+)/;
            return II.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(II) {
              if (II) {
                const WI = II.split(sI);
                WI.length > 1 && (RI[hQ(WI[0].trim())] = WI[1].trim())
              }
            })), RI
          }(this.attributes.style) : {},
          RI = /\B([A-Z])/g;
        return II.setProperty = (sI, WI, QI) => {
          if (RI.test(sI)) return;
          const TI = hQ(sI);
          WI ? II[TI] = WI : delete II[TI], "important" === QI && (II[TI] += " !important"), this.attributes.style = oQ(II)
        }, II.removeProperty = sI => {
          if (RI.test(sI)) return "";
          const WI = hQ(sI),
            QI = II[WI] || "";
          return delete II[WI], this.attributes.style = oQ(II), QI
        }, II
      }
      getAttribute(II) {
        return void 0 === this.attributes[II] ? null : this.attributes[II]
      }
      setAttribute(II, RI) {
        this.attributes[II] = RI
      }
      setAttributeNS(II, RI, sI) {
        this.setAttribute(RI, sI)
      }
      removeAttribute(II) {
        delete this.attributes[II]
      }
      appendChild(II) {
        return cT(this, II)
      }
      insertBefore(II, RI) {
        return zT(this, II, RI)
      }
      removeChild(II) {
        return JT(this, II)
      }
      attachShadow(II) {
        const RI = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = RI, RI
      }
      dispatchEvent(II) {
        return !0
      }
      toString() {
        let II = "";
        for (const RI in this.attributes) II += `${RI}="${this.attributes[RI]}" `;
        return `${this.tagName} ${II}`
      }
    }
    class eT extends TT {
      constructor() {
        super(...arguments), MW(this, "currentTime"), MW(this, "volume"), MW(this, "paused"), MW(this, "muted"), MW(this, "playbackRate"), MW(this, "loop")
      }
      attachShadow(II) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class gT extends TT {
      constructor() {
        super(...arguments), MW(this, "tagName", "DIALOG"), MW(this, "nodeName", "DIALOG")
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
    class MT extends sT {
      constructor(II) {
        super(), MW(this, "nodeType", 3), MW(this, "nodeName", "#text"), MW(this, "RRNodeType", aQ.Text), MW(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class OT extends sT {
      constructor(II) {
        super(), MW(this, "nodeType", 8), MW(this, "nodeName", "#comment"), MW(this, "RRNodeType", aQ.Comment), MW(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class lT extends sT {
      constructor(II) {
        super(), MW(this, "nodeName", "#cdata-section"), MW(this, "nodeType", 4), MW(this, "RRNodeType", aQ.CDATA), MW(this, "data"), this.data = II
      }
      get textContent() {
        return this.data
      }
      set textContent(II) {
        this.data = II
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class AT {
      constructor(II, RI) {
        var sI = this;
        if (MW(this, "onChange"), MW(this, "classes", []), MW(this, "add", (function() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            for (const QI of RI) {
              const II = String(QI);
              sI.classes.indexOf(II) >= 0 || sI.classes.push(II)
            }
            sI.onChange && sI.onChange(sI.classes.join(" "))
          })), MW(this, "remove", (function() {
            for (var II = arguments.length, RI = new Array(II), WI = 0; WI < II; WI++) RI[WI] = arguments[WI];
            sI.classes = sI.classes.filter((II => -1 === RI.indexOf(II))), sI.onChange && sI.onChange(sI.classes.join(" "))
          })), II) {
          const RI = II.trim().split(/\s+/);
          this.classes.push(...RI)
        }
        this.onChange = RI
      }
    }

    function cT(II, RI) {
      return RI.parentNode && RI.parentNode.removeChild(RI), II.lastChild ? (II.lastChild.nextSibling = RI, RI.previousSibling = II.lastChild) : (II.firstChild = RI, RI.previousSibling = null), II.lastChild = RI, RI.nextSibling = null, RI.parentNode = II, RI.parentElement = II, RI.ownerDocument = II.ownerDocument, RI
    }

    function zT(II, RI, sI) {
      if (!sI) return cT(II, RI);
      if (sI.parentNode !== II) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return RI === sI || (RI.parentNode && RI.parentNode.removeChild(RI), RI.previousSibling = sI.previousSibling, sI.previousSibling = RI, RI.nextSibling = sI, RI.previousSibling ? RI.previousSibling.nextSibling = RI : II.firstChild = RI, RI.parentElement = II, RI.parentNode = II, RI.ownerDocument = II.ownerDocument), RI
    }

    function JT(II, RI) {
      if (RI.parentNode !== II) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return RI.previousSibling ? RI.previousSibling.nextSibling = RI.nextSibling : II.firstChild = RI.nextSibling, RI.nextSibling ? RI.nextSibling.previousSibling = RI.previousSibling : II.lastChild = RI.previousSibling, RI.previousSibling = null, RI.nextSibling = null, RI.parentElement = null, RI.parentNode = null, RI
    }
    var qT = (II => (II[II.PLACEHOLDER = 0] = "PLACEHOLDER", II[II.ELEMENT_NODE = 1] = "ELEMENT_NODE", II[II.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", II[II.TEXT_NODE = 3] = "TEXT_NODE", II[II.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", II[II.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", II[II.ENTITY_NODE = 6] = "ENTITY_NODE", II[II.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", II[II.COMMENT_NODE = 8] = "COMMENT_NODE", II[II.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", II[II.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", II[II.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", II))(qT || {});
    const XT = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      wT = {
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
    let ET = null;

    function kT(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RI.mirror || RI.ownerDocument.mirror;
      II = function(II, RI, sI, WI) {
          var QI;
          sI.afterAppend && !ET && (ET = new WeakSet, setTimeout((() => {
            ET = null
          }), 0));
          if (!ST(II, RI)) {
            const TI = xT(RI, sI.mirror, WI);
            null == (QI = II.parentNode) || QI.replaceChild(TI, II), II = TI
          }
          switch (RI.RRNodeType) {
            case aQ.Document:
              if (!HT(II, RI, sI.mirror, WI)) {
                const QI = WI.getMeta(RI);
                QI && (sI.mirror.removeNodeFromMap(II), II.close(), II.open(), sI.mirror.add(II, QI), null == ET || ET.add(II))
              }
              break;
            case aQ.Element: {
              const QI = II,
                TI = RI;
              switch (TI.tagName) {
                case "IFRAME": {
                  const QI = II.contentDocument;
                  if (!QI) break;
                  kT(QI, RI.contentDocument, sI, WI);
                  break
                }
              }
              TI.shadowRoot && (QI.shadowRoot || QI.attachShadow({
                  mode: "open"
                }), bT(QI.shadowRoot, TI.shadowRoot, sI, WI)),
                function(II, RI, sI) {
                  const WI = II.attributes,
                    QI = RI.attributes;
                  for (const eI in QI) {
                    const WI = QI[eI],
                      gI = sI.getMeta(RI);
                    if ((null == gI ? void 0 : gI.isSVG) && XT[eI]) II.setAttributeNS(XT[eI], eI, WI);
                    else if ("CANVAS" === RI.tagName && "rr_dataURL" === eI) {
                      const RI = document.createElement("img");
                      RI.src = WI, RI.onload = () => {
                        const sI = II.getContext("2d");
                        sI && sI.drawImage(RI, 0, 0, RI.width, RI.height)
                      }
                    } else {
                      if ("IFRAME" === RI.tagName && "srcdoc" === eI) continue;
                      try {
                        II.setAttribute(eI, WI)
                      } catch (TI) {
                        console.warn(TI)
                      }
                    }
                  }
                  for (const {
                      name: eI
                    }
                    of Array.from(WI)) eI in QI || II.removeAttribute(eI);
                  RI.scrollLeft && (II.scrollLeft = RI.scrollLeft), RI.scrollTop && (II.scrollTop = RI.scrollTop)
                }(QI, TI, WI);
              break
            }
          }
          return II
        }(II, RI, sI, WI), bT(II, RI, sI, WI),
        function(II, RI, sI) {
          var WI;
          switch (RI.RRNodeType) {
            case aQ.Document: {
              const II = RI.scrollData;
              II && sI.applyScroll(II, !0);
              break
            }
            case aQ.Element: {
              const WI = II,
                TI = RI;
              switch (TI.scrollData && sI.applyScroll(TI.scrollData, !0), TI.inputData && sI.applyInput(TI.inputData), TI.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const RI = II,
                    sI = TI;
                  void 0 !== sI.paused && (sI.paused ? RI.pause() : RI.play()), void 0 !== sI.muted && (RI.muted = sI.muted), void 0 !== sI.volume && (RI.volume = sI.volume), void 0 !== sI.currentTime && (RI.currentTime = sI.currentTime), void 0 !== sI.playbackRate && (RI.playbackRate = sI.playbackRate), void 0 !== sI.loop && (RI.loop = sI.loop);
                  break
                }
                case "CANVAS": {
                  const QI = RI;
                  if (null !== QI.rr_dataURL) {
                    const II = document.createElement("img");
                    II.onload = () => {
                      const RI = WI.getContext("2d");
                      RI && RI.drawImage(II, 0, 0, II.width, II.height)
                    }, II.src = QI.rr_dataURL
                  }
                  QI.canvasMutations.forEach((RI => sI.applyCanvas(RI.event, RI.mutation, II)));
                  break
                }
                case "STYLE": {
                  const II = WI.sheet;
                  II && RI.rules.forEach((RI => sI.applyStyleSheetMutation(RI, II)));
                  break
                }
                case "DIALOG": {
                  const II = WI,
                    RI = TI,
                    sI = II.open,
                    eI = II.matches("dialog:modal"),
                    gI = RI.open,
                    MI = RI.isModal,
                    OI = eI !== MI,
                    lI = sI !== gI;
                  if ((OI || sI && lI) && II.close(), gI && (lI || OI)) try {
                    MI ? II.showModal() : II.show()
                  } catch (QI) {
                    console.warn(QI)
                  }
                  break
                }
              }
              break
            }
            case aQ.Text:
            case aQ.Comment:
            case aQ.CDATA:
              II.textContent !== RI.data && (II.textContent = RI.data)
          }(null == ET ? void 0 : ET.has(II)) && (ET.delete(II), null == (WI = sI.afterAppend) || WI.call(sI, II, sI.mirror.getId(II)))
        }(II, RI, sI)
    }

    function bT(II, RI, sI, WI) {
      const QI = Array.from(II.childNodes),
        TI = RI.childNodes;
      if (0 === QI.length && 0 === TI.length) return;
      let eI, gI, MI = 0,
        OI = QI.length - 1,
        lI = 0,
        AI = TI.length - 1,
        cI = QI[MI],
        zI = QI[OI],
        JI = TI[lI],
        qI = TI[AI];
      for (; MI <= OI && lI <= AI;)
        if (void 0 === cI) cI = QI[++MI];
        else if (void 0 === zI) zI = QI[--OI];
      else if (HT(cI, JI, sI.mirror, WI)) cI = QI[++MI], JI = TI[++lI];
      else if (HT(zI, qI, sI.mirror, WI)) zI = QI[--OI], qI = TI[--AI];
      else if (HT(cI, qI, sI.mirror, WI)) {
        try {
          II.insertBefore(cI, zI.nextSibling)
        } catch (EI) {
          console.warn(EI)
        }
        cI = QI[++MI], qI = TI[--AI]
      } else if (HT(zI, JI, sI.mirror, WI)) {
        try {
          II.insertBefore(zI, cI)
        } catch (EI) {
          console.warn(EI)
        }
        zI = QI[--OI], JI = TI[++lI]
      } else {
        if (!eI) {
          eI = {};
          for (let II = MI; II <= OI; II++) {
            const RI = QI[II];
            RI && sI.mirror.hasNode(RI) && (eI[sI.mirror.getId(RI)] = II)
          }
        }
        gI = eI[WI.getId(JI)];
        const RI = QI[gI];
        if (void 0 !== gI && RI && HT(RI, JI, sI.mirror, WI)) {
          try {
            II.insertBefore(RI, cI)
          } catch (EI) {
            console.warn(EI)
          }
          QI[gI] = void 0
        } else {
          const RI = xT(JI, sI.mirror, WI);
          "#document" === II.nodeName && cI && (RI.nodeType === RI.DOCUMENT_TYPE_NODE && cI.nodeType === cI.DOCUMENT_TYPE_NODE || RI.nodeType === RI.ELEMENT_NODE && cI.nodeType === cI.ELEMENT_NODE) && (II.removeChild(cI), sI.mirror.removeNodeFromMap(cI), cI = QI[++MI]);
          try {
            II.insertBefore(RI, cI || null)
          } catch (EI) {
            console.warn(EI)
          }
        }
        JI = TI[++lI]
      }
      if (MI > OI) {
        const RI = TI[AI + 1];
        let QI = null;
        for (RI && (QI = sI.mirror.mTI(WI.getId(RI))); lI <= AI; ++lI) {
          const RI = xT(TI[lI], sI.mirror, WI);
          try {
            II.insertBefore(RI, QI)
          } catch (EI) {
            console.warn(EI)
          }
        }
      } else if (lI > AI)
        for (; MI <= OI; MI++) {
          const RI = QI[MI];
          if (RI && RI.parentNode === II) try {
            II.removeChild(RI), sI.mirror.removeNodeFromMap(RI)
          } catch (EI) {
            console.warn(EI)
          }
        }
      let XI = II.firstChild,
        wI = RI.firstChild;
      for (; null !== XI && null !== wI;) kT(XI, wI, sI, WI), XI = XI.nextSibling, wI = wI.nextSibling
    }

    function xT(II, RI, sI) {
      const WI = sI.getId(II),
        QI = sI.getMeta(II);
      let TI = null;
      if (WI > -1 && (TI = RI.mTI(WI)), null !== TI && ST(TI, II)) return TI;
      switch (II.RRNodeType) {
        case aQ.Document:
          TI = new Document;
          break;
        case aQ.DocumentType:
          TI = document.implementation.createDocumentType(II.name, II.publicId, II.systemId);
          break;
        case aQ.Element: {
          let RI = II.tagName.toLowerCase();
          RI = wT[RI] || RI, TI = QI && "isSVG" in QI && (null == QI ? void 0 : QI.isSVG) ? document.createElementNS(XT.svg, RI) : document.createElement(II.tagName);
          break
        }
        case aQ.Text:
          TI = document.createTextNode(II.data);
          break;
        case aQ.Comment:
          TI = document.createComment(II.data);
          break;
        case aQ.CDATA:
          TI = document.createCDATASection(II.data)
      }
      QI && RI.add(TI, {
        ...QI
      });
      try {
        null == ET || ET.add(TI)
      } catch (eI) {}
      return TI
    }

    function ST(II, RI) {
      return II.nodeType === RI.nodeType && (II.nodeType !== II.ELEMENT_NODE || II.tagName.toUpperCase() === RI.tagName)
    }

    function HT(II, RI, sI, WI) {
      const QI = sI.getId(II),
        TI = WI.getId(RI);
      return -1 !== QI && QI === TI && ST(II, RI)
    }
    class pT extends WT {
      constructor(II) {
        super(), MW(this, "UNSERIALIZED_STARTING_ID", -2), MW(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), MW(this, "mirror", new VT), MW(this, "scrollData", null), II && (this.mirror = II)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(II, RI, sI) {
        return new pT
      }
      createDocumentType(II, RI, sI) {
        const WI = new vT(II, RI, sI);
        return WI.ownerDocument = this, WI
      }
      createElement(II) {
        const RI = II.toUpperCase();
        let sI;
        switch (RI) {
          case "AUDIO":
          case "VIDEO":
            sI = new rT(RI);
            break;
          case "IFRAME":
            sI = new ZT(RI, this.mirror);
            break;
          case "CANVAS":
            sI = new jT(RI);
            break;
          case "STYLE":
            sI = new nT(RI);
            break;
          case "DIALOG":
            sI = new dT(RI);
            break;
          default:
            sI = new KT(RI)
        }
        return sI.ownerDocument = this, sI
      }
      createComment(II) {
        const RI = new CT(II);
        return RI.ownerDocument = this, RI
      }
      createCDATASection(II) {
        const RI = new FT(II);
        return RI.ownerDocument = this, RI
      }
      createTextNode(II) {
        const RI = new LT(II);
        return RI.ownerDocument = this, RI
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const vT = QT;
    class KT extends TT {
      constructor() {
        super(...arguments), MW(this, "inputData", null), MW(this, "scrollData", null)
      }
    }
    class rT extends eT {}
    class dT extends gT {}
    class jT extends KT {
      constructor() {
        super(...arguments), MW(this, "rr_dataURL", null), MW(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class nT extends KT {
      constructor() {
        super(...arguments), MW(this, "rules", [])
      }
    }
    class ZT extends KT {
      constructor(II, RI) {
        super(II), MW(this, "contentDocument", new pT), this.contentDocument.mirror = RI
      }
    }
    const LT = MT,
      CT = OT,
      FT = lT;

    function iT(II, RI, sI, WI) {
      let QI;
      switch (II.nodeType) {
        case qT.DOCUMENT_NODE:
          WI && "IFRAME" === WI.nodeName ? QI = WI.contentDocument : (QI = RI, QI.compatMode = II.compatMode);
          break;
        case qT.DOCUMENT_TYPE_NODE: {
          const sI = II;
          QI = RI.createDocumentType(sI.name, sI.publicId, sI.systemId);
          break
        }
        case qT.ELEMENT_NODE: {
          const sI = II,
            WI = (TI = sI) instanceof HTMLFormElement ? "FORM" : TI.tagName.toUpperCase();
          QI = RI.createElement(WI);
          const eI = QI;
          for (const {
              name: II,
              value: RI
            }
            of Array.from(sI.attributes)) eI.attributes[II] = RI;
          sI.scrollLeft && (eI.scrollLeft = sI.scrollLeft), sI.scrollTop && (eI.scrollTop = sI.scrollTop);
          break
        }
        case qT.TEXT_NODE:
          QI = RI.createTextNode(II.textContent || "");
          break;
        case qT.CDATA_SECTION_NODE:
          QI = RI.createCDATASection(II.data);
          break;
        case qT.COMMENT_NODE:
          QI = RI.createComment(II.textContent || "");
          break;
        case qT.DOCUMENT_FRAGMENT_NODE:
          QI = WI.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var TI;
      let eI = sI.getMeta(II);
      return RI instanceof pT && (eI || (eI = DT(QI, RI.unserializedId), sI.add(II, eI)), RI.mirror.add(QI, {
        ...eI
      })), QI
    }

    function mT(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new AW,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new pT;
      return function II(WI, QI) {
        const TI = iT(WI, sI, RI, QI);
        if (null !== TI)
          if ("IFRAME" !== (null == QI ? void 0 : QI.nodeName) && WI.nodeType !== qT.DOCUMENT_FRAGMENT_NODE && (null == QI || QI.appendChild(TI), TI.parentNode = QI, TI.parentElement = QI), "IFRAME" === WI.nodeName) {
            const RI = WI.contentDocument;
            RI && II(RI, TI)
          } else WI.nodeType !== qT.DOCUMENT_NODE && WI.nodeType !== qT.ELEMENT_NODE && WI.nodeType !== qT.DOCUMENT_FRAGMENT_NODE || (WI.nodeType === qT.ELEMENT_NODE && WI.shadowRoot && II(WI.shadowRoot, TI), WI.childNodes.forEach((RI => II(RI, TI))))
      }(II, null), sI
    }
    class VT {
      constructor() {
        MW(this, "idNodeMap", new Map), MW(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var RI;
        if (!II) return -1;
        return (null == (RI = this.getMeta(II)) ? void 0 : RI.id) ?? -1
      }
      mTI(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const RI = this.getId(II);
        this.idNodeMap.delete(RI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, RI) {
        const sI = RI.id;
        this.idNodeMap.set(sI, II), this.nodeMetaMap.set(II, RI)
      }
      replace(II, RI) {
        const sI = this.mTI(II);
        if (sI) {
          const II = this.nodeMetaMap.get(sI);
          II && this.nodeMetaMap.set(RI, II)
        }
        this.idNodeMap.set(II, RI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function DT(II, RI) {
      switch (II.RRNodeType) {
        case aQ.Document:
          return {
            id: RI, type: II.RRNodeType, childNodes: []
          };
        case aQ.DocumentType: {
          const sI = II;
          return {
            id: RI,
            type: II.RRNodeType,
            name: sI.name,
            publicId: sI.publicId,
            systemId: sI.systemId
          }
        }
        case aQ.Element:
          return {
            id: RI, type: II.RRNodeType, tagName: II.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case aQ.Text:
        case aQ.Comment:
          return {
            id: RI, type: II.RRNodeType, textContent: II.textContent || ""
          };
        case aQ.CDATA:
          return {
            id: RI, type: II.RRNodeType, textContent: ""
          }
      }
    }
    const BT = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      tT = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      fT = {},
      YT = {};

    function UT(II) {
      if (fT[II]) return fT[II];
      const RI = globalThis[II],
        sI = RI.prototype,
        WI = II in BT ? BT[II] : void 0,
        QI = Boolean(WI && WI.every((II => {
          var RI, WI;
          return Boolean(null == (WI = null == (RI = Object.getOwnPropertyDescriptor(sI, II)) ? void 0 : RI.get) ? void 0 : WI.toString().includes("[native code]"))
        }))),
        TI = II in tT ? tT[II] : void 0,
        eI = Boolean(TI && TI.every((II => {
          var RI;
          return "function" === typeof sI[II] && (null == (RI = sI[II]) ? void 0 : RI.toString().includes("[native code]"))
        })));
      if (QI && eI && !globalThis.Zone) return fT[II] = RI.prototype, RI.prototype;
      try {
        const WI = document.createElement("iframe");
        WI.style.display = "none", document.body.appendChild(WI);
        const QI = WI.contentWindow;
        if (!QI) return RI.prototype;
        const TI = QI[II].prototype;
        if (!TI) return WI.remove(), sI;
        const eI = navigator.userAgent;
        return eI.includes("Safari") && !eI.includes("Chrome") ? (WI.classList.add("rr-block"), WI.setAttribute("__rrwebUntaintedMutationObserver", ""), YT[II] = () => WI.remove()) : WI.remove(), fT[II] = TI
      } catch {
        return sI
      }
    }
    const GT = {};

    function uT(II, RI, sI) {
      var WI, QI;
      const TI = null == (WI = GT[II]) ? void 0 : WI[sI];
      if (TI) return TI.call(RI);
      const eI = UT(II),
        gI = null == (QI = Object.getOwnPropertyDescriptor(eI, sI)) ? void 0 : QI.get;
      return gI ? ((GT[II] || (GT[II] = {}))[sI] = gI, gI.call(RI)) : RI[sI]
    }
    const NT = {};

    function aT(II, RI, sI) {
      const WI = `${II}.${String(sI)}`;
      if (NT[WI]) return NT[WI].bind(RI);
      const QI = UT(II)[sI];
      return "function" !== typeof QI ? RI[sI] : (NT[WI] = QI, QI.bind(RI))
    }

    function oT() {
      return [UT("MutationObserver").constructor, YT.MutationObserver ?? (() => {})]
    }
    let PT = Date.now;

    function yT(II, RI, sI) {
      try {
        if (!(RI in II)) return () => {};
        const WI = II[RI],
          QI = sI(WI);
        return "function" === typeof QI && (QI.prototype = QI.prototype || {}, Object.defineProperties(QI, {
          __rrweb_original__: {
            enumerable: !1,
            value: WI
          }
        })), II[RI] = QI, () => {
          II[RI] = WI
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (PT = () => (new Date).getTime());
    const hT = {
      ownerDocument: function(II) {
        return uT("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return uT("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return uT("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return uT("Node", II, "parentElement")
      },
      textContent: function(II) {
        return uT("Node", II, "textContent")
      },
      firstChild: function(II) {
        return uT("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return uT("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return uT("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return uT("Node", II, "previousSibling")
      },
      contains: function(II, RI) {
        return aT("Node", II, "contains")(RI)
      },
      getRootNode: function(II) {
        return aT("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? uT("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? uT("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, RI) {
        return uT("Element", II, "querySelector")(RI)
      },
      querySelectorAll: function(II, RI) {
        return uT("Element", II, "querySelectorAll")(RI)
      },
      nowTimestamp: PT,
      mutationObserverCtor: oT,
      patch: yT
    };

    function Ie(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const WI = {
        capture: !0,
        passive: !0
      };
      return sI.addEventListener(II, RI, WI), () => sI.removeEventListener(II, RI, WI)
    }
    const Re = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let se = {
      map: {},
      getId: () => (console.error(Re), -1),
      mTI: () => (console.error(Re), null),
      removeNodeFromMap() {
        console.error(Re)
      },
      has: () => (console.error(Re), !1),
      reset() {
        console.error(Re)
      }
    };

    function We(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        WI = null,
        QI = 0;
      return function() {
        for (var TI = arguments.length, eI = new Array(TI), gI = 0; gI < TI; gI++) eI[gI] = arguments[gI];
        const MI = Date.now();
        QI || !1 !== sI.leading || (QI = MI);
        const OI = RI - (MI - QI),
          lI = this;
        OI <= 0 || OI > RI ? (WI && (clearTimeout(WI), WI = null), QI = MI, II.apply(lI, eI)) : WI || !1 === sI.trailing || (WI = setTimeout((() => {
          QI = !1 === sI.leading ? 0 : Date.now(), WI = null, II.apply(lI, eI)
        }), OI))
      }
    }

    function Qe(II, RI, sI, WI) {
      let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const TI = QI.Object.getOwnPropertyDescriptor(II, RI);
      return QI.Object.defineProperty(II, RI, WI ? sI : {
        set(II) {
          setTimeout((() => {
            sI.set.call(this, II)
          }), 0), TI && TI.set && TI.set.call(this, II)
        }
      }), () => Qe(II, RI, TI || {}, !0)
    }

    function Te(II) {
      var RI, sI, WI, QI;
      const TI = II.document;
      return {
        left: TI.scrollingElement ? TI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : TI.documentElement.scrollLeft || (null == TI ? void 0 : TI.body) && (null == (RI = hT.parentElement(TI.body)) ? void 0 : RI.scrollLeft) || (null == (sI = null == TI ? void 0 : TI.body) ? void 0 : sI.scrollLeft) || 0,
        top: TI.scrollingElement ? TI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == TI ? void 0 : TI.documentElement.scrollTop) || (null == TI ? void 0 : TI.body) && (null == (WI = hT.parentElement(TI.body)) ? void 0 : WI.scrollTop) || (null == (QI = null == TI ? void 0 : TI.body) ? void 0 : QI.scrollTop) || 0
      }
    }

    function ee() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function ge() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Me(II) {
      if (!II) return null;
      return II.nodeType === II.ELEMENT_NODE ? II : hT.parentElement(II)
    }

    function Oe(II, RI, sI, WI) {
      if (!II) return !1;
      const QI = Me(II);
      if (!QI) return !1;
      try {
        if ("string" === typeof RI) {
          if (QI.classList.contains(RI)) return !0;
          if (WI && null !== QI.closest("." + RI)) return !0
        } else if (WR(QI, RI, WI)) return !0
      } catch (TI) {}
      if (sI) {
        if (QI.matches(sI)) return !0;
        if (WI && null !== QI.closest(sI)) return !0
      }
      return !1
    }

    function le(II, RI) {
      return -1 !== RI.getId(II)
    }

    function Ae(II, RI, sI) {
      return !("TITLE" !== II.tagName || !sI.headTitleMutations) || -2 === RI.getId(II)
    }

    function ce(II, RI) {
      if (xI(II)) return !1;
      const sI = RI.getId(II);
      if (!RI.has(sI)) return !0;
      const WI = hT.parentNode(II);
      return (!WI || WI.nodeType !== II.DOCUMENT_NODE) && (!WI || ce(WI, RI))
    }

    function ze(II) {
      return Boolean(II.changedTouches)
    }

    function Je() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function qe(II) {
      const RI = {},
        sI = (II, sI) => {
          const WI = {
            value: II,
            parent: sI,
            children: []
          };
          return RI[II.node.id] = WI, WI
        },
        WI = [];
      for (const QI of II) {
        const {
          nextId: II,
          parentId: TI
        } = QI;
        if (II && II in RI) {
          const TI = RI[II];
          if (TI.parent) {
            const II = TI.parent.children.indexOf(TI);
            TI.parent.children.splice(II, 0, sI(QI, TI.parent))
          } else {
            const II = WI.indexOf(TI);
            WI.splice(II, 0, sI(QI, null))
          }
        } else if (TI in RI) {
          const II = RI[TI];
          II.children.push(sI(QI, II))
        } else WI.push(sI(QI, null))
      }
      return WI
    }

    function Xe(II, RI) {
      RI(II.value);
      for (let sI = II.children.length - 1; sI >= 0; sI--) Xe(II.children[sI], RI)
    }

    function we(II, RI) {
      return Boolean("IFRAME" === II.nodeName && RI.getMeta(II))
    }

    function Ee(II, RI) {
      return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && RI.getMeta(II))
    }

    function ke(II, RI) {
      var sI, WI;
      const QI = null == (WI = null == (sI = II.ownerDocument) ? void 0 : sI.defaultView) ? void 0 : WI.frameElement;
      if (!QI || QI === RI) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const TI = QI.getBoundingClientRect(),
        eI = ke(QI, RI),
        gI = TI.height / QI.clientHeight;
      return {
        x: TI.x * eI.relativeScale + eI.x,
        y: TI.y * eI.relativeScale + eI.y,
        relativeScale: gI,
        absoluteScale: eI.absoluteScale * gI
      }
    }

    function be(II) {
      return !!II && (II instanceof sT && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(hT.shadowRoot(II)))
    }

    function xe(II, RI) {
      const sI = null == II ? void 0 : II[RI[0]];
      return sI ? 1 === RI.length ? sI : xe(sI.cssRules, RI.slice(1)) : null
    }

    function Se(II) {
      const RI = [...II],
        sI = RI.pop();
      return {
        positions: RI,
        index: sI
      }
    }

    function He(II) {
      const RI = new Set,
        sI = [];
      for (let WI = II.length; WI--;) {
        const QI = II[WI];
        RI.has(QI.id) || (sI.push(QI), RI.add(QI.id))
      }
      return sI
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (se = new Proxy(se, {
      get: (II, RI, sI) => ("map" === RI && console.error(Re), Reflect.get(II, RI, sI))
    }));
    class pe {
      constructor() {
        TI(this, "id", 1), TI(this, "styleIDMap", new WeakMap), TI(this, "idStyleMap", new Map)
      }
      getId(II) {
        return this.styleIDMap.get(II) ?? -1
      }
      has(II) {
        return this.styleIDMap.has(II)
      }
      add(II, RI) {
        if (this.has(II)) return this.getId(II);
        let sI;
        return sI = void 0 === RI ? this.id++ : RI, this.styleIDMap.set(II, sI), this.idStyleMap.set(sI, II), sI
      }
      getStyle(II) {
        return this.idStyleMap.get(II) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function ve(II) {
      var RI;
      let sI = null;
      return "getRootNode" in II && (null == (RI = hT.getRootNode(II)) ? void 0 : RI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && hT.host(hT.getRootNode(II)) && (sI = hT.host(hT.getRootNode(II))), sI
    }

    function Ke(II) {
      let RI, sI = II;
      for (; RI = ve(sI);) sI = RI;
      return sI
    }

    function re(II) {
      const RI = hT.ownerDocument(II);
      if (!RI) return !1;
      const sI = Ke(II);
      return hT.contains(RI, sI)
    }

    function de(II) {
      const RI = hT.ownerDocument(II);
      return !!RI && (hT.contains(RI, II) || re(II))
    }
    Symbol.toStringTag;
    var je = (II => (II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II[II.Asset = 7] = "Asset", II))(je || {}),
      ne = (II => (II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II))(ne || {}),
      Ze = (II => (II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II))(Ze || {}),
      Le = (II => (II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II))(Le || {}),
      Ce = (II => (II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II))(Ce || {}),
      Fe = (II => (II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II))(Fe || {}),
      ie = (II => (II.Start = "start", II.Pause = "pause", II.Resume = "resume", II.Resize = "resize", II.Finish = "finish", II.FullsnapshotRebuilded = "fullsnapshot-rebuilded", II.LoadStylesheetStart = "load-stylesheet-start", II.LoadStylesheetEnd = "load-stylesheet-end", II.SkipStart = "skip-start", II.SkipEnd = "skip-end", II.MouseInteraction = "mouse-interaction", II.EventCast = "event-cast", II.CustomEvent = "custom-event", II.Flush = "flush", II.StateChange = "state-change", II.PlayBack = "play-back", II.Destroy = "destroy", II))(ie || {}),
      me = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(me || {});
    const Ve = (II, RI) => `${II}@${RI}`;
    class De {
      constructor() {
        TI(this, "frozen", !1), TI(this, "locked", !1), TI(this, "texts", []), TI(this, "attributes", []), TI(this, "attributeMap", new WeakMap), TI(this, "removes", []), TI(this, "mapRemoves", []), TI(this, "movedMap", {}), TI(this, "addedSet", new Set), TI(this, "movedSet", new Set), TI(this, "droppedSet", new Set), TI(this, "removesSubTreeCache", new Set), TI(this, "mutationCb"), TI(this, "blockClass"), TI(this, "blockSelector"), TI(this, "maskTextClass"), TI(this, "maskTextSelector"), TI(this, "inlineStylesheet"), TI(this, "maskInputOptions"), TI(this, "maskTextFn"), TI(this, "maskInputFn"), TI(this, "keepIframeSrcFn"), TI(this, "recordCanvas"), TI(this, "inlineImages"), TI(this, "slimDOMOptions"), TI(this, "dataURLOptions"), TI(this, "doc"), TI(this, "mirror"), TI(this, "iframeManager"), TI(this, "stylesheetManager"), TI(this, "shadowDomManager"), TI(this, "canvasManager"), TI(this, "processedNodeManager"), TI(this, "unattachedDoc"), TI(this, "processMutations", (II => {
          II.forEach(this.processMutation), this.emit()
        })), TI(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const II = [],
            RI = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const AI of this.movedSet) {
            const II = hT.parentNode(AI);
            this.removesSubTreeCache.has(II) && !this.movedSet.has(II) || this.addedSet.add(AI)
          }
          let sI = null,
            WI = null,
            QI = -1,
            TI = null,
            eI = !1;
          const gI = new Set,
            MI = this.addedSet.values();
          let OI = MI.next();
          for (; this.addedSet.size;) {
            if (null !== sI && this.addedSet.has(hT.previousSibling(sI))) TI = sI, sI = hT.previousSibling(sI);
            else {
              for (this.addedSet.has(OI.value) || (OI = MI.next()), sI = OI.value; WI = hT.parentNode(sI), this.addedSet.has(WI);) sI = WI;
              if (gI.has(WI)) WI = null;
              else if (WI) {
                if (de(WI) ? (eI = te(this.droppedSet, WI) || this.removesSubTreeCache.has(WI), eI && te(this.movedSet, sI) && (eI = !1)) : eI = !0, this.addedSet.has(hT.lastChild(WI))) sI = hT.lastChild(WI), TI = null;
                else
                  for (; TI = hT.nextSibling(sI), this.addedSet.has(TI);) sI = TI;
                if (QI = xI(WI) ? this.mirror.getId(ve(sI)) : this.mirror.getId(WI), -1 === QI && WI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const II = hT.host(WI);
                  QI = this.mirror.getId(II)
                }
              }
            }
            if (this.addedSet.delete(sI), !WI || -1 === QI) {
              gI.add(sI);
              continue
            }
            if (eI) {
              this.droppedSet.add(sI);
              continue
            }
            let lI = !1;
            if (sI.nodeType === Node.TEXT_NODE) {
              const II = WI.tagName;
              if ("TEXTAREA" === II) continue;
              "STYLE" === II && RI.has(QI) && (lI = !0)
            }
            let AI = TI ? this.mirror.getId(TI) : null;
            for (; - 2 === AI;) TI = TI && hT.nextSibling(TI), AI = TI && this.mirror.getId(TI);
            if (-1 === AI) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", TI), sI = null;
              continue
            }
            const cI = MR(sI, {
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
              onSerialize: II => {
                we(II, this.mirror) && this.iframeManager.addIframe(II), Ee(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), be(sI) && this.shadowDomManager.addShadowRoot(hT.shadowRoot(sI), this.doc)
              },
              onIframeLoad: (II, RI) => {
                this.iframeManager.attachIframe(II, RI), this.shadowDomManager.observeAttachShadow(II)
              },
              onStylesheetLoad: (II, RI) => {
                this.stylesheetManager.attachLinkElement(II, RI)
              },
              cssCaptured: lI
            });
            cI && (II.push({
              parentId: QI,
              nextId: AI,
              node: cI
            }), RI.add(cI.id))
          }
          const lI = {
            texts: this.texts.map((II => {
              const RI = II.node,
                sI = hT.parentNode(RI);
              return sI && "TEXTAREA" === sI.tagName && this.genTextAreaValueMutation(sI), {
                id: this.mirror.getId(RI),
                value: II.value
              }
            })).filter((II => !RI.has(II.id))).filter((II => this.mirror.has(II.id))),
            attributes: this.attributes.map((II => {
              const {
                attributes: RI
              } = II;
              if ("string" === typeof RI.style) {
                const sI = JSON.stringify(II.styleDiff),
                  WI = JSON.stringify(II._unchangedStyles);
                sI.length < RI.style.length && (sI + WI).split("var(").length === RI.style.split("var(").length && (RI.style = II.styleDiff)
              }
              return {
                id: this.mirror.getId(II.node),
                attributes: RI
              }
            })).filter((II => !RI.has(II.id))).filter((II => this.mirror.has(II.id))),
            removes: this.removes,
            adds: II
          };
          (lI.texts.length || lI.attributes.length || lI.removes.length || lI.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(lI))
        })), TI(this, "genTextAreaValueMutation", (II => {
          let RI = this.attributeMap.get(II);
          RI || (RI = {
            node: II,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(RI), this.attributeMap.set(II, RI));
          const sI = Array.from(hT.childNodes(II), (II => hT.textContent(II) || "")).join("");
          RI.attributes.value = rI({
            element: II,
            maskInputOptions: this.maskInputOptions,
            tagName: II.tagName,
            type: nI(II),
            value: sI,
            maskInputFn: this.maskInputFn
          })
        })), TI(this, "processMutation", (II => {
          if (!Ae(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
            case "characterData": {
              const RI = hT.textContent(II.target);
              Oe(II.target, this.blockClass, this.blockSelector, !1) || RI === II.oldValue || this.texts.push({
                value: QR(II.target, this.maskTextClass, this.maskTextSelector, !0) && RI ? this.maskTextFn ? this.maskTextFn(RI, Me(II.target)) : RI.replace(/[\S]/g, "*") : RI,
                node: II.target
              });
              break
            }
            case "attributes": {
              const sI = II.target,
                WI = dI(sI.tagName);
              let QI = II.attributeName,
                TI = II.target.getAttribute(QI);
              if ("value" === QI) {
                const II = nI(sI);
                TI = rI({
                  element: sI,
                  maskInputOptions: this.maskInputOptions,
                  tagName: sI.tagName,
                  type: II,
                  value: TI,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Oe(II.target, this.blockClass, this.blockSelector, !1) || TI === II.oldValue) return;
              let eI = this.attributeMap.get(II.target);
              if ("iframe" === WI && "src" === QI && !this.keepIframeSrcFn(TI)) {
                if (sI.contentDocument) return;
                QI = "rr_src"
              }
              if (eI || (eI = {
                  node: II.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(eI), this.attributeMap.set(II.target, eI)), "type" === QI && "input" === WI && "password" === (II.oldValue || "").toLowerCase() && sI.setAttribute("data-rr-is-password", "true"), !sR(WI, QI))
                if (eI.attributes[QI] = RR(this.doc, WI, dI(QI), TI), "style" === QI) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (RI) {
                    this.unattachedDoc = this.doc
                  }
                  const WI = this.unattachedDoc.createElement("span");
                  II.oldValue && WI.setAttribute("style", II.oldValue);
                  for (const II of Array.from(sI.style)) {
                    const RI = sI.style.getPropertyValue(II),
                      QI = sI.style.getPropertyPriority(II);
                    RI !== WI.style.getPropertyValue(II) || QI !== WI.style.getPropertyPriority(II) ? eI.styleDiff[II] = "" === QI ? RI : [RI, QI] : eI._unchangedStyles[II] = [RI, QI]
                  }
                  for (const II of Array.from(WI.style)) "" === sI.style.getPropertyValue(II) && (eI.styleDiff[II] = !1)
                } else "open" === QI && "DIALOG" === sI.tagName && (sI.matches("dialog:modal") ? eI.attributes.rr_open_mode = "modal" : eI.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Oe(II.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
              II.addedNodes.forEach((RI => this.genAdds(RI, II.target))), II.removedNodes.forEach((RI => {
                const sI = this.mirror.getId(RI),
                  WI = xI(II.target) ? this.mirror.getId(hT.host(II.target)) : this.mirror.getId(II.target);
                Oe(II.target, this.blockClass, this.blockSelector, !1) || Ae(RI, this.mirror, this.slimDOMOptions) || !le(RI, this.mirror) || (this.addedSet.has(RI) ? (Be(this.addedSet, RI), this.droppedSet.add(RI)) : this.addedSet.has(II.target) && -1 === sI || ce(II.target, this.mirror) || (this.movedSet.has(RI) && this.movedMap[Ve(sI, WI)] ? Be(this.movedSet, RI) : (this.removes.push({
                  parentId: WI,
                  id: sI,
                  isShadow: !(!xI(II.target) || !SI(II.target)) || void 0
                }), function(II, RI) {
                  const sI = [II];
                  for (; sI.length;) {
                    const II = sI.pop();
                    RI.has(II) || (RI.add(II), hT.childNodes(II).forEach((II => sI.push(II))))
                  }
                }(RI, this.removesSubTreeCache))), this.mapRemoves.push(RI))
              }))
          }
        })), TI(this, "genAdds", ((II, RI) => {
          if (!this.processedNodeManager.inOtherBuffer(II, this) && !this.addedSet.has(II) && !this.movedSet.has(II)) {
            if (this.mirror.hasNode(II)) {
              if (Ae(II, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(II);
              let sI = null;
              RI && this.mirror.hasNode(RI) && (sI = this.mirror.getId(RI)), sI && -1 !== sI && (this.movedMap[Ve(this.mirror.getId(II), sI)] = !0)
            } else this.addedSet.add(II), this.droppedSet.delete(II);
            Oe(II, this.blockClass, this.blockSelector, !1) || (hT.childNodes(II).forEach((II => this.genAdds(II))), be(II) && hT.childNodes(hT.shadowRoot(II)).forEach((RI => {
              this.processedNodeManager.add(RI, this), this.genAdds(RI, II)
            })))
          }
        }))
      }
      init(II) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((RI => {
          this[RI] = II[RI]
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

    function Be(II, RI) {
      II.delete(RI), hT.childNodes(RI).forEach((RI => Be(II, RI)))
    }

    function te(II, RI) {
      return 0 !== II.size && fe(II, RI)
    }

    function fe(II, RI) {
      if (II.has(RI)) return !0;
      const sI = hT.parentNode(RI);
      return !!sI && fe(II, sI)
    }
    let Ye;
    const Ue = II => {
        if (!Ye) return II;
        return function() {
          try {
            return II(...arguments)
          } catch (RI) {
            if (Ye && !0 === Ye(RI)) return;
            throw RI
          }
        }
      },
      Ge = [];

    function ue(II) {
      try {
        if ("composedPath" in II) {
          const RI = II.composedPath();
          if (RI.length) return RI[0]
        } else if ("path" in II && II.path.length) return II.path[0]
      } catch {}
      return II && II.target
    }

    function Ne(II, RI) {
      const sI = new De;
      Ge.push(sI), sI.init(II);
      const [WI, QI] = oT(), TI = new WI(Ue(sI.processMutations.bind(sI)));
      return TI.observe(RI, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [TI, QI]
    }

    function ae(II) {
      let {
        mouseInteractionCb: RI,
        doc: sI,
        mirror: WI,
        blockClass: QI,
        blockSelector: TI,
        sampling: eI
      } = II;
      if (!1 === eI.mouseInteraction) return () => {};
      const gI = !0 === eI.mouseInteraction || void 0 === eI.mouseInteraction ? {} : eI.mouseInteraction,
        MI = [];
      let OI = null;
      return Object.keys(Ze).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== gI[II])).forEach((II => {
        let eI = dI(II);
        const gI = (II => sI => {
          const eI = ue(sI);
          if (Oe(eI, QI, TI, !0)) return;
          let gI = null,
            MI = II;
          if ("pointerType" in sI) {
            switch (sI.pointerType) {
              case "mouse":
                gI = Le.Mouse;
                break;
              case "touch":
                gI = Le.Touch;
                break;
              case "pen":
                gI = Le.Pen
            }
            gI === Le.Touch ? Ze[II] === Ze.MouseDown ? MI = "TouchStart" : Ze[II] === Ze.MouseUp && (MI = "TouchEnd") : Le.Pen
          } else ze(sI) && (gI = Le.Touch);
          null !== gI ? (OI = gI, (MI.startsWith("Touch") && gI === Le.Touch || MI.startsWith("Mouse") && gI === Le.Mouse) && (gI = null)) : Ze[II] === Ze.Click && (gI = OI, OI = null);
          const lI = ze(sI) ? sI.changedTouches[0] : sI;
          if (!lI) return;
          const AI = WI.getId(eI),
            {
              clientX: cI,
              clientY: zI
            } = lI;
          Ue(RI)({
            type: Ze[MI],
            id: AI,
            x: cI,
            y: zI,
            ...null !== gI && {
              pointerType: gI
            }
          })
        })(II);
        if (window.PointerEvent) switch (Ze[II]) {
          case Ze.MouseDown:
          case Ze.MouseUp:
            eI = eI.replace("mouse", "pointer");
            break;
          case Ze.TouchStart:
          case Ze.TouchEnd:
            return
        }
        MI.push(Ie(eI, gI, sI))
      })), Ue((() => {
        MI.forEach((II => II()))
      }))
    }

    function oe(II) {
      let {
        scrollCb: RI,
        doc: sI,
        mirror: WI,
        blockClass: QI,
        blockSelector: TI,
        sampling: eI
      } = II;
      const gI = Ue(We(Ue((II => {
        const eI = ue(II);
        if (!eI || Oe(eI, QI, TI, !0)) return;
        const gI = WI.getId(eI);
        if (eI === sI && sI.defaultView) {
          const II = Te(sI.defaultView);
          RI({
            id: gI,
            x: II.left,
            y: II.top
          })
        } else RI({
          id: gI,
          x: eI.scrollLeft,
          y: eI.scrollTop
        })
      })), eI.scroll || 100));
      return Ie("scroll", gI, sI)
    }
    const Pe = ["INPUT", "TEXTAREA", "SELECT"],
      ye = new WeakMap;

    function he(II) {
      return function II(RI, sI) {
        if (Wg("CSSGroupingRule") && RI.parentRule instanceof CSSGroupingRule || Wg("CSSMediaRule") && RI.parentRule instanceof CSSMediaRule || Wg("CSSSupportsRule") && RI.parentRule instanceof CSSSupportsRule || Wg("CSSConditionRule") && RI.parentRule instanceof CSSConditionRule) {
          const WI = Array.from(RI.parentRule.cssRules).indexOf(RI);
          return sI.unshift(WI), II(RI.parentRule, sI)
        }
        if (RI.parentStyleSheet) {
          const II = Array.from(RI.parentStyleSheet.cssRules).indexOf(RI);
          sI.unshift(II)
        }
        return sI
      }(II, [])
    }

    function Ig(II, RI, sI) {
      let WI, QI;
      return II ? (II.ownerNode ? WI = RI.getId(II.ownerNode) : QI = sI.getId(II), {
        styleId: QI,
        id: WI
      }) : {}
    }

    function Rg(II, RI) {
      let {
        mirror: sI,
        stylesheetManager: WI
      } = II;
      var QI, TI, eI;
      let gI = null;
      gI = "#document" === RI.nodeName ? sI.getId(RI) : sI.getId(hT.host(RI));
      const MI = "#document" === RI.nodeName ? null == (QI = RI.defaultView) ? void 0 : QI.Document : null == (eI = null == (TI = RI.ownerDocument) ? void 0 : TI.defaultView) ? void 0 : eI.ShadowRoot,
        OI = (null == MI ? void 0 : MI.prototype) ? Object.getOwnPropertyDescriptor(null == MI ? void 0 : MI.prototype, "adoptedStyleSheets") : void 0;
      return null !== gI && -1 !== gI && MI && OI ? (Object.defineProperty(RI, "adoptedStyleSheets", {
        configurable: OI.configurable,
        enumerable: OI.enumerable,
        get() {
          var II;
          return null == (II = OI.get) ? void 0 : II.call(this)
        },
        set(II) {
          var RI;
          const sI = null == (RI = OI.set) ? void 0 : RI.call(this, II);
          if (null !== gI && -1 !== gI) try {
            WI.adoptStyleSheets(II, gI)
          } catch (QI) {}
          return sI
        }
      }), Ue((() => {
        Object.defineProperty(RI, "adoptedStyleSheets", {
          configurable: OI.configurable,
          enumerable: OI.enumerable,
          get: OI.get,
          set: OI.set
        })
      }))) : () => {}
    }

    function sg(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const sI = II.doc.defaultView;
      if (!sI) return () => {};
      let WI;
      ! function(II, RI) {
        const {
          mutationCb: sI,
          mousemoveCb: WI,
          mouseInteractionCb: QI,
          scrollCb: TI,
          viewportResizeCb: eI,
          inputCb: gI,
          mediaInteractionCb: MI,
          styleSheetRuleCb: OI,
          styleDeclarationCb: lI,
          canvasMutationCb: AI,
          fontCb: cI,
          selectionCb: zI,
          customElementCb: JI
        } = II;
        II.mutationCb = function() {
          RI.mutation && RI.mutation(...arguments), sI(...arguments)
        }, II.mousemoveCb = function() {
          RI.mousemove && RI.mousemove(...arguments), WI(...arguments)
        }, II.mouseInteractionCb = function() {
          RI.mouseInteraction && RI.mouseInteraction(...arguments), QI(...arguments)
        }, II.scrollCb = function() {
          RI.scroll && RI.scroll(...arguments), TI(...arguments)
        }, II.viewportResizeCb = function() {
          RI.viewportResize && RI.viewportResize(...arguments), eI(...arguments)
        }, II.inputCb = function() {
          RI.input && RI.input(...arguments), gI(...arguments)
        }, II.mediaInteractionCb = function() {
          RI.mediaInteaction && RI.mediaInteaction(...arguments), MI(...arguments)
        }, II.styleSheetRuleCb = function() {
          RI.styleSheetRule && RI.styleSheetRule(...arguments), OI(...arguments)
        }, II.styleDeclarationCb = function() {
          RI.styleDeclaration && RI.styleDeclaration(...arguments), lI(...arguments)
        }, II.canvasMutationCb = function() {
          RI.canvasMutation && RI.canvasMutation(...arguments), AI(...arguments)
        }, II.fontCb = function() {
          RI.font && RI.font(...arguments), cI(...arguments)
        }, II.selectionCb = function() {
          RI.selection && RI.selection(...arguments), zI(...arguments)
        }, II.customElementCb = function() {
          RI.customElement && RI.customElement(...arguments), JI(...arguments)
        }
      }(II, RI);
      let QI = () => {};
      II.recordDOM && ([WI, QI] = Ne(II, II.doc));
      const TI = function(II) {
          let {
            mousemoveCb: RI,
            sampling: sI,
            doc: WI,
            mirror: QI
          } = II;
          if (!1 === sI.mousemove) return () => {};
          const TI = "number" === typeof sI.mousemove ? sI.mousemove : 50,
            eI = "number" === typeof sI.mousemoveCallback ? sI.mousemoveCallback : 500;
          let gI, MI = [];
          const OI = We(Ue((II => {
              const sI = Date.now() - gI;
              RI(MI.map((II => (II.timeOffset -= sI, II))), II), MI = [], gI = null
            })), eI),
            lI = Ue(We(Ue((II => {
              const RI = ue(II),
                {
                  clientX: sI,
                  clientY: WI
                } = ze(II) ? II.changedTouches[0] : II;
              gI || (gI = PT()), MI.push({
                x: sI,
                y: WI,
                id: QI.getId(RI),
                timeOffset: PT() - gI
              }), OI("undefined" !== typeof DragEvent && II instanceof DragEvent ? ne.Drag : II instanceof MouseEvent ? ne.MouseMove : ne.TouchMove)
            })), TI, {
              trailing: !1
            })),
            AI = [Ie("mousemove", lI, WI), Ie("touchmove", lI, WI), Ie("drag", lI, WI)];
          return Ue((() => {
            AI.forEach((II => II()))
          }))
        }(II),
        eI = ae(II),
        gI = oe(II),
        MI = function(II, RI) {
          let {
            viewportResizeCb: sI
          } = II, {
            win: WI
          } = RI, QI = -1, TI = -1;
          return Ie("resize", Ue(We(Ue((() => {
            const II = ee(),
              RI = ge();
            QI === II && TI === RI || (sI({
              width: Number(RI),
              height: Number(II)
            }), QI = II, TI = RI)
          })), 200)), WI)
        }(II, {
          win: sI
        }),
        OI = function(II) {
          let {
            inputCb: RI,
            doc: sI,
            mirror: WI,
            blockClass: QI,
            blockSelector: TI,
            ignoreClass: eI,
            ignoreSelector: gI,
            maskInputOptions: MI,
            maskInputFn: OI,
            sampling: lI,
            userTriggeredOnInput: AI
          } = II;

          function cI(II) {
            let RI = ue(II);
            const WI = II.isTrusted,
              lI = RI && RI.tagName;
            if (RI && "OPTION" === lI && (RI = hT.parentElement(RI)), !RI || !lI || Pe.indexOf(lI) < 0 || Oe(RI, QI, TI, !0)) return;
            if (RI.classList.contains(eI) || gI && RI.matches(gI)) return;
            let cI = RI.value,
              JI = !1;
            const qI = nI(RI) || "";
            "radio" === qI || "checkbox" === qI ? JI = RI.checked : (MI[lI.toLowerCase()] || MI[qI]) && (cI = rI({
              element: RI,
              maskInputOptions: MI,
              tagName: lI,
              type: qI,
              value: cI,
              maskInputFn: OI
            })), zI(RI, AI ? {
              text: cI,
              isChecked: JI,
              userTriggered: WI
            } : {
              text: cI,
              isChecked: JI
            });
            const XI = RI.name;
            "radio" === qI && XI && JI && sI.querySelectorAll(`input[type="radio"][name="${XI}"]`).forEach((II => {
              if (II !== RI) {
                const RI = II.value;
                zI(II, AI ? {
                  text: RI,
                  isChecked: !JI,
                  userTriggered: !1
                } : {
                  text: RI,
                  isChecked: !JI
                })
              }
            }))
          }

          function zI(II, sI) {
            const QI = ye.get(II);
            if (!QI || QI.text !== sI.text || QI.isChecked !== sI.isChecked) {
              ye.set(II, sI);
              const QI = WI.getId(II);
              Ue(RI)({
                ...sI,
                id: QI
              })
            }
          }
          const JI = ("last" === lI.input ? ["change"] : ["input", "change"]).map((II => Ie(II, Ue(cI), sI))),
            qI = sI.defaultView;
          if (!qI) return () => {
            JI.forEach((II => II()))
          };
          const XI = qI.Object.getOwnPropertyDescriptor(qI.HTMLInputElement.prototype, "value"),
            wI = [
              [qI.HTMLInputElement.prototype, "value"],
              [qI.HTMLInputElement.prototype, "checked"],
              [qI.HTMLSelectElement.prototype, "value"],
              [qI.HTMLTextAreaElement.prototype, "value"],
              [qI.HTMLSelectElement.prototype, "selectedIndex"],
              [qI.HTMLOptionElement.prototype, "selected"]
            ];
          return XI && XI.set && JI.push(...wI.map((II => Qe(II[0], II[1], {
            set() {
              Ue(cI)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, qI)))), Ue((() => {
            JI.forEach((II => II()))
          }))
        }(II),
        lI = function(II) {
          let {
            mediaInteractionCb: RI,
            blockClass: sI,
            blockSelector: WI,
            mirror: QI,
            sampling: TI,
            doc: eI
          } = II;
          const gI = Ue((II => We(Ue((TI => {
              const eI = ue(TI);
              if (!eI || Oe(eI, sI, WI, !0)) return;
              const {
                currentTime: gI,
                volume: MI,
                muted: OI,
                playbackRate: lI,
                loop: AI
              } = eI;
              RI({
                type: II,
                id: QI.getId(eI),
                currentTime: gI,
                volume: MI,
                muted: OI,
                playbackRate: lI,
                loop: AI
              })
            })), TI.media || 500))),
            MI = [Ie("play", gI(Fe.Play), eI), Ie("pause", gI(Fe.Pause), eI), Ie("seeked", gI(Fe.Seeked), eI), Ie("volumechange", gI(Fe.VolumeChange), eI), Ie("ratechange", gI(Fe.RateChange), eI)];
          return Ue((() => {
            MI.forEach((II => II()))
          }))
        }(II);
      let AI = () => {},
        cI = () => {},
        zI = () => {},
        JI = () => {};
      II.recordDOM && (AI = function(II, RI) {
        let {
          styleSheetRuleCb: sI,
          mirror: WI,
          stylesheetManager: QI
        } = II, {
          win: TI
        } = RI;
        if (!TI.CSSStyleSheet || !TI.CSSStyleSheet.prototype) return () => {};
        const eI = TI.CSSStyleSheet.prototype.insertRule;
        TI.CSSStyleSheet.prototype.insertRule = new Proxy(eI, {
          apply: Ue(((II, RI, TI) => {
            const [eI, gI] = TI, {
              id: MI,
              styleId: OI
            } = Ig(RI, WI, QI.styleMirror);
            return (MI && -1 !== MI || OI && -1 !== OI) && sI({
              id: MI,
              styleId: OI,
              adds: [{
                rule: eI,
                index: gI
              }]
            }), II.apply(RI, TI)
          }))
        }), TI.CSSStyleSheet.prototype.addRule = function(II, RI) {
          let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const WI = `${II} { ${RI} }`;
          return TI.CSSStyleSheet.prototype.insertRule.apply(this, [WI, sI])
        };
        const gI = TI.CSSStyleSheet.prototype.deleteRule;
        let MI, OI;
        TI.CSSStyleSheet.prototype.deleteRule = new Proxy(gI, {
          apply: Ue(((II, RI, TI) => {
            const [eI] = TI, {
              id: gI,
              styleId: MI
            } = Ig(RI, WI, QI.styleMirror);
            return (gI && -1 !== gI || MI && -1 !== MI) && sI({
              id: gI,
              styleId: MI,
              removes: [{
                index: eI
              }]
            }), II.apply(RI, TI)
          }))
        }), TI.CSSStyleSheet.prototype.removeRule = function(II) {
          return TI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
        }, TI.CSSStyleSheet.prototype.replace && (MI = TI.CSSStyleSheet.prototype.replace, TI.CSSStyleSheet.prototype.replace = new Proxy(MI, {
          apply: Ue(((II, RI, TI) => {
            const [eI] = TI, {
              id: gI,
              styleId: MI
            } = Ig(RI, WI, QI.styleMirror);
            return (gI && -1 !== gI || MI && -1 !== MI) && sI({
              id: gI,
              styleId: MI,
              replace: eI
            }), II.apply(RI, TI)
          }))
        })), TI.CSSStyleSheet.prototype.replaceSync && (OI = TI.CSSStyleSheet.prototype.replaceSync, TI.CSSStyleSheet.prototype.replaceSync = new Proxy(OI, {
          apply: Ue(((II, RI, TI) => {
            const [eI] = TI, {
              id: gI,
              styleId: MI
            } = Ig(RI, WI, QI.styleMirror);
            return (gI && -1 !== gI || MI && -1 !== MI) && sI({
              id: gI,
              styleId: MI,
              replaceSync: eI
            }), II.apply(RI, TI)
          }))
        }));
        const lI = {};
        Qg("CSSGroupingRule") ? lI.CSSGroupingRule = TI.CSSGroupingRule : (Qg("CSSMediaRule") && (lI.CSSMediaRule = TI.CSSMediaRule), Qg("CSSConditionRule") && (lI.CSSConditionRule = TI.CSSConditionRule), Qg("CSSSupportsRule") && (lI.CSSSupportsRule = TI.CSSSupportsRule));
        const AI = {};
        return Object.entries(lI).forEach((II => {
          let [RI, TI] = II;
          AI[RI] = {
            insertRule: TI.prototype.insertRule,
            deleteRule: TI.prototype.deleteRule
          }, TI.prototype.insertRule = new Proxy(AI[RI].insertRule, {
            apply: Ue(((II, RI, TI) => {
              const [eI, gI] = TI, {
                id: MI,
                styleId: OI
              } = Ig(RI.parentStyleSheet, WI, QI.styleMirror);
              return (MI && -1 !== MI || OI && -1 !== OI) && sI({
                id: MI,
                styleId: OI,
                adds: [{
                  rule: eI,
                  index: [...he(RI), gI || 0]
                }]
              }), II.apply(RI, TI)
            }))
          }), TI.prototype.deleteRule = new Proxy(AI[RI].deleteRule, {
            apply: Ue(((II, RI, TI) => {
              const [eI] = TI, {
                id: gI,
                styleId: MI
              } = Ig(RI.parentStyleSheet, WI, QI.styleMirror);
              return (gI && -1 !== gI || MI && -1 !== MI) && sI({
                id: gI,
                styleId: MI,
                removes: [{
                  index: [...he(RI), eI]
                }]
              }), II.apply(RI, TI)
            }))
          })
        })), Ue((() => {
          TI.CSSStyleSheet.prototype.insertRule = eI, TI.CSSStyleSheet.prototype.deleteRule = gI, MI && (TI.CSSStyleSheet.prototype.replace = MI), OI && (TI.CSSStyleSheet.prototype.replaceSync = OI), Object.entries(lI).forEach((II => {
            let [RI, sI] = II;
            sI.prototype.insertRule = AI[RI].insertRule, sI.prototype.deleteRule = AI[RI].deleteRule
          }))
        }))
      }(II, {
        win: sI
      }), cI = Rg(II, II.doc), zI = function(II, RI) {
        let {
          styleDeclarationCb: sI,
          mirror: WI,
          ignoreCSSAttributes: QI,
          stylesheetManager: TI
        } = II, {
          win: eI
        } = RI;
        const gI = eI.CSSStyleDeclaration.prototype.setProperty;
        eI.CSSStyleDeclaration.prototype.setProperty = new Proxy(gI, {
          apply: Ue(((II, RI, eI) => {
            var MI;
            const [OI, lI, AI] = eI;
            if (QI.has(OI)) return gI.apply(RI, [OI, lI, AI]);
            const {
              id: cI,
              styleId: zI
            } = Ig(null == (MI = RI.parentRule) ? void 0 : MI.parentStyleSheet, WI, TI.styleMirror);
            return (cI && -1 !== cI || zI && -1 !== zI) && sI({
              id: cI,
              styleId: zI,
              set: {
                property: OI,
                value: lI,
                priority: AI
              },
              index: he(RI.parentRule)
            }), II.apply(RI, eI)
          }))
        });
        const MI = eI.CSSStyleDeclaration.prototype.removeProperty;
        return eI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(MI, {
          apply: Ue(((II, RI, eI) => {
            var gI;
            const [OI] = eI;
            if (QI.has(OI)) return MI.apply(RI, [OI]);
            const {
              id: lI,
              styleId: AI
            } = Ig(null == (gI = RI.parentRule) ? void 0 : gI.parentStyleSheet, WI, TI.styleMirror);
            return (lI && -1 !== lI || AI && -1 !== AI) && sI({
              id: lI,
              styleId: AI,
              remove: {
                property: OI
              },
              index: he(RI.parentRule)
            }), II.apply(RI, eI)
          }))
        }), Ue((() => {
          eI.CSSStyleDeclaration.prototype.setProperty = gI, eI.CSSStyleDeclaration.prototype.removeProperty = MI
        }))
      }(II, {
        win: sI
      }), II.collectFonts && (JI = function(II) {
        let {
          fontCb: RI,
          doc: sI
        } = II;
        const WI = sI.defaultView;
        if (!WI) return () => {};
        const QI = [],
          TI = new WeakMap,
          eI = WI.FontFace;
        WI.FontFace = function(II, RI, sI) {
          const WI = new eI(II, RI, sI);
          return TI.set(WI, {
            family: II,
            buffer: "string" !== typeof RI,
            descriptors: sI,
            fontSource: "string" === typeof RI ? RI : JSON.stringify(Array.from(new Uint8Array(RI)))
          }), WI
        };
        const gI = yT(sI.fonts, "add", (function(II) {
          return function(sI) {
            return setTimeout(Ue((() => {
              const II = TI.get(sI);
              II && (RI(II), TI.delete(sI))
            })), 0), II.apply(this, [sI])
          }
        }));
        return QI.push((() => {
          WI.FontFace = eI
        })), QI.push(gI), Ue((() => {
          QI.forEach((II => II()))
        }))
      }(II)));
      const qI = function(II) {
          const {
            doc: RI,
            mirror: sI,
            blockClass: WI,
            blockSelector: QI,
            selectionCb: TI
          } = II;
          let eI = !0;
          const gI = Ue((() => {
            const II = RI.getSelection();
            if (!II || eI && (null == II ? void 0 : II.isCollapsed)) return;
            eI = II.isCollapsed || !1;
            const gI = [],
              MI = II.rangeCount || 0;
            for (let RI = 0; RI < MI; RI++) {
              const TI = II.getRangeAt(RI),
                {
                  startContainer: eI,
                  startOffset: MI,
                  endContainer: OI,
                  endOffset: lI
                } = TI;
              Oe(eI, WI, QI, !0) || Oe(OI, WI, QI, !0) || gI.push({
                start: sI.getId(eI),
                startOffset: MI,
                end: sI.getId(OI),
                endOffset: lI
              })
            }
            TI({
              AX: gI
            })
          }));
          return gI(), Ie("selectionchange", gI)
        }(II),
        XI = function(II) {
          let {
            doc: RI,
            customElementCb: sI
          } = II;
          const WI = RI.defaultView;
          return WI && WI.customElements ? yT(WI.customElements, "define", (function(II) {
            return function(RI, WI, QI) {
              try {
                sI({
                  define: {
                    name: RI
                  }
                })
              } catch (TI) {
                console.warn(`Custom element callback failed for ${RI}`)
              }
              return II.apply(this, [RI, WI, QI])
            }
          })) : () => {}
        }(II),
        wI = [];
      for (const EI of II.plugins) wI.push(EI.observer(EI.callback, sI, EI.options));
      return Ue((() => {
        Ge.forEach((II => II.reset())), null == WI || WI.disconnect(), QI(), TI(), eI(), gI(), MI(), OI(), lI(), AI(), cI(), zI(), JI(), qI(), XI(), wI.forEach((II => II()))
      }))
    }

    function Wg(II) {
      return "undefined" !== typeof window[II]
    }

    function Qg(II) {
      return Boolean("undefined" !== typeof window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
    }
    class Tg {
      constructor(II) {
        TI(this, "iframeIdToRemoteIdMap", new WeakMap), TI(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = II
      }
      getId(II, RI, sI, WI) {
        const QI = sI || this.getIdToRemoteIdMap(II),
          TI = WI || this.getRemoteIdToIdMap(II);
        let eI = QI.get(RI);
        return eI || (eI = this.generateIdFn(), QI.set(RI, eI), TI.set(eI, RI)), eI
      }
      getIds(II, RI) {
        const sI = this.getIdToRemoteIdMap(II),
          WI = this.getRemoteIdToIdMap(II);
        return RI.map((RI => this.getId(II, RI, sI, WI)))
      }
      getRemoteId(II, RI, sI) {
        const WI = sI || this.getRemoteIdToIdMap(II);
        if ("number" !== typeof RI) return RI;
        const QI = WI.get(RI);
        return QI || -1
      }
      getRemoteIds(II, RI) {
        const sI = this.getRemoteIdToIdMap(II);
        return RI.map((RI => this.getRemoteId(II, RI, sI)))
      }
      reset(II) {
        if (!II) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(II), this.iframeRemoteIdToIdMap.delete(II)
      }
      getIdToRemoteIdMap(II) {
        let RI = this.iframeIdToRemoteIdMap.get(II);
        return RI || (RI = new Map, this.iframeIdToRemoteIdMap.set(II, RI)), RI
      }
      getRemoteIdToIdMap(II) {
        let RI = this.iframeRemoteIdToIdMap.get(II);
        return RI || (RI = new Map, this.iframeRemoteIdToIdMap.set(II, RI)), RI
      }
    }
    class eg {
      constructor(II) {
        TI(this, "iframes", new WeakMap), TI(this, "crossOriginIframeMap", new WeakMap), TI(this, "crossOriginIframeMirror", new Tg(GI)), TI(this, "crossOriginIframeStyleMirror"), TI(this, "crossOriginIframeRootIdMap", new WeakMap), TI(this, "mirror"), TI(this, "mutationCb"), TI(this, "wrappedEmit"), TI(this, "loadListener"), TI(this, "stylesheetManager"), TI(this, "recordCrossOriginIframes"), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Tg(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(II) {
        this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
      }
      addLoadListener(II) {
        this.loadListener = II
      }
      attachIframe(II, RI) {
        var sI, WI;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(II),
            nextId: null,
            node: RI
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (sI = II.contentWindow) || sI.addEventListener("message", this.handleMessage.bind(this))), null == (WI = this.loadListener) || WI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
      }
      handleMessage(II) {
        const RI = II;
        if ("rrweb" !== RI.data.type || RI.origin !== RI.data.origin) return;
        if (!II.source) return;
        const sI = this.crossOriginIframeMap.get(II.source);
        if (!sI) return;
        const WI = this.transformCrossOriginEvent(sI, RI.data.event);
        WI && this.wrappedEmit(WI, RI.data.isCheckout)
      }
      transformCrossOriginEvent(II, RI) {
        var sI;
        switch (RI.type) {
          case je.FullSnapshot: {
            this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(RI.data.node, II);
            const sI = RI.data.node.id;
            return this.crossOriginIframeRootIdMap.set(II, sI), this.patchRootIdOnNode(RI.data.node, sI), {
              timestamp: RI.timestamp,
              type: je.IncrementalSnapshot,
              data: {
                source: ne.Mutation,
                adds: [{
                  parentId: this.mirror.getId(II),
                  nextId: null,
                  node: RI.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case je.Meta:
          case je.Load:
          case je.DomContentLoaded:
            return !1;
          case je.Plugin:
            return RI;
          case je.Custom:
            return this.replaceIds(RI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), RI;
          case je.IncrementalSnapshot:
            switch (RI.data.source) {
              case ne.Mutation:
                return RI.data.adds.forEach((RI => {
                  this.replaceIds(RI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(RI.node, II);
                  const sI = this.crossOriginIframeRootIdMap.get(II);
                  sI && this.patchRootIdOnNode(RI.node, sI)
                })), RI.data.removes.forEach((RI => {
                  this.replaceIds(RI, II, ["parentId", "id"])
                })), RI.data.attributes.forEach((RI => {
                  this.replaceIds(RI, II, ["id"])
                })), RI.data.texts.forEach((RI => {
                  this.replaceIds(RI, II, ["id"])
                })), RI;
              case ne.Drag:
              case ne.TouchMove:
              case ne.MouseMove:
                return RI.data.positions.forEach((RI => {
                  this.replaceIds(RI, II, ["id"])
                })), RI;
              case ne.ViewportResize:
                return !1;
              case ne.MediaInteraction:
              case ne.MouseInteraction:
              case ne.Scroll:
              case ne.CanvasMutation:
              case ne.Input:
                return this.replaceIds(RI.data, II, ["id"]), RI;
              case ne.StyleSheetRule:
              case ne.StyleDeclaration:
                return this.replaceIds(RI.data, II, ["id"]), this.replaceStyleIds(RI.data, II, ["styleId"]), RI;
              case ne.Font:
                return RI;
              case ne.Selection:
                return RI.data.AX.forEach((RI => {
                  this.replaceIds(RI, II, ["start", "end"])
                })), RI;
              case ne.AdoptedStyleSheet:
                return this.replaceIds(RI.data, II, ["id"]), this.replaceStyleIds(RI.data, II, ["styleIds"]), null == (sI = RI.data.styles) || sI.forEach((RI => {
                  this.replaceStyleIds(RI, II, ["styleId"])
                })), RI
            }
        }
        return !1
      }
      replace(II, RI, sI, WI) {
        for (const QI of WI)(Array.isArray(RI[QI]) || "number" === typeof RI[QI]) && (Array.isArray(RI[QI]) ? RI[QI] = II.getIds(sI, RI[QI]) : RI[QI] = II.getId(sI, RI[QI]));
        return RI
      }
      replaceIds(II, RI, sI) {
        return this.replace(this.crossOriginIframeMirror, II, RI, sI)
      }
      replaceStyleIds(II, RI, sI) {
        return this.replace(this.crossOriginIframeStyleMirror, II, RI, sI)
      }
      replaceIdOnNode(II, RI) {
        this.replaceIds(II, RI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
          this.replaceIdOnNode(II, RI)
        }))
      }
      patchRootIdOnNode(II, RI) {
        II.type === me.Document || II.rootId || (II.rootId = RI), "childNodes" in II && II.childNodes.forEach((II => {
          this.patchRootIdOnNode(II, RI)
        }))
      }
    }
    class gg {
      constructor(II) {
        TI(this, "shadowDoms", new WeakSet), TI(this, "mutationCb"), TI(this, "scrollCb"), TI(this, "bypassOptions"), TI(this, "mirror"), TI(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(II, RI) {
        if (!SI(II)) return;
        if (this.shadowDoms.has(II)) return;
        this.shadowDoms.add(II);
        const [sI] = Ne({
          ...this.bypassOptions,
          doc: RI,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, II);
        this.restoreHandlers.push((() => sI.disconnect())), this.restoreHandlers.push(oe({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: II,
          mirror: this.mirror
        })), setTimeout((() => {
          II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(hT.host(II))), this.restoreHandlers.push(Rg({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, II))
        }), 0)
      }
      observeAttachShadow(II) {
        II.contentWindow && II.contentDocument && this.patchAttachShadow(II.contentWindow.Element, II.contentDocument)
      }
      patchAttachShadow(II, RI) {
        const sI = this;
        this.restoreHandlers.push(yT(II.prototype, "attachShadow", (function(II) {
          return function(WI) {
            const QI = II.call(this, WI),
              TI = hT.shadowRoot(this);
            return TI && de(this) && sI.addShadowRoot(TI, RI), QI
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((II => {
          try {
            II()
          } catch (RI) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Mg = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Og = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), lg = 0; lg < 64; lg++) Og[Mg.charCodeAt(lg)] = lg;
    const Ag = new Map;
    const cg = (II, RI, sI) => {
      if (!II || !qg(II, RI) && "object" !== typeof II) return;
      const WI = function(II, RI) {
        let sI = Ag.get(II);
        return sI || (sI = new Map, Ag.set(II, sI)), sI.has(RI) || sI.set(RI, []), sI.get(RI)
      }(sI, II.constructor.name);
      let QI = WI.indexOf(II);
      return -1 === QI && (QI = WI.length, WI.push(II)), QI
    };

    function zg(II, RI, sI) {
      if (II instanceof Array) return II.map((II => zg(II, RI, sI)));
      if (null === II) return II;
      if (II instanceof Float32Array || II instanceof Float64Array || II instanceof Int32Array || II instanceof Uint32Array || II instanceof Uint8Array || II instanceof Uint16Array || II instanceof Int16Array || II instanceof Int8Array || II instanceof Uint8ClampedArray) {
        return {
          rr_type: II.constructor.name,
          args: [Object.values(II)]
        }
      }
      if (II instanceof ArrayBuffer) {
        return {
          rr_type: II.constructor.name,
          base64: function(II) {
            var RI, sI = new Uint8Array(II),
              WI = sI.length,
              QI = "";
            for (RI = 0; RI < WI; RI += 3) QI += Mg[sI[RI] >> 2], QI += Mg[(3 & sI[RI]) << 4 | sI[RI + 1] >> 4], QI += Mg[(15 & sI[RI + 1]) << 2 | sI[RI + 2] >> 6], QI += Mg[63 & sI[RI + 2]];
            return WI % 3 === 2 ? QI = QI.substring(0, QI.length - 1) + "=" : WI % 3 === 1 && (QI = QI.substring(0, QI.length - 2) + "=="), QI
          }(II)
        }
      }
      if (II instanceof DataView) {
        return {
          rr_type: II.constructor.name,
          args: [zg(II.buffer, RI, sI), II.byteOffset, II.byteLength]
        }
      }
      if (II instanceof HTMLImageElement) {
        const RI = II.constructor.name,
          {
            src: sI
          } = II;
        return {
          rr_type: RI,
          src: sI
        }
      }
      if (II instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: II.toDataURL()
        }
      }
      if (II instanceof ImageData) {
        return {
          rr_type: II.constructor.name,
          args: [zg(II.data, RI, sI), II.width, II.height]
        }
      }
      if (qg(II, RI) || "object" === typeof II) {
        return {
          rr_type: II.constructor.name,
          index: cg(II, RI, sI)
        }
      }
      return II
    }
    const Jg = (II, RI, sI) => II.map((II => zg(II, RI, sI))),
      qg = (II, RI) => {
        const sI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" === typeof RI[II]));
        return Boolean(sI.find((sI => II instanceof RI[sI])))
      };

    function Xg(II, RI, sI, WI) {
      const QI = [];
      try {
        const TI = yT(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
          return function(QI) {
            for (var TI = arguments.length, eI = new Array(TI > 1 ? TI - 1 : 0), gI = 1; gI < TI; gI++) eI[gI - 1] = arguments[gI];
            if (!Oe(this, RI, sI, !0)) {
              const II = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(QI);
              if ("__context" in this || (this.__context = II), WI && ["webgl", "webgl2"].includes(II))
                if (eI[0] && "object" === typeof eI[0]) {
                  const II = eI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else eI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return II.apply(this, [QI, ...eI])
          }
        }));
        QI.push(TI)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        QI.forEach((II => II()))
      }
    }

    function wg(II, RI, sI, WI, QI, TI) {
      const eI = [],
        gI = Object.getOwnPropertyNames(II);
      for (const MI of gI)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(MI)) try {
          if ("function" !== typeof II[MI]) continue;
          const gI = yT(II, MI, (function(II) {
            return function() {
              for (var eI = arguments.length, gI = new Array(eI), OI = 0; OI < eI; OI++) gI[OI] = arguments[OI];
              const lI = II.apply(this, gI);
              if (cg(lI, TI, this), "tagName" in this.canvas && !Oe(this.canvas, WI, QI, !0)) {
                const II = Jg(gI, TI, this),
                  WI = {
                    type: RI,
                    property: MI,
                    args: II
                  };
                sI(this.canvas, WI)
              }
              return lI
            }
          }));
          eI.push(gI)
        } catch {
          const WI = Qe(II, MI, {
            set(II) {
              sI(this.canvas, {
                type: RI,
                property: MI,
                args: [II],
                setter: !0
              })
            }
          });
          eI.push(WI)
        }
      return eI
    }
    const Eg = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      kg = "undefined" !== typeof self && self.Blob && new Blob([Eg], {
        type: "text/javascript;charset=utf-8"
      });

    function bg(II) {
      let RI;
      try {
        if (RI = kg && (self.URL || self.webkitURL).createObjectURL(kg), !RI) throw "";
        const sI = new Worker(RI, {
          name: null == II ? void 0 : II.name
        });
        return sI.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(RI)
        })), sI
      } catch (sI) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Eg), {
          name: null == II ? void 0 : II.name
        })
      } finally {
        RI && (self.URL || self.webkitURL).revokeObjectURL(RI)
      }
    }
    class xg {
      constructor(II) {
        TI(this, "pendingCanvasMutations", new Map), TI(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), TI(this, "mirror"), TI(this, "mutationCb"), TI(this, "resetObservers"), TI(this, "frozen", !1), TI(this, "locked", !1), TI(this, "processMutation", ((II, RI) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(RI)
        }));
        const {
          sampling: RI = "all",
          win: sI,
          blockClass: WI,
          blockSelector: QI,
          recordCanvas: eI,
          dataURLOptions: gI
        } = II;
        this.mutationCb = II.mutationCb, this.mirror = II.mirror, eI && "all" === RI && this.initCanvasMutationObserver(sI, WI, QI), eI && "number" === typeof RI && this.initCanvasFPSObserver(RI, sI, WI, QI, {
          dataURLOptions: gI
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
      initCanvasFPSObserver(II, RI, sI, WI, QI) {
        const TI = Xg(RI, sI, WI, !0),
          eI = new Map,
          gI = new bg;
        gI.onmessage = II => {
          const {
            id: RI
          } = II.data;
          if (eI.set(RI, !1), !("base64" in II.data)) return;
          const {
            base64: sI,
            type: WI,
            width: QI,
            height: TI
          } = II.data;
          this.mutationCb({
            id: RI,
            type: Ce["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, QI, TI]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: sI
                  }],
                  type: WI
                }]
              }, 0, 0]
            }]
          })
        };
        const MI = 1e3 / II;
        let OI, lI = 0;
        const AI = II => {
          lI && II - lI < MI || (lI = II, (() => {
            const II = [];
            return RI.document.querySelectorAll("canvas").forEach((RI => {
              Oe(RI, sI, WI, !0) || II.push(RI)
            })), II
          })().forEach((async II => {
            var RI;
            const sI = this.mirror.getId(II);
            if (eI.get(sI)) return;
            if (0 === II.width || 0 === II.height) return;
            if (eI.set(sI, !0), ["webgl", "webgl2"].includes(II.__context)) {
              const sI = II.getContext(II.__context);
              !1 === (null == (RI = null == sI ? void 0 : sI.getContextAttributes()) ? void 0 : RI.preserveDrawingBuffer) && sI.clear(sI.COLOR_BUFFER_BIT)
            }
            const WI = await createImageBitmap(II);
            gI.postMessage({
              id: sI,
              bitmap: WI,
              width: II.width,
              height: II.height,
              dataURLOptions: QI.dataURLOptions
            }, [WI])
          }))), OI = requestAnimationFrame(AI)
        };
        OI = requestAnimationFrame(AI), this.resetObservers = () => {
          TI(), cancelAnimationFrame(OI)
        }
      }
      initCanvasMutationObserver(II, RI, sI) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const WI = Xg(II, RI, sI, !1),
          QI = function(II, RI, sI, WI) {
            const QI = [],
              TI = Object.getOwnPropertyNames(RI.CanvasRenderingContext2D.prototype);
            for (const eI of TI) try {
              if ("function" !== typeof RI.CanvasRenderingContext2D.prototype[eI]) continue;
              const TI = yT(RI.CanvasRenderingContext2D.prototype, eI, (function(QI) {
                return function() {
                  for (var TI = arguments.length, gI = new Array(TI), MI = 0; MI < TI; MI++) gI[MI] = arguments[MI];
                  return Oe(this.canvas, sI, WI, !0) || setTimeout((() => {
                    const sI = Jg(gI, RI, this);
                    II(this.canvas, {
                      type: Ce["2D"],
                      property: eI,
                      args: sI
                    })
                  }), 0), QI.apply(this, gI)
                }
              }));
              QI.push(TI)
            } catch {
              const sI = Qe(RI.CanvasRenderingContext2D.prototype, eI, {
                set(RI) {
                  II(this.canvas, {
                    type: Ce["2D"],
                    property: eI,
                    args: [RI],
                    setter: !0
                  })
                }
              });
              QI.push(sI)
            }
            return () => {
              QI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, RI, sI),
          TI = function(II, RI, sI, WI) {
            const QI = [];
            return "undefined" !== typeof RI.WebGLRenderingContext && QI.push(...wg(RI.WebGLRenderingContext.prototype, Ce.WebGL, II, sI, WI, RI)), "undefined" !== typeof RI.WebGL2RenderingContext && QI.push(...wg(RI.WebGL2RenderingContext.prototype, Ce.WebGL2, II, sI, WI, RI)), () => {
              QI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, RI, sI);
        this.resetObservers = () => {
          WI(), QI(), TI()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const II = RI => {
          this.rafStamps.latestId = RI, requestAnimationFrame(II)
        };
        requestAnimationFrame(II)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((II, RI) => {
          const sI = this.mirror.getId(RI);
          this.flushPendingCanvasMutationFor(RI, sI)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(II, RI) {
        if (this.frozen || this.locked) return;
        const sI = this.pendingCanvasMutations.get(II);
        if (!sI || -1 === RI) return;
        const WI = sI.map((II => {
            const {
              type: RI,
              ...sI
            } = II;
            return sI
          })),
          {
            type: QI
          } = sI[0];
        this.mutationCb({
          id: RI,
          type: QI,
          commands: WI
        }), this.pendingCanvasMutations.delete(II)
      }
    }
    class Sg {
      constructor(II) {
        TI(this, "trackedLinkElements", new WeakSet), TI(this, "mutationCb"), TI(this, "adoptedStyleSheetCb"), TI(this, "styleMirror", new pe), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb
      }
      attachLinkElement(II, RI) {
        "_cssText" in RI.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: RI.id,
            attributes: RI.attributes
          }]
        }), this.trackLinkElement(II)
      }
      trackLinkElement(II) {
        this.trackedLinkElements.has(II) || (this.trackedLinkElements.add(II), this.trackStylesheetInLinkElement(II))
      }
      adoptStyleSheets(II, RI) {
        if (0 === II.length) return;
        const sI = {
            id: RI,
            styleIds: []
          },
          WI = [];
        for (const QI of II) {
          let II;
          this.styleMirror.has(QI) ? II = this.styleMirror.getId(QI) : (II = this.styleMirror.add(QI), WI.push({
            styleId: II,
            rules: Array.from(QI.rules || CSSRule, ((II, RI) => ({
              rule: pI(II, QI.href),
              index: RI
            })))
          })), sI.styleIds.push(II)
        }
        WI.length > 0 && (sI.styles = WI), this.adoptedStyleSheetCb(sI)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(II) {}
    }
    class Hg {
      constructor() {
        TI(this, "nodeMap", new WeakMap), TI(this, "active", !1)
      }
      inOtherBuffer(II, RI) {
        const sI = this.nodeMap.get(II);
        return sI && Array.from(sI).some((II => II !== RI))
      }
      add(II, RI) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(RI))
      }
      destroy() {}
    }
    let pg, vg, Kg, rg = !1;
    try {
      if (2 !== Array.from([1], (II => 2 * II))[0]) {
        const II = document.createElement("iframe");
        document.body.appendChild(II), Array.from = (null == (WI = II.contentWindow) ? void 0 : WI.Array.from) || Array.from, document.body.removeChild(II)
      }
    } catch (zM) {
      console.debug("Unable to override Array.from", zM)
    }
    const dg = KI();

    function jg() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: RI,
        checkoutEveryNms: sI,
        checkoutEveryNth: WI,
        blockClass: QI = "rr-block",
        blockSelector: TI = null,
        ignoreClass: eI = "rr-ignore",
        ignoreSelector: gI = null,
        maskTextClass: MI = "rr-mask",
        maskTextSelector: OI = null,
        inlineStylesheet: lI = !0,
        maskAllInputs: AI,
        maskInputOptions: cI,
        slimDOMOptions: zI,
        maskInputFn: JI,
        maskTextFn: qI,
        hooks: XI,
        packFn: wI,
        sampling: EI = {},
        dataURLOptions: kI = {},
        mousemoveWait: bI,
        recordDOM: xI = !0,
        recordCanvas: SI = !1,
        recordCrossOriginIframes: HI = !1,
        recordAfter: pI = ("DOMContentLoaded" === II.recordAfter ? II.recordAfter : "load"),
        userTriggeredOnInput: KI = !1,
        collectFonts: rI = !1,
        inlineImages: dI = !1,
        plugins: jI,
        keepIframeSrcFn: nI = () => !1,
        ignoreCSSAttributes: ZI = new Set([]),
        errorHandler: LI
      } = II;
      Ye = LI;
      const CI = !HI || window.parent === window;
      let FI = !1;
      if (!CI) try {
        window.parent.document && (FI = !1)
      } catch (aI) {
        FI = !0
      }
      if (CI && !RI) throw new Error("emit function is required");
      if (!CI && !FI) return () => {};
      void 0 !== bI && void 0 === EI.mousemove && (EI.mousemove = bI), dg.reset();
      const iI = !0 === AI ? {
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
        } : void 0 !== cI ? cI : {
          password: !0
        },
        mI = gR(zI);
      let VI;
      Je();
      let DI = 0;
      const BI = II => {
        for (const RI of jI || []) RI.eventProcessor && (II = RI.eventProcessor(II));
        return wI && !FI && (II = wI(II)), II
      };
      pg = (II, QI) => {
        var TI;
        const eI = II;
        if (eI.timestamp = PT(), !(null == (TI = Ge[0]) ? void 0 : TI.isFrozen()) || eI.type === je.FullSnapshot || eI.type === je.IncrementalSnapshot && eI.data.source === ne.Mutation || Ge.forEach((II => II.unfreeze())), CI) null == RI || RI(BI(eI), QI);
        else if (FI) {
          const II = {
            type: "rrweb",
            event: BI(eI),
            origin: window.location.origin,
            isCheckout: QI
          };
          window.parent.postMessage(II, "*")
        }
        if (eI.type === je.FullSnapshot) VI = eI, DI = 0;
        else if (eI.type === je.IncrementalSnapshot) {
          if (eI.data.source === ne.Mutation && eI.data.isAttachIframe) return;
          DI++;
          const II = WI && DI >= WI,
            RI = sI && eI.timestamp - VI.timestamp > sI;
          (II || RI) && vg(!0)
        }
      };
      const tI = II => {
          pg({
            type: je.IncrementalSnapshot,
            data: {
              source: ne.Mutation,
              ...II
            }
          })
        },
        fI = II => pg({
          type: je.IncrementalSnapshot,
          data: {
            source: ne.Scroll,
            ...II
          }
        }),
        YI = II => pg({
          type: je.IncrementalSnapshot,
          data: {
            source: ne.CanvasMutation,
            ...II
          }
        }),
        UI = new Sg({
          mutationCb: tI,
          adoptedStyleSheetCb: II => pg({
            type: je.IncrementalSnapshot,
            data: {
              source: ne.AdoptedStyleSheet,
              ...II
            }
          })
        }),
        GI = new eg({
          mirror: dg,
          mutationCb: tI,
          stylesheetManager: UI,
          recordCrossOriginIframes: HI,
          wrappedEmit: pg
        });
      for (const vI of jI || []) vI.getMirror && vI.getMirror({
        nodeMirror: dg,
        crossOriginIframeMirror: GI.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: GI.crossOriginIframeStyleMirror
      });
      const uI = new Hg;
      Kg = new xg({
        recordCanvas: SI,
        mutationCb: YI,
        win: window,
        blockClass: QI,
        blockSelector: TI,
        mirror: dg,
        sampling: EI.canvas,
        dataURLOptions: kI
      });
      const NI = new gg({
        mutationCb: tI,
        scrollCb: fI,
        bypassOptions: {
          blockClass: QI,
          blockSelector: TI,
          maskTextClass: MI,
          maskTextSelector: OI,
          inlineStylesheet: lI,
          maskInputOptions: iI,
          dataURLOptions: kI,
          maskTextFn: qI,
          maskInputFn: JI,
          recordCanvas: SI,
          inlineImages: dI,
          sampling: EI,
          slimDOMOptions: mI,
          iframeManager: GI,
          stylesheetManager: UI,
          canvasManager: Kg,
          keepIframeSrcFn: nI,
          processedNodeManager: uI
        },
        mirror: dg
      });
      vg = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!xI) return;
        pg({
          type: je.Meta,
          data: {
            href: window.location.href,
            width: ge(),
            height: ee()
          }
        }, II), UI.reset(), NI.init(), Ge.forEach((II => II.lock()));
        const RI = function(II, RI) {
          const {
            mirror: sI = new vI,
            blockClass: WI = "rr-block",
            blockSelector: QI = null,
            maskTextClass: TI = "rr-mask",
            maskTextSelector: eI = null,
            inlineStylesheet: gI = !0,
            inlineImages: MI = !1,
            recordCanvas: OI = !1,
            maskAllInputs: lI = !1,
            maskTextFn: AI,
            maskInputFn: cI,
            slimDOM: zI = !1,
            dataURLOptions: JI,
            preserveWhiteSpace: qI,
            onSerialize: XI,
            onIframeLoad: wI,
            iframeLoadTimeout: EI,
            onStylesheetLoad: kI,
            stylesheetLoadTimeout: bI,
            keepIframeSrcFn: xI = () => !1
          } = RI;
          return MR(II, {
            doc: II,
            mirror: sI,
            blockClass: WI,
            blockSelector: QI,
            maskTextClass: TI,
            maskTextSelector: eI,
            skipChild: !1,
            inlineStylesheet: gI,
            maskInputOptions: !0 === lI ? {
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
            } : !1 === lI ? {
              password: !0
            } : lI,
            maskTextFn: AI,
            maskInputFn: cI,
            slimDOMOptions: gR(zI),
            dataURLOptions: JI,
            inlineImages: MI,
            recordCanvas: OI,
            preserveWhiteSpace: qI,
            onSerialize: XI,
            onIframeLoad: wI,
            iframeLoadTimeout: EI,
            onStylesheetLoad: kI,
            stylesheetLoadTimeout: bI,
            keepIframeSrcFn: xI,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: dg,
          blockClass: QI,
          blockSelector: TI,
          maskTextClass: MI,
          maskTextSelector: OI,
          inlineStylesheet: lI,
          maskAllInputs: iI,
          maskTextFn: qI,
          maskInputFn: JI,
          slimDOM: mI,
          dataURLOptions: kI,
          recordCanvas: SI,
          inlineImages: dI,
          onSerialize: II => {
            we(II, dg) && GI.addIframe(II), Ee(II, dg) && UI.trackLinkElement(II), be(II) && NI.addShadowRoot(hT.shadowRoot(II), document)
          },
          onIframeLoad: (II, RI) => {
            GI.attachIframe(II, RI), NI.observeAttachShadow(II)
          },
          onStylesheetLoad: (II, RI) => {
            UI.attachLinkElement(II, RI)
          },
          keepIframeSrcFn: nI
        });
        if (!RI) return console.warn("Failed to snapshot the document");
        pg({
          type: je.FullSnapshot,
          data: {
            node: RI,
            initialOffset: Te(window)
          }
        }, II), Ge.forEach((II => II.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && UI.adoptStyleSheets(document.adoptedStyleSheets, dg.getId(document))
      };
      try {
        const II = [],
          RI = II => {
            var RI;
            return Ue(sg)({
              mutationCb: tI,
              mousemoveCb: (II, RI) => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: RI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.MouseInteraction,
                  ...II
                }
              }),
              scrollCb: fI,
              viewportResizeCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.ViewportResize,
                  ...II
                }
              }),
              inputCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.Input,
                  ...II
                }
              }),
              mediaInteractionCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.MediaInteraction,
                  ...II
                }
              }),
              styleSheetRuleCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.StyleSheetRule,
                  ...II
                }
              }),
              styleDeclarationCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.StyleDeclaration,
                  ...II
                }
              }),
              canvasMutationCb: YI,
              fontCb: II => pg({
                type: je.IncrementalSnapshot,
                data: {
                  source: ne.Font,
                  ...II
                }
              }),
              selectionCb: II => {
                pg({
                  type: je.IncrementalSnapshot,
                  data: {
                    source: ne.Selection,
                    ...II
                  }
                })
              },
              customElementCb: II => {
                pg({
                  type: je.IncrementalSnapshot,
                  data: {
                    source: ne.CustomElement,
                    ...II
                  }
                })
              },
              blockClass: QI,
              ignoreClass: eI,
              ignoreSelector: gI,
              maskTextClass: MI,
              maskTextSelector: OI,
              maskInputOptions: iI,
              inlineStylesheet: lI,
              sampling: EI,
              recordDOM: xI,
              recordCanvas: SI,
              inlineImages: dI,
              userTriggeredOnInput: KI,
              collectFonts: rI,
              doc: II,
              maskInputFn: JI,
              maskTextFn: qI,
              keepIframeSrcFn: nI,
              blockSelector: TI,
              slimDOMOptions: mI,
              dataURLOptions: kI,
              mirror: dg,
              iframeManager: GI,
              stylesheetManager: UI,
              shadowDomManager: NI,
              processedNodeManager: uI,
              canvasManager: Kg,
              ignoreCSSAttributes: ZI,
              plugins: (null == (RI = null == jI ? void 0 : jI.filter((II => II.observer))) ? void 0 : RI.map((II => ({
                observer: II.observer,
                options: II.options,
                callback: RI => pg({
                  type: je.Plugin,
                  data: {
                    plugin: II.name,
                    payload: RI
                  }
                })
              })))) || []
            }, XI)
          };
        GI.addLoadListener((sI => {
          try {
            II.push(RI(sI.contentDocument))
          } catch (WI) {
            console.warn(WI)
          }
        }));
        const sI = () => {
          vg(), II.push(RI(document)), rg = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? sI() : (II.push(Ie("DOMContentLoaded", (() => {
          pg({
            type: je.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === pI && sI()
        }))), II.push(Ie("load", (() => {
          pg({
            type: je.Load,
            data: {}
          }), "load" === pI && sI()
        }), window))), () => {
          II.forEach((II => {
            try {
              II()
            } catch (RI) {
              String(RI).toLowerCase().includes("cross-origin") || console.warn(RI)
            }
          })), uI.destroy(), rg = !1, Ye = void 0
        }
      } catch (oI) {
        console.warn(oI)
      }
    }

    function ng() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in RI.documentElement.style && !0 !== II.__forceSmoothScrollPolyfill__) return;
      const sI = II.HTMLElement || II.Element,
        WI = {
          scroll: II.scroll || II.scrollTo,
          scrollBy: II.scrollBy,
          elementScroll: sI.prototype.scroll || gI,
          scrollIntoView: sI.prototype.scrollIntoView
        },
        QI = II.performance && II.performance.now ? II.performance.now.bind(II.performance) : Date.now;
      const TI = (eI = II.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(eI) ? 1 : 0);
      var eI;

      function gI(II, RI) {
        this.scrollLeft = II, this.scrollTop = RI
      }

      function MI(II) {
        if (null === II || "object" !== typeof II || void 0 === II.behavior || "auto" === II.behavior || "instant" === II.behavior) return !0;
        if ("object" === typeof II && "smooth" === II.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + II.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function OI(II, RI) {
        return "Y" === RI ? II.clientHeight + TI < II.scrollHeight : "X" === RI ? II.clientWidth + TI < II.scrollWidth : void 0
      }

      function lI(RI, sI) {
        const WI = II.getComputedStyle(RI, null)["overflow" + sI];
        return "auto" === WI || "scroll" === WI
      }

      function AI(II) {
        const RI = OI(II, "Y") && lI(II, "Y"),
          sI = OI(II, "X") && lI(II, "X");
        return RI || sI
      }

      function cI(RI) {
        let sI, WI, TI, eI = (QI() - RI.startTime) / 468;
        var gI;
        eI = eI > 1 ? 1 : eI, gI = eI, sI = .5 * (1 - Math.cos(Math.PI * gI)), WI = RI.startX + (RI.x - RI.startX) * sI, TI = RI.startY + (RI.y - RI.startY) * sI, RI.method.call(RI.scrollable, WI, TI), WI === RI.x && TI === RI.y || II.requestAnimationFrame(cI.bind(II, RI))
      }

      function zI(sI, TI, eI) {
        let MI, OI, lI, AI;
        const zI = QI();
        sI === RI.body ? (MI = II, OI = II.scrollX || II.pageXOffset, lI = II.scrollY || II.pageYOffset, AI = WI.scroll) : (MI = sI, OI = sI.scrollLeft, lI = sI.scrollTop, AI = gI), cI({
          scrollable: MI,
          method: AI,
          startTime: zI,
          startX: OI,
          startY: lI,
          x: TI,
          y: eI
        })
      }
      II.scroll = II.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== MI(arguments[0]) ? zI.call(II, RI.body, void 0 !== arguments[0].left ? ~~arguments[0].left : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : II.scrollY || II.pageYOffset) : WI.scroll.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : II.scrollY || II.pageYOffset))
      }, II.scrollBy = function() {
        void 0 !== arguments[0] && (MI(arguments[0]) ? WI.scrollBy.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : zI.call(II, RI.body, ~~arguments[0].left + (II.scrollX || II.pageXOffset), ~~arguments[0].top + (II.scrollY || II.pageYOffset)))
      }, sI.prototype.scroll = sI.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === MI(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void WI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const II = arguments[0].left,
          RI = arguments[0].top;
        zI.call(this, this, "undefined" === typeof II ? this.scrollLeft : ~~II, "undefined" === typeof RI ? this.scrollTop : ~~RI)
      }, sI.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== MI(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : WI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, sI.prototype.scrollIntoView = function() {
        if (!0 === MI(arguments[0])) return void WI.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const sI = function(II) {
            for (; II !== RI.body && !1 === AI(II);) II = II.parentNode || II.host;
            return II
          }(this),
          QI = sI.getBoundingClientRect(),
          TI = this.getBoundingClientRect();
        sI !== RI.body ? (zI.call(this, sI, sI.scrollLeft + TI.left - QI.left, sI.scrollTop + TI.top - QI.top), "fixed" !== II.getComputedStyle(sI).position && II.scrollBy({
          left: QI.left,
          top: QI.top,
          behavior: "smooth"
        })) : II.scrollBy({
          left: TI.left,
          top: TI.top,
          behavior: "smooth"
        })
      }
    }
    jg.addCustomEvent = (II, RI) => {
      if (!rg) throw new Error("please add custom event after start recording");
      pg({
        type: je.Custom,
        data: {
          tag: II,
          payload: RI
        }
      })
    }, jg.freezePage = () => {
      Ge.forEach((II => II.freeze()))
    }, jg.takeFullSnapshot = II => {
      if (!rg) throw new Error("please take full snapshot after start recording");
      vg(II)
    }, jg.mirror = dg;
    class Zg {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          RI = arguments.length > 1 ? arguments[1] : void 0;
        TI(this, "timeOffset", 0), TI(this, "speed"), TI(this, "actions"), TI(this, "raf", null), TI(this, "lastTimestamp"), this.actions = II, this.speed = RI.speed
      }
      addAction(II) {
        const RI = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= II.delay) this.actions.push(II);
        else {
          const RI = this.findActionIndex(II);
          this.actions.splice(RI, 0, II)
        }
        RI && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const II = performance.now();
        for (this.timeOffset += (II - this.lastTimestamp) * this.speed, this.lastTimestamp = II; this.actions.length;) {
          const II = this.actions[0];
          if (!(this.timeOffset >= II.delay)) break;
          this.actions.shift(), II.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(II) {
        this.speed = II
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(II) {
        let RI = 0,
          sI = this.actions.length - 1;
        for (; RI <= sI;) {
          const WI = Math.floor((RI + sI) / 2);
          if (this.actions[WI].delay < II.delay) RI = WI + 1;
          else {
            if (!(this.actions[WI].delay > II.delay)) return WI + 1;
            sI = WI - 1
          }
        }
        return RI
      }
    }

    function Lg(II, RI) {
      if (II.type === je.IncrementalSnapshot && II.data.source === ne.MouseMove && II.data.positions && II.data.positions.length) {
        const sI = II.data.positions[0].timeOffset,
          WI = II.timestamp + sI;
        return II.delay = WI - RI, WI - RI
      }
      return II.delay = II.timestamp - RI, II.delay
    }

    function Cg(II, RI) {
      var sI = "function" == typeof Symbol && II[Symbol.iterator];
      if (!sI) return II;
      var WI, QI, TI = sI.call(II),
        eI = [];
      try {
        for (;
          (void 0 === RI || RI-- > 0) && !(WI = TI.next()).done;) eI.push(WI.value)
      } catch (gI) {
        QI = {
          error: gI
        }
      } finally {
        try {
          WI && !WI.done && (sI = TI.return) && sI.call(TI)
        } finally {
          if (QI) throw QI.error
        }
      }
      return eI
    }
    var Fg, ig;
    (ig = Fg || (Fg = {}))[ig.NotStarted = 0] = "NotStarted", ig[ig.Running = 1] = "Running", ig[ig.Stopped = 2] = "Stopped";
    var mg = {
      type: "xstate.init"
    };

    function Vg(II) {
      return void 0 === II ? [] : [].concat(II)
    }

    function Dg(II) {
      return {
        type: "xstate.assign",
        assignment: II
      }
    }

    function Bg(II, RI) {
      return "string" == typeof(II = "string" == typeof II && RI && RI[II] ? RI[II] : II) ? {
        type: II
      } : "function" == typeof II ? {
        type: II.name,
        exec: II
      } : II
    }

    function tg(II) {
      return function(RI) {
        return II === RI
      }
    }

    function fg(II) {
      return "string" == typeof II ? {
        type: II
      } : II
    }

    function Yg(II, RI) {
      return {
        value: II,
        context: RI,
        actions: [],
        changed: !1,
        matches: tg(II)
      }
    }

    function Ug(II, RI, sI) {
      var WI = RI,
        QI = !1;
      return [II.filter((function(II) {
        if ("xstate.assign" === II.type) {
          QI = !0;
          var RI = Object.assign({}, WI);
          return "function" == typeof II.assignment ? RI = II.assignment(WI, sI) : Object.keys(II.assignment).forEach((function(QI) {
            RI[QI] = "function" == typeof II.assignment[QI] ? II.assignment[QI](WI, sI) : II.assignment[QI]
          })), WI = RI, !1
        }
        return !0
      })), WI, QI]
    }

    function Gg(II, RI) {
      void 0 === RI && (RI = {});
      var sI = Cg(Ug(Vg(II.states[II.initial].entry).map((function(II) {
          return Bg(II, RI.actions)
        })), II.context, mg), 2),
        WI = sI[0],
        QI = sI[1],
        TI = {
          config: II,
          _options: RI,
          initialState: {
            value: II.initial,
            actions: WI,
            context: QI,
            matches: tg(II.initial)
          },
          transition: function(RI, sI) {
            var WI, QI, eI = "string" == typeof RI ? {
                value: RI,
                context: II.context
              } : RI,
              gI = eI.value,
              MI = eI.context,
              OI = fg(sI),
              lI = II.states[gI];
            if (lI.on) {
              var AI = Vg(lI.on[OI.type]);
              try {
                for (var cI = function(II) {
                    var RI = "function" == typeof Symbol && Symbol.iterator,
                      sI = RI && II[RI],
                      WI = 0;
                    if (sI) return sI.call(II);
                    if (II && "number" == typeof II.length) return {
                      next: function() {
                        return II && WI >= II.length && (II = void 0), {
                          value: II && II[WI++],
                          done: !II
                        }
                      }
                    };
                    throw new TypeError(RI ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(AI), zI = cI.next(); !zI.done; zI = cI.next()) {
                  var JI = zI.value;
                  if (void 0 === JI) return Yg(gI, MI);
                  var qI = "string" == typeof JI ? {
                      target: JI
                    } : JI,
                    XI = qI.target,
                    wI = qI.actions,
                    EI = void 0 === wI ? [] : wI,
                    kI = qI.cond,
                    bI = void 0 === kI ? function() {
                      return !0
                    } : kI,
                    xI = void 0 === XI,
                    SI = null != XI ? XI : gI,
                    HI = II.states[SI];
                  if (bI(MI, OI)) {
                    var pI = Cg(Ug((xI ? Vg(EI) : [].concat(lI.exit, EI, HI.entry).filter((function(II) {
                        return II
                      }))).map((function(II) {
                        return Bg(II, TI._options.actions)
                      })), MI, OI), 3),
                      vI = pI[0],
                      KI = pI[1],
                      rI = pI[2],
                      dI = null != XI ? XI : gI;
                    return {
                      value: dI,
                      context: KI,
                      actions: vI,
                      changed: XI !== gI || vI.length > 0 || rI,
                      matches: tg(dI)
                    }
                  }
                }
              } catch (ig) {
                WI = {
                  error: ig
                }
              } finally {
                try {
                  zI && !zI.done && (QI = cI.return) && QI.call(cI)
                } finally {
                  if (WI) throw WI.error
                }
              }
            }
            return Yg(gI, MI)
          }
        };
      return TI
    }
    var ug = function(II, RI) {
      return II.actions.forEach((function(sI) {
        var WI = sI.exec;
        return WI && WI(II.context, RI)
      }))
    };

    function Ng(II) {
      var RI = II.initialState,
        sI = Fg.NotStarted,
        WI = new Set,
        QI = {
          _machine: II,
          send: function(QI) {
            sI === Fg.Running && (RI = II.transition(RI, QI), ug(RI, fg(QI)), WI.forEach((function(II) {
              return II(RI)
            })))
          },
          subscribe: function(II) {
            return WI.add(II), II(RI), {
              unsubscribe: function() {
                return WI.delete(II)
              }
            }
          },
          start: function(WI) {
            if (WI) {
              var TI = "object" == typeof WI ? WI : {
                context: II.config.context,
                value: WI
              };
              RI = {
                value: TI.value,
                actions: [],
                context: TI.context,
                matches: tg(TI.value)
              }
            }
            return sI = Fg.Running, ug(RI, mg), QI
          },
          stop: function() {
            return sI = Fg.Stopped, WI.clear(), QI
          },
          get state() {
            return RI
          },
          get status() {
            return sI
          }
        };
      return QI
    }

    function ag(II, RI) {
      let {
        getCastFn: sI,
        applyEventsSynchronously: WI,
        emitter: QI
      } = RI;
      return Ng(Gg({
        id: "player",
        context: II,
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
          castEvent: Dg({
            lastPlayedEvent: (II, RI) => "CAST_EVENT" === RI.type ? RI.payload.event : II.lastPlayedEvent
          }),
          recordTimeOffset: Dg(((II, RI) => {
            let sI = II.timeOffset;
            return "payload" in RI && "timeOffset" in RI.payload && (sI = RI.payload.timeOffset), {
              ...II,
              timeOffset: sI,
              baselineTime: II.events[0].timestamp + sI
            }
          })),
          play(II) {
            var RI;
            const {
              timer: TI,
              events: eI,
              baselineTime: gI,
              lastPlayedEvent: MI
            } = II;
            TI.clear();
            for (const sI of eI) Lg(sI, gI);
            const OI = function(II, RI) {
              for (let sI = II.length - 1; sI >= 0; sI--) {
                const WI = II[sI];
                if (WI.type === je.Meta && WI.timestamp <= RI) return II.slice(sI)
              }
              return II
            }(eI, gI);
            let lI = null == MI ? void 0 : MI.timestamp;
            (null == MI ? void 0 : MI.type) === je.IncrementalSnapshot && MI.data.source === ne.MouseMove && (lI = MI.timestamp + (null == (RI = MI.data.positions[0]) ? void 0 : RI.timeOffset)), gI < (lI || 0) && QI.emit(ie.PlayBack);
            const AI = new Array;
            for (const WI of OI)
              if (!(lI && lI < gI && (WI.timestamp <= lI || WI === MI)))
                if (WI.timestamp < gI) AI.push(WI);
                else {
                  const II = sI(WI, !1);
                  TI.addAction({
                    doAction: () => {
                      II()
                    },
                    delay: WI.delay
                  })
                } WI(AI), QI.emit(ie.Flush), TI.start()
          },
          pause(II) {
            II.timer.clear()
          },
          resetLastPlayedEvent: Dg((II => ({
            ...II,
            lastPlayedEvent: null
          }))),
          startLive: Dg({
            baselineTime: (II, RI) => (II.timer.start(), "TO_LIVE" === RI.type && RI.payload.baselineTime ? RI.payload.baselineTime : Date.now())
          }),
          addEvent: Dg(((II, RI) => {
            const {
              baselineTime: WI,
              timer: QI,
              events: TI
            } = II;
            if ("ADD_EVENT" === RI.type) {
              const {
                event: II
              } = RI.payload;
              Lg(II, WI);
              let eI = TI.length - 1;
              if (!TI[eI] || TI[eI].timestamp <= II.timestamp) TI.push(II);
              else {
                let RI = -1,
                  sI = 0;
                for (; sI <= eI;) {
                  const RI = Math.floor((sI + eI) / 2);
                  TI[RI].timestamp <= II.timestamp ? sI = RI + 1 : eI = RI - 1
                } - 1 === RI && (RI = sI), TI.splice(RI, 0, II)
              }
              const gI = II.timestamp < WI,
                MI = sI(II, gI);
              gI ? MI() : QI.isActive() && QI.addAction({
                doAction: () => {
                  MI()
                },
                delay: II.delay
              })
            }
            return {
              ...II,
              events: TI
            }
          }))
        }
      }))
    }
    const og = new Map;

    function Pg(II, RI) {
      let sI = og.get(II);
      return sI || (sI = new Map, og.set(II, sI)), sI.has(RI) || sI.set(RI, []), sI.get(RI)
    }

    function yg(II, RI, sI) {
      return async WI => {
        if (WI && "object" === typeof WI && "rr_type" in WI) {
          if (sI && (sI.isUnchanged = !1), "ImageBitmap" === WI.rr_type && "args" in WI) {
            const QI = await yg(II, RI, sI)(WI.args);
            return await createImageBitmap.apply(null, QI)
          }
          if ("index" in WI) {
            if (sI || null === RI) return WI;
            const {
              rr_type: II,
              index: QI
            } = WI;
            return Pg(RI, II)[QI]
          }
          if ("args" in WI) {
            const {
              rr_type: QI,
              args: TI
            } = WI;
            return new(0, window[QI])(...await Promise.all(TI.map(yg(II, RI, sI))))
          }
          if ("base64" in WI) return function(II) {
            var RI, sI, WI, QI, TI, eI = .75 * II.length,
              gI = II.length,
              MI = 0;
            "=" === II[II.length - 1] && (eI--, "=" === II[II.length - 2] && eI--);
            var OI = new ArrayBuffer(eI),
              lI = new Uint8Array(OI);
            for (RI = 0; RI < gI; RI += 4) sI = Og[II.charCodeAt(RI)], WI = Og[II.charCodeAt(RI + 1)], QI = Og[II.charCodeAt(RI + 2)], TI = Og[II.charCodeAt(RI + 3)], lI[MI++] = sI << 2 | WI >> 4, lI[MI++] = (15 & WI) << 4 | QI >> 2, lI[MI++] = (3 & QI) << 6 | 63 & TI;
            return OI
          }(WI.base64);
          if ("src" in WI) {
            const RI = II.get(WI.src);
            if (RI) return RI;
            {
              const RI = new Image;
              return RI.src = WI.src, II.set(WI.src, RI), RI
            }
          }
          if ("data" in WI && "Blob" === WI.rr_type) {
            const QI = await Promise.all(WI.data.map(yg(II, RI, sI)));
            return new Blob(QI, {
              type: WI.type
            })
          }
        } else if (Array.isArray(WI)) {
          return await Promise.all(WI.map(yg(II, RI, sI)))
        }
        return WI
      }
    }
    const hg = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function IM(II) {
      let {
        mutation: RI,
        target: sI,
        type: WI,
        imageMap: QI,
        errorHandler: TI
      } = II;
      try {
        const II = function(II, RI) {
          try {
            return RI === Ce.WebGL ? II.getContext("webgl") || II.getContext("experimental-webgl") : II.getContext("webgl2")
          } catch (sI) {
            return null
          }
        }(sI, WI);
        if (!II) return;
        if (RI.setter) return void(II[RI.property] = RI.args[0]);
        const TI = II[RI.property],
          eI = await Promise.all(RI.args.map(yg(QI, II)));
        ! function(II, RI) {
          if (!(null == RI ? void 0 : RI.constructor)) return;
          const {
            name: sI
          } = RI.constructor;
          if (!hg.includes(sI)) return;
          const WI = Pg(II, sI);
          WI.includes(RI) || WI.push(RI)
        }(II, TI.apply(II, eI))
      } catch (eI) {
        TI(RI, eI)
      }
    }
    async function RM(II) {
      let {
        event: RI,
        mutation: sI,
        target: WI,
        imageMap: QI,
        canvasEventMap: TI,
        errorHandler: eI
      } = II;
      try {
        const II = TI.get(RI) || sI,
          gI = "commands" in II ? II.commands : [II];
        if ([Ce.WebGL, Ce.WebGL2].includes(sI.type)) {
          for (let II = 0; II < gI.length; II++) {
            const RI = gI[II];
            await IM({
              mutation: RI,
              type: sI.type,
              target: WI,
              imageMap: QI,
              errorHandler: eI
            })
          }
          return
        }
        await async function(II) {
          let {
            event: RI,
            mutations: sI,
            target: WI,
            imageMap: QI,
            errorHandler: TI
          } = II;
          const eI = WI.getContext("2d");
          if (!eI) return void TI(sI[0], new Error("Canvas context is null"));
          const gI = sI.map((async II => Promise.all(II.args.map(yg(QI, eI)))));
          (await Promise.all(gI)).forEach(((II, WI) => {
            const gI = sI[WI];
            try {
              if (gI.setter) return void(eI[gI.property] = gI.args[0]);
              const sI = eI[gI.property];
              "drawImage" === gI.property && "string" === typeof gI.args[0] ? (QI.get(RI), sI.apply(eI, gI.args)) : sI.apply(eI, II)
            } catch (MI) {
              TI(gI, MI)
            }
          }))
        }({
          event: RI,
          mutations: gI,
          target: WI,
          imageMap: QI,
          errorHandler: eI
        })
      } catch (gI) {
        eI(sI, gI)
      }
    }
    class sM {
      constructor(II) {
        TI(this, "mediaMap", new Map), TI(this, "warn"), TI(this, "service"), TI(this, "speedService"), TI(this, "emitter"), TI(this, "getCurrentTime"), TI(this, "metadataCallbackMap", new Map), this.warn = II.warn, this.service = II.service, this.speedService = II.speedService, this.emitter = II.emitter, this.getCurrentTime = II.getCurrentTime, this.emitter.on(ie.Start, this.start.bind(this)), this.emitter.on(ie.SkipStart, this.start.bind(this)), this.emitter.on(ie.Pause, this.pause.bind(this)), this.emitter.on(ie.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((RI, sI) => {
          this.syncTargetWithState(sI), II.pause && sI.pause()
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
      seekTo(II) {
        let {
          time: RI,
          target: sI,
          mediaState: WI
        } = II;
        if (WI.isPlaying) {
          const II = (RI - WI.lastInteractionTimeOffset) / 1e3 * WI.playbackRate,
            QI = "duration" in sI && sI.duration;
          if (Number.isNaN(QI)) return void this.waitForMetadata(sI);
          let TI = WI.currentTimeAtLastInteraction + II;
          sI.loop && !1 !== QI && (TI %= QI), sI.currentTime = TI
        } else sI.pause(), sI.currentTime = WI.currentTimeAtLastInteraction
      }
      waitForMetadata(II) {
        if (this.metadataCallbackMap.has(II)) return;
        if (!("addEventListener" in II)) return;
        const RI = () => {
          this.metadataCallbackMap.delete(II);
          const RI = this.mediaMap.get(II);
          RI && this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: RI
          })
        };
        this.metadataCallbackMap.set(II, RI), II.addEventListener("loadedmetadata", RI, {
          once: !0
        })
      }
      getMediaStateFromMutation(II) {
        let {
          target: RI,
          timeOffset: sI,
          mutation: WI
        } = II;
        const QI = this.mediaMap.get(RI),
          {
            type: TI,
            playbackRate: eI,
            currentTime: gI,
            muted: MI,
            volume: OI,
            loop: lI
          } = WI;
        return {
          isPlaying: TI === Fe.Play || TI !== Fe.Pause && ((null == QI ? void 0 : QI.isPlaying) || null !== RI.getAttribute("autoplay")),
          currentTimeAtLastInteraction: gI ?? (null == QI ? void 0 : QI.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: sI,
          playbackRate: eI ?? (null == QI ? void 0 : QI.playbackRate) ?? 1,
          volume: OI ?? (null == QI ? void 0 : QI.volume) ?? 1,
          muted: MI ?? (null == QI ? void 0 : QI.muted) ?? null === RI.getAttribute("muted"),
          loop: lI ?? (null == QI ? void 0 : QI.loop) ?? null === RI.getAttribute("loop")
        }
      }
      syncTargetWithState(II) {
        const RI = this.mediaMap.get(II);
        if (!RI) return;
        const {
          muted: sI,
          loop: WI,
          volume: QI,
          isPlaying: TI
        } = RI, eI = this.service.state.matches("paused"), gI = RI.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: RI
          }), II.volume !== QI && (II.volume = QI), II.muted = sI, II.loop = WI, II.playbackRate !== gI && (II.playbackRate = gI), TI && !eI ? II.play() : II.pause()
        } catch (MI) {
          this.warn(`Failed to replay media interactions: ${MI.message||MI}`)
        }
      }
      addMediaElements(II, RI, sI) {
        if (!["AUDIO", "VIDEO"].includes(II.nodeName)) return;
        const WI = II,
          QI = sI.getMeta(WI);
        if (!QI || !("attributes" in QI)) return;
        const TI = this.service.state.matches("paused"),
          eI = QI.attributes;
        let gI = !1;
        gI = eI.rr_mediaState ? "played" === eI.rr_mediaState : null !== WI.getAttribute("autoplay"), gI && TI && WI.pause();
        let MI = 1;
        "number" === typeof eI.rr_mediaPlaybackRate && (MI = eI.rr_mediaPlaybackRate);
        let OI = !1;
        OI = "boolean" === typeof eI.rr_mediaMuted ? eI.rr_mediaMuted : null !== WI.getAttribute("muted");
        let lI = !1;
        lI = "boolean" === typeof eI.rr_mediaLoop ? eI.rr_mediaLoop : null !== WI.getAttribute("loop");
        let AI = 1;
        "number" === typeof eI.rr_mediaVolume && (AI = eI.rr_mediaVolume);
        let cI = 0;
        "number" === typeof eI.rr_mediaCurrentTime && (cI = eI.rr_mediaCurrentTime), this.mediaMap.set(WI, {
          isPlaying: gI,
          currentTimeAtLastInteraction: cI,
          lastInteractionTimeOffset: RI,
          playbackRate: MI,
          volume: AI,
          muted: OI,
          loop: lI
        }), this.syncTargetWithState(WI)
      }
      mediaMutation(II) {
        let {
          target: RI,
          timeOffset: sI,
          mutation: WI
        } = II;
        this.mediaMap.set(RI, this.getMediaStateFromMutation({
          target: RI,
          timeOffset: sI,
          mutation: WI
        })), this.syncTargetWithState(RI)
      }
      isSupportedMediaElement(II) {
        return ["AUDIO", "VIDEO"].includes(II.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function WM(II, RI) {
      if ("DIALOG" !== II.nodeName || II instanceof sT) return;
      const sI = II,
        WI = sI.open,
        QI = WI && sI.matches("dialog:modal"),
        TI = sI.getAttribute("rr_open_mode"),
        eI = "string" === typeof(null == RI ? void 0 : RI.attributes.open) || "string" === typeof sI.getAttribute("open"),
        gI = "modal" === TI;
      WI && !(QI && "non-modal" === TI || !QI && gI) || (sI.isConnected ? (WI && sI.close(), eI && (gI ? sI.showModal() : sI.show())) : console.warn("dialog is not attached to the dom", sI))
    }

    function QM(II, RI) {
      if ("DIALOG" !== II.nodeName || II instanceof sT) return;
      const sI = II;
      sI.isConnected ? null === RI.attributes.open && (sI.removeAttribute("open"), sI.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", sI)
    }
    const TM = function(II) {
        return {
          all: II = II || new Map,
          on: function(RI, sI) {
            var WI = II.get(RI);
            WI ? WI.push(sI) : II.set(RI, [sI])
          },
          off: function(RI, sI) {
            var WI = II.get(RI);
            WI && (sI ? WI.splice(WI.indexOf(sI) >>> 0, 1) : II.set(RI, []))
          },
          emit: function(RI, sI) {
            var WI = II.get(RI);
            WI && WI.slice().map((function(II) {
              II(sI)
            })), (WI = II.get("*")) && WI.slice().map((function(II) {
              II(RI, sI)
            }))
          }
        }
      },
      eM = "[replayer]",
      gM = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function MM(II) {
      return II.type == je.IncrementalSnapshot && (II.data.source == ne.TouchMove || II.data.source == ne.MouseInteraction && II.data.type == Ze.TouchStart)
    }
    class OM {
      constructor(II, RI) {
        var sI = this;
        if (TI(this, "wrapper"), TI(this, "iframe"), TI(this, "UNSAFE_replayCanvas", !1), TI(this, "service"), TI(this, "speedService"), TI(this, "config"), TI(this, "usingVirtualDom", !1), TI(this, "virtualDom", new pT), TI(this, "mouse"), TI(this, "mouseTail", null), TI(this, "tailPositions", []), TI(this, "emitter", TM()), TI(this, "nextUserInteractionEvent"), TI(this, "legacy_missingNodeRetryMap", {}), TI(this, "cache", hs()), TI(this, "imageMap", new Map), TI(this, "canvasEventMap", new Map), TI(this, "mirror", KI()), TI(this, "styleMirror", new pe), TI(this, "mediaManager"), TI(this, "firstFullSnapshot", null), TI(this, "newDocumentQueue", []), TI(this, "mousePos", null), TI(this, "touchActive", null), TI(this, "lastMouseDownEvent", null), TI(this, "lastHoveredRootNode"), TI(this, "lastSelectionData", null), TI(this, "constructedStyleMutations", []), TI(this, "adoptedStyleSheets", []), TI(this, "handleResize", (II => {
            this.iframe.style.display = "inherit";
            for (const RI of [this.mouseTail, this.iframe]) RI && (RI.setAttribute("width", String(II.width)), RI.setAttribute("height", String(II.height)))
          })), TI(this, "applyEventsSynchronously", (II => {
            for (const RI of II) {
              switch (RI.type) {
                case je.DomContentLoaded:
                case je.Load:
                  continue;
                case je.FullSnapshot:
                case je.Meta:
                case je.Plugin:
                case je.IncrementalSnapshot:
              }
              this.getCastFn(RI, !0)()
            }
          })), TI(this, "getCastFn", (function(II) {
            let RI, WI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (II.type) {
              case je.DomContentLoaded:
              case je.Load:
                break;
              case je.Custom:
                RI = () => {
                  sI.emitter.emit(ie.CustomEvent, II)
                };
                break;
              case je.Meta:
                RI = () => sI.emitter.emit(ie.Resize, {
                  width: II.data.width,
                  height: II.data.height
                });
                break;
              case je.FullSnapshot:
                RI = () => {
                  var RI;
                  if (sI.firstFullSnapshot) {
                    if (sI.firstFullSnapshot === II) return void(sI.firstFullSnapshot = !0)
                  } else sI.firstFullSnapshot = !0;
                  sI.mediaManager.reset(), sI.styleMirror.reset(), sI.rebuildFullSnapshot(II, WI), null == (RI = sI.iframe.contentWindow) || RI.scrollTo(II.data.initialOffset)
                };
                break;
              case je.IncrementalSnapshot:
                RI = () => {
                  if (sI.applyIncremental(II, WI), !WI && (II === sI.nextUserInteractionEvent && (sI.nextUserInteractionEvent = null, sI.backToNormal()), sI.config.skipInactive && !sI.nextUserInteractionEvent)) {
                    for (const RI of sI.service.state.context.events)
                      if (!(RI.timestamp <= II.timestamp) && sI.isUserInteraction(RI)) {
                        RI.delay - II.delay > sI.config.inactivePeriodThreshold * sI.speedService.state.context.timer.speed && (sI.nextUserInteractionEvent = RI);
                        break
                      } if (sI.nextUserInteractionEvent) {
                      const RI = sI.nextUserInteractionEvent.delay - II.delay,
                        WI = {
                          speed: Math.min(Math.round(RI / 5e3), sI.config.maxSpeed)
                        };
                      sI.speedService.send({
                        type: "FAST_FORWARD",
                        payload: WI
                      }), sI.emitter.emit(ie.SkipStart, WI)
                    }
                  }
                }
            }
            return () => {
              RI && RI();
              for (const RI of sI.config.plugins || []) RI.handler && RI.handler(II, WI, {
                replayer: sI
              });
              sI.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: II
                }
              });
              const QI = sI.service.state.context.events.length - 1;
              if (!sI.config.liveMode && II === sI.service.state.context.events[QI]) {
                const RI = () => {
                  QI < sI.service.state.context.events.length - 1 || (sI.backToNormal(), sI.service.send("END"), sI.emitter.emit(ie.Finish))
                };
                let WI = 50;
                II.type === je.IncrementalSnapshot && II.data.source === ne.MouseMove && II.data.positions.length && (WI += Math.max(0, -II.data.positions[0].timeOffset)), setTimeout(RI, WI)
              }
              sI.emitter.emit(ie.EventCast, II)
            }
          })), !(null == RI ? void 0 : RI.liveMode) && II.length < 2) throw new Error("Replayer need at least 2 events.");
        const WI = {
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
          mouseTail: gM,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, WI, RI), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(ie.Resize, this.handleResize), this.setupDom();
        for (const TI of this.config.plugins || []) TI.getMirror && TI.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(ie.Flush, (() => {
          if (this.usingVirtualDom) {
            const sI = {
              mirror: this.mirror,
              applyCanvas: (II, RI, sI) => {
                RM({
                  event: II,
                  mutation: RI,
                  target: sI,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (II, RI) => {
                II.source === ne.StyleSheetRule ? this.applyStyleSheetRule(II, RI) : II.source === ne.StyleDeclaration && this.applyStyleDeclaration(II, RI)
              },
              afterAppend: (II, RI) => {
                for (const sI of this.config.plugins || []) sI.onBuild && sI.onBuild(II, {
                  id: RI,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              kT(this.iframe.contentDocument, this.virtualDom, sI, this.virtualDom.mirror)
            } catch (II) {
              this.warn(II)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const II in this.legacy_missingNodeRetryMap) try {
                const RI = this.legacy_missingNodeRetryMap[II],
                  WI = xT(RI.node, this.mirror, this.virtualDom.mirror);
                kT(WI, RI.node, sI, this.virtualDom.mirror), RI.node = WI
              } catch (RI) {
                this.warn(RI)
              }
            this.constructedStyleMutations.forEach((II => {
              this.applyStyleSheetMutation(II)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((II => {
              this.applyAdoptedStyleSheet(II)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [II, RI] = this.lastMouseDownEvent;
            II.dispatchEvent(RI)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(ie.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const QI = new Zg([], {
          speed: this.config.speed
        });
        this.service = ag({
          events: II.map((II => RI && RI.unpackFn ? RI.unpackFn(II) : II)).sort(((II, RI) => II.timestamp - RI.timestamp)),
          timer: QI,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((II => {
          this.emitter.emit(ie.StateChange, {
            player: II
          })
        })), this.speedService = Ng(Gg({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: QI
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
            setSpeed: (II, RI) => {
              "payload" in RI && II.timer.setSpeed(RI.payload.speed)
            },
            recordSpeed: Dg({
              normalSpeed: II => II.timer.speed
            }),
            restoreSpeed: II => {
              II.timer.setSpeed(II.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((II => {
          this.emitter.emit(ie.StateChange, {
            speed: II
          })
        })), this.mediaManager = new sM({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const eI = this.service.state.context.events.find((II => II.type === je.Meta)),
          gI = this.service.state.context.events.find((II => II.type === je.FullSnapshot));
        if (eI) {
          const {
            width: II,
            height: RI
          } = eI.data;
          setTimeout((() => {
            this.emitter.emit(ie.Resize, {
              width: II,
              height: RI
            })
          }), 0)
        }
        gI && setTimeout((() => {
          var II;
          this.firstFullSnapshot || (this.firstFullSnapshot = gI, this.rebuildFullSnapshot(gI), null == (II = this.iframe.contentWindow) || II.scrollTo(gI.data.initialOffset))
        }), 1), this.service.state.context.events.find(MM) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(II, RI) {
        return this.emitter.on(II, RI), this
      }
      off(II, RI) {
        return this.emitter.off(II, RI), this
      }
      setConfig(II) {
        Object.keys(II).forEach((RI => {
          II[RI], this.config[RI] = II[RI]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof II.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: II.speed
          }
        }), "undefined" !== typeof II.mouseTail && (!1 === II.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const II = this.service.state.context.events[0],
          RI = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: II.timestamp,
          endTime: RI.timestamp,
          totalTime: RI.timestamp - II.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: II,
          events: RI
        } = this.service.state.context;
        return II - RI[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var RI, sI;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: II
          }
        }), null == (sI = null == (RI = this.iframe.contentDocument) ? void 0 : RI.getElementsByTagName("html")[0]) || sI.classList.remove("rrweb-paused"), this.emitter.emit(ie.Start)
      }
      pause(II) {
        var RI, sI;
        void 0 === II && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof II && (this.play(II), this.service.send({
          type: "PAUSE"
        })), null == (sI = null == (RI = this.iframe.contentDocument) ? void 0 : RI.getElementsByTagName("html")[0]) || sI.classList.add("rrweb-paused"), this.emitter.emit(ie.Pause)
      }
      resume() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(II), this.emitter.emit(ie.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(ie.Destroy)
      }
      startLive(II) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: II
          }
        })
      }
      addEvent(II) {
        const RI = this.config.unpackFn ? this.config.unpackFn(II) : II;
        MM(RI) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: RI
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
        this.cache = hs()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(II) {
          var RI;
          if (!II.root.isConnected) throw new Error(IW);
          const sI = II.root.ownerDocument.createElement("iframe");
          for (const [QI, TI] of Object.entries(II.iframeAttributes || {})) "sandbox" !== QI && sI.setAttribute(QI, TI);
          sI.setAttribute("sandbox", "allow-same-origin"), II.root.appendChild(sI);
          const WI = sI.contentDocument;
          if (!WI || !sI.contentWindow) throw null == (RI = sI.parentNode) || RI.removeChild(sI), new Error(IW);
          return RW.add(WI), sI
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (ng(this.iframe.contentWindow, this.iframe.contentDocument), Je(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const sI = [],
          WI = new Set,
          QI = (RI, QI) => {
            if ("DIALOG" === RI.nodeName && WI.add(RI), this.collectIframeAndAttachDocument(sI, RI), this.mediaManager.isSupportedMediaElement(RI)) {
              const {
                events: sI
              } = this.service.state.context;
              this.mediaManager.addMediaElements(RI, II.timestamp - sI[0].timestamp, this.mirror)
            }
            for (const II of this.config.plugins || []) II.onBuild && II.onBuild(RI, {
              id: QI,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), eW(II.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: QI,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), QI(this.iframe.contentDocument, II.data.node.id);
        for (const {
            mutationInQueue: gI,
            builtNode: MI
          }
          of sI) this.attachDocumentToIframe(gI, MI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== gI));
        const {
          documentElement: TI,
          head: eI
        } = this.iframe.contentDocument;
        this.insertStyleRules(TI, eI), WI.forEach((II => WM(II))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(ie.FullsnapshotRebuilded, II), RI || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(II, RI) {
        var sI;
        const WI = (QI = this.config.blockClass, [`.${QI} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var QI;
        if (this.config.pauseAnimation && WI.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), WI.length)
          if (this.usingVirtualDom) {
            const sI = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(sI, DT(sI, this.virtualDom.unserializedId)), II.insertBefore(sI, RI), sI.rules.push({
              source: ne.StyleSheetRule,
              adds: WI.map(((II, RI) => ({
                rule: II,
                index: RI
              })))
            })
          } else {
            const QI = document.createElement("style");
            II.insertBefore(QI, RI);
            for (let II = 0; II < WI.length; II++) null == (sI = QI.sheet) || sI.insertRule(WI[II], II)
          }
      }
      attachDocumentToIframe(II, RI) {
        const sI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          WI = [],
          QI = new Set,
          TI = (II, TI) => {
            "DIALOG" === II.nodeName && QI.add(II), this.collectIframeAndAttachDocument(WI, II);
            const eI = sI.getMeta(II);
            if ((null == eI ? void 0 : eI.type) === me.Element && "HTML" === (null == eI ? void 0 : eI.tagName.toUpperCase())) {
              const {
                documentElement: II,
                head: sI
              } = RI.contentDocument;
              this.insertStyleRules(II, sI)
            }
            if (!this.usingVirtualDom)
              for (const RI of this.config.plugins || []) RI.onBuild && RI.onBuild(II, {
                id: TI,
                replayer: this
              })
          };
        TW(II.node, {
          doc: RI.contentDocument,
          mirror: sI,
          hackCss: !0,
          skipChild: !1,
          afterAppend: TI,
          cache: this.cache
        }), TI(RI.contentDocument, II.node.id);
        for (const {
            mutationInQueue: eI,
            builtNode: gI
          }
          of WI) this.attachDocumentToIframe(eI, gI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== eI));
        QI.forEach((II => WM(II)))
      }
      collectIframeAndAttachDocument(II, RI) {
        if (we(RI, this.mirror)) {
          const sI = this.newDocumentQueue.find((II => II.parentId === this.mirror.getId(RI)));
          sI && II.push({
            mutationInQueue: sI,
            builtNode: RI
          })
        }
      }
      waitForStylesheetLoad() {
        var II;
        const RI = null == (II = this.iframe.contentDocument) ? void 0 : II.head;
        if (RI) {
          const II = new Set;
          let sI, WI = this.service.state;
          const QI = () => {
            WI = this.service.state
          };
          this.emitter.on(ie.Start, QI), this.emitter.on(ie.Pause, QI);
          const TI = () => {
            this.emitter.off(ie.Start, QI), this.emitter.off(ie.Pause, QI)
          };
          RI.querySelectorAll('link[rel="stylesheet"]').forEach((RI => {
            RI.sheet || (II.add(RI), RI.addEventListener("load", (() => {
              II.delete(RI), 0 === II.size && -1 !== sI && (WI.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(ie.LoadStylesheetEnd), sI && clearTimeout(sI), TI())
            })))
          })), II.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(ie.LoadStylesheetStart), sI = setTimeout((() => {
            WI.matches("playing") && this.play(this.getCurrentTime()), sI = -1, TI()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const II = [];
        for (const RI of this.service.state.context.events)
          if (RI.type === je.IncrementalSnapshot && RI.data.source === ne.CanvasMutation) {
            II.push(this.deserializeAndPreloadCanvasEvents(RI.data, RI));
            ("commands" in RI.data ? RI.data.commands : [RI.data]).forEach((II => {
              this.preloadImages(II, RI)
            }))
          } return Promise.all(II)
      }
      preloadImages(II, RI) {
        if ("drawImage" === II.property && "string" === typeof II.args[0] && !this.imageMap.has(RI)) {
          const II = document.createElement("canvas"),
            RI = II.getContext("2d"),
            sI = null == RI ? void 0 : RI.createImageData(II.width, II.height);
          null == RI || RI.putImageData(sI, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(II, RI) {
        if (!this.canvasEventMap.has(RI)) {
          const sI = {
            isUnchanged: !0
          };
          if ("commands" in II) {
            const WI = await Promise.all(II.commands.map((async II => {
              const RI = await Promise.all(II.args.map(yg(this.imageMap, null, sI)));
              return {
                ...II,
                args: RI
              }
            })));
            !1 === sI.isUnchanged && this.canvasEventMap.set(RI, {
              ...II,
              commands: WI
            })
          } else {
            const WI = await Promise.all(II.args.map(yg(this.imageMap, null, sI)));
            !1 === sI.isUnchanged && this.canvasEventMap.set(RI, {
              ...II,
              args: WI
            })
          }
        }
      }
      applyIncremental(II, RI) {
        var sI, WI, QI;
        const {
          data: TI
        } = II;
        switch (TI.source) {
          case ne.Mutation:
            try {
              this.applyMutation(TI, RI)
            } catch (eI) {
              this.warn(`Exception in mutation ${eI.message||eI}`, TI)
            }
            break;
          case ne.Drag:
          case ne.TouchMove:
          case ne.MouseMove:
            if (RI) {
              const II = TI.positions[TI.positions.length - 1];
              this.mousePos = {
                x: II.x,
                y: II.y,
                id: II.id,
                debugData: TI
              }
            } else TI.positions.forEach((sI => {
              const WI = {
                doAction: () => {
                  this.moveAndHover(sI.x, sI.y, sI.id, RI, TI)
                },
                delay: sI.timeOffset + II.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(WI)
            })), this.timer.addAction({
              doAction() {},
              delay: II.delay - (null == (sI = TI.positions[0]) ? void 0 : sI.timeOffset)
            });
            break;
          case ne.MouseInteraction: {
            if (-1 === TI.id) break;
            const II = new Event(dI(Ze[TI.type])),
              sI = this.mirror.mTI(TI.id);
            if (!sI) return this.debugNodeNotFound(TI, TI.id);
            this.emitter.emit(ie.MouseInteraction, {
              type: TI.type,
              target: sI
            });
            const {
              triggerFocus: WI
            } = this.config;
            switch (TI.type) {
              case Ze.Blur:
                "blur" in sI && sI.blur();
                break;
              case Ze.Focus:
                WI && sI.focus && sI.focus({
                  preventScroll: !0
                });
                break;
              case Ze.Click:
              case Ze.TouchStart:
              case Ze.TouchEnd:
              case Ze.MouseDown:
              case Ze.MouseUp:
                RI ? (TI.type === Ze.TouchStart ? this.touchActive = !0 : TI.type === Ze.TouchEnd && (this.touchActive = !1), TI.type === Ze.MouseDown ? this.lastMouseDownEvent = [sI, II] : TI.type === Ze.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: TI.x || 0,
                  y: TI.y || 0,
                  id: TI.id,
                  debugData: TI
                }) : (TI.type === Ze.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(TI.x || 0, TI.y || 0, TI.id, RI, TI), TI.type === Ze.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : TI.type === Ze.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : TI.type === Ze.TouchEnd ? this.mouse.classList.remove("touch-active") : sI.dispatchEvent(II));
                break;
              case Ze.TouchCancel:
                RI ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                sI.dispatchEvent(II)
            }
            break
          }
          case ne.Scroll:
            if (-1 === TI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.mTI(TI.id);
              if (!II) return this.debugNodeNotFound(TI, TI.id);
              II.scrollData = TI;
              break
            }
            this.applyScroll(TI, RI);
            break;
          case ne.ViewportResize:
            this.emitter.emit(ie.Resize, {
              width: TI.width,
              height: TI.height
            });
            break;
          case ne.Input:
            if (-1 === TI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.mTI(TI.id);
              if (!II) return this.debugNodeNotFound(TI, TI.id);
              II.inputData = TI;
              break
            }
            this.applyInput(TI);
            break;
          case ne.MediaInteraction: {
            const RI = this.usingVirtualDom ? this.virtualDom.mirror.mTI(TI.id) : this.mirror.mTI(TI.id);
            if (!RI) return this.debugNodeNotFound(TI, TI.id);
            const sI = RI,
              {
                events: WI
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: sI,
              timeOffset: II.timestamp - WI[0].timestamp,
              mutation: TI
            });
            break
          }
          case ne.StyleSheetRule:
          case ne.StyleDeclaration:
            this.usingVirtualDom ? TI.styleId ? this.constructedStyleMutations.push(TI) : TI.id && (null == (WI = this.virtualDom.mirror.mTI(TI.id)) || WI.rules.push(TI)) : this.applyStyleSheetMutation(TI);
            break;
          case ne.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const RI = this.virtualDom.mirror.mTI(TI.id);
              if (!RI) return this.debugNodeNotFound(TI, TI.id);
              RI.canvasMutations.push({
                event: II,
                mutation: TI
              })
            } else {
              const RI = this.mirror.mTI(TI.id);
              if (!RI) return this.debugNodeNotFound(TI, TI.id);
              RM({
                event: II,
                mutation: TI,
                target: RI,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case ne.Font:
            try {
              const II = new FontFace(TI.family, TI.buffer ? new Uint8Array(JSON.parse(TI.fontSource)) : TI.fontSource, TI.descriptors);
              null == (QI = this.iframe.contentDocument) || QI.fonts.add(II)
            } catch (eI) {
              this.warn(eI)
            }
            break;
          case ne.Selection:
            if (RI) {
              this.lastSelectionData = TI;
              break
            }
            this.applySelection(TI);
            break;
          case ne.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(TI) : this.applyAdoptedStyleSheet(TI)
        }
      }
      applyMutation(II, RI) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && RI && (this.usingVirtualDom = !0, mT(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const MI in this.legacy_missingNodeRetryMap) try {
            const II = this.legacy_missingNodeRetryMap[MI],
              RI = iT(II.node, this.virtualDom, this.mirror);
            RI && (II.node = RI)
          } catch (gI) {
            this.warn(gI)
          }
        const sI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        II.removes = II.removes.filter((RI => !!sI.mTI(RI.id) || (this.warnNodeNotFound(II, RI.id), !1))), II.removes.forEach((RI => {
          var WI;
          const QI = sI.mTI(RI.id);
          if (!QI) return;
          let TI = sI.mTI(RI.parentId);
          if (!TI) return this.warnNodeNotFound(II, RI.parentId);
          if (RI.isShadow && be(TI) && (TI = TI.shadowRoot), sI.removeNodeFromMap(QI), TI) try {
            TI.removeChild(QI), this.usingVirtualDom && "#text" === QI.nodeName && "STYLE" === TI.nodeName && (null == (WI = TI.rules) ? void 0 : WI.length) > 0 && (TI.rules = [])
          } catch (gI) {
            if (!(gI instanceof DOMException)) throw gI;
            this.warn("parent could not remove child in mutation", TI, QI, II)
          }
        }));
        const WI = {
            ...this.legacy_missingNodeRetryMap
          },
          QI = [],
          TI = II => {
            var RI, TI;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let eI = sI.mTI(II.parentId);
            if (!eI) return II.node.type === me.Document ? this.newDocumentQueue.push(II) : QI.push(II);
            II.node.isShadow && (be(eI) || eI.attachShadow({
              mode: "open"
            }), eI = eI.shadowRoot);
            let gI = null,
              MI = null;
            if (II.previousId && (gI = sI.mTI(II.previousId)), II.nextId && (MI = sI.mTI(II.nextId)), (II => {
                let RI = null;
                return II.nextId && (RI = sI.mTI(II.nextId)), null !== II.nextId && void 0 !== II.nextId && -1 !== II.nextId && !RI
              })(II)) return QI.push(II);
            if (II.node.rootId && !sI.mTI(II.node.rootId)) return;
            const OI = II.node.rootId ? sI.mTI(II.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (we(eI, sI)) return void this.attachDocumentToIframe(II, eI);
            const lI = (II, RI) => {
                if (!this.usingVirtualDom) {
                  WM(II);
                  for (const sI of this.config.plugins || []) sI.onBuild && sI.onBuild(II, {
                    id: RI,
                    replayer: this
                  })
                }
              },
              AI = TW(II.node, {
                doc: OI,
                mirror: sI,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: lI
              });
            if (-1 === II.previousId || -1 === II.nextId) return void(WI[II.node.id] = {
              node: AI,
              mutation: II
            });
            const cI = sI.getMeta(eI);
            if (cI && cI.type === me.Element && II.node.type === me.Text) {
              const II = Array.isArray(eI.childNodes) ? eI.childNodes : Array.from(eI.childNodes);
              if ("textarea" === cI.tagName)
                for (const RI of II) RI.nodeType === eI.TEXT_NODE && eI.removeChild(RI);
              else if ("style" === cI.tagName && 1 === II.length)
                for (const RI of II) RI.nodeType !== eI.TEXT_NODE || sI.hasNode(RI) || (AI.textContent = RI.textContent, eI.removeChild(RI))
            } else if ((null == cI ? void 0 : cI.type) === me.Document) {
              const sI = eI;
              II.node.type === me.DocumentType && (null == (RI = sI.childNodes[0]) ? void 0 : RI.nodeType) === Node.DOCUMENT_TYPE_NODE && sI.removeChild(sI.childNodes[0]), "HTML" === AI.nodeName && sI.documentElement && sI.removeChild(sI.documentElement)
            }
            if (gI && gI.nextSibling && gI.nextSibling.parentNode ? eI.insertBefore(AI, gI.nextSibling) : MI && MI.parentNode ? eI.contains(MI) ? eI.insertBefore(AI, MI) : eI.insertBefore(AI, null) : eI.appendChild(AI), lI(AI, II.node.id), this.usingVirtualDom && "#text" === AI.nodeName && "STYLE" === eI.nodeName && (null == (TI = eI.rules) ? void 0 : TI.length) > 0 && (eI.rules = []), we(AI, this.mirror)) {
              const II = this.mirror.getId(AI),
                RI = this.newDocumentQueue.find((RI => RI.parentId === II));
              RI && (this.attachDocumentToIframe(RI, AI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== RI)))
            }(II.previousId || II.nextId) && this.legacy_resolveMissingNode(WI, eI, AI, II)
          };
        II.adds.forEach((II => {
          TI(II)
        }));
        const eI = Date.now();
        for (; QI.length;) {
          const II = qe(QI);
          if (QI.length = 0, Date.now() - eI > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", II);
            break
          }
          for (const RI of II) {
            sI.mTI(RI.value.parentId) ? Xe(RI, (II => {
              TI(II)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", RI)
          }
        }
        Object.keys(WI).length && Object.assign(this.legacy_missingNodeRetryMap, WI), He(II.texts).forEach((RI => {
          var WI;
          const QI = sI.mTI(RI.id);
          if (!QI) {
            if (II.removes.find((II => II.id === RI.id))) return;
            return this.warnNodeNotFound(II, RI.id)
          }
          const TI = QI.parentElement;
          if (RI.value && TI && "STYLE" === TI.tagName ? QI.textContent = ys(RI.value, this.cache) : QI.textContent = RI.value, this.usingVirtualDom) {
            const II = QI.parentNode;
            (null == (WI = null == II ? void 0 : II.rules) ? void 0 : WI.length) > 0 && (II.rules = [])
          }
        })), II.attributes.forEach((RI => {
          var WI;
          const QI = sI.mTI(RI.id);
          if (!QI) {
            if (II.removes.find((II => II.id === RI.id))) return;
            return this.warnNodeNotFound(II, RI.id)
          }
          for (const II in RI.attributes)
            if ("string" === typeof II) {
              const eI = RI.attributes[II];
              if (null === eI) QI.removeAttribute(II), "open" === II && QM(QI, RI);
              else if ("string" === typeof eI) try {
                if ("_cssText" === II && ("LINK" === QI.nodeName || "STYLE" === QI.nodeName)) try {
                  const II = sI.getMeta(QI),
                    WI = TW({
                      ...II,
                      attributes: {
                        ...II.attributes,
                        ...RI.attributes
                      }
                    }, {
                      doc: QI.ownerDocument,
                      mirror: sI,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(II.attributes, RI.attributes);
                  const TI = QI.nextSibling,
                    eI = QI.parentNode;
                  if (WI && eI) {
                    eI.removeChild(QI), eI.insertBefore(WI, TI), sI.replace(RI.id, WI);
                    break
                  }
                } catch (TI) {}
                if ("value" === II && "TEXTAREA" === QI.nodeName) {
                  const II = QI;
                  II.childNodes.forEach((RI => II.removeChild(RI)));
                  const RI = null == (WI = QI.ownerDocument) ? void 0 : WI.createTextNode(eI);
                  RI && II.appendChild(RI)
                } else QI.setAttribute(II, eI);
                "rr_open_mode" === II && "DIALOG" === QI.nodeName && WM(QI, RI)
              } catch (gI) {
                this.warn("An error occurred may due to the checkout feature.", gI)
              } else if ("style" === II) {
                const II = eI,
                  RI = QI;
                for (const sI in II)
                  if (!1 === II[sI]) RI.style.removeProperty(sI);
                  else if (II[sI] instanceof Array) {
                  const WI = II[sI];
                  RI.style.setProperty(sI, WI[0], WI[1])
                } else {
                  const WI = II[sI];
                  RI.style.setProperty(sI, WI)
                }
              }
            }
        }))
      }
      applyScroll(II, RI) {
        var sI, WI;
        const QI = this.mirror.mTI(II.id);
        if (!QI) return this.debugNodeNotFound(II, II.id);
        const TI = this.mirror.getMeta(QI);
        if (QI === this.iframe.contentDocument) null == (sI = this.iframe.contentWindow) || sI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: RI ? "auto" : "smooth"
        });
        else if ((null == TI ? void 0 : TI.type) === me.Document) null == (WI = QI.defaultView) || WI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: RI ? "auto" : "smooth"
        });
        else try {
          QI.scrollTo({
            top: II.y,
            left: II.x,
            behavior: RI ? "auto" : "smooth"
          })
        } catch (eI) {}
      }
      applyInput(II) {
        const RI = this.mirror.mTI(II.id);
        if (!RI) return this.debugNodeNotFound(II, II.id);
        try {
          RI.checked = II.isChecked, RI.value = II.text
        } catch (sI) {}
      }
      applySelection(II) {
        try {
          const RI = new Set,
            sI = II.AX.map((II => {
              let {
                start: sI,
                startOffset: WI,
                end: QI,
                endOffset: TI
              } = II;
              const eI = this.mirror.mTI(sI),
                gI = this.mirror.mTI(QI);
              if (!eI || !gI) return;
              const MI = new Range;
              MI.setStart(eI, WI), MI.setEnd(gI, TI);
              const OI = eI.ownerDocument,
                lI = null == OI ? void 0 : OI.getSelection();
              return lI && RI.add(lI), {
                range: MI,
                selection: lI
              }
            }));
          RI.forEach((II => II.removeAllRanges())), sI.forEach((II => {
            var RI;
            return II && (null == (RI = II.selection) ? void 0 : RI.addRange(II.range))
          }))
        } catch (RI) {}
      }
      applyStyleSheetMutation(II) {
        var RI;
        let sI = null;
        II.styleId ? sI = this.styleMirror.getStyle(II.styleId) : II.id && (sI = (null == (RI = this.mirror.mTI(II.id)) ? void 0 : RI.sheet) || null), sI && (II.source === ne.StyleSheetRule ? this.applyStyleSheetRule(II, sI) : II.source === ne.StyleDeclaration && this.applyStyleDeclaration(II, sI))
      }
      applyStyleSheetRule(II, RI) {
        var sI, WI, QI, TI;
        if (null == (sI = II.adds) || sI.forEach((II => {
            let {
              rule: sI,
              index: WI
            } = II;
            try {
              if (Array.isArray(WI)) {
                const {
                  positions: II,
                  index: QI
                } = Se(WI), TI = xe(RI.cssRules, II);
                null == TI || TI.insertRule(sI, QI)
              } else {
                const II = void 0 === WI ? void 0 : Math.min(WI, RI.cssRules.length);
                null == RI || RI.insertRule(sI, II)
              }
            } catch (QI) {}
          })), null == (WI = II.removes) || WI.forEach((II => {
            let {
              index: sI
            } = II;
            try {
              if (Array.isArray(sI)) {
                const {
                  positions: II,
                  index: WI
                } = Se(sI), QI = xe(RI.cssRules, II);
                null == QI || QI.deleteRule(WI || 0)
              } else null == RI || RI.deleteRule(sI)
            } catch (WI) {}
          })), "string" === typeof II.replace) try {
          null == (QI = RI.replace) || QI.call(RI, II.replace)
        } catch (eI) {}
        if ("string" === typeof II.replaceSync) try {
          null == (TI = RI.replaceSync) || TI.call(RI, II.replaceSync)
        } catch (eI) {}
      }
      applyStyleDeclaration(II, RI) {
        if (II.set) {
          const sI = xe(RI.rules, II.index);
          (null == sI ? void 0 : sI.style) && sI.style.setProperty(II.set.property, II.set.value, II.set.priority)
        }
        if (II.remove) {
          const sI = xe(RI.rules, II.index);
          (null == sI ? void 0 : sI.style) && sI.style.removeProperty(II.remove.property)
        }
      }
      applyAdoptedStyleSheet(II) {
        var RI;
        const sI = this.mirror.mTI(II.id);
        if (!sI) return;
        null == (RI = II.styles) || RI.forEach((II => {
          var RI;
          let WI = null,
            QI = null;
          if (be(sI) ? QI = (null == (RI = sI.ownerDocument) ? void 0 : RI.defaultView) || null : "#document" === sI.nodeName && (QI = sI.defaultView), QI) try {
            WI = new QI.CSSStyleSheet, this.styleMirror.add(WI, II.styleId), this.applyStyleSheetRule({
              source: ne.StyleSheetRule,
              adds: II.rules
            }, WI)
          } catch (TI) {}
        }));
        let WI = 0;
        const QI = (II, RI) => {
          const sI = RI.map((II => this.styleMirror.getStyle(II))).filter((II => null !== II));
          be(II) ? II.shadowRoot.adoptedStyleSheets = sI : "#document" === II.nodeName && (II.adoptedStyleSheets = sI), sI.length !== RI.length && WI < 10 && (setTimeout((() => QI(II, RI)), 0 + 100 * WI), WI++)
        };
        QI(sI, II.styleIds)
      }
      legacy_resolveMissingNode(II, RI, sI, WI) {
        const {
          previousId: QI,
          nextId: TI
        } = WI, eI = QI && II[QI], gI = TI && II[TI];
        if (eI) {
          const {
            node: WI,
            mutation: QI
          } = eI;
          RI.insertBefore(WI, sI), delete II[QI.node.id], delete this.legacy_missingNodeRetryMap[QI.node.id], (QI.previousId || QI.nextId) && this.legacy_resolveMissingNode(II, RI, WI, QI)
        }
        if (gI) {
          const {
            node: WI,
            mutation: QI
          } = gI;
          RI.insertBefore(WI, sI.nextSibling), delete II[QI.node.id], delete this.legacy_missingNodeRetryMap[QI.node.id], (QI.previousId || QI.nextId) && this.legacy_resolveMissingNode(II, RI, WI, QI)
        }
      }
      moveAndHover(II, RI, sI, WI, QI) {
        const TI = this.mirror.mTI(sI);
        if (!TI) return this.debugNodeNotFound(QI, sI);
        const eI = ke(TI, this.iframe),
          gI = II * eI.absoluteScale + eI.x,
          MI = RI * eI.absoluteScale + eI.y;
        this.mouse.style.left = `${gI}px`, this.mouse.style.top = `${MI}px`, WI || this.drawMouseTail({
          x: gI,
          y: MI
        }), this.hoverElements(TI)
      }
      drawMouseTail(II) {
        if (!this.mouseTail) return;
        const {
          lineCap: RI,
          lineWidth: sI,
          strokeStyle: WI,
          duration: QI
        } = !0 === this.config.mouseTail ? gM : Object.assign({}, gM, this.config.mouseTail), TI = () => {
          if (!this.mouseTail) return;
          const II = this.mouseTail.getContext("2d");
          II && this.tailPositions.length && (II.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), II.beginPath(), II.lineWidth = sI, II.lineCap = RI, II.strokeStyle = WI, II.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((RI => II.lineTo(RI.x, RI.y))), II.stroke())
        };
        this.tailPositions.push(II), TI(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((RI => RI !== II)), TI()
        }), QI / this.speedService.state.context.timer.speed)
      }
      hoverElements(II) {
        var RI;
        null == (RI = this.lastHoveredRootNode || this.iframe.contentDocument) || RI.querySelectorAll(".\\:hover").forEach((II => {
          II.classList.remove(":hover")
        })), this.lastHoveredRootNode = II.getRootNode();
        let sI = II;
        for (; sI;) sI.classList && sI.classList.add(":hover"), sI = sI.parentElement
      }
      isUserInteraction(II) {
        return II.type === je.IncrementalSnapshot && (II.data.source > ne.Mutation && II.data.source <= ne.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(ie.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(II, RI) {
        this.warn(`Node with id '${RI}' not found. `, II)
      }
      warnCanvasMutationFailed(II, RI) {
        this.warn("Has error on canvas update", RI, "canvas mutation:", II)
      }
      debugNodeNotFound(II, RI) {
        this.debug(`Node with id '${RI}' not found. `, II)
      }
      warn() {
        if (this.config.showWarning) {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.config.logger.warn(eM, ...RI)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var II = arguments.length, RI = new Array(II), sI = 0; sI < II; sI++) RI[sI] = arguments[sI];
          this.config.logger.log(eM, ...RI)
        }
      }
    }
    const {
      addCustomEvent: lM
    } = jg, {
      freezePage: AM
    } = jg, {
      takeFullSnapshot: cM
    } = jg
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);