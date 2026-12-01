/*! For license information please see pvr3rl.314.3c1e038d.chunk.js.LICENSE.txt */
export const id = 314;
export const ids = [314];
export const modules = {
  43265: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => TW,
      f: () => LW,
      h: () => qK
    });
    var HF, oF = Object.defineProperty,
      vF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? oF(FF, jF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: pF
      }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
      WF = Object.defineProperty,
      tF = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? WF(FF, jF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: pF
      }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
      KF = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(KF || {});
    const zF = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      CF = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      qF = {},
      gF = {};

    function iF(FF) {
      if (qF[FF]) return qF[FF];
      const jF = globalThis[FF],
        pF = jF.prototype,
        HF = FF in zF ? zF[FF] : void 0,
        oF = Boolean(HF && HF.every((FF => {
          var jF, HF;
          return Boolean(null == (HF = null == (jF = Object.getOwnPropertyDescriptor(pF, FF)) ? void 0 : jF.get) ? void 0 : HF.toString().includes("[native code]"))
        }))),
        vF = FF in CF ? CF[FF] : void 0,
        WF = Boolean(vF && vF.every((FF => {
          var jF;
          return "function" === typeof pF[FF] && (null == (jF = pF[FF]) ? void 0 : jF.toString().includes("[native code]"))
        })));
      if (oF && WF && !globalThis.Zone) return qF[FF] = jF.prototype, jF.prototype;
      try {
        const HF = document.createElement("iframe");
        HF.style.display = "none", document.body.appendChild(HF);
        const oF = HF.contentWindow;
        if (!oF) return jF.prototype;
        const vF = oF[FF].prototype;
        if (!vF) return HF.remove(), pF;
        const WF = navigator.userAgent;
        return WF.includes("Safari") && !WF.includes("Chrome") ? (HF.classList.add("rr-block"), HF.setAttribute("__rrwebUntaintedMutationObserver", ""), gF[FF] = () => HF.remove()) : HF.remove(), qF[FF] = vF
      } catch {
        return pF
      }
    }
    const lF = {};

    function sF(FF, jF, pF) {
      var HF, oF;
      const vF = null == (HF = lF[FF]) ? void 0 : HF[pF];
      if (vF) return vF.call(jF);
      const WF = iF(FF),
        tF = null == (oF = Object.getOwnPropertyDescriptor(WF, pF)) ? void 0 : oF.get;
      return tF ? ((lF[FF] || (lF[FF] = {}))[pF] = tF, tF.call(jF)) : jF[pF]
    }
    const ZF = {};

    function yF(FF, jF, pF) {
      const HF = `${FF}.${String(pF)}`;
      if (ZF[HF]) return ZF[HF].bind(jF);
      const oF = iF(FF)[pF];
      return "function" !== typeof oF ? jF[pF] : (ZF[HF] = oF, oF.bind(jF))
    }
    let JF = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (JF = () => (new Date).getTime());
    const RF = {
      ownerDocument: function(FF) {
        return sF("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return sF("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return sF("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return sF("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return sF("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return sF("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return sF("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return sF("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return sF("Node", FF, "previousSibling")
      },
      contains: function(FF, jF) {
        return yF("Node", FF, "contains")(jF)
      },
      getRootNode: function(FF) {
        return yF("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? sF("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? sF("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, jF) {
        return sF("Element", FF, "querySelector")(jF)
      },
      querySelectorAll: function(FF, jF) {
        return sF("Element", FF, "querySelectorAll")(jF)
      },
      nowTimestamp: JF,
      mutationObserverCtor: function() {
        return [iF("MutationObserver").constructor, gF.MutationObserver ?? (() => {})]
      },
      patch: function(FF, jF, pF) {
        try {
          if (!(jF in FF)) return () => {};
          const HF = FF[jF],
            oF = pF(HF);
          return "function" === typeof oF && (oF.prototype = oF.prototype || {}, Object.defineProperties(oF, {
            __rrweb_original__: {
              enumerable: !1,
              value: HF
            }
          })), FF[jF] = oF, () => {
            FF[jF] = HF
          }
        } catch {
          return () => {}
        }
      }
    };

    function DF(FF) {
      return FF.nodeType === FF.ELEMENT_NODE
    }

    function hF(FF) {
      const jF = FF && "host" in FF && "mode" in FF && RF.host(FF) || null;
      return Boolean(jF && "shadowRoot" in jF && RF.shadowRoot(jF) === FF)
    }

    function bF(FF) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(FF)
    }

    function OF(FF) {
      try {
        const pF = FF.rules || FF.cssRules;
        if (!pF) return null;
        let HF = FF.href;
        !HF && FF.ownerNode && (HF = FF.ownerNode.baseURI);
        const oF = Array.from(pF, (FF => YF(FF, HF))).join("");
        return (jF = oF).includes(" background-clip: text;") && !jF.includes(" -webkit-background-clip: text;") && (jF = jF.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), jF
      } catch (pF) {
        return null
      }
      var jF
    }

    function YF(FF, jF) {
      if (function(FF) {
          return "styleSheet" in FF
        }(FF)) {
        let jF;
        try {
          jF = OF(FF.styleSheet) || function(FF) {
            const {
              cssText: jF
            } = FF;
            if (jF.split('"').length < 3) return jF;
            const pF = ["@import", `url(${JSON.stringify(FF.href)})`];
            return "" === FF.layerName ? pF.push("layer") : FF.layerName && pF.push(`layer(${FF.layerName})`), FF.supportsText && pF.push(`supports(${FF.supportsText})`), FF.media.length && pF.push(FF.media.mediaText), pF.join(" ") + ";"
          }(FF)
        } catch (pF) {
          jF = FF.cssText
        }
        return FF.styleSheet.href ? EF(jF, FF.styleSheet.href) : jF
      } {
        let pF = FF.cssText;
        return function(FF) {
          return "selectorText" in FF
        }(FF) && FF.selectorText.includes(":") && (pF = function(FF) {
          const jF = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return FF.replace(jF, "$1\\$2")
        }(pF)), jF ? EF(pF, jF) : pF
      }
    }
    class XF {
      constructor() {
        tF(this, "idNodeMap", new Map), tF(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var jF;
        if (!FF) return -1;
        return (null == (jF = this.getMeta(FF)) ? void 0 : jF.id) ?? -1
      }
      woF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const jF = this.getId(FF);
        this.idNodeMap.delete(jF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, jF) {
        const pF = jF.id;
        this.idNodeMap.set(pF, FF), this.nodeMetaMap.set(FF, jF)
      }
      replace(FF, jF) {
        const pF = this.woF(FF);
        if (pF) {
          const FF = this.nodeMetaMap.get(pF);
          FF && this.nodeMetaMap.set(jF, FF)
        }
        this.idNodeMap.set(FF, jF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function QF() {
      return new XF
    }

    function mF(FF) {
      let {
        element: jF,
        maskInputOptions: pF,
        tagName: HF,
        type: oF,
        value: vF,
        maskInputFn: WF
      } = FF, tF = vF || "";
      const KF = oF && IF(oF);
      return (pF[HF.toLowerCase()] || KF && pF[KF]) && (tF = WF ? WF(tF, jF) : "*".repeat(tF.length)), tF
    }

    function IF(FF) {
      return FF.toLowerCase()
    }
    const MF = "__rrweb_original__";

    function TF(FF) {
      const jF = FF.type;
      return FF.hasAttribute("data-rr-is-password") ? "password" : jF ? IF(jF) : null
    }

    function LF(FF, jF) {
      let pF;
      try {
        pF = new URL(FF, jF ?? window.location.href)
      } catch (oF) {
        return null
      }
      const HF = pF.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == HF ? void 0 : HF[1]) ?? null
    }
    const xF = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      fF = /^(?:[a-z+]+:)?\/\//i,
      aF = /^www\..*/i,
      VF = /^(data:)([^,]*),(.*)/i;

    function EF(FF, jF) {
      return (FF || "").replace(xF, ((FF, pF, HF, oF, vF, WF) => {
        const tF = HF || vF || WF,
          KF = pF || oF || "";
        if (!tF) return FF;
        if (fF.test(tF) || aF.test(tF)) return `url(${KF}${tF}${KF})`;
        if (VF.test(tF)) return `url(${KF}${tF}${KF})`;
        if ("/" === tF[0]) return `url(${KF}${function(FF){let jF="";return jF=FF.indexOf("//")>-1?FF.split("/").slice(0,3).join("/"):FF.split("/")[0],jF=jF.split("?")[0],jF}(jF)+tF}${KF})`;
        const zF = tF.split("#")[0],
          CF = tF.substring(zF.length),
          qF = jF.split("#")[0].split("/"),
          gF = zF.split("/");
        qF.pop();
        for (const jF of gF) "." !== jF && (".." === jF ? qF.pop() : qF.push(jF));
        return `url(${KF}${qF.join("/")}${CF}${KF})`
      }))
    }
    const dF = "(?:/\\*[^*]*\\*/)|[\\s;]",
      nF = new RegExp(`${dF}|\\b(0)px?`, "g"),
      BF = new RegExp(dF, "g");

    function AF(FF) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? FF.replace(BF, "") : FF.replace(nF, "$1")
    }

    function UF(FF, jF) {
      return function(FF, jF) {
        let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const HF = Array.from(jF.childNodes),
          oF = [];
        let vF = 0;
        if (HF.length > 1 && FF && "string" === typeof FF) {
          let jF = AF(FF, pF);
          const WF = jF.length / FF.length;
          for (let tF = 1; tF < HF.length; tF++)
            if (HF[tF].textContent && "string" === typeof HF[tF].textContent) {
              const KF = AF(HF[tF].textContent, pF),
                zF = 100;
              let CF = 3;
              for (; CF < KF.length && (KF[CF].match(/[a-zA-Z0-9]/) || -1 !== KF.indexOf(KF.substring(0, CF), 1)); CF++);
              for (; CF < KF.length; CF++) {
                let qF = KF.substring(0, CF),
                  gF = jF.split(qF),
                  iF = -1;
                if (2 === gF.length) iF = gF[0].length;
                else if (gF.length > 2 && "" === gF[0] && "" !== HF[tF - 1].textContent) iF = jF.indexOf(qF, 1);
                else if (1 === gF.length) {
                  if (qF = qF.substring(0, qF.length - 1), gF = jF.split(qF), gF.length <= 1) return oF.push(FF), oF;
                  CF = zF + 1
                } else CF === KF.length - 1 && (iF = jF.indexOf(qF));
                if (gF.length >= 2 && CF > zF) {
                  const FF = HF[tF - 1].textContent;
                  if (FF && "string" === typeof FF) {
                    const pF = AF(FF).length;
                    iF = jF.indexOf(qF, pF)
                  } - 1 === iF && (iF = gF[0].length)
                }
                if (-1 !== iF) {
                  let tF = Math.floor(iF / WF);
                  for (; tF > 0 && tF < FF.length;) {
                    if (vF += 1, vF > 50 * HF.length) return oF.push(FF), oF;
                    const KF = AF(FF.substring(0, tF), pF);
                    if (KF.length === iF) {
                      oF.push(FF.substring(0, tF)), FF = FF.substring(tF), jF = jF.substring(iF);
                      break
                    }
                    KF.length < iF ? tF += Math.max(1, Math.floor((iF - KF.length) / WF)) : tF -= Math.max(1, Math.floor((KF.length - iF) * WF))
                  }
                  break
                }
              }
            }
        }
        return oF.push(FF), oF
      }(FF, jF).join("/* rr_split */")
    }
    let eF = 1;
    const GF = new RegExp("[^a-z0-9-_:]");

    function SF() {
      return eF++
    }
    let wF, cF;
    const uF = /^[^ \t\n\r\u000c]+/,
      rF = /^[, \t\n\r\u000c]+/;
    const kF = new WeakMap;

    function PF(FF, jF) {
      return jF && "" !== jF.trim() ? Fj(FF, jF) : jF
    }

    function NF(FF) {
      return Boolean("svg" === FF.tagName || FF.ownerSVGElement)
    }

    function Fj(FF, jF) {
      let pF = kF.get(FF);
      if (pF || (pF = FF.createElement("a"), kF.set(FF, pF)), jF) {
        if (jF.startsWith("blob:") || jF.startsWith("data:")) return jF
      } else jF = "";
      return pF.setAttribute("href", jF), pF.href
    }

    function jj(FF, jF, pF, HF) {
      return HF ? "src" === pF || "href" === pF && ("use" !== jF || "#" !== HF[0]) || "xlink:href" === pF && "#" !== HF[0] || "background" === pF && ["table", "td", "th"].includes(jF) ? PF(FF, HF) : "srcset" === pF ? function(FF, jF) {
        if ("" === jF.trim()) return jF;
        let pF = 0;

        function HF(FF) {
          let HF;
          const oF = FF.exec(jF.substring(pF));
          return oF ? (HF = oF[0], pF += HF.length, HF) : ""
        }
        const oF = [];
        for (; HF(rF), !(pF >= jF.length);) {
          let vF = HF(uF);
          if ("," === vF.slice(-1)) vF = PF(FF, vF.substring(0, vF.length - 1)), oF.push(vF);
          else {
            let HF = "";
            vF = PF(FF, vF);
            let WF = !1;
            for (;;) {
              const FF = jF.charAt(pF);
              if ("" === FF) {
                oF.push((vF + HF).trim());
                break
              }
              if (WF) ")" === FF && (WF = !1);
              else {
                if ("," === FF) {
                  pF += 1, oF.push((vF + HF).trim());
                  break
                }
                "(" === FF && (WF = !0)
              }
              HF += FF, pF += 1
            }
          }
        }
        return oF.join(", ")
      }(FF, HF) : "style" === pF ? EF(HF, Fj(FF)) : "object" === jF && "data" === pF ? PF(FF, HF) : HF : HF
    }

    function pj(FF, jF, pF) {
      return ["video", "audio"].includes(FF) && "autoplay" === IF(jF)
    }

    function Hj(FF, jF, pF) {
      if (!FF) return !1;
      if (FF.nodeType !== FF.ELEMENT_NODE) return !!pF && Hj(RF.parentNode(FF), jF, pF);
      for (let HF = FF.classList.length; HF--;) {
        const pF = FF.classList[HF];
        if (jF.test(pF)) return !0
      }
      return !!pF && Hj(RF.parentNode(FF), jF, pF)
    }

    function oj(FF, jF, pF, HF) {
      let oF;
      if (DF(FF)) {
        if (oF = FF, !RF.childNodes(oF).length) return !1
      } else {
        if (null === RF.parentElement(FF)) return !1;
        oF = RF.parentElement(FF)
      }
      try {
        if ("string" === typeof jF) {
          if (HF) {
            if (oF.closest(`.${jF}`)) return !0
          } else if (oF.classList.contains(jF)) return !0
        } else if (Hj(oF, jF, HF)) return !0;
        if (pF)
          if (HF) {
            if (oF.closest(pF)) return !0
          } else if (oF.matches(pF)) return !0
      } catch (vF) {}
      return !1
    }

    function vj(FF, jF) {
      const {
        doc: pF,
        mirror: HF,
        blockClass: oF,
        blockSelector: vF,
        needsMask: WF,
        inlineStylesheet: tF,
        maskInputOptions: zF = {},
        maskTextFn: CF,
        maskInputFn: qF,
        dataURLOptions: gF = {},
        inlineImages: iF,
        recordCanvas: lF,
        keepIframeSrcFn: sF,
        newlyAddedElement: ZF = !1,
        cssCaptured: yF = !1
      } = jF, JF = function(FF, jF) {
        if (!jF.hasNode(FF)) return;
        const pF = jF.getId(FF);
        return 1 === pF ? void 0 : pF
      }(pF, HF);
      switch (FF.nodeType) {
        case FF.DOCUMENT_NODE:
          return "CSS1Compat" !== FF.compatMode ? {
            type: KF.Document,
            childNodes: [],
            compatMode: FF.compatMode
          } : {
            type: KF.Document,
            childNodes: []
          };
        case FF.DOCUMENT_TYPE_NODE:
          return {
            type: KF.DocumentType, name: FF.name, publicId: FF.publicId, systemId: FF.systemId, rootId: JF
          };
        case FF.ELEMENT_NODE:
          return function(FF, jF) {
            const {
              doc: pF,
              blockClass: HF,
              blockSelector: oF,
              inlineStylesheet: vF,
              maskInputOptions: WF = {},
              maskInputFn: tF,
              dataURLOptions: zF = {},
              inlineImages: CF,
              recordCanvas: qF,
              keepIframeSrcFn: gF,
              newlyAddedElement: iF = !1,
              rootId: lF
            } = jF, sF = function(FF, jF, pF) {
              try {
                if ("string" === typeof jF) {
                  if (FF.classList.contains(jF)) return !0
                } else
                  for (let pF = FF.classList.length; pF--;) {
                    const HF = FF.classList[pF];
                    if (jF.test(HF)) return !0
                  }
                if (pF) return FF.matches(pF)
              } catch (HF) {}
              return !1
            }(FF, HF, oF), ZF = function(FF) {
              if (FF instanceof HTMLFormElement) return "form";
              const jF = IF(FF.tagName);
              return GF.test(jF) ? "div" : jF
            }(FF);
            let yF = {};
            const JF = FF.attributes.length;
            for (let KF = 0; KF < JF; KF++) {
              const jF = FF.attributes[KF];
              pj(ZF, jF.name, jF.value) || (yF[jF.name] = jj(pF, ZF, IF(jF.name), jF.value))
            }
            if ("link" === ZF && vF) {
              const jF = Array.from(pF.styleSheets).find((jF => jF.href === FF.href));
              let HF = null;
              jF && (HF = OF(jF)), HF && (delete yF.rel, delete yF.href, yF._cssText = HF)
            }
            if ("style" === ZF && FF.sheet) {
              let jF = OF(FF.sheet);
              jF && (FF.childNodes.length > 1 && (jF = UF(jF, FF)), yF._cssText = jF)
            }
            if (["input", "textarea", "select"].includes(ZF)) {
              const jF = FF.value,
                pF = FF.checked;
              "radio" !== yF.type && "checkbox" !== yF.type && "submit" !== yF.type && "button" !== yF.type && jF ? yF.value = mF({
                element: FF,
                type: TF(FF),
                tagName: ZF,
                value: jF,
                maskInputOptions: WF,
                maskInputFn: tF
              }) : pF && (yF.checked = pF)
            }
            "option" === ZF && (FF.selected && !WF.select ? yF.selected = !0 : delete yF.selected);
            "dialog" === ZF && FF.open && (yF.rr_open_mode = FF.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === ZF && qF)
              if ("2d" === FF.__context)(function(FF) {
                const jF = FF.getContext("2d");
                if (!jF) return !0;
                for (let pF = 0; pF < FF.width; pF += 50)
                  for (let HF = 0; HF < FF.height; HF += 50) {
                    const oF = jF.getImageData,
                      vF = MF in oF ? oF[MF] : oF;
                    if (new Uint32Array(vF.call(jF, pF, HF, Math.min(50, FF.width - pF), Math.min(50, FF.height - HF)).data.buffer).some((FF => 0 !== FF))) return !1
                  }
                return !0
              })(FF) || (yF.rr_dataURL = FF.toDataURL(zF.type, zF.quality));
              else if (!("__context" in FF)) {
              const jF = FF.toDataURL(zF.type, zF.quality),
                HF = pF.createElement("canvas");
              HF.width = FF.width, HF.height = FF.height;
              jF !== HF.toDataURL(zF.type, zF.quality) && (yF.rr_dataURL = jF)
            }
            if ("img" === ZF && CF) {
              wF || (wF = pF.createElement("canvas"), cF = wF.getContext("2d"));
              const jF = FF,
                HF = jF.currentSrc || jF.getAttribute("src") || "<unknown-src>",
                oF = jF.crossOrigin,
                vF = () => {
                  jF.removeEventListener("load", vF);
                  try {
                    wF.width = jF.naturalWidth, wF.height = jF.naturalHeight, cF.drawImage(jF, 0, 0), yF.rr_dataURL = wF.toDataURL(zF.type, zF.quality)
                  } catch (FF) {
                    if ("anonymous" !== jF.crossOrigin) return jF.crossOrigin = "anonymous", void(jF.complete && 0 !== jF.naturalWidth ? vF() : jF.addEventListener("load", vF));
                    console.warn(`Cannot inline img src=${HF}! Error: ${FF}`)
                  }
                  "anonymous" === jF.crossOrigin && (oF ? yF.crossOrigin = oF : jF.removeAttribute("crossorigin"))
                };
              jF.complete && 0 !== jF.naturalWidth ? vF() : jF.addEventListener("load", vF)
            }
            if (["audio", "video"].includes(ZF)) {
              const jF = yF;
              jF.rr_mediaState = FF.paused ? "paused" : "played", jF.rr_mediaCurrentTime = FF.currentTime, jF.rr_mediaPlaybackRate = FF.playbackRate, jF.rr_mediaMuted = FF.muted, jF.rr_mediaLoop = FF.loop, jF.rr_mediaVolume = FF.volume
            }
            iF || (FF.scrollLeft && (yF.rr_scrollLeft = FF.scrollLeft), FF.scrollTop && (yF.rr_scrollTop = FF.scrollTop));
            if (sF) {
              const {
                width: jF,
                height: pF
              } = FF.getBoundingClientRect();
              yF = {
                class: yF.class,
                rr_width: `${jF}px`,
                rr_height: `${pF}px`
              }
            }
            "iframe" !== ZF || gF(yF.src) || (FF.contentDocument || (yF.rr_src = yF.src), delete yF.src);
            let RF;
            try {
              customElements.get(ZF) && (RF = !0)
            } catch (DF) {}
            return {
              type: KF.Element,
              tagName: ZF,
              attributes: yF,
              childNodes: [],
              isSVG: NF(FF) || void 0,
              needBlock: sF,
              rootId: lF,
              isCustom: RF
            }
          }(FF, {
            doc: pF,
            blockClass: oF,
            blockSelector: vF,
            inlineStylesheet: tF,
            maskInputOptions: zF,
            maskInputFn: qF,
            dataURLOptions: gF,
            inlineImages: iF,
            recordCanvas: lF,
            keepIframeSrcFn: sF,
            newlyAddedElement: ZF,
            rootId: JF
          });
        case FF.TEXT_NODE:
          return function(FF, jF) {
            const {
              needsMask: pF,
              maskTextFn: HF,
              rootId: oF,
              cssCaptured: vF
            } = jF, WF = RF.parentNode(FF), tF = WF && WF.tagName;
            let zF = "";
            const CF = "STYLE" === tF || void 0,
              qF = "SCRIPT" === tF || void 0;
            qF ? zF = "SCRIPT_PLACEHOLDER" : vF || (zF = RF.textContent(FF), CF && zF && (zF = EF(zF, Fj(jF.doc))));
            !CF && !qF && zF && pF && (zF = HF ? HF(zF, RF.parentElement(FF)) : zF.replace(/[\S]/g, "*"));
            return {
              type: KF.Text,
              textContent: zF || "",
              rootId: oF
            }
          }(FF, {
            doc: pF,
            needsMask: WF,
            maskTextFn: CF,
            rootId: JF,
            cssCaptured: yF
          });
        case FF.CDATA_SECTION_NODE:
          return {
            type: KF.CDATA, textContent: "", rootId: JF
          };
        case FF.COMMENT_NODE:
          return {
            type: KF.Comment, textContent: RF.textContent(FF) || "", rootId: JF
          };
        default:
          return !1
      }
    }

    function Wj(FF) {
      return void 0 === FF || null === FF ? "" : FF.toLowerCase()
    }

    function tj(FF) {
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

    function Kj(FF, jF) {
      const {
        doc: pF,
        mirror: HF,
        blockClass: oF,
        blockSelector: vF,
        maskTextClass: WF,
        maskTextSelector: tF,
        skipChild: zF = !1,
        inlineStylesheet: CF = !0,
        maskInputOptions: qF = {},
        maskTextFn: gF,
        maskInputFn: iF,
        slimDOMOptions: lF,
        dataURLOptions: sF = {},
        inlineImages: ZF = !1,
        recordCanvas: yF = !1,
        onSerialize: JF,
        onIframeLoad: OF,
        iframeLoadTimeout: YF = 5e3,
        onStylesheetLoad: XF,
        stylesheetLoadTimeout: QF = 5e3,
        keepIframeSrcFn: mF = () => !1,
        newlyAddedElement: IF = !1,
        cssCaptured: MF = !1
      } = jF;
      let {
        needsMask: TF
      } = jF, {
        preserveWhiteSpace: xF = !0
      } = jF;
      if (!TF) {
        TF = oj(FF, WF, tF, void 0 === TF)
      }
      const fF = vj(FF, {
        doc: pF,
        mirror: HF,
        blockClass: oF,
        blockSelector: vF,
        needsMask: TF,
        inlineStylesheet: CF,
        maskInputOptions: qF,
        maskTextFn: gF,
        maskInputFn: iF,
        dataURLOptions: sF,
        inlineImages: ZF,
        recordCanvas: yF,
        keepIframeSrcFn: mF,
        newlyAddedElement: IF,
        cssCaptured: MF
      });
      if (!fF) return console.warn(FF, "not serialized"), null;
      let aF;
      aF = HF.hasNode(FF) ? HF.getId(FF) : function(FF, jF) {
        if (jF.comment && FF.type === KF.Comment) return !0;
        if (FF.type === KF.Element) {
          if (jF.script && ("script" === FF.tagName || "link" === FF.tagName && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === FF.tagName && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === LF(FF.attributes.href))) return !0;
          if (jF.headFavicon && ("link" === FF.tagName && "shortcut icon" === FF.attributes.rel || "meta" === FF.tagName && (Wj(FF.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === Wj(FF.attributes.name) || "icon" === Wj(FF.attributes.rel) || "apple-touch-icon" === Wj(FF.attributes.rel) || "shortcut icon" === Wj(FF.attributes.rel)))) return !0;
          if ("meta" === FF.tagName) {
            if (jF.headMetaDescKeywords && Wj(FF.attributes.name).match(/^description|keywords$/)) return !0;
            if (jF.headMetaSocial && (Wj(FF.attributes.property).match(/^(og|twitter|fb):/) || Wj(FF.attributes.name).match(/^(og|twitter):/) || "pinterest" === Wj(FF.attributes.name))) return !0;
            if (jF.headMetaRobots && ("robots" === Wj(FF.attributes.name) || "googlebot" === Wj(FF.attributes.name) || "bingbot" === Wj(FF.attributes.name))) return !0;
            if (jF.headMetaHttpEquiv && void 0 !== FF.attributes["http-equiv"]) return !0;
            if (jF.headMetaAuthorship && ("author" === Wj(FF.attributes.name) || "generator" === Wj(FF.attributes.name) || "framework" === Wj(FF.attributes.name) || "publisher" === Wj(FF.attributes.name) || "progid" === Wj(FF.attributes.name) || Wj(FF.attributes.property).match(/^article:/) || Wj(FF.attributes.property).match(/^product:/))) return !0;
            if (jF.headMetaVerification && ("google-site-verification" === Wj(FF.attributes.name) || "yandex-verification" === Wj(FF.attributes.name) || "csrf-token" === Wj(FF.attributes.name) || "p:domain_verify" === Wj(FF.attributes.name) || "verify-v1" === Wj(FF.attributes.name) || "verification" === Wj(FF.attributes.name) || "shopify-checkout-api-token" === Wj(FF.attributes.name))) return !0
          }
        }
        return !1
      }(fF, lF) || !xF && fF.type === KF.Text && !fF.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : SF();
      const VF = Object.assign(fF, {
        id: aF
      });
      if (HF.add(FF, VF), -2 === aF) return null;
      JF && JF(FF);
      let EF = !zF;
      if (VF.type === KF.Element) {
        EF = EF && !VF.needBlock, delete VF.needBlock;
        const jF = RF.shadowRoot(FF);
        jF && bF(jF) && (VF.isShadowHost = !0)
      }
      if ((VF.type === KF.Document || VF.type === KF.Element) && EF) {
        lF.headWhitespace && VF.type === KF.Element && "head" === VF.tagName && (xF = !1);
        const jF = {
          doc: pF,
          mirror: HF,
          blockClass: oF,
          blockSelector: vF,
          needsMask: TF,
          maskTextClass: WF,
          maskTextSelector: tF,
          skipChild: zF,
          inlineStylesheet: CF,
          maskInputOptions: qF,
          maskTextFn: gF,
          maskInputFn: iF,
          slimDOMOptions: lF,
          dataURLOptions: sF,
          inlineImages: ZF,
          recordCanvas: yF,
          preserveWhiteSpace: xF,
          onSerialize: JF,
          onIframeLoad: OF,
          iframeLoadTimeout: YF,
          onStylesheetLoad: XF,
          stylesheetLoadTimeout: QF,
          keepIframeSrcFn: mF,
          cssCaptured: !1
        };
        if (VF.type === KF.Element && "textarea" === VF.tagName && void 0 !== VF.attributes.value);
        else {
          VF.type === KF.Element && void 0 !== VF.attributes._cssText && "string" === typeof VF.attributes._cssText && (jF.cssCaptured = !0);
          for (const pF of Array.from(RF.childNodes(FF))) {
            const FF = Kj(pF, jF);
            FF && VF.childNodes.push(FF)
          }
        }
        let hF = null;
        if (DF(FF) && (hF = RF.shadowRoot(FF)))
          for (const FF of Array.from(RF.childNodes(hF))) {
            const pF = Kj(FF, jF);
            pF && (bF(hF) && (pF.isShadow = !0), VF.childNodes.push(pF))
          }
      }
      const dF = RF.parentNode(FF);
      return dF && hF(dF) && bF(dF) && (VF.isShadow = !0), VF.type === KF.Element && "iframe" === VF.tagName && function(FF, jF, pF) {
        const HF = FF.contentWindow;
        if (!HF) return;
        let oF, vF = !1;
        try {
          oF = HF.document.readyState
        } catch (tF) {
          return
        }
        if ("complete" !== oF) {
          const HF = setTimeout((() => {
            vF || (jF(), vF = !0)
          }), pF);
          return void FF.addEventListener("load", (() => {
            clearTimeout(HF), vF = !0, jF()
          }))
        }
        const WF = "about:blank";
        if (HF.location.href !== WF || FF.src === WF || "" === FF.src) return setTimeout(jF, 0), FF.addEventListener("load", jF);
        FF.addEventListener("load", jF)
      }(FF, (() => {
        const jF = FF.contentDocument;
        if (jF && OF) {
          const pF = Kj(jF, {
            doc: jF,
            mirror: HF,
            blockClass: oF,
            blockSelector: vF,
            needsMask: TF,
            maskTextClass: WF,
            maskTextSelector: tF,
            skipChild: !1,
            inlineStylesheet: CF,
            maskInputOptions: qF,
            maskTextFn: gF,
            maskInputFn: iF,
            slimDOMOptions: lF,
            dataURLOptions: sF,
            inlineImages: ZF,
            recordCanvas: yF,
            preserveWhiteSpace: xF,
            onSerialize: JF,
            onIframeLoad: OF,
            iframeLoadTimeout: YF,
            onStylesheetLoad: XF,
            stylesheetLoadTimeout: QF,
            keepIframeSrcFn: mF
          });
          pF && OF(FF, pF)
        }
      }), YF), VF.type === KF.Element && "link" === VF.tagName && "string" === typeof VF.attributes.rel && ("stylesheet" === VF.attributes.rel || "preload" === VF.attributes.rel && "string" === typeof VF.attributes.href && "css" === LF(VF.attributes.href)) && function(FF, jF, pF) {
        let HF, oF = !1;
        try {
          HF = FF.sheet
        } catch (WF) {
          return
        }
        if (HF) return;
        const vF = setTimeout((() => {
          oF || (jF(), oF = !0)
        }), pF);
        FF.addEventListener("load", (() => {
          clearTimeout(vF), oF = !0, jF()
        }))
      }(FF, (() => {
        if (XF) {
          const jF = Kj(FF, {
            doc: pF,
            mirror: HF,
            blockClass: oF,
            blockSelector: vF,
            needsMask: TF,
            maskTextClass: WF,
            maskTextSelector: tF,
            skipChild: !1,
            inlineStylesheet: CF,
            maskInputOptions: qF,
            maskTextFn: gF,
            maskInputFn: iF,
            slimDOMOptions: lF,
            dataURLOptions: sF,
            inlineImages: ZF,
            recordCanvas: yF,
            preserveWhiteSpace: xF,
            onSerialize: JF,
            onIframeLoad: OF,
            iframeLoadTimeout: YF,
            onStylesheetLoad: XF,
            stylesheetLoadTimeout: QF,
            keepIframeSrcFn: mF
          });
          jF && XF(FF, jF)
        }
      }), QF), VF
    }
    const zj = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      Cj = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(FF) {
            FF.params.match(zj) && (FF.params = FF.params.replace(zj, "$1-$2"))
          }
        })
      },
      qj = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const FF = [];
          return {
            Rule: function(jF) {
              -1 === FF.indexOf(jF) && (FF.push(jF), jF.selectors.forEach((function(FF) {
                FF.includes(":hover") && (jF.selector += ",\n" + FF.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function gj(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function ij(FF) {
      if (FF.__esModule) return FF;
      var jF = FF.default;
      if ("function" == typeof jF) {
        var pF = function FF() {
          return this instanceof FF ? Reflect.construct(jF, arguments, this.constructor) : jF.apply(this, arguments)
        };
        pF.prototype = jF.prototype
      } else pF = {};
      return Object.defineProperty(pF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(jF) {
        var HF = Object.getOwnPropertyDescriptor(FF, jF);
        Object.defineProperty(pF, jF, HF.get ? HF : {
          enumerable: !0,
          get: function() {
            return FF[jF]
          }
        })
      })), pF
    }
    var lj, sj = {
      exports: {}
    };

    function Zj() {
      if (lj) return sj.exports;
      lj = 1;
      var FF = String,
        jF = function() {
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
      return sj.exports = jF(), sj.exports.createColors = jF, sj.exports
    }
    const yj = ij(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Jj, Rj;

    function Dj() {
      if (Rj) return Jj;
      Rj = 1;
      let FF = Zj(),
        jF = yj;
      class pF extends Error {
        constructor(FF, jF, HF, oF, vF, WF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, vF && (this.file = vF), oF && (this.source = oF), WF && (this.plugin = WF), "undefined" !== typeof jF && "undefined" !== typeof HF && ("number" === typeof jF ? (this.line = jF, this.column = HF) : (this.line = jF.line, this.column = jF.column, this.endLine = HF.line, this.endColumn = HF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, pF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(pF) {
          if (!this.source) return "";
          let HF = this.source;
          null == pF && (pF = FF.isColorSupported), jF && pF && (HF = jF(HF));
          let oF, vF, WF = HF.split(/\r?\n/),
            tF = Math.max(this.line - 3, 0),
            KF = Math.min(this.line + 2, WF.length),
            zF = String(KF).length;
          if (pF) {
            let {
              bold: jF,
              gray: pF,
              red: HF
            } = FF.createColors(!0);
            oF = FF => jF(HF(FF)), vF = FF => pF(FF)
          } else oF = vF = FF => FF;
          return WF.slice(tF, KF).map(((FF, jF) => {
            let pF = tF + 1 + jF,
              HF = " " + (" " + pF).slice(-zF) + " | ";
            if (pF === this.line) {
              let jF = vF(HF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return oF(">") + vF(HF) + FF + "\n " + jF + oF("^")
            }
            return " " + vF(HF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return Jj = pF, pF.default = pF, Jj
    }
    var hj, bj, Oj, Yj, Xj, Qj, mj, Ij, Mj, Tj, Lj, xj, fj, aj, Vj, Ej, dj, nj, Bj, Aj, Uj, ej, Gj, Sj, wj, cj, uj, rj, kj, Pj, Nj, Fp, jp, pp, Hp, op, vp, Wp, tp, Kp, zp, Cp, qp, gp, ip, lp, sp, Zp, yp, Jp, Rp, Dp, hp, bp = {};

    function Op() {
      return hj || (hj = 1, bp.isClean = Symbol("isClean"), bp.my = Symbol("my")), bp
    }

    function Yp() {
      if (Oj) return bj;
      Oj = 1;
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
      class jF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, jF) {
          let pF = "@" + FF.name,
            HF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? pF += FF.raws.afterName : HF && (pF += " "), FF.nodes) this.block(FF, pF + HF);
          else {
            let oF = (FF.raws.between || "") + (jF ? ";" : "");
            this.builder(pF + HF + oF, FF)
          }
        }
        beforeAfter(FF, jF) {
          let pF;
          pF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === jF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let HF = FF.parent,
            oF = 0;
          for (; HF && "root" !== HF.type;) oF += 1, HF = HF.parent;
          if (pF.includes("\n")) {
            let jF = this.raw(FF, null, "indent");
            if (jF.length)
              for (let FF = 0; FF < oF; FF++) pF += jF
          }
          return pF
        }
        block(FF, jF) {
          let pF, HF = this.raw(FF, "between", "beforeOpen");
          this.builder(jF + HF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), pF = this.raw(FF, "after")) : pF = this.raw(FF, "after", "emptyBody"), pF && this.builder(pF), this.builder("}", FF, "end")
        }
        body(FF) {
          let jF = FF.nodes.length - 1;
          for (; jF > 0 && "comment" === FF.nodes[jF].type;) jF -= 1;
          let pF = this.raw(FF, "semicolon");
          for (let HF = 0; HF < FF.nodes.length; HF++) {
            let oF = FF.nodes[HF],
              vF = this.raw(oF, "before");
            vF && this.builder(vF), this.stringify(oF, jF !== HF || pF)
          }
        }
        comment(FF) {
          let jF = this.raw(FF, "left", "commentLeft"),
            pF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + jF + FF.text + pF + "*/", FF)
        }
        decl(FF, jF) {
          let pF = this.raw(FF, "between", "colon"),
            HF = FF.prop + pF + this.rawValue(FF, "value");
          FF.important && (HF += FF.raws.important || " !important"), jF && (HF += ";"), this.builder(HF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(jF, pF, HF) {
          let oF;
          if (HF || (HF = pF), pF && (oF = jF.raws[pF], "undefined" !== typeof oF)) return oF;
          let vF = jF.parent;
          if ("before" === HF) {
            if (!vF || "root" === vF.type && vF.first === jF) return "";
            if (vF && "document" === vF.type) return ""
          }
          if (!vF) return FF[HF];
          let WF = jF.root();
          if (WF.rawCache || (WF.rawCache = {}), "undefined" !== typeof WF.rawCache[HF]) return WF.rawCache[HF];
          if ("before" === HF || "after" === HF) return this.beforeAfter(jF, HF);
          {
            let FF = "raw" + ((tF = HF)[0].toUpperCase() + tF.slice(1));
            this[FF] ? oF = this[FF](WF, jF) : WF.walk((FF => {
              if (oF = FF.raws[pF], "undefined" !== typeof oF) return !1
            }))
          }
          var tF;
          return "undefined" === typeof oF && (oF = FF[HF]), WF.rawCache[HF] = oF, oF
        }
        rawBeforeClose(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return jF = FF.raws.after, jF.includes("\n") && (jF = jF.replace(/[^\n]+$/, "")), !1
          })), jF && (jF = jF.replace(/\S/g, "")), jF
        }
        rawBeforeComment(FF, jF) {
          let pF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return pF = FF.raws.before, pF.includes("\n") && (pF = pF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof pF ? pF = this.raw(jF, null, "beforeDecl") : pF && (pF = pF.replace(/\S/g, "")), pF
        }
        rawBeforeDecl(FF, jF) {
          let pF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return pF = FF.raws.before, pF.includes("\n") && (pF = pF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof pF ? pF = this.raw(jF, null, "beforeRule") : pF && (pF = pF.replace(/\S/g, "")), pF
        }
        rawBeforeOpen(FF) {
          let jF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (jF = FF.raws.between, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawBeforeRule(FF) {
          let jF;
          return FF.walk((pF => {
            if (pF.nodes && (pF.parent !== FF || FF.first !== pF) && "undefined" !== typeof pF.raws.before) return jF = pF.raws.before, jF.includes("\n") && (jF = jF.replace(/[^\n]+$/, "")), !1
          })), jF && (jF = jF.replace(/\S/g, "")), jF
        }
        rawColon(FF) {
          let jF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return jF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), jF
        }
        rawEmptyBody(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (jF = FF.raws.after, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let jF;
          return FF.walk((pF => {
            let HF = pF.parent;
            if (HF && HF !== FF && HF.parent && HF.parent === FF && "undefined" !== typeof pF.raws.before) {
              let FF = pF.raws.before.split("\n");
              return jF = FF[FF.length - 1], jF = jF.replace(/\S/g, ""), !1
            }
          })), jF
        }
        rawSemicolon(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (jF = FF.raws.semicolon, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawValue(FF, jF) {
          let pF = FF[jF],
            HF = FF.raws[jF];
          return HF && HF.value === pF ? HF.raw : pF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, jF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, jF)
        }
      }
      return bj = jF, jF.default = jF, bj
    }

    function Xp() {
      if (Xj) return Yj;
      Xj = 1;
      let FF = Yp();

      function jF(jF, pF) {
        new FF(pF).stringify(jF)
      }
      return Yj = jF, jF.default = jF, Yj
    }

    function Qp() {
      if (mj) return Qj;
      mj = 1;
      let {
        isClean: FF,
        my: jF
      } = Op(), pF = Dj(), HF = Yp(), oF = Xp();

      function vF(FF, jF) {
        let pF = new FF.constructor;
        for (let HF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, HF)) continue;
          if ("proxyCache" === HF) continue;
          let oF = FF[HF],
            WF = typeof oF;
          "parent" === HF && "object" === WF ? jF && (pF[HF] = jF) : "source" === HF ? pF[HF] = oF : Array.isArray(oF) ? pF[HF] = oF.map((FF => vF(FF, pF))) : ("object" === WF && null !== oF && (oF = vF(oF)), pF[HF] = oF)
        }
        return pF
      }
      class WF {
        constructor() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[jF] = !0;
          for (let FF in pF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let jF of pF[FF]) "function" === typeof jF.clone ? this.append(jF.clone()) : this.append(jF)
            } else this[FF] = pF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let jF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${jF.input.from}:${jF.start.line}:${jF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jF in FF) this[jF] = FF[jF];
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
            jF = vF(this);
          for (let pF in FF) jF[pF] = FF[pF];
          return jF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jF = this.clone(FF);
          return this.parent.insertAfter(this, jF), jF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jF = this.clone(FF);
          return this.parent.insertBefore(this, jF), jF
        }
        error(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: pF,
              start: HF
            } = this.rangeBy(jF);
            return this.source.input.error(FF, {
              column: HF.column,
              line: HF.line
            }, {
              column: pF.column,
              line: pF.line
            }, jF)
          }
          return new pF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, jF) => "proxyOf" === jF ? FF : "root" === jF ? () => FF.root().toProxy() : FF[jF],
            set: (FF, jF, pF) => (FF[jF] === pF || (FF[jF] = pF, "prop" !== jF && "value" !== jF && "name" !== jF && "params" !== jF && "important" !== jF && "text" !== jF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let jF = this;
            for (; jF = jF.parent;) jF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, jF) {
          let pF = this.source.start;
          if (FF.index) pF = this.positionInside(FF.index, jF);
          else if (FF.word) {
            let HF = (jF = this.toString()).indexOf(FF.word); - 1 !== HF && (pF = this.positionInside(HF, jF))
          }
          return pF
        }
        positionInside(FF, jF) {
          let pF = jF || this.toString(),
            HF = this.source.start.column,
            oF = this.source.start.line;
          for (let vF = 0; vF < FF; vF++) "\n" === pF[vF] ? (HF = 1, oF += 1) : HF += 1;
          return {
            column: HF,
            line: oF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let jF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            pF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jF.column + 1,
              line: jF.line
            };
          if (FF.word) {
            let HF = this.toString(),
              oF = HF.indexOf(FF.word); - 1 !== oF && (jF = this.positionInside(oF, HF), pF = this.positionInside(oF + FF.word.length, HF))
          } else FF.start ? jF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (jF = this.positionInside(FF.index)), FF.end ? pF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? pF = this.positionInside(FF.endIndex) : FF.index && (pF = this.positionInside(FF.index + 1));
          return (pF.line < jF.line || pF.line === jF.line && pF.column <= jF.column) && (pF = {
            column: jF.column + 1,
            line: jF.line
          }), {
            end: pF,
            start: jF
          }
        }
        raw(FF, jF) {
          return (new HF).raw(this, FF, jF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let HF = this,
              oF = !1;
            for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
            for (let FF of jF) FF === this ? oF = !0 : oF ? (this.parent.insertAfter(HF, FF), HF = FF) : this.parent.insertBefore(HF, FF);
            oF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, jF) {
          let pF = {},
            HF = null == jF;
          jF = jF || new Map;
          let oF = 0;
          for (let vF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vF)) continue;
            if ("parent" === vF || "proxyCache" === vF) continue;
            let FF = this[vF];
            if (Array.isArray(FF)) pF[vF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, jF) : FF));
            else if ("object" === typeof FF && FF.toJSON) pF[vF] = FF.toJSON(null, jF);
            else if ("source" === vF) {
              let HF = jF.get(FF.input);
              null == HF && (HF = oF, jF.set(FF.input, oF), oF++), pF[vF] = {
                end: FF.end,
                inputId: HF,
                start: FF.start
              }
            } else pF[vF] = FF
          }
          return HF && (pF.inputs = [...jF.keys()].map((FF => FF.toJSON()))), pF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oF;
          FF.stringify && (FF = FF.stringify);
          let jF = "";
          return FF(this, (FF => {
            jF += FF
          })), jF
        }
        warn(FF, jF, pF) {
          let HF = {
            node: this
          };
          for (let oF in pF) HF[oF] = pF[oF];
          return FF.warn(jF, HF)
        }
        get proxyOf() {
          return this
        }
      }
      return Qj = WF, WF.default = WF, Qj
    }

    function mp() {
      if (Mj) return Ij;
      Mj = 1;
      let FF = Qp();
      class jF extends FF {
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
      return Ij = jF, jF.default = jF, Ij
    }

    function Ip() {
      if (Lj) return Tj;
      Lj = 1;
      return Tj = {
        nanoid: function() {
          let FF = "",
            jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let pF = "",
              HF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jF;
            for (; HF--;) pF += FF[Math.random() * FF.length | 0];
            return pF
          }
        }
      }, Tj
    }

    function Mp() {
      if (fj) return xj;
      fj = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = yj, {
        existsSync: pF,
        readFileSync: HF
      } = yj, {
        dirname: oF,
        join: vF
      } = yj;
      class WF {
        constructor(FF, jF) {
          if (!1 === jF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let pF = jF.map ? jF.map.prev : void 0,
            HF = this.loadMap(jF.from, pF);
          !this.mapFile && jF.from && (this.mapFile = jF.from), this.mapFile && (this.root = oF(this.mapFile)), HF && (this.text = HF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return jF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jF, "base64").toString() : window.atob(jF);
          var jF;
          let pF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + pF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let jF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jF) return;
          let pF = FF.lastIndexOf(jF.pop()),
            HF = FF.indexOf("*/", pF);
          pF > -1 && HF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(pF, HF)))
        }
        loadFile(FF) {
          if (this.root = oF(FF), pF(FF)) return this.mapFile = FF, HF(FF, "utf-8").toString().trim()
        }
        loadMap(pF, HF) {
          if (!1 === HF) return !1;
          if (HF) {
            if ("string" === typeof HF) return HF;
            if ("function" !== typeof HF) {
              if (HF instanceof FF) return jF.fromSourceMap(HF).toString();
              if (HF instanceof jF) return HF.toString();
              if (this.isMap(HF)) return JSON.stringify(HF);
              throw new Error("Unsupported previous source map format: " + HF.toString())
            } {
              let FF = HF(pF);
              if (FF) {
                let jF = this.loadFile(FF);
                if (!jF) throw new Error("Unable to load previous source map: " + FF.toString());
                return jF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return pF && (FF = vF(oF(pF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, jF) {
          return !!FF && FF.substr(0, jF.length) === jF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return xj = WF, WF.default = WF, xj
    }

    function Tp() {
      if (Vj) return aj;
      Vj = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = yj, {
        fileURLToPath: pF,
        pathToFileURL: HF
      } = yj, {
        isAbsolute: oF,
        resolve: vF
      } = yj, {
        nanoid: WF
      } = Ip(), tF = yj, KF = Dj(), zF = Mp(), CF = Symbol("fromOffsetCache"), qF = Boolean(FF && jF), gF = Boolean(vF && oF);
      class iF {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jF.from && (!gF || /^\w+:\/\//.test(jF.from) || oF(jF.from) ? this.file = jF.from : this.file = vF(jF.from)), gF && qF) {
            let FF = new zF(this.css, jF);
            if (FF.text) {
              this.map = FF;
              let jF = FF.consumer().file;
              !this.file && jF && (this.file = this.mapResolve(jF))
            }
          }
          this.file || (this.id = "<input css " + WF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, jF, pF) {
          let oF, vF, WF, tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jF && "object" === typeof jF) {
            let FF = jF,
              HF = pF;
            if ("number" === typeof FF.offset) {
              let HF = this.fromOffset(FF.offset);
              jF = HF.line, pF = HF.col
            } else jF = FF.line, pF = FF.column;
            if ("number" === typeof HF.offset) {
              let FF = this.fromOffset(HF.offset);
              vF = FF.line, WF = FF.col
            } else vF = HF.line, WF = HF.column
          } else if (!pF) {
            let FF = this.fromOffset(jF);
            jF = FF.line, pF = FF.col
          }
          let zF = this.origin(jF, pF, vF, WF);
          return oF = zF ? new KF(FF, void 0 === zF.endLine ? zF.line : {
            column: zF.column,
            line: zF.line
          }, void 0 === zF.endLine ? zF.column : {
            column: zF.endColumn,
            line: zF.endLine
          }, zF.source, zF.file, tF.plugin) : new KF(FF, void 0 === vF ? jF : {
            column: pF,
            line: jF
          }, void 0 === vF ? pF : {
            column: WF,
            line: vF
          }, this.css, this.file, tF.plugin), oF.input = {
            column: pF,
            endColumn: WF,
            endLine: vF,
            line: jF,
            source: this.css
          }, this.file && (HF && (oF.input.url = HF(this.file).toString()), oF.input.file = this.file), oF
        }
        fromOffset(FF) {
          let jF, pF;
          if (this[CF]) pF = this[CF];
          else {
            let FF = this.css.split("\n");
            pF = new Array(FF.length);
            let jF = 0;
            for (let HF = 0, oF = FF.length; HF < oF; HF++) pF[HF] = jF, jF += FF[HF].length + 1;
            this[CF] = pF
          }
          jF = pF[pF.length - 1];
          let HF = 0;
          if (FF >= jF) HF = pF.length - 1;
          else {
            let jF, oF = pF.length - 2;
            for (; HF < oF;)
              if (jF = HF + (oF - HF >> 1), FF < pF[jF]) oF = jF - 1;
              else {
                if (!(FF >= pF[jF + 1])) {
                  HF = jF;
                  break
                }
                HF = jF + 1
              }
          }
          return {
            col: FF - pF[HF] + 1,
            line: HF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : vF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, jF, vF, WF) {
          if (!this.map) return !1;
          let tF, KF, zF = this.map.consumer(),
            CF = zF.originalPositionFor({
              column: jF,
              line: FF
            });
          if (!CF.source) return !1;
          "number" === typeof vF && (tF = zF.originalPositionFor({
            column: WF,
            line: vF
          })), KF = oF(CF.source) ? HF(CF.source) : new URL(CF.source, this.map.consumer().sourceRoot || HF(this.map.mapFile));
          let qF = {
            column: CF.column,
            endColumn: tF && tF.column,
            endLine: tF && tF.line,
            line: CF.line,
            url: KF.toString()
          };
          if ("file:" === KF.protocol) {
            if (!pF) throw new Error("file: protocol is not available in this PostCSS build");
            qF.file = pF(KF)
          }
          let gF = zF.sourceContentFor(CF.source);
          return gF && (qF.source = gF), qF
        }
        toJSON() {
          let FF = {};
          for (let jF of ["hasBOM", "css", "file", "id"]) null != this[jF] && (FF[jF] = this[jF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return aj = iF, iF.default = iF, tF && tF.registerInput && tF.registerInput(iF), aj
    }

    function Lp() {
      if (dj) return Ej;
      dj = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = yj, {
        dirname: pF,
        relative: HF,
        resolve: oF,
        sep: vF
      } = yj, {
        pathToFileURL: WF
      } = yj, tF = Tp(), KF = Boolean(FF && jF), zF = Boolean(pF && oF && HF && vF);
      return Ej = class {
        constructor(FF, jF, pF, HF) {
          this.stringify = FF, this.mapOpts = pF.map || {}, this.root = jF, this.opts = pF, this.css = HF, this.originalCSS = HF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jF = "\n";
          this.css.includes("\r\n") && (jF = "\r\n"), this.css += jF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let jF of this.previous()) {
            let HF, oF = this.toUrl(this.path(jF.file)),
              vF = jF.root || pF(jF.file);
            !1 === this.mapOpts.sourcesContent ? (HF = new FF(jF.text), HF.sourcesContent && (HF.sourcesContent = null)) : HF = jF.consumer(), this.map.applySourceMap(HF, oF, this.toUrl(this.path(vF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let jF = this.root.nodes.length - 1; jF >= 0; jF--) FF = this.root.nodes[jF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), zF && KF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (jF => {
              FF += jF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = jF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jF({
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
          this.css = "", this.map = new jF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, pF, HF = 1,
            oF = 1,
            vF = "<no source>",
            WF = {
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
          this.stringify(this.root, ((jF, tF, KF) => {
            if (this.css += jF, tF && "end" !== KF && (WF.generated.line = HF, WF.generated.column = oF - 1, tF.source && tF.source.start ? (WF.source = this.sourcePath(tF), WF.original.line = tF.source.start.line, WF.original.column = tF.source.start.column - 1, this.map.addMapping(WF)) : (WF.source = vF, WF.original.line = 1, WF.original.column = 0, this.map.addMapping(WF))), FF = jF.match(/\n/g), FF ? (HF += FF.length, pF = jF.lastIndexOf("\n"), oF = jF.length - pF) : oF += jF.length, tF && "start" !== KF) {
              let FF = tF.parent || {
                raws: {}
              };
              ("decl" === tF.type || "atrule" === tF.type && !tF.nodes) && tF === FF.last && !FF.raws.semicolon || (tF.source && tF.source.end ? (WF.source = this.sourcePath(tF), WF.original.line = tF.source.end.line, WF.original.column = tF.source.end.column - 1, WF.generated.line = HF, WF.generated.column = oF - 2, this.map.addMapping(WF)) : (WF.source = vF, WF.original.line = 1, WF.original.column = 0, WF.generated.line = HF, WF.generated.column = oF - 1, this.map.addMapping(WF)))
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
          let jF = this.memoizedPaths.get(FF);
          if (jF) return jF;
          let vF = this.opts.to ? pF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vF = pF(oF(vF, this.mapOpts.annotation)));
          let WF = HF(vF, FF);
          return this.memoizedPaths.set(FF, WF), WF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let jF = FF.source.input.map;
                this.previousMaps.includes(jF) || this.previousMaps.push(jF)
              }
            }));
            else {
              let FF = new tF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((jF => {
            if (jF.source) {
              let pF = jF.source.input.from;
              if (pF && !FF[pF]) {
                FF[pF] = !0;
                let HF = this.usesFileUrls ? this.toFileUrl(pF) : this.toUrl(this.path(pF));
                this.map.setSourceContent(HF, jF.source.input.css)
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
          let jF = this.memoizedFileURLs.get(FF);
          if (jF) return jF;
          if (WF) {
            let jF = WF(FF).toString();
            return this.memoizedFileURLs.set(FF, jF), jF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let jF = this.memoizedURLs.get(FF);
          if (jF) return jF;
          "\\" === vF && (FF = FF.replace(/\\/g, "/"));
          let pF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, pF), pF
        }
      }
    }

    function xp() {
      if (Bj) return nj;
      Bj = 1;
      let FF = Qp();
      class jF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return nj = jF, jF.default = jF, nj
    }

    function fp() {
      if (Uj) return Aj;
      Uj = 1;
      let FF, jF, pF, HF, {
          isClean: oF,
          my: vF
        } = Op(),
        WF = mp(),
        tF = xp(),
        KF = Qp();

      function zF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = zF(FF.nodes)), delete FF.source, FF)))
      }

      function CF(FF) {
        if (FF[oF] = !1, FF.proxyOf.nodes)
          for (let jF of FF.proxyOf.nodes) CF(jF)
      }
      class qF extends KF {
        append() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          for (let HF of jF) {
            let FF = this.normalize(HF, this.last);
            for (let jF of FF) this.proxyOf.nodes.push(jF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let jF of this.nodes) jF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let jF, pF, HF = this.getIterator();
          for (; this.indexes[HF] < this.proxyOf.nodes.length && (jF = this.indexes[HF], pF = FF(this.proxyOf.nodes[jF], jF), !1 !== pF);) this.indexes[HF] += 1;
          return delete this.indexes[HF], pF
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
            get: (FF, jF) => "proxyOf" === jF ? FF : FF[jF] ? "each" === jF || "string" === typeof jF && jF.startsWith("walk") ? function() {
              for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
              return FF[jF](...HF.map((FF => "function" === typeof FF ? (jF, pF) => FF(jF.toProxy(), pF) : FF)))
            } : "every" === jF || "some" === jF ? pF => FF[jF]((function(FF) {
              for (var jF = arguments.length, HF = new Array(jF > 1 ? jF - 1 : 0), oF = 1; oF < jF; oF++) HF[oF - 1] = arguments[oF];
              return pF(FF.toProxy(), ...HF)
            })) : "root" === jF ? () => FF.root().toProxy() : "nodes" === jF ? FF.nodes.map((FF => FF.toProxy())) : "first" === jF || "last" === jF ? FF[jF].toProxy() : FF[jF] : FF[jF],
            set: (FF, jF, pF) => (FF[jF] === pF || (FF[jF] = pF, "name" !== jF && "params" !== jF && "selector" !== jF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, jF) {
          let pF, HF = this.index(FF),
            oF = this.normalize(jF, this.proxyOf.nodes[HF]).reverse();
          HF = this.index(FF);
          for (let vF of oF) this.proxyOf.nodes.splice(HF + 1, 0, vF);
          for (let vF in this.indexes) pF = this.indexes[vF], HF < pF && (this.indexes[vF] = pF + oF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, jF) {
          let pF, HF = this.index(FF),
            oF = 0 === HF && "prepend",
            vF = this.normalize(jF, this.proxyOf.nodes[HF], oF).reverse();
          HF = this.index(FF);
          for (let WF of vF) this.proxyOf.nodes.splice(HF, 0, WF);
          for (let WF in this.indexes) pF = this.indexes[WF], HF <= pF && (this.indexes[WF] = pF + vF.length);
          return this.markDirty(), this
        }
        normalize(HF, KF) {
          if ("string" === typeof HF) HF = zF(FF(HF).nodes);
          else if ("undefined" === typeof HF) HF = [];
          else if (Array.isArray(HF)) {
            HF = HF.slice(0);
            for (let FF of HF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === HF.type && "document" !== this.type) {
            HF = HF.nodes.slice(0);
            for (let FF of HF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (HF.type) HF = [HF];
          else if (HF.prop) {
            if ("undefined" === typeof HF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof HF.value && (HF.value = String(HF.value)), HF = [new WF(HF)]
          } else if (HF.selector) HF = [new jF(HF)];
          else if (HF.name) HF = [new pF(HF)];
          else {
            if (!HF.text) throw new Error("Unknown node type in node creation");
            HF = [new tF(HF)]
          }
          return HF.map((FF => (FF[vF] || qF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[oF] && CF(FF), "undefined" === typeof FF.raws.before && KF && "undefined" !== typeof KF.raws.before && (FF.raws.before = KF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          jF = jF.reverse();
          for (let HF of jF) {
            let FF = this.normalize(HF, this.first, "prepend").reverse();
            for (let jF of FF) this.proxyOf.nodes.unshift(jF);
            for (let jF in this.indexes) this.indexes[jF] = this.indexes[jF] + FF.length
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
          let jF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let pF in this.indexes) jF = this.indexes[pF], jF >= FF && (this.indexes[pF] = jF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, jF, pF) {
          return pF || (pF = jF, jF = {}), this.walkDecls((HF => {
            jF.props && !jF.props.includes(HF.prop) || jF.fast && !HF.value.includes(jF.fast) || (HF.value = HF.value.replace(FF, pF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((jF, pF) => {
            let HF;
            try {
              HF = FF(jF, pF)
            } catch (oF) {
              throw jF.addToError(oF)
            }
            return !1 !== HF && jF.walk && (HF = jF.walk(FF)), HF
          }))
        }
        walkAtRules(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("atrule" === pF.type && FF.test(pF.name)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("atrule" === pF.type && pF.name === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("atrule" === FF.type) return jF(FF, pF)
          })))
        }
        walkComments(FF) {
          return this.walk(((jF, pF) => {
            if ("comment" === jF.type) return FF(jF, pF)
          }))
        }
        walkDecls(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("decl" === pF.type && FF.test(pF.prop)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("decl" === pF.type && pF.prop === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("decl" === FF.type) return jF(FF, pF)
          })))
        }
        walkRules(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("rule" === pF.type && FF.test(pF.selector)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("rule" === pF.type && pF.selector === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("rule" === FF.type) return jF(FF, pF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return qF.registerParse = jF => {
        FF = jF
      }, qF.registerRule = FF => {
        jF = FF
      }, qF.registerAtRule = FF => {
        pF = FF
      }, qF.registerRoot = FF => {
        HF = FF
      }, Aj = qF, qF.default = qF, qF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, pF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, jF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, WF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, tF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, HF.prototype), FF[vF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          qF.rebuild(FF)
        }))
      }, Aj
    }

    function ap() {
      if (Gj) return ej;
      Gj = 1;
      let FF, jF, pF = fp();
      class HF extends pF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new jF, this, pF).stringify()
        }
      }
      return HF.registerLazyResult = jF => {
        FF = jF
      }, HF.registerProcessor = FF => {
        jF = FF
      }, ej = HF, HF.default = HF, ej
    }

    function Vp() {
      if (wj) return Sj;
      wj = 1;
      let FF = {};
      return Sj = function(jF) {
        FF[jF] || (FF[jF] = !0, "undefined" !== typeof console && console.warn && console.warn(jF))
      }
    }

    function Ep() {
      if (uj) return cj;
      uj = 1;
      class FF {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, jF.node && jF.node.source) {
            let FF = jF.node.rangeBy(jF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let pF in jF) this[pF] = jF[pF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return cj = FF, FF.default = FF, cj
    }

    function dp() {
      if (kj) return rj;
      kj = 1;
      let FF = Ep();
      class jF {
        constructor(FF, jF, pF) {
          this.processor = FF, this.messages = [], this.root = jF, this.opts = pF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          pF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (pF.plugin = this.lastPlugin.postcssPlugin);
          let HF = new FF(jF, pF);
          return this.messages.push(HF), HF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return rj = jF, jF.default = jF, rj
    }

    function np() {
      if (jp) return Fp;
      jp = 1;
      let FF = fp();
      class jF extends FF {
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
      return Fp = jF, jF.default = jF, FF.registerAtRule(jF), Fp
    }

    function Bp() {
      if (Hp) return pp;
      Hp = 1;
      let FF, jF, pF = fp();
      class HF extends pF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, jF, pF) {
          let HF = super.normalize(FF);
          if (jF)
            if ("prepend" === pF) this.nodes.length > 1 ? jF.raws.before = this.nodes[1].raws.before : delete jF.raws.before;
            else if (this.first !== jF)
            for (let oF of HF) oF.raws.before = jF.raws.before;
          return HF
        }
        removeChild(FF, jF) {
          let pF = this.index(FF);
          return !jF && 0 === pF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[pF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new jF, this, pF).stringify()
        }
      }
      return HF.registerLazyResult = jF => {
        FF = jF
      }, HF.registerProcessor = FF => {
        jF = FF
      }, pp = HF, HF.default = HF, pF.registerRoot(HF), pp
    }

    function Ap() {
      if (vp) return op;
      vp = 1;
      let FF = {
        comma: jF => FF.split(jF, [","], !0),
        space: jF => FF.split(jF, [" ", "\n", "\t"]),
        split(FF, jF, pF) {
          let HF = [],
            oF = "",
            vF = !1,
            WF = 0,
            tF = !1,
            KF = "",
            zF = !1;
          for (let CF of FF) zF ? zF = !1 : "\\" === CF ? zF = !0 : tF ? CF === KF && (tF = !1) : '"' === CF || "'" === CF ? (tF = !0, KF = CF) : "(" === CF ? WF += 1 : ")" === CF ? WF > 0 && (WF -= 1) : 0 === WF && jF.includes(CF) && (vF = !0), vF ? ("" !== oF && HF.push(oF.trim()), oF = "", vF = !1) : oF += CF;
          return (pF || "" !== oF) && HF.push(oF.trim()), HF
        }
      };
      return op = FF, FF.default = FF, op
    }

    function Up() {
      if (tp) return Wp;
      tp = 1;
      let FF = fp(),
        jF = Ap();
      class pF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jF.comma(this.selector)
        }
        set selectors(FF) {
          let jF = this.selector ? this.selector.match(/,\s*/) : null,
            pF = jF ? jF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(pF)
        }
      }
      return Wp = pF, pF.default = pF, FF.registerRule(pF), Wp
    }

    function ep() {
      if (zp) return Kp;
      zp = 1;
      let FF = mp(),
        jF = function() {
          if (Nj) return Pj;
          Nj = 1;
          const FF = "'".charCodeAt(0),
            jF = '"'.charCodeAt(0),
            pF = "\\".charCodeAt(0),
            HF = "/".charCodeAt(0),
            oF = "\n".charCodeAt(0),
            vF = " ".charCodeAt(0),
            WF = "\f".charCodeAt(0),
            tF = "\t".charCodeAt(0),
            KF = "\r".charCodeAt(0),
            zF = "[".charCodeAt(0),
            CF = "]".charCodeAt(0),
            qF = "(".charCodeAt(0),
            gF = ")".charCodeAt(0),
            iF = "{".charCodeAt(0),
            lF = "}".charCodeAt(0),
            sF = ";".charCodeAt(0),
            ZF = "*".charCodeAt(0),
            yF = ":".charCodeAt(0),
            JF = "@".charCodeAt(0),
            RF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            DF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            hF = /.[\r\n"'(/\\]/,
            bF = /[\da-f]/i;
          return Pj = function(OF) {
            let YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              VF = OF.css.valueOf(),
              EF = aF.ignoreErrors,
              dF = VF.length,
              nF = 0,
              BF = [],
              AF = [];

            function UF(FF) {
              throw OF.error("Unclosed " + FF, nF)
            }
            return {
              back: function(FF) {
                AF.push(FF)
              },
              endOfFile: function() {
                return 0 === AF.length && nF >= dF
              },
              nextToken: function(OF) {
                if (AF.length) return AF.pop();
                if (nF >= dF) return;
                let aF = !!OF && OF.ignoreUnclosed;
                switch (YF = VF.charCodeAt(nF), YF) {
                  case oF:
                  case vF:
                  case tF:
                  case KF:
                  case WF:
                    XF = nF;
                    do {
                      XF += 1, YF = VF.charCodeAt(XF)
                    } while (YF === vF || YF === oF || YF === tF || YF === KF || YF === WF);
                    fF = ["space", VF.slice(nF, XF)], nF = XF - 1;
                    break;
                  case zF:
                  case CF:
                  case iF:
                  case lF:
                  case yF:
                  case sF:
                  case gF: {
                    let FF = String.fromCharCode(YF);
                    fF = [FF, FF, nF];
                    break
                  }
                  case qF:
                    if (LF = BF.length ? BF.pop()[1] : "", xF = VF.charCodeAt(nF + 1), "url" === LF && xF !== FF && xF !== jF && xF !== vF && xF !== oF && xF !== tF && xF !== WF && xF !== KF) {
                      XF = nF;
                      do {
                        if (MF = !1, XF = VF.indexOf(")", XF + 1), -1 === XF) {
                          if (EF || aF) {
                            XF = nF;
                            break
                          }
                          UF("bracket")
                        }
                        for (TF = XF; VF.charCodeAt(TF - 1) === pF;) TF -= 1, MF = !MF
                      } while (MF);
                      fF = ["brackets", VF.slice(nF, XF + 1), nF, XF], nF = XF
                    } else XF = VF.indexOf(")", nF + 1), mF = VF.slice(nF, XF + 1), -1 === XF || hF.test(mF) ? fF = ["(", "(", nF] : (fF = ["brackets", mF, nF, XF], nF = XF);
                    break;
                  case FF:
                  case jF:
                    QF = YF === FF ? "'" : '"', XF = nF;
                    do {
                      if (MF = !1, XF = VF.indexOf(QF, XF + 1), -1 === XF) {
                        if (EF || aF) {
                          XF = nF + 1;
                          break
                        }
                        UF("string")
                      }
                      for (TF = XF; VF.charCodeAt(TF - 1) === pF;) TF -= 1, MF = !MF
                    } while (MF);
                    fF = ["string", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  case JF:
                    RF.lastIndex = nF + 1, RF.test(VF), XF = 0 === RF.lastIndex ? VF.length - 1 : RF.lastIndex - 2, fF = ["at-word", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  case pF:
                    for (XF = nF, IF = !0; VF.charCodeAt(XF + 1) === pF;) XF += 1, IF = !IF;
                    if (YF = VF.charCodeAt(XF + 1), IF && YF !== HF && YF !== vF && YF !== oF && YF !== tF && YF !== KF && YF !== WF && (XF += 1, bF.test(VF.charAt(XF)))) {
                      for (; bF.test(VF.charAt(XF + 1));) XF += 1;
                      VF.charCodeAt(XF + 1) === vF && (XF += 1)
                    }
                    fF = ["word", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  default:
                    YF === HF && VF.charCodeAt(nF + 1) === ZF ? (XF = VF.indexOf("*/", nF + 2) + 1, 0 === XF && (EF || aF ? XF = VF.length : UF("comment")), fF = ["comment", VF.slice(nF, XF + 1), nF, XF], nF = XF) : (DF.lastIndex = nF + 1, DF.test(VF), XF = 0 === DF.lastIndex ? VF.length - 1 : DF.lastIndex - 2, fF = ["word", VF.slice(nF, XF + 1), nF, XF], BF.push(fF), nF = XF)
                }
                return nF++, fF
              },
              position: function() {
                return nF
              }
            }
          }, Pj
        }(),
        pF = xp(),
        HF = np(),
        oF = Bp(),
        vF = Up();
      const WF = {
        empty: !0,
        space: !0
      };
      return Kp = class {
        constructor(FF) {
          this.input = FF, this.root = new oF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let jF, pF, oF, vF = new HF;
          vF.name = FF[1].slice(1), "" === vF.name && this.unnamedAtrule(vF, FF), this.init(vF, FF[2]);
          let WF = !1,
            tF = !1,
            KF = [],
            zF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jF = (FF = this.tokenizer.nextToken())[0], "(" === jF || "[" === jF ? zF.push("(" === jF ? ")" : "]") : "{" === jF && zF.length > 0 ? zF.push("}") : jF === zF[zF.length - 1] && zF.pop(), 0 === zF.length) {
              if (";" === jF) {
                vF.source.end = this.LJ(FF[2]), vF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jF) {
                tF = !0;
                break
              }
              if ("}" === jF) {
                if (KF.length > 0) {
                  for (oF = KF.length - 1, pF = KF[oF]; pF && "space" === pF[0];) pF = KF[--oF];
                  pF && (vF.source.end = this.LJ(pF[3] || pF[2]), vF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              KF.push(FF)
            } else KF.push(FF);
            if (this.tokenizer.endOfFile()) {
              WF = !0;
              break
            }
          }
          vF.raws.between = this.spacesAndCommentsFromEnd(KF), KF.length ? (vF.raws.afterName = this.spacesAndCommentsFromStart(KF), this.raw(vF, "params", KF), WF && (FF = KF[KF.length - 1], vF.source.end = this.LJ(FF[3] || FF[2]), vF.source.end.offset++, this.spaces = vF.raws.between, vF.raws.between = "")) : (vF.raws.afterName = "", vF.params = ""), tF && (vF.nodes = [], this.current = vF)
        }
        checkMissedSemicolon(FF) {
          let jF = this.colon(FF);
          if (!1 === jF) return;
          let pF, HF = 0;
          for (let oF = jF - 1; oF >= 0 && (pF = FF[oF], "space" === pF[0] || (HF += 1, 2 !== HF)); oF--);
          throw this.input.error("Missed semicolon", "word" === pF[0] ? pF[3] + 1 : pF[2])
        }
        colon(FF) {
          let jF, pF, HF, oF = 0;
          for (let [vF, WF] of FF.entries()) {
            if (jF = WF, pF = jF[0], "(" === pF && (oF += 1), ")" === pF && (oF -= 1), 0 === oF && ":" === pF) {
              if (HF) {
                if ("word" === HF[0] && "progid" === HF[1]) continue;
                return vF
              }
              this.doubleColon(jF)
            }
            HF = jF
          }
          return !1
        }
        comment(FF) {
          let jF = new pF;
          this.init(jF, FF[2]), jF.source.end = this.LJ(FF[3] || FF[2]), jF.source.end.offset++;
          let HF = FF[1].slice(2, -2);
          if (/^\s*$/.test(HF)) jF.text = "", jF.raws.left = HF, jF.raws.right = "";
          else {
            let FF = HF.match(/^(\s*)([^]*\S)(\s*)$/);
            jF.text = FF[2], jF.raws.left = FF[1], jF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jF(this.input)
        }
        decl(jF, pF) {
          let HF = new FF;
          this.init(HF, jF[0][2]);
          let oF, vF = jF[jF.length - 1];
          for (";" === vF[0] && (this.semicolon = !0, jF.pop()), HF.source.end = this.LJ(vF[3] || vF[2] || function(FF) {
              for (let jF = FF.length - 1; jF >= 0; jF--) {
                let pF = FF[jF],
                  HF = pF[3] || pF[2];
                if (HF) return HF
              }
            }(jF)), HF.source.end.offset++;
            "word" !== jF[0][0];) 1 === jF.length && this.unknownWord(jF), HF.raws.before += jF.shift()[1];
          for (HF.source.start = this.LJ(jF[0][2]), HF.prop = ""; jF.length;) {
            let FF = jF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            HF.prop += jF.shift()[1]
          }
          for (HF.raws.between = ""; jF.length;) {
            if (oF = jF.shift(), ":" === oF[0]) {
              HF.raws.between += oF[1];
              break
            }
            "word" === oF[0] && /\w/.test(oF[1]) && this.unknownWord([oF]), HF.raws.between += oF[1]
          }
          "_" !== HF.prop[0] && "*" !== HF.prop[0] || (HF.raws.before += HF.prop[0], HF.prop = HF.prop.slice(1));
          let WF, tF = [];
          for (; jF.length && (WF = jF[0][0], "space" === WF || "comment" === WF);) tF.push(jF.shift());
          this.precheckMissedSemicolon(jF);
          for (let FF = jF.length - 1; FF >= 0; FF--) {
            if (oF = jF[FF], "!important" === oF[1].toLowerCase()) {
              HF.important = !0;
              let pF = this.stringFrom(jF, FF);
              pF = this.spacesFromEnd(jF) + pF, " !important" !== pF && (HF.raws.important = pF);
              break
            }
            if ("important" === oF[1].toLowerCase()) {
              let pF = jF.slice(0),
                oF = "";
              for (let jF = FF; jF > 0; jF--) {
                let FF = pF[jF][0];
                if (0 === oF.trim().indexOf("!") && "space" !== FF) break;
                oF = pF.pop()[1] + oF
              }
              0 === oF.trim().indexOf("!") && (HF.important = !0, HF.raws.important = oF, jF = pF)
            }
            if ("space" !== oF[0] && "comment" !== oF[0]) break
          }
          jF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (HF.raws.between += tF.map((FF => FF[1])).join(""), tF = []), this.raw(HF, "value", tF.concat(jF), pF), HF.value.includes(":") && !pF && this.checkMissedSemicolon(jF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let jF = new vF;
          this.init(jF, FF[2]), jF.selector = "", jF.raws.between = "", this.current = jF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.LJ(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.LJ(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        LJ(FF) {
          let jF = this.input.fromOffset(FF);
          return {
            column: jF.col,
            line: jF.line,
            offset: FF
          }
        }
        init(FF, jF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.LJ(jF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let jF = !1,
            pF = null,
            HF = !1,
            oF = null,
            vF = [],
            WF = FF[1].startsWith("--"),
            tF = [],
            KF = FF;
          for (; KF;) {
            if (pF = KF[0], tF.push(KF), "(" === pF || "[" === pF) oF || (oF = KF), vF.push("(" === pF ? ")" : "]");
            else if (WF && HF && "{" === pF) oF || (oF = KF), vF.push("}");
            else if (0 === vF.length) {
              if (";" === pF) {
                if (HF) return void this.decl(tF, WF);
                break
              }
              if ("{" === pF) return void this.rule(tF);
              if ("}" === pF) {
                this.tokenizer.back(tF.pop()), jF = !0;
                break
              }
              ":" === pF && (HF = !0)
            } else pF === vF[vF.length - 1] && (vF.pop(), 0 === vF.length && (oF = null));
            KF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jF = !0), vF.length > 0 && this.unclosedBracket(oF), jF && HF) {
            if (!WF)
              for (; tF.length && (KF = tF[tF.length - 1][0], "space" === KF || "comment" === KF);) this.tokenizer.back(tF.pop());
            this.decl(tF, WF)
          } else this.unknownWord(tF)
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
        raw(FF, jF, pF, HF) {
          let oF, vF, tF, KF, zF = pF.length,
            CF = "",
            qF = !0;
          for (let gF = 0; gF < zF; gF += 1) oF = pF[gF], vF = oF[0], "space" !== vF || gF !== zF - 1 || HF ? "comment" === vF ? (KF = pF[gF - 1] ? pF[gF - 1][0] : "empty", tF = pF[gF + 1] ? pF[gF + 1][0] : "empty", WF[KF] || WF[tF] || "," === CF.slice(-1) ? qF = !1 : CF += oF[1]) : CF += oF[1] : qF = !1;
          if (!qF) {
            let HF = pF.reduce(((FF, jF) => FF + jF[1]), "");
            FF.raws[jF] = {
              raw: HF,
              value: CF
            }
          }
          FF[jF] = CF
        }
        rule(FF) {
          FF.pop();
          let jF = new vF;
          this.init(jF, FF[0][2]), jF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(jF, "selector", FF), this.current = jF
        }
        spacesAndCommentsFromEnd(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[FF.length - 1][0], "space" === jF || "comment" === jF);) pF = FF.pop()[1] + pF;
          return pF
        }
        spacesAndCommentsFromStart(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[0][0], "space" === jF || "comment" === jF);) pF += FF.shift()[1];
          return pF
        }
        spacesFromEnd(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[FF.length - 1][0], "space" === jF);) pF = FF.pop()[1] + pF;
          return pF
        }
        stringFrom(FF, jF) {
          let pF = "";
          for (let HF = jF; HF < FF.length; HF++) pF += FF[HF][1];
          return FF.splice(jF, FF.length - jF), pF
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
        unnamedAtrule(FF, jF) {
          throw this.input.error("At-rule without name", {
            offset: jF[2]
          }, {
            offset: jF[2] + jF[1].length
          })
        }
      }
    }

    function Gp() {
      if (qp) return Cp;
      qp = 1;
      let FF = fp(),
        jF = ep(),
        pF = Tp();

      function HF(FF, HF) {
        let oF = new pF(FF, HF),
          vF = new jF(oF);
        try {
          vF.parse()
        } catch (WF) {
          throw WF
        }
        return vF.root
      }
      return Cp = HF, HF.default = HF, FF.registerParse(HF), Cp
    }

    function Sp() {
      if (ip) return gp;
      ip = 1;
      let {
        isClean: FF,
        my: jF
      } = Op(), pF = Lp(), HF = Xp(), oF = fp(), vF = ap(), WF = (Vp(), dp()), tF = Gp(), KF = Bp();
      const zF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        CF = {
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
        qF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function gF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function iF(FF) {
        let jF = !1,
          pF = zF[FF.type];
        return "decl" === FF.type ? jF = FF.prop.toLowerCase() : "atrule" === FF.type && (jF = FF.name.toLowerCase()), jF && FF.append ? [pF, pF + "-" + jF, 0, pF + "Exit", pF + "Exit-" + jF] : jF ? [pF, pF + "-" + jF, pF + "Exit", pF + "Exit-" + jF] : FF.append ? [pF, 0, pF + "Exit"] : [pF, pF + "Exit"]
      }

      function lF(FF) {
        let jF;
        return jF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : iF(FF), {
          eventIndex: 0,
          events: jF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function sF(jF) {
        return jF[FF] = !1, jF.nodes && jF.nodes.forEach((FF => sF(FF))), jF
      }
      let ZF = {};
      class yF {
        constructor(FF, pF, HF) {
          let vF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof pF || null === pF || "root" !== pF.type && "document" !== pF.type)
            if (pF instanceof yF || pF instanceof WF) vF = sF(pF.root), pF.map && ("undefined" === typeof HF.map && (HF.map = {}), HF.map.inline || (HF.map.inline = !1), HF.map.prev = pF.map);
            else {
              let FF = tF;
              HF.syntax && (FF = HF.syntax.parse), HF.parser && (FF = HF.parser), FF.parse && (FF = FF.parse);
              try {
                vF = FF(pF, HF)
              } catch (KF) {
                this.processed = !0, this.error = KF
              }
              vF && !vF[jF] && oF.rebuild(vF)
            }
          else vF = sF(pF);
          this.result = new WF(FF, vF, HF), this.helpers = {
            ...ZF,
            postcss: ZF,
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
        handleError(FF, jF) {
          let pF = this.result.lastPlugin;
          try {
            jF && jF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? pF.postcssVersion : (FF.plugin = pF.postcssPlugin, FF.setMessage())
          } catch (HF) {
            console && console.error && console.error(HF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, jF, pF) => {
            this.listeners[jF] || (this.listeners[jF] = []), this.listeners[jF].push([FF, pF])
          };
          for (let jF of this.plugins)
            if ("object" === typeof jF)
              for (let pF in jF) {
                if (!CF[pF] && /^[A-Z]/.test(pF)) throw new Error(`Unknown event ${pF} in ${jF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!qF[pF])
                  if ("object" === typeof jF[pF])
                    for (let HF in jF[pF]) FF(jF, "*" === HF ? pF : pF + "-" + HF.toLowerCase(), jF[pF][HF]);
                  else "function" === typeof jF[pF] && FF(jF, pF, jF[pF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let pF = this.plugins[FF],
              HF = this.runOnRoot(pF);
            if (gF(HF)) try {
              await HF
            } catch (jF) {
              throw this.handleError(jF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jF = this.result.root;
            for (; !jF[FF];) {
              jF[FF] = !0;
              let HF = [lF(jF)];
              for (; HF.length > 0;) {
                let FF = this.visitTick(HF);
                if (gF(FF)) try {
                  await FF
                } catch (pF) {
                  let FF = HF[HF.length - 1].node;
                  throw this.handleError(pF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, HF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === jF.type) {
                    let FF = jF.nodes.map((FF => HF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await HF(jF, this.helpers)
                } catch (pF) {
                  throw this.handleError(pF)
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
                let jF = this.result.root.nodes.map((jF => FF.Once(jF, this.helpers)));
                return gF(jF[0]) ? Promise.all(jF) : jF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (jF) {
            throw this.handleError(jF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            jF = HF;
          FF.syntax && (jF = FF.syntax.stringify), FF.stringifier && (jF = FF.stringifier), jF.stringify && (jF = jF.stringify);
          let oF = new pF(jF, this.result.root, this.result.opts).generate();
          return this.result.css = oF[0], this.result.map = oF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (gF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jF = this.result.root;
            for (; !jF[FF];) jF[FF] = !0, this.walkSync(jF);
            if (this.listeners.OnceExit)
              if ("document" === jF.type)
                for (let FF of jF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, jF)
          }
          return this.result
        }
        then(FF, jF) {
          return this.async().then(FF, jF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, jF) {
          for (let [HF, oF] of FF) {
            let FF;
            this.result.lastPlugin = HF;
            try {
              FF = oF(jF, this.helpers)
            } catch (pF) {
              throw this.handleError(pF, jF.proxyOf)
            }
            if ("root" !== jF.type && "document" !== jF.type && !jF.parent) return !0;
            if (gF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(jF) {
          let pF = jF[jF.length - 1],
            {
              node: HF,
              visitors: oF
            } = pF;
          if ("root" !== HF.type && "document" !== HF.type && !HF.parent) return void jF.pop();
          if (oF.length > 0 && pF.visitorIndex < oF.length) {
            let [FF, jF] = oF[pF.visitorIndex];
            pF.visitorIndex += 1, pF.visitorIndex === oF.length && (pF.visitors = [], pF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return jF(HF.toProxy(), this.helpers)
            } catch (WF) {
              throw this.handleError(WF, HF)
            }
          }
          if (0 !== pF.iterator) {
            let oF, vF = pF.iterator;
            for (; oF = HF.nodes[HF.indexes[vF]];)
              if (HF.indexes[vF] += 1, !oF[FF]) return oF[FF] = !0, void jF.push(lF(oF));
            pF.iterator = 0, delete HF.indexes[vF]
          }
          let vF = pF.events;
          for (; pF.eventIndex < vF.length;) {
            let jF = vF[pF.eventIndex];
            if (pF.eventIndex += 1, 0 === jF) return void(HF.nodes && HF.nodes.length && (HF[FF] = !0, pF.iterator = HF.getIterator()));
            if (this.listeners[jF]) return void(pF.visitors = this.listeners[jF])
          }
          jF.pop()
        }
        walkSync(jF) {
          jF[FF] = !0;
          let pF = iF(jF);
          for (let HF of pF)
            if (0 === HF) jF.nodes && jF.each((jF => {
              jF[FF] || this.walkSync(jF)
            }));
            else {
              let FF = this.listeners[HF];
              if (FF && this.visitSync(FF, jF.toProxy())) return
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
      return yF.registerPostcss = FF => {
        ZF = FF
      }, gp = yF, yF.default = yF, KF.registerLazyResult(yF), vF.registerLazyResult(yF), gp
    }

    function wp() {
      if (yp) return Zp;
      yp = 1;
      let FF = function() {
          if (sp) return lp;
          sp = 1;
          let FF = Lp(),
            jF = Xp(),
            pF = (Vp(), Gp());
          const HF = dp();
          class oF {
            constructor(pF, oF, vF) {
              let WF;
              oF = oF.toString(), this.stringified = !1, this._processor = pF, this._css = oF, this._opts = vF, this._map = void 0;
              let tF = jF;
              this.result = new HF(this._processor, WF, this._opts), this.result.css = oF;
              let KF = this;
              Object.defineProperty(this.result, "root", {
                get: () => KF.root
              });
              let zF = new FF(tF, WF, this._opts, oF);
              if (zF.isMap()) {
                let [FF, jF] = zF.generate();
                FF && (this.result.css = FF), jF && (this.result.map = jF)
              } else zF.clearAnnotation(), this.result.css = zF.css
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
            then(FF, jF) {
              return this.async().then(FF, jF)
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
              let FF, jF = pF;
              try {
                FF = jF(this._css, this._opts)
              } catch (HF) {
                this.error = HF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return lp = oF, oF.default = oF, lp
        }(),
        jF = Sp(),
        pF = ap(),
        HF = Bp();
      class oF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let jF = [];
          for (let pF of FF)
            if (!0 === pF.postcss ? pF = pF() : pF.postcss && (pF = pF.postcss), "object" === typeof pF && Array.isArray(pF.plugins)) jF = jF.concat(pF.plugins);
            else if ("object" === typeof pF && pF.postcssPlugin) jF.push(pF);
          else if ("function" === typeof pF) jF.push(pF);
          else {
            if ("object" !== typeof pF || !pF.parse && !pF.stringify) throw new Error(pF + " is not a PostCSS plugin")
          }
          return jF
        }
        process(pF) {
          let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || HF.parser || HF.stringifier || HF.syntax ? new jF(this, pF, HF) : new FF(this, pF, HF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return Zp = oF, oF.default = oF, HF.registerProcessor(oF), pF.registerProcessor(oF), Zp
    }
    const cp = gj(function() {
      if (hp) return Dp;
      hp = 1;
      let FF = Dj(),
        jF = mp(),
        pF = Sp(),
        HF = fp(),
        oF = wp(),
        vF = Xp(),
        WF = function() {
          if (Rp) return Jp;
          Rp = 1;
          let FF = mp(),
            jF = Mp(),
            pF = xp(),
            HF = np(),
            oF = Tp(),
            vF = Bp(),
            WF = Up();

          function tF(KF, zF) {
            if (Array.isArray(KF)) return KF.map((FF => tF(FF)));
            let {
              inputs: CF,
              ...qF
            } = KF;
            if (CF) {
              zF = [];
              for (let FF of CF) {
                let pF = {
                  ...FF,
                  __proto__: oF.prototype
                };
                pF.map && (pF.map = {
                  ...pF.map,
                  __proto__: jF.prototype
                }), zF.push(pF)
              }
            }
            if (qF.nodes && (qF.nodes = KF.nodes.map((FF => tF(FF, zF)))), qF.source) {
              let {
                inputId: FF,
                ...jF
              } = qF.source;
              qF.source = jF, null != FF && (qF.source.input = zF[FF])
            }
            if ("root" === qF.type) return new vF(qF);
            if ("decl" === qF.type) return new FF(qF);
            if ("rule" === qF.type) return new WF(qF);
            if ("comment" === qF.type) return new pF(qF);
            if ("atrule" === qF.type) return new HF(qF);
            throw new Error("Unknown node type: " + KF.type)
          }
          return Jp = tF, tF.default = tF, Jp
        }(),
        tF = ap(),
        KF = Ep(),
        zF = xp(),
        CF = np(),
        qF = dp(),
        gF = Tp(),
        iF = Gp(),
        lF = Ap(),
        sF = Up(),
        ZF = Bp(),
        yF = Qp();

      function JF() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return 1 === jF.length && Array.isArray(jF[0]) && (jF = jF[0]), new oF(jF)
      }
      return JF.plugin = function(FF, jF) {
        let pF, HF = !1;

        function vF() {
          console && console.warn && !HF && (HF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let pF = jF(...arguments);
          return pF.postcssPlugin = FF, pF.postcssVersion = (new oF).version, pF
        }
        return Object.defineProperty(vF, "postcss", {
          get: () => (pF || (pF = vF()), pF)
        }), vF.process = function(FF, jF, pF) {
          return JF([vF(pF)]).process(FF, jF)
        }, vF
      }, JF.stringify = vF, JF.parse = iF, JF.fromJSON = WF, JF.list = lF, JF.comment = FF => new zF(FF), JF.atRule = FF => new CF(FF), JF.decl = FF => new jF(FF), JF.rule = FF => new sF(FF), JF.root = FF => new ZF(FF), JF.document = FF => new tF(FF), JF.CssSyntaxError = FF, JF.Declaration = jF, JF.aU = HF, JF.Processor = oF, JF.Document = tF, JF.Comment = zF, JF.Warning = KF, JF.AtRule = CF, JF.Result = qF, JF.Input = gF, JF.Rule = sF, JF.Root = ZF, JF.Node = yF, pF.registerPostcss(JF), Dp = JF, JF.default = JF, Dp
    }());
    cp.stringify, cp.fromJSON, cp.plugin, cp.parse, cp.list, cp.document, cp.comment, cp.atRule, cp.rule, cp.decl, cp.root, cp.CssSyntaxError, cp.Declaration, cp.aU, cp.Processor, cp.Document, cp.Comment, cp.Warning, cp.AtRule, cp.Result, cp.Input, cp.Rule, cp.Root, cp.Node;
    const rp = {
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

    function kp(FF, jF) {
      const pF = null == jF ? void 0 : jF.stylesWithHoverClass.get(FF);
      if (pF) return pF;
      let HF = FF;
      try {
        HF = cp([Cj, qj]).process(FF).css
      } catch (oF) {
        console.warn("Failed to adapt css for replay", oF)
      }
      return null == jF || jF.stylesWithHoverClass.set(FF, HF), HF
    }

    function Pp() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Np = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      FH = new WeakSet;

    function jH(FF) {
      if (FF.UNSAFE_allowUnprotectedRebuild) return;
      const jF = FF.doc.defaultView;
      if (jF && (!FH.has(FF.doc) || ! function(FF) {
          if (!FF || "IFRAME" !== FF.tagName) return !1;
          if (!("sandbox" in FF)) return !1;
          const jF = Array.from(FF.sandbox);
          return 1 === jF.length && "allow-same-origin" === jF[0]
        }(jF.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function pH(FF, jF, pF, HF) {
      const {
        doc: oF,
        hackCss: vF,
        cache: WF
      } = HF;
      FF.childNodes.length ? function(FF, jF, pF, HF) {
        const oF = [];
        for (const CF of FF.childNodes) CF.type === KF.Text && oF.push(CF);
        const vF = jF.split("/* rr_split */");
        for (; vF.length > 1 && vF.length > oF.length;) vF.splice(-2, 2, vF.slice(-2).join(""));
        let WF = "";
        pF && (WF = kp(vF.join(""), HF));
        let tF = 0,
          zF = -1;
        for (let KF = 0; KF < oF.length && KF !== vF.length; KF++) {
          const FF = oF[KF];
          let jF = vF[KF];
          const HF = KF < vF.length - 1 ? vF[KF + 1] : null;
          if (pF && HF) {
            let FF = tF,
              pF = HF.length;
            pF = Math.min(pF, 30);
            let oF = !1;
            for (; pF > 2; pF--) {
              const jF = HF.substring(0, pF),
                vF = WF.substring(tF).indexOf(jF);
              if (oF = -1 !== vF, oF) {
                FF += vF;
                break
              }
            }
            oF || (FF += jF.length), jF = WF.substring(tF, FF), tF = FF
          } else pF && (jF = WF.substring(tF)); - 1 !== zF && (jF = jF.substring(zF)), HF && (-1 !== zF || jF.endsWith("0p") && HF.startsWith("x")) && (zF = HF.indexOf("}"), -1 !== zF && (zF += 1, jF += HF.substring(0, zF))), FF.textContent = jF
        }
      }(FF, pF, vF, WF) : (vF && (pF = kp(pF, WF)), jF.appendChild(oF.createTextNode(pF)))
    }

    function HH(FF, jF) {
      var pF;
      const {
        doc: HF,
        hackCss: oF,
        cache: vF
      } = jF;
      switch (FF.type) {
        case KF.Document:
          return HF.implementation.createDocument(null, "", null);
        case KF.DocumentType:
          return HF.implementation.createDocumentType(FF.name || "html", FF.publicId, FF.systemId);
        case KF.Element: {
          const oF = function(FF) {
            let jF = rp[FF.tagName] ? rp[FF.tagName] : FF.tagName;
            return "link" === jF && FF.attributes._cssText && (jF = "style"), jF
          }(FF);
          let vF;
          FF.isSVG ? vF = HF.createElementNS("http://www.w3.org/2000/svg", oF) : (FF.isCustom && (null == (pF = HF.defaultView) ? void 0 : pF.customElements) && !HF.defaultView.customElements.get(FF.tagName) && HF.defaultView.customElements.define(FF.tagName, class extends HF.defaultView.HTMLElement {}), vF = HF.createElement(oF));
          const tF = {};
          for (const pF in FF.attributes) {
            if (!Object.prototype.hasOwnProperty.call(FF.attributes, pF)) continue;
            let KF = FF.attributes[pF];
            if (("option" !== oF || "selected" !== pF || !1 !== KF) && null !== KF)
              if (!0 === KF && (KF = ""), pF.startsWith("rr_")) tF[pF] = KF;
              else {
                if ("string" !== typeof KF);
                else {
                  if ("style" === oF && "_cssText" === pF) {
                    pH(FF, vF, KF, jF);
                    continue
                  }
                  if ("textarea" === oF && "value" === pF) {
                    vF.appendChild(HF.createTextNode(KF)), FF.childNodes = [];
                    continue
                  }
                }
                try {
                  if (FF.isSVG && "xlink:href" === pF) vF.setAttributeNS("http://www.w3.org/1999/xlink", pF, KF.toString());
                  else if ("onload" === pF || "onclick" === pF || "onmouse" === pF.substring(0, 7)) vF.setAttribute("_" + pF, KF.toString());
                  else {
                    if ("meta" === oF && "Content-Security-Policy" === FF.attributes["http-equiv"] && "content" === pF) {
                      vF.setAttribute("csp-content", KF.toString());
                      continue
                    }
                    "link" === oF && ("preload" === FF.attributes.rel && "script" === FF.attributes.as || "modulepreload" === FF.attributes.rel) || "link" === oF && "prefetch" === FF.attributes.rel && "string" === typeof FF.attributes.href && "js" === LF(FF.attributes.href) || ("img" === oF && FF.attributes.srcset && FF.attributes.rr_dataURL ? vF.setAttribute("rrweb-original-srcset", FF.attributes.srcset) : vF.setAttribute(pF, KF.toString()))
                  }
                } catch (WF) {}
              }
          }
          for (const jF in tF) {
            const pF = tF[jF];
            if ("canvas" === oF && "rr_dataURL" === jF) {
              const FF = HF.createElement("img");
              FF.onload = () => {
                const jF = vF.getContext("2d");
                jF && jF.drawImage(FF, 0, 0, FF.width, FF.height)
              }, FF.src = pF.toString(), vF.RRNodeType && (vF.rr_dataURL = pF.toString())
            } else if ("img" === oF && "rr_dataURL" === jF) {
              const jF = vF;
              jF.currentSrc.startsWith("data:") || (jF.setAttribute("rrweb-original-src", FF.attributes.src), jF.src = pF.toString())
            }
            if ("rr_width" === jF) vF.style.setProperty("width", pF.toString());
            else if ("rr_height" === jF) vF.style.setProperty("height", pF.toString());
            else if ("rr_mediaCurrentTime" === jF && "number" === typeof pF) vF.currentTime = pF;
            else if ("rr_mediaState" === jF) switch (pF) {
              case "played":
                vF.play().catch((FF => console.warn("media playback error", FF)));
                break;
              case "paused":
                vF.pause()
            } else "rr_mediaPlaybackRate" === jF && "number" === typeof pF ? vF.playbackRate = pF : "rr_mediaMuted" === jF && "boolean" === typeof pF ? vF.muted = pF : "rr_mediaLoop" === jF && "boolean" === typeof pF ? vF.loop = pF : "rr_mediaVolume" === jF && "number" === typeof pF ? vF.volume = pF : "rr_open_mode" === jF && vF.setAttribute("rr_open_mode", pF)
          }
          if (FF.isShadowHost)
            if (vF.shadowRoot)
              for (; vF.shadowRoot.firstChild;) vF.shadowRoot.removeChild(vF.shadowRoot.firstChild);
            else vF.attachShadow({
              mode: "open"
            });
          return "input" !== oF && "textarea" !== oF || vF.setAttribute("autocomplete", "off"), vF
        }
        case KF.Text:
          return FF.isStyle && oF ? HF.createTextNode(kp(FF.textContent, vF)) : HF.createTextNode(FF.textContent);
        case KF.CDATA:
          return HF.createCDATASection(FF.textContent);
        case KF.Comment:
          return HF.createComment(FF.textContent);
        default:
          return null
      }
    }

    function oH(FF, jF) {
      const {
        doc: pF,
        mirror: HF,
        skipChild: oF = !1,
        hackCss: vF = !0,
        afterAppend: WF,
        cache: tF
      } = jF;
      if (HF.has(FF.id)) {
        const jF = HF.woF(FF.id),
          pF = HF.getMeta(jF);
        if (CF = FF, (zF = pF) && CF && zF.type === CF.type && (zF.type === KF.Document ? zF.compatMode === CF.compatMode : zF.type === KF.DocumentType ? zF.name === CF.name && zF.publicId === CF.publicId && zF.systemId === CF.systemId : zF.type === KF.Comment || zF.type === KF.Text || zF.type === KF.CDATA ? zF.textContent === CF.textContent : zF.type === KF.Element && zF.tagName === CF.tagName && JSON.stringify(zF.attributes) === JSON.stringify(CF.attributes) && zF.isSVG === CF.isSVG && zF.needBlock === CF.needBlock)) return HF.woF(FF.id)
      }
      var zF, CF;
      let qF = HH(FF, {
        doc: pF,
        hackCss: vF,
        cache: tF
      });
      if (!qF) return null;
      if (FF.rootId && HF.woF(FF.rootId) !== pF && HF.replace(FF.rootId, pF), FF.type === KF.Document && (pF.close(), pF.open(), "BackCompat" === FF.compatMode && FF.childNodes && FF.childNodes[0].type !== KF.DocumentType && (FF.childNodes[0].type === KF.Element && "xmlns" in FF.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === FF.childNodes[0].attributes.xmlns ? pF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : pF.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), qF = pF), HF.add(qF, FF), (FF.type === KF.Document || FF.type === KF.Element) && !oF)
        for (const gF of FF.childNodes) {
          const jF = oH(gF, {
            doc: pF,
            mirror: HF,
            skipChild: !1,
            hackCss: vF,
            afterAppend: WF,
            cache: tF
          });
          if (jF) {
            if (gF.isShadow && DF(qF) && qF.shadowRoot) qF.shadowRoot.appendChild(jF);
            else if (FF.type === KF.Document && gF.type == KF.Element) {
              const FF = jF;
              let pF = null;
              FF.childNodes.forEach((FF => {
                "BODY" === FF.nodeName && (pF = FF)
              })), pF ? (FF.removeChild(pF), qF.appendChild(jF), FF.appendChild(pF)) : qF.appendChild(jF)
            } else qF.appendChild(jF);
            WF && WF(jF, gF.id)
          } else console.warn("Failed to rebuild", gF)
        }
      return qF
    }

    function vH(FF, jF) {
      jH(jF);
      const {
        doc: pF,
        onVisit: HF,
        hackCss: oF = !0,
        afterAppend: vF,
        cache: WF,
        mirror: tF = new XF
      } = jF, zF = oH(FF, {
        doc: pF,
        mirror: tF,
        skipChild: !1,
        hackCss: oF,
        afterAppend: vF,
        cache: WF
      });
      return function(FF, jF) {
        for (const HF of FF.getIds()) FF.has(HF) && (pF = FF.woF(HF), jF(pF));
        var pF
      }(tF, (FF => {
        HF && HF(FF),
          function(FF, jF) {
            const pF = jF.getMeta(FF);
            if ((null == pF ? void 0 : pF.type) !== KF.Element) return;
            const HF = FF;
            for (const oF in pF.attributes) {
              if (!Object.prototype.hasOwnProperty.call(pF.attributes, oF) || !oF.startsWith("rr_")) continue;
              const FF = pF.attributes[oF];
              "rr_scrollLeft" === oF && (HF.scrollLeft = FF), "rr_scrollTop" === oF && (HF.scrollTop = FF)
            }
          }(FF, tF)
      })), zF
    }
    var WH = Object.defineProperty,
      tH = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? WH(FF, jF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: pF
      }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF),
      KH = Object.defineProperty,
      zH = (FF, jF, pF) => ((FF, jF, pF) => jF in FF ? KH(FF, jF, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: pF
      }) : FF[jF] = pF)(FF, "symbol" !== typeof jF ? jF + "" : jF, pF);
    Date.now().toString();
    let CH = class {
      constructor() {
        zH(this, "idNodeMap", new Map), zH(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var jF;
        if (!FF) return -1;
        return (null == (jF = this.getMeta(FF)) ? void 0 : jF.id) ?? -1
      }
      woF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const jF = this.getId(FF);
        this.idNodeMap.delete(jF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, jF) {
        const pF = jF.id;
        this.idNodeMap.set(pF, FF), this.nodeMetaMap.set(FF, jF)
      }
      replace(FF, jF) {
        const pF = this.woF(FF);
        if (pF) {
          const FF = this.nodeMetaMap.get(pF);
          FF && this.nodeMetaMap.set(jF, FF)
        }
        this.idNodeMap.set(FF, jF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function qH(FF) {
      return FF && FF.__esModule && Object.prototype.hasOwnProperty.call(FF, "default") ? FF.default : FF
    }

    function gH(FF) {
      if (FF.__esModule) return FF;
      var jF = FF.default;
      if ("function" == typeof jF) {
        var pF = function FF() {
          return this instanceof FF ? Reflect.construct(jF, arguments, this.constructor) : jF.apply(this, arguments)
        };
        pF.prototype = jF.prototype
      } else pF = {};
      return Object.defineProperty(pF, "__esModule", {
        value: !0
      }), Object.keys(FF).forEach((function(jF) {
        var HF = Object.getOwnPropertyDescriptor(FF, jF);
        Object.defineProperty(pF, jF, HF.get ? HF : {
          enumerable: !0,
          get: function() {
            return FF[jF]
          }
        })
      })), pF
    }
    var iH, lH = {
      exports: {}
    };

    function sH() {
      if (iH) return lH.exports;
      iH = 1;
      var FF = String,
        jF = function() {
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
      return lH.exports = jF(), lH.exports.createColors = jF, lH.exports
    }
    const ZH = gH(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var yH, JH;

    function RH() {
      if (JH) return yH;
      JH = 1;
      let FF = sH(),
        jF = ZH;
      class pF extends Error {
        constructor(FF, jF, HF, oF, vF, WF) {
          super(FF), this.name = "CssSyntaxError", this.reason = FF, vF && (this.file = vF), oF && (this.source = oF), WF && (this.plugin = WF), "undefined" !== typeof jF && "undefined" !== typeof HF && ("number" === typeof jF ? (this.line = jF, this.column = HF) : (this.line = jF.line, this.column = jF.column, this.endLine = HF.line, this.endColumn = HF.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, pF)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(pF) {
          if (!this.source) return "";
          let HF = this.source;
          null == pF && (pF = FF.isColorSupported), jF && pF && (HF = jF(HF));
          let oF, vF, WF = HF.split(/\r?\n/),
            tF = Math.max(this.line - 3, 0),
            KF = Math.min(this.line + 2, WF.length),
            zF = String(KF).length;
          if (pF) {
            let {
              bold: jF,
              gray: pF,
              red: HF
            } = FF.createColors(!0);
            oF = FF => jF(HF(FF)), vF = FF => pF(FF)
          } else oF = vF = FF => FF;
          return WF.slice(tF, KF).map(((FF, jF) => {
            let pF = tF + 1 + jF,
              HF = " " + (" " + pF).slice(-zF) + " | ";
            if (pF === this.line) {
              let jF = vF(HF.replace(/\d/g, " ")) + FF.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return oF(">") + vF(HF) + FF + "\n " + jF + oF("^")
            }
            return " " + vF(HF) + FF
          })).join("\n")
        }
        toString() {
          let FF = this.showSourceCode();
          return FF && (FF = "\n\n" + FF + "\n"), this.name + ": " + this.message + FF
        }
      }
      return yH = pF, pF.default = pF, yH
    }
    var DH, hH, bH, OH, YH, XH, QH, mH, IH, MH, TH, LH, xH, fH, aH, VH, EH, dH, nH, BH, AH, UH, eH, GH, SH, wH, cH, uH, rH, kH, PH, NH, Fo, jo, po, Ho, oo, vo, Wo, to, Ko, zo, Co, qo, go, io, so, Zo, yo, Jo, Ro, Do, ho, bo = {};

    function Oo() {
      return DH || (DH = 1, bo.isClean = Symbol("isClean"), bo.my = Symbol("my")), bo
    }

    function Yo() {
      if (bH) return hH;
      bH = 1;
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
      class jF {
        constructor(FF) {
          this.builder = FF
        }
        atrule(FF, jF) {
          let pF = "@" + FF.name,
            HF = FF.params ? this.rawValue(FF, "params") : "";
          if ("undefined" !== typeof FF.raws.afterName ? pF += FF.raws.afterName : HF && (pF += " "), FF.nodes) this.block(FF, pF + HF);
          else {
            let oF = (FF.raws.between || "") + (jF ? ";" : "");
            this.builder(pF + HF + oF, FF)
          }
        }
        beforeAfter(FF, jF) {
          let pF;
          pF = "decl" === FF.type ? this.raw(FF, null, "beforeDecl") : "comment" === FF.type ? this.raw(FF, null, "beforeComment") : "before" === jF ? this.raw(FF, null, "beforeRule") : this.raw(FF, null, "beforeClose");
          let HF = FF.parent,
            oF = 0;
          for (; HF && "root" !== HF.type;) oF += 1, HF = HF.parent;
          if (pF.includes("\n")) {
            let jF = this.raw(FF, null, "indent");
            if (jF.length)
              for (let FF = 0; FF < oF; FF++) pF += jF
          }
          return pF
        }
        block(FF, jF) {
          let pF, HF = this.raw(FF, "between", "beforeOpen");
          this.builder(jF + HF + "{", FF, "start"), FF.nodes && FF.nodes.length ? (this.body(FF), pF = this.raw(FF, "after")) : pF = this.raw(FF, "after", "emptyBody"), pF && this.builder(pF), this.builder("}", FF, "end")
        }
        body(FF) {
          let jF = FF.nodes.length - 1;
          for (; jF > 0 && "comment" === FF.nodes[jF].type;) jF -= 1;
          let pF = this.raw(FF, "semicolon");
          for (let HF = 0; HF < FF.nodes.length; HF++) {
            let oF = FF.nodes[HF],
              vF = this.raw(oF, "before");
            vF && this.builder(vF), this.stringify(oF, jF !== HF || pF)
          }
        }
        comment(FF) {
          let jF = this.raw(FF, "left", "commentLeft"),
            pF = this.raw(FF, "right", "commentRight");
          this.builder("/*" + jF + FF.text + pF + "*/", FF)
        }
        decl(FF, jF) {
          let pF = this.raw(FF, "between", "colon"),
            HF = FF.prop + pF + this.rawValue(FF, "value");
          FF.important && (HF += FF.raws.important || " !important"), jF && (HF += ";"), this.builder(HF, FF)
        }
        document(FF) {
          this.body(FF)
        }
        raw(jF, pF, HF) {
          let oF;
          if (HF || (HF = pF), pF && (oF = jF.raws[pF], "undefined" !== typeof oF)) return oF;
          let vF = jF.parent;
          if ("before" === HF) {
            if (!vF || "root" === vF.type && vF.first === jF) return "";
            if (vF && "document" === vF.type) return ""
          }
          if (!vF) return FF[HF];
          let WF = jF.root();
          if (WF.rawCache || (WF.rawCache = {}), "undefined" !== typeof WF.rawCache[HF]) return WF.rawCache[HF];
          if ("before" === HF || "after" === HF) return this.beforeAfter(jF, HF);
          {
            let FF = "raw" + ((tF = HF)[0].toUpperCase() + tF.slice(1));
            this[FF] ? oF = this[FF](WF, jF) : WF.walk((FF => {
              if (oF = FF.raws[pF], "undefined" !== typeof oF) return !1
            }))
          }
          var tF;
          return "undefined" === typeof oF && (oF = FF[HF]), WF.rawCache[HF] = oF, oF
        }
        rawBeforeClose(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length > 0 && "undefined" !== typeof FF.raws.after) return jF = FF.raws.after, jF.includes("\n") && (jF = jF.replace(/[^\n]+$/, "")), !1
          })), jF && (jF = jF.replace(/\S/g, "")), jF
        }
        rawBeforeComment(FF, jF) {
          let pF;
          return FF.walkComments((FF => {
            if ("undefined" !== typeof FF.raws.before) return pF = FF.raws.before, pF.includes("\n") && (pF = pF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof pF ? pF = this.raw(jF, null, "beforeDecl") : pF && (pF = pF.replace(/\S/g, "")), pF
        }
        rawBeforeDecl(FF, jF) {
          let pF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.before) return pF = FF.raws.before, pF.includes("\n") && (pF = pF.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof pF ? pF = this.raw(jF, null, "beforeRule") : pF && (pF = pF.replace(/\S/g, "")), pF
        }
        rawBeforeOpen(FF) {
          let jF;
          return FF.walk((FF => {
            if ("decl" !== FF.type && (jF = FF.raws.between, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawBeforeRule(FF) {
          let jF;
          return FF.walk((pF => {
            if (pF.nodes && (pF.parent !== FF || FF.first !== pF) && "undefined" !== typeof pF.raws.before) return jF = pF.raws.before, jF.includes("\n") && (jF = jF.replace(/[^\n]+$/, "")), !1
          })), jF && (jF = jF.replace(/\S/g, "")), jF
        }
        rawColon(FF) {
          let jF;
          return FF.walkDecls((FF => {
            if ("undefined" !== typeof FF.raws.between) return jF = FF.raws.between.replace(/[^\s:]/g, ""), !1
          })), jF
        }
        rawEmptyBody(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && 0 === FF.nodes.length && (jF = FF.raws.after, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawIndent(FF) {
          if (FF.raws.indent) return FF.raws.indent;
          let jF;
          return FF.walk((pF => {
            let HF = pF.parent;
            if (HF && HF !== FF && HF.parent && HF.parent === FF && "undefined" !== typeof pF.raws.before) {
              let FF = pF.raws.before.split("\n");
              return jF = FF[FF.length - 1], jF = jF.replace(/\S/g, ""), !1
            }
          })), jF
        }
        rawSemicolon(FF) {
          let jF;
          return FF.walk((FF => {
            if (FF.nodes && FF.nodes.length && "decl" === FF.last.type && (jF = FF.raws.semicolon, "undefined" !== typeof jF)) return !1
          })), jF
        }
        rawValue(FF, jF) {
          let pF = FF[jF],
            HF = FF.raws[jF];
          return HF && HF.value === pF ? HF.raw : pF
        }
        root(FF) {
          this.body(FF), FF.raws.after && this.builder(FF.raws.after)
        }
        rule(FF) {
          this.block(FF, this.rawValue(FF, "selector")), FF.raws.ownSemicolon && this.builder(FF.raws.ownSemicolon, FF, "end")
        }
        stringify(FF, jF) {
          if (!this[FF.type]) throw new Error("Unknown AST node type " + FF.type + ". Maybe you need to change PostCSS stringifier.");
          this[FF.type](FF, jF)
        }
      }
      return hH = jF, jF.default = jF, hH
    }

    function Xo() {
      if (YH) return OH;
      YH = 1;
      let FF = Yo();

      function jF(jF, pF) {
        new FF(pF).stringify(jF)
      }
      return OH = jF, jF.default = jF, OH
    }

    function Qo() {
      if (QH) return XH;
      QH = 1;
      let {
        isClean: FF,
        my: jF
      } = Oo(), pF = RH(), HF = Yo(), oF = Xo();

      function vF(FF, jF) {
        let pF = new FF.constructor;
        for (let HF in FF) {
          if (!Object.prototype.hasOwnProperty.call(FF, HF)) continue;
          if ("proxyCache" === HF) continue;
          let oF = FF[HF],
            WF = typeof oF;
          "parent" === HF && "object" === WF ? jF && (pF[HF] = jF) : "source" === HF ? pF[HF] = oF : Array.isArray(oF) ? pF[HF] = oF.map((FF => vF(FF, pF))) : ("object" === WF && null !== oF && (oF = vF(oF)), pF[HF] = oF)
        }
        return pF
      }
      class WF {
        constructor() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[FF] = !1, this[jF] = !0;
          for (let FF in pF)
            if ("nodes" === FF) {
              this.nodes = [];
              for (let jF of pF[FF]) "function" === typeof jF.clone ? this.append(jF.clone()) : this.append(jF)
            } else this[FF] = pF[FF]
        }
        addToError(FF) {
          if (FF.postcssNode = this, FF.stack && this.source && /\n\s{4}at /.test(FF.stack)) {
            let jF = this.source;
            FF.stack = FF.stack.replace(/\n\s{4}at /, `$&${jF.input.from}:${jF.start.line}:${jF.start.column}$&`)
          }
          return FF
        }
        after(FF) {
          return this.parent.insertAfter(this, FF), this
        }
        assign() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let jF in FF) this[jF] = FF[jF];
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
            jF = vF(this);
          for (let pF in FF) jF[pF] = FF[pF];
          return jF
        }
        cloneAfter() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jF = this.clone(FF);
          return this.parent.insertAfter(this, jF), jF
        }
        cloneBefore() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            jF = this.clone(FF);
          return this.parent.insertBefore(this, jF), jF
        }
        error(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: pF,
              start: HF
            } = this.rangeBy(jF);
            return this.source.input.error(FF, {
              column: HF.column,
              line: HF.line
            }, {
              column: pF.column,
              line: pF.line
            }, jF)
          }
          return new pF(FF)
        }
        getProxyProcessor() {
          return {
            get: (FF, jF) => "proxyOf" === jF ? FF : "root" === jF ? () => FF.root().toProxy() : FF[jF],
            set: (FF, jF, pF) => (FF[jF] === pF || (FF[jF] = pF, "prop" !== jF && "value" !== jF && "name" !== jF && "params" !== jF && "important" !== jF && "text" !== jF || FF.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[FF]) {
            this[FF] = !1;
            let jF = this;
            for (; jF = jF.parent;) jF[FF] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF + 1]
        }
        positionBy(FF, jF) {
          let pF = this.source.start;
          if (FF.index) pF = this.positionInside(FF.index, jF);
          else if (FF.word) {
            let HF = (jF = this.toString()).indexOf(FF.word); - 1 !== HF && (pF = this.positionInside(HF, jF))
          }
          return pF
        }
        positionInside(FF, jF) {
          let pF = jF || this.toString(),
            HF = this.source.start.column,
            oF = this.source.start.line;
          for (let vF = 0; vF < FF; vF++) "\n" === pF[vF] ? (HF = 1, oF += 1) : HF += 1;
          return {
            column: HF,
            line: oF
          }
        }
        prev() {
          if (!this.parent) return;
          let FF = this.parent.index(this);
          return this.parent.nodes[FF - 1]
        }
        rangeBy(FF) {
          let jF = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            pF = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: jF.column + 1,
              line: jF.line
            };
          if (FF.word) {
            let HF = this.toString(),
              oF = HF.indexOf(FF.word); - 1 !== oF && (jF = this.positionInside(oF, HF), pF = this.positionInside(oF + FF.word.length, HF))
          } else FF.start ? jF = {
            column: FF.start.column,
            line: FF.start.line
          } : FF.index && (jF = this.positionInside(FF.index)), FF.end ? pF = {
            column: FF.end.column,
            line: FF.end.line
          } : "number" === typeof FF.endIndex ? pF = this.positionInside(FF.endIndex) : FF.index && (pF = this.positionInside(FF.index + 1));
          return (pF.line < jF.line || pF.line === jF.line && pF.column <= jF.column) && (pF = {
            column: jF.column + 1,
            line: jF.line
          }), {
            end: pF,
            start: jF
          }
        }
        raw(FF, jF) {
          return (new HF).raw(this, FF, jF)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let HF = this,
              oF = !1;
            for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
            for (let FF of jF) FF === this ? oF = !0 : oF ? (this.parent.insertAfter(HF, FF), HF = FF) : this.parent.insertBefore(HF, FF);
            oF || this.remove()
          }
          return this
        }
        root() {
          let FF = this;
          for (; FF.parent && "document" !== FF.parent.type;) FF = FF.parent;
          return FF
        }
        toJSON(FF, jF) {
          let pF = {},
            HF = null == jF;
          jF = jF || new Map;
          let oF = 0;
          for (let vF in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vF)) continue;
            if ("parent" === vF || "proxyCache" === vF) continue;
            let FF = this[vF];
            if (Array.isArray(FF)) pF[vF] = FF.map((FF => "object" === typeof FF && FF.toJSON ? FF.toJSON(null, jF) : FF));
            else if ("object" === typeof FF && FF.toJSON) pF[vF] = FF.toJSON(null, jF);
            else if ("source" === vF) {
              let HF = jF.get(FF.input);
              null == HF && (HF = oF, jF.set(FF.input, oF), oF++), pF[vF] = {
                end: FF.end,
                inputId: HF,
                start: FF.start
              }
            } else pF[vF] = FF
          }
          return HF && (pF.inputs = [...jF.keys()].map((FF => FF.toJSON()))), pF
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : oF;
          FF.stringify && (FF = FF.stringify);
          let jF = "";
          return FF(this, (FF => {
            jF += FF
          })), jF
        }
        warn(FF, jF, pF) {
          let HF = {
            node: this
          };
          for (let oF in pF) HF[oF] = pF[oF];
          return FF.warn(jF, HF)
        }
        get proxyOf() {
          return this
        }
      }
      return XH = WF, WF.default = WF, XH
    }

    function mo() {
      if (IH) return mH;
      IH = 1;
      let FF = Qo();
      class jF extends FF {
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
      return mH = jF, jF.default = jF, mH
    }

    function Io() {
      if (TH) return MH;
      TH = 1;
      return MH = {
        nanoid: function() {
          let FF = "",
            jF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; jF--;) FF += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return FF
        },
        customAlphabet: function(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let pF = "",
              HF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jF;
            for (; HF--;) pF += FF[Math.random() * FF.length | 0];
            return pF
          }
        }
      }, MH
    }

    function Mo() {
      if (xH) return LH;
      xH = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = ZH, {
        existsSync: pF,
        readFileSync: HF
      } = ZH, {
        dirname: oF,
        join: vF
      } = ZH;
      class WF {
        constructor(FF, jF) {
          if (!1 === jF.map) return;
          this.loadAnnotation(FF), this.inline = this.startWith(this.annotation, "data:");
          let pF = jF.map ? jF.map.prev : void 0,
            HF = this.loadMap(jF.from, pF);
          !this.mapFile && jF.from && (this.mapFile = jF.from), this.mapFile && (this.root = oF(this.mapFile)), HF && (this.text = HF)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new FF(this.text)), this.consumerCache
        }
        decodeInline(FF) {
          if (/^data:application\/json;charset=utf-?8,/.test(FF) || /^data:application\/json,/.test(FF)) return decodeURIComponent(FF.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(FF) || /^data:application\/json;base64,/.test(FF)) return jF = FF.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(jF, "base64").toString() : window.atob(jF);
          var jF;
          let pF = FF.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + pF)
        }
        getAnnotationURL(FF) {
          return FF.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(FF) {
          return "object" === typeof FF && ("string" === typeof FF.mappings || "string" === typeof FF._mappings || Array.isArray(FF.sections))
        }
        loadAnnotation(FF) {
          let jF = FF.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!jF) return;
          let pF = FF.lastIndexOf(jF.pop()),
            HF = FF.indexOf("*/", pF);
          pF > -1 && HF > -1 && (this.annotation = this.getAnnotationURL(FF.substring(pF, HF)))
        }
        loadFile(FF) {
          if (this.root = oF(FF), pF(FF)) return this.mapFile = FF, HF(FF, "utf-8").toString().trim()
        }
        loadMap(pF, HF) {
          if (!1 === HF) return !1;
          if (HF) {
            if ("string" === typeof HF) return HF;
            if ("function" !== typeof HF) {
              if (HF instanceof FF) return jF.fromSourceMap(HF).toString();
              if (HF instanceof jF) return HF.toString();
              if (this.isMap(HF)) return JSON.stringify(HF);
              throw new Error("Unsupported previous source map format: " + HF.toString())
            } {
              let FF = HF(pF);
              if (FF) {
                let jF = this.loadFile(FF);
                if (!jF) throw new Error("Unable to load previous source map: " + FF.toString());
                return jF
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let FF = this.annotation;
              return pF && (FF = vF(oF(pF), FF)), this.loadFile(FF)
            }
          }
        }
        startWith(FF, jF) {
          return !!FF && FF.substr(0, jF.length) === jF
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return LH = WF, WF.default = WF, LH
    }

    function To() {
      if (aH) return fH;
      aH = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = ZH, {
        fileURLToPath: pF,
        pathToFileURL: HF
      } = ZH, {
        isAbsolute: oF,
        resolve: vF
      } = ZH, {
        nanoid: WF
      } = Io(), tF = ZH, KF = RH(), zF = Mo(), CF = Symbol("fromOffsetCache"), qF = Boolean(FF && jF), gF = Boolean(vF && oF);
      class iF {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === FF || "undefined" === typeof FF || "object" === typeof FF && !FF.toString) throw new Error(`PostCSS received ${FF} instead of CSS string`);
          if (this.css = FF.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, jF.from && (!gF || /^\w+:\/\//.test(jF.from) || oF(jF.from) ? this.file = jF.from : this.file = vF(jF.from)), gF && qF) {
            let FF = new zF(this.css, jF);
            if (FF.text) {
              this.map = FF;
              let jF = FF.consumer().file;
              !this.file && jF && (this.file = this.mapResolve(jF))
            }
          }
          this.file || (this.id = "<input css " + WF(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(FF, jF, pF) {
          let oF, vF, WF, tF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (jF && "object" === typeof jF) {
            let FF = jF,
              HF = pF;
            if ("number" === typeof FF.offset) {
              let HF = this.fromOffset(FF.offset);
              jF = HF.line, pF = HF.col
            } else jF = FF.line, pF = FF.column;
            if ("number" === typeof HF.offset) {
              let FF = this.fromOffset(HF.offset);
              vF = FF.line, WF = FF.col
            } else vF = HF.line, WF = HF.column
          } else if (!pF) {
            let FF = this.fromOffset(jF);
            jF = FF.line, pF = FF.col
          }
          let zF = this.origin(jF, pF, vF, WF);
          return oF = zF ? new KF(FF, void 0 === zF.endLine ? zF.line : {
            column: zF.column,
            line: zF.line
          }, void 0 === zF.endLine ? zF.column : {
            column: zF.endColumn,
            line: zF.endLine
          }, zF.source, zF.file, tF.plugin) : new KF(FF, void 0 === vF ? jF : {
            column: pF,
            line: jF
          }, void 0 === vF ? pF : {
            column: WF,
            line: vF
          }, this.css, this.file, tF.plugin), oF.input = {
            column: pF,
            endColumn: WF,
            endLine: vF,
            line: jF,
            source: this.css
          }, this.file && (HF && (oF.input.url = HF(this.file).toString()), oF.input.file = this.file), oF
        }
        fromOffset(FF) {
          let jF, pF;
          if (this[CF]) pF = this[CF];
          else {
            let FF = this.css.split("\n");
            pF = new Array(FF.length);
            let jF = 0;
            for (let HF = 0, oF = FF.length; HF < oF; HF++) pF[HF] = jF, jF += FF[HF].length + 1;
            this[CF] = pF
          }
          jF = pF[pF.length - 1];
          let HF = 0;
          if (FF >= jF) HF = pF.length - 1;
          else {
            let jF, oF = pF.length - 2;
            for (; HF < oF;)
              if (jF = HF + (oF - HF >> 1), FF < pF[jF]) oF = jF - 1;
              else {
                if (!(FF >= pF[jF + 1])) {
                  HF = jF;
                  break
                }
                HF = jF + 1
              }
          }
          return {
            col: FF - pF[HF] + 1,
            line: HF + 1
          }
        }
        mapResolve(FF) {
          return /^\w+:\/\//.test(FF) ? FF : vF(this.map.consumer().sourceRoot || this.map.root || ".", FF)
        }
        origin(FF, jF, vF, WF) {
          if (!this.map) return !1;
          let tF, KF, zF = this.map.consumer(),
            CF = zF.originalPositionFor({
              column: jF,
              line: FF
            });
          if (!CF.source) return !1;
          "number" === typeof vF && (tF = zF.originalPositionFor({
            column: WF,
            line: vF
          })), KF = oF(CF.source) ? HF(CF.source) : new URL(CF.source, this.map.consumer().sourceRoot || HF(this.map.mapFile));
          let qF = {
            column: CF.column,
            endColumn: tF && tF.column,
            endLine: tF && tF.line,
            line: CF.line,
            url: KF.toString()
          };
          if ("file:" === KF.protocol) {
            if (!pF) throw new Error("file: protocol is not available in this PostCSS build");
            qF.file = pF(KF)
          }
          let gF = zF.sourceContentFor(CF.source);
          return gF && (qF.source = gF), qF
        }
        toJSON() {
          let FF = {};
          for (let jF of ["hasBOM", "css", "file", "id"]) null != this[jF] && (FF[jF] = this[jF]);
          return this.map && (FF.map = {
            ...this.map
          }, FF.map.consumerCache && (FF.map.consumerCache = void 0)), FF
        }
        get from() {
          return this.file || this.id
        }
      }
      return fH = iF, iF.default = iF, tF && tF.registerInput && tF.registerInput(iF), fH
    }

    function Lo() {
      if (EH) return VH;
      EH = 1;
      let {
        SourceMapConsumer: FF,
        SourceMapGenerator: jF
      } = ZH, {
        dirname: pF,
        relative: HF,
        resolve: oF,
        sep: vF
      } = ZH, {
        pathToFileURL: WF
      } = ZH, tF = To(), KF = Boolean(FF && jF), zF = Boolean(pF && oF && HF && vF);
      return VH = class {
        constructor(FF, jF, pF, HF) {
          this.stringify = FF, this.mapOpts = pF.map || {}, this.root = jF, this.opts = pF, this.css = HF, this.originalCSS = HF, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let FF;
          FF = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let jF = "\n";
          this.css.includes("\r\n") && (jF = "\r\n"), this.css += jF + "/*# sourceMappingURL=" + FF + " */"
        }
        applyPrevMaps() {
          for (let jF of this.previous()) {
            let HF, oF = this.toUrl(this.path(jF.file)),
              vF = jF.root || pF(jF.file);
            !1 === this.mapOpts.sourcesContent ? (HF = new FF(jF.text), HF.sourcesContent && (HF.sourcesContent = null)) : HF = jF.consumer(), this.map.applySourceMap(HF, oF, this.toUrl(this.path(vF)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let FF;
              for (let jF = this.root.nodes.length - 1; jF >= 0; jF--) FF = this.root.nodes[jF], "comment" === FF.type && 0 === FF.text.indexOf("# sourceMappingURL=") && this.root.removeChild(jF)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), zF && KF && this.isMap()) return this.generateMap();
          {
            let FF = "";
            return this.stringify(this.root, (jF => {
              FF += jF
            })), [FF]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let FF = this.previous()[0].consumer();
            FF.file = this.outputFile(), this.map = jF.fromSourceMap(FF, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new jF({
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
          this.css = "", this.map = new jF({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let FF, pF, HF = 1,
            oF = 1,
            vF = "<no source>",
            WF = {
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
          this.stringify(this.root, ((jF, tF, KF) => {
            if (this.css += jF, tF && "end" !== KF && (WF.generated.line = HF, WF.generated.column = oF - 1, tF.source && tF.source.start ? (WF.source = this.sourcePath(tF), WF.original.line = tF.source.start.line, WF.original.column = tF.source.start.column - 1, this.map.addMapping(WF)) : (WF.source = vF, WF.original.line = 1, WF.original.column = 0, this.map.addMapping(WF))), FF = jF.match(/\n/g), FF ? (HF += FF.length, pF = jF.lastIndexOf("\n"), oF = jF.length - pF) : oF += jF.length, tF && "start" !== KF) {
              let FF = tF.parent || {
                raws: {}
              };
              ("decl" === tF.type || "atrule" === tF.type && !tF.nodes) && tF === FF.last && !FF.raws.semicolon || (tF.source && tF.source.end ? (WF.source = this.sourcePath(tF), WF.original.line = tF.source.end.line, WF.original.column = tF.source.end.column - 1, WF.generated.line = HF, WF.generated.column = oF - 2, this.map.addMapping(WF)) : (WF.source = vF, WF.original.line = 1, WF.original.column = 0, WF.generated.line = HF, WF.generated.column = oF - 1, this.map.addMapping(WF)))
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
          let jF = this.memoizedPaths.get(FF);
          if (jF) return jF;
          let vF = this.opts.to ? pF(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vF = pF(oF(vF, this.mapOpts.annotation)));
          let WF = HF(vF, FF);
          return this.memoizedPaths.set(FF, WF), WF
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((FF => {
              if (FF.source && FF.source.input.map) {
                let jF = FF.source.input.map;
                this.previousMaps.includes(jF) || this.previousMaps.push(jF)
              }
            }));
            else {
              let FF = new tF(this.originalCSS, this.opts);
              FF.map && this.previousMaps.push(FF.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let FF = {};
          if (this.root) this.root.walk((jF => {
            if (jF.source) {
              let pF = jF.source.input.from;
              if (pF && !FF[pF]) {
                FF[pF] = !0;
                let HF = this.usesFileUrls ? this.toFileUrl(pF) : this.toUrl(this.path(pF));
                this.map.setSourceContent(HF, jF.source.input.css)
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
          let jF = this.memoizedFileURLs.get(FF);
          if (jF) return jF;
          if (WF) {
            let jF = WF(FF).toString();
            return this.memoizedFileURLs.set(FF, jF), jF
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(FF) {
          let jF = this.memoizedURLs.get(FF);
          if (jF) return jF;
          "\\" === vF && (FF = FF.replace(/\\/g, "/"));
          let pF = encodeURI(FF).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(FF, pF), pF
        }
      }
    }

    function xo() {
      if (nH) return dH;
      nH = 1;
      let FF = Qo();
      class jF extends FF {
        constructor(FF) {
          super(FF), this.type = "comment"
        }
      }
      return dH = jF, jF.default = jF, dH
    }

    function fo() {
      if (AH) return BH;
      AH = 1;
      let FF, jF, pF, HF, {
          isClean: oF,
          my: vF
        } = Oo(),
        WF = mo(),
        tF = xo(),
        KF = Qo();

      function zF(FF) {
        return FF.map((FF => (FF.nodes && (FF.nodes = zF(FF.nodes)), delete FF.source, FF)))
      }

      function CF(FF) {
        if (FF[oF] = !1, FF.proxyOf.nodes)
          for (let jF of FF.proxyOf.nodes) CF(jF)
      }
      class qF extends KF {
        append() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          for (let HF of jF) {
            let FF = this.normalize(HF, this.last);
            for (let jF of FF) this.proxyOf.nodes.push(jF)
          }
          return this.markDirty(), this
        }
        cleanRaws(FF) {
          if (super.cleanRaws(FF), this.nodes)
            for (let jF of this.nodes) jF.cleanRaws(FF)
        }
        each(FF) {
          if (!this.proxyOf.nodes) return;
          let jF, pF, HF = this.getIterator();
          for (; this.indexes[HF] < this.proxyOf.nodes.length && (jF = this.indexes[HF], pF = FF(this.proxyOf.nodes[jF], jF), !1 !== pF);) this.indexes[HF] += 1;
          return delete this.indexes[HF], pF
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
            get: (FF, jF) => "proxyOf" === jF ? FF : FF[jF] ? "each" === jF || "string" === typeof jF && jF.startsWith("walk") ? function() {
              for (var pF = arguments.length, HF = new Array(pF), oF = 0; oF < pF; oF++) HF[oF] = arguments[oF];
              return FF[jF](...HF.map((FF => "function" === typeof FF ? (jF, pF) => FF(jF.toProxy(), pF) : FF)))
            } : "every" === jF || "some" === jF ? pF => FF[jF]((function(FF) {
              for (var jF = arguments.length, HF = new Array(jF > 1 ? jF - 1 : 0), oF = 1; oF < jF; oF++) HF[oF - 1] = arguments[oF];
              return pF(FF.toProxy(), ...HF)
            })) : "root" === jF ? () => FF.root().toProxy() : "nodes" === jF ? FF.nodes.map((FF => FF.toProxy())) : "first" === jF || "last" === jF ? FF[jF].toProxy() : FF[jF] : FF[jF],
            set: (FF, jF, pF) => (FF[jF] === pF || (FF[jF] = pF, "name" !== jF && "params" !== jF && "selector" !== jF || FF.markDirty()), !0)
          }
        }
        index(FF) {
          return "number" === typeof FF ? FF : (FF.proxyOf && (FF = FF.proxyOf), this.proxyOf.nodes.indexOf(FF))
        }
        insertAfter(FF, jF) {
          let pF, HF = this.index(FF),
            oF = this.normalize(jF, this.proxyOf.nodes[HF]).reverse();
          HF = this.index(FF);
          for (let vF of oF) this.proxyOf.nodes.splice(HF + 1, 0, vF);
          for (let vF in this.indexes) pF = this.indexes[vF], HF < pF && (this.indexes[vF] = pF + oF.length);
          return this.markDirty(), this
        }
        insertBefore(FF, jF) {
          let pF, HF = this.index(FF),
            oF = 0 === HF && "prepend",
            vF = this.normalize(jF, this.proxyOf.nodes[HF], oF).reverse();
          HF = this.index(FF);
          for (let WF of vF) this.proxyOf.nodes.splice(HF, 0, WF);
          for (let WF in this.indexes) pF = this.indexes[WF], HF <= pF && (this.indexes[WF] = pF + vF.length);
          return this.markDirty(), this
        }
        normalize(HF, KF) {
          if ("string" === typeof HF) HF = zF(FF(HF).nodes);
          else if ("undefined" === typeof HF) HF = [];
          else if (Array.isArray(HF)) {
            HF = HF.slice(0);
            for (let FF of HF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if ("root" === HF.type && "document" !== this.type) {
            HF = HF.nodes.slice(0);
            for (let FF of HF) FF.parent && FF.parent.removeChild(FF, "ignore")
          } else if (HF.type) HF = [HF];
          else if (HF.prop) {
            if ("undefined" === typeof HF.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof HF.value && (HF.value = String(HF.value)), HF = [new WF(HF)]
          } else if (HF.selector) HF = [new jF(HF)];
          else if (HF.name) HF = [new pF(HF)];
          else {
            if (!HF.text) throw new Error("Unknown node type in node creation");
            HF = [new tF(HF)]
          }
          return HF.map((FF => (FF[vF] || qF.rebuild(FF), (FF = FF.proxyOf).parent && FF.parent.removeChild(FF), FF[oF] && CF(FF), "undefined" === typeof FF.raws.before && KF && "undefined" !== typeof KF.raws.before && (FF.raws.before = KF.raws.before.replace(/\S/g, "")), FF.parent = this.proxyOf, FF)))
        }
        prepend() {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          jF = jF.reverse();
          for (let HF of jF) {
            let FF = this.normalize(HF, this.first, "prepend").reverse();
            for (let jF of FF) this.proxyOf.nodes.unshift(jF);
            for (let jF in this.indexes) this.indexes[jF] = this.indexes[jF] + FF.length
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
          let jF;
          FF = this.index(FF), this.proxyOf.nodes[FF].parent = void 0, this.proxyOf.nodes.splice(FF, 1);
          for (let pF in this.indexes) jF = this.indexes[pF], jF >= FF && (this.indexes[pF] = jF - 1);
          return this.markDirty(), this
        }
        replaceValues(FF, jF, pF) {
          return pF || (pF = jF, jF = {}), this.walkDecls((HF => {
            jF.props && !jF.props.includes(HF.prop) || jF.fast && !HF.value.includes(jF.fast) || (HF.value = HF.value.replace(FF, pF))
          })), this.markDirty(), this
        }
        some(FF) {
          return this.nodes.some(FF)
        }
        walk(FF) {
          return this.each(((jF, pF) => {
            let HF;
            try {
              HF = FF(jF, pF)
            } catch (oF) {
              throw jF.addToError(oF)
            }
            return !1 !== HF && jF.walk && (HF = jF.walk(FF)), HF
          }))
        }
        walkAtRules(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("atrule" === pF.type && FF.test(pF.name)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("atrule" === pF.type && pF.name === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("atrule" === FF.type) return jF(FF, pF)
          })))
        }
        walkComments(FF) {
          return this.walk(((jF, pF) => {
            if ("comment" === jF.type) return FF(jF, pF)
          }))
        }
        walkDecls(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("decl" === pF.type && FF.test(pF.prop)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("decl" === pF.type && pF.prop === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("decl" === FF.type) return jF(FF, pF)
          })))
        }
        walkRules(FF, jF) {
          return jF ? FF instanceof RegExp ? this.walk(((pF, HF) => {
            if ("rule" === pF.type && FF.test(pF.selector)) return jF(pF, HF)
          })) : this.walk(((pF, HF) => {
            if ("rule" === pF.type && pF.selector === FF) return jF(pF, HF)
          })) : (jF = FF, this.walk(((FF, pF) => {
            if ("rule" === FF.type) return jF(FF, pF)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return qF.registerParse = jF => {
        FF = jF
      }, qF.registerRule = FF => {
        jF = FF
      }, qF.registerAtRule = FF => {
        pF = FF
      }, qF.registerRoot = FF => {
        HF = FF
      }, BH = qF, qF.default = qF, qF.rebuild = FF => {
        "atrule" === FF.type ? Object.setPrototypeOf(FF, pF.prototype) : "rule" === FF.type ? Object.setPrototypeOf(FF, jF.prototype) : "decl" === FF.type ? Object.setPrototypeOf(FF, WF.prototype) : "comment" === FF.type ? Object.setPrototypeOf(FF, tF.prototype) : "root" === FF.type && Object.setPrototypeOf(FF, HF.prototype), FF[vF] = !0, FF.nodes && FF.nodes.forEach((FF => {
          qF.rebuild(FF)
        }))
      }, BH
    }

    function ao() {
      if (eH) return UH;
      eH = 1;
      let FF, jF, pF = fo();
      class HF extends pF {
        constructor(FF) {
          super({
            type: "document",
            ...FF
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new jF, this, pF).stringify()
        }
      }
      return HF.registerLazyResult = jF => {
        FF = jF
      }, HF.registerProcessor = FF => {
        jF = FF
      }, UH = HF, HF.default = HF, UH
    }

    function Vo() {
      if (SH) return GH;
      SH = 1;
      let FF = {};
      return GH = function(jF) {
        FF[jF] || (FF[jF] = !0, "undefined" !== typeof console && console.warn && console.warn(jF))
      }
    }

    function Eo() {
      if (cH) return wH;
      cH = 1;
      class FF {
        constructor(FF) {
          let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = FF, jF.node && jF.node.source) {
            let FF = jF.node.rangeBy(jF);
            this.line = FF.start.line, this.column = FF.start.column, this.endLine = FF.end.line, this.endColumn = FF.end.column
          }
          for (let pF in jF) this[pF] = jF[pF]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return wH = FF, FF.default = FF, wH
    }

    function no() {
      if (rH) return uH;
      rH = 1;
      let FF = Eo();
      class jF {
        constructor(FF, jF, pF) {
          this.processor = FF, this.messages = [], this.root = jF, this.opts = pF, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(jF) {
          let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          pF.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (pF.plugin = this.lastPlugin.postcssPlugin);
          let HF = new FF(jF, pF);
          return this.messages.push(HF), HF
        }
        warnings() {
          return this.messages.filter((FF => "warning" === FF.type))
        }
        get content() {
          return this.css
        }
      }
      return uH = jF, jF.default = jF, uH
    }

    function Bo() {
      if (Fo) return NH;
      Fo = 1;
      let FF = fo();
      class jF extends FF {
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
      return NH = jF, jF.default = jF, FF.registerAtRule(jF), NH
    }

    function Ao() {
      if (po) return jo;
      po = 1;
      let FF, jF, pF = fo();
      class HF extends pF {
        constructor(FF) {
          super(FF), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(FF, jF, pF) {
          let HF = super.normalize(FF);
          if (jF)
            if ("prepend" === pF) this.nodes.length > 1 ? jF.raws.before = this.nodes[1].raws.before : delete jF.raws.before;
            else if (this.first !== jF)
            for (let oF of HF) oF.raws.before = jF.raws.before;
          return HF
        }
        removeChild(FF, jF) {
          let pF = this.index(FF);
          return !jF && 0 === pF && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[pF].raws.before), super.removeChild(FF)
        }
        toResult() {
          let pF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new FF(new jF, this, pF).stringify()
        }
      }
      return HF.registerLazyResult = jF => {
        FF = jF
      }, HF.registerProcessor = FF => {
        jF = FF
      }, jo = HF, HF.default = HF, pF.registerRoot(HF), jo
    }

    function Uo() {
      if (oo) return Ho;
      oo = 1;
      let FF = {
        comma: jF => FF.split(jF, [","], !0),
        space: jF => FF.split(jF, [" ", "\n", "\t"]),
        split(FF, jF, pF) {
          let HF = [],
            oF = "",
            vF = !1,
            WF = 0,
            tF = !1,
            KF = "",
            zF = !1;
          for (let CF of FF) zF ? zF = !1 : "\\" === CF ? zF = !0 : tF ? CF === KF && (tF = !1) : '"' === CF || "'" === CF ? (tF = !0, KF = CF) : "(" === CF ? WF += 1 : ")" === CF ? WF > 0 && (WF -= 1) : 0 === WF && jF.includes(CF) && (vF = !0), vF ? ("" !== oF && HF.push(oF.trim()), oF = "", vF = !1) : oF += CF;
          return (pF || "" !== oF) && HF.push(oF.trim()), HF
        }
      };
      return Ho = FF, FF.default = FF, Ho
    }

    function eo() {
      if (Wo) return vo;
      Wo = 1;
      let FF = fo(),
        jF = Uo();
      class pF extends FF {
        constructor(FF) {
          super(FF), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return jF.comma(this.selector)
        }
        set selectors(FF) {
          let jF = this.selector ? this.selector.match(/,\s*/) : null,
            pF = jF ? jF[0] : "," + this.raw("between", "beforeOpen");
          this.selector = FF.join(pF)
        }
      }
      return vo = pF, pF.default = pF, FF.registerRule(pF), vo
    }

    function Go() {
      if (Ko) return to;
      Ko = 1;
      let FF = mo(),
        jF = function() {
          if (PH) return kH;
          PH = 1;
          const FF = "'".charCodeAt(0),
            jF = '"'.charCodeAt(0),
            pF = "\\".charCodeAt(0),
            HF = "/".charCodeAt(0),
            oF = "\n".charCodeAt(0),
            vF = " ".charCodeAt(0),
            WF = "\f".charCodeAt(0),
            tF = "\t".charCodeAt(0),
            KF = "\r".charCodeAt(0),
            zF = "[".charCodeAt(0),
            CF = "]".charCodeAt(0),
            qF = "(".charCodeAt(0),
            gF = ")".charCodeAt(0),
            iF = "{".charCodeAt(0),
            lF = "}".charCodeAt(0),
            sF = ";".charCodeAt(0),
            ZF = "*".charCodeAt(0),
            yF = ":".charCodeAt(0),
            JF = "@".charCodeAt(0),
            RF = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            DF = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            hF = /.[\r\n"'(/\\]/,
            bF = /[\da-f]/i;
          return kH = function(OF) {
            let YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              VF = OF.css.valueOf(),
              EF = aF.ignoreErrors,
              dF = VF.length,
              nF = 0,
              BF = [],
              AF = [];

            function UF(FF) {
              throw OF.error("Unclosed " + FF, nF)
            }
            return {
              back: function(FF) {
                AF.push(FF)
              },
              endOfFile: function() {
                return 0 === AF.length && nF >= dF
              },
              nextToken: function(OF) {
                if (AF.length) return AF.pop();
                if (nF >= dF) return;
                let aF = !!OF && OF.ignoreUnclosed;
                switch (YF = VF.charCodeAt(nF), YF) {
                  case oF:
                  case vF:
                  case tF:
                  case KF:
                  case WF:
                    XF = nF;
                    do {
                      XF += 1, YF = VF.charCodeAt(XF)
                    } while (YF === vF || YF === oF || YF === tF || YF === KF || YF === WF);
                    fF = ["space", VF.slice(nF, XF)], nF = XF - 1;
                    break;
                  case zF:
                  case CF:
                  case iF:
                  case lF:
                  case yF:
                  case sF:
                  case gF: {
                    let FF = String.fromCharCode(YF);
                    fF = [FF, FF, nF];
                    break
                  }
                  case qF:
                    if (LF = BF.length ? BF.pop()[1] : "", xF = VF.charCodeAt(nF + 1), "url" === LF && xF !== FF && xF !== jF && xF !== vF && xF !== oF && xF !== tF && xF !== WF && xF !== KF) {
                      XF = nF;
                      do {
                        if (MF = !1, XF = VF.indexOf(")", XF + 1), -1 === XF) {
                          if (EF || aF) {
                            XF = nF;
                            break
                          }
                          UF("bracket")
                        }
                        for (TF = XF; VF.charCodeAt(TF - 1) === pF;) TF -= 1, MF = !MF
                      } while (MF);
                      fF = ["brackets", VF.slice(nF, XF + 1), nF, XF], nF = XF
                    } else XF = VF.indexOf(")", nF + 1), mF = VF.slice(nF, XF + 1), -1 === XF || hF.test(mF) ? fF = ["(", "(", nF] : (fF = ["brackets", mF, nF, XF], nF = XF);
                    break;
                  case FF:
                  case jF:
                    QF = YF === FF ? "'" : '"', XF = nF;
                    do {
                      if (MF = !1, XF = VF.indexOf(QF, XF + 1), -1 === XF) {
                        if (EF || aF) {
                          XF = nF + 1;
                          break
                        }
                        UF("string")
                      }
                      for (TF = XF; VF.charCodeAt(TF - 1) === pF;) TF -= 1, MF = !MF
                    } while (MF);
                    fF = ["string", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  case JF:
                    RF.lastIndex = nF + 1, RF.test(VF), XF = 0 === RF.lastIndex ? VF.length - 1 : RF.lastIndex - 2, fF = ["at-word", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  case pF:
                    for (XF = nF, IF = !0; VF.charCodeAt(XF + 1) === pF;) XF += 1, IF = !IF;
                    if (YF = VF.charCodeAt(XF + 1), IF && YF !== HF && YF !== vF && YF !== oF && YF !== tF && YF !== KF && YF !== WF && (XF += 1, bF.test(VF.charAt(XF)))) {
                      for (; bF.test(VF.charAt(XF + 1));) XF += 1;
                      VF.charCodeAt(XF + 1) === vF && (XF += 1)
                    }
                    fF = ["word", VF.slice(nF, XF + 1), nF, XF], nF = XF;
                    break;
                  default:
                    YF === HF && VF.charCodeAt(nF + 1) === ZF ? (XF = VF.indexOf("*/", nF + 2) + 1, 0 === XF && (EF || aF ? XF = VF.length : UF("comment")), fF = ["comment", VF.slice(nF, XF + 1), nF, XF], nF = XF) : (DF.lastIndex = nF + 1, DF.test(VF), XF = 0 === DF.lastIndex ? VF.length - 1 : DF.lastIndex - 2, fF = ["word", VF.slice(nF, XF + 1), nF, XF], BF.push(fF), nF = XF)
                }
                return nF++, fF
              },
              position: function() {
                return nF
              }
            }
          }, kH
        }(),
        pF = xo(),
        HF = Bo(),
        oF = Ao(),
        vF = eo();
      const WF = {
        empty: !0,
        space: !0
      };
      return to = class {
        constructor(FF) {
          this.input = FF, this.root = new oF, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: FF,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(FF) {
          let jF, pF, oF, vF = new HF;
          vF.name = FF[1].slice(1), "" === vF.name && this.unnamedAtrule(vF, FF), this.init(vF, FF[2]);
          let WF = !1,
            tF = !1,
            KF = [],
            zF = [];
          for (; !this.tokenizer.endOfFile();) {
            if (jF = (FF = this.tokenizer.nextToken())[0], "(" === jF || "[" === jF ? zF.push("(" === jF ? ")" : "]") : "{" === jF && zF.length > 0 ? zF.push("}") : jF === zF[zF.length - 1] && zF.pop(), 0 === zF.length) {
              if (";" === jF) {
                vF.source.end = this.LJ(FF[2]), vF.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === jF) {
                tF = !0;
                break
              }
              if ("}" === jF) {
                if (KF.length > 0) {
                  for (oF = KF.length - 1, pF = KF[oF]; pF && "space" === pF[0];) pF = KF[--oF];
                  pF && (vF.source.end = this.LJ(pF[3] || pF[2]), vF.source.end.offset++)
                }
                this.end(FF);
                break
              }
              KF.push(FF)
            } else KF.push(FF);
            if (this.tokenizer.endOfFile()) {
              WF = !0;
              break
            }
          }
          vF.raws.between = this.spacesAndCommentsFromEnd(KF), KF.length ? (vF.raws.afterName = this.spacesAndCommentsFromStart(KF), this.raw(vF, "params", KF), WF && (FF = KF[KF.length - 1], vF.source.end = this.LJ(FF[3] || FF[2]), vF.source.end.offset++, this.spaces = vF.raws.between, vF.raws.between = "")) : (vF.raws.afterName = "", vF.params = ""), tF && (vF.nodes = [], this.current = vF)
        }
        checkMissedSemicolon(FF) {
          let jF = this.colon(FF);
          if (!1 === jF) return;
          let pF, HF = 0;
          for (let oF = jF - 1; oF >= 0 && (pF = FF[oF], "space" === pF[0] || (HF += 1, 2 !== HF)); oF--);
          throw this.input.error("Missed semicolon", "word" === pF[0] ? pF[3] + 1 : pF[2])
        }
        colon(FF) {
          let jF, pF, HF, oF = 0;
          for (let [vF, WF] of FF.entries()) {
            if (jF = WF, pF = jF[0], "(" === pF && (oF += 1), ")" === pF && (oF -= 1), 0 === oF && ":" === pF) {
              if (HF) {
                if ("word" === HF[0] && "progid" === HF[1]) continue;
                return vF
              }
              this.doubleColon(jF)
            }
            HF = jF
          }
          return !1
        }
        comment(FF) {
          let jF = new pF;
          this.init(jF, FF[2]), jF.source.end = this.LJ(FF[3] || FF[2]), jF.source.end.offset++;
          let HF = FF[1].slice(2, -2);
          if (/^\s*$/.test(HF)) jF.text = "", jF.raws.left = HF, jF.raws.right = "";
          else {
            let FF = HF.match(/^(\s*)([^]*\S)(\s*)$/);
            jF.text = FF[2], jF.raws.left = FF[1], jF.raws.right = FF[3]
          }
        }
        createTokenizer() {
          this.tokenizer = jF(this.input)
        }
        decl(jF, pF) {
          let HF = new FF;
          this.init(HF, jF[0][2]);
          let oF, vF = jF[jF.length - 1];
          for (";" === vF[0] && (this.semicolon = !0, jF.pop()), HF.source.end = this.LJ(vF[3] || vF[2] || function(FF) {
              for (let jF = FF.length - 1; jF >= 0; jF--) {
                let pF = FF[jF],
                  HF = pF[3] || pF[2];
                if (HF) return HF
              }
            }(jF)), HF.source.end.offset++;
            "word" !== jF[0][0];) 1 === jF.length && this.unknownWord(jF), HF.raws.before += jF.shift()[1];
          for (HF.source.start = this.LJ(jF[0][2]), HF.prop = ""; jF.length;) {
            let FF = jF[0][0];
            if (":" === FF || "space" === FF || "comment" === FF) break;
            HF.prop += jF.shift()[1]
          }
          for (HF.raws.between = ""; jF.length;) {
            if (oF = jF.shift(), ":" === oF[0]) {
              HF.raws.between += oF[1];
              break
            }
            "word" === oF[0] && /\w/.test(oF[1]) && this.unknownWord([oF]), HF.raws.between += oF[1]
          }
          "_" !== HF.prop[0] && "*" !== HF.prop[0] || (HF.raws.before += HF.prop[0], HF.prop = HF.prop.slice(1));
          let WF, tF = [];
          for (; jF.length && (WF = jF[0][0], "space" === WF || "comment" === WF);) tF.push(jF.shift());
          this.precheckMissedSemicolon(jF);
          for (let FF = jF.length - 1; FF >= 0; FF--) {
            if (oF = jF[FF], "!important" === oF[1].toLowerCase()) {
              HF.important = !0;
              let pF = this.stringFrom(jF, FF);
              pF = this.spacesFromEnd(jF) + pF, " !important" !== pF && (HF.raws.important = pF);
              break
            }
            if ("important" === oF[1].toLowerCase()) {
              let pF = jF.slice(0),
                oF = "";
              for (let jF = FF; jF > 0; jF--) {
                let FF = pF[jF][0];
                if (0 === oF.trim().indexOf("!") && "space" !== FF) break;
                oF = pF.pop()[1] + oF
              }
              0 === oF.trim().indexOf("!") && (HF.important = !0, HF.raws.important = oF, jF = pF)
            }
            if ("space" !== oF[0] && "comment" !== oF[0]) break
          }
          jF.some((FF => "space" !== FF[0] && "comment" !== FF[0])) && (HF.raws.between += tF.map((FF => FF[1])).join(""), tF = []), this.raw(HF, "value", tF.concat(jF), pF), HF.value.includes(":") && !pF && this.checkMissedSemicolon(jF)
        }
        doubleColon(FF) {
          throw this.input.error("Double colon", {
            offset: FF[2]
          }, {
            offset: FF[2] + FF[1].length
          })
        }
        emptyRule(FF) {
          let jF = new vF;
          this.init(jF, FF[2]), jF.selector = "", jF.raws.between = "", this.current = jF
        }
        end(FF) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.LJ(FF[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(FF)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.LJ(this.tokenizer.position())
        }
        freeSemicolon(FF) {
          if (this.spaces += FF[1], this.current.nodes) {
            let FF = this.current.nodes[this.current.nodes.length - 1];
            FF && "rule" === FF.type && !FF.raws.ownSemicolon && (FF.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        LJ(FF) {
          let jF = this.input.fromOffset(FF);
          return {
            column: jF.col,
            line: jF.line,
            offset: FF
          }
        }
        init(FF, jF) {
          this.current.push(FF), FF.source = {
            input: this.input,
            start: this.LJ(jF)
          }, FF.raws.before = this.spaces, this.spaces = "", "comment" !== FF.type && (this.semicolon = !1)
        }
        other(FF) {
          let jF = !1,
            pF = null,
            HF = !1,
            oF = null,
            vF = [],
            WF = FF[1].startsWith("--"),
            tF = [],
            KF = FF;
          for (; KF;) {
            if (pF = KF[0], tF.push(KF), "(" === pF || "[" === pF) oF || (oF = KF), vF.push("(" === pF ? ")" : "]");
            else if (WF && HF && "{" === pF) oF || (oF = KF), vF.push("}");
            else if (0 === vF.length) {
              if (";" === pF) {
                if (HF) return void this.decl(tF, WF);
                break
              }
              if ("{" === pF) return void this.rule(tF);
              if ("}" === pF) {
                this.tokenizer.back(tF.pop()), jF = !0;
                break
              }
              ":" === pF && (HF = !0)
            } else pF === vF[vF.length - 1] && (vF.pop(), 0 === vF.length && (oF = null));
            KF = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (jF = !0), vF.length > 0 && this.unclosedBracket(oF), jF && HF) {
            if (!WF)
              for (; tF.length && (KF = tF[tF.length - 1][0], "space" === KF || "comment" === KF);) this.tokenizer.back(tF.pop());
            this.decl(tF, WF)
          } else this.unknownWord(tF)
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
        raw(FF, jF, pF, HF) {
          let oF, vF, tF, KF, zF = pF.length,
            CF = "",
            qF = !0;
          for (let gF = 0; gF < zF; gF += 1) oF = pF[gF], vF = oF[0], "space" !== vF || gF !== zF - 1 || HF ? "comment" === vF ? (KF = pF[gF - 1] ? pF[gF - 1][0] : "empty", tF = pF[gF + 1] ? pF[gF + 1][0] : "empty", WF[KF] || WF[tF] || "," === CF.slice(-1) ? qF = !1 : CF += oF[1]) : CF += oF[1] : qF = !1;
          if (!qF) {
            let HF = pF.reduce(((FF, jF) => FF + jF[1]), "");
            FF.raws[jF] = {
              raw: HF,
              value: CF
            }
          }
          FF[jF] = CF
        }
        rule(FF) {
          FF.pop();
          let jF = new vF;
          this.init(jF, FF[0][2]), jF.raws.between = this.spacesAndCommentsFromEnd(FF), this.raw(jF, "selector", FF), this.current = jF
        }
        spacesAndCommentsFromEnd(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[FF.length - 1][0], "space" === jF || "comment" === jF);) pF = FF.pop()[1] + pF;
          return pF
        }
        spacesAndCommentsFromStart(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[0][0], "space" === jF || "comment" === jF);) pF += FF.shift()[1];
          return pF
        }
        spacesFromEnd(FF) {
          let jF, pF = "";
          for (; FF.length && (jF = FF[FF.length - 1][0], "space" === jF);) pF = FF.pop()[1] + pF;
          return pF
        }
        stringFrom(FF, jF) {
          let pF = "";
          for (let HF = jF; HF < FF.length; HF++) pF += FF[HF][1];
          return FF.splice(jF, FF.length - jF), pF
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
        unnamedAtrule(FF, jF) {
          throw this.input.error("At-rule without name", {
            offset: jF[2]
          }, {
            offset: jF[2] + jF[1].length
          })
        }
      }
    }

    function So() {
      if (Co) return zo;
      Co = 1;
      let FF = fo(),
        jF = Go(),
        pF = To();

      function HF(FF, HF) {
        let oF = new pF(FF, HF),
          vF = new jF(oF);
        try {
          vF.parse()
        } catch (WF) {
          throw WF
        }
        return vF.root
      }
      return zo = HF, HF.default = HF, FF.registerParse(HF), zo
    }

    function wo() {
      if (go) return qo;
      go = 1;
      let {
        isClean: FF,
        my: jF
      } = Oo(), pF = Lo(), HF = Xo(), oF = fo(), vF = ao(), WF = (Vo(), no()), tF = So(), KF = Ao();
      const zF = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        CF = {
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
        qF = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function gF(FF) {
        return "object" === typeof FF && "function" === typeof FF.then
      }

      function iF(FF) {
        let jF = !1,
          pF = zF[FF.type];
        return "decl" === FF.type ? jF = FF.prop.toLowerCase() : "atrule" === FF.type && (jF = FF.name.toLowerCase()), jF && FF.append ? [pF, pF + "-" + jF, 0, pF + "Exit", pF + "Exit-" + jF] : jF ? [pF, pF + "-" + jF, pF + "Exit", pF + "Exit-" + jF] : FF.append ? [pF, 0, pF + "Exit"] : [pF, pF + "Exit"]
      }

      function lF(FF) {
        let jF;
        return jF = "document" === FF.type ? ["Document", 0, "DocumentExit"] : "root" === FF.type ? ["Root", 0, "RootExit"] : iF(FF), {
          eventIndex: 0,
          events: jF,
          iterator: 0,
          node: FF,
          visitorIndex: 0,
          visitors: []
        }
      }

      function sF(jF) {
        return jF[FF] = !1, jF.nodes && jF.nodes.forEach((FF => sF(FF))), jF
      }
      let ZF = {};
      class yF {
        constructor(FF, pF, HF) {
          let vF;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof pF || null === pF || "root" !== pF.type && "document" !== pF.type)
            if (pF instanceof yF || pF instanceof WF) vF = sF(pF.root), pF.map && ("undefined" === typeof HF.map && (HF.map = {}), HF.map.inline || (HF.map.inline = !1), HF.map.prev = pF.map);
            else {
              let FF = tF;
              HF.syntax && (FF = HF.syntax.parse), HF.parser && (FF = HF.parser), FF.parse && (FF = FF.parse);
              try {
                vF = FF(pF, HF)
              } catch (KF) {
                this.processed = !0, this.error = KF
              }
              vF && !vF[jF] && oF.rebuild(vF)
            }
          else vF = sF(pF);
          this.result = new WF(FF, vF, HF), this.helpers = {
            ...ZF,
            postcss: ZF,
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
        handleError(FF, jF) {
          let pF = this.result.lastPlugin;
          try {
            jF && jF.addToError(FF), this.error = FF, "CssSyntaxError" !== FF.name || FF.plugin ? pF.postcssVersion : (FF.plugin = pF.postcssPlugin, FF.setMessage())
          } catch (HF) {
            console && console.error && console.error(HF)
          }
          return FF
        }
        prepareVisitors() {
          this.listeners = {};
          let FF = (FF, jF, pF) => {
            this.listeners[jF] || (this.listeners[jF] = []), this.listeners[jF].push([FF, pF])
          };
          for (let jF of this.plugins)
            if ("object" === typeof jF)
              for (let pF in jF) {
                if (!CF[pF] && /^[A-Z]/.test(pF)) throw new Error(`Unknown event ${pF} in ${jF.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!qF[pF])
                  if ("object" === typeof jF[pF])
                    for (let HF in jF[pF]) FF(jF, "*" === HF ? pF : pF + "-" + HF.toLowerCase(), jF[pF][HF]);
                  else "function" === typeof jF[pF] && FF(jF, pF, jF[pF])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let FF = 0; FF < this.plugins.length; FF++) {
            let pF = this.plugins[FF],
              HF = this.runOnRoot(pF);
            if (gF(HF)) try {
              await HF
            } catch (jF) {
              throw this.handleError(jF)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jF = this.result.root;
            for (; !jF[FF];) {
              jF[FF] = !0;
              let HF = [lF(jF)];
              for (; HF.length > 0;) {
                let FF = this.visitTick(HF);
                if (gF(FF)) try {
                  await FF
                } catch (pF) {
                  let FF = HF[HF.length - 1].node;
                  throw this.handleError(pF, FF)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [FF, HF] of this.listeners.OnceExit) {
                this.result.lastPlugin = FF;
                try {
                  if ("document" === jF.type) {
                    let FF = jF.nodes.map((FF => HF(FF, this.helpers)));
                    await Promise.all(FF)
                  } else await HF(jF, this.helpers)
                } catch (pF) {
                  throw this.handleError(pF)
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
                let jF = this.result.root.nodes.map((jF => FF.Once(jF, this.helpers)));
                return gF(jF[0]) ? Promise.all(jF) : jF
              }
              return FF.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof FF) return FF(this.result.root, this.result)
          } catch (jF) {
            throw this.handleError(jF)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let FF = this.result.opts,
            jF = HF;
          FF.syntax && (jF = FF.syntax.stringify), FF.stringifier && (jF = FF.stringifier), jF.stringify && (jF = jF.stringify);
          let oF = new pF(jF, this.result.root, this.result.opts).generate();
          return this.result.css = oF[0], this.result.map = oF[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let FF of this.plugins) {
            if (gF(this.runOnRoot(FF))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let jF = this.result.root;
            for (; !jF[FF];) jF[FF] = !0, this.walkSync(jF);
            if (this.listeners.OnceExit)
              if ("document" === jF.type)
                for (let FF of jF.nodes) this.visitSync(this.listeners.OnceExit, FF);
              else this.visitSync(this.listeners.OnceExit, jF)
          }
          return this.result
        }
        then(FF, jF) {
          return this.async().then(FF, jF)
        }
        toString() {
          return this.css
        }
        visitSync(FF, jF) {
          for (let [HF, oF] of FF) {
            let FF;
            this.result.lastPlugin = HF;
            try {
              FF = oF(jF, this.helpers)
            } catch (pF) {
              throw this.handleError(pF, jF.proxyOf)
            }
            if ("root" !== jF.type && "document" !== jF.type && !jF.parent) return !0;
            if (gF(FF)) throw this.getAsyncError()
          }
        }
        visitTick(jF) {
          let pF = jF[jF.length - 1],
            {
              node: HF,
              visitors: oF
            } = pF;
          if ("root" !== HF.type && "document" !== HF.type && !HF.parent) return void jF.pop();
          if (oF.length > 0 && pF.visitorIndex < oF.length) {
            let [FF, jF] = oF[pF.visitorIndex];
            pF.visitorIndex += 1, pF.visitorIndex === oF.length && (pF.visitors = [], pF.visitorIndex = 0), this.result.lastPlugin = FF;
            try {
              return jF(HF.toProxy(), this.helpers)
            } catch (WF) {
              throw this.handleError(WF, HF)
            }
          }
          if (0 !== pF.iterator) {
            let oF, vF = pF.iterator;
            for (; oF = HF.nodes[HF.indexes[vF]];)
              if (HF.indexes[vF] += 1, !oF[FF]) return oF[FF] = !0, void jF.push(lF(oF));
            pF.iterator = 0, delete HF.indexes[vF]
          }
          let vF = pF.events;
          for (; pF.eventIndex < vF.length;) {
            let jF = vF[pF.eventIndex];
            if (pF.eventIndex += 1, 0 === jF) return void(HF.nodes && HF.nodes.length && (HF[FF] = !0, pF.iterator = HF.getIterator()));
            if (this.listeners[jF]) return void(pF.visitors = this.listeners[jF])
          }
          jF.pop()
        }
        walkSync(jF) {
          jF[FF] = !0;
          let pF = iF(jF);
          for (let HF of pF)
            if (0 === HF) jF.nodes && jF.each((jF => {
              jF[FF] || this.walkSync(jF)
            }));
            else {
              let FF = this.listeners[HF];
              if (FF && this.visitSync(FF, jF.toProxy())) return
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
      return yF.registerPostcss = FF => {
        ZF = FF
      }, qo = yF, yF.default = yF, KF.registerLazyResult(yF), vF.registerLazyResult(yF), qo
    }

    function co() {
      if (yo) return Zo;
      yo = 1;
      let FF = function() {
          if (so) return io;
          so = 1;
          let FF = Lo(),
            jF = Xo(),
            pF = (Vo(), So());
          const HF = no();
          class oF {
            constructor(pF, oF, vF) {
              let WF;
              oF = oF.toString(), this.stringified = !1, this._processor = pF, this._css = oF, this._opts = vF, this._map = void 0;
              let tF = jF;
              this.result = new HF(this._processor, WF, this._opts), this.result.css = oF;
              let KF = this;
              Object.defineProperty(this.result, "root", {
                get: () => KF.root
              });
              let zF = new FF(tF, WF, this._opts, oF);
              if (zF.isMap()) {
                let [FF, jF] = zF.generate();
                FF && (this.result.css = FF), jF && (this.result.map = jF)
              } else zF.clearAnnotation(), this.result.css = zF.css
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
            then(FF, jF) {
              return this.async().then(FF, jF)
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
              let FF, jF = pF;
              try {
                FF = jF(this._css, this._opts)
              } catch (HF) {
                this.error = HF
              }
              if (this.error) throw this.error;
              return this._root = FF, FF
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return io = oF, oF.default = oF, io
        }(),
        jF = wo(),
        pF = ao(),
        HF = Ao();
      class oF {
        constructor() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(FF)
        }
        normalize(FF) {
          let jF = [];
          for (let pF of FF)
            if (!0 === pF.postcss ? pF = pF() : pF.postcss && (pF = pF.postcss), "object" === typeof pF && Array.isArray(pF.plugins)) jF = jF.concat(pF.plugins);
            else if ("object" === typeof pF && pF.postcssPlugin) jF.push(pF);
          else if ("function" === typeof pF) jF.push(pF);
          else {
            if ("object" !== typeof pF || !pF.parse && !pF.stringify) throw new Error(pF + " is not a PostCSS plugin")
          }
          return jF
        }
        process(pF) {
          let HF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || HF.parser || HF.stringifier || HF.syntax ? new jF(this, pF, HF) : new FF(this, pF, HF)
        }
        use(FF) {
          return this.plugins = this.plugins.concat(this.normalize([FF])), this
        }
      }
      return Zo = oF, oF.default = oF, HF.registerProcessor(oF), pF.registerProcessor(oF), Zo
    }
    const uo = qH(function() {
      if (ho) return Do;
      ho = 1;
      let FF = RH(),
        jF = mo(),
        pF = wo(),
        HF = fo(),
        oF = co(),
        vF = Xo(),
        WF = function() {
          if (Ro) return Jo;
          Ro = 1;
          let FF = mo(),
            jF = Mo(),
            pF = xo(),
            HF = Bo(),
            oF = To(),
            vF = Ao(),
            WF = eo();

          function tF(KF, zF) {
            if (Array.isArray(KF)) return KF.map((FF => tF(FF)));
            let {
              inputs: CF,
              ...qF
            } = KF;
            if (CF) {
              zF = [];
              for (let FF of CF) {
                let pF = {
                  ...FF,
                  __proto__: oF.prototype
                };
                pF.map && (pF.map = {
                  ...pF.map,
                  __proto__: jF.prototype
                }), zF.push(pF)
              }
            }
            if (qF.nodes && (qF.nodes = KF.nodes.map((FF => tF(FF, zF)))), qF.source) {
              let {
                inputId: FF,
                ...jF
              } = qF.source;
              qF.source = jF, null != FF && (qF.source.input = zF[FF])
            }
            if ("root" === qF.type) return new vF(qF);
            if ("decl" === qF.type) return new FF(qF);
            if ("rule" === qF.type) return new WF(qF);
            if ("comment" === qF.type) return new pF(qF);
            if ("atrule" === qF.type) return new HF(qF);
            throw new Error("Unknown node type: " + KF.type)
          }
          return Jo = tF, tF.default = tF, Jo
        }(),
        tF = ao(),
        KF = Eo(),
        zF = xo(),
        CF = Bo(),
        qF = no(),
        gF = To(),
        iF = So(),
        lF = Uo(),
        sF = eo(),
        ZF = Ao(),
        yF = Qo();

      function JF() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        return 1 === jF.length && Array.isArray(jF[0]) && (jF = jF[0]), new oF(jF)
      }
      return JF.plugin = function(FF, jF) {
        let pF, HF = !1;

        function vF() {
          console && console.warn && !HF && (HF = !0, console.warn(FF + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let pF = jF(...arguments);
          return pF.postcssPlugin = FF, pF.postcssVersion = (new oF).version, pF
        }
        return Object.defineProperty(vF, "postcss", {
          get: () => (pF || (pF = vF()), pF)
        }), vF.process = function(FF, jF, pF) {
          return JF([vF(pF)]).process(FF, jF)
        }, vF
      }, JF.stringify = vF, JF.parse = iF, JF.fromJSON = WF, JF.list = lF, JF.comment = FF => new zF(FF), JF.atRule = FF => new CF(FF), JF.decl = FF => new jF(FF), JF.rule = FF => new sF(FF), JF.root = FF => new ZF(FF), JF.document = FF => new tF(FF), JF.CssSyntaxError = FF, JF.Declaration = jF, JF.aU = HF, JF.Processor = oF, JF.Document = tF, JF.Comment = zF, JF.Warning = KF, JF.AtRule = CF, JF.Result = qF, JF.Input = gF, JF.Rule = sF, JF.Root = ZF, JF.Node = yF, pF.registerPostcss(JF), Do = JF, JF.default = JF, Do
    }());
    uo.stringify, uo.fromJSON, uo.plugin, uo.parse, uo.list, uo.document, uo.comment, uo.atRule, uo.rule, uo.decl, uo.root, uo.CssSyntaxError, uo.Declaration, uo.aU, uo.Processor, uo.Document, uo.Comment, uo.Warning, uo.AtRule, uo.Result, uo.Input, uo.Rule, uo.Root, uo.Node;
    var ro = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(ro || {});

    function ko(FF) {
      const jF = [];
      for (const pF in FF) {
        const HF = FF[pF];
        if ("string" !== typeof HF) continue;
        const oF = pv(pF);
        jF.push(`${oF}: ${HF};`)
      }
      return jF.join(" ")
    }
    const Po = /-([a-z])/g,
      No = /^--[a-zA-Z0-9-]+$/,
      Fv = FF => No.test(FF) ? FF : FF.replace(Po, ((FF, jF) => jF ? jF.toUpperCase() : "")),
      jv = /\B([A-Z])/g,
      pv = FF => FF.replace(jv, "-$1").toLowerCase();
    class Hv {
      constructor() {
        tH(this, "parentElement", null), tH(this, "parentNode", null), tH(this, "ownerDocument"), tH(this, "firstChild", null), tH(this, "lastChild", null), tH(this, "previousSibling", null), tH(this, "nextSibling", null), tH(this, "ELEMENT_NODE", 1), tH(this, "TEXT_NODE", 3), tH(this, "nodeType"), tH(this, "nodeName"), tH(this, "RRNodeType")
      }
      get childNodes() {
        const FF = [];
        let jF = this.firstChild;
        for (; jF;) FF.push(jF), jF = jF.nextSibling;
        return FF
      }
      contains(FF) {
        if (!(FF instanceof Hv)) return !1;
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
      insertBefore(FF, jF) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(FF) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class ov extends Hv {
      constructor() {
        for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
        super(jF), tH(this, "nodeType", 9), tH(this, "nodeName", "#document"), tH(this, "compatMode", "CSS1Compat"), tH(this, "RRNodeType", ro.Document), tH(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((FF => FF.RRNodeType === ro.Element && "HTML" === FF.tagName)) || null
      }
      get body() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === ro.Element && "BODY" === FF.tagName))) || null
      }
      get head() {
        var FF;
        return (null == (FF = this.documentElement) ? void 0 : FF.childNodes.find((FF => FF.RRNodeType === ro.Element && "HEAD" === FF.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(FF) {
        const jF = FF.RRNodeType;
        if ((jF === ro.Element || jF === ro.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === jF))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${jF===ro.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const pF = iv(this, FF);
        return pF.parentElement = null, pF
      }
      insertBefore(FF, jF) {
        const pF = FF.RRNodeType;
        if ((pF === ro.Element || pF === ro.DocumentType) && this.childNodes.some((FF => FF.RRNodeType === pF))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${pF===ro.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const HF = lv(this, FF, jF);
        return HF.parentElement = null, HF
      }
      removeChild(FF) {
        return sv(this, FF)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(FF) {
        let jF;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === FF ? jF = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === FF && (jF = "-//W3C//DTD HTML 4.0 Transitional//EN"), jF) {
          const FF = this.createDocumentType("html", jF, "");
          this.open(), this.appendChild(FF)
        }
      }
      createDocument(FF, jF, pF) {
        return new ov
      }
      createDocumentType(FF, jF, pF) {
        const HF = new vv(FF, jF, pF);
        return HF.ownerDocument = this, HF
      }
      createElement(FF) {
        const jF = new Wv(FF);
        return jF.ownerDocument = this, jF
      }
      createElementNS(FF, jF) {
        return this.createElement(jF)
      }
      createTextNode(FF) {
        const jF = new zv(FF);
        return jF.ownerDocument = this, jF
      }
      createComment(FF) {
        const jF = new Cv(FF);
        return jF.ownerDocument = this, jF
      }
      createCDATASection(FF) {
        const jF = new qv(FF);
        return jF.ownerDocument = this, jF
      }
      toString() {
        return "RRDocument"
      }
    }
    class vv extends Hv {
      constructor(FF, jF, pF) {
        super(), tH(this, "nodeType", 10), tH(this, "RRNodeType", ro.DocumentType), tH(this, "name"), tH(this, "publicId"), tH(this, "systemId"), tH(this, "textContent", null), this.name = FF, this.publicId = jF, this.systemId = pF, this.nodeName = FF
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Wv extends Hv {
      constructor(FF) {
        super(), tH(this, "nodeType", 1), tH(this, "RRNodeType", ro.Element), tH(this, "tagName"), tH(this, "attributes", {}), tH(this, "shadowRoot", null), tH(this, "scrollLeft"), tH(this, "scrollTop"), this.tagName = FF.toUpperCase(), this.nodeName = FF.toUpperCase()
      }
      get textContent() {
        let FF = "";
        return this.childNodes.forEach((jF => FF += jF.textContent)), FF
      }
      set textContent(FF) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(FF))
      }
      get classList() {
        return new gv(this.attributes.class, (FF => {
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
            const jF = {},
              pF = /:(.+)/;
            return FF.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(FF) {
              if (FF) {
                const HF = FF.split(pF);
                HF.length > 1 && (jF[Fv(HF[0].trim())] = HF[1].trim())
              }
            })), jF
          }(this.attributes.style) : {},
          jF = /\B([A-Z])/g;
        return FF.setProperty = (pF, HF, oF) => {
          if (jF.test(pF)) return;
          const vF = Fv(pF);
          HF ? FF[vF] = HF : delete FF[vF], "important" === oF && (FF[vF] += " !important"), this.attributes.style = ko(FF)
        }, FF.removeProperty = pF => {
          if (jF.test(pF)) return "";
          const HF = Fv(pF),
            oF = FF[HF] || "";
          return delete FF[HF], this.attributes.style = ko(FF), oF
        }, FF
      }
      getAttribute(FF) {
        return void 0 === this.attributes[FF] ? null : this.attributes[FF]
      }
      setAttribute(FF, jF) {
        this.attributes[FF] = jF
      }
      setAttributeNS(FF, jF, pF) {
        this.setAttribute(jF, pF)
      }
      removeAttribute(FF) {
        delete this.attributes[FF]
      }
      appendChild(FF) {
        return iv(this, FF)
      }
      insertBefore(FF, jF) {
        return lv(this, FF, jF)
      }
      removeChild(FF) {
        return sv(this, FF)
      }
      attachShadow(FF) {
        const jF = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = jF, jF
      }
      dispatchEvent(FF) {
        return !0
      }
      toString() {
        let FF = "";
        for (const jF in this.attributes) FF += `${jF}="${this.attributes[jF]}" `;
        return `${this.tagName} ${FF}`
      }
    }
    class tv extends Wv {
      constructor() {
        super(...arguments), tH(this, "currentTime"), tH(this, "volume"), tH(this, "paused"), tH(this, "muted"), tH(this, "playbackRate"), tH(this, "loop")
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
    class Kv extends Wv {
      constructor() {
        super(...arguments), tH(this, "tagName", "DIALOG"), tH(this, "nodeName", "DIALOG")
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
    class zv extends Hv {
      constructor(FF) {
        super(), tH(this, "nodeType", 3), tH(this, "nodeName", "#text"), tH(this, "RRNodeType", ro.Text), tH(this, "data"), this.data = FF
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
    class Cv extends Hv {
      constructor(FF) {
        super(), tH(this, "nodeType", 8), tH(this, "nodeName", "#comment"), tH(this, "RRNodeType", ro.Comment), tH(this, "data"), this.data = FF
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
    class qv extends Hv {
      constructor(FF) {
        super(), tH(this, "nodeName", "#cdata-section"), tH(this, "nodeType", 4), tH(this, "RRNodeType", ro.CDATA), tH(this, "data"), this.data = FF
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
    class gv {
      constructor(FF, jF) {
        var pF = this;
        if (tH(this, "onChange"), tH(this, "classes", []), tH(this, "add", (function() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            for (const oF of jF) {
              const FF = String(oF);
              pF.classes.indexOf(FF) >= 0 || pF.classes.push(FF)
            }
            pF.onChange && pF.onChange(pF.classes.join(" "))
          })), tH(this, "remove", (function() {
            for (var FF = arguments.length, jF = new Array(FF), HF = 0; HF < FF; HF++) jF[HF] = arguments[HF];
            pF.classes = pF.classes.filter((FF => -1 === jF.indexOf(FF))), pF.onChange && pF.onChange(pF.classes.join(" "))
          })), FF) {
          const jF = FF.trim().split(/\s+/);
          this.classes.push(...jF)
        }
        this.onChange = jF
      }
    }

    function iv(FF, jF) {
      return jF.parentNode && jF.parentNode.removeChild(jF), FF.lastChild ? (FF.lastChild.nextSibling = jF, jF.previousSibling = FF.lastChild) : (FF.firstChild = jF, jF.previousSibling = null), FF.lastChild = jF, jF.nextSibling = null, jF.parentNode = FF, jF.parentElement = FF, jF.ownerDocument = FF.ownerDocument, jF
    }

    function lv(FF, jF, pF) {
      if (!pF) return iv(FF, jF);
      if (pF.parentNode !== FF) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return jF === pF || (jF.parentNode && jF.parentNode.removeChild(jF), jF.previousSibling = pF.previousSibling, pF.previousSibling = jF, jF.nextSibling = pF, jF.previousSibling ? jF.previousSibling.nextSibling = jF : FF.firstChild = jF, jF.parentElement = FF, jF.parentNode = FF, jF.ownerDocument = FF.ownerDocument), jF
    }

    function sv(FF, jF) {
      if (jF.parentNode !== FF) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return jF.previousSibling ? jF.previousSibling.nextSibling = jF.nextSibling : FF.firstChild = jF.nextSibling, jF.nextSibling ? jF.nextSibling.previousSibling = jF.previousSibling : FF.lastChild = jF.previousSibling, jF.previousSibling = null, jF.nextSibling = null, jF.parentElement = null, jF.parentNode = null, jF
    }
    var Zv = (FF => (FF[FF.PLACEHOLDER = 0] = "PLACEHOLDER", FF[FF.ELEMENT_NODE = 1] = "ELEMENT_NODE", FF[FF.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", FF[FF.TEXT_NODE = 3] = "TEXT_NODE", FF[FF.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", FF[FF.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", FF[FF.ENTITY_NODE = 6] = "ENTITY_NODE", FF[FF.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", FF[FF.COMMENT_NODE = 8] = "COMMENT_NODE", FF[FF.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", FF[FF.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", FF[FF.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", FF))(Zv || {});
    const yv = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Jv = {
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
    let Rv = null;

    function Dv(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jF.mirror || jF.ownerDocument.mirror;
      FF = function(FF, jF, pF, HF) {
          var oF;
          pF.afterAppend && !Rv && (Rv = new WeakSet, setTimeout((() => {
            Rv = null
          }), 0));
          if (!Ov(FF, jF)) {
            const vF = bv(jF, pF.mirror, HF);
            null == (oF = FF.parentNode) || oF.replaceChild(vF, FF), FF = vF
          }
          switch (jF.RRNodeType) {
            case ro.Document:
              if (!Yv(FF, jF, pF.mirror, HF)) {
                const oF = HF.getMeta(jF);
                oF && (pF.mirror.removeNodeFromMap(FF), FF.close(), FF.open(), pF.mirror.add(FF, oF), null == Rv || Rv.add(FF))
              }
              break;
            case ro.Element: {
              const oF = FF,
                vF = jF;
              switch (vF.tagName) {
                case "IFRAME": {
                  const oF = FF.contentDocument;
                  if (!oF) break;
                  Dv(oF, jF.contentDocument, pF, HF);
                  break
                }
              }
              vF.shadowRoot && (oF.shadowRoot || oF.attachShadow({
                  mode: "open"
                }), hv(oF.shadowRoot, vF.shadowRoot, pF, HF)),
                function(FF, jF, pF) {
                  const HF = FF.attributes,
                    oF = jF.attributes;
                  for (const WF in oF) {
                    const HF = oF[WF],
                      tF = pF.getMeta(jF);
                    if ((null == tF ? void 0 : tF.isSVG) && yv[WF]) FF.setAttributeNS(yv[WF], WF, HF);
                    else if ("CANVAS" === jF.tagName && "rr_dataURL" === WF) {
                      const jF = document.createElement("img");
                      jF.src = HF, jF.onload = () => {
                        const pF = FF.getContext("2d");
                        pF && pF.drawImage(jF, 0, 0, jF.width, jF.height)
                      }
                    } else {
                      if ("IFRAME" === jF.tagName && "srcdoc" === WF) continue;
                      try {
                        FF.setAttribute(WF, HF)
                      } catch (vF) {
                        console.warn(vF)
                      }
                    }
                  }
                  for (const {
                      name: WF
                    }
                    of Array.from(HF)) WF in oF || FF.removeAttribute(WF);
                  jF.scrollLeft && (FF.scrollLeft = jF.scrollLeft), jF.scrollTop && (FF.scrollTop = jF.scrollTop)
                }(oF, vF, HF);
              break
            }
          }
          return FF
        }(FF, jF, pF, HF), hv(FF, jF, pF, HF),
        function(FF, jF, pF) {
          var HF;
          switch (jF.RRNodeType) {
            case ro.Document: {
              const FF = jF.scrollData;
              FF && pF.applyScroll(FF, !0);
              break
            }
            case ro.Element: {
              const HF = FF,
                vF = jF;
              switch (vF.scrollData && pF.applyScroll(vF.scrollData, !0), vF.inputData && pF.applyInput(vF.inputData), vF.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const jF = FF,
                    pF = vF;
                  void 0 !== pF.paused && (pF.paused ? jF.pause() : jF.play()), void 0 !== pF.muted && (jF.muted = pF.muted), void 0 !== pF.volume && (jF.volume = pF.volume), void 0 !== pF.currentTime && (jF.currentTime = pF.currentTime), void 0 !== pF.playbackRate && (jF.playbackRate = pF.playbackRate), void 0 !== pF.loop && (jF.loop = pF.loop);
                  break
                }
                case "CANVAS": {
                  const oF = jF;
                  if (null !== oF.rr_dataURL) {
                    const FF = document.createElement("img");
                    FF.onload = () => {
                      const jF = HF.getContext("2d");
                      jF && jF.drawImage(FF, 0, 0, FF.width, FF.height)
                    }, FF.src = oF.rr_dataURL
                  }
                  oF.canvasMutations.forEach((jF => pF.applyCanvas(jF.event, jF.mutation, FF)));
                  break
                }
                case "STYLE": {
                  const FF = HF.sheet;
                  FF && jF.rules.forEach((jF => pF.applyStyleSheetMutation(jF, FF)));
                  break
                }
                case "DIALOG": {
                  const FF = HF,
                    jF = vF,
                    pF = FF.open,
                    WF = FF.matches("dialog:modal"),
                    tF = jF.open,
                    KF = jF.isModal,
                    zF = WF !== KF,
                    CF = pF !== tF;
                  if ((zF || pF && CF) && FF.close(), tF && (CF || zF)) try {
                    KF ? FF.showModal() : FF.show()
                  } catch (oF) {
                    console.warn(oF)
                  }
                  break
                }
              }
              break
            }
            case ro.Text:
            case ro.Comment:
            case ro.CDATA:
              FF.textContent !== jF.data && (FF.textContent = jF.data)
          }(null == Rv ? void 0 : Rv.has(FF)) && (Rv.delete(FF), null == (HF = pF.afterAppend) || HF.call(pF, FF, pF.mirror.getId(FF)))
        }(FF, jF, pF)
    }

    function hv(FF, jF, pF, HF) {
      const oF = Array.from(FF.childNodes),
        vF = jF.childNodes;
      if (0 === oF.length && 0 === vF.length) return;
      let WF, tF, KF = 0,
        zF = oF.length - 1,
        CF = 0,
        qF = vF.length - 1,
        gF = oF[KF],
        iF = oF[zF],
        lF = vF[CF],
        sF = vF[qF];
      for (; KF <= zF && CF <= qF;)
        if (void 0 === gF) gF = oF[++KF];
        else if (void 0 === iF) iF = oF[--zF];
      else if (Yv(gF, lF, pF.mirror, HF)) gF = oF[++KF], lF = vF[++CF];
      else if (Yv(iF, sF, pF.mirror, HF)) iF = oF[--zF], sF = vF[--qF];
      else if (Yv(gF, sF, pF.mirror, HF)) {
        try {
          FF.insertBefore(gF, iF.nextSibling)
        } catch (JF) {
          console.warn(JF)
        }
        gF = oF[++KF], sF = vF[--qF]
      } else if (Yv(iF, lF, pF.mirror, HF)) {
        try {
          FF.insertBefore(iF, gF)
        } catch (JF) {
          console.warn(JF)
        }
        iF = oF[--zF], lF = vF[++CF]
      } else {
        if (!WF) {
          WF = {};
          for (let FF = KF; FF <= zF; FF++) {
            const jF = oF[FF];
            jF && pF.mirror.hasNode(jF) && (WF[pF.mirror.getId(jF)] = FF)
          }
        }
        tF = WF[HF.getId(lF)];
        const jF = oF[tF];
        if (void 0 !== tF && jF && Yv(jF, lF, pF.mirror, HF)) {
          try {
            FF.insertBefore(jF, gF)
          } catch (JF) {
            console.warn(JF)
          }
          oF[tF] = void 0
        } else {
          const jF = bv(lF, pF.mirror, HF);
          "#document" === FF.nodeName && gF && (jF.nodeType === jF.DOCUMENT_TYPE_NODE && gF.nodeType === gF.DOCUMENT_TYPE_NODE || jF.nodeType === jF.ELEMENT_NODE && gF.nodeType === gF.ELEMENT_NODE) && (FF.removeChild(gF), pF.mirror.removeNodeFromMap(gF), gF = oF[++KF]);
          try {
            FF.insertBefore(jF, gF || null)
          } catch (JF) {
            console.warn(JF)
          }
        }
        lF = vF[++CF]
      }
      if (KF > zF) {
        const jF = vF[qF + 1];
        let oF = null;
        for (jF && (oF = pF.mirror.woF(HF.getId(jF))); CF <= qF; ++CF) {
          const jF = bv(vF[CF], pF.mirror, HF);
          try {
            FF.insertBefore(jF, oF)
          } catch (JF) {
            console.warn(JF)
          }
        }
      } else if (CF > qF)
        for (; KF <= zF; KF++) {
          const jF = oF[KF];
          if (jF && jF.parentNode === FF) try {
            FF.removeChild(jF), pF.mirror.removeNodeFromMap(jF)
          } catch (JF) {
            console.warn(JF)
          }
        }
      let ZF = FF.firstChild,
        yF = jF.firstChild;
      for (; null !== ZF && null !== yF;) Dv(ZF, yF, pF, HF), ZF = ZF.nextSibling, yF = yF.nextSibling
    }

    function bv(FF, jF, pF) {
      const HF = pF.getId(FF),
        oF = pF.getMeta(FF);
      let vF = null;
      if (HF > -1 && (vF = jF.woF(HF)), null !== vF && Ov(vF, FF)) return vF;
      switch (FF.RRNodeType) {
        case ro.Document:
          vF = new Document;
          break;
        case ro.DocumentType:
          vF = document.implementation.createDocumentType(FF.name, FF.publicId, FF.systemId);
          break;
        case ro.Element: {
          let jF = FF.tagName.toLowerCase();
          jF = Jv[jF] || jF, vF = oF && "isSVG" in oF && (null == oF ? void 0 : oF.isSVG) ? document.createElementNS(yv.svg, jF) : document.createElement(FF.tagName);
          break
        }
        case ro.Text:
          vF = document.createTextNode(FF.data);
          break;
        case ro.Comment:
          vF = document.createComment(FF.data);
          break;
        case ro.CDATA:
          vF = document.createCDATASection(FF.data)
      }
      oF && jF.add(vF, {
        ...oF
      });
      try {
        null == Rv || Rv.add(vF)
      } catch (WF) {}
      return vF
    }

    function Ov(FF, jF) {
      return FF.nodeType === jF.nodeType && (FF.nodeType !== FF.ELEMENT_NODE || FF.tagName.toUpperCase() === jF.tagName)
    }

    function Yv(FF, jF, pF, HF) {
      const oF = pF.getId(FF),
        vF = HF.getId(jF);
      return -1 !== oF && oF === vF && Ov(FF, jF)
    }
    class Xv extends ov {
      constructor(FF) {
        super(), tH(this, "UNSERIALIZED_STARTING_ID", -2), tH(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), tH(this, "mirror", new nv), tH(this, "scrollData", null), FF && (this.mirror = FF)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(FF, jF, pF) {
        return new Xv
      }
      createDocumentType(FF, jF, pF) {
        const HF = new Qv(FF, jF, pF);
        return HF.ownerDocument = this, HF
      }
      createElement(FF) {
        const jF = FF.toUpperCase();
        let pF;
        switch (jF) {
          case "AUDIO":
          case "VIDEO":
            pF = new Iv(jF);
            break;
          case "IFRAME":
            pF = new xv(jF, this.mirror);
            break;
          case "CANVAS":
            pF = new Tv(jF);
            break;
          case "STYLE":
            pF = new Lv(jF);
            break;
          case "DIALOG":
            pF = new Mv(jF);
            break;
          default:
            pF = new mv(jF)
        }
        return pF.ownerDocument = this, pF
      }
      createComment(FF) {
        const jF = new av(FF);
        return jF.ownerDocument = this, jF
      }
      createCDATASection(FF) {
        const jF = new Vv(FF);
        return jF.ownerDocument = this, jF
      }
      createTextNode(FF) {
        const jF = new fv(FF);
        return jF.ownerDocument = this, jF
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Qv = vv;
    class mv extends Wv {
      constructor() {
        super(...arguments), tH(this, "inputData", null), tH(this, "scrollData", null)
      }
    }
    class Iv extends tv {}
    class Mv extends Kv {}
    class Tv extends mv {
      constructor() {
        super(...arguments), tH(this, "rr_dataURL", null), tH(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Lv extends mv {
      constructor() {
        super(...arguments), tH(this, "rules", [])
      }
    }
    class xv extends mv {
      constructor(FF, jF) {
        super(FF), tH(this, "contentDocument", new Xv), this.contentDocument.mirror = jF
      }
    }
    const fv = zv,
      av = Cv,
      Vv = qv;

    function Ev(FF, jF, pF, HF) {
      let oF;
      switch (FF.nodeType) {
        case Zv.DOCUMENT_NODE:
          HF && "IFRAME" === HF.nodeName ? oF = HF.contentDocument : (oF = jF, oF.compatMode = FF.compatMode);
          break;
        case Zv.DOCUMENT_TYPE_NODE: {
          const pF = FF;
          oF = jF.createDocumentType(pF.name, pF.publicId, pF.systemId);
          break
        }
        case Zv.ELEMENT_NODE: {
          const pF = FF,
            HF = (vF = pF) instanceof HTMLFormElement ? "FORM" : vF.tagName.toUpperCase();
          oF = jF.createElement(HF);
          const WF = oF;
          for (const {
              name: FF,
              value: jF
            }
            of Array.from(pF.attributes)) WF.attributes[FF] = jF;
          pF.scrollLeft && (WF.scrollLeft = pF.scrollLeft), pF.scrollTop && (WF.scrollTop = pF.scrollTop);
          break
        }
        case Zv.TEXT_NODE:
          oF = jF.createTextNode(FF.textContent || "");
          break;
        case Zv.CDATA_SECTION_NODE:
          oF = jF.createCDATASection(FF.data);
          break;
        case Zv.COMMENT_NODE:
          oF = jF.createComment(FF.textContent || "");
          break;
        case Zv.DOCUMENT_FRAGMENT_NODE:
          oF = HF.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var vF;
      let WF = pF.getMeta(FF);
      return jF instanceof Xv && (WF || (WF = Bv(oF, jF.unserializedId), pF.add(FF, WF)), jF.mirror.add(oF, {
        ...WF
      })), oF
    }

    function dv(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new CH,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Xv;
      return function FF(HF, oF) {
        const vF = Ev(HF, pF, jF, oF);
        if (null !== vF)
          if ("IFRAME" !== (null == oF ? void 0 : oF.nodeName) && HF.nodeType !== Zv.DOCUMENT_FRAGMENT_NODE && (null == oF || oF.appendChild(vF), vF.parentNode = oF, vF.parentElement = oF), "IFRAME" === HF.nodeName) {
            const jF = HF.contentDocument;
            jF && FF(jF, vF)
          } else HF.nodeType !== Zv.DOCUMENT_NODE && HF.nodeType !== Zv.ELEMENT_NODE && HF.nodeType !== Zv.DOCUMENT_FRAGMENT_NODE || (HF.nodeType === Zv.ELEMENT_NODE && HF.shadowRoot && FF(HF.shadowRoot, vF), HF.childNodes.forEach((jF => FF(jF, vF))))
      }(FF, null), pF
    }
    class nv {
      constructor() {
        tH(this, "idNodeMap", new Map), tH(this, "nodeMetaMap", new WeakMap)
      }
      getId(FF) {
        var jF;
        if (!FF) return -1;
        return (null == (jF = this.getMeta(FF)) ? void 0 : jF.id) ?? -1
      }
      woF(FF) {
        return this.idNodeMap.get(FF) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(FF) {
        return this.nodeMetaMap.get(FF) || null
      }
      removeNodeFromMap(FF) {
        const jF = this.getId(FF);
        this.idNodeMap.delete(jF), FF.childNodes && FF.childNodes.forEach((FF => this.removeNodeFromMap(FF)))
      }
      has(FF) {
        return this.idNodeMap.has(FF)
      }
      hasNode(FF) {
        return this.nodeMetaMap.has(FF)
      }
      add(FF, jF) {
        const pF = jF.id;
        this.idNodeMap.set(pF, FF), this.nodeMetaMap.set(FF, jF)
      }
      replace(FF, jF) {
        const pF = this.woF(FF);
        if (pF) {
          const FF = this.nodeMetaMap.get(pF);
          FF && this.nodeMetaMap.set(jF, FF)
        }
        this.idNodeMap.set(FF, jF)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Bv(FF, jF) {
      switch (FF.RRNodeType) {
        case ro.Document:
          return {
            id: jF, type: FF.RRNodeType, childNodes: []
          };
        case ro.DocumentType: {
          const pF = FF;
          return {
            id: jF,
            type: FF.RRNodeType,
            name: pF.name,
            publicId: pF.publicId,
            systemId: pF.systemId
          }
        }
        case ro.Element:
          return {
            id: jF, type: FF.RRNodeType, tagName: FF.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case ro.Text:
        case ro.Comment:
          return {
            id: jF, type: FF.RRNodeType, textContent: FF.textContent || ""
          };
        case ro.CDATA:
          return {
            id: jF, type: FF.RRNodeType, textContent: ""
          }
      }
    }
    const Av = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Uv = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ev = {},
      Gv = {};

    function Sv(FF) {
      if (ev[FF]) return ev[FF];
      const jF = globalThis[FF],
        pF = jF.prototype,
        HF = FF in Av ? Av[FF] : void 0,
        oF = Boolean(HF && HF.every((FF => {
          var jF, HF;
          return Boolean(null == (HF = null == (jF = Object.getOwnPropertyDescriptor(pF, FF)) ? void 0 : jF.get) ? void 0 : HF.toString().includes("[native code]"))
        }))),
        vF = FF in Uv ? Uv[FF] : void 0,
        WF = Boolean(vF && vF.every((FF => {
          var jF;
          return "function" === typeof pF[FF] && (null == (jF = pF[FF]) ? void 0 : jF.toString().includes("[native code]"))
        })));
      if (oF && WF && !globalThis.Zone) return ev[FF] = jF.prototype, jF.prototype;
      try {
        const HF = document.createElement("iframe");
        HF.style.display = "none", document.body.appendChild(HF);
        const oF = HF.contentWindow;
        if (!oF) return jF.prototype;
        const vF = oF[FF].prototype;
        if (!vF) return HF.remove(), pF;
        const WF = navigator.userAgent;
        return WF.includes("Safari") && !WF.includes("Chrome") ? (HF.classList.add("rr-block"), HF.setAttribute("__rrwebUntaintedMutationObserver", ""), Gv[FF] = () => HF.remove()) : HF.remove(), ev[FF] = vF
      } catch {
        return pF
      }
    }
    const wv = {};

    function cv(FF, jF, pF) {
      var HF, oF;
      const vF = null == (HF = wv[FF]) ? void 0 : HF[pF];
      if (vF) return vF.call(jF);
      const WF = Sv(FF),
        tF = null == (oF = Object.getOwnPropertyDescriptor(WF, pF)) ? void 0 : oF.get;
      return tF ? ((wv[FF] || (wv[FF] = {}))[pF] = tF, tF.call(jF)) : jF[pF]
    }
    const uv = {};

    function rv(FF, jF, pF) {
      const HF = `${FF}.${String(pF)}`;
      if (uv[HF]) return uv[HF].bind(jF);
      const oF = Sv(FF)[pF];
      return "function" !== typeof oF ? jF[pF] : (uv[HF] = oF, oF.bind(jF))
    }

    function kv() {
      return [Sv("MutationObserver").constructor, Gv.MutationObserver ?? (() => {})]
    }
    let Pv = Date.now;

    function Nv(FF, jF, pF) {
      try {
        if (!(jF in FF)) return () => {};
        const HF = FF[jF],
          oF = pF(HF);
        return "function" === typeof oF && (oF.prototype = oF.prototype || {}, Object.defineProperties(oF, {
          __rrweb_original__: {
            enumerable: !1,
            value: HF
          }
        })), FF[jF] = oF, () => {
          FF[jF] = HF
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Pv = () => (new Date).getTime());
    const FW = {
      ownerDocument: function(FF) {
        return cv("Node", FF, "ownerDocument")
      },
      childNodes: function(FF) {
        return cv("Node", FF, "childNodes")
      },
      parentNode: function(FF) {
        return cv("Node", FF, "parentNode")
      },
      parentElement: function(FF) {
        return cv("Node", FF, "parentElement")
      },
      textContent: function(FF) {
        return cv("Node", FF, "textContent")
      },
      firstChild: function(FF) {
        return cv("Node", FF, "firstChild")
      },
      lastChild: function(FF) {
        return cv("Node", FF, "lastChild")
      },
      nextSibling: function(FF) {
        return cv("Node", FF, "nextSibling")
      },
      previousSibling: function(FF) {
        return cv("Node", FF, "previousSibling")
      },
      contains: function(FF, jF) {
        return rv("Node", FF, "contains")(jF)
      },
      getRootNode: function(FF) {
        return rv("Node", FF, "getRootNode")()
      },
      host: function(FF) {
        return FF && "host" in FF ? cv("ShadowRoot", FF, "host") : null
      },
      styleSheets: function(FF) {
        return FF.styleSheets
      },
      shadowRoot: function(FF) {
        return FF && "shadowRoot" in FF ? cv("Element", FF, "shadowRoot") : null
      },
      querySelector: function(FF, jF) {
        return cv("Element", FF, "querySelector")(jF)
      },
      querySelectorAll: function(FF, jF) {
        return cv("Element", FF, "querySelectorAll")(jF)
      },
      nowTimestamp: Pv,
      mutationObserverCtor: kv,
      patch: Nv
    };

    function jW(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const HF = {
        capture: !0,
        passive: !0
      };
      return pF.addEventListener(FF, jF, HF), () => pF.removeEventListener(FF, jF, HF)
    }
    const pW = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let HW = {
      map: {},
      getId: () => (console.error(pW), -1),
      woF: () => (console.error(pW), null),
      removeNodeFromMap() {
        console.error(pW)
      },
      has: () => (console.error(pW), !1),
      reset() {
        console.error(pW)
      }
    };

    function oW(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        HF = null,
        oF = 0;
      return function() {
        for (var vF = arguments.length, WF = new Array(vF), tF = 0; tF < vF; tF++) WF[tF] = arguments[tF];
        const KF = Date.now();
        oF || !1 !== pF.leading || (oF = KF);
        const zF = jF - (KF - oF),
          CF = this;
        zF <= 0 || zF > jF ? (HF && (clearTimeout(HF), HF = null), oF = KF, FF.apply(CF, WF)) : HF || !1 === pF.trailing || (HF = setTimeout((() => {
          oF = !1 === pF.leading ? 0 : Date.now(), HF = null, FF.apply(CF, WF)
        }), zF))
      }
    }

    function vW(FF, jF, pF, HF) {
      let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const vF = oF.Object.getOwnPropertyDescriptor(FF, jF);
      return oF.Object.defineProperty(FF, jF, HF ? pF : {
        set(FF) {
          setTimeout((() => {
            pF.set.call(this, FF)
          }), 0), vF && vF.set && vF.set.call(this, FF)
        }
      }), () => vW(FF, jF, vF || {}, !0)
    }

    function WW(FF) {
      var jF, pF, HF, oF;
      const vF = FF.document;
      return {
        left: vF.scrollingElement ? vF.scrollingElement.scrollLeft : void 0 !== FF.pageXOffset ? FF.pageXOffset : vF.documentElement.scrollLeft || (null == vF ? void 0 : vF.body) && (null == (jF = FW.parentElement(vF.body)) ? void 0 : jF.scrollLeft) || (null == (pF = null == vF ? void 0 : vF.body) ? void 0 : pF.scrollLeft) || 0,
        top: vF.scrollingElement ? vF.scrollingElement.scrollTop : void 0 !== FF.pageYOffset ? FF.pageYOffset : (null == vF ? void 0 : vF.documentElement.scrollTop) || (null == vF ? void 0 : vF.body) && (null == (HF = FW.parentElement(vF.body)) ? void 0 : HF.scrollTop) || (null == (oF = null == vF ? void 0 : vF.body) ? void 0 : oF.scrollTop) || 0
      }
    }

    function tW() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function KW() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function zW(FF) {
      if (!FF) return null;
      return FF.nodeType === FF.ELEMENT_NODE ? FF : FW.parentElement(FF)
    }

    function CW(FF, jF, pF, HF) {
      if (!FF) return !1;
      const oF = zW(FF);
      if (!oF) return !1;
      try {
        if ("string" === typeof jF) {
          if (oF.classList.contains(jF)) return !0;
          if (HF && null !== oF.closest("." + jF)) return !0
        } else if (Hj(oF, jF, HF)) return !0
      } catch (vF) {}
      if (pF) {
        if (oF.matches(pF)) return !0;
        if (HF && null !== oF.closest(pF)) return !0
      }
      return !1
    }

    function qW(FF, jF) {
      return -1 !== jF.getId(FF)
    }

    function gW(FF, jF, pF) {
      return !("TITLE" !== FF.tagName || !pF.headTitleMutations) || -2 === jF.getId(FF)
    }

    function iW(FF, jF) {
      if (hF(FF)) return !1;
      const pF = jF.getId(FF);
      if (!jF.has(pF)) return !0;
      const HF = FW.parentNode(FF);
      return (!HF || HF.nodeType !== FF.DOCUMENT_NODE) && (!HF || iW(HF, jF))
    }

    function lW(FF) {
      return Boolean(FF.changedTouches)
    }

    function sW() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in FF && !FF.NodeList.prototype.forEach && (FF.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in FF && !FF.DOMTokenList.prototype.forEach && (FF.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function ZW(FF) {
      const jF = {},
        pF = (FF, pF) => {
          const HF = {
            value: FF,
            parent: pF,
            children: []
          };
          return jF[FF.node.id] = HF, HF
        },
        HF = [];
      for (const oF of FF) {
        const {
          nextId: FF,
          parentId: vF
        } = oF;
        if (FF && FF in jF) {
          const vF = jF[FF];
          if (vF.parent) {
            const FF = vF.parent.children.indexOf(vF);
            vF.parent.children.splice(FF, 0, pF(oF, vF.parent))
          } else {
            const FF = HF.indexOf(vF);
            HF.splice(FF, 0, pF(oF, null))
          }
        } else if (vF in jF) {
          const FF = jF[vF];
          FF.children.push(pF(oF, FF))
        } else HF.push(pF(oF, null))
      }
      return HF
    }

    function yW(FF, jF) {
      jF(FF.value);
      for (let pF = FF.children.length - 1; pF >= 0; pF--) yW(FF.children[pF], jF)
    }

    function JW(FF, jF) {
      return Boolean("IFRAME" === FF.nodeName && jF.getMeta(FF))
    }

    function RW(FF, jF) {
      return Boolean("LINK" === FF.nodeName && FF.nodeType === FF.ELEMENT_NODE && FF.getAttribute && "stylesheet" === FF.getAttribute("rel") && jF.getMeta(FF))
    }

    function DW(FF, jF) {
      var pF, HF;
      const oF = null == (HF = null == (pF = FF.ownerDocument) ? void 0 : pF.defaultView) ? void 0 : HF.frameElement;
      if (!oF || oF === jF) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const vF = oF.getBoundingClientRect(),
        WF = DW(oF, jF),
        tF = vF.height / oF.clientHeight;
      return {
        x: vF.x * WF.relativeScale + WF.x,
        y: vF.y * WF.relativeScale + WF.y,
        relativeScale: tF,
        absoluteScale: WF.absoluteScale * tF
      }
    }

    function hW(FF) {
      return !!FF && (FF instanceof Hv && "shadowRoot" in FF ? Boolean(FF.shadowRoot) : Boolean(FW.shadowRoot(FF)))
    }

    function bW(FF, jF) {
      const pF = null == FF ? void 0 : FF[jF[0]];
      return pF ? 1 === jF.length ? pF : bW(pF.cssRules, jF.slice(1)) : null
    }

    function OW(FF) {
      const jF = [...FF],
        pF = jF.pop();
      return {
        positions: jF,
        index: pF
      }
    }

    function YW(FF) {
      const jF = new Set,
        pF = [];
      for (let HF = FF.length; HF--;) {
        const oF = FF[HF];
        jF.has(oF.id) || (pF.push(oF), jF.add(oF.id))
      }
      return pF
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (HW = new Proxy(HW, {
      get: (FF, jF, pF) => ("map" === jF && console.error(pW), Reflect.get(FF, jF, pF))
    }));
    class XW {
      constructor() {
        vF(this, "id", 1), vF(this, "styleIDMap", new WeakMap), vF(this, "idStyleMap", new Map)
      }
      getId(FF) {
        return this.styleIDMap.get(FF) ?? -1
      }
      has(FF) {
        return this.styleIDMap.has(FF)
      }
      add(FF, jF) {
        if (this.has(FF)) return this.getId(FF);
        let pF;
        return pF = void 0 === jF ? this.id++ : jF, this.styleIDMap.set(FF, pF), this.idStyleMap.set(pF, FF), pF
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

    function QW(FF) {
      var jF;
      let pF = null;
      return "getRootNode" in FF && (null == (jF = FW.getRootNode(FF)) ? void 0 : jF.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && FW.host(FW.getRootNode(FF)) && (pF = FW.host(FW.getRootNode(FF))), pF
    }

    function mW(FF) {
      let jF, pF = FF;
      for (; jF = QW(pF);) pF = jF;
      return pF
    }

    function IW(FF) {
      const jF = FW.ownerDocument(FF);
      if (!jF) return !1;
      const pF = mW(FF);
      return FW.contains(jF, pF)
    }

    function MW(FF) {
      const jF = FW.ownerDocument(FF);
      return !!jF && (FW.contains(jF, FF) || IW(FF))
    }
    Symbol.toStringTag;
    var TW = (FF => (FF[FF.DomContentLoaded = 0] = "DomContentLoaded", FF[FF.Load = 1] = "Load", FF[FF.FullSnapshot = 2] = "FullSnapshot", FF[FF.IncrementalSnapshot = 3] = "IncrementalSnapshot", FF[FF.Meta = 4] = "Meta", FF[FF.Custom = 5] = "Custom", FF[FF.Plugin = 6] = "Plugin", FF[FF.Asset = 7] = "Asset", FF))(TW || {}),
      LW = (FF => (FF[FF.Mutation = 0] = "Mutation", FF[FF.MouseMove = 1] = "MouseMove", FF[FF.MouseInteraction = 2] = "MouseInteraction", FF[FF.Scroll = 3] = "Scroll", FF[FF.ViewportResize = 4] = "ViewportResize", FF[FF.Input = 5] = "Input", FF[FF.TouchMove = 6] = "TouchMove", FF[FF.MediaInteraction = 7] = "MediaInteraction", FF[FF.StyleSheetRule = 8] = "StyleSheetRule", FF[FF.CanvasMutation = 9] = "CanvasMutation", FF[FF.Font = 10] = "Font", FF[FF.Log = 11] = "Log", FF[FF.Drag = 12] = "Drag", FF[FF.StyleDeclaration = 13] = "StyleDeclaration", FF[FF.Selection = 14] = "Selection", FF[FF.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", FF[FF.CustomElement = 16] = "CustomElement", FF))(LW || {}),
      xW = (FF => (FF[FF.MouseUp = 0] = "MouseUp", FF[FF.MouseDown = 1] = "MouseDown", FF[FF.Click = 2] = "Click", FF[FF.ContextMenu = 3] = "ContextMenu", FF[FF.DblClick = 4] = "DblClick", FF[FF.Focus = 5] = "Focus", FF[FF.Blur = 6] = "Blur", FF[FF.TouchStart = 7] = "TouchStart", FF[FF.TouchMove_Departed = 8] = "TouchMove_Departed", FF[FF.TouchEnd = 9] = "TouchEnd", FF[FF.TouchCancel = 10] = "TouchCancel", FF))(xW || {}),
      fW = (FF => (FF[FF.Mouse = 0] = "Mouse", FF[FF.Pen = 1] = "Pen", FF[FF.Touch = 2] = "Touch", FF))(fW || {}),
      aW = (FF => (FF[FF["2D"] = 0] = "2D", FF[FF.WebGL = 1] = "WebGL", FF[FF.WebGL2 = 2] = "WebGL2", FF))(aW || {}),
      VW = (FF => (FF[FF.Play = 0] = "Play", FF[FF.Pause = 1] = "Pause", FF[FF.Seeked = 2] = "Seeked", FF[FF.VolumeChange = 3] = "VolumeChange", FF[FF.RateChange = 4] = "RateChange", FF))(VW || {}),
      EW = (FF => (FF.Start = "start", FF.Pause = "pause", FF.Resume = "resume", FF.Resize = "resize", FF.Finish = "finish", FF.FullsnapshotRebuilded = "fullsnapshot-rebuilded", FF.LoadStylesheetStart = "load-stylesheet-start", FF.LoadStylesheetEnd = "load-stylesheet-end", FF.SkipStart = "skip-start", FF.SkipEnd = "skip-end", FF.MouseInteraction = "mouse-interaction", FF.EventCast = "event-cast", FF.CustomEvent = "custom-event", FF.Flush = "flush", FF.StateChange = "state-change", FF.PlayBack = "play-back", FF.Destroy = "destroy", FF))(EW || {}),
      dW = (FF => (FF[FF.Document = 0] = "Document", FF[FF.DocumentType = 1] = "DocumentType", FF[FF.Element = 2] = "Element", FF[FF.Text = 3] = "Text", FF[FF.CDATA = 4] = "CDATA", FF[FF.Comment = 5] = "Comment", FF))(dW || {});
    const nW = (FF, jF) => `${FF}@${jF}`;
    class BW {
      constructor() {
        vF(this, "frozen", !1), vF(this, "locked", !1), vF(this, "texts", []), vF(this, "attributes", []), vF(this, "attributeMap", new WeakMap), vF(this, "removes", []), vF(this, "mapRemoves", []), vF(this, "movedMap", {}), vF(this, "addedSet", new Set), vF(this, "movedSet", new Set), vF(this, "droppedSet", new Set), vF(this, "removesSubTreeCache", new Set), vF(this, "mutationCb"), vF(this, "blockClass"), vF(this, "blockSelector"), vF(this, "maskTextClass"), vF(this, "maskTextSelector"), vF(this, "inlineStylesheet"), vF(this, "maskInputOptions"), vF(this, "maskTextFn"), vF(this, "maskInputFn"), vF(this, "keepIframeSrcFn"), vF(this, "recordCanvas"), vF(this, "inlineImages"), vF(this, "slimDOMOptions"), vF(this, "dataURLOptions"), vF(this, "doc"), vF(this, "mirror"), vF(this, "iframeManager"), vF(this, "stylesheetManager"), vF(this, "shadowDomManager"), vF(this, "canvasManager"), vF(this, "processedNodeManager"), vF(this, "unattachedDoc"), vF(this, "processMutations", (FF => {
          FF.forEach(this.processMutation), this.emit()
        })), vF(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const FF = [],
            jF = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const qF of this.movedSet) {
            const FF = FW.parentNode(qF);
            this.removesSubTreeCache.has(FF) && !this.movedSet.has(FF) || this.addedSet.add(qF)
          }
          let pF = null,
            HF = null,
            oF = -1,
            vF = null,
            WF = !1;
          const tF = new Set,
            KF = this.addedSet.values();
          let zF = KF.next();
          for (; this.addedSet.size;) {
            if (null !== pF && this.addedSet.has(FW.previousSibling(pF))) vF = pF, pF = FW.previousSibling(pF);
            else {
              for (this.addedSet.has(zF.value) || (zF = KF.next()), pF = zF.value; HF = FW.parentNode(pF), this.addedSet.has(HF);) pF = HF;
              if (tF.has(HF)) HF = null;
              else if (HF) {
                if (MW(HF) ? (WF = UW(this.droppedSet, HF) || this.removesSubTreeCache.has(HF), WF && UW(this.movedSet, pF) && (WF = !1)) : WF = !0, this.addedSet.has(FW.lastChild(HF))) pF = FW.lastChild(HF), vF = null;
                else
                  for (; vF = FW.nextSibling(pF), this.addedSet.has(vF);) pF = vF;
                if (oF = hF(HF) ? this.mirror.getId(QW(pF)) : this.mirror.getId(HF), -1 === oF && HF.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const FF = FW.host(HF);
                  oF = this.mirror.getId(FF)
                }
              }
            }
            if (this.addedSet.delete(pF), !HF || -1 === oF) {
              tF.add(pF);
              continue
            }
            if (WF) {
              this.droppedSet.add(pF);
              continue
            }
            let CF = !1;
            if (pF.nodeType === Node.TEXT_NODE) {
              const FF = HF.tagName;
              if ("TEXTAREA" === FF) continue;
              "STYLE" === FF && jF.has(oF) && (CF = !0)
            }
            let qF = vF ? this.mirror.getId(vF) : null;
            for (; - 2 === qF;) vF = vF && FW.nextSibling(vF), qF = vF && this.mirror.getId(vF);
            if (-1 === qF) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", vF), pF = null;
              continue
            }
            const gF = Kj(pF, {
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
                JW(FF, this.mirror) && this.iframeManager.addIframe(FF), RW(FF, this.mirror) && this.stylesheetManager.trackLinkElement(FF), hW(pF) && this.shadowDomManager.addShadowRoot(FW.shadowRoot(pF), this.doc)
              },
              onIframeLoad: (FF, jF) => {
                this.iframeManager.attachIframe(FF, jF), this.shadowDomManager.observeAttachShadow(FF)
              },
              onStylesheetLoad: (FF, jF) => {
                this.stylesheetManager.attachLinkElement(FF, jF)
              },
              cssCaptured: CF
            });
            gF && (FF.push({
              parentId: oF,
              nextId: qF,
              node: gF
            }), jF.add(gF.id))
          }
          const CF = {
            texts: this.texts.map((FF => {
              const jF = FF.node,
                pF = FW.parentNode(jF);
              return pF && "TEXTAREA" === pF.tagName && this.genTextAreaValueMutation(pF), {
                id: this.mirror.getId(jF),
                value: FF.value
              }
            })).filter((FF => !jF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            attributes: this.attributes.map((FF => {
              const {
                attributes: jF
              } = FF;
              if ("string" === typeof jF.style) {
                const pF = JSON.stringify(FF.styleDiff),
                  HF = JSON.stringify(FF._unchangedStyles);
                pF.length < jF.style.length && (pF + HF).split("var(").length === jF.style.split("var(").length && (jF.style = FF.styleDiff)
              }
              return {
                id: this.mirror.getId(FF.node),
                attributes: jF
              }
            })).filter((FF => !jF.has(FF.id))).filter((FF => this.mirror.has(FF.id))),
            removes: this.removes,
            adds: FF
          };
          (CF.texts.length || CF.attributes.length || CF.removes.length || CF.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(CF))
        })), vF(this, "genTextAreaValueMutation", (FF => {
          let jF = this.attributeMap.get(FF);
          jF || (jF = {
            node: FF,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(jF), this.attributeMap.set(FF, jF));
          const pF = Array.from(FW.childNodes(FF), (FF => FW.textContent(FF) || "")).join("");
          jF.attributes.value = mF({
            element: FF,
            maskInputOptions: this.maskInputOptions,
            tagName: FF.tagName,
            type: TF(FF),
            value: pF,
            maskInputFn: this.maskInputFn
          })
        })), vF(this, "processMutation", (FF => {
          if (!gW(FF.target, this.mirror, this.slimDOMOptions)) switch (FF.type) {
            case "characterData": {
              const jF = FW.textContent(FF.target);
              CW(FF.target, this.blockClass, this.blockSelector, !1) || jF === FF.oldValue || this.texts.push({
                value: oj(FF.target, this.maskTextClass, this.maskTextSelector, !0) && jF ? this.maskTextFn ? this.maskTextFn(jF, zW(FF.target)) : jF.replace(/[\S]/g, "*") : jF,
                node: FF.target
              });
              break
            }
            case "attributes": {
              const pF = FF.target,
                HF = IF(pF.tagName);
              let oF = FF.attributeName,
                vF = FF.target.getAttribute(oF);
              if ("value" === oF) {
                const FF = TF(pF);
                vF = mF({
                  element: pF,
                  maskInputOptions: this.maskInputOptions,
                  tagName: pF.tagName,
                  type: FF,
                  value: vF,
                  maskInputFn: this.maskInputFn
                })
              }
              if (CW(FF.target, this.blockClass, this.blockSelector, !1) || vF === FF.oldValue) return;
              let WF = this.attributeMap.get(FF.target);
              if ("iframe" === HF && "src" === oF && !this.keepIframeSrcFn(vF)) {
                if (pF.contentDocument) return;
                oF = "rr_src"
              }
              if (WF || (WF = {
                  node: FF.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(WF), this.attributeMap.set(FF.target, WF)), "type" === oF && "input" === HF && "password" === (FF.oldValue || "").toLowerCase() && pF.setAttribute("data-rr-is-password", "true"), !pj(HF, oF))
                if (WF.attributes[oF] = jj(this.doc, HF, IF(oF), vF), "style" === oF) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (jF) {
                    this.unattachedDoc = this.doc
                  }
                  const HF = this.unattachedDoc.createElement("span");
                  FF.oldValue && HF.setAttribute("style", FF.oldValue);
                  for (const FF of Array.from(pF.style)) {
                    const jF = pF.style.getPropertyValue(FF),
                      oF = pF.style.getPropertyPriority(FF);
                    jF !== HF.style.getPropertyValue(FF) || oF !== HF.style.getPropertyPriority(FF) ? WF.styleDiff[FF] = "" === oF ? jF : [jF, oF] : WF._unchangedStyles[FF] = [jF, oF]
                  }
                  for (const FF of Array.from(HF.style)) "" === pF.style.getPropertyValue(FF) && (WF.styleDiff[FF] = !1)
                } else "open" === oF && "DIALOG" === pF.tagName && (pF.matches("dialog:modal") ? WF.attributes.rr_open_mode = "modal" : WF.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (CW(FF.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === FF.target.tagName) return void this.genTextAreaValueMutation(FF.target);
              FF.addedNodes.forEach((jF => this.genAdds(jF, FF.target))), FF.removedNodes.forEach((jF => {
                const pF = this.mirror.getId(jF),
                  HF = hF(FF.target) ? this.mirror.getId(FW.host(FF.target)) : this.mirror.getId(FF.target);
                CW(FF.target, this.blockClass, this.blockSelector, !1) || gW(jF, this.mirror, this.slimDOMOptions) || !qW(jF, this.mirror) || (this.addedSet.has(jF) ? (AW(this.addedSet, jF), this.droppedSet.add(jF)) : this.addedSet.has(FF.target) && -1 === pF || iW(FF.target, this.mirror) || (this.movedSet.has(jF) && this.movedMap[nW(pF, HF)] ? AW(this.movedSet, jF) : (this.removes.push({
                  parentId: HF,
                  id: pF,
                  isShadow: !(!hF(FF.target) || !bF(FF.target)) || void 0
                }), function(FF, jF) {
                  const pF = [FF];
                  for (; pF.length;) {
                    const FF = pF.pop();
                    jF.has(FF) || (jF.add(FF), FW.childNodes(FF).forEach((FF => pF.push(FF))))
                  }
                }(jF, this.removesSubTreeCache))), this.mapRemoves.push(jF))
              }))
          }
        })), vF(this, "genAdds", ((FF, jF) => {
          if (!this.processedNodeManager.inOtherBuffer(FF, this) && !this.addedSet.has(FF) && !this.movedSet.has(FF)) {
            if (this.mirror.hasNode(FF)) {
              if (gW(FF, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(FF);
              let pF = null;
              jF && this.mirror.hasNode(jF) && (pF = this.mirror.getId(jF)), pF && -1 !== pF && (this.movedMap[nW(this.mirror.getId(FF), pF)] = !0)
            } else this.addedSet.add(FF), this.droppedSet.delete(FF);
            CW(FF, this.blockClass, this.blockSelector, !1) || (FW.childNodes(FF).forEach((FF => this.genAdds(FF))), hW(FF) && FW.childNodes(FW.shadowRoot(FF)).forEach((jF => {
              this.processedNodeManager.add(jF, this), this.genAdds(jF, FF)
            })))
          }
        }))
      }
      init(FF) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((jF => {
          this[jF] = FF[jF]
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

    function AW(FF, jF) {
      FF.delete(jF), FW.childNodes(jF).forEach((jF => AW(FF, jF)))
    }

    function UW(FF, jF) {
      return 0 !== FF.size && eW(FF, jF)
    }

    function eW(FF, jF) {
      if (FF.has(jF)) return !0;
      const pF = FW.parentNode(jF);
      return !!pF && eW(FF, pF)
    }
    let GW;
    const SW = FF => {
        if (!GW) return FF;
        return function() {
          try {
            return FF(...arguments)
          } catch (jF) {
            if (GW && !0 === GW(jF)) return;
            throw jF
          }
        }
      },
      wW = [];

    function cW(FF) {
      try {
        if ("composedPath" in FF) {
          const jF = FF.composedPath();
          if (jF.length) return jF[0]
        } else if ("path" in FF && FF.path.length) return FF.path[0]
      } catch {}
      return FF && FF.target
    }

    function uW(FF, jF) {
      const pF = new BW;
      wW.push(pF), pF.init(FF);
      const [HF, oF] = kv(), vF = new HF(SW(pF.processMutations.bind(pF)));
      return vF.observe(jF, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [vF, oF]
    }

    function rW(FF) {
      let {
        mouseInteractionCb: jF,
        doc: pF,
        mirror: HF,
        blockClass: oF,
        blockSelector: vF,
        sampling: WF
      } = FF;
      if (!1 === WF.mouseInteraction) return () => {};
      const tF = !0 === WF.mouseInteraction || void 0 === WF.mouseInteraction ? {} : WF.mouseInteraction,
        KF = [];
      let zF = null;
      return Object.keys(xW).filter((FF => Number.isNaN(Number(FF)) && !FF.endsWith("_Departed") && !1 !== tF[FF])).forEach((FF => {
        let WF = IF(FF);
        const tF = (FF => pF => {
          const WF = cW(pF);
          if (CW(WF, oF, vF, !0)) return;
          let tF = null,
            KF = FF;
          if ("pointerType" in pF) {
            switch (pF.pointerType) {
              case "mouse":
                tF = fW.Mouse;
                break;
              case "touch":
                tF = fW.Touch;
                break;
              case "pen":
                tF = fW.Pen
            }
            tF === fW.Touch ? xW[FF] === xW.MouseDown ? KF = "TouchStart" : xW[FF] === xW.MouseUp && (KF = "TouchEnd") : fW.Pen
          } else lW(pF) && (tF = fW.Touch);
          null !== tF ? (zF = tF, (KF.startsWith("Touch") && tF === fW.Touch || KF.startsWith("Mouse") && tF === fW.Mouse) && (tF = null)) : xW[FF] === xW.Click && (tF = zF, zF = null);
          const CF = lW(pF) ? pF.changedTouches[0] : pF;
          if (!CF) return;
          const qF = HF.getId(WF),
            {
              clientX: gF,
              clientY: iF
            } = CF;
          SW(jF)({
            type: xW[KF],
            id: qF,
            x: gF,
            y: iF,
            ...null !== tF && {
              pointerType: tF
            }
          })
        })(FF);
        if (window.PointerEvent) switch (xW[FF]) {
          case xW.MouseDown:
          case xW.MouseUp:
            WF = WF.replace("mouse", "pointer");
            break;
          case xW.TouchStart:
          case xW.TouchEnd:
            return
        }
        KF.push(jW(WF, tF, pF))
      })), SW((() => {
        KF.forEach((FF => FF()))
      }))
    }

    function kW(FF) {
      let {
        scrollCb: jF,
        doc: pF,
        mirror: HF,
        blockClass: oF,
        blockSelector: vF,
        sampling: WF
      } = FF;
      const tF = SW(oW(SW((FF => {
        const WF = cW(FF);
        if (!WF || CW(WF, oF, vF, !0)) return;
        const tF = HF.getId(WF);
        if (WF === pF && pF.defaultView) {
          const FF = WW(pF.defaultView);
          jF({
            id: tF,
            x: FF.left,
            y: FF.top
          })
        } else jF({
          id: tF,
          x: WF.scrollLeft,
          y: WF.scrollTop
        })
      })), WF.scroll || 100));
      return jW("scroll", tF, pF)
    }
    const PW = ["INPUT", "TEXTAREA", "SELECT"],
      NW = new WeakMap;

    function Ft(FF) {
      return function FF(jF, pF) {
        if (ot("CSSGroupingRule") && jF.parentRule instanceof CSSGroupingRule || ot("CSSMediaRule") && jF.parentRule instanceof CSSMediaRule || ot("CSSSupportsRule") && jF.parentRule instanceof CSSSupportsRule || ot("CSSConditionRule") && jF.parentRule instanceof CSSConditionRule) {
          const HF = Array.from(jF.parentRule.cssRules).indexOf(jF);
          return pF.unshift(HF), FF(jF.parentRule, pF)
        }
        if (jF.parentStyleSheet) {
          const FF = Array.from(jF.parentStyleSheet.cssRules).indexOf(jF);
          pF.unshift(FF)
        }
        return pF
      }(FF, [])
    }

    function jt(FF, jF, pF) {
      let HF, oF;
      return FF ? (FF.ownerNode ? HF = jF.getId(FF.ownerNode) : oF = pF.getId(FF), {
        styleId: oF,
        id: HF
      }) : {}
    }

    function pt(FF, jF) {
      let {
        mirror: pF,
        stylesheetManager: HF
      } = FF;
      var oF, vF, WF;
      let tF = null;
      tF = "#document" === jF.nodeName ? pF.getId(jF) : pF.getId(FW.host(jF));
      const KF = "#document" === jF.nodeName ? null == (oF = jF.defaultView) ? void 0 : oF.Document : null == (WF = null == (vF = jF.ownerDocument) ? void 0 : vF.defaultView) ? void 0 : WF.ShadowRoot,
        zF = (null == KF ? void 0 : KF.prototype) ? Object.getOwnPropertyDescriptor(null == KF ? void 0 : KF.prototype, "adoptedStyleSheets") : void 0;
      return null !== tF && -1 !== tF && KF && zF ? (Object.defineProperty(jF, "adoptedStyleSheets", {
        configurable: zF.configurable,
        enumerable: zF.enumerable,
        get() {
          var FF;
          return null == (FF = zF.get) ? void 0 : FF.call(this)
        },
        set(FF) {
          var jF;
          const pF = null == (jF = zF.set) ? void 0 : jF.call(this, FF);
          if (null !== tF && -1 !== tF) try {
            HF.adoptStyleSheets(FF, tF)
          } catch (oF) {}
          return pF
        }
      }), SW((() => {
        Object.defineProperty(jF, "adoptedStyleSheets", {
          configurable: zF.configurable,
          enumerable: zF.enumerable,
          get: zF.get,
          set: zF.set
        })
      }))) : () => {}
    }

    function Ht(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const pF = FF.doc.defaultView;
      if (!pF) return () => {};
      let HF;
      ! function(FF, jF) {
        const {
          mutationCb: pF,
          mousemoveCb: HF,
          mouseInteractionCb: oF,
          scrollCb: vF,
          viewportResizeCb: WF,
          inputCb: tF,
          mediaInteractionCb: KF,
          styleSheetRuleCb: zF,
          styleDeclarationCb: CF,
          canvasMutationCb: qF,
          fontCb: gF,
          selectionCb: iF,
          customElementCb: lF
        } = FF;
        FF.mutationCb = function() {
          jF.mutation && jF.mutation(...arguments), pF(...arguments)
        }, FF.mousemoveCb = function() {
          jF.mousemove && jF.mousemove(...arguments), HF(...arguments)
        }, FF.mouseInteractionCb = function() {
          jF.mouseInteraction && jF.mouseInteraction(...arguments), oF(...arguments)
        }, FF.scrollCb = function() {
          jF.scroll && jF.scroll(...arguments), vF(...arguments)
        }, FF.viewportResizeCb = function() {
          jF.viewportResize && jF.viewportResize(...arguments), WF(...arguments)
        }, FF.inputCb = function() {
          jF.input && jF.input(...arguments), tF(...arguments)
        }, FF.mediaInteractionCb = function() {
          jF.mediaInteaction && jF.mediaInteaction(...arguments), KF(...arguments)
        }, FF.styleSheetRuleCb = function() {
          jF.styleSheetRule && jF.styleSheetRule(...arguments), zF(...arguments)
        }, FF.styleDeclarationCb = function() {
          jF.styleDeclaration && jF.styleDeclaration(...arguments), CF(...arguments)
        }, FF.canvasMutationCb = function() {
          jF.canvasMutation && jF.canvasMutation(...arguments), qF(...arguments)
        }, FF.fontCb = function() {
          jF.font && jF.font(...arguments), gF(...arguments)
        }, FF.selectionCb = function() {
          jF.selection && jF.selection(...arguments), iF(...arguments)
        }, FF.customElementCb = function() {
          jF.customElement && jF.customElement(...arguments), lF(...arguments)
        }
      }(FF, jF);
      let oF = () => {};
      FF.recordDOM && ([HF, oF] = uW(FF, FF.doc));
      const vF = function(FF) {
          let {
            mousemoveCb: jF,
            sampling: pF,
            doc: HF,
            mirror: oF
          } = FF;
          if (!1 === pF.mousemove) return () => {};
          const vF = "number" === typeof pF.mousemove ? pF.mousemove : 50,
            WF = "number" === typeof pF.mousemoveCallback ? pF.mousemoveCallback : 500;
          let tF, KF = [];
          const zF = oW(SW((FF => {
              const pF = Date.now() - tF;
              jF(KF.map((FF => (FF.timeOffset -= pF, FF))), FF), KF = [], tF = null
            })), WF),
            CF = SW(oW(SW((FF => {
              const jF = cW(FF),
                {
                  clientX: pF,
                  clientY: HF
                } = lW(FF) ? FF.changedTouches[0] : FF;
              tF || (tF = Pv()), KF.push({
                x: pF,
                y: HF,
                id: oF.getId(jF),
                timeOffset: Pv() - tF
              }), zF("undefined" !== typeof DragEvent && FF instanceof DragEvent ? LW.Drag : FF instanceof MouseEvent ? LW.MouseMove : LW.TouchMove)
            })), vF, {
              trailing: !1
            })),
            qF = [jW("mousemove", CF, HF), jW("touchmove", CF, HF), jW("drag", CF, HF)];
          return SW((() => {
            qF.forEach((FF => FF()))
          }))
        }(FF),
        WF = rW(FF),
        tF = kW(FF),
        KF = function(FF, jF) {
          let {
            viewportResizeCb: pF
          } = FF, {
            win: HF
          } = jF, oF = -1, vF = -1;
          return jW("resize", SW(oW(SW((() => {
            const FF = tW(),
              jF = KW();
            oF === FF && vF === jF || (pF({
              width: Number(jF),
              height: Number(FF)
            }), oF = FF, vF = jF)
          })), 200)), HF)
        }(FF, {
          win: pF
        }),
        zF = function(FF) {
          let {
            inputCb: jF,
            doc: pF,
            mirror: HF,
            blockClass: oF,
            blockSelector: vF,
            ignoreClass: WF,
            ignoreSelector: tF,
            maskInputOptions: KF,
            maskInputFn: zF,
            sampling: CF,
            userTriggeredOnInput: qF
          } = FF;

          function gF(FF) {
            let jF = cW(FF);
            const HF = FF.isTrusted,
              CF = jF && jF.tagName;
            if (jF && "OPTION" === CF && (jF = FW.parentElement(jF)), !jF || !CF || PW.indexOf(CF) < 0 || CW(jF, oF, vF, !0)) return;
            if (jF.classList.contains(WF) || tF && jF.matches(tF)) return;
            let gF = jF.value,
              lF = !1;
            const sF = TF(jF) || "";
            "radio" === sF || "checkbox" === sF ? lF = jF.checked : (KF[CF.toLowerCase()] || KF[sF]) && (gF = mF({
              element: jF,
              maskInputOptions: KF,
              tagName: CF,
              type: sF,
              value: gF,
              maskInputFn: zF
            })), iF(jF, qF ? {
              text: gF,
              isChecked: lF,
              userTriggered: HF
            } : {
              text: gF,
              isChecked: lF
            });
            const ZF = jF.name;
            "radio" === sF && ZF && lF && pF.querySelectorAll(`input[type="radio"][name="${ZF}"]`).forEach((FF => {
              if (FF !== jF) {
                const jF = FF.value;
                iF(FF, qF ? {
                  text: jF,
                  isChecked: !lF,
                  userTriggered: !1
                } : {
                  text: jF,
                  isChecked: !lF
                })
              }
            }))
          }

          function iF(FF, pF) {
            const oF = NW.get(FF);
            if (!oF || oF.text !== pF.text || oF.isChecked !== pF.isChecked) {
              NW.set(FF, pF);
              const oF = HF.getId(FF);
              SW(jF)({
                ...pF,
                id: oF
              })
            }
          }
          const lF = ("last" === CF.input ? ["change"] : ["input", "change"]).map((FF => jW(FF, SW(gF), pF))),
            sF = pF.defaultView;
          if (!sF) return () => {
            lF.forEach((FF => FF()))
          };
          const ZF = sF.Object.getOwnPropertyDescriptor(sF.HTMLInputElement.prototype, "value"),
            yF = [
              [sF.HTMLInputElement.prototype, "value"],
              [sF.HTMLInputElement.prototype, "checked"],
              [sF.HTMLSelectElement.prototype, "value"],
              [sF.HTMLTextAreaElement.prototype, "value"],
              [sF.HTMLSelectElement.prototype, "selectedIndex"],
              [sF.HTMLOptionElement.prototype, "selected"]
            ];
          return ZF && ZF.set && lF.push(...yF.map((FF => vW(FF[0], FF[1], {
            set() {
              SW(gF)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, sF)))), SW((() => {
            lF.forEach((FF => FF()))
          }))
        }(FF),
        CF = function(FF) {
          let {
            mediaInteractionCb: jF,
            blockClass: pF,
            blockSelector: HF,
            mirror: oF,
            sampling: vF,
            doc: WF
          } = FF;
          const tF = SW((FF => oW(SW((vF => {
              const WF = cW(vF);
              if (!WF || CW(WF, pF, HF, !0)) return;
              const {
                currentTime: tF,
                volume: KF,
                muted: zF,
                playbackRate: CF,
                loop: qF
              } = WF;
              jF({
                type: FF,
                id: oF.getId(WF),
                currentTime: tF,
                volume: KF,
                muted: zF,
                playbackRate: CF,
                loop: qF
              })
            })), vF.media || 500))),
            KF = [jW("play", tF(VW.Play), WF), jW("pause", tF(VW.Pause), WF), jW("seeked", tF(VW.Seeked), WF), jW("volumechange", tF(VW.VolumeChange), WF), jW("ratechange", tF(VW.RateChange), WF)];
          return SW((() => {
            KF.forEach((FF => FF()))
          }))
        }(FF);
      let qF = () => {},
        gF = () => {},
        iF = () => {},
        lF = () => {};
      FF.recordDOM && (qF = function(FF, jF) {
        let {
          styleSheetRuleCb: pF,
          mirror: HF,
          stylesheetManager: oF
        } = FF, {
          win: vF
        } = jF;
        if (!vF.CSSStyleSheet || !vF.CSSStyleSheet.prototype) return () => {};
        const WF = vF.CSSStyleSheet.prototype.insertRule;
        vF.CSSStyleSheet.prototype.insertRule = new Proxy(WF, {
          apply: SW(((FF, jF, vF) => {
            const [WF, tF] = vF, {
              id: KF,
              styleId: zF
            } = jt(jF, HF, oF.styleMirror);
            return (KF && -1 !== KF || zF && -1 !== zF) && pF({
              id: KF,
              styleId: zF,
              adds: [{
                rule: WF,
                index: tF
              }]
            }), FF.apply(jF, vF)
          }))
        }), vF.CSSStyleSheet.prototype.addRule = function(FF, jF) {
          let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const HF = `${FF} { ${jF} }`;
          return vF.CSSStyleSheet.prototype.insertRule.apply(this, [HF, pF])
        };
        const tF = vF.CSSStyleSheet.prototype.deleteRule;
        let KF, zF;
        vF.CSSStyleSheet.prototype.deleteRule = new Proxy(tF, {
          apply: SW(((FF, jF, vF) => {
            const [WF] = vF, {
              id: tF,
              styleId: KF
            } = jt(jF, HF, oF.styleMirror);
            return (tF && -1 !== tF || KF && -1 !== KF) && pF({
              id: tF,
              styleId: KF,
              removes: [{
                index: WF
              }]
            }), FF.apply(jF, vF)
          }))
        }), vF.CSSStyleSheet.prototype.removeRule = function(FF) {
          return vF.CSSStyleSheet.prototype.deleteRule.apply(this, [FF])
        }, vF.CSSStyleSheet.prototype.replace && (KF = vF.CSSStyleSheet.prototype.replace, vF.CSSStyleSheet.prototype.replace = new Proxy(KF, {
          apply: SW(((FF, jF, vF) => {
            const [WF] = vF, {
              id: tF,
              styleId: KF
            } = jt(jF, HF, oF.styleMirror);
            return (tF && -1 !== tF || KF && -1 !== KF) && pF({
              id: tF,
              styleId: KF,
              replace: WF
            }), FF.apply(jF, vF)
          }))
        })), vF.CSSStyleSheet.prototype.replaceSync && (zF = vF.CSSStyleSheet.prototype.replaceSync, vF.CSSStyleSheet.prototype.replaceSync = new Proxy(zF, {
          apply: SW(((FF, jF, vF) => {
            const [WF] = vF, {
              id: tF,
              styleId: KF
            } = jt(jF, HF, oF.styleMirror);
            return (tF && -1 !== tF || KF && -1 !== KF) && pF({
              id: tF,
              styleId: KF,
              replaceSync: WF
            }), FF.apply(jF, vF)
          }))
        }));
        const CF = {};
        vt("CSSGroupingRule") ? CF.CSSGroupingRule = vF.CSSGroupingRule : (vt("CSSMediaRule") && (CF.CSSMediaRule = vF.CSSMediaRule), vt("CSSConditionRule") && (CF.CSSConditionRule = vF.CSSConditionRule), vt("CSSSupportsRule") && (CF.CSSSupportsRule = vF.CSSSupportsRule));
        const qF = {};
        return Object.entries(CF).forEach((FF => {
          let [jF, vF] = FF;
          qF[jF] = {
            insertRule: vF.prototype.insertRule,
            deleteRule: vF.prototype.deleteRule
          }, vF.prototype.insertRule = new Proxy(qF[jF].insertRule, {
            apply: SW(((FF, jF, vF) => {
              const [WF, tF] = vF, {
                id: KF,
                styleId: zF
              } = jt(jF.parentStyleSheet, HF, oF.styleMirror);
              return (KF && -1 !== KF || zF && -1 !== zF) && pF({
                id: KF,
                styleId: zF,
                adds: [{
                  rule: WF,
                  index: [...Ft(jF), tF || 0]
                }]
              }), FF.apply(jF, vF)
            }))
          }), vF.prototype.deleteRule = new Proxy(qF[jF].deleteRule, {
            apply: SW(((FF, jF, vF) => {
              const [WF] = vF, {
                id: tF,
                styleId: KF
              } = jt(jF.parentStyleSheet, HF, oF.styleMirror);
              return (tF && -1 !== tF || KF && -1 !== KF) && pF({
                id: tF,
                styleId: KF,
                removes: [{
                  index: [...Ft(jF), WF]
                }]
              }), FF.apply(jF, vF)
            }))
          })
        })), SW((() => {
          vF.CSSStyleSheet.prototype.insertRule = WF, vF.CSSStyleSheet.prototype.deleteRule = tF, KF && (vF.CSSStyleSheet.prototype.replace = KF), zF && (vF.CSSStyleSheet.prototype.replaceSync = zF), Object.entries(CF).forEach((FF => {
            let [jF, pF] = FF;
            pF.prototype.insertRule = qF[jF].insertRule, pF.prototype.deleteRule = qF[jF].deleteRule
          }))
        }))
      }(FF, {
        win: pF
      }), gF = pt(FF, FF.doc), iF = function(FF, jF) {
        let {
          styleDeclarationCb: pF,
          mirror: HF,
          ignoreCSSAttributes: oF,
          stylesheetManager: vF
        } = FF, {
          win: WF
        } = jF;
        const tF = WF.CSSStyleDeclaration.prototype.setProperty;
        WF.CSSStyleDeclaration.prototype.setProperty = new Proxy(tF, {
          apply: SW(((FF, jF, WF) => {
            var KF;
            const [zF, CF, qF] = WF;
            if (oF.has(zF)) return tF.apply(jF, [zF, CF, qF]);
            const {
              id: gF,
              styleId: iF
            } = jt(null == (KF = jF.parentRule) ? void 0 : KF.parentStyleSheet, HF, vF.styleMirror);
            return (gF && -1 !== gF || iF && -1 !== iF) && pF({
              id: gF,
              styleId: iF,
              set: {
                property: zF,
                value: CF,
                priority: qF
              },
              index: Ft(jF.parentRule)
            }), FF.apply(jF, WF)
          }))
        });
        const KF = WF.CSSStyleDeclaration.prototype.removeProperty;
        return WF.CSSStyleDeclaration.prototype.removeProperty = new Proxy(KF, {
          apply: SW(((FF, jF, WF) => {
            var tF;
            const [zF] = WF;
            if (oF.has(zF)) return KF.apply(jF, [zF]);
            const {
              id: CF,
              styleId: qF
            } = jt(null == (tF = jF.parentRule) ? void 0 : tF.parentStyleSheet, HF, vF.styleMirror);
            return (CF && -1 !== CF || qF && -1 !== qF) && pF({
              id: CF,
              styleId: qF,
              remove: {
                property: zF
              },
              index: Ft(jF.parentRule)
            }), FF.apply(jF, WF)
          }))
        }), SW((() => {
          WF.CSSStyleDeclaration.prototype.setProperty = tF, WF.CSSStyleDeclaration.prototype.removeProperty = KF
        }))
      }(FF, {
        win: pF
      }), FF.collectFonts && (lF = function(FF) {
        let {
          fontCb: jF,
          doc: pF
        } = FF;
        const HF = pF.defaultView;
        if (!HF) return () => {};
        const oF = [],
          vF = new WeakMap,
          WF = HF.FontFace;
        HF.FontFace = function(FF, jF, pF) {
          const HF = new WF(FF, jF, pF);
          return vF.set(HF, {
            family: FF,
            buffer: "string" !== typeof jF,
            descriptors: pF,
            fontSource: "string" === typeof jF ? jF : JSON.stringify(Array.from(new Uint8Array(jF)))
          }), HF
        };
        const tF = Nv(pF.fonts, "add", (function(FF) {
          return function(pF) {
            return setTimeout(SW((() => {
              const FF = vF.get(pF);
              FF && (jF(FF), vF.delete(pF))
            })), 0), FF.apply(this, [pF])
          }
        }));
        return oF.push((() => {
          HF.FontFace = WF
        })), oF.push(tF), SW((() => {
          oF.forEach((FF => FF()))
        }))
      }(FF)));
      const sF = function(FF) {
          const {
            doc: jF,
            mirror: pF,
            blockClass: HF,
            blockSelector: oF,
            selectionCb: vF
          } = FF;
          let WF = !0;
          const tF = SW((() => {
            const FF = jF.getSelection();
            if (!FF || WF && (null == FF ? void 0 : FF.isCollapsed)) return;
            WF = FF.isCollapsed || !1;
            const tF = [],
              KF = FF.rangeCount || 0;
            for (let jF = 0; jF < KF; jF++) {
              const vF = FF.getRangeAt(jF),
                {
                  startContainer: WF,
                  startOffset: KF,
                  endContainer: zF,
                  endOffset: CF
                } = vF;
              CW(WF, HF, oF, !0) || CW(zF, HF, oF, !0) || tF.push({
                start: pF.getId(WF),
                startOffset: KF,
                end: pF.getId(zF),
                endOffset: CF
              })
            }
            vF({
              TZ: tF
            })
          }));
          return tF(), jW("selectionchange", tF)
        }(FF),
        ZF = function(FF) {
          let {
            doc: jF,
            customElementCb: pF
          } = FF;
          const HF = jF.defaultView;
          return HF && HF.customElements ? Nv(HF.customElements, "define", (function(FF) {
            return function(jF, HF, oF) {
              try {
                pF({
                  define: {
                    name: jF
                  }
                })
              } catch (vF) {
                console.warn(`Custom element callback failed for ${jF}`)
              }
              return FF.apply(this, [jF, HF, oF])
            }
          })) : () => {}
        }(FF),
        yF = [];
      for (const JF of FF.plugins) yF.push(JF.observer(JF.callback, pF, JF.options));
      return SW((() => {
        wW.forEach((FF => FF.reset())), null == HF || HF.disconnect(), oF(), vF(), WF(), tF(), KF(), zF(), CF(), qF(), gF(), iF(), lF(), sF(), ZF(), yF.forEach((FF => FF()))
      }))
    }

    function ot(FF) {
      return "undefined" !== typeof window[FF]
    }

    function vt(FF) {
      return Boolean("undefined" !== typeof window[FF] && window[FF].prototype && "insertRule" in window[FF].prototype && "deleteRule" in window[FF].prototype)
    }
    class Wt {
      constructor(FF) {
        vF(this, "iframeIdToRemoteIdMap", new WeakMap), vF(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = FF
      }
      getId(FF, jF, pF, HF) {
        const oF = pF || this.getIdToRemoteIdMap(FF),
          vF = HF || this.getRemoteIdToIdMap(FF);
        let WF = oF.get(jF);
        return WF || (WF = this.generateIdFn(), oF.set(jF, WF), vF.set(WF, jF)), WF
      }
      getIds(FF, jF) {
        const pF = this.getIdToRemoteIdMap(FF),
          HF = this.getRemoteIdToIdMap(FF);
        return jF.map((jF => this.getId(FF, jF, pF, HF)))
      }
      getRemoteId(FF, jF, pF) {
        const HF = pF || this.getRemoteIdToIdMap(FF);
        if ("number" !== typeof jF) return jF;
        const oF = HF.get(jF);
        return oF || -1
      }
      getRemoteIds(FF, jF) {
        const pF = this.getRemoteIdToIdMap(FF);
        return jF.map((jF => this.getRemoteId(FF, jF, pF)))
      }
      reset(FF) {
        if (!FF) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(FF), this.iframeRemoteIdToIdMap.delete(FF)
      }
      getIdToRemoteIdMap(FF) {
        let jF = this.iframeIdToRemoteIdMap.get(FF);
        return jF || (jF = new Map, this.iframeIdToRemoteIdMap.set(FF, jF)), jF
      }
      getRemoteIdToIdMap(FF) {
        let jF = this.iframeRemoteIdToIdMap.get(FF);
        return jF || (jF = new Map, this.iframeRemoteIdToIdMap.set(FF, jF)), jF
      }
    }
    class tt {
      constructor(FF) {
        vF(this, "iframes", new WeakMap), vF(this, "crossOriginIframeMap", new WeakMap), vF(this, "crossOriginIframeMirror", new Wt(SF)), vF(this, "crossOriginIframeStyleMirror"), vF(this, "crossOriginIframeRootIdMap", new WeakMap), vF(this, "mirror"), vF(this, "mutationCb"), vF(this, "wrappedEmit"), vF(this, "loadListener"), vF(this, "stylesheetManager"), vF(this, "recordCrossOriginIframes"), this.mutationCb = FF.mutationCb, this.wrappedEmit = FF.wrappedEmit, this.stylesheetManager = FF.stylesheetManager, this.recordCrossOriginIframes = FF.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Wt(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = FF.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(FF) {
        this.iframes.set(FF, !0), FF.contentWindow && this.crossOriginIframeMap.set(FF.contentWindow, FF)
      }
      addLoadListener(FF) {
        this.loadListener = FF
      }
      attachIframe(FF, jF) {
        var pF, HF;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(FF),
            nextId: null,
            node: jF
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (pF = FF.contentWindow) || pF.addEventListener("message", this.handleMessage.bind(this))), null == (HF = this.loadListener) || HF.call(this, FF), FF.contentDocument && FF.contentDocument.adoptedStyleSheets && FF.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(FF.contentDocument.adoptedStyleSheets, this.mirror.getId(FF.contentDocument))
      }
      handleMessage(FF) {
        const jF = FF;
        if ("rrweb" !== jF.data.type || jF.origin !== jF.data.origin) return;
        if (!FF.source) return;
        const pF = this.crossOriginIframeMap.get(FF.source);
        if (!pF) return;
        const HF = this.transformCrossOriginEvent(pF, jF.data.event);
        HF && this.wrappedEmit(HF, jF.data.isCheckout)
      }
      transformCrossOriginEvent(FF, jF) {
        var pF;
        switch (jF.type) {
          case TW.FullSnapshot: {
            this.crossOriginIframeMirror.reset(FF), this.crossOriginIframeStyleMirror.reset(FF), this.replaceIdOnNode(jF.data.node, FF);
            const pF = jF.data.node.id;
            return this.crossOriginIframeRootIdMap.set(FF, pF), this.patchRootIdOnNode(jF.data.node, pF), {
              timestamp: jF.timestamp,
              type: TW.IncrementalSnapshot,
              data: {
                source: LW.Mutation,
                adds: [{
                  parentId: this.mirror.getId(FF),
                  nextId: null,
                  node: jF.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case TW.Meta:
          case TW.Load:
          case TW.DomContentLoaded:
            return !1;
          case TW.Plugin:
            return jF;
          case TW.Custom:
            return this.replaceIds(jF.data.payload, FF, ["id", "parentId", "previousId", "nextId"]), jF;
          case TW.IncrementalSnapshot:
            switch (jF.data.source) {
              case LW.Mutation:
                return jF.data.adds.forEach((jF => {
                  this.replaceIds(jF, FF, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(jF.node, FF);
                  const pF = this.crossOriginIframeRootIdMap.get(FF);
                  pF && this.patchRootIdOnNode(jF.node, pF)
                })), jF.data.removes.forEach((jF => {
                  this.replaceIds(jF, FF, ["parentId", "id"])
                })), jF.data.attributes.forEach((jF => {
                  this.replaceIds(jF, FF, ["id"])
                })), jF.data.texts.forEach((jF => {
                  this.replaceIds(jF, FF, ["id"])
                })), jF;
              case LW.Drag:
              case LW.TouchMove:
              case LW.MouseMove:
                return jF.data.positions.forEach((jF => {
                  this.replaceIds(jF, FF, ["id"])
                })), jF;
              case LW.ViewportResize:
                return !1;
              case LW.MediaInteraction:
              case LW.MouseInteraction:
              case LW.Scroll:
              case LW.CanvasMutation:
              case LW.Input:
                return this.replaceIds(jF.data, FF, ["id"]), jF;
              case LW.StyleSheetRule:
              case LW.StyleDeclaration:
                return this.replaceIds(jF.data, FF, ["id"]), this.replaceStyleIds(jF.data, FF, ["styleId"]), jF;
              case LW.Font:
                return jF;
              case LW.Selection:
                return jF.data.TZ.forEach((jF => {
                  this.replaceIds(jF, FF, ["start", "end"])
                })), jF;
              case LW.AdoptedStyleSheet:
                return this.replaceIds(jF.data, FF, ["id"]), this.replaceStyleIds(jF.data, FF, ["styleIds"]), null == (pF = jF.data.styles) || pF.forEach((jF => {
                  this.replaceStyleIds(jF, FF, ["styleId"])
                })), jF
            }
        }
        return !1
      }
      replace(FF, jF, pF, HF) {
        for (const oF of HF)(Array.isArray(jF[oF]) || "number" === typeof jF[oF]) && (Array.isArray(jF[oF]) ? jF[oF] = FF.getIds(pF, jF[oF]) : jF[oF] = FF.getId(pF, jF[oF]));
        return jF
      }
      replaceIds(FF, jF, pF) {
        return this.replace(this.crossOriginIframeMirror, FF, jF, pF)
      }
      replaceStyleIds(FF, jF, pF) {
        return this.replace(this.crossOriginIframeStyleMirror, FF, jF, pF)
      }
      replaceIdOnNode(FF, jF) {
        this.replaceIds(FF, jF, ["id", "rootId"]), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.replaceIdOnNode(FF, jF)
        }))
      }
      patchRootIdOnNode(FF, jF) {
        FF.type === dW.Document || FF.rootId || (FF.rootId = jF), "childNodes" in FF && FF.childNodes.forEach((FF => {
          this.patchRootIdOnNode(FF, jF)
        }))
      }
    }
    class Kt {
      constructor(FF) {
        vF(this, "shadowDoms", new WeakSet), vF(this, "mutationCb"), vF(this, "scrollCb"), vF(this, "bypassOptions"), vF(this, "mirror"), vF(this, "restoreHandlers", []), this.mutationCb = FF.mutationCb, this.scrollCb = FF.scrollCb, this.bypassOptions = FF.bypassOptions, this.mirror = FF.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(FF, jF) {
        if (!bF(FF)) return;
        if (this.shadowDoms.has(FF)) return;
        this.shadowDoms.add(FF);
        const [pF] = uW({
          ...this.bypassOptions,
          doc: jF,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, FF);
        this.restoreHandlers.push((() => pF.disconnect())), this.restoreHandlers.push(kW({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: FF,
          mirror: this.mirror
        })), setTimeout((() => {
          FF.adoptedStyleSheets && FF.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(FF.adoptedStyleSheets, this.mirror.getId(FW.host(FF))), this.restoreHandlers.push(pt({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, FF))
        }), 0)
      }
      observeAttachShadow(FF) {
        FF.contentWindow && FF.contentDocument && this.patchAttachShadow(FF.contentWindow.Element, FF.contentDocument)
      }
      patchAttachShadow(FF, jF) {
        const pF = this;
        this.restoreHandlers.push(Nv(FF.prototype, "attachShadow", (function(FF) {
          return function(HF) {
            const oF = FF.call(this, HF),
              vF = FW.shadowRoot(this);
            return vF && MW(this) && pF.addShadowRoot(vF, jF), oF
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((FF => {
          try {
            FF()
          } catch (jF) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var zt = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Ct = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), qt = 0; qt < 64; qt++) Ct[zt.charCodeAt(qt)] = qt;
    const gt = new Map;
    const it = (FF, jF, pF) => {
      if (!FF || !Zt(FF, jF) && "object" !== typeof FF) return;
      const HF = function(FF, jF) {
        let pF = gt.get(FF);
        return pF || (pF = new Map, gt.set(FF, pF)), pF.has(jF) || pF.set(jF, []), pF.get(jF)
      }(pF, FF.constructor.name);
      let oF = HF.indexOf(FF);
      return -1 === oF && (oF = HF.length, HF.push(FF)), oF
    };

    function lt(FF, jF, pF) {
      if (FF instanceof Array) return FF.map((FF => lt(FF, jF, pF)));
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
            var jF, pF = new Uint8Array(FF),
              HF = pF.length,
              oF = "";
            for (jF = 0; jF < HF; jF += 3) oF += zt[pF[jF] >> 2], oF += zt[(3 & pF[jF]) << 4 | pF[jF + 1] >> 4], oF += zt[(15 & pF[jF + 1]) << 2 | pF[jF + 2] >> 6], oF += zt[63 & pF[jF + 2]];
            return HF % 3 === 2 ? oF = oF.substring(0, oF.length - 1) + "=" : HF % 3 === 1 && (oF = oF.substring(0, oF.length - 2) + "=="), oF
          }(FF)
        }
      }
      if (FF instanceof DataView) {
        return {
          rr_type: FF.constructor.name,
          args: [lt(FF.buffer, jF, pF), FF.byteOffset, FF.byteLength]
        }
      }
      if (FF instanceof HTMLImageElement) {
        const jF = FF.constructor.name,
          {
            src: pF
          } = FF;
        return {
          rr_type: jF,
          src: pF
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
          args: [lt(FF.data, jF, pF), FF.width, FF.height]
        }
      }
      if (Zt(FF, jF) || "object" === typeof FF) {
        return {
          rr_type: FF.constructor.name,
          index: it(FF, jF, pF)
        }
      }
      return FF
    }
    const st = (FF, jF, pF) => FF.map((FF => lt(FF, jF, pF))),
      Zt = (FF, jF) => {
        const pF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((FF => "function" === typeof jF[FF]));
        return Boolean(pF.find((pF => FF instanceof jF[pF])))
      };

    function yt(FF, jF, pF, HF) {
      const oF = [];
      try {
        const vF = Nv(FF.HTMLCanvasElement.prototype, "getContext", (function(FF) {
          return function(oF) {
            for (var vF = arguments.length, WF = new Array(vF > 1 ? vF - 1 : 0), tF = 1; tF < vF; tF++) WF[tF - 1] = arguments[tF];
            if (!CW(this, jF, pF, !0)) {
              const FF = function(FF) {
                return "experimental-webgl" === FF ? "webgl" : FF
              }(oF);
              if ("__context" in this || (this.__context = FF), HF && ["webgl", "webgl2"].includes(FF))
                if (WF[0] && "object" === typeof WF[0]) {
                  const FF = WF[0];
                  FF.preserveDrawingBuffer || (FF.preserveDrawingBuffer = !0)
                } else WF.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return FF.apply(this, [oF, ...WF])
          }
        }));
        oF.push(vF)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        oF.forEach((FF => FF()))
      }
    }

    function Jt(FF, jF, pF, HF, oF, vF) {
      const WF = [],
        tF = Object.getOwnPropertyNames(FF);
      for (const KF of tF)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(KF)) try {
          if ("function" !== typeof FF[KF]) continue;
          const tF = Nv(FF, KF, (function(FF) {
            return function() {
              for (var WF = arguments.length, tF = new Array(WF), zF = 0; zF < WF; zF++) tF[zF] = arguments[zF];
              const CF = FF.apply(this, tF);
              if (it(CF, vF, this), "tagName" in this.canvas && !CW(this.canvas, HF, oF, !0)) {
                const FF = st(tF, vF, this),
                  HF = {
                    type: jF,
                    property: KF,
                    args: FF
                  };
                pF(this.canvas, HF)
              }
              return CF
            }
          }));
          WF.push(tF)
        } catch {
          const HF = vW(FF, KF, {
            set(FF) {
              pF(this.canvas, {
                type: jF,
                property: KF,
                args: [FF],
                setter: !0
              })
            }
          });
          WF.push(HF)
        }
      return WF
    }
    const Rt = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Dt = "undefined" !== typeof self && self.Blob && new Blob([Rt], {
        type: "text/javascript;charset=utf-8"
      });

    function ht(FF) {
      let jF;
      try {
        if (jF = Dt && (self.URL || self.webkitURL).createObjectURL(Dt), !jF) throw "";
        const pF = new Worker(jF, {
          name: null == FF ? void 0 : FF.name
        });
        return pF.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(jF)
        })), pF
      } catch (pF) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Rt), {
          name: null == FF ? void 0 : FF.name
        })
      } finally {
        jF && (self.URL || self.webkitURL).revokeObjectURL(jF)
      }
    }
    class bt {
      constructor(FF) {
        vF(this, "pendingCanvasMutations", new Map), vF(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), vF(this, "mirror"), vF(this, "mutationCb"), vF(this, "resetObservers"), vF(this, "frozen", !1), vF(this, "locked", !1), vF(this, "processMutation", ((FF, jF) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(FF) || this.pendingCanvasMutations.set(FF, []), this.pendingCanvasMutations.get(FF).push(jF)
        }));
        const {
          sampling: jF = "all",
          win: pF,
          blockClass: HF,
          blockSelector: oF,
          recordCanvas: WF,
          dataURLOptions: tF
        } = FF;
        this.mutationCb = FF.mutationCb, this.mirror = FF.mirror, WF && "all" === jF && this.initCanvasMutationObserver(pF, HF, oF), WF && "number" === typeof jF && this.initCanvasFPSObserver(jF, pF, HF, oF, {
          dataURLOptions: tF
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
      initCanvasFPSObserver(FF, jF, pF, HF, oF) {
        const vF = yt(jF, pF, HF, !0),
          WF = new Map,
          tF = new ht;
        tF.onmessage = FF => {
          const {
            id: jF
          } = FF.data;
          if (WF.set(jF, !1), !("base64" in FF.data)) return;
          const {
            base64: pF,
            type: HF,
            width: oF,
            height: vF
          } = FF.data;
          this.mutationCb({
            id: jF,
            type: aW["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, oF, vF]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: pF
                  }],
                  type: HF
                }]
              }, 0, 0]
            }]
          })
        };
        const KF = 1e3 / FF;
        let zF, CF = 0;
        const qF = FF => {
          CF && FF - CF < KF || (CF = FF, (() => {
            const FF = [];
            return jF.document.querySelectorAll("canvas").forEach((jF => {
              CW(jF, pF, HF, !0) || FF.push(jF)
            })), FF
          })().forEach((async FF => {
            var jF;
            const pF = this.mirror.getId(FF);
            if (WF.get(pF)) return;
            if (0 === FF.width || 0 === FF.height) return;
            if (WF.set(pF, !0), ["webgl", "webgl2"].includes(FF.__context)) {
              const pF = FF.getContext(FF.__context);
              !1 === (null == (jF = null == pF ? void 0 : pF.getContextAttributes()) ? void 0 : jF.preserveDrawingBuffer) && pF.clear(pF.COLOR_BUFFER_BIT)
            }
            const HF = await createImageBitmap(FF);
            tF.postMessage({
              id: pF,
              bitmap: HF,
              width: FF.width,
              height: FF.height,
              dataURLOptions: oF.dataURLOptions
            }, [HF])
          }))), zF = requestAnimationFrame(qF)
        };
        zF = requestAnimationFrame(qF), this.resetObservers = () => {
          vF(), cancelAnimationFrame(zF)
        }
      }
      initCanvasMutationObserver(FF, jF, pF) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const HF = yt(FF, jF, pF, !1),
          oF = function(FF, jF, pF, HF) {
            const oF = [],
              vF = Object.getOwnPropertyNames(jF.CanvasRenderingContext2D.prototype);
            for (const WF of vF) try {
              if ("function" !== typeof jF.CanvasRenderingContext2D.prototype[WF]) continue;
              const vF = Nv(jF.CanvasRenderingContext2D.prototype, WF, (function(oF) {
                return function() {
                  for (var vF = arguments.length, tF = new Array(vF), KF = 0; KF < vF; KF++) tF[KF] = arguments[KF];
                  return CW(this.canvas, pF, HF, !0) || setTimeout((() => {
                    const pF = st(tF, jF, this);
                    FF(this.canvas, {
                      type: aW["2D"],
                      property: WF,
                      args: pF
                    })
                  }), 0), oF.apply(this, tF)
                }
              }));
              oF.push(vF)
            } catch {
              const pF = vW(jF.CanvasRenderingContext2D.prototype, WF, {
                set(jF) {
                  FF(this.canvas, {
                    type: aW["2D"],
                    property: WF,
                    args: [jF],
                    setter: !0
                  })
                }
              });
              oF.push(pF)
            }
            return () => {
              oF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, jF, pF),
          vF = function(FF, jF, pF, HF) {
            const oF = [];
            return "undefined" !== typeof jF.WebGLRenderingContext && oF.push(...Jt(jF.WebGLRenderingContext.prototype, aW.WebGL, FF, pF, HF, jF)), "undefined" !== typeof jF.WebGL2RenderingContext && oF.push(...Jt(jF.WebGL2RenderingContext.prototype, aW.WebGL2, FF, pF, HF, jF)), () => {
              oF.forEach((FF => FF()))
            }
          }(this.processMutation.bind(this), FF, jF, pF);
        this.resetObservers = () => {
          HF(), oF(), vF()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const FF = jF => {
          this.rafStamps.latestId = jF, requestAnimationFrame(FF)
        };
        requestAnimationFrame(FF)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((FF, jF) => {
          const pF = this.mirror.getId(jF);
          this.flushPendingCanvasMutationFor(jF, pF)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(FF, jF) {
        if (this.frozen || this.locked) return;
        const pF = this.pendingCanvasMutations.get(FF);
        if (!pF || -1 === jF) return;
        const HF = pF.map((FF => {
            const {
              type: jF,
              ...pF
            } = FF;
            return pF
          })),
          {
            type: oF
          } = pF[0];
        this.mutationCb({
          id: jF,
          type: oF,
          commands: HF
        }), this.pendingCanvasMutations.delete(FF)
      }
    }
    class Ot {
      constructor(FF) {
        vF(this, "trackedLinkElements", new WeakSet), vF(this, "mutationCb"), vF(this, "adoptedStyleSheetCb"), vF(this, "styleMirror", new XW), this.mutationCb = FF.mutationCb, this.adoptedStyleSheetCb = FF.adoptedStyleSheetCb
      }
      attachLinkElement(FF, jF) {
        "_cssText" in jF.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: jF.id,
            attributes: jF.attributes
          }]
        }), this.trackLinkElement(FF)
      }
      trackLinkElement(FF) {
        this.trackedLinkElements.has(FF) || (this.trackedLinkElements.add(FF), this.trackStylesheetInLinkElement(FF))
      }
      adoptStyleSheets(FF, jF) {
        if (0 === FF.length) return;
        const pF = {
            id: jF,
            styleIds: []
          },
          HF = [];
        for (const oF of FF) {
          let FF;
          this.styleMirror.has(oF) ? FF = this.styleMirror.getId(oF) : (FF = this.styleMirror.add(oF), HF.push({
            styleId: FF,
            rules: Array.from(oF.rules || CSSRule, ((FF, jF) => ({
              rule: YF(FF, oF.href),
              index: jF
            })))
          })), pF.styleIds.push(FF)
        }
        HF.length > 0 && (pF.styles = HF), this.adoptedStyleSheetCb(pF)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(FF) {}
    }
    class Yt {
      constructor() {
        vF(this, "nodeMap", new WeakMap), vF(this, "active", !1)
      }
      inOtherBuffer(FF, jF) {
        const pF = this.nodeMap.get(FF);
        return pF && Array.from(pF).some((FF => FF !== jF))
      }
      add(FF, jF) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(FF, (this.nodeMap.get(FF) || new Set).add(jF))
      }
      destroy() {}
    }
    let Xt, Qt, mt, It = !1;
    try {
      if (2 !== Array.from([1], (FF => 2 * FF))[0]) {
        const FF = document.createElement("iframe");
        document.body.appendChild(FF), Array.from = (null == (HF = FF.contentWindow) ? void 0 : HF.Array.from) || Array.from, document.body.removeChild(FF)
      }
    } catch (sK) {
      console.debug("Unable to override Array.from", sK)
    }
    const Mt = QF();

    function Tt() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: jF,
        checkoutEveryNms: pF,
        checkoutEveryNth: HF,
        blockClass: oF = "rr-block",
        blockSelector: vF = null,
        ignoreClass: WF = "rr-ignore",
        ignoreSelector: tF = null,
        maskTextClass: KF = "rr-mask",
        maskTextSelector: zF = null,
        inlineStylesheet: CF = !0,
        maskAllInputs: qF,
        maskInputOptions: gF,
        slimDOMOptions: iF,
        maskInputFn: lF,
        maskTextFn: sF,
        hooks: ZF,
        packFn: yF,
        sampling: JF = {},
        dataURLOptions: RF = {},
        mousemoveWait: DF,
        recordDOM: hF = !0,
        recordCanvas: bF = !1,
        recordCrossOriginIframes: OF = !1,
        recordAfter: YF = ("DOMContentLoaded" === FF.recordAfter ? FF.recordAfter : "load"),
        userTriggeredOnInput: QF = !1,
        collectFonts: mF = !1,
        inlineImages: IF = !1,
        plugins: MF,
        keepIframeSrcFn: TF = () => !1,
        ignoreCSSAttributes: LF = new Set([]),
        errorHandler: xF
      } = FF;
      GW = xF;
      const fF = !OF || window.parent === window;
      let aF = !1;
      if (!fF) try {
        window.parent.document && (aF = !1)
      } catch (uF) {
        aF = !0
      }
      if (fF && !jF) throw new Error("emit function is required");
      if (!fF && !aF) return () => {};
      void 0 !== DF && void 0 === JF.mousemove && (JF.mousemove = DF), Mt.reset();
      const VF = !0 === qF ? {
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
        } : void 0 !== gF ? gF : {
          password: !0
        },
        EF = tj(iF);
      let dF;
      sW();
      let nF = 0;
      const BF = FF => {
        for (const jF of MF || []) jF.eventProcessor && (FF = jF.eventProcessor(FF));
        return yF && !aF && (FF = yF(FF)), FF
      };
      Xt = (FF, oF) => {
        var vF;
        const WF = FF;
        if (WF.timestamp = Pv(), !(null == (vF = wW[0]) ? void 0 : vF.isFrozen()) || WF.type === TW.FullSnapshot || WF.type === TW.IncrementalSnapshot && WF.data.source === LW.Mutation || wW.forEach((FF => FF.unfreeze())), fF) null == jF || jF(BF(WF), oF);
        else if (aF) {
          const FF = {
            type: "rrweb",
            event: BF(WF),
            origin: window.location.origin,
            isCheckout: oF
          };
          window.parent.postMessage(FF, "*")
        }
        if (WF.type === TW.FullSnapshot) dF = WF, nF = 0;
        else if (WF.type === TW.IncrementalSnapshot) {
          if (WF.data.source === LW.Mutation && WF.data.isAttachIframe) return;
          nF++;
          const FF = HF && nF >= HF,
            jF = pF && WF.timestamp - dF.timestamp > pF;
          (FF || jF) && Qt(!0)
        }
      };
      const AF = FF => {
          Xt({
            type: TW.IncrementalSnapshot,
            data: {
              source: LW.Mutation,
              ...FF
            }
          })
        },
        UF = FF => Xt({
          type: TW.IncrementalSnapshot,
          data: {
            source: LW.Scroll,
            ...FF
          }
        }),
        eF = FF => Xt({
          type: TW.IncrementalSnapshot,
          data: {
            source: LW.CanvasMutation,
            ...FF
          }
        }),
        GF = new Ot({
          mutationCb: AF,
          adoptedStyleSheetCb: FF => Xt({
            type: TW.IncrementalSnapshot,
            data: {
              source: LW.AdoptedStyleSheet,
              ...FF
            }
          })
        }),
        SF = new tt({
          mirror: Mt,
          mutationCb: AF,
          stylesheetManager: GF,
          recordCrossOriginIframes: OF,
          wrappedEmit: Xt
        });
      for (const XF of MF || []) XF.getMirror && XF.getMirror({
        nodeMirror: Mt,
        crossOriginIframeMirror: SF.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: SF.crossOriginIframeStyleMirror
      });
      const wF = new Yt;
      mt = new bt({
        recordCanvas: bF,
        mutationCb: eF,
        win: window,
        blockClass: oF,
        blockSelector: vF,
        mirror: Mt,
        sampling: JF.canvas,
        dataURLOptions: RF
      });
      const cF = new Kt({
        mutationCb: AF,
        scrollCb: UF,
        bypassOptions: {
          blockClass: oF,
          blockSelector: vF,
          maskTextClass: KF,
          maskTextSelector: zF,
          inlineStylesheet: CF,
          maskInputOptions: VF,
          dataURLOptions: RF,
          maskTextFn: sF,
          maskInputFn: lF,
          recordCanvas: bF,
          inlineImages: IF,
          sampling: JF,
          slimDOMOptions: EF,
          iframeManager: SF,
          stylesheetManager: GF,
          canvasManager: mt,
          keepIframeSrcFn: TF,
          processedNodeManager: wF
        },
        mirror: Mt
      });
      Qt = function() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!hF) return;
        Xt({
          type: TW.Meta,
          data: {
            href: window.location.href,
            width: KW(),
            height: tW()
          }
        }, FF), GF.reset(), cF.init(), wW.forEach((FF => FF.lock()));
        const jF = function(FF, jF) {
          const {
            mirror: pF = new XF,
            blockClass: HF = "rr-block",
            blockSelector: oF = null,
            maskTextClass: vF = "rr-mask",
            maskTextSelector: WF = null,
            inlineStylesheet: tF = !0,
            inlineImages: KF = !1,
            recordCanvas: zF = !1,
            maskAllInputs: CF = !1,
            maskTextFn: qF,
            maskInputFn: gF,
            slimDOM: iF = !1,
            dataURLOptions: lF,
            preserveWhiteSpace: sF,
            onSerialize: ZF,
            onIframeLoad: yF,
            iframeLoadTimeout: JF,
            onStylesheetLoad: RF,
            stylesheetLoadTimeout: DF,
            keepIframeSrcFn: hF = () => !1
          } = jF;
          return Kj(FF, {
            doc: FF,
            mirror: pF,
            blockClass: HF,
            blockSelector: oF,
            maskTextClass: vF,
            maskTextSelector: WF,
            skipChild: !1,
            inlineStylesheet: tF,
            maskInputOptions: !0 === CF ? {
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
            } : !1 === CF ? {
              password: !0
            } : CF,
            maskTextFn: qF,
            maskInputFn: gF,
            slimDOMOptions: tj(iF),
            dataURLOptions: lF,
            inlineImages: KF,
            recordCanvas: zF,
            preserveWhiteSpace: sF,
            onSerialize: ZF,
            onIframeLoad: yF,
            iframeLoadTimeout: JF,
            onStylesheetLoad: RF,
            stylesheetLoadTimeout: DF,
            keepIframeSrcFn: hF,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Mt,
          blockClass: oF,
          blockSelector: vF,
          maskTextClass: KF,
          maskTextSelector: zF,
          inlineStylesheet: CF,
          maskAllInputs: VF,
          maskTextFn: sF,
          maskInputFn: lF,
          slimDOM: EF,
          dataURLOptions: RF,
          recordCanvas: bF,
          inlineImages: IF,
          onSerialize: FF => {
            JW(FF, Mt) && SF.addIframe(FF), RW(FF, Mt) && GF.trackLinkElement(FF), hW(FF) && cF.addShadowRoot(FW.shadowRoot(FF), document)
          },
          onIframeLoad: (FF, jF) => {
            SF.attachIframe(FF, jF), cF.observeAttachShadow(FF)
          },
          onStylesheetLoad: (FF, jF) => {
            GF.attachLinkElement(FF, jF)
          },
          keepIframeSrcFn: TF
        });
        if (!jF) return console.warn("Failed to snapshot the document");
        Xt({
          type: TW.FullSnapshot,
          data: {
            node: jF,
            initialOffset: WW(window)
          }
        }, FF), wW.forEach((FF => FF.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && GF.adoptStyleSheets(document.adoptedStyleSheets, Mt.getId(document))
      };
      try {
        const FF = [],
          jF = FF => {
            var jF;
            return SW(Ht)({
              mutationCb: AF,
              mousemoveCb: (FF, jF) => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: jF,
                  positions: FF
                }
              }),
              mouseInteractionCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.MouseInteraction,
                  ...FF
                }
              }),
              scrollCb: UF,
              viewportResizeCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.ViewportResize,
                  ...FF
                }
              }),
              inputCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.Input,
                  ...FF
                }
              }),
              mediaInteractionCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.MediaInteraction,
                  ...FF
                }
              }),
              styleSheetRuleCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.StyleSheetRule,
                  ...FF
                }
              }),
              styleDeclarationCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.StyleDeclaration,
                  ...FF
                }
              }),
              canvasMutationCb: eF,
              fontCb: FF => Xt({
                type: TW.IncrementalSnapshot,
                data: {
                  source: LW.Font,
                  ...FF
                }
              }),
              selectionCb: FF => {
                Xt({
                  type: TW.IncrementalSnapshot,
                  data: {
                    source: LW.Selection,
                    ...FF
                  }
                })
              },
              customElementCb: FF => {
                Xt({
                  type: TW.IncrementalSnapshot,
                  data: {
                    source: LW.CustomElement,
                    ...FF
                  }
                })
              },
              blockClass: oF,
              ignoreClass: WF,
              ignoreSelector: tF,
              maskTextClass: KF,
              maskTextSelector: zF,
              maskInputOptions: VF,
              inlineStylesheet: CF,
              sampling: JF,
              recordDOM: hF,
              recordCanvas: bF,
              inlineImages: IF,
              userTriggeredOnInput: QF,
              collectFonts: mF,
              doc: FF,
              maskInputFn: lF,
              maskTextFn: sF,
              keepIframeSrcFn: TF,
              blockSelector: vF,
              slimDOMOptions: EF,
              dataURLOptions: RF,
              mirror: Mt,
              iframeManager: SF,
              stylesheetManager: GF,
              shadowDomManager: cF,
              processedNodeManager: wF,
              canvasManager: mt,
              ignoreCSSAttributes: LF,
              plugins: (null == (jF = null == MF ? void 0 : MF.filter((FF => FF.observer))) ? void 0 : jF.map((FF => ({
                observer: FF.observer,
                options: FF.options,
                callback: jF => Xt({
                  type: TW.Plugin,
                  data: {
                    plugin: FF.name,
                    payload: jF
                  }
                })
              })))) || []
            }, ZF)
          };
        SF.addLoadListener((pF => {
          try {
            FF.push(jF(pF.contentDocument))
          } catch (HF) {
            console.warn(HF)
          }
        }));
        const pF = () => {
          Qt(), FF.push(jF(document)), It = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? pF() : (FF.push(jW("DOMContentLoaded", (() => {
          Xt({
            type: TW.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === YF && pF()
        }))), FF.push(jW("load", (() => {
          Xt({
            type: TW.Load,
            data: {}
          }), "load" === YF && pF()
        }), window))), () => {
          FF.forEach((FF => {
            try {
              FF()
            } catch (jF) {
              String(jF).toLowerCase().includes("cross-origin") || console.warn(jF)
            }
          })), wF.destroy(), It = !1, GW = void 0
        }
      } catch (rF) {
        console.warn(rF)
      }
    }

    function Lt() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in jF.documentElement.style && !0 !== FF.__forceSmoothScrollPolyfill__) return;
      const pF = FF.HTMLElement || FF.Element,
        HF = {
          scroll: FF.scroll || FF.scrollTo,
          scrollBy: FF.scrollBy,
          elementScroll: pF.prototype.scroll || tF,
          scrollIntoView: pF.prototype.scrollIntoView
        },
        oF = FF.performance && FF.performance.now ? FF.performance.now.bind(FF.performance) : Date.now;
      const vF = (WF = FF.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(WF) ? 1 : 0);
      var WF;

      function tF(FF, jF) {
        this.scrollLeft = FF, this.scrollTop = jF
      }

      function KF(FF) {
        if (null === FF || "object" !== typeof FF || void 0 === FF.behavior || "auto" === FF.behavior || "instant" === FF.behavior) return !0;
        if ("object" === typeof FF && "smooth" === FF.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + FF.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function zF(FF, jF) {
        return "Y" === jF ? FF.clientHeight + vF < FF.scrollHeight : "X" === jF ? FF.clientWidth + vF < FF.scrollWidth : void 0
      }

      function CF(jF, pF) {
        const HF = FF.getComputedStyle(jF, null)["overflow" + pF];
        return "auto" === HF || "scroll" === HF
      }

      function qF(FF) {
        const jF = zF(FF, "Y") && CF(FF, "Y"),
          pF = zF(FF, "X") && CF(FF, "X");
        return jF || pF
      }

      function gF(jF) {
        let pF, HF, vF, WF = (oF() - jF.startTime) / 468;
        var tF;
        WF = WF > 1 ? 1 : WF, tF = WF, pF = .5 * (1 - Math.cos(Math.PI * tF)), HF = jF.startX + (jF.x - jF.startX) * pF, vF = jF.startY + (jF.y - jF.startY) * pF, jF.method.call(jF.scrollable, HF, vF), HF === jF.x && vF === jF.y || FF.requestAnimationFrame(gF.bind(FF, jF))
      }

      function iF(pF, vF, WF) {
        let KF, zF, CF, qF;
        const iF = oF();
        pF === jF.body ? (KF = FF, zF = FF.scrollX || FF.pageXOffset, CF = FF.scrollY || FF.pageYOffset, qF = HF.scroll) : (KF = pF, zF = pF.scrollLeft, CF = pF.scrollTop, qF = tF), gF({
          scrollable: KF,
          method: qF,
          startTime: iF,
          startX: zF,
          startY: CF,
          x: vF,
          y: WF
        })
      }
      FF.scroll = FF.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== KF(arguments[0]) ? iF.call(FF, jF.body, void 0 !== arguments[0].left ? ~~arguments[0].left : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : FF.scrollY || FF.pageYOffset) : HF.scroll.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : FF.scrollX || FF.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : FF.scrollY || FF.pageYOffset))
      }, FF.scrollBy = function() {
        void 0 !== arguments[0] && (KF(arguments[0]) ? HF.scrollBy.call(FF, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : iF.call(FF, jF.body, ~~arguments[0].left + (FF.scrollX || FF.pageXOffset), ~~arguments[0].top + (FF.scrollY || FF.pageYOffset)))
      }, pF.prototype.scroll = pF.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === KF(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void HF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const FF = arguments[0].left,
          jF = arguments[0].top;
        iF.call(this, this, "undefined" === typeof FF ? this.scrollLeft : ~~FF, "undefined" === typeof jF ? this.scrollTop : ~~jF)
      }, pF.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== KF(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : HF.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, pF.prototype.scrollIntoView = function() {
        if (!0 === KF(arguments[0])) return void HF.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const pF = function(FF) {
            for (; FF !== jF.body && !1 === qF(FF);) FF = FF.parentNode || FF.host;
            return FF
          }(this),
          oF = pF.getBoundingClientRect(),
          vF = this.getBoundingClientRect();
        pF !== jF.body ? (iF.call(this, pF, pF.scrollLeft + vF.left - oF.left, pF.scrollTop + vF.top - oF.top), "fixed" !== FF.getComputedStyle(pF).position && FF.scrollBy({
          left: oF.left,
          top: oF.top,
          behavior: "smooth"
        })) : FF.scrollBy({
          left: vF.left,
          top: vF.top,
          behavior: "smooth"
        })
      }
    }
    Tt.addCustomEvent = (FF, jF) => {
      if (!It) throw new Error("please add custom event after start recording");
      Xt({
        type: TW.Custom,
        data: {
          tag: FF,
          payload: jF
        }
      })
    }, Tt.freezePage = () => {
      wW.forEach((FF => FF.freeze()))
    }, Tt.takeFullSnapshot = FF => {
      if (!It) throw new Error("please take full snapshot after start recording");
      Qt(FF)
    }, Tt.mirror = Mt;
    class xt {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          jF = arguments.length > 1 ? arguments[1] : void 0;
        vF(this, "timeOffset", 0), vF(this, "speed"), vF(this, "actions"), vF(this, "raf", null), vF(this, "lastTimestamp"), this.actions = FF, this.speed = jF.speed
      }
      addAction(FF) {
        const jF = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= FF.delay) this.actions.push(FF);
        else {
          const jF = this.findActionIndex(FF);
          this.actions.splice(jF, 0, FF)
        }
        jF && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let jF = 0,
          pF = this.actions.length - 1;
        for (; jF <= pF;) {
          const HF = Math.floor((jF + pF) / 2);
          if (this.actions[HF].delay < FF.delay) jF = HF + 1;
          else {
            if (!(this.actions[HF].delay > FF.delay)) return HF + 1;
            pF = HF - 1
          }
        }
        return jF
      }
    }

    function ft(FF, jF) {
      if (FF.type === TW.IncrementalSnapshot && FF.data.source === LW.MouseMove && FF.data.positions && FF.data.positions.length) {
        const pF = FF.data.positions[0].timeOffset,
          HF = FF.timestamp + pF;
        return FF.delay = HF - jF, HF - jF
      }
      return FF.delay = FF.timestamp - jF, FF.delay
    }

    function Vt(FF, jF) {
      var pF = "function" == typeof Symbol && FF[Symbol.iterator];
      if (!pF) return FF;
      var HF, oF, vF = pF.call(FF),
        WF = [];
      try {
        for (;
          (void 0 === jF || jF-- > 0) && !(HF = vF.next()).done;) WF.push(HF.value)
      } catch (tF) {
        oF = {
          error: tF
        }
      } finally {
        try {
          HF && !HF.done && (pF = vF.return) && pF.call(vF)
        } finally {
          if (oF) throw oF.error
        }
      }
      return WF
    }
    var Et, dt;
    (dt = Et || (Et = {}))[dt.NotStarted = 0] = "NotStarted", dt[dt.Running = 1] = "Running", dt[dt.Stopped = 2] = "Stopped";
    var nt = {
      type: "xstate.init"
    };

    function Bt(FF) {
      return void 0 === FF ? [] : [].concat(FF)
    }

    function At(FF) {
      return {
        type: "xstate.assign",
        assignment: FF
      }
    }

    function Ut(FF, jF) {
      return "string" == typeof(FF = "string" == typeof FF && jF && jF[FF] ? jF[FF] : FF) ? {
        type: FF
      } : "function" == typeof FF ? {
        type: FF.name,
        exec: FF
      } : FF
    }

    function et(FF) {
      return function(jF) {
        return FF === jF
      }
    }

    function Gt(FF) {
      return "string" == typeof FF ? {
        type: FF
      } : FF
    }

    function St(FF, jF) {
      return {
        value: FF,
        context: jF,
        actions: [],
        changed: !1,
        matches: et(FF)
      }
    }

    function wt(FF, jF, pF) {
      var HF = jF,
        oF = !1;
      return [FF.filter((function(FF) {
        if ("xstate.assign" === FF.type) {
          oF = !0;
          var jF = Object.assign({}, HF);
          return "function" == typeof FF.assignment ? jF = FF.assignment(HF, pF) : Object.keys(FF.assignment).forEach((function(oF) {
            jF[oF] = "function" == typeof FF.assignment[oF] ? FF.assignment[oF](HF, pF) : FF.assignment[oF]
          })), HF = jF, !1
        }
        return !0
      })), HF, oF]
    }

    function ct(FF, jF) {
      void 0 === jF && (jF = {});
      var pF = Vt(wt(Bt(FF.states[FF.initial].entry).map((function(FF) {
          return Ut(FF, jF.actions)
        })), FF.context, nt), 2),
        HF = pF[0],
        oF = pF[1],
        vF = {
          config: FF,
          _options: jF,
          initialState: {
            value: FF.initial,
            actions: HF,
            context: oF,
            matches: et(FF.initial)
          },
          transition: function(jF, pF) {
            var HF, oF, WF = "string" == typeof jF ? {
                value: jF,
                context: FF.context
              } : jF,
              tF = WF.value,
              KF = WF.context,
              zF = Gt(pF),
              CF = FF.states[tF];
            if (CF.on) {
              var qF = Bt(CF.on[zF.type]);
              try {
                for (var gF = function(FF) {
                    var jF = "function" == typeof Symbol && Symbol.iterator,
                      pF = jF && FF[jF],
                      HF = 0;
                    if (pF) return pF.call(FF);
                    if (FF && "number" == typeof FF.length) return {
                      next: function() {
                        return FF && HF >= FF.length && (FF = void 0), {
                          value: FF && FF[HF++],
                          done: !FF
                        }
                      }
                    };
                    throw new TypeError(jF ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(qF), iF = gF.next(); !iF.done; iF = gF.next()) {
                  var lF = iF.value;
                  if (void 0 === lF) return St(tF, KF);
                  var sF = "string" == typeof lF ? {
                      target: lF
                    } : lF,
                    ZF = sF.target,
                    yF = sF.actions,
                    JF = void 0 === yF ? [] : yF,
                    RF = sF.cond,
                    DF = void 0 === RF ? function() {
                      return !0
                    } : RF,
                    hF = void 0 === ZF,
                    bF = null != ZF ? ZF : tF,
                    OF = FF.states[bF];
                  if (DF(KF, zF)) {
                    var YF = Vt(wt((hF ? Bt(JF) : [].concat(CF.exit, JF, OF.entry).filter((function(FF) {
                        return FF
                      }))).map((function(FF) {
                        return Ut(FF, vF._options.actions)
                      })), KF, zF), 3),
                      XF = YF[0],
                      QF = YF[1],
                      mF = YF[2],
                      IF = null != ZF ? ZF : tF;
                    return {
                      value: IF,
                      context: QF,
                      actions: XF,
                      changed: ZF !== tF || XF.length > 0 || mF,
                      matches: et(IF)
                    }
                  }
                }
              } catch (dt) {
                HF = {
                  error: dt
                }
              } finally {
                try {
                  iF && !iF.done && (oF = gF.return) && oF.call(gF)
                } finally {
                  if (HF) throw HF.error
                }
              }
            }
            return St(tF, KF)
          }
        };
      return vF
    }
    var ut = function(FF, jF) {
      return FF.actions.forEach((function(pF) {
        var HF = pF.exec;
        return HF && HF(FF.context, jF)
      }))
    };

    function rt(FF) {
      var jF = FF.initialState,
        pF = Et.NotStarted,
        HF = new Set,
        oF = {
          _machine: FF,
          send: function(oF) {
            pF === Et.Running && (jF = FF.transition(jF, oF), ut(jF, Gt(oF)), HF.forEach((function(FF) {
              return FF(jF)
            })))
          },
          subscribe: function(FF) {
            return HF.add(FF), FF(jF), {
              unsubscribe: function() {
                return HF.delete(FF)
              }
            }
          },
          start: function(HF) {
            if (HF) {
              var vF = "object" == typeof HF ? HF : {
                context: FF.config.context,
                value: HF
              };
              jF = {
                value: vF.value,
                actions: [],
                context: vF.context,
                matches: et(vF.value)
              }
            }
            return pF = Et.Running, ut(jF, nt), oF
          },
          stop: function() {
            return pF = Et.Stopped, HF.clear(), oF
          },
          get state() {
            return jF
          },
          get status() {
            return pF
          }
        };
      return oF
    }

    function kt(FF, jF) {
      let {
        getCastFn: pF,
        applyEventsSynchronously: HF,
        emitter: oF
      } = jF;
      return rt(ct({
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
          castEvent: At({
            lastPlayedEvent: (FF, jF) => "CAST_EVENT" === jF.type ? jF.payload.event : FF.lastPlayedEvent
          }),
          recordTimeOffset: At(((FF, jF) => {
            let pF = FF.timeOffset;
            return "payload" in jF && "timeOffset" in jF.payload && (pF = jF.payload.timeOffset), {
              ...FF,
              timeOffset: pF,
              baselineTime: FF.events[0].timestamp + pF
            }
          })),
          play(FF) {
            var jF;
            const {
              timer: vF,
              events: WF,
              baselineTime: tF,
              lastPlayedEvent: KF
            } = FF;
            vF.clear();
            for (const pF of WF) ft(pF, tF);
            const zF = function(FF, jF) {
              for (let pF = FF.length - 1; pF >= 0; pF--) {
                const HF = FF[pF];
                if (HF.type === TW.Meta && HF.timestamp <= jF) return FF.slice(pF)
              }
              return FF
            }(WF, tF);
            let CF = null == KF ? void 0 : KF.timestamp;
            (null == KF ? void 0 : KF.type) === TW.IncrementalSnapshot && KF.data.source === LW.MouseMove && (CF = KF.timestamp + (null == (jF = KF.data.positions[0]) ? void 0 : jF.timeOffset)), tF < (CF || 0) && oF.emit(EW.PlayBack);
            const qF = new Array;
            for (const HF of zF)
              if (!(CF && CF < tF && (HF.timestamp <= CF || HF === KF)))
                if (HF.timestamp < tF) qF.push(HF);
                else {
                  const FF = pF(HF, !1);
                  vF.addAction({
                    doAction: () => {
                      FF()
                    },
                    delay: HF.delay
                  })
                } HF(qF), oF.emit(EW.Flush), vF.start()
          },
          pause(FF) {
            FF.timer.clear()
          },
          resetLastPlayedEvent: At((FF => ({
            ...FF,
            lastPlayedEvent: null
          }))),
          startLive: At({
            baselineTime: (FF, jF) => (FF.timer.start(), "TO_LIVE" === jF.type && jF.payload.baselineTime ? jF.payload.baselineTime : Date.now())
          }),
          addEvent: At(((FF, jF) => {
            const {
              baselineTime: HF,
              timer: oF,
              events: vF
            } = FF;
            if ("ADD_EVENT" === jF.type) {
              const {
                event: FF
              } = jF.payload;
              ft(FF, HF);
              let WF = vF.length - 1;
              if (!vF[WF] || vF[WF].timestamp <= FF.timestamp) vF.push(FF);
              else {
                let jF = -1,
                  pF = 0;
                for (; pF <= WF;) {
                  const jF = Math.floor((pF + WF) / 2);
                  vF[jF].timestamp <= FF.timestamp ? pF = jF + 1 : WF = jF - 1
                } - 1 === jF && (jF = pF), vF.splice(jF, 0, FF)
              }
              const tF = FF.timestamp < HF,
                KF = pF(FF, tF);
              tF ? KF() : oF.isActive() && oF.addAction({
                doAction: () => {
                  KF()
                },
                delay: FF.delay
              })
            }
            return {
              ...FF,
              events: vF
            }
          }))
        }
      }))
    }
    const Pt = new Map;

    function Nt(FF, jF) {
      let pF = Pt.get(FF);
      return pF || (pF = new Map, Pt.set(FF, pF)), pF.has(jF) || pF.set(jF, []), pF.get(jF)
    }

    function FK(FF, jF, pF) {
      return async HF => {
        if (HF && "object" === typeof HF && "rr_type" in HF) {
          if (pF && (pF.isUnchanged = !1), "ImageBitmap" === HF.rr_type && "args" in HF) {
            const oF = await FK(FF, jF, pF)(HF.args);
            return await createImageBitmap.apply(null, oF)
          }
          if ("index" in HF) {
            if (pF || null === jF) return HF;
            const {
              rr_type: FF,
              index: oF
            } = HF;
            return Nt(jF, FF)[oF]
          }
          if ("args" in HF) {
            const {
              rr_type: oF,
              args: vF
            } = HF;
            return new(0, window[oF])(...await Promise.all(vF.map(FK(FF, jF, pF))))
          }
          if ("base64" in HF) return function(FF) {
            var jF, pF, HF, oF, vF, WF = .75 * FF.length,
              tF = FF.length,
              KF = 0;
            "=" === FF[FF.length - 1] && (WF--, "=" === FF[FF.length - 2] && WF--);
            var zF = new ArrayBuffer(WF),
              CF = new Uint8Array(zF);
            for (jF = 0; jF < tF; jF += 4) pF = Ct[FF.charCodeAt(jF)], HF = Ct[FF.charCodeAt(jF + 1)], oF = Ct[FF.charCodeAt(jF + 2)], vF = Ct[FF.charCodeAt(jF + 3)], CF[KF++] = pF << 2 | HF >> 4, CF[KF++] = (15 & HF) << 4 | oF >> 2, CF[KF++] = (3 & oF) << 6 | 63 & vF;
            return zF
          }(HF.base64);
          if ("src" in HF) {
            const jF = FF.get(HF.src);
            if (jF) return jF;
            {
              const jF = new Image;
              return jF.src = HF.src, FF.set(HF.src, jF), jF
            }
          }
          if ("data" in HF && "Blob" === HF.rr_type) {
            const oF = await Promise.all(HF.data.map(FK(FF, jF, pF)));
            return new Blob(oF, {
              type: HF.type
            })
          }
        } else if (Array.isArray(HF)) {
          return await Promise.all(HF.map(FK(FF, jF, pF)))
        }
        return HF
      }
    }
    const jK = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function pK(FF) {
      let {
        mutation: jF,
        target: pF,
        type: HF,
        imageMap: oF,
        errorHandler: vF
      } = FF;
      try {
        const FF = function(FF, jF) {
          try {
            return jF === aW.WebGL ? FF.getContext("webgl") || FF.getContext("experimental-webgl") : FF.getContext("webgl2")
          } catch (pF) {
            return null
          }
        }(pF, HF);
        if (!FF) return;
        if (jF.setter) return void(FF[jF.property] = jF.args[0]);
        const vF = FF[jF.property],
          WF = await Promise.all(jF.args.map(FK(oF, FF)));
        ! function(FF, jF) {
          if (!(null == jF ? void 0 : jF.constructor)) return;
          const {
            name: pF
          } = jF.constructor;
          if (!jK.includes(pF)) return;
          const HF = Nt(FF, pF);
          HF.includes(jF) || HF.push(jF)
        }(FF, vF.apply(FF, WF))
      } catch (WF) {
        vF(jF, WF)
      }
    }
    async function HK(FF) {
      let {
        event: jF,
        mutation: pF,
        target: HF,
        imageMap: oF,
        canvasEventMap: vF,
        errorHandler: WF
      } = FF;
      try {
        const FF = vF.get(jF) || pF,
          tF = "commands" in FF ? FF.commands : [FF];
        if ([aW.WebGL, aW.WebGL2].includes(pF.type)) {
          for (let FF = 0; FF < tF.length; FF++) {
            const jF = tF[FF];
            await pK({
              mutation: jF,
              type: pF.type,
              target: HF,
              imageMap: oF,
              errorHandler: WF
            })
          }
          return
        }
        await async function(FF) {
          let {
            event: jF,
            mutations: pF,
            target: HF,
            imageMap: oF,
            errorHandler: vF
          } = FF;
          const WF = HF.getContext("2d");
          if (!WF) return void vF(pF[0], new Error("Canvas context is null"));
          const tF = pF.map((async FF => Promise.all(FF.args.map(FK(oF, WF)))));
          (await Promise.all(tF)).forEach(((FF, HF) => {
            const tF = pF[HF];
            try {
              if (tF.setter) return void(WF[tF.property] = tF.args[0]);
              const pF = WF[tF.property];
              "drawImage" === tF.property && "string" === typeof tF.args[0] ? (oF.get(jF), pF.apply(WF, tF.args)) : pF.apply(WF, FF)
            } catch (KF) {
              vF(tF, KF)
            }
          }))
        }({
          event: jF,
          mutations: tF,
          target: HF,
          imageMap: oF,
          errorHandler: WF
        })
      } catch (tF) {
        WF(pF, tF)
      }
    }
    class oK {
      constructor(FF) {
        vF(this, "mediaMap", new Map), vF(this, "warn"), vF(this, "service"), vF(this, "speedService"), vF(this, "emitter"), vF(this, "getCurrentTime"), vF(this, "metadataCallbackMap", new Map), this.warn = FF.warn, this.service = FF.service, this.speedService = FF.speedService, this.emitter = FF.emitter, this.getCurrentTime = FF.getCurrentTime, this.emitter.on(EW.Start, this.start.bind(this)), this.emitter.on(EW.SkipStart, this.start.bind(this)), this.emitter.on(EW.Pause, this.pause.bind(this)), this.emitter.on(EW.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((jF, pF) => {
          this.syncTargetWithState(pF), FF.pause && pF.pause()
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
          time: jF,
          target: pF,
          mediaState: HF
        } = FF;
        if (HF.isPlaying) {
          const FF = (jF - HF.lastInteractionTimeOffset) / 1e3 * HF.playbackRate,
            oF = "duration" in pF && pF.duration;
          if (Number.isNaN(oF)) return void this.waitForMetadata(pF);
          let vF = HF.currentTimeAtLastInteraction + FF;
          pF.loop && !1 !== oF && (vF %= oF), pF.currentTime = vF
        } else pF.pause(), pF.currentTime = HF.currentTimeAtLastInteraction
      }
      waitForMetadata(FF) {
        if (this.metadataCallbackMap.has(FF)) return;
        if (!("addEventListener" in FF)) return;
        const jF = () => {
          this.metadataCallbackMap.delete(FF);
          const jF = this.mediaMap.get(FF);
          jF && this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: jF
          })
        };
        this.metadataCallbackMap.set(FF, jF), FF.addEventListener("loadedmetadata", jF, {
          once: !0
        })
      }
      getMediaStateFromMutation(FF) {
        let {
          target: jF,
          timeOffset: pF,
          mutation: HF
        } = FF;
        const oF = this.mediaMap.get(jF),
          {
            type: vF,
            playbackRate: WF,
            currentTime: tF,
            muted: KF,
            volume: zF,
            loop: CF
          } = HF;
        return {
          isPlaying: vF === VW.Play || vF !== VW.Pause && ((null == oF ? void 0 : oF.isPlaying) || null !== jF.getAttribute("autoplay")),
          currentTimeAtLastInteraction: tF ?? (null == oF ? void 0 : oF.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: pF,
          playbackRate: WF ?? (null == oF ? void 0 : oF.playbackRate) ?? 1,
          volume: zF ?? (null == oF ? void 0 : oF.volume) ?? 1,
          muted: KF ?? (null == oF ? void 0 : oF.muted) ?? null === jF.getAttribute("muted"),
          loop: CF ?? (null == oF ? void 0 : oF.loop) ?? null === jF.getAttribute("loop")
        }
      }
      syncTargetWithState(FF) {
        const jF = this.mediaMap.get(FF);
        if (!jF) return;
        const {
          muted: pF,
          loop: HF,
          volume: oF,
          isPlaying: vF
        } = jF, WF = this.service.state.matches("paused"), tF = jF.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: FF,
            mediaState: jF
          }), FF.volume !== oF && (FF.volume = oF), FF.muted = pF, FF.loop = HF, FF.playbackRate !== tF && (FF.playbackRate = tF), vF && !WF ? FF.play() : FF.pause()
        } catch (KF) {
          this.warn(`Failed to replay media interactions: ${KF.message||KF}`)
        }
      }
      addMediaElements(FF, jF, pF) {
        if (!["AUDIO", "VIDEO"].includes(FF.nodeName)) return;
        const HF = FF,
          oF = pF.getMeta(HF);
        if (!oF || !("attributes" in oF)) return;
        const vF = this.service.state.matches("paused"),
          WF = oF.attributes;
        let tF = !1;
        tF = WF.rr_mediaState ? "played" === WF.rr_mediaState : null !== HF.getAttribute("autoplay"), tF && vF && HF.pause();
        let KF = 1;
        "number" === typeof WF.rr_mediaPlaybackRate && (KF = WF.rr_mediaPlaybackRate);
        let zF = !1;
        zF = "boolean" === typeof WF.rr_mediaMuted ? WF.rr_mediaMuted : null !== HF.getAttribute("muted");
        let CF = !1;
        CF = "boolean" === typeof WF.rr_mediaLoop ? WF.rr_mediaLoop : null !== HF.getAttribute("loop");
        let qF = 1;
        "number" === typeof WF.rr_mediaVolume && (qF = WF.rr_mediaVolume);
        let gF = 0;
        "number" === typeof WF.rr_mediaCurrentTime && (gF = WF.rr_mediaCurrentTime), this.mediaMap.set(HF, {
          isPlaying: tF,
          currentTimeAtLastInteraction: gF,
          lastInteractionTimeOffset: jF,
          playbackRate: KF,
          volume: qF,
          muted: zF,
          loop: CF
        }), this.syncTargetWithState(HF)
      }
      mediaMutation(FF) {
        let {
          target: jF,
          timeOffset: pF,
          mutation: HF
        } = FF;
        this.mediaMap.set(jF, this.getMediaStateFromMutation({
          target: jF,
          timeOffset: pF,
          mutation: HF
        })), this.syncTargetWithState(jF)
      }
      isSupportedMediaElement(FF) {
        return ["AUDIO", "VIDEO"].includes(FF.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function vK(FF, jF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof Hv) return;
      const pF = FF,
        HF = pF.open,
        oF = HF && pF.matches("dialog:modal"),
        vF = pF.getAttribute("rr_open_mode"),
        WF = "string" === typeof(null == jF ? void 0 : jF.attributes.open) || "string" === typeof pF.getAttribute("open"),
        tF = "modal" === vF;
      HF && !(oF && "non-modal" === vF || !oF && tF) || (pF.isConnected ? (HF && pF.close(), WF && (tF ? pF.showModal() : pF.show())) : console.warn("dialog is not attached to the dom", pF))
    }

    function WK(FF, jF) {
      if ("DIALOG" !== FF.nodeName || FF instanceof Hv) return;
      const pF = FF;
      pF.isConnected ? null === jF.attributes.open && (pF.removeAttribute("open"), pF.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", pF)
    }
    const tK = function(FF) {
        return {
          all: FF = FF || new Map,
          on: function(jF, pF) {
            var HF = FF.get(jF);
            HF ? HF.push(pF) : FF.set(jF, [pF])
          },
          off: function(jF, pF) {
            var HF = FF.get(jF);
            HF && (pF ? HF.splice(HF.indexOf(pF) >>> 0, 1) : FF.set(jF, []))
          },
          emit: function(jF, pF) {
            var HF = FF.get(jF);
            HF && HF.slice().map((function(FF) {
              FF(pF)
            })), (HF = FF.get("*")) && HF.slice().map((function(FF) {
              FF(jF, pF)
            }))
          }
        }
      },
      KK = "[replayer]",
      zK = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function CK(FF) {
      return FF.type == TW.IncrementalSnapshot && (FF.data.source == LW.TouchMove || FF.data.source == LW.MouseInteraction && FF.data.type == xW.TouchStart)
    }
    class qK {
      constructor(FF, jF) {
        var pF = this;
        if (vF(this, "wrapper"), vF(this, "iframe"), vF(this, "UNSAFE_replayCanvas", !1), vF(this, "service"), vF(this, "speedService"), vF(this, "config"), vF(this, "usingVirtualDom", !1), vF(this, "virtualDom", new Xv), vF(this, "mouse"), vF(this, "mouseTail", null), vF(this, "tailPositions", []), vF(this, "emitter", tK()), vF(this, "nextUserInteractionEvent"), vF(this, "legacy_missingNodeRetryMap", {}), vF(this, "cache", Pp()), vF(this, "imageMap", new Map), vF(this, "canvasEventMap", new Map), vF(this, "mirror", QF()), vF(this, "styleMirror", new XW), vF(this, "mediaManager"), vF(this, "firstFullSnapshot", null), vF(this, "newDocumentQueue", []), vF(this, "mousePos", null), vF(this, "touchActive", null), vF(this, "lastMouseDownEvent", null), vF(this, "lastHoveredRootNode"), vF(this, "lastSelectionData", null), vF(this, "constructedStyleMutations", []), vF(this, "adoptedStyleSheets", []), vF(this, "handleResize", (FF => {
            this.iframe.style.display = "inherit";
            for (const jF of [this.mouseTail, this.iframe]) jF && (jF.setAttribute("width", String(FF.width)), jF.setAttribute("height", String(FF.height)))
          })), vF(this, "applyEventsSynchronously", (FF => {
            for (const jF of FF) {
              switch (jF.type) {
                case TW.DomContentLoaded:
                case TW.Load:
                  continue;
                case TW.FullSnapshot:
                case TW.Meta:
                case TW.Plugin:
                case TW.IncrementalSnapshot:
              }
              this.getCastFn(jF, !0)()
            }
          })), vF(this, "getCastFn", (function(FF) {
            let jF, HF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (FF.type) {
              case TW.DomContentLoaded:
              case TW.Load:
                break;
              case TW.Custom:
                jF = () => {
                  pF.emitter.emit(EW.CustomEvent, FF)
                };
                break;
              case TW.Meta:
                jF = () => pF.emitter.emit(EW.Resize, {
                  width: FF.data.width,
                  height: FF.data.height
                });
                break;
              case TW.FullSnapshot:
                jF = () => {
                  var jF;
                  if (pF.firstFullSnapshot) {
                    if (pF.firstFullSnapshot === FF) return void(pF.firstFullSnapshot = !0)
                  } else pF.firstFullSnapshot = !0;
                  pF.mediaManager.reset(), pF.styleMirror.reset(), pF.rebuildFullSnapshot(FF, HF), null == (jF = pF.iframe.contentWindow) || jF.scrollTo(FF.data.initialOffset)
                };
                break;
              case TW.IncrementalSnapshot:
                jF = () => {
                  if (pF.applyIncremental(FF, HF), !HF && (FF === pF.nextUserInteractionEvent && (pF.nextUserInteractionEvent = null, pF.backToNormal()), pF.config.skipInactive && !pF.nextUserInteractionEvent)) {
                    for (const jF of pF.service.state.context.events)
                      if (!(jF.timestamp <= FF.timestamp) && pF.isUserInteraction(jF)) {
                        jF.delay - FF.delay > pF.config.inactivePeriodThreshold * pF.speedService.state.context.timer.speed && (pF.nextUserInteractionEvent = jF);
                        break
                      } if (pF.nextUserInteractionEvent) {
                      const jF = pF.nextUserInteractionEvent.delay - FF.delay,
                        HF = {
                          speed: Math.min(Math.round(jF / 5e3), pF.config.maxSpeed)
                        };
                      pF.speedService.send({
                        type: "FAST_FORWARD",
                        payload: HF
                      }), pF.emitter.emit(EW.SkipStart, HF)
                    }
                  }
                }
            }
            return () => {
              jF && jF();
              for (const jF of pF.config.plugins || []) jF.handler && jF.handler(FF, HF, {
                replayer: pF
              });
              pF.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: FF
                }
              });
              const oF = pF.service.state.context.events.length - 1;
              if (!pF.config.liveMode && FF === pF.service.state.context.events[oF]) {
                const jF = () => {
                  oF < pF.service.state.context.events.length - 1 || (pF.backToNormal(), pF.service.send("END"), pF.emitter.emit(EW.Finish))
                };
                let HF = 50;
                FF.type === TW.IncrementalSnapshot && FF.data.source === LW.MouseMove && FF.data.positions.length && (HF += Math.max(0, -FF.data.positions[0].timeOffset)), setTimeout(jF, HF)
              }
              pF.emitter.emit(EW.EventCast, FF)
            }
          })), !(null == jF ? void 0 : jF.liveMode) && FF.length < 2) throw new Error("Replayer need at least 2 events.");
        const HF = {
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
          mouseTail: zK,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, HF, jF), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(EW.Resize, this.handleResize), this.setupDom();
        for (const vF of this.config.plugins || []) vF.getMirror && vF.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(EW.Flush, (() => {
          if (this.usingVirtualDom) {
            const pF = {
              mirror: this.mirror,
              applyCanvas: (FF, jF, pF) => {
                HK({
                  event: FF,
                  mutation: jF,
                  target: pF,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (FF, jF) => {
                FF.source === LW.StyleSheetRule ? this.applyStyleSheetRule(FF, jF) : FF.source === LW.StyleDeclaration && this.applyStyleDeclaration(FF, jF)
              },
              afterAppend: (FF, jF) => {
                for (const pF of this.config.plugins || []) pF.onBuild && pF.onBuild(FF, {
                  id: jF,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Dv(this.iframe.contentDocument, this.virtualDom, pF, this.virtualDom.mirror)
            } catch (FF) {
              this.warn(FF)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const FF in this.legacy_missingNodeRetryMap) try {
                const jF = this.legacy_missingNodeRetryMap[FF],
                  HF = bv(jF.node, this.mirror, this.virtualDom.mirror);
                Dv(HF, jF.node, pF, this.virtualDom.mirror), jF.node = HF
              } catch (jF) {
                this.warn(jF)
              }
            this.constructedStyleMutations.forEach((FF => {
              this.applyStyleSheetMutation(FF)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((FF => {
              this.applyAdoptedStyleSheet(FF)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [FF, jF] = this.lastMouseDownEvent;
            FF.dispatchEvent(jF)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(EW.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const oF = new xt([], {
          speed: this.config.speed
        });
        this.service = kt({
          events: FF.map((FF => jF && jF.unpackFn ? jF.unpackFn(FF) : FF)).sort(((FF, jF) => FF.timestamp - jF.timestamp)),
          timer: oF,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((FF => {
          this.emitter.emit(EW.StateChange, {
            player: FF
          })
        })), this.speedService = rt(ct({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: oF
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
            setSpeed: (FF, jF) => {
              "payload" in jF && FF.timer.setSpeed(jF.payload.speed)
            },
            recordSpeed: At({
              normalSpeed: FF => FF.timer.speed
            }),
            restoreSpeed: FF => {
              FF.timer.setSpeed(FF.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((FF => {
          this.emitter.emit(EW.StateChange, {
            speed: FF
          })
        })), this.mediaManager = new oK({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const WF = this.service.state.context.events.find((FF => FF.type === TW.Meta)),
          tF = this.service.state.context.events.find((FF => FF.type === TW.FullSnapshot));
        if (WF) {
          const {
            width: FF,
            height: jF
          } = WF.data;
          setTimeout((() => {
            this.emitter.emit(EW.Resize, {
              width: FF,
              height: jF
            })
          }), 0)
        }
        tF && setTimeout((() => {
          var FF;
          this.firstFullSnapshot || (this.firstFullSnapshot = tF, this.rebuildFullSnapshot(tF), null == (FF = this.iframe.contentWindow) || FF.scrollTo(tF.data.initialOffset))
        }), 1), this.service.state.context.events.find(CK) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(FF, jF) {
        return this.emitter.on(FF, jF), this
      }
      off(FF, jF) {
        return this.emitter.off(FF, jF), this
      }
      setConfig(FF) {
        Object.keys(FF).forEach((jF => {
          FF[jF], this.config[jF] = FF[jF]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof FF.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: FF.speed
          }
        }), "undefined" !== typeof FF.mouseTail && (!1 === FF.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const FF = this.service.state.context.events[0],
          jF = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: FF.timestamp,
          endTime: jF.timestamp,
          totalTime: jF.timestamp - FF.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: FF,
          events: jF
        } = this.service.state.context;
        return FF - jF[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var jF, pF;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: FF
          }
        }), null == (pF = null == (jF = this.iframe.contentDocument) ? void 0 : jF.getElementsByTagName("html")[0]) || pF.classList.remove("rrweb-paused"), this.emitter.emit(EW.Start)
      }
      pause(FF) {
        var jF, pF;
        void 0 === FF && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof FF && (this.play(FF), this.service.send({
          type: "PAUSE"
        })), null == (pF = null == (jF = this.iframe.contentDocument) ? void 0 : jF.getElementsByTagName("html")[0]) || pF.classList.add("rrweb-paused"), this.emitter.emit(EW.Pause)
      }
      resume() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(FF), this.emitter.emit(EW.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(EW.Destroy)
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
        const jF = this.config.unpackFn ? this.config.unpackFn(FF) : FF;
        CK(jF) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: jF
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
        this.cache = Pp()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(FF) {
          var jF;
          if (!FF.root.isConnected) throw new Error(Np);
          const pF = FF.root.ownerDocument.createElement("iframe");
          for (const [oF, vF] of Object.entries(FF.iframeAttributes || {})) "sandbox" !== oF && pF.setAttribute(oF, vF);
          pF.setAttribute("sandbox", "allow-same-origin"), FF.root.appendChild(pF);
          const HF = pF.contentDocument;
          if (!HF || !pF.contentWindow) throw null == (jF = pF.parentNode) || jF.removeChild(pF), new Error(Np);
          return FH.add(HF), pF
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Lt(this.iframe.contentWindow, this.iframe.contentDocument), sW(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const pF = [],
          HF = new Set,
          oF = (jF, oF) => {
            if ("DIALOG" === jF.nodeName && HF.add(jF), this.collectIframeAndAttachDocument(pF, jF), this.mediaManager.isSupportedMediaElement(jF)) {
              const {
                events: pF
              } = this.service.state.context;
              this.mediaManager.addMediaElements(jF, FF.timestamp - pF[0].timestamp, this.mirror)
            }
            for (const FF of this.config.plugins || []) FF.onBuild && FF.onBuild(jF, {
              id: oF,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), vH(FF.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: oF,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), oF(this.iframe.contentDocument, FF.data.node.id);
        for (const {
            mutationInQueue: tF,
            builtNode: KF
          }
          of pF) this.attachDocumentToIframe(tF, KF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== tF));
        const {
          documentElement: vF,
          head: WF
        } = this.iframe.contentDocument;
        this.insertStyleRules(vF, WF), HF.forEach((FF => vK(FF))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(EW.FullsnapshotRebuilded, FF), jF || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(FF, jF) {
        var pF;
        const HF = (oF = this.config.blockClass, [`.${oF} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var oF;
        if (this.config.pauseAnimation && HF.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), HF.length)
          if (this.usingVirtualDom) {
            const pF = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(pF, Bv(pF, this.virtualDom.unserializedId)), FF.insertBefore(pF, jF), pF.rules.push({
              source: LW.StyleSheetRule,
              adds: HF.map(((FF, jF) => ({
                rule: FF,
                index: jF
              })))
            })
          } else {
            const oF = document.createElement("style");
            FF.insertBefore(oF, jF);
            for (let FF = 0; FF < HF.length; FF++) null == (pF = oF.sheet) || pF.insertRule(HF[FF], FF)
          }
      }
      attachDocumentToIframe(FF, jF) {
        const pF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          HF = [],
          oF = new Set,
          vF = (FF, vF) => {
            "DIALOG" === FF.nodeName && oF.add(FF), this.collectIframeAndAttachDocument(HF, FF);
            const WF = pF.getMeta(FF);
            if ((null == WF ? void 0 : WF.type) === dW.Element && "HTML" === (null == WF ? void 0 : WF.tagName.toUpperCase())) {
              const {
                documentElement: FF,
                head: pF
              } = jF.contentDocument;
              this.insertStyleRules(FF, pF)
            }
            if (!this.usingVirtualDom)
              for (const jF of this.config.plugins || []) jF.onBuild && jF.onBuild(FF, {
                id: vF,
                replayer: this
              })
          };
        oH(FF.node, {
          doc: jF.contentDocument,
          mirror: pF,
          hackCss: !0,
          skipChild: !1,
          afterAppend: vF,
          cache: this.cache
        }), vF(jF.contentDocument, FF.node.id);
        for (const {
            mutationInQueue: WF,
            builtNode: tF
          }
          of HF) this.attachDocumentToIframe(WF, tF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== WF));
        oF.forEach((FF => vK(FF)))
      }
      collectIframeAndAttachDocument(FF, jF) {
        if (JW(jF, this.mirror)) {
          const pF = this.newDocumentQueue.find((FF => FF.parentId === this.mirror.getId(jF)));
          pF && FF.push({
            mutationInQueue: pF,
            builtNode: jF
          })
        }
      }
      waitForStylesheetLoad() {
        var FF;
        const jF = null == (FF = this.iframe.contentDocument) ? void 0 : FF.head;
        if (jF) {
          const FF = new Set;
          let pF, HF = this.service.state;
          const oF = () => {
            HF = this.service.state
          };
          this.emitter.on(EW.Start, oF), this.emitter.on(EW.Pause, oF);
          const vF = () => {
            this.emitter.off(EW.Start, oF), this.emitter.off(EW.Pause, oF)
          };
          jF.querySelectorAll('link[rel="stylesheet"]').forEach((jF => {
            jF.sheet || (FF.add(jF), jF.addEventListener("load", (() => {
              FF.delete(jF), 0 === FF.size && -1 !== pF && (HF.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(EW.LoadStylesheetEnd), pF && clearTimeout(pF), vF())
            })))
          })), FF.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(EW.LoadStylesheetStart), pF = setTimeout((() => {
            HF.matches("playing") && this.play(this.getCurrentTime()), pF = -1, vF()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const FF = [];
        for (const jF of this.service.state.context.events)
          if (jF.type === TW.IncrementalSnapshot && jF.data.source === LW.CanvasMutation) {
            FF.push(this.deserializeAndPreloadCanvasEvents(jF.data, jF));
            ("commands" in jF.data ? jF.data.commands : [jF.data]).forEach((FF => {
              this.preloadImages(FF, jF)
            }))
          } return Promise.all(FF)
      }
      preloadImages(FF, jF) {
        if ("drawImage" === FF.property && "string" === typeof FF.args[0] && !this.imageMap.has(jF)) {
          const FF = document.createElement("canvas"),
            jF = FF.getContext("2d"),
            pF = null == jF ? void 0 : jF.createImageData(FF.width, FF.height);
          null == jF || jF.putImageData(pF, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(FF, jF) {
        if (!this.canvasEventMap.has(jF)) {
          const pF = {
            isUnchanged: !0
          };
          if ("commands" in FF) {
            const HF = await Promise.all(FF.commands.map((async FF => {
              const jF = await Promise.all(FF.args.map(FK(this.imageMap, null, pF)));
              return {
                ...FF,
                args: jF
              }
            })));
            !1 === pF.isUnchanged && this.canvasEventMap.set(jF, {
              ...FF,
              commands: HF
            })
          } else {
            const HF = await Promise.all(FF.args.map(FK(this.imageMap, null, pF)));
            !1 === pF.isUnchanged && this.canvasEventMap.set(jF, {
              ...FF,
              args: HF
            })
          }
        }
      }
      applyIncremental(FF, jF) {
        var pF, HF, oF;
        const {
          data: vF
        } = FF;
        switch (vF.source) {
          case LW.Mutation:
            try {
              this.applyMutation(vF, jF)
            } catch (WF) {
              this.warn(`Exception in mutation ${WF.message||WF}`, vF)
            }
            break;
          case LW.Drag:
          case LW.TouchMove:
          case LW.MouseMove:
            if (jF) {
              const FF = vF.positions[vF.positions.length - 1];
              this.mousePos = {
                x: FF.x,
                y: FF.y,
                id: FF.id,
                debugData: vF
              }
            } else vF.positions.forEach((pF => {
              const HF = {
                doAction: () => {
                  this.moveAndHover(pF.x, pF.y, pF.id, jF, vF)
                },
                delay: pF.timeOffset + FF.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(HF)
            })), this.timer.addAction({
              doAction() {},
              delay: FF.delay - (null == (pF = vF.positions[0]) ? void 0 : pF.timeOffset)
            });
            break;
          case LW.MouseInteraction: {
            if (-1 === vF.id) break;
            const FF = new Event(IF(xW[vF.type])),
              pF = this.mirror.woF(vF.id);
            if (!pF) return this.debugNodeNotFound(vF, vF.id);
            this.emitter.emit(EW.MouseInteraction, {
              type: vF.type,
              target: pF
            });
            const {
              triggerFocus: HF
            } = this.config;
            switch (vF.type) {
              case xW.Blur:
                "blur" in pF && pF.blur();
                break;
              case xW.Focus:
                HF && pF.focus && pF.focus({
                  preventScroll: !0
                });
                break;
              case xW.Click:
              case xW.TouchStart:
              case xW.TouchEnd:
              case xW.MouseDown:
              case xW.MouseUp:
                jF ? (vF.type === xW.TouchStart ? this.touchActive = !0 : vF.type === xW.TouchEnd && (this.touchActive = !1), vF.type === xW.MouseDown ? this.lastMouseDownEvent = [pF, FF] : vF.type === xW.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: vF.x || 0,
                  y: vF.y || 0,
                  id: vF.id,
                  debugData: vF
                }) : (vF.type === xW.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(vF.x || 0, vF.y || 0, vF.id, jF, vF), vF.type === xW.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : vF.type === xW.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : vF.type === xW.TouchEnd ? this.mouse.classList.remove("touch-active") : pF.dispatchEvent(FF));
                break;
              case xW.TouchCancel:
                jF ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                pF.dispatchEvent(FF)
            }
            break
          }
          case LW.Scroll:
            if (-1 === vF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.woF(vF.id);
              if (!FF) return this.debugNodeNotFound(vF, vF.id);
              FF.scrollData = vF;
              break
            }
            this.applyScroll(vF, jF);
            break;
          case LW.ViewportResize:
            this.emitter.emit(EW.Resize, {
              width: vF.width,
              height: vF.height
            });
            break;
          case LW.Input:
            if (-1 === vF.id) break;
            if (this.usingVirtualDom) {
              const FF = this.virtualDom.mirror.woF(vF.id);
              if (!FF) return this.debugNodeNotFound(vF, vF.id);
              FF.inputData = vF;
              break
            }
            this.applyInput(vF);
            break;
          case LW.MediaInteraction: {
            const jF = this.usingVirtualDom ? this.virtualDom.mirror.woF(vF.id) : this.mirror.woF(vF.id);
            if (!jF) return this.debugNodeNotFound(vF, vF.id);
            const pF = jF,
              {
                events: HF
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: pF,
              timeOffset: FF.timestamp - HF[0].timestamp,
              mutation: vF
            });
            break
          }
          case LW.StyleSheetRule:
          case LW.StyleDeclaration:
            this.usingVirtualDom ? vF.styleId ? this.constructedStyleMutations.push(vF) : vF.id && (null == (HF = this.virtualDom.mirror.woF(vF.id)) || HF.rules.push(vF)) : this.applyStyleSheetMutation(vF);
            break;
          case LW.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const jF = this.virtualDom.mirror.woF(vF.id);
              if (!jF) return this.debugNodeNotFound(vF, vF.id);
              jF.canvasMutations.push({
                event: FF,
                mutation: vF
              })
            } else {
              const jF = this.mirror.woF(vF.id);
              if (!jF) return this.debugNodeNotFound(vF, vF.id);
              HK({
                event: FF,
                mutation: vF,
                target: jF,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case LW.Font:
            try {
              const FF = new FontFace(vF.family, vF.buffer ? new Uint8Array(JSON.parse(vF.fontSource)) : vF.fontSource, vF.descriptors);
              null == (oF = this.iframe.contentDocument) || oF.fonts.add(FF)
            } catch (WF) {
              this.warn(WF)
            }
            break;
          case LW.Selection:
            if (jF) {
              this.lastSelectionData = vF;
              break
            }
            this.applySelection(vF);
            break;
          case LW.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(vF) : this.applyAdoptedStyleSheet(vF)
        }
      }
      applyMutation(FF, jF) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && jF && (this.usingVirtualDom = !0, dv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const KF in this.legacy_missingNodeRetryMap) try {
            const FF = this.legacy_missingNodeRetryMap[KF],
              jF = Ev(FF.node, this.virtualDom, this.mirror);
            jF && (FF.node = jF)
          } catch (tF) {
            this.warn(tF)
          }
        const pF = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        FF.removes = FF.removes.filter((jF => !!pF.woF(jF.id) || (this.warnNodeNotFound(FF, jF.id), !1))), FF.removes.forEach((jF => {
          var HF;
          const oF = pF.woF(jF.id);
          if (!oF) return;
          let vF = pF.woF(jF.parentId);
          if (!vF) return this.warnNodeNotFound(FF, jF.parentId);
          if (jF.isShadow && hW(vF) && (vF = vF.shadowRoot), pF.removeNodeFromMap(oF), vF) try {
            vF.removeChild(oF), this.usingVirtualDom && "#text" === oF.nodeName && "STYLE" === vF.nodeName && (null == (HF = vF.rules) ? void 0 : HF.length) > 0 && (vF.rules = [])
          } catch (tF) {
            if (!(tF instanceof DOMException)) throw tF;
            this.warn("parent could not remove child in mutation", vF, oF, FF)
          }
        }));
        const HF = {
            ...this.legacy_missingNodeRetryMap
          },
          oF = [],
          vF = FF => {
            var jF, vF;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let WF = pF.woF(FF.parentId);
            if (!WF) return FF.node.type === dW.Document ? this.newDocumentQueue.push(FF) : oF.push(FF);
            FF.node.isShadow && (hW(WF) || WF.attachShadow({
              mode: "open"
            }), WF = WF.shadowRoot);
            let tF = null,
              KF = null;
            if (FF.previousId && (tF = pF.woF(FF.previousId)), FF.nextId && (KF = pF.woF(FF.nextId)), (FF => {
                let jF = null;
                return FF.nextId && (jF = pF.woF(FF.nextId)), null !== FF.nextId && void 0 !== FF.nextId && -1 !== FF.nextId && !jF
              })(FF)) return oF.push(FF);
            if (FF.node.rootId && !pF.woF(FF.node.rootId)) return;
            const zF = FF.node.rootId ? pF.woF(FF.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (JW(WF, pF)) return void this.attachDocumentToIframe(FF, WF);
            const CF = (FF, jF) => {
                if (!this.usingVirtualDom) {
                  vK(FF);
                  for (const pF of this.config.plugins || []) pF.onBuild && pF.onBuild(FF, {
                    id: jF,
                    replayer: this
                  })
                }
              },
              qF = oH(FF.node, {
                doc: zF,
                mirror: pF,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: CF
              });
            if (-1 === FF.previousId || -1 === FF.nextId) return void(HF[FF.node.id] = {
              node: qF,
              mutation: FF
            });
            const gF = pF.getMeta(WF);
            if (gF && gF.type === dW.Element && FF.node.type === dW.Text) {
              const FF = Array.isArray(WF.childNodes) ? WF.childNodes : Array.from(WF.childNodes);
              if ("textarea" === gF.tagName)
                for (const jF of FF) jF.nodeType === WF.TEXT_NODE && WF.removeChild(jF);
              else if ("style" === gF.tagName && 1 === FF.length)
                for (const jF of FF) jF.nodeType !== WF.TEXT_NODE || pF.hasNode(jF) || (qF.textContent = jF.textContent, WF.removeChild(jF))
            } else if ((null == gF ? void 0 : gF.type) === dW.Document) {
              const pF = WF;
              FF.node.type === dW.DocumentType && (null == (jF = pF.childNodes[0]) ? void 0 : jF.nodeType) === Node.DOCUMENT_TYPE_NODE && pF.removeChild(pF.childNodes[0]), "HTML" === qF.nodeName && pF.documentElement && pF.removeChild(pF.documentElement)
            }
            if (tF && tF.nextSibling && tF.nextSibling.parentNode ? WF.insertBefore(qF, tF.nextSibling) : KF && KF.parentNode ? WF.contains(KF) ? WF.insertBefore(qF, KF) : WF.insertBefore(qF, null) : WF.appendChild(qF), CF(qF, FF.node.id), this.usingVirtualDom && "#text" === qF.nodeName && "STYLE" === WF.nodeName && (null == (vF = WF.rules) ? void 0 : vF.length) > 0 && (WF.rules = []), JW(qF, this.mirror)) {
              const FF = this.mirror.getId(qF),
                jF = this.newDocumentQueue.find((jF => jF.parentId === FF));
              jF && (this.attachDocumentToIframe(jF, qF), this.newDocumentQueue = this.newDocumentQueue.filter((FF => FF !== jF)))
            }(FF.previousId || FF.nextId) && this.legacy_resolveMissingNode(HF, WF, qF, FF)
          };
        FF.adds.forEach((FF => {
          vF(FF)
        }));
        const WF = Date.now();
        for (; oF.length;) {
          const FF = ZW(oF);
          if (oF.length = 0, Date.now() - WF > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", FF);
            break
          }
          for (const jF of FF) {
            pF.woF(jF.value.parentId) ? yW(jF, (FF => {
              vF(FF)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", jF)
          }
        }
        Object.keys(HF).length && Object.assign(this.legacy_missingNodeRetryMap, HF), YW(FF.texts).forEach((jF => {
          var HF;
          const oF = pF.woF(jF.id);
          if (!oF) {
            if (FF.removes.find((FF => FF.id === jF.id))) return;
            return this.warnNodeNotFound(FF, jF.id)
          }
          const vF = oF.parentElement;
          if (jF.value && vF && "STYLE" === vF.tagName ? oF.textContent = kp(jF.value, this.cache) : oF.textContent = jF.value, this.usingVirtualDom) {
            const FF = oF.parentNode;
            (null == (HF = null == FF ? void 0 : FF.rules) ? void 0 : HF.length) > 0 && (FF.rules = [])
          }
        })), FF.attributes.forEach((jF => {
          var HF;
          const oF = pF.woF(jF.id);
          if (!oF) {
            if (FF.removes.find((FF => FF.id === jF.id))) return;
            return this.warnNodeNotFound(FF, jF.id)
          }
          for (const FF in jF.attributes)
            if ("string" === typeof FF) {
              const WF = jF.attributes[FF];
              if (null === WF) oF.removeAttribute(FF), "open" === FF && WK(oF, jF);
              else if ("string" === typeof WF) try {
                if ("_cssText" === FF && ("LINK" === oF.nodeName || "STYLE" === oF.nodeName)) try {
                  const FF = pF.getMeta(oF),
                    HF = oH({
                      ...FF,
                      attributes: {
                        ...FF.attributes,
                        ...jF.attributes
                      }
                    }, {
                      doc: oF.ownerDocument,
                      mirror: pF,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(FF.attributes, jF.attributes);
                  const vF = oF.nextSibling,
                    WF = oF.parentNode;
                  if (HF && WF) {
                    WF.removeChild(oF), WF.insertBefore(HF, vF), pF.replace(jF.id, HF);
                    break
                  }
                } catch (vF) {}
                if ("value" === FF && "TEXTAREA" === oF.nodeName) {
                  const FF = oF;
                  FF.childNodes.forEach((jF => FF.removeChild(jF)));
                  const jF = null == (HF = oF.ownerDocument) ? void 0 : HF.createTextNode(WF);
                  jF && FF.appendChild(jF)
                } else oF.setAttribute(FF, WF);
                "rr_open_mode" === FF && "DIALOG" === oF.nodeName && vK(oF, jF)
              } catch (tF) {
                this.warn("An error occurred may due to the checkout feature.", tF)
              } else if ("style" === FF) {
                const FF = WF,
                  jF = oF;
                for (const pF in FF)
                  if (!1 === FF[pF]) jF.style.removeProperty(pF);
                  else if (FF[pF] instanceof Array) {
                  const HF = FF[pF];
                  jF.style.setProperty(pF, HF[0], HF[1])
                } else {
                  const HF = FF[pF];
                  jF.style.setProperty(pF, HF)
                }
              }
            }
        }))
      }
      applyScroll(FF, jF) {
        var pF, HF;
        const oF = this.mirror.woF(FF.id);
        if (!oF) return this.debugNodeNotFound(FF, FF.id);
        const vF = this.mirror.getMeta(oF);
        if (oF === this.iframe.contentDocument) null == (pF = this.iframe.contentWindow) || pF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: jF ? "auto" : "smooth"
        });
        else if ((null == vF ? void 0 : vF.type) === dW.Document) null == (HF = oF.defaultView) || HF.scrollTo({
          top: FF.y,
          left: FF.x,
          behavior: jF ? "auto" : "smooth"
        });
        else try {
          oF.scrollTo({
            top: FF.y,
            left: FF.x,
            behavior: jF ? "auto" : "smooth"
          })
        } catch (WF) {}
      }
      applyInput(FF) {
        const jF = this.mirror.woF(FF.id);
        if (!jF) return this.debugNodeNotFound(FF, FF.id);
        try {
          jF.checked = FF.isChecked, jF.value = FF.text
        } catch (pF) {}
      }
      applySelection(FF) {
        try {
          const jF = new Set,
            pF = FF.TZ.map((FF => {
              let {
                start: pF,
                startOffset: HF,
                end: oF,
                endOffset: vF
              } = FF;
              const WF = this.mirror.woF(pF),
                tF = this.mirror.woF(oF);
              if (!WF || !tF) return;
              const KF = new Range;
              KF.setStart(WF, HF), KF.setEnd(tF, vF);
              const zF = WF.ownerDocument,
                CF = null == zF ? void 0 : zF.getSelection();
              return CF && jF.add(CF), {
                range: KF,
                selection: CF
              }
            }));
          jF.forEach((FF => FF.removeAllRanges())), pF.forEach((FF => {
            var jF;
            return FF && (null == (jF = FF.selection) ? void 0 : jF.addRange(FF.range))
          }))
        } catch (jF) {}
      }
      applyStyleSheetMutation(FF) {
        var jF;
        let pF = null;
        FF.styleId ? pF = this.styleMirror.getStyle(FF.styleId) : FF.id && (pF = (null == (jF = this.mirror.woF(FF.id)) ? void 0 : jF.sheet) || null), pF && (FF.source === LW.StyleSheetRule ? this.applyStyleSheetRule(FF, pF) : FF.source === LW.StyleDeclaration && this.applyStyleDeclaration(FF, pF))
      }
      applyStyleSheetRule(FF, jF) {
        var pF, HF, oF, vF;
        if (null == (pF = FF.adds) || pF.forEach((FF => {
            let {
              rule: pF,
              index: HF
            } = FF;
            try {
              if (Array.isArray(HF)) {
                const {
                  positions: FF,
                  index: oF
                } = OW(HF), vF = bW(jF.cssRules, FF);
                null == vF || vF.insertRule(pF, oF)
              } else {
                const FF = void 0 === HF ? void 0 : Math.min(HF, jF.cssRules.length);
                null == jF || jF.insertRule(pF, FF)
              }
            } catch (oF) {}
          })), null == (HF = FF.removes) || HF.forEach((FF => {
            let {
              index: pF
            } = FF;
            try {
              if (Array.isArray(pF)) {
                const {
                  positions: FF,
                  index: HF
                } = OW(pF), oF = bW(jF.cssRules, FF);
                null == oF || oF.deleteRule(HF || 0)
              } else null == jF || jF.deleteRule(pF)
            } catch (HF) {}
          })), "string" === typeof FF.replace) try {
          null == (oF = jF.replace) || oF.call(jF, FF.replace)
        } catch (WF) {}
        if ("string" === typeof FF.replaceSync) try {
          null == (vF = jF.replaceSync) || vF.call(jF, FF.replaceSync)
        } catch (WF) {}
      }
      applyStyleDeclaration(FF, jF) {
        if (FF.set) {
          const pF = bW(jF.rules, FF.index);
          (null == pF ? void 0 : pF.style) && pF.style.setProperty(FF.set.property, FF.set.value, FF.set.priority)
        }
        if (FF.remove) {
          const pF = bW(jF.rules, FF.index);
          (null == pF ? void 0 : pF.style) && pF.style.removeProperty(FF.remove.property)
        }
      }
      applyAdoptedStyleSheet(FF) {
        var jF;
        const pF = this.mirror.woF(FF.id);
        if (!pF) return;
        null == (jF = FF.styles) || jF.forEach((FF => {
          var jF;
          let HF = null,
            oF = null;
          if (hW(pF) ? oF = (null == (jF = pF.ownerDocument) ? void 0 : jF.defaultView) || null : "#document" === pF.nodeName && (oF = pF.defaultView), oF) try {
            HF = new oF.CSSStyleSheet, this.styleMirror.add(HF, FF.styleId), this.applyStyleSheetRule({
              source: LW.StyleSheetRule,
              adds: FF.rules
            }, HF)
          } catch (vF) {}
        }));
        let HF = 0;
        const oF = (FF, jF) => {
          const pF = jF.map((FF => this.styleMirror.getStyle(FF))).filter((FF => null !== FF));
          hW(FF) ? FF.shadowRoot.adoptedStyleSheets = pF : "#document" === FF.nodeName && (FF.adoptedStyleSheets = pF), pF.length !== jF.length && HF < 10 && (setTimeout((() => oF(FF, jF)), 0 + 100 * HF), HF++)
        };
        oF(pF, FF.styleIds)
      }
      legacy_resolveMissingNode(FF, jF, pF, HF) {
        const {
          previousId: oF,
          nextId: vF
        } = HF, WF = oF && FF[oF], tF = vF && FF[vF];
        if (WF) {
          const {
            node: HF,
            mutation: oF
          } = WF;
          jF.insertBefore(HF, pF), delete FF[oF.node.id], delete this.legacy_missingNodeRetryMap[oF.node.id], (oF.previousId || oF.nextId) && this.legacy_resolveMissingNode(FF, jF, HF, oF)
        }
        if (tF) {
          const {
            node: HF,
            mutation: oF
          } = tF;
          jF.insertBefore(HF, pF.nextSibling), delete FF[oF.node.id], delete this.legacy_missingNodeRetryMap[oF.node.id], (oF.previousId || oF.nextId) && this.legacy_resolveMissingNode(FF, jF, HF, oF)
        }
      }
      moveAndHover(FF, jF, pF, HF, oF) {
        const vF = this.mirror.woF(pF);
        if (!vF) return this.debugNodeNotFound(oF, pF);
        const WF = DW(vF, this.iframe),
          tF = FF * WF.absoluteScale + WF.x,
          KF = jF * WF.absoluteScale + WF.y;
        this.mouse.style.left = `${tF}px`, this.mouse.style.top = `${KF}px`, HF || this.drawMouseTail({
          x: tF,
          y: KF
        }), this.hoverElements(vF)
      }
      drawMouseTail(FF) {
        if (!this.mouseTail) return;
        const {
          lineCap: jF,
          lineWidth: pF,
          strokeStyle: HF,
          duration: oF
        } = !0 === this.config.mouseTail ? zK : Object.assign({}, zK, this.config.mouseTail), vF = () => {
          if (!this.mouseTail) return;
          const FF = this.mouseTail.getContext("2d");
          FF && this.tailPositions.length && (FF.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), FF.beginPath(), FF.lineWidth = pF, FF.lineCap = jF, FF.strokeStyle = HF, FF.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((jF => FF.lineTo(jF.x, jF.y))), FF.stroke())
        };
        this.tailPositions.push(FF), vF(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((jF => jF !== FF)), vF()
        }), oF / this.speedService.state.context.timer.speed)
      }
      hoverElements(FF) {
        var jF;
        null == (jF = this.lastHoveredRootNode || this.iframe.contentDocument) || jF.querySelectorAll(".\\:hover").forEach((FF => {
          FF.classList.remove(":hover")
        })), this.lastHoveredRootNode = FF.getRootNode();
        let pF = FF;
        for (; pF;) pF.classList && pF.classList.add(":hover"), pF = pF.parentElement
      }
      isUserInteraction(FF) {
        return FF.type === TW.IncrementalSnapshot && (FF.data.source > LW.Mutation && FF.data.source <= LW.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(EW.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(FF, jF) {
        this.warn(`Node with id '${jF}' not found. `, FF)
      }
      warnCanvasMutationFailed(FF, jF) {
        this.warn("Has error on canvas update", jF, "canvas mutation:", FF)
      }
      debugNodeNotFound(FF, jF) {
        this.debug(`Node with id '${jF}' not found. `, FF)
      }
      warn() {
        if (this.config.showWarning) {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.config.logger.warn(KK, ...jF)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
          this.config.logger.log(KK, ...jF)
        }
      }
    }
    const {
      addCustomEvent: gK
    } = Tt, {
      freezePage: iK
    } = Tt, {
      takeFullSnapshot: lK
    } = Tt
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);