/*! For license information please see kqlyxh.343.10cbcf56.chunk.js.LICENSE.txt */
export const id = 343;
export const ids = [343];
export const modules = {
  44106: (II, JI, iI) => {
    iI.d(JI, {
      d: () => bE,
      h: () => WE,
      j: () => GE,
      n: () => xw
    });
    var pI, rI = Object.defineProperty,
      mI = (II, JI, iI) => ((II, JI, iI) => JI in II ? rI(II, JI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iI
      }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
      EI = Object.defineProperty,
      gI = (II, JI, iI) => ((II, JI, iI) => JI in II ? EI(II, JI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iI
      }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
      wI = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(wI || {});
    const MI = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      uI = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xI = {},
      kI = {};

    function eI(II) {
      if (xI[II]) return xI[II];
      const JI = globalThis[II],
        iI = JI.prototype,
        pI = II in MI ? MI[II] : void 0,
        rI = Boolean(pI && pI.every((II => {
          var JI, pI;
          return Boolean(null == (pI = null == (JI = Object.getOwnPropertyDescriptor(iI, II)) ? void 0 : JI.get) ? void 0 : pI.toString().includes("[native code]"))
        }))),
        mI = II in uI ? uI[II] : void 0,
        EI = Boolean(mI && mI.every((II => {
          var JI;
          return "function" === typeof iI[II] && (null == (JI = iI[II]) ? void 0 : JI.toString().includes("[native code]"))
        })));
      if (rI && EI && !globalThis.Zone) return xI[II] = JI.prototype, JI.prototype;
      try {
        const pI = document.createElement("iframe");
        pI.style.display = "none", document.body.appendChild(pI);
        const rI = pI.contentWindow;
        if (!rI) return JI.prototype;
        const mI = rI[II].prototype;
        if (!mI) return pI.remove(), iI;
        const EI = navigator.userAgent;
        return EI.includes("Safari") && !EI.includes("Chrome") ? (pI.classList.add("rr-block"), pI.setAttribute("__rrwebUntaintedMutationObserver", ""), kI[II] = () => pI.remove()) : pI.remove(), xI[II] = mI
      } catch {
        return iI
      }
    }
    const PI = {};

    function DI(II, JI, iI) {
      var pI, rI;
      const mI = null == (pI = PI[II]) ? void 0 : pI[iI];
      if (mI) return mI.call(JI);
      const EI = eI(II),
        gI = null == (rI = Object.getOwnPropertyDescriptor(EI, iI)) ? void 0 : rI.get;
      return gI ? ((PI[II] || (PI[II] = {}))[iI] = gI, gI.call(JI)) : JI[iI]
    }
    const LI = {};

    function XI(II, JI, iI) {
      const pI = `${II}.${String(iI)}`;
      if (LI[pI]) return LI[pI].bind(JI);
      const rI = eI(II)[iI];
      return "function" !== typeof rI ? JI[iI] : (LI[pI] = rI, rI.bind(JI))
    }
    let HI = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (HI = () => (new Date).getTime());
    const qI = {
      ownerDocument: function(II) {
        return DI("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return DI("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return DI("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return DI("Node", II, "parentElement")
      },
      textContent: function(II) {
        return DI("Node", II, "textContent")
      },
      firstChild: function(II) {
        return DI("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return DI("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return DI("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return DI("Node", II, "previousSibling")
      },
      contains: function(II, JI) {
        return XI("Node", II, "contains")(JI)
      },
      getRootNode: function(II) {
        return XI("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? DI("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? DI("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, JI) {
        return DI("Element", II, "querySelector")(JI)
      },
      querySelectorAll: function(II, JI) {
        return DI("Element", II, "querySelectorAll")(JI)
      },
      nowTimestamp: HI,
      mutationObserverCtor: function() {
        return [eI("MutationObserver").constructor, kI.MutationObserver ?? (() => {})]
      },
      patch: function(II, JI, iI) {
        try {
          if (!(JI in II)) return () => {};
          const pI = II[JI],
            rI = iI(pI);
          return "function" === typeof rI && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
            __rrweb_original__: {
              enumerable: !1,
              value: pI
            }
          })), II[JI] = rI, () => {
            II[JI] = pI
          }
        } catch {
          return () => {}
        }
      }
    };

    function hI(II) {
      return II.nodeType === II.ELEMENT_NODE
    }

    function ZI(II) {
      const JI = II && "host" in II && "mode" in II && qI.host(II) || null;
      return Boolean(JI && "shadowRoot" in JI && qI.shadowRoot(JI) === II)
    }

    function KI(II) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(II)
    }

    function yI(II) {
      try {
        const iI = II.rules || II.cssRules;
        if (!iI) return null;
        let pI = II.href;
        !pI && II.ownerNode && (pI = II.ownerNode.baseURI);
        const rI = Array.from(iI, (II => cI(II, pI))).join("");
        return (JI = rI).includes(" background-clip: text;") && !JI.includes(" -webkit-background-clip: text;") && (JI = JI.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JI
      } catch (iI) {
        return null
      }
      var JI
    }

    function cI(II, JI) {
      if (function(II) {
          return "styleSheet" in II
        }(II)) {
        let JI;
        try {
          JI = yI(II.styleSheet) || function(II) {
            const {
              cssText: JI
            } = II;
            if (JI.split('"').length < 3) return JI;
            const iI = ["@import", `url(${JSON.stringify(II.href)})`];
            return "" === II.layerName ? iI.push("layer") : II.layerName && iI.push(`layer(${II.layerName})`), II.supportsText && iI.push(`supports(${II.supportsText})`), II.media.length && iI.push(II.media.mediaText), iI.join(" ") + ";"
          }(II)
        } catch (iI) {
          JI = II.cssText
        }
        return II.styleSheet.href ? fI(JI, II.styleSheet.href) : JI
      } {
        let iI = II.cssText;
        return function(II) {
          return "selectorText" in II
        }(II) && II.selectorText.includes(":") && (iI = function(II) {
          const JI = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return II.replace(JI, "$1\\$2")
        }(iI)), JI ? fI(iI, JI) : iI
      }
    }
    class nI {
      constructor() {
        gI(this, "idNodeMap", new Map), gI(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var JI;
        if (!II) return -1;
        return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
      }
      YG(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const JI = this.getId(II);
        this.idNodeMap.delete(JI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, JI) {
        const iI = JI.id;
        this.idNodeMap.set(iI, II), this.nodeMetaMap.set(II, JI)
      }
      replace(II, JI) {
        const iI = this.YG(II);
        if (iI) {
          const II = this.nodeMetaMap.get(iI);
          II && this.nodeMetaMap.set(JI, II)
        }
        this.idNodeMap.set(II, JI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function CI() {
      return new nI
    }

    function FI(II) {
      let {
        element: JI,
        maskInputOptions: iI,
        tagName: pI,
        type: rI,
        value: mI,
        maskInputFn: EI
      } = II, gI = mI || "";
      const wI = rI && NI(rI);
      return (iI[pI.toLowerCase()] || wI && iI[wI]) && (gI = EI ? EI(gI, JI) : "*".repeat(gI.length)), gI
    }

    function NI(II) {
      return II.toLowerCase()
    }
    const AI = "__rrweb_original__";

    function VI(II) {
      const JI = II.type;
      return II.hasAttribute("data-rr-is-password") ? "password" : JI ? NI(JI) : null
    }

    function bI(II, JI) {
      let iI;
      try {
        iI = new URL(II, JI ?? window.location.href)
      } catch (rI) {
        return null
      }
      const pI = iI.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == pI ? void 0 : pI[1]) ?? null
    }
    const WI = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      GI = /^(?:[a-z+]+:)?\/\//i,
      jI = /^www\..*/i,
      oI = /^(data:)([^,]*),(.*)/i;

    function fI(II, JI) {
      return (II || "").replace(WI, ((II, iI, pI, rI, mI, EI) => {
        const gI = pI || mI || EI,
          wI = iI || rI || "";
        if (!gI) return II;
        if (GI.test(gI) || jI.test(gI)) return `url(${wI}${gI}${wI})`;
        if (oI.test(gI)) return `url(${wI}${gI}${wI})`;
        if ("/" === gI[0]) return `url(${wI}${function(II){let JI="";return JI=II.indexOf("//")>-1?II.split("/").slice(0,3).join("/"):II.split("/")[0],JI=JI.split("?")[0],JI}(JI)+gI}${wI})`;
        const MI = gI.split("#")[0],
          uI = gI.substring(MI.length),
          xI = JI.split("#")[0].split("/"),
          kI = MI.split("/");
        xI.pop();
        for (const JI of kI) "." !== JI && (".." === JI ? xI.pop() : xI.push(JI));
        return `url(${wI}${xI.join("/")}${uI}${wI})`
      }))
    }
    const sI = "(?:/\\*[^*]*\\*/)|[\\s;]",
      tI = new RegExp(`${sI}|\\b(0)px?`, "g"),
      SI = new RegExp(sI, "g");

    function TI(II) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? II.replace(SI, "") : II.replace(tI, "$1")
    }

    function dI(II, JI) {
      return function(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = Array.from(JI.childNodes),
          rI = [];
        let mI = 0;
        if (pI.length > 1 && II && "string" === typeof II) {
          let JI = TI(II, iI);
          const EI = JI.length / II.length;
          for (let gI = 1; gI < pI.length; gI++)
            if (pI[gI].textContent && "string" === typeof pI[gI].textContent) {
              const wI = TI(pI[gI].textContent, iI),
                MI = 100;
              let uI = 3;
              for (; uI < wI.length && (wI[uI].match(/[a-zA-Z0-9]/) || -1 !== wI.indexOf(wI.substring(0, uI), 1)); uI++);
              for (; uI < wI.length; uI++) {
                let xI = wI.substring(0, uI),
                  kI = JI.split(xI),
                  eI = -1;
                if (2 === kI.length) eI = kI[0].length;
                else if (kI.length > 2 && "" === kI[0] && "" !== pI[gI - 1].textContent) eI = JI.indexOf(xI, 1);
                else if (1 === kI.length) {
                  if (xI = xI.substring(0, xI.length - 1), kI = JI.split(xI), kI.length <= 1) return rI.push(II), rI;
                  uI = MI + 1
                } else uI === wI.length - 1 && (eI = JI.indexOf(xI));
                if (kI.length >= 2 && uI > MI) {
                  const II = pI[gI - 1].textContent;
                  if (II && "string" === typeof II) {
                    const iI = TI(II).length;
                    eI = JI.indexOf(xI, iI)
                  } - 1 === eI && (eI = kI[0].length)
                }
                if (-1 !== eI) {
                  let gI = Math.floor(eI / EI);
                  for (; gI > 0 && gI < II.length;) {
                    if (mI += 1, mI > 50 * pI.length) return rI.push(II), rI;
                    const wI = TI(II.substring(0, gI), iI);
                    if (wI.length === eI) {
                      rI.push(II.substring(0, gI)), II = II.substring(gI), JI = JI.substring(eI);
                      break
                    }
                    wI.length < eI ? gI += Math.max(1, Math.floor((eI - wI.length) / EI)) : gI -= Math.max(1, Math.floor((wI.length - eI) * EI))
                  }
                  break
                }
              }
            }
        }
        return rI.push(II), rI
      }(II, JI).join("/* rr_split */")
    }
    let aI = 1;
    const OI = new RegExp("[^a-z0-9-_:]");

    function YI() {
      return aI++
    }
    let RI, QI;
    const UI = /^[^ \t\n\r\u000c]+/,
      lI = /^[, \t\n\r\u000c]+/;
    const vI = new WeakMap;

    function zI(II, JI) {
      return JI && "" !== JI.trim() ? IJ(II, JI) : JI
    }

    function BI(II) {
      return Boolean("svg" === II.tagName || II.ownerSVGElement)
    }

    function IJ(II, JI) {
      let iI = vI.get(II);
      if (iI || (iI = II.createElement("a"), vI.set(II, iI)), JI) {
        if (JI.startsWith("blob:") || JI.startsWith("data:")) return JI
      } else JI = "";
      return iI.setAttribute("href", JI), iI.href
    }

    function JJ(II, JI, iI, pI) {
      return pI ? "src" === iI || "href" === iI && ("use" !== JI || "#" !== pI[0]) || "xlink:href" === iI && "#" !== pI[0] || "background" === iI && ["table", "td", "th"].includes(JI) ? zI(II, pI) : "srcset" === iI ? function(II, JI) {
        if ("" === JI.trim()) return JI;
        let iI = 0;

        function pI(II) {
          let pI;
          const rI = II.exec(JI.substring(iI));
          return rI ? (pI = rI[0], iI += pI.length, pI) : ""
        }
        const rI = [];
        for (; pI(lI), !(iI >= JI.length);) {
          let mI = pI(UI);
          if ("," === mI.slice(-1)) mI = zI(II, mI.substring(0, mI.length - 1)), rI.push(mI);
          else {
            let pI = "";
            mI = zI(II, mI);
            let EI = !1;
            for (;;) {
              const II = JI.charAt(iI);
              if ("" === II) {
                rI.push((mI + pI).trim());
                break
              }
              if (EI) ")" === II && (EI = !1);
              else {
                if ("," === II) {
                  iI += 1, rI.push((mI + pI).trim());
                  break
                }
                "(" === II && (EI = !0)
              }
              pI += II, iI += 1
            }
          }
        }
        return rI.join(", ")
      }(II, pI) : "style" === iI ? fI(pI, IJ(II)) : "object" === JI && "data" === iI ? zI(II, pI) : pI : pI
    }

    function iJ(II, JI, iI) {
      return ["video", "audio"].includes(II) && "autoplay" === NI(JI)
    }

    function pJ(II, JI, iI) {
      if (!II) return !1;
      if (II.nodeType !== II.ELEMENT_NODE) return !!iI && pJ(qI.parentNode(II), JI, iI);
      for (let pI = II.classList.length; pI--;) {
        const iI = II.classList[pI];
        if (JI.test(iI)) return !0
      }
      return !!iI && pJ(qI.parentNode(II), JI, iI)
    }

    function rJ(II, JI, iI, pI) {
      let rI;
      if (hI(II)) {
        if (rI = II, !qI.childNodes(rI).length) return !1
      } else {
        if (null === qI.parentElement(II)) return !1;
        rI = qI.parentElement(II)
      }
      try {
        if ("string" === typeof JI) {
          if (pI) {
            if (rI.closest(`.${JI}`)) return !0
          } else if (rI.classList.contains(JI)) return !0
        } else if (pJ(rI, JI, pI)) return !0;
        if (iI)
          if (pI) {
            if (rI.closest(iI)) return !0
          } else if (rI.matches(iI)) return !0
      } catch (mI) {}
      return !1
    }

    function mJ(II, JI) {
      const {
        doc: iI,
        mirror: pI,
        blockClass: rI,
        blockSelector: mI,
        needsMask: EI,
        inlineStylesheet: gI,
        maskInputOptions: MI = {},
        maskTextFn: uI,
        maskInputFn: xI,
        dataURLOptions: kI = {},
        inlineImages: eI,
        recordCanvas: PI,
        keepIframeSrcFn: DI,
        newlyAddedElement: LI = !1,
        cssCaptured: XI = !1
      } = JI, HI = function(II, JI) {
        if (!JI.hasNode(II)) return;
        const iI = JI.getId(II);
        return 1 === iI ? void 0 : iI
      }(iI, pI);
      switch (II.nodeType) {
        case II.DOCUMENT_NODE:
          return "CSS1Compat" !== II.compatMode ? {
            type: wI.Document,
            childNodes: [],
            compatMode: II.compatMode
          } : {
            type: wI.Document,
            childNodes: []
          };
        case II.DOCUMENT_TYPE_NODE:
          return {
            type: wI.DocumentType, name: II.name, publicId: II.publicId, systemId: II.systemId, rootId: HI
          };
        case II.ELEMENT_NODE:
          return function(II, JI) {
            const {
              doc: iI,
              blockClass: pI,
              blockSelector: rI,
              inlineStylesheet: mI,
              maskInputOptions: EI = {},
              maskInputFn: gI,
              dataURLOptions: MI = {},
              inlineImages: uI,
              recordCanvas: xI,
              keepIframeSrcFn: kI,
              newlyAddedElement: eI = !1,
              rootId: PI
            } = JI, DI = function(II, JI, iI) {
              try {
                if ("string" === typeof JI) {
                  if (II.classList.contains(JI)) return !0
                } else
                  for (let iI = II.classList.length; iI--;) {
                    const pI = II.classList[iI];
                    if (JI.test(pI)) return !0
                  }
                if (iI) return II.matches(iI)
              } catch (pI) {}
              return !1
            }(II, pI, rI), LI = function(II) {
              if (II instanceof HTMLFormElement) return "form";
              const JI = NI(II.tagName);
              return OI.test(JI) ? "div" : JI
            }(II);
            let XI = {};
            const HI = II.attributes.length;
            for (let wI = 0; wI < HI; wI++) {
              const JI = II.attributes[wI];
              iJ(LI, JI.name, JI.value) || (XI[JI.name] = JJ(iI, LI, NI(JI.name), JI.value))
            }
            if ("link" === LI && mI) {
              const JI = Array.from(iI.styleSheets).find((JI => JI.href === II.href));
              let pI = null;
              JI && (pI = yI(JI)), pI && (delete XI.rel, delete XI.href, XI._cssText = pI)
            }
            if ("style" === LI && II.sheet) {
              let JI = yI(II.sheet);
              JI && (II.childNodes.length > 1 && (JI = dI(JI, II)), XI._cssText = JI)
            }
            if (["input", "textarea", "select"].includes(LI)) {
              const JI = II.value,
                iI = II.checked;
              "radio" !== XI.type && "checkbox" !== XI.type && "submit" !== XI.type && "button" !== XI.type && JI ? XI.value = FI({
                element: II,
                type: VI(II),
                tagName: LI,
                value: JI,
                maskInputOptions: EI,
                maskInputFn: gI
              }) : iI && (XI.checked = iI)
            }
            "option" === LI && (II.selected && !EI.select ? XI.selected = !0 : delete XI.selected);
            "dialog" === LI && II.open && (XI.rr_open_mode = II.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === LI && xI)
              if ("2d" === II.__context)(function(II) {
                const JI = II.getContext("2d");
                if (!JI) return !0;
                for (let iI = 0; iI < II.width; iI += 50)
                  for (let pI = 0; pI < II.height; pI += 50) {
                    const rI = JI.getImageData,
                      mI = AI in rI ? rI[AI] : rI;
                    if (new Uint32Array(mI.call(JI, iI, pI, Math.min(50, II.width - iI), Math.min(50, II.height - pI)).data.buffer).some((II => 0 !== II))) return !1
                  }
                return !0
              })(II) || (XI.rr_dataURL = II.toDataURL(MI.type, MI.quality));
              else if (!("__context" in II)) {
              const JI = II.toDataURL(MI.type, MI.quality),
                pI = iI.createElement("canvas");
              pI.width = II.width, pI.height = II.height;
              JI !== pI.toDataURL(MI.type, MI.quality) && (XI.rr_dataURL = JI)
            }
            if ("img" === LI && uI) {
              RI || (RI = iI.createElement("canvas"), QI = RI.getContext("2d"));
              const JI = II,
                pI = JI.currentSrc || JI.getAttribute("src") || "<unknown-src>",
                rI = JI.crossOrigin,
                mI = () => {
                  JI.removeEventListener("load", mI);
                  try {
                    RI.width = JI.naturalWidth, RI.height = JI.naturalHeight, QI.drawImage(JI, 0, 0), XI.rr_dataURL = RI.toDataURL(MI.type, MI.quality)
                  } catch (II) {
                    if ("anonymous" !== JI.crossOrigin) return JI.crossOrigin = "anonymous", void(JI.complete && 0 !== JI.naturalWidth ? mI() : JI.addEventListener("load", mI));
                    console.warn(`Cannot inline img src=${pI}! Error: ${II}`)
                  }
                  "anonymous" === JI.crossOrigin && (rI ? XI.crossOrigin = rI : JI.removeAttribute("crossorigin"))
                };
              JI.complete && 0 !== JI.naturalWidth ? mI() : JI.addEventListener("load", mI)
            }
            if (["audio", "video"].includes(LI)) {
              const JI = XI;
              JI.rr_mediaState = II.paused ? "paused" : "played", JI.rr_mediaCurrentTime = II.currentTime, JI.rr_mediaPlaybackRate = II.playbackRate, JI.rr_mediaMuted = II.muted, JI.rr_mediaLoop = II.loop, JI.rr_mediaVolume = II.volume
            }
            eI || (II.scrollLeft && (XI.rr_scrollLeft = II.scrollLeft), II.scrollTop && (XI.rr_scrollTop = II.scrollTop));
            if (DI) {
              const {
                width: JI,
                height: iI
              } = II.getBoundingClientRect();
              XI = {
                class: XI.class,
                rr_width: `${JI}px`,
                rr_height: `${iI}px`
              }
            }
            "iframe" !== LI || kI(XI.src) || (II.contentDocument || (XI.rr_src = XI.src), delete XI.src);
            let qI;
            try {
              customElements.get(LI) && (qI = !0)
            } catch (hI) {}
            return {
              type: wI.Element,
              tagName: LI,
              attributes: XI,
              childNodes: [],
              isSVG: BI(II) || void 0,
              needBlock: DI,
              rootId: PI,
              isCustom: qI
            }
          }(II, {
            doc: iI,
            blockClass: rI,
            blockSelector: mI,
            inlineStylesheet: gI,
            maskInputOptions: MI,
            maskInputFn: xI,
            dataURLOptions: kI,
            inlineImages: eI,
            recordCanvas: PI,
            keepIframeSrcFn: DI,
            newlyAddedElement: LI,
            rootId: HI
          });
        case II.TEXT_NODE:
          return function(II, JI) {
            const {
              needsMask: iI,
              maskTextFn: pI,
              rootId: rI,
              cssCaptured: mI
            } = JI, EI = qI.parentNode(II), gI = EI && EI.tagName;
            let MI = "";
            const uI = "STYLE" === gI || void 0,
              xI = "SCRIPT" === gI || void 0;
            xI ? MI = "SCRIPT_PLACEHOLDER" : mI || (MI = qI.textContent(II), uI && MI && (MI = fI(MI, IJ(JI.doc))));
            !uI && !xI && MI && iI && (MI = pI ? pI(MI, qI.parentElement(II)) : MI.replace(/[\S]/g, "*"));
            return {
              type: wI.Text,
              textContent: MI || "",
              rootId: rI
            }
          }(II, {
            doc: iI,
            needsMask: EI,
            maskTextFn: uI,
            rootId: HI,
            cssCaptured: XI
          });
        case II.CDATA_SECTION_NODE:
          return {
            type: wI.CDATA, textContent: "", rootId: HI
          };
        case II.COMMENT_NODE:
          return {
            type: wI.Comment, textContent: qI.textContent(II) || "", rootId: HI
          };
        default:
          return !1
      }
    }

    function EJ(II) {
      return void 0 === II || null === II ? "" : II.toLowerCase()
    }

    function gJ(II) {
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

    function wJ(II, JI) {
      const {
        doc: iI,
        mirror: pI,
        blockClass: rI,
        blockSelector: mI,
        maskTextClass: EI,
        maskTextSelector: gI,
        skipChild: MI = !1,
        inlineStylesheet: uI = !0,
        maskInputOptions: xI = {},
        maskTextFn: kI,
        maskInputFn: eI,
        slimDOMOptions: PI,
        dataURLOptions: DI = {},
        inlineImages: LI = !1,
        recordCanvas: XI = !1,
        onSerialize: HI,
        onIframeLoad: yI,
        iframeLoadTimeout: cI = 5e3,
        onStylesheetLoad: nI,
        stylesheetLoadTimeout: CI = 5e3,
        keepIframeSrcFn: FI = () => !1,
        newlyAddedElement: NI = !1,
        cssCaptured: AI = !1
      } = JI;
      let {
        needsMask: VI
      } = JI, {
        preserveWhiteSpace: WI = !0
      } = JI;
      if (!VI) {
        VI = rJ(II, EI, gI, void 0 === VI)
      }
      const GI = mJ(II, {
        doc: iI,
        mirror: pI,
        blockClass: rI,
        blockSelector: mI,
        needsMask: VI,
        inlineStylesheet: uI,
        maskInputOptions: xI,
        maskTextFn: kI,
        maskInputFn: eI,
        dataURLOptions: DI,
        inlineImages: LI,
        recordCanvas: XI,
        keepIframeSrcFn: FI,
        newlyAddedElement: NI,
        cssCaptured: AI
      });
      if (!GI) return console.warn(II, "not serialized"), null;
      let jI;
      jI = pI.hasNode(II) ? pI.getId(II) : function(II, JI) {
        if (JI.comment && II.type === wI.Comment) return !0;
        if (II.type === wI.Element) {
          if (JI.script && ("script" === II.tagName || "link" === II.tagName && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === II.tagName && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === bI(II.attributes.href))) return !0;
          if (JI.headFavicon && ("link" === II.tagName && "shortcut icon" === II.attributes.rel || "meta" === II.tagName && (EJ(II.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === EJ(II.attributes.name) || "icon" === EJ(II.attributes.rel) || "apple-touch-icon" === EJ(II.attributes.rel) || "shortcut icon" === EJ(II.attributes.rel)))) return !0;
          if ("meta" === II.tagName) {
            if (JI.headMetaDescKeywords && EJ(II.attributes.name).match(/^description|keywords$/)) return !0;
            if (JI.headMetaSocial && (EJ(II.attributes.property).match(/^(og|twitter|fb):/) || EJ(II.attributes.name).match(/^(og|twitter):/) || "pinterest" === EJ(II.attributes.name))) return !0;
            if (JI.headMetaRobots && ("robots" === EJ(II.attributes.name) || "googlebot" === EJ(II.attributes.name) || "bingbot" === EJ(II.attributes.name))) return !0;
            if (JI.headMetaHttpEquiv && void 0 !== II.attributes["http-equiv"]) return !0;
            if (JI.headMetaAuthorship && ("author" === EJ(II.attributes.name) || "generator" === EJ(II.attributes.name) || "framework" === EJ(II.attributes.name) || "publisher" === EJ(II.attributes.name) || "progid" === EJ(II.attributes.name) || EJ(II.attributes.property).match(/^article:/) || EJ(II.attributes.property).match(/^product:/))) return !0;
            if (JI.headMetaVerification && ("google-site-verification" === EJ(II.attributes.name) || "yandex-verification" === EJ(II.attributes.name) || "csrf-token" === EJ(II.attributes.name) || "p:domain_verify" === EJ(II.attributes.name) || "verify-v1" === EJ(II.attributes.name) || "verification" === EJ(II.attributes.name) || "shopify-checkout-api-token" === EJ(II.attributes.name))) return !0
          }
        }
        return !1
      }(GI, PI) || !WI && GI.type === wI.Text && !GI.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : YI();
      const oI = Object.assign(GI, {
        id: jI
      });
      if (pI.add(II, oI), -2 === jI) return null;
      HI && HI(II);
      let fI = !MI;
      if (oI.type === wI.Element) {
        fI = fI && !oI.needBlock, delete oI.needBlock;
        const JI = qI.shadowRoot(II);
        JI && KI(JI) && (oI.isShadowHost = !0)
      }
      if ((oI.type === wI.Document || oI.type === wI.Element) && fI) {
        PI.headWhitespace && oI.type === wI.Element && "head" === oI.tagName && (WI = !1);
        const JI = {
          doc: iI,
          mirror: pI,
          blockClass: rI,
          blockSelector: mI,
          needsMask: VI,
          maskTextClass: EI,
          maskTextSelector: gI,
          skipChild: MI,
          inlineStylesheet: uI,
          maskInputOptions: xI,
          maskTextFn: kI,
          maskInputFn: eI,
          slimDOMOptions: PI,
          dataURLOptions: DI,
          inlineImages: LI,
          recordCanvas: XI,
          preserveWhiteSpace: WI,
          onSerialize: HI,
          onIframeLoad: yI,
          iframeLoadTimeout: cI,
          onStylesheetLoad: nI,
          stylesheetLoadTimeout: CI,
          keepIframeSrcFn: FI,
          cssCaptured: !1
        };
        if (oI.type === wI.Element && "textarea" === oI.tagName && void 0 !== oI.attributes.value);
        else {
          oI.type === wI.Element && void 0 !== oI.attributes._cssText && "string" === typeof oI.attributes._cssText && (JI.cssCaptured = !0);
          for (const iI of Array.from(qI.childNodes(II))) {
            const II = wJ(iI, JI);
            II && oI.childNodes.push(II)
          }
        }
        let ZI = null;
        if (hI(II) && (ZI = qI.shadowRoot(II)))
          for (const II of Array.from(qI.childNodes(ZI))) {
            const iI = wJ(II, JI);
            iI && (KI(ZI) && (iI.isShadow = !0), oI.childNodes.push(iI))
          }
      }
      const sI = qI.parentNode(II);
      return sI && ZI(sI) && KI(sI) && (oI.isShadow = !0), oI.type === wI.Element && "iframe" === oI.tagName && function(II, JI, iI) {
        const pI = II.contentWindow;
        if (!pI) return;
        let rI, mI = !1;
        try {
          rI = pI.document.readyState
        } catch (gI) {
          return
        }
        if ("complete" !== rI) {
          const pI = setTimeout((() => {
            mI || (JI(), mI = !0)
          }), iI);
          return void II.addEventListener("load", (() => {
            clearTimeout(pI), mI = !0, JI()
          }))
        }
        const EI = "about:blank";
        if (pI.location.href !== EI || II.src === EI || "" === II.src) return setTimeout(JI, 0), II.addEventListener("load", JI);
        II.addEventListener("load", JI)
      }(II, (() => {
        const JI = II.contentDocument;
        if (JI && yI) {
          const iI = wJ(JI, {
            doc: JI,
            mirror: pI,
            blockClass: rI,
            blockSelector: mI,
            needsMask: VI,
            maskTextClass: EI,
            maskTextSelector: gI,
            skipChild: !1,
            inlineStylesheet: uI,
            maskInputOptions: xI,
            maskTextFn: kI,
            maskInputFn: eI,
            slimDOMOptions: PI,
            dataURLOptions: DI,
            inlineImages: LI,
            recordCanvas: XI,
            preserveWhiteSpace: WI,
            onSerialize: HI,
            onIframeLoad: yI,
            iframeLoadTimeout: cI,
            onStylesheetLoad: nI,
            stylesheetLoadTimeout: CI,
            keepIframeSrcFn: FI
          });
          iI && yI(II, iI)
        }
      }), cI), oI.type === wI.Element && "link" === oI.tagName && "string" === typeof oI.attributes.rel && ("stylesheet" === oI.attributes.rel || "preload" === oI.attributes.rel && "string" === typeof oI.attributes.href && "css" === bI(oI.attributes.href)) && function(II, JI, iI) {
        let pI, rI = !1;
        try {
          pI = II.sheet
        } catch (EI) {
          return
        }
        if (pI) return;
        const mI = setTimeout((() => {
          rI || (JI(), rI = !0)
        }), iI);
        II.addEventListener("load", (() => {
          clearTimeout(mI), rI = !0, JI()
        }))
      }(II, (() => {
        if (nI) {
          const JI = wJ(II, {
            doc: iI,
            mirror: pI,
            blockClass: rI,
            blockSelector: mI,
            needsMask: VI,
            maskTextClass: EI,
            maskTextSelector: gI,
            skipChild: !1,
            inlineStylesheet: uI,
            maskInputOptions: xI,
            maskTextFn: kI,
            maskInputFn: eI,
            slimDOMOptions: PI,
            dataURLOptions: DI,
            inlineImages: LI,
            recordCanvas: XI,
            preserveWhiteSpace: WI,
            onSerialize: HI,
            onIframeLoad: yI,
            iframeLoadTimeout: cI,
            onStylesheetLoad: nI,
            stylesheetLoadTimeout: CI,
            keepIframeSrcFn: FI
          });
          JI && nI(II, JI)
        }
      }), CI), oI
    }
    const MJ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      uJ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(II) {
            II.params.match(MJ) && (II.params = II.params.replace(MJ, "$1-$2"))
          }
        })
      },
      xJ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const II = [];
          return {
            Rule: function(JI) {
              -1 === II.indexOf(JI) && (II.push(JI), JI.selectors.forEach((function(II) {
                II.includes(":hover") && (JI.selector += ",\n" + II.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function kJ(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function eJ(II) {
      if (II.__esModule) return II;
      var JI = II.default;
      if ("function" == typeof JI) {
        var iI = function II() {
          return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
        };
        iI.prototype = JI.prototype
      } else iI = {};
      return Object.defineProperty(iI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(JI) {
        var pI = Object.getOwnPropertyDescriptor(II, JI);
        Object.defineProperty(iI, JI, pI.get ? pI : {
          enumerable: !0,
          get: function() {
            return II[JI]
          }
        })
      })), iI
    }
    var PJ, DJ = {
      exports: {}
    };

    function LJ() {
      if (PJ) return DJ.exports;
      PJ = 1;
      var II = String,
        JI = function() {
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
      return DJ.exports = JI(), DJ.exports.createColors = JI, DJ.exports
    }
    const XJ = eJ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var HJ, qJ;

    function hJ() {
      if (qJ) return HJ;
      qJ = 1;
      let II = LJ(),
        JI = XJ;
      class iI extends Error {
        constructor(II, JI, pI, rI, mI, EI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = JI.line, this.column = JI.column, this.endLine = pI.line, this.endColumn = pI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, iI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(iI) {
          if (!this.source) return "";
          let pI = this.source;
          null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
          let rI, mI, EI = pI.split(/\r?\n/),
            gI = Math.max(this.line - 3, 0),
            wI = Math.min(this.line + 2, EI.length),
            MI = String(wI).length;
          if (iI) {
            let {
              bold: JI,
              gray: iI,
              red: pI
            } = II.createColors(!0);
            rI = II => JI(pI(II)), mI = II => iI(II)
          } else rI = mI = II => II;
          return EI.slice(gI, wI).map(((II, JI) => {
            let iI = gI + 1 + JI,
              pI = " " + (" " + iI).slice(-MI) + " | ";
            if (iI === this.line) {
              let JI = mI(pI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return rI(">") + mI(pI) + II + "\n " + JI + rI("^")
            }
            return " " + mI(pI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return HJ = iI, iI.default = iI, HJ
    }
    var ZJ, KJ, yJ, cJ, nJ, CJ, FJ, NJ, AJ, VJ, bJ, WJ, GJ, jJ, oJ, fJ, sJ, tJ, SJ, TJ, dJ, aJ, OJ, YJ, RJ, QJ, UJ, lJ, vJ, zJ, BJ, Ii, Ji, ii, ri, mi, Ei, gi, wi, Mi, ui, xi, ki, ei, Pi, Di, Li, Xi, Hi, qi, Zi, Ki, yi, ci = {};

    function ni() {
      return ZJ || (ZJ = 1, ci.isClean = Symbol("isClean"), ci.my = Symbol("my")), ci
    }

    function Ci() {
      if (yJ) return KJ;
      yJ = 1;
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
      class JI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, JI) {
          let iI = "@" + II.name,
            pI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? iI += II.raws.afterName : pI && (iI += " "), II.nodes) this.block(II, iI + pI);
          else {
            let rI = (II.raws.between || "") + (JI ? ";" : "");
            this.builder(iI + pI + rI, II)
          }
        }
        beforeAfter(II, JI) {
          let iI;
          iI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === JI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let pI = II.parent,
            rI = 0;
          for (; pI && "root" !== pI.type;) rI += 1, pI = pI.parent;
          if (iI.includes("\n")) {
            let JI = this.raw(II, null, "indent");
            if (JI.length)
              for (let II = 0; II < rI; II++) iI += JI
          }
          return iI
        }
        block(II, JI) {
          let iI, pI = this.raw(II, "between", "beforeOpen");
          this.builder(JI + pI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), iI = this.raw(II, "after")) : iI = this.raw(II, "after", "emptyBody"), iI && this.builder(iI), this.builder("}", II, "end")
        }
        body(II) {
          let JI = II.nodes.length - 1;
          for (; JI > 0 && "comment" === II.nodes[JI].type;) JI -= 1;
          let iI = this.raw(II, "semicolon");
          for (let pI = 0; pI < II.nodes.length; pI++) {
            let rI = II.nodes[pI],
              mI = this.raw(rI, "before");
            mI && this.builder(mI), this.stringify(rI, JI !== pI || iI)
          }
        }
        comment(II) {
          let JI = this.raw(II, "left", "commentLeft"),
            iI = this.raw(II, "right", "commentRight");
          this.builder("/*" + JI + II.text + iI + "*/", II)
        }
        decl(II, JI) {
          let iI = this.raw(II, "between", "colon"),
            pI = II.prop + iI + this.rawValue(II, "value");
          II.important && (pI += II.raws.important || " !important"), JI && (pI += ";"), this.builder(pI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(JI, iI, pI) {
          let rI;
          if (pI || (pI = iI), iI && (rI = JI.raws[iI], "undefined" !== typeof rI)) return rI;
          let mI = JI.parent;
          if ("before" === pI) {
            if (!mI || "root" === mI.type && mI.first === JI) return "";
            if (mI && "document" === mI.type) return ""
          }
          if (!mI) return II[pI];
          let EI = JI.root();
          if (EI.rawCache || (EI.rawCache = {}), "undefined" !== typeof EI.rawCache[pI]) return EI.rawCache[pI];
          if ("before" === pI || "after" === pI) return this.beforeAfter(JI, pI);
          {
            let II = "raw" + ((gI = pI)[0].toUpperCase() + gI.slice(1));
            this[II] ? rI = this[II](EI, JI) : EI.walk((II => {
              if (rI = II.raws[iI], "undefined" !== typeof rI) return !1
            }))
          }
          var gI;
          return "undefined" === typeof rI && (rI = II[pI]), EI.rawCache[pI] = rI, rI
        }
        rawBeforeClose(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return JI = II.raws.after, JI.includes("\n") && (JI = JI.replace(/[^\n]+$/, "")), !1
          })), JI && (JI = JI.replace(/\S/g, "")), JI
        }
        rawBeforeComment(II, JI) {
          let iI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return iI = II.raws.before, iI.includes("\n") && (iI = iI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iI ? iI = this.raw(JI, null, "beforeDecl") : iI && (iI = iI.replace(/\S/g, "")), iI
        }
        rawBeforeDecl(II, JI) {
          let iI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return iI = II.raws.before, iI.includes("\n") && (iI = iI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iI ? iI = this.raw(JI, null, "beforeRule") : iI && (iI = iI.replace(/\S/g, "")), iI
        }
        rawBeforeOpen(II) {
          let JI;
          return II.walk((II => {
            if ("decl" !== II.type && (JI = II.raws.between, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawBeforeRule(II) {
          let JI;
          return II.walk((iI => {
            if (iI.nodes && (iI.parent !== II || II.first !== iI) && "undefined" !== typeof iI.raws.before) return JI = iI.raws.before, JI.includes("\n") && (JI = JI.replace(/[^\n]+$/, "")), !1
          })), JI && (JI = JI.replace(/\S/g, "")), JI
        }
        rawColon(II) {
          let JI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return JI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), JI
        }
        rawEmptyBody(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (JI = II.raws.after, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let JI;
          return II.walk((iI => {
            let pI = iI.parent;
            if (pI && pI !== II && pI.parent && pI.parent === II && "undefined" !== typeof iI.raws.before) {
              let II = iI.raws.before.split("\n");
              return JI = II[II.length - 1], JI = JI.replace(/\S/g, ""), !1
            }
          })), JI
        }
        rawSemicolon(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (JI = II.raws.semicolon, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawValue(II, JI) {
          let iI = II[JI],
            pI = II.raws[JI];
          return pI && pI.value === iI ? pI.raw : iI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, JI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, JI)
        }
      }
      return KJ = JI, JI.default = JI, KJ
    }

    function Fi() {
      if (nJ) return cJ;
      nJ = 1;
      let II = Ci();

      function JI(JI, iI) {
        new II(iI).stringify(JI)
      }
      return cJ = JI, JI.default = JI, cJ
    }

    function Ni() {
      if (FJ) return CJ;
      FJ = 1;
      let {
        isClean: II,
        my: JI
      } = ni(), iI = hJ(), pI = Ci(), rI = Fi();

      function mI(II, JI) {
        let iI = new II.constructor;
        for (let pI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, pI)) continue;
          if ("proxyCache" === pI) continue;
          let rI = II[pI],
            EI = typeof rI;
          "parent" === pI && "object" === EI ? JI && (iI[pI] = JI) : "source" === pI ? iI[pI] = rI : Array.isArray(rI) ? iI[pI] = rI.map((II => mI(II, iI))) : ("object" === EI && null !== rI && (rI = mI(rI)), iI[pI] = rI)
        }
        return iI
      }
      class EI {
        constructor() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[JI] = !0;
          for (let II in iI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let JI of iI[II]) "function" === typeof JI.clone ? this.append(JI.clone()) : this.append(JI)
            } else this[II] = iI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let JI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${JI.input.from}:${JI.start.line}:${JI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JI in II) this[JI] = II[JI];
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
            JI = mI(this);
          for (let iI in II) JI[iI] = II[iI];
          return JI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JI = this.clone(II);
          return this.parent.insertAfter(this, JI), JI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JI = this.clone(II);
          return this.parent.insertBefore(this, JI), JI
        }
        error(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: iI,
              start: pI
            } = this.rangeBy(JI);
            return this.source.input.error(II, {
              column: pI.column,
              line: pI.line
            }, {
              column: iI.column,
              line: iI.line
            }, JI)
          }
          return new iI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, JI) => "proxyOf" === JI ? II : "root" === JI ? () => II.root().toProxy() : II[JI],
            set: (II, JI, iI) => (II[JI] === iI || (II[JI] = iI, "prop" !== JI && "value" !== JI && "name" !== JI && "params" !== JI && "important" !== JI && "text" !== JI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let JI = this;
            for (; JI = JI.parent;) JI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, JI) {
          let iI = this.source.start;
          if (II.index) iI = this.positionInside(II.index, JI);
          else if (II.word) {
            let pI = (JI = this.toString()).indexOf(II.word); - 1 !== pI && (iI = this.positionInside(pI, JI))
          }
          return iI
        }
        positionInside(II, JI) {
          let iI = JI || this.toString(),
            pI = this.source.start.column,
            rI = this.source.start.line;
          for (let mI = 0; mI < II; mI++) "\n" === iI[mI] ? (pI = 1, rI += 1) : pI += 1;
          return {
            column: pI,
            line: rI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let JI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            iI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JI.column + 1,
              line: JI.line
            };
          if (II.word) {
            let pI = this.toString(),
              rI = pI.indexOf(II.word); - 1 !== rI && (JI = this.positionInside(rI, pI), iI = this.positionInside(rI + II.word.length, pI))
          } else II.start ? JI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (JI = this.positionInside(II.index)), II.end ? iI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? iI = this.positionInside(II.endIndex) : II.index && (iI = this.positionInside(II.index + 1));
          return (iI.line < JI.line || iI.line === JI.line && iI.column <= JI.column) && (iI = {
            column: JI.column + 1,
            line: JI.line
          }), {
            end: iI,
            start: JI
          }
        }
        raw(II, JI) {
          return (new pI).raw(this, II, JI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pI = this,
              rI = !1;
            for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
            for (let II of JI) II === this ? rI = !0 : rI ? (this.parent.insertAfter(pI, II), pI = II) : this.parent.insertBefore(pI, II);
            rI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, JI) {
          let iI = {},
            pI = null == JI;
          JI = JI || new Map;
          let rI = 0;
          for (let mI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, mI)) continue;
            if ("parent" === mI || "proxyCache" === mI) continue;
            let II = this[mI];
            if (Array.isArray(II)) iI[mI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, JI) : II));
            else if ("object" === typeof II && II.toJSON) iI[mI] = II.toJSON(null, JI);
            else if ("source" === mI) {
              let pI = JI.get(II.input);
              null == pI && (pI = rI, JI.set(II.input, rI), rI++), iI[mI] = {
                end: II.end,
                inputId: pI,
                start: II.start
              }
            } else iI[mI] = II
          }
          return pI && (iI.inputs = [...JI.keys()].map((II => II.toJSON()))), iI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
          II.stringify && (II = II.stringify);
          let JI = "";
          return II(this, (II => {
            JI += II
          })), JI
        }
        warn(II, JI, iI) {
          let pI = {
            node: this
          };
          for (let rI in iI) pI[rI] = iI[rI];
          return II.warn(JI, pI)
        }
        get proxyOf() {
          return this
        }
      }
      return CJ = EI, EI.default = EI, CJ
    }

    function Ai() {
      if (AJ) return NJ;
      AJ = 1;
      let II = Ni();
      class JI extends II {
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
      return NJ = JI, JI.default = JI, NJ
    }

    function Vi() {
      if (bJ) return VJ;
      bJ = 1;
      return VJ = {
        nanoid: function() {
          let II = "",
            JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let iI = "",
              pI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
            for (; pI--;) iI += II[Math.random() * II.length | 0];
            return iI
          }
        }
      }, VJ
    }

    function bi() {
      if (GJ) return WJ;
      GJ = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = XJ, {
        existsSync: iI,
        readFileSync: pI
      } = XJ, {
        dirname: rI,
        join: mI
      } = XJ;
      class EI {
        constructor(II, JI) {
          if (!1 === JI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let iI = JI.map ? JI.map.prev : void 0,
            pI = this.loadMap(JI.from, iI);
          !this.mapFile && JI.from && (this.mapFile = JI.from), this.mapFile && (this.root = rI(this.mapFile)), pI && (this.text = pI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return JI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JI, "base64").toString() : window.atob(JI);
          var JI;
          let iI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + iI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let JI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JI) return;
          let iI = II.lastIndexOf(JI.pop()),
            pI = II.indexOf("*/", iI);
          iI > -1 && pI > -1 && (this.annotation = this.getAnnotationURL(II.substring(iI, pI)))
        }
        loadFile(II) {
          if (this.root = rI(II), iI(II)) return this.mapFile = II, pI(II, "utf-8").toString().trim()
        }
        loadMap(iI, pI) {
          if (!1 === pI) return !1;
          if (pI) {
            if ("string" === typeof pI) return pI;
            if ("function" !== typeof pI) {
              if (pI instanceof II) return JI.fromSourceMap(pI).toString();
              if (pI instanceof JI) return pI.toString();
              if (this.isMap(pI)) return JSON.stringify(pI);
              throw new Error("Unsupported previous source map format: " + pI.toString())
            } {
              let II = pI(iI);
              if (II) {
                let JI = this.loadFile(II);
                if (!JI) throw new Error("Unable to load previous source map: " + II.toString());
                return JI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return iI && (II = mI(rI(iI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, JI) {
          return !!II && II.substr(0, JI.length) === JI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return WJ = EI, EI.default = EI, WJ
    }

    function Wi() {
      if (oJ) return jJ;
      oJ = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = XJ, {
        fileURLToPath: iI,
        pathToFileURL: pI
      } = XJ, {
        isAbsolute: rI,
        resolve: mI
      } = XJ, {
        nanoid: EI
      } = Vi(), gI = XJ, wI = hJ(), MI = bi(), uI = Symbol("fromOffsetCache"), xI = Boolean(II && JI), kI = Boolean(mI && rI);
      class eI {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JI.from && (!kI || /^\w+:\/\//.test(JI.from) || rI(JI.from) ? this.file = JI.from : this.file = mI(JI.from)), kI && xI) {
            let II = new MI(this.css, JI);
            if (II.text) {
              this.map = II;
              let JI = II.consumer().file;
              !this.file && JI && (this.file = this.mapResolve(JI))
            }
          }
          this.file || (this.id = "<input css " + EI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, JI, iI) {
          let rI, mI, EI, gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JI && "object" === typeof JI) {
            let II = JI,
              pI = iI;
            if ("number" === typeof II.offset) {
              let pI = this.fromOffset(II.offset);
              JI = pI.line, iI = pI.col
            } else JI = II.line, iI = II.column;
            if ("number" === typeof pI.offset) {
              let II = this.fromOffset(pI.offset);
              mI = II.line, EI = II.col
            } else mI = pI.line, EI = pI.column
          } else if (!iI) {
            let II = this.fromOffset(JI);
            JI = II.line, iI = II.col
          }
          let MI = this.origin(JI, iI, mI, EI);
          return rI = MI ? new wI(II, void 0 === MI.endLine ? MI.line : {
            column: MI.column,
            line: MI.line
          }, void 0 === MI.endLine ? MI.column : {
            column: MI.endColumn,
            line: MI.endLine
          }, MI.source, MI.file, gI.plugin) : new wI(II, void 0 === mI ? JI : {
            column: iI,
            line: JI
          }, void 0 === mI ? iI : {
            column: EI,
            line: mI
          }, this.css, this.file, gI.plugin), rI.input = {
            column: iI,
            endColumn: EI,
            endLine: mI,
            line: JI,
            source: this.css
          }, this.file && (pI && (rI.input.url = pI(this.file).toString()), rI.input.file = this.file), rI
        }
        fromOffset(II) {
          let JI, iI;
          if (this[uI]) iI = this[uI];
          else {
            let II = this.css.split("\n");
            iI = new Array(II.length);
            let JI = 0;
            for (let pI = 0, rI = II.length; pI < rI; pI++) iI[pI] = JI, JI += II[pI].length + 1;
            this[uI] = iI
          }
          JI = iI[iI.length - 1];
          let pI = 0;
          if (II >= JI) pI = iI.length - 1;
          else {
            let JI, rI = iI.length - 2;
            for (; pI < rI;)
              if (JI = pI + (rI - pI >> 1), II < iI[JI]) rI = JI - 1;
              else {
                if (!(II >= iI[JI + 1])) {
                  pI = JI;
                  break
                }
                pI = JI + 1
              }
          }
          return {
            col: II - iI[pI] + 1,
            line: pI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : mI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, JI, mI, EI) {
          if (!this.map) return !1;
          let gI, wI, MI = this.map.consumer(),
            uI = MI.originalPositionFor({
              column: JI,
              line: II
            });
          if (!uI.source) return !1;
          "number" === typeof mI && (gI = MI.originalPositionFor({
            column: EI,
            line: mI
          })), wI = rI(uI.source) ? pI(uI.source) : new URL(uI.source, this.map.consumer().sourceRoot || pI(this.map.mapFile));
          let xI = {
            column: uI.column,
            endColumn: gI && gI.column,
            endLine: gI && gI.line,
            line: uI.line,
            url: wI.toString()
          };
          if ("file:" === wI.protocol) {
            if (!iI) throw new Error("file: protocol is not available in this PostCSS build");
            xI.file = iI(wI)
          }
          let kI = MI.sourceContentFor(uI.source);
          return kI && (xI.source = kI), xI
        }
        toJSON() {
          let II = {};
          for (let JI of ["hasBOM", "css", "file", "id"]) null != this[JI] && (II[JI] = this[JI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return jJ = eI, eI.default = eI, gI && gI.registerInput && gI.registerInput(eI), jJ
    }

    function Gi() {
      if (sJ) return fJ;
      sJ = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = XJ, {
        dirname: iI,
        relative: pI,
        resolve: rI,
        sep: mI
      } = XJ, {
        pathToFileURL: EI
      } = XJ, gI = Wi(), wI = Boolean(II && JI), MI = Boolean(iI && rI && pI && mI);
      return fJ = class {
        constructor(II, JI, iI, pI) {
          this.stringify = II, this.mapOpts = iI.map || {}, this.root = JI, this.opts = iI, this.css = pI, this.originalCSS = pI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JI = "\n";
          this.css.includes("\r\n") && (JI = "\r\n"), this.css += JI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let JI of this.previous()) {
            let pI, rI = this.toUrl(this.path(JI.file)),
              mI = JI.root || iI(JI.file);
            !1 === this.mapOpts.sourcesContent ? (pI = new II(JI.text), pI.sourcesContent && (pI.sourcesContent = null)) : pI = JI.consumer(), this.map.applySourceMap(pI, rI, this.toUrl(this.path(mI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let JI = this.root.nodes.length - 1; JI >= 0; JI--) II = this.root.nodes[JI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), MI && wI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (JI => {
              II += JI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = JI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JI({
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
          this.css = "", this.map = new JI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, iI, pI = 1,
            rI = 1,
            mI = "<no source>",
            EI = {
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
          this.stringify(this.root, ((JI, gI, wI) => {
            if (this.css += JI, gI && "end" !== wI && (EI.generated.line = pI, EI.generated.column = rI - 1, gI.source && gI.source.start ? (EI.source = this.sourcePath(gI), EI.original.line = gI.source.start.line, EI.original.column = gI.source.start.column - 1, this.map.addMapping(EI)) : (EI.source = mI, EI.original.line = 1, EI.original.column = 0, this.map.addMapping(EI))), II = JI.match(/\n/g), II ? (pI += II.length, iI = JI.lastIndexOf("\n"), rI = JI.length - iI) : rI += JI.length, gI && "start" !== wI) {
              let II = gI.parent || {
                raws: {}
              };
              ("decl" === gI.type || "atrule" === gI.type && !gI.nodes) && gI === II.last && !II.raws.semicolon || (gI.source && gI.source.end ? (EI.source = this.sourcePath(gI), EI.original.line = gI.source.end.line, EI.original.column = gI.source.end.column - 1, EI.generated.line = pI, EI.generated.column = rI - 2, this.map.addMapping(EI)) : (EI.source = mI, EI.original.line = 1, EI.original.column = 0, EI.generated.line = pI, EI.generated.column = rI - 1, this.map.addMapping(EI)))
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
          let JI = this.memoizedPaths.get(II);
          if (JI) return JI;
          let mI = this.opts.to ? iI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (mI = iI(rI(mI, this.mapOpts.annotation)));
          let EI = pI(mI, II);
          return this.memoizedPaths.set(II, EI), EI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let JI = II.source.input.map;
                this.previousMaps.includes(JI) || this.previousMaps.push(JI)
              }
            }));
            else {
              let II = new gI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((JI => {
            if (JI.source) {
              let iI = JI.source.input.from;
              if (iI && !II[iI]) {
                II[iI] = !0;
                let pI = this.usesFileUrls ? this.toFileUrl(iI) : this.toUrl(this.path(iI));
                this.map.setSourceContent(pI, JI.source.input.css)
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
          let JI = this.memoizedFileURLs.get(II);
          if (JI) return JI;
          if (EI) {
            let JI = EI(II).toString();
            return this.memoizedFileURLs.set(II, JI), JI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let JI = this.memoizedURLs.get(II);
          if (JI) return JI;
          "\\" === mI && (II = II.replace(/\\/g, "/"));
          let iI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, iI), iI
        }
      }
    }

    function ji() {
      if (SJ) return tJ;
      SJ = 1;
      let II = Ni();
      class JI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return tJ = JI, JI.default = JI, tJ
    }

    function oi() {
      if (dJ) return TJ;
      dJ = 1;
      let II, JI, iI, pI, {
          isClean: rI,
          my: mI
        } = ni(),
        EI = Ai(),
        gI = ji(),
        wI = Ni();

      function MI(II) {
        return II.map((II => (II.nodes && (II.nodes = MI(II.nodes)), delete II.source, II)))
      }

      function uI(II) {
        if (II[rI] = !1, II.proxyOf.nodes)
          for (let JI of II.proxyOf.nodes) uI(JI)
      }
      class xI extends wI {
        append() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          for (let pI of JI) {
            let II = this.normalize(pI, this.last);
            for (let JI of II) this.proxyOf.nodes.push(JI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let JI of this.nodes) JI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let JI, iI, pI = this.getIterator();
          for (; this.indexes[pI] < this.proxyOf.nodes.length && (JI = this.indexes[pI], iI = II(this.proxyOf.nodes[JI], JI), !1 !== iI);) this.indexes[pI] += 1;
          return delete this.indexes[pI], iI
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
            get: (II, JI) => "proxyOf" === JI ? II : II[JI] ? "each" === JI || "string" === typeof JI && JI.startsWith("walk") ? function() {
              for (var iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
              return II[JI](...pI.map((II => "function" === typeof II ? (JI, iI) => II(JI.toProxy(), iI) : II)))
            } : "every" === JI || "some" === JI ? iI => II[JI]((function(II) {
              for (var JI = arguments.length, pI = new Array(JI > 1 ? JI - 1 : 0), rI = 1; rI < JI; rI++) pI[rI - 1] = arguments[rI];
              return iI(II.toProxy(), ...pI)
            })) : "root" === JI ? () => II.root().toProxy() : "nodes" === JI ? II.nodes.map((II => II.toProxy())) : "first" === JI || "last" === JI ? II[JI].toProxy() : II[JI] : II[JI],
            set: (II, JI, iI) => (II[JI] === iI || (II[JI] = iI, "name" !== JI && "params" !== JI && "selector" !== JI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, JI) {
          let iI, pI = this.index(II),
            rI = this.normalize(JI, this.proxyOf.nodes[pI]).reverse();
          pI = this.index(II);
          for (let mI of rI) this.proxyOf.nodes.splice(pI + 1, 0, mI);
          for (let mI in this.indexes) iI = this.indexes[mI], pI < iI && (this.indexes[mI] = iI + rI.length);
          return this.markDirty(), this
        }
        insertBefore(II, JI) {
          let iI, pI = this.index(II),
            rI = 0 === pI && "prepend",
            mI = this.normalize(JI, this.proxyOf.nodes[pI], rI).reverse();
          pI = this.index(II);
          for (let EI of mI) this.proxyOf.nodes.splice(pI, 0, EI);
          for (let EI in this.indexes) iI = this.indexes[EI], pI <= iI && (this.indexes[EI] = iI + mI.length);
          return this.markDirty(), this
        }
        normalize(pI, wI) {
          if ("string" === typeof pI) pI = MI(II(pI).nodes);
          else if ("undefined" === typeof pI) pI = [];
          else if (Array.isArray(pI)) {
            pI = pI.slice(0);
            for (let II of pI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === pI.type && "document" !== this.type) {
            pI = pI.nodes.slice(0);
            for (let II of pI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (pI.type) pI = [pI];
          else if (pI.prop) {
            if ("undefined" === typeof pI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pI.value && (pI.value = String(pI.value)), pI = [new EI(pI)]
          } else if (pI.selector) pI = [new JI(pI)];
          else if (pI.name) pI = [new iI(pI)];
          else {
            if (!pI.text) throw new Error("Unknown node type in node creation");
            pI = [new gI(pI)]
          }
          return pI.map((II => (II[mI] || xI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[rI] && uI(II), "undefined" === typeof II.raws.before && wI && "undefined" !== typeof wI.raws.before && (II.raws.before = wI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          JI = JI.reverse();
          for (let pI of JI) {
            let II = this.normalize(pI, this.first, "prepend").reverse();
            for (let JI of II) this.proxyOf.nodes.unshift(JI);
            for (let JI in this.indexes) this.indexes[JI] = this.indexes[JI] + II.length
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
          let JI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let iI in this.indexes) JI = this.indexes[iI], JI >= II && (this.indexes[iI] = JI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, JI, iI) {
          return iI || (iI = JI, JI = {}), this.walkDecls((pI => {
            JI.props && !JI.props.includes(pI.prop) || JI.fast && !pI.value.includes(JI.fast) || (pI.value = pI.value.replace(II, iI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((JI, iI) => {
            let pI;
            try {
              pI = II(JI, iI)
            } catch (rI) {
              throw JI.addToError(rI)
            }
            return !1 !== pI && JI.walk && (pI = JI.walk(II)), pI
          }))
        }
        walkAtRules(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("atrule" === iI.type && II.test(iI.name)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("atrule" === iI.type && iI.name === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("atrule" === II.type) return JI(II, iI)
          })))
        }
        walkComments(II) {
          return this.walk(((JI, iI) => {
            if ("comment" === JI.type) return II(JI, iI)
          }))
        }
        walkDecls(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("decl" === iI.type && II.test(iI.prop)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("decl" === iI.type && iI.prop === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("decl" === II.type) return JI(II, iI)
          })))
        }
        walkRules(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("rule" === iI.type && II.test(iI.selector)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("rule" === iI.type && iI.selector === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("rule" === II.type) return JI(II, iI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xI.registerParse = JI => {
        II = JI
      }, xI.registerRule = II => {
        JI = II
      }, xI.registerAtRule = II => {
        iI = II
      }, xI.registerRoot = II => {
        pI = II
      }, TJ = xI, xI.default = xI, xI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, iI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, JI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, EI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, gI.prototype) : "root" === II.type && Object.setPrototypeOf(II, pI.prototype), II[mI] = !0, II.nodes && II.nodes.forEach((II => {
          xI.rebuild(II)
        }))
      }, TJ
    }

    function fi() {
      if (OJ) return aJ;
      OJ = 1;
      let II, JI, iI = oi();
      class pI extends iI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new JI, this, iI).stringify()
        }
      }
      return pI.registerLazyResult = JI => {
        II = JI
      }, pI.registerProcessor = II => {
        JI = II
      }, aJ = pI, pI.default = pI, aJ
    }

    function si() {
      if (RJ) return YJ;
      RJ = 1;
      let II = {};
      return YJ = function(JI) {
        II[JI] || (II[JI] = !0, "undefined" !== typeof console && console.warn && console.warn(JI))
      }
    }

    function ti() {
      if (UJ) return QJ;
      UJ = 1;
      class II {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, JI.node && JI.node.source) {
            let II = JI.node.rangeBy(JI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let iI in JI) this[iI] = JI[iI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return QJ = II, II.default = II, QJ
    }

    function Si() {
      if (vJ) return lJ;
      vJ = 1;
      let II = ti();
      class JI {
        constructor(II, JI, iI) {
          this.processor = II, this.messages = [], this.root = JI, this.opts = iI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JI) {
          let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          iI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iI.plugin = this.lastPlugin.postcssPlugin);
          let pI = new II(JI, iI);
          return this.messages.push(pI), pI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return lJ = JI, JI.default = JI, lJ
    }

    function Ti() {
      if (Ji) return Ii;
      Ji = 1;
      let II = oi();
      class JI extends II {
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
      return Ii = JI, JI.default = JI, II.registerAtRule(JI), Ii
    }

    function di() {
      if (ri) return ii;
      ri = 1;
      let II, JI, iI = oi();
      class pI extends iI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, JI, iI) {
          let pI = super.normalize(II);
          if (JI)
            if ("prepend" === iI) this.nodes.length > 1 ? JI.raws.before = this.nodes[1].raws.before : delete JI.raws.before;
            else if (this.first !== JI)
            for (let rI of pI) rI.raws.before = JI.raws.before;
          return pI
        }
        removeChild(II, JI) {
          let iI = this.index(II);
          return !JI && 0 === iI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[iI].raws.before), super.removeChild(II)
        }
        toResult() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new JI, this, iI).stringify()
        }
      }
      return pI.registerLazyResult = JI => {
        II = JI
      }, pI.registerProcessor = II => {
        JI = II
      }, ii = pI, pI.default = pI, iI.registerRoot(pI), ii
    }

    function ai() {
      if (Ei) return mi;
      Ei = 1;
      let II = {
        comma: JI => II.split(JI, [","], !0),
        space: JI => II.split(JI, [" ", "\n", "\t"]),
        split(II, JI, iI) {
          let pI = [],
            rI = "",
            mI = !1,
            EI = 0,
            gI = !1,
            wI = "",
            MI = !1;
          for (let uI of II) MI ? MI = !1 : "\\" === uI ? MI = !0 : gI ? uI === wI && (gI = !1) : '"' === uI || "'" === uI ? (gI = !0, wI = uI) : "(" === uI ? EI += 1 : ")" === uI ? EI > 0 && (EI -= 1) : 0 === EI && JI.includes(uI) && (mI = !0), mI ? ("" !== rI && pI.push(rI.trim()), rI = "", mI = !1) : rI += uI;
          return (iI || "" !== rI) && pI.push(rI.trim()), pI
        }
      };
      return mi = II, II.default = II, mi
    }

    function Oi() {
      if (wi) return gi;
      wi = 1;
      let II = oi(),
        JI = ai();
      class iI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JI.comma(this.selector)
        }
        set selectors(II) {
          let JI = this.selector ? this.selector.match(/,\s*/) : null,
            iI = JI ? JI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(iI)
        }
      }
      return gi = iI, iI.default = iI, II.registerRule(iI), gi
    }

    function Yi() {
      if (ui) return Mi;
      ui = 1;
      let II = Ai(),
        JI = function() {
          if (BJ) return zJ;
          BJ = 1;
          const II = "'".charCodeAt(0),
            JI = '"'.charCodeAt(0),
            iI = "\\".charCodeAt(0),
            pI = "/".charCodeAt(0),
            rI = "\n".charCodeAt(0),
            mI = " ".charCodeAt(0),
            EI = "\f".charCodeAt(0),
            gI = "\t".charCodeAt(0),
            wI = "\r".charCodeAt(0),
            MI = "[".charCodeAt(0),
            uI = "]".charCodeAt(0),
            xI = "(".charCodeAt(0),
            kI = ")".charCodeAt(0),
            eI = "{".charCodeAt(0),
            PI = "}".charCodeAt(0),
            DI = ";".charCodeAt(0),
            LI = "*".charCodeAt(0),
            XI = ":".charCodeAt(0),
            HI = "@".charCodeAt(0),
            qI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            hI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ZI = /.[\r\n"'(/\\]/,
            KI = /[\da-f]/i;
          return zJ = function(yI) {
            let cI, nI, CI, FI, NI, AI, VI, bI, WI, GI, jI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              oI = yI.css.valueOf(),
              fI = jI.ignoreErrors,
              sI = oI.length,
              tI = 0,
              SI = [],
              TI = [];

            function dI(II) {
              throw yI.error("Unclosed " + II, tI)
            }
            return {
              back: function(II) {
                TI.push(II)
              },
              endOfFile: function() {
                return 0 === TI.length && tI >= sI
              },
              nextToken: function(yI) {
                if (TI.length) return TI.pop();
                if (tI >= sI) return;
                let jI = !!yI && yI.ignoreUnclosed;
                switch (cI = oI.charCodeAt(tI), cI) {
                  case rI:
                  case mI:
                  case gI:
                  case wI:
                  case EI:
                    nI = tI;
                    do {
                      nI += 1, cI = oI.charCodeAt(nI)
                    } while (cI === mI || cI === rI || cI === gI || cI === wI || cI === EI);
                    GI = ["space", oI.slice(tI, nI)], tI = nI - 1;
                    break;
                  case MI:
                  case uI:
                  case eI:
                  case PI:
                  case XI:
                  case DI:
                  case kI: {
                    let II = String.fromCharCode(cI);
                    GI = [II, II, tI];
                    break
                  }
                  case xI:
                    if (bI = SI.length ? SI.pop()[1] : "", WI = oI.charCodeAt(tI + 1), "url" === bI && WI !== II && WI !== JI && WI !== mI && WI !== rI && WI !== gI && WI !== EI && WI !== wI) {
                      nI = tI;
                      do {
                        if (AI = !1, nI = oI.indexOf(")", nI + 1), -1 === nI) {
                          if (fI || jI) {
                            nI = tI;
                            break
                          }
                          dI("bracket")
                        }
                        for (VI = nI; oI.charCodeAt(VI - 1) === iI;) VI -= 1, AI = !AI
                      } while (AI);
                      GI = ["brackets", oI.slice(tI, nI + 1), tI, nI], tI = nI
                    } else nI = oI.indexOf(")", tI + 1), FI = oI.slice(tI, nI + 1), -1 === nI || ZI.test(FI) ? GI = ["(", "(", tI] : (GI = ["brackets", FI, tI, nI], tI = nI);
                    break;
                  case II:
                  case JI:
                    CI = cI === II ? "'" : '"', nI = tI;
                    do {
                      if (AI = !1, nI = oI.indexOf(CI, nI + 1), -1 === nI) {
                        if (fI || jI) {
                          nI = tI + 1;
                          break
                        }
                        dI("string")
                      }
                      for (VI = nI; oI.charCodeAt(VI - 1) === iI;) VI -= 1, AI = !AI
                    } while (AI);
                    GI = ["string", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  case HI:
                    qI.lastIndex = tI + 1, qI.test(oI), nI = 0 === qI.lastIndex ? oI.length - 1 : qI.lastIndex - 2, GI = ["at-word", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  case iI:
                    for (nI = tI, NI = !0; oI.charCodeAt(nI + 1) === iI;) nI += 1, NI = !NI;
                    if (cI = oI.charCodeAt(nI + 1), NI && cI !== pI && cI !== mI && cI !== rI && cI !== gI && cI !== wI && cI !== EI && (nI += 1, KI.test(oI.charAt(nI)))) {
                      for (; KI.test(oI.charAt(nI + 1));) nI += 1;
                      oI.charCodeAt(nI + 1) === mI && (nI += 1)
                    }
                    GI = ["word", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  default:
                    cI === pI && oI.charCodeAt(tI + 1) === LI ? (nI = oI.indexOf("*/", tI + 2) + 1, 0 === nI && (fI || jI ? nI = oI.length : dI("comment")), GI = ["comment", oI.slice(tI, nI + 1), tI, nI], tI = nI) : (hI.lastIndex = tI + 1, hI.test(oI), nI = 0 === hI.lastIndex ? oI.length - 1 : hI.lastIndex - 2, GI = ["word", oI.slice(tI, nI + 1), tI, nI], SI.push(GI), tI = nI)
                }
                return tI++, GI
              },
              position: function() {
                return tI
              }
            }
          }, zJ
        }(),
        iI = ji(),
        pI = Ti(),
        rI = di(),
        mI = Oi();
      const EI = {
        empty: !0,
        space: !0
      };
      return Mi = class {
        constructor(II) {
          this.input = II, this.root = new rI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let JI, iI, rI, mI = new pI;
          mI.name = II[1].slice(1), "" === mI.name && this.unnamedAtrule(mI, II), this.init(mI, II[2]);
          let EI = !1,
            gI = !1,
            wI = [],
            MI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JI = (II = this.tokenizer.nextToken())[0], "(" === JI || "[" === JI ? MI.push("(" === JI ? ")" : "]") : "{" === JI && MI.length > 0 ? MI.push("}") : JI === MI[MI.length - 1] && MI.pop(), 0 === MI.length) {
              if (";" === JI) {
                mI.source.end = this.wZ(II[2]), mI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JI) {
                gI = !0;
                break
              }
              if ("}" === JI) {
                if (wI.length > 0) {
                  for (rI = wI.length - 1, iI = wI[rI]; iI && "space" === iI[0];) iI = wI[--rI];
                  iI && (mI.source.end = this.wZ(iI[3] || iI[2]), mI.source.end.offset++)
                }
                this.end(II);
                break
              }
              wI.push(II)
            } else wI.push(II);
            if (this.tokenizer.endOfFile()) {
              EI = !0;
              break
            }
          }
          mI.raws.between = this.spacesAndCommentsFromEnd(wI), wI.length ? (mI.raws.afterName = this.spacesAndCommentsFromStart(wI), this.raw(mI, "params", wI), EI && (II = wI[wI.length - 1], mI.source.end = this.wZ(II[3] || II[2]), mI.source.end.offset++, this.spaces = mI.raws.between, mI.raws.between = "")) : (mI.raws.afterName = "", mI.params = ""), gI && (mI.nodes = [], this.current = mI)
        }
        checkMissedSemicolon(II) {
          let JI = this.colon(II);
          if (!1 === JI) return;
          let iI, pI = 0;
          for (let rI = JI - 1; rI >= 0 && (iI = II[rI], "space" === iI[0] || (pI += 1, 2 !== pI)); rI--);
          throw this.input.error("Missed semicolon", "word" === iI[0] ? iI[3] + 1 : iI[2])
        }
        colon(II) {
          let JI, iI, pI, rI = 0;
          for (let [mI, EI] of II.entries()) {
            if (JI = EI, iI = JI[0], "(" === iI && (rI += 1), ")" === iI && (rI -= 1), 0 === rI && ":" === iI) {
              if (pI) {
                if ("word" === pI[0] && "progid" === pI[1]) continue;
                return mI
              }
              this.doubleColon(JI)
            }
            pI = JI
          }
          return !1
        }
        comment(II) {
          let JI = new iI;
          this.init(JI, II[2]), JI.source.end = this.wZ(II[3] || II[2]), JI.source.end.offset++;
          let pI = II[1].slice(2, -2);
          if (/^\s*$/.test(pI)) JI.text = "", JI.raws.left = pI, JI.raws.right = "";
          else {
            let II = pI.match(/^(\s*)([^]*\S)(\s*)$/);
            JI.text = II[2], JI.raws.left = II[1], JI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JI(this.input)
        }
        decl(JI, iI) {
          let pI = new II;
          this.init(pI, JI[0][2]);
          let rI, mI = JI[JI.length - 1];
          for (";" === mI[0] && (this.semicolon = !0, JI.pop()), pI.source.end = this.wZ(mI[3] || mI[2] || function(II) {
              for (let JI = II.length - 1; JI >= 0; JI--) {
                let iI = II[JI],
                  pI = iI[3] || iI[2];
                if (pI) return pI
              }
            }(JI)), pI.source.end.offset++;
            "word" !== JI[0][0];) 1 === JI.length && this.unknownWord(JI), pI.raws.before += JI.shift()[1];
          for (pI.source.start = this.wZ(JI[0][2]), pI.prop = ""; JI.length;) {
            let II = JI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            pI.prop += JI.shift()[1]
          }
          for (pI.raws.between = ""; JI.length;) {
            if (rI = JI.shift(), ":" === rI[0]) {
              pI.raws.between += rI[1];
              break
            }
            "word" === rI[0] && /\w/.test(rI[1]) && this.unknownWord([rI]), pI.raws.between += rI[1]
          }
          "_" !== pI.prop[0] && "*" !== pI.prop[0] || (pI.raws.before += pI.prop[0], pI.prop = pI.prop.slice(1));
          let EI, gI = [];
          for (; JI.length && (EI = JI[0][0], "space" === EI || "comment" === EI);) gI.push(JI.shift());
          this.precheckMissedSemicolon(JI);
          for (let II = JI.length - 1; II >= 0; II--) {
            if (rI = JI[II], "!important" === rI[1].toLowerCase()) {
              pI.important = !0;
              let iI = this.stringFrom(JI, II);
              iI = this.spacesFromEnd(JI) + iI, " !important" !== iI && (pI.raws.important = iI);
              break
            }
            if ("important" === rI[1].toLowerCase()) {
              let iI = JI.slice(0),
                rI = "";
              for (let JI = II; JI > 0; JI--) {
                let II = iI[JI][0];
                if (0 === rI.trim().indexOf("!") && "space" !== II) break;
                rI = iI.pop()[1] + rI
              }
              0 === rI.trim().indexOf("!") && (pI.important = !0, pI.raws.important = rI, JI = iI)
            }
            if ("space" !== rI[0] && "comment" !== rI[0]) break
          }
          JI.some((II => "space" !== II[0] && "comment" !== II[0])) && (pI.raws.between += gI.map((II => II[1])).join(""), gI = []), this.raw(pI, "value", gI.concat(JI), iI), pI.value.includes(":") && !iI && this.checkMissedSemicolon(JI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let JI = new mI;
          this.init(JI, II[2]), JI.selector = "", JI.raws.between = "", this.current = JI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wZ(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wZ(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wZ(II) {
          let JI = this.input.fromOffset(II);
          return {
            column: JI.col,
            line: JI.line,
            offset: II
          }
        }
        init(II, JI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.wZ(JI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let JI = !1,
            iI = null,
            pI = !1,
            rI = null,
            mI = [],
            EI = II[1].startsWith("--"),
            gI = [],
            wI = II;
          for (; wI;) {
            if (iI = wI[0], gI.push(wI), "(" === iI || "[" === iI) rI || (rI = wI), mI.push("(" === iI ? ")" : "]");
            else if (EI && pI && "{" === iI) rI || (rI = wI), mI.push("}");
            else if (0 === mI.length) {
              if (";" === iI) {
                if (pI) return void this.decl(gI, EI);
                break
              }
              if ("{" === iI) return void this.rule(gI);
              if ("}" === iI) {
                this.tokenizer.back(gI.pop()), JI = !0;
                break
              }
              ":" === iI && (pI = !0)
            } else iI === mI[mI.length - 1] && (mI.pop(), 0 === mI.length && (rI = null));
            wI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JI = !0), mI.length > 0 && this.unclosedBracket(rI), JI && pI) {
            if (!EI)
              for (; gI.length && (wI = gI[gI.length - 1][0], "space" === wI || "comment" === wI);) this.tokenizer.back(gI.pop());
            this.decl(gI, EI)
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
        raw(II, JI, iI, pI) {
          let rI, mI, gI, wI, MI = iI.length,
            uI = "",
            xI = !0;
          for (let kI = 0; kI < MI; kI += 1) rI = iI[kI], mI = rI[0], "space" !== mI || kI !== MI - 1 || pI ? "comment" === mI ? (wI = iI[kI - 1] ? iI[kI - 1][0] : "empty", gI = iI[kI + 1] ? iI[kI + 1][0] : "empty", EI[wI] || EI[gI] || "," === uI.slice(-1) ? xI = !1 : uI += rI[1]) : uI += rI[1] : xI = !1;
          if (!xI) {
            let pI = iI.reduce(((II, JI) => II + JI[1]), "");
            II.raws[JI] = {
              raw: pI,
              value: uI
            }
          }
          II[JI] = uI
        }
        rule(II) {
          II.pop();
          let JI = new mI;
          this.init(JI, II[0][2]), JI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(JI, "selector", II), this.current = JI
        }
        spacesAndCommentsFromEnd(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[II.length - 1][0], "space" === JI || "comment" === JI);) iI = II.pop()[1] + iI;
          return iI
        }
        spacesAndCommentsFromStart(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[0][0], "space" === JI || "comment" === JI);) iI += II.shift()[1];
          return iI
        }
        spacesFromEnd(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[II.length - 1][0], "space" === JI);) iI = II.pop()[1] + iI;
          return iI
        }
        stringFrom(II, JI) {
          let iI = "";
          for (let pI = JI; pI < II.length; pI++) iI += II[pI][1];
          return II.splice(JI, II.length - JI), iI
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
        unnamedAtrule(II, JI) {
          throw this.input.error("At-rule without name", {
            offset: JI[2]
          }, {
            offset: JI[2] + JI[1].length
          })
        }
      }
    }

    function Ri() {
      if (ki) return xi;
      ki = 1;
      let II = oi(),
        JI = Yi(),
        iI = Wi();

      function pI(II, pI) {
        let rI = new iI(II, pI),
          mI = new JI(rI);
        try {
          mI.parse()
        } catch (EI) {
          throw EI
        }
        return mI.root
      }
      return xi = pI, pI.default = pI, II.registerParse(pI), xi
    }

    function Qi() {
      if (Pi) return ei;
      Pi = 1;
      let {
        isClean: II,
        my: JI
      } = ni(), iI = Gi(), pI = Fi(), rI = oi(), mI = fi(), EI = (si(), Si()), gI = Ri(), wI = di();
      const MI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        uI = {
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
        xI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function kI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function eI(II) {
        let JI = !1,
          iI = MI[II.type];
        return "decl" === II.type ? JI = II.prop.toLowerCase() : "atrule" === II.type && (JI = II.name.toLowerCase()), JI && II.append ? [iI, iI + "-" + JI, 0, iI + "Exit", iI + "Exit-" + JI] : JI ? [iI, iI + "-" + JI, iI + "Exit", iI + "Exit-" + JI] : II.append ? [iI, 0, iI + "Exit"] : [iI, iI + "Exit"]
      }

      function PI(II) {
        let JI;
        return JI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : eI(II), {
          eventIndex: 0,
          events: JI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function DI(JI) {
        return JI[II] = !1, JI.nodes && JI.nodes.forEach((II => DI(II))), JI
      }
      let LI = {};
      class XI {
        constructor(II, iI, pI) {
          let mI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof iI || null === iI || "root" !== iI.type && "document" !== iI.type)
            if (iI instanceof XI || iI instanceof EI) mI = DI(iI.root), iI.map && ("undefined" === typeof pI.map && (pI.map = {}), pI.map.inline || (pI.map.inline = !1), pI.map.prev = iI.map);
            else {
              let II = gI;
              pI.syntax && (II = pI.syntax.parse), pI.parser && (II = pI.parser), II.parse && (II = II.parse);
              try {
                mI = II(iI, pI)
              } catch (wI) {
                this.processed = !0, this.error = wI
              }
              mI && !mI[JI] && rI.rebuild(mI)
            }
          else mI = DI(iI);
          this.result = new EI(II, mI, pI), this.helpers = {
            ...LI,
            postcss: LI,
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
        handleError(II, JI) {
          let iI = this.result.lastPlugin;
          try {
            JI && JI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? iI.postcssVersion : (II.plugin = iI.postcssPlugin, II.setMessage())
          } catch (pI) {
            console && console.error && console.error(pI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, JI, iI) => {
            this.listeners[JI] || (this.listeners[JI] = []), this.listeners[JI].push([II, iI])
          };
          for (let JI of this.plugins)
            if ("object" === typeof JI)
              for (let iI in JI) {
                if (!uI[iI] && /^[A-Z]/.test(iI)) throw new Error(`Unknown event ${iI} in ${JI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xI[iI])
                  if ("object" === typeof JI[iI])
                    for (let pI in JI[iI]) II(JI, "*" === pI ? iI : iI + "-" + pI.toLowerCase(), JI[iI][pI]);
                  else "function" === typeof JI[iI] && II(JI, iI, JI[iI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let iI = this.plugins[II],
              pI = this.runOnRoot(iI);
            if (kI(pI)) try {
              await pI
            } catch (JI) {
              throw this.handleError(JI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JI = this.result.root;
            for (; !JI[II];) {
              JI[II] = !0;
              let pI = [PI(JI)];
              for (; pI.length > 0;) {
                let II = this.visitTick(pI);
                if (kI(II)) try {
                  await II
                } catch (iI) {
                  let II = pI[pI.length - 1].node;
                  throw this.handleError(iI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, pI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === JI.type) {
                    let II = JI.nodes.map((II => pI(II, this.helpers)));
                    await Promise.all(II)
                  } else await pI(JI, this.helpers)
                } catch (iI) {
                  throw this.handleError(iI)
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
                let JI = this.result.root.nodes.map((JI => II.Once(JI, this.helpers)));
                return kI(JI[0]) ? Promise.all(JI) : JI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (JI) {
            throw this.handleError(JI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            JI = pI;
          II.syntax && (JI = II.syntax.stringify), II.stringifier && (JI = II.stringifier), JI.stringify && (JI = JI.stringify);
          let rI = new iI(JI, this.result.root, this.result.opts).generate();
          return this.result.css = rI[0], this.result.map = rI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (kI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JI = this.result.root;
            for (; !JI[II];) JI[II] = !0, this.walkSync(JI);
            if (this.listeners.OnceExit)
              if ("document" === JI.type)
                for (let II of JI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, JI)
          }
          return this.result
        }
        then(II, JI) {
          return this.async().then(II, JI)
        }
        toString() {
          return this.css
        }
        visitSync(II, JI) {
          for (let [pI, rI] of II) {
            let II;
            this.result.lastPlugin = pI;
            try {
              II = rI(JI, this.helpers)
            } catch (iI) {
              throw this.handleError(iI, JI.proxyOf)
            }
            if ("root" !== JI.type && "document" !== JI.type && !JI.parent) return !0;
            if (kI(II)) throw this.getAsyncError()
          }
        }
        visitTick(JI) {
          let iI = JI[JI.length - 1],
            {
              node: pI,
              visitors: rI
            } = iI;
          if ("root" !== pI.type && "document" !== pI.type && !pI.parent) return void JI.pop();
          if (rI.length > 0 && iI.visitorIndex < rI.length) {
            let [II, JI] = rI[iI.visitorIndex];
            iI.visitorIndex += 1, iI.visitorIndex === rI.length && (iI.visitors = [], iI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return JI(pI.toProxy(), this.helpers)
            } catch (EI) {
              throw this.handleError(EI, pI)
            }
          }
          if (0 !== iI.iterator) {
            let rI, mI = iI.iterator;
            for (; rI = pI.nodes[pI.indexes[mI]];)
              if (pI.indexes[mI] += 1, !rI[II]) return rI[II] = !0, void JI.push(PI(rI));
            iI.iterator = 0, delete pI.indexes[mI]
          }
          let mI = iI.events;
          for (; iI.eventIndex < mI.length;) {
            let JI = mI[iI.eventIndex];
            if (iI.eventIndex += 1, 0 === JI) return void(pI.nodes && pI.nodes.length && (pI[II] = !0, iI.iterator = pI.getIterator()));
            if (this.listeners[JI]) return void(iI.visitors = this.listeners[JI])
          }
          JI.pop()
        }
        walkSync(JI) {
          JI[II] = !0;
          let iI = eI(JI);
          for (let pI of iI)
            if (0 === pI) JI.nodes && JI.each((JI => {
              JI[II] || this.walkSync(JI)
            }));
            else {
              let II = this.listeners[pI];
              if (II && this.visitSync(II, JI.toProxy())) return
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
      return XI.registerPostcss = II => {
        LI = II
      }, ei = XI, XI.default = XI, wI.registerLazyResult(XI), mI.registerLazyResult(XI), ei
    }

    function Ui() {
      if (Hi) return Xi;
      Hi = 1;
      let II = function() {
          if (Li) return Di;
          Li = 1;
          let II = Gi(),
            JI = Fi(),
            iI = (si(), Ri());
          const pI = Si();
          class rI {
            constructor(iI, rI, mI) {
              let EI;
              rI = rI.toString(), this.stringified = !1, this._processor = iI, this._css = rI, this._opts = mI, this._map = void 0;
              let gI = JI;
              this.result = new pI(this._processor, EI, this._opts), this.result.css = rI;
              let wI = this;
              Object.defineProperty(this.result, "root", {
                get: () => wI.root
              });
              let MI = new II(gI, EI, this._opts, rI);
              if (MI.isMap()) {
                let [II, JI] = MI.generate();
                II && (this.result.css = II), JI && (this.result.map = JI)
              } else MI.clearAnnotation(), this.result.css = MI.css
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
            then(II, JI) {
              return this.async().then(II, JI)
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
              let II, JI = iI;
              try {
                II = JI(this._css, this._opts)
              } catch (pI) {
                this.error = pI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Di = rI, rI.default = rI, Di
        }(),
        JI = Qi(),
        iI = fi(),
        pI = di();
      class rI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let JI = [];
          for (let iI of II)
            if (!0 === iI.postcss ? iI = iI() : iI.postcss && (iI = iI.postcss), "object" === typeof iI && Array.isArray(iI.plugins)) JI = JI.concat(iI.plugins);
            else if ("object" === typeof iI && iI.postcssPlugin) JI.push(iI);
          else if ("function" === typeof iI) JI.push(iI);
          else {
            if ("object" !== typeof iI || !iI.parse && !iI.stringify) throw new Error(iI + " is not a PostCSS plugin")
          }
          return JI
        }
        process(iI) {
          let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pI.parser || pI.stringifier || pI.syntax ? new JI(this, iI, pI) : new II(this, iI, pI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return Xi = rI, rI.default = rI, pI.registerProcessor(rI), iI.registerProcessor(rI), Xi
    }
    const li = kJ(function() {
      if (yi) return Ki;
      yi = 1;
      let II = hJ(),
        JI = Ai(),
        iI = Qi(),
        pI = oi(),
        rI = Ui(),
        mI = Fi(),
        EI = function() {
          if (Zi) return qi;
          Zi = 1;
          let II = Ai(),
            JI = bi(),
            iI = ji(),
            pI = Ti(),
            rI = Wi(),
            mI = di(),
            EI = Oi();

          function gI(wI, MI) {
            if (Array.isArray(wI)) return wI.map((II => gI(II)));
            let {
              inputs: uI,
              ...xI
            } = wI;
            if (uI) {
              MI = [];
              for (let II of uI) {
                let iI = {
                  ...II,
                  __proto__: rI.prototype
                };
                iI.map && (iI.map = {
                  ...iI.map,
                  __proto__: JI.prototype
                }), MI.push(iI)
              }
            }
            if (xI.nodes && (xI.nodes = wI.nodes.map((II => gI(II, MI)))), xI.source) {
              let {
                inputId: II,
                ...JI
              } = xI.source;
              xI.source = JI, null != II && (xI.source.input = MI[II])
            }
            if ("root" === xI.type) return new mI(xI);
            if ("decl" === xI.type) return new II(xI);
            if ("rule" === xI.type) return new EI(xI);
            if ("comment" === xI.type) return new iI(xI);
            if ("atrule" === xI.type) return new pI(xI);
            throw new Error("Unknown node type: " + wI.type)
          }
          return qi = gI, gI.default = gI, qi
        }(),
        gI = fi(),
        wI = ti(),
        MI = ji(),
        uI = Ti(),
        xI = Si(),
        kI = Wi(),
        eI = Ri(),
        PI = ai(),
        DI = Oi(),
        LI = di(),
        XI = Ni();

      function HI() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return 1 === JI.length && Array.isArray(JI[0]) && (JI = JI[0]), new rI(JI)
      }
      return HI.plugin = function(II, JI) {
        let iI, pI = !1;

        function mI() {
          console && console.warn && !pI && (pI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let iI = JI(...arguments);
          return iI.postcssPlugin = II, iI.postcssVersion = (new rI).version, iI
        }
        return Object.defineProperty(mI, "postcss", {
          get: () => (iI || (iI = mI()), iI)
        }), mI.process = function(II, JI, iI) {
          return HI([mI(iI)]).process(II, JI)
        }, mI
      }, HI.stringify = mI, HI.parse = eI, HI.fromJSON = EI, HI.list = PI, HI.comment = II => new MI(II), HI.atRule = II => new uI(II), HI.decl = II => new JI(II), HI.rule = II => new DI(II), HI.root = II => new LI(II), HI.document = II => new gI(II), HI.CssSyntaxError = II, HI.Declaration = JI, HI.UpI = pI, HI.Processor = rI, HI.Document = gI, HI.Comment = MI, HI.Warning = wI, HI.AtRule = uI, HI.Result = xI, HI.Input = kI, HI.Rule = DI, HI.Root = LI, HI.Node = XI, iI.registerPostcss(HI), Ki = HI, HI.default = HI, Ki
    }());
    li.stringify, li.fromJSON, li.plugin, li.parse, li.list, li.document, li.comment, li.atRule, li.rule, li.decl, li.root, li.CssSyntaxError, li.Declaration, li.UpI, li.Processor, li.Document, li.Comment, li.Warning, li.AtRule, li.Result, li.Input, li.Rule, li.Root, li.Node;
    const vi = {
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

    function zi(II, JI) {
      const iI = null == JI ? void 0 : JI.stylesWithHoverClass.get(II);
      if (iI) return iI;
      let pI = II;
      try {
        pI = li([uJ, xJ]).process(II).css
      } catch (rI) {
        console.warn("Failed to adapt css for replay", rI)
      }
      return null == JI || JI.stylesWithHoverClass.set(II, pI), pI
    }

    function Bi() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Ip = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Jp = new WeakSet;

    function ip(II) {
      if (II.UNSAFE_allowUnprotectedRebuild) return;
      const JI = II.doc.defaultView;
      if (JI && (!Jp.has(II.doc) || ! function(II) {
          if (!II || "IFRAME" !== II.tagName) return !1;
          if (!("sandbox" in II)) return !1;
          const JI = Array.from(II.sandbox);
          return 1 === JI.length && "allow-same-origin" === JI[0]
        }(JI.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function pp(II, JI, iI, pI) {
      const {
        doc: rI,
        hackCss: mI,
        cache: EI
      } = pI;
      II.childNodes.length ? function(II, JI, iI, pI) {
        const rI = [];
        for (const uI of II.childNodes) uI.type === wI.Text && rI.push(uI);
        const mI = JI.split("/* rr_split */");
        for (; mI.length > 1 && mI.length > rI.length;) mI.splice(-2, 2, mI.slice(-2).join(""));
        let EI = "";
        iI && (EI = zi(mI.join(""), pI));
        let gI = 0,
          MI = -1;
        for (let wI = 0; wI < rI.length && wI !== mI.length; wI++) {
          const II = rI[wI];
          let JI = mI[wI];
          const pI = wI < mI.length - 1 ? mI[wI + 1] : null;
          if (iI && pI) {
            let II = gI,
              iI = pI.length;
            iI = Math.min(iI, 30);
            let rI = !1;
            for (; iI > 2; iI--) {
              const JI = pI.substring(0, iI),
                mI = EI.substring(gI).indexOf(JI);
              if (rI = -1 !== mI, rI) {
                II += mI;
                break
              }
            }
            rI || (II += JI.length), JI = EI.substring(gI, II), gI = II
          } else iI && (JI = EI.substring(gI)); - 1 !== MI && (JI = JI.substring(MI)), pI && (-1 !== MI || JI.endsWith("0p") && pI.startsWith("x")) && (MI = pI.indexOf("}"), -1 !== MI && (MI += 1, JI += pI.substring(0, MI))), II.textContent = JI
        }
      }(II, iI, mI, EI) : (mI && (iI = zi(iI, EI)), JI.appendChild(rI.createTextNode(iI)))
    }

    function rp(II, JI) {
      var iI;
      const {
        doc: pI,
        hackCss: rI,
        cache: mI
      } = JI;
      switch (II.type) {
        case wI.Document:
          return pI.implementation.createDocument(null, "", null);
        case wI.DocumentType:
          return pI.implementation.createDocumentType(II.name || "html", II.publicId, II.systemId);
        case wI.Element: {
          const rI = function(II) {
            let JI = vi[II.tagName] ? vi[II.tagName] : II.tagName;
            return "link" === JI && II.attributes._cssText && (JI = "style"), JI
          }(II);
          let mI;
          II.isSVG ? mI = pI.createElementNS("http://www.w3.org/2000/svg", rI) : (II.isCustom && (null == (iI = pI.defaultView) ? void 0 : iI.customElements) && !pI.defaultView.customElements.get(II.tagName) && pI.defaultView.customElements.define(II.tagName, class extends pI.defaultView.HTMLElement {}), mI = pI.createElement(rI));
          const gI = {};
          for (const iI in II.attributes) {
            if (!Object.prototype.hasOwnProperty.call(II.attributes, iI)) continue;
            let wI = II.attributes[iI];
            if (("option" !== rI || "selected" !== iI || !1 !== wI) && null !== wI)
              if (!0 === wI && (wI = ""), iI.startsWith("rr_")) gI[iI] = wI;
              else {
                if ("string" !== typeof wI);
                else {
                  if ("style" === rI && "_cssText" === iI) {
                    pp(II, mI, wI, JI);
                    continue
                  }
                  if ("textarea" === rI && "value" === iI) {
                    mI.appendChild(pI.createTextNode(wI)), II.childNodes = [];
                    continue
                  }
                }
                try {
                  if (II.isSVG && "xlink:href" === iI) mI.setAttributeNS("http://www.w3.org/1999/xlink", iI, wI.toString());
                  else if ("onload" === iI || "onclick" === iI || "onmouse" === iI.substring(0, 7)) mI.setAttribute("_" + iI, wI.toString());
                  else {
                    if ("meta" === rI && "Content-Security-Policy" === II.attributes["http-equiv"] && "content" === iI) {
                      mI.setAttribute("csp-content", wI.toString());
                      continue
                    }
                    "link" === rI && ("preload" === II.attributes.rel && "script" === II.attributes.as || "modulepreload" === II.attributes.rel) || "link" === rI && "prefetch" === II.attributes.rel && "string" === typeof II.attributes.href && "js" === bI(II.attributes.href) || ("img" === rI && II.attributes.srcset && II.attributes.rr_dataURL ? mI.setAttribute("rrweb-original-srcset", II.attributes.srcset) : mI.setAttribute(iI, wI.toString()))
                  }
                } catch (EI) {}
              }
          }
          for (const JI in gI) {
            const iI = gI[JI];
            if ("canvas" === rI && "rr_dataURL" === JI) {
              const II = pI.createElement("img");
              II.onload = () => {
                const JI = mI.getContext("2d");
                JI && JI.drawImage(II, 0, 0, II.width, II.height)
              }, II.src = iI.toString(), mI.RRNodeType && (mI.rr_dataURL = iI.toString())
            } else if ("img" === rI && "rr_dataURL" === JI) {
              const JI = mI;
              JI.currentSrc.startsWith("data:") || (JI.setAttribute("rrweb-original-src", II.attributes.src), JI.src = iI.toString())
            }
            if ("rr_width" === JI) mI.style.setProperty("width", iI.toString());
            else if ("rr_height" === JI) mI.style.setProperty("height", iI.toString());
            else if ("rr_mediaCurrentTime" === JI && "number" === typeof iI) mI.currentTime = iI;
            else if ("rr_mediaState" === JI) switch (iI) {
              case "played":
                mI.play().catch((II => console.warn("media playback error", II)));
                break;
              case "paused":
                mI.pause()
            } else "rr_mediaPlaybackRate" === JI && "number" === typeof iI ? mI.playbackRate = iI : "rr_mediaMuted" === JI && "boolean" === typeof iI ? mI.muted = iI : "rr_mediaLoop" === JI && "boolean" === typeof iI ? mI.loop = iI : "rr_mediaVolume" === JI && "number" === typeof iI ? mI.volume = iI : "rr_open_mode" === JI && mI.setAttribute("rr_open_mode", iI)
          }
          if (II.isShadowHost)
            if (mI.shadowRoot)
              for (; mI.shadowRoot.firstChild;) mI.shadowRoot.removeChild(mI.shadowRoot.firstChild);
            else mI.attachShadow({
              mode: "open"
            });
          return "input" !== rI && "textarea" !== rI || mI.setAttribute("autocomplete", "off"), mI
        }
        case wI.Text:
          return II.isStyle && rI ? pI.createTextNode(zi(II.textContent, mI)) : pI.createTextNode(II.textContent);
        case wI.CDATA:
          return pI.createCDATASection(II.textContent);
        case wI.Comment:
          return pI.createComment(II.textContent);
        default:
          return null
      }
    }

    function mp(II, JI) {
      const {
        doc: iI,
        mirror: pI,
        skipChild: rI = !1,
        hackCss: mI = !0,
        afterAppend: EI,
        cache: gI
      } = JI;
      if (pI.has(II.id)) {
        const JI = pI.YG(II.id),
          iI = pI.getMeta(JI);
        if (uI = II, (MI = iI) && uI && MI.type === uI.type && (MI.type === wI.Document ? MI.compatMode === uI.compatMode : MI.type === wI.DocumentType ? MI.name === uI.name && MI.publicId === uI.publicId && MI.systemId === uI.systemId : MI.type === wI.Comment || MI.type === wI.Text || MI.type === wI.CDATA ? MI.textContent === uI.textContent : MI.type === wI.Element && MI.tagName === uI.tagName && JSON.stringify(MI.attributes) === JSON.stringify(uI.attributes) && MI.isSVG === uI.isSVG && MI.needBlock === uI.needBlock)) return pI.YG(II.id)
      }
      var MI, uI;
      let xI = rp(II, {
        doc: iI,
        hackCss: mI,
        cache: gI
      });
      if (!xI) return null;
      if (II.rootId && pI.YG(II.rootId) !== iI && pI.replace(II.rootId, iI), II.type === wI.Document && (iI.close(), iI.open(), "BackCompat" === II.compatMode && II.childNodes && II.childNodes[0].type !== wI.DocumentType && (II.childNodes[0].type === wI.Element && "xmlns" in II.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === II.childNodes[0].attributes.xmlns ? iI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : iI.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), xI = iI), pI.add(xI, II), (II.type === wI.Document || II.type === wI.Element) && !rI)
        for (const kI of II.childNodes) {
          const JI = mp(kI, {
            doc: iI,
            mirror: pI,
            skipChild: !1,
            hackCss: mI,
            afterAppend: EI,
            cache: gI
          });
          if (JI) {
            if (kI.isShadow && hI(xI) && xI.shadowRoot) xI.shadowRoot.appendChild(JI);
            else if (II.type === wI.Document && kI.type == wI.Element) {
              const II = JI;
              let iI = null;
              II.childNodes.forEach((II => {
                "BODY" === II.nodeName && (iI = II)
              })), iI ? (II.removeChild(iI), xI.appendChild(JI), II.appendChild(iI)) : xI.appendChild(JI)
            } else xI.appendChild(JI);
            EI && EI(JI, kI.id)
          } else console.warn("Failed to rebuild", kI)
        }
      return xI
    }

    function Ep(II, JI) {
      ip(JI);
      const {
        doc: iI,
        onVisit: pI,
        hackCss: rI = !0,
        afterAppend: mI,
        cache: EI,
        mirror: gI = new nI
      } = JI, MI = mp(II, {
        doc: iI,
        mirror: gI,
        skipChild: !1,
        hackCss: rI,
        afterAppend: mI,
        cache: EI
      });
      return function(II, JI) {
        for (const pI of II.getIds()) II.has(pI) && (iI = II.YG(pI), JI(iI));
        var iI
      }(gI, (II => {
        pI && pI(II),
          function(II, JI) {
            const iI = JI.getMeta(II);
            if ((null == iI ? void 0 : iI.type) !== wI.Element) return;
            const pI = II;
            for (const rI in iI.attributes) {
              if (!Object.prototype.hasOwnProperty.call(iI.attributes, rI) || !rI.startsWith("rr_")) continue;
              const II = iI.attributes[rI];
              "rr_scrollLeft" === rI && (pI.scrollLeft = II), "rr_scrollTop" === rI && (pI.scrollTop = II)
            }
          }(II, gI)
      })), MI
    }
    var gp = Object.defineProperty,
      wp = (II, JI, iI) => ((II, JI, iI) => JI in II ? gp(II, JI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iI
      }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI),
      Mp = Object.defineProperty,
      xp = (II, JI, iI) => ((II, JI, iI) => JI in II ? Mp(II, JI, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: iI
      }) : II[JI] = iI)(II, "symbol" !== typeof JI ? JI + "" : JI, iI);
    Date.now().toString();
    let kp = class {
      constructor() {
        xp(this, "idNodeMap", new Map), xp(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var JI;
        if (!II) return -1;
        return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
      }
      YG(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const JI = this.getId(II);
        this.idNodeMap.delete(JI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, JI) {
        const iI = JI.id;
        this.idNodeMap.set(iI, II), this.nodeMetaMap.set(II, JI)
      }
      replace(II, JI) {
        const iI = this.YG(II);
        if (iI) {
          const II = this.nodeMetaMap.get(iI);
          II && this.nodeMetaMap.set(JI, II)
        }
        this.idNodeMap.set(II, JI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function ep(II) {
      return II && II.__esModule && Object.prototype.hasOwnProperty.call(II, "default") ? II.default : II
    }

    function Pp(II) {
      if (II.__esModule) return II;
      var JI = II.default;
      if ("function" == typeof JI) {
        var iI = function II() {
          return this instanceof II ? Reflect.construct(JI, arguments, this.constructor) : JI.apply(this, arguments)
        };
        iI.prototype = JI.prototype
      } else iI = {};
      return Object.defineProperty(iI, "__esModule", {
        value: !0
      }), Object.keys(II).forEach((function(JI) {
        var pI = Object.getOwnPropertyDescriptor(II, JI);
        Object.defineProperty(iI, JI, pI.get ? pI : {
          enumerable: !0,
          get: function() {
            return II[JI]
          }
        })
      })), iI
    }
    var Dp, Lp = {
      exports: {}
    };

    function Xp() {
      if (Dp) return Lp.exports;
      Dp = 1;
      var II = String,
        JI = function() {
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
      return Lp.exports = JI(), Lp.exports.createColors = JI, Lp.exports
    }
    const Hp = Pp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var qp, hp;

    function Zp() {
      if (hp) return qp;
      hp = 1;
      let II = Xp(),
        JI = Hp;
      class iI extends Error {
        constructor(II, JI, pI, rI, mI, EI) {
          super(II), this.name = "CssSyntaxError", this.reason = II, mI && (this.file = mI), rI && (this.source = rI), EI && (this.plugin = EI), "undefined" !== typeof JI && "undefined" !== typeof pI && ("number" === typeof JI ? (this.line = JI, this.column = pI) : (this.line = JI.line, this.column = JI.column, this.endLine = pI.line, this.endColumn = pI.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, iI)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(iI) {
          if (!this.source) return "";
          let pI = this.source;
          null == iI && (iI = II.isColorSupported), JI && iI && (pI = JI(pI));
          let rI, mI, EI = pI.split(/\r?\n/),
            gI = Math.max(this.line - 3, 0),
            wI = Math.min(this.line + 2, EI.length),
            MI = String(wI).length;
          if (iI) {
            let {
              bold: JI,
              gray: iI,
              red: pI
            } = II.createColors(!0);
            rI = II => JI(pI(II)), mI = II => iI(II)
          } else rI = mI = II => II;
          return EI.slice(gI, wI).map(((II, JI) => {
            let iI = gI + 1 + JI,
              pI = " " + (" " + iI).slice(-MI) + " | ";
            if (iI === this.line) {
              let JI = mI(pI.replace(/\d/g, " ")) + II.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return rI(">") + mI(pI) + II + "\n " + JI + rI("^")
            }
            return " " + mI(pI) + II
          })).join("\n")
        }
        toString() {
          let II = this.showSourceCode();
          return II && (II = "\n\n" + II + "\n"), this.name + ": " + this.message + II
        }
      }
      return qp = iI, iI.default = iI, qp
    }
    var Kp, yp, cp, np, Cp, Fp, Np, Ap, Vp, bp, Wp, Gp, jp, op, fp, sp, tp, Sp, Tp, dp, ap, Op, Yp, Rp, Qp, Up, lp, vp, zp, Bp, Ir, Jr, ir, pr, rr, mr, Er, gr, wr, Mr, ur, xr, kr, er, Pr, Dr, Lr, Xr, Hr, qr, hr, Zr, Kr, yr = {};

    function cr() {
      return Kp || (Kp = 1, yr.isClean = Symbol("isClean"), yr.my = Symbol("my")), yr
    }

    function nr() {
      if (cp) return yp;
      cp = 1;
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
      class JI {
        constructor(II) {
          this.builder = II
        }
        atrule(II, JI) {
          let iI = "@" + II.name,
            pI = II.params ? this.rawValue(II, "params") : "";
          if ("undefined" !== typeof II.raws.afterName ? iI += II.raws.afterName : pI && (iI += " "), II.nodes) this.block(II, iI + pI);
          else {
            let rI = (II.raws.between || "") + (JI ? ";" : "");
            this.builder(iI + pI + rI, II)
          }
        }
        beforeAfter(II, JI) {
          let iI;
          iI = "decl" === II.type ? this.raw(II, null, "beforeDecl") : "comment" === II.type ? this.raw(II, null, "beforeComment") : "before" === JI ? this.raw(II, null, "beforeRule") : this.raw(II, null, "beforeClose");
          let pI = II.parent,
            rI = 0;
          for (; pI && "root" !== pI.type;) rI += 1, pI = pI.parent;
          if (iI.includes("\n")) {
            let JI = this.raw(II, null, "indent");
            if (JI.length)
              for (let II = 0; II < rI; II++) iI += JI
          }
          return iI
        }
        block(II, JI) {
          let iI, pI = this.raw(II, "between", "beforeOpen");
          this.builder(JI + pI + "{", II, "start"), II.nodes && II.nodes.length ? (this.body(II), iI = this.raw(II, "after")) : iI = this.raw(II, "after", "emptyBody"), iI && this.builder(iI), this.builder("}", II, "end")
        }
        body(II) {
          let JI = II.nodes.length - 1;
          for (; JI > 0 && "comment" === II.nodes[JI].type;) JI -= 1;
          let iI = this.raw(II, "semicolon");
          for (let pI = 0; pI < II.nodes.length; pI++) {
            let rI = II.nodes[pI],
              mI = this.raw(rI, "before");
            mI && this.builder(mI), this.stringify(rI, JI !== pI || iI)
          }
        }
        comment(II) {
          let JI = this.raw(II, "left", "commentLeft"),
            iI = this.raw(II, "right", "commentRight");
          this.builder("/*" + JI + II.text + iI + "*/", II)
        }
        decl(II, JI) {
          let iI = this.raw(II, "between", "colon"),
            pI = II.prop + iI + this.rawValue(II, "value");
          II.important && (pI += II.raws.important || " !important"), JI && (pI += ";"), this.builder(pI, II)
        }
        document(II) {
          this.body(II)
        }
        raw(JI, iI, pI) {
          let rI;
          if (pI || (pI = iI), iI && (rI = JI.raws[iI], "undefined" !== typeof rI)) return rI;
          let mI = JI.parent;
          if ("before" === pI) {
            if (!mI || "root" === mI.type && mI.first === JI) return "";
            if (mI && "document" === mI.type) return ""
          }
          if (!mI) return II[pI];
          let EI = JI.root();
          if (EI.rawCache || (EI.rawCache = {}), "undefined" !== typeof EI.rawCache[pI]) return EI.rawCache[pI];
          if ("before" === pI || "after" === pI) return this.beforeAfter(JI, pI);
          {
            let II = "raw" + ((gI = pI)[0].toUpperCase() + gI.slice(1));
            this[II] ? rI = this[II](EI, JI) : EI.walk((II => {
              if (rI = II.raws[iI], "undefined" !== typeof rI) return !1
            }))
          }
          var gI;
          return "undefined" === typeof rI && (rI = II[pI]), EI.rawCache[pI] = rI, rI
        }
        rawBeforeClose(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length > 0 && "undefined" !== typeof II.raws.after) return JI = II.raws.after, JI.includes("\n") && (JI = JI.replace(/[^\n]+$/, "")), !1
          })), JI && (JI = JI.replace(/\S/g, "")), JI
        }
        rawBeforeComment(II, JI) {
          let iI;
          return II.walkComments((II => {
            if ("undefined" !== typeof II.raws.before) return iI = II.raws.before, iI.includes("\n") && (iI = iI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iI ? iI = this.raw(JI, null, "beforeDecl") : iI && (iI = iI.replace(/\S/g, "")), iI
        }
        rawBeforeDecl(II, JI) {
          let iI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.before) return iI = II.raws.before, iI.includes("\n") && (iI = iI.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof iI ? iI = this.raw(JI, null, "beforeRule") : iI && (iI = iI.replace(/\S/g, "")), iI
        }
        rawBeforeOpen(II) {
          let JI;
          return II.walk((II => {
            if ("decl" !== II.type && (JI = II.raws.between, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawBeforeRule(II) {
          let JI;
          return II.walk((iI => {
            if (iI.nodes && (iI.parent !== II || II.first !== iI) && "undefined" !== typeof iI.raws.before) return JI = iI.raws.before, JI.includes("\n") && (JI = JI.replace(/[^\n]+$/, "")), !1
          })), JI && (JI = JI.replace(/\S/g, "")), JI
        }
        rawColon(II) {
          let JI;
          return II.walkDecls((II => {
            if ("undefined" !== typeof II.raws.between) return JI = II.raws.between.replace(/[^\s:]/g, ""), !1
          })), JI
        }
        rawEmptyBody(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && 0 === II.nodes.length && (JI = II.raws.after, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawIndent(II) {
          if (II.raws.indent) return II.raws.indent;
          let JI;
          return II.walk((iI => {
            let pI = iI.parent;
            if (pI && pI !== II && pI.parent && pI.parent === II && "undefined" !== typeof iI.raws.before) {
              let II = iI.raws.before.split("\n");
              return JI = II[II.length - 1], JI = JI.replace(/\S/g, ""), !1
            }
          })), JI
        }
        rawSemicolon(II) {
          let JI;
          return II.walk((II => {
            if (II.nodes && II.nodes.length && "decl" === II.last.type && (JI = II.raws.semicolon, "undefined" !== typeof JI)) return !1
          })), JI
        }
        rawValue(II, JI) {
          let iI = II[JI],
            pI = II.raws[JI];
          return pI && pI.value === iI ? pI.raw : iI
        }
        root(II) {
          this.body(II), II.raws.after && this.builder(II.raws.after)
        }
        rule(II) {
          this.block(II, this.rawValue(II, "selector")), II.raws.ownSemicolon && this.builder(II.raws.ownSemicolon, II, "end")
        }
        stringify(II, JI) {
          if (!this[II.type]) throw new Error("Unknown AST node type " + II.type + ". Maybe you need to change PostCSS stringifier.");
          this[II.type](II, JI)
        }
      }
      return yp = JI, JI.default = JI, yp
    }

    function Cr() {
      if (Cp) return np;
      Cp = 1;
      let II = nr();

      function JI(JI, iI) {
        new II(iI).stringify(JI)
      }
      return np = JI, JI.default = JI, np
    }

    function Fr() {
      if (Np) return Fp;
      Np = 1;
      let {
        isClean: II,
        my: JI
      } = cr(), iI = Zp(), pI = nr(), rI = Cr();

      function mI(II, JI) {
        let iI = new II.constructor;
        for (let pI in II) {
          if (!Object.prototype.hasOwnProperty.call(II, pI)) continue;
          if ("proxyCache" === pI) continue;
          let rI = II[pI],
            EI = typeof rI;
          "parent" === pI && "object" === EI ? JI && (iI[pI] = JI) : "source" === pI ? iI[pI] = rI : Array.isArray(rI) ? iI[pI] = rI.map((II => mI(II, iI))) : ("object" === EI && null !== rI && (rI = mI(rI)), iI[pI] = rI)
        }
        return iI
      }
      class EI {
        constructor() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[II] = !1, this[JI] = !0;
          for (let II in iI)
            if ("nodes" === II) {
              this.nodes = [];
              for (let JI of iI[II]) "function" === typeof JI.clone ? this.append(JI.clone()) : this.append(JI)
            } else this[II] = iI[II]
        }
        addToError(II) {
          if (II.postcssNode = this, II.stack && this.source && /\n\s{4}at /.test(II.stack)) {
            let JI = this.source;
            II.stack = II.stack.replace(/\n\s{4}at /, `$&${JI.input.from}:${JI.start.line}:${JI.start.column}$&`)
          }
          return II
        }
        after(II) {
          return this.parent.insertAfter(this, II), this
        }
        assign() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JI in II) this[JI] = II[JI];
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
            JI = mI(this);
          for (let iI in II) JI[iI] = II[iI];
          return JI
        }
        cloneAfter() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JI = this.clone(II);
          return this.parent.insertAfter(this, JI), JI
        }
        cloneBefore() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JI = this.clone(II);
          return this.parent.insertBefore(this, JI), JI
        }
        error(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: iI,
              start: pI
            } = this.rangeBy(JI);
            return this.source.input.error(II, {
              column: pI.column,
              line: pI.line
            }, {
              column: iI.column,
              line: iI.line
            }, JI)
          }
          return new iI(II)
        }
        getProxyProcessor() {
          return {
            get: (II, JI) => "proxyOf" === JI ? II : "root" === JI ? () => II.root().toProxy() : II[JI],
            set: (II, JI, iI) => (II[JI] === iI || (II[JI] = iI, "prop" !== JI && "value" !== JI && "name" !== JI && "params" !== JI && "important" !== JI && "text" !== JI || II.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[II]) {
            this[II] = !1;
            let JI = this;
            for (; JI = JI.parent;) JI[II] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II + 1]
        }
        positionBy(II, JI) {
          let iI = this.source.start;
          if (II.index) iI = this.positionInside(II.index, JI);
          else if (II.word) {
            let pI = (JI = this.toString()).indexOf(II.word); - 1 !== pI && (iI = this.positionInside(pI, JI))
          }
          return iI
        }
        positionInside(II, JI) {
          let iI = JI || this.toString(),
            pI = this.source.start.column,
            rI = this.source.start.line;
          for (let mI = 0; mI < II; mI++) "\n" === iI[mI] ? (pI = 1, rI += 1) : pI += 1;
          return {
            column: pI,
            line: rI
          }
        }
        prev() {
          if (!this.parent) return;
          let II = this.parent.index(this);
          return this.parent.nodes[II - 1]
        }
        rangeBy(II) {
          let JI = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            iI = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JI.column + 1,
              line: JI.line
            };
          if (II.word) {
            let pI = this.toString(),
              rI = pI.indexOf(II.word); - 1 !== rI && (JI = this.positionInside(rI, pI), iI = this.positionInside(rI + II.word.length, pI))
          } else II.start ? JI = {
            column: II.start.column,
            line: II.start.line
          } : II.index && (JI = this.positionInside(II.index)), II.end ? iI = {
            column: II.end.column,
            line: II.end.line
          } : "number" === typeof II.endIndex ? iI = this.positionInside(II.endIndex) : II.index && (iI = this.positionInside(II.index + 1));
          return (iI.line < JI.line || iI.line === JI.line && iI.column <= JI.column) && (iI = {
            column: JI.column + 1,
            line: JI.line
          }), {
            end: iI,
            start: JI
          }
        }
        raw(II, JI) {
          return (new pI).raw(this, II, JI)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let pI = this,
              rI = !1;
            for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
            for (let II of JI) II === this ? rI = !0 : rI ? (this.parent.insertAfter(pI, II), pI = II) : this.parent.insertBefore(pI, II);
            rI || this.remove()
          }
          return this
        }
        root() {
          let II = this;
          for (; II.parent && "document" !== II.parent.type;) II = II.parent;
          return II
        }
        toJSON(II, JI) {
          let iI = {},
            pI = null == JI;
          JI = JI || new Map;
          let rI = 0;
          for (let mI in this) {
            if (!Object.prototype.hasOwnProperty.call(this, mI)) continue;
            if ("parent" === mI || "proxyCache" === mI) continue;
            let II = this[mI];
            if (Array.isArray(II)) iI[mI] = II.map((II => "object" === typeof II && II.toJSON ? II.toJSON(null, JI) : II));
            else if ("object" === typeof II && II.toJSON) iI[mI] = II.toJSON(null, JI);
            else if ("source" === mI) {
              let pI = JI.get(II.input);
              null == pI && (pI = rI, JI.set(II.input, rI), rI++), iI[mI] = {
                end: II.end,
                inputId: pI,
                start: II.start
              }
            } else iI[mI] = II
          }
          return pI && (iI.inputs = [...JI.keys()].map((II => II.toJSON()))), iI
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
          II.stringify && (II = II.stringify);
          let JI = "";
          return II(this, (II => {
            JI += II
          })), JI
        }
        warn(II, JI, iI) {
          let pI = {
            node: this
          };
          for (let rI in iI) pI[rI] = iI[rI];
          return II.warn(JI, pI)
        }
        get proxyOf() {
          return this
        }
      }
      return Fp = EI, EI.default = EI, Fp
    }

    function Nr() {
      if (Vp) return Ap;
      Vp = 1;
      let II = Fr();
      class JI extends II {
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
      return Ap = JI, JI.default = JI, Ap
    }

    function Ar() {
      if (Wp) return bp;
      Wp = 1;
      return bp = {
        nanoid: function() {
          let II = "",
            JI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JI--;) II += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return II
        },
        customAlphabet: function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let iI = "",
              pI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JI;
            for (; pI--;) iI += II[Math.random() * II.length | 0];
            return iI
          }
        }
      }, bp
    }

    function Vr() {
      if (jp) return Gp;
      jp = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = Hp, {
        existsSync: iI,
        readFileSync: pI
      } = Hp, {
        dirname: rI,
        join: mI
      } = Hp;
      class EI {
        constructor(II, JI) {
          if (!1 === JI.map) return;
          this.loadAnnotation(II), this.inline = this.startWith(this.annotation, "data:");
          let iI = JI.map ? JI.map.prev : void 0,
            pI = this.loadMap(JI.from, iI);
          !this.mapFile && JI.from && (this.mapFile = JI.from), this.mapFile && (this.root = rI(this.mapFile)), pI && (this.text = pI)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new II(this.text)), this.consumerCache
        }
        decodeInline(II) {
          if (/^data:application\/json;charset=utf-?8,/.test(II) || /^data:application\/json,/.test(II)) return decodeURIComponent(II.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(II) || /^data:application\/json;base64,/.test(II)) return JI = II.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JI, "base64").toString() : window.atob(JI);
          var JI;
          let iI = II.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + iI)
        }
        getAnnotationURL(II) {
          return II.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(II) {
          return "object" === typeof II && ("string" === typeof II.mappings || "string" === typeof II._mappings || Array.isArray(II.sections))
        }
        loadAnnotation(II) {
          let JI = II.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JI) return;
          let iI = II.lastIndexOf(JI.pop()),
            pI = II.indexOf("*/", iI);
          iI > -1 && pI > -1 && (this.annotation = this.getAnnotationURL(II.substring(iI, pI)))
        }
        loadFile(II) {
          if (this.root = rI(II), iI(II)) return this.mapFile = II, pI(II, "utf-8").toString().trim()
        }
        loadMap(iI, pI) {
          if (!1 === pI) return !1;
          if (pI) {
            if ("string" === typeof pI) return pI;
            if ("function" !== typeof pI) {
              if (pI instanceof II) return JI.fromSourceMap(pI).toString();
              if (pI instanceof JI) return pI.toString();
              if (this.isMap(pI)) return JSON.stringify(pI);
              throw new Error("Unsupported previous source map format: " + pI.toString())
            } {
              let II = pI(iI);
              if (II) {
                let JI = this.loadFile(II);
                if (!JI) throw new Error("Unable to load previous source map: " + II.toString());
                return JI
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let II = this.annotation;
              return iI && (II = mI(rI(iI), II)), this.loadFile(II)
            }
          }
        }
        startWith(II, JI) {
          return !!II && II.substr(0, JI.length) === JI
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Gp = EI, EI.default = EI, Gp
    }

    function br() {
      if (fp) return op;
      fp = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = Hp, {
        fileURLToPath: iI,
        pathToFileURL: pI
      } = Hp, {
        isAbsolute: rI,
        resolve: mI
      } = Hp, {
        nanoid: EI
      } = Ar(), gI = Hp, wI = Zp(), MI = Vr(), uI = Symbol("fromOffsetCache"), xI = Boolean(II && JI), kI = Boolean(mI && rI);
      class eI {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === II || "undefined" === typeof II || "object" === typeof II && !II.toString) throw new Error(`PostCSS received ${II} instead of CSS string`);
          if (this.css = II.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JI.from && (!kI || /^\w+:\/\//.test(JI.from) || rI(JI.from) ? this.file = JI.from : this.file = mI(JI.from)), kI && xI) {
            let II = new MI(this.css, JI);
            if (II.text) {
              this.map = II;
              let JI = II.consumer().file;
              !this.file && JI && (this.file = this.mapResolve(JI))
            }
          }
          this.file || (this.id = "<input css " + EI(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(II, JI, iI) {
          let rI, mI, EI, gI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JI && "object" === typeof JI) {
            let II = JI,
              pI = iI;
            if ("number" === typeof II.offset) {
              let pI = this.fromOffset(II.offset);
              JI = pI.line, iI = pI.col
            } else JI = II.line, iI = II.column;
            if ("number" === typeof pI.offset) {
              let II = this.fromOffset(pI.offset);
              mI = II.line, EI = II.col
            } else mI = pI.line, EI = pI.column
          } else if (!iI) {
            let II = this.fromOffset(JI);
            JI = II.line, iI = II.col
          }
          let MI = this.origin(JI, iI, mI, EI);
          return rI = MI ? new wI(II, void 0 === MI.endLine ? MI.line : {
            column: MI.column,
            line: MI.line
          }, void 0 === MI.endLine ? MI.column : {
            column: MI.endColumn,
            line: MI.endLine
          }, MI.source, MI.file, gI.plugin) : new wI(II, void 0 === mI ? JI : {
            column: iI,
            line: JI
          }, void 0 === mI ? iI : {
            column: EI,
            line: mI
          }, this.css, this.file, gI.plugin), rI.input = {
            column: iI,
            endColumn: EI,
            endLine: mI,
            line: JI,
            source: this.css
          }, this.file && (pI && (rI.input.url = pI(this.file).toString()), rI.input.file = this.file), rI
        }
        fromOffset(II) {
          let JI, iI;
          if (this[uI]) iI = this[uI];
          else {
            let II = this.css.split("\n");
            iI = new Array(II.length);
            let JI = 0;
            for (let pI = 0, rI = II.length; pI < rI; pI++) iI[pI] = JI, JI += II[pI].length + 1;
            this[uI] = iI
          }
          JI = iI[iI.length - 1];
          let pI = 0;
          if (II >= JI) pI = iI.length - 1;
          else {
            let JI, rI = iI.length - 2;
            for (; pI < rI;)
              if (JI = pI + (rI - pI >> 1), II < iI[JI]) rI = JI - 1;
              else {
                if (!(II >= iI[JI + 1])) {
                  pI = JI;
                  break
                }
                pI = JI + 1
              }
          }
          return {
            col: II - iI[pI] + 1,
            line: pI + 1
          }
        }
        mapResolve(II) {
          return /^\w+:\/\//.test(II) ? II : mI(this.map.consumer().sourceRoot || this.map.root || ".", II)
        }
        origin(II, JI, mI, EI) {
          if (!this.map) return !1;
          let gI, wI, MI = this.map.consumer(),
            uI = MI.originalPositionFor({
              column: JI,
              line: II
            });
          if (!uI.source) return !1;
          "number" === typeof mI && (gI = MI.originalPositionFor({
            column: EI,
            line: mI
          })), wI = rI(uI.source) ? pI(uI.source) : new URL(uI.source, this.map.consumer().sourceRoot || pI(this.map.mapFile));
          let xI = {
            column: uI.column,
            endColumn: gI && gI.column,
            endLine: gI && gI.line,
            line: uI.line,
            url: wI.toString()
          };
          if ("file:" === wI.protocol) {
            if (!iI) throw new Error("file: protocol is not available in this PostCSS build");
            xI.file = iI(wI)
          }
          let kI = MI.sourceContentFor(uI.source);
          return kI && (xI.source = kI), xI
        }
        toJSON() {
          let II = {};
          for (let JI of ["hasBOM", "css", "file", "id"]) null != this[JI] && (II[JI] = this[JI]);
          return this.map && (II.map = {
            ...this.map
          }, II.map.consumerCache && (II.map.consumerCache = void 0)), II
        }
        get from() {
          return this.file || this.id
        }
      }
      return op = eI, eI.default = eI, gI && gI.registerInput && gI.registerInput(eI), op
    }

    function Wr() {
      if (tp) return sp;
      tp = 1;
      let {
        SourceMapConsumer: II,
        SourceMapGenerator: JI
      } = Hp, {
        dirname: iI,
        relative: pI,
        resolve: rI,
        sep: mI
      } = Hp, {
        pathToFileURL: EI
      } = Hp, gI = br(), wI = Boolean(II && JI), MI = Boolean(iI && rI && pI && mI);
      return sp = class {
        constructor(II, JI, iI, pI) {
          this.stringify = II, this.mapOpts = iI.map || {}, this.root = JI, this.opts = iI, this.css = pI, this.originalCSS = pI, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let II;
          II = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JI = "\n";
          this.css.includes("\r\n") && (JI = "\r\n"), this.css += JI + "/*# sourceMappingURL=" + II + " */"
        }
        applyPrevMaps() {
          for (let JI of this.previous()) {
            let pI, rI = this.toUrl(this.path(JI.file)),
              mI = JI.root || iI(JI.file);
            !1 === this.mapOpts.sourcesContent ? (pI = new II(JI.text), pI.sourcesContent && (pI.sourcesContent = null)) : pI = JI.consumer(), this.map.applySourceMap(pI, rI, this.toUrl(this.path(mI)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let II;
              for (let JI = this.root.nodes.length - 1; JI >= 0; JI--) II = this.root.nodes[JI], "comment" === II.type && 0 === II.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JI)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), MI && wI && this.isMap()) return this.generateMap();
          {
            let II = "";
            return this.stringify(this.root, (JI => {
              II += JI
            })), [II]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let II = this.previous()[0].consumer();
            II.file = this.outputFile(), this.map = JI.fromSourceMap(II, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JI({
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
          this.css = "", this.map = new JI({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let II, iI, pI = 1,
            rI = 1,
            mI = "<no source>",
            EI = {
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
          this.stringify(this.root, ((JI, gI, wI) => {
            if (this.css += JI, gI && "end" !== wI && (EI.generated.line = pI, EI.generated.column = rI - 1, gI.source && gI.source.start ? (EI.source = this.sourcePath(gI), EI.original.line = gI.source.start.line, EI.original.column = gI.source.start.column - 1, this.map.addMapping(EI)) : (EI.source = mI, EI.original.line = 1, EI.original.column = 0, this.map.addMapping(EI))), II = JI.match(/\n/g), II ? (pI += II.length, iI = JI.lastIndexOf("\n"), rI = JI.length - iI) : rI += JI.length, gI && "start" !== wI) {
              let II = gI.parent || {
                raws: {}
              };
              ("decl" === gI.type || "atrule" === gI.type && !gI.nodes) && gI === II.last && !II.raws.semicolon || (gI.source && gI.source.end ? (EI.source = this.sourcePath(gI), EI.original.line = gI.source.end.line, EI.original.column = gI.source.end.column - 1, EI.generated.line = pI, EI.generated.column = rI - 2, this.map.addMapping(EI)) : (EI.source = mI, EI.original.line = 1, EI.original.column = 0, EI.generated.line = pI, EI.generated.column = rI - 1, this.map.addMapping(EI)))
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
          let JI = this.memoizedPaths.get(II);
          if (JI) return JI;
          let mI = this.opts.to ? iI(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (mI = iI(rI(mI, this.mapOpts.annotation)));
          let EI = pI(mI, II);
          return this.memoizedPaths.set(II, EI), EI
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((II => {
              if (II.source && II.source.input.map) {
                let JI = II.source.input.map;
                this.previousMaps.includes(JI) || this.previousMaps.push(JI)
              }
            }));
            else {
              let II = new gI(this.originalCSS, this.opts);
              II.map && this.previousMaps.push(II.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let II = {};
          if (this.root) this.root.walk((JI => {
            if (JI.source) {
              let iI = JI.source.input.from;
              if (iI && !II[iI]) {
                II[iI] = !0;
                let pI = this.usesFileUrls ? this.toFileUrl(iI) : this.toUrl(this.path(iI));
                this.map.setSourceContent(pI, JI.source.input.css)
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
          let JI = this.memoizedFileURLs.get(II);
          if (JI) return JI;
          if (EI) {
            let JI = EI(II).toString();
            return this.memoizedFileURLs.set(II, JI), JI
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(II) {
          let JI = this.memoizedURLs.get(II);
          if (JI) return JI;
          "\\" === mI && (II = II.replace(/\\/g, "/"));
          let iI = encodeURI(II).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(II, iI), iI
        }
      }
    }

    function Gr() {
      if (Tp) return Sp;
      Tp = 1;
      let II = Fr();
      class JI extends II {
        constructor(II) {
          super(II), this.type = "comment"
        }
      }
      return Sp = JI, JI.default = JI, Sp
    }

    function jr() {
      if (ap) return dp;
      ap = 1;
      let II, JI, iI, pI, {
          isClean: rI,
          my: mI
        } = cr(),
        EI = Nr(),
        gI = Gr(),
        wI = Fr();

      function MI(II) {
        return II.map((II => (II.nodes && (II.nodes = MI(II.nodes)), delete II.source, II)))
      }

      function uI(II) {
        if (II[rI] = !1, II.proxyOf.nodes)
          for (let JI of II.proxyOf.nodes) uI(JI)
      }
      class xI extends wI {
        append() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          for (let pI of JI) {
            let II = this.normalize(pI, this.last);
            for (let JI of II) this.proxyOf.nodes.push(JI)
          }
          return this.markDirty(), this
        }
        cleanRaws(II) {
          if (super.cleanRaws(II), this.nodes)
            for (let JI of this.nodes) JI.cleanRaws(II)
        }
        each(II) {
          if (!this.proxyOf.nodes) return;
          let JI, iI, pI = this.getIterator();
          for (; this.indexes[pI] < this.proxyOf.nodes.length && (JI = this.indexes[pI], iI = II(this.proxyOf.nodes[JI], JI), !1 !== iI);) this.indexes[pI] += 1;
          return delete this.indexes[pI], iI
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
            get: (II, JI) => "proxyOf" === JI ? II : II[JI] ? "each" === JI || "string" === typeof JI && JI.startsWith("walk") ? function() {
              for (var iI = arguments.length, pI = new Array(iI), rI = 0; rI < iI; rI++) pI[rI] = arguments[rI];
              return II[JI](...pI.map((II => "function" === typeof II ? (JI, iI) => II(JI.toProxy(), iI) : II)))
            } : "every" === JI || "some" === JI ? iI => II[JI]((function(II) {
              for (var JI = arguments.length, pI = new Array(JI > 1 ? JI - 1 : 0), rI = 1; rI < JI; rI++) pI[rI - 1] = arguments[rI];
              return iI(II.toProxy(), ...pI)
            })) : "root" === JI ? () => II.root().toProxy() : "nodes" === JI ? II.nodes.map((II => II.toProxy())) : "first" === JI || "last" === JI ? II[JI].toProxy() : II[JI] : II[JI],
            set: (II, JI, iI) => (II[JI] === iI || (II[JI] = iI, "name" !== JI && "params" !== JI && "selector" !== JI || II.markDirty()), !0)
          }
        }
        index(II) {
          return "number" === typeof II ? II : (II.proxyOf && (II = II.proxyOf), this.proxyOf.nodes.indexOf(II))
        }
        insertAfter(II, JI) {
          let iI, pI = this.index(II),
            rI = this.normalize(JI, this.proxyOf.nodes[pI]).reverse();
          pI = this.index(II);
          for (let mI of rI) this.proxyOf.nodes.splice(pI + 1, 0, mI);
          for (let mI in this.indexes) iI = this.indexes[mI], pI < iI && (this.indexes[mI] = iI + rI.length);
          return this.markDirty(), this
        }
        insertBefore(II, JI) {
          let iI, pI = this.index(II),
            rI = 0 === pI && "prepend",
            mI = this.normalize(JI, this.proxyOf.nodes[pI], rI).reverse();
          pI = this.index(II);
          for (let EI of mI) this.proxyOf.nodes.splice(pI, 0, EI);
          for (let EI in this.indexes) iI = this.indexes[EI], pI <= iI && (this.indexes[EI] = iI + mI.length);
          return this.markDirty(), this
        }
        normalize(pI, wI) {
          if ("string" === typeof pI) pI = MI(II(pI).nodes);
          else if ("undefined" === typeof pI) pI = [];
          else if (Array.isArray(pI)) {
            pI = pI.slice(0);
            for (let II of pI) II.parent && II.parent.removeChild(II, "ignore")
          } else if ("root" === pI.type && "document" !== this.type) {
            pI = pI.nodes.slice(0);
            for (let II of pI) II.parent && II.parent.removeChild(II, "ignore")
          } else if (pI.type) pI = [pI];
          else if (pI.prop) {
            if ("undefined" === typeof pI.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof pI.value && (pI.value = String(pI.value)), pI = [new EI(pI)]
          } else if (pI.selector) pI = [new JI(pI)];
          else if (pI.name) pI = [new iI(pI)];
          else {
            if (!pI.text) throw new Error("Unknown node type in node creation");
            pI = [new gI(pI)]
          }
          return pI.map((II => (II[mI] || xI.rebuild(II), (II = II.proxyOf).parent && II.parent.removeChild(II), II[rI] && uI(II), "undefined" === typeof II.raws.before && wI && "undefined" !== typeof wI.raws.before && (II.raws.before = wI.raws.before.replace(/\S/g, "")), II.parent = this.proxyOf, II)))
        }
        prepend() {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          JI = JI.reverse();
          for (let pI of JI) {
            let II = this.normalize(pI, this.first, "prepend").reverse();
            for (let JI of II) this.proxyOf.nodes.unshift(JI);
            for (let JI in this.indexes) this.indexes[JI] = this.indexes[JI] + II.length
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
          let JI;
          II = this.index(II), this.proxyOf.nodes[II].parent = void 0, this.proxyOf.nodes.splice(II, 1);
          for (let iI in this.indexes) JI = this.indexes[iI], JI >= II && (this.indexes[iI] = JI - 1);
          return this.markDirty(), this
        }
        replaceValues(II, JI, iI) {
          return iI || (iI = JI, JI = {}), this.walkDecls((pI => {
            JI.props && !JI.props.includes(pI.prop) || JI.fast && !pI.value.includes(JI.fast) || (pI.value = pI.value.replace(II, iI))
          })), this.markDirty(), this
        }
        some(II) {
          return this.nodes.some(II)
        }
        walk(II) {
          return this.each(((JI, iI) => {
            let pI;
            try {
              pI = II(JI, iI)
            } catch (rI) {
              throw JI.addToError(rI)
            }
            return !1 !== pI && JI.walk && (pI = JI.walk(II)), pI
          }))
        }
        walkAtRules(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("atrule" === iI.type && II.test(iI.name)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("atrule" === iI.type && iI.name === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("atrule" === II.type) return JI(II, iI)
          })))
        }
        walkComments(II) {
          return this.walk(((JI, iI) => {
            if ("comment" === JI.type) return II(JI, iI)
          }))
        }
        walkDecls(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("decl" === iI.type && II.test(iI.prop)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("decl" === iI.type && iI.prop === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("decl" === II.type) return JI(II, iI)
          })))
        }
        walkRules(II, JI) {
          return JI ? II instanceof RegExp ? this.walk(((iI, pI) => {
            if ("rule" === iI.type && II.test(iI.selector)) return JI(iI, pI)
          })) : this.walk(((iI, pI) => {
            if ("rule" === iI.type && iI.selector === II) return JI(iI, pI)
          })) : (JI = II, this.walk(((II, iI) => {
            if ("rule" === II.type) return JI(II, iI)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return xI.registerParse = JI => {
        II = JI
      }, xI.registerRule = II => {
        JI = II
      }, xI.registerAtRule = II => {
        iI = II
      }, xI.registerRoot = II => {
        pI = II
      }, dp = xI, xI.default = xI, xI.rebuild = II => {
        "atrule" === II.type ? Object.setPrototypeOf(II, iI.prototype) : "rule" === II.type ? Object.setPrototypeOf(II, JI.prototype) : "decl" === II.type ? Object.setPrototypeOf(II, EI.prototype) : "comment" === II.type ? Object.setPrototypeOf(II, gI.prototype) : "root" === II.type && Object.setPrototypeOf(II, pI.prototype), II[mI] = !0, II.nodes && II.nodes.forEach((II => {
          xI.rebuild(II)
        }))
      }, dp
    }

    function or() {
      if (Yp) return Op;
      Yp = 1;
      let II, JI, iI = jr();
      class pI extends iI {
        constructor(II) {
          super({
            type: "document",
            ...II
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new JI, this, iI).stringify()
        }
      }
      return pI.registerLazyResult = JI => {
        II = JI
      }, pI.registerProcessor = II => {
        JI = II
      }, Op = pI, pI.default = pI, Op
    }

    function fr() {
      if (Qp) return Rp;
      Qp = 1;
      let II = {};
      return Rp = function(JI) {
        II[JI] || (II[JI] = !0, "undefined" !== typeof console && console.warn && console.warn(JI))
      }
    }

    function sr() {
      if (lp) return Up;
      lp = 1;
      class II {
        constructor(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = II, JI.node && JI.node.source) {
            let II = JI.node.rangeBy(JI);
            this.line = II.start.line, this.column = II.start.column, this.endLine = II.end.line, this.endColumn = II.end.column
          }
          for (let iI in JI) this[iI] = JI[iI]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Up = II, II.default = II, Up
    }

    function tr() {
      if (zp) return vp;
      zp = 1;
      let II = sr();
      class JI {
        constructor(II, JI, iI) {
          this.processor = II, this.messages = [], this.root = JI, this.opts = iI, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JI) {
          let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          iI.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (iI.plugin = this.lastPlugin.postcssPlugin);
          let pI = new II(JI, iI);
          return this.messages.push(pI), pI
        }
        warnings() {
          return this.messages.filter((II => "warning" === II.type))
        }
        get content() {
          return this.css
        }
      }
      return vp = JI, JI.default = JI, vp
    }

    function Sr() {
      if (ir) return Jr;
      ir = 1;
      let II = jr();
      class JI extends II {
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
      return Jr = JI, JI.default = JI, II.registerAtRule(JI), Jr
    }

    function Tr() {
      if (rr) return pr;
      rr = 1;
      let II, JI, iI = jr();
      class pI extends iI {
        constructor(II) {
          super(II), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(II, JI, iI) {
          let pI = super.normalize(II);
          if (JI)
            if ("prepend" === iI) this.nodes.length > 1 ? JI.raws.before = this.nodes[1].raws.before : delete JI.raws.before;
            else if (this.first !== JI)
            for (let rI of pI) rI.raws.before = JI.raws.before;
          return pI
        }
        removeChild(II, JI) {
          let iI = this.index(II);
          return !JI && 0 === iI && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[iI].raws.before), super.removeChild(II)
        }
        toResult() {
          let iI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new II(new JI, this, iI).stringify()
        }
      }
      return pI.registerLazyResult = JI => {
        II = JI
      }, pI.registerProcessor = II => {
        JI = II
      }, pr = pI, pI.default = pI, iI.registerRoot(pI), pr
    }

    function dr() {
      if (Er) return mr;
      Er = 1;
      let II = {
        comma: JI => II.split(JI, [","], !0),
        space: JI => II.split(JI, [" ", "\n", "\t"]),
        split(II, JI, iI) {
          let pI = [],
            rI = "",
            mI = !1,
            EI = 0,
            gI = !1,
            wI = "",
            MI = !1;
          for (let uI of II) MI ? MI = !1 : "\\" === uI ? MI = !0 : gI ? uI === wI && (gI = !1) : '"' === uI || "'" === uI ? (gI = !0, wI = uI) : "(" === uI ? EI += 1 : ")" === uI ? EI > 0 && (EI -= 1) : 0 === EI && JI.includes(uI) && (mI = !0), mI ? ("" !== rI && pI.push(rI.trim()), rI = "", mI = !1) : rI += uI;
          return (iI || "" !== rI) && pI.push(rI.trim()), pI
        }
      };
      return mr = II, II.default = II, mr
    }

    function ar() {
      if (wr) return gr;
      wr = 1;
      let II = jr(),
        JI = dr();
      class iI extends II {
        constructor(II) {
          super(II), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JI.comma(this.selector)
        }
        set selectors(II) {
          let JI = this.selector ? this.selector.match(/,\s*/) : null,
            iI = JI ? JI[0] : "," + this.raw("between", "beforeOpen");
          this.selector = II.join(iI)
        }
      }
      return gr = iI, iI.default = iI, II.registerRule(iI), gr
    }

    function Or() {
      if (ur) return Mr;
      ur = 1;
      let II = Nr(),
        JI = function() {
          if (Ir) return Bp;
          Ir = 1;
          const II = "'".charCodeAt(0),
            JI = '"'.charCodeAt(0),
            iI = "\\".charCodeAt(0),
            pI = "/".charCodeAt(0),
            rI = "\n".charCodeAt(0),
            mI = " ".charCodeAt(0),
            EI = "\f".charCodeAt(0),
            gI = "\t".charCodeAt(0),
            wI = "\r".charCodeAt(0),
            MI = "[".charCodeAt(0),
            uI = "]".charCodeAt(0),
            xI = "(".charCodeAt(0),
            kI = ")".charCodeAt(0),
            eI = "{".charCodeAt(0),
            PI = "}".charCodeAt(0),
            DI = ";".charCodeAt(0),
            LI = "*".charCodeAt(0),
            XI = ":".charCodeAt(0),
            HI = "@".charCodeAt(0),
            qI = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            hI = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ZI = /.[\r\n"'(/\\]/,
            KI = /[\da-f]/i;
          return Bp = function(yI) {
            let cI, nI, CI, FI, NI, AI, VI, bI, WI, GI, jI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              oI = yI.css.valueOf(),
              fI = jI.ignoreErrors,
              sI = oI.length,
              tI = 0,
              SI = [],
              TI = [];

            function dI(II) {
              throw yI.error("Unclosed " + II, tI)
            }
            return {
              back: function(II) {
                TI.push(II)
              },
              endOfFile: function() {
                return 0 === TI.length && tI >= sI
              },
              nextToken: function(yI) {
                if (TI.length) return TI.pop();
                if (tI >= sI) return;
                let jI = !!yI && yI.ignoreUnclosed;
                switch (cI = oI.charCodeAt(tI), cI) {
                  case rI:
                  case mI:
                  case gI:
                  case wI:
                  case EI:
                    nI = tI;
                    do {
                      nI += 1, cI = oI.charCodeAt(nI)
                    } while (cI === mI || cI === rI || cI === gI || cI === wI || cI === EI);
                    GI = ["space", oI.slice(tI, nI)], tI = nI - 1;
                    break;
                  case MI:
                  case uI:
                  case eI:
                  case PI:
                  case XI:
                  case DI:
                  case kI: {
                    let II = String.fromCharCode(cI);
                    GI = [II, II, tI];
                    break
                  }
                  case xI:
                    if (bI = SI.length ? SI.pop()[1] : "", WI = oI.charCodeAt(tI + 1), "url" === bI && WI !== II && WI !== JI && WI !== mI && WI !== rI && WI !== gI && WI !== EI && WI !== wI) {
                      nI = tI;
                      do {
                        if (AI = !1, nI = oI.indexOf(")", nI + 1), -1 === nI) {
                          if (fI || jI) {
                            nI = tI;
                            break
                          }
                          dI("bracket")
                        }
                        for (VI = nI; oI.charCodeAt(VI - 1) === iI;) VI -= 1, AI = !AI
                      } while (AI);
                      GI = ["brackets", oI.slice(tI, nI + 1), tI, nI], tI = nI
                    } else nI = oI.indexOf(")", tI + 1), FI = oI.slice(tI, nI + 1), -1 === nI || ZI.test(FI) ? GI = ["(", "(", tI] : (GI = ["brackets", FI, tI, nI], tI = nI);
                    break;
                  case II:
                  case JI:
                    CI = cI === II ? "'" : '"', nI = tI;
                    do {
                      if (AI = !1, nI = oI.indexOf(CI, nI + 1), -1 === nI) {
                        if (fI || jI) {
                          nI = tI + 1;
                          break
                        }
                        dI("string")
                      }
                      for (VI = nI; oI.charCodeAt(VI - 1) === iI;) VI -= 1, AI = !AI
                    } while (AI);
                    GI = ["string", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  case HI:
                    qI.lastIndex = tI + 1, qI.test(oI), nI = 0 === qI.lastIndex ? oI.length - 1 : qI.lastIndex - 2, GI = ["at-word", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  case iI:
                    for (nI = tI, NI = !0; oI.charCodeAt(nI + 1) === iI;) nI += 1, NI = !NI;
                    if (cI = oI.charCodeAt(nI + 1), NI && cI !== pI && cI !== mI && cI !== rI && cI !== gI && cI !== wI && cI !== EI && (nI += 1, KI.test(oI.charAt(nI)))) {
                      for (; KI.test(oI.charAt(nI + 1));) nI += 1;
                      oI.charCodeAt(nI + 1) === mI && (nI += 1)
                    }
                    GI = ["word", oI.slice(tI, nI + 1), tI, nI], tI = nI;
                    break;
                  default:
                    cI === pI && oI.charCodeAt(tI + 1) === LI ? (nI = oI.indexOf("*/", tI + 2) + 1, 0 === nI && (fI || jI ? nI = oI.length : dI("comment")), GI = ["comment", oI.slice(tI, nI + 1), tI, nI], tI = nI) : (hI.lastIndex = tI + 1, hI.test(oI), nI = 0 === hI.lastIndex ? oI.length - 1 : hI.lastIndex - 2, GI = ["word", oI.slice(tI, nI + 1), tI, nI], SI.push(GI), tI = nI)
                }
                return tI++, GI
              },
              position: function() {
                return tI
              }
            }
          }, Bp
        }(),
        iI = Gr(),
        pI = Sr(),
        rI = Tr(),
        mI = ar();
      const EI = {
        empty: !0,
        space: !0
      };
      return Mr = class {
        constructor(II) {
          this.input = II, this.root = new rI, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: II,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(II) {
          let JI, iI, rI, mI = new pI;
          mI.name = II[1].slice(1), "" === mI.name && this.unnamedAtrule(mI, II), this.init(mI, II[2]);
          let EI = !1,
            gI = !1,
            wI = [],
            MI = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JI = (II = this.tokenizer.nextToken())[0], "(" === JI || "[" === JI ? MI.push("(" === JI ? ")" : "]") : "{" === JI && MI.length > 0 ? MI.push("}") : JI === MI[MI.length - 1] && MI.pop(), 0 === MI.length) {
              if (";" === JI) {
                mI.source.end = this.wZ(II[2]), mI.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JI) {
                gI = !0;
                break
              }
              if ("}" === JI) {
                if (wI.length > 0) {
                  for (rI = wI.length - 1, iI = wI[rI]; iI && "space" === iI[0];) iI = wI[--rI];
                  iI && (mI.source.end = this.wZ(iI[3] || iI[2]), mI.source.end.offset++)
                }
                this.end(II);
                break
              }
              wI.push(II)
            } else wI.push(II);
            if (this.tokenizer.endOfFile()) {
              EI = !0;
              break
            }
          }
          mI.raws.between = this.spacesAndCommentsFromEnd(wI), wI.length ? (mI.raws.afterName = this.spacesAndCommentsFromStart(wI), this.raw(mI, "params", wI), EI && (II = wI[wI.length - 1], mI.source.end = this.wZ(II[3] || II[2]), mI.source.end.offset++, this.spaces = mI.raws.between, mI.raws.between = "")) : (mI.raws.afterName = "", mI.params = ""), gI && (mI.nodes = [], this.current = mI)
        }
        checkMissedSemicolon(II) {
          let JI = this.colon(II);
          if (!1 === JI) return;
          let iI, pI = 0;
          for (let rI = JI - 1; rI >= 0 && (iI = II[rI], "space" === iI[0] || (pI += 1, 2 !== pI)); rI--);
          throw this.input.error("Missed semicolon", "word" === iI[0] ? iI[3] + 1 : iI[2])
        }
        colon(II) {
          let JI, iI, pI, rI = 0;
          for (let [mI, EI] of II.entries()) {
            if (JI = EI, iI = JI[0], "(" === iI && (rI += 1), ")" === iI && (rI -= 1), 0 === rI && ":" === iI) {
              if (pI) {
                if ("word" === pI[0] && "progid" === pI[1]) continue;
                return mI
              }
              this.doubleColon(JI)
            }
            pI = JI
          }
          return !1
        }
        comment(II) {
          let JI = new iI;
          this.init(JI, II[2]), JI.source.end = this.wZ(II[3] || II[2]), JI.source.end.offset++;
          let pI = II[1].slice(2, -2);
          if (/^\s*$/.test(pI)) JI.text = "", JI.raws.left = pI, JI.raws.right = "";
          else {
            let II = pI.match(/^(\s*)([^]*\S)(\s*)$/);
            JI.text = II[2], JI.raws.left = II[1], JI.raws.right = II[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JI(this.input)
        }
        decl(JI, iI) {
          let pI = new II;
          this.init(pI, JI[0][2]);
          let rI, mI = JI[JI.length - 1];
          for (";" === mI[0] && (this.semicolon = !0, JI.pop()), pI.source.end = this.wZ(mI[3] || mI[2] || function(II) {
              for (let JI = II.length - 1; JI >= 0; JI--) {
                let iI = II[JI],
                  pI = iI[3] || iI[2];
                if (pI) return pI
              }
            }(JI)), pI.source.end.offset++;
            "word" !== JI[0][0];) 1 === JI.length && this.unknownWord(JI), pI.raws.before += JI.shift()[1];
          for (pI.source.start = this.wZ(JI[0][2]), pI.prop = ""; JI.length;) {
            let II = JI[0][0];
            if (":" === II || "space" === II || "comment" === II) break;
            pI.prop += JI.shift()[1]
          }
          for (pI.raws.between = ""; JI.length;) {
            if (rI = JI.shift(), ":" === rI[0]) {
              pI.raws.between += rI[1];
              break
            }
            "word" === rI[0] && /\w/.test(rI[1]) && this.unknownWord([rI]), pI.raws.between += rI[1]
          }
          "_" !== pI.prop[0] && "*" !== pI.prop[0] || (pI.raws.before += pI.prop[0], pI.prop = pI.prop.slice(1));
          let EI, gI = [];
          for (; JI.length && (EI = JI[0][0], "space" === EI || "comment" === EI);) gI.push(JI.shift());
          this.precheckMissedSemicolon(JI);
          for (let II = JI.length - 1; II >= 0; II--) {
            if (rI = JI[II], "!important" === rI[1].toLowerCase()) {
              pI.important = !0;
              let iI = this.stringFrom(JI, II);
              iI = this.spacesFromEnd(JI) + iI, " !important" !== iI && (pI.raws.important = iI);
              break
            }
            if ("important" === rI[1].toLowerCase()) {
              let iI = JI.slice(0),
                rI = "";
              for (let JI = II; JI > 0; JI--) {
                let II = iI[JI][0];
                if (0 === rI.trim().indexOf("!") && "space" !== II) break;
                rI = iI.pop()[1] + rI
              }
              0 === rI.trim().indexOf("!") && (pI.important = !0, pI.raws.important = rI, JI = iI)
            }
            if ("space" !== rI[0] && "comment" !== rI[0]) break
          }
          JI.some((II => "space" !== II[0] && "comment" !== II[0])) && (pI.raws.between += gI.map((II => II[1])).join(""), gI = []), this.raw(pI, "value", gI.concat(JI), iI), pI.value.includes(":") && !iI && this.checkMissedSemicolon(JI)
        }
        doubleColon(II) {
          throw this.input.error("Double colon", {
            offset: II[2]
          }, {
            offset: II[2] + II[1].length
          })
        }
        emptyRule(II) {
          let JI = new mI;
          this.init(JI, II[2]), JI.selector = "", JI.raws.between = "", this.current = JI
        }
        end(II) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.wZ(II[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(II)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.wZ(this.tokenizer.position())
        }
        freeSemicolon(II) {
          if (this.spaces += II[1], this.current.nodes) {
            let II = this.current.nodes[this.current.nodes.length - 1];
            II && "rule" === II.type && !II.raws.ownSemicolon && (II.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        wZ(II) {
          let JI = this.input.fromOffset(II);
          return {
            column: JI.col,
            line: JI.line,
            offset: II
          }
        }
        init(II, JI) {
          this.current.push(II), II.source = {
            input: this.input,
            start: this.wZ(JI)
          }, II.raws.before = this.spaces, this.spaces = "", "comment" !== II.type && (this.semicolon = !1)
        }
        other(II) {
          let JI = !1,
            iI = null,
            pI = !1,
            rI = null,
            mI = [],
            EI = II[1].startsWith("--"),
            gI = [],
            wI = II;
          for (; wI;) {
            if (iI = wI[0], gI.push(wI), "(" === iI || "[" === iI) rI || (rI = wI), mI.push("(" === iI ? ")" : "]");
            else if (EI && pI && "{" === iI) rI || (rI = wI), mI.push("}");
            else if (0 === mI.length) {
              if (";" === iI) {
                if (pI) return void this.decl(gI, EI);
                break
              }
              if ("{" === iI) return void this.rule(gI);
              if ("}" === iI) {
                this.tokenizer.back(gI.pop()), JI = !0;
                break
              }
              ":" === iI && (pI = !0)
            } else iI === mI[mI.length - 1] && (mI.pop(), 0 === mI.length && (rI = null));
            wI = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JI = !0), mI.length > 0 && this.unclosedBracket(rI), JI && pI) {
            if (!EI)
              for (; gI.length && (wI = gI[gI.length - 1][0], "space" === wI || "comment" === wI);) this.tokenizer.back(gI.pop());
            this.decl(gI, EI)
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
        raw(II, JI, iI, pI) {
          let rI, mI, gI, wI, MI = iI.length,
            uI = "",
            xI = !0;
          for (let kI = 0; kI < MI; kI += 1) rI = iI[kI], mI = rI[0], "space" !== mI || kI !== MI - 1 || pI ? "comment" === mI ? (wI = iI[kI - 1] ? iI[kI - 1][0] : "empty", gI = iI[kI + 1] ? iI[kI + 1][0] : "empty", EI[wI] || EI[gI] || "," === uI.slice(-1) ? xI = !1 : uI += rI[1]) : uI += rI[1] : xI = !1;
          if (!xI) {
            let pI = iI.reduce(((II, JI) => II + JI[1]), "");
            II.raws[JI] = {
              raw: pI,
              value: uI
            }
          }
          II[JI] = uI
        }
        rule(II) {
          II.pop();
          let JI = new mI;
          this.init(JI, II[0][2]), JI.raws.between = this.spacesAndCommentsFromEnd(II), this.raw(JI, "selector", II), this.current = JI
        }
        spacesAndCommentsFromEnd(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[II.length - 1][0], "space" === JI || "comment" === JI);) iI = II.pop()[1] + iI;
          return iI
        }
        spacesAndCommentsFromStart(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[0][0], "space" === JI || "comment" === JI);) iI += II.shift()[1];
          return iI
        }
        spacesFromEnd(II) {
          let JI, iI = "";
          for (; II.length && (JI = II[II.length - 1][0], "space" === JI);) iI = II.pop()[1] + iI;
          return iI
        }
        stringFrom(II, JI) {
          let iI = "";
          for (let pI = JI; pI < II.length; pI++) iI += II[pI][1];
          return II.splice(JI, II.length - JI), iI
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
        unnamedAtrule(II, JI) {
          throw this.input.error("At-rule without name", {
            offset: JI[2]
          }, {
            offset: JI[2] + JI[1].length
          })
        }
      }
    }

    function Yr() {
      if (kr) return xr;
      kr = 1;
      let II = jr(),
        JI = Or(),
        iI = br();

      function pI(II, pI) {
        let rI = new iI(II, pI),
          mI = new JI(rI);
        try {
          mI.parse()
        } catch (EI) {
          throw EI
        }
        return mI.root
      }
      return xr = pI, pI.default = pI, II.registerParse(pI), xr
    }

    function Rr() {
      if (Pr) return er;
      Pr = 1;
      let {
        isClean: II,
        my: JI
      } = cr(), iI = Wr(), pI = Cr(), rI = jr(), mI = or(), EI = (fr(), tr()), gI = Yr(), wI = Tr();
      const MI = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        uI = {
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
        xI = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function kI(II) {
        return "object" === typeof II && "function" === typeof II.then
      }

      function eI(II) {
        let JI = !1,
          iI = MI[II.type];
        return "decl" === II.type ? JI = II.prop.toLowerCase() : "atrule" === II.type && (JI = II.name.toLowerCase()), JI && II.append ? [iI, iI + "-" + JI, 0, iI + "Exit", iI + "Exit-" + JI] : JI ? [iI, iI + "-" + JI, iI + "Exit", iI + "Exit-" + JI] : II.append ? [iI, 0, iI + "Exit"] : [iI, iI + "Exit"]
      }

      function PI(II) {
        let JI;
        return JI = "document" === II.type ? ["Document", 0, "DocumentExit"] : "root" === II.type ? ["Root", 0, "RootExit"] : eI(II), {
          eventIndex: 0,
          events: JI,
          iterator: 0,
          node: II,
          visitorIndex: 0,
          visitors: []
        }
      }

      function DI(JI) {
        return JI[II] = !1, JI.nodes && JI.nodes.forEach((II => DI(II))), JI
      }
      let LI = {};
      class XI {
        constructor(II, iI, pI) {
          let mI;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof iI || null === iI || "root" !== iI.type && "document" !== iI.type)
            if (iI instanceof XI || iI instanceof EI) mI = DI(iI.root), iI.map && ("undefined" === typeof pI.map && (pI.map = {}), pI.map.inline || (pI.map.inline = !1), pI.map.prev = iI.map);
            else {
              let II = gI;
              pI.syntax && (II = pI.syntax.parse), pI.parser && (II = pI.parser), II.parse && (II = II.parse);
              try {
                mI = II(iI, pI)
              } catch (wI) {
                this.processed = !0, this.error = wI
              }
              mI && !mI[JI] && rI.rebuild(mI)
            }
          else mI = DI(iI);
          this.result = new EI(II, mI, pI), this.helpers = {
            ...LI,
            postcss: LI,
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
        handleError(II, JI) {
          let iI = this.result.lastPlugin;
          try {
            JI && JI.addToError(II), this.error = II, "CssSyntaxError" !== II.name || II.plugin ? iI.postcssVersion : (II.plugin = iI.postcssPlugin, II.setMessage())
          } catch (pI) {
            console && console.error && console.error(pI)
          }
          return II
        }
        prepareVisitors() {
          this.listeners = {};
          let II = (II, JI, iI) => {
            this.listeners[JI] || (this.listeners[JI] = []), this.listeners[JI].push([II, iI])
          };
          for (let JI of this.plugins)
            if ("object" === typeof JI)
              for (let iI in JI) {
                if (!uI[iI] && /^[A-Z]/.test(iI)) throw new Error(`Unknown event ${iI} in ${JI.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!xI[iI])
                  if ("object" === typeof JI[iI])
                    for (let pI in JI[iI]) II(JI, "*" === pI ? iI : iI + "-" + pI.toLowerCase(), JI[iI][pI]);
                  else "function" === typeof JI[iI] && II(JI, iI, JI[iI])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let II = 0; II < this.plugins.length; II++) {
            let iI = this.plugins[II],
              pI = this.runOnRoot(iI);
            if (kI(pI)) try {
              await pI
            } catch (JI) {
              throw this.handleError(JI)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JI = this.result.root;
            for (; !JI[II];) {
              JI[II] = !0;
              let pI = [PI(JI)];
              for (; pI.length > 0;) {
                let II = this.visitTick(pI);
                if (kI(II)) try {
                  await II
                } catch (iI) {
                  let II = pI[pI.length - 1].node;
                  throw this.handleError(iI, II)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [II, pI] of this.listeners.OnceExit) {
                this.result.lastPlugin = II;
                try {
                  if ("document" === JI.type) {
                    let II = JI.nodes.map((II => pI(II, this.helpers)));
                    await Promise.all(II)
                  } else await pI(JI, this.helpers)
                } catch (iI) {
                  throw this.handleError(iI)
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
                let JI = this.result.root.nodes.map((JI => II.Once(JI, this.helpers)));
                return kI(JI[0]) ? Promise.all(JI) : JI
              }
              return II.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof II) return II(this.result.root, this.result)
          } catch (JI) {
            throw this.handleError(JI)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let II = this.result.opts,
            JI = pI;
          II.syntax && (JI = II.syntax.stringify), II.stringifier && (JI = II.stringifier), JI.stringify && (JI = JI.stringify);
          let rI = new iI(JI, this.result.root, this.result.opts).generate();
          return this.result.css = rI[0], this.result.map = rI[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let II of this.plugins) {
            if (kI(this.runOnRoot(II))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JI = this.result.root;
            for (; !JI[II];) JI[II] = !0, this.walkSync(JI);
            if (this.listeners.OnceExit)
              if ("document" === JI.type)
                for (let II of JI.nodes) this.visitSync(this.listeners.OnceExit, II);
              else this.visitSync(this.listeners.OnceExit, JI)
          }
          return this.result
        }
        then(II, JI) {
          return this.async().then(II, JI)
        }
        toString() {
          return this.css
        }
        visitSync(II, JI) {
          for (let [pI, rI] of II) {
            let II;
            this.result.lastPlugin = pI;
            try {
              II = rI(JI, this.helpers)
            } catch (iI) {
              throw this.handleError(iI, JI.proxyOf)
            }
            if ("root" !== JI.type && "document" !== JI.type && !JI.parent) return !0;
            if (kI(II)) throw this.getAsyncError()
          }
        }
        visitTick(JI) {
          let iI = JI[JI.length - 1],
            {
              node: pI,
              visitors: rI
            } = iI;
          if ("root" !== pI.type && "document" !== pI.type && !pI.parent) return void JI.pop();
          if (rI.length > 0 && iI.visitorIndex < rI.length) {
            let [II, JI] = rI[iI.visitorIndex];
            iI.visitorIndex += 1, iI.visitorIndex === rI.length && (iI.visitors = [], iI.visitorIndex = 0), this.result.lastPlugin = II;
            try {
              return JI(pI.toProxy(), this.helpers)
            } catch (EI) {
              throw this.handleError(EI, pI)
            }
          }
          if (0 !== iI.iterator) {
            let rI, mI = iI.iterator;
            for (; rI = pI.nodes[pI.indexes[mI]];)
              if (pI.indexes[mI] += 1, !rI[II]) return rI[II] = !0, void JI.push(PI(rI));
            iI.iterator = 0, delete pI.indexes[mI]
          }
          let mI = iI.events;
          for (; iI.eventIndex < mI.length;) {
            let JI = mI[iI.eventIndex];
            if (iI.eventIndex += 1, 0 === JI) return void(pI.nodes && pI.nodes.length && (pI[II] = !0, iI.iterator = pI.getIterator()));
            if (this.listeners[JI]) return void(iI.visitors = this.listeners[JI])
          }
          JI.pop()
        }
        walkSync(JI) {
          JI[II] = !0;
          let iI = eI(JI);
          for (let pI of iI)
            if (0 === pI) JI.nodes && JI.each((JI => {
              JI[II] || this.walkSync(JI)
            }));
            else {
              let II = this.listeners[pI];
              if (II && this.visitSync(II, JI.toProxy())) return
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
      return XI.registerPostcss = II => {
        LI = II
      }, er = XI, XI.default = XI, wI.registerLazyResult(XI), mI.registerLazyResult(XI), er
    }

    function Qr() {
      if (Hr) return Xr;
      Hr = 1;
      let II = function() {
          if (Lr) return Dr;
          Lr = 1;
          let II = Wr(),
            JI = Cr(),
            iI = (fr(), Yr());
          const pI = tr();
          class rI {
            constructor(iI, rI, mI) {
              let EI;
              rI = rI.toString(), this.stringified = !1, this._processor = iI, this._css = rI, this._opts = mI, this._map = void 0;
              let gI = JI;
              this.result = new pI(this._processor, EI, this._opts), this.result.css = rI;
              let wI = this;
              Object.defineProperty(this.result, "root", {
                get: () => wI.root
              });
              let MI = new II(gI, EI, this._opts, rI);
              if (MI.isMap()) {
                let [II, JI] = MI.generate();
                II && (this.result.css = II), JI && (this.result.map = JI)
              } else MI.clearAnnotation(), this.result.css = MI.css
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
            then(II, JI) {
              return this.async().then(II, JI)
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
              let II, JI = iI;
              try {
                II = JI(this._css, this._opts)
              } catch (pI) {
                this.error = pI
              }
              if (this.error) throw this.error;
              return this._root = II, II
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Dr = rI, rI.default = rI, Dr
        }(),
        JI = Rr(),
        iI = or(),
        pI = Tr();
      class rI {
        constructor() {
          let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(II)
        }
        normalize(II) {
          let JI = [];
          for (let iI of II)
            if (!0 === iI.postcss ? iI = iI() : iI.postcss && (iI = iI.postcss), "object" === typeof iI && Array.isArray(iI.plugins)) JI = JI.concat(iI.plugins);
            else if ("object" === typeof iI && iI.postcssPlugin) JI.push(iI);
          else if ("function" === typeof iI) JI.push(iI);
          else {
            if ("object" !== typeof iI || !iI.parse && !iI.stringify) throw new Error(iI + " is not a PostCSS plugin")
          }
          return JI
        }
        process(iI) {
          let pI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || pI.parser || pI.stringifier || pI.syntax ? new JI(this, iI, pI) : new II(this, iI, pI)
        }
        use(II) {
          return this.plugins = this.plugins.concat(this.normalize([II])), this
        }
      }
      return Xr = rI, rI.default = rI, pI.registerProcessor(rI), iI.registerProcessor(rI), Xr
    }
    const Ur = ep(function() {
      if (Kr) return Zr;
      Kr = 1;
      let II = Zp(),
        JI = Nr(),
        iI = Rr(),
        pI = jr(),
        rI = Qr(),
        mI = Cr(),
        EI = function() {
          if (hr) return qr;
          hr = 1;
          let II = Nr(),
            JI = Vr(),
            iI = Gr(),
            pI = Sr(),
            rI = br(),
            mI = Tr(),
            EI = ar();

          function gI(wI, MI) {
            if (Array.isArray(wI)) return wI.map((II => gI(II)));
            let {
              inputs: uI,
              ...xI
            } = wI;
            if (uI) {
              MI = [];
              for (let II of uI) {
                let iI = {
                  ...II,
                  __proto__: rI.prototype
                };
                iI.map && (iI.map = {
                  ...iI.map,
                  __proto__: JI.prototype
                }), MI.push(iI)
              }
            }
            if (xI.nodes && (xI.nodes = wI.nodes.map((II => gI(II, MI)))), xI.source) {
              let {
                inputId: II,
                ...JI
              } = xI.source;
              xI.source = JI, null != II && (xI.source.input = MI[II])
            }
            if ("root" === xI.type) return new mI(xI);
            if ("decl" === xI.type) return new II(xI);
            if ("rule" === xI.type) return new EI(xI);
            if ("comment" === xI.type) return new iI(xI);
            if ("atrule" === xI.type) return new pI(xI);
            throw new Error("Unknown node type: " + wI.type)
          }
          return qr = gI, gI.default = gI, qr
        }(),
        gI = or(),
        wI = sr(),
        MI = Gr(),
        uI = Sr(),
        xI = tr(),
        kI = br(),
        eI = Yr(),
        PI = dr(),
        DI = ar(),
        LI = Tr(),
        XI = Fr();

      function HI() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        return 1 === JI.length && Array.isArray(JI[0]) && (JI = JI[0]), new rI(JI)
      }
      return HI.plugin = function(II, JI) {
        let iI, pI = !1;

        function mI() {
          console && console.warn && !pI && (pI = !0, console.warn(II + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let iI = JI(...arguments);
          return iI.postcssPlugin = II, iI.postcssVersion = (new rI).version, iI
        }
        return Object.defineProperty(mI, "postcss", {
          get: () => (iI || (iI = mI()), iI)
        }), mI.process = function(II, JI, iI) {
          return HI([mI(iI)]).process(II, JI)
        }, mI
      }, HI.stringify = mI, HI.parse = eI, HI.fromJSON = EI, HI.list = PI, HI.comment = II => new MI(II), HI.atRule = II => new uI(II), HI.decl = II => new JI(II), HI.rule = II => new DI(II), HI.root = II => new LI(II), HI.document = II => new gI(II), HI.CssSyntaxError = II, HI.Declaration = JI, HI.UpI = pI, HI.Processor = rI, HI.Document = gI, HI.Comment = MI, HI.Warning = wI, HI.AtRule = uI, HI.Result = xI, HI.Input = kI, HI.Rule = DI, HI.Root = LI, HI.Node = XI, iI.registerPostcss(HI), Zr = HI, HI.default = HI, Zr
    }());
    Ur.stringify, Ur.fromJSON, Ur.plugin, Ur.parse, Ur.list, Ur.document, Ur.comment, Ur.atRule, Ur.rule, Ur.decl, Ur.root, Ur.CssSyntaxError, Ur.Declaration, Ur.UpI, Ur.Processor, Ur.Document, Ur.Comment, Ur.Warning, Ur.AtRule, Ur.Result, Ur.Input, Ur.Rule, Ur.Root, Ur.Node;
    var lr = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(lr || {});

    function vr(II) {
      const JI = [];
      for (const iI in II) {
        const pI = II[iI];
        if ("string" !== typeof pI) continue;
        const rI = im(iI);
        JI.push(`${rI}: ${pI};`)
      }
      return JI.join(" ")
    }
    const zr = /-([a-z])/g,
      Br = /^--[a-zA-Z0-9-]+$/,
      Im = II => Br.test(II) ? II : II.replace(zr, ((II, JI) => JI ? JI.toUpperCase() : "")),
      Jm = /\B([A-Z])/g,
      im = II => II.replace(Jm, "-$1").toLowerCase();
    class pm {
      constructor() {
        wp(this, "parentElement", null), wp(this, "parentNode", null), wp(this, "ownerDocument"), wp(this, "firstChild", null), wp(this, "lastChild", null), wp(this, "previousSibling", null), wp(this, "nextSibling", null), wp(this, "ELEMENT_NODE", 1), wp(this, "TEXT_NODE", 3), wp(this, "nodeType"), wp(this, "nodeName"), wp(this, "RRNodeType")
      }
      get childNodes() {
        const II = [];
        let JI = this.firstChild;
        for (; JI;) II.push(JI), JI = JI.nextSibling;
        return II
      }
      contains(II) {
        if (!(II instanceof pm)) return !1;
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
      insertBefore(II, JI) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(II) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class rm extends pm {
      constructor() {
        for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
        super(JI), wp(this, "nodeType", 9), wp(this, "nodeName", "#document"), wp(this, "compatMode", "CSS1Compat"), wp(this, "RRNodeType", lr.Document), wp(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((II => II.RRNodeType === lr.Element && "HTML" === II.tagName)) || null
      }
      get body() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === lr.Element && "BODY" === II.tagName))) || null
      }
      get head() {
        var II;
        return (null == (II = this.documentElement) ? void 0 : II.childNodes.find((II => II.RRNodeType === lr.Element && "HEAD" === II.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(II) {
        const JI = II.RRNodeType;
        if ((JI === lr.Element || JI === lr.DocumentType) && this.childNodes.some((II => II.RRNodeType === JI))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${JI===lr.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const iI = em(this, II);
        return iI.parentElement = null, iI
      }
      insertBefore(II, JI) {
        const iI = II.RRNodeType;
        if ((iI === lr.Element || iI === lr.DocumentType) && this.childNodes.some((II => II.RRNodeType === iI))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${iI===lr.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const pI = Pm(this, II, JI);
        return pI.parentElement = null, pI
      }
      removeChild(II) {
        return Dm(this, II)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(II) {
        let JI;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === II ? JI = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === II && (JI = "-//W3C//DTD HTML 4.0 Transitional//EN"), JI) {
          const II = this.createDocumentType("html", JI, "");
          this.open(), this.appendChild(II)
        }
      }
      createDocument(II, JI, iI) {
        return new rm
      }
      createDocumentType(II, JI, iI) {
        const pI = new mm(II, JI, iI);
        return pI.ownerDocument = this, pI
      }
      createElement(II) {
        const JI = new Em(II);
        return JI.ownerDocument = this, JI
      }
      createElementNS(II, JI) {
        return this.createElement(JI)
      }
      createTextNode(II) {
        const JI = new Mm(II);
        return JI.ownerDocument = this, JI
      }
      createComment(II) {
        const JI = new um(II);
        return JI.ownerDocument = this, JI
      }
      createCDATASection(II) {
        const JI = new xm(II);
        return JI.ownerDocument = this, JI
      }
      toString() {
        return "RRDocument"
      }
    }
    class mm extends pm {
      constructor(II, JI, iI) {
        super(), wp(this, "nodeType", 10), wp(this, "RRNodeType", lr.DocumentType), wp(this, "name"), wp(this, "publicId"), wp(this, "systemId"), wp(this, "textContent", null), this.name = II, this.publicId = JI, this.systemId = iI, this.nodeName = II
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Em extends pm {
      constructor(II) {
        super(), wp(this, "nodeType", 1), wp(this, "RRNodeType", lr.Element), wp(this, "tagName"), wp(this, "attributes", {}), wp(this, "shadowRoot", null), wp(this, "scrollLeft"), wp(this, "scrollTop"), this.tagName = II.toUpperCase(), this.nodeName = II.toUpperCase()
      }
      get textContent() {
        let II = "";
        return this.childNodes.forEach((JI => II += JI.textContent)), II
      }
      set textContent(II) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(II))
      }
      get classList() {
        return new km(this.attributes.class, (II => {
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
            const JI = {},
              iI = /:(.+)/;
            return II.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(II) {
              if (II) {
                const pI = II.split(iI);
                pI.length > 1 && (JI[Im(pI[0].trim())] = pI[1].trim())
              }
            })), JI
          }(this.attributes.style) : {},
          JI = /\B([A-Z])/g;
        return II.setProperty = (iI, pI, rI) => {
          if (JI.test(iI)) return;
          const mI = Im(iI);
          pI ? II[mI] = pI : delete II[mI], "important" === rI && (II[mI] += " !important"), this.attributes.style = vr(II)
        }, II.removeProperty = iI => {
          if (JI.test(iI)) return "";
          const pI = Im(iI),
            rI = II[pI] || "";
          return delete II[pI], this.attributes.style = vr(II), rI
        }, II
      }
      getAttribute(II) {
        return void 0 === this.attributes[II] ? null : this.attributes[II]
      }
      setAttribute(II, JI) {
        this.attributes[II] = JI
      }
      setAttributeNS(II, JI, iI) {
        this.setAttribute(JI, iI)
      }
      removeAttribute(II) {
        delete this.attributes[II]
      }
      appendChild(II) {
        return em(this, II)
      }
      insertBefore(II, JI) {
        return Pm(this, II, JI)
      }
      removeChild(II) {
        return Dm(this, II)
      }
      attachShadow(II) {
        const JI = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = JI, JI
      }
      dispatchEvent(II) {
        return !0
      }
      toString() {
        let II = "";
        for (const JI in this.attributes) II += `${JI}="${this.attributes[JI]}" `;
        return `${this.tagName} ${II}`
      }
    }
    class gm extends Em {
      constructor() {
        super(...arguments), wp(this, "currentTime"), wp(this, "volume"), wp(this, "paused"), wp(this, "muted"), wp(this, "playbackRate"), wp(this, "loop")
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
    class wm extends Em {
      constructor() {
        super(...arguments), wp(this, "tagName", "DIALOG"), wp(this, "nodeName", "DIALOG")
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
    class Mm extends pm {
      constructor(II) {
        super(), wp(this, "nodeType", 3), wp(this, "nodeName", "#text"), wp(this, "RRNodeType", lr.Text), wp(this, "data"), this.data = II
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
    class um extends pm {
      constructor(II) {
        super(), wp(this, "nodeType", 8), wp(this, "nodeName", "#comment"), wp(this, "RRNodeType", lr.Comment), wp(this, "data"), this.data = II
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
    class xm extends pm {
      constructor(II) {
        super(), wp(this, "nodeName", "#cdata-section"), wp(this, "nodeType", 4), wp(this, "RRNodeType", lr.CDATA), wp(this, "data"), this.data = II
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
    class km {
      constructor(II, JI) {
        var iI = this;
        if (wp(this, "onChange"), wp(this, "classes", []), wp(this, "add", (function() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            for (const rI of JI) {
              const II = String(rI);
              iI.classes.indexOf(II) >= 0 || iI.classes.push(II)
            }
            iI.onChange && iI.onChange(iI.classes.join(" "))
          })), wp(this, "remove", (function() {
            for (var II = arguments.length, JI = new Array(II), pI = 0; pI < II; pI++) JI[pI] = arguments[pI];
            iI.classes = iI.classes.filter((II => -1 === JI.indexOf(II))), iI.onChange && iI.onChange(iI.classes.join(" "))
          })), II) {
          const JI = II.trim().split(/\s+/);
          this.classes.push(...JI)
        }
        this.onChange = JI
      }
    }

    function em(II, JI) {
      return JI.parentNode && JI.parentNode.removeChild(JI), II.lastChild ? (II.lastChild.nextSibling = JI, JI.previousSibling = II.lastChild) : (II.firstChild = JI, JI.previousSibling = null), II.lastChild = JI, JI.nextSibling = null, JI.parentNode = II, JI.parentElement = II, JI.ownerDocument = II.ownerDocument, JI
    }

    function Pm(II, JI, iI) {
      if (!iI) return em(II, JI);
      if (iI.parentNode !== II) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return JI === iI || (JI.parentNode && JI.parentNode.removeChild(JI), JI.previousSibling = iI.previousSibling, iI.previousSibling = JI, JI.nextSibling = iI, JI.previousSibling ? JI.previousSibling.nextSibling = JI : II.firstChild = JI, JI.parentElement = II, JI.parentNode = II, JI.ownerDocument = II.ownerDocument), JI
    }

    function Dm(II, JI) {
      if (JI.parentNode !== II) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return JI.previousSibling ? JI.previousSibling.nextSibling = JI.nextSibling : II.firstChild = JI.nextSibling, JI.nextSibling ? JI.nextSibling.previousSibling = JI.previousSibling : II.lastChild = JI.previousSibling, JI.previousSibling = null, JI.nextSibling = null, JI.parentElement = null, JI.parentNode = null, JI
    }
    var Lm = (II => (II[II.PLACEHOLDER = 0] = "PLACEHOLDER", II[II.ELEMENT_NODE = 1] = "ELEMENT_NODE", II[II.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", II[II.TEXT_NODE = 3] = "TEXT_NODE", II[II.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", II[II.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", II[II.ENTITY_NODE = 6] = "ENTITY_NODE", II[II.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", II[II.COMMENT_NODE = 8] = "COMMENT_NODE", II[II.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", II[II.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", II[II.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", II))(Lm || {});
    const Xm = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Hm = {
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
    let qm = null;

    function hm(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JI.mirror || JI.ownerDocument.mirror;
      II = function(II, JI, iI, pI) {
          var rI;
          iI.afterAppend && !qm && (qm = new WeakSet, setTimeout((() => {
            qm = null
          }), 0));
          if (!ym(II, JI)) {
            const mI = Km(JI, iI.mirror, pI);
            null == (rI = II.parentNode) || rI.replaceChild(mI, II), II = mI
          }
          switch (JI.RRNodeType) {
            case lr.Document:
              if (!cm(II, JI, iI.mirror, pI)) {
                const rI = pI.getMeta(JI);
                rI && (iI.mirror.removeNodeFromMap(II), II.close(), II.open(), iI.mirror.add(II, rI), null == qm || qm.add(II))
              }
              break;
            case lr.Element: {
              const rI = II,
                mI = JI;
              switch (mI.tagName) {
                case "IFRAME": {
                  const rI = II.contentDocument;
                  if (!rI) break;
                  hm(rI, JI.contentDocument, iI, pI);
                  break
                }
              }
              mI.shadowRoot && (rI.shadowRoot || rI.attachShadow({
                  mode: "open"
                }), Zm(rI.shadowRoot, mI.shadowRoot, iI, pI)),
                function(II, JI, iI) {
                  const pI = II.attributes,
                    rI = JI.attributes;
                  for (const EI in rI) {
                    const pI = rI[EI],
                      gI = iI.getMeta(JI);
                    if ((null == gI ? void 0 : gI.isSVG) && Xm[EI]) II.setAttributeNS(Xm[EI], EI, pI);
                    else if ("CANVAS" === JI.tagName && "rr_dataURL" === EI) {
                      const JI = document.createElement("img");
                      JI.src = pI, JI.onload = () => {
                        const iI = II.getContext("2d");
                        iI && iI.drawImage(JI, 0, 0, JI.width, JI.height)
                      }
                    } else {
                      if ("IFRAME" === JI.tagName && "srcdoc" === EI) continue;
                      try {
                        II.setAttribute(EI, pI)
                      } catch (mI) {
                        console.warn(mI)
                      }
                    }
                  }
                  for (const {
                      name: EI
                    }
                    of Array.from(pI)) EI in rI || II.removeAttribute(EI);
                  JI.scrollLeft && (II.scrollLeft = JI.scrollLeft), JI.scrollTop && (II.scrollTop = JI.scrollTop)
                }(rI, mI, pI);
              break
            }
          }
          return II
        }(II, JI, iI, pI), Zm(II, JI, iI, pI),
        function(II, JI, iI) {
          var pI;
          switch (JI.RRNodeType) {
            case lr.Document: {
              const II = JI.scrollData;
              II && iI.applyScroll(II, !0);
              break
            }
            case lr.Element: {
              const pI = II,
                mI = JI;
              switch (mI.scrollData && iI.applyScroll(mI.scrollData, !0), mI.inputData && iI.applyInput(mI.inputData), mI.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const JI = II,
                    iI = mI;
                  void 0 !== iI.paused && (iI.paused ? JI.pause() : JI.play()), void 0 !== iI.muted && (JI.muted = iI.muted), void 0 !== iI.volume && (JI.volume = iI.volume), void 0 !== iI.currentTime && (JI.currentTime = iI.currentTime), void 0 !== iI.playbackRate && (JI.playbackRate = iI.playbackRate), void 0 !== iI.loop && (JI.loop = iI.loop);
                  break
                }
                case "CANVAS": {
                  const rI = JI;
                  if (null !== rI.rr_dataURL) {
                    const II = document.createElement("img");
                    II.onload = () => {
                      const JI = pI.getContext("2d");
                      JI && JI.drawImage(II, 0, 0, II.width, II.height)
                    }, II.src = rI.rr_dataURL
                  }
                  rI.canvasMutations.forEach((JI => iI.applyCanvas(JI.event, JI.mutation, II)));
                  break
                }
                case "STYLE": {
                  const II = pI.sheet;
                  II && JI.rules.forEach((JI => iI.applyStyleSheetMutation(JI, II)));
                  break
                }
                case "DIALOG": {
                  const II = pI,
                    JI = mI,
                    iI = II.open,
                    EI = II.matches("dialog:modal"),
                    gI = JI.open,
                    wI = JI.isModal,
                    MI = EI !== wI,
                    uI = iI !== gI;
                  if ((MI || iI && uI) && II.close(), gI && (uI || MI)) try {
                    wI ? II.showModal() : II.show()
                  } catch (rI) {
                    console.warn(rI)
                  }
                  break
                }
              }
              break
            }
            case lr.Text:
            case lr.Comment:
            case lr.CDATA:
              II.textContent !== JI.data && (II.textContent = JI.data)
          }(null == qm ? void 0 : qm.has(II)) && (qm.delete(II), null == (pI = iI.afterAppend) || pI.call(iI, II, iI.mirror.getId(II)))
        }(II, JI, iI)
    }

    function Zm(II, JI, iI, pI) {
      const rI = Array.from(II.childNodes),
        mI = JI.childNodes;
      if (0 === rI.length && 0 === mI.length) return;
      let EI, gI, wI = 0,
        MI = rI.length - 1,
        uI = 0,
        xI = mI.length - 1,
        kI = rI[wI],
        eI = rI[MI],
        PI = mI[uI],
        DI = mI[xI];
      for (; wI <= MI && uI <= xI;)
        if (void 0 === kI) kI = rI[++wI];
        else if (void 0 === eI) eI = rI[--MI];
      else if (cm(kI, PI, iI.mirror, pI)) kI = rI[++wI], PI = mI[++uI];
      else if (cm(eI, DI, iI.mirror, pI)) eI = rI[--MI], DI = mI[--xI];
      else if (cm(kI, DI, iI.mirror, pI)) {
        try {
          II.insertBefore(kI, eI.nextSibling)
        } catch (HI) {
          console.warn(HI)
        }
        kI = rI[++wI], DI = mI[--xI]
      } else if (cm(eI, PI, iI.mirror, pI)) {
        try {
          II.insertBefore(eI, kI)
        } catch (HI) {
          console.warn(HI)
        }
        eI = rI[--MI], PI = mI[++uI]
      } else {
        if (!EI) {
          EI = {};
          for (let II = wI; II <= MI; II++) {
            const JI = rI[II];
            JI && iI.mirror.hasNode(JI) && (EI[iI.mirror.getId(JI)] = II)
          }
        }
        gI = EI[pI.getId(PI)];
        const JI = rI[gI];
        if (void 0 !== gI && JI && cm(JI, PI, iI.mirror, pI)) {
          try {
            II.insertBefore(JI, kI)
          } catch (HI) {
            console.warn(HI)
          }
          rI[gI] = void 0
        } else {
          const JI = Km(PI, iI.mirror, pI);
          "#document" === II.nodeName && kI && (JI.nodeType === JI.DOCUMENT_TYPE_NODE && kI.nodeType === kI.DOCUMENT_TYPE_NODE || JI.nodeType === JI.ELEMENT_NODE && kI.nodeType === kI.ELEMENT_NODE) && (II.removeChild(kI), iI.mirror.removeNodeFromMap(kI), kI = rI[++wI]);
          try {
            II.insertBefore(JI, kI || null)
          } catch (HI) {
            console.warn(HI)
          }
        }
        PI = mI[++uI]
      }
      if (wI > MI) {
        const JI = mI[xI + 1];
        let rI = null;
        for (JI && (rI = iI.mirror.YG(pI.getId(JI))); uI <= xI; ++uI) {
          const JI = Km(mI[uI], iI.mirror, pI);
          try {
            II.insertBefore(JI, rI)
          } catch (HI) {
            console.warn(HI)
          }
        }
      } else if (uI > xI)
        for (; wI <= MI; wI++) {
          const JI = rI[wI];
          if (JI && JI.parentNode === II) try {
            II.removeChild(JI), iI.mirror.removeNodeFromMap(JI)
          } catch (HI) {
            console.warn(HI)
          }
        }
      let LI = II.firstChild,
        XI = JI.firstChild;
      for (; null !== LI && null !== XI;) hm(LI, XI, iI, pI), LI = LI.nextSibling, XI = XI.nextSibling
    }

    function Km(II, JI, iI) {
      const pI = iI.getId(II),
        rI = iI.getMeta(II);
      let mI = null;
      if (pI > -1 && (mI = JI.YG(pI)), null !== mI && ym(mI, II)) return mI;
      switch (II.RRNodeType) {
        case lr.Document:
          mI = new Document;
          break;
        case lr.DocumentType:
          mI = document.implementation.createDocumentType(II.name, II.publicId, II.systemId);
          break;
        case lr.Element: {
          let JI = II.tagName.toLowerCase();
          JI = Hm[JI] || JI, mI = rI && "isSVG" in rI && (null == rI ? void 0 : rI.isSVG) ? document.createElementNS(Xm.svg, JI) : document.createElement(II.tagName);
          break
        }
        case lr.Text:
          mI = document.createTextNode(II.data);
          break;
        case lr.Comment:
          mI = document.createComment(II.data);
          break;
        case lr.CDATA:
          mI = document.createCDATASection(II.data)
      }
      rI && JI.add(mI, {
        ...rI
      });
      try {
        null == qm || qm.add(mI)
      } catch (EI) {}
      return mI
    }

    function ym(II, JI) {
      return II.nodeType === JI.nodeType && (II.nodeType !== II.ELEMENT_NODE || II.tagName.toUpperCase() === JI.tagName)
    }

    function cm(II, JI, iI, pI) {
      const rI = iI.getId(II),
        mI = pI.getId(JI);
      return -1 !== rI && rI === mI && ym(II, JI)
    }
    class nm extends rm {
      constructor(II) {
        super(), wp(this, "UNSERIALIZED_STARTING_ID", -2), wp(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), wp(this, "mirror", new tm), wp(this, "scrollData", null), II && (this.mirror = II)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(II, JI, iI) {
        return new nm
      }
      createDocumentType(II, JI, iI) {
        const pI = new Cm(II, JI, iI);
        return pI.ownerDocument = this, pI
      }
      createElement(II) {
        const JI = II.toUpperCase();
        let iI;
        switch (JI) {
          case "AUDIO":
          case "VIDEO":
            iI = new Nm(JI);
            break;
          case "IFRAME":
            iI = new Wm(JI, this.mirror);
            break;
          case "CANVAS":
            iI = new Vm(JI);
            break;
          case "STYLE":
            iI = new bm(JI);
            break;
          case "DIALOG":
            iI = new Am(JI);
            break;
          default:
            iI = new Fm(JI)
        }
        return iI.ownerDocument = this, iI
      }
      createComment(II) {
        const JI = new jm(II);
        return JI.ownerDocument = this, JI
      }
      createCDATASection(II) {
        const JI = new om(II);
        return JI.ownerDocument = this, JI
      }
      createTextNode(II) {
        const JI = new Gm(II);
        return JI.ownerDocument = this, JI
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Cm = mm;
    class Fm extends Em {
      constructor() {
        super(...arguments), wp(this, "inputData", null), wp(this, "scrollData", null)
      }
    }
    class Nm extends gm {}
    class Am extends wm {}
    class Vm extends Fm {
      constructor() {
        super(...arguments), wp(this, "rr_dataURL", null), wp(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class bm extends Fm {
      constructor() {
        super(...arguments), wp(this, "rules", [])
      }
    }
    class Wm extends Fm {
      constructor(II, JI) {
        super(II), wp(this, "contentDocument", new nm), this.contentDocument.mirror = JI
      }
    }
    const Gm = Mm,
      jm = um,
      om = xm;

    function fm(II, JI, iI, pI) {
      let rI;
      switch (II.nodeType) {
        case Lm.DOCUMENT_NODE:
          pI && "IFRAME" === pI.nodeName ? rI = pI.contentDocument : (rI = JI, rI.compatMode = II.compatMode);
          break;
        case Lm.DOCUMENT_TYPE_NODE: {
          const iI = II;
          rI = JI.createDocumentType(iI.name, iI.publicId, iI.systemId);
          break
        }
        case Lm.ELEMENT_NODE: {
          const iI = II,
            pI = (mI = iI) instanceof HTMLFormElement ? "FORM" : mI.tagName.toUpperCase();
          rI = JI.createElement(pI);
          const EI = rI;
          for (const {
              name: II,
              value: JI
            }
            of Array.from(iI.attributes)) EI.attributes[II] = JI;
          iI.scrollLeft && (EI.scrollLeft = iI.scrollLeft), iI.scrollTop && (EI.scrollTop = iI.scrollTop);
          break
        }
        case Lm.TEXT_NODE:
          rI = JI.createTextNode(II.textContent || "");
          break;
        case Lm.CDATA_SECTION_NODE:
          rI = JI.createCDATASection(II.data);
          break;
        case Lm.COMMENT_NODE:
          rI = JI.createComment(II.textContent || "");
          break;
        case Lm.DOCUMENT_FRAGMENT_NODE:
          rI = pI.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var mI;
      let EI = iI.getMeta(II);
      return JI instanceof nm && (EI || (EI = Sm(rI, JI.unserializedId), iI.add(II, EI)), JI.mirror.add(rI, {
        ...EI
      })), rI
    }

    function sm(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kp,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nm;
      return function II(pI, rI) {
        const mI = fm(pI, iI, JI, rI);
        if (null !== mI)
          if ("IFRAME" !== (null == rI ? void 0 : rI.nodeName) && pI.nodeType !== Lm.DOCUMENT_FRAGMENT_NODE && (null == rI || rI.appendChild(mI), mI.parentNode = rI, mI.parentElement = rI), "IFRAME" === pI.nodeName) {
            const JI = pI.contentDocument;
            JI && II(JI, mI)
          } else pI.nodeType !== Lm.DOCUMENT_NODE && pI.nodeType !== Lm.ELEMENT_NODE && pI.nodeType !== Lm.DOCUMENT_FRAGMENT_NODE || (pI.nodeType === Lm.ELEMENT_NODE && pI.shadowRoot && II(pI.shadowRoot, mI), pI.childNodes.forEach((JI => II(JI, mI))))
      }(II, null), iI
    }
    class tm {
      constructor() {
        wp(this, "idNodeMap", new Map), wp(this, "nodeMetaMap", new WeakMap)
      }
      getId(II) {
        var JI;
        if (!II) return -1;
        return (null == (JI = this.getMeta(II)) ? void 0 : JI.id) ?? -1
      }
      YG(II) {
        return this.idNodeMap.get(II) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(II) {
        return this.nodeMetaMap.get(II) || null
      }
      removeNodeFromMap(II) {
        const JI = this.getId(II);
        this.idNodeMap.delete(JI), II.childNodes && II.childNodes.forEach((II => this.removeNodeFromMap(II)))
      }
      has(II) {
        return this.idNodeMap.has(II)
      }
      hasNode(II) {
        return this.nodeMetaMap.has(II)
      }
      add(II, JI) {
        const iI = JI.id;
        this.idNodeMap.set(iI, II), this.nodeMetaMap.set(II, JI)
      }
      replace(II, JI) {
        const iI = this.YG(II);
        if (iI) {
          const II = this.nodeMetaMap.get(iI);
          II && this.nodeMetaMap.set(JI, II)
        }
        this.idNodeMap.set(II, JI)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Sm(II, JI) {
      switch (II.RRNodeType) {
        case lr.Document:
          return {
            id: JI, type: II.RRNodeType, childNodes: []
          };
        case lr.DocumentType: {
          const iI = II;
          return {
            id: JI,
            type: II.RRNodeType,
            name: iI.name,
            publicId: iI.publicId,
            systemId: iI.systemId
          }
        }
        case lr.Element:
          return {
            id: JI, type: II.RRNodeType, tagName: II.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case lr.Text:
        case lr.Comment:
          return {
            id: JI, type: II.RRNodeType, textContent: II.textContent || ""
          };
        case lr.CDATA:
          return {
            id: JI, type: II.RRNodeType, textContent: ""
          }
      }
    }
    const Tm = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      dm = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      am = {},
      Om = {};

    function Ym(II) {
      if (am[II]) return am[II];
      const JI = globalThis[II],
        iI = JI.prototype,
        pI = II in Tm ? Tm[II] : void 0,
        rI = Boolean(pI && pI.every((II => {
          var JI, pI;
          return Boolean(null == (pI = null == (JI = Object.getOwnPropertyDescriptor(iI, II)) ? void 0 : JI.get) ? void 0 : pI.toString().includes("[native code]"))
        }))),
        mI = II in dm ? dm[II] : void 0,
        EI = Boolean(mI && mI.every((II => {
          var JI;
          return "function" === typeof iI[II] && (null == (JI = iI[II]) ? void 0 : JI.toString().includes("[native code]"))
        })));
      if (rI && EI && !globalThis.Zone) return am[II] = JI.prototype, JI.prototype;
      try {
        const pI = document.createElement("iframe");
        pI.style.display = "none", document.body.appendChild(pI);
        const rI = pI.contentWindow;
        if (!rI) return JI.prototype;
        const mI = rI[II].prototype;
        if (!mI) return pI.remove(), iI;
        const EI = navigator.userAgent;
        return EI.includes("Safari") && !EI.includes("Chrome") ? (pI.classList.add("rr-block"), pI.setAttribute("__rrwebUntaintedMutationObserver", ""), Om[II] = () => pI.remove()) : pI.remove(), am[II] = mI
      } catch {
        return iI
      }
    }
    const Rm = {};

    function Qm(II, JI, iI) {
      var pI, rI;
      const mI = null == (pI = Rm[II]) ? void 0 : pI[iI];
      if (mI) return mI.call(JI);
      const EI = Ym(II),
        gI = null == (rI = Object.getOwnPropertyDescriptor(EI, iI)) ? void 0 : rI.get;
      return gI ? ((Rm[II] || (Rm[II] = {}))[iI] = gI, gI.call(JI)) : JI[iI]
    }
    const Um = {};

    function lm(II, JI, iI) {
      const pI = `${II}.${String(iI)}`;
      if (Um[pI]) return Um[pI].bind(JI);
      const rI = Ym(II)[iI];
      return "function" !== typeof rI ? JI[iI] : (Um[pI] = rI, rI.bind(JI))
    }

    function zm() {
      return [Ym("MutationObserver").constructor, Om.MutationObserver ?? (() => {})]
    }
    let Bm = Date.now;

    function IE(II, JI, iI) {
      try {
        if (!(JI in II)) return () => {};
        const pI = II[JI],
          rI = iI(pI);
        return "function" === typeof rI && (rI.prototype = rI.prototype || {}, Object.defineProperties(rI, {
          __rrweb_original__: {
            enumerable: !1,
            value: pI
          }
        })), II[JI] = rI, () => {
          II[JI] = pI
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Bm = () => (new Date).getTime());
    const JE = {
      ownerDocument: function(II) {
        return Qm("Node", II, "ownerDocument")
      },
      childNodes: function(II) {
        return Qm("Node", II, "childNodes")
      },
      parentNode: function(II) {
        return Qm("Node", II, "parentNode")
      },
      parentElement: function(II) {
        return Qm("Node", II, "parentElement")
      },
      textContent: function(II) {
        return Qm("Node", II, "textContent")
      },
      firstChild: function(II) {
        return Qm("Node", II, "firstChild")
      },
      lastChild: function(II) {
        return Qm("Node", II, "lastChild")
      },
      nextSibling: function(II) {
        return Qm("Node", II, "nextSibling")
      },
      previousSibling: function(II) {
        return Qm("Node", II, "previousSibling")
      },
      contains: function(II, JI) {
        return lm("Node", II, "contains")(JI)
      },
      getRootNode: function(II) {
        return lm("Node", II, "getRootNode")()
      },
      host: function(II) {
        return II && "host" in II ? Qm("ShadowRoot", II, "host") : null
      },
      styleSheets: function(II) {
        return II.styleSheets
      },
      shadowRoot: function(II) {
        return II && "shadowRoot" in II ? Qm("Element", II, "shadowRoot") : null
      },
      querySelector: function(II, JI) {
        return Qm("Element", II, "querySelector")(JI)
      },
      querySelectorAll: function(II, JI) {
        return Qm("Element", II, "querySelectorAll")(JI)
      },
      nowTimestamp: Bm,
      mutationObserverCtor: zm,
      patch: IE
    };

    function iE(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const pI = {
        capture: !0,
        passive: !0
      };
      return iI.addEventListener(II, JI, pI), () => iI.removeEventListener(II, JI, pI)
    }
    const pE = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let rE = {
      map: {},
      getId: () => (console.error(pE), -1),
      YG: () => (console.error(pE), null),
      removeNodeFromMap() {
        console.error(pE)
      },
      has: () => (console.error(pE), !1),
      reset() {
        console.error(pE)
      }
    };

    function mE(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        pI = null,
        rI = 0;
      return function() {
        for (var mI = arguments.length, EI = new Array(mI), gI = 0; gI < mI; gI++) EI[gI] = arguments[gI];
        const wI = Date.now();
        rI || !1 !== iI.leading || (rI = wI);
        const MI = JI - (wI - rI),
          uI = this;
        MI <= 0 || MI > JI ? (pI && (clearTimeout(pI), pI = null), rI = wI, II.apply(uI, EI)) : pI || !1 === iI.trailing || (pI = setTimeout((() => {
          rI = !1 === iI.leading ? 0 : Date.now(), pI = null, II.apply(uI, EI)
        }), MI))
      }
    }

    function EE(II, JI, iI, pI) {
      let rI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const mI = rI.Object.getOwnPropertyDescriptor(II, JI);
      return rI.Object.defineProperty(II, JI, pI ? iI : {
        set(II) {
          setTimeout((() => {
            iI.set.call(this, II)
          }), 0), mI && mI.set && mI.set.call(this, II)
        }
      }), () => EE(II, JI, mI || {}, !0)
    }

    function gE(II) {
      var JI, iI, pI, rI;
      const mI = II.document;
      return {
        left: mI.scrollingElement ? mI.scrollingElement.scrollLeft : void 0 !== II.pageXOffset ? II.pageXOffset : mI.documentElement.scrollLeft || (null == mI ? void 0 : mI.body) && (null == (JI = JE.parentElement(mI.body)) ? void 0 : JI.scrollLeft) || (null == (iI = null == mI ? void 0 : mI.body) ? void 0 : iI.scrollLeft) || 0,
        top: mI.scrollingElement ? mI.scrollingElement.scrollTop : void 0 !== II.pageYOffset ? II.pageYOffset : (null == mI ? void 0 : mI.documentElement.scrollTop) || (null == mI ? void 0 : mI.body) && (null == (pI = JE.parentElement(mI.body)) ? void 0 : pI.scrollTop) || (null == (rI = null == mI ? void 0 : mI.body) ? void 0 : rI.scrollTop) || 0
      }
    }

    function wE() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function ME() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function uE(II) {
      if (!II) return null;
      return II.nodeType === II.ELEMENT_NODE ? II : JE.parentElement(II)
    }

    function xE(II, JI, iI, pI) {
      if (!II) return !1;
      const rI = uE(II);
      if (!rI) return !1;
      try {
        if ("string" === typeof JI) {
          if (rI.classList.contains(JI)) return !0;
          if (pI && null !== rI.closest("." + JI)) return !0
        } else if (pJ(rI, JI, pI)) return !0
      } catch (mI) {}
      if (iI) {
        if (rI.matches(iI)) return !0;
        if (pI && null !== rI.closest(iI)) return !0
      }
      return !1
    }

    function kE(II, JI) {
      return -1 !== JI.getId(II)
    }

    function eE(II, JI, iI) {
      return !("TITLE" !== II.tagName || !iI.headTitleMutations) || -2 === JI.getId(II)
    }

    function PE(II, JI) {
      if (ZI(II)) return !1;
      const iI = JI.getId(II);
      if (!JI.has(iI)) return !0;
      const pI = JE.parentNode(II);
      return (!pI || pI.nodeType !== II.DOCUMENT_NODE) && (!pI || PE(pI, JI))
    }

    function DE(II) {
      return Boolean(II.changedTouches)
    }

    function LE() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in II && !II.NodeList.prototype.forEach && (II.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in II && !II.DOMTokenList.prototype.forEach && (II.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function XE(II) {
      const JI = {},
        iI = (II, iI) => {
          const pI = {
            value: II,
            parent: iI,
            children: []
          };
          return JI[II.node.id] = pI, pI
        },
        pI = [];
      for (const rI of II) {
        const {
          nextId: II,
          parentId: mI
        } = rI;
        if (II && II in JI) {
          const mI = JI[II];
          if (mI.parent) {
            const II = mI.parent.children.indexOf(mI);
            mI.parent.children.splice(II, 0, iI(rI, mI.parent))
          } else {
            const II = pI.indexOf(mI);
            pI.splice(II, 0, iI(rI, null))
          }
        } else if (mI in JI) {
          const II = JI[mI];
          II.children.push(iI(rI, II))
        } else pI.push(iI(rI, null))
      }
      return pI
    }

    function HE(II, JI) {
      JI(II.value);
      for (let iI = II.children.length - 1; iI >= 0; iI--) HE(II.children[iI], JI)
    }

    function qE(II, JI) {
      return Boolean("IFRAME" === II.nodeName && JI.getMeta(II))
    }

    function hE(II, JI) {
      return Boolean("LINK" === II.nodeName && II.nodeType === II.ELEMENT_NODE && II.getAttribute && "stylesheet" === II.getAttribute("rel") && JI.getMeta(II))
    }

    function ZE(II, JI) {
      var iI, pI;
      const rI = null == (pI = null == (iI = II.ownerDocument) ? void 0 : iI.defaultView) ? void 0 : pI.frameElement;
      if (!rI || rI === JI) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const mI = rI.getBoundingClientRect(),
        EI = ZE(rI, JI),
        gI = mI.height / rI.clientHeight;
      return {
        x: mI.x * EI.relativeScale + EI.x,
        y: mI.y * EI.relativeScale + EI.y,
        relativeScale: gI,
        absoluteScale: EI.absoluteScale * gI
      }
    }

    function KE(II) {
      return !!II && (II instanceof pm && "shadowRoot" in II ? Boolean(II.shadowRoot) : Boolean(JE.shadowRoot(II)))
    }

    function yE(II, JI) {
      const iI = null == II ? void 0 : II[JI[0]];
      return iI ? 1 === JI.length ? iI : yE(iI.cssRules, JI.slice(1)) : null
    }

    function cE(II) {
      const JI = [...II],
        iI = JI.pop();
      return {
        positions: JI,
        index: iI
      }
    }

    function nE(II) {
      const JI = new Set,
        iI = [];
      for (let pI = II.length; pI--;) {
        const rI = II[pI];
        JI.has(rI.id) || (iI.push(rI), JI.add(rI.id))
      }
      return iI
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (rE = new Proxy(rE, {
      get: (II, JI, iI) => ("map" === JI && console.error(pE), Reflect.get(II, JI, iI))
    }));
    class CE {
      constructor() {
        mI(this, "id", 1), mI(this, "styleIDMap", new WeakMap), mI(this, "idStyleMap", new Map)
      }
      getId(II) {
        return this.styleIDMap.get(II) ?? -1
      }
      has(II) {
        return this.styleIDMap.has(II)
      }
      add(II, JI) {
        if (this.has(II)) return this.getId(II);
        let iI;
        return iI = void 0 === JI ? this.id++ : JI, this.styleIDMap.set(II, iI), this.idStyleMap.set(iI, II), iI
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

    function FE(II) {
      var JI;
      let iI = null;
      return "getRootNode" in II && (null == (JI = JE.getRootNode(II)) ? void 0 : JI.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && JE.host(JE.getRootNode(II)) && (iI = JE.host(JE.getRootNode(II))), iI
    }

    function NE(II) {
      let JI, iI = II;
      for (; JI = FE(iI);) iI = JI;
      return iI
    }

    function AE(II) {
      const JI = JE.ownerDocument(II);
      if (!JI) return !1;
      const iI = NE(II);
      return JE.contains(JI, iI)
    }

    function VE(II) {
      const JI = JE.ownerDocument(II);
      return !!JI && (JE.contains(JI, II) || AE(II))
    }
    Symbol.toStringTag;
    var bE = (II => (II[II.DomContentLoaded = 0] = "DomContentLoaded", II[II.Load = 1] = "Load", II[II.FullSnapshot = 2] = "FullSnapshot", II[II.IncrementalSnapshot = 3] = "IncrementalSnapshot", II[II.Meta = 4] = "Meta", II[II.Custom = 5] = "Custom", II[II.Plugin = 6] = "Plugin", II[II.Asset = 7] = "Asset", II))(bE || {}),
      WE = (II => (II[II.Mutation = 0] = "Mutation", II[II.MouseMove = 1] = "MouseMove", II[II.MouseInteraction = 2] = "MouseInteraction", II[II.Scroll = 3] = "Scroll", II[II.ViewportResize = 4] = "ViewportResize", II[II.Input = 5] = "Input", II[II.TouchMove = 6] = "TouchMove", II[II.MediaInteraction = 7] = "MediaInteraction", II[II.StyleSheetRule = 8] = "StyleSheetRule", II[II.CanvasMutation = 9] = "CanvasMutation", II[II.Font = 10] = "Font", II[II.Log = 11] = "Log", II[II.Drag = 12] = "Drag", II[II.StyleDeclaration = 13] = "StyleDeclaration", II[II.Selection = 14] = "Selection", II[II.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", II[II.CustomElement = 16] = "CustomElement", II))(WE || {}),
      GE = (II => (II[II.MouseUp = 0] = "MouseUp", II[II.MouseDown = 1] = "MouseDown", II[II.Click = 2] = "Click", II[II.ContextMenu = 3] = "ContextMenu", II[II.DblClick = 4] = "DblClick", II[II.Focus = 5] = "Focus", II[II.Blur = 6] = "Blur", II[II.TouchStart = 7] = "TouchStart", II[II.TouchMove_Departed = 8] = "TouchMove_Departed", II[II.TouchEnd = 9] = "TouchEnd", II[II.TouchCancel = 10] = "TouchCancel", II))(GE || {}),
      jE = (II => (II[II.Mouse = 0] = "Mouse", II[II.Pen = 1] = "Pen", II[II.Touch = 2] = "Touch", II))(jE || {}),
      oE = (II => (II[II["2D"] = 0] = "2D", II[II.WebGL = 1] = "WebGL", II[II.WebGL2 = 2] = "WebGL2", II))(oE || {}),
      fE = (II => (II[II.Play = 0] = "Play", II[II.Pause = 1] = "Pause", II[II.Seeked = 2] = "Seeked", II[II.VolumeChange = 3] = "VolumeChange", II[II.RateChange = 4] = "RateChange", II))(fE || {}),
      sE = (II => (II.Start = "start", II.Pause = "pause", II.Resume = "resume", II.Resize = "resize", II.Finish = "finish", II.FullsnapshotRebuilded = "fullsnapshot-rebuilded", II.LoadStylesheetStart = "load-stylesheet-start", II.LoadStylesheetEnd = "load-stylesheet-end", II.SkipStart = "skip-start", II.SkipEnd = "skip-end", II.MouseInteraction = "mouse-interaction", II.EventCast = "event-cast", II.CustomEvent = "custom-event", II.Flush = "flush", II.StateChange = "state-change", II.PlayBack = "play-back", II.Destroy = "destroy", II))(sE || {}),
      tE = (II => (II[II.Document = 0] = "Document", II[II.DocumentType = 1] = "DocumentType", II[II.Element = 2] = "Element", II[II.Text = 3] = "Text", II[II.CDATA = 4] = "CDATA", II[II.Comment = 5] = "Comment", II))(tE || {});
    const SE = (II, JI) => `${II}@${JI}`;
    class TE {
      constructor() {
        mI(this, "frozen", !1), mI(this, "locked", !1), mI(this, "texts", []), mI(this, "attributes", []), mI(this, "attributeMap", new WeakMap), mI(this, "removes", []), mI(this, "mapRemoves", []), mI(this, "movedMap", {}), mI(this, "addedSet", new Set), mI(this, "movedSet", new Set), mI(this, "droppedSet", new Set), mI(this, "removesSubTreeCache", new Set), mI(this, "mutationCb"), mI(this, "blockClass"), mI(this, "blockSelector"), mI(this, "maskTextClass"), mI(this, "maskTextSelector"), mI(this, "inlineStylesheet"), mI(this, "maskInputOptions"), mI(this, "maskTextFn"), mI(this, "maskInputFn"), mI(this, "keepIframeSrcFn"), mI(this, "recordCanvas"), mI(this, "inlineImages"), mI(this, "slimDOMOptions"), mI(this, "dataURLOptions"), mI(this, "doc"), mI(this, "mirror"), mI(this, "iframeManager"), mI(this, "stylesheetManager"), mI(this, "shadowDomManager"), mI(this, "canvasManager"), mI(this, "processedNodeManager"), mI(this, "unattachedDoc"), mI(this, "processMutations", (II => {
          II.forEach(this.processMutation), this.emit()
        })), mI(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const II = [],
            JI = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const xI of this.movedSet) {
            const II = JE.parentNode(xI);
            this.removesSubTreeCache.has(II) && !this.movedSet.has(II) || this.addedSet.add(xI)
          }
          let iI = null,
            pI = null,
            rI = -1,
            mI = null,
            EI = !1;
          const gI = new Set,
            wI = this.addedSet.values();
          let MI = wI.next();
          for (; this.addedSet.size;) {
            if (null !== iI && this.addedSet.has(JE.previousSibling(iI))) mI = iI, iI = JE.previousSibling(iI);
            else {
              for (this.addedSet.has(MI.value) || (MI = wI.next()), iI = MI.value; pI = JE.parentNode(iI), this.addedSet.has(pI);) iI = pI;
              if (gI.has(pI)) pI = null;
              else if (pI) {
                if (VE(pI) ? (EI = aE(this.droppedSet, pI) || this.removesSubTreeCache.has(pI), EI && aE(this.movedSet, iI) && (EI = !1)) : EI = !0, this.addedSet.has(JE.lastChild(pI))) iI = JE.lastChild(pI), mI = null;
                else
                  for (; mI = JE.nextSibling(iI), this.addedSet.has(mI);) iI = mI;
                if (rI = ZI(pI) ? this.mirror.getId(FE(iI)) : this.mirror.getId(pI), -1 === rI && pI.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const II = JE.host(pI);
                  rI = this.mirror.getId(II)
                }
              }
            }
            if (this.addedSet.delete(iI), !pI || -1 === rI) {
              gI.add(iI);
              continue
            }
            if (EI) {
              this.droppedSet.add(iI);
              continue
            }
            let uI = !1;
            if (iI.nodeType === Node.TEXT_NODE) {
              const II = pI.tagName;
              if ("TEXTAREA" === II) continue;
              "STYLE" === II && JI.has(rI) && (uI = !0)
            }
            let xI = mI ? this.mirror.getId(mI) : null;
            for (; - 2 === xI;) mI = mI && JE.nextSibling(mI), xI = mI && this.mirror.getId(mI);
            if (-1 === xI) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", mI), iI = null;
              continue
            }
            const kI = wJ(iI, {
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
                qE(II, this.mirror) && this.iframeManager.addIframe(II), hE(II, this.mirror) && this.stylesheetManager.trackLinkElement(II), KE(iI) && this.shadowDomManager.addShadowRoot(JE.shadowRoot(iI), this.doc)
              },
              onIframeLoad: (II, JI) => {
                this.iframeManager.attachIframe(II, JI), this.shadowDomManager.observeAttachShadow(II)
              },
              onStylesheetLoad: (II, JI) => {
                this.stylesheetManager.attachLinkElement(II, JI)
              },
              cssCaptured: uI
            });
            kI && (II.push({
              parentId: rI,
              nextId: xI,
              node: kI
            }), JI.add(kI.id))
          }
          const uI = {
            texts: this.texts.map((II => {
              const JI = II.node,
                iI = JE.parentNode(JI);
              return iI && "TEXTAREA" === iI.tagName && this.genTextAreaValueMutation(iI), {
                id: this.mirror.getId(JI),
                value: II.value
              }
            })).filter((II => !JI.has(II.id))).filter((II => this.mirror.has(II.id))),
            attributes: this.attributes.map((II => {
              const {
                attributes: JI
              } = II;
              if ("string" === typeof JI.style) {
                const iI = JSON.stringify(II.styleDiff),
                  pI = JSON.stringify(II._unchangedStyles);
                iI.length < JI.style.length && (iI + pI).split("var(").length === JI.style.split("var(").length && (JI.style = II.styleDiff)
              }
              return {
                id: this.mirror.getId(II.node),
                attributes: JI
              }
            })).filter((II => !JI.has(II.id))).filter((II => this.mirror.has(II.id))),
            removes: this.removes,
            adds: II
          };
          (uI.texts.length || uI.attributes.length || uI.removes.length || uI.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(uI))
        })), mI(this, "genTextAreaValueMutation", (II => {
          let JI = this.attributeMap.get(II);
          JI || (JI = {
            node: II,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(JI), this.attributeMap.set(II, JI));
          const iI = Array.from(JE.childNodes(II), (II => JE.textContent(II) || "")).join("");
          JI.attributes.value = FI({
            element: II,
            maskInputOptions: this.maskInputOptions,
            tagName: II.tagName,
            type: VI(II),
            value: iI,
            maskInputFn: this.maskInputFn
          })
        })), mI(this, "processMutation", (II => {
          if (!eE(II.target, this.mirror, this.slimDOMOptions)) switch (II.type) {
            case "characterData": {
              const JI = JE.textContent(II.target);
              xE(II.target, this.blockClass, this.blockSelector, !1) || JI === II.oldValue || this.texts.push({
                value: rJ(II.target, this.maskTextClass, this.maskTextSelector, !0) && JI ? this.maskTextFn ? this.maskTextFn(JI, uE(II.target)) : JI.replace(/[\S]/g, "*") : JI,
                node: II.target
              });
              break
            }
            case "attributes": {
              const iI = II.target,
                pI = NI(iI.tagName);
              let rI = II.attributeName,
                mI = II.target.getAttribute(rI);
              if ("value" === rI) {
                const II = VI(iI);
                mI = FI({
                  element: iI,
                  maskInputOptions: this.maskInputOptions,
                  tagName: iI.tagName,
                  type: II,
                  value: mI,
                  maskInputFn: this.maskInputFn
                })
              }
              if (xE(II.target, this.blockClass, this.blockSelector, !1) || mI === II.oldValue) return;
              let EI = this.attributeMap.get(II.target);
              if ("iframe" === pI && "src" === rI && !this.keepIframeSrcFn(mI)) {
                if (iI.contentDocument) return;
                rI = "rr_src"
              }
              if (EI || (EI = {
                  node: II.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(EI), this.attributeMap.set(II.target, EI)), "type" === rI && "input" === pI && "password" === (II.oldValue || "").toLowerCase() && iI.setAttribute("data-rr-is-password", "true"), !iJ(pI, rI))
                if (EI.attributes[rI] = JJ(this.doc, pI, NI(rI), mI), "style" === rI) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (JI) {
                    this.unattachedDoc = this.doc
                  }
                  const pI = this.unattachedDoc.createElement("span");
                  II.oldValue && pI.setAttribute("style", II.oldValue);
                  for (const II of Array.from(iI.style)) {
                    const JI = iI.style.getPropertyValue(II),
                      rI = iI.style.getPropertyPriority(II);
                    JI !== pI.style.getPropertyValue(II) || rI !== pI.style.getPropertyPriority(II) ? EI.styleDiff[II] = "" === rI ? JI : [JI, rI] : EI._unchangedStyles[II] = [JI, rI]
                  }
                  for (const II of Array.from(pI.style)) "" === iI.style.getPropertyValue(II) && (EI.styleDiff[II] = !1)
                } else "open" === rI && "DIALOG" === iI.tagName && (iI.matches("dialog:modal") ? EI.attributes.rr_open_mode = "modal" : EI.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (xE(II.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === II.target.tagName) return void this.genTextAreaValueMutation(II.target);
              II.addedNodes.forEach((JI => this.genAdds(JI, II.target))), II.removedNodes.forEach((JI => {
                const iI = this.mirror.getId(JI),
                  pI = ZI(II.target) ? this.mirror.getId(JE.host(II.target)) : this.mirror.getId(II.target);
                xE(II.target, this.blockClass, this.blockSelector, !1) || eE(JI, this.mirror, this.slimDOMOptions) || !kE(JI, this.mirror) || (this.addedSet.has(JI) ? (dE(this.addedSet, JI), this.droppedSet.add(JI)) : this.addedSet.has(II.target) && -1 === iI || PE(II.target, this.mirror) || (this.movedSet.has(JI) && this.movedMap[SE(iI, pI)] ? dE(this.movedSet, JI) : (this.removes.push({
                  parentId: pI,
                  id: iI,
                  isShadow: !(!ZI(II.target) || !KI(II.target)) || void 0
                }), function(II, JI) {
                  const iI = [II];
                  for (; iI.length;) {
                    const II = iI.pop();
                    JI.has(II) || (JI.add(II), JE.childNodes(II).forEach((II => iI.push(II))))
                  }
                }(JI, this.removesSubTreeCache))), this.mapRemoves.push(JI))
              }))
          }
        })), mI(this, "genAdds", ((II, JI) => {
          if (!this.processedNodeManager.inOtherBuffer(II, this) && !this.addedSet.has(II) && !this.movedSet.has(II)) {
            if (this.mirror.hasNode(II)) {
              if (eE(II, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(II);
              let iI = null;
              JI && this.mirror.hasNode(JI) && (iI = this.mirror.getId(JI)), iI && -1 !== iI && (this.movedMap[SE(this.mirror.getId(II), iI)] = !0)
            } else this.addedSet.add(II), this.droppedSet.delete(II);
            xE(II, this.blockClass, this.blockSelector, !1) || (JE.childNodes(II).forEach((II => this.genAdds(II))), KE(II) && JE.childNodes(JE.shadowRoot(II)).forEach((JI => {
              this.processedNodeManager.add(JI, this), this.genAdds(JI, II)
            })))
          }
        }))
      }
      init(II) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JI => {
          this[JI] = II[JI]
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

    function dE(II, JI) {
      II.delete(JI), JE.childNodes(JI).forEach((JI => dE(II, JI)))
    }

    function aE(II, JI) {
      return 0 !== II.size && OE(II, JI)
    }

    function OE(II, JI) {
      if (II.has(JI)) return !0;
      const iI = JE.parentNode(JI);
      return !!iI && OE(II, iI)
    }
    let YE;
    const RE = II => {
        if (!YE) return II;
        return function() {
          try {
            return II(...arguments)
          } catch (JI) {
            if (YE && !0 === YE(JI)) return;
            throw JI
          }
        }
      },
      QE = [];

    function UE(II) {
      try {
        if ("composedPath" in II) {
          const JI = II.composedPath();
          if (JI.length) return JI[0]
        } else if ("path" in II && II.path.length) return II.path[0]
      } catch {}
      return II && II.target
    }

    function lE(II, JI) {
      const iI = new TE;
      QE.push(iI), iI.init(II);
      const [pI, rI] = zm(), mI = new pI(RE(iI.processMutations.bind(iI)));
      return mI.observe(JI, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [mI, rI]
    }

    function vE(II) {
      let {
        mouseInteractionCb: JI,
        doc: iI,
        mirror: pI,
        blockClass: rI,
        blockSelector: mI,
        sampling: EI
      } = II;
      if (!1 === EI.mouseInteraction) return () => {};
      const gI = !0 === EI.mouseInteraction || void 0 === EI.mouseInteraction ? {} : EI.mouseInteraction,
        wI = [];
      let MI = null;
      return Object.keys(GE).filter((II => Number.isNaN(Number(II)) && !II.endsWith("_Departed") && !1 !== gI[II])).forEach((II => {
        let EI = NI(II);
        const gI = (II => iI => {
          const EI = UE(iI);
          if (xE(EI, rI, mI, !0)) return;
          let gI = null,
            wI = II;
          if ("pointerType" in iI) {
            switch (iI.pointerType) {
              case "mouse":
                gI = jE.Mouse;
                break;
              case "touch":
                gI = jE.Touch;
                break;
              case "pen":
                gI = jE.Pen
            }
            gI === jE.Touch ? GE[II] === GE.MouseDown ? wI = "TouchStart" : GE[II] === GE.MouseUp && (wI = "TouchEnd") : jE.Pen
          } else DE(iI) && (gI = jE.Touch);
          null !== gI ? (MI = gI, (wI.startsWith("Touch") && gI === jE.Touch || wI.startsWith("Mouse") && gI === jE.Mouse) && (gI = null)) : GE[II] === GE.Click && (gI = MI, MI = null);
          const uI = DE(iI) ? iI.changedTouches[0] : iI;
          if (!uI) return;
          const xI = pI.getId(EI),
            {
              clientX: kI,
              clientY: eI
            } = uI;
          RE(JI)({
            type: GE[wI],
            id: xI,
            x: kI,
            y: eI,
            ...null !== gI && {
              pointerType: gI
            }
          })
        })(II);
        if (window.PointerEvent) switch (GE[II]) {
          case GE.MouseDown:
          case GE.MouseUp:
            EI = EI.replace("mouse", "pointer");
            break;
          case GE.TouchStart:
          case GE.TouchEnd:
            return
        }
        wI.push(iE(EI, gI, iI))
      })), RE((() => {
        wI.forEach((II => II()))
      }))
    }

    function zE(II) {
      let {
        scrollCb: JI,
        doc: iI,
        mirror: pI,
        blockClass: rI,
        blockSelector: mI,
        sampling: EI
      } = II;
      const gI = RE(mE(RE((II => {
        const EI = UE(II);
        if (!EI || xE(EI, rI, mI, !0)) return;
        const gI = pI.getId(EI);
        if (EI === iI && iI.defaultView) {
          const II = gE(iI.defaultView);
          JI({
            id: gI,
            x: II.left,
            y: II.top
          })
        } else JI({
          id: gI,
          x: EI.scrollLeft,
          y: EI.scrollTop
        })
      })), EI.scroll || 100));
      return iE("scroll", gI, iI)
    }
    const BE = ["INPUT", "TEXTAREA", "SELECT"],
      Ig = new WeakMap;

    function Jg(II) {
      return function II(JI, iI) {
        if (mg("CSSGroupingRule") && JI.parentRule instanceof CSSGroupingRule || mg("CSSMediaRule") && JI.parentRule instanceof CSSMediaRule || mg("CSSSupportsRule") && JI.parentRule instanceof CSSSupportsRule || mg("CSSConditionRule") && JI.parentRule instanceof CSSConditionRule) {
          const pI = Array.from(JI.parentRule.cssRules).indexOf(JI);
          return iI.unshift(pI), II(JI.parentRule, iI)
        }
        if (JI.parentStyleSheet) {
          const II = Array.from(JI.parentStyleSheet.cssRules).indexOf(JI);
          iI.unshift(II)
        }
        return iI
      }(II, [])
    }

    function ig(II, JI, iI) {
      let pI, rI;
      return II ? (II.ownerNode ? pI = JI.getId(II.ownerNode) : rI = iI.getId(II), {
        styleId: rI,
        id: pI
      }) : {}
    }

    function pg(II, JI) {
      let {
        mirror: iI,
        stylesheetManager: pI
      } = II;
      var rI, mI, EI;
      let gI = null;
      gI = "#document" === JI.nodeName ? iI.getId(JI) : iI.getId(JE.host(JI));
      const wI = "#document" === JI.nodeName ? null == (rI = JI.defaultView) ? void 0 : rI.Document : null == (EI = null == (mI = JI.ownerDocument) ? void 0 : mI.defaultView) ? void 0 : EI.ShadowRoot,
        MI = (null == wI ? void 0 : wI.prototype) ? Object.getOwnPropertyDescriptor(null == wI ? void 0 : wI.prototype, "adoptedStyleSheets") : void 0;
      return null !== gI && -1 !== gI && wI && MI ? (Object.defineProperty(JI, "adoptedStyleSheets", {
        configurable: MI.configurable,
        enumerable: MI.enumerable,
        get() {
          var II;
          return null == (II = MI.get) ? void 0 : II.call(this)
        },
        set(II) {
          var JI;
          const iI = null == (JI = MI.set) ? void 0 : JI.call(this, II);
          if (null !== gI && -1 !== gI) try {
            pI.adoptStyleSheets(II, gI)
          } catch (rI) {}
          return iI
        }
      }), RE((() => {
        Object.defineProperty(JI, "adoptedStyleSheets", {
          configurable: MI.configurable,
          enumerable: MI.enumerable,
          get: MI.get,
          set: MI.set
        })
      }))) : () => {}
    }

    function rg(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const iI = II.doc.defaultView;
      if (!iI) return () => {};
      let pI;
      ! function(II, JI) {
        const {
          mutationCb: iI,
          mousemoveCb: pI,
          mouseInteractionCb: rI,
          scrollCb: mI,
          viewportResizeCb: EI,
          inputCb: gI,
          mediaInteractionCb: wI,
          styleSheetRuleCb: MI,
          styleDeclarationCb: uI,
          canvasMutationCb: xI,
          fontCb: kI,
          selectionCb: eI,
          customElementCb: PI
        } = II;
        II.mutationCb = function() {
          JI.mutation && JI.mutation(...arguments), iI(...arguments)
        }, II.mousemoveCb = function() {
          JI.mousemove && JI.mousemove(...arguments), pI(...arguments)
        }, II.mouseInteractionCb = function() {
          JI.mouseInteraction && JI.mouseInteraction(...arguments), rI(...arguments)
        }, II.scrollCb = function() {
          JI.scroll && JI.scroll(...arguments), mI(...arguments)
        }, II.viewportResizeCb = function() {
          JI.viewportResize && JI.viewportResize(...arguments), EI(...arguments)
        }, II.inputCb = function() {
          JI.input && JI.input(...arguments), gI(...arguments)
        }, II.mediaInteractionCb = function() {
          JI.mediaInteaction && JI.mediaInteaction(...arguments), wI(...arguments)
        }, II.styleSheetRuleCb = function() {
          JI.styleSheetRule && JI.styleSheetRule(...arguments), MI(...arguments)
        }, II.styleDeclarationCb = function() {
          JI.styleDeclaration && JI.styleDeclaration(...arguments), uI(...arguments)
        }, II.canvasMutationCb = function() {
          JI.canvasMutation && JI.canvasMutation(...arguments), xI(...arguments)
        }, II.fontCb = function() {
          JI.font && JI.font(...arguments), kI(...arguments)
        }, II.selectionCb = function() {
          JI.selection && JI.selection(...arguments), eI(...arguments)
        }, II.customElementCb = function() {
          JI.customElement && JI.customElement(...arguments), PI(...arguments)
        }
      }(II, JI);
      let rI = () => {};
      II.recordDOM && ([pI, rI] = lE(II, II.doc));
      const mI = function(II) {
          let {
            mousemoveCb: JI,
            sampling: iI,
            doc: pI,
            mirror: rI
          } = II;
          if (!1 === iI.mousemove) return () => {};
          const mI = "number" === typeof iI.mousemove ? iI.mousemove : 50,
            EI = "number" === typeof iI.mousemoveCallback ? iI.mousemoveCallback : 500;
          let gI, wI = [];
          const MI = mE(RE((II => {
              const iI = Date.now() - gI;
              JI(wI.map((II => (II.timeOffset -= iI, II))), II), wI = [], gI = null
            })), EI),
            uI = RE(mE(RE((II => {
              const JI = UE(II),
                {
                  clientX: iI,
                  clientY: pI
                } = DE(II) ? II.changedTouches[0] : II;
              gI || (gI = Bm()), wI.push({
                x: iI,
                y: pI,
                id: rI.getId(JI),
                timeOffset: Bm() - gI
              }), MI("undefined" !== typeof DragEvent && II instanceof DragEvent ? WE.Drag : II instanceof MouseEvent ? WE.MouseMove : WE.TouchMove)
            })), mI, {
              trailing: !1
            })),
            xI = [iE("mousemove", uI, pI), iE("touchmove", uI, pI), iE("drag", uI, pI)];
          return RE((() => {
            xI.forEach((II => II()))
          }))
        }(II),
        EI = vE(II),
        gI = zE(II),
        wI = function(II, JI) {
          let {
            viewportResizeCb: iI
          } = II, {
            win: pI
          } = JI, rI = -1, mI = -1;
          return iE("resize", RE(mE(RE((() => {
            const II = wE(),
              JI = ME();
            rI === II && mI === JI || (iI({
              width: Number(JI),
              height: Number(II)
            }), rI = II, mI = JI)
          })), 200)), pI)
        }(II, {
          win: iI
        }),
        MI = function(II) {
          let {
            inputCb: JI,
            doc: iI,
            mirror: pI,
            blockClass: rI,
            blockSelector: mI,
            ignoreClass: EI,
            ignoreSelector: gI,
            maskInputOptions: wI,
            maskInputFn: MI,
            sampling: uI,
            userTriggeredOnInput: xI
          } = II;

          function kI(II) {
            let JI = UE(II);
            const pI = II.isTrusted,
              uI = JI && JI.tagName;
            if (JI && "OPTION" === uI && (JI = JE.parentElement(JI)), !JI || !uI || BE.indexOf(uI) < 0 || xE(JI, rI, mI, !0)) return;
            if (JI.classList.contains(EI) || gI && JI.matches(gI)) return;
            let kI = JI.value,
              PI = !1;
            const DI = VI(JI) || "";
            "radio" === DI || "checkbox" === DI ? PI = JI.checked : (wI[uI.toLowerCase()] || wI[DI]) && (kI = FI({
              element: JI,
              maskInputOptions: wI,
              tagName: uI,
              type: DI,
              value: kI,
              maskInputFn: MI
            })), eI(JI, xI ? {
              text: kI,
              isChecked: PI,
              userTriggered: pI
            } : {
              text: kI,
              isChecked: PI
            });
            const LI = JI.name;
            "radio" === DI && LI && PI && iI.querySelectorAll(`input[type="radio"][name="${LI}"]`).forEach((II => {
              if (II !== JI) {
                const JI = II.value;
                eI(II, xI ? {
                  text: JI,
                  isChecked: !PI,
                  userTriggered: !1
                } : {
                  text: JI,
                  isChecked: !PI
                })
              }
            }))
          }

          function eI(II, iI) {
            const rI = Ig.get(II);
            if (!rI || rI.text !== iI.text || rI.isChecked !== iI.isChecked) {
              Ig.set(II, iI);
              const rI = pI.getId(II);
              RE(JI)({
                ...iI,
                id: rI
              })
            }
          }
          const PI = ("last" === uI.input ? ["change"] : ["input", "change"]).map((II => iE(II, RE(kI), iI))),
            DI = iI.defaultView;
          if (!DI) return () => {
            PI.forEach((II => II()))
          };
          const LI = DI.Object.getOwnPropertyDescriptor(DI.HTMLInputElement.prototype, "value"),
            XI = [
              [DI.HTMLInputElement.prototype, "value"],
              [DI.HTMLInputElement.prototype, "checked"],
              [DI.HTMLSelectElement.prototype, "value"],
              [DI.HTMLTextAreaElement.prototype, "value"],
              [DI.HTMLSelectElement.prototype, "selectedIndex"],
              [DI.HTMLOptionElement.prototype, "selected"]
            ];
          return LI && LI.set && PI.push(...XI.map((II => EE(II[0], II[1], {
            set() {
              RE(kI)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, DI)))), RE((() => {
            PI.forEach((II => II()))
          }))
        }(II),
        uI = function(II) {
          let {
            mediaInteractionCb: JI,
            blockClass: iI,
            blockSelector: pI,
            mirror: rI,
            sampling: mI,
            doc: EI
          } = II;
          const gI = RE((II => mE(RE((mI => {
              const EI = UE(mI);
              if (!EI || xE(EI, iI, pI, !0)) return;
              const {
                currentTime: gI,
                volume: wI,
                muted: MI,
                playbackRate: uI,
                loop: xI
              } = EI;
              JI({
                type: II,
                id: rI.getId(EI),
                currentTime: gI,
                volume: wI,
                muted: MI,
                playbackRate: uI,
                loop: xI
              })
            })), mI.media || 500))),
            wI = [iE("play", gI(fE.Play), EI), iE("pause", gI(fE.Pause), EI), iE("seeked", gI(fE.Seeked), EI), iE("volumechange", gI(fE.VolumeChange), EI), iE("ratechange", gI(fE.RateChange), EI)];
          return RE((() => {
            wI.forEach((II => II()))
          }))
        }(II);
      let xI = () => {},
        kI = () => {},
        eI = () => {},
        PI = () => {};
      II.recordDOM && (xI = function(II, JI) {
        let {
          styleSheetRuleCb: iI,
          mirror: pI,
          stylesheetManager: rI
        } = II, {
          win: mI
        } = JI;
        if (!mI.CSSStyleSheet || !mI.CSSStyleSheet.prototype) return () => {};
        const EI = mI.CSSStyleSheet.prototype.insertRule;
        mI.CSSStyleSheet.prototype.insertRule = new Proxy(EI, {
          apply: RE(((II, JI, mI) => {
            const [EI, gI] = mI, {
              id: wI,
              styleId: MI
            } = ig(JI, pI, rI.styleMirror);
            return (wI && -1 !== wI || MI && -1 !== MI) && iI({
              id: wI,
              styleId: MI,
              adds: [{
                rule: EI,
                index: gI
              }]
            }), II.apply(JI, mI)
          }))
        }), mI.CSSStyleSheet.prototype.addRule = function(II, JI) {
          let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const pI = `${II} { ${JI} }`;
          return mI.CSSStyleSheet.prototype.insertRule.apply(this, [pI, iI])
        };
        const gI = mI.CSSStyleSheet.prototype.deleteRule;
        let wI, MI;
        mI.CSSStyleSheet.prototype.deleteRule = new Proxy(gI, {
          apply: RE(((II, JI, mI) => {
            const [EI] = mI, {
              id: gI,
              styleId: wI
            } = ig(JI, pI, rI.styleMirror);
            return (gI && -1 !== gI || wI && -1 !== wI) && iI({
              id: gI,
              styleId: wI,
              removes: [{
                index: EI
              }]
            }), II.apply(JI, mI)
          }))
        }), mI.CSSStyleSheet.prototype.removeRule = function(II) {
          return mI.CSSStyleSheet.prototype.deleteRule.apply(this, [II])
        }, mI.CSSStyleSheet.prototype.replace && (wI = mI.CSSStyleSheet.prototype.replace, mI.CSSStyleSheet.prototype.replace = new Proxy(wI, {
          apply: RE(((II, JI, mI) => {
            const [EI] = mI, {
              id: gI,
              styleId: wI
            } = ig(JI, pI, rI.styleMirror);
            return (gI && -1 !== gI || wI && -1 !== wI) && iI({
              id: gI,
              styleId: wI,
              replace: EI
            }), II.apply(JI, mI)
          }))
        })), mI.CSSStyleSheet.prototype.replaceSync && (MI = mI.CSSStyleSheet.prototype.replaceSync, mI.CSSStyleSheet.prototype.replaceSync = new Proxy(MI, {
          apply: RE(((II, JI, mI) => {
            const [EI] = mI, {
              id: gI,
              styleId: wI
            } = ig(JI, pI, rI.styleMirror);
            return (gI && -1 !== gI || wI && -1 !== wI) && iI({
              id: gI,
              styleId: wI,
              replaceSync: EI
            }), II.apply(JI, mI)
          }))
        }));
        const uI = {};
        Eg("CSSGroupingRule") ? uI.CSSGroupingRule = mI.CSSGroupingRule : (Eg("CSSMediaRule") && (uI.CSSMediaRule = mI.CSSMediaRule), Eg("CSSConditionRule") && (uI.CSSConditionRule = mI.CSSConditionRule), Eg("CSSSupportsRule") && (uI.CSSSupportsRule = mI.CSSSupportsRule));
        const xI = {};
        return Object.entries(uI).forEach((II => {
          let [JI, mI] = II;
          xI[JI] = {
            insertRule: mI.prototype.insertRule,
            deleteRule: mI.prototype.deleteRule
          }, mI.prototype.insertRule = new Proxy(xI[JI].insertRule, {
            apply: RE(((II, JI, mI) => {
              const [EI, gI] = mI, {
                id: wI,
                styleId: MI
              } = ig(JI.parentStyleSheet, pI, rI.styleMirror);
              return (wI && -1 !== wI || MI && -1 !== MI) && iI({
                id: wI,
                styleId: MI,
                adds: [{
                  rule: EI,
                  index: [...Jg(JI), gI || 0]
                }]
              }), II.apply(JI, mI)
            }))
          }), mI.prototype.deleteRule = new Proxy(xI[JI].deleteRule, {
            apply: RE(((II, JI, mI) => {
              const [EI] = mI, {
                id: gI,
                styleId: wI
              } = ig(JI.parentStyleSheet, pI, rI.styleMirror);
              return (gI && -1 !== gI || wI && -1 !== wI) && iI({
                id: gI,
                styleId: wI,
                removes: [{
                  index: [...Jg(JI), EI]
                }]
              }), II.apply(JI, mI)
            }))
          })
        })), RE((() => {
          mI.CSSStyleSheet.prototype.insertRule = EI, mI.CSSStyleSheet.prototype.deleteRule = gI, wI && (mI.CSSStyleSheet.prototype.replace = wI), MI && (mI.CSSStyleSheet.prototype.replaceSync = MI), Object.entries(uI).forEach((II => {
            let [JI, iI] = II;
            iI.prototype.insertRule = xI[JI].insertRule, iI.prototype.deleteRule = xI[JI].deleteRule
          }))
        }))
      }(II, {
        win: iI
      }), kI = pg(II, II.doc), eI = function(II, JI) {
        let {
          styleDeclarationCb: iI,
          mirror: pI,
          ignoreCSSAttributes: rI,
          stylesheetManager: mI
        } = II, {
          win: EI
        } = JI;
        const gI = EI.CSSStyleDeclaration.prototype.setProperty;
        EI.CSSStyleDeclaration.prototype.setProperty = new Proxy(gI, {
          apply: RE(((II, JI, EI) => {
            var wI;
            const [MI, uI, xI] = EI;
            if (rI.has(MI)) return gI.apply(JI, [MI, uI, xI]);
            const {
              id: kI,
              styleId: eI
            } = ig(null == (wI = JI.parentRule) ? void 0 : wI.parentStyleSheet, pI, mI.styleMirror);
            return (kI && -1 !== kI || eI && -1 !== eI) && iI({
              id: kI,
              styleId: eI,
              set: {
                property: MI,
                value: uI,
                priority: xI
              },
              index: Jg(JI.parentRule)
            }), II.apply(JI, EI)
          }))
        });
        const wI = EI.CSSStyleDeclaration.prototype.removeProperty;
        return EI.CSSStyleDeclaration.prototype.removeProperty = new Proxy(wI, {
          apply: RE(((II, JI, EI) => {
            var gI;
            const [MI] = EI;
            if (rI.has(MI)) return wI.apply(JI, [MI]);
            const {
              id: uI,
              styleId: xI
            } = ig(null == (gI = JI.parentRule) ? void 0 : gI.parentStyleSheet, pI, mI.styleMirror);
            return (uI && -1 !== uI || xI && -1 !== xI) && iI({
              id: uI,
              styleId: xI,
              remove: {
                property: MI
              },
              index: Jg(JI.parentRule)
            }), II.apply(JI, EI)
          }))
        }), RE((() => {
          EI.CSSStyleDeclaration.prototype.setProperty = gI, EI.CSSStyleDeclaration.prototype.removeProperty = wI
        }))
      }(II, {
        win: iI
      }), II.collectFonts && (PI = function(II) {
        let {
          fontCb: JI,
          doc: iI
        } = II;
        const pI = iI.defaultView;
        if (!pI) return () => {};
        const rI = [],
          mI = new WeakMap,
          EI = pI.FontFace;
        pI.FontFace = function(II, JI, iI) {
          const pI = new EI(II, JI, iI);
          return mI.set(pI, {
            family: II,
            buffer: "string" !== typeof JI,
            descriptors: iI,
            fontSource: "string" === typeof JI ? JI : JSON.stringify(Array.from(new Uint8Array(JI)))
          }), pI
        };
        const gI = IE(iI.fonts, "add", (function(II) {
          return function(iI) {
            return setTimeout(RE((() => {
              const II = mI.get(iI);
              II && (JI(II), mI.delete(iI))
            })), 0), II.apply(this, [iI])
          }
        }));
        return rI.push((() => {
          pI.FontFace = EI
        })), rI.push(gI), RE((() => {
          rI.forEach((II => II()))
        }))
      }(II)));
      const DI = function(II) {
          const {
            doc: JI,
            mirror: iI,
            blockClass: pI,
            blockSelector: rI,
            selectionCb: mI
          } = II;
          let EI = !0;
          const gI = RE((() => {
            const II = JI.getSelection();
            if (!II || EI && (null == II ? void 0 : II.isCollapsed)) return;
            EI = II.isCollapsed || !1;
            const gI = [],
              wI = II.rangeCount || 0;
            for (let JI = 0; JI < wI; JI++) {
              const mI = II.getRangeAt(JI),
                {
                  startContainer: EI,
                  startOffset: wI,
                  endContainer: MI,
                  endOffset: uI
                } = mI;
              xE(EI, pI, rI, !0) || xE(MI, pI, rI, !0) || gI.push({
                start: iI.getId(EI),
                startOffset: wI,
                end: iI.getId(MI),
                endOffset: uI
              })
            }
            mI({
              Lk: gI
            })
          }));
          return gI(), iE("selectionchange", gI)
        }(II),
        LI = function(II) {
          let {
            doc: JI,
            customElementCb: iI
          } = II;
          const pI = JI.defaultView;
          return pI && pI.customElements ? IE(pI.customElements, "define", (function(II) {
            return function(JI, pI, rI) {
              try {
                iI({
                  define: {
                    name: JI
                  }
                })
              } catch (mI) {
                console.warn(`Custom element callback failed for ${JI}`)
              }
              return II.apply(this, [JI, pI, rI])
            }
          })) : () => {}
        }(II),
        XI = [];
      for (const HI of II.plugins) XI.push(HI.observer(HI.callback, iI, HI.options));
      return RE((() => {
        QE.forEach((II => II.reset())), null == pI || pI.disconnect(), rI(), mI(), EI(), gI(), wI(), MI(), uI(), xI(), kI(), eI(), PI(), DI(), LI(), XI.forEach((II => II()))
      }))
    }

    function mg(II) {
      return "undefined" !== typeof window[II]
    }

    function Eg(II) {
      return Boolean("undefined" !== typeof window[II] && window[II].prototype && "insertRule" in window[II].prototype && "deleteRule" in window[II].prototype)
    }
    class gg {
      constructor(II) {
        mI(this, "iframeIdToRemoteIdMap", new WeakMap), mI(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = II
      }
      getId(II, JI, iI, pI) {
        const rI = iI || this.getIdToRemoteIdMap(II),
          mI = pI || this.getRemoteIdToIdMap(II);
        let EI = rI.get(JI);
        return EI || (EI = this.generateIdFn(), rI.set(JI, EI), mI.set(EI, JI)), EI
      }
      getIds(II, JI) {
        const iI = this.getIdToRemoteIdMap(II),
          pI = this.getRemoteIdToIdMap(II);
        return JI.map((JI => this.getId(II, JI, iI, pI)))
      }
      getRemoteId(II, JI, iI) {
        const pI = iI || this.getRemoteIdToIdMap(II);
        if ("number" !== typeof JI) return JI;
        const rI = pI.get(JI);
        return rI || -1
      }
      getRemoteIds(II, JI) {
        const iI = this.getRemoteIdToIdMap(II);
        return JI.map((JI => this.getRemoteId(II, JI, iI)))
      }
      reset(II) {
        if (!II) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(II), this.iframeRemoteIdToIdMap.delete(II)
      }
      getIdToRemoteIdMap(II) {
        let JI = this.iframeIdToRemoteIdMap.get(II);
        return JI || (JI = new Map, this.iframeIdToRemoteIdMap.set(II, JI)), JI
      }
      getRemoteIdToIdMap(II) {
        let JI = this.iframeRemoteIdToIdMap.get(II);
        return JI || (JI = new Map, this.iframeRemoteIdToIdMap.set(II, JI)), JI
      }
    }
    class wg {
      constructor(II) {
        mI(this, "iframes", new WeakMap), mI(this, "crossOriginIframeMap", new WeakMap), mI(this, "crossOriginIframeMirror", new gg(YI)), mI(this, "crossOriginIframeStyleMirror"), mI(this, "crossOriginIframeRootIdMap", new WeakMap), mI(this, "mirror"), mI(this, "mutationCb"), mI(this, "wrappedEmit"), mI(this, "loadListener"), mI(this, "stylesheetManager"), mI(this, "recordCrossOriginIframes"), this.mutationCb = II.mutationCb, this.wrappedEmit = II.wrappedEmit, this.stylesheetManager = II.stylesheetManager, this.recordCrossOriginIframes = II.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new gg(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = II.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(II) {
        this.iframes.set(II, !0), II.contentWindow && this.crossOriginIframeMap.set(II.contentWindow, II)
      }
      addLoadListener(II) {
        this.loadListener = II
      }
      attachIframe(II, JI) {
        var iI, pI;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(II),
            nextId: null,
            node: JI
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (iI = II.contentWindow) || iI.addEventListener("message", this.handleMessage.bind(this))), null == (pI = this.loadListener) || pI.call(this, II), II.contentDocument && II.contentDocument.adoptedStyleSheets && II.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(II.contentDocument.adoptedStyleSheets, this.mirror.getId(II.contentDocument))
      }
      handleMessage(II) {
        const JI = II;
        if ("rrweb" !== JI.data.type || JI.origin !== JI.data.origin) return;
        if (!II.source) return;
        const iI = this.crossOriginIframeMap.get(II.source);
        if (!iI) return;
        const pI = this.transformCrossOriginEvent(iI, JI.data.event);
        pI && this.wrappedEmit(pI, JI.data.isCheckout)
      }
      transformCrossOriginEvent(II, JI) {
        var iI;
        switch (JI.type) {
          case bE.FullSnapshot: {
            this.crossOriginIframeMirror.reset(II), this.crossOriginIframeStyleMirror.reset(II), this.replaceIdOnNode(JI.data.node, II);
            const iI = JI.data.node.id;
            return this.crossOriginIframeRootIdMap.set(II, iI), this.patchRootIdOnNode(JI.data.node, iI), {
              timestamp: JI.timestamp,
              type: bE.IncrementalSnapshot,
              data: {
                source: WE.Mutation,
                adds: [{
                  parentId: this.mirror.getId(II),
                  nextId: null,
                  node: JI.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case bE.Meta:
          case bE.Load:
          case bE.DomContentLoaded:
            return !1;
          case bE.Plugin:
            return JI;
          case bE.Custom:
            return this.replaceIds(JI.data.payload, II, ["id", "parentId", "previousId", "nextId"]), JI;
          case bE.IncrementalSnapshot:
            switch (JI.data.source) {
              case WE.Mutation:
                return JI.data.adds.forEach((JI => {
                  this.replaceIds(JI, II, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JI.node, II);
                  const iI = this.crossOriginIframeRootIdMap.get(II);
                  iI && this.patchRootIdOnNode(JI.node, iI)
                })), JI.data.removes.forEach((JI => {
                  this.replaceIds(JI, II, ["parentId", "id"])
                })), JI.data.attributes.forEach((JI => {
                  this.replaceIds(JI, II, ["id"])
                })), JI.data.texts.forEach((JI => {
                  this.replaceIds(JI, II, ["id"])
                })), JI;
              case WE.Drag:
              case WE.TouchMove:
              case WE.MouseMove:
                return JI.data.positions.forEach((JI => {
                  this.replaceIds(JI, II, ["id"])
                })), JI;
              case WE.ViewportResize:
                return !1;
              case WE.MediaInteraction:
              case WE.MouseInteraction:
              case WE.Scroll:
              case WE.CanvasMutation:
              case WE.Input:
                return this.replaceIds(JI.data, II, ["id"]), JI;
              case WE.StyleSheetRule:
              case WE.StyleDeclaration:
                return this.replaceIds(JI.data, II, ["id"]), this.replaceStyleIds(JI.data, II, ["styleId"]), JI;
              case WE.Font:
                return JI;
              case WE.Selection:
                return JI.data.Lk.forEach((JI => {
                  this.replaceIds(JI, II, ["start", "end"])
                })), JI;
              case WE.AdoptedStyleSheet:
                return this.replaceIds(JI.data, II, ["id"]), this.replaceStyleIds(JI.data, II, ["styleIds"]), null == (iI = JI.data.styles) || iI.forEach((JI => {
                  this.replaceStyleIds(JI, II, ["styleId"])
                })), JI
            }
        }
        return !1
      }
      replace(II, JI, iI, pI) {
        for (const rI of pI)(Array.isArray(JI[rI]) || "number" === typeof JI[rI]) && (Array.isArray(JI[rI]) ? JI[rI] = II.getIds(iI, JI[rI]) : JI[rI] = II.getId(iI, JI[rI]));
        return JI
      }
      replaceIds(II, JI, iI) {
        return this.replace(this.crossOriginIframeMirror, II, JI, iI)
      }
      replaceStyleIds(II, JI, iI) {
        return this.replace(this.crossOriginIframeStyleMirror, II, JI, iI)
      }
      replaceIdOnNode(II, JI) {
        this.replaceIds(II, JI, ["id", "rootId"]), "childNodes" in II && II.childNodes.forEach((II => {
          this.replaceIdOnNode(II, JI)
        }))
      }
      patchRootIdOnNode(II, JI) {
        II.type === tE.Document || II.rootId || (II.rootId = JI), "childNodes" in II && II.childNodes.forEach((II => {
          this.patchRootIdOnNode(II, JI)
        }))
      }
    }
    class Mg {
      constructor(II) {
        mI(this, "shadowDoms", new WeakSet), mI(this, "mutationCb"), mI(this, "scrollCb"), mI(this, "bypassOptions"), mI(this, "mirror"), mI(this, "restoreHandlers", []), this.mutationCb = II.mutationCb, this.scrollCb = II.scrollCb, this.bypassOptions = II.bypassOptions, this.mirror = II.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(II, JI) {
        if (!KI(II)) return;
        if (this.shadowDoms.has(II)) return;
        this.shadowDoms.add(II);
        const [iI] = lE({
          ...this.bypassOptions,
          doc: JI,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, II);
        this.restoreHandlers.push((() => iI.disconnect())), this.restoreHandlers.push(zE({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: II,
          mirror: this.mirror
        })), setTimeout((() => {
          II.adoptedStyleSheets && II.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(II.adoptedStyleSheets, this.mirror.getId(JE.host(II))), this.restoreHandlers.push(pg({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, II))
        }), 0)
      }
      observeAttachShadow(II) {
        II.contentWindow && II.contentDocument && this.patchAttachShadow(II.contentWindow.Element, II.contentDocument)
      }
      patchAttachShadow(II, JI) {
        const iI = this;
        this.restoreHandlers.push(IE(II.prototype, "attachShadow", (function(II) {
          return function(pI) {
            const rI = II.call(this, pI),
              mI = JE.shadowRoot(this);
            return mI && VE(this) && iI.addShadowRoot(mI, JI), rI
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((II => {
          try {
            II()
          } catch (JI) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var ug = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", xg = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), kg = 0; kg < 64; kg++) xg[ug.charCodeAt(kg)] = kg;
    const eg = new Map;
    const Pg = (II, JI, iI) => {
      if (!II || !Xg(II, JI) && "object" !== typeof II) return;
      const pI = function(II, JI) {
        let iI = eg.get(II);
        return iI || (iI = new Map, eg.set(II, iI)), iI.has(JI) || iI.set(JI, []), iI.get(JI)
      }(iI, II.constructor.name);
      let rI = pI.indexOf(II);
      return -1 === rI && (rI = pI.length, pI.push(II)), rI
    };

    function Dg(II, JI, iI) {
      if (II instanceof Array) return II.map((II => Dg(II, JI, iI)));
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
            var JI, iI = new Uint8Array(II),
              pI = iI.length,
              rI = "";
            for (JI = 0; JI < pI; JI += 3) rI += ug[iI[JI] >> 2], rI += ug[(3 & iI[JI]) << 4 | iI[JI + 1] >> 4], rI += ug[(15 & iI[JI + 1]) << 2 | iI[JI + 2] >> 6], rI += ug[63 & iI[JI + 2]];
            return pI % 3 === 2 ? rI = rI.substring(0, rI.length - 1) + "=" : pI % 3 === 1 && (rI = rI.substring(0, rI.length - 2) + "=="), rI
          }(II)
        }
      }
      if (II instanceof DataView) {
        return {
          rr_type: II.constructor.name,
          args: [Dg(II.buffer, JI, iI), II.byteOffset, II.byteLength]
        }
      }
      if (II instanceof HTMLImageElement) {
        const JI = II.constructor.name,
          {
            src: iI
          } = II;
        return {
          rr_type: JI,
          src: iI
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
          args: [Dg(II.data, JI, iI), II.width, II.height]
        }
      }
      if (Xg(II, JI) || "object" === typeof II) {
        return {
          rr_type: II.constructor.name,
          index: Pg(II, JI, iI)
        }
      }
      return II
    }
    const Lg = (II, JI, iI) => II.map((II => Dg(II, JI, iI))),
      Xg = (II, JI) => {
        const iI = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((II => "function" === typeof JI[II]));
        return Boolean(iI.find((iI => II instanceof JI[iI])))
      };

    function Hg(II, JI, iI, pI) {
      const rI = [];
      try {
        const mI = IE(II.HTMLCanvasElement.prototype, "getContext", (function(II) {
          return function(rI) {
            for (var mI = arguments.length, EI = new Array(mI > 1 ? mI - 1 : 0), gI = 1; gI < mI; gI++) EI[gI - 1] = arguments[gI];
            if (!xE(this, JI, iI, !0)) {
              const II = function(II) {
                return "experimental-webgl" === II ? "webgl" : II
              }(rI);
              if ("__context" in this || (this.__context = II), pI && ["webgl", "webgl2"].includes(II))
                if (EI[0] && "object" === typeof EI[0]) {
                  const II = EI[0];
                  II.preserveDrawingBuffer || (II.preserveDrawingBuffer = !0)
                } else EI.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return II.apply(this, [rI, ...EI])
          }
        }));
        rI.push(mI)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        rI.forEach((II => II()))
      }
    }

    function qg(II, JI, iI, pI, rI, mI) {
      const EI = [],
        gI = Object.getOwnPropertyNames(II);
      for (const wI of gI)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(wI)) try {
          if ("function" !== typeof II[wI]) continue;
          const gI = IE(II, wI, (function(II) {
            return function() {
              for (var EI = arguments.length, gI = new Array(EI), MI = 0; MI < EI; MI++) gI[MI] = arguments[MI];
              const uI = II.apply(this, gI);
              if (Pg(uI, mI, this), "tagName" in this.canvas && !xE(this.canvas, pI, rI, !0)) {
                const II = Lg(gI, mI, this),
                  pI = {
                    type: JI,
                    property: wI,
                    args: II
                  };
                iI(this.canvas, pI)
              }
              return uI
            }
          }));
          EI.push(gI)
        } catch {
          const pI = EE(II, wI, {
            set(II) {
              iI(this.canvas, {
                type: JI,
                property: wI,
                args: [II],
                setter: !0
              })
            }
          });
          EI.push(pI)
        }
      return EI
    }
    const hg = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Zg = "undefined" !== typeof self && self.Blob && new Blob([hg], {
        type: "text/javascript;charset=utf-8"
      });

    function Kg(II) {
      let JI;
      try {
        if (JI = Zg && (self.URL || self.webkitURL).createObjectURL(Zg), !JI) throw "";
        const iI = new Worker(JI, {
          name: null == II ? void 0 : II.name
        });
        return iI.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(JI)
        })), iI
      } catch (iI) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(hg), {
          name: null == II ? void 0 : II.name
        })
      } finally {
        JI && (self.URL || self.webkitURL).revokeObjectURL(JI)
      }
    }
    class yg {
      constructor(II) {
        mI(this, "pendingCanvasMutations", new Map), mI(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), mI(this, "mirror"), mI(this, "mutationCb"), mI(this, "resetObservers"), mI(this, "frozen", !1), mI(this, "locked", !1), mI(this, "processMutation", ((II, JI) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(II) || this.pendingCanvasMutations.set(II, []), this.pendingCanvasMutations.get(II).push(JI)
        }));
        const {
          sampling: JI = "all",
          win: iI,
          blockClass: pI,
          blockSelector: rI,
          recordCanvas: EI,
          dataURLOptions: gI
        } = II;
        this.mutationCb = II.mutationCb, this.mirror = II.mirror, EI && "all" === JI && this.initCanvasMutationObserver(iI, pI, rI), EI && "number" === typeof JI && this.initCanvasFPSObserver(JI, iI, pI, rI, {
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
      initCanvasFPSObserver(II, JI, iI, pI, rI) {
        const mI = Hg(JI, iI, pI, !0),
          EI = new Map,
          gI = new Kg;
        gI.onmessage = II => {
          const {
            id: JI
          } = II.data;
          if (EI.set(JI, !1), !("base64" in II.data)) return;
          const {
            base64: iI,
            type: pI,
            width: rI,
            height: mI
          } = II.data;
          this.mutationCb({
            id: JI,
            type: oE["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, rI, mI]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: iI
                  }],
                  type: pI
                }]
              }, 0, 0]
            }]
          })
        };
        const wI = 1e3 / II;
        let MI, uI = 0;
        const xI = II => {
          uI && II - uI < wI || (uI = II, (() => {
            const II = [];
            return JI.document.querySelectorAll("canvas").forEach((JI => {
              xE(JI, iI, pI, !0) || II.push(JI)
            })), II
          })().forEach((async II => {
            var JI;
            const iI = this.mirror.getId(II);
            if (EI.get(iI)) return;
            if (0 === II.width || 0 === II.height) return;
            if (EI.set(iI, !0), ["webgl", "webgl2"].includes(II.__context)) {
              const iI = II.getContext(II.__context);
              !1 === (null == (JI = null == iI ? void 0 : iI.getContextAttributes()) ? void 0 : JI.preserveDrawingBuffer) && iI.clear(iI.COLOR_BUFFER_BIT)
            }
            const pI = await createImageBitmap(II);
            gI.postMessage({
              id: iI,
              bitmap: pI,
              width: II.width,
              height: II.height,
              dataURLOptions: rI.dataURLOptions
            }, [pI])
          }))), MI = requestAnimationFrame(xI)
        };
        MI = requestAnimationFrame(xI), this.resetObservers = () => {
          mI(), cancelAnimationFrame(MI)
        }
      }
      initCanvasMutationObserver(II, JI, iI) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const pI = Hg(II, JI, iI, !1),
          rI = function(II, JI, iI, pI) {
            const rI = [],
              mI = Object.getOwnPropertyNames(JI.CanvasRenderingContext2D.prototype);
            for (const EI of mI) try {
              if ("function" !== typeof JI.CanvasRenderingContext2D.prototype[EI]) continue;
              const mI = IE(JI.CanvasRenderingContext2D.prototype, EI, (function(rI) {
                return function() {
                  for (var mI = arguments.length, gI = new Array(mI), wI = 0; wI < mI; wI++) gI[wI] = arguments[wI];
                  return xE(this.canvas, iI, pI, !0) || setTimeout((() => {
                    const iI = Lg(gI, JI, this);
                    II(this.canvas, {
                      type: oE["2D"],
                      property: EI,
                      args: iI
                    })
                  }), 0), rI.apply(this, gI)
                }
              }));
              rI.push(mI)
            } catch {
              const iI = EE(JI.CanvasRenderingContext2D.prototype, EI, {
                set(JI) {
                  II(this.canvas, {
                    type: oE["2D"],
                    property: EI,
                    args: [JI],
                    setter: !0
                  })
                }
              });
              rI.push(iI)
            }
            return () => {
              rI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, JI, iI),
          mI = function(II, JI, iI, pI) {
            const rI = [];
            return "undefined" !== typeof JI.WebGLRenderingContext && rI.push(...qg(JI.WebGLRenderingContext.prototype, oE.WebGL, II, iI, pI, JI)), "undefined" !== typeof JI.WebGL2RenderingContext && rI.push(...qg(JI.WebGL2RenderingContext.prototype, oE.WebGL2, II, iI, pI, JI)), () => {
              rI.forEach((II => II()))
            }
          }(this.processMutation.bind(this), II, JI, iI);
        this.resetObservers = () => {
          pI(), rI(), mI()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const II = JI => {
          this.rafStamps.latestId = JI, requestAnimationFrame(II)
        };
        requestAnimationFrame(II)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((II, JI) => {
          const iI = this.mirror.getId(JI);
          this.flushPendingCanvasMutationFor(JI, iI)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(II, JI) {
        if (this.frozen || this.locked) return;
        const iI = this.pendingCanvasMutations.get(II);
        if (!iI || -1 === JI) return;
        const pI = iI.map((II => {
            const {
              type: JI,
              ...iI
            } = II;
            return iI
          })),
          {
            type: rI
          } = iI[0];
        this.mutationCb({
          id: JI,
          type: rI,
          commands: pI
        }), this.pendingCanvasMutations.delete(II)
      }
    }
    class cg {
      constructor(II) {
        mI(this, "trackedLinkElements", new WeakSet), mI(this, "mutationCb"), mI(this, "adoptedStyleSheetCb"), mI(this, "styleMirror", new CE), this.mutationCb = II.mutationCb, this.adoptedStyleSheetCb = II.adoptedStyleSheetCb
      }
      attachLinkElement(II, JI) {
        "_cssText" in JI.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: JI.id,
            attributes: JI.attributes
          }]
        }), this.trackLinkElement(II)
      }
      trackLinkElement(II) {
        this.trackedLinkElements.has(II) || (this.trackedLinkElements.add(II), this.trackStylesheetInLinkElement(II))
      }
      adoptStyleSheets(II, JI) {
        if (0 === II.length) return;
        const iI = {
            id: JI,
            styleIds: []
          },
          pI = [];
        for (const rI of II) {
          let II;
          this.styleMirror.has(rI) ? II = this.styleMirror.getId(rI) : (II = this.styleMirror.add(rI), pI.push({
            styleId: II,
            rules: Array.from(rI.rules || CSSRule, ((II, JI) => ({
              rule: cI(II, rI.href),
              index: JI
            })))
          })), iI.styleIds.push(II)
        }
        pI.length > 0 && (iI.styles = pI), this.adoptedStyleSheetCb(iI)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(II) {}
    }
    class ng {
      constructor() {
        mI(this, "nodeMap", new WeakMap), mI(this, "active", !1)
      }
      inOtherBuffer(II, JI) {
        const iI = this.nodeMap.get(II);
        return iI && Array.from(iI).some((II => II !== JI))
      }
      add(II, JI) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(II, (this.nodeMap.get(II) || new Set).add(JI))
      }
      destroy() {}
    }
    let Cg, Fg, Ng, Ag = !1;
    try {
      if (2 !== Array.from([1], (II => 2 * II))[0]) {
        const II = document.createElement("iframe");
        document.body.appendChild(II), Array.from = (null == (pI = II.contentWindow) ? void 0 : pI.Array.from) || Array.from, document.body.removeChild(II)
      }
    } catch (Dw) {
      console.debug("Unable to override Array.from", Dw)
    }
    const Vg = CI();

    function bg() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: JI,
        checkoutEveryNms: iI,
        checkoutEveryNth: pI,
        blockClass: rI = "rr-block",
        blockSelector: mI = null,
        ignoreClass: EI = "rr-ignore",
        ignoreSelector: gI = null,
        maskTextClass: wI = "rr-mask",
        maskTextSelector: MI = null,
        inlineStylesheet: uI = !0,
        maskAllInputs: xI,
        maskInputOptions: kI,
        slimDOMOptions: eI,
        maskInputFn: PI,
        maskTextFn: DI,
        hooks: LI,
        packFn: XI,
        sampling: HI = {},
        dataURLOptions: qI = {},
        mousemoveWait: hI,
        recordDOM: ZI = !0,
        recordCanvas: KI = !1,
        recordCrossOriginIframes: yI = !1,
        recordAfter: cI = ("DOMContentLoaded" === II.recordAfter ? II.recordAfter : "load"),
        userTriggeredOnInput: CI = !1,
        collectFonts: FI = !1,
        inlineImages: NI = !1,
        plugins: AI,
        keepIframeSrcFn: VI = () => !1,
        ignoreCSSAttributes: bI = new Set([]),
        errorHandler: WI
      } = II;
      YE = WI;
      const GI = !yI || window.parent === window;
      let jI = !1;
      if (!GI) try {
        window.parent.document && (jI = !1)
      } catch (UI) {
        jI = !0
      }
      if (GI && !JI) throw new Error("emit function is required");
      if (!GI && !jI) return () => {};
      void 0 !== hI && void 0 === HI.mousemove && (HI.mousemove = hI), Vg.reset();
      const oI = !0 === xI ? {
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
        } : void 0 !== kI ? kI : {
          password: !0
        },
        fI = gJ(eI);
      let sI;
      LE();
      let tI = 0;
      const SI = II => {
        for (const JI of AI || []) JI.eventProcessor && (II = JI.eventProcessor(II));
        return XI && !jI && (II = XI(II)), II
      };
      Cg = (II, rI) => {
        var mI;
        const EI = II;
        if (EI.timestamp = Bm(), !(null == (mI = QE[0]) ? void 0 : mI.isFrozen()) || EI.type === bE.FullSnapshot || EI.type === bE.IncrementalSnapshot && EI.data.source === WE.Mutation || QE.forEach((II => II.unfreeze())), GI) null == JI || JI(SI(EI), rI);
        else if (jI) {
          const II = {
            type: "rrweb",
            event: SI(EI),
            origin: window.location.origin,
            isCheckout: rI
          };
          window.parent.postMessage(II, "*")
        }
        if (EI.type === bE.FullSnapshot) sI = EI, tI = 0;
        else if (EI.type === bE.IncrementalSnapshot) {
          if (EI.data.source === WE.Mutation && EI.data.isAttachIframe) return;
          tI++;
          const II = pI && tI >= pI,
            JI = iI && EI.timestamp - sI.timestamp > iI;
          (II || JI) && Fg(!0)
        }
      };
      const TI = II => {
          Cg({
            type: bE.IncrementalSnapshot,
            data: {
              source: WE.Mutation,
              ...II
            }
          })
        },
        dI = II => Cg({
          type: bE.IncrementalSnapshot,
          data: {
            source: WE.Scroll,
            ...II
          }
        }),
        aI = II => Cg({
          type: bE.IncrementalSnapshot,
          data: {
            source: WE.CanvasMutation,
            ...II
          }
        }),
        OI = new cg({
          mutationCb: TI,
          adoptedStyleSheetCb: II => Cg({
            type: bE.IncrementalSnapshot,
            data: {
              source: WE.AdoptedStyleSheet,
              ...II
            }
          })
        }),
        YI = new wg({
          mirror: Vg,
          mutationCb: TI,
          stylesheetManager: OI,
          recordCrossOriginIframes: yI,
          wrappedEmit: Cg
        });
      for (const nI of AI || []) nI.getMirror && nI.getMirror({
        nodeMirror: Vg,
        crossOriginIframeMirror: YI.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: YI.crossOriginIframeStyleMirror
      });
      const RI = new ng;
      Ng = new yg({
        recordCanvas: KI,
        mutationCb: aI,
        win: window,
        blockClass: rI,
        blockSelector: mI,
        mirror: Vg,
        sampling: HI.canvas,
        dataURLOptions: qI
      });
      const QI = new Mg({
        mutationCb: TI,
        scrollCb: dI,
        bypassOptions: {
          blockClass: rI,
          blockSelector: mI,
          maskTextClass: wI,
          maskTextSelector: MI,
          inlineStylesheet: uI,
          maskInputOptions: oI,
          dataURLOptions: qI,
          maskTextFn: DI,
          maskInputFn: PI,
          recordCanvas: KI,
          inlineImages: NI,
          sampling: HI,
          slimDOMOptions: fI,
          iframeManager: YI,
          stylesheetManager: OI,
          canvasManager: Ng,
          keepIframeSrcFn: VI,
          processedNodeManager: RI
        },
        mirror: Vg
      });
      Fg = function() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!ZI) return;
        Cg({
          type: bE.Meta,
          data: {
            href: window.location.href,
            width: ME(),
            height: wE()
          }
        }, II), OI.reset(), QI.init(), QE.forEach((II => II.lock()));
        const JI = function(II, JI) {
          const {
            mirror: iI = new nI,
            blockClass: pI = "rr-block",
            blockSelector: rI = null,
            maskTextClass: mI = "rr-mask",
            maskTextSelector: EI = null,
            inlineStylesheet: gI = !0,
            inlineImages: wI = !1,
            recordCanvas: MI = !1,
            maskAllInputs: uI = !1,
            maskTextFn: xI,
            maskInputFn: kI,
            slimDOM: eI = !1,
            dataURLOptions: PI,
            preserveWhiteSpace: DI,
            onSerialize: LI,
            onIframeLoad: XI,
            iframeLoadTimeout: HI,
            onStylesheetLoad: qI,
            stylesheetLoadTimeout: hI,
            keepIframeSrcFn: ZI = () => !1
          } = JI;
          return wJ(II, {
            doc: II,
            mirror: iI,
            blockClass: pI,
            blockSelector: rI,
            maskTextClass: mI,
            maskTextSelector: EI,
            skipChild: !1,
            inlineStylesheet: gI,
            maskInputOptions: !0 === uI ? {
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
            } : !1 === uI ? {
              password: !0
            } : uI,
            maskTextFn: xI,
            maskInputFn: kI,
            slimDOMOptions: gJ(eI),
            dataURLOptions: PI,
            inlineImages: wI,
            recordCanvas: MI,
            preserveWhiteSpace: DI,
            onSerialize: LI,
            onIframeLoad: XI,
            iframeLoadTimeout: HI,
            onStylesheetLoad: qI,
            stylesheetLoadTimeout: hI,
            keepIframeSrcFn: ZI,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Vg,
          blockClass: rI,
          blockSelector: mI,
          maskTextClass: wI,
          maskTextSelector: MI,
          inlineStylesheet: uI,
          maskAllInputs: oI,
          maskTextFn: DI,
          maskInputFn: PI,
          slimDOM: fI,
          dataURLOptions: qI,
          recordCanvas: KI,
          inlineImages: NI,
          onSerialize: II => {
            qE(II, Vg) && YI.addIframe(II), hE(II, Vg) && OI.trackLinkElement(II), KE(II) && QI.addShadowRoot(JE.shadowRoot(II), document)
          },
          onIframeLoad: (II, JI) => {
            YI.attachIframe(II, JI), QI.observeAttachShadow(II)
          },
          onStylesheetLoad: (II, JI) => {
            OI.attachLinkElement(II, JI)
          },
          keepIframeSrcFn: VI
        });
        if (!JI) return console.warn("Failed to snapshot the document");
        Cg({
          type: bE.FullSnapshot,
          data: {
            node: JI,
            initialOffset: gE(window)
          }
        }, II), QE.forEach((II => II.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && OI.adoptStyleSheets(document.adoptedStyleSheets, Vg.getId(document))
      };
      try {
        const II = [],
          JI = II => {
            var JI;
            return RE(rg)({
              mutationCb: TI,
              mousemoveCb: (II, JI) => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: JI,
                  positions: II
                }
              }),
              mouseInteractionCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.MouseInteraction,
                  ...II
                }
              }),
              scrollCb: dI,
              viewportResizeCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.ViewportResize,
                  ...II
                }
              }),
              inputCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.Input,
                  ...II
                }
              }),
              mediaInteractionCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.MediaInteraction,
                  ...II
                }
              }),
              styleSheetRuleCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.StyleSheetRule,
                  ...II
                }
              }),
              styleDeclarationCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.StyleDeclaration,
                  ...II
                }
              }),
              canvasMutationCb: aI,
              fontCb: II => Cg({
                type: bE.IncrementalSnapshot,
                data: {
                  source: WE.Font,
                  ...II
                }
              }),
              selectionCb: II => {
                Cg({
                  type: bE.IncrementalSnapshot,
                  data: {
                    source: WE.Selection,
                    ...II
                  }
                })
              },
              customElementCb: II => {
                Cg({
                  type: bE.IncrementalSnapshot,
                  data: {
                    source: WE.CustomElement,
                    ...II
                  }
                })
              },
              blockClass: rI,
              ignoreClass: EI,
              ignoreSelector: gI,
              maskTextClass: wI,
              maskTextSelector: MI,
              maskInputOptions: oI,
              inlineStylesheet: uI,
              sampling: HI,
              recordDOM: ZI,
              recordCanvas: KI,
              inlineImages: NI,
              userTriggeredOnInput: CI,
              collectFonts: FI,
              doc: II,
              maskInputFn: PI,
              maskTextFn: DI,
              keepIframeSrcFn: VI,
              blockSelector: mI,
              slimDOMOptions: fI,
              dataURLOptions: qI,
              mirror: Vg,
              iframeManager: YI,
              stylesheetManager: OI,
              shadowDomManager: QI,
              processedNodeManager: RI,
              canvasManager: Ng,
              ignoreCSSAttributes: bI,
              plugins: (null == (JI = null == AI ? void 0 : AI.filter((II => II.observer))) ? void 0 : JI.map((II => ({
                observer: II.observer,
                options: II.options,
                callback: JI => Cg({
                  type: bE.Plugin,
                  data: {
                    plugin: II.name,
                    payload: JI
                  }
                })
              })))) || []
            }, LI)
          };
        YI.addLoadListener((iI => {
          try {
            II.push(JI(iI.contentDocument))
          } catch (pI) {
            console.warn(pI)
          }
        }));
        const iI = () => {
          Fg(), II.push(JI(document)), Ag = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? iI() : (II.push(iE("DOMContentLoaded", (() => {
          Cg({
            type: bE.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === cI && iI()
        }))), II.push(iE("load", (() => {
          Cg({
            type: bE.Load,
            data: {}
          }), "load" === cI && iI()
        }), window))), () => {
          II.forEach((II => {
            try {
              II()
            } catch (JI) {
              String(JI).toLowerCase().includes("cross-origin") || console.warn(JI)
            }
          })), RI.destroy(), Ag = !1, YE = void 0
        }
      } catch (lI) {
        console.warn(lI)
      }
    }

    function Wg() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in JI.documentElement.style && !0 !== II.__forceSmoothScrollPolyfill__) return;
      const iI = II.HTMLElement || II.Element,
        pI = {
          scroll: II.scroll || II.scrollTo,
          scrollBy: II.scrollBy,
          elementScroll: iI.prototype.scroll || gI,
          scrollIntoView: iI.prototype.scrollIntoView
        },
        rI = II.performance && II.performance.now ? II.performance.now.bind(II.performance) : Date.now;
      const mI = (EI = II.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(EI) ? 1 : 0);
      var EI;

      function gI(II, JI) {
        this.scrollLeft = II, this.scrollTop = JI
      }

      function wI(II) {
        if (null === II || "object" !== typeof II || void 0 === II.behavior || "auto" === II.behavior || "instant" === II.behavior) return !0;
        if ("object" === typeof II && "smooth" === II.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + II.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function MI(II, JI) {
        return "Y" === JI ? II.clientHeight + mI < II.scrollHeight : "X" === JI ? II.clientWidth + mI < II.scrollWidth : void 0
      }

      function uI(JI, iI) {
        const pI = II.getComputedStyle(JI, null)["overflow" + iI];
        return "auto" === pI || "scroll" === pI
      }

      function xI(II) {
        const JI = MI(II, "Y") && uI(II, "Y"),
          iI = MI(II, "X") && uI(II, "X");
        return JI || iI
      }

      function kI(JI) {
        let iI, pI, mI, EI = (rI() - JI.startTime) / 468;
        var gI;
        EI = EI > 1 ? 1 : EI, gI = EI, iI = .5 * (1 - Math.cos(Math.PI * gI)), pI = JI.startX + (JI.x - JI.startX) * iI, mI = JI.startY + (JI.y - JI.startY) * iI, JI.method.call(JI.scrollable, pI, mI), pI === JI.x && mI === JI.y || II.requestAnimationFrame(kI.bind(II, JI))
      }

      function eI(iI, mI, EI) {
        let wI, MI, uI, xI;
        const eI = rI();
        iI === JI.body ? (wI = II, MI = II.scrollX || II.pageXOffset, uI = II.scrollY || II.pageYOffset, xI = pI.scroll) : (wI = iI, MI = iI.scrollLeft, uI = iI.scrollTop, xI = gI), kI({
          scrollable: wI,
          method: xI,
          startTime: eI,
          startX: MI,
          startY: uI,
          x: mI,
          y: EI
        })
      }
      II.scroll = II.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== wI(arguments[0]) ? eI.call(II, JI.body, void 0 !== arguments[0].left ? ~~arguments[0].left : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : II.scrollY || II.pageYOffset) : pI.scroll.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : II.scrollX || II.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : II.scrollY || II.pageYOffset))
      }, II.scrollBy = function() {
        void 0 !== arguments[0] && (wI(arguments[0]) ? pI.scrollBy.call(II, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : eI.call(II, JI.body, ~~arguments[0].left + (II.scrollX || II.pageXOffset), ~~arguments[0].top + (II.scrollY || II.pageYOffset)))
      }, iI.prototype.scroll = iI.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === wI(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void pI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const II = arguments[0].left,
          JI = arguments[0].top;
        eI.call(this, this, "undefined" === typeof II ? this.scrollLeft : ~~II, "undefined" === typeof JI ? this.scrollTop : ~~JI)
      }, iI.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== wI(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : pI.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, iI.prototype.scrollIntoView = function() {
        if (!0 === wI(arguments[0])) return void pI.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const iI = function(II) {
            for (; II !== JI.body && !1 === xI(II);) II = II.parentNode || II.host;
            return II
          }(this),
          rI = iI.getBoundingClientRect(),
          mI = this.getBoundingClientRect();
        iI !== JI.body ? (eI.call(this, iI, iI.scrollLeft + mI.left - rI.left, iI.scrollTop + mI.top - rI.top), "fixed" !== II.getComputedStyle(iI).position && II.scrollBy({
          left: rI.left,
          top: rI.top,
          behavior: "smooth"
        })) : II.scrollBy({
          left: mI.left,
          top: mI.top,
          behavior: "smooth"
        })
      }
    }
    bg.addCustomEvent = (II, JI) => {
      if (!Ag) throw new Error("please add custom event after start recording");
      Cg({
        type: bE.Custom,
        data: {
          tag: II,
          payload: JI
        }
      })
    }, bg.freezePage = () => {
      QE.forEach((II => II.freeze()))
    }, bg.takeFullSnapshot = II => {
      if (!Ag) throw new Error("please take full snapshot after start recording");
      Fg(II)
    }, bg.mirror = Vg;
    class Gg {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          JI = arguments.length > 1 ? arguments[1] : void 0;
        mI(this, "timeOffset", 0), mI(this, "speed"), mI(this, "actions"), mI(this, "raf", null), mI(this, "lastTimestamp"), this.actions = II, this.speed = JI.speed
      }
      addAction(II) {
        const JI = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= II.delay) this.actions.push(II);
        else {
          const JI = this.findActionIndex(II);
          this.actions.splice(JI, 0, II)
        }
        JI && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let JI = 0,
          iI = this.actions.length - 1;
        for (; JI <= iI;) {
          const pI = Math.floor((JI + iI) / 2);
          if (this.actions[pI].delay < II.delay) JI = pI + 1;
          else {
            if (!(this.actions[pI].delay > II.delay)) return pI + 1;
            iI = pI - 1
          }
        }
        return JI
      }
    }

    function jg(II, JI) {
      if (II.type === bE.IncrementalSnapshot && II.data.source === WE.MouseMove && II.data.positions && II.data.positions.length) {
        const iI = II.data.positions[0].timeOffset,
          pI = II.timestamp + iI;
        return II.delay = pI - JI, pI - JI
      }
      return II.delay = II.timestamp - JI, II.delay
    }

    function og(II, JI) {
      var iI = "function" == typeof Symbol && II[Symbol.iterator];
      if (!iI) return II;
      var pI, rI, mI = iI.call(II),
        EI = [];
      try {
        for (;
          (void 0 === JI || JI-- > 0) && !(pI = mI.next()).done;) EI.push(pI.value)
      } catch (gI) {
        rI = {
          error: gI
        }
      } finally {
        try {
          pI && !pI.done && (iI = mI.return) && iI.call(mI)
        } finally {
          if (rI) throw rI.error
        }
      }
      return EI
    }
    var fg, sg;
    (sg = fg || (fg = {}))[sg.NotStarted = 0] = "NotStarted", sg[sg.Running = 1] = "Running", sg[sg.Stopped = 2] = "Stopped";
    var tg = {
      type: "xstate.init"
    };

    function Sg(II) {
      return void 0 === II ? [] : [].concat(II)
    }

    function Tg(II) {
      return {
        type: "xstate.assign",
        assignment: II
      }
    }

    function dg(II, JI) {
      return "string" == typeof(II = "string" == typeof II && JI && JI[II] ? JI[II] : II) ? {
        type: II
      } : "function" == typeof II ? {
        type: II.name,
        exec: II
      } : II
    }

    function ag(II) {
      return function(JI) {
        return II === JI
      }
    }

    function Og(II) {
      return "string" == typeof II ? {
        type: II
      } : II
    }

    function Yg(II, JI) {
      return {
        value: II,
        context: JI,
        actions: [],
        changed: !1,
        matches: ag(II)
      }
    }

    function Rg(II, JI, iI) {
      var pI = JI,
        rI = !1;
      return [II.filter((function(II) {
        if ("xstate.assign" === II.type) {
          rI = !0;
          var JI = Object.assign({}, pI);
          return "function" == typeof II.assignment ? JI = II.assignment(pI, iI) : Object.keys(II.assignment).forEach((function(rI) {
            JI[rI] = "function" == typeof II.assignment[rI] ? II.assignment[rI](pI, iI) : II.assignment[rI]
          })), pI = JI, !1
        }
        return !0
      })), pI, rI]
    }

    function Qg(II, JI) {
      void 0 === JI && (JI = {});
      var iI = og(Rg(Sg(II.states[II.initial].entry).map((function(II) {
          return dg(II, JI.actions)
        })), II.context, tg), 2),
        pI = iI[0],
        rI = iI[1],
        mI = {
          config: II,
          _options: JI,
          initialState: {
            value: II.initial,
            actions: pI,
            context: rI,
            matches: ag(II.initial)
          },
          transition: function(JI, iI) {
            var pI, rI, EI = "string" == typeof JI ? {
                value: JI,
                context: II.context
              } : JI,
              gI = EI.value,
              wI = EI.context,
              MI = Og(iI),
              uI = II.states[gI];
            if (uI.on) {
              var xI = Sg(uI.on[MI.type]);
              try {
                for (var kI = function(II) {
                    var JI = "function" == typeof Symbol && Symbol.iterator,
                      iI = JI && II[JI],
                      pI = 0;
                    if (iI) return iI.call(II);
                    if (II && "number" == typeof II.length) return {
                      next: function() {
                        return II && pI >= II.length && (II = void 0), {
                          value: II && II[pI++],
                          done: !II
                        }
                      }
                    };
                    throw new TypeError(JI ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(xI), eI = kI.next(); !eI.done; eI = kI.next()) {
                  var PI = eI.value;
                  if (void 0 === PI) return Yg(gI, wI);
                  var DI = "string" == typeof PI ? {
                      target: PI
                    } : PI,
                    LI = DI.target,
                    XI = DI.actions,
                    HI = void 0 === XI ? [] : XI,
                    qI = DI.cond,
                    hI = void 0 === qI ? function() {
                      return !0
                    } : qI,
                    ZI = void 0 === LI,
                    KI = null != LI ? LI : gI,
                    yI = II.states[KI];
                  if (hI(wI, MI)) {
                    var cI = og(Rg((ZI ? Sg(HI) : [].concat(uI.exit, HI, yI.entry).filter((function(II) {
                        return II
                      }))).map((function(II) {
                        return dg(II, mI._options.actions)
                      })), wI, MI), 3),
                      nI = cI[0],
                      CI = cI[1],
                      FI = cI[2],
                      NI = null != LI ? LI : gI;
                    return {
                      value: NI,
                      context: CI,
                      actions: nI,
                      changed: LI !== gI || nI.length > 0 || FI,
                      matches: ag(NI)
                    }
                  }
                }
              } catch (sg) {
                pI = {
                  error: sg
                }
              } finally {
                try {
                  eI && !eI.done && (rI = kI.return) && rI.call(kI)
                } finally {
                  if (pI) throw pI.error
                }
              }
            }
            return Yg(gI, wI)
          }
        };
      return mI
    }
    var Ug = function(II, JI) {
      return II.actions.forEach((function(iI) {
        var pI = iI.exec;
        return pI && pI(II.context, JI)
      }))
    };

    function lg(II) {
      var JI = II.initialState,
        iI = fg.NotStarted,
        pI = new Set,
        rI = {
          _machine: II,
          send: function(rI) {
            iI === fg.Running && (JI = II.transition(JI, rI), Ug(JI, Og(rI)), pI.forEach((function(II) {
              return II(JI)
            })))
          },
          subscribe: function(II) {
            return pI.add(II), II(JI), {
              unsubscribe: function() {
                return pI.delete(II)
              }
            }
          },
          start: function(pI) {
            if (pI) {
              var mI = "object" == typeof pI ? pI : {
                context: II.config.context,
                value: pI
              };
              JI = {
                value: mI.value,
                actions: [],
                context: mI.context,
                matches: ag(mI.value)
              }
            }
            return iI = fg.Running, Ug(JI, tg), rI
          },
          stop: function() {
            return iI = fg.Stopped, pI.clear(), rI
          },
          get state() {
            return JI
          },
          get status() {
            return iI
          }
        };
      return rI
    }

    function vg(II, JI) {
      let {
        getCastFn: iI,
        applyEventsSynchronously: pI,
        emitter: rI
      } = JI;
      return lg(Qg({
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
          castEvent: Tg({
            lastPlayedEvent: (II, JI) => "CAST_EVENT" === JI.type ? JI.payload.event : II.lastPlayedEvent
          }),
          recordTimeOffset: Tg(((II, JI) => {
            let iI = II.timeOffset;
            return "payload" in JI && "timeOffset" in JI.payload && (iI = JI.payload.timeOffset), {
              ...II,
              timeOffset: iI,
              baselineTime: II.events[0].timestamp + iI
            }
          })),
          play(II) {
            var JI;
            const {
              timer: mI,
              events: EI,
              baselineTime: gI,
              lastPlayedEvent: wI
            } = II;
            mI.clear();
            for (const iI of EI) jg(iI, gI);
            const MI = function(II, JI) {
              for (let iI = II.length - 1; iI >= 0; iI--) {
                const pI = II[iI];
                if (pI.type === bE.Meta && pI.timestamp <= JI) return II.slice(iI)
              }
              return II
            }(EI, gI);
            let uI = null == wI ? void 0 : wI.timestamp;
            (null == wI ? void 0 : wI.type) === bE.IncrementalSnapshot && wI.data.source === WE.MouseMove && (uI = wI.timestamp + (null == (JI = wI.data.positions[0]) ? void 0 : JI.timeOffset)), gI < (uI || 0) && rI.emit(sE.PlayBack);
            const xI = new Array;
            for (const pI of MI)
              if (!(uI && uI < gI && (pI.timestamp <= uI || pI === wI)))
                if (pI.timestamp < gI) xI.push(pI);
                else {
                  const II = iI(pI, !1);
                  mI.addAction({
                    doAction: () => {
                      II()
                    },
                    delay: pI.delay
                  })
                } pI(xI), rI.emit(sE.Flush), mI.start()
          },
          pause(II) {
            II.timer.clear()
          },
          resetLastPlayedEvent: Tg((II => ({
            ...II,
            lastPlayedEvent: null
          }))),
          startLive: Tg({
            baselineTime: (II, JI) => (II.timer.start(), "TO_LIVE" === JI.type && JI.payload.baselineTime ? JI.payload.baselineTime : Date.now())
          }),
          addEvent: Tg(((II, JI) => {
            const {
              baselineTime: pI,
              timer: rI,
              events: mI
            } = II;
            if ("ADD_EVENT" === JI.type) {
              const {
                event: II
              } = JI.payload;
              jg(II, pI);
              let EI = mI.length - 1;
              if (!mI[EI] || mI[EI].timestamp <= II.timestamp) mI.push(II);
              else {
                let JI = -1,
                  iI = 0;
                for (; iI <= EI;) {
                  const JI = Math.floor((iI + EI) / 2);
                  mI[JI].timestamp <= II.timestamp ? iI = JI + 1 : EI = JI - 1
                } - 1 === JI && (JI = iI), mI.splice(JI, 0, II)
              }
              const gI = II.timestamp < pI,
                wI = iI(II, gI);
              gI ? wI() : rI.isActive() && rI.addAction({
                doAction: () => {
                  wI()
                },
                delay: II.delay
              })
            }
            return {
              ...II,
              events: mI
            }
          }))
        }
      }))
    }
    const zg = new Map;

    function Bg(II, JI) {
      let iI = zg.get(II);
      return iI || (iI = new Map, zg.set(II, iI)), iI.has(JI) || iI.set(JI, []), iI.get(JI)
    }

    function Iw(II, JI, iI) {
      return async pI => {
        if (pI && "object" === typeof pI && "rr_type" in pI) {
          if (iI && (iI.isUnchanged = !1), "ImageBitmap" === pI.rr_type && "args" in pI) {
            const rI = await Iw(II, JI, iI)(pI.args);
            return await createImageBitmap.apply(null, rI)
          }
          if ("index" in pI) {
            if (iI || null === JI) return pI;
            const {
              rr_type: II,
              index: rI
            } = pI;
            return Bg(JI, II)[rI]
          }
          if ("args" in pI) {
            const {
              rr_type: rI,
              args: mI
            } = pI;
            return new(0, window[rI])(...await Promise.all(mI.map(Iw(II, JI, iI))))
          }
          if ("base64" in pI) return function(II) {
            var JI, iI, pI, rI, mI, EI = .75 * II.length,
              gI = II.length,
              wI = 0;
            "=" === II[II.length - 1] && (EI--, "=" === II[II.length - 2] && EI--);
            var MI = new ArrayBuffer(EI),
              uI = new Uint8Array(MI);
            for (JI = 0; JI < gI; JI += 4) iI = xg[II.charCodeAt(JI)], pI = xg[II.charCodeAt(JI + 1)], rI = xg[II.charCodeAt(JI + 2)], mI = xg[II.charCodeAt(JI + 3)], uI[wI++] = iI << 2 | pI >> 4, uI[wI++] = (15 & pI) << 4 | rI >> 2, uI[wI++] = (3 & rI) << 6 | 63 & mI;
            return MI
          }(pI.base64);
          if ("src" in pI) {
            const JI = II.get(pI.src);
            if (JI) return JI;
            {
              const JI = new Image;
              return JI.src = pI.src, II.set(pI.src, JI), JI
            }
          }
          if ("data" in pI && "Blob" === pI.rr_type) {
            const rI = await Promise.all(pI.data.map(Iw(II, JI, iI)));
            return new Blob(rI, {
              type: pI.type
            })
          }
        } else if (Array.isArray(pI)) {
          return await Promise.all(pI.map(Iw(II, JI, iI)))
        }
        return pI
      }
    }
    const Jw = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function iw(II) {
      let {
        mutation: JI,
        target: iI,
        type: pI,
        imageMap: rI,
        errorHandler: mI
      } = II;
      try {
        const II = function(II, JI) {
          try {
            return JI === oE.WebGL ? II.getContext("webgl") || II.getContext("experimental-webgl") : II.getContext("webgl2")
          } catch (iI) {
            return null
          }
        }(iI, pI);
        if (!II) return;
        if (JI.setter) return void(II[JI.property] = JI.args[0]);
        const mI = II[JI.property],
          EI = await Promise.all(JI.args.map(Iw(rI, II)));
        ! function(II, JI) {
          if (!(null == JI ? void 0 : JI.constructor)) return;
          const {
            name: iI
          } = JI.constructor;
          if (!Jw.includes(iI)) return;
          const pI = Bg(II, iI);
          pI.includes(JI) || pI.push(JI)
        }(II, mI.apply(II, EI))
      } catch (EI) {
        mI(JI, EI)
      }
    }
    async function pw(II) {
      let {
        event: JI,
        mutation: iI,
        target: pI,
        imageMap: rI,
        canvasEventMap: mI,
        errorHandler: EI
      } = II;
      try {
        const II = mI.get(JI) || iI,
          gI = "commands" in II ? II.commands : [II];
        if ([oE.WebGL, oE.WebGL2].includes(iI.type)) {
          for (let II = 0; II < gI.length; II++) {
            const JI = gI[II];
            await iw({
              mutation: JI,
              type: iI.type,
              target: pI,
              imageMap: rI,
              errorHandler: EI
            })
          }
          return
        }
        await async function(II) {
          let {
            event: JI,
            mutations: iI,
            target: pI,
            imageMap: rI,
            errorHandler: mI
          } = II;
          const EI = pI.getContext("2d");
          if (!EI) return void mI(iI[0], new Error("Canvas context is null"));
          const gI = iI.map((async II => Promise.all(II.args.map(Iw(rI, EI)))));
          (await Promise.all(gI)).forEach(((II, pI) => {
            const gI = iI[pI];
            try {
              if (gI.setter) return void(EI[gI.property] = gI.args[0]);
              const iI = EI[gI.property];
              "drawImage" === gI.property && "string" === typeof gI.args[0] ? (rI.get(JI), iI.apply(EI, gI.args)) : iI.apply(EI, II)
            } catch (wI) {
              mI(gI, wI)
            }
          }))
        }({
          event: JI,
          mutations: gI,
          target: pI,
          imageMap: rI,
          errorHandler: EI
        })
      } catch (gI) {
        EI(iI, gI)
      }
    }
    class rw {
      constructor(II) {
        mI(this, "mediaMap", new Map), mI(this, "warn"), mI(this, "service"), mI(this, "speedService"), mI(this, "emitter"), mI(this, "getCurrentTime"), mI(this, "metadataCallbackMap", new Map), this.warn = II.warn, this.service = II.service, this.speedService = II.speedService, this.emitter = II.emitter, this.getCurrentTime = II.getCurrentTime, this.emitter.on(sE.Start, this.start.bind(this)), this.emitter.on(sE.SkipStart, this.start.bind(this)), this.emitter.on(sE.Pause, this.pause.bind(this)), this.emitter.on(sE.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((JI, iI) => {
          this.syncTargetWithState(iI), II.pause && iI.pause()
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
          time: JI,
          target: iI,
          mediaState: pI
        } = II;
        if (pI.isPlaying) {
          const II = (JI - pI.lastInteractionTimeOffset) / 1e3 * pI.playbackRate,
            rI = "duration" in iI && iI.duration;
          if (Number.isNaN(rI)) return void this.waitForMetadata(iI);
          let mI = pI.currentTimeAtLastInteraction + II;
          iI.loop && !1 !== rI && (mI %= rI), iI.currentTime = mI
        } else iI.pause(), iI.currentTime = pI.currentTimeAtLastInteraction
      }
      waitForMetadata(II) {
        if (this.metadataCallbackMap.has(II)) return;
        if (!("addEventListener" in II)) return;
        const JI = () => {
          this.metadataCallbackMap.delete(II);
          const JI = this.mediaMap.get(II);
          JI && this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: JI
          })
        };
        this.metadataCallbackMap.set(II, JI), II.addEventListener("loadedmetadata", JI, {
          once: !0
        })
      }
      getMediaStateFromMutation(II) {
        let {
          target: JI,
          timeOffset: iI,
          mutation: pI
        } = II;
        const rI = this.mediaMap.get(JI),
          {
            type: mI,
            playbackRate: EI,
            currentTime: gI,
            muted: wI,
            volume: MI,
            loop: uI
          } = pI;
        return {
          isPlaying: mI === fE.Play || mI !== fE.Pause && ((null == rI ? void 0 : rI.isPlaying) || null !== JI.getAttribute("autoplay")),
          currentTimeAtLastInteraction: gI ?? (null == rI ? void 0 : rI.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: iI,
          playbackRate: EI ?? (null == rI ? void 0 : rI.playbackRate) ?? 1,
          volume: MI ?? (null == rI ? void 0 : rI.volume) ?? 1,
          muted: wI ?? (null == rI ? void 0 : rI.muted) ?? null === JI.getAttribute("muted"),
          loop: uI ?? (null == rI ? void 0 : rI.loop) ?? null === JI.getAttribute("loop")
        }
      }
      syncTargetWithState(II) {
        const JI = this.mediaMap.get(II);
        if (!JI) return;
        const {
          muted: iI,
          loop: pI,
          volume: rI,
          isPlaying: mI
        } = JI, EI = this.service.state.matches("paused"), gI = JI.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: II,
            mediaState: JI
          }), II.volume !== rI && (II.volume = rI), II.muted = iI, II.loop = pI, II.playbackRate !== gI && (II.playbackRate = gI), mI && !EI ? II.play() : II.pause()
        } catch (wI) {
          this.warn(`Failed to replay media interactions: ${wI.message||wI}`)
        }
      }
      addMediaElements(II, JI, iI) {
        if (!["AUDIO", "VIDEO"].includes(II.nodeName)) return;
        const pI = II,
          rI = iI.getMeta(pI);
        if (!rI || !("attributes" in rI)) return;
        const mI = this.service.state.matches("paused"),
          EI = rI.attributes;
        let gI = !1;
        gI = EI.rr_mediaState ? "played" === EI.rr_mediaState : null !== pI.getAttribute("autoplay"), gI && mI && pI.pause();
        let wI = 1;
        "number" === typeof EI.rr_mediaPlaybackRate && (wI = EI.rr_mediaPlaybackRate);
        let MI = !1;
        MI = "boolean" === typeof EI.rr_mediaMuted ? EI.rr_mediaMuted : null !== pI.getAttribute("muted");
        let uI = !1;
        uI = "boolean" === typeof EI.rr_mediaLoop ? EI.rr_mediaLoop : null !== pI.getAttribute("loop");
        let xI = 1;
        "number" === typeof EI.rr_mediaVolume && (xI = EI.rr_mediaVolume);
        let kI = 0;
        "number" === typeof EI.rr_mediaCurrentTime && (kI = EI.rr_mediaCurrentTime), this.mediaMap.set(pI, {
          isPlaying: gI,
          currentTimeAtLastInteraction: kI,
          lastInteractionTimeOffset: JI,
          playbackRate: wI,
          volume: xI,
          muted: MI,
          loop: uI
        }), this.syncTargetWithState(pI)
      }
      mediaMutation(II) {
        let {
          target: JI,
          timeOffset: iI,
          mutation: pI
        } = II;
        this.mediaMap.set(JI, this.getMediaStateFromMutation({
          target: JI,
          timeOffset: iI,
          mutation: pI
        })), this.syncTargetWithState(JI)
      }
      isSupportedMediaElement(II) {
        return ["AUDIO", "VIDEO"].includes(II.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function mw(II, JI) {
      if ("DIALOG" !== II.nodeName || II instanceof pm) return;
      const iI = II,
        pI = iI.open,
        rI = pI && iI.matches("dialog:modal"),
        mI = iI.getAttribute("rr_open_mode"),
        EI = "string" === typeof(null == JI ? void 0 : JI.attributes.open) || "string" === typeof iI.getAttribute("open"),
        gI = "modal" === mI;
      pI && !(rI && "non-modal" === mI || !rI && gI) || (iI.isConnected ? (pI && iI.close(), EI && (gI ? iI.showModal() : iI.show())) : console.warn("dialog is not attached to the dom", iI))
    }

    function Ew(II, JI) {
      if ("DIALOG" !== II.nodeName || II instanceof pm) return;
      const iI = II;
      iI.isConnected ? null === JI.attributes.open && (iI.removeAttribute("open"), iI.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", iI)
    }
    const gw = function(II) {
        return {
          all: II = II || new Map,
          on: function(JI, iI) {
            var pI = II.get(JI);
            pI ? pI.push(iI) : II.set(JI, [iI])
          },
          off: function(JI, iI) {
            var pI = II.get(JI);
            pI && (iI ? pI.splice(pI.indexOf(iI) >>> 0, 1) : II.set(JI, []))
          },
          emit: function(JI, iI) {
            var pI = II.get(JI);
            pI && pI.slice().map((function(II) {
              II(iI)
            })), (pI = II.get("*")) && pI.slice().map((function(II) {
              II(JI, iI)
            }))
          }
        }
      },
      ww = "[replayer]",
      Mw = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function uw(II) {
      return II.type == bE.IncrementalSnapshot && (II.data.source == WE.TouchMove || II.data.source == WE.MouseInteraction && II.data.type == GE.TouchStart)
    }
    class xw {
      constructor(II, JI) {
        var iI = this;
        if (mI(this, "wrapper"), mI(this, "iframe"), mI(this, "UNSAFE_replayCanvas", !1), mI(this, "service"), mI(this, "speedService"), mI(this, "config"), mI(this, "usingVirtualDom", !1), mI(this, "virtualDom", new nm), mI(this, "mouse"), mI(this, "mouseTail", null), mI(this, "tailPositions", []), mI(this, "emitter", gw()), mI(this, "nextUserInteractionEvent"), mI(this, "legacy_missingNodeRetryMap", {}), mI(this, "cache", Bi()), mI(this, "imageMap", new Map), mI(this, "canvasEventMap", new Map), mI(this, "mirror", CI()), mI(this, "styleMirror", new CE), mI(this, "mediaManager"), mI(this, "firstFullSnapshot", null), mI(this, "newDocumentQueue", []), mI(this, "mousePos", null), mI(this, "touchActive", null), mI(this, "lastMouseDownEvent", null), mI(this, "lastHoveredRootNode"), mI(this, "lastSelectionData", null), mI(this, "constructedStyleMutations", []), mI(this, "adoptedStyleSheets", []), mI(this, "handleResize", (II => {
            this.iframe.style.display = "inherit";
            for (const JI of [this.mouseTail, this.iframe]) JI && (JI.setAttribute("width", String(II.width)), JI.setAttribute("height", String(II.height)))
          })), mI(this, "applyEventsSynchronously", (II => {
            for (const JI of II) {
              switch (JI.type) {
                case bE.DomContentLoaded:
                case bE.Load:
                  continue;
                case bE.FullSnapshot:
                case bE.Meta:
                case bE.Plugin:
                case bE.IncrementalSnapshot:
              }
              this.getCastFn(JI, !0)()
            }
          })), mI(this, "getCastFn", (function(II) {
            let JI, pI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (II.type) {
              case bE.DomContentLoaded:
              case bE.Load:
                break;
              case bE.Custom:
                JI = () => {
                  iI.emitter.emit(sE.CustomEvent, II)
                };
                break;
              case bE.Meta:
                JI = () => iI.emitter.emit(sE.Resize, {
                  width: II.data.width,
                  height: II.data.height
                });
                break;
              case bE.FullSnapshot:
                JI = () => {
                  var JI;
                  if (iI.firstFullSnapshot) {
                    if (iI.firstFullSnapshot === II) return void(iI.firstFullSnapshot = !0)
                  } else iI.firstFullSnapshot = !0;
                  iI.mediaManager.reset(), iI.styleMirror.reset(), iI.rebuildFullSnapshot(II, pI), null == (JI = iI.iframe.contentWindow) || JI.scrollTo(II.data.initialOffset)
                };
                break;
              case bE.IncrementalSnapshot:
                JI = () => {
                  if (iI.applyIncremental(II, pI), !pI && (II === iI.nextUserInteractionEvent && (iI.nextUserInteractionEvent = null, iI.backToNormal()), iI.config.skipInactive && !iI.nextUserInteractionEvent)) {
                    for (const JI of iI.service.state.context.events)
                      if (!(JI.timestamp <= II.timestamp) && iI.isUserInteraction(JI)) {
                        JI.delay - II.delay > iI.config.inactivePeriodThreshold * iI.speedService.state.context.timer.speed && (iI.nextUserInteractionEvent = JI);
                        break
                      } if (iI.nextUserInteractionEvent) {
                      const JI = iI.nextUserInteractionEvent.delay - II.delay,
                        pI = {
                          speed: Math.min(Math.round(JI / 5e3), iI.config.maxSpeed)
                        };
                      iI.speedService.send({
                        type: "FAST_FORWARD",
                        payload: pI
                      }), iI.emitter.emit(sE.SkipStart, pI)
                    }
                  }
                }
            }
            return () => {
              JI && JI();
              for (const JI of iI.config.plugins || []) JI.handler && JI.handler(II, pI, {
                replayer: iI
              });
              iI.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: II
                }
              });
              const rI = iI.service.state.context.events.length - 1;
              if (!iI.config.liveMode && II === iI.service.state.context.events[rI]) {
                const JI = () => {
                  rI < iI.service.state.context.events.length - 1 || (iI.backToNormal(), iI.service.send("END"), iI.emitter.emit(sE.Finish))
                };
                let pI = 50;
                II.type === bE.IncrementalSnapshot && II.data.source === WE.MouseMove && II.data.positions.length && (pI += Math.max(0, -II.data.positions[0].timeOffset)), setTimeout(JI, pI)
              }
              iI.emitter.emit(sE.EventCast, II)
            }
          })), !(null == JI ? void 0 : JI.liveMode) && II.length < 2) throw new Error("Replayer need at least 2 events.");
        const pI = {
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
          mouseTail: Mw,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, pI, JI), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(sE.Resize, this.handleResize), this.setupDom();
        for (const mI of this.config.plugins || []) mI.getMirror && mI.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(sE.Flush, (() => {
          if (this.usingVirtualDom) {
            const iI = {
              mirror: this.mirror,
              applyCanvas: (II, JI, iI) => {
                pw({
                  event: II,
                  mutation: JI,
                  target: iI,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (II, JI) => {
                II.source === WE.StyleSheetRule ? this.applyStyleSheetRule(II, JI) : II.source === WE.StyleDeclaration && this.applyStyleDeclaration(II, JI)
              },
              afterAppend: (II, JI) => {
                for (const iI of this.config.plugins || []) iI.onBuild && iI.onBuild(II, {
                  id: JI,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              hm(this.iframe.contentDocument, this.virtualDom, iI, this.virtualDom.mirror)
            } catch (II) {
              this.warn(II)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const II in this.legacy_missingNodeRetryMap) try {
                const JI = this.legacy_missingNodeRetryMap[II],
                  pI = Km(JI.node, this.mirror, this.virtualDom.mirror);
                hm(pI, JI.node, iI, this.virtualDom.mirror), JI.node = pI
              } catch (JI) {
                this.warn(JI)
              }
            this.constructedStyleMutations.forEach((II => {
              this.applyStyleSheetMutation(II)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((II => {
              this.applyAdoptedStyleSheet(II)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [II, JI] = this.lastMouseDownEvent;
            II.dispatchEvent(JI)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(sE.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const rI = new Gg([], {
          speed: this.config.speed
        });
        this.service = vg({
          events: II.map((II => JI && JI.unpackFn ? JI.unpackFn(II) : II)).sort(((II, JI) => II.timestamp - JI.timestamp)),
          timer: rI,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((II => {
          this.emitter.emit(sE.StateChange, {
            player: II
          })
        })), this.speedService = lg(Qg({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: rI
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
            setSpeed: (II, JI) => {
              "payload" in JI && II.timer.setSpeed(JI.payload.speed)
            },
            recordSpeed: Tg({
              normalSpeed: II => II.timer.speed
            }),
            restoreSpeed: II => {
              II.timer.setSpeed(II.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((II => {
          this.emitter.emit(sE.StateChange, {
            speed: II
          })
        })), this.mediaManager = new rw({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const EI = this.service.state.context.events.find((II => II.type === bE.Meta)),
          gI = this.service.state.context.events.find((II => II.type === bE.FullSnapshot));
        if (EI) {
          const {
            width: II,
            height: JI
          } = EI.data;
          setTimeout((() => {
            this.emitter.emit(sE.Resize, {
              width: II,
              height: JI
            })
          }), 0)
        }
        gI && setTimeout((() => {
          var II;
          this.firstFullSnapshot || (this.firstFullSnapshot = gI, this.rebuildFullSnapshot(gI), null == (II = this.iframe.contentWindow) || II.scrollTo(gI.data.initialOffset))
        }), 1), this.service.state.context.events.find(uw) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(II, JI) {
        return this.emitter.on(II, JI), this
      }
      off(II, JI) {
        return this.emitter.off(II, JI), this
      }
      setConfig(II) {
        Object.keys(II).forEach((JI => {
          II[JI], this.config[JI] = II[JI]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof II.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: II.speed
          }
        }), "undefined" !== typeof II.mouseTail && (!1 === II.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const II = this.service.state.context.events[0],
          JI = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: II.timestamp,
          endTime: JI.timestamp,
          totalTime: JI.timestamp - II.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: II,
          events: JI
        } = this.service.state.context;
        return II - JI[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var JI, iI;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: II
          }
        }), null == (iI = null == (JI = this.iframe.contentDocument) ? void 0 : JI.getElementsByTagName("html")[0]) || iI.classList.remove("rrweb-paused"), this.emitter.emit(sE.Start)
      }
      pause(II) {
        var JI, iI;
        void 0 === II && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof II && (this.play(II), this.service.send({
          type: "PAUSE"
        })), null == (iI = null == (JI = this.iframe.contentDocument) ? void 0 : JI.getElementsByTagName("html")[0]) || iI.classList.add("rrweb-paused"), this.emitter.emit(sE.Pause)
      }
      resume() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(II), this.emitter.emit(sE.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(sE.Destroy)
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
        const JI = this.config.unpackFn ? this.config.unpackFn(II) : II;
        uw(JI) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: JI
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
        this.cache = Bi()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(II) {
          var JI;
          if (!II.root.isConnected) throw new Error(Ip);
          const iI = II.root.ownerDocument.createElement("iframe");
          for (const [rI, mI] of Object.entries(II.iframeAttributes || {})) "sandbox" !== rI && iI.setAttribute(rI, mI);
          iI.setAttribute("sandbox", "allow-same-origin"), II.root.appendChild(iI);
          const pI = iI.contentDocument;
          if (!pI || !iI.contentWindow) throw null == (JI = iI.parentNode) || JI.removeChild(iI), new Error(Ip);
          return Jp.add(pI), iI
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Wg(this.iframe.contentWindow, this.iframe.contentDocument), LE(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const iI = [],
          pI = new Set,
          rI = (JI, rI) => {
            if ("DIALOG" === JI.nodeName && pI.add(JI), this.collectIframeAndAttachDocument(iI, JI), this.mediaManager.isSupportedMediaElement(JI)) {
              const {
                events: iI
              } = this.service.state.context;
              this.mediaManager.addMediaElements(JI, II.timestamp - iI[0].timestamp, this.mirror)
            }
            for (const II of this.config.plugins || []) II.onBuild && II.onBuild(JI, {
              id: rI,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Ep(II.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: rI,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), rI(this.iframe.contentDocument, II.data.node.id);
        for (const {
            mutationInQueue: gI,
            builtNode: wI
          }
          of iI) this.attachDocumentToIframe(gI, wI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== gI));
        const {
          documentElement: mI,
          head: EI
        } = this.iframe.contentDocument;
        this.insertStyleRules(mI, EI), pI.forEach((II => mw(II))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(sE.FullsnapshotRebuilded, II), JI || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(II, JI) {
        var iI;
        const pI = (rI = this.config.blockClass, [`.${rI} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var rI;
        if (this.config.pauseAnimation && pI.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), pI.length)
          if (this.usingVirtualDom) {
            const iI = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(iI, Sm(iI, this.virtualDom.unserializedId)), II.insertBefore(iI, JI), iI.rules.push({
              source: WE.StyleSheetRule,
              adds: pI.map(((II, JI) => ({
                rule: II,
                index: JI
              })))
            })
          } else {
            const rI = document.createElement("style");
            II.insertBefore(rI, JI);
            for (let II = 0; II < pI.length; II++) null == (iI = rI.sheet) || iI.insertRule(pI[II], II)
          }
      }
      attachDocumentToIframe(II, JI) {
        const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          pI = [],
          rI = new Set,
          mI = (II, mI) => {
            "DIALOG" === II.nodeName && rI.add(II), this.collectIframeAndAttachDocument(pI, II);
            const EI = iI.getMeta(II);
            if ((null == EI ? void 0 : EI.type) === tE.Element && "HTML" === (null == EI ? void 0 : EI.tagName.toUpperCase())) {
              const {
                documentElement: II,
                head: iI
              } = JI.contentDocument;
              this.insertStyleRules(II, iI)
            }
            if (!this.usingVirtualDom)
              for (const JI of this.config.plugins || []) JI.onBuild && JI.onBuild(II, {
                id: mI,
                replayer: this
              })
          };
        mp(II.node, {
          doc: JI.contentDocument,
          mirror: iI,
          hackCss: !0,
          skipChild: !1,
          afterAppend: mI,
          cache: this.cache
        }), mI(JI.contentDocument, II.node.id);
        for (const {
            mutationInQueue: EI,
            builtNode: gI
          }
          of pI) this.attachDocumentToIframe(EI, gI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== EI));
        rI.forEach((II => mw(II)))
      }
      collectIframeAndAttachDocument(II, JI) {
        if (qE(JI, this.mirror)) {
          const iI = this.newDocumentQueue.find((II => II.parentId === this.mirror.getId(JI)));
          iI && II.push({
            mutationInQueue: iI,
            builtNode: JI
          })
        }
      }
      waitForStylesheetLoad() {
        var II;
        const JI = null == (II = this.iframe.contentDocument) ? void 0 : II.head;
        if (JI) {
          const II = new Set;
          let iI, pI = this.service.state;
          const rI = () => {
            pI = this.service.state
          };
          this.emitter.on(sE.Start, rI), this.emitter.on(sE.Pause, rI);
          const mI = () => {
            this.emitter.off(sE.Start, rI), this.emitter.off(sE.Pause, rI)
          };
          JI.querySelectorAll('link[rel="stylesheet"]').forEach((JI => {
            JI.sheet || (II.add(JI), JI.addEventListener("load", (() => {
              II.delete(JI), 0 === II.size && -1 !== iI && (pI.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(sE.LoadStylesheetEnd), iI && clearTimeout(iI), mI())
            })))
          })), II.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(sE.LoadStylesheetStart), iI = setTimeout((() => {
            pI.matches("playing") && this.play(this.getCurrentTime()), iI = -1, mI()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const II = [];
        for (const JI of this.service.state.context.events)
          if (JI.type === bE.IncrementalSnapshot && JI.data.source === WE.CanvasMutation) {
            II.push(this.deserializeAndPreloadCanvasEvents(JI.data, JI));
            ("commands" in JI.data ? JI.data.commands : [JI.data]).forEach((II => {
              this.preloadImages(II, JI)
            }))
          } return Promise.all(II)
      }
      preloadImages(II, JI) {
        if ("drawImage" === II.property && "string" === typeof II.args[0] && !this.imageMap.has(JI)) {
          const II = document.createElement("canvas"),
            JI = II.getContext("2d"),
            iI = null == JI ? void 0 : JI.createImageData(II.width, II.height);
          null == JI || JI.putImageData(iI, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(II, JI) {
        if (!this.canvasEventMap.has(JI)) {
          const iI = {
            isUnchanged: !0
          };
          if ("commands" in II) {
            const pI = await Promise.all(II.commands.map((async II => {
              const JI = await Promise.all(II.args.map(Iw(this.imageMap, null, iI)));
              return {
                ...II,
                args: JI
              }
            })));
            !1 === iI.isUnchanged && this.canvasEventMap.set(JI, {
              ...II,
              commands: pI
            })
          } else {
            const pI = await Promise.all(II.args.map(Iw(this.imageMap, null, iI)));
            !1 === iI.isUnchanged && this.canvasEventMap.set(JI, {
              ...II,
              args: pI
            })
          }
        }
      }
      applyIncremental(II, JI) {
        var iI, pI, rI;
        const {
          data: mI
        } = II;
        switch (mI.source) {
          case WE.Mutation:
            try {
              this.applyMutation(mI, JI)
            } catch (EI) {
              this.warn(`Exception in mutation ${EI.message||EI}`, mI)
            }
            break;
          case WE.Drag:
          case WE.TouchMove:
          case WE.MouseMove:
            if (JI) {
              const II = mI.positions[mI.positions.length - 1];
              this.mousePos = {
                x: II.x,
                y: II.y,
                id: II.id,
                debugData: mI
              }
            } else mI.positions.forEach((iI => {
              const pI = {
                doAction: () => {
                  this.moveAndHover(iI.x, iI.y, iI.id, JI, mI)
                },
                delay: iI.timeOffset + II.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(pI)
            })), this.timer.addAction({
              doAction() {},
              delay: II.delay - (null == (iI = mI.positions[0]) ? void 0 : iI.timeOffset)
            });
            break;
          case WE.MouseInteraction: {
            if (-1 === mI.id) break;
            const II = new Event(NI(GE[mI.type])),
              iI = this.mirror.YG(mI.id);
            if (!iI) return this.debugNodeNotFound(mI, mI.id);
            this.emitter.emit(sE.MouseInteraction, {
              type: mI.type,
              target: iI
            });
            const {
              triggerFocus: pI
            } = this.config;
            switch (mI.type) {
              case GE.Blur:
                "blur" in iI && iI.blur();
                break;
              case GE.Focus:
                pI && iI.focus && iI.focus({
                  preventScroll: !0
                });
                break;
              case GE.Click:
              case GE.TouchStart:
              case GE.TouchEnd:
              case GE.MouseDown:
              case GE.MouseUp:
                JI ? (mI.type === GE.TouchStart ? this.touchActive = !0 : mI.type === GE.TouchEnd && (this.touchActive = !1), mI.type === GE.MouseDown ? this.lastMouseDownEvent = [iI, II] : mI.type === GE.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: mI.x || 0,
                  y: mI.y || 0,
                  id: mI.id,
                  debugData: mI
                }) : (mI.type === GE.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(mI.x || 0, mI.y || 0, mI.id, JI, mI), mI.type === GE.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : mI.type === GE.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : mI.type === GE.TouchEnd ? this.mouse.classList.remove("touch-active") : iI.dispatchEvent(II));
                break;
              case GE.TouchCancel:
                JI ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                iI.dispatchEvent(II)
            }
            break
          }
          case WE.Scroll:
            if (-1 === mI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.YG(mI.id);
              if (!II) return this.debugNodeNotFound(mI, mI.id);
              II.scrollData = mI;
              break
            }
            this.applyScroll(mI, JI);
            break;
          case WE.ViewportResize:
            this.emitter.emit(sE.Resize, {
              width: mI.width,
              height: mI.height
            });
            break;
          case WE.Input:
            if (-1 === mI.id) break;
            if (this.usingVirtualDom) {
              const II = this.virtualDom.mirror.YG(mI.id);
              if (!II) return this.debugNodeNotFound(mI, mI.id);
              II.inputData = mI;
              break
            }
            this.applyInput(mI);
            break;
          case WE.MediaInteraction: {
            const JI = this.usingVirtualDom ? this.virtualDom.mirror.YG(mI.id) : this.mirror.YG(mI.id);
            if (!JI) return this.debugNodeNotFound(mI, mI.id);
            const iI = JI,
              {
                events: pI
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: iI,
              timeOffset: II.timestamp - pI[0].timestamp,
              mutation: mI
            });
            break
          }
          case WE.StyleSheetRule:
          case WE.StyleDeclaration:
            this.usingVirtualDom ? mI.styleId ? this.constructedStyleMutations.push(mI) : mI.id && (null == (pI = this.virtualDom.mirror.YG(mI.id)) || pI.rules.push(mI)) : this.applyStyleSheetMutation(mI);
            break;
          case WE.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const JI = this.virtualDom.mirror.YG(mI.id);
              if (!JI) return this.debugNodeNotFound(mI, mI.id);
              JI.canvasMutations.push({
                event: II,
                mutation: mI
              })
            } else {
              const JI = this.mirror.YG(mI.id);
              if (!JI) return this.debugNodeNotFound(mI, mI.id);
              pw({
                event: II,
                mutation: mI,
                target: JI,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case WE.Font:
            try {
              const II = new FontFace(mI.family, mI.buffer ? new Uint8Array(JSON.parse(mI.fontSource)) : mI.fontSource, mI.descriptors);
              null == (rI = this.iframe.contentDocument) || rI.fonts.add(II)
            } catch (EI) {
              this.warn(EI)
            }
            break;
          case WE.Selection:
            if (JI) {
              this.lastSelectionData = mI;
              break
            }
            this.applySelection(mI);
            break;
          case WE.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(mI) : this.applyAdoptedStyleSheet(mI)
        }
      }
      applyMutation(II, JI) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && JI && (this.usingVirtualDom = !0, sm(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const wI in this.legacy_missingNodeRetryMap) try {
            const II = this.legacy_missingNodeRetryMap[wI],
              JI = fm(II.node, this.virtualDom, this.mirror);
            JI && (II.node = JI)
          } catch (gI) {
            this.warn(gI)
          }
        const iI = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        II.removes = II.removes.filter((JI => !!iI.YG(JI.id) || (this.warnNodeNotFound(II, JI.id), !1))), II.removes.forEach((JI => {
          var pI;
          const rI = iI.YG(JI.id);
          if (!rI) return;
          let mI = iI.YG(JI.parentId);
          if (!mI) return this.warnNodeNotFound(II, JI.parentId);
          if (JI.isShadow && KE(mI) && (mI = mI.shadowRoot), iI.removeNodeFromMap(rI), mI) try {
            mI.removeChild(rI), this.usingVirtualDom && "#text" === rI.nodeName && "STYLE" === mI.nodeName && (null == (pI = mI.rules) ? void 0 : pI.length) > 0 && (mI.rules = [])
          } catch (gI) {
            if (!(gI instanceof DOMException)) throw gI;
            this.warn("parent could not remove child in mutation", mI, rI, II)
          }
        }));
        const pI = {
            ...this.legacy_missingNodeRetryMap
          },
          rI = [],
          mI = II => {
            var JI, mI;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let EI = iI.YG(II.parentId);
            if (!EI) return II.node.type === tE.Document ? this.newDocumentQueue.push(II) : rI.push(II);
            II.node.isShadow && (KE(EI) || EI.attachShadow({
              mode: "open"
            }), EI = EI.shadowRoot);
            let gI = null,
              wI = null;
            if (II.previousId && (gI = iI.YG(II.previousId)), II.nextId && (wI = iI.YG(II.nextId)), (II => {
                let JI = null;
                return II.nextId && (JI = iI.YG(II.nextId)), null !== II.nextId && void 0 !== II.nextId && -1 !== II.nextId && !JI
              })(II)) return rI.push(II);
            if (II.node.rootId && !iI.YG(II.node.rootId)) return;
            const MI = II.node.rootId ? iI.YG(II.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (qE(EI, iI)) return void this.attachDocumentToIframe(II, EI);
            const uI = (II, JI) => {
                if (!this.usingVirtualDom) {
                  mw(II);
                  for (const iI of this.config.plugins || []) iI.onBuild && iI.onBuild(II, {
                    id: JI,
                    replayer: this
                  })
                }
              },
              xI = mp(II.node, {
                doc: MI,
                mirror: iI,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: uI
              });
            if (-1 === II.previousId || -1 === II.nextId) return void(pI[II.node.id] = {
              node: xI,
              mutation: II
            });
            const kI = iI.getMeta(EI);
            if (kI && kI.type === tE.Element && II.node.type === tE.Text) {
              const II = Array.isArray(EI.childNodes) ? EI.childNodes : Array.from(EI.childNodes);
              if ("textarea" === kI.tagName)
                for (const JI of II) JI.nodeType === EI.TEXT_NODE && EI.removeChild(JI);
              else if ("style" === kI.tagName && 1 === II.length)
                for (const JI of II) JI.nodeType !== EI.TEXT_NODE || iI.hasNode(JI) || (xI.textContent = JI.textContent, EI.removeChild(JI))
            } else if ((null == kI ? void 0 : kI.type) === tE.Document) {
              const iI = EI;
              II.node.type === tE.DocumentType && (null == (JI = iI.childNodes[0]) ? void 0 : JI.nodeType) === Node.DOCUMENT_TYPE_NODE && iI.removeChild(iI.childNodes[0]), "HTML" === xI.nodeName && iI.documentElement && iI.removeChild(iI.documentElement)
            }
            if (gI && gI.nextSibling && gI.nextSibling.parentNode ? EI.insertBefore(xI, gI.nextSibling) : wI && wI.parentNode ? EI.contains(wI) ? EI.insertBefore(xI, wI) : EI.insertBefore(xI, null) : EI.appendChild(xI), uI(xI, II.node.id), this.usingVirtualDom && "#text" === xI.nodeName && "STYLE" === EI.nodeName && (null == (mI = EI.rules) ? void 0 : mI.length) > 0 && (EI.rules = []), qE(xI, this.mirror)) {
              const II = this.mirror.getId(xI),
                JI = this.newDocumentQueue.find((JI => JI.parentId === II));
              JI && (this.attachDocumentToIframe(JI, xI), this.newDocumentQueue = this.newDocumentQueue.filter((II => II !== JI)))
            }(II.previousId || II.nextId) && this.legacy_resolveMissingNode(pI, EI, xI, II)
          };
        II.adds.forEach((II => {
          mI(II)
        }));
        const EI = Date.now();
        for (; rI.length;) {
          const II = XE(rI);
          if (rI.length = 0, Date.now() - EI > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", II);
            break
          }
          for (const JI of II) {
            iI.YG(JI.value.parentId) ? HE(JI, (II => {
              mI(II)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", JI)
          }
        }
        Object.keys(pI).length && Object.assign(this.legacy_missingNodeRetryMap, pI), nE(II.texts).forEach((JI => {
          var pI;
          const rI = iI.YG(JI.id);
          if (!rI) {
            if (II.removes.find((II => II.id === JI.id))) return;
            return this.warnNodeNotFound(II, JI.id)
          }
          const mI = rI.parentElement;
          if (JI.value && mI && "STYLE" === mI.tagName ? rI.textContent = zi(JI.value, this.cache) : rI.textContent = JI.value, this.usingVirtualDom) {
            const II = rI.parentNode;
            (null == (pI = null == II ? void 0 : II.rules) ? void 0 : pI.length) > 0 && (II.rules = [])
          }
        })), II.attributes.forEach((JI => {
          var pI;
          const rI = iI.YG(JI.id);
          if (!rI) {
            if (II.removes.find((II => II.id === JI.id))) return;
            return this.warnNodeNotFound(II, JI.id)
          }
          for (const II in JI.attributes)
            if ("string" === typeof II) {
              const EI = JI.attributes[II];
              if (null === EI) rI.removeAttribute(II), "open" === II && Ew(rI, JI);
              else if ("string" === typeof EI) try {
                if ("_cssText" === II && ("LINK" === rI.nodeName || "STYLE" === rI.nodeName)) try {
                  const II = iI.getMeta(rI),
                    pI = mp({
                      ...II,
                      attributes: {
                        ...II.attributes,
                        ...JI.attributes
                      }
                    }, {
                      doc: rI.ownerDocument,
                      mirror: iI,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(II.attributes, JI.attributes);
                  const mI = rI.nextSibling,
                    EI = rI.parentNode;
                  if (pI && EI) {
                    EI.removeChild(rI), EI.insertBefore(pI, mI), iI.replace(JI.id, pI);
                    break
                  }
                } catch (mI) {}
                if ("value" === II && "TEXTAREA" === rI.nodeName) {
                  const II = rI;
                  II.childNodes.forEach((JI => II.removeChild(JI)));
                  const JI = null == (pI = rI.ownerDocument) ? void 0 : pI.createTextNode(EI);
                  JI && II.appendChild(JI)
                } else rI.setAttribute(II, EI);
                "rr_open_mode" === II && "DIALOG" === rI.nodeName && mw(rI, JI)
              } catch (gI) {
                this.warn("An error occurred may due to the checkout feature.", gI)
              } else if ("style" === II) {
                const II = EI,
                  JI = rI;
                for (const iI in II)
                  if (!1 === II[iI]) JI.style.removeProperty(iI);
                  else if (II[iI] instanceof Array) {
                  const pI = II[iI];
                  JI.style.setProperty(iI, pI[0], pI[1])
                } else {
                  const pI = II[iI];
                  JI.style.setProperty(iI, pI)
                }
              }
            }
        }))
      }
      applyScroll(II, JI) {
        var iI, pI;
        const rI = this.mirror.YG(II.id);
        if (!rI) return this.debugNodeNotFound(II, II.id);
        const mI = this.mirror.getMeta(rI);
        if (rI === this.iframe.contentDocument) null == (iI = this.iframe.contentWindow) || iI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: JI ? "auto" : "smooth"
        });
        else if ((null == mI ? void 0 : mI.type) === tE.Document) null == (pI = rI.defaultView) || pI.scrollTo({
          top: II.y,
          left: II.x,
          behavior: JI ? "auto" : "smooth"
        });
        else try {
          rI.scrollTo({
            top: II.y,
            left: II.x,
            behavior: JI ? "auto" : "smooth"
          })
        } catch (EI) {}
      }
      applyInput(II) {
        const JI = this.mirror.YG(II.id);
        if (!JI) return this.debugNodeNotFound(II, II.id);
        try {
          JI.checked = II.isChecked, JI.value = II.text
        } catch (iI) {}
      }
      applySelection(II) {
        try {
          const JI = new Set,
            iI = II.Lk.map((II => {
              let {
                start: iI,
                startOffset: pI,
                end: rI,
                endOffset: mI
              } = II;
              const EI = this.mirror.YG(iI),
                gI = this.mirror.YG(rI);
              if (!EI || !gI) return;
              const wI = new Range;
              wI.setStart(EI, pI), wI.setEnd(gI, mI);
              const MI = EI.ownerDocument,
                uI = null == MI ? void 0 : MI.getSelection();
              return uI && JI.add(uI), {
                range: wI,
                selection: uI
              }
            }));
          JI.forEach((II => II.removeAllRanges())), iI.forEach((II => {
            var JI;
            return II && (null == (JI = II.selection) ? void 0 : JI.addRange(II.range))
          }))
        } catch (JI) {}
      }
      applyStyleSheetMutation(II) {
        var JI;
        let iI = null;
        II.styleId ? iI = this.styleMirror.getStyle(II.styleId) : II.id && (iI = (null == (JI = this.mirror.YG(II.id)) ? void 0 : JI.sheet) || null), iI && (II.source === WE.StyleSheetRule ? this.applyStyleSheetRule(II, iI) : II.source === WE.StyleDeclaration && this.applyStyleDeclaration(II, iI))
      }
      applyStyleSheetRule(II, JI) {
        var iI, pI, rI, mI;
        if (null == (iI = II.adds) || iI.forEach((II => {
            let {
              rule: iI,
              index: pI
            } = II;
            try {
              if (Array.isArray(pI)) {
                const {
                  positions: II,
                  index: rI
                } = cE(pI), mI = yE(JI.cssRules, II);
                null == mI || mI.insertRule(iI, rI)
              } else {
                const II = void 0 === pI ? void 0 : Math.min(pI, JI.cssRules.length);
                null == JI || JI.insertRule(iI, II)
              }
            } catch (rI) {}
          })), null == (pI = II.removes) || pI.forEach((II => {
            let {
              index: iI
            } = II;
            try {
              if (Array.isArray(iI)) {
                const {
                  positions: II,
                  index: pI
                } = cE(iI), rI = yE(JI.cssRules, II);
                null == rI || rI.deleteRule(pI || 0)
              } else null == JI || JI.deleteRule(iI)
            } catch (pI) {}
          })), "string" === typeof II.replace) try {
          null == (rI = JI.replace) || rI.call(JI, II.replace)
        } catch (EI) {}
        if ("string" === typeof II.replaceSync) try {
          null == (mI = JI.replaceSync) || mI.call(JI, II.replaceSync)
        } catch (EI) {}
      }
      applyStyleDeclaration(II, JI) {
        if (II.set) {
          const iI = yE(JI.rules, II.index);
          (null == iI ? void 0 : iI.style) && iI.style.setProperty(II.set.property, II.set.value, II.set.priority)
        }
        if (II.remove) {
          const iI = yE(JI.rules, II.index);
          (null == iI ? void 0 : iI.style) && iI.style.removeProperty(II.remove.property)
        }
      }
      applyAdoptedStyleSheet(II) {
        var JI;
        const iI = this.mirror.YG(II.id);
        if (!iI) return;
        null == (JI = II.styles) || JI.forEach((II => {
          var JI;
          let pI = null,
            rI = null;
          if (KE(iI) ? rI = (null == (JI = iI.ownerDocument) ? void 0 : JI.defaultView) || null : "#document" === iI.nodeName && (rI = iI.defaultView), rI) try {
            pI = new rI.CSSStyleSheet, this.styleMirror.add(pI, II.styleId), this.applyStyleSheetRule({
              source: WE.StyleSheetRule,
              adds: II.rules
            }, pI)
          } catch (mI) {}
        }));
        let pI = 0;
        const rI = (II, JI) => {
          const iI = JI.map((II => this.styleMirror.getStyle(II))).filter((II => null !== II));
          KE(II) ? II.shadowRoot.adoptedStyleSheets = iI : "#document" === II.nodeName && (II.adoptedStyleSheets = iI), iI.length !== JI.length && pI < 10 && (setTimeout((() => rI(II, JI)), 0 + 100 * pI), pI++)
        };
        rI(iI, II.styleIds)
      }
      legacy_resolveMissingNode(II, JI, iI, pI) {
        const {
          previousId: rI,
          nextId: mI
        } = pI, EI = rI && II[rI], gI = mI && II[mI];
        if (EI) {
          const {
            node: pI,
            mutation: rI
          } = EI;
          JI.insertBefore(pI, iI), delete II[rI.node.id], delete this.legacy_missingNodeRetryMap[rI.node.id], (rI.previousId || rI.nextId) && this.legacy_resolveMissingNode(II, JI, pI, rI)
        }
        if (gI) {
          const {
            node: pI,
            mutation: rI
          } = gI;
          JI.insertBefore(pI, iI.nextSibling), delete II[rI.node.id], delete this.legacy_missingNodeRetryMap[rI.node.id], (rI.previousId || rI.nextId) && this.legacy_resolveMissingNode(II, JI, pI, rI)
        }
      }
      moveAndHover(II, JI, iI, pI, rI) {
        const mI = this.mirror.YG(iI);
        if (!mI) return this.debugNodeNotFound(rI, iI);
        const EI = ZE(mI, this.iframe),
          gI = II * EI.absoluteScale + EI.x,
          wI = JI * EI.absoluteScale + EI.y;
        this.mouse.style.left = `${gI}px`, this.mouse.style.top = `${wI}px`, pI || this.drawMouseTail({
          x: gI,
          y: wI
        }), this.hoverElements(mI)
      }
      drawMouseTail(II) {
        if (!this.mouseTail) return;
        const {
          lineCap: JI,
          lineWidth: iI,
          strokeStyle: pI,
          duration: rI
        } = !0 === this.config.mouseTail ? Mw : Object.assign({}, Mw, this.config.mouseTail), mI = () => {
          if (!this.mouseTail) return;
          const II = this.mouseTail.getContext("2d");
          II && this.tailPositions.length && (II.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), II.beginPath(), II.lineWidth = iI, II.lineCap = JI, II.strokeStyle = pI, II.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((JI => II.lineTo(JI.x, JI.y))), II.stroke())
        };
        this.tailPositions.push(II), mI(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((JI => JI !== II)), mI()
        }), rI / this.speedService.state.context.timer.speed)
      }
      hoverElements(II) {
        var JI;
        null == (JI = this.lastHoveredRootNode || this.iframe.contentDocument) || JI.querySelectorAll(".\\:hover").forEach((II => {
          II.classList.remove(":hover")
        })), this.lastHoveredRootNode = II.getRootNode();
        let iI = II;
        for (; iI;) iI.classList && iI.classList.add(":hover"), iI = iI.parentElement
      }
      isUserInteraction(II) {
        return II.type === bE.IncrementalSnapshot && (II.data.source > WE.Mutation && II.data.source <= WE.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(sE.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(II, JI) {
        this.warn(`Node with id '${JI}' not found. `, II)
      }
      warnCanvasMutationFailed(II, JI) {
        this.warn("Has error on canvas update", JI, "canvas mutation:", II)
      }
      debugNodeNotFound(II, JI) {
        this.debug(`Node with id '${JI}' not found. `, II)
      }
      warn() {
        if (this.config.showWarning) {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.config.logger.warn(ww, ...JI)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var II = arguments.length, JI = new Array(II), iI = 0; iI < II; iI++) JI[iI] = arguments[iI];
          this.config.logger.log(ww, ...JI)
        }
      }
    }
    const {
      addCustomEvent: kw
    } = bg, {
      freezePage: ew
    } = bg, {
      takeFullSnapshot: Pw
    } = bg
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);