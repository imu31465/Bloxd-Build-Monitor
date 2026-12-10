/*! For license information please see hvkwon.340.43d96ef4.chunk.js.LICENSE.txt */
export const id = 340;
export const ids = [340];
export const modules = {
  45252: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => yu,
      f: () => Cu,
      g: () => Mu,
      h: () => rH
    });
    var tN, ON = Object.defineProperty,
      VN = (NN, nN, eN) => ((NN, nN, eN) => nN in NN ? ON(NN, nN, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eN
      }) : NN[nN] = eN)(NN, "symbol" !== typeof nN ? nN + "" : nN, eN),
      uN = Object.defineProperty,
      KN = (NN, nN, eN) => ((NN, nN, eN) => nN in NN ? uN(NN, nN, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eN
      }) : NN[nN] = eN)(NN, "symbol" !== typeof nN ? nN + "" : nN, eN),
      HN = (NN => (NN[NN.Document = 0] = "Document", NN[NN.DocumentType = 1] = "DocumentType", NN[NN.Element = 2] = "Element", NN[NN.Text = 3] = "Text", NN[NN.CDATA = 4] = "CDATA", NN[NN.Comment = 5] = "Comment", NN))(HN || {});
    const FN = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      fN = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      rN = {},
      dN = {};

    function LN(NN) {
      if (rN[NN]) return rN[NN];
      const nN = globalThis[NN],
        eN = nN.prototype,
        tN = NN in FN ? FN[NN] : void 0,
        ON = Boolean(tN && tN.every((NN => {
          var nN, tN;
          return Boolean(null == (tN = null == (nN = Object.getOwnPropertyDescriptor(eN, NN)) ? void 0 : nN.get) ? void 0 : tN.toString().includes("[native code]"))
        }))),
        VN = NN in fN ? fN[NN] : void 0,
        uN = Boolean(VN && VN.every((NN => {
          var nN;
          return "function" === typeof eN[NN] && (null == (nN = eN[NN]) ? void 0 : nN.toString().includes("[native code]"))
        })));
      if (ON && uN && !globalThis.Zone) return rN[NN] = nN.prototype, nN.prototype;
      try {
        const tN = document.createElement("iframe");
        tN.style.display = "none", document.body.appendChild(tN);
        const ON = tN.contentWindow;
        if (!ON) return nN.prototype;
        const VN = ON[NN].prototype;
        if (!VN) return tN.remove(), eN;
        const uN = navigator.userAgent;
        return uN.includes("Safari") && !uN.includes("Chrome") ? (tN.classList.add("rr-block"), tN.setAttribute("__rrwebUntaintedMutationObserver", ""), dN[NN] = () => tN.remove()) : tN.remove(), rN[NN] = VN
      } catch {
        return eN
      }
    }
    const BN = {};

    function jN(NN, nN, eN) {
      var tN, ON;
      const VN = null == (tN = BN[NN]) ? void 0 : tN[eN];
      if (VN) return VN.call(nN);
      const uN = LN(NN),
        KN = null == (ON = Object.getOwnPropertyDescriptor(uN, eN)) ? void 0 : ON.get;
      return KN ? ((BN[NN] || (BN[NN] = {}))[eN] = KN, KN.call(nN)) : nN[eN]
    }
    const TN = {};

    function hN(NN, nN, eN) {
      const tN = `${NN}.${String(eN)}`;
      if (TN[tN]) return TN[tN].bind(nN);
      const ON = LN(NN)[eN];
      return "function" !== typeof ON ? nN[eN] : (TN[tN] = ON, ON.bind(nN))
    }
    let RN = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (RN = () => (new Date).getTime());
    const XN = {
      ownerDocument: function(NN) {
        return jN("Node", NN, "ownerDocument")
      },
      childNodes: function(NN) {
        return jN("Node", NN, "childNodes")
      },
      parentNode: function(NN) {
        return jN("Node", NN, "parentNode")
      },
      parentElement: function(NN) {
        return jN("Node", NN, "parentElement")
      },
      textContent: function(NN) {
        return jN("Node", NN, "textContent")
      },
      firstChild: function(NN) {
        return jN("Node", NN, "firstChild")
      },
      lastChild: function(NN) {
        return jN("Node", NN, "lastChild")
      },
      nextSibling: function(NN) {
        return jN("Node", NN, "nextSibling")
      },
      previousSibling: function(NN) {
        return jN("Node", NN, "previousSibling")
      },
      contains: function(NN, nN) {
        return hN("Node", NN, "contains")(nN)
      },
      getRootNode: function(NN) {
        return hN("Node", NN, "getRootNode")()
      },
      host: function(NN) {
        return NN && "host" in NN ? jN("ShadowRoot", NN, "host") : null
      },
      styleSheets: function(NN) {
        return NN.styleSheets
      },
      shadowRoot: function(NN) {
        return NN && "shadowRoot" in NN ? jN("Element", NN, "shadowRoot") : null
      },
      querySelector: function(NN, nN) {
        return jN("Element", NN, "querySelector")(nN)
      },
      querySelectorAll: function(NN, nN) {
        return jN("Element", NN, "querySelectorAll")(nN)
      },
      nowTimestamp: RN,
      mutationObserverCtor: function() {
        return [LN("MutationObserver").constructor, dN.MutationObserver ?? (() => {})]
      },
      patch: function(NN, nN, eN) {
        try {
          if (!(nN in NN)) return () => {};
          const tN = NN[nN],
            ON = eN(tN);
          return "function" === typeof ON && (ON.prototype = ON.prototype || {}, Object.defineProperties(ON, {
            __rrweb_original__: {
              enumerable: !1,
              value: tN
            }
          })), NN[nN] = ON, () => {
            NN[nN] = tN
          }
        } catch {
          return () => {}
        }
      }
    };

    function YN(NN) {
      return NN.nodeType === NN.ELEMENT_NODE
    }

    function gN(NN) {
      const nN = NN && "host" in NN && "mode" in NN && XN.host(NN) || null;
      return Boolean(nN && "shadowRoot" in nN && XN.shadowRoot(nN) === NN)
    }

    function JN(NN) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(NN)
    }

    function iN(NN) {
      try {
        const eN = NN.rules || NN.cssRules;
        if (!eN) return null;
        let tN = NN.href;
        !tN && NN.ownerNode && (tN = NN.ownerNode.baseURI);
        const ON = Array.from(eN, (NN => wN(NN, tN))).join("");
        return (nN = ON).includes(" background-clip: text;") && !nN.includes(" -webkit-background-clip: text;") && (nN = nN.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), nN
      } catch (eN) {
        return null
      }
      var nN
    }

    function wN(NN, nN) {
      if (function(NN) {
          return "styleSheet" in NN
        }(NN)) {
        let nN;
        try {
          nN = iN(NN.styleSheet) || function(NN) {
            const {
              cssText: nN
            } = NN;
            if (nN.split('"').length < 3) return nN;
            const eN = ["@import", `url(${JSON.stringify(NN.href)})`];
            return "" === NN.layerName ? eN.push("layer") : NN.layerName && eN.push(`layer(${NN.layerName})`), NN.supportsText && eN.push(`supports(${NN.supportsText})`), NN.media.length && eN.push(NN.media.mediaText), eN.join(" ") + ";"
          }(NN)
        } catch (eN) {
          nN = NN.cssText
        }
        return NN.styleSheet.href ? vN(nN, NN.styleSheet.href) : nN
      } {
        let eN = NN.cssText;
        return function(NN) {
          return "selectorText" in NN
        }(NN) && NN.selectorText.includes(":") && (eN = function(NN) {
          const nN = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return NN.replace(nN, "$1\\$2")
        }(eN)), nN ? vN(eN, nN) : eN
      }
    }
    class ZN {
      constructor() {
        KN(this, "idNodeMap", new Map), KN(this, "nodeMetaMap", new WeakMap)
      }
      getId(NN) {
        var nN;
        if (!NN) return -1;
        return (null == (nN = this.getMeta(NN)) ? void 0 : nN.id) ?? -1
      }
      juN(NN) {
        return this.idNodeMap.get(NN) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(NN) {
        return this.nodeMetaMap.get(NN) || null
      }
      removeNodeFromMap(NN) {
        const nN = this.getId(NN);
        this.idNodeMap.delete(nN), NN.childNodes && NN.childNodes.forEach((NN => this.removeNodeFromMap(NN)))
      }
      has(NN) {
        return this.idNodeMap.has(NN)
      }
      hasNode(NN) {
        return this.nodeMetaMap.has(NN)
      }
      add(NN, nN) {
        const eN = nN.id;
        this.idNodeMap.set(eN, NN), this.nodeMetaMap.set(NN, nN)
      }
      replace(NN, nN) {
        const eN = this.juN(NN);
        if (eN) {
          const NN = this.nodeMetaMap.get(eN);
          NN && this.nodeMetaMap.set(nN, NN)
        }
        this.idNodeMap.set(NN, nN)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function bN() {
      return new ZN
    }

    function GN(NN) {
      let {
        element: nN,
        maskInputOptions: eN,
        tagName: tN,
        type: ON,
        value: VN,
        maskInputFn: uN
      } = NN, KN = VN || "";
      const HN = ON && sN(ON);
      return (eN[tN.toLowerCase()] || HN && eN[HN]) && (KN = uN ? uN(KN, nN) : "*".repeat(KN.length)), KN
    }

    function sN(NN) {
      return NN.toLowerCase()
    }
    const cN = "__rrweb_original__";

    function oN(NN) {
      const nN = NN.type;
      return NN.hasAttribute("data-rr-is-password") ? "password" : nN ? sN(nN) : null
    }

    function yN(NN, nN) {
      let eN;
      try {
        eN = new URL(NN, nN ?? window.location.href)
      } catch (ON) {
        return null
      }
      const tN = eN.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == tN ? void 0 : tN[1]) ?? null
    }
    const CN = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      MN = /^(?:[a-z+]+:)?\/\//i,
      DN = /^www\..*/i,
      pN = /^(data:)([^,]*),(.*)/i;

    function vN(NN, nN) {
      return (NN || "").replace(CN, ((NN, eN, tN, ON, VN, uN) => {
        const KN = tN || VN || uN,
          HN = eN || ON || "";
        if (!KN) return NN;
        if (MN.test(KN) || DN.test(KN)) return `url(${HN}${KN}${HN})`;
        if (pN.test(KN)) return `url(${HN}${KN}${HN})`;
        if ("/" === KN[0]) return `url(${HN}${function(NN){let nN="";return nN=NN.indexOf("//")>-1?NN.split("/").slice(0,3).join("/"):NN.split("/")[0],nN=nN.split("?")[0],nN}(nN)+KN}${HN})`;
        const FN = KN.split("#")[0],
          fN = KN.substring(FN.length),
          rN = nN.split("#")[0].split("/"),
          dN = FN.split("/");
        rN.pop();
        for (const nN of dN) "." !== nN && (".." === nN ? rN.pop() : rN.push(nN));
        return `url(${HN}${rN.join("/")}${fN}${HN})`
      }))
    }
    const IN = "(?:/\\*[^*]*\\*/)|[\\s;]",
      SN = new RegExp(`${IN}|\\b(0)px?`, "g"),
      kN = new RegExp(IN, "g");

    function UN(NN) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? NN.replace(kN, "") : NN.replace(SN, "$1")
    }

    function QN(NN, nN) {
      return function(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const tN = Array.from(nN.childNodes),
          ON = [];
        let VN = 0;
        if (tN.length > 1 && NN && "string" === typeof NN) {
          let nN = UN(NN, eN);
          const uN = nN.length / NN.length;
          for (let KN = 1; KN < tN.length; KN++)
            if (tN[KN].textContent && "string" === typeof tN[KN].textContent) {
              const HN = UN(tN[KN].textContent, eN),
                FN = 100;
              let fN = 3;
              for (; fN < HN.length && (HN[fN].match(/[a-zA-Z0-9]/) || -1 !== HN.indexOf(HN.substring(0, fN), 1)); fN++);
              for (; fN < HN.length; fN++) {
                let rN = HN.substring(0, fN),
                  dN = nN.split(rN),
                  LN = -1;
                if (2 === dN.length) LN = dN[0].length;
                else if (dN.length > 2 && "" === dN[0] && "" !== tN[KN - 1].textContent) LN = nN.indexOf(rN, 1);
                else if (1 === dN.length) {
                  if (rN = rN.substring(0, rN.length - 1), dN = nN.split(rN), dN.length <= 1) return ON.push(NN), ON;
                  fN = FN + 1
                } else fN === HN.length - 1 && (LN = nN.indexOf(rN));
                if (dN.length >= 2 && fN > FN) {
                  const NN = tN[KN - 1].textContent;
                  if (NN && "string" === typeof NN) {
                    const eN = UN(NN).length;
                    LN = nN.indexOf(rN, eN)
                  } - 1 === LN && (LN = dN[0].length)
                }
                if (-1 !== LN) {
                  let KN = Math.floor(LN / uN);
                  for (; KN > 0 && KN < NN.length;) {
                    if (VN += 1, VN > 50 * tN.length) return ON.push(NN), ON;
                    const HN = UN(NN.substring(0, KN), eN);
                    if (HN.length === LN) {
                      ON.push(NN.substring(0, KN)), NN = NN.substring(KN), nN = nN.substring(LN);
                      break
                    }
                    HN.length < LN ? KN += Math.max(1, Math.floor((LN - HN.length) / uN)) : KN -= Math.max(1, Math.floor((HN.length - LN) * uN))
                  }
                  break
                }
              }
            }
        }
        return ON.push(NN), ON
      }(NN, nN).join("/* rr_split */")
    }
    let lN = 1;
    const xN = new RegExp("[^a-z0-9-_:]");

    function aN() {
      return lN++
    }
    let PN, EN;
    const mN = /^[^ \t\n\r\u000c]+/,
      WN = /^[, \t\n\r\u000c]+/;
    const zN = new WeakMap;

    function qN(NN, nN) {
      return nN && "" !== nN.trim() ? Nn(NN, nN) : nN
    }

    function AN(NN) {
      return Boolean("svg" === NN.tagName || NN.ownerSVGElement)
    }

    function Nn(NN, nN) {
      let eN = zN.get(NN);
      if (eN || (eN = NN.createElement("a"), zN.set(NN, eN)), nN) {
        if (nN.startsWith("blob:") || nN.startsWith("data:")) return nN
      } else nN = "";
      return eN.setAttribute("href", nN), eN.href
    }

    function nn(NN, nN, eN, tN) {
      return tN ? "src" === eN || "href" === eN && ("use" !== nN || "#" !== tN[0]) || "xlink:href" === eN && "#" !== tN[0] || "background" === eN && ["table", "td", "th"].includes(nN) ? qN(NN, tN) : "srcset" === eN ? function(NN, nN) {
        if ("" === nN.trim()) return nN;
        let eN = 0;

        function tN(NN) {
          let tN;
          const ON = NN.exec(nN.substring(eN));
          return ON ? (tN = ON[0], eN += tN.length, tN) : ""
        }
        const ON = [];
        for (; tN(WN), !(eN >= nN.length);) {
          let VN = tN(mN);
          if ("," === VN.slice(-1)) VN = qN(NN, VN.substring(0, VN.length - 1)), ON.push(VN);
          else {
            let tN = "";
            VN = qN(NN, VN);
            let uN = !1;
            for (;;) {
              const NN = nN.charAt(eN);
              if ("" === NN) {
                ON.push((VN + tN).trim());
                break
              }
              if (uN) ")" === NN && (uN = !1);
              else {
                if ("," === NN) {
                  eN += 1, ON.push((VN + tN).trim());
                  break
                }
                "(" === NN && (uN = !0)
              }
              tN += NN, eN += 1
            }
          }
        }
        return ON.join(", ")
      }(NN, tN) : "style" === eN ? vN(tN, Nn(NN)) : "object" === nN && "data" === eN ? qN(NN, tN) : tN : tN
    }

    function en(NN, nN, eN) {
      return ["video", "audio"].includes(NN) && "autoplay" === sN(nN)
    }

    function tn(NN, nN, eN) {
      if (!NN) return !1;
      if (NN.nodeType !== NN.ELEMENT_NODE) return !!eN && tn(XN.parentNode(NN), nN, eN);
      for (let tN = NN.classList.length; tN--;) {
        const eN = NN.classList[tN];
        if (nN.test(eN)) return !0
      }
      return !!eN && tn(XN.parentNode(NN), nN, eN)
    }

    function On(NN, nN, eN, tN) {
      let ON;
      if (YN(NN)) {
        if (ON = NN, !XN.childNodes(ON).length) return !1
      } else {
        if (null === XN.parentElement(NN)) return !1;
        ON = XN.parentElement(NN)
      }
      try {
        if ("string" === typeof nN) {
          if (tN) {
            if (ON.closest(`.${nN}`)) return !0
          } else if (ON.classList.contains(nN)) return !0
        } else if (tn(ON, nN, tN)) return !0;
        if (eN)
          if (tN) {
            if (ON.closest(eN)) return !0
          } else if (ON.matches(eN)) return !0
      } catch (VN) {}
      return !1
    }

    function Vn(NN, nN) {
      const {
        doc: eN,
        mirror: tN,
        blockClass: ON,
        blockSelector: VN,
        needsMask: uN,
        inlineStylesheet: KN,
        maskInputOptions: FN = {},
        maskTextFn: fN,
        maskInputFn: rN,
        dataURLOptions: dN = {},
        inlineImages: LN,
        recordCanvas: BN,
        keepIframeSrcFn: jN,
        newlyAddedElement: TN = !1,
        cssCaptured: hN = !1
      } = nN, RN = function(NN, nN) {
        if (!nN.hasNode(NN)) return;
        const eN = nN.getId(NN);
        return 1 === eN ? void 0 : eN
      }(eN, tN);
      switch (NN.nodeType) {
        case NN.DOCUMENT_NODE:
          return "CSS1Compat" !== NN.compatMode ? {
            type: HN.Document,
            childNodes: [],
            compatMode: NN.compatMode
          } : {
            type: HN.Document,
            childNodes: []
          };
        case NN.DOCUMENT_TYPE_NODE:
          return {
            type: HN.DocumentType, name: NN.name, publicId: NN.publicId, systemId: NN.systemId, rootId: RN
          };
        case NN.ELEMENT_NODE:
          return function(NN, nN) {
            const {
              doc: eN,
              blockClass: tN,
              blockSelector: ON,
              inlineStylesheet: VN,
              maskInputOptions: uN = {},
              maskInputFn: KN,
              dataURLOptions: FN = {},
              inlineImages: fN,
              recordCanvas: rN,
              keepIframeSrcFn: dN,
              newlyAddedElement: LN = !1,
              rootId: BN
            } = nN, jN = function(NN, nN, eN) {
              try {
                if ("string" === typeof nN) {
                  if (NN.classList.contains(nN)) return !0
                } else
                  for (let eN = NN.classList.length; eN--;) {
                    const tN = NN.classList[eN];
                    if (nN.test(tN)) return !0
                  }
                if (eN) return NN.matches(eN)
              } catch (tN) {}
              return !1
            }(NN, tN, ON), TN = function(NN) {
              if (NN instanceof HTMLFormElement) return "form";
              const nN = sN(NN.tagName);
              return xN.test(nN) ? "div" : nN
            }(NN);
            let hN = {};
            const RN = NN.attributes.length;
            for (let HN = 0; HN < RN; HN++) {
              const nN = NN.attributes[HN];
              en(TN, nN.name, nN.value) || (hN[nN.name] = nn(eN, TN, sN(nN.name), nN.value))
            }
            if ("link" === TN && VN) {
              const nN = Array.from(eN.styleSheets).find((nN => nN.href === NN.href));
              let tN = null;
              nN && (tN = iN(nN)), tN && (delete hN.rel, delete hN.href, hN._cssText = tN)
            }
            if ("style" === TN && NN.sheet) {
              let nN = iN(NN.sheet);
              nN && (NN.childNodes.length > 1 && (nN = QN(nN, NN)), hN._cssText = nN)
            }
            if (["input", "textarea", "select"].includes(TN)) {
              const nN = NN.value,
                eN = NN.checked;
              "radio" !== hN.type && "checkbox" !== hN.type && "submit" !== hN.type && "button" !== hN.type && nN ? hN.value = GN({
                element: NN,
                type: oN(NN),
                tagName: TN,
                value: nN,
                maskInputOptions: uN,
                maskInputFn: KN
              }) : eN && (hN.checked = eN)
            }
            "option" === TN && (NN.selected && !uN.select ? hN.selected = !0 : delete hN.selected);
            "dialog" === TN && NN.open && (hN.rr_open_mode = NN.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === TN && rN)
              if ("2d" === NN.__context)(function(NN) {
                const nN = NN.getContext("2d");
                if (!nN) return !0;
                for (let eN = 0; eN < NN.width; eN += 50)
                  for (let tN = 0; tN < NN.height; tN += 50) {
                    const ON = nN.getImageData,
                      VN = cN in ON ? ON[cN] : ON;
                    if (new Uint32Array(VN.call(nN, eN, tN, Math.min(50, NN.width - eN), Math.min(50, NN.height - tN)).data.buffer).some((NN => 0 !== NN))) return !1
                  }
                return !0
              })(NN) || (hN.rr_dataURL = NN.toDataURL(FN.type, FN.quality));
              else if (!("__context" in NN)) {
              const nN = NN.toDataURL(FN.type, FN.quality),
                tN = eN.createElement("canvas");
              tN.width = NN.width, tN.height = NN.height;
              nN !== tN.toDataURL(FN.type, FN.quality) && (hN.rr_dataURL = nN)
            }
            if ("img" === TN && fN) {
              PN || (PN = eN.createElement("canvas"), EN = PN.getContext("2d"));
              const nN = NN,
                tN = nN.currentSrc || nN.getAttribute("src") || "<unknown-src>",
                ON = nN.crossOrigin,
                VN = () => {
                  nN.removeEventListener("load", VN);
                  try {
                    PN.width = nN.naturalWidth, PN.height = nN.naturalHeight, EN.drawImage(nN, 0, 0), hN.rr_dataURL = PN.toDataURL(FN.type, FN.quality)
                  } catch (NN) {
                    if ("anonymous" !== nN.crossOrigin) return nN.crossOrigin = "anonymous", void(nN.complete && 0 !== nN.naturalWidth ? VN() : nN.addEventListener("load", VN));
                    console.warn(`Cannot inline img src=${tN}! Error: ${NN}`)
                  }
                  "anonymous" === nN.crossOrigin && (ON ? hN.crossOrigin = ON : nN.removeAttribute("crossorigin"))
                };
              nN.complete && 0 !== nN.naturalWidth ? VN() : nN.addEventListener("load", VN)
            }
            if (["audio", "video"].includes(TN)) {
              const nN = hN;
              nN.rr_mediaState = NN.paused ? "paused" : "played", nN.rr_mediaCurrentTime = NN.currentTime, nN.rr_mediaPlaybackRate = NN.playbackRate, nN.rr_mediaMuted = NN.muted, nN.rr_mediaLoop = NN.loop, nN.rr_mediaVolume = NN.volume
            }
            LN || (NN.scrollLeft && (hN.rr_scrollLeft = NN.scrollLeft), NN.scrollTop && (hN.rr_scrollTop = NN.scrollTop));
            if (jN) {
              const {
                width: nN,
                height: eN
              } = NN.getBoundingClientRect();
              hN = {
                class: hN.class,
                rr_width: `${nN}px`,
                rr_height: `${eN}px`
              }
            }
            "iframe" !== TN || dN(hN.src) || (NN.contentDocument || (hN.rr_src = hN.src), delete hN.src);
            let XN;
            try {
              customElements.get(TN) && (XN = !0)
            } catch (YN) {}
            return {
              type: HN.Element,
              tagName: TN,
              attributes: hN,
              childNodes: [],
              isSVG: AN(NN) || void 0,
              needBlock: jN,
              rootId: BN,
              isCustom: XN
            }
          }(NN, {
            doc: eN,
            blockClass: ON,
            blockSelector: VN,
            inlineStylesheet: KN,
            maskInputOptions: FN,
            maskInputFn: rN,
            dataURLOptions: dN,
            inlineImages: LN,
            recordCanvas: BN,
            keepIframeSrcFn: jN,
            newlyAddedElement: TN,
            rootId: RN
          });
        case NN.TEXT_NODE:
          return function(NN, nN) {
            const {
              needsMask: eN,
              maskTextFn: tN,
              rootId: ON,
              cssCaptured: VN
            } = nN, uN = XN.parentNode(NN), KN = uN && uN.tagName;
            let FN = "";
            const fN = "STYLE" === KN || void 0,
              rN = "SCRIPT" === KN || void 0;
            rN ? FN = "SCRIPT_PLACEHOLDER" : VN || (FN = XN.textContent(NN), fN && FN && (FN = vN(FN, Nn(nN.doc))));
            !fN && !rN && FN && eN && (FN = tN ? tN(FN, XN.parentElement(NN)) : FN.replace(/[\S]/g, "*"));
            return {
              type: HN.Text,
              textContent: FN || "",
              rootId: ON
            }
          }(NN, {
            doc: eN,
            needsMask: uN,
            maskTextFn: fN,
            rootId: RN,
            cssCaptured: hN
          });
        case NN.CDATA_SECTION_NODE:
          return {
            type: HN.CDATA, textContent: "", rootId: RN
          };
        case NN.COMMENT_NODE:
          return {
            type: HN.Comment, textContent: XN.textContent(NN) || "", rootId: RN
          };
        default:
          return !1
      }
    }

    function un(NN) {
      return void 0 === NN || null === NN ? "" : NN.toLowerCase()
    }

    function Kn(NN) {
      return !0 === NN || "all" === NN ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === NN,
        headMetaDescKeywords: "all" === NN,
        headTitleMutations: "all" === NN
      } : NN || {}
    }

    function Hn(NN, nN) {
      const {
        doc: eN,
        mirror: tN,
        blockClass: ON,
        blockSelector: VN,
        maskTextClass: uN,
        maskTextSelector: KN,
        skipChild: FN = !1,
        inlineStylesheet: fN = !0,
        maskInputOptions: rN = {},
        maskTextFn: dN,
        maskInputFn: LN,
        slimDOMOptions: BN,
        dataURLOptions: jN = {},
        inlineImages: TN = !1,
        recordCanvas: hN = !1,
        onSerialize: RN,
        onIframeLoad: iN,
        iframeLoadTimeout: wN = 5e3,
        onStylesheetLoad: ZN,
        stylesheetLoadTimeout: bN = 5e3,
        keepIframeSrcFn: GN = () => !1,
        newlyAddedElement: sN = !1,
        cssCaptured: cN = !1
      } = nN;
      let {
        needsMask: oN
      } = nN, {
        preserveWhiteSpace: CN = !0
      } = nN;
      if (!oN) {
        oN = On(NN, uN, KN, void 0 === oN)
      }
      const MN = Vn(NN, {
        doc: eN,
        mirror: tN,
        blockClass: ON,
        blockSelector: VN,
        needsMask: oN,
        inlineStylesheet: fN,
        maskInputOptions: rN,
        maskTextFn: dN,
        maskInputFn: LN,
        dataURLOptions: jN,
        inlineImages: TN,
        recordCanvas: hN,
        keepIframeSrcFn: GN,
        newlyAddedElement: sN,
        cssCaptured: cN
      });
      if (!MN) return console.warn(NN, "not serialized"), null;
      let DN;
      DN = tN.hasNode(NN) ? tN.getId(NN) : function(NN, nN) {
        if (nN.comment && NN.type === HN.Comment) return !0;
        if (NN.type === HN.Element) {
          if (nN.script && ("script" === NN.tagName || "link" === NN.tagName && ("preload" === NN.attributes.rel && "script" === NN.attributes.as || "modulepreload" === NN.attributes.rel) || "link" === NN.tagName && "prefetch" === NN.attributes.rel && "string" === typeof NN.attributes.href && "js" === yN(NN.attributes.href))) return !0;
          if (nN.headFavicon && ("link" === NN.tagName && "shortcut icon" === NN.attributes.rel || "meta" === NN.tagName && (un(NN.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === un(NN.attributes.name) || "icon" === un(NN.attributes.rel) || "apple-touch-icon" === un(NN.attributes.rel) || "shortcut icon" === un(NN.attributes.rel)))) return !0;
          if ("meta" === NN.tagName) {
            if (nN.headMetaDescKeywords && un(NN.attributes.name).match(/^description|keywords$/)) return !0;
            if (nN.headMetaSocial && (un(NN.attributes.property).match(/^(og|twitter|fb):/) || un(NN.attributes.name).match(/^(og|twitter):/) || "pinterest" === un(NN.attributes.name))) return !0;
            if (nN.headMetaRobots && ("robots" === un(NN.attributes.name) || "googlebot" === un(NN.attributes.name) || "bingbot" === un(NN.attributes.name))) return !0;
            if (nN.headMetaHttpEquiv && void 0 !== NN.attributes["http-equiv"]) return !0;
            if (nN.headMetaAuthorship && ("author" === un(NN.attributes.name) || "generator" === un(NN.attributes.name) || "framework" === un(NN.attributes.name) || "publisher" === un(NN.attributes.name) || "progid" === un(NN.attributes.name) || un(NN.attributes.property).match(/^article:/) || un(NN.attributes.property).match(/^product:/))) return !0;
            if (nN.headMetaVerification && ("google-site-verification" === un(NN.attributes.name) || "yandex-verification" === un(NN.attributes.name) || "csrf-token" === un(NN.attributes.name) || "p:domain_verify" === un(NN.attributes.name) || "verify-v1" === un(NN.attributes.name) || "verification" === un(NN.attributes.name) || "shopify-checkout-api-token" === un(NN.attributes.name))) return !0
          }
        }
        return !1
      }(MN, BN) || !CN && MN.type === HN.Text && !MN.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : aN();
      const pN = Object.assign(MN, {
        id: DN
      });
      if (tN.add(NN, pN), -2 === DN) return null;
      RN && RN(NN);
      let vN = !FN;
      if (pN.type === HN.Element) {
        vN = vN && !pN.needBlock, delete pN.needBlock;
        const nN = XN.shadowRoot(NN);
        nN && JN(nN) && (pN.isShadowHost = !0)
      }
      if ((pN.type === HN.Document || pN.type === HN.Element) && vN) {
        BN.headWhitespace && pN.type === HN.Element && "head" === pN.tagName && (CN = !1);
        const nN = {
          doc: eN,
          mirror: tN,
          blockClass: ON,
          blockSelector: VN,
          needsMask: oN,
          maskTextClass: uN,
          maskTextSelector: KN,
          skipChild: FN,
          inlineStylesheet: fN,
          maskInputOptions: rN,
          maskTextFn: dN,
          maskInputFn: LN,
          slimDOMOptions: BN,
          dataURLOptions: jN,
          inlineImages: TN,
          recordCanvas: hN,
          preserveWhiteSpace: CN,
          onSerialize: RN,
          onIframeLoad: iN,
          iframeLoadTimeout: wN,
          onStylesheetLoad: ZN,
          stylesheetLoadTimeout: bN,
          keepIframeSrcFn: GN,
          cssCaptured: !1
        };
        if (pN.type === HN.Element && "textarea" === pN.tagName && void 0 !== pN.attributes.value);
        else {
          pN.type === HN.Element && void 0 !== pN.attributes._cssText && "string" === typeof pN.attributes._cssText && (nN.cssCaptured = !0);
          for (const eN of Array.from(XN.childNodes(NN))) {
            const NN = Hn(eN, nN);
            NN && pN.childNodes.push(NN)
          }
        }
        let gN = null;
        if (YN(NN) && (gN = XN.shadowRoot(NN)))
          for (const NN of Array.from(XN.childNodes(gN))) {
            const eN = Hn(NN, nN);
            eN && (JN(gN) && (eN.isShadow = !0), pN.childNodes.push(eN))
          }
      }
      const IN = XN.parentNode(NN);
      return IN && gN(IN) && JN(IN) && (pN.isShadow = !0), pN.type === HN.Element && "iframe" === pN.tagName && function(NN, nN, eN) {
        const tN = NN.contentWindow;
        if (!tN) return;
        let ON, VN = !1;
        try {
          ON = tN.document.readyState
        } catch (KN) {
          return
        }
        if ("complete" !== ON) {
          const tN = setTimeout((() => {
            VN || (nN(), VN = !0)
          }), eN);
          return void NN.addEventListener("load", (() => {
            clearTimeout(tN), VN = !0, nN()
          }))
        }
        const uN = "about:blank";
        if (tN.location.href !== uN || NN.src === uN || "" === NN.src) return setTimeout(nN, 0), NN.addEventListener("load", nN);
        NN.addEventListener("load", nN)
      }(NN, (() => {
        const nN = NN.contentDocument;
        if (nN && iN) {
          const eN = Hn(nN, {
            doc: nN,
            mirror: tN,
            blockClass: ON,
            blockSelector: VN,
            needsMask: oN,
            maskTextClass: uN,
            maskTextSelector: KN,
            skipChild: !1,
            inlineStylesheet: fN,
            maskInputOptions: rN,
            maskTextFn: dN,
            maskInputFn: LN,
            slimDOMOptions: BN,
            dataURLOptions: jN,
            inlineImages: TN,
            recordCanvas: hN,
            preserveWhiteSpace: CN,
            onSerialize: RN,
            onIframeLoad: iN,
            iframeLoadTimeout: wN,
            onStylesheetLoad: ZN,
            stylesheetLoadTimeout: bN,
            keepIframeSrcFn: GN
          });
          eN && iN(NN, eN)
        }
      }), wN), pN.type === HN.Element && "link" === pN.tagName && "string" === typeof pN.attributes.rel && ("stylesheet" === pN.attributes.rel || "preload" === pN.attributes.rel && "string" === typeof pN.attributes.href && "css" === yN(pN.attributes.href)) && function(NN, nN, eN) {
        let tN, ON = !1;
        try {
          tN = NN.sheet
        } catch (uN) {
          return
        }
        if (tN) return;
        const VN = setTimeout((() => {
          ON || (nN(), ON = !0)
        }), eN);
        NN.addEventListener("load", (() => {
          clearTimeout(VN), ON = !0, nN()
        }))
      }(NN, (() => {
        if (ZN) {
          const nN = Hn(NN, {
            doc: eN,
            mirror: tN,
            blockClass: ON,
            blockSelector: VN,
            needsMask: oN,
            maskTextClass: uN,
            maskTextSelector: KN,
            skipChild: !1,
            inlineStylesheet: fN,
            maskInputOptions: rN,
            maskTextFn: dN,
            maskInputFn: LN,
            slimDOMOptions: BN,
            dataURLOptions: jN,
            inlineImages: TN,
            recordCanvas: hN,
            preserveWhiteSpace: CN,
            onSerialize: RN,
            onIframeLoad: iN,
            iframeLoadTimeout: wN,
            onStylesheetLoad: ZN,
            stylesheetLoadTimeout: bN,
            keepIframeSrcFn: GN
          });
          nN && ZN(NN, nN)
        }
      }), bN), pN
    }
    const Fn = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      fn = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(NN) {
            NN.params.match(Fn) && (NN.params = NN.params.replace(Fn, "$1-$2"))
          }
        })
      },
      rn = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const NN = [];
          return {
            Rule: function(nN) {
              -1 === NN.indexOf(nN) && (NN.push(nN), nN.selectors.forEach((function(NN) {
                NN.includes(":hover") && (nN.selector += ",\n" + NN.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function dn(NN) {
      return NN && NN.__esModule && Object.prototype.hasOwnProperty.call(NN, "default") ? NN.default : NN
    }

    function Ln(NN) {
      if (NN.__esModule) return NN;
      var nN = NN.default;
      if ("function" == typeof nN) {
        var eN = function NN() {
          return this instanceof NN ? Reflect.construct(nN, arguments, this.constructor) : nN.apply(this, arguments)
        };
        eN.prototype = nN.prototype
      } else eN = {};
      return Object.defineProperty(eN, "__esModule", {
        value: !0
      }), Object.keys(NN).forEach((function(nN) {
        var tN = Object.getOwnPropertyDescriptor(NN, nN);
        Object.defineProperty(eN, nN, tN.get ? tN : {
          enumerable: !0,
          get: function() {
            return NN[nN]
          }
        })
      })), eN
    }
    var Bn, jn = {
      exports: {}
    };

    function Tn() {
      if (Bn) return jn.exports;
      Bn = 1;
      var NN = String,
        nN = function() {
          return {
            isColorSupported: !1,
            reset: NN,
            bold: NN,
            dim: NN,
            italic: NN,
            underline: NN,
            inverse: NN,
            hidden: NN,
            strikethrough: NN,
            black: NN,
            red: NN,
            green: NN,
            yellow: NN,
            blue: NN,
            magenta: NN,
            cyan: NN,
            white: NN,
            gray: NN,
            bgBlack: NN,
            bgRed: NN,
            bgGreen: NN,
            bgYellow: NN,
            bgBlue: NN,
            bgMagenta: NN,
            bgCyan: NN,
            bgWhite: NN
          }
        };
      return jn.exports = nN(), jn.exports.createColors = nN, jn.exports
    }
    const hn = Ln(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Rn, Xn;

    function Yn() {
      if (Xn) return Rn;
      Xn = 1;
      let NN = Tn(),
        nN = hn;
      class eN extends Error {
        constructor(NN, nN, tN, ON, VN, uN) {
          super(NN), this.name = "CssSyntaxError", this.reason = NN, VN && (this.file = VN), ON && (this.source = ON), uN && (this.plugin = uN), "undefined" !== typeof nN && "undefined" !== typeof tN && ("number" === typeof nN ? (this.line = nN, this.column = tN) : (this.line = nN.line, this.column = nN.column, this.endLine = tN.line, this.endColumn = tN.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eN)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eN) {
          if (!this.source) return "";
          let tN = this.source;
          null == eN && (eN = NN.isColorSupported), nN && eN && (tN = nN(tN));
          let ON, VN, uN = tN.split(/\r?\n/),
            KN = Math.max(this.line - 3, 0),
            HN = Math.min(this.line + 2, uN.length),
            FN = String(HN).length;
          if (eN) {
            let {
              bold: nN,
              gray: eN,
              red: tN
            } = NN.createColors(!0);
            ON = NN => nN(tN(NN)), VN = NN => eN(NN)
          } else ON = VN = NN => NN;
          return uN.slice(KN, HN).map(((NN, nN) => {
            let eN = KN + 1 + nN,
              tN = " " + (" " + eN).slice(-FN) + " | ";
            if (eN === this.line) {
              let nN = VN(tN.replace(/\d/g, " ")) + NN.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ON(">") + VN(tN) + NN + "\n " + nN + ON("^")
            }
            return " " + VN(tN) + NN
          })).join("\n")
        }
        toString() {
          let NN = this.showSourceCode();
          return NN && (NN = "\n\n" + NN + "\n"), this.name + ": " + this.message + NN
        }
      }
      return Rn = eN, eN.default = eN, Rn
    }
    var gn, Jn, wn, Zn, bn, Gn, sn, cn, yn, Cn, Mn, Dn, pn, vn, In, Sn, kn, Un, Qn, xn, an, Pn, En, mn, Wn, zn, qn, An, Ne, ne, ee, te, Oe, Ve, ue, Ke, He, Fe, fe, re, de, Le, Be, je, Te, he, Re, Xe, Ye, ge, Je, ie, we, Ze = {};

    function be() {
      return gn || (gn = 1, Ze.isClean = Symbol("isClean"), Ze.my = Symbol("my")), Ze
    }

    function Ge() {
      if (wn) return Jn;
      wn = 1;
      const NN = {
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
      class nN {
        constructor(NN) {
          this.builder = NN
        }
        atrule(NN, nN) {
          let eN = "@" + NN.name,
            tN = NN.params ? this.rawValue(NN, "params") : "";
          if ("undefined" !== typeof NN.raws.afterName ? eN += NN.raws.afterName : tN && (eN += " "), NN.nodes) this.block(NN, eN + tN);
          else {
            let ON = (NN.raws.between || "") + (nN ? ";" : "");
            this.builder(eN + tN + ON, NN)
          }
        }
        beforeAfter(NN, nN) {
          let eN;
          eN = "decl" === NN.type ? this.raw(NN, null, "beforeDecl") : "comment" === NN.type ? this.raw(NN, null, "beforeComment") : "before" === nN ? this.raw(NN, null, "beforeRule") : this.raw(NN, null, "beforeClose");
          let tN = NN.parent,
            ON = 0;
          for (; tN && "root" !== tN.type;) ON += 1, tN = tN.parent;
          if (eN.includes("\n")) {
            let nN = this.raw(NN, null, "indent");
            if (nN.length)
              for (let NN = 0; NN < ON; NN++) eN += nN
          }
          return eN
        }
        block(NN, nN) {
          let eN, tN = this.raw(NN, "between", "beforeOpen");
          this.builder(nN + tN + "{", NN, "start"), NN.nodes && NN.nodes.length ? (this.body(NN), eN = this.raw(NN, "after")) : eN = this.raw(NN, "after", "emptyBody"), eN && this.builder(eN), this.builder("}", NN, "end")
        }
        body(NN) {
          let nN = NN.nodes.length - 1;
          for (; nN > 0 && "comment" === NN.nodes[nN].type;) nN -= 1;
          let eN = this.raw(NN, "semicolon");
          for (let tN = 0; tN < NN.nodes.length; tN++) {
            let ON = NN.nodes[tN],
              VN = this.raw(ON, "before");
            VN && this.builder(VN), this.stringify(ON, nN !== tN || eN)
          }
        }
        comment(NN) {
          let nN = this.raw(NN, "left", "commentLeft"),
            eN = this.raw(NN, "right", "commentRight");
          this.builder("/*" + nN + NN.text + eN + "*/", NN)
        }
        decl(NN, nN) {
          let eN = this.raw(NN, "between", "colon"),
            tN = NN.prop + eN + this.rawValue(NN, "value");
          NN.important && (tN += NN.raws.important || " !important"), nN && (tN += ";"), this.builder(tN, NN)
        }
        document(NN) {
          this.body(NN)
        }
        raw(nN, eN, tN) {
          let ON;
          if (tN || (tN = eN), eN && (ON = nN.raws[eN], "undefined" !== typeof ON)) return ON;
          let VN = nN.parent;
          if ("before" === tN) {
            if (!VN || "root" === VN.type && VN.first === nN) return "";
            if (VN && "document" === VN.type) return ""
          }
          if (!VN) return NN[tN];
          let uN = nN.root();
          if (uN.rawCache || (uN.rawCache = {}), "undefined" !== typeof uN.rawCache[tN]) return uN.rawCache[tN];
          if ("before" === tN || "after" === tN) return this.beforeAfter(nN, tN);
          {
            let NN = "raw" + ((KN = tN)[0].toUpperCase() + KN.slice(1));
            this[NN] ? ON = this[NN](uN, nN) : uN.walk((NN => {
              if (ON = NN.raws[eN], "undefined" !== typeof ON) return !1
            }))
          }
          var KN;
          return "undefined" === typeof ON && (ON = NN[tN]), uN.rawCache[tN] = ON, ON
        }
        rawBeforeClose(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && NN.nodes.length > 0 && "undefined" !== typeof NN.raws.after) return nN = NN.raws.after, nN.includes("\n") && (nN = nN.replace(/[^\n]+$/, "")), !1
          })), nN && (nN = nN.replace(/\S/g, "")), nN
        }
        rawBeforeComment(NN, nN) {
          let eN;
          return NN.walkComments((NN => {
            if ("undefined" !== typeof NN.raws.before) return eN = NN.raws.before, eN.includes("\n") && (eN = eN.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eN ? eN = this.raw(nN, null, "beforeDecl") : eN && (eN = eN.replace(/\S/g, "")), eN
        }
        rawBeforeDecl(NN, nN) {
          let eN;
          return NN.walkDecls((NN => {
            if ("undefined" !== typeof NN.raws.before) return eN = NN.raws.before, eN.includes("\n") && (eN = eN.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eN ? eN = this.raw(nN, null, "beforeRule") : eN && (eN = eN.replace(/\S/g, "")), eN
        }
        rawBeforeOpen(NN) {
          let nN;
          return NN.walk((NN => {
            if ("decl" !== NN.type && (nN = NN.raws.between, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawBeforeRule(NN) {
          let nN;
          return NN.walk((eN => {
            if (eN.nodes && (eN.parent !== NN || NN.first !== eN) && "undefined" !== typeof eN.raws.before) return nN = eN.raws.before, nN.includes("\n") && (nN = nN.replace(/[^\n]+$/, "")), !1
          })), nN && (nN = nN.replace(/\S/g, "")), nN
        }
        rawColon(NN) {
          let nN;
          return NN.walkDecls((NN => {
            if ("undefined" !== typeof NN.raws.between) return nN = NN.raws.between.replace(/[^\s:]/g, ""), !1
          })), nN
        }
        rawEmptyBody(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && 0 === NN.nodes.length && (nN = NN.raws.after, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawIndent(NN) {
          if (NN.raws.indent) return NN.raws.indent;
          let nN;
          return NN.walk((eN => {
            let tN = eN.parent;
            if (tN && tN !== NN && tN.parent && tN.parent === NN && "undefined" !== typeof eN.raws.before) {
              let NN = eN.raws.before.split("\n");
              return nN = NN[NN.length - 1], nN = nN.replace(/\S/g, ""), !1
            }
          })), nN
        }
        rawSemicolon(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && NN.nodes.length && "decl" === NN.last.type && (nN = NN.raws.semicolon, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawValue(NN, nN) {
          let eN = NN[nN],
            tN = NN.raws[nN];
          return tN && tN.value === eN ? tN.raw : eN
        }
        root(NN) {
          this.body(NN), NN.raws.after && this.builder(NN.raws.after)
        }
        rule(NN) {
          this.block(NN, this.rawValue(NN, "selector")), NN.raws.ownSemicolon && this.builder(NN.raws.ownSemicolon, NN, "end")
        }
        stringify(NN, nN) {
          if (!this[NN.type]) throw new Error("Unknown AST node type " + NN.type + ". Maybe you need to change PostCSS stringifier.");
          this[NN.type](NN, nN)
        }
      }
      return Jn = nN, nN.default = nN, Jn
    }

    function se() {
      if (bn) return Zn;
      bn = 1;
      let NN = Ge();

      function nN(nN, eN) {
        new NN(eN).stringify(nN)
      }
      return Zn = nN, nN.default = nN, Zn
    }

    function ce() {
      if (sn) return Gn;
      sn = 1;
      let {
        isClean: NN,
        my: nN
      } = be(), eN = Yn(), tN = Ge(), ON = se();

      function VN(NN, nN) {
        let eN = new NN.constructor;
        for (let tN in NN) {
          if (!Object.prototype.hasOwnProperty.call(NN, tN)) continue;
          if ("proxyCache" === tN) continue;
          let ON = NN[tN],
            uN = typeof ON;
          "parent" === tN && "object" === uN ? nN && (eN[tN] = nN) : "source" === tN ? eN[tN] = ON : Array.isArray(ON) ? eN[tN] = ON.map((NN => VN(NN, eN))) : ("object" === uN && null !== ON && (ON = VN(ON)), eN[tN] = ON)
        }
        return eN
      }
      class uN {
        constructor() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[NN] = !1, this[nN] = !0;
          for (let NN in eN)
            if ("nodes" === NN) {
              this.nodes = [];
              for (let nN of eN[NN]) "function" === typeof nN.clone ? this.append(nN.clone()) : this.append(nN)
            } else this[NN] = eN[NN]
        }
        addToError(NN) {
          if (NN.postcssNode = this, NN.stack && this.source && /\n\s{4}at /.test(NN.stack)) {
            let nN = this.source;
            NN.stack = NN.stack.replace(/\n\s{4}at /, `$&${nN.input.from}:${nN.start.line}:${nN.start.column}$&`)
          }
          return NN
        }
        after(NN) {
          return this.parent.insertAfter(this, NN), this
        }
        assign() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let nN in NN) this[nN] = NN[nN];
          return this
        }
        before(NN) {
          return this.parent.insertBefore(this, NN), this
        }
        cleanRaws(NN) {
          delete this.raws.before, delete this.raws.after, NN || delete this.raws.between
        }
        clone() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = VN(this);
          for (let eN in NN) nN[eN] = NN[eN];
          return nN
        }
        cloneAfter() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = this.clone(NN);
          return this.parent.insertAfter(this, nN), nN
        }
        cloneBefore() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = this.clone(NN);
          return this.parent.insertBefore(this, nN), nN
        }
        error(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eN,
              start: tN
            } = this.rangeBy(nN);
            return this.source.input.error(NN, {
              column: tN.column,
              line: tN.line
            }, {
              column: eN.column,
              line: eN.line
            }, nN)
          }
          return new eN(NN)
        }
        getProxyProcessor() {
          return {
            get: (NN, nN) => "proxyOf" === nN ? NN : "root" === nN ? () => NN.root().toProxy() : NN[nN],
            set: (NN, nN, eN) => (NN[nN] === eN || (NN[nN] = eN, "prop" !== nN && "value" !== nN && "name" !== nN && "params" !== nN && "important" !== nN && "text" !== nN || NN.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[NN]) {
            this[NN] = !1;
            let nN = this;
            for (; nN = nN.parent;) nN[NN] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let NN = this.parent.index(this);
          return this.parent.nodes[NN + 1]
        }
        positionBy(NN, nN) {
          let eN = this.source.start;
          if (NN.index) eN = this.positionInside(NN.index, nN);
          else if (NN.word) {
            let tN = (nN = this.toString()).indexOf(NN.word); - 1 !== tN && (eN = this.positionInside(tN, nN))
          }
          return eN
        }
        positionInside(NN, nN) {
          let eN = nN || this.toString(),
            tN = this.source.start.column,
            ON = this.source.start.line;
          for (let VN = 0; VN < NN; VN++) "\n" === eN[VN] ? (tN = 1, ON += 1) : tN += 1;
          return {
            column: tN,
            line: ON
          }
        }
        prev() {
          if (!this.parent) return;
          let NN = this.parent.index(this);
          return this.parent.nodes[NN - 1]
        }
        rangeBy(NN) {
          let nN = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eN = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: nN.column + 1,
              line: nN.line
            };
          if (NN.word) {
            let tN = this.toString(),
              ON = tN.indexOf(NN.word); - 1 !== ON && (nN = this.positionInside(ON, tN), eN = this.positionInside(ON + NN.word.length, tN))
          } else NN.start ? nN = {
            column: NN.start.column,
            line: NN.start.line
          } : NN.index && (nN = this.positionInside(NN.index)), NN.end ? eN = {
            column: NN.end.column,
            line: NN.end.line
          } : "number" === typeof NN.endIndex ? eN = this.positionInside(NN.endIndex) : NN.index && (eN = this.positionInside(NN.index + 1));
          return (eN.line < nN.line || eN.line === nN.line && eN.column <= nN.column) && (eN = {
            column: nN.column + 1,
            line: nN.line
          }), {
            end: eN,
            start: nN
          }
        }
        raw(NN, nN) {
          return (new tN).raw(this, NN, nN)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tN = this,
              ON = !1;
            for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
            for (let NN of nN) NN === this ? ON = !0 : ON ? (this.parent.insertAfter(tN, NN), tN = NN) : this.parent.insertBefore(tN, NN);
            ON || this.remove()
          }
          return this
        }
        root() {
          let NN = this;
          for (; NN.parent && "document" !== NN.parent.type;) NN = NN.parent;
          return NN
        }
        toJSON(NN, nN) {
          let eN = {},
            tN = null == nN;
          nN = nN || new Map;
          let ON = 0;
          for (let VN in this) {
            if (!Object.prototype.hasOwnProperty.call(this, VN)) continue;
            if ("parent" === VN || "proxyCache" === VN) continue;
            let NN = this[VN];
            if (Array.isArray(NN)) eN[VN] = NN.map((NN => "object" === typeof NN && NN.toJSON ? NN.toJSON(null, nN) : NN));
            else if ("object" === typeof NN && NN.toJSON) eN[VN] = NN.toJSON(null, nN);
            else if ("source" === VN) {
              let tN = nN.get(NN.input);
              null == tN && (tN = ON, nN.set(NN.input, ON), ON++), eN[VN] = {
                end: NN.end,
                inputId: tN,
                start: NN.start
              }
            } else eN[VN] = NN
          }
          return tN && (eN.inputs = [...nN.keys()].map((NN => NN.toJSON()))), eN
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ON;
          NN.stringify && (NN = NN.stringify);
          let nN = "";
          return NN(this, (NN => {
            nN += NN
          })), nN
        }
        warn(NN, nN, eN) {
          let tN = {
            node: this
          };
          for (let ON in eN) tN[ON] = eN[ON];
          return NN.warn(nN, tN)
        }
        get proxyOf() {
          return this
        }
      }
      return Gn = uN, uN.default = uN, Gn
    }

    function oe() {
      if (yn) return cn;
      yn = 1;
      let NN = ce();
      class nN extends NN {
        constructor(NN) {
          NN && "undefined" !== typeof NN.value && "string" !== typeof NN.value && (NN = {
            ...NN,
            value: String(NN.value)
          }), super(NN), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return cn = nN, nN.default = nN, cn
    }

    function ye() {
      if (Mn) return Cn;
      Mn = 1;
      return Cn = {
        nanoid: function() {
          let NN = "",
            nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; nN--;) NN += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return NN
        },
        customAlphabet: function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eN = "",
              tN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nN;
            for (; tN--;) eN += NN[Math.random() * NN.length | 0];
            return eN
          }
        }
      }, Cn
    }

    function Ce() {
      if (pn) return Dn;
      pn = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = hn, {
        existsSync: eN,
        readFileSync: tN
      } = hn, {
        dirname: ON,
        join: VN
      } = hn;
      class uN {
        constructor(NN, nN) {
          if (!1 === nN.map) return;
          this.loadAnnotation(NN), this.inline = this.startWith(this.annotation, "data:");
          let eN = nN.map ? nN.map.prev : void 0,
            tN = this.loadMap(nN.from, eN);
          !this.mapFile && nN.from && (this.mapFile = nN.from), this.mapFile && (this.root = ON(this.mapFile)), tN && (this.text = tN)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new NN(this.text)), this.consumerCache
        }
        decodeInline(NN) {
          if (/^data:application\/json;charset=utf-?8,/.test(NN) || /^data:application\/json,/.test(NN)) return decodeURIComponent(NN.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(NN) || /^data:application\/json;base64,/.test(NN)) return nN = NN.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(nN, "base64").toString() : window.atob(nN);
          var nN;
          let eN = NN.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eN)
        }
        getAnnotationURL(NN) {
          return NN.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(NN) {
          return "object" === typeof NN && ("string" === typeof NN.mappings || "string" === typeof NN._mappings || Array.isArray(NN.sections))
        }
        loadAnnotation(NN) {
          let nN = NN.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!nN) return;
          let eN = NN.lastIndexOf(nN.pop()),
            tN = NN.indexOf("*/", eN);
          eN > -1 && tN > -1 && (this.annotation = this.getAnnotationURL(NN.substring(eN, tN)))
        }
        loadFile(NN) {
          if (this.root = ON(NN), eN(NN)) return this.mapFile = NN, tN(NN, "utf-8").toString().trim()
        }
        loadMap(eN, tN) {
          if (!1 === tN) return !1;
          if (tN) {
            if ("string" === typeof tN) return tN;
            if ("function" !== typeof tN) {
              if (tN instanceof NN) return nN.fromSourceMap(tN).toString();
              if (tN instanceof nN) return tN.toString();
              if (this.isMap(tN)) return JSON.stringify(tN);
              throw new Error("Unsupported previous source map format: " + tN.toString())
            } {
              let NN = tN(eN);
              if (NN) {
                let nN = this.loadFile(NN);
                if (!nN) throw new Error("Unable to load previous source map: " + NN.toString());
                return nN
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let NN = this.annotation;
              return eN && (NN = VN(ON(eN), NN)), this.loadFile(NN)
            }
          }
        }
        startWith(NN, nN) {
          return !!NN && NN.substr(0, nN.length) === nN
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Dn = uN, uN.default = uN, Dn
    }

    function Me() {
      if (In) return vn;
      In = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = hn, {
        fileURLToPath: eN,
        pathToFileURL: tN
      } = hn, {
        isAbsolute: ON,
        resolve: VN
      } = hn, {
        nanoid: uN
      } = ye(), KN = hn, HN = Yn(), FN = Ce(), fN = Symbol("fromOffsetCache"), rN = Boolean(NN && nN), dN = Boolean(VN && ON);
      class LN {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === NN || "undefined" === typeof NN || "object" === typeof NN && !NN.toString) throw new Error(`PostCSS received ${NN} instead of CSS string`);
          if (this.css = NN.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, nN.from && (!dN || /^\w+:\/\//.test(nN.from) || ON(nN.from) ? this.file = nN.from : this.file = VN(nN.from)), dN && rN) {
            let NN = new FN(this.css, nN);
            if (NN.text) {
              this.map = NN;
              let nN = NN.consumer().file;
              !this.file && nN && (this.file = this.mapResolve(nN))
            }
          }
          this.file || (this.id = "<input css " + uN(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(NN, nN, eN) {
          let ON, VN, uN, KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (nN && "object" === typeof nN) {
            let NN = nN,
              tN = eN;
            if ("number" === typeof NN.offset) {
              let tN = this.fromOffset(NN.offset);
              nN = tN.line, eN = tN.col
            } else nN = NN.line, eN = NN.column;
            if ("number" === typeof tN.offset) {
              let NN = this.fromOffset(tN.offset);
              VN = NN.line, uN = NN.col
            } else VN = tN.line, uN = tN.column
          } else if (!eN) {
            let NN = this.fromOffset(nN);
            nN = NN.line, eN = NN.col
          }
          let FN = this.origin(nN, eN, VN, uN);
          return ON = FN ? new HN(NN, void 0 === FN.endLine ? FN.line : {
            column: FN.column,
            line: FN.line
          }, void 0 === FN.endLine ? FN.column : {
            column: FN.endColumn,
            line: FN.endLine
          }, FN.source, FN.file, KN.plugin) : new HN(NN, void 0 === VN ? nN : {
            column: eN,
            line: nN
          }, void 0 === VN ? eN : {
            column: uN,
            line: VN
          }, this.css, this.file, KN.plugin), ON.input = {
            column: eN,
            endColumn: uN,
            endLine: VN,
            line: nN,
            source: this.css
          }, this.file && (tN && (ON.input.url = tN(this.file).toString()), ON.input.file = this.file), ON
        }
        fromOffset(NN) {
          let nN, eN;
          if (this[fN]) eN = this[fN];
          else {
            let NN = this.css.split("\n");
            eN = new Array(NN.length);
            let nN = 0;
            for (let tN = 0, ON = NN.length; tN < ON; tN++) eN[tN] = nN, nN += NN[tN].length + 1;
            this[fN] = eN
          }
          nN = eN[eN.length - 1];
          let tN = 0;
          if (NN >= nN) tN = eN.length - 1;
          else {
            let nN, ON = eN.length - 2;
            for (; tN < ON;)
              if (nN = tN + (ON - tN >> 1), NN < eN[nN]) ON = nN - 1;
              else {
                if (!(NN >= eN[nN + 1])) {
                  tN = nN;
                  break
                }
                tN = nN + 1
              }
          }
          return {
            col: NN - eN[tN] + 1,
            line: tN + 1
          }
        }
        mapResolve(NN) {
          return /^\w+:\/\//.test(NN) ? NN : VN(this.map.consumer().sourceRoot || this.map.root || ".", NN)
        }
        origin(NN, nN, VN, uN) {
          if (!this.map) return !1;
          let KN, HN, FN = this.map.consumer(),
            fN = FN.originalPositionFor({
              column: nN,
              line: NN
            });
          if (!fN.source) return !1;
          "number" === typeof VN && (KN = FN.originalPositionFor({
            column: uN,
            line: VN
          })), HN = ON(fN.source) ? tN(fN.source) : new URL(fN.source, this.map.consumer().sourceRoot || tN(this.map.mapFile));
          let rN = {
            column: fN.column,
            endColumn: KN && KN.column,
            endLine: KN && KN.line,
            line: fN.line,
            url: HN.toString()
          };
          if ("file:" === HN.protocol) {
            if (!eN) throw new Error("file: protocol is not available in this PostCSS build");
            rN.file = eN(HN)
          }
          let dN = FN.sourceContentFor(fN.source);
          return dN && (rN.source = dN), rN
        }
        toJSON() {
          let NN = {};
          for (let nN of ["hasBOM", "css", "file", "id"]) null != this[nN] && (NN[nN] = this[nN]);
          return this.map && (NN.map = {
            ...this.map
          }, NN.map.consumerCache && (NN.map.consumerCache = void 0)), NN
        }
        get from() {
          return this.file || this.id
        }
      }
      return vn = LN, LN.default = LN, KN && KN.registerInput && KN.registerInput(LN), vn
    }

    function De() {
      if (kn) return Sn;
      kn = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = hn, {
        dirname: eN,
        relative: tN,
        resolve: ON,
        sep: VN
      } = hn, {
        pathToFileURL: uN
      } = hn, KN = Me(), HN = Boolean(NN && nN), FN = Boolean(eN && ON && tN && VN);
      return Sn = class {
        constructor(NN, nN, eN, tN) {
          this.stringify = NN, this.mapOpts = eN.map || {}, this.root = nN, this.opts = eN, this.css = tN, this.originalCSS = tN, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let NN;
          NN = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let nN = "\n";
          this.css.includes("\r\n") && (nN = "\r\n"), this.css += nN + "/*# sourceMappingURL=" + NN + " */"
        }
        applyPrevMaps() {
          for (let nN of this.previous()) {
            let tN, ON = this.toUrl(this.path(nN.file)),
              VN = nN.root || eN(nN.file);
            !1 === this.mapOpts.sourcesContent ? (tN = new NN(nN.text), tN.sourcesContent && (tN.sourcesContent = null)) : tN = nN.consumer(), this.map.applySourceMap(tN, ON, this.toUrl(this.path(VN)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let NN;
              for (let nN = this.root.nodes.length - 1; nN >= 0; nN--) NN = this.root.nodes[nN], "comment" === NN.type && 0 === NN.text.indexOf("# sourceMappingURL=") && this.root.removeChild(nN)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), FN && HN && this.isMap()) return this.generateMap();
          {
            let NN = "";
            return this.stringify(this.root, (nN => {
              NN += nN
            })), [NN]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let NN = this.previous()[0].consumer();
            NN.file = this.outputFile(), this.map = nN.fromSourceMap(NN, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new nN({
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
          this.css = "", this.map = new nN({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let NN, eN, tN = 1,
            ON = 1,
            VN = "<no source>",
            uN = {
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
          this.stringify(this.root, ((nN, KN, HN) => {
            if (this.css += nN, KN && "end" !== HN && (uN.generated.line = tN, uN.generated.column = ON - 1, KN.source && KN.source.start ? (uN.source = this.sourcePath(KN), uN.original.line = KN.source.start.line, uN.original.column = KN.source.start.column - 1, this.map.addMapping(uN)) : (uN.source = VN, uN.original.line = 1, uN.original.column = 0, this.map.addMapping(uN))), NN = nN.match(/\n/g), NN ? (tN += NN.length, eN = nN.lastIndexOf("\n"), ON = nN.length - eN) : ON += nN.length, KN && "start" !== HN) {
              let NN = KN.parent || {
                raws: {}
              };
              ("decl" === KN.type || "atrule" === KN.type && !KN.nodes) && KN === NN.last && !NN.raws.semicolon || (KN.source && KN.source.end ? (uN.source = this.sourcePath(KN), uN.original.line = KN.source.end.line, uN.original.column = KN.source.end.column - 1, uN.generated.line = tN, uN.generated.column = ON - 2, this.map.addMapping(uN)) : (uN.source = VN, uN.original.line = 1, uN.original.column = 0, uN.generated.line = tN, uN.generated.column = ON - 1, this.map.addMapping(uN)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((NN => NN.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let NN = this.mapOpts.annotation;
          return ("undefined" === typeof NN || !0 === NN) && (!this.previous().length || this.previous().some((NN => NN.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((NN => NN.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(NN) {
          if (this.mapOpts.absolute) return NN;
          if (60 === NN.charCodeAt(0)) return NN;
          if (/^\w+:\/\//.test(NN)) return NN;
          let nN = this.memoizedPaths.get(NN);
          if (nN) return nN;
          let VN = this.opts.to ? eN(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (VN = eN(ON(VN, this.mapOpts.annotation)));
          let uN = tN(VN, NN);
          return this.memoizedPaths.set(NN, uN), uN
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((NN => {
              if (NN.source && NN.source.input.map) {
                let nN = NN.source.input.map;
                this.previousMaps.includes(nN) || this.previousMaps.push(nN)
              }
            }));
            else {
              let NN = new KN(this.originalCSS, this.opts);
              NN.map && this.previousMaps.push(NN.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let NN = {};
          if (this.root) this.root.walk((nN => {
            if (nN.source) {
              let eN = nN.source.input.from;
              if (eN && !NN[eN]) {
                NN[eN] = !0;
                let tN = this.usesFileUrls ? this.toFileUrl(eN) : this.toUrl(this.path(eN));
                this.map.setSourceContent(tN, nN.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let NN = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(NN, this.css)
          }
        }
        sourcePath(NN) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(NN.source.input.from) : this.toUrl(this.path(NN.source.input.from))
        }
        toBase64(NN) {
          return Buffer ? Buffer.from(NN).toString("base64") : window.btoa(unescape(encodeURIComponent(NN)))
        }
        toFileUrl(NN) {
          let nN = this.memoizedFileURLs.get(NN);
          if (nN) return nN;
          if (uN) {
            let nN = uN(NN).toString();
            return this.memoizedFileURLs.set(NN, nN), nN
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(NN) {
          let nN = this.memoizedURLs.get(NN);
          if (nN) return nN;
          "\\" === VN && (NN = NN.replace(/\\/g, "/"));
          let eN = encodeURI(NN).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(NN, eN), eN
        }
      }
    }

    function pe() {
      if (Qn) return Un;
      Qn = 1;
      let NN = ce();
      class nN extends NN {
        constructor(NN) {
          super(NN), this.type = "comment"
        }
      }
      return Un = nN, nN.default = nN, Un
    }

    function ve() {
      if (an) return xn;
      an = 1;
      let NN, nN, eN, tN, {
          isClean: ON,
          my: VN
        } = be(),
        uN = oe(),
        KN = pe(),
        HN = ce();

      function FN(NN) {
        return NN.map((NN => (NN.nodes && (NN.nodes = FN(NN.nodes)), delete NN.source, NN)))
      }

      function fN(NN) {
        if (NN[ON] = !1, NN.proxyOf.nodes)
          for (let nN of NN.proxyOf.nodes) fN(nN)
      }
      class rN extends HN {
        append() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          for (let tN of nN) {
            let NN = this.normalize(tN, this.last);
            for (let nN of NN) this.proxyOf.nodes.push(nN)
          }
          return this.markDirty(), this
        }
        cleanRaws(NN) {
          if (super.cleanRaws(NN), this.nodes)
            for (let nN of this.nodes) nN.cleanRaws(NN)
        }
        each(NN) {
          if (!this.proxyOf.nodes) return;
          let nN, eN, tN = this.getIterator();
          for (; this.indexes[tN] < this.proxyOf.nodes.length && (nN = this.indexes[tN], eN = NN(this.proxyOf.nodes[nN], nN), !1 !== eN);) this.indexes[tN] += 1;
          return delete this.indexes[tN], eN
        }
        every(NN) {
          return this.nodes.every(NN)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let NN = this.lastEach;
          return this.indexes[NN] = 0, NN
        }
        getProxyProcessor() {
          return {
            get: (NN, nN) => "proxyOf" === nN ? NN : NN[nN] ? "each" === nN || "string" === typeof nN && nN.startsWith("walk") ? function() {
              for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
              return NN[nN](...tN.map((NN => "function" === typeof NN ? (nN, eN) => NN(nN.toProxy(), eN) : NN)))
            } : "every" === nN || "some" === nN ? eN => NN[nN]((function(NN) {
              for (var nN = arguments.length, tN = new Array(nN > 1 ? nN - 1 : 0), ON = 1; ON < nN; ON++) tN[ON - 1] = arguments[ON];
              return eN(NN.toProxy(), ...tN)
            })) : "root" === nN ? () => NN.root().toProxy() : "nodes" === nN ? NN.nodes.map((NN => NN.toProxy())) : "first" === nN || "last" === nN ? NN[nN].toProxy() : NN[nN] : NN[nN],
            set: (NN, nN, eN) => (NN[nN] === eN || (NN[nN] = eN, "name" !== nN && "params" !== nN && "selector" !== nN || NN.markDirty()), !0)
          }
        }
        index(NN) {
          return "number" === typeof NN ? NN : (NN.proxyOf && (NN = NN.proxyOf), this.proxyOf.nodes.indexOf(NN))
        }
        insertAfter(NN, nN) {
          let eN, tN = this.index(NN),
            ON = this.normalize(nN, this.proxyOf.nodes[tN]).reverse();
          tN = this.index(NN);
          for (let VN of ON) this.proxyOf.nodes.splice(tN + 1, 0, VN);
          for (let VN in this.indexes) eN = this.indexes[VN], tN < eN && (this.indexes[VN] = eN + ON.length);
          return this.markDirty(), this
        }
        insertBefore(NN, nN) {
          let eN, tN = this.index(NN),
            ON = 0 === tN && "prepend",
            VN = this.normalize(nN, this.proxyOf.nodes[tN], ON).reverse();
          tN = this.index(NN);
          for (let uN of VN) this.proxyOf.nodes.splice(tN, 0, uN);
          for (let uN in this.indexes) eN = this.indexes[uN], tN <= eN && (this.indexes[uN] = eN + VN.length);
          return this.markDirty(), this
        }
        normalize(tN, HN) {
          if ("string" === typeof tN) tN = FN(NN(tN).nodes);
          else if ("undefined" === typeof tN) tN = [];
          else if (Array.isArray(tN)) {
            tN = tN.slice(0);
            for (let NN of tN) NN.parent && NN.parent.removeChild(NN, "ignore")
          } else if ("root" === tN.type && "document" !== this.type) {
            tN = tN.nodes.slice(0);
            for (let NN of tN) NN.parent && NN.parent.removeChild(NN, "ignore")
          } else if (tN.type) tN = [tN];
          else if (tN.prop) {
            if ("undefined" === typeof tN.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tN.value && (tN.value = String(tN.value)), tN = [new uN(tN)]
          } else if (tN.selector) tN = [new nN(tN)];
          else if (tN.name) tN = [new eN(tN)];
          else {
            if (!tN.text) throw new Error("Unknown node type in node creation");
            tN = [new KN(tN)]
          }
          return tN.map((NN => (NN[VN] || rN.rebuild(NN), (NN = NN.proxyOf).parent && NN.parent.removeChild(NN), NN[ON] && fN(NN), "undefined" === typeof NN.raws.before && HN && "undefined" !== typeof HN.raws.before && (NN.raws.before = HN.raws.before.replace(/\S/g, "")), NN.parent = this.proxyOf, NN)))
        }
        prepend() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          nN = nN.reverse();
          for (let tN of nN) {
            let NN = this.normalize(tN, this.first, "prepend").reverse();
            for (let nN of NN) this.proxyOf.nodes.unshift(nN);
            for (let nN in this.indexes) this.indexes[nN] = this.indexes[nN] + NN.length
          }
          return this.markDirty(), this
        }
        push(NN) {
          return NN.parent = this, this.proxyOf.nodes.push(NN), this
        }
        removeAll() {
          for (let NN of this.proxyOf.nodes) NN.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(NN) {
          let nN;
          NN = this.index(NN), this.proxyOf.nodes[NN].parent = void 0, this.proxyOf.nodes.splice(NN, 1);
          for (let eN in this.indexes) nN = this.indexes[eN], nN >= NN && (this.indexes[eN] = nN - 1);
          return this.markDirty(), this
        }
        replaceValues(NN, nN, eN) {
          return eN || (eN = nN, nN = {}), this.walkDecls((tN => {
            nN.props && !nN.props.includes(tN.prop) || nN.fast && !tN.value.includes(nN.fast) || (tN.value = tN.value.replace(NN, eN))
          })), this.markDirty(), this
        }
        some(NN) {
          return this.nodes.some(NN)
        }
        walk(NN) {
          return this.each(((nN, eN) => {
            let tN;
            try {
              tN = NN(nN, eN)
            } catch (ON) {
              throw nN.addToError(ON)
            }
            return !1 !== tN && nN.walk && (tN = nN.walk(NN)), tN
          }))
        }
        walkAtRules(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("atrule" === eN.type && NN.test(eN.name)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("atrule" === eN.type && eN.name === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("atrule" === NN.type) return nN(NN, eN)
          })))
        }
        walkComments(NN) {
          return this.walk(((nN, eN) => {
            if ("comment" === nN.type) return NN(nN, eN)
          }))
        }
        walkDecls(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("decl" === eN.type && NN.test(eN.prop)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("decl" === eN.type && eN.prop === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("decl" === NN.type) return nN(NN, eN)
          })))
        }
        walkRules(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("rule" === eN.type && NN.test(eN.selector)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("rule" === eN.type && eN.selector === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("rule" === NN.type) return nN(NN, eN)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return rN.registerParse = nN => {
        NN = nN
      }, rN.registerRule = NN => {
        nN = NN
      }, rN.registerAtRule = NN => {
        eN = NN
      }, rN.registerRoot = NN => {
        tN = NN
      }, xn = rN, rN.default = rN, rN.rebuild = NN => {
        "atrule" === NN.type ? Object.setPrototypeOf(NN, eN.prototype) : "rule" === NN.type ? Object.setPrototypeOf(NN, nN.prototype) : "decl" === NN.type ? Object.setPrototypeOf(NN, uN.prototype) : "comment" === NN.type ? Object.setPrototypeOf(NN, KN.prototype) : "root" === NN.type && Object.setPrototypeOf(NN, tN.prototype), NN[VN] = !0, NN.nodes && NN.nodes.forEach((NN => {
          rN.rebuild(NN)
        }))
      }, xn
    }

    function Ie() {
      if (En) return Pn;
      En = 1;
      let NN, nN, eN = ve();
      class tN extends eN {
        constructor(NN) {
          super({
            type: "document",
            ...NN
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new NN(new nN, this, eN).stringify()
        }
      }
      return tN.registerLazyResult = nN => {
        NN = nN
      }, tN.registerProcessor = NN => {
        nN = NN
      }, Pn = tN, tN.default = tN, Pn
    }

    function Se() {
      if (Wn) return mn;
      Wn = 1;
      let NN = {};
      return mn = function(nN) {
        NN[nN] || (NN[nN] = !0, "undefined" !== typeof console && console.warn && console.warn(nN))
      }
    }

    function ke() {
      if (qn) return zn;
      qn = 1;
      class NN {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = NN, nN.node && nN.node.source) {
            let NN = nN.node.rangeBy(nN);
            this.line = NN.start.line, this.column = NN.start.column, this.endLine = NN.end.line, this.endColumn = NN.end.column
          }
          for (let eN in nN) this[eN] = nN[eN]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return zn = NN, NN.default = NN, zn
    }

    function Ue() {
      if (Ne) return An;
      Ne = 1;
      let NN = ke();
      class nN {
        constructor(NN, nN, eN) {
          this.processor = NN, this.messages = [], this.root = nN, this.opts = eN, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eN.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eN.plugin = this.lastPlugin.postcssPlugin);
          let tN = new NN(nN, eN);
          return this.messages.push(tN), tN
        }
        warnings() {
          return this.messages.filter((NN => "warning" === NN.type))
        }
        get content() {
          return this.css
        }
      }
      return An = nN, nN.default = nN, An
    }

    function Qe() {
      if (Oe) return te;
      Oe = 1;
      let NN = ve();
      class nN extends NN {
        constructor(NN) {
          super(NN), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return te = nN, nN.default = nN, NN.registerAtRule(nN), te
    }

    function le() {
      if (ue) return Ve;
      ue = 1;
      let NN, nN, eN = ve();
      class tN extends eN {
        constructor(NN) {
          super(NN), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(NN, nN, eN) {
          let tN = super.normalize(NN);
          if (nN)
            if ("prepend" === eN) this.nodes.length > 1 ? nN.raws.before = this.nodes[1].raws.before : delete nN.raws.before;
            else if (this.first !== nN)
            for (let ON of tN) ON.raws.before = nN.raws.before;
          return tN
        }
        removeChild(NN, nN) {
          let eN = this.index(NN);
          return !nN && 0 === eN && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eN].raws.before), super.removeChild(NN)
        }
        toResult() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new NN(new nN, this, eN).stringify()
        }
      }
      return tN.registerLazyResult = nN => {
        NN = nN
      }, tN.registerProcessor = NN => {
        nN = NN
      }, Ve = tN, tN.default = tN, eN.registerRoot(tN), Ve
    }

    function xe() {
      if (He) return Ke;
      He = 1;
      let NN = {
        comma: nN => NN.split(nN, [","], !0),
        space: nN => NN.split(nN, [" ", "\n", "\t"]),
        split(NN, nN, eN) {
          let tN = [],
            ON = "",
            VN = !1,
            uN = 0,
            KN = !1,
            HN = "",
            FN = !1;
          for (let fN of NN) FN ? FN = !1 : "\\" === fN ? FN = !0 : KN ? fN === HN && (KN = !1) : '"' === fN || "'" === fN ? (KN = !0, HN = fN) : "(" === fN ? uN += 1 : ")" === fN ? uN > 0 && (uN -= 1) : 0 === uN && nN.includes(fN) && (VN = !0), VN ? ("" !== ON && tN.push(ON.trim()), ON = "", VN = !1) : ON += fN;
          return (eN || "" !== ON) && tN.push(ON.trim()), tN
        }
      };
      return Ke = NN, NN.default = NN, Ke
    }

    function ae() {
      if (fe) return Fe;
      fe = 1;
      let NN = ve(),
        nN = xe();
      class eN extends NN {
        constructor(NN) {
          super(NN), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return nN.comma(this.selector)
        }
        set selectors(NN) {
          let nN = this.selector ? this.selector.match(/,\s*/) : null,
            eN = nN ? nN[0] : "," + this.raw("between", "beforeOpen");
          this.selector = NN.join(eN)
        }
      }
      return Fe = eN, eN.default = eN, NN.registerRule(eN), Fe
    }

    function Pe() {
      if (de) return re;
      de = 1;
      let NN = oe(),
        nN = function() {
          if (ee) return ne;
          ee = 1;
          const NN = "'".charCodeAt(0),
            nN = '"'.charCodeAt(0),
            eN = "\\".charCodeAt(0),
            tN = "/".charCodeAt(0),
            ON = "\n".charCodeAt(0),
            VN = " ".charCodeAt(0),
            uN = "\f".charCodeAt(0),
            KN = "\t".charCodeAt(0),
            HN = "\r".charCodeAt(0),
            FN = "[".charCodeAt(0),
            fN = "]".charCodeAt(0),
            rN = "(".charCodeAt(0),
            dN = ")".charCodeAt(0),
            LN = "{".charCodeAt(0),
            BN = "}".charCodeAt(0),
            jN = ";".charCodeAt(0),
            TN = "*".charCodeAt(0),
            hN = ":".charCodeAt(0),
            RN = "@".charCodeAt(0),
            XN = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YN = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gN = /.[\r\n"'(/\\]/,
            JN = /[\da-f]/i;
          return ne = function(iN) {
            let wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              pN = iN.css.valueOf(),
              vN = DN.ignoreErrors,
              IN = pN.length,
              SN = 0,
              kN = [],
              UN = [];

            function QN(NN) {
              throw iN.error("Unclosed " + NN, SN)
            }
            return {
              back: function(NN) {
                UN.push(NN)
              },
              endOfFile: function() {
                return 0 === UN.length && SN >= IN
              },
              nextToken: function(iN) {
                if (UN.length) return UN.pop();
                if (SN >= IN) return;
                let DN = !!iN && iN.ignoreUnclosed;
                switch (wN = pN.charCodeAt(SN), wN) {
                  case ON:
                  case VN:
                  case KN:
                  case HN:
                  case uN:
                    ZN = SN;
                    do {
                      ZN += 1, wN = pN.charCodeAt(ZN)
                    } while (wN === VN || wN === ON || wN === KN || wN === HN || wN === uN);
                    MN = ["space", pN.slice(SN, ZN)], SN = ZN - 1;
                    break;
                  case FN:
                  case fN:
                  case LN:
                  case BN:
                  case hN:
                  case jN:
                  case dN: {
                    let NN = String.fromCharCode(wN);
                    MN = [NN, NN, SN];
                    break
                  }
                  case rN:
                    if (yN = kN.length ? kN.pop()[1] : "", CN = pN.charCodeAt(SN + 1), "url" === yN && CN !== NN && CN !== nN && CN !== VN && CN !== ON && CN !== KN && CN !== uN && CN !== HN) {
                      ZN = SN;
                      do {
                        if (cN = !1, ZN = pN.indexOf(")", ZN + 1), -1 === ZN) {
                          if (vN || DN) {
                            ZN = SN;
                            break
                          }
                          QN("bracket")
                        }
                        for (oN = ZN; pN.charCodeAt(oN - 1) === eN;) oN -= 1, cN = !cN
                      } while (cN);
                      MN = ["brackets", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN
                    } else ZN = pN.indexOf(")", SN + 1), GN = pN.slice(SN, ZN + 1), -1 === ZN || gN.test(GN) ? MN = ["(", "(", SN] : (MN = ["brackets", GN, SN, ZN], SN = ZN);
                    break;
                  case NN:
                  case nN:
                    bN = wN === NN ? "'" : '"', ZN = SN;
                    do {
                      if (cN = !1, ZN = pN.indexOf(bN, ZN + 1), -1 === ZN) {
                        if (vN || DN) {
                          ZN = SN + 1;
                          break
                        }
                        QN("string")
                      }
                      for (oN = ZN; pN.charCodeAt(oN - 1) === eN;) oN -= 1, cN = !cN
                    } while (cN);
                    MN = ["string", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  case RN:
                    XN.lastIndex = SN + 1, XN.test(pN), ZN = 0 === XN.lastIndex ? pN.length - 1 : XN.lastIndex - 2, MN = ["at-word", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  case eN:
                    for (ZN = SN, sN = !0; pN.charCodeAt(ZN + 1) === eN;) ZN += 1, sN = !sN;
                    if (wN = pN.charCodeAt(ZN + 1), sN && wN !== tN && wN !== VN && wN !== ON && wN !== KN && wN !== HN && wN !== uN && (ZN += 1, JN.test(pN.charAt(ZN)))) {
                      for (; JN.test(pN.charAt(ZN + 1));) ZN += 1;
                      pN.charCodeAt(ZN + 1) === VN && (ZN += 1)
                    }
                    MN = ["word", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  default:
                    wN === tN && pN.charCodeAt(SN + 1) === TN ? (ZN = pN.indexOf("*/", SN + 2) + 1, 0 === ZN && (vN || DN ? ZN = pN.length : QN("comment")), MN = ["comment", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN) : (YN.lastIndex = SN + 1, YN.test(pN), ZN = 0 === YN.lastIndex ? pN.length - 1 : YN.lastIndex - 2, MN = ["word", pN.slice(SN, ZN + 1), SN, ZN], kN.push(MN), SN = ZN)
                }
                return SN++, MN
              },
              position: function() {
                return SN
              }
            }
          }, ne
        }(),
        eN = pe(),
        tN = Qe(),
        ON = le(),
        VN = ae();
      const uN = {
        empty: !0,
        space: !0
      };
      return re = class {
        constructor(NN) {
          this.input = NN, this.root = new ON, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: NN,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(NN) {
          let nN, eN, ON, VN = new tN;
          VN.name = NN[1].slice(1), "" === VN.name && this.unnamedAtrule(VN, NN), this.init(VN, NN[2]);
          let uN = !1,
            KN = !1,
            HN = [],
            FN = [];
          for (; !this.tokenizer.endOfFile();) {
            if (nN = (NN = this.tokenizer.nextToken())[0], "(" === nN || "[" === nN ? FN.push("(" === nN ? ")" : "]") : "{" === nN && FN.length > 0 ? FN.push("}") : nN === FN[FN.length - 1] && FN.pop(), 0 === FN.length) {
              if (";" === nN) {
                VN.source.end = this.EY(NN[2]), VN.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === nN) {
                KN = !0;
                break
              }
              if ("}" === nN) {
                if (HN.length > 0) {
                  for (ON = HN.length - 1, eN = HN[ON]; eN && "space" === eN[0];) eN = HN[--ON];
                  eN && (VN.source.end = this.EY(eN[3] || eN[2]), VN.source.end.offset++)
                }
                this.end(NN);
                break
              }
              HN.push(NN)
            } else HN.push(NN);
            if (this.tokenizer.endOfFile()) {
              uN = !0;
              break
            }
          }
          VN.raws.between = this.spacesAndCommentsFromEnd(HN), HN.length ? (VN.raws.afterName = this.spacesAndCommentsFromStart(HN), this.raw(VN, "params", HN), uN && (NN = HN[HN.length - 1], VN.source.end = this.EY(NN[3] || NN[2]), VN.source.end.offset++, this.spaces = VN.raws.between, VN.raws.between = "")) : (VN.raws.afterName = "", VN.params = ""), KN && (VN.nodes = [], this.current = VN)
        }
        checkMissedSemicolon(NN) {
          let nN = this.colon(NN);
          if (!1 === nN) return;
          let eN, tN = 0;
          for (let ON = nN - 1; ON >= 0 && (eN = NN[ON], "space" === eN[0] || (tN += 1, 2 !== tN)); ON--);
          throw this.input.error("Missed semicolon", "word" === eN[0] ? eN[3] + 1 : eN[2])
        }
        colon(NN) {
          let nN, eN, tN, ON = 0;
          for (let [VN, uN] of NN.entries()) {
            if (nN = uN, eN = nN[0], "(" === eN && (ON += 1), ")" === eN && (ON -= 1), 0 === ON && ":" === eN) {
              if (tN) {
                if ("word" === tN[0] && "progid" === tN[1]) continue;
                return VN
              }
              this.doubleColon(nN)
            }
            tN = nN
          }
          return !1
        }
        comment(NN) {
          let nN = new eN;
          this.init(nN, NN[2]), nN.source.end = this.EY(NN[3] || NN[2]), nN.source.end.offset++;
          let tN = NN[1].slice(2, -2);
          if (/^\s*$/.test(tN)) nN.text = "", nN.raws.left = tN, nN.raws.right = "";
          else {
            let NN = tN.match(/^(\s*)([^]*\S)(\s*)$/);
            nN.text = NN[2], nN.raws.left = NN[1], nN.raws.right = NN[3]
          }
        }
        createTokenizer() {
          this.tokenizer = nN(this.input)
        }
        decl(nN, eN) {
          let tN = new NN;
          this.init(tN, nN[0][2]);
          let ON, VN = nN[nN.length - 1];
          for (";" === VN[0] && (this.semicolon = !0, nN.pop()), tN.source.end = this.EY(VN[3] || VN[2] || function(NN) {
              for (let nN = NN.length - 1; nN >= 0; nN--) {
                let eN = NN[nN],
                  tN = eN[3] || eN[2];
                if (tN) return tN
              }
            }(nN)), tN.source.end.offset++;
            "word" !== nN[0][0];) 1 === nN.length && this.unknownWord(nN), tN.raws.before += nN.shift()[1];
          for (tN.source.start = this.EY(nN[0][2]), tN.prop = ""; nN.length;) {
            let NN = nN[0][0];
            if (":" === NN || "space" === NN || "comment" === NN) break;
            tN.prop += nN.shift()[1]
          }
          for (tN.raws.between = ""; nN.length;) {
            if (ON = nN.shift(), ":" === ON[0]) {
              tN.raws.between += ON[1];
              break
            }
            "word" === ON[0] && /\w/.test(ON[1]) && this.unknownWord([ON]), tN.raws.between += ON[1]
          }
          "_" !== tN.prop[0] && "*" !== tN.prop[0] || (tN.raws.before += tN.prop[0], tN.prop = tN.prop.slice(1));
          let uN, KN = [];
          for (; nN.length && (uN = nN[0][0], "space" === uN || "comment" === uN);) KN.push(nN.shift());
          this.precheckMissedSemicolon(nN);
          for (let NN = nN.length - 1; NN >= 0; NN--) {
            if (ON = nN[NN], "!important" === ON[1].toLowerCase()) {
              tN.important = !0;
              let eN = this.stringFrom(nN, NN);
              eN = this.spacesFromEnd(nN) + eN, " !important" !== eN && (tN.raws.important = eN);
              break
            }
            if ("important" === ON[1].toLowerCase()) {
              let eN = nN.slice(0),
                ON = "";
              for (let nN = NN; nN > 0; nN--) {
                let NN = eN[nN][0];
                if (0 === ON.trim().indexOf("!") && "space" !== NN) break;
                ON = eN.pop()[1] + ON
              }
              0 === ON.trim().indexOf("!") && (tN.important = !0, tN.raws.important = ON, nN = eN)
            }
            if ("space" !== ON[0] && "comment" !== ON[0]) break
          }
          nN.some((NN => "space" !== NN[0] && "comment" !== NN[0])) && (tN.raws.between += KN.map((NN => NN[1])).join(""), KN = []), this.raw(tN, "value", KN.concat(nN), eN), tN.value.includes(":") && !eN && this.checkMissedSemicolon(nN)
        }
        doubleColon(NN) {
          throw this.input.error("Double colon", {
            offset: NN[2]
          }, {
            offset: NN[2] + NN[1].length
          })
        }
        emptyRule(NN) {
          let nN = new VN;
          this.init(nN, NN[2]), nN.selector = "", nN.raws.between = "", this.current = nN
        }
        end(NN) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.EY(NN[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(NN)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.EY(this.tokenizer.position())
        }
        freeSemicolon(NN) {
          if (this.spaces += NN[1], this.current.nodes) {
            let NN = this.current.nodes[this.current.nodes.length - 1];
            NN && "rule" === NN.type && !NN.raws.ownSemicolon && (NN.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        EY(NN) {
          let nN = this.input.fromOffset(NN);
          return {
            column: nN.col,
            line: nN.line,
            offset: NN
          }
        }
        init(NN, nN) {
          this.current.push(NN), NN.source = {
            input: this.input,
            start: this.EY(nN)
          }, NN.raws.before = this.spaces, this.spaces = "", "comment" !== NN.type && (this.semicolon = !1)
        }
        other(NN) {
          let nN = !1,
            eN = null,
            tN = !1,
            ON = null,
            VN = [],
            uN = NN[1].startsWith("--"),
            KN = [],
            HN = NN;
          for (; HN;) {
            if (eN = HN[0], KN.push(HN), "(" === eN || "[" === eN) ON || (ON = HN), VN.push("(" === eN ? ")" : "]");
            else if (uN && tN && "{" === eN) ON || (ON = HN), VN.push("}");
            else if (0 === VN.length) {
              if (";" === eN) {
                if (tN) return void this.decl(KN, uN);
                break
              }
              if ("{" === eN) return void this.rule(KN);
              if ("}" === eN) {
                this.tokenizer.back(KN.pop()), nN = !0;
                break
              }
              ":" === eN && (tN = !0)
            } else eN === VN[VN.length - 1] && (VN.pop(), 0 === VN.length && (ON = null));
            HN = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (nN = !0), VN.length > 0 && this.unclosedBracket(ON), nN && tN) {
            if (!uN)
              for (; KN.length && (HN = KN[KN.length - 1][0], "space" === HN || "comment" === HN);) this.tokenizer.back(KN.pop());
            this.decl(KN, uN)
          } else this.unknownWord(KN)
        }
        parse() {
          let NN;
          for (; !this.tokenizer.endOfFile();) switch (NN = this.tokenizer.nextToken(), NN[0]) {
            case "space":
              this.spaces += NN[1];
              break;
            case ";":
              this.freeSemicolon(NN);
              break;
            case "}":
              this.end(NN);
              break;
            case "comment":
              this.comment(NN);
              break;
            case "at-word":
              this.atrule(NN);
              break;
            case "{":
              this.emptyRule(NN);
              break;
            default:
              this.other(NN)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(NN, nN, eN, tN) {
          let ON, VN, KN, HN, FN = eN.length,
            fN = "",
            rN = !0;
          for (let dN = 0; dN < FN; dN += 1) ON = eN[dN], VN = ON[0], "space" !== VN || dN !== FN - 1 || tN ? "comment" === VN ? (HN = eN[dN - 1] ? eN[dN - 1][0] : "empty", KN = eN[dN + 1] ? eN[dN + 1][0] : "empty", uN[HN] || uN[KN] || "," === fN.slice(-1) ? rN = !1 : fN += ON[1]) : fN += ON[1] : rN = !1;
          if (!rN) {
            let tN = eN.reduce(((NN, nN) => NN + nN[1]), "");
            NN.raws[nN] = {
              raw: tN,
              value: fN
            }
          }
          NN[nN] = fN
        }
        rule(NN) {
          NN.pop();
          let nN = new VN;
          this.init(nN, NN[0][2]), nN.raws.between = this.spacesAndCommentsFromEnd(NN), this.raw(nN, "selector", NN), this.current = nN
        }
        spacesAndCommentsFromEnd(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[NN.length - 1][0], "space" === nN || "comment" === nN);) eN = NN.pop()[1] + eN;
          return eN
        }
        spacesAndCommentsFromStart(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[0][0], "space" === nN || "comment" === nN);) eN += NN.shift()[1];
          return eN
        }
        spacesFromEnd(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[NN.length - 1][0], "space" === nN);) eN = NN.pop()[1] + eN;
          return eN
        }
        stringFrom(NN, nN) {
          let eN = "";
          for (let tN = nN; tN < NN.length; tN++) eN += NN[tN][1];
          return NN.splice(nN, NN.length - nN), eN
        }
        unclosedBlock() {
          let NN = this.current.source.start;
          throw this.input.error("Unclosed block", NN.line, NN.column)
        }
        unclosedBracket(NN) {
          throw this.input.error("Unclosed bracket", {
            offset: NN[2]
          }, {
            offset: NN[2] + 1
          })
        }
        unexpectedClose(NN) {
          throw this.input.error("Unexpected }", {
            offset: NN[2]
          }, {
            offset: NN[2] + 1
          })
        }
        unknownWord(NN) {
          throw this.input.error("Unknown word", {
            offset: NN[0][2]
          }, {
            offset: NN[0][2] + NN[0][1].length
          })
        }
        unnamedAtrule(NN, nN) {
          throw this.input.error("At-rule without name", {
            offset: nN[2]
          }, {
            offset: nN[2] + nN[1].length
          })
        }
      }
    }

    function Ee() {
      if (Be) return Le;
      Be = 1;
      let NN = ve(),
        nN = Pe(),
        eN = Me();

      function tN(NN, tN) {
        let ON = new eN(NN, tN),
          VN = new nN(ON);
        try {
          VN.parse()
        } catch (uN) {
          throw uN
        }
        return VN.root
      }
      return Le = tN, tN.default = tN, NN.registerParse(tN), Le
    }

    function me() {
      if (Te) return je;
      Te = 1;
      let {
        isClean: NN,
        my: nN
      } = be(), eN = De(), tN = se(), ON = ve(), VN = Ie(), uN = (Se(), Ue()), KN = Ee(), HN = le();
      const FN = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        fN = {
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
        rN = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function dN(NN) {
        return "object" === typeof NN && "function" === typeof NN.then
      }

      function LN(NN) {
        let nN = !1,
          eN = FN[NN.type];
        return "decl" === NN.type ? nN = NN.prop.toLowerCase() : "atrule" === NN.type && (nN = NN.name.toLowerCase()), nN && NN.append ? [eN, eN + "-" + nN, 0, eN + "Exit", eN + "Exit-" + nN] : nN ? [eN, eN + "-" + nN, eN + "Exit", eN + "Exit-" + nN] : NN.append ? [eN, 0, eN + "Exit"] : [eN, eN + "Exit"]
      }

      function BN(NN) {
        let nN;
        return nN = "document" === NN.type ? ["Document", 0, "DocumentExit"] : "root" === NN.type ? ["Root", 0, "RootExit"] : LN(NN), {
          eventIndex: 0,
          events: nN,
          iterator: 0,
          node: NN,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jN(nN) {
        return nN[NN] = !1, nN.nodes && nN.nodes.forEach((NN => jN(NN))), nN
      }
      let TN = {};
      class hN {
        constructor(NN, eN, tN) {
          let VN;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eN || null === eN || "root" !== eN.type && "document" !== eN.type)
            if (eN instanceof hN || eN instanceof uN) VN = jN(eN.root), eN.map && ("undefined" === typeof tN.map && (tN.map = {}), tN.map.inline || (tN.map.inline = !1), tN.map.prev = eN.map);
            else {
              let NN = KN;
              tN.syntax && (NN = tN.syntax.parse), tN.parser && (NN = tN.parser), NN.parse && (NN = NN.parse);
              try {
                VN = NN(eN, tN)
              } catch (HN) {
                this.processed = !0, this.error = HN
              }
              VN && !VN[nN] && ON.rebuild(VN)
            }
          else VN = jN(eN);
          this.result = new uN(NN, VN, tN), this.helpers = {
            ...TN,
            postcss: TN,
            result: this.result
          }, this.plugins = this.processor.plugins.map((NN => "object" === typeof NN && NN.prepare ? {
            ...NN,
            ...NN.prepare(this.result)
          } : NN))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (NN) {
          return this.async().catch(NN)
        } finally(NN) {
          return this.async().then(NN, NN)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(NN, nN) {
          let eN = this.result.lastPlugin;
          try {
            nN && nN.addToError(NN), this.error = NN, "CssSyntaxError" !== NN.name || NN.plugin ? eN.postcssVersion : (NN.plugin = eN.postcssPlugin, NN.setMessage())
          } catch (tN) {
            console && console.error && console.error(tN)
          }
          return NN
        }
        prepareVisitors() {
          this.listeners = {};
          let NN = (NN, nN, eN) => {
            this.listeners[nN] || (this.listeners[nN] = []), this.listeners[nN].push([NN, eN])
          };
          for (let nN of this.plugins)
            if ("object" === typeof nN)
              for (let eN in nN) {
                if (!fN[eN] && /^[A-Z]/.test(eN)) throw new Error(`Unknown event ${eN} in ${nN.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!rN[eN])
                  if ("object" === typeof nN[eN])
                    for (let tN in nN[eN]) NN(nN, "*" === tN ? eN : eN + "-" + tN.toLowerCase(), nN[eN][tN]);
                  else "function" === typeof nN[eN] && NN(nN, eN, nN[eN])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let NN = 0; NN < this.plugins.length; NN++) {
            let eN = this.plugins[NN],
              tN = this.runOnRoot(eN);
            if (dN(tN)) try {
              await tN
            } catch (nN) {
              throw this.handleError(nN)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let nN = this.result.root;
            for (; !nN[NN];) {
              nN[NN] = !0;
              let tN = [BN(nN)];
              for (; tN.length > 0;) {
                let NN = this.visitTick(tN);
                if (dN(NN)) try {
                  await NN
                } catch (eN) {
                  let NN = tN[tN.length - 1].node;
                  throw this.handleError(eN, NN)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [NN, tN] of this.listeners.OnceExit) {
                this.result.lastPlugin = NN;
                try {
                  if ("document" === nN.type) {
                    let NN = nN.nodes.map((NN => tN(NN, this.helpers)));
                    await Promise.all(NN)
                  } else await tN(nN, this.helpers)
                } catch (eN) {
                  throw this.handleError(eN)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(NN) {
          this.result.lastPlugin = NN;
          try {
            if ("object" === typeof NN && NN.Once) {
              if ("document" === this.result.root.type) {
                let nN = this.result.root.nodes.map((nN => NN.Once(nN, this.helpers)));
                return dN(nN[0]) ? Promise.all(nN) : nN
              }
              return NN.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof NN) return NN(this.result.root, this.result)
          } catch (nN) {
            throw this.handleError(nN)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let NN = this.result.opts,
            nN = tN;
          NN.syntax && (nN = NN.syntax.stringify), NN.stringifier && (nN = NN.stringifier), nN.stringify && (nN = nN.stringify);
          let ON = new eN(nN, this.result.root, this.result.opts).generate();
          return this.result.css = ON[0], this.result.map = ON[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let NN of this.plugins) {
            if (dN(this.runOnRoot(NN))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let nN = this.result.root;
            for (; !nN[NN];) nN[NN] = !0, this.walkSync(nN);
            if (this.listeners.OnceExit)
              if ("document" === nN.type)
                for (let NN of nN.nodes) this.visitSync(this.listeners.OnceExit, NN);
              else this.visitSync(this.listeners.OnceExit, nN)
          }
          return this.result
        }
        then(NN, nN) {
          return this.async().then(NN, nN)
        }
        toString() {
          return this.css
        }
        visitSync(NN, nN) {
          for (let [tN, ON] of NN) {
            let NN;
            this.result.lastPlugin = tN;
            try {
              NN = ON(nN, this.helpers)
            } catch (eN) {
              throw this.handleError(eN, nN.proxyOf)
            }
            if ("root" !== nN.type && "document" !== nN.type && !nN.parent) return !0;
            if (dN(NN)) throw this.getAsyncError()
          }
        }
        visitTick(nN) {
          let eN = nN[nN.length - 1],
            {
              node: tN,
              visitors: ON
            } = eN;
          if ("root" !== tN.type && "document" !== tN.type && !tN.parent) return void nN.pop();
          if (ON.length > 0 && eN.visitorIndex < ON.length) {
            let [NN, nN] = ON[eN.visitorIndex];
            eN.visitorIndex += 1, eN.visitorIndex === ON.length && (eN.visitors = [], eN.visitorIndex = 0), this.result.lastPlugin = NN;
            try {
              return nN(tN.toProxy(), this.helpers)
            } catch (uN) {
              throw this.handleError(uN, tN)
            }
          }
          if (0 !== eN.iterator) {
            let ON, VN = eN.iterator;
            for (; ON = tN.nodes[tN.indexes[VN]];)
              if (tN.indexes[VN] += 1, !ON[NN]) return ON[NN] = !0, void nN.push(BN(ON));
            eN.iterator = 0, delete tN.indexes[VN]
          }
          let VN = eN.events;
          for (; eN.eventIndex < VN.length;) {
            let nN = VN[eN.eventIndex];
            if (eN.eventIndex += 1, 0 === nN) return void(tN.nodes && tN.nodes.length && (tN[NN] = !0, eN.iterator = tN.getIterator()));
            if (this.listeners[nN]) return void(eN.visitors = this.listeners[nN])
          }
          nN.pop()
        }
        walkSync(nN) {
          nN[NN] = !0;
          let eN = LN(nN);
          for (let tN of eN)
            if (0 === tN) nN.nodes && nN.each((nN => {
              nN[NN] || this.walkSync(nN)
            }));
            else {
              let NN = this.listeners[tN];
              if (NN && this.visitSync(NN, nN.toProxy())) return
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
      return hN.registerPostcss = NN => {
        TN = NN
      }, je = hN, hN.default = hN, HN.registerLazyResult(hN), VN.registerLazyResult(hN), je
    }

    function We() {
      if (Ye) return Xe;
      Ye = 1;
      let NN = function() {
          if (Re) return he;
          Re = 1;
          let NN = De(),
            nN = se(),
            eN = (Se(), Ee());
          const tN = Ue();
          class ON {
            constructor(eN, ON, VN) {
              let uN;
              ON = ON.toString(), this.stringified = !1, this._processor = eN, this._css = ON, this._opts = VN, this._map = void 0;
              let KN = nN;
              this.result = new tN(this._processor, uN, this._opts), this.result.css = ON;
              let HN = this;
              Object.defineProperty(this.result, "root", {
                get: () => HN.root
              });
              let FN = new NN(KN, uN, this._opts, ON);
              if (FN.isMap()) {
                let [NN, nN] = FN.generate();
                NN && (this.result.css = NN), nN && (this.result.map = nN)
              } else FN.clearAnnotation(), this.result.css = FN.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (NN) {
              return this.async().catch(NN)
            } finally(NN) {
              return this.async().then(NN, NN)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(NN, nN) {
              return this.async().then(NN, nN)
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
              let NN, nN = eN;
              try {
                NN = nN(this._css, this._opts)
              } catch (tN) {
                this.error = tN
              }
              if (this.error) throw this.error;
              return this._root = NN, NN
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return he = ON, ON.default = ON, he
        }(),
        nN = me(),
        eN = Ie(),
        tN = le();
      class ON {
        constructor() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(NN)
        }
        normalize(NN) {
          let nN = [];
          for (let eN of NN)
            if (!0 === eN.postcss ? eN = eN() : eN.postcss && (eN = eN.postcss), "object" === typeof eN && Array.isArray(eN.plugins)) nN = nN.concat(eN.plugins);
            else if ("object" === typeof eN && eN.postcssPlugin) nN.push(eN);
          else if ("function" === typeof eN) nN.push(eN);
          else {
            if ("object" !== typeof eN || !eN.parse && !eN.stringify) throw new Error(eN + " is not a PostCSS plugin")
          }
          return nN
        }
        process(eN) {
          let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tN.parser || tN.stringifier || tN.syntax ? new nN(this, eN, tN) : new NN(this, eN, tN)
        }
        use(NN) {
          return this.plugins = this.plugins.concat(this.normalize([NN])), this
        }
      }
      return Xe = ON, ON.default = ON, tN.registerProcessor(ON), eN.registerProcessor(ON), Xe
    }
    const ze = dn(function() {
      if (we) return ie;
      we = 1;
      let NN = Yn(),
        nN = oe(),
        eN = me(),
        tN = ve(),
        ON = We(),
        VN = se(),
        uN = function() {
          if (Je) return ge;
          Je = 1;
          let NN = oe(),
            nN = Ce(),
            eN = pe(),
            tN = Qe(),
            ON = Me(),
            VN = le(),
            uN = ae();

          function KN(HN, FN) {
            if (Array.isArray(HN)) return HN.map((NN => KN(NN)));
            let {
              inputs: fN,
              ...rN
            } = HN;
            if (fN) {
              FN = [];
              for (let NN of fN) {
                let eN = {
                  ...NN,
                  __proto__: ON.prototype
                };
                eN.map && (eN.map = {
                  ...eN.map,
                  __proto__: nN.prototype
                }), FN.push(eN)
              }
            }
            if (rN.nodes && (rN.nodes = HN.nodes.map((NN => KN(NN, FN)))), rN.source) {
              let {
                inputId: NN,
                ...nN
              } = rN.source;
              rN.source = nN, null != NN && (rN.source.input = FN[NN])
            }
            if ("root" === rN.type) return new VN(rN);
            if ("decl" === rN.type) return new NN(rN);
            if ("rule" === rN.type) return new uN(rN);
            if ("comment" === rN.type) return new eN(rN);
            if ("atrule" === rN.type) return new tN(rN);
            throw new Error("Unknown node type: " + HN.type)
          }
          return ge = KN, KN.default = KN, ge
        }(),
        KN = Ie(),
        HN = ke(),
        FN = pe(),
        fN = Qe(),
        rN = Ue(),
        dN = Me(),
        LN = Ee(),
        BN = xe(),
        jN = ae(),
        TN = le(),
        hN = ce();

      function RN() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return 1 === nN.length && Array.isArray(nN[0]) && (nN = nN[0]), new ON(nN)
      }
      return RN.plugin = function(NN, nN) {
        let eN, tN = !1;

        function VN() {
          console && console.warn && !tN && (tN = !0, console.warn(NN + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(NN + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let eN = nN(...arguments);
          return eN.postcssPlugin = NN, eN.postcssVersion = (new ON).version, eN
        }
        return Object.defineProperty(VN, "postcss", {
          get: () => (eN || (eN = VN()), eN)
        }), VN.process = function(NN, nN, eN) {
          return RN([VN(eN)]).process(NN, nN)
        }, VN
      }, RN.stringify = VN, RN.parse = LN, RN.fromJSON = uN, RN.list = BN, RN.comment = NN => new FN(NN), RN.atRule = NN => new fN(NN), RN.decl = NN => new nN(NN), RN.rule = NN => new jN(NN), RN.root = NN => new TN(NN), RN.document = NN => new KN(NN), RN.CssSyntaxError = NN, RN.Declaration = nN, RN.j_ = tN, RN.Processor = ON, RN.Document = KN, RN.Comment = FN, RN.Warning = HN, RN.AtRule = fN, RN.Result = rN, RN.Input = dN, RN.Rule = jN, RN.Root = TN, RN.Node = hN, eN.registerPostcss(RN), ie = RN, RN.default = RN, ie
    }());
    ze.stringify, ze.fromJSON, ze.plugin, ze.parse, ze.list, ze.document, ze.comment, ze.atRule, ze.rule, ze.decl, ze.root, ze.CssSyntaxError, ze.Declaration, ze.j_, ze.Processor, ze.Document, ze.Comment, ze.Warning, ze.AtRule, ze.Result, ze.Input, ze.Rule, ze.Root, ze.Node;
    const qe = {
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

    function Ae(NN, nN) {
      const eN = null == nN ? void 0 : nN.stylesWithHoverClass.get(NN);
      if (eN) return eN;
      let tN = NN;
      try {
        tN = ze([fn, rn]).process(NN).css
      } catch (ON) {
        console.warn("Failed to adapt css for replay", ON)
      }
      return null == nN || nN.stylesWithHoverClass.set(NN, tN), tN
    }

    function Nt() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const nt = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      et = new WeakSet;

    function tt(NN) {
      if (NN.UNSAFE_allowUnprotectedRebuild) return;
      const nN = NN.doc.defaultView;
      if (nN && (!et.has(NN.doc) || ! function(NN) {
          if (!NN || "IFRAME" !== NN.tagName) return !1;
          if (!("sandbox" in NN)) return !1;
          const nN = Array.from(NN.sandbox);
          return 1 === nN.length && "allow-same-origin" === nN[0]
        }(nN.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ot(NN, nN, eN, tN) {
      const {
        doc: ON,
        hackCss: VN,
        cache: uN
      } = tN;
      NN.childNodes.length ? function(NN, nN, eN, tN) {
        const ON = [];
        for (const fN of NN.childNodes) fN.type === HN.Text && ON.push(fN);
        const VN = nN.split("/* rr_split */");
        for (; VN.length > 1 && VN.length > ON.length;) VN.splice(-2, 2, VN.slice(-2).join(""));
        let uN = "";
        eN && (uN = Ae(VN.join(""), tN));
        let KN = 0,
          FN = -1;
        for (let HN = 0; HN < ON.length && HN !== VN.length; HN++) {
          const NN = ON[HN];
          let nN = VN[HN];
          const tN = HN < VN.length - 1 ? VN[HN + 1] : null;
          if (eN && tN) {
            let NN = KN,
              eN = tN.length;
            eN = Math.min(eN, 30);
            let ON = !1;
            for (; eN > 2; eN--) {
              const nN = tN.substring(0, eN),
                VN = uN.substring(KN).indexOf(nN);
              if (ON = -1 !== VN, ON) {
                NN += VN;
                break
              }
            }
            ON || (NN += nN.length), nN = uN.substring(KN, NN), KN = NN
          } else eN && (nN = uN.substring(KN)); - 1 !== FN && (nN = nN.substring(FN)), tN && (-1 !== FN || nN.endsWith("0p") && tN.startsWith("x")) && (FN = tN.indexOf("}"), -1 !== FN && (FN += 1, nN += tN.substring(0, FN))), NN.textContent = nN
        }
      }(NN, eN, VN, uN) : (VN && (eN = Ae(eN, uN)), nN.appendChild(ON.createTextNode(eN)))
    }

    function Vt(NN, nN) {
      var eN;
      const {
        doc: tN,
        hackCss: ON,
        cache: VN
      } = nN;
      switch (NN.type) {
        case HN.Document:
          return tN.implementation.createDocument(null, "", null);
        case HN.DocumentType:
          return tN.implementation.createDocumentType(NN.name || "html", NN.publicId, NN.systemId);
        case HN.Element: {
          const ON = function(NN) {
            let nN = qe[NN.tagName] ? qe[NN.tagName] : NN.tagName;
            return "link" === nN && NN.attributes._cssText && (nN = "style"), nN
          }(NN);
          let VN;
          NN.isSVG ? VN = tN.createElementNS("http://www.w3.org/2000/svg", ON) : (NN.isCustom && (null == (eN = tN.defaultView) ? void 0 : eN.customElements) && !tN.defaultView.customElements.get(NN.tagName) && tN.defaultView.customElements.define(NN.tagName, class extends tN.defaultView.HTMLElement {}), VN = tN.createElement(ON));
          const KN = {};
          for (const eN in NN.attributes) {
            if (!Object.prototype.hasOwnProperty.call(NN.attributes, eN)) continue;
            let HN = NN.attributes[eN];
            if (("option" !== ON || "selected" !== eN || !1 !== HN) && null !== HN)
              if (!0 === HN && (HN = ""), eN.startsWith("rr_")) KN[eN] = HN;
              else {
                if ("string" !== typeof HN);
                else {
                  if ("style" === ON && "_cssText" === eN) {
                    Ot(NN, VN, HN, nN);
                    continue
                  }
                  if ("textarea" === ON && "value" === eN) {
                    VN.appendChild(tN.createTextNode(HN)), NN.childNodes = [];
                    continue
                  }
                }
                try {
                  if (NN.isSVG && "xlink:href" === eN) VN.setAttributeNS("http://www.w3.org/1999/xlink", eN, HN.toString());
                  else if ("onload" === eN || "onclick" === eN || "onmouse" === eN.substring(0, 7)) VN.setAttribute("_" + eN, HN.toString());
                  else {
                    if ("meta" === ON && "Content-Security-Policy" === NN.attributes["http-equiv"] && "content" === eN) {
                      VN.setAttribute("csp-content", HN.toString());
                      continue
                    }
                    "link" === ON && ("preload" === NN.attributes.rel && "script" === NN.attributes.as || "modulepreload" === NN.attributes.rel) || "link" === ON && "prefetch" === NN.attributes.rel && "string" === typeof NN.attributes.href && "js" === yN(NN.attributes.href) || ("img" === ON && NN.attributes.srcset && NN.attributes.rr_dataURL ? VN.setAttribute("rrweb-original-srcset", NN.attributes.srcset) : VN.setAttribute(eN, HN.toString()))
                  }
                } catch (uN) {}
              }
          }
          for (const nN in KN) {
            const eN = KN[nN];
            if ("canvas" === ON && "rr_dataURL" === nN) {
              const NN = tN.createElement("img");
              NN.onload = () => {
                const nN = VN.getContext("2d");
                nN && nN.drawImage(NN, 0, 0, NN.width, NN.height)
              }, NN.src = eN.toString(), VN.RRNodeType && (VN.rr_dataURL = eN.toString())
            } else if ("img" === ON && "rr_dataURL" === nN) {
              const nN = VN;
              nN.currentSrc.startsWith("data:") || (nN.setAttribute("rrweb-original-src", NN.attributes.src), nN.src = eN.toString())
            }
            if ("rr_width" === nN) VN.style.setProperty("width", eN.toString());
            else if ("rr_height" === nN) VN.style.setProperty("height", eN.toString());
            else if ("rr_mediaCurrentTime" === nN && "number" === typeof eN) VN.currentTime = eN;
            else if ("rr_mediaState" === nN) switch (eN) {
              case "played":
                VN.play().catch((NN => console.warn("media playback error", NN)));
                break;
              case "paused":
                VN.pause()
            } else "rr_mediaPlaybackRate" === nN && "number" === typeof eN ? VN.playbackRate = eN : "rr_mediaMuted" === nN && "boolean" === typeof eN ? VN.muted = eN : "rr_mediaLoop" === nN && "boolean" === typeof eN ? VN.loop = eN : "rr_mediaVolume" === nN && "number" === typeof eN ? VN.volume = eN : "rr_open_mode" === nN && VN.setAttribute("rr_open_mode", eN)
          }
          if (NN.isShadowHost)
            if (VN.shadowRoot)
              for (; VN.shadowRoot.firstChild;) VN.shadowRoot.removeChild(VN.shadowRoot.firstChild);
            else VN.attachShadow({
              mode: "open"
            });
          return "input" !== ON && "textarea" !== ON || VN.setAttribute("autocomplete", "off"), VN
        }
        case HN.Text:
          return NN.isStyle && ON ? tN.createTextNode(Ae(NN.textContent, VN)) : tN.createTextNode(NN.textContent);
        case HN.CDATA:
          return tN.createCDATASection(NN.textContent);
        case HN.Comment:
          return tN.createComment(NN.textContent);
        default:
          return null
      }
    }

    function ut(NN, nN) {
      const {
        doc: eN,
        mirror: tN,
        skipChild: ON = !1,
        hackCss: VN = !0,
        afterAppend: uN,
        cache: KN
      } = nN;
      if (tN.has(NN.id)) {
        const nN = tN.juN(NN.id),
          eN = tN.getMeta(nN);
        if (fN = NN, (FN = eN) && fN && FN.type === fN.type && (FN.type === HN.Document ? FN.compatMode === fN.compatMode : FN.type === HN.DocumentType ? FN.name === fN.name && FN.publicId === fN.publicId && FN.systemId === fN.systemId : FN.type === HN.Comment || FN.type === HN.Text || FN.type === HN.CDATA ? FN.textContent === fN.textContent : FN.type === HN.Element && FN.tagName === fN.tagName && JSON.stringify(FN.attributes) === JSON.stringify(fN.attributes) && FN.isSVG === fN.isSVG && FN.needBlock === fN.needBlock)) return tN.juN(NN.id)
      }
      var FN, fN;
      let rN = Vt(NN, {
        doc: eN,
        hackCss: VN,
        cache: KN
      });
      if (!rN) return null;
      if (NN.rootId && tN.juN(NN.rootId) !== eN && tN.replace(NN.rootId, eN), NN.type === HN.Document && (eN.close(), eN.open(), "BackCompat" === NN.compatMode && NN.childNodes && NN.childNodes[0].type !== HN.DocumentType && (NN.childNodes[0].type === HN.Element && "xmlns" in NN.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === NN.childNodes[0].attributes.xmlns ? eN.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : eN.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), rN = eN), tN.add(rN, NN), (NN.type === HN.Document || NN.type === HN.Element) && !ON)
        for (const dN of NN.childNodes) {
          const nN = ut(dN, {
            doc: eN,
            mirror: tN,
            skipChild: !1,
            hackCss: VN,
            afterAppend: uN,
            cache: KN
          });
          if (nN) {
            if (dN.isShadow && YN(rN) && rN.shadowRoot) rN.shadowRoot.appendChild(nN);
            else if (NN.type === HN.Document && dN.type == HN.Element) {
              const NN = nN;
              let eN = null;
              NN.childNodes.forEach((NN => {
                "BODY" === NN.nodeName && (eN = NN)
              })), eN ? (NN.removeChild(eN), rN.appendChild(nN), NN.appendChild(eN)) : rN.appendChild(nN)
            } else rN.appendChild(nN);
            uN && uN(nN, dN.id)
          } else console.warn("Failed to rebuild", dN)
        }
      return rN
    }

    function Kt(NN, nN) {
      tt(nN);
      const {
        doc: eN,
        onVisit: tN,
        hackCss: ON = !0,
        afterAppend: VN,
        cache: uN,
        mirror: KN = new ZN
      } = nN, FN = ut(NN, {
        doc: eN,
        mirror: KN,
        skipChild: !1,
        hackCss: ON,
        afterAppend: VN,
        cache: uN
      });
      return function(NN, nN) {
        for (const tN of NN.getIds()) NN.has(tN) && (eN = NN.juN(tN), nN(eN));
        var eN
      }(KN, (NN => {
        tN && tN(NN),
          function(NN, nN) {
            const eN = nN.getMeta(NN);
            if ((null == eN ? void 0 : eN.type) !== HN.Element) return;
            const tN = NN;
            for (const ON in eN.attributes) {
              if (!Object.prototype.hasOwnProperty.call(eN.attributes, ON) || !ON.startsWith("rr_")) continue;
              const NN = eN.attributes[ON];
              "rr_scrollLeft" === ON && (tN.scrollLeft = NN), "rr_scrollTop" === ON && (tN.scrollTop = NN)
            }
          }(NN, KN)
      })), FN
    }
    var Ht = Object.defineProperty,
      Ft = (NN, nN, eN) => ((NN, nN, eN) => nN in NN ? Ht(NN, nN, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eN
      }) : NN[nN] = eN)(NN, "symbol" !== typeof nN ? nN + "" : nN, eN),
      ft = Object.defineProperty,
      rt = (NN, nN, eN) => ((NN, nN, eN) => nN in NN ? ft(NN, nN, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: eN
      }) : NN[nN] = eN)(NN, "symbol" !== typeof nN ? nN + "" : nN, eN);
    Date.now().toString();
    let dt = class {
      constructor() {
        rt(this, "idNodeMap", new Map), rt(this, "nodeMetaMap", new WeakMap)
      }
      getId(NN) {
        var nN;
        if (!NN) return -1;
        return (null == (nN = this.getMeta(NN)) ? void 0 : nN.id) ?? -1
      }
      juN(NN) {
        return this.idNodeMap.get(NN) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(NN) {
        return this.nodeMetaMap.get(NN) || null
      }
      removeNodeFromMap(NN) {
        const nN = this.getId(NN);
        this.idNodeMap.delete(nN), NN.childNodes && NN.childNodes.forEach((NN => this.removeNodeFromMap(NN)))
      }
      has(NN) {
        return this.idNodeMap.has(NN)
      }
      hasNode(NN) {
        return this.nodeMetaMap.has(NN)
      }
      add(NN, nN) {
        const eN = nN.id;
        this.idNodeMap.set(eN, NN), this.nodeMetaMap.set(NN, nN)
      }
      replace(NN, nN) {
        const eN = this.juN(NN);
        if (eN) {
          const NN = this.nodeMetaMap.get(eN);
          NN && this.nodeMetaMap.set(nN, NN)
        }
        this.idNodeMap.set(NN, nN)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Lt(NN) {
      return NN && NN.__esModule && Object.prototype.hasOwnProperty.call(NN, "default") ? NN.default : NN
    }

    function Bt(NN) {
      if (NN.__esModule) return NN;
      var nN = NN.default;
      if ("function" == typeof nN) {
        var eN = function NN() {
          return this instanceof NN ? Reflect.construct(nN, arguments, this.constructor) : nN.apply(this, arguments)
        };
        eN.prototype = nN.prototype
      } else eN = {};
      return Object.defineProperty(eN, "__esModule", {
        value: !0
      }), Object.keys(NN).forEach((function(nN) {
        var tN = Object.getOwnPropertyDescriptor(NN, nN);
        Object.defineProperty(eN, nN, tN.get ? tN : {
          enumerable: !0,
          get: function() {
            return NN[nN]
          }
        })
      })), eN
    }
    var jt, Tt = {
      exports: {}
    };

    function ht() {
      if (jt) return Tt.exports;
      jt = 1;
      var NN = String,
        nN = function() {
          return {
            isColorSupported: !1,
            reset: NN,
            bold: NN,
            dim: NN,
            italic: NN,
            underline: NN,
            inverse: NN,
            hidden: NN,
            strikethrough: NN,
            black: NN,
            red: NN,
            green: NN,
            yellow: NN,
            blue: NN,
            magenta: NN,
            cyan: NN,
            white: NN,
            gray: NN,
            bgBlack: NN,
            bgRed: NN,
            bgGreen: NN,
            bgYellow: NN,
            bgBlue: NN,
            bgMagenta: NN,
            bgCyan: NN,
            bgWhite: NN
          }
        };
      return Tt.exports = nN(), Tt.exports.createColors = nN, Tt.exports
    }
    const Rt = Bt(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Xt, Yt;

    function gt() {
      if (Yt) return Xt;
      Yt = 1;
      let NN = ht(),
        nN = Rt;
      class eN extends Error {
        constructor(NN, nN, tN, ON, VN, uN) {
          super(NN), this.name = "CssSyntaxError", this.reason = NN, VN && (this.file = VN), ON && (this.source = ON), uN && (this.plugin = uN), "undefined" !== typeof nN && "undefined" !== typeof tN && ("number" === typeof nN ? (this.line = nN, this.column = tN) : (this.line = nN.line, this.column = nN.column, this.endLine = tN.line, this.endColumn = tN.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, eN)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(eN) {
          if (!this.source) return "";
          let tN = this.source;
          null == eN && (eN = NN.isColorSupported), nN && eN && (tN = nN(tN));
          let ON, VN, uN = tN.split(/\r?\n/),
            KN = Math.max(this.line - 3, 0),
            HN = Math.min(this.line + 2, uN.length),
            FN = String(HN).length;
          if (eN) {
            let {
              bold: nN,
              gray: eN,
              red: tN
            } = NN.createColors(!0);
            ON = NN => nN(tN(NN)), VN = NN => eN(NN)
          } else ON = VN = NN => NN;
          return uN.slice(KN, HN).map(((NN, nN) => {
            let eN = KN + 1 + nN,
              tN = " " + (" " + eN).slice(-FN) + " | ";
            if (eN === this.line) {
              let nN = VN(tN.replace(/\d/g, " ")) + NN.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return ON(">") + VN(tN) + NN + "\n " + nN + ON("^")
            }
            return " " + VN(tN) + NN
          })).join("\n")
        }
        toString() {
          let NN = this.showSourceCode();
          return NN && (NN = "\n\n" + NN + "\n"), this.name + ": " + this.message + NN
        }
      }
      return Xt = eN, eN.default = eN, Xt
    }
    var Jt, it, wt, Zt, bt, Gt, st, ct, ot, yt, Ct, Mt, Dt, pt, vt, It, St, kt, Ut, Qt, lt, xt, Pt, Et, mt, Wt, zt, qt, At, NO, nO, eO, tO, OO, VO, uO, KO, HO, FO, fO, rO, dO, LO, BO, jO, TO, hO, RO, XO, YO, gO, JO, iO, wO = {};

    function ZO() {
      return Jt || (Jt = 1, wO.isClean = Symbol("isClean"), wO.my = Symbol("my")), wO
    }

    function bO() {
      if (wt) return it;
      wt = 1;
      const NN = {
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
      class nN {
        constructor(NN) {
          this.builder = NN
        }
        atrule(NN, nN) {
          let eN = "@" + NN.name,
            tN = NN.params ? this.rawValue(NN, "params") : "";
          if ("undefined" !== typeof NN.raws.afterName ? eN += NN.raws.afterName : tN && (eN += " "), NN.nodes) this.block(NN, eN + tN);
          else {
            let ON = (NN.raws.between || "") + (nN ? ";" : "");
            this.builder(eN + tN + ON, NN)
          }
        }
        beforeAfter(NN, nN) {
          let eN;
          eN = "decl" === NN.type ? this.raw(NN, null, "beforeDecl") : "comment" === NN.type ? this.raw(NN, null, "beforeComment") : "before" === nN ? this.raw(NN, null, "beforeRule") : this.raw(NN, null, "beforeClose");
          let tN = NN.parent,
            ON = 0;
          for (; tN && "root" !== tN.type;) ON += 1, tN = tN.parent;
          if (eN.includes("\n")) {
            let nN = this.raw(NN, null, "indent");
            if (nN.length)
              for (let NN = 0; NN < ON; NN++) eN += nN
          }
          return eN
        }
        block(NN, nN) {
          let eN, tN = this.raw(NN, "between", "beforeOpen");
          this.builder(nN + tN + "{", NN, "start"), NN.nodes && NN.nodes.length ? (this.body(NN), eN = this.raw(NN, "after")) : eN = this.raw(NN, "after", "emptyBody"), eN && this.builder(eN), this.builder("}", NN, "end")
        }
        body(NN) {
          let nN = NN.nodes.length - 1;
          for (; nN > 0 && "comment" === NN.nodes[nN].type;) nN -= 1;
          let eN = this.raw(NN, "semicolon");
          for (let tN = 0; tN < NN.nodes.length; tN++) {
            let ON = NN.nodes[tN],
              VN = this.raw(ON, "before");
            VN && this.builder(VN), this.stringify(ON, nN !== tN || eN)
          }
        }
        comment(NN) {
          let nN = this.raw(NN, "left", "commentLeft"),
            eN = this.raw(NN, "right", "commentRight");
          this.builder("/*" + nN + NN.text + eN + "*/", NN)
        }
        decl(NN, nN) {
          let eN = this.raw(NN, "between", "colon"),
            tN = NN.prop + eN + this.rawValue(NN, "value");
          NN.important && (tN += NN.raws.important || " !important"), nN && (tN += ";"), this.builder(tN, NN)
        }
        document(NN) {
          this.body(NN)
        }
        raw(nN, eN, tN) {
          let ON;
          if (tN || (tN = eN), eN && (ON = nN.raws[eN], "undefined" !== typeof ON)) return ON;
          let VN = nN.parent;
          if ("before" === tN) {
            if (!VN || "root" === VN.type && VN.first === nN) return "";
            if (VN && "document" === VN.type) return ""
          }
          if (!VN) return NN[tN];
          let uN = nN.root();
          if (uN.rawCache || (uN.rawCache = {}), "undefined" !== typeof uN.rawCache[tN]) return uN.rawCache[tN];
          if ("before" === tN || "after" === tN) return this.beforeAfter(nN, tN);
          {
            let NN = "raw" + ((KN = tN)[0].toUpperCase() + KN.slice(1));
            this[NN] ? ON = this[NN](uN, nN) : uN.walk((NN => {
              if (ON = NN.raws[eN], "undefined" !== typeof ON) return !1
            }))
          }
          var KN;
          return "undefined" === typeof ON && (ON = NN[tN]), uN.rawCache[tN] = ON, ON
        }
        rawBeforeClose(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && NN.nodes.length > 0 && "undefined" !== typeof NN.raws.after) return nN = NN.raws.after, nN.includes("\n") && (nN = nN.replace(/[^\n]+$/, "")), !1
          })), nN && (nN = nN.replace(/\S/g, "")), nN
        }
        rawBeforeComment(NN, nN) {
          let eN;
          return NN.walkComments((NN => {
            if ("undefined" !== typeof NN.raws.before) return eN = NN.raws.before, eN.includes("\n") && (eN = eN.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eN ? eN = this.raw(nN, null, "beforeDecl") : eN && (eN = eN.replace(/\S/g, "")), eN
        }
        rawBeforeDecl(NN, nN) {
          let eN;
          return NN.walkDecls((NN => {
            if ("undefined" !== typeof NN.raws.before) return eN = NN.raws.before, eN.includes("\n") && (eN = eN.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof eN ? eN = this.raw(nN, null, "beforeRule") : eN && (eN = eN.replace(/\S/g, "")), eN
        }
        rawBeforeOpen(NN) {
          let nN;
          return NN.walk((NN => {
            if ("decl" !== NN.type && (nN = NN.raws.between, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawBeforeRule(NN) {
          let nN;
          return NN.walk((eN => {
            if (eN.nodes && (eN.parent !== NN || NN.first !== eN) && "undefined" !== typeof eN.raws.before) return nN = eN.raws.before, nN.includes("\n") && (nN = nN.replace(/[^\n]+$/, "")), !1
          })), nN && (nN = nN.replace(/\S/g, "")), nN
        }
        rawColon(NN) {
          let nN;
          return NN.walkDecls((NN => {
            if ("undefined" !== typeof NN.raws.between) return nN = NN.raws.between.replace(/[^\s:]/g, ""), !1
          })), nN
        }
        rawEmptyBody(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && 0 === NN.nodes.length && (nN = NN.raws.after, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawIndent(NN) {
          if (NN.raws.indent) return NN.raws.indent;
          let nN;
          return NN.walk((eN => {
            let tN = eN.parent;
            if (tN && tN !== NN && tN.parent && tN.parent === NN && "undefined" !== typeof eN.raws.before) {
              let NN = eN.raws.before.split("\n");
              return nN = NN[NN.length - 1], nN = nN.replace(/\S/g, ""), !1
            }
          })), nN
        }
        rawSemicolon(NN) {
          let nN;
          return NN.walk((NN => {
            if (NN.nodes && NN.nodes.length && "decl" === NN.last.type && (nN = NN.raws.semicolon, "undefined" !== typeof nN)) return !1
          })), nN
        }
        rawValue(NN, nN) {
          let eN = NN[nN],
            tN = NN.raws[nN];
          return tN && tN.value === eN ? tN.raw : eN
        }
        root(NN) {
          this.body(NN), NN.raws.after && this.builder(NN.raws.after)
        }
        rule(NN) {
          this.block(NN, this.rawValue(NN, "selector")), NN.raws.ownSemicolon && this.builder(NN.raws.ownSemicolon, NN, "end")
        }
        stringify(NN, nN) {
          if (!this[NN.type]) throw new Error("Unknown AST node type " + NN.type + ". Maybe you need to change PostCSS stringifier.");
          this[NN.type](NN, nN)
        }
      }
      return it = nN, nN.default = nN, it
    }

    function GO() {
      if (bt) return Zt;
      bt = 1;
      let NN = bO();

      function nN(nN, eN) {
        new NN(eN).stringify(nN)
      }
      return Zt = nN, nN.default = nN, Zt
    }

    function sO() {
      if (st) return Gt;
      st = 1;
      let {
        isClean: NN,
        my: nN
      } = ZO(), eN = gt(), tN = bO(), ON = GO();

      function VN(NN, nN) {
        let eN = new NN.constructor;
        for (let tN in NN) {
          if (!Object.prototype.hasOwnProperty.call(NN, tN)) continue;
          if ("proxyCache" === tN) continue;
          let ON = NN[tN],
            uN = typeof ON;
          "parent" === tN && "object" === uN ? nN && (eN[tN] = nN) : "source" === tN ? eN[tN] = ON : Array.isArray(ON) ? eN[tN] = ON.map((NN => VN(NN, eN))) : ("object" === uN && null !== ON && (ON = VN(ON)), eN[tN] = ON)
        }
        return eN
      }
      class uN {
        constructor() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[NN] = !1, this[nN] = !0;
          for (let NN in eN)
            if ("nodes" === NN) {
              this.nodes = [];
              for (let nN of eN[NN]) "function" === typeof nN.clone ? this.append(nN.clone()) : this.append(nN)
            } else this[NN] = eN[NN]
        }
        addToError(NN) {
          if (NN.postcssNode = this, NN.stack && this.source && /\n\s{4}at /.test(NN.stack)) {
            let nN = this.source;
            NN.stack = NN.stack.replace(/\n\s{4}at /, `$&${nN.input.from}:${nN.start.line}:${nN.start.column}$&`)
          }
          return NN
        }
        after(NN) {
          return this.parent.insertAfter(this, NN), this
        }
        assign() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let nN in NN) this[nN] = NN[nN];
          return this
        }
        before(NN) {
          return this.parent.insertBefore(this, NN), this
        }
        cleanRaws(NN) {
          delete this.raws.before, delete this.raws.after, NN || delete this.raws.between
        }
        clone() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = VN(this);
          for (let eN in NN) nN[eN] = NN[eN];
          return nN
        }
        cloneAfter() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = this.clone(NN);
          return this.parent.insertAfter(this, nN), nN
        }
        cloneBefore() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            nN = this.clone(NN);
          return this.parent.insertBefore(this, nN), nN
        }
        error(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: eN,
              start: tN
            } = this.rangeBy(nN);
            return this.source.input.error(NN, {
              column: tN.column,
              line: tN.line
            }, {
              column: eN.column,
              line: eN.line
            }, nN)
          }
          return new eN(NN)
        }
        getProxyProcessor() {
          return {
            get: (NN, nN) => "proxyOf" === nN ? NN : "root" === nN ? () => NN.root().toProxy() : NN[nN],
            set: (NN, nN, eN) => (NN[nN] === eN || (NN[nN] = eN, "prop" !== nN && "value" !== nN && "name" !== nN && "params" !== nN && "important" !== nN && "text" !== nN || NN.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[NN]) {
            this[NN] = !1;
            let nN = this;
            for (; nN = nN.parent;) nN[NN] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let NN = this.parent.index(this);
          return this.parent.nodes[NN + 1]
        }
        positionBy(NN, nN) {
          let eN = this.source.start;
          if (NN.index) eN = this.positionInside(NN.index, nN);
          else if (NN.word) {
            let tN = (nN = this.toString()).indexOf(NN.word); - 1 !== tN && (eN = this.positionInside(tN, nN))
          }
          return eN
        }
        positionInside(NN, nN) {
          let eN = nN || this.toString(),
            tN = this.source.start.column,
            ON = this.source.start.line;
          for (let VN = 0; VN < NN; VN++) "\n" === eN[VN] ? (tN = 1, ON += 1) : tN += 1;
          return {
            column: tN,
            line: ON
          }
        }
        prev() {
          if (!this.parent) return;
          let NN = this.parent.index(this);
          return this.parent.nodes[NN - 1]
        }
        rangeBy(NN) {
          let nN = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            eN = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: nN.column + 1,
              line: nN.line
            };
          if (NN.word) {
            let tN = this.toString(),
              ON = tN.indexOf(NN.word); - 1 !== ON && (nN = this.positionInside(ON, tN), eN = this.positionInside(ON + NN.word.length, tN))
          } else NN.start ? nN = {
            column: NN.start.column,
            line: NN.start.line
          } : NN.index && (nN = this.positionInside(NN.index)), NN.end ? eN = {
            column: NN.end.column,
            line: NN.end.line
          } : "number" === typeof NN.endIndex ? eN = this.positionInside(NN.endIndex) : NN.index && (eN = this.positionInside(NN.index + 1));
          return (eN.line < nN.line || eN.line === nN.line && eN.column <= nN.column) && (eN = {
            column: nN.column + 1,
            line: nN.line
          }), {
            end: eN,
            start: nN
          }
        }
        raw(NN, nN) {
          return (new tN).raw(this, NN, nN)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let tN = this,
              ON = !1;
            for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
            for (let NN of nN) NN === this ? ON = !0 : ON ? (this.parent.insertAfter(tN, NN), tN = NN) : this.parent.insertBefore(tN, NN);
            ON || this.remove()
          }
          return this
        }
        root() {
          let NN = this;
          for (; NN.parent && "document" !== NN.parent.type;) NN = NN.parent;
          return NN
        }
        toJSON(NN, nN) {
          let eN = {},
            tN = null == nN;
          nN = nN || new Map;
          let ON = 0;
          for (let VN in this) {
            if (!Object.prototype.hasOwnProperty.call(this, VN)) continue;
            if ("parent" === VN || "proxyCache" === VN) continue;
            let NN = this[VN];
            if (Array.isArray(NN)) eN[VN] = NN.map((NN => "object" === typeof NN && NN.toJSON ? NN.toJSON(null, nN) : NN));
            else if ("object" === typeof NN && NN.toJSON) eN[VN] = NN.toJSON(null, nN);
            else if ("source" === VN) {
              let tN = nN.get(NN.input);
              null == tN && (tN = ON, nN.set(NN.input, ON), ON++), eN[VN] = {
                end: NN.end,
                inputId: tN,
                start: NN.start
              }
            } else eN[VN] = NN
          }
          return tN && (eN.inputs = [...nN.keys()].map((NN => NN.toJSON()))), eN
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ON;
          NN.stringify && (NN = NN.stringify);
          let nN = "";
          return NN(this, (NN => {
            nN += NN
          })), nN
        }
        warn(NN, nN, eN) {
          let tN = {
            node: this
          };
          for (let ON in eN) tN[ON] = eN[ON];
          return NN.warn(nN, tN)
        }
        get proxyOf() {
          return this
        }
      }
      return Gt = uN, uN.default = uN, Gt
    }

    function cO() {
      if (ot) return ct;
      ot = 1;
      let NN = sO();
      class nN extends NN {
        constructor(NN) {
          NN && "undefined" !== typeof NN.value && "string" !== typeof NN.value && (NN = {
            ...NN,
            value: String(NN.value)
          }), super(NN), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return ct = nN, nN.default = nN, ct
    }

    function oO() {
      if (Ct) return yt;
      Ct = 1;
      return yt = {
        nanoid: function() {
          let NN = "",
            nN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; nN--;) NN += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return NN
        },
        customAlphabet: function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let eN = "",
              tN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nN;
            for (; tN--;) eN += NN[Math.random() * NN.length | 0];
            return eN
          }
        }
      }, yt
    }

    function yO() {
      if (Dt) return Mt;
      Dt = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = Rt, {
        existsSync: eN,
        readFileSync: tN
      } = Rt, {
        dirname: ON,
        join: VN
      } = Rt;
      class uN {
        constructor(NN, nN) {
          if (!1 === nN.map) return;
          this.loadAnnotation(NN), this.inline = this.startWith(this.annotation, "data:");
          let eN = nN.map ? nN.map.prev : void 0,
            tN = this.loadMap(nN.from, eN);
          !this.mapFile && nN.from && (this.mapFile = nN.from), this.mapFile && (this.root = ON(this.mapFile)), tN && (this.text = tN)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new NN(this.text)), this.consumerCache
        }
        decodeInline(NN) {
          if (/^data:application\/json;charset=utf-?8,/.test(NN) || /^data:application\/json,/.test(NN)) return decodeURIComponent(NN.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(NN) || /^data:application\/json;base64,/.test(NN)) return nN = NN.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(nN, "base64").toString() : window.atob(nN);
          var nN;
          let eN = NN.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + eN)
        }
        getAnnotationURL(NN) {
          return NN.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(NN) {
          return "object" === typeof NN && ("string" === typeof NN.mappings || "string" === typeof NN._mappings || Array.isArray(NN.sections))
        }
        loadAnnotation(NN) {
          let nN = NN.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!nN) return;
          let eN = NN.lastIndexOf(nN.pop()),
            tN = NN.indexOf("*/", eN);
          eN > -1 && tN > -1 && (this.annotation = this.getAnnotationURL(NN.substring(eN, tN)))
        }
        loadFile(NN) {
          if (this.root = ON(NN), eN(NN)) return this.mapFile = NN, tN(NN, "utf-8").toString().trim()
        }
        loadMap(eN, tN) {
          if (!1 === tN) return !1;
          if (tN) {
            if ("string" === typeof tN) return tN;
            if ("function" !== typeof tN) {
              if (tN instanceof NN) return nN.fromSourceMap(tN).toString();
              if (tN instanceof nN) return tN.toString();
              if (this.isMap(tN)) return JSON.stringify(tN);
              throw new Error("Unsupported previous source map format: " + tN.toString())
            } {
              let NN = tN(eN);
              if (NN) {
                let nN = this.loadFile(NN);
                if (!nN) throw new Error("Unable to load previous source map: " + NN.toString());
                return nN
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let NN = this.annotation;
              return eN && (NN = VN(ON(eN), NN)), this.loadFile(NN)
            }
          }
        }
        startWith(NN, nN) {
          return !!NN && NN.substr(0, nN.length) === nN
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Mt = uN, uN.default = uN, Mt
    }

    function CO() {
      if (vt) return pt;
      vt = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = Rt, {
        fileURLToPath: eN,
        pathToFileURL: tN
      } = Rt, {
        isAbsolute: ON,
        resolve: VN
      } = Rt, {
        nanoid: uN
      } = oO(), KN = Rt, HN = gt(), FN = yO(), fN = Symbol("fromOffsetCache"), rN = Boolean(NN && nN), dN = Boolean(VN && ON);
      class LN {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === NN || "undefined" === typeof NN || "object" === typeof NN && !NN.toString) throw new Error(`PostCSS received ${NN} instead of CSS string`);
          if (this.css = NN.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, nN.from && (!dN || /^\w+:\/\//.test(nN.from) || ON(nN.from) ? this.file = nN.from : this.file = VN(nN.from)), dN && rN) {
            let NN = new FN(this.css, nN);
            if (NN.text) {
              this.map = NN;
              let nN = NN.consumer().file;
              !this.file && nN && (this.file = this.mapResolve(nN))
            }
          }
          this.file || (this.id = "<input css " + uN(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(NN, nN, eN) {
          let ON, VN, uN, KN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (nN && "object" === typeof nN) {
            let NN = nN,
              tN = eN;
            if ("number" === typeof NN.offset) {
              let tN = this.fromOffset(NN.offset);
              nN = tN.line, eN = tN.col
            } else nN = NN.line, eN = NN.column;
            if ("number" === typeof tN.offset) {
              let NN = this.fromOffset(tN.offset);
              VN = NN.line, uN = NN.col
            } else VN = tN.line, uN = tN.column
          } else if (!eN) {
            let NN = this.fromOffset(nN);
            nN = NN.line, eN = NN.col
          }
          let FN = this.origin(nN, eN, VN, uN);
          return ON = FN ? new HN(NN, void 0 === FN.endLine ? FN.line : {
            column: FN.column,
            line: FN.line
          }, void 0 === FN.endLine ? FN.column : {
            column: FN.endColumn,
            line: FN.endLine
          }, FN.source, FN.file, KN.plugin) : new HN(NN, void 0 === VN ? nN : {
            column: eN,
            line: nN
          }, void 0 === VN ? eN : {
            column: uN,
            line: VN
          }, this.css, this.file, KN.plugin), ON.input = {
            column: eN,
            endColumn: uN,
            endLine: VN,
            line: nN,
            source: this.css
          }, this.file && (tN && (ON.input.url = tN(this.file).toString()), ON.input.file = this.file), ON
        }
        fromOffset(NN) {
          let nN, eN;
          if (this[fN]) eN = this[fN];
          else {
            let NN = this.css.split("\n");
            eN = new Array(NN.length);
            let nN = 0;
            for (let tN = 0, ON = NN.length; tN < ON; tN++) eN[tN] = nN, nN += NN[tN].length + 1;
            this[fN] = eN
          }
          nN = eN[eN.length - 1];
          let tN = 0;
          if (NN >= nN) tN = eN.length - 1;
          else {
            let nN, ON = eN.length - 2;
            for (; tN < ON;)
              if (nN = tN + (ON - tN >> 1), NN < eN[nN]) ON = nN - 1;
              else {
                if (!(NN >= eN[nN + 1])) {
                  tN = nN;
                  break
                }
                tN = nN + 1
              }
          }
          return {
            col: NN - eN[tN] + 1,
            line: tN + 1
          }
        }
        mapResolve(NN) {
          return /^\w+:\/\//.test(NN) ? NN : VN(this.map.consumer().sourceRoot || this.map.root || ".", NN)
        }
        origin(NN, nN, VN, uN) {
          if (!this.map) return !1;
          let KN, HN, FN = this.map.consumer(),
            fN = FN.originalPositionFor({
              column: nN,
              line: NN
            });
          if (!fN.source) return !1;
          "number" === typeof VN && (KN = FN.originalPositionFor({
            column: uN,
            line: VN
          })), HN = ON(fN.source) ? tN(fN.source) : new URL(fN.source, this.map.consumer().sourceRoot || tN(this.map.mapFile));
          let rN = {
            column: fN.column,
            endColumn: KN && KN.column,
            endLine: KN && KN.line,
            line: fN.line,
            url: HN.toString()
          };
          if ("file:" === HN.protocol) {
            if (!eN) throw new Error("file: protocol is not available in this PostCSS build");
            rN.file = eN(HN)
          }
          let dN = FN.sourceContentFor(fN.source);
          return dN && (rN.source = dN), rN
        }
        toJSON() {
          let NN = {};
          for (let nN of ["hasBOM", "css", "file", "id"]) null != this[nN] && (NN[nN] = this[nN]);
          return this.map && (NN.map = {
            ...this.map
          }, NN.map.consumerCache && (NN.map.consumerCache = void 0)), NN
        }
        get from() {
          return this.file || this.id
        }
      }
      return pt = LN, LN.default = LN, KN && KN.registerInput && KN.registerInput(LN), pt
    }

    function MO() {
      if (St) return It;
      St = 1;
      let {
        SourceMapConsumer: NN,
        SourceMapGenerator: nN
      } = Rt, {
        dirname: eN,
        relative: tN,
        resolve: ON,
        sep: VN
      } = Rt, {
        pathToFileURL: uN
      } = Rt, KN = CO(), HN = Boolean(NN && nN), FN = Boolean(eN && ON && tN && VN);
      return It = class {
        constructor(NN, nN, eN, tN) {
          this.stringify = NN, this.mapOpts = eN.map || {}, this.root = nN, this.opts = eN, this.css = tN, this.originalCSS = tN, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let NN;
          NN = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let nN = "\n";
          this.css.includes("\r\n") && (nN = "\r\n"), this.css += nN + "/*# sourceMappingURL=" + NN + " */"
        }
        applyPrevMaps() {
          for (let nN of this.previous()) {
            let tN, ON = this.toUrl(this.path(nN.file)),
              VN = nN.root || eN(nN.file);
            !1 === this.mapOpts.sourcesContent ? (tN = new NN(nN.text), tN.sourcesContent && (tN.sourcesContent = null)) : tN = nN.consumer(), this.map.applySourceMap(tN, ON, this.toUrl(this.path(VN)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let NN;
              for (let nN = this.root.nodes.length - 1; nN >= 0; nN--) NN = this.root.nodes[nN], "comment" === NN.type && 0 === NN.text.indexOf("# sourceMappingURL=") && this.root.removeChild(nN)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), FN && HN && this.isMap()) return this.generateMap();
          {
            let NN = "";
            return this.stringify(this.root, (nN => {
              NN += nN
            })), [NN]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let NN = this.previous()[0].consumer();
            NN.file = this.outputFile(), this.map = nN.fromSourceMap(NN, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new nN({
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
          this.css = "", this.map = new nN({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let NN, eN, tN = 1,
            ON = 1,
            VN = "<no source>",
            uN = {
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
          this.stringify(this.root, ((nN, KN, HN) => {
            if (this.css += nN, KN && "end" !== HN && (uN.generated.line = tN, uN.generated.column = ON - 1, KN.source && KN.source.start ? (uN.source = this.sourcePath(KN), uN.original.line = KN.source.start.line, uN.original.column = KN.source.start.column - 1, this.map.addMapping(uN)) : (uN.source = VN, uN.original.line = 1, uN.original.column = 0, this.map.addMapping(uN))), NN = nN.match(/\n/g), NN ? (tN += NN.length, eN = nN.lastIndexOf("\n"), ON = nN.length - eN) : ON += nN.length, KN && "start" !== HN) {
              let NN = KN.parent || {
                raws: {}
              };
              ("decl" === KN.type || "atrule" === KN.type && !KN.nodes) && KN === NN.last && !NN.raws.semicolon || (KN.source && KN.source.end ? (uN.source = this.sourcePath(KN), uN.original.line = KN.source.end.line, uN.original.column = KN.source.end.column - 1, uN.generated.line = tN, uN.generated.column = ON - 2, this.map.addMapping(uN)) : (uN.source = VN, uN.original.line = 1, uN.original.column = 0, uN.generated.line = tN, uN.generated.column = ON - 1, this.map.addMapping(uN)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((NN => NN.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let NN = this.mapOpts.annotation;
          return ("undefined" === typeof NN || !0 === NN) && (!this.previous().length || this.previous().some((NN => NN.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((NN => NN.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(NN) {
          if (this.mapOpts.absolute) return NN;
          if (60 === NN.charCodeAt(0)) return NN;
          if (/^\w+:\/\//.test(NN)) return NN;
          let nN = this.memoizedPaths.get(NN);
          if (nN) return nN;
          let VN = this.opts.to ? eN(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (VN = eN(ON(VN, this.mapOpts.annotation)));
          let uN = tN(VN, NN);
          return this.memoizedPaths.set(NN, uN), uN
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((NN => {
              if (NN.source && NN.source.input.map) {
                let nN = NN.source.input.map;
                this.previousMaps.includes(nN) || this.previousMaps.push(nN)
              }
            }));
            else {
              let NN = new KN(this.originalCSS, this.opts);
              NN.map && this.previousMaps.push(NN.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let NN = {};
          if (this.root) this.root.walk((nN => {
            if (nN.source) {
              let eN = nN.source.input.from;
              if (eN && !NN[eN]) {
                NN[eN] = !0;
                let tN = this.usesFileUrls ? this.toFileUrl(eN) : this.toUrl(this.path(eN));
                this.map.setSourceContent(tN, nN.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let NN = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(NN, this.css)
          }
        }
        sourcePath(NN) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(NN.source.input.from) : this.toUrl(this.path(NN.source.input.from))
        }
        toBase64(NN) {
          return Buffer ? Buffer.from(NN).toString("base64") : window.btoa(unescape(encodeURIComponent(NN)))
        }
        toFileUrl(NN) {
          let nN = this.memoizedFileURLs.get(NN);
          if (nN) return nN;
          if (uN) {
            let nN = uN(NN).toString();
            return this.memoizedFileURLs.set(NN, nN), nN
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(NN) {
          let nN = this.memoizedURLs.get(NN);
          if (nN) return nN;
          "\\" === VN && (NN = NN.replace(/\\/g, "/"));
          let eN = encodeURI(NN).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(NN, eN), eN
        }
      }
    }

    function DO() {
      if (Ut) return kt;
      Ut = 1;
      let NN = sO();
      class nN extends NN {
        constructor(NN) {
          super(NN), this.type = "comment"
        }
      }
      return kt = nN, nN.default = nN, kt
    }

    function pO() {
      if (lt) return Qt;
      lt = 1;
      let NN, nN, eN, tN, {
          isClean: ON,
          my: VN
        } = ZO(),
        uN = cO(),
        KN = DO(),
        HN = sO();

      function FN(NN) {
        return NN.map((NN => (NN.nodes && (NN.nodes = FN(NN.nodes)), delete NN.source, NN)))
      }

      function fN(NN) {
        if (NN[ON] = !1, NN.proxyOf.nodes)
          for (let nN of NN.proxyOf.nodes) fN(nN)
      }
      class rN extends HN {
        append() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          for (let tN of nN) {
            let NN = this.normalize(tN, this.last);
            for (let nN of NN) this.proxyOf.nodes.push(nN)
          }
          return this.markDirty(), this
        }
        cleanRaws(NN) {
          if (super.cleanRaws(NN), this.nodes)
            for (let nN of this.nodes) nN.cleanRaws(NN)
        }
        each(NN) {
          if (!this.proxyOf.nodes) return;
          let nN, eN, tN = this.getIterator();
          for (; this.indexes[tN] < this.proxyOf.nodes.length && (nN = this.indexes[tN], eN = NN(this.proxyOf.nodes[nN], nN), !1 !== eN);) this.indexes[tN] += 1;
          return delete this.indexes[tN], eN
        }
        every(NN) {
          return this.nodes.every(NN)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let NN = this.lastEach;
          return this.indexes[NN] = 0, NN
        }
        getProxyProcessor() {
          return {
            get: (NN, nN) => "proxyOf" === nN ? NN : NN[nN] ? "each" === nN || "string" === typeof nN && nN.startsWith("walk") ? function() {
              for (var eN = arguments.length, tN = new Array(eN), ON = 0; ON < eN; ON++) tN[ON] = arguments[ON];
              return NN[nN](...tN.map((NN => "function" === typeof NN ? (nN, eN) => NN(nN.toProxy(), eN) : NN)))
            } : "every" === nN || "some" === nN ? eN => NN[nN]((function(NN) {
              for (var nN = arguments.length, tN = new Array(nN > 1 ? nN - 1 : 0), ON = 1; ON < nN; ON++) tN[ON - 1] = arguments[ON];
              return eN(NN.toProxy(), ...tN)
            })) : "root" === nN ? () => NN.root().toProxy() : "nodes" === nN ? NN.nodes.map((NN => NN.toProxy())) : "first" === nN || "last" === nN ? NN[nN].toProxy() : NN[nN] : NN[nN],
            set: (NN, nN, eN) => (NN[nN] === eN || (NN[nN] = eN, "name" !== nN && "params" !== nN && "selector" !== nN || NN.markDirty()), !0)
          }
        }
        index(NN) {
          return "number" === typeof NN ? NN : (NN.proxyOf && (NN = NN.proxyOf), this.proxyOf.nodes.indexOf(NN))
        }
        insertAfter(NN, nN) {
          let eN, tN = this.index(NN),
            ON = this.normalize(nN, this.proxyOf.nodes[tN]).reverse();
          tN = this.index(NN);
          for (let VN of ON) this.proxyOf.nodes.splice(tN + 1, 0, VN);
          for (let VN in this.indexes) eN = this.indexes[VN], tN < eN && (this.indexes[VN] = eN + ON.length);
          return this.markDirty(), this
        }
        insertBefore(NN, nN) {
          let eN, tN = this.index(NN),
            ON = 0 === tN && "prepend",
            VN = this.normalize(nN, this.proxyOf.nodes[tN], ON).reverse();
          tN = this.index(NN);
          for (let uN of VN) this.proxyOf.nodes.splice(tN, 0, uN);
          for (let uN in this.indexes) eN = this.indexes[uN], tN <= eN && (this.indexes[uN] = eN + VN.length);
          return this.markDirty(), this
        }
        normalize(tN, HN) {
          if ("string" === typeof tN) tN = FN(NN(tN).nodes);
          else if ("undefined" === typeof tN) tN = [];
          else if (Array.isArray(tN)) {
            tN = tN.slice(0);
            for (let NN of tN) NN.parent && NN.parent.removeChild(NN, "ignore")
          } else if ("root" === tN.type && "document" !== this.type) {
            tN = tN.nodes.slice(0);
            for (let NN of tN) NN.parent && NN.parent.removeChild(NN, "ignore")
          } else if (tN.type) tN = [tN];
          else if (tN.prop) {
            if ("undefined" === typeof tN.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof tN.value && (tN.value = String(tN.value)), tN = [new uN(tN)]
          } else if (tN.selector) tN = [new nN(tN)];
          else if (tN.name) tN = [new eN(tN)];
          else {
            if (!tN.text) throw new Error("Unknown node type in node creation");
            tN = [new KN(tN)]
          }
          return tN.map((NN => (NN[VN] || rN.rebuild(NN), (NN = NN.proxyOf).parent && NN.parent.removeChild(NN), NN[ON] && fN(NN), "undefined" === typeof NN.raws.before && HN && "undefined" !== typeof HN.raws.before && (NN.raws.before = HN.raws.before.replace(/\S/g, "")), NN.parent = this.proxyOf, NN)))
        }
        prepend() {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          nN = nN.reverse();
          for (let tN of nN) {
            let NN = this.normalize(tN, this.first, "prepend").reverse();
            for (let nN of NN) this.proxyOf.nodes.unshift(nN);
            for (let nN in this.indexes) this.indexes[nN] = this.indexes[nN] + NN.length
          }
          return this.markDirty(), this
        }
        push(NN) {
          return NN.parent = this, this.proxyOf.nodes.push(NN), this
        }
        removeAll() {
          for (let NN of this.proxyOf.nodes) NN.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(NN) {
          let nN;
          NN = this.index(NN), this.proxyOf.nodes[NN].parent = void 0, this.proxyOf.nodes.splice(NN, 1);
          for (let eN in this.indexes) nN = this.indexes[eN], nN >= NN && (this.indexes[eN] = nN - 1);
          return this.markDirty(), this
        }
        replaceValues(NN, nN, eN) {
          return eN || (eN = nN, nN = {}), this.walkDecls((tN => {
            nN.props && !nN.props.includes(tN.prop) || nN.fast && !tN.value.includes(nN.fast) || (tN.value = tN.value.replace(NN, eN))
          })), this.markDirty(), this
        }
        some(NN) {
          return this.nodes.some(NN)
        }
        walk(NN) {
          return this.each(((nN, eN) => {
            let tN;
            try {
              tN = NN(nN, eN)
            } catch (ON) {
              throw nN.addToError(ON)
            }
            return !1 !== tN && nN.walk && (tN = nN.walk(NN)), tN
          }))
        }
        walkAtRules(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("atrule" === eN.type && NN.test(eN.name)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("atrule" === eN.type && eN.name === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("atrule" === NN.type) return nN(NN, eN)
          })))
        }
        walkComments(NN) {
          return this.walk(((nN, eN) => {
            if ("comment" === nN.type) return NN(nN, eN)
          }))
        }
        walkDecls(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("decl" === eN.type && NN.test(eN.prop)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("decl" === eN.type && eN.prop === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("decl" === NN.type) return nN(NN, eN)
          })))
        }
        walkRules(NN, nN) {
          return nN ? NN instanceof RegExp ? this.walk(((eN, tN) => {
            if ("rule" === eN.type && NN.test(eN.selector)) return nN(eN, tN)
          })) : this.walk(((eN, tN) => {
            if ("rule" === eN.type && eN.selector === NN) return nN(eN, tN)
          })) : (nN = NN, this.walk(((NN, eN) => {
            if ("rule" === NN.type) return nN(NN, eN)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return rN.registerParse = nN => {
        NN = nN
      }, rN.registerRule = NN => {
        nN = NN
      }, rN.registerAtRule = NN => {
        eN = NN
      }, rN.registerRoot = NN => {
        tN = NN
      }, Qt = rN, rN.default = rN, rN.rebuild = NN => {
        "atrule" === NN.type ? Object.setPrototypeOf(NN, eN.prototype) : "rule" === NN.type ? Object.setPrototypeOf(NN, nN.prototype) : "decl" === NN.type ? Object.setPrototypeOf(NN, uN.prototype) : "comment" === NN.type ? Object.setPrototypeOf(NN, KN.prototype) : "root" === NN.type && Object.setPrototypeOf(NN, tN.prototype), NN[VN] = !0, NN.nodes && NN.nodes.forEach((NN => {
          rN.rebuild(NN)
        }))
      }, Qt
    }

    function vO() {
      if (Pt) return xt;
      Pt = 1;
      let NN, nN, eN = pO();
      class tN extends eN {
        constructor(NN) {
          super({
            type: "document",
            ...NN
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new NN(new nN, this, eN).stringify()
        }
      }
      return tN.registerLazyResult = nN => {
        NN = nN
      }, tN.registerProcessor = NN => {
        nN = NN
      }, xt = tN, tN.default = tN, xt
    }

    function IO() {
      if (mt) return Et;
      mt = 1;
      let NN = {};
      return Et = function(nN) {
        NN[nN] || (NN[nN] = !0, "undefined" !== typeof console && console.warn && console.warn(nN))
      }
    }

    function SO() {
      if (zt) return Wt;
      zt = 1;
      class NN {
        constructor(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = NN, nN.node && nN.node.source) {
            let NN = nN.node.rangeBy(nN);
            this.line = NN.start.line, this.column = NN.start.column, this.endLine = NN.end.line, this.endColumn = NN.end.column
          }
          for (let eN in nN) this[eN] = nN[eN]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Wt = NN, NN.default = NN, Wt
    }

    function kO() {
      if (At) return qt;
      At = 1;
      let NN = SO();
      class nN {
        constructor(NN, nN, eN) {
          this.processor = NN, this.messages = [], this.root = nN, this.opts = eN, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(nN) {
          let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          eN.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (eN.plugin = this.lastPlugin.postcssPlugin);
          let tN = new NN(nN, eN);
          return this.messages.push(tN), tN
        }
        warnings() {
          return this.messages.filter((NN => "warning" === NN.type))
        }
        get content() {
          return this.css
        }
      }
      return qt = nN, nN.default = nN, qt
    }

    function UO() {
      if (tO) return eO;
      tO = 1;
      let NN = pO();
      class nN extends NN {
        constructor(NN) {
          super(NN), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return eO = nN, nN.default = nN, NN.registerAtRule(nN), eO
    }

    function QO() {
      if (VO) return OO;
      VO = 1;
      let NN, nN, eN = pO();
      class tN extends eN {
        constructor(NN) {
          super(NN), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(NN, nN, eN) {
          let tN = super.normalize(NN);
          if (nN)
            if ("prepend" === eN) this.nodes.length > 1 ? nN.raws.before = this.nodes[1].raws.before : delete nN.raws.before;
            else if (this.first !== nN)
            for (let ON of tN) ON.raws.before = nN.raws.before;
          return tN
        }
        removeChild(NN, nN) {
          let eN = this.index(NN);
          return !nN && 0 === eN && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[eN].raws.before), super.removeChild(NN)
        }
        toResult() {
          let eN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new NN(new nN, this, eN).stringify()
        }
      }
      return tN.registerLazyResult = nN => {
        NN = nN
      }, tN.registerProcessor = NN => {
        nN = NN
      }, OO = tN, tN.default = tN, eN.registerRoot(tN), OO
    }

    function lO() {
      if (KO) return uO;
      KO = 1;
      let NN = {
        comma: nN => NN.split(nN, [","], !0),
        space: nN => NN.split(nN, [" ", "\n", "\t"]),
        split(NN, nN, eN) {
          let tN = [],
            ON = "",
            VN = !1,
            uN = 0,
            KN = !1,
            HN = "",
            FN = !1;
          for (let fN of NN) FN ? FN = !1 : "\\" === fN ? FN = !0 : KN ? fN === HN && (KN = !1) : '"' === fN || "'" === fN ? (KN = !0, HN = fN) : "(" === fN ? uN += 1 : ")" === fN ? uN > 0 && (uN -= 1) : 0 === uN && nN.includes(fN) && (VN = !0), VN ? ("" !== ON && tN.push(ON.trim()), ON = "", VN = !1) : ON += fN;
          return (eN || "" !== ON) && tN.push(ON.trim()), tN
        }
      };
      return uO = NN, NN.default = NN, uO
    }

    function xO() {
      if (FO) return HO;
      FO = 1;
      let NN = pO(),
        nN = lO();
      class eN extends NN {
        constructor(NN) {
          super(NN), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return nN.comma(this.selector)
        }
        set selectors(NN) {
          let nN = this.selector ? this.selector.match(/,\s*/) : null,
            eN = nN ? nN[0] : "," + this.raw("between", "beforeOpen");
          this.selector = NN.join(eN)
        }
      }
      return HO = eN, eN.default = eN, NN.registerRule(eN), HO
    }

    function aO() {
      if (rO) return fO;
      rO = 1;
      let NN = cO(),
        nN = function() {
          if (nO) return NO;
          nO = 1;
          const NN = "'".charCodeAt(0),
            nN = '"'.charCodeAt(0),
            eN = "\\".charCodeAt(0),
            tN = "/".charCodeAt(0),
            ON = "\n".charCodeAt(0),
            VN = " ".charCodeAt(0),
            uN = "\f".charCodeAt(0),
            KN = "\t".charCodeAt(0),
            HN = "\r".charCodeAt(0),
            FN = "[".charCodeAt(0),
            fN = "]".charCodeAt(0),
            rN = "(".charCodeAt(0),
            dN = ")".charCodeAt(0),
            LN = "{".charCodeAt(0),
            BN = "}".charCodeAt(0),
            jN = ";".charCodeAt(0),
            TN = "*".charCodeAt(0),
            hN = ":".charCodeAt(0),
            RN = "@".charCodeAt(0),
            XN = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            YN = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            gN = /.[\r\n"'(/\\]/,
            JN = /[\da-f]/i;
          return NO = function(iN) {
            let wN, ZN, bN, GN, sN, cN, oN, yN, CN, MN, DN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              pN = iN.css.valueOf(),
              vN = DN.ignoreErrors,
              IN = pN.length,
              SN = 0,
              kN = [],
              UN = [];

            function QN(NN) {
              throw iN.error("Unclosed " + NN, SN)
            }
            return {
              back: function(NN) {
                UN.push(NN)
              },
              endOfFile: function() {
                return 0 === UN.length && SN >= IN
              },
              nextToken: function(iN) {
                if (UN.length) return UN.pop();
                if (SN >= IN) return;
                let DN = !!iN && iN.ignoreUnclosed;
                switch (wN = pN.charCodeAt(SN), wN) {
                  case ON:
                  case VN:
                  case KN:
                  case HN:
                  case uN:
                    ZN = SN;
                    do {
                      ZN += 1, wN = pN.charCodeAt(ZN)
                    } while (wN === VN || wN === ON || wN === KN || wN === HN || wN === uN);
                    MN = ["space", pN.slice(SN, ZN)], SN = ZN - 1;
                    break;
                  case FN:
                  case fN:
                  case LN:
                  case BN:
                  case hN:
                  case jN:
                  case dN: {
                    let NN = String.fromCharCode(wN);
                    MN = [NN, NN, SN];
                    break
                  }
                  case rN:
                    if (yN = kN.length ? kN.pop()[1] : "", CN = pN.charCodeAt(SN + 1), "url" === yN && CN !== NN && CN !== nN && CN !== VN && CN !== ON && CN !== KN && CN !== uN && CN !== HN) {
                      ZN = SN;
                      do {
                        if (cN = !1, ZN = pN.indexOf(")", ZN + 1), -1 === ZN) {
                          if (vN || DN) {
                            ZN = SN;
                            break
                          }
                          QN("bracket")
                        }
                        for (oN = ZN; pN.charCodeAt(oN - 1) === eN;) oN -= 1, cN = !cN
                      } while (cN);
                      MN = ["brackets", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN
                    } else ZN = pN.indexOf(")", SN + 1), GN = pN.slice(SN, ZN + 1), -1 === ZN || gN.test(GN) ? MN = ["(", "(", SN] : (MN = ["brackets", GN, SN, ZN], SN = ZN);
                    break;
                  case NN:
                  case nN:
                    bN = wN === NN ? "'" : '"', ZN = SN;
                    do {
                      if (cN = !1, ZN = pN.indexOf(bN, ZN + 1), -1 === ZN) {
                        if (vN || DN) {
                          ZN = SN + 1;
                          break
                        }
                        QN("string")
                      }
                      for (oN = ZN; pN.charCodeAt(oN - 1) === eN;) oN -= 1, cN = !cN
                    } while (cN);
                    MN = ["string", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  case RN:
                    XN.lastIndex = SN + 1, XN.test(pN), ZN = 0 === XN.lastIndex ? pN.length - 1 : XN.lastIndex - 2, MN = ["at-word", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  case eN:
                    for (ZN = SN, sN = !0; pN.charCodeAt(ZN + 1) === eN;) ZN += 1, sN = !sN;
                    if (wN = pN.charCodeAt(ZN + 1), sN && wN !== tN && wN !== VN && wN !== ON && wN !== KN && wN !== HN && wN !== uN && (ZN += 1, JN.test(pN.charAt(ZN)))) {
                      for (; JN.test(pN.charAt(ZN + 1));) ZN += 1;
                      pN.charCodeAt(ZN + 1) === VN && (ZN += 1)
                    }
                    MN = ["word", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN;
                    break;
                  default:
                    wN === tN && pN.charCodeAt(SN + 1) === TN ? (ZN = pN.indexOf("*/", SN + 2) + 1, 0 === ZN && (vN || DN ? ZN = pN.length : QN("comment")), MN = ["comment", pN.slice(SN, ZN + 1), SN, ZN], SN = ZN) : (YN.lastIndex = SN + 1, YN.test(pN), ZN = 0 === YN.lastIndex ? pN.length - 1 : YN.lastIndex - 2, MN = ["word", pN.slice(SN, ZN + 1), SN, ZN], kN.push(MN), SN = ZN)
                }
                return SN++, MN
              },
              position: function() {
                return SN
              }
            }
          }, NO
        }(),
        eN = DO(),
        tN = UO(),
        ON = QO(),
        VN = xO();
      const uN = {
        empty: !0,
        space: !0
      };
      return fO = class {
        constructor(NN) {
          this.input = NN, this.root = new ON, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: NN,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(NN) {
          let nN, eN, ON, VN = new tN;
          VN.name = NN[1].slice(1), "" === VN.name && this.unnamedAtrule(VN, NN), this.init(VN, NN[2]);
          let uN = !1,
            KN = !1,
            HN = [],
            FN = [];
          for (; !this.tokenizer.endOfFile();) {
            if (nN = (NN = this.tokenizer.nextToken())[0], "(" === nN || "[" === nN ? FN.push("(" === nN ? ")" : "]") : "{" === nN && FN.length > 0 ? FN.push("}") : nN === FN[FN.length - 1] && FN.pop(), 0 === FN.length) {
              if (";" === nN) {
                VN.source.end = this.EY(NN[2]), VN.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === nN) {
                KN = !0;
                break
              }
              if ("}" === nN) {
                if (HN.length > 0) {
                  for (ON = HN.length - 1, eN = HN[ON]; eN && "space" === eN[0];) eN = HN[--ON];
                  eN && (VN.source.end = this.EY(eN[3] || eN[2]), VN.source.end.offset++)
                }
                this.end(NN);
                break
              }
              HN.push(NN)
            } else HN.push(NN);
            if (this.tokenizer.endOfFile()) {
              uN = !0;
              break
            }
          }
          VN.raws.between = this.spacesAndCommentsFromEnd(HN), HN.length ? (VN.raws.afterName = this.spacesAndCommentsFromStart(HN), this.raw(VN, "params", HN), uN && (NN = HN[HN.length - 1], VN.source.end = this.EY(NN[3] || NN[2]), VN.source.end.offset++, this.spaces = VN.raws.between, VN.raws.between = "")) : (VN.raws.afterName = "", VN.params = ""), KN && (VN.nodes = [], this.current = VN)
        }
        checkMissedSemicolon(NN) {
          let nN = this.colon(NN);
          if (!1 === nN) return;
          let eN, tN = 0;
          for (let ON = nN - 1; ON >= 0 && (eN = NN[ON], "space" === eN[0] || (tN += 1, 2 !== tN)); ON--);
          throw this.input.error("Missed semicolon", "word" === eN[0] ? eN[3] + 1 : eN[2])
        }
        colon(NN) {
          let nN, eN, tN, ON = 0;
          for (let [VN, uN] of NN.entries()) {
            if (nN = uN, eN = nN[0], "(" === eN && (ON += 1), ")" === eN && (ON -= 1), 0 === ON && ":" === eN) {
              if (tN) {
                if ("word" === tN[0] && "progid" === tN[1]) continue;
                return VN
              }
              this.doubleColon(nN)
            }
            tN = nN
          }
          return !1
        }
        comment(NN) {
          let nN = new eN;
          this.init(nN, NN[2]), nN.source.end = this.EY(NN[3] || NN[2]), nN.source.end.offset++;
          let tN = NN[1].slice(2, -2);
          if (/^\s*$/.test(tN)) nN.text = "", nN.raws.left = tN, nN.raws.right = "";
          else {
            let NN = tN.match(/^(\s*)([^]*\S)(\s*)$/);
            nN.text = NN[2], nN.raws.left = NN[1], nN.raws.right = NN[3]
          }
        }
        createTokenizer() {
          this.tokenizer = nN(this.input)
        }
        decl(nN, eN) {
          let tN = new NN;
          this.init(tN, nN[0][2]);
          let ON, VN = nN[nN.length - 1];
          for (";" === VN[0] && (this.semicolon = !0, nN.pop()), tN.source.end = this.EY(VN[3] || VN[2] || function(NN) {
              for (let nN = NN.length - 1; nN >= 0; nN--) {
                let eN = NN[nN],
                  tN = eN[3] || eN[2];
                if (tN) return tN
              }
            }(nN)), tN.source.end.offset++;
            "word" !== nN[0][0];) 1 === nN.length && this.unknownWord(nN), tN.raws.before += nN.shift()[1];
          for (tN.source.start = this.EY(nN[0][2]), tN.prop = ""; nN.length;) {
            let NN = nN[0][0];
            if (":" === NN || "space" === NN || "comment" === NN) break;
            tN.prop += nN.shift()[1]
          }
          for (tN.raws.between = ""; nN.length;) {
            if (ON = nN.shift(), ":" === ON[0]) {
              tN.raws.between += ON[1];
              break
            }
            "word" === ON[0] && /\w/.test(ON[1]) && this.unknownWord([ON]), tN.raws.between += ON[1]
          }
          "_" !== tN.prop[0] && "*" !== tN.prop[0] || (tN.raws.before += tN.prop[0], tN.prop = tN.prop.slice(1));
          let uN, KN = [];
          for (; nN.length && (uN = nN[0][0], "space" === uN || "comment" === uN);) KN.push(nN.shift());
          this.precheckMissedSemicolon(nN);
          for (let NN = nN.length - 1; NN >= 0; NN--) {
            if (ON = nN[NN], "!important" === ON[1].toLowerCase()) {
              tN.important = !0;
              let eN = this.stringFrom(nN, NN);
              eN = this.spacesFromEnd(nN) + eN, " !important" !== eN && (tN.raws.important = eN);
              break
            }
            if ("important" === ON[1].toLowerCase()) {
              let eN = nN.slice(0),
                ON = "";
              for (let nN = NN; nN > 0; nN--) {
                let NN = eN[nN][0];
                if (0 === ON.trim().indexOf("!") && "space" !== NN) break;
                ON = eN.pop()[1] + ON
              }
              0 === ON.trim().indexOf("!") && (tN.important = !0, tN.raws.important = ON, nN = eN)
            }
            if ("space" !== ON[0] && "comment" !== ON[0]) break
          }
          nN.some((NN => "space" !== NN[0] && "comment" !== NN[0])) && (tN.raws.between += KN.map((NN => NN[1])).join(""), KN = []), this.raw(tN, "value", KN.concat(nN), eN), tN.value.includes(":") && !eN && this.checkMissedSemicolon(nN)
        }
        doubleColon(NN) {
          throw this.input.error("Double colon", {
            offset: NN[2]
          }, {
            offset: NN[2] + NN[1].length
          })
        }
        emptyRule(NN) {
          let nN = new VN;
          this.init(nN, NN[2]), nN.selector = "", nN.raws.between = "", this.current = nN
        }
        end(NN) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.EY(NN[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(NN)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.EY(this.tokenizer.position())
        }
        freeSemicolon(NN) {
          if (this.spaces += NN[1], this.current.nodes) {
            let NN = this.current.nodes[this.current.nodes.length - 1];
            NN && "rule" === NN.type && !NN.raws.ownSemicolon && (NN.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        EY(NN) {
          let nN = this.input.fromOffset(NN);
          return {
            column: nN.col,
            line: nN.line,
            offset: NN
          }
        }
        init(NN, nN) {
          this.current.push(NN), NN.source = {
            input: this.input,
            start: this.EY(nN)
          }, NN.raws.before = this.spaces, this.spaces = "", "comment" !== NN.type && (this.semicolon = !1)
        }
        other(NN) {
          let nN = !1,
            eN = null,
            tN = !1,
            ON = null,
            VN = [],
            uN = NN[1].startsWith("--"),
            KN = [],
            HN = NN;
          for (; HN;) {
            if (eN = HN[0], KN.push(HN), "(" === eN || "[" === eN) ON || (ON = HN), VN.push("(" === eN ? ")" : "]");
            else if (uN && tN && "{" === eN) ON || (ON = HN), VN.push("}");
            else if (0 === VN.length) {
              if (";" === eN) {
                if (tN) return void this.decl(KN, uN);
                break
              }
              if ("{" === eN) return void this.rule(KN);
              if ("}" === eN) {
                this.tokenizer.back(KN.pop()), nN = !0;
                break
              }
              ":" === eN && (tN = !0)
            } else eN === VN[VN.length - 1] && (VN.pop(), 0 === VN.length && (ON = null));
            HN = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (nN = !0), VN.length > 0 && this.unclosedBracket(ON), nN && tN) {
            if (!uN)
              for (; KN.length && (HN = KN[KN.length - 1][0], "space" === HN || "comment" === HN);) this.tokenizer.back(KN.pop());
            this.decl(KN, uN)
          } else this.unknownWord(KN)
        }
        parse() {
          let NN;
          for (; !this.tokenizer.endOfFile();) switch (NN = this.tokenizer.nextToken(), NN[0]) {
            case "space":
              this.spaces += NN[1];
              break;
            case ";":
              this.freeSemicolon(NN);
              break;
            case "}":
              this.end(NN);
              break;
            case "comment":
              this.comment(NN);
              break;
            case "at-word":
              this.atrule(NN);
              break;
            case "{":
              this.emptyRule(NN);
              break;
            default:
              this.other(NN)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(NN, nN, eN, tN) {
          let ON, VN, KN, HN, FN = eN.length,
            fN = "",
            rN = !0;
          for (let dN = 0; dN < FN; dN += 1) ON = eN[dN], VN = ON[0], "space" !== VN || dN !== FN - 1 || tN ? "comment" === VN ? (HN = eN[dN - 1] ? eN[dN - 1][0] : "empty", KN = eN[dN + 1] ? eN[dN + 1][0] : "empty", uN[HN] || uN[KN] || "," === fN.slice(-1) ? rN = !1 : fN += ON[1]) : fN += ON[1] : rN = !1;
          if (!rN) {
            let tN = eN.reduce(((NN, nN) => NN + nN[1]), "");
            NN.raws[nN] = {
              raw: tN,
              value: fN
            }
          }
          NN[nN] = fN
        }
        rule(NN) {
          NN.pop();
          let nN = new VN;
          this.init(nN, NN[0][2]), nN.raws.between = this.spacesAndCommentsFromEnd(NN), this.raw(nN, "selector", NN), this.current = nN
        }
        spacesAndCommentsFromEnd(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[NN.length - 1][0], "space" === nN || "comment" === nN);) eN = NN.pop()[1] + eN;
          return eN
        }
        spacesAndCommentsFromStart(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[0][0], "space" === nN || "comment" === nN);) eN += NN.shift()[1];
          return eN
        }
        spacesFromEnd(NN) {
          let nN, eN = "";
          for (; NN.length && (nN = NN[NN.length - 1][0], "space" === nN);) eN = NN.pop()[1] + eN;
          return eN
        }
        stringFrom(NN, nN) {
          let eN = "";
          for (let tN = nN; tN < NN.length; tN++) eN += NN[tN][1];
          return NN.splice(nN, NN.length - nN), eN
        }
        unclosedBlock() {
          let NN = this.current.source.start;
          throw this.input.error("Unclosed block", NN.line, NN.column)
        }
        unclosedBracket(NN) {
          throw this.input.error("Unclosed bracket", {
            offset: NN[2]
          }, {
            offset: NN[2] + 1
          })
        }
        unexpectedClose(NN) {
          throw this.input.error("Unexpected }", {
            offset: NN[2]
          }, {
            offset: NN[2] + 1
          })
        }
        unknownWord(NN) {
          throw this.input.error("Unknown word", {
            offset: NN[0][2]
          }, {
            offset: NN[0][2] + NN[0][1].length
          })
        }
        unnamedAtrule(NN, nN) {
          throw this.input.error("At-rule without name", {
            offset: nN[2]
          }, {
            offset: nN[2] + nN[1].length
          })
        }
      }
    }

    function PO() {
      if (LO) return dO;
      LO = 1;
      let NN = pO(),
        nN = aO(),
        eN = CO();

      function tN(NN, tN) {
        let ON = new eN(NN, tN),
          VN = new nN(ON);
        try {
          VN.parse()
        } catch (uN) {
          throw uN
        }
        return VN.root
      }
      return dO = tN, tN.default = tN, NN.registerParse(tN), dO
    }

    function EO() {
      if (jO) return BO;
      jO = 1;
      let {
        isClean: NN,
        my: nN
      } = ZO(), eN = MO(), tN = GO(), ON = pO(), VN = vO(), uN = (IO(), kO()), KN = PO(), HN = QO();
      const FN = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        fN = {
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
        rN = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function dN(NN) {
        return "object" === typeof NN && "function" === typeof NN.then
      }

      function LN(NN) {
        let nN = !1,
          eN = FN[NN.type];
        return "decl" === NN.type ? nN = NN.prop.toLowerCase() : "atrule" === NN.type && (nN = NN.name.toLowerCase()), nN && NN.append ? [eN, eN + "-" + nN, 0, eN + "Exit", eN + "Exit-" + nN] : nN ? [eN, eN + "-" + nN, eN + "Exit", eN + "Exit-" + nN] : NN.append ? [eN, 0, eN + "Exit"] : [eN, eN + "Exit"]
      }

      function BN(NN) {
        let nN;
        return nN = "document" === NN.type ? ["Document", 0, "DocumentExit"] : "root" === NN.type ? ["Root", 0, "RootExit"] : LN(NN), {
          eventIndex: 0,
          events: nN,
          iterator: 0,
          node: NN,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jN(nN) {
        return nN[NN] = !1, nN.nodes && nN.nodes.forEach((NN => jN(NN))), nN
      }
      let TN = {};
      class hN {
        constructor(NN, eN, tN) {
          let VN;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof eN || null === eN || "root" !== eN.type && "document" !== eN.type)
            if (eN instanceof hN || eN instanceof uN) VN = jN(eN.root), eN.map && ("undefined" === typeof tN.map && (tN.map = {}), tN.map.inline || (tN.map.inline = !1), tN.map.prev = eN.map);
            else {
              let NN = KN;
              tN.syntax && (NN = tN.syntax.parse), tN.parser && (NN = tN.parser), NN.parse && (NN = NN.parse);
              try {
                VN = NN(eN, tN)
              } catch (HN) {
                this.processed = !0, this.error = HN
              }
              VN && !VN[nN] && ON.rebuild(VN)
            }
          else VN = jN(eN);
          this.result = new uN(NN, VN, tN), this.helpers = {
            ...TN,
            postcss: TN,
            result: this.result
          }, this.plugins = this.processor.plugins.map((NN => "object" === typeof NN && NN.prepare ? {
            ...NN,
            ...NN.prepare(this.result)
          } : NN))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (NN) {
          return this.async().catch(NN)
        } finally(NN) {
          return this.async().then(NN, NN)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(NN, nN) {
          let eN = this.result.lastPlugin;
          try {
            nN && nN.addToError(NN), this.error = NN, "CssSyntaxError" !== NN.name || NN.plugin ? eN.postcssVersion : (NN.plugin = eN.postcssPlugin, NN.setMessage())
          } catch (tN) {
            console && console.error && console.error(tN)
          }
          return NN
        }
        prepareVisitors() {
          this.listeners = {};
          let NN = (NN, nN, eN) => {
            this.listeners[nN] || (this.listeners[nN] = []), this.listeners[nN].push([NN, eN])
          };
          for (let nN of this.plugins)
            if ("object" === typeof nN)
              for (let eN in nN) {
                if (!fN[eN] && /^[A-Z]/.test(eN)) throw new Error(`Unknown event ${eN} in ${nN.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!rN[eN])
                  if ("object" === typeof nN[eN])
                    for (let tN in nN[eN]) NN(nN, "*" === tN ? eN : eN + "-" + tN.toLowerCase(), nN[eN][tN]);
                  else "function" === typeof nN[eN] && NN(nN, eN, nN[eN])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let NN = 0; NN < this.plugins.length; NN++) {
            let eN = this.plugins[NN],
              tN = this.runOnRoot(eN);
            if (dN(tN)) try {
              await tN
            } catch (nN) {
              throw this.handleError(nN)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let nN = this.result.root;
            for (; !nN[NN];) {
              nN[NN] = !0;
              let tN = [BN(nN)];
              for (; tN.length > 0;) {
                let NN = this.visitTick(tN);
                if (dN(NN)) try {
                  await NN
                } catch (eN) {
                  let NN = tN[tN.length - 1].node;
                  throw this.handleError(eN, NN)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [NN, tN] of this.listeners.OnceExit) {
                this.result.lastPlugin = NN;
                try {
                  if ("document" === nN.type) {
                    let NN = nN.nodes.map((NN => tN(NN, this.helpers)));
                    await Promise.all(NN)
                  } else await tN(nN, this.helpers)
                } catch (eN) {
                  throw this.handleError(eN)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(NN) {
          this.result.lastPlugin = NN;
          try {
            if ("object" === typeof NN && NN.Once) {
              if ("document" === this.result.root.type) {
                let nN = this.result.root.nodes.map((nN => NN.Once(nN, this.helpers)));
                return dN(nN[0]) ? Promise.all(nN) : nN
              }
              return NN.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof NN) return NN(this.result.root, this.result)
          } catch (nN) {
            throw this.handleError(nN)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let NN = this.result.opts,
            nN = tN;
          NN.syntax && (nN = NN.syntax.stringify), NN.stringifier && (nN = NN.stringifier), nN.stringify && (nN = nN.stringify);
          let ON = new eN(nN, this.result.root, this.result.opts).generate();
          return this.result.css = ON[0], this.result.map = ON[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let NN of this.plugins) {
            if (dN(this.runOnRoot(NN))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let nN = this.result.root;
            for (; !nN[NN];) nN[NN] = !0, this.walkSync(nN);
            if (this.listeners.OnceExit)
              if ("document" === nN.type)
                for (let NN of nN.nodes) this.visitSync(this.listeners.OnceExit, NN);
              else this.visitSync(this.listeners.OnceExit, nN)
          }
          return this.result
        }
        then(NN, nN) {
          return this.async().then(NN, nN)
        }
        toString() {
          return this.css
        }
        visitSync(NN, nN) {
          for (let [tN, ON] of NN) {
            let NN;
            this.result.lastPlugin = tN;
            try {
              NN = ON(nN, this.helpers)
            } catch (eN) {
              throw this.handleError(eN, nN.proxyOf)
            }
            if ("root" !== nN.type && "document" !== nN.type && !nN.parent) return !0;
            if (dN(NN)) throw this.getAsyncError()
          }
        }
        visitTick(nN) {
          let eN = nN[nN.length - 1],
            {
              node: tN,
              visitors: ON
            } = eN;
          if ("root" !== tN.type && "document" !== tN.type && !tN.parent) return void nN.pop();
          if (ON.length > 0 && eN.visitorIndex < ON.length) {
            let [NN, nN] = ON[eN.visitorIndex];
            eN.visitorIndex += 1, eN.visitorIndex === ON.length && (eN.visitors = [], eN.visitorIndex = 0), this.result.lastPlugin = NN;
            try {
              return nN(tN.toProxy(), this.helpers)
            } catch (uN) {
              throw this.handleError(uN, tN)
            }
          }
          if (0 !== eN.iterator) {
            let ON, VN = eN.iterator;
            for (; ON = tN.nodes[tN.indexes[VN]];)
              if (tN.indexes[VN] += 1, !ON[NN]) return ON[NN] = !0, void nN.push(BN(ON));
            eN.iterator = 0, delete tN.indexes[VN]
          }
          let VN = eN.events;
          for (; eN.eventIndex < VN.length;) {
            let nN = VN[eN.eventIndex];
            if (eN.eventIndex += 1, 0 === nN) return void(tN.nodes && tN.nodes.length && (tN[NN] = !0, eN.iterator = tN.getIterator()));
            if (this.listeners[nN]) return void(eN.visitors = this.listeners[nN])
          }
          nN.pop()
        }
        walkSync(nN) {
          nN[NN] = !0;
          let eN = LN(nN);
          for (let tN of eN)
            if (0 === tN) nN.nodes && nN.each((nN => {
              nN[NN] || this.walkSync(nN)
            }));
            else {
              let NN = this.listeners[tN];
              if (NN && this.visitSync(NN, nN.toProxy())) return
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
      return hN.registerPostcss = NN => {
        TN = NN
      }, BO = hN, hN.default = hN, HN.registerLazyResult(hN), VN.registerLazyResult(hN), BO
    }

    function mO() {
      if (XO) return RO;
      XO = 1;
      let NN = function() {
          if (hO) return TO;
          hO = 1;
          let NN = MO(),
            nN = GO(),
            eN = (IO(), PO());
          const tN = kO();
          class ON {
            constructor(eN, ON, VN) {
              let uN;
              ON = ON.toString(), this.stringified = !1, this._processor = eN, this._css = ON, this._opts = VN, this._map = void 0;
              let KN = nN;
              this.result = new tN(this._processor, uN, this._opts), this.result.css = ON;
              let HN = this;
              Object.defineProperty(this.result, "root", {
                get: () => HN.root
              });
              let FN = new NN(KN, uN, this._opts, ON);
              if (FN.isMap()) {
                let [NN, nN] = FN.generate();
                NN && (this.result.css = NN), nN && (this.result.map = nN)
              } else FN.clearAnnotation(), this.result.css = FN.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (NN) {
              return this.async().catch(NN)
            } finally(NN) {
              return this.async().then(NN, NN)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(NN, nN) {
              return this.async().then(NN, nN)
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
              let NN, nN = eN;
              try {
                NN = nN(this._css, this._opts)
              } catch (tN) {
                this.error = tN
              }
              if (this.error) throw this.error;
              return this._root = NN, NN
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return TO = ON, ON.default = ON, TO
        }(),
        nN = EO(),
        eN = vO(),
        tN = QO();
      class ON {
        constructor() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(NN)
        }
        normalize(NN) {
          let nN = [];
          for (let eN of NN)
            if (!0 === eN.postcss ? eN = eN() : eN.postcss && (eN = eN.postcss), "object" === typeof eN && Array.isArray(eN.plugins)) nN = nN.concat(eN.plugins);
            else if ("object" === typeof eN && eN.postcssPlugin) nN.push(eN);
          else if ("function" === typeof eN) nN.push(eN);
          else {
            if ("object" !== typeof eN || !eN.parse && !eN.stringify) throw new Error(eN + " is not a PostCSS plugin")
          }
          return nN
        }
        process(eN) {
          let tN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || tN.parser || tN.stringifier || tN.syntax ? new nN(this, eN, tN) : new NN(this, eN, tN)
        }
        use(NN) {
          return this.plugins = this.plugins.concat(this.normalize([NN])), this
        }
      }
      return RO = ON, ON.default = ON, tN.registerProcessor(ON), eN.registerProcessor(ON), RO
    }
    const WO = Lt(function() {
      if (iO) return JO;
      iO = 1;
      let NN = gt(),
        nN = cO(),
        eN = EO(),
        tN = pO(),
        ON = mO(),
        VN = GO(),
        uN = function() {
          if (gO) return YO;
          gO = 1;
          let NN = cO(),
            nN = yO(),
            eN = DO(),
            tN = UO(),
            ON = CO(),
            VN = QO(),
            uN = xO();

          function KN(HN, FN) {
            if (Array.isArray(HN)) return HN.map((NN => KN(NN)));
            let {
              inputs: fN,
              ...rN
            } = HN;
            if (fN) {
              FN = [];
              for (let NN of fN) {
                let eN = {
                  ...NN,
                  __proto__: ON.prototype
                };
                eN.map && (eN.map = {
                  ...eN.map,
                  __proto__: nN.prototype
                }), FN.push(eN)
              }
            }
            if (rN.nodes && (rN.nodes = HN.nodes.map((NN => KN(NN, FN)))), rN.source) {
              let {
                inputId: NN,
                ...nN
              } = rN.source;
              rN.source = nN, null != NN && (rN.source.input = FN[NN])
            }
            if ("root" === rN.type) return new VN(rN);
            if ("decl" === rN.type) return new NN(rN);
            if ("rule" === rN.type) return new uN(rN);
            if ("comment" === rN.type) return new eN(rN);
            if ("atrule" === rN.type) return new tN(rN);
            throw new Error("Unknown node type: " + HN.type)
          }
          return YO = KN, KN.default = KN, YO
        }(),
        KN = vO(),
        HN = SO(),
        FN = DO(),
        fN = UO(),
        rN = kO(),
        dN = CO(),
        LN = PO(),
        BN = lO(),
        jN = xO(),
        TN = QO(),
        hN = sO();

      function RN() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        return 1 === nN.length && Array.isArray(nN[0]) && (nN = nN[0]), new ON(nN)
      }
      return RN.plugin = function(NN, nN) {
        let eN, tN = !1;

        function VN() {
          console && console.warn && !tN && (tN = !0, console.warn(NN + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(NN + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let eN = nN(...arguments);
          return eN.postcssPlugin = NN, eN.postcssVersion = (new ON).version, eN
        }
        return Object.defineProperty(VN, "postcss", {
          get: () => (eN || (eN = VN()), eN)
        }), VN.process = function(NN, nN, eN) {
          return RN([VN(eN)]).process(NN, nN)
        }, VN
      }, RN.stringify = VN, RN.parse = LN, RN.fromJSON = uN, RN.list = BN, RN.comment = NN => new FN(NN), RN.atRule = NN => new fN(NN), RN.decl = NN => new nN(NN), RN.rule = NN => new jN(NN), RN.root = NN => new TN(NN), RN.document = NN => new KN(NN), RN.CssSyntaxError = NN, RN.Declaration = nN, RN.j_ = tN, RN.Processor = ON, RN.Document = KN, RN.Comment = FN, RN.Warning = HN, RN.AtRule = fN, RN.Result = rN, RN.Input = dN, RN.Rule = jN, RN.Root = TN, RN.Node = hN, eN.registerPostcss(RN), JO = RN, RN.default = RN, JO
    }());
    WO.stringify, WO.fromJSON, WO.plugin, WO.parse, WO.list, WO.document, WO.comment, WO.atRule, WO.rule, WO.decl, WO.root, WO.CssSyntaxError, WO.Declaration, WO.j_, WO.Processor, WO.Document, WO.Comment, WO.Warning, WO.AtRule, WO.Result, WO.Input, WO.Rule, WO.Root, WO.Node;
    var zO = (NN => (NN[NN.Document = 0] = "Document", NN[NN.DocumentType = 1] = "DocumentType", NN[NN.Element = 2] = "Element", NN[NN.Text = 3] = "Text", NN[NN.CDATA = 4] = "CDATA", NN[NN.Comment = 5] = "Comment", NN))(zO || {});

    function qO(NN) {
      const nN = [];
      for (const eN in NN) {
        const tN = NN[eN];
        if ("string" !== typeof tN) continue;
        const ON = tV(eN);
        nN.push(`${ON}: ${tN};`)
      }
      return nN.join(" ")
    }
    const AO = /-([a-z])/g,
      NV = /^--[a-zA-Z0-9-]+$/,
      nV = NN => NV.test(NN) ? NN : NN.replace(AO, ((NN, nN) => nN ? nN.toUpperCase() : "")),
      eV = /\B([A-Z])/g,
      tV = NN => NN.replace(eV, "-$1").toLowerCase();
    class OV {
      constructor() {
        Ft(this, "parentElement", null), Ft(this, "parentNode", null), Ft(this, "ownerDocument"), Ft(this, "firstChild", null), Ft(this, "lastChild", null), Ft(this, "previousSibling", null), Ft(this, "nextSibling", null), Ft(this, "ELEMENT_NODE", 1), Ft(this, "TEXT_NODE", 3), Ft(this, "nodeType"), Ft(this, "nodeName"), Ft(this, "RRNodeType")
      }
      get childNodes() {
        const NN = [];
        let nN = this.firstChild;
        for (; nN;) NN.push(nN), nN = nN.nextSibling;
        return NN
      }
      contains(NN) {
        if (!(NN instanceof OV)) return !1;
        if (NN.ownerDocument !== this.ownerDocument) return !1;
        if (NN === this) return !0;
        for (; NN.parentNode;) {
          if (NN.parentNode === this) return !0;
          NN = NN.parentNode
        }
        return !1
      }
      appendChild(NN) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(NN, nN) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(NN) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class VV extends OV {
      constructor() {
        for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
        super(nN), Ft(this, "nodeType", 9), Ft(this, "nodeName", "#document"), Ft(this, "compatMode", "CSS1Compat"), Ft(this, "RRNodeType", zO.Document), Ft(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((NN => NN.RRNodeType === zO.Element && "HTML" === NN.tagName)) || null
      }
      get body() {
        var NN;
        return (null == (NN = this.documentElement) ? void 0 : NN.childNodes.find((NN => NN.RRNodeType === zO.Element && "BODY" === NN.tagName))) || null
      }
      get head() {
        var NN;
        return (null == (NN = this.documentElement) ? void 0 : NN.childNodes.find((NN => NN.RRNodeType === zO.Element && "HEAD" === NN.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(NN) {
        const nN = NN.RRNodeType;
        if ((nN === zO.Element || nN === zO.DocumentType) && this.childNodes.some((NN => NN.RRNodeType === nN))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${nN===zO.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const eN = BV(this, NN);
        return eN.parentElement = null, eN
      }
      insertBefore(NN, nN) {
        const eN = NN.RRNodeType;
        if ((eN === zO.Element || eN === zO.DocumentType) && this.childNodes.some((NN => NN.RRNodeType === eN))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${eN===zO.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const tN = jV(this, NN, nN);
        return tN.parentElement = null, tN
      }
      removeChild(NN) {
        return TV(this, NN)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(NN) {
        let nN;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === NN ? nN = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === NN && (nN = "-//W3C//DTD HTML 4.0 Transitional//EN"), nN) {
          const NN = this.createDocumentType("html", nN, "");
          this.open(), this.appendChild(NN)
        }
      }
      createDocument(NN, nN, eN) {
        return new VV
      }
      createDocumentType(NN, nN, eN) {
        const tN = new uV(NN, nN, eN);
        return tN.ownerDocument = this, tN
      }
      createElement(NN) {
        const nN = new KV(NN);
        return nN.ownerDocument = this, nN
      }
      createElementNS(NN, nN) {
        return this.createElement(nN)
      }
      createTextNode(NN) {
        const nN = new fV(NN);
        return nN.ownerDocument = this, nN
      }
      createComment(NN) {
        const nN = new rV(NN);
        return nN.ownerDocument = this, nN
      }
      createCDATASection(NN) {
        const nN = new dV(NN);
        return nN.ownerDocument = this, nN
      }
      toString() {
        return "RRDocument"
      }
    }
    class uV extends OV {
      constructor(NN, nN, eN) {
        super(), Ft(this, "nodeType", 10), Ft(this, "RRNodeType", zO.DocumentType), Ft(this, "name"), Ft(this, "publicId"), Ft(this, "systemId"), Ft(this, "textContent", null), this.name = NN, this.publicId = nN, this.systemId = eN, this.nodeName = NN
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class KV extends OV {
      constructor(NN) {
        super(), Ft(this, "nodeType", 1), Ft(this, "RRNodeType", zO.Element), Ft(this, "tagName"), Ft(this, "attributes", {}), Ft(this, "shadowRoot", null), Ft(this, "scrollLeft"), Ft(this, "scrollTop"), this.tagName = NN.toUpperCase(), this.nodeName = NN.toUpperCase()
      }
      get textContent() {
        let NN = "";
        return this.childNodes.forEach((nN => NN += nN.textContent)), NN
      }
      set textContent(NN) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(NN))
      }
      get classList() {
        return new LV(this.attributes.class, (NN => {
          this.attributes.class = NN
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const NN = this.attributes.style ? function(NN) {
            const nN = {},
              eN = /:(.+)/;
            return NN.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(NN) {
              if (NN) {
                const tN = NN.split(eN);
                tN.length > 1 && (nN[nV(tN[0].trim())] = tN[1].trim())
              }
            })), nN
          }(this.attributes.style) : {},
          nN = /\B([A-Z])/g;
        return NN.setProperty = (eN, tN, ON) => {
          if (nN.test(eN)) return;
          const VN = nV(eN);
          tN ? NN[VN] = tN : delete NN[VN], "important" === ON && (NN[VN] += " !important"), this.attributes.style = qO(NN)
        }, NN.removeProperty = eN => {
          if (nN.test(eN)) return "";
          const tN = nV(eN),
            ON = NN[tN] || "";
          return delete NN[tN], this.attributes.style = qO(NN), ON
        }, NN
      }
      getAttribute(NN) {
        return void 0 === this.attributes[NN] ? null : this.attributes[NN]
      }
      setAttribute(NN, nN) {
        this.attributes[NN] = nN
      }
      setAttributeNS(NN, nN, eN) {
        this.setAttribute(nN, eN)
      }
      removeAttribute(NN) {
        delete this.attributes[NN]
      }
      appendChild(NN) {
        return BV(this, NN)
      }
      insertBefore(NN, nN) {
        return jV(this, NN, nN)
      }
      removeChild(NN) {
        return TV(this, NN)
      }
      attachShadow(NN) {
        const nN = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = nN, nN
      }
      dispatchEvent(NN) {
        return !0
      }
      toString() {
        let NN = "";
        for (const nN in this.attributes) NN += `${nN}="${this.attributes[nN]}" `;
        return `${this.tagName} ${NN}`
      }
    }
    class HV extends KV {
      constructor() {
        super(...arguments), Ft(this, "currentTime"), Ft(this, "volume"), Ft(this, "paused"), Ft(this, "muted"), Ft(this, "playbackRate"), Ft(this, "loop")
      }
      attachShadow(NN) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class FV extends KV {
      constructor() {
        super(...arguments), Ft(this, "tagName", "DIALOG"), Ft(this, "nodeName", "DIALOG")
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
    class fV extends OV {
      constructor(NN) {
        super(), Ft(this, "nodeType", 3), Ft(this, "nodeName", "#text"), Ft(this, "RRNodeType", zO.Text), Ft(this, "data"), this.data = NN
      }
      get textContent() {
        return this.data
      }
      set textContent(NN) {
        this.data = NN
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class rV extends OV {
      constructor(NN) {
        super(), Ft(this, "nodeType", 8), Ft(this, "nodeName", "#comment"), Ft(this, "RRNodeType", zO.Comment), Ft(this, "data"), this.data = NN
      }
      get textContent() {
        return this.data
      }
      set textContent(NN) {
        this.data = NN
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class dV extends OV {
      constructor(NN) {
        super(), Ft(this, "nodeName", "#cdata-section"), Ft(this, "nodeType", 4), Ft(this, "RRNodeType", zO.CDATA), Ft(this, "data"), this.data = NN
      }
      get textContent() {
        return this.data
      }
      set textContent(NN) {
        this.data = NN
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class LV {
      constructor(NN, nN) {
        var eN = this;
        if (Ft(this, "onChange"), Ft(this, "classes", []), Ft(this, "add", (function() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            for (const ON of nN) {
              const NN = String(ON);
              eN.classes.indexOf(NN) >= 0 || eN.classes.push(NN)
            }
            eN.onChange && eN.onChange(eN.classes.join(" "))
          })), Ft(this, "remove", (function() {
            for (var NN = arguments.length, nN = new Array(NN), tN = 0; tN < NN; tN++) nN[tN] = arguments[tN];
            eN.classes = eN.classes.filter((NN => -1 === nN.indexOf(NN))), eN.onChange && eN.onChange(eN.classes.join(" "))
          })), NN) {
          const nN = NN.trim().split(/\s+/);
          this.classes.push(...nN)
        }
        this.onChange = nN
      }
    }

    function BV(NN, nN) {
      return nN.parentNode && nN.parentNode.removeChild(nN), NN.lastChild ? (NN.lastChild.nextSibling = nN, nN.previousSibling = NN.lastChild) : (NN.firstChild = nN, nN.previousSibling = null), NN.lastChild = nN, nN.nextSibling = null, nN.parentNode = NN, nN.parentElement = NN, nN.ownerDocument = NN.ownerDocument, nN
    }

    function jV(NN, nN, eN) {
      if (!eN) return BV(NN, nN);
      if (eN.parentNode !== NN) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return nN === eN || (nN.parentNode && nN.parentNode.removeChild(nN), nN.previousSibling = eN.previousSibling, eN.previousSibling = nN, nN.nextSibling = eN, nN.previousSibling ? nN.previousSibling.nextSibling = nN : NN.firstChild = nN, nN.parentElement = NN, nN.parentNode = NN, nN.ownerDocument = NN.ownerDocument), nN
    }

    function TV(NN, nN) {
      if (nN.parentNode !== NN) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return nN.previousSibling ? nN.previousSibling.nextSibling = nN.nextSibling : NN.firstChild = nN.nextSibling, nN.nextSibling ? nN.nextSibling.previousSibling = nN.previousSibling : NN.lastChild = nN.previousSibling, nN.previousSibling = null, nN.nextSibling = null, nN.parentElement = null, nN.parentNode = null, nN
    }
    var hV = (NN => (NN[NN.PLACEHOLDER = 0] = "PLACEHOLDER", NN[NN.ELEMENT_NODE = 1] = "ELEMENT_NODE", NN[NN.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", NN[NN.TEXT_NODE = 3] = "TEXT_NODE", NN[NN.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", NN[NN.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", NN[NN.ENTITY_NODE = 6] = "ENTITY_NODE", NN[NN.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", NN[NN.COMMENT_NODE = 8] = "COMMENT_NODE", NN[NN.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", NN[NN.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", NN[NN.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", NN))(hV || {});
    const RV = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      XV = {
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
    let YV = null;

    function gV(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nN.mirror || nN.ownerDocument.mirror;
      NN = function(NN, nN, eN, tN) {
          var ON;
          eN.afterAppend && !YV && (YV = new WeakSet, setTimeout((() => {
            YV = null
          }), 0));
          if (!wV(NN, nN)) {
            const VN = iV(nN, eN.mirror, tN);
            null == (ON = NN.parentNode) || ON.replaceChild(VN, NN), NN = VN
          }
          switch (nN.RRNodeType) {
            case zO.Document:
              if (!ZV(NN, nN, eN.mirror, tN)) {
                const ON = tN.getMeta(nN);
                ON && (eN.mirror.removeNodeFromMap(NN), NN.close(), NN.open(), eN.mirror.add(NN, ON), null == YV || YV.add(NN))
              }
              break;
            case zO.Element: {
              const ON = NN,
                VN = nN;
              switch (VN.tagName) {
                case "IFRAME": {
                  const ON = NN.contentDocument;
                  if (!ON) break;
                  gV(ON, nN.contentDocument, eN, tN);
                  break
                }
              }
              VN.shadowRoot && (ON.shadowRoot || ON.attachShadow({
                  mode: "open"
                }), JV(ON.shadowRoot, VN.shadowRoot, eN, tN)),
                function(NN, nN, eN) {
                  const tN = NN.attributes,
                    ON = nN.attributes;
                  for (const uN in ON) {
                    const tN = ON[uN],
                      KN = eN.getMeta(nN);
                    if ((null == KN ? void 0 : KN.isSVG) && RV[uN]) NN.setAttributeNS(RV[uN], uN, tN);
                    else if ("CANVAS" === nN.tagName && "rr_dataURL" === uN) {
                      const nN = document.createElement("img");
                      nN.src = tN, nN.onload = () => {
                        const eN = NN.getContext("2d");
                        eN && eN.drawImage(nN, 0, 0, nN.width, nN.height)
                      }
                    } else {
                      if ("IFRAME" === nN.tagName && "srcdoc" === uN) continue;
                      try {
                        NN.setAttribute(uN, tN)
                      } catch (VN) {
                        console.warn(VN)
                      }
                    }
                  }
                  for (const {
                      name: uN
                    }
                    of Array.from(tN)) uN in ON || NN.removeAttribute(uN);
                  nN.scrollLeft && (NN.scrollLeft = nN.scrollLeft), nN.scrollTop && (NN.scrollTop = nN.scrollTop)
                }(ON, VN, tN);
              break
            }
          }
          return NN
        }(NN, nN, eN, tN), JV(NN, nN, eN, tN),
        function(NN, nN, eN) {
          var tN;
          switch (nN.RRNodeType) {
            case zO.Document: {
              const NN = nN.scrollData;
              NN && eN.applyScroll(NN, !0);
              break
            }
            case zO.Element: {
              const tN = NN,
                VN = nN;
              switch (VN.scrollData && eN.applyScroll(VN.scrollData, !0), VN.inputData && eN.applyInput(VN.inputData), VN.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const nN = NN,
                    eN = VN;
                  void 0 !== eN.paused && (eN.paused ? nN.pause() : nN.play()), void 0 !== eN.muted && (nN.muted = eN.muted), void 0 !== eN.volume && (nN.volume = eN.volume), void 0 !== eN.currentTime && (nN.currentTime = eN.currentTime), void 0 !== eN.playbackRate && (nN.playbackRate = eN.playbackRate), void 0 !== eN.loop && (nN.loop = eN.loop);
                  break
                }
                case "CANVAS": {
                  const ON = nN;
                  if (null !== ON.rr_dataURL) {
                    const NN = document.createElement("img");
                    NN.onload = () => {
                      const nN = tN.getContext("2d");
                      nN && nN.drawImage(NN, 0, 0, NN.width, NN.height)
                    }, NN.src = ON.rr_dataURL
                  }
                  ON.canvasMutations.forEach((nN => eN.applyCanvas(nN.event, nN.mutation, NN)));
                  break
                }
                case "STYLE": {
                  const NN = tN.sheet;
                  NN && nN.rules.forEach((nN => eN.applyStyleSheetMutation(nN, NN)));
                  break
                }
                case "DIALOG": {
                  const NN = tN,
                    nN = VN,
                    eN = NN.open,
                    uN = NN.matches("dialog:modal"),
                    KN = nN.open,
                    HN = nN.isModal,
                    FN = uN !== HN,
                    fN = eN !== KN;
                  if ((FN || eN && fN) && NN.close(), KN && (fN || FN)) try {
                    HN ? NN.showModal() : NN.show()
                  } catch (ON) {
                    console.warn(ON)
                  }
                  break
                }
              }
              break
            }
            case zO.Text:
            case zO.Comment:
            case zO.CDATA:
              NN.textContent !== nN.data && (NN.textContent = nN.data)
          }(null == YV ? void 0 : YV.has(NN)) && (YV.delete(NN), null == (tN = eN.afterAppend) || tN.call(eN, NN, eN.mirror.getId(NN)))
        }(NN, nN, eN)
    }

    function JV(NN, nN, eN, tN) {
      const ON = Array.from(NN.childNodes),
        VN = nN.childNodes;
      if (0 === ON.length && 0 === VN.length) return;
      let uN, KN, HN = 0,
        FN = ON.length - 1,
        fN = 0,
        rN = VN.length - 1,
        dN = ON[HN],
        LN = ON[FN],
        BN = VN[fN],
        jN = VN[rN];
      for (; HN <= FN && fN <= rN;)
        if (void 0 === dN) dN = ON[++HN];
        else if (void 0 === LN) LN = ON[--FN];
      else if (ZV(dN, BN, eN.mirror, tN)) dN = ON[++HN], BN = VN[++fN];
      else if (ZV(LN, jN, eN.mirror, tN)) LN = ON[--FN], jN = VN[--rN];
      else if (ZV(dN, jN, eN.mirror, tN)) {
        try {
          NN.insertBefore(dN, LN.nextSibling)
        } catch (RN) {
          console.warn(RN)
        }
        dN = ON[++HN], jN = VN[--rN]
      } else if (ZV(LN, BN, eN.mirror, tN)) {
        try {
          NN.insertBefore(LN, dN)
        } catch (RN) {
          console.warn(RN)
        }
        LN = ON[--FN], BN = VN[++fN]
      } else {
        if (!uN) {
          uN = {};
          for (let NN = HN; NN <= FN; NN++) {
            const nN = ON[NN];
            nN && eN.mirror.hasNode(nN) && (uN[eN.mirror.getId(nN)] = NN)
          }
        }
        KN = uN[tN.getId(BN)];
        const nN = ON[KN];
        if (void 0 !== KN && nN && ZV(nN, BN, eN.mirror, tN)) {
          try {
            NN.insertBefore(nN, dN)
          } catch (RN) {
            console.warn(RN)
          }
          ON[KN] = void 0
        } else {
          const nN = iV(BN, eN.mirror, tN);
          "#document" === NN.nodeName && dN && (nN.nodeType === nN.DOCUMENT_TYPE_NODE && dN.nodeType === dN.DOCUMENT_TYPE_NODE || nN.nodeType === nN.ELEMENT_NODE && dN.nodeType === dN.ELEMENT_NODE) && (NN.removeChild(dN), eN.mirror.removeNodeFromMap(dN), dN = ON[++HN]);
          try {
            NN.insertBefore(nN, dN || null)
          } catch (RN) {
            console.warn(RN)
          }
        }
        BN = VN[++fN]
      }
      if (HN > FN) {
        const nN = VN[rN + 1];
        let ON = null;
        for (nN && (ON = eN.mirror.juN(tN.getId(nN))); fN <= rN; ++fN) {
          const nN = iV(VN[fN], eN.mirror, tN);
          try {
            NN.insertBefore(nN, ON)
          } catch (RN) {
            console.warn(RN)
          }
        }
      } else if (fN > rN)
        for (; HN <= FN; HN++) {
          const nN = ON[HN];
          if (nN && nN.parentNode === NN) try {
            NN.removeChild(nN), eN.mirror.removeNodeFromMap(nN)
          } catch (RN) {
            console.warn(RN)
          }
        }
      let TN = NN.firstChild,
        hN = nN.firstChild;
      for (; null !== TN && null !== hN;) gV(TN, hN, eN, tN), TN = TN.nextSibling, hN = hN.nextSibling
    }

    function iV(NN, nN, eN) {
      const tN = eN.getId(NN),
        ON = eN.getMeta(NN);
      let VN = null;
      if (tN > -1 && (VN = nN.juN(tN)), null !== VN && wV(VN, NN)) return VN;
      switch (NN.RRNodeType) {
        case zO.Document:
          VN = new Document;
          break;
        case zO.DocumentType:
          VN = document.implementation.createDocumentType(NN.name, NN.publicId, NN.systemId);
          break;
        case zO.Element: {
          let nN = NN.tagName.toLowerCase();
          nN = XV[nN] || nN, VN = ON && "isSVG" in ON && (null == ON ? void 0 : ON.isSVG) ? document.createElementNS(RV.svg, nN) : document.createElement(NN.tagName);
          break
        }
        case zO.Text:
          VN = document.createTextNode(NN.data);
          break;
        case zO.Comment:
          VN = document.createComment(NN.data);
          break;
        case zO.CDATA:
          VN = document.createCDATASection(NN.data)
      }
      ON && nN.add(VN, {
        ...ON
      });
      try {
        null == YV || YV.add(VN)
      } catch (uN) {}
      return VN
    }

    function wV(NN, nN) {
      return NN.nodeType === nN.nodeType && (NN.nodeType !== NN.ELEMENT_NODE || NN.tagName.toUpperCase() === nN.tagName)
    }

    function ZV(NN, nN, eN, tN) {
      const ON = eN.getId(NN),
        VN = tN.getId(nN);
      return -1 !== ON && ON === VN && wV(NN, nN)
    }
    class bV extends VV {
      constructor(NN) {
        super(), Ft(this, "UNSERIALIZED_STARTING_ID", -2), Ft(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Ft(this, "mirror", new kV), Ft(this, "scrollData", null), NN && (this.mirror = NN)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(NN, nN, eN) {
        return new bV
      }
      createDocumentType(NN, nN, eN) {
        const tN = new GV(NN, nN, eN);
        return tN.ownerDocument = this, tN
      }
      createElement(NN) {
        const nN = NN.toUpperCase();
        let eN;
        switch (nN) {
          case "AUDIO":
          case "VIDEO":
            eN = new cV(nN);
            break;
          case "IFRAME":
            eN = new MV(nN, this.mirror);
            break;
          case "CANVAS":
            eN = new yV(nN);
            break;
          case "STYLE":
            eN = new CV(nN);
            break;
          case "DIALOG":
            eN = new oV(nN);
            break;
          default:
            eN = new sV(nN)
        }
        return eN.ownerDocument = this, eN
      }
      createComment(NN) {
        const nN = new pV(NN);
        return nN.ownerDocument = this, nN
      }
      createCDATASection(NN) {
        const nN = new vV(NN);
        return nN.ownerDocument = this, nN
      }
      createTextNode(NN) {
        const nN = new DV(NN);
        return nN.ownerDocument = this, nN
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const GV = uV;
    class sV extends KV {
      constructor() {
        super(...arguments), Ft(this, "inputData", null), Ft(this, "scrollData", null)
      }
    }
    class cV extends HV {}
    class oV extends FV {}
    class yV extends sV {
      constructor() {
        super(...arguments), Ft(this, "rr_dataURL", null), Ft(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class CV extends sV {
      constructor() {
        super(...arguments), Ft(this, "rules", [])
      }
    }
    class MV extends sV {
      constructor(NN, nN) {
        super(NN), Ft(this, "contentDocument", new bV), this.contentDocument.mirror = nN
      }
    }
    const DV = fV,
      pV = rV,
      vV = dV;

    function IV(NN, nN, eN, tN) {
      let ON;
      switch (NN.nodeType) {
        case hV.DOCUMENT_NODE:
          tN && "IFRAME" === tN.nodeName ? ON = tN.contentDocument : (ON = nN, ON.compatMode = NN.compatMode);
          break;
        case hV.DOCUMENT_TYPE_NODE: {
          const eN = NN;
          ON = nN.createDocumentType(eN.name, eN.publicId, eN.systemId);
          break
        }
        case hV.ELEMENT_NODE: {
          const eN = NN,
            tN = (VN = eN) instanceof HTMLFormElement ? "FORM" : VN.tagName.toUpperCase();
          ON = nN.createElement(tN);
          const uN = ON;
          for (const {
              name: NN,
              value: nN
            }
            of Array.from(eN.attributes)) uN.attributes[NN] = nN;
          eN.scrollLeft && (uN.scrollLeft = eN.scrollLeft), eN.scrollTop && (uN.scrollTop = eN.scrollTop);
          break
        }
        case hV.TEXT_NODE:
          ON = nN.createTextNode(NN.textContent || "");
          break;
        case hV.CDATA_SECTION_NODE:
          ON = nN.createCDATASection(NN.data);
          break;
        case hV.COMMENT_NODE:
          ON = nN.createComment(NN.textContent || "");
          break;
        case hV.DOCUMENT_FRAGMENT_NODE:
          ON = tN.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var VN;
      let uN = eN.getMeta(NN);
      return nN instanceof bV && (uN || (uN = UV(ON, nN.unserializedId), eN.add(NN, uN)), nN.mirror.add(ON, {
        ...uN
      })), ON
    }

    function SV(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new dt,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new bV;
      return function NN(tN, ON) {
        const VN = IV(tN, eN, nN, ON);
        if (null !== VN)
          if ("IFRAME" !== (null == ON ? void 0 : ON.nodeName) && tN.nodeType !== hV.DOCUMENT_FRAGMENT_NODE && (null == ON || ON.appendChild(VN), VN.parentNode = ON, VN.parentElement = ON), "IFRAME" === tN.nodeName) {
            const nN = tN.contentDocument;
            nN && NN(nN, VN)
          } else tN.nodeType !== hV.DOCUMENT_NODE && tN.nodeType !== hV.ELEMENT_NODE && tN.nodeType !== hV.DOCUMENT_FRAGMENT_NODE || (tN.nodeType === hV.ELEMENT_NODE && tN.shadowRoot && NN(tN.shadowRoot, VN), tN.childNodes.forEach((nN => NN(nN, VN))))
      }(NN, null), eN
    }
    class kV {
      constructor() {
        Ft(this, "idNodeMap", new Map), Ft(this, "nodeMetaMap", new WeakMap)
      }
      getId(NN) {
        var nN;
        if (!NN) return -1;
        return (null == (nN = this.getMeta(NN)) ? void 0 : nN.id) ?? -1
      }
      juN(NN) {
        return this.idNodeMap.get(NN) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(NN) {
        return this.nodeMetaMap.get(NN) || null
      }
      removeNodeFromMap(NN) {
        const nN = this.getId(NN);
        this.idNodeMap.delete(nN), NN.childNodes && NN.childNodes.forEach((NN => this.removeNodeFromMap(NN)))
      }
      has(NN) {
        return this.idNodeMap.has(NN)
      }
      hasNode(NN) {
        return this.nodeMetaMap.has(NN)
      }
      add(NN, nN) {
        const eN = nN.id;
        this.idNodeMap.set(eN, NN), this.nodeMetaMap.set(NN, nN)
      }
      replace(NN, nN) {
        const eN = this.juN(NN);
        if (eN) {
          const NN = this.nodeMetaMap.get(eN);
          NN && this.nodeMetaMap.set(nN, NN)
        }
        this.idNodeMap.set(NN, nN)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function UV(NN, nN) {
      switch (NN.RRNodeType) {
        case zO.Document:
          return {
            id: nN, type: NN.RRNodeType, childNodes: []
          };
        case zO.DocumentType: {
          const eN = NN;
          return {
            id: nN,
            type: NN.RRNodeType,
            name: eN.name,
            publicId: eN.publicId,
            systemId: eN.systemId
          }
        }
        case zO.Element:
          return {
            id: nN, type: NN.RRNodeType, tagName: NN.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case zO.Text:
        case zO.Comment:
          return {
            id: nN, type: NN.RRNodeType, textContent: NN.textContent || ""
          };
        case zO.CDATA:
          return {
            id: nN, type: NN.RRNodeType, textContent: ""
          }
      }
    }
    const QV = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      lV = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      xV = {},
      aV = {};

    function PV(NN) {
      if (xV[NN]) return xV[NN];
      const nN = globalThis[NN],
        eN = nN.prototype,
        tN = NN in QV ? QV[NN] : void 0,
        ON = Boolean(tN && tN.every((NN => {
          var nN, tN;
          return Boolean(null == (tN = null == (nN = Object.getOwnPropertyDescriptor(eN, NN)) ? void 0 : nN.get) ? void 0 : tN.toString().includes("[native code]"))
        }))),
        VN = NN in lV ? lV[NN] : void 0,
        uN = Boolean(VN && VN.every((NN => {
          var nN;
          return "function" === typeof eN[NN] && (null == (nN = eN[NN]) ? void 0 : nN.toString().includes("[native code]"))
        })));
      if (ON && uN && !globalThis.Zone) return xV[NN] = nN.prototype, nN.prototype;
      try {
        const tN = document.createElement("iframe");
        tN.style.display = "none", document.body.appendChild(tN);
        const ON = tN.contentWindow;
        if (!ON) return nN.prototype;
        const VN = ON[NN].prototype;
        if (!VN) return tN.remove(), eN;
        const uN = navigator.userAgent;
        return uN.includes("Safari") && !uN.includes("Chrome") ? (tN.classList.add("rr-block"), tN.setAttribute("__rrwebUntaintedMutationObserver", ""), aV[NN] = () => tN.remove()) : tN.remove(), xV[NN] = VN
      } catch {
        return eN
      }
    }
    const EV = {};

    function mV(NN, nN, eN) {
      var tN, ON;
      const VN = null == (tN = EV[NN]) ? void 0 : tN[eN];
      if (VN) return VN.call(nN);
      const uN = PV(NN),
        KN = null == (ON = Object.getOwnPropertyDescriptor(uN, eN)) ? void 0 : ON.get;
      return KN ? ((EV[NN] || (EV[NN] = {}))[eN] = KN, KN.call(nN)) : nN[eN]
    }
    const WV = {};

    function zV(NN, nN, eN) {
      const tN = `${NN}.${String(eN)}`;
      if (WV[tN]) return WV[tN].bind(nN);
      const ON = PV(NN)[eN];
      return "function" !== typeof ON ? nN[eN] : (WV[tN] = ON, ON.bind(nN))
    }

    function qV() {
      return [PV("MutationObserver").constructor, aV.MutationObserver ?? (() => {})]
    }
    let AV = Date.now;

    function Nu(NN, nN, eN) {
      try {
        if (!(nN in NN)) return () => {};
        const tN = NN[nN],
          ON = eN(tN);
        return "function" === typeof ON && (ON.prototype = ON.prototype || {}, Object.defineProperties(ON, {
          __rrweb_original__: {
            enumerable: !1,
            value: tN
          }
        })), NN[nN] = ON, () => {
          NN[nN] = tN
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (AV = () => (new Date).getTime());
    const nu = {
      ownerDocument: function(NN) {
        return mV("Node", NN, "ownerDocument")
      },
      childNodes: function(NN) {
        return mV("Node", NN, "childNodes")
      },
      parentNode: function(NN) {
        return mV("Node", NN, "parentNode")
      },
      parentElement: function(NN) {
        return mV("Node", NN, "parentElement")
      },
      textContent: function(NN) {
        return mV("Node", NN, "textContent")
      },
      firstChild: function(NN) {
        return mV("Node", NN, "firstChild")
      },
      lastChild: function(NN) {
        return mV("Node", NN, "lastChild")
      },
      nextSibling: function(NN) {
        return mV("Node", NN, "nextSibling")
      },
      previousSibling: function(NN) {
        return mV("Node", NN, "previousSibling")
      },
      contains: function(NN, nN) {
        return zV("Node", NN, "contains")(nN)
      },
      getRootNode: function(NN) {
        return zV("Node", NN, "getRootNode")()
      },
      host: function(NN) {
        return NN && "host" in NN ? mV("ShadowRoot", NN, "host") : null
      },
      styleSheets: function(NN) {
        return NN.styleSheets
      },
      shadowRoot: function(NN) {
        return NN && "shadowRoot" in NN ? mV("Element", NN, "shadowRoot") : null
      },
      querySelector: function(NN, nN) {
        return mV("Element", NN, "querySelector")(nN)
      },
      querySelectorAll: function(NN, nN) {
        return mV("Element", NN, "querySelectorAll")(nN)
      },
      nowTimestamp: AV,
      mutationObserverCtor: qV,
      patch: Nu
    };

    function eu(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const tN = {
        capture: !0,
        passive: !0
      };
      return eN.addEventListener(NN, nN, tN), () => eN.removeEventListener(NN, nN, tN)
    }
    const tu = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Ou = {
      map: {},
      getId: () => (console.error(tu), -1),
      juN: () => (console.error(tu), null),
      removeNodeFromMap() {
        console.error(tu)
      },
      has: () => (console.error(tu), !1),
      reset() {
        console.error(tu)
      }
    };

    function Vu(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        tN = null,
        ON = 0;
      return function() {
        for (var VN = arguments.length, uN = new Array(VN), KN = 0; KN < VN; KN++) uN[KN] = arguments[KN];
        const HN = Date.now();
        ON || !1 !== eN.leading || (ON = HN);
        const FN = nN - (HN - ON),
          fN = this;
        FN <= 0 || FN > nN ? (tN && (clearTimeout(tN), tN = null), ON = HN, NN.apply(fN, uN)) : tN || !1 === eN.trailing || (tN = setTimeout((() => {
          ON = !1 === eN.leading ? 0 : Date.now(), tN = null, NN.apply(fN, uN)
        }), FN))
      }
    }

    function uu(NN, nN, eN, tN) {
      let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const VN = ON.Object.getOwnPropertyDescriptor(NN, nN);
      return ON.Object.defineProperty(NN, nN, tN ? eN : {
        set(NN) {
          setTimeout((() => {
            eN.set.call(this, NN)
          }), 0), VN && VN.set && VN.set.call(this, NN)
        }
      }), () => uu(NN, nN, VN || {}, !0)
    }

    function Ku(NN) {
      var nN, eN, tN, ON;
      const VN = NN.document;
      return {
        left: VN.scrollingElement ? VN.scrollingElement.scrollLeft : void 0 !== NN.pageXOffset ? NN.pageXOffset : VN.documentElement.scrollLeft || (null == VN ? void 0 : VN.body) && (null == (nN = nu.parentElement(VN.body)) ? void 0 : nN.scrollLeft) || (null == (eN = null == VN ? void 0 : VN.body) ? void 0 : eN.scrollLeft) || 0,
        top: VN.scrollingElement ? VN.scrollingElement.scrollTop : void 0 !== NN.pageYOffset ? NN.pageYOffset : (null == VN ? void 0 : VN.documentElement.scrollTop) || (null == VN ? void 0 : VN.body) && (null == (tN = nu.parentElement(VN.body)) ? void 0 : tN.scrollTop) || (null == (ON = null == VN ? void 0 : VN.body) ? void 0 : ON.scrollTop) || 0
      }
    }

    function Hu() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function Fu() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function fu(NN) {
      if (!NN) return null;
      return NN.nodeType === NN.ELEMENT_NODE ? NN : nu.parentElement(NN)
    }

    function ru(NN, nN, eN, tN) {
      if (!NN) return !1;
      const ON = fu(NN);
      if (!ON) return !1;
      try {
        if ("string" === typeof nN) {
          if (ON.classList.contains(nN)) return !0;
          if (tN && null !== ON.closest("." + nN)) return !0
        } else if (tn(ON, nN, tN)) return !0
      } catch (VN) {}
      if (eN) {
        if (ON.matches(eN)) return !0;
        if (tN && null !== ON.closest(eN)) return !0
      }
      return !1
    }

    function du(NN, nN) {
      return -1 !== nN.getId(NN)
    }

    function Lu(NN, nN, eN) {
      return !("TITLE" !== NN.tagName || !eN.headTitleMutations) || -2 === nN.getId(NN)
    }

    function Bu(NN, nN) {
      if (gN(NN)) return !1;
      const eN = nN.getId(NN);
      if (!nN.has(eN)) return !0;
      const tN = nu.parentNode(NN);
      return (!tN || tN.nodeType !== NN.DOCUMENT_NODE) && (!tN || Bu(tN, nN))
    }

    function ju(NN) {
      return Boolean(NN.changedTouches)
    }

    function Tu() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in NN && !NN.NodeList.prototype.forEach && (NN.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in NN && !NN.DOMTokenList.prototype.forEach && (NN.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function hu(NN) {
      const nN = {},
        eN = (NN, eN) => {
          const tN = {
            value: NN,
            parent: eN,
            children: []
          };
          return nN[NN.node.id] = tN, tN
        },
        tN = [];
      for (const ON of NN) {
        const {
          nextId: NN,
          parentId: VN
        } = ON;
        if (NN && NN in nN) {
          const VN = nN[NN];
          if (VN.parent) {
            const NN = VN.parent.children.indexOf(VN);
            VN.parent.children.splice(NN, 0, eN(ON, VN.parent))
          } else {
            const NN = tN.indexOf(VN);
            tN.splice(NN, 0, eN(ON, null))
          }
        } else if (VN in nN) {
          const NN = nN[VN];
          NN.children.push(eN(ON, NN))
        } else tN.push(eN(ON, null))
      }
      return tN
    }

    function Ru(NN, nN) {
      nN(NN.value);
      for (let eN = NN.children.length - 1; eN >= 0; eN--) Ru(NN.children[eN], nN)
    }

    function Xu(NN, nN) {
      return Boolean("IFRAME" === NN.nodeName && nN.getMeta(NN))
    }

    function Yu(NN, nN) {
      return Boolean("LINK" === NN.nodeName && NN.nodeType === NN.ELEMENT_NODE && NN.getAttribute && "stylesheet" === NN.getAttribute("rel") && nN.getMeta(NN))
    }

    function gu(NN, nN) {
      var eN, tN;
      const ON = null == (tN = null == (eN = NN.ownerDocument) ? void 0 : eN.defaultView) ? void 0 : tN.frameElement;
      if (!ON || ON === nN) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const VN = ON.getBoundingClientRect(),
        uN = gu(ON, nN),
        KN = VN.height / ON.clientHeight;
      return {
        x: VN.x * uN.relativeScale + uN.x,
        y: VN.y * uN.relativeScale + uN.y,
        relativeScale: KN,
        absoluteScale: uN.absoluteScale * KN
      }
    }

    function Ju(NN) {
      return !!NN && (NN instanceof OV && "shadowRoot" in NN ? Boolean(NN.shadowRoot) : Boolean(nu.shadowRoot(NN)))
    }

    function iu(NN, nN) {
      const eN = null == NN ? void 0 : NN[nN[0]];
      return eN ? 1 === nN.length ? eN : iu(eN.cssRules, nN.slice(1)) : null
    }

    function wu(NN) {
      const nN = [...NN],
        eN = nN.pop();
      return {
        positions: nN,
        index: eN
      }
    }

    function Zu(NN) {
      const nN = new Set,
        eN = [];
      for (let tN = NN.length; tN--;) {
        const ON = NN[tN];
        nN.has(ON.id) || (eN.push(ON), nN.add(ON.id))
      }
      return eN
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Ou = new Proxy(Ou, {
      get: (NN, nN, eN) => ("map" === nN && console.error(tu), Reflect.get(NN, nN, eN))
    }));
    class bu {
      constructor() {
        VN(this, "id", 1), VN(this, "styleIDMap", new WeakMap), VN(this, "idStyleMap", new Map)
      }
      getId(NN) {
        return this.styleIDMap.get(NN) ?? -1
      }
      has(NN) {
        return this.styleIDMap.has(NN)
      }
      add(NN, nN) {
        if (this.has(NN)) return this.getId(NN);
        let eN;
        return eN = void 0 === nN ? this.id++ : nN, this.styleIDMap.set(NN, eN), this.idStyleMap.set(eN, NN), eN
      }
      getStyle(NN) {
        return this.idStyleMap.get(NN) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Gu(NN) {
      var nN;
      let eN = null;
      return "getRootNode" in NN && (null == (nN = nu.getRootNode(NN)) ? void 0 : nN.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && nu.host(nu.getRootNode(NN)) && (eN = nu.host(nu.getRootNode(NN))), eN
    }

    function su(NN) {
      let nN, eN = NN;
      for (; nN = Gu(eN);) eN = nN;
      return eN
    }

    function cu(NN) {
      const nN = nu.ownerDocument(NN);
      if (!nN) return !1;
      const eN = su(NN);
      return nu.contains(nN, eN)
    }

    function ou(NN) {
      const nN = nu.ownerDocument(NN);
      return !!nN && (nu.contains(nN, NN) || cu(NN))
    }
    Symbol.toStringTag;
    var yu = (NN => (NN[NN.DomContentLoaded = 0] = "DomContentLoaded", NN[NN.Load = 1] = "Load", NN[NN.FullSnapshot = 2] = "FullSnapshot", NN[NN.IncrementalSnapshot = 3] = "IncrementalSnapshot", NN[NN.Meta = 4] = "Meta", NN[NN.Custom = 5] = "Custom", NN[NN.Plugin = 6] = "Plugin", NN[NN.Asset = 7] = "Asset", NN))(yu || {}),
      Cu = (NN => (NN[NN.Mutation = 0] = "Mutation", NN[NN.MouseMove = 1] = "MouseMove", NN[NN.MouseInteraction = 2] = "MouseInteraction", NN[NN.Scroll = 3] = "Scroll", NN[NN.ViewportResize = 4] = "ViewportResize", NN[NN.Input = 5] = "Input", NN[NN.TouchMove = 6] = "TouchMove", NN[NN.MediaInteraction = 7] = "MediaInteraction", NN[NN.StyleSheetRule = 8] = "StyleSheetRule", NN[NN.CanvasMutation = 9] = "CanvasMutation", NN[NN.Font = 10] = "Font", NN[NN.Log = 11] = "Log", NN[NN.Drag = 12] = "Drag", NN[NN.StyleDeclaration = 13] = "StyleDeclaration", NN[NN.Selection = 14] = "Selection", NN[NN.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", NN[NN.CustomElement = 16] = "CustomElement", NN))(Cu || {}),
      Mu = (NN => (NN[NN.MouseUp = 0] = "MouseUp", NN[NN.MouseDown = 1] = "MouseDown", NN[NN.Click = 2] = "Click", NN[NN.ContextMenu = 3] = "ContextMenu", NN[NN.DblClick = 4] = "DblClick", NN[NN.Focus = 5] = "Focus", NN[NN.Blur = 6] = "Blur", NN[NN.TouchStart = 7] = "TouchStart", NN[NN.TouchMove_Departed = 8] = "TouchMove_Departed", NN[NN.TouchEnd = 9] = "TouchEnd", NN[NN.TouchCancel = 10] = "TouchCancel", NN))(Mu || {}),
      Du = (NN => (NN[NN.Mouse = 0] = "Mouse", NN[NN.Pen = 1] = "Pen", NN[NN.Touch = 2] = "Touch", NN))(Du || {}),
      pu = (NN => (NN[NN["2D"] = 0] = "2D", NN[NN.WebGL = 1] = "WebGL", NN[NN.WebGL2 = 2] = "WebGL2", NN))(pu || {}),
      vu = (NN => (NN[NN.Play = 0] = "Play", NN[NN.Pause = 1] = "Pause", NN[NN.Seeked = 2] = "Seeked", NN[NN.VolumeChange = 3] = "VolumeChange", NN[NN.RateChange = 4] = "RateChange", NN))(vu || {}),
      Iu = (NN => (NN.Start = "start", NN.Pause = "pause", NN.Resume = "resume", NN.Resize = "resize", NN.Finish = "finish", NN.FullsnapshotRebuilded = "fullsnapshot-rebuilded", NN.LoadStylesheetStart = "load-stylesheet-start", NN.LoadStylesheetEnd = "load-stylesheet-end", NN.SkipStart = "skip-start", NN.SkipEnd = "skip-end", NN.MouseInteraction = "mouse-interaction", NN.EventCast = "event-cast", NN.CustomEvent = "custom-event", NN.Flush = "flush", NN.StateChange = "state-change", NN.PlayBack = "play-back", NN.Destroy = "destroy", NN))(Iu || {}),
      Su = (NN => (NN[NN.Document = 0] = "Document", NN[NN.DocumentType = 1] = "DocumentType", NN[NN.Element = 2] = "Element", NN[NN.Text = 3] = "Text", NN[NN.CDATA = 4] = "CDATA", NN[NN.Comment = 5] = "Comment", NN))(Su || {});
    const ku = (NN, nN) => `${NN}@${nN}`;
    class Uu {
      constructor() {
        VN(this, "frozen", !1), VN(this, "locked", !1), VN(this, "texts", []), VN(this, "attributes", []), VN(this, "attributeMap", new WeakMap), VN(this, "removes", []), VN(this, "mapRemoves", []), VN(this, "movedMap", {}), VN(this, "addedSet", new Set), VN(this, "movedSet", new Set), VN(this, "droppedSet", new Set), VN(this, "removesSubTreeCache", new Set), VN(this, "mutationCb"), VN(this, "blockClass"), VN(this, "blockSelector"), VN(this, "maskTextClass"), VN(this, "maskTextSelector"), VN(this, "inlineStylesheet"), VN(this, "maskInputOptions"), VN(this, "maskTextFn"), VN(this, "maskInputFn"), VN(this, "keepIframeSrcFn"), VN(this, "recordCanvas"), VN(this, "inlineImages"), VN(this, "slimDOMOptions"), VN(this, "dataURLOptions"), VN(this, "doc"), VN(this, "mirror"), VN(this, "iframeManager"), VN(this, "stylesheetManager"), VN(this, "shadowDomManager"), VN(this, "canvasManager"), VN(this, "processedNodeManager"), VN(this, "unattachedDoc"), VN(this, "processMutations", (NN => {
          NN.forEach(this.processMutation), this.emit()
        })), VN(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const NN = [],
            nN = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const rN of this.movedSet) {
            const NN = nu.parentNode(rN);
            this.removesSubTreeCache.has(NN) && !this.movedSet.has(NN) || this.addedSet.add(rN)
          }
          let eN = null,
            tN = null,
            ON = -1,
            VN = null,
            uN = !1;
          const KN = new Set,
            HN = this.addedSet.values();
          let FN = HN.next();
          for (; this.addedSet.size;) {
            if (null !== eN && this.addedSet.has(nu.previousSibling(eN))) VN = eN, eN = nu.previousSibling(eN);
            else {
              for (this.addedSet.has(FN.value) || (FN = HN.next()), eN = FN.value; tN = nu.parentNode(eN), this.addedSet.has(tN);) eN = tN;
              if (KN.has(tN)) tN = null;
              else if (tN) {
                if (ou(tN) ? (uN = lu(this.droppedSet, tN) || this.removesSubTreeCache.has(tN), uN && lu(this.movedSet, eN) && (uN = !1)) : uN = !0, this.addedSet.has(nu.lastChild(tN))) eN = nu.lastChild(tN), VN = null;
                else
                  for (; VN = nu.nextSibling(eN), this.addedSet.has(VN);) eN = VN;
                if (ON = gN(tN) ? this.mirror.getId(Gu(eN)) : this.mirror.getId(tN), -1 === ON && tN.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const NN = nu.host(tN);
                  ON = this.mirror.getId(NN)
                }
              }
            }
            if (this.addedSet.delete(eN), !tN || -1 === ON) {
              KN.add(eN);
              continue
            }
            if (uN) {
              this.droppedSet.add(eN);
              continue
            }
            let fN = !1;
            if (eN.nodeType === Node.TEXT_NODE) {
              const NN = tN.tagName;
              if ("TEXTAREA" === NN) continue;
              "STYLE" === NN && nN.has(ON) && (fN = !0)
            }
            let rN = VN ? this.mirror.getId(VN) : null;
            for (; - 2 === rN;) VN = VN && nu.nextSibling(VN), rN = VN && this.mirror.getId(VN);
            if (-1 === rN) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", VN), eN = null;
              continue
            }
            const dN = Hn(eN, {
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
              onSerialize: NN => {
                Xu(NN, this.mirror) && this.iframeManager.addIframe(NN), Yu(NN, this.mirror) && this.stylesheetManager.trackLinkElement(NN), Ju(eN) && this.shadowDomManager.addShadowRoot(nu.shadowRoot(eN), this.doc)
              },
              onIframeLoad: (NN, nN) => {
                this.iframeManager.attachIframe(NN, nN), this.shadowDomManager.observeAttachShadow(NN)
              },
              onStylesheetLoad: (NN, nN) => {
                this.stylesheetManager.attachLinkElement(NN, nN)
              },
              cssCaptured: fN
            });
            dN && (NN.push({
              parentId: ON,
              nextId: rN,
              node: dN
            }), nN.add(dN.id))
          }
          const fN = {
            texts: this.texts.map((NN => {
              const nN = NN.node,
                eN = nu.parentNode(nN);
              return eN && "TEXTAREA" === eN.tagName && this.genTextAreaValueMutation(eN), {
                id: this.mirror.getId(nN),
                value: NN.value
              }
            })).filter((NN => !nN.has(NN.id))).filter((NN => this.mirror.has(NN.id))),
            attributes: this.attributes.map((NN => {
              const {
                attributes: nN
              } = NN;
              if ("string" === typeof nN.style) {
                const eN = JSON.stringify(NN.styleDiff),
                  tN = JSON.stringify(NN._unchangedStyles);
                eN.length < nN.style.length && (eN + tN).split("var(").length === nN.style.split("var(").length && (nN.style = NN.styleDiff)
              }
              return {
                id: this.mirror.getId(NN.node),
                attributes: nN
              }
            })).filter((NN => !nN.has(NN.id))).filter((NN => this.mirror.has(NN.id))),
            removes: this.removes,
            adds: NN
          };
          (fN.texts.length || fN.attributes.length || fN.removes.length || fN.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(fN))
        })), VN(this, "genTextAreaValueMutation", (NN => {
          let nN = this.attributeMap.get(NN);
          nN || (nN = {
            node: NN,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(nN), this.attributeMap.set(NN, nN));
          const eN = Array.from(nu.childNodes(NN), (NN => nu.textContent(NN) || "")).join("");
          nN.attributes.value = GN({
            element: NN,
            maskInputOptions: this.maskInputOptions,
            tagName: NN.tagName,
            type: oN(NN),
            value: eN,
            maskInputFn: this.maskInputFn
          })
        })), VN(this, "processMutation", (NN => {
          if (!Lu(NN.target, this.mirror, this.slimDOMOptions)) switch (NN.type) {
            case "characterData": {
              const nN = nu.textContent(NN.target);
              ru(NN.target, this.blockClass, this.blockSelector, !1) || nN === NN.oldValue || this.texts.push({
                value: On(NN.target, this.maskTextClass, this.maskTextSelector, !0) && nN ? this.maskTextFn ? this.maskTextFn(nN, fu(NN.target)) : nN.replace(/[\S]/g, "*") : nN,
                node: NN.target
              });
              break
            }
            case "attributes": {
              const eN = NN.target,
                tN = sN(eN.tagName);
              let ON = NN.attributeName,
                VN = NN.target.getAttribute(ON);
              if ("value" === ON) {
                const NN = oN(eN);
                VN = GN({
                  element: eN,
                  maskInputOptions: this.maskInputOptions,
                  tagName: eN.tagName,
                  type: NN,
                  value: VN,
                  maskInputFn: this.maskInputFn
                })
              }
              if (ru(NN.target, this.blockClass, this.blockSelector, !1) || VN === NN.oldValue) return;
              let uN = this.attributeMap.get(NN.target);
              if ("iframe" === tN && "src" === ON && !this.keepIframeSrcFn(VN)) {
                if (eN.contentDocument) return;
                ON = "rr_src"
              }
              if (uN || (uN = {
                  node: NN.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(uN), this.attributeMap.set(NN.target, uN)), "type" === ON && "input" === tN && "password" === (NN.oldValue || "").toLowerCase() && eN.setAttribute("data-rr-is-password", "true"), !en(tN, ON))
                if (uN.attributes[ON] = nn(this.doc, tN, sN(ON), VN), "style" === ON) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (nN) {
                    this.unattachedDoc = this.doc
                  }
                  const tN = this.unattachedDoc.createElement("span");
                  NN.oldValue && tN.setAttribute("style", NN.oldValue);
                  for (const NN of Array.from(eN.style)) {
                    const nN = eN.style.getPropertyValue(NN),
                      ON = eN.style.getPropertyPriority(NN);
                    nN !== tN.style.getPropertyValue(NN) || ON !== tN.style.getPropertyPriority(NN) ? uN.styleDiff[NN] = "" === ON ? nN : [nN, ON] : uN._unchangedStyles[NN] = [nN, ON]
                  }
                  for (const NN of Array.from(tN.style)) "" === eN.style.getPropertyValue(NN) && (uN.styleDiff[NN] = !1)
                } else "open" === ON && "DIALOG" === eN.tagName && (eN.matches("dialog:modal") ? uN.attributes.rr_open_mode = "modal" : uN.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (ru(NN.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === NN.target.tagName) return void this.genTextAreaValueMutation(NN.target);
              NN.addedNodes.forEach((nN => this.genAdds(nN, NN.target))), NN.removedNodes.forEach((nN => {
                const eN = this.mirror.getId(nN),
                  tN = gN(NN.target) ? this.mirror.getId(nu.host(NN.target)) : this.mirror.getId(NN.target);
                ru(NN.target, this.blockClass, this.blockSelector, !1) || Lu(nN, this.mirror, this.slimDOMOptions) || !du(nN, this.mirror) || (this.addedSet.has(nN) ? (Qu(this.addedSet, nN), this.droppedSet.add(nN)) : this.addedSet.has(NN.target) && -1 === eN || Bu(NN.target, this.mirror) || (this.movedSet.has(nN) && this.movedMap[ku(eN, tN)] ? Qu(this.movedSet, nN) : (this.removes.push({
                  parentId: tN,
                  id: eN,
                  isShadow: !(!gN(NN.target) || !JN(NN.target)) || void 0
                }), function(NN, nN) {
                  const eN = [NN];
                  for (; eN.length;) {
                    const NN = eN.pop();
                    nN.has(NN) || (nN.add(NN), nu.childNodes(NN).forEach((NN => eN.push(NN))))
                  }
                }(nN, this.removesSubTreeCache))), this.mapRemoves.push(nN))
              }))
          }
        })), VN(this, "genAdds", ((NN, nN) => {
          if (!this.processedNodeManager.inOtherBuffer(NN, this) && !this.addedSet.has(NN) && !this.movedSet.has(NN)) {
            if (this.mirror.hasNode(NN)) {
              if (Lu(NN, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(NN);
              let eN = null;
              nN && this.mirror.hasNode(nN) && (eN = this.mirror.getId(nN)), eN && -1 !== eN && (this.movedMap[ku(this.mirror.getId(NN), eN)] = !0)
            } else this.addedSet.add(NN), this.droppedSet.delete(NN);
            ru(NN, this.blockClass, this.blockSelector, !1) || (nu.childNodes(NN).forEach((NN => this.genAdds(NN))), Ju(NN) && nu.childNodes(nu.shadowRoot(NN)).forEach((nN => {
              this.processedNodeManager.add(nN, this), this.genAdds(nN, NN)
            })))
          }
        }))
      }
      init(NN) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((nN => {
          this[nN] = NN[nN]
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

    function Qu(NN, nN) {
      NN.delete(nN), nu.childNodes(nN).forEach((nN => Qu(NN, nN)))
    }

    function lu(NN, nN) {
      return 0 !== NN.size && xu(NN, nN)
    }

    function xu(NN, nN) {
      if (NN.has(nN)) return !0;
      const eN = nu.parentNode(nN);
      return !!eN && xu(NN, eN)
    }
    let au;
    const Pu = NN => {
        if (!au) return NN;
        return function() {
          try {
            return NN(...arguments)
          } catch (nN) {
            if (au && !0 === au(nN)) return;
            throw nN
          }
        }
      },
      Eu = [];

    function mu(NN) {
      try {
        if ("composedPath" in NN) {
          const nN = NN.composedPath();
          if (nN.length) return nN[0]
        } else if ("path" in NN && NN.path.length) return NN.path[0]
      } catch {}
      return NN && NN.target
    }

    function Wu(NN, nN) {
      const eN = new Uu;
      Eu.push(eN), eN.init(NN);
      const [tN, ON] = qV(), VN = new tN(Pu(eN.processMutations.bind(eN)));
      return VN.observe(nN, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [VN, ON]
    }

    function zu(NN) {
      let {
        mouseInteractionCb: nN,
        doc: eN,
        mirror: tN,
        blockClass: ON,
        blockSelector: VN,
        sampling: uN
      } = NN;
      if (!1 === uN.mouseInteraction) return () => {};
      const KN = !0 === uN.mouseInteraction || void 0 === uN.mouseInteraction ? {} : uN.mouseInteraction,
        HN = [];
      let FN = null;
      return Object.keys(Mu).filter((NN => Number.isNaN(Number(NN)) && !NN.endsWith("_Departed") && !1 !== KN[NN])).forEach((NN => {
        let uN = sN(NN);
        const KN = (NN => eN => {
          const uN = mu(eN);
          if (ru(uN, ON, VN, !0)) return;
          let KN = null,
            HN = NN;
          if ("pointerType" in eN) {
            switch (eN.pointerType) {
              case "mouse":
                KN = Du.Mouse;
                break;
              case "touch":
                KN = Du.Touch;
                break;
              case "pen":
                KN = Du.Pen
            }
            KN === Du.Touch ? Mu[NN] === Mu.MouseDown ? HN = "TouchStart" : Mu[NN] === Mu.MouseUp && (HN = "TouchEnd") : Du.Pen
          } else ju(eN) && (KN = Du.Touch);
          null !== KN ? (FN = KN, (HN.startsWith("Touch") && KN === Du.Touch || HN.startsWith("Mouse") && KN === Du.Mouse) && (KN = null)) : Mu[NN] === Mu.Click && (KN = FN, FN = null);
          const fN = ju(eN) ? eN.changedTouches[0] : eN;
          if (!fN) return;
          const rN = tN.getId(uN),
            {
              clientX: dN,
              clientY: LN
            } = fN;
          Pu(nN)({
            type: Mu[HN],
            id: rN,
            x: dN,
            y: LN,
            ...null !== KN && {
              pointerType: KN
            }
          })
        })(NN);
        if (window.PointerEvent) switch (Mu[NN]) {
          case Mu.MouseDown:
          case Mu.MouseUp:
            uN = uN.replace("mouse", "pointer");
            break;
          case Mu.TouchStart:
          case Mu.TouchEnd:
            return
        }
        HN.push(eu(uN, KN, eN))
      })), Pu((() => {
        HN.forEach((NN => NN()))
      }))
    }

    function qu(NN) {
      let {
        scrollCb: nN,
        doc: eN,
        mirror: tN,
        blockClass: ON,
        blockSelector: VN,
        sampling: uN
      } = NN;
      const KN = Pu(Vu(Pu((NN => {
        const uN = mu(NN);
        if (!uN || ru(uN, ON, VN, !0)) return;
        const KN = tN.getId(uN);
        if (uN === eN && eN.defaultView) {
          const NN = Ku(eN.defaultView);
          nN({
            id: KN,
            x: NN.left,
            y: NN.top
          })
        } else nN({
          id: KN,
          x: uN.scrollLeft,
          y: uN.scrollTop
        })
      })), uN.scroll || 100));
      return eu("scroll", KN, eN)
    }
    const Au = ["INPUT", "TEXTAREA", "SELECT"],
      NK = new WeakMap;

    function nK(NN) {
      return function NN(nN, eN) {
        if (VK("CSSGroupingRule") && nN.parentRule instanceof CSSGroupingRule || VK("CSSMediaRule") && nN.parentRule instanceof CSSMediaRule || VK("CSSSupportsRule") && nN.parentRule instanceof CSSSupportsRule || VK("CSSConditionRule") && nN.parentRule instanceof CSSConditionRule) {
          const tN = Array.from(nN.parentRule.cssRules).indexOf(nN);
          return eN.unshift(tN), NN(nN.parentRule, eN)
        }
        if (nN.parentStyleSheet) {
          const NN = Array.from(nN.parentStyleSheet.cssRules).indexOf(nN);
          eN.unshift(NN)
        }
        return eN
      }(NN, [])
    }

    function eK(NN, nN, eN) {
      let tN, ON;
      return NN ? (NN.ownerNode ? tN = nN.getId(NN.ownerNode) : ON = eN.getId(NN), {
        styleId: ON,
        id: tN
      }) : {}
    }

    function tK(NN, nN) {
      let {
        mirror: eN,
        stylesheetManager: tN
      } = NN;
      var ON, VN, uN;
      let KN = null;
      KN = "#document" === nN.nodeName ? eN.getId(nN) : eN.getId(nu.host(nN));
      const HN = "#document" === nN.nodeName ? null == (ON = nN.defaultView) ? void 0 : ON.Document : null == (uN = null == (VN = nN.ownerDocument) ? void 0 : VN.defaultView) ? void 0 : uN.ShadowRoot,
        FN = (null == HN ? void 0 : HN.prototype) ? Object.getOwnPropertyDescriptor(null == HN ? void 0 : HN.prototype, "adoptedStyleSheets") : void 0;
      return null !== KN && -1 !== KN && HN && FN ? (Object.defineProperty(nN, "adoptedStyleSheets", {
        configurable: FN.configurable,
        enumerable: FN.enumerable,
        get() {
          var NN;
          return null == (NN = FN.get) ? void 0 : NN.call(this)
        },
        set(NN) {
          var nN;
          const eN = null == (nN = FN.set) ? void 0 : nN.call(this, NN);
          if (null !== KN && -1 !== KN) try {
            tN.adoptStyleSheets(NN, KN)
          } catch (ON) {}
          return eN
        }
      }), Pu((() => {
        Object.defineProperty(nN, "adoptedStyleSheets", {
          configurable: FN.configurable,
          enumerable: FN.enumerable,
          get: FN.get,
          set: FN.set
        })
      }))) : () => {}
    }

    function OK(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const eN = NN.doc.defaultView;
      if (!eN) return () => {};
      let tN;
      ! function(NN, nN) {
        const {
          mutationCb: eN,
          mousemoveCb: tN,
          mouseInteractionCb: ON,
          scrollCb: VN,
          viewportResizeCb: uN,
          inputCb: KN,
          mediaInteractionCb: HN,
          styleSheetRuleCb: FN,
          styleDeclarationCb: fN,
          canvasMutationCb: rN,
          fontCb: dN,
          selectionCb: LN,
          customElementCb: BN
        } = NN;
        NN.mutationCb = function() {
          nN.mutation && nN.mutation(...arguments), eN(...arguments)
        }, NN.mousemoveCb = function() {
          nN.mousemove && nN.mousemove(...arguments), tN(...arguments)
        }, NN.mouseInteractionCb = function() {
          nN.mouseInteraction && nN.mouseInteraction(...arguments), ON(...arguments)
        }, NN.scrollCb = function() {
          nN.scroll && nN.scroll(...arguments), VN(...arguments)
        }, NN.viewportResizeCb = function() {
          nN.viewportResize && nN.viewportResize(...arguments), uN(...arguments)
        }, NN.inputCb = function() {
          nN.input && nN.input(...arguments), KN(...arguments)
        }, NN.mediaInteractionCb = function() {
          nN.mediaInteaction && nN.mediaInteaction(...arguments), HN(...arguments)
        }, NN.styleSheetRuleCb = function() {
          nN.styleSheetRule && nN.styleSheetRule(...arguments), FN(...arguments)
        }, NN.styleDeclarationCb = function() {
          nN.styleDeclaration && nN.styleDeclaration(...arguments), fN(...arguments)
        }, NN.canvasMutationCb = function() {
          nN.canvasMutation && nN.canvasMutation(...arguments), rN(...arguments)
        }, NN.fontCb = function() {
          nN.font && nN.font(...arguments), dN(...arguments)
        }, NN.selectionCb = function() {
          nN.selection && nN.selection(...arguments), LN(...arguments)
        }, NN.customElementCb = function() {
          nN.customElement && nN.customElement(...arguments), BN(...arguments)
        }
      }(NN, nN);
      let ON = () => {};
      NN.recordDOM && ([tN, ON] = Wu(NN, NN.doc));
      const VN = function(NN) {
          let {
            mousemoveCb: nN,
            sampling: eN,
            doc: tN,
            mirror: ON
          } = NN;
          if (!1 === eN.mousemove) return () => {};
          const VN = "number" === typeof eN.mousemove ? eN.mousemove : 50,
            uN = "number" === typeof eN.mousemoveCallback ? eN.mousemoveCallback : 500;
          let KN, HN = [];
          const FN = Vu(Pu((NN => {
              const eN = Date.now() - KN;
              nN(HN.map((NN => (NN.timeOffset -= eN, NN))), NN), HN = [], KN = null
            })), uN),
            fN = Pu(Vu(Pu((NN => {
              const nN = mu(NN),
                {
                  clientX: eN,
                  clientY: tN
                } = ju(NN) ? NN.changedTouches[0] : NN;
              KN || (KN = AV()), HN.push({
                x: eN,
                y: tN,
                id: ON.getId(nN),
                timeOffset: AV() - KN
              }), FN("undefined" !== typeof DragEvent && NN instanceof DragEvent ? Cu.Drag : NN instanceof MouseEvent ? Cu.MouseMove : Cu.TouchMove)
            })), VN, {
              trailing: !1
            })),
            rN = [eu("mousemove", fN, tN), eu("touchmove", fN, tN), eu("drag", fN, tN)];
          return Pu((() => {
            rN.forEach((NN => NN()))
          }))
        }(NN),
        uN = zu(NN),
        KN = qu(NN),
        HN = function(NN, nN) {
          let {
            viewportResizeCb: eN
          } = NN, {
            win: tN
          } = nN, ON = -1, VN = -1;
          return eu("resize", Pu(Vu(Pu((() => {
            const NN = Hu(),
              nN = Fu();
            ON === NN && VN === nN || (eN({
              width: Number(nN),
              height: Number(NN)
            }), ON = NN, VN = nN)
          })), 200)), tN)
        }(NN, {
          win: eN
        }),
        FN = function(NN) {
          let {
            inputCb: nN,
            doc: eN,
            mirror: tN,
            blockClass: ON,
            blockSelector: VN,
            ignoreClass: uN,
            ignoreSelector: KN,
            maskInputOptions: HN,
            maskInputFn: FN,
            sampling: fN,
            userTriggeredOnInput: rN
          } = NN;

          function dN(NN) {
            let nN = mu(NN);
            const tN = NN.isTrusted,
              fN = nN && nN.tagName;
            if (nN && "OPTION" === fN && (nN = nu.parentElement(nN)), !nN || !fN || Au.indexOf(fN) < 0 || ru(nN, ON, VN, !0)) return;
            if (nN.classList.contains(uN) || KN && nN.matches(KN)) return;
            let dN = nN.value,
              BN = !1;
            const jN = oN(nN) || "";
            "radio" === jN || "checkbox" === jN ? BN = nN.checked : (HN[fN.toLowerCase()] || HN[jN]) && (dN = GN({
              element: nN,
              maskInputOptions: HN,
              tagName: fN,
              type: jN,
              value: dN,
              maskInputFn: FN
            })), LN(nN, rN ? {
              text: dN,
              isChecked: BN,
              userTriggered: tN
            } : {
              text: dN,
              isChecked: BN
            });
            const TN = nN.name;
            "radio" === jN && TN && BN && eN.querySelectorAll(`input[type="radio"][name="${TN}"]`).forEach((NN => {
              if (NN !== nN) {
                const nN = NN.value;
                LN(NN, rN ? {
                  text: nN,
                  isChecked: !BN,
                  userTriggered: !1
                } : {
                  text: nN,
                  isChecked: !BN
                })
              }
            }))
          }

          function LN(NN, eN) {
            const ON = NK.get(NN);
            if (!ON || ON.text !== eN.text || ON.isChecked !== eN.isChecked) {
              NK.set(NN, eN);
              const ON = tN.getId(NN);
              Pu(nN)({
                ...eN,
                id: ON
              })
            }
          }
          const BN = ("last" === fN.input ? ["change"] : ["input", "change"]).map((NN => eu(NN, Pu(dN), eN))),
            jN = eN.defaultView;
          if (!jN) return () => {
            BN.forEach((NN => NN()))
          };
          const TN = jN.Object.getOwnPropertyDescriptor(jN.HTMLInputElement.prototype, "value"),
            hN = [
              [jN.HTMLInputElement.prototype, "value"],
              [jN.HTMLInputElement.prototype, "checked"],
              [jN.HTMLSelectElement.prototype, "value"],
              [jN.HTMLTextAreaElement.prototype, "value"],
              [jN.HTMLSelectElement.prototype, "selectedIndex"],
              [jN.HTMLOptionElement.prototype, "selected"]
            ];
          return TN && TN.set && BN.push(...hN.map((NN => uu(NN[0], NN[1], {
            set() {
              Pu(dN)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, jN)))), Pu((() => {
            BN.forEach((NN => NN()))
          }))
        }(NN),
        fN = function(NN) {
          let {
            mediaInteractionCb: nN,
            blockClass: eN,
            blockSelector: tN,
            mirror: ON,
            sampling: VN,
            doc: uN
          } = NN;
          const KN = Pu((NN => Vu(Pu((VN => {
              const uN = mu(VN);
              if (!uN || ru(uN, eN, tN, !0)) return;
              const {
                currentTime: KN,
                volume: HN,
                muted: FN,
                playbackRate: fN,
                loop: rN
              } = uN;
              nN({
                type: NN,
                id: ON.getId(uN),
                currentTime: KN,
                volume: HN,
                muted: FN,
                playbackRate: fN,
                loop: rN
              })
            })), VN.media || 500))),
            HN = [eu("play", KN(vu.Play), uN), eu("pause", KN(vu.Pause), uN), eu("seeked", KN(vu.Seeked), uN), eu("volumechange", KN(vu.VolumeChange), uN), eu("ratechange", KN(vu.RateChange), uN)];
          return Pu((() => {
            HN.forEach((NN => NN()))
          }))
        }(NN);
      let rN = () => {},
        dN = () => {},
        LN = () => {},
        BN = () => {};
      NN.recordDOM && (rN = function(NN, nN) {
        let {
          styleSheetRuleCb: eN,
          mirror: tN,
          stylesheetManager: ON
        } = NN, {
          win: VN
        } = nN;
        if (!VN.CSSStyleSheet || !VN.CSSStyleSheet.prototype) return () => {};
        const uN = VN.CSSStyleSheet.prototype.insertRule;
        VN.CSSStyleSheet.prototype.insertRule = new Proxy(uN, {
          apply: Pu(((NN, nN, VN) => {
            const [uN, KN] = VN, {
              id: HN,
              styleId: FN
            } = eK(nN, tN, ON.styleMirror);
            return (HN && -1 !== HN || FN && -1 !== FN) && eN({
              id: HN,
              styleId: FN,
              adds: [{
                rule: uN,
                index: KN
              }]
            }), NN.apply(nN, VN)
          }))
        }), VN.CSSStyleSheet.prototype.addRule = function(NN, nN) {
          let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const tN = `${NN} { ${nN} }`;
          return VN.CSSStyleSheet.prototype.insertRule.apply(this, [tN, eN])
        };
        const KN = VN.CSSStyleSheet.prototype.deleteRule;
        let HN, FN;
        VN.CSSStyleSheet.prototype.deleteRule = new Proxy(KN, {
          apply: Pu(((NN, nN, VN) => {
            const [uN] = VN, {
              id: KN,
              styleId: HN
            } = eK(nN, tN, ON.styleMirror);
            return (KN && -1 !== KN || HN && -1 !== HN) && eN({
              id: KN,
              styleId: HN,
              removes: [{
                index: uN
              }]
            }), NN.apply(nN, VN)
          }))
        }), VN.CSSStyleSheet.prototype.removeRule = function(NN) {
          return VN.CSSStyleSheet.prototype.deleteRule.apply(this, [NN])
        }, VN.CSSStyleSheet.prototype.replace && (HN = VN.CSSStyleSheet.prototype.replace, VN.CSSStyleSheet.prototype.replace = new Proxy(HN, {
          apply: Pu(((NN, nN, VN) => {
            const [uN] = VN, {
              id: KN,
              styleId: HN
            } = eK(nN, tN, ON.styleMirror);
            return (KN && -1 !== KN || HN && -1 !== HN) && eN({
              id: KN,
              styleId: HN,
              replace: uN
            }), NN.apply(nN, VN)
          }))
        })), VN.CSSStyleSheet.prototype.replaceSync && (FN = VN.CSSStyleSheet.prototype.replaceSync, VN.CSSStyleSheet.prototype.replaceSync = new Proxy(FN, {
          apply: Pu(((NN, nN, VN) => {
            const [uN] = VN, {
              id: KN,
              styleId: HN
            } = eK(nN, tN, ON.styleMirror);
            return (KN && -1 !== KN || HN && -1 !== HN) && eN({
              id: KN,
              styleId: HN,
              replaceSync: uN
            }), NN.apply(nN, VN)
          }))
        }));
        const fN = {};
        uK("CSSGroupingRule") ? fN.CSSGroupingRule = VN.CSSGroupingRule : (uK("CSSMediaRule") && (fN.CSSMediaRule = VN.CSSMediaRule), uK("CSSConditionRule") && (fN.CSSConditionRule = VN.CSSConditionRule), uK("CSSSupportsRule") && (fN.CSSSupportsRule = VN.CSSSupportsRule));
        const rN = {};
        return Object.entries(fN).forEach((NN => {
          let [nN, VN] = NN;
          rN[nN] = {
            insertRule: VN.prototype.insertRule,
            deleteRule: VN.prototype.deleteRule
          }, VN.prototype.insertRule = new Proxy(rN[nN].insertRule, {
            apply: Pu(((NN, nN, VN) => {
              const [uN, KN] = VN, {
                id: HN,
                styleId: FN
              } = eK(nN.parentStyleSheet, tN, ON.styleMirror);
              return (HN && -1 !== HN || FN && -1 !== FN) && eN({
                id: HN,
                styleId: FN,
                adds: [{
                  rule: uN,
                  index: [...nK(nN), KN || 0]
                }]
              }), NN.apply(nN, VN)
            }))
          }), VN.prototype.deleteRule = new Proxy(rN[nN].deleteRule, {
            apply: Pu(((NN, nN, VN) => {
              const [uN] = VN, {
                id: KN,
                styleId: HN
              } = eK(nN.parentStyleSheet, tN, ON.styleMirror);
              return (KN && -1 !== KN || HN && -1 !== HN) && eN({
                id: KN,
                styleId: HN,
                removes: [{
                  index: [...nK(nN), uN]
                }]
              }), NN.apply(nN, VN)
            }))
          })
        })), Pu((() => {
          VN.CSSStyleSheet.prototype.insertRule = uN, VN.CSSStyleSheet.prototype.deleteRule = KN, HN && (VN.CSSStyleSheet.prototype.replace = HN), FN && (VN.CSSStyleSheet.prototype.replaceSync = FN), Object.entries(fN).forEach((NN => {
            let [nN, eN] = NN;
            eN.prototype.insertRule = rN[nN].insertRule, eN.prototype.deleteRule = rN[nN].deleteRule
          }))
        }))
      }(NN, {
        win: eN
      }), dN = tK(NN, NN.doc), LN = function(NN, nN) {
        let {
          styleDeclarationCb: eN,
          mirror: tN,
          ignoreCSSAttributes: ON,
          stylesheetManager: VN
        } = NN, {
          win: uN
        } = nN;
        const KN = uN.CSSStyleDeclaration.prototype.setProperty;
        uN.CSSStyleDeclaration.prototype.setProperty = new Proxy(KN, {
          apply: Pu(((NN, nN, uN) => {
            var HN;
            const [FN, fN, rN] = uN;
            if (ON.has(FN)) return KN.apply(nN, [FN, fN, rN]);
            const {
              id: dN,
              styleId: LN
            } = eK(null == (HN = nN.parentRule) ? void 0 : HN.parentStyleSheet, tN, VN.styleMirror);
            return (dN && -1 !== dN || LN && -1 !== LN) && eN({
              id: dN,
              styleId: LN,
              set: {
                property: FN,
                value: fN,
                priority: rN
              },
              index: nK(nN.parentRule)
            }), NN.apply(nN, uN)
          }))
        });
        const HN = uN.CSSStyleDeclaration.prototype.removeProperty;
        return uN.CSSStyleDeclaration.prototype.removeProperty = new Proxy(HN, {
          apply: Pu(((NN, nN, uN) => {
            var KN;
            const [FN] = uN;
            if (ON.has(FN)) return HN.apply(nN, [FN]);
            const {
              id: fN,
              styleId: rN
            } = eK(null == (KN = nN.parentRule) ? void 0 : KN.parentStyleSheet, tN, VN.styleMirror);
            return (fN && -1 !== fN || rN && -1 !== rN) && eN({
              id: fN,
              styleId: rN,
              remove: {
                property: FN
              },
              index: nK(nN.parentRule)
            }), NN.apply(nN, uN)
          }))
        }), Pu((() => {
          uN.CSSStyleDeclaration.prototype.setProperty = KN, uN.CSSStyleDeclaration.prototype.removeProperty = HN
        }))
      }(NN, {
        win: eN
      }), NN.collectFonts && (BN = function(NN) {
        let {
          fontCb: nN,
          doc: eN
        } = NN;
        const tN = eN.defaultView;
        if (!tN) return () => {};
        const ON = [],
          VN = new WeakMap,
          uN = tN.FontFace;
        tN.FontFace = function(NN, nN, eN) {
          const tN = new uN(NN, nN, eN);
          return VN.set(tN, {
            family: NN,
            buffer: "string" !== typeof nN,
            descriptors: eN,
            fontSource: "string" === typeof nN ? nN : JSON.stringify(Array.from(new Uint8Array(nN)))
          }), tN
        };
        const KN = Nu(eN.fonts, "add", (function(NN) {
          return function(eN) {
            return setTimeout(Pu((() => {
              const NN = VN.get(eN);
              NN && (nN(NN), VN.delete(eN))
            })), 0), NN.apply(this, [eN])
          }
        }));
        return ON.push((() => {
          tN.FontFace = uN
        })), ON.push(KN), Pu((() => {
          ON.forEach((NN => NN()))
        }))
      }(NN)));
      const jN = function(NN) {
          const {
            doc: nN,
            mirror: eN,
            blockClass: tN,
            blockSelector: ON,
            selectionCb: VN
          } = NN;
          let uN = !0;
          const KN = Pu((() => {
            const NN = nN.getSelection();
            if (!NN || uN && (null == NN ? void 0 : NN.isCollapsed)) return;
            uN = NN.isCollapsed || !1;
            const KN = [],
              HN = NN.rangeCount || 0;
            for (let nN = 0; nN < HN; nN++) {
              const VN = NN.getRangeAt(nN),
                {
                  startContainer: uN,
                  startOffset: HN,
                  endContainer: FN,
                  endOffset: fN
                } = VN;
              ru(uN, tN, ON, !0) || ru(FN, tN, ON, !0) || KN.push({
                start: eN.getId(uN),
                startOffset: HN,
                end: eN.getId(FN),
                endOffset: fN
              })
            }
            VN({
              bT: KN
            })
          }));
          return KN(), eu("selectionchange", KN)
        }(NN),
        TN = function(NN) {
          let {
            doc: nN,
            customElementCb: eN
          } = NN;
          const tN = nN.defaultView;
          return tN && tN.customElements ? Nu(tN.customElements, "define", (function(NN) {
            return function(nN, tN, ON) {
              try {
                eN({
                  define: {
                    name: nN
                  }
                })
              } catch (VN) {
                console.warn(`Custom element callback failed for ${nN}`)
              }
              return NN.apply(this, [nN, tN, ON])
            }
          })) : () => {}
        }(NN),
        hN = [];
      for (const RN of NN.plugins) hN.push(RN.observer(RN.callback, eN, RN.options));
      return Pu((() => {
        Eu.forEach((NN => NN.reset())), null == tN || tN.disconnect(), ON(), VN(), uN(), KN(), HN(), FN(), fN(), rN(), dN(), LN(), BN(), jN(), TN(), hN.forEach((NN => NN()))
      }))
    }

    function VK(NN) {
      return "undefined" !== typeof window[NN]
    }

    function uK(NN) {
      return Boolean("undefined" !== typeof window[NN] && window[NN].prototype && "insertRule" in window[NN].prototype && "deleteRule" in window[NN].prototype)
    }
    class KK {
      constructor(NN) {
        VN(this, "iframeIdToRemoteIdMap", new WeakMap), VN(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = NN
      }
      getId(NN, nN, eN, tN) {
        const ON = eN || this.getIdToRemoteIdMap(NN),
          VN = tN || this.getRemoteIdToIdMap(NN);
        let uN = ON.get(nN);
        return uN || (uN = this.generateIdFn(), ON.set(nN, uN), VN.set(uN, nN)), uN
      }
      getIds(NN, nN) {
        const eN = this.getIdToRemoteIdMap(NN),
          tN = this.getRemoteIdToIdMap(NN);
        return nN.map((nN => this.getId(NN, nN, eN, tN)))
      }
      getRemoteId(NN, nN, eN) {
        const tN = eN || this.getRemoteIdToIdMap(NN);
        if ("number" !== typeof nN) return nN;
        const ON = tN.get(nN);
        return ON || -1
      }
      getRemoteIds(NN, nN) {
        const eN = this.getRemoteIdToIdMap(NN);
        return nN.map((nN => this.getRemoteId(NN, nN, eN)))
      }
      reset(NN) {
        if (!NN) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(NN), this.iframeRemoteIdToIdMap.delete(NN)
      }
      getIdToRemoteIdMap(NN) {
        let nN = this.iframeIdToRemoteIdMap.get(NN);
        return nN || (nN = new Map, this.iframeIdToRemoteIdMap.set(NN, nN)), nN
      }
      getRemoteIdToIdMap(NN) {
        let nN = this.iframeRemoteIdToIdMap.get(NN);
        return nN || (nN = new Map, this.iframeRemoteIdToIdMap.set(NN, nN)), nN
      }
    }
    class HK {
      constructor(NN) {
        VN(this, "iframes", new WeakMap), VN(this, "crossOriginIframeMap", new WeakMap), VN(this, "crossOriginIframeMirror", new KK(aN)), VN(this, "crossOriginIframeStyleMirror"), VN(this, "crossOriginIframeRootIdMap", new WeakMap), VN(this, "mirror"), VN(this, "mutationCb"), VN(this, "wrappedEmit"), VN(this, "loadListener"), VN(this, "stylesheetManager"), VN(this, "recordCrossOriginIframes"), this.mutationCb = NN.mutationCb, this.wrappedEmit = NN.wrappedEmit, this.stylesheetManager = NN.stylesheetManager, this.recordCrossOriginIframes = NN.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new KK(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = NN.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(NN) {
        this.iframes.set(NN, !0), NN.contentWindow && this.crossOriginIframeMap.set(NN.contentWindow, NN)
      }
      addLoadListener(NN) {
        this.loadListener = NN
      }
      attachIframe(NN, nN) {
        var eN, tN;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(NN),
            nextId: null,
            node: nN
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (eN = NN.contentWindow) || eN.addEventListener("message", this.handleMessage.bind(this))), null == (tN = this.loadListener) || tN.call(this, NN), NN.contentDocument && NN.contentDocument.adoptedStyleSheets && NN.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(NN.contentDocument.adoptedStyleSheets, this.mirror.getId(NN.contentDocument))
      }
      handleMessage(NN) {
        const nN = NN;
        if ("rrweb" !== nN.data.type || nN.origin !== nN.data.origin) return;
        if (!NN.source) return;
        const eN = this.crossOriginIframeMap.get(NN.source);
        if (!eN) return;
        const tN = this.transformCrossOriginEvent(eN, nN.data.event);
        tN && this.wrappedEmit(tN, nN.data.isCheckout)
      }
      transformCrossOriginEvent(NN, nN) {
        var eN;
        switch (nN.type) {
          case yu.FullSnapshot: {
            this.crossOriginIframeMirror.reset(NN), this.crossOriginIframeStyleMirror.reset(NN), this.replaceIdOnNode(nN.data.node, NN);
            const eN = nN.data.node.id;
            return this.crossOriginIframeRootIdMap.set(NN, eN), this.patchRootIdOnNode(nN.data.node, eN), {
              timestamp: nN.timestamp,
              type: yu.IncrementalSnapshot,
              data: {
                source: Cu.Mutation,
                adds: [{
                  parentId: this.mirror.getId(NN),
                  nextId: null,
                  node: nN.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case yu.Meta:
          case yu.Load:
          case yu.DomContentLoaded:
            return !1;
          case yu.Plugin:
            return nN;
          case yu.Custom:
            return this.replaceIds(nN.data.payload, NN, ["id", "parentId", "previousId", "nextId"]), nN;
          case yu.IncrementalSnapshot:
            switch (nN.data.source) {
              case Cu.Mutation:
                return nN.data.adds.forEach((nN => {
                  this.replaceIds(nN, NN, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(nN.node, NN);
                  const eN = this.crossOriginIframeRootIdMap.get(NN);
                  eN && this.patchRootIdOnNode(nN.node, eN)
                })), nN.data.removes.forEach((nN => {
                  this.replaceIds(nN, NN, ["parentId", "id"])
                })), nN.data.attributes.forEach((nN => {
                  this.replaceIds(nN, NN, ["id"])
                })), nN.data.texts.forEach((nN => {
                  this.replaceIds(nN, NN, ["id"])
                })), nN;
              case Cu.Drag:
              case Cu.TouchMove:
              case Cu.MouseMove:
                return nN.data.positions.forEach((nN => {
                  this.replaceIds(nN, NN, ["id"])
                })), nN;
              case Cu.ViewportResize:
                return !1;
              case Cu.MediaInteraction:
              case Cu.MouseInteraction:
              case Cu.Scroll:
              case Cu.CanvasMutation:
              case Cu.Input:
                return this.replaceIds(nN.data, NN, ["id"]), nN;
              case Cu.StyleSheetRule:
              case Cu.StyleDeclaration:
                return this.replaceIds(nN.data, NN, ["id"]), this.replaceStyleIds(nN.data, NN, ["styleId"]), nN;
              case Cu.Font:
                return nN;
              case Cu.Selection:
                return nN.data.bT.forEach((nN => {
                  this.replaceIds(nN, NN, ["start", "end"])
                })), nN;
              case Cu.AdoptedStyleSheet:
                return this.replaceIds(nN.data, NN, ["id"]), this.replaceStyleIds(nN.data, NN, ["styleIds"]), null == (eN = nN.data.styles) || eN.forEach((nN => {
                  this.replaceStyleIds(nN, NN, ["styleId"])
                })), nN
            }
        }
        return !1
      }
      replace(NN, nN, eN, tN) {
        for (const ON of tN)(Array.isArray(nN[ON]) || "number" === typeof nN[ON]) && (Array.isArray(nN[ON]) ? nN[ON] = NN.getIds(eN, nN[ON]) : nN[ON] = NN.getId(eN, nN[ON]));
        return nN
      }
      replaceIds(NN, nN, eN) {
        return this.replace(this.crossOriginIframeMirror, NN, nN, eN)
      }
      replaceStyleIds(NN, nN, eN) {
        return this.replace(this.crossOriginIframeStyleMirror, NN, nN, eN)
      }
      replaceIdOnNode(NN, nN) {
        this.replaceIds(NN, nN, ["id", "rootId"]), "childNodes" in NN && NN.childNodes.forEach((NN => {
          this.replaceIdOnNode(NN, nN)
        }))
      }
      patchRootIdOnNode(NN, nN) {
        NN.type === Su.Document || NN.rootId || (NN.rootId = nN), "childNodes" in NN && NN.childNodes.forEach((NN => {
          this.patchRootIdOnNode(NN, nN)
        }))
      }
    }
    class FK {
      constructor(NN) {
        VN(this, "shadowDoms", new WeakSet), VN(this, "mutationCb"), VN(this, "scrollCb"), VN(this, "bypassOptions"), VN(this, "mirror"), VN(this, "restoreHandlers", []), this.mutationCb = NN.mutationCb, this.scrollCb = NN.scrollCb, this.bypassOptions = NN.bypassOptions, this.mirror = NN.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(NN, nN) {
        if (!JN(NN)) return;
        if (this.shadowDoms.has(NN)) return;
        this.shadowDoms.add(NN);
        const [eN] = Wu({
          ...this.bypassOptions,
          doc: nN,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, NN);
        this.restoreHandlers.push((() => eN.disconnect())), this.restoreHandlers.push(qu({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: NN,
          mirror: this.mirror
        })), setTimeout((() => {
          NN.adoptedStyleSheets && NN.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(NN.adoptedStyleSheets, this.mirror.getId(nu.host(NN))), this.restoreHandlers.push(tK({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, NN))
        }), 0)
      }
      observeAttachShadow(NN) {
        NN.contentWindow && NN.contentDocument && this.patchAttachShadow(NN.contentWindow.Element, NN.contentDocument)
      }
      patchAttachShadow(NN, nN) {
        const eN = this;
        this.restoreHandlers.push(Nu(NN.prototype, "attachShadow", (function(NN) {
          return function(tN) {
            const ON = NN.call(this, tN),
              VN = nu.shadowRoot(this);
            return VN && ou(this) && eN.addShadowRoot(VN, nN), ON
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((NN => {
          try {
            NN()
          } catch (nN) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var fK = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rK = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), dK = 0; dK < 64; dK++) rK[fK.charCodeAt(dK)] = dK;
    const LK = new Map;
    const BK = (NN, nN, eN) => {
      if (!NN || !hK(NN, nN) && "object" !== typeof NN) return;
      const tN = function(NN, nN) {
        let eN = LK.get(NN);
        return eN || (eN = new Map, LK.set(NN, eN)), eN.has(nN) || eN.set(nN, []), eN.get(nN)
      }(eN, NN.constructor.name);
      let ON = tN.indexOf(NN);
      return -1 === ON && (ON = tN.length, tN.push(NN)), ON
    };

    function jK(NN, nN, eN) {
      if (NN instanceof Array) return NN.map((NN => jK(NN, nN, eN)));
      if (null === NN) return NN;
      if (NN instanceof Float32Array || NN instanceof Float64Array || NN instanceof Int32Array || NN instanceof Uint32Array || NN instanceof Uint8Array || NN instanceof Uint16Array || NN instanceof Int16Array || NN instanceof Int8Array || NN instanceof Uint8ClampedArray) {
        return {
          rr_type: NN.constructor.name,
          args: [Object.values(NN)]
        }
      }
      if (NN instanceof ArrayBuffer) {
        return {
          rr_type: NN.constructor.name,
          base64: function(NN) {
            var nN, eN = new Uint8Array(NN),
              tN = eN.length,
              ON = "";
            for (nN = 0; nN < tN; nN += 3) ON += fK[eN[nN] >> 2], ON += fK[(3 & eN[nN]) << 4 | eN[nN + 1] >> 4], ON += fK[(15 & eN[nN + 1]) << 2 | eN[nN + 2] >> 6], ON += fK[63 & eN[nN + 2]];
            return tN % 3 === 2 ? ON = ON.substring(0, ON.length - 1) + "=" : tN % 3 === 1 && (ON = ON.substring(0, ON.length - 2) + "=="), ON
          }(NN)
        }
      }
      if (NN instanceof DataView) {
        return {
          rr_type: NN.constructor.name,
          args: [jK(NN.buffer, nN, eN), NN.byteOffset, NN.byteLength]
        }
      }
      if (NN instanceof HTMLImageElement) {
        const nN = NN.constructor.name,
          {
            src: eN
          } = NN;
        return {
          rr_type: nN,
          src: eN
        }
      }
      if (NN instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: NN.toDataURL()
        }
      }
      if (NN instanceof ImageData) {
        return {
          rr_type: NN.constructor.name,
          args: [jK(NN.data, nN, eN), NN.width, NN.height]
        }
      }
      if (hK(NN, nN) || "object" === typeof NN) {
        return {
          rr_type: NN.constructor.name,
          index: BK(NN, nN, eN)
        }
      }
      return NN
    }
    const TK = (NN, nN, eN) => NN.map((NN => jK(NN, nN, eN))),
      hK = (NN, nN) => {
        const eN = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((NN => "function" === typeof nN[NN]));
        return Boolean(eN.find((eN => NN instanceof nN[eN])))
      };

    function RK(NN, nN, eN, tN) {
      const ON = [];
      try {
        const VN = Nu(NN.HTMLCanvasElement.prototype, "getContext", (function(NN) {
          return function(ON) {
            for (var VN = arguments.length, uN = new Array(VN > 1 ? VN - 1 : 0), KN = 1; KN < VN; KN++) uN[KN - 1] = arguments[KN];
            if (!ru(this, nN, eN, !0)) {
              const NN = function(NN) {
                return "experimental-webgl" === NN ? "webgl" : NN
              }(ON);
              if ("__context" in this || (this.__context = NN), tN && ["webgl", "webgl2"].includes(NN))
                if (uN[0] && "object" === typeof uN[0]) {
                  const NN = uN[0];
                  NN.preserveDrawingBuffer || (NN.preserveDrawingBuffer = !0)
                } else uN.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return NN.apply(this, [ON, ...uN])
          }
        }));
        ON.push(VN)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        ON.forEach((NN => NN()))
      }
    }

    function XK(NN, nN, eN, tN, ON, VN) {
      const uN = [],
        KN = Object.getOwnPropertyNames(NN);
      for (const HN of KN)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(HN)) try {
          if ("function" !== typeof NN[HN]) continue;
          const KN = Nu(NN, HN, (function(NN) {
            return function() {
              for (var uN = arguments.length, KN = new Array(uN), FN = 0; FN < uN; FN++) KN[FN] = arguments[FN];
              const fN = NN.apply(this, KN);
              if (BK(fN, VN, this), "tagName" in this.canvas && !ru(this.canvas, tN, ON, !0)) {
                const NN = TK(KN, VN, this),
                  tN = {
                    type: nN,
                    property: HN,
                    args: NN
                  };
                eN(this.canvas, tN)
              }
              return fN
            }
          }));
          uN.push(KN)
        } catch {
          const tN = uu(NN, HN, {
            set(NN) {
              eN(this.canvas, {
                type: nN,
                property: HN,
                args: [NN],
                setter: !0
              })
            }
          });
          uN.push(tN)
        }
      return uN
    }
    const YK = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      gK = "undefined" !== typeof self && self.Blob && new Blob([YK], {
        type: "text/javascript;charset=utf-8"
      });

    function JK(NN) {
      let nN;
      try {
        if (nN = gK && (self.URL || self.webkitURL).createObjectURL(gK), !nN) throw "";
        const eN = new Worker(nN, {
          name: null == NN ? void 0 : NN.name
        });
        return eN.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(nN)
        })), eN
      } catch (eN) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(YK), {
          name: null == NN ? void 0 : NN.name
        })
      } finally {
        nN && (self.URL || self.webkitURL).revokeObjectURL(nN)
      }
    }
    class iK {
      constructor(NN) {
        VN(this, "pendingCanvasMutations", new Map), VN(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), VN(this, "mirror"), VN(this, "mutationCb"), VN(this, "resetObservers"), VN(this, "frozen", !1), VN(this, "locked", !1), VN(this, "processMutation", ((NN, nN) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(NN) || this.pendingCanvasMutations.set(NN, []), this.pendingCanvasMutations.get(NN).push(nN)
        }));
        const {
          sampling: nN = "all",
          win: eN,
          blockClass: tN,
          blockSelector: ON,
          recordCanvas: uN,
          dataURLOptions: KN
        } = NN;
        this.mutationCb = NN.mutationCb, this.mirror = NN.mirror, uN && "all" === nN && this.initCanvasMutationObserver(eN, tN, ON), uN && "number" === typeof nN && this.initCanvasFPSObserver(nN, eN, tN, ON, {
          dataURLOptions: KN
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
      initCanvasFPSObserver(NN, nN, eN, tN, ON) {
        const VN = RK(nN, eN, tN, !0),
          uN = new Map,
          KN = new JK;
        KN.onmessage = NN => {
          const {
            id: nN
          } = NN.data;
          if (uN.set(nN, !1), !("base64" in NN.data)) return;
          const {
            base64: eN,
            type: tN,
            width: ON,
            height: VN
          } = NN.data;
          this.mutationCb({
            id: nN,
            type: pu["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, ON, VN]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: eN
                  }],
                  type: tN
                }]
              }, 0, 0]
            }]
          })
        };
        const HN = 1e3 / NN;
        let FN, fN = 0;
        const rN = NN => {
          fN && NN - fN < HN || (fN = NN, (() => {
            const NN = [];
            return nN.document.querySelectorAll("canvas").forEach((nN => {
              ru(nN, eN, tN, !0) || NN.push(nN)
            })), NN
          })().forEach((async NN => {
            var nN;
            const eN = this.mirror.getId(NN);
            if (uN.get(eN)) return;
            if (0 === NN.width || 0 === NN.height) return;
            if (uN.set(eN, !0), ["webgl", "webgl2"].includes(NN.__context)) {
              const eN = NN.getContext(NN.__context);
              !1 === (null == (nN = null == eN ? void 0 : eN.getContextAttributes()) ? void 0 : nN.preserveDrawingBuffer) && eN.clear(eN.COLOR_BUFFER_BIT)
            }
            const tN = await createImageBitmap(NN);
            KN.postMessage({
              id: eN,
              bitmap: tN,
              width: NN.width,
              height: NN.height,
              dataURLOptions: ON.dataURLOptions
            }, [tN])
          }))), FN = requestAnimationFrame(rN)
        };
        FN = requestAnimationFrame(rN), this.resetObservers = () => {
          VN(), cancelAnimationFrame(FN)
        }
      }
      initCanvasMutationObserver(NN, nN, eN) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const tN = RK(NN, nN, eN, !1),
          ON = function(NN, nN, eN, tN) {
            const ON = [],
              VN = Object.getOwnPropertyNames(nN.CanvasRenderingContext2D.prototype);
            for (const uN of VN) try {
              if ("function" !== typeof nN.CanvasRenderingContext2D.prototype[uN]) continue;
              const VN = Nu(nN.CanvasRenderingContext2D.prototype, uN, (function(ON) {
                return function() {
                  for (var VN = arguments.length, KN = new Array(VN), HN = 0; HN < VN; HN++) KN[HN] = arguments[HN];
                  return ru(this.canvas, eN, tN, !0) || setTimeout((() => {
                    const eN = TK(KN, nN, this);
                    NN(this.canvas, {
                      type: pu["2D"],
                      property: uN,
                      args: eN
                    })
                  }), 0), ON.apply(this, KN)
                }
              }));
              ON.push(VN)
            } catch {
              const eN = uu(nN.CanvasRenderingContext2D.prototype, uN, {
                set(nN) {
                  NN(this.canvas, {
                    type: pu["2D"],
                    property: uN,
                    args: [nN],
                    setter: !0
                  })
                }
              });
              ON.push(eN)
            }
            return () => {
              ON.forEach((NN => NN()))
            }
          }(this.processMutation.bind(this), NN, nN, eN),
          VN = function(NN, nN, eN, tN) {
            const ON = [];
            return "undefined" !== typeof nN.WebGLRenderingContext && ON.push(...XK(nN.WebGLRenderingContext.prototype, pu.WebGL, NN, eN, tN, nN)), "undefined" !== typeof nN.WebGL2RenderingContext && ON.push(...XK(nN.WebGL2RenderingContext.prototype, pu.WebGL2, NN, eN, tN, nN)), () => {
              ON.forEach((NN => NN()))
            }
          }(this.processMutation.bind(this), NN, nN, eN);
        this.resetObservers = () => {
          tN(), ON(), VN()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const NN = nN => {
          this.rafStamps.latestId = nN, requestAnimationFrame(NN)
        };
        requestAnimationFrame(NN)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((NN, nN) => {
          const eN = this.mirror.getId(nN);
          this.flushPendingCanvasMutationFor(nN, eN)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(NN, nN) {
        if (this.frozen || this.locked) return;
        const eN = this.pendingCanvasMutations.get(NN);
        if (!eN || -1 === nN) return;
        const tN = eN.map((NN => {
            const {
              type: nN,
              ...eN
            } = NN;
            return eN
          })),
          {
            type: ON
          } = eN[0];
        this.mutationCb({
          id: nN,
          type: ON,
          commands: tN
        }), this.pendingCanvasMutations.delete(NN)
      }
    }
    class wK {
      constructor(NN) {
        VN(this, "trackedLinkElements", new WeakSet), VN(this, "mutationCb"), VN(this, "adoptedStyleSheetCb"), VN(this, "styleMirror", new bu), this.mutationCb = NN.mutationCb, this.adoptedStyleSheetCb = NN.adoptedStyleSheetCb
      }
      attachLinkElement(NN, nN) {
        "_cssText" in nN.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: nN.id,
            attributes: nN.attributes
          }]
        }), this.trackLinkElement(NN)
      }
      trackLinkElement(NN) {
        this.trackedLinkElements.has(NN) || (this.trackedLinkElements.add(NN), this.trackStylesheetInLinkElement(NN))
      }
      adoptStyleSheets(NN, nN) {
        if (0 === NN.length) return;
        const eN = {
            id: nN,
            styleIds: []
          },
          tN = [];
        for (const ON of NN) {
          let NN;
          this.styleMirror.has(ON) ? NN = this.styleMirror.getId(ON) : (NN = this.styleMirror.add(ON), tN.push({
            styleId: NN,
            rules: Array.from(ON.rules || CSSRule, ((NN, nN) => ({
              rule: wN(NN, ON.href),
              index: nN
            })))
          })), eN.styleIds.push(NN)
        }
        tN.length > 0 && (eN.styles = tN), this.adoptedStyleSheetCb(eN)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(NN) {}
    }
    class ZK {
      constructor() {
        VN(this, "nodeMap", new WeakMap), VN(this, "active", !1)
      }
      inOtherBuffer(NN, nN) {
        const eN = this.nodeMap.get(NN);
        return eN && Array.from(eN).some((NN => NN !== nN))
      }
      add(NN, nN) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(NN, (this.nodeMap.get(NN) || new Set).add(nN))
      }
      destroy() {}
    }
    let bK, GK, sK, cK = !1;
    try {
      if (2 !== Array.from([1], (NN => 2 * NN))[0]) {
        const NN = document.createElement("iframe");
        document.body.appendChild(NN), Array.from = (null == (tN = NN.contentWindow) ? void 0 : tN.Array.from) || Array.from, document.body.removeChild(NN)
      }
    } catch (jH) {
      console.debug("Unable to override Array.from", jH)
    }
    const oK = bN();

    function yK() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: nN,
        checkoutEveryNms: eN,
        checkoutEveryNth: tN,
        blockClass: ON = "rr-block",
        blockSelector: VN = null,
        ignoreClass: uN = "rr-ignore",
        ignoreSelector: KN = null,
        maskTextClass: HN = "rr-mask",
        maskTextSelector: FN = null,
        inlineStylesheet: fN = !0,
        maskAllInputs: rN,
        maskInputOptions: dN,
        slimDOMOptions: LN,
        maskInputFn: BN,
        maskTextFn: jN,
        hooks: TN,
        packFn: hN,
        sampling: RN = {},
        dataURLOptions: XN = {},
        mousemoveWait: YN,
        recordDOM: gN = !0,
        recordCanvas: JN = !1,
        recordCrossOriginIframes: iN = !1,
        recordAfter: wN = ("DOMContentLoaded" === NN.recordAfter ? NN.recordAfter : "load"),
        userTriggeredOnInput: bN = !1,
        collectFonts: GN = !1,
        inlineImages: sN = !1,
        plugins: cN,
        keepIframeSrcFn: oN = () => !1,
        ignoreCSSAttributes: yN = new Set([]),
        errorHandler: CN
      } = NN;
      au = CN;
      const MN = !iN || window.parent === window;
      let DN = !1;
      if (!MN) try {
        window.parent.document && (DN = !1)
      } catch (mN) {
        DN = !0
      }
      if (MN && !nN) throw new Error("emit function is required");
      if (!MN && !DN) return () => {};
      void 0 !== YN && void 0 === RN.mousemove && (RN.mousemove = YN), oK.reset();
      const pN = !0 === rN ? {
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
        } : void 0 !== dN ? dN : {
          password: !0
        },
        vN = Kn(LN);
      let IN;
      Tu();
      let SN = 0;
      const kN = NN => {
        for (const nN of cN || []) nN.eventProcessor && (NN = nN.eventProcessor(NN));
        return hN && !DN && (NN = hN(NN)), NN
      };
      bK = (NN, ON) => {
        var VN;
        const uN = NN;
        if (uN.timestamp = AV(), !(null == (VN = Eu[0]) ? void 0 : VN.isFrozen()) || uN.type === yu.FullSnapshot || uN.type === yu.IncrementalSnapshot && uN.data.source === Cu.Mutation || Eu.forEach((NN => NN.unfreeze())), MN) null == nN || nN(kN(uN), ON);
        else if (DN) {
          const NN = {
            type: "rrweb",
            event: kN(uN),
            origin: window.location.origin,
            isCheckout: ON
          };
          window.parent.postMessage(NN, "*")
        }
        if (uN.type === yu.FullSnapshot) IN = uN, SN = 0;
        else if (uN.type === yu.IncrementalSnapshot) {
          if (uN.data.source === Cu.Mutation && uN.data.isAttachIframe) return;
          SN++;
          const NN = tN && SN >= tN,
            nN = eN && uN.timestamp - IN.timestamp > eN;
          (NN || nN) && GK(!0)
        }
      };
      const UN = NN => {
          bK({
            type: yu.IncrementalSnapshot,
            data: {
              source: Cu.Mutation,
              ...NN
            }
          })
        },
        QN = NN => bK({
          type: yu.IncrementalSnapshot,
          data: {
            source: Cu.Scroll,
            ...NN
          }
        }),
        lN = NN => bK({
          type: yu.IncrementalSnapshot,
          data: {
            source: Cu.CanvasMutation,
            ...NN
          }
        }),
        xN = new wK({
          mutationCb: UN,
          adoptedStyleSheetCb: NN => bK({
            type: yu.IncrementalSnapshot,
            data: {
              source: Cu.AdoptedStyleSheet,
              ...NN
            }
          })
        }),
        aN = new HK({
          mirror: oK,
          mutationCb: UN,
          stylesheetManager: xN,
          recordCrossOriginIframes: iN,
          wrappedEmit: bK
        });
      for (const ZN of cN || []) ZN.getMirror && ZN.getMirror({
        nodeMirror: oK,
        crossOriginIframeMirror: aN.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: aN.crossOriginIframeStyleMirror
      });
      const PN = new ZK;
      sK = new iK({
        recordCanvas: JN,
        mutationCb: lN,
        win: window,
        blockClass: ON,
        blockSelector: VN,
        mirror: oK,
        sampling: RN.canvas,
        dataURLOptions: XN
      });
      const EN = new FK({
        mutationCb: UN,
        scrollCb: QN,
        bypassOptions: {
          blockClass: ON,
          blockSelector: VN,
          maskTextClass: HN,
          maskTextSelector: FN,
          inlineStylesheet: fN,
          maskInputOptions: pN,
          dataURLOptions: XN,
          maskTextFn: jN,
          maskInputFn: BN,
          recordCanvas: JN,
          inlineImages: sN,
          sampling: RN,
          slimDOMOptions: vN,
          iframeManager: aN,
          stylesheetManager: xN,
          canvasManager: sK,
          keepIframeSrcFn: oN,
          processedNodeManager: PN
        },
        mirror: oK
      });
      GK = function() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!gN) return;
        bK({
          type: yu.Meta,
          data: {
            href: window.location.href,
            width: Fu(),
            height: Hu()
          }
        }, NN), xN.reset(), EN.init(), Eu.forEach((NN => NN.lock()));
        const nN = function(NN, nN) {
          const {
            mirror: eN = new ZN,
            blockClass: tN = "rr-block",
            blockSelector: ON = null,
            maskTextClass: VN = "rr-mask",
            maskTextSelector: uN = null,
            inlineStylesheet: KN = !0,
            inlineImages: HN = !1,
            recordCanvas: FN = !1,
            maskAllInputs: fN = !1,
            maskTextFn: rN,
            maskInputFn: dN,
            slimDOM: LN = !1,
            dataURLOptions: BN,
            preserveWhiteSpace: jN,
            onSerialize: TN,
            onIframeLoad: hN,
            iframeLoadTimeout: RN,
            onStylesheetLoad: XN,
            stylesheetLoadTimeout: YN,
            keepIframeSrcFn: gN = () => !1
          } = nN;
          return Hn(NN, {
            doc: NN,
            mirror: eN,
            blockClass: tN,
            blockSelector: ON,
            maskTextClass: VN,
            maskTextSelector: uN,
            skipChild: !1,
            inlineStylesheet: KN,
            maskInputOptions: !0 === fN ? {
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
            } : !1 === fN ? {
              password: !0
            } : fN,
            maskTextFn: rN,
            maskInputFn: dN,
            slimDOMOptions: Kn(LN),
            dataURLOptions: BN,
            inlineImages: HN,
            recordCanvas: FN,
            preserveWhiteSpace: jN,
            onSerialize: TN,
            onIframeLoad: hN,
            iframeLoadTimeout: RN,
            onStylesheetLoad: XN,
            stylesheetLoadTimeout: YN,
            keepIframeSrcFn: gN,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: oK,
          blockClass: ON,
          blockSelector: VN,
          maskTextClass: HN,
          maskTextSelector: FN,
          inlineStylesheet: fN,
          maskAllInputs: pN,
          maskTextFn: jN,
          maskInputFn: BN,
          slimDOM: vN,
          dataURLOptions: XN,
          recordCanvas: JN,
          inlineImages: sN,
          onSerialize: NN => {
            Xu(NN, oK) && aN.addIframe(NN), Yu(NN, oK) && xN.trackLinkElement(NN), Ju(NN) && EN.addShadowRoot(nu.shadowRoot(NN), document)
          },
          onIframeLoad: (NN, nN) => {
            aN.attachIframe(NN, nN), EN.observeAttachShadow(NN)
          },
          onStylesheetLoad: (NN, nN) => {
            xN.attachLinkElement(NN, nN)
          },
          keepIframeSrcFn: oN
        });
        if (!nN) return console.warn("Failed to snapshot the document");
        bK({
          type: yu.FullSnapshot,
          data: {
            node: nN,
            initialOffset: Ku(window)
          }
        }, NN), Eu.forEach((NN => NN.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && xN.adoptStyleSheets(document.adoptedStyleSheets, oK.getId(document))
      };
      try {
        const NN = [],
          nN = NN => {
            var nN;
            return Pu(OK)({
              mutationCb: UN,
              mousemoveCb: (NN, nN) => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: nN,
                  positions: NN
                }
              }),
              mouseInteractionCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.MouseInteraction,
                  ...NN
                }
              }),
              scrollCb: QN,
              viewportResizeCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.ViewportResize,
                  ...NN
                }
              }),
              inputCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.Input,
                  ...NN
                }
              }),
              mediaInteractionCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.MediaInteraction,
                  ...NN
                }
              }),
              styleSheetRuleCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.StyleSheetRule,
                  ...NN
                }
              }),
              styleDeclarationCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.StyleDeclaration,
                  ...NN
                }
              }),
              canvasMutationCb: lN,
              fontCb: NN => bK({
                type: yu.IncrementalSnapshot,
                data: {
                  source: Cu.Font,
                  ...NN
                }
              }),
              selectionCb: NN => {
                bK({
                  type: yu.IncrementalSnapshot,
                  data: {
                    source: Cu.Selection,
                    ...NN
                  }
                })
              },
              customElementCb: NN => {
                bK({
                  type: yu.IncrementalSnapshot,
                  data: {
                    source: Cu.CustomElement,
                    ...NN
                  }
                })
              },
              blockClass: ON,
              ignoreClass: uN,
              ignoreSelector: KN,
              maskTextClass: HN,
              maskTextSelector: FN,
              maskInputOptions: pN,
              inlineStylesheet: fN,
              sampling: RN,
              recordDOM: gN,
              recordCanvas: JN,
              inlineImages: sN,
              userTriggeredOnInput: bN,
              collectFonts: GN,
              doc: NN,
              maskInputFn: BN,
              maskTextFn: jN,
              keepIframeSrcFn: oN,
              blockSelector: VN,
              slimDOMOptions: vN,
              dataURLOptions: XN,
              mirror: oK,
              iframeManager: aN,
              stylesheetManager: xN,
              shadowDomManager: EN,
              processedNodeManager: PN,
              canvasManager: sK,
              ignoreCSSAttributes: yN,
              plugins: (null == (nN = null == cN ? void 0 : cN.filter((NN => NN.observer))) ? void 0 : nN.map((NN => ({
                observer: NN.observer,
                options: NN.options,
                callback: nN => bK({
                  type: yu.Plugin,
                  data: {
                    plugin: NN.name,
                    payload: nN
                  }
                })
              })))) || []
            }, TN)
          };
        aN.addLoadListener((eN => {
          try {
            NN.push(nN(eN.contentDocument))
          } catch (tN) {
            console.warn(tN)
          }
        }));
        const eN = () => {
          GK(), NN.push(nN(document)), cK = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? eN() : (NN.push(eu("DOMContentLoaded", (() => {
          bK({
            type: yu.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === wN && eN()
        }))), NN.push(eu("load", (() => {
          bK({
            type: yu.Load,
            data: {}
          }), "load" === wN && eN()
        }), window))), () => {
          NN.forEach((NN => {
            try {
              NN()
            } catch (nN) {
              String(nN).toLowerCase().includes("cross-origin") || console.warn(nN)
            }
          })), PN.destroy(), cK = !1, au = void 0
        }
      } catch (WN) {
        console.warn(WN)
      }
    }

    function CK() {
      let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in nN.documentElement.style && !0 !== NN.__forceSmoothScrollPolyfill__) return;
      const eN = NN.HTMLElement || NN.Element,
        tN = {
          scroll: NN.scroll || NN.scrollTo,
          scrollBy: NN.scrollBy,
          elementScroll: eN.prototype.scroll || KN,
          scrollIntoView: eN.prototype.scrollIntoView
        },
        ON = NN.performance && NN.performance.now ? NN.performance.now.bind(NN.performance) : Date.now;
      const VN = (uN = NN.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(uN) ? 1 : 0);
      var uN;

      function KN(NN, nN) {
        this.scrollLeft = NN, this.scrollTop = nN
      }

      function HN(NN) {
        if (null === NN || "object" !== typeof NN || void 0 === NN.behavior || "auto" === NN.behavior || "instant" === NN.behavior) return !0;
        if ("object" === typeof NN && "smooth" === NN.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + NN.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function FN(NN, nN) {
        return "Y" === nN ? NN.clientHeight + VN < NN.scrollHeight : "X" === nN ? NN.clientWidth + VN < NN.scrollWidth : void 0
      }

      function fN(nN, eN) {
        const tN = NN.getComputedStyle(nN, null)["overflow" + eN];
        return "auto" === tN || "scroll" === tN
      }

      function rN(NN) {
        const nN = FN(NN, "Y") && fN(NN, "Y"),
          eN = FN(NN, "X") && fN(NN, "X");
        return nN || eN
      }

      function dN(nN) {
        let eN, tN, VN, uN = (ON() - nN.startTime) / 468;
        var KN;
        uN = uN > 1 ? 1 : uN, KN = uN, eN = .5 * (1 - Math.cos(Math.PI * KN)), tN = nN.startX + (nN.x - nN.startX) * eN, VN = nN.startY + (nN.y - nN.startY) * eN, nN.method.call(nN.scrollable, tN, VN), tN === nN.x && VN === nN.y || NN.requestAnimationFrame(dN.bind(NN, nN))
      }

      function LN(eN, VN, uN) {
        let HN, FN, fN, rN;
        const LN = ON();
        eN === nN.body ? (HN = NN, FN = NN.scrollX || NN.pageXOffset, fN = NN.scrollY || NN.pageYOffset, rN = tN.scroll) : (HN = eN, FN = eN.scrollLeft, fN = eN.scrollTop, rN = KN), dN({
          scrollable: HN,
          method: rN,
          startTime: LN,
          startX: FN,
          startY: fN,
          x: VN,
          y: uN
        })
      }
      NN.scroll = NN.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== HN(arguments[0]) ? LN.call(NN, nN.body, void 0 !== arguments[0].left ? ~~arguments[0].left : NN.scrollX || NN.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : NN.scrollY || NN.pageYOffset) : tN.scroll.call(NN, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : NN.scrollX || NN.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : NN.scrollY || NN.pageYOffset))
      }, NN.scrollBy = function() {
        void 0 !== arguments[0] && (HN(arguments[0]) ? tN.scrollBy.call(NN, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : LN.call(NN, nN.body, ~~arguments[0].left + (NN.scrollX || NN.pageXOffset), ~~arguments[0].top + (NN.scrollY || NN.pageYOffset)))
      }, eN.prototype.scroll = eN.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === HN(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void tN.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const NN = arguments[0].left,
          nN = arguments[0].top;
        LN.call(this, this, "undefined" === typeof NN ? this.scrollLeft : ~~NN, "undefined" === typeof nN ? this.scrollTop : ~~nN)
      }, eN.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== HN(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : tN.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, eN.prototype.scrollIntoView = function() {
        if (!0 === HN(arguments[0])) return void tN.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const eN = function(NN) {
            for (; NN !== nN.body && !1 === rN(NN);) NN = NN.parentNode || NN.host;
            return NN
          }(this),
          ON = eN.getBoundingClientRect(),
          VN = this.getBoundingClientRect();
        eN !== nN.body ? (LN.call(this, eN, eN.scrollLeft + VN.left - ON.left, eN.scrollTop + VN.top - ON.top), "fixed" !== NN.getComputedStyle(eN).position && NN.scrollBy({
          left: ON.left,
          top: ON.top,
          behavior: "smooth"
        })) : NN.scrollBy({
          left: VN.left,
          top: VN.top,
          behavior: "smooth"
        })
      }
    }
    yK.addCustomEvent = (NN, nN) => {
      if (!cK) throw new Error("please add custom event after start recording");
      bK({
        type: yu.Custom,
        data: {
          tag: NN,
          payload: nN
        }
      })
    }, yK.freezePage = () => {
      Eu.forEach((NN => NN.freeze()))
    }, yK.takeFullSnapshot = NN => {
      if (!cK) throw new Error("please take full snapshot after start recording");
      GK(NN)
    }, yK.mirror = oK;
    class MK {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          nN = arguments.length > 1 ? arguments[1] : void 0;
        VN(this, "timeOffset", 0), VN(this, "speed"), VN(this, "actions"), VN(this, "raf", null), VN(this, "lastTimestamp"), this.actions = NN, this.speed = nN.speed
      }
      addAction(NN) {
        const nN = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= NN.delay) this.actions.push(NN);
        else {
          const nN = this.findActionIndex(NN);
          this.actions.splice(nN, 0, NN)
        }
        nN && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const NN = performance.now();
        for (this.timeOffset += (NN - this.lastTimestamp) * this.speed, this.lastTimestamp = NN; this.actions.length;) {
          const NN = this.actions[0];
          if (!(this.timeOffset >= NN.delay)) break;
          this.actions.shift(), NN.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(NN) {
        this.speed = NN
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(NN) {
        let nN = 0,
          eN = this.actions.length - 1;
        for (; nN <= eN;) {
          const tN = Math.floor((nN + eN) / 2);
          if (this.actions[tN].delay < NN.delay) nN = tN + 1;
          else {
            if (!(this.actions[tN].delay > NN.delay)) return tN + 1;
            eN = tN - 1
          }
        }
        return nN
      }
    }

    function DK(NN, nN) {
      if (NN.type === yu.IncrementalSnapshot && NN.data.source === Cu.MouseMove && NN.data.positions && NN.data.positions.length) {
        const eN = NN.data.positions[0].timeOffset,
          tN = NN.timestamp + eN;
        return NN.delay = tN - nN, tN - nN
      }
      return NN.delay = NN.timestamp - nN, NN.delay
    }

    function pK(NN, nN) {
      var eN = "function" == typeof Symbol && NN[Symbol.iterator];
      if (!eN) return NN;
      var tN, ON, VN = eN.call(NN),
        uN = [];
      try {
        for (;
          (void 0 === nN || nN-- > 0) && !(tN = VN.next()).done;) uN.push(tN.value)
      } catch (KN) {
        ON = {
          error: KN
        }
      } finally {
        try {
          tN && !tN.done && (eN = VN.return) && eN.call(VN)
        } finally {
          if (ON) throw ON.error
        }
      }
      return uN
    }
    var vK, IK;
    (IK = vK || (vK = {}))[IK.NotStarted = 0] = "NotStarted", IK[IK.Running = 1] = "Running", IK[IK.Stopped = 2] = "Stopped";
    var SK = {
      type: "xstate.init"
    };

    function kK(NN) {
      return void 0 === NN ? [] : [].concat(NN)
    }

    function UK(NN) {
      return {
        type: "xstate.assign",
        assignment: NN
      }
    }

    function QK(NN, nN) {
      return "string" == typeof(NN = "string" == typeof NN && nN && nN[NN] ? nN[NN] : NN) ? {
        type: NN
      } : "function" == typeof NN ? {
        type: NN.name,
        exec: NN
      } : NN
    }

    function lK(NN) {
      return function(nN) {
        return NN === nN
      }
    }

    function xK(NN) {
      return "string" == typeof NN ? {
        type: NN
      } : NN
    }

    function aK(NN, nN) {
      return {
        value: NN,
        context: nN,
        actions: [],
        changed: !1,
        matches: lK(NN)
      }
    }

    function PK(NN, nN, eN) {
      var tN = nN,
        ON = !1;
      return [NN.filter((function(NN) {
        if ("xstate.assign" === NN.type) {
          ON = !0;
          var nN = Object.assign({}, tN);
          return "function" == typeof NN.assignment ? nN = NN.assignment(tN, eN) : Object.keys(NN.assignment).forEach((function(ON) {
            nN[ON] = "function" == typeof NN.assignment[ON] ? NN.assignment[ON](tN, eN) : NN.assignment[ON]
          })), tN = nN, !1
        }
        return !0
      })), tN, ON]
    }

    function EK(NN, nN) {
      void 0 === nN && (nN = {});
      var eN = pK(PK(kK(NN.states[NN.initial].entry).map((function(NN) {
          return QK(NN, nN.actions)
        })), NN.context, SK), 2),
        tN = eN[0],
        ON = eN[1],
        VN = {
          config: NN,
          _options: nN,
          initialState: {
            value: NN.initial,
            actions: tN,
            context: ON,
            matches: lK(NN.initial)
          },
          transition: function(nN, eN) {
            var tN, ON, uN = "string" == typeof nN ? {
                value: nN,
                context: NN.context
              } : nN,
              KN = uN.value,
              HN = uN.context,
              FN = xK(eN),
              fN = NN.states[KN];
            if (fN.on) {
              var rN = kK(fN.on[FN.type]);
              try {
                for (var dN = function(NN) {
                    var nN = "function" == typeof Symbol && Symbol.iterator,
                      eN = nN && NN[nN],
                      tN = 0;
                    if (eN) return eN.call(NN);
                    if (NN && "number" == typeof NN.length) return {
                      next: function() {
                        return NN && tN >= NN.length && (NN = void 0), {
                          value: NN && NN[tN++],
                          done: !NN
                        }
                      }
                    };
                    throw new TypeError(nN ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(rN), LN = dN.next(); !LN.done; LN = dN.next()) {
                  var BN = LN.value;
                  if (void 0 === BN) return aK(KN, HN);
                  var jN = "string" == typeof BN ? {
                      target: BN
                    } : BN,
                    TN = jN.target,
                    hN = jN.actions,
                    RN = void 0 === hN ? [] : hN,
                    XN = jN.cond,
                    YN = void 0 === XN ? function() {
                      return !0
                    } : XN,
                    gN = void 0 === TN,
                    JN = null != TN ? TN : KN,
                    iN = NN.states[JN];
                  if (YN(HN, FN)) {
                    var wN = pK(PK((gN ? kK(RN) : [].concat(fN.exit, RN, iN.entry).filter((function(NN) {
                        return NN
                      }))).map((function(NN) {
                        return QK(NN, VN._options.actions)
                      })), HN, FN), 3),
                      ZN = wN[0],
                      bN = wN[1],
                      GN = wN[2],
                      sN = null != TN ? TN : KN;
                    return {
                      value: sN,
                      context: bN,
                      actions: ZN,
                      changed: TN !== KN || ZN.length > 0 || GN,
                      matches: lK(sN)
                    }
                  }
                }
              } catch (IK) {
                tN = {
                  error: IK
                }
              } finally {
                try {
                  LN && !LN.done && (ON = dN.return) && ON.call(dN)
                } finally {
                  if (tN) throw tN.error
                }
              }
            }
            return aK(KN, HN)
          }
        };
      return VN
    }
    var mK = function(NN, nN) {
      return NN.actions.forEach((function(eN) {
        var tN = eN.exec;
        return tN && tN(NN.context, nN)
      }))
    };

    function WK(NN) {
      var nN = NN.initialState,
        eN = vK.NotStarted,
        tN = new Set,
        ON = {
          _machine: NN,
          send: function(ON) {
            eN === vK.Running && (nN = NN.transition(nN, ON), mK(nN, xK(ON)), tN.forEach((function(NN) {
              return NN(nN)
            })))
          },
          subscribe: function(NN) {
            return tN.add(NN), NN(nN), {
              unsubscribe: function() {
                return tN.delete(NN)
              }
            }
          },
          start: function(tN) {
            if (tN) {
              var VN = "object" == typeof tN ? tN : {
                context: NN.config.context,
                value: tN
              };
              nN = {
                value: VN.value,
                actions: [],
                context: VN.context,
                matches: lK(VN.value)
              }
            }
            return eN = vK.Running, mK(nN, SK), ON
          },
          stop: function() {
            return eN = vK.Stopped, tN.clear(), ON
          },
          get state() {
            return nN
          },
          get status() {
            return eN
          }
        };
      return ON
    }

    function zK(NN, nN) {
      let {
        getCastFn: eN,
        applyEventsSynchronously: tN,
        emitter: ON
      } = nN;
      return WK(EK({
        id: "player",
        context: NN,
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
          castEvent: UK({
            lastPlayedEvent: (NN, nN) => "CAST_EVENT" === nN.type ? nN.payload.event : NN.lastPlayedEvent
          }),
          recordTimeOffset: UK(((NN, nN) => {
            let eN = NN.timeOffset;
            return "payload" in nN && "timeOffset" in nN.payload && (eN = nN.payload.timeOffset), {
              ...NN,
              timeOffset: eN,
              baselineTime: NN.events[0].timestamp + eN
            }
          })),
          play(NN) {
            var nN;
            const {
              timer: VN,
              events: uN,
              baselineTime: KN,
              lastPlayedEvent: HN
            } = NN;
            VN.clear();
            for (const eN of uN) DK(eN, KN);
            const FN = function(NN, nN) {
              for (let eN = NN.length - 1; eN >= 0; eN--) {
                const tN = NN[eN];
                if (tN.type === yu.Meta && tN.timestamp <= nN) return NN.slice(eN)
              }
              return NN
            }(uN, KN);
            let fN = null == HN ? void 0 : HN.timestamp;
            (null == HN ? void 0 : HN.type) === yu.IncrementalSnapshot && HN.data.source === Cu.MouseMove && (fN = HN.timestamp + (null == (nN = HN.data.positions[0]) ? void 0 : nN.timeOffset)), KN < (fN || 0) && ON.emit(Iu.PlayBack);
            const rN = new Array;
            for (const tN of FN)
              if (!(fN && fN < KN && (tN.timestamp <= fN || tN === HN)))
                if (tN.timestamp < KN) rN.push(tN);
                else {
                  const NN = eN(tN, !1);
                  VN.addAction({
                    doAction: () => {
                      NN()
                    },
                    delay: tN.delay
                  })
                } tN(rN), ON.emit(Iu.Flush), VN.start()
          },
          pause(NN) {
            NN.timer.clear()
          },
          resetLastPlayedEvent: UK((NN => ({
            ...NN,
            lastPlayedEvent: null
          }))),
          startLive: UK({
            baselineTime: (NN, nN) => (NN.timer.start(), "TO_LIVE" === nN.type && nN.payload.baselineTime ? nN.payload.baselineTime : Date.now())
          }),
          addEvent: UK(((NN, nN) => {
            const {
              baselineTime: tN,
              timer: ON,
              events: VN
            } = NN;
            if ("ADD_EVENT" === nN.type) {
              const {
                event: NN
              } = nN.payload;
              DK(NN, tN);
              let uN = VN.length - 1;
              if (!VN[uN] || VN[uN].timestamp <= NN.timestamp) VN.push(NN);
              else {
                let nN = -1,
                  eN = 0;
                for (; eN <= uN;) {
                  const nN = Math.floor((eN + uN) / 2);
                  VN[nN].timestamp <= NN.timestamp ? eN = nN + 1 : uN = nN - 1
                } - 1 === nN && (nN = eN), VN.splice(nN, 0, NN)
              }
              const KN = NN.timestamp < tN,
                HN = eN(NN, KN);
              KN ? HN() : ON.isActive() && ON.addAction({
                doAction: () => {
                  HN()
                },
                delay: NN.delay
              })
            }
            return {
              ...NN,
              events: VN
            }
          }))
        }
      }))
    }
    const qK = new Map;

    function AK(NN, nN) {
      let eN = qK.get(NN);
      return eN || (eN = new Map, qK.set(NN, eN)), eN.has(nN) || eN.set(nN, []), eN.get(nN)
    }

    function NH(NN, nN, eN) {
      return async tN => {
        if (tN && "object" === typeof tN && "rr_type" in tN) {
          if (eN && (eN.isUnchanged = !1), "ImageBitmap" === tN.rr_type && "args" in tN) {
            const ON = await NH(NN, nN, eN)(tN.args);
            return await createImageBitmap.apply(null, ON)
          }
          if ("index" in tN) {
            if (eN || null === nN) return tN;
            const {
              rr_type: NN,
              index: ON
            } = tN;
            return AK(nN, NN)[ON]
          }
          if ("args" in tN) {
            const {
              rr_type: ON,
              args: VN
            } = tN;
            return new(0, window[ON])(...await Promise.all(VN.map(NH(NN, nN, eN))))
          }
          if ("base64" in tN) return function(NN) {
            var nN, eN, tN, ON, VN, uN = .75 * NN.length,
              KN = NN.length,
              HN = 0;
            "=" === NN[NN.length - 1] && (uN--, "=" === NN[NN.length - 2] && uN--);
            var FN = new ArrayBuffer(uN),
              fN = new Uint8Array(FN);
            for (nN = 0; nN < KN; nN += 4) eN = rK[NN.charCodeAt(nN)], tN = rK[NN.charCodeAt(nN + 1)], ON = rK[NN.charCodeAt(nN + 2)], VN = rK[NN.charCodeAt(nN + 3)], fN[HN++] = eN << 2 | tN >> 4, fN[HN++] = (15 & tN) << 4 | ON >> 2, fN[HN++] = (3 & ON) << 6 | 63 & VN;
            return FN
          }(tN.base64);
          if ("src" in tN) {
            const nN = NN.get(tN.src);
            if (nN) return nN;
            {
              const nN = new Image;
              return nN.src = tN.src, NN.set(tN.src, nN), nN
            }
          }
          if ("data" in tN && "Blob" === tN.rr_type) {
            const ON = await Promise.all(tN.data.map(NH(NN, nN, eN)));
            return new Blob(ON, {
              type: tN.type
            })
          }
        } else if (Array.isArray(tN)) {
          return await Promise.all(tN.map(NH(NN, nN, eN)))
        }
        return tN
      }
    }
    const nH = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function eH(NN) {
      let {
        mutation: nN,
        target: eN,
        type: tN,
        imageMap: ON,
        errorHandler: VN
      } = NN;
      try {
        const NN = function(NN, nN) {
          try {
            return nN === pu.WebGL ? NN.getContext("webgl") || NN.getContext("experimental-webgl") : NN.getContext("webgl2")
          } catch (eN) {
            return null
          }
        }(eN, tN);
        if (!NN) return;
        if (nN.setter) return void(NN[nN.property] = nN.args[0]);
        const VN = NN[nN.property],
          uN = await Promise.all(nN.args.map(NH(ON, NN)));
        ! function(NN, nN) {
          if (!(null == nN ? void 0 : nN.constructor)) return;
          const {
            name: eN
          } = nN.constructor;
          if (!nH.includes(eN)) return;
          const tN = AK(NN, eN);
          tN.includes(nN) || tN.push(nN)
        }(NN, VN.apply(NN, uN))
      } catch (uN) {
        VN(nN, uN)
      }
    }
    async function tH(NN) {
      let {
        event: nN,
        mutation: eN,
        target: tN,
        imageMap: ON,
        canvasEventMap: VN,
        errorHandler: uN
      } = NN;
      try {
        const NN = VN.get(nN) || eN,
          KN = "commands" in NN ? NN.commands : [NN];
        if ([pu.WebGL, pu.WebGL2].includes(eN.type)) {
          for (let NN = 0; NN < KN.length; NN++) {
            const nN = KN[NN];
            await eH({
              mutation: nN,
              type: eN.type,
              target: tN,
              imageMap: ON,
              errorHandler: uN
            })
          }
          return
        }
        await async function(NN) {
          let {
            event: nN,
            mutations: eN,
            target: tN,
            imageMap: ON,
            errorHandler: VN
          } = NN;
          const uN = tN.getContext("2d");
          if (!uN) return void VN(eN[0], new Error("Canvas context is null"));
          const KN = eN.map((async NN => Promise.all(NN.args.map(NH(ON, uN)))));
          (await Promise.all(KN)).forEach(((NN, tN) => {
            const KN = eN[tN];
            try {
              if (KN.setter) return void(uN[KN.property] = KN.args[0]);
              const eN = uN[KN.property];
              "drawImage" === KN.property && "string" === typeof KN.args[0] ? (ON.get(nN), eN.apply(uN, KN.args)) : eN.apply(uN, NN)
            } catch (HN) {
              VN(KN, HN)
            }
          }))
        }({
          event: nN,
          mutations: KN,
          target: tN,
          imageMap: ON,
          errorHandler: uN
        })
      } catch (KN) {
        uN(eN, KN)
      }
    }
    class OH {
      constructor(NN) {
        VN(this, "mediaMap", new Map), VN(this, "warn"), VN(this, "service"), VN(this, "speedService"), VN(this, "emitter"), VN(this, "getCurrentTime"), VN(this, "metadataCallbackMap", new Map), this.warn = NN.warn, this.service = NN.service, this.speedService = NN.speedService, this.emitter = NN.emitter, this.getCurrentTime = NN.getCurrentTime, this.emitter.on(Iu.Start, this.start.bind(this)), this.emitter.on(Iu.SkipStart, this.start.bind(this)), this.emitter.on(Iu.Pause, this.pause.bind(this)), this.emitter.on(Iu.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((nN, eN) => {
          this.syncTargetWithState(eN), NN.pause && eN.pause()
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
      seekTo(NN) {
        let {
          time: nN,
          target: eN,
          mediaState: tN
        } = NN;
        if (tN.isPlaying) {
          const NN = (nN - tN.lastInteractionTimeOffset) / 1e3 * tN.playbackRate,
            ON = "duration" in eN && eN.duration;
          if (Number.isNaN(ON)) return void this.waitForMetadata(eN);
          let VN = tN.currentTimeAtLastInteraction + NN;
          eN.loop && !1 !== ON && (VN %= ON), eN.currentTime = VN
        } else eN.pause(), eN.currentTime = tN.currentTimeAtLastInteraction
      }
      waitForMetadata(NN) {
        if (this.metadataCallbackMap.has(NN)) return;
        if (!("addEventListener" in NN)) return;
        const nN = () => {
          this.metadataCallbackMap.delete(NN);
          const nN = this.mediaMap.get(NN);
          nN && this.seekTo({
            time: this.getCurrentTime(),
            target: NN,
            mediaState: nN
          })
        };
        this.metadataCallbackMap.set(NN, nN), NN.addEventListener("loadedmetadata", nN, {
          once: !0
        })
      }
      getMediaStateFromMutation(NN) {
        let {
          target: nN,
          timeOffset: eN,
          mutation: tN
        } = NN;
        const ON = this.mediaMap.get(nN),
          {
            type: VN,
            playbackRate: uN,
            currentTime: KN,
            muted: HN,
            volume: FN,
            loop: fN
          } = tN;
        return {
          isPlaying: VN === vu.Play || VN !== vu.Pause && ((null == ON ? void 0 : ON.isPlaying) || null !== nN.getAttribute("autoplay")),
          currentTimeAtLastInteraction: KN ?? (null == ON ? void 0 : ON.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: eN,
          playbackRate: uN ?? (null == ON ? void 0 : ON.playbackRate) ?? 1,
          volume: FN ?? (null == ON ? void 0 : ON.volume) ?? 1,
          muted: HN ?? (null == ON ? void 0 : ON.muted) ?? null === nN.getAttribute("muted"),
          loop: fN ?? (null == ON ? void 0 : ON.loop) ?? null === nN.getAttribute("loop")
        }
      }
      syncTargetWithState(NN) {
        const nN = this.mediaMap.get(NN);
        if (!nN) return;
        const {
          muted: eN,
          loop: tN,
          volume: ON,
          isPlaying: VN
        } = nN, uN = this.service.state.matches("paused"), KN = nN.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: NN,
            mediaState: nN
          }), NN.volume !== ON && (NN.volume = ON), NN.muted = eN, NN.loop = tN, NN.playbackRate !== KN && (NN.playbackRate = KN), VN && !uN ? NN.play() : NN.pause()
        } catch (HN) {
          this.warn(`Failed to replay media interactions: ${HN.message||HN}`)
        }
      }
      addMediaElements(NN, nN, eN) {
        if (!["AUDIO", "VIDEO"].includes(NN.nodeName)) return;
        const tN = NN,
          ON = eN.getMeta(tN);
        if (!ON || !("attributes" in ON)) return;
        const VN = this.service.state.matches("paused"),
          uN = ON.attributes;
        let KN = !1;
        KN = uN.rr_mediaState ? "played" === uN.rr_mediaState : null !== tN.getAttribute("autoplay"), KN && VN && tN.pause();
        let HN = 1;
        "number" === typeof uN.rr_mediaPlaybackRate && (HN = uN.rr_mediaPlaybackRate);
        let FN = !1;
        FN = "boolean" === typeof uN.rr_mediaMuted ? uN.rr_mediaMuted : null !== tN.getAttribute("muted");
        let fN = !1;
        fN = "boolean" === typeof uN.rr_mediaLoop ? uN.rr_mediaLoop : null !== tN.getAttribute("loop");
        let rN = 1;
        "number" === typeof uN.rr_mediaVolume && (rN = uN.rr_mediaVolume);
        let dN = 0;
        "number" === typeof uN.rr_mediaCurrentTime && (dN = uN.rr_mediaCurrentTime), this.mediaMap.set(tN, {
          isPlaying: KN,
          currentTimeAtLastInteraction: dN,
          lastInteractionTimeOffset: nN,
          playbackRate: HN,
          volume: rN,
          muted: FN,
          loop: fN
        }), this.syncTargetWithState(tN)
      }
      mediaMutation(NN) {
        let {
          target: nN,
          timeOffset: eN,
          mutation: tN
        } = NN;
        this.mediaMap.set(nN, this.getMediaStateFromMutation({
          target: nN,
          timeOffset: eN,
          mutation: tN
        })), this.syncTargetWithState(nN)
      }
      isSupportedMediaElement(NN) {
        return ["AUDIO", "VIDEO"].includes(NN.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function VH(NN, nN) {
      if ("DIALOG" !== NN.nodeName || NN instanceof OV) return;
      const eN = NN,
        tN = eN.open,
        ON = tN && eN.matches("dialog:modal"),
        VN = eN.getAttribute("rr_open_mode"),
        uN = "string" === typeof(null == nN ? void 0 : nN.attributes.open) || "string" === typeof eN.getAttribute("open"),
        KN = "modal" === VN;
      tN && !(ON && "non-modal" === VN || !ON && KN) || (eN.isConnected ? (tN && eN.close(), uN && (KN ? eN.showModal() : eN.show())) : console.warn("dialog is not attached to the dom", eN))
    }

    function uH(NN, nN) {
      if ("DIALOG" !== NN.nodeName || NN instanceof OV) return;
      const eN = NN;
      eN.isConnected ? null === nN.attributes.open && (eN.removeAttribute("open"), eN.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", eN)
    }
    const KH = function(NN) {
        return {
          all: NN = NN || new Map,
          on: function(nN, eN) {
            var tN = NN.get(nN);
            tN ? tN.push(eN) : NN.set(nN, [eN])
          },
          off: function(nN, eN) {
            var tN = NN.get(nN);
            tN && (eN ? tN.splice(tN.indexOf(eN) >>> 0, 1) : NN.set(nN, []))
          },
          emit: function(nN, eN) {
            var tN = NN.get(nN);
            tN && tN.slice().map((function(NN) {
              NN(eN)
            })), (tN = NN.get("*")) && tN.slice().map((function(NN) {
              NN(nN, eN)
            }))
          }
        }
      },
      HH = "[replayer]",
      FH = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function fH(NN) {
      return NN.type == yu.IncrementalSnapshot && (NN.data.source == Cu.TouchMove || NN.data.source == Cu.MouseInteraction && NN.data.type == Mu.TouchStart)
    }
    class rH {
      constructor(NN, nN) {
        var eN = this;
        if (VN(this, "wrapper"), VN(this, "iframe"), VN(this, "UNSAFE_replayCanvas", !1), VN(this, "service"), VN(this, "speedService"), VN(this, "config"), VN(this, "usingVirtualDom", !1), VN(this, "virtualDom", new bV), VN(this, "mouse"), VN(this, "mouseTail", null), VN(this, "tailPositions", []), VN(this, "emitter", KH()), VN(this, "nextUserInteractionEvent"), VN(this, "legacy_missingNodeRetryMap", {}), VN(this, "cache", Nt()), VN(this, "imageMap", new Map), VN(this, "canvasEventMap", new Map), VN(this, "mirror", bN()), VN(this, "styleMirror", new bu), VN(this, "mediaManager"), VN(this, "firstFullSnapshot", null), VN(this, "newDocumentQueue", []), VN(this, "mousePos", null), VN(this, "touchActive", null), VN(this, "lastMouseDownEvent", null), VN(this, "lastHoveredRootNode"), VN(this, "lastSelectionData", null), VN(this, "constructedStyleMutations", []), VN(this, "adoptedStyleSheets", []), VN(this, "handleResize", (NN => {
            this.iframe.style.display = "inherit";
            for (const nN of [this.mouseTail, this.iframe]) nN && (nN.setAttribute("width", String(NN.width)), nN.setAttribute("height", String(NN.height)))
          })), VN(this, "applyEventsSynchronously", (NN => {
            for (const nN of NN) {
              switch (nN.type) {
                case yu.DomContentLoaded:
                case yu.Load:
                  continue;
                case yu.FullSnapshot:
                case yu.Meta:
                case yu.Plugin:
                case yu.IncrementalSnapshot:
              }
              this.getCastFn(nN, !0)()
            }
          })), VN(this, "getCastFn", (function(NN) {
            let nN, tN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (NN.type) {
              case yu.DomContentLoaded:
              case yu.Load:
                break;
              case yu.Custom:
                nN = () => {
                  eN.emitter.emit(Iu.CustomEvent, NN)
                };
                break;
              case yu.Meta:
                nN = () => eN.emitter.emit(Iu.Resize, {
                  width: NN.data.width,
                  height: NN.data.height
                });
                break;
              case yu.FullSnapshot:
                nN = () => {
                  var nN;
                  if (eN.firstFullSnapshot) {
                    if (eN.firstFullSnapshot === NN) return void(eN.firstFullSnapshot = !0)
                  } else eN.firstFullSnapshot = !0;
                  eN.mediaManager.reset(), eN.styleMirror.reset(), eN.rebuildFullSnapshot(NN, tN), null == (nN = eN.iframe.contentWindow) || nN.scrollTo(NN.data.initialOffset)
                };
                break;
              case yu.IncrementalSnapshot:
                nN = () => {
                  if (eN.applyIncremental(NN, tN), !tN && (NN === eN.nextUserInteractionEvent && (eN.nextUserInteractionEvent = null, eN.backToNormal()), eN.config.skipInactive && !eN.nextUserInteractionEvent)) {
                    for (const nN of eN.service.state.context.events)
                      if (!(nN.timestamp <= NN.timestamp) && eN.isUserInteraction(nN)) {
                        nN.delay - NN.delay > eN.config.inactivePeriodThreshold * eN.speedService.state.context.timer.speed && (eN.nextUserInteractionEvent = nN);
                        break
                      } if (eN.nextUserInteractionEvent) {
                      const nN = eN.nextUserInteractionEvent.delay - NN.delay,
                        tN = {
                          speed: Math.min(Math.round(nN / 5e3), eN.config.maxSpeed)
                        };
                      eN.speedService.send({
                        type: "FAST_FORWARD",
                        payload: tN
                      }), eN.emitter.emit(Iu.SkipStart, tN)
                    }
                  }
                }
            }
            return () => {
              nN && nN();
              for (const nN of eN.config.plugins || []) nN.handler && nN.handler(NN, tN, {
                replayer: eN
              });
              eN.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: NN
                }
              });
              const ON = eN.service.state.context.events.length - 1;
              if (!eN.config.liveMode && NN === eN.service.state.context.events[ON]) {
                const nN = () => {
                  ON < eN.service.state.context.events.length - 1 || (eN.backToNormal(), eN.service.send("END"), eN.emitter.emit(Iu.Finish))
                };
                let tN = 50;
                NN.type === yu.IncrementalSnapshot && NN.data.source === Cu.MouseMove && NN.data.positions.length && (tN += Math.max(0, -NN.data.positions[0].timeOffset)), setTimeout(nN, tN)
              }
              eN.emitter.emit(Iu.EventCast, NN)
            }
          })), !(null == nN ? void 0 : nN.liveMode) && NN.length < 2) throw new Error("Replayer need at least 2 events.");
        const tN = {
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
          mouseTail: FH,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, tN, nN), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Iu.Resize, this.handleResize), this.setupDom();
        for (const VN of this.config.plugins || []) VN.getMirror && VN.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Iu.Flush, (() => {
          if (this.usingVirtualDom) {
            const eN = {
              mirror: this.mirror,
              applyCanvas: (NN, nN, eN) => {
                tH({
                  event: NN,
                  mutation: nN,
                  target: eN,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (NN, nN) => {
                NN.source === Cu.StyleSheetRule ? this.applyStyleSheetRule(NN, nN) : NN.source === Cu.StyleDeclaration && this.applyStyleDeclaration(NN, nN)
              },
              afterAppend: (NN, nN) => {
                for (const eN of this.config.plugins || []) eN.onBuild && eN.onBuild(NN, {
                  id: nN,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              gV(this.iframe.contentDocument, this.virtualDom, eN, this.virtualDom.mirror)
            } catch (NN) {
              this.warn(NN)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const NN in this.legacy_missingNodeRetryMap) try {
                const nN = this.legacy_missingNodeRetryMap[NN],
                  tN = iV(nN.node, this.mirror, this.virtualDom.mirror);
                gV(tN, nN.node, eN, this.virtualDom.mirror), nN.node = tN
              } catch (nN) {
                this.warn(nN)
              }
            this.constructedStyleMutations.forEach((NN => {
              this.applyStyleSheetMutation(NN)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((NN => {
              this.applyAdoptedStyleSheet(NN)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [NN, nN] = this.lastMouseDownEvent;
            NN.dispatchEvent(nN)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Iu.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const ON = new MK([], {
          speed: this.config.speed
        });
        this.service = zK({
          events: NN.map((NN => nN && nN.unpackFn ? nN.unpackFn(NN) : NN)).sort(((NN, nN) => NN.timestamp - nN.timestamp)),
          timer: ON,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((NN => {
          this.emitter.emit(Iu.StateChange, {
            player: NN
          })
        })), this.speedService = WK(EK({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: ON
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
            setSpeed: (NN, nN) => {
              "payload" in nN && NN.timer.setSpeed(nN.payload.speed)
            },
            recordSpeed: UK({
              normalSpeed: NN => NN.timer.speed
            }),
            restoreSpeed: NN => {
              NN.timer.setSpeed(NN.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((NN => {
          this.emitter.emit(Iu.StateChange, {
            speed: NN
          })
        })), this.mediaManager = new OH({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const uN = this.service.state.context.events.find((NN => NN.type === yu.Meta)),
          KN = this.service.state.context.events.find((NN => NN.type === yu.FullSnapshot));
        if (uN) {
          const {
            width: NN,
            height: nN
          } = uN.data;
          setTimeout((() => {
            this.emitter.emit(Iu.Resize, {
              width: NN,
              height: nN
            })
          }), 0)
        }
        KN && setTimeout((() => {
          var NN;
          this.firstFullSnapshot || (this.firstFullSnapshot = KN, this.rebuildFullSnapshot(KN), null == (NN = this.iframe.contentWindow) || NN.scrollTo(KN.data.initialOffset))
        }), 1), this.service.state.context.events.find(fH) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(NN, nN) {
        return this.emitter.on(NN, nN), this
      }
      off(NN, nN) {
        return this.emitter.off(NN, nN), this
      }
      setConfig(NN) {
        Object.keys(NN).forEach((nN => {
          NN[nN], this.config[nN] = NN[nN]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof NN.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: NN.speed
          }
        }), "undefined" !== typeof NN.mouseTail && (!1 === NN.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const NN = this.service.state.context.events[0],
          nN = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: NN.timestamp,
          endTime: nN.timestamp,
          totalTime: nN.timestamp - NN.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: NN,
          events: nN
        } = this.service.state.context;
        return NN - nN[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var nN, eN;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: NN
          }
        }), null == (eN = null == (nN = this.iframe.contentDocument) ? void 0 : nN.getElementsByTagName("html")[0]) || eN.classList.remove("rrweb-paused"), this.emitter.emit(Iu.Start)
      }
      pause(NN) {
        var nN, eN;
        void 0 === NN && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof NN && (this.play(NN), this.service.send({
          type: "PAUSE"
        })), null == (eN = null == (nN = this.iframe.contentDocument) ? void 0 : nN.getElementsByTagName("html")[0]) || eN.classList.add("rrweb-paused"), this.emitter.emit(Iu.Pause)
      }
      resume() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(NN), this.emitter.emit(Iu.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Iu.Destroy)
      }
      startLive(NN) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: NN
          }
        })
      }
      addEvent(NN) {
        const nN = this.config.unpackFn ? this.config.unpackFn(NN) : NN;
        fH(nN) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: nN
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
        this.cache = Nt()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(NN) {
          var nN;
          if (!NN.root.isConnected) throw new Error(nt);
          const eN = NN.root.ownerDocument.createElement("iframe");
          for (const [ON, VN] of Object.entries(NN.iframeAttributes || {})) "sandbox" !== ON && eN.setAttribute(ON, VN);
          eN.setAttribute("sandbox", "allow-same-origin"), NN.root.appendChild(eN);
          const tN = eN.contentDocument;
          if (!tN || !eN.contentWindow) throw null == (nN = eN.parentNode) || nN.removeChild(eN), new Error(nt);
          return et.add(tN), eN
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (CK(this.iframe.contentWindow, this.iframe.contentDocument), Tu(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const eN = [],
          tN = new Set,
          ON = (nN, ON) => {
            if ("DIALOG" === nN.nodeName && tN.add(nN), this.collectIframeAndAttachDocument(eN, nN), this.mediaManager.isSupportedMediaElement(nN)) {
              const {
                events: eN
              } = this.service.state.context;
              this.mediaManager.addMediaElements(nN, NN.timestamp - eN[0].timestamp, this.mirror)
            }
            for (const NN of this.config.plugins || []) NN.onBuild && NN.onBuild(nN, {
              id: ON,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Kt(NN.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: ON,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), ON(this.iframe.contentDocument, NN.data.node.id);
        for (const {
            mutationInQueue: KN,
            builtNode: HN
          }
          of eN) this.attachDocumentToIframe(KN, HN), this.newDocumentQueue = this.newDocumentQueue.filter((NN => NN !== KN));
        const {
          documentElement: VN,
          head: uN
        } = this.iframe.contentDocument;
        this.insertStyleRules(VN, uN), tN.forEach((NN => VH(NN))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Iu.FullsnapshotRebuilded, NN), nN || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(NN, nN) {
        var eN;
        const tN = (ON = this.config.blockClass, [`.${ON} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var ON;
        if (this.config.pauseAnimation && tN.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), tN.length)
          if (this.usingVirtualDom) {
            const eN = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(eN, UV(eN, this.virtualDom.unserializedId)), NN.insertBefore(eN, nN), eN.rules.push({
              source: Cu.StyleSheetRule,
              adds: tN.map(((NN, nN) => ({
                rule: NN,
                index: nN
              })))
            })
          } else {
            const ON = document.createElement("style");
            NN.insertBefore(ON, nN);
            for (let NN = 0; NN < tN.length; NN++) null == (eN = ON.sheet) || eN.insertRule(tN[NN], NN)
          }
      }
      attachDocumentToIframe(NN, nN) {
        const eN = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          tN = [],
          ON = new Set,
          VN = (NN, VN) => {
            "DIALOG" === NN.nodeName && ON.add(NN), this.collectIframeAndAttachDocument(tN, NN);
            const uN = eN.getMeta(NN);
            if ((null == uN ? void 0 : uN.type) === Su.Element && "HTML" === (null == uN ? void 0 : uN.tagName.toUpperCase())) {
              const {
                documentElement: NN,
                head: eN
              } = nN.contentDocument;
              this.insertStyleRules(NN, eN)
            }
            if (!this.usingVirtualDom)
              for (const nN of this.config.plugins || []) nN.onBuild && nN.onBuild(NN, {
                id: VN,
                replayer: this
              })
          };
        ut(NN.node, {
          doc: nN.contentDocument,
          mirror: eN,
          hackCss: !0,
          skipChild: !1,
          afterAppend: VN,
          cache: this.cache
        }), VN(nN.contentDocument, NN.node.id);
        for (const {
            mutationInQueue: uN,
            builtNode: KN
          }
          of tN) this.attachDocumentToIframe(uN, KN), this.newDocumentQueue = this.newDocumentQueue.filter((NN => NN !== uN));
        ON.forEach((NN => VH(NN)))
      }
      collectIframeAndAttachDocument(NN, nN) {
        if (Xu(nN, this.mirror)) {
          const eN = this.newDocumentQueue.find((NN => NN.parentId === this.mirror.getId(nN)));
          eN && NN.push({
            mutationInQueue: eN,
            builtNode: nN
          })
        }
      }
      waitForStylesheetLoad() {
        var NN;
        const nN = null == (NN = this.iframe.contentDocument) ? void 0 : NN.head;
        if (nN) {
          const NN = new Set;
          let eN, tN = this.service.state;
          const ON = () => {
            tN = this.service.state
          };
          this.emitter.on(Iu.Start, ON), this.emitter.on(Iu.Pause, ON);
          const VN = () => {
            this.emitter.off(Iu.Start, ON), this.emitter.off(Iu.Pause, ON)
          };
          nN.querySelectorAll('link[rel="stylesheet"]').forEach((nN => {
            nN.sheet || (NN.add(nN), nN.addEventListener("load", (() => {
              NN.delete(nN), 0 === NN.size && -1 !== eN && (tN.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Iu.LoadStylesheetEnd), eN && clearTimeout(eN), VN())
            })))
          })), NN.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Iu.LoadStylesheetStart), eN = setTimeout((() => {
            tN.matches("playing") && this.play(this.getCurrentTime()), eN = -1, VN()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const NN = [];
        for (const nN of this.service.state.context.events)
          if (nN.type === yu.IncrementalSnapshot && nN.data.source === Cu.CanvasMutation) {
            NN.push(this.deserializeAndPreloadCanvasEvents(nN.data, nN));
            ("commands" in nN.data ? nN.data.commands : [nN.data]).forEach((NN => {
              this.preloadImages(NN, nN)
            }))
          } return Promise.all(NN)
      }
      preloadImages(NN, nN) {
        if ("drawImage" === NN.property && "string" === typeof NN.args[0] && !this.imageMap.has(nN)) {
          const NN = document.createElement("canvas"),
            nN = NN.getContext("2d"),
            eN = null == nN ? void 0 : nN.createImageData(NN.width, NN.height);
          null == nN || nN.putImageData(eN, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(NN, nN) {
        if (!this.canvasEventMap.has(nN)) {
          const eN = {
            isUnchanged: !0
          };
          if ("commands" in NN) {
            const tN = await Promise.all(NN.commands.map((async NN => {
              const nN = await Promise.all(NN.args.map(NH(this.imageMap, null, eN)));
              return {
                ...NN,
                args: nN
              }
            })));
            !1 === eN.isUnchanged && this.canvasEventMap.set(nN, {
              ...NN,
              commands: tN
            })
          } else {
            const tN = await Promise.all(NN.args.map(NH(this.imageMap, null, eN)));
            !1 === eN.isUnchanged && this.canvasEventMap.set(nN, {
              ...NN,
              args: tN
            })
          }
        }
      }
      applyIncremental(NN, nN) {
        var eN, tN, ON;
        const {
          data: VN
        } = NN;
        switch (VN.source) {
          case Cu.Mutation:
            try {
              this.applyMutation(VN, nN)
            } catch (uN) {
              this.warn(`Exception in mutation ${uN.message||uN}`, VN)
            }
            break;
          case Cu.Drag:
          case Cu.TouchMove:
          case Cu.MouseMove:
            if (nN) {
              const NN = VN.positions[VN.positions.length - 1];
              this.mousePos = {
                x: NN.x,
                y: NN.y,
                id: NN.id,
                debugData: VN
              }
            } else VN.positions.forEach((eN => {
              const tN = {
                doAction: () => {
                  this.moveAndHover(eN.x, eN.y, eN.id, nN, VN)
                },
                delay: eN.timeOffset + NN.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(tN)
            })), this.timer.addAction({
              doAction() {},
              delay: NN.delay - (null == (eN = VN.positions[0]) ? void 0 : eN.timeOffset)
            });
            break;
          case Cu.MouseInteraction: {
            if (-1 === VN.id) break;
            const NN = new Event(sN(Mu[VN.type])),
              eN = this.mirror.juN(VN.id);
            if (!eN) return this.debugNodeNotFound(VN, VN.id);
            this.emitter.emit(Iu.MouseInteraction, {
              type: VN.type,
              target: eN
            });
            const {
              triggerFocus: tN
            } = this.config;
            switch (VN.type) {
              case Mu.Blur:
                "blur" in eN && eN.blur();
                break;
              case Mu.Focus:
                tN && eN.focus && eN.focus({
                  preventScroll: !0
                });
                break;
              case Mu.Click:
              case Mu.TouchStart:
              case Mu.TouchEnd:
              case Mu.MouseDown:
              case Mu.MouseUp:
                nN ? (VN.type === Mu.TouchStart ? this.touchActive = !0 : VN.type === Mu.TouchEnd && (this.touchActive = !1), VN.type === Mu.MouseDown ? this.lastMouseDownEvent = [eN, NN] : VN.type === Mu.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: VN.x || 0,
                  y: VN.y || 0,
                  id: VN.id,
                  debugData: VN
                }) : (VN.type === Mu.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(VN.x || 0, VN.y || 0, VN.id, nN, VN), VN.type === Mu.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : VN.type === Mu.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : VN.type === Mu.TouchEnd ? this.mouse.classList.remove("touch-active") : eN.dispatchEvent(NN));
                break;
              case Mu.TouchCancel:
                nN ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                eN.dispatchEvent(NN)
            }
            break
          }
          case Cu.Scroll:
            if (-1 === VN.id) break;
            if (this.usingVirtualDom) {
              const NN = this.virtualDom.mirror.juN(VN.id);
              if (!NN) return this.debugNodeNotFound(VN, VN.id);
              NN.scrollData = VN;
              break
            }
            this.applyScroll(VN, nN);
            break;
          case Cu.ViewportResize:
            this.emitter.emit(Iu.Resize, {
              width: VN.width,
              height: VN.height
            });
            break;
          case Cu.Input:
            if (-1 === VN.id) break;
            if (this.usingVirtualDom) {
              const NN = this.virtualDom.mirror.juN(VN.id);
              if (!NN) return this.debugNodeNotFound(VN, VN.id);
              NN.inputData = VN;
              break
            }
            this.applyInput(VN);
            break;
          case Cu.MediaInteraction: {
            const nN = this.usingVirtualDom ? this.virtualDom.mirror.juN(VN.id) : this.mirror.juN(VN.id);
            if (!nN) return this.debugNodeNotFound(VN, VN.id);
            const eN = nN,
              {
                events: tN
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: eN,
              timeOffset: NN.timestamp - tN[0].timestamp,
              mutation: VN
            });
            break
          }
          case Cu.StyleSheetRule:
          case Cu.StyleDeclaration:
            this.usingVirtualDom ? VN.styleId ? this.constructedStyleMutations.push(VN) : VN.id && (null == (tN = this.virtualDom.mirror.juN(VN.id)) || tN.rules.push(VN)) : this.applyStyleSheetMutation(VN);
            break;
          case Cu.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const nN = this.virtualDom.mirror.juN(VN.id);
              if (!nN) return this.debugNodeNotFound(VN, VN.id);
              nN.canvasMutations.push({
                event: NN,
                mutation: VN
              })
            } else {
              const nN = this.mirror.juN(VN.id);
              if (!nN) return this.debugNodeNotFound(VN, VN.id);
              tH({
                event: NN,
                mutation: VN,
                target: nN,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Cu.Font:
            try {
              const NN = new FontFace(VN.family, VN.buffer ? new Uint8Array(JSON.parse(VN.fontSource)) : VN.fontSource, VN.descriptors);
              null == (ON = this.iframe.contentDocument) || ON.fonts.add(NN)
            } catch (uN) {
              this.warn(uN)
            }
            break;
          case Cu.Selection:
            if (nN) {
              this.lastSelectionData = VN;
              break
            }
            this.applySelection(VN);
            break;
          case Cu.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(VN) : this.applyAdoptedStyleSheet(VN)
        }
      }
      applyMutation(NN, nN) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && nN && (this.usingVirtualDom = !0, SV(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const HN in this.legacy_missingNodeRetryMap) try {
            const NN = this.legacy_missingNodeRetryMap[HN],
              nN = IV(NN.node, this.virtualDom, this.mirror);
            nN && (NN.node = nN)
          } catch (KN) {
            this.warn(KN)
          }
        const eN = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        NN.removes = NN.removes.filter((nN => !!eN.juN(nN.id) || (this.warnNodeNotFound(NN, nN.id), !1))), NN.removes.forEach((nN => {
          var tN;
          const ON = eN.juN(nN.id);
          if (!ON) return;
          let VN = eN.juN(nN.parentId);
          if (!VN) return this.warnNodeNotFound(NN, nN.parentId);
          if (nN.isShadow && Ju(VN) && (VN = VN.shadowRoot), eN.removeNodeFromMap(ON), VN) try {
            VN.removeChild(ON), this.usingVirtualDom && "#text" === ON.nodeName && "STYLE" === VN.nodeName && (null == (tN = VN.rules) ? void 0 : tN.length) > 0 && (VN.rules = [])
          } catch (KN) {
            if (!(KN instanceof DOMException)) throw KN;
            this.warn("parent could not remove child in mutation", VN, ON, NN)
          }
        }));
        const tN = {
            ...this.legacy_missingNodeRetryMap
          },
          ON = [],
          VN = NN => {
            var nN, VN;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let uN = eN.juN(NN.parentId);
            if (!uN) return NN.node.type === Su.Document ? this.newDocumentQueue.push(NN) : ON.push(NN);
            NN.node.isShadow && (Ju(uN) || uN.attachShadow({
              mode: "open"
            }), uN = uN.shadowRoot);
            let KN = null,
              HN = null;
            if (NN.previousId && (KN = eN.juN(NN.previousId)), NN.nextId && (HN = eN.juN(NN.nextId)), (NN => {
                let nN = null;
                return NN.nextId && (nN = eN.juN(NN.nextId)), null !== NN.nextId && void 0 !== NN.nextId && -1 !== NN.nextId && !nN
              })(NN)) return ON.push(NN);
            if (NN.node.rootId && !eN.juN(NN.node.rootId)) return;
            const FN = NN.node.rootId ? eN.juN(NN.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Xu(uN, eN)) return void this.attachDocumentToIframe(NN, uN);
            const fN = (NN, nN) => {
                if (!this.usingVirtualDom) {
                  VH(NN);
                  for (const eN of this.config.plugins || []) eN.onBuild && eN.onBuild(NN, {
                    id: nN,
                    replayer: this
                  })
                }
              },
              rN = ut(NN.node, {
                doc: FN,
                mirror: eN,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: fN
              });
            if (-1 === NN.previousId || -1 === NN.nextId) return void(tN[NN.node.id] = {
              node: rN,
              mutation: NN
            });
            const dN = eN.getMeta(uN);
            if (dN && dN.type === Su.Element && NN.node.type === Su.Text) {
              const NN = Array.isArray(uN.childNodes) ? uN.childNodes : Array.from(uN.childNodes);
              if ("textarea" === dN.tagName)
                for (const nN of NN) nN.nodeType === uN.TEXT_NODE && uN.removeChild(nN);
              else if ("style" === dN.tagName && 1 === NN.length)
                for (const nN of NN) nN.nodeType !== uN.TEXT_NODE || eN.hasNode(nN) || (rN.textContent = nN.textContent, uN.removeChild(nN))
            } else if ((null == dN ? void 0 : dN.type) === Su.Document) {
              const eN = uN;
              NN.node.type === Su.DocumentType && (null == (nN = eN.childNodes[0]) ? void 0 : nN.nodeType) === Node.DOCUMENT_TYPE_NODE && eN.removeChild(eN.childNodes[0]), "HTML" === rN.nodeName && eN.documentElement && eN.removeChild(eN.documentElement)
            }
            if (KN && KN.nextSibling && KN.nextSibling.parentNode ? uN.insertBefore(rN, KN.nextSibling) : HN && HN.parentNode ? uN.contains(HN) ? uN.insertBefore(rN, HN) : uN.insertBefore(rN, null) : uN.appendChild(rN), fN(rN, NN.node.id), this.usingVirtualDom && "#text" === rN.nodeName && "STYLE" === uN.nodeName && (null == (VN = uN.rules) ? void 0 : VN.length) > 0 && (uN.rules = []), Xu(rN, this.mirror)) {
              const NN = this.mirror.getId(rN),
                nN = this.newDocumentQueue.find((nN => nN.parentId === NN));
              nN && (this.attachDocumentToIframe(nN, rN), this.newDocumentQueue = this.newDocumentQueue.filter((NN => NN !== nN)))
            }(NN.previousId || NN.nextId) && this.legacy_resolveMissingNode(tN, uN, rN, NN)
          };
        NN.adds.forEach((NN => {
          VN(NN)
        }));
        const uN = Date.now();
        for (; ON.length;) {
          const NN = hu(ON);
          if (ON.length = 0, Date.now() - uN > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", NN);
            break
          }
          for (const nN of NN) {
            eN.juN(nN.value.parentId) ? Ru(nN, (NN => {
              VN(NN)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", nN)
          }
        }
        Object.keys(tN).length && Object.assign(this.legacy_missingNodeRetryMap, tN), Zu(NN.texts).forEach((nN => {
          var tN;
          const ON = eN.juN(nN.id);
          if (!ON) {
            if (NN.removes.find((NN => NN.id === nN.id))) return;
            return this.warnNodeNotFound(NN, nN.id)
          }
          const VN = ON.parentElement;
          if (nN.value && VN && "STYLE" === VN.tagName ? ON.textContent = Ae(nN.value, this.cache) : ON.textContent = nN.value, this.usingVirtualDom) {
            const NN = ON.parentNode;
            (null == (tN = null == NN ? void 0 : NN.rules) ? void 0 : tN.length) > 0 && (NN.rules = [])
          }
        })), NN.attributes.forEach((nN => {
          var tN;
          const ON = eN.juN(nN.id);
          if (!ON) {
            if (NN.removes.find((NN => NN.id === nN.id))) return;
            return this.warnNodeNotFound(NN, nN.id)
          }
          for (const NN in nN.attributes)
            if ("string" === typeof NN) {
              const uN = nN.attributes[NN];
              if (null === uN) ON.removeAttribute(NN), "open" === NN && uH(ON, nN);
              else if ("string" === typeof uN) try {
                if ("_cssText" === NN && ("LINK" === ON.nodeName || "STYLE" === ON.nodeName)) try {
                  const NN = eN.getMeta(ON),
                    tN = ut({
                      ...NN,
                      attributes: {
                        ...NN.attributes,
                        ...nN.attributes
                      }
                    }, {
                      doc: ON.ownerDocument,
                      mirror: eN,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(NN.attributes, nN.attributes);
                  const VN = ON.nextSibling,
                    uN = ON.parentNode;
                  if (tN && uN) {
                    uN.removeChild(ON), uN.insertBefore(tN, VN), eN.replace(nN.id, tN);
                    break
                  }
                } catch (VN) {}
                if ("value" === NN && "TEXTAREA" === ON.nodeName) {
                  const NN = ON;
                  NN.childNodes.forEach((nN => NN.removeChild(nN)));
                  const nN = null == (tN = ON.ownerDocument) ? void 0 : tN.createTextNode(uN);
                  nN && NN.appendChild(nN)
                } else ON.setAttribute(NN, uN);
                "rr_open_mode" === NN && "DIALOG" === ON.nodeName && VH(ON, nN)
              } catch (KN) {
                this.warn("An error occurred may due to the checkout feature.", KN)
              } else if ("style" === NN) {
                const NN = uN,
                  nN = ON;
                for (const eN in NN)
                  if (!1 === NN[eN]) nN.style.removeProperty(eN);
                  else if (NN[eN] instanceof Array) {
                  const tN = NN[eN];
                  nN.style.setProperty(eN, tN[0], tN[1])
                } else {
                  const tN = NN[eN];
                  nN.style.setProperty(eN, tN)
                }
              }
            }
        }))
      }
      applyScroll(NN, nN) {
        var eN, tN;
        const ON = this.mirror.juN(NN.id);
        if (!ON) return this.debugNodeNotFound(NN, NN.id);
        const VN = this.mirror.getMeta(ON);
        if (ON === this.iframe.contentDocument) null == (eN = this.iframe.contentWindow) || eN.scrollTo({
          top: NN.y,
          left: NN.x,
          behavior: nN ? "auto" : "smooth"
        });
        else if ((null == VN ? void 0 : VN.type) === Su.Document) null == (tN = ON.defaultView) || tN.scrollTo({
          top: NN.y,
          left: NN.x,
          behavior: nN ? "auto" : "smooth"
        });
        else try {
          ON.scrollTo({
            top: NN.y,
            left: NN.x,
            behavior: nN ? "auto" : "smooth"
          })
        } catch (uN) {}
      }
      applyInput(NN) {
        const nN = this.mirror.juN(NN.id);
        if (!nN) return this.debugNodeNotFound(NN, NN.id);
        try {
          nN.checked = NN.isChecked, nN.value = NN.text
        } catch (eN) {}
      }
      applySelection(NN) {
        try {
          const nN = new Set,
            eN = NN.bT.map((NN => {
              let {
                start: eN,
                startOffset: tN,
                end: ON,
                endOffset: VN
              } = NN;
              const uN = this.mirror.juN(eN),
                KN = this.mirror.juN(ON);
              if (!uN || !KN) return;
              const HN = new Range;
              HN.setStart(uN, tN), HN.setEnd(KN, VN);
              const FN = uN.ownerDocument,
                fN = null == FN ? void 0 : FN.getSelection();
              return fN && nN.add(fN), {
                range: HN,
                selection: fN
              }
            }));
          nN.forEach((NN => NN.removeAllRanges())), eN.forEach((NN => {
            var nN;
            return NN && (null == (nN = NN.selection) ? void 0 : nN.addRange(NN.range))
          }))
        } catch (nN) {}
      }
      applyStyleSheetMutation(NN) {
        var nN;
        let eN = null;
        NN.styleId ? eN = this.styleMirror.getStyle(NN.styleId) : NN.id && (eN = (null == (nN = this.mirror.juN(NN.id)) ? void 0 : nN.sheet) || null), eN && (NN.source === Cu.StyleSheetRule ? this.applyStyleSheetRule(NN, eN) : NN.source === Cu.StyleDeclaration && this.applyStyleDeclaration(NN, eN))
      }
      applyStyleSheetRule(NN, nN) {
        var eN, tN, ON, VN;
        if (null == (eN = NN.adds) || eN.forEach((NN => {
            let {
              rule: eN,
              index: tN
            } = NN;
            try {
              if (Array.isArray(tN)) {
                const {
                  positions: NN,
                  index: ON
                } = wu(tN), VN = iu(nN.cssRules, NN);
                null == VN || VN.insertRule(eN, ON)
              } else {
                const NN = void 0 === tN ? void 0 : Math.min(tN, nN.cssRules.length);
                null == nN || nN.insertRule(eN, NN)
              }
            } catch (ON) {}
          })), null == (tN = NN.removes) || tN.forEach((NN => {
            let {
              index: eN
            } = NN;
            try {
              if (Array.isArray(eN)) {
                const {
                  positions: NN,
                  index: tN
                } = wu(eN), ON = iu(nN.cssRules, NN);
                null == ON || ON.deleteRule(tN || 0)
              } else null == nN || nN.deleteRule(eN)
            } catch (tN) {}
          })), "string" === typeof NN.replace) try {
          null == (ON = nN.replace) || ON.call(nN, NN.replace)
        } catch (uN) {}
        if ("string" === typeof NN.replaceSync) try {
          null == (VN = nN.replaceSync) || VN.call(nN, NN.replaceSync)
        } catch (uN) {}
      }
      applyStyleDeclaration(NN, nN) {
        if (NN.set) {
          const eN = iu(nN.rules, NN.index);
          (null == eN ? void 0 : eN.style) && eN.style.setProperty(NN.set.property, NN.set.value, NN.set.priority)
        }
        if (NN.remove) {
          const eN = iu(nN.rules, NN.index);
          (null == eN ? void 0 : eN.style) && eN.style.removeProperty(NN.remove.property)
        }
      }
      applyAdoptedStyleSheet(NN) {
        var nN;
        const eN = this.mirror.juN(NN.id);
        if (!eN) return;
        null == (nN = NN.styles) || nN.forEach((NN => {
          var nN;
          let tN = null,
            ON = null;
          if (Ju(eN) ? ON = (null == (nN = eN.ownerDocument) ? void 0 : nN.defaultView) || null : "#document" === eN.nodeName && (ON = eN.defaultView), ON) try {
            tN = new ON.CSSStyleSheet, this.styleMirror.add(tN, NN.styleId), this.applyStyleSheetRule({
              source: Cu.StyleSheetRule,
              adds: NN.rules
            }, tN)
          } catch (VN) {}
        }));
        let tN = 0;
        const ON = (NN, nN) => {
          const eN = nN.map((NN => this.styleMirror.getStyle(NN))).filter((NN => null !== NN));
          Ju(NN) ? NN.shadowRoot.adoptedStyleSheets = eN : "#document" === NN.nodeName && (NN.adoptedStyleSheets = eN), eN.length !== nN.length && tN < 10 && (setTimeout((() => ON(NN, nN)), 0 + 100 * tN), tN++)
        };
        ON(eN, NN.styleIds)
      }
      legacy_resolveMissingNode(NN, nN, eN, tN) {
        const {
          previousId: ON,
          nextId: VN
        } = tN, uN = ON && NN[ON], KN = VN && NN[VN];
        if (uN) {
          const {
            node: tN,
            mutation: ON
          } = uN;
          nN.insertBefore(tN, eN), delete NN[ON.node.id], delete this.legacy_missingNodeRetryMap[ON.node.id], (ON.previousId || ON.nextId) && this.legacy_resolveMissingNode(NN, nN, tN, ON)
        }
        if (KN) {
          const {
            node: tN,
            mutation: ON
          } = KN;
          nN.insertBefore(tN, eN.nextSibling), delete NN[ON.node.id], delete this.legacy_missingNodeRetryMap[ON.node.id], (ON.previousId || ON.nextId) && this.legacy_resolveMissingNode(NN, nN, tN, ON)
        }
      }
      moveAndHover(NN, nN, eN, tN, ON) {
        const VN = this.mirror.juN(eN);
        if (!VN) return this.debugNodeNotFound(ON, eN);
        const uN = gu(VN, this.iframe),
          KN = NN * uN.absoluteScale + uN.x,
          HN = nN * uN.absoluteScale + uN.y;
        this.mouse.style.left = `${KN}px`, this.mouse.style.top = `${HN}px`, tN || this.drawMouseTail({
          x: KN,
          y: HN
        }), this.hoverElements(VN)
      }
      drawMouseTail(NN) {
        if (!this.mouseTail) return;
        const {
          lineCap: nN,
          lineWidth: eN,
          strokeStyle: tN,
          duration: ON
        } = !0 === this.config.mouseTail ? FH : Object.assign({}, FH, this.config.mouseTail), VN = () => {
          if (!this.mouseTail) return;
          const NN = this.mouseTail.getContext("2d");
          NN && this.tailPositions.length && (NN.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), NN.beginPath(), NN.lineWidth = eN, NN.lineCap = nN, NN.strokeStyle = tN, NN.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((nN => NN.lineTo(nN.x, nN.y))), NN.stroke())
        };
        this.tailPositions.push(NN), VN(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((nN => nN !== NN)), VN()
        }), ON / this.speedService.state.context.timer.speed)
      }
      hoverElements(NN) {
        var nN;
        null == (nN = this.lastHoveredRootNode || this.iframe.contentDocument) || nN.querySelectorAll(".\\:hover").forEach((NN => {
          NN.classList.remove(":hover")
        })), this.lastHoveredRootNode = NN.getRootNode();
        let eN = NN;
        for (; eN;) eN.classList && eN.classList.add(":hover"), eN = eN.parentElement
      }
      isUserInteraction(NN) {
        return NN.type === yu.IncrementalSnapshot && (NN.data.source > Cu.Mutation && NN.data.source <= Cu.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Iu.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(NN, nN) {
        this.warn(`Node with id '${nN}' not found. `, NN)
      }
      warnCanvasMutationFailed(NN, nN) {
        this.warn("Has error on canvas update", nN, "canvas mutation:", NN)
      }
      debugNodeNotFound(NN, nN) {
        this.debug(`Node with id '${nN}' not found. `, NN)
      }
      warn() {
        if (this.config.showWarning) {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.config.logger.warn(HH, ...nN)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var NN = arguments.length, nN = new Array(NN), eN = 0; eN < NN; eN++) nN[eN] = arguments[eN];
          this.config.logger.log(HH, ...nN)
        }
      }
    }
    const {
      addCustomEvent: dH
    } = yK, {
      freezePage: LH
    } = yK, {
      takeFullSnapshot: BH
    } = yK
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);