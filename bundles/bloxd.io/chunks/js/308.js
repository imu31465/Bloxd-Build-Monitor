/*! For license information please see u1vbvt.308.11f49762.chunk.js.LICENSE.txt */
export const id = 308;
export const ids = [308];
export const modules = {
  43015: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => ZA,
      h: () => UA,
      l: () => vL
    });
    var oC, aC = Object.defineProperty,
      PC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? aC(CC, DC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: lC
      }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC),
      AC = Object.defineProperty,
      KC = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? AC(CC, DC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: lC
      }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC),
      LC = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(LC || {});
    const vC = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      bC = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      cC = {},
      hC = {};

    function kC(CC) {
      if (cC[CC]) return cC[CC];
      const DC = globalThis[CC],
        lC = DC.prototype,
        oC = CC in vC ? vC[CC] : void 0,
        aC = Boolean(oC && oC.every((CC => {
          var DC, oC;
          return Boolean(null == (oC = null == (DC = Object.getOwnPropertyDescriptor(lC, CC)) ? void 0 : DC.get) ? void 0 : oC.toString().includes("[native code]"))
        }))),
        PC = CC in bC ? bC[CC] : void 0,
        AC = Boolean(PC && PC.every((CC => {
          var DC;
          return "function" === typeof lC[CC] && (null == (DC = lC[CC]) ? void 0 : DC.toString().includes("[native code]"))
        })));
      if (aC && AC && !globalThis.Zone) return cC[CC] = DC.prototype, DC.prototype;
      try {
        const oC = document.createElement("iframe");
        oC.style.display = "none", document.body.appendChild(oC);
        const aC = oC.contentWindow;
        if (!aC) return DC.prototype;
        const PC = aC[CC].prototype;
        if (!PC) return oC.remove(), lC;
        const AC = navigator.userAgent;
        return AC.includes("Safari") && !AC.includes("Chrome") ? (oC.classList.add("rr-block"), oC.setAttribute("__rrwebUntaintedMutationObserver", ""), hC[CC] = () => oC.remove()) : oC.remove(), cC[CC] = PC
      } catch {
        return lC
      }
    }
    const QC = {};

    function rC(CC, DC, lC) {
      var oC, aC;
      const PC = null == (oC = QC[CC]) ? void 0 : oC[lC];
      if (PC) return PC.call(DC);
      const AC = kC(CC),
        KC = null == (aC = Object.getOwnPropertyDescriptor(AC, lC)) ? void 0 : aC.get;
      return KC ? ((QC[CC] || (QC[CC] = {}))[lC] = KC, KC.call(DC)) : DC[lC]
    }
    const yC = {};

    function iC(CC, DC, lC) {
      const oC = `${CC}.${String(lC)}`;
      if (yC[oC]) return yC[oC].bind(DC);
      const aC = kC(CC)[lC];
      return "function" !== typeof aC ? DC[lC] : (yC[oC] = aC, aC.bind(DC))
    }
    let XC = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (XC = () => (new Date).getTime());
    const RC = {
      ownerDocument: function(CC) {
        return rC("Node", CC, "ownerDocument")
      },
      childNodes: function(CC) {
        return rC("Node", CC, "childNodes")
      },
      parentNode: function(CC) {
        return rC("Node", CC, "parentNode")
      },
      parentElement: function(CC) {
        return rC("Node", CC, "parentElement")
      },
      textContent: function(CC) {
        return rC("Node", CC, "textContent")
      },
      firstChild: function(CC) {
        return rC("Node", CC, "firstChild")
      },
      lastChild: function(CC) {
        return rC("Node", CC, "lastChild")
      },
      nextSibling: function(CC) {
        return rC("Node", CC, "nextSibling")
      },
      previousSibling: function(CC) {
        return rC("Node", CC, "previousSibling")
      },
      contains: function(CC, DC) {
        return iC("Node", CC, "contains")(DC)
      },
      getRootNode: function(CC) {
        return iC("Node", CC, "getRootNode")()
      },
      host: function(CC) {
        return CC && "host" in CC ? rC("ShadowRoot", CC, "host") : null
      },
      styleSheets: function(CC) {
        return CC.styleSheets
      },
      shadowRoot: function(CC) {
        return CC && "shadowRoot" in CC ? rC("Element", CC, "shadowRoot") : null
      },
      querySelector: function(CC, DC) {
        return rC("Element", CC, "querySelector")(DC)
      },
      querySelectorAll: function(CC, DC) {
        return rC("Element", CC, "querySelectorAll")(DC)
      },
      nowTimestamp: XC,
      mutationObserverCtor: function() {
        return [kC("MutationObserver").constructor, hC.MutationObserver ?? (() => {})]
      },
      patch: function(CC, DC, lC) {
        try {
          if (!(DC in CC)) return () => {};
          const oC = CC[DC],
            aC = lC(oC);
          return "function" === typeof aC && (aC.prototype = aC.prototype || {}, Object.defineProperties(aC, {
            __rrweb_original__: {
              enumerable: !1,
              value: oC
            }
          })), CC[DC] = aC, () => {
            CC[DC] = oC
          }
        } catch {
          return () => {}
        }
      }
    };

    function EC(CC) {
      return CC.nodeType === CC.ELEMENT_NODE
    }

    function xC(CC) {
      const DC = CC && "host" in CC && "mode" in CC && RC.host(CC) || null;
      return Boolean(DC && "shadowRoot" in DC && RC.shadowRoot(DC) === CC)
    }

    function nC(CC) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(CC)
    }

    function wC(CC) {
      try {
        const lC = CC.rules || CC.cssRules;
        if (!lC) return null;
        let oC = CC.href;
        !oC && CC.ownerNode && (oC = CC.ownerNode.baseURI);
        const aC = Array.from(lC, (CC => uC(CC, oC))).join("");
        return (DC = aC).includes(" background-clip: text;") && !DC.includes(" -webkit-background-clip: text;") && (DC = DC.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), DC
      } catch (lC) {
        return null
      }
      var DC
    }

    function uC(CC, DC) {
      if (function(CC) {
          return "styleSheet" in CC
        }(CC)) {
        let DC;
        try {
          DC = wC(CC.styleSheet) || function(CC) {
            const {
              cssText: DC
            } = CC;
            if (DC.split('"').length < 3) return DC;
            const lC = ["@import", `url(${JSON.stringify(CC.href)})`];
            return "" === CC.layerName ? lC.push("layer") : CC.layerName && lC.push(`layer(${CC.layerName})`), CC.supportsText && lC.push(`supports(${CC.supportsText})`), CC.media.length && lC.push(CC.media.mediaText), lC.join(" ") + ";"
          }(CC)
        } catch (lC) {
          DC = CC.cssText
        }
        return CC.styleSheet.href ? qC(DC, CC.styleSheet.href) : DC
      } {
        let lC = CC.cssText;
        return function(CC) {
          return "selectorText" in CC
        }(CC) && CC.selectorText.includes(":") && (lC = function(CC) {
          const DC = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return CC.replace(DC, "$1\\$2")
        }(lC)), DC ? qC(lC, DC) : lC
      }
    }
    class jC {
      constructor() {
        KC(this, "idNodeMap", new Map), KC(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var DC;
        if (!CC) return -1;
        return (null == (DC = this.getMeta(CC)) ? void 0 : DC.id) ?? -1
      }
      naC(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const DC = this.getId(CC);
        this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, DC) {
        const lC = DC.id;
        this.idNodeMap.set(lC, CC), this.nodeMetaMap.set(CC, DC)
      }
      replace(CC, DC) {
        const lC = this.naC(CC);
        if (lC) {
          const CC = this.nodeMetaMap.get(lC);
          CC && this.nodeMetaMap.set(DC, CC)
        }
        this.idNodeMap.set(CC, DC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function SC() {
      return new jC
    }

    function BC(CC) {
      let {
        element: DC,
        maskInputOptions: lC,
        tagName: oC,
        type: aC,
        value: PC,
        maskInputFn: AC
      } = CC, KC = PC || "";
      const LC = aC && sC(aC);
      return (lC[oC.toLowerCase()] || LC && lC[LC]) && (KC = AC ? AC(KC, DC) : "*".repeat(KC.length)), KC
    }

    function sC(CC) {
      return CC.toLowerCase()
    }
    const ZC = "__rrweb_original__";

    function UC(CC) {
      const DC = CC.type;
      return CC.hasAttribute("data-rr-is-password") ? "password" : DC ? sC(DC) : null
    }

    function TC(CC, DC) {
      let lC;
      try {
        lC = new URL(CC, DC ?? window.location.href)
      } catch (aC) {
        return null
      }
      const oC = lC.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == oC ? void 0 : oC[1]) ?? null
    }
    const dC = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      MC = /^(?:[a-z+]+:)?\/\//i,
      IC = /^www\..*/i,
      eC = /^(data:)([^,]*),(.*)/i;

    function qC(CC, DC) {
      return (CC || "").replace(dC, ((CC, lC, oC, aC, PC, AC) => {
        const KC = oC || PC || AC,
          LC = lC || aC || "";
        if (!KC) return CC;
        if (MC.test(KC) || IC.test(KC)) return `url(${LC}${KC}${LC})`;
        if (eC.test(KC)) return `url(${LC}${KC}${LC})`;
        if ("/" === KC[0]) return `url(${LC}${function(CC){let DC="";return DC=CC.indexOf("//")>-1?CC.split("/").slice(0,3).join("/"):CC.split("/")[0],DC=DC.split("?")[0],DC}(DC)+KC}${LC})`;
        const vC = KC.split("#")[0],
          bC = KC.substring(vC.length),
          cC = DC.split("#")[0].split("/"),
          hC = vC.split("/");
        cC.pop();
        for (const DC of hC) "." !== DC && (".." === DC ? cC.pop() : cC.push(DC));
        return `url(${LC}${cC.join("/")}${bC}${LC})`
      }))
    }
    const tC = "(?:/\\*[^*]*\\*/)|[\\s;]",
      FC = new RegExp(`${tC}|\\b(0)px?`, "g"),
      JC = new RegExp(tC, "g");

    function OC(CC) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? CC.replace(JC, "") : CC.replace(FC, "$1")
    }

    function VC(CC, DC) {
      return function(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const oC = Array.from(DC.childNodes),
          aC = [];
        let PC = 0;
        if (oC.length > 1 && CC && "string" === typeof CC) {
          let DC = OC(CC, lC);
          const AC = DC.length / CC.length;
          for (let KC = 1; KC < oC.length; KC++)
            if (oC[KC].textContent && "string" === typeof oC[KC].textContent) {
              const LC = OC(oC[KC].textContent, lC),
                vC = 100;
              let bC = 3;
              for (; bC < LC.length && (LC[bC].match(/[a-zA-Z0-9]/) || -1 !== LC.indexOf(LC.substring(0, bC), 1)); bC++);
              for (; bC < LC.length; bC++) {
                let cC = LC.substring(0, bC),
                  hC = DC.split(cC),
                  kC = -1;
                if (2 === hC.length) kC = hC[0].length;
                else if (hC.length > 2 && "" === hC[0] && "" !== oC[KC - 1].textContent) kC = DC.indexOf(cC, 1);
                else if (1 === hC.length) {
                  if (cC = cC.substring(0, cC.length - 1), hC = DC.split(cC), hC.length <= 1) return aC.push(CC), aC;
                  bC = vC + 1
                } else bC === LC.length - 1 && (kC = DC.indexOf(cC));
                if (hC.length >= 2 && bC > vC) {
                  const CC = oC[KC - 1].textContent;
                  if (CC && "string" === typeof CC) {
                    const lC = OC(CC).length;
                    kC = DC.indexOf(cC, lC)
                  } - 1 === kC && (kC = hC[0].length)
                }
                if (-1 !== kC) {
                  let KC = Math.floor(kC / AC);
                  for (; KC > 0 && KC < CC.length;) {
                    if (PC += 1, PC > 50 * oC.length) return aC.push(CC), aC;
                    const LC = OC(CC.substring(0, KC), lC);
                    if (LC.length === kC) {
                      aC.push(CC.substring(0, KC)), CC = CC.substring(KC), DC = DC.substring(kC);
                      break
                    }
                    LC.length < kC ? KC += Math.max(1, Math.floor((kC - LC.length) / AC)) : KC -= Math.max(1, Math.floor((LC.length - kC) * AC))
                  }
                  break
                }
              }
            }
        }
        return aC.push(CC), aC
      }(CC, DC).join("/* rr_split */")
    }
    let HC = 1;
    const WC = new RegExp("[^a-z0-9-_:]");

    function mC() {
      return HC++
    }
    let fC, GC;
    const gC = /^[^ \t\n\r\u000c]+/,
      zC = /^[, \t\n\r\u000c]+/;
    const YC = new WeakMap;

    function NC(CC, DC) {
      return DC && "" !== DC.trim() ? CD(CC, DC) : DC
    }

    function pC(CC) {
      return Boolean("svg" === CC.tagName || CC.ownerSVGElement)
    }

    function CD(CC, DC) {
      let lC = YC.get(CC);
      if (lC || (lC = CC.createElement("a"), YC.set(CC, lC)), DC) {
        if (DC.startsWith("blob:") || DC.startsWith("data:")) return DC
      } else DC = "";
      return lC.setAttribute("href", DC), lC.href
    }

    function DD(CC, DC, lC, oC) {
      return oC ? "src" === lC || "href" === lC && ("use" !== DC || "#" !== oC[0]) || "xlink:href" === lC && "#" !== oC[0] || "background" === lC && ["table", "td", "th"].includes(DC) ? NC(CC, oC) : "srcset" === lC ? function(CC, DC) {
        if ("" === DC.trim()) return DC;
        let lC = 0;

        function oC(CC) {
          let oC;
          const aC = CC.exec(DC.substring(lC));
          return aC ? (oC = aC[0], lC += oC.length, oC) : ""
        }
        const aC = [];
        for (; oC(zC), !(lC >= DC.length);) {
          let PC = oC(gC);
          if ("," === PC.slice(-1)) PC = NC(CC, PC.substring(0, PC.length - 1)), aC.push(PC);
          else {
            let oC = "";
            PC = NC(CC, PC);
            let AC = !1;
            for (;;) {
              const CC = DC.charAt(lC);
              if ("" === CC) {
                aC.push((PC + oC).trim());
                break
              }
              if (AC) ")" === CC && (AC = !1);
              else {
                if ("," === CC) {
                  lC += 1, aC.push((PC + oC).trim());
                  break
                }
                "(" === CC && (AC = !0)
              }
              oC += CC, lC += 1
            }
          }
        }
        return aC.join(", ")
      }(CC, oC) : "style" === lC ? qC(oC, CD(CC)) : "object" === DC && "data" === lC ? NC(CC, oC) : oC : oC
    }

    function lD(CC, DC, lC) {
      return ["video", "audio"].includes(CC) && "autoplay" === sC(DC)
    }

    function oD(CC, DC, lC) {
      if (!CC) return !1;
      if (CC.nodeType !== CC.ELEMENT_NODE) return !!lC && oD(RC.parentNode(CC), DC, lC);
      for (let oC = CC.classList.length; oC--;) {
        const lC = CC.classList[oC];
        if (DC.test(lC)) return !0
      }
      return !!lC && oD(RC.parentNode(CC), DC, lC)
    }

    function aD(CC, DC, lC, oC) {
      let aC;
      if (EC(CC)) {
        if (aC = CC, !RC.childNodes(aC).length) return !1
      } else {
        if (null === RC.parentElement(CC)) return !1;
        aC = RC.parentElement(CC)
      }
      try {
        if ("string" === typeof DC) {
          if (oC) {
            if (aC.closest(`.${DC}`)) return !0
          } else if (aC.classList.contains(DC)) return !0
        } else if (oD(aC, DC, oC)) return !0;
        if (lC)
          if (oC) {
            if (aC.closest(lC)) return !0
          } else if (aC.matches(lC)) return !0
      } catch (PC) {}
      return !1
    }

    function PD(CC, DC) {
      const {
        doc: lC,
        mirror: oC,
        blockClass: aC,
        blockSelector: PC,
        needsMask: AC,
        inlineStylesheet: KC,
        maskInputOptions: vC = {},
        maskTextFn: bC,
        maskInputFn: cC,
        dataURLOptions: hC = {},
        inlineImages: kC,
        recordCanvas: QC,
        keepIframeSrcFn: rC,
        newlyAddedElement: yC = !1,
        cssCaptured: iC = !1
      } = DC, XC = function(CC, DC) {
        if (!DC.hasNode(CC)) return;
        const lC = DC.getId(CC);
        return 1 === lC ? void 0 : lC
      }(lC, oC);
      switch (CC.nodeType) {
        case CC.DOCUMENT_NODE:
          return "CSS1Compat" !== CC.compatMode ? {
            type: LC.Document,
            childNodes: [],
            compatMode: CC.compatMode
          } : {
            type: LC.Document,
            childNodes: []
          };
        case CC.DOCUMENT_TYPE_NODE:
          return {
            type: LC.DocumentType, name: CC.name, publicId: CC.publicId, systemId: CC.systemId, rootId: XC
          };
        case CC.ELEMENT_NODE:
          return function(CC, DC) {
            const {
              doc: lC,
              blockClass: oC,
              blockSelector: aC,
              inlineStylesheet: PC,
              maskInputOptions: AC = {},
              maskInputFn: KC,
              dataURLOptions: vC = {},
              inlineImages: bC,
              recordCanvas: cC,
              keepIframeSrcFn: hC,
              newlyAddedElement: kC = !1,
              rootId: QC
            } = DC, rC = function(CC, DC, lC) {
              try {
                if ("string" === typeof DC) {
                  if (CC.classList.contains(DC)) return !0
                } else
                  for (let lC = CC.classList.length; lC--;) {
                    const oC = CC.classList[lC];
                    if (DC.test(oC)) return !0
                  }
                if (lC) return CC.matches(lC)
              } catch (oC) {}
              return !1
            }(CC, oC, aC), yC = function(CC) {
              if (CC instanceof HTMLFormElement) return "form";
              const DC = sC(CC.tagName);
              return WC.test(DC) ? "div" : DC
            }(CC);
            let iC = {};
            const XC = CC.attributes.length;
            for (let LC = 0; LC < XC; LC++) {
              const DC = CC.attributes[LC];
              lD(yC, DC.name, DC.value) || (iC[DC.name] = DD(lC, yC, sC(DC.name), DC.value))
            }
            if ("link" === yC && PC) {
              const DC = Array.from(lC.styleSheets).find((DC => DC.href === CC.href));
              let oC = null;
              DC && (oC = wC(DC)), oC && (delete iC.rel, delete iC.href, iC._cssText = oC)
            }
            if ("style" === yC && CC.sheet) {
              let DC = wC(CC.sheet);
              DC && (CC.childNodes.length > 1 && (DC = VC(DC, CC)), iC._cssText = DC)
            }
            if (["input", "textarea", "select"].includes(yC)) {
              const DC = CC.value,
                lC = CC.checked;
              "radio" !== iC.type && "checkbox" !== iC.type && "submit" !== iC.type && "button" !== iC.type && DC ? iC.value = BC({
                element: CC,
                type: UC(CC),
                tagName: yC,
                value: DC,
                maskInputOptions: AC,
                maskInputFn: KC
              }) : lC && (iC.checked = lC)
            }
            "option" === yC && (CC.selected && !AC.select ? iC.selected = !0 : delete iC.selected);
            "dialog" === yC && CC.open && (iC.rr_open_mode = CC.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === yC && cC)
              if ("2d" === CC.__context)(function(CC) {
                const DC = CC.getContext("2d");
                if (!DC) return !0;
                for (let lC = 0; lC < CC.width; lC += 50)
                  for (let oC = 0; oC < CC.height; oC += 50) {
                    const aC = DC.getImageData,
                      PC = ZC in aC ? aC[ZC] : aC;
                    if (new Uint32Array(PC.call(DC, lC, oC, Math.min(50, CC.width - lC), Math.min(50, CC.height - oC)).data.buffer).some((CC => 0 !== CC))) return !1
                  }
                return !0
              })(CC) || (iC.rr_dataURL = CC.toDataURL(vC.type, vC.quality));
              else if (!("__context" in CC)) {
              const DC = CC.toDataURL(vC.type, vC.quality),
                oC = lC.createElement("canvas");
              oC.width = CC.width, oC.height = CC.height;
              DC !== oC.toDataURL(vC.type, vC.quality) && (iC.rr_dataURL = DC)
            }
            if ("img" === yC && bC) {
              fC || (fC = lC.createElement("canvas"), GC = fC.getContext("2d"));
              const DC = CC,
                oC = DC.currentSrc || DC.getAttribute("src") || "<unknown-src>",
                aC = DC.crossOrigin,
                PC = () => {
                  DC.removeEventListener("load", PC);
                  try {
                    fC.width = DC.naturalWidth, fC.height = DC.naturalHeight, GC.drawImage(DC, 0, 0), iC.rr_dataURL = fC.toDataURL(vC.type, vC.quality)
                  } catch (CC) {
                    if ("anonymous" !== DC.crossOrigin) return DC.crossOrigin = "anonymous", void(DC.complete && 0 !== DC.naturalWidth ? PC() : DC.addEventListener("load", PC));
                    console.warn(`Cannot inline img src=${oC}! Error: ${CC}`)
                  }
                  "anonymous" === DC.crossOrigin && (aC ? iC.crossOrigin = aC : DC.removeAttribute("crossorigin"))
                };
              DC.complete && 0 !== DC.naturalWidth ? PC() : DC.addEventListener("load", PC)
            }
            if (["audio", "video"].includes(yC)) {
              const DC = iC;
              DC.rr_mediaState = CC.paused ? "paused" : "played", DC.rr_mediaCurrentTime = CC.currentTime, DC.rr_mediaPlaybackRate = CC.playbackRate, DC.rr_mediaMuted = CC.muted, DC.rr_mediaLoop = CC.loop, DC.rr_mediaVolume = CC.volume
            }
            kC || (CC.scrollLeft && (iC.rr_scrollLeft = CC.scrollLeft), CC.scrollTop && (iC.rr_scrollTop = CC.scrollTop));
            if (rC) {
              const {
                width: DC,
                height: lC
              } = CC.getBoundingClientRect();
              iC = {
                class: iC.class,
                rr_width: `${DC}px`,
                rr_height: `${lC}px`
              }
            }
            "iframe" !== yC || hC(iC.src) || (CC.contentDocument || (iC.rr_src = iC.src), delete iC.src);
            let RC;
            try {
              customElements.get(yC) && (RC = !0)
            } catch (EC) {}
            return {
              type: LC.Element,
              tagName: yC,
              attributes: iC,
              childNodes: [],
              isSVG: pC(CC) || void 0,
              needBlock: rC,
              rootId: QC,
              isCustom: RC
            }
          }(CC, {
            doc: lC,
            blockClass: aC,
            blockSelector: PC,
            inlineStylesheet: KC,
            maskInputOptions: vC,
            maskInputFn: cC,
            dataURLOptions: hC,
            inlineImages: kC,
            recordCanvas: QC,
            keepIframeSrcFn: rC,
            newlyAddedElement: yC,
            rootId: XC
          });
        case CC.TEXT_NODE:
          return function(CC, DC) {
            const {
              needsMask: lC,
              maskTextFn: oC,
              rootId: aC,
              cssCaptured: PC
            } = DC, AC = RC.parentNode(CC), KC = AC && AC.tagName;
            let vC = "";
            const bC = "STYLE" === KC || void 0,
              cC = "SCRIPT" === KC || void 0;
            cC ? vC = "SCRIPT_PLACEHOLDER" : PC || (vC = RC.textContent(CC), bC && vC && (vC = qC(vC, CD(DC.doc))));
            !bC && !cC && vC && lC && (vC = oC ? oC(vC, RC.parentElement(CC)) : vC.replace(/[\S]/g, "*"));
            return {
              type: LC.Text,
              textContent: vC || "",
              rootId: aC
            }
          }(CC, {
            doc: lC,
            needsMask: AC,
            maskTextFn: bC,
            rootId: XC,
            cssCaptured: iC
          });
        case CC.CDATA_SECTION_NODE:
          return {
            type: LC.CDATA, textContent: "", rootId: XC
          };
        case CC.COMMENT_NODE:
          return {
            type: LC.Comment, textContent: RC.textContent(CC) || "", rootId: XC
          };
        default:
          return !1
      }
    }

    function AD(CC) {
      return void 0 === CC || null === CC ? "" : CC.toLowerCase()
    }

    function KD(CC) {
      return !0 === CC || "all" === CC ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === CC,
        headMetaDescKeywords: "all" === CC,
        headTitleMutations: "all" === CC
      } : CC || {}
    }

    function LD(CC, DC) {
      const {
        doc: lC,
        mirror: oC,
        blockClass: aC,
        blockSelector: PC,
        maskTextClass: AC,
        maskTextSelector: KC,
        skipChild: vC = !1,
        inlineStylesheet: bC = !0,
        maskInputOptions: cC = {},
        maskTextFn: hC,
        maskInputFn: kC,
        slimDOMOptions: QC,
        dataURLOptions: rC = {},
        inlineImages: yC = !1,
        recordCanvas: iC = !1,
        onSerialize: XC,
        onIframeLoad: wC,
        iframeLoadTimeout: uC = 5e3,
        onStylesheetLoad: jC,
        stylesheetLoadTimeout: SC = 5e3,
        keepIframeSrcFn: BC = () => !1,
        newlyAddedElement: sC = !1,
        cssCaptured: ZC = !1
      } = DC;
      let {
        needsMask: UC
      } = DC, {
        preserveWhiteSpace: dC = !0
      } = DC;
      if (!UC) {
        UC = aD(CC, AC, KC, void 0 === UC)
      }
      const MC = PD(CC, {
        doc: lC,
        mirror: oC,
        blockClass: aC,
        blockSelector: PC,
        needsMask: UC,
        inlineStylesheet: bC,
        maskInputOptions: cC,
        maskTextFn: hC,
        maskInputFn: kC,
        dataURLOptions: rC,
        inlineImages: yC,
        recordCanvas: iC,
        keepIframeSrcFn: BC,
        newlyAddedElement: sC,
        cssCaptured: ZC
      });
      if (!MC) return console.warn(CC, "not serialized"), null;
      let IC;
      IC = oC.hasNode(CC) ? oC.getId(CC) : function(CC, DC) {
        if (DC.comment && CC.type === LC.Comment) return !0;
        if (CC.type === LC.Element) {
          if (DC.script && ("script" === CC.tagName || "link" === CC.tagName && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === CC.tagName && "prefetch" === CC.attributes.rel && "string" === typeof CC.attributes.href && "js" === TC(CC.attributes.href))) return !0;
          if (DC.headFavicon && ("link" === CC.tagName && "shortcut icon" === CC.attributes.rel || "meta" === CC.tagName && (AD(CC.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === AD(CC.attributes.name) || "icon" === AD(CC.attributes.rel) || "apple-touch-icon" === AD(CC.attributes.rel) || "shortcut icon" === AD(CC.attributes.rel)))) return !0;
          if ("meta" === CC.tagName) {
            if (DC.headMetaDescKeywords && AD(CC.attributes.name).match(/^description|keywords$/)) return !0;
            if (DC.headMetaSocial && (AD(CC.attributes.property).match(/^(og|twitter|fb):/) || AD(CC.attributes.name).match(/^(og|twitter):/) || "pinterest" === AD(CC.attributes.name))) return !0;
            if (DC.headMetaRobots && ("robots" === AD(CC.attributes.name) || "googlebot" === AD(CC.attributes.name) || "bingbot" === AD(CC.attributes.name))) return !0;
            if (DC.headMetaHttpEquiv && void 0 !== CC.attributes["http-equiv"]) return !0;
            if (DC.headMetaAuthorship && ("author" === AD(CC.attributes.name) || "generator" === AD(CC.attributes.name) || "framework" === AD(CC.attributes.name) || "publisher" === AD(CC.attributes.name) || "progid" === AD(CC.attributes.name) || AD(CC.attributes.property).match(/^article:/) || AD(CC.attributes.property).match(/^product:/))) return !0;
            if (DC.headMetaVerification && ("google-site-verification" === AD(CC.attributes.name) || "yandex-verification" === AD(CC.attributes.name) || "csrf-token" === AD(CC.attributes.name) || "p:domain_verify" === AD(CC.attributes.name) || "verify-v1" === AD(CC.attributes.name) || "verification" === AD(CC.attributes.name) || "shopify-checkout-api-token" === AD(CC.attributes.name))) return !0
          }
        }
        return !1
      }(MC, QC) || !dC && MC.type === LC.Text && !MC.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : mC();
      const eC = Object.assign(MC, {
        id: IC
      });
      if (oC.add(CC, eC), -2 === IC) return null;
      XC && XC(CC);
      let qC = !vC;
      if (eC.type === LC.Element) {
        qC = qC && !eC.needBlock, delete eC.needBlock;
        const DC = RC.shadowRoot(CC);
        DC && nC(DC) && (eC.isShadowHost = !0)
      }
      if ((eC.type === LC.Document || eC.type === LC.Element) && qC) {
        QC.headWhitespace && eC.type === LC.Element && "head" === eC.tagName && (dC = !1);
        const DC = {
          doc: lC,
          mirror: oC,
          blockClass: aC,
          blockSelector: PC,
          needsMask: UC,
          maskTextClass: AC,
          maskTextSelector: KC,
          skipChild: vC,
          inlineStylesheet: bC,
          maskInputOptions: cC,
          maskTextFn: hC,
          maskInputFn: kC,
          slimDOMOptions: QC,
          dataURLOptions: rC,
          inlineImages: yC,
          recordCanvas: iC,
          preserveWhiteSpace: dC,
          onSerialize: XC,
          onIframeLoad: wC,
          iframeLoadTimeout: uC,
          onStylesheetLoad: jC,
          stylesheetLoadTimeout: SC,
          keepIframeSrcFn: BC,
          cssCaptured: !1
        };
        if (eC.type === LC.Element && "textarea" === eC.tagName && void 0 !== eC.attributes.value);
        else {
          eC.type === LC.Element && void 0 !== eC.attributes._cssText && "string" === typeof eC.attributes._cssText && (DC.cssCaptured = !0);
          for (const lC of Array.from(RC.childNodes(CC))) {
            const CC = LD(lC, DC);
            CC && eC.childNodes.push(CC)
          }
        }
        let xC = null;
        if (EC(CC) && (xC = RC.shadowRoot(CC)))
          for (const CC of Array.from(RC.childNodes(xC))) {
            const lC = LD(CC, DC);
            lC && (nC(xC) && (lC.isShadow = !0), eC.childNodes.push(lC))
          }
      }
      const tC = RC.parentNode(CC);
      return tC && xC(tC) && nC(tC) && (eC.isShadow = !0), eC.type === LC.Element && "iframe" === eC.tagName && function(CC, DC, lC) {
        const oC = CC.contentWindow;
        if (!oC) return;
        let aC, PC = !1;
        try {
          aC = oC.document.readyState
        } catch (KC) {
          return
        }
        if ("complete" !== aC) {
          const oC = setTimeout((() => {
            PC || (DC(), PC = !0)
          }), lC);
          return void CC.addEventListener("load", (() => {
            clearTimeout(oC), PC = !0, DC()
          }))
        }
        const AC = "about:blank";
        if (oC.location.href !== AC || CC.src === AC || "" === CC.src) return setTimeout(DC, 0), CC.addEventListener("load", DC);
        CC.addEventListener("load", DC)
      }(CC, (() => {
        const DC = CC.contentDocument;
        if (DC && wC) {
          const lC = LD(DC, {
            doc: DC,
            mirror: oC,
            blockClass: aC,
            blockSelector: PC,
            needsMask: UC,
            maskTextClass: AC,
            maskTextSelector: KC,
            skipChild: !1,
            inlineStylesheet: bC,
            maskInputOptions: cC,
            maskTextFn: hC,
            maskInputFn: kC,
            slimDOMOptions: QC,
            dataURLOptions: rC,
            inlineImages: yC,
            recordCanvas: iC,
            preserveWhiteSpace: dC,
            onSerialize: XC,
            onIframeLoad: wC,
            iframeLoadTimeout: uC,
            onStylesheetLoad: jC,
            stylesheetLoadTimeout: SC,
            keepIframeSrcFn: BC
          });
          lC && wC(CC, lC)
        }
      }), uC), eC.type === LC.Element && "link" === eC.tagName && "string" === typeof eC.attributes.rel && ("stylesheet" === eC.attributes.rel || "preload" === eC.attributes.rel && "string" === typeof eC.attributes.href && "css" === TC(eC.attributes.href)) && function(CC, DC, lC) {
        let oC, aC = !1;
        try {
          oC = CC.sheet
        } catch (AC) {
          return
        }
        if (oC) return;
        const PC = setTimeout((() => {
          aC || (DC(), aC = !0)
        }), lC);
        CC.addEventListener("load", (() => {
          clearTimeout(PC), aC = !0, DC()
        }))
      }(CC, (() => {
        if (jC) {
          const DC = LD(CC, {
            doc: lC,
            mirror: oC,
            blockClass: aC,
            blockSelector: PC,
            needsMask: UC,
            maskTextClass: AC,
            maskTextSelector: KC,
            skipChild: !1,
            inlineStylesheet: bC,
            maskInputOptions: cC,
            maskTextFn: hC,
            maskInputFn: kC,
            slimDOMOptions: QC,
            dataURLOptions: rC,
            inlineImages: yC,
            recordCanvas: iC,
            preserveWhiteSpace: dC,
            onSerialize: XC,
            onIframeLoad: wC,
            iframeLoadTimeout: uC,
            onStylesheetLoad: jC,
            stylesheetLoadTimeout: SC,
            keepIframeSrcFn: BC
          });
          DC && jC(CC, DC)
        }
      }), SC), eC
    }
    const vD = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      bD = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(CC) {
            CC.params.match(vD) && (CC.params = CC.params.replace(vD, "$1-$2"))
          }
        })
      },
      cD = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const CC = [];
          return {
            Rule: function(DC) {
              -1 === CC.indexOf(DC) && (CC.push(DC), DC.selectors.forEach((function(CC) {
                CC.includes(":hover") && (DC.selector += ",\n" + CC.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function hD(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }

    function kD(CC) {
      if (CC.__esModule) return CC;
      var DC = CC.default;
      if ("function" == typeof DC) {
        var lC = function CC() {
          return this instanceof CC ? Reflect.construct(DC, arguments, this.constructor) : DC.apply(this, arguments)
        };
        lC.prototype = DC.prototype
      } else lC = {};
      return Object.defineProperty(lC, "__esModule", {
        value: !0
      }), Object.keys(CC).forEach((function(DC) {
        var oC = Object.getOwnPropertyDescriptor(CC, DC);
        Object.defineProperty(lC, DC, oC.get ? oC : {
          enumerable: !0,
          get: function() {
            return CC[DC]
          }
        })
      })), lC
    }
    var QD, rD = {
      exports: {}
    };

    function yD() {
      if (QD) return rD.exports;
      QD = 1;
      var CC = String,
        DC = function() {
          return {
            isColorSupported: !1,
            reset: CC,
            bold: CC,
            dim: CC,
            italic: CC,
            underline: CC,
            inverse: CC,
            hidden: CC,
            strikethrough: CC,
            black: CC,
            red: CC,
            green: CC,
            yellow: CC,
            blue: CC,
            magenta: CC,
            cyan: CC,
            white: CC,
            gray: CC,
            bgBlack: CC,
            bgRed: CC,
            bgGreen: CC,
            bgYellow: CC,
            bgBlue: CC,
            bgMagenta: CC,
            bgCyan: CC,
            bgWhite: CC
          }
        };
      return rD.exports = DC(), rD.exports.createColors = DC, rD.exports
    }
    const iD = kD(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var XD, RD;

    function ED() {
      if (RD) return XD;
      RD = 1;
      let CC = yD(),
        DC = iD;
      class lC extends Error {
        constructor(CC, DC, oC, aC, PC, AC) {
          super(CC), this.name = "CssSyntaxError", this.reason = CC, PC && (this.file = PC), aC && (this.source = aC), AC && (this.plugin = AC), "undefined" !== typeof DC && "undefined" !== typeof oC && ("number" === typeof DC ? (this.line = DC, this.column = oC) : (this.line = DC.line, this.column = DC.column, this.endLine = oC.line, this.endColumn = oC.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, lC)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(lC) {
          if (!this.source) return "";
          let oC = this.source;
          null == lC && (lC = CC.isColorSupported), DC && lC && (oC = DC(oC));
          let aC, PC, AC = oC.split(/\r?\n/),
            KC = Math.max(this.line - 3, 0),
            LC = Math.min(this.line + 2, AC.length),
            vC = String(LC).length;
          if (lC) {
            let {
              bold: DC,
              gray: lC,
              red: oC
            } = CC.createColors(!0);
            aC = CC => DC(oC(CC)), PC = CC => lC(CC)
          } else aC = PC = CC => CC;
          return AC.slice(KC, LC).map(((CC, DC) => {
            let lC = KC + 1 + DC,
              oC = " " + (" " + lC).slice(-vC) + " | ";
            if (lC === this.line) {
              let DC = PC(oC.replace(/\d/g, " ")) + CC.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aC(">") + PC(oC) + CC + "\n " + DC + aC("^")
            }
            return " " + PC(oC) + CC
          })).join("\n")
        }
        toString() {
          let CC = this.showSourceCode();
          return CC && (CC = "\n\n" + CC + "\n"), this.name + ": " + this.message + CC
        }
      }
      return XD = lC, lC.default = lC, XD
    }
    var xD, nD, wD, uD, jD, SD, BD, sD, ZD, UD, TD, dD, MD, ID, eD, qD, tD, FD, JD, OD, VD, HD, WD, mD, fD, GD, gD, zD, YD, ND, pD, Cl, Dl, ll, ol, al, Pl, Al, Kl, Ll, vl, bl, cl, hl, kl, Ql, rl, yl, il, Xl, Rl, El, xl, nl = {};

    function wl() {
      return xD || (xD = 1, nl.isClean = Symbol("isClean"), nl.my = Symbol("my")), nl
    }

    function ul() {
      if (wD) return nD;
      wD = 1;
      const CC = {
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
      class DC {
        constructor(CC) {
          this.builder = CC
        }
        atrule(CC, DC) {
          let lC = "@" + CC.name,
            oC = CC.params ? this.rawValue(CC, "params") : "";
          if ("undefined" !== typeof CC.raws.afterName ? lC += CC.raws.afterName : oC && (lC += " "), CC.nodes) this.block(CC, lC + oC);
          else {
            let aC = (CC.raws.between || "") + (DC ? ";" : "");
            this.builder(lC + oC + aC, CC)
          }
        }
        beforeAfter(CC, DC) {
          let lC;
          lC = "decl" === CC.type ? this.raw(CC, null, "beforeDecl") : "comment" === CC.type ? this.raw(CC, null, "beforeComment") : "before" === DC ? this.raw(CC, null, "beforeRule") : this.raw(CC, null, "beforeClose");
          let oC = CC.parent,
            aC = 0;
          for (; oC && "root" !== oC.type;) aC += 1, oC = oC.parent;
          if (lC.includes("\n")) {
            let DC = this.raw(CC, null, "indent");
            if (DC.length)
              for (let CC = 0; CC < aC; CC++) lC += DC
          }
          return lC
        }
        block(CC, DC) {
          let lC, oC = this.raw(CC, "between", "beforeOpen");
          this.builder(DC + oC + "{", CC, "start"), CC.nodes && CC.nodes.length ? (this.body(CC), lC = this.raw(CC, "after")) : lC = this.raw(CC, "after", "emptyBody"), lC && this.builder(lC), this.builder("}", CC, "end")
        }
        body(CC) {
          let DC = CC.nodes.length - 1;
          for (; DC > 0 && "comment" === CC.nodes[DC].type;) DC -= 1;
          let lC = this.raw(CC, "semicolon");
          for (let oC = 0; oC < CC.nodes.length; oC++) {
            let aC = CC.nodes[oC],
              PC = this.raw(aC, "before");
            PC && this.builder(PC), this.stringify(aC, DC !== oC || lC)
          }
        }
        comment(CC) {
          let DC = this.raw(CC, "left", "commentLeft"),
            lC = this.raw(CC, "right", "commentRight");
          this.builder("/*" + DC + CC.text + lC + "*/", CC)
        }
        decl(CC, DC) {
          let lC = this.raw(CC, "between", "colon"),
            oC = CC.prop + lC + this.rawValue(CC, "value");
          CC.important && (oC += CC.raws.important || " !important"), DC && (oC += ";"), this.builder(oC, CC)
        }
        document(CC) {
          this.body(CC)
        }
        raw(DC, lC, oC) {
          let aC;
          if (oC || (oC = lC), lC && (aC = DC.raws[lC], "undefined" !== typeof aC)) return aC;
          let PC = DC.parent;
          if ("before" === oC) {
            if (!PC || "root" === PC.type && PC.first === DC) return "";
            if (PC && "document" === PC.type) return ""
          }
          if (!PC) return CC[oC];
          let AC = DC.root();
          if (AC.rawCache || (AC.rawCache = {}), "undefined" !== typeof AC.rawCache[oC]) return AC.rawCache[oC];
          if ("before" === oC || "after" === oC) return this.beforeAfter(DC, oC);
          {
            let CC = "raw" + ((KC = oC)[0].toUpperCase() + KC.slice(1));
            this[CC] ? aC = this[CC](AC, DC) : AC.walk((CC => {
              if (aC = CC.raws[lC], "undefined" !== typeof aC) return !1
            }))
          }
          var KC;
          return "undefined" === typeof aC && (aC = CC[oC]), AC.rawCache[oC] = aC, aC
        }
        rawBeforeClose(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length > 0 && "undefined" !== typeof CC.raws.after) return DC = CC.raws.after, DC.includes("\n") && (DC = DC.replace(/[^\n]+$/, "")), !1
          })), DC && (DC = DC.replace(/\S/g, "")), DC
        }
        rawBeforeComment(CC, DC) {
          let lC;
          return CC.walkComments((CC => {
            if ("undefined" !== typeof CC.raws.before) return lC = CC.raws.before, lC.includes("\n") && (lC = lC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof lC ? lC = this.raw(DC, null, "beforeDecl") : lC && (lC = lC.replace(/\S/g, "")), lC
        }
        rawBeforeDecl(CC, DC) {
          let lC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.before) return lC = CC.raws.before, lC.includes("\n") && (lC = lC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof lC ? lC = this.raw(DC, null, "beforeRule") : lC && (lC = lC.replace(/\S/g, "")), lC
        }
        rawBeforeOpen(CC) {
          let DC;
          return CC.walk((CC => {
            if ("decl" !== CC.type && (DC = CC.raws.between, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawBeforeRule(CC) {
          let DC;
          return CC.walk((lC => {
            if (lC.nodes && (lC.parent !== CC || CC.first !== lC) && "undefined" !== typeof lC.raws.before) return DC = lC.raws.before, DC.includes("\n") && (DC = DC.replace(/[^\n]+$/, "")), !1
          })), DC && (DC = DC.replace(/\S/g, "")), DC
        }
        rawColon(CC) {
          let DC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.between) return DC = CC.raws.between.replace(/[^\s:]/g, ""), !1
          })), DC
        }
        rawEmptyBody(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && 0 === CC.nodes.length && (DC = CC.raws.after, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawIndent(CC) {
          if (CC.raws.indent) return CC.raws.indent;
          let DC;
          return CC.walk((lC => {
            let oC = lC.parent;
            if (oC && oC !== CC && oC.parent && oC.parent === CC && "undefined" !== typeof lC.raws.before) {
              let CC = lC.raws.before.split("\n");
              return DC = CC[CC.length - 1], DC = DC.replace(/\S/g, ""), !1
            }
          })), DC
        }
        rawSemicolon(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length && "decl" === CC.last.type && (DC = CC.raws.semicolon, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawValue(CC, DC) {
          let lC = CC[DC],
            oC = CC.raws[DC];
          return oC && oC.value === lC ? oC.raw : lC
        }
        root(CC) {
          this.body(CC), CC.raws.after && this.builder(CC.raws.after)
        }
        rule(CC) {
          this.block(CC, this.rawValue(CC, "selector")), CC.raws.ownSemicolon && this.builder(CC.raws.ownSemicolon, CC, "end")
        }
        stringify(CC, DC) {
          if (!this[CC.type]) throw new Error("Unknown AST node type " + CC.type + ". Maybe you need to change PostCSS stringifier.");
          this[CC.type](CC, DC)
        }
      }
      return nD = DC, DC.default = DC, nD
    }

    function jl() {
      if (jD) return uD;
      jD = 1;
      let CC = ul();

      function DC(DC, lC) {
        new CC(lC).stringify(DC)
      }
      return uD = DC, DC.default = DC, uD
    }

    function Sl() {
      if (BD) return SD;
      BD = 1;
      let {
        isClean: CC,
        my: DC
      } = wl(), lC = ED(), oC = ul(), aC = jl();

      function PC(CC, DC) {
        let lC = new CC.constructor;
        for (let oC in CC) {
          if (!Object.prototype.hasOwnProperty.call(CC, oC)) continue;
          if ("proxyCache" === oC) continue;
          let aC = CC[oC],
            AC = typeof aC;
          "parent" === oC && "object" === AC ? DC && (lC[oC] = DC) : "source" === oC ? lC[oC] = aC : Array.isArray(aC) ? lC[oC] = aC.map((CC => PC(CC, lC))) : ("object" === AC && null !== aC && (aC = PC(aC)), lC[oC] = aC)
        }
        return lC
      }
      class AC {
        constructor() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[CC] = !1, this[DC] = !0;
          for (let CC in lC)
            if ("nodes" === CC) {
              this.nodes = [];
              for (let DC of lC[CC]) "function" === typeof DC.clone ? this.append(DC.clone()) : this.append(DC)
            } else this[CC] = lC[CC]
        }
        addToError(CC) {
          if (CC.postcssNode = this, CC.stack && this.source && /\n\s{4}at /.test(CC.stack)) {
            let DC = this.source;
            CC.stack = CC.stack.replace(/\n\s{4}at /, `$&${DC.input.from}:${DC.start.line}:${DC.start.column}$&`)
          }
          return CC
        }
        after(CC) {
          return this.parent.insertAfter(this, CC), this
        }
        assign() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let DC in CC) this[DC] = CC[DC];
          return this
        }
        before(CC) {
          return this.parent.insertBefore(this, CC), this
        }
        cleanRaws(CC) {
          delete this.raws.before, delete this.raws.after, CC || delete this.raws.between
        }
        clone() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = PC(this);
          for (let lC in CC) DC[lC] = CC[lC];
          return DC
        }
        cloneAfter() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = this.clone(CC);
          return this.parent.insertAfter(this, DC), DC
        }
        cloneBefore() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = this.clone(CC);
          return this.parent.insertBefore(this, DC), DC
        }
        error(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: lC,
              start: oC
            } = this.rangeBy(DC);
            return this.source.input.error(CC, {
              column: oC.column,
              line: oC.line
            }, {
              column: lC.column,
              line: lC.line
            }, DC)
          }
          return new lC(CC)
        }
        getProxyProcessor() {
          return {
            get: (CC, DC) => "proxyOf" === DC ? CC : "root" === DC ? () => CC.root().toProxy() : CC[DC],
            set: (CC, DC, lC) => (CC[DC] === lC || (CC[DC] = lC, "prop" !== DC && "value" !== DC && "name" !== DC && "params" !== DC && "important" !== DC && "text" !== DC || CC.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[CC]) {
            this[CC] = !1;
            let DC = this;
            for (; DC = DC.parent;) DC[CC] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC + 1]
        }
        positionBy(CC, DC) {
          let lC = this.source.start;
          if (CC.index) lC = this.positionInside(CC.index, DC);
          else if (CC.word) {
            let oC = (DC = this.toString()).indexOf(CC.word); - 1 !== oC && (lC = this.positionInside(oC, DC))
          }
          return lC
        }
        positionInside(CC, DC) {
          let lC = DC || this.toString(),
            oC = this.source.start.column,
            aC = this.source.start.line;
          for (let PC = 0; PC < CC; PC++) "\n" === lC[PC] ? (oC = 1, aC += 1) : oC += 1;
          return {
            column: oC,
            line: aC
          }
        }
        prev() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC - 1]
        }
        rangeBy(CC) {
          let DC = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            lC = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: DC.column + 1,
              line: DC.line
            };
          if (CC.word) {
            let oC = this.toString(),
              aC = oC.indexOf(CC.word); - 1 !== aC && (DC = this.positionInside(aC, oC), lC = this.positionInside(aC + CC.word.length, oC))
          } else CC.start ? DC = {
            column: CC.start.column,
            line: CC.start.line
          } : CC.index && (DC = this.positionInside(CC.index)), CC.end ? lC = {
            column: CC.end.column,
            line: CC.end.line
          } : "number" === typeof CC.endIndex ? lC = this.positionInside(CC.endIndex) : CC.index && (lC = this.positionInside(CC.index + 1));
          return (lC.line < DC.line || lC.line === DC.line && lC.column <= DC.column) && (lC = {
            column: DC.column + 1,
            line: DC.line
          }), {
            end: lC,
            start: DC
          }
        }
        raw(CC, DC) {
          return (new oC).raw(this, CC, DC)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let oC = this,
              aC = !1;
            for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
            for (let CC of DC) CC === this ? aC = !0 : aC ? (this.parent.insertAfter(oC, CC), oC = CC) : this.parent.insertBefore(oC, CC);
            aC || this.remove()
          }
          return this
        }
        root() {
          let CC = this;
          for (; CC.parent && "document" !== CC.parent.type;) CC = CC.parent;
          return CC
        }
        toJSON(CC, DC) {
          let lC = {},
            oC = null == DC;
          DC = DC || new Map;
          let aC = 0;
          for (let PC in this) {
            if (!Object.prototype.hasOwnProperty.call(this, PC)) continue;
            if ("parent" === PC || "proxyCache" === PC) continue;
            let CC = this[PC];
            if (Array.isArray(CC)) lC[PC] = CC.map((CC => "object" === typeof CC && CC.toJSON ? CC.toJSON(null, DC) : CC));
            else if ("object" === typeof CC && CC.toJSON) lC[PC] = CC.toJSON(null, DC);
            else if ("source" === PC) {
              let oC = DC.get(CC.input);
              null == oC && (oC = aC, DC.set(CC.input, aC), aC++), lC[PC] = {
                end: CC.end,
                inputId: oC,
                start: CC.start
              }
            } else lC[PC] = CC
          }
          return oC && (lC.inputs = [...DC.keys()].map((CC => CC.toJSON()))), lC
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aC;
          CC.stringify && (CC = CC.stringify);
          let DC = "";
          return CC(this, (CC => {
            DC += CC
          })), DC
        }
        warn(CC, DC, lC) {
          let oC = {
            node: this
          };
          for (let aC in lC) oC[aC] = lC[aC];
          return CC.warn(DC, oC)
        }
        get proxyOf() {
          return this
        }
      }
      return SD = AC, AC.default = AC, SD
    }

    function Bl() {
      if (ZD) return sD;
      ZD = 1;
      let CC = Sl();
      class DC extends CC {
        constructor(CC) {
          CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
            ...CC,
            value: String(CC.value)
          }), super(CC), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return sD = DC, DC.default = DC, sD
    }

    function sl() {
      if (TD) return UD;
      TD = 1;
      return UD = {
        nanoid: function() {
          let CC = "",
            DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; DC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return CC
        },
        customAlphabet: function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let lC = "",
              oC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DC;
            for (; oC--;) lC += CC[Math.random() * CC.length | 0];
            return lC
          }
        }
      }, UD
    }

    function Zl() {
      if (MD) return dD;
      MD = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = iD, {
        existsSync: lC,
        readFileSync: oC
      } = iD, {
        dirname: aC,
        join: PC
      } = iD;
      class AC {
        constructor(CC, DC) {
          if (!1 === DC.map) return;
          this.loadAnnotation(CC), this.inline = this.startWith(this.annotation, "data:");
          let lC = DC.map ? DC.map.prev : void 0,
            oC = this.loadMap(DC.from, lC);
          !this.mapFile && DC.from && (this.mapFile = DC.from), this.mapFile && (this.root = aC(this.mapFile)), oC && (this.text = oC)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new CC(this.text)), this.consumerCache
        }
        decodeInline(CC) {
          if (/^data:application\/json;charset=utf-?8,/.test(CC) || /^data:application\/json,/.test(CC)) return decodeURIComponent(CC.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(CC) || /^data:application\/json;base64,/.test(CC)) return DC = CC.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(DC, "base64").toString() : window.atob(DC);
          var DC;
          let lC = CC.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + lC)
        }
        getAnnotationURL(CC) {
          return CC.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(CC) {
          return "object" === typeof CC && ("string" === typeof CC.mappings || "string" === typeof CC._mappings || Array.isArray(CC.sections))
        }
        loadAnnotation(CC) {
          let DC = CC.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!DC) return;
          let lC = CC.lastIndexOf(DC.pop()),
            oC = CC.indexOf("*/", lC);
          lC > -1 && oC > -1 && (this.annotation = this.getAnnotationURL(CC.substring(lC, oC)))
        }
        loadFile(CC) {
          if (this.root = aC(CC), lC(CC)) return this.mapFile = CC, oC(CC, "utf-8").toString().trim()
        }
        loadMap(lC, oC) {
          if (!1 === oC) return !1;
          if (oC) {
            if ("string" === typeof oC) return oC;
            if ("function" !== typeof oC) {
              if (oC instanceof CC) return DC.fromSourceMap(oC).toString();
              if (oC instanceof DC) return oC.toString();
              if (this.isMap(oC)) return JSON.stringify(oC);
              throw new Error("Unsupported previous source map format: " + oC.toString())
            } {
              let CC = oC(lC);
              if (CC) {
                let DC = this.loadFile(CC);
                if (!DC) throw new Error("Unable to load previous source map: " + CC.toString());
                return DC
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let CC = this.annotation;
              return lC && (CC = PC(aC(lC), CC)), this.loadFile(CC)
            }
          }
        }
        startWith(CC, DC) {
          return !!CC && CC.substr(0, DC.length) === DC
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return dD = AC, AC.default = AC, dD
    }

    function Ul() {
      if (eD) return ID;
      eD = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = iD, {
        fileURLToPath: lC,
        pathToFileURL: oC
      } = iD, {
        isAbsolute: aC,
        resolve: PC
      } = iD, {
        nanoid: AC
      } = sl(), KC = iD, LC = ED(), vC = Zl(), bC = Symbol("fromOffsetCache"), cC = Boolean(CC && DC), hC = Boolean(PC && aC);
      class kC {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === CC || "undefined" === typeof CC || "object" === typeof CC && !CC.toString) throw new Error(`PostCSS received ${CC} instead of CSS string`);
          if (this.css = CC.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, DC.from && (!hC || /^\w+:\/\//.test(DC.from) || aC(DC.from) ? this.file = DC.from : this.file = PC(DC.from)), hC && cC) {
            let CC = new vC(this.css, DC);
            if (CC.text) {
              this.map = CC;
              let DC = CC.consumer().file;
              !this.file && DC && (this.file = this.mapResolve(DC))
            }
          }
          this.file || (this.id = "<input css " + AC(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(CC, DC, lC) {
          let aC, PC, AC, KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (DC && "object" === typeof DC) {
            let CC = DC,
              oC = lC;
            if ("number" === typeof CC.offset) {
              let oC = this.fromOffset(CC.offset);
              DC = oC.line, lC = oC.col
            } else DC = CC.line, lC = CC.column;
            if ("number" === typeof oC.offset) {
              let CC = this.fromOffset(oC.offset);
              PC = CC.line, AC = CC.col
            } else PC = oC.line, AC = oC.column
          } else if (!lC) {
            let CC = this.fromOffset(DC);
            DC = CC.line, lC = CC.col
          }
          let vC = this.origin(DC, lC, PC, AC);
          return aC = vC ? new LC(CC, void 0 === vC.endLine ? vC.line : {
            column: vC.column,
            line: vC.line
          }, void 0 === vC.endLine ? vC.column : {
            column: vC.endColumn,
            line: vC.endLine
          }, vC.source, vC.file, KC.plugin) : new LC(CC, void 0 === PC ? DC : {
            column: lC,
            line: DC
          }, void 0 === PC ? lC : {
            column: AC,
            line: PC
          }, this.css, this.file, KC.plugin), aC.input = {
            column: lC,
            endColumn: AC,
            endLine: PC,
            line: DC,
            source: this.css
          }, this.file && (oC && (aC.input.url = oC(this.file).toString()), aC.input.file = this.file), aC
        }
        fromOffset(CC) {
          let DC, lC;
          if (this[bC]) lC = this[bC];
          else {
            let CC = this.css.split("\n");
            lC = new Array(CC.length);
            let DC = 0;
            for (let oC = 0, aC = CC.length; oC < aC; oC++) lC[oC] = DC, DC += CC[oC].length + 1;
            this[bC] = lC
          }
          DC = lC[lC.length - 1];
          let oC = 0;
          if (CC >= DC) oC = lC.length - 1;
          else {
            let DC, aC = lC.length - 2;
            for (; oC < aC;)
              if (DC = oC + (aC - oC >> 1), CC < lC[DC]) aC = DC - 1;
              else {
                if (!(CC >= lC[DC + 1])) {
                  oC = DC;
                  break
                }
                oC = DC + 1
              }
          }
          return {
            col: CC - lC[oC] + 1,
            line: oC + 1
          }
        }
        mapResolve(CC) {
          return /^\w+:\/\//.test(CC) ? CC : PC(this.map.consumer().sourceRoot || this.map.root || ".", CC)
        }
        origin(CC, DC, PC, AC) {
          if (!this.map) return !1;
          let KC, LC, vC = this.map.consumer(),
            bC = vC.originalPositionFor({
              column: DC,
              line: CC
            });
          if (!bC.source) return !1;
          "number" === typeof PC && (KC = vC.originalPositionFor({
            column: AC,
            line: PC
          })), LC = aC(bC.source) ? oC(bC.source) : new URL(bC.source, this.map.consumer().sourceRoot || oC(this.map.mapFile));
          let cC = {
            column: bC.column,
            endColumn: KC && KC.column,
            endLine: KC && KC.line,
            line: bC.line,
            url: LC.toString()
          };
          if ("file:" === LC.protocol) {
            if (!lC) throw new Error("file: protocol is not available in this PostCSS build");
            cC.file = lC(LC)
          }
          let hC = vC.sourceContentFor(bC.source);
          return hC && (cC.source = hC), cC
        }
        toJSON() {
          let CC = {};
          for (let DC of ["hasBOM", "css", "file", "id"]) null != this[DC] && (CC[DC] = this[DC]);
          return this.map && (CC.map = {
            ...this.map
          }, CC.map.consumerCache && (CC.map.consumerCache = void 0)), CC
        }
        get from() {
          return this.file || this.id
        }
      }
      return ID = kC, kC.default = kC, KC && KC.registerInput && KC.registerInput(kC), ID
    }

    function Tl() {
      if (tD) return qD;
      tD = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = iD, {
        dirname: lC,
        relative: oC,
        resolve: aC,
        sep: PC
      } = iD, {
        pathToFileURL: AC
      } = iD, KC = Ul(), LC = Boolean(CC && DC), vC = Boolean(lC && aC && oC && PC);
      return qD = class {
        constructor(CC, DC, lC, oC) {
          this.stringify = CC, this.mapOpts = lC.map || {}, this.root = DC, this.opts = lC, this.css = oC, this.originalCSS = oC, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let CC;
          CC = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let DC = "\n";
          this.css.includes("\r\n") && (DC = "\r\n"), this.css += DC + "/*# sourceMappingURL=" + CC + " */"
        }
        applyPrevMaps() {
          for (let DC of this.previous()) {
            let oC, aC = this.toUrl(this.path(DC.file)),
              PC = DC.root || lC(DC.file);
            !1 === this.mapOpts.sourcesContent ? (oC = new CC(DC.text), oC.sourcesContent && (oC.sourcesContent = null)) : oC = DC.consumer(), this.map.applySourceMap(oC, aC, this.toUrl(this.path(PC)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let CC;
              for (let DC = this.root.nodes.length - 1; DC >= 0; DC--) CC = this.root.nodes[DC], "comment" === CC.type && 0 === CC.text.indexOf("# sourceMappingURL=") && this.root.removeChild(DC)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), vC && LC && this.isMap()) return this.generateMap();
          {
            let CC = "";
            return this.stringify(this.root, (DC => {
              CC += DC
            })), [CC]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let CC = this.previous()[0].consumer();
            CC.file = this.outputFile(), this.map = DC.fromSourceMap(CC, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new DC({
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
          this.css = "", this.map = new DC({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let CC, lC, oC = 1,
            aC = 1,
            PC = "<no source>",
            AC = {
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
          this.stringify(this.root, ((DC, KC, LC) => {
            if (this.css += DC, KC && "end" !== LC && (AC.generated.line = oC, AC.generated.column = aC - 1, KC.source && KC.source.start ? (AC.source = this.sourcePath(KC), AC.original.line = KC.source.start.line, AC.original.column = KC.source.start.column - 1, this.map.addMapping(AC)) : (AC.source = PC, AC.original.line = 1, AC.original.column = 0, this.map.addMapping(AC))), CC = DC.match(/\n/g), CC ? (oC += CC.length, lC = DC.lastIndexOf("\n"), aC = DC.length - lC) : aC += DC.length, KC && "start" !== LC) {
              let CC = KC.parent || {
                raws: {}
              };
              ("decl" === KC.type || "atrule" === KC.type && !KC.nodes) && KC === CC.last && !CC.raws.semicolon || (KC.source && KC.source.end ? (AC.source = this.sourcePath(KC), AC.original.line = KC.source.end.line, AC.original.column = KC.source.end.column - 1, AC.generated.line = oC, AC.generated.column = aC - 2, this.map.addMapping(AC)) : (AC.source = PC, AC.original.line = 1, AC.original.column = 0, AC.generated.line = oC, AC.generated.column = aC - 1, this.map.addMapping(AC)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((CC => CC.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let CC = this.mapOpts.annotation;
          return ("undefined" === typeof CC || !0 === CC) && (!this.previous().length || this.previous().some((CC => CC.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((CC => CC.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(CC) {
          if (this.mapOpts.absolute) return CC;
          if (60 === CC.charCodeAt(0)) return CC;
          if (/^\w+:\/\//.test(CC)) return CC;
          let DC = this.memoizedPaths.get(CC);
          if (DC) return DC;
          let PC = this.opts.to ? lC(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (PC = lC(aC(PC, this.mapOpts.annotation)));
          let AC = oC(PC, CC);
          return this.memoizedPaths.set(CC, AC), AC
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((CC => {
              if (CC.source && CC.source.input.map) {
                let DC = CC.source.input.map;
                this.previousMaps.includes(DC) || this.previousMaps.push(DC)
              }
            }));
            else {
              let CC = new KC(this.originalCSS, this.opts);
              CC.map && this.previousMaps.push(CC.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let CC = {};
          if (this.root) this.root.walk((DC => {
            if (DC.source) {
              let lC = DC.source.input.from;
              if (lC && !CC[lC]) {
                CC[lC] = !0;
                let oC = this.usesFileUrls ? this.toFileUrl(lC) : this.toUrl(this.path(lC));
                this.map.setSourceContent(oC, DC.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let CC = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(CC, this.css)
          }
        }
        sourcePath(CC) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(CC.source.input.from) : this.toUrl(this.path(CC.source.input.from))
        }
        toBase64(CC) {
          return Buffer ? Buffer.from(CC).toString("base64") : window.btoa(unescape(encodeURIComponent(CC)))
        }
        toFileUrl(CC) {
          let DC = this.memoizedFileURLs.get(CC);
          if (DC) return DC;
          if (AC) {
            let DC = AC(CC).toString();
            return this.memoizedFileURLs.set(CC, DC), DC
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(CC) {
          let DC = this.memoizedURLs.get(CC);
          if (DC) return DC;
          "\\" === PC && (CC = CC.replace(/\\/g, "/"));
          let lC = encodeURI(CC).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(CC, lC), lC
        }
      }
    }

    function dl() {
      if (JD) return FD;
      JD = 1;
      let CC = Sl();
      class DC extends CC {
        constructor(CC) {
          super(CC), this.type = "comment"
        }
      }
      return FD = DC, DC.default = DC, FD
    }

    function Ml() {
      if (VD) return OD;
      VD = 1;
      let CC, DC, lC, oC, {
          isClean: aC,
          my: PC
        } = wl(),
        AC = Bl(),
        KC = dl(),
        LC = Sl();

      function vC(CC) {
        return CC.map((CC => (CC.nodes && (CC.nodes = vC(CC.nodes)), delete CC.source, CC)))
      }

      function bC(CC) {
        if (CC[aC] = !1, CC.proxyOf.nodes)
          for (let DC of CC.proxyOf.nodes) bC(DC)
      }
      class cC extends LC {
        append() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          for (let oC of DC) {
            let CC = this.normalize(oC, this.last);
            for (let DC of CC) this.proxyOf.nodes.push(DC)
          }
          return this.markDirty(), this
        }
        cleanRaws(CC) {
          if (super.cleanRaws(CC), this.nodes)
            for (let DC of this.nodes) DC.cleanRaws(CC)
        }
        each(CC) {
          if (!this.proxyOf.nodes) return;
          let DC, lC, oC = this.getIterator();
          for (; this.indexes[oC] < this.proxyOf.nodes.length && (DC = this.indexes[oC], lC = CC(this.proxyOf.nodes[DC], DC), !1 !== lC);) this.indexes[oC] += 1;
          return delete this.indexes[oC], lC
        }
        every(CC) {
          return this.nodes.every(CC)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let CC = this.lastEach;
          return this.indexes[CC] = 0, CC
        }
        getProxyProcessor() {
          return {
            get: (CC, DC) => "proxyOf" === DC ? CC : CC[DC] ? "each" === DC || "string" === typeof DC && DC.startsWith("walk") ? function() {
              for (var lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
              return CC[DC](...oC.map((CC => "function" === typeof CC ? (DC, lC) => CC(DC.toProxy(), lC) : CC)))
            } : "every" === DC || "some" === DC ? lC => CC[DC]((function(CC) {
              for (var DC = arguments.length, oC = new Array(DC > 1 ? DC - 1 : 0), aC = 1; aC < DC; aC++) oC[aC - 1] = arguments[aC];
              return lC(CC.toProxy(), ...oC)
            })) : "root" === DC ? () => CC.root().toProxy() : "nodes" === DC ? CC.nodes.map((CC => CC.toProxy())) : "first" === DC || "last" === DC ? CC[DC].toProxy() : CC[DC] : CC[DC],
            set: (CC, DC, lC) => (CC[DC] === lC || (CC[DC] = lC, "name" !== DC && "params" !== DC && "selector" !== DC || CC.markDirty()), !0)
          }
        }
        index(CC) {
          return "number" === typeof CC ? CC : (CC.proxyOf && (CC = CC.proxyOf), this.proxyOf.nodes.indexOf(CC))
        }
        insertAfter(CC, DC) {
          let lC, oC = this.index(CC),
            aC = this.normalize(DC, this.proxyOf.nodes[oC]).reverse();
          oC = this.index(CC);
          for (let PC of aC) this.proxyOf.nodes.splice(oC + 1, 0, PC);
          for (let PC in this.indexes) lC = this.indexes[PC], oC < lC && (this.indexes[PC] = lC + aC.length);
          return this.markDirty(), this
        }
        insertBefore(CC, DC) {
          let lC, oC = this.index(CC),
            aC = 0 === oC && "prepend",
            PC = this.normalize(DC, this.proxyOf.nodes[oC], aC).reverse();
          oC = this.index(CC);
          for (let AC of PC) this.proxyOf.nodes.splice(oC, 0, AC);
          for (let AC in this.indexes) lC = this.indexes[AC], oC <= lC && (this.indexes[AC] = lC + PC.length);
          return this.markDirty(), this
        }
        normalize(oC, LC) {
          if ("string" === typeof oC) oC = vC(CC(oC).nodes);
          else if ("undefined" === typeof oC) oC = [];
          else if (Array.isArray(oC)) {
            oC = oC.slice(0);
            for (let CC of oC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if ("root" === oC.type && "document" !== this.type) {
            oC = oC.nodes.slice(0);
            for (let CC of oC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if (oC.type) oC = [oC];
          else if (oC.prop) {
            if ("undefined" === typeof oC.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof oC.value && (oC.value = String(oC.value)), oC = [new AC(oC)]
          } else if (oC.selector) oC = [new DC(oC)];
          else if (oC.name) oC = [new lC(oC)];
          else {
            if (!oC.text) throw new Error("Unknown node type in node creation");
            oC = [new KC(oC)]
          }
          return oC.map((CC => (CC[PC] || cC.rebuild(CC), (CC = CC.proxyOf).parent && CC.parent.removeChild(CC), CC[aC] && bC(CC), "undefined" === typeof CC.raws.before && LC && "undefined" !== typeof LC.raws.before && (CC.raws.before = LC.raws.before.replace(/\S/g, "")), CC.parent = this.proxyOf, CC)))
        }
        prepend() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          DC = DC.reverse();
          for (let oC of DC) {
            let CC = this.normalize(oC, this.first, "prepend").reverse();
            for (let DC of CC) this.proxyOf.nodes.unshift(DC);
            for (let DC in this.indexes) this.indexes[DC] = this.indexes[DC] + CC.length
          }
          return this.markDirty(), this
        }
        push(CC) {
          return CC.parent = this, this.proxyOf.nodes.push(CC), this
        }
        removeAll() {
          for (let CC of this.proxyOf.nodes) CC.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(CC) {
          let DC;
          CC = this.index(CC), this.proxyOf.nodes[CC].parent = void 0, this.proxyOf.nodes.splice(CC, 1);
          for (let lC in this.indexes) DC = this.indexes[lC], DC >= CC && (this.indexes[lC] = DC - 1);
          return this.markDirty(), this
        }
        replaceValues(CC, DC, lC) {
          return lC || (lC = DC, DC = {}), this.walkDecls((oC => {
            DC.props && !DC.props.includes(oC.prop) || DC.fast && !oC.value.includes(DC.fast) || (oC.value = oC.value.replace(CC, lC))
          })), this.markDirty(), this
        }
        some(CC) {
          return this.nodes.some(CC)
        }
        walk(CC) {
          return this.each(((DC, lC) => {
            let oC;
            try {
              oC = CC(DC, lC)
            } catch (aC) {
              throw DC.addToError(aC)
            }
            return !1 !== oC && DC.walk && (oC = DC.walk(CC)), oC
          }))
        }
        walkAtRules(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("atrule" === lC.type && CC.test(lC.name)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("atrule" === lC.type && lC.name === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("atrule" === CC.type) return DC(CC, lC)
          })))
        }
        walkComments(CC) {
          return this.walk(((DC, lC) => {
            if ("comment" === DC.type) return CC(DC, lC)
          }))
        }
        walkDecls(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("decl" === lC.type && CC.test(lC.prop)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("decl" === lC.type && lC.prop === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("decl" === CC.type) return DC(CC, lC)
          })))
        }
        walkRules(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("rule" === lC.type && CC.test(lC.selector)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("rule" === lC.type && lC.selector === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("rule" === CC.type) return DC(CC, lC)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return cC.registerParse = DC => {
        CC = DC
      }, cC.registerRule = CC => {
        DC = CC
      }, cC.registerAtRule = CC => {
        lC = CC
      }, cC.registerRoot = CC => {
        oC = CC
      }, OD = cC, cC.default = cC, cC.rebuild = CC => {
        "atrule" === CC.type ? Object.setPrototypeOf(CC, lC.prototype) : "rule" === CC.type ? Object.setPrototypeOf(CC, DC.prototype) : "decl" === CC.type ? Object.setPrototypeOf(CC, AC.prototype) : "comment" === CC.type ? Object.setPrototypeOf(CC, KC.prototype) : "root" === CC.type && Object.setPrototypeOf(CC, oC.prototype), CC[PC] = !0, CC.nodes && CC.nodes.forEach((CC => {
          cC.rebuild(CC)
        }))
      }, OD
    }

    function Il() {
      if (WD) return HD;
      WD = 1;
      let CC, DC, lC = Ml();
      class oC extends lC {
        constructor(CC) {
          super({
            type: "document",
            ...CC
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new DC, this, lC).stringify()
        }
      }
      return oC.registerLazyResult = DC => {
        CC = DC
      }, oC.registerProcessor = CC => {
        DC = CC
      }, HD = oC, oC.default = oC, HD
    }

    function el() {
      if (fD) return mD;
      fD = 1;
      let CC = {};
      return mD = function(DC) {
        CC[DC] || (CC[DC] = !0, "undefined" !== typeof console && console.warn && console.warn(DC))
      }
    }

    function ql() {
      if (gD) return GD;
      gD = 1;
      class CC {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = CC, DC.node && DC.node.source) {
            let CC = DC.node.rangeBy(DC);
            this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
          }
          for (let lC in DC) this[lC] = DC[lC]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return GD = CC, CC.default = CC, GD
    }

    function tl() {
      if (YD) return zD;
      YD = 1;
      let CC = ql();
      class DC {
        constructor(CC, DC, lC) {
          this.processor = CC, this.messages = [], this.root = DC, this.opts = lC, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          lC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (lC.plugin = this.lastPlugin.postcssPlugin);
          let oC = new CC(DC, lC);
          return this.messages.push(oC), oC
        }
        warnings() {
          return this.messages.filter((CC => "warning" === CC.type))
        }
        get content() {
          return this.css
        }
      }
      return zD = DC, DC.default = DC, zD
    }

    function Fl() {
      if (Dl) return Cl;
      Dl = 1;
      let CC = Ml();
      class DC extends CC {
        constructor(CC) {
          super(CC), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Cl = DC, DC.default = DC, CC.registerAtRule(DC), Cl
    }

    function Jl() {
      if (ol) return ll;
      ol = 1;
      let CC, DC, lC = Ml();
      class oC extends lC {
        constructor(CC) {
          super(CC), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(CC, DC, lC) {
          let oC = super.normalize(CC);
          if (DC)
            if ("prepend" === lC) this.nodes.length > 1 ? DC.raws.before = this.nodes[1].raws.before : delete DC.raws.before;
            else if (this.first !== DC)
            for (let aC of oC) aC.raws.before = DC.raws.before;
          return oC
        }
        removeChild(CC, DC) {
          let lC = this.index(CC);
          return !DC && 0 === lC && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[lC].raws.before), super.removeChild(CC)
        }
        toResult() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new DC, this, lC).stringify()
        }
      }
      return oC.registerLazyResult = DC => {
        CC = DC
      }, oC.registerProcessor = CC => {
        DC = CC
      }, ll = oC, oC.default = oC, lC.registerRoot(oC), ll
    }

    function Ol() {
      if (Pl) return al;
      Pl = 1;
      let CC = {
        comma: DC => CC.split(DC, [","], !0),
        space: DC => CC.split(DC, [" ", "\n", "\t"]),
        split(CC, DC, lC) {
          let oC = [],
            aC = "",
            PC = !1,
            AC = 0,
            KC = !1,
            LC = "",
            vC = !1;
          for (let bC of CC) vC ? vC = !1 : "\\" === bC ? vC = !0 : KC ? bC === LC && (KC = !1) : '"' === bC || "'" === bC ? (KC = !0, LC = bC) : "(" === bC ? AC += 1 : ")" === bC ? AC > 0 && (AC -= 1) : 0 === AC && DC.includes(bC) && (PC = !0), PC ? ("" !== aC && oC.push(aC.trim()), aC = "", PC = !1) : aC += bC;
          return (lC || "" !== aC) && oC.push(aC.trim()), oC
        }
      };
      return al = CC, CC.default = CC, al
    }

    function Vl() {
      if (Kl) return Al;
      Kl = 1;
      let CC = Ml(),
        DC = Ol();
      class lC extends CC {
        constructor(CC) {
          super(CC), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return DC.comma(this.selector)
        }
        set selectors(CC) {
          let DC = this.selector ? this.selector.match(/,\s*/) : null,
            lC = DC ? DC[0] : "," + this.raw("between", "beforeOpen");
          this.selector = CC.join(lC)
        }
      }
      return Al = lC, lC.default = lC, CC.registerRule(lC), Al
    }

    function Hl() {
      if (vl) return Ll;
      vl = 1;
      let CC = Bl(),
        DC = function() {
          if (pD) return ND;
          pD = 1;
          const CC = "'".charCodeAt(0),
            DC = '"'.charCodeAt(0),
            lC = "\\".charCodeAt(0),
            oC = "/".charCodeAt(0),
            aC = "\n".charCodeAt(0),
            PC = " ".charCodeAt(0),
            AC = "\f".charCodeAt(0),
            KC = "\t".charCodeAt(0),
            LC = "\r".charCodeAt(0),
            vC = "[".charCodeAt(0),
            bC = "]".charCodeAt(0),
            cC = "(".charCodeAt(0),
            hC = ")".charCodeAt(0),
            kC = "{".charCodeAt(0),
            QC = "}".charCodeAt(0),
            rC = ";".charCodeAt(0),
            yC = "*".charCodeAt(0),
            iC = ":".charCodeAt(0),
            XC = "@".charCodeAt(0),
            RC = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            EC = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            xC = /.[\r\n"'(/\\]/,
            nC = /[\da-f]/i;
          return ND = function(wC) {
            let uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              eC = wC.css.valueOf(),
              qC = IC.ignoreErrors,
              tC = eC.length,
              FC = 0,
              JC = [],
              OC = [];

            function VC(CC) {
              throw wC.error("Unclosed " + CC, FC)
            }
            return {
              back: function(CC) {
                OC.push(CC)
              },
              endOfFile: function() {
                return 0 === OC.length && FC >= tC
              },
              nextToken: function(wC) {
                if (OC.length) return OC.pop();
                if (FC >= tC) return;
                let IC = !!wC && wC.ignoreUnclosed;
                switch (uC = eC.charCodeAt(FC), uC) {
                  case aC:
                  case PC:
                  case KC:
                  case LC:
                  case AC:
                    jC = FC;
                    do {
                      jC += 1, uC = eC.charCodeAt(jC)
                    } while (uC === PC || uC === aC || uC === KC || uC === LC || uC === AC);
                    MC = ["space", eC.slice(FC, jC)], FC = jC - 1;
                    break;
                  case vC:
                  case bC:
                  case kC:
                  case QC:
                  case iC:
                  case rC:
                  case hC: {
                    let CC = String.fromCharCode(uC);
                    MC = [CC, CC, FC];
                    break
                  }
                  case cC:
                    if (TC = JC.length ? JC.pop()[1] : "", dC = eC.charCodeAt(FC + 1), "url" === TC && dC !== CC && dC !== DC && dC !== PC && dC !== aC && dC !== KC && dC !== AC && dC !== LC) {
                      jC = FC;
                      do {
                        if (ZC = !1, jC = eC.indexOf(")", jC + 1), -1 === jC) {
                          if (qC || IC) {
                            jC = FC;
                            break
                          }
                          VC("bracket")
                        }
                        for (UC = jC; eC.charCodeAt(UC - 1) === lC;) UC -= 1, ZC = !ZC
                      } while (ZC);
                      MC = ["brackets", eC.slice(FC, jC + 1), FC, jC], FC = jC
                    } else jC = eC.indexOf(")", FC + 1), BC = eC.slice(FC, jC + 1), -1 === jC || xC.test(BC) ? MC = ["(", "(", FC] : (MC = ["brackets", BC, FC, jC], FC = jC);
                    break;
                  case CC:
                  case DC:
                    SC = uC === CC ? "'" : '"', jC = FC;
                    do {
                      if (ZC = !1, jC = eC.indexOf(SC, jC + 1), -1 === jC) {
                        if (qC || IC) {
                          jC = FC + 1;
                          break
                        }
                        VC("string")
                      }
                      for (UC = jC; eC.charCodeAt(UC - 1) === lC;) UC -= 1, ZC = !ZC
                    } while (ZC);
                    MC = ["string", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  case XC:
                    RC.lastIndex = FC + 1, RC.test(eC), jC = 0 === RC.lastIndex ? eC.length - 1 : RC.lastIndex - 2, MC = ["at-word", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  case lC:
                    for (jC = FC, sC = !0; eC.charCodeAt(jC + 1) === lC;) jC += 1, sC = !sC;
                    if (uC = eC.charCodeAt(jC + 1), sC && uC !== oC && uC !== PC && uC !== aC && uC !== KC && uC !== LC && uC !== AC && (jC += 1, nC.test(eC.charAt(jC)))) {
                      for (; nC.test(eC.charAt(jC + 1));) jC += 1;
                      eC.charCodeAt(jC + 1) === PC && (jC += 1)
                    }
                    MC = ["word", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  default:
                    uC === oC && eC.charCodeAt(FC + 1) === yC ? (jC = eC.indexOf("*/", FC + 2) + 1, 0 === jC && (qC || IC ? jC = eC.length : VC("comment")), MC = ["comment", eC.slice(FC, jC + 1), FC, jC], FC = jC) : (EC.lastIndex = FC + 1, EC.test(eC), jC = 0 === EC.lastIndex ? eC.length - 1 : EC.lastIndex - 2, MC = ["word", eC.slice(FC, jC + 1), FC, jC], JC.push(MC), FC = jC)
                }
                return FC++, MC
              },
              position: function() {
                return FC
              }
            }
          }, ND
        }(),
        lC = dl(),
        oC = Fl(),
        aC = Jl(),
        PC = Vl();
      const AC = {
        empty: !0,
        space: !0
      };
      return Ll = class {
        constructor(CC) {
          this.input = CC, this.root = new aC, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: CC,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(CC) {
          let DC, lC, aC, PC = new oC;
          PC.name = CC[1].slice(1), "" === PC.name && this.unnamedAtrule(PC, CC), this.init(PC, CC[2]);
          let AC = !1,
            KC = !1,
            LC = [],
            vC = [];
          for (; !this.tokenizer.endOfFile();) {
            if (DC = (CC = this.tokenizer.nextToken())[0], "(" === DC || "[" === DC ? vC.push("(" === DC ? ")" : "]") : "{" === DC && vC.length > 0 ? vC.push("}") : DC === vC[vC.length - 1] && vC.pop(), 0 === vC.length) {
              if (";" === DC) {
                PC.source.end = this.ZE(CC[2]), PC.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === DC) {
                KC = !0;
                break
              }
              if ("}" === DC) {
                if (LC.length > 0) {
                  for (aC = LC.length - 1, lC = LC[aC]; lC && "space" === lC[0];) lC = LC[--aC];
                  lC && (PC.source.end = this.ZE(lC[3] || lC[2]), PC.source.end.offset++)
                }
                this.end(CC);
                break
              }
              LC.push(CC)
            } else LC.push(CC);
            if (this.tokenizer.endOfFile()) {
              AC = !0;
              break
            }
          }
          PC.raws.between = this.spacesAndCommentsFromEnd(LC), LC.length ? (PC.raws.afterName = this.spacesAndCommentsFromStart(LC), this.raw(PC, "params", LC), AC && (CC = LC[LC.length - 1], PC.source.end = this.ZE(CC[3] || CC[2]), PC.source.end.offset++, this.spaces = PC.raws.between, PC.raws.between = "")) : (PC.raws.afterName = "", PC.params = ""), KC && (PC.nodes = [], this.current = PC)
        }
        checkMissedSemicolon(CC) {
          let DC = this.colon(CC);
          if (!1 === DC) return;
          let lC, oC = 0;
          for (let aC = DC - 1; aC >= 0 && (lC = CC[aC], "space" === lC[0] || (oC += 1, 2 !== oC)); aC--);
          throw this.input.error("Missed semicolon", "word" === lC[0] ? lC[3] + 1 : lC[2])
        }
        colon(CC) {
          let DC, lC, oC, aC = 0;
          for (let [PC, AC] of CC.entries()) {
            if (DC = AC, lC = DC[0], "(" === lC && (aC += 1), ")" === lC && (aC -= 1), 0 === aC && ":" === lC) {
              if (oC) {
                if ("word" === oC[0] && "progid" === oC[1]) continue;
                return PC
              }
              this.doubleColon(DC)
            }
            oC = DC
          }
          return !1
        }
        comment(CC) {
          let DC = new lC;
          this.init(DC, CC[2]), DC.source.end = this.ZE(CC[3] || CC[2]), DC.source.end.offset++;
          let oC = CC[1].slice(2, -2);
          if (/^\s*$/.test(oC)) DC.text = "", DC.raws.left = oC, DC.raws.right = "";
          else {
            let CC = oC.match(/^(\s*)([^]*\S)(\s*)$/);
            DC.text = CC[2], DC.raws.left = CC[1], DC.raws.right = CC[3]
          }
        }
        createTokenizer() {
          this.tokenizer = DC(this.input)
        }
        decl(DC, lC) {
          let oC = new CC;
          this.init(oC, DC[0][2]);
          let aC, PC = DC[DC.length - 1];
          for (";" === PC[0] && (this.semicolon = !0, DC.pop()), oC.source.end = this.ZE(PC[3] || PC[2] || function(CC) {
              for (let DC = CC.length - 1; DC >= 0; DC--) {
                let lC = CC[DC],
                  oC = lC[3] || lC[2];
                if (oC) return oC
              }
            }(DC)), oC.source.end.offset++;
            "word" !== DC[0][0];) 1 === DC.length && this.unknownWord(DC), oC.raws.before += DC.shift()[1];
          for (oC.source.start = this.ZE(DC[0][2]), oC.prop = ""; DC.length;) {
            let CC = DC[0][0];
            if (":" === CC || "space" === CC || "comment" === CC) break;
            oC.prop += DC.shift()[1]
          }
          for (oC.raws.between = ""; DC.length;) {
            if (aC = DC.shift(), ":" === aC[0]) {
              oC.raws.between += aC[1];
              break
            }
            "word" === aC[0] && /\w/.test(aC[1]) && this.unknownWord([aC]), oC.raws.between += aC[1]
          }
          "_" !== oC.prop[0] && "*" !== oC.prop[0] || (oC.raws.before += oC.prop[0], oC.prop = oC.prop.slice(1));
          let AC, KC = [];
          for (; DC.length && (AC = DC[0][0], "space" === AC || "comment" === AC);) KC.push(DC.shift());
          this.precheckMissedSemicolon(DC);
          for (let CC = DC.length - 1; CC >= 0; CC--) {
            if (aC = DC[CC], "!important" === aC[1].toLowerCase()) {
              oC.important = !0;
              let lC = this.stringFrom(DC, CC);
              lC = this.spacesFromEnd(DC) + lC, " !important" !== lC && (oC.raws.important = lC);
              break
            }
            if ("important" === aC[1].toLowerCase()) {
              let lC = DC.slice(0),
                aC = "";
              for (let DC = CC; DC > 0; DC--) {
                let CC = lC[DC][0];
                if (0 === aC.trim().indexOf("!") && "space" !== CC) break;
                aC = lC.pop()[1] + aC
              }
              0 === aC.trim().indexOf("!") && (oC.important = !0, oC.raws.important = aC, DC = lC)
            }
            if ("space" !== aC[0] && "comment" !== aC[0]) break
          }
          DC.some((CC => "space" !== CC[0] && "comment" !== CC[0])) && (oC.raws.between += KC.map((CC => CC[1])).join(""), KC = []), this.raw(oC, "value", KC.concat(DC), lC), oC.value.includes(":") && !lC && this.checkMissedSemicolon(DC)
        }
        doubleColon(CC) {
          throw this.input.error("Double colon", {
            offset: CC[2]
          }, {
            offset: CC[2] + CC[1].length
          })
        }
        emptyRule(CC) {
          let DC = new PC;
          this.init(DC, CC[2]), DC.selector = "", DC.raws.between = "", this.current = DC
        }
        end(CC) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.ZE(CC[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(CC)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.ZE(this.tokenizer.position())
        }
        freeSemicolon(CC) {
          if (this.spaces += CC[1], this.current.nodes) {
            let CC = this.current.nodes[this.current.nodes.length - 1];
            CC && "rule" === CC.type && !CC.raws.ownSemicolon && (CC.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        ZE(CC) {
          let DC = this.input.fromOffset(CC);
          return {
            column: DC.col,
            line: DC.line,
            offset: CC
          }
        }
        init(CC, DC) {
          this.current.push(CC), CC.source = {
            input: this.input,
            start: this.ZE(DC)
          }, CC.raws.before = this.spaces, this.spaces = "", "comment" !== CC.type && (this.semicolon = !1)
        }
        other(CC) {
          let DC = !1,
            lC = null,
            oC = !1,
            aC = null,
            PC = [],
            AC = CC[1].startsWith("--"),
            KC = [],
            LC = CC;
          for (; LC;) {
            if (lC = LC[0], KC.push(LC), "(" === lC || "[" === lC) aC || (aC = LC), PC.push("(" === lC ? ")" : "]");
            else if (AC && oC && "{" === lC) aC || (aC = LC), PC.push("}");
            else if (0 === PC.length) {
              if (";" === lC) {
                if (oC) return void this.decl(KC, AC);
                break
              }
              if ("{" === lC) return void this.rule(KC);
              if ("}" === lC) {
                this.tokenizer.back(KC.pop()), DC = !0;
                break
              }
              ":" === lC && (oC = !0)
            } else lC === PC[PC.length - 1] && (PC.pop(), 0 === PC.length && (aC = null));
            LC = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (DC = !0), PC.length > 0 && this.unclosedBracket(aC), DC && oC) {
            if (!AC)
              for (; KC.length && (LC = KC[KC.length - 1][0], "space" === LC || "comment" === LC);) this.tokenizer.back(KC.pop());
            this.decl(KC, AC)
          } else this.unknownWord(KC)
        }
        parse() {
          let CC;
          for (; !this.tokenizer.endOfFile();) switch (CC = this.tokenizer.nextToken(), CC[0]) {
            case "space":
              this.spaces += CC[1];
              break;
            case ";":
              this.freeSemicolon(CC);
              break;
            case "}":
              this.end(CC);
              break;
            case "comment":
              this.comment(CC);
              break;
            case "at-word":
              this.atrule(CC);
              break;
            case "{":
              this.emptyRule(CC);
              break;
            default:
              this.other(CC)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(CC, DC, lC, oC) {
          let aC, PC, KC, LC, vC = lC.length,
            bC = "",
            cC = !0;
          for (let hC = 0; hC < vC; hC += 1) aC = lC[hC], PC = aC[0], "space" !== PC || hC !== vC - 1 || oC ? "comment" === PC ? (LC = lC[hC - 1] ? lC[hC - 1][0] : "empty", KC = lC[hC + 1] ? lC[hC + 1][0] : "empty", AC[LC] || AC[KC] || "," === bC.slice(-1) ? cC = !1 : bC += aC[1]) : bC += aC[1] : cC = !1;
          if (!cC) {
            let oC = lC.reduce(((CC, DC) => CC + DC[1]), "");
            CC.raws[DC] = {
              raw: oC,
              value: bC
            }
          }
          CC[DC] = bC
        }
        rule(CC) {
          CC.pop();
          let DC = new PC;
          this.init(DC, CC[0][2]), DC.raws.between = this.spacesAndCommentsFromEnd(CC), this.raw(DC, "selector", CC), this.current = DC
        }
        spacesAndCommentsFromEnd(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[CC.length - 1][0], "space" === DC || "comment" === DC);) lC = CC.pop()[1] + lC;
          return lC
        }
        spacesAndCommentsFromStart(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[0][0], "space" === DC || "comment" === DC);) lC += CC.shift()[1];
          return lC
        }
        spacesFromEnd(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[CC.length - 1][0], "space" === DC);) lC = CC.pop()[1] + lC;
          return lC
        }
        stringFrom(CC, DC) {
          let lC = "";
          for (let oC = DC; oC < CC.length; oC++) lC += CC[oC][1];
          return CC.splice(DC, CC.length - DC), lC
        }
        unclosedBlock() {
          let CC = this.current.source.start;
          throw this.input.error("Unclosed block", CC.line, CC.column)
        }
        unclosedBracket(CC) {
          throw this.input.error("Unclosed bracket", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unexpectedClose(CC) {
          throw this.input.error("Unexpected }", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unknownWord(CC) {
          throw this.input.error("Unknown word", {
            offset: CC[0][2]
          }, {
            offset: CC[0][2] + CC[0][1].length
          })
        }
        unnamedAtrule(CC, DC) {
          throw this.input.error("At-rule without name", {
            offset: DC[2]
          }, {
            offset: DC[2] + DC[1].length
          })
        }
      }
    }

    function Wl() {
      if (cl) return bl;
      cl = 1;
      let CC = Ml(),
        DC = Hl(),
        lC = Ul();

      function oC(CC, oC) {
        let aC = new lC(CC, oC),
          PC = new DC(aC);
        try {
          PC.parse()
        } catch (AC) {
          throw AC
        }
        return PC.root
      }
      return bl = oC, oC.default = oC, CC.registerParse(oC), bl
    }

    function ml() {
      if (kl) return hl;
      kl = 1;
      let {
        isClean: CC,
        my: DC
      } = wl(), lC = Tl(), oC = jl(), aC = Ml(), PC = Il(), AC = (el(), tl()), KC = Wl(), LC = Jl();
      const vC = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        bC = {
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
        cC = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hC(CC) {
        return "object" === typeof CC && "function" === typeof CC.then
      }

      function kC(CC) {
        let DC = !1,
          lC = vC[CC.type];
        return "decl" === CC.type ? DC = CC.prop.toLowerCase() : "atrule" === CC.type && (DC = CC.name.toLowerCase()), DC && CC.append ? [lC, lC + "-" + DC, 0, lC + "Exit", lC + "Exit-" + DC] : DC ? [lC, lC + "-" + DC, lC + "Exit", lC + "Exit-" + DC] : CC.append ? [lC, 0, lC + "Exit"] : [lC, lC + "Exit"]
      }

      function QC(CC) {
        let DC;
        return DC = "document" === CC.type ? ["Document", 0, "DocumentExit"] : "root" === CC.type ? ["Root", 0, "RootExit"] : kC(CC), {
          eventIndex: 0,
          events: DC,
          iterator: 0,
          node: CC,
          visitorIndex: 0,
          visitors: []
        }
      }

      function rC(DC) {
        return DC[CC] = !1, DC.nodes && DC.nodes.forEach((CC => rC(CC))), DC
      }
      let yC = {};
      class iC {
        constructor(CC, lC, oC) {
          let PC;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof lC || null === lC || "root" !== lC.type && "document" !== lC.type)
            if (lC instanceof iC || lC instanceof AC) PC = rC(lC.root), lC.map && ("undefined" === typeof oC.map && (oC.map = {}), oC.map.inline || (oC.map.inline = !1), oC.map.prev = lC.map);
            else {
              let CC = KC;
              oC.syntax && (CC = oC.syntax.parse), oC.parser && (CC = oC.parser), CC.parse && (CC = CC.parse);
              try {
                PC = CC(lC, oC)
              } catch (LC) {
                this.processed = !0, this.error = LC
              }
              PC && !PC[DC] && aC.rebuild(PC)
            }
          else PC = rC(lC);
          this.result = new AC(CC, PC, oC), this.helpers = {
            ...yC,
            postcss: yC,
            result: this.result
          }, this.plugins = this.processor.plugins.map((CC => "object" === typeof CC && CC.prepare ? {
            ...CC,
            ...CC.prepare(this.result)
          } : CC))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(CC, DC) {
          let lC = this.result.lastPlugin;
          try {
            DC && DC.addToError(CC), this.error = CC, "CssSyntaxError" !== CC.name || CC.plugin ? lC.postcssVersion : (CC.plugin = lC.postcssPlugin, CC.setMessage())
          } catch (oC) {
            console && console.error && console.error(oC)
          }
          return CC
        }
        prepareVisitors() {
          this.listeners = {};
          let CC = (CC, DC, lC) => {
            this.listeners[DC] || (this.listeners[DC] = []), this.listeners[DC].push([CC, lC])
          };
          for (let DC of this.plugins)
            if ("object" === typeof DC)
              for (let lC in DC) {
                if (!bC[lC] && /^[A-Z]/.test(lC)) throw new Error(`Unknown event ${lC} in ${DC.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!cC[lC])
                  if ("object" === typeof DC[lC])
                    for (let oC in DC[lC]) CC(DC, "*" === oC ? lC : lC + "-" + oC.toLowerCase(), DC[lC][oC]);
                  else "function" === typeof DC[lC] && CC(DC, lC, DC[lC])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let CC = 0; CC < this.plugins.length; CC++) {
            let lC = this.plugins[CC],
              oC = this.runOnRoot(lC);
            if (hC(oC)) try {
              await oC
            } catch (DC) {
              throw this.handleError(DC)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DC = this.result.root;
            for (; !DC[CC];) {
              DC[CC] = !0;
              let oC = [QC(DC)];
              for (; oC.length > 0;) {
                let CC = this.visitTick(oC);
                if (hC(CC)) try {
                  await CC
                } catch (lC) {
                  let CC = oC[oC.length - 1].node;
                  throw this.handleError(lC, CC)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [CC, oC] of this.listeners.OnceExit) {
                this.result.lastPlugin = CC;
                try {
                  if ("document" === DC.type) {
                    let CC = DC.nodes.map((CC => oC(CC, this.helpers)));
                    await Promise.all(CC)
                  } else await oC(DC, this.helpers)
                } catch (lC) {
                  throw this.handleError(lC)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(CC) {
          this.result.lastPlugin = CC;
          try {
            if ("object" === typeof CC && CC.Once) {
              if ("document" === this.result.root.type) {
                let DC = this.result.root.nodes.map((DC => CC.Once(DC, this.helpers)));
                return hC(DC[0]) ? Promise.all(DC) : DC
              }
              return CC.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof CC) return CC(this.result.root, this.result)
          } catch (DC) {
            throw this.handleError(DC)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let CC = this.result.opts,
            DC = oC;
          CC.syntax && (DC = CC.syntax.stringify), CC.stringifier && (DC = CC.stringifier), DC.stringify && (DC = DC.stringify);
          let aC = new lC(DC, this.result.root, this.result.opts).generate();
          return this.result.css = aC[0], this.result.map = aC[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let CC of this.plugins) {
            if (hC(this.runOnRoot(CC))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DC = this.result.root;
            for (; !DC[CC];) DC[CC] = !0, this.walkSync(DC);
            if (this.listeners.OnceExit)
              if ("document" === DC.type)
                for (let CC of DC.nodes) this.visitSync(this.listeners.OnceExit, CC);
              else this.visitSync(this.listeners.OnceExit, DC)
          }
          return this.result
        }
        then(CC, DC) {
          return this.async().then(CC, DC)
        }
        toString() {
          return this.css
        }
        visitSync(CC, DC) {
          for (let [oC, aC] of CC) {
            let CC;
            this.result.lastPlugin = oC;
            try {
              CC = aC(DC, this.helpers)
            } catch (lC) {
              throw this.handleError(lC, DC.proxyOf)
            }
            if ("root" !== DC.type && "document" !== DC.type && !DC.parent) return !0;
            if (hC(CC)) throw this.getAsyncError()
          }
        }
        visitTick(DC) {
          let lC = DC[DC.length - 1],
            {
              node: oC,
              visitors: aC
            } = lC;
          if ("root" !== oC.type && "document" !== oC.type && !oC.parent) return void DC.pop();
          if (aC.length > 0 && lC.visitorIndex < aC.length) {
            let [CC, DC] = aC[lC.visitorIndex];
            lC.visitorIndex += 1, lC.visitorIndex === aC.length && (lC.visitors = [], lC.visitorIndex = 0), this.result.lastPlugin = CC;
            try {
              return DC(oC.toProxy(), this.helpers)
            } catch (AC) {
              throw this.handleError(AC, oC)
            }
          }
          if (0 !== lC.iterator) {
            let aC, PC = lC.iterator;
            for (; aC = oC.nodes[oC.indexes[PC]];)
              if (oC.indexes[PC] += 1, !aC[CC]) return aC[CC] = !0, void DC.push(QC(aC));
            lC.iterator = 0, delete oC.indexes[PC]
          }
          let PC = lC.events;
          for (; lC.eventIndex < PC.length;) {
            let DC = PC[lC.eventIndex];
            if (lC.eventIndex += 1, 0 === DC) return void(oC.nodes && oC.nodes.length && (oC[CC] = !0, lC.iterator = oC.getIterator()));
            if (this.listeners[DC]) return void(lC.visitors = this.listeners[DC])
          }
          DC.pop()
        }
        walkSync(DC) {
          DC[CC] = !0;
          let lC = kC(DC);
          for (let oC of lC)
            if (0 === oC) DC.nodes && DC.each((DC => {
              DC[CC] || this.walkSync(DC)
            }));
            else {
              let CC = this.listeners[oC];
              if (CC && this.visitSync(CC, DC.toProxy())) return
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
      return iC.registerPostcss = CC => {
        yC = CC
      }, hl = iC, iC.default = iC, LC.registerLazyResult(iC), PC.registerLazyResult(iC), hl
    }

    function fl() {
      if (il) return yl;
      il = 1;
      let CC = function() {
          if (rl) return Ql;
          rl = 1;
          let CC = Tl(),
            DC = jl(),
            lC = (el(), Wl());
          const oC = tl();
          class aC {
            constructor(lC, aC, PC) {
              let AC;
              aC = aC.toString(), this.stringified = !1, this._processor = lC, this._css = aC, this._opts = PC, this._map = void 0;
              let KC = DC;
              this.result = new oC(this._processor, AC, this._opts), this.result.css = aC;
              let LC = this;
              Object.defineProperty(this.result, "root", {
                get: () => LC.root
              });
              let vC = new CC(KC, AC, this._opts, aC);
              if (vC.isMap()) {
                let [CC, DC] = vC.generate();
                CC && (this.result.css = CC), DC && (this.result.map = DC)
              } else vC.clearAnnotation(), this.result.css = vC.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (CC) {
              return this.async().catch(CC)
            } finally(CC) {
              return this.async().then(CC, CC)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(CC, DC) {
              return this.async().then(CC, DC)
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
              let CC, DC = lC;
              try {
                CC = DC(this._css, this._opts)
              } catch (oC) {
                this.error = oC
              }
              if (this.error) throw this.error;
              return this._root = CC, CC
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Ql = aC, aC.default = aC, Ql
        }(),
        DC = ml(),
        lC = Il(),
        oC = Jl();
      class aC {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(CC)
        }
        normalize(CC) {
          let DC = [];
          for (let lC of CC)
            if (!0 === lC.postcss ? lC = lC() : lC.postcss && (lC = lC.postcss), "object" === typeof lC && Array.isArray(lC.plugins)) DC = DC.concat(lC.plugins);
            else if ("object" === typeof lC && lC.postcssPlugin) DC.push(lC);
          else if ("function" === typeof lC) DC.push(lC);
          else {
            if ("object" !== typeof lC || !lC.parse && !lC.stringify) throw new Error(lC + " is not a PostCSS plugin")
          }
          return DC
        }
        process(lC) {
          let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || oC.parser || oC.stringifier || oC.syntax ? new DC(this, lC, oC) : new CC(this, lC, oC)
        }
        use(CC) {
          return this.plugins = this.plugins.concat(this.normalize([CC])), this
        }
      }
      return yl = aC, aC.default = aC, oC.registerProcessor(aC), lC.registerProcessor(aC), yl
    }
    const Gl = hD(function() {
      if (xl) return El;
      xl = 1;
      let CC = ED(),
        DC = Bl(),
        lC = ml(),
        oC = Ml(),
        aC = fl(),
        PC = jl(),
        AC = function() {
          if (Rl) return Xl;
          Rl = 1;
          let CC = Bl(),
            DC = Zl(),
            lC = dl(),
            oC = Fl(),
            aC = Ul(),
            PC = Jl(),
            AC = Vl();

          function KC(LC, vC) {
            if (Array.isArray(LC)) return LC.map((CC => KC(CC)));
            let {
              inputs: bC,
              ...cC
            } = LC;
            if (bC) {
              vC = [];
              for (let CC of bC) {
                let lC = {
                  ...CC,
                  __proto__: aC.prototype
                };
                lC.map && (lC.map = {
                  ...lC.map,
                  __proto__: DC.prototype
                }), vC.push(lC)
              }
            }
            if (cC.nodes && (cC.nodes = LC.nodes.map((CC => KC(CC, vC)))), cC.source) {
              let {
                inputId: CC,
                ...DC
              } = cC.source;
              cC.source = DC, null != CC && (cC.source.input = vC[CC])
            }
            if ("root" === cC.type) return new PC(cC);
            if ("decl" === cC.type) return new CC(cC);
            if ("rule" === cC.type) return new AC(cC);
            if ("comment" === cC.type) return new lC(cC);
            if ("atrule" === cC.type) return new oC(cC);
            throw new Error("Unknown node type: " + LC.type)
          }
          return Xl = KC, KC.default = KC, Xl
        }(),
        KC = Il(),
        LC = ql(),
        vC = dl(),
        bC = Fl(),
        cC = tl(),
        hC = Ul(),
        kC = Wl(),
        QC = Ol(),
        rC = Vl(),
        yC = Jl(),
        iC = Sl();

      function XC() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return 1 === DC.length && Array.isArray(DC[0]) && (DC = DC[0]), new aC(DC)
      }
      return XC.plugin = function(CC, DC) {
        let lC, oC = !1;

        function PC() {
          console && console.warn && !oC && (oC = !0, console.warn(CC + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(CC + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let lC = DC(...arguments);
          return lC.postcssPlugin = CC, lC.postcssVersion = (new aC).version, lC
        }
        return Object.defineProperty(PC, "postcss", {
          get: () => (lC || (lC = PC()), lC)
        }), PC.process = function(CC, DC, lC) {
          return XC([PC(lC)]).process(CC, DC)
        }, PC
      }, XC.stringify = PC, XC.parse = kC, XC.fromJSON = AC, XC.list = QC, XC.comment = CC => new vC(CC), XC.atRule = CC => new bC(CC), XC.decl = CC => new DC(CC), XC.rule = CC => new rC(CC), XC.root = CC => new yC(CC), XC.document = CC => new KC(CC), XC.CssSyntaxError = CC, XC.Declaration = DC, XC.iW = oC, XC.Processor = aC, XC.Document = KC, XC.Comment = vC, XC.Warning = LC, XC.AtRule = bC, XC.Result = cC, XC.Input = hC, XC.Rule = rC, XC.Root = yC, XC.Node = iC, lC.registerPostcss(XC), El = XC, XC.default = XC, El
    }());
    Gl.stringify, Gl.fromJSON, Gl.plugin, Gl.parse, Gl.list, Gl.document, Gl.comment, Gl.atRule, Gl.rule, Gl.decl, Gl.root, Gl.CssSyntaxError, Gl.Declaration, Gl.iW, Gl.Processor, Gl.Document, Gl.Comment, Gl.Warning, Gl.AtRule, Gl.Result, Gl.Input, Gl.Rule, Gl.Root, Gl.Node;
    const gl = {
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

    function zl(CC, DC) {
      const lC = null == DC ? void 0 : DC.stylesWithHoverClass.get(CC);
      if (lC) return lC;
      let oC = CC;
      try {
        oC = Gl([bD, cD]).process(CC).css
      } catch (aC) {
        console.warn("Failed to adapt css for replay", aC)
      }
      return null == DC || DC.stylesWithHoverClass.set(CC, oC), oC
    }

    function Yl() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Nl = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      pl = new WeakSet;

    function Co(CC) {
      if (CC.UNSAFE_allowUnprotectedRebuild) return;
      const DC = CC.doc.defaultView;
      if (DC && (!pl.has(CC.doc) || ! function(CC) {
          if (!CC || "IFRAME" !== CC.tagName) return !1;
          if (!("sandbox" in CC)) return !1;
          const DC = Array.from(CC.sandbox);
          return 1 === DC.length && "allow-same-origin" === DC[0]
        }(DC.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Do(CC, DC, lC, oC) {
      const {
        doc: aC,
        hackCss: PC,
        cache: AC
      } = oC;
      CC.childNodes.length ? function(CC, DC, lC, oC) {
        const aC = [];
        for (const bC of CC.childNodes) bC.type === LC.Text && aC.push(bC);
        const PC = DC.split("/* rr_split */");
        for (; PC.length > 1 && PC.length > aC.length;) PC.splice(-2, 2, PC.slice(-2).join(""));
        let AC = "";
        lC && (AC = zl(PC.join(""), oC));
        let KC = 0,
          vC = -1;
        for (let LC = 0; LC < aC.length && LC !== PC.length; LC++) {
          const CC = aC[LC];
          let DC = PC[LC];
          const oC = LC < PC.length - 1 ? PC[LC + 1] : null;
          if (lC && oC) {
            let CC = KC,
              lC = oC.length;
            lC = Math.min(lC, 30);
            let aC = !1;
            for (; lC > 2; lC--) {
              const DC = oC.substring(0, lC),
                PC = AC.substring(KC).indexOf(DC);
              if (aC = -1 !== PC, aC) {
                CC += PC;
                break
              }
            }
            aC || (CC += DC.length), DC = AC.substring(KC, CC), KC = CC
          } else lC && (DC = AC.substring(KC)); - 1 !== vC && (DC = DC.substring(vC)), oC && (-1 !== vC || DC.endsWith("0p") && oC.startsWith("x")) && (vC = oC.indexOf("}"), -1 !== vC && (vC += 1, DC += oC.substring(0, vC))), CC.textContent = DC
        }
      }(CC, lC, PC, AC) : (PC && (lC = zl(lC, AC)), DC.appendChild(aC.createTextNode(lC)))
    }

    function oo(CC, DC) {
      var lC;
      const {
        doc: oC,
        hackCss: aC,
        cache: PC
      } = DC;
      switch (CC.type) {
        case LC.Document:
          return oC.implementation.createDocument(null, "", null);
        case LC.DocumentType:
          return oC.implementation.createDocumentType(CC.name || "html", CC.publicId, CC.systemId);
        case LC.Element: {
          const aC = function(CC) {
            let DC = gl[CC.tagName] ? gl[CC.tagName] : CC.tagName;
            return "link" === DC && CC.attributes._cssText && (DC = "style"), DC
          }(CC);
          let PC;
          CC.isSVG ? PC = oC.createElementNS("http://www.w3.org/2000/svg", aC) : (CC.isCustom && (null == (lC = oC.defaultView) ? void 0 : lC.customElements) && !oC.defaultView.customElements.get(CC.tagName) && oC.defaultView.customElements.define(CC.tagName, class extends oC.defaultView.HTMLElement {}), PC = oC.createElement(aC));
          const KC = {};
          for (const lC in CC.attributes) {
            if (!Object.prototype.hasOwnProperty.call(CC.attributes, lC)) continue;
            let LC = CC.attributes[lC];
            if (("option" !== aC || "selected" !== lC || !1 !== LC) && null !== LC)
              if (!0 === LC && (LC = ""), lC.startsWith("rr_")) KC[lC] = LC;
              else {
                if ("string" !== typeof LC);
                else {
                  if ("style" === aC && "_cssText" === lC) {
                    Do(CC, PC, LC, DC);
                    continue
                  }
                  if ("textarea" === aC && "value" === lC) {
                    PC.appendChild(oC.createTextNode(LC)), CC.childNodes = [];
                    continue
                  }
                }
                try {
                  if (CC.isSVG && "xlink:href" === lC) PC.setAttributeNS("http://www.w3.org/1999/xlink", lC, LC.toString());
                  else if ("onload" === lC || "onclick" === lC || "onmouse" === lC.substring(0, 7)) PC.setAttribute("_" + lC, LC.toString());
                  else {
                    if ("meta" === aC && "Content-Security-Policy" === CC.attributes["http-equiv"] && "content" === lC) {
                      PC.setAttribute("csp-content", LC.toString());
                      continue
                    }
                    "link" === aC && ("preload" === CC.attributes.rel && "script" === CC.attributes.as || "modulepreload" === CC.attributes.rel) || "link" === aC && "prefetch" === CC.attributes.rel && "string" === typeof CC.attributes.href && "js" === TC(CC.attributes.href) || ("img" === aC && CC.attributes.srcset && CC.attributes.rr_dataURL ? PC.setAttribute("rrweb-original-srcset", CC.attributes.srcset) : PC.setAttribute(lC, LC.toString()))
                  }
                } catch (AC) {}
              }
          }
          for (const DC in KC) {
            const lC = KC[DC];
            if ("canvas" === aC && "rr_dataURL" === DC) {
              const CC = oC.createElement("img");
              CC.onload = () => {
                const DC = PC.getContext("2d");
                DC && DC.drawImage(CC, 0, 0, CC.width, CC.height)
              }, CC.src = lC.toString(), PC.RRNodeType && (PC.rr_dataURL = lC.toString())
            } else if ("img" === aC && "rr_dataURL" === DC) {
              const DC = PC;
              DC.currentSrc.startsWith("data:") || (DC.setAttribute("rrweb-original-src", CC.attributes.src), DC.src = lC.toString())
            }
            if ("rr_width" === DC) PC.style.setProperty("width", lC.toString());
            else if ("rr_height" === DC) PC.style.setProperty("height", lC.toString());
            else if ("rr_mediaCurrentTime" === DC && "number" === typeof lC) PC.currentTime = lC;
            else if ("rr_mediaState" === DC) switch (lC) {
              case "played":
                PC.play().catch((CC => console.warn("media playback error", CC)));
                break;
              case "paused":
                PC.pause()
            } else "rr_mediaPlaybackRate" === DC && "number" === typeof lC ? PC.playbackRate = lC : "rr_mediaMuted" === DC && "boolean" === typeof lC ? PC.muted = lC : "rr_mediaLoop" === DC && "boolean" === typeof lC ? PC.loop = lC : "rr_mediaVolume" === DC && "number" === typeof lC ? PC.volume = lC : "rr_open_mode" === DC && PC.setAttribute("rr_open_mode", lC)
          }
          if (CC.isShadowHost)
            if (PC.shadowRoot)
              for (; PC.shadowRoot.firstChild;) PC.shadowRoot.removeChild(PC.shadowRoot.firstChild);
            else PC.attachShadow({
              mode: "open"
            });
          return "input" !== aC && "textarea" !== aC || PC.setAttribute("autocomplete", "off"), PC
        }
        case LC.Text:
          return CC.isStyle && aC ? oC.createTextNode(zl(CC.textContent, PC)) : oC.createTextNode(CC.textContent);
        case LC.CDATA:
          return oC.createCDATASection(CC.textContent);
        case LC.Comment:
          return oC.createComment(CC.textContent);
        default:
          return null
      }
    }

    function ao(CC, DC) {
      const {
        doc: lC,
        mirror: oC,
        skipChild: aC = !1,
        hackCss: PC = !0,
        afterAppend: AC,
        cache: KC
      } = DC;
      if (oC.has(CC.id)) {
        const DC = oC.naC(CC.id),
          lC = oC.getMeta(DC);
        if (bC = CC, (vC = lC) && bC && vC.type === bC.type && (vC.type === LC.Document ? vC.compatMode === bC.compatMode : vC.type === LC.DocumentType ? vC.name === bC.name && vC.publicId === bC.publicId && vC.systemId === bC.systemId : vC.type === LC.Comment || vC.type === LC.Text || vC.type === LC.CDATA ? vC.textContent === bC.textContent : vC.type === LC.Element && vC.tagName === bC.tagName && JSON.stringify(vC.attributes) === JSON.stringify(bC.attributes) && vC.isSVG === bC.isSVG && vC.needBlock === bC.needBlock)) return oC.naC(CC.id)
      }
      var vC, bC;
      let cC = oo(CC, {
        doc: lC,
        hackCss: PC,
        cache: KC
      });
      if (!cC) return null;
      if (CC.rootId && oC.naC(CC.rootId) !== lC && oC.replace(CC.rootId, lC), CC.type === LC.Document && (lC.close(), lC.open(), "BackCompat" === CC.compatMode && CC.childNodes && CC.childNodes[0].type !== LC.DocumentType && (CC.childNodes[0].type === LC.Element && "xmlns" in CC.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === CC.childNodes[0].attributes.xmlns ? lC.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : lC.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), cC = lC), oC.add(cC, CC), (CC.type === LC.Document || CC.type === LC.Element) && !aC)
        for (const hC of CC.childNodes) {
          const DC = ao(hC, {
            doc: lC,
            mirror: oC,
            skipChild: !1,
            hackCss: PC,
            afterAppend: AC,
            cache: KC
          });
          if (DC) {
            if (hC.isShadow && EC(cC) && cC.shadowRoot) cC.shadowRoot.appendChild(DC);
            else if (CC.type === LC.Document && hC.type == LC.Element) {
              const CC = DC;
              let lC = null;
              CC.childNodes.forEach((CC => {
                "BODY" === CC.nodeName && (lC = CC)
              })), lC ? (CC.removeChild(lC), cC.appendChild(DC), CC.appendChild(lC)) : cC.appendChild(DC)
            } else cC.appendChild(DC);
            AC && AC(DC, hC.id)
          } else console.warn("Failed to rebuild", hC)
        }
      return cC
    }

    function Po(CC, DC) {
      Co(DC);
      const {
        doc: lC,
        onVisit: oC,
        hackCss: aC = !0,
        afterAppend: PC,
        cache: AC,
        mirror: KC = new jC
      } = DC, vC = ao(CC, {
        doc: lC,
        mirror: KC,
        skipChild: !1,
        hackCss: aC,
        afterAppend: PC,
        cache: AC
      });
      return function(CC, DC) {
        for (const oC of CC.getIds()) CC.has(oC) && (lC = CC.naC(oC), DC(lC));
        var lC
      }(KC, (CC => {
        oC && oC(CC),
          function(CC, DC) {
            const lC = DC.getMeta(CC);
            if ((null == lC ? void 0 : lC.type) !== LC.Element) return;
            const oC = CC;
            for (const aC in lC.attributes) {
              if (!Object.prototype.hasOwnProperty.call(lC.attributes, aC) || !aC.startsWith("rr_")) continue;
              const CC = lC.attributes[aC];
              "rr_scrollLeft" === aC && (oC.scrollLeft = CC), "rr_scrollTop" === aC && (oC.scrollTop = CC)
            }
          }(CC, KC)
      })), vC
    }
    var Ao = Object.defineProperty,
      Ko = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? Ao(CC, DC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: lC
      }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC),
      Lo = Object.defineProperty,
      vo = (CC, DC, lC) => ((CC, DC, lC) => DC in CC ? Lo(CC, DC, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: lC
      }) : CC[DC] = lC)(CC, "symbol" !== typeof DC ? DC + "" : DC, lC);
    Date.now().toString();
    let bo = class {
      constructor() {
        vo(this, "idNodeMap", new Map), vo(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var DC;
        if (!CC) return -1;
        return (null == (DC = this.getMeta(CC)) ? void 0 : DC.id) ?? -1
      }
      naC(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const DC = this.getId(CC);
        this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, DC) {
        const lC = DC.id;
        this.idNodeMap.set(lC, CC), this.nodeMetaMap.set(CC, DC)
      }
      replace(CC, DC) {
        const lC = this.naC(CC);
        if (lC) {
          const CC = this.nodeMetaMap.get(lC);
          CC && this.nodeMetaMap.set(DC, CC)
        }
        this.idNodeMap.set(CC, DC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function co(CC) {
      return CC && CC.__esModule && Object.prototype.hasOwnProperty.call(CC, "default") ? CC.default : CC
    }

    function ho(CC) {
      if (CC.__esModule) return CC;
      var DC = CC.default;
      if ("function" == typeof DC) {
        var lC = function CC() {
          return this instanceof CC ? Reflect.construct(DC, arguments, this.constructor) : DC.apply(this, arguments)
        };
        lC.prototype = DC.prototype
      } else lC = {};
      return Object.defineProperty(lC, "__esModule", {
        value: !0
      }), Object.keys(CC).forEach((function(DC) {
        var oC = Object.getOwnPropertyDescriptor(CC, DC);
        Object.defineProperty(lC, DC, oC.get ? oC : {
          enumerable: !0,
          get: function() {
            return CC[DC]
          }
        })
      })), lC
    }
    var ko, Qo = {
      exports: {}
    };

    function ro() {
      if (ko) return Qo.exports;
      ko = 1;
      var CC = String,
        DC = function() {
          return {
            isColorSupported: !1,
            reset: CC,
            bold: CC,
            dim: CC,
            italic: CC,
            underline: CC,
            inverse: CC,
            hidden: CC,
            strikethrough: CC,
            black: CC,
            red: CC,
            green: CC,
            yellow: CC,
            blue: CC,
            magenta: CC,
            cyan: CC,
            white: CC,
            gray: CC,
            bgBlack: CC,
            bgRed: CC,
            bgGreen: CC,
            bgYellow: CC,
            bgBlue: CC,
            bgMagenta: CC,
            bgCyan: CC,
            bgWhite: CC
          }
        };
      return Qo.exports = DC(), Qo.exports.createColors = DC, Qo.exports
    }
    const yo = ho(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var io, Xo;

    function Ro() {
      if (Xo) return io;
      Xo = 1;
      let CC = ro(),
        DC = yo;
      class lC extends Error {
        constructor(CC, DC, oC, aC, PC, AC) {
          super(CC), this.name = "CssSyntaxError", this.reason = CC, PC && (this.file = PC), aC && (this.source = aC), AC && (this.plugin = AC), "undefined" !== typeof DC && "undefined" !== typeof oC && ("number" === typeof DC ? (this.line = DC, this.column = oC) : (this.line = DC.line, this.column = DC.column, this.endLine = oC.line, this.endColumn = oC.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, lC)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(lC) {
          if (!this.source) return "";
          let oC = this.source;
          null == lC && (lC = CC.isColorSupported), DC && lC && (oC = DC(oC));
          let aC, PC, AC = oC.split(/\r?\n/),
            KC = Math.max(this.line - 3, 0),
            LC = Math.min(this.line + 2, AC.length),
            vC = String(LC).length;
          if (lC) {
            let {
              bold: DC,
              gray: lC,
              red: oC
            } = CC.createColors(!0);
            aC = CC => DC(oC(CC)), PC = CC => lC(CC)
          } else aC = PC = CC => CC;
          return AC.slice(KC, LC).map(((CC, DC) => {
            let lC = KC + 1 + DC,
              oC = " " + (" " + lC).slice(-vC) + " | ";
            if (lC === this.line) {
              let DC = PC(oC.replace(/\d/g, " ")) + CC.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return aC(">") + PC(oC) + CC + "\n " + DC + aC("^")
            }
            return " " + PC(oC) + CC
          })).join("\n")
        }
        toString() {
          let CC = this.showSourceCode();
          return CC && (CC = "\n\n" + CC + "\n"), this.name + ": " + this.message + CC
        }
      }
      return io = lC, lC.default = lC, io
    }
    var Eo, xo, no, wo, uo, jo, So, Bo, so, Zo, Uo, To, Mo, Io, eo, qo, to, Fo, Jo, Oo, Vo, Ho, Wo, mo, fo, Go, go, zo, Yo, No, po, Ca, Da, la, oa, aa, Pa, Aa, Ka, La, va, ba, ca, ha, ka, Qa, ra, ya, ia, Xa, Ra, Ea, xa, na = {};

    function wa() {
      return Eo || (Eo = 1, na.isClean = Symbol("isClean"), na.my = Symbol("my")), na
    }

    function ua() {
      if (no) return xo;
      no = 1;
      const CC = {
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
      class DC {
        constructor(CC) {
          this.builder = CC
        }
        atrule(CC, DC) {
          let lC = "@" + CC.name,
            oC = CC.params ? this.rawValue(CC, "params") : "";
          if ("undefined" !== typeof CC.raws.afterName ? lC += CC.raws.afterName : oC && (lC += " "), CC.nodes) this.block(CC, lC + oC);
          else {
            let aC = (CC.raws.between || "") + (DC ? ";" : "");
            this.builder(lC + oC + aC, CC)
          }
        }
        beforeAfter(CC, DC) {
          let lC;
          lC = "decl" === CC.type ? this.raw(CC, null, "beforeDecl") : "comment" === CC.type ? this.raw(CC, null, "beforeComment") : "before" === DC ? this.raw(CC, null, "beforeRule") : this.raw(CC, null, "beforeClose");
          let oC = CC.parent,
            aC = 0;
          for (; oC && "root" !== oC.type;) aC += 1, oC = oC.parent;
          if (lC.includes("\n")) {
            let DC = this.raw(CC, null, "indent");
            if (DC.length)
              for (let CC = 0; CC < aC; CC++) lC += DC
          }
          return lC
        }
        block(CC, DC) {
          let lC, oC = this.raw(CC, "between", "beforeOpen");
          this.builder(DC + oC + "{", CC, "start"), CC.nodes && CC.nodes.length ? (this.body(CC), lC = this.raw(CC, "after")) : lC = this.raw(CC, "after", "emptyBody"), lC && this.builder(lC), this.builder("}", CC, "end")
        }
        body(CC) {
          let DC = CC.nodes.length - 1;
          for (; DC > 0 && "comment" === CC.nodes[DC].type;) DC -= 1;
          let lC = this.raw(CC, "semicolon");
          for (let oC = 0; oC < CC.nodes.length; oC++) {
            let aC = CC.nodes[oC],
              PC = this.raw(aC, "before");
            PC && this.builder(PC), this.stringify(aC, DC !== oC || lC)
          }
        }
        comment(CC) {
          let DC = this.raw(CC, "left", "commentLeft"),
            lC = this.raw(CC, "right", "commentRight");
          this.builder("/*" + DC + CC.text + lC + "*/", CC)
        }
        decl(CC, DC) {
          let lC = this.raw(CC, "between", "colon"),
            oC = CC.prop + lC + this.rawValue(CC, "value");
          CC.important && (oC += CC.raws.important || " !important"), DC && (oC += ";"), this.builder(oC, CC)
        }
        document(CC) {
          this.body(CC)
        }
        raw(DC, lC, oC) {
          let aC;
          if (oC || (oC = lC), lC && (aC = DC.raws[lC], "undefined" !== typeof aC)) return aC;
          let PC = DC.parent;
          if ("before" === oC) {
            if (!PC || "root" === PC.type && PC.first === DC) return "";
            if (PC && "document" === PC.type) return ""
          }
          if (!PC) return CC[oC];
          let AC = DC.root();
          if (AC.rawCache || (AC.rawCache = {}), "undefined" !== typeof AC.rawCache[oC]) return AC.rawCache[oC];
          if ("before" === oC || "after" === oC) return this.beforeAfter(DC, oC);
          {
            let CC = "raw" + ((KC = oC)[0].toUpperCase() + KC.slice(1));
            this[CC] ? aC = this[CC](AC, DC) : AC.walk((CC => {
              if (aC = CC.raws[lC], "undefined" !== typeof aC) return !1
            }))
          }
          var KC;
          return "undefined" === typeof aC && (aC = CC[oC]), AC.rawCache[oC] = aC, aC
        }
        rawBeforeClose(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length > 0 && "undefined" !== typeof CC.raws.after) return DC = CC.raws.after, DC.includes("\n") && (DC = DC.replace(/[^\n]+$/, "")), !1
          })), DC && (DC = DC.replace(/\S/g, "")), DC
        }
        rawBeforeComment(CC, DC) {
          let lC;
          return CC.walkComments((CC => {
            if ("undefined" !== typeof CC.raws.before) return lC = CC.raws.before, lC.includes("\n") && (lC = lC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof lC ? lC = this.raw(DC, null, "beforeDecl") : lC && (lC = lC.replace(/\S/g, "")), lC
        }
        rawBeforeDecl(CC, DC) {
          let lC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.before) return lC = CC.raws.before, lC.includes("\n") && (lC = lC.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof lC ? lC = this.raw(DC, null, "beforeRule") : lC && (lC = lC.replace(/\S/g, "")), lC
        }
        rawBeforeOpen(CC) {
          let DC;
          return CC.walk((CC => {
            if ("decl" !== CC.type && (DC = CC.raws.between, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawBeforeRule(CC) {
          let DC;
          return CC.walk((lC => {
            if (lC.nodes && (lC.parent !== CC || CC.first !== lC) && "undefined" !== typeof lC.raws.before) return DC = lC.raws.before, DC.includes("\n") && (DC = DC.replace(/[^\n]+$/, "")), !1
          })), DC && (DC = DC.replace(/\S/g, "")), DC
        }
        rawColon(CC) {
          let DC;
          return CC.walkDecls((CC => {
            if ("undefined" !== typeof CC.raws.between) return DC = CC.raws.between.replace(/[^\s:]/g, ""), !1
          })), DC
        }
        rawEmptyBody(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && 0 === CC.nodes.length && (DC = CC.raws.after, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawIndent(CC) {
          if (CC.raws.indent) return CC.raws.indent;
          let DC;
          return CC.walk((lC => {
            let oC = lC.parent;
            if (oC && oC !== CC && oC.parent && oC.parent === CC && "undefined" !== typeof lC.raws.before) {
              let CC = lC.raws.before.split("\n");
              return DC = CC[CC.length - 1], DC = DC.replace(/\S/g, ""), !1
            }
          })), DC
        }
        rawSemicolon(CC) {
          let DC;
          return CC.walk((CC => {
            if (CC.nodes && CC.nodes.length && "decl" === CC.last.type && (DC = CC.raws.semicolon, "undefined" !== typeof DC)) return !1
          })), DC
        }
        rawValue(CC, DC) {
          let lC = CC[DC],
            oC = CC.raws[DC];
          return oC && oC.value === lC ? oC.raw : lC
        }
        root(CC) {
          this.body(CC), CC.raws.after && this.builder(CC.raws.after)
        }
        rule(CC) {
          this.block(CC, this.rawValue(CC, "selector")), CC.raws.ownSemicolon && this.builder(CC.raws.ownSemicolon, CC, "end")
        }
        stringify(CC, DC) {
          if (!this[CC.type]) throw new Error("Unknown AST node type " + CC.type + ". Maybe you need to change PostCSS stringifier.");
          this[CC.type](CC, DC)
        }
      }
      return xo = DC, DC.default = DC, xo
    }

    function ja() {
      if (uo) return wo;
      uo = 1;
      let CC = ua();

      function DC(DC, lC) {
        new CC(lC).stringify(DC)
      }
      return wo = DC, DC.default = DC, wo
    }

    function Sa() {
      if (So) return jo;
      So = 1;
      let {
        isClean: CC,
        my: DC
      } = wa(), lC = Ro(), oC = ua(), aC = ja();

      function PC(CC, DC) {
        let lC = new CC.constructor;
        for (let oC in CC) {
          if (!Object.prototype.hasOwnProperty.call(CC, oC)) continue;
          if ("proxyCache" === oC) continue;
          let aC = CC[oC],
            AC = typeof aC;
          "parent" === oC && "object" === AC ? DC && (lC[oC] = DC) : "source" === oC ? lC[oC] = aC : Array.isArray(aC) ? lC[oC] = aC.map((CC => PC(CC, lC))) : ("object" === AC && null !== aC && (aC = PC(aC)), lC[oC] = aC)
        }
        return lC
      }
      class AC {
        constructor() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[CC] = !1, this[DC] = !0;
          for (let CC in lC)
            if ("nodes" === CC) {
              this.nodes = [];
              for (let DC of lC[CC]) "function" === typeof DC.clone ? this.append(DC.clone()) : this.append(DC)
            } else this[CC] = lC[CC]
        }
        addToError(CC) {
          if (CC.postcssNode = this, CC.stack && this.source && /\n\s{4}at /.test(CC.stack)) {
            let DC = this.source;
            CC.stack = CC.stack.replace(/\n\s{4}at /, `$&${DC.input.from}:${DC.start.line}:${DC.start.column}$&`)
          }
          return CC
        }
        after(CC) {
          return this.parent.insertAfter(this, CC), this
        }
        assign() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let DC in CC) this[DC] = CC[DC];
          return this
        }
        before(CC) {
          return this.parent.insertBefore(this, CC), this
        }
        cleanRaws(CC) {
          delete this.raws.before, delete this.raws.after, CC || delete this.raws.between
        }
        clone() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = PC(this);
          for (let lC in CC) DC[lC] = CC[lC];
          return DC
        }
        cloneAfter() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = this.clone(CC);
          return this.parent.insertAfter(this, DC), DC
        }
        cloneBefore() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            DC = this.clone(CC);
          return this.parent.insertBefore(this, DC), DC
        }
        error(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: lC,
              start: oC
            } = this.rangeBy(DC);
            return this.source.input.error(CC, {
              column: oC.column,
              line: oC.line
            }, {
              column: lC.column,
              line: lC.line
            }, DC)
          }
          return new lC(CC)
        }
        getProxyProcessor() {
          return {
            get: (CC, DC) => "proxyOf" === DC ? CC : "root" === DC ? () => CC.root().toProxy() : CC[DC],
            set: (CC, DC, lC) => (CC[DC] === lC || (CC[DC] = lC, "prop" !== DC && "value" !== DC && "name" !== DC && "params" !== DC && "important" !== DC && "text" !== DC || CC.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[CC]) {
            this[CC] = !1;
            let DC = this;
            for (; DC = DC.parent;) DC[CC] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC + 1]
        }
        positionBy(CC, DC) {
          let lC = this.source.start;
          if (CC.index) lC = this.positionInside(CC.index, DC);
          else if (CC.word) {
            let oC = (DC = this.toString()).indexOf(CC.word); - 1 !== oC && (lC = this.positionInside(oC, DC))
          }
          return lC
        }
        positionInside(CC, DC) {
          let lC = DC || this.toString(),
            oC = this.source.start.column,
            aC = this.source.start.line;
          for (let PC = 0; PC < CC; PC++) "\n" === lC[PC] ? (oC = 1, aC += 1) : oC += 1;
          return {
            column: oC,
            line: aC
          }
        }
        prev() {
          if (!this.parent) return;
          let CC = this.parent.index(this);
          return this.parent.nodes[CC - 1]
        }
        rangeBy(CC) {
          let DC = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            lC = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: DC.column + 1,
              line: DC.line
            };
          if (CC.word) {
            let oC = this.toString(),
              aC = oC.indexOf(CC.word); - 1 !== aC && (DC = this.positionInside(aC, oC), lC = this.positionInside(aC + CC.word.length, oC))
          } else CC.start ? DC = {
            column: CC.start.column,
            line: CC.start.line
          } : CC.index && (DC = this.positionInside(CC.index)), CC.end ? lC = {
            column: CC.end.column,
            line: CC.end.line
          } : "number" === typeof CC.endIndex ? lC = this.positionInside(CC.endIndex) : CC.index && (lC = this.positionInside(CC.index + 1));
          return (lC.line < DC.line || lC.line === DC.line && lC.column <= DC.column) && (lC = {
            column: DC.column + 1,
            line: DC.line
          }), {
            end: lC,
            start: DC
          }
        }
        raw(CC, DC) {
          return (new oC).raw(this, CC, DC)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let oC = this,
              aC = !1;
            for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
            for (let CC of DC) CC === this ? aC = !0 : aC ? (this.parent.insertAfter(oC, CC), oC = CC) : this.parent.insertBefore(oC, CC);
            aC || this.remove()
          }
          return this
        }
        root() {
          let CC = this;
          for (; CC.parent && "document" !== CC.parent.type;) CC = CC.parent;
          return CC
        }
        toJSON(CC, DC) {
          let lC = {},
            oC = null == DC;
          DC = DC || new Map;
          let aC = 0;
          for (let PC in this) {
            if (!Object.prototype.hasOwnProperty.call(this, PC)) continue;
            if ("parent" === PC || "proxyCache" === PC) continue;
            let CC = this[PC];
            if (Array.isArray(CC)) lC[PC] = CC.map((CC => "object" === typeof CC && CC.toJSON ? CC.toJSON(null, DC) : CC));
            else if ("object" === typeof CC && CC.toJSON) lC[PC] = CC.toJSON(null, DC);
            else if ("source" === PC) {
              let oC = DC.get(CC.input);
              null == oC && (oC = aC, DC.set(CC.input, aC), aC++), lC[PC] = {
                end: CC.end,
                inputId: oC,
                start: CC.start
              }
            } else lC[PC] = CC
          }
          return oC && (lC.inputs = [...DC.keys()].map((CC => CC.toJSON()))), lC
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aC;
          CC.stringify && (CC = CC.stringify);
          let DC = "";
          return CC(this, (CC => {
            DC += CC
          })), DC
        }
        warn(CC, DC, lC) {
          let oC = {
            node: this
          };
          for (let aC in lC) oC[aC] = lC[aC];
          return CC.warn(DC, oC)
        }
        get proxyOf() {
          return this
        }
      }
      return jo = AC, AC.default = AC, jo
    }

    function Ba() {
      if (so) return Bo;
      so = 1;
      let CC = Sa();
      class DC extends CC {
        constructor(CC) {
          CC && "undefined" !== typeof CC.value && "string" !== typeof CC.value && (CC = {
            ...CC,
            value: String(CC.value)
          }), super(CC), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Bo = DC, DC.default = DC, Bo
    }

    function sa() {
      if (Uo) return Zo;
      Uo = 1;
      return Zo = {
        nanoid: function() {
          let CC = "",
            DC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; DC--;) CC += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return CC
        },
        customAlphabet: function(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let lC = "",
              oC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DC;
            for (; oC--;) lC += CC[Math.random() * CC.length | 0];
            return lC
          }
        }
      }, Zo
    }

    function Za() {
      if (Mo) return To;
      Mo = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = yo, {
        existsSync: lC,
        readFileSync: oC
      } = yo, {
        dirname: aC,
        join: PC
      } = yo;
      class AC {
        constructor(CC, DC) {
          if (!1 === DC.map) return;
          this.loadAnnotation(CC), this.inline = this.startWith(this.annotation, "data:");
          let lC = DC.map ? DC.map.prev : void 0,
            oC = this.loadMap(DC.from, lC);
          !this.mapFile && DC.from && (this.mapFile = DC.from), this.mapFile && (this.root = aC(this.mapFile)), oC && (this.text = oC)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new CC(this.text)), this.consumerCache
        }
        decodeInline(CC) {
          if (/^data:application\/json;charset=utf-?8,/.test(CC) || /^data:application\/json,/.test(CC)) return decodeURIComponent(CC.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(CC) || /^data:application\/json;base64,/.test(CC)) return DC = CC.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(DC, "base64").toString() : window.atob(DC);
          var DC;
          let lC = CC.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + lC)
        }
        getAnnotationURL(CC) {
          return CC.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(CC) {
          return "object" === typeof CC && ("string" === typeof CC.mappings || "string" === typeof CC._mappings || Array.isArray(CC.sections))
        }
        loadAnnotation(CC) {
          let DC = CC.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!DC) return;
          let lC = CC.lastIndexOf(DC.pop()),
            oC = CC.indexOf("*/", lC);
          lC > -1 && oC > -1 && (this.annotation = this.getAnnotationURL(CC.substring(lC, oC)))
        }
        loadFile(CC) {
          if (this.root = aC(CC), lC(CC)) return this.mapFile = CC, oC(CC, "utf-8").toString().trim()
        }
        loadMap(lC, oC) {
          if (!1 === oC) return !1;
          if (oC) {
            if ("string" === typeof oC) return oC;
            if ("function" !== typeof oC) {
              if (oC instanceof CC) return DC.fromSourceMap(oC).toString();
              if (oC instanceof DC) return oC.toString();
              if (this.isMap(oC)) return JSON.stringify(oC);
              throw new Error("Unsupported previous source map format: " + oC.toString())
            } {
              let CC = oC(lC);
              if (CC) {
                let DC = this.loadFile(CC);
                if (!DC) throw new Error("Unable to load previous source map: " + CC.toString());
                return DC
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let CC = this.annotation;
              return lC && (CC = PC(aC(lC), CC)), this.loadFile(CC)
            }
          }
        }
        startWith(CC, DC) {
          return !!CC && CC.substr(0, DC.length) === DC
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return To = AC, AC.default = AC, To
    }

    function Ua() {
      if (eo) return Io;
      eo = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = yo, {
        fileURLToPath: lC,
        pathToFileURL: oC
      } = yo, {
        isAbsolute: aC,
        resolve: PC
      } = yo, {
        nanoid: AC
      } = sa(), KC = yo, LC = Ro(), vC = Za(), bC = Symbol("fromOffsetCache"), cC = Boolean(CC && DC), hC = Boolean(PC && aC);
      class kC {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === CC || "undefined" === typeof CC || "object" === typeof CC && !CC.toString) throw new Error(`PostCSS received ${CC} instead of CSS string`);
          if (this.css = CC.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, DC.from && (!hC || /^\w+:\/\//.test(DC.from) || aC(DC.from) ? this.file = DC.from : this.file = PC(DC.from)), hC && cC) {
            let CC = new vC(this.css, DC);
            if (CC.text) {
              this.map = CC;
              let DC = CC.consumer().file;
              !this.file && DC && (this.file = this.mapResolve(DC))
            }
          }
          this.file || (this.id = "<input css " + AC(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(CC, DC, lC) {
          let aC, PC, AC, KC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (DC && "object" === typeof DC) {
            let CC = DC,
              oC = lC;
            if ("number" === typeof CC.offset) {
              let oC = this.fromOffset(CC.offset);
              DC = oC.line, lC = oC.col
            } else DC = CC.line, lC = CC.column;
            if ("number" === typeof oC.offset) {
              let CC = this.fromOffset(oC.offset);
              PC = CC.line, AC = CC.col
            } else PC = oC.line, AC = oC.column
          } else if (!lC) {
            let CC = this.fromOffset(DC);
            DC = CC.line, lC = CC.col
          }
          let vC = this.origin(DC, lC, PC, AC);
          return aC = vC ? new LC(CC, void 0 === vC.endLine ? vC.line : {
            column: vC.column,
            line: vC.line
          }, void 0 === vC.endLine ? vC.column : {
            column: vC.endColumn,
            line: vC.endLine
          }, vC.source, vC.file, KC.plugin) : new LC(CC, void 0 === PC ? DC : {
            column: lC,
            line: DC
          }, void 0 === PC ? lC : {
            column: AC,
            line: PC
          }, this.css, this.file, KC.plugin), aC.input = {
            column: lC,
            endColumn: AC,
            endLine: PC,
            line: DC,
            source: this.css
          }, this.file && (oC && (aC.input.url = oC(this.file).toString()), aC.input.file = this.file), aC
        }
        fromOffset(CC) {
          let DC, lC;
          if (this[bC]) lC = this[bC];
          else {
            let CC = this.css.split("\n");
            lC = new Array(CC.length);
            let DC = 0;
            for (let oC = 0, aC = CC.length; oC < aC; oC++) lC[oC] = DC, DC += CC[oC].length + 1;
            this[bC] = lC
          }
          DC = lC[lC.length - 1];
          let oC = 0;
          if (CC >= DC) oC = lC.length - 1;
          else {
            let DC, aC = lC.length - 2;
            for (; oC < aC;)
              if (DC = oC + (aC - oC >> 1), CC < lC[DC]) aC = DC - 1;
              else {
                if (!(CC >= lC[DC + 1])) {
                  oC = DC;
                  break
                }
                oC = DC + 1
              }
          }
          return {
            col: CC - lC[oC] + 1,
            line: oC + 1
          }
        }
        mapResolve(CC) {
          return /^\w+:\/\//.test(CC) ? CC : PC(this.map.consumer().sourceRoot || this.map.root || ".", CC)
        }
        origin(CC, DC, PC, AC) {
          if (!this.map) return !1;
          let KC, LC, vC = this.map.consumer(),
            bC = vC.originalPositionFor({
              column: DC,
              line: CC
            });
          if (!bC.source) return !1;
          "number" === typeof PC && (KC = vC.originalPositionFor({
            column: AC,
            line: PC
          })), LC = aC(bC.source) ? oC(bC.source) : new URL(bC.source, this.map.consumer().sourceRoot || oC(this.map.mapFile));
          let cC = {
            column: bC.column,
            endColumn: KC && KC.column,
            endLine: KC && KC.line,
            line: bC.line,
            url: LC.toString()
          };
          if ("file:" === LC.protocol) {
            if (!lC) throw new Error("file: protocol is not available in this PostCSS build");
            cC.file = lC(LC)
          }
          let hC = vC.sourceContentFor(bC.source);
          return hC && (cC.source = hC), cC
        }
        toJSON() {
          let CC = {};
          for (let DC of ["hasBOM", "css", "file", "id"]) null != this[DC] && (CC[DC] = this[DC]);
          return this.map && (CC.map = {
            ...this.map
          }, CC.map.consumerCache && (CC.map.consumerCache = void 0)), CC
        }
        get from() {
          return this.file || this.id
        }
      }
      return Io = kC, kC.default = kC, KC && KC.registerInput && KC.registerInput(kC), Io
    }

    function Ta() {
      if (to) return qo;
      to = 1;
      let {
        SourceMapConsumer: CC,
        SourceMapGenerator: DC
      } = yo, {
        dirname: lC,
        relative: oC,
        resolve: aC,
        sep: PC
      } = yo, {
        pathToFileURL: AC
      } = yo, KC = Ua(), LC = Boolean(CC && DC), vC = Boolean(lC && aC && oC && PC);
      return qo = class {
        constructor(CC, DC, lC, oC) {
          this.stringify = CC, this.mapOpts = lC.map || {}, this.root = DC, this.opts = lC, this.css = oC, this.originalCSS = oC, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let CC;
          CC = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let DC = "\n";
          this.css.includes("\r\n") && (DC = "\r\n"), this.css += DC + "/*# sourceMappingURL=" + CC + " */"
        }
        applyPrevMaps() {
          for (let DC of this.previous()) {
            let oC, aC = this.toUrl(this.path(DC.file)),
              PC = DC.root || lC(DC.file);
            !1 === this.mapOpts.sourcesContent ? (oC = new CC(DC.text), oC.sourcesContent && (oC.sourcesContent = null)) : oC = DC.consumer(), this.map.applySourceMap(oC, aC, this.toUrl(this.path(PC)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let CC;
              for (let DC = this.root.nodes.length - 1; DC >= 0; DC--) CC = this.root.nodes[DC], "comment" === CC.type && 0 === CC.text.indexOf("# sourceMappingURL=") && this.root.removeChild(DC)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), vC && LC && this.isMap()) return this.generateMap();
          {
            let CC = "";
            return this.stringify(this.root, (DC => {
              CC += DC
            })), [CC]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let CC = this.previous()[0].consumer();
            CC.file = this.outputFile(), this.map = DC.fromSourceMap(CC, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new DC({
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
          this.css = "", this.map = new DC({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let CC, lC, oC = 1,
            aC = 1,
            PC = "<no source>",
            AC = {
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
          this.stringify(this.root, ((DC, KC, LC) => {
            if (this.css += DC, KC && "end" !== LC && (AC.generated.line = oC, AC.generated.column = aC - 1, KC.source && KC.source.start ? (AC.source = this.sourcePath(KC), AC.original.line = KC.source.start.line, AC.original.column = KC.source.start.column - 1, this.map.addMapping(AC)) : (AC.source = PC, AC.original.line = 1, AC.original.column = 0, this.map.addMapping(AC))), CC = DC.match(/\n/g), CC ? (oC += CC.length, lC = DC.lastIndexOf("\n"), aC = DC.length - lC) : aC += DC.length, KC && "start" !== LC) {
              let CC = KC.parent || {
                raws: {}
              };
              ("decl" === KC.type || "atrule" === KC.type && !KC.nodes) && KC === CC.last && !CC.raws.semicolon || (KC.source && KC.source.end ? (AC.source = this.sourcePath(KC), AC.original.line = KC.source.end.line, AC.original.column = KC.source.end.column - 1, AC.generated.line = oC, AC.generated.column = aC - 2, this.map.addMapping(AC)) : (AC.source = PC, AC.original.line = 1, AC.original.column = 0, AC.generated.line = oC, AC.generated.column = aC - 1, this.map.addMapping(AC)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((CC => CC.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let CC = this.mapOpts.annotation;
          return ("undefined" === typeof CC || !0 === CC) && (!this.previous().length || this.previous().some((CC => CC.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((CC => CC.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(CC) {
          if (this.mapOpts.absolute) return CC;
          if (60 === CC.charCodeAt(0)) return CC;
          if (/^\w+:\/\//.test(CC)) return CC;
          let DC = this.memoizedPaths.get(CC);
          if (DC) return DC;
          let PC = this.opts.to ? lC(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (PC = lC(aC(PC, this.mapOpts.annotation)));
          let AC = oC(PC, CC);
          return this.memoizedPaths.set(CC, AC), AC
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((CC => {
              if (CC.source && CC.source.input.map) {
                let DC = CC.source.input.map;
                this.previousMaps.includes(DC) || this.previousMaps.push(DC)
              }
            }));
            else {
              let CC = new KC(this.originalCSS, this.opts);
              CC.map && this.previousMaps.push(CC.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let CC = {};
          if (this.root) this.root.walk((DC => {
            if (DC.source) {
              let lC = DC.source.input.from;
              if (lC && !CC[lC]) {
                CC[lC] = !0;
                let oC = this.usesFileUrls ? this.toFileUrl(lC) : this.toUrl(this.path(lC));
                this.map.setSourceContent(oC, DC.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let CC = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(CC, this.css)
          }
        }
        sourcePath(CC) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(CC.source.input.from) : this.toUrl(this.path(CC.source.input.from))
        }
        toBase64(CC) {
          return Buffer ? Buffer.from(CC).toString("base64") : window.btoa(unescape(encodeURIComponent(CC)))
        }
        toFileUrl(CC) {
          let DC = this.memoizedFileURLs.get(CC);
          if (DC) return DC;
          if (AC) {
            let DC = AC(CC).toString();
            return this.memoizedFileURLs.set(CC, DC), DC
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(CC) {
          let DC = this.memoizedURLs.get(CC);
          if (DC) return DC;
          "\\" === PC && (CC = CC.replace(/\\/g, "/"));
          let lC = encodeURI(CC).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(CC, lC), lC
        }
      }
    }

    function da() {
      if (Jo) return Fo;
      Jo = 1;
      let CC = Sa();
      class DC extends CC {
        constructor(CC) {
          super(CC), this.type = "comment"
        }
      }
      return Fo = DC, DC.default = DC, Fo
    }

    function Ma() {
      if (Vo) return Oo;
      Vo = 1;
      let CC, DC, lC, oC, {
          isClean: aC,
          my: PC
        } = wa(),
        AC = Ba(),
        KC = da(),
        LC = Sa();

      function vC(CC) {
        return CC.map((CC => (CC.nodes && (CC.nodes = vC(CC.nodes)), delete CC.source, CC)))
      }

      function bC(CC) {
        if (CC[aC] = !1, CC.proxyOf.nodes)
          for (let DC of CC.proxyOf.nodes) bC(DC)
      }
      class cC extends LC {
        append() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          for (let oC of DC) {
            let CC = this.normalize(oC, this.last);
            for (let DC of CC) this.proxyOf.nodes.push(DC)
          }
          return this.markDirty(), this
        }
        cleanRaws(CC) {
          if (super.cleanRaws(CC), this.nodes)
            for (let DC of this.nodes) DC.cleanRaws(CC)
        }
        each(CC) {
          if (!this.proxyOf.nodes) return;
          let DC, lC, oC = this.getIterator();
          for (; this.indexes[oC] < this.proxyOf.nodes.length && (DC = this.indexes[oC], lC = CC(this.proxyOf.nodes[DC], DC), !1 !== lC);) this.indexes[oC] += 1;
          return delete this.indexes[oC], lC
        }
        every(CC) {
          return this.nodes.every(CC)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let CC = this.lastEach;
          return this.indexes[CC] = 0, CC
        }
        getProxyProcessor() {
          return {
            get: (CC, DC) => "proxyOf" === DC ? CC : CC[DC] ? "each" === DC || "string" === typeof DC && DC.startsWith("walk") ? function() {
              for (var lC = arguments.length, oC = new Array(lC), aC = 0; aC < lC; aC++) oC[aC] = arguments[aC];
              return CC[DC](...oC.map((CC => "function" === typeof CC ? (DC, lC) => CC(DC.toProxy(), lC) : CC)))
            } : "every" === DC || "some" === DC ? lC => CC[DC]((function(CC) {
              for (var DC = arguments.length, oC = new Array(DC > 1 ? DC - 1 : 0), aC = 1; aC < DC; aC++) oC[aC - 1] = arguments[aC];
              return lC(CC.toProxy(), ...oC)
            })) : "root" === DC ? () => CC.root().toProxy() : "nodes" === DC ? CC.nodes.map((CC => CC.toProxy())) : "first" === DC || "last" === DC ? CC[DC].toProxy() : CC[DC] : CC[DC],
            set: (CC, DC, lC) => (CC[DC] === lC || (CC[DC] = lC, "name" !== DC && "params" !== DC && "selector" !== DC || CC.markDirty()), !0)
          }
        }
        index(CC) {
          return "number" === typeof CC ? CC : (CC.proxyOf && (CC = CC.proxyOf), this.proxyOf.nodes.indexOf(CC))
        }
        insertAfter(CC, DC) {
          let lC, oC = this.index(CC),
            aC = this.normalize(DC, this.proxyOf.nodes[oC]).reverse();
          oC = this.index(CC);
          for (let PC of aC) this.proxyOf.nodes.splice(oC + 1, 0, PC);
          for (let PC in this.indexes) lC = this.indexes[PC], oC < lC && (this.indexes[PC] = lC + aC.length);
          return this.markDirty(), this
        }
        insertBefore(CC, DC) {
          let lC, oC = this.index(CC),
            aC = 0 === oC && "prepend",
            PC = this.normalize(DC, this.proxyOf.nodes[oC], aC).reverse();
          oC = this.index(CC);
          for (let AC of PC) this.proxyOf.nodes.splice(oC, 0, AC);
          for (let AC in this.indexes) lC = this.indexes[AC], oC <= lC && (this.indexes[AC] = lC + PC.length);
          return this.markDirty(), this
        }
        normalize(oC, LC) {
          if ("string" === typeof oC) oC = vC(CC(oC).nodes);
          else if ("undefined" === typeof oC) oC = [];
          else if (Array.isArray(oC)) {
            oC = oC.slice(0);
            for (let CC of oC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if ("root" === oC.type && "document" !== this.type) {
            oC = oC.nodes.slice(0);
            for (let CC of oC) CC.parent && CC.parent.removeChild(CC, "ignore")
          } else if (oC.type) oC = [oC];
          else if (oC.prop) {
            if ("undefined" === typeof oC.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof oC.value && (oC.value = String(oC.value)), oC = [new AC(oC)]
          } else if (oC.selector) oC = [new DC(oC)];
          else if (oC.name) oC = [new lC(oC)];
          else {
            if (!oC.text) throw new Error("Unknown node type in node creation");
            oC = [new KC(oC)]
          }
          return oC.map((CC => (CC[PC] || cC.rebuild(CC), (CC = CC.proxyOf).parent && CC.parent.removeChild(CC), CC[aC] && bC(CC), "undefined" === typeof CC.raws.before && LC && "undefined" !== typeof LC.raws.before && (CC.raws.before = LC.raws.before.replace(/\S/g, "")), CC.parent = this.proxyOf, CC)))
        }
        prepend() {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          DC = DC.reverse();
          for (let oC of DC) {
            let CC = this.normalize(oC, this.first, "prepend").reverse();
            for (let DC of CC) this.proxyOf.nodes.unshift(DC);
            for (let DC in this.indexes) this.indexes[DC] = this.indexes[DC] + CC.length
          }
          return this.markDirty(), this
        }
        push(CC) {
          return CC.parent = this, this.proxyOf.nodes.push(CC), this
        }
        removeAll() {
          for (let CC of this.proxyOf.nodes) CC.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(CC) {
          let DC;
          CC = this.index(CC), this.proxyOf.nodes[CC].parent = void 0, this.proxyOf.nodes.splice(CC, 1);
          for (let lC in this.indexes) DC = this.indexes[lC], DC >= CC && (this.indexes[lC] = DC - 1);
          return this.markDirty(), this
        }
        replaceValues(CC, DC, lC) {
          return lC || (lC = DC, DC = {}), this.walkDecls((oC => {
            DC.props && !DC.props.includes(oC.prop) || DC.fast && !oC.value.includes(DC.fast) || (oC.value = oC.value.replace(CC, lC))
          })), this.markDirty(), this
        }
        some(CC) {
          return this.nodes.some(CC)
        }
        walk(CC) {
          return this.each(((DC, lC) => {
            let oC;
            try {
              oC = CC(DC, lC)
            } catch (aC) {
              throw DC.addToError(aC)
            }
            return !1 !== oC && DC.walk && (oC = DC.walk(CC)), oC
          }))
        }
        walkAtRules(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("atrule" === lC.type && CC.test(lC.name)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("atrule" === lC.type && lC.name === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("atrule" === CC.type) return DC(CC, lC)
          })))
        }
        walkComments(CC) {
          return this.walk(((DC, lC) => {
            if ("comment" === DC.type) return CC(DC, lC)
          }))
        }
        walkDecls(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("decl" === lC.type && CC.test(lC.prop)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("decl" === lC.type && lC.prop === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("decl" === CC.type) return DC(CC, lC)
          })))
        }
        walkRules(CC, DC) {
          return DC ? CC instanceof RegExp ? this.walk(((lC, oC) => {
            if ("rule" === lC.type && CC.test(lC.selector)) return DC(lC, oC)
          })) : this.walk(((lC, oC) => {
            if ("rule" === lC.type && lC.selector === CC) return DC(lC, oC)
          })) : (DC = CC, this.walk(((CC, lC) => {
            if ("rule" === CC.type) return DC(CC, lC)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return cC.registerParse = DC => {
        CC = DC
      }, cC.registerRule = CC => {
        DC = CC
      }, cC.registerAtRule = CC => {
        lC = CC
      }, cC.registerRoot = CC => {
        oC = CC
      }, Oo = cC, cC.default = cC, cC.rebuild = CC => {
        "atrule" === CC.type ? Object.setPrototypeOf(CC, lC.prototype) : "rule" === CC.type ? Object.setPrototypeOf(CC, DC.prototype) : "decl" === CC.type ? Object.setPrototypeOf(CC, AC.prototype) : "comment" === CC.type ? Object.setPrototypeOf(CC, KC.prototype) : "root" === CC.type && Object.setPrototypeOf(CC, oC.prototype), CC[PC] = !0, CC.nodes && CC.nodes.forEach((CC => {
          cC.rebuild(CC)
        }))
      }, Oo
    }

    function Ia() {
      if (Wo) return Ho;
      Wo = 1;
      let CC, DC, lC = Ma();
      class oC extends lC {
        constructor(CC) {
          super({
            type: "document",
            ...CC
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new DC, this, lC).stringify()
        }
      }
      return oC.registerLazyResult = DC => {
        CC = DC
      }, oC.registerProcessor = CC => {
        DC = CC
      }, Ho = oC, oC.default = oC, Ho
    }

    function ea() {
      if (fo) return mo;
      fo = 1;
      let CC = {};
      return mo = function(DC) {
        CC[DC] || (CC[DC] = !0, "undefined" !== typeof console && console.warn && console.warn(DC))
      }
    }

    function qa() {
      if (go) return Go;
      go = 1;
      class CC {
        constructor(CC) {
          let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = CC, DC.node && DC.node.source) {
            let CC = DC.node.rangeBy(DC);
            this.line = CC.start.line, this.column = CC.start.column, this.endLine = CC.end.line, this.endColumn = CC.end.column
          }
          for (let lC in DC) this[lC] = DC[lC]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Go = CC, CC.default = CC, Go
    }

    function ta() {
      if (Yo) return zo;
      Yo = 1;
      let CC = qa();
      class DC {
        constructor(CC, DC, lC) {
          this.processor = CC, this.messages = [], this.root = DC, this.opts = lC, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(DC) {
          let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          lC.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (lC.plugin = this.lastPlugin.postcssPlugin);
          let oC = new CC(DC, lC);
          return this.messages.push(oC), oC
        }
        warnings() {
          return this.messages.filter((CC => "warning" === CC.type))
        }
        get content() {
          return this.css
        }
      }
      return zo = DC, DC.default = DC, zo
    }

    function Fa() {
      if (Da) return Ca;
      Da = 1;
      let CC = Ma();
      class DC extends CC {
        constructor(CC) {
          super(CC), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ca = DC, DC.default = DC, CC.registerAtRule(DC), Ca
    }

    function Ja() {
      if (oa) return la;
      oa = 1;
      let CC, DC, lC = Ma();
      class oC extends lC {
        constructor(CC) {
          super(CC), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(CC, DC, lC) {
          let oC = super.normalize(CC);
          if (DC)
            if ("prepend" === lC) this.nodes.length > 1 ? DC.raws.before = this.nodes[1].raws.before : delete DC.raws.before;
            else if (this.first !== DC)
            for (let aC of oC) aC.raws.before = DC.raws.before;
          return oC
        }
        removeChild(CC, DC) {
          let lC = this.index(CC);
          return !DC && 0 === lC && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[lC].raws.before), super.removeChild(CC)
        }
        toResult() {
          let lC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new CC(new DC, this, lC).stringify()
        }
      }
      return oC.registerLazyResult = DC => {
        CC = DC
      }, oC.registerProcessor = CC => {
        DC = CC
      }, la = oC, oC.default = oC, lC.registerRoot(oC), la
    }

    function Oa() {
      if (Pa) return aa;
      Pa = 1;
      let CC = {
        comma: DC => CC.split(DC, [","], !0),
        space: DC => CC.split(DC, [" ", "\n", "\t"]),
        split(CC, DC, lC) {
          let oC = [],
            aC = "",
            PC = !1,
            AC = 0,
            KC = !1,
            LC = "",
            vC = !1;
          for (let bC of CC) vC ? vC = !1 : "\\" === bC ? vC = !0 : KC ? bC === LC && (KC = !1) : '"' === bC || "'" === bC ? (KC = !0, LC = bC) : "(" === bC ? AC += 1 : ")" === bC ? AC > 0 && (AC -= 1) : 0 === AC && DC.includes(bC) && (PC = !0), PC ? ("" !== aC && oC.push(aC.trim()), aC = "", PC = !1) : aC += bC;
          return (lC || "" !== aC) && oC.push(aC.trim()), oC
        }
      };
      return aa = CC, CC.default = CC, aa
    }

    function Va() {
      if (Ka) return Aa;
      Ka = 1;
      let CC = Ma(),
        DC = Oa();
      class lC extends CC {
        constructor(CC) {
          super(CC), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return DC.comma(this.selector)
        }
        set selectors(CC) {
          let DC = this.selector ? this.selector.match(/,\s*/) : null,
            lC = DC ? DC[0] : "," + this.raw("between", "beforeOpen");
          this.selector = CC.join(lC)
        }
      }
      return Aa = lC, lC.default = lC, CC.registerRule(lC), Aa
    }

    function Ha() {
      if (va) return La;
      va = 1;
      let CC = Ba(),
        DC = function() {
          if (po) return No;
          po = 1;
          const CC = "'".charCodeAt(0),
            DC = '"'.charCodeAt(0),
            lC = "\\".charCodeAt(0),
            oC = "/".charCodeAt(0),
            aC = "\n".charCodeAt(0),
            PC = " ".charCodeAt(0),
            AC = "\f".charCodeAt(0),
            KC = "\t".charCodeAt(0),
            LC = "\r".charCodeAt(0),
            vC = "[".charCodeAt(0),
            bC = "]".charCodeAt(0),
            cC = "(".charCodeAt(0),
            hC = ")".charCodeAt(0),
            kC = "{".charCodeAt(0),
            QC = "}".charCodeAt(0),
            rC = ";".charCodeAt(0),
            yC = "*".charCodeAt(0),
            iC = ":".charCodeAt(0),
            XC = "@".charCodeAt(0),
            RC = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            EC = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            xC = /.[\r\n"'(/\\]/,
            nC = /[\da-f]/i;
          return No = function(wC) {
            let uC, jC, SC, BC, sC, ZC, UC, TC, dC, MC, IC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              eC = wC.css.valueOf(),
              qC = IC.ignoreErrors,
              tC = eC.length,
              FC = 0,
              JC = [],
              OC = [];

            function VC(CC) {
              throw wC.error("Unclosed " + CC, FC)
            }
            return {
              back: function(CC) {
                OC.push(CC)
              },
              endOfFile: function() {
                return 0 === OC.length && FC >= tC
              },
              nextToken: function(wC) {
                if (OC.length) return OC.pop();
                if (FC >= tC) return;
                let IC = !!wC && wC.ignoreUnclosed;
                switch (uC = eC.charCodeAt(FC), uC) {
                  case aC:
                  case PC:
                  case KC:
                  case LC:
                  case AC:
                    jC = FC;
                    do {
                      jC += 1, uC = eC.charCodeAt(jC)
                    } while (uC === PC || uC === aC || uC === KC || uC === LC || uC === AC);
                    MC = ["space", eC.slice(FC, jC)], FC = jC - 1;
                    break;
                  case vC:
                  case bC:
                  case kC:
                  case QC:
                  case iC:
                  case rC:
                  case hC: {
                    let CC = String.fromCharCode(uC);
                    MC = [CC, CC, FC];
                    break
                  }
                  case cC:
                    if (TC = JC.length ? JC.pop()[1] : "", dC = eC.charCodeAt(FC + 1), "url" === TC && dC !== CC && dC !== DC && dC !== PC && dC !== aC && dC !== KC && dC !== AC && dC !== LC) {
                      jC = FC;
                      do {
                        if (ZC = !1, jC = eC.indexOf(")", jC + 1), -1 === jC) {
                          if (qC || IC) {
                            jC = FC;
                            break
                          }
                          VC("bracket")
                        }
                        for (UC = jC; eC.charCodeAt(UC - 1) === lC;) UC -= 1, ZC = !ZC
                      } while (ZC);
                      MC = ["brackets", eC.slice(FC, jC + 1), FC, jC], FC = jC
                    } else jC = eC.indexOf(")", FC + 1), BC = eC.slice(FC, jC + 1), -1 === jC || xC.test(BC) ? MC = ["(", "(", FC] : (MC = ["brackets", BC, FC, jC], FC = jC);
                    break;
                  case CC:
                  case DC:
                    SC = uC === CC ? "'" : '"', jC = FC;
                    do {
                      if (ZC = !1, jC = eC.indexOf(SC, jC + 1), -1 === jC) {
                        if (qC || IC) {
                          jC = FC + 1;
                          break
                        }
                        VC("string")
                      }
                      for (UC = jC; eC.charCodeAt(UC - 1) === lC;) UC -= 1, ZC = !ZC
                    } while (ZC);
                    MC = ["string", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  case XC:
                    RC.lastIndex = FC + 1, RC.test(eC), jC = 0 === RC.lastIndex ? eC.length - 1 : RC.lastIndex - 2, MC = ["at-word", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  case lC:
                    for (jC = FC, sC = !0; eC.charCodeAt(jC + 1) === lC;) jC += 1, sC = !sC;
                    if (uC = eC.charCodeAt(jC + 1), sC && uC !== oC && uC !== PC && uC !== aC && uC !== KC && uC !== LC && uC !== AC && (jC += 1, nC.test(eC.charAt(jC)))) {
                      for (; nC.test(eC.charAt(jC + 1));) jC += 1;
                      eC.charCodeAt(jC + 1) === PC && (jC += 1)
                    }
                    MC = ["word", eC.slice(FC, jC + 1), FC, jC], FC = jC;
                    break;
                  default:
                    uC === oC && eC.charCodeAt(FC + 1) === yC ? (jC = eC.indexOf("*/", FC + 2) + 1, 0 === jC && (qC || IC ? jC = eC.length : VC("comment")), MC = ["comment", eC.slice(FC, jC + 1), FC, jC], FC = jC) : (EC.lastIndex = FC + 1, EC.test(eC), jC = 0 === EC.lastIndex ? eC.length - 1 : EC.lastIndex - 2, MC = ["word", eC.slice(FC, jC + 1), FC, jC], JC.push(MC), FC = jC)
                }
                return FC++, MC
              },
              position: function() {
                return FC
              }
            }
          }, No
        }(),
        lC = da(),
        oC = Fa(),
        aC = Ja(),
        PC = Va();
      const AC = {
        empty: !0,
        space: !0
      };
      return La = class {
        constructor(CC) {
          this.input = CC, this.root = new aC, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: CC,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(CC) {
          let DC, lC, aC, PC = new oC;
          PC.name = CC[1].slice(1), "" === PC.name && this.unnamedAtrule(PC, CC), this.init(PC, CC[2]);
          let AC = !1,
            KC = !1,
            LC = [],
            vC = [];
          for (; !this.tokenizer.endOfFile();) {
            if (DC = (CC = this.tokenizer.nextToken())[0], "(" === DC || "[" === DC ? vC.push("(" === DC ? ")" : "]") : "{" === DC && vC.length > 0 ? vC.push("}") : DC === vC[vC.length - 1] && vC.pop(), 0 === vC.length) {
              if (";" === DC) {
                PC.source.end = this.ZE(CC[2]), PC.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === DC) {
                KC = !0;
                break
              }
              if ("}" === DC) {
                if (LC.length > 0) {
                  for (aC = LC.length - 1, lC = LC[aC]; lC && "space" === lC[0];) lC = LC[--aC];
                  lC && (PC.source.end = this.ZE(lC[3] || lC[2]), PC.source.end.offset++)
                }
                this.end(CC);
                break
              }
              LC.push(CC)
            } else LC.push(CC);
            if (this.tokenizer.endOfFile()) {
              AC = !0;
              break
            }
          }
          PC.raws.between = this.spacesAndCommentsFromEnd(LC), LC.length ? (PC.raws.afterName = this.spacesAndCommentsFromStart(LC), this.raw(PC, "params", LC), AC && (CC = LC[LC.length - 1], PC.source.end = this.ZE(CC[3] || CC[2]), PC.source.end.offset++, this.spaces = PC.raws.between, PC.raws.between = "")) : (PC.raws.afterName = "", PC.params = ""), KC && (PC.nodes = [], this.current = PC)
        }
        checkMissedSemicolon(CC) {
          let DC = this.colon(CC);
          if (!1 === DC) return;
          let lC, oC = 0;
          for (let aC = DC - 1; aC >= 0 && (lC = CC[aC], "space" === lC[0] || (oC += 1, 2 !== oC)); aC--);
          throw this.input.error("Missed semicolon", "word" === lC[0] ? lC[3] + 1 : lC[2])
        }
        colon(CC) {
          let DC, lC, oC, aC = 0;
          for (let [PC, AC] of CC.entries()) {
            if (DC = AC, lC = DC[0], "(" === lC && (aC += 1), ")" === lC && (aC -= 1), 0 === aC && ":" === lC) {
              if (oC) {
                if ("word" === oC[0] && "progid" === oC[1]) continue;
                return PC
              }
              this.doubleColon(DC)
            }
            oC = DC
          }
          return !1
        }
        comment(CC) {
          let DC = new lC;
          this.init(DC, CC[2]), DC.source.end = this.ZE(CC[3] || CC[2]), DC.source.end.offset++;
          let oC = CC[1].slice(2, -2);
          if (/^\s*$/.test(oC)) DC.text = "", DC.raws.left = oC, DC.raws.right = "";
          else {
            let CC = oC.match(/^(\s*)([^]*\S)(\s*)$/);
            DC.text = CC[2], DC.raws.left = CC[1], DC.raws.right = CC[3]
          }
        }
        createTokenizer() {
          this.tokenizer = DC(this.input)
        }
        decl(DC, lC) {
          let oC = new CC;
          this.init(oC, DC[0][2]);
          let aC, PC = DC[DC.length - 1];
          for (";" === PC[0] && (this.semicolon = !0, DC.pop()), oC.source.end = this.ZE(PC[3] || PC[2] || function(CC) {
              for (let DC = CC.length - 1; DC >= 0; DC--) {
                let lC = CC[DC],
                  oC = lC[3] || lC[2];
                if (oC) return oC
              }
            }(DC)), oC.source.end.offset++;
            "word" !== DC[0][0];) 1 === DC.length && this.unknownWord(DC), oC.raws.before += DC.shift()[1];
          for (oC.source.start = this.ZE(DC[0][2]), oC.prop = ""; DC.length;) {
            let CC = DC[0][0];
            if (":" === CC || "space" === CC || "comment" === CC) break;
            oC.prop += DC.shift()[1]
          }
          for (oC.raws.between = ""; DC.length;) {
            if (aC = DC.shift(), ":" === aC[0]) {
              oC.raws.between += aC[1];
              break
            }
            "word" === aC[0] && /\w/.test(aC[1]) && this.unknownWord([aC]), oC.raws.between += aC[1]
          }
          "_" !== oC.prop[0] && "*" !== oC.prop[0] || (oC.raws.before += oC.prop[0], oC.prop = oC.prop.slice(1));
          let AC, KC = [];
          for (; DC.length && (AC = DC[0][0], "space" === AC || "comment" === AC);) KC.push(DC.shift());
          this.precheckMissedSemicolon(DC);
          for (let CC = DC.length - 1; CC >= 0; CC--) {
            if (aC = DC[CC], "!important" === aC[1].toLowerCase()) {
              oC.important = !0;
              let lC = this.stringFrom(DC, CC);
              lC = this.spacesFromEnd(DC) + lC, " !important" !== lC && (oC.raws.important = lC);
              break
            }
            if ("important" === aC[1].toLowerCase()) {
              let lC = DC.slice(0),
                aC = "";
              for (let DC = CC; DC > 0; DC--) {
                let CC = lC[DC][0];
                if (0 === aC.trim().indexOf("!") && "space" !== CC) break;
                aC = lC.pop()[1] + aC
              }
              0 === aC.trim().indexOf("!") && (oC.important = !0, oC.raws.important = aC, DC = lC)
            }
            if ("space" !== aC[0] && "comment" !== aC[0]) break
          }
          DC.some((CC => "space" !== CC[0] && "comment" !== CC[0])) && (oC.raws.between += KC.map((CC => CC[1])).join(""), KC = []), this.raw(oC, "value", KC.concat(DC), lC), oC.value.includes(":") && !lC && this.checkMissedSemicolon(DC)
        }
        doubleColon(CC) {
          throw this.input.error("Double colon", {
            offset: CC[2]
          }, {
            offset: CC[2] + CC[1].length
          })
        }
        emptyRule(CC) {
          let DC = new PC;
          this.init(DC, CC[2]), DC.selector = "", DC.raws.between = "", this.current = DC
        }
        end(CC) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.ZE(CC[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(CC)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.ZE(this.tokenizer.position())
        }
        freeSemicolon(CC) {
          if (this.spaces += CC[1], this.current.nodes) {
            let CC = this.current.nodes[this.current.nodes.length - 1];
            CC && "rule" === CC.type && !CC.raws.ownSemicolon && (CC.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        ZE(CC) {
          let DC = this.input.fromOffset(CC);
          return {
            column: DC.col,
            line: DC.line,
            offset: CC
          }
        }
        init(CC, DC) {
          this.current.push(CC), CC.source = {
            input: this.input,
            start: this.ZE(DC)
          }, CC.raws.before = this.spaces, this.spaces = "", "comment" !== CC.type && (this.semicolon = !1)
        }
        other(CC) {
          let DC = !1,
            lC = null,
            oC = !1,
            aC = null,
            PC = [],
            AC = CC[1].startsWith("--"),
            KC = [],
            LC = CC;
          for (; LC;) {
            if (lC = LC[0], KC.push(LC), "(" === lC || "[" === lC) aC || (aC = LC), PC.push("(" === lC ? ")" : "]");
            else if (AC && oC && "{" === lC) aC || (aC = LC), PC.push("}");
            else if (0 === PC.length) {
              if (";" === lC) {
                if (oC) return void this.decl(KC, AC);
                break
              }
              if ("{" === lC) return void this.rule(KC);
              if ("}" === lC) {
                this.tokenizer.back(KC.pop()), DC = !0;
                break
              }
              ":" === lC && (oC = !0)
            } else lC === PC[PC.length - 1] && (PC.pop(), 0 === PC.length && (aC = null));
            LC = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (DC = !0), PC.length > 0 && this.unclosedBracket(aC), DC && oC) {
            if (!AC)
              for (; KC.length && (LC = KC[KC.length - 1][0], "space" === LC || "comment" === LC);) this.tokenizer.back(KC.pop());
            this.decl(KC, AC)
          } else this.unknownWord(KC)
        }
        parse() {
          let CC;
          for (; !this.tokenizer.endOfFile();) switch (CC = this.tokenizer.nextToken(), CC[0]) {
            case "space":
              this.spaces += CC[1];
              break;
            case ";":
              this.freeSemicolon(CC);
              break;
            case "}":
              this.end(CC);
              break;
            case "comment":
              this.comment(CC);
              break;
            case "at-word":
              this.atrule(CC);
              break;
            case "{":
              this.emptyRule(CC);
              break;
            default:
              this.other(CC)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(CC, DC, lC, oC) {
          let aC, PC, KC, LC, vC = lC.length,
            bC = "",
            cC = !0;
          for (let hC = 0; hC < vC; hC += 1) aC = lC[hC], PC = aC[0], "space" !== PC || hC !== vC - 1 || oC ? "comment" === PC ? (LC = lC[hC - 1] ? lC[hC - 1][0] : "empty", KC = lC[hC + 1] ? lC[hC + 1][0] : "empty", AC[LC] || AC[KC] || "," === bC.slice(-1) ? cC = !1 : bC += aC[1]) : bC += aC[1] : cC = !1;
          if (!cC) {
            let oC = lC.reduce(((CC, DC) => CC + DC[1]), "");
            CC.raws[DC] = {
              raw: oC,
              value: bC
            }
          }
          CC[DC] = bC
        }
        rule(CC) {
          CC.pop();
          let DC = new PC;
          this.init(DC, CC[0][2]), DC.raws.between = this.spacesAndCommentsFromEnd(CC), this.raw(DC, "selector", CC), this.current = DC
        }
        spacesAndCommentsFromEnd(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[CC.length - 1][0], "space" === DC || "comment" === DC);) lC = CC.pop()[1] + lC;
          return lC
        }
        spacesAndCommentsFromStart(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[0][0], "space" === DC || "comment" === DC);) lC += CC.shift()[1];
          return lC
        }
        spacesFromEnd(CC) {
          let DC, lC = "";
          for (; CC.length && (DC = CC[CC.length - 1][0], "space" === DC);) lC = CC.pop()[1] + lC;
          return lC
        }
        stringFrom(CC, DC) {
          let lC = "";
          for (let oC = DC; oC < CC.length; oC++) lC += CC[oC][1];
          return CC.splice(DC, CC.length - DC), lC
        }
        unclosedBlock() {
          let CC = this.current.source.start;
          throw this.input.error("Unclosed block", CC.line, CC.column)
        }
        unclosedBracket(CC) {
          throw this.input.error("Unclosed bracket", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unexpectedClose(CC) {
          throw this.input.error("Unexpected }", {
            offset: CC[2]
          }, {
            offset: CC[2] + 1
          })
        }
        unknownWord(CC) {
          throw this.input.error("Unknown word", {
            offset: CC[0][2]
          }, {
            offset: CC[0][2] + CC[0][1].length
          })
        }
        unnamedAtrule(CC, DC) {
          throw this.input.error("At-rule without name", {
            offset: DC[2]
          }, {
            offset: DC[2] + DC[1].length
          })
        }
      }
    }

    function Wa() {
      if (ca) return ba;
      ca = 1;
      let CC = Ma(),
        DC = Ha(),
        lC = Ua();

      function oC(CC, oC) {
        let aC = new lC(CC, oC),
          PC = new DC(aC);
        try {
          PC.parse()
        } catch (AC) {
          throw AC
        }
        return PC.root
      }
      return ba = oC, oC.default = oC, CC.registerParse(oC), ba
    }

    function ma() {
      if (ka) return ha;
      ka = 1;
      let {
        isClean: CC,
        my: DC
      } = wa(), lC = Ta(), oC = ja(), aC = Ma(), PC = Ia(), AC = (ea(), ta()), KC = Wa(), LC = Ja();
      const vC = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        bC = {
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
        cC = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hC(CC) {
        return "object" === typeof CC && "function" === typeof CC.then
      }

      function kC(CC) {
        let DC = !1,
          lC = vC[CC.type];
        return "decl" === CC.type ? DC = CC.prop.toLowerCase() : "atrule" === CC.type && (DC = CC.name.toLowerCase()), DC && CC.append ? [lC, lC + "-" + DC, 0, lC + "Exit", lC + "Exit-" + DC] : DC ? [lC, lC + "-" + DC, lC + "Exit", lC + "Exit-" + DC] : CC.append ? [lC, 0, lC + "Exit"] : [lC, lC + "Exit"]
      }

      function QC(CC) {
        let DC;
        return DC = "document" === CC.type ? ["Document", 0, "DocumentExit"] : "root" === CC.type ? ["Root", 0, "RootExit"] : kC(CC), {
          eventIndex: 0,
          events: DC,
          iterator: 0,
          node: CC,
          visitorIndex: 0,
          visitors: []
        }
      }

      function rC(DC) {
        return DC[CC] = !1, DC.nodes && DC.nodes.forEach((CC => rC(CC))), DC
      }
      let yC = {};
      class iC {
        constructor(CC, lC, oC) {
          let PC;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof lC || null === lC || "root" !== lC.type && "document" !== lC.type)
            if (lC instanceof iC || lC instanceof AC) PC = rC(lC.root), lC.map && ("undefined" === typeof oC.map && (oC.map = {}), oC.map.inline || (oC.map.inline = !1), oC.map.prev = lC.map);
            else {
              let CC = KC;
              oC.syntax && (CC = oC.syntax.parse), oC.parser && (CC = oC.parser), CC.parse && (CC = CC.parse);
              try {
                PC = CC(lC, oC)
              } catch (LC) {
                this.processed = !0, this.error = LC
              }
              PC && !PC[DC] && aC.rebuild(PC)
            }
          else PC = rC(lC);
          this.result = new AC(CC, PC, oC), this.helpers = {
            ...yC,
            postcss: yC,
            result: this.result
          }, this.plugins = this.processor.plugins.map((CC => "object" === typeof CC && CC.prepare ? {
            ...CC,
            ...CC.prepare(this.result)
          } : CC))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (CC) {
          return this.async().catch(CC)
        } finally(CC) {
          return this.async().then(CC, CC)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(CC, DC) {
          let lC = this.result.lastPlugin;
          try {
            DC && DC.addToError(CC), this.error = CC, "CssSyntaxError" !== CC.name || CC.plugin ? lC.postcssVersion : (CC.plugin = lC.postcssPlugin, CC.setMessage())
          } catch (oC) {
            console && console.error && console.error(oC)
          }
          return CC
        }
        prepareVisitors() {
          this.listeners = {};
          let CC = (CC, DC, lC) => {
            this.listeners[DC] || (this.listeners[DC] = []), this.listeners[DC].push([CC, lC])
          };
          for (let DC of this.plugins)
            if ("object" === typeof DC)
              for (let lC in DC) {
                if (!bC[lC] && /^[A-Z]/.test(lC)) throw new Error(`Unknown event ${lC} in ${DC.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!cC[lC])
                  if ("object" === typeof DC[lC])
                    for (let oC in DC[lC]) CC(DC, "*" === oC ? lC : lC + "-" + oC.toLowerCase(), DC[lC][oC]);
                  else "function" === typeof DC[lC] && CC(DC, lC, DC[lC])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let CC = 0; CC < this.plugins.length; CC++) {
            let lC = this.plugins[CC],
              oC = this.runOnRoot(lC);
            if (hC(oC)) try {
              await oC
            } catch (DC) {
              throw this.handleError(DC)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DC = this.result.root;
            for (; !DC[CC];) {
              DC[CC] = !0;
              let oC = [QC(DC)];
              for (; oC.length > 0;) {
                let CC = this.visitTick(oC);
                if (hC(CC)) try {
                  await CC
                } catch (lC) {
                  let CC = oC[oC.length - 1].node;
                  throw this.handleError(lC, CC)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [CC, oC] of this.listeners.OnceExit) {
                this.result.lastPlugin = CC;
                try {
                  if ("document" === DC.type) {
                    let CC = DC.nodes.map((CC => oC(CC, this.helpers)));
                    await Promise.all(CC)
                  } else await oC(DC, this.helpers)
                } catch (lC) {
                  throw this.handleError(lC)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(CC) {
          this.result.lastPlugin = CC;
          try {
            if ("object" === typeof CC && CC.Once) {
              if ("document" === this.result.root.type) {
                let DC = this.result.root.nodes.map((DC => CC.Once(DC, this.helpers)));
                return hC(DC[0]) ? Promise.all(DC) : DC
              }
              return CC.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof CC) return CC(this.result.root, this.result)
          } catch (DC) {
            throw this.handleError(DC)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let CC = this.result.opts,
            DC = oC;
          CC.syntax && (DC = CC.syntax.stringify), CC.stringifier && (DC = CC.stringifier), DC.stringify && (DC = DC.stringify);
          let aC = new lC(DC, this.result.root, this.result.opts).generate();
          return this.result.css = aC[0], this.result.map = aC[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let CC of this.plugins) {
            if (hC(this.runOnRoot(CC))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let DC = this.result.root;
            for (; !DC[CC];) DC[CC] = !0, this.walkSync(DC);
            if (this.listeners.OnceExit)
              if ("document" === DC.type)
                for (let CC of DC.nodes) this.visitSync(this.listeners.OnceExit, CC);
              else this.visitSync(this.listeners.OnceExit, DC)
          }
          return this.result
        }
        then(CC, DC) {
          return this.async().then(CC, DC)
        }
        toString() {
          return this.css
        }
        visitSync(CC, DC) {
          for (let [oC, aC] of CC) {
            let CC;
            this.result.lastPlugin = oC;
            try {
              CC = aC(DC, this.helpers)
            } catch (lC) {
              throw this.handleError(lC, DC.proxyOf)
            }
            if ("root" !== DC.type && "document" !== DC.type && !DC.parent) return !0;
            if (hC(CC)) throw this.getAsyncError()
          }
        }
        visitTick(DC) {
          let lC = DC[DC.length - 1],
            {
              node: oC,
              visitors: aC
            } = lC;
          if ("root" !== oC.type && "document" !== oC.type && !oC.parent) return void DC.pop();
          if (aC.length > 0 && lC.visitorIndex < aC.length) {
            let [CC, DC] = aC[lC.visitorIndex];
            lC.visitorIndex += 1, lC.visitorIndex === aC.length && (lC.visitors = [], lC.visitorIndex = 0), this.result.lastPlugin = CC;
            try {
              return DC(oC.toProxy(), this.helpers)
            } catch (AC) {
              throw this.handleError(AC, oC)
            }
          }
          if (0 !== lC.iterator) {
            let aC, PC = lC.iterator;
            for (; aC = oC.nodes[oC.indexes[PC]];)
              if (oC.indexes[PC] += 1, !aC[CC]) return aC[CC] = !0, void DC.push(QC(aC));
            lC.iterator = 0, delete oC.indexes[PC]
          }
          let PC = lC.events;
          for (; lC.eventIndex < PC.length;) {
            let DC = PC[lC.eventIndex];
            if (lC.eventIndex += 1, 0 === DC) return void(oC.nodes && oC.nodes.length && (oC[CC] = !0, lC.iterator = oC.getIterator()));
            if (this.listeners[DC]) return void(lC.visitors = this.listeners[DC])
          }
          DC.pop()
        }
        walkSync(DC) {
          DC[CC] = !0;
          let lC = kC(DC);
          for (let oC of lC)
            if (0 === oC) DC.nodes && DC.each((DC => {
              DC[CC] || this.walkSync(DC)
            }));
            else {
              let CC = this.listeners[oC];
              if (CC && this.visitSync(CC, DC.toProxy())) return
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
      return iC.registerPostcss = CC => {
        yC = CC
      }, ha = iC, iC.default = iC, LC.registerLazyResult(iC), PC.registerLazyResult(iC), ha
    }

    function fa() {
      if (ia) return ya;
      ia = 1;
      let CC = function() {
          if (ra) return Qa;
          ra = 1;
          let CC = Ta(),
            DC = ja(),
            lC = (ea(), Wa());
          const oC = ta();
          class aC {
            constructor(lC, aC, PC) {
              let AC;
              aC = aC.toString(), this.stringified = !1, this._processor = lC, this._css = aC, this._opts = PC, this._map = void 0;
              let KC = DC;
              this.result = new oC(this._processor, AC, this._opts), this.result.css = aC;
              let LC = this;
              Object.defineProperty(this.result, "root", {
                get: () => LC.root
              });
              let vC = new CC(KC, AC, this._opts, aC);
              if (vC.isMap()) {
                let [CC, DC] = vC.generate();
                CC && (this.result.css = CC), DC && (this.result.map = DC)
              } else vC.clearAnnotation(), this.result.css = vC.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (CC) {
              return this.async().catch(CC)
            } finally(CC) {
              return this.async().then(CC, CC)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(CC, DC) {
              return this.async().then(CC, DC)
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
              let CC, DC = lC;
              try {
                CC = DC(this._css, this._opts)
              } catch (oC) {
                this.error = oC
              }
              if (this.error) throw this.error;
              return this._root = CC, CC
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Qa = aC, aC.default = aC, Qa
        }(),
        DC = ma(),
        lC = Ia(),
        oC = Ja();
      class aC {
        constructor() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(CC)
        }
        normalize(CC) {
          let DC = [];
          for (let lC of CC)
            if (!0 === lC.postcss ? lC = lC() : lC.postcss && (lC = lC.postcss), "object" === typeof lC && Array.isArray(lC.plugins)) DC = DC.concat(lC.plugins);
            else if ("object" === typeof lC && lC.postcssPlugin) DC.push(lC);
          else if ("function" === typeof lC) DC.push(lC);
          else {
            if ("object" !== typeof lC || !lC.parse && !lC.stringify) throw new Error(lC + " is not a PostCSS plugin")
          }
          return DC
        }
        process(lC) {
          let oC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || oC.parser || oC.stringifier || oC.syntax ? new DC(this, lC, oC) : new CC(this, lC, oC)
        }
        use(CC) {
          return this.plugins = this.plugins.concat(this.normalize([CC])), this
        }
      }
      return ya = aC, aC.default = aC, oC.registerProcessor(aC), lC.registerProcessor(aC), ya
    }
    const Ga = co(function() {
      if (xa) return Ea;
      xa = 1;
      let CC = Ro(),
        DC = Ba(),
        lC = ma(),
        oC = Ma(),
        aC = fa(),
        PC = ja(),
        AC = function() {
          if (Ra) return Xa;
          Ra = 1;
          let CC = Ba(),
            DC = Za(),
            lC = da(),
            oC = Fa(),
            aC = Ua(),
            PC = Ja(),
            AC = Va();

          function KC(LC, vC) {
            if (Array.isArray(LC)) return LC.map((CC => KC(CC)));
            let {
              inputs: bC,
              ...cC
            } = LC;
            if (bC) {
              vC = [];
              for (let CC of bC) {
                let lC = {
                  ...CC,
                  __proto__: aC.prototype
                };
                lC.map && (lC.map = {
                  ...lC.map,
                  __proto__: DC.prototype
                }), vC.push(lC)
              }
            }
            if (cC.nodes && (cC.nodes = LC.nodes.map((CC => KC(CC, vC)))), cC.source) {
              let {
                inputId: CC,
                ...DC
              } = cC.source;
              cC.source = DC, null != CC && (cC.source.input = vC[CC])
            }
            if ("root" === cC.type) return new PC(cC);
            if ("decl" === cC.type) return new CC(cC);
            if ("rule" === cC.type) return new AC(cC);
            if ("comment" === cC.type) return new lC(cC);
            if ("atrule" === cC.type) return new oC(cC);
            throw new Error("Unknown node type: " + LC.type)
          }
          return Xa = KC, KC.default = KC, Xa
        }(),
        KC = Ia(),
        LC = qa(),
        vC = da(),
        bC = Fa(),
        cC = ta(),
        hC = Ua(),
        kC = Wa(),
        QC = Oa(),
        rC = Va(),
        yC = Ja(),
        iC = Sa();

      function XC() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        return 1 === DC.length && Array.isArray(DC[0]) && (DC = DC[0]), new aC(DC)
      }
      return XC.plugin = function(CC, DC) {
        let lC, oC = !1;

        function PC() {
          console && console.warn && !oC && (oC = !0, console.warn(CC + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(CC + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let lC = DC(...arguments);
          return lC.postcssPlugin = CC, lC.postcssVersion = (new aC).version, lC
        }
        return Object.defineProperty(PC, "postcss", {
          get: () => (lC || (lC = PC()), lC)
        }), PC.process = function(CC, DC, lC) {
          return XC([PC(lC)]).process(CC, DC)
        }, PC
      }, XC.stringify = PC, XC.parse = kC, XC.fromJSON = AC, XC.list = QC, XC.comment = CC => new vC(CC), XC.atRule = CC => new bC(CC), XC.decl = CC => new DC(CC), XC.rule = CC => new rC(CC), XC.root = CC => new yC(CC), XC.document = CC => new KC(CC), XC.CssSyntaxError = CC, XC.Declaration = DC, XC.iW = oC, XC.Processor = aC, XC.Document = KC, XC.Comment = vC, XC.Warning = LC, XC.AtRule = bC, XC.Result = cC, XC.Input = hC, XC.Rule = rC, XC.Root = yC, XC.Node = iC, lC.registerPostcss(XC), Ea = XC, XC.default = XC, Ea
    }());
    Ga.stringify, Ga.fromJSON, Ga.plugin, Ga.parse, Ga.list, Ga.document, Ga.comment, Ga.atRule, Ga.rule, Ga.decl, Ga.root, Ga.CssSyntaxError, Ga.Declaration, Ga.iW, Ga.Processor, Ga.Document, Ga.Comment, Ga.Warning, Ga.AtRule, Ga.Result, Ga.Input, Ga.Rule, Ga.Root, Ga.Node;
    var ga = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(ga || {});

    function za(CC) {
      const DC = [];
      for (const lC in CC) {
        const oC = CC[lC];
        if ("string" !== typeof oC) continue;
        const aC = DP(lC);
        DC.push(`${aC}: ${oC};`)
      }
      return DC.join(" ")
    }
    const Ya = /-([a-z])/g,
      Na = /^--[a-zA-Z0-9-]+$/,
      pa = CC => Na.test(CC) ? CC : CC.replace(Ya, ((CC, DC) => DC ? DC.toUpperCase() : "")),
      CP = /\B([A-Z])/g,
      DP = CC => CC.replace(CP, "-$1").toLowerCase();
    class lP {
      constructor() {
        Ko(this, "parentElement", null), Ko(this, "parentNode", null), Ko(this, "ownerDocument"), Ko(this, "firstChild", null), Ko(this, "lastChild", null), Ko(this, "previousSibling", null), Ko(this, "nextSibling", null), Ko(this, "ELEMENT_NODE", 1), Ko(this, "TEXT_NODE", 3), Ko(this, "nodeType"), Ko(this, "nodeName"), Ko(this, "RRNodeType")
      }
      get childNodes() {
        const CC = [];
        let DC = this.firstChild;
        for (; DC;) CC.push(DC), DC = DC.nextSibling;
        return CC
      }
      contains(CC) {
        if (!(CC instanceof lP)) return !1;
        if (CC.ownerDocument !== this.ownerDocument) return !1;
        if (CC === this) return !0;
        for (; CC.parentNode;) {
          if (CC.parentNode === this) return !0;
          CC = CC.parentNode
        }
        return !1
      }
      appendChild(CC) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(CC, DC) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(CC) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class oP extends lP {
      constructor() {
        for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
        super(DC), Ko(this, "nodeType", 9), Ko(this, "nodeName", "#document"), Ko(this, "compatMode", "CSS1Compat"), Ko(this, "RRNodeType", ga.Document), Ko(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((CC => CC.RRNodeType === ga.Element && "HTML" === CC.tagName)) || null
      }
      get body() {
        var CC;
        return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === ga.Element && "BODY" === CC.tagName))) || null
      }
      get head() {
        var CC;
        return (null == (CC = this.documentElement) ? void 0 : CC.childNodes.find((CC => CC.RRNodeType === ga.Element && "HEAD" === CC.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(CC) {
        const DC = CC.RRNodeType;
        if ((DC === ga.Element || DC === ga.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === DC))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${DC===ga.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const lC = hP(this, CC);
        return lC.parentElement = null, lC
      }
      insertBefore(CC, DC) {
        const lC = CC.RRNodeType;
        if ((lC === ga.Element || lC === ga.DocumentType) && this.childNodes.some((CC => CC.RRNodeType === lC))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${lC===ga.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const oC = kP(this, CC, DC);
        return oC.parentElement = null, oC
      }
      removeChild(CC) {
        return QP(this, CC)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(CC) {
        let DC;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === CC ? DC = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === CC && (DC = "-//W3C//DTD HTML 4.0 Transitional//EN"), DC) {
          const CC = this.createDocumentType("html", DC, "");
          this.open(), this.appendChild(CC)
        }
      }
      createDocument(CC, DC, lC) {
        return new oP
      }
      createDocumentType(CC, DC, lC) {
        const oC = new aP(CC, DC, lC);
        return oC.ownerDocument = this, oC
      }
      createElement(CC) {
        const DC = new PP(CC);
        return DC.ownerDocument = this, DC
      }
      createElementNS(CC, DC) {
        return this.createElement(DC)
      }
      createTextNode(CC) {
        const DC = new LP(CC);
        return DC.ownerDocument = this, DC
      }
      createComment(CC) {
        const DC = new vP(CC);
        return DC.ownerDocument = this, DC
      }
      createCDATASection(CC) {
        const DC = new bP(CC);
        return DC.ownerDocument = this, DC
      }
      toString() {
        return "RRDocument"
      }
    }
    class aP extends lP {
      constructor(CC, DC, lC) {
        super(), Ko(this, "nodeType", 10), Ko(this, "RRNodeType", ga.DocumentType), Ko(this, "name"), Ko(this, "publicId"), Ko(this, "systemId"), Ko(this, "textContent", null), this.name = CC, this.publicId = DC, this.systemId = lC, this.nodeName = CC
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class PP extends lP {
      constructor(CC) {
        super(), Ko(this, "nodeType", 1), Ko(this, "RRNodeType", ga.Element), Ko(this, "tagName"), Ko(this, "attributes", {}), Ko(this, "shadowRoot", null), Ko(this, "scrollLeft"), Ko(this, "scrollTop"), this.tagName = CC.toUpperCase(), this.nodeName = CC.toUpperCase()
      }
      get textContent() {
        let CC = "";
        return this.childNodes.forEach((DC => CC += DC.textContent)), CC
      }
      set textContent(CC) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(CC))
      }
      get classList() {
        return new cP(this.attributes.class, (CC => {
          this.attributes.class = CC
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const CC = this.attributes.style ? function(CC) {
            const DC = {},
              lC = /:(.+)/;
            return CC.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(CC) {
              if (CC) {
                const oC = CC.split(lC);
                oC.length > 1 && (DC[pa(oC[0].trim())] = oC[1].trim())
              }
            })), DC
          }(this.attributes.style) : {},
          DC = /\B([A-Z])/g;
        return CC.setProperty = (lC, oC, aC) => {
          if (DC.test(lC)) return;
          const PC = pa(lC);
          oC ? CC[PC] = oC : delete CC[PC], "important" === aC && (CC[PC] += " !important"), this.attributes.style = za(CC)
        }, CC.removeProperty = lC => {
          if (DC.test(lC)) return "";
          const oC = pa(lC),
            aC = CC[oC] || "";
          return delete CC[oC], this.attributes.style = za(CC), aC
        }, CC
      }
      getAttribute(CC) {
        return void 0 === this.attributes[CC] ? null : this.attributes[CC]
      }
      setAttribute(CC, DC) {
        this.attributes[CC] = DC
      }
      setAttributeNS(CC, DC, lC) {
        this.setAttribute(DC, lC)
      }
      removeAttribute(CC) {
        delete this.attributes[CC]
      }
      appendChild(CC) {
        return hP(this, CC)
      }
      insertBefore(CC, DC) {
        return kP(this, CC, DC)
      }
      removeChild(CC) {
        return QP(this, CC)
      }
      attachShadow(CC) {
        const DC = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = DC, DC
      }
      dispatchEvent(CC) {
        return !0
      }
      toString() {
        let CC = "";
        for (const DC in this.attributes) CC += `${DC}="${this.attributes[DC]}" `;
        return `${this.tagName} ${CC}`
      }
    }
    class AP extends PP {
      constructor() {
        super(...arguments), Ko(this, "currentTime"), Ko(this, "volume"), Ko(this, "paused"), Ko(this, "muted"), Ko(this, "playbackRate"), Ko(this, "loop")
      }
      attachShadow(CC) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class KP extends PP {
      constructor() {
        super(...arguments), Ko(this, "tagName", "DIALOG"), Ko(this, "nodeName", "DIALOG")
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
    class LP extends lP {
      constructor(CC) {
        super(), Ko(this, "nodeType", 3), Ko(this, "nodeName", "#text"), Ko(this, "RRNodeType", ga.Text), Ko(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class vP extends lP {
      constructor(CC) {
        super(), Ko(this, "nodeType", 8), Ko(this, "nodeName", "#comment"), Ko(this, "RRNodeType", ga.Comment), Ko(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class bP extends lP {
      constructor(CC) {
        super(), Ko(this, "nodeName", "#cdata-section"), Ko(this, "nodeType", 4), Ko(this, "RRNodeType", ga.CDATA), Ko(this, "data"), this.data = CC
      }
      get textContent() {
        return this.data
      }
      set textContent(CC) {
        this.data = CC
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class cP {
      constructor(CC, DC) {
        var lC = this;
        if (Ko(this, "onChange"), Ko(this, "classes", []), Ko(this, "add", (function() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            for (const aC of DC) {
              const CC = String(aC);
              lC.classes.indexOf(CC) >= 0 || lC.classes.push(CC)
            }
            lC.onChange && lC.onChange(lC.classes.join(" "))
          })), Ko(this, "remove", (function() {
            for (var CC = arguments.length, DC = new Array(CC), oC = 0; oC < CC; oC++) DC[oC] = arguments[oC];
            lC.classes = lC.classes.filter((CC => -1 === DC.indexOf(CC))), lC.onChange && lC.onChange(lC.classes.join(" "))
          })), CC) {
          const DC = CC.trim().split(/\s+/);
          this.classes.push(...DC)
        }
        this.onChange = DC
      }
    }

    function hP(CC, DC) {
      return DC.parentNode && DC.parentNode.removeChild(DC), CC.lastChild ? (CC.lastChild.nextSibling = DC, DC.previousSibling = CC.lastChild) : (CC.firstChild = DC, DC.previousSibling = null), CC.lastChild = DC, DC.nextSibling = null, DC.parentNode = CC, DC.parentElement = CC, DC.ownerDocument = CC.ownerDocument, DC
    }

    function kP(CC, DC, lC) {
      if (!lC) return hP(CC, DC);
      if (lC.parentNode !== CC) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return DC === lC || (DC.parentNode && DC.parentNode.removeChild(DC), DC.previousSibling = lC.previousSibling, lC.previousSibling = DC, DC.nextSibling = lC, DC.previousSibling ? DC.previousSibling.nextSibling = DC : CC.firstChild = DC, DC.parentElement = CC, DC.parentNode = CC, DC.ownerDocument = CC.ownerDocument), DC
    }

    function QP(CC, DC) {
      if (DC.parentNode !== CC) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return DC.previousSibling ? DC.previousSibling.nextSibling = DC.nextSibling : CC.firstChild = DC.nextSibling, DC.nextSibling ? DC.nextSibling.previousSibling = DC.previousSibling : CC.lastChild = DC.previousSibling, DC.previousSibling = null, DC.nextSibling = null, DC.parentElement = null, DC.parentNode = null, DC
    }
    var rP = (CC => (CC[CC.PLACEHOLDER = 0] = "PLACEHOLDER", CC[CC.ELEMENT_NODE = 1] = "ELEMENT_NODE", CC[CC.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", CC[CC.TEXT_NODE = 3] = "TEXT_NODE", CC[CC.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", CC[CC.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", CC[CC.ENTITY_NODE = 6] = "ENTITY_NODE", CC[CC.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", CC[CC.COMMENT_NODE = 8] = "COMMENT_NODE", CC[CC.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", CC[CC.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", CC[CC.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", CC))(rP || {});
    const yP = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      iP = {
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
    let XP = null;

    function RP(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : DC.mirror || DC.ownerDocument.mirror;
      CC = function(CC, DC, lC, oC) {
          var aC;
          lC.afterAppend && !XP && (XP = new WeakSet, setTimeout((() => {
            XP = null
          }), 0));
          if (!nP(CC, DC)) {
            const PC = xP(DC, lC.mirror, oC);
            null == (aC = CC.parentNode) || aC.replaceChild(PC, CC), CC = PC
          }
          switch (DC.RRNodeType) {
            case ga.Document:
              if (!wP(CC, DC, lC.mirror, oC)) {
                const aC = oC.getMeta(DC);
                aC && (lC.mirror.removeNodeFromMap(CC), CC.close(), CC.open(), lC.mirror.add(CC, aC), null == XP || XP.add(CC))
              }
              break;
            case ga.Element: {
              const aC = CC,
                PC = DC;
              switch (PC.tagName) {
                case "IFRAME": {
                  const aC = CC.contentDocument;
                  if (!aC) break;
                  RP(aC, DC.contentDocument, lC, oC);
                  break
                }
              }
              PC.shadowRoot && (aC.shadowRoot || aC.attachShadow({
                  mode: "open"
                }), EP(aC.shadowRoot, PC.shadowRoot, lC, oC)),
                function(CC, DC, lC) {
                  const oC = CC.attributes,
                    aC = DC.attributes;
                  for (const AC in aC) {
                    const oC = aC[AC],
                      KC = lC.getMeta(DC);
                    if ((null == KC ? void 0 : KC.isSVG) && yP[AC]) CC.setAttributeNS(yP[AC], AC, oC);
                    else if ("CANVAS" === DC.tagName && "rr_dataURL" === AC) {
                      const DC = document.createElement("img");
                      DC.src = oC, DC.onload = () => {
                        const lC = CC.getContext("2d");
                        lC && lC.drawImage(DC, 0, 0, DC.width, DC.height)
                      }
                    } else {
                      if ("IFRAME" === DC.tagName && "srcdoc" === AC) continue;
                      try {
                        CC.setAttribute(AC, oC)
                      } catch (PC) {
                        console.warn(PC)
                      }
                    }
                  }
                  for (const {
                      name: AC
                    }
                    of Array.from(oC)) AC in aC || CC.removeAttribute(AC);
                  DC.scrollLeft && (CC.scrollLeft = DC.scrollLeft), DC.scrollTop && (CC.scrollTop = DC.scrollTop)
                }(aC, PC, oC);
              break
            }
          }
          return CC
        }(CC, DC, lC, oC), EP(CC, DC, lC, oC),
        function(CC, DC, lC) {
          var oC;
          switch (DC.RRNodeType) {
            case ga.Document: {
              const CC = DC.scrollData;
              CC && lC.applyScroll(CC, !0);
              break
            }
            case ga.Element: {
              const oC = CC,
                PC = DC;
              switch (PC.scrollData && lC.applyScroll(PC.scrollData, !0), PC.inputData && lC.applyInput(PC.inputData), PC.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const DC = CC,
                    lC = PC;
                  void 0 !== lC.paused && (lC.paused ? DC.pause() : DC.play()), void 0 !== lC.muted && (DC.muted = lC.muted), void 0 !== lC.volume && (DC.volume = lC.volume), void 0 !== lC.currentTime && (DC.currentTime = lC.currentTime), void 0 !== lC.playbackRate && (DC.playbackRate = lC.playbackRate), void 0 !== lC.loop && (DC.loop = lC.loop);
                  break
                }
                case "CANVAS": {
                  const aC = DC;
                  if (null !== aC.rr_dataURL) {
                    const CC = document.createElement("img");
                    CC.onload = () => {
                      const DC = oC.getContext("2d");
                      DC && DC.drawImage(CC, 0, 0, CC.width, CC.height)
                    }, CC.src = aC.rr_dataURL
                  }
                  aC.canvasMutations.forEach((DC => lC.applyCanvas(DC.event, DC.mutation, CC)));
                  break
                }
                case "STYLE": {
                  const CC = oC.sheet;
                  CC && DC.rules.forEach((DC => lC.applyStyleSheetMutation(DC, CC)));
                  break
                }
                case "DIALOG": {
                  const CC = oC,
                    DC = PC,
                    lC = CC.open,
                    AC = CC.matches("dialog:modal"),
                    KC = DC.open,
                    LC = DC.isModal,
                    vC = AC !== LC,
                    bC = lC !== KC;
                  if ((vC || lC && bC) && CC.close(), KC && (bC || vC)) try {
                    LC ? CC.showModal() : CC.show()
                  } catch (aC) {
                    console.warn(aC)
                  }
                  break
                }
              }
              break
            }
            case ga.Text:
            case ga.Comment:
            case ga.CDATA:
              CC.textContent !== DC.data && (CC.textContent = DC.data)
          }(null == XP ? void 0 : XP.has(CC)) && (XP.delete(CC), null == (oC = lC.afterAppend) || oC.call(lC, CC, lC.mirror.getId(CC)))
        }(CC, DC, lC)
    }

    function EP(CC, DC, lC, oC) {
      const aC = Array.from(CC.childNodes),
        PC = DC.childNodes;
      if (0 === aC.length && 0 === PC.length) return;
      let AC, KC, LC = 0,
        vC = aC.length - 1,
        bC = 0,
        cC = PC.length - 1,
        hC = aC[LC],
        kC = aC[vC],
        QC = PC[bC],
        rC = PC[cC];
      for (; LC <= vC && bC <= cC;)
        if (void 0 === hC) hC = aC[++LC];
        else if (void 0 === kC) kC = aC[--vC];
      else if (wP(hC, QC, lC.mirror, oC)) hC = aC[++LC], QC = PC[++bC];
      else if (wP(kC, rC, lC.mirror, oC)) kC = aC[--vC], rC = PC[--cC];
      else if (wP(hC, rC, lC.mirror, oC)) {
        try {
          CC.insertBefore(hC, kC.nextSibling)
        } catch (XC) {
          console.warn(XC)
        }
        hC = aC[++LC], rC = PC[--cC]
      } else if (wP(kC, QC, lC.mirror, oC)) {
        try {
          CC.insertBefore(kC, hC)
        } catch (XC) {
          console.warn(XC)
        }
        kC = aC[--vC], QC = PC[++bC]
      } else {
        if (!AC) {
          AC = {};
          for (let CC = LC; CC <= vC; CC++) {
            const DC = aC[CC];
            DC && lC.mirror.hasNode(DC) && (AC[lC.mirror.getId(DC)] = CC)
          }
        }
        KC = AC[oC.getId(QC)];
        const DC = aC[KC];
        if (void 0 !== KC && DC && wP(DC, QC, lC.mirror, oC)) {
          try {
            CC.insertBefore(DC, hC)
          } catch (XC) {
            console.warn(XC)
          }
          aC[KC] = void 0
        } else {
          const DC = xP(QC, lC.mirror, oC);
          "#document" === CC.nodeName && hC && (DC.nodeType === DC.DOCUMENT_TYPE_NODE && hC.nodeType === hC.DOCUMENT_TYPE_NODE || DC.nodeType === DC.ELEMENT_NODE && hC.nodeType === hC.ELEMENT_NODE) && (CC.removeChild(hC), lC.mirror.removeNodeFromMap(hC), hC = aC[++LC]);
          try {
            CC.insertBefore(DC, hC || null)
          } catch (XC) {
            console.warn(XC)
          }
        }
        QC = PC[++bC]
      }
      if (LC > vC) {
        const DC = PC[cC + 1];
        let aC = null;
        for (DC && (aC = lC.mirror.naC(oC.getId(DC))); bC <= cC; ++bC) {
          const DC = xP(PC[bC], lC.mirror, oC);
          try {
            CC.insertBefore(DC, aC)
          } catch (XC) {
            console.warn(XC)
          }
        }
      } else if (bC > cC)
        for (; LC <= vC; LC++) {
          const DC = aC[LC];
          if (DC && DC.parentNode === CC) try {
            CC.removeChild(DC), lC.mirror.removeNodeFromMap(DC)
          } catch (XC) {
            console.warn(XC)
          }
        }
      let yC = CC.firstChild,
        iC = DC.firstChild;
      for (; null !== yC && null !== iC;) RP(yC, iC, lC, oC), yC = yC.nextSibling, iC = iC.nextSibling
    }

    function xP(CC, DC, lC) {
      const oC = lC.getId(CC),
        aC = lC.getMeta(CC);
      let PC = null;
      if (oC > -1 && (PC = DC.naC(oC)), null !== PC && nP(PC, CC)) return PC;
      switch (CC.RRNodeType) {
        case ga.Document:
          PC = new Document;
          break;
        case ga.DocumentType:
          PC = document.implementation.createDocumentType(CC.name, CC.publicId, CC.systemId);
          break;
        case ga.Element: {
          let DC = CC.tagName.toLowerCase();
          DC = iP[DC] || DC, PC = aC && "isSVG" in aC && (null == aC ? void 0 : aC.isSVG) ? document.createElementNS(yP.svg, DC) : document.createElement(CC.tagName);
          break
        }
        case ga.Text:
          PC = document.createTextNode(CC.data);
          break;
        case ga.Comment:
          PC = document.createComment(CC.data);
          break;
        case ga.CDATA:
          PC = document.createCDATASection(CC.data)
      }
      aC && DC.add(PC, {
        ...aC
      });
      try {
        null == XP || XP.add(PC)
      } catch (AC) {}
      return PC
    }

    function nP(CC, DC) {
      return CC.nodeType === DC.nodeType && (CC.nodeType !== CC.ELEMENT_NODE || CC.tagName.toUpperCase() === DC.tagName)
    }

    function wP(CC, DC, lC, oC) {
      const aC = lC.getId(CC),
        PC = oC.getId(DC);
      return -1 !== aC && aC === PC && nP(CC, DC)
    }
    class uP extends oP {
      constructor(CC) {
        super(), Ko(this, "UNSERIALIZED_STARTING_ID", -2), Ko(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ko(this, "mirror", new tP), Ko(this, "scrollData", null), CC && (this.mirror = CC)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(CC, DC, lC) {
        return new uP
      }
      createDocumentType(CC, DC, lC) {
        const oC = new jP(CC, DC, lC);
        return oC.ownerDocument = this, oC
      }
      createElement(CC) {
        const DC = CC.toUpperCase();
        let lC;
        switch (DC) {
          case "AUDIO":
          case "VIDEO":
            lC = new BP(DC);
            break;
          case "IFRAME":
            lC = new TP(DC, this.mirror);
            break;
          case "CANVAS":
            lC = new ZP(DC);
            break;
          case "STYLE":
            lC = new UP(DC);
            break;
          case "DIALOG":
            lC = new sP(DC);
            break;
          default:
            lC = new SP(DC)
        }
        return lC.ownerDocument = this, lC
      }
      createComment(CC) {
        const DC = new MP(CC);
        return DC.ownerDocument = this, DC
      }
      createCDATASection(CC) {
        const DC = new IP(CC);
        return DC.ownerDocument = this, DC
      }
      createTextNode(CC) {
        const DC = new dP(CC);
        return DC.ownerDocument = this, DC
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const jP = aP;
    class SP extends PP {
      constructor() {
        super(...arguments), Ko(this, "inputData", null), Ko(this, "scrollData", null)
      }
    }
    class BP extends AP {}
    class sP extends KP {}
    class ZP extends SP {
      constructor() {
        super(...arguments), Ko(this, "rr_dataURL", null), Ko(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class UP extends SP {
      constructor() {
        super(...arguments), Ko(this, "rules", [])
      }
    }
    class TP extends SP {
      constructor(CC, DC) {
        super(CC), Ko(this, "contentDocument", new uP), this.contentDocument.mirror = DC
      }
    }
    const dP = LP,
      MP = vP,
      IP = bP;

    function eP(CC, DC, lC, oC) {
      let aC;
      switch (CC.nodeType) {
        case rP.DOCUMENT_NODE:
          oC && "IFRAME" === oC.nodeName ? aC = oC.contentDocument : (aC = DC, aC.compatMode = CC.compatMode);
          break;
        case rP.DOCUMENT_TYPE_NODE: {
          const lC = CC;
          aC = DC.createDocumentType(lC.name, lC.publicId, lC.systemId);
          break
        }
        case rP.ELEMENT_NODE: {
          const lC = CC,
            oC = (PC = lC) instanceof HTMLFormElement ? "FORM" : PC.tagName.toUpperCase();
          aC = DC.createElement(oC);
          const AC = aC;
          for (const {
              name: CC,
              value: DC
            }
            of Array.from(lC.attributes)) AC.attributes[CC] = DC;
          lC.scrollLeft && (AC.scrollLeft = lC.scrollLeft), lC.scrollTop && (AC.scrollTop = lC.scrollTop);
          break
        }
        case rP.TEXT_NODE:
          aC = DC.createTextNode(CC.textContent || "");
          break;
        case rP.CDATA_SECTION_NODE:
          aC = DC.createCDATASection(CC.data);
          break;
        case rP.COMMENT_NODE:
          aC = DC.createComment(CC.textContent || "");
          break;
        case rP.DOCUMENT_FRAGMENT_NODE:
          aC = oC.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var PC;
      let AC = lC.getMeta(CC);
      return DC instanceof uP && (AC || (AC = FP(aC, DC.unserializedId), lC.add(CC, AC)), DC.mirror.add(aC, {
        ...AC
      })), aC
    }

    function qP(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new bo,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new uP;
      return function CC(oC, aC) {
        const PC = eP(oC, lC, DC, aC);
        if (null !== PC)
          if ("IFRAME" !== (null == aC ? void 0 : aC.nodeName) && oC.nodeType !== rP.DOCUMENT_FRAGMENT_NODE && (null == aC || aC.appendChild(PC), PC.parentNode = aC, PC.parentElement = aC), "IFRAME" === oC.nodeName) {
            const DC = oC.contentDocument;
            DC && CC(DC, PC)
          } else oC.nodeType !== rP.DOCUMENT_NODE && oC.nodeType !== rP.ELEMENT_NODE && oC.nodeType !== rP.DOCUMENT_FRAGMENT_NODE || (oC.nodeType === rP.ELEMENT_NODE && oC.shadowRoot && CC(oC.shadowRoot, PC), oC.childNodes.forEach((DC => CC(DC, PC))))
      }(CC, null), lC
    }
    class tP {
      constructor() {
        Ko(this, "idNodeMap", new Map), Ko(this, "nodeMetaMap", new WeakMap)
      }
      getId(CC) {
        var DC;
        if (!CC) return -1;
        return (null == (DC = this.getMeta(CC)) ? void 0 : DC.id) ?? -1
      }
      naC(CC) {
        return this.idNodeMap.get(CC) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(CC) {
        return this.nodeMetaMap.get(CC) || null
      }
      removeNodeFromMap(CC) {
        const DC = this.getId(CC);
        this.idNodeMap.delete(DC), CC.childNodes && CC.childNodes.forEach((CC => this.removeNodeFromMap(CC)))
      }
      has(CC) {
        return this.idNodeMap.has(CC)
      }
      hasNode(CC) {
        return this.nodeMetaMap.has(CC)
      }
      add(CC, DC) {
        const lC = DC.id;
        this.idNodeMap.set(lC, CC), this.nodeMetaMap.set(CC, DC)
      }
      replace(CC, DC) {
        const lC = this.naC(CC);
        if (lC) {
          const CC = this.nodeMetaMap.get(lC);
          CC && this.nodeMetaMap.set(DC, CC)
        }
        this.idNodeMap.set(CC, DC)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function FP(CC, DC) {
      switch (CC.RRNodeType) {
        case ga.Document:
          return {
            id: DC, type: CC.RRNodeType, childNodes: []
          };
        case ga.DocumentType: {
          const lC = CC;
          return {
            id: DC,
            type: CC.RRNodeType,
            name: lC.name,
            publicId: lC.publicId,
            systemId: lC.systemId
          }
        }
        case ga.Element:
          return {
            id: DC, type: CC.RRNodeType, tagName: CC.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ga.Text:
        case ga.Comment:
          return {
            id: DC, type: CC.RRNodeType, textContent: CC.textContent || ""
          };
        case ga.CDATA:
          return {
            id: DC, type: CC.RRNodeType, textContent: ""
          }
      }
    }
    const JP = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      OP = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      VP = {},
      HP = {};

    function WP(CC) {
      if (VP[CC]) return VP[CC];
      const DC = globalThis[CC],
        lC = DC.prototype,
        oC = CC in JP ? JP[CC] : void 0,
        aC = Boolean(oC && oC.every((CC => {
          var DC, oC;
          return Boolean(null == (oC = null == (DC = Object.getOwnPropertyDescriptor(lC, CC)) ? void 0 : DC.get) ? void 0 : oC.toString().includes("[native code]"))
        }))),
        PC = CC in OP ? OP[CC] : void 0,
        AC = Boolean(PC && PC.every((CC => {
          var DC;
          return "function" === typeof lC[CC] && (null == (DC = lC[CC]) ? void 0 : DC.toString().includes("[native code]"))
        })));
      if (aC && AC && !globalThis.Zone) return VP[CC] = DC.prototype, DC.prototype;
      try {
        const oC = document.createElement("iframe");
        oC.style.display = "none", document.body.appendChild(oC);
        const aC = oC.contentWindow;
        if (!aC) return DC.prototype;
        const PC = aC[CC].prototype;
        if (!PC) return oC.remove(), lC;
        const AC = navigator.userAgent;
        return AC.includes("Safari") && !AC.includes("Chrome") ? (oC.classList.add("rr-block"), oC.setAttribute("__rrwebUntaintedMutationObserver", ""), HP[CC] = () => oC.remove()) : oC.remove(), VP[CC] = PC
      } catch {
        return lC
      }
    }
    const mP = {};

    function fP(CC, DC, lC) {
      var oC, aC;
      const PC = null == (oC = mP[CC]) ? void 0 : oC[lC];
      if (PC) return PC.call(DC);
      const AC = WP(CC),
        KC = null == (aC = Object.getOwnPropertyDescriptor(AC, lC)) ? void 0 : aC.get;
      return KC ? ((mP[CC] || (mP[CC] = {}))[lC] = KC, KC.call(DC)) : DC[lC]
    }
    const GP = {};

    function gP(CC, DC, lC) {
      const oC = `${CC}.${String(lC)}`;
      if (GP[oC]) return GP[oC].bind(DC);
      const aC = WP(CC)[lC];
      return "function" !== typeof aC ? DC[lC] : (GP[oC] = aC, aC.bind(DC))
    }

    function zP() {
      return [WP("MutationObserver").constructor, HP.MutationObserver ?? (() => {})]
    }
    let YP = Date.now;

    function NP(CC, DC, lC) {
      try {
        if (!(DC in CC)) return () => {};
        const oC = CC[DC],
          aC = lC(oC);
        return "function" === typeof aC && (aC.prototype = aC.prototype || {}, Object.defineProperties(aC, {
          __rrweb_original__: {
            enumerable: !1,
            value: oC
          }
        })), CC[DC] = aC, () => {
          CC[DC] = oC
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (YP = () => (new Date).getTime());
    const pP = {
      ownerDocument: function(CC) {
        return fP("Node", CC, "ownerDocument")
      },
      childNodes: function(CC) {
        return fP("Node", CC, "childNodes")
      },
      parentNode: function(CC) {
        return fP("Node", CC, "parentNode")
      },
      parentElement: function(CC) {
        return fP("Node", CC, "parentElement")
      },
      textContent: function(CC) {
        return fP("Node", CC, "textContent")
      },
      firstChild: function(CC) {
        return fP("Node", CC, "firstChild")
      },
      lastChild: function(CC) {
        return fP("Node", CC, "lastChild")
      },
      nextSibling: function(CC) {
        return fP("Node", CC, "nextSibling")
      },
      previousSibling: function(CC) {
        return fP("Node", CC, "previousSibling")
      },
      contains: function(CC, DC) {
        return gP("Node", CC, "contains")(DC)
      },
      getRootNode: function(CC) {
        return gP("Node", CC, "getRootNode")()
      },
      host: function(CC) {
        return CC && "host" in CC ? fP("ShadowRoot", CC, "host") : null
      },
      styleSheets: function(CC) {
        return CC.styleSheets
      },
      shadowRoot: function(CC) {
        return CC && "shadowRoot" in CC ? fP("Element", CC, "shadowRoot") : null
      },
      querySelector: function(CC, DC) {
        return fP("Element", CC, "querySelector")(DC)
      },
      querySelectorAll: function(CC, DC) {
        return fP("Element", CC, "querySelectorAll")(DC)
      },
      nowTimestamp: YP,
      mutationObserverCtor: zP,
      patch: NP
    };

    function CA(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const oC = {
        capture: !0,
        passive: !0
      };
      return lC.addEventListener(CC, DC, oC), () => lC.removeEventListener(CC, DC, oC)
    }
    const DA = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let lA = {
      map: {},
      getId: () => (console.error(DA), -1),
      naC: () => (console.error(DA), null),
      removeNodeFromMap() {
        console.error(DA)
      },
      has: () => (console.error(DA), !1),
      reset() {
        console.error(DA)
      }
    };

    function oA(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        oC = null,
        aC = 0;
      return function() {
        for (var PC = arguments.length, AC = new Array(PC), KC = 0; KC < PC; KC++) AC[KC] = arguments[KC];
        const LC = Date.now();
        aC || !1 !== lC.leading || (aC = LC);
        const vC = DC - (LC - aC),
          bC = this;
        vC <= 0 || vC > DC ? (oC && (clearTimeout(oC), oC = null), aC = LC, CC.apply(bC, AC)) : oC || !1 === lC.trailing || (oC = setTimeout((() => {
          aC = !1 === lC.leading ? 0 : Date.now(), oC = null, CC.apply(bC, AC)
        }), vC))
      }
    }

    function aA(CC, DC, lC, oC) {
      let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const PC = aC.Object.getOwnPropertyDescriptor(CC, DC);
      return aC.Object.defineProperty(CC, DC, oC ? lC : {
        set(CC) {
          setTimeout((() => {
            lC.set.call(this, CC)
          }), 0), PC && PC.set && PC.set.call(this, CC)
        }
      }), () => aA(CC, DC, PC || {}, !0)
    }

    function PA(CC) {
      var DC, lC, oC, aC;
      const PC = CC.document;
      return {
        left: PC.scrollingElement ? PC.scrollingElement.scrollLeft : void 0 !== CC.pageXOffset ? CC.pageXOffset : PC.documentElement.scrollLeft || (null == PC ? void 0 : PC.body) && (null == (DC = pP.parentElement(PC.body)) ? void 0 : DC.scrollLeft) || (null == (lC = null == PC ? void 0 : PC.body) ? void 0 : lC.scrollLeft) || 0,
        top: PC.scrollingElement ? PC.scrollingElement.scrollTop : void 0 !== CC.pageYOffset ? CC.pageYOffset : (null == PC ? void 0 : PC.documentElement.scrollTop) || (null == PC ? void 0 : PC.body) && (null == (oC = pP.parentElement(PC.body)) ? void 0 : oC.scrollTop) || (null == (aC = null == PC ? void 0 : PC.body) ? void 0 : aC.scrollTop) || 0
      }
    }

    function AA() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function KA() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function LA(CC) {
      if (!CC) return null;
      return CC.nodeType === CC.ELEMENT_NODE ? CC : pP.parentElement(CC)
    }

    function vA(CC, DC, lC, oC) {
      if (!CC) return !1;
      const aC = LA(CC);
      if (!aC) return !1;
      try {
        if ("string" === typeof DC) {
          if (aC.classList.contains(DC)) return !0;
          if (oC && null !== aC.closest("." + DC)) return !0
        } else if (oD(aC, DC, oC)) return !0
      } catch (PC) {}
      if (lC) {
        if (aC.matches(lC)) return !0;
        if (oC && null !== aC.closest(lC)) return !0
      }
      return !1
    }

    function bA(CC, DC) {
      return -1 !== DC.getId(CC)
    }

    function cA(CC, DC, lC) {
      return !("TITLE" !== CC.tagName || !lC.headTitleMutations) || -2 === DC.getId(CC)
    }

    function hA(CC, DC) {
      if (xC(CC)) return !1;
      const lC = DC.getId(CC);
      if (!DC.has(lC)) return !0;
      const oC = pP.parentNode(CC);
      return (!oC || oC.nodeType !== CC.DOCUMENT_NODE) && (!oC || hA(oC, DC))
    }

    function kA(CC) {
      return Boolean(CC.changedTouches)
    }

    function QA() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in CC && !CC.NodeList.prototype.forEach && (CC.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in CC && !CC.DOMTokenList.prototype.forEach && (CC.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function rA(CC) {
      const DC = {},
        lC = (CC, lC) => {
          const oC = {
            value: CC,
            parent: lC,
            children: []
          };
          return DC[CC.node.id] = oC, oC
        },
        oC = [];
      for (const aC of CC) {
        const {
          nextId: CC,
          parentId: PC
        } = aC;
        if (CC && CC in DC) {
          const PC = DC[CC];
          if (PC.parent) {
            const CC = PC.parent.children.indexOf(PC);
            PC.parent.children.splice(CC, 0, lC(aC, PC.parent))
          } else {
            const CC = oC.indexOf(PC);
            oC.splice(CC, 0, lC(aC, null))
          }
        } else if (PC in DC) {
          const CC = DC[PC];
          CC.children.push(lC(aC, CC))
        } else oC.push(lC(aC, null))
      }
      return oC
    }

    function yA(CC, DC) {
      DC(CC.value);
      for (let lC = CC.children.length - 1; lC >= 0; lC--) yA(CC.children[lC], DC)
    }

    function iA(CC, DC) {
      return Boolean("IFRAME" === CC.nodeName && DC.getMeta(CC))
    }

    function XA(CC, DC) {
      return Boolean("LINK" === CC.nodeName && CC.nodeType === CC.ELEMENT_NODE && CC.getAttribute && "stylesheet" === CC.getAttribute("rel") && DC.getMeta(CC))
    }

    function RA(CC, DC) {
      var lC, oC;
      const aC = null == (oC = null == (lC = CC.ownerDocument) ? void 0 : lC.defaultView) ? void 0 : oC.frameElement;
      if (!aC || aC === DC) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const PC = aC.getBoundingClientRect(),
        AC = RA(aC, DC),
        KC = PC.height / aC.clientHeight;
      return {
        x: PC.x * AC.relativeScale + AC.x,
        y: PC.y * AC.relativeScale + AC.y,
        relativeScale: KC,
        absoluteScale: AC.absoluteScale * KC
      }
    }

    function EA(CC) {
      return !!CC && (CC instanceof lP && "shadowRoot" in CC ? Boolean(CC.shadowRoot) : Boolean(pP.shadowRoot(CC)))
    }

    function xA(CC, DC) {
      const lC = null == CC ? void 0 : CC[DC[0]];
      return lC ? 1 === DC.length ? lC : xA(lC.cssRules, DC.slice(1)) : null
    }

    function nA(CC) {
      const DC = [...CC],
        lC = DC.pop();
      return {
        positions: DC,
        index: lC
      }
    }

    function wA(CC) {
      const DC = new Set,
        lC = [];
      for (let oC = CC.length; oC--;) {
        const aC = CC[oC];
        DC.has(aC.id) || (lC.push(aC), DC.add(aC.id))
      }
      return lC
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (lA = new Proxy(lA, {
      get: (CC, DC, lC) => ("map" === DC && console.error(DA), Reflect.get(CC, DC, lC))
    }));
    class uA {
      constructor() {
        PC(this, "id", 1), PC(this, "styleIDMap", new WeakMap), PC(this, "idStyleMap", new Map)
      }
      getId(CC) {
        return this.styleIDMap.get(CC) ?? -1
      }
      has(CC) {
        return this.styleIDMap.has(CC)
      }
      add(CC, DC) {
        if (this.has(CC)) return this.getId(CC);
        let lC;
        return lC = void 0 === DC ? this.id++ : DC, this.styleIDMap.set(CC, lC), this.idStyleMap.set(lC, CC), lC
      }
      getStyle(CC) {
        return this.idStyleMap.get(CC) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function jA(CC) {
      var DC;
      let lC = null;
      return "getRootNode" in CC && (null == (DC = pP.getRootNode(CC)) ? void 0 : DC.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && pP.host(pP.getRootNode(CC)) && (lC = pP.host(pP.getRootNode(CC))), lC
    }

    function SA(CC) {
      let DC, lC = CC;
      for (; DC = jA(lC);) lC = DC;
      return lC
    }

    function BA(CC) {
      const DC = pP.ownerDocument(CC);
      if (!DC) return !1;
      const lC = SA(CC);
      return pP.contains(DC, lC)
    }

    function sA(CC) {
      const DC = pP.ownerDocument(CC);
      return !!DC && (pP.contains(DC, CC) || BA(CC))
    }
    Symbol.toStringTag;
    var ZA = (CC => (CC[CC.DomContentLoaded = 0] = "DomContentLoaded", CC[CC.Load = 1] = "Load", CC[CC.FullSnapshot = 2] = "FullSnapshot", CC[CC.IncrementalSnapshot = 3] = "IncrementalSnapshot", CC[CC.Meta = 4] = "Meta", CC[CC.Custom = 5] = "Custom", CC[CC.Plugin = 6] = "Plugin", CC[CC.Asset = 7] = "Asset", CC))(ZA || {}),
      UA = (CC => (CC[CC.Mutation = 0] = "Mutation", CC[CC.MouseMove = 1] = "MouseMove", CC[CC.MouseInteraction = 2] = "MouseInteraction", CC[CC.Scroll = 3] = "Scroll", CC[CC.ViewportResize = 4] = "ViewportResize", CC[CC.Input = 5] = "Input", CC[CC.TouchMove = 6] = "TouchMove", CC[CC.MediaInteraction = 7] = "MediaInteraction", CC[CC.StyleSheetRule = 8] = "StyleSheetRule", CC[CC.CanvasMutation = 9] = "CanvasMutation", CC[CC.Font = 10] = "Font", CC[CC.Log = 11] = "Log", CC[CC.Drag = 12] = "Drag", CC[CC.StyleDeclaration = 13] = "StyleDeclaration", CC[CC.Selection = 14] = "Selection", CC[CC.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", CC[CC.CustomElement = 16] = "CustomElement", CC))(UA || {}),
      TA = (CC => (CC[CC.MouseUp = 0] = "MouseUp", CC[CC.MouseDown = 1] = "MouseDown", CC[CC.Click = 2] = "Click", CC[CC.ContextMenu = 3] = "ContextMenu", CC[CC.DblClick = 4] = "DblClick", CC[CC.Focus = 5] = "Focus", CC[CC.Blur = 6] = "Blur", CC[CC.TouchStart = 7] = "TouchStart", CC[CC.TouchMove_Departed = 8] = "TouchMove_Departed", CC[CC.TouchEnd = 9] = "TouchEnd", CC[CC.TouchCancel = 10] = "TouchCancel", CC))(TA || {}),
      dA = (CC => (CC[CC.Mouse = 0] = "Mouse", CC[CC.Pen = 1] = "Pen", CC[CC.Touch = 2] = "Touch", CC))(dA || {}),
      MA = (CC => (CC[CC["2D"] = 0] = "2D", CC[CC.WebGL = 1] = "WebGL", CC[CC.WebGL2 = 2] = "WebGL2", CC))(MA || {}),
      IA = (CC => (CC[CC.Play = 0] = "Play", CC[CC.Pause = 1] = "Pause", CC[CC.Seeked = 2] = "Seeked", CC[CC.VolumeChange = 3] = "VolumeChange", CC[CC.RateChange = 4] = "RateChange", CC))(IA || {}),
      eA = (CC => (CC.Start = "start", CC.Pause = "pause", CC.Resume = "resume", CC.Resize = "resize", CC.Finish = "finish", CC.FullsnapshotRebuilded = "fullsnapshot-rebuilded", CC.LoadStylesheetStart = "load-stylesheet-start", CC.LoadStylesheetEnd = "load-stylesheet-end", CC.SkipStart = "skip-start", CC.SkipEnd = "skip-end", CC.MouseInteraction = "mouse-interaction", CC.EventCast = "event-cast", CC.CustomEvent = "custom-event", CC.Flush = "flush", CC.StateChange = "state-change", CC.PlayBack = "play-back", CC.Destroy = "destroy", CC))(eA || {}),
      qA = (CC => (CC[CC.Document = 0] = "Document", CC[CC.DocumentType = 1] = "DocumentType", CC[CC.Element = 2] = "Element", CC[CC.Text = 3] = "Text", CC[CC.CDATA = 4] = "CDATA", CC[CC.Comment = 5] = "Comment", CC))(qA || {});
    const tA = (CC, DC) => `${CC}@${DC}`;
    class FA {
      constructor() {
        PC(this, "frozen", !1), PC(this, "locked", !1), PC(this, "texts", []), PC(this, "attributes", []), PC(this, "attributeMap", new WeakMap), PC(this, "removes", []), PC(this, "mapRemoves", []), PC(this, "movedMap", {}), PC(this, "addedSet", new Set), PC(this, "movedSet", new Set), PC(this, "droppedSet", new Set), PC(this, "removesSubTreeCache", new Set), PC(this, "mutationCb"), PC(this, "blockClass"), PC(this, "blockSelector"), PC(this, "maskTextClass"), PC(this, "maskTextSelector"), PC(this, "inlineStylesheet"), PC(this, "maskInputOptions"), PC(this, "maskTextFn"), PC(this, "maskInputFn"), PC(this, "keepIframeSrcFn"), PC(this, "recordCanvas"), PC(this, "inlineImages"), PC(this, "slimDOMOptions"), PC(this, "dataURLOptions"), PC(this, "doc"), PC(this, "mirror"), PC(this, "iframeManager"), PC(this, "stylesheetManager"), PC(this, "shadowDomManager"), PC(this, "canvasManager"), PC(this, "processedNodeManager"), PC(this, "unattachedDoc"), PC(this, "processMutations", (CC => {
          CC.forEach(this.processMutation), this.emit()
        })), PC(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const CC = [],
            DC = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const cC of this.movedSet) {
            const CC = pP.parentNode(cC);
            this.removesSubTreeCache.has(CC) && !this.movedSet.has(CC) || this.addedSet.add(cC)
          }
          let lC = null,
            oC = null,
            aC = -1,
            PC = null,
            AC = !1;
          const KC = new Set,
            LC = this.addedSet.values();
          let vC = LC.next();
          for (; this.addedSet.size;) {
            if (null !== lC && this.addedSet.has(pP.previousSibling(lC))) PC = lC, lC = pP.previousSibling(lC);
            else {
              for (this.addedSet.has(vC.value) || (vC = LC.next()), lC = vC.value; oC = pP.parentNode(lC), this.addedSet.has(oC);) lC = oC;
              if (KC.has(oC)) oC = null;
              else if (oC) {
                if (sA(oC) ? (AC = OA(this.droppedSet, oC) || this.removesSubTreeCache.has(oC), AC && OA(this.movedSet, lC) && (AC = !1)) : AC = !0, this.addedSet.has(pP.lastChild(oC))) lC = pP.lastChild(oC), PC = null;
                else
                  for (; PC = pP.nextSibling(lC), this.addedSet.has(PC);) lC = PC;
                if (aC = xC(oC) ? this.mirror.getId(jA(lC)) : this.mirror.getId(oC), -1 === aC && oC.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const CC = pP.host(oC);
                  aC = this.mirror.getId(CC)
                }
              }
            }
            if (this.addedSet.delete(lC), !oC || -1 === aC) {
              KC.add(lC);
              continue
            }
            if (AC) {
              this.droppedSet.add(lC);
              continue
            }
            let bC = !1;
            if (lC.nodeType === Node.TEXT_NODE) {
              const CC = oC.tagName;
              if ("TEXTAREA" === CC) continue;
              "STYLE" === CC && DC.has(aC) && (bC = !0)
            }
            let cC = PC ? this.mirror.getId(PC) : null;
            for (; - 2 === cC;) PC = PC && pP.nextSibling(PC), cC = PC && this.mirror.getId(PC);
            if (-1 === cC) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", PC), lC = null;
              continue
            }
            const hC = LD(lC, {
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
              onSerialize: CC => {
                iA(CC, this.mirror) && this.iframeManager.addIframe(CC), XA(CC, this.mirror) && this.stylesheetManager.trackLinkElement(CC), EA(lC) && this.shadowDomManager.addShadowRoot(pP.shadowRoot(lC), this.doc)
              },
              onIframeLoad: (CC, DC) => {
                this.iframeManager.attachIframe(CC, DC), this.shadowDomManager.observeAttachShadow(CC)
              },
              onStylesheetLoad: (CC, DC) => {
                this.stylesheetManager.attachLinkElement(CC, DC)
              },
              cssCaptured: bC
            });
            hC && (CC.push({
              parentId: aC,
              nextId: cC,
              node: hC
            }), DC.add(hC.id))
          }
          const bC = {
            texts: this.texts.map((CC => {
              const DC = CC.node,
                lC = pP.parentNode(DC);
              return lC && "TEXTAREA" === lC.tagName && this.genTextAreaValueMutation(lC), {
                id: this.mirror.getId(DC),
                value: CC.value
              }
            })).filter((CC => !DC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
            attributes: this.attributes.map((CC => {
              const {
                attributes: DC
              } = CC;
              if ("string" === typeof DC.style) {
                const lC = JSON.stringify(CC.styleDiff),
                  oC = JSON.stringify(CC._unchangedStyles);
                lC.length < DC.style.length && (lC + oC).split("var(").length === DC.style.split("var(").length && (DC.style = CC.styleDiff)
              }
              return {
                id: this.mirror.getId(CC.node),
                attributes: DC
              }
            })).filter((CC => !DC.has(CC.id))).filter((CC => this.mirror.has(CC.id))),
            removes: this.removes,
            adds: CC
          };
          (bC.texts.length || bC.attributes.length || bC.removes.length || bC.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(bC))
        })), PC(this, "genTextAreaValueMutation", (CC => {
          let DC = this.attributeMap.get(CC);
          DC || (DC = {
            node: CC,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(DC), this.attributeMap.set(CC, DC));
          const lC = Array.from(pP.childNodes(CC), (CC => pP.textContent(CC) || "")).join("");
          DC.attributes.value = BC({
            element: CC,
            maskInputOptions: this.maskInputOptions,
            tagName: CC.tagName,
            type: UC(CC),
            value: lC,
            maskInputFn: this.maskInputFn
          })
        })), PC(this, "processMutation", (CC => {
          if (!cA(CC.target, this.mirror, this.slimDOMOptions)) switch (CC.type) {
            case "characterData": {
              const DC = pP.textContent(CC.target);
              vA(CC.target, this.blockClass, this.blockSelector, !1) || DC === CC.oldValue || this.texts.push({
                value: aD(CC.target, this.maskTextClass, this.maskTextSelector, !0) && DC ? this.maskTextFn ? this.maskTextFn(DC, LA(CC.target)) : DC.replace(/[\S]/g, "*") : DC,
                node: CC.target
              });
              break
            }
            case "attributes": {
              const lC = CC.target,
                oC = sC(lC.tagName);
              let aC = CC.attributeName,
                PC = CC.target.getAttribute(aC);
              if ("value" === aC) {
                const CC = UC(lC);
                PC = BC({
                  element: lC,
                  maskInputOptions: this.maskInputOptions,
                  tagName: lC.tagName,
                  type: CC,
                  value: PC,
                  maskInputFn: this.maskInputFn
                })
              }
              if (vA(CC.target, this.blockClass, this.blockSelector, !1) || PC === CC.oldValue) return;
              let AC = this.attributeMap.get(CC.target);
              if ("iframe" === oC && "src" === aC && !this.keepIframeSrcFn(PC)) {
                if (lC.contentDocument) return;
                aC = "rr_src"
              }
              if (AC || (AC = {
                  node: CC.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(AC), this.attributeMap.set(CC.target, AC)), "type" === aC && "input" === oC && "password" === (CC.oldValue || "").toLowerCase() && lC.setAttribute("data-rr-is-password", "true"), !lD(oC, aC))
                if (AC.attributes[aC] = DD(this.doc, oC, sC(aC), PC), "style" === aC) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (DC) {
                    this.unattachedDoc = this.doc
                  }
                  const oC = this.unattachedDoc.createElement("span");
                  CC.oldValue && oC.setAttribute("style", CC.oldValue);
                  for (const CC of Array.from(lC.style)) {
                    const DC = lC.style.getPropertyValue(CC),
                      aC = lC.style.getPropertyPriority(CC);
                    DC !== oC.style.getPropertyValue(CC) || aC !== oC.style.getPropertyPriority(CC) ? AC.styleDiff[CC] = "" === aC ? DC : [DC, aC] : AC._unchangedStyles[CC] = [DC, aC]
                  }
                  for (const CC of Array.from(oC.style)) "" === lC.style.getPropertyValue(CC) && (AC.styleDiff[CC] = !1)
                } else "open" === aC && "DIALOG" === lC.tagName && (lC.matches("dialog:modal") ? AC.attributes.rr_open_mode = "modal" : AC.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (vA(CC.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === CC.target.tagName) return void this.genTextAreaValueMutation(CC.target);
              CC.addedNodes.forEach((DC => this.genAdds(DC, CC.target))), CC.removedNodes.forEach((DC => {
                const lC = this.mirror.getId(DC),
                  oC = xC(CC.target) ? this.mirror.getId(pP.host(CC.target)) : this.mirror.getId(CC.target);
                vA(CC.target, this.blockClass, this.blockSelector, !1) || cA(DC, this.mirror, this.slimDOMOptions) || !bA(DC, this.mirror) || (this.addedSet.has(DC) ? (JA(this.addedSet, DC), this.droppedSet.add(DC)) : this.addedSet.has(CC.target) && -1 === lC || hA(CC.target, this.mirror) || (this.movedSet.has(DC) && this.movedMap[tA(lC, oC)] ? JA(this.movedSet, DC) : (this.removes.push({
                  parentId: oC,
                  id: lC,
                  isShadow: !(!xC(CC.target) || !nC(CC.target)) || void 0
                }), function(CC, DC) {
                  const lC = [CC];
                  for (; lC.length;) {
                    const CC = lC.pop();
                    DC.has(CC) || (DC.add(CC), pP.childNodes(CC).forEach((CC => lC.push(CC))))
                  }
                }(DC, this.removesSubTreeCache))), this.mapRemoves.push(DC))
              }))
          }
        })), PC(this, "genAdds", ((CC, DC) => {
          if (!this.processedNodeManager.inOtherBuffer(CC, this) && !this.addedSet.has(CC) && !this.movedSet.has(CC)) {
            if (this.mirror.hasNode(CC)) {
              if (cA(CC, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(CC);
              let lC = null;
              DC && this.mirror.hasNode(DC) && (lC = this.mirror.getId(DC)), lC && -1 !== lC && (this.movedMap[tA(this.mirror.getId(CC), lC)] = !0)
            } else this.addedSet.add(CC), this.droppedSet.delete(CC);
            vA(CC, this.blockClass, this.blockSelector, !1) || (pP.childNodes(CC).forEach((CC => this.genAdds(CC))), EA(CC) && pP.childNodes(pP.shadowRoot(CC)).forEach((DC => {
              this.processedNodeManager.add(DC, this), this.genAdds(DC, CC)
            })))
          }
        }))
      }
      init(CC) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((DC => {
          this[DC] = CC[DC]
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

    function JA(CC, DC) {
      CC.delete(DC), pP.childNodes(DC).forEach((DC => JA(CC, DC)))
    }

    function OA(CC, DC) {
      return 0 !== CC.size && VA(CC, DC)
    }

    function VA(CC, DC) {
      if (CC.has(DC)) return !0;
      const lC = pP.parentNode(DC);
      return !!lC && VA(CC, lC)
    }
    let HA;
    const WA = CC => {
        if (!HA) return CC;
        return function() {
          try {
            return CC(...arguments)
          } catch (DC) {
            if (HA && !0 === HA(DC)) return;
            throw DC
          }
        }
      },
      mA = [];

    function fA(CC) {
      try {
        if ("composedPath" in CC) {
          const DC = CC.composedPath();
          if (DC.length) return DC[0]
        } else if ("path" in CC && CC.path.length) return CC.path[0]
      } catch {}
      return CC && CC.target
    }

    function GA(CC, DC) {
      const lC = new FA;
      mA.push(lC), lC.init(CC);
      const [oC, aC] = zP(), PC = new oC(WA(lC.processMutations.bind(lC)));
      return PC.observe(DC, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [PC, aC]
    }

    function gA(CC) {
      let {
        mouseInteractionCb: DC,
        doc: lC,
        mirror: oC,
        blockClass: aC,
        blockSelector: PC,
        sampling: AC
      } = CC;
      if (!1 === AC.mouseInteraction) return () => {};
      const KC = !0 === AC.mouseInteraction || void 0 === AC.mouseInteraction ? {} : AC.mouseInteraction,
        LC = [];
      let vC = null;
      return Object.keys(TA).filter((CC => Number.isNaN(Number(CC)) && !CC.endsWith("_Departed") && !1 !== KC[CC])).forEach((CC => {
        let AC = sC(CC);
        const KC = (CC => lC => {
          const AC = fA(lC);
          if (vA(AC, aC, PC, !0)) return;
          let KC = null,
            LC = CC;
          if ("pointerType" in lC) {
            switch (lC.pointerType) {
              case "mouse":
                KC = dA.Mouse;
                break;
              case "touch":
                KC = dA.Touch;
                break;
              case "pen":
                KC = dA.Pen
            }
            KC === dA.Touch ? TA[CC] === TA.MouseDown ? LC = "TouchStart" : TA[CC] === TA.MouseUp && (LC = "TouchEnd") : dA.Pen
          } else kA(lC) && (KC = dA.Touch);
          null !== KC ? (vC = KC, (LC.startsWith("Touch") && KC === dA.Touch || LC.startsWith("Mouse") && KC === dA.Mouse) && (KC = null)) : TA[CC] === TA.Click && (KC = vC, vC = null);
          const bC = kA(lC) ? lC.changedTouches[0] : lC;
          if (!bC) return;
          const cC = oC.getId(AC),
            {
              clientX: hC,
              clientY: kC
            } = bC;
          WA(DC)({
            type: TA[LC],
            id: cC,
            x: hC,
            y: kC,
            ...null !== KC && {
              pointerType: KC
            }
          })
        })(CC);
        if (window.PointerEvent) switch (TA[CC]) {
          case TA.MouseDown:
          case TA.MouseUp:
            AC = AC.replace("mouse", "pointer");
            break;
          case TA.TouchStart:
          case TA.TouchEnd:
            return
        }
        LC.push(CA(AC, KC, lC))
      })), WA((() => {
        LC.forEach((CC => CC()))
      }))
    }

    function zA(CC) {
      let {
        scrollCb: DC,
        doc: lC,
        mirror: oC,
        blockClass: aC,
        blockSelector: PC,
        sampling: AC
      } = CC;
      const KC = WA(oA(WA((CC => {
        const AC = fA(CC);
        if (!AC || vA(AC, aC, PC, !0)) return;
        const KC = oC.getId(AC);
        if (AC === lC && lC.defaultView) {
          const CC = PA(lC.defaultView);
          DC({
            id: KC,
            x: CC.left,
            y: CC.top
          })
        } else DC({
          id: KC,
          x: AC.scrollLeft,
          y: AC.scrollTop
        })
      })), AC.scroll || 100));
      return CA("scroll", KC, lC)
    }
    const YA = ["INPUT", "TEXTAREA", "SELECT"],
      NA = new WeakMap;

    function pA(CC) {
      return function CC(DC, lC) {
        if (oK("CSSGroupingRule") && DC.parentRule instanceof CSSGroupingRule || oK("CSSMediaRule") && DC.parentRule instanceof CSSMediaRule || oK("CSSSupportsRule") && DC.parentRule instanceof CSSSupportsRule || oK("CSSConditionRule") && DC.parentRule instanceof CSSConditionRule) {
          const oC = Array.from(DC.parentRule.cssRules).indexOf(DC);
          return lC.unshift(oC), CC(DC.parentRule, lC)
        }
        if (DC.parentStyleSheet) {
          const CC = Array.from(DC.parentStyleSheet.cssRules).indexOf(DC);
          lC.unshift(CC)
        }
        return lC
      }(CC, [])
    }

    function CK(CC, DC, lC) {
      let oC, aC;
      return CC ? (CC.ownerNode ? oC = DC.getId(CC.ownerNode) : aC = lC.getId(CC), {
        styleId: aC,
        id: oC
      }) : {}
    }

    function DK(CC, DC) {
      let {
        mirror: lC,
        stylesheetManager: oC
      } = CC;
      var aC, PC, AC;
      let KC = null;
      KC = "#document" === DC.nodeName ? lC.getId(DC) : lC.getId(pP.host(DC));
      const LC = "#document" === DC.nodeName ? null == (aC = DC.defaultView) ? void 0 : aC.Document : null == (AC = null == (PC = DC.ownerDocument) ? void 0 : PC.defaultView) ? void 0 : AC.ShadowRoot,
        vC = (null == LC ? void 0 : LC.prototype) ? Object.getOwnPropertyDescriptor(null == LC ? void 0 : LC.prototype, "adoptedStyleSheets") : void 0;
      return null !== KC && -1 !== KC && LC && vC ? (Object.defineProperty(DC, "adoptedStyleSheets", {
        configurable: vC.configurable,
        enumerable: vC.enumerable,
        get() {
          var CC;
          return null == (CC = vC.get) ? void 0 : CC.call(this)
        },
        set(CC) {
          var DC;
          const lC = null == (DC = vC.set) ? void 0 : DC.call(this, CC);
          if (null !== KC && -1 !== KC) try {
            oC.adoptStyleSheets(CC, KC)
          } catch (aC) {}
          return lC
        }
      }), WA((() => {
        Object.defineProperty(DC, "adoptedStyleSheets", {
          configurable: vC.configurable,
          enumerable: vC.enumerable,
          get: vC.get,
          set: vC.set
        })
      }))) : () => {}
    }

    function lK(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const lC = CC.doc.defaultView;
      if (!lC) return () => {};
      let oC;
      ! function(CC, DC) {
        const {
          mutationCb: lC,
          mousemoveCb: oC,
          mouseInteractionCb: aC,
          scrollCb: PC,
          viewportResizeCb: AC,
          inputCb: KC,
          mediaInteractionCb: LC,
          styleSheetRuleCb: vC,
          styleDeclarationCb: bC,
          canvasMutationCb: cC,
          fontCb: hC,
          selectionCb: kC,
          customElementCb: QC
        } = CC;
        CC.mutationCb = function() {
          DC.mutation && DC.mutation(...arguments), lC(...arguments)
        }, CC.mousemoveCb = function() {
          DC.mousemove && DC.mousemove(...arguments), oC(...arguments)
        }, CC.mouseInteractionCb = function() {
          DC.mouseInteraction && DC.mouseInteraction(...arguments), aC(...arguments)
        }, CC.scrollCb = function() {
          DC.scroll && DC.scroll(...arguments), PC(...arguments)
        }, CC.viewportResizeCb = function() {
          DC.viewportResize && DC.viewportResize(...arguments), AC(...arguments)
        }, CC.inputCb = function() {
          DC.input && DC.input(...arguments), KC(...arguments)
        }, CC.mediaInteractionCb = function() {
          DC.mediaInteaction && DC.mediaInteaction(...arguments), LC(...arguments)
        }, CC.styleSheetRuleCb = function() {
          DC.styleSheetRule && DC.styleSheetRule(...arguments), vC(...arguments)
        }, CC.styleDeclarationCb = function() {
          DC.styleDeclaration && DC.styleDeclaration(...arguments), bC(...arguments)
        }, CC.canvasMutationCb = function() {
          DC.canvasMutation && DC.canvasMutation(...arguments), cC(...arguments)
        }, CC.fontCb = function() {
          DC.font && DC.font(...arguments), hC(...arguments)
        }, CC.selectionCb = function() {
          DC.selection && DC.selection(...arguments), kC(...arguments)
        }, CC.customElementCb = function() {
          DC.customElement && DC.customElement(...arguments), QC(...arguments)
        }
      }(CC, DC);
      let aC = () => {};
      CC.recordDOM && ([oC, aC] = GA(CC, CC.doc));
      const PC = function(CC) {
          let {
            mousemoveCb: DC,
            sampling: lC,
            doc: oC,
            mirror: aC
          } = CC;
          if (!1 === lC.mousemove) return () => {};
          const PC = "number" === typeof lC.mousemove ? lC.mousemove : 50,
            AC = "number" === typeof lC.mousemoveCallback ? lC.mousemoveCallback : 500;
          let KC, LC = [];
          const vC = oA(WA((CC => {
              const lC = Date.now() - KC;
              DC(LC.map((CC => (CC.timeOffset -= lC, CC))), CC), LC = [], KC = null
            })), AC),
            bC = WA(oA(WA((CC => {
              const DC = fA(CC),
                {
                  clientX: lC,
                  clientY: oC
                } = kA(CC) ? CC.changedTouches[0] : CC;
              KC || (KC = YP()), LC.push({
                x: lC,
                y: oC,
                id: aC.getId(DC),
                timeOffset: YP() - KC
              }), vC("undefined" !== typeof DragEvent && CC instanceof DragEvent ? UA.Drag : CC instanceof MouseEvent ? UA.MouseMove : UA.TouchMove)
            })), PC, {
              trailing: !1
            })),
            cC = [CA("mousemove", bC, oC), CA("touchmove", bC, oC), CA("drag", bC, oC)];
          return WA((() => {
            cC.forEach((CC => CC()))
          }))
        }(CC),
        AC = gA(CC),
        KC = zA(CC),
        LC = function(CC, DC) {
          let {
            viewportResizeCb: lC
          } = CC, {
            win: oC
          } = DC, aC = -1, PC = -1;
          return CA("resize", WA(oA(WA((() => {
            const CC = AA(),
              DC = KA();
            aC === CC && PC === DC || (lC({
              width: Number(DC),
              height: Number(CC)
            }), aC = CC, PC = DC)
          })), 200)), oC)
        }(CC, {
          win: lC
        }),
        vC = function(CC) {
          let {
            inputCb: DC,
            doc: lC,
            mirror: oC,
            blockClass: aC,
            blockSelector: PC,
            ignoreClass: AC,
            ignoreSelector: KC,
            maskInputOptions: LC,
            maskInputFn: vC,
            sampling: bC,
            userTriggeredOnInput: cC
          } = CC;

          function hC(CC) {
            let DC = fA(CC);
            const oC = CC.isTrusted,
              bC = DC && DC.tagName;
            if (DC && "OPTION" === bC && (DC = pP.parentElement(DC)), !DC || !bC || YA.indexOf(bC) < 0 || vA(DC, aC, PC, !0)) return;
            if (DC.classList.contains(AC) || KC && DC.matches(KC)) return;
            let hC = DC.value,
              QC = !1;
            const rC = UC(DC) || "";
            "radio" === rC || "checkbox" === rC ? QC = DC.checked : (LC[bC.toLowerCase()] || LC[rC]) && (hC = BC({
              element: DC,
              maskInputOptions: LC,
              tagName: bC,
              type: rC,
              value: hC,
              maskInputFn: vC
            })), kC(DC, cC ? {
              text: hC,
              isChecked: QC,
              userTriggered: oC
            } : {
              text: hC,
              isChecked: QC
            });
            const yC = DC.name;
            "radio" === rC && yC && QC && lC.querySelectorAll(`input[type="radio"][name="${yC}"]`).forEach((CC => {
              if (CC !== DC) {
                const DC = CC.value;
                kC(CC, cC ? {
                  text: DC,
                  isChecked: !QC,
                  userTriggered: !1
                } : {
                  text: DC,
                  isChecked: !QC
                })
              }
            }))
          }

          function kC(CC, lC) {
            const aC = NA.get(CC);
            if (!aC || aC.text !== lC.text || aC.isChecked !== lC.isChecked) {
              NA.set(CC, lC);
              const aC = oC.getId(CC);
              WA(DC)({
                ...lC,
                id: aC
              })
            }
          }
          const QC = ("last" === bC.input ? ["change"] : ["input", "change"]).map((CC => CA(CC, WA(hC), lC))),
            rC = lC.defaultView;
          if (!rC) return () => {
            QC.forEach((CC => CC()))
          };
          const yC = rC.Object.getOwnPropertyDescriptor(rC.HTMLInputElement.prototype, "value"),
            iC = [
              [rC.HTMLInputElement.prototype, "value"],
              [rC.HTMLInputElement.prototype, "checked"],
              [rC.HTMLSelectElement.prototype, "value"],
              [rC.HTMLTextAreaElement.prototype, "value"],
              [rC.HTMLSelectElement.prototype, "selectedIndex"],
              [rC.HTMLOptionElement.prototype, "selected"]
            ];
          return yC && yC.set && QC.push(...iC.map((CC => aA(CC[0], CC[1], {
            set() {
              WA(hC)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, rC)))), WA((() => {
            QC.forEach((CC => CC()))
          }))
        }(CC),
        bC = function(CC) {
          let {
            mediaInteractionCb: DC,
            blockClass: lC,
            blockSelector: oC,
            mirror: aC,
            sampling: PC,
            doc: AC
          } = CC;
          const KC = WA((CC => oA(WA((PC => {
              const AC = fA(PC);
              if (!AC || vA(AC, lC, oC, !0)) return;
              const {
                currentTime: KC,
                volume: LC,
                muted: vC,
                playbackRate: bC,
                loop: cC
              } = AC;
              DC({
                type: CC,
                id: aC.getId(AC),
                currentTime: KC,
                volume: LC,
                muted: vC,
                playbackRate: bC,
                loop: cC
              })
            })), PC.media || 500))),
            LC = [CA("play", KC(IA.Play), AC), CA("pause", KC(IA.Pause), AC), CA("seeked", KC(IA.Seeked), AC), CA("volumechange", KC(IA.VolumeChange), AC), CA("ratechange", KC(IA.RateChange), AC)];
          return WA((() => {
            LC.forEach((CC => CC()))
          }))
        }(CC);
      let cC = () => {},
        hC = () => {},
        kC = () => {},
        QC = () => {};
      CC.recordDOM && (cC = function(CC, DC) {
        let {
          styleSheetRuleCb: lC,
          mirror: oC,
          stylesheetManager: aC
        } = CC, {
          win: PC
        } = DC;
        if (!PC.CSSStyleSheet || !PC.CSSStyleSheet.prototype) return () => {};
        const AC = PC.CSSStyleSheet.prototype.insertRule;
        PC.CSSStyleSheet.prototype.insertRule = new Proxy(AC, {
          apply: WA(((CC, DC, PC) => {
            const [AC, KC] = PC, {
              id: LC,
              styleId: vC
            } = CK(DC, oC, aC.styleMirror);
            return (LC && -1 !== LC || vC && -1 !== vC) && lC({
              id: LC,
              styleId: vC,
              adds: [{
                rule: AC,
                index: KC
              }]
            }), CC.apply(DC, PC)
          }))
        }), PC.CSSStyleSheet.prototype.addRule = function(CC, DC) {
          let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const oC = `${CC} { ${DC} }`;
          return PC.CSSStyleSheet.prototype.insertRule.apply(this, [oC, lC])
        };
        const KC = PC.CSSStyleSheet.prototype.deleteRule;
        let LC, vC;
        PC.CSSStyleSheet.prototype.deleteRule = new Proxy(KC, {
          apply: WA(((CC, DC, PC) => {
            const [AC] = PC, {
              id: KC,
              styleId: LC
            } = CK(DC, oC, aC.styleMirror);
            return (KC && -1 !== KC || LC && -1 !== LC) && lC({
              id: KC,
              styleId: LC,
              removes: [{
                index: AC
              }]
            }), CC.apply(DC, PC)
          }))
        }), PC.CSSStyleSheet.prototype.removeRule = function(CC) {
          return PC.CSSStyleSheet.prototype.deleteRule.apply(this, [CC])
        }, PC.CSSStyleSheet.prototype.replace && (LC = PC.CSSStyleSheet.prototype.replace, PC.CSSStyleSheet.prototype.replace = new Proxy(LC, {
          apply: WA(((CC, DC, PC) => {
            const [AC] = PC, {
              id: KC,
              styleId: LC
            } = CK(DC, oC, aC.styleMirror);
            return (KC && -1 !== KC || LC && -1 !== LC) && lC({
              id: KC,
              styleId: LC,
              replace: AC
            }), CC.apply(DC, PC)
          }))
        })), PC.CSSStyleSheet.prototype.replaceSync && (vC = PC.CSSStyleSheet.prototype.replaceSync, PC.CSSStyleSheet.prototype.replaceSync = new Proxy(vC, {
          apply: WA(((CC, DC, PC) => {
            const [AC] = PC, {
              id: KC,
              styleId: LC
            } = CK(DC, oC, aC.styleMirror);
            return (KC && -1 !== KC || LC && -1 !== LC) && lC({
              id: KC,
              styleId: LC,
              replaceSync: AC
            }), CC.apply(DC, PC)
          }))
        }));
        const bC = {};
        aK("CSSGroupingRule") ? bC.CSSGroupingRule = PC.CSSGroupingRule : (aK("CSSMediaRule") && (bC.CSSMediaRule = PC.CSSMediaRule), aK("CSSConditionRule") && (bC.CSSConditionRule = PC.CSSConditionRule), aK("CSSSupportsRule") && (bC.CSSSupportsRule = PC.CSSSupportsRule));
        const cC = {};
        return Object.entries(bC).forEach((CC => {
          let [DC, PC] = CC;
          cC[DC] = {
            insertRule: PC.prototype.insertRule,
            deleteRule: PC.prototype.deleteRule
          }, PC.prototype.insertRule = new Proxy(cC[DC].insertRule, {
            apply: WA(((CC, DC, PC) => {
              const [AC, KC] = PC, {
                id: LC,
                styleId: vC
              } = CK(DC.parentStyleSheet, oC, aC.styleMirror);
              return (LC && -1 !== LC || vC && -1 !== vC) && lC({
                id: LC,
                styleId: vC,
                adds: [{
                  rule: AC,
                  index: [...pA(DC), KC || 0]
                }]
              }), CC.apply(DC, PC)
            }))
          }), PC.prototype.deleteRule = new Proxy(cC[DC].deleteRule, {
            apply: WA(((CC, DC, PC) => {
              const [AC] = PC, {
                id: KC,
                styleId: LC
              } = CK(DC.parentStyleSheet, oC, aC.styleMirror);
              return (KC && -1 !== KC || LC && -1 !== LC) && lC({
                id: KC,
                styleId: LC,
                removes: [{
                  index: [...pA(DC), AC]
                }]
              }), CC.apply(DC, PC)
            }))
          })
        })), WA((() => {
          PC.CSSStyleSheet.prototype.insertRule = AC, PC.CSSStyleSheet.prototype.deleteRule = KC, LC && (PC.CSSStyleSheet.prototype.replace = LC), vC && (PC.CSSStyleSheet.prototype.replaceSync = vC), Object.entries(bC).forEach((CC => {
            let [DC, lC] = CC;
            lC.prototype.insertRule = cC[DC].insertRule, lC.prototype.deleteRule = cC[DC].deleteRule
          }))
        }))
      }(CC, {
        win: lC
      }), hC = DK(CC, CC.doc), kC = function(CC, DC) {
        let {
          styleDeclarationCb: lC,
          mirror: oC,
          ignoreCSSAttributes: aC,
          stylesheetManager: PC
        } = CC, {
          win: AC
        } = DC;
        const KC = AC.CSSStyleDeclaration.prototype.setProperty;
        AC.CSSStyleDeclaration.prototype.setProperty = new Proxy(KC, {
          apply: WA(((CC, DC, AC) => {
            var LC;
            const [vC, bC, cC] = AC;
            if (aC.has(vC)) return KC.apply(DC, [vC, bC, cC]);
            const {
              id: hC,
              styleId: kC
            } = CK(null == (LC = DC.parentRule) ? void 0 : LC.parentStyleSheet, oC, PC.styleMirror);
            return (hC && -1 !== hC || kC && -1 !== kC) && lC({
              id: hC,
              styleId: kC,
              set: {
                property: vC,
                value: bC,
                priority: cC
              },
              index: pA(DC.parentRule)
            }), CC.apply(DC, AC)
          }))
        });
        const LC = AC.CSSStyleDeclaration.prototype.removeProperty;
        return AC.CSSStyleDeclaration.prototype.removeProperty = new Proxy(LC, {
          apply: WA(((CC, DC, AC) => {
            var KC;
            const [vC] = AC;
            if (aC.has(vC)) return LC.apply(DC, [vC]);
            const {
              id: bC,
              styleId: cC
            } = CK(null == (KC = DC.parentRule) ? void 0 : KC.parentStyleSheet, oC, PC.styleMirror);
            return (bC && -1 !== bC || cC && -1 !== cC) && lC({
              id: bC,
              styleId: cC,
              remove: {
                property: vC
              },
              index: pA(DC.parentRule)
            }), CC.apply(DC, AC)
          }))
        }), WA((() => {
          AC.CSSStyleDeclaration.prototype.setProperty = KC, AC.CSSStyleDeclaration.prototype.removeProperty = LC
        }))
      }(CC, {
        win: lC
      }), CC.collectFonts && (QC = function(CC) {
        let {
          fontCb: DC,
          doc: lC
        } = CC;
        const oC = lC.defaultView;
        if (!oC) return () => {};
        const aC = [],
          PC = new WeakMap,
          AC = oC.FontFace;
        oC.FontFace = function(CC, DC, lC) {
          const oC = new AC(CC, DC, lC);
          return PC.set(oC, {
            family: CC,
            buffer: "string" !== typeof DC,
            descriptors: lC,
            fontSource: "string" === typeof DC ? DC : JSON.stringify(Array.from(new Uint8Array(DC)))
          }), oC
        };
        const KC = NP(lC.fonts, "add", (function(CC) {
          return function(lC) {
            return setTimeout(WA((() => {
              const CC = PC.get(lC);
              CC && (DC(CC), PC.delete(lC))
            })), 0), CC.apply(this, [lC])
          }
        }));
        return aC.push((() => {
          oC.FontFace = AC
        })), aC.push(KC), WA((() => {
          aC.forEach((CC => CC()))
        }))
      }(CC)));
      const rC = function(CC) {
          const {
            doc: DC,
            mirror: lC,
            blockClass: oC,
            blockSelector: aC,
            selectionCb: PC
          } = CC;
          let AC = !0;
          const KC = WA((() => {
            const CC = DC.getSelection();
            if (!CC || AC && (null == CC ? void 0 : CC.isCollapsed)) return;
            AC = CC.isCollapsed || !1;
            const KC = [],
              LC = CC.rangeCount || 0;
            for (let DC = 0; DC < LC; DC++) {
              const PC = CC.getRangeAt(DC),
                {
                  startContainer: AC,
                  startOffset: LC,
                  endContainer: vC,
                  endOffset: bC
                } = PC;
              vA(AC, oC, aC, !0) || vA(vC, oC, aC, !0) || KC.push({
                start: lC.getId(AC),
                startOffset: LC,
                end: lC.getId(vC),
                endOffset: bC
              })
            }
            PC({
              Ey: KC
            })
          }));
          return KC(), CA("selectionchange", KC)
        }(CC),
        yC = function(CC) {
          let {
            doc: DC,
            customElementCb: lC
          } = CC;
          const oC = DC.defaultView;
          return oC && oC.customElements ? NP(oC.customElements, "define", (function(CC) {
            return function(DC, oC, aC) {
              try {
                lC({
                  define: {
                    name: DC
                  }
                })
              } catch (PC) {
                console.warn(`Custom element callback failed for ${DC}`)
              }
              return CC.apply(this, [DC, oC, aC])
            }
          })) : () => {}
        }(CC),
        iC = [];
      for (const XC of CC.plugins) iC.push(XC.observer(XC.callback, lC, XC.options));
      return WA((() => {
        mA.forEach((CC => CC.reset())), null == oC || oC.disconnect(), aC(), PC(), AC(), KC(), LC(), vC(), bC(), cC(), hC(), kC(), QC(), rC(), yC(), iC.forEach((CC => CC()))
      }))
    }

    function oK(CC) {
      return "undefined" !== typeof window[CC]
    }

    function aK(CC) {
      return Boolean("undefined" !== typeof window[CC] && window[CC].prototype && "insertRule" in window[CC].prototype && "deleteRule" in window[CC].prototype)
    }
    class PK {
      constructor(CC) {
        PC(this, "iframeIdToRemoteIdMap", new WeakMap), PC(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = CC
      }
      getId(CC, DC, lC, oC) {
        const aC = lC || this.getIdToRemoteIdMap(CC),
          PC = oC || this.getRemoteIdToIdMap(CC);
        let AC = aC.get(DC);
        return AC || (AC = this.generateIdFn(), aC.set(DC, AC), PC.set(AC, DC)), AC
      }
      getIds(CC, DC) {
        const lC = this.getIdToRemoteIdMap(CC),
          oC = this.getRemoteIdToIdMap(CC);
        return DC.map((DC => this.getId(CC, DC, lC, oC)))
      }
      getRemoteId(CC, DC, lC) {
        const oC = lC || this.getRemoteIdToIdMap(CC);
        if ("number" !== typeof DC) return DC;
        const aC = oC.get(DC);
        return aC || -1
      }
      getRemoteIds(CC, DC) {
        const lC = this.getRemoteIdToIdMap(CC);
        return DC.map((DC => this.getRemoteId(CC, DC, lC)))
      }
      reset(CC) {
        if (!CC) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(CC), this.iframeRemoteIdToIdMap.delete(CC)
      }
      getIdToRemoteIdMap(CC) {
        let DC = this.iframeIdToRemoteIdMap.get(CC);
        return DC || (DC = new Map, this.iframeIdToRemoteIdMap.set(CC, DC)), DC
      }
      getRemoteIdToIdMap(CC) {
        let DC = this.iframeRemoteIdToIdMap.get(CC);
        return DC || (DC = new Map, this.iframeRemoteIdToIdMap.set(CC, DC)), DC
      }
    }
    class AK {
      constructor(CC) {
        PC(this, "iframes", new WeakMap), PC(this, "crossOriginIframeMap", new WeakMap), PC(this, "crossOriginIframeMirror", new PK(mC)), PC(this, "crossOriginIframeStyleMirror"), PC(this, "crossOriginIframeRootIdMap", new WeakMap), PC(this, "mirror"), PC(this, "mutationCb"), PC(this, "wrappedEmit"), PC(this, "loadListener"), PC(this, "stylesheetManager"), PC(this, "recordCrossOriginIframes"), this.mutationCb = CC.mutationCb, this.wrappedEmit = CC.wrappedEmit, this.stylesheetManager = CC.stylesheetManager, this.recordCrossOriginIframes = CC.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new PK(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = CC.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(CC) {
        this.iframes.set(CC, !0), CC.contentWindow && this.crossOriginIframeMap.set(CC.contentWindow, CC)
      }
      addLoadListener(CC) {
        this.loadListener = CC
      }
      attachIframe(CC, DC) {
        var lC, oC;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(CC),
            nextId: null,
            node: DC
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (lC = CC.contentWindow) || lC.addEventListener("message", this.handleMessage.bind(this))), null == (oC = this.loadListener) || oC.call(this, CC), CC.contentDocument && CC.contentDocument.adoptedStyleSheets && CC.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(CC.contentDocument.adoptedStyleSheets, this.mirror.getId(CC.contentDocument))
      }
      handleMessage(CC) {
        const DC = CC;
        if ("rrweb" !== DC.data.type || DC.origin !== DC.data.origin) return;
        if (!CC.source) return;
        const lC = this.crossOriginIframeMap.get(CC.source);
        if (!lC) return;
        const oC = this.transformCrossOriginEvent(lC, DC.data.event);
        oC && this.wrappedEmit(oC, DC.data.isCheckout)
      }
      transformCrossOriginEvent(CC, DC) {
        var lC;
        switch (DC.type) {
          case ZA.FullSnapshot: {
            this.crossOriginIframeMirror.reset(CC), this.crossOriginIframeStyleMirror.reset(CC), this.replaceIdOnNode(DC.data.node, CC);
            const lC = DC.data.node.id;
            return this.crossOriginIframeRootIdMap.set(CC, lC), this.patchRootIdOnNode(DC.data.node, lC), {
              timestamp: DC.timestamp,
              type: ZA.IncrementalSnapshot,
              data: {
                source: UA.Mutation,
                adds: [{
                  parentId: this.mirror.getId(CC),
                  nextId: null,
                  node: DC.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case ZA.Meta:
          case ZA.Load:
          case ZA.DomContentLoaded:
            return !1;
          case ZA.Plugin:
            return DC;
          case ZA.Custom:
            return this.replaceIds(DC.data.payload, CC, ["id", "parentId", "previousId", "nextId"]), DC;
          case ZA.IncrementalSnapshot:
            switch (DC.data.source) {
              case UA.Mutation:
                return DC.data.adds.forEach((DC => {
                  this.replaceIds(DC, CC, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(DC.node, CC);
                  const lC = this.crossOriginIframeRootIdMap.get(CC);
                  lC && this.patchRootIdOnNode(DC.node, lC)
                })), DC.data.removes.forEach((DC => {
                  this.replaceIds(DC, CC, ["parentId", "id"])
                })), DC.data.attributes.forEach((DC => {
                  this.replaceIds(DC, CC, ["id"])
                })), DC.data.texts.forEach((DC => {
                  this.replaceIds(DC, CC, ["id"])
                })), DC;
              case UA.Drag:
              case UA.TouchMove:
              case UA.MouseMove:
                return DC.data.positions.forEach((DC => {
                  this.replaceIds(DC, CC, ["id"])
                })), DC;
              case UA.ViewportResize:
                return !1;
              case UA.MediaInteraction:
              case UA.MouseInteraction:
              case UA.Scroll:
              case UA.CanvasMutation:
              case UA.Input:
                return this.replaceIds(DC.data, CC, ["id"]), DC;
              case UA.StyleSheetRule:
              case UA.StyleDeclaration:
                return this.replaceIds(DC.data, CC, ["id"]), this.replaceStyleIds(DC.data, CC, ["styleId"]), DC;
              case UA.Font:
                return DC;
              case UA.Selection:
                return DC.data.Ey.forEach((DC => {
                  this.replaceIds(DC, CC, ["start", "end"])
                })), DC;
              case UA.AdoptedStyleSheet:
                return this.replaceIds(DC.data, CC, ["id"]), this.replaceStyleIds(DC.data, CC, ["styleIds"]), null == (lC = DC.data.styles) || lC.forEach((DC => {
                  this.replaceStyleIds(DC, CC, ["styleId"])
                })), DC
            }
        }
        return !1
      }
      replace(CC, DC, lC, oC) {
        for (const aC of oC)(Array.isArray(DC[aC]) || "number" === typeof DC[aC]) && (Array.isArray(DC[aC]) ? DC[aC] = CC.getIds(lC, DC[aC]) : DC[aC] = CC.getId(lC, DC[aC]));
        return DC
      }
      replaceIds(CC, DC, lC) {
        return this.replace(this.crossOriginIframeMirror, CC, DC, lC)
      }
      replaceStyleIds(CC, DC, lC) {
        return this.replace(this.crossOriginIframeStyleMirror, CC, DC, lC)
      }
      replaceIdOnNode(CC, DC) {
        this.replaceIds(CC, DC, ["id", "rootId"]), "childNodes" in CC && CC.childNodes.forEach((CC => {
          this.replaceIdOnNode(CC, DC)
        }))
      }
      patchRootIdOnNode(CC, DC) {
        CC.type === qA.Document || CC.rootId || (CC.rootId = DC), "childNodes" in CC && CC.childNodes.forEach((CC => {
          this.patchRootIdOnNode(CC, DC)
        }))
      }
    }
    class KK {
      constructor(CC) {
        PC(this, "shadowDoms", new WeakSet), PC(this, "mutationCb"), PC(this, "scrollCb"), PC(this, "bypassOptions"), PC(this, "mirror"), PC(this, "restoreHandlers", []), this.mutationCb = CC.mutationCb, this.scrollCb = CC.scrollCb, this.bypassOptions = CC.bypassOptions, this.mirror = CC.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(CC, DC) {
        if (!nC(CC)) return;
        if (this.shadowDoms.has(CC)) return;
        this.shadowDoms.add(CC);
        const [lC] = GA({
          ...this.bypassOptions,
          doc: DC,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, CC);
        this.restoreHandlers.push((() => lC.disconnect())), this.restoreHandlers.push(zA({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: CC,
          mirror: this.mirror
        })), setTimeout((() => {
          CC.adoptedStyleSheets && CC.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(CC.adoptedStyleSheets, this.mirror.getId(pP.host(CC))), this.restoreHandlers.push(DK({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, CC))
        }), 0)
      }
      observeAttachShadow(CC) {
        CC.contentWindow && CC.contentDocument && this.patchAttachShadow(CC.contentWindow.Element, CC.contentDocument)
      }
      patchAttachShadow(CC, DC) {
        const lC = this;
        this.restoreHandlers.push(NP(CC.prototype, "attachShadow", (function(CC) {
          return function(oC) {
            const aC = CC.call(this, oC),
              PC = pP.shadowRoot(this);
            return PC && sA(this) && lC.addShadowRoot(PC, DC), aC
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((CC => {
          try {
            CC()
          } catch (DC) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var LK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", vK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), bK = 0; bK < 64; bK++) vK[LK.charCodeAt(bK)] = bK;
    const cK = new Map;
    const hK = (CC, DC, lC) => {
      if (!CC || !rK(CC, DC) && "object" !== typeof CC) return;
      const oC = function(CC, DC) {
        let lC = cK.get(CC);
        return lC || (lC = new Map, cK.set(CC, lC)), lC.has(DC) || lC.set(DC, []), lC.get(DC)
      }(lC, CC.constructor.name);
      let aC = oC.indexOf(CC);
      return -1 === aC && (aC = oC.length, oC.push(CC)), aC
    };

    function kK(CC, DC, lC) {
      if (CC instanceof Array) return CC.map((CC => kK(CC, DC, lC)));
      if (null === CC) return CC;
      if (CC instanceof Float32Array || CC instanceof Float64Array || CC instanceof Int32Array || CC instanceof Uint32Array || CC instanceof Uint8Array || CC instanceof Uint16Array || CC instanceof Int16Array || CC instanceof Int8Array || CC instanceof Uint8ClampedArray) {
        return {
          rr_type: CC.constructor.name,
          args: [Object.values(CC)]
        }
      }
      if (CC instanceof ArrayBuffer) {
        return {
          rr_type: CC.constructor.name,
          base64: function(CC) {
            var DC, lC = new Uint8Array(CC),
              oC = lC.length,
              aC = "";
            for (DC = 0; DC < oC; DC += 3) aC += LK[lC[DC] >> 2], aC += LK[(3 & lC[DC]) << 4 | lC[DC + 1] >> 4], aC += LK[(15 & lC[DC + 1]) << 2 | lC[DC + 2] >> 6], aC += LK[63 & lC[DC + 2]];
            return oC % 3 === 2 ? aC = aC.substring(0, aC.length - 1) + "=" : oC % 3 === 1 && (aC = aC.substring(0, aC.length - 2) + "=="), aC
          }(CC)
        }
      }
      if (CC instanceof DataView) {
        return {
          rr_type: CC.constructor.name,
          args: [kK(CC.buffer, DC, lC), CC.byteOffset, CC.byteLength]
        }
      }
      if (CC instanceof HTMLImageElement) {
        const DC = CC.constructor.name,
          {
            src: lC
          } = CC;
        return {
          rr_type: DC,
          src: lC
        }
      }
      if (CC instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: CC.toDataURL()
        }
      }
      if (CC instanceof ImageData) {
        return {
          rr_type: CC.constructor.name,
          args: [kK(CC.data, DC, lC), CC.width, CC.height]
        }
      }
      if (rK(CC, DC) || "object" === typeof CC) {
        return {
          rr_type: CC.constructor.name,
          index: hK(CC, DC, lC)
        }
      }
      return CC
    }
    const QK = (CC, DC, lC) => CC.map((CC => kK(CC, DC, lC))),
      rK = (CC, DC) => {
        const lC = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((CC => "function" === typeof DC[CC]));
        return Boolean(lC.find((lC => CC instanceof DC[lC])))
      };

    function yK(CC, DC, lC, oC) {
      const aC = [];
      try {
        const PC = NP(CC.HTMLCanvasElement.prototype, "getContext", (function(CC) {
          return function(aC) {
            for (var PC = arguments.length, AC = new Array(PC > 1 ? PC - 1 : 0), KC = 1; KC < PC; KC++) AC[KC - 1] = arguments[KC];
            if (!vA(this, DC, lC, !0)) {
              const CC = function(CC) {
                return "experimental-webgl" === CC ? "webgl" : CC
              }(aC);
              if ("__context" in this || (this.__context = CC), oC && ["webgl", "webgl2"].includes(CC))
                if (AC[0] && "object" === typeof AC[0]) {
                  const CC = AC[0];
                  CC.preserveDrawingBuffer || (CC.preserveDrawingBuffer = !0)
                } else AC.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return CC.apply(this, [aC, ...AC])
          }
        }));
        aC.push(PC)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        aC.forEach((CC => CC()))
      }
    }

    function iK(CC, DC, lC, oC, aC, PC) {
      const AC = [],
        KC = Object.getOwnPropertyNames(CC);
      for (const LC of KC)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(LC)) try {
          if ("function" !== typeof CC[LC]) continue;
          const KC = NP(CC, LC, (function(CC) {
            return function() {
              for (var AC = arguments.length, KC = new Array(AC), vC = 0; vC < AC; vC++) KC[vC] = arguments[vC];
              const bC = CC.apply(this, KC);
              if (hK(bC, PC, this), "tagName" in this.canvas && !vA(this.canvas, oC, aC, !0)) {
                const CC = QK(KC, PC, this),
                  oC = {
                    type: DC,
                    property: LC,
                    args: CC
                  };
                lC(this.canvas, oC)
              }
              return bC
            }
          }));
          AC.push(KC)
        } catch {
          const oC = aA(CC, LC, {
            set(CC) {
              lC(this.canvas, {
                type: DC,
                property: LC,
                args: [CC],
                setter: !0
              })
            }
          });
          AC.push(oC)
        }
      return AC
    }
    const XK = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      RK = "undefined" !== typeof self && self.Blob && new Blob([XK], {
        type: "text/javascript;charset=utf-8"
      });

    function EK(CC) {
      let DC;
      try {
        if (DC = RK && (self.URL || self.webkitURL).createObjectURL(RK), !DC) throw "";
        const lC = new Worker(DC, {
          name: null == CC ? void 0 : CC.name
        });
        return lC.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(DC)
        })), lC
      } catch (lC) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(XK), {
          name: null == CC ? void 0 : CC.name
        })
      } finally {
        DC && (self.URL || self.webkitURL).revokeObjectURL(DC)
      }
    }
    class xK {
      constructor(CC) {
        PC(this, "pendingCanvasMutations", new Map), PC(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), PC(this, "mirror"), PC(this, "mutationCb"), PC(this, "resetObservers"), PC(this, "frozen", !1), PC(this, "locked", !1), PC(this, "processMutation", ((CC, DC) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(CC) || this.pendingCanvasMutations.set(CC, []), this.pendingCanvasMutations.get(CC).push(DC)
        }));
        const {
          sampling: DC = "all",
          win: lC,
          blockClass: oC,
          blockSelector: aC,
          recordCanvas: AC,
          dataURLOptions: KC
        } = CC;
        this.mutationCb = CC.mutationCb, this.mirror = CC.mirror, AC && "all" === DC && this.initCanvasMutationObserver(lC, oC, aC), AC && "number" === typeof DC && this.initCanvasFPSObserver(DC, lC, oC, aC, {
          dataURLOptions: KC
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
      initCanvasFPSObserver(CC, DC, lC, oC, aC) {
        const PC = yK(DC, lC, oC, !0),
          AC = new Map,
          KC = new EK;
        KC.onmessage = CC => {
          const {
            id: DC
          } = CC.data;
          if (AC.set(DC, !1), !("base64" in CC.data)) return;
          const {
            base64: lC,
            type: oC,
            width: aC,
            height: PC
          } = CC.data;
          this.mutationCb({
            id: DC,
            type: MA["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, aC, PC]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: lC
                  }],
                  type: oC
                }]
              }, 0, 0]
            }]
          })
        };
        const LC = 1e3 / CC;
        let vC, bC = 0;
        const cC = CC => {
          bC && CC - bC < LC || (bC = CC, (() => {
            const CC = [];
            return DC.document.querySelectorAll("canvas").forEach((DC => {
              vA(DC, lC, oC, !0) || CC.push(DC)
            })), CC
          })().forEach((async CC => {
            var DC;
            const lC = this.mirror.getId(CC);
            if (AC.get(lC)) return;
            if (0 === CC.width || 0 === CC.height) return;
            if (AC.set(lC, !0), ["webgl", "webgl2"].includes(CC.__context)) {
              const lC = CC.getContext(CC.__context);
              !1 === (null == (DC = null == lC ? void 0 : lC.getContextAttributes()) ? void 0 : DC.preserveDrawingBuffer) && lC.clear(lC.COLOR_BUFFER_BIT)
            }
            const oC = await createImageBitmap(CC);
            KC.postMessage({
              id: lC,
              bitmap: oC,
              width: CC.width,
              height: CC.height,
              dataURLOptions: aC.dataURLOptions
            }, [oC])
          }))), vC = requestAnimationFrame(cC)
        };
        vC = requestAnimationFrame(cC), this.resetObservers = () => {
          PC(), cancelAnimationFrame(vC)
        }
      }
      initCanvasMutationObserver(CC, DC, lC) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const oC = yK(CC, DC, lC, !1),
          aC = function(CC, DC, lC, oC) {
            const aC = [],
              PC = Object.getOwnPropertyNames(DC.CanvasRenderingContext2D.prototype);
            for (const AC of PC) try {
              if ("function" !== typeof DC.CanvasRenderingContext2D.prototype[AC]) continue;
              const PC = NP(DC.CanvasRenderingContext2D.prototype, AC, (function(aC) {
                return function() {
                  for (var PC = arguments.length, KC = new Array(PC), LC = 0; LC < PC; LC++) KC[LC] = arguments[LC];
                  return vA(this.canvas, lC, oC, !0) || setTimeout((() => {
                    const lC = QK(KC, DC, this);
                    CC(this.canvas, {
                      type: MA["2D"],
                      property: AC,
                      args: lC
                    })
                  }), 0), aC.apply(this, KC)
                }
              }));
              aC.push(PC)
            } catch {
              const lC = aA(DC.CanvasRenderingContext2D.prototype, AC, {
                set(DC) {
                  CC(this.canvas, {
                    type: MA["2D"],
                    property: AC,
                    args: [DC],
                    setter: !0
                  })
                }
              });
              aC.push(lC)
            }
            return () => {
              aC.forEach((CC => CC()))
            }
          }(this.processMutation.bind(this), CC, DC, lC),
          PC = function(CC, DC, lC, oC) {
            const aC = [];
            return "undefined" !== typeof DC.WebGLRenderingContext && aC.push(...iK(DC.WebGLRenderingContext.prototype, MA.WebGL, CC, lC, oC, DC)), "undefined" !== typeof DC.WebGL2RenderingContext && aC.push(...iK(DC.WebGL2RenderingContext.prototype, MA.WebGL2, CC, lC, oC, DC)), () => {
              aC.forEach((CC => CC()))
            }
          }(this.processMutation.bind(this), CC, DC, lC);
        this.resetObservers = () => {
          oC(), aC(), PC()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const CC = DC => {
          this.rafStamps.latestId = DC, requestAnimationFrame(CC)
        };
        requestAnimationFrame(CC)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((CC, DC) => {
          const lC = this.mirror.getId(DC);
          this.flushPendingCanvasMutationFor(DC, lC)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(CC, DC) {
        if (this.frozen || this.locked) return;
        const lC = this.pendingCanvasMutations.get(CC);
        if (!lC || -1 === DC) return;
        const oC = lC.map((CC => {
            const {
              type: DC,
              ...lC
            } = CC;
            return lC
          })),
          {
            type: aC
          } = lC[0];
        this.mutationCb({
          id: DC,
          type: aC,
          commands: oC
        }), this.pendingCanvasMutations.delete(CC)
      }
    }
    class nK {
      constructor(CC) {
        PC(this, "trackedLinkElements", new WeakSet), PC(this, "mutationCb"), PC(this, "adoptedStyleSheetCb"), PC(this, "styleMirror", new uA), this.mutationCb = CC.mutationCb, this.adoptedStyleSheetCb = CC.adoptedStyleSheetCb
      }
      attachLinkElement(CC, DC) {
        "_cssText" in DC.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: DC.id,
            attributes: DC.attributes
          }]
        }), this.trackLinkElement(CC)
      }
      trackLinkElement(CC) {
        this.trackedLinkElements.has(CC) || (this.trackedLinkElements.add(CC), this.trackStylesheetInLinkElement(CC))
      }
      adoptStyleSheets(CC, DC) {
        if (0 === CC.length) return;
        const lC = {
            id: DC,
            styleIds: []
          },
          oC = [];
        for (const aC of CC) {
          let CC;
          this.styleMirror.has(aC) ? CC = this.styleMirror.getId(aC) : (CC = this.styleMirror.add(aC), oC.push({
            styleId: CC,
            rules: Array.from(aC.rules || CSSRule, ((CC, DC) => ({
              rule: uC(CC, aC.href),
              index: DC
            })))
          })), lC.styleIds.push(CC)
        }
        oC.length > 0 && (lC.styles = oC), this.adoptedStyleSheetCb(lC)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(CC) {}
    }
    class wK {
      constructor() {
        PC(this, "nodeMap", new WeakMap), PC(this, "active", !1)
      }
      inOtherBuffer(CC, DC) {
        const lC = this.nodeMap.get(CC);
        return lC && Array.from(lC).some((CC => CC !== DC))
      }
      add(CC, DC) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(CC, (this.nodeMap.get(CC) || new Set).add(DC))
      }
      destroy() {}
    }
    let uK, jK, SK, BK = !1;
    try {
      if (2 !== Array.from([1], (CC => 2 * CC))[0]) {
        const CC = document.createElement("iframe");
        document.body.appendChild(CC), Array.from = (null == (oC = CC.contentWindow) ? void 0 : oC.Array.from) || Array.from, document.body.removeChild(CC)
      }
    } catch (kL) {
      console.debug("Unable to override Array.from", kL)
    }
    const sK = SC();

    function ZK() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: DC,
        checkoutEveryNms: lC,
        checkoutEveryNth: oC,
        blockClass: aC = "rr-block",
        blockSelector: PC = null,
        ignoreClass: AC = "rr-ignore",
        ignoreSelector: KC = null,
        maskTextClass: LC = "rr-mask",
        maskTextSelector: vC = null,
        inlineStylesheet: bC = !0,
        maskAllInputs: cC,
        maskInputOptions: hC,
        slimDOMOptions: kC,
        maskInputFn: QC,
        maskTextFn: rC,
        hooks: yC,
        packFn: iC,
        sampling: XC = {},
        dataURLOptions: RC = {},
        mousemoveWait: EC,
        recordDOM: xC = !0,
        recordCanvas: nC = !1,
        recordCrossOriginIframes: wC = !1,
        recordAfter: uC = ("DOMContentLoaded" === CC.recordAfter ? CC.recordAfter : "load"),
        userTriggeredOnInput: SC = !1,
        collectFonts: BC = !1,
        inlineImages: sC = !1,
        plugins: ZC,
        keepIframeSrcFn: UC = () => !1,
        ignoreCSSAttributes: TC = new Set([]),
        errorHandler: dC
      } = CC;
      HA = dC;
      const MC = !wC || window.parent === window;
      let IC = !1;
      if (!MC) try {
        window.parent.document && (IC = !1)
      } catch (gC) {
        IC = !0
      }
      if (MC && !DC) throw new Error("emit function is required");
      if (!MC && !IC) return () => {};
      void 0 !== EC && void 0 === XC.mousemove && (XC.mousemove = EC), sK.reset();
      const eC = !0 === cC ? {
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
        } : void 0 !== hC ? hC : {
          password: !0
        },
        qC = KD(kC);
      let tC;
      QA();
      let FC = 0;
      const JC = CC => {
        for (const DC of ZC || []) DC.eventProcessor && (CC = DC.eventProcessor(CC));
        return iC && !IC && (CC = iC(CC)), CC
      };
      uK = (CC, aC) => {
        var PC;
        const AC = CC;
        if (AC.timestamp = YP(), !(null == (PC = mA[0]) ? void 0 : PC.isFrozen()) || AC.type === ZA.FullSnapshot || AC.type === ZA.IncrementalSnapshot && AC.data.source === UA.Mutation || mA.forEach((CC => CC.unfreeze())), MC) null == DC || DC(JC(AC), aC);
        else if (IC) {
          const CC = {
            type: "rrweb",
            event: JC(AC),
            origin: window.location.origin,
            isCheckout: aC
          };
          window.parent.postMessage(CC, "*")
        }
        if (AC.type === ZA.FullSnapshot) tC = AC, FC = 0;
        else if (AC.type === ZA.IncrementalSnapshot) {
          if (AC.data.source === UA.Mutation && AC.data.isAttachIframe) return;
          FC++;
          const CC = oC && FC >= oC,
            DC = lC && AC.timestamp - tC.timestamp > lC;
          (CC || DC) && jK(!0)
        }
      };
      const OC = CC => {
          uK({
            type: ZA.IncrementalSnapshot,
            data: {
              source: UA.Mutation,
              ...CC
            }
          })
        },
        VC = CC => uK({
          type: ZA.IncrementalSnapshot,
          data: {
            source: UA.Scroll,
            ...CC
          }
        }),
        HC = CC => uK({
          type: ZA.IncrementalSnapshot,
          data: {
            source: UA.CanvasMutation,
            ...CC
          }
        }),
        WC = new nK({
          mutationCb: OC,
          adoptedStyleSheetCb: CC => uK({
            type: ZA.IncrementalSnapshot,
            data: {
              source: UA.AdoptedStyleSheet,
              ...CC
            }
          })
        }),
        mC = new AK({
          mirror: sK,
          mutationCb: OC,
          stylesheetManager: WC,
          recordCrossOriginIframes: wC,
          wrappedEmit: uK
        });
      for (const jC of ZC || []) jC.getMirror && jC.getMirror({
        nodeMirror: sK,
        crossOriginIframeMirror: mC.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: mC.crossOriginIframeStyleMirror
      });
      const fC = new wK;
      SK = new xK({
        recordCanvas: nC,
        mutationCb: HC,
        win: window,
        blockClass: aC,
        blockSelector: PC,
        mirror: sK,
        sampling: XC.canvas,
        dataURLOptions: RC
      });
      const GC = new KK({
        mutationCb: OC,
        scrollCb: VC,
        bypassOptions: {
          blockClass: aC,
          blockSelector: PC,
          maskTextClass: LC,
          maskTextSelector: vC,
          inlineStylesheet: bC,
          maskInputOptions: eC,
          dataURLOptions: RC,
          maskTextFn: rC,
          maskInputFn: QC,
          recordCanvas: nC,
          inlineImages: sC,
          sampling: XC,
          slimDOMOptions: qC,
          iframeManager: mC,
          stylesheetManager: WC,
          canvasManager: SK,
          keepIframeSrcFn: UC,
          processedNodeManager: fC
        },
        mirror: sK
      });
      jK = function() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!xC) return;
        uK({
          type: ZA.Meta,
          data: {
            href: window.location.href,
            width: KA(),
            height: AA()
          }
        }, CC), WC.reset(), GC.init(), mA.forEach((CC => CC.lock()));
        const DC = function(CC, DC) {
          const {
            mirror: lC = new jC,
            blockClass: oC = "rr-block",
            blockSelector: aC = null,
            maskTextClass: PC = "rr-mask",
            maskTextSelector: AC = null,
            inlineStylesheet: KC = !0,
            inlineImages: LC = !1,
            recordCanvas: vC = !1,
            maskAllInputs: bC = !1,
            maskTextFn: cC,
            maskInputFn: hC,
            slimDOM: kC = !1,
            dataURLOptions: QC,
            preserveWhiteSpace: rC,
            onSerialize: yC,
            onIframeLoad: iC,
            iframeLoadTimeout: XC,
            onStylesheetLoad: RC,
            stylesheetLoadTimeout: EC,
            keepIframeSrcFn: xC = () => !1
          } = DC;
          return LD(CC, {
            doc: CC,
            mirror: lC,
            blockClass: oC,
            blockSelector: aC,
            maskTextClass: PC,
            maskTextSelector: AC,
            skipChild: !1,
            inlineStylesheet: KC,
            maskInputOptions: !0 === bC ? {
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
            } : !1 === bC ? {
              password: !0
            } : bC,
            maskTextFn: cC,
            maskInputFn: hC,
            slimDOMOptions: KD(kC),
            dataURLOptions: QC,
            inlineImages: LC,
            recordCanvas: vC,
            preserveWhiteSpace: rC,
            onSerialize: yC,
            onIframeLoad: iC,
            iframeLoadTimeout: XC,
            onStylesheetLoad: RC,
            stylesheetLoadTimeout: EC,
            keepIframeSrcFn: xC,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: sK,
          blockClass: aC,
          blockSelector: PC,
          maskTextClass: LC,
          maskTextSelector: vC,
          inlineStylesheet: bC,
          maskAllInputs: eC,
          maskTextFn: rC,
          maskInputFn: QC,
          slimDOM: qC,
          dataURLOptions: RC,
          recordCanvas: nC,
          inlineImages: sC,
          onSerialize: CC => {
            iA(CC, sK) && mC.addIframe(CC), XA(CC, sK) && WC.trackLinkElement(CC), EA(CC) && GC.addShadowRoot(pP.shadowRoot(CC), document)
          },
          onIframeLoad: (CC, DC) => {
            mC.attachIframe(CC, DC), GC.observeAttachShadow(CC)
          },
          onStylesheetLoad: (CC, DC) => {
            WC.attachLinkElement(CC, DC)
          },
          keepIframeSrcFn: UC
        });
        if (!DC) return console.warn("Failed to snapshot the document");
        uK({
          type: ZA.FullSnapshot,
          data: {
            node: DC,
            initialOffset: PA(window)
          }
        }, CC), mA.forEach((CC => CC.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && WC.adoptStyleSheets(document.adoptedStyleSheets, sK.getId(document))
      };
      try {
        const CC = [],
          DC = CC => {
            var DC;
            return WA(lK)({
              mutationCb: OC,
              mousemoveCb: (CC, DC) => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: DC,
                  positions: CC
                }
              }),
              mouseInteractionCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.MouseInteraction,
                  ...CC
                }
              }),
              scrollCb: VC,
              viewportResizeCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.ViewportResize,
                  ...CC
                }
              }),
              inputCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.Input,
                  ...CC
                }
              }),
              mediaInteractionCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.MediaInteraction,
                  ...CC
                }
              }),
              styleSheetRuleCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.StyleSheetRule,
                  ...CC
                }
              }),
              styleDeclarationCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.StyleDeclaration,
                  ...CC
                }
              }),
              canvasMutationCb: HC,
              fontCb: CC => uK({
                type: ZA.IncrementalSnapshot,
                data: {
                  source: UA.Font,
                  ...CC
                }
              }),
              selectionCb: CC => {
                uK({
                  type: ZA.IncrementalSnapshot,
                  data: {
                    source: UA.Selection,
                    ...CC
                  }
                })
              },
              customElementCb: CC => {
                uK({
                  type: ZA.IncrementalSnapshot,
                  data: {
                    source: UA.CustomElement,
                    ...CC
                  }
                })
              },
              blockClass: aC,
              ignoreClass: AC,
              ignoreSelector: KC,
              maskTextClass: LC,
              maskTextSelector: vC,
              maskInputOptions: eC,
              inlineStylesheet: bC,
              sampling: XC,
              recordDOM: xC,
              recordCanvas: nC,
              inlineImages: sC,
              userTriggeredOnInput: SC,
              collectFonts: BC,
              doc: CC,
              maskInputFn: QC,
              maskTextFn: rC,
              keepIframeSrcFn: UC,
              blockSelector: PC,
              slimDOMOptions: qC,
              dataURLOptions: RC,
              mirror: sK,
              iframeManager: mC,
              stylesheetManager: WC,
              shadowDomManager: GC,
              processedNodeManager: fC,
              canvasManager: SK,
              ignoreCSSAttributes: TC,
              plugins: (null == (DC = null == ZC ? void 0 : ZC.filter((CC => CC.observer))) ? void 0 : DC.map((CC => ({
                observer: CC.observer,
                options: CC.options,
                callback: DC => uK({
                  type: ZA.Plugin,
                  data: {
                    plugin: CC.name,
                    payload: DC
                  }
                })
              })))) || []
            }, yC)
          };
        mC.addLoadListener((lC => {
          try {
            CC.push(DC(lC.contentDocument))
          } catch (oC) {
            console.warn(oC)
          }
        }));
        const lC = () => {
          jK(), CC.push(DC(document)), BK = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? lC() : (CC.push(CA("DOMContentLoaded", (() => {
          uK({
            type: ZA.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === uC && lC()
        }))), CC.push(CA("load", (() => {
          uK({
            type: ZA.Load,
            data: {}
          }), "load" === uC && lC()
        }), window))), () => {
          CC.forEach((CC => {
            try {
              CC()
            } catch (DC) {
              String(DC).toLowerCase().includes("cross-origin") || console.warn(DC)
            }
          })), fC.destroy(), BK = !1, HA = void 0
        }
      } catch (zC) {
        console.warn(zC)
      }
    }

    function UK() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in DC.documentElement.style && !0 !== CC.__forceSmoothScrollPolyfill__) return;
      const lC = CC.HTMLElement || CC.Element,
        oC = {
          scroll: CC.scroll || CC.scrollTo,
          scrollBy: CC.scrollBy,
          elementScroll: lC.prototype.scroll || KC,
          scrollIntoView: lC.prototype.scrollIntoView
        },
        aC = CC.performance && CC.performance.now ? CC.performance.now.bind(CC.performance) : Date.now;
      const PC = (AC = CC.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(AC) ? 1 : 0);
      var AC;

      function KC(CC, DC) {
        this.scrollLeft = CC, this.scrollTop = DC
      }

      function LC(CC) {
        if (null === CC || "object" !== typeof CC || void 0 === CC.behavior || "auto" === CC.behavior || "instant" === CC.behavior) return !0;
        if ("object" === typeof CC && "smooth" === CC.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + CC.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function vC(CC, DC) {
        return "Y" === DC ? CC.clientHeight + PC < CC.scrollHeight : "X" === DC ? CC.clientWidth + PC < CC.scrollWidth : void 0
      }

      function bC(DC, lC) {
        const oC = CC.getComputedStyle(DC, null)["overflow" + lC];
        return "auto" === oC || "scroll" === oC
      }

      function cC(CC) {
        const DC = vC(CC, "Y") && bC(CC, "Y"),
          lC = vC(CC, "X") && bC(CC, "X");
        return DC || lC
      }

      function hC(DC) {
        let lC, oC, PC, AC = (aC() - DC.startTime) / 468;
        var KC;
        AC = AC > 1 ? 1 : AC, KC = AC, lC = .5 * (1 - Math.cos(Math.PI * KC)), oC = DC.startX + (DC.x - DC.startX) * lC, PC = DC.startY + (DC.y - DC.startY) * lC, DC.method.call(DC.scrollable, oC, PC), oC === DC.x && PC === DC.y || CC.requestAnimationFrame(hC.bind(CC, DC))
      }

      function kC(lC, PC, AC) {
        let LC, vC, bC, cC;
        const kC = aC();
        lC === DC.body ? (LC = CC, vC = CC.scrollX || CC.pageXOffset, bC = CC.scrollY || CC.pageYOffset, cC = oC.scroll) : (LC = lC, vC = lC.scrollLeft, bC = lC.scrollTop, cC = KC), hC({
          scrollable: LC,
          method: cC,
          startTime: kC,
          startX: vC,
          startY: bC,
          x: PC,
          y: AC
        })
      }
      CC.scroll = CC.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== LC(arguments[0]) ? kC.call(CC, DC.body, void 0 !== arguments[0].left ? ~~arguments[0].left : CC.scrollX || CC.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : CC.scrollY || CC.pageYOffset) : oC.scroll.call(CC, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : CC.scrollX || CC.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : CC.scrollY || CC.pageYOffset))
      }, CC.scrollBy = function() {
        void 0 !== arguments[0] && (LC(arguments[0]) ? oC.scrollBy.call(CC, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : kC.call(CC, DC.body, ~~arguments[0].left + (CC.scrollX || CC.pageXOffset), ~~arguments[0].top + (CC.scrollY || CC.pageYOffset)))
      }, lC.prototype.scroll = lC.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === LC(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void oC.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const CC = arguments[0].left,
          DC = arguments[0].top;
        kC.call(this, this, "undefined" === typeof CC ? this.scrollLeft : ~~CC, "undefined" === typeof DC ? this.scrollTop : ~~DC)
      }, lC.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== LC(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : oC.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, lC.prototype.scrollIntoView = function() {
        if (!0 === LC(arguments[0])) return void oC.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const lC = function(CC) {
            for (; CC !== DC.body && !1 === cC(CC);) CC = CC.parentNode || CC.host;
            return CC
          }(this),
          aC = lC.getBoundingClientRect(),
          PC = this.getBoundingClientRect();
        lC !== DC.body ? (kC.call(this, lC, lC.scrollLeft + PC.left - aC.left, lC.scrollTop + PC.top - aC.top), "fixed" !== CC.getComputedStyle(lC).position && CC.scrollBy({
          left: aC.left,
          top: aC.top,
          behavior: "smooth"
        })) : CC.scrollBy({
          left: PC.left,
          top: PC.top,
          behavior: "smooth"
        })
      }
    }
    ZK.addCustomEvent = (CC, DC) => {
      if (!BK) throw new Error("please add custom event after start recording");
      uK({
        type: ZA.Custom,
        data: {
          tag: CC,
          payload: DC
        }
      })
    }, ZK.freezePage = () => {
      mA.forEach((CC => CC.freeze()))
    }, ZK.takeFullSnapshot = CC => {
      if (!BK) throw new Error("please take full snapshot after start recording");
      jK(CC)
    }, ZK.mirror = sK;
    class TK {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          DC = arguments.length > 1 ? arguments[1] : void 0;
        PC(this, "timeOffset", 0), PC(this, "speed"), PC(this, "actions"), PC(this, "raf", null), PC(this, "lastTimestamp"), this.actions = CC, this.speed = DC.speed
      }
      addAction(CC) {
        const DC = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= CC.delay) this.actions.push(CC);
        else {
          const DC = this.findActionIndex(CC);
          this.actions.splice(DC, 0, CC)
        }
        DC && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const CC = performance.now();
        for (this.timeOffset += (CC - this.lastTimestamp) * this.speed, this.lastTimestamp = CC; this.actions.length;) {
          const CC = this.actions[0];
          if (!(this.timeOffset >= CC.delay)) break;
          this.actions.shift(), CC.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(CC) {
        this.speed = CC
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(CC) {
        let DC = 0,
          lC = this.actions.length - 1;
        for (; DC <= lC;) {
          const oC = Math.floor((DC + lC) / 2);
          if (this.actions[oC].delay < CC.delay) DC = oC + 1;
          else {
            if (!(this.actions[oC].delay > CC.delay)) return oC + 1;
            lC = oC - 1
          }
        }
        return DC
      }
    }

    function dK(CC, DC) {
      if (CC.type === ZA.IncrementalSnapshot && CC.data.source === UA.MouseMove && CC.data.positions && CC.data.positions.length) {
        const lC = CC.data.positions[0].timeOffset,
          oC = CC.timestamp + lC;
        return CC.delay = oC - DC, oC - DC
      }
      return CC.delay = CC.timestamp - DC, CC.delay
    }

    function MK(CC, DC) {
      var lC = "function" == typeof Symbol && CC[Symbol.iterator];
      if (!lC) return CC;
      var oC, aC, PC = lC.call(CC),
        AC = [];
      try {
        for (;
          (void 0 === DC || DC-- > 0) && !(oC = PC.next()).done;) AC.push(oC.value)
      } catch (KC) {
        aC = {
          error: KC
        }
      } finally {
        try {
          oC && !oC.done && (lC = PC.return) && lC.call(PC)
        } finally {
          if (aC) throw aC.error
        }
      }
      return AC
    }
    var IK, eK;
    (eK = IK || (IK = {}))[eK.NotStarted = 0] = "NotStarted", eK[eK.Running = 1] = "Running", eK[eK.Stopped = 2] = "Stopped";
    var qK = {
      type: "xstate.init"
    };

    function tK(CC) {
      return void 0 === CC ? [] : [].concat(CC)
    }

    function FK(CC) {
      return {
        type: "xstate.assign",
        assignment: CC
      }
    }

    function JK(CC, DC) {
      return "string" == typeof(CC = "string" == typeof CC && DC && DC[CC] ? DC[CC] : CC) ? {
        type: CC
      } : "function" == typeof CC ? {
        type: CC.name,
        exec: CC
      } : CC
    }

    function OK(CC) {
      return function(DC) {
        return CC === DC
      }
    }

    function VK(CC) {
      return "string" == typeof CC ? {
        type: CC
      } : CC
    }

    function HK(CC, DC) {
      return {
        value: CC,
        context: DC,
        actions: [],
        changed: !1,
        matches: OK(CC)
      }
    }

    function WK(CC, DC, lC) {
      var oC = DC,
        aC = !1;
      return [CC.filter((function(CC) {
        if ("xstate.assign" === CC.type) {
          aC = !0;
          var DC = Object.assign({}, oC);
          return "function" == typeof CC.assignment ? DC = CC.assignment(oC, lC) : Object.keys(CC.assignment).forEach((function(aC) {
            DC[aC] = "function" == typeof CC.assignment[aC] ? CC.assignment[aC](oC, lC) : CC.assignment[aC]
          })), oC = DC, !1
        }
        return !0
      })), oC, aC]
    }

    function mK(CC, DC) {
      void 0 === DC && (DC = {});
      var lC = MK(WK(tK(CC.states[CC.initial].entry).map((function(CC) {
          return JK(CC, DC.actions)
        })), CC.context, qK), 2),
        oC = lC[0],
        aC = lC[1],
        PC = {
          config: CC,
          _options: DC,
          initialState: {
            value: CC.initial,
            actions: oC,
            context: aC,
            matches: OK(CC.initial)
          },
          transition: function(DC, lC) {
            var oC, aC, AC = "string" == typeof DC ? {
                value: DC,
                context: CC.context
              } : DC,
              KC = AC.value,
              LC = AC.context,
              vC = VK(lC),
              bC = CC.states[KC];
            if (bC.on) {
              var cC = tK(bC.on[vC.type]);
              try {
                for (var hC = function(CC) {
                    var DC = "function" == typeof Symbol && Symbol.iterator,
                      lC = DC && CC[DC],
                      oC = 0;
                    if (lC) return lC.call(CC);
                    if (CC && "number" == typeof CC.length) return {
                      next: function() {
                        return CC && oC >= CC.length && (CC = void 0), {
                          value: CC && CC[oC++],
                          done: !CC
                        }
                      }
                    };
                    throw new TypeError(DC ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(cC), kC = hC.next(); !kC.done; kC = hC.next()) {
                  var QC = kC.value;
                  if (void 0 === QC) return HK(KC, LC);
                  var rC = "string" == typeof QC ? {
                      target: QC
                    } : QC,
                    yC = rC.target,
                    iC = rC.actions,
                    XC = void 0 === iC ? [] : iC,
                    RC = rC.cond,
                    EC = void 0 === RC ? function() {
                      return !0
                    } : RC,
                    xC = void 0 === yC,
                    nC = null != yC ? yC : KC,
                    wC = CC.states[nC];
                  if (EC(LC, vC)) {
                    var uC = MK(WK((xC ? tK(XC) : [].concat(bC.exit, XC, wC.entry).filter((function(CC) {
                        return CC
                      }))).map((function(CC) {
                        return JK(CC, PC._options.actions)
                      })), LC, vC), 3),
                      jC = uC[0],
                      SC = uC[1],
                      BC = uC[2],
                      sC = null != yC ? yC : KC;
                    return {
                      value: sC,
                      context: SC,
                      actions: jC,
                      changed: yC !== KC || jC.length > 0 || BC,
                      matches: OK(sC)
                    }
                  }
                }
              } catch (eK) {
                oC = {
                  error: eK
                }
              } finally {
                try {
                  kC && !kC.done && (aC = hC.return) && aC.call(hC)
                } finally {
                  if (oC) throw oC.error
                }
              }
            }
            return HK(KC, LC)
          }
        };
      return PC
    }
    var fK = function(CC, DC) {
      return CC.actions.forEach((function(lC) {
        var oC = lC.exec;
        return oC && oC(CC.context, DC)
      }))
    };

    function GK(CC) {
      var DC = CC.initialState,
        lC = IK.NotStarted,
        oC = new Set,
        aC = {
          _machine: CC,
          send: function(aC) {
            lC === IK.Running && (DC = CC.transition(DC, aC), fK(DC, VK(aC)), oC.forEach((function(CC) {
              return CC(DC)
            })))
          },
          subscribe: function(CC) {
            return oC.add(CC), CC(DC), {
              unsubscribe: function() {
                return oC.delete(CC)
              }
            }
          },
          start: function(oC) {
            if (oC) {
              var PC = "object" == typeof oC ? oC : {
                context: CC.config.context,
                value: oC
              };
              DC = {
                value: PC.value,
                actions: [],
                context: PC.context,
                matches: OK(PC.value)
              }
            }
            return lC = IK.Running, fK(DC, qK), aC
          },
          stop: function() {
            return lC = IK.Stopped, oC.clear(), aC
          },
          get state() {
            return DC
          },
          get status() {
            return lC
          }
        };
      return aC
    }

    function gK(CC, DC) {
      let {
        getCastFn: lC,
        applyEventsSynchronously: oC,
        emitter: aC
      } = DC;
      return GK(mK({
        id: "player",
        context: CC,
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
          castEvent: FK({
            lastPlayedEvent: (CC, DC) => "CAST_EVENT" === DC.type ? DC.payload.event : CC.lastPlayedEvent
          }),
          recordTimeOffset: FK(((CC, DC) => {
            let lC = CC.timeOffset;
            return "payload" in DC && "timeOffset" in DC.payload && (lC = DC.payload.timeOffset), {
              ...CC,
              timeOffset: lC,
              baselineTime: CC.events[0].timestamp + lC
            }
          })),
          play(CC) {
            var DC;
            const {
              timer: PC,
              events: AC,
              baselineTime: KC,
              lastPlayedEvent: LC
            } = CC;
            PC.clear();
            for (const lC of AC) dK(lC, KC);
            const vC = function(CC, DC) {
              for (let lC = CC.length - 1; lC >= 0; lC--) {
                const oC = CC[lC];
                if (oC.type === ZA.Meta && oC.timestamp <= DC) return CC.slice(lC)
              }
              return CC
            }(AC, KC);
            let bC = null == LC ? void 0 : LC.timestamp;
            (null == LC ? void 0 : LC.type) === ZA.IncrementalSnapshot && LC.data.source === UA.MouseMove && (bC = LC.timestamp + (null == (DC = LC.data.positions[0]) ? void 0 : DC.timeOffset)), KC < (bC || 0) && aC.emit(eA.PlayBack);
            const cC = new Array;
            for (const oC of vC)
              if (!(bC && bC < KC && (oC.timestamp <= bC || oC === LC)))
                if (oC.timestamp < KC) cC.push(oC);
                else {
                  const CC = lC(oC, !1);
                  PC.addAction({
                    doAction: () => {
                      CC()
                    },
                    delay: oC.delay
                  })
                } oC(cC), aC.emit(eA.Flush), PC.start()
          },
          pause(CC) {
            CC.timer.clear()
          },
          resetLastPlayedEvent: FK((CC => ({
            ...CC,
            lastPlayedEvent: null
          }))),
          startLive: FK({
            baselineTime: (CC, DC) => (CC.timer.start(), "TO_LIVE" === DC.type && DC.payload.baselineTime ? DC.payload.baselineTime : Date.now())
          }),
          addEvent: FK(((CC, DC) => {
            const {
              baselineTime: oC,
              timer: aC,
              events: PC
            } = CC;
            if ("ADD_EVENT" === DC.type) {
              const {
                event: CC
              } = DC.payload;
              dK(CC, oC);
              let AC = PC.length - 1;
              if (!PC[AC] || PC[AC].timestamp <= CC.timestamp) PC.push(CC);
              else {
                let DC = -1,
                  lC = 0;
                for (; lC <= AC;) {
                  const DC = Math.floor((lC + AC) / 2);
                  PC[DC].timestamp <= CC.timestamp ? lC = DC + 1 : AC = DC - 1
                } - 1 === DC && (DC = lC), PC.splice(DC, 0, CC)
              }
              const KC = CC.timestamp < oC,
                LC = lC(CC, KC);
              KC ? LC() : aC.isActive() && aC.addAction({
                doAction: () => {
                  LC()
                },
                delay: CC.delay
              })
            }
            return {
              ...CC,
              events: PC
            }
          }))
        }
      }))
    }
    const zK = new Map;

    function YK(CC, DC) {
      let lC = zK.get(CC);
      return lC || (lC = new Map, zK.set(CC, lC)), lC.has(DC) || lC.set(DC, []), lC.get(DC)
    }

    function NK(CC, DC, lC) {
      return async oC => {
        if (oC && "object" === typeof oC && "rr_type" in oC) {
          if (lC && (lC.isUnchanged = !1), "ImageBitmap" === oC.rr_type && "args" in oC) {
            const aC = await NK(CC, DC, lC)(oC.args);
            return await createImageBitmap.apply(null, aC)
          }
          if ("index" in oC) {
            if (lC || null === DC) return oC;
            const {
              rr_type: CC,
              index: aC
            } = oC;
            return YK(DC, CC)[aC]
          }
          if ("args" in oC) {
            const {
              rr_type: aC,
              args: PC
            } = oC;
            return new(0, window[aC])(...await Promise.all(PC.map(NK(CC, DC, lC))))
          }
          if ("base64" in oC) return function(CC) {
            var DC, lC, oC, aC, PC, AC = .75 * CC.length,
              KC = CC.length,
              LC = 0;
            "=" === CC[CC.length - 1] && (AC--, "=" === CC[CC.length - 2] && AC--);
            var vC = new ArrayBuffer(AC),
              bC = new Uint8Array(vC);
            for (DC = 0; DC < KC; DC += 4) lC = vK[CC.charCodeAt(DC)], oC = vK[CC.charCodeAt(DC + 1)], aC = vK[CC.charCodeAt(DC + 2)], PC = vK[CC.charCodeAt(DC + 3)], bC[LC++] = lC << 2 | oC >> 4, bC[LC++] = (15 & oC) << 4 | aC >> 2, bC[LC++] = (3 & aC) << 6 | 63 & PC;
            return vC
          }(oC.base64);
          if ("src" in oC) {
            const DC = CC.get(oC.src);
            if (DC) return DC;
            {
              const DC = new Image;
              return DC.src = oC.src, CC.set(oC.src, DC), DC
            }
          }
          if ("data" in oC && "Blob" === oC.rr_type) {
            const aC = await Promise.all(oC.data.map(NK(CC, DC, lC)));
            return new Blob(aC, {
              type: oC.type
            })
          }
        } else if (Array.isArray(oC)) {
          return await Promise.all(oC.map(NK(CC, DC, lC)))
        }
        return oC
      }
    }
    const pK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function CL(CC) {
      let {
        mutation: DC,
        target: lC,
        type: oC,
        imageMap: aC,
        errorHandler: PC
      } = CC;
      try {
        const CC = function(CC, DC) {
          try {
            return DC === MA.WebGL ? CC.getContext("webgl") || CC.getContext("experimental-webgl") : CC.getContext("webgl2")
          } catch (lC) {
            return null
          }
        }(lC, oC);
        if (!CC) return;
        if (DC.setter) return void(CC[DC.property] = DC.args[0]);
        const PC = CC[DC.property],
          AC = await Promise.all(DC.args.map(NK(aC, CC)));
        ! function(CC, DC) {
          if (!(null == DC ? void 0 : DC.constructor)) return;
          const {
            name: lC
          } = DC.constructor;
          if (!pK.includes(lC)) return;
          const oC = YK(CC, lC);
          oC.includes(DC) || oC.push(DC)
        }(CC, PC.apply(CC, AC))
      } catch (AC) {
        PC(DC, AC)
      }
    }
    async function DL(CC) {
      let {
        event: DC,
        mutation: lC,
        target: oC,
        imageMap: aC,
        canvasEventMap: PC,
        errorHandler: AC
      } = CC;
      try {
        const CC = PC.get(DC) || lC,
          KC = "commands" in CC ? CC.commands : [CC];
        if ([MA.WebGL, MA.WebGL2].includes(lC.type)) {
          for (let CC = 0; CC < KC.length; CC++) {
            const DC = KC[CC];
            await CL({
              mutation: DC,
              type: lC.type,
              target: oC,
              imageMap: aC,
              errorHandler: AC
            })
          }
          return
        }
        await async function(CC) {
          let {
            event: DC,
            mutations: lC,
            target: oC,
            imageMap: aC,
            errorHandler: PC
          } = CC;
          const AC = oC.getContext("2d");
          if (!AC) return void PC(lC[0], new Error("Canvas context is null"));
          const KC = lC.map((async CC => Promise.all(CC.args.map(NK(aC, AC)))));
          (await Promise.all(KC)).forEach(((CC, oC) => {
            const KC = lC[oC];
            try {
              if (KC.setter) return void(AC[KC.property] = KC.args[0]);
              const lC = AC[KC.property];
              "drawImage" === KC.property && "string" === typeof KC.args[0] ? (aC.get(DC), lC.apply(AC, KC.args)) : lC.apply(AC, CC)
            } catch (LC) {
              PC(KC, LC)
            }
          }))
        }({
          event: DC,
          mutations: KC,
          target: oC,
          imageMap: aC,
          errorHandler: AC
        })
      } catch (KC) {
        AC(lC, KC)
      }
    }
    class lL {
      constructor(CC) {
        PC(this, "mediaMap", new Map), PC(this, "warn"), PC(this, "service"), PC(this, "speedService"), PC(this, "emitter"), PC(this, "getCurrentTime"), PC(this, "metadataCallbackMap", new Map), this.warn = CC.warn, this.service = CC.service, this.speedService = CC.speedService, this.emitter = CC.emitter, this.getCurrentTime = CC.getCurrentTime, this.emitter.on(eA.Start, this.start.bind(this)), this.emitter.on(eA.SkipStart, this.start.bind(this)), this.emitter.on(eA.Pause, this.pause.bind(this)), this.emitter.on(eA.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((DC, lC) => {
          this.syncTargetWithState(lC), CC.pause && lC.pause()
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
      seekTo(CC) {
        let {
          time: DC,
          target: lC,
          mediaState: oC
        } = CC;
        if (oC.isPlaying) {
          const CC = (DC - oC.lastInteractionTimeOffset) / 1e3 * oC.playbackRate,
            aC = "duration" in lC && lC.duration;
          if (Number.isNaN(aC)) return void this.waitForMetadata(lC);
          let PC = oC.currentTimeAtLastInteraction + CC;
          lC.loop && !1 !== aC && (PC %= aC), lC.currentTime = PC
        } else lC.pause(), lC.currentTime = oC.currentTimeAtLastInteraction
      }
      waitForMetadata(CC) {
        if (this.metadataCallbackMap.has(CC)) return;
        if (!("addEventListener" in CC)) return;
        const DC = () => {
          this.metadataCallbackMap.delete(CC);
          const DC = this.mediaMap.get(CC);
          DC && this.seekTo({
            time: this.getCurrentTime(),
            target: CC,
            mediaState: DC
          })
        };
        this.metadataCallbackMap.set(CC, DC), CC.addEventListener("loadedmetadata", DC, {
          once: !0
        })
      }
      getMediaStateFromMutation(CC) {
        let {
          target: DC,
          timeOffset: lC,
          mutation: oC
        } = CC;
        const aC = this.mediaMap.get(DC),
          {
            type: PC,
            playbackRate: AC,
            currentTime: KC,
            muted: LC,
            volume: vC,
            loop: bC
          } = oC;
        return {
          isPlaying: PC === IA.Play || PC !== IA.Pause && ((null == aC ? void 0 : aC.isPlaying) || null !== DC.getAttribute("autoplay")),
          currentTimeAtLastInteraction: KC ?? (null == aC ? void 0 : aC.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: lC,
          playbackRate: AC ?? (null == aC ? void 0 : aC.playbackRate) ?? 1,
          volume: vC ?? (null == aC ? void 0 : aC.volume) ?? 1,
          muted: LC ?? (null == aC ? void 0 : aC.muted) ?? null === DC.getAttribute("muted"),
          loop: bC ?? (null == aC ? void 0 : aC.loop) ?? null === DC.getAttribute("loop")
        }
      }
      syncTargetWithState(CC) {
        const DC = this.mediaMap.get(CC);
        if (!DC) return;
        const {
          muted: lC,
          loop: oC,
          volume: aC,
          isPlaying: PC
        } = DC, AC = this.service.state.matches("paused"), KC = DC.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: CC,
            mediaState: DC
          }), CC.volume !== aC && (CC.volume = aC), CC.muted = lC, CC.loop = oC, CC.playbackRate !== KC && (CC.playbackRate = KC), PC && !AC ? CC.play() : CC.pause()
        } catch (LC) {
          this.warn(`Failed to replay media interactions: ${LC.message||LC}`)
        }
      }
      addMediaElements(CC, DC, lC) {
        if (!["AUDIO", "VIDEO"].includes(CC.nodeName)) return;
        const oC = CC,
          aC = lC.getMeta(oC);
        if (!aC || !("attributes" in aC)) return;
        const PC = this.service.state.matches("paused"),
          AC = aC.attributes;
        let KC = !1;
        KC = AC.rr_mediaState ? "played" === AC.rr_mediaState : null !== oC.getAttribute("autoplay"), KC && PC && oC.pause();
        let LC = 1;
        "number" === typeof AC.rr_mediaPlaybackRate && (LC = AC.rr_mediaPlaybackRate);
        let vC = !1;
        vC = "boolean" === typeof AC.rr_mediaMuted ? AC.rr_mediaMuted : null !== oC.getAttribute("muted");
        let bC = !1;
        bC = "boolean" === typeof AC.rr_mediaLoop ? AC.rr_mediaLoop : null !== oC.getAttribute("loop");
        let cC = 1;
        "number" === typeof AC.rr_mediaVolume && (cC = AC.rr_mediaVolume);
        let hC = 0;
        "number" === typeof AC.rr_mediaCurrentTime && (hC = AC.rr_mediaCurrentTime), this.mediaMap.set(oC, {
          isPlaying: KC,
          currentTimeAtLastInteraction: hC,
          lastInteractionTimeOffset: DC,
          playbackRate: LC,
          volume: cC,
          muted: vC,
          loop: bC
        }), this.syncTargetWithState(oC)
      }
      mediaMutation(CC) {
        let {
          target: DC,
          timeOffset: lC,
          mutation: oC
        } = CC;
        this.mediaMap.set(DC, this.getMediaStateFromMutation({
          target: DC,
          timeOffset: lC,
          mutation: oC
        })), this.syncTargetWithState(DC)
      }
      isSupportedMediaElement(CC) {
        return ["AUDIO", "VIDEO"].includes(CC.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function oL(CC, DC) {
      if ("DIALOG" !== CC.nodeName || CC instanceof lP) return;
      const lC = CC,
        oC = lC.open,
        aC = oC && lC.matches("dialog:modal"),
        PC = lC.getAttribute("rr_open_mode"),
        AC = "string" === typeof(null == DC ? void 0 : DC.attributes.open) || "string" === typeof lC.getAttribute("open"),
        KC = "modal" === PC;
      oC && !(aC && "non-modal" === PC || !aC && KC) || (lC.isConnected ? (oC && lC.close(), AC && (KC ? lC.showModal() : lC.show())) : console.warn("dialog is not attached to the dom", lC))
    }

    function aL(CC, DC) {
      if ("DIALOG" !== CC.nodeName || CC instanceof lP) return;
      const lC = CC;
      lC.isConnected ? null === DC.attributes.open && (lC.removeAttribute("open"), lC.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", lC)
    }
    const PL = function(CC) {
        return {
          all: CC = CC || new Map,
          on: function(DC, lC) {
            var oC = CC.get(DC);
            oC ? oC.push(lC) : CC.set(DC, [lC])
          },
          off: function(DC, lC) {
            var oC = CC.get(DC);
            oC && (lC ? oC.splice(oC.indexOf(lC) >>> 0, 1) : CC.set(DC, []))
          },
          emit: function(DC, lC) {
            var oC = CC.get(DC);
            oC && oC.slice().map((function(CC) {
              CC(lC)
            })), (oC = CC.get("*")) && oC.slice().map((function(CC) {
              CC(DC, lC)
            }))
          }
        }
      },
      AL = "[replayer]",
      KL = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function LL(CC) {
      return CC.type == ZA.IncrementalSnapshot && (CC.data.source == UA.TouchMove || CC.data.source == UA.MouseInteraction && CC.data.type == TA.TouchStart)
    }
    class vL {
      constructor(CC, DC) {
        var lC = this;
        if (PC(this, "wrapper"), PC(this, "iframe"), PC(this, "UNSAFE_replayCanvas", !1), PC(this, "service"), PC(this, "speedService"), PC(this, "config"), PC(this, "usingVirtualDom", !1), PC(this, "virtualDom", new uP), PC(this, "mouse"), PC(this, "mouseTail", null), PC(this, "tailPositions", []), PC(this, "emitter", PL()), PC(this, "nextUserInteractionEvent"), PC(this, "legacy_missingNodeRetryMap", {}), PC(this, "cache", Yl()), PC(this, "imageMap", new Map), PC(this, "canvasEventMap", new Map), PC(this, "mirror", SC()), PC(this, "styleMirror", new uA), PC(this, "mediaManager"), PC(this, "firstFullSnapshot", null), PC(this, "newDocumentQueue", []), PC(this, "mousePos", null), PC(this, "touchActive", null), PC(this, "lastMouseDownEvent", null), PC(this, "lastHoveredRootNode"), PC(this, "lastSelectionData", null), PC(this, "constructedStyleMutations", []), PC(this, "adoptedStyleSheets", []), PC(this, "handleResize", (CC => {
            this.iframe.style.display = "inherit";
            for (const DC of [this.mouseTail, this.iframe]) DC && (DC.setAttribute("width", String(CC.width)), DC.setAttribute("height", String(CC.height)))
          })), PC(this, "applyEventsSynchronously", (CC => {
            for (const DC of CC) {
              switch (DC.type) {
                case ZA.DomContentLoaded:
                case ZA.Load:
                  continue;
                case ZA.FullSnapshot:
                case ZA.Meta:
                case ZA.Plugin:
                case ZA.IncrementalSnapshot:
              }
              this.getCastFn(DC, !0)()
            }
          })), PC(this, "getCastFn", (function(CC) {
            let DC, oC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (CC.type) {
              case ZA.DomContentLoaded:
              case ZA.Load:
                break;
              case ZA.Custom:
                DC = () => {
                  lC.emitter.emit(eA.CustomEvent, CC)
                };
                break;
              case ZA.Meta:
                DC = () => lC.emitter.emit(eA.Resize, {
                  width: CC.data.width,
                  height: CC.data.height
                });
                break;
              case ZA.FullSnapshot:
                DC = () => {
                  var DC;
                  if (lC.firstFullSnapshot) {
                    if (lC.firstFullSnapshot === CC) return void(lC.firstFullSnapshot = !0)
                  } else lC.firstFullSnapshot = !0;
                  lC.mediaManager.reset(), lC.styleMirror.reset(), lC.rebuildFullSnapshot(CC, oC), null == (DC = lC.iframe.contentWindow) || DC.scrollTo(CC.data.initialOffset)
                };
                break;
              case ZA.IncrementalSnapshot:
                DC = () => {
                  if (lC.applyIncremental(CC, oC), !oC && (CC === lC.nextUserInteractionEvent && (lC.nextUserInteractionEvent = null, lC.backToNormal()), lC.config.skipInactive && !lC.nextUserInteractionEvent)) {
                    for (const DC of lC.service.state.context.events)
                      if (!(DC.timestamp <= CC.timestamp) && lC.isUserInteraction(DC)) {
                        DC.delay - CC.delay > lC.config.inactivePeriodThreshold * lC.speedService.state.context.timer.speed && (lC.nextUserInteractionEvent = DC);
                        break
                      } if (lC.nextUserInteractionEvent) {
                      const DC = lC.nextUserInteractionEvent.delay - CC.delay,
                        oC = {
                          speed: Math.min(Math.round(DC / 5e3), lC.config.maxSpeed)
                        };
                      lC.speedService.send({
                        type: "FAST_FORWARD",
                        payload: oC
                      }), lC.emitter.emit(eA.SkipStart, oC)
                    }
                  }
                }
            }
            return () => {
              DC && DC();
              for (const DC of lC.config.plugins || []) DC.handler && DC.handler(CC, oC, {
                replayer: lC
              });
              lC.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: CC
                }
              });
              const aC = lC.service.state.context.events.length - 1;
              if (!lC.config.liveMode && CC === lC.service.state.context.events[aC]) {
                const DC = () => {
                  aC < lC.service.state.context.events.length - 1 || (lC.backToNormal(), lC.service.send("END"), lC.emitter.emit(eA.Finish))
                };
                let oC = 50;
                CC.type === ZA.IncrementalSnapshot && CC.data.source === UA.MouseMove && CC.data.positions.length && (oC += Math.max(0, -CC.data.positions[0].timeOffset)), setTimeout(DC, oC)
              }
              lC.emitter.emit(eA.EventCast, CC)
            }
          })), !(null == DC ? void 0 : DC.liveMode) && CC.length < 2) throw new Error("Replayer need at least 2 events.");
        const oC = {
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
          mouseTail: KL,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, oC, DC), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(eA.Resize, this.handleResize), this.setupDom();
        for (const PC of this.config.plugins || []) PC.getMirror && PC.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(eA.Flush, (() => {
          if (this.usingVirtualDom) {
            const lC = {
              mirror: this.mirror,
              applyCanvas: (CC, DC, lC) => {
                DL({
                  event: CC,
                  mutation: DC,
                  target: lC,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (CC, DC) => {
                CC.source === UA.StyleSheetRule ? this.applyStyleSheetRule(CC, DC) : CC.source === UA.StyleDeclaration && this.applyStyleDeclaration(CC, DC)
              },
              afterAppend: (CC, DC) => {
                for (const lC of this.config.plugins || []) lC.onBuild && lC.onBuild(CC, {
                  id: DC,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              RP(this.iframe.contentDocument, this.virtualDom, lC, this.virtualDom.mirror)
            } catch (CC) {
              this.warn(CC)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const CC in this.legacy_missingNodeRetryMap) try {
                const DC = this.legacy_missingNodeRetryMap[CC],
                  oC = xP(DC.node, this.mirror, this.virtualDom.mirror);
                RP(oC, DC.node, lC, this.virtualDom.mirror), DC.node = oC
              } catch (DC) {
                this.warn(DC)
              }
            this.constructedStyleMutations.forEach((CC => {
              this.applyStyleSheetMutation(CC)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((CC => {
              this.applyAdoptedStyleSheet(CC)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [CC, DC] = this.lastMouseDownEvent;
            CC.dispatchEvent(DC)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(eA.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const aC = new TK([], {
          speed: this.config.speed
        });
        this.service = gK({
          events: CC.map((CC => DC && DC.unpackFn ? DC.unpackFn(CC) : CC)).sort(((CC, DC) => CC.timestamp - DC.timestamp)),
          timer: aC,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((CC => {
          this.emitter.emit(eA.StateChange, {
            player: CC
          })
        })), this.speedService = GK(mK({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: aC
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
            setSpeed: (CC, DC) => {
              "payload" in DC && CC.timer.setSpeed(DC.payload.speed)
            },
            recordSpeed: FK({
              normalSpeed: CC => CC.timer.speed
            }),
            restoreSpeed: CC => {
              CC.timer.setSpeed(CC.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((CC => {
          this.emitter.emit(eA.StateChange, {
            speed: CC
          })
        })), this.mediaManager = new lL({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const AC = this.service.state.context.events.find((CC => CC.type === ZA.Meta)),
          KC = this.service.state.context.events.find((CC => CC.type === ZA.FullSnapshot));
        if (AC) {
          const {
            width: CC,
            height: DC
          } = AC.data;
          setTimeout((() => {
            this.emitter.emit(eA.Resize, {
              width: CC,
              height: DC
            })
          }), 0)
        }
        KC && setTimeout((() => {
          var CC;
          this.firstFullSnapshot || (this.firstFullSnapshot = KC, this.rebuildFullSnapshot(KC), null == (CC = this.iframe.contentWindow) || CC.scrollTo(KC.data.initialOffset))
        }), 1), this.service.state.context.events.find(LL) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(CC, DC) {
        return this.emitter.on(CC, DC), this
      }
      off(CC, DC) {
        return this.emitter.off(CC, DC), this
      }
      setConfig(CC) {
        Object.keys(CC).forEach((DC => {
          CC[DC], this.config[DC] = CC[DC]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof CC.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: CC.speed
          }
        }), "undefined" !== typeof CC.mouseTail && (!1 === CC.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const CC = this.service.state.context.events[0],
          DC = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: CC.timestamp,
          endTime: DC.timestamp,
          totalTime: DC.timestamp - CC.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: CC,
          events: DC
        } = this.service.state.context;
        return CC - DC[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var DC, lC;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: CC
          }
        }), null == (lC = null == (DC = this.iframe.contentDocument) ? void 0 : DC.getElementsByTagName("html")[0]) || lC.classList.remove("rrweb-paused"), this.emitter.emit(eA.Start)
      }
      pause(CC) {
        var DC, lC;
        void 0 === CC && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof CC && (this.play(CC), this.service.send({
          type: "PAUSE"
        })), null == (lC = null == (DC = this.iframe.contentDocument) ? void 0 : DC.getElementsByTagName("html")[0]) || lC.classList.add("rrweb-paused"), this.emitter.emit(eA.Pause)
      }
      resume() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(CC), this.emitter.emit(eA.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(eA.Destroy)
      }
      startLive(CC) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: CC
          }
        })
      }
      addEvent(CC) {
        const DC = this.config.unpackFn ? this.config.unpackFn(CC) : CC;
        LL(DC) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: DC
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
        this.cache = Yl()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(CC) {
          var DC;
          if (!CC.root.isConnected) throw new Error(Nl);
          const lC = CC.root.ownerDocument.createElement("iframe");
          for (const [aC, PC] of Object.entries(CC.iframeAttributes || {})) "sandbox" !== aC && lC.setAttribute(aC, PC);
          lC.setAttribute("sandbox", "allow-same-origin"), CC.root.appendChild(lC);
          const oC = lC.contentDocument;
          if (!oC || !lC.contentWindow) throw null == (DC = lC.parentNode) || DC.removeChild(lC), new Error(Nl);
          return pl.add(oC), lC
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (UK(this.iframe.contentWindow, this.iframe.contentDocument), QA(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const lC = [],
          oC = new Set,
          aC = (DC, aC) => {
            if ("DIALOG" === DC.nodeName && oC.add(DC), this.collectIframeAndAttachDocument(lC, DC), this.mediaManager.isSupportedMediaElement(DC)) {
              const {
                events: lC
              } = this.service.state.context;
              this.mediaManager.addMediaElements(DC, CC.timestamp - lC[0].timestamp, this.mirror)
            }
            for (const CC of this.config.plugins || []) CC.onBuild && CC.onBuild(DC, {
              id: aC,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Po(CC.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: aC,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), aC(this.iframe.contentDocument, CC.data.node.id);
        for (const {
            mutationInQueue: KC,
            builtNode: LC
          }
          of lC) this.attachDocumentToIframe(KC, LC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== KC));
        const {
          documentElement: PC,
          head: AC
        } = this.iframe.contentDocument;
        this.insertStyleRules(PC, AC), oC.forEach((CC => oL(CC))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(eA.FullsnapshotRebuilded, CC), DC || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(CC, DC) {
        var lC;
        const oC = (aC = this.config.blockClass, [`.${aC} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var aC;
        if (this.config.pauseAnimation && oC.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), oC.length)
          if (this.usingVirtualDom) {
            const lC = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(lC, FP(lC, this.virtualDom.unserializedId)), CC.insertBefore(lC, DC), lC.rules.push({
              source: UA.StyleSheetRule,
              adds: oC.map(((CC, DC) => ({
                rule: CC,
                index: DC
              })))
            })
          } else {
            const aC = document.createElement("style");
            CC.insertBefore(aC, DC);
            for (let CC = 0; CC < oC.length; CC++) null == (lC = aC.sheet) || lC.insertRule(oC[CC], CC)
          }
      }
      attachDocumentToIframe(CC, DC) {
        const lC = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          oC = [],
          aC = new Set,
          PC = (CC, PC) => {
            "DIALOG" === CC.nodeName && aC.add(CC), this.collectIframeAndAttachDocument(oC, CC);
            const AC = lC.getMeta(CC);
            if ((null == AC ? void 0 : AC.type) === qA.Element && "HTML" === (null == AC ? void 0 : AC.tagName.toUpperCase())) {
              const {
                documentElement: CC,
                head: lC
              } = DC.contentDocument;
              this.insertStyleRules(CC, lC)
            }
            if (!this.usingVirtualDom)
              for (const DC of this.config.plugins || []) DC.onBuild && DC.onBuild(CC, {
                id: PC,
                replayer: this
              })
          };
        ao(CC.node, {
          doc: DC.contentDocument,
          mirror: lC,
          hackCss: !0,
          skipChild: !1,
          afterAppend: PC,
          cache: this.cache
        }), PC(DC.contentDocument, CC.node.id);
        for (const {
            mutationInQueue: AC,
            builtNode: KC
          }
          of oC) this.attachDocumentToIframe(AC, KC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== AC));
        aC.forEach((CC => oL(CC)))
      }
      collectIframeAndAttachDocument(CC, DC) {
        if (iA(DC, this.mirror)) {
          const lC = this.newDocumentQueue.find((CC => CC.parentId === this.mirror.getId(DC)));
          lC && CC.push({
            mutationInQueue: lC,
            builtNode: DC
          })
        }
      }
      waitForStylesheetLoad() {
        var CC;
        const DC = null == (CC = this.iframe.contentDocument) ? void 0 : CC.head;
        if (DC) {
          const CC = new Set;
          let lC, oC = this.service.state;
          const aC = () => {
            oC = this.service.state
          };
          this.emitter.on(eA.Start, aC), this.emitter.on(eA.Pause, aC);
          const PC = () => {
            this.emitter.off(eA.Start, aC), this.emitter.off(eA.Pause, aC)
          };
          DC.querySelectorAll('link[rel="stylesheet"]').forEach((DC => {
            DC.sheet || (CC.add(DC), DC.addEventListener("load", (() => {
              CC.delete(DC), 0 === CC.size && -1 !== lC && (oC.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(eA.LoadStylesheetEnd), lC && clearTimeout(lC), PC())
            })))
          })), CC.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(eA.LoadStylesheetStart), lC = setTimeout((() => {
            oC.matches("playing") && this.play(this.getCurrentTime()), lC = -1, PC()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const CC = [];
        for (const DC of this.service.state.context.events)
          if (DC.type === ZA.IncrementalSnapshot && DC.data.source === UA.CanvasMutation) {
            CC.push(this.deserializeAndPreloadCanvasEvents(DC.data, DC));
            ("commands" in DC.data ? DC.data.commands : [DC.data]).forEach((CC => {
              this.preloadImages(CC, DC)
            }))
          } return Promise.all(CC)
      }
      preloadImages(CC, DC) {
        if ("drawImage" === CC.property && "string" === typeof CC.args[0] && !this.imageMap.has(DC)) {
          const CC = document.createElement("canvas"),
            DC = CC.getContext("2d"),
            lC = null == DC ? void 0 : DC.createImageData(CC.width, CC.height);
          null == DC || DC.putImageData(lC, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(CC, DC) {
        if (!this.canvasEventMap.has(DC)) {
          const lC = {
            isUnchanged: !0
          };
          if ("commands" in CC) {
            const oC = await Promise.all(CC.commands.map((async CC => {
              const DC = await Promise.all(CC.args.map(NK(this.imageMap, null, lC)));
              return {
                ...CC,
                args: DC
              }
            })));
            !1 === lC.isUnchanged && this.canvasEventMap.set(DC, {
              ...CC,
              commands: oC
            })
          } else {
            const oC = await Promise.all(CC.args.map(NK(this.imageMap, null, lC)));
            !1 === lC.isUnchanged && this.canvasEventMap.set(DC, {
              ...CC,
              args: oC
            })
          }
        }
      }
      applyIncremental(CC, DC) {
        var lC, oC, aC;
        const {
          data: PC
        } = CC;
        switch (PC.source) {
          case UA.Mutation:
            try {
              this.applyMutation(PC, DC)
            } catch (AC) {
              this.warn(`Exception in mutation ${AC.message||AC}`, PC)
            }
            break;
          case UA.Drag:
          case UA.TouchMove:
          case UA.MouseMove:
            if (DC) {
              const CC = PC.positions[PC.positions.length - 1];
              this.mousePos = {
                x: CC.x,
                y: CC.y,
                id: CC.id,
                debugData: PC
              }
            } else PC.positions.forEach((lC => {
              const oC = {
                doAction: () => {
                  this.moveAndHover(lC.x, lC.y, lC.id, DC, PC)
                },
                delay: lC.timeOffset + CC.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(oC)
            })), this.timer.addAction({
              doAction() {},
              delay: CC.delay - (null == (lC = PC.positions[0]) ? void 0 : lC.timeOffset)
            });
            break;
          case UA.MouseInteraction: {
            if (-1 === PC.id) break;
            const CC = new Event(sC(TA[PC.type])),
              lC = this.mirror.naC(PC.id);
            if (!lC) return this.debugNodeNotFound(PC, PC.id);
            this.emitter.emit(eA.MouseInteraction, {
              type: PC.type,
              target: lC
            });
            const {
              triggerFocus: oC
            } = this.config;
            switch (PC.type) {
              case TA.Blur:
                "blur" in lC && lC.blur();
                break;
              case TA.Focus:
                oC && lC.focus && lC.focus({
                  preventScroll: !0
                });
                break;
              case TA.Click:
              case TA.TouchStart:
              case TA.TouchEnd:
              case TA.MouseDown:
              case TA.MouseUp:
                DC ? (PC.type === TA.TouchStart ? this.touchActive = !0 : PC.type === TA.TouchEnd && (this.touchActive = !1), PC.type === TA.MouseDown ? this.lastMouseDownEvent = [lC, CC] : PC.type === TA.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: PC.x || 0,
                  y: PC.y || 0,
                  id: PC.id,
                  debugData: PC
                }) : (PC.type === TA.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(PC.x || 0, PC.y || 0, PC.id, DC, PC), PC.type === TA.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : PC.type === TA.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : PC.type === TA.TouchEnd ? this.mouse.classList.remove("touch-active") : lC.dispatchEvent(CC));
                break;
              case TA.TouchCancel:
                DC ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                lC.dispatchEvent(CC)
            }
            break
          }
          case UA.Scroll:
            if (-1 === PC.id) break;
            if (this.usingVirtualDom) {
              const CC = this.virtualDom.mirror.naC(PC.id);
              if (!CC) return this.debugNodeNotFound(PC, PC.id);
              CC.scrollData = PC;
              break
            }
            this.applyScroll(PC, DC);
            break;
          case UA.ViewportResize:
            this.emitter.emit(eA.Resize, {
              width: PC.width,
              height: PC.height
            });
            break;
          case UA.Input:
            if (-1 === PC.id) break;
            if (this.usingVirtualDom) {
              const CC = this.virtualDom.mirror.naC(PC.id);
              if (!CC) return this.debugNodeNotFound(PC, PC.id);
              CC.inputData = PC;
              break
            }
            this.applyInput(PC);
            break;
          case UA.MediaInteraction: {
            const DC = this.usingVirtualDom ? this.virtualDom.mirror.naC(PC.id) : this.mirror.naC(PC.id);
            if (!DC) return this.debugNodeNotFound(PC, PC.id);
            const lC = DC,
              {
                events: oC
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: lC,
              timeOffset: CC.timestamp - oC[0].timestamp,
              mutation: PC
            });
            break
          }
          case UA.StyleSheetRule:
          case UA.StyleDeclaration:
            this.usingVirtualDom ? PC.styleId ? this.constructedStyleMutations.push(PC) : PC.id && (null == (oC = this.virtualDom.mirror.naC(PC.id)) || oC.rules.push(PC)) : this.applyStyleSheetMutation(PC);
            break;
          case UA.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const DC = this.virtualDom.mirror.naC(PC.id);
              if (!DC) return this.debugNodeNotFound(PC, PC.id);
              DC.canvasMutations.push({
                event: CC,
                mutation: PC
              })
            } else {
              const DC = this.mirror.naC(PC.id);
              if (!DC) return this.debugNodeNotFound(PC, PC.id);
              DL({
                event: CC,
                mutation: PC,
                target: DC,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case UA.Font:
            try {
              const CC = new FontFace(PC.family, PC.buffer ? new Uint8Array(JSON.parse(PC.fontSource)) : PC.fontSource, PC.descriptors);
              null == (aC = this.iframe.contentDocument) || aC.fonts.add(CC)
            } catch (AC) {
              this.warn(AC)
            }
            break;
          case UA.Selection:
            if (DC) {
              this.lastSelectionData = PC;
              break
            }
            this.applySelection(PC);
            break;
          case UA.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(PC) : this.applyAdoptedStyleSheet(PC)
        }
      }
      applyMutation(CC, DC) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && DC && (this.usingVirtualDom = !0, qP(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const LC in this.legacy_missingNodeRetryMap) try {
            const CC = this.legacy_missingNodeRetryMap[LC],
              DC = eP(CC.node, this.virtualDom, this.mirror);
            DC && (CC.node = DC)
          } catch (KC) {
            this.warn(KC)
          }
        const lC = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        CC.removes = CC.removes.filter((DC => !!lC.naC(DC.id) || (this.warnNodeNotFound(CC, DC.id), !1))), CC.removes.forEach((DC => {
          var oC;
          const aC = lC.naC(DC.id);
          if (!aC) return;
          let PC = lC.naC(DC.parentId);
          if (!PC) return this.warnNodeNotFound(CC, DC.parentId);
          if (DC.isShadow && EA(PC) && (PC = PC.shadowRoot), lC.removeNodeFromMap(aC), PC) try {
            PC.removeChild(aC), this.usingVirtualDom && "#text" === aC.nodeName && "STYLE" === PC.nodeName && (null == (oC = PC.rules) ? void 0 : oC.length) > 0 && (PC.rules = [])
          } catch (KC) {
            if (!(KC instanceof DOMException)) throw KC;
            this.warn("parent could not remove child in mutation", PC, aC, CC)
          }
        }));
        const oC = {
            ...this.legacy_missingNodeRetryMap
          },
          aC = [],
          PC = CC => {
            var DC, PC;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let AC = lC.naC(CC.parentId);
            if (!AC) return CC.node.type === qA.Document ? this.newDocumentQueue.push(CC) : aC.push(CC);
            CC.node.isShadow && (EA(AC) || AC.attachShadow({
              mode: "open"
            }), AC = AC.shadowRoot);
            let KC = null,
              LC = null;
            if (CC.previousId && (KC = lC.naC(CC.previousId)), CC.nextId && (LC = lC.naC(CC.nextId)), (CC => {
                let DC = null;
                return CC.nextId && (DC = lC.naC(CC.nextId)), null !== CC.nextId && void 0 !== CC.nextId && -1 !== CC.nextId && !DC
              })(CC)) return aC.push(CC);
            if (CC.node.rootId && !lC.naC(CC.node.rootId)) return;
            const vC = CC.node.rootId ? lC.naC(CC.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (iA(AC, lC)) return void this.attachDocumentToIframe(CC, AC);
            const bC = (CC, DC) => {
                if (!this.usingVirtualDom) {
                  oL(CC);
                  for (const lC of this.config.plugins || []) lC.onBuild && lC.onBuild(CC, {
                    id: DC,
                    replayer: this
                  })
                }
              },
              cC = ao(CC.node, {
                doc: vC,
                mirror: lC,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: bC
              });
            if (-1 === CC.previousId || -1 === CC.nextId) return void(oC[CC.node.id] = {
              node: cC,
              mutation: CC
            });
            const hC = lC.getMeta(AC);
            if (hC && hC.type === qA.Element && CC.node.type === qA.Text) {
              const CC = Array.isArray(AC.childNodes) ? AC.childNodes : Array.from(AC.childNodes);
              if ("textarea" === hC.tagName)
                for (const DC of CC) DC.nodeType === AC.TEXT_NODE && AC.removeChild(DC);
              else if ("style" === hC.tagName && 1 === CC.length)
                for (const DC of CC) DC.nodeType !== AC.TEXT_NODE || lC.hasNode(DC) || (cC.textContent = DC.textContent, AC.removeChild(DC))
            } else if ((null == hC ? void 0 : hC.type) === qA.Document) {
              const lC = AC;
              CC.node.type === qA.DocumentType && (null == (DC = lC.childNodes[0]) ? void 0 : DC.nodeType) === Node.DOCUMENT_TYPE_NODE && lC.removeChild(lC.childNodes[0]), "HTML" === cC.nodeName && lC.documentElement && lC.removeChild(lC.documentElement)
            }
            if (KC && KC.nextSibling && KC.nextSibling.parentNode ? AC.insertBefore(cC, KC.nextSibling) : LC && LC.parentNode ? AC.contains(LC) ? AC.insertBefore(cC, LC) : AC.insertBefore(cC, null) : AC.appendChild(cC), bC(cC, CC.node.id), this.usingVirtualDom && "#text" === cC.nodeName && "STYLE" === AC.nodeName && (null == (PC = AC.rules) ? void 0 : PC.length) > 0 && (AC.rules = []), iA(cC, this.mirror)) {
              const CC = this.mirror.getId(cC),
                DC = this.newDocumentQueue.find((DC => DC.parentId === CC));
              DC && (this.attachDocumentToIframe(DC, cC), this.newDocumentQueue = this.newDocumentQueue.filter((CC => CC !== DC)))
            }(CC.previousId || CC.nextId) && this.legacy_resolveMissingNode(oC, AC, cC, CC)
          };
        CC.adds.forEach((CC => {
          PC(CC)
        }));
        const AC = Date.now();
        for (; aC.length;) {
          const CC = rA(aC);
          if (aC.length = 0, Date.now() - AC > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", CC);
            break
          }
          for (const DC of CC) {
            lC.naC(DC.value.parentId) ? yA(DC, (CC => {
              PC(CC)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", DC)
          }
        }
        Object.keys(oC).length && Object.assign(this.legacy_missingNodeRetryMap, oC), wA(CC.texts).forEach((DC => {
          var oC;
          const aC = lC.naC(DC.id);
          if (!aC) {
            if (CC.removes.find((CC => CC.id === DC.id))) return;
            return this.warnNodeNotFound(CC, DC.id)
          }
          const PC = aC.parentElement;
          if (DC.value && PC && "STYLE" === PC.tagName ? aC.textContent = zl(DC.value, this.cache) : aC.textContent = DC.value, this.usingVirtualDom) {
            const CC = aC.parentNode;
            (null == (oC = null == CC ? void 0 : CC.rules) ? void 0 : oC.length) > 0 && (CC.rules = [])
          }
        })), CC.attributes.forEach((DC => {
          var oC;
          const aC = lC.naC(DC.id);
          if (!aC) {
            if (CC.removes.find((CC => CC.id === DC.id))) return;
            return this.warnNodeNotFound(CC, DC.id)
          }
          for (const CC in DC.attributes)
            if ("string" === typeof CC) {
              const AC = DC.attributes[CC];
              if (null === AC) aC.removeAttribute(CC), "open" === CC && aL(aC, DC);
              else if ("string" === typeof AC) try {
                if ("_cssText" === CC && ("LINK" === aC.nodeName || "STYLE" === aC.nodeName)) try {
                  const CC = lC.getMeta(aC),
                    oC = ao({
                      ...CC,
                      attributes: {
                        ...CC.attributes,
                        ...DC.attributes
                      }
                    }, {
                      doc: aC.ownerDocument,
                      mirror: lC,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(CC.attributes, DC.attributes);
                  const PC = aC.nextSibling,
                    AC = aC.parentNode;
                  if (oC && AC) {
                    AC.removeChild(aC), AC.insertBefore(oC, PC), lC.replace(DC.id, oC);
                    break
                  }
                } catch (PC) {}
                if ("value" === CC && "TEXTAREA" === aC.nodeName) {
                  const CC = aC;
                  CC.childNodes.forEach((DC => CC.removeChild(DC)));
                  const DC = null == (oC = aC.ownerDocument) ? void 0 : oC.createTextNode(AC);
                  DC && CC.appendChild(DC)
                } else aC.setAttribute(CC, AC);
                "rr_open_mode" === CC && "DIALOG" === aC.nodeName && oL(aC, DC)
              } catch (KC) {
                this.warn("An error occurred may due to the checkout feature.", KC)
              } else if ("style" === CC) {
                const CC = AC,
                  DC = aC;
                for (const lC in CC)
                  if (!1 === CC[lC]) DC.style.removeProperty(lC);
                  else if (CC[lC] instanceof Array) {
                  const oC = CC[lC];
                  DC.style.setProperty(lC, oC[0], oC[1])
                } else {
                  const oC = CC[lC];
                  DC.style.setProperty(lC, oC)
                }
              }
            }
        }))
      }
      applyScroll(CC, DC) {
        var lC, oC;
        const aC = this.mirror.naC(CC.id);
        if (!aC) return this.debugNodeNotFound(CC, CC.id);
        const PC = this.mirror.getMeta(aC);
        if (aC === this.iframe.contentDocument) null == (lC = this.iframe.contentWindow) || lC.scrollTo({
          top: CC.y,
          left: CC.x,
          behavior: DC ? "auto" : "smooth"
        });
        else if ((null == PC ? void 0 : PC.type) === qA.Document) null == (oC = aC.defaultView) || oC.scrollTo({
          top: CC.y,
          left: CC.x,
          behavior: DC ? "auto" : "smooth"
        });
        else try {
          aC.scrollTo({
            top: CC.y,
            left: CC.x,
            behavior: DC ? "auto" : "smooth"
          })
        } catch (AC) {}
      }
      applyInput(CC) {
        const DC = this.mirror.naC(CC.id);
        if (!DC) return this.debugNodeNotFound(CC, CC.id);
        try {
          DC.checked = CC.isChecked, DC.value = CC.text
        } catch (lC) {}
      }
      applySelection(CC) {
        try {
          const DC = new Set,
            lC = CC.Ey.map((CC => {
              let {
                start: lC,
                startOffset: oC,
                end: aC,
                endOffset: PC
              } = CC;
              const AC = this.mirror.naC(lC),
                KC = this.mirror.naC(aC);
              if (!AC || !KC) return;
              const LC = new Range;
              LC.setStart(AC, oC), LC.setEnd(KC, PC);
              const vC = AC.ownerDocument,
                bC = null == vC ? void 0 : vC.getSelection();
              return bC && DC.add(bC), {
                range: LC,
                selection: bC
              }
            }));
          DC.forEach((CC => CC.removeAllRanges())), lC.forEach((CC => {
            var DC;
            return CC && (null == (DC = CC.selection) ? void 0 : DC.addRange(CC.range))
          }))
        } catch (DC) {}
      }
      applyStyleSheetMutation(CC) {
        var DC;
        let lC = null;
        CC.styleId ? lC = this.styleMirror.getStyle(CC.styleId) : CC.id && (lC = (null == (DC = this.mirror.naC(CC.id)) ? void 0 : DC.sheet) || null), lC && (CC.source === UA.StyleSheetRule ? this.applyStyleSheetRule(CC, lC) : CC.source === UA.StyleDeclaration && this.applyStyleDeclaration(CC, lC))
      }
      applyStyleSheetRule(CC, DC) {
        var lC, oC, aC, PC;
        if (null == (lC = CC.adds) || lC.forEach((CC => {
            let {
              rule: lC,
              index: oC
            } = CC;
            try {
              if (Array.isArray(oC)) {
                const {
                  positions: CC,
                  index: aC
                } = nA(oC), PC = xA(DC.cssRules, CC);
                null == PC || PC.insertRule(lC, aC)
              } else {
                const CC = void 0 === oC ? void 0 : Math.min(oC, DC.cssRules.length);
                null == DC || DC.insertRule(lC, CC)
              }
            } catch (aC) {}
          })), null == (oC = CC.removes) || oC.forEach((CC => {
            let {
              index: lC
            } = CC;
            try {
              if (Array.isArray(lC)) {
                const {
                  positions: CC,
                  index: oC
                } = nA(lC), aC = xA(DC.cssRules, CC);
                null == aC || aC.deleteRule(oC || 0)
              } else null == DC || DC.deleteRule(lC)
            } catch (oC) {}
          })), "string" === typeof CC.replace) try {
          null == (aC = DC.replace) || aC.call(DC, CC.replace)
        } catch (AC) {}
        if ("string" === typeof CC.replaceSync) try {
          null == (PC = DC.replaceSync) || PC.call(DC, CC.replaceSync)
        } catch (AC) {}
      }
      applyStyleDeclaration(CC, DC) {
        if (CC.set) {
          const lC = xA(DC.rules, CC.index);
          (null == lC ? void 0 : lC.style) && lC.style.setProperty(CC.set.property, CC.set.value, CC.set.priority)
        }
        if (CC.remove) {
          const lC = xA(DC.rules, CC.index);
          (null == lC ? void 0 : lC.style) && lC.style.removeProperty(CC.remove.property)
        }
      }
      applyAdoptedStyleSheet(CC) {
        var DC;
        const lC = this.mirror.naC(CC.id);
        if (!lC) return;
        null == (DC = CC.styles) || DC.forEach((CC => {
          var DC;
          let oC = null,
            aC = null;
          if (EA(lC) ? aC = (null == (DC = lC.ownerDocument) ? void 0 : DC.defaultView) || null : "#document" === lC.nodeName && (aC = lC.defaultView), aC) try {
            oC = new aC.CSSStyleSheet, this.styleMirror.add(oC, CC.styleId), this.applyStyleSheetRule({
              source: UA.StyleSheetRule,
              adds: CC.rules
            }, oC)
          } catch (PC) {}
        }));
        let oC = 0;
        const aC = (CC, DC) => {
          const lC = DC.map((CC => this.styleMirror.getStyle(CC))).filter((CC => null !== CC));
          EA(CC) ? CC.shadowRoot.adoptedStyleSheets = lC : "#document" === CC.nodeName && (CC.adoptedStyleSheets = lC), lC.length !== DC.length && oC < 10 && (setTimeout((() => aC(CC, DC)), 0 + 100 * oC), oC++)
        };
        aC(lC, CC.styleIds)
      }
      legacy_resolveMissingNode(CC, DC, lC, oC) {
        const {
          previousId: aC,
          nextId: PC
        } = oC, AC = aC && CC[aC], KC = PC && CC[PC];
        if (AC) {
          const {
            node: oC,
            mutation: aC
          } = AC;
          DC.insertBefore(oC, lC), delete CC[aC.node.id], delete this.legacy_missingNodeRetryMap[aC.node.id], (aC.previousId || aC.nextId) && this.legacy_resolveMissingNode(CC, DC, oC, aC)
        }
        if (KC) {
          const {
            node: oC,
            mutation: aC
          } = KC;
          DC.insertBefore(oC, lC.nextSibling), delete CC[aC.node.id], delete this.legacy_missingNodeRetryMap[aC.node.id], (aC.previousId || aC.nextId) && this.legacy_resolveMissingNode(CC, DC, oC, aC)
        }
      }
      moveAndHover(CC, DC, lC, oC, aC) {
        const PC = this.mirror.naC(lC);
        if (!PC) return this.debugNodeNotFound(aC, lC);
        const AC = RA(PC, this.iframe),
          KC = CC * AC.absoluteScale + AC.x,
          LC = DC * AC.absoluteScale + AC.y;
        this.mouse.style.left = `${KC}px`, this.mouse.style.top = `${LC}px`, oC || this.drawMouseTail({
          x: KC,
          y: LC
        }), this.hoverElements(PC)
      }
      drawMouseTail(CC) {
        if (!this.mouseTail) return;
        const {
          lineCap: DC,
          lineWidth: lC,
          strokeStyle: oC,
          duration: aC
        } = !0 === this.config.mouseTail ? KL : Object.assign({}, KL, this.config.mouseTail), PC = () => {
          if (!this.mouseTail) return;
          const CC = this.mouseTail.getContext("2d");
          CC && this.tailPositions.length && (CC.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), CC.beginPath(), CC.lineWidth = lC, CC.lineCap = DC, CC.strokeStyle = oC, CC.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((DC => CC.lineTo(DC.x, DC.y))), CC.stroke())
        };
        this.tailPositions.push(CC), PC(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((DC => DC !== CC)), PC()
        }), aC / this.speedService.state.context.timer.speed)
      }
      hoverElements(CC) {
        var DC;
        null == (DC = this.lastHoveredRootNode || this.iframe.contentDocument) || DC.querySelectorAll(".\\:hover").forEach((CC => {
          CC.classList.remove(":hover")
        })), this.lastHoveredRootNode = CC.getRootNode();
        let lC = CC;
        for (; lC;) lC.classList && lC.classList.add(":hover"), lC = lC.parentElement
      }
      isUserInteraction(CC) {
        return CC.type === ZA.IncrementalSnapshot && (CC.data.source > UA.Mutation && CC.data.source <= UA.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(eA.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(CC, DC) {
        this.warn(`Node with id '${DC}' not found. `, CC)
      }
      warnCanvasMutationFailed(CC, DC) {
        this.warn("Has error on canvas update", DC, "canvas mutation:", CC)
      }
      debugNodeNotFound(CC, DC) {
        this.debug(`Node with id '${DC}' not found. `, CC)
      }
      warn() {
        if (this.config.showWarning) {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.config.logger.warn(AL, ...DC)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var CC = arguments.length, DC = new Array(CC), lC = 0; lC < CC; lC++) DC[lC] = arguments[lC];
          this.config.logger.log(AL, ...DC)
        }
      }
    }
    const {
      addCustomEvent: bL
    } = ZK, {
      freezePage: cL
    } = ZK, {
      takeFullSnapshot: hL
    } = ZK
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);