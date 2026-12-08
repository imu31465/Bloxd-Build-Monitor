/*! For license information please see i61msn.336.29801ab0.chunk.js.LICENSE.txt */
export const id = 336;
export const ids = [336];
export const modules = {
  45034: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => rS,
      g: () => XS,
      i: () => oS,
      m: () => gl
    });
    var AP, fP = Object.defineProperty,
      sP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? fP(PP, JP, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: RP
      }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
      SP = Object.defineProperty,
      GP = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? SP(PP, JP, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: RP
      }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
      lP = (PP => (PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP))(lP || {});
    const wP = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      IP = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      gP = {},
      jP = {};

    function vP(PP) {
      if (gP[PP]) return gP[PP];
      const JP = globalThis[PP],
        RP = JP.prototype,
        AP = PP in wP ? wP[PP] : void 0,
        fP = Boolean(AP && AP.every((PP => {
          var JP, AP;
          return Boolean(null == (AP = null == (JP = Object.getOwnPropertyDescriptor(RP, PP)) ? void 0 : JP.get) ? void 0 : AP.toString().includes("[native code]"))
        }))),
        sP = PP in IP ? IP[PP] : void 0,
        SP = Boolean(sP && sP.every((PP => {
          var JP;
          return "function" === typeof RP[PP] && (null == (JP = RP[PP]) ? void 0 : JP.toString().includes("[native code]"))
        })));
      if (fP && SP && !globalThis.Zone) return gP[PP] = JP.prototype, JP.prototype;
      try {
        const AP = document.createElement("iframe");
        AP.style.display = "none", document.body.appendChild(AP);
        const fP = AP.contentWindow;
        if (!fP) return JP.prototype;
        const sP = fP[PP].prototype;
        if (!sP) return AP.remove(), RP;
        const SP = navigator.userAgent;
        return SP.includes("Safari") && !SP.includes("Chrome") ? (AP.classList.add("rr-block"), AP.setAttribute("__rrwebUntaintedMutationObserver", ""), jP[PP] = () => AP.remove()) : AP.remove(), gP[PP] = sP
      } catch {
        return RP
      }
    }
    const yP = {};

    function zP(PP, JP, RP) {
      var AP, fP;
      const sP = null == (AP = yP[PP]) ? void 0 : AP[RP];
      if (sP) return sP.call(JP);
      const SP = vP(PP),
        GP = null == (fP = Object.getOwnPropertyDescriptor(SP, RP)) ? void 0 : fP.get;
      return GP ? ((yP[PP] || (yP[PP] = {}))[RP] = GP, GP.call(JP)) : JP[RP]
    }
    const pP = {};

    function xP(PP, JP, RP) {
      const AP = `${PP}.${String(RP)}`;
      if (pP[AP]) return pP[AP].bind(JP);
      const fP = vP(PP)[RP];
      return "function" !== typeof fP ? JP[RP] : (pP[AP] = fP, fP.bind(JP))
    }
    let LP = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (LP = () => (new Date).getTime());
    const HP = {
      ownerDocument: function(PP) {
        return zP("Node", PP, "ownerDocument")
      },
      childNodes: function(PP) {
        return zP("Node", PP, "childNodes")
      },
      parentNode: function(PP) {
        return zP("Node", PP, "parentNode")
      },
      parentElement: function(PP) {
        return zP("Node", PP, "parentElement")
      },
      textContent: function(PP) {
        return zP("Node", PP, "textContent")
      },
      firstChild: function(PP) {
        return zP("Node", PP, "firstChild")
      },
      lastChild: function(PP) {
        return zP("Node", PP, "lastChild")
      },
      nextSibling: function(PP) {
        return zP("Node", PP, "nextSibling")
      },
      previousSibling: function(PP) {
        return zP("Node", PP, "previousSibling")
      },
      contains: function(PP, JP) {
        return xP("Node", PP, "contains")(JP)
      },
      getRootNode: function(PP) {
        return xP("Node", PP, "getRootNode")()
      },
      host: function(PP) {
        return PP && "host" in PP ? zP("ShadowRoot", PP, "host") : null
      },
      styleSheets: function(PP) {
        return PP.styleSheets
      },
      shadowRoot: function(PP) {
        return PP && "shadowRoot" in PP ? zP("Element", PP, "shadowRoot") : null
      },
      querySelector: function(PP, JP) {
        return zP("Element", PP, "querySelector")(JP)
      },
      querySelectorAll: function(PP, JP) {
        return zP("Element", PP, "querySelectorAll")(JP)
      },
      nowTimestamp: LP,
      mutationObserverCtor: function() {
        return [vP("MutationObserver").constructor, jP.MutationObserver ?? (() => {})]
      },
      patch: function(PP, JP, RP) {
        try {
          if (!(JP in PP)) return () => {};
          const AP = PP[JP],
            fP = RP(AP);
          return "function" === typeof fP && (fP.prototype = fP.prototype || {}, Object.defineProperties(fP, {
            __rrweb_original__: {
              enumerable: !1,
              value: AP
            }
          })), PP[JP] = fP, () => {
            PP[JP] = AP
          }
        } catch {
          return () => {}
        }
      }
    };

    function ZP(PP) {
      return PP.nodeType === PP.ELEMENT_NODE
    }

    function nP(PP) {
      const JP = PP && "host" in PP && "mode" in PP && HP.host(PP) || null;
      return Boolean(JP && "shadowRoot" in JP && HP.shadowRoot(JP) === PP)
    }

    function DP(PP) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(PP)
    }

    function TP(PP) {
      try {
        const RP = PP.rules || PP.cssRules;
        if (!RP) return null;
        let AP = PP.href;
        !AP && PP.ownerNode && (AP = PP.ownerNode.baseURI);
        const fP = Array.from(RP, (PP => hP(PP, AP))).join("");
        return (JP = fP).includes(" background-clip: text;") && !JP.includes(" -webkit-background-clip: text;") && (JP = JP.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JP
      } catch (RP) {
        return null
      }
      var JP
    }

    function hP(PP, JP) {
      if (function(PP) {
          return "styleSheet" in PP
        }(PP)) {
        let JP;
        try {
          JP = TP(PP.styleSheet) || function(PP) {
            const {
              cssText: JP
            } = PP;
            if (JP.split('"').length < 3) return JP;
            const RP = ["@import", `url(${JSON.stringify(PP.href)})`];
            return "" === PP.layerName ? RP.push("layer") : PP.layerName && RP.push(`layer(${PP.layerName})`), PP.supportsText && RP.push(`supports(${PP.supportsText})`), PP.media.length && RP.push(PP.media.mediaText), RP.join(" ") + ";"
          }(PP)
        } catch (RP) {
          JP = PP.cssText
        }
        return PP.styleSheet.href ? FP(JP, PP.styleSheet.href) : JP
      } {
        let RP = PP.cssText;
        return function(PP) {
          return "selectorText" in PP
        }(PP) && PP.selectorText.includes(":") && (RP = function(PP) {
          const JP = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return PP.replace(JP, "$1\\$2")
        }(RP)), JP ? FP(RP, JP) : RP
      }
    }
    class aP {
      constructor() {
        GP(this, "idNodeMap", new Map), GP(this, "nodeMetaMap", new WeakMap)
      }
      getId(PP) {
        var JP;
        if (!PP) return -1;
        return (null == (JP = this.getMeta(PP)) ? void 0 : JP.id) ?? -1
      }
      hSP(PP) {
        return this.idNodeMap.get(PP) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(PP) {
        return this.nodeMetaMap.get(PP) || null
      }
      removeNodeFromMap(PP) {
        const JP = this.getId(PP);
        this.idNodeMap.delete(JP), PP.childNodes && PP.childNodes.forEach((PP => this.removeNodeFromMap(PP)))
      }
      has(PP) {
        return this.idNodeMap.has(PP)
      }
      hasNode(PP) {
        return this.nodeMetaMap.has(PP)
      }
      add(PP, JP) {
        const RP = JP.id;
        this.idNodeMap.set(RP, PP), this.nodeMetaMap.set(PP, JP)
      }
      replace(PP, JP) {
        const RP = this.hSP(PP);
        if (RP) {
          const PP = this.nodeMetaMap.get(RP);
          PP && this.nodeMetaMap.set(JP, PP)
        }
        this.idNodeMap.set(PP, JP)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function YP() {
      return new aP
    }

    function iP(PP) {
      let {
        element: JP,
        maskInputOptions: RP,
        tagName: AP,
        type: fP,
        value: sP,
        maskInputFn: SP
      } = PP, GP = sP || "";
      const lP = fP && WP(fP);
      return (RP[AP.toLowerCase()] || lP && RP[lP]) && (GP = SP ? SP(GP, JP) : "*".repeat(GP.length)), GP
    }

    function WP(PP) {
      return PP.toLowerCase()
    }
    const mP = "__rrweb_original__";

    function OP(PP) {
      const JP = PP.type;
      return PP.hasAttribute("data-rr-is-password") ? "password" : JP ? WP(JP) : null
    }

    function rP(PP, JP) {
      let RP;
      try {
        RP = new URL(PP, JP ?? window.location.href)
      } catch (fP) {
        return null
      }
      const AP = RP.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == AP ? void 0 : AP[1]) ?? null
    }
    const XP = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      oP = /^(?:[a-z+]+:)?\/\//i,
      NP = /^www\..*/i,
      cP = /^(data:)([^,]*),(.*)/i;

    function FP(PP, JP) {
      return (PP || "").replace(XP, ((PP, RP, AP, fP, sP, SP) => {
        const GP = AP || sP || SP,
          lP = RP || fP || "";
        if (!GP) return PP;
        if (oP.test(GP) || NP.test(GP)) return `url(${lP}${GP}${lP})`;
        if (cP.test(GP)) return `url(${lP}${GP}${lP})`;
        if ("/" === GP[0]) return `url(${lP}${function(PP){let JP="";return JP=PP.indexOf("//")>-1?PP.split("/").slice(0,3).join("/"):PP.split("/")[0],JP=JP.split("?")[0],JP}(JP)+GP}${lP})`;
        const wP = GP.split("#")[0],
          IP = GP.substring(wP.length),
          gP = JP.split("#")[0].split("/"),
          jP = wP.split("/");
        gP.pop();
        for (const JP of jP) "." !== JP && (".." === JP ? gP.pop() : gP.push(JP));
        return `url(${lP}${gP.join("/")}${IP}${lP})`
      }))
    }
    const kP = "(?:/\\*[^*]*\\*/)|[\\s;]",
      qP = new RegExp(`${kP}|\\b(0)px?`, "g"),
      eP = new RegExp(kP, "g");

    function dP(PP) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? PP.replace(eP, "") : PP.replace(qP, "$1")
    }

    function KP(PP, JP) {
      return function(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const AP = Array.from(JP.childNodes),
          fP = [];
        let sP = 0;
        if (AP.length > 1 && PP && "string" === typeof PP) {
          let JP = dP(PP, RP);
          const SP = JP.length / PP.length;
          for (let GP = 1; GP < AP.length; GP++)
            if (AP[GP].textContent && "string" === typeof AP[GP].textContent) {
              const lP = dP(AP[GP].textContent, RP),
                wP = 100;
              let IP = 3;
              for (; IP < lP.length && (lP[IP].match(/[a-zA-Z0-9]/) || -1 !== lP.indexOf(lP.substring(0, IP), 1)); IP++);
              for (; IP < lP.length; IP++) {
                let gP = lP.substring(0, IP),
                  jP = JP.split(gP),
                  vP = -1;
                if (2 === jP.length) vP = jP[0].length;
                else if (jP.length > 2 && "" === jP[0] && "" !== AP[GP - 1].textContent) vP = JP.indexOf(gP, 1);
                else if (1 === jP.length) {
                  if (gP = gP.substring(0, gP.length - 1), jP = JP.split(gP), jP.length <= 1) return fP.push(PP), fP;
                  IP = wP + 1
                } else IP === lP.length - 1 && (vP = JP.indexOf(gP));
                if (jP.length >= 2 && IP > wP) {
                  const PP = AP[GP - 1].textContent;
                  if (PP && "string" === typeof PP) {
                    const RP = dP(PP).length;
                    vP = JP.indexOf(gP, RP)
                  } - 1 === vP && (vP = jP[0].length)
                }
                if (-1 !== vP) {
                  let GP = Math.floor(vP / SP);
                  for (; GP > 0 && GP < PP.length;) {
                    if (sP += 1, sP > 50 * AP.length) return fP.push(PP), fP;
                    const lP = dP(PP.substring(0, GP), RP);
                    if (lP.length === vP) {
                      fP.push(PP.substring(0, GP)), PP = PP.substring(GP), JP = JP.substring(vP);
                      break
                    }
                    lP.length < vP ? GP += Math.max(1, Math.floor((vP - lP.length) / SP)) : GP -= Math.max(1, Math.floor((lP.length - vP) * SP))
                  }
                  break
                }
              }
            }
        }
        return fP.push(PP), fP
      }(PP, JP).join("/* rr_split */")
    }
    let BP = 1;
    const QP = new RegExp("[^a-z0-9-_:]");

    function CP() {
      return BP++
    }
    let MP, UP;
    const tP = /^[^ \t\n\r\u000c]+/,
      bP = /^[, \t\n\r\u000c]+/;
    const VP = new WeakMap;

    function EP(PP, JP) {
      return JP && "" !== JP.trim() ? PJ(PP, JP) : JP
    }

    function uP(PP) {
      return Boolean("svg" === PP.tagName || PP.ownerSVGElement)
    }

    function PJ(PP, JP) {
      let RP = VP.get(PP);
      if (RP || (RP = PP.createElement("a"), VP.set(PP, RP)), JP) {
        if (JP.startsWith("blob:") || JP.startsWith("data:")) return JP
      } else JP = "";
      return RP.setAttribute("href", JP), RP.href
    }

    function JJ(PP, JP, RP, AP) {
      return AP ? "src" === RP || "href" === RP && ("use" !== JP || "#" !== AP[0]) || "xlink:href" === RP && "#" !== AP[0] || "background" === RP && ["table", "td", "th"].includes(JP) ? EP(PP, AP) : "srcset" === RP ? function(PP, JP) {
        if ("" === JP.trim()) return JP;
        let RP = 0;

        function AP(PP) {
          let AP;
          const fP = PP.exec(JP.substring(RP));
          return fP ? (AP = fP[0], RP += AP.length, AP) : ""
        }
        const fP = [];
        for (; AP(bP), !(RP >= JP.length);) {
          let sP = AP(tP);
          if ("," === sP.slice(-1)) sP = EP(PP, sP.substring(0, sP.length - 1)), fP.push(sP);
          else {
            let AP = "";
            sP = EP(PP, sP);
            let SP = !1;
            for (;;) {
              const PP = JP.charAt(RP);
              if ("" === PP) {
                fP.push((sP + AP).trim());
                break
              }
              if (SP) ")" === PP && (SP = !1);
              else {
                if ("," === PP) {
                  RP += 1, fP.push((sP + AP).trim());
                  break
                }
                "(" === PP && (SP = !0)
              }
              AP += PP, RP += 1
            }
          }
        }
        return fP.join(", ")
      }(PP, AP) : "style" === RP ? FP(AP, PJ(PP)) : "object" === JP && "data" === RP ? EP(PP, AP) : AP : AP
    }

    function RJ(PP, JP, RP) {
      return ["video", "audio"].includes(PP) && "autoplay" === WP(JP)
    }

    function AJ(PP, JP, RP) {
      if (!PP) return !1;
      if (PP.nodeType !== PP.ELEMENT_NODE) return !!RP && AJ(HP.parentNode(PP), JP, RP);
      for (let AP = PP.classList.length; AP--;) {
        const RP = PP.classList[AP];
        if (JP.test(RP)) return !0
      }
      return !!RP && AJ(HP.parentNode(PP), JP, RP)
    }

    function fJ(PP, JP, RP, AP) {
      let fP;
      if (ZP(PP)) {
        if (fP = PP, !HP.childNodes(fP).length) return !1
      } else {
        if (null === HP.parentElement(PP)) return !1;
        fP = HP.parentElement(PP)
      }
      try {
        if ("string" === typeof JP) {
          if (AP) {
            if (fP.closest(`.${JP}`)) return !0
          } else if (fP.classList.contains(JP)) return !0
        } else if (AJ(fP, JP, AP)) return !0;
        if (RP)
          if (AP) {
            if (fP.closest(RP)) return !0
          } else if (fP.matches(RP)) return !0
      } catch (sP) {}
      return !1
    }

    function sJ(PP, JP) {
      const {
        doc: RP,
        mirror: AP,
        blockClass: fP,
        blockSelector: sP,
        needsMask: SP,
        inlineStylesheet: GP,
        maskInputOptions: wP = {},
        maskTextFn: IP,
        maskInputFn: gP,
        dataURLOptions: jP = {},
        inlineImages: vP,
        recordCanvas: yP,
        keepIframeSrcFn: zP,
        newlyAddedElement: pP = !1,
        cssCaptured: xP = !1
      } = JP, LP = function(PP, JP) {
        if (!JP.hasNode(PP)) return;
        const RP = JP.getId(PP);
        return 1 === RP ? void 0 : RP
      }(RP, AP);
      switch (PP.nodeType) {
        case PP.DOCUMENT_NODE:
          return "CSS1Compat" !== PP.compatMode ? {
            type: lP.Document,
            childNodes: [],
            compatMode: PP.compatMode
          } : {
            type: lP.Document,
            childNodes: []
          };
        case PP.DOCUMENT_TYPE_NODE:
          return {
            type: lP.DocumentType, name: PP.name, publicId: PP.publicId, systemId: PP.systemId, rootId: LP
          };
        case PP.ELEMENT_NODE:
          return function(PP, JP) {
            const {
              doc: RP,
              blockClass: AP,
              blockSelector: fP,
              inlineStylesheet: sP,
              maskInputOptions: SP = {},
              maskInputFn: GP,
              dataURLOptions: wP = {},
              inlineImages: IP,
              recordCanvas: gP,
              keepIframeSrcFn: jP,
              newlyAddedElement: vP = !1,
              rootId: yP
            } = JP, zP = function(PP, JP, RP) {
              try {
                if ("string" === typeof JP) {
                  if (PP.classList.contains(JP)) return !0
                } else
                  for (let RP = PP.classList.length; RP--;) {
                    const AP = PP.classList[RP];
                    if (JP.test(AP)) return !0
                  }
                if (RP) return PP.matches(RP)
              } catch (AP) {}
              return !1
            }(PP, AP, fP), pP = function(PP) {
              if (PP instanceof HTMLFormElement) return "form";
              const JP = WP(PP.tagName);
              return QP.test(JP) ? "div" : JP
            }(PP);
            let xP = {};
            const LP = PP.attributes.length;
            for (let lP = 0; lP < LP; lP++) {
              const JP = PP.attributes[lP];
              RJ(pP, JP.name, JP.value) || (xP[JP.name] = JJ(RP, pP, WP(JP.name), JP.value))
            }
            if ("link" === pP && sP) {
              const JP = Array.from(RP.styleSheets).find((JP => JP.href === PP.href));
              let AP = null;
              JP && (AP = TP(JP)), AP && (delete xP.rel, delete xP.href, xP._cssText = AP)
            }
            if ("style" === pP && PP.sheet) {
              let JP = TP(PP.sheet);
              JP && (PP.childNodes.length > 1 && (JP = KP(JP, PP)), xP._cssText = JP)
            }
            if (["input", "textarea", "select"].includes(pP)) {
              const JP = PP.value,
                RP = PP.checked;
              "radio" !== xP.type && "checkbox" !== xP.type && "submit" !== xP.type && "button" !== xP.type && JP ? xP.value = iP({
                element: PP,
                type: OP(PP),
                tagName: pP,
                value: JP,
                maskInputOptions: SP,
                maskInputFn: GP
              }) : RP && (xP.checked = RP)
            }
            "option" === pP && (PP.selected && !SP.select ? xP.selected = !0 : delete xP.selected);
            "dialog" === pP && PP.open && (xP.rr_open_mode = PP.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === pP && gP)
              if ("2d" === PP.__context)(function(PP) {
                const JP = PP.getContext("2d");
                if (!JP) return !0;
                for (let RP = 0; RP < PP.width; RP += 50)
                  for (let AP = 0; AP < PP.height; AP += 50) {
                    const fP = JP.getImageData,
                      sP = mP in fP ? fP[mP] : fP;
                    if (new Uint32Array(sP.call(JP, RP, AP, Math.min(50, PP.width - RP), Math.min(50, PP.height - AP)).data.buffer).some((PP => 0 !== PP))) return !1
                  }
                return !0
              })(PP) || (xP.rr_dataURL = PP.toDataURL(wP.type, wP.quality));
              else if (!("__context" in PP)) {
              const JP = PP.toDataURL(wP.type, wP.quality),
                AP = RP.createElement("canvas");
              AP.width = PP.width, AP.height = PP.height;
              JP !== AP.toDataURL(wP.type, wP.quality) && (xP.rr_dataURL = JP)
            }
            if ("img" === pP && IP) {
              MP || (MP = RP.createElement("canvas"), UP = MP.getContext("2d"));
              const JP = PP,
                AP = JP.currentSrc || JP.getAttribute("src") || "<unknown-src>",
                fP = JP.crossOrigin,
                sP = () => {
                  JP.removeEventListener("load", sP);
                  try {
                    MP.width = JP.naturalWidth, MP.height = JP.naturalHeight, UP.drawImage(JP, 0, 0), xP.rr_dataURL = MP.toDataURL(wP.type, wP.quality)
                  } catch (PP) {
                    if ("anonymous" !== JP.crossOrigin) return JP.crossOrigin = "anonymous", void(JP.complete && 0 !== JP.naturalWidth ? sP() : JP.addEventListener("load", sP));
                    console.warn(`Cannot inline img src=${AP}! Error: ${PP}`)
                  }
                  "anonymous" === JP.crossOrigin && (fP ? xP.crossOrigin = fP : JP.removeAttribute("crossorigin"))
                };
              JP.complete && 0 !== JP.naturalWidth ? sP() : JP.addEventListener("load", sP)
            }
            if (["audio", "video"].includes(pP)) {
              const JP = xP;
              JP.rr_mediaState = PP.paused ? "paused" : "played", JP.rr_mediaCurrentTime = PP.currentTime, JP.rr_mediaPlaybackRate = PP.playbackRate, JP.rr_mediaMuted = PP.muted, JP.rr_mediaLoop = PP.loop, JP.rr_mediaVolume = PP.volume
            }
            vP || (PP.scrollLeft && (xP.rr_scrollLeft = PP.scrollLeft), PP.scrollTop && (xP.rr_scrollTop = PP.scrollTop));
            if (zP) {
              const {
                width: JP,
                height: RP
              } = PP.getBoundingClientRect();
              xP = {
                class: xP.class,
                rr_width: `${JP}px`,
                rr_height: `${RP}px`
              }
            }
            "iframe" !== pP || jP(xP.src) || (PP.contentDocument || (xP.rr_src = xP.src), delete xP.src);
            let HP;
            try {
              customElements.get(pP) && (HP = !0)
            } catch (ZP) {}
            return {
              type: lP.Element,
              tagName: pP,
              attributes: xP,
              childNodes: [],
              isSVG: uP(PP) || void 0,
              needBlock: zP,
              rootId: yP,
              isCustom: HP
            }
          }(PP, {
            doc: RP,
            blockClass: fP,
            blockSelector: sP,
            inlineStylesheet: GP,
            maskInputOptions: wP,
            maskInputFn: gP,
            dataURLOptions: jP,
            inlineImages: vP,
            recordCanvas: yP,
            keepIframeSrcFn: zP,
            newlyAddedElement: pP,
            rootId: LP
          });
        case PP.TEXT_NODE:
          return function(PP, JP) {
            const {
              needsMask: RP,
              maskTextFn: AP,
              rootId: fP,
              cssCaptured: sP
            } = JP, SP = HP.parentNode(PP), GP = SP && SP.tagName;
            let wP = "";
            const IP = "STYLE" === GP || void 0,
              gP = "SCRIPT" === GP || void 0;
            gP ? wP = "SCRIPT_PLACEHOLDER" : sP || (wP = HP.textContent(PP), IP && wP && (wP = FP(wP, PJ(JP.doc))));
            !IP && !gP && wP && RP && (wP = AP ? AP(wP, HP.parentElement(PP)) : wP.replace(/[\S]/g, "*"));
            return {
              type: lP.Text,
              textContent: wP || "",
              rootId: fP
            }
          }(PP, {
            doc: RP,
            needsMask: SP,
            maskTextFn: IP,
            rootId: LP,
            cssCaptured: xP
          });
        case PP.CDATA_SECTION_NODE:
          return {
            type: lP.CDATA, textContent: "", rootId: LP
          };
        case PP.COMMENT_NODE:
          return {
            type: lP.Comment, textContent: HP.textContent(PP) || "", rootId: LP
          };
        default:
          return !1
      }
    }

    function SJ(PP) {
      return void 0 === PP || null === PP ? "" : PP.toLowerCase()
    }

    function GJ(PP) {
      return !0 === PP || "all" === PP ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === PP,
        headMetaDescKeywords: "all" === PP,
        headTitleMutations: "all" === PP
      } : PP || {}
    }

    function lJ(PP, JP) {
      const {
        doc: RP,
        mirror: AP,
        blockClass: fP,
        blockSelector: sP,
        maskTextClass: SP,
        maskTextSelector: GP,
        skipChild: wP = !1,
        inlineStylesheet: IP = !0,
        maskInputOptions: gP = {},
        maskTextFn: jP,
        maskInputFn: vP,
        slimDOMOptions: yP,
        dataURLOptions: zP = {},
        inlineImages: pP = !1,
        recordCanvas: xP = !1,
        onSerialize: LP,
        onIframeLoad: TP,
        iframeLoadTimeout: hP = 5e3,
        onStylesheetLoad: aP,
        stylesheetLoadTimeout: YP = 5e3,
        keepIframeSrcFn: iP = () => !1,
        newlyAddedElement: WP = !1,
        cssCaptured: mP = !1
      } = JP;
      let {
        needsMask: OP
      } = JP, {
        preserveWhiteSpace: XP = !0
      } = JP;
      if (!OP) {
        OP = fJ(PP, SP, GP, void 0 === OP)
      }
      const oP = sJ(PP, {
        doc: RP,
        mirror: AP,
        blockClass: fP,
        blockSelector: sP,
        needsMask: OP,
        inlineStylesheet: IP,
        maskInputOptions: gP,
        maskTextFn: jP,
        maskInputFn: vP,
        dataURLOptions: zP,
        inlineImages: pP,
        recordCanvas: xP,
        keepIframeSrcFn: iP,
        newlyAddedElement: WP,
        cssCaptured: mP
      });
      if (!oP) return console.warn(PP, "not serialized"), null;
      let NP;
      NP = AP.hasNode(PP) ? AP.getId(PP) : function(PP, JP) {
        if (JP.comment && PP.type === lP.Comment) return !0;
        if (PP.type === lP.Element) {
          if (JP.script && ("script" === PP.tagName || "link" === PP.tagName && ("preload" === PP.attributes.rel && "script" === PP.attributes.as || "modulepreload" === PP.attributes.rel) || "link" === PP.tagName && "prefetch" === PP.attributes.rel && "string" === typeof PP.attributes.href && "js" === rP(PP.attributes.href))) return !0;
          if (JP.headFavicon && ("link" === PP.tagName && "shortcut icon" === PP.attributes.rel || "meta" === PP.tagName && (SJ(PP.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === SJ(PP.attributes.name) || "icon" === SJ(PP.attributes.rel) || "apple-touch-icon" === SJ(PP.attributes.rel) || "shortcut icon" === SJ(PP.attributes.rel)))) return !0;
          if ("meta" === PP.tagName) {
            if (JP.headMetaDescKeywords && SJ(PP.attributes.name).match(/^description|keywords$/)) return !0;
            if (JP.headMetaSocial && (SJ(PP.attributes.property).match(/^(og|twitter|fb):/) || SJ(PP.attributes.name).match(/^(og|twitter):/) || "pinterest" === SJ(PP.attributes.name))) return !0;
            if (JP.headMetaRobots && ("robots" === SJ(PP.attributes.name) || "googlebot" === SJ(PP.attributes.name) || "bingbot" === SJ(PP.attributes.name))) return !0;
            if (JP.headMetaHttpEquiv && void 0 !== PP.attributes["http-equiv"]) return !0;
            if (JP.headMetaAuthorship && ("author" === SJ(PP.attributes.name) || "generator" === SJ(PP.attributes.name) || "framework" === SJ(PP.attributes.name) || "publisher" === SJ(PP.attributes.name) || "progid" === SJ(PP.attributes.name) || SJ(PP.attributes.property).match(/^article:/) || SJ(PP.attributes.property).match(/^product:/))) return !0;
            if (JP.headMetaVerification && ("google-site-verification" === SJ(PP.attributes.name) || "yandex-verification" === SJ(PP.attributes.name) || "csrf-token" === SJ(PP.attributes.name) || "p:domain_verify" === SJ(PP.attributes.name) || "verify-v1" === SJ(PP.attributes.name) || "verification" === SJ(PP.attributes.name) || "shopify-checkout-api-token" === SJ(PP.attributes.name))) return !0
          }
        }
        return !1
      }(oP, yP) || !XP && oP.type === lP.Text && !oP.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : CP();
      const cP = Object.assign(oP, {
        id: NP
      });
      if (AP.add(PP, cP), -2 === NP) return null;
      LP && LP(PP);
      let FP = !wP;
      if (cP.type === lP.Element) {
        FP = FP && !cP.needBlock, delete cP.needBlock;
        const JP = HP.shadowRoot(PP);
        JP && DP(JP) && (cP.isShadowHost = !0)
      }
      if ((cP.type === lP.Document || cP.type === lP.Element) && FP) {
        yP.headWhitespace && cP.type === lP.Element && "head" === cP.tagName && (XP = !1);
        const JP = {
          doc: RP,
          mirror: AP,
          blockClass: fP,
          blockSelector: sP,
          needsMask: OP,
          maskTextClass: SP,
          maskTextSelector: GP,
          skipChild: wP,
          inlineStylesheet: IP,
          maskInputOptions: gP,
          maskTextFn: jP,
          maskInputFn: vP,
          slimDOMOptions: yP,
          dataURLOptions: zP,
          inlineImages: pP,
          recordCanvas: xP,
          preserveWhiteSpace: XP,
          onSerialize: LP,
          onIframeLoad: TP,
          iframeLoadTimeout: hP,
          onStylesheetLoad: aP,
          stylesheetLoadTimeout: YP,
          keepIframeSrcFn: iP,
          cssCaptured: !1
        };
        if (cP.type === lP.Element && "textarea" === cP.tagName && void 0 !== cP.attributes.value);
        else {
          cP.type === lP.Element && void 0 !== cP.attributes._cssText && "string" === typeof cP.attributes._cssText && (JP.cssCaptured = !0);
          for (const RP of Array.from(HP.childNodes(PP))) {
            const PP = lJ(RP, JP);
            PP && cP.childNodes.push(PP)
          }
        }
        let nP = null;
        if (ZP(PP) && (nP = HP.shadowRoot(PP)))
          for (const PP of Array.from(HP.childNodes(nP))) {
            const RP = lJ(PP, JP);
            RP && (DP(nP) && (RP.isShadow = !0), cP.childNodes.push(RP))
          }
      }
      const kP = HP.parentNode(PP);
      return kP && nP(kP) && DP(kP) && (cP.isShadow = !0), cP.type === lP.Element && "iframe" === cP.tagName && function(PP, JP, RP) {
        const AP = PP.contentWindow;
        if (!AP) return;
        let fP, sP = !1;
        try {
          fP = AP.document.readyState
        } catch (GP) {
          return
        }
        if ("complete" !== fP) {
          const AP = setTimeout((() => {
            sP || (JP(), sP = !0)
          }), RP);
          return void PP.addEventListener("load", (() => {
            clearTimeout(AP), sP = !0, JP()
          }))
        }
        const SP = "about:blank";
        if (AP.location.href !== SP || PP.src === SP || "" === PP.src) return setTimeout(JP, 0), PP.addEventListener("load", JP);
        PP.addEventListener("load", JP)
      }(PP, (() => {
        const JP = PP.contentDocument;
        if (JP && TP) {
          const RP = lJ(JP, {
            doc: JP,
            mirror: AP,
            blockClass: fP,
            blockSelector: sP,
            needsMask: OP,
            maskTextClass: SP,
            maskTextSelector: GP,
            skipChild: !1,
            inlineStylesheet: IP,
            maskInputOptions: gP,
            maskTextFn: jP,
            maskInputFn: vP,
            slimDOMOptions: yP,
            dataURLOptions: zP,
            inlineImages: pP,
            recordCanvas: xP,
            preserveWhiteSpace: XP,
            onSerialize: LP,
            onIframeLoad: TP,
            iframeLoadTimeout: hP,
            onStylesheetLoad: aP,
            stylesheetLoadTimeout: YP,
            keepIframeSrcFn: iP
          });
          RP && TP(PP, RP)
        }
      }), hP), cP.type === lP.Element && "link" === cP.tagName && "string" === typeof cP.attributes.rel && ("stylesheet" === cP.attributes.rel || "preload" === cP.attributes.rel && "string" === typeof cP.attributes.href && "css" === rP(cP.attributes.href)) && function(PP, JP, RP) {
        let AP, fP = !1;
        try {
          AP = PP.sheet
        } catch (SP) {
          return
        }
        if (AP) return;
        const sP = setTimeout((() => {
          fP || (JP(), fP = !0)
        }), RP);
        PP.addEventListener("load", (() => {
          clearTimeout(sP), fP = !0, JP()
        }))
      }(PP, (() => {
        if (aP) {
          const JP = lJ(PP, {
            doc: RP,
            mirror: AP,
            blockClass: fP,
            blockSelector: sP,
            needsMask: OP,
            maskTextClass: SP,
            maskTextSelector: GP,
            skipChild: !1,
            inlineStylesheet: IP,
            maskInputOptions: gP,
            maskTextFn: jP,
            maskInputFn: vP,
            slimDOMOptions: yP,
            dataURLOptions: zP,
            inlineImages: pP,
            recordCanvas: xP,
            preserveWhiteSpace: XP,
            onSerialize: LP,
            onIframeLoad: TP,
            iframeLoadTimeout: hP,
            onStylesheetLoad: aP,
            stylesheetLoadTimeout: YP,
            keepIframeSrcFn: iP
          });
          JP && aP(PP, JP)
        }
      }), YP), cP
    }
    const wJ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      IJ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(PP) {
            PP.params.match(wJ) && (PP.params = PP.params.replace(wJ, "$1-$2"))
          }
        })
      },
      gJ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const PP = [];
          return {
            Rule: function(JP) {
              -1 === PP.indexOf(JP) && (PP.push(JP), JP.selectors.forEach((function(PP) {
                PP.includes(":hover") && (JP.selector += ",\n" + PP.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function jJ(PP) {
      return PP && PP.__esModule && Object.prototype.hasOwnProperty.call(PP, "default") ? PP.default : PP
    }

    function vJ(PP) {
      if (PP.__esModule) return PP;
      var JP = PP.default;
      if ("function" == typeof JP) {
        var RP = function PP() {
          return this instanceof PP ? Reflect.construct(JP, arguments, this.constructor) : JP.apply(this, arguments)
        };
        RP.prototype = JP.prototype
      } else RP = {};
      return Object.defineProperty(RP, "__esModule", {
        value: !0
      }), Object.keys(PP).forEach((function(JP) {
        var AP = Object.getOwnPropertyDescriptor(PP, JP);
        Object.defineProperty(RP, JP, AP.get ? AP : {
          enumerable: !0,
          get: function() {
            return PP[JP]
          }
        })
      })), RP
    }
    var yJ, zJ = {
      exports: {}
    };

    function pJ() {
      if (yJ) return zJ.exports;
      yJ = 1;
      var PP = String,
        JP = function() {
          return {
            isColorSupported: !1,
            reset: PP,
            bold: PP,
            dim: PP,
            italic: PP,
            underline: PP,
            inverse: PP,
            hidden: PP,
            strikethrough: PP,
            black: PP,
            red: PP,
            green: PP,
            yellow: PP,
            blue: PP,
            magenta: PP,
            cyan: PP,
            white: PP,
            gray: PP,
            bgBlack: PP,
            bgRed: PP,
            bgGreen: PP,
            bgYellow: PP,
            bgBlue: PP,
            bgMagenta: PP,
            bgCyan: PP,
            bgWhite: PP
          }
        };
      return zJ.exports = JP(), zJ.exports.createColors = JP, zJ.exports
    }
    const xJ = vJ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var LJ, HJ;

    function ZJ() {
      if (HJ) return LJ;
      HJ = 1;
      let PP = pJ(),
        JP = xJ;
      class RP extends Error {
        constructor(PP, JP, AP, fP, sP, SP) {
          super(PP), this.name = "CssSyntaxError", this.reason = PP, sP && (this.file = sP), fP && (this.source = fP), SP && (this.plugin = SP), "undefined" !== typeof JP && "undefined" !== typeof AP && ("number" === typeof JP ? (this.line = JP, this.column = AP) : (this.line = JP.line, this.column = JP.column, this.endLine = AP.line, this.endColumn = AP.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, RP)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(RP) {
          if (!this.source) return "";
          let AP = this.source;
          null == RP && (RP = PP.isColorSupported), JP && RP && (AP = JP(AP));
          let fP, sP, SP = AP.split(/\r?\n/),
            GP = Math.max(this.line - 3, 0),
            lP = Math.min(this.line + 2, SP.length),
            wP = String(lP).length;
          if (RP) {
            let {
              bold: JP,
              gray: RP,
              red: AP
            } = PP.createColors(!0);
            fP = PP => JP(AP(PP)), sP = PP => RP(PP)
          } else fP = sP = PP => PP;
          return SP.slice(GP, lP).map(((PP, JP) => {
            let RP = GP + 1 + JP,
              AP = " " + (" " + RP).slice(-wP) + " | ";
            if (RP === this.line) {
              let JP = sP(AP.replace(/\d/g, " ")) + PP.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return fP(">") + sP(AP) + PP + "\n " + JP + fP("^")
            }
            return " " + sP(AP) + PP
          })).join("\n")
        }
        toString() {
          let PP = this.showSourceCode();
          return PP && (PP = "\n\n" + PP + "\n"), this.name + ": " + this.message + PP
        }
      }
      return LJ = RP, RP.default = RP, LJ
    }
    var nJ, DJ, TJ, hJ, aJ, YJ, iJ, WJ, mJ, OJ, rJ, XJ, oJ, NJ, cJ, FJ, kJ, qJ, eJ, dJ, KJ, BJ, QJ, CJ, MJ, UJ, tJ, bJ, VJ, EJ, uJ, PR, JR, RR, AR, fR, sR, SR, GR, lR, wR, IR, gR, jR, vR, yR, zR, pR, xR, LR, HR, ZR, nR, DR = {};

    function TR() {
      return nJ || (nJ = 1, DR.isClean = Symbol("isClean"), DR.my = Symbol("my")), DR
    }

    function hR() {
      if (TJ) return DJ;
      TJ = 1;
      const PP = {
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
      class JP {
        constructor(PP) {
          this.builder = PP
        }
        atrule(PP, JP) {
          let RP = "@" + PP.name,
            AP = PP.params ? this.rawValue(PP, "params") : "";
          if ("undefined" !== typeof PP.raws.afterName ? RP += PP.raws.afterName : AP && (RP += " "), PP.nodes) this.block(PP, RP + AP);
          else {
            let fP = (PP.raws.between || "") + (JP ? ";" : "");
            this.builder(RP + AP + fP, PP)
          }
        }
        beforeAfter(PP, JP) {
          let RP;
          RP = "decl" === PP.type ? this.raw(PP, null, "beforeDecl") : "comment" === PP.type ? this.raw(PP, null, "beforeComment") : "before" === JP ? this.raw(PP, null, "beforeRule") : this.raw(PP, null, "beforeClose");
          let AP = PP.parent,
            fP = 0;
          for (; AP && "root" !== AP.type;) fP += 1, AP = AP.parent;
          if (RP.includes("\n")) {
            let JP = this.raw(PP, null, "indent");
            if (JP.length)
              for (let PP = 0; PP < fP; PP++) RP += JP
          }
          return RP
        }
        block(PP, JP) {
          let RP, AP = this.raw(PP, "between", "beforeOpen");
          this.builder(JP + AP + "{", PP, "start"), PP.nodes && PP.nodes.length ? (this.body(PP), RP = this.raw(PP, "after")) : RP = this.raw(PP, "after", "emptyBody"), RP && this.builder(RP), this.builder("}", PP, "end")
        }
        body(PP) {
          let JP = PP.nodes.length - 1;
          for (; JP > 0 && "comment" === PP.nodes[JP].type;) JP -= 1;
          let RP = this.raw(PP, "semicolon");
          for (let AP = 0; AP < PP.nodes.length; AP++) {
            let fP = PP.nodes[AP],
              sP = this.raw(fP, "before");
            sP && this.builder(sP), this.stringify(fP, JP !== AP || RP)
          }
        }
        comment(PP) {
          let JP = this.raw(PP, "left", "commentLeft"),
            RP = this.raw(PP, "right", "commentRight");
          this.builder("/*" + JP + PP.text + RP + "*/", PP)
        }
        decl(PP, JP) {
          let RP = this.raw(PP, "between", "colon"),
            AP = PP.prop + RP + this.rawValue(PP, "value");
          PP.important && (AP += PP.raws.important || " !important"), JP && (AP += ";"), this.builder(AP, PP)
        }
        document(PP) {
          this.body(PP)
        }
        raw(JP, RP, AP) {
          let fP;
          if (AP || (AP = RP), RP && (fP = JP.raws[RP], "undefined" !== typeof fP)) return fP;
          let sP = JP.parent;
          if ("before" === AP) {
            if (!sP || "root" === sP.type && sP.first === JP) return "";
            if (sP && "document" === sP.type) return ""
          }
          if (!sP) return PP[AP];
          let SP = JP.root();
          if (SP.rawCache || (SP.rawCache = {}), "undefined" !== typeof SP.rawCache[AP]) return SP.rawCache[AP];
          if ("before" === AP || "after" === AP) return this.beforeAfter(JP, AP);
          {
            let PP = "raw" + ((GP = AP)[0].toUpperCase() + GP.slice(1));
            this[PP] ? fP = this[PP](SP, JP) : SP.walk((PP => {
              if (fP = PP.raws[RP], "undefined" !== typeof fP) return !1
            }))
          }
          var GP;
          return "undefined" === typeof fP && (fP = PP[AP]), SP.rawCache[AP] = fP, fP
        }
        rawBeforeClose(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && PP.nodes.length > 0 && "undefined" !== typeof PP.raws.after) return JP = PP.raws.after, JP.includes("\n") && (JP = JP.replace(/[^\n]+$/, "")), !1
          })), JP && (JP = JP.replace(/\S/g, "")), JP
        }
        rawBeforeComment(PP, JP) {
          let RP;
          return PP.walkComments((PP => {
            if ("undefined" !== typeof PP.raws.before) return RP = PP.raws.before, RP.includes("\n") && (RP = RP.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof RP ? RP = this.raw(JP, null, "beforeDecl") : RP && (RP = RP.replace(/\S/g, "")), RP
        }
        rawBeforeDecl(PP, JP) {
          let RP;
          return PP.walkDecls((PP => {
            if ("undefined" !== typeof PP.raws.before) return RP = PP.raws.before, RP.includes("\n") && (RP = RP.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof RP ? RP = this.raw(JP, null, "beforeRule") : RP && (RP = RP.replace(/\S/g, "")), RP
        }
        rawBeforeOpen(PP) {
          let JP;
          return PP.walk((PP => {
            if ("decl" !== PP.type && (JP = PP.raws.between, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawBeforeRule(PP) {
          let JP;
          return PP.walk((RP => {
            if (RP.nodes && (RP.parent !== PP || PP.first !== RP) && "undefined" !== typeof RP.raws.before) return JP = RP.raws.before, JP.includes("\n") && (JP = JP.replace(/[^\n]+$/, "")), !1
          })), JP && (JP = JP.replace(/\S/g, "")), JP
        }
        rawColon(PP) {
          let JP;
          return PP.walkDecls((PP => {
            if ("undefined" !== typeof PP.raws.between) return JP = PP.raws.between.replace(/[^\s:]/g, ""), !1
          })), JP
        }
        rawEmptyBody(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && 0 === PP.nodes.length && (JP = PP.raws.after, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawIndent(PP) {
          if (PP.raws.indent) return PP.raws.indent;
          let JP;
          return PP.walk((RP => {
            let AP = RP.parent;
            if (AP && AP !== PP && AP.parent && AP.parent === PP && "undefined" !== typeof RP.raws.before) {
              let PP = RP.raws.before.split("\n");
              return JP = PP[PP.length - 1], JP = JP.replace(/\S/g, ""), !1
            }
          })), JP
        }
        rawSemicolon(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && PP.nodes.length && "decl" === PP.last.type && (JP = PP.raws.semicolon, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawValue(PP, JP) {
          let RP = PP[JP],
            AP = PP.raws[JP];
          return AP && AP.value === RP ? AP.raw : RP
        }
        root(PP) {
          this.body(PP), PP.raws.after && this.builder(PP.raws.after)
        }
        rule(PP) {
          this.block(PP, this.rawValue(PP, "selector")), PP.raws.ownSemicolon && this.builder(PP.raws.ownSemicolon, PP, "end")
        }
        stringify(PP, JP) {
          if (!this[PP.type]) throw new Error("Unknown AST node type " + PP.type + ". Maybe you need to change PostCSS stringifier.");
          this[PP.type](PP, JP)
        }
      }
      return DJ = JP, JP.default = JP, DJ
    }

    function aR() {
      if (aJ) return hJ;
      aJ = 1;
      let PP = hR();

      function JP(JP, RP) {
        new PP(RP).stringify(JP)
      }
      return hJ = JP, JP.default = JP, hJ
    }

    function YR() {
      if (iJ) return YJ;
      iJ = 1;
      let {
        isClean: PP,
        my: JP
      } = TR(), RP = ZJ(), AP = hR(), fP = aR();

      function sP(PP, JP) {
        let RP = new PP.constructor;
        for (let AP in PP) {
          if (!Object.prototype.hasOwnProperty.call(PP, AP)) continue;
          if ("proxyCache" === AP) continue;
          let fP = PP[AP],
            SP = typeof fP;
          "parent" === AP && "object" === SP ? JP && (RP[AP] = JP) : "source" === AP ? RP[AP] = fP : Array.isArray(fP) ? RP[AP] = fP.map((PP => sP(PP, RP))) : ("object" === SP && null !== fP && (fP = sP(fP)), RP[AP] = fP)
        }
        return RP
      }
      class SP {
        constructor() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[PP] = !1, this[JP] = !0;
          for (let PP in RP)
            if ("nodes" === PP) {
              this.nodes = [];
              for (let JP of RP[PP]) "function" === typeof JP.clone ? this.append(JP.clone()) : this.append(JP)
            } else this[PP] = RP[PP]
        }
        addToError(PP) {
          if (PP.postcssNode = this, PP.stack && this.source && /\n\s{4}at /.test(PP.stack)) {
            let JP = this.source;
            PP.stack = PP.stack.replace(/\n\s{4}at /, `$&${JP.input.from}:${JP.start.line}:${JP.start.column}$&`)
          }
          return PP
        }
        after(PP) {
          return this.parent.insertAfter(this, PP), this
        }
        assign() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JP in PP) this[JP] = PP[JP];
          return this
        }
        before(PP) {
          return this.parent.insertBefore(this, PP), this
        }
        cleanRaws(PP) {
          delete this.raws.before, delete this.raws.after, PP || delete this.raws.between
        }
        clone() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = sP(this);
          for (let RP in PP) JP[RP] = PP[RP];
          return JP
        }
        cloneAfter() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = this.clone(PP);
          return this.parent.insertAfter(this, JP), JP
        }
        cloneBefore() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = this.clone(PP);
          return this.parent.insertBefore(this, JP), JP
        }
        error(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: RP,
              start: AP
            } = this.rangeBy(JP);
            return this.source.input.error(PP, {
              column: AP.column,
              line: AP.line
            }, {
              column: RP.column,
              line: RP.line
            }, JP)
          }
          return new RP(PP)
        }
        getProxyProcessor() {
          return {
            get: (PP, JP) => "proxyOf" === JP ? PP : "root" === JP ? () => PP.root().toProxy() : PP[JP],
            set: (PP, JP, RP) => (PP[JP] === RP || (PP[JP] = RP, "prop" !== JP && "value" !== JP && "name" !== JP && "params" !== JP && "important" !== JP && "text" !== JP || PP.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[PP]) {
            this[PP] = !1;
            let JP = this;
            for (; JP = JP.parent;) JP[PP] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let PP = this.parent.index(this);
          return this.parent.nodes[PP + 1]
        }
        positionBy(PP, JP) {
          let RP = this.source.start;
          if (PP.index) RP = this.positionInside(PP.index, JP);
          else if (PP.word) {
            let AP = (JP = this.toString()).indexOf(PP.word); - 1 !== AP && (RP = this.positionInside(AP, JP))
          }
          return RP
        }
        positionInside(PP, JP) {
          let RP = JP || this.toString(),
            AP = this.source.start.column,
            fP = this.source.start.line;
          for (let sP = 0; sP < PP; sP++) "\n" === RP[sP] ? (AP = 1, fP += 1) : AP += 1;
          return {
            column: AP,
            line: fP
          }
        }
        prev() {
          if (!this.parent) return;
          let PP = this.parent.index(this);
          return this.parent.nodes[PP - 1]
        }
        rangeBy(PP) {
          let JP = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            RP = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JP.column + 1,
              line: JP.line
            };
          if (PP.word) {
            let AP = this.toString(),
              fP = AP.indexOf(PP.word); - 1 !== fP && (JP = this.positionInside(fP, AP), RP = this.positionInside(fP + PP.word.length, AP))
          } else PP.start ? JP = {
            column: PP.start.column,
            line: PP.start.line
          } : PP.index && (JP = this.positionInside(PP.index)), PP.end ? RP = {
            column: PP.end.column,
            line: PP.end.line
          } : "number" === typeof PP.endIndex ? RP = this.positionInside(PP.endIndex) : PP.index && (RP = this.positionInside(PP.index + 1));
          return (RP.line < JP.line || RP.line === JP.line && RP.column <= JP.column) && (RP = {
            column: JP.column + 1,
            line: JP.line
          }), {
            end: RP,
            start: JP
          }
        }
        raw(PP, JP) {
          return (new AP).raw(this, PP, JP)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let AP = this,
              fP = !1;
            for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
            for (let PP of JP) PP === this ? fP = !0 : fP ? (this.parent.insertAfter(AP, PP), AP = PP) : this.parent.insertBefore(AP, PP);
            fP || this.remove()
          }
          return this
        }
        root() {
          let PP = this;
          for (; PP.parent && "document" !== PP.parent.type;) PP = PP.parent;
          return PP
        }
        toJSON(PP, JP) {
          let RP = {},
            AP = null == JP;
          JP = JP || new Map;
          let fP = 0;
          for (let sP in this) {
            if (!Object.prototype.hasOwnProperty.call(this, sP)) continue;
            if ("parent" === sP || "proxyCache" === sP) continue;
            let PP = this[sP];
            if (Array.isArray(PP)) RP[sP] = PP.map((PP => "object" === typeof PP && PP.toJSON ? PP.toJSON(null, JP) : PP));
            else if ("object" === typeof PP && PP.toJSON) RP[sP] = PP.toJSON(null, JP);
            else if ("source" === sP) {
              let AP = JP.get(PP.input);
              null == AP && (AP = fP, JP.set(PP.input, fP), fP++), RP[sP] = {
                end: PP.end,
                inputId: AP,
                start: PP.start
              }
            } else RP[sP] = PP
          }
          return AP && (RP.inputs = [...JP.keys()].map((PP => PP.toJSON()))), RP
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fP;
          PP.stringify && (PP = PP.stringify);
          let JP = "";
          return PP(this, (PP => {
            JP += PP
          })), JP
        }
        warn(PP, JP, RP) {
          let AP = {
            node: this
          };
          for (let fP in RP) AP[fP] = RP[fP];
          return PP.warn(JP, AP)
        }
        get proxyOf() {
          return this
        }
      }
      return YJ = SP, SP.default = SP, YJ
    }

    function iR() {
      if (mJ) return WJ;
      mJ = 1;
      let PP = YR();
      class JP extends PP {
        constructor(PP) {
          PP && "undefined" !== typeof PP.value && "string" !== typeof PP.value && (PP = {
            ...PP,
            value: String(PP.value)
          }), super(PP), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return WJ = JP, JP.default = JP, WJ
    }

    function WR() {
      if (rJ) return OJ;
      rJ = 1;
      return OJ = {
        nanoid: function() {
          let PP = "",
            JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JP--;) PP += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return PP
        },
        customAlphabet: function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let RP = "",
              AP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JP;
            for (; AP--;) RP += PP[Math.random() * PP.length | 0];
            return RP
          }
        }
      }, OJ
    }

    function mR() {
      if (oJ) return XJ;
      oJ = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = xJ, {
        existsSync: RP,
        readFileSync: AP
      } = xJ, {
        dirname: fP,
        join: sP
      } = xJ;
      class SP {
        constructor(PP, JP) {
          if (!1 === JP.map) return;
          this.loadAnnotation(PP), this.inline = this.startWith(this.annotation, "data:");
          let RP = JP.map ? JP.map.prev : void 0,
            AP = this.loadMap(JP.from, RP);
          !this.mapFile && JP.from && (this.mapFile = JP.from), this.mapFile && (this.root = fP(this.mapFile)), AP && (this.text = AP)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new PP(this.text)), this.consumerCache
        }
        decodeInline(PP) {
          if (/^data:application\/json;charset=utf-?8,/.test(PP) || /^data:application\/json,/.test(PP)) return decodeURIComponent(PP.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(PP) || /^data:application\/json;base64,/.test(PP)) return JP = PP.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JP, "base64").toString() : window.atob(JP);
          var JP;
          let RP = PP.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + RP)
        }
        getAnnotationURL(PP) {
          return PP.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(PP) {
          return "object" === typeof PP && ("string" === typeof PP.mappings || "string" === typeof PP._mappings || Array.isArray(PP.sections))
        }
        loadAnnotation(PP) {
          let JP = PP.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JP) return;
          let RP = PP.lastIndexOf(JP.pop()),
            AP = PP.indexOf("*/", RP);
          RP > -1 && AP > -1 && (this.annotation = this.getAnnotationURL(PP.substring(RP, AP)))
        }
        loadFile(PP) {
          if (this.root = fP(PP), RP(PP)) return this.mapFile = PP, AP(PP, "utf-8").toString().trim()
        }
        loadMap(RP, AP) {
          if (!1 === AP) return !1;
          if (AP) {
            if ("string" === typeof AP) return AP;
            if ("function" !== typeof AP) {
              if (AP instanceof PP) return JP.fromSourceMap(AP).toString();
              if (AP instanceof JP) return AP.toString();
              if (this.isMap(AP)) return JSON.stringify(AP);
              throw new Error("Unsupported previous source map format: " + AP.toString())
            } {
              let PP = AP(RP);
              if (PP) {
                let JP = this.loadFile(PP);
                if (!JP) throw new Error("Unable to load previous source map: " + PP.toString());
                return JP
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let PP = this.annotation;
              return RP && (PP = sP(fP(RP), PP)), this.loadFile(PP)
            }
          }
        }
        startWith(PP, JP) {
          return !!PP && PP.substr(0, JP.length) === JP
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return XJ = SP, SP.default = SP, XJ
    }

    function OR() {
      if (cJ) return NJ;
      cJ = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = xJ, {
        fileURLToPath: RP,
        pathToFileURL: AP
      } = xJ, {
        isAbsolute: fP,
        resolve: sP
      } = xJ, {
        nanoid: SP
      } = WR(), GP = xJ, lP = ZJ(), wP = mR(), IP = Symbol("fromOffsetCache"), gP = Boolean(PP && JP), jP = Boolean(sP && fP);
      class vP {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === PP || "undefined" === typeof PP || "object" === typeof PP && !PP.toString) throw new Error(`PostCSS received ${PP} instead of CSS string`);
          if (this.css = PP.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JP.from && (!jP || /^\w+:\/\//.test(JP.from) || fP(JP.from) ? this.file = JP.from : this.file = sP(JP.from)), jP && gP) {
            let PP = new wP(this.css, JP);
            if (PP.text) {
              this.map = PP;
              let JP = PP.consumer().file;
              !this.file && JP && (this.file = this.mapResolve(JP))
            }
          }
          this.file || (this.id = "<input css " + SP(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(PP, JP, RP) {
          let fP, sP, SP, GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JP && "object" === typeof JP) {
            let PP = JP,
              AP = RP;
            if ("number" === typeof PP.offset) {
              let AP = this.fromOffset(PP.offset);
              JP = AP.line, RP = AP.col
            } else JP = PP.line, RP = PP.column;
            if ("number" === typeof AP.offset) {
              let PP = this.fromOffset(AP.offset);
              sP = PP.line, SP = PP.col
            } else sP = AP.line, SP = AP.column
          } else if (!RP) {
            let PP = this.fromOffset(JP);
            JP = PP.line, RP = PP.col
          }
          let wP = this.origin(JP, RP, sP, SP);
          return fP = wP ? new lP(PP, void 0 === wP.endLine ? wP.line : {
            column: wP.column,
            line: wP.line
          }, void 0 === wP.endLine ? wP.column : {
            column: wP.endColumn,
            line: wP.endLine
          }, wP.source, wP.file, GP.plugin) : new lP(PP, void 0 === sP ? JP : {
            column: RP,
            line: JP
          }, void 0 === sP ? RP : {
            column: SP,
            line: sP
          }, this.css, this.file, GP.plugin), fP.input = {
            column: RP,
            endColumn: SP,
            endLine: sP,
            line: JP,
            source: this.css
          }, this.file && (AP && (fP.input.url = AP(this.file).toString()), fP.input.file = this.file), fP
        }
        fromOffset(PP) {
          let JP, RP;
          if (this[IP]) RP = this[IP];
          else {
            let PP = this.css.split("\n");
            RP = new Array(PP.length);
            let JP = 0;
            for (let AP = 0, fP = PP.length; AP < fP; AP++) RP[AP] = JP, JP += PP[AP].length + 1;
            this[IP] = RP
          }
          JP = RP[RP.length - 1];
          let AP = 0;
          if (PP >= JP) AP = RP.length - 1;
          else {
            let JP, fP = RP.length - 2;
            for (; AP < fP;)
              if (JP = AP + (fP - AP >> 1), PP < RP[JP]) fP = JP - 1;
              else {
                if (!(PP >= RP[JP + 1])) {
                  AP = JP;
                  break
                }
                AP = JP + 1
              }
          }
          return {
            col: PP - RP[AP] + 1,
            line: AP + 1
          }
        }
        mapResolve(PP) {
          return /^\w+:\/\//.test(PP) ? PP : sP(this.map.consumer().sourceRoot || this.map.root || ".", PP)
        }
        origin(PP, JP, sP, SP) {
          if (!this.map) return !1;
          let GP, lP, wP = this.map.consumer(),
            IP = wP.originalPositionFor({
              column: JP,
              line: PP
            });
          if (!IP.source) return !1;
          "number" === typeof sP && (GP = wP.originalPositionFor({
            column: SP,
            line: sP
          })), lP = fP(IP.source) ? AP(IP.source) : new URL(IP.source, this.map.consumer().sourceRoot || AP(this.map.mapFile));
          let gP = {
            column: IP.column,
            endColumn: GP && GP.column,
            endLine: GP && GP.line,
            line: IP.line,
            url: lP.toString()
          };
          if ("file:" === lP.protocol) {
            if (!RP) throw new Error("file: protocol is not available in this PostCSS build");
            gP.file = RP(lP)
          }
          let jP = wP.sourceContentFor(IP.source);
          return jP && (gP.source = jP), gP
        }
        toJSON() {
          let PP = {};
          for (let JP of ["hasBOM", "css", "file", "id"]) null != this[JP] && (PP[JP] = this[JP]);
          return this.map && (PP.map = {
            ...this.map
          }, PP.map.consumerCache && (PP.map.consumerCache = void 0)), PP
        }
        get from() {
          return this.file || this.id
        }
      }
      return NJ = vP, vP.default = vP, GP && GP.registerInput && GP.registerInput(vP), NJ
    }

    function rR() {
      if (kJ) return FJ;
      kJ = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = xJ, {
        dirname: RP,
        relative: AP,
        resolve: fP,
        sep: sP
      } = xJ, {
        pathToFileURL: SP
      } = xJ, GP = OR(), lP = Boolean(PP && JP), wP = Boolean(RP && fP && AP && sP);
      return FJ = class {
        constructor(PP, JP, RP, AP) {
          this.stringify = PP, this.mapOpts = RP.map || {}, this.root = JP, this.opts = RP, this.css = AP, this.originalCSS = AP, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let PP;
          PP = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JP = "\n";
          this.css.includes("\r\n") && (JP = "\r\n"), this.css += JP + "/*# sourceMappingURL=" + PP + " */"
        }
        applyPrevMaps() {
          for (let JP of this.previous()) {
            let AP, fP = this.toUrl(this.path(JP.file)),
              sP = JP.root || RP(JP.file);
            !1 === this.mapOpts.sourcesContent ? (AP = new PP(JP.text), AP.sourcesContent && (AP.sourcesContent = null)) : AP = JP.consumer(), this.map.applySourceMap(AP, fP, this.toUrl(this.path(sP)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let PP;
              for (let JP = this.root.nodes.length - 1; JP >= 0; JP--) PP = this.root.nodes[JP], "comment" === PP.type && 0 === PP.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JP)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), wP && lP && this.isMap()) return this.generateMap();
          {
            let PP = "";
            return this.stringify(this.root, (JP => {
              PP += JP
            })), [PP]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let PP = this.previous()[0].consumer();
            PP.file = this.outputFile(), this.map = JP.fromSourceMap(PP, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JP({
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
          this.css = "", this.map = new JP({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let PP, RP, AP = 1,
            fP = 1,
            sP = "<no source>",
            SP = {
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
          this.stringify(this.root, ((JP, GP, lP) => {
            if (this.css += JP, GP && "end" !== lP && (SP.generated.line = AP, SP.generated.column = fP - 1, GP.source && GP.source.start ? (SP.source = this.sourcePath(GP), SP.original.line = GP.source.start.line, SP.original.column = GP.source.start.column - 1, this.map.addMapping(SP)) : (SP.source = sP, SP.original.line = 1, SP.original.column = 0, this.map.addMapping(SP))), PP = JP.match(/\n/g), PP ? (AP += PP.length, RP = JP.lastIndexOf("\n"), fP = JP.length - RP) : fP += JP.length, GP && "start" !== lP) {
              let PP = GP.parent || {
                raws: {}
              };
              ("decl" === GP.type || "atrule" === GP.type && !GP.nodes) && GP === PP.last && !PP.raws.semicolon || (GP.source && GP.source.end ? (SP.source = this.sourcePath(GP), SP.original.line = GP.source.end.line, SP.original.column = GP.source.end.column - 1, SP.generated.line = AP, SP.generated.column = fP - 2, this.map.addMapping(SP)) : (SP.source = sP, SP.original.line = 1, SP.original.column = 0, SP.generated.line = AP, SP.generated.column = fP - 1, this.map.addMapping(SP)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((PP => PP.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let PP = this.mapOpts.annotation;
          return ("undefined" === typeof PP || !0 === PP) && (!this.previous().length || this.previous().some((PP => PP.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((PP => PP.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(PP) {
          if (this.mapOpts.absolute) return PP;
          if (60 === PP.charCodeAt(0)) return PP;
          if (/^\w+:\/\//.test(PP)) return PP;
          let JP = this.memoizedPaths.get(PP);
          if (JP) return JP;
          let sP = this.opts.to ? RP(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (sP = RP(fP(sP, this.mapOpts.annotation)));
          let SP = AP(sP, PP);
          return this.memoizedPaths.set(PP, SP), SP
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((PP => {
              if (PP.source && PP.source.input.map) {
                let JP = PP.source.input.map;
                this.previousMaps.includes(JP) || this.previousMaps.push(JP)
              }
            }));
            else {
              let PP = new GP(this.originalCSS, this.opts);
              PP.map && this.previousMaps.push(PP.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let PP = {};
          if (this.root) this.root.walk((JP => {
            if (JP.source) {
              let RP = JP.source.input.from;
              if (RP && !PP[RP]) {
                PP[RP] = !0;
                let AP = this.usesFileUrls ? this.toFileUrl(RP) : this.toUrl(this.path(RP));
                this.map.setSourceContent(AP, JP.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let PP = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(PP, this.css)
          }
        }
        sourcePath(PP) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(PP.source.input.from) : this.toUrl(this.path(PP.source.input.from))
        }
        toBase64(PP) {
          return Buffer ? Buffer.from(PP).toString("base64") : window.btoa(unescape(encodeURIComponent(PP)))
        }
        toFileUrl(PP) {
          let JP = this.memoizedFileURLs.get(PP);
          if (JP) return JP;
          if (SP) {
            let JP = SP(PP).toString();
            return this.memoizedFileURLs.set(PP, JP), JP
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(PP) {
          let JP = this.memoizedURLs.get(PP);
          if (JP) return JP;
          "\\" === sP && (PP = PP.replace(/\\/g, "/"));
          let RP = encodeURI(PP).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(PP, RP), RP
        }
      }
    }

    function XR() {
      if (eJ) return qJ;
      eJ = 1;
      let PP = YR();
      class JP extends PP {
        constructor(PP) {
          super(PP), this.type = "comment"
        }
      }
      return qJ = JP, JP.default = JP, qJ
    }

    function oR() {
      if (KJ) return dJ;
      KJ = 1;
      let PP, JP, RP, AP, {
          isClean: fP,
          my: sP
        } = TR(),
        SP = iR(),
        GP = XR(),
        lP = YR();

      function wP(PP) {
        return PP.map((PP => (PP.nodes && (PP.nodes = wP(PP.nodes)), delete PP.source, PP)))
      }

      function IP(PP) {
        if (PP[fP] = !1, PP.proxyOf.nodes)
          for (let JP of PP.proxyOf.nodes) IP(JP)
      }
      class gP extends lP {
        append() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          for (let AP of JP) {
            let PP = this.normalize(AP, this.last);
            for (let JP of PP) this.proxyOf.nodes.push(JP)
          }
          return this.markDirty(), this
        }
        cleanRaws(PP) {
          if (super.cleanRaws(PP), this.nodes)
            for (let JP of this.nodes) JP.cleanRaws(PP)
        }
        each(PP) {
          if (!this.proxyOf.nodes) return;
          let JP, RP, AP = this.getIterator();
          for (; this.indexes[AP] < this.proxyOf.nodes.length && (JP = this.indexes[AP], RP = PP(this.proxyOf.nodes[JP], JP), !1 !== RP);) this.indexes[AP] += 1;
          return delete this.indexes[AP], RP
        }
        every(PP) {
          return this.nodes.every(PP)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let PP = this.lastEach;
          return this.indexes[PP] = 0, PP
        }
        getProxyProcessor() {
          return {
            get: (PP, JP) => "proxyOf" === JP ? PP : PP[JP] ? "each" === JP || "string" === typeof JP && JP.startsWith("walk") ? function() {
              for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
              return PP[JP](...AP.map((PP => "function" === typeof PP ? (JP, RP) => PP(JP.toProxy(), RP) : PP)))
            } : "every" === JP || "some" === JP ? RP => PP[JP]((function(PP) {
              for (var JP = arguments.length, AP = new Array(JP > 1 ? JP - 1 : 0), fP = 1; fP < JP; fP++) AP[fP - 1] = arguments[fP];
              return RP(PP.toProxy(), ...AP)
            })) : "root" === JP ? () => PP.root().toProxy() : "nodes" === JP ? PP.nodes.map((PP => PP.toProxy())) : "first" === JP || "last" === JP ? PP[JP].toProxy() : PP[JP] : PP[JP],
            set: (PP, JP, RP) => (PP[JP] === RP || (PP[JP] = RP, "name" !== JP && "params" !== JP && "selector" !== JP || PP.markDirty()), !0)
          }
        }
        index(PP) {
          return "number" === typeof PP ? PP : (PP.proxyOf && (PP = PP.proxyOf), this.proxyOf.nodes.indexOf(PP))
        }
        insertAfter(PP, JP) {
          let RP, AP = this.index(PP),
            fP = this.normalize(JP, this.proxyOf.nodes[AP]).reverse();
          AP = this.index(PP);
          for (let sP of fP) this.proxyOf.nodes.splice(AP + 1, 0, sP);
          for (let sP in this.indexes) RP = this.indexes[sP], AP < RP && (this.indexes[sP] = RP + fP.length);
          return this.markDirty(), this
        }
        insertBefore(PP, JP) {
          let RP, AP = this.index(PP),
            fP = 0 === AP && "prepend",
            sP = this.normalize(JP, this.proxyOf.nodes[AP], fP).reverse();
          AP = this.index(PP);
          for (let SP of sP) this.proxyOf.nodes.splice(AP, 0, SP);
          for (let SP in this.indexes) RP = this.indexes[SP], AP <= RP && (this.indexes[SP] = RP + sP.length);
          return this.markDirty(), this
        }
        normalize(AP, lP) {
          if ("string" === typeof AP) AP = wP(PP(AP).nodes);
          else if ("undefined" === typeof AP) AP = [];
          else if (Array.isArray(AP)) {
            AP = AP.slice(0);
            for (let PP of AP) PP.parent && PP.parent.removeChild(PP, "ignore")
          } else if ("root" === AP.type && "document" !== this.type) {
            AP = AP.nodes.slice(0);
            for (let PP of AP) PP.parent && PP.parent.removeChild(PP, "ignore")
          } else if (AP.type) AP = [AP];
          else if (AP.prop) {
            if ("undefined" === typeof AP.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof AP.value && (AP.value = String(AP.value)), AP = [new SP(AP)]
          } else if (AP.selector) AP = [new JP(AP)];
          else if (AP.name) AP = [new RP(AP)];
          else {
            if (!AP.text) throw new Error("Unknown node type in node creation");
            AP = [new GP(AP)]
          }
          return AP.map((PP => (PP[sP] || gP.rebuild(PP), (PP = PP.proxyOf).parent && PP.parent.removeChild(PP), PP[fP] && IP(PP), "undefined" === typeof PP.raws.before && lP && "undefined" !== typeof lP.raws.before && (PP.raws.before = lP.raws.before.replace(/\S/g, "")), PP.parent = this.proxyOf, PP)))
        }
        prepend() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          JP = JP.reverse();
          for (let AP of JP) {
            let PP = this.normalize(AP, this.first, "prepend").reverse();
            for (let JP of PP) this.proxyOf.nodes.unshift(JP);
            for (let JP in this.indexes) this.indexes[JP] = this.indexes[JP] + PP.length
          }
          return this.markDirty(), this
        }
        push(PP) {
          return PP.parent = this, this.proxyOf.nodes.push(PP), this
        }
        removeAll() {
          for (let PP of this.proxyOf.nodes) PP.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(PP) {
          let JP;
          PP = this.index(PP), this.proxyOf.nodes[PP].parent = void 0, this.proxyOf.nodes.splice(PP, 1);
          for (let RP in this.indexes) JP = this.indexes[RP], JP >= PP && (this.indexes[RP] = JP - 1);
          return this.markDirty(), this
        }
        replaceValues(PP, JP, RP) {
          return RP || (RP = JP, JP = {}), this.walkDecls((AP => {
            JP.props && !JP.props.includes(AP.prop) || JP.fast && !AP.value.includes(JP.fast) || (AP.value = AP.value.replace(PP, RP))
          })), this.markDirty(), this
        }
        some(PP) {
          return this.nodes.some(PP)
        }
        walk(PP) {
          return this.each(((JP, RP) => {
            let AP;
            try {
              AP = PP(JP, RP)
            } catch (fP) {
              throw JP.addToError(fP)
            }
            return !1 !== AP && JP.walk && (AP = JP.walk(PP)), AP
          }))
        }
        walkAtRules(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("atrule" === RP.type && PP.test(RP.name)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("atrule" === RP.type && RP.name === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("atrule" === PP.type) return JP(PP, RP)
          })))
        }
        walkComments(PP) {
          return this.walk(((JP, RP) => {
            if ("comment" === JP.type) return PP(JP, RP)
          }))
        }
        walkDecls(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("decl" === RP.type && PP.test(RP.prop)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("decl" === RP.type && RP.prop === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("decl" === PP.type) return JP(PP, RP)
          })))
        }
        walkRules(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("rule" === RP.type && PP.test(RP.selector)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("rule" === RP.type && RP.selector === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("rule" === PP.type) return JP(PP, RP)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return gP.registerParse = JP => {
        PP = JP
      }, gP.registerRule = PP => {
        JP = PP
      }, gP.registerAtRule = PP => {
        RP = PP
      }, gP.registerRoot = PP => {
        AP = PP
      }, dJ = gP, gP.default = gP, gP.rebuild = PP => {
        "atrule" === PP.type ? Object.setPrototypeOf(PP, RP.prototype) : "rule" === PP.type ? Object.setPrototypeOf(PP, JP.prototype) : "decl" === PP.type ? Object.setPrototypeOf(PP, SP.prototype) : "comment" === PP.type ? Object.setPrototypeOf(PP, GP.prototype) : "root" === PP.type && Object.setPrototypeOf(PP, AP.prototype), PP[sP] = !0, PP.nodes && PP.nodes.forEach((PP => {
          gP.rebuild(PP)
        }))
      }, dJ
    }

    function NR() {
      if (QJ) return BJ;
      QJ = 1;
      let PP, JP, RP = oR();
      class AP extends RP {
        constructor(PP) {
          super({
            type: "document",
            ...PP
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new PP(new JP, this, RP).stringify()
        }
      }
      return AP.registerLazyResult = JP => {
        PP = JP
      }, AP.registerProcessor = PP => {
        JP = PP
      }, BJ = AP, AP.default = AP, BJ
    }

    function cR() {
      if (MJ) return CJ;
      MJ = 1;
      let PP = {};
      return CJ = function(JP) {
        PP[JP] || (PP[JP] = !0, "undefined" !== typeof console && console.warn && console.warn(JP))
      }
    }

    function FR() {
      if (tJ) return UJ;
      tJ = 1;
      class PP {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = PP, JP.node && JP.node.source) {
            let PP = JP.node.rangeBy(JP);
            this.line = PP.start.line, this.column = PP.start.column, this.endLine = PP.end.line, this.endColumn = PP.end.column
          }
          for (let RP in JP) this[RP] = JP[RP]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return UJ = PP, PP.default = PP, UJ
    }

    function kR() {
      if (VJ) return bJ;
      VJ = 1;
      let PP = FR();
      class JP {
        constructor(PP, JP, RP) {
          this.processor = PP, this.messages = [], this.root = JP, this.opts = RP, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          RP.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (RP.plugin = this.lastPlugin.postcssPlugin);
          let AP = new PP(JP, RP);
          return this.messages.push(AP), AP
        }
        warnings() {
          return this.messages.filter((PP => "warning" === PP.type))
        }
        get content() {
          return this.css
        }
      }
      return bJ = JP, JP.default = JP, bJ
    }

    function qR() {
      if (JR) return PR;
      JR = 1;
      let PP = oR();
      class JP extends PP {
        constructor(PP) {
          super(PP), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return PR = JP, JP.default = JP, PP.registerAtRule(JP), PR
    }

    function eR() {
      if (AR) return RR;
      AR = 1;
      let PP, JP, RP = oR();
      class AP extends RP {
        constructor(PP) {
          super(PP), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(PP, JP, RP) {
          let AP = super.normalize(PP);
          if (JP)
            if ("prepend" === RP) this.nodes.length > 1 ? JP.raws.before = this.nodes[1].raws.before : delete JP.raws.before;
            else if (this.first !== JP)
            for (let fP of AP) fP.raws.before = JP.raws.before;
          return AP
        }
        removeChild(PP, JP) {
          let RP = this.index(PP);
          return !JP && 0 === RP && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[RP].raws.before), super.removeChild(PP)
        }
        toResult() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new PP(new JP, this, RP).stringify()
        }
      }
      return AP.registerLazyResult = JP => {
        PP = JP
      }, AP.registerProcessor = PP => {
        JP = PP
      }, RR = AP, AP.default = AP, RP.registerRoot(AP), RR
    }

    function dR() {
      if (sR) return fR;
      sR = 1;
      let PP = {
        comma: JP => PP.split(JP, [","], !0),
        space: JP => PP.split(JP, [" ", "\n", "\t"]),
        split(PP, JP, RP) {
          let AP = [],
            fP = "",
            sP = !1,
            SP = 0,
            GP = !1,
            lP = "",
            wP = !1;
          for (let IP of PP) wP ? wP = !1 : "\\" === IP ? wP = !0 : GP ? IP === lP && (GP = !1) : '"' === IP || "'" === IP ? (GP = !0, lP = IP) : "(" === IP ? SP += 1 : ")" === IP ? SP > 0 && (SP -= 1) : 0 === SP && JP.includes(IP) && (sP = !0), sP ? ("" !== fP && AP.push(fP.trim()), fP = "", sP = !1) : fP += IP;
          return (RP || "" !== fP) && AP.push(fP.trim()), AP
        }
      };
      return fR = PP, PP.default = PP, fR
    }

    function KR() {
      if (GR) return SR;
      GR = 1;
      let PP = oR(),
        JP = dR();
      class RP extends PP {
        constructor(PP) {
          super(PP), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JP.comma(this.selector)
        }
        set selectors(PP) {
          let JP = this.selector ? this.selector.match(/,\s*/) : null,
            RP = JP ? JP[0] : "," + this.raw("between", "beforeOpen");
          this.selector = PP.join(RP)
        }
      }
      return SR = RP, RP.default = RP, PP.registerRule(RP), SR
    }

    function BR() {
      if (wR) return lR;
      wR = 1;
      let PP = iR(),
        JP = function() {
          if (uJ) return EJ;
          uJ = 1;
          const PP = "'".charCodeAt(0),
            JP = '"'.charCodeAt(0),
            RP = "\\".charCodeAt(0),
            AP = "/".charCodeAt(0),
            fP = "\n".charCodeAt(0),
            sP = " ".charCodeAt(0),
            SP = "\f".charCodeAt(0),
            GP = "\t".charCodeAt(0),
            lP = "\r".charCodeAt(0),
            wP = "[".charCodeAt(0),
            IP = "]".charCodeAt(0),
            gP = "(".charCodeAt(0),
            jP = ")".charCodeAt(0),
            vP = "{".charCodeAt(0),
            yP = "}".charCodeAt(0),
            zP = ";".charCodeAt(0),
            pP = "*".charCodeAt(0),
            xP = ":".charCodeAt(0),
            LP = "@".charCodeAt(0),
            HP = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ZP = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            nP = /.[\r\n"'(/\\]/,
            DP = /[\da-f]/i;
          return EJ = function(TP) {
            let hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              cP = TP.css.valueOf(),
              FP = NP.ignoreErrors,
              kP = cP.length,
              qP = 0,
              eP = [],
              dP = [];

            function KP(PP) {
              throw TP.error("Unclosed " + PP, qP)
            }
            return {
              back: function(PP) {
                dP.push(PP)
              },
              endOfFile: function() {
                return 0 === dP.length && qP >= kP
              },
              nextToken: function(TP) {
                if (dP.length) return dP.pop();
                if (qP >= kP) return;
                let NP = !!TP && TP.ignoreUnclosed;
                switch (hP = cP.charCodeAt(qP), hP) {
                  case fP:
                  case sP:
                  case GP:
                  case lP:
                  case SP:
                    aP = qP;
                    do {
                      aP += 1, hP = cP.charCodeAt(aP)
                    } while (hP === sP || hP === fP || hP === GP || hP === lP || hP === SP);
                    oP = ["space", cP.slice(qP, aP)], qP = aP - 1;
                    break;
                  case wP:
                  case IP:
                  case vP:
                  case yP:
                  case xP:
                  case zP:
                  case jP: {
                    let PP = String.fromCharCode(hP);
                    oP = [PP, PP, qP];
                    break
                  }
                  case gP:
                    if (rP = eP.length ? eP.pop()[1] : "", XP = cP.charCodeAt(qP + 1), "url" === rP && XP !== PP && XP !== JP && XP !== sP && XP !== fP && XP !== GP && XP !== SP && XP !== lP) {
                      aP = qP;
                      do {
                        if (mP = !1, aP = cP.indexOf(")", aP + 1), -1 === aP) {
                          if (FP || NP) {
                            aP = qP;
                            break
                          }
                          KP("bracket")
                        }
                        for (OP = aP; cP.charCodeAt(OP - 1) === RP;) OP -= 1, mP = !mP
                      } while (mP);
                      oP = ["brackets", cP.slice(qP, aP + 1), qP, aP], qP = aP
                    } else aP = cP.indexOf(")", qP + 1), iP = cP.slice(qP, aP + 1), -1 === aP || nP.test(iP) ? oP = ["(", "(", qP] : (oP = ["brackets", iP, qP, aP], qP = aP);
                    break;
                  case PP:
                  case JP:
                    YP = hP === PP ? "'" : '"', aP = qP;
                    do {
                      if (mP = !1, aP = cP.indexOf(YP, aP + 1), -1 === aP) {
                        if (FP || NP) {
                          aP = qP + 1;
                          break
                        }
                        KP("string")
                      }
                      for (OP = aP; cP.charCodeAt(OP - 1) === RP;) OP -= 1, mP = !mP
                    } while (mP);
                    oP = ["string", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  case LP:
                    HP.lastIndex = qP + 1, HP.test(cP), aP = 0 === HP.lastIndex ? cP.length - 1 : HP.lastIndex - 2, oP = ["at-word", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  case RP:
                    for (aP = qP, WP = !0; cP.charCodeAt(aP + 1) === RP;) aP += 1, WP = !WP;
                    if (hP = cP.charCodeAt(aP + 1), WP && hP !== AP && hP !== sP && hP !== fP && hP !== GP && hP !== lP && hP !== SP && (aP += 1, DP.test(cP.charAt(aP)))) {
                      for (; DP.test(cP.charAt(aP + 1));) aP += 1;
                      cP.charCodeAt(aP + 1) === sP && (aP += 1)
                    }
                    oP = ["word", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  default:
                    hP === AP && cP.charCodeAt(qP + 1) === pP ? (aP = cP.indexOf("*/", qP + 2) + 1, 0 === aP && (FP || NP ? aP = cP.length : KP("comment")), oP = ["comment", cP.slice(qP, aP + 1), qP, aP], qP = aP) : (ZP.lastIndex = qP + 1, ZP.test(cP), aP = 0 === ZP.lastIndex ? cP.length - 1 : ZP.lastIndex - 2, oP = ["word", cP.slice(qP, aP + 1), qP, aP], eP.push(oP), qP = aP)
                }
                return qP++, oP
              },
              position: function() {
                return qP
              }
            }
          }, EJ
        }(),
        RP = XR(),
        AP = qR(),
        fP = eR(),
        sP = KR();
      const SP = {
        empty: !0,
        space: !0
      };
      return lR = class {
        constructor(PP) {
          this.input = PP, this.root = new fP, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: PP,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(PP) {
          let JP, RP, fP, sP = new AP;
          sP.name = PP[1].slice(1), "" === sP.name && this.unnamedAtrule(sP, PP), this.init(sP, PP[2]);
          let SP = !1,
            GP = !1,
            lP = [],
            wP = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JP = (PP = this.tokenizer.nextToken())[0], "(" === JP || "[" === JP ? wP.push("(" === JP ? ")" : "]") : "{" === JP && wP.length > 0 ? wP.push("}") : JP === wP[wP.length - 1] && wP.pop(), 0 === wP.length) {
              if (";" === JP) {
                sP.source.end = this.YH(PP[2]), sP.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JP) {
                GP = !0;
                break
              }
              if ("}" === JP) {
                if (lP.length > 0) {
                  for (fP = lP.length - 1, RP = lP[fP]; RP && "space" === RP[0];) RP = lP[--fP];
                  RP && (sP.source.end = this.YH(RP[3] || RP[2]), sP.source.end.offset++)
                }
                this.end(PP);
                break
              }
              lP.push(PP)
            } else lP.push(PP);
            if (this.tokenizer.endOfFile()) {
              SP = !0;
              break
            }
          }
          sP.raws.between = this.spacesAndCommentsFromEnd(lP), lP.length ? (sP.raws.afterName = this.spacesAndCommentsFromStart(lP), this.raw(sP, "params", lP), SP && (PP = lP[lP.length - 1], sP.source.end = this.YH(PP[3] || PP[2]), sP.source.end.offset++, this.spaces = sP.raws.between, sP.raws.between = "")) : (sP.raws.afterName = "", sP.params = ""), GP && (sP.nodes = [], this.current = sP)
        }
        checkMissedSemicolon(PP) {
          let JP = this.colon(PP);
          if (!1 === JP) return;
          let RP, AP = 0;
          for (let fP = JP - 1; fP >= 0 && (RP = PP[fP], "space" === RP[0] || (AP += 1, 2 !== AP)); fP--);
          throw this.input.error("Missed semicolon", "word" === RP[0] ? RP[3] + 1 : RP[2])
        }
        colon(PP) {
          let JP, RP, AP, fP = 0;
          for (let [sP, SP] of PP.entries()) {
            if (JP = SP, RP = JP[0], "(" === RP && (fP += 1), ")" === RP && (fP -= 1), 0 === fP && ":" === RP) {
              if (AP) {
                if ("word" === AP[0] && "progid" === AP[1]) continue;
                return sP
              }
              this.doubleColon(JP)
            }
            AP = JP
          }
          return !1
        }
        comment(PP) {
          let JP = new RP;
          this.init(JP, PP[2]), JP.source.end = this.YH(PP[3] || PP[2]), JP.source.end.offset++;
          let AP = PP[1].slice(2, -2);
          if (/^\s*$/.test(AP)) JP.text = "", JP.raws.left = AP, JP.raws.right = "";
          else {
            let PP = AP.match(/^(\s*)([^]*\S)(\s*)$/);
            JP.text = PP[2], JP.raws.left = PP[1], JP.raws.right = PP[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JP(this.input)
        }
        decl(JP, RP) {
          let AP = new PP;
          this.init(AP, JP[0][2]);
          let fP, sP = JP[JP.length - 1];
          for (";" === sP[0] && (this.semicolon = !0, JP.pop()), AP.source.end = this.YH(sP[3] || sP[2] || function(PP) {
              for (let JP = PP.length - 1; JP >= 0; JP--) {
                let RP = PP[JP],
                  AP = RP[3] || RP[2];
                if (AP) return AP
              }
            }(JP)), AP.source.end.offset++;
            "word" !== JP[0][0];) 1 === JP.length && this.unknownWord(JP), AP.raws.before += JP.shift()[1];
          for (AP.source.start = this.YH(JP[0][2]), AP.prop = ""; JP.length;) {
            let PP = JP[0][0];
            if (":" === PP || "space" === PP || "comment" === PP) break;
            AP.prop += JP.shift()[1]
          }
          for (AP.raws.between = ""; JP.length;) {
            if (fP = JP.shift(), ":" === fP[0]) {
              AP.raws.between += fP[1];
              break
            }
            "word" === fP[0] && /\w/.test(fP[1]) && this.unknownWord([fP]), AP.raws.between += fP[1]
          }
          "_" !== AP.prop[0] && "*" !== AP.prop[0] || (AP.raws.before += AP.prop[0], AP.prop = AP.prop.slice(1));
          let SP, GP = [];
          for (; JP.length && (SP = JP[0][0], "space" === SP || "comment" === SP);) GP.push(JP.shift());
          this.precheckMissedSemicolon(JP);
          for (let PP = JP.length - 1; PP >= 0; PP--) {
            if (fP = JP[PP], "!important" === fP[1].toLowerCase()) {
              AP.important = !0;
              let RP = this.stringFrom(JP, PP);
              RP = this.spacesFromEnd(JP) + RP, " !important" !== RP && (AP.raws.important = RP);
              break
            }
            if ("important" === fP[1].toLowerCase()) {
              let RP = JP.slice(0),
                fP = "";
              for (let JP = PP; JP > 0; JP--) {
                let PP = RP[JP][0];
                if (0 === fP.trim().indexOf("!") && "space" !== PP) break;
                fP = RP.pop()[1] + fP
              }
              0 === fP.trim().indexOf("!") && (AP.important = !0, AP.raws.important = fP, JP = RP)
            }
            if ("space" !== fP[0] && "comment" !== fP[0]) break
          }
          JP.some((PP => "space" !== PP[0] && "comment" !== PP[0])) && (AP.raws.between += GP.map((PP => PP[1])).join(""), GP = []), this.raw(AP, "value", GP.concat(JP), RP), AP.value.includes(":") && !RP && this.checkMissedSemicolon(JP)
        }
        doubleColon(PP) {
          throw this.input.error("Double colon", {
            offset: PP[2]
          }, {
            offset: PP[2] + PP[1].length
          })
        }
        emptyRule(PP) {
          let JP = new sP;
          this.init(JP, PP[2]), JP.selector = "", JP.raws.between = "", this.current = JP
        }
        end(PP) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.YH(PP[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(PP)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.YH(this.tokenizer.position())
        }
        freeSemicolon(PP) {
          if (this.spaces += PP[1], this.current.nodes) {
            let PP = this.current.nodes[this.current.nodes.length - 1];
            PP && "rule" === PP.type && !PP.raws.ownSemicolon && (PP.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        YH(PP) {
          let JP = this.input.fromOffset(PP);
          return {
            column: JP.col,
            line: JP.line,
            offset: PP
          }
        }
        init(PP, JP) {
          this.current.push(PP), PP.source = {
            input: this.input,
            start: this.YH(JP)
          }, PP.raws.before = this.spaces, this.spaces = "", "comment" !== PP.type && (this.semicolon = !1)
        }
        other(PP) {
          let JP = !1,
            RP = null,
            AP = !1,
            fP = null,
            sP = [],
            SP = PP[1].startsWith("--"),
            GP = [],
            lP = PP;
          for (; lP;) {
            if (RP = lP[0], GP.push(lP), "(" === RP || "[" === RP) fP || (fP = lP), sP.push("(" === RP ? ")" : "]");
            else if (SP && AP && "{" === RP) fP || (fP = lP), sP.push("}");
            else if (0 === sP.length) {
              if (";" === RP) {
                if (AP) return void this.decl(GP, SP);
                break
              }
              if ("{" === RP) return void this.rule(GP);
              if ("}" === RP) {
                this.tokenizer.back(GP.pop()), JP = !0;
                break
              }
              ":" === RP && (AP = !0)
            } else RP === sP[sP.length - 1] && (sP.pop(), 0 === sP.length && (fP = null));
            lP = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JP = !0), sP.length > 0 && this.unclosedBracket(fP), JP && AP) {
            if (!SP)
              for (; GP.length && (lP = GP[GP.length - 1][0], "space" === lP || "comment" === lP);) this.tokenizer.back(GP.pop());
            this.decl(GP, SP)
          } else this.unknownWord(GP)
        }
        parse() {
          let PP;
          for (; !this.tokenizer.endOfFile();) switch (PP = this.tokenizer.nextToken(), PP[0]) {
            case "space":
              this.spaces += PP[1];
              break;
            case ";":
              this.freeSemicolon(PP);
              break;
            case "}":
              this.end(PP);
              break;
            case "comment":
              this.comment(PP);
              break;
            case "at-word":
              this.atrule(PP);
              break;
            case "{":
              this.emptyRule(PP);
              break;
            default:
              this.other(PP)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(PP, JP, RP, AP) {
          let fP, sP, GP, lP, wP = RP.length,
            IP = "",
            gP = !0;
          for (let jP = 0; jP < wP; jP += 1) fP = RP[jP], sP = fP[0], "space" !== sP || jP !== wP - 1 || AP ? "comment" === sP ? (lP = RP[jP - 1] ? RP[jP - 1][0] : "empty", GP = RP[jP + 1] ? RP[jP + 1][0] : "empty", SP[lP] || SP[GP] || "," === IP.slice(-1) ? gP = !1 : IP += fP[1]) : IP += fP[1] : gP = !1;
          if (!gP) {
            let AP = RP.reduce(((PP, JP) => PP + JP[1]), "");
            PP.raws[JP] = {
              raw: AP,
              value: IP
            }
          }
          PP[JP] = IP
        }
        rule(PP) {
          PP.pop();
          let JP = new sP;
          this.init(JP, PP[0][2]), JP.raws.between = this.spacesAndCommentsFromEnd(PP), this.raw(JP, "selector", PP), this.current = JP
        }
        spacesAndCommentsFromEnd(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP || "comment" === JP);) RP = PP.pop()[1] + RP;
          return RP
        }
        spacesAndCommentsFromStart(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[0][0], "space" === JP || "comment" === JP);) RP += PP.shift()[1];
          return RP
        }
        spacesFromEnd(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP);) RP = PP.pop()[1] + RP;
          return RP
        }
        stringFrom(PP, JP) {
          let RP = "";
          for (let AP = JP; AP < PP.length; AP++) RP += PP[AP][1];
          return PP.splice(JP, PP.length - JP), RP
        }
        unclosedBlock() {
          let PP = this.current.source.start;
          throw this.input.error("Unclosed block", PP.line, PP.column)
        }
        unclosedBracket(PP) {
          throw this.input.error("Unclosed bracket", {
            offset: PP[2]
          }, {
            offset: PP[2] + 1
          })
        }
        unexpectedClose(PP) {
          throw this.input.error("Unexpected }", {
            offset: PP[2]
          }, {
            offset: PP[2] + 1
          })
        }
        unknownWord(PP) {
          throw this.input.error("Unknown word", {
            offset: PP[0][2]
          }, {
            offset: PP[0][2] + PP[0][1].length
          })
        }
        unnamedAtrule(PP, JP) {
          throw this.input.error("At-rule without name", {
            offset: JP[2]
          }, {
            offset: JP[2] + JP[1].length
          })
        }
      }
    }

    function QR() {
      if (gR) return IR;
      gR = 1;
      let PP = oR(),
        JP = BR(),
        RP = OR();

      function AP(PP, AP) {
        let fP = new RP(PP, AP),
          sP = new JP(fP);
        try {
          sP.parse()
        } catch (SP) {
          throw SP
        }
        return sP.root
      }
      return IR = AP, AP.default = AP, PP.registerParse(AP), IR
    }

    function CR() {
      if (vR) return jR;
      vR = 1;
      let {
        isClean: PP,
        my: JP
      } = TR(), RP = rR(), AP = aR(), fP = oR(), sP = NR(), SP = (cR(), kR()), GP = QR(), lP = eR();
      const wP = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        IP = {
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
        gP = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function jP(PP) {
        return "object" === typeof PP && "function" === typeof PP.then
      }

      function vP(PP) {
        let JP = !1,
          RP = wP[PP.type];
        return "decl" === PP.type ? JP = PP.prop.toLowerCase() : "atrule" === PP.type && (JP = PP.name.toLowerCase()), JP && PP.append ? [RP, RP + "-" + JP, 0, RP + "Exit", RP + "Exit-" + JP] : JP ? [RP, RP + "-" + JP, RP + "Exit", RP + "Exit-" + JP] : PP.append ? [RP, 0, RP + "Exit"] : [RP, RP + "Exit"]
      }

      function yP(PP) {
        let JP;
        return JP = "document" === PP.type ? ["Document", 0, "DocumentExit"] : "root" === PP.type ? ["Root", 0, "RootExit"] : vP(PP), {
          eventIndex: 0,
          events: JP,
          iterator: 0,
          node: PP,
          visitorIndex: 0,
          visitors: []
        }
      }

      function zP(JP) {
        return JP[PP] = !1, JP.nodes && JP.nodes.forEach((PP => zP(PP))), JP
      }
      let pP = {};
      class xP {
        constructor(PP, RP, AP) {
          let sP;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof RP || null === RP || "root" !== RP.type && "document" !== RP.type)
            if (RP instanceof xP || RP instanceof SP) sP = zP(RP.root), RP.map && ("undefined" === typeof AP.map && (AP.map = {}), AP.map.inline || (AP.map.inline = !1), AP.map.prev = RP.map);
            else {
              let PP = GP;
              AP.syntax && (PP = AP.syntax.parse), AP.parser && (PP = AP.parser), PP.parse && (PP = PP.parse);
              try {
                sP = PP(RP, AP)
              } catch (lP) {
                this.processed = !0, this.error = lP
              }
              sP && !sP[JP] && fP.rebuild(sP)
            }
          else sP = zP(RP);
          this.result = new SP(PP, sP, AP), this.helpers = {
            ...pP,
            postcss: pP,
            result: this.result
          }, this.plugins = this.processor.plugins.map((PP => "object" === typeof PP && PP.prepare ? {
            ...PP,
            ...PP.prepare(this.result)
          } : PP))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (PP) {
          return this.async().catch(PP)
        } finally(PP) {
          return this.async().then(PP, PP)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(PP, JP) {
          let RP = this.result.lastPlugin;
          try {
            JP && JP.addToError(PP), this.error = PP, "CssSyntaxError" !== PP.name || PP.plugin ? RP.postcssVersion : (PP.plugin = RP.postcssPlugin, PP.setMessage())
          } catch (AP) {
            console && console.error && console.error(AP)
          }
          return PP
        }
        prepareVisitors() {
          this.listeners = {};
          let PP = (PP, JP, RP) => {
            this.listeners[JP] || (this.listeners[JP] = []), this.listeners[JP].push([PP, RP])
          };
          for (let JP of this.plugins)
            if ("object" === typeof JP)
              for (let RP in JP) {
                if (!IP[RP] && /^[A-Z]/.test(RP)) throw new Error(`Unknown event ${RP} in ${JP.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!gP[RP])
                  if ("object" === typeof JP[RP])
                    for (let AP in JP[RP]) PP(JP, "*" === AP ? RP : RP + "-" + AP.toLowerCase(), JP[RP][AP]);
                  else "function" === typeof JP[RP] && PP(JP, RP, JP[RP])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let PP = 0; PP < this.plugins.length; PP++) {
            let RP = this.plugins[PP],
              AP = this.runOnRoot(RP);
            if (jP(AP)) try {
              await AP
            } catch (JP) {
              throw this.handleError(JP)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JP = this.result.root;
            for (; !JP[PP];) {
              JP[PP] = !0;
              let AP = [yP(JP)];
              for (; AP.length > 0;) {
                let PP = this.visitTick(AP);
                if (jP(PP)) try {
                  await PP
                } catch (RP) {
                  let PP = AP[AP.length - 1].node;
                  throw this.handleError(RP, PP)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [PP, AP] of this.listeners.OnceExit) {
                this.result.lastPlugin = PP;
                try {
                  if ("document" === JP.type) {
                    let PP = JP.nodes.map((PP => AP(PP, this.helpers)));
                    await Promise.all(PP)
                  } else await AP(JP, this.helpers)
                } catch (RP) {
                  throw this.handleError(RP)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(PP) {
          this.result.lastPlugin = PP;
          try {
            if ("object" === typeof PP && PP.Once) {
              if ("document" === this.result.root.type) {
                let JP = this.result.root.nodes.map((JP => PP.Once(JP, this.helpers)));
                return jP(JP[0]) ? Promise.all(JP) : JP
              }
              return PP.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof PP) return PP(this.result.root, this.result)
          } catch (JP) {
            throw this.handleError(JP)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let PP = this.result.opts,
            JP = AP;
          PP.syntax && (JP = PP.syntax.stringify), PP.stringifier && (JP = PP.stringifier), JP.stringify && (JP = JP.stringify);
          let fP = new RP(JP, this.result.root, this.result.opts).generate();
          return this.result.css = fP[0], this.result.map = fP[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let PP of this.plugins) {
            if (jP(this.runOnRoot(PP))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JP = this.result.root;
            for (; !JP[PP];) JP[PP] = !0, this.walkSync(JP);
            if (this.listeners.OnceExit)
              if ("document" === JP.type)
                for (let PP of JP.nodes) this.visitSync(this.listeners.OnceExit, PP);
              else this.visitSync(this.listeners.OnceExit, JP)
          }
          return this.result
        }
        then(PP, JP) {
          return this.async().then(PP, JP)
        }
        toString() {
          return this.css
        }
        visitSync(PP, JP) {
          for (let [AP, fP] of PP) {
            let PP;
            this.result.lastPlugin = AP;
            try {
              PP = fP(JP, this.helpers)
            } catch (RP) {
              throw this.handleError(RP, JP.proxyOf)
            }
            if ("root" !== JP.type && "document" !== JP.type && !JP.parent) return !0;
            if (jP(PP)) throw this.getAsyncError()
          }
        }
        visitTick(JP) {
          let RP = JP[JP.length - 1],
            {
              node: AP,
              visitors: fP
            } = RP;
          if ("root" !== AP.type && "document" !== AP.type && !AP.parent) return void JP.pop();
          if (fP.length > 0 && RP.visitorIndex < fP.length) {
            let [PP, JP] = fP[RP.visitorIndex];
            RP.visitorIndex += 1, RP.visitorIndex === fP.length && (RP.visitors = [], RP.visitorIndex = 0), this.result.lastPlugin = PP;
            try {
              return JP(AP.toProxy(), this.helpers)
            } catch (SP) {
              throw this.handleError(SP, AP)
            }
          }
          if (0 !== RP.iterator) {
            let fP, sP = RP.iterator;
            for (; fP = AP.nodes[AP.indexes[sP]];)
              if (AP.indexes[sP] += 1, !fP[PP]) return fP[PP] = !0, void JP.push(yP(fP));
            RP.iterator = 0, delete AP.indexes[sP]
          }
          let sP = RP.events;
          for (; RP.eventIndex < sP.length;) {
            let JP = sP[RP.eventIndex];
            if (RP.eventIndex += 1, 0 === JP) return void(AP.nodes && AP.nodes.length && (AP[PP] = !0, RP.iterator = AP.getIterator()));
            if (this.listeners[JP]) return void(RP.visitors = this.listeners[JP])
          }
          JP.pop()
        }
        walkSync(JP) {
          JP[PP] = !0;
          let RP = vP(JP);
          for (let AP of RP)
            if (0 === AP) JP.nodes && JP.each((JP => {
              JP[PP] || this.walkSync(JP)
            }));
            else {
              let PP = this.listeners[AP];
              if (PP && this.visitSync(PP, JP.toProxy())) return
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
      return xP.registerPostcss = PP => {
        pP = PP
      }, jR = xP, xP.default = xP, lP.registerLazyResult(xP), sP.registerLazyResult(xP), jR
    }

    function MR() {
      if (xR) return pR;
      xR = 1;
      let PP = function() {
          if (zR) return yR;
          zR = 1;
          let PP = rR(),
            JP = aR(),
            RP = (cR(), QR());
          const AP = kR();
          class fP {
            constructor(RP, fP, sP) {
              let SP;
              fP = fP.toString(), this.stringified = !1, this._processor = RP, this._css = fP, this._opts = sP, this._map = void 0;
              let GP = JP;
              this.result = new AP(this._processor, SP, this._opts), this.result.css = fP;
              let lP = this;
              Object.defineProperty(this.result, "root", {
                get: () => lP.root
              });
              let wP = new PP(GP, SP, this._opts, fP);
              if (wP.isMap()) {
                let [PP, JP] = wP.generate();
                PP && (this.result.css = PP), JP && (this.result.map = JP)
              } else wP.clearAnnotation(), this.result.css = wP.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (PP) {
              return this.async().catch(PP)
            } finally(PP) {
              return this.async().then(PP, PP)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(PP, JP) {
              return this.async().then(PP, JP)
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
              let PP, JP = RP;
              try {
                PP = JP(this._css, this._opts)
              } catch (AP) {
                this.error = AP
              }
              if (this.error) throw this.error;
              return this._root = PP, PP
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return yR = fP, fP.default = fP, yR
        }(),
        JP = CR(),
        RP = NR(),
        AP = eR();
      class fP {
        constructor() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(PP)
        }
        normalize(PP) {
          let JP = [];
          for (let RP of PP)
            if (!0 === RP.postcss ? RP = RP() : RP.postcss && (RP = RP.postcss), "object" === typeof RP && Array.isArray(RP.plugins)) JP = JP.concat(RP.plugins);
            else if ("object" === typeof RP && RP.postcssPlugin) JP.push(RP);
          else if ("function" === typeof RP) JP.push(RP);
          else {
            if ("object" !== typeof RP || !RP.parse && !RP.stringify) throw new Error(RP + " is not a PostCSS plugin")
          }
          return JP
        }
        process(RP) {
          let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || AP.parser || AP.stringifier || AP.syntax ? new JP(this, RP, AP) : new PP(this, RP, AP)
        }
        use(PP) {
          return this.plugins = this.plugins.concat(this.normalize([PP])), this
        }
      }
      return pR = fP, fP.default = fP, AP.registerProcessor(fP), RP.registerProcessor(fP), pR
    }
    const UR = jJ(function() {
      if (nR) return ZR;
      nR = 1;
      let PP = ZJ(),
        JP = iR(),
        RP = CR(),
        AP = oR(),
        fP = MR(),
        sP = aR(),
        SP = function() {
          if (HR) return LR;
          HR = 1;
          let PP = iR(),
            JP = mR(),
            RP = XR(),
            AP = qR(),
            fP = OR(),
            sP = eR(),
            SP = KR();

          function GP(lP, wP) {
            if (Array.isArray(lP)) return lP.map((PP => GP(PP)));
            let {
              inputs: IP,
              ...gP
            } = lP;
            if (IP) {
              wP = [];
              for (let PP of IP) {
                let RP = {
                  ...PP,
                  __proto__: fP.prototype
                };
                RP.map && (RP.map = {
                  ...RP.map,
                  __proto__: JP.prototype
                }), wP.push(RP)
              }
            }
            if (gP.nodes && (gP.nodes = lP.nodes.map((PP => GP(PP, wP)))), gP.source) {
              let {
                inputId: PP,
                ...JP
              } = gP.source;
              gP.source = JP, null != PP && (gP.source.input = wP[PP])
            }
            if ("root" === gP.type) return new sP(gP);
            if ("decl" === gP.type) return new PP(gP);
            if ("rule" === gP.type) return new SP(gP);
            if ("comment" === gP.type) return new RP(gP);
            if ("atrule" === gP.type) return new AP(gP);
            throw new Error("Unknown node type: " + lP.type)
          }
          return LR = GP, GP.default = GP, LR
        }(),
        GP = NR(),
        lP = FR(),
        wP = XR(),
        IP = qR(),
        gP = kR(),
        jP = OR(),
        vP = QR(),
        yP = dR(),
        zP = KR(),
        pP = eR(),
        xP = YR();

      function LP() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return 1 === JP.length && Array.isArray(JP[0]) && (JP = JP[0]), new fP(JP)
      }
      return LP.plugin = function(PP, JP) {
        let RP, AP = !1;

        function sP() {
          console && console.warn && !AP && (AP = !0, console.warn(PP + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(PP + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let RP = JP(...arguments);
          return RP.postcssPlugin = PP, RP.postcssVersion = (new fP).version, RP
        }
        return Object.defineProperty(sP, "postcss", {
          get: () => (RP || (RP = sP()), RP)
        }), sP.process = function(PP, JP, RP) {
          return LP([sP(RP)]).process(PP, JP)
        }, sP
      }, LP.stringify = sP, LP.parse = vP, LP.fromJSON = SP, LP.list = yP, LP.comment = PP => new wP(PP), LP.atRule = PP => new IP(PP), LP.decl = PP => new JP(PP), LP.rule = PP => new zP(PP), LP.root = PP => new pP(PP), LP.document = PP => new GP(PP), LP.CssSyntaxError = PP, LP.Declaration = JP, LP.OE = AP, LP.Processor = fP, LP.Document = GP, LP.Comment = wP, LP.Warning = lP, LP.AtRule = IP, LP.Result = gP, LP.Input = jP, LP.Rule = zP, LP.Root = pP, LP.Node = xP, RP.registerPostcss(LP), ZR = LP, LP.default = LP, ZR
    }());
    UR.stringify, UR.fromJSON, UR.plugin, UR.parse, UR.list, UR.document, UR.comment, UR.atRule, UR.rule, UR.decl, UR.root, UR.CssSyntaxError, UR.Declaration, UR.OE, UR.Processor, UR.Document, UR.Comment, UR.Warning, UR.AtRule, UR.Result, UR.Input, UR.Rule, UR.Root, UR.Node;
    const tR = {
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

    function bR(PP, JP) {
      const RP = null == JP ? void 0 : JP.stylesWithHoverClass.get(PP);
      if (RP) return RP;
      let AP = PP;
      try {
        AP = UR([IJ, gJ]).process(PP).css
      } catch (fP) {
        console.warn("Failed to adapt css for replay", fP)
      }
      return null == JP || JP.stylesWithHoverClass.set(PP, AP), AP
    }

    function VR() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const ER = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      uR = new WeakSet;

    function PA(PP) {
      if (PP.UNSAFE_allowUnprotectedRebuild) return;
      const JP = PP.doc.defaultView;
      if (JP && (!uR.has(PP.doc) || ! function(PP) {
          if (!PP || "IFRAME" !== PP.tagName) return !1;
          if (!("sandbox" in PP)) return !1;
          const JP = Array.from(PP.sandbox);
          return 1 === JP.length && "allow-same-origin" === JP[0]
        }(JP.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function JA(PP, JP, RP, AP) {
      const {
        doc: fP,
        hackCss: sP,
        cache: SP
      } = AP;
      PP.childNodes.length ? function(PP, JP, RP, AP) {
        const fP = [];
        for (const IP of PP.childNodes) IP.type === lP.Text && fP.push(IP);
        const sP = JP.split("/* rr_split */");
        for (; sP.length > 1 && sP.length > fP.length;) sP.splice(-2, 2, sP.slice(-2).join(""));
        let SP = "";
        RP && (SP = bR(sP.join(""), AP));
        let GP = 0,
          wP = -1;
        for (let lP = 0; lP < fP.length && lP !== sP.length; lP++) {
          const PP = fP[lP];
          let JP = sP[lP];
          const AP = lP < sP.length - 1 ? sP[lP + 1] : null;
          if (RP && AP) {
            let PP = GP,
              RP = AP.length;
            RP = Math.min(RP, 30);
            let fP = !1;
            for (; RP > 2; RP--) {
              const JP = AP.substring(0, RP),
                sP = SP.substring(GP).indexOf(JP);
              if (fP = -1 !== sP, fP) {
                PP += sP;
                break
              }
            }
            fP || (PP += JP.length), JP = SP.substring(GP, PP), GP = PP
          } else RP && (JP = SP.substring(GP)); - 1 !== wP && (JP = JP.substring(wP)), AP && (-1 !== wP || JP.endsWith("0p") && AP.startsWith("x")) && (wP = AP.indexOf("}"), -1 !== wP && (wP += 1, JP += AP.substring(0, wP))), PP.textContent = JP
        }
      }(PP, RP, sP, SP) : (sP && (RP = bR(RP, SP)), JP.appendChild(fP.createTextNode(RP)))
    }

    function RA(PP, JP) {
      var RP;
      const {
        doc: AP,
        hackCss: fP,
        cache: sP
      } = JP;
      switch (PP.type) {
        case lP.Document:
          return AP.implementation.createDocument(null, "", null);
        case lP.DocumentType:
          return AP.implementation.createDocumentType(PP.name || "html", PP.publicId, PP.systemId);
        case lP.Element: {
          const fP = function(PP) {
            let JP = tR[PP.tagName] ? tR[PP.tagName] : PP.tagName;
            return "link" === JP && PP.attributes._cssText && (JP = "style"), JP
          }(PP);
          let sP;
          PP.isSVG ? sP = AP.createElementNS("http://www.w3.org/2000/svg", fP) : (PP.isCustom && (null == (RP = AP.defaultView) ? void 0 : RP.customElements) && !AP.defaultView.customElements.get(PP.tagName) && AP.defaultView.customElements.define(PP.tagName, class extends AP.defaultView.HTMLElement {}), sP = AP.createElement(fP));
          const GP = {};
          for (const RP in PP.attributes) {
            if (!Object.prototype.hasOwnProperty.call(PP.attributes, RP)) continue;
            let lP = PP.attributes[RP];
            if (("option" !== fP || "selected" !== RP || !1 !== lP) && null !== lP)
              if (!0 === lP && (lP = ""), RP.startsWith("rr_")) GP[RP] = lP;
              else {
                if ("string" !== typeof lP);
                else {
                  if ("style" === fP && "_cssText" === RP) {
                    JA(PP, sP, lP, JP);
                    continue
                  }
                  if ("textarea" === fP && "value" === RP) {
                    sP.appendChild(AP.createTextNode(lP)), PP.childNodes = [];
                    continue
                  }
                }
                try {
                  if (PP.isSVG && "xlink:href" === RP) sP.setAttributeNS("http://www.w3.org/1999/xlink", RP, lP.toString());
                  else if ("onload" === RP || "onclick" === RP || "onmouse" === RP.substring(0, 7)) sP.setAttribute("_" + RP, lP.toString());
                  else {
                    if ("meta" === fP && "Content-Security-Policy" === PP.attributes["http-equiv"] && "content" === RP) {
                      sP.setAttribute("csp-content", lP.toString());
                      continue
                    }
                    "link" === fP && ("preload" === PP.attributes.rel && "script" === PP.attributes.as || "modulepreload" === PP.attributes.rel) || "link" === fP && "prefetch" === PP.attributes.rel && "string" === typeof PP.attributes.href && "js" === rP(PP.attributes.href) || ("img" === fP && PP.attributes.srcset && PP.attributes.rr_dataURL ? sP.setAttribute("rrweb-original-srcset", PP.attributes.srcset) : sP.setAttribute(RP, lP.toString()))
                  }
                } catch (SP) {}
              }
          }
          for (const JP in GP) {
            const RP = GP[JP];
            if ("canvas" === fP && "rr_dataURL" === JP) {
              const PP = AP.createElement("img");
              PP.onload = () => {
                const JP = sP.getContext("2d");
                JP && JP.drawImage(PP, 0, 0, PP.width, PP.height)
              }, PP.src = RP.toString(), sP.RRNodeType && (sP.rr_dataURL = RP.toString())
            } else if ("img" === fP && "rr_dataURL" === JP) {
              const JP = sP;
              JP.currentSrc.startsWith("data:") || (JP.setAttribute("rrweb-original-src", PP.attributes.src), JP.src = RP.toString())
            }
            if ("rr_width" === JP) sP.style.setProperty("width", RP.toString());
            else if ("rr_height" === JP) sP.style.setProperty("height", RP.toString());
            else if ("rr_mediaCurrentTime" === JP && "number" === typeof RP) sP.currentTime = RP;
            else if ("rr_mediaState" === JP) switch (RP) {
              case "played":
                sP.play().catch((PP => console.warn("media playback error", PP)));
                break;
              case "paused":
                sP.pause()
            } else "rr_mediaPlaybackRate" === JP && "number" === typeof RP ? sP.playbackRate = RP : "rr_mediaMuted" === JP && "boolean" === typeof RP ? sP.muted = RP : "rr_mediaLoop" === JP && "boolean" === typeof RP ? sP.loop = RP : "rr_mediaVolume" === JP && "number" === typeof RP ? sP.volume = RP : "rr_open_mode" === JP && sP.setAttribute("rr_open_mode", RP)
          }
          if (PP.isShadowHost)
            if (sP.shadowRoot)
              for (; sP.shadowRoot.firstChild;) sP.shadowRoot.removeChild(sP.shadowRoot.firstChild);
            else sP.attachShadow({
              mode: "open"
            });
          return "input" !== fP && "textarea" !== fP || sP.setAttribute("autocomplete", "off"), sP
        }
        case lP.Text:
          return PP.isStyle && fP ? AP.createTextNode(bR(PP.textContent, sP)) : AP.createTextNode(PP.textContent);
        case lP.CDATA:
          return AP.createCDATASection(PP.textContent);
        case lP.Comment:
          return AP.createComment(PP.textContent);
        default:
          return null
      }
    }

    function AA(PP, JP) {
      const {
        doc: RP,
        mirror: AP,
        skipChild: fP = !1,
        hackCss: sP = !0,
        afterAppend: SP,
        cache: GP
      } = JP;
      if (AP.has(PP.id)) {
        const JP = AP.hSP(PP.id),
          RP = AP.getMeta(JP);
        if (IP = PP, (wP = RP) && IP && wP.type === IP.type && (wP.type === lP.Document ? wP.compatMode === IP.compatMode : wP.type === lP.DocumentType ? wP.name === IP.name && wP.publicId === IP.publicId && wP.systemId === IP.systemId : wP.type === lP.Comment || wP.type === lP.Text || wP.type === lP.CDATA ? wP.textContent === IP.textContent : wP.type === lP.Element && wP.tagName === IP.tagName && JSON.stringify(wP.attributes) === JSON.stringify(IP.attributes) && wP.isSVG === IP.isSVG && wP.needBlock === IP.needBlock)) return AP.hSP(PP.id)
      }
      var wP, IP;
      let gP = RA(PP, {
        doc: RP,
        hackCss: sP,
        cache: GP
      });
      if (!gP) return null;
      if (PP.rootId && AP.hSP(PP.rootId) !== RP && AP.replace(PP.rootId, RP), PP.type === lP.Document && (RP.close(), RP.open(), "BackCompat" === PP.compatMode && PP.childNodes && PP.childNodes[0].type !== lP.DocumentType && (PP.childNodes[0].type === lP.Element && "xmlns" in PP.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === PP.childNodes[0].attributes.xmlns ? RP.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : RP.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), gP = RP), AP.add(gP, PP), (PP.type === lP.Document || PP.type === lP.Element) && !fP)
        for (const jP of PP.childNodes) {
          const JP = AA(jP, {
            doc: RP,
            mirror: AP,
            skipChild: !1,
            hackCss: sP,
            afterAppend: SP,
            cache: GP
          });
          if (JP) {
            if (jP.isShadow && ZP(gP) && gP.shadowRoot) gP.shadowRoot.appendChild(JP);
            else if (PP.type === lP.Document && jP.type == lP.Element) {
              const PP = JP;
              let RP = null;
              PP.childNodes.forEach((PP => {
                "BODY" === PP.nodeName && (RP = PP)
              })), RP ? (PP.removeChild(RP), gP.appendChild(JP), PP.appendChild(RP)) : gP.appendChild(JP)
            } else gP.appendChild(JP);
            SP && SP(JP, jP.id)
          } else console.warn("Failed to rebuild", jP)
        }
      return gP
    }

    function fA(PP, JP) {
      PA(JP);
      const {
        doc: RP,
        onVisit: AP,
        hackCss: fP = !0,
        afterAppend: sP,
        cache: SP,
        mirror: GP = new aP
      } = JP, wP = AA(PP, {
        doc: RP,
        mirror: GP,
        skipChild: !1,
        hackCss: fP,
        afterAppend: sP,
        cache: SP
      });
      return function(PP, JP) {
        for (const AP of PP.getIds()) PP.has(AP) && (RP = PP.hSP(AP), JP(RP));
        var RP
      }(GP, (PP => {
        AP && AP(PP),
          function(PP, JP) {
            const RP = JP.getMeta(PP);
            if ((null == RP ? void 0 : RP.type) !== lP.Element) return;
            const AP = PP;
            for (const fP in RP.attributes) {
              if (!Object.prototype.hasOwnProperty.call(RP.attributes, fP) || !fP.startsWith("rr_")) continue;
              const PP = RP.attributes[fP];
              "rr_scrollLeft" === fP && (AP.scrollLeft = PP), "rr_scrollTop" === fP && (AP.scrollTop = PP)
            }
          }(PP, GP)
      })), wP
    }
    var sA = Object.defineProperty,
      SA = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? sA(PP, JP, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: RP
      }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP),
      GA = Object.defineProperty,
      lA = (PP, JP, RP) => ((PP, JP, RP) => JP in PP ? GA(PP, JP, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: RP
      }) : PP[JP] = RP)(PP, "symbol" !== typeof JP ? JP + "" : JP, RP);
    Date.now().toString();
    let wA = class {
      constructor() {
        lA(this, "idNodeMap", new Map), lA(this, "nodeMetaMap", new WeakMap)
      }
      getId(PP) {
        var JP;
        if (!PP) return -1;
        return (null == (JP = this.getMeta(PP)) ? void 0 : JP.id) ?? -1
      }
      hSP(PP) {
        return this.idNodeMap.get(PP) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(PP) {
        return this.nodeMetaMap.get(PP) || null
      }
      removeNodeFromMap(PP) {
        const JP = this.getId(PP);
        this.idNodeMap.delete(JP), PP.childNodes && PP.childNodes.forEach((PP => this.removeNodeFromMap(PP)))
      }
      has(PP) {
        return this.idNodeMap.has(PP)
      }
      hasNode(PP) {
        return this.nodeMetaMap.has(PP)
      }
      add(PP, JP) {
        const RP = JP.id;
        this.idNodeMap.set(RP, PP), this.nodeMetaMap.set(PP, JP)
      }
      replace(PP, JP) {
        const RP = this.hSP(PP);
        if (RP) {
          const PP = this.nodeMetaMap.get(RP);
          PP && this.nodeMetaMap.set(JP, PP)
        }
        this.idNodeMap.set(PP, JP)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function IA(PP) {
      return PP && PP.__esModule && Object.prototype.hasOwnProperty.call(PP, "default") ? PP.default : PP
    }

    function gA(PP) {
      if (PP.__esModule) return PP;
      var JP = PP.default;
      if ("function" == typeof JP) {
        var RP = function PP() {
          return this instanceof PP ? Reflect.construct(JP, arguments, this.constructor) : JP.apply(this, arguments)
        };
        RP.prototype = JP.prototype
      } else RP = {};
      return Object.defineProperty(RP, "__esModule", {
        value: !0
      }), Object.keys(PP).forEach((function(JP) {
        var AP = Object.getOwnPropertyDescriptor(PP, JP);
        Object.defineProperty(RP, JP, AP.get ? AP : {
          enumerable: !0,
          get: function() {
            return PP[JP]
          }
        })
      })), RP
    }
    var jA, vA = {
      exports: {}
    };

    function yA() {
      if (jA) return vA.exports;
      jA = 1;
      var PP = String,
        JP = function() {
          return {
            isColorSupported: !1,
            reset: PP,
            bold: PP,
            dim: PP,
            italic: PP,
            underline: PP,
            inverse: PP,
            hidden: PP,
            strikethrough: PP,
            black: PP,
            red: PP,
            green: PP,
            yellow: PP,
            blue: PP,
            magenta: PP,
            cyan: PP,
            white: PP,
            gray: PP,
            bgBlack: PP,
            bgRed: PP,
            bgGreen: PP,
            bgYellow: PP,
            bgBlue: PP,
            bgMagenta: PP,
            bgCyan: PP,
            bgWhite: PP
          }
        };
      return vA.exports = JP(), vA.exports.createColors = JP, vA.exports
    }
    const zA = gA(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var pA, xA;

    function LA() {
      if (xA) return pA;
      xA = 1;
      let PP = yA(),
        JP = zA;
      class RP extends Error {
        constructor(PP, JP, AP, fP, sP, SP) {
          super(PP), this.name = "CssSyntaxError", this.reason = PP, sP && (this.file = sP), fP && (this.source = fP), SP && (this.plugin = SP), "undefined" !== typeof JP && "undefined" !== typeof AP && ("number" === typeof JP ? (this.line = JP, this.column = AP) : (this.line = JP.line, this.column = JP.column, this.endLine = AP.line, this.endColumn = AP.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, RP)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(RP) {
          if (!this.source) return "";
          let AP = this.source;
          null == RP && (RP = PP.isColorSupported), JP && RP && (AP = JP(AP));
          let fP, sP, SP = AP.split(/\r?\n/),
            GP = Math.max(this.line - 3, 0),
            lP = Math.min(this.line + 2, SP.length),
            wP = String(lP).length;
          if (RP) {
            let {
              bold: JP,
              gray: RP,
              red: AP
            } = PP.createColors(!0);
            fP = PP => JP(AP(PP)), sP = PP => RP(PP)
          } else fP = sP = PP => PP;
          return SP.slice(GP, lP).map(((PP, JP) => {
            let RP = GP + 1 + JP,
              AP = " " + (" " + RP).slice(-wP) + " | ";
            if (RP === this.line) {
              let JP = sP(AP.replace(/\d/g, " ")) + PP.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return fP(">") + sP(AP) + PP + "\n " + JP + fP("^")
            }
            return " " + sP(AP) + PP
          })).join("\n")
        }
        toString() {
          let PP = this.showSourceCode();
          return PP && (PP = "\n\n" + PP + "\n"), this.name + ": " + this.message + PP
        }
      }
      return pA = RP, RP.default = RP, pA
    }
    var HA, ZA, nA, DA, TA, hA, aA, YA, iA, WA, mA, OA, rA, XA, oA, NA, cA, FA, kA, qA, eA, dA, KA, BA, QA, CA, MA, UA, tA, bA, VA, EA, uA, Pf, Jf, Rf, Af, ff, sf, Sf, Gf, lf, wf, If, gf, jf, vf, yf, zf, pf, xf, Lf, Hf, Zf = {};

    function nf() {
      return HA || (HA = 1, Zf.isClean = Symbol("isClean"), Zf.my = Symbol("my")), Zf
    }

    function Df() {
      if (nA) return ZA;
      nA = 1;
      const PP = {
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
      class JP {
        constructor(PP) {
          this.builder = PP
        }
        atrule(PP, JP) {
          let RP = "@" + PP.name,
            AP = PP.params ? this.rawValue(PP, "params") : "";
          if ("undefined" !== typeof PP.raws.afterName ? RP += PP.raws.afterName : AP && (RP += " "), PP.nodes) this.block(PP, RP + AP);
          else {
            let fP = (PP.raws.between || "") + (JP ? ";" : "");
            this.builder(RP + AP + fP, PP)
          }
        }
        beforeAfter(PP, JP) {
          let RP;
          RP = "decl" === PP.type ? this.raw(PP, null, "beforeDecl") : "comment" === PP.type ? this.raw(PP, null, "beforeComment") : "before" === JP ? this.raw(PP, null, "beforeRule") : this.raw(PP, null, "beforeClose");
          let AP = PP.parent,
            fP = 0;
          for (; AP && "root" !== AP.type;) fP += 1, AP = AP.parent;
          if (RP.includes("\n")) {
            let JP = this.raw(PP, null, "indent");
            if (JP.length)
              for (let PP = 0; PP < fP; PP++) RP += JP
          }
          return RP
        }
        block(PP, JP) {
          let RP, AP = this.raw(PP, "between", "beforeOpen");
          this.builder(JP + AP + "{", PP, "start"), PP.nodes && PP.nodes.length ? (this.body(PP), RP = this.raw(PP, "after")) : RP = this.raw(PP, "after", "emptyBody"), RP && this.builder(RP), this.builder("}", PP, "end")
        }
        body(PP) {
          let JP = PP.nodes.length - 1;
          for (; JP > 0 && "comment" === PP.nodes[JP].type;) JP -= 1;
          let RP = this.raw(PP, "semicolon");
          for (let AP = 0; AP < PP.nodes.length; AP++) {
            let fP = PP.nodes[AP],
              sP = this.raw(fP, "before");
            sP && this.builder(sP), this.stringify(fP, JP !== AP || RP)
          }
        }
        comment(PP) {
          let JP = this.raw(PP, "left", "commentLeft"),
            RP = this.raw(PP, "right", "commentRight");
          this.builder("/*" + JP + PP.text + RP + "*/", PP)
        }
        decl(PP, JP) {
          let RP = this.raw(PP, "between", "colon"),
            AP = PP.prop + RP + this.rawValue(PP, "value");
          PP.important && (AP += PP.raws.important || " !important"), JP && (AP += ";"), this.builder(AP, PP)
        }
        document(PP) {
          this.body(PP)
        }
        raw(JP, RP, AP) {
          let fP;
          if (AP || (AP = RP), RP && (fP = JP.raws[RP], "undefined" !== typeof fP)) return fP;
          let sP = JP.parent;
          if ("before" === AP) {
            if (!sP || "root" === sP.type && sP.first === JP) return "";
            if (sP && "document" === sP.type) return ""
          }
          if (!sP) return PP[AP];
          let SP = JP.root();
          if (SP.rawCache || (SP.rawCache = {}), "undefined" !== typeof SP.rawCache[AP]) return SP.rawCache[AP];
          if ("before" === AP || "after" === AP) return this.beforeAfter(JP, AP);
          {
            let PP = "raw" + ((GP = AP)[0].toUpperCase() + GP.slice(1));
            this[PP] ? fP = this[PP](SP, JP) : SP.walk((PP => {
              if (fP = PP.raws[RP], "undefined" !== typeof fP) return !1
            }))
          }
          var GP;
          return "undefined" === typeof fP && (fP = PP[AP]), SP.rawCache[AP] = fP, fP
        }
        rawBeforeClose(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && PP.nodes.length > 0 && "undefined" !== typeof PP.raws.after) return JP = PP.raws.after, JP.includes("\n") && (JP = JP.replace(/[^\n]+$/, "")), !1
          })), JP && (JP = JP.replace(/\S/g, "")), JP
        }
        rawBeforeComment(PP, JP) {
          let RP;
          return PP.walkComments((PP => {
            if ("undefined" !== typeof PP.raws.before) return RP = PP.raws.before, RP.includes("\n") && (RP = RP.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof RP ? RP = this.raw(JP, null, "beforeDecl") : RP && (RP = RP.replace(/\S/g, "")), RP
        }
        rawBeforeDecl(PP, JP) {
          let RP;
          return PP.walkDecls((PP => {
            if ("undefined" !== typeof PP.raws.before) return RP = PP.raws.before, RP.includes("\n") && (RP = RP.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof RP ? RP = this.raw(JP, null, "beforeRule") : RP && (RP = RP.replace(/\S/g, "")), RP
        }
        rawBeforeOpen(PP) {
          let JP;
          return PP.walk((PP => {
            if ("decl" !== PP.type && (JP = PP.raws.between, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawBeforeRule(PP) {
          let JP;
          return PP.walk((RP => {
            if (RP.nodes && (RP.parent !== PP || PP.first !== RP) && "undefined" !== typeof RP.raws.before) return JP = RP.raws.before, JP.includes("\n") && (JP = JP.replace(/[^\n]+$/, "")), !1
          })), JP && (JP = JP.replace(/\S/g, "")), JP
        }
        rawColon(PP) {
          let JP;
          return PP.walkDecls((PP => {
            if ("undefined" !== typeof PP.raws.between) return JP = PP.raws.between.replace(/[^\s:]/g, ""), !1
          })), JP
        }
        rawEmptyBody(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && 0 === PP.nodes.length && (JP = PP.raws.after, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawIndent(PP) {
          if (PP.raws.indent) return PP.raws.indent;
          let JP;
          return PP.walk((RP => {
            let AP = RP.parent;
            if (AP && AP !== PP && AP.parent && AP.parent === PP && "undefined" !== typeof RP.raws.before) {
              let PP = RP.raws.before.split("\n");
              return JP = PP[PP.length - 1], JP = JP.replace(/\S/g, ""), !1
            }
          })), JP
        }
        rawSemicolon(PP) {
          let JP;
          return PP.walk((PP => {
            if (PP.nodes && PP.nodes.length && "decl" === PP.last.type && (JP = PP.raws.semicolon, "undefined" !== typeof JP)) return !1
          })), JP
        }
        rawValue(PP, JP) {
          let RP = PP[JP],
            AP = PP.raws[JP];
          return AP && AP.value === RP ? AP.raw : RP
        }
        root(PP) {
          this.body(PP), PP.raws.after && this.builder(PP.raws.after)
        }
        rule(PP) {
          this.block(PP, this.rawValue(PP, "selector")), PP.raws.ownSemicolon && this.builder(PP.raws.ownSemicolon, PP, "end")
        }
        stringify(PP, JP) {
          if (!this[PP.type]) throw new Error("Unknown AST node type " + PP.type + ". Maybe you need to change PostCSS stringifier.");
          this[PP.type](PP, JP)
        }
      }
      return ZA = JP, JP.default = JP, ZA
    }

    function Tf() {
      if (TA) return DA;
      TA = 1;
      let PP = Df();

      function JP(JP, RP) {
        new PP(RP).stringify(JP)
      }
      return DA = JP, JP.default = JP, DA
    }

    function hf() {
      if (aA) return hA;
      aA = 1;
      let {
        isClean: PP,
        my: JP
      } = nf(), RP = LA(), AP = Df(), fP = Tf();

      function sP(PP, JP) {
        let RP = new PP.constructor;
        for (let AP in PP) {
          if (!Object.prototype.hasOwnProperty.call(PP, AP)) continue;
          if ("proxyCache" === AP) continue;
          let fP = PP[AP],
            SP = typeof fP;
          "parent" === AP && "object" === SP ? JP && (RP[AP] = JP) : "source" === AP ? RP[AP] = fP : Array.isArray(fP) ? RP[AP] = fP.map((PP => sP(PP, RP))) : ("object" === SP && null !== fP && (fP = sP(fP)), RP[AP] = fP)
        }
        return RP
      }
      class SP {
        constructor() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[PP] = !1, this[JP] = !0;
          for (let PP in RP)
            if ("nodes" === PP) {
              this.nodes = [];
              for (let JP of RP[PP]) "function" === typeof JP.clone ? this.append(JP.clone()) : this.append(JP)
            } else this[PP] = RP[PP]
        }
        addToError(PP) {
          if (PP.postcssNode = this, PP.stack && this.source && /\n\s{4}at /.test(PP.stack)) {
            let JP = this.source;
            PP.stack = PP.stack.replace(/\n\s{4}at /, `$&${JP.input.from}:${JP.start.line}:${JP.start.column}$&`)
          }
          return PP
        }
        after(PP) {
          return this.parent.insertAfter(this, PP), this
        }
        assign() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JP in PP) this[JP] = PP[JP];
          return this
        }
        before(PP) {
          return this.parent.insertBefore(this, PP), this
        }
        cleanRaws(PP) {
          delete this.raws.before, delete this.raws.after, PP || delete this.raws.between
        }
        clone() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = sP(this);
          for (let RP in PP) JP[RP] = PP[RP];
          return JP
        }
        cloneAfter() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = this.clone(PP);
          return this.parent.insertAfter(this, JP), JP
        }
        cloneBefore() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JP = this.clone(PP);
          return this.parent.insertBefore(this, JP), JP
        }
        error(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: RP,
              start: AP
            } = this.rangeBy(JP);
            return this.source.input.error(PP, {
              column: AP.column,
              line: AP.line
            }, {
              column: RP.column,
              line: RP.line
            }, JP)
          }
          return new RP(PP)
        }
        getProxyProcessor() {
          return {
            get: (PP, JP) => "proxyOf" === JP ? PP : "root" === JP ? () => PP.root().toProxy() : PP[JP],
            set: (PP, JP, RP) => (PP[JP] === RP || (PP[JP] = RP, "prop" !== JP && "value" !== JP && "name" !== JP && "params" !== JP && "important" !== JP && "text" !== JP || PP.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[PP]) {
            this[PP] = !1;
            let JP = this;
            for (; JP = JP.parent;) JP[PP] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let PP = this.parent.index(this);
          return this.parent.nodes[PP + 1]
        }
        positionBy(PP, JP) {
          let RP = this.source.start;
          if (PP.index) RP = this.positionInside(PP.index, JP);
          else if (PP.word) {
            let AP = (JP = this.toString()).indexOf(PP.word); - 1 !== AP && (RP = this.positionInside(AP, JP))
          }
          return RP
        }
        positionInside(PP, JP) {
          let RP = JP || this.toString(),
            AP = this.source.start.column,
            fP = this.source.start.line;
          for (let sP = 0; sP < PP; sP++) "\n" === RP[sP] ? (AP = 1, fP += 1) : AP += 1;
          return {
            column: AP,
            line: fP
          }
        }
        prev() {
          if (!this.parent) return;
          let PP = this.parent.index(this);
          return this.parent.nodes[PP - 1]
        }
        rangeBy(PP) {
          let JP = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            RP = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JP.column + 1,
              line: JP.line
            };
          if (PP.word) {
            let AP = this.toString(),
              fP = AP.indexOf(PP.word); - 1 !== fP && (JP = this.positionInside(fP, AP), RP = this.positionInside(fP + PP.word.length, AP))
          } else PP.start ? JP = {
            column: PP.start.column,
            line: PP.start.line
          } : PP.index && (JP = this.positionInside(PP.index)), PP.end ? RP = {
            column: PP.end.column,
            line: PP.end.line
          } : "number" === typeof PP.endIndex ? RP = this.positionInside(PP.endIndex) : PP.index && (RP = this.positionInside(PP.index + 1));
          return (RP.line < JP.line || RP.line === JP.line && RP.column <= JP.column) && (RP = {
            column: JP.column + 1,
            line: JP.line
          }), {
            end: RP,
            start: JP
          }
        }
        raw(PP, JP) {
          return (new AP).raw(this, PP, JP)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let AP = this,
              fP = !1;
            for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
            for (let PP of JP) PP === this ? fP = !0 : fP ? (this.parent.insertAfter(AP, PP), AP = PP) : this.parent.insertBefore(AP, PP);
            fP || this.remove()
          }
          return this
        }
        root() {
          let PP = this;
          for (; PP.parent && "document" !== PP.parent.type;) PP = PP.parent;
          return PP
        }
        toJSON(PP, JP) {
          let RP = {},
            AP = null == JP;
          JP = JP || new Map;
          let fP = 0;
          for (let sP in this) {
            if (!Object.prototype.hasOwnProperty.call(this, sP)) continue;
            if ("parent" === sP || "proxyCache" === sP) continue;
            let PP = this[sP];
            if (Array.isArray(PP)) RP[sP] = PP.map((PP => "object" === typeof PP && PP.toJSON ? PP.toJSON(null, JP) : PP));
            else if ("object" === typeof PP && PP.toJSON) RP[sP] = PP.toJSON(null, JP);
            else if ("source" === sP) {
              let AP = JP.get(PP.input);
              null == AP && (AP = fP, JP.set(PP.input, fP), fP++), RP[sP] = {
                end: PP.end,
                inputId: AP,
                start: PP.start
              }
            } else RP[sP] = PP
          }
          return AP && (RP.inputs = [...JP.keys()].map((PP => PP.toJSON()))), RP
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fP;
          PP.stringify && (PP = PP.stringify);
          let JP = "";
          return PP(this, (PP => {
            JP += PP
          })), JP
        }
        warn(PP, JP, RP) {
          let AP = {
            node: this
          };
          for (let fP in RP) AP[fP] = RP[fP];
          return PP.warn(JP, AP)
        }
        get proxyOf() {
          return this
        }
      }
      return hA = SP, SP.default = SP, hA
    }

    function af() {
      if (iA) return YA;
      iA = 1;
      let PP = hf();
      class JP extends PP {
        constructor(PP) {
          PP && "undefined" !== typeof PP.value && "string" !== typeof PP.value && (PP = {
            ...PP,
            value: String(PP.value)
          }), super(PP), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return YA = JP, JP.default = JP, YA
    }

    function Yf() {
      if (mA) return WA;
      mA = 1;
      return WA = {
        nanoid: function() {
          let PP = "",
            JP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JP--;) PP += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return PP
        },
        customAlphabet: function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let RP = "",
              AP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JP;
            for (; AP--;) RP += PP[Math.random() * PP.length | 0];
            return RP
          }
        }
      }, WA
    }

    function Wf() {
      if (rA) return OA;
      rA = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = zA, {
        existsSync: RP,
        readFileSync: AP
      } = zA, {
        dirname: fP,
        join: sP
      } = zA;
      class SP {
        constructor(PP, JP) {
          if (!1 === JP.map) return;
          this.loadAnnotation(PP), this.inline = this.startWith(this.annotation, "data:");
          let RP = JP.map ? JP.map.prev : void 0,
            AP = this.loadMap(JP.from, RP);
          !this.mapFile && JP.from && (this.mapFile = JP.from), this.mapFile && (this.root = fP(this.mapFile)), AP && (this.text = AP)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new PP(this.text)), this.consumerCache
        }
        decodeInline(PP) {
          if (/^data:application\/json;charset=utf-?8,/.test(PP) || /^data:application\/json,/.test(PP)) return decodeURIComponent(PP.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(PP) || /^data:application\/json;base64,/.test(PP)) return JP = PP.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JP, "base64").toString() : window.atob(JP);
          var JP;
          let RP = PP.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + RP)
        }
        getAnnotationURL(PP) {
          return PP.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(PP) {
          return "object" === typeof PP && ("string" === typeof PP.mappings || "string" === typeof PP._mappings || Array.isArray(PP.sections))
        }
        loadAnnotation(PP) {
          let JP = PP.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JP) return;
          let RP = PP.lastIndexOf(JP.pop()),
            AP = PP.indexOf("*/", RP);
          RP > -1 && AP > -1 && (this.annotation = this.getAnnotationURL(PP.substring(RP, AP)))
        }
        loadFile(PP) {
          if (this.root = fP(PP), RP(PP)) return this.mapFile = PP, AP(PP, "utf-8").toString().trim()
        }
        loadMap(RP, AP) {
          if (!1 === AP) return !1;
          if (AP) {
            if ("string" === typeof AP) return AP;
            if ("function" !== typeof AP) {
              if (AP instanceof PP) return JP.fromSourceMap(AP).toString();
              if (AP instanceof JP) return AP.toString();
              if (this.isMap(AP)) return JSON.stringify(AP);
              throw new Error("Unsupported previous source map format: " + AP.toString())
            } {
              let PP = AP(RP);
              if (PP) {
                let JP = this.loadFile(PP);
                if (!JP) throw new Error("Unable to load previous source map: " + PP.toString());
                return JP
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let PP = this.annotation;
              return RP && (PP = sP(fP(RP), PP)), this.loadFile(PP)
            }
          }
        }
        startWith(PP, JP) {
          return !!PP && PP.substr(0, JP.length) === JP
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return OA = SP, SP.default = SP, OA
    }

    function mf() {
      if (oA) return XA;
      oA = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = zA, {
        fileURLToPath: RP,
        pathToFileURL: AP
      } = zA, {
        isAbsolute: fP,
        resolve: sP
      } = zA, {
        nanoid: SP
      } = Yf(), GP = zA, lP = LA(), wP = Wf(), IP = Symbol("fromOffsetCache"), gP = Boolean(PP && JP), jP = Boolean(sP && fP);
      class vP {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === PP || "undefined" === typeof PP || "object" === typeof PP && !PP.toString) throw new Error(`PostCSS received ${PP} instead of CSS string`);
          if (this.css = PP.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JP.from && (!jP || /^\w+:\/\//.test(JP.from) || fP(JP.from) ? this.file = JP.from : this.file = sP(JP.from)), jP && gP) {
            let PP = new wP(this.css, JP);
            if (PP.text) {
              this.map = PP;
              let JP = PP.consumer().file;
              !this.file && JP && (this.file = this.mapResolve(JP))
            }
          }
          this.file || (this.id = "<input css " + SP(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(PP, JP, RP) {
          let fP, sP, SP, GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JP && "object" === typeof JP) {
            let PP = JP,
              AP = RP;
            if ("number" === typeof PP.offset) {
              let AP = this.fromOffset(PP.offset);
              JP = AP.line, RP = AP.col
            } else JP = PP.line, RP = PP.column;
            if ("number" === typeof AP.offset) {
              let PP = this.fromOffset(AP.offset);
              sP = PP.line, SP = PP.col
            } else sP = AP.line, SP = AP.column
          } else if (!RP) {
            let PP = this.fromOffset(JP);
            JP = PP.line, RP = PP.col
          }
          let wP = this.origin(JP, RP, sP, SP);
          return fP = wP ? new lP(PP, void 0 === wP.endLine ? wP.line : {
            column: wP.column,
            line: wP.line
          }, void 0 === wP.endLine ? wP.column : {
            column: wP.endColumn,
            line: wP.endLine
          }, wP.source, wP.file, GP.plugin) : new lP(PP, void 0 === sP ? JP : {
            column: RP,
            line: JP
          }, void 0 === sP ? RP : {
            column: SP,
            line: sP
          }, this.css, this.file, GP.plugin), fP.input = {
            column: RP,
            endColumn: SP,
            endLine: sP,
            line: JP,
            source: this.css
          }, this.file && (AP && (fP.input.url = AP(this.file).toString()), fP.input.file = this.file), fP
        }
        fromOffset(PP) {
          let JP, RP;
          if (this[IP]) RP = this[IP];
          else {
            let PP = this.css.split("\n");
            RP = new Array(PP.length);
            let JP = 0;
            for (let AP = 0, fP = PP.length; AP < fP; AP++) RP[AP] = JP, JP += PP[AP].length + 1;
            this[IP] = RP
          }
          JP = RP[RP.length - 1];
          let AP = 0;
          if (PP >= JP) AP = RP.length - 1;
          else {
            let JP, fP = RP.length - 2;
            for (; AP < fP;)
              if (JP = AP + (fP - AP >> 1), PP < RP[JP]) fP = JP - 1;
              else {
                if (!(PP >= RP[JP + 1])) {
                  AP = JP;
                  break
                }
                AP = JP + 1
              }
          }
          return {
            col: PP - RP[AP] + 1,
            line: AP + 1
          }
        }
        mapResolve(PP) {
          return /^\w+:\/\//.test(PP) ? PP : sP(this.map.consumer().sourceRoot || this.map.root || ".", PP)
        }
        origin(PP, JP, sP, SP) {
          if (!this.map) return !1;
          let GP, lP, wP = this.map.consumer(),
            IP = wP.originalPositionFor({
              column: JP,
              line: PP
            });
          if (!IP.source) return !1;
          "number" === typeof sP && (GP = wP.originalPositionFor({
            column: SP,
            line: sP
          })), lP = fP(IP.source) ? AP(IP.source) : new URL(IP.source, this.map.consumer().sourceRoot || AP(this.map.mapFile));
          let gP = {
            column: IP.column,
            endColumn: GP && GP.column,
            endLine: GP && GP.line,
            line: IP.line,
            url: lP.toString()
          };
          if ("file:" === lP.protocol) {
            if (!RP) throw new Error("file: protocol is not available in this PostCSS build");
            gP.file = RP(lP)
          }
          let jP = wP.sourceContentFor(IP.source);
          return jP && (gP.source = jP), gP
        }
        toJSON() {
          let PP = {};
          for (let JP of ["hasBOM", "css", "file", "id"]) null != this[JP] && (PP[JP] = this[JP]);
          return this.map && (PP.map = {
            ...this.map
          }, PP.map.consumerCache && (PP.map.consumerCache = void 0)), PP
        }
        get from() {
          return this.file || this.id
        }
      }
      return XA = vP, vP.default = vP, GP && GP.registerInput && GP.registerInput(vP), XA
    }

    function Of() {
      if (cA) return NA;
      cA = 1;
      let {
        SourceMapConsumer: PP,
        SourceMapGenerator: JP
      } = zA, {
        dirname: RP,
        relative: AP,
        resolve: fP,
        sep: sP
      } = zA, {
        pathToFileURL: SP
      } = zA, GP = mf(), lP = Boolean(PP && JP), wP = Boolean(RP && fP && AP && sP);
      return NA = class {
        constructor(PP, JP, RP, AP) {
          this.stringify = PP, this.mapOpts = RP.map || {}, this.root = JP, this.opts = RP, this.css = AP, this.originalCSS = AP, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let PP;
          PP = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JP = "\n";
          this.css.includes("\r\n") && (JP = "\r\n"), this.css += JP + "/*# sourceMappingURL=" + PP + " */"
        }
        applyPrevMaps() {
          for (let JP of this.previous()) {
            let AP, fP = this.toUrl(this.path(JP.file)),
              sP = JP.root || RP(JP.file);
            !1 === this.mapOpts.sourcesContent ? (AP = new PP(JP.text), AP.sourcesContent && (AP.sourcesContent = null)) : AP = JP.consumer(), this.map.applySourceMap(AP, fP, this.toUrl(this.path(sP)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let PP;
              for (let JP = this.root.nodes.length - 1; JP >= 0; JP--) PP = this.root.nodes[JP], "comment" === PP.type && 0 === PP.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JP)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), wP && lP && this.isMap()) return this.generateMap();
          {
            let PP = "";
            return this.stringify(this.root, (JP => {
              PP += JP
            })), [PP]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let PP = this.previous()[0].consumer();
            PP.file = this.outputFile(), this.map = JP.fromSourceMap(PP, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JP({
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
          this.css = "", this.map = new JP({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let PP, RP, AP = 1,
            fP = 1,
            sP = "<no source>",
            SP = {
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
          this.stringify(this.root, ((JP, GP, lP) => {
            if (this.css += JP, GP && "end" !== lP && (SP.generated.line = AP, SP.generated.column = fP - 1, GP.source && GP.source.start ? (SP.source = this.sourcePath(GP), SP.original.line = GP.source.start.line, SP.original.column = GP.source.start.column - 1, this.map.addMapping(SP)) : (SP.source = sP, SP.original.line = 1, SP.original.column = 0, this.map.addMapping(SP))), PP = JP.match(/\n/g), PP ? (AP += PP.length, RP = JP.lastIndexOf("\n"), fP = JP.length - RP) : fP += JP.length, GP && "start" !== lP) {
              let PP = GP.parent || {
                raws: {}
              };
              ("decl" === GP.type || "atrule" === GP.type && !GP.nodes) && GP === PP.last && !PP.raws.semicolon || (GP.source && GP.source.end ? (SP.source = this.sourcePath(GP), SP.original.line = GP.source.end.line, SP.original.column = GP.source.end.column - 1, SP.generated.line = AP, SP.generated.column = fP - 2, this.map.addMapping(SP)) : (SP.source = sP, SP.original.line = 1, SP.original.column = 0, SP.generated.line = AP, SP.generated.column = fP - 1, this.map.addMapping(SP)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((PP => PP.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let PP = this.mapOpts.annotation;
          return ("undefined" === typeof PP || !0 === PP) && (!this.previous().length || this.previous().some((PP => PP.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((PP => PP.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(PP) {
          if (this.mapOpts.absolute) return PP;
          if (60 === PP.charCodeAt(0)) return PP;
          if (/^\w+:\/\//.test(PP)) return PP;
          let JP = this.memoizedPaths.get(PP);
          if (JP) return JP;
          let sP = this.opts.to ? RP(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (sP = RP(fP(sP, this.mapOpts.annotation)));
          let SP = AP(sP, PP);
          return this.memoizedPaths.set(PP, SP), SP
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((PP => {
              if (PP.source && PP.source.input.map) {
                let JP = PP.source.input.map;
                this.previousMaps.includes(JP) || this.previousMaps.push(JP)
              }
            }));
            else {
              let PP = new GP(this.originalCSS, this.opts);
              PP.map && this.previousMaps.push(PP.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let PP = {};
          if (this.root) this.root.walk((JP => {
            if (JP.source) {
              let RP = JP.source.input.from;
              if (RP && !PP[RP]) {
                PP[RP] = !0;
                let AP = this.usesFileUrls ? this.toFileUrl(RP) : this.toUrl(this.path(RP));
                this.map.setSourceContent(AP, JP.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let PP = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(PP, this.css)
          }
        }
        sourcePath(PP) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(PP.source.input.from) : this.toUrl(this.path(PP.source.input.from))
        }
        toBase64(PP) {
          return Buffer ? Buffer.from(PP).toString("base64") : window.btoa(unescape(encodeURIComponent(PP)))
        }
        toFileUrl(PP) {
          let JP = this.memoizedFileURLs.get(PP);
          if (JP) return JP;
          if (SP) {
            let JP = SP(PP).toString();
            return this.memoizedFileURLs.set(PP, JP), JP
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(PP) {
          let JP = this.memoizedURLs.get(PP);
          if (JP) return JP;
          "\\" === sP && (PP = PP.replace(/\\/g, "/"));
          let RP = encodeURI(PP).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(PP, RP), RP
        }
      }
    }

    function rf() {
      if (kA) return FA;
      kA = 1;
      let PP = hf();
      class JP extends PP {
        constructor(PP) {
          super(PP), this.type = "comment"
        }
      }
      return FA = JP, JP.default = JP, FA
    }

    function Xf() {
      if (eA) return qA;
      eA = 1;
      let PP, JP, RP, AP, {
          isClean: fP,
          my: sP
        } = nf(),
        SP = af(),
        GP = rf(),
        lP = hf();

      function wP(PP) {
        return PP.map((PP => (PP.nodes && (PP.nodes = wP(PP.nodes)), delete PP.source, PP)))
      }

      function IP(PP) {
        if (PP[fP] = !1, PP.proxyOf.nodes)
          for (let JP of PP.proxyOf.nodes) IP(JP)
      }
      class gP extends lP {
        append() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          for (let AP of JP) {
            let PP = this.normalize(AP, this.last);
            for (let JP of PP) this.proxyOf.nodes.push(JP)
          }
          return this.markDirty(), this
        }
        cleanRaws(PP) {
          if (super.cleanRaws(PP), this.nodes)
            for (let JP of this.nodes) JP.cleanRaws(PP)
        }
        each(PP) {
          if (!this.proxyOf.nodes) return;
          let JP, RP, AP = this.getIterator();
          for (; this.indexes[AP] < this.proxyOf.nodes.length && (JP = this.indexes[AP], RP = PP(this.proxyOf.nodes[JP], JP), !1 !== RP);) this.indexes[AP] += 1;
          return delete this.indexes[AP], RP
        }
        every(PP) {
          return this.nodes.every(PP)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let PP = this.lastEach;
          return this.indexes[PP] = 0, PP
        }
        getProxyProcessor() {
          return {
            get: (PP, JP) => "proxyOf" === JP ? PP : PP[JP] ? "each" === JP || "string" === typeof JP && JP.startsWith("walk") ? function() {
              for (var RP = arguments.length, AP = new Array(RP), fP = 0; fP < RP; fP++) AP[fP] = arguments[fP];
              return PP[JP](...AP.map((PP => "function" === typeof PP ? (JP, RP) => PP(JP.toProxy(), RP) : PP)))
            } : "every" === JP || "some" === JP ? RP => PP[JP]((function(PP) {
              for (var JP = arguments.length, AP = new Array(JP > 1 ? JP - 1 : 0), fP = 1; fP < JP; fP++) AP[fP - 1] = arguments[fP];
              return RP(PP.toProxy(), ...AP)
            })) : "root" === JP ? () => PP.root().toProxy() : "nodes" === JP ? PP.nodes.map((PP => PP.toProxy())) : "first" === JP || "last" === JP ? PP[JP].toProxy() : PP[JP] : PP[JP],
            set: (PP, JP, RP) => (PP[JP] === RP || (PP[JP] = RP, "name" !== JP && "params" !== JP && "selector" !== JP || PP.markDirty()), !0)
          }
        }
        index(PP) {
          return "number" === typeof PP ? PP : (PP.proxyOf && (PP = PP.proxyOf), this.proxyOf.nodes.indexOf(PP))
        }
        insertAfter(PP, JP) {
          let RP, AP = this.index(PP),
            fP = this.normalize(JP, this.proxyOf.nodes[AP]).reverse();
          AP = this.index(PP);
          for (let sP of fP) this.proxyOf.nodes.splice(AP + 1, 0, sP);
          for (let sP in this.indexes) RP = this.indexes[sP], AP < RP && (this.indexes[sP] = RP + fP.length);
          return this.markDirty(), this
        }
        insertBefore(PP, JP) {
          let RP, AP = this.index(PP),
            fP = 0 === AP && "prepend",
            sP = this.normalize(JP, this.proxyOf.nodes[AP], fP).reverse();
          AP = this.index(PP);
          for (let SP of sP) this.proxyOf.nodes.splice(AP, 0, SP);
          for (let SP in this.indexes) RP = this.indexes[SP], AP <= RP && (this.indexes[SP] = RP + sP.length);
          return this.markDirty(), this
        }
        normalize(AP, lP) {
          if ("string" === typeof AP) AP = wP(PP(AP).nodes);
          else if ("undefined" === typeof AP) AP = [];
          else if (Array.isArray(AP)) {
            AP = AP.slice(0);
            for (let PP of AP) PP.parent && PP.parent.removeChild(PP, "ignore")
          } else if ("root" === AP.type && "document" !== this.type) {
            AP = AP.nodes.slice(0);
            for (let PP of AP) PP.parent && PP.parent.removeChild(PP, "ignore")
          } else if (AP.type) AP = [AP];
          else if (AP.prop) {
            if ("undefined" === typeof AP.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof AP.value && (AP.value = String(AP.value)), AP = [new SP(AP)]
          } else if (AP.selector) AP = [new JP(AP)];
          else if (AP.name) AP = [new RP(AP)];
          else {
            if (!AP.text) throw new Error("Unknown node type in node creation");
            AP = [new GP(AP)]
          }
          return AP.map((PP => (PP[sP] || gP.rebuild(PP), (PP = PP.proxyOf).parent && PP.parent.removeChild(PP), PP[fP] && IP(PP), "undefined" === typeof PP.raws.before && lP && "undefined" !== typeof lP.raws.before && (PP.raws.before = lP.raws.before.replace(/\S/g, "")), PP.parent = this.proxyOf, PP)))
        }
        prepend() {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          JP = JP.reverse();
          for (let AP of JP) {
            let PP = this.normalize(AP, this.first, "prepend").reverse();
            for (let JP of PP) this.proxyOf.nodes.unshift(JP);
            for (let JP in this.indexes) this.indexes[JP] = this.indexes[JP] + PP.length
          }
          return this.markDirty(), this
        }
        push(PP) {
          return PP.parent = this, this.proxyOf.nodes.push(PP), this
        }
        removeAll() {
          for (let PP of this.proxyOf.nodes) PP.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(PP) {
          let JP;
          PP = this.index(PP), this.proxyOf.nodes[PP].parent = void 0, this.proxyOf.nodes.splice(PP, 1);
          for (let RP in this.indexes) JP = this.indexes[RP], JP >= PP && (this.indexes[RP] = JP - 1);
          return this.markDirty(), this
        }
        replaceValues(PP, JP, RP) {
          return RP || (RP = JP, JP = {}), this.walkDecls((AP => {
            JP.props && !JP.props.includes(AP.prop) || JP.fast && !AP.value.includes(JP.fast) || (AP.value = AP.value.replace(PP, RP))
          })), this.markDirty(), this
        }
        some(PP) {
          return this.nodes.some(PP)
        }
        walk(PP) {
          return this.each(((JP, RP) => {
            let AP;
            try {
              AP = PP(JP, RP)
            } catch (fP) {
              throw JP.addToError(fP)
            }
            return !1 !== AP && JP.walk && (AP = JP.walk(PP)), AP
          }))
        }
        walkAtRules(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("atrule" === RP.type && PP.test(RP.name)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("atrule" === RP.type && RP.name === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("atrule" === PP.type) return JP(PP, RP)
          })))
        }
        walkComments(PP) {
          return this.walk(((JP, RP) => {
            if ("comment" === JP.type) return PP(JP, RP)
          }))
        }
        walkDecls(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("decl" === RP.type && PP.test(RP.prop)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("decl" === RP.type && RP.prop === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("decl" === PP.type) return JP(PP, RP)
          })))
        }
        walkRules(PP, JP) {
          return JP ? PP instanceof RegExp ? this.walk(((RP, AP) => {
            if ("rule" === RP.type && PP.test(RP.selector)) return JP(RP, AP)
          })) : this.walk(((RP, AP) => {
            if ("rule" === RP.type && RP.selector === PP) return JP(RP, AP)
          })) : (JP = PP, this.walk(((PP, RP) => {
            if ("rule" === PP.type) return JP(PP, RP)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return gP.registerParse = JP => {
        PP = JP
      }, gP.registerRule = PP => {
        JP = PP
      }, gP.registerAtRule = PP => {
        RP = PP
      }, gP.registerRoot = PP => {
        AP = PP
      }, qA = gP, gP.default = gP, gP.rebuild = PP => {
        "atrule" === PP.type ? Object.setPrototypeOf(PP, RP.prototype) : "rule" === PP.type ? Object.setPrototypeOf(PP, JP.prototype) : "decl" === PP.type ? Object.setPrototypeOf(PP, SP.prototype) : "comment" === PP.type ? Object.setPrototypeOf(PP, GP.prototype) : "root" === PP.type && Object.setPrototypeOf(PP, AP.prototype), PP[sP] = !0, PP.nodes && PP.nodes.forEach((PP => {
          gP.rebuild(PP)
        }))
      }, qA
    }

    function of() {
      if (KA) return dA;
      KA = 1;
      let PP, JP, RP = Xf();
      class AP extends RP {
        constructor(PP) {
          super({
            type: "document",
            ...PP
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new PP(new JP, this, RP).stringify()
        }
      }
      return AP.registerLazyResult = JP => {
        PP = JP
      }, AP.registerProcessor = PP => {
        JP = PP
      }, dA = AP, AP.default = AP, dA
    }

    function Nf() {
      if (QA) return BA;
      QA = 1;
      let PP = {};
      return BA = function(JP) {
        PP[JP] || (PP[JP] = !0, "undefined" !== typeof console && console.warn && console.warn(JP))
      }
    }

    function Ff() {
      if (MA) return CA;
      MA = 1;
      class PP {
        constructor(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = PP, JP.node && JP.node.source) {
            let PP = JP.node.rangeBy(JP);
            this.line = PP.start.line, this.column = PP.start.column, this.endLine = PP.end.line, this.endColumn = PP.end.column
          }
          for (let RP in JP) this[RP] = JP[RP]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return CA = PP, PP.default = PP, CA
    }

    function kf() {
      if (tA) return UA;
      tA = 1;
      let PP = Ff();
      class JP {
        constructor(PP, JP, RP) {
          this.processor = PP, this.messages = [], this.root = JP, this.opts = RP, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JP) {
          let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          RP.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (RP.plugin = this.lastPlugin.postcssPlugin);
          let AP = new PP(JP, RP);
          return this.messages.push(AP), AP
        }
        warnings() {
          return this.messages.filter((PP => "warning" === PP.type))
        }
        get content() {
          return this.css
        }
      }
      return UA = JP, JP.default = JP, UA
    }

    function qf() {
      if (uA) return EA;
      uA = 1;
      let PP = Xf();
      class JP extends PP {
        constructor(PP) {
          super(PP), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return EA = JP, JP.default = JP, PP.registerAtRule(JP), EA
    }

    function ef() {
      if (Jf) return Pf;
      Jf = 1;
      let PP, JP, RP = Xf();
      class AP extends RP {
        constructor(PP) {
          super(PP), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(PP, JP, RP) {
          let AP = super.normalize(PP);
          if (JP)
            if ("prepend" === RP) this.nodes.length > 1 ? JP.raws.before = this.nodes[1].raws.before : delete JP.raws.before;
            else if (this.first !== JP)
            for (let fP of AP) fP.raws.before = JP.raws.before;
          return AP
        }
        removeChild(PP, JP) {
          let RP = this.index(PP);
          return !JP && 0 === RP && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[RP].raws.before), super.removeChild(PP)
        }
        toResult() {
          let RP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new PP(new JP, this, RP).stringify()
        }
      }
      return AP.registerLazyResult = JP => {
        PP = JP
      }, AP.registerProcessor = PP => {
        JP = PP
      }, Pf = AP, AP.default = AP, RP.registerRoot(AP), Pf
    }

    function df() {
      if (Af) return Rf;
      Af = 1;
      let PP = {
        comma: JP => PP.split(JP, [","], !0),
        space: JP => PP.split(JP, [" ", "\n", "\t"]),
        split(PP, JP, RP) {
          let AP = [],
            fP = "",
            sP = !1,
            SP = 0,
            GP = !1,
            lP = "",
            wP = !1;
          for (let IP of PP) wP ? wP = !1 : "\\" === IP ? wP = !0 : GP ? IP === lP && (GP = !1) : '"' === IP || "'" === IP ? (GP = !0, lP = IP) : "(" === IP ? SP += 1 : ")" === IP ? SP > 0 && (SP -= 1) : 0 === SP && JP.includes(IP) && (sP = !0), sP ? ("" !== fP && AP.push(fP.trim()), fP = "", sP = !1) : fP += IP;
          return (RP || "" !== fP) && AP.push(fP.trim()), AP
        }
      };
      return Rf = PP, PP.default = PP, Rf
    }

    function Kf() {
      if (sf) return ff;
      sf = 1;
      let PP = Xf(),
        JP = df();
      class RP extends PP {
        constructor(PP) {
          super(PP), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JP.comma(this.selector)
        }
        set selectors(PP) {
          let JP = this.selector ? this.selector.match(/,\s*/) : null,
            RP = JP ? JP[0] : "," + this.raw("between", "beforeOpen");
          this.selector = PP.join(RP)
        }
      }
      return ff = RP, RP.default = RP, PP.registerRule(RP), ff
    }

    function Bf() {
      if (Gf) return Sf;
      Gf = 1;
      let PP = af(),
        JP = function() {
          if (VA) return bA;
          VA = 1;
          const PP = "'".charCodeAt(0),
            JP = '"'.charCodeAt(0),
            RP = "\\".charCodeAt(0),
            AP = "/".charCodeAt(0),
            fP = "\n".charCodeAt(0),
            sP = " ".charCodeAt(0),
            SP = "\f".charCodeAt(0),
            GP = "\t".charCodeAt(0),
            lP = "\r".charCodeAt(0),
            wP = "[".charCodeAt(0),
            IP = "]".charCodeAt(0),
            gP = "(".charCodeAt(0),
            jP = ")".charCodeAt(0),
            vP = "{".charCodeAt(0),
            yP = "}".charCodeAt(0),
            zP = ";".charCodeAt(0),
            pP = "*".charCodeAt(0),
            xP = ":".charCodeAt(0),
            LP = "@".charCodeAt(0),
            HP = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ZP = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            nP = /.[\r\n"'(/\\]/,
            DP = /[\da-f]/i;
          return bA = function(TP) {
            let hP, aP, YP, iP, WP, mP, OP, rP, XP, oP, NP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              cP = TP.css.valueOf(),
              FP = NP.ignoreErrors,
              kP = cP.length,
              qP = 0,
              eP = [],
              dP = [];

            function KP(PP) {
              throw TP.error("Unclosed " + PP, qP)
            }
            return {
              back: function(PP) {
                dP.push(PP)
              },
              endOfFile: function() {
                return 0 === dP.length && qP >= kP
              },
              nextToken: function(TP) {
                if (dP.length) return dP.pop();
                if (qP >= kP) return;
                let NP = !!TP && TP.ignoreUnclosed;
                switch (hP = cP.charCodeAt(qP), hP) {
                  case fP:
                  case sP:
                  case GP:
                  case lP:
                  case SP:
                    aP = qP;
                    do {
                      aP += 1, hP = cP.charCodeAt(aP)
                    } while (hP === sP || hP === fP || hP === GP || hP === lP || hP === SP);
                    oP = ["space", cP.slice(qP, aP)], qP = aP - 1;
                    break;
                  case wP:
                  case IP:
                  case vP:
                  case yP:
                  case xP:
                  case zP:
                  case jP: {
                    let PP = String.fromCharCode(hP);
                    oP = [PP, PP, qP];
                    break
                  }
                  case gP:
                    if (rP = eP.length ? eP.pop()[1] : "", XP = cP.charCodeAt(qP + 1), "url" === rP && XP !== PP && XP !== JP && XP !== sP && XP !== fP && XP !== GP && XP !== SP && XP !== lP) {
                      aP = qP;
                      do {
                        if (mP = !1, aP = cP.indexOf(")", aP + 1), -1 === aP) {
                          if (FP || NP) {
                            aP = qP;
                            break
                          }
                          KP("bracket")
                        }
                        for (OP = aP; cP.charCodeAt(OP - 1) === RP;) OP -= 1, mP = !mP
                      } while (mP);
                      oP = ["brackets", cP.slice(qP, aP + 1), qP, aP], qP = aP
                    } else aP = cP.indexOf(")", qP + 1), iP = cP.slice(qP, aP + 1), -1 === aP || nP.test(iP) ? oP = ["(", "(", qP] : (oP = ["brackets", iP, qP, aP], qP = aP);
                    break;
                  case PP:
                  case JP:
                    YP = hP === PP ? "'" : '"', aP = qP;
                    do {
                      if (mP = !1, aP = cP.indexOf(YP, aP + 1), -1 === aP) {
                        if (FP || NP) {
                          aP = qP + 1;
                          break
                        }
                        KP("string")
                      }
                      for (OP = aP; cP.charCodeAt(OP - 1) === RP;) OP -= 1, mP = !mP
                    } while (mP);
                    oP = ["string", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  case LP:
                    HP.lastIndex = qP + 1, HP.test(cP), aP = 0 === HP.lastIndex ? cP.length - 1 : HP.lastIndex - 2, oP = ["at-word", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  case RP:
                    for (aP = qP, WP = !0; cP.charCodeAt(aP + 1) === RP;) aP += 1, WP = !WP;
                    if (hP = cP.charCodeAt(aP + 1), WP && hP !== AP && hP !== sP && hP !== fP && hP !== GP && hP !== lP && hP !== SP && (aP += 1, DP.test(cP.charAt(aP)))) {
                      for (; DP.test(cP.charAt(aP + 1));) aP += 1;
                      cP.charCodeAt(aP + 1) === sP && (aP += 1)
                    }
                    oP = ["word", cP.slice(qP, aP + 1), qP, aP], qP = aP;
                    break;
                  default:
                    hP === AP && cP.charCodeAt(qP + 1) === pP ? (aP = cP.indexOf("*/", qP + 2) + 1, 0 === aP && (FP || NP ? aP = cP.length : KP("comment")), oP = ["comment", cP.slice(qP, aP + 1), qP, aP], qP = aP) : (ZP.lastIndex = qP + 1, ZP.test(cP), aP = 0 === ZP.lastIndex ? cP.length - 1 : ZP.lastIndex - 2, oP = ["word", cP.slice(qP, aP + 1), qP, aP], eP.push(oP), qP = aP)
                }
                return qP++, oP
              },
              position: function() {
                return qP
              }
            }
          }, bA
        }(),
        RP = rf(),
        AP = qf(),
        fP = ef(),
        sP = Kf();
      const SP = {
        empty: !0,
        space: !0
      };
      return Sf = class {
        constructor(PP) {
          this.input = PP, this.root = new fP, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: PP,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(PP) {
          let JP, RP, fP, sP = new AP;
          sP.name = PP[1].slice(1), "" === sP.name && this.unnamedAtrule(sP, PP), this.init(sP, PP[2]);
          let SP = !1,
            GP = !1,
            lP = [],
            wP = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JP = (PP = this.tokenizer.nextToken())[0], "(" === JP || "[" === JP ? wP.push("(" === JP ? ")" : "]") : "{" === JP && wP.length > 0 ? wP.push("}") : JP === wP[wP.length - 1] && wP.pop(), 0 === wP.length) {
              if (";" === JP) {
                sP.source.end = this.YH(PP[2]), sP.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JP) {
                GP = !0;
                break
              }
              if ("}" === JP) {
                if (lP.length > 0) {
                  for (fP = lP.length - 1, RP = lP[fP]; RP && "space" === RP[0];) RP = lP[--fP];
                  RP && (sP.source.end = this.YH(RP[3] || RP[2]), sP.source.end.offset++)
                }
                this.end(PP);
                break
              }
              lP.push(PP)
            } else lP.push(PP);
            if (this.tokenizer.endOfFile()) {
              SP = !0;
              break
            }
          }
          sP.raws.between = this.spacesAndCommentsFromEnd(lP), lP.length ? (sP.raws.afterName = this.spacesAndCommentsFromStart(lP), this.raw(sP, "params", lP), SP && (PP = lP[lP.length - 1], sP.source.end = this.YH(PP[3] || PP[2]), sP.source.end.offset++, this.spaces = sP.raws.between, sP.raws.between = "")) : (sP.raws.afterName = "", sP.params = ""), GP && (sP.nodes = [], this.current = sP)
        }
        checkMissedSemicolon(PP) {
          let JP = this.colon(PP);
          if (!1 === JP) return;
          let RP, AP = 0;
          for (let fP = JP - 1; fP >= 0 && (RP = PP[fP], "space" === RP[0] || (AP += 1, 2 !== AP)); fP--);
          throw this.input.error("Missed semicolon", "word" === RP[0] ? RP[3] + 1 : RP[2])
        }
        colon(PP) {
          let JP, RP, AP, fP = 0;
          for (let [sP, SP] of PP.entries()) {
            if (JP = SP, RP = JP[0], "(" === RP && (fP += 1), ")" === RP && (fP -= 1), 0 === fP && ":" === RP) {
              if (AP) {
                if ("word" === AP[0] && "progid" === AP[1]) continue;
                return sP
              }
              this.doubleColon(JP)
            }
            AP = JP
          }
          return !1
        }
        comment(PP) {
          let JP = new RP;
          this.init(JP, PP[2]), JP.source.end = this.YH(PP[3] || PP[2]), JP.source.end.offset++;
          let AP = PP[1].slice(2, -2);
          if (/^\s*$/.test(AP)) JP.text = "", JP.raws.left = AP, JP.raws.right = "";
          else {
            let PP = AP.match(/^(\s*)([^]*\S)(\s*)$/);
            JP.text = PP[2], JP.raws.left = PP[1], JP.raws.right = PP[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JP(this.input)
        }
        decl(JP, RP) {
          let AP = new PP;
          this.init(AP, JP[0][2]);
          let fP, sP = JP[JP.length - 1];
          for (";" === sP[0] && (this.semicolon = !0, JP.pop()), AP.source.end = this.YH(sP[3] || sP[2] || function(PP) {
              for (let JP = PP.length - 1; JP >= 0; JP--) {
                let RP = PP[JP],
                  AP = RP[3] || RP[2];
                if (AP) return AP
              }
            }(JP)), AP.source.end.offset++;
            "word" !== JP[0][0];) 1 === JP.length && this.unknownWord(JP), AP.raws.before += JP.shift()[1];
          for (AP.source.start = this.YH(JP[0][2]), AP.prop = ""; JP.length;) {
            let PP = JP[0][0];
            if (":" === PP || "space" === PP || "comment" === PP) break;
            AP.prop += JP.shift()[1]
          }
          for (AP.raws.between = ""; JP.length;) {
            if (fP = JP.shift(), ":" === fP[0]) {
              AP.raws.between += fP[1];
              break
            }
            "word" === fP[0] && /\w/.test(fP[1]) && this.unknownWord([fP]), AP.raws.between += fP[1]
          }
          "_" !== AP.prop[0] && "*" !== AP.prop[0] || (AP.raws.before += AP.prop[0], AP.prop = AP.prop.slice(1));
          let SP, GP = [];
          for (; JP.length && (SP = JP[0][0], "space" === SP || "comment" === SP);) GP.push(JP.shift());
          this.precheckMissedSemicolon(JP);
          for (let PP = JP.length - 1; PP >= 0; PP--) {
            if (fP = JP[PP], "!important" === fP[1].toLowerCase()) {
              AP.important = !0;
              let RP = this.stringFrom(JP, PP);
              RP = this.spacesFromEnd(JP) + RP, " !important" !== RP && (AP.raws.important = RP);
              break
            }
            if ("important" === fP[1].toLowerCase()) {
              let RP = JP.slice(0),
                fP = "";
              for (let JP = PP; JP > 0; JP--) {
                let PP = RP[JP][0];
                if (0 === fP.trim().indexOf("!") && "space" !== PP) break;
                fP = RP.pop()[1] + fP
              }
              0 === fP.trim().indexOf("!") && (AP.important = !0, AP.raws.important = fP, JP = RP)
            }
            if ("space" !== fP[0] && "comment" !== fP[0]) break
          }
          JP.some((PP => "space" !== PP[0] && "comment" !== PP[0])) && (AP.raws.between += GP.map((PP => PP[1])).join(""), GP = []), this.raw(AP, "value", GP.concat(JP), RP), AP.value.includes(":") && !RP && this.checkMissedSemicolon(JP)
        }
        doubleColon(PP) {
          throw this.input.error("Double colon", {
            offset: PP[2]
          }, {
            offset: PP[2] + PP[1].length
          })
        }
        emptyRule(PP) {
          let JP = new sP;
          this.init(JP, PP[2]), JP.selector = "", JP.raws.between = "", this.current = JP
        }
        end(PP) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.YH(PP[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(PP)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.YH(this.tokenizer.position())
        }
        freeSemicolon(PP) {
          if (this.spaces += PP[1], this.current.nodes) {
            let PP = this.current.nodes[this.current.nodes.length - 1];
            PP && "rule" === PP.type && !PP.raws.ownSemicolon && (PP.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        YH(PP) {
          let JP = this.input.fromOffset(PP);
          return {
            column: JP.col,
            line: JP.line,
            offset: PP
          }
        }
        init(PP, JP) {
          this.current.push(PP), PP.source = {
            input: this.input,
            start: this.YH(JP)
          }, PP.raws.before = this.spaces, this.spaces = "", "comment" !== PP.type && (this.semicolon = !1)
        }
        other(PP) {
          let JP = !1,
            RP = null,
            AP = !1,
            fP = null,
            sP = [],
            SP = PP[1].startsWith("--"),
            GP = [],
            lP = PP;
          for (; lP;) {
            if (RP = lP[0], GP.push(lP), "(" === RP || "[" === RP) fP || (fP = lP), sP.push("(" === RP ? ")" : "]");
            else if (SP && AP && "{" === RP) fP || (fP = lP), sP.push("}");
            else if (0 === sP.length) {
              if (";" === RP) {
                if (AP) return void this.decl(GP, SP);
                break
              }
              if ("{" === RP) return void this.rule(GP);
              if ("}" === RP) {
                this.tokenizer.back(GP.pop()), JP = !0;
                break
              }
              ":" === RP && (AP = !0)
            } else RP === sP[sP.length - 1] && (sP.pop(), 0 === sP.length && (fP = null));
            lP = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JP = !0), sP.length > 0 && this.unclosedBracket(fP), JP && AP) {
            if (!SP)
              for (; GP.length && (lP = GP[GP.length - 1][0], "space" === lP || "comment" === lP);) this.tokenizer.back(GP.pop());
            this.decl(GP, SP)
          } else this.unknownWord(GP)
        }
        parse() {
          let PP;
          for (; !this.tokenizer.endOfFile();) switch (PP = this.tokenizer.nextToken(), PP[0]) {
            case "space":
              this.spaces += PP[1];
              break;
            case ";":
              this.freeSemicolon(PP);
              break;
            case "}":
              this.end(PP);
              break;
            case "comment":
              this.comment(PP);
              break;
            case "at-word":
              this.atrule(PP);
              break;
            case "{":
              this.emptyRule(PP);
              break;
            default:
              this.other(PP)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(PP, JP, RP, AP) {
          let fP, sP, GP, lP, wP = RP.length,
            IP = "",
            gP = !0;
          for (let jP = 0; jP < wP; jP += 1) fP = RP[jP], sP = fP[0], "space" !== sP || jP !== wP - 1 || AP ? "comment" === sP ? (lP = RP[jP - 1] ? RP[jP - 1][0] : "empty", GP = RP[jP + 1] ? RP[jP + 1][0] : "empty", SP[lP] || SP[GP] || "," === IP.slice(-1) ? gP = !1 : IP += fP[1]) : IP += fP[1] : gP = !1;
          if (!gP) {
            let AP = RP.reduce(((PP, JP) => PP + JP[1]), "");
            PP.raws[JP] = {
              raw: AP,
              value: IP
            }
          }
          PP[JP] = IP
        }
        rule(PP) {
          PP.pop();
          let JP = new sP;
          this.init(JP, PP[0][2]), JP.raws.between = this.spacesAndCommentsFromEnd(PP), this.raw(JP, "selector", PP), this.current = JP
        }
        spacesAndCommentsFromEnd(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP || "comment" === JP);) RP = PP.pop()[1] + RP;
          return RP
        }
        spacesAndCommentsFromStart(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[0][0], "space" === JP || "comment" === JP);) RP += PP.shift()[1];
          return RP
        }
        spacesFromEnd(PP) {
          let JP, RP = "";
          for (; PP.length && (JP = PP[PP.length - 1][0], "space" === JP);) RP = PP.pop()[1] + RP;
          return RP
        }
        stringFrom(PP, JP) {
          let RP = "";
          for (let AP = JP; AP < PP.length; AP++) RP += PP[AP][1];
          return PP.splice(JP, PP.length - JP), RP
        }
        unclosedBlock() {
          let PP = this.current.source.start;
          throw this.input.error("Unclosed block", PP.line, PP.column)
        }
        unclosedBracket(PP) {
          throw this.input.error("Unclosed bracket", {
            offset: PP[2]
          }, {
            offset: PP[2] + 1
          })
        }
        unexpectedClose(PP) {
          throw this.input.error("Unexpected }", {
            offset: PP[2]
          }, {
            offset: PP[2] + 1
          })
        }
        unknownWord(PP) {
          throw this.input.error("Unknown word", {
            offset: PP[0][2]
          }, {
            offset: PP[0][2] + PP[0][1].length
          })
        }
        unnamedAtrule(PP, JP) {
          throw this.input.error("At-rule without name", {
            offset: JP[2]
          }, {
            offset: JP[2] + JP[1].length
          })
        }
      }
    }

    function Qf() {
      if (wf) return lf;
      wf = 1;
      let PP = Xf(),
        JP = Bf(),
        RP = mf();

      function AP(PP, AP) {
        let fP = new RP(PP, AP),
          sP = new JP(fP);
        try {
          sP.parse()
        } catch (SP) {
          throw SP
        }
        return sP.root
      }
      return lf = AP, AP.default = AP, PP.registerParse(AP), lf
    }

    function Cf() {
      if (gf) return If;
      gf = 1;
      let {
        isClean: PP,
        my: JP
      } = nf(), RP = Of(), AP = Tf(), fP = Xf(), sP = of(), SP = (Nf(), kf()), GP = Qf(), lP = ef();
      const wP = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        IP = {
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
        gP = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function jP(PP) {
        return "object" === typeof PP && "function" === typeof PP.then
      }

      function vP(PP) {
        let JP = !1,
          RP = wP[PP.type];
        return "decl" === PP.type ? JP = PP.prop.toLowerCase() : "atrule" === PP.type && (JP = PP.name.toLowerCase()), JP && PP.append ? [RP, RP + "-" + JP, 0, RP + "Exit", RP + "Exit-" + JP] : JP ? [RP, RP + "-" + JP, RP + "Exit", RP + "Exit-" + JP] : PP.append ? [RP, 0, RP + "Exit"] : [RP, RP + "Exit"]
      }

      function yP(PP) {
        let JP;
        return JP = "document" === PP.type ? ["Document", 0, "DocumentExit"] : "root" === PP.type ? ["Root", 0, "RootExit"] : vP(PP), {
          eventIndex: 0,
          events: JP,
          iterator: 0,
          node: PP,
          visitorIndex: 0,
          visitors: []
        }
      }

      function zP(JP) {
        return JP[PP] = !1, JP.nodes && JP.nodes.forEach((PP => zP(PP))), JP
      }
      let pP = {};
      class xP {
        constructor(PP, RP, AP) {
          let sP;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof RP || null === RP || "root" !== RP.type && "document" !== RP.type)
            if (RP instanceof xP || RP instanceof SP) sP = zP(RP.root), RP.map && ("undefined" === typeof AP.map && (AP.map = {}), AP.map.inline || (AP.map.inline = !1), AP.map.prev = RP.map);
            else {
              let PP = GP;
              AP.syntax && (PP = AP.syntax.parse), AP.parser && (PP = AP.parser), PP.parse && (PP = PP.parse);
              try {
                sP = PP(RP, AP)
              } catch (lP) {
                this.processed = !0, this.error = lP
              }
              sP && !sP[JP] && fP.rebuild(sP)
            }
          else sP = zP(RP);
          this.result = new SP(PP, sP, AP), this.helpers = {
            ...pP,
            postcss: pP,
            result: this.result
          }, this.plugins = this.processor.plugins.map((PP => "object" === typeof PP && PP.prepare ? {
            ...PP,
            ...PP.prepare(this.result)
          } : PP))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (PP) {
          return this.async().catch(PP)
        } finally(PP) {
          return this.async().then(PP, PP)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(PP, JP) {
          let RP = this.result.lastPlugin;
          try {
            JP && JP.addToError(PP), this.error = PP, "CssSyntaxError" !== PP.name || PP.plugin ? RP.postcssVersion : (PP.plugin = RP.postcssPlugin, PP.setMessage())
          } catch (AP) {
            console && console.error && console.error(AP)
          }
          return PP
        }
        prepareVisitors() {
          this.listeners = {};
          let PP = (PP, JP, RP) => {
            this.listeners[JP] || (this.listeners[JP] = []), this.listeners[JP].push([PP, RP])
          };
          for (let JP of this.plugins)
            if ("object" === typeof JP)
              for (let RP in JP) {
                if (!IP[RP] && /^[A-Z]/.test(RP)) throw new Error(`Unknown event ${RP} in ${JP.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!gP[RP])
                  if ("object" === typeof JP[RP])
                    for (let AP in JP[RP]) PP(JP, "*" === AP ? RP : RP + "-" + AP.toLowerCase(), JP[RP][AP]);
                  else "function" === typeof JP[RP] && PP(JP, RP, JP[RP])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let PP = 0; PP < this.plugins.length; PP++) {
            let RP = this.plugins[PP],
              AP = this.runOnRoot(RP);
            if (jP(AP)) try {
              await AP
            } catch (JP) {
              throw this.handleError(JP)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JP = this.result.root;
            for (; !JP[PP];) {
              JP[PP] = !0;
              let AP = [yP(JP)];
              for (; AP.length > 0;) {
                let PP = this.visitTick(AP);
                if (jP(PP)) try {
                  await PP
                } catch (RP) {
                  let PP = AP[AP.length - 1].node;
                  throw this.handleError(RP, PP)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [PP, AP] of this.listeners.OnceExit) {
                this.result.lastPlugin = PP;
                try {
                  if ("document" === JP.type) {
                    let PP = JP.nodes.map((PP => AP(PP, this.helpers)));
                    await Promise.all(PP)
                  } else await AP(JP, this.helpers)
                } catch (RP) {
                  throw this.handleError(RP)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(PP) {
          this.result.lastPlugin = PP;
          try {
            if ("object" === typeof PP && PP.Once) {
              if ("document" === this.result.root.type) {
                let JP = this.result.root.nodes.map((JP => PP.Once(JP, this.helpers)));
                return jP(JP[0]) ? Promise.all(JP) : JP
              }
              return PP.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof PP) return PP(this.result.root, this.result)
          } catch (JP) {
            throw this.handleError(JP)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let PP = this.result.opts,
            JP = AP;
          PP.syntax && (JP = PP.syntax.stringify), PP.stringifier && (JP = PP.stringifier), JP.stringify && (JP = JP.stringify);
          let fP = new RP(JP, this.result.root, this.result.opts).generate();
          return this.result.css = fP[0], this.result.map = fP[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let PP of this.plugins) {
            if (jP(this.runOnRoot(PP))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JP = this.result.root;
            for (; !JP[PP];) JP[PP] = !0, this.walkSync(JP);
            if (this.listeners.OnceExit)
              if ("document" === JP.type)
                for (let PP of JP.nodes) this.visitSync(this.listeners.OnceExit, PP);
              else this.visitSync(this.listeners.OnceExit, JP)
          }
          return this.result
        }
        then(PP, JP) {
          return this.async().then(PP, JP)
        }
        toString() {
          return this.css
        }
        visitSync(PP, JP) {
          for (let [AP, fP] of PP) {
            let PP;
            this.result.lastPlugin = AP;
            try {
              PP = fP(JP, this.helpers)
            } catch (RP) {
              throw this.handleError(RP, JP.proxyOf)
            }
            if ("root" !== JP.type && "document" !== JP.type && !JP.parent) return !0;
            if (jP(PP)) throw this.getAsyncError()
          }
        }
        visitTick(JP) {
          let RP = JP[JP.length - 1],
            {
              node: AP,
              visitors: fP
            } = RP;
          if ("root" !== AP.type && "document" !== AP.type && !AP.parent) return void JP.pop();
          if (fP.length > 0 && RP.visitorIndex < fP.length) {
            let [PP, JP] = fP[RP.visitorIndex];
            RP.visitorIndex += 1, RP.visitorIndex === fP.length && (RP.visitors = [], RP.visitorIndex = 0), this.result.lastPlugin = PP;
            try {
              return JP(AP.toProxy(), this.helpers)
            } catch (SP) {
              throw this.handleError(SP, AP)
            }
          }
          if (0 !== RP.iterator) {
            let fP, sP = RP.iterator;
            for (; fP = AP.nodes[AP.indexes[sP]];)
              if (AP.indexes[sP] += 1, !fP[PP]) return fP[PP] = !0, void JP.push(yP(fP));
            RP.iterator = 0, delete AP.indexes[sP]
          }
          let sP = RP.events;
          for (; RP.eventIndex < sP.length;) {
            let JP = sP[RP.eventIndex];
            if (RP.eventIndex += 1, 0 === JP) return void(AP.nodes && AP.nodes.length && (AP[PP] = !0, RP.iterator = AP.getIterator()));
            if (this.listeners[JP]) return void(RP.visitors = this.listeners[JP])
          }
          JP.pop()
        }
        walkSync(JP) {
          JP[PP] = !0;
          let RP = vP(JP);
          for (let AP of RP)
            if (0 === AP) JP.nodes && JP.each((JP => {
              JP[PP] || this.walkSync(JP)
            }));
            else {
              let PP = this.listeners[AP];
              if (PP && this.visitSync(PP, JP.toProxy())) return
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
      return xP.registerPostcss = PP => {
        pP = PP
      }, If = xP, xP.default = xP, lP.registerLazyResult(xP), sP.registerLazyResult(xP), If
    }

    function Mf() {
      if (zf) return yf;
      zf = 1;
      let PP = function() {
          if (vf) return jf;
          vf = 1;
          let PP = Of(),
            JP = Tf(),
            RP = (Nf(), Qf());
          const AP = kf();
          class fP {
            constructor(RP, fP, sP) {
              let SP;
              fP = fP.toString(), this.stringified = !1, this._processor = RP, this._css = fP, this._opts = sP, this._map = void 0;
              let GP = JP;
              this.result = new AP(this._processor, SP, this._opts), this.result.css = fP;
              let lP = this;
              Object.defineProperty(this.result, "root", {
                get: () => lP.root
              });
              let wP = new PP(GP, SP, this._opts, fP);
              if (wP.isMap()) {
                let [PP, JP] = wP.generate();
                PP && (this.result.css = PP), JP && (this.result.map = JP)
              } else wP.clearAnnotation(), this.result.css = wP.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (PP) {
              return this.async().catch(PP)
            } finally(PP) {
              return this.async().then(PP, PP)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(PP, JP) {
              return this.async().then(PP, JP)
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
              let PP, JP = RP;
              try {
                PP = JP(this._css, this._opts)
              } catch (AP) {
                this.error = AP
              }
              if (this.error) throw this.error;
              return this._root = PP, PP
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return jf = fP, fP.default = fP, jf
        }(),
        JP = Cf(),
        RP = of(),
        AP = ef();
      class fP {
        constructor() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(PP)
        }
        normalize(PP) {
          let JP = [];
          for (let RP of PP)
            if (!0 === RP.postcss ? RP = RP() : RP.postcss && (RP = RP.postcss), "object" === typeof RP && Array.isArray(RP.plugins)) JP = JP.concat(RP.plugins);
            else if ("object" === typeof RP && RP.postcssPlugin) JP.push(RP);
          else if ("function" === typeof RP) JP.push(RP);
          else {
            if ("object" !== typeof RP || !RP.parse && !RP.stringify) throw new Error(RP + " is not a PostCSS plugin")
          }
          return JP
        }
        process(RP) {
          let AP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || AP.parser || AP.stringifier || AP.syntax ? new JP(this, RP, AP) : new PP(this, RP, AP)
        }
        use(PP) {
          return this.plugins = this.plugins.concat(this.normalize([PP])), this
        }
      }
      return yf = fP, fP.default = fP, AP.registerProcessor(fP), RP.registerProcessor(fP), yf
    }
    const Uf = IA(function() {
      if (Hf) return Lf;
      Hf = 1;
      let PP = LA(),
        JP = af(),
        RP = Cf(),
        AP = Xf(),
        fP = Mf(),
        sP = Tf(),
        SP = function() {
          if (xf) return pf;
          xf = 1;
          let PP = af(),
            JP = Wf(),
            RP = rf(),
            AP = qf(),
            fP = mf(),
            sP = ef(),
            SP = Kf();

          function GP(lP, wP) {
            if (Array.isArray(lP)) return lP.map((PP => GP(PP)));
            let {
              inputs: IP,
              ...gP
            } = lP;
            if (IP) {
              wP = [];
              for (let PP of IP) {
                let RP = {
                  ...PP,
                  __proto__: fP.prototype
                };
                RP.map && (RP.map = {
                  ...RP.map,
                  __proto__: JP.prototype
                }), wP.push(RP)
              }
            }
            if (gP.nodes && (gP.nodes = lP.nodes.map((PP => GP(PP, wP)))), gP.source) {
              let {
                inputId: PP,
                ...JP
              } = gP.source;
              gP.source = JP, null != PP && (gP.source.input = wP[PP])
            }
            if ("root" === gP.type) return new sP(gP);
            if ("decl" === gP.type) return new PP(gP);
            if ("rule" === gP.type) return new SP(gP);
            if ("comment" === gP.type) return new RP(gP);
            if ("atrule" === gP.type) return new AP(gP);
            throw new Error("Unknown node type: " + lP.type)
          }
          return pf = GP, GP.default = GP, pf
        }(),
        GP = of(),
        lP = Ff(),
        wP = rf(),
        IP = qf(),
        gP = kf(),
        jP = mf(),
        vP = Qf(),
        yP = df(),
        zP = Kf(),
        pP = ef(),
        xP = hf();

      function LP() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        return 1 === JP.length && Array.isArray(JP[0]) && (JP = JP[0]), new fP(JP)
      }
      return LP.plugin = function(PP, JP) {
        let RP, AP = !1;

        function sP() {
          console && console.warn && !AP && (AP = !0, console.warn(PP + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(PP + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let RP = JP(...arguments);
          return RP.postcssPlugin = PP, RP.postcssVersion = (new fP).version, RP
        }
        return Object.defineProperty(sP, "postcss", {
          get: () => (RP || (RP = sP()), RP)
        }), sP.process = function(PP, JP, RP) {
          return LP([sP(RP)]).process(PP, JP)
        }, sP
      }, LP.stringify = sP, LP.parse = vP, LP.fromJSON = SP, LP.list = yP, LP.comment = PP => new wP(PP), LP.atRule = PP => new IP(PP), LP.decl = PP => new JP(PP), LP.rule = PP => new zP(PP), LP.root = PP => new pP(PP), LP.document = PP => new GP(PP), LP.CssSyntaxError = PP, LP.Declaration = JP, LP.OE = AP, LP.Processor = fP, LP.Document = GP, LP.Comment = wP, LP.Warning = lP, LP.AtRule = IP, LP.Result = gP, LP.Input = jP, LP.Rule = zP, LP.Root = pP, LP.Node = xP, RP.registerPostcss(LP), Lf = LP, LP.default = LP, Lf
    }());
    Uf.stringify, Uf.fromJSON, Uf.plugin, Uf.parse, Uf.list, Uf.document, Uf.comment, Uf.atRule, Uf.rule, Uf.decl, Uf.root, Uf.CssSyntaxError, Uf.Declaration, Uf.OE, Uf.Processor, Uf.Document, Uf.Comment, Uf.Warning, Uf.AtRule, Uf.Result, Uf.Input, Uf.Rule, Uf.Root, Uf.Node;
    var tf = (PP => (PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP))(tf || {});

    function bf(PP) {
      const JP = [];
      for (const RP in PP) {
        const AP = PP[RP];
        if ("string" !== typeof AP) continue;
        const fP = Rs(RP);
        JP.push(`${fP}: ${AP};`)
      }
      return JP.join(" ")
    }
    const Vf = /-([a-z])/g,
      Ef = /^--[a-zA-Z0-9-]+$/,
      uf = PP => Ef.test(PP) ? PP : PP.replace(Vf, ((PP, JP) => JP ? JP.toUpperCase() : "")),
      Ps = /\B([A-Z])/g,
      Rs = PP => PP.replace(Ps, "-$1").toLowerCase();
    class As {
      constructor() {
        SA(this, "parentElement", null), SA(this, "parentNode", null), SA(this, "ownerDocument"), SA(this, "firstChild", null), SA(this, "lastChild", null), SA(this, "previousSibling", null), SA(this, "nextSibling", null), SA(this, "ELEMENT_NODE", 1), SA(this, "TEXT_NODE", 3), SA(this, "nodeType"), SA(this, "nodeName"), SA(this, "RRNodeType")
      }
      get childNodes() {
        const PP = [];
        let JP = this.firstChild;
        for (; JP;) PP.push(JP), JP = JP.nextSibling;
        return PP
      }
      contains(PP) {
        if (!(PP instanceof As)) return !1;
        if (PP.ownerDocument !== this.ownerDocument) return !1;
        if (PP === this) return !0;
        for (; PP.parentNode;) {
          if (PP.parentNode === this) return !0;
          PP = PP.parentNode
        }
        return !1
      }
      appendChild(PP) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(PP, JP) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(PP) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class fs extends As {
      constructor() {
        for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
        super(JP), SA(this, "nodeType", 9), SA(this, "nodeName", "#document"), SA(this, "compatMode", "CSS1Compat"), SA(this, "RRNodeType", tf.Document), SA(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((PP => PP.RRNodeType === tf.Element && "HTML" === PP.tagName)) || null
      }
      get body() {
        var PP;
        return (null == (PP = this.documentElement) ? void 0 : PP.childNodes.find((PP => PP.RRNodeType === tf.Element && "BODY" === PP.tagName))) || null
      }
      get head() {
        var PP;
        return (null == (PP = this.documentElement) ? void 0 : PP.childNodes.find((PP => PP.RRNodeType === tf.Element && "HEAD" === PP.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(PP) {
        const JP = PP.RRNodeType;
        if ((JP === tf.Element || JP === tf.DocumentType) && this.childNodes.some((PP => PP.RRNodeType === JP))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${JP===tf.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const RP = ys(this, PP);
        return RP.parentElement = null, RP
      }
      insertBefore(PP, JP) {
        const RP = PP.RRNodeType;
        if ((RP === tf.Element || RP === tf.DocumentType) && this.childNodes.some((PP => PP.RRNodeType === RP))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${RP===tf.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const AP = zs(this, PP, JP);
        return AP.parentElement = null, AP
      }
      removeChild(PP) {
        return ps(this, PP)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(PP) {
        let JP;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === PP ? JP = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === PP && (JP = "-//W3C//DTD HTML 4.0 Transitional//EN"), JP) {
          const PP = this.createDocumentType("html", JP, "");
          this.open(), this.appendChild(PP)
        }
      }
      createDocument(PP, JP, RP) {
        return new fs
      }
      createDocumentType(PP, JP, RP) {
        const AP = new ss(PP, JP, RP);
        return AP.ownerDocument = this, AP
      }
      createElement(PP) {
        const JP = new Ss(PP);
        return JP.ownerDocument = this, JP
      }
      createElementNS(PP, JP) {
        return this.createElement(JP)
      }
      createTextNode(PP) {
        const JP = new ws(PP);
        return JP.ownerDocument = this, JP
      }
      createComment(PP) {
        const JP = new Is(PP);
        return JP.ownerDocument = this, JP
      }
      createCDATASection(PP) {
        const JP = new gs(PP);
        return JP.ownerDocument = this, JP
      }
      toString() {
        return "RRDocument"
      }
    }
    class ss extends As {
      constructor(PP, JP, RP) {
        super(), SA(this, "nodeType", 10), SA(this, "RRNodeType", tf.DocumentType), SA(this, "name"), SA(this, "publicId"), SA(this, "systemId"), SA(this, "textContent", null), this.name = PP, this.publicId = JP, this.systemId = RP, this.nodeName = PP
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Ss extends As {
      constructor(PP) {
        super(), SA(this, "nodeType", 1), SA(this, "RRNodeType", tf.Element), SA(this, "tagName"), SA(this, "attributes", {}), SA(this, "shadowRoot", null), SA(this, "scrollLeft"), SA(this, "scrollTop"), this.tagName = PP.toUpperCase(), this.nodeName = PP.toUpperCase()
      }
      get textContent() {
        let PP = "";
        return this.childNodes.forEach((JP => PP += JP.textContent)), PP
      }
      set textContent(PP) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(PP))
      }
      get classList() {
        return new vs(this.attributes.class, (PP => {
          this.attributes.class = PP
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const PP = this.attributes.style ? function(PP) {
            const JP = {},
              RP = /:(.+)/;
            return PP.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(PP) {
              if (PP) {
                const AP = PP.split(RP);
                AP.length > 1 && (JP[uf(AP[0].trim())] = AP[1].trim())
              }
            })), JP
          }(this.attributes.style) : {},
          JP = /\B([A-Z])/g;
        return PP.setProperty = (RP, AP, fP) => {
          if (JP.test(RP)) return;
          const sP = uf(RP);
          AP ? PP[sP] = AP : delete PP[sP], "important" === fP && (PP[sP] += " !important"), this.attributes.style = bf(PP)
        }, PP.removeProperty = RP => {
          if (JP.test(RP)) return "";
          const AP = uf(RP),
            fP = PP[AP] || "";
          return delete PP[AP], this.attributes.style = bf(PP), fP
        }, PP
      }
      getAttribute(PP) {
        return void 0 === this.attributes[PP] ? null : this.attributes[PP]
      }
      setAttribute(PP, JP) {
        this.attributes[PP] = JP
      }
      setAttributeNS(PP, JP, RP) {
        this.setAttribute(JP, RP)
      }
      removeAttribute(PP) {
        delete this.attributes[PP]
      }
      appendChild(PP) {
        return ys(this, PP)
      }
      insertBefore(PP, JP) {
        return zs(this, PP, JP)
      }
      removeChild(PP) {
        return ps(this, PP)
      }
      attachShadow(PP) {
        const JP = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = JP, JP
      }
      dispatchEvent(PP) {
        return !0
      }
      toString() {
        let PP = "";
        for (const JP in this.attributes) PP += `${JP}="${this.attributes[JP]}" `;
        return `${this.tagName} ${PP}`
      }
    }
    class Gs extends Ss {
      constructor() {
        super(...arguments), SA(this, "currentTime"), SA(this, "volume"), SA(this, "paused"), SA(this, "muted"), SA(this, "playbackRate"), SA(this, "loop")
      }
      attachShadow(PP) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class ls extends Ss {
      constructor() {
        super(...arguments), SA(this, "tagName", "DIALOG"), SA(this, "nodeName", "DIALOG")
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
    class ws extends As {
      constructor(PP) {
        super(), SA(this, "nodeType", 3), SA(this, "nodeName", "#text"), SA(this, "RRNodeType", tf.Text), SA(this, "data"), this.data = PP
      }
      get textContent() {
        return this.data
      }
      set textContent(PP) {
        this.data = PP
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Is extends As {
      constructor(PP) {
        super(), SA(this, "nodeType", 8), SA(this, "nodeName", "#comment"), SA(this, "RRNodeType", tf.Comment), SA(this, "data"), this.data = PP
      }
      get textContent() {
        return this.data
      }
      set textContent(PP) {
        this.data = PP
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class gs extends As {
      constructor(PP) {
        super(), SA(this, "nodeName", "#cdata-section"), SA(this, "nodeType", 4), SA(this, "RRNodeType", tf.CDATA), SA(this, "data"), this.data = PP
      }
      get textContent() {
        return this.data
      }
      set textContent(PP) {
        this.data = PP
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class vs {
      constructor(PP, JP) {
        var RP = this;
        if (SA(this, "onChange"), SA(this, "classes", []), SA(this, "add", (function() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            for (const fP of JP) {
              const PP = String(fP);
              RP.classes.indexOf(PP) >= 0 || RP.classes.push(PP)
            }
            RP.onChange && RP.onChange(RP.classes.join(" "))
          })), SA(this, "remove", (function() {
            for (var PP = arguments.length, JP = new Array(PP), AP = 0; AP < PP; AP++) JP[AP] = arguments[AP];
            RP.classes = RP.classes.filter((PP => -1 === JP.indexOf(PP))), RP.onChange && RP.onChange(RP.classes.join(" "))
          })), PP) {
          const JP = PP.trim().split(/\s+/);
          this.classes.push(...JP)
        }
        this.onChange = JP
      }
    }

    function ys(PP, JP) {
      return JP.parentNode && JP.parentNode.removeChild(JP), PP.lastChild ? (PP.lastChild.nextSibling = JP, JP.previousSibling = PP.lastChild) : (PP.firstChild = JP, JP.previousSibling = null), PP.lastChild = JP, JP.nextSibling = null, JP.parentNode = PP, JP.parentElement = PP, JP.ownerDocument = PP.ownerDocument, JP
    }

    function zs(PP, JP, RP) {
      if (!RP) return ys(PP, JP);
      if (RP.parentNode !== PP) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return JP === RP || (JP.parentNode && JP.parentNode.removeChild(JP), JP.previousSibling = RP.previousSibling, RP.previousSibling = JP, JP.nextSibling = RP, JP.previousSibling ? JP.previousSibling.nextSibling = JP : PP.firstChild = JP, JP.parentElement = PP, JP.parentNode = PP, JP.ownerDocument = PP.ownerDocument), JP
    }

    function ps(PP, JP) {
      if (JP.parentNode !== PP) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return JP.previousSibling ? JP.previousSibling.nextSibling = JP.nextSibling : PP.firstChild = JP.nextSibling, JP.nextSibling ? JP.nextSibling.previousSibling = JP.previousSibling : PP.lastChild = JP.previousSibling, JP.previousSibling = null, JP.nextSibling = null, JP.parentElement = null, JP.parentNode = null, JP
    }
    var xs = (PP => (PP[PP.PLACEHOLDER = 0] = "PLACEHOLDER", PP[PP.ELEMENT_NODE = 1] = "ELEMENT_NODE", PP[PP.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", PP[PP.TEXT_NODE = 3] = "TEXT_NODE", PP[PP.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", PP[PP.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", PP[PP.ENTITY_NODE = 6] = "ENTITY_NODE", PP[PP.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", PP[PP.COMMENT_NODE = 8] = "COMMENT_NODE", PP[PP.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", PP[PP.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", PP[PP.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", PP))(xs || {});
    const Ls = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Hs = {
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
    let Zs = null;

    function ns(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JP.mirror || JP.ownerDocument.mirror;
      PP = function(PP, JP, RP, AP) {
          var fP;
          RP.afterAppend && !Zs && (Zs = new WeakSet, setTimeout((() => {
            Zs = null
          }), 0));
          if (!hs(PP, JP)) {
            const sP = Ts(JP, RP.mirror, AP);
            null == (fP = PP.parentNode) || fP.replaceChild(sP, PP), PP = sP
          }
          switch (JP.RRNodeType) {
            case tf.Document:
              if (!as(PP, JP, RP.mirror, AP)) {
                const fP = AP.getMeta(JP);
                fP && (RP.mirror.removeNodeFromMap(PP), PP.close(), PP.open(), RP.mirror.add(PP, fP), null == Zs || Zs.add(PP))
              }
              break;
            case tf.Element: {
              const fP = PP,
                sP = JP;
              switch (sP.tagName) {
                case "IFRAME": {
                  const fP = PP.contentDocument;
                  if (!fP) break;
                  ns(fP, JP.contentDocument, RP, AP);
                  break
                }
              }
              sP.shadowRoot && (fP.shadowRoot || fP.attachShadow({
                  mode: "open"
                }), Ds(fP.shadowRoot, sP.shadowRoot, RP, AP)),
                function(PP, JP, RP) {
                  const AP = PP.attributes,
                    fP = JP.attributes;
                  for (const SP in fP) {
                    const AP = fP[SP],
                      GP = RP.getMeta(JP);
                    if ((null == GP ? void 0 : GP.isSVG) && Ls[SP]) PP.setAttributeNS(Ls[SP], SP, AP);
                    else if ("CANVAS" === JP.tagName && "rr_dataURL" === SP) {
                      const JP = document.createElement("img");
                      JP.src = AP, JP.onload = () => {
                        const RP = PP.getContext("2d");
                        RP && RP.drawImage(JP, 0, 0, JP.width, JP.height)
                      }
                    } else {
                      if ("IFRAME" === JP.tagName && "srcdoc" === SP) continue;
                      try {
                        PP.setAttribute(SP, AP)
                      } catch (sP) {
                        console.warn(sP)
                      }
                    }
                  }
                  for (const {
                      name: SP
                    }
                    of Array.from(AP)) SP in fP || PP.removeAttribute(SP);
                  JP.scrollLeft && (PP.scrollLeft = JP.scrollLeft), JP.scrollTop && (PP.scrollTop = JP.scrollTop)
                }(fP, sP, AP);
              break
            }
          }
          return PP
        }(PP, JP, RP, AP), Ds(PP, JP, RP, AP),
        function(PP, JP, RP) {
          var AP;
          switch (JP.RRNodeType) {
            case tf.Document: {
              const PP = JP.scrollData;
              PP && RP.applyScroll(PP, !0);
              break
            }
            case tf.Element: {
              const AP = PP,
                sP = JP;
              switch (sP.scrollData && RP.applyScroll(sP.scrollData, !0), sP.inputData && RP.applyInput(sP.inputData), sP.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const JP = PP,
                    RP = sP;
                  void 0 !== RP.paused && (RP.paused ? JP.pause() : JP.play()), void 0 !== RP.muted && (JP.muted = RP.muted), void 0 !== RP.volume && (JP.volume = RP.volume), void 0 !== RP.currentTime && (JP.currentTime = RP.currentTime), void 0 !== RP.playbackRate && (JP.playbackRate = RP.playbackRate), void 0 !== RP.loop && (JP.loop = RP.loop);
                  break
                }
                case "CANVAS": {
                  const fP = JP;
                  if (null !== fP.rr_dataURL) {
                    const PP = document.createElement("img");
                    PP.onload = () => {
                      const JP = AP.getContext("2d");
                      JP && JP.drawImage(PP, 0, 0, PP.width, PP.height)
                    }, PP.src = fP.rr_dataURL
                  }
                  fP.canvasMutations.forEach((JP => RP.applyCanvas(JP.event, JP.mutation, PP)));
                  break
                }
                case "STYLE": {
                  const PP = AP.sheet;
                  PP && JP.rules.forEach((JP => RP.applyStyleSheetMutation(JP, PP)));
                  break
                }
                case "DIALOG": {
                  const PP = AP,
                    JP = sP,
                    RP = PP.open,
                    SP = PP.matches("dialog:modal"),
                    GP = JP.open,
                    lP = JP.isModal,
                    wP = SP !== lP,
                    IP = RP !== GP;
                  if ((wP || RP && IP) && PP.close(), GP && (IP || wP)) try {
                    lP ? PP.showModal() : PP.show()
                  } catch (fP) {
                    console.warn(fP)
                  }
                  break
                }
              }
              break
            }
            case tf.Text:
            case tf.Comment:
            case tf.CDATA:
              PP.textContent !== JP.data && (PP.textContent = JP.data)
          }(null == Zs ? void 0 : Zs.has(PP)) && (Zs.delete(PP), null == (AP = RP.afterAppend) || AP.call(RP, PP, RP.mirror.getId(PP)))
        }(PP, JP, RP)
    }

    function Ds(PP, JP, RP, AP) {
      const fP = Array.from(PP.childNodes),
        sP = JP.childNodes;
      if (0 === fP.length && 0 === sP.length) return;
      let SP, GP, lP = 0,
        wP = fP.length - 1,
        IP = 0,
        gP = sP.length - 1,
        jP = fP[lP],
        vP = fP[wP],
        yP = sP[IP],
        zP = sP[gP];
      for (; lP <= wP && IP <= gP;)
        if (void 0 === jP) jP = fP[++lP];
        else if (void 0 === vP) vP = fP[--wP];
      else if (as(jP, yP, RP.mirror, AP)) jP = fP[++lP], yP = sP[++IP];
      else if (as(vP, zP, RP.mirror, AP)) vP = fP[--wP], zP = sP[--gP];
      else if (as(jP, zP, RP.mirror, AP)) {
        try {
          PP.insertBefore(jP, vP.nextSibling)
        } catch (LP) {
          console.warn(LP)
        }
        jP = fP[++lP], zP = sP[--gP]
      } else if (as(vP, yP, RP.mirror, AP)) {
        try {
          PP.insertBefore(vP, jP)
        } catch (LP) {
          console.warn(LP)
        }
        vP = fP[--wP], yP = sP[++IP]
      } else {
        if (!SP) {
          SP = {};
          for (let PP = lP; PP <= wP; PP++) {
            const JP = fP[PP];
            JP && RP.mirror.hasNode(JP) && (SP[RP.mirror.getId(JP)] = PP)
          }
        }
        GP = SP[AP.getId(yP)];
        const JP = fP[GP];
        if (void 0 !== GP && JP && as(JP, yP, RP.mirror, AP)) {
          try {
            PP.insertBefore(JP, jP)
          } catch (LP) {
            console.warn(LP)
          }
          fP[GP] = void 0
        } else {
          const JP = Ts(yP, RP.mirror, AP);
          "#document" === PP.nodeName && jP && (JP.nodeType === JP.DOCUMENT_TYPE_NODE && jP.nodeType === jP.DOCUMENT_TYPE_NODE || JP.nodeType === JP.ELEMENT_NODE && jP.nodeType === jP.ELEMENT_NODE) && (PP.removeChild(jP), RP.mirror.removeNodeFromMap(jP), jP = fP[++lP]);
          try {
            PP.insertBefore(JP, jP || null)
          } catch (LP) {
            console.warn(LP)
          }
        }
        yP = sP[++IP]
      }
      if (lP > wP) {
        const JP = sP[gP + 1];
        let fP = null;
        for (JP && (fP = RP.mirror.hSP(AP.getId(JP))); IP <= gP; ++IP) {
          const JP = Ts(sP[IP], RP.mirror, AP);
          try {
            PP.insertBefore(JP, fP)
          } catch (LP) {
            console.warn(LP)
          }
        }
      } else if (IP > gP)
        for (; lP <= wP; lP++) {
          const JP = fP[lP];
          if (JP && JP.parentNode === PP) try {
            PP.removeChild(JP), RP.mirror.removeNodeFromMap(JP)
          } catch (LP) {
            console.warn(LP)
          }
        }
      let pP = PP.firstChild,
        xP = JP.firstChild;
      for (; null !== pP && null !== xP;) ns(pP, xP, RP, AP), pP = pP.nextSibling, xP = xP.nextSibling
    }

    function Ts(PP, JP, RP) {
      const AP = RP.getId(PP),
        fP = RP.getMeta(PP);
      let sP = null;
      if (AP > -1 && (sP = JP.hSP(AP)), null !== sP && hs(sP, PP)) return sP;
      switch (PP.RRNodeType) {
        case tf.Document:
          sP = new Document;
          break;
        case tf.DocumentType:
          sP = document.implementation.createDocumentType(PP.name, PP.publicId, PP.systemId);
          break;
        case tf.Element: {
          let JP = PP.tagName.toLowerCase();
          JP = Hs[JP] || JP, sP = fP && "isSVG" in fP && (null == fP ? void 0 : fP.isSVG) ? document.createElementNS(Ls.svg, JP) : document.createElement(PP.tagName);
          break
        }
        case tf.Text:
          sP = document.createTextNode(PP.data);
          break;
        case tf.Comment:
          sP = document.createComment(PP.data);
          break;
        case tf.CDATA:
          sP = document.createCDATASection(PP.data)
      }
      fP && JP.add(sP, {
        ...fP
      });
      try {
        null == Zs || Zs.add(sP)
      } catch (SP) {}
      return sP
    }

    function hs(PP, JP) {
      return PP.nodeType === JP.nodeType && (PP.nodeType !== PP.ELEMENT_NODE || PP.tagName.toUpperCase() === JP.tagName)
    }

    function as(PP, JP, RP, AP) {
      const fP = RP.getId(PP),
        sP = AP.getId(JP);
      return -1 !== fP && fP === sP && hs(PP, JP)
    }
    class Ys extends fs {
      constructor(PP) {
        super(), SA(this, "UNSERIALIZED_STARTING_ID", -2), SA(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), SA(this, "mirror", new es), SA(this, "scrollData", null), PP && (this.mirror = PP)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(PP, JP, RP) {
        return new Ys
      }
      createDocumentType(PP, JP, RP) {
        const AP = new is(PP, JP, RP);
        return AP.ownerDocument = this, AP
      }
      createElement(PP) {
        const JP = PP.toUpperCase();
        let RP;
        switch (JP) {
          case "AUDIO":
          case "VIDEO":
            RP = new ms(JP);
            break;
          case "IFRAME":
            RP = new os(JP, this.mirror);
            break;
          case "CANVAS":
            RP = new rs(JP);
            break;
          case "STYLE":
            RP = new Xs(JP);
            break;
          case "DIALOG":
            RP = new Os(JP);
            break;
          default:
            RP = new Ws(JP)
        }
        return RP.ownerDocument = this, RP
      }
      createComment(PP) {
        const JP = new cs(PP);
        return JP.ownerDocument = this, JP
      }
      createCDATASection(PP) {
        const JP = new Fs(PP);
        return JP.ownerDocument = this, JP
      }
      createTextNode(PP) {
        const JP = new Ns(PP);
        return JP.ownerDocument = this, JP
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const is = ss;
    class Ws extends Ss {
      constructor() {
        super(...arguments), SA(this, "inputData", null), SA(this, "scrollData", null)
      }
    }
    class ms extends Gs {}
    class Os extends ls {}
    class rs extends Ws {
      constructor() {
        super(...arguments), SA(this, "rr_dataURL", null), SA(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Xs extends Ws {
      constructor() {
        super(...arguments), SA(this, "rules", [])
      }
    }
    class os extends Ws {
      constructor(PP, JP) {
        super(PP), SA(this, "contentDocument", new Ys), this.contentDocument.mirror = JP
      }
    }
    const Ns = ws,
      cs = Is,
      Fs = gs;

    function ks(PP, JP, RP, AP) {
      let fP;
      switch (PP.nodeType) {
        case xs.DOCUMENT_NODE:
          AP && "IFRAME" === AP.nodeName ? fP = AP.contentDocument : (fP = JP, fP.compatMode = PP.compatMode);
          break;
        case xs.DOCUMENT_TYPE_NODE: {
          const RP = PP;
          fP = JP.createDocumentType(RP.name, RP.publicId, RP.systemId);
          break
        }
        case xs.ELEMENT_NODE: {
          const RP = PP,
            AP = (sP = RP) instanceof HTMLFormElement ? "FORM" : sP.tagName.toUpperCase();
          fP = JP.createElement(AP);
          const SP = fP;
          for (const {
              name: PP,
              value: JP
            }
            of Array.from(RP.attributes)) SP.attributes[PP] = JP;
          RP.scrollLeft && (SP.scrollLeft = RP.scrollLeft), RP.scrollTop && (SP.scrollTop = RP.scrollTop);
          break
        }
        case xs.TEXT_NODE:
          fP = JP.createTextNode(PP.textContent || "");
          break;
        case xs.CDATA_SECTION_NODE:
          fP = JP.createCDATASection(PP.data);
          break;
        case xs.COMMENT_NODE:
          fP = JP.createComment(PP.textContent || "");
          break;
        case xs.DOCUMENT_FRAGMENT_NODE:
          fP = AP.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var sP;
      let SP = RP.getMeta(PP);
      return JP instanceof Ys && (SP || (SP = ds(fP, JP.unserializedId), RP.add(PP, SP)), JP.mirror.add(fP, {
        ...SP
      })), fP
    }

    function qs(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new wA,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Ys;
      return function PP(AP, fP) {
        const sP = ks(AP, RP, JP, fP);
        if (null !== sP)
          if ("IFRAME" !== (null == fP ? void 0 : fP.nodeName) && AP.nodeType !== xs.DOCUMENT_FRAGMENT_NODE && (null == fP || fP.appendChild(sP), sP.parentNode = fP, sP.parentElement = fP), "IFRAME" === AP.nodeName) {
            const JP = AP.contentDocument;
            JP && PP(JP, sP)
          } else AP.nodeType !== xs.DOCUMENT_NODE && AP.nodeType !== xs.ELEMENT_NODE && AP.nodeType !== xs.DOCUMENT_FRAGMENT_NODE || (AP.nodeType === xs.ELEMENT_NODE && AP.shadowRoot && PP(AP.shadowRoot, sP), AP.childNodes.forEach((JP => PP(JP, sP))))
      }(PP, null), RP
    }
    class es {
      constructor() {
        SA(this, "idNodeMap", new Map), SA(this, "nodeMetaMap", new WeakMap)
      }
      getId(PP) {
        var JP;
        if (!PP) return -1;
        return (null == (JP = this.getMeta(PP)) ? void 0 : JP.id) ?? -1
      }
      hSP(PP) {
        return this.idNodeMap.get(PP) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(PP) {
        return this.nodeMetaMap.get(PP) || null
      }
      removeNodeFromMap(PP) {
        const JP = this.getId(PP);
        this.idNodeMap.delete(JP), PP.childNodes && PP.childNodes.forEach((PP => this.removeNodeFromMap(PP)))
      }
      has(PP) {
        return this.idNodeMap.has(PP)
      }
      hasNode(PP) {
        return this.nodeMetaMap.has(PP)
      }
      add(PP, JP) {
        const RP = JP.id;
        this.idNodeMap.set(RP, PP), this.nodeMetaMap.set(PP, JP)
      }
      replace(PP, JP) {
        const RP = this.hSP(PP);
        if (RP) {
          const PP = this.nodeMetaMap.get(RP);
          PP && this.nodeMetaMap.set(JP, PP)
        }
        this.idNodeMap.set(PP, JP)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ds(PP, JP) {
      switch (PP.RRNodeType) {
        case tf.Document:
          return {
            id: JP, type: PP.RRNodeType, childNodes: []
          };
        case tf.DocumentType: {
          const RP = PP;
          return {
            id: JP,
            type: PP.RRNodeType,
            name: RP.name,
            publicId: RP.publicId,
            systemId: RP.systemId
          }
        }
        case tf.Element:
          return {
            id: JP, type: PP.RRNodeType, tagName: PP.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case tf.Text:
        case tf.Comment:
          return {
            id: JP, type: PP.RRNodeType, textContent: PP.textContent || ""
          };
        case tf.CDATA:
          return {
            id: JP, type: PP.RRNodeType, textContent: ""
          }
      }
    }
    const Ks = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Bs = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Qs = {},
      Cs = {};

    function Ms(PP) {
      if (Qs[PP]) return Qs[PP];
      const JP = globalThis[PP],
        RP = JP.prototype,
        AP = PP in Ks ? Ks[PP] : void 0,
        fP = Boolean(AP && AP.every((PP => {
          var JP, AP;
          return Boolean(null == (AP = null == (JP = Object.getOwnPropertyDescriptor(RP, PP)) ? void 0 : JP.get) ? void 0 : AP.toString().includes("[native code]"))
        }))),
        sP = PP in Bs ? Bs[PP] : void 0,
        SP = Boolean(sP && sP.every((PP => {
          var JP;
          return "function" === typeof RP[PP] && (null == (JP = RP[PP]) ? void 0 : JP.toString().includes("[native code]"))
        })));
      if (fP && SP && !globalThis.Zone) return Qs[PP] = JP.prototype, JP.prototype;
      try {
        const AP = document.createElement("iframe");
        AP.style.display = "none", document.body.appendChild(AP);
        const fP = AP.contentWindow;
        if (!fP) return JP.prototype;
        const sP = fP[PP].prototype;
        if (!sP) return AP.remove(), RP;
        const SP = navigator.userAgent;
        return SP.includes("Safari") && !SP.includes("Chrome") ? (AP.classList.add("rr-block"), AP.setAttribute("__rrwebUntaintedMutationObserver", ""), Cs[PP] = () => AP.remove()) : AP.remove(), Qs[PP] = sP
      } catch {
        return RP
      }
    }
    const Us = {};

    function ts(PP, JP, RP) {
      var AP, fP;
      const sP = null == (AP = Us[PP]) ? void 0 : AP[RP];
      if (sP) return sP.call(JP);
      const SP = Ms(PP),
        GP = null == (fP = Object.getOwnPropertyDescriptor(SP, RP)) ? void 0 : fP.get;
      return GP ? ((Us[PP] || (Us[PP] = {}))[RP] = GP, GP.call(JP)) : JP[RP]
    }
    const bs = {};

    function Vs(PP, JP, RP) {
      const AP = `${PP}.${String(RP)}`;
      if (bs[AP]) return bs[AP].bind(JP);
      const fP = Ms(PP)[RP];
      return "function" !== typeof fP ? JP[RP] : (bs[AP] = fP, fP.bind(JP))
    }

    function Es() {
      return [Ms("MutationObserver").constructor, Cs.MutationObserver ?? (() => {})]
    }
    let us = Date.now;

    function PS(PP, JP, RP) {
      try {
        if (!(JP in PP)) return () => {};
        const AP = PP[JP],
          fP = RP(AP);
        return "function" === typeof fP && (fP.prototype = fP.prototype || {}, Object.defineProperties(fP, {
          __rrweb_original__: {
            enumerable: !1,
            value: AP
          }
        })), PP[JP] = fP, () => {
          PP[JP] = AP
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (us = () => (new Date).getTime());
    const JS = {
      ownerDocument: function(PP) {
        return ts("Node", PP, "ownerDocument")
      },
      childNodes: function(PP) {
        return ts("Node", PP, "childNodes")
      },
      parentNode: function(PP) {
        return ts("Node", PP, "parentNode")
      },
      parentElement: function(PP) {
        return ts("Node", PP, "parentElement")
      },
      textContent: function(PP) {
        return ts("Node", PP, "textContent")
      },
      firstChild: function(PP) {
        return ts("Node", PP, "firstChild")
      },
      lastChild: function(PP) {
        return ts("Node", PP, "lastChild")
      },
      nextSibling: function(PP) {
        return ts("Node", PP, "nextSibling")
      },
      previousSibling: function(PP) {
        return ts("Node", PP, "previousSibling")
      },
      contains: function(PP, JP) {
        return Vs("Node", PP, "contains")(JP)
      },
      getRootNode: function(PP) {
        return Vs("Node", PP, "getRootNode")()
      },
      host: function(PP) {
        return PP && "host" in PP ? ts("ShadowRoot", PP, "host") : null
      },
      styleSheets: function(PP) {
        return PP.styleSheets
      },
      shadowRoot: function(PP) {
        return PP && "shadowRoot" in PP ? ts("Element", PP, "shadowRoot") : null
      },
      querySelector: function(PP, JP) {
        return ts("Element", PP, "querySelector")(JP)
      },
      querySelectorAll: function(PP, JP) {
        return ts("Element", PP, "querySelectorAll")(JP)
      },
      nowTimestamp: us,
      mutationObserverCtor: Es,
      patch: PS
    };

    function RS(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const AP = {
        capture: !0,
        passive: !0
      };
      return RP.addEventListener(PP, JP, AP), () => RP.removeEventListener(PP, JP, AP)
    }
    const AS = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let fS = {
      map: {},
      getId: () => (console.error(AS), -1),
      hSP: () => (console.error(AS), null),
      removeNodeFromMap() {
        console.error(AS)
      },
      has: () => (console.error(AS), !1),
      reset() {
        console.error(AS)
      }
    };

    function sS(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        AP = null,
        fP = 0;
      return function() {
        for (var sP = arguments.length, SP = new Array(sP), GP = 0; GP < sP; GP++) SP[GP] = arguments[GP];
        const lP = Date.now();
        fP || !1 !== RP.leading || (fP = lP);
        const wP = JP - (lP - fP),
          IP = this;
        wP <= 0 || wP > JP ? (AP && (clearTimeout(AP), AP = null), fP = lP, PP.apply(IP, SP)) : AP || !1 === RP.trailing || (AP = setTimeout((() => {
          fP = !1 === RP.leading ? 0 : Date.now(), AP = null, PP.apply(IP, SP)
        }), wP))
      }
    }

    function SS(PP, JP, RP, AP) {
      let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const sP = fP.Object.getOwnPropertyDescriptor(PP, JP);
      return fP.Object.defineProperty(PP, JP, AP ? RP : {
        set(PP) {
          setTimeout((() => {
            RP.set.call(this, PP)
          }), 0), sP && sP.set && sP.set.call(this, PP)
        }
      }), () => SS(PP, JP, sP || {}, !0)
    }

    function GS(PP) {
      var JP, RP, AP, fP;
      const sP = PP.document;
      return {
        left: sP.scrollingElement ? sP.scrollingElement.scrollLeft : void 0 !== PP.pageXOffset ? PP.pageXOffset : sP.documentElement.scrollLeft || (null == sP ? void 0 : sP.body) && (null == (JP = JS.parentElement(sP.body)) ? void 0 : JP.scrollLeft) || (null == (RP = null == sP ? void 0 : sP.body) ? void 0 : RP.scrollLeft) || 0,
        top: sP.scrollingElement ? sP.scrollingElement.scrollTop : void 0 !== PP.pageYOffset ? PP.pageYOffset : (null == sP ? void 0 : sP.documentElement.scrollTop) || (null == sP ? void 0 : sP.body) && (null == (AP = JS.parentElement(sP.body)) ? void 0 : AP.scrollTop) || (null == (fP = null == sP ? void 0 : sP.body) ? void 0 : fP.scrollTop) || 0
      }
    }

    function lS() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function wS() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function IS(PP) {
      if (!PP) return null;
      return PP.nodeType === PP.ELEMENT_NODE ? PP : JS.parentElement(PP)
    }

    function gS(PP, JP, RP, AP) {
      if (!PP) return !1;
      const fP = IS(PP);
      if (!fP) return !1;
      try {
        if ("string" === typeof JP) {
          if (fP.classList.contains(JP)) return !0;
          if (AP && null !== fP.closest("." + JP)) return !0
        } else if (AJ(fP, JP, AP)) return !0
      } catch (sP) {}
      if (RP) {
        if (fP.matches(RP)) return !0;
        if (AP && null !== fP.closest(RP)) return !0
      }
      return !1
    }

    function jS(PP, JP) {
      return -1 !== JP.getId(PP)
    }

    function vS(PP, JP, RP) {
      return !("TITLE" !== PP.tagName || !RP.headTitleMutations) || -2 === JP.getId(PP)
    }

    function yS(PP, JP) {
      if (nP(PP)) return !1;
      const RP = JP.getId(PP);
      if (!JP.has(RP)) return !0;
      const AP = JS.parentNode(PP);
      return (!AP || AP.nodeType !== PP.DOCUMENT_NODE) && (!AP || yS(AP, JP))
    }

    function zS(PP) {
      return Boolean(PP.changedTouches)
    }

    function pS() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in PP && !PP.NodeList.prototype.forEach && (PP.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in PP && !PP.DOMTokenList.prototype.forEach && (PP.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function xS(PP) {
      const JP = {},
        RP = (PP, RP) => {
          const AP = {
            value: PP,
            parent: RP,
            children: []
          };
          return JP[PP.node.id] = AP, AP
        },
        AP = [];
      for (const fP of PP) {
        const {
          nextId: PP,
          parentId: sP
        } = fP;
        if (PP && PP in JP) {
          const sP = JP[PP];
          if (sP.parent) {
            const PP = sP.parent.children.indexOf(sP);
            sP.parent.children.splice(PP, 0, RP(fP, sP.parent))
          } else {
            const PP = AP.indexOf(sP);
            AP.splice(PP, 0, RP(fP, null))
          }
        } else if (sP in JP) {
          const PP = JP[sP];
          PP.children.push(RP(fP, PP))
        } else AP.push(RP(fP, null))
      }
      return AP
    }

    function LS(PP, JP) {
      JP(PP.value);
      for (let RP = PP.children.length - 1; RP >= 0; RP--) LS(PP.children[RP], JP)
    }

    function HS(PP, JP) {
      return Boolean("IFRAME" === PP.nodeName && JP.getMeta(PP))
    }

    function ZS(PP, JP) {
      return Boolean("LINK" === PP.nodeName && PP.nodeType === PP.ELEMENT_NODE && PP.getAttribute && "stylesheet" === PP.getAttribute("rel") && JP.getMeta(PP))
    }

    function nS(PP, JP) {
      var RP, AP;
      const fP = null == (AP = null == (RP = PP.ownerDocument) ? void 0 : RP.defaultView) ? void 0 : AP.frameElement;
      if (!fP || fP === JP) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const sP = fP.getBoundingClientRect(),
        SP = nS(fP, JP),
        GP = sP.height / fP.clientHeight;
      return {
        x: sP.x * SP.relativeScale + SP.x,
        y: sP.y * SP.relativeScale + SP.y,
        relativeScale: GP,
        absoluteScale: SP.absoluteScale * GP
      }
    }

    function DS(PP) {
      return !!PP && (PP instanceof As && "shadowRoot" in PP ? Boolean(PP.shadowRoot) : Boolean(JS.shadowRoot(PP)))
    }

    function TS(PP, JP) {
      const RP = null == PP ? void 0 : PP[JP[0]];
      return RP ? 1 === JP.length ? RP : TS(RP.cssRules, JP.slice(1)) : null
    }

    function hS(PP) {
      const JP = [...PP],
        RP = JP.pop();
      return {
        positions: JP,
        index: RP
      }
    }

    function aS(PP) {
      const JP = new Set,
        RP = [];
      for (let AP = PP.length; AP--;) {
        const fP = PP[AP];
        JP.has(fP.id) || (RP.push(fP), JP.add(fP.id))
      }
      return RP
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (fS = new Proxy(fS, {
      get: (PP, JP, RP) => ("map" === JP && console.error(AS), Reflect.get(PP, JP, RP))
    }));
    class YS {
      constructor() {
        sP(this, "id", 1), sP(this, "styleIDMap", new WeakMap), sP(this, "idStyleMap", new Map)
      }
      getId(PP) {
        return this.styleIDMap.get(PP) ?? -1
      }
      has(PP) {
        return this.styleIDMap.has(PP)
      }
      add(PP, JP) {
        if (this.has(PP)) return this.getId(PP);
        let RP;
        return RP = void 0 === JP ? this.id++ : JP, this.styleIDMap.set(PP, RP), this.idStyleMap.set(RP, PP), RP
      }
      getStyle(PP) {
        return this.idStyleMap.get(PP) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function iS(PP) {
      var JP;
      let RP = null;
      return "getRootNode" in PP && (null == (JP = JS.getRootNode(PP)) ? void 0 : JP.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && JS.host(JS.getRootNode(PP)) && (RP = JS.host(JS.getRootNode(PP))), RP
    }

    function WS(PP) {
      let JP, RP = PP;
      for (; JP = iS(RP);) RP = JP;
      return RP
    }

    function mS(PP) {
      const JP = JS.ownerDocument(PP);
      if (!JP) return !1;
      const RP = WS(PP);
      return JS.contains(JP, RP)
    }

    function OS(PP) {
      const JP = JS.ownerDocument(PP);
      return !!JP && (JS.contains(JP, PP) || mS(PP))
    }
    Symbol.toStringTag;
    var rS = (PP => (PP[PP.DomContentLoaded = 0] = "DomContentLoaded", PP[PP.Load = 1] = "Load", PP[PP.FullSnapshot = 2] = "FullSnapshot", PP[PP.IncrementalSnapshot = 3] = "IncrementalSnapshot", PP[PP.Meta = 4] = "Meta", PP[PP.Custom = 5] = "Custom", PP[PP.Plugin = 6] = "Plugin", PP[PP.Asset = 7] = "Asset", PP))(rS || {}),
      XS = (PP => (PP[PP.Mutation = 0] = "Mutation", PP[PP.MouseMove = 1] = "MouseMove", PP[PP.MouseInteraction = 2] = "MouseInteraction", PP[PP.Scroll = 3] = "Scroll", PP[PP.ViewportResize = 4] = "ViewportResize", PP[PP.Input = 5] = "Input", PP[PP.TouchMove = 6] = "TouchMove", PP[PP.MediaInteraction = 7] = "MediaInteraction", PP[PP.StyleSheetRule = 8] = "StyleSheetRule", PP[PP.CanvasMutation = 9] = "CanvasMutation", PP[PP.Font = 10] = "Font", PP[PP.Log = 11] = "Log", PP[PP.Drag = 12] = "Drag", PP[PP.StyleDeclaration = 13] = "StyleDeclaration", PP[PP.Selection = 14] = "Selection", PP[PP.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", PP[PP.CustomElement = 16] = "CustomElement", PP))(XS || {}),
      oS = (PP => (PP[PP.MouseUp = 0] = "MouseUp", PP[PP.MouseDown = 1] = "MouseDown", PP[PP.Click = 2] = "Click", PP[PP.ContextMenu = 3] = "ContextMenu", PP[PP.DblClick = 4] = "DblClick", PP[PP.Focus = 5] = "Focus", PP[PP.Blur = 6] = "Blur", PP[PP.TouchStart = 7] = "TouchStart", PP[PP.TouchMove_Departed = 8] = "TouchMove_Departed", PP[PP.TouchEnd = 9] = "TouchEnd", PP[PP.TouchCancel = 10] = "TouchCancel", PP))(oS || {}),
      NS = (PP => (PP[PP.Mouse = 0] = "Mouse", PP[PP.Pen = 1] = "Pen", PP[PP.Touch = 2] = "Touch", PP))(NS || {}),
      cS = (PP => (PP[PP["2D"] = 0] = "2D", PP[PP.WebGL = 1] = "WebGL", PP[PP.WebGL2 = 2] = "WebGL2", PP))(cS || {}),
      FS = (PP => (PP[PP.Play = 0] = "Play", PP[PP.Pause = 1] = "Pause", PP[PP.Seeked = 2] = "Seeked", PP[PP.VolumeChange = 3] = "VolumeChange", PP[PP.RateChange = 4] = "RateChange", PP))(FS || {}),
      kS = (PP => (PP.Start = "start", PP.Pause = "pause", PP.Resume = "resume", PP.Resize = "resize", PP.Finish = "finish", PP.FullsnapshotRebuilded = "fullsnapshot-rebuilded", PP.LoadStylesheetStart = "load-stylesheet-start", PP.LoadStylesheetEnd = "load-stylesheet-end", PP.SkipStart = "skip-start", PP.SkipEnd = "skip-end", PP.MouseInteraction = "mouse-interaction", PP.EventCast = "event-cast", PP.CustomEvent = "custom-event", PP.Flush = "flush", PP.StateChange = "state-change", PP.PlayBack = "play-back", PP.Destroy = "destroy", PP))(kS || {}),
      qS = (PP => (PP[PP.Document = 0] = "Document", PP[PP.DocumentType = 1] = "DocumentType", PP[PP.Element = 2] = "Element", PP[PP.Text = 3] = "Text", PP[PP.CDATA = 4] = "CDATA", PP[PP.Comment = 5] = "Comment", PP))(qS || {});
    const eS = (PP, JP) => `${PP}@${JP}`;
    class dS {
      constructor() {
        sP(this, "frozen", !1), sP(this, "locked", !1), sP(this, "texts", []), sP(this, "attributes", []), sP(this, "attributeMap", new WeakMap), sP(this, "removes", []), sP(this, "mapRemoves", []), sP(this, "movedMap", {}), sP(this, "addedSet", new Set), sP(this, "movedSet", new Set), sP(this, "droppedSet", new Set), sP(this, "removesSubTreeCache", new Set), sP(this, "mutationCb"), sP(this, "blockClass"), sP(this, "blockSelector"), sP(this, "maskTextClass"), sP(this, "maskTextSelector"), sP(this, "inlineStylesheet"), sP(this, "maskInputOptions"), sP(this, "maskTextFn"), sP(this, "maskInputFn"), sP(this, "keepIframeSrcFn"), sP(this, "recordCanvas"), sP(this, "inlineImages"), sP(this, "slimDOMOptions"), sP(this, "dataURLOptions"), sP(this, "doc"), sP(this, "mirror"), sP(this, "iframeManager"), sP(this, "stylesheetManager"), sP(this, "shadowDomManager"), sP(this, "canvasManager"), sP(this, "processedNodeManager"), sP(this, "unattachedDoc"), sP(this, "processMutations", (PP => {
          PP.forEach(this.processMutation), this.emit()
        })), sP(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const PP = [],
            JP = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const gP of this.movedSet) {
            const PP = JS.parentNode(gP);
            this.removesSubTreeCache.has(PP) && !this.movedSet.has(PP) || this.addedSet.add(gP)
          }
          let RP = null,
            AP = null,
            fP = -1,
            sP = null,
            SP = !1;
          const GP = new Set,
            lP = this.addedSet.values();
          let wP = lP.next();
          for (; this.addedSet.size;) {
            if (null !== RP && this.addedSet.has(JS.previousSibling(RP))) sP = RP, RP = JS.previousSibling(RP);
            else {
              for (this.addedSet.has(wP.value) || (wP = lP.next()), RP = wP.value; AP = JS.parentNode(RP), this.addedSet.has(AP);) RP = AP;
              if (GP.has(AP)) AP = null;
              else if (AP) {
                if (OS(AP) ? (SP = BS(this.droppedSet, AP) || this.removesSubTreeCache.has(AP), SP && BS(this.movedSet, RP) && (SP = !1)) : SP = !0, this.addedSet.has(JS.lastChild(AP))) RP = JS.lastChild(AP), sP = null;
                else
                  for (; sP = JS.nextSibling(RP), this.addedSet.has(sP);) RP = sP;
                if (fP = nP(AP) ? this.mirror.getId(iS(RP)) : this.mirror.getId(AP), -1 === fP && AP.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const PP = JS.host(AP);
                  fP = this.mirror.getId(PP)
                }
              }
            }
            if (this.addedSet.delete(RP), !AP || -1 === fP) {
              GP.add(RP);
              continue
            }
            if (SP) {
              this.droppedSet.add(RP);
              continue
            }
            let IP = !1;
            if (RP.nodeType === Node.TEXT_NODE) {
              const PP = AP.tagName;
              if ("TEXTAREA" === PP) continue;
              "STYLE" === PP && JP.has(fP) && (IP = !0)
            }
            let gP = sP ? this.mirror.getId(sP) : null;
            for (; - 2 === gP;) sP = sP && JS.nextSibling(sP), gP = sP && this.mirror.getId(sP);
            if (-1 === gP) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", sP), RP = null;
              continue
            }
            const jP = lJ(RP, {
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
              onSerialize: PP => {
                HS(PP, this.mirror) && this.iframeManager.addIframe(PP), ZS(PP, this.mirror) && this.stylesheetManager.trackLinkElement(PP), DS(RP) && this.shadowDomManager.addShadowRoot(JS.shadowRoot(RP), this.doc)
              },
              onIframeLoad: (PP, JP) => {
                this.iframeManager.attachIframe(PP, JP), this.shadowDomManager.observeAttachShadow(PP)
              },
              onStylesheetLoad: (PP, JP) => {
                this.stylesheetManager.attachLinkElement(PP, JP)
              },
              cssCaptured: IP
            });
            jP && (PP.push({
              parentId: fP,
              nextId: gP,
              node: jP
            }), JP.add(jP.id))
          }
          const IP = {
            texts: this.texts.map((PP => {
              const JP = PP.node,
                RP = JS.parentNode(JP);
              return RP && "TEXTAREA" === RP.tagName && this.genTextAreaValueMutation(RP), {
                id: this.mirror.getId(JP),
                value: PP.value
              }
            })).filter((PP => !JP.has(PP.id))).filter((PP => this.mirror.has(PP.id))),
            attributes: this.attributes.map((PP => {
              const {
                attributes: JP
              } = PP;
              if ("string" === typeof JP.style) {
                const RP = JSON.stringify(PP.styleDiff),
                  AP = JSON.stringify(PP._unchangedStyles);
                RP.length < JP.style.length && (RP + AP).split("var(").length === JP.style.split("var(").length && (JP.style = PP.styleDiff)
              }
              return {
                id: this.mirror.getId(PP.node),
                attributes: JP
              }
            })).filter((PP => !JP.has(PP.id))).filter((PP => this.mirror.has(PP.id))),
            removes: this.removes,
            adds: PP
          };
          (IP.texts.length || IP.attributes.length || IP.removes.length || IP.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(IP))
        })), sP(this, "genTextAreaValueMutation", (PP => {
          let JP = this.attributeMap.get(PP);
          JP || (JP = {
            node: PP,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(JP), this.attributeMap.set(PP, JP));
          const RP = Array.from(JS.childNodes(PP), (PP => JS.textContent(PP) || "")).join("");
          JP.attributes.value = iP({
            element: PP,
            maskInputOptions: this.maskInputOptions,
            tagName: PP.tagName,
            type: OP(PP),
            value: RP,
            maskInputFn: this.maskInputFn
          })
        })), sP(this, "processMutation", (PP => {
          if (!vS(PP.target, this.mirror, this.slimDOMOptions)) switch (PP.type) {
            case "characterData": {
              const JP = JS.textContent(PP.target);
              gS(PP.target, this.blockClass, this.blockSelector, !1) || JP === PP.oldValue || this.texts.push({
                value: fJ(PP.target, this.maskTextClass, this.maskTextSelector, !0) && JP ? this.maskTextFn ? this.maskTextFn(JP, IS(PP.target)) : JP.replace(/[\S]/g, "*") : JP,
                node: PP.target
              });
              break
            }
            case "attributes": {
              const RP = PP.target,
                AP = WP(RP.tagName);
              let fP = PP.attributeName,
                sP = PP.target.getAttribute(fP);
              if ("value" === fP) {
                const PP = OP(RP);
                sP = iP({
                  element: RP,
                  maskInputOptions: this.maskInputOptions,
                  tagName: RP.tagName,
                  type: PP,
                  value: sP,
                  maskInputFn: this.maskInputFn
                })
              }
              if (gS(PP.target, this.blockClass, this.blockSelector, !1) || sP === PP.oldValue) return;
              let SP = this.attributeMap.get(PP.target);
              if ("iframe" === AP && "src" === fP && !this.keepIframeSrcFn(sP)) {
                if (RP.contentDocument) return;
                fP = "rr_src"
              }
              if (SP || (SP = {
                  node: PP.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(SP), this.attributeMap.set(PP.target, SP)), "type" === fP && "input" === AP && "password" === (PP.oldValue || "").toLowerCase() && RP.setAttribute("data-rr-is-password", "true"), !RJ(AP, fP))
                if (SP.attributes[fP] = JJ(this.doc, AP, WP(fP), sP), "style" === fP) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (JP) {
                    this.unattachedDoc = this.doc
                  }
                  const AP = this.unattachedDoc.createElement("span");
                  PP.oldValue && AP.setAttribute("style", PP.oldValue);
                  for (const PP of Array.from(RP.style)) {
                    const JP = RP.style.getPropertyValue(PP),
                      fP = RP.style.getPropertyPriority(PP);
                    JP !== AP.style.getPropertyValue(PP) || fP !== AP.style.getPropertyPriority(PP) ? SP.styleDiff[PP] = "" === fP ? JP : [JP, fP] : SP._unchangedStyles[PP] = [JP, fP]
                  }
                  for (const PP of Array.from(AP.style)) "" === RP.style.getPropertyValue(PP) && (SP.styleDiff[PP] = !1)
                } else "open" === fP && "DIALOG" === RP.tagName && (RP.matches("dialog:modal") ? SP.attributes.rr_open_mode = "modal" : SP.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (gS(PP.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === PP.target.tagName) return void this.genTextAreaValueMutation(PP.target);
              PP.addedNodes.forEach((JP => this.genAdds(JP, PP.target))), PP.removedNodes.forEach((JP => {
                const RP = this.mirror.getId(JP),
                  AP = nP(PP.target) ? this.mirror.getId(JS.host(PP.target)) : this.mirror.getId(PP.target);
                gS(PP.target, this.blockClass, this.blockSelector, !1) || vS(JP, this.mirror, this.slimDOMOptions) || !jS(JP, this.mirror) || (this.addedSet.has(JP) ? (KS(this.addedSet, JP), this.droppedSet.add(JP)) : this.addedSet.has(PP.target) && -1 === RP || yS(PP.target, this.mirror) || (this.movedSet.has(JP) && this.movedMap[eS(RP, AP)] ? KS(this.movedSet, JP) : (this.removes.push({
                  parentId: AP,
                  id: RP,
                  isShadow: !(!nP(PP.target) || !DP(PP.target)) || void 0
                }), function(PP, JP) {
                  const RP = [PP];
                  for (; RP.length;) {
                    const PP = RP.pop();
                    JP.has(PP) || (JP.add(PP), JS.childNodes(PP).forEach((PP => RP.push(PP))))
                  }
                }(JP, this.removesSubTreeCache))), this.mapRemoves.push(JP))
              }))
          }
        })), sP(this, "genAdds", ((PP, JP) => {
          if (!this.processedNodeManager.inOtherBuffer(PP, this) && !this.addedSet.has(PP) && !this.movedSet.has(PP)) {
            if (this.mirror.hasNode(PP)) {
              if (vS(PP, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(PP);
              let RP = null;
              JP && this.mirror.hasNode(JP) && (RP = this.mirror.getId(JP)), RP && -1 !== RP && (this.movedMap[eS(this.mirror.getId(PP), RP)] = !0)
            } else this.addedSet.add(PP), this.droppedSet.delete(PP);
            gS(PP, this.blockClass, this.blockSelector, !1) || (JS.childNodes(PP).forEach((PP => this.genAdds(PP))), DS(PP) && JS.childNodes(JS.shadowRoot(PP)).forEach((JP => {
              this.processedNodeManager.add(JP, this), this.genAdds(JP, PP)
            })))
          }
        }))
      }
      init(PP) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JP => {
          this[JP] = PP[JP]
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

    function KS(PP, JP) {
      PP.delete(JP), JS.childNodes(JP).forEach((JP => KS(PP, JP)))
    }

    function BS(PP, JP) {
      return 0 !== PP.size && QS(PP, JP)
    }

    function QS(PP, JP) {
      if (PP.has(JP)) return !0;
      const RP = JS.parentNode(JP);
      return !!RP && QS(PP, RP)
    }
    let CS;
    const MS = PP => {
        if (!CS) return PP;
        return function() {
          try {
            return PP(...arguments)
          } catch (JP) {
            if (CS && !0 === CS(JP)) return;
            throw JP
          }
        }
      },
      US = [];

    function tS(PP) {
      try {
        if ("composedPath" in PP) {
          const JP = PP.composedPath();
          if (JP.length) return JP[0]
        } else if ("path" in PP && PP.path.length) return PP.path[0]
      } catch {}
      return PP && PP.target
    }

    function bS(PP, JP) {
      const RP = new dS;
      US.push(RP), RP.init(PP);
      const [AP, fP] = Es(), sP = new AP(MS(RP.processMutations.bind(RP)));
      return sP.observe(JP, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [sP, fP]
    }

    function VS(PP) {
      let {
        mouseInteractionCb: JP,
        doc: RP,
        mirror: AP,
        blockClass: fP,
        blockSelector: sP,
        sampling: SP
      } = PP;
      if (!1 === SP.mouseInteraction) return () => {};
      const GP = !0 === SP.mouseInteraction || void 0 === SP.mouseInteraction ? {} : SP.mouseInteraction,
        lP = [];
      let wP = null;
      return Object.keys(oS).filter((PP => Number.isNaN(Number(PP)) && !PP.endsWith("_Departed") && !1 !== GP[PP])).forEach((PP => {
        let SP = WP(PP);
        const GP = (PP => RP => {
          const SP = tS(RP);
          if (gS(SP, fP, sP, !0)) return;
          let GP = null,
            lP = PP;
          if ("pointerType" in RP) {
            switch (RP.pointerType) {
              case "mouse":
                GP = NS.Mouse;
                break;
              case "touch":
                GP = NS.Touch;
                break;
              case "pen":
                GP = NS.Pen
            }
            GP === NS.Touch ? oS[PP] === oS.MouseDown ? lP = "TouchStart" : oS[PP] === oS.MouseUp && (lP = "TouchEnd") : NS.Pen
          } else zS(RP) && (GP = NS.Touch);
          null !== GP ? (wP = GP, (lP.startsWith("Touch") && GP === NS.Touch || lP.startsWith("Mouse") && GP === NS.Mouse) && (GP = null)) : oS[PP] === oS.Click && (GP = wP, wP = null);
          const IP = zS(RP) ? RP.changedTouches[0] : RP;
          if (!IP) return;
          const gP = AP.getId(SP),
            {
              clientX: jP,
              clientY: vP
            } = IP;
          MS(JP)({
            type: oS[lP],
            id: gP,
            x: jP,
            y: vP,
            ...null !== GP && {
              pointerType: GP
            }
          })
        })(PP);
        if (window.PointerEvent) switch (oS[PP]) {
          case oS.MouseDown:
          case oS.MouseUp:
            SP = SP.replace("mouse", "pointer");
            break;
          case oS.TouchStart:
          case oS.TouchEnd:
            return
        }
        lP.push(RS(SP, GP, RP))
      })), MS((() => {
        lP.forEach((PP => PP()))
      }))
    }

    function ES(PP) {
      let {
        scrollCb: JP,
        doc: RP,
        mirror: AP,
        blockClass: fP,
        blockSelector: sP,
        sampling: SP
      } = PP;
      const GP = MS(sS(MS((PP => {
        const SP = tS(PP);
        if (!SP || gS(SP, fP, sP, !0)) return;
        const GP = AP.getId(SP);
        if (SP === RP && RP.defaultView) {
          const PP = GS(RP.defaultView);
          JP({
            id: GP,
            x: PP.left,
            y: PP.top
          })
        } else JP({
          id: GP,
          x: SP.scrollLeft,
          y: SP.scrollTop
        })
      })), SP.scroll || 100));
      return RS("scroll", GP, RP)
    }
    const uS = ["INPUT", "TEXTAREA", "SELECT"],
      PG = new WeakMap;

    function JG(PP) {
      return function PP(JP, RP) {
        if (sG("CSSGroupingRule") && JP.parentRule instanceof CSSGroupingRule || sG("CSSMediaRule") && JP.parentRule instanceof CSSMediaRule || sG("CSSSupportsRule") && JP.parentRule instanceof CSSSupportsRule || sG("CSSConditionRule") && JP.parentRule instanceof CSSConditionRule) {
          const AP = Array.from(JP.parentRule.cssRules).indexOf(JP);
          return RP.unshift(AP), PP(JP.parentRule, RP)
        }
        if (JP.parentStyleSheet) {
          const PP = Array.from(JP.parentStyleSheet.cssRules).indexOf(JP);
          RP.unshift(PP)
        }
        return RP
      }(PP, [])
    }

    function RG(PP, JP, RP) {
      let AP, fP;
      return PP ? (PP.ownerNode ? AP = JP.getId(PP.ownerNode) : fP = RP.getId(PP), {
        styleId: fP,
        id: AP
      }) : {}
    }

    function AG(PP, JP) {
      let {
        mirror: RP,
        stylesheetManager: AP
      } = PP;
      var fP, sP, SP;
      let GP = null;
      GP = "#document" === JP.nodeName ? RP.getId(JP) : RP.getId(JS.host(JP));
      const lP = "#document" === JP.nodeName ? null == (fP = JP.defaultView) ? void 0 : fP.Document : null == (SP = null == (sP = JP.ownerDocument) ? void 0 : sP.defaultView) ? void 0 : SP.ShadowRoot,
        wP = (null == lP ? void 0 : lP.prototype) ? Object.getOwnPropertyDescriptor(null == lP ? void 0 : lP.prototype, "adoptedStyleSheets") : void 0;
      return null !== GP && -1 !== GP && lP && wP ? (Object.defineProperty(JP, "adoptedStyleSheets", {
        configurable: wP.configurable,
        enumerable: wP.enumerable,
        get() {
          var PP;
          return null == (PP = wP.get) ? void 0 : PP.call(this)
        },
        set(PP) {
          var JP;
          const RP = null == (JP = wP.set) ? void 0 : JP.call(this, PP);
          if (null !== GP && -1 !== GP) try {
            AP.adoptStyleSheets(PP, GP)
          } catch (fP) {}
          return RP
        }
      }), MS((() => {
        Object.defineProperty(JP, "adoptedStyleSheets", {
          configurable: wP.configurable,
          enumerable: wP.enumerable,
          get: wP.get,
          set: wP.set
        })
      }))) : () => {}
    }

    function fG(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const RP = PP.doc.defaultView;
      if (!RP) return () => {};
      let AP;
      ! function(PP, JP) {
        const {
          mutationCb: RP,
          mousemoveCb: AP,
          mouseInteractionCb: fP,
          scrollCb: sP,
          viewportResizeCb: SP,
          inputCb: GP,
          mediaInteractionCb: lP,
          styleSheetRuleCb: wP,
          styleDeclarationCb: IP,
          canvasMutationCb: gP,
          fontCb: jP,
          selectionCb: vP,
          customElementCb: yP
        } = PP;
        PP.mutationCb = function() {
          JP.mutation && JP.mutation(...arguments), RP(...arguments)
        }, PP.mousemoveCb = function() {
          JP.mousemove && JP.mousemove(...arguments), AP(...arguments)
        }, PP.mouseInteractionCb = function() {
          JP.mouseInteraction && JP.mouseInteraction(...arguments), fP(...arguments)
        }, PP.scrollCb = function() {
          JP.scroll && JP.scroll(...arguments), sP(...arguments)
        }, PP.viewportResizeCb = function() {
          JP.viewportResize && JP.viewportResize(...arguments), SP(...arguments)
        }, PP.inputCb = function() {
          JP.input && JP.input(...arguments), GP(...arguments)
        }, PP.mediaInteractionCb = function() {
          JP.mediaInteaction && JP.mediaInteaction(...arguments), lP(...arguments)
        }, PP.styleSheetRuleCb = function() {
          JP.styleSheetRule && JP.styleSheetRule(...arguments), wP(...arguments)
        }, PP.styleDeclarationCb = function() {
          JP.styleDeclaration && JP.styleDeclaration(...arguments), IP(...arguments)
        }, PP.canvasMutationCb = function() {
          JP.canvasMutation && JP.canvasMutation(...arguments), gP(...arguments)
        }, PP.fontCb = function() {
          JP.font && JP.font(...arguments), jP(...arguments)
        }, PP.selectionCb = function() {
          JP.selection && JP.selection(...arguments), vP(...arguments)
        }, PP.customElementCb = function() {
          JP.customElement && JP.customElement(...arguments), yP(...arguments)
        }
      }(PP, JP);
      let fP = () => {};
      PP.recordDOM && ([AP, fP] = bS(PP, PP.doc));
      const sP = function(PP) {
          let {
            mousemoveCb: JP,
            sampling: RP,
            doc: AP,
            mirror: fP
          } = PP;
          if (!1 === RP.mousemove) return () => {};
          const sP = "number" === typeof RP.mousemove ? RP.mousemove : 50,
            SP = "number" === typeof RP.mousemoveCallback ? RP.mousemoveCallback : 500;
          let GP, lP = [];
          const wP = sS(MS((PP => {
              const RP = Date.now() - GP;
              JP(lP.map((PP => (PP.timeOffset -= RP, PP))), PP), lP = [], GP = null
            })), SP),
            IP = MS(sS(MS((PP => {
              const JP = tS(PP),
                {
                  clientX: RP,
                  clientY: AP
                } = zS(PP) ? PP.changedTouches[0] : PP;
              GP || (GP = us()), lP.push({
                x: RP,
                y: AP,
                id: fP.getId(JP),
                timeOffset: us() - GP
              }), wP("undefined" !== typeof DragEvent && PP instanceof DragEvent ? XS.Drag : PP instanceof MouseEvent ? XS.MouseMove : XS.TouchMove)
            })), sP, {
              trailing: !1
            })),
            gP = [RS("mousemove", IP, AP), RS("touchmove", IP, AP), RS("drag", IP, AP)];
          return MS((() => {
            gP.forEach((PP => PP()))
          }))
        }(PP),
        SP = VS(PP),
        GP = ES(PP),
        lP = function(PP, JP) {
          let {
            viewportResizeCb: RP
          } = PP, {
            win: AP
          } = JP, fP = -1, sP = -1;
          return RS("resize", MS(sS(MS((() => {
            const PP = lS(),
              JP = wS();
            fP === PP && sP === JP || (RP({
              width: Number(JP),
              height: Number(PP)
            }), fP = PP, sP = JP)
          })), 200)), AP)
        }(PP, {
          win: RP
        }),
        wP = function(PP) {
          let {
            inputCb: JP,
            doc: RP,
            mirror: AP,
            blockClass: fP,
            blockSelector: sP,
            ignoreClass: SP,
            ignoreSelector: GP,
            maskInputOptions: lP,
            maskInputFn: wP,
            sampling: IP,
            userTriggeredOnInput: gP
          } = PP;

          function jP(PP) {
            let JP = tS(PP);
            const AP = PP.isTrusted,
              IP = JP && JP.tagName;
            if (JP && "OPTION" === IP && (JP = JS.parentElement(JP)), !JP || !IP || uS.indexOf(IP) < 0 || gS(JP, fP, sP, !0)) return;
            if (JP.classList.contains(SP) || GP && JP.matches(GP)) return;
            let jP = JP.value,
              yP = !1;
            const zP = OP(JP) || "";
            "radio" === zP || "checkbox" === zP ? yP = JP.checked : (lP[IP.toLowerCase()] || lP[zP]) && (jP = iP({
              element: JP,
              maskInputOptions: lP,
              tagName: IP,
              type: zP,
              value: jP,
              maskInputFn: wP
            })), vP(JP, gP ? {
              text: jP,
              isChecked: yP,
              userTriggered: AP
            } : {
              text: jP,
              isChecked: yP
            });
            const pP = JP.name;
            "radio" === zP && pP && yP && RP.querySelectorAll(`input[type="radio"][name="${pP}"]`).forEach((PP => {
              if (PP !== JP) {
                const JP = PP.value;
                vP(PP, gP ? {
                  text: JP,
                  isChecked: !yP,
                  userTriggered: !1
                } : {
                  text: JP,
                  isChecked: !yP
                })
              }
            }))
          }

          function vP(PP, RP) {
            const fP = PG.get(PP);
            if (!fP || fP.text !== RP.text || fP.isChecked !== RP.isChecked) {
              PG.set(PP, RP);
              const fP = AP.getId(PP);
              MS(JP)({
                ...RP,
                id: fP
              })
            }
          }
          const yP = ("last" === IP.input ? ["change"] : ["input", "change"]).map((PP => RS(PP, MS(jP), RP))),
            zP = RP.defaultView;
          if (!zP) return () => {
            yP.forEach((PP => PP()))
          };
          const pP = zP.Object.getOwnPropertyDescriptor(zP.HTMLInputElement.prototype, "value"),
            xP = [
              [zP.HTMLInputElement.prototype, "value"],
              [zP.HTMLInputElement.prototype, "checked"],
              [zP.HTMLSelectElement.prototype, "value"],
              [zP.HTMLTextAreaElement.prototype, "value"],
              [zP.HTMLSelectElement.prototype, "selectedIndex"],
              [zP.HTMLOptionElement.prototype, "selected"]
            ];
          return pP && pP.set && yP.push(...xP.map((PP => SS(PP[0], PP[1], {
            set() {
              MS(jP)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, zP)))), MS((() => {
            yP.forEach((PP => PP()))
          }))
        }(PP),
        IP = function(PP) {
          let {
            mediaInteractionCb: JP,
            blockClass: RP,
            blockSelector: AP,
            mirror: fP,
            sampling: sP,
            doc: SP
          } = PP;
          const GP = MS((PP => sS(MS((sP => {
              const SP = tS(sP);
              if (!SP || gS(SP, RP, AP, !0)) return;
              const {
                currentTime: GP,
                volume: lP,
                muted: wP,
                playbackRate: IP,
                loop: gP
              } = SP;
              JP({
                type: PP,
                id: fP.getId(SP),
                currentTime: GP,
                volume: lP,
                muted: wP,
                playbackRate: IP,
                loop: gP
              })
            })), sP.media || 500))),
            lP = [RS("play", GP(FS.Play), SP), RS("pause", GP(FS.Pause), SP), RS("seeked", GP(FS.Seeked), SP), RS("volumechange", GP(FS.VolumeChange), SP), RS("ratechange", GP(FS.RateChange), SP)];
          return MS((() => {
            lP.forEach((PP => PP()))
          }))
        }(PP);
      let gP = () => {},
        jP = () => {},
        vP = () => {},
        yP = () => {};
      PP.recordDOM && (gP = function(PP, JP) {
        let {
          styleSheetRuleCb: RP,
          mirror: AP,
          stylesheetManager: fP
        } = PP, {
          win: sP
        } = JP;
        if (!sP.CSSStyleSheet || !sP.CSSStyleSheet.prototype) return () => {};
        const SP = sP.CSSStyleSheet.prototype.insertRule;
        sP.CSSStyleSheet.prototype.insertRule = new Proxy(SP, {
          apply: MS(((PP, JP, sP) => {
            const [SP, GP] = sP, {
              id: lP,
              styleId: wP
            } = RG(JP, AP, fP.styleMirror);
            return (lP && -1 !== lP || wP && -1 !== wP) && RP({
              id: lP,
              styleId: wP,
              adds: [{
                rule: SP,
                index: GP
              }]
            }), PP.apply(JP, sP)
          }))
        }), sP.CSSStyleSheet.prototype.addRule = function(PP, JP) {
          let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const AP = `${PP} { ${JP} }`;
          return sP.CSSStyleSheet.prototype.insertRule.apply(this, [AP, RP])
        };
        const GP = sP.CSSStyleSheet.prototype.deleteRule;
        let lP, wP;
        sP.CSSStyleSheet.prototype.deleteRule = new Proxy(GP, {
          apply: MS(((PP, JP, sP) => {
            const [SP] = sP, {
              id: GP,
              styleId: lP
            } = RG(JP, AP, fP.styleMirror);
            return (GP && -1 !== GP || lP && -1 !== lP) && RP({
              id: GP,
              styleId: lP,
              removes: [{
                index: SP
              }]
            }), PP.apply(JP, sP)
          }))
        }), sP.CSSStyleSheet.prototype.removeRule = function(PP) {
          return sP.CSSStyleSheet.prototype.deleteRule.apply(this, [PP])
        }, sP.CSSStyleSheet.prototype.replace && (lP = sP.CSSStyleSheet.prototype.replace, sP.CSSStyleSheet.prototype.replace = new Proxy(lP, {
          apply: MS(((PP, JP, sP) => {
            const [SP] = sP, {
              id: GP,
              styleId: lP
            } = RG(JP, AP, fP.styleMirror);
            return (GP && -1 !== GP || lP && -1 !== lP) && RP({
              id: GP,
              styleId: lP,
              replace: SP
            }), PP.apply(JP, sP)
          }))
        })), sP.CSSStyleSheet.prototype.replaceSync && (wP = sP.CSSStyleSheet.prototype.replaceSync, sP.CSSStyleSheet.prototype.replaceSync = new Proxy(wP, {
          apply: MS(((PP, JP, sP) => {
            const [SP] = sP, {
              id: GP,
              styleId: lP
            } = RG(JP, AP, fP.styleMirror);
            return (GP && -1 !== GP || lP && -1 !== lP) && RP({
              id: GP,
              styleId: lP,
              replaceSync: SP
            }), PP.apply(JP, sP)
          }))
        }));
        const IP = {};
        SG("CSSGroupingRule") ? IP.CSSGroupingRule = sP.CSSGroupingRule : (SG("CSSMediaRule") && (IP.CSSMediaRule = sP.CSSMediaRule), SG("CSSConditionRule") && (IP.CSSConditionRule = sP.CSSConditionRule), SG("CSSSupportsRule") && (IP.CSSSupportsRule = sP.CSSSupportsRule));
        const gP = {};
        return Object.entries(IP).forEach((PP => {
          let [JP, sP] = PP;
          gP[JP] = {
            insertRule: sP.prototype.insertRule,
            deleteRule: sP.prototype.deleteRule
          }, sP.prototype.insertRule = new Proxy(gP[JP].insertRule, {
            apply: MS(((PP, JP, sP) => {
              const [SP, GP] = sP, {
                id: lP,
                styleId: wP
              } = RG(JP.parentStyleSheet, AP, fP.styleMirror);
              return (lP && -1 !== lP || wP && -1 !== wP) && RP({
                id: lP,
                styleId: wP,
                adds: [{
                  rule: SP,
                  index: [...JG(JP), GP || 0]
                }]
              }), PP.apply(JP, sP)
            }))
          }), sP.prototype.deleteRule = new Proxy(gP[JP].deleteRule, {
            apply: MS(((PP, JP, sP) => {
              const [SP] = sP, {
                id: GP,
                styleId: lP
              } = RG(JP.parentStyleSheet, AP, fP.styleMirror);
              return (GP && -1 !== GP || lP && -1 !== lP) && RP({
                id: GP,
                styleId: lP,
                removes: [{
                  index: [...JG(JP), SP]
                }]
              }), PP.apply(JP, sP)
            }))
          })
        })), MS((() => {
          sP.CSSStyleSheet.prototype.insertRule = SP, sP.CSSStyleSheet.prototype.deleteRule = GP, lP && (sP.CSSStyleSheet.prototype.replace = lP), wP && (sP.CSSStyleSheet.prototype.replaceSync = wP), Object.entries(IP).forEach((PP => {
            let [JP, RP] = PP;
            RP.prototype.insertRule = gP[JP].insertRule, RP.prototype.deleteRule = gP[JP].deleteRule
          }))
        }))
      }(PP, {
        win: RP
      }), jP = AG(PP, PP.doc), vP = function(PP, JP) {
        let {
          styleDeclarationCb: RP,
          mirror: AP,
          ignoreCSSAttributes: fP,
          stylesheetManager: sP
        } = PP, {
          win: SP
        } = JP;
        const GP = SP.CSSStyleDeclaration.prototype.setProperty;
        SP.CSSStyleDeclaration.prototype.setProperty = new Proxy(GP, {
          apply: MS(((PP, JP, SP) => {
            var lP;
            const [wP, IP, gP] = SP;
            if (fP.has(wP)) return GP.apply(JP, [wP, IP, gP]);
            const {
              id: jP,
              styleId: vP
            } = RG(null == (lP = JP.parentRule) ? void 0 : lP.parentStyleSheet, AP, sP.styleMirror);
            return (jP && -1 !== jP || vP && -1 !== vP) && RP({
              id: jP,
              styleId: vP,
              set: {
                property: wP,
                value: IP,
                priority: gP
              },
              index: JG(JP.parentRule)
            }), PP.apply(JP, SP)
          }))
        });
        const lP = SP.CSSStyleDeclaration.prototype.removeProperty;
        return SP.CSSStyleDeclaration.prototype.removeProperty = new Proxy(lP, {
          apply: MS(((PP, JP, SP) => {
            var GP;
            const [wP] = SP;
            if (fP.has(wP)) return lP.apply(JP, [wP]);
            const {
              id: IP,
              styleId: gP
            } = RG(null == (GP = JP.parentRule) ? void 0 : GP.parentStyleSheet, AP, sP.styleMirror);
            return (IP && -1 !== IP || gP && -1 !== gP) && RP({
              id: IP,
              styleId: gP,
              remove: {
                property: wP
              },
              index: JG(JP.parentRule)
            }), PP.apply(JP, SP)
          }))
        }), MS((() => {
          SP.CSSStyleDeclaration.prototype.setProperty = GP, SP.CSSStyleDeclaration.prototype.removeProperty = lP
        }))
      }(PP, {
        win: RP
      }), PP.collectFonts && (yP = function(PP) {
        let {
          fontCb: JP,
          doc: RP
        } = PP;
        const AP = RP.defaultView;
        if (!AP) return () => {};
        const fP = [],
          sP = new WeakMap,
          SP = AP.FontFace;
        AP.FontFace = function(PP, JP, RP) {
          const AP = new SP(PP, JP, RP);
          return sP.set(AP, {
            family: PP,
            buffer: "string" !== typeof JP,
            descriptors: RP,
            fontSource: "string" === typeof JP ? JP : JSON.stringify(Array.from(new Uint8Array(JP)))
          }), AP
        };
        const GP = PS(RP.fonts, "add", (function(PP) {
          return function(RP) {
            return setTimeout(MS((() => {
              const PP = sP.get(RP);
              PP && (JP(PP), sP.delete(RP))
            })), 0), PP.apply(this, [RP])
          }
        }));
        return fP.push((() => {
          AP.FontFace = SP
        })), fP.push(GP), MS((() => {
          fP.forEach((PP => PP()))
        }))
      }(PP)));
      const zP = function(PP) {
          const {
            doc: JP,
            mirror: RP,
            blockClass: AP,
            blockSelector: fP,
            selectionCb: sP
          } = PP;
          let SP = !0;
          const GP = MS((() => {
            const PP = JP.getSelection();
            if (!PP || SP && (null == PP ? void 0 : PP.isCollapsed)) return;
            SP = PP.isCollapsed || !1;
            const GP = [],
              lP = PP.rangeCount || 0;
            for (let JP = 0; JP < lP; JP++) {
              const sP = PP.getRangeAt(JP),
                {
                  startContainer: SP,
                  startOffset: lP,
                  endContainer: wP,
                  endOffset: IP
                } = sP;
              gS(SP, AP, fP, !0) || gS(wP, AP, fP, !0) || GP.push({
                start: RP.getId(SP),
                startOffset: lP,
                end: RP.getId(wP),
                endOffset: IP
              })
            }
            sP({
              Dp: GP
            })
          }));
          return GP(), RS("selectionchange", GP)
        }(PP),
        pP = function(PP) {
          let {
            doc: JP,
            customElementCb: RP
          } = PP;
          const AP = JP.defaultView;
          return AP && AP.customElements ? PS(AP.customElements, "define", (function(PP) {
            return function(JP, AP, fP) {
              try {
                RP({
                  define: {
                    name: JP
                  }
                })
              } catch (sP) {
                console.warn(`Custom element callback failed for ${JP}`)
              }
              return PP.apply(this, [JP, AP, fP])
            }
          })) : () => {}
        }(PP),
        xP = [];
      for (const LP of PP.plugins) xP.push(LP.observer(LP.callback, RP, LP.options));
      return MS((() => {
        US.forEach((PP => PP.reset())), null == AP || AP.disconnect(), fP(), sP(), SP(), GP(), lP(), wP(), IP(), gP(), jP(), vP(), yP(), zP(), pP(), xP.forEach((PP => PP()))
      }))
    }

    function sG(PP) {
      return "undefined" !== typeof window[PP]
    }

    function SG(PP) {
      return Boolean("undefined" !== typeof window[PP] && window[PP].prototype && "insertRule" in window[PP].prototype && "deleteRule" in window[PP].prototype)
    }
    class GG {
      constructor(PP) {
        sP(this, "iframeIdToRemoteIdMap", new WeakMap), sP(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = PP
      }
      getId(PP, JP, RP, AP) {
        const fP = RP || this.getIdToRemoteIdMap(PP),
          sP = AP || this.getRemoteIdToIdMap(PP);
        let SP = fP.get(JP);
        return SP || (SP = this.generateIdFn(), fP.set(JP, SP), sP.set(SP, JP)), SP
      }
      getIds(PP, JP) {
        const RP = this.getIdToRemoteIdMap(PP),
          AP = this.getRemoteIdToIdMap(PP);
        return JP.map((JP => this.getId(PP, JP, RP, AP)))
      }
      getRemoteId(PP, JP, RP) {
        const AP = RP || this.getRemoteIdToIdMap(PP);
        if ("number" !== typeof JP) return JP;
        const fP = AP.get(JP);
        return fP || -1
      }
      getRemoteIds(PP, JP) {
        const RP = this.getRemoteIdToIdMap(PP);
        return JP.map((JP => this.getRemoteId(PP, JP, RP)))
      }
      reset(PP) {
        if (!PP) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(PP), this.iframeRemoteIdToIdMap.delete(PP)
      }
      getIdToRemoteIdMap(PP) {
        let JP = this.iframeIdToRemoteIdMap.get(PP);
        return JP || (JP = new Map, this.iframeIdToRemoteIdMap.set(PP, JP)), JP
      }
      getRemoteIdToIdMap(PP) {
        let JP = this.iframeRemoteIdToIdMap.get(PP);
        return JP || (JP = new Map, this.iframeRemoteIdToIdMap.set(PP, JP)), JP
      }
    }
    class lG {
      constructor(PP) {
        sP(this, "iframes", new WeakMap), sP(this, "crossOriginIframeMap", new WeakMap), sP(this, "crossOriginIframeMirror", new GG(CP)), sP(this, "crossOriginIframeStyleMirror"), sP(this, "crossOriginIframeRootIdMap", new WeakMap), sP(this, "mirror"), sP(this, "mutationCb"), sP(this, "wrappedEmit"), sP(this, "loadListener"), sP(this, "stylesheetManager"), sP(this, "recordCrossOriginIframes"), this.mutationCb = PP.mutationCb, this.wrappedEmit = PP.wrappedEmit, this.stylesheetManager = PP.stylesheetManager, this.recordCrossOriginIframes = PP.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new GG(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = PP.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(PP) {
        this.iframes.set(PP, !0), PP.contentWindow && this.crossOriginIframeMap.set(PP.contentWindow, PP)
      }
      addLoadListener(PP) {
        this.loadListener = PP
      }
      attachIframe(PP, JP) {
        var RP, AP;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(PP),
            nextId: null,
            node: JP
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (RP = PP.contentWindow) || RP.addEventListener("message", this.handleMessage.bind(this))), null == (AP = this.loadListener) || AP.call(this, PP), PP.contentDocument && PP.contentDocument.adoptedStyleSheets && PP.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(PP.contentDocument.adoptedStyleSheets, this.mirror.getId(PP.contentDocument))
      }
      handleMessage(PP) {
        const JP = PP;
        if ("rrweb" !== JP.data.type || JP.origin !== JP.data.origin) return;
        if (!PP.source) return;
        const RP = this.crossOriginIframeMap.get(PP.source);
        if (!RP) return;
        const AP = this.transformCrossOriginEvent(RP, JP.data.event);
        AP && this.wrappedEmit(AP, JP.data.isCheckout)
      }
      transformCrossOriginEvent(PP, JP) {
        var RP;
        switch (JP.type) {
          case rS.FullSnapshot: {
            this.crossOriginIframeMirror.reset(PP), this.crossOriginIframeStyleMirror.reset(PP), this.replaceIdOnNode(JP.data.node, PP);
            const RP = JP.data.node.id;
            return this.crossOriginIframeRootIdMap.set(PP, RP), this.patchRootIdOnNode(JP.data.node, RP), {
              timestamp: JP.timestamp,
              type: rS.IncrementalSnapshot,
              data: {
                source: XS.Mutation,
                adds: [{
                  parentId: this.mirror.getId(PP),
                  nextId: null,
                  node: JP.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case rS.Meta:
          case rS.Load:
          case rS.DomContentLoaded:
            return !1;
          case rS.Plugin:
            return JP;
          case rS.Custom:
            return this.replaceIds(JP.data.payload, PP, ["id", "parentId", "previousId", "nextId"]), JP;
          case rS.IncrementalSnapshot:
            switch (JP.data.source) {
              case XS.Mutation:
                return JP.data.adds.forEach((JP => {
                  this.replaceIds(JP, PP, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JP.node, PP);
                  const RP = this.crossOriginIframeRootIdMap.get(PP);
                  RP && this.patchRootIdOnNode(JP.node, RP)
                })), JP.data.removes.forEach((JP => {
                  this.replaceIds(JP, PP, ["parentId", "id"])
                })), JP.data.attributes.forEach((JP => {
                  this.replaceIds(JP, PP, ["id"])
                })), JP.data.texts.forEach((JP => {
                  this.replaceIds(JP, PP, ["id"])
                })), JP;
              case XS.Drag:
              case XS.TouchMove:
              case XS.MouseMove:
                return JP.data.positions.forEach((JP => {
                  this.replaceIds(JP, PP, ["id"])
                })), JP;
              case XS.ViewportResize:
                return !1;
              case XS.MediaInteraction:
              case XS.MouseInteraction:
              case XS.Scroll:
              case XS.CanvasMutation:
              case XS.Input:
                return this.replaceIds(JP.data, PP, ["id"]), JP;
              case XS.StyleSheetRule:
              case XS.StyleDeclaration:
                return this.replaceIds(JP.data, PP, ["id"]), this.replaceStyleIds(JP.data, PP, ["styleId"]), JP;
              case XS.Font:
                return JP;
              case XS.Selection:
                return JP.data.Dp.forEach((JP => {
                  this.replaceIds(JP, PP, ["start", "end"])
                })), JP;
              case XS.AdoptedStyleSheet:
                return this.replaceIds(JP.data, PP, ["id"]), this.replaceStyleIds(JP.data, PP, ["styleIds"]), null == (RP = JP.data.styles) || RP.forEach((JP => {
                  this.replaceStyleIds(JP, PP, ["styleId"])
                })), JP
            }
        }
        return !1
      }
      replace(PP, JP, RP, AP) {
        for (const fP of AP)(Array.isArray(JP[fP]) || "number" === typeof JP[fP]) && (Array.isArray(JP[fP]) ? JP[fP] = PP.getIds(RP, JP[fP]) : JP[fP] = PP.getId(RP, JP[fP]));
        return JP
      }
      replaceIds(PP, JP, RP) {
        return this.replace(this.crossOriginIframeMirror, PP, JP, RP)
      }
      replaceStyleIds(PP, JP, RP) {
        return this.replace(this.crossOriginIframeStyleMirror, PP, JP, RP)
      }
      replaceIdOnNode(PP, JP) {
        this.replaceIds(PP, JP, ["id", "rootId"]), "childNodes" in PP && PP.childNodes.forEach((PP => {
          this.replaceIdOnNode(PP, JP)
        }))
      }
      patchRootIdOnNode(PP, JP) {
        PP.type === qS.Document || PP.rootId || (PP.rootId = JP), "childNodes" in PP && PP.childNodes.forEach((PP => {
          this.patchRootIdOnNode(PP, JP)
        }))
      }
    }
    class wG {
      constructor(PP) {
        sP(this, "shadowDoms", new WeakSet), sP(this, "mutationCb"), sP(this, "scrollCb"), sP(this, "bypassOptions"), sP(this, "mirror"), sP(this, "restoreHandlers", []), this.mutationCb = PP.mutationCb, this.scrollCb = PP.scrollCb, this.bypassOptions = PP.bypassOptions, this.mirror = PP.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(PP, JP) {
        if (!DP(PP)) return;
        if (this.shadowDoms.has(PP)) return;
        this.shadowDoms.add(PP);
        const [RP] = bS({
          ...this.bypassOptions,
          doc: JP,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, PP);
        this.restoreHandlers.push((() => RP.disconnect())), this.restoreHandlers.push(ES({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: PP,
          mirror: this.mirror
        })), setTimeout((() => {
          PP.adoptedStyleSheets && PP.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(PP.adoptedStyleSheets, this.mirror.getId(JS.host(PP))), this.restoreHandlers.push(AG({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, PP))
        }), 0)
      }
      observeAttachShadow(PP) {
        PP.contentWindow && PP.contentDocument && this.patchAttachShadow(PP.contentWindow.Element, PP.contentDocument)
      }
      patchAttachShadow(PP, JP) {
        const RP = this;
        this.restoreHandlers.push(PS(PP.prototype, "attachShadow", (function(PP) {
          return function(AP) {
            const fP = PP.call(this, AP),
              sP = JS.shadowRoot(this);
            return sP && OS(this) && RP.addShadowRoot(sP, JP), fP
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((PP => {
          try {
            PP()
          } catch (JP) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var IG = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", gG = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), jG = 0; jG < 64; jG++) gG[IG.charCodeAt(jG)] = jG;
    const vG = new Map;
    const yG = (PP, JP, RP) => {
      if (!PP || !xG(PP, JP) && "object" !== typeof PP) return;
      const AP = function(PP, JP) {
        let RP = vG.get(PP);
        return RP || (RP = new Map, vG.set(PP, RP)), RP.has(JP) || RP.set(JP, []), RP.get(JP)
      }(RP, PP.constructor.name);
      let fP = AP.indexOf(PP);
      return -1 === fP && (fP = AP.length, AP.push(PP)), fP
    };

    function zG(PP, JP, RP) {
      if (PP instanceof Array) return PP.map((PP => zG(PP, JP, RP)));
      if (null === PP) return PP;
      if (PP instanceof Float32Array || PP instanceof Float64Array || PP instanceof Int32Array || PP instanceof Uint32Array || PP instanceof Uint8Array || PP instanceof Uint16Array || PP instanceof Int16Array || PP instanceof Int8Array || PP instanceof Uint8ClampedArray) {
        return {
          rr_type: PP.constructor.name,
          args: [Object.values(PP)]
        }
      }
      if (PP instanceof ArrayBuffer) {
        return {
          rr_type: PP.constructor.name,
          base64: function(PP) {
            var JP, RP = new Uint8Array(PP),
              AP = RP.length,
              fP = "";
            for (JP = 0; JP < AP; JP += 3) fP += IG[RP[JP] >> 2], fP += IG[(3 & RP[JP]) << 4 | RP[JP + 1] >> 4], fP += IG[(15 & RP[JP + 1]) << 2 | RP[JP + 2] >> 6], fP += IG[63 & RP[JP + 2]];
            return AP % 3 === 2 ? fP = fP.substring(0, fP.length - 1) + "=" : AP % 3 === 1 && (fP = fP.substring(0, fP.length - 2) + "=="), fP
          }(PP)
        }
      }
      if (PP instanceof DataView) {
        return {
          rr_type: PP.constructor.name,
          args: [zG(PP.buffer, JP, RP), PP.byteOffset, PP.byteLength]
        }
      }
      if (PP instanceof HTMLImageElement) {
        const JP = PP.constructor.name,
          {
            src: RP
          } = PP;
        return {
          rr_type: JP,
          src: RP
        }
      }
      if (PP instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: PP.toDataURL()
        }
      }
      if (PP instanceof ImageData) {
        return {
          rr_type: PP.constructor.name,
          args: [zG(PP.data, JP, RP), PP.width, PP.height]
        }
      }
      if (xG(PP, JP) || "object" === typeof PP) {
        return {
          rr_type: PP.constructor.name,
          index: yG(PP, JP, RP)
        }
      }
      return PP
    }
    const pG = (PP, JP, RP) => PP.map((PP => zG(PP, JP, RP))),
      xG = (PP, JP) => {
        const RP = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((PP => "function" === typeof JP[PP]));
        return Boolean(RP.find((RP => PP instanceof JP[RP])))
      };

    function LG(PP, JP, RP, AP) {
      const fP = [];
      try {
        const sP = PS(PP.HTMLCanvasElement.prototype, "getContext", (function(PP) {
          return function(fP) {
            for (var sP = arguments.length, SP = new Array(sP > 1 ? sP - 1 : 0), GP = 1; GP < sP; GP++) SP[GP - 1] = arguments[GP];
            if (!gS(this, JP, RP, !0)) {
              const PP = function(PP) {
                return "experimental-webgl" === PP ? "webgl" : PP
              }(fP);
              if ("__context" in this || (this.__context = PP), AP && ["webgl", "webgl2"].includes(PP))
                if (SP[0] && "object" === typeof SP[0]) {
                  const PP = SP[0];
                  PP.preserveDrawingBuffer || (PP.preserveDrawingBuffer = !0)
                } else SP.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return PP.apply(this, [fP, ...SP])
          }
        }));
        fP.push(sP)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        fP.forEach((PP => PP()))
      }
    }

    function HG(PP, JP, RP, AP, fP, sP) {
      const SP = [],
        GP = Object.getOwnPropertyNames(PP);
      for (const lP of GP)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(lP)) try {
          if ("function" !== typeof PP[lP]) continue;
          const GP = PS(PP, lP, (function(PP) {
            return function() {
              for (var SP = arguments.length, GP = new Array(SP), wP = 0; wP < SP; wP++) GP[wP] = arguments[wP];
              const IP = PP.apply(this, GP);
              if (yG(IP, sP, this), "tagName" in this.canvas && !gS(this.canvas, AP, fP, !0)) {
                const PP = pG(GP, sP, this),
                  AP = {
                    type: JP,
                    property: lP,
                    args: PP
                  };
                RP(this.canvas, AP)
              }
              return IP
            }
          }));
          SP.push(GP)
        } catch {
          const AP = SS(PP, lP, {
            set(PP) {
              RP(this.canvas, {
                type: JP,
                property: lP,
                args: [PP],
                setter: !0
              })
            }
          });
          SP.push(AP)
        }
      return SP
    }
    const ZG = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      nG = "undefined" !== typeof self && self.Blob && new Blob([ZG], {
        type: "text/javascript;charset=utf-8"
      });

    function DG(PP) {
      let JP;
      try {
        if (JP = nG && (self.URL || self.webkitURL).createObjectURL(nG), !JP) throw "";
        const RP = new Worker(JP, {
          name: null == PP ? void 0 : PP.name
        });
        return RP.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(JP)
        })), RP
      } catch (RP) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(ZG), {
          name: null == PP ? void 0 : PP.name
        })
      } finally {
        JP && (self.URL || self.webkitURL).revokeObjectURL(JP)
      }
    }
    class TG {
      constructor(PP) {
        sP(this, "pendingCanvasMutations", new Map), sP(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), sP(this, "mirror"), sP(this, "mutationCb"), sP(this, "resetObservers"), sP(this, "frozen", !1), sP(this, "locked", !1), sP(this, "processMutation", ((PP, JP) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(PP) || this.pendingCanvasMutations.set(PP, []), this.pendingCanvasMutations.get(PP).push(JP)
        }));
        const {
          sampling: JP = "all",
          win: RP,
          blockClass: AP,
          blockSelector: fP,
          recordCanvas: SP,
          dataURLOptions: GP
        } = PP;
        this.mutationCb = PP.mutationCb, this.mirror = PP.mirror, SP && "all" === JP && this.initCanvasMutationObserver(RP, AP, fP), SP && "number" === typeof JP && this.initCanvasFPSObserver(JP, RP, AP, fP, {
          dataURLOptions: GP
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
      initCanvasFPSObserver(PP, JP, RP, AP, fP) {
        const sP = LG(JP, RP, AP, !0),
          SP = new Map,
          GP = new DG;
        GP.onmessage = PP => {
          const {
            id: JP
          } = PP.data;
          if (SP.set(JP, !1), !("base64" in PP.data)) return;
          const {
            base64: RP,
            type: AP,
            width: fP,
            height: sP
          } = PP.data;
          this.mutationCb({
            id: JP,
            type: cS["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, fP, sP]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: RP
                  }],
                  type: AP
                }]
              }, 0, 0]
            }]
          })
        };
        const lP = 1e3 / PP;
        let wP, IP = 0;
        const gP = PP => {
          IP && PP - IP < lP || (IP = PP, (() => {
            const PP = [];
            return JP.document.querySelectorAll("canvas").forEach((JP => {
              gS(JP, RP, AP, !0) || PP.push(JP)
            })), PP
          })().forEach((async PP => {
            var JP;
            const RP = this.mirror.getId(PP);
            if (SP.get(RP)) return;
            if (0 === PP.width || 0 === PP.height) return;
            if (SP.set(RP, !0), ["webgl", "webgl2"].includes(PP.__context)) {
              const RP = PP.getContext(PP.__context);
              !1 === (null == (JP = null == RP ? void 0 : RP.getContextAttributes()) ? void 0 : JP.preserveDrawingBuffer) && RP.clear(RP.COLOR_BUFFER_BIT)
            }
            const AP = await createImageBitmap(PP);
            GP.postMessage({
              id: RP,
              bitmap: AP,
              width: PP.width,
              height: PP.height,
              dataURLOptions: fP.dataURLOptions
            }, [AP])
          }))), wP = requestAnimationFrame(gP)
        };
        wP = requestAnimationFrame(gP), this.resetObservers = () => {
          sP(), cancelAnimationFrame(wP)
        }
      }
      initCanvasMutationObserver(PP, JP, RP) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const AP = LG(PP, JP, RP, !1),
          fP = function(PP, JP, RP, AP) {
            const fP = [],
              sP = Object.getOwnPropertyNames(JP.CanvasRenderingContext2D.prototype);
            for (const SP of sP) try {
              if ("function" !== typeof JP.CanvasRenderingContext2D.prototype[SP]) continue;
              const sP = PS(JP.CanvasRenderingContext2D.prototype, SP, (function(fP) {
                return function() {
                  for (var sP = arguments.length, GP = new Array(sP), lP = 0; lP < sP; lP++) GP[lP] = arguments[lP];
                  return gS(this.canvas, RP, AP, !0) || setTimeout((() => {
                    const RP = pG(GP, JP, this);
                    PP(this.canvas, {
                      type: cS["2D"],
                      property: SP,
                      args: RP
                    })
                  }), 0), fP.apply(this, GP)
                }
              }));
              fP.push(sP)
            } catch {
              const RP = SS(JP.CanvasRenderingContext2D.prototype, SP, {
                set(JP) {
                  PP(this.canvas, {
                    type: cS["2D"],
                    property: SP,
                    args: [JP],
                    setter: !0
                  })
                }
              });
              fP.push(RP)
            }
            return () => {
              fP.forEach((PP => PP()))
            }
          }(this.processMutation.bind(this), PP, JP, RP),
          sP = function(PP, JP, RP, AP) {
            const fP = [];
            return "undefined" !== typeof JP.WebGLRenderingContext && fP.push(...HG(JP.WebGLRenderingContext.prototype, cS.WebGL, PP, RP, AP, JP)), "undefined" !== typeof JP.WebGL2RenderingContext && fP.push(...HG(JP.WebGL2RenderingContext.prototype, cS.WebGL2, PP, RP, AP, JP)), () => {
              fP.forEach((PP => PP()))
            }
          }(this.processMutation.bind(this), PP, JP, RP);
        this.resetObservers = () => {
          AP(), fP(), sP()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const PP = JP => {
          this.rafStamps.latestId = JP, requestAnimationFrame(PP)
        };
        requestAnimationFrame(PP)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((PP, JP) => {
          const RP = this.mirror.getId(JP);
          this.flushPendingCanvasMutationFor(JP, RP)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(PP, JP) {
        if (this.frozen || this.locked) return;
        const RP = this.pendingCanvasMutations.get(PP);
        if (!RP || -1 === JP) return;
        const AP = RP.map((PP => {
            const {
              type: JP,
              ...RP
            } = PP;
            return RP
          })),
          {
            type: fP
          } = RP[0];
        this.mutationCb({
          id: JP,
          type: fP,
          commands: AP
        }), this.pendingCanvasMutations.delete(PP)
      }
    }
    class hG {
      constructor(PP) {
        sP(this, "trackedLinkElements", new WeakSet), sP(this, "mutationCb"), sP(this, "adoptedStyleSheetCb"), sP(this, "styleMirror", new YS), this.mutationCb = PP.mutationCb, this.adoptedStyleSheetCb = PP.adoptedStyleSheetCb
      }
      attachLinkElement(PP, JP) {
        "_cssText" in JP.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: JP.id,
            attributes: JP.attributes
          }]
        }), this.trackLinkElement(PP)
      }
      trackLinkElement(PP) {
        this.trackedLinkElements.has(PP) || (this.trackedLinkElements.add(PP), this.trackStylesheetInLinkElement(PP))
      }
      adoptStyleSheets(PP, JP) {
        if (0 === PP.length) return;
        const RP = {
            id: JP,
            styleIds: []
          },
          AP = [];
        for (const fP of PP) {
          let PP;
          this.styleMirror.has(fP) ? PP = this.styleMirror.getId(fP) : (PP = this.styleMirror.add(fP), AP.push({
            styleId: PP,
            rules: Array.from(fP.rules || CSSRule, ((PP, JP) => ({
              rule: hP(PP, fP.href),
              index: JP
            })))
          })), RP.styleIds.push(PP)
        }
        AP.length > 0 && (RP.styles = AP), this.adoptedStyleSheetCb(RP)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(PP) {}
    }
    class aG {
      constructor() {
        sP(this, "nodeMap", new WeakMap), sP(this, "active", !1)
      }
      inOtherBuffer(PP, JP) {
        const RP = this.nodeMap.get(PP);
        return RP && Array.from(RP).some((PP => PP !== JP))
      }
      add(PP, JP) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(PP, (this.nodeMap.get(PP) || new Set).add(JP))
      }
      destroy() {}
    }
    let YG, iG, WG, mG = !1;
    try {
      if (2 !== Array.from([1], (PP => 2 * PP))[0]) {
        const PP = document.createElement("iframe");
        document.body.appendChild(PP), Array.from = (null == (AP = PP.contentWindow) ? void 0 : AP.Array.from) || Array.from, document.body.removeChild(PP)
      }
    } catch (zl) {
      console.debug("Unable to override Array.from", zl)
    }
    const OG = YP();

    function rG() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: JP,
        checkoutEveryNms: RP,
        checkoutEveryNth: AP,
        blockClass: fP = "rr-block",
        blockSelector: sP = null,
        ignoreClass: SP = "rr-ignore",
        ignoreSelector: GP = null,
        maskTextClass: lP = "rr-mask",
        maskTextSelector: wP = null,
        inlineStylesheet: IP = !0,
        maskAllInputs: gP,
        maskInputOptions: jP,
        slimDOMOptions: vP,
        maskInputFn: yP,
        maskTextFn: zP,
        hooks: pP,
        packFn: xP,
        sampling: LP = {},
        dataURLOptions: HP = {},
        mousemoveWait: ZP,
        recordDOM: nP = !0,
        recordCanvas: DP = !1,
        recordCrossOriginIframes: TP = !1,
        recordAfter: hP = ("DOMContentLoaded" === PP.recordAfter ? PP.recordAfter : "load"),
        userTriggeredOnInput: YP = !1,
        collectFonts: iP = !1,
        inlineImages: WP = !1,
        plugins: mP,
        keepIframeSrcFn: OP = () => !1,
        ignoreCSSAttributes: rP = new Set([]),
        errorHandler: XP
      } = PP;
      CS = XP;
      const oP = !TP || window.parent === window;
      let NP = !1;
      if (!oP) try {
        window.parent.document && (NP = !1)
      } catch (tP) {
        NP = !0
      }
      if (oP && !JP) throw new Error("emit function is required");
      if (!oP && !NP) return () => {};
      void 0 !== ZP && void 0 === LP.mousemove && (LP.mousemove = ZP), OG.reset();
      const cP = !0 === gP ? {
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
        } : void 0 !== jP ? jP : {
          password: !0
        },
        FP = GJ(vP);
      let kP;
      pS();
      let qP = 0;
      const eP = PP => {
        for (const JP of mP || []) JP.eventProcessor && (PP = JP.eventProcessor(PP));
        return xP && !NP && (PP = xP(PP)), PP
      };
      YG = (PP, fP) => {
        var sP;
        const SP = PP;
        if (SP.timestamp = us(), !(null == (sP = US[0]) ? void 0 : sP.isFrozen()) || SP.type === rS.FullSnapshot || SP.type === rS.IncrementalSnapshot && SP.data.source === XS.Mutation || US.forEach((PP => PP.unfreeze())), oP) null == JP || JP(eP(SP), fP);
        else if (NP) {
          const PP = {
            type: "rrweb",
            event: eP(SP),
            origin: window.location.origin,
            isCheckout: fP
          };
          window.parent.postMessage(PP, "*")
        }
        if (SP.type === rS.FullSnapshot) kP = SP, qP = 0;
        else if (SP.type === rS.IncrementalSnapshot) {
          if (SP.data.source === XS.Mutation && SP.data.isAttachIframe) return;
          qP++;
          const PP = AP && qP >= AP,
            JP = RP && SP.timestamp - kP.timestamp > RP;
          (PP || JP) && iG(!0)
        }
      };
      const dP = PP => {
          YG({
            type: rS.IncrementalSnapshot,
            data: {
              source: XS.Mutation,
              ...PP
            }
          })
        },
        KP = PP => YG({
          type: rS.IncrementalSnapshot,
          data: {
            source: XS.Scroll,
            ...PP
          }
        }),
        BP = PP => YG({
          type: rS.IncrementalSnapshot,
          data: {
            source: XS.CanvasMutation,
            ...PP
          }
        }),
        QP = new hG({
          mutationCb: dP,
          adoptedStyleSheetCb: PP => YG({
            type: rS.IncrementalSnapshot,
            data: {
              source: XS.AdoptedStyleSheet,
              ...PP
            }
          })
        }),
        CP = new lG({
          mirror: OG,
          mutationCb: dP,
          stylesheetManager: QP,
          recordCrossOriginIframes: TP,
          wrappedEmit: YG
        });
      for (const aP of mP || []) aP.getMirror && aP.getMirror({
        nodeMirror: OG,
        crossOriginIframeMirror: CP.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: CP.crossOriginIframeStyleMirror
      });
      const MP = new aG;
      WG = new TG({
        recordCanvas: DP,
        mutationCb: BP,
        win: window,
        blockClass: fP,
        blockSelector: sP,
        mirror: OG,
        sampling: LP.canvas,
        dataURLOptions: HP
      });
      const UP = new wG({
        mutationCb: dP,
        scrollCb: KP,
        bypassOptions: {
          blockClass: fP,
          blockSelector: sP,
          maskTextClass: lP,
          maskTextSelector: wP,
          inlineStylesheet: IP,
          maskInputOptions: cP,
          dataURLOptions: HP,
          maskTextFn: zP,
          maskInputFn: yP,
          recordCanvas: DP,
          inlineImages: WP,
          sampling: LP,
          slimDOMOptions: FP,
          iframeManager: CP,
          stylesheetManager: QP,
          canvasManager: WG,
          keepIframeSrcFn: OP,
          processedNodeManager: MP
        },
        mirror: OG
      });
      iG = function() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!nP) return;
        YG({
          type: rS.Meta,
          data: {
            href: window.location.href,
            width: wS(),
            height: lS()
          }
        }, PP), QP.reset(), UP.init(), US.forEach((PP => PP.lock()));
        const JP = function(PP, JP) {
          const {
            mirror: RP = new aP,
            blockClass: AP = "rr-block",
            blockSelector: fP = null,
            maskTextClass: sP = "rr-mask",
            maskTextSelector: SP = null,
            inlineStylesheet: GP = !0,
            inlineImages: lP = !1,
            recordCanvas: wP = !1,
            maskAllInputs: IP = !1,
            maskTextFn: gP,
            maskInputFn: jP,
            slimDOM: vP = !1,
            dataURLOptions: yP,
            preserveWhiteSpace: zP,
            onSerialize: pP,
            onIframeLoad: xP,
            iframeLoadTimeout: LP,
            onStylesheetLoad: HP,
            stylesheetLoadTimeout: ZP,
            keepIframeSrcFn: nP = () => !1
          } = JP;
          return lJ(PP, {
            doc: PP,
            mirror: RP,
            blockClass: AP,
            blockSelector: fP,
            maskTextClass: sP,
            maskTextSelector: SP,
            skipChild: !1,
            inlineStylesheet: GP,
            maskInputOptions: !0 === IP ? {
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
            } : !1 === IP ? {
              password: !0
            } : IP,
            maskTextFn: gP,
            maskInputFn: jP,
            slimDOMOptions: GJ(vP),
            dataURLOptions: yP,
            inlineImages: lP,
            recordCanvas: wP,
            preserveWhiteSpace: zP,
            onSerialize: pP,
            onIframeLoad: xP,
            iframeLoadTimeout: LP,
            onStylesheetLoad: HP,
            stylesheetLoadTimeout: ZP,
            keepIframeSrcFn: nP,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: OG,
          blockClass: fP,
          blockSelector: sP,
          maskTextClass: lP,
          maskTextSelector: wP,
          inlineStylesheet: IP,
          maskAllInputs: cP,
          maskTextFn: zP,
          maskInputFn: yP,
          slimDOM: FP,
          dataURLOptions: HP,
          recordCanvas: DP,
          inlineImages: WP,
          onSerialize: PP => {
            HS(PP, OG) && CP.addIframe(PP), ZS(PP, OG) && QP.trackLinkElement(PP), DS(PP) && UP.addShadowRoot(JS.shadowRoot(PP), document)
          },
          onIframeLoad: (PP, JP) => {
            CP.attachIframe(PP, JP), UP.observeAttachShadow(PP)
          },
          onStylesheetLoad: (PP, JP) => {
            QP.attachLinkElement(PP, JP)
          },
          keepIframeSrcFn: OP
        });
        if (!JP) return console.warn("Failed to snapshot the document");
        YG({
          type: rS.FullSnapshot,
          data: {
            node: JP,
            initialOffset: GS(window)
          }
        }, PP), US.forEach((PP => PP.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && QP.adoptStyleSheets(document.adoptedStyleSheets, OG.getId(document))
      };
      try {
        const PP = [],
          JP = PP => {
            var JP;
            return MS(fG)({
              mutationCb: dP,
              mousemoveCb: (PP, JP) => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: JP,
                  positions: PP
                }
              }),
              mouseInteractionCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.MouseInteraction,
                  ...PP
                }
              }),
              scrollCb: KP,
              viewportResizeCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.ViewportResize,
                  ...PP
                }
              }),
              inputCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.Input,
                  ...PP
                }
              }),
              mediaInteractionCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.MediaInteraction,
                  ...PP
                }
              }),
              styleSheetRuleCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.StyleSheetRule,
                  ...PP
                }
              }),
              styleDeclarationCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.StyleDeclaration,
                  ...PP
                }
              }),
              canvasMutationCb: BP,
              fontCb: PP => YG({
                type: rS.IncrementalSnapshot,
                data: {
                  source: XS.Font,
                  ...PP
                }
              }),
              selectionCb: PP => {
                YG({
                  type: rS.IncrementalSnapshot,
                  data: {
                    source: XS.Selection,
                    ...PP
                  }
                })
              },
              customElementCb: PP => {
                YG({
                  type: rS.IncrementalSnapshot,
                  data: {
                    source: XS.CustomElement,
                    ...PP
                  }
                })
              },
              blockClass: fP,
              ignoreClass: SP,
              ignoreSelector: GP,
              maskTextClass: lP,
              maskTextSelector: wP,
              maskInputOptions: cP,
              inlineStylesheet: IP,
              sampling: LP,
              recordDOM: nP,
              recordCanvas: DP,
              inlineImages: WP,
              userTriggeredOnInput: YP,
              collectFonts: iP,
              doc: PP,
              maskInputFn: yP,
              maskTextFn: zP,
              keepIframeSrcFn: OP,
              blockSelector: sP,
              slimDOMOptions: FP,
              dataURLOptions: HP,
              mirror: OG,
              iframeManager: CP,
              stylesheetManager: QP,
              shadowDomManager: UP,
              processedNodeManager: MP,
              canvasManager: WG,
              ignoreCSSAttributes: rP,
              plugins: (null == (JP = null == mP ? void 0 : mP.filter((PP => PP.observer))) ? void 0 : JP.map((PP => ({
                observer: PP.observer,
                options: PP.options,
                callback: JP => YG({
                  type: rS.Plugin,
                  data: {
                    plugin: PP.name,
                    payload: JP
                  }
                })
              })))) || []
            }, pP)
          };
        CP.addLoadListener((RP => {
          try {
            PP.push(JP(RP.contentDocument))
          } catch (AP) {
            console.warn(AP)
          }
        }));
        const RP = () => {
          iG(), PP.push(JP(document)), mG = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? RP() : (PP.push(RS("DOMContentLoaded", (() => {
          YG({
            type: rS.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === hP && RP()
        }))), PP.push(RS("load", (() => {
          YG({
            type: rS.Load,
            data: {}
          }), "load" === hP && RP()
        }), window))), () => {
          PP.forEach((PP => {
            try {
              PP()
            } catch (JP) {
              String(JP).toLowerCase().includes("cross-origin") || console.warn(JP)
            }
          })), MP.destroy(), mG = !1, CS = void 0
        }
      } catch (bP) {
        console.warn(bP)
      }
    }

    function XG() {
      let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in JP.documentElement.style && !0 !== PP.__forceSmoothScrollPolyfill__) return;
      const RP = PP.HTMLElement || PP.Element,
        AP = {
          scroll: PP.scroll || PP.scrollTo,
          scrollBy: PP.scrollBy,
          elementScroll: RP.prototype.scroll || GP,
          scrollIntoView: RP.prototype.scrollIntoView
        },
        fP = PP.performance && PP.performance.now ? PP.performance.now.bind(PP.performance) : Date.now;
      const sP = (SP = PP.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(SP) ? 1 : 0);
      var SP;

      function GP(PP, JP) {
        this.scrollLeft = PP, this.scrollTop = JP
      }

      function lP(PP) {
        if (null === PP || "object" !== typeof PP || void 0 === PP.behavior || "auto" === PP.behavior || "instant" === PP.behavior) return !0;
        if ("object" === typeof PP && "smooth" === PP.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + PP.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function wP(PP, JP) {
        return "Y" === JP ? PP.clientHeight + sP < PP.scrollHeight : "X" === JP ? PP.clientWidth + sP < PP.scrollWidth : void 0
      }

      function IP(JP, RP) {
        const AP = PP.getComputedStyle(JP, null)["overflow" + RP];
        return "auto" === AP || "scroll" === AP
      }

      function gP(PP) {
        const JP = wP(PP, "Y") && IP(PP, "Y"),
          RP = wP(PP, "X") && IP(PP, "X");
        return JP || RP
      }

      function jP(JP) {
        let RP, AP, sP, SP = (fP() - JP.startTime) / 468;
        var GP;
        SP = SP > 1 ? 1 : SP, GP = SP, RP = .5 * (1 - Math.cos(Math.PI * GP)), AP = JP.startX + (JP.x - JP.startX) * RP, sP = JP.startY + (JP.y - JP.startY) * RP, JP.method.call(JP.scrollable, AP, sP), AP === JP.x && sP === JP.y || PP.requestAnimationFrame(jP.bind(PP, JP))
      }

      function vP(RP, sP, SP) {
        let lP, wP, IP, gP;
        const vP = fP();
        RP === JP.body ? (lP = PP, wP = PP.scrollX || PP.pageXOffset, IP = PP.scrollY || PP.pageYOffset, gP = AP.scroll) : (lP = RP, wP = RP.scrollLeft, IP = RP.scrollTop, gP = GP), jP({
          scrollable: lP,
          method: gP,
          startTime: vP,
          startX: wP,
          startY: IP,
          x: sP,
          y: SP
        })
      }
      PP.scroll = PP.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== lP(arguments[0]) ? vP.call(PP, JP.body, void 0 !== arguments[0].left ? ~~arguments[0].left : PP.scrollX || PP.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : PP.scrollY || PP.pageYOffset) : AP.scroll.call(PP, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : PP.scrollX || PP.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : PP.scrollY || PP.pageYOffset))
      }, PP.scrollBy = function() {
        void 0 !== arguments[0] && (lP(arguments[0]) ? AP.scrollBy.call(PP, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : vP.call(PP, JP.body, ~~arguments[0].left + (PP.scrollX || PP.pageXOffset), ~~arguments[0].top + (PP.scrollY || PP.pageYOffset)))
      }, RP.prototype.scroll = RP.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === lP(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void AP.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const PP = arguments[0].left,
          JP = arguments[0].top;
        vP.call(this, this, "undefined" === typeof PP ? this.scrollLeft : ~~PP, "undefined" === typeof JP ? this.scrollTop : ~~JP)
      }, RP.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== lP(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : AP.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, RP.prototype.scrollIntoView = function() {
        if (!0 === lP(arguments[0])) return void AP.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const RP = function(PP) {
            for (; PP !== JP.body && !1 === gP(PP);) PP = PP.parentNode || PP.host;
            return PP
          }(this),
          fP = RP.getBoundingClientRect(),
          sP = this.getBoundingClientRect();
        RP !== JP.body ? (vP.call(this, RP, RP.scrollLeft + sP.left - fP.left, RP.scrollTop + sP.top - fP.top), "fixed" !== PP.getComputedStyle(RP).position && PP.scrollBy({
          left: fP.left,
          top: fP.top,
          behavior: "smooth"
        })) : PP.scrollBy({
          left: sP.left,
          top: sP.top,
          behavior: "smooth"
        })
      }
    }
    rG.addCustomEvent = (PP, JP) => {
      if (!mG) throw new Error("please add custom event after start recording");
      YG({
        type: rS.Custom,
        data: {
          tag: PP,
          payload: JP
        }
      })
    }, rG.freezePage = () => {
      US.forEach((PP => PP.freeze()))
    }, rG.takeFullSnapshot = PP => {
      if (!mG) throw new Error("please take full snapshot after start recording");
      iG(PP)
    }, rG.mirror = OG;
    class oG {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          JP = arguments.length > 1 ? arguments[1] : void 0;
        sP(this, "timeOffset", 0), sP(this, "speed"), sP(this, "actions"), sP(this, "raf", null), sP(this, "lastTimestamp"), this.actions = PP, this.speed = JP.speed
      }
      addAction(PP) {
        const JP = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= PP.delay) this.actions.push(PP);
        else {
          const JP = this.findActionIndex(PP);
          this.actions.splice(JP, 0, PP)
        }
        JP && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const PP = performance.now();
        for (this.timeOffset += (PP - this.lastTimestamp) * this.speed, this.lastTimestamp = PP; this.actions.length;) {
          const PP = this.actions[0];
          if (!(this.timeOffset >= PP.delay)) break;
          this.actions.shift(), PP.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(PP) {
        this.speed = PP
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(PP) {
        let JP = 0,
          RP = this.actions.length - 1;
        for (; JP <= RP;) {
          const AP = Math.floor((JP + RP) / 2);
          if (this.actions[AP].delay < PP.delay) JP = AP + 1;
          else {
            if (!(this.actions[AP].delay > PP.delay)) return AP + 1;
            RP = AP - 1
          }
        }
        return JP
      }
    }

    function NG(PP, JP) {
      if (PP.type === rS.IncrementalSnapshot && PP.data.source === XS.MouseMove && PP.data.positions && PP.data.positions.length) {
        const RP = PP.data.positions[0].timeOffset,
          AP = PP.timestamp + RP;
        return PP.delay = AP - JP, AP - JP
      }
      return PP.delay = PP.timestamp - JP, PP.delay
    }

    function cG(PP, JP) {
      var RP = "function" == typeof Symbol && PP[Symbol.iterator];
      if (!RP) return PP;
      var AP, fP, sP = RP.call(PP),
        SP = [];
      try {
        for (;
          (void 0 === JP || JP-- > 0) && !(AP = sP.next()).done;) SP.push(AP.value)
      } catch (GP) {
        fP = {
          error: GP
        }
      } finally {
        try {
          AP && !AP.done && (RP = sP.return) && RP.call(sP)
        } finally {
          if (fP) throw fP.error
        }
      }
      return SP
    }
    var FG, kG;
    (kG = FG || (FG = {}))[kG.NotStarted = 0] = "NotStarted", kG[kG.Running = 1] = "Running", kG[kG.Stopped = 2] = "Stopped";
    var qG = {
      type: "xstate.init"
    };

    function eG(PP) {
      return void 0 === PP ? [] : [].concat(PP)
    }

    function dG(PP) {
      return {
        type: "xstate.assign",
        assignment: PP
      }
    }

    function KG(PP, JP) {
      return "string" == typeof(PP = "string" == typeof PP && JP && JP[PP] ? JP[PP] : PP) ? {
        type: PP
      } : "function" == typeof PP ? {
        type: PP.name,
        exec: PP
      } : PP
    }

    function BG(PP) {
      return function(JP) {
        return PP === JP
      }
    }

    function QG(PP) {
      return "string" == typeof PP ? {
        type: PP
      } : PP
    }

    function CG(PP, JP) {
      return {
        value: PP,
        context: JP,
        actions: [],
        changed: !1,
        matches: BG(PP)
      }
    }

    function MG(PP, JP, RP) {
      var AP = JP,
        fP = !1;
      return [PP.filter((function(PP) {
        if ("xstate.assign" === PP.type) {
          fP = !0;
          var JP = Object.assign({}, AP);
          return "function" == typeof PP.assignment ? JP = PP.assignment(AP, RP) : Object.keys(PP.assignment).forEach((function(fP) {
            JP[fP] = "function" == typeof PP.assignment[fP] ? PP.assignment[fP](AP, RP) : PP.assignment[fP]
          })), AP = JP, !1
        }
        return !0
      })), AP, fP]
    }

    function UG(PP, JP) {
      void 0 === JP && (JP = {});
      var RP = cG(MG(eG(PP.states[PP.initial].entry).map((function(PP) {
          return KG(PP, JP.actions)
        })), PP.context, qG), 2),
        AP = RP[0],
        fP = RP[1],
        sP = {
          config: PP,
          _options: JP,
          initialState: {
            value: PP.initial,
            actions: AP,
            context: fP,
            matches: BG(PP.initial)
          },
          transition: function(JP, RP) {
            var AP, fP, SP = "string" == typeof JP ? {
                value: JP,
                context: PP.context
              } : JP,
              GP = SP.value,
              lP = SP.context,
              wP = QG(RP),
              IP = PP.states[GP];
            if (IP.on) {
              var gP = eG(IP.on[wP.type]);
              try {
                for (var jP = function(PP) {
                    var JP = "function" == typeof Symbol && Symbol.iterator,
                      RP = JP && PP[JP],
                      AP = 0;
                    if (RP) return RP.call(PP);
                    if (PP && "number" == typeof PP.length) return {
                      next: function() {
                        return PP && AP >= PP.length && (PP = void 0), {
                          value: PP && PP[AP++],
                          done: !PP
                        }
                      }
                    };
                    throw new TypeError(JP ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(gP), vP = jP.next(); !vP.done; vP = jP.next()) {
                  var yP = vP.value;
                  if (void 0 === yP) return CG(GP, lP);
                  var zP = "string" == typeof yP ? {
                      target: yP
                    } : yP,
                    pP = zP.target,
                    xP = zP.actions,
                    LP = void 0 === xP ? [] : xP,
                    HP = zP.cond,
                    ZP = void 0 === HP ? function() {
                      return !0
                    } : HP,
                    nP = void 0 === pP,
                    DP = null != pP ? pP : GP,
                    TP = PP.states[DP];
                  if (ZP(lP, wP)) {
                    var hP = cG(MG((nP ? eG(LP) : [].concat(IP.exit, LP, TP.entry).filter((function(PP) {
                        return PP
                      }))).map((function(PP) {
                        return KG(PP, sP._options.actions)
                      })), lP, wP), 3),
                      aP = hP[0],
                      YP = hP[1],
                      iP = hP[2],
                      WP = null != pP ? pP : GP;
                    return {
                      value: WP,
                      context: YP,
                      actions: aP,
                      changed: pP !== GP || aP.length > 0 || iP,
                      matches: BG(WP)
                    }
                  }
                }
              } catch (kG) {
                AP = {
                  error: kG
                }
              } finally {
                try {
                  vP && !vP.done && (fP = jP.return) && fP.call(jP)
                } finally {
                  if (AP) throw AP.error
                }
              }
            }
            return CG(GP, lP)
          }
        };
      return sP
    }
    var tG = function(PP, JP) {
      return PP.actions.forEach((function(RP) {
        var AP = RP.exec;
        return AP && AP(PP.context, JP)
      }))
    };

    function bG(PP) {
      var JP = PP.initialState,
        RP = FG.NotStarted,
        AP = new Set,
        fP = {
          _machine: PP,
          send: function(fP) {
            RP === FG.Running && (JP = PP.transition(JP, fP), tG(JP, QG(fP)), AP.forEach((function(PP) {
              return PP(JP)
            })))
          },
          subscribe: function(PP) {
            return AP.add(PP), PP(JP), {
              unsubscribe: function() {
                return AP.delete(PP)
              }
            }
          },
          start: function(AP) {
            if (AP) {
              var sP = "object" == typeof AP ? AP : {
                context: PP.config.context,
                value: AP
              };
              JP = {
                value: sP.value,
                actions: [],
                context: sP.context,
                matches: BG(sP.value)
              }
            }
            return RP = FG.Running, tG(JP, qG), fP
          },
          stop: function() {
            return RP = FG.Stopped, AP.clear(), fP
          },
          get state() {
            return JP
          },
          get status() {
            return RP
          }
        };
      return fP
    }

    function VG(PP, JP) {
      let {
        getCastFn: RP,
        applyEventsSynchronously: AP,
        emitter: fP
      } = JP;
      return bG(UG({
        id: "player",
        context: PP,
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
          castEvent: dG({
            lastPlayedEvent: (PP, JP) => "CAST_EVENT" === JP.type ? JP.payload.event : PP.lastPlayedEvent
          }),
          recordTimeOffset: dG(((PP, JP) => {
            let RP = PP.timeOffset;
            return "payload" in JP && "timeOffset" in JP.payload && (RP = JP.payload.timeOffset), {
              ...PP,
              timeOffset: RP,
              baselineTime: PP.events[0].timestamp + RP
            }
          })),
          play(PP) {
            var JP;
            const {
              timer: sP,
              events: SP,
              baselineTime: GP,
              lastPlayedEvent: lP
            } = PP;
            sP.clear();
            for (const RP of SP) NG(RP, GP);
            const wP = function(PP, JP) {
              for (let RP = PP.length - 1; RP >= 0; RP--) {
                const AP = PP[RP];
                if (AP.type === rS.Meta && AP.timestamp <= JP) return PP.slice(RP)
              }
              return PP
            }(SP, GP);
            let IP = null == lP ? void 0 : lP.timestamp;
            (null == lP ? void 0 : lP.type) === rS.IncrementalSnapshot && lP.data.source === XS.MouseMove && (IP = lP.timestamp + (null == (JP = lP.data.positions[0]) ? void 0 : JP.timeOffset)), GP < (IP || 0) && fP.emit(kS.PlayBack);
            const gP = new Array;
            for (const AP of wP)
              if (!(IP && IP < GP && (AP.timestamp <= IP || AP === lP)))
                if (AP.timestamp < GP) gP.push(AP);
                else {
                  const PP = RP(AP, !1);
                  sP.addAction({
                    doAction: () => {
                      PP()
                    },
                    delay: AP.delay
                  })
                } AP(gP), fP.emit(kS.Flush), sP.start()
          },
          pause(PP) {
            PP.timer.clear()
          },
          resetLastPlayedEvent: dG((PP => ({
            ...PP,
            lastPlayedEvent: null
          }))),
          startLive: dG({
            baselineTime: (PP, JP) => (PP.timer.start(), "TO_LIVE" === JP.type && JP.payload.baselineTime ? JP.payload.baselineTime : Date.now())
          }),
          addEvent: dG(((PP, JP) => {
            const {
              baselineTime: AP,
              timer: fP,
              events: sP
            } = PP;
            if ("ADD_EVENT" === JP.type) {
              const {
                event: PP
              } = JP.payload;
              NG(PP, AP);
              let SP = sP.length - 1;
              if (!sP[SP] || sP[SP].timestamp <= PP.timestamp) sP.push(PP);
              else {
                let JP = -1,
                  RP = 0;
                for (; RP <= SP;) {
                  const JP = Math.floor((RP + SP) / 2);
                  sP[JP].timestamp <= PP.timestamp ? RP = JP + 1 : SP = JP - 1
                } - 1 === JP && (JP = RP), sP.splice(JP, 0, PP)
              }
              const GP = PP.timestamp < AP,
                lP = RP(PP, GP);
              GP ? lP() : fP.isActive() && fP.addAction({
                doAction: () => {
                  lP()
                },
                delay: PP.delay
              })
            }
            return {
              ...PP,
              events: sP
            }
          }))
        }
      }))
    }
    const EG = new Map;

    function uG(PP, JP) {
      let RP = EG.get(PP);
      return RP || (RP = new Map, EG.set(PP, RP)), RP.has(JP) || RP.set(JP, []), RP.get(JP)
    }

    function Pl(PP, JP, RP) {
      return async AP => {
        if (AP && "object" === typeof AP && "rr_type" in AP) {
          if (RP && (RP.isUnchanged = !1), "ImageBitmap" === AP.rr_type && "args" in AP) {
            const fP = await Pl(PP, JP, RP)(AP.args);
            return await createImageBitmap.apply(null, fP)
          }
          if ("index" in AP) {
            if (RP || null === JP) return AP;
            const {
              rr_type: PP,
              index: fP
            } = AP;
            return uG(JP, PP)[fP]
          }
          if ("args" in AP) {
            const {
              rr_type: fP,
              args: sP
            } = AP;
            return new(0, window[fP])(...await Promise.all(sP.map(Pl(PP, JP, RP))))
          }
          if ("base64" in AP) return function(PP) {
            var JP, RP, AP, fP, sP, SP = .75 * PP.length,
              GP = PP.length,
              lP = 0;
            "=" === PP[PP.length - 1] && (SP--, "=" === PP[PP.length - 2] && SP--);
            var wP = new ArrayBuffer(SP),
              IP = new Uint8Array(wP);
            for (JP = 0; JP < GP; JP += 4) RP = gG[PP.charCodeAt(JP)], AP = gG[PP.charCodeAt(JP + 1)], fP = gG[PP.charCodeAt(JP + 2)], sP = gG[PP.charCodeAt(JP + 3)], IP[lP++] = RP << 2 | AP >> 4, IP[lP++] = (15 & AP) << 4 | fP >> 2, IP[lP++] = (3 & fP) << 6 | 63 & sP;
            return wP
          }(AP.base64);
          if ("src" in AP) {
            const JP = PP.get(AP.src);
            if (JP) return JP;
            {
              const JP = new Image;
              return JP.src = AP.src, PP.set(AP.src, JP), JP
            }
          }
          if ("data" in AP && "Blob" === AP.rr_type) {
            const fP = await Promise.all(AP.data.map(Pl(PP, JP, RP)));
            return new Blob(fP, {
              type: AP.type
            })
          }
        } else if (Array.isArray(AP)) {
          return await Promise.all(AP.map(Pl(PP, JP, RP)))
        }
        return AP
      }
    }
    const Jl = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Rl(PP) {
      let {
        mutation: JP,
        target: RP,
        type: AP,
        imageMap: fP,
        errorHandler: sP
      } = PP;
      try {
        const PP = function(PP, JP) {
          try {
            return JP === cS.WebGL ? PP.getContext("webgl") || PP.getContext("experimental-webgl") : PP.getContext("webgl2")
          } catch (RP) {
            return null
          }
        }(RP, AP);
        if (!PP) return;
        if (JP.setter) return void(PP[JP.property] = JP.args[0]);
        const sP = PP[JP.property],
          SP = await Promise.all(JP.args.map(Pl(fP, PP)));
        ! function(PP, JP) {
          if (!(null == JP ? void 0 : JP.constructor)) return;
          const {
            name: RP
          } = JP.constructor;
          if (!Jl.includes(RP)) return;
          const AP = uG(PP, RP);
          AP.includes(JP) || AP.push(JP)
        }(PP, sP.apply(PP, SP))
      } catch (SP) {
        sP(JP, SP)
      }
    }
    async function Al(PP) {
      let {
        event: JP,
        mutation: RP,
        target: AP,
        imageMap: fP,
        canvasEventMap: sP,
        errorHandler: SP
      } = PP;
      try {
        const PP = sP.get(JP) || RP,
          GP = "commands" in PP ? PP.commands : [PP];
        if ([cS.WebGL, cS.WebGL2].includes(RP.type)) {
          for (let PP = 0; PP < GP.length; PP++) {
            const JP = GP[PP];
            await Rl({
              mutation: JP,
              type: RP.type,
              target: AP,
              imageMap: fP,
              errorHandler: SP
            })
          }
          return
        }
        await async function(PP) {
          let {
            event: JP,
            mutations: RP,
            target: AP,
            imageMap: fP,
            errorHandler: sP
          } = PP;
          const SP = AP.getContext("2d");
          if (!SP) return void sP(RP[0], new Error("Canvas context is null"));
          const GP = RP.map((async PP => Promise.all(PP.args.map(Pl(fP, SP)))));
          (await Promise.all(GP)).forEach(((PP, AP) => {
            const GP = RP[AP];
            try {
              if (GP.setter) return void(SP[GP.property] = GP.args[0]);
              const RP = SP[GP.property];
              "drawImage" === GP.property && "string" === typeof GP.args[0] ? (fP.get(JP), RP.apply(SP, GP.args)) : RP.apply(SP, PP)
            } catch (lP) {
              sP(GP, lP)
            }
          }))
        }({
          event: JP,
          mutations: GP,
          target: AP,
          imageMap: fP,
          errorHandler: SP
        })
      } catch (GP) {
        SP(RP, GP)
      }
    }
    class fl {
      constructor(PP) {
        sP(this, "mediaMap", new Map), sP(this, "warn"), sP(this, "service"), sP(this, "speedService"), sP(this, "emitter"), sP(this, "getCurrentTime"), sP(this, "metadataCallbackMap", new Map), this.warn = PP.warn, this.service = PP.service, this.speedService = PP.speedService, this.emitter = PP.emitter, this.getCurrentTime = PP.getCurrentTime, this.emitter.on(kS.Start, this.start.bind(this)), this.emitter.on(kS.SkipStart, this.start.bind(this)), this.emitter.on(kS.Pause, this.pause.bind(this)), this.emitter.on(kS.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((JP, RP) => {
          this.syncTargetWithState(RP), PP.pause && RP.pause()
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
      seekTo(PP) {
        let {
          time: JP,
          target: RP,
          mediaState: AP
        } = PP;
        if (AP.isPlaying) {
          const PP = (JP - AP.lastInteractionTimeOffset) / 1e3 * AP.playbackRate,
            fP = "duration" in RP && RP.duration;
          if (Number.isNaN(fP)) return void this.waitForMetadata(RP);
          let sP = AP.currentTimeAtLastInteraction + PP;
          RP.loop && !1 !== fP && (sP %= fP), RP.currentTime = sP
        } else RP.pause(), RP.currentTime = AP.currentTimeAtLastInteraction
      }
      waitForMetadata(PP) {
        if (this.metadataCallbackMap.has(PP)) return;
        if (!("addEventListener" in PP)) return;
        const JP = () => {
          this.metadataCallbackMap.delete(PP);
          const JP = this.mediaMap.get(PP);
          JP && this.seekTo({
            time: this.getCurrentTime(),
            target: PP,
            mediaState: JP
          })
        };
        this.metadataCallbackMap.set(PP, JP), PP.addEventListener("loadedmetadata", JP, {
          once: !0
        })
      }
      getMediaStateFromMutation(PP) {
        let {
          target: JP,
          timeOffset: RP,
          mutation: AP
        } = PP;
        const fP = this.mediaMap.get(JP),
          {
            type: sP,
            playbackRate: SP,
            currentTime: GP,
            muted: lP,
            volume: wP,
            loop: IP
          } = AP;
        return {
          isPlaying: sP === FS.Play || sP !== FS.Pause && ((null == fP ? void 0 : fP.isPlaying) || null !== JP.getAttribute("autoplay")),
          currentTimeAtLastInteraction: GP ?? (null == fP ? void 0 : fP.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: RP,
          playbackRate: SP ?? (null == fP ? void 0 : fP.playbackRate) ?? 1,
          volume: wP ?? (null == fP ? void 0 : fP.volume) ?? 1,
          muted: lP ?? (null == fP ? void 0 : fP.muted) ?? null === JP.getAttribute("muted"),
          loop: IP ?? (null == fP ? void 0 : fP.loop) ?? null === JP.getAttribute("loop")
        }
      }
      syncTargetWithState(PP) {
        const JP = this.mediaMap.get(PP);
        if (!JP) return;
        const {
          muted: RP,
          loop: AP,
          volume: fP,
          isPlaying: sP
        } = JP, SP = this.service.state.matches("paused"), GP = JP.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: PP,
            mediaState: JP
          }), PP.volume !== fP && (PP.volume = fP), PP.muted = RP, PP.loop = AP, PP.playbackRate !== GP && (PP.playbackRate = GP), sP && !SP ? PP.play() : PP.pause()
        } catch (lP) {
          this.warn(`Failed to replay media interactions: ${lP.message||lP}`)
        }
      }
      addMediaElements(PP, JP, RP) {
        if (!["AUDIO", "VIDEO"].includes(PP.nodeName)) return;
        const AP = PP,
          fP = RP.getMeta(AP);
        if (!fP || !("attributes" in fP)) return;
        const sP = this.service.state.matches("paused"),
          SP = fP.attributes;
        let GP = !1;
        GP = SP.rr_mediaState ? "played" === SP.rr_mediaState : null !== AP.getAttribute("autoplay"), GP && sP && AP.pause();
        let lP = 1;
        "number" === typeof SP.rr_mediaPlaybackRate && (lP = SP.rr_mediaPlaybackRate);
        let wP = !1;
        wP = "boolean" === typeof SP.rr_mediaMuted ? SP.rr_mediaMuted : null !== AP.getAttribute("muted");
        let IP = !1;
        IP = "boolean" === typeof SP.rr_mediaLoop ? SP.rr_mediaLoop : null !== AP.getAttribute("loop");
        let gP = 1;
        "number" === typeof SP.rr_mediaVolume && (gP = SP.rr_mediaVolume);
        let jP = 0;
        "number" === typeof SP.rr_mediaCurrentTime && (jP = SP.rr_mediaCurrentTime), this.mediaMap.set(AP, {
          isPlaying: GP,
          currentTimeAtLastInteraction: jP,
          lastInteractionTimeOffset: JP,
          playbackRate: lP,
          volume: gP,
          muted: wP,
          loop: IP
        }), this.syncTargetWithState(AP)
      }
      mediaMutation(PP) {
        let {
          target: JP,
          timeOffset: RP,
          mutation: AP
        } = PP;
        this.mediaMap.set(JP, this.getMediaStateFromMutation({
          target: JP,
          timeOffset: RP,
          mutation: AP
        })), this.syncTargetWithState(JP)
      }
      isSupportedMediaElement(PP) {
        return ["AUDIO", "VIDEO"].includes(PP.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function sl(PP, JP) {
      if ("DIALOG" !== PP.nodeName || PP instanceof As) return;
      const RP = PP,
        AP = RP.open,
        fP = AP && RP.matches("dialog:modal"),
        sP = RP.getAttribute("rr_open_mode"),
        SP = "string" === typeof(null == JP ? void 0 : JP.attributes.open) || "string" === typeof RP.getAttribute("open"),
        GP = "modal" === sP;
      AP && !(fP && "non-modal" === sP || !fP && GP) || (RP.isConnected ? (AP && RP.close(), SP && (GP ? RP.showModal() : RP.show())) : console.warn("dialog is not attached to the dom", RP))
    }

    function Sl(PP, JP) {
      if ("DIALOG" !== PP.nodeName || PP instanceof As) return;
      const RP = PP;
      RP.isConnected ? null === JP.attributes.open && (RP.removeAttribute("open"), RP.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", RP)
    }
    const Gl = function(PP) {
        return {
          all: PP = PP || new Map,
          on: function(JP, RP) {
            var AP = PP.get(JP);
            AP ? AP.push(RP) : PP.set(JP, [RP])
          },
          off: function(JP, RP) {
            var AP = PP.get(JP);
            AP && (RP ? AP.splice(AP.indexOf(RP) >>> 0, 1) : PP.set(JP, []))
          },
          emit: function(JP, RP) {
            var AP = PP.get(JP);
            AP && AP.slice().map((function(PP) {
              PP(RP)
            })), (AP = PP.get("*")) && AP.slice().map((function(PP) {
              PP(JP, RP)
            }))
          }
        }
      },
      ll = "[replayer]",
      wl = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Il(PP) {
      return PP.type == rS.IncrementalSnapshot && (PP.data.source == XS.TouchMove || PP.data.source == XS.MouseInteraction && PP.data.type == oS.TouchStart)
    }
    class gl {
      constructor(PP, JP) {
        var RP = this;
        if (sP(this, "wrapper"), sP(this, "iframe"), sP(this, "UNSAFE_replayCanvas", !1), sP(this, "service"), sP(this, "speedService"), sP(this, "config"), sP(this, "usingVirtualDom", !1), sP(this, "virtualDom", new Ys), sP(this, "mouse"), sP(this, "mouseTail", null), sP(this, "tailPositions", []), sP(this, "emitter", Gl()), sP(this, "nextUserInteractionEvent"), sP(this, "legacy_missingNodeRetryMap", {}), sP(this, "cache", VR()), sP(this, "imageMap", new Map), sP(this, "canvasEventMap", new Map), sP(this, "mirror", YP()), sP(this, "styleMirror", new YS), sP(this, "mediaManager"), sP(this, "firstFullSnapshot", null), sP(this, "newDocumentQueue", []), sP(this, "mousePos", null), sP(this, "touchActive", null), sP(this, "lastMouseDownEvent", null), sP(this, "lastHoveredRootNode"), sP(this, "lastSelectionData", null), sP(this, "constructedStyleMutations", []), sP(this, "adoptedStyleSheets", []), sP(this, "handleResize", (PP => {
            this.iframe.style.display = "inherit";
            for (const JP of [this.mouseTail, this.iframe]) JP && (JP.setAttribute("width", String(PP.width)), JP.setAttribute("height", String(PP.height)))
          })), sP(this, "applyEventsSynchronously", (PP => {
            for (const JP of PP) {
              switch (JP.type) {
                case rS.DomContentLoaded:
                case rS.Load:
                  continue;
                case rS.FullSnapshot:
                case rS.Meta:
                case rS.Plugin:
                case rS.IncrementalSnapshot:
              }
              this.getCastFn(JP, !0)()
            }
          })), sP(this, "getCastFn", (function(PP) {
            let JP, AP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (PP.type) {
              case rS.DomContentLoaded:
              case rS.Load:
                break;
              case rS.Custom:
                JP = () => {
                  RP.emitter.emit(kS.CustomEvent, PP)
                };
                break;
              case rS.Meta:
                JP = () => RP.emitter.emit(kS.Resize, {
                  width: PP.data.width,
                  height: PP.data.height
                });
                break;
              case rS.FullSnapshot:
                JP = () => {
                  var JP;
                  if (RP.firstFullSnapshot) {
                    if (RP.firstFullSnapshot === PP) return void(RP.firstFullSnapshot = !0)
                  } else RP.firstFullSnapshot = !0;
                  RP.mediaManager.reset(), RP.styleMirror.reset(), RP.rebuildFullSnapshot(PP, AP), null == (JP = RP.iframe.contentWindow) || JP.scrollTo(PP.data.initialOffset)
                };
                break;
              case rS.IncrementalSnapshot:
                JP = () => {
                  if (RP.applyIncremental(PP, AP), !AP && (PP === RP.nextUserInteractionEvent && (RP.nextUserInteractionEvent = null, RP.backToNormal()), RP.config.skipInactive && !RP.nextUserInteractionEvent)) {
                    for (const JP of RP.service.state.context.events)
                      if (!(JP.timestamp <= PP.timestamp) && RP.isUserInteraction(JP)) {
                        JP.delay - PP.delay > RP.config.inactivePeriodThreshold * RP.speedService.state.context.timer.speed && (RP.nextUserInteractionEvent = JP);
                        break
                      } if (RP.nextUserInteractionEvent) {
                      const JP = RP.nextUserInteractionEvent.delay - PP.delay,
                        AP = {
                          speed: Math.min(Math.round(JP / 5e3), RP.config.maxSpeed)
                        };
                      RP.speedService.send({
                        type: "FAST_FORWARD",
                        payload: AP
                      }), RP.emitter.emit(kS.SkipStart, AP)
                    }
                  }
                }
            }
            return () => {
              JP && JP();
              for (const JP of RP.config.plugins || []) JP.handler && JP.handler(PP, AP, {
                replayer: RP
              });
              RP.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: PP
                }
              });
              const fP = RP.service.state.context.events.length - 1;
              if (!RP.config.liveMode && PP === RP.service.state.context.events[fP]) {
                const JP = () => {
                  fP < RP.service.state.context.events.length - 1 || (RP.backToNormal(), RP.service.send("END"), RP.emitter.emit(kS.Finish))
                };
                let AP = 50;
                PP.type === rS.IncrementalSnapshot && PP.data.source === XS.MouseMove && PP.data.positions.length && (AP += Math.max(0, -PP.data.positions[0].timeOffset)), setTimeout(JP, AP)
              }
              RP.emitter.emit(kS.EventCast, PP)
            }
          })), !(null == JP ? void 0 : JP.liveMode) && PP.length < 2) throw new Error("Replayer need at least 2 events.");
        const AP = {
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
          mouseTail: wl,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, AP, JP), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(kS.Resize, this.handleResize), this.setupDom();
        for (const sP of this.config.plugins || []) sP.getMirror && sP.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(kS.Flush, (() => {
          if (this.usingVirtualDom) {
            const RP = {
              mirror: this.mirror,
              applyCanvas: (PP, JP, RP) => {
                Al({
                  event: PP,
                  mutation: JP,
                  target: RP,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (PP, JP) => {
                PP.source === XS.StyleSheetRule ? this.applyStyleSheetRule(PP, JP) : PP.source === XS.StyleDeclaration && this.applyStyleDeclaration(PP, JP)
              },
              afterAppend: (PP, JP) => {
                for (const RP of this.config.plugins || []) RP.onBuild && RP.onBuild(PP, {
                  id: JP,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              ns(this.iframe.contentDocument, this.virtualDom, RP, this.virtualDom.mirror)
            } catch (PP) {
              this.warn(PP)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const PP in this.legacy_missingNodeRetryMap) try {
                const JP = this.legacy_missingNodeRetryMap[PP],
                  AP = Ts(JP.node, this.mirror, this.virtualDom.mirror);
                ns(AP, JP.node, RP, this.virtualDom.mirror), JP.node = AP
              } catch (JP) {
                this.warn(JP)
              }
            this.constructedStyleMutations.forEach((PP => {
              this.applyStyleSheetMutation(PP)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((PP => {
              this.applyAdoptedStyleSheet(PP)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [PP, JP] = this.lastMouseDownEvent;
            PP.dispatchEvent(JP)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(kS.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const fP = new oG([], {
          speed: this.config.speed
        });
        this.service = VG({
          events: PP.map((PP => JP && JP.unpackFn ? JP.unpackFn(PP) : PP)).sort(((PP, JP) => PP.timestamp - JP.timestamp)),
          timer: fP,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((PP => {
          this.emitter.emit(kS.StateChange, {
            player: PP
          })
        })), this.speedService = bG(UG({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: fP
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
            setSpeed: (PP, JP) => {
              "payload" in JP && PP.timer.setSpeed(JP.payload.speed)
            },
            recordSpeed: dG({
              normalSpeed: PP => PP.timer.speed
            }),
            restoreSpeed: PP => {
              PP.timer.setSpeed(PP.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((PP => {
          this.emitter.emit(kS.StateChange, {
            speed: PP
          })
        })), this.mediaManager = new fl({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const SP = this.service.state.context.events.find((PP => PP.type === rS.Meta)),
          GP = this.service.state.context.events.find((PP => PP.type === rS.FullSnapshot));
        if (SP) {
          const {
            width: PP,
            height: JP
          } = SP.data;
          setTimeout((() => {
            this.emitter.emit(kS.Resize, {
              width: PP,
              height: JP
            })
          }), 0)
        }
        GP && setTimeout((() => {
          var PP;
          this.firstFullSnapshot || (this.firstFullSnapshot = GP, this.rebuildFullSnapshot(GP), null == (PP = this.iframe.contentWindow) || PP.scrollTo(GP.data.initialOffset))
        }), 1), this.service.state.context.events.find(Il) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(PP, JP) {
        return this.emitter.on(PP, JP), this
      }
      off(PP, JP) {
        return this.emitter.off(PP, JP), this
      }
      setConfig(PP) {
        Object.keys(PP).forEach((JP => {
          PP[JP], this.config[JP] = PP[JP]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof PP.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: PP.speed
          }
        }), "undefined" !== typeof PP.mouseTail && (!1 === PP.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const PP = this.service.state.context.events[0],
          JP = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: PP.timestamp,
          endTime: JP.timestamp,
          totalTime: JP.timestamp - PP.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: PP,
          events: JP
        } = this.service.state.context;
        return PP - JP[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var JP, RP;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: PP
          }
        }), null == (RP = null == (JP = this.iframe.contentDocument) ? void 0 : JP.getElementsByTagName("html")[0]) || RP.classList.remove("rrweb-paused"), this.emitter.emit(kS.Start)
      }
      pause(PP) {
        var JP, RP;
        void 0 === PP && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof PP && (this.play(PP), this.service.send({
          type: "PAUSE"
        })), null == (RP = null == (JP = this.iframe.contentDocument) ? void 0 : JP.getElementsByTagName("html")[0]) || RP.classList.add("rrweb-paused"), this.emitter.emit(kS.Pause)
      }
      resume() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(PP), this.emitter.emit(kS.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(kS.Destroy)
      }
      startLive(PP) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: PP
          }
        })
      }
      addEvent(PP) {
        const JP = this.config.unpackFn ? this.config.unpackFn(PP) : PP;
        Il(JP) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: JP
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
        this.cache = VR()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(PP) {
          var JP;
          if (!PP.root.isConnected) throw new Error(ER);
          const RP = PP.root.ownerDocument.createElement("iframe");
          for (const [fP, sP] of Object.entries(PP.iframeAttributes || {})) "sandbox" !== fP && RP.setAttribute(fP, sP);
          RP.setAttribute("sandbox", "allow-same-origin"), PP.root.appendChild(RP);
          const AP = RP.contentDocument;
          if (!AP || !RP.contentWindow) throw null == (JP = RP.parentNode) || JP.removeChild(RP), new Error(ER);
          return uR.add(AP), RP
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (XG(this.iframe.contentWindow, this.iframe.contentDocument), pS(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const RP = [],
          AP = new Set,
          fP = (JP, fP) => {
            if ("DIALOG" === JP.nodeName && AP.add(JP), this.collectIframeAndAttachDocument(RP, JP), this.mediaManager.isSupportedMediaElement(JP)) {
              const {
                events: RP
              } = this.service.state.context;
              this.mediaManager.addMediaElements(JP, PP.timestamp - RP[0].timestamp, this.mirror)
            }
            for (const PP of this.config.plugins || []) PP.onBuild && PP.onBuild(JP, {
              id: fP,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), fA(PP.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: fP,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), fP(this.iframe.contentDocument, PP.data.node.id);
        for (const {
            mutationInQueue: GP,
            builtNode: lP
          }
          of RP) this.attachDocumentToIframe(GP, lP), this.newDocumentQueue = this.newDocumentQueue.filter((PP => PP !== GP));
        const {
          documentElement: sP,
          head: SP
        } = this.iframe.contentDocument;
        this.insertStyleRules(sP, SP), AP.forEach((PP => sl(PP))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(kS.FullsnapshotRebuilded, PP), JP || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(PP, JP) {
        var RP;
        const AP = (fP = this.config.blockClass, [`.${fP} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var fP;
        if (this.config.pauseAnimation && AP.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), AP.length)
          if (this.usingVirtualDom) {
            const RP = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(RP, ds(RP, this.virtualDom.unserializedId)), PP.insertBefore(RP, JP), RP.rules.push({
              source: XS.StyleSheetRule,
              adds: AP.map(((PP, JP) => ({
                rule: PP,
                index: JP
              })))
            })
          } else {
            const fP = document.createElement("style");
            PP.insertBefore(fP, JP);
            for (let PP = 0; PP < AP.length; PP++) null == (RP = fP.sheet) || RP.insertRule(AP[PP], PP)
          }
      }
      attachDocumentToIframe(PP, JP) {
        const RP = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          AP = [],
          fP = new Set,
          sP = (PP, sP) => {
            "DIALOG" === PP.nodeName && fP.add(PP), this.collectIframeAndAttachDocument(AP, PP);
            const SP = RP.getMeta(PP);
            if ((null == SP ? void 0 : SP.type) === qS.Element && "HTML" === (null == SP ? void 0 : SP.tagName.toUpperCase())) {
              const {
                documentElement: PP,
                head: RP
              } = JP.contentDocument;
              this.insertStyleRules(PP, RP)
            }
            if (!this.usingVirtualDom)
              for (const JP of this.config.plugins || []) JP.onBuild && JP.onBuild(PP, {
                id: sP,
                replayer: this
              })
          };
        AA(PP.node, {
          doc: JP.contentDocument,
          mirror: RP,
          hackCss: !0,
          skipChild: !1,
          afterAppend: sP,
          cache: this.cache
        }), sP(JP.contentDocument, PP.node.id);
        for (const {
            mutationInQueue: SP,
            builtNode: GP
          }
          of AP) this.attachDocumentToIframe(SP, GP), this.newDocumentQueue = this.newDocumentQueue.filter((PP => PP !== SP));
        fP.forEach((PP => sl(PP)))
      }
      collectIframeAndAttachDocument(PP, JP) {
        if (HS(JP, this.mirror)) {
          const RP = this.newDocumentQueue.find((PP => PP.parentId === this.mirror.getId(JP)));
          RP && PP.push({
            mutationInQueue: RP,
            builtNode: JP
          })
        }
      }
      waitForStylesheetLoad() {
        var PP;
        const JP = null == (PP = this.iframe.contentDocument) ? void 0 : PP.head;
        if (JP) {
          const PP = new Set;
          let RP, AP = this.service.state;
          const fP = () => {
            AP = this.service.state
          };
          this.emitter.on(kS.Start, fP), this.emitter.on(kS.Pause, fP);
          const sP = () => {
            this.emitter.off(kS.Start, fP), this.emitter.off(kS.Pause, fP)
          };
          JP.querySelectorAll('link[rel="stylesheet"]').forEach((JP => {
            JP.sheet || (PP.add(JP), JP.addEventListener("load", (() => {
              PP.delete(JP), 0 === PP.size && -1 !== RP && (AP.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(kS.LoadStylesheetEnd), RP && clearTimeout(RP), sP())
            })))
          })), PP.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(kS.LoadStylesheetStart), RP = setTimeout((() => {
            AP.matches("playing") && this.play(this.getCurrentTime()), RP = -1, sP()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const PP = [];
        for (const JP of this.service.state.context.events)
          if (JP.type === rS.IncrementalSnapshot && JP.data.source === XS.CanvasMutation) {
            PP.push(this.deserializeAndPreloadCanvasEvents(JP.data, JP));
            ("commands" in JP.data ? JP.data.commands : [JP.data]).forEach((PP => {
              this.preloadImages(PP, JP)
            }))
          } return Promise.all(PP)
      }
      preloadImages(PP, JP) {
        if ("drawImage" === PP.property && "string" === typeof PP.args[0] && !this.imageMap.has(JP)) {
          const PP = document.createElement("canvas"),
            JP = PP.getContext("2d"),
            RP = null == JP ? void 0 : JP.createImageData(PP.width, PP.height);
          null == JP || JP.putImageData(RP, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(PP, JP) {
        if (!this.canvasEventMap.has(JP)) {
          const RP = {
            isUnchanged: !0
          };
          if ("commands" in PP) {
            const AP = await Promise.all(PP.commands.map((async PP => {
              const JP = await Promise.all(PP.args.map(Pl(this.imageMap, null, RP)));
              return {
                ...PP,
                args: JP
              }
            })));
            !1 === RP.isUnchanged && this.canvasEventMap.set(JP, {
              ...PP,
              commands: AP
            })
          } else {
            const AP = await Promise.all(PP.args.map(Pl(this.imageMap, null, RP)));
            !1 === RP.isUnchanged && this.canvasEventMap.set(JP, {
              ...PP,
              args: AP
            })
          }
        }
      }
      applyIncremental(PP, JP) {
        var RP, AP, fP;
        const {
          data: sP
        } = PP;
        switch (sP.source) {
          case XS.Mutation:
            try {
              this.applyMutation(sP, JP)
            } catch (SP) {
              this.warn(`Exception in mutation ${SP.message||SP}`, sP)
            }
            break;
          case XS.Drag:
          case XS.TouchMove:
          case XS.MouseMove:
            if (JP) {
              const PP = sP.positions[sP.positions.length - 1];
              this.mousePos = {
                x: PP.x,
                y: PP.y,
                id: PP.id,
                debugData: sP
              }
            } else sP.positions.forEach((RP => {
              const AP = {
                doAction: () => {
                  this.moveAndHover(RP.x, RP.y, RP.id, JP, sP)
                },
                delay: RP.timeOffset + PP.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(AP)
            })), this.timer.addAction({
              doAction() {},
              delay: PP.delay - (null == (RP = sP.positions[0]) ? void 0 : RP.timeOffset)
            });
            break;
          case XS.MouseInteraction: {
            if (-1 === sP.id) break;
            const PP = new Event(WP(oS[sP.type])),
              RP = this.mirror.hSP(sP.id);
            if (!RP) return this.debugNodeNotFound(sP, sP.id);
            this.emitter.emit(kS.MouseInteraction, {
              type: sP.type,
              target: RP
            });
            const {
              triggerFocus: AP
            } = this.config;
            switch (sP.type) {
              case oS.Blur:
                "blur" in RP && RP.blur();
                break;
              case oS.Focus:
                AP && RP.focus && RP.focus({
                  preventScroll: !0
                });
                break;
              case oS.Click:
              case oS.TouchStart:
              case oS.TouchEnd:
              case oS.MouseDown:
              case oS.MouseUp:
                JP ? (sP.type === oS.TouchStart ? this.touchActive = !0 : sP.type === oS.TouchEnd && (this.touchActive = !1), sP.type === oS.MouseDown ? this.lastMouseDownEvent = [RP, PP] : sP.type === oS.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: sP.x || 0,
                  y: sP.y || 0,
                  id: sP.id,
                  debugData: sP
                }) : (sP.type === oS.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(sP.x || 0, sP.y || 0, sP.id, JP, sP), sP.type === oS.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : sP.type === oS.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : sP.type === oS.TouchEnd ? this.mouse.classList.remove("touch-active") : RP.dispatchEvent(PP));
                break;
              case oS.TouchCancel:
                JP ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                RP.dispatchEvent(PP)
            }
            break
          }
          case XS.Scroll:
            if (-1 === sP.id) break;
            if (this.usingVirtualDom) {
              const PP = this.virtualDom.mirror.hSP(sP.id);
              if (!PP) return this.debugNodeNotFound(sP, sP.id);
              PP.scrollData = sP;
              break
            }
            this.applyScroll(sP, JP);
            break;
          case XS.ViewportResize:
            this.emitter.emit(kS.Resize, {
              width: sP.width,
              height: sP.height
            });
            break;
          case XS.Input:
            if (-1 === sP.id) break;
            if (this.usingVirtualDom) {
              const PP = this.virtualDom.mirror.hSP(sP.id);
              if (!PP) return this.debugNodeNotFound(sP, sP.id);
              PP.inputData = sP;
              break
            }
            this.applyInput(sP);
            break;
          case XS.MediaInteraction: {
            const JP = this.usingVirtualDom ? this.virtualDom.mirror.hSP(sP.id) : this.mirror.hSP(sP.id);
            if (!JP) return this.debugNodeNotFound(sP, sP.id);
            const RP = JP,
              {
                events: AP
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: RP,
              timeOffset: PP.timestamp - AP[0].timestamp,
              mutation: sP
            });
            break
          }
          case XS.StyleSheetRule:
          case XS.StyleDeclaration:
            this.usingVirtualDom ? sP.styleId ? this.constructedStyleMutations.push(sP) : sP.id && (null == (AP = this.virtualDom.mirror.hSP(sP.id)) || AP.rules.push(sP)) : this.applyStyleSheetMutation(sP);
            break;
          case XS.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const JP = this.virtualDom.mirror.hSP(sP.id);
              if (!JP) return this.debugNodeNotFound(sP, sP.id);
              JP.canvasMutations.push({
                event: PP,
                mutation: sP
              })
            } else {
              const JP = this.mirror.hSP(sP.id);
              if (!JP) return this.debugNodeNotFound(sP, sP.id);
              Al({
                event: PP,
                mutation: sP,
                target: JP,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case XS.Font:
            try {
              const PP = new FontFace(sP.family, sP.buffer ? new Uint8Array(JSON.parse(sP.fontSource)) : sP.fontSource, sP.descriptors);
              null == (fP = this.iframe.contentDocument) || fP.fonts.add(PP)
            } catch (SP) {
              this.warn(SP)
            }
            break;
          case XS.Selection:
            if (JP) {
              this.lastSelectionData = sP;
              break
            }
            this.applySelection(sP);
            break;
          case XS.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(sP) : this.applyAdoptedStyleSheet(sP)
        }
      }
      applyMutation(PP, JP) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && JP && (this.usingVirtualDom = !0, qs(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const lP in this.legacy_missingNodeRetryMap) try {
            const PP = this.legacy_missingNodeRetryMap[lP],
              JP = ks(PP.node, this.virtualDom, this.mirror);
            JP && (PP.node = JP)
          } catch (GP) {
            this.warn(GP)
          }
        const RP = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        PP.removes = PP.removes.filter((JP => !!RP.hSP(JP.id) || (this.warnNodeNotFound(PP, JP.id), !1))), PP.removes.forEach((JP => {
          var AP;
          const fP = RP.hSP(JP.id);
          if (!fP) return;
          let sP = RP.hSP(JP.parentId);
          if (!sP) return this.warnNodeNotFound(PP, JP.parentId);
          if (JP.isShadow && DS(sP) && (sP = sP.shadowRoot), RP.removeNodeFromMap(fP), sP) try {
            sP.removeChild(fP), this.usingVirtualDom && "#text" === fP.nodeName && "STYLE" === sP.nodeName && (null == (AP = sP.rules) ? void 0 : AP.length) > 0 && (sP.rules = [])
          } catch (GP) {
            if (!(GP instanceof DOMException)) throw GP;
            this.warn("parent could not remove child in mutation", sP, fP, PP)
          }
        }));
        const AP = {
            ...this.legacy_missingNodeRetryMap
          },
          fP = [],
          sP = PP => {
            var JP, sP;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let SP = RP.hSP(PP.parentId);
            if (!SP) return PP.node.type === qS.Document ? this.newDocumentQueue.push(PP) : fP.push(PP);
            PP.node.isShadow && (DS(SP) || SP.attachShadow({
              mode: "open"
            }), SP = SP.shadowRoot);
            let GP = null,
              lP = null;
            if (PP.previousId && (GP = RP.hSP(PP.previousId)), PP.nextId && (lP = RP.hSP(PP.nextId)), (PP => {
                let JP = null;
                return PP.nextId && (JP = RP.hSP(PP.nextId)), null !== PP.nextId && void 0 !== PP.nextId && -1 !== PP.nextId && !JP
              })(PP)) return fP.push(PP);
            if (PP.node.rootId && !RP.hSP(PP.node.rootId)) return;
            const wP = PP.node.rootId ? RP.hSP(PP.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (HS(SP, RP)) return void this.attachDocumentToIframe(PP, SP);
            const IP = (PP, JP) => {
                if (!this.usingVirtualDom) {
                  sl(PP);
                  for (const RP of this.config.plugins || []) RP.onBuild && RP.onBuild(PP, {
                    id: JP,
                    replayer: this
                  })
                }
              },
              gP = AA(PP.node, {
                doc: wP,
                mirror: RP,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: IP
              });
            if (-1 === PP.previousId || -1 === PP.nextId) return void(AP[PP.node.id] = {
              node: gP,
              mutation: PP
            });
            const jP = RP.getMeta(SP);
            if (jP && jP.type === qS.Element && PP.node.type === qS.Text) {
              const PP = Array.isArray(SP.childNodes) ? SP.childNodes : Array.from(SP.childNodes);
              if ("textarea" === jP.tagName)
                for (const JP of PP) JP.nodeType === SP.TEXT_NODE && SP.removeChild(JP);
              else if ("style" === jP.tagName && 1 === PP.length)
                for (const JP of PP) JP.nodeType !== SP.TEXT_NODE || RP.hasNode(JP) || (gP.textContent = JP.textContent, SP.removeChild(JP))
            } else if ((null == jP ? void 0 : jP.type) === qS.Document) {
              const RP = SP;
              PP.node.type === qS.DocumentType && (null == (JP = RP.childNodes[0]) ? void 0 : JP.nodeType) === Node.DOCUMENT_TYPE_NODE && RP.removeChild(RP.childNodes[0]), "HTML" === gP.nodeName && RP.documentElement && RP.removeChild(RP.documentElement)
            }
            if (GP && GP.nextSibling && GP.nextSibling.parentNode ? SP.insertBefore(gP, GP.nextSibling) : lP && lP.parentNode ? SP.contains(lP) ? SP.insertBefore(gP, lP) : SP.insertBefore(gP, null) : SP.appendChild(gP), IP(gP, PP.node.id), this.usingVirtualDom && "#text" === gP.nodeName && "STYLE" === SP.nodeName && (null == (sP = SP.rules) ? void 0 : sP.length) > 0 && (SP.rules = []), HS(gP, this.mirror)) {
              const PP = this.mirror.getId(gP),
                JP = this.newDocumentQueue.find((JP => JP.parentId === PP));
              JP && (this.attachDocumentToIframe(JP, gP), this.newDocumentQueue = this.newDocumentQueue.filter((PP => PP !== JP)))
            }(PP.previousId || PP.nextId) && this.legacy_resolveMissingNode(AP, SP, gP, PP)
          };
        PP.adds.forEach((PP => {
          sP(PP)
        }));
        const SP = Date.now();
        for (; fP.length;) {
          const PP = xS(fP);
          if (fP.length = 0, Date.now() - SP > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", PP);
            break
          }
          for (const JP of PP) {
            RP.hSP(JP.value.parentId) ? LS(JP, (PP => {
              sP(PP)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", JP)
          }
        }
        Object.keys(AP).length && Object.assign(this.legacy_missingNodeRetryMap, AP), aS(PP.texts).forEach((JP => {
          var AP;
          const fP = RP.hSP(JP.id);
          if (!fP) {
            if (PP.removes.find((PP => PP.id === JP.id))) return;
            return this.warnNodeNotFound(PP, JP.id)
          }
          const sP = fP.parentElement;
          if (JP.value && sP && "STYLE" === sP.tagName ? fP.textContent = bR(JP.value, this.cache) : fP.textContent = JP.value, this.usingVirtualDom) {
            const PP = fP.parentNode;
            (null == (AP = null == PP ? void 0 : PP.rules) ? void 0 : AP.length) > 0 && (PP.rules = [])
          }
        })), PP.attributes.forEach((JP => {
          var AP;
          const fP = RP.hSP(JP.id);
          if (!fP) {
            if (PP.removes.find((PP => PP.id === JP.id))) return;
            return this.warnNodeNotFound(PP, JP.id)
          }
          for (const PP in JP.attributes)
            if ("string" === typeof PP) {
              const SP = JP.attributes[PP];
              if (null === SP) fP.removeAttribute(PP), "open" === PP && Sl(fP, JP);
              else if ("string" === typeof SP) try {
                if ("_cssText" === PP && ("LINK" === fP.nodeName || "STYLE" === fP.nodeName)) try {
                  const PP = RP.getMeta(fP),
                    AP = AA({
                      ...PP,
                      attributes: {
                        ...PP.attributes,
                        ...JP.attributes
                      }
                    }, {
                      doc: fP.ownerDocument,
                      mirror: RP,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(PP.attributes, JP.attributes);
                  const sP = fP.nextSibling,
                    SP = fP.parentNode;
                  if (AP && SP) {
                    SP.removeChild(fP), SP.insertBefore(AP, sP), RP.replace(JP.id, AP);
                    break
                  }
                } catch (sP) {}
                if ("value" === PP && "TEXTAREA" === fP.nodeName) {
                  const PP = fP;
                  PP.childNodes.forEach((JP => PP.removeChild(JP)));
                  const JP = null == (AP = fP.ownerDocument) ? void 0 : AP.createTextNode(SP);
                  JP && PP.appendChild(JP)
                } else fP.setAttribute(PP, SP);
                "rr_open_mode" === PP && "DIALOG" === fP.nodeName && sl(fP, JP)
              } catch (GP) {
                this.warn("An error occurred may due to the checkout feature.", GP)
              } else if ("style" === PP) {
                const PP = SP,
                  JP = fP;
                for (const RP in PP)
                  if (!1 === PP[RP]) JP.style.removeProperty(RP);
                  else if (PP[RP] instanceof Array) {
                  const AP = PP[RP];
                  JP.style.setProperty(RP, AP[0], AP[1])
                } else {
                  const AP = PP[RP];
                  JP.style.setProperty(RP, AP)
                }
              }
            }
        }))
      }
      applyScroll(PP, JP) {
        var RP, AP;
        const fP = this.mirror.hSP(PP.id);
        if (!fP) return this.debugNodeNotFound(PP, PP.id);
        const sP = this.mirror.getMeta(fP);
        if (fP === this.iframe.contentDocument) null == (RP = this.iframe.contentWindow) || RP.scrollTo({
          top: PP.y,
          left: PP.x,
          behavior: JP ? "auto" : "smooth"
        });
        else if ((null == sP ? void 0 : sP.type) === qS.Document) null == (AP = fP.defaultView) || AP.scrollTo({
          top: PP.y,
          left: PP.x,
          behavior: JP ? "auto" : "smooth"
        });
        else try {
          fP.scrollTo({
            top: PP.y,
            left: PP.x,
            behavior: JP ? "auto" : "smooth"
          })
        } catch (SP) {}
      }
      applyInput(PP) {
        const JP = this.mirror.hSP(PP.id);
        if (!JP) return this.debugNodeNotFound(PP, PP.id);
        try {
          JP.checked = PP.isChecked, JP.value = PP.text
        } catch (RP) {}
      }
      applySelection(PP) {
        try {
          const JP = new Set,
            RP = PP.Dp.map((PP => {
              let {
                start: RP,
                startOffset: AP,
                end: fP,
                endOffset: sP
              } = PP;
              const SP = this.mirror.hSP(RP),
                GP = this.mirror.hSP(fP);
              if (!SP || !GP) return;
              const lP = new Range;
              lP.setStart(SP, AP), lP.setEnd(GP, sP);
              const wP = SP.ownerDocument,
                IP = null == wP ? void 0 : wP.getSelection();
              return IP && JP.add(IP), {
                range: lP,
                selection: IP
              }
            }));
          JP.forEach((PP => PP.removeAllRanges())), RP.forEach((PP => {
            var JP;
            return PP && (null == (JP = PP.selection) ? void 0 : JP.addRange(PP.range))
          }))
        } catch (JP) {}
      }
      applyStyleSheetMutation(PP) {
        var JP;
        let RP = null;
        PP.styleId ? RP = this.styleMirror.getStyle(PP.styleId) : PP.id && (RP = (null == (JP = this.mirror.hSP(PP.id)) ? void 0 : JP.sheet) || null), RP && (PP.source === XS.StyleSheetRule ? this.applyStyleSheetRule(PP, RP) : PP.source === XS.StyleDeclaration && this.applyStyleDeclaration(PP, RP))
      }
      applyStyleSheetRule(PP, JP) {
        var RP, AP, fP, sP;
        if (null == (RP = PP.adds) || RP.forEach((PP => {
            let {
              rule: RP,
              index: AP
            } = PP;
            try {
              if (Array.isArray(AP)) {
                const {
                  positions: PP,
                  index: fP
                } = hS(AP), sP = TS(JP.cssRules, PP);
                null == sP || sP.insertRule(RP, fP)
              } else {
                const PP = void 0 === AP ? void 0 : Math.min(AP, JP.cssRules.length);
                null == JP || JP.insertRule(RP, PP)
              }
            } catch (fP) {}
          })), null == (AP = PP.removes) || AP.forEach((PP => {
            let {
              index: RP
            } = PP;
            try {
              if (Array.isArray(RP)) {
                const {
                  positions: PP,
                  index: AP
                } = hS(RP), fP = TS(JP.cssRules, PP);
                null == fP || fP.deleteRule(AP || 0)
              } else null == JP || JP.deleteRule(RP)
            } catch (AP) {}
          })), "string" === typeof PP.replace) try {
          null == (fP = JP.replace) || fP.call(JP, PP.replace)
        } catch (SP) {}
        if ("string" === typeof PP.replaceSync) try {
          null == (sP = JP.replaceSync) || sP.call(JP, PP.replaceSync)
        } catch (SP) {}
      }
      applyStyleDeclaration(PP, JP) {
        if (PP.set) {
          const RP = TS(JP.rules, PP.index);
          (null == RP ? void 0 : RP.style) && RP.style.setProperty(PP.set.property, PP.set.value, PP.set.priority)
        }
        if (PP.remove) {
          const RP = TS(JP.rules, PP.index);
          (null == RP ? void 0 : RP.style) && RP.style.removeProperty(PP.remove.property)
        }
      }
      applyAdoptedStyleSheet(PP) {
        var JP;
        const RP = this.mirror.hSP(PP.id);
        if (!RP) return;
        null == (JP = PP.styles) || JP.forEach((PP => {
          var JP;
          let AP = null,
            fP = null;
          if (DS(RP) ? fP = (null == (JP = RP.ownerDocument) ? void 0 : JP.defaultView) || null : "#document" === RP.nodeName && (fP = RP.defaultView), fP) try {
            AP = new fP.CSSStyleSheet, this.styleMirror.add(AP, PP.styleId), this.applyStyleSheetRule({
              source: XS.StyleSheetRule,
              adds: PP.rules
            }, AP)
          } catch (sP) {}
        }));
        let AP = 0;
        const fP = (PP, JP) => {
          const RP = JP.map((PP => this.styleMirror.getStyle(PP))).filter((PP => null !== PP));
          DS(PP) ? PP.shadowRoot.adoptedStyleSheets = RP : "#document" === PP.nodeName && (PP.adoptedStyleSheets = RP), RP.length !== JP.length && AP < 10 && (setTimeout((() => fP(PP, JP)), 0 + 100 * AP), AP++)
        };
        fP(RP, PP.styleIds)
      }
      legacy_resolveMissingNode(PP, JP, RP, AP) {
        const {
          previousId: fP,
          nextId: sP
        } = AP, SP = fP && PP[fP], GP = sP && PP[sP];
        if (SP) {
          const {
            node: AP,
            mutation: fP
          } = SP;
          JP.insertBefore(AP, RP), delete PP[fP.node.id], delete this.legacy_missingNodeRetryMap[fP.node.id], (fP.previousId || fP.nextId) && this.legacy_resolveMissingNode(PP, JP, AP, fP)
        }
        if (GP) {
          const {
            node: AP,
            mutation: fP
          } = GP;
          JP.insertBefore(AP, RP.nextSibling), delete PP[fP.node.id], delete this.legacy_missingNodeRetryMap[fP.node.id], (fP.previousId || fP.nextId) && this.legacy_resolveMissingNode(PP, JP, AP, fP)
        }
      }
      moveAndHover(PP, JP, RP, AP, fP) {
        const sP = this.mirror.hSP(RP);
        if (!sP) return this.debugNodeNotFound(fP, RP);
        const SP = nS(sP, this.iframe),
          GP = PP * SP.absoluteScale + SP.x,
          lP = JP * SP.absoluteScale + SP.y;
        this.mouse.style.left = `${GP}px`, this.mouse.style.top = `${lP}px`, AP || this.drawMouseTail({
          x: GP,
          y: lP
        }), this.hoverElements(sP)
      }
      drawMouseTail(PP) {
        if (!this.mouseTail) return;
        const {
          lineCap: JP,
          lineWidth: RP,
          strokeStyle: AP,
          duration: fP
        } = !0 === this.config.mouseTail ? wl : Object.assign({}, wl, this.config.mouseTail), sP = () => {
          if (!this.mouseTail) return;
          const PP = this.mouseTail.getContext("2d");
          PP && this.tailPositions.length && (PP.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), PP.beginPath(), PP.lineWidth = RP, PP.lineCap = JP, PP.strokeStyle = AP, PP.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((JP => PP.lineTo(JP.x, JP.y))), PP.stroke())
        };
        this.tailPositions.push(PP), sP(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((JP => JP !== PP)), sP()
        }), fP / this.speedService.state.context.timer.speed)
      }
      hoverElements(PP) {
        var JP;
        null == (JP = this.lastHoveredRootNode || this.iframe.contentDocument) || JP.querySelectorAll(".\\:hover").forEach((PP => {
          PP.classList.remove(":hover")
        })), this.lastHoveredRootNode = PP.getRootNode();
        let RP = PP;
        for (; RP;) RP.classList && RP.classList.add(":hover"), RP = RP.parentElement
      }
      isUserInteraction(PP) {
        return PP.type === rS.IncrementalSnapshot && (PP.data.source > XS.Mutation && PP.data.source <= XS.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(kS.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(PP, JP) {
        this.warn(`Node with id '${JP}' not found. `, PP)
      }
      warnCanvasMutationFailed(PP, JP) {
        this.warn("Has error on canvas update", JP, "canvas mutation:", PP)
      }
      debugNodeNotFound(PP, JP) {
        this.debug(`Node with id '${JP}' not found. `, PP)
      }
      warn() {
        if (this.config.showWarning) {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.config.logger.warn(ll, ...JP)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var PP = arguments.length, JP = new Array(PP), RP = 0; RP < PP; RP++) JP[RP] = arguments[RP];
          this.config.logger.log(ll, ...JP)
        }
      }
    }
    const {
      addCustomEvent: jl
    } = rG, {
      freezePage: vl
    } = rG, {
      takeFullSnapshot: yl
    } = rG
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);