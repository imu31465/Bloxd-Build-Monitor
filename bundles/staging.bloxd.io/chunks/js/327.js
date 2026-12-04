/*! For license information please see tjvbl.327.d48d05d0.chunk.js.LICENSE.txt */
export const id = 327;
export const ids = [327];
export const modules = {
  43945: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => xu,
      e: () => au,
      f: () => qu,
      j: () => Gb
    });
    var KF, sF = Object.defineProperty,
      AF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? sF(FF, cF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: IF
      }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF),
      uF = Object.defineProperty,
      iF = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? uF(FF, cF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: IF
      }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF),
      bF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(bF || {});
    const oF = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      rF = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      GF = {},
      kF = {};

    function QF(FF) {
      if (GF[FF]) return GF[FF];
      const cF = globalThis[FF],
        IF = cF.prototype,
        KF = FF in oF ? oF[FF] : void 0,
        sF = Boolean(KF && KF.every((FF => {
          var cF, KF;
          return Boolean(null == (KF = null == (cF = Object.getOwnPropertyDescriptor(IF, FF)) ? void 0 : cF.get) ? void 0 : KF.toString().includes("[native code]"))
        }))),
        AF = FF in rF ? rF[FF] : void 0,
        uF = Boolean(AF && AF.every((FF => {
          var cF;
          return "function" === typeof IF[FF] && (null == (cF = IF[FF]) ? void 0 : cF.toString().includes("[native code]"))
        })));
      if (sF && uF && !globalThis.Zone) return GF[FF] = cF.prototype, cF.prototype;
      try {
        const KF = document.createElement("iframe");
        KF.style.display = "none", document.body.appendChild(KF);
        const sF = KF.contentWindow;
        if (!sF) return cF.prototype;
        const AF = sF[FF].prototype;
        if (!AF) return KF.remove(), IF;
        const uF = navigator.userAgent;
        return uF.includes("Safari") && !uF.includes("Chrome") ? (KF.classList.add("rr-block"), KF.setAttribute("__rrwebUntaintedMutationObserver", ""), kF[FF] = () => KF.remove()) : KF.remove(), GF[FF] = AF
      } catch {
        return IF
      }
    }
    const YF = {};

    function zF(FF, cF, IF) {
      var KF, sF;
      const AF = null == (KF = YF[FF]) ? void 0 : KF[IF];
      if (AF) return AF.call(cF);
      const uF = QF(FF),
        iF = null == (sF = Object.getOwnPropertyDescriptor(uF, IF)) ? void 0 : sF.get;
      return iF ? ((YF[FF] || (YF[FF] = {}))[IF] = iF, iF.call(cF)) : cF[IF]
    }
    const BF = {};

    function JF(FF, cF, IF) {
      const KF = `${FF}.${String(IF)}`;
      if (BF[KF]) return BF[KF].bind(cF);
      const sF = QF(FF)[IF];
      return "function" !== typeof sF ? cF[IF] : (BF[KF] = sF, sF.bind(cF))
    }
    let SF = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (SF = () => (new Date).getTime());
    const VF = {
      ownerDocument: function(FF) {
        return zF("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return zF("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return zF("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return zF("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return zF("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return zF("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return zF("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return zF("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return zF("Node", FF, "previousSibling")
      },
      contains: function(FF, cF) {
        return JF("Node", FF, "contains")(cF)
      },
      getRootNode: function(FF) {
        return JF("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? zF("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? zF("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, cF) {
        return zF("Element", FF, "querySelector")(cF)
      },
      querySelectorAll: function(FF, cF) {
        return zF("Element", FF, "querySelectorAll")(cF)
      },
      nowTimestamp: SF,
      mutationObserverCtor: function() {
        return [QF("MutationObserver").constructor, kF.MutationObserver ?? (() => {})]
      },
      patch: function(FF, cF, IF) {
        try {
          if (!(cF in FF)) return () => {};
          const KF = FF[cF],
            sF = IF(KF);
          return "function" === typeof sF && (sF.prototype = sF.prototype || {}, Object.defineProperties(sF, {
            __rrweb_original__: {
              enumerable: !1,
              value: KF
            }
          })), FF[cF] = sF, () => {
            FF[cF] = KF
          }
        } catch {
          return () => {}
        }
      }
    };

    function tF(FF) {
      return FF.nodeType === FF.ELEMENT_NODE
    }

    function RF(FF) {
      const cF = FF && "host" in FF && "mode" in FF && VF.host(FF) || null;
      return Boolean(cF && "shadowRoot" in cF && VF.shadowRoot(cF) === FF)
    }

    function pF(FF) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(FF)
    }

    function fF(FF) {
      try {
        const IF = FF.rules || FF.cssRules;
        if (!IF) return null;
        let KF = FF.href;
        !KF && FF.ownerNode && (KF = FF.ownerNode.baseURI);
        const sF = Array.from(IF, (FF => MF(FF, KF))).join("");
        return (cF = sF).includes(" background-clip: text;") && !cF.includes(" -webkit-background-clip: text;") && (cF = cF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), cF
      } catch (IF) {
        return null
      }
      var cF
    }

    function MF(FF, cF) {
      if (function(FF) {
          return "styleSheet" in FF
        }(FF)) {
        let cF;
        try {
          cF = fF(FF.styleSheet) || function(FF) {
            const {
              cssText: cF
            } = FF;
            if (cF.split('"').length < 3) return cF;
            const IF = ["@import", `url(${JSON.stringify(FF.href)})`];
            return "" === FF.layerName ? IF.push("layer") : FF.layerName && IF.push(`layer(${FF.layerName})`), FF.supportsText && IF.push(`supports(${FF.supportsText})`), FF.media.length && IF.push(FF.media.mediaText), IF.join(" ") + ";"
          }(FF)
        } catch (IF) {
          cF = FF.cssText
        }
        return FF.styleSheet.href ? yF(cF, FF.styleSheet.href) : cF
      } {
        let IF = FF.cssText;
        return function(FF) {
          return "selectorText" in FF
        }(FF) && FF.selectorText.includes(":") && (IF = function(FF) {
          const cF = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return FF.replace(cF, "$1\\$2")
        }(IF)), cF ? yF(IF, cF) : IF
      }
    }
    class eF {
      constructor() {
        iF(this, "idNodeMap", new Map), iF(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var cF;
        if (!FF) return -1;
        return (null == (cF = this.getMeta(FF)) ? void 0 : cF.id) ?? -1
      }
      NAF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const cF = this.getId(FF);
        this.idNodeMap.delete(cF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, cF) {
        const IF = cF.id;
        this.idNodeMap.set(IF, FF), this.nodeMetaMap.set(FF, cF)
      }
      replace(FF, cF) {
        const IF = this.NAF(FF);
        if (IF) {
          const FF = this.nodeMetaMap.get(IF);
          FF && this.nodeMetaMap.set(cF, FF)
        }
        this.idNodeMap.set(FF, cF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function DF() {
      return new eF
    }

    function LF(FF) {
      let {
        element: cF,
        maskInputOptions: IF,
        tagName: KF,
        type: sF,
        value: AF,
        maskInputFn: uF
      } = FF, iF = AF || "";
      const bF = sF && CF(sF);
      return (IF[KF.toLowerCase()] || bF && IF[bF]) && (iF = uF ? uF(iF, cF) : "*".repeat(iF.length)), iF
    }

    function CF(FF) {
      return FF.toLowerCase()
    }
    const xF = "__rrweb_original__";

    function aF(FF) {
      const cF = FF.type;
      return FF.hasAttribute("data-rr-is-password") ? "password" : cF ? CF(cF) : null
    }

    function qF(FF, cF) {
      let IF;
      try {
        IF = new URL(FF, cF ?? window.location.href)
      } catch (sF) {
        return null
      }
      const KF = IF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == KF ? void 0 : KF[1]) ?? null
    }
    const PF = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      TF = /^(?:[a-z+]+:)?\/\//i,
      dF = /^www\..*/i,
      XF = /^(data:)([^,]*),(.*)/i;

    function yF(FF, cF) {
      return (FF || "").replace(PF, ((FF, IF, KF, sF, AF, uF) => {
        const iF = KF || AF || uF,
          bF = IF || sF || "";
        if (!iF) return FF;
        if (TF.test(iF) || dF.test(iF)) return `url(${bF}${iF}${bF})`;
        if (XF.test(iF)) return `url(${bF}${iF}${bF})`;
        if ("/" === iF[0]) return `url(${bF}${function(FF){let cF="";return cF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],cF=cF.split("?")[0],cF}(cF)+iF}${bF})`;
        const oF = iF.split("#")[0],
          rF = iF.substring(oF.length),
          GF = cF.split("#")[0].split("/"),
          kF = oF.split("/");
        GF.pop();
        for (const cF of kF) "." !== cF && (".." === cF ? GF.pop() : GF.push(cF));
        return `url(${bF}${GF.join("/")}${rF}${bF})`
      }))
    }
    const lF = "(?:/\\*[^*]*\\*/)|[\\s;]",
      HF = new RegExp(`${lF}|\\b(0)px?`, "g"),
      OF = new RegExp(lF, "g");

    function UF(FF) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? FF.replace(OF, "") : FF.replace(HF, "$1")
    }

    function hF(FF, cF) {
      return function(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const KF = Array.from(cF.childNodes),
          sF = [];
        let AF = 0;
        if (KF.length > 1 && FF && "string" === typeof FF) {
          let cF = UF(FF, IF);
          const uF = cF.length / FF.length;
          for (let iF = 1; iF < KF.length; iF++)
            if (KF[iF].textContent && "string" === typeof KF[iF].textContent) {
              const bF = UF(KF[iF].textContent, IF),
                oF = 100;
              let rF = 3;
              for (; rF < bF.length && (bF[rF].match(/[a-zA-Z0-9]/) || -1 !== bF.indexOf(bF.substring(0, rF), 1)); rF++);
              for (; rF < bF.length; rF++) {
                let GF = bF.substring(0, rF),
                  kF = cF.split(GF),
                  QF = -1;
                if (2 === kF.length) QF = kF[0].length;
                else if (kF.length > 2 && "" === kF[0] && "" !== KF[iF - 1].textContent) QF = cF.indexOf(GF, 1);
                else if (1 === kF.length) {
                  if (GF = GF.substring(0, GF.length - 1), kF = cF.split(GF), kF.length <= 1) return sF.push(FF), sF;
                  rF = oF + 1
                } else rF === bF.length - 1 && (QF = cF.indexOf(GF));
                if (kF.length >= 2 && rF > oF) {
                  const FF = KF[iF - 1].textContent;
                  if (FF && "string" === typeof FF) {
                    const IF = UF(FF).length;
                    QF = cF.indexOf(GF, IF)
                  } - 1 === QF && (QF = kF[0].length)
                }
                if (-1 !== QF) {
                  let iF = Math.floor(QF / uF);
                  for (; iF > 0 && iF < FF.length;) {
                    if (AF += 1, AF > 50 * KF.length) return sF.push(FF), sF;
                    const bF = UF(FF.substring(0, iF), IF);
                    if (bF.length === QF) {
                      sF.push(FF.substring(0, iF)), FF = FF.substring(iF), cF = cF.substring(QF);
                      break
                    }
                    bF.length < QF ? iF += Math.max(1, Math.floor((QF - bF.length) / uF)) : iF -= Math.max(1, Math.floor((bF.length - QF) * uF))
                  }
                  break
                }
              }
            }
        }
        return sF.push(FF), sF
      }(FF, cF).join("/* rr_split */")
    }
    let mF = 1;
    const nF = new RegExp("[^a-z0-9-_:]");

    function ZF() {
      return mF++
    }
    let jF, NF;
    const wF = /^[^ \t\n\r\u000c]+/,
      EF = /^[, \t\n\r\u000c]+/;
    const gF = new WeakMap;

    function WF(FF, cF) {
      return cF && "" !== cF.trim() ? Fc(FF, cF) : cF
    }

    function vF(FF) {
      return Boolean("svg" === FF.tagName || FF.ownerSVGElement)
    }

    function Fc(FF, cF) {
      let IF = gF.get(FF);
      if (IF || (IF = FF.createElement("a"), gF.set(FF, IF)), cF) {
        if (cF.startsWith("blob:") || cF.startsWith("data:")) return cF
      } else cF = "";
      return IF.setAttribute("href", cF), IF.href
    }

    function cc(FF, cF, IF, KF) {
      return KF ? "src" === IF || "href" === IF && ("use" !== cF || "#" !== KF[0]) || "xlink:href" === IF && "#" !== KF[0] || "background" === IF && ["table", "td", "th"].includes(cF) ? WF(FF, KF) : "srcset" === IF ? function(FF, cF) {
        if ("" === cF.trim()) return cF;
        let IF = 0;

        function KF(FF) {
          let KF;
          const sF = FF.exec(cF.substring(IF));
          return sF ? (KF = sF[0], IF += KF.length, KF) : ""
        }
        const sF = [];
        for (; KF(EF), !(IF >= cF.length);) {
          let AF = KF(wF);
          if ("," === AF.slice(-1)) AF = WF(FF, AF.substring(0, AF.length - 1)), sF.push(AF);
          else {
            let KF = "";
            AF = WF(FF, AF);
            let uF = !1;
            for (;;) {
              const FF = cF.charAt(IF);
              if ("" === FF) {
                sF.push((AF + KF).trim());
                break
              }
              if (uF) ")" === FF && (uF = !1);
              else {
                if ("," === FF) {
                  IF += 1, sF.push((AF + KF).trim());
                  break
                }
                "(" === FF && (uF = !0)
              }
              KF += FF, IF += 1
            }
          }
        }
        return sF.join(", ")
      }(FF, KF) : "style" === IF ? yF(KF, Fc(FF)) : "object" === cF && "data" === IF ? WF(FF, KF) : KF : KF
    }

    function Ic(FF, cF, IF) {
      return ["video", "audio"].includes(FF) && "autoplay" === CF(cF)
    }

    function Kc(FF, cF, IF) {
      if (!FF) return !1;
      if (FF.nodeType !== FF.ELEMENT_NODE) return !!IF && Kc(VF.parentNode(FF), cF, IF);
      for (let KF = FF.classList.length; KF--;) {
        const IF = FF.classList[KF];
        if (cF.test(IF)) return !0
      }
      return !!IF && Kc(VF.parentNode(FF), cF, IF)
    }

    function sc(FF, cF, IF, KF) {
      let sF;
      if (tF(FF)) {
        if (sF = FF, !VF.childNodes(sF).length) return !1
      } else {
        if (null === VF.parentElement(FF)) return !1;
        sF = VF.parentElement(FF)
      }
      try {
        if ("string" === typeof cF) {
          if (KF) {
            if (sF.closest(`.${cF}`)) return !0
          } else if (sF.classList.contains(cF)) return !0
        } else if (Kc(sF, cF, KF)) return !0;
        if (IF)
          if (KF) {
            if (sF.closest(IF)) return !0
          } else if (sF.matches(IF)) return !0
      } catch (AF) {}
      return !1
    }

    function Ac(FF, cF) {
      const {
        doc: IF,
        mirror: KF,
        blockClass: sF,
        blockSelector: AF,
        needsMask: uF,
        inlineStylesheet: iF,
        maskInputOptions: oF = {},
        maskTextFn: rF,
        maskInputFn: GF,
        dataURLOptions: kF = {},
        inlineImages: QF,
        recordCanvas: YF,
        keepIframeSrcFn: zF,
        newlyAddedElement: BF = !1,
        cssCaptured: JF = !1
      } = cF, SF = function(FF, cF) {
        if (!cF.hasNode(FF)) return;
        const IF = cF.getId(FF);
        return 1 === IF ? void 0 : IF
      }(IF, KF);
      switch (FF.nodeType) {
        case FF.DOCUMENT_NODE:
          return "CSS1Compat" !== FF.compatMode ? {
            type: bF.Document,
            childNodes: [],
            compatMode: FF.compatMode
          } : {
            type: bF.Document,
            childNodes: []
          };
        case FF.DOCUMENT_TYPE_NODE:
          return {
            type: bF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: SF
          };
        case FF.ELEMENT_NODE:
          return function(FF, cF) {
            const {
              doc: IF,
              blockClass: KF,
              blockSelector: sF,
              inlineStylesheet: AF,
              maskInputOptions: uF = {},
              maskInputFn: iF,
              dataURLOptions: oF = {},
              inlineImages: rF,
              recordCanvas: GF,
              keepIframeSrcFn: kF,
              newlyAddedElement: QF = !1,
              rootId: YF
            } = cF, zF = function(FF, cF, IF) {
              try {
                if ("string" === typeof cF) {
                  if (FF.classList.contains(cF)) return !0
                } else
                  for (let IF = FF.classList.length; IF--;) {
                    const KF = FF.classList[IF];
                    if (cF.test(KF)) return !0
                  }
                if (IF) return FF.matches(IF)
              } catch (KF) {}
              return !1
            }(FF, KF, sF), BF = function(FF) {
              if (FF instanceof HTMLFormElement) return "form";
              const cF = CF(FF.tagName);
              return nF.test(cF) ? "div" : cF
            }(FF);
            let JF = {};
            const SF = FF.attributes.length;
            for (let bF = 0; bF < SF; bF++) {
              const cF = FF.attributes[bF];
              Ic(BF, cF.name, cF.value) || (JF[cF.name] = cc(IF, BF, CF(cF.name), cF.value))
            }
            if ("link" === BF && AF) {
              const cF = Array.from(IF.styleSheets).find((cF => cF.href === FF.href));
              let KF = null;
              cF && (KF = fF(cF)), KF && (delete JF.rel, delete JF.href, JF._cssText = KF)
            }
            if ("style" === BF && FF.sheet) {
              let cF = fF(FF.sheet);
              cF && (FF.childNodes.length > 1 && (cF = hF(cF, FF)), JF._cssText = cF)
            }
            if (["input", "textarea", "select"].includes(BF)) {
              const cF = FF.value,
                IF = FF.checked;
              "radio" !== JF.type && "checkbox" !== JF.type && "submit" !== JF.type && "button" !== JF.type && cF ? JF.value = LF({
                element: FF,
                type: aF(FF),
                tagName: BF,
                value: cF,
                maskInputOptions: uF,
                maskInputFn: iF
              }) : IF && (JF.checked = IF)
            }
            "option" === BF && (FF.selected && !uF.select ? JF.selected = !0 : delete JF.selected);
            "dialog" === BF && FF.open && (JF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === BF && GF)
              if ("2d" === FF.__context)(function(FF) {
                const cF = FF.getContext("2d");
                if (!cF) return !0;
                for (let IF = 0; IF < FF.width; IF += 50)
                  for (let KF = 0; KF < FF.height; KF += 50) {
                    const sF = cF.getImageData,
                      AF = xF in sF ? sF[xF] : sF;
                    if (new Uint32Array(AF.call(cF, IF, KF, Math.min(50, FF.width - IF), Math.min(50, FF.height - KF)).data.buffer).some((FF => 0 !== FF))) return !1
                  }
                return !0
              })(FF) || (JF.rr_dataURL = FF.toDataURL(oF.type, oF.quality));
              else if (!("__context" in FF)) {
              const cF = FF.toDataURL(oF.type, oF.quality),
                KF = IF.createElement("canvas");
              KF.width = FF.width, KF.height = FF.height;
              cF !== KF.toDataURL(oF.type, oF.quality) && (JF.rr_dataURL = cF)
            }
            if ("img" === BF && rF) {
              jF || (jF = IF.createElement("canvas"), NF = jF.getContext("2d"));
              const cF = FF,
                KF = cF.currentSrc || cF.getAttribute("src") || "<unknown-src>",
                sF = cF.crossOrigin,
                AF = () => {
                  cF.removeEventListener("load", AF);
                  try {
                    jF.width = cF.naturalWidth, jF.height = cF.naturalHeight, NF.drawImage(cF, 0, 0), JF.rr_dataURL = jF.toDataURL(oF.type, oF.quality)
                  } catch (FF) {
                    if ("anonymous" !== cF.crossOrigin) return cF.crossOrigin = "anonymous", void(cF.complete && 0 !== cF.naturalWidth ? AF() : cF.addEventListener("load", AF));
                    console.warn(`Cannot inline img src=${KF}! Error: ${FF}`)
                  }
                  "anonymous" === cF.crossOrigin && (sF ? JF.crossOrigin = sF : cF.removeAttribute("crossorigin"))
                };
              cF.complete && 0 !== cF.naturalWidth ? AF() : cF.addEventListener("load", AF)
            }
            if (["audio", "video"].includes(BF)) {
              const cF = JF;
              cF.rr_mediaState = FF.paused ? "paused" : "played", cF.rr_mediaCurrentTime = FF.currentTime, cF.rr_mediaPlaybackRate = FF.playbackRate, cF.rr_mediaMuted = FF.muted, cF.rr_mediaLoop = FF.loop, cF.rr_mediaVolume = FF.volume
            }
            QF || (FF.scrollLeft && (JF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (JF.rr_scrollTop = FF.scrollTop));
            if (zF) {
              const {
                width: cF,
                height: IF
              } = FF.getBoundingClientRect();
              JF = {
                class: JF.class,
                rr_width: `${cF}px`,
                rr_height: `${IF}px`
              }
            }
            "iframe" !== BF || kF(JF.src) || (FF.contentDocument || (JF.rr_src = JF.src), delete JF.src);
            let VF;
            try {
              customElements.get(BF) && (VF = !0)
            } catch (tF) {}
            return {
              type: bF.Element,
              tagName: BF,
              attributes: JF,
              childNodes: [],
              isSVG: vF(FF) || void 0,
              needBlock: zF,
              rootId: YF,
              isCustom: VF
            }
          }(FF, {
            doc: IF,
            blockClass: sF,
            blockSelector: AF,
            inlineStylesheet: iF,
            maskInputOptions: oF,
            maskInputFn: GF,
            dataURLOptions: kF,
            inlineImages: QF,
            recordCanvas: YF,
            keepIframeSrcFn: zF,
            newlyAddedElement: BF,
            rootId: SF
          });
        case FF.TEXT_NODE:
          return function(FF, cF) {
            const {
              needsMask: IF,
              maskTextFn: KF,
              rootId: sF,
              cssCaptured: AF
            } = cF, uF = VF.parentNode(FF), iF = uF && uF.tagName;
            let oF = "";
            const rF = "STYLE" === iF || void 0,
              GF = "SCRIPT" === iF || void 0;
            GF ? oF = "SCRIPT_PLACEHOLDER" : AF || (oF = VF.textContent(FF), rF && oF && (oF = yF(oF, Fc(cF.doc))));
            !rF && !GF && oF && IF && (oF = KF ? KF(oF, VF.parentElement(FF)) : oF.replace(/[\S]/g, "*"));
            return {
              type: bF.Text,
              textContent: oF || "",
              rootId: sF
            }
          }(FF, {
            doc: IF,
            needsMask: uF,
            maskTextFn: rF,
            rootId: SF,
            cssCaptured: JF
          });
        case FF.CDATA_SECTION_NODE:
          return {
            type: bF.CDATA, textContent: "", rootId: SF
          };
        case FF.COMMENT_NODE:
          return {
            type: bF.Comment, textContent: VF.textContent(FF) || "", rootId: SF
          };
        default:
          return !1
      }
    }

    function uc(FF) {
      return void 0 === FF || null === FF ? "" : FF.toLowerCase()
    }

    function ic(FF) {
      return !0 === FF || "all" === FF ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === FF,
        headMetaDescKeywords: "all" === FF,
        headTitleMutations: "all" === FF
      } : FF || {}
    }

    function bc(FF, cF) {
      const {
        doc: IF,
        mirror: KF,
        blockClass: sF,
        blockSelector: AF,
        maskTextClass: uF,
        maskTextSelector: iF,
        skipChild: oF = !1,
        inlineStylesheet: rF = !0,
        maskInputOptions: GF = {},
        maskTextFn: kF,
        maskInputFn: QF,
        slimDOMOptions: YF,
        dataURLOptions: zF = {},
        inlineImages: BF = !1,
        recordCanvas: JF = !1,
        onSerialize: SF,
        onIframeLoad: fF,
        iframeLoadTimeout: MF = 5e3,
        onStylesheetLoad: eF,
        stylesheetLoadTimeout: DF = 5e3,
        keepIframeSrcFn: LF = () => !1,
        newlyAddedElement: CF = !1,
        cssCaptured: xF = !1
      } = cF;
      let {
        needsMask: aF
      } = cF, {
        preserveWhiteSpace: PF = !0
      } = cF;
      if (!aF) {
        aF = sc(FF, uF, iF, void 0 === aF)
      }
      const TF = Ac(FF, {
        doc: IF,
        mirror: KF,
        blockClass: sF,
        blockSelector: AF,
        needsMask: aF,
        inlineStylesheet: rF,
        maskInputOptions: GF,
        maskTextFn: kF,
        maskInputFn: QF,
        dataURLOptions: zF,
        inlineImages: BF,
        recordCanvas: JF,
        keepIframeSrcFn: LF,
        newlyAddedElement: CF,
        cssCaptured: xF
      });
      if (!TF) return console.warn(FF, "not serialized"), null;
      let dF;
      dF = KF.hasNode(FF) ? KF.getId(FF) : function(FF, cF) {
        if (cF.comment && FF.type === bF.Comment) return !0;
        if (FF.type === bF.Element) {
          if (cF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === qF(FF.attributes.href))) return !0;
          if (cF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (uc(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === uc(FF.attributes.name) || "icon" === uc(FF.attributes.rel) || "apple-touch-icon" === uc(FF.attributes.rel) || "shortcut icon" === uc(FF.attributes.rel)))) return !0;
          if ("meta" === FF.tagName) {
            if (cF.headMetaDescKeywords && uc(FF.attributes.name).match(/^description|keywords$/)) return !0;
            if (cF.headMetaSocial && (uc(FF.attributes.property).match(/^(og|twitter|fb):/) || uc(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === uc(FF.attributes.name))) return !0;
            if (cF.headMetaRobots && ("robots" === uc(FF.attributes.name) || "googlebot" === uc(FF.attributes.name) || "bingbot" === uc(FF.attributes.name))) return !0;
            if (cF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
            if (cF.headMetaAuthorship && ("author" === uc(FF.attributes.name) || "generator" === uc(FF.attributes.name) || "framework" === uc(FF.attributes.name) || "publisher" === uc(FF.attributes.name) || "progid" === uc(FF.attributes.name) || uc(FF.attributes.property).match(/^article:/) || uc(FF.attributes.property).match(/^product:/))) return !0;
            if (cF.headMetaVerification && ("google-site-verification" === uc(FF.attributes.name) || "yandex-verification" === uc(FF.attributes.name) || "csrf-token" === uc(FF.attributes.name) || "p:domain_verify" === uc(FF.attributes.name) || "verify-v1" === uc(FF.attributes.name) || "verification" === uc(FF.attributes.name) || "shopify-checkout-api-token" === uc(FF.attributes.name))) return !0
          }
        }
        return !1
      }(TF, YF) || !PF && TF.type === bF.Text && !TF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ZF();
      const XF = Object.assign(TF, {
        id: dF
      });
      if (KF.add(FF, XF), -2 === dF) return null;
      SF && SF(FF);
      let yF = !oF;
      if (XF.type === bF.Element) {
        yF = yF && !XF.needBlock, delete XF.needBlock;
        const cF = VF.shadowRoot(FF);
        cF && pF(cF) && (XF.isShadowHost = !0)
      }
      if ((XF.type === bF.Document || XF.type === bF.Element) && yF) {
        YF.headWhitespace && XF.type === bF.Element && "head" === XF.tagName && (PF = !1);
        const cF = {
          doc: IF,
          mirror: KF,
          blockClass: sF,
          blockSelector: AF,
          needsMask: aF,
          maskTextClass: uF,
          maskTextSelector: iF,
          skipChild: oF,
          inlineStylesheet: rF,
          maskInputOptions: GF,
          maskTextFn: kF,
          maskInputFn: QF,
          slimDOMOptions: YF,
          dataURLOptions: zF,
          inlineImages: BF,
          recordCanvas: JF,
          preserveWhiteSpace: PF,
          onSerialize: SF,
          onIframeLoad: fF,
          iframeLoadTimeout: MF,
          onStylesheetLoad: eF,
          stylesheetLoadTimeout: DF,
          keepIframeSrcFn: LF,
          cssCaptured: !1
        };
        if (XF.type === bF.Element && "textarea" === XF.tagName && void 0 !== XF.attributes.value);
        else {
          XF.type === bF.Element && void 0 !== XF.attributes._cssText && "string" === typeof XF.attributes._cssText && (cF.cssCaptured = !0);
          for (const IF of Array.from(VF.childNodes(FF))) {
            const FF = bc(IF, cF);
            FF && XF.childNodes.push(FF)
          }
        }
        let RF = null;
        if (tF(FF) && (RF = VF.shadowRoot(FF)))
          for (const FF of Array.from(VF.childNodes(RF))) {
            const IF = bc(FF, cF);
            IF && (pF(RF) && (IF.isShadow = !0), XF.childNodes.push(IF))
          }
      }
      const lF = VF.parentNode(FF);
      return lF && RF(lF) && pF(lF) && (XF.isShadow = !0), XF.type === bF.Element && "iframe" === XF.tagName && function(FF, cF, IF) {
        const KF = FF.contentWindow;
        if (!KF) return;
        let sF, AF = !1;
        try {
          sF = KF.document.readyState
        } catch (iF) {
          return
        }
        if ("complete" !== sF) {
          const KF = setTimeout((() => {
            AF || (cF(), AF = !0)
          }), IF);
          return void FF.addEventListener("load", (() => {
            clearTimeout(KF), AF = !0, cF()
          }))
        }
        const uF = "about:blank";
        if (KF.location.href !== uF || FF.src === uF || "" === FF.src) return setTimeout(cF, 0), FF.addEventListener("load", cF);
        FF.addEventListener("load", cF)
      }(FF, (() => {
        const cF = FF.contentDocument;
        if (cF && fF) {
          const IF = bc(cF, {
            doc: cF,
            mirror: KF,
            blockClass: sF,
            blockSelector: AF,
            needsMask: aF,
            maskTextClass: uF,
            maskTextSelector: iF,
            skipChild: !1,
            inlineStylesheet: rF,
            maskInputOptions: GF,
            maskTextFn: kF,
            maskInputFn: QF,
            slimDOMOptions: YF,
            dataURLOptions: zF,
            inlineImages: BF,
            recordCanvas: JF,
            preserveWhiteSpace: PF,
            onSerialize: SF,
            onIframeLoad: fF,
            iframeLoadTimeout: MF,
            onStylesheetLoad: eF,
            stylesheetLoadTimeout: DF,
            keepIframeSrcFn: LF
          });
          IF && fF(FF, IF)
        }
      }), MF), XF.type === bF.Element && "link" === XF.tagName && "string" === typeof XF.attributes.rel && ("stylesheet" === XF.attributes.rel || "preload" === XF.attributes.rel && "string" === typeof XF.attributes.href && "css" === qF(XF.attributes.href)) && function(FF, cF, IF) {
        let KF, sF = !1;
        try {
          KF = FF.sheet
        } catch (uF) {
          return
        }
        if (KF) return;
        const AF = setTimeout((() => {
          sF || (cF(), sF = !0)
        }), IF);
        FF.addEventListener("load", (() => {
          clearTimeout(AF), sF = !0, cF()
        }))
      }(FF, (() => {
        if (eF) {
          const cF = bc(FF, {
            doc: IF,
            mirror: KF,
            blockClass: sF,
            blockSelector: AF,
            needsMask: aF,
            maskTextClass: uF,
            maskTextSelector: iF,
            skipChild: !1,
            inlineStylesheet: rF,
            maskInputOptions: GF,
            maskTextFn: kF,
            maskInputFn: QF,
            slimDOMOptions: YF,
            dataURLOptions: zF,
            inlineImages: BF,
            recordCanvas: JF,
            preserveWhiteSpace: PF,
            onSerialize: SF,
            onIframeLoad: fF,
            iframeLoadTimeout: MF,
            onStylesheetLoad: eF,
            stylesheetLoadTimeout: DF,
            keepIframeSrcFn: LF
          });
          cF && eF(FF, cF)
        }
      }), DF), XF
    }
    const oc = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      rc = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(FF) {
            FF.params.match(oc) && (FF.params = FF.params.replace(oc, "$1-$2"))
          }
        })
      },
      Gc = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const FF = [];
          return {
            Rule: function(cF) {
              -1 === FF.indexOf(cF) && (FF.push(cF), cF.selectors.forEach((function(FF) {
                FF.includes(":hover") && (cF.selector += ",\n" + FF.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function kc(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function Qc(FF) {
      if (FF.__esModule) return FF;
      var cF = FF.default;
      if ("function" == typeof cF) {
        var IF = function FF() {
          return this instanceof FF ? Reflect.construct(cF, arguments, this.constructor) : cF.apply(this, arguments)
        };
        IF.prototype = cF.prototype
      } else IF = {};
      return Object.defineProperty(IF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(cF) {
        var KF = Object.getOwnPropertyDescriptor(FF, cF);
        Object.defineProperty(IF, cF, KF.get ? KF : {
          enumerable: !0,
          get: function() {
            return FF[cF]
          }
        })
      })), IF
    }
    var Yc, zc = {
      exports: {}
    };

    function Bc() {
      if (Yc) return zc.exports;
      Yc = 1;
      var FF = String,
        cF = function() {
          return {
            isColorSupported: !1,
            reset: FF,
            bold: FF,
            dim: FF,
            italic: FF,
            underline: FF,
            inverse: FF,
            hidden: FF,
            strikethrough: FF,
            black: FF,
            red: FF,
            green: FF,
            yellow: FF,
            blue: FF,
            magenta: FF,
            cyan: FF,
            white: FF,
            gray: FF,
            bgBlack: FF,
            bgRed: FF,
            bgGreen: FF,
            bgYellow: FF,
            bgBlue: FF,
            bgMagenta: FF,
            bgCyan: FF,
            bgWhite: FF
          }
        };
      return zc.exports = cF(), zc.exports.createColors = cF, zc.exports
    }
    const Jc = Qc(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Sc, Vc;

    function tc() {
      if (Vc) return Sc;
      Vc = 1;
      let FF = Bc(),
        cF = Jc;
      class IF extends Error {
        constructor(FF, cF, KF, sF, AF, uF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, AF && (this.file = AF), sF && (this.source = sF), uF && (this.plugin = uF), "undefined" !== typeof cF && "undefined" !== typeof KF && ("number" === typeof cF ? (this.line = cF, this.column = KF) : (this.line = cF.line, this.column = cF.column, this.endLine = KF.line, this.endColumn = KF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, IF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(IF) {
          if (!this.source) return "";
          let KF = this.source;
          null == IF && (IF = FF.isColorSupported), cF && IF && (KF = cF(KF));
          let sF, AF, uF = KF.split(/\r?\n/),
            iF = Math.max(this.line - 3, 0),
            bF = Math.min(this.line + 2, uF.length),
            oF = String(bF).length;
          if (IF) {
            let {
              bold: cF,
              gray: IF,
              red: KF
            } = FF.createColors(!0);
            sF = FF => cF(KF(FF)), AF = FF => IF(FF)
          } else sF = AF = FF => FF;
          return uF.slice(iF, bF).map(((FF, cF) => {
            let IF = iF + 1 + cF,
              KF = " " + (" " + IF).slice(-oF) + " | ";
            if (IF === this.line) {
              let cF = AF(KF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sF(">") + AF(KF) + FF + "\n " + cF + sF("^")
            }
            return " " + AF(KF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return Sc = IF, IF.default = IF, Sc
    }
    var Rc, pc, fc, Mc, ec, Dc, Lc, Cc, xc, ac, qc, Pc, Tc, dc, Xc, yc, lc, Hc, Oc, Uc, hc, mc, nc, Zc, jc, Nc, wc, Ec, gc, Wc, vc, FI, cI, II, KI, sI, AI, uI, iI, bI, oI, rI, GI, kI, QI, YI, zI, BI, JI, SI, VI, tI, RI, pI = {};

    function fI() {
      return Rc || (Rc = 1, pI.isClean = Symbol("isClean"), pI.my = Symbol("my")), pI
    }

    function MI() {
      if (fc) return pc;
      fc = 1;
      const FF = {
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
      class cF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, cF) {
          let IF = "@" + FF.name,
            KF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? IF += FF.raws.afterName : KF && (IF += " "), FF.nodes) this.block(FF, IF + KF);
          else {
            let sF = (FF.raws.between || "") + (cF ? ";" : "");
            this.builder(IF + KF + sF, FF)
          }
        }
        beforeAfter(FF, cF) {
          let IF;
          IF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === cF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let KF = FF.parent,
            sF = 0;
          for (; KF && "root" !== KF.type;) sF += 1, KF = KF.parent;
          if (IF.includes("\n")) {
            let cF = this.raw(FF, null, "indent");
            if (cF.length)
              for (let FF = 0; FF < sF; FF++) IF += cF
          }
          return IF
        }
        block(FF, cF) {
          let IF, KF = this.raw(FF, "between", "beforeOpen");
          this.builder(cF + KF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), IF = this.raw(FF, "after")) : IF = this.raw(FF, "after", "emptyBody"), IF && this.builder(IF), this.builder("}", FF, "end")
        }
        body(FF) {
          let cF = FF.nodes.length - 1;
          for (; cF > 0 && "comment" === FF.nodes[cF].type;) cF -= 1;
          let IF = this.raw(FF, "semicolon");
          for (let KF = 0; KF < FF.nodes.length; KF++) {
            let sF = FF.nodes[KF],
              AF = this.raw(sF, "before");
            AF && this.builder(AF), this.stringify(sF, cF !== KF || IF)
          }
        }
        comment(FF) {
          let cF = this.raw(FF, "left", "commentLeft"),
            IF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + cF + FF.text + IF + "*/", FF)
        }
        decl(FF, cF) {
          let IF = this.raw(FF, "between", "colon"),
            KF = FF.prop + IF + this.rawValue(FF, "value");
          FF.important && (KF += FF.raws.important || " !important"), cF && (KF += ";"), this.builder(KF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(cF, IF, KF) {
          let sF;
          if (KF || (KF = IF), IF && (sF = cF.raws[IF], "undefined" !== typeof sF)) return sF;
          let AF = cF.parent;
          if ("before" === KF) {
            if (!AF || "root" === AF.type && AF.first === cF) return "";
            if (AF && "document" === AF.type) return ""
          }
          if (!AF) return FF[KF];
          let uF = cF.root();
          if (uF.rawCache || (uF.rawCache = {}), "undefined" !== typeof uF.rawCache[KF]) return uF.rawCache[KF];
          if ("before" === KF || "after" === KF) return this.beforeAfter(cF, KF);
          {
            let FF = "raw" + ((iF = KF)[0].toUpperCase() + iF.slice(1));
            this[FF] ? sF = this[FF](uF, cF) : uF.walk((FF => {
              if (sF = FF.raws[IF], "undefined" !== typeof sF) return !1
            }))
          }
          var iF;
          return "undefined" === typeof sF && (sF = FF[KF]), uF.rawCache[KF] = sF, sF
        }
        rawBeforeClose(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return cF = FF.raws.after, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
          })), cF && (cF = cF.replace(/\S/g, "")), cF
        }
        rawBeforeComment(FF, cF) {
          let IF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeDecl") : IF && (IF = IF.replace(/\S/g, "")), IF
        }
        rawBeforeDecl(FF, cF) {
          let IF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeRule") : IF && (IF = IF.replace(/\S/g, "")), IF
        }
        rawBeforeOpen(FF) {
          let cF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (cF = FF.raws.between, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawBeforeRule(FF) {
          let cF;
          return FF.walk((IF => {
            if (IF.nodes && (IF.parent !== FF || FF.first !== IF) && "undefined" !== typeof IF.raws.before) return cF = IF.raws.before, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
          })), cF && (cF = cF.replace(/\S/g, "")), cF
        }
        rawColon(FF) {
          let cF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return cF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), cF
        }
        rawEmptyBody(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (cF = FF.raws.after, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let cF;
          return FF.walk((IF => {
            let KF = IF.parent;
            if (KF && KF !== FF && KF.parent && KF.parent === FF && "undefined" !== typeof IF.raws.before) {
              let FF = IF.raws.before.split("\n");
              return cF = FF[FF.length - 1], cF = cF.replace(/\S/g, ""), !1
            }
          })), cF
        }
        rawSemicolon(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (cF = FF.raws.semicolon, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawValue(FF, cF) {
          let IF = FF[cF],
            KF = FF.raws[cF];
          return KF && KF.value === IF ? KF.raw : IF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, cF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, cF)
        }
      }
      return pc = cF, cF.default = cF, pc
    }

    function eI() {
      if (ec) return Mc;
      ec = 1;
      let FF = MI();

      function cF(cF, IF) {
        new FF(IF).stringify(cF)
      }
      return Mc = cF, cF.default = cF, Mc
    }

    function DI() {
      if (Lc) return Dc;
      Lc = 1;
      let {
        isClean: FF,
        my: cF
      } = fI(), IF = tc(), KF = MI(), sF = eI();

      function AF(FF, cF) {
        let IF = new FF.constructor;
        for (let KF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, KF)) continue;
          if ("proxyCache" === KF) continue;
          let sF = FF[KF],
            uF = typeof sF;
          "parent" === KF && "object" === uF ? cF && (IF[KF] = cF) : "source" === KF ? IF[KF] = sF : Array.isArray(sF) ? IF[KF] = sF.map((FF => AF(FF, IF))) : ("object" === uF && null !== sF && (sF = AF(sF)), IF[KF] = sF)
        }
        return IF
      }
      class uF {
        constructor() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[cF] = !0;
          for (let FF in IF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let cF of IF[FF]) "function" === typeof cF.clone ? this.append(cF.clone()) : this.append(cF)
            } else this[FF] = IF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let cF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${cF.input.from}:${cF.start.line}:${cF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let cF in FF) this[cF] = FF[cF];
          return this
        }
        before(FF) {
          return this.parent.insertBefore(this, FF), this
        }
        cleanRaws(FF) {
          delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
        }
        clone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = AF(this);
          for (let IF in FF) cF[IF] = FF[IF];
          return cF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = this.clone(FF);
          return this.parent.insertAfter(this, cF), cF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = this.clone(FF);
          return this.parent.insertBefore(this, cF), cF
        }
        error(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: IF,
              start: KF
            } = this.rangeBy(cF);
            return this.source.input.error(FF, {
              column: KF.column,
              line: KF.line
            }, {
              column: IF.column,
              line: IF.line
            }, cF)
          }
          return new IF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, cF) => "proxyOf" === cF ? FF : "root" === cF ? () => FF.root().toProxy() : FF[cF],
            set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "prop" !== cF && "value" !== cF && "name" !== cF && "params" !== cF && "important" !== cF && "text" !== cF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let cF = this;
            for (; cF = cF.parent;) cF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, cF) {
          let IF = this.source.start;
          if (FF.index) IF = this.positionInside(FF.index, cF);
          else if (FF.word) {
            let KF = (cF = this.toString()).indexOf(FF.word); - 1 !== KF && (IF = this.positionInside(KF, cF))
          }
          return IF
        }
        positionInside(FF, cF) {
          let IF = cF || this.toString(),
            KF = this.source.start.column,
            sF = this.source.start.line;
          for (let AF = 0; AF < FF; AF++) "\n" === IF[AF] ? (KF = 1, sF += 1) : KF += 1;
          return {
            column: KF,
            line: sF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let cF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            IF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: cF.column + 1,
              line: cF.line
            };
          if (FF.word) {
            let KF = this.toString(),
              sF = KF.indexOf(FF.word); - 1 !== sF && (cF = this.positionInside(sF, KF), IF = this.positionInside(sF + FF.word.length, KF))
          } else FF.start ? cF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (cF = this.positionInside(FF.index)), FF.end ? IF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? IF = this.positionInside(FF.endIndex) : FF.index && (IF = this.positionInside(FF.index + 1));
          return (IF.line < cF.line || IF.line === cF.line && IF.column <= cF.column) && (IF = {
            column: cF.column + 1,
            line: cF.line
          }), {
            end: IF,
            start: cF
          }
        }
        raw(FF, cF) {
          return (new KF).raw(this, FF, cF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let KF = this,
              sF = !1;
            for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
            for (let FF of cF) FF === this ? sF = !0 : sF ? (this.parent.insertAfter(KF, FF), KF = FF) : this.parent.insertBefore(KF, FF);
            sF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, cF) {
          let IF = {},
            KF = null == cF;
          cF = cF || new Map;
          let sF = 0;
          for (let AF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, AF)) continue;
            if ("parent" === AF || "proxyCache" === AF) continue;
            let FF = this[AF];
            if (Array.isArray(FF)) IF[AF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, cF) : FF));
            else if ("object" === typeof FF && FF.toJSON) IF[AF] = FF.toJSON(null, cF);
            else if ("source" === AF) {
              let KF = cF.get(FF.input);
              null == KF && (KF = sF, cF.set(FF.input, sF), sF++), IF[AF] = {
                end: FF.end,
                inputId: KF,
                start: FF.start
              }
            } else IF[AF] = FF
          }
          return KF && (IF.inputs = [...cF.keys()].map((FF => FF.toJSON()))), IF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF;
          FF.stringify && (FF = FF.stringify);
          let cF = "";
          return FF(this, (FF => {
            cF += FF
          })), cF
        }
        warn(FF, cF, IF) {
          let KF = {
            node: this
          };
          for (let sF in IF) KF[sF] = IF[sF];
          return FF.warn(cF, KF)
        }
        get proxyOf() {
          return this
        }
      }
      return Dc = uF, uF.default = uF, Dc
    }

    function LI() {
      if (xc) return Cc;
      xc = 1;
      let FF = DI();
      class cF extends FF {
        constructor(FF) {
          FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
            ...FF,
            value: String(FF.value)
          }), super(FF), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Cc = cF, cF.default = cF, Cc
    }

    function CI() {
      if (qc) return ac;
      qc = 1;
      return ac = {
        nanoid: function() {
          let FF = "",
            cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; cF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let IF = "",
              KF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF;
            for (; KF--;) IF += FF[Math.random() * FF.length | 0];
            return IF
          }
        }
      }, ac
    }

    function xI() {
      if (Tc) return Pc;
      Tc = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = Jc, {
        existsSync: IF,
        readFileSync: KF
      } = Jc, {
        dirname: sF,
        join: AF
      } = Jc;
      class uF {
        constructor(FF, cF) {
          if (!1 === cF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let IF = cF.map ? cF.map.prev : void 0,
            KF = this.loadMap(cF.from, IF);
          !this.mapFile && cF.from && (this.mapFile = cF.from), this.mapFile && (this.root = sF(this.mapFile)), KF && (this.text = KF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return cF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(cF, "base64").toString() : window.atob(cF);
          var cF;
          let IF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + IF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let cF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!cF) return;
          let IF = FF.lastIndexOf(cF.pop()),
            KF = FF.indexOf("*/", IF);
          IF > -1 && KF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(IF, KF)))
        }
        loadFile(FF) {
          if (this.root = sF(FF), IF(FF)) return this.mapFile = FF, KF(FF, "utf-8").toString().trim()
        }
        loadMap(IF, KF) {
          if (!1 === KF) return !1;
          if (KF) {
            if ("string" === typeof KF) return KF;
            if ("function" !== typeof KF) {
              if (KF instanceof FF) return cF.fromSourceMap(KF).toString();
              if (KF instanceof cF) return KF.toString();
              if (this.isMap(KF)) return JSON.stringify(KF);
              throw new Error("Unsupported previous source map format: " + KF.toString())
            } {
              let FF = KF(IF);
              if (FF) {
                let cF = this.loadFile(FF);
                if (!cF) throw new Error("Unable to load previous source map: " + FF.toString());
                return cF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return IF && (FF = AF(sF(IF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, cF) {
          return !!FF && FF.substr(0, cF.length) === cF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Pc = uF, uF.default = uF, Pc
    }

    function aI() {
      if (Xc) return dc;
      Xc = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = Jc, {
        fileURLToPath: IF,
        pathToFileURL: KF
      } = Jc, {
        isAbsolute: sF,
        resolve: AF
      } = Jc, {
        nanoid: uF
      } = CI(), iF = Jc, bF = tc(), oF = xI(), rF = Symbol("fromOffsetCache"), GF = Boolean(FF && cF), kF = Boolean(AF && sF);
      class QF {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, cF.from && (!kF || /^\w+:\/\//.test(cF.from) || sF(cF.from) ? this.file = cF.from : this.file = AF(cF.from)), kF && GF) {
            let FF = new oF(this.css, cF);
            if (FF.text) {
              this.map = FF;
              let cF = FF.consumer().file;
              !this.file && cF && (this.file = this.mapResolve(cF))
            }
          }
          this.file || (this.id = "<input css " + uF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, cF, IF) {
          let sF, AF, uF, iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (cF && "object" === typeof cF) {
            let FF = cF,
              KF = IF;
            if ("number" === typeof FF.offset) {
              let KF = this.fromOffset(FF.offset);
              cF = KF.line, IF = KF.col
            } else cF = FF.line, IF = FF.column;
            if ("number" === typeof KF.offset) {
              let FF = this.fromOffset(KF.offset);
              AF = FF.line, uF = FF.col
            } else AF = KF.line, uF = KF.column
          } else if (!IF) {
            let FF = this.fromOffset(cF);
            cF = FF.line, IF = FF.col
          }
          let oF = this.origin(cF, IF, AF, uF);
          return sF = oF ? new bF(FF, void 0 === oF.endLine ? oF.line : {
            column: oF.column,
            line: oF.line
          }, void 0 === oF.endLine ? oF.column : {
            column: oF.endColumn,
            line: oF.endLine
          }, oF.source, oF.file, iF.plugin) : new bF(FF, void 0 === AF ? cF : {
            column: IF,
            line: cF
          }, void 0 === AF ? IF : {
            column: uF,
            line: AF
          }, this.css, this.file, iF.plugin), sF.input = {
            column: IF,
            endColumn: uF,
            endLine: AF,
            line: cF,
            source: this.css
          }, this.file && (KF && (sF.input.url = KF(this.file).toString()), sF.input.file = this.file), sF
        }
        fromOffset(FF) {
          let cF, IF;
          if (this[rF]) IF = this[rF];
          else {
            let FF = this.css.split("\n");
            IF = new Array(FF.length);
            let cF = 0;
            for (let KF = 0, sF = FF.length; KF < sF; KF++) IF[KF] = cF, cF += FF[KF].length + 1;
            this[rF] = IF
          }
          cF = IF[IF.length - 1];
          let KF = 0;
          if (FF >= cF) KF = IF.length - 1;
          else {
            let cF, sF = IF.length - 2;
            for (; KF < sF;)
              if (cF = KF + (sF - KF >> 1), FF < IF[cF]) sF = cF - 1;
              else {
                if (!(FF >= IF[cF + 1])) {
                  KF = cF;
                  break
                }
                KF = cF + 1
              }
          }
          return {
            col: FF - IF[KF] + 1,
            line: KF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : AF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, cF, AF, uF) {
          if (!this.map) return !1;
          let iF, bF, oF = this.map.consumer(),
            rF = oF.originalPositionFor({
              column: cF,
              line: FF
            });
          if (!rF.source) return !1;
          "number" === typeof AF && (iF = oF.originalPositionFor({
            column: uF,
            line: AF
          })), bF = sF(rF.source) ? KF(rF.source) : new URL(rF.source, this.map.consumer().sourceRoot || KF(this.map.mapFile));
          let GF = {
            column: rF.column,
            endColumn: iF && iF.column,
            endLine: iF && iF.line,
            line: rF.line,
            url: bF.toString()
          };
          if ("file:" === bF.protocol) {
            if (!IF) throw new Error("file: protocol is not available in this PostCSS build");
            GF.file = IF(bF)
          }
          let kF = oF.sourceContentFor(rF.source);
          return kF && (GF.source = kF), GF
        }
        toJSON() {
          let FF = {};
          for (let cF of ["hasBOM", "css", "file", "id"]) null != this[cF] && (FF[cF] = this[cF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return dc = QF, QF.default = QF, iF && iF.registerInput && iF.registerInput(QF), dc
    }

    function qI() {
      if (lc) return yc;
      lc = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = Jc, {
        dirname: IF,
        relative: KF,
        resolve: sF,
        sep: AF
      } = Jc, {
        pathToFileURL: uF
      } = Jc, iF = aI(), bF = Boolean(FF && cF), oF = Boolean(IF && sF && KF && AF);
      return yc = class {
        constructor(FF, cF, IF, KF) {
          this.stringify = FF, this.mapOpts = IF.map || {}, this.root = cF, this.opts = IF, this.css = KF, this.originalCSS = KF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let cF = "\n";
          this.css.includes("\r\n") && (cF = "\r\n"), this.css += cF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let cF of this.previous()) {
            let KF, sF = this.toUrl(this.path(cF.file)),
              AF = cF.root || IF(cF.file);
            !1 === this.mapOpts.sourcesContent ? (KF = new FF(cF.text), KF.sourcesContent && (KF.sourcesContent = null)) : KF = cF.consumer(), this.map.applySourceMap(KF, sF, this.toUrl(this.path(AF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let cF = this.root.nodes.length - 1; cF >= 0; cF--) FF = this.root.nodes[cF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(cF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), oF && bF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (cF => {
              FF += cF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = cF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new cF({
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
          this.css = "", this.map = new cF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, IF, KF = 1,
            sF = 1,
            AF = "<no source>",
            uF = {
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
          this.stringify(this.root, ((cF, iF, bF) => {
            if (this.css += cF, iF && "end" !== bF && (uF.generated.line = KF, uF.generated.column = sF - 1, iF.source && iF.source.start ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.start.line, uF.original.column = iF.source.start.column - 1, this.map.addMapping(uF)) : (uF.source = AF, uF.original.line = 1, uF.original.column = 0, this.map.addMapping(uF))), FF = cF.match(/\n/g), FF ? (KF += FF.length, IF = cF.lastIndexOf("\n"), sF = cF.length - IF) : sF += cF.length, iF && "start" !== bF) {
              let FF = iF.parent || {
                raws: {}
              };
              ("decl" === iF.type || "atrule" === iF.type && !iF.nodes) && iF === FF.last && !FF.raws.semicolon || (iF.source && iF.source.end ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.end.line, uF.original.column = iF.source.end.column - 1, uF.generated.line = KF, uF.generated.column = sF - 2, this.map.addMapping(uF)) : (uF.source = AF, uF.original.line = 1, uF.original.column = 0, uF.generated.line = KF, uF.generated.column = sF - 1, this.map.addMapping(uF)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((FF => FF.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let FF = this.mapOpts.annotation;
          return ("undefined" === typeof FF || !0 === FF) && (!this.previous().length || this.previous().some((FF => FF.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((FF => FF.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(FF) {
          if (this.mapOpts.absolute) return FF;
          if (60 === FF.charCodeAt(0)) return FF;
          if (/^\w+:\/\//.test(FF)) return FF;
          let cF = this.memoizedPaths.get(FF);
          if (cF) return cF;
          let AF = this.opts.to ? IF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (AF = IF(sF(AF, this.mapOpts.annotation)));
          let uF = KF(AF, FF);
          return this.memoizedPaths.set(FF, uF), uF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let cF = FF.source.input.map;
                this.previousMaps.includes(cF) || this.previousMaps.push(cF)
              }
            }));
            else {
              let FF = new iF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((cF => {
            if (cF.source) {
              let IF = cF.source.input.from;
              if (IF && !FF[IF]) {
                FF[IF] = !0;
                let KF = this.usesFileUrls ? this.toFileUrl(IF) : this.toUrl(this.path(IF));
                this.map.setSourceContent(KF, cF.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let FF = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(FF, this.css)
          }
        }
        sourcePath(FF) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(FF.source.input.from) : this.toUrl(this.path(FF.source.input.from))
        }
        toBase64(FF) {
          return Buffer ? Buffer.from(FF).toString("base64") : window.btoa(unescape(encodeURIComponent(FF)))
        }
        toFileUrl(FF) {
          let cF = this.memoizedFileURLs.get(FF);
          if (cF) return cF;
          if (uF) {
            let cF = uF(FF).toString();
            return this.memoizedFileURLs.set(FF, cF), cF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let cF = this.memoizedURLs.get(FF);
          if (cF) return cF;
          "\\" === AF && (FF = FF.replace(/\\/g, "/"));
          let IF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, IF), IF
        }
      }
    }

    function PI() {
      if (Oc) return Hc;
      Oc = 1;
      let FF = DI();
      class cF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return Hc = cF, cF.default = cF, Hc
    }

    function TI() {
      if (hc) return Uc;
      hc = 1;
      let FF, cF, IF, KF, {
          isClean: sF,
          my: AF
        } = fI(),
        uF = LI(),
        iF = PI(),
        bF = DI();

      function oF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = oF(FF.nodes)), delete FF.source, FF)))
      }

      function rF(FF) {
        if (FF[sF] = !1, FF.proxyOf.nodes)
          for (let cF of FF.proxyOf.nodes) rF(cF)
      }
      class GF extends bF {
        append() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          for (let KF of cF) {
            let FF = this.normalize(KF, this.last);
            for (let cF of FF) this.proxyOf.nodes.push(cF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let cF of this.nodes) cF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let cF, IF, KF = this.getIterator();
          for (; this.indexes[KF] < this.proxyOf.nodes.length && (cF = this.indexes[KF], IF = FF(this.proxyOf.nodes[cF], cF), !1 !== IF);) this.indexes[KF] += 1;
          return delete this.indexes[KF], IF
        }
        every(FF) {
          return this.nodes.every(FF)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let FF = this.lastEach;
          return this.indexes[FF] = 0, FF
        }
        getProxyProcessor() {
          return {
            get: (FF, cF) => "proxyOf" === cF ? FF : FF[cF] ? "each" === cF || "string" === typeof cF && cF.startsWith("walk") ? function() {
              for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
              return FF[cF](...KF.map((FF => "function" === typeof FF ? (cF, IF) => FF(cF.toProxy(), IF) : FF)))
            } : "every" === cF || "some" === cF ? IF => FF[cF]((function(FF) {
              for (var cF = arguments.length, KF = new Array(cF > 1 ? cF - 1 : 0), sF = 1; sF < cF; sF++) KF[sF - 1] = arguments[sF];
              return IF(FF.toProxy(), ...KF)
            })) : "root" === cF ? () => FF.root().toProxy() : "nodes" === cF ? FF.nodes.map((FF => FF.toProxy())) : "first" === cF || "last" === cF ? FF[cF].toProxy() : FF[cF] : FF[cF],
            set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "name" !== cF && "params" !== cF && "selector" !== cF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, cF) {
          let IF, KF = this.index(FF),
            sF = this.normalize(cF, this.proxyOf.nodes[KF]).reverse();
          KF = this.index(FF);
          for (let AF of sF) this.proxyOf.nodes.splice(KF + 1, 0, AF);
          for (let AF in this.indexes) IF = this.indexes[AF], KF < IF && (this.indexes[AF] = IF + sF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, cF) {
          let IF, KF = this.index(FF),
            sF = 0 === KF && "prepend",
            AF = this.normalize(cF, this.proxyOf.nodes[KF], sF).reverse();
          KF = this.index(FF);
          for (let uF of AF) this.proxyOf.nodes.splice(KF, 0, uF);
          for (let uF in this.indexes) IF = this.indexes[uF], KF <= IF && (this.indexes[uF] = IF + AF.length);
          return this.markDirty(), this
        }
        normalize(KF, bF) {
          if ("string" === typeof KF) KF = oF(FF(KF).nodes);
          else if ("undefined" === typeof KF) KF = [];
          else if (Array.isArray(KF)) {
            KF = KF.slice(0);
            for (let FF of KF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === KF.type && "document" !== this.type) {
            KF = KF.nodes.slice(0);
            for (let FF of KF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (KF.type) KF = [KF];
          else if (KF.prop) {
            if ("undefined" === typeof KF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof KF.value && (KF.value = String(KF.value)), KF = [new uF(KF)]
          } else if (KF.selector) KF = [new cF(KF)];
          else if (KF.name) KF = [new IF(KF)];
          else {
            if (!KF.text) throw new Error("Unknown node type in node creation");
            KF = [new iF(KF)]
          }
          return KF.map((FF => (FF[AF] || GF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[sF] && rF(FF), "undefined" === typeof FF.raws.before && bF && "undefined" !== typeof bF.raws.before && (FF.raws.before = bF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          cF = cF.reverse();
          for (let KF of cF) {
            let FF = this.normalize(KF, this.first, "prepend").reverse();
            for (let cF of FF) this.proxyOf.nodes.unshift(cF);
            for (let cF in this.indexes) this.indexes[cF] = this.indexes[cF] + FF.length
          }
          return this.markDirty(), this
        }
        push(FF) {
          return FF.parent = this, this.proxyOf.nodes.push(FF), this
        }
        removeAll() {
          for (let FF of this.proxyOf.nodes) FF.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(FF) {
          let cF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let IF in this.indexes) cF = this.indexes[IF], cF >= FF && (this.indexes[IF] = cF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, cF, IF) {
          return IF || (IF = cF, cF = {}), this.walkDecls((KF => {
            cF.props && !cF.props.includes(KF.prop) || cF.fast && !KF.value.includes(cF.fast) || (KF.value = KF.value.replace(FF, IF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((cF, IF) => {
            let KF;
            try {
              KF = FF(cF, IF)
            } catch (sF) {
              throw cF.addToError(sF)
            }
            return !1 !== KF && cF.walk && (KF = cF.walk(FF)), KF
          }))
        }
        walkAtRules(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("atrule" === IF.type && FF.test(IF.name)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("atrule" === IF.type && IF.name === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("atrule" === FF.type) return cF(FF, IF)
          })))
        }
        walkComments(FF) {
          return this.walk(((cF, IF) => {
            if ("comment" === cF.type) return FF(cF, IF)
          }))
        }
        walkDecls(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("decl" === IF.type && FF.test(IF.prop)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("decl" === IF.type && IF.prop === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("decl" === FF.type) return cF(FF, IF)
          })))
        }
        walkRules(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("rule" === IF.type && FF.test(IF.selector)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("rule" === IF.type && IF.selector === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("rule" === FF.type) return cF(FF, IF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return GF.registerParse = cF => {
        FF = cF
      }, GF.registerRule = FF => {
        cF = FF
      }, GF.registerAtRule = FF => {
        IF = FF
      }, GF.registerRoot = FF => {
        KF = FF
      }, Uc = GF, GF.default = GF, GF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, IF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, cF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, uF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, iF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, KF.prototype), FF[AF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          GF.rebuild(FF)
        }))
      }, Uc
    }

    function dI() {
      if (nc) return mc;
      nc = 1;
      let FF, cF, IF = TI();
      class KF extends IF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new cF, this, IF).stringify()
        }
      }
      return KF.registerLazyResult = cF => {
        FF = cF
      }, KF.registerProcessor = FF => {
        cF = FF
      }, mc = KF, KF.default = KF, mc
    }

    function XI() {
      if (jc) return Zc;
      jc = 1;
      let FF = {};
      return Zc = function(cF) {
        FF[cF] || (FF[cF] = !0, "undefined" !== typeof console && console.warn && console.warn(cF))
      }
    }

    function yI() {
      if (wc) return Nc;
      wc = 1;
      class FF {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, cF.node && cF.node.source) {
            let FF = cF.node.rangeBy(cF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let IF in cF) this[IF] = cF[IF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Nc = FF, FF.default = FF, Nc
    }

    function lI() {
      if (gc) return Ec;
      gc = 1;
      let FF = yI();
      class cF {
        constructor(FF, cF, IF) {
          this.processor = FF, this.messages = [], this.root = cF, this.opts = IF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          IF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (IF.plugin = this.lastPlugin.postcssPlugin);
          let KF = new FF(cF, IF);
          return this.messages.push(KF), KF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return Ec = cF, cF.default = cF, Ec
    }

    function HI() {
      if (cI) return FI;
      cI = 1;
      let FF = TI();
      class cF extends FF {
        constructor(FF) {
          super(FF), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return FI = cF, cF.default = cF, FF.registerAtRule(cF), FI
    }

    function OI() {
      if (KI) return II;
      KI = 1;
      let FF, cF, IF = TI();
      class KF extends IF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, cF, IF) {
          let KF = super.normalize(FF);
          if (cF)
            if ("prepend" === IF) this.nodes.length > 1 ? cF.raws.before = this.nodes[1].raws.before : delete cF.raws.before;
            else if (this.first !== cF)
            for (let sF of KF) sF.raws.before = cF.raws.before;
          return KF
        }
        removeChild(FF, cF) {
          let IF = this.index(FF);
          return !cF && 0 === IF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[IF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new cF, this, IF).stringify()
        }
      }
      return KF.registerLazyResult = cF => {
        FF = cF
      }, KF.registerProcessor = FF => {
        cF = FF
      }, II = KF, KF.default = KF, IF.registerRoot(KF), II
    }

    function UI() {
      if (AI) return sI;
      AI = 1;
      let FF = {
        comma: cF => FF.split(cF, [","], !0),
        space: cF => FF.split(cF, [" ", "\n", "\t"]),
        split(FF, cF, IF) {
          let KF = [],
            sF = "",
            AF = !1,
            uF = 0,
            iF = !1,
            bF = "",
            oF = !1;
          for (let rF of FF) oF ? oF = !1 : "\\" === rF ? oF = !0 : iF ? rF === bF && (iF = !1) : '"' === rF || "'" === rF ? (iF = !0, bF = rF) : "(" === rF ? uF += 1 : ")" === rF ? uF > 0 && (uF -= 1) : 0 === uF && cF.includes(rF) && (AF = !0), AF ? ("" !== sF && KF.push(sF.trim()), sF = "", AF = !1) : sF += rF;
          return (IF || "" !== sF) && KF.push(sF.trim()), KF
        }
      };
      return sI = FF, FF.default = FF, sI
    }

    function hI() {
      if (iI) return uI;
      iI = 1;
      let FF = TI(),
        cF = UI();
      class IF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return cF.comma(this.selector)
        }
        set selectors(FF) {
          let cF = this.selector ? this.selector.match(/,\s*/) : null,
            IF = cF ? cF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(IF)
        }
      }
      return uI = IF, IF.default = IF, FF.registerRule(IF), uI
    }

    function mI() {
      if (oI) return bI;
      oI = 1;
      let FF = LI(),
        cF = function() {
          if (vc) return Wc;
          vc = 1;
          const FF = "'".charCodeAt(0),
            cF = '"'.charCodeAt(0),
            IF = "\\".charCodeAt(0),
            KF = "/".charCodeAt(0),
            sF = "\n".charCodeAt(0),
            AF = " ".charCodeAt(0),
            uF = "\f".charCodeAt(0),
            iF = "\t".charCodeAt(0),
            bF = "\r".charCodeAt(0),
            oF = "[".charCodeAt(0),
            rF = "]".charCodeAt(0),
            GF = "(".charCodeAt(0),
            kF = ")".charCodeAt(0),
            QF = "{".charCodeAt(0),
            YF = "}".charCodeAt(0),
            zF = ";".charCodeAt(0),
            BF = "*".charCodeAt(0),
            JF = ":".charCodeAt(0),
            SF = "@".charCodeAt(0),
            VF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            tF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            RF = /.[\r\n"'(/\\]/,
            pF = /[\da-f]/i;
          return Wc = function(fF) {
            let MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              XF = fF.css.valueOf(),
              yF = dF.ignoreErrors,
              lF = XF.length,
              HF = 0,
              OF = [],
              UF = [];

            function hF(FF) {
              throw fF.error("Unclosed " + FF, HF)
            }
            return {
              back: function(FF) {
                UF.push(FF)
              },
              endOfFile: function() {
                return 0 === UF.length && HF >= lF
              },
              nextToken: function(fF) {
                if (UF.length) return UF.pop();
                if (HF >= lF) return;
                let dF = !!fF && fF.ignoreUnclosed;
                switch (MF = XF.charCodeAt(HF), MF) {
                  case sF:
                  case AF:
                  case iF:
                  case bF:
                  case uF:
                    eF = HF;
                    do {
                      eF += 1, MF = XF.charCodeAt(eF)
                    } while (MF === AF || MF === sF || MF === iF || MF === bF || MF === uF);
                    TF = ["space", XF.slice(HF, eF)], HF = eF - 1;
                    break;
                  case oF:
                  case rF:
                  case QF:
                  case YF:
                  case JF:
                  case zF:
                  case kF: {
                    let FF = String.fromCharCode(MF);
                    TF = [FF, FF, HF];
                    break
                  }
                  case GF:
                    if (qF = OF.length ? OF.pop()[1] : "", PF = XF.charCodeAt(HF + 1), "url" === qF && PF !== FF && PF !== cF && PF !== AF && PF !== sF && PF !== iF && PF !== uF && PF !== bF) {
                      eF = HF;
                      do {
                        if (xF = !1, eF = XF.indexOf(")", eF + 1), -1 === eF) {
                          if (yF || dF) {
                            eF = HF;
                            break
                          }
                          hF("bracket")
                        }
                        for (aF = eF; XF.charCodeAt(aF - 1) === IF;) aF -= 1, xF = !xF
                      } while (xF);
                      TF = ["brackets", XF.slice(HF, eF + 1), HF, eF], HF = eF
                    } else eF = XF.indexOf(")", HF + 1), LF = XF.slice(HF, eF + 1), -1 === eF || RF.test(LF) ? TF = ["(", "(", HF] : (TF = ["brackets", LF, HF, eF], HF = eF);
                    break;
                  case FF:
                  case cF:
                    DF = MF === FF ? "'" : '"', eF = HF;
                    do {
                      if (xF = !1, eF = XF.indexOf(DF, eF + 1), -1 === eF) {
                        if (yF || dF) {
                          eF = HF + 1;
                          break
                        }
                        hF("string")
                      }
                      for (aF = eF; XF.charCodeAt(aF - 1) === IF;) aF -= 1, xF = !xF
                    } while (xF);
                    TF = ["string", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  case SF:
                    VF.lastIndex = HF + 1, VF.test(XF), eF = 0 === VF.lastIndex ? XF.length - 1 : VF.lastIndex - 2, TF = ["at-word", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  case IF:
                    for (eF = HF, CF = !0; XF.charCodeAt(eF + 1) === IF;) eF += 1, CF = !CF;
                    if (MF = XF.charCodeAt(eF + 1), CF && MF !== KF && MF !== AF && MF !== sF && MF !== iF && MF !== bF && MF !== uF && (eF += 1, pF.test(XF.charAt(eF)))) {
                      for (; pF.test(XF.charAt(eF + 1));) eF += 1;
                      XF.charCodeAt(eF + 1) === AF && (eF += 1)
                    }
                    TF = ["word", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  default:
                    MF === KF && XF.charCodeAt(HF + 1) === BF ? (eF = XF.indexOf("*/", HF + 2) + 1, 0 === eF && (yF || dF ? eF = XF.length : hF("comment")), TF = ["comment", XF.slice(HF, eF + 1), HF, eF], HF = eF) : (tF.lastIndex = HF + 1, tF.test(XF), eF = 0 === tF.lastIndex ? XF.length - 1 : tF.lastIndex - 2, TF = ["word", XF.slice(HF, eF + 1), HF, eF], OF.push(TF), HF = eF)
                }
                return HF++, TF
              },
              position: function() {
                return HF
              }
            }
          }, Wc
        }(),
        IF = PI(),
        KF = HI(),
        sF = OI(),
        AF = hI();
      const uF = {
        empty: !0,
        space: !0
      };
      return bI = class {
        constructor(FF) {
          this.input = FF, this.root = new sF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let cF, IF, sF, AF = new KF;
          AF.name = FF[1].slice(1), "" === AF.name && this.unnamedAtrule(AF, FF), this.init(AF, FF[2]);
          let uF = !1,
            iF = !1,
            bF = [],
            oF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (cF = (FF = this.tokenizer.nextToken())[0], "(" === cF || "[" === cF ? oF.push("(" === cF ? ")" : "]") : "{" === cF && oF.length > 0 ? oF.push("}") : cF === oF[oF.length - 1] && oF.pop(), 0 === oF.length) {
              if (";" === cF) {
                AF.source.end = this.VV(FF[2]), AF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === cF) {
                iF = !0;
                break
              }
              if ("}" === cF) {
                if (bF.length > 0) {
                  for (sF = bF.length - 1, IF = bF[sF]; IF && "space" === IF[0];) IF = bF[--sF];
                  IF && (AF.source.end = this.VV(IF[3] || IF[2]), AF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              bF.push(FF)
            } else bF.push(FF);
            if (this.tokenizer.endOfFile()) {
              uF = !0;
              break
            }
          }
          AF.raws.between = this.spacesAndCommentsFromEnd(bF), bF.length ? (AF.raws.afterName = this.spacesAndCommentsFromStart(bF), this.raw(AF, "params", bF), uF && (FF = bF[bF.length - 1], AF.source.end = this.VV(FF[3] || FF[2]), AF.source.end.offset++, this.spaces = AF.raws.between, AF.raws.between = "")) : (AF.raws.afterName = "", AF.params = ""), iF && (AF.nodes = [], this.current = AF)
        }
        checkMissedSemicolon(FF) {
          let cF = this.colon(FF);
          if (!1 === cF) return;
          let IF, KF = 0;
          for (let sF = cF - 1; sF >= 0 && (IF = FF[sF], "space" === IF[0] || (KF += 1, 2 !== KF)); sF--);
          throw this.input.error("Missed semicolon", "word" === IF[0] ? IF[3] + 1 : IF[2])
        }
        colon(FF) {
          let cF, IF, KF, sF = 0;
          for (let [AF, uF] of FF.entries()) {
            if (cF = uF, IF = cF[0], "(" === IF && (sF += 1), ")" === IF && (sF -= 1), 0 === sF && ":" === IF) {
              if (KF) {
                if ("word" === KF[0] && "progid" === KF[1]) continue;
                return AF
              }
              this.doubleColon(cF)
            }
            KF = cF
          }
          return !1
        }
        comment(FF) {
          let cF = new IF;
          this.init(cF, FF[2]), cF.source.end = this.VV(FF[3] || FF[2]), cF.source.end.offset++;
          let KF = FF[1].slice(2, -2);
          if (/^\s*$/.test(KF)) cF.text = "", cF.raws.left = KF, cF.raws.right = "";
          else {
            let FF = KF.match(/^(\s*)([^]*\S)(\s*)$/);
            cF.text = FF[2], cF.raws.left = FF[1], cF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = cF(this.input)
        }
        decl(cF, IF) {
          let KF = new FF;
          this.init(KF, cF[0][2]);
          let sF, AF = cF[cF.length - 1];
          for (";" === AF[0] && (this.semicolon = !0, cF.pop()), KF.source.end = this.VV(AF[3] || AF[2] || function(FF) {
              for (let cF = FF.length - 1; cF >= 0; cF--) {
                let IF = FF[cF],
                  KF = IF[3] || IF[2];
                if (KF) return KF
              }
            }(cF)), KF.source.end.offset++;
            "word" !== cF[0][0];) 1 === cF.length && this.unknownWord(cF), KF.raws.before += cF.shift()[1];
          for (KF.source.start = this.VV(cF[0][2]), KF.prop = ""; cF.length;) {
            let FF = cF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            KF.prop += cF.shift()[1]
          }
          for (KF.raws.between = ""; cF.length;) {
            if (sF = cF.shift(), ":" === sF[0]) {
              KF.raws.between += sF[1];
              break
            }
            "word" === sF[0] && /\w/.test(sF[1]) && this.unknownWord([sF]), KF.raws.between += sF[1]
          }
          "_" !== KF.prop[0] && "*" !== KF.prop[0] || (KF.raws.before += KF.prop[0], KF.prop = KF.prop.slice(1));
          let uF, iF = [];
          for (; cF.length && (uF = cF[0][0], "space" === uF || "comment" === uF);) iF.push(cF.shift());
          this.precheckMissedSemicolon(cF);
          for (let FF = cF.length - 1; FF >= 0; FF--) {
            if (sF = cF[FF], "!important" === sF[1].toLowerCase()) {
              KF.important = !0;
              let IF = this.stringFrom(cF, FF);
              IF = this.spacesFromEnd(cF) + IF, " !important" !== IF && (KF.raws.important = IF);
              break
            }
            if ("important" === sF[1].toLowerCase()) {
              let IF = cF.slice(0),
                sF = "";
              for (let cF = FF; cF > 0; cF--) {
                let FF = IF[cF][0];
                if (0 === sF.trim().indexOf("!") && "space" !== FF) break;
                sF = IF.pop()[1] + sF
              }
              0 === sF.trim().indexOf("!") && (KF.important = !0, KF.raws.important = sF, cF = IF)
            }
            if ("space" !== sF[0] && "comment" !== sF[0]) break
          }
          cF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (KF.raws.between += iF.map((FF => FF[1])).join(""), iF = []), this.raw(KF, "value", iF.concat(cF), IF), KF.value.includes(":") && !IF && this.checkMissedSemicolon(cF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let cF = new AF;
          this.init(cF, FF[2]), cF.selector = "", cF.raws.between = "", this.current = cF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.VV(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.VV(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        VV(FF) {
          let cF = this.input.fromOffset(FF);
          return {
            column: cF.col,
            line: cF.line,
            offset: FF
          }
        }
        init(FF, cF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.VV(cF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let cF = !1,
            IF = null,
            KF = !1,
            sF = null,
            AF = [],
            uF = FF[1].startsWith("--"),
            iF = [],
            bF = FF;
          for (; bF;) {
            if (IF = bF[0], iF.push(bF), "(" === IF || "[" === IF) sF || (sF = bF), AF.push("(" === IF ? ")" : "]");
            else if (uF && KF && "{" === IF) sF || (sF = bF), AF.push("}");
            else if (0 === AF.length) {
              if (";" === IF) {
                if (KF) return void this.decl(iF, uF);
                break
              }
              if ("{" === IF) return void this.rule(iF);
              if ("}" === IF) {
                this.tokenizer.back(iF.pop()), cF = !0;
                break
              }
              ":" === IF && (KF = !0)
            } else IF === AF[AF.length - 1] && (AF.pop(), 0 === AF.length && (sF = null));
            bF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (cF = !0), AF.length > 0 && this.unclosedBracket(sF), cF && KF) {
            if (!uF)
              for (; iF.length && (bF = iF[iF.length - 1][0], "space" === bF || "comment" === bF);) this.tokenizer.back(iF.pop());
            this.decl(iF, uF)
          } else this.unknownWord(iF)
        }
        parse() {
          let FF;
          for (; !this.tokenizer.endOfFile();) switch (FF = this.tokenizer.nextToken(), FF[0]) {
            case "space":
              this.spaces += FF[1];
              break;
            case ";":
              this.freeSemicolon(FF);
              break;
            case "}":
              this.end(FF);
              break;
            case "comment":
              this.comment(FF);
              break;
            case "at-word":
              this.atrule(FF);
              break;
            case "{":
              this.emptyRule(FF);
              break;
            default:
              this.other(FF)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(FF, cF, IF, KF) {
          let sF, AF, iF, bF, oF = IF.length,
            rF = "",
            GF = !0;
          for (let kF = 0; kF < oF; kF += 1) sF = IF[kF], AF = sF[0], "space" !== AF || kF !== oF - 1 || KF ? "comment" === AF ? (bF = IF[kF - 1] ? IF[kF - 1][0] : "empty", iF = IF[kF + 1] ? IF[kF + 1][0] : "empty", uF[bF] || uF[iF] || "," === rF.slice(-1) ? GF = !1 : rF += sF[1]) : rF += sF[1] : GF = !1;
          if (!GF) {
            let KF = IF.reduce(((FF, cF) => FF + cF[1]), "");
            FF.raws[cF] = {
              raw: KF,
              value: rF
            }
          }
          FF[cF] = rF
        }
        rule(FF) {
          FF.pop();
          let cF = new AF;
          this.init(cF, FF[0][2]), cF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(cF, "selector", FF), this.current = cF
        }
        spacesAndCommentsFromEnd(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[FF.length - 1][0], "space" === cF || "comment" === cF);) IF = FF.pop()[1] + IF;
          return IF
        }
        spacesAndCommentsFromStart(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[0][0], "space" === cF || "comment" === cF);) IF += FF.shift()[1];
          return IF
        }
        spacesFromEnd(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[FF.length - 1][0], "space" === cF);) IF = FF.pop()[1] + IF;
          return IF
        }
        stringFrom(FF, cF) {
          let IF = "";
          for (let KF = cF; KF < FF.length; KF++) IF += FF[KF][1];
          return FF.splice(cF, FF.length - cF), IF
        }
        unclosedBlock() {
          let FF = this.current.source.start;
          throw this.input.error("Unclosed block", FF.line, FF.column)
        }
        unclosedBracket(FF) {
          throw this.input.error("Unclosed bracket", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unexpectedClose(FF) {
          throw this.input.error("Unexpected }", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unknownWord(FF) {
          throw this.input.error("Unknown word", {
            offset: FF[0][2]
          }, {
            offset: FF[0][2] + FF[0][1].length
          })
        }
        unnamedAtrule(FF, cF) {
          throw this.input.error("At-rule without name", {
            offset: cF[2]
          }, {
            offset: cF[2] + cF[1].length
          })
        }
      }
    }

    function nI() {
      if (GI) return rI;
      GI = 1;
      let FF = TI(),
        cF = mI(),
        IF = aI();

      function KF(FF, KF) {
        let sF = new IF(FF, KF),
          AF = new cF(sF);
        try {
          AF.parse()
        } catch (uF) {
          throw uF
        }
        return AF.root
      }
      return rI = KF, KF.default = KF, FF.registerParse(KF), rI
    }

    function ZI() {
      if (QI) return kI;
      QI = 1;
      let {
        isClean: FF,
        my: cF
      } = fI(), IF = qI(), KF = eI(), sF = TI(), AF = dI(), uF = (XI(), lI()), iF = nI(), bF = OI();
      const oF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        rF = {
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
        GF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function kF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function QF(FF) {
        let cF = !1,
          IF = oF[FF.type];
        return "decl" === FF.type ? cF = FF.prop.toLowerCase() : "atrule" === FF.type && (cF = FF.name.toLowerCase()), cF && FF.append ? [IF, IF + "-" + cF, 0, IF + "Exit", IF + "Exit-" + cF] : cF ? [IF, IF + "-" + cF, IF + "Exit", IF + "Exit-" + cF] : FF.append ? [IF, 0, IF + "Exit"] : [IF, IF + "Exit"]
      }

      function YF(FF) {
        let cF;
        return cF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : QF(FF), {
          eventIndex: 0,
          events: cF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function zF(cF) {
        return cF[FF] = !1, cF.nodes && cF.nodes.forEach((FF => zF(FF))), cF
      }
      let BF = {};
      class JF {
        constructor(FF, IF, KF) {
          let AF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof IF || null === IF || "root" !== IF.type && "document" !== IF.type)
            if (IF instanceof JF || IF instanceof uF) AF = zF(IF.root), IF.map && ("undefined" === typeof KF.map && (KF.map = {}), KF.map.inline || (KF.map.inline = !1), KF.map.prev = IF.map);
            else {
              let FF = iF;
              KF.syntax && (FF = KF.syntax.parse), KF.parser && (FF = KF.parser), FF.parse && (FF = FF.parse);
              try {
                AF = FF(IF, KF)
              } catch (bF) {
                this.processed = !0, this.error = bF
              }
              AF && !AF[cF] && sF.rebuild(AF)
            }
          else AF = zF(IF);
          this.result = new uF(FF, AF, KF), this.helpers = {
            ...BF,
            postcss: BF,
            result: this.result
          }, this.plugins = this.processor.plugins.map((FF => "object" === typeof FF && FF.prepare ? {
            ...FF,
            ...FF.prepare(this.result)
          } : FF))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (FF) {
          return this.async().catch(FF)
        } finally(FF) {
          return this.async().then(FF, FF)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(FF, cF) {
          let IF = this.result.lastPlugin;
          try {
            cF && cF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? IF.postcssVersion : (FF.plugin = IF.postcssPlugin, FF.setMessage())
          } catch (KF) {
            console && console.error && console.error(KF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, cF, IF) => {
            this.listeners[cF] || (this.listeners[cF] = []), this.listeners[cF].push([FF, IF])
          };
          for (let cF of this.plugins)
            if ("object" === typeof cF)
              for (let IF in cF) {
                if (!rF[IF] && /^[A-Z]/.test(IF)) throw new Error(`Unknown event ${IF} in ${cF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!GF[IF])
                  if ("object" === typeof cF[IF])
                    for (let KF in cF[IF]) FF(cF, "*" === KF ? IF : IF + "-" + KF.toLowerCase(), cF[IF][KF]);
                  else "function" === typeof cF[IF] && FF(cF, IF, cF[IF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let IF = this.plugins[FF],
              KF = this.runOnRoot(IF);
            if (kF(KF)) try {
              await KF
            } catch (cF) {
              throw this.handleError(cF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let cF = this.result.root;
            for (; !cF[FF];) {
              cF[FF] = !0;
              let KF = [YF(cF)];
              for (; KF.length > 0;) {
                let FF = this.visitTick(KF);
                if (kF(FF)) try {
                  await FF
                } catch (IF) {
                  let FF = KF[KF.length - 1].node;
                  throw this.handleError(IF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, KF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === cF.type) {
                    let FF = cF.nodes.map((FF => KF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await KF(cF, this.helpers)
                } catch (IF) {
                  throw this.handleError(IF)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(FF) {
          this.result.lastPlugin = FF;
          try {
            if ("object" === typeof FF && FF.Once) {
              if ("document" === this.result.root.type) {
                let cF = this.result.root.nodes.map((cF => FF.Once(cF, this.helpers)));
                return kF(cF[0]) ? Promise.all(cF) : cF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (cF) {
            throw this.handleError(cF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            cF = KF;
          FF.syntax && (cF = FF.syntax.stringify), FF.stringifier && (cF = FF.stringifier), cF.stringify && (cF = cF.stringify);
          let sF = new IF(cF, this.result.root, this.result.opts).generate();
          return this.result.css = sF[0], this.result.map = sF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (kF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let cF = this.result.root;
            for (; !cF[FF];) cF[FF] = !0, this.walkSync(cF);
            if (this.listeners.OnceExit)
              if ("document" === cF.type)
                for (let FF of cF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, cF)
          }
          return this.result
        }
        then(FF, cF) {
          return this.async().then(FF, cF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, cF) {
          for (let [KF, sF] of FF) {
            let FF;
            this.result.lastPlugin = KF;
            try {
              FF = sF(cF, this.helpers)
            } catch (IF) {
              throw this.handleError(IF, cF.proxyOf)
            }
            if ("root" !== cF.type && "document" !== cF.type && !cF.parent) return !0;
            if (kF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(cF) {
          let IF = cF[cF.length - 1],
            {
              node: KF,
              visitors: sF
            } = IF;
          if ("root" !== KF.type && "document" !== KF.type && !KF.parent) return void cF.pop();
          if (sF.length > 0 && IF.visitorIndex < sF.length) {
            let [FF, cF] = sF[IF.visitorIndex];
            IF.visitorIndex += 1, IF.visitorIndex === sF.length && (IF.visitors = [], IF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return cF(KF.toProxy(), this.helpers)
            } catch (uF) {
              throw this.handleError(uF, KF)
            }
          }
          if (0 !== IF.iterator) {
            let sF, AF = IF.iterator;
            for (; sF = KF.nodes[KF.indexes[AF]];)
              if (KF.indexes[AF] += 1, !sF[FF]) return sF[FF] = !0, void cF.push(YF(sF));
            IF.iterator = 0, delete KF.indexes[AF]
          }
          let AF = IF.events;
          for (; IF.eventIndex < AF.length;) {
            let cF = AF[IF.eventIndex];
            if (IF.eventIndex += 1, 0 === cF) return void(KF.nodes && KF.nodes.length && (KF[FF] = !0, IF.iterator = KF.getIterator()));
            if (this.listeners[cF]) return void(IF.visitors = this.listeners[cF])
          }
          cF.pop()
        }
        walkSync(cF) {
          cF[FF] = !0;
          let IF = QF(cF);
          for (let KF of IF)
            if (0 === KF) cF.nodes && cF.each((cF => {
              cF[FF] || this.walkSync(cF)
            }));
            else {
              let FF = this.listeners[KF];
              if (FF && this.visitSync(FF, cF.toProxy())) return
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
      return JF.registerPostcss = FF => {
        BF = FF
      }, kI = JF, JF.default = JF, bF.registerLazyResult(JF), AF.registerLazyResult(JF), kI
    }

    function jI() {
      if (JI) return BI;
      JI = 1;
      let FF = function() {
          if (zI) return YI;
          zI = 1;
          let FF = qI(),
            cF = eI(),
            IF = (XI(), nI());
          const KF = lI();
          class sF {
            constructor(IF, sF, AF) {
              let uF;
              sF = sF.toString(), this.stringified = !1, this._processor = IF, this._css = sF, this._opts = AF, this._map = void 0;
              let iF = cF;
              this.result = new KF(this._processor, uF, this._opts), this.result.css = sF;
              let bF = this;
              Object.defineProperty(this.result, "root", {
                get: () => bF.root
              });
              let oF = new FF(iF, uF, this._opts, sF);
              if (oF.isMap()) {
                let [FF, cF] = oF.generate();
                FF && (this.result.css = FF), cF && (this.result.map = cF)
              } else oF.clearAnnotation(), this.result.css = oF.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (FF) {
              return this.async().catch(FF)
            } finally(FF) {
              return this.async().then(FF, FF)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(FF, cF) {
              return this.async().then(FF, cF)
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
              let FF, cF = IF;
              try {
                FF = cF(this._css, this._opts)
              } catch (KF) {
                this.error = KF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return YI = sF, sF.default = sF, YI
        }(),
        cF = ZI(),
        IF = dI(),
        KF = OI();
      class sF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let cF = [];
          for (let IF of FF)
            if (!0 === IF.postcss ? IF = IF() : IF.postcss && (IF = IF.postcss), "object" === typeof IF && Array.isArray(IF.plugins)) cF = cF.concat(IF.plugins);
            else if ("object" === typeof IF && IF.postcssPlugin) cF.push(IF);
          else if ("function" === typeof IF) cF.push(IF);
          else {
            if ("object" !== typeof IF || !IF.parse && !IF.stringify) throw new Error(IF + " is not a PostCSS plugin")
          }
          return cF
        }
        process(IF) {
          let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || KF.parser || KF.stringifier || KF.syntax ? new cF(this, IF, KF) : new FF(this, IF, KF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return BI = sF, sF.default = sF, KF.registerProcessor(sF), IF.registerProcessor(sF), BI
    }
    const NI = kc(function() {
      if (RI) return tI;
      RI = 1;
      let FF = tc(),
        cF = LI(),
        IF = ZI(),
        KF = TI(),
        sF = jI(),
        AF = eI(),
        uF = function() {
          if (VI) return SI;
          VI = 1;
          let FF = LI(),
            cF = xI(),
            IF = PI(),
            KF = HI(),
            sF = aI(),
            AF = OI(),
            uF = hI();

          function iF(bF, oF) {
            if (Array.isArray(bF)) return bF.map((FF => iF(FF)));
            let {
              inputs: rF,
              ...GF
            } = bF;
            if (rF) {
              oF = [];
              for (let FF of rF) {
                let IF = {
                  ...FF,
                  __proto__: sF.prototype
                };
                IF.map && (IF.map = {
                  ...IF.map,
                  __proto__: cF.prototype
                }), oF.push(IF)
              }
            }
            if (GF.nodes && (GF.nodes = bF.nodes.map((FF => iF(FF, oF)))), GF.source) {
              let {
                inputId: FF,
                ...cF
              } = GF.source;
              GF.source = cF, null != FF && (GF.source.input = oF[FF])
            }
            if ("root" === GF.type) return new AF(GF);
            if ("decl" === GF.type) return new FF(GF);
            if ("rule" === GF.type) return new uF(GF);
            if ("comment" === GF.type) return new IF(GF);
            if ("atrule" === GF.type) return new KF(GF);
            throw new Error("Unknown node type: " + bF.type)
          }
          return SI = iF, iF.default = iF, SI
        }(),
        iF = dI(),
        bF = yI(),
        oF = PI(),
        rF = HI(),
        GF = lI(),
        kF = aI(),
        QF = nI(),
        YF = UI(),
        zF = hI(),
        BF = OI(),
        JF = DI();

      function SF() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return 1 === cF.length && Array.isArray(cF[0]) && (cF = cF[0]), new sF(cF)
      }
      return SF.plugin = function(FF, cF) {
        let IF, KF = !1;

        function AF() {
          console && console.warn && !KF && (KF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(FF + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let IF = cF(...arguments);
          return IF.postcssPlugin = FF, IF.postcssVersion = (new sF).version, IF
        }
        return Object.defineProperty(AF, "postcss", {
          get: () => (IF || (IF = AF()), IF)
        }), AF.process = function(FF, cF, IF) {
          return SF([AF(IF)]).process(FF, cF)
        }, AF
      }, SF.stringify = AF, SF.parse = QF, SF.fromJSON = uF, SF.list = YF, SF.comment = FF => new oF(FF), SF.atRule = FF => new rF(FF), SF.decl = FF => new cF(FF), SF.rule = FF => new zF(FF), SF.root = FF => new BF(FF), SF.document = FF => new iF(FF), SF.CssSyntaxError = FF, SF.Declaration = cF, SF.pW = KF, SF.Processor = sF, SF.Document = iF, SF.Comment = oF, SF.Warning = bF, SF.AtRule = rF, SF.Result = GF, SF.Input = kF, SF.Rule = zF, SF.Root = BF, SF.Node = JF, IF.registerPostcss(SF), tI = SF, SF.default = SF, tI
    }());
    NI.stringify, NI.fromJSON, NI.plugin, NI.parse, NI.list, NI.document, NI.comment, NI.atRule, NI.rule, NI.decl, NI.root, NI.CssSyntaxError, NI.Declaration, NI.pW, NI.Processor, NI.Document, NI.Comment, NI.Warning, NI.AtRule, NI.Result, NI.Input, NI.Rule, NI.Root, NI.Node;
    const wI = {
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

    function EI(FF, cF) {
      const IF = null == cF ? void 0 : cF.stylesWithHoverClass.get(FF);
      if (IF) return IF;
      let KF = FF;
      try {
        KF = NI([rc, Gc]).process(FF).css
      } catch (sF) {
        console.warn("Failed to adapt css for replay", sF)
      }
      return null == cF || cF.stylesWithHoverClass.set(FF, KF), KF
    }

    function gI() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const WI = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      vI = new WeakSet;

    function FK(FF) {
      if (FF.UNSAFE_allowUnprotectedRebuild) return;
      const cF = FF.doc.defaultView;
      if (cF && (!vI.has(FF.doc) || ! function(FF) {
          if (!FF || "IFRAME" !== FF.tagName) return !1;
          if (!("sandbox" in FF)) return !1;
          const cF = Array.from(FF.sandbox);
          return 1 === cF.length && "allow-same-origin" === cF[0]
        }(cF.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function cK(FF, cF, IF, KF) {
      const {
        doc: sF,
        hackCss: AF,
        cache: uF
      } = KF;
      FF.childNodes.length ? function(FF, cF, IF, KF) {
        const sF = [];
        for (const rF of FF.childNodes) rF.type === bF.Text && sF.push(rF);
        const AF = cF.split("/* rr_split */");
        for (; AF.length > 1 && AF.length > sF.length;) AF.splice(-2, 2, AF.slice(-2).join(""));
        let uF = "";
        IF && (uF = EI(AF.join(""), KF));
        let iF = 0,
          oF = -1;
        for (let bF = 0; bF < sF.length && bF !== AF.length; bF++) {
          const FF = sF[bF];
          let cF = AF[bF];
          const KF = bF < AF.length - 1 ? AF[bF + 1] : null;
          if (IF && KF) {
            let FF = iF,
              IF = KF.length;
            IF = Math.min(IF, 30);
            let sF = !1;
            for (; IF > 2; IF--) {
              const cF = KF.substring(0, IF),
                AF = uF.substring(iF).indexOf(cF);
              if (sF = -1 !== AF, sF) {
                FF += AF;
                break
              }
            }
            sF || (FF += cF.length), cF = uF.substring(iF, FF), iF = FF
          } else IF && (cF = uF.substring(iF)); - 1 !== oF && (cF = cF.substring(oF)), KF && (-1 !== oF || cF.endsWith("0p") && KF.startsWith("x")) && (oF = KF.indexOf("}"), -1 !== oF && (oF += 1, cF += KF.substring(0, oF))), FF.textContent = cF
        }
      }(FF, IF, AF, uF) : (AF && (IF = EI(IF, uF)), cF.appendChild(sF.createTextNode(IF)))
    }

    function IK(FF, cF) {
      var IF;
      const {
        doc: KF,
        hackCss: sF,
        cache: AF
      } = cF;
      switch (FF.type) {
        case bF.Document:
          return KF.implementation.createDocument(null, "", null);
        case bF.DocumentType:
          return KF.implementation.createDocumentType(FF.name || "html", FF.publicId, FF.systemId);
        case bF.Element: {
          const sF = function(FF) {
            let cF = wI[FF.tagName] ? wI[FF.tagName] : FF.tagName;
            return "link" === cF && FF.attributes._cssText && (cF = "style"), cF
          }(FF);
          let AF;
          FF.isSVG ? AF = KF.createElementNS("http://www.w3.org/2000/svg", sF) : (FF.isCustom && (null == (IF = KF.defaultView) ? void 0 : IF.customElements) && !KF.defaultView.customElements.get(FF.tagName) && KF.defaultView.customElements.define(FF.tagName, class extends KF.defaultView.HTMLElement {}), AF = KF.createElement(sF));
          const iF = {};
          for (const IF in FF.attributes) {
            if (!Object.prototype.hasOwnProperty.call(FF.attributes, IF)) continue;
            let bF = FF.attributes[IF];
            if (("option" !== sF || "selected" !== IF || !1 !== bF) && null !== bF)
              if (!0 === bF && (bF = ""), IF.startsWith("rr_")) iF[IF] = bF;
              else {
                if ("string" !== typeof bF);
                else {
                  if ("style" === sF && "_cssText" === IF) {
                    cK(FF, AF, bF, cF);
                    continue
                  }
                  if ("textarea" === sF && "value" === IF) {
                    AF.appendChild(KF.createTextNode(bF)), FF.childNodes = [];
                    continue
                  }
                }
                try {
                  if (FF.isSVG && "xlink:href" === IF) AF.setAttributeNS("http://www.w3.org/1999/xlink", IF, bF.toString());
                  else if ("onload" === IF || "onclick" === IF || "onmouse" === IF.substring(0, 7)) AF.setAttribute("_" + IF, bF.toString());
                  else {
                    if ("meta" === sF && "Content-Security-Policy" === FF.attributes["http-equiv"] && "content" === IF) {
                      AF.setAttribute("csp-content", bF.toString());
                      continue
                    }
                    "link" === sF && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === sF && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === qF(FF.attributes.href) || ("img" === sF && FF.attributes.srcset && FF.attributes.rr_dataURL ? AF.setAttribute("rrweb-original-srcset", FF.attributes.srcset) : AF.setAttribute(IF, bF.toString()))
                  }
                } catch (uF) {}
              }
          }
          for (const cF in iF) {
            const IF = iF[cF];
            if ("canvas" === sF && "rr_dataURL" === cF) {
              const FF = KF.createElement("img");
              FF.onload = () => {
                const cF = AF.getContext("2d");
                cF && cF.drawImage(FF, 0, 0, FF.width, FF.height)
              }, FF.src = IF.toString(), AF.RRNodeType && (AF.rr_dataURL = IF.toString())
            } else if ("img" === sF && "rr_dataURL" === cF) {
              const cF = AF;
              cF.currentSrc.startsWith("data:") || (cF.setAttribute("rrweb-original-src", FF.attributes.src), cF.src = IF.toString())
            }
            if ("rr_width" === cF) AF.style.setProperty("width", IF.toString());
            else if ("rr_height" === cF) AF.style.setProperty("height", IF.toString());
            else if ("rr_mediaCurrentTime" === cF && "number" === typeof IF) AF.currentTime = IF;
            else if ("rr_mediaState" === cF) switch (IF) {
              case "played":
                AF.play().catch((FF => console.warn("media playback error", FF)));
                break;
              case "paused":
                AF.pause()
            } else "rr_mediaPlaybackRate" === cF && "number" === typeof IF ? AF.playbackRate = IF : "rr_mediaMuted" === cF && "boolean" === typeof IF ? AF.muted = IF : "rr_mediaLoop" === cF && "boolean" === typeof IF ? AF.loop = IF : "rr_mediaVolume" === cF && "number" === typeof IF ? AF.volume = IF : "rr_open_mode" === cF && AF.setAttribute("rr_open_mode", IF)
          }
          if (FF.isShadowHost)
            if (AF.shadowRoot)
              for (; AF.shadowRoot.firstChild;) AF.shadowRoot.removeChild(AF.shadowRoot.firstChild);
            else AF.attachShadow({
              mode: "open"
            });
          return "input" !== sF && "textarea" !== sF || AF.setAttribute("autocomplete", "off"), AF
        }
        case bF.Text:
          return FF.isStyle && sF ? KF.createTextNode(EI(FF.textContent, AF)) : KF.createTextNode(FF.textContent);
        case bF.CDATA:
          return KF.createCDATASection(FF.textContent);
        case bF.Comment:
          return KF.createComment(FF.textContent);
        default:
          return null
      }
    }

    function KK(FF, cF) {
      const {
        doc: IF,
        mirror: KF,
        skipChild: sF = !1,
        hackCss: AF = !0,
        afterAppend: uF,
        cache: iF
      } = cF;
      if (KF.has(FF.id)) {
        const cF = KF.NAF(FF.id),
          IF = KF.getMeta(cF);
        if (rF = FF, (oF = IF) && rF && oF.type === rF.type && (oF.type === bF.Document ? oF.compatMode === rF.compatMode : oF.type === bF.DocumentType ? oF.name === rF.name && oF.publicId === rF.publicId && oF.systemId === rF.systemId : oF.type === bF.Comment || oF.type === bF.Text || oF.type === bF.CDATA ? oF.textContent === rF.textContent : oF.type === bF.Element && oF.tagName === rF.tagName && JSON.stringify(oF.attributes) === JSON.stringify(rF.attributes) && oF.isSVG === rF.isSVG && oF.needBlock === rF.needBlock)) return KF.NAF(FF.id)
      }
      var oF, rF;
      let GF = IK(FF, {
        doc: IF,
        hackCss: AF,
        cache: iF
      });
      if (!GF) return null;
      if (FF.rootId && KF.NAF(FF.rootId) !== IF && KF.replace(FF.rootId, IF), FF.type === bF.Document && (IF.close(), IF.open(), "BackCompat" === FF.compatMode && FF.childNodes && FF.childNodes[0].type !== bF.DocumentType && (FF.childNodes[0].type === bF.Element && "xmlns" in FF.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === FF.childNodes[0].attributes.xmlns ? IF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : IF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), GF = IF), KF.add(GF, FF), (FF.type === bF.Document || FF.type === bF.Element) && !sF)
        for (const kF of FF.childNodes) {
          const cF = KK(kF, {
            doc: IF,
            mirror: KF,
            skipChild: !1,
            hackCss: AF,
            afterAppend: uF,
            cache: iF
          });
          if (cF) {
            if (kF.isShadow && tF(GF) && GF.shadowRoot) GF.shadowRoot.appendChild(cF);
            else if (FF.type === bF.Document && kF.type == bF.Element) {
              const FF = cF;
              let IF = null;
              FF.childNodes.forEach((FF => {
                "BODY" === FF.nodeName && (IF = FF)
              })), IF ? (FF.removeChild(IF), GF.appendChild(cF), FF.appendChild(IF)) : GF.appendChild(cF)
            } else GF.appendChild(cF);
            uF && uF(cF, kF.id)
          } else console.warn("Failed to rebuild", kF)
        }
      return GF
    }

    function sK(FF, cF) {
      FK(cF);
      const {
        doc: IF,
        onVisit: KF,
        hackCss: sF = !0,
        afterAppend: AF,
        cache: uF,
        mirror: iF = new eF
      } = cF, oF = KK(FF, {
        doc: IF,
        mirror: iF,
        skipChild: !1,
        hackCss: sF,
        afterAppend: AF,
        cache: uF
      });
      return function(FF, cF) {
        for (const KF of FF.getIds()) FF.has(KF) && (IF = FF.NAF(KF), cF(IF));
        var IF
      }(iF, (FF => {
        KF && KF(FF),
          function(FF, cF) {
            const IF = cF.getMeta(FF);
            if ((null == IF ? void 0 : IF.type) !== bF.Element) return;
            const KF = FF;
            for (const sF in IF.attributes) {
              if (!Object.prototype.hasOwnProperty.call(IF.attributes, sF) || !sF.startsWith("rr_")) continue;
              const FF = IF.attributes[sF];
              "rr_scrollLeft" === sF && (KF.scrollLeft = FF), "rr_scrollTop" === sF && (KF.scrollTop = FF)
            }
          }(FF, iF)
      })), oF
    }
    var AK = Object.defineProperty,
      uK = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? AK(FF, cF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: IF
      }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF),
      iK = Object.defineProperty,
      bK = (FF, cF, IF) => ((FF, cF, IF) => cF in FF ? iK(FF, cF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: IF
      }) : FF[cF] = IF)(FF, "symbol" !== typeof cF ? cF + "" : cF, IF);
    Date.now().toString();
    let oK = class {
      constructor() {
        bK(this, "idNodeMap", new Map), bK(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var cF;
        if (!FF) return -1;
        return (null == (cF = this.getMeta(FF)) ? void 0 : cF.id) ?? -1
      }
      NAF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const cF = this.getId(FF);
        this.idNodeMap.delete(cF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, cF) {
        const IF = cF.id;
        this.idNodeMap.set(IF, FF), this.nodeMetaMap.set(FF, cF)
      }
      replace(FF, cF) {
        const IF = this.NAF(FF);
        if (IF) {
          const FF = this.nodeMetaMap.get(IF);
          FF && this.nodeMetaMap.set(cF, FF)
        }
        this.idNodeMap.set(FF, cF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function rK(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function GK(FF) {
      if (FF.__esModule) return FF;
      var cF = FF.default;
      if ("function" == typeof cF) {
        var IF = function FF() {
          return this instanceof FF ? Reflect.construct(cF, arguments, this.constructor) : cF.apply(this, arguments)
        };
        IF.prototype = cF.prototype
      } else IF = {};
      return Object.defineProperty(IF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(cF) {
        var KF = Object.getOwnPropertyDescriptor(FF, cF);
        Object.defineProperty(IF, cF, KF.get ? KF : {
          enumerable: !0,
          get: function() {
            return FF[cF]
          }
        })
      })), IF
    }
    var kK, QK = {
      exports: {}
    };

    function YK() {
      if (kK) return QK.exports;
      kK = 1;
      var FF = String,
        cF = function() {
          return {
            isColorSupported: !1,
            reset: FF,
            bold: FF,
            dim: FF,
            italic: FF,
            underline: FF,
            inverse: FF,
            hidden: FF,
            strikethrough: FF,
            black: FF,
            red: FF,
            green: FF,
            yellow: FF,
            blue: FF,
            magenta: FF,
            cyan: FF,
            white: FF,
            gray: FF,
            bgBlack: FF,
            bgRed: FF,
            bgGreen: FF,
            bgYellow: FF,
            bgBlue: FF,
            bgMagenta: FF,
            bgCyan: FF,
            bgWhite: FF
          }
        };
      return QK.exports = cF(), QK.exports.createColors = cF, QK.exports
    }
    const zK = GK(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var BK, JK;

    function SK() {
      if (JK) return BK;
      JK = 1;
      let FF = YK(),
        cF = zK;
      class IF extends Error {
        constructor(FF, cF, KF, sF, AF, uF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, AF && (this.file = AF), sF && (this.source = sF), uF && (this.plugin = uF), "undefined" !== typeof cF && "undefined" !== typeof KF && ("number" === typeof cF ? (this.line = cF, this.column = KF) : (this.line = cF.line, this.column = cF.column, this.endLine = KF.line, this.endColumn = KF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, IF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(IF) {
          if (!this.source) return "";
          let KF = this.source;
          null == IF && (IF = FF.isColorSupported), cF && IF && (KF = cF(KF));
          let sF, AF, uF = KF.split(/\r?\n/),
            iF = Math.max(this.line - 3, 0),
            bF = Math.min(this.line + 2, uF.length),
            oF = String(bF).length;
          if (IF) {
            let {
              bold: cF,
              gray: IF,
              red: KF
            } = FF.createColors(!0);
            sF = FF => cF(KF(FF)), AF = FF => IF(FF)
          } else sF = AF = FF => FF;
          return uF.slice(iF, bF).map(((FF, cF) => {
            let IF = iF + 1 + cF,
              KF = " " + (" " + IF).slice(-oF) + " | ";
            if (IF === this.line) {
              let cF = AF(KF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sF(">") + AF(KF) + FF + "\n " + cF + sF("^")
            }
            return " " + AF(KF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return BK = IF, IF.default = IF, BK
    }
    var VK, tK, RK, pK, fK, MK, eK, DK, LK, CK, xK, aK, qK, PK, TK, dK, XK, yK, lK, HK, OK, UK, hK, mK, nK, ZK, jK, NK, wK, EK, gK, WK, vK, Fs, cs, Is, Ks, ss, As, us, is, bs, os, rs, Gs, ks, Qs, Ys, zs, Bs, Ss, Vs, ts, Rs = {};

    function ps() {
      return VK || (VK = 1, Rs.isClean = Symbol("isClean"), Rs.my = Symbol("my")), Rs
    }

    function fs() {
      if (RK) return tK;
      RK = 1;
      const FF = {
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
      class cF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, cF) {
          let IF = "@" + FF.name,
            KF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? IF += FF.raws.afterName : KF && (IF += " "), FF.nodes) this.block(FF, IF + KF);
          else {
            let sF = (FF.raws.between || "") + (cF ? ";" : "");
            this.builder(IF + KF + sF, FF)
          }
        }
        beforeAfter(FF, cF) {
          let IF;
          IF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === cF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let KF = FF.parent,
            sF = 0;
          for (; KF && "root" !== KF.type;) sF += 1, KF = KF.parent;
          if (IF.includes("\n")) {
            let cF = this.raw(FF, null, "indent");
            if (cF.length)
              for (let FF = 0; FF < sF; FF++) IF += cF
          }
          return IF
        }
        block(FF, cF) {
          let IF, KF = this.raw(FF, "between", "beforeOpen");
          this.builder(cF + KF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), IF = this.raw(FF, "after")) : IF = this.raw(FF, "after", "emptyBody"), IF && this.builder(IF), this.builder("}", FF, "end")
        }
        body(FF) {
          let cF = FF.nodes.length - 1;
          for (; cF > 0 && "comment" === FF.nodes[cF].type;) cF -= 1;
          let IF = this.raw(FF, "semicolon");
          for (let KF = 0; KF < FF.nodes.length; KF++) {
            let sF = FF.nodes[KF],
              AF = this.raw(sF, "before");
            AF && this.builder(AF), this.stringify(sF, cF !== KF || IF)
          }
        }
        comment(FF) {
          let cF = this.raw(FF, "left", "commentLeft"),
            IF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + cF + FF.text + IF + "*/", FF)
        }
        decl(FF, cF) {
          let IF = this.raw(FF, "between", "colon"),
            KF = FF.prop + IF + this.rawValue(FF, "value");
          FF.important && (KF += FF.raws.important || " !important"), cF && (KF += ";"), this.builder(KF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(cF, IF, KF) {
          let sF;
          if (KF || (KF = IF), IF && (sF = cF.raws[IF], "undefined" !== typeof sF)) return sF;
          let AF = cF.parent;
          if ("before" === KF) {
            if (!AF || "root" === AF.type && AF.first === cF) return "";
            if (AF && "document" === AF.type) return ""
          }
          if (!AF) return FF[KF];
          let uF = cF.root();
          if (uF.rawCache || (uF.rawCache = {}), "undefined" !== typeof uF.rawCache[KF]) return uF.rawCache[KF];
          if ("before" === KF || "after" === KF) return this.beforeAfter(cF, KF);
          {
            let FF = "raw" + ((iF = KF)[0].toUpperCase() + iF.slice(1));
            this[FF] ? sF = this[FF](uF, cF) : uF.walk((FF => {
              if (sF = FF.raws[IF], "undefined" !== typeof sF) return !1
            }))
          }
          var iF;
          return "undefined" === typeof sF && (sF = FF[KF]), uF.rawCache[KF] = sF, sF
        }
        rawBeforeClose(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return cF = FF.raws.after, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
          })), cF && (cF = cF.replace(/\S/g, "")), cF
        }
        rawBeforeComment(FF, cF) {
          let IF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeDecl") : IF && (IF = IF.replace(/\S/g, "")), IF
        }
        rawBeforeDecl(FF, cF) {
          let IF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return IF = FF.raws.before, IF.includes("\n") && (IF = IF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof IF ? IF = this.raw(cF, null, "beforeRule") : IF && (IF = IF.replace(/\S/g, "")), IF
        }
        rawBeforeOpen(FF) {
          let cF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (cF = FF.raws.between, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawBeforeRule(FF) {
          let cF;
          return FF.walk((IF => {
            if (IF.nodes && (IF.parent !== FF || FF.first !== IF) && "undefined" !== typeof IF.raws.before) return cF = IF.raws.before, cF.includes("\n") && (cF = cF.replace(/[^\n]+$/, "")), !1
          })), cF && (cF = cF.replace(/\S/g, "")), cF
        }
        rawColon(FF) {
          let cF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return cF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), cF
        }
        rawEmptyBody(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (cF = FF.raws.after, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let cF;
          return FF.walk((IF => {
            let KF = IF.parent;
            if (KF && KF !== FF && KF.parent && KF.parent === FF && "undefined" !== typeof IF.raws.before) {
              let FF = IF.raws.before.split("\n");
              return cF = FF[FF.length - 1], cF = cF.replace(/\S/g, ""), !1
            }
          })), cF
        }
        rawSemicolon(FF) {
          let cF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (cF = FF.raws.semicolon, "undefined" !== typeof cF)) return !1
          })), cF
        }
        rawValue(FF, cF) {
          let IF = FF[cF],
            KF = FF.raws[cF];
          return KF && KF.value === IF ? KF.raw : IF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, cF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, cF)
        }
      }
      return tK = cF, cF.default = cF, tK
    }

    function Ms() {
      if (fK) return pK;
      fK = 1;
      let FF = fs();

      function cF(cF, IF) {
        new FF(IF).stringify(cF)
      }
      return pK = cF, cF.default = cF, pK
    }

    function es() {
      if (eK) return MK;
      eK = 1;
      let {
        isClean: FF,
        my: cF
      } = ps(), IF = SK(), KF = fs(), sF = Ms();

      function AF(FF, cF) {
        let IF = new FF.constructor;
        for (let KF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, KF)) continue;
          if ("proxyCache" === KF) continue;
          let sF = FF[KF],
            uF = typeof sF;
          "parent" === KF && "object" === uF ? cF && (IF[KF] = cF) : "source" === KF ? IF[KF] = sF : Array.isArray(sF) ? IF[KF] = sF.map((FF => AF(FF, IF))) : ("object" === uF && null !== sF && (sF = AF(sF)), IF[KF] = sF)
        }
        return IF
      }
      class uF {
        constructor() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[cF] = !0;
          for (let FF in IF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let cF of IF[FF]) "function" === typeof cF.clone ? this.append(cF.clone()) : this.append(cF)
            } else this[FF] = IF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let cF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${cF.input.from}:${cF.start.line}:${cF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let cF in FF) this[cF] = FF[cF];
          return this
        }
        before(FF) {
          return this.parent.insertBefore(this, FF), this
        }
        cleanRaws(FF) {
          delete this.raws.before, delete this.raws.after, FF || delete this.raws.between
        }
        clone() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = AF(this);
          for (let IF in FF) cF[IF] = FF[IF];
          return cF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = this.clone(FF);
          return this.parent.insertAfter(this, cF), cF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            cF = this.clone(FF);
          return this.parent.insertBefore(this, cF), cF
        }
        error(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: IF,
              start: KF
            } = this.rangeBy(cF);
            return this.source.input.error(FF, {
              column: KF.column,
              line: KF.line
            }, {
              column: IF.column,
              line: IF.line
            }, cF)
          }
          return new IF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, cF) => "proxyOf" === cF ? FF : "root" === cF ? () => FF.root().toProxy() : FF[cF],
            set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "prop" !== cF && "value" !== cF && "name" !== cF && "params" !== cF && "important" !== cF && "text" !== cF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let cF = this;
            for (; cF = cF.parent;) cF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, cF) {
          let IF = this.source.start;
          if (FF.index) IF = this.positionInside(FF.index, cF);
          else if (FF.word) {
            let KF = (cF = this.toString()).indexOf(FF.word); - 1 !== KF && (IF = this.positionInside(KF, cF))
          }
          return IF
        }
        positionInside(FF, cF) {
          let IF = cF || this.toString(),
            KF = this.source.start.column,
            sF = this.source.start.line;
          for (let AF = 0; AF < FF; AF++) "\n" === IF[AF] ? (KF = 1, sF += 1) : KF += 1;
          return {
            column: KF,
            line: sF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let cF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            IF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: cF.column + 1,
              line: cF.line
            };
          if (FF.word) {
            let KF = this.toString(),
              sF = KF.indexOf(FF.word); - 1 !== sF && (cF = this.positionInside(sF, KF), IF = this.positionInside(sF + FF.word.length, KF))
          } else FF.start ? cF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (cF = this.positionInside(FF.index)), FF.end ? IF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? IF = this.positionInside(FF.endIndex) : FF.index && (IF = this.positionInside(FF.index + 1));
          return (IF.line < cF.line || IF.line === cF.line && IF.column <= cF.column) && (IF = {
            column: cF.column + 1,
            line: cF.line
          }), {
            end: IF,
            start: cF
          }
        }
        raw(FF, cF) {
          return (new KF).raw(this, FF, cF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let KF = this,
              sF = !1;
            for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
            for (let FF of cF) FF === this ? sF = !0 : sF ? (this.parent.insertAfter(KF, FF), KF = FF) : this.parent.insertBefore(KF, FF);
            sF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, cF) {
          let IF = {},
            KF = null == cF;
          cF = cF || new Map;
          let sF = 0;
          for (let AF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, AF)) continue;
            if ("parent" === AF || "proxyCache" === AF) continue;
            let FF = this[AF];
            if (Array.isArray(FF)) IF[AF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, cF) : FF));
            else if ("object" === typeof FF && FF.toJSON) IF[AF] = FF.toJSON(null, cF);
            else if ("source" === AF) {
              let KF = cF.get(FF.input);
              null == KF && (KF = sF, cF.set(FF.input, sF), sF++), IF[AF] = {
                end: FF.end,
                inputId: KF,
                start: FF.start
              }
            } else IF[AF] = FF
          }
          return KF && (IF.inputs = [...cF.keys()].map((FF => FF.toJSON()))), IF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sF;
          FF.stringify && (FF = FF.stringify);
          let cF = "";
          return FF(this, (FF => {
            cF += FF
          })), cF
        }
        warn(FF, cF, IF) {
          let KF = {
            node: this
          };
          for (let sF in IF) KF[sF] = IF[sF];
          return FF.warn(cF, KF)
        }
        get proxyOf() {
          return this
        }
      }
      return MK = uF, uF.default = uF, MK
    }

    function Ds() {
      if (LK) return DK;
      LK = 1;
      let FF = es();
      class cF extends FF {
        constructor(FF) {
          FF && "undefined" !== typeof FF.value && "string" !== typeof FF.value && (FF = {
            ...FF,
            value: String(FF.value)
          }), super(FF), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return DK = cF, cF.default = cF, DK
    }

    function Ls() {
      if (xK) return CK;
      xK = 1;
      return CK = {
        nanoid: function() {
          let FF = "",
            cF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; cF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let IF = "",
              KF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cF;
            for (; KF--;) IF += FF[Math.random() * FF.length | 0];
            return IF
          }
        }
      }, CK
    }

    function Cs() {
      if (qK) return aK;
      qK = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = zK, {
        existsSync: IF,
        readFileSync: KF
      } = zK, {
        dirname: sF,
        join: AF
      } = zK;
      class uF {
        constructor(FF, cF) {
          if (!1 === cF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let IF = cF.map ? cF.map.prev : void 0,
            KF = this.loadMap(cF.from, IF);
          !this.mapFile && cF.from && (this.mapFile = cF.from), this.mapFile && (this.root = sF(this.mapFile)), KF && (this.text = KF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return cF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(cF, "base64").toString() : window.atob(cF);
          var cF;
          let IF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + IF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let cF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!cF) return;
          let IF = FF.lastIndexOf(cF.pop()),
            KF = FF.indexOf("*/", IF);
          IF > -1 && KF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(IF, KF)))
        }
        loadFile(FF) {
          if (this.root = sF(FF), IF(FF)) return this.mapFile = FF, KF(FF, "utf-8").toString().trim()
        }
        loadMap(IF, KF) {
          if (!1 === KF) return !1;
          if (KF) {
            if ("string" === typeof KF) return KF;
            if ("function" !== typeof KF) {
              if (KF instanceof FF) return cF.fromSourceMap(KF).toString();
              if (KF instanceof cF) return KF.toString();
              if (this.isMap(KF)) return JSON.stringify(KF);
              throw new Error("Unsupported previous source map format: " + KF.toString())
            } {
              let FF = KF(IF);
              if (FF) {
                let cF = this.loadFile(FF);
                if (!cF) throw new Error("Unable to load previous source map: " + FF.toString());
                return cF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return IF && (FF = AF(sF(IF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, cF) {
          return !!FF && FF.substr(0, cF.length) === cF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return aK = uF, uF.default = uF, aK
    }

    function xs() {
      if (TK) return PK;
      TK = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = zK, {
        fileURLToPath: IF,
        pathToFileURL: KF
      } = zK, {
        isAbsolute: sF,
        resolve: AF
      } = zK, {
        nanoid: uF
      } = Ls(), iF = zK, bF = SK(), oF = Cs(), rF = Symbol("fromOffsetCache"), GF = Boolean(FF && cF), kF = Boolean(AF && sF);
      class QF {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, cF.from && (!kF || /^\w+:\/\//.test(cF.from) || sF(cF.from) ? this.file = cF.from : this.file = AF(cF.from)), kF && GF) {
            let FF = new oF(this.css, cF);
            if (FF.text) {
              this.map = FF;
              let cF = FF.consumer().file;
              !this.file && cF && (this.file = this.mapResolve(cF))
            }
          }
          this.file || (this.id = "<input css " + uF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, cF, IF) {
          let sF, AF, uF, iF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (cF && "object" === typeof cF) {
            let FF = cF,
              KF = IF;
            if ("number" === typeof FF.offset) {
              let KF = this.fromOffset(FF.offset);
              cF = KF.line, IF = KF.col
            } else cF = FF.line, IF = FF.column;
            if ("number" === typeof KF.offset) {
              let FF = this.fromOffset(KF.offset);
              AF = FF.line, uF = FF.col
            } else AF = KF.line, uF = KF.column
          } else if (!IF) {
            let FF = this.fromOffset(cF);
            cF = FF.line, IF = FF.col
          }
          let oF = this.origin(cF, IF, AF, uF);
          return sF = oF ? new bF(FF, void 0 === oF.endLine ? oF.line : {
            column: oF.column,
            line: oF.line
          }, void 0 === oF.endLine ? oF.column : {
            column: oF.endColumn,
            line: oF.endLine
          }, oF.source, oF.file, iF.plugin) : new bF(FF, void 0 === AF ? cF : {
            column: IF,
            line: cF
          }, void 0 === AF ? IF : {
            column: uF,
            line: AF
          }, this.css, this.file, iF.plugin), sF.input = {
            column: IF,
            endColumn: uF,
            endLine: AF,
            line: cF,
            source: this.css
          }, this.file && (KF && (sF.input.url = KF(this.file).toString()), sF.input.file = this.file), sF
        }
        fromOffset(FF) {
          let cF, IF;
          if (this[rF]) IF = this[rF];
          else {
            let FF = this.css.split("\n");
            IF = new Array(FF.length);
            let cF = 0;
            for (let KF = 0, sF = FF.length; KF < sF; KF++) IF[KF] = cF, cF += FF[KF].length + 1;
            this[rF] = IF
          }
          cF = IF[IF.length - 1];
          let KF = 0;
          if (FF >= cF) KF = IF.length - 1;
          else {
            let cF, sF = IF.length - 2;
            for (; KF < sF;)
              if (cF = KF + (sF - KF >> 1), FF < IF[cF]) sF = cF - 1;
              else {
                if (!(FF >= IF[cF + 1])) {
                  KF = cF;
                  break
                }
                KF = cF + 1
              }
          }
          return {
            col: FF - IF[KF] + 1,
            line: KF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : AF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, cF, AF, uF) {
          if (!this.map) return !1;
          let iF, bF, oF = this.map.consumer(),
            rF = oF.originalPositionFor({
              column: cF,
              line: FF
            });
          if (!rF.source) return !1;
          "number" === typeof AF && (iF = oF.originalPositionFor({
            column: uF,
            line: AF
          })), bF = sF(rF.source) ? KF(rF.source) : new URL(rF.source, this.map.consumer().sourceRoot || KF(this.map.mapFile));
          let GF = {
            column: rF.column,
            endColumn: iF && iF.column,
            endLine: iF && iF.line,
            line: rF.line,
            url: bF.toString()
          };
          if ("file:" === bF.protocol) {
            if (!IF) throw new Error("file: protocol is not available in this PostCSS build");
            GF.file = IF(bF)
          }
          let kF = oF.sourceContentFor(rF.source);
          return kF && (GF.source = kF), GF
        }
        toJSON() {
          let FF = {};
          for (let cF of ["hasBOM", "css", "file", "id"]) null != this[cF] && (FF[cF] = this[cF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return PK = QF, QF.default = QF, iF && iF.registerInput && iF.registerInput(QF), PK
    }

    function as() {
      if (XK) return dK;
      XK = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: cF
      } = zK, {
        dirname: IF,
        relative: KF,
        resolve: sF,
        sep: AF
      } = zK, {
        pathToFileURL: uF
      } = zK, iF = xs(), bF = Boolean(FF && cF), oF = Boolean(IF && sF && KF && AF);
      return dK = class {
        constructor(FF, cF, IF, KF) {
          this.stringify = FF, this.mapOpts = IF.map || {}, this.root = cF, this.opts = IF, this.css = KF, this.originalCSS = KF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let cF = "\n";
          this.css.includes("\r\n") && (cF = "\r\n"), this.css += cF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let cF of this.previous()) {
            let KF, sF = this.toUrl(this.path(cF.file)),
              AF = cF.root || IF(cF.file);
            !1 === this.mapOpts.sourcesContent ? (KF = new FF(cF.text), KF.sourcesContent && (KF.sourcesContent = null)) : KF = cF.consumer(), this.map.applySourceMap(KF, sF, this.toUrl(this.path(AF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let cF = this.root.nodes.length - 1; cF >= 0; cF--) FF = this.root.nodes[cF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(cF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), oF && bF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (cF => {
              FF += cF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = cF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new cF({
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
          this.css = "", this.map = new cF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, IF, KF = 1,
            sF = 1,
            AF = "<no source>",
            uF = {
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
          this.stringify(this.root, ((cF, iF, bF) => {
            if (this.css += cF, iF && "end" !== bF && (uF.generated.line = KF, uF.generated.column = sF - 1, iF.source && iF.source.start ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.start.line, uF.original.column = iF.source.start.column - 1, this.map.addMapping(uF)) : (uF.source = AF, uF.original.line = 1, uF.original.column = 0, this.map.addMapping(uF))), FF = cF.match(/\n/g), FF ? (KF += FF.length, IF = cF.lastIndexOf("\n"), sF = cF.length - IF) : sF += cF.length, iF && "start" !== bF) {
              let FF = iF.parent || {
                raws: {}
              };
              ("decl" === iF.type || "atrule" === iF.type && !iF.nodes) && iF === FF.last && !FF.raws.semicolon || (iF.source && iF.source.end ? (uF.source = this.sourcePath(iF), uF.original.line = iF.source.end.line, uF.original.column = iF.source.end.column - 1, uF.generated.line = KF, uF.generated.column = sF - 2, this.map.addMapping(uF)) : (uF.source = AF, uF.original.line = 1, uF.original.column = 0, uF.generated.line = KF, uF.generated.column = sF - 1, this.map.addMapping(uF)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((FF => FF.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let FF = this.mapOpts.annotation;
          return ("undefined" === typeof FF || !0 === FF) && (!this.previous().length || this.previous().some((FF => FF.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((FF => FF.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(FF) {
          if (this.mapOpts.absolute) return FF;
          if (60 === FF.charCodeAt(0)) return FF;
          if (/^\w+:\/\//.test(FF)) return FF;
          let cF = this.memoizedPaths.get(FF);
          if (cF) return cF;
          let AF = this.opts.to ? IF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (AF = IF(sF(AF, this.mapOpts.annotation)));
          let uF = KF(AF, FF);
          return this.memoizedPaths.set(FF, uF), uF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let cF = FF.source.input.map;
                this.previousMaps.includes(cF) || this.previousMaps.push(cF)
              }
            }));
            else {
              let FF = new iF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((cF => {
            if (cF.source) {
              let IF = cF.source.input.from;
              if (IF && !FF[IF]) {
                FF[IF] = !0;
                let KF = this.usesFileUrls ? this.toFileUrl(IF) : this.toUrl(this.path(IF));
                this.map.setSourceContent(KF, cF.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let FF = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(FF, this.css)
          }
        }
        sourcePath(FF) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(FF.source.input.from) : this.toUrl(this.path(FF.source.input.from))
        }
        toBase64(FF) {
          return Buffer ? Buffer.from(FF).toString("base64") : window.btoa(unescape(encodeURIComponent(FF)))
        }
        toFileUrl(FF) {
          let cF = this.memoizedFileURLs.get(FF);
          if (cF) return cF;
          if (uF) {
            let cF = uF(FF).toString();
            return this.memoizedFileURLs.set(FF, cF), cF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let cF = this.memoizedURLs.get(FF);
          if (cF) return cF;
          "\\" === AF && (FF = FF.replace(/\\/g, "/"));
          let IF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, IF), IF
        }
      }
    }

    function qs() {
      if (lK) return yK;
      lK = 1;
      let FF = es();
      class cF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return yK = cF, cF.default = cF, yK
    }

    function Ps() {
      if (OK) return HK;
      OK = 1;
      let FF, cF, IF, KF, {
          isClean: sF,
          my: AF
        } = ps(),
        uF = Ds(),
        iF = qs(),
        bF = es();

      function oF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = oF(FF.nodes)), delete FF.source, FF)))
      }

      function rF(FF) {
        if (FF[sF] = !1, FF.proxyOf.nodes)
          for (let cF of FF.proxyOf.nodes) rF(cF)
      }
      class GF extends bF {
        append() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          for (let KF of cF) {
            let FF = this.normalize(KF, this.last);
            for (let cF of FF) this.proxyOf.nodes.push(cF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let cF of this.nodes) cF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let cF, IF, KF = this.getIterator();
          for (; this.indexes[KF] < this.proxyOf.nodes.length && (cF = this.indexes[KF], IF = FF(this.proxyOf.nodes[cF], cF), !1 !== IF);) this.indexes[KF] += 1;
          return delete this.indexes[KF], IF
        }
        every(FF) {
          return this.nodes.every(FF)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let FF = this.lastEach;
          return this.indexes[FF] = 0, FF
        }
        getProxyProcessor() {
          return {
            get: (FF, cF) => "proxyOf" === cF ? FF : FF[cF] ? "each" === cF || "string" === typeof cF && cF.startsWith("walk") ? function() {
              for (var IF = arguments.length, KF = new Array(IF), sF = 0; sF < IF; sF++) KF[sF] = arguments[sF];
              return FF[cF](...KF.map((FF => "function" === typeof FF ? (cF, IF) => FF(cF.toProxy(), IF) : FF)))
            } : "every" === cF || "some" === cF ? IF => FF[cF]((function(FF) {
              for (var cF = arguments.length, KF = new Array(cF > 1 ? cF - 1 : 0), sF = 1; sF < cF; sF++) KF[sF - 1] = arguments[sF];
              return IF(FF.toProxy(), ...KF)
            })) : "root" === cF ? () => FF.root().toProxy() : "nodes" === cF ? FF.nodes.map((FF => FF.toProxy())) : "first" === cF || "last" === cF ? FF[cF].toProxy() : FF[cF] : FF[cF],
            set: (FF, cF, IF) => (FF[cF] === IF || (FF[cF] = IF, "name" !== cF && "params" !== cF && "selector" !== cF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, cF) {
          let IF, KF = this.index(FF),
            sF = this.normalize(cF, this.proxyOf.nodes[KF]).reverse();
          KF = this.index(FF);
          for (let AF of sF) this.proxyOf.nodes.splice(KF + 1, 0, AF);
          for (let AF in this.indexes) IF = this.indexes[AF], KF < IF && (this.indexes[AF] = IF + sF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, cF) {
          let IF, KF = this.index(FF),
            sF = 0 === KF && "prepend",
            AF = this.normalize(cF, this.proxyOf.nodes[KF], sF).reverse();
          KF = this.index(FF);
          for (let uF of AF) this.proxyOf.nodes.splice(KF, 0, uF);
          for (let uF in this.indexes) IF = this.indexes[uF], KF <= IF && (this.indexes[uF] = IF + AF.length);
          return this.markDirty(), this
        }
        normalize(KF, bF) {
          if ("string" === typeof KF) KF = oF(FF(KF).nodes);
          else if ("undefined" === typeof KF) KF = [];
          else if (Array.isArray(KF)) {
            KF = KF.slice(0);
            for (let FF of KF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === KF.type && "document" !== this.type) {
            KF = KF.nodes.slice(0);
            for (let FF of KF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (KF.type) KF = [KF];
          else if (KF.prop) {
            if ("undefined" === typeof KF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof KF.value && (KF.value = String(KF.value)), KF = [new uF(KF)]
          } else if (KF.selector) KF = [new cF(KF)];
          else if (KF.name) KF = [new IF(KF)];
          else {
            if (!KF.text) throw new Error("Unknown node type in node creation");
            KF = [new iF(KF)]
          }
          return KF.map((FF => (FF[AF] || GF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[sF] && rF(FF), "undefined" === typeof FF.raws.before && bF && "undefined" !== typeof bF.raws.before && (FF.raws.before = bF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          cF = cF.reverse();
          for (let KF of cF) {
            let FF = this.normalize(KF, this.first, "prepend").reverse();
            for (let cF of FF) this.proxyOf.nodes.unshift(cF);
            for (let cF in this.indexes) this.indexes[cF] = this.indexes[cF] + FF.length
          }
          return this.markDirty(), this
        }
        push(FF) {
          return FF.parent = this, this.proxyOf.nodes.push(FF), this
        }
        removeAll() {
          for (let FF of this.proxyOf.nodes) FF.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(FF) {
          let cF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let IF in this.indexes) cF = this.indexes[IF], cF >= FF && (this.indexes[IF] = cF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, cF, IF) {
          return IF || (IF = cF, cF = {}), this.walkDecls((KF => {
            cF.props && !cF.props.includes(KF.prop) || cF.fast && !KF.value.includes(cF.fast) || (KF.value = KF.value.replace(FF, IF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((cF, IF) => {
            let KF;
            try {
              KF = FF(cF, IF)
            } catch (sF) {
              throw cF.addToError(sF)
            }
            return !1 !== KF && cF.walk && (KF = cF.walk(FF)), KF
          }))
        }
        walkAtRules(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("atrule" === IF.type && FF.test(IF.name)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("atrule" === IF.type && IF.name === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("atrule" === FF.type) return cF(FF, IF)
          })))
        }
        walkComments(FF) {
          return this.walk(((cF, IF) => {
            if ("comment" === cF.type) return FF(cF, IF)
          }))
        }
        walkDecls(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("decl" === IF.type && FF.test(IF.prop)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("decl" === IF.type && IF.prop === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("decl" === FF.type) return cF(FF, IF)
          })))
        }
        walkRules(FF, cF) {
          return cF ? FF instanceof RegExp ? this.walk(((IF, KF) => {
            if ("rule" === IF.type && FF.test(IF.selector)) return cF(IF, KF)
          })) : this.walk(((IF, KF) => {
            if ("rule" === IF.type && IF.selector === FF) return cF(IF, KF)
          })) : (cF = FF, this.walk(((FF, IF) => {
            if ("rule" === FF.type) return cF(FF, IF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return GF.registerParse = cF => {
        FF = cF
      }, GF.registerRule = FF => {
        cF = FF
      }, GF.registerAtRule = FF => {
        IF = FF
      }, GF.registerRoot = FF => {
        KF = FF
      }, HK = GF, GF.default = GF, GF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, IF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, cF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, uF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, iF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, KF.prototype), FF[AF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          GF.rebuild(FF)
        }))
      }, HK
    }

    function Ts() {
      if (hK) return UK;
      hK = 1;
      let FF, cF, IF = Ps();
      class KF extends IF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new cF, this, IF).stringify()
        }
      }
      return KF.registerLazyResult = cF => {
        FF = cF
      }, KF.registerProcessor = FF => {
        cF = FF
      }, UK = KF, KF.default = KF, UK
    }

    function ds() {
      if (nK) return mK;
      nK = 1;
      let FF = {};
      return mK = function(cF) {
        FF[cF] || (FF[cF] = !0, "undefined" !== typeof console && console.warn && console.warn(cF))
      }
    }

    function Xs() {
      if (jK) return ZK;
      jK = 1;
      class FF {
        constructor(FF) {
          let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, cF.node && cF.node.source) {
            let FF = cF.node.rangeBy(cF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let IF in cF) this[IF] = cF[IF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ZK = FF, FF.default = FF, ZK
    }

    function ys() {
      if (wK) return NK;
      wK = 1;
      let FF = Xs();
      class cF {
        constructor(FF, cF, IF) {
          this.processor = FF, this.messages = [], this.root = cF, this.opts = IF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(cF) {
          let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          IF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (IF.plugin = this.lastPlugin.postcssPlugin);
          let KF = new FF(cF, IF);
          return this.messages.push(KF), KF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return NK = cF, cF.default = cF, NK
    }

    function ls() {
      if (vK) return WK;
      vK = 1;
      let FF = Ps();
      class cF extends FF {
        constructor(FF) {
          super(FF), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return WK = cF, cF.default = cF, FF.registerAtRule(cF), WK
    }

    function Hs() {
      if (cs) return Fs;
      cs = 1;
      let FF, cF, IF = Ps();
      class KF extends IF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, cF, IF) {
          let KF = super.normalize(FF);
          if (cF)
            if ("prepend" === IF) this.nodes.length > 1 ? cF.raws.before = this.nodes[1].raws.before : delete cF.raws.before;
            else if (this.first !== cF)
            for (let sF of KF) sF.raws.before = cF.raws.before;
          return KF
        }
        removeChild(FF, cF) {
          let IF = this.index(FF);
          return !cF && 0 === IF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[IF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let IF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new cF, this, IF).stringify()
        }
      }
      return KF.registerLazyResult = cF => {
        FF = cF
      }, KF.registerProcessor = FF => {
        cF = FF
      }, Fs = KF, KF.default = KF, IF.registerRoot(KF), Fs
    }

    function Os() {
      if (Ks) return Is;
      Ks = 1;
      let FF = {
        comma: cF => FF.split(cF, [","], !0),
        space: cF => FF.split(cF, [" ", "\n", "\t"]),
        split(FF, cF, IF) {
          let KF = [],
            sF = "",
            AF = !1,
            uF = 0,
            iF = !1,
            bF = "",
            oF = !1;
          for (let rF of FF) oF ? oF = !1 : "\\" === rF ? oF = !0 : iF ? rF === bF && (iF = !1) : '"' === rF || "'" === rF ? (iF = !0, bF = rF) : "(" === rF ? uF += 1 : ")" === rF ? uF > 0 && (uF -= 1) : 0 === uF && cF.includes(rF) && (AF = !0), AF ? ("" !== sF && KF.push(sF.trim()), sF = "", AF = !1) : sF += rF;
          return (IF || "" !== sF) && KF.push(sF.trim()), KF
        }
      };
      return Is = FF, FF.default = FF, Is
    }

    function Us() {
      if (As) return ss;
      As = 1;
      let FF = Ps(),
        cF = Os();
      class IF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return cF.comma(this.selector)
        }
        set selectors(FF) {
          let cF = this.selector ? this.selector.match(/,\s*/) : null,
            IF = cF ? cF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(IF)
        }
      }
      return ss = IF, IF.default = IF, FF.registerRule(IF), ss
    }

    function hs() {
      if (is) return us;
      is = 1;
      let FF = Ds(),
        cF = function() {
          if (gK) return EK;
          gK = 1;
          const FF = "'".charCodeAt(0),
            cF = '"'.charCodeAt(0),
            IF = "\\".charCodeAt(0),
            KF = "/".charCodeAt(0),
            sF = "\n".charCodeAt(0),
            AF = " ".charCodeAt(0),
            uF = "\f".charCodeAt(0),
            iF = "\t".charCodeAt(0),
            bF = "\r".charCodeAt(0),
            oF = "[".charCodeAt(0),
            rF = "]".charCodeAt(0),
            GF = "(".charCodeAt(0),
            kF = ")".charCodeAt(0),
            QF = "{".charCodeAt(0),
            YF = "}".charCodeAt(0),
            zF = ";".charCodeAt(0),
            BF = "*".charCodeAt(0),
            JF = ":".charCodeAt(0),
            SF = "@".charCodeAt(0),
            VF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            tF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            RF = /.[\r\n"'(/\\]/,
            pF = /[\da-f]/i;
          return EK = function(fF) {
            let MF, eF, DF, LF, CF, xF, aF, qF, PF, TF, dF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              XF = fF.css.valueOf(),
              yF = dF.ignoreErrors,
              lF = XF.length,
              HF = 0,
              OF = [],
              UF = [];

            function hF(FF) {
              throw fF.error("Unclosed " + FF, HF)
            }
            return {
              back: function(FF) {
                UF.push(FF)
              },
              endOfFile: function() {
                return 0 === UF.length && HF >= lF
              },
              nextToken: function(fF) {
                if (UF.length) return UF.pop();
                if (HF >= lF) return;
                let dF = !!fF && fF.ignoreUnclosed;
                switch (MF = XF.charCodeAt(HF), MF) {
                  case sF:
                  case AF:
                  case iF:
                  case bF:
                  case uF:
                    eF = HF;
                    do {
                      eF += 1, MF = XF.charCodeAt(eF)
                    } while (MF === AF || MF === sF || MF === iF || MF === bF || MF === uF);
                    TF = ["space", XF.slice(HF, eF)], HF = eF - 1;
                    break;
                  case oF:
                  case rF:
                  case QF:
                  case YF:
                  case JF:
                  case zF:
                  case kF: {
                    let FF = String.fromCharCode(MF);
                    TF = [FF, FF, HF];
                    break
                  }
                  case GF:
                    if (qF = OF.length ? OF.pop()[1] : "", PF = XF.charCodeAt(HF + 1), "url" === qF && PF !== FF && PF !== cF && PF !== AF && PF !== sF && PF !== iF && PF !== uF && PF !== bF) {
                      eF = HF;
                      do {
                        if (xF = !1, eF = XF.indexOf(")", eF + 1), -1 === eF) {
                          if (yF || dF) {
                            eF = HF;
                            break
                          }
                          hF("bracket")
                        }
                        for (aF = eF; XF.charCodeAt(aF - 1) === IF;) aF -= 1, xF = !xF
                      } while (xF);
                      TF = ["brackets", XF.slice(HF, eF + 1), HF, eF], HF = eF
                    } else eF = XF.indexOf(")", HF + 1), LF = XF.slice(HF, eF + 1), -1 === eF || RF.test(LF) ? TF = ["(", "(", HF] : (TF = ["brackets", LF, HF, eF], HF = eF);
                    break;
                  case FF:
                  case cF:
                    DF = MF === FF ? "'" : '"', eF = HF;
                    do {
                      if (xF = !1, eF = XF.indexOf(DF, eF + 1), -1 === eF) {
                        if (yF || dF) {
                          eF = HF + 1;
                          break
                        }
                        hF("string")
                      }
                      for (aF = eF; XF.charCodeAt(aF - 1) === IF;) aF -= 1, xF = !xF
                    } while (xF);
                    TF = ["string", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  case SF:
                    VF.lastIndex = HF + 1, VF.test(XF), eF = 0 === VF.lastIndex ? XF.length - 1 : VF.lastIndex - 2, TF = ["at-word", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  case IF:
                    for (eF = HF, CF = !0; XF.charCodeAt(eF + 1) === IF;) eF += 1, CF = !CF;
                    if (MF = XF.charCodeAt(eF + 1), CF && MF !== KF && MF !== AF && MF !== sF && MF !== iF && MF !== bF && MF !== uF && (eF += 1, pF.test(XF.charAt(eF)))) {
                      for (; pF.test(XF.charAt(eF + 1));) eF += 1;
                      XF.charCodeAt(eF + 1) === AF && (eF += 1)
                    }
                    TF = ["word", XF.slice(HF, eF + 1), HF, eF], HF = eF;
                    break;
                  default:
                    MF === KF && XF.charCodeAt(HF + 1) === BF ? (eF = XF.indexOf("*/", HF + 2) + 1, 0 === eF && (yF || dF ? eF = XF.length : hF("comment")), TF = ["comment", XF.slice(HF, eF + 1), HF, eF], HF = eF) : (tF.lastIndex = HF + 1, tF.test(XF), eF = 0 === tF.lastIndex ? XF.length - 1 : tF.lastIndex - 2, TF = ["word", XF.slice(HF, eF + 1), HF, eF], OF.push(TF), HF = eF)
                }
                return HF++, TF
              },
              position: function() {
                return HF
              }
            }
          }, EK
        }(),
        IF = qs(),
        KF = ls(),
        sF = Hs(),
        AF = Us();
      const uF = {
        empty: !0,
        space: !0
      };
      return us = class {
        constructor(FF) {
          this.input = FF, this.root = new sF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let cF, IF, sF, AF = new KF;
          AF.name = FF[1].slice(1), "" === AF.name && this.unnamedAtrule(AF, FF), this.init(AF, FF[2]);
          let uF = !1,
            iF = !1,
            bF = [],
            oF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (cF = (FF = this.tokenizer.nextToken())[0], "(" === cF || "[" === cF ? oF.push("(" === cF ? ")" : "]") : "{" === cF && oF.length > 0 ? oF.push("}") : cF === oF[oF.length - 1] && oF.pop(), 0 === oF.length) {
              if (";" === cF) {
                AF.source.end = this.VV(FF[2]), AF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === cF) {
                iF = !0;
                break
              }
              if ("}" === cF) {
                if (bF.length > 0) {
                  for (sF = bF.length - 1, IF = bF[sF]; IF && "space" === IF[0];) IF = bF[--sF];
                  IF && (AF.source.end = this.VV(IF[3] || IF[2]), AF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              bF.push(FF)
            } else bF.push(FF);
            if (this.tokenizer.endOfFile()) {
              uF = !0;
              break
            }
          }
          AF.raws.between = this.spacesAndCommentsFromEnd(bF), bF.length ? (AF.raws.afterName = this.spacesAndCommentsFromStart(bF), this.raw(AF, "params", bF), uF && (FF = bF[bF.length - 1], AF.source.end = this.VV(FF[3] || FF[2]), AF.source.end.offset++, this.spaces = AF.raws.between, AF.raws.between = "")) : (AF.raws.afterName = "", AF.params = ""), iF && (AF.nodes = [], this.current = AF)
        }
        checkMissedSemicolon(FF) {
          let cF = this.colon(FF);
          if (!1 === cF) return;
          let IF, KF = 0;
          for (let sF = cF - 1; sF >= 0 && (IF = FF[sF], "space" === IF[0] || (KF += 1, 2 !== KF)); sF--);
          throw this.input.error("Missed semicolon", "word" === IF[0] ? IF[3] + 1 : IF[2])
        }
        colon(FF) {
          let cF, IF, KF, sF = 0;
          for (let [AF, uF] of FF.entries()) {
            if (cF = uF, IF = cF[0], "(" === IF && (sF += 1), ")" === IF && (sF -= 1), 0 === sF && ":" === IF) {
              if (KF) {
                if ("word" === KF[0] && "progid" === KF[1]) continue;
                return AF
              }
              this.doubleColon(cF)
            }
            KF = cF
          }
          return !1
        }
        comment(FF) {
          let cF = new IF;
          this.init(cF, FF[2]), cF.source.end = this.VV(FF[3] || FF[2]), cF.source.end.offset++;
          let KF = FF[1].slice(2, -2);
          if (/^\s*$/.test(KF)) cF.text = "", cF.raws.left = KF, cF.raws.right = "";
          else {
            let FF = KF.match(/^(\s*)([^]*\S)(\s*)$/);
            cF.text = FF[2], cF.raws.left = FF[1], cF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = cF(this.input)
        }
        decl(cF, IF) {
          let KF = new FF;
          this.init(KF, cF[0][2]);
          let sF, AF = cF[cF.length - 1];
          for (";" === AF[0] && (this.semicolon = !0, cF.pop()), KF.source.end = this.VV(AF[3] || AF[2] || function(FF) {
              for (let cF = FF.length - 1; cF >= 0; cF--) {
                let IF = FF[cF],
                  KF = IF[3] || IF[2];
                if (KF) return KF
              }
            }(cF)), KF.source.end.offset++;
            "word" !== cF[0][0];) 1 === cF.length && this.unknownWord(cF), KF.raws.before += cF.shift()[1];
          for (KF.source.start = this.VV(cF[0][2]), KF.prop = ""; cF.length;) {
            let FF = cF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            KF.prop += cF.shift()[1]
          }
          for (KF.raws.between = ""; cF.length;) {
            if (sF = cF.shift(), ":" === sF[0]) {
              KF.raws.between += sF[1];
              break
            }
            "word" === sF[0] && /\w/.test(sF[1]) && this.unknownWord([sF]), KF.raws.between += sF[1]
          }
          "_" !== KF.prop[0] && "*" !== KF.prop[0] || (KF.raws.before += KF.prop[0], KF.prop = KF.prop.slice(1));
          let uF, iF = [];
          for (; cF.length && (uF = cF[0][0], "space" === uF || "comment" === uF);) iF.push(cF.shift());
          this.precheckMissedSemicolon(cF);
          for (let FF = cF.length - 1; FF >= 0; FF--) {
            if (sF = cF[FF], "!important" === sF[1].toLowerCase()) {
              KF.important = !0;
              let IF = this.stringFrom(cF, FF);
              IF = this.spacesFromEnd(cF) + IF, " !important" !== IF && (KF.raws.important = IF);
              break
            }
            if ("important" === sF[1].toLowerCase()) {
              let IF = cF.slice(0),
                sF = "";
              for (let cF = FF; cF > 0; cF--) {
                let FF = IF[cF][0];
                if (0 === sF.trim().indexOf("!") && "space" !== FF) break;
                sF = IF.pop()[1] + sF
              }
              0 === sF.trim().indexOf("!") && (KF.important = !0, KF.raws.important = sF, cF = IF)
            }
            if ("space" !== sF[0] && "comment" !== sF[0]) break
          }
          cF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (KF.raws.between += iF.map((FF => FF[1])).join(""), iF = []), this.raw(KF, "value", iF.concat(cF), IF), KF.value.includes(":") && !IF && this.checkMissedSemicolon(cF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let cF = new AF;
          this.init(cF, FF[2]), cF.selector = "", cF.raws.between = "", this.current = cF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.VV(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.VV(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        VV(FF) {
          let cF = this.input.fromOffset(FF);
          return {
            column: cF.col,
            line: cF.line,
            offset: FF
          }
        }
        init(FF, cF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.VV(cF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let cF = !1,
            IF = null,
            KF = !1,
            sF = null,
            AF = [],
            uF = FF[1].startsWith("--"),
            iF = [],
            bF = FF;
          for (; bF;) {
            if (IF = bF[0], iF.push(bF), "(" === IF || "[" === IF) sF || (sF = bF), AF.push("(" === IF ? ")" : "]");
            else if (uF && KF && "{" === IF) sF || (sF = bF), AF.push("}");
            else if (0 === AF.length) {
              if (";" === IF) {
                if (KF) return void this.decl(iF, uF);
                break
              }
              if ("{" === IF) return void this.rule(iF);
              if ("}" === IF) {
                this.tokenizer.back(iF.pop()), cF = !0;
                break
              }
              ":" === IF && (KF = !0)
            } else IF === AF[AF.length - 1] && (AF.pop(), 0 === AF.length && (sF = null));
            bF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (cF = !0), AF.length > 0 && this.unclosedBracket(sF), cF && KF) {
            if (!uF)
              for (; iF.length && (bF = iF[iF.length - 1][0], "space" === bF || "comment" === bF);) this.tokenizer.back(iF.pop());
            this.decl(iF, uF)
          } else this.unknownWord(iF)
        }
        parse() {
          let FF;
          for (; !this.tokenizer.endOfFile();) switch (FF = this.tokenizer.nextToken(), FF[0]) {
            case "space":
              this.spaces += FF[1];
              break;
            case ";":
              this.freeSemicolon(FF);
              break;
            case "}":
              this.end(FF);
              break;
            case "comment":
              this.comment(FF);
              break;
            case "at-word":
              this.atrule(FF);
              break;
            case "{":
              this.emptyRule(FF);
              break;
            default:
              this.other(FF)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(FF, cF, IF, KF) {
          let sF, AF, iF, bF, oF = IF.length,
            rF = "",
            GF = !0;
          for (let kF = 0; kF < oF; kF += 1) sF = IF[kF], AF = sF[0], "space" !== AF || kF !== oF - 1 || KF ? "comment" === AF ? (bF = IF[kF - 1] ? IF[kF - 1][0] : "empty", iF = IF[kF + 1] ? IF[kF + 1][0] : "empty", uF[bF] || uF[iF] || "," === rF.slice(-1) ? GF = !1 : rF += sF[1]) : rF += sF[1] : GF = !1;
          if (!GF) {
            let KF = IF.reduce(((FF, cF) => FF + cF[1]), "");
            FF.raws[cF] = {
              raw: KF,
              value: rF
            }
          }
          FF[cF] = rF
        }
        rule(FF) {
          FF.pop();
          let cF = new AF;
          this.init(cF, FF[0][2]), cF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(cF, "selector", FF), this.current = cF
        }
        spacesAndCommentsFromEnd(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[FF.length - 1][0], "space" === cF || "comment" === cF);) IF = FF.pop()[1] + IF;
          return IF
        }
        spacesAndCommentsFromStart(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[0][0], "space" === cF || "comment" === cF);) IF += FF.shift()[1];
          return IF
        }
        spacesFromEnd(FF) {
          let cF, IF = "";
          for (; FF.length && (cF = FF[FF.length - 1][0], "space" === cF);) IF = FF.pop()[1] + IF;
          return IF
        }
        stringFrom(FF, cF) {
          let IF = "";
          for (let KF = cF; KF < FF.length; KF++) IF += FF[KF][1];
          return FF.splice(cF, FF.length - cF), IF
        }
        unclosedBlock() {
          let FF = this.current.source.start;
          throw this.input.error("Unclosed block", FF.line, FF.column)
        }
        unclosedBracket(FF) {
          throw this.input.error("Unclosed bracket", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unexpectedClose(FF) {
          throw this.input.error("Unexpected }", {
            offset: FF[2]
          }, {
            offset: FF[2] + 1
          })
        }
        unknownWord(FF) {
          throw this.input.error("Unknown word", {
            offset: FF[0][2]
          }, {
            offset: FF[0][2] + FF[0][1].length
          })
        }
        unnamedAtrule(FF, cF) {
          throw this.input.error("At-rule without name", {
            offset: cF[2]
          }, {
            offset: cF[2] + cF[1].length
          })
        }
      }
    }

    function ms() {
      if (os) return bs;
      os = 1;
      let FF = Ps(),
        cF = hs(),
        IF = xs();

      function KF(FF, KF) {
        let sF = new IF(FF, KF),
          AF = new cF(sF);
        try {
          AF.parse()
        } catch (uF) {
          throw uF
        }
        return AF.root
      }
      return bs = KF, KF.default = KF, FF.registerParse(KF), bs
    }

    function ns() {
      if (Gs) return rs;
      Gs = 1;
      let {
        isClean: FF,
        my: cF
      } = ps(), IF = as(), KF = Ms(), sF = Ps(), AF = Ts(), uF = (ds(), ys()), iF = ms(), bF = Hs();
      const oF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        rF = {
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
        GF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function kF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function QF(FF) {
        let cF = !1,
          IF = oF[FF.type];
        return "decl" === FF.type ? cF = FF.prop.toLowerCase() : "atrule" === FF.type && (cF = FF.name.toLowerCase()), cF && FF.append ? [IF, IF + "-" + cF, 0, IF + "Exit", IF + "Exit-" + cF] : cF ? [IF, IF + "-" + cF, IF + "Exit", IF + "Exit-" + cF] : FF.append ? [IF, 0, IF + "Exit"] : [IF, IF + "Exit"]
      }

      function YF(FF) {
        let cF;
        return cF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : QF(FF), {
          eventIndex: 0,
          events: cF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function zF(cF) {
        return cF[FF] = !1, cF.nodes && cF.nodes.forEach((FF => zF(FF))), cF
      }
      let BF = {};
      class JF {
        constructor(FF, IF, KF) {
          let AF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof IF || null === IF || "root" !== IF.type && "document" !== IF.type)
            if (IF instanceof JF || IF instanceof uF) AF = zF(IF.root), IF.map && ("undefined" === typeof KF.map && (KF.map = {}), KF.map.inline || (KF.map.inline = !1), KF.map.prev = IF.map);
            else {
              let FF = iF;
              KF.syntax && (FF = KF.syntax.parse), KF.parser && (FF = KF.parser), FF.parse && (FF = FF.parse);
              try {
                AF = FF(IF, KF)
              } catch (bF) {
                this.processed = !0, this.error = bF
              }
              AF && !AF[cF] && sF.rebuild(AF)
            }
          else AF = zF(IF);
          this.result = new uF(FF, AF, KF), this.helpers = {
            ...BF,
            postcss: BF,
            result: this.result
          }, this.plugins = this.processor.plugins.map((FF => "object" === typeof FF && FF.prepare ? {
            ...FF,
            ...FF.prepare(this.result)
          } : FF))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (FF) {
          return this.async().catch(FF)
        } finally(FF) {
          return this.async().then(FF, FF)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(FF, cF) {
          let IF = this.result.lastPlugin;
          try {
            cF && cF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? IF.postcssVersion : (FF.plugin = IF.postcssPlugin, FF.setMessage())
          } catch (KF) {
            console && console.error && console.error(KF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, cF, IF) => {
            this.listeners[cF] || (this.listeners[cF] = []), this.listeners[cF].push([FF, IF])
          };
          for (let cF of this.plugins)
            if ("object" === typeof cF)
              for (let IF in cF) {
                if (!rF[IF] && /^[A-Z]/.test(IF)) throw new Error(`Unknown event ${IF} in ${cF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!GF[IF])
                  if ("object" === typeof cF[IF])
                    for (let KF in cF[IF]) FF(cF, "*" === KF ? IF : IF + "-" + KF.toLowerCase(), cF[IF][KF]);
                  else "function" === typeof cF[IF] && FF(cF, IF, cF[IF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let IF = this.plugins[FF],
              KF = this.runOnRoot(IF);
            if (kF(KF)) try {
              await KF
            } catch (cF) {
              throw this.handleError(cF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let cF = this.result.root;
            for (; !cF[FF];) {
              cF[FF] = !0;
              let KF = [YF(cF)];
              for (; KF.length > 0;) {
                let FF = this.visitTick(KF);
                if (kF(FF)) try {
                  await FF
                } catch (IF) {
                  let FF = KF[KF.length - 1].node;
                  throw this.handleError(IF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, KF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === cF.type) {
                    let FF = cF.nodes.map((FF => KF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await KF(cF, this.helpers)
                } catch (IF) {
                  throw this.handleError(IF)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(FF) {
          this.result.lastPlugin = FF;
          try {
            if ("object" === typeof FF && FF.Once) {
              if ("document" === this.result.root.type) {
                let cF = this.result.root.nodes.map((cF => FF.Once(cF, this.helpers)));
                return kF(cF[0]) ? Promise.all(cF) : cF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (cF) {
            throw this.handleError(cF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            cF = KF;
          FF.syntax && (cF = FF.syntax.stringify), FF.stringifier && (cF = FF.stringifier), cF.stringify && (cF = cF.stringify);
          let sF = new IF(cF, this.result.root, this.result.opts).generate();
          return this.result.css = sF[0], this.result.map = sF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (kF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let cF = this.result.root;
            for (; !cF[FF];) cF[FF] = !0, this.walkSync(cF);
            if (this.listeners.OnceExit)
              if ("document" === cF.type)
                for (let FF of cF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, cF)
          }
          return this.result
        }
        then(FF, cF) {
          return this.async().then(FF, cF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, cF) {
          for (let [KF, sF] of FF) {
            let FF;
            this.result.lastPlugin = KF;
            try {
              FF = sF(cF, this.helpers)
            } catch (IF) {
              throw this.handleError(IF, cF.proxyOf)
            }
            if ("root" !== cF.type && "document" !== cF.type && !cF.parent) return !0;
            if (kF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(cF) {
          let IF = cF[cF.length - 1],
            {
              node: KF,
              visitors: sF
            } = IF;
          if ("root" !== KF.type && "document" !== KF.type && !KF.parent) return void cF.pop();
          if (sF.length > 0 && IF.visitorIndex < sF.length) {
            let [FF, cF] = sF[IF.visitorIndex];
            IF.visitorIndex += 1, IF.visitorIndex === sF.length && (IF.visitors = [], IF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return cF(KF.toProxy(), this.helpers)
            } catch (uF) {
              throw this.handleError(uF, KF)
            }
          }
          if (0 !== IF.iterator) {
            let sF, AF = IF.iterator;
            for (; sF = KF.nodes[KF.indexes[AF]];)
              if (KF.indexes[AF] += 1, !sF[FF]) return sF[FF] = !0, void cF.push(YF(sF));
            IF.iterator = 0, delete KF.indexes[AF]
          }
          let AF = IF.events;
          for (; IF.eventIndex < AF.length;) {
            let cF = AF[IF.eventIndex];
            if (IF.eventIndex += 1, 0 === cF) return void(KF.nodes && KF.nodes.length && (KF[FF] = !0, IF.iterator = KF.getIterator()));
            if (this.listeners[cF]) return void(IF.visitors = this.listeners[cF])
          }
          cF.pop()
        }
        walkSync(cF) {
          cF[FF] = !0;
          let IF = QF(cF);
          for (let KF of IF)
            if (0 === KF) cF.nodes && cF.each((cF => {
              cF[FF] || this.walkSync(cF)
            }));
            else {
              let FF = this.listeners[KF];
              if (FF && this.visitSync(FF, cF.toProxy())) return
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
      return JF.registerPostcss = FF => {
        BF = FF
      }, rs = JF, JF.default = JF, bF.registerLazyResult(JF), AF.registerLazyResult(JF), rs
    }

    function Zs() {
      if (zs) return Ys;
      zs = 1;
      let FF = function() {
          if (Qs) return ks;
          Qs = 1;
          let FF = as(),
            cF = Ms(),
            IF = (ds(), ms());
          const KF = ys();
          class sF {
            constructor(IF, sF, AF) {
              let uF;
              sF = sF.toString(), this.stringified = !1, this._processor = IF, this._css = sF, this._opts = AF, this._map = void 0;
              let iF = cF;
              this.result = new KF(this._processor, uF, this._opts), this.result.css = sF;
              let bF = this;
              Object.defineProperty(this.result, "root", {
                get: () => bF.root
              });
              let oF = new FF(iF, uF, this._opts, sF);
              if (oF.isMap()) {
                let [FF, cF] = oF.generate();
                FF && (this.result.css = FF), cF && (this.result.map = cF)
              } else oF.clearAnnotation(), this.result.css = oF.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (FF) {
              return this.async().catch(FF)
            } finally(FF) {
              return this.async().then(FF, FF)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(FF, cF) {
              return this.async().then(FF, cF)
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
              let FF, cF = IF;
              try {
                FF = cF(this._css, this._opts)
              } catch (KF) {
                this.error = KF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return ks = sF, sF.default = sF, ks
        }(),
        cF = ns(),
        IF = Ts(),
        KF = Hs();
      class sF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let cF = [];
          for (let IF of FF)
            if (!0 === IF.postcss ? IF = IF() : IF.postcss && (IF = IF.postcss), "object" === typeof IF && Array.isArray(IF.plugins)) cF = cF.concat(IF.plugins);
            else if ("object" === typeof IF && IF.postcssPlugin) cF.push(IF);
          else if ("function" === typeof IF) cF.push(IF);
          else {
            if ("object" !== typeof IF || !IF.parse && !IF.stringify) throw new Error(IF + " is not a PostCSS plugin")
          }
          return cF
        }
        process(IF) {
          let KF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || KF.parser || KF.stringifier || KF.syntax ? new cF(this, IF, KF) : new FF(this, IF, KF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return Ys = sF, sF.default = sF, KF.registerProcessor(sF), IF.registerProcessor(sF), Ys
    }
    const Ns = rK(function() {
      if (ts) return Vs;
      ts = 1;
      let FF = SK(),
        cF = Ds(),
        IF = ns(),
        KF = Ps(),
        sF = Zs(),
        AF = Ms(),
        uF = function() {
          if (Ss) return Bs;
          Ss = 1;
          let FF = Ds(),
            cF = Cs(),
            IF = qs(),
            KF = ls(),
            sF = xs(),
            AF = Hs(),
            uF = Us();

          function iF(bF, oF) {
            if (Array.isArray(bF)) return bF.map((FF => iF(FF)));
            let {
              inputs: rF,
              ...GF
            } = bF;
            if (rF) {
              oF = [];
              for (let FF of rF) {
                let IF = {
                  ...FF,
                  __proto__: sF.prototype
                };
                IF.map && (IF.map = {
                  ...IF.map,
                  __proto__: cF.prototype
                }), oF.push(IF)
              }
            }
            if (GF.nodes && (GF.nodes = bF.nodes.map((FF => iF(FF, oF)))), GF.source) {
              let {
                inputId: FF,
                ...cF
              } = GF.source;
              GF.source = cF, null != FF && (GF.source.input = oF[FF])
            }
            if ("root" === GF.type) return new AF(GF);
            if ("decl" === GF.type) return new FF(GF);
            if ("rule" === GF.type) return new uF(GF);
            if ("comment" === GF.type) return new IF(GF);
            if ("atrule" === GF.type) return new KF(GF);
            throw new Error("Unknown node type: " + bF.type)
          }
          return Bs = iF, iF.default = iF, Bs
        }(),
        iF = Ts(),
        bF = Xs(),
        oF = qs(),
        rF = ls(),
        GF = ys(),
        kF = xs(),
        QF = ms(),
        YF = Os(),
        zF = Us(),
        BF = Hs(),
        JF = es();

      function SF() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        return 1 === cF.length && Array.isArray(cF[0]) && (cF = cF[0]), new sF(cF)
      }
      return SF.plugin = function(FF, cF) {
        let IF, KF = !1;

        function AF() {
          console && console.warn && !KF && (KF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(FF + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let IF = cF(...arguments);
          return IF.postcssPlugin = FF, IF.postcssVersion = (new sF).version, IF
        }
        return Object.defineProperty(AF, "postcss", {
          get: () => (IF || (IF = AF()), IF)
        }), AF.process = function(FF, cF, IF) {
          return SF([AF(IF)]).process(FF, cF)
        }, AF
      }, SF.stringify = AF, SF.parse = QF, SF.fromJSON = uF, SF.list = YF, SF.comment = FF => new oF(FF), SF.atRule = FF => new rF(FF), SF.decl = FF => new cF(FF), SF.rule = FF => new zF(FF), SF.root = FF => new BF(FF), SF.document = FF => new iF(FF), SF.CssSyntaxError = FF, SF.Declaration = cF, SF.pW = KF, SF.Processor = sF, SF.Document = iF, SF.Comment = oF, SF.Warning = bF, SF.AtRule = rF, SF.Result = GF, SF.Input = kF, SF.Rule = zF, SF.Root = BF, SF.Node = JF, IF.registerPostcss(SF), Vs = SF, SF.default = SF, Vs
    }());
    Ns.stringify, Ns.fromJSON, Ns.plugin, Ns.parse, Ns.list, Ns.document, Ns.comment, Ns.atRule, Ns.rule, Ns.decl, Ns.root, Ns.CssSyntaxError, Ns.Declaration, Ns.pW, Ns.Processor, Ns.Document, Ns.Comment, Ns.Warning, Ns.AtRule, Ns.Result, Ns.Input, Ns.Rule, Ns.Root, Ns.Node;
    var ws = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(ws || {});

    function Es(FF) {
      const cF = [];
      for (const IF in FF) {
        const KF = FF[IF];
        if ("string" !== typeof KF) continue;
        const sF = cA(IF);
        cF.push(`${sF}: ${KF};`)
      }
      return cF.join(" ")
    }
    const gs = /-([a-z])/g,
      Ws = /^--[a-zA-Z0-9-]+$/,
      vs = FF => Ws.test(FF) ? FF : FF.replace(gs, ((FF, cF) => cF ? cF.toUpperCase() : "")),
      FA = /\B([A-Z])/g,
      cA = FF => FF.replace(FA, "-$1").toLowerCase();
    class IA {
      constructor() {
        uK(this, "parentElement", null), uK(this, "parentNode", null), uK(this, "ownerDocument"), uK(this, "firstChild", null), uK(this, "lastChild", null), uK(this, "previousSibling", null), uK(this, "nextSibling", null), uK(this, "ELEMENT_NODE", 1), uK(this, "TEXT_NODE", 3), uK(this, "nodeType"), uK(this, "nodeName"), uK(this, "RRNodeType")
      }
      get childNodes() {
        const FF = [];
        let cF = this.firstChild;
        for (; cF;) FF.push(cF), cF = cF.nextSibling;
        return FF
      }
      contains(FF) {
        if (!(FF instanceof IA)) return !1;
        if (FF.ownerDocument !== this.ownerDocument) return !1;
        if (FF === this) return !0;
        for (; FF.parentNode;) {
          if (FF.parentNode === this) return !0;
          FF = FF.parentNode
        }
        return !1
      }
      appendChild(FF) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(FF, cF) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(FF) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class KA extends IA {
      constructor() {
        for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
        super(cF), uK(this, "nodeType", 9), uK(this, "nodeName", "#document"), uK(this, "compatMode", "CSS1Compat"), uK(this, "RRNodeType", ws.Document), uK(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((FF => FF.RRNodeType === ws.Element && "HTML" === FF.tagName)) || null
      }
      get body() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === ws.Element && "BODY" === FF.tagName))) || null
      }
      get head() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === ws.Element && "HEAD" === FF.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(FF) {
        const cF = FF.RRNodeType;
        if ((cF === ws.Element || cF === ws.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === cF))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${cF===ws.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const IF = kA(this, FF);
        return IF.parentElement = null, IF
      }
      insertBefore(FF, cF) {
        const IF = FF.RRNodeType;
        if ((IF === ws.Element || IF === ws.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === IF))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${IF===ws.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const KF = QA(this, FF, cF);
        return KF.parentElement = null, KF
      }
      removeChild(FF) {
        return YA(this, FF)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(FF) {
        let cF;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === FF ? cF = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === FF && (cF = "-//W3C//DTD HTML 4.0 Transitional//EN"), cF) {
          const FF = this.createDocumentType("html", cF, "");
          this.open(), this.appendChild(FF)
        }
      }
      createDocument(FF, cF, IF) {
        return new KA
      }
      createDocumentType(FF, cF, IF) {
        const KF = new sA(FF, cF, IF);
        return KF.ownerDocument = this, KF
      }
      createElement(FF) {
        const cF = new AA(FF);
        return cF.ownerDocument = this, cF
      }
      createElementNS(FF, cF) {
        return this.createElement(cF)
      }
      createTextNode(FF) {
        const cF = new bA(FF);
        return cF.ownerDocument = this, cF
      }
      createComment(FF) {
        const cF = new oA(FF);
        return cF.ownerDocument = this, cF
      }
      createCDATASection(FF) {
        const cF = new rA(FF);
        return cF.ownerDocument = this, cF
      }
      toString() {
        return "RRDocument"
      }
    }
    class sA extends IA {
      constructor(FF, cF, IF) {
        super(), uK(this, "nodeType", 10), uK(this, "RRNodeType", ws.DocumentType), uK(this, "name"), uK(this, "publicId"), uK(this, "systemId"), uK(this, "textContent", null), this.name = FF, this.publicId = cF, this.systemId = IF, this.nodeName = FF
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class AA extends IA {
      constructor(FF) {
        super(), uK(this, "nodeType", 1), uK(this, "RRNodeType", ws.Element), uK(this, "tagName"), uK(this, "attributes", {}), uK(this, "shadowRoot", null), uK(this, "scrollLeft"), uK(this, "scrollTop"), this.tagName = FF.toUpperCase(), this.nodeName = FF.toUpperCase()
      }
      get textContent() {
        let FF = "";
        return this.childNodes.forEach((cF => FF += cF.textContent)), FF
      }
      set textContent(FF) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(FF))
      }
      get classList() {
        return new GA(this.attributes.class, (FF => {
          this.attributes.class = FF
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const FF = this.attributes.style ? function(FF) {
            const cF = {},
              IF = /:(.+)/;
            return FF.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(FF) {
              if (FF) {
                const KF = FF.split(IF);
                KF.length > 1 && (cF[vs(KF[0].trim())] = KF[1].trim())
              }
            })), cF
          }(this.attributes.style) : {},
          cF = /\B([A-Z])/g;
        return FF.setProperty = (IF, KF, sF) => {
          if (cF.test(IF)) return;
          const AF = vs(IF);
          KF ? FF[AF] = KF : delete FF[AF], "important" === sF && (FF[AF] += " !important"), this.attributes.style = Es(FF)
        }, FF.removeProperty = IF => {
          if (cF.test(IF)) return "";
          const KF = vs(IF),
            sF = FF[KF] || "";
          return delete FF[KF], this.attributes.style = Es(FF), sF
        }, FF
      }
      getAttribute(FF) {
        return void 0 === this.attributes[FF] ? null : this.attributes[FF]
      }
      setAttribute(FF, cF) {
        this.attributes[FF] = cF
      }
      setAttributeNS(FF, cF, IF) {
        this.setAttribute(cF, IF)
      }
      removeAttribute(FF) {
        delete this.attributes[FF]
      }
      appendChild(FF) {
        return kA(this, FF)
      }
      insertBefore(FF, cF) {
        return QA(this, FF, cF)
      }
      removeChild(FF) {
        return YA(this, FF)
      }
      attachShadow(FF) {
        const cF = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = cF, cF
      }
      dispatchEvent(FF) {
        return !0
      }
      toString() {
        let FF = "";
        for (const cF in this.attributes) FF += `${cF}="${this.attributes[cF]}" `;
        return `${this.tagName} ${FF}`
      }
    }
    class uA extends AA {
      constructor() {
        super(...arguments), uK(this, "currentTime"), uK(this, "volume"), uK(this, "paused"), uK(this, "muted"), uK(this, "playbackRate"), uK(this, "loop")
      }
      attachShadow(FF) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class iA extends AA {
      constructor() {
        super(...arguments), uK(this, "tagName", "DIALOG"), uK(this, "nodeName", "DIALOG")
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
    class bA extends IA {
      constructor(FF) {
        super(), uK(this, "nodeType", 3), uK(this, "nodeName", "#text"), uK(this, "RRNodeType", ws.Text), uK(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class oA extends IA {
      constructor(FF) {
        super(), uK(this, "nodeType", 8), uK(this, "nodeName", "#comment"), uK(this, "RRNodeType", ws.Comment), uK(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class rA extends IA {
      constructor(FF) {
        super(), uK(this, "nodeName", "#cdata-section"), uK(this, "nodeType", 4), uK(this, "RRNodeType", ws.CDATA), uK(this, "data"), this.data = FF
      }
      get textContent() {
        return this.data
      }
      set textContent(FF) {
        this.data = FF
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class GA {
      constructor(FF, cF) {
        var IF = this;
        if (uK(this, "onChange"), uK(this, "classes", []), uK(this, "add", (function() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            for (const sF of cF) {
              const FF = String(sF);
              IF.classes.indexOf(FF) >= 0 || IF.classes.push(FF)
            }
            IF.onChange && IF.onChange(IF.classes.join(" "))
          })), uK(this, "remove", (function() {
            for (var FF = arguments.length, cF = new Array(FF), KF = 0; KF < FF; KF++) cF[KF] = arguments[KF];
            IF.classes = IF.classes.filter((FF => -1 === cF.indexOf(FF))), IF.onChange && IF.onChange(IF.classes.join(" "))
          })), FF) {
          const cF = FF.trim().split(/\s+/);
          this.classes.push(...cF)
        }
        this.onChange = cF
      }
    }

    function kA(FF, cF) {
      return cF.parentNode && cF.parentNode.removeChild(cF), FF.lastChild ? (FF.lastChild.nextSibling = cF, cF.previousSibling = FF.lastChild) : (FF.firstChild = cF, cF.previousSibling = null), FF.lastChild = cF, cF.nextSibling = null, cF.parentNode = FF, cF.parentElement = FF, cF.ownerDocument = FF.ownerDocument, cF
    }

    function QA(FF, cF, IF) {
      if (!IF) return kA(FF, cF);
      if (IF.parentNode !== FF) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return cF === IF || (cF.parentNode && cF.parentNode.removeChild(cF), cF.previousSibling = IF.previousSibling, IF.previousSibling = cF, cF.nextSibling = IF, cF.previousSibling ? cF.previousSibling.nextSibling = cF : FF.firstChild = cF, cF.parentElement = FF, cF.parentNode = FF, cF.ownerDocument = FF.ownerDocument), cF
    }

    function YA(FF, cF) {
      if (cF.parentNode !== FF) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return cF.previousSibling ? cF.previousSibling.nextSibling = cF.nextSibling : FF.firstChild = cF.nextSibling, cF.nextSibling ? cF.nextSibling.previousSibling = cF.previousSibling : FF.lastChild = cF.previousSibling, cF.previousSibling = null, cF.nextSibling = null, cF.parentElement = null, cF.parentNode = null, cF
    }
    var zA = (FF => (FF[FF.PLACEHOLDER = 0] = "PLACEHOLDER", FF[FF.ELEMENT_NODE = 1] = "ELEMENT_NODE", FF[FF.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", FF[FF.TEXT_NODE = 3] = "TEXT_NODE", FF[FF.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", FF[FF.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", FF[FF.ENTITY_NODE = 6] = "ENTITY_NODE", FF[FF.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", FF[FF.COMMENT_NODE = 8] = "COMMENT_NODE", FF[FF.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", FF[FF.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", FF[FF.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", FF))(zA || {});
    const BA = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      JA = {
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
    let SA = null;

    function VA(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : cF.mirror || cF.ownerDocument.mirror;
      FF = function(FF, cF, IF, KF) {
          var sF;
          IF.afterAppend && !SA && (SA = new WeakSet, setTimeout((() => {
            SA = null
          }), 0));
          if (!pA(FF, cF)) {
            const AF = RA(cF, IF.mirror, KF);
            null == (sF = FF.parentNode) || sF.replaceChild(AF, FF), FF = AF
          }
          switch (cF.RRNodeType) {
            case ws.Document:
              if (!fA(FF, cF, IF.mirror, KF)) {
                const sF = KF.getMeta(cF);
                sF && (IF.mirror.removeNodeFromMap(FF), FF.close(), FF.open(), IF.mirror.add(FF, sF), null == SA || SA.add(FF))
              }
              break;
            case ws.Element: {
              const sF = FF,
                AF = cF;
              switch (AF.tagName) {
                case "IFRAME": {
                  const sF = FF.contentDocument;
                  if (!sF) break;
                  VA(sF, cF.contentDocument, IF, KF);
                  break
                }
              }
              AF.shadowRoot && (sF.shadowRoot || sF.attachShadow({
                  mode: "open"
                }), tA(sF.shadowRoot, AF.shadowRoot, IF, KF)),
                function(FF, cF, IF) {
                  const KF = FF.attributes,
                    sF = cF.attributes;
                  for (const uF in sF) {
                    const KF = sF[uF],
                      iF = IF.getMeta(cF);
                    if ((null == iF ? void 0 : iF.isSVG) && BA[uF]) FF.setAttributeNS(BA[uF], uF, KF);
                    else if ("CANVAS" === cF.tagName && "rr_dataURL" === uF) {
                      const cF = document.createElement("img");
                      cF.src = KF, cF.onload = () => {
                        const IF = FF.getContext("2d");
                        IF && IF.drawImage(cF, 0, 0, cF.width, cF.height)
                      }
                    } else {
                      if ("IFRAME" === cF.tagName && "srcdoc" === uF) continue;
                      try {
                        FF.setAttribute(uF, KF)
                      } catch (AF) {
                        console.warn(AF)
                      }
                    }
                  }
                  for (const {
                      name: uF
                    }
                    of Array.from(KF)) uF in sF || FF.removeAttribute(uF);
                  cF.scrollLeft && (FF.scrollLeft = cF.scrollLeft), cF.scrollTop && (FF.scrollTop = cF.scrollTop)
                }(sF, AF, KF);
              break
            }
          }
          return FF
        }(FF, cF, IF, KF), tA(FF, cF, IF, KF),
        function(FF, cF, IF) {
          var KF;
          switch (cF.RRNodeType) {
            case ws.Document: {
              const FF = cF.scrollData;
              FF && IF.applyScroll(FF, !0);
              break
            }
            case ws.Element: {
              const KF = FF,
                AF = cF;
              switch (AF.scrollData && IF.applyScroll(AF.scrollData, !0), AF.inputData && IF.applyInput(AF.inputData), AF.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const cF = FF,
                    IF = AF;
                  void 0 !== IF.paused && (IF.paused ? cF.pause() : cF.play()), void 0 !== IF.muted && (cF.muted = IF.muted), void 0 !== IF.volume && (cF.volume = IF.volume), void 0 !== IF.currentTime && (cF.currentTime = IF.currentTime), void 0 !== IF.playbackRate && (cF.playbackRate = IF.playbackRate), void 0 !== IF.loop && (cF.loop = IF.loop);
                  break
                }
                case "CANVAS": {
                  const sF = cF;
                  if (null !== sF.rr_dataURL) {
                    const FF = document.createElement("img");
                    FF.onload = () => {
                      const cF = KF.getContext("2d");
                      cF && cF.drawImage(FF, 0, 0, FF.width, FF.height)
                    }, FF.src = sF.rr_dataURL
                  }
                  sF.canvasMutations.forEach((cF => IF.applyCanvas(cF.event, cF.mutation, FF)));
                  break
                }
                case "STYLE": {
                  const FF = KF.sheet;
                  FF && cF.rules.forEach((cF => IF.applyStyleSheetMutation(cF, FF)));
                  break
                }
                case "DIALOG": {
                  const FF = KF,
                    cF = AF,
                    IF = FF.open,
                    uF = FF.matches("dialog:modal"),
                    iF = cF.open,
                    bF = cF.isModal,
                    oF = uF !== bF,
                    rF = IF !== iF;
                  if ((oF || IF && rF) && FF.close(), iF && (rF || oF)) try {
                    bF ? FF.showModal() : FF.show()
                  } catch (sF) {
                    console.warn(sF)
                  }
                  break
                }
              }
              break
            }
            case ws.Text:
            case ws.Comment:
            case ws.CDATA:
              FF.textContent !== cF.data && (FF.textContent = cF.data)
          }(null == SA ? void 0 : SA.has(FF)) && (SA.delete(FF), null == (KF = IF.afterAppend) || KF.call(IF, FF, IF.mirror.getId(FF)))
        }(FF, cF, IF)
    }

    function tA(FF, cF, IF, KF) {
      const sF = Array.from(FF.childNodes),
        AF = cF.childNodes;
      if (0 === sF.length && 0 === AF.length) return;
      let uF, iF, bF = 0,
        oF = sF.length - 1,
        rF = 0,
        GF = AF.length - 1,
        kF = sF[bF],
        QF = sF[oF],
        YF = AF[rF],
        zF = AF[GF];
      for (; bF <= oF && rF <= GF;)
        if (void 0 === kF) kF = sF[++bF];
        else if (void 0 === QF) QF = sF[--oF];
      else if (fA(kF, YF, IF.mirror, KF)) kF = sF[++bF], YF = AF[++rF];
      else if (fA(QF, zF, IF.mirror, KF)) QF = sF[--oF], zF = AF[--GF];
      else if (fA(kF, zF, IF.mirror, KF)) {
        try {
          FF.insertBefore(kF, QF.nextSibling)
        } catch (SF) {
          console.warn(SF)
        }
        kF = sF[++bF], zF = AF[--GF]
      } else if (fA(QF, YF, IF.mirror, KF)) {
        try {
          FF.insertBefore(QF, kF)
        } catch (SF) {
          console.warn(SF)
        }
        QF = sF[--oF], YF = AF[++rF]
      } else {
        if (!uF) {
          uF = {};
          for (let FF = bF; FF <= oF; FF++) {
            const cF = sF[FF];
            cF && IF.mirror.hasNode(cF) && (uF[IF.mirror.getId(cF)] = FF)
          }
        }
        iF = uF[KF.getId(YF)];
        const cF = sF[iF];
        if (void 0 !== iF && cF && fA(cF, YF, IF.mirror, KF)) {
          try {
            FF.insertBefore(cF, kF)
          } catch (SF) {
            console.warn(SF)
          }
          sF[iF] = void 0
        } else {
          const cF = RA(YF, IF.mirror, KF);
          "#document" === FF.nodeName && kF && (cF.nodeType === cF.DOCUMENT_TYPE_NODE && kF.nodeType === kF.DOCUMENT_TYPE_NODE || cF.nodeType === cF.ELEMENT_NODE && kF.nodeType === kF.ELEMENT_NODE) && (FF.removeChild(kF), IF.mirror.removeNodeFromMap(kF), kF = sF[++bF]);
          try {
            FF.insertBefore(cF, kF || null)
          } catch (SF) {
            console.warn(SF)
          }
        }
        YF = AF[++rF]
      }
      if (bF > oF) {
        const cF = AF[GF + 1];
        let sF = null;
        for (cF && (sF = IF.mirror.NAF(KF.getId(cF))); rF <= GF; ++rF) {
          const cF = RA(AF[rF], IF.mirror, KF);
          try {
            FF.insertBefore(cF, sF)
          } catch (SF) {
            console.warn(SF)
          }
        }
      } else if (rF > GF)
        for (; bF <= oF; bF++) {
          const cF = sF[bF];
          if (cF && cF.parentNode === FF) try {
            FF.removeChild(cF), IF.mirror.removeNodeFromMap(cF)
          } catch (SF) {
            console.warn(SF)
          }
        }
      let BF = FF.firstChild,
        JF = cF.firstChild;
      for (; null !== BF && null !== JF;) VA(BF, JF, IF, KF), BF = BF.nextSibling, JF = JF.nextSibling
    }

    function RA(FF, cF, IF) {
      const KF = IF.getId(FF),
        sF = IF.getMeta(FF);
      let AF = null;
      if (KF > -1 && (AF = cF.NAF(KF)), null !== AF && pA(AF, FF)) return AF;
      switch (FF.RRNodeType) {
        case ws.Document:
          AF = new Document;
          break;
        case ws.DocumentType:
          AF = document.implementation.createDocumentType(FF.name, FF.publicId, FF.systemId);
          break;
        case ws.Element: {
          let cF = FF.tagName.toLowerCase();
          cF = JA[cF] || cF, AF = sF && "isSVG" in sF && (null == sF ? void 0 : sF.isSVG) ? document.createElementNS(BA.svg, cF) : document.createElement(FF.tagName);
          break
        }
        case ws.Text:
          AF = document.createTextNode(FF.data);
          break;
        case ws.Comment:
          AF = document.createComment(FF.data);
          break;
        case ws.CDATA:
          AF = document.createCDATASection(FF.data)
      }
      sF && cF.add(AF, {
        ...sF
      });
      try {
        null == SA || SA.add(AF)
      } catch (uF) {}
      return AF
    }

    function pA(FF, cF) {
      return FF.nodeType === cF.nodeType && (FF.nodeType !== FF.ELEMENT_NODE || FF.tagName.toUpperCase() === cF.tagName)
    }

    function fA(FF, cF, IF, KF) {
      const sF = IF.getId(FF),
        AF = KF.getId(cF);
      return -1 !== sF && sF === AF && pA(FF, cF)
    }
    class MA extends KA {
      constructor(FF) {
        super(), uK(this, "UNSERIALIZED_STARTING_ID", -2), uK(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), uK(this, "mirror", new lA), uK(this, "scrollData", null), FF && (this.mirror = FF)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(FF, cF, IF) {
        return new MA
      }
      createDocumentType(FF, cF, IF) {
        const KF = new eA(FF, cF, IF);
        return KF.ownerDocument = this, KF
      }
      createElement(FF) {
        const cF = FF.toUpperCase();
        let IF;
        switch (cF) {
          case "AUDIO":
          case "VIDEO":
            IF = new LA(cF);
            break;
          case "IFRAME":
            IF = new qA(cF, this.mirror);
            break;
          case "CANVAS":
            IF = new xA(cF);
            break;
          case "STYLE":
            IF = new aA(cF);
            break;
          case "DIALOG":
            IF = new CA(cF);
            break;
          default:
            IF = new DA(cF)
        }
        return IF.ownerDocument = this, IF
      }
      createComment(FF) {
        const cF = new TA(FF);
        return cF.ownerDocument = this, cF
      }
      createCDATASection(FF) {
        const cF = new dA(FF);
        return cF.ownerDocument = this, cF
      }
      createTextNode(FF) {
        const cF = new PA(FF);
        return cF.ownerDocument = this, cF
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const eA = sA;
    class DA extends AA {
      constructor() {
        super(...arguments), uK(this, "inputData", null), uK(this, "scrollData", null)
      }
    }
    class LA extends uA {}
    class CA extends iA {}
    class xA extends DA {
      constructor() {
        super(...arguments), uK(this, "rr_dataURL", null), uK(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class aA extends DA {
      constructor() {
        super(...arguments), uK(this, "rules", [])
      }
    }
    class qA extends DA {
      constructor(FF, cF) {
        super(FF), uK(this, "contentDocument", new MA), this.contentDocument.mirror = cF
      }
    }
    const PA = bA,
      TA = oA,
      dA = rA;

    function XA(FF, cF, IF, KF) {
      let sF;
      switch (FF.nodeType) {
        case zA.DOCUMENT_NODE:
          KF && "IFRAME" === KF.nodeName ? sF = KF.contentDocument : (sF = cF, sF.compatMode = FF.compatMode);
          break;
        case zA.DOCUMENT_TYPE_NODE: {
          const IF = FF;
          sF = cF.createDocumentType(IF.name, IF.publicId, IF.systemId);
          break
        }
        case zA.ELEMENT_NODE: {
          const IF = FF,
            KF = (AF = IF) instanceof HTMLFormElement ? "FORM" : AF.tagName.toUpperCase();
          sF = cF.createElement(KF);
          const uF = sF;
          for (const {
              name: FF,
              value: cF
            }
            of Array.from(IF.attributes)) uF.attributes[FF] = cF;
          IF.scrollLeft && (uF.scrollLeft = IF.scrollLeft), IF.scrollTop && (uF.scrollTop = IF.scrollTop);
          break
        }
        case zA.TEXT_NODE:
          sF = cF.createTextNode(FF.textContent || "");
          break;
        case zA.CDATA_SECTION_NODE:
          sF = cF.createCDATASection(FF.data);
          break;
        case zA.COMMENT_NODE:
          sF = cF.createComment(FF.textContent || "");
          break;
        case zA.DOCUMENT_FRAGMENT_NODE:
          sF = KF.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var AF;
      let uF = IF.getMeta(FF);
      return cF instanceof MA && (uF || (uF = HA(sF, cF.unserializedId), IF.add(FF, uF)), cF.mirror.add(sF, {
        ...uF
      })), sF
    }

    function yA(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new oK,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new MA;
      return function FF(KF, sF) {
        const AF = XA(KF, IF, cF, sF);
        if (null !== AF)
          if ("IFRAME" !== (null == sF ? void 0 : sF.nodeName) && KF.nodeType !== zA.DOCUMENT_FRAGMENT_NODE && (null == sF || sF.appendChild(AF), AF.parentNode = sF, AF.parentElement = sF), "IFRAME" === KF.nodeName) {
            const cF = KF.contentDocument;
            cF && FF(cF, AF)
          } else KF.nodeType !== zA.DOCUMENT_NODE && KF.nodeType !== zA.ELEMENT_NODE && KF.nodeType !== zA.DOCUMENT_FRAGMENT_NODE || (KF.nodeType === zA.ELEMENT_NODE && KF.shadowRoot && FF(KF.shadowRoot, AF), KF.childNodes.forEach((cF => FF(cF, AF))))
      }(FF, null), IF
    }
    class lA {
      constructor() {
        uK(this, "idNodeMap", new Map), uK(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var cF;
        if (!FF) return -1;
        return (null == (cF = this.getMeta(FF)) ? void 0 : cF.id) ?? -1
      }
      NAF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const cF = this.getId(FF);
        this.idNodeMap.delete(cF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, cF) {
        const IF = cF.id;
        this.idNodeMap.set(IF, FF), this.nodeMetaMap.set(FF, cF)
      }
      replace(FF, cF) {
        const IF = this.NAF(FF);
        if (IF) {
          const FF = this.nodeMetaMap.get(IF);
          FF && this.nodeMetaMap.set(cF, FF)
        }
        this.idNodeMap.set(FF, cF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function HA(FF, cF) {
      switch (FF.RRNodeType) {
        case ws.Document:
          return {
            id: cF, type: FF.RRNodeType, childNodes: []
          };
        case ws.DocumentType: {
          const IF = FF;
          return {
            id: cF,
            type: FF.RRNodeType,
            name: IF.name,
            publicId: IF.publicId,
            systemId: IF.systemId
          }
        }
        case ws.Element:
          return {
            id: cF, type: FF.RRNodeType, tagName: FF.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ws.Text:
        case ws.Comment:
          return {
            id: cF, type: FF.RRNodeType, textContent: FF.textContent || ""
          };
        case ws.CDATA:
          return {
            id: cF, type: FF.RRNodeType, textContent: ""
          }
      }
    }
    const OA = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      UA = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      hA = {},
      mA = {};

    function nA(FF) {
      if (hA[FF]) return hA[FF];
      const cF = globalThis[FF],
        IF = cF.prototype,
        KF = FF in OA ? OA[FF] : void 0,
        sF = Boolean(KF && KF.every((FF => {
          var cF, KF;
          return Boolean(null == (KF = null == (cF = Object.getOwnPropertyDescriptor(IF, FF)) ? void 0 : cF.get) ? void 0 : KF.toString().includes("[native code]"))
        }))),
        AF = FF in UA ? UA[FF] : void 0,
        uF = Boolean(AF && AF.every((FF => {
          var cF;
          return "function" === typeof IF[FF] && (null == (cF = IF[FF]) ? void 0 : cF.toString().includes("[native code]"))
        })));
      if (sF && uF && !globalThis.Zone) return hA[FF] = cF.prototype, cF.prototype;
      try {
        const KF = document.createElement("iframe");
        KF.style.display = "none", document.body.appendChild(KF);
        const sF = KF.contentWindow;
        if (!sF) return cF.prototype;
        const AF = sF[FF].prototype;
        if (!AF) return KF.remove(), IF;
        const uF = navigator.userAgent;
        return uF.includes("Safari") && !uF.includes("Chrome") ? (KF.classList.add("rr-block"), KF.setAttribute("__rrwebUntaintedMutationObserver", ""), mA[FF] = () => KF.remove()) : KF.remove(), hA[FF] = AF
      } catch {
        return IF
      }
    }
    const ZA = {};

    function jA(FF, cF, IF) {
      var KF, sF;
      const AF = null == (KF = ZA[FF]) ? void 0 : KF[IF];
      if (AF) return AF.call(cF);
      const uF = nA(FF),
        iF = null == (sF = Object.getOwnPropertyDescriptor(uF, IF)) ? void 0 : sF.get;
      return iF ? ((ZA[FF] || (ZA[FF] = {}))[IF] = iF, iF.call(cF)) : cF[IF]
    }
    const NA = {};

    function wA(FF, cF, IF) {
      const KF = `${FF}.${String(IF)}`;
      if (NA[KF]) return NA[KF].bind(cF);
      const sF = nA(FF)[IF];
      return "function" !== typeof sF ? cF[IF] : (NA[KF] = sF, sF.bind(cF))
    }

    function EA() {
      return [nA("MutationObserver").constructor, mA.MutationObserver ?? (() => {})]
    }
    let gA = Date.now;

    function WA(FF, cF, IF) {
      try {
        if (!(cF in FF)) return () => {};
        const KF = FF[cF],
          sF = IF(KF);
        return "function" === typeof sF && (sF.prototype = sF.prototype || {}, Object.defineProperties(sF, {
          __rrweb_original__: {
            enumerable: !1,
            value: KF
          }
        })), FF[cF] = sF, () => {
          FF[cF] = KF
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (gA = () => (new Date).getTime());
    const vA = {
      ownerDocument: function(FF) {
        return jA("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return jA("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return jA("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return jA("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return jA("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return jA("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return jA("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return jA("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return jA("Node", FF, "previousSibling")
      },
      contains: function(FF, cF) {
        return wA("Node", FF, "contains")(cF)
      },
      getRootNode: function(FF) {
        return wA("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? jA("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? jA("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, cF) {
        return jA("Element", FF, "querySelector")(cF)
      },
      querySelectorAll: function(FF, cF) {
        return jA("Element", FF, "querySelectorAll")(cF)
      },
      nowTimestamp: gA,
      mutationObserverCtor: EA,
      patch: WA
    };

    function Fu(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const KF = {
        capture: !0,
        passive: !0
      };
      return IF.addEventListener(FF, cF, KF), () => IF.removeEventListener(FF, cF, KF)
    }
    const cu = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Iu = {
      map: {},
      getId: () => (console.error(cu), -1),
      NAF: () => (console.error(cu), null),
      removeNodeFromMap() {
        console.error(cu)
      },
      has: () => (console.error(cu), !1),
      reset() {
        console.error(cu)
      }
    };

    function Ku(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        KF = null,
        sF = 0;
      return function() {
        for (var AF = arguments.length, uF = new Array(AF), iF = 0; iF < AF; iF++) uF[iF] = arguments[iF];
        const bF = Date.now();
        sF || !1 !== IF.leading || (sF = bF);
        const oF = cF - (bF - sF),
          rF = this;
        oF <= 0 || oF > cF ? (KF && (clearTimeout(KF), KF = null), sF = bF, FF.apply(rF, uF)) : KF || !1 === IF.trailing || (KF = setTimeout((() => {
          sF = !1 === IF.leading ? 0 : Date.now(), KF = null, FF.apply(rF, uF)
        }), oF))
      }
    }

    function su(FF, cF, IF, KF) {
      let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const AF = sF.Object.getOwnPropertyDescriptor(FF, cF);
      return sF.Object.defineProperty(FF, cF, KF ? IF : {
        set(FF) {
          setTimeout((() => {
            IF.set.call(this, FF)
          }), 0), AF && AF.set && AF.set.call(this, FF)
        }
      }), () => su(FF, cF, AF || {}, !0)
    }

    function Au(FF) {
      var cF, IF, KF, sF;
      const AF = FF.document;
      return {
        left: AF.scrollingElement ? AF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : AF.documentElement.scrollLeft || (null == AF ? void 0 : AF.body) && (null == (cF = vA.parentElement(AF.body)) ? void 0 : cF.scrollLeft) || (null == (IF = null == AF ? void 0 : AF.body) ? void 0 : IF.scrollLeft) || 0,
        top: AF.scrollingElement ? AF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == AF ? void 0 : AF.documentElement.scrollTop) || (null == AF ? void 0 : AF.body) && (null == (KF = vA.parentElement(AF.body)) ? void 0 : KF.scrollTop) || (null == (sF = null == AF ? void 0 : AF.body) ? void 0 : sF.scrollTop) || 0
      }
    }

    function uu() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function iu() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function bu(FF) {
      if (!FF) return null;
      return FF.nodeType === FF.ELEMENT_NODE ? FF : vA.parentElement(FF)
    }

    function ou(FF, cF, IF, KF) {
      if (!FF) return !1;
      const sF = bu(FF);
      if (!sF) return !1;
      try {
        if ("string" === typeof cF) {
          if (sF.classList.contains(cF)) return !0;
          if (KF && null !== sF.closest("." + cF)) return !0
        } else if (Kc(sF, cF, KF)) return !0
      } catch (AF) {}
      if (IF) {
        if (sF.matches(IF)) return !0;
        if (KF && null !== sF.closest(IF)) return !0
      }
      return !1
    }

    function ru(FF, cF) {
      return -1 !== cF.getId(FF)
    }

    function Gu(FF, cF, IF) {
      return !("TITLE" !== FF.tagName || !IF.headTitleMutations) || -2 === cF.getId(FF)
    }

    function ku(FF, cF) {
      if (RF(FF)) return !1;
      const IF = cF.getId(FF);
      if (!cF.has(IF)) return !0;
      const KF = vA.parentNode(FF);
      return (!KF || KF.nodeType !== FF.DOCUMENT_NODE) && (!KF || ku(KF, cF))
    }

    function Qu(FF) {
      return Boolean(FF.changedTouches)
    }

    function Yu() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function zu(FF) {
      const cF = {},
        IF = (FF, IF) => {
          const KF = {
            value: FF,
            parent: IF,
            children: []
          };
          return cF[FF.node.id] = KF, KF
        },
        KF = [];
      for (const sF of FF) {
        const {
          nextId: FF,
          parentId: AF
        } = sF;
        if (FF && FF in cF) {
          const AF = cF[FF];
          if (AF.parent) {
            const FF = AF.parent.children.indexOf(AF);
            AF.parent.children.splice(FF, 0, IF(sF, AF.parent))
          } else {
            const FF = KF.indexOf(AF);
            KF.splice(FF, 0, IF(sF, null))
          }
        } else if (AF in cF) {
          const FF = cF[AF];
          FF.children.push(IF(sF, FF))
        } else KF.push(IF(sF, null))
      }
      return KF
    }

    function Bu(FF, cF) {
      cF(FF.value);
      for (let IF = FF.children.length - 1; IF >= 0; IF--) Bu(FF.children[IF], cF)
    }

    function Ju(FF, cF) {
      return Boolean("IFRAME" === FF.nodeName && cF.getMeta(FF))
    }

    function Su(FF, cF) {
      return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && cF.getMeta(FF))
    }

    function Vu(FF, cF) {
      var IF, KF;
      const sF = null == (KF = null == (IF = FF.ownerDocument) ? void 0 : IF.defaultView) ? void 0 : KF.frameElement;
      if (!sF || sF === cF) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const AF = sF.getBoundingClientRect(),
        uF = Vu(sF, cF),
        iF = AF.height / sF.clientHeight;
      return {
        x: AF.x * uF.relativeScale + uF.x,
        y: AF.y * uF.relativeScale + uF.y,
        relativeScale: iF,
        absoluteScale: uF.absoluteScale * iF
      }
    }

    function tu(FF) {
      return !!FF && (FF instanceof IA && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(vA.shadowRoot(FF)))
    }

    function Ru(FF, cF) {
      const IF = null == FF ? void 0 : FF[cF[0]];
      return IF ? 1 === cF.length ? IF : Ru(IF.cssRules, cF.slice(1)) : null
    }

    function pu(FF) {
      const cF = [...FF],
        IF = cF.pop();
      return {
        positions: cF,
        index: IF
      }
    }

    function fu(FF) {
      const cF = new Set,
        IF = [];
      for (let KF = FF.length; KF--;) {
        const sF = FF[KF];
        cF.has(sF.id) || (IF.push(sF), cF.add(sF.id))
      }
      return IF
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Iu = new Proxy(Iu, {
      get: (FF, cF, IF) => ("map" === cF && console.error(cu), Reflect.get(FF, cF, IF))
    }));
    class Mu {
      constructor() {
        AF(this, "id", 1), AF(this, "styleIDMap", new WeakMap), AF(this, "idStyleMap", new Map)
      }
      getId(FF) {
        return this.styleIDMap.get(FF) ?? -1
      }
      has(FF) {
        return this.styleIDMap.has(FF)
      }
      add(FF, cF) {
        if (this.has(FF)) return this.getId(FF);
        let IF;
        return IF = void 0 === cF ? this.id++ : cF, this.styleIDMap.set(FF, IF), this.idStyleMap.set(IF, FF), IF
      }
      getStyle(FF) {
        return this.idStyleMap.get(FF) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function eu(FF) {
      var cF;
      let IF = null;
      return "getRootNode" in FF && (null == (cF = vA.getRootNode(FF)) ? void 0 : cF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && vA.host(vA.getRootNode(FF)) && (IF = vA.host(vA.getRootNode(FF))), IF
    }

    function Du(FF) {
      let cF, IF = FF;
      for (; cF = eu(IF);) IF = cF;
      return IF
    }

    function Lu(FF) {
      const cF = vA.ownerDocument(FF);
      if (!cF) return !1;
      const IF = Du(FF);
      return vA.contains(cF, IF)
    }

    function Cu(FF) {
      const cF = vA.ownerDocument(FF);
      return !!cF && (vA.contains(cF, FF) || Lu(FF))
    }
    Symbol.toStringTag;
    var xu = (FF => (FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF[FF.Asset = 7] = "Asset", FF))(xu || {}),
      au = (FF => (FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF))(au || {}),
      qu = (FF => (FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF))(qu || {}),
      Pu = (FF => (FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF))(Pu || {}),
      Tu = (FF => (FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF))(Tu || {}),
      du = (FF => (FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF))(du || {}),
      Xu = (FF => (FF.Start = "start", FF.Pause = "pause", FF.Resume = "resume", FF.Resize = "resize", FF.Finish = "finish", FF.FullsnapshotRebuilded = "fullsnapshot-rebuilded", FF.LoadStylesheetStart = "load-stylesheet-start", FF.LoadStylesheetEnd = "load-stylesheet-end", FF.SkipStart = "skip-start", FF.SkipEnd = "skip-end", FF.MouseInteraction = "mouse-interaction", FF.EventCast = "event-cast", FF.CustomEvent = "custom-event", FF.Flush = "flush", FF.StateChange = "state-change", FF.PlayBack = "play-back", FF.Destroy = "destroy", FF))(Xu || {}),
      yu = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(yu || {});
    const lu = (FF, cF) => `${FF}@${cF}`;
    class Hu {
      constructor() {
        AF(this, "frozen", !1), AF(this, "locked", !1), AF(this, "texts", []), AF(this, "attributes", []), AF(this, "attributeMap", new WeakMap), AF(this, "removes", []), AF(this, "mapRemoves", []), AF(this, "movedMap", {}), AF(this, "addedSet", new Set), AF(this, "movedSet", new Set), AF(this, "droppedSet", new Set), AF(this, "removesSubTreeCache", new Set), AF(this, "mutationCb"), AF(this, "blockClass"), AF(this, "blockSelector"), AF(this, "maskTextClass"), AF(this, "maskTextSelector"), AF(this, "inlineStylesheet"), AF(this, "maskInputOptions"), AF(this, "maskTextFn"), AF(this, "maskInputFn"), AF(this, "keepIframeSrcFn"), AF(this, "recordCanvas"), AF(this, "inlineImages"), AF(this, "slimDOMOptions"), AF(this, "dataURLOptions"), AF(this, "doc"), AF(this, "mirror"), AF(this, "iframeManager"), AF(this, "stylesheetManager"), AF(this, "shadowDomManager"), AF(this, "canvasManager"), AF(this, "processedNodeManager"), AF(this, "unattachedDoc"), AF(this, "processMutations", (FF => {
          FF.forEach(this.processMutation), this.emit()
        })), AF(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const FF = [],
            cF = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const GF of this.movedSet) {
            const FF = vA.parentNode(GF);
            this.removesSubTreeCache.has(FF) && !this.movedSet.has(FF) || this.addedSet.add(GF)
          }
          let IF = null,
            KF = null,
            sF = -1,
            AF = null,
            uF = !1;
          const iF = new Set,
            bF = this.addedSet.values();
          let oF = bF.next();
          for (; this.addedSet.size;) {
            if (null !== IF && this.addedSet.has(vA.previousSibling(IF))) AF = IF, IF = vA.previousSibling(IF);
            else {
              for (this.addedSet.has(oF.value) || (oF = bF.next()), IF = oF.value; KF = vA.parentNode(IF), this.addedSet.has(KF);) IF = KF;
              if (iF.has(KF)) KF = null;
              else if (KF) {
                if (Cu(KF) ? (uF = Uu(this.droppedSet, KF) || this.removesSubTreeCache.has(KF), uF && Uu(this.movedSet, IF) && (uF = !1)) : uF = !0, this.addedSet.has(vA.lastChild(KF))) IF = vA.lastChild(KF), AF = null;
                else
                  for (; AF = vA.nextSibling(IF), this.addedSet.has(AF);) IF = AF;
                if (sF = RF(KF) ? this.mirror.getId(eu(IF)) : this.mirror.getId(KF), -1 === sF && KF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const FF = vA.host(KF);
                  sF = this.mirror.getId(FF)
                }
              }
            }
            if (this.addedSet.delete(IF), !KF || -1 === sF) {
              iF.add(IF);
              continue
            }
            if (uF) {
              this.droppedSet.add(IF);
              continue
            }
            let rF = !1;
            if (IF.nodeType === Node.TEXT_NODE) {
              const FF = KF.tagName;
              if ("TEXTAREA" === FF) continue;
              "STYLE" === FF && cF.has(sF) && (rF = !0)
            }
            let GF = AF ? this.mirror.getId(AF) : null;
            for (; - 2 === GF;) AF = AF && vA.nextSibling(AF), GF = AF && this.mirror.getId(AF);
            if (-1 === GF) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", AF), IF = null;
              continue
            }
            const kF = bc(IF, {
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
              onSerialize: FF => {
                Ju(FF, this.mirror) && this.iframeManager.addIframe(FF), Su(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), tu(IF) && this.shadowDomManager.addShadowRoot(vA.shadowRoot(IF), this.doc)
              },
              onIframeLoad: (FF, cF) => {
                this.iframeManager.attachIframe(FF, cF), this.shadowDomManager.observeAttachShadow(FF)
              },
              onStylesheetLoad: (FF, cF) => {
                this.stylesheetManager.attachLinkElement(FF, cF)
              },
              cssCaptured: rF
            });
            kF && (FF.push({
              parentId: sF,
              nextId: GF,
              node: kF
            }), cF.add(kF.id))
          }
          const rF = {
            texts: this.texts.map((FF => {
              const cF = FF.node,
                IF = vA.parentNode(cF);
              return IF && "TEXTAREA" === IF.tagName && this.genTextAreaValueMutation(IF), {
                id: this.mirror.getId(cF),
                value: FF.value
              }
            })).filter((FF => !cF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            attributes: this.attributes.map((FF => {
              const {
                attributes: cF
              } = FF;
              if ("string" === typeof cF.style) {
                const IF = JSON.stringify(FF.styleDiff),
                  KF = JSON.stringify(FF._unchangedStyles);
                IF.length < cF.style.length && (IF + KF).split("var(").length === cF.style.split("var(").length && (cF.style = FF.styleDiff)
              }
              return {
                id: this.mirror.getId(FF.node),
                attributes: cF
              }
            })).filter((FF => !cF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            removes: this.removes,
            adds: FF
          };
          (rF.texts.length || rF.attributes.length || rF.removes.length || rF.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(rF))
        })), AF(this, "genTextAreaValueMutation", (FF => {
          let cF = this.attributeMap.get(FF);
          cF || (cF = {
            node: FF,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(cF), this.attributeMap.set(FF, cF));
          const IF = Array.from(vA.childNodes(FF), (FF => vA.textContent(FF) || "")).join("");
          cF.attributes.value = LF({
            element: FF,
            maskInputOptions: this.maskInputOptions,
            tagName: FF.tagName,
            type: aF(FF),
            value: IF,
            maskInputFn: this.maskInputFn
          })
        })), AF(this, "processMutation", (FF => {
          if (!Gu(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
            case "characterData": {
              const cF = vA.textContent(FF.target);
              ou(FF.target, this.blockClass, this.blockSelector, !1) || cF === FF.oldValue || this.texts.push({
                value: sc(FF.target, this.maskTextClass, this.maskTextSelector, !0) && cF ? this.maskTextFn ? this.maskTextFn(cF, bu(FF.target)) : cF.replace(/[\S]/g, "*") : cF,
                node: FF.target
              });
              break
            }
            case "attributes": {
              const IF = FF.target,
                KF = CF(IF.tagName);
              let sF = FF.attributeName,
                AF = FF.target.getAttribute(sF);
              if ("value" === sF) {
                const FF = aF(IF);
                AF = LF({
                  element: IF,
                  maskInputOptions: this.maskInputOptions,
                  tagName: IF.tagName,
                  type: FF,
                  value: AF,
                  maskInputFn: this.maskInputFn
                })
              }
              if (ou(FF.target, this.blockClass, this.blockSelector, !1) || AF === FF.oldValue) return;
              let uF = this.attributeMap.get(FF.target);
              if ("iframe" === KF && "src" === sF && !this.keepIframeSrcFn(AF)) {
                if (IF.contentDocument) return;
                sF = "rr_src"
              }
              if (uF || (uF = {
                  node: FF.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(uF), this.attributeMap.set(FF.target, uF)), "type" === sF && "input" === KF && "password" === (FF.oldValue || "").toLowerCase() && IF.setAttribute("data-rr-is-password", "true"), !Ic(KF, sF))
                if (uF.attributes[sF] = cc(this.doc, KF, CF(sF), AF), "style" === sF) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (cF) {
                    this.unattachedDoc = this.doc
                  }
                  const KF = this.unattachedDoc.createElement("span");
                  FF.oldValue && KF.setAttribute("style", FF.oldValue);
                  for (const FF of Array.from(IF.style)) {
                    const cF = IF.style.getPropertyValue(FF),
                      sF = IF.style.getPropertyPriority(FF);
                    cF !== KF.style.getPropertyValue(FF) || sF !== KF.style.getPropertyPriority(FF) ? uF.styleDiff[FF] = "" === sF ? cF : [cF, sF] : uF._unchangedStyles[FF] = [cF, sF]
                  }
                  for (const FF of Array.from(KF.style)) "" === IF.style.getPropertyValue(FF) && (uF.styleDiff[FF] = !1)
                } else "open" === sF && "DIALOG" === IF.tagName && (IF.matches("dialog:modal") ? uF.attributes.rr_open_mode = "modal" : uF.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (ou(FF.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
              FF.addedNodes.forEach((cF => this.genAdds(cF, FF.target))), FF.removedNodes.forEach((cF => {
                const IF = this.mirror.getId(cF),
                  KF = RF(FF.target) ? this.mirror.getId(vA.host(FF.target)) : this.mirror.getId(FF.target);
                ou(FF.target, this.blockClass, this.blockSelector, !1) || Gu(cF, this.mirror, this.slimDOMOptions) || !ru(cF, this.mirror) || (this.addedSet.has(cF) ? (Ou(this.addedSet, cF), this.droppedSet.add(cF)) : this.addedSet.has(FF.target) && -1 === IF || ku(FF.target, this.mirror) || (this.movedSet.has(cF) && this.movedMap[lu(IF, KF)] ? Ou(this.movedSet, cF) : (this.removes.push({
                  parentId: KF,
                  id: IF,
                  isShadow: !(!RF(FF.target) || !pF(FF.target)) || void 0
                }), function(FF, cF) {
                  const IF = [FF];
                  for (; IF.length;) {
                    const FF = IF.pop();
                    cF.has(FF) || (cF.add(FF), vA.childNodes(FF).forEach((FF => IF.push(FF))))
                  }
                }(cF, this.removesSubTreeCache))), this.mapRemoves.push(cF))
              }))
          }
        })), AF(this, "genAdds", ((FF, cF) => {
          if (!this.processedNodeManager.inOtherBuffer(FF, this) && !this.addedSet.has(FF) && !this.movedSet.has(FF)) {
            if (this.mirror.hasNode(FF)) {
              if (Gu(FF, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(FF);
              let IF = null;
              cF && this.mirror.hasNode(cF) && (IF = this.mirror.getId(cF)), IF && -1 !== IF && (this.movedMap[lu(this.mirror.getId(FF), IF)] = !0)
            } else this.addedSet.add(FF), this.droppedSet.delete(FF);
            ou(FF, this.blockClass, this.blockSelector, !1) || (vA.childNodes(FF).forEach((FF => this.genAdds(FF))), tu(FF) && vA.childNodes(vA.shadowRoot(FF)).forEach((cF => {
              this.processedNodeManager.add(cF, this), this.genAdds(cF, FF)
            })))
          }
        }))
      }
      init(FF) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((cF => {
          this[cF] = FF[cF]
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

    function Ou(FF, cF) {
      FF.delete(cF), vA.childNodes(cF).forEach((cF => Ou(FF, cF)))
    }

    function Uu(FF, cF) {
      return 0 !== FF.size && hu(FF, cF)
    }

    function hu(FF, cF) {
      if (FF.has(cF)) return !0;
      const IF = vA.parentNode(cF);
      return !!IF && hu(FF, IF)
    }
    let mu;
    const nu = FF => {
        if (!mu) return FF;
        return function() {
          try {
            return FF(...arguments)
          } catch (cF) {
            if (mu && !0 === mu(cF)) return;
            throw cF
          }
        }
      },
      Zu = [];

    function ju(FF) {
      try {
        if ("composedPath" in FF) {
          const cF = FF.composedPath();
          if (cF.length) return cF[0]
        } else if ("path" in FF && FF.path.length) return FF.path[0]
      } catch {}
      return FF && FF.target
    }

    function Nu(FF, cF) {
      const IF = new Hu;
      Zu.push(IF), IF.init(FF);
      const [KF, sF] = EA(), AF = new KF(nu(IF.processMutations.bind(IF)));
      return AF.observe(cF, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [AF, sF]
    }

    function wu(FF) {
      let {
        mouseInteractionCb: cF,
        doc: IF,
        mirror: KF,
        blockClass: sF,
        blockSelector: AF,
        sampling: uF
      } = FF;
      if (!1 === uF.mouseInteraction) return () => {};
      const iF = !0 === uF.mouseInteraction || void 0 === uF.mouseInteraction ? {} : uF.mouseInteraction,
        bF = [];
      let oF = null;
      return Object.keys(qu).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== iF[FF])).forEach((FF => {
        let uF = CF(FF);
        const iF = (FF => IF => {
          const uF = ju(IF);
          if (ou(uF, sF, AF, !0)) return;
          let iF = null,
            bF = FF;
          if ("pointerType" in IF) {
            switch (IF.pointerType) {
              case "mouse":
                iF = Pu.Mouse;
                break;
              case "touch":
                iF = Pu.Touch;
                break;
              case "pen":
                iF = Pu.Pen
            }
            iF === Pu.Touch ? qu[FF] === qu.MouseDown ? bF = "TouchStart" : qu[FF] === qu.MouseUp && (bF = "TouchEnd") : Pu.Pen
          } else Qu(IF) && (iF = Pu.Touch);
          null !== iF ? (oF = iF, (bF.startsWith("Touch") && iF === Pu.Touch || bF.startsWith("Mouse") && iF === Pu.Mouse) && (iF = null)) : qu[FF] === qu.Click && (iF = oF, oF = null);
          const rF = Qu(IF) ? IF.changedTouches[0] : IF;
          if (!rF) return;
          const GF = KF.getId(uF),
            {
              clientX: kF,
              clientY: QF
            } = rF;
          nu(cF)({
            type: qu[bF],
            id: GF,
            x: kF,
            y: QF,
            ...null !== iF && {
              pointerType: iF
            }
          })
        })(FF);
        if (window.PointerEvent) switch (qu[FF]) {
          case qu.MouseDown:
          case qu.MouseUp:
            uF = uF.replace("mouse", "pointer");
            break;
          case qu.TouchStart:
          case qu.TouchEnd:
            return
        }
        bF.push(Fu(uF, iF, IF))
      })), nu((() => {
        bF.forEach((FF => FF()))
      }))
    }

    function Eu(FF) {
      let {
        scrollCb: cF,
        doc: IF,
        mirror: KF,
        blockClass: sF,
        blockSelector: AF,
        sampling: uF
      } = FF;
      const iF = nu(Ku(nu((FF => {
        const uF = ju(FF);
        if (!uF || ou(uF, sF, AF, !0)) return;
        const iF = KF.getId(uF);
        if (uF === IF && IF.defaultView) {
          const FF = Au(IF.defaultView);
          cF({
            id: iF,
            x: FF.left,
            y: FF.top
          })
        } else cF({
          id: iF,
          x: uF.scrollLeft,
          y: uF.scrollTop
        })
      })), uF.scroll || 100));
      return Fu("scroll", iF, IF)
    }
    const gu = ["INPUT", "TEXTAREA", "SELECT"],
      Wu = new WeakMap;

    function vu(FF) {
      return function FF(cF, IF) {
        if (Ki("CSSGroupingRule") && cF.parentRule instanceof CSSGroupingRule || Ki("CSSMediaRule") && cF.parentRule instanceof CSSMediaRule || Ki("CSSSupportsRule") && cF.parentRule instanceof CSSSupportsRule || Ki("CSSConditionRule") && cF.parentRule instanceof CSSConditionRule) {
          const KF = Array.from(cF.parentRule.cssRules).indexOf(cF);
          return IF.unshift(KF), FF(cF.parentRule, IF)
        }
        if (cF.parentStyleSheet) {
          const FF = Array.from(cF.parentStyleSheet.cssRules).indexOf(cF);
          IF.unshift(FF)
        }
        return IF
      }(FF, [])
    }

    function Fi(FF, cF, IF) {
      let KF, sF;
      return FF ? (FF.ownerNode ? KF = cF.getId(FF.ownerNode) : sF = IF.getId(FF), {
        styleId: sF,
        id: KF
      }) : {}
    }

    function ci(FF, cF) {
      let {
        mirror: IF,
        stylesheetManager: KF
      } = FF;
      var sF, AF, uF;
      let iF = null;
      iF = "#document" === cF.nodeName ? IF.getId(cF) : IF.getId(vA.host(cF));
      const bF = "#document" === cF.nodeName ? null == (sF = cF.defaultView) ? void 0 : sF.Document : null == (uF = null == (AF = cF.ownerDocument) ? void 0 : AF.defaultView) ? void 0 : uF.ShadowRoot,
        oF = (null == bF ? void 0 : bF.prototype) ? Object.getOwnPropertyDescriptor(null == bF ? void 0 : bF.prototype, "adoptedStyleSheets") : void 0;
      return null !== iF && -1 !== iF && bF && oF ? (Object.defineProperty(cF, "adoptedStyleSheets", {
        configurable: oF.configurable,
        enumerable: oF.enumerable,
        get() {
          var FF;
          return null == (FF = oF.get) ? void 0 : FF.call(this)
        },
        set(FF) {
          var cF;
          const IF = null == (cF = oF.set) ? void 0 : cF.call(this, FF);
          if (null !== iF && -1 !== iF) try {
            KF.adoptStyleSheets(FF, iF)
          } catch (sF) {}
          return IF
        }
      }), nu((() => {
        Object.defineProperty(cF, "adoptedStyleSheets", {
          configurable: oF.configurable,
          enumerable: oF.enumerable,
          get: oF.get,
          set: oF.set
        })
      }))) : () => {}
    }

    function Ii(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const IF = FF.doc.defaultView;
      if (!IF) return () => {};
      let KF;
      ! function(FF, cF) {
        const {
          mutationCb: IF,
          mousemoveCb: KF,
          mouseInteractionCb: sF,
          scrollCb: AF,
          viewportResizeCb: uF,
          inputCb: iF,
          mediaInteractionCb: bF,
          styleSheetRuleCb: oF,
          styleDeclarationCb: rF,
          canvasMutationCb: GF,
          fontCb: kF,
          selectionCb: QF,
          customElementCb: YF
        } = FF;
        FF.mutationCb = function() {
          cF.mutation && cF.mutation(...arguments), IF(...arguments)
        }, FF.mousemoveCb = function() {
          cF.mousemove && cF.mousemove(...arguments), KF(...arguments)
        }, FF.mouseInteractionCb = function() {
          cF.mouseInteraction && cF.mouseInteraction(...arguments), sF(...arguments)
        }, FF.scrollCb = function() {
          cF.scroll && cF.scroll(...arguments), AF(...arguments)
        }, FF.viewportResizeCb = function() {
          cF.viewportResize && cF.viewportResize(...arguments), uF(...arguments)
        }, FF.inputCb = function() {
          cF.input && cF.input(...arguments), iF(...arguments)
        }, FF.mediaInteractionCb = function() {
          cF.mediaInteaction && cF.mediaInteaction(...arguments), bF(...arguments)
        }, FF.styleSheetRuleCb = function() {
          cF.styleSheetRule && cF.styleSheetRule(...arguments), oF(...arguments)
        }, FF.styleDeclarationCb = function() {
          cF.styleDeclaration && cF.styleDeclaration(...arguments), rF(...arguments)
        }, FF.canvasMutationCb = function() {
          cF.canvasMutation && cF.canvasMutation(...arguments), GF(...arguments)
        }, FF.fontCb = function() {
          cF.font && cF.font(...arguments), kF(...arguments)
        }, FF.selectionCb = function() {
          cF.selection && cF.selection(...arguments), QF(...arguments)
        }, FF.customElementCb = function() {
          cF.customElement && cF.customElement(...arguments), YF(...arguments)
        }
      }(FF, cF);
      let sF = () => {};
      FF.recordDOM && ([KF, sF] = Nu(FF, FF.doc));
      const AF = function(FF) {
          let {
            mousemoveCb: cF,
            sampling: IF,
            doc: KF,
            mirror: sF
          } = FF;
          if (!1 === IF.mousemove) return () => {};
          const AF = "number" === typeof IF.mousemove ? IF.mousemove : 50,
            uF = "number" === typeof IF.mousemoveCallback ? IF.mousemoveCallback : 500;
          let iF, bF = [];
          const oF = Ku(nu((FF => {
              const IF = Date.now() - iF;
              cF(bF.map((FF => (FF.timeOffset -= IF, FF))), FF), bF = [], iF = null
            })), uF),
            rF = nu(Ku(nu((FF => {
              const cF = ju(FF),
                {
                  clientX: IF,
                  clientY: KF
                } = Qu(FF) ? FF.changedTouches[0] : FF;
              iF || (iF = gA()), bF.push({
                x: IF,
                y: KF,
                id: sF.getId(cF),
                timeOffset: gA() - iF
              }), oF("undefined" !== typeof DragEvent && FF instanceof DragEvent ? au.Drag : FF instanceof MouseEvent ? au.MouseMove : au.TouchMove)
            })), AF, {
              trailing: !1
            })),
            GF = [Fu("mousemove", rF, KF), Fu("touchmove", rF, KF), Fu("drag", rF, KF)];
          return nu((() => {
            GF.forEach((FF => FF()))
          }))
        }(FF),
        uF = wu(FF),
        iF = Eu(FF),
        bF = function(FF, cF) {
          let {
            viewportResizeCb: IF
          } = FF, {
            win: KF
          } = cF, sF = -1, AF = -1;
          return Fu("resize", nu(Ku(nu((() => {
            const FF = uu(),
              cF = iu();
            sF === FF && AF === cF || (IF({
              width: Number(cF),
              height: Number(FF)
            }), sF = FF, AF = cF)
          })), 200)), KF)
        }(FF, {
          win: IF
        }),
        oF = function(FF) {
          let {
            inputCb: cF,
            doc: IF,
            mirror: KF,
            blockClass: sF,
            blockSelector: AF,
            ignoreClass: uF,
            ignoreSelector: iF,
            maskInputOptions: bF,
            maskInputFn: oF,
            sampling: rF,
            userTriggeredOnInput: GF
          } = FF;

          function kF(FF) {
            let cF = ju(FF);
            const KF = FF.isTrusted,
              rF = cF && cF.tagName;
            if (cF && "OPTION" === rF && (cF = vA.parentElement(cF)), !cF || !rF || gu.indexOf(rF) < 0 || ou(cF, sF, AF, !0)) return;
            if (cF.classList.contains(uF) || iF && cF.matches(iF)) return;
            let kF = cF.value,
              YF = !1;
            const zF = aF(cF) || "";
            "radio" === zF || "checkbox" === zF ? YF = cF.checked : (bF[rF.toLowerCase()] || bF[zF]) && (kF = LF({
              element: cF,
              maskInputOptions: bF,
              tagName: rF,
              type: zF,
              value: kF,
              maskInputFn: oF
            })), QF(cF, GF ? {
              text: kF,
              isChecked: YF,
              userTriggered: KF
            } : {
              text: kF,
              isChecked: YF
            });
            const BF = cF.name;
            "radio" === zF && BF && YF && IF.querySelectorAll(`input[type="radio"][name="${BF}"]`).forEach((FF => {
              if (FF !== cF) {
                const cF = FF.value;
                QF(FF, GF ? {
                  text: cF,
                  isChecked: !YF,
                  userTriggered: !1
                } : {
                  text: cF,
                  isChecked: !YF
                })
              }
            }))
          }

          function QF(FF, IF) {
            const sF = Wu.get(FF);
            if (!sF || sF.text !== IF.text || sF.isChecked !== IF.isChecked) {
              Wu.set(FF, IF);
              const sF = KF.getId(FF);
              nu(cF)({
                ...IF,
                id: sF
              })
            }
          }
          const YF = ("last" === rF.input ? ["change"] : ["input", "change"]).map((FF => Fu(FF, nu(kF), IF))),
            zF = IF.defaultView;
          if (!zF) return () => {
            YF.forEach((FF => FF()))
          };
          const BF = zF.Object.getOwnPropertyDescriptor(zF.HTMLInputElement.prototype, "value"),
            JF = [
              [zF.HTMLInputElement.prototype, "value"],
              [zF.HTMLInputElement.prototype, "checked"],
              [zF.HTMLSelectElement.prototype, "value"],
              [zF.HTMLTextAreaElement.prototype, "value"],
              [zF.HTMLSelectElement.prototype, "selectedIndex"],
              [zF.HTMLOptionElement.prototype, "selected"]
            ];
          return BF && BF.set && YF.push(...JF.map((FF => su(FF[0], FF[1], {
            set() {
              nu(kF)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, zF)))), nu((() => {
            YF.forEach((FF => FF()))
          }))
        }(FF),
        rF = function(FF) {
          let {
            mediaInteractionCb: cF,
            blockClass: IF,
            blockSelector: KF,
            mirror: sF,
            sampling: AF,
            doc: uF
          } = FF;
          const iF = nu((FF => Ku(nu((AF => {
              const uF = ju(AF);
              if (!uF || ou(uF, IF, KF, !0)) return;
              const {
                currentTime: iF,
                volume: bF,
                muted: oF,
                playbackRate: rF,
                loop: GF
              } = uF;
              cF({
                type: FF,
                id: sF.getId(uF),
                currentTime: iF,
                volume: bF,
                muted: oF,
                playbackRate: rF,
                loop: GF
              })
            })), AF.media || 500))),
            bF = [Fu("play", iF(du.Play), uF), Fu("pause", iF(du.Pause), uF), Fu("seeked", iF(du.Seeked), uF), Fu("volumechange", iF(du.VolumeChange), uF), Fu("ratechange", iF(du.RateChange), uF)];
          return nu((() => {
            bF.forEach((FF => FF()))
          }))
        }(FF);
      let GF = () => {},
        kF = () => {},
        QF = () => {},
        YF = () => {};
      FF.recordDOM && (GF = function(FF, cF) {
        let {
          styleSheetRuleCb: IF,
          mirror: KF,
          stylesheetManager: sF
        } = FF, {
          win: AF
        } = cF;
        if (!AF.CSSStyleSheet || !AF.CSSStyleSheet.prototype) return () => {};
        const uF = AF.CSSStyleSheet.prototype.insertRule;
        AF.CSSStyleSheet.prototype.insertRule = new Proxy(uF, {
          apply: nu(((FF, cF, AF) => {
            const [uF, iF] = AF, {
              id: bF,
              styleId: oF
            } = Fi(cF, KF, sF.styleMirror);
            return (bF && -1 !== bF || oF && -1 !== oF) && IF({
              id: bF,
              styleId: oF,
              adds: [{
                rule: uF,
                index: iF
              }]
            }), FF.apply(cF, AF)
          }))
        }), AF.CSSStyleSheet.prototype.addRule = function(FF, cF) {
          let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const KF = `${FF} { ${cF} }`;
          return AF.CSSStyleSheet.prototype.insertRule.apply(this, [KF, IF])
        };
        const iF = AF.CSSStyleSheet.prototype.deleteRule;
        let bF, oF;
        AF.CSSStyleSheet.prototype.deleteRule = new Proxy(iF, {
          apply: nu(((FF, cF, AF) => {
            const [uF] = AF, {
              id: iF,
              styleId: bF
            } = Fi(cF, KF, sF.styleMirror);
            return (iF && -1 !== iF || bF && -1 !== bF) && IF({
              id: iF,
              styleId: bF,
              removes: [{
                index: uF
              }]
            }), FF.apply(cF, AF)
          }))
        }), AF.CSSStyleSheet.prototype.removeRule = function(FF) {
          return AF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
        }, AF.CSSStyleSheet.prototype.replace && (bF = AF.CSSStyleSheet.prototype.replace, AF.CSSStyleSheet.prototype.replace = new Proxy(bF, {
          apply: nu(((FF, cF, AF) => {
            const [uF] = AF, {
              id: iF,
              styleId: bF
            } = Fi(cF, KF, sF.styleMirror);
            return (iF && -1 !== iF || bF && -1 !== bF) && IF({
              id: iF,
              styleId: bF,
              replace: uF
            }), FF.apply(cF, AF)
          }))
        })), AF.CSSStyleSheet.prototype.replaceSync && (oF = AF.CSSStyleSheet.prototype.replaceSync, AF.CSSStyleSheet.prototype.replaceSync = new Proxy(oF, {
          apply: nu(((FF, cF, AF) => {
            const [uF] = AF, {
              id: iF,
              styleId: bF
            } = Fi(cF, KF, sF.styleMirror);
            return (iF && -1 !== iF || bF && -1 !== bF) && IF({
              id: iF,
              styleId: bF,
              replaceSync: uF
            }), FF.apply(cF, AF)
          }))
        }));
        const rF = {};
        si("CSSGroupingRule") ? rF.CSSGroupingRule = AF.CSSGroupingRule : (si("CSSMediaRule") && (rF.CSSMediaRule = AF.CSSMediaRule), si("CSSConditionRule") && (rF.CSSConditionRule = AF.CSSConditionRule), si("CSSSupportsRule") && (rF.CSSSupportsRule = AF.CSSSupportsRule));
        const GF = {};
        return Object.entries(rF).forEach((FF => {
          let [cF, AF] = FF;
          GF[cF] = {
            insertRule: AF.prototype.insertRule,
            deleteRule: AF.prototype.deleteRule
          }, AF.prototype.insertRule = new Proxy(GF[cF].insertRule, {
            apply: nu(((FF, cF, AF) => {
              const [uF, iF] = AF, {
                id: bF,
                styleId: oF
              } = Fi(cF.parentStyleSheet, KF, sF.styleMirror);
              return (bF && -1 !== bF || oF && -1 !== oF) && IF({
                id: bF,
                styleId: oF,
                adds: [{
                  rule: uF,
                  index: [...vu(cF), iF || 0]
                }]
              }), FF.apply(cF, AF)
            }))
          }), AF.prototype.deleteRule = new Proxy(GF[cF].deleteRule, {
            apply: nu(((FF, cF, AF) => {
              const [uF] = AF, {
                id: iF,
                styleId: bF
              } = Fi(cF.parentStyleSheet, KF, sF.styleMirror);
              return (iF && -1 !== iF || bF && -1 !== bF) && IF({
                id: iF,
                styleId: bF,
                removes: [{
                  index: [...vu(cF), uF]
                }]
              }), FF.apply(cF, AF)
            }))
          })
        })), nu((() => {
          AF.CSSStyleSheet.prototype.insertRule = uF, AF.CSSStyleSheet.prototype.deleteRule = iF, bF && (AF.CSSStyleSheet.prototype.replace = bF), oF && (AF.CSSStyleSheet.prototype.replaceSync = oF), Object.entries(rF).forEach((FF => {
            let [cF, IF] = FF;
            IF.prototype.insertRule = GF[cF].insertRule, IF.prototype.deleteRule = GF[cF].deleteRule
          }))
        }))
      }(FF, {
        win: IF
      }), kF = ci(FF, FF.doc), QF = function(FF, cF) {
        let {
          styleDeclarationCb: IF,
          mirror: KF,
          ignoreCSSAttributes: sF,
          stylesheetManager: AF
        } = FF, {
          win: uF
        } = cF;
        const iF = uF.CSSStyleDeclaration.prototype.setProperty;
        uF.CSSStyleDeclaration.prototype.setProperty = new Proxy(iF, {
          apply: nu(((FF, cF, uF) => {
            var bF;
            const [oF, rF, GF] = uF;
            if (sF.has(oF)) return iF.apply(cF, [oF, rF, GF]);
            const {
              id: kF,
              styleId: QF
            } = Fi(null == (bF = cF.parentRule) ? void 0 : bF.parentStyleSheet, KF, AF.styleMirror);
            return (kF && -1 !== kF || QF && -1 !== QF) && IF({
              id: kF,
              styleId: QF,
              set: {
                property: oF,
                value: rF,
                priority: GF
              },
              index: vu(cF.parentRule)
            }), FF.apply(cF, uF)
          }))
        });
        const bF = uF.CSSStyleDeclaration.prototype.removeProperty;
        return uF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(bF, {
          apply: nu(((FF, cF, uF) => {
            var iF;
            const [oF] = uF;
            if (sF.has(oF)) return bF.apply(cF, [oF]);
            const {
              id: rF,
              styleId: GF
            } = Fi(null == (iF = cF.parentRule) ? void 0 : iF.parentStyleSheet, KF, AF.styleMirror);
            return (rF && -1 !== rF || GF && -1 !== GF) && IF({
              id: rF,
              styleId: GF,
              remove: {
                property: oF
              },
              index: vu(cF.parentRule)
            }), FF.apply(cF, uF)
          }))
        }), nu((() => {
          uF.CSSStyleDeclaration.prototype.setProperty = iF, uF.CSSStyleDeclaration.prototype.removeProperty = bF
        }))
      }(FF, {
        win: IF
      }), FF.collectFonts && (YF = function(FF) {
        let {
          fontCb: cF,
          doc: IF
        } = FF;
        const KF = IF.defaultView;
        if (!KF) return () => {};
        const sF = [],
          AF = new WeakMap,
          uF = KF.FontFace;
        KF.FontFace = function(FF, cF, IF) {
          const KF = new uF(FF, cF, IF);
          return AF.set(KF, {
            family: FF,
            buffer: "string" !== typeof cF,
            descriptors: IF,
            fontSource: "string" === typeof cF ? cF : JSON.stringify(Array.from(new Uint8Array(cF)))
          }), KF
        };
        const iF = WA(IF.fonts, "add", (function(FF) {
          return function(IF) {
            return setTimeout(nu((() => {
              const FF = AF.get(IF);
              FF && (cF(FF), AF.delete(IF))
            })), 0), FF.apply(this, [IF])
          }
        }));
        return sF.push((() => {
          KF.FontFace = uF
        })), sF.push(iF), nu((() => {
          sF.forEach((FF => FF()))
        }))
      }(FF)));
      const zF = function(FF) {
          const {
            doc: cF,
            mirror: IF,
            blockClass: KF,
            blockSelector: sF,
            selectionCb: AF
          } = FF;
          let uF = !0;
          const iF = nu((() => {
            const FF = cF.getSelection();
            if (!FF || uF && (null == FF ? void 0 : FF.isCollapsed)) return;
            uF = FF.isCollapsed || !1;
            const iF = [],
              bF = FF.rangeCount || 0;
            for (let cF = 0; cF < bF; cF++) {
              const AF = FF.getRangeAt(cF),
                {
                  startContainer: uF,
                  startOffset: bF,
                  endContainer: oF,
                  endOffset: rF
                } = AF;
              ou(uF, KF, sF, !0) || ou(oF, KF, sF, !0) || iF.push({
                start: IF.getId(uF),
                startOffset: bF,
                end: IF.getId(oF),
                endOffset: rF
              })
            }
            AF({
              xB: iF
            })
          }));
          return iF(), Fu("selectionchange", iF)
        }(FF),
        BF = function(FF) {
          let {
            doc: cF,
            customElementCb: IF
          } = FF;
          const KF = cF.defaultView;
          return KF && KF.customElements ? WA(KF.customElements, "define", (function(FF) {
            return function(cF, KF, sF) {
              try {
                IF({
                  define: {
                    name: cF
                  }
                })
              } catch (AF) {
                console.warn(`Custom element callback failed for ${cF}`)
              }
              return FF.apply(this, [cF, KF, sF])
            }
          })) : () => {}
        }(FF),
        JF = [];
      for (const SF of FF.plugins) JF.push(SF.observer(SF.callback, IF, SF.options));
      return nu((() => {
        Zu.forEach((FF => FF.reset())), null == KF || KF.disconnect(), sF(), AF(), uF(), iF(), bF(), oF(), rF(), GF(), kF(), QF(), YF(), zF(), BF(), JF.forEach((FF => FF()))
      }))
    }

    function Ki(FF) {
      return "undefined" !== typeof window[FF]
    }

    function si(FF) {
      return Boolean("undefined" !== typeof window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
    }
    class Ai {
      constructor(FF) {
        AF(this, "iframeIdToRemoteIdMap", new WeakMap), AF(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = FF
      }
      getId(FF, cF, IF, KF) {
        const sF = IF || this.getIdToRemoteIdMap(FF),
          AF = KF || this.getRemoteIdToIdMap(FF);
        let uF = sF.get(cF);
        return uF || (uF = this.generateIdFn(), sF.set(cF, uF), AF.set(uF, cF)), uF
      }
      getIds(FF, cF) {
        const IF = this.getIdToRemoteIdMap(FF),
          KF = this.getRemoteIdToIdMap(FF);
        return cF.map((cF => this.getId(FF, cF, IF, KF)))
      }
      getRemoteId(FF, cF, IF) {
        const KF = IF || this.getRemoteIdToIdMap(FF);
        if ("number" !== typeof cF) return cF;
        const sF = KF.get(cF);
        return sF || -1
      }
      getRemoteIds(FF, cF) {
        const IF = this.getRemoteIdToIdMap(FF);
        return cF.map((cF => this.getRemoteId(FF, cF, IF)))
      }
      reset(FF) {
        if (!FF) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(FF), this.iframeRemoteIdToIdMap.delete(FF)
      }
      getIdToRemoteIdMap(FF) {
        let cF = this.iframeIdToRemoteIdMap.get(FF);
        return cF || (cF = new Map, this.iframeIdToRemoteIdMap.set(FF, cF)), cF
      }
      getRemoteIdToIdMap(FF) {
        let cF = this.iframeRemoteIdToIdMap.get(FF);
        return cF || (cF = new Map, this.iframeRemoteIdToIdMap.set(FF, cF)), cF
      }
    }
    class ui {
      constructor(FF) {
        AF(this, "iframes", new WeakMap), AF(this, "crossOriginIframeMap", new WeakMap), AF(this, "crossOriginIframeMirror", new Ai(ZF)), AF(this, "crossOriginIframeStyleMirror"), AF(this, "crossOriginIframeRootIdMap", new WeakMap), AF(this, "mirror"), AF(this, "mutationCb"), AF(this, "wrappedEmit"), AF(this, "loadListener"), AF(this, "stylesheetManager"), AF(this, "recordCrossOriginIframes"), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Ai(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(FF) {
        this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
      }
      addLoadListener(FF) {
        this.loadListener = FF
      }
      attachIframe(FF, cF) {
        var IF, KF;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(FF),
            nextId: null,
            node: cF
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (IF = FF.contentWindow) || IF.addEventListener("message", this.handleMessage.bind(this))), null == (KF = this.loadListener) || KF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
      }
      handleMessage(FF) {
        const cF = FF;
        if ("rrweb" !== cF.data.type || cF.origin !== cF.data.origin) return;
        if (!FF.source) return;
        const IF = this.crossOriginIframeMap.get(FF.source);
        if (!IF) return;
        const KF = this.transformCrossOriginEvent(IF, cF.data.event);
        KF && this.wrappedEmit(KF, cF.data.isCheckout)
      }
      transformCrossOriginEvent(FF, cF) {
        var IF;
        switch (cF.type) {
          case xu.FullSnapshot: {
            this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(cF.data.node, FF);
            const IF = cF.data.node.id;
            return this.crossOriginIframeRootIdMap.set(FF, IF), this.patchRootIdOnNode(cF.data.node, IF), {
              timestamp: cF.timestamp,
              type: xu.IncrementalSnapshot,
              data: {
                source: au.Mutation,
                adds: [{
                  parentId: this.mirror.getId(FF),
                  nextId: null,
                  node: cF.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case xu.Meta:
          case xu.Load:
          case xu.DomContentLoaded:
            return !1;
          case xu.Plugin:
            return cF;
          case xu.Custom:
            return this.replaceIds(cF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), cF;
          case xu.IncrementalSnapshot:
            switch (cF.data.source) {
              case au.Mutation:
                return cF.data.adds.forEach((cF => {
                  this.replaceIds(cF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(cF.node, FF);
                  const IF = this.crossOriginIframeRootIdMap.get(FF);
                  IF && this.patchRootIdOnNode(cF.node, IF)
                })), cF.data.removes.forEach((cF => {
                  this.replaceIds(cF, FF, ["parentId", "id"])
                })), cF.data.attributes.forEach((cF => {
                  this.replaceIds(cF, FF, ["id"])
                })), cF.data.texts.forEach((cF => {
                  this.replaceIds(cF, FF, ["id"])
                })), cF;
              case au.Drag:
              case au.TouchMove:
              case au.MouseMove:
                return cF.data.positions.forEach((cF => {
                  this.replaceIds(cF, FF, ["id"])
                })), cF;
              case au.ViewportResize:
                return !1;
              case au.MediaInteraction:
              case au.MouseInteraction:
              case au.Scroll:
              case au.CanvasMutation:
              case au.Input:
                return this.replaceIds(cF.data, FF, ["id"]), cF;
              case au.StyleSheetRule:
              case au.StyleDeclaration:
                return this.replaceIds(cF.data, FF, ["id"]), this.replaceStyleIds(cF.data, FF, ["styleId"]), cF;
              case au.Font:
                return cF;
              case au.Selection:
                return cF.data.xB.forEach((cF => {
                  this.replaceIds(cF, FF, ["start", "end"])
                })), cF;
              case au.AdoptedStyleSheet:
                return this.replaceIds(cF.data, FF, ["id"]), this.replaceStyleIds(cF.data, FF, ["styleIds"]), null == (IF = cF.data.styles) || IF.forEach((cF => {
                  this.replaceStyleIds(cF, FF, ["styleId"])
                })), cF
            }
        }
        return !1
      }
      replace(FF, cF, IF, KF) {
        for (const sF of KF)(Array.isArray(cF[sF]) || "number" === typeof cF[sF]) && (Array.isArray(cF[sF]) ? cF[sF] = FF.getIds(IF, cF[sF]) : cF[sF] = FF.getId(IF, cF[sF]));
        return cF
      }
      replaceIds(FF, cF, IF) {
        return this.replace(this.crossOriginIframeMirror, FF, cF, IF)
      }
      replaceStyleIds(FF, cF, IF) {
        return this.replace(this.crossOriginIframeStyleMirror, FF, cF, IF)
      }
      replaceIdOnNode(FF, cF) {
        this.replaceIds(FF, cF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.replaceIdOnNode(FF, cF)
        }))
      }
      patchRootIdOnNode(FF, cF) {
        FF.type === yu.Document || FF.rootId || (FF.rootId = cF), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.patchRootIdOnNode(FF, cF)
        }))
      }
    }
    class ii {
      constructor(FF) {
        AF(this, "shadowDoms", new WeakSet), AF(this, "mutationCb"), AF(this, "scrollCb"), AF(this, "bypassOptions"), AF(this, "mirror"), AF(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(FF, cF) {
        if (!pF(FF)) return;
        if (this.shadowDoms.has(FF)) return;
        this.shadowDoms.add(FF);
        const [IF] = Nu({
          ...this.bypassOptions,
          doc: cF,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, FF);
        this.restoreHandlers.push((() => IF.disconnect())), this.restoreHandlers.push(Eu({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: FF,
          mirror: this.mirror
        })), setTimeout((() => {
          FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(vA.host(FF))), this.restoreHandlers.push(ci({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, FF))
        }), 0)
      }
      observeAttachShadow(FF) {
        FF.contentWindow && FF.contentDocument && this.patchAttachShadow(FF.contentWindow.Element, FF.contentDocument)
      }
      patchAttachShadow(FF, cF) {
        const IF = this;
        this.restoreHandlers.push(WA(FF.prototype, "attachShadow", (function(FF) {
          return function(KF) {
            const sF = FF.call(this, KF),
              AF = vA.shadowRoot(this);
            return AF && Cu(this) && IF.addShadowRoot(AF, cF), sF
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((FF => {
          try {
            FF()
          } catch (cF) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var bi = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", oi = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), ri = 0; ri < 64; ri++) oi[bi.charCodeAt(ri)] = ri;
    const Gi = new Map;
    const ki = (FF, cF, IF) => {
      if (!FF || !zi(FF, cF) && "object" !== typeof FF) return;
      const KF = function(FF, cF) {
        let IF = Gi.get(FF);
        return IF || (IF = new Map, Gi.set(FF, IF)), IF.has(cF) || IF.set(cF, []), IF.get(cF)
      }(IF, FF.constructor.name);
      let sF = KF.indexOf(FF);
      return -1 === sF && (sF = KF.length, KF.push(FF)), sF
    };

    function Qi(FF, cF, IF) {
      if (FF instanceof Array) return FF.map((FF => Qi(FF, cF, IF)));
      if (null === FF) return FF;
      if (FF instanceof Float32Array || FF instanceof Float64Array || FF instanceof Int32Array || FF instanceof Uint32Array || FF instanceof Uint8Array || FF instanceof Uint16Array || FF instanceof Int16Array || FF instanceof Int8Array || FF instanceof Uint8ClampedArray) {
        return {
          rr_type: FF.constructor.name,
          args: [Object.values(FF)]
        }
      }
      if (FF instanceof ArrayBuffer) {
        return {
          rr_type: FF.constructor.name,
          base64: function(FF) {
            var cF, IF = new Uint8Array(FF),
              KF = IF.length,
              sF = "";
            for (cF = 0; cF < KF; cF += 3) sF += bi[IF[cF] >> 2], sF += bi[(3 & IF[cF]) << 4 | IF[cF + 1] >> 4], sF += bi[(15 & IF[cF + 1]) << 2 | IF[cF + 2] >> 6], sF += bi[63 & IF[cF + 2]];
            return KF % 3 === 2 ? sF = sF.substring(0, sF.length - 1) + "=" : KF % 3 === 1 && (sF = sF.substring(0, sF.length - 2) + "=="), sF
          }(FF)
        }
      }
      if (FF instanceof DataView) {
        return {
          rr_type: FF.constructor.name,
          args: [Qi(FF.buffer, cF, IF), FF.byteOffset, FF.byteLength]
        }
      }
      if (FF instanceof HTMLImageElement) {
        const cF = FF.constructor.name,
          {
            src: IF
          } = FF;
        return {
          rr_type: cF,
          src: IF
        }
      }
      if (FF instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: FF.toDataURL()
        }
      }
      if (FF instanceof ImageData) {
        return {
          rr_type: FF.constructor.name,
          args: [Qi(FF.data, cF, IF), FF.width, FF.height]
        }
      }
      if (zi(FF, cF) || "object" === typeof FF) {
        return {
          rr_type: FF.constructor.name,
          index: ki(FF, cF, IF)
        }
      }
      return FF
    }
    const Yi = (FF, cF, IF) => FF.map((FF => Qi(FF, cF, IF))),
      zi = (FF, cF) => {
        const IF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" === typeof cF[FF]));
        return Boolean(IF.find((IF => FF instanceof cF[IF])))
      };

    function Bi(FF, cF, IF, KF) {
      const sF = [];
      try {
        const AF = WA(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
          return function(sF) {
            for (var AF = arguments.length, uF = new Array(AF > 1 ? AF - 1 : 0), iF = 1; iF < AF; iF++) uF[iF - 1] = arguments[iF];
            if (!ou(this, cF, IF, !0)) {
              const FF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(sF);
              if ("__context" in this || (this.__context = FF), KF && ["webgl", "webgl2"].includes(FF))
                if (uF[0] && "object" === typeof uF[0]) {
                  const FF = uF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else uF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return FF.apply(this, [sF, ...uF])
          }
        }));
        sF.push(AF)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        sF.forEach((FF => FF()))
      }
    }

    function Ji(FF, cF, IF, KF, sF, AF) {
      const uF = [],
        iF = Object.getOwnPropertyNames(FF);
      for (const bF of iF)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(bF)) try {
          if ("function" !== typeof FF[bF]) continue;
          const iF = WA(FF, bF, (function(FF) {
            return function() {
              for (var uF = arguments.length, iF = new Array(uF), oF = 0; oF < uF; oF++) iF[oF] = arguments[oF];
              const rF = FF.apply(this, iF);
              if (ki(rF, AF, this), "tagName" in this.canvas && !ou(this.canvas, KF, sF, !0)) {
                const FF = Yi(iF, AF, this),
                  KF = {
                    type: cF,
                    property: bF,
                    args: FF
                  };
                IF(this.canvas, KF)
              }
              return rF
            }
          }));
          uF.push(iF)
        } catch {
          const KF = su(FF, bF, {
            set(FF) {
              IF(this.canvas, {
                type: cF,
                property: bF,
                args: [FF],
                setter: !0
              })
            }
          });
          uF.push(KF)
        }
      return uF
    }
    const Si = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Vi = "undefined" !== typeof self && self.Blob && new Blob([Si], {
        type: "text/javascript;charset=utf-8"
      });

    function ti(FF) {
      let cF;
      try {
        if (cF = Vi && (self.URL || self.webkitURL).createObjectURL(Vi), !cF) throw "";
        const IF = new Worker(cF, {
          name: null == FF ? void 0 : FF.name
        });
        return IF.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(cF)
        })), IF
      } catch (IF) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Si), {
          name: null == FF ? void 0 : FF.name
        })
      } finally {
        cF && (self.URL || self.webkitURL).revokeObjectURL(cF)
      }
    }
    class Ri {
      constructor(FF) {
        AF(this, "pendingCanvasMutations", new Map), AF(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), AF(this, "mirror"), AF(this, "mutationCb"), AF(this, "resetObservers"), AF(this, "frozen", !1), AF(this, "locked", !1), AF(this, "processMutation", ((FF, cF) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(cF)
        }));
        const {
          sampling: cF = "all",
          win: IF,
          blockClass: KF,
          blockSelector: sF,
          recordCanvas: uF,
          dataURLOptions: iF
        } = FF;
        this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, uF && "all" === cF && this.initCanvasMutationObserver(IF, KF, sF), uF && "number" === typeof cF && this.initCanvasFPSObserver(cF, IF, KF, sF, {
          dataURLOptions: iF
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
      initCanvasFPSObserver(FF, cF, IF, KF, sF) {
        const AF = Bi(cF, IF, KF, !0),
          uF = new Map,
          iF = new ti;
        iF.onmessage = FF => {
          const {
            id: cF
          } = FF.data;
          if (uF.set(cF, !1), !("base64" in FF.data)) return;
          const {
            base64: IF,
            type: KF,
            width: sF,
            height: AF
          } = FF.data;
          this.mutationCb({
            id: cF,
            type: Tu["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, sF, AF]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: IF
                  }],
                  type: KF
                }]
              }, 0, 0]
            }]
          })
        };
        const bF = 1e3 / FF;
        let oF, rF = 0;
        const GF = FF => {
          rF && FF - rF < bF || (rF = FF, (() => {
            const FF = [];
            return cF.document.querySelectorAll("canvas").forEach((cF => {
              ou(cF, IF, KF, !0) || FF.push(cF)
            })), FF
          })().forEach((async FF => {
            var cF;
            const IF = this.mirror.getId(FF);
            if (uF.get(IF)) return;
            if (0 === FF.width || 0 === FF.height) return;
            if (uF.set(IF, !0), ["webgl", "webgl2"].includes(FF.__context)) {
              const IF = FF.getContext(FF.__context);
              !1 === (null == (cF = null == IF ? void 0 : IF.getContextAttributes()) ? void 0 : cF.preserveDrawingBuffer) && IF.clear(IF.COLOR_BUFFER_BIT)
            }
            const KF = await createImageBitmap(FF);
            iF.postMessage({
              id: IF,
              bitmap: KF,
              width: FF.width,
              height: FF.height,
              dataURLOptions: sF.dataURLOptions
            }, [KF])
          }))), oF = requestAnimationFrame(GF)
        };
        oF = requestAnimationFrame(GF), this.resetObservers = () => {
          AF(), cancelAnimationFrame(oF)
        }
      }
      initCanvasMutationObserver(FF, cF, IF) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const KF = Bi(FF, cF, IF, !1),
          sF = function(FF, cF, IF, KF) {
            const sF = [],
              AF = Object.getOwnPropertyNames(cF.CanvasRenderingContext2D.prototype);
            for (const uF of AF) try {
              if ("function" !== typeof cF.CanvasRenderingContext2D.prototype[uF]) continue;
              const AF = WA(cF.CanvasRenderingContext2D.prototype, uF, (function(sF) {
                return function() {
                  for (var AF = arguments.length, iF = new Array(AF), bF = 0; bF < AF; bF++) iF[bF] = arguments[bF];
                  return ou(this.canvas, IF, KF, !0) || setTimeout((() => {
                    const IF = Yi(iF, cF, this);
                    FF(this.canvas, {
                      type: Tu["2D"],
                      property: uF,
                      args: IF
                    })
                  }), 0), sF.apply(this, iF)
                }
              }));
              sF.push(AF)
            } catch {
              const IF = su(cF.CanvasRenderingContext2D.prototype, uF, {
                set(cF) {
                  FF(this.canvas, {
                    type: Tu["2D"],
                    property: uF,
                    args: [cF],
                    setter: !0
                  })
                }
              });
              sF.push(IF)
            }
            return () => {
              sF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, cF, IF),
          AF = function(FF, cF, IF, KF) {
            const sF = [];
            return "undefined" !== typeof cF.WebGLRenderingContext && sF.push(...Ji(cF.WebGLRenderingContext.prototype, Tu.WebGL, FF, IF, KF, cF)), "undefined" !== typeof cF.WebGL2RenderingContext && sF.push(...Ji(cF.WebGL2RenderingContext.prototype, Tu.WebGL2, FF, IF, KF, cF)), () => {
              sF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, cF, IF);
        this.resetObservers = () => {
          KF(), sF(), AF()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const FF = cF => {
          this.rafStamps.latestId = cF, requestAnimationFrame(FF)
        };
        requestAnimationFrame(FF)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((FF, cF) => {
          const IF = this.mirror.getId(cF);
          this.flushPendingCanvasMutationFor(cF, IF)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(FF, cF) {
        if (this.frozen || this.locked) return;
        const IF = this.pendingCanvasMutations.get(FF);
        if (!IF || -1 === cF) return;
        const KF = IF.map((FF => {
            const {
              type: cF,
              ...IF
            } = FF;
            return IF
          })),
          {
            type: sF
          } = IF[0];
        this.mutationCb({
          id: cF,
          type: sF,
          commands: KF
        }), this.pendingCanvasMutations.delete(FF)
      }
    }
    class fi {
      constructor(FF) {
        AF(this, "trackedLinkElements", new WeakSet), AF(this, "mutationCb"), AF(this, "adoptedStyleSheetCb"), AF(this, "styleMirror", new Mu), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb
      }
      attachLinkElement(FF, cF) {
        "_cssText" in cF.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: cF.id,
            attributes: cF.attributes
          }]
        }), this.trackLinkElement(FF)
      }
      trackLinkElement(FF) {
        this.trackedLinkElements.has(FF) || (this.trackedLinkElements.add(FF), this.trackStylesheetInLinkElement(FF))
      }
      adoptStyleSheets(FF, cF) {
        if (0 === FF.length) return;
        const IF = {
            id: cF,
            styleIds: []
          },
          KF = [];
        for (const sF of FF) {
          let FF;
          this.styleMirror.has(sF) ? FF = this.styleMirror.getId(sF) : (FF = this.styleMirror.add(sF), KF.push({
            styleId: FF,
            rules: Array.from(sF.rules || CSSRule, ((FF, cF) => ({
              rule: MF(FF, sF.href),
              index: cF
            })))
          })), IF.styleIds.push(FF)
        }
        KF.length > 0 && (IF.styles = KF), this.adoptedStyleSheetCb(IF)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(FF) {}
    }
    class Mi {
      constructor() {
        AF(this, "nodeMap", new WeakMap), AF(this, "active", !1)
      }
      inOtherBuffer(FF, cF) {
        const IF = this.nodeMap.get(FF);
        return IF && Array.from(IF).some((FF => FF !== cF))
      }
      add(FF, cF) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(cF))
      }
      destroy() {}
    }
    let ei, Di, Li, Ci = !1;
    try {
      if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
        const FF = document.createElement("iframe");
        document.body.appendChild(FF), Array.from = (null == (KF = FF.contentWindow) ? void 0 : KF.Array.from) || Array.from, document.body.removeChild(FF)
      }
    } catch (zb) {
      console.debug("Unable to override Array.from", zb)
    }
    const xi = DF();

    function ai() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: cF,
        checkoutEveryNms: IF,
        checkoutEveryNth: KF,
        blockClass: sF = "rr-block",
        blockSelector: AF = null,
        ignoreClass: uF = "rr-ignore",
        ignoreSelector: iF = null,
        maskTextClass: bF = "rr-mask",
        maskTextSelector: oF = null,
        inlineStylesheet: rF = !0,
        maskAllInputs: GF,
        maskInputOptions: kF,
        slimDOMOptions: QF,
        maskInputFn: YF,
        maskTextFn: zF,
        hooks: BF,
        packFn: JF,
        sampling: SF = {},
        dataURLOptions: VF = {},
        mousemoveWait: tF,
        recordDOM: RF = !0,
        recordCanvas: pF = !1,
        recordCrossOriginIframes: fF = !1,
        recordAfter: MF = ("DOMContentLoaded" === FF.recordAfter ? FF.recordAfter : "load"),
        userTriggeredOnInput: DF = !1,
        collectFonts: LF = !1,
        inlineImages: CF = !1,
        plugins: xF,
        keepIframeSrcFn: aF = () => !1,
        ignoreCSSAttributes: qF = new Set([]),
        errorHandler: PF
      } = FF;
      mu = PF;
      const TF = !fF || window.parent === window;
      let dF = !1;
      if (!TF) try {
        window.parent.document && (dF = !1)
      } catch (wF) {
        dF = !0
      }
      if (TF && !cF) throw new Error("emit function is required");
      if (!TF && !dF) return () => {};
      void 0 !== tF && void 0 === SF.mousemove && (SF.mousemove = tF), xi.reset();
      const XF = !0 === GF ? {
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
        } : void 0 !== kF ? kF : {
          password: !0
        },
        yF = ic(QF);
      let lF;
      Yu();
      let HF = 0;
      const OF = FF => {
        for (const cF of xF || []) cF.eventProcessor && (FF = cF.eventProcessor(FF));
        return JF && !dF && (FF = JF(FF)), FF
      };
      ei = (FF, sF) => {
        var AF;
        const uF = FF;
        if (uF.timestamp = gA(), !(null == (AF = Zu[0]) ? void 0 : AF.isFrozen()) || uF.type === xu.FullSnapshot || uF.type === xu.IncrementalSnapshot && uF.data.source === au.Mutation || Zu.forEach((FF => FF.unfreeze())), TF) null == cF || cF(OF(uF), sF);
        else if (dF) {
          const FF = {
            type: "rrweb",
            event: OF(uF),
            origin: window.location.origin,
            isCheckout: sF
          };
          window.parent.postMessage(FF, "*")
        }
        if (uF.type === xu.FullSnapshot) lF = uF, HF = 0;
        else if (uF.type === xu.IncrementalSnapshot) {
          if (uF.data.source === au.Mutation && uF.data.isAttachIframe) return;
          HF++;
          const FF = KF && HF >= KF,
            cF = IF && uF.timestamp - lF.timestamp > IF;
          (FF || cF) && Di(!0)
        }
      };
      const UF = FF => {
          ei({
            type: xu.IncrementalSnapshot,
            data: {
              source: au.Mutation,
              ...FF
            }
          })
        },
        hF = FF => ei({
          type: xu.IncrementalSnapshot,
          data: {
            source: au.Scroll,
            ...FF
          }
        }),
        mF = FF => ei({
          type: xu.IncrementalSnapshot,
          data: {
            source: au.CanvasMutation,
            ...FF
          }
        }),
        nF = new fi({
          mutationCb: UF,
          adoptedStyleSheetCb: FF => ei({
            type: xu.IncrementalSnapshot,
            data: {
              source: au.AdoptedStyleSheet,
              ...FF
            }
          })
        }),
        ZF = new ui({
          mirror: xi,
          mutationCb: UF,
          stylesheetManager: nF,
          recordCrossOriginIframes: fF,
          wrappedEmit: ei
        });
      for (const eF of xF || []) eF.getMirror && eF.getMirror({
        nodeMirror: xi,
        crossOriginIframeMirror: ZF.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: ZF.crossOriginIframeStyleMirror
      });
      const jF = new Mi;
      Li = new Ri({
        recordCanvas: pF,
        mutationCb: mF,
        win: window,
        blockClass: sF,
        blockSelector: AF,
        mirror: xi,
        sampling: SF.canvas,
        dataURLOptions: VF
      });
      const NF = new ii({
        mutationCb: UF,
        scrollCb: hF,
        bypassOptions: {
          blockClass: sF,
          blockSelector: AF,
          maskTextClass: bF,
          maskTextSelector: oF,
          inlineStylesheet: rF,
          maskInputOptions: XF,
          dataURLOptions: VF,
          maskTextFn: zF,
          maskInputFn: YF,
          recordCanvas: pF,
          inlineImages: CF,
          sampling: SF,
          slimDOMOptions: yF,
          iframeManager: ZF,
          stylesheetManager: nF,
          canvasManager: Li,
          keepIframeSrcFn: aF,
          processedNodeManager: jF
        },
        mirror: xi
      });
      Di = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!RF) return;
        ei({
          type: xu.Meta,
          data: {
            href: window.location.href,
            width: iu(),
            height: uu()
          }
        }, FF), nF.reset(), NF.init(), Zu.forEach((FF => FF.lock()));
        const cF = function(FF, cF) {
          const {
            mirror: IF = new eF,
            blockClass: KF = "rr-block",
            blockSelector: sF = null,
            maskTextClass: AF = "rr-mask",
            maskTextSelector: uF = null,
            inlineStylesheet: iF = !0,
            inlineImages: bF = !1,
            recordCanvas: oF = !1,
            maskAllInputs: rF = !1,
            maskTextFn: GF,
            maskInputFn: kF,
            slimDOM: QF = !1,
            dataURLOptions: YF,
            preserveWhiteSpace: zF,
            onSerialize: BF,
            onIframeLoad: JF,
            iframeLoadTimeout: SF,
            onStylesheetLoad: VF,
            stylesheetLoadTimeout: tF,
            keepIframeSrcFn: RF = () => !1
          } = cF;
          return bc(FF, {
            doc: FF,
            mirror: IF,
            blockClass: KF,
            blockSelector: sF,
            maskTextClass: AF,
            maskTextSelector: uF,
            skipChild: !1,
            inlineStylesheet: iF,
            maskInputOptions: !0 === rF ? {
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
            } : !1 === rF ? {
              password: !0
            } : rF,
            maskTextFn: GF,
            maskInputFn: kF,
            slimDOMOptions: ic(QF),
            dataURLOptions: YF,
            inlineImages: bF,
            recordCanvas: oF,
            preserveWhiteSpace: zF,
            onSerialize: BF,
            onIframeLoad: JF,
            iframeLoadTimeout: SF,
            onStylesheetLoad: VF,
            stylesheetLoadTimeout: tF,
            keepIframeSrcFn: RF,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: xi,
          blockClass: sF,
          blockSelector: AF,
          maskTextClass: bF,
          maskTextSelector: oF,
          inlineStylesheet: rF,
          maskAllInputs: XF,
          maskTextFn: zF,
          maskInputFn: YF,
          slimDOM: yF,
          dataURLOptions: VF,
          recordCanvas: pF,
          inlineImages: CF,
          onSerialize: FF => {
            Ju(FF, xi) && ZF.addIframe(FF), Su(FF, xi) && nF.trackLinkElement(FF), tu(FF) && NF.addShadowRoot(vA.shadowRoot(FF), document)
          },
          onIframeLoad: (FF, cF) => {
            ZF.attachIframe(FF, cF), NF.observeAttachShadow(FF)
          },
          onStylesheetLoad: (FF, cF) => {
            nF.attachLinkElement(FF, cF)
          },
          keepIframeSrcFn: aF
        });
        if (!cF) return console.warn("Failed to snapshot the document");
        ei({
          type: xu.FullSnapshot,
          data: {
            node: cF,
            initialOffset: Au(window)
          }
        }, FF), Zu.forEach((FF => FF.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && nF.adoptStyleSheets(document.adoptedStyleSheets, xi.getId(document))
      };
      try {
        const FF = [],
          cF = FF => {
            var cF;
            return nu(Ii)({
              mutationCb: UF,
              mousemoveCb: (FF, cF) => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: cF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.MouseInteraction,
                  ...FF
                }
              }),
              scrollCb: hF,
              viewportResizeCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.ViewportResize,
                  ...FF
                }
              }),
              inputCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.Input,
                  ...FF
                }
              }),
              mediaInteractionCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.MediaInteraction,
                  ...FF
                }
              }),
              styleSheetRuleCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.StyleSheetRule,
                  ...FF
                }
              }),
              styleDeclarationCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.StyleDeclaration,
                  ...FF
                }
              }),
              canvasMutationCb: mF,
              fontCb: FF => ei({
                type: xu.IncrementalSnapshot,
                data: {
                  source: au.Font,
                  ...FF
                }
              }),
              selectionCb: FF => {
                ei({
                  type: xu.IncrementalSnapshot,
                  data: {
                    source: au.Selection,
                    ...FF
                  }
                })
              },
              customElementCb: FF => {
                ei({
                  type: xu.IncrementalSnapshot,
                  data: {
                    source: au.CustomElement,
                    ...FF
                  }
                })
              },
              blockClass: sF,
              ignoreClass: uF,
              ignoreSelector: iF,
              maskTextClass: bF,
              maskTextSelector: oF,
              maskInputOptions: XF,
              inlineStylesheet: rF,
              sampling: SF,
              recordDOM: RF,
              recordCanvas: pF,
              inlineImages: CF,
              userTriggeredOnInput: DF,
              collectFonts: LF,
              doc: FF,
              maskInputFn: YF,
              maskTextFn: zF,
              keepIframeSrcFn: aF,
              blockSelector: AF,
              slimDOMOptions: yF,
              dataURLOptions: VF,
              mirror: xi,
              iframeManager: ZF,
              stylesheetManager: nF,
              shadowDomManager: NF,
              processedNodeManager: jF,
              canvasManager: Li,
              ignoreCSSAttributes: qF,
              plugins: (null == (cF = null == xF ? void 0 : xF.filter((FF => FF.observer))) ? void 0 : cF.map((FF => ({
                observer: FF.observer,
                options: FF.options,
                callback: cF => ei({
                  type: xu.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: cF
                  }
                })
              })))) || []
            }, BF)
          };
        ZF.addLoadListener((IF => {
          try {
            FF.push(cF(IF.contentDocument))
          } catch (KF) {
            console.warn(KF)
          }
        }));
        const IF = () => {
          Di(), FF.push(cF(document)), Ci = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? IF() : (FF.push(Fu("DOMContentLoaded", (() => {
          ei({
            type: xu.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === MF && IF()
        }))), FF.push(Fu("load", (() => {
          ei({
            type: xu.Load,
            data: {}
          }), "load" === MF && IF()
        }), window))), () => {
          FF.forEach((FF => {
            try {
              FF()
            } catch (cF) {
              String(cF).toLowerCase().includes("cross-origin") || console.warn(cF)
            }
          })), jF.destroy(), Ci = !1, mu = void 0
        }
      } catch (EF) {
        console.warn(EF)
      }
    }

    function qi() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in cF.documentElement.style && !0 !== FF.__forceSmoothScrollPolyfill__) return;
      const IF = FF.HTMLElement || FF.Element,
        KF = {
          scroll: FF.scroll || FF.scrollTo,
          scrollBy: FF.scrollBy,
          elementScroll: IF.prototype.scroll || iF,
          scrollIntoView: IF.prototype.scrollIntoView
        },
        sF = FF.performance && FF.performance.now ? FF.performance.now.bind(FF.performance) : Date.now;
      const AF = (uF = FF.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(uF) ? 1 : 0);
      var uF;

      function iF(FF, cF) {
        this.scrollLeft = FF, this.scrollTop = cF
      }

      function bF(FF) {
        if (null === FF || "object" !== typeof FF || void 0 === FF.behavior || "auto" === FF.behavior || "instant" === FF.behavior) return !0;
        if ("object" === typeof FF && "smooth" === FF.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + FF.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function oF(FF, cF) {
        return "Y" === cF ? FF.clientHeight + AF < FF.scrollHeight : "X" === cF ? FF.clientWidth + AF < FF.scrollWidth : void 0
      }

      function rF(cF, IF) {
        const KF = FF.getComputedStyle(cF, null)["overflow" + IF];
        return "auto" === KF || "scroll" === KF
      }

      function GF(FF) {
        const cF = oF(FF, "Y") && rF(FF, "Y"),
          IF = oF(FF, "X") && rF(FF, "X");
        return cF || IF
      }

      function kF(cF) {
        let IF, KF, AF, uF = (sF() - cF.startTime) / 468;
        var iF;
        uF = uF > 1 ? 1 : uF, iF = uF, IF = .5 * (1 - Math.cos(Math.PI * iF)), KF = cF.startX + (cF.x - cF.startX) * IF, AF = cF.startY + (cF.y - cF.startY) * IF, cF.method.call(cF.scrollable, KF, AF), KF === cF.x && AF === cF.y || FF.requestAnimationFrame(kF.bind(FF, cF))
      }

      function QF(IF, AF, uF) {
        let bF, oF, rF, GF;
        const QF = sF();
        IF === cF.body ? (bF = FF, oF = FF.scrollX || FF.pageXOffset, rF = FF.scrollY || FF.pageYOffset, GF = KF.scroll) : (bF = IF, oF = IF.scrollLeft, rF = IF.scrollTop, GF = iF), kF({
          scrollable: bF,
          method: GF,
          startTime: QF,
          startX: oF,
          startY: rF,
          x: AF,
          y: uF
        })
      }
      FF.scroll = FF.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== bF(arguments[0]) ? QF.call(FF, cF.body, void 0 !== arguments[0].left ? ~~arguments[0].left : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : FF.scrollY || FF.pageYOffset) : KF.scroll.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : FF.scrollY || FF.pageYOffset))
      }, FF.scrollBy = function() {
        void 0 !== arguments[0] && (bF(arguments[0]) ? KF.scrollBy.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : QF.call(FF, cF.body, ~~arguments[0].left + (FF.scrollX || FF.pageXOffset), ~~arguments[0].top + (FF.scrollY || FF.pageYOffset)))
      }, IF.prototype.scroll = IF.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === bF(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void KF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const FF = arguments[0].left,
          cF = arguments[0].top;
        QF.call(this, this, "undefined" === typeof FF ? this.scrollLeft : ~~FF, "undefined" === typeof cF ? this.scrollTop : ~~cF)
      }, IF.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== bF(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : KF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, IF.prototype.scrollIntoView = function() {
        if (!0 === bF(arguments[0])) return void KF.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const IF = function(FF) {
            for (; FF !== cF.body && !1 === GF(FF);) FF = FF.parentNode || FF.host;
            return FF
          }(this),
          sF = IF.getBoundingClientRect(),
          AF = this.getBoundingClientRect();
        IF !== cF.body ? (QF.call(this, IF, IF.scrollLeft + AF.left - sF.left, IF.scrollTop + AF.top - sF.top), "fixed" !== FF.getComputedStyle(IF).position && FF.scrollBy({
          left: sF.left,
          top: sF.top,
          behavior: "smooth"
        })) : FF.scrollBy({
          left: AF.left,
          top: AF.top,
          behavior: "smooth"
        })
      }
    }
    ai.addCustomEvent = (FF, cF) => {
      if (!Ci) throw new Error("please add custom event after start recording");
      ei({
        type: xu.Custom,
        data: {
          tag: FF,
          payload: cF
        }
      })
    }, ai.freezePage = () => {
      Zu.forEach((FF => FF.freeze()))
    }, ai.takeFullSnapshot = FF => {
      if (!Ci) throw new Error("please take full snapshot after start recording");
      Di(FF)
    }, ai.mirror = xi;
    class Pi {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          cF = arguments.length > 1 ? arguments[1] : void 0;
        AF(this, "timeOffset", 0), AF(this, "speed"), AF(this, "actions"), AF(this, "raf", null), AF(this, "lastTimestamp"), this.actions = FF, this.speed = cF.speed
      }
      addAction(FF) {
        const cF = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= FF.delay) this.actions.push(FF);
        else {
          const cF = this.findActionIndex(FF);
          this.actions.splice(cF, 0, FF)
        }
        cF && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const FF = performance.now();
        for (this.timeOffset += (FF - this.lastTimestamp) * this.speed, this.lastTimestamp = FF; this.actions.length;) {
          const FF = this.actions[0];
          if (!(this.timeOffset >= FF.delay)) break;
          this.actions.shift(), FF.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(FF) {
        this.speed = FF
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(FF) {
        let cF = 0,
          IF = this.actions.length - 1;
        for (; cF <= IF;) {
          const KF = Math.floor((cF + IF) / 2);
          if (this.actions[KF].delay < FF.delay) cF = KF + 1;
          else {
            if (!(this.actions[KF].delay > FF.delay)) return KF + 1;
            IF = KF - 1
          }
        }
        return cF
      }
    }

    function Ti(FF, cF) {
      if (FF.type === xu.IncrementalSnapshot && FF.data.source === au.MouseMove && FF.data.positions && FF.data.positions.length) {
        const IF = FF.data.positions[0].timeOffset,
          KF = FF.timestamp + IF;
        return FF.delay = KF - cF, KF - cF
      }
      return FF.delay = FF.timestamp - cF, FF.delay
    }

    function di(FF, cF) {
      var IF = "function" == typeof Symbol && FF[Symbol.iterator];
      if (!IF) return FF;
      var KF, sF, AF = IF.call(FF),
        uF = [];
      try {
        for (;
          (void 0 === cF || cF-- > 0) && !(KF = AF.next()).done;) uF.push(KF.value)
      } catch (iF) {
        sF = {
          error: iF
        }
      } finally {
        try {
          KF && !KF.done && (IF = AF.return) && IF.call(AF)
        } finally {
          if (sF) throw sF.error
        }
      }
      return uF
    }
    var Xi, yi;
    (yi = Xi || (Xi = {}))[yi.NotStarted = 0] = "NotStarted", yi[yi.Running = 1] = "Running", yi[yi.Stopped = 2] = "Stopped";
    var li = {
      type: "xstate.init"
    };

    function Hi(FF) {
      return void 0 === FF ? [] : [].concat(FF)
    }

    function Oi(FF) {
      return {
        type: "xstate.assign",
        assignment: FF
      }
    }

    function Ui(FF, cF) {
      return "string" == typeof(FF = "string" == typeof FF && cF && cF[FF] ? cF[FF] : FF) ? {
        type: FF
      } : "function" == typeof FF ? {
        type: FF.name,
        exec: FF
      } : FF
    }

    function mi(FF) {
      return function(cF) {
        return FF === cF
      }
    }

    function ni(FF) {
      return "string" == typeof FF ? {
        type: FF
      } : FF
    }

    function Zi(FF, cF) {
      return {
        value: FF,
        context: cF,
        actions: [],
        changed: !1,
        matches: mi(FF)
      }
    }

    function ji(FF, cF, IF) {
      var KF = cF,
        sF = !1;
      return [FF.filter((function(FF) {
        if ("xstate.assign" === FF.type) {
          sF = !0;
          var cF = Object.assign({}, KF);
          return "function" == typeof FF.assignment ? cF = FF.assignment(KF, IF) : Object.keys(FF.assignment).forEach((function(sF) {
            cF[sF] = "function" == typeof FF.assignment[sF] ? FF.assignment[sF](KF, IF) : FF.assignment[sF]
          })), KF = cF, !1
        }
        return !0
      })), KF, sF]
    }

    function Ni(FF, cF) {
      void 0 === cF && (cF = {});
      var IF = di(ji(Hi(FF.states[FF.initial].entry).map((function(FF) {
          return Ui(FF, cF.actions)
        })), FF.context, li), 2),
        KF = IF[0],
        sF = IF[1],
        AF = {
          config: FF,
          _options: cF,
          initialState: {
            value: FF.initial,
            actions: KF,
            context: sF,
            matches: mi(FF.initial)
          },
          transition: function(cF, IF) {
            var KF, sF, uF = "string" == typeof cF ? {
                value: cF,
                context: FF.context
              } : cF,
              iF = uF.value,
              bF = uF.context,
              oF = ni(IF),
              rF = FF.states[iF];
            if (rF.on) {
              var GF = Hi(rF.on[oF.type]);
              try {
                for (var kF = function(FF) {
                    var cF = "function" == typeof Symbol && Symbol.iterator,
                      IF = cF && FF[cF],
                      KF = 0;
                    if (IF) return IF.call(FF);
                    if (FF && "number" == typeof FF.length) return {
                      next: function() {
                        return FF && KF >= FF.length && (FF = void 0), {
                          value: FF && FF[KF++],
                          done: !FF
                        }
                      }
                    };
                    throw new TypeError(cF ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(GF), QF = kF.next(); !QF.done; QF = kF.next()) {
                  var YF = QF.value;
                  if (void 0 === YF) return Zi(iF, bF);
                  var zF = "string" == typeof YF ? {
                      target: YF
                    } : YF,
                    BF = zF.target,
                    JF = zF.actions,
                    SF = void 0 === JF ? [] : JF,
                    VF = zF.cond,
                    tF = void 0 === VF ? function() {
                      return !0
                    } : VF,
                    RF = void 0 === BF,
                    pF = null != BF ? BF : iF,
                    fF = FF.states[pF];
                  if (tF(bF, oF)) {
                    var MF = di(ji((RF ? Hi(SF) : [].concat(rF.exit, SF, fF.entry).filter((function(FF) {
                        return FF
                      }))).map((function(FF) {
                        return Ui(FF, AF._options.actions)
                      })), bF, oF), 3),
                      eF = MF[0],
                      DF = MF[1],
                      LF = MF[2],
                      CF = null != BF ? BF : iF;
                    return {
                      value: CF,
                      context: DF,
                      actions: eF,
                      changed: BF !== iF || eF.length > 0 || LF,
                      matches: mi(CF)
                    }
                  }
                }
              } catch (yi) {
                KF = {
                  error: yi
                }
              } finally {
                try {
                  QF && !QF.done && (sF = kF.return) && sF.call(kF)
                } finally {
                  if (KF) throw KF.error
                }
              }
            }
            return Zi(iF, bF)
          }
        };
      return AF
    }
    var wi = function(FF, cF) {
      return FF.actions.forEach((function(IF) {
        var KF = IF.exec;
        return KF && KF(FF.context, cF)
      }))
    };

    function Ei(FF) {
      var cF = FF.initialState,
        IF = Xi.NotStarted,
        KF = new Set,
        sF = {
          _machine: FF,
          send: function(sF) {
            IF === Xi.Running && (cF = FF.transition(cF, sF), wi(cF, ni(sF)), KF.forEach((function(FF) {
              return FF(cF)
            })))
          },
          subscribe: function(FF) {
            return KF.add(FF), FF(cF), {
              unsubscribe: function() {
                return KF.delete(FF)
              }
            }
          },
          start: function(KF) {
            if (KF) {
              var AF = "object" == typeof KF ? KF : {
                context: FF.config.context,
                value: KF
              };
              cF = {
                value: AF.value,
                actions: [],
                context: AF.context,
                matches: mi(AF.value)
              }
            }
            return IF = Xi.Running, wi(cF, li), sF
          },
          stop: function() {
            return IF = Xi.Stopped, KF.clear(), sF
          },
          get state() {
            return cF
          },
          get status() {
            return IF
          }
        };
      return sF
    }

    function gi(FF, cF) {
      let {
        getCastFn: IF,
        applyEventsSynchronously: KF,
        emitter: sF
      } = cF;
      return Ei(Ni({
        id: "player",
        context: FF,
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
          castEvent: Oi({
            lastPlayedEvent: (FF, cF) => "CAST_EVENT" === cF.type ? cF.payload.event : FF.lastPlayedEvent
          }),
          recordTimeOffset: Oi(((FF, cF) => {
            let IF = FF.timeOffset;
            return "payload" in cF && "timeOffset" in cF.payload && (IF = cF.payload.timeOffset), {
              ...FF,
              timeOffset: IF,
              baselineTime: FF.events[0].timestamp + IF
            }
          })),
          play(FF) {
            var cF;
            const {
              timer: AF,
              events: uF,
              baselineTime: iF,
              lastPlayedEvent: bF
            } = FF;
            AF.clear();
            for (const IF of uF) Ti(IF, iF);
            const oF = function(FF, cF) {
              for (let IF = FF.length - 1; IF >= 0; IF--) {
                const KF = FF[IF];
                if (KF.type === xu.Meta && KF.timestamp <= cF) return FF.slice(IF)
              }
              return FF
            }(uF, iF);
            let rF = null == bF ? void 0 : bF.timestamp;
            (null == bF ? void 0 : bF.type) === xu.IncrementalSnapshot && bF.data.source === au.MouseMove && (rF = bF.timestamp + (null == (cF = bF.data.positions[0]) ? void 0 : cF.timeOffset)), iF < (rF || 0) && sF.emit(Xu.PlayBack);
            const GF = new Array;
            for (const KF of oF)
              if (!(rF && rF < iF && (KF.timestamp <= rF || KF === bF)))
                if (KF.timestamp < iF) GF.push(KF);
                else {
                  const FF = IF(KF, !1);
                  AF.addAction({
                    doAction: () => {
                      FF()
                    },
                    delay: KF.delay
                  })
                } KF(GF), sF.emit(Xu.Flush), AF.start()
          },
          pause(FF) {
            FF.timer.clear()
          },
          resetLastPlayedEvent: Oi((FF => ({
            ...FF,
            lastPlayedEvent: null
          }))),
          startLive: Oi({
            baselineTime: (FF, cF) => (FF.timer.start(), "TO_LIVE" === cF.type && cF.payload.baselineTime ? cF.payload.baselineTime : Date.now())
          }),
          addEvent: Oi(((FF, cF) => {
            const {
              baselineTime: KF,
              timer: sF,
              events: AF
            } = FF;
            if ("ADD_EVENT" === cF.type) {
              const {
                event: FF
              } = cF.payload;
              Ti(FF, KF);
              let uF = AF.length - 1;
              if (!AF[uF] || AF[uF].timestamp <= FF.timestamp) AF.push(FF);
              else {
                let cF = -1,
                  IF = 0;
                for (; IF <= uF;) {
                  const cF = Math.floor((IF + uF) / 2);
                  AF[cF].timestamp <= FF.timestamp ? IF = cF + 1 : uF = cF - 1
                } - 1 === cF && (cF = IF), AF.splice(cF, 0, FF)
              }
              const iF = FF.timestamp < KF,
                bF = IF(FF, iF);
              iF ? bF() : sF.isActive() && sF.addAction({
                doAction: () => {
                  bF()
                },
                delay: FF.delay
              })
            }
            return {
              ...FF,
              events: AF
            }
          }))
        }
      }))
    }
    const Wi = new Map;

    function vi(FF, cF) {
      let IF = Wi.get(FF);
      return IF || (IF = new Map, Wi.set(FF, IF)), IF.has(cF) || IF.set(cF, []), IF.get(cF)
    }

    function Fb(FF, cF, IF) {
      return async KF => {
        if (KF && "object" === typeof KF && "rr_type" in KF) {
          if (IF && (IF.isUnchanged = !1), "ImageBitmap" === KF.rr_type && "args" in KF) {
            const sF = await Fb(FF, cF, IF)(KF.args);
            return await createImageBitmap.apply(null, sF)
          }
          if ("index" in KF) {
            if (IF || null === cF) return KF;
            const {
              rr_type: FF,
              index: sF
            } = KF;
            return vi(cF, FF)[sF]
          }
          if ("args" in KF) {
            const {
              rr_type: sF,
              args: AF
            } = KF;
            return new(0, window[sF])(...await Promise.all(AF.map(Fb(FF, cF, IF))))
          }
          if ("base64" in KF) return function(FF) {
            var cF, IF, KF, sF, AF, uF = .75 * FF.length,
              iF = FF.length,
              bF = 0;
            "=" === FF[FF.length - 1] && (uF--, "=" === FF[FF.length - 2] && uF--);
            var oF = new ArrayBuffer(uF),
              rF = new Uint8Array(oF);
            for (cF = 0; cF < iF; cF += 4) IF = oi[FF.charCodeAt(cF)], KF = oi[FF.charCodeAt(cF + 1)], sF = oi[FF.charCodeAt(cF + 2)], AF = oi[FF.charCodeAt(cF + 3)], rF[bF++] = IF << 2 | KF >> 4, rF[bF++] = (15 & KF) << 4 | sF >> 2, rF[bF++] = (3 & sF) << 6 | 63 & AF;
            return oF
          }(KF.base64);
          if ("src" in KF) {
            const cF = FF.get(KF.src);
            if (cF) return cF;
            {
              const cF = new Image;
              return cF.src = KF.src, FF.set(KF.src, cF), cF
            }
          }
          if ("data" in KF && "Blob" === KF.rr_type) {
            const sF = await Promise.all(KF.data.map(Fb(FF, cF, IF)));
            return new Blob(sF, {
              type: KF.type
            })
          }
        } else if (Array.isArray(KF)) {
          return await Promise.all(KF.map(Fb(FF, cF, IF)))
        }
        return KF
      }
    }
    const cb = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Ib(FF) {
      let {
        mutation: cF,
        target: IF,
        type: KF,
        imageMap: sF,
        errorHandler: AF
      } = FF;
      try {
        const FF = function(FF, cF) {
          try {
            return cF === Tu.WebGL ? FF.getContext("webgl") || FF.getContext("experimental-webgl") : FF.getContext("webgl2")
          } catch (IF) {
            return null
          }
        }(IF, KF);
        if (!FF) return;
        if (cF.setter) return void(FF[cF.property] = cF.args[0]);
        const AF = FF[cF.property],
          uF = await Promise.all(cF.args.map(Fb(sF, FF)));
        ! function(FF, cF) {
          if (!(null == cF ? void 0 : cF.constructor)) return;
          const {
            name: IF
          } = cF.constructor;
          if (!cb.includes(IF)) return;
          const KF = vi(FF, IF);
          KF.includes(cF) || KF.push(cF)
        }(FF, AF.apply(FF, uF))
      } catch (uF) {
        AF(cF, uF)
      }
    }
    async function Kb(FF) {
      let {
        event: cF,
        mutation: IF,
        target: KF,
        imageMap: sF,
        canvasEventMap: AF,
        errorHandler: uF
      } = FF;
      try {
        const FF = AF.get(cF) || IF,
          iF = "commands" in FF ? FF.commands : [FF];
        if ([Tu.WebGL, Tu.WebGL2].includes(IF.type)) {
          for (let FF = 0; FF < iF.length; FF++) {
            const cF = iF[FF];
            await Ib({
              mutation: cF,
              type: IF.type,
              target: KF,
              imageMap: sF,
              errorHandler: uF
            })
          }
          return
        }
        await async function(FF) {
          let {
            event: cF,
            mutations: IF,
            target: KF,
            imageMap: sF,
            errorHandler: AF
          } = FF;
          const uF = KF.getContext("2d");
          if (!uF) return void AF(IF[0], new Error("Canvas context is null"));
          const iF = IF.map((async FF => Promise.all(FF.args.map(Fb(sF, uF)))));
          (await Promise.all(iF)).forEach(((FF, KF) => {
            const iF = IF[KF];
            try {
              if (iF.setter) return void(uF[iF.property] = iF.args[0]);
              const IF = uF[iF.property];
              "drawImage" === iF.property && "string" === typeof iF.args[0] ? (sF.get(cF), IF.apply(uF, iF.args)) : IF.apply(uF, FF)
            } catch (bF) {
              AF(iF, bF)
            }
          }))
        }({
          event: cF,
          mutations: iF,
          target: KF,
          imageMap: sF,
          errorHandler: uF
        })
      } catch (iF) {
        uF(IF, iF)
      }
    }
    class sb {
      constructor(FF) {
        AF(this, "mediaMap", new Map), AF(this, "warn"), AF(this, "service"), AF(this, "speedService"), AF(this, "emitter"), AF(this, "getCurrentTime"), AF(this, "metadataCallbackMap", new Map), this.warn = FF.warn, this.service = FF.service, this.speedService = FF.speedService, this.emitter = FF.emitter, this.getCurrentTime = FF.getCurrentTime, this.emitter.on(Xu.Start, this.start.bind(this)), this.emitter.on(Xu.SkipStart, this.start.bind(this)), this.emitter.on(Xu.Pause, this.pause.bind(this)), this.emitter.on(Xu.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((cF, IF) => {
          this.syncTargetWithState(IF), FF.pause && IF.pause()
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
      seekTo(FF) {
        let {
          time: cF,
          target: IF,
          mediaState: KF
        } = FF;
        if (KF.isPlaying) {
          const FF = (cF - KF.lastInteractionTimeOffset) / 1e3 * KF.playbackRate,
            sF = "duration" in IF && IF.duration;
          if (Number.isNaN(sF)) return void this.waitForMetadata(IF);
          let AF = KF.currentTimeAtLastInteraction + FF;
          IF.loop && !1 !== sF && (AF %= sF), IF.currentTime = AF
        } else IF.pause(), IF.currentTime = KF.currentTimeAtLastInteraction
      }
      waitForMetadata(FF) {
        if (this.metadataCallbackMap.has(FF)) return;
        if (!("addEventListener" in FF)) return;
        const cF = () => {
          this.metadataCallbackMap.delete(FF);
          const cF = this.mediaMap.get(FF);
          cF && this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: cF
          })
        };
        this.metadataCallbackMap.set(FF, cF), FF.addEventListener("loadedmetadata", cF, {
          once: !0
        })
      }
      getMediaStateFromMutation(FF) {
        let {
          target: cF,
          timeOffset: IF,
          mutation: KF
        } = FF;
        const sF = this.mediaMap.get(cF),
          {
            type: AF,
            playbackRate: uF,
            currentTime: iF,
            muted: bF,
            volume: oF,
            loop: rF
          } = KF;
        return {
          isPlaying: AF === du.Play || AF !== du.Pause && ((null == sF ? void 0 : sF.isPlaying) || null !== cF.getAttribute("autoplay")),
          currentTimeAtLastInteraction: iF ?? (null == sF ? void 0 : sF.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: IF,
          playbackRate: uF ?? (null == sF ? void 0 : sF.playbackRate) ?? 1,
          volume: oF ?? (null == sF ? void 0 : sF.volume) ?? 1,
          muted: bF ?? (null == sF ? void 0 : sF.muted) ?? null === cF.getAttribute("muted"),
          loop: rF ?? (null == sF ? void 0 : sF.loop) ?? null === cF.getAttribute("loop")
        }
      }
      syncTargetWithState(FF) {
        const cF = this.mediaMap.get(FF);
        if (!cF) return;
        const {
          muted: IF,
          loop: KF,
          volume: sF,
          isPlaying: AF
        } = cF, uF = this.service.state.matches("paused"), iF = cF.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: cF
          }), FF.volume !== sF && (FF.volume = sF), FF.muted = IF, FF.loop = KF, FF.playbackRate !== iF && (FF.playbackRate = iF), AF && !uF ? FF.play() : FF.pause()
        } catch (bF) {
          this.warn(`Failed to replay media interactions: ${bF.message||bF}`)
        }
      }
      addMediaElements(FF, cF, IF) {
        if (!["AUDIO", "VIDEO"].includes(FF.nodeName)) return;
        const KF = FF,
          sF = IF.getMeta(KF);
        if (!sF || !("attributes" in sF)) return;
        const AF = this.service.state.matches("paused"),
          uF = sF.attributes;
        let iF = !1;
        iF = uF.rr_mediaState ? "played" === uF.rr_mediaState : null !== KF.getAttribute("autoplay"), iF && AF && KF.pause();
        let bF = 1;
        "number" === typeof uF.rr_mediaPlaybackRate && (bF = uF.rr_mediaPlaybackRate);
        let oF = !1;
        oF = "boolean" === typeof uF.rr_mediaMuted ? uF.rr_mediaMuted : null !== KF.getAttribute("muted");
        let rF = !1;
        rF = "boolean" === typeof uF.rr_mediaLoop ? uF.rr_mediaLoop : null !== KF.getAttribute("loop");
        let GF = 1;
        "number" === typeof uF.rr_mediaVolume && (GF = uF.rr_mediaVolume);
        let kF = 0;
        "number" === typeof uF.rr_mediaCurrentTime && (kF = uF.rr_mediaCurrentTime), this.mediaMap.set(KF, {
          isPlaying: iF,
          currentTimeAtLastInteraction: kF,
          lastInteractionTimeOffset: cF,
          playbackRate: bF,
          volume: GF,
          muted: oF,
          loop: rF
        }), this.syncTargetWithState(KF)
      }
      mediaMutation(FF) {
        let {
          target: cF,
          timeOffset: IF,
          mutation: KF
        } = FF;
        this.mediaMap.set(cF, this.getMediaStateFromMutation({
          target: cF,
          timeOffset: IF,
          mutation: KF
        })), this.syncTargetWithState(cF)
      }
      isSupportedMediaElement(FF) {
        return ["AUDIO", "VIDEO"].includes(FF.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ab(FF, cF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof IA) return;
      const IF = FF,
        KF = IF.open,
        sF = KF && IF.matches("dialog:modal"),
        AF = IF.getAttribute("rr_open_mode"),
        uF = "string" === typeof(null == cF ? void 0 : cF.attributes.open) || "string" === typeof IF.getAttribute("open"),
        iF = "modal" === AF;
      KF && !(sF && "non-modal" === AF || !sF && iF) || (IF.isConnected ? (KF && IF.close(), uF && (iF ? IF.showModal() : IF.show())) : console.warn("dialog is not attached to the dom", IF))
    }

    function ub(FF, cF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof IA) return;
      const IF = FF;
      IF.isConnected ? null === cF.attributes.open && (IF.removeAttribute("open"), IF.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", IF)
    }
    const ib = function(FF) {
        return {
          all: FF = FF || new Map,
          on: function(cF, IF) {
            var KF = FF.get(cF);
            KF ? KF.push(IF) : FF.set(cF, [IF])
          },
          off: function(cF, IF) {
            var KF = FF.get(cF);
            KF && (IF ? KF.splice(KF.indexOf(IF) >>> 0, 1) : FF.set(cF, []))
          },
          emit: function(cF, IF) {
            var KF = FF.get(cF);
            KF && KF.slice().map((function(FF) {
              FF(IF)
            })), (KF = FF.get("*")) && KF.slice().map((function(FF) {
              FF(cF, IF)
            }))
          }
        }
      },
      bb = "[replayer]",
      ob = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function rb(FF) {
      return FF.type == xu.IncrementalSnapshot && (FF.data.source == au.TouchMove || FF.data.source == au.MouseInteraction && FF.data.type == qu.TouchStart)
    }
    class Gb {
      constructor(FF, cF) {
        var IF = this;
        if (AF(this, "wrapper"), AF(this, "iframe"), AF(this, "UNSAFE_replayCanvas", !1), AF(this, "service"), AF(this, "speedService"), AF(this, "config"), AF(this, "usingVirtualDom", !1), AF(this, "virtualDom", new MA), AF(this, "mouse"), AF(this, "mouseTail", null), AF(this, "tailPositions", []), AF(this, "emitter", ib()), AF(this, "nextUserInteractionEvent"), AF(this, "legacy_missingNodeRetryMap", {}), AF(this, "cache", gI()), AF(this, "imageMap", new Map), AF(this, "canvasEventMap", new Map), AF(this, "mirror", DF()), AF(this, "styleMirror", new Mu), AF(this, "mediaManager"), AF(this, "firstFullSnapshot", null), AF(this, "newDocumentQueue", []), AF(this, "mousePos", null), AF(this, "touchActive", null), AF(this, "lastMouseDownEvent", null), AF(this, "lastHoveredRootNode"), AF(this, "lastSelectionData", null), AF(this, "constructedStyleMutations", []), AF(this, "adoptedStyleSheets", []), AF(this, "handleResize", (FF => {
            this.iframe.style.display = "inherit";
            for (const cF of [this.mouseTail, this.iframe]) cF && (cF.setAttribute("width", String(FF.width)), cF.setAttribute("height", String(FF.height)))
          })), AF(this, "applyEventsSynchronously", (FF => {
            for (const cF of FF) {
              switch (cF.type) {
                case xu.DomContentLoaded:
                case xu.Load:
                  continue;
                case xu.FullSnapshot:
                case xu.Meta:
                case xu.Plugin:
                case xu.IncrementalSnapshot:
              }
              this.getCastFn(cF, !0)()
            }
          })), AF(this, "getCastFn", (function(FF) {
            let cF, KF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (FF.type) {
              case xu.DomContentLoaded:
              case xu.Load:
                break;
              case xu.Custom:
                cF = () => {
                  IF.emitter.emit(Xu.CustomEvent, FF)
                };
                break;
              case xu.Meta:
                cF = () => IF.emitter.emit(Xu.Resize, {
                  width: FF.data.width,
                  height: FF.data.height
                });
                break;
              case xu.FullSnapshot:
                cF = () => {
                  var cF;
                  if (IF.firstFullSnapshot) {
                    if (IF.firstFullSnapshot === FF) return void(IF.firstFullSnapshot = !0)
                  } else IF.firstFullSnapshot = !0;
                  IF.mediaManager.reset(), IF.styleMirror.reset(), IF.rebuildFullSnapshot(FF, KF), null == (cF = IF.iframe.contentWindow) || cF.scrollTo(FF.data.initialOffset)
                };
                break;
              case xu.IncrementalSnapshot:
                cF = () => {
                  if (IF.applyIncremental(FF, KF), !KF && (FF === IF.nextUserInteractionEvent && (IF.nextUserInteractionEvent = null, IF.backToNormal()), IF.config.skipInactive && !IF.nextUserInteractionEvent)) {
                    for (const cF of IF.service.state.context.events)
                      if (!(cF.timestamp <= FF.timestamp) && IF.isUserInteraction(cF)) {
                        cF.delay - FF.delay > IF.config.inactivePeriodThreshold * IF.speedService.state.context.timer.speed && (IF.nextUserInteractionEvent = cF);
                        break
                      } if (IF.nextUserInteractionEvent) {
                      const cF = IF.nextUserInteractionEvent.delay - FF.delay,
                        KF = {
                          speed: Math.min(Math.round(cF / 5e3), IF.config.maxSpeed)
                        };
                      IF.speedService.send({
                        type: "FAST_FORWARD",
                        payload: KF
                      }), IF.emitter.emit(Xu.SkipStart, KF)
                    }
                  }
                }
            }
            return () => {
              cF && cF();
              for (const cF of IF.config.plugins || []) cF.handler && cF.handler(FF, KF, {
                replayer: IF
              });
              IF.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: FF
                }
              });
              const sF = IF.service.state.context.events.length - 1;
              if (!IF.config.liveMode && FF === IF.service.state.context.events[sF]) {
                const cF = () => {
                  sF < IF.service.state.context.events.length - 1 || (IF.backToNormal(), IF.service.send("END"), IF.emitter.emit(Xu.Finish))
                };
                let KF = 50;
                FF.type === xu.IncrementalSnapshot && FF.data.source === au.MouseMove && FF.data.positions.length && (KF += Math.max(0, -FF.data.positions[0].timeOffset)), setTimeout(cF, KF)
              }
              IF.emitter.emit(Xu.EventCast, FF)
            }
          })), !(null == cF ? void 0 : cF.liveMode) && FF.length < 2) throw new Error("Replayer need at least 2 events.");
        const KF = {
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
          mouseTail: ob,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, KF, cF), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Xu.Resize, this.handleResize), this.setupDom();
        for (const AF of this.config.plugins || []) AF.getMirror && AF.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Xu.Flush, (() => {
          if (this.usingVirtualDom) {
            const IF = {
              mirror: this.mirror,
              applyCanvas: (FF, cF, IF) => {
                Kb({
                  event: FF,
                  mutation: cF,
                  target: IF,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (FF, cF) => {
                FF.source === au.StyleSheetRule ? this.applyStyleSheetRule(FF, cF) : FF.source === au.StyleDeclaration && this.applyStyleDeclaration(FF, cF)
              },
              afterAppend: (FF, cF) => {
                for (const IF of this.config.plugins || []) IF.onBuild && IF.onBuild(FF, {
                  id: cF,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              VA(this.iframe.contentDocument, this.virtualDom, IF, this.virtualDom.mirror)
            } catch (FF) {
              this.warn(FF)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const FF in this.legacy_missingNodeRetryMap) try {
                const cF = this.legacy_missingNodeRetryMap[FF],
                  KF = RA(cF.node, this.mirror, this.virtualDom.mirror);
                VA(KF, cF.node, IF, this.virtualDom.mirror), cF.node = KF
              } catch (cF) {
                this.warn(cF)
              }
            this.constructedStyleMutations.forEach((FF => {
              this.applyStyleSheetMutation(FF)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((FF => {
              this.applyAdoptedStyleSheet(FF)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [FF, cF] = this.lastMouseDownEvent;
            FF.dispatchEvent(cF)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Xu.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const sF = new Pi([], {
          speed: this.config.speed
        });
        this.service = gi({
          events: FF.map((FF => cF && cF.unpackFn ? cF.unpackFn(FF) : FF)).sort(((FF, cF) => FF.timestamp - cF.timestamp)),
          timer: sF,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((FF => {
          this.emitter.emit(Xu.StateChange, {
            player: FF
          })
        })), this.speedService = Ei(Ni({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: sF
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
            setSpeed: (FF, cF) => {
              "payload" in cF && FF.timer.setSpeed(cF.payload.speed)
            },
            recordSpeed: Oi({
              normalSpeed: FF => FF.timer.speed
            }),
            restoreSpeed: FF => {
              FF.timer.setSpeed(FF.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((FF => {
          this.emitter.emit(Xu.StateChange, {
            speed: FF
          })
        })), this.mediaManager = new sb({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const uF = this.service.state.context.events.find((FF => FF.type === xu.Meta)),
          iF = this.service.state.context.events.find((FF => FF.type === xu.FullSnapshot));
        if (uF) {
          const {
            width: FF,
            height: cF
          } = uF.data;
          setTimeout((() => {
            this.emitter.emit(Xu.Resize, {
              width: FF,
              height: cF
            })
          }), 0)
        }
        iF && setTimeout((() => {
          var FF;
          this.firstFullSnapshot || (this.firstFullSnapshot = iF, this.rebuildFullSnapshot(iF), null == (FF = this.iframe.contentWindow) || FF.scrollTo(iF.data.initialOffset))
        }), 1), this.service.state.context.events.find(rb) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(FF, cF) {
        return this.emitter.on(FF, cF), this
      }
      off(FF, cF) {
        return this.emitter.off(FF, cF), this
      }
      setConfig(FF) {
        Object.keys(FF).forEach((cF => {
          FF[cF], this.config[cF] = FF[cF]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof FF.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: FF.speed
          }
        }), "undefined" !== typeof FF.mouseTail && (!1 === FF.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const FF = this.service.state.context.events[0],
          cF = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: FF.timestamp,
          endTime: cF.timestamp,
          totalTime: cF.timestamp - FF.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: FF,
          events: cF
        } = this.service.state.context;
        return FF - cF[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var cF, IF;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: FF
          }
        }), null == (IF = null == (cF = this.iframe.contentDocument) ? void 0 : cF.getElementsByTagName("html")[0]) || IF.classList.remove("rrweb-paused"), this.emitter.emit(Xu.Start)
      }
      pause(FF) {
        var cF, IF;
        void 0 === FF && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof FF && (this.play(FF), this.service.send({
          type: "PAUSE"
        })), null == (IF = null == (cF = this.iframe.contentDocument) ? void 0 : cF.getElementsByTagName("html")[0]) || IF.classList.add("rrweb-paused"), this.emitter.emit(Xu.Pause)
      }
      resume() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(FF), this.emitter.emit(Xu.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Xu.Destroy)
      }
      startLive(FF) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: FF
          }
        })
      }
      addEvent(FF) {
        const cF = this.config.unpackFn ? this.config.unpackFn(FF) : FF;
        rb(cF) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: cF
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
        this.cache = gI()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(FF) {
          var cF;
          if (!FF.root.isConnected) throw new Error(WI);
          const IF = FF.root.ownerDocument.createElement("iframe");
          for (const [sF, AF] of Object.entries(FF.iframeAttributes || {})) "sandbox" !== sF && IF.setAttribute(sF, AF);
          IF.setAttribute("sandbox", "allow-same-origin"), FF.root.appendChild(IF);
          const KF = IF.contentDocument;
          if (!KF || !IF.contentWindow) throw null == (cF = IF.parentNode) || cF.removeChild(IF), new Error(WI);
          return vI.add(KF), IF
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (qi(this.iframe.contentWindow, this.iframe.contentDocument), Yu(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const IF = [],
          KF = new Set,
          sF = (cF, sF) => {
            if ("DIALOG" === cF.nodeName && KF.add(cF), this.collectIframeAndAttachDocument(IF, cF), this.mediaManager.isSupportedMediaElement(cF)) {
              const {
                events: IF
              } = this.service.state.context;
              this.mediaManager.addMediaElements(cF, FF.timestamp - IF[0].timestamp, this.mirror)
            }
            for (const FF of this.config.plugins || []) FF.onBuild && FF.onBuild(cF, {
              id: sF,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), sK(FF.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: sF,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), sF(this.iframe.contentDocument, FF.data.node.id);
        for (const {
            mutationInQueue: iF,
            builtNode: bF
          }
          of IF) this.attachDocumentToIframe(iF, bF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== iF));
        const {
          documentElement: AF,
          head: uF
        } = this.iframe.contentDocument;
        this.insertStyleRules(AF, uF), KF.forEach((FF => Ab(FF))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Xu.FullsnapshotRebuilded, FF), cF || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(FF, cF) {
        var IF;
        const KF = (sF = this.config.blockClass, [`.${sF} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var sF;
        if (this.config.pauseAnimation && KF.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), KF.length)
          if (this.usingVirtualDom) {
            const IF = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(IF, HA(IF, this.virtualDom.unserializedId)), FF.insertBefore(IF, cF), IF.rules.push({
              source: au.StyleSheetRule,
              adds: KF.map(((FF, cF) => ({
                rule: FF,
                index: cF
              })))
            })
          } else {
            const sF = document.createElement("style");
            FF.insertBefore(sF, cF);
            for (let FF = 0; FF < KF.length; FF++) null == (IF = sF.sheet) || IF.insertRule(KF[FF], FF)
          }
      }
      attachDocumentToIframe(FF, cF) {
        const IF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          KF = [],
          sF = new Set,
          AF = (FF, AF) => {
            "DIALOG" === FF.nodeName && sF.add(FF), this.collectIframeAndAttachDocument(KF, FF);
            const uF = IF.getMeta(FF);
            if ((null == uF ? void 0 : uF.type) === yu.Element && "HTML" === (null == uF ? void 0 : uF.tagName.toUpperCase())) {
              const {
                documentElement: FF,
                head: IF
              } = cF.contentDocument;
              this.insertStyleRules(FF, IF)
            }
            if (!this.usingVirtualDom)
              for (const cF of this.config.plugins || []) cF.onBuild && cF.onBuild(FF, {
                id: AF,
                replayer: this
              })
          };
        KK(FF.node, {
          doc: cF.contentDocument,
          mirror: IF,
          hackCss: !0,
          skipChild: !1,
          afterAppend: AF,
          cache: this.cache
        }), AF(cF.contentDocument, FF.node.id);
        for (const {
            mutationInQueue: uF,
            builtNode: iF
          }
          of KF) this.attachDocumentToIframe(uF, iF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== uF));
        sF.forEach((FF => Ab(FF)))
      }
      collectIframeAndAttachDocument(FF, cF) {
        if (Ju(cF, this.mirror)) {
          const IF = this.newDocumentQueue.find((FF => FF.parentId === this.mirror.getId(cF)));
          IF && FF.push({
            mutationInQueue: IF,
            builtNode: cF
          })
        }
      }
      waitForStylesheetLoad() {
        var FF;
        const cF = null == (FF = this.iframe.contentDocument) ? void 0 : FF.head;
        if (cF) {
          const FF = new Set;
          let IF, KF = this.service.state;
          const sF = () => {
            KF = this.service.state
          };
          this.emitter.on(Xu.Start, sF), this.emitter.on(Xu.Pause, sF);
          const AF = () => {
            this.emitter.off(Xu.Start, sF), this.emitter.off(Xu.Pause, sF)
          };
          cF.querySelectorAll('link[rel="stylesheet"]').forEach((cF => {
            cF.sheet || (FF.add(cF), cF.addEventListener("load", (() => {
              FF.delete(cF), 0 === FF.size && -1 !== IF && (KF.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Xu.LoadStylesheetEnd), IF && clearTimeout(IF), AF())
            })))
          })), FF.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Xu.LoadStylesheetStart), IF = setTimeout((() => {
            KF.matches("playing") && this.play(this.getCurrentTime()), IF = -1, AF()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const FF = [];
        for (const cF of this.service.state.context.events)
          if (cF.type === xu.IncrementalSnapshot && cF.data.source === au.CanvasMutation) {
            FF.push(this.deserializeAndPreloadCanvasEvents(cF.data, cF));
            ("commands" in cF.data ? cF.data.commands : [cF.data]).forEach((FF => {
              this.preloadImages(FF, cF)
            }))
          } return Promise.all(FF)
      }
      preloadImages(FF, cF) {
        if ("drawImage" === FF.property && "string" === typeof FF.args[0] && !this.imageMap.has(cF)) {
          const FF = document.createElement("canvas"),
            cF = FF.getContext("2d"),
            IF = null == cF ? void 0 : cF.createImageData(FF.width, FF.height);
          null == cF || cF.putImageData(IF, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(FF, cF) {
        if (!this.canvasEventMap.has(cF)) {
          const IF = {
            isUnchanged: !0
          };
          if ("commands" in FF) {
            const KF = await Promise.all(FF.commands.map((async FF => {
              const cF = await Promise.all(FF.args.map(Fb(this.imageMap, null, IF)));
              return {
                ...FF,
                args: cF
              }
            })));
            !1 === IF.isUnchanged && this.canvasEventMap.set(cF, {
              ...FF,
              commands: KF
            })
          } else {
            const KF = await Promise.all(FF.args.map(Fb(this.imageMap, null, IF)));
            !1 === IF.isUnchanged && this.canvasEventMap.set(cF, {
              ...FF,
              args: KF
            })
          }
        }
      }
      applyIncremental(FF, cF) {
        var IF, KF, sF;
        const {
          data: AF
        } = FF;
        switch (AF.source) {
          case au.Mutation:
            try {
              this.applyMutation(AF, cF)
            } catch (uF) {
              this.warn(`Exception in mutation ${uF.message||uF}`, AF)
            }
            break;
          case au.Drag:
          case au.TouchMove:
          case au.MouseMove:
            if (cF) {
              const FF = AF.positions[AF.positions.length - 1];
              this.mousePos = {
                x: FF.x,
                y: FF.y,
                id: FF.id,
                debugData: AF
              }
            } else AF.positions.forEach((IF => {
              const KF = {
                doAction: () => {
                  this.moveAndHover(IF.x, IF.y, IF.id, cF, AF)
                },
                delay: IF.timeOffset + FF.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(KF)
            })), this.timer.addAction({
              doAction() {},
              delay: FF.delay - (null == (IF = AF.positions[0]) ? void 0 : IF.timeOffset)
            });
            break;
          case au.MouseInteraction: {
            if (-1 === AF.id) break;
            const FF = new Event(CF(qu[AF.type])),
              IF = this.mirror.NAF(AF.id);
            if (!IF) return this.debugNodeNotFound(AF, AF.id);
            this.emitter.emit(Xu.MouseInteraction, {
              type: AF.type,
              target: IF
            });
            const {
              triggerFocus: KF
            } = this.config;
            switch (AF.type) {
              case qu.Blur:
                "blur" in IF && IF.blur();
                break;
              case qu.Focus:
                KF && IF.focus && IF.focus({
                  preventScroll: !0
                });
                break;
              case qu.Click:
              case qu.TouchStart:
              case qu.TouchEnd:
              case qu.MouseDown:
              case qu.MouseUp:
                cF ? (AF.type === qu.TouchStart ? this.touchActive = !0 : AF.type === qu.TouchEnd && (this.touchActive = !1), AF.type === qu.MouseDown ? this.lastMouseDownEvent = [IF, FF] : AF.type === qu.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: AF.x || 0,
                  y: AF.y || 0,
                  id: AF.id,
                  debugData: AF
                }) : (AF.type === qu.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(AF.x || 0, AF.y || 0, AF.id, cF, AF), AF.type === qu.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : AF.type === qu.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : AF.type === qu.TouchEnd ? this.mouse.classList.remove("touch-active") : IF.dispatchEvent(FF));
                break;
              case qu.TouchCancel:
                cF ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                IF.dispatchEvent(FF)
            }
            break
          }
          case au.Scroll:
            if (-1 === AF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.NAF(AF.id);
              if (!FF) return this.debugNodeNotFound(AF, AF.id);
              FF.scrollData = AF;
              break
            }
            this.applyScroll(AF, cF);
            break;
          case au.ViewportResize:
            this.emitter.emit(Xu.Resize, {
              width: AF.width,
              height: AF.height
            });
            break;
          case au.Input:
            if (-1 === AF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.NAF(AF.id);
              if (!FF) return this.debugNodeNotFound(AF, AF.id);
              FF.inputData = AF;
              break
            }
            this.applyInput(AF);
            break;
          case au.MediaInteraction: {
            const cF = this.usingVirtualDom ? this.virtualDom.mirror.NAF(AF.id) : this.mirror.NAF(AF.id);
            if (!cF) return this.debugNodeNotFound(AF, AF.id);
            const IF = cF,
              {
                events: KF
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: IF,
              timeOffset: FF.timestamp - KF[0].timestamp,
              mutation: AF
            });
            break
          }
          case au.StyleSheetRule:
          case au.StyleDeclaration:
            this.usingVirtualDom ? AF.styleId ? this.constructedStyleMutations.push(AF) : AF.id && (null == (KF = this.virtualDom.mirror.NAF(AF.id)) || KF.rules.push(AF)) : this.applyStyleSheetMutation(AF);
            break;
          case au.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const cF = this.virtualDom.mirror.NAF(AF.id);
              if (!cF) return this.debugNodeNotFound(AF, AF.id);
              cF.canvasMutations.push({
                event: FF,
                mutation: AF
              })
            } else {
              const cF = this.mirror.NAF(AF.id);
              if (!cF) return this.debugNodeNotFound(AF, AF.id);
              Kb({
                event: FF,
                mutation: AF,
                target: cF,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case au.Font:
            try {
              const FF = new FontFace(AF.family, AF.buffer ? new Uint8Array(JSON.parse(AF.fontSource)) : AF.fontSource, AF.descriptors);
              null == (sF = this.iframe.contentDocument) || sF.fonts.add(FF)
            } catch (uF) {
              this.warn(uF)
            }
            break;
          case au.Selection:
            if (cF) {
              this.lastSelectionData = AF;
              break
            }
            this.applySelection(AF);
            break;
          case au.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(AF) : this.applyAdoptedStyleSheet(AF)
        }
      }
      applyMutation(FF, cF) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && cF && (this.usingVirtualDom = !0, yA(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const bF in this.legacy_missingNodeRetryMap) try {
            const FF = this.legacy_missingNodeRetryMap[bF],
              cF = XA(FF.node, this.virtualDom, this.mirror);
            cF && (FF.node = cF)
          } catch (iF) {
            this.warn(iF)
          }
        const IF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        FF.removes = FF.removes.filter((cF => !!IF.NAF(cF.id) || (this.warnNodeNotFound(FF, cF.id), !1))), FF.removes.forEach((cF => {
          var KF;
          const sF = IF.NAF(cF.id);
          if (!sF) return;
          let AF = IF.NAF(cF.parentId);
          if (!AF) return this.warnNodeNotFound(FF, cF.parentId);
          if (cF.isShadow && tu(AF) && (AF = AF.shadowRoot), IF.removeNodeFromMap(sF), AF) try {
            AF.removeChild(sF), this.usingVirtualDom && "#text" === sF.nodeName && "STYLE" === AF.nodeName && (null == (KF = AF.rules) ? void 0 : KF.length) > 0 && (AF.rules = [])
          } catch (iF) {
            if (!(iF instanceof DOMException)) throw iF;
            this.warn("parent could not remove child in mutation", AF, sF, FF)
          }
        }));
        const KF = {
            ...this.legacy_missingNodeRetryMap
          },
          sF = [],
          AF = FF => {
            var cF, AF;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let uF = IF.NAF(FF.parentId);
            if (!uF) return FF.node.type === yu.Document ? this.newDocumentQueue.push(FF) : sF.push(FF);
            FF.node.isShadow && (tu(uF) || uF.attachShadow({
              mode: "open"
            }), uF = uF.shadowRoot);
            let iF = null,
              bF = null;
            if (FF.previousId && (iF = IF.NAF(FF.previousId)), FF.nextId && (bF = IF.NAF(FF.nextId)), (FF => {
                let cF = null;
                return FF.nextId && (cF = IF.NAF(FF.nextId)), null !== FF.nextId && void 0 !== FF.nextId && -1 !== FF.nextId && !cF
              })(FF)) return sF.push(FF);
            if (FF.node.rootId && !IF.NAF(FF.node.rootId)) return;
            const oF = FF.node.rootId ? IF.NAF(FF.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Ju(uF, IF)) return void this.attachDocumentToIframe(FF, uF);
            const rF = (FF, cF) => {
                if (!this.usingVirtualDom) {
                  Ab(FF);
                  for (const IF of this.config.plugins || []) IF.onBuild && IF.onBuild(FF, {
                    id: cF,
                    replayer: this
                  })
                }
              },
              GF = KK(FF.node, {
                doc: oF,
                mirror: IF,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: rF
              });
            if (-1 === FF.previousId || -1 === FF.nextId) return void(KF[FF.node.id] = {
              node: GF,
              mutation: FF
            });
            const kF = IF.getMeta(uF);
            if (kF && kF.type === yu.Element && FF.node.type === yu.Text) {
              const FF = Array.isArray(uF.childNodes) ? uF.childNodes : Array.from(uF.childNodes);
              if ("textarea" === kF.tagName)
                for (const cF of FF) cF.nodeType === uF.TEXT_NODE && uF.removeChild(cF);
              else if ("style" === kF.tagName && 1 === FF.length)
                for (const cF of FF) cF.nodeType !== uF.TEXT_NODE || IF.hasNode(cF) || (GF.textContent = cF.textContent, uF.removeChild(cF))
            } else if ((null == kF ? void 0 : kF.type) === yu.Document) {
              const IF = uF;
              FF.node.type === yu.DocumentType && (null == (cF = IF.childNodes[0]) ? void 0 : cF.nodeType) === Node.DOCUMENT_TYPE_NODE && IF.removeChild(IF.childNodes[0]), "HTML" === GF.nodeName && IF.documentElement && IF.removeChild(IF.documentElement)
            }
            if (iF && iF.nextSibling && iF.nextSibling.parentNode ? uF.insertBefore(GF, iF.nextSibling) : bF && bF.parentNode ? uF.contains(bF) ? uF.insertBefore(GF, bF) : uF.insertBefore(GF, null) : uF.appendChild(GF), rF(GF, FF.node.id), this.usingVirtualDom && "#text" === GF.nodeName && "STYLE" === uF.nodeName && (null == (AF = uF.rules) ? void 0 : AF.length) > 0 && (uF.rules = []), Ju(GF, this.mirror)) {
              const FF = this.mirror.getId(GF),
                cF = this.newDocumentQueue.find((cF => cF.parentId === FF));
              cF && (this.attachDocumentToIframe(cF, GF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== cF)))
            }(FF.previousId || FF.nextId) && this.legacy_resolveMissingNode(KF, uF, GF, FF)
          };
        FF.adds.forEach((FF => {
          AF(FF)
        }));
        const uF = Date.now();
        for (; sF.length;) {
          const FF = zu(sF);
          if (sF.length = 0, Date.now() - uF > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", FF);
            break
          }
          for (const cF of FF) {
            IF.NAF(cF.value.parentId) ? Bu(cF, (FF => {
              AF(FF)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", cF)
          }
        }
        Object.keys(KF).length && Object.assign(this.legacy_missingNodeRetryMap, KF), fu(FF.texts).forEach((cF => {
          var KF;
          const sF = IF.NAF(cF.id);
          if (!sF) {
            if (FF.removes.find((FF => FF.id === cF.id))) return;
            return this.warnNodeNotFound(FF, cF.id)
          }
          const AF = sF.parentElement;
          if (cF.value && AF && "STYLE" === AF.tagName ? sF.textContent = EI(cF.value, this.cache) : sF.textContent = cF.value, this.usingVirtualDom) {
            const FF = sF.parentNode;
            (null == (KF = null == FF ? void 0 : FF.rules) ? void 0 : KF.length) > 0 && (FF.rules = [])
          }
        })), FF.attributes.forEach((cF => {
          var KF;
          const sF = IF.NAF(cF.id);
          if (!sF) {
            if (FF.removes.find((FF => FF.id === cF.id))) return;
            return this.warnNodeNotFound(FF, cF.id)
          }
          for (const FF in cF.attributes)
            if ("string" === typeof FF) {
              const uF = cF.attributes[FF];
              if (null === uF) sF.removeAttribute(FF), "open" === FF && ub(sF, cF);
              else if ("string" === typeof uF) try {
                if ("_cssText" === FF && ("LINK" === sF.nodeName || "STYLE" === sF.nodeName)) try {
                  const FF = IF.getMeta(sF),
                    KF = KK({
                      ...FF,
                      attributes: {
                        ...FF.attributes,
                        ...cF.attributes
                      }
                    }, {
                      doc: sF.ownerDocument,
                      mirror: IF,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(FF.attributes, cF.attributes);
                  const AF = sF.nextSibling,
                    uF = sF.parentNode;
                  if (KF && uF) {
                    uF.removeChild(sF), uF.insertBefore(KF, AF), IF.replace(cF.id, KF);
                    break
                  }
                } catch (AF) {}
                if ("value" === FF && "TEXTAREA" === sF.nodeName) {
                  const FF = sF;
                  FF.childNodes.forEach((cF => FF.removeChild(cF)));
                  const cF = null == (KF = sF.ownerDocument) ? void 0 : KF.createTextNode(uF);
                  cF && FF.appendChild(cF)
                } else sF.setAttribute(FF, uF);
                "rr_open_mode" === FF && "DIALOG" === sF.nodeName && Ab(sF, cF)
              } catch (iF) {
                this.warn("An error occurred may due to the checkout feature.", iF)
              } else if ("style" === FF) {
                const FF = uF,
                  cF = sF;
                for (const IF in FF)
                  if (!1 === FF[IF]) cF.style.removeProperty(IF);
                  else if (FF[IF] instanceof Array) {
                  const KF = FF[IF];
                  cF.style.setProperty(IF, KF[0], KF[1])
                } else {
                  const KF = FF[IF];
                  cF.style.setProperty(IF, KF)
                }
              }
            }
        }))
      }
      applyScroll(FF, cF) {
        var IF, KF;
        const sF = this.mirror.NAF(FF.id);
        if (!sF) return this.debugNodeNotFound(FF, FF.id);
        const AF = this.mirror.getMeta(sF);
        if (sF === this.iframe.contentDocument) null == (IF = this.iframe.contentWindow) || IF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: cF ? "auto" : "smooth"
        });
        else if ((null == AF ? void 0 : AF.type) === yu.Document) null == (KF = sF.defaultView) || KF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: cF ? "auto" : "smooth"
        });
        else try {
          sF.scrollTo({
            top: FF.y,
            left: FF.x,
            behavior: cF ? "auto" : "smooth"
          })
        } catch (uF) {}
      }
      applyInput(FF) {
        const cF = this.mirror.NAF(FF.id);
        if (!cF) return this.debugNodeNotFound(FF, FF.id);
        try {
          cF.checked = FF.isChecked, cF.value = FF.text
        } catch (IF) {}
      }
      applySelection(FF) {
        try {
          const cF = new Set,
            IF = FF.xB.map((FF => {
              let {
                start: IF,
                startOffset: KF,
                end: sF,
                endOffset: AF
              } = FF;
              const uF = this.mirror.NAF(IF),
                iF = this.mirror.NAF(sF);
              if (!uF || !iF) return;
              const bF = new Range;
              bF.setStart(uF, KF), bF.setEnd(iF, AF);
              const oF = uF.ownerDocument,
                rF = null == oF ? void 0 : oF.getSelection();
              return rF && cF.add(rF), {
                range: bF,
                selection: rF
              }
            }));
          cF.forEach((FF => FF.removeAllRanges())), IF.forEach((FF => {
            var cF;
            return FF && (null == (cF = FF.selection) ? void 0 : cF.addRange(FF.range))
          }))
        } catch (cF) {}
      }
      applyStyleSheetMutation(FF) {
        var cF;
        let IF = null;
        FF.styleId ? IF = this.styleMirror.getStyle(FF.styleId) : FF.id && (IF = (null == (cF = this.mirror.NAF(FF.id)) ? void 0 : cF.sheet) || null), IF && (FF.source === au.StyleSheetRule ? this.applyStyleSheetRule(FF, IF) : FF.source === au.StyleDeclaration && this.applyStyleDeclaration(FF, IF))
      }
      applyStyleSheetRule(FF, cF) {
        var IF, KF, sF, AF;
        if (null == (IF = FF.adds) || IF.forEach((FF => {
            let {
              rule: IF,
              index: KF
            } = FF;
            try {
              if (Array.isArray(KF)) {
                const {
                  positions: FF,
                  index: sF
                } = pu(KF), AF = Ru(cF.cssRules, FF);
                null == AF || AF.insertRule(IF, sF)
              } else {
                const FF = void 0 === KF ? void 0 : Math.min(KF, cF.cssRules.length);
                null == cF || cF.insertRule(IF, FF)
              }
            } catch (sF) {}
          })), null == (KF = FF.removes) || KF.forEach((FF => {
            let {
              index: IF
            } = FF;
            try {
              if (Array.isArray(IF)) {
                const {
                  positions: FF,
                  index: KF
                } = pu(IF), sF = Ru(cF.cssRules, FF);
                null == sF || sF.deleteRule(KF || 0)
              } else null == cF || cF.deleteRule(IF)
            } catch (KF) {}
          })), "string" === typeof FF.replace) try {
          null == (sF = cF.replace) || sF.call(cF, FF.replace)
        } catch (uF) {}
        if ("string" === typeof FF.replaceSync) try {
          null == (AF = cF.replaceSync) || AF.call(cF, FF.replaceSync)
        } catch (uF) {}
      }
      applyStyleDeclaration(FF, cF) {
        if (FF.set) {
          const IF = Ru(cF.rules, FF.index);
          (null == IF ? void 0 : IF.style) && IF.style.setProperty(FF.set.property, FF.set.value, FF.set.priority)
        }
        if (FF.remove) {
          const IF = Ru(cF.rules, FF.index);
          (null == IF ? void 0 : IF.style) && IF.style.removeProperty(FF.remove.property)
        }
      }
      applyAdoptedStyleSheet(FF) {
        var cF;
        const IF = this.mirror.NAF(FF.id);
        if (!IF) return;
        null == (cF = FF.styles) || cF.forEach((FF => {
          var cF;
          let KF = null,
            sF = null;
          if (tu(IF) ? sF = (null == (cF = IF.ownerDocument) ? void 0 : cF.defaultView) || null : "#document" === IF.nodeName && (sF = IF.defaultView), sF) try {
            KF = new sF.CSSStyleSheet, this.styleMirror.add(KF, FF.styleId), this.applyStyleSheetRule({
              source: au.StyleSheetRule,
              adds: FF.rules
            }, KF)
          } catch (AF) {}
        }));
        let KF = 0;
        const sF = (FF, cF) => {
          const IF = cF.map((FF => this.styleMirror.getStyle(FF))).filter((FF => null !== FF));
          tu(FF) ? FF.shadowRoot.adoptedStyleSheets = IF : "#document" === FF.nodeName && (FF.adoptedStyleSheets = IF), IF.length !== cF.length && KF < 10 && (setTimeout((() => sF(FF, cF)), 0 + 100 * KF), KF++)
        };
        sF(IF, FF.styleIds)
      }
      legacy_resolveMissingNode(FF, cF, IF, KF) {
        const {
          previousId: sF,
          nextId: AF
        } = KF, uF = sF && FF[sF], iF = AF && FF[AF];
        if (uF) {
          const {
            node: KF,
            mutation: sF
          } = uF;
          cF.insertBefore(KF, IF), delete FF[sF.node.id], delete this.legacy_missingNodeRetryMap[sF.node.id], (sF.previousId || sF.nextId) && this.legacy_resolveMissingNode(FF, cF, KF, sF)
        }
        if (iF) {
          const {
            node: KF,
            mutation: sF
          } = iF;
          cF.insertBefore(KF, IF.nextSibling), delete FF[sF.node.id], delete this.legacy_missingNodeRetryMap[sF.node.id], (sF.previousId || sF.nextId) && this.legacy_resolveMissingNode(FF, cF, KF, sF)
        }
      }
      moveAndHover(FF, cF, IF, KF, sF) {
        const AF = this.mirror.NAF(IF);
        if (!AF) return this.debugNodeNotFound(sF, IF);
        const uF = Vu(AF, this.iframe),
          iF = FF * uF.absoluteScale + uF.x,
          bF = cF * uF.absoluteScale + uF.y;
        this.mouse.style.left = `${iF}px`, this.mouse.style.top = `${bF}px`, KF || this.drawMouseTail({
          x: iF,
          y: bF
        }), this.hoverElements(AF)
      }
      drawMouseTail(FF) {
        if (!this.mouseTail) return;
        const {
          lineCap: cF,
          lineWidth: IF,
          strokeStyle: KF,
          duration: sF
        } = !0 === this.config.mouseTail ? ob : Object.assign({}, ob, this.config.mouseTail), AF = () => {
          if (!this.mouseTail) return;
          const FF = this.mouseTail.getContext("2d");
          FF && this.tailPositions.length && (FF.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), FF.beginPath(), FF.lineWidth = IF, FF.lineCap = cF, FF.strokeStyle = KF, FF.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((cF => FF.lineTo(cF.x, cF.y))), FF.stroke())
        };
        this.tailPositions.push(FF), AF(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((cF => cF !== FF)), AF()
        }), sF / this.speedService.state.context.timer.speed)
      }
      hoverElements(FF) {
        var cF;
        null == (cF = this.lastHoveredRootNode || this.iframe.contentDocument) || cF.querySelectorAll(".\\:hover").forEach((FF => {
          FF.classList.remove(":hover")
        })), this.lastHoveredRootNode = FF.getRootNode();
        let IF = FF;
        for (; IF;) IF.classList && IF.classList.add(":hover"), IF = IF.parentElement
      }
      isUserInteraction(FF) {
        return FF.type === xu.IncrementalSnapshot && (FF.data.source > au.Mutation && FF.data.source <= au.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Xu.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(FF, cF) {
        this.warn(`Node with id '${cF}' not found. `, FF)
      }
      warnCanvasMutationFailed(FF, cF) {
        this.warn("Has error on canvas update", cF, "canvas mutation:", FF)
      }
      debugNodeNotFound(FF, cF) {
        this.debug(`Node with id '${cF}' not found. `, FF)
      }
      warn() {
        if (this.config.showWarning) {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.config.logger.warn(bb, ...cF)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var FF = arguments.length, cF = new Array(FF), IF = 0; IF < FF; IF++) cF[IF] = arguments[IF];
          this.config.logger.log(bb, ...cF)
        }
      }
    }
    const {
      addCustomEvent: kb
    } = ai, {
      freezePage: Qb
    } = ai, {
      takeFullSnapshot: Yb
    } = ai
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);