/*! For license information please see f5x29.337.156cbdf1.chunk.js.LICENSE.txt */
export const id = 337;
export const ids = [337];
export const modules = {
  43765: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => Tx,
      d: () => ix,
      f: () => mx,
      j: () => tu
    });
    var kD, sD = Object.defineProperty,
      UD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? sD(DD, JD, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FD
      }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
      xD = Object.defineProperty,
      dD = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? xD(DD, JD, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FD
      }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
      uD = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(uD || {});
    const pD = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      zD = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      jD = {},
      tD = {};

    function eD(DD) {
      if (jD[DD]) return jD[DD];
      const JD = globalThis[DD],
        FD = JD.prototype,
        kD = DD in pD ? pD[DD] : void 0,
        sD = Boolean(kD && kD.every((DD => {
          var JD, kD;
          return Boolean(null == (kD = null == (JD = Object.getOwnPropertyDescriptor(FD, DD)) ? void 0 : JD.get) ? void 0 : kD.toString().includes("[native code]"))
        }))),
        UD = DD in zD ? zD[DD] : void 0,
        xD = Boolean(UD && UD.every((DD => {
          var JD;
          return "function" === typeof FD[DD] && (null == (JD = FD[DD]) ? void 0 : JD.toString().includes("[native code]"))
        })));
      if (sD && xD && !globalThis.Zone) return jD[DD] = JD.prototype, JD.prototype;
      try {
        const kD = document.createElement("iframe");
        kD.style.display = "none", document.body.appendChild(kD);
        const sD = kD.contentWindow;
        if (!sD) return JD.prototype;
        const UD = sD[DD].prototype;
        if (!UD) return kD.remove(), FD;
        const xD = navigator.userAgent;
        return xD.includes("Safari") && !xD.includes("Chrome") ? (kD.classList.add("rr-block"), kD.setAttribute("__rrwebUntaintedMutationObserver", ""), tD[DD] = () => kD.remove()) : kD.remove(), jD[DD] = UD
      } catch {
        return FD
      }
    }
    const yD = {};

    function hD(DD, JD, FD) {
      var kD, sD;
      const UD = null == (kD = yD[DD]) ? void 0 : kD[FD];
      if (UD) return UD.call(JD);
      const xD = eD(DD),
        dD = null == (sD = Object.getOwnPropertyDescriptor(xD, FD)) ? void 0 : sD.get;
      return dD ? ((yD[DD] || (yD[DD] = {}))[FD] = dD, dD.call(JD)) : JD[FD]
    }
    const rD = {};

    function GD(DD, JD, FD) {
      const kD = `${DD}.${String(FD)}`;
      if (rD[kD]) return rD[kD].bind(JD);
      const sD = eD(DD)[FD];
      return "function" !== typeof sD ? JD[FD] : (rD[kD] = sD, sD.bind(JD))
    }
    let BD = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (BD = () => (new Date).getTime());
    const LD = {
      ownerDocument: function(DD) {
        return hD("Node", DD, "ownerDocument")
      },
      childNodes: function(DD) {
        return hD("Node", DD, "childNodes")
      },
      parentNode: function(DD) {
        return hD("Node", DD, "parentNode")
      },
      parentElement: function(DD) {
        return hD("Node", DD, "parentElement")
      },
      textContent: function(DD) {
        return hD("Node", DD, "textContent")
      },
      firstChild: function(DD) {
        return hD("Node", DD, "firstChild")
      },
      lastChild: function(DD) {
        return hD("Node", DD, "lastChild")
      },
      nextSibling: function(DD) {
        return hD("Node", DD, "nextSibling")
      },
      previousSibling: function(DD) {
        return hD("Node", DD, "previousSibling")
      },
      contains: function(DD, JD) {
        return GD("Node", DD, "contains")(JD)
      },
      getRootNode: function(DD) {
        return GD("Node", DD, "getRootNode")()
      },
      host: function(DD) {
        return DD && "host" in DD ? hD("ShadowRoot", DD, "host") : null
      },
      styleSheets: function(DD) {
        return DD.styleSheets
      },
      shadowRoot: function(DD) {
        return DD && "shadowRoot" in DD ? hD("Element", DD, "shadowRoot") : null
      },
      querySelector: function(DD, JD) {
        return hD("Element", DD, "querySelector")(JD)
      },
      querySelectorAll: function(DD, JD) {
        return hD("Element", DD, "querySelectorAll")(JD)
      },
      nowTimestamp: BD,
      mutationObserverCtor: function() {
        return [eD("MutationObserver").constructor, tD.MutationObserver ?? (() => {})]
      },
      patch: function(DD, JD, FD) {
        try {
          if (!(JD in DD)) return () => {};
          const kD = DD[JD],
            sD = FD(kD);
          return "function" === typeof sD && (sD.prototype = sD.prototype || {}, Object.defineProperties(sD, {
            __rrweb_original__: {
              enumerable: !1,
              value: kD
            }
          })), DD[JD] = sD, () => {
            DD[JD] = kD
          }
        } catch {
          return () => {}
        }
      }
    };

    function SD(DD) {
      return DD.nodeType === DD.ELEMENT_NODE
    }

    function fD(DD) {
      const JD = DD && "host" in DD && "mode" in DD && LD.host(DD) || null;
      return Boolean(JD && "shadowRoot" in JD && LD.shadowRoot(JD) === DD)
    }

    function nD(DD) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(DD)
    }

    function qD(DD) {
      try {
        const FD = DD.rules || DD.cssRules;
        if (!FD) return null;
        let kD = DD.href;
        !kD && DD.ownerNode && (kD = DD.ownerNode.baseURI);
        const sD = Array.from(FD, (DD => ID(DD, kD))).join("");
        return (JD = sD).includes(" background-clip: text;") && !JD.includes(" -webkit-background-clip: text;") && (JD = JD.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), JD
      } catch (FD) {
        return null
      }
      var JD
    }

    function ID(DD, JD) {
      if (function(DD) {
          return "styleSheet" in DD
        }(DD)) {
        let JD;
        try {
          JD = qD(DD.styleSheet) || function(DD) {
            const {
              cssText: JD
            } = DD;
            if (JD.split('"').length < 3) return JD;
            const FD = ["@import", `url(${JSON.stringify(DD.href)})`];
            return "" === DD.layerName ? FD.push("layer") : DD.layerName && FD.push(`layer(${DD.layerName})`), DD.supportsText && FD.push(`supports(${DD.supportsText})`), DD.media.length && FD.push(DD.media.mediaText), FD.join(" ") + ";"
          }(DD)
        } catch (FD) {
          JD = DD.cssText
        }
        return DD.styleSheet.href ? MD(JD, DD.styleSheet.href) : JD
      } {
        let FD = DD.cssText;
        return function(DD) {
          return "selectorText" in DD
        }(DD) && DD.selectorText.includes(":") && (FD = function(DD) {
          const JD = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return DD.replace(JD, "$1\\$2")
        }(FD)), JD ? MD(FD, JD) : FD
      }
    }
    class cD {
      constructor() {
        dD(this, "idNodeMap", new Map), dD(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var JD;
        if (!DD) return -1;
        return (null == (JD = this.getMeta(DD)) ? void 0 : JD.id) ?? -1
      }
      vY(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const JD = this.getId(DD);
        this.idNodeMap.delete(JD), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, JD) {
        const FD = JD.id;
        this.idNodeMap.set(FD, DD), this.nodeMetaMap.set(DD, JD)
      }
      replace(DD, JD) {
        const FD = this.vY(DD);
        if (FD) {
          const DD = this.nodeMetaMap.get(FD);
          DD && this.nodeMetaMap.set(JD, DD)
        }
        this.idNodeMap.set(DD, JD)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function CD() {
      return new cD
    }

    function ZD(DD) {
      let {
        element: JD,
        maskInputOptions: FD,
        tagName: kD,
        type: sD,
        value: UD,
        maskInputFn: xD
      } = DD, dD = UD || "";
      const uD = sD && VD(sD);
      return (FD[kD.toLowerCase()] || uD && FD[uD]) && (dD = xD ? xD(dD, JD) : "*".repeat(dD.length)), dD
    }

    function VD(DD) {
      return DD.toLowerCase()
    }
    const bD = "__rrweb_original__";

    function TD(DD) {
      const JD = DD.type;
      return DD.hasAttribute("data-rr-is-password") ? "password" : JD ? VD(JD) : null
    }

    function iD(DD, JD) {
      let FD;
      try {
        FD = new URL(DD, JD ?? window.location.href)
      } catch (sD) {
        return null
      }
      const kD = FD.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == kD ? void 0 : kD[1]) ?? null
    }
    const mD = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      KD = /^(?:[a-z+]+:)?\/\//i,
      ED = /^www\..*/i,
      YD = /^(data:)([^,]*),(.*)/i;

    function MD(DD, JD) {
      return (DD || "").replace(mD, ((DD, FD, kD, sD, UD, xD) => {
        const dD = kD || UD || xD,
          uD = FD || sD || "";
        if (!dD) return DD;
        if (KD.test(dD) || ED.test(dD)) return `url(${uD}${dD}${uD})`;
        if (YD.test(dD)) return `url(${uD}${dD}${uD})`;
        if ("/" === dD[0]) return `url(${uD}${function(DD){let JD="";return JD=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],JD=JD.split("?")[0],JD}(JD)+dD}${uD})`;
        const pD = dD.split("#")[0],
          zD = dD.substring(pD.length),
          jD = JD.split("#")[0].split("/"),
          tD = pD.split("/");
        jD.pop();
        for (const JD of tD) "." !== JD && (".." === JD ? jD.pop() : jD.push(JD));
        return `url(${uD}${jD.join("/")}${zD}${uD})`
      }))
    }
    const ND = "(?:/\\*[^*]*\\*/)|[\\s;]",
      aD = new RegExp(`${ND}|\\b(0)px?`, "g"),
      RD = new RegExp(ND, "g");

    function HD(DD) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? DD.replace(RD, "") : DD.replace(aD, "$1")
    }

    function oD(DD, JD) {
      return function(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const kD = Array.from(JD.childNodes),
          sD = [];
        let UD = 0;
        if (kD.length > 1 && DD && "string" === typeof DD) {
          let JD = HD(DD, FD);
          const xD = JD.length / DD.length;
          for (let dD = 1; dD < kD.length; dD++)
            if (kD[dD].textContent && "string" === typeof kD[dD].textContent) {
              const uD = HD(kD[dD].textContent, FD),
                pD = 100;
              let zD = 3;
              for (; zD < uD.length && (uD[zD].match(/[a-zA-Z0-9]/) || -1 !== uD.indexOf(uD.substring(0, zD), 1)); zD++);
              for (; zD < uD.length; zD++) {
                let jD = uD.substring(0, zD),
                  tD = JD.split(jD),
                  eD = -1;
                if (2 === tD.length) eD = tD[0].length;
                else if (tD.length > 2 && "" === tD[0] && "" !== kD[dD - 1].textContent) eD = JD.indexOf(jD, 1);
                else if (1 === tD.length) {
                  if (jD = jD.substring(0, jD.length - 1), tD = JD.split(jD), tD.length <= 1) return sD.push(DD), sD;
                  zD = pD + 1
                } else zD === uD.length - 1 && (eD = JD.indexOf(jD));
                if (tD.length >= 2 && zD > pD) {
                  const DD = kD[dD - 1].textContent;
                  if (DD && "string" === typeof DD) {
                    const FD = HD(DD).length;
                    eD = JD.indexOf(jD, FD)
                  } - 1 === eD && (eD = tD[0].length)
                }
                if (-1 !== eD) {
                  let dD = Math.floor(eD / xD);
                  for (; dD > 0 && dD < DD.length;) {
                    if (UD += 1, UD > 50 * kD.length) return sD.push(DD), sD;
                    const uD = HD(DD.substring(0, dD), FD);
                    if (uD.length === eD) {
                      sD.push(DD.substring(0, dD)), DD = DD.substring(dD), JD = JD.substring(eD);
                      break
                    }
                    uD.length < eD ? dD += Math.max(1, Math.floor((eD - uD.length) / xD)) : dD -= Math.max(1, Math.floor((uD.length - eD) * xD))
                  }
                  break
                }
              }
            }
        }
        return sD.push(DD), sD
      }(DD, JD).join("/* rr_split */")
    }
    let gD = 1;
    const vD = new RegExp("[^a-z0-9-_:]");

    function PD() {
      return gD++
    }
    let lD, OD;
    const QD = /^[^ \t\n\r\u000c]+/,
      XD = /^[, \t\n\r\u000c]+/;
    const wD = new WeakMap;

    function WD(DD, JD) {
      return JD && "" !== JD.trim() ? DJ(DD, JD) : JD
    }

    function AD(DD) {
      return Boolean("svg" === DD.tagName || DD.ownerSVGElement)
    }

    function DJ(DD, JD) {
      let FD = wD.get(DD);
      if (FD || (FD = DD.createElement("a"), wD.set(DD, FD)), JD) {
        if (JD.startsWith("blob:") || JD.startsWith("data:")) return JD
      } else JD = "";
      return FD.setAttribute("href", JD), FD.href
    }

    function JJ(DD, JD, FD, kD) {
      return kD ? "src" === FD || "href" === FD && ("use" !== JD || "#" !== kD[0]) || "xlink:href" === FD && "#" !== kD[0] || "background" === FD && ["table", "td", "th"].includes(JD) ? WD(DD, kD) : "srcset" === FD ? function(DD, JD) {
        if ("" === JD.trim()) return JD;
        let FD = 0;

        function kD(DD) {
          let kD;
          const sD = DD.exec(JD.substring(FD));
          return sD ? (kD = sD[0], FD += kD.length, kD) : ""
        }
        const sD = [];
        for (; kD(XD), !(FD >= JD.length);) {
          let UD = kD(QD);
          if ("," === UD.slice(-1)) UD = WD(DD, UD.substring(0, UD.length - 1)), sD.push(UD);
          else {
            let kD = "";
            UD = WD(DD, UD);
            let xD = !1;
            for (;;) {
              const DD = JD.charAt(FD);
              if ("" === DD) {
                sD.push((UD + kD).trim());
                break
              }
              if (xD) ")" === DD && (xD = !1);
              else {
                if ("," === DD) {
                  FD += 1, sD.push((UD + kD).trim());
                  break
                }
                "(" === DD && (xD = !0)
              }
              kD += DD, FD += 1
            }
          }
        }
        return sD.join(", ")
      }(DD, kD) : "style" === FD ? MD(kD, DJ(DD)) : "object" === JD && "data" === FD ? WD(DD, kD) : kD : kD
    }

    function FJ(DD, JD, FD) {
      return ["video", "audio"].includes(DD) && "autoplay" === VD(JD)
    }

    function kJ(DD, JD, FD) {
      if (!DD) return !1;
      if (DD.nodeType !== DD.ELEMENT_NODE) return !!FD && kJ(LD.parentNode(DD), JD, FD);
      for (let kD = DD.classList.length; kD--;) {
        const FD = DD.classList[kD];
        if (JD.test(FD)) return !0
      }
      return !!FD && kJ(LD.parentNode(DD), JD, FD)
    }

    function sJ(DD, JD, FD, kD) {
      let sD;
      if (SD(DD)) {
        if (sD = DD, !LD.childNodes(sD).length) return !1
      } else {
        if (null === LD.parentElement(DD)) return !1;
        sD = LD.parentElement(DD)
      }
      try {
        if ("string" === typeof JD) {
          if (kD) {
            if (sD.closest(`.${JD}`)) return !0
          } else if (sD.classList.contains(JD)) return !0
        } else if (kJ(sD, JD, kD)) return !0;
        if (FD)
          if (kD) {
            if (sD.closest(FD)) return !0
          } else if (sD.matches(FD)) return !0
      } catch (UD) {}
      return !1
    }

    function UJ(DD, JD) {
      const {
        doc: FD,
        mirror: kD,
        blockClass: sD,
        blockSelector: UD,
        needsMask: xD,
        inlineStylesheet: dD,
        maskInputOptions: pD = {},
        maskTextFn: zD,
        maskInputFn: jD,
        dataURLOptions: tD = {},
        inlineImages: eD,
        recordCanvas: yD,
        keepIframeSrcFn: hD,
        newlyAddedElement: rD = !1,
        cssCaptured: GD = !1
      } = JD, BD = function(DD, JD) {
        if (!JD.hasNode(DD)) return;
        const FD = JD.getId(DD);
        return 1 === FD ? void 0 : FD
      }(FD, kD);
      switch (DD.nodeType) {
        case DD.DOCUMENT_NODE:
          return "CSS1Compat" !== DD.compatMode ? {
            type: uD.Document,
            childNodes: [],
            compatMode: DD.compatMode
          } : {
            type: uD.Document,
            childNodes: []
          };
        case DD.DOCUMENT_TYPE_NODE:
          return {
            type: uD.DocumentType, name: DD.name, publicId: DD.publicId, systemId: DD.systemId, rootId: BD
          };
        case DD.ELEMENT_NODE:
          return function(DD, JD) {
            const {
              doc: FD,
              blockClass: kD,
              blockSelector: sD,
              inlineStylesheet: UD,
              maskInputOptions: xD = {},
              maskInputFn: dD,
              dataURLOptions: pD = {},
              inlineImages: zD,
              recordCanvas: jD,
              keepIframeSrcFn: tD,
              newlyAddedElement: eD = !1,
              rootId: yD
            } = JD, hD = function(DD, JD, FD) {
              try {
                if ("string" === typeof JD) {
                  if (DD.classList.contains(JD)) return !0
                } else
                  for (let FD = DD.classList.length; FD--;) {
                    const kD = DD.classList[FD];
                    if (JD.test(kD)) return !0
                  }
                if (FD) return DD.matches(FD)
              } catch (kD) {}
              return !1
            }(DD, kD, sD), rD = function(DD) {
              if (DD instanceof HTMLFormElement) return "form";
              const JD = VD(DD.tagName);
              return vD.test(JD) ? "div" : JD
            }(DD);
            let GD = {};
            const BD = DD.attributes.length;
            for (let uD = 0; uD < BD; uD++) {
              const JD = DD.attributes[uD];
              FJ(rD, JD.name, JD.value) || (GD[JD.name] = JJ(FD, rD, VD(JD.name), JD.value))
            }
            if ("link" === rD && UD) {
              const JD = Array.from(FD.styleSheets).find((JD => JD.href === DD.href));
              let kD = null;
              JD && (kD = qD(JD)), kD && (delete GD.rel, delete GD.href, GD._cssText = kD)
            }
            if ("style" === rD && DD.sheet) {
              let JD = qD(DD.sheet);
              JD && (DD.childNodes.length > 1 && (JD = oD(JD, DD)), GD._cssText = JD)
            }
            if (["input", "textarea", "select"].includes(rD)) {
              const JD = DD.value,
                FD = DD.checked;
              "radio" !== GD.type && "checkbox" !== GD.type && "submit" !== GD.type && "button" !== GD.type && JD ? GD.value = ZD({
                element: DD,
                type: TD(DD),
                tagName: rD,
                value: JD,
                maskInputOptions: xD,
                maskInputFn: dD
              }) : FD && (GD.checked = FD)
            }
            "option" === rD && (DD.selected && !xD.select ? GD.selected = !0 : delete GD.selected);
            "dialog" === rD && DD.open && (GD.rr_open_mode = DD.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === rD && jD)
              if ("2d" === DD.__context)(function(DD) {
                const JD = DD.getContext("2d");
                if (!JD) return !0;
                for (let FD = 0; FD < DD.width; FD += 50)
                  for (let kD = 0; kD < DD.height; kD += 50) {
                    const sD = JD.getImageData,
                      UD = bD in sD ? sD[bD] : sD;
                    if (new Uint32Array(UD.call(JD, FD, kD, Math.min(50, DD.width - FD), Math.min(50, DD.height - kD)).data.buffer).some((DD => 0 !== DD))) return !1
                  }
                return !0
              })(DD) || (GD.rr_dataURL = DD.toDataURL(pD.type, pD.quality));
              else if (!("__context" in DD)) {
              const JD = DD.toDataURL(pD.type, pD.quality),
                kD = FD.createElement("canvas");
              kD.width = DD.width, kD.height = DD.height;
              JD !== kD.toDataURL(pD.type, pD.quality) && (GD.rr_dataURL = JD)
            }
            if ("img" === rD && zD) {
              lD || (lD = FD.createElement("canvas"), OD = lD.getContext("2d"));
              const JD = DD,
                kD = JD.currentSrc || JD.getAttribute("src") || "<unknown-src>",
                sD = JD.crossOrigin,
                UD = () => {
                  JD.removeEventListener("load", UD);
                  try {
                    lD.width = JD.naturalWidth, lD.height = JD.naturalHeight, OD.drawImage(JD, 0, 0), GD.rr_dataURL = lD.toDataURL(pD.type, pD.quality)
                  } catch (DD) {
                    if ("anonymous" !== JD.crossOrigin) return JD.crossOrigin = "anonymous", void(JD.complete && 0 !== JD.naturalWidth ? UD() : JD.addEventListener("load", UD));
                    console.warn(`Cannot inline img src=${kD}! Error: ${DD}`)
                  }
                  "anonymous" === JD.crossOrigin && (sD ? GD.crossOrigin = sD : JD.removeAttribute("crossorigin"))
                };
              JD.complete && 0 !== JD.naturalWidth ? UD() : JD.addEventListener("load", UD)
            }
            if (["audio", "video"].includes(rD)) {
              const JD = GD;
              JD.rr_mediaState = DD.paused ? "paused" : "played", JD.rr_mediaCurrentTime = DD.currentTime, JD.rr_mediaPlaybackRate = DD.playbackRate, JD.rr_mediaMuted = DD.muted, JD.rr_mediaLoop = DD.loop, JD.rr_mediaVolume = DD.volume
            }
            eD || (DD.scrollLeft && (GD.rr_scrollLeft = DD.scrollLeft), DD.scrollTop && (GD.rr_scrollTop = DD.scrollTop));
            if (hD) {
              const {
                width: JD,
                height: FD
              } = DD.getBoundingClientRect();
              GD = {
                class: GD.class,
                rr_width: `${JD}px`,
                rr_height: `${FD}px`
              }
            }
            "iframe" !== rD || tD(GD.src) || (DD.contentDocument || (GD.rr_src = GD.src), delete GD.src);
            let LD;
            try {
              customElements.get(rD) && (LD = !0)
            } catch (SD) {}
            return {
              type: uD.Element,
              tagName: rD,
              attributes: GD,
              childNodes: [],
              isSVG: AD(DD) || void 0,
              needBlock: hD,
              rootId: yD,
              isCustom: LD
            }
          }(DD, {
            doc: FD,
            blockClass: sD,
            blockSelector: UD,
            inlineStylesheet: dD,
            maskInputOptions: pD,
            maskInputFn: jD,
            dataURLOptions: tD,
            inlineImages: eD,
            recordCanvas: yD,
            keepIframeSrcFn: hD,
            newlyAddedElement: rD,
            rootId: BD
          });
        case DD.TEXT_NODE:
          return function(DD, JD) {
            const {
              needsMask: FD,
              maskTextFn: kD,
              rootId: sD,
              cssCaptured: UD
            } = JD, xD = LD.parentNode(DD), dD = xD && xD.tagName;
            let pD = "";
            const zD = "STYLE" === dD || void 0,
              jD = "SCRIPT" === dD || void 0;
            jD ? pD = "SCRIPT_PLACEHOLDER" : UD || (pD = LD.textContent(DD), zD && pD && (pD = MD(pD, DJ(JD.doc))));
            !zD && !jD && pD && FD && (pD = kD ? kD(pD, LD.parentElement(DD)) : pD.replace(/[\S]/g, "*"));
            return {
              type: uD.Text,
              textContent: pD || "",
              rootId: sD
            }
          }(DD, {
            doc: FD,
            needsMask: xD,
            maskTextFn: zD,
            rootId: BD,
            cssCaptured: GD
          });
        case DD.CDATA_SECTION_NODE:
          return {
            type: uD.CDATA, textContent: "", rootId: BD
          };
        case DD.COMMENT_NODE:
          return {
            type: uD.Comment, textContent: LD.textContent(DD) || "", rootId: BD
          };
        default:
          return !1
      }
    }

    function xJ(DD) {
      return void 0 === DD || null === DD ? "" : DD.toLowerCase()
    }

    function dJ(DD) {
      return !0 === DD || "all" === DD ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === DD,
        headMetaDescKeywords: "all" === DD,
        headTitleMutations: "all" === DD
      } : DD || {}
    }

    function uJ(DD, JD) {
      const {
        doc: FD,
        mirror: kD,
        blockClass: sD,
        blockSelector: UD,
        maskTextClass: xD,
        maskTextSelector: dD,
        skipChild: pD = !1,
        inlineStylesheet: zD = !0,
        maskInputOptions: jD = {},
        maskTextFn: tD,
        maskInputFn: eD,
        slimDOMOptions: yD,
        dataURLOptions: hD = {},
        inlineImages: rD = !1,
        recordCanvas: GD = !1,
        onSerialize: BD,
        onIframeLoad: qD,
        iframeLoadTimeout: ID = 5e3,
        onStylesheetLoad: cD,
        stylesheetLoadTimeout: CD = 5e3,
        keepIframeSrcFn: ZD = () => !1,
        newlyAddedElement: VD = !1,
        cssCaptured: bD = !1
      } = JD;
      let {
        needsMask: TD
      } = JD, {
        preserveWhiteSpace: mD = !0
      } = JD;
      if (!TD) {
        TD = sJ(DD, xD, dD, void 0 === TD)
      }
      const KD = UJ(DD, {
        doc: FD,
        mirror: kD,
        blockClass: sD,
        blockSelector: UD,
        needsMask: TD,
        inlineStylesheet: zD,
        maskInputOptions: jD,
        maskTextFn: tD,
        maskInputFn: eD,
        dataURLOptions: hD,
        inlineImages: rD,
        recordCanvas: GD,
        keepIframeSrcFn: ZD,
        newlyAddedElement: VD,
        cssCaptured: bD
      });
      if (!KD) return console.warn(DD, "not serialized"), null;
      let ED;
      ED = kD.hasNode(DD) ? kD.getId(DD) : function(DD, JD) {
        if (JD.comment && DD.type === uD.Comment) return !0;
        if (DD.type === uD.Element) {
          if (JD.script && ("script" === DD.tagName || "link" === DD.tagName && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === DD.tagName && "prefetch" === DD.attributes.rel && "string" === typeof DD.attributes.href && "js" === iD(DD.attributes.href))) return !0;
          if (JD.headFavicon && ("link" === DD.tagName && "shortcut icon" === DD.attributes.rel || "meta" === DD.tagName && (xJ(DD.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === xJ(DD.attributes.name) || "icon" === xJ(DD.attributes.rel) || "apple-touch-icon" === xJ(DD.attributes.rel) || "shortcut icon" === xJ(DD.attributes.rel)))) return !0;
          if ("meta" === DD.tagName) {
            if (JD.headMetaDescKeywords && xJ(DD.attributes.name).match(/^description|keywords$/)) return !0;
            if (JD.headMetaSocial && (xJ(DD.attributes.property).match(/^(og|twitter|fb):/) || xJ(DD.attributes.name).match(/^(og|twitter):/) || "pinterest" === xJ(DD.attributes.name))) return !0;
            if (JD.headMetaRobots && ("robots" === xJ(DD.attributes.name) || "googlebot" === xJ(DD.attributes.name) || "bingbot" === xJ(DD.attributes.name))) return !0;
            if (JD.headMetaHttpEquiv && void 0 !== DD.attributes["http-equiv"]) return !0;
            if (JD.headMetaAuthorship && ("author" === xJ(DD.attributes.name) || "generator" === xJ(DD.attributes.name) || "framework" === xJ(DD.attributes.name) || "publisher" === xJ(DD.attributes.name) || "progid" === xJ(DD.attributes.name) || xJ(DD.attributes.property).match(/^article:/) || xJ(DD.attributes.property).match(/^product:/))) return !0;
            if (JD.headMetaVerification && ("google-site-verification" === xJ(DD.attributes.name) || "yandex-verification" === xJ(DD.attributes.name) || "csrf-token" === xJ(DD.attributes.name) || "p:domain_verify" === xJ(DD.attributes.name) || "verify-v1" === xJ(DD.attributes.name) || "verification" === xJ(DD.attributes.name) || "shopify-checkout-api-token" === xJ(DD.attributes.name))) return !0
          }
        }
        return !1
      }(KD, yD) || !mD && KD.type === uD.Text && !KD.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : PD();
      const YD = Object.assign(KD, {
        id: ED
      });
      if (kD.add(DD, YD), -2 === ED) return null;
      BD && BD(DD);
      let MD = !pD;
      if (YD.type === uD.Element) {
        MD = MD && !YD.needBlock, delete YD.needBlock;
        const JD = LD.shadowRoot(DD);
        JD && nD(JD) && (YD.isShadowHost = !0)
      }
      if ((YD.type === uD.Document || YD.type === uD.Element) && MD) {
        yD.headWhitespace && YD.type === uD.Element && "head" === YD.tagName && (mD = !1);
        const JD = {
          doc: FD,
          mirror: kD,
          blockClass: sD,
          blockSelector: UD,
          needsMask: TD,
          maskTextClass: xD,
          maskTextSelector: dD,
          skipChild: pD,
          inlineStylesheet: zD,
          maskInputOptions: jD,
          maskTextFn: tD,
          maskInputFn: eD,
          slimDOMOptions: yD,
          dataURLOptions: hD,
          inlineImages: rD,
          recordCanvas: GD,
          preserveWhiteSpace: mD,
          onSerialize: BD,
          onIframeLoad: qD,
          iframeLoadTimeout: ID,
          onStylesheetLoad: cD,
          stylesheetLoadTimeout: CD,
          keepIframeSrcFn: ZD,
          cssCaptured: !1
        };
        if (YD.type === uD.Element && "textarea" === YD.tagName && void 0 !== YD.attributes.value);
        else {
          YD.type === uD.Element && void 0 !== YD.attributes._cssText && "string" === typeof YD.attributes._cssText && (JD.cssCaptured = !0);
          for (const FD of Array.from(LD.childNodes(DD))) {
            const DD = uJ(FD, JD);
            DD && YD.childNodes.push(DD)
          }
        }
        let fD = null;
        if (SD(DD) && (fD = LD.shadowRoot(DD)))
          for (const DD of Array.from(LD.childNodes(fD))) {
            const FD = uJ(DD, JD);
            FD && (nD(fD) && (FD.isShadow = !0), YD.childNodes.push(FD))
          }
      }
      const ND = LD.parentNode(DD);
      return ND && fD(ND) && nD(ND) && (YD.isShadow = !0), YD.type === uD.Element && "iframe" === YD.tagName && function(DD, JD, FD) {
        const kD = DD.contentWindow;
        if (!kD) return;
        let sD, UD = !1;
        try {
          sD = kD.document.readyState
        } catch (dD) {
          return
        }
        if ("complete" !== sD) {
          const kD = setTimeout((() => {
            UD || (JD(), UD = !0)
          }), FD);
          return void DD.addEventListener("load", (() => {
            clearTimeout(kD), UD = !0, JD()
          }))
        }
        const xD = "about:blank";
        if (kD.location.href !== xD || DD.src === xD || "" === DD.src) return setTimeout(JD, 0), DD.addEventListener("load", JD);
        DD.addEventListener("load", JD)
      }(DD, (() => {
        const JD = DD.contentDocument;
        if (JD && qD) {
          const FD = uJ(JD, {
            doc: JD,
            mirror: kD,
            blockClass: sD,
            blockSelector: UD,
            needsMask: TD,
            maskTextClass: xD,
            maskTextSelector: dD,
            skipChild: !1,
            inlineStylesheet: zD,
            maskInputOptions: jD,
            maskTextFn: tD,
            maskInputFn: eD,
            slimDOMOptions: yD,
            dataURLOptions: hD,
            inlineImages: rD,
            recordCanvas: GD,
            preserveWhiteSpace: mD,
            onSerialize: BD,
            onIframeLoad: qD,
            iframeLoadTimeout: ID,
            onStylesheetLoad: cD,
            stylesheetLoadTimeout: CD,
            keepIframeSrcFn: ZD
          });
          FD && qD(DD, FD)
        }
      }), ID), YD.type === uD.Element && "link" === YD.tagName && "string" === typeof YD.attributes.rel && ("stylesheet" === YD.attributes.rel || "preload" === YD.attributes.rel && "string" === typeof YD.attributes.href && "css" === iD(YD.attributes.href)) && function(DD, JD, FD) {
        let kD, sD = !1;
        try {
          kD = DD.sheet
        } catch (xD) {
          return
        }
        if (kD) return;
        const UD = setTimeout((() => {
          sD || (JD(), sD = !0)
        }), FD);
        DD.addEventListener("load", (() => {
          clearTimeout(UD), sD = !0, JD()
        }))
      }(DD, (() => {
        if (cD) {
          const JD = uJ(DD, {
            doc: FD,
            mirror: kD,
            blockClass: sD,
            blockSelector: UD,
            needsMask: TD,
            maskTextClass: xD,
            maskTextSelector: dD,
            skipChild: !1,
            inlineStylesheet: zD,
            maskInputOptions: jD,
            maskTextFn: tD,
            maskInputFn: eD,
            slimDOMOptions: yD,
            dataURLOptions: hD,
            inlineImages: rD,
            recordCanvas: GD,
            preserveWhiteSpace: mD,
            onSerialize: BD,
            onIframeLoad: qD,
            iframeLoadTimeout: ID,
            onStylesheetLoad: cD,
            stylesheetLoadTimeout: CD,
            keepIframeSrcFn: ZD
          });
          JD && cD(DD, JD)
        }
      }), CD), YD
    }
    const pJ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      zJ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(DD) {
            DD.params.match(pJ) && (DD.params = DD.params.replace(pJ, "$1-$2"))
          }
        })
      },
      jJ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const DD = [];
          return {
            Rule: function(JD) {
              -1 === DD.indexOf(JD) && (DD.push(JD), JD.selectors.forEach((function(DD) {
                DD.includes(":hover") && (JD.selector += ",\n" + DD.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function tJ(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }

    function eJ(DD) {
      if (DD.__esModule) return DD;
      var JD = DD.default;
      if ("function" == typeof JD) {
        var FD = function DD() {
          return this instanceof DD ? Reflect.construct(JD, arguments, this.constructor) : JD.apply(this, arguments)
        };
        FD.prototype = JD.prototype
      } else FD = {};
      return Object.defineProperty(FD, "__esModule", {
        value: !0
      }), Object.keys(DD).forEach((function(JD) {
        var kD = Object.getOwnPropertyDescriptor(DD, JD);
        Object.defineProperty(FD, JD, kD.get ? kD : {
          enumerable: !0,
          get: function() {
            return DD[JD]
          }
        })
      })), FD
    }
    var yJ, hJ = {
      exports: {}
    };

    function rJ() {
      if (yJ) return hJ.exports;
      yJ = 1;
      var DD = String,
        JD = function() {
          return {
            isColorSupported: !1,
            reset: DD,
            bold: DD,
            dim: DD,
            italic: DD,
            underline: DD,
            inverse: DD,
            hidden: DD,
            strikethrough: DD,
            black: DD,
            red: DD,
            green: DD,
            yellow: DD,
            blue: DD,
            magenta: DD,
            cyan: DD,
            white: DD,
            gray: DD,
            bgBlack: DD,
            bgRed: DD,
            bgGreen: DD,
            bgYellow: DD,
            bgBlue: DD,
            bgMagenta: DD,
            bgCyan: DD,
            bgWhite: DD
          }
        };
      return hJ.exports = JD(), hJ.exports.createColors = JD, hJ.exports
    }
    const GJ = eJ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var BJ, LJ;

    function SJ() {
      if (LJ) return BJ;
      LJ = 1;
      let DD = rJ(),
        JD = GJ;
      class FD extends Error {
        constructor(DD, JD, kD, sD, UD, xD) {
          super(DD), this.name = "CssSyntaxError", this.reason = DD, UD && (this.file = UD), sD && (this.source = sD), xD && (this.plugin = xD), "undefined" !== typeof JD && "undefined" !== typeof kD && ("number" === typeof JD ? (this.line = JD, this.column = kD) : (this.line = JD.line, this.column = JD.column, this.endLine = kD.line, this.endColumn = kD.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FD)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FD) {
          if (!this.source) return "";
          let kD = this.source;
          null == FD && (FD = DD.isColorSupported), JD && FD && (kD = JD(kD));
          let sD, UD, xD = kD.split(/\r?\n/),
            dD = Math.max(this.line - 3, 0),
            uD = Math.min(this.line + 2, xD.length),
            pD = String(uD).length;
          if (FD) {
            let {
              bold: JD,
              gray: FD,
              red: kD
            } = DD.createColors(!0);
            sD = DD => JD(kD(DD)), UD = DD => FD(DD)
          } else sD = UD = DD => DD;
          return xD.slice(dD, uD).map(((DD, JD) => {
            let FD = dD + 1 + JD,
              kD = " " + (" " + FD).slice(-pD) + " | ";
            if (FD === this.line) {
              let JD = UD(kD.replace(/\d/g, " ")) + DD.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sD(">") + UD(kD) + DD + "\n " + JD + sD("^")
            }
            return " " + UD(kD) + DD
          })).join("\n")
        }
        toString() {
          let DD = this.showSourceCode();
          return DD && (DD = "\n\n" + DD + "\n"), this.name + ": " + this.message + DD
        }
      }
      return BJ = FD, FD.default = FD, BJ
    }
    var fJ, nJ, qJ, IJ, cJ, CJ, ZJ, VJ, bJ, TJ, iJ, mJ, KJ, EJ, YJ, MJ, NJ, aJ, RJ, HJ, oJ, gJ, vJ, PJ, lJ, OJ, QJ, XJ, wJ, WJ, AJ, DF, JF, FF, kF, sF, UF, xF, dF, uF, pF, zF, jF, tF, eF, yF, hF, rF, GF, BF, LF, SF, fF, nF = {};

    function qF() {
      return fJ || (fJ = 1, nF.isClean = Symbol("isClean"), nF.my = Symbol("my")), nF
    }

    function IF() {
      if (qJ) return nJ;
      qJ = 1;
      const DD = {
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
      class JD {
        constructor(DD) {
          this.builder = DD
        }
        atrule(DD, JD) {
          let FD = "@" + DD.name,
            kD = DD.params ? this.rawValue(DD, "params") : "";
          if ("undefined" !== typeof DD.raws.afterName ? FD += DD.raws.afterName : kD && (FD += " "), DD.nodes) this.block(DD, FD + kD);
          else {
            let sD = (DD.raws.between || "") + (JD ? ";" : "");
            this.builder(FD + kD + sD, DD)
          }
        }
        beforeAfter(DD, JD) {
          let FD;
          FD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === JD ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
          let kD = DD.parent,
            sD = 0;
          for (; kD && "root" !== kD.type;) sD += 1, kD = kD.parent;
          if (FD.includes("\n")) {
            let JD = this.raw(DD, null, "indent");
            if (JD.length)
              for (let DD = 0; DD < sD; DD++) FD += JD
          }
          return FD
        }
        block(DD, JD) {
          let FD, kD = this.raw(DD, "between", "beforeOpen");
          this.builder(JD + kD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), FD = this.raw(DD, "after")) : FD = this.raw(DD, "after", "emptyBody"), FD && this.builder(FD), this.builder("}", DD, "end")
        }
        body(DD) {
          let JD = DD.nodes.length - 1;
          for (; JD > 0 && "comment" === DD.nodes[JD].type;) JD -= 1;
          let FD = this.raw(DD, "semicolon");
          for (let kD = 0; kD < DD.nodes.length; kD++) {
            let sD = DD.nodes[kD],
              UD = this.raw(sD, "before");
            UD && this.builder(UD), this.stringify(sD, JD !== kD || FD)
          }
        }
        comment(DD) {
          let JD = this.raw(DD, "left", "commentLeft"),
            FD = this.raw(DD, "right", "commentRight");
          this.builder("/*" + JD + DD.text + FD + "*/", DD)
        }
        decl(DD, JD) {
          let FD = this.raw(DD, "between", "colon"),
            kD = DD.prop + FD + this.rawValue(DD, "value");
          DD.important && (kD += DD.raws.important || " !important"), JD && (kD += ";"), this.builder(kD, DD)
        }
        document(DD) {
          this.body(DD)
        }
        raw(JD, FD, kD) {
          let sD;
          if (kD || (kD = FD), FD && (sD = JD.raws[FD], "undefined" !== typeof sD)) return sD;
          let UD = JD.parent;
          if ("before" === kD) {
            if (!UD || "root" === UD.type && UD.first === JD) return "";
            if (UD && "document" === UD.type) return ""
          }
          if (!UD) return DD[kD];
          let xD = JD.root();
          if (xD.rawCache || (xD.rawCache = {}), "undefined" !== typeof xD.rawCache[kD]) return xD.rawCache[kD];
          if ("before" === kD || "after" === kD) return this.beforeAfter(JD, kD);
          {
            let DD = "raw" + ((dD = kD)[0].toUpperCase() + dD.slice(1));
            this[DD] ? sD = this[DD](xD, JD) : xD.walk((DD => {
              if (sD = DD.raws[FD], "undefined" !== typeof sD) return !1
            }))
          }
          var dD;
          return "undefined" === typeof sD && (sD = DD[kD]), xD.rawCache[kD] = sD, sD
        }
        rawBeforeClose(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return JD = DD.raws.after, JD.includes("\n") && (JD = JD.replace(/[^\n]+$/, "")), !1
          })), JD && (JD = JD.replace(/\S/g, "")), JD
        }
        rawBeforeComment(DD, JD) {
          let FD;
          return DD.walkComments((DD => {
            if ("undefined" !== typeof DD.raws.before) return FD = DD.raws.before, FD.includes("\n") && (FD = FD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FD ? FD = this.raw(JD, null, "beforeDecl") : FD && (FD = FD.replace(/\S/g, "")), FD
        }
        rawBeforeDecl(DD, JD) {
          let FD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.before) return FD = DD.raws.before, FD.includes("\n") && (FD = FD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FD ? FD = this.raw(JD, null, "beforeRule") : FD && (FD = FD.replace(/\S/g, "")), FD
        }
        rawBeforeOpen(DD) {
          let JD;
          return DD.walk((DD => {
            if ("decl" !== DD.type && (JD = DD.raws.between, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawBeforeRule(DD) {
          let JD;
          return DD.walk((FD => {
            if (FD.nodes && (FD.parent !== DD || DD.first !== FD) && "undefined" !== typeof FD.raws.before) return JD = FD.raws.before, JD.includes("\n") && (JD = JD.replace(/[^\n]+$/, "")), !1
          })), JD && (JD = JD.replace(/\S/g, "")), JD
        }
        rawColon(DD) {
          let JD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.between) return JD = DD.raws.between.replace(/[^\s:]/g, ""), !1
          })), JD
        }
        rawEmptyBody(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && 0 === DD.nodes.length && (JD = DD.raws.after, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawIndent(DD) {
          if (DD.raws.indent) return DD.raws.indent;
          let JD;
          return DD.walk((FD => {
            let kD = FD.parent;
            if (kD && kD !== DD && kD.parent && kD.parent === DD && "undefined" !== typeof FD.raws.before) {
              let DD = FD.raws.before.split("\n");
              return JD = DD[DD.length - 1], JD = JD.replace(/\S/g, ""), !1
            }
          })), JD
        }
        rawSemicolon(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (JD = DD.raws.semicolon, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawValue(DD, JD) {
          let FD = DD[JD],
            kD = DD.raws[JD];
          return kD && kD.value === FD ? kD.raw : FD
        }
        root(DD) {
          this.body(DD), DD.raws.after && this.builder(DD.raws.after)
        }
        rule(DD) {
          this.block(DD, this.rawValue(DD, "selector")), DD.raws.ownSemicolon && this.builder(DD.raws.ownSemicolon, DD, "end")
        }
        stringify(DD, JD) {
          if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
          this[DD.type](DD, JD)
        }
      }
      return nJ = JD, JD.default = JD, nJ
    }

    function cF() {
      if (cJ) return IJ;
      cJ = 1;
      let DD = IF();

      function JD(JD, FD) {
        new DD(FD).stringify(JD)
      }
      return IJ = JD, JD.default = JD, IJ
    }

    function CF() {
      if (ZJ) return CJ;
      ZJ = 1;
      let {
        isClean: DD,
        my: JD
      } = qF(), FD = SJ(), kD = IF(), sD = cF();

      function UD(DD, JD) {
        let FD = new DD.constructor;
        for (let kD in DD) {
          if (!Object.prototype.hasOwnProperty.call(DD, kD)) continue;
          if ("proxyCache" === kD) continue;
          let sD = DD[kD],
            xD = typeof sD;
          "parent" === kD && "object" === xD ? JD && (FD[kD] = JD) : "source" === kD ? FD[kD] = sD : Array.isArray(sD) ? FD[kD] = sD.map((DD => UD(DD, FD))) : ("object" === xD && null !== sD && (sD = UD(sD)), FD[kD] = sD)
        }
        return FD
      }
      class xD {
        constructor() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[DD] = !1, this[JD] = !0;
          for (let DD in FD)
            if ("nodes" === DD) {
              this.nodes = [];
              for (let JD of FD[DD]) "function" === typeof JD.clone ? this.append(JD.clone()) : this.append(JD)
            } else this[DD] = FD[DD]
        }
        addToError(DD) {
          if (DD.postcssNode = this, DD.stack && this.source && /\n\s{4}at /.test(DD.stack)) {
            let JD = this.source;
            DD.stack = DD.stack.replace(/\n\s{4}at /, `$&${JD.input.from}:${JD.start.line}:${JD.start.column}$&`)
          }
          return DD
        }
        after(DD) {
          return this.parent.insertAfter(this, DD), this
        }
        assign() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JD in DD) this[JD] = DD[JD];
          return this
        }
        before(DD) {
          return this.parent.insertBefore(this, DD), this
        }
        cleanRaws(DD) {
          delete this.raws.before, delete this.raws.after, DD || delete this.raws.between
        }
        clone() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = UD(this);
          for (let FD in DD) JD[FD] = DD[FD];
          return JD
        }
        cloneAfter() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = this.clone(DD);
          return this.parent.insertAfter(this, JD), JD
        }
        cloneBefore() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = this.clone(DD);
          return this.parent.insertBefore(this, JD), JD
        }
        error(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FD,
              start: kD
            } = this.rangeBy(JD);
            return this.source.input.error(DD, {
              column: kD.column,
              line: kD.line
            }, {
              column: FD.column,
              line: FD.line
            }, JD)
          }
          return new FD(DD)
        }
        getProxyProcessor() {
          return {
            get: (DD, JD) => "proxyOf" === JD ? DD : "root" === JD ? () => DD.root().toProxy() : DD[JD],
            set: (DD, JD, FD) => (DD[JD] === FD || (DD[JD] = FD, "prop" !== JD && "value" !== JD && "name" !== JD && "params" !== JD && "important" !== JD && "text" !== JD || DD.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[DD]) {
            this[DD] = !1;
            let JD = this;
            for (; JD = JD.parent;) JD[DD] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD + 1]
        }
        positionBy(DD, JD) {
          let FD = this.source.start;
          if (DD.index) FD = this.positionInside(DD.index, JD);
          else if (DD.word) {
            let kD = (JD = this.toString()).indexOf(DD.word); - 1 !== kD && (FD = this.positionInside(kD, JD))
          }
          return FD
        }
        positionInside(DD, JD) {
          let FD = JD || this.toString(),
            kD = this.source.start.column,
            sD = this.source.start.line;
          for (let UD = 0; UD < DD; UD++) "\n" === FD[UD] ? (kD = 1, sD += 1) : kD += 1;
          return {
            column: kD,
            line: sD
          }
        }
        prev() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD - 1]
        }
        rangeBy(DD) {
          let JD = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FD = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JD.column + 1,
              line: JD.line
            };
          if (DD.word) {
            let kD = this.toString(),
              sD = kD.indexOf(DD.word); - 1 !== sD && (JD = this.positionInside(sD, kD), FD = this.positionInside(sD + DD.word.length, kD))
          } else DD.start ? JD = {
            column: DD.start.column,
            line: DD.start.line
          } : DD.index && (JD = this.positionInside(DD.index)), DD.end ? FD = {
            column: DD.end.column,
            line: DD.end.line
          } : "number" === typeof DD.endIndex ? FD = this.positionInside(DD.endIndex) : DD.index && (FD = this.positionInside(DD.index + 1));
          return (FD.line < JD.line || FD.line === JD.line && FD.column <= JD.column) && (FD = {
            column: JD.column + 1,
            line: JD.line
          }), {
            end: FD,
            start: JD
          }
        }
        raw(DD, JD) {
          return (new kD).raw(this, DD, JD)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kD = this,
              sD = !1;
            for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
            for (let DD of JD) DD === this ? sD = !0 : sD ? (this.parent.insertAfter(kD, DD), kD = DD) : this.parent.insertBefore(kD, DD);
            sD || this.remove()
          }
          return this
        }
        root() {
          let DD = this;
          for (; DD.parent && "document" !== DD.parent.type;) DD = DD.parent;
          return DD
        }
        toJSON(DD, JD) {
          let FD = {},
            kD = null == JD;
          JD = JD || new Map;
          let sD = 0;
          for (let UD in this) {
            if (!Object.prototype.hasOwnProperty.call(this, UD)) continue;
            if ("parent" === UD || "proxyCache" === UD) continue;
            let DD = this[UD];
            if (Array.isArray(DD)) FD[UD] = DD.map((DD => "object" === typeof DD && DD.toJSON ? DD.toJSON(null, JD) : DD));
            else if ("object" === typeof DD && DD.toJSON) FD[UD] = DD.toJSON(null, JD);
            else if ("source" === UD) {
              let kD = JD.get(DD.input);
              null == kD && (kD = sD, JD.set(DD.input, sD), sD++), FD[UD] = {
                end: DD.end,
                inputId: kD,
                start: DD.start
              }
            } else FD[UD] = DD
          }
          return kD && (FD.inputs = [...JD.keys()].map((DD => DD.toJSON()))), FD
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
          DD.stringify && (DD = DD.stringify);
          let JD = "";
          return DD(this, (DD => {
            JD += DD
          })), JD
        }
        warn(DD, JD, FD) {
          let kD = {
            node: this
          };
          for (let sD in FD) kD[sD] = FD[sD];
          return DD.warn(JD, kD)
        }
        get proxyOf() {
          return this
        }
      }
      return CJ = xD, xD.default = xD, CJ
    }

    function ZF() {
      if (bJ) return VJ;
      bJ = 1;
      let DD = CF();
      class JD extends DD {
        constructor(DD) {
          DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
            ...DD,
            value: String(DD.value)
          }), super(DD), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return VJ = JD, JD.default = JD, VJ
    }

    function VF() {
      if (iJ) return TJ;
      iJ = 1;
      return TJ = {
        nanoid: function() {
          let DD = "",
            JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JD--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return DD
        },
        customAlphabet: function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FD = "",
              kD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JD;
            for (; kD--;) FD += DD[Math.random() * DD.length | 0];
            return FD
          }
        }
      }, TJ
    }

    function bF() {
      if (KJ) return mJ;
      KJ = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = GJ, {
        existsSync: FD,
        readFileSync: kD
      } = GJ, {
        dirname: sD,
        join: UD
      } = GJ;
      class xD {
        constructor(DD, JD) {
          if (!1 === JD.map) return;
          this.loadAnnotation(DD), this.inline = this.startWith(this.annotation, "data:");
          let FD = JD.map ? JD.map.prev : void 0,
            kD = this.loadMap(JD.from, FD);
          !this.mapFile && JD.from && (this.mapFile = JD.from), this.mapFile && (this.root = sD(this.mapFile)), kD && (this.text = kD)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new DD(this.text)), this.consumerCache
        }
        decodeInline(DD) {
          if (/^data:application\/json;charset=utf-?8,/.test(DD) || /^data:application\/json,/.test(DD)) return decodeURIComponent(DD.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(DD) || /^data:application\/json;base64,/.test(DD)) return JD = DD.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JD, "base64").toString() : window.atob(JD);
          var JD;
          let FD = DD.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FD)
        }
        getAnnotationURL(DD) {
          return DD.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(DD) {
          return "object" === typeof DD && ("string" === typeof DD.mappings || "string" === typeof DD._mappings || Array.isArray(DD.sections))
        }
        loadAnnotation(DD) {
          let JD = DD.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JD) return;
          let FD = DD.lastIndexOf(JD.pop()),
            kD = DD.indexOf("*/", FD);
          FD > -1 && kD > -1 && (this.annotation = this.getAnnotationURL(DD.substring(FD, kD)))
        }
        loadFile(DD) {
          if (this.root = sD(DD), FD(DD)) return this.mapFile = DD, kD(DD, "utf-8").toString().trim()
        }
        loadMap(FD, kD) {
          if (!1 === kD) return !1;
          if (kD) {
            if ("string" === typeof kD) return kD;
            if ("function" !== typeof kD) {
              if (kD instanceof DD) return JD.fromSourceMap(kD).toString();
              if (kD instanceof JD) return kD.toString();
              if (this.isMap(kD)) return JSON.stringify(kD);
              throw new Error("Unsupported previous source map format: " + kD.toString())
            } {
              let DD = kD(FD);
              if (DD) {
                let JD = this.loadFile(DD);
                if (!JD) throw new Error("Unable to load previous source map: " + DD.toString());
                return JD
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let DD = this.annotation;
              return FD && (DD = UD(sD(FD), DD)), this.loadFile(DD)
            }
          }
        }
        startWith(DD, JD) {
          return !!DD && DD.substr(0, JD.length) === JD
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return mJ = xD, xD.default = xD, mJ
    }

    function TF() {
      if (YJ) return EJ;
      YJ = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = GJ, {
        fileURLToPath: FD,
        pathToFileURL: kD
      } = GJ, {
        isAbsolute: sD,
        resolve: UD
      } = GJ, {
        nanoid: xD
      } = VF(), dD = GJ, uD = SJ(), pD = bF(), zD = Symbol("fromOffsetCache"), jD = Boolean(DD && JD), tD = Boolean(UD && sD);
      class eD {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === DD || "undefined" === typeof DD || "object" === typeof DD && !DD.toString) throw new Error(`PostCSS received ${DD} instead of CSS string`);
          if (this.css = DD.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JD.from && (!tD || /^\w+:\/\//.test(JD.from) || sD(JD.from) ? this.file = JD.from : this.file = UD(JD.from)), tD && jD) {
            let DD = new pD(this.css, JD);
            if (DD.text) {
              this.map = DD;
              let JD = DD.consumer().file;
              !this.file && JD && (this.file = this.mapResolve(JD))
            }
          }
          this.file || (this.id = "<input css " + xD(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(DD, JD, FD) {
          let sD, UD, xD, dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JD && "object" === typeof JD) {
            let DD = JD,
              kD = FD;
            if ("number" === typeof DD.offset) {
              let kD = this.fromOffset(DD.offset);
              JD = kD.line, FD = kD.col
            } else JD = DD.line, FD = DD.column;
            if ("number" === typeof kD.offset) {
              let DD = this.fromOffset(kD.offset);
              UD = DD.line, xD = DD.col
            } else UD = kD.line, xD = kD.column
          } else if (!FD) {
            let DD = this.fromOffset(JD);
            JD = DD.line, FD = DD.col
          }
          let pD = this.origin(JD, FD, UD, xD);
          return sD = pD ? new uD(DD, void 0 === pD.endLine ? pD.line : {
            column: pD.column,
            line: pD.line
          }, void 0 === pD.endLine ? pD.column : {
            column: pD.endColumn,
            line: pD.endLine
          }, pD.source, pD.file, dD.plugin) : new uD(DD, void 0 === UD ? JD : {
            column: FD,
            line: JD
          }, void 0 === UD ? FD : {
            column: xD,
            line: UD
          }, this.css, this.file, dD.plugin), sD.input = {
            column: FD,
            endColumn: xD,
            endLine: UD,
            line: JD,
            source: this.css
          }, this.file && (kD && (sD.input.url = kD(this.file).toString()), sD.input.file = this.file), sD
        }
        fromOffset(DD) {
          let JD, FD;
          if (this[zD]) FD = this[zD];
          else {
            let DD = this.css.split("\n");
            FD = new Array(DD.length);
            let JD = 0;
            for (let kD = 0, sD = DD.length; kD < sD; kD++) FD[kD] = JD, JD += DD[kD].length + 1;
            this[zD] = FD
          }
          JD = FD[FD.length - 1];
          let kD = 0;
          if (DD >= JD) kD = FD.length - 1;
          else {
            let JD, sD = FD.length - 2;
            for (; kD < sD;)
              if (JD = kD + (sD - kD >> 1), DD < FD[JD]) sD = JD - 1;
              else {
                if (!(DD >= FD[JD + 1])) {
                  kD = JD;
                  break
                }
                kD = JD + 1
              }
          }
          return {
            col: DD - FD[kD] + 1,
            line: kD + 1
          }
        }
        mapResolve(DD) {
          return /^\w+:\/\//.test(DD) ? DD : UD(this.map.consumer().sourceRoot || this.map.root || ".", DD)
        }
        origin(DD, JD, UD, xD) {
          if (!this.map) return !1;
          let dD, uD, pD = this.map.consumer(),
            zD = pD.originalPositionFor({
              column: JD,
              line: DD
            });
          if (!zD.source) return !1;
          "number" === typeof UD && (dD = pD.originalPositionFor({
            column: xD,
            line: UD
          })), uD = sD(zD.source) ? kD(zD.source) : new URL(zD.source, this.map.consumer().sourceRoot || kD(this.map.mapFile));
          let jD = {
            column: zD.column,
            endColumn: dD && dD.column,
            endLine: dD && dD.line,
            line: zD.line,
            url: uD.toString()
          };
          if ("file:" === uD.protocol) {
            if (!FD) throw new Error("file: protocol is not available in this PostCSS build");
            jD.file = FD(uD)
          }
          let tD = pD.sourceContentFor(zD.source);
          return tD && (jD.source = tD), jD
        }
        toJSON() {
          let DD = {};
          for (let JD of ["hasBOM", "css", "file", "id"]) null != this[JD] && (DD[JD] = this[JD]);
          return this.map && (DD.map = {
            ...this.map
          }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
        }
        get from() {
          return this.file || this.id
        }
      }
      return EJ = eD, eD.default = eD, dD && dD.registerInput && dD.registerInput(eD), EJ
    }

    function iF() {
      if (NJ) return MJ;
      NJ = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = GJ, {
        dirname: FD,
        relative: kD,
        resolve: sD,
        sep: UD
      } = GJ, {
        pathToFileURL: xD
      } = GJ, dD = TF(), uD = Boolean(DD && JD), pD = Boolean(FD && sD && kD && UD);
      return MJ = class {
        constructor(DD, JD, FD, kD) {
          this.stringify = DD, this.mapOpts = FD.map || {}, this.root = JD, this.opts = FD, this.css = kD, this.originalCSS = kD, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let DD;
          DD = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JD = "\n";
          this.css.includes("\r\n") && (JD = "\r\n"), this.css += JD + "/*# sourceMappingURL=" + DD + " */"
        }
        applyPrevMaps() {
          for (let JD of this.previous()) {
            let kD, sD = this.toUrl(this.path(JD.file)),
              UD = JD.root || FD(JD.file);
            !1 === this.mapOpts.sourcesContent ? (kD = new DD(JD.text), kD.sourcesContent && (kD.sourcesContent = null)) : kD = JD.consumer(), this.map.applySourceMap(kD, sD, this.toUrl(this.path(UD)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let DD;
              for (let JD = this.root.nodes.length - 1; JD >= 0; JD--) DD = this.root.nodes[JD], "comment" === DD.type && 0 === DD.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JD)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), pD && uD && this.isMap()) return this.generateMap();
          {
            let DD = "";
            return this.stringify(this.root, (JD => {
              DD += JD
            })), [DD]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let DD = this.previous()[0].consumer();
            DD.file = this.outputFile(), this.map = JD.fromSourceMap(DD, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JD({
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
          this.css = "", this.map = new JD({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let DD, FD, kD = 1,
            sD = 1,
            UD = "<no source>",
            xD = {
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
          this.stringify(this.root, ((JD, dD, uD) => {
            if (this.css += JD, dD && "end" !== uD && (xD.generated.line = kD, xD.generated.column = sD - 1, dD.source && dD.source.start ? (xD.source = this.sourcePath(dD), xD.original.line = dD.source.start.line, xD.original.column = dD.source.start.column - 1, this.map.addMapping(xD)) : (xD.source = UD, xD.original.line = 1, xD.original.column = 0, this.map.addMapping(xD))), DD = JD.match(/\n/g), DD ? (kD += DD.length, FD = JD.lastIndexOf("\n"), sD = JD.length - FD) : sD += JD.length, dD && "start" !== uD) {
              let DD = dD.parent || {
                raws: {}
              };
              ("decl" === dD.type || "atrule" === dD.type && !dD.nodes) && dD === DD.last && !DD.raws.semicolon || (dD.source && dD.source.end ? (xD.source = this.sourcePath(dD), xD.original.line = dD.source.end.line, xD.original.column = dD.source.end.column - 1, xD.generated.line = kD, xD.generated.column = sD - 2, this.map.addMapping(xD)) : (xD.source = UD, xD.original.line = 1, xD.original.column = 0, xD.generated.line = kD, xD.generated.column = sD - 1, this.map.addMapping(xD)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((DD => DD.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let DD = this.mapOpts.annotation;
          return ("undefined" === typeof DD || !0 === DD) && (!this.previous().length || this.previous().some((DD => DD.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((DD => DD.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(DD) {
          if (this.mapOpts.absolute) return DD;
          if (60 === DD.charCodeAt(0)) return DD;
          if (/^\w+:\/\//.test(DD)) return DD;
          let JD = this.memoizedPaths.get(DD);
          if (JD) return JD;
          let UD = this.opts.to ? FD(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (UD = FD(sD(UD, this.mapOpts.annotation)));
          let xD = kD(UD, DD);
          return this.memoizedPaths.set(DD, xD), xD
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((DD => {
              if (DD.source && DD.source.input.map) {
                let JD = DD.source.input.map;
                this.previousMaps.includes(JD) || this.previousMaps.push(JD)
              }
            }));
            else {
              let DD = new dD(this.originalCSS, this.opts);
              DD.map && this.previousMaps.push(DD.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let DD = {};
          if (this.root) this.root.walk((JD => {
            if (JD.source) {
              let FD = JD.source.input.from;
              if (FD && !DD[FD]) {
                DD[FD] = !0;
                let kD = this.usesFileUrls ? this.toFileUrl(FD) : this.toUrl(this.path(FD));
                this.map.setSourceContent(kD, JD.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let DD = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(DD, this.css)
          }
        }
        sourcePath(DD) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(DD.source.input.from) : this.toUrl(this.path(DD.source.input.from))
        }
        toBase64(DD) {
          return Buffer ? Buffer.from(DD).toString("base64") : window.btoa(unescape(encodeURIComponent(DD)))
        }
        toFileUrl(DD) {
          let JD = this.memoizedFileURLs.get(DD);
          if (JD) return JD;
          if (xD) {
            let JD = xD(DD).toString();
            return this.memoizedFileURLs.set(DD, JD), JD
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(DD) {
          let JD = this.memoizedURLs.get(DD);
          if (JD) return JD;
          "\\" === UD && (DD = DD.replace(/\\/g, "/"));
          let FD = encodeURI(DD).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(DD, FD), FD
        }
      }
    }

    function mF() {
      if (RJ) return aJ;
      RJ = 1;
      let DD = CF();
      class JD extends DD {
        constructor(DD) {
          super(DD), this.type = "comment"
        }
      }
      return aJ = JD, JD.default = JD, aJ
    }

    function KF() {
      if (oJ) return HJ;
      oJ = 1;
      let DD, JD, FD, kD, {
          isClean: sD,
          my: UD
        } = qF(),
        xD = ZF(),
        dD = mF(),
        uD = CF();

      function pD(DD) {
        return DD.map((DD => (DD.nodes && (DD.nodes = pD(DD.nodes)), delete DD.source, DD)))
      }

      function zD(DD) {
        if (DD[sD] = !1, DD.proxyOf.nodes)
          for (let JD of DD.proxyOf.nodes) zD(JD)
      }
      class jD extends uD {
        append() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          for (let kD of JD) {
            let DD = this.normalize(kD, this.last);
            for (let JD of DD) this.proxyOf.nodes.push(JD)
          }
          return this.markDirty(), this
        }
        cleanRaws(DD) {
          if (super.cleanRaws(DD), this.nodes)
            for (let JD of this.nodes) JD.cleanRaws(DD)
        }
        each(DD) {
          if (!this.proxyOf.nodes) return;
          let JD, FD, kD = this.getIterator();
          for (; this.indexes[kD] < this.proxyOf.nodes.length && (JD = this.indexes[kD], FD = DD(this.proxyOf.nodes[JD], JD), !1 !== FD);) this.indexes[kD] += 1;
          return delete this.indexes[kD], FD
        }
        every(DD) {
          return this.nodes.every(DD)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let DD = this.lastEach;
          return this.indexes[DD] = 0, DD
        }
        getProxyProcessor() {
          return {
            get: (DD, JD) => "proxyOf" === JD ? DD : DD[JD] ? "each" === JD || "string" === typeof JD && JD.startsWith("walk") ? function() {
              for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
              return DD[JD](...kD.map((DD => "function" === typeof DD ? (JD, FD) => DD(JD.toProxy(), FD) : DD)))
            } : "every" === JD || "some" === JD ? FD => DD[JD]((function(DD) {
              for (var JD = arguments.length, kD = new Array(JD > 1 ? JD - 1 : 0), sD = 1; sD < JD; sD++) kD[sD - 1] = arguments[sD];
              return FD(DD.toProxy(), ...kD)
            })) : "root" === JD ? () => DD.root().toProxy() : "nodes" === JD ? DD.nodes.map((DD => DD.toProxy())) : "first" === JD || "last" === JD ? DD[JD].toProxy() : DD[JD] : DD[JD],
            set: (DD, JD, FD) => (DD[JD] === FD || (DD[JD] = FD, "name" !== JD && "params" !== JD && "selector" !== JD || DD.markDirty()), !0)
          }
        }
        index(DD) {
          return "number" === typeof DD ? DD : (DD.proxyOf && (DD = DD.proxyOf), this.proxyOf.nodes.indexOf(DD))
        }
        insertAfter(DD, JD) {
          let FD, kD = this.index(DD),
            sD = this.normalize(JD, this.proxyOf.nodes[kD]).reverse();
          kD = this.index(DD);
          for (let UD of sD) this.proxyOf.nodes.splice(kD + 1, 0, UD);
          for (let UD in this.indexes) FD = this.indexes[UD], kD < FD && (this.indexes[UD] = FD + sD.length);
          return this.markDirty(), this
        }
        insertBefore(DD, JD) {
          let FD, kD = this.index(DD),
            sD = 0 === kD && "prepend",
            UD = this.normalize(JD, this.proxyOf.nodes[kD], sD).reverse();
          kD = this.index(DD);
          for (let xD of UD) this.proxyOf.nodes.splice(kD, 0, xD);
          for (let xD in this.indexes) FD = this.indexes[xD], kD <= FD && (this.indexes[xD] = FD + UD.length);
          return this.markDirty(), this
        }
        normalize(kD, uD) {
          if ("string" === typeof kD) kD = pD(DD(kD).nodes);
          else if ("undefined" === typeof kD) kD = [];
          else if (Array.isArray(kD)) {
            kD = kD.slice(0);
            for (let DD of kD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if ("root" === kD.type && "document" !== this.type) {
            kD = kD.nodes.slice(0);
            for (let DD of kD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if (kD.type) kD = [kD];
          else if (kD.prop) {
            if ("undefined" === typeof kD.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kD.value && (kD.value = String(kD.value)), kD = [new xD(kD)]
          } else if (kD.selector) kD = [new JD(kD)];
          else if (kD.name) kD = [new FD(kD)];
          else {
            if (!kD.text) throw new Error("Unknown node type in node creation");
            kD = [new dD(kD)]
          }
          return kD.map((DD => (DD[UD] || jD.rebuild(DD), (DD = DD.proxyOf).parent && DD.parent.removeChild(DD), DD[sD] && zD(DD), "undefined" === typeof DD.raws.before && uD && "undefined" !== typeof uD.raws.before && (DD.raws.before = uD.raws.before.replace(/\S/g, "")), DD.parent = this.proxyOf, DD)))
        }
        prepend() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          JD = JD.reverse();
          for (let kD of JD) {
            let DD = this.normalize(kD, this.first, "prepend").reverse();
            for (let JD of DD) this.proxyOf.nodes.unshift(JD);
            for (let JD in this.indexes) this.indexes[JD] = this.indexes[JD] + DD.length
          }
          return this.markDirty(), this
        }
        push(DD) {
          return DD.parent = this, this.proxyOf.nodes.push(DD), this
        }
        removeAll() {
          for (let DD of this.proxyOf.nodes) DD.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(DD) {
          let JD;
          DD = this.index(DD), this.proxyOf.nodes[DD].parent = void 0, this.proxyOf.nodes.splice(DD, 1);
          for (let FD in this.indexes) JD = this.indexes[FD], JD >= DD && (this.indexes[FD] = JD - 1);
          return this.markDirty(), this
        }
        replaceValues(DD, JD, FD) {
          return FD || (FD = JD, JD = {}), this.walkDecls((kD => {
            JD.props && !JD.props.includes(kD.prop) || JD.fast && !kD.value.includes(JD.fast) || (kD.value = kD.value.replace(DD, FD))
          })), this.markDirty(), this
        }
        some(DD) {
          return this.nodes.some(DD)
        }
        walk(DD) {
          return this.each(((JD, FD) => {
            let kD;
            try {
              kD = DD(JD, FD)
            } catch (sD) {
              throw JD.addToError(sD)
            }
            return !1 !== kD && JD.walk && (kD = JD.walk(DD)), kD
          }))
        }
        walkAtRules(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("atrule" === FD.type && DD.test(FD.name)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("atrule" === FD.type && FD.name === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("atrule" === DD.type) return JD(DD, FD)
          })))
        }
        walkComments(DD) {
          return this.walk(((JD, FD) => {
            if ("comment" === JD.type) return DD(JD, FD)
          }))
        }
        walkDecls(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("decl" === FD.type && DD.test(FD.prop)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("decl" === FD.type && FD.prop === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("decl" === DD.type) return JD(DD, FD)
          })))
        }
        walkRules(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("rule" === FD.type && DD.test(FD.selector)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("rule" === FD.type && FD.selector === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("rule" === DD.type) return JD(DD, FD)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return jD.registerParse = JD => {
        DD = JD
      }, jD.registerRule = DD => {
        JD = DD
      }, jD.registerAtRule = DD => {
        FD = DD
      }, jD.registerRoot = DD => {
        kD = DD
      }, HJ = jD, jD.default = jD, jD.rebuild = DD => {
        "atrule" === DD.type ? Object.setPrototypeOf(DD, FD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, JD.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, xD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, dD.prototype) : "root" === DD.type && Object.setPrototypeOf(DD, kD.prototype), DD[UD] = !0, DD.nodes && DD.nodes.forEach((DD => {
          jD.rebuild(DD)
        }))
      }, HJ
    }

    function EF() {
      if (vJ) return gJ;
      vJ = 1;
      let DD, JD, FD = KF();
      class kD extends FD {
        constructor(DD) {
          super({
            type: "document",
            ...DD
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new JD, this, FD).stringify()
        }
      }
      return kD.registerLazyResult = JD => {
        DD = JD
      }, kD.registerProcessor = DD => {
        JD = DD
      }, gJ = kD, kD.default = kD, gJ
    }

    function YF() {
      if (lJ) return PJ;
      lJ = 1;
      let DD = {};
      return PJ = function(JD) {
        DD[JD] || (DD[JD] = !0, "undefined" !== typeof console && console.warn && console.warn(JD))
      }
    }

    function MF() {
      if (QJ) return OJ;
      QJ = 1;
      class DD {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = DD, JD.node && JD.node.source) {
            let DD = JD.node.rangeBy(JD);
            this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
          }
          for (let FD in JD) this[FD] = JD[FD]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return OJ = DD, DD.default = DD, OJ
    }

    function NF() {
      if (wJ) return XJ;
      wJ = 1;
      let DD = MF();
      class JD {
        constructor(DD, JD, FD) {
          this.processor = DD, this.messages = [], this.root = JD, this.opts = FD, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JD) {
          let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FD.plugin = this.lastPlugin.postcssPlugin);
          let kD = new DD(JD, FD);
          return this.messages.push(kD), kD
        }
        warnings() {
          return this.messages.filter((DD => "warning" === DD.type))
        }
        get content() {
          return this.css
        }
      }
      return XJ = JD, JD.default = JD, XJ
    }

    function aF() {
      if (JF) return DF;
      JF = 1;
      let DD = KF();
      class JD extends DD {
        constructor(DD) {
          super(DD), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return DF = JD, JD.default = JD, DD.registerAtRule(JD), DF
    }

    function RF() {
      if (kF) return FF;
      kF = 1;
      let DD, JD, FD = KF();
      class kD extends FD {
        constructor(DD) {
          super(DD), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(DD, JD, FD) {
          let kD = super.normalize(DD);
          if (JD)
            if ("prepend" === FD) this.nodes.length > 1 ? JD.raws.before = this.nodes[1].raws.before : delete JD.raws.before;
            else if (this.first !== JD)
            for (let sD of kD) sD.raws.before = JD.raws.before;
          return kD
        }
        removeChild(DD, JD) {
          let FD = this.index(DD);
          return !JD && 0 === FD && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FD].raws.before), super.removeChild(DD)
        }
        toResult() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new JD, this, FD).stringify()
        }
      }
      return kD.registerLazyResult = JD => {
        DD = JD
      }, kD.registerProcessor = DD => {
        JD = DD
      }, FF = kD, kD.default = kD, FD.registerRoot(kD), FF
    }

    function HF() {
      if (UF) return sF;
      UF = 1;
      let DD = {
        comma: JD => DD.split(JD, [","], !0),
        space: JD => DD.split(JD, [" ", "\n", "\t"]),
        split(DD, JD, FD) {
          let kD = [],
            sD = "",
            UD = !1,
            xD = 0,
            dD = !1,
            uD = "",
            pD = !1;
          for (let zD of DD) pD ? pD = !1 : "\\" === zD ? pD = !0 : dD ? zD === uD && (dD = !1) : '"' === zD || "'" === zD ? (dD = !0, uD = zD) : "(" === zD ? xD += 1 : ")" === zD ? xD > 0 && (xD -= 1) : 0 === xD && JD.includes(zD) && (UD = !0), UD ? ("" !== sD && kD.push(sD.trim()), sD = "", UD = !1) : sD += zD;
          return (FD || "" !== sD) && kD.push(sD.trim()), kD
        }
      };
      return sF = DD, DD.default = DD, sF
    }

    function oF() {
      if (dF) return xF;
      dF = 1;
      let DD = KF(),
        JD = HF();
      class FD extends DD {
        constructor(DD) {
          super(DD), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JD.comma(this.selector)
        }
        set selectors(DD) {
          let JD = this.selector ? this.selector.match(/,\s*/) : null,
            FD = JD ? JD[0] : "," + this.raw("between", "beforeOpen");
          this.selector = DD.join(FD)
        }
      }
      return xF = FD, FD.default = FD, DD.registerRule(FD), xF
    }

    function gF() {
      if (pF) return uF;
      pF = 1;
      let DD = ZF(),
        JD = function() {
          if (AJ) return WJ;
          AJ = 1;
          const DD = "'".charCodeAt(0),
            JD = '"'.charCodeAt(0),
            FD = "\\".charCodeAt(0),
            kD = "/".charCodeAt(0),
            sD = "\n".charCodeAt(0),
            UD = " ".charCodeAt(0),
            xD = "\f".charCodeAt(0),
            dD = "\t".charCodeAt(0),
            uD = "\r".charCodeAt(0),
            pD = "[".charCodeAt(0),
            zD = "]".charCodeAt(0),
            jD = "(".charCodeAt(0),
            tD = ")".charCodeAt(0),
            eD = "{".charCodeAt(0),
            yD = "}".charCodeAt(0),
            hD = ";".charCodeAt(0),
            rD = "*".charCodeAt(0),
            GD = ":".charCodeAt(0),
            BD = "@".charCodeAt(0),
            LD = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            SD = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            fD = /.[\r\n"'(/\\]/,
            nD = /[\da-f]/i;
          return WJ = function(qD) {
            let ID, cD, CD, ZD, VD, bD, TD, iD, mD, KD, ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              YD = qD.css.valueOf(),
              MD = ED.ignoreErrors,
              ND = YD.length,
              aD = 0,
              RD = [],
              HD = [];

            function oD(DD) {
              throw qD.error("Unclosed " + DD, aD)
            }
            return {
              back: function(DD) {
                HD.push(DD)
              },
              endOfFile: function() {
                return 0 === HD.length && aD >= ND
              },
              nextToken: function(qD) {
                if (HD.length) return HD.pop();
                if (aD >= ND) return;
                let ED = !!qD && qD.ignoreUnclosed;
                switch (ID = YD.charCodeAt(aD), ID) {
                  case sD:
                  case UD:
                  case dD:
                  case uD:
                  case xD:
                    cD = aD;
                    do {
                      cD += 1, ID = YD.charCodeAt(cD)
                    } while (ID === UD || ID === sD || ID === dD || ID === uD || ID === xD);
                    KD = ["space", YD.slice(aD, cD)], aD = cD - 1;
                    break;
                  case pD:
                  case zD:
                  case eD:
                  case yD:
                  case GD:
                  case hD:
                  case tD: {
                    let DD = String.fromCharCode(ID);
                    KD = [DD, DD, aD];
                    break
                  }
                  case jD:
                    if (iD = RD.length ? RD.pop()[1] : "", mD = YD.charCodeAt(aD + 1), "url" === iD && mD !== DD && mD !== JD && mD !== UD && mD !== sD && mD !== dD && mD !== xD && mD !== uD) {
                      cD = aD;
                      do {
                        if (bD = !1, cD = YD.indexOf(")", cD + 1), -1 === cD) {
                          if (MD || ED) {
                            cD = aD;
                            break
                          }
                          oD("bracket")
                        }
                        for (TD = cD; YD.charCodeAt(TD - 1) === FD;) TD -= 1, bD = !bD
                      } while (bD);
                      KD = ["brackets", YD.slice(aD, cD + 1), aD, cD], aD = cD
                    } else cD = YD.indexOf(")", aD + 1), ZD = YD.slice(aD, cD + 1), -1 === cD || fD.test(ZD) ? KD = ["(", "(", aD] : (KD = ["brackets", ZD, aD, cD], aD = cD);
                    break;
                  case DD:
                  case JD:
                    CD = ID === DD ? "'" : '"', cD = aD;
                    do {
                      if (bD = !1, cD = YD.indexOf(CD, cD + 1), -1 === cD) {
                        if (MD || ED) {
                          cD = aD + 1;
                          break
                        }
                        oD("string")
                      }
                      for (TD = cD; YD.charCodeAt(TD - 1) === FD;) TD -= 1, bD = !bD
                    } while (bD);
                    KD = ["string", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  case BD:
                    LD.lastIndex = aD + 1, LD.test(YD), cD = 0 === LD.lastIndex ? YD.length - 1 : LD.lastIndex - 2, KD = ["at-word", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  case FD:
                    for (cD = aD, VD = !0; YD.charCodeAt(cD + 1) === FD;) cD += 1, VD = !VD;
                    if (ID = YD.charCodeAt(cD + 1), VD && ID !== kD && ID !== UD && ID !== sD && ID !== dD && ID !== uD && ID !== xD && (cD += 1, nD.test(YD.charAt(cD)))) {
                      for (; nD.test(YD.charAt(cD + 1));) cD += 1;
                      YD.charCodeAt(cD + 1) === UD && (cD += 1)
                    }
                    KD = ["word", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  default:
                    ID === kD && YD.charCodeAt(aD + 1) === rD ? (cD = YD.indexOf("*/", aD + 2) + 1, 0 === cD && (MD || ED ? cD = YD.length : oD("comment")), KD = ["comment", YD.slice(aD, cD + 1), aD, cD], aD = cD) : (SD.lastIndex = aD + 1, SD.test(YD), cD = 0 === SD.lastIndex ? YD.length - 1 : SD.lastIndex - 2, KD = ["word", YD.slice(aD, cD + 1), aD, cD], RD.push(KD), aD = cD)
                }
                return aD++, KD
              },
              position: function() {
                return aD
              }
            }
          }, WJ
        }(),
        FD = mF(),
        kD = aF(),
        sD = RF(),
        UD = oF();
      const xD = {
        empty: !0,
        space: !0
      };
      return uF = class {
        constructor(DD) {
          this.input = DD, this.root = new sD, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: DD,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(DD) {
          let JD, FD, sD, UD = new kD;
          UD.name = DD[1].slice(1), "" === UD.name && this.unnamedAtrule(UD, DD), this.init(UD, DD[2]);
          let xD = !1,
            dD = !1,
            uD = [],
            pD = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JD = (DD = this.tokenizer.nextToken())[0], "(" === JD || "[" === JD ? pD.push("(" === JD ? ")" : "]") : "{" === JD && pD.length > 0 ? pD.push("}") : JD === pD[pD.length - 1] && pD.pop(), 0 === pD.length) {
              if (";" === JD) {
                UD.source.end = this.PB(DD[2]), UD.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JD) {
                dD = !0;
                break
              }
              if ("}" === JD) {
                if (uD.length > 0) {
                  for (sD = uD.length - 1, FD = uD[sD]; FD && "space" === FD[0];) FD = uD[--sD];
                  FD && (UD.source.end = this.PB(FD[3] || FD[2]), UD.source.end.offset++)
                }
                this.end(DD);
                break
              }
              uD.push(DD)
            } else uD.push(DD);
            if (this.tokenizer.endOfFile()) {
              xD = !0;
              break
            }
          }
          UD.raws.between = this.spacesAndCommentsFromEnd(uD), uD.length ? (UD.raws.afterName = this.spacesAndCommentsFromStart(uD), this.raw(UD, "params", uD), xD && (DD = uD[uD.length - 1], UD.source.end = this.PB(DD[3] || DD[2]), UD.source.end.offset++, this.spaces = UD.raws.between, UD.raws.between = "")) : (UD.raws.afterName = "", UD.params = ""), dD && (UD.nodes = [], this.current = UD)
        }
        checkMissedSemicolon(DD) {
          let JD = this.colon(DD);
          if (!1 === JD) return;
          let FD, kD = 0;
          for (let sD = JD - 1; sD >= 0 && (FD = DD[sD], "space" === FD[0] || (kD += 1, 2 !== kD)); sD--);
          throw this.input.error("Missed semicolon", "word" === FD[0] ? FD[3] + 1 : FD[2])
        }
        colon(DD) {
          let JD, FD, kD, sD = 0;
          for (let [UD, xD] of DD.entries()) {
            if (JD = xD, FD = JD[0], "(" === FD && (sD += 1), ")" === FD && (sD -= 1), 0 === sD && ":" === FD) {
              if (kD) {
                if ("word" === kD[0] && "progid" === kD[1]) continue;
                return UD
              }
              this.doubleColon(JD)
            }
            kD = JD
          }
          return !1
        }
        comment(DD) {
          let JD = new FD;
          this.init(JD, DD[2]), JD.source.end = this.PB(DD[3] || DD[2]), JD.source.end.offset++;
          let kD = DD[1].slice(2, -2);
          if (/^\s*$/.test(kD)) JD.text = "", JD.raws.left = kD, JD.raws.right = "";
          else {
            let DD = kD.match(/^(\s*)([^]*\S)(\s*)$/);
            JD.text = DD[2], JD.raws.left = DD[1], JD.raws.right = DD[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JD(this.input)
        }
        decl(JD, FD) {
          let kD = new DD;
          this.init(kD, JD[0][2]);
          let sD, UD = JD[JD.length - 1];
          for (";" === UD[0] && (this.semicolon = !0, JD.pop()), kD.source.end = this.PB(UD[3] || UD[2] || function(DD) {
              for (let JD = DD.length - 1; JD >= 0; JD--) {
                let FD = DD[JD],
                  kD = FD[3] || FD[2];
                if (kD) return kD
              }
            }(JD)), kD.source.end.offset++;
            "word" !== JD[0][0];) 1 === JD.length && this.unknownWord(JD), kD.raws.before += JD.shift()[1];
          for (kD.source.start = this.PB(JD[0][2]), kD.prop = ""; JD.length;) {
            let DD = JD[0][0];
            if (":" === DD || "space" === DD || "comment" === DD) break;
            kD.prop += JD.shift()[1]
          }
          for (kD.raws.between = ""; JD.length;) {
            if (sD = JD.shift(), ":" === sD[0]) {
              kD.raws.between += sD[1];
              break
            }
            "word" === sD[0] && /\w/.test(sD[1]) && this.unknownWord([sD]), kD.raws.between += sD[1]
          }
          "_" !== kD.prop[0] && "*" !== kD.prop[0] || (kD.raws.before += kD.prop[0], kD.prop = kD.prop.slice(1));
          let xD, dD = [];
          for (; JD.length && (xD = JD[0][0], "space" === xD || "comment" === xD);) dD.push(JD.shift());
          this.precheckMissedSemicolon(JD);
          for (let DD = JD.length - 1; DD >= 0; DD--) {
            if (sD = JD[DD], "!important" === sD[1].toLowerCase()) {
              kD.important = !0;
              let FD = this.stringFrom(JD, DD);
              FD = this.spacesFromEnd(JD) + FD, " !important" !== FD && (kD.raws.important = FD);
              break
            }
            if ("important" === sD[1].toLowerCase()) {
              let FD = JD.slice(0),
                sD = "";
              for (let JD = DD; JD > 0; JD--) {
                let DD = FD[JD][0];
                if (0 === sD.trim().indexOf("!") && "space" !== DD) break;
                sD = FD.pop()[1] + sD
              }
              0 === sD.trim().indexOf("!") && (kD.important = !0, kD.raws.important = sD, JD = FD)
            }
            if ("space" !== sD[0] && "comment" !== sD[0]) break
          }
          JD.some((DD => "space" !== DD[0] && "comment" !== DD[0])) && (kD.raws.between += dD.map((DD => DD[1])).join(""), dD = []), this.raw(kD, "value", dD.concat(JD), FD), kD.value.includes(":") && !FD && this.checkMissedSemicolon(JD)
        }
        doubleColon(DD) {
          throw this.input.error("Double colon", {
            offset: DD[2]
          }, {
            offset: DD[2] + DD[1].length
          })
        }
        emptyRule(DD) {
          let JD = new UD;
          this.init(JD, DD[2]), JD.selector = "", JD.raws.between = "", this.current = JD
        }
        end(DD) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PB(DD[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(DD)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PB(this.tokenizer.position())
        }
        freeSemicolon(DD) {
          if (this.spaces += DD[1], this.current.nodes) {
            let DD = this.current.nodes[this.current.nodes.length - 1];
            DD && "rule" === DD.type && !DD.raws.ownSemicolon && (DD.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PB(DD) {
          let JD = this.input.fromOffset(DD);
          return {
            column: JD.col,
            line: JD.line,
            offset: DD
          }
        }
        init(DD, JD) {
          this.current.push(DD), DD.source = {
            input: this.input,
            start: this.PB(JD)
          }, DD.raws.before = this.spaces, this.spaces = "", "comment" !== DD.type && (this.semicolon = !1)
        }
        other(DD) {
          let JD = !1,
            FD = null,
            kD = !1,
            sD = null,
            UD = [],
            xD = DD[1].startsWith("--"),
            dD = [],
            uD = DD;
          for (; uD;) {
            if (FD = uD[0], dD.push(uD), "(" === FD || "[" === FD) sD || (sD = uD), UD.push("(" === FD ? ")" : "]");
            else if (xD && kD && "{" === FD) sD || (sD = uD), UD.push("}");
            else if (0 === UD.length) {
              if (";" === FD) {
                if (kD) return void this.decl(dD, xD);
                break
              }
              if ("{" === FD) return void this.rule(dD);
              if ("}" === FD) {
                this.tokenizer.back(dD.pop()), JD = !0;
                break
              }
              ":" === FD && (kD = !0)
            } else FD === UD[UD.length - 1] && (UD.pop(), 0 === UD.length && (sD = null));
            uD = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JD = !0), UD.length > 0 && this.unclosedBracket(sD), JD && kD) {
            if (!xD)
              for (; dD.length && (uD = dD[dD.length - 1][0], "space" === uD || "comment" === uD);) this.tokenizer.back(dD.pop());
            this.decl(dD, xD)
          } else this.unknownWord(dD)
        }
        parse() {
          let DD;
          for (; !this.tokenizer.endOfFile();) switch (DD = this.tokenizer.nextToken(), DD[0]) {
            case "space":
              this.spaces += DD[1];
              break;
            case ";":
              this.freeSemicolon(DD);
              break;
            case "}":
              this.end(DD);
              break;
            case "comment":
              this.comment(DD);
              break;
            case "at-word":
              this.atrule(DD);
              break;
            case "{":
              this.emptyRule(DD);
              break;
            default:
              this.other(DD)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(DD, JD, FD, kD) {
          let sD, UD, dD, uD, pD = FD.length,
            zD = "",
            jD = !0;
          for (let tD = 0; tD < pD; tD += 1) sD = FD[tD], UD = sD[0], "space" !== UD || tD !== pD - 1 || kD ? "comment" === UD ? (uD = FD[tD - 1] ? FD[tD - 1][0] : "empty", dD = FD[tD + 1] ? FD[tD + 1][0] : "empty", xD[uD] || xD[dD] || "," === zD.slice(-1) ? jD = !1 : zD += sD[1]) : zD += sD[1] : jD = !1;
          if (!jD) {
            let kD = FD.reduce(((DD, JD) => DD + JD[1]), "");
            DD.raws[JD] = {
              raw: kD,
              value: zD
            }
          }
          DD[JD] = zD
        }
        rule(DD) {
          DD.pop();
          let JD = new UD;
          this.init(JD, DD[0][2]), JD.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(JD, "selector", DD), this.current = JD
        }
        spacesAndCommentsFromEnd(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[DD.length - 1][0], "space" === JD || "comment" === JD);) FD = DD.pop()[1] + FD;
          return FD
        }
        spacesAndCommentsFromStart(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[0][0], "space" === JD || "comment" === JD);) FD += DD.shift()[1];
          return FD
        }
        spacesFromEnd(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[DD.length - 1][0], "space" === JD);) FD = DD.pop()[1] + FD;
          return FD
        }
        stringFrom(DD, JD) {
          let FD = "";
          for (let kD = JD; kD < DD.length; kD++) FD += DD[kD][1];
          return DD.splice(JD, DD.length - JD), FD
        }
        unclosedBlock() {
          let DD = this.current.source.start;
          throw this.input.error("Unclosed block", DD.line, DD.column)
        }
        unclosedBracket(DD) {
          throw this.input.error("Unclosed bracket", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unexpectedClose(DD) {
          throw this.input.error("Unexpected }", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unknownWord(DD) {
          throw this.input.error("Unknown word", {
            offset: DD[0][2]
          }, {
            offset: DD[0][2] + DD[0][1].length
          })
        }
        unnamedAtrule(DD, JD) {
          throw this.input.error("At-rule without name", {
            offset: JD[2]
          }, {
            offset: JD[2] + JD[1].length
          })
        }
      }
    }

    function vF() {
      if (jF) return zF;
      jF = 1;
      let DD = KF(),
        JD = gF(),
        FD = TF();

      function kD(DD, kD) {
        let sD = new FD(DD, kD),
          UD = new JD(sD);
        try {
          UD.parse()
        } catch (xD) {
          throw xD
        }
        return UD.root
      }
      return zF = kD, kD.default = kD, DD.registerParse(kD), zF
    }

    function PF() {
      if (eF) return tF;
      eF = 1;
      let {
        isClean: DD,
        my: JD
      } = qF(), FD = iF(), kD = cF(), sD = KF(), UD = EF(), xD = (YF(), NF()), dD = vF(), uD = RF();
      const pD = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        zD = {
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
        jD = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function tD(DD) {
        return "object" === typeof DD && "function" === typeof DD.then
      }

      function eD(DD) {
        let JD = !1,
          FD = pD[DD.type];
        return "decl" === DD.type ? JD = DD.prop.toLowerCase() : "atrule" === DD.type && (JD = DD.name.toLowerCase()), JD && DD.append ? [FD, FD + "-" + JD, 0, FD + "Exit", FD + "Exit-" + JD] : JD ? [FD, FD + "-" + JD, FD + "Exit", FD + "Exit-" + JD] : DD.append ? [FD, 0, FD + "Exit"] : [FD, FD + "Exit"]
      }

      function yD(DD) {
        let JD;
        return JD = "document" === DD.type ? ["Document", 0, "DocumentExit"] : "root" === DD.type ? ["Root", 0, "RootExit"] : eD(DD), {
          eventIndex: 0,
          events: JD,
          iterator: 0,
          node: DD,
          visitorIndex: 0,
          visitors: []
        }
      }

      function hD(JD) {
        return JD[DD] = !1, JD.nodes && JD.nodes.forEach((DD => hD(DD))), JD
      }
      let rD = {};
      class GD {
        constructor(DD, FD, kD) {
          let UD;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FD || null === FD || "root" !== FD.type && "document" !== FD.type)
            if (FD instanceof GD || FD instanceof xD) UD = hD(FD.root), FD.map && ("undefined" === typeof kD.map && (kD.map = {}), kD.map.inline || (kD.map.inline = !1), kD.map.prev = FD.map);
            else {
              let DD = dD;
              kD.syntax && (DD = kD.syntax.parse), kD.parser && (DD = kD.parser), DD.parse && (DD = DD.parse);
              try {
                UD = DD(FD, kD)
              } catch (uD) {
                this.processed = !0, this.error = uD
              }
              UD && !UD[JD] && sD.rebuild(UD)
            }
          else UD = hD(FD);
          this.result = new xD(DD, UD, kD), this.helpers = {
            ...rD,
            postcss: rD,
            result: this.result
          }, this.plugins = this.processor.plugins.map((DD => "object" === typeof DD && DD.prepare ? {
            ...DD,
            ...DD.prepare(this.result)
          } : DD))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (DD) {
          return this.async().catch(DD)
        } finally(DD) {
          return this.async().then(DD, DD)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(DD, JD) {
          let FD = this.result.lastPlugin;
          try {
            JD && JD.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? FD.postcssVersion : (DD.plugin = FD.postcssPlugin, DD.setMessage())
          } catch (kD) {
            console && console.error && console.error(kD)
          }
          return DD
        }
        prepareVisitors() {
          this.listeners = {};
          let DD = (DD, JD, FD) => {
            this.listeners[JD] || (this.listeners[JD] = []), this.listeners[JD].push([DD, FD])
          };
          for (let JD of this.plugins)
            if ("object" === typeof JD)
              for (let FD in JD) {
                if (!zD[FD] && /^[A-Z]/.test(FD)) throw new Error(`Unknown event ${FD} in ${JD.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!jD[FD])
                  if ("object" === typeof JD[FD])
                    for (let kD in JD[FD]) DD(JD, "*" === kD ? FD : FD + "-" + kD.toLowerCase(), JD[FD][kD]);
                  else "function" === typeof JD[FD] && DD(JD, FD, JD[FD])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let DD = 0; DD < this.plugins.length; DD++) {
            let FD = this.plugins[DD],
              kD = this.runOnRoot(FD);
            if (tD(kD)) try {
              await kD
            } catch (JD) {
              throw this.handleError(JD)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JD = this.result.root;
            for (; !JD[DD];) {
              JD[DD] = !0;
              let kD = [yD(JD)];
              for (; kD.length > 0;) {
                let DD = this.visitTick(kD);
                if (tD(DD)) try {
                  await DD
                } catch (FD) {
                  let DD = kD[kD.length - 1].node;
                  throw this.handleError(FD, DD)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [DD, kD] of this.listeners.OnceExit) {
                this.result.lastPlugin = DD;
                try {
                  if ("document" === JD.type) {
                    let DD = JD.nodes.map((DD => kD(DD, this.helpers)));
                    await Promise.all(DD)
                  } else await kD(JD, this.helpers)
                } catch (FD) {
                  throw this.handleError(FD)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(DD) {
          this.result.lastPlugin = DD;
          try {
            if ("object" === typeof DD && DD.Once) {
              if ("document" === this.result.root.type) {
                let JD = this.result.root.nodes.map((JD => DD.Once(JD, this.helpers)));
                return tD(JD[0]) ? Promise.all(JD) : JD
              }
              return DD.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof DD) return DD(this.result.root, this.result)
          } catch (JD) {
            throw this.handleError(JD)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let DD = this.result.opts,
            JD = kD;
          DD.syntax && (JD = DD.syntax.stringify), DD.stringifier && (JD = DD.stringifier), JD.stringify && (JD = JD.stringify);
          let sD = new FD(JD, this.result.root, this.result.opts).generate();
          return this.result.css = sD[0], this.result.map = sD[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let DD of this.plugins) {
            if (tD(this.runOnRoot(DD))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JD = this.result.root;
            for (; !JD[DD];) JD[DD] = !0, this.walkSync(JD);
            if (this.listeners.OnceExit)
              if ("document" === JD.type)
                for (let DD of JD.nodes) this.visitSync(this.listeners.OnceExit, DD);
              else this.visitSync(this.listeners.OnceExit, JD)
          }
          return this.result
        }
        then(DD, JD) {
          return this.async().then(DD, JD)
        }
        toString() {
          return this.css
        }
        visitSync(DD, JD) {
          for (let [kD, sD] of DD) {
            let DD;
            this.result.lastPlugin = kD;
            try {
              DD = sD(JD, this.helpers)
            } catch (FD) {
              throw this.handleError(FD, JD.proxyOf)
            }
            if ("root" !== JD.type && "document" !== JD.type && !JD.parent) return !0;
            if (tD(DD)) throw this.getAsyncError()
          }
        }
        visitTick(JD) {
          let FD = JD[JD.length - 1],
            {
              node: kD,
              visitors: sD
            } = FD;
          if ("root" !== kD.type && "document" !== kD.type && !kD.parent) return void JD.pop();
          if (sD.length > 0 && FD.visitorIndex < sD.length) {
            let [DD, JD] = sD[FD.visitorIndex];
            FD.visitorIndex += 1, FD.visitorIndex === sD.length && (FD.visitors = [], FD.visitorIndex = 0), this.result.lastPlugin = DD;
            try {
              return JD(kD.toProxy(), this.helpers)
            } catch (xD) {
              throw this.handleError(xD, kD)
            }
          }
          if (0 !== FD.iterator) {
            let sD, UD = FD.iterator;
            for (; sD = kD.nodes[kD.indexes[UD]];)
              if (kD.indexes[UD] += 1, !sD[DD]) return sD[DD] = !0, void JD.push(yD(sD));
            FD.iterator = 0, delete kD.indexes[UD]
          }
          let UD = FD.events;
          for (; FD.eventIndex < UD.length;) {
            let JD = UD[FD.eventIndex];
            if (FD.eventIndex += 1, 0 === JD) return void(kD.nodes && kD.nodes.length && (kD[DD] = !0, FD.iterator = kD.getIterator()));
            if (this.listeners[JD]) return void(FD.visitors = this.listeners[JD])
          }
          JD.pop()
        }
        walkSync(JD) {
          JD[DD] = !0;
          let FD = eD(JD);
          for (let kD of FD)
            if (0 === kD) JD.nodes && JD.each((JD => {
              JD[DD] || this.walkSync(JD)
            }));
            else {
              let DD = this.listeners[kD];
              if (DD && this.visitSync(DD, JD.toProxy())) return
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
      return GD.registerPostcss = DD => {
        rD = DD
      }, tF = GD, GD.default = GD, uD.registerLazyResult(GD), UD.registerLazyResult(GD), tF
    }

    function lF() {
      if (GF) return rF;
      GF = 1;
      let DD = function() {
          if (hF) return yF;
          hF = 1;
          let DD = iF(),
            JD = cF(),
            FD = (YF(), vF());
          const kD = NF();
          class sD {
            constructor(FD, sD, UD) {
              let xD;
              sD = sD.toString(), this.stringified = !1, this._processor = FD, this._css = sD, this._opts = UD, this._map = void 0;
              let dD = JD;
              this.result = new kD(this._processor, xD, this._opts), this.result.css = sD;
              let uD = this;
              Object.defineProperty(this.result, "root", {
                get: () => uD.root
              });
              let pD = new DD(dD, xD, this._opts, sD);
              if (pD.isMap()) {
                let [DD, JD] = pD.generate();
                DD && (this.result.css = DD), JD && (this.result.map = JD)
              } else pD.clearAnnotation(), this.result.css = pD.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (DD) {
              return this.async().catch(DD)
            } finally(DD) {
              return this.async().then(DD, DD)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(DD, JD) {
              return this.async().then(DD, JD)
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
              let DD, JD = FD;
              try {
                DD = JD(this._css, this._opts)
              } catch (kD) {
                this.error = kD
              }
              if (this.error) throw this.error;
              return this._root = DD, DD
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return yF = sD, sD.default = sD, yF
        }(),
        JD = PF(),
        FD = EF(),
        kD = RF();
      class sD {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(DD)
        }
        normalize(DD) {
          let JD = [];
          for (let FD of DD)
            if (!0 === FD.postcss ? FD = FD() : FD.postcss && (FD = FD.postcss), "object" === typeof FD && Array.isArray(FD.plugins)) JD = JD.concat(FD.plugins);
            else if ("object" === typeof FD && FD.postcssPlugin) JD.push(FD);
          else if ("function" === typeof FD) JD.push(FD);
          else {
            if ("object" !== typeof FD || !FD.parse && !FD.stringify) throw new Error(FD + " is not a PostCSS plugin")
          }
          return JD
        }
        process(FD) {
          let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kD.parser || kD.stringifier || kD.syntax ? new JD(this, FD, kD) : new DD(this, FD, kD)
        }
        use(DD) {
          return this.plugins = this.plugins.concat(this.normalize([DD])), this
        }
      }
      return rF = sD, sD.default = sD, kD.registerProcessor(sD), FD.registerProcessor(sD), rF
    }
    const OF = tJ(function() {
      if (fF) return SF;
      fF = 1;
      let DD = SJ(),
        JD = ZF(),
        FD = PF(),
        kD = KF(),
        sD = lF(),
        UD = cF(),
        xD = function() {
          if (LF) return BF;
          LF = 1;
          let DD = ZF(),
            JD = bF(),
            FD = mF(),
            kD = aF(),
            sD = TF(),
            UD = RF(),
            xD = oF();

          function dD(uD, pD) {
            if (Array.isArray(uD)) return uD.map((DD => dD(DD)));
            let {
              inputs: zD,
              ...jD
            } = uD;
            if (zD) {
              pD = [];
              for (let DD of zD) {
                let FD = {
                  ...DD,
                  __proto__: sD.prototype
                };
                FD.map && (FD.map = {
                  ...FD.map,
                  __proto__: JD.prototype
                }), pD.push(FD)
              }
            }
            if (jD.nodes && (jD.nodes = uD.nodes.map((DD => dD(DD, pD)))), jD.source) {
              let {
                inputId: DD,
                ...JD
              } = jD.source;
              jD.source = JD, null != DD && (jD.source.input = pD[DD])
            }
            if ("root" === jD.type) return new UD(jD);
            if ("decl" === jD.type) return new DD(jD);
            if ("rule" === jD.type) return new xD(jD);
            if ("comment" === jD.type) return new FD(jD);
            if ("atrule" === jD.type) return new kD(jD);
            throw new Error("Unknown node type: " + uD.type)
          }
          return BF = dD, dD.default = dD, BF
        }(),
        dD = EF(),
        uD = MF(),
        pD = mF(),
        zD = aF(),
        jD = NF(),
        tD = TF(),
        eD = vF(),
        yD = HF(),
        hD = oF(),
        rD = RF(),
        GD = CF();

      function BD() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return 1 === JD.length && Array.isArray(JD[0]) && (JD = JD[0]), new sD(JD)
      }
      return BD.plugin = function(DD, JD) {
        let FD, kD = !1;

        function UD() {
          console && console.warn && !kD && (kD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(DD + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FD = JD(...arguments);
          return FD.postcssPlugin = DD, FD.postcssVersion = (new sD).version, FD
        }
        return Object.defineProperty(UD, "postcss", {
          get: () => (FD || (FD = UD()), FD)
        }), UD.process = function(DD, JD, FD) {
          return BD([UD(FD)]).process(DD, JD)
        }, UD
      }, BD.stringify = UD, BD.parse = eD, BD.fromJSON = xD, BD.list = yD, BD.comment = DD => new pD(DD), BD.atRule = DD => new zD(DD), BD.decl = DD => new JD(DD), BD.rule = DD => new hD(DD), BD.root = DD => new rD(DD), BD.document = DD => new dD(DD), BD.CssSyntaxError = DD, BD.Declaration = JD, BD.NkD = kD, BD.Processor = sD, BD.Document = dD, BD.Comment = pD, BD.Warning = uD, BD.AtRule = zD, BD.Result = jD, BD.Input = tD, BD.Rule = hD, BD.Root = rD, BD.Node = GD, FD.registerPostcss(BD), SF = BD, BD.default = BD, SF
    }());
    OF.stringify, OF.fromJSON, OF.plugin, OF.parse, OF.list, OF.document, OF.comment, OF.atRule, OF.rule, OF.decl, OF.root, OF.CssSyntaxError, OF.Declaration, OF.NkD, OF.Processor, OF.Document, OF.Comment, OF.Warning, OF.AtRule, OF.Result, OF.Input, OF.Rule, OF.Root, OF.Node;
    const QF = {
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

    function XF(DD, JD) {
      const FD = null == JD ? void 0 : JD.stylesWithHoverClass.get(DD);
      if (FD) return FD;
      let kD = DD;
      try {
        kD = OF([zJ, jJ]).process(DD).css
      } catch (sD) {
        console.warn("Failed to adapt css for replay", sD)
      }
      return null == JD || JD.stylesWithHoverClass.set(DD, kD), kD
    }

    function wF() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const WF = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      AF = new WeakSet;

    function Dk(DD) {
      if (DD.UNSAFE_allowUnprotectedRebuild) return;
      const JD = DD.doc.defaultView;
      if (JD && (!AF.has(DD.doc) || ! function(DD) {
          if (!DD || "IFRAME" !== DD.tagName) return !1;
          if (!("sandbox" in DD)) return !1;
          const JD = Array.from(DD.sandbox);
          return 1 === JD.length && "allow-same-origin" === JD[0]
        }(JD.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Jk(DD, JD, FD, kD) {
      const {
        doc: sD,
        hackCss: UD,
        cache: xD
      } = kD;
      DD.childNodes.length ? function(DD, JD, FD, kD) {
        const sD = [];
        for (const zD of DD.childNodes) zD.type === uD.Text && sD.push(zD);
        const UD = JD.split("/* rr_split */");
        for (; UD.length > 1 && UD.length > sD.length;) UD.splice(-2, 2, UD.slice(-2).join(""));
        let xD = "";
        FD && (xD = XF(UD.join(""), kD));
        let dD = 0,
          pD = -1;
        for (let uD = 0; uD < sD.length && uD !== UD.length; uD++) {
          const DD = sD[uD];
          let JD = UD[uD];
          const kD = uD < UD.length - 1 ? UD[uD + 1] : null;
          if (FD && kD) {
            let DD = dD,
              FD = kD.length;
            FD = Math.min(FD, 30);
            let sD = !1;
            for (; FD > 2; FD--) {
              const JD = kD.substring(0, FD),
                UD = xD.substring(dD).indexOf(JD);
              if (sD = -1 !== UD, sD) {
                DD += UD;
                break
              }
            }
            sD || (DD += JD.length), JD = xD.substring(dD, DD), dD = DD
          } else FD && (JD = xD.substring(dD)); - 1 !== pD && (JD = JD.substring(pD)), kD && (-1 !== pD || JD.endsWith("0p") && kD.startsWith("x")) && (pD = kD.indexOf("}"), -1 !== pD && (pD += 1, JD += kD.substring(0, pD))), DD.textContent = JD
        }
      }(DD, FD, UD, xD) : (UD && (FD = XF(FD, xD)), JD.appendChild(sD.createTextNode(FD)))
    }

    function Fk(DD, JD) {
      var FD;
      const {
        doc: kD,
        hackCss: sD,
        cache: UD
      } = JD;
      switch (DD.type) {
        case uD.Document:
          return kD.implementation.createDocument(null, "", null);
        case uD.DocumentType:
          return kD.implementation.createDocumentType(DD.name || "html", DD.publicId, DD.systemId);
        case uD.Element: {
          const sD = function(DD) {
            let JD = QF[DD.tagName] ? QF[DD.tagName] : DD.tagName;
            return "link" === JD && DD.attributes._cssText && (JD = "style"), JD
          }(DD);
          let UD;
          DD.isSVG ? UD = kD.createElementNS("http://www.w3.org/2000/svg", sD) : (DD.isCustom && (null == (FD = kD.defaultView) ? void 0 : FD.customElements) && !kD.defaultView.customElements.get(DD.tagName) && kD.defaultView.customElements.define(DD.tagName, class extends kD.defaultView.HTMLElement {}), UD = kD.createElement(sD));
          const dD = {};
          for (const FD in DD.attributes) {
            if (!Object.prototype.hasOwnProperty.call(DD.attributes, FD)) continue;
            let uD = DD.attributes[FD];
            if (("option" !== sD || "selected" !== FD || !1 !== uD) && null !== uD)
              if (!0 === uD && (uD = ""), FD.startsWith("rr_")) dD[FD] = uD;
              else {
                if ("string" !== typeof uD);
                else {
                  if ("style" === sD && "_cssText" === FD) {
                    Jk(DD, UD, uD, JD);
                    continue
                  }
                  if ("textarea" === sD && "value" === FD) {
                    UD.appendChild(kD.createTextNode(uD)), DD.childNodes = [];
                    continue
                  }
                }
                try {
                  if (DD.isSVG && "xlink:href" === FD) UD.setAttributeNS("http://www.w3.org/1999/xlink", FD, uD.toString());
                  else if ("onload" === FD || "onclick" === FD || "onmouse" === FD.substring(0, 7)) UD.setAttribute("_" + FD, uD.toString());
                  else {
                    if ("meta" === sD && "Content-Security-Policy" === DD.attributes["http-equiv"] && "content" === FD) {
                      UD.setAttribute("csp-content", uD.toString());
                      continue
                    }
                    "link" === sD && ("preload" === DD.attributes.rel && "script" === DD.attributes.as || "modulepreload" === DD.attributes.rel) || "link" === sD && "prefetch" === DD.attributes.rel && "string" === typeof DD.attributes.href && "js" === iD(DD.attributes.href) || ("img" === sD && DD.attributes.srcset && DD.attributes.rr_dataURL ? UD.setAttribute("rrweb-original-srcset", DD.attributes.srcset) : UD.setAttribute(FD, uD.toString()))
                  }
                } catch (xD) {}
              }
          }
          for (const JD in dD) {
            const FD = dD[JD];
            if ("canvas" === sD && "rr_dataURL" === JD) {
              const DD = kD.createElement("img");
              DD.onload = () => {
                const JD = UD.getContext("2d");
                JD && JD.drawImage(DD, 0, 0, DD.width, DD.height)
              }, DD.src = FD.toString(), UD.RRNodeType && (UD.rr_dataURL = FD.toString())
            } else if ("img" === sD && "rr_dataURL" === JD) {
              const JD = UD;
              JD.currentSrc.startsWith("data:") || (JD.setAttribute("rrweb-original-src", DD.attributes.src), JD.src = FD.toString())
            }
            if ("rr_width" === JD) UD.style.setProperty("width", FD.toString());
            else if ("rr_height" === JD) UD.style.setProperty("height", FD.toString());
            else if ("rr_mediaCurrentTime" === JD && "number" === typeof FD) UD.currentTime = FD;
            else if ("rr_mediaState" === JD) switch (FD) {
              case "played":
                UD.play().catch((DD => console.warn("media playback error", DD)));
                break;
              case "paused":
                UD.pause()
            } else "rr_mediaPlaybackRate" === JD && "number" === typeof FD ? UD.playbackRate = FD : "rr_mediaMuted" === JD && "boolean" === typeof FD ? UD.muted = FD : "rr_mediaLoop" === JD && "boolean" === typeof FD ? UD.loop = FD : "rr_mediaVolume" === JD && "number" === typeof FD ? UD.volume = FD : "rr_open_mode" === JD && UD.setAttribute("rr_open_mode", FD)
          }
          if (DD.isShadowHost)
            if (UD.shadowRoot)
              for (; UD.shadowRoot.firstChild;) UD.shadowRoot.removeChild(UD.shadowRoot.firstChild);
            else UD.attachShadow({
              mode: "open"
            });
          return "input" !== sD && "textarea" !== sD || UD.setAttribute("autocomplete", "off"), UD
        }
        case uD.Text:
          return DD.isStyle && sD ? kD.createTextNode(XF(DD.textContent, UD)) : kD.createTextNode(DD.textContent);
        case uD.CDATA:
          return kD.createCDATASection(DD.textContent);
        case uD.Comment:
          return kD.createComment(DD.textContent);
        default:
          return null
      }
    }

    function kk(DD, JD) {
      const {
        doc: FD,
        mirror: kD,
        skipChild: sD = !1,
        hackCss: UD = !0,
        afterAppend: xD,
        cache: dD
      } = JD;
      if (kD.has(DD.id)) {
        const JD = kD.vY(DD.id),
          FD = kD.getMeta(JD);
        if (zD = DD, (pD = FD) && zD && pD.type === zD.type && (pD.type === uD.Document ? pD.compatMode === zD.compatMode : pD.type === uD.DocumentType ? pD.name === zD.name && pD.publicId === zD.publicId && pD.systemId === zD.systemId : pD.type === uD.Comment || pD.type === uD.Text || pD.type === uD.CDATA ? pD.textContent === zD.textContent : pD.type === uD.Element && pD.tagName === zD.tagName && JSON.stringify(pD.attributes) === JSON.stringify(zD.attributes) && pD.isSVG === zD.isSVG && pD.needBlock === zD.needBlock)) return kD.vY(DD.id)
      }
      var pD, zD;
      let jD = Fk(DD, {
        doc: FD,
        hackCss: UD,
        cache: dD
      });
      if (!jD) return null;
      if (DD.rootId && kD.vY(DD.rootId) !== FD && kD.replace(DD.rootId, FD), DD.type === uD.Document && (FD.close(), FD.open(), "BackCompat" === DD.compatMode && DD.childNodes && DD.childNodes[0].type !== uD.DocumentType && (DD.childNodes[0].type === uD.Element && "xmlns" in DD.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === DD.childNodes[0].attributes.xmlns ? FD.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : FD.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), jD = FD), kD.add(jD, DD), (DD.type === uD.Document || DD.type === uD.Element) && !sD)
        for (const tD of DD.childNodes) {
          const JD = kk(tD, {
            doc: FD,
            mirror: kD,
            skipChild: !1,
            hackCss: UD,
            afterAppend: xD,
            cache: dD
          });
          if (JD) {
            if (tD.isShadow && SD(jD) && jD.shadowRoot) jD.shadowRoot.appendChild(JD);
            else if (DD.type === uD.Document && tD.type == uD.Element) {
              const DD = JD;
              let FD = null;
              DD.childNodes.forEach((DD => {
                "BODY" === DD.nodeName && (FD = DD)
              })), FD ? (DD.removeChild(FD), jD.appendChild(JD), DD.appendChild(FD)) : jD.appendChild(JD)
            } else jD.appendChild(JD);
            xD && xD(JD, tD.id)
          } else console.warn("Failed to rebuild", tD)
        }
      return jD
    }

    function sk(DD, JD) {
      Dk(JD);
      const {
        doc: FD,
        onVisit: kD,
        hackCss: sD = !0,
        afterAppend: UD,
        cache: xD,
        mirror: dD = new cD
      } = JD, pD = kk(DD, {
        doc: FD,
        mirror: dD,
        skipChild: !1,
        hackCss: sD,
        afterAppend: UD,
        cache: xD
      });
      return function(DD, JD) {
        for (const kD of DD.getIds()) DD.has(kD) && (FD = DD.vY(kD), JD(FD));
        var FD
      }(dD, (DD => {
        kD && kD(DD),
          function(DD, JD) {
            const FD = JD.getMeta(DD);
            if ((null == FD ? void 0 : FD.type) !== uD.Element) return;
            const kD = DD;
            for (const sD in FD.attributes) {
              if (!Object.prototype.hasOwnProperty.call(FD.attributes, sD) || !sD.startsWith("rr_")) continue;
              const DD = FD.attributes[sD];
              "rr_scrollLeft" === sD && (kD.scrollLeft = DD), "rr_scrollTop" === sD && (kD.scrollTop = DD)
            }
          }(DD, dD)
      })), pD
    }
    var Uk = Object.defineProperty,
      xk = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? Uk(DD, JD, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FD
      }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD),
      dk = Object.defineProperty,
      uk = (DD, JD, FD) => ((DD, JD, FD) => JD in DD ? dk(DD, JD, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: FD
      }) : DD[JD] = FD)(DD, "symbol" !== typeof JD ? JD + "" : JD, FD);
    Date.now().toString();
    let pk = class {
      constructor() {
        uk(this, "idNodeMap", new Map), uk(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var JD;
        if (!DD) return -1;
        return (null == (JD = this.getMeta(DD)) ? void 0 : JD.id) ?? -1
      }
      vY(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const JD = this.getId(DD);
        this.idNodeMap.delete(JD), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, JD) {
        const FD = JD.id;
        this.idNodeMap.set(FD, DD), this.nodeMetaMap.set(DD, JD)
      }
      replace(DD, JD) {
        const FD = this.vY(DD);
        if (FD) {
          const DD = this.nodeMetaMap.get(FD);
          DD && this.nodeMetaMap.set(JD, DD)
        }
        this.idNodeMap.set(DD, JD)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function zk(DD) {
      return DD && DD.__esModule && Object.prototype.hasOwnProperty.call(DD, "default") ? DD.default : DD
    }

    function jk(DD) {
      if (DD.__esModule) return DD;
      var JD = DD.default;
      if ("function" == typeof JD) {
        var FD = function DD() {
          return this instanceof DD ? Reflect.construct(JD, arguments, this.constructor) : JD.apply(this, arguments)
        };
        FD.prototype = JD.prototype
      } else FD = {};
      return Object.defineProperty(FD, "__esModule", {
        value: !0
      }), Object.keys(DD).forEach((function(JD) {
        var kD = Object.getOwnPropertyDescriptor(DD, JD);
        Object.defineProperty(FD, JD, kD.get ? kD : {
          enumerable: !0,
          get: function() {
            return DD[JD]
          }
        })
      })), FD
    }
    var tk, ek = {
      exports: {}
    };

    function yk() {
      if (tk) return ek.exports;
      tk = 1;
      var DD = String,
        JD = function() {
          return {
            isColorSupported: !1,
            reset: DD,
            bold: DD,
            dim: DD,
            italic: DD,
            underline: DD,
            inverse: DD,
            hidden: DD,
            strikethrough: DD,
            black: DD,
            red: DD,
            green: DD,
            yellow: DD,
            blue: DD,
            magenta: DD,
            cyan: DD,
            white: DD,
            gray: DD,
            bgBlack: DD,
            bgRed: DD,
            bgGreen: DD,
            bgYellow: DD,
            bgBlue: DD,
            bgMagenta: DD,
            bgCyan: DD,
            bgWhite: DD
          }
        };
      return ek.exports = JD(), ek.exports.createColors = JD, ek.exports
    }
    const hk = jk(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var rk, Gk;

    function Bk() {
      if (Gk) return rk;
      Gk = 1;
      let DD = yk(),
        JD = hk;
      class FD extends Error {
        constructor(DD, JD, kD, sD, UD, xD) {
          super(DD), this.name = "CssSyntaxError", this.reason = DD, UD && (this.file = UD), sD && (this.source = sD), xD && (this.plugin = xD), "undefined" !== typeof JD && "undefined" !== typeof kD && ("number" === typeof JD ? (this.line = JD, this.column = kD) : (this.line = JD.line, this.column = JD.column, this.endLine = kD.line, this.endColumn = kD.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, FD)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(FD) {
          if (!this.source) return "";
          let kD = this.source;
          null == FD && (FD = DD.isColorSupported), JD && FD && (kD = JD(kD));
          let sD, UD, xD = kD.split(/\r?\n/),
            dD = Math.max(this.line - 3, 0),
            uD = Math.min(this.line + 2, xD.length),
            pD = String(uD).length;
          if (FD) {
            let {
              bold: JD,
              gray: FD,
              red: kD
            } = DD.createColors(!0);
            sD = DD => JD(kD(DD)), UD = DD => FD(DD)
          } else sD = UD = DD => DD;
          return xD.slice(dD, uD).map(((DD, JD) => {
            let FD = dD + 1 + JD,
              kD = " " + (" " + FD).slice(-pD) + " | ";
            if (FD === this.line) {
              let JD = UD(kD.replace(/\d/g, " ")) + DD.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return sD(">") + UD(kD) + DD + "\n " + JD + sD("^")
            }
            return " " + UD(kD) + DD
          })).join("\n")
        }
        toString() {
          let DD = this.showSourceCode();
          return DD && (DD = "\n\n" + DD + "\n"), this.name + ": " + this.message + DD
        }
      }
      return rk = FD, FD.default = FD, rk
    }
    var Lk, Sk, fk, nk, qk, Ik, ck, Ck, Zk, Vk, bk, Tk, ik, mk, Kk, Ek, Yk, Mk, Nk, ak, Rk, Hk, gk, vk, Pk, lk, Ok, Qk, Xk, wk, Wk, Ak, Ds, Fs, ks, ss, Us, xs, ds, us, ps, zs, ts, es, ys, hs, rs, Gs, Bs, Ls, Ss, fs, ns, qs = {};

    function Is() {
      return Lk || (Lk = 1, qs.isClean = Symbol("isClean"), qs.my = Symbol("my")), qs
    }

    function cs() {
      if (fk) return Sk;
      fk = 1;
      const DD = {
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
      class JD {
        constructor(DD) {
          this.builder = DD
        }
        atrule(DD, JD) {
          let FD = "@" + DD.name,
            kD = DD.params ? this.rawValue(DD, "params") : "";
          if ("undefined" !== typeof DD.raws.afterName ? FD += DD.raws.afterName : kD && (FD += " "), DD.nodes) this.block(DD, FD + kD);
          else {
            let sD = (DD.raws.between || "") + (JD ? ";" : "");
            this.builder(FD + kD + sD, DD)
          }
        }
        beforeAfter(DD, JD) {
          let FD;
          FD = "decl" === DD.type ? this.raw(DD, null, "beforeDecl") : "comment" === DD.type ? this.raw(DD, null, "beforeComment") : "before" === JD ? this.raw(DD, null, "beforeRule") : this.raw(DD, null, "beforeClose");
          let kD = DD.parent,
            sD = 0;
          for (; kD && "root" !== kD.type;) sD += 1, kD = kD.parent;
          if (FD.includes("\n")) {
            let JD = this.raw(DD, null, "indent");
            if (JD.length)
              for (let DD = 0; DD < sD; DD++) FD += JD
          }
          return FD
        }
        block(DD, JD) {
          let FD, kD = this.raw(DD, "between", "beforeOpen");
          this.builder(JD + kD + "{", DD, "start"), DD.nodes && DD.nodes.length ? (this.body(DD), FD = this.raw(DD, "after")) : FD = this.raw(DD, "after", "emptyBody"), FD && this.builder(FD), this.builder("}", DD, "end")
        }
        body(DD) {
          let JD = DD.nodes.length - 1;
          for (; JD > 0 && "comment" === DD.nodes[JD].type;) JD -= 1;
          let FD = this.raw(DD, "semicolon");
          for (let kD = 0; kD < DD.nodes.length; kD++) {
            let sD = DD.nodes[kD],
              UD = this.raw(sD, "before");
            UD && this.builder(UD), this.stringify(sD, JD !== kD || FD)
          }
        }
        comment(DD) {
          let JD = this.raw(DD, "left", "commentLeft"),
            FD = this.raw(DD, "right", "commentRight");
          this.builder("/*" + JD + DD.text + FD + "*/", DD)
        }
        decl(DD, JD) {
          let FD = this.raw(DD, "between", "colon"),
            kD = DD.prop + FD + this.rawValue(DD, "value");
          DD.important && (kD += DD.raws.important || " !important"), JD && (kD += ";"), this.builder(kD, DD)
        }
        document(DD) {
          this.body(DD)
        }
        raw(JD, FD, kD) {
          let sD;
          if (kD || (kD = FD), FD && (sD = JD.raws[FD], "undefined" !== typeof sD)) return sD;
          let UD = JD.parent;
          if ("before" === kD) {
            if (!UD || "root" === UD.type && UD.first === JD) return "";
            if (UD && "document" === UD.type) return ""
          }
          if (!UD) return DD[kD];
          let xD = JD.root();
          if (xD.rawCache || (xD.rawCache = {}), "undefined" !== typeof xD.rawCache[kD]) return xD.rawCache[kD];
          if ("before" === kD || "after" === kD) return this.beforeAfter(JD, kD);
          {
            let DD = "raw" + ((dD = kD)[0].toUpperCase() + dD.slice(1));
            this[DD] ? sD = this[DD](xD, JD) : xD.walk((DD => {
              if (sD = DD.raws[FD], "undefined" !== typeof sD) return !1
            }))
          }
          var dD;
          return "undefined" === typeof sD && (sD = DD[kD]), xD.rawCache[kD] = sD, sD
        }
        rawBeforeClose(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length > 0 && "undefined" !== typeof DD.raws.after) return JD = DD.raws.after, JD.includes("\n") && (JD = JD.replace(/[^\n]+$/, "")), !1
          })), JD && (JD = JD.replace(/\S/g, "")), JD
        }
        rawBeforeComment(DD, JD) {
          let FD;
          return DD.walkComments((DD => {
            if ("undefined" !== typeof DD.raws.before) return FD = DD.raws.before, FD.includes("\n") && (FD = FD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FD ? FD = this.raw(JD, null, "beforeDecl") : FD && (FD = FD.replace(/\S/g, "")), FD
        }
        rawBeforeDecl(DD, JD) {
          let FD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.before) return FD = DD.raws.before, FD.includes("\n") && (FD = FD.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof FD ? FD = this.raw(JD, null, "beforeRule") : FD && (FD = FD.replace(/\S/g, "")), FD
        }
        rawBeforeOpen(DD) {
          let JD;
          return DD.walk((DD => {
            if ("decl" !== DD.type && (JD = DD.raws.between, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawBeforeRule(DD) {
          let JD;
          return DD.walk((FD => {
            if (FD.nodes && (FD.parent !== DD || DD.first !== FD) && "undefined" !== typeof FD.raws.before) return JD = FD.raws.before, JD.includes("\n") && (JD = JD.replace(/[^\n]+$/, "")), !1
          })), JD && (JD = JD.replace(/\S/g, "")), JD
        }
        rawColon(DD) {
          let JD;
          return DD.walkDecls((DD => {
            if ("undefined" !== typeof DD.raws.between) return JD = DD.raws.between.replace(/[^\s:]/g, ""), !1
          })), JD
        }
        rawEmptyBody(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && 0 === DD.nodes.length && (JD = DD.raws.after, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawIndent(DD) {
          if (DD.raws.indent) return DD.raws.indent;
          let JD;
          return DD.walk((FD => {
            let kD = FD.parent;
            if (kD && kD !== DD && kD.parent && kD.parent === DD && "undefined" !== typeof FD.raws.before) {
              let DD = FD.raws.before.split("\n");
              return JD = DD[DD.length - 1], JD = JD.replace(/\S/g, ""), !1
            }
          })), JD
        }
        rawSemicolon(DD) {
          let JD;
          return DD.walk((DD => {
            if (DD.nodes && DD.nodes.length && "decl" === DD.last.type && (JD = DD.raws.semicolon, "undefined" !== typeof JD)) return !1
          })), JD
        }
        rawValue(DD, JD) {
          let FD = DD[JD],
            kD = DD.raws[JD];
          return kD && kD.value === FD ? kD.raw : FD
        }
        root(DD) {
          this.body(DD), DD.raws.after && this.builder(DD.raws.after)
        }
        rule(DD) {
          this.block(DD, this.rawValue(DD, "selector")), DD.raws.ownSemicolon && this.builder(DD.raws.ownSemicolon, DD, "end")
        }
        stringify(DD, JD) {
          if (!this[DD.type]) throw new Error("Unknown AST node type " + DD.type + ". Maybe you need to change PostCSS stringifier.");
          this[DD.type](DD, JD)
        }
      }
      return Sk = JD, JD.default = JD, Sk
    }

    function Cs() {
      if (qk) return nk;
      qk = 1;
      let DD = cs();

      function JD(JD, FD) {
        new DD(FD).stringify(JD)
      }
      return nk = JD, JD.default = JD, nk
    }

    function Zs() {
      if (ck) return Ik;
      ck = 1;
      let {
        isClean: DD,
        my: JD
      } = Is(), FD = Bk(), kD = cs(), sD = Cs();

      function UD(DD, JD) {
        let FD = new DD.constructor;
        for (let kD in DD) {
          if (!Object.prototype.hasOwnProperty.call(DD, kD)) continue;
          if ("proxyCache" === kD) continue;
          let sD = DD[kD],
            xD = typeof sD;
          "parent" === kD && "object" === xD ? JD && (FD[kD] = JD) : "source" === kD ? FD[kD] = sD : Array.isArray(sD) ? FD[kD] = sD.map((DD => UD(DD, FD))) : ("object" === xD && null !== sD && (sD = UD(sD)), FD[kD] = sD)
        }
        return FD
      }
      class xD {
        constructor() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[DD] = !1, this[JD] = !0;
          for (let DD in FD)
            if ("nodes" === DD) {
              this.nodes = [];
              for (let JD of FD[DD]) "function" === typeof JD.clone ? this.append(JD.clone()) : this.append(JD)
            } else this[DD] = FD[DD]
        }
        addToError(DD) {
          if (DD.postcssNode = this, DD.stack && this.source && /\n\s{4}at /.test(DD.stack)) {
            let JD = this.source;
            DD.stack = DD.stack.replace(/\n\s{4}at /, `$&${JD.input.from}:${JD.start.line}:${JD.start.column}$&`)
          }
          return DD
        }
        after(DD) {
          return this.parent.insertAfter(this, DD), this
        }
        assign() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let JD in DD) this[JD] = DD[JD];
          return this
        }
        before(DD) {
          return this.parent.insertBefore(this, DD), this
        }
        cleanRaws(DD) {
          delete this.raws.before, delete this.raws.after, DD || delete this.raws.between
        }
        clone() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = UD(this);
          for (let FD in DD) JD[FD] = DD[FD];
          return JD
        }
        cloneAfter() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = this.clone(DD);
          return this.parent.insertAfter(this, JD), JD
        }
        cloneBefore() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            JD = this.clone(DD);
          return this.parent.insertBefore(this, JD), JD
        }
        error(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: FD,
              start: kD
            } = this.rangeBy(JD);
            return this.source.input.error(DD, {
              column: kD.column,
              line: kD.line
            }, {
              column: FD.column,
              line: FD.line
            }, JD)
          }
          return new FD(DD)
        }
        getProxyProcessor() {
          return {
            get: (DD, JD) => "proxyOf" === JD ? DD : "root" === JD ? () => DD.root().toProxy() : DD[JD],
            set: (DD, JD, FD) => (DD[JD] === FD || (DD[JD] = FD, "prop" !== JD && "value" !== JD && "name" !== JD && "params" !== JD && "important" !== JD && "text" !== JD || DD.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[DD]) {
            this[DD] = !1;
            let JD = this;
            for (; JD = JD.parent;) JD[DD] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD + 1]
        }
        positionBy(DD, JD) {
          let FD = this.source.start;
          if (DD.index) FD = this.positionInside(DD.index, JD);
          else if (DD.word) {
            let kD = (JD = this.toString()).indexOf(DD.word); - 1 !== kD && (FD = this.positionInside(kD, JD))
          }
          return FD
        }
        positionInside(DD, JD) {
          let FD = JD || this.toString(),
            kD = this.source.start.column,
            sD = this.source.start.line;
          for (let UD = 0; UD < DD; UD++) "\n" === FD[UD] ? (kD = 1, sD += 1) : kD += 1;
          return {
            column: kD,
            line: sD
          }
        }
        prev() {
          if (!this.parent) return;
          let DD = this.parent.index(this);
          return this.parent.nodes[DD - 1]
        }
        rangeBy(DD) {
          let JD = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            FD = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: JD.column + 1,
              line: JD.line
            };
          if (DD.word) {
            let kD = this.toString(),
              sD = kD.indexOf(DD.word); - 1 !== sD && (JD = this.positionInside(sD, kD), FD = this.positionInside(sD + DD.word.length, kD))
          } else DD.start ? JD = {
            column: DD.start.column,
            line: DD.start.line
          } : DD.index && (JD = this.positionInside(DD.index)), DD.end ? FD = {
            column: DD.end.column,
            line: DD.end.line
          } : "number" === typeof DD.endIndex ? FD = this.positionInside(DD.endIndex) : DD.index && (FD = this.positionInside(DD.index + 1));
          return (FD.line < JD.line || FD.line === JD.line && FD.column <= JD.column) && (FD = {
            column: JD.column + 1,
            line: JD.line
          }), {
            end: FD,
            start: JD
          }
        }
        raw(DD, JD) {
          return (new kD).raw(this, DD, JD)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let kD = this,
              sD = !1;
            for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
            for (let DD of JD) DD === this ? sD = !0 : sD ? (this.parent.insertAfter(kD, DD), kD = DD) : this.parent.insertBefore(kD, DD);
            sD || this.remove()
          }
          return this
        }
        root() {
          let DD = this;
          for (; DD.parent && "document" !== DD.parent.type;) DD = DD.parent;
          return DD
        }
        toJSON(DD, JD) {
          let FD = {},
            kD = null == JD;
          JD = JD || new Map;
          let sD = 0;
          for (let UD in this) {
            if (!Object.prototype.hasOwnProperty.call(this, UD)) continue;
            if ("parent" === UD || "proxyCache" === UD) continue;
            let DD = this[UD];
            if (Array.isArray(DD)) FD[UD] = DD.map((DD => "object" === typeof DD && DD.toJSON ? DD.toJSON(null, JD) : DD));
            else if ("object" === typeof DD && DD.toJSON) FD[UD] = DD.toJSON(null, JD);
            else if ("source" === UD) {
              let kD = JD.get(DD.input);
              null == kD && (kD = sD, JD.set(DD.input, sD), sD++), FD[UD] = {
                end: DD.end,
                inputId: kD,
                start: DD.start
              }
            } else FD[UD] = DD
          }
          return kD && (FD.inputs = [...JD.keys()].map((DD => DD.toJSON()))), FD
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
          DD.stringify && (DD = DD.stringify);
          let JD = "";
          return DD(this, (DD => {
            JD += DD
          })), JD
        }
        warn(DD, JD, FD) {
          let kD = {
            node: this
          };
          for (let sD in FD) kD[sD] = FD[sD];
          return DD.warn(JD, kD)
        }
        get proxyOf() {
          return this
        }
      }
      return Ik = xD, xD.default = xD, Ik
    }

    function Vs() {
      if (Zk) return Ck;
      Zk = 1;
      let DD = Zs();
      class JD extends DD {
        constructor(DD) {
          DD && "undefined" !== typeof DD.value && "string" !== typeof DD.value && (DD = {
            ...DD,
            value: String(DD.value)
          }), super(DD), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return Ck = JD, JD.default = JD, Ck
    }

    function bs() {
      if (bk) return Vk;
      bk = 1;
      return Vk = {
        nanoid: function() {
          let DD = "",
            JD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; JD--;) DD += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return DD
        },
        customAlphabet: function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let FD = "",
              kD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : JD;
            for (; kD--;) FD += DD[Math.random() * DD.length | 0];
            return FD
          }
        }
      }, Vk
    }

    function Ts() {
      if (ik) return Tk;
      ik = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = hk, {
        existsSync: FD,
        readFileSync: kD
      } = hk, {
        dirname: sD,
        join: UD
      } = hk;
      class xD {
        constructor(DD, JD) {
          if (!1 === JD.map) return;
          this.loadAnnotation(DD), this.inline = this.startWith(this.annotation, "data:");
          let FD = JD.map ? JD.map.prev : void 0,
            kD = this.loadMap(JD.from, FD);
          !this.mapFile && JD.from && (this.mapFile = JD.from), this.mapFile && (this.root = sD(this.mapFile)), kD && (this.text = kD)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new DD(this.text)), this.consumerCache
        }
        decodeInline(DD) {
          if (/^data:application\/json;charset=utf-?8,/.test(DD) || /^data:application\/json,/.test(DD)) return decodeURIComponent(DD.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(DD) || /^data:application\/json;base64,/.test(DD)) return JD = DD.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(JD, "base64").toString() : window.atob(JD);
          var JD;
          let FD = DD.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + FD)
        }
        getAnnotationURL(DD) {
          return DD.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(DD) {
          return "object" === typeof DD && ("string" === typeof DD.mappings || "string" === typeof DD._mappings || Array.isArray(DD.sections))
        }
        loadAnnotation(DD) {
          let JD = DD.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!JD) return;
          let FD = DD.lastIndexOf(JD.pop()),
            kD = DD.indexOf("*/", FD);
          FD > -1 && kD > -1 && (this.annotation = this.getAnnotationURL(DD.substring(FD, kD)))
        }
        loadFile(DD) {
          if (this.root = sD(DD), FD(DD)) return this.mapFile = DD, kD(DD, "utf-8").toString().trim()
        }
        loadMap(FD, kD) {
          if (!1 === kD) return !1;
          if (kD) {
            if ("string" === typeof kD) return kD;
            if ("function" !== typeof kD) {
              if (kD instanceof DD) return JD.fromSourceMap(kD).toString();
              if (kD instanceof JD) return kD.toString();
              if (this.isMap(kD)) return JSON.stringify(kD);
              throw new Error("Unsupported previous source map format: " + kD.toString())
            } {
              let DD = kD(FD);
              if (DD) {
                let JD = this.loadFile(DD);
                if (!JD) throw new Error("Unable to load previous source map: " + DD.toString());
                return JD
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let DD = this.annotation;
              return FD && (DD = UD(sD(FD), DD)), this.loadFile(DD)
            }
          }
        }
        startWith(DD, JD) {
          return !!DD && DD.substr(0, JD.length) === JD
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Tk = xD, xD.default = xD, Tk
    }

    function is() {
      if (Kk) return mk;
      Kk = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = hk, {
        fileURLToPath: FD,
        pathToFileURL: kD
      } = hk, {
        isAbsolute: sD,
        resolve: UD
      } = hk, {
        nanoid: xD
      } = bs(), dD = hk, uD = Bk(), pD = Ts(), zD = Symbol("fromOffsetCache"), jD = Boolean(DD && JD), tD = Boolean(UD && sD);
      class eD {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === DD || "undefined" === typeof DD || "object" === typeof DD && !DD.toString) throw new Error(`PostCSS received ${DD} instead of CSS string`);
          if (this.css = DD.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, JD.from && (!tD || /^\w+:\/\//.test(JD.from) || sD(JD.from) ? this.file = JD.from : this.file = UD(JD.from)), tD && jD) {
            let DD = new pD(this.css, JD);
            if (DD.text) {
              this.map = DD;
              let JD = DD.consumer().file;
              !this.file && JD && (this.file = this.mapResolve(JD))
            }
          }
          this.file || (this.id = "<input css " + xD(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(DD, JD, FD) {
          let sD, UD, xD, dD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (JD && "object" === typeof JD) {
            let DD = JD,
              kD = FD;
            if ("number" === typeof DD.offset) {
              let kD = this.fromOffset(DD.offset);
              JD = kD.line, FD = kD.col
            } else JD = DD.line, FD = DD.column;
            if ("number" === typeof kD.offset) {
              let DD = this.fromOffset(kD.offset);
              UD = DD.line, xD = DD.col
            } else UD = kD.line, xD = kD.column
          } else if (!FD) {
            let DD = this.fromOffset(JD);
            JD = DD.line, FD = DD.col
          }
          let pD = this.origin(JD, FD, UD, xD);
          return sD = pD ? new uD(DD, void 0 === pD.endLine ? pD.line : {
            column: pD.column,
            line: pD.line
          }, void 0 === pD.endLine ? pD.column : {
            column: pD.endColumn,
            line: pD.endLine
          }, pD.source, pD.file, dD.plugin) : new uD(DD, void 0 === UD ? JD : {
            column: FD,
            line: JD
          }, void 0 === UD ? FD : {
            column: xD,
            line: UD
          }, this.css, this.file, dD.plugin), sD.input = {
            column: FD,
            endColumn: xD,
            endLine: UD,
            line: JD,
            source: this.css
          }, this.file && (kD && (sD.input.url = kD(this.file).toString()), sD.input.file = this.file), sD
        }
        fromOffset(DD) {
          let JD, FD;
          if (this[zD]) FD = this[zD];
          else {
            let DD = this.css.split("\n");
            FD = new Array(DD.length);
            let JD = 0;
            for (let kD = 0, sD = DD.length; kD < sD; kD++) FD[kD] = JD, JD += DD[kD].length + 1;
            this[zD] = FD
          }
          JD = FD[FD.length - 1];
          let kD = 0;
          if (DD >= JD) kD = FD.length - 1;
          else {
            let JD, sD = FD.length - 2;
            for (; kD < sD;)
              if (JD = kD + (sD - kD >> 1), DD < FD[JD]) sD = JD - 1;
              else {
                if (!(DD >= FD[JD + 1])) {
                  kD = JD;
                  break
                }
                kD = JD + 1
              }
          }
          return {
            col: DD - FD[kD] + 1,
            line: kD + 1
          }
        }
        mapResolve(DD) {
          return /^\w+:\/\//.test(DD) ? DD : UD(this.map.consumer().sourceRoot || this.map.root || ".", DD)
        }
        origin(DD, JD, UD, xD) {
          if (!this.map) return !1;
          let dD, uD, pD = this.map.consumer(),
            zD = pD.originalPositionFor({
              column: JD,
              line: DD
            });
          if (!zD.source) return !1;
          "number" === typeof UD && (dD = pD.originalPositionFor({
            column: xD,
            line: UD
          })), uD = sD(zD.source) ? kD(zD.source) : new URL(zD.source, this.map.consumer().sourceRoot || kD(this.map.mapFile));
          let jD = {
            column: zD.column,
            endColumn: dD && dD.column,
            endLine: dD && dD.line,
            line: zD.line,
            url: uD.toString()
          };
          if ("file:" === uD.protocol) {
            if (!FD) throw new Error("file: protocol is not available in this PostCSS build");
            jD.file = FD(uD)
          }
          let tD = pD.sourceContentFor(zD.source);
          return tD && (jD.source = tD), jD
        }
        toJSON() {
          let DD = {};
          for (let JD of ["hasBOM", "css", "file", "id"]) null != this[JD] && (DD[JD] = this[JD]);
          return this.map && (DD.map = {
            ...this.map
          }, DD.map.consumerCache && (DD.map.consumerCache = void 0)), DD
        }
        get from() {
          return this.file || this.id
        }
      }
      return mk = eD, eD.default = eD, dD && dD.registerInput && dD.registerInput(eD), mk
    }

    function ms() {
      if (Yk) return Ek;
      Yk = 1;
      let {
        SourceMapConsumer: DD,
        SourceMapGenerator: JD
      } = hk, {
        dirname: FD,
        relative: kD,
        resolve: sD,
        sep: UD
      } = hk, {
        pathToFileURL: xD
      } = hk, dD = is(), uD = Boolean(DD && JD), pD = Boolean(FD && sD && kD && UD);
      return Ek = class {
        constructor(DD, JD, FD, kD) {
          this.stringify = DD, this.mapOpts = FD.map || {}, this.root = JD, this.opts = FD, this.css = kD, this.originalCSS = kD, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let DD;
          DD = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let JD = "\n";
          this.css.includes("\r\n") && (JD = "\r\n"), this.css += JD + "/*# sourceMappingURL=" + DD + " */"
        }
        applyPrevMaps() {
          for (let JD of this.previous()) {
            let kD, sD = this.toUrl(this.path(JD.file)),
              UD = JD.root || FD(JD.file);
            !1 === this.mapOpts.sourcesContent ? (kD = new DD(JD.text), kD.sourcesContent && (kD.sourcesContent = null)) : kD = JD.consumer(), this.map.applySourceMap(kD, sD, this.toUrl(this.path(UD)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let DD;
              for (let JD = this.root.nodes.length - 1; JD >= 0; JD--) DD = this.root.nodes[JD], "comment" === DD.type && 0 === DD.text.indexOf("# sourceMappingURL=") && this.root.removeChild(JD)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), pD && uD && this.isMap()) return this.generateMap();
          {
            let DD = "";
            return this.stringify(this.root, (JD => {
              DD += JD
            })), [DD]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let DD = this.previous()[0].consumer();
            DD.file = this.outputFile(), this.map = JD.fromSourceMap(DD, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new JD({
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
          this.css = "", this.map = new JD({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let DD, FD, kD = 1,
            sD = 1,
            UD = "<no source>",
            xD = {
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
          this.stringify(this.root, ((JD, dD, uD) => {
            if (this.css += JD, dD && "end" !== uD && (xD.generated.line = kD, xD.generated.column = sD - 1, dD.source && dD.source.start ? (xD.source = this.sourcePath(dD), xD.original.line = dD.source.start.line, xD.original.column = dD.source.start.column - 1, this.map.addMapping(xD)) : (xD.source = UD, xD.original.line = 1, xD.original.column = 0, this.map.addMapping(xD))), DD = JD.match(/\n/g), DD ? (kD += DD.length, FD = JD.lastIndexOf("\n"), sD = JD.length - FD) : sD += JD.length, dD && "start" !== uD) {
              let DD = dD.parent || {
                raws: {}
              };
              ("decl" === dD.type || "atrule" === dD.type && !dD.nodes) && dD === DD.last && !DD.raws.semicolon || (dD.source && dD.source.end ? (xD.source = this.sourcePath(dD), xD.original.line = dD.source.end.line, xD.original.column = dD.source.end.column - 1, xD.generated.line = kD, xD.generated.column = sD - 2, this.map.addMapping(xD)) : (xD.source = UD, xD.original.line = 1, xD.original.column = 0, xD.generated.line = kD, xD.generated.column = sD - 1, this.map.addMapping(xD)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((DD => DD.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let DD = this.mapOpts.annotation;
          return ("undefined" === typeof DD || !0 === DD) && (!this.previous().length || this.previous().some((DD => DD.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((DD => DD.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(DD) {
          if (this.mapOpts.absolute) return DD;
          if (60 === DD.charCodeAt(0)) return DD;
          if (/^\w+:\/\//.test(DD)) return DD;
          let JD = this.memoizedPaths.get(DD);
          if (JD) return JD;
          let UD = this.opts.to ? FD(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (UD = FD(sD(UD, this.mapOpts.annotation)));
          let xD = kD(UD, DD);
          return this.memoizedPaths.set(DD, xD), xD
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((DD => {
              if (DD.source && DD.source.input.map) {
                let JD = DD.source.input.map;
                this.previousMaps.includes(JD) || this.previousMaps.push(JD)
              }
            }));
            else {
              let DD = new dD(this.originalCSS, this.opts);
              DD.map && this.previousMaps.push(DD.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let DD = {};
          if (this.root) this.root.walk((JD => {
            if (JD.source) {
              let FD = JD.source.input.from;
              if (FD && !DD[FD]) {
                DD[FD] = !0;
                let kD = this.usesFileUrls ? this.toFileUrl(FD) : this.toUrl(this.path(FD));
                this.map.setSourceContent(kD, JD.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let DD = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(DD, this.css)
          }
        }
        sourcePath(DD) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(DD.source.input.from) : this.toUrl(this.path(DD.source.input.from))
        }
        toBase64(DD) {
          return Buffer ? Buffer.from(DD).toString("base64") : window.btoa(unescape(encodeURIComponent(DD)))
        }
        toFileUrl(DD) {
          let JD = this.memoizedFileURLs.get(DD);
          if (JD) return JD;
          if (xD) {
            let JD = xD(DD).toString();
            return this.memoizedFileURLs.set(DD, JD), JD
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(DD) {
          let JD = this.memoizedURLs.get(DD);
          if (JD) return JD;
          "\\" === UD && (DD = DD.replace(/\\/g, "/"));
          let FD = encodeURI(DD).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(DD, FD), FD
        }
      }
    }

    function Ks() {
      if (Nk) return Mk;
      Nk = 1;
      let DD = Zs();
      class JD extends DD {
        constructor(DD) {
          super(DD), this.type = "comment"
        }
      }
      return Mk = JD, JD.default = JD, Mk
    }

    function Es() {
      if (Rk) return ak;
      Rk = 1;
      let DD, JD, FD, kD, {
          isClean: sD,
          my: UD
        } = Is(),
        xD = Vs(),
        dD = Ks(),
        uD = Zs();

      function pD(DD) {
        return DD.map((DD => (DD.nodes && (DD.nodes = pD(DD.nodes)), delete DD.source, DD)))
      }

      function zD(DD) {
        if (DD[sD] = !1, DD.proxyOf.nodes)
          for (let JD of DD.proxyOf.nodes) zD(JD)
      }
      class jD extends uD {
        append() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          for (let kD of JD) {
            let DD = this.normalize(kD, this.last);
            for (let JD of DD) this.proxyOf.nodes.push(JD)
          }
          return this.markDirty(), this
        }
        cleanRaws(DD) {
          if (super.cleanRaws(DD), this.nodes)
            for (let JD of this.nodes) JD.cleanRaws(DD)
        }
        each(DD) {
          if (!this.proxyOf.nodes) return;
          let JD, FD, kD = this.getIterator();
          for (; this.indexes[kD] < this.proxyOf.nodes.length && (JD = this.indexes[kD], FD = DD(this.proxyOf.nodes[JD], JD), !1 !== FD);) this.indexes[kD] += 1;
          return delete this.indexes[kD], FD
        }
        every(DD) {
          return this.nodes.every(DD)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let DD = this.lastEach;
          return this.indexes[DD] = 0, DD
        }
        getProxyProcessor() {
          return {
            get: (DD, JD) => "proxyOf" === JD ? DD : DD[JD] ? "each" === JD || "string" === typeof JD && JD.startsWith("walk") ? function() {
              for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
              return DD[JD](...kD.map((DD => "function" === typeof DD ? (JD, FD) => DD(JD.toProxy(), FD) : DD)))
            } : "every" === JD || "some" === JD ? FD => DD[JD]((function(DD) {
              for (var JD = arguments.length, kD = new Array(JD > 1 ? JD - 1 : 0), sD = 1; sD < JD; sD++) kD[sD - 1] = arguments[sD];
              return FD(DD.toProxy(), ...kD)
            })) : "root" === JD ? () => DD.root().toProxy() : "nodes" === JD ? DD.nodes.map((DD => DD.toProxy())) : "first" === JD || "last" === JD ? DD[JD].toProxy() : DD[JD] : DD[JD],
            set: (DD, JD, FD) => (DD[JD] === FD || (DD[JD] = FD, "name" !== JD && "params" !== JD && "selector" !== JD || DD.markDirty()), !0)
          }
        }
        index(DD) {
          return "number" === typeof DD ? DD : (DD.proxyOf && (DD = DD.proxyOf), this.proxyOf.nodes.indexOf(DD))
        }
        insertAfter(DD, JD) {
          let FD, kD = this.index(DD),
            sD = this.normalize(JD, this.proxyOf.nodes[kD]).reverse();
          kD = this.index(DD);
          for (let UD of sD) this.proxyOf.nodes.splice(kD + 1, 0, UD);
          for (let UD in this.indexes) FD = this.indexes[UD], kD < FD && (this.indexes[UD] = FD + sD.length);
          return this.markDirty(), this
        }
        insertBefore(DD, JD) {
          let FD, kD = this.index(DD),
            sD = 0 === kD && "prepend",
            UD = this.normalize(JD, this.proxyOf.nodes[kD], sD).reverse();
          kD = this.index(DD);
          for (let xD of UD) this.proxyOf.nodes.splice(kD, 0, xD);
          for (let xD in this.indexes) FD = this.indexes[xD], kD <= FD && (this.indexes[xD] = FD + UD.length);
          return this.markDirty(), this
        }
        normalize(kD, uD) {
          if ("string" === typeof kD) kD = pD(DD(kD).nodes);
          else if ("undefined" === typeof kD) kD = [];
          else if (Array.isArray(kD)) {
            kD = kD.slice(0);
            for (let DD of kD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if ("root" === kD.type && "document" !== this.type) {
            kD = kD.nodes.slice(0);
            for (let DD of kD) DD.parent && DD.parent.removeChild(DD, "ignore")
          } else if (kD.type) kD = [kD];
          else if (kD.prop) {
            if ("undefined" === typeof kD.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof kD.value && (kD.value = String(kD.value)), kD = [new xD(kD)]
          } else if (kD.selector) kD = [new JD(kD)];
          else if (kD.name) kD = [new FD(kD)];
          else {
            if (!kD.text) throw new Error("Unknown node type in node creation");
            kD = [new dD(kD)]
          }
          return kD.map((DD => (DD[UD] || jD.rebuild(DD), (DD = DD.proxyOf).parent && DD.parent.removeChild(DD), DD[sD] && zD(DD), "undefined" === typeof DD.raws.before && uD && "undefined" !== typeof uD.raws.before && (DD.raws.before = uD.raws.before.replace(/\S/g, "")), DD.parent = this.proxyOf, DD)))
        }
        prepend() {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          JD = JD.reverse();
          for (let kD of JD) {
            let DD = this.normalize(kD, this.first, "prepend").reverse();
            for (let JD of DD) this.proxyOf.nodes.unshift(JD);
            for (let JD in this.indexes) this.indexes[JD] = this.indexes[JD] + DD.length
          }
          return this.markDirty(), this
        }
        push(DD) {
          return DD.parent = this, this.proxyOf.nodes.push(DD), this
        }
        removeAll() {
          for (let DD of this.proxyOf.nodes) DD.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(DD) {
          let JD;
          DD = this.index(DD), this.proxyOf.nodes[DD].parent = void 0, this.proxyOf.nodes.splice(DD, 1);
          for (let FD in this.indexes) JD = this.indexes[FD], JD >= DD && (this.indexes[FD] = JD - 1);
          return this.markDirty(), this
        }
        replaceValues(DD, JD, FD) {
          return FD || (FD = JD, JD = {}), this.walkDecls((kD => {
            JD.props && !JD.props.includes(kD.prop) || JD.fast && !kD.value.includes(JD.fast) || (kD.value = kD.value.replace(DD, FD))
          })), this.markDirty(), this
        }
        some(DD) {
          return this.nodes.some(DD)
        }
        walk(DD) {
          return this.each(((JD, FD) => {
            let kD;
            try {
              kD = DD(JD, FD)
            } catch (sD) {
              throw JD.addToError(sD)
            }
            return !1 !== kD && JD.walk && (kD = JD.walk(DD)), kD
          }))
        }
        walkAtRules(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("atrule" === FD.type && DD.test(FD.name)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("atrule" === FD.type && FD.name === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("atrule" === DD.type) return JD(DD, FD)
          })))
        }
        walkComments(DD) {
          return this.walk(((JD, FD) => {
            if ("comment" === JD.type) return DD(JD, FD)
          }))
        }
        walkDecls(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("decl" === FD.type && DD.test(FD.prop)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("decl" === FD.type && FD.prop === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("decl" === DD.type) return JD(DD, FD)
          })))
        }
        walkRules(DD, JD) {
          return JD ? DD instanceof RegExp ? this.walk(((FD, kD) => {
            if ("rule" === FD.type && DD.test(FD.selector)) return JD(FD, kD)
          })) : this.walk(((FD, kD) => {
            if ("rule" === FD.type && FD.selector === DD) return JD(FD, kD)
          })) : (JD = DD, this.walk(((DD, FD) => {
            if ("rule" === DD.type) return JD(DD, FD)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return jD.registerParse = JD => {
        DD = JD
      }, jD.registerRule = DD => {
        JD = DD
      }, jD.registerAtRule = DD => {
        FD = DD
      }, jD.registerRoot = DD => {
        kD = DD
      }, ak = jD, jD.default = jD, jD.rebuild = DD => {
        "atrule" === DD.type ? Object.setPrototypeOf(DD, FD.prototype) : "rule" === DD.type ? Object.setPrototypeOf(DD, JD.prototype) : "decl" === DD.type ? Object.setPrototypeOf(DD, xD.prototype) : "comment" === DD.type ? Object.setPrototypeOf(DD, dD.prototype) : "root" === DD.type && Object.setPrototypeOf(DD, kD.prototype), DD[UD] = !0, DD.nodes && DD.nodes.forEach((DD => {
          jD.rebuild(DD)
        }))
      }, ak
    }

    function Ys() {
      if (gk) return Hk;
      gk = 1;
      let DD, JD, FD = Es();
      class kD extends FD {
        constructor(DD) {
          super({
            type: "document",
            ...DD
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new JD, this, FD).stringify()
        }
      }
      return kD.registerLazyResult = JD => {
        DD = JD
      }, kD.registerProcessor = DD => {
        JD = DD
      }, Hk = kD, kD.default = kD, Hk
    }

    function Ms() {
      if (Pk) return vk;
      Pk = 1;
      let DD = {};
      return vk = function(JD) {
        DD[JD] || (DD[JD] = !0, "undefined" !== typeof console && console.warn && console.warn(JD))
      }
    }

    function Ns() {
      if (Ok) return lk;
      Ok = 1;
      class DD {
        constructor(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = DD, JD.node && JD.node.source) {
            let DD = JD.node.rangeBy(JD);
            this.line = DD.start.line, this.column = DD.start.column, this.endLine = DD.end.line, this.endColumn = DD.end.column
          }
          for (let FD in JD) this[FD] = JD[FD]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return lk = DD, DD.default = DD, lk
    }

    function as() {
      if (Xk) return Qk;
      Xk = 1;
      let DD = Ns();
      class JD {
        constructor(DD, JD, FD) {
          this.processor = DD, this.messages = [], this.root = JD, this.opts = FD, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(JD) {
          let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          FD.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (FD.plugin = this.lastPlugin.postcssPlugin);
          let kD = new DD(JD, FD);
          return this.messages.push(kD), kD
        }
        warnings() {
          return this.messages.filter((DD => "warning" === DD.type))
        }
        get content() {
          return this.css
        }
      }
      return Qk = JD, JD.default = JD, Qk
    }

    function Rs() {
      if (Ds) return Ak;
      Ds = 1;
      let DD = Es();
      class JD extends DD {
        constructor(DD) {
          super(DD), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Ak = JD, JD.default = JD, DD.registerAtRule(JD), Ak
    }

    function Hs() {
      if (ks) return Fs;
      ks = 1;
      let DD, JD, FD = Es();
      class kD extends FD {
        constructor(DD) {
          super(DD), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(DD, JD, FD) {
          let kD = super.normalize(DD);
          if (JD)
            if ("prepend" === FD) this.nodes.length > 1 ? JD.raws.before = this.nodes[1].raws.before : delete JD.raws.before;
            else if (this.first !== JD)
            for (let sD of kD) sD.raws.before = JD.raws.before;
          return kD
        }
        removeChild(DD, JD) {
          let FD = this.index(DD);
          return !JD && 0 === FD && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[FD].raws.before), super.removeChild(DD)
        }
        toResult() {
          let FD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new DD(new JD, this, FD).stringify()
        }
      }
      return kD.registerLazyResult = JD => {
        DD = JD
      }, kD.registerProcessor = DD => {
        JD = DD
      }, Fs = kD, kD.default = kD, FD.registerRoot(kD), Fs
    }

    function os() {
      if (Us) return ss;
      Us = 1;
      let DD = {
        comma: JD => DD.split(JD, [","], !0),
        space: JD => DD.split(JD, [" ", "\n", "\t"]),
        split(DD, JD, FD) {
          let kD = [],
            sD = "",
            UD = !1,
            xD = 0,
            dD = !1,
            uD = "",
            pD = !1;
          for (let zD of DD) pD ? pD = !1 : "\\" === zD ? pD = !0 : dD ? zD === uD && (dD = !1) : '"' === zD || "'" === zD ? (dD = !0, uD = zD) : "(" === zD ? xD += 1 : ")" === zD ? xD > 0 && (xD -= 1) : 0 === xD && JD.includes(zD) && (UD = !0), UD ? ("" !== sD && kD.push(sD.trim()), sD = "", UD = !1) : sD += zD;
          return (FD || "" !== sD) && kD.push(sD.trim()), kD
        }
      };
      return ss = DD, DD.default = DD, ss
    }

    function gs() {
      if (ds) return xs;
      ds = 1;
      let DD = Es(),
        JD = os();
      class FD extends DD {
        constructor(DD) {
          super(DD), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return JD.comma(this.selector)
        }
        set selectors(DD) {
          let JD = this.selector ? this.selector.match(/,\s*/) : null,
            FD = JD ? JD[0] : "," + this.raw("between", "beforeOpen");
          this.selector = DD.join(FD)
        }
      }
      return xs = FD, FD.default = FD, DD.registerRule(FD), xs
    }

    function vs() {
      if (ps) return us;
      ps = 1;
      let DD = Vs(),
        JD = function() {
          if (Wk) return wk;
          Wk = 1;
          const DD = "'".charCodeAt(0),
            JD = '"'.charCodeAt(0),
            FD = "\\".charCodeAt(0),
            kD = "/".charCodeAt(0),
            sD = "\n".charCodeAt(0),
            UD = " ".charCodeAt(0),
            xD = "\f".charCodeAt(0),
            dD = "\t".charCodeAt(0),
            uD = "\r".charCodeAt(0),
            pD = "[".charCodeAt(0),
            zD = "]".charCodeAt(0),
            jD = "(".charCodeAt(0),
            tD = ")".charCodeAt(0),
            eD = "{".charCodeAt(0),
            yD = "}".charCodeAt(0),
            hD = ";".charCodeAt(0),
            rD = "*".charCodeAt(0),
            GD = ":".charCodeAt(0),
            BD = "@".charCodeAt(0),
            LD = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            SD = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            fD = /.[\r\n"'(/\\]/,
            nD = /[\da-f]/i;
          return wk = function(qD) {
            let ID, cD, CD, ZD, VD, bD, TD, iD, mD, KD, ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              YD = qD.css.valueOf(),
              MD = ED.ignoreErrors,
              ND = YD.length,
              aD = 0,
              RD = [],
              HD = [];

            function oD(DD) {
              throw qD.error("Unclosed " + DD, aD)
            }
            return {
              back: function(DD) {
                HD.push(DD)
              },
              endOfFile: function() {
                return 0 === HD.length && aD >= ND
              },
              nextToken: function(qD) {
                if (HD.length) return HD.pop();
                if (aD >= ND) return;
                let ED = !!qD && qD.ignoreUnclosed;
                switch (ID = YD.charCodeAt(aD), ID) {
                  case sD:
                  case UD:
                  case dD:
                  case uD:
                  case xD:
                    cD = aD;
                    do {
                      cD += 1, ID = YD.charCodeAt(cD)
                    } while (ID === UD || ID === sD || ID === dD || ID === uD || ID === xD);
                    KD = ["space", YD.slice(aD, cD)], aD = cD - 1;
                    break;
                  case pD:
                  case zD:
                  case eD:
                  case yD:
                  case GD:
                  case hD:
                  case tD: {
                    let DD = String.fromCharCode(ID);
                    KD = [DD, DD, aD];
                    break
                  }
                  case jD:
                    if (iD = RD.length ? RD.pop()[1] : "", mD = YD.charCodeAt(aD + 1), "url" === iD && mD !== DD && mD !== JD && mD !== UD && mD !== sD && mD !== dD && mD !== xD && mD !== uD) {
                      cD = aD;
                      do {
                        if (bD = !1, cD = YD.indexOf(")", cD + 1), -1 === cD) {
                          if (MD || ED) {
                            cD = aD;
                            break
                          }
                          oD("bracket")
                        }
                        for (TD = cD; YD.charCodeAt(TD - 1) === FD;) TD -= 1, bD = !bD
                      } while (bD);
                      KD = ["brackets", YD.slice(aD, cD + 1), aD, cD], aD = cD
                    } else cD = YD.indexOf(")", aD + 1), ZD = YD.slice(aD, cD + 1), -1 === cD || fD.test(ZD) ? KD = ["(", "(", aD] : (KD = ["brackets", ZD, aD, cD], aD = cD);
                    break;
                  case DD:
                  case JD:
                    CD = ID === DD ? "'" : '"', cD = aD;
                    do {
                      if (bD = !1, cD = YD.indexOf(CD, cD + 1), -1 === cD) {
                        if (MD || ED) {
                          cD = aD + 1;
                          break
                        }
                        oD("string")
                      }
                      for (TD = cD; YD.charCodeAt(TD - 1) === FD;) TD -= 1, bD = !bD
                    } while (bD);
                    KD = ["string", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  case BD:
                    LD.lastIndex = aD + 1, LD.test(YD), cD = 0 === LD.lastIndex ? YD.length - 1 : LD.lastIndex - 2, KD = ["at-word", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  case FD:
                    for (cD = aD, VD = !0; YD.charCodeAt(cD + 1) === FD;) cD += 1, VD = !VD;
                    if (ID = YD.charCodeAt(cD + 1), VD && ID !== kD && ID !== UD && ID !== sD && ID !== dD && ID !== uD && ID !== xD && (cD += 1, nD.test(YD.charAt(cD)))) {
                      for (; nD.test(YD.charAt(cD + 1));) cD += 1;
                      YD.charCodeAt(cD + 1) === UD && (cD += 1)
                    }
                    KD = ["word", YD.slice(aD, cD + 1), aD, cD], aD = cD;
                    break;
                  default:
                    ID === kD && YD.charCodeAt(aD + 1) === rD ? (cD = YD.indexOf("*/", aD + 2) + 1, 0 === cD && (MD || ED ? cD = YD.length : oD("comment")), KD = ["comment", YD.slice(aD, cD + 1), aD, cD], aD = cD) : (SD.lastIndex = aD + 1, SD.test(YD), cD = 0 === SD.lastIndex ? YD.length - 1 : SD.lastIndex - 2, KD = ["word", YD.slice(aD, cD + 1), aD, cD], RD.push(KD), aD = cD)
                }
                return aD++, KD
              },
              position: function() {
                return aD
              }
            }
          }, wk
        }(),
        FD = Ks(),
        kD = Rs(),
        sD = Hs(),
        UD = gs();
      const xD = {
        empty: !0,
        space: !0
      };
      return us = class {
        constructor(DD) {
          this.input = DD, this.root = new sD, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: DD,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(DD) {
          let JD, FD, sD, UD = new kD;
          UD.name = DD[1].slice(1), "" === UD.name && this.unnamedAtrule(UD, DD), this.init(UD, DD[2]);
          let xD = !1,
            dD = !1,
            uD = [],
            pD = [];
          for (; !this.tokenizer.endOfFile();) {
            if (JD = (DD = this.tokenizer.nextToken())[0], "(" === JD || "[" === JD ? pD.push("(" === JD ? ")" : "]") : "{" === JD && pD.length > 0 ? pD.push("}") : JD === pD[pD.length - 1] && pD.pop(), 0 === pD.length) {
              if (";" === JD) {
                UD.source.end = this.PB(DD[2]), UD.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === JD) {
                dD = !0;
                break
              }
              if ("}" === JD) {
                if (uD.length > 0) {
                  for (sD = uD.length - 1, FD = uD[sD]; FD && "space" === FD[0];) FD = uD[--sD];
                  FD && (UD.source.end = this.PB(FD[3] || FD[2]), UD.source.end.offset++)
                }
                this.end(DD);
                break
              }
              uD.push(DD)
            } else uD.push(DD);
            if (this.tokenizer.endOfFile()) {
              xD = !0;
              break
            }
          }
          UD.raws.between = this.spacesAndCommentsFromEnd(uD), uD.length ? (UD.raws.afterName = this.spacesAndCommentsFromStart(uD), this.raw(UD, "params", uD), xD && (DD = uD[uD.length - 1], UD.source.end = this.PB(DD[3] || DD[2]), UD.source.end.offset++, this.spaces = UD.raws.between, UD.raws.between = "")) : (UD.raws.afterName = "", UD.params = ""), dD && (UD.nodes = [], this.current = UD)
        }
        checkMissedSemicolon(DD) {
          let JD = this.colon(DD);
          if (!1 === JD) return;
          let FD, kD = 0;
          for (let sD = JD - 1; sD >= 0 && (FD = DD[sD], "space" === FD[0] || (kD += 1, 2 !== kD)); sD--);
          throw this.input.error("Missed semicolon", "word" === FD[0] ? FD[3] + 1 : FD[2])
        }
        colon(DD) {
          let JD, FD, kD, sD = 0;
          for (let [UD, xD] of DD.entries()) {
            if (JD = xD, FD = JD[0], "(" === FD && (sD += 1), ")" === FD && (sD -= 1), 0 === sD && ":" === FD) {
              if (kD) {
                if ("word" === kD[0] && "progid" === kD[1]) continue;
                return UD
              }
              this.doubleColon(JD)
            }
            kD = JD
          }
          return !1
        }
        comment(DD) {
          let JD = new FD;
          this.init(JD, DD[2]), JD.source.end = this.PB(DD[3] || DD[2]), JD.source.end.offset++;
          let kD = DD[1].slice(2, -2);
          if (/^\s*$/.test(kD)) JD.text = "", JD.raws.left = kD, JD.raws.right = "";
          else {
            let DD = kD.match(/^(\s*)([^]*\S)(\s*)$/);
            JD.text = DD[2], JD.raws.left = DD[1], JD.raws.right = DD[3]
          }
        }
        createTokenizer() {
          this.tokenizer = JD(this.input)
        }
        decl(JD, FD) {
          let kD = new DD;
          this.init(kD, JD[0][2]);
          let sD, UD = JD[JD.length - 1];
          for (";" === UD[0] && (this.semicolon = !0, JD.pop()), kD.source.end = this.PB(UD[3] || UD[2] || function(DD) {
              for (let JD = DD.length - 1; JD >= 0; JD--) {
                let FD = DD[JD],
                  kD = FD[3] || FD[2];
                if (kD) return kD
              }
            }(JD)), kD.source.end.offset++;
            "word" !== JD[0][0];) 1 === JD.length && this.unknownWord(JD), kD.raws.before += JD.shift()[1];
          for (kD.source.start = this.PB(JD[0][2]), kD.prop = ""; JD.length;) {
            let DD = JD[0][0];
            if (":" === DD || "space" === DD || "comment" === DD) break;
            kD.prop += JD.shift()[1]
          }
          for (kD.raws.between = ""; JD.length;) {
            if (sD = JD.shift(), ":" === sD[0]) {
              kD.raws.between += sD[1];
              break
            }
            "word" === sD[0] && /\w/.test(sD[1]) && this.unknownWord([sD]), kD.raws.between += sD[1]
          }
          "_" !== kD.prop[0] && "*" !== kD.prop[0] || (kD.raws.before += kD.prop[0], kD.prop = kD.prop.slice(1));
          let xD, dD = [];
          for (; JD.length && (xD = JD[0][0], "space" === xD || "comment" === xD);) dD.push(JD.shift());
          this.precheckMissedSemicolon(JD);
          for (let DD = JD.length - 1; DD >= 0; DD--) {
            if (sD = JD[DD], "!important" === sD[1].toLowerCase()) {
              kD.important = !0;
              let FD = this.stringFrom(JD, DD);
              FD = this.spacesFromEnd(JD) + FD, " !important" !== FD && (kD.raws.important = FD);
              break
            }
            if ("important" === sD[1].toLowerCase()) {
              let FD = JD.slice(0),
                sD = "";
              for (let JD = DD; JD > 0; JD--) {
                let DD = FD[JD][0];
                if (0 === sD.trim().indexOf("!") && "space" !== DD) break;
                sD = FD.pop()[1] + sD
              }
              0 === sD.trim().indexOf("!") && (kD.important = !0, kD.raws.important = sD, JD = FD)
            }
            if ("space" !== sD[0] && "comment" !== sD[0]) break
          }
          JD.some((DD => "space" !== DD[0] && "comment" !== DD[0])) && (kD.raws.between += dD.map((DD => DD[1])).join(""), dD = []), this.raw(kD, "value", dD.concat(JD), FD), kD.value.includes(":") && !FD && this.checkMissedSemicolon(JD)
        }
        doubleColon(DD) {
          throw this.input.error("Double colon", {
            offset: DD[2]
          }, {
            offset: DD[2] + DD[1].length
          })
        }
        emptyRule(DD) {
          let JD = new UD;
          this.init(JD, DD[2]), JD.selector = "", JD.raws.between = "", this.current = JD
        }
        end(DD) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PB(DD[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(DD)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PB(this.tokenizer.position())
        }
        freeSemicolon(DD) {
          if (this.spaces += DD[1], this.current.nodes) {
            let DD = this.current.nodes[this.current.nodes.length - 1];
            DD && "rule" === DD.type && !DD.raws.ownSemicolon && (DD.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PB(DD) {
          let JD = this.input.fromOffset(DD);
          return {
            column: JD.col,
            line: JD.line,
            offset: DD
          }
        }
        init(DD, JD) {
          this.current.push(DD), DD.source = {
            input: this.input,
            start: this.PB(JD)
          }, DD.raws.before = this.spaces, this.spaces = "", "comment" !== DD.type && (this.semicolon = !1)
        }
        other(DD) {
          let JD = !1,
            FD = null,
            kD = !1,
            sD = null,
            UD = [],
            xD = DD[1].startsWith("--"),
            dD = [],
            uD = DD;
          for (; uD;) {
            if (FD = uD[0], dD.push(uD), "(" === FD || "[" === FD) sD || (sD = uD), UD.push("(" === FD ? ")" : "]");
            else if (xD && kD && "{" === FD) sD || (sD = uD), UD.push("}");
            else if (0 === UD.length) {
              if (";" === FD) {
                if (kD) return void this.decl(dD, xD);
                break
              }
              if ("{" === FD) return void this.rule(dD);
              if ("}" === FD) {
                this.tokenizer.back(dD.pop()), JD = !0;
                break
              }
              ":" === FD && (kD = !0)
            } else FD === UD[UD.length - 1] && (UD.pop(), 0 === UD.length && (sD = null));
            uD = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (JD = !0), UD.length > 0 && this.unclosedBracket(sD), JD && kD) {
            if (!xD)
              for (; dD.length && (uD = dD[dD.length - 1][0], "space" === uD || "comment" === uD);) this.tokenizer.back(dD.pop());
            this.decl(dD, xD)
          } else this.unknownWord(dD)
        }
        parse() {
          let DD;
          for (; !this.tokenizer.endOfFile();) switch (DD = this.tokenizer.nextToken(), DD[0]) {
            case "space":
              this.spaces += DD[1];
              break;
            case ";":
              this.freeSemicolon(DD);
              break;
            case "}":
              this.end(DD);
              break;
            case "comment":
              this.comment(DD);
              break;
            case "at-word":
              this.atrule(DD);
              break;
            case "{":
              this.emptyRule(DD);
              break;
            default:
              this.other(DD)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(DD, JD, FD, kD) {
          let sD, UD, dD, uD, pD = FD.length,
            zD = "",
            jD = !0;
          for (let tD = 0; tD < pD; tD += 1) sD = FD[tD], UD = sD[0], "space" !== UD || tD !== pD - 1 || kD ? "comment" === UD ? (uD = FD[tD - 1] ? FD[tD - 1][0] : "empty", dD = FD[tD + 1] ? FD[tD + 1][0] : "empty", xD[uD] || xD[dD] || "," === zD.slice(-1) ? jD = !1 : zD += sD[1]) : zD += sD[1] : jD = !1;
          if (!jD) {
            let kD = FD.reduce(((DD, JD) => DD + JD[1]), "");
            DD.raws[JD] = {
              raw: kD,
              value: zD
            }
          }
          DD[JD] = zD
        }
        rule(DD) {
          DD.pop();
          let JD = new UD;
          this.init(JD, DD[0][2]), JD.raws.between = this.spacesAndCommentsFromEnd(DD), this.raw(JD, "selector", DD), this.current = JD
        }
        spacesAndCommentsFromEnd(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[DD.length - 1][0], "space" === JD || "comment" === JD);) FD = DD.pop()[1] + FD;
          return FD
        }
        spacesAndCommentsFromStart(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[0][0], "space" === JD || "comment" === JD);) FD += DD.shift()[1];
          return FD
        }
        spacesFromEnd(DD) {
          let JD, FD = "";
          for (; DD.length && (JD = DD[DD.length - 1][0], "space" === JD);) FD = DD.pop()[1] + FD;
          return FD
        }
        stringFrom(DD, JD) {
          let FD = "";
          for (let kD = JD; kD < DD.length; kD++) FD += DD[kD][1];
          return DD.splice(JD, DD.length - JD), FD
        }
        unclosedBlock() {
          let DD = this.current.source.start;
          throw this.input.error("Unclosed block", DD.line, DD.column)
        }
        unclosedBracket(DD) {
          throw this.input.error("Unclosed bracket", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unexpectedClose(DD) {
          throw this.input.error("Unexpected }", {
            offset: DD[2]
          }, {
            offset: DD[2] + 1
          })
        }
        unknownWord(DD) {
          throw this.input.error("Unknown word", {
            offset: DD[0][2]
          }, {
            offset: DD[0][2] + DD[0][1].length
          })
        }
        unnamedAtrule(DD, JD) {
          throw this.input.error("At-rule without name", {
            offset: JD[2]
          }, {
            offset: JD[2] + JD[1].length
          })
        }
      }
    }

    function Ps() {
      if (ts) return zs;
      ts = 1;
      let DD = Es(),
        JD = vs(),
        FD = is();

      function kD(DD, kD) {
        let sD = new FD(DD, kD),
          UD = new JD(sD);
        try {
          UD.parse()
        } catch (xD) {
          throw xD
        }
        return UD.root
      }
      return zs = kD, kD.default = kD, DD.registerParse(kD), zs
    }

    function ls() {
      if (ys) return es;
      ys = 1;
      let {
        isClean: DD,
        my: JD
      } = Is(), FD = ms(), kD = Cs(), sD = Es(), UD = Ys(), xD = (Ms(), as()), dD = Ps(), uD = Hs();
      const pD = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        zD = {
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
        jD = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function tD(DD) {
        return "object" === typeof DD && "function" === typeof DD.then
      }

      function eD(DD) {
        let JD = !1,
          FD = pD[DD.type];
        return "decl" === DD.type ? JD = DD.prop.toLowerCase() : "atrule" === DD.type && (JD = DD.name.toLowerCase()), JD && DD.append ? [FD, FD + "-" + JD, 0, FD + "Exit", FD + "Exit-" + JD] : JD ? [FD, FD + "-" + JD, FD + "Exit", FD + "Exit-" + JD] : DD.append ? [FD, 0, FD + "Exit"] : [FD, FD + "Exit"]
      }

      function yD(DD) {
        let JD;
        return JD = "document" === DD.type ? ["Document", 0, "DocumentExit"] : "root" === DD.type ? ["Root", 0, "RootExit"] : eD(DD), {
          eventIndex: 0,
          events: JD,
          iterator: 0,
          node: DD,
          visitorIndex: 0,
          visitors: []
        }
      }

      function hD(JD) {
        return JD[DD] = !1, JD.nodes && JD.nodes.forEach((DD => hD(DD))), JD
      }
      let rD = {};
      class GD {
        constructor(DD, FD, kD) {
          let UD;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof FD || null === FD || "root" !== FD.type && "document" !== FD.type)
            if (FD instanceof GD || FD instanceof xD) UD = hD(FD.root), FD.map && ("undefined" === typeof kD.map && (kD.map = {}), kD.map.inline || (kD.map.inline = !1), kD.map.prev = FD.map);
            else {
              let DD = dD;
              kD.syntax && (DD = kD.syntax.parse), kD.parser && (DD = kD.parser), DD.parse && (DD = DD.parse);
              try {
                UD = DD(FD, kD)
              } catch (uD) {
                this.processed = !0, this.error = uD
              }
              UD && !UD[JD] && sD.rebuild(UD)
            }
          else UD = hD(FD);
          this.result = new xD(DD, UD, kD), this.helpers = {
            ...rD,
            postcss: rD,
            result: this.result
          }, this.plugins = this.processor.plugins.map((DD => "object" === typeof DD && DD.prepare ? {
            ...DD,
            ...DD.prepare(this.result)
          } : DD))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (DD) {
          return this.async().catch(DD)
        } finally(DD) {
          return this.async().then(DD, DD)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(DD, JD) {
          let FD = this.result.lastPlugin;
          try {
            JD && JD.addToError(DD), this.error = DD, "CssSyntaxError" !== DD.name || DD.plugin ? FD.postcssVersion : (DD.plugin = FD.postcssPlugin, DD.setMessage())
          } catch (kD) {
            console && console.error && console.error(kD)
          }
          return DD
        }
        prepareVisitors() {
          this.listeners = {};
          let DD = (DD, JD, FD) => {
            this.listeners[JD] || (this.listeners[JD] = []), this.listeners[JD].push([DD, FD])
          };
          for (let JD of this.plugins)
            if ("object" === typeof JD)
              for (let FD in JD) {
                if (!zD[FD] && /^[A-Z]/.test(FD)) throw new Error(`Unknown event ${FD} in ${JD.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!jD[FD])
                  if ("object" === typeof JD[FD])
                    for (let kD in JD[FD]) DD(JD, "*" === kD ? FD : FD + "-" + kD.toLowerCase(), JD[FD][kD]);
                  else "function" === typeof JD[FD] && DD(JD, FD, JD[FD])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let DD = 0; DD < this.plugins.length; DD++) {
            let FD = this.plugins[DD],
              kD = this.runOnRoot(FD);
            if (tD(kD)) try {
              await kD
            } catch (JD) {
              throw this.handleError(JD)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JD = this.result.root;
            for (; !JD[DD];) {
              JD[DD] = !0;
              let kD = [yD(JD)];
              for (; kD.length > 0;) {
                let DD = this.visitTick(kD);
                if (tD(DD)) try {
                  await DD
                } catch (FD) {
                  let DD = kD[kD.length - 1].node;
                  throw this.handleError(FD, DD)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [DD, kD] of this.listeners.OnceExit) {
                this.result.lastPlugin = DD;
                try {
                  if ("document" === JD.type) {
                    let DD = JD.nodes.map((DD => kD(DD, this.helpers)));
                    await Promise.all(DD)
                  } else await kD(JD, this.helpers)
                } catch (FD) {
                  throw this.handleError(FD)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(DD) {
          this.result.lastPlugin = DD;
          try {
            if ("object" === typeof DD && DD.Once) {
              if ("document" === this.result.root.type) {
                let JD = this.result.root.nodes.map((JD => DD.Once(JD, this.helpers)));
                return tD(JD[0]) ? Promise.all(JD) : JD
              }
              return DD.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof DD) return DD(this.result.root, this.result)
          } catch (JD) {
            throw this.handleError(JD)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let DD = this.result.opts,
            JD = kD;
          DD.syntax && (JD = DD.syntax.stringify), DD.stringifier && (JD = DD.stringifier), JD.stringify && (JD = JD.stringify);
          let sD = new FD(JD, this.result.root, this.result.opts).generate();
          return this.result.css = sD[0], this.result.map = sD[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let DD of this.plugins) {
            if (tD(this.runOnRoot(DD))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let JD = this.result.root;
            for (; !JD[DD];) JD[DD] = !0, this.walkSync(JD);
            if (this.listeners.OnceExit)
              if ("document" === JD.type)
                for (let DD of JD.nodes) this.visitSync(this.listeners.OnceExit, DD);
              else this.visitSync(this.listeners.OnceExit, JD)
          }
          return this.result
        }
        then(DD, JD) {
          return this.async().then(DD, JD)
        }
        toString() {
          return this.css
        }
        visitSync(DD, JD) {
          for (let [kD, sD] of DD) {
            let DD;
            this.result.lastPlugin = kD;
            try {
              DD = sD(JD, this.helpers)
            } catch (FD) {
              throw this.handleError(FD, JD.proxyOf)
            }
            if ("root" !== JD.type && "document" !== JD.type && !JD.parent) return !0;
            if (tD(DD)) throw this.getAsyncError()
          }
        }
        visitTick(JD) {
          let FD = JD[JD.length - 1],
            {
              node: kD,
              visitors: sD
            } = FD;
          if ("root" !== kD.type && "document" !== kD.type && !kD.parent) return void JD.pop();
          if (sD.length > 0 && FD.visitorIndex < sD.length) {
            let [DD, JD] = sD[FD.visitorIndex];
            FD.visitorIndex += 1, FD.visitorIndex === sD.length && (FD.visitors = [], FD.visitorIndex = 0), this.result.lastPlugin = DD;
            try {
              return JD(kD.toProxy(), this.helpers)
            } catch (xD) {
              throw this.handleError(xD, kD)
            }
          }
          if (0 !== FD.iterator) {
            let sD, UD = FD.iterator;
            for (; sD = kD.nodes[kD.indexes[UD]];)
              if (kD.indexes[UD] += 1, !sD[DD]) return sD[DD] = !0, void JD.push(yD(sD));
            FD.iterator = 0, delete kD.indexes[UD]
          }
          let UD = FD.events;
          for (; FD.eventIndex < UD.length;) {
            let JD = UD[FD.eventIndex];
            if (FD.eventIndex += 1, 0 === JD) return void(kD.nodes && kD.nodes.length && (kD[DD] = !0, FD.iterator = kD.getIterator()));
            if (this.listeners[JD]) return void(FD.visitors = this.listeners[JD])
          }
          JD.pop()
        }
        walkSync(JD) {
          JD[DD] = !0;
          let FD = eD(JD);
          for (let kD of FD)
            if (0 === kD) JD.nodes && JD.each((JD => {
              JD[DD] || this.walkSync(JD)
            }));
            else {
              let DD = this.listeners[kD];
              if (DD && this.visitSync(DD, JD.toProxy())) return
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
      return GD.registerPostcss = DD => {
        rD = DD
      }, es = GD, GD.default = GD, uD.registerLazyResult(GD), UD.registerLazyResult(GD), es
    }

    function Os() {
      if (Bs) return Gs;
      Bs = 1;
      let DD = function() {
          if (rs) return hs;
          rs = 1;
          let DD = ms(),
            JD = Cs(),
            FD = (Ms(), Ps());
          const kD = as();
          class sD {
            constructor(FD, sD, UD) {
              let xD;
              sD = sD.toString(), this.stringified = !1, this._processor = FD, this._css = sD, this._opts = UD, this._map = void 0;
              let dD = JD;
              this.result = new kD(this._processor, xD, this._opts), this.result.css = sD;
              let uD = this;
              Object.defineProperty(this.result, "root", {
                get: () => uD.root
              });
              let pD = new DD(dD, xD, this._opts, sD);
              if (pD.isMap()) {
                let [DD, JD] = pD.generate();
                DD && (this.result.css = DD), JD && (this.result.map = JD)
              } else pD.clearAnnotation(), this.result.css = pD.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (DD) {
              return this.async().catch(DD)
            } finally(DD) {
              return this.async().then(DD, DD)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(DD, JD) {
              return this.async().then(DD, JD)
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
              let DD, JD = FD;
              try {
                DD = JD(this._css, this._opts)
              } catch (kD) {
                this.error = kD
              }
              if (this.error) throw this.error;
              return this._root = DD, DD
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return hs = sD, sD.default = sD, hs
        }(),
        JD = ls(),
        FD = Ys(),
        kD = Hs();
      class sD {
        constructor() {
          let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(DD)
        }
        normalize(DD) {
          let JD = [];
          for (let FD of DD)
            if (!0 === FD.postcss ? FD = FD() : FD.postcss && (FD = FD.postcss), "object" === typeof FD && Array.isArray(FD.plugins)) JD = JD.concat(FD.plugins);
            else if ("object" === typeof FD && FD.postcssPlugin) JD.push(FD);
          else if ("function" === typeof FD) JD.push(FD);
          else {
            if ("object" !== typeof FD || !FD.parse && !FD.stringify) throw new Error(FD + " is not a PostCSS plugin")
          }
          return JD
        }
        process(FD) {
          let kD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || kD.parser || kD.stringifier || kD.syntax ? new JD(this, FD, kD) : new DD(this, FD, kD)
        }
        use(DD) {
          return this.plugins = this.plugins.concat(this.normalize([DD])), this
        }
      }
      return Gs = sD, sD.default = sD, kD.registerProcessor(sD), FD.registerProcessor(sD), Gs
    }
    const Qs = zk(function() {
      if (ns) return fs;
      ns = 1;
      let DD = Bk(),
        JD = Vs(),
        FD = ls(),
        kD = Es(),
        sD = Os(),
        UD = Cs(),
        xD = function() {
          if (Ss) return Ls;
          Ss = 1;
          let DD = Vs(),
            JD = Ts(),
            FD = Ks(),
            kD = Rs(),
            sD = is(),
            UD = Hs(),
            xD = gs();

          function dD(uD, pD) {
            if (Array.isArray(uD)) return uD.map((DD => dD(DD)));
            let {
              inputs: zD,
              ...jD
            } = uD;
            if (zD) {
              pD = [];
              for (let DD of zD) {
                let FD = {
                  ...DD,
                  __proto__: sD.prototype
                };
                FD.map && (FD.map = {
                  ...FD.map,
                  __proto__: JD.prototype
                }), pD.push(FD)
              }
            }
            if (jD.nodes && (jD.nodes = uD.nodes.map((DD => dD(DD, pD)))), jD.source) {
              let {
                inputId: DD,
                ...JD
              } = jD.source;
              jD.source = JD, null != DD && (jD.source.input = pD[DD])
            }
            if ("root" === jD.type) return new UD(jD);
            if ("decl" === jD.type) return new DD(jD);
            if ("rule" === jD.type) return new xD(jD);
            if ("comment" === jD.type) return new FD(jD);
            if ("atrule" === jD.type) return new kD(jD);
            throw new Error("Unknown node type: " + uD.type)
          }
          return Ls = dD, dD.default = dD, Ls
        }(),
        dD = Ys(),
        uD = Ns(),
        pD = Ks(),
        zD = Rs(),
        jD = as(),
        tD = is(),
        eD = Ps(),
        yD = os(),
        hD = gs(),
        rD = Hs(),
        GD = Zs();

      function BD() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        return 1 === JD.length && Array.isArray(JD[0]) && (JD = JD[0]), new sD(JD)
      }
      return BD.plugin = function(DD, JD) {
        let FD, kD = !1;

        function UD() {
          console && console.warn && !kD && (kD = !0, console.warn(DD + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(DD + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let FD = JD(...arguments);
          return FD.postcssPlugin = DD, FD.postcssVersion = (new sD).version, FD
        }
        return Object.defineProperty(UD, "postcss", {
          get: () => (FD || (FD = UD()), FD)
        }), UD.process = function(DD, JD, FD) {
          return BD([UD(FD)]).process(DD, JD)
        }, UD
      }, BD.stringify = UD, BD.parse = eD, BD.fromJSON = xD, BD.list = yD, BD.comment = DD => new pD(DD), BD.atRule = DD => new zD(DD), BD.decl = DD => new JD(DD), BD.rule = DD => new hD(DD), BD.root = DD => new rD(DD), BD.document = DD => new dD(DD), BD.CssSyntaxError = DD, BD.Declaration = JD, BD.NkD = kD, BD.Processor = sD, BD.Document = dD, BD.Comment = pD, BD.Warning = uD, BD.AtRule = zD, BD.Result = jD, BD.Input = tD, BD.Rule = hD, BD.Root = rD, BD.Node = GD, FD.registerPostcss(BD), fs = BD, BD.default = BD, fs
    }());
    Qs.stringify, Qs.fromJSON, Qs.plugin, Qs.parse, Qs.list, Qs.document, Qs.comment, Qs.atRule, Qs.rule, Qs.decl, Qs.root, Qs.CssSyntaxError, Qs.Declaration, Qs.NkD, Qs.Processor, Qs.Document, Qs.Comment, Qs.Warning, Qs.AtRule, Qs.Result, Qs.Input, Qs.Rule, Qs.Root, Qs.Node;
    var Xs = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(Xs || {});

    function ws(DD) {
      const JD = [];
      for (const FD in DD) {
        const kD = DD[FD];
        if ("string" !== typeof kD) continue;
        const sD = FU(FD);
        JD.push(`${sD}: ${kD};`)
      }
      return JD.join(" ")
    }
    const Ws = /-([a-z])/g,
      As = /^--[a-zA-Z0-9-]+$/,
      DU = DD => As.test(DD) ? DD : DD.replace(Ws, ((DD, JD) => JD ? JD.toUpperCase() : "")),
      JU = /\B([A-Z])/g,
      FU = DD => DD.replace(JU, "-$1").toLowerCase();
    class kU {
      constructor() {
        xk(this, "parentElement", null), xk(this, "parentNode", null), xk(this, "ownerDocument"), xk(this, "firstChild", null), xk(this, "lastChild", null), xk(this, "previousSibling", null), xk(this, "nextSibling", null), xk(this, "ELEMENT_NODE", 1), xk(this, "TEXT_NODE", 3), xk(this, "nodeType"), xk(this, "nodeName"), xk(this, "RRNodeType")
      }
      get childNodes() {
        const DD = [];
        let JD = this.firstChild;
        for (; JD;) DD.push(JD), JD = JD.nextSibling;
        return DD
      }
      contains(DD) {
        if (!(DD instanceof kU)) return !1;
        if (DD.ownerDocument !== this.ownerDocument) return !1;
        if (DD === this) return !0;
        for (; DD.parentNode;) {
          if (DD.parentNode === this) return !0;
          DD = DD.parentNode
        }
        return !1
      }
      appendChild(DD) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(DD, JD) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(DD) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class sU extends kU {
      constructor() {
        for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
        super(JD), xk(this, "nodeType", 9), xk(this, "nodeName", "#document"), xk(this, "compatMode", "CSS1Compat"), xk(this, "RRNodeType", Xs.Document), xk(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((DD => DD.RRNodeType === Xs.Element && "HTML" === DD.tagName)) || null
      }
      get body() {
        var DD;
        return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Xs.Element && "BODY" === DD.tagName))) || null
      }
      get head() {
        var DD;
        return (null == (DD = this.documentElement) ? void 0 : DD.childNodes.find((DD => DD.RRNodeType === Xs.Element && "HEAD" === DD.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(DD) {
        const JD = DD.RRNodeType;
        if ((JD === Xs.Element || JD === Xs.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === JD))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${JD===Xs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const FD = eU(this, DD);
        return FD.parentElement = null, FD
      }
      insertBefore(DD, JD) {
        const FD = DD.RRNodeType;
        if ((FD === Xs.Element || FD === Xs.DocumentType) && this.childNodes.some((DD => DD.RRNodeType === FD))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${FD===Xs.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const kD = yU(this, DD, JD);
        return kD.parentElement = null, kD
      }
      removeChild(DD) {
        return hU(this, DD)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(DD) {
        let JD;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === DD ? JD = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === DD && (JD = "-//W3C//DTD HTML 4.0 Transitional//EN"), JD) {
          const DD = this.createDocumentType("html", JD, "");
          this.open(), this.appendChild(DD)
        }
      }
      createDocument(DD, JD, FD) {
        return new sU
      }
      createDocumentType(DD, JD, FD) {
        const kD = new UU(DD, JD, FD);
        return kD.ownerDocument = this, kD
      }
      createElement(DD) {
        const JD = new xU(DD);
        return JD.ownerDocument = this, JD
      }
      createElementNS(DD, JD) {
        return this.createElement(JD)
      }
      createTextNode(DD) {
        const JD = new pU(DD);
        return JD.ownerDocument = this, JD
      }
      createComment(DD) {
        const JD = new zU(DD);
        return JD.ownerDocument = this, JD
      }
      createCDATASection(DD) {
        const JD = new jU(DD);
        return JD.ownerDocument = this, JD
      }
      toString() {
        return "RRDocument"
      }
    }
    class UU extends kU {
      constructor(DD, JD, FD) {
        super(), xk(this, "nodeType", 10), xk(this, "RRNodeType", Xs.DocumentType), xk(this, "name"), xk(this, "publicId"), xk(this, "systemId"), xk(this, "textContent", null), this.name = DD, this.publicId = JD, this.systemId = FD, this.nodeName = DD
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class xU extends kU {
      constructor(DD) {
        super(), xk(this, "nodeType", 1), xk(this, "RRNodeType", Xs.Element), xk(this, "tagName"), xk(this, "attributes", {}), xk(this, "shadowRoot", null), xk(this, "scrollLeft"), xk(this, "scrollTop"), this.tagName = DD.toUpperCase(), this.nodeName = DD.toUpperCase()
      }
      get textContent() {
        let DD = "";
        return this.childNodes.forEach((JD => DD += JD.textContent)), DD
      }
      set textContent(DD) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(DD))
      }
      get classList() {
        return new tU(this.attributes.class, (DD => {
          this.attributes.class = DD
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const DD = this.attributes.style ? function(DD) {
            const JD = {},
              FD = /:(.+)/;
            return DD.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(DD) {
              if (DD) {
                const kD = DD.split(FD);
                kD.length > 1 && (JD[DU(kD[0].trim())] = kD[1].trim())
              }
            })), JD
          }(this.attributes.style) : {},
          JD = /\B([A-Z])/g;
        return DD.setProperty = (FD, kD, sD) => {
          if (JD.test(FD)) return;
          const UD = DU(FD);
          kD ? DD[UD] = kD : delete DD[UD], "important" === sD && (DD[UD] += " !important"), this.attributes.style = ws(DD)
        }, DD.removeProperty = FD => {
          if (JD.test(FD)) return "";
          const kD = DU(FD),
            sD = DD[kD] || "";
          return delete DD[kD], this.attributes.style = ws(DD), sD
        }, DD
      }
      getAttribute(DD) {
        return void 0 === this.attributes[DD] ? null : this.attributes[DD]
      }
      setAttribute(DD, JD) {
        this.attributes[DD] = JD
      }
      setAttributeNS(DD, JD, FD) {
        this.setAttribute(JD, FD)
      }
      removeAttribute(DD) {
        delete this.attributes[DD]
      }
      appendChild(DD) {
        return eU(this, DD)
      }
      insertBefore(DD, JD) {
        return yU(this, DD, JD)
      }
      removeChild(DD) {
        return hU(this, DD)
      }
      attachShadow(DD) {
        const JD = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = JD, JD
      }
      dispatchEvent(DD) {
        return !0
      }
      toString() {
        let DD = "";
        for (const JD in this.attributes) DD += `${JD}="${this.attributes[JD]}" `;
        return `${this.tagName} ${DD}`
      }
    }
    class dU extends xU {
      constructor() {
        super(...arguments), xk(this, "currentTime"), xk(this, "volume"), xk(this, "paused"), xk(this, "muted"), xk(this, "playbackRate"), xk(this, "loop")
      }
      attachShadow(DD) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class uU extends xU {
      constructor() {
        super(...arguments), xk(this, "tagName", "DIALOG"), xk(this, "nodeName", "DIALOG")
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
    class pU extends kU {
      constructor(DD) {
        super(), xk(this, "nodeType", 3), xk(this, "nodeName", "#text"), xk(this, "RRNodeType", Xs.Text), xk(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class zU extends kU {
      constructor(DD) {
        super(), xk(this, "nodeType", 8), xk(this, "nodeName", "#comment"), xk(this, "RRNodeType", Xs.Comment), xk(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class jU extends kU {
      constructor(DD) {
        super(), xk(this, "nodeName", "#cdata-section"), xk(this, "nodeType", 4), xk(this, "RRNodeType", Xs.CDATA), xk(this, "data"), this.data = DD
      }
      get textContent() {
        return this.data
      }
      set textContent(DD) {
        this.data = DD
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class tU {
      constructor(DD, JD) {
        var FD = this;
        if (xk(this, "onChange"), xk(this, "classes", []), xk(this, "add", (function() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            for (const sD of JD) {
              const DD = String(sD);
              FD.classes.indexOf(DD) >= 0 || FD.classes.push(DD)
            }
            FD.onChange && FD.onChange(FD.classes.join(" "))
          })), xk(this, "remove", (function() {
            for (var DD = arguments.length, JD = new Array(DD), kD = 0; kD < DD; kD++) JD[kD] = arguments[kD];
            FD.classes = FD.classes.filter((DD => -1 === JD.indexOf(DD))), FD.onChange && FD.onChange(FD.classes.join(" "))
          })), DD) {
          const JD = DD.trim().split(/\s+/);
          this.classes.push(...JD)
        }
        this.onChange = JD
      }
    }

    function eU(DD, JD) {
      return JD.parentNode && JD.parentNode.removeChild(JD), DD.lastChild ? (DD.lastChild.nextSibling = JD, JD.previousSibling = DD.lastChild) : (DD.firstChild = JD, JD.previousSibling = null), DD.lastChild = JD, JD.nextSibling = null, JD.parentNode = DD, JD.parentElement = DD, JD.ownerDocument = DD.ownerDocument, JD
    }

    function yU(DD, JD, FD) {
      if (!FD) return eU(DD, JD);
      if (FD.parentNode !== DD) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return JD === FD || (JD.parentNode && JD.parentNode.removeChild(JD), JD.previousSibling = FD.previousSibling, FD.previousSibling = JD, JD.nextSibling = FD, JD.previousSibling ? JD.previousSibling.nextSibling = JD : DD.firstChild = JD, JD.parentElement = DD, JD.parentNode = DD, JD.ownerDocument = DD.ownerDocument), JD
    }

    function hU(DD, JD) {
      if (JD.parentNode !== DD) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return JD.previousSibling ? JD.previousSibling.nextSibling = JD.nextSibling : DD.firstChild = JD.nextSibling, JD.nextSibling ? JD.nextSibling.previousSibling = JD.previousSibling : DD.lastChild = JD.previousSibling, JD.previousSibling = null, JD.nextSibling = null, JD.parentElement = null, JD.parentNode = null, JD
    }
    var rU = (DD => (DD[DD.PLACEHOLDER = 0] = "PLACEHOLDER", DD[DD.ELEMENT_NODE = 1] = "ELEMENT_NODE", DD[DD.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", DD[DD.TEXT_NODE = 3] = "TEXT_NODE", DD[DD.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", DD[DD.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", DD[DD.ENTITY_NODE = 6] = "ENTITY_NODE", DD[DD.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", DD[DD.COMMENT_NODE = 8] = "COMMENT_NODE", DD[DD.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", DD[DD.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", DD[DD.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", DD))(rU || {});
    const GU = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      BU = {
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
    let LU = null;

    function SU(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JD.mirror || JD.ownerDocument.mirror;
      DD = function(DD, JD, FD, kD) {
          var sD;
          FD.afterAppend && !LU && (LU = new WeakSet, setTimeout((() => {
            LU = null
          }), 0));
          if (!qU(DD, JD)) {
            const UD = nU(JD, FD.mirror, kD);
            null == (sD = DD.parentNode) || sD.replaceChild(UD, DD), DD = UD
          }
          switch (JD.RRNodeType) {
            case Xs.Document:
              if (!IU(DD, JD, FD.mirror, kD)) {
                const sD = kD.getMeta(JD);
                sD && (FD.mirror.removeNodeFromMap(DD), DD.close(), DD.open(), FD.mirror.add(DD, sD), null == LU || LU.add(DD))
              }
              break;
            case Xs.Element: {
              const sD = DD,
                UD = JD;
              switch (UD.tagName) {
                case "IFRAME": {
                  const sD = DD.contentDocument;
                  if (!sD) break;
                  SU(sD, JD.contentDocument, FD, kD);
                  break
                }
              }
              UD.shadowRoot && (sD.shadowRoot || sD.attachShadow({
                  mode: "open"
                }), fU(sD.shadowRoot, UD.shadowRoot, FD, kD)),
                function(DD, JD, FD) {
                  const kD = DD.attributes,
                    sD = JD.attributes;
                  for (const xD in sD) {
                    const kD = sD[xD],
                      dD = FD.getMeta(JD);
                    if ((null == dD ? void 0 : dD.isSVG) && GU[xD]) DD.setAttributeNS(GU[xD], xD, kD);
                    else if ("CANVAS" === JD.tagName && "rr_dataURL" === xD) {
                      const JD = document.createElement("img");
                      JD.src = kD, JD.onload = () => {
                        const FD = DD.getContext("2d");
                        FD && FD.drawImage(JD, 0, 0, JD.width, JD.height)
                      }
                    } else {
                      if ("IFRAME" === JD.tagName && "srcdoc" === xD) continue;
                      try {
                        DD.setAttribute(xD, kD)
                      } catch (UD) {
                        console.warn(UD)
                      }
                    }
                  }
                  for (const {
                      name: xD
                    }
                    of Array.from(kD)) xD in sD || DD.removeAttribute(xD);
                  JD.scrollLeft && (DD.scrollLeft = JD.scrollLeft), JD.scrollTop && (DD.scrollTop = JD.scrollTop)
                }(sD, UD, kD);
              break
            }
          }
          return DD
        }(DD, JD, FD, kD), fU(DD, JD, FD, kD),
        function(DD, JD, FD) {
          var kD;
          switch (JD.RRNodeType) {
            case Xs.Document: {
              const DD = JD.scrollData;
              DD && FD.applyScroll(DD, !0);
              break
            }
            case Xs.Element: {
              const kD = DD,
                UD = JD;
              switch (UD.scrollData && FD.applyScroll(UD.scrollData, !0), UD.inputData && FD.applyInput(UD.inputData), UD.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const JD = DD,
                    FD = UD;
                  void 0 !== FD.paused && (FD.paused ? JD.pause() : JD.play()), void 0 !== FD.muted && (JD.muted = FD.muted), void 0 !== FD.volume && (JD.volume = FD.volume), void 0 !== FD.currentTime && (JD.currentTime = FD.currentTime), void 0 !== FD.playbackRate && (JD.playbackRate = FD.playbackRate), void 0 !== FD.loop && (JD.loop = FD.loop);
                  break
                }
                case "CANVAS": {
                  const sD = JD;
                  if (null !== sD.rr_dataURL) {
                    const DD = document.createElement("img");
                    DD.onload = () => {
                      const JD = kD.getContext("2d");
                      JD && JD.drawImage(DD, 0, 0, DD.width, DD.height)
                    }, DD.src = sD.rr_dataURL
                  }
                  sD.canvasMutations.forEach((JD => FD.applyCanvas(JD.event, JD.mutation, DD)));
                  break
                }
                case "STYLE": {
                  const DD = kD.sheet;
                  DD && JD.rules.forEach((JD => FD.applyStyleSheetMutation(JD, DD)));
                  break
                }
                case "DIALOG": {
                  const DD = kD,
                    JD = UD,
                    FD = DD.open,
                    xD = DD.matches("dialog:modal"),
                    dD = JD.open,
                    uD = JD.isModal,
                    pD = xD !== uD,
                    zD = FD !== dD;
                  if ((pD || FD && zD) && DD.close(), dD && (zD || pD)) try {
                    uD ? DD.showModal() : DD.show()
                  } catch (sD) {
                    console.warn(sD)
                  }
                  break
                }
              }
              break
            }
            case Xs.Text:
            case Xs.Comment:
            case Xs.CDATA:
              DD.textContent !== JD.data && (DD.textContent = JD.data)
          }(null == LU ? void 0 : LU.has(DD)) && (LU.delete(DD), null == (kD = FD.afterAppend) || kD.call(FD, DD, FD.mirror.getId(DD)))
        }(DD, JD, FD)
    }

    function fU(DD, JD, FD, kD) {
      const sD = Array.from(DD.childNodes),
        UD = JD.childNodes;
      if (0 === sD.length && 0 === UD.length) return;
      let xD, dD, uD = 0,
        pD = sD.length - 1,
        zD = 0,
        jD = UD.length - 1,
        tD = sD[uD],
        eD = sD[pD],
        yD = UD[zD],
        hD = UD[jD];
      for (; uD <= pD && zD <= jD;)
        if (void 0 === tD) tD = sD[++uD];
        else if (void 0 === eD) eD = sD[--pD];
      else if (IU(tD, yD, FD.mirror, kD)) tD = sD[++uD], yD = UD[++zD];
      else if (IU(eD, hD, FD.mirror, kD)) eD = sD[--pD], hD = UD[--jD];
      else if (IU(tD, hD, FD.mirror, kD)) {
        try {
          DD.insertBefore(tD, eD.nextSibling)
        } catch (BD) {
          console.warn(BD)
        }
        tD = sD[++uD], hD = UD[--jD]
      } else if (IU(eD, yD, FD.mirror, kD)) {
        try {
          DD.insertBefore(eD, tD)
        } catch (BD) {
          console.warn(BD)
        }
        eD = sD[--pD], yD = UD[++zD]
      } else {
        if (!xD) {
          xD = {};
          for (let DD = uD; DD <= pD; DD++) {
            const JD = sD[DD];
            JD && FD.mirror.hasNode(JD) && (xD[FD.mirror.getId(JD)] = DD)
          }
        }
        dD = xD[kD.getId(yD)];
        const JD = sD[dD];
        if (void 0 !== dD && JD && IU(JD, yD, FD.mirror, kD)) {
          try {
            DD.insertBefore(JD, tD)
          } catch (BD) {
            console.warn(BD)
          }
          sD[dD] = void 0
        } else {
          const JD = nU(yD, FD.mirror, kD);
          "#document" === DD.nodeName && tD && (JD.nodeType === JD.DOCUMENT_TYPE_NODE && tD.nodeType === tD.DOCUMENT_TYPE_NODE || JD.nodeType === JD.ELEMENT_NODE && tD.nodeType === tD.ELEMENT_NODE) && (DD.removeChild(tD), FD.mirror.removeNodeFromMap(tD), tD = sD[++uD]);
          try {
            DD.insertBefore(JD, tD || null)
          } catch (BD) {
            console.warn(BD)
          }
        }
        yD = UD[++zD]
      }
      if (uD > pD) {
        const JD = UD[jD + 1];
        let sD = null;
        for (JD && (sD = FD.mirror.vY(kD.getId(JD))); zD <= jD; ++zD) {
          const JD = nU(UD[zD], FD.mirror, kD);
          try {
            DD.insertBefore(JD, sD)
          } catch (BD) {
            console.warn(BD)
          }
        }
      } else if (zD > jD)
        for (; uD <= pD; uD++) {
          const JD = sD[uD];
          if (JD && JD.parentNode === DD) try {
            DD.removeChild(JD), FD.mirror.removeNodeFromMap(JD)
          } catch (BD) {
            console.warn(BD)
          }
        }
      let rD = DD.firstChild,
        GD = JD.firstChild;
      for (; null !== rD && null !== GD;) SU(rD, GD, FD, kD), rD = rD.nextSibling, GD = GD.nextSibling
    }

    function nU(DD, JD, FD) {
      const kD = FD.getId(DD),
        sD = FD.getMeta(DD);
      let UD = null;
      if (kD > -1 && (UD = JD.vY(kD)), null !== UD && qU(UD, DD)) return UD;
      switch (DD.RRNodeType) {
        case Xs.Document:
          UD = new Document;
          break;
        case Xs.DocumentType:
          UD = document.implementation.createDocumentType(DD.name, DD.publicId, DD.systemId);
          break;
        case Xs.Element: {
          let JD = DD.tagName.toLowerCase();
          JD = BU[JD] || JD, UD = sD && "isSVG" in sD && (null == sD ? void 0 : sD.isSVG) ? document.createElementNS(GU.svg, JD) : document.createElement(DD.tagName);
          break
        }
        case Xs.Text:
          UD = document.createTextNode(DD.data);
          break;
        case Xs.Comment:
          UD = document.createComment(DD.data);
          break;
        case Xs.CDATA:
          UD = document.createCDATASection(DD.data)
      }
      sD && JD.add(UD, {
        ...sD
      });
      try {
        null == LU || LU.add(UD)
      } catch (xD) {}
      return UD
    }

    function qU(DD, JD) {
      return DD.nodeType === JD.nodeType && (DD.nodeType !== DD.ELEMENT_NODE || DD.tagName.toUpperCase() === JD.tagName)
    }

    function IU(DD, JD, FD, kD) {
      const sD = FD.getId(DD),
        UD = kD.getId(JD);
      return -1 !== sD && sD === UD && qU(DD, JD)
    }
    class cU extends sU {
      constructor(DD) {
        super(), xk(this, "UNSERIALIZED_STARTING_ID", -2), xk(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), xk(this, "mirror", new aU), xk(this, "scrollData", null), DD && (this.mirror = DD)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(DD, JD, FD) {
        return new cU
      }
      createDocumentType(DD, JD, FD) {
        const kD = new CU(DD, JD, FD);
        return kD.ownerDocument = this, kD
      }
      createElement(DD) {
        const JD = DD.toUpperCase();
        let FD;
        switch (JD) {
          case "AUDIO":
          case "VIDEO":
            FD = new VU(JD);
            break;
          case "IFRAME":
            FD = new mU(JD, this.mirror);
            break;
          case "CANVAS":
            FD = new TU(JD);
            break;
          case "STYLE":
            FD = new iU(JD);
            break;
          case "DIALOG":
            FD = new bU(JD);
            break;
          default:
            FD = new ZU(JD)
        }
        return FD.ownerDocument = this, FD
      }
      createComment(DD) {
        const JD = new EU(DD);
        return JD.ownerDocument = this, JD
      }
      createCDATASection(DD) {
        const JD = new YU(DD);
        return JD.ownerDocument = this, JD
      }
      createTextNode(DD) {
        const JD = new KU(DD);
        return JD.ownerDocument = this, JD
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const CU = UU;
    class ZU extends xU {
      constructor() {
        super(...arguments), xk(this, "inputData", null), xk(this, "scrollData", null)
      }
    }
    class VU extends dU {}
    class bU extends uU {}
    class TU extends ZU {
      constructor() {
        super(...arguments), xk(this, "rr_dataURL", null), xk(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class iU extends ZU {
      constructor() {
        super(...arguments), xk(this, "rules", [])
      }
    }
    class mU extends ZU {
      constructor(DD, JD) {
        super(DD), xk(this, "contentDocument", new cU), this.contentDocument.mirror = JD
      }
    }
    const KU = pU,
      EU = zU,
      YU = jU;

    function MU(DD, JD, FD, kD) {
      let sD;
      switch (DD.nodeType) {
        case rU.DOCUMENT_NODE:
          kD && "IFRAME" === kD.nodeName ? sD = kD.contentDocument : (sD = JD, sD.compatMode = DD.compatMode);
          break;
        case rU.DOCUMENT_TYPE_NODE: {
          const FD = DD;
          sD = JD.createDocumentType(FD.name, FD.publicId, FD.systemId);
          break
        }
        case rU.ELEMENT_NODE: {
          const FD = DD,
            kD = (UD = FD) instanceof HTMLFormElement ? "FORM" : UD.tagName.toUpperCase();
          sD = JD.createElement(kD);
          const xD = sD;
          for (const {
              name: DD,
              value: JD
            }
            of Array.from(FD.attributes)) xD.attributes[DD] = JD;
          FD.scrollLeft && (xD.scrollLeft = FD.scrollLeft), FD.scrollTop && (xD.scrollTop = FD.scrollTop);
          break
        }
        case rU.TEXT_NODE:
          sD = JD.createTextNode(DD.textContent || "");
          break;
        case rU.CDATA_SECTION_NODE:
          sD = JD.createCDATASection(DD.data);
          break;
        case rU.COMMENT_NODE:
          sD = JD.createComment(DD.textContent || "");
          break;
        case rU.DOCUMENT_FRAGMENT_NODE:
          sD = kD.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var UD;
      let xD = FD.getMeta(DD);
      return JD instanceof cU && (xD || (xD = RU(sD, JD.unserializedId), FD.add(DD, xD)), JD.mirror.add(sD, {
        ...xD
      })), sD
    }

    function NU(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new pk,
        FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new cU;
      return function DD(kD, sD) {
        const UD = MU(kD, FD, JD, sD);
        if (null !== UD)
          if ("IFRAME" !== (null == sD ? void 0 : sD.nodeName) && kD.nodeType !== rU.DOCUMENT_FRAGMENT_NODE && (null == sD || sD.appendChild(UD), UD.parentNode = sD, UD.parentElement = sD), "IFRAME" === kD.nodeName) {
            const JD = kD.contentDocument;
            JD && DD(JD, UD)
          } else kD.nodeType !== rU.DOCUMENT_NODE && kD.nodeType !== rU.ELEMENT_NODE && kD.nodeType !== rU.DOCUMENT_FRAGMENT_NODE || (kD.nodeType === rU.ELEMENT_NODE && kD.shadowRoot && DD(kD.shadowRoot, UD), kD.childNodes.forEach((JD => DD(JD, UD))))
      }(DD, null), FD
    }
    class aU {
      constructor() {
        xk(this, "idNodeMap", new Map), xk(this, "nodeMetaMap", new WeakMap)
      }
      getId(DD) {
        var JD;
        if (!DD) return -1;
        return (null == (JD = this.getMeta(DD)) ? void 0 : JD.id) ?? -1
      }
      vY(DD) {
        return this.idNodeMap.get(DD) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(DD) {
        return this.nodeMetaMap.get(DD) || null
      }
      removeNodeFromMap(DD) {
        const JD = this.getId(DD);
        this.idNodeMap.delete(JD), DD.childNodes && DD.childNodes.forEach((DD => this.removeNodeFromMap(DD)))
      }
      has(DD) {
        return this.idNodeMap.has(DD)
      }
      hasNode(DD) {
        return this.nodeMetaMap.has(DD)
      }
      add(DD, JD) {
        const FD = JD.id;
        this.idNodeMap.set(FD, DD), this.nodeMetaMap.set(DD, JD)
      }
      replace(DD, JD) {
        const FD = this.vY(DD);
        if (FD) {
          const DD = this.nodeMetaMap.get(FD);
          DD && this.nodeMetaMap.set(JD, DD)
        }
        this.idNodeMap.set(DD, JD)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function RU(DD, JD) {
      switch (DD.RRNodeType) {
        case Xs.Document:
          return {
            id: JD, type: DD.RRNodeType, childNodes: []
          };
        case Xs.DocumentType: {
          const FD = DD;
          return {
            id: JD,
            type: DD.RRNodeType,
            name: FD.name,
            publicId: FD.publicId,
            systemId: FD.systemId
          }
        }
        case Xs.Element:
          return {
            id: JD, type: DD.RRNodeType, tagName: DD.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Xs.Text:
        case Xs.Comment:
          return {
            id: JD, type: DD.RRNodeType, textContent: DD.textContent || ""
          };
        case Xs.CDATA:
          return {
            id: JD, type: DD.RRNodeType, textContent: ""
          }
      }
    }
    const HU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      oU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      gU = {},
      vU = {};

    function PU(DD) {
      if (gU[DD]) return gU[DD];
      const JD = globalThis[DD],
        FD = JD.prototype,
        kD = DD in HU ? HU[DD] : void 0,
        sD = Boolean(kD && kD.every((DD => {
          var JD, kD;
          return Boolean(null == (kD = null == (JD = Object.getOwnPropertyDescriptor(FD, DD)) ? void 0 : JD.get) ? void 0 : kD.toString().includes("[native code]"))
        }))),
        UD = DD in oU ? oU[DD] : void 0,
        xD = Boolean(UD && UD.every((DD => {
          var JD;
          return "function" === typeof FD[DD] && (null == (JD = FD[DD]) ? void 0 : JD.toString().includes("[native code]"))
        })));
      if (sD && xD && !globalThis.Zone) return gU[DD] = JD.prototype, JD.prototype;
      try {
        const kD = document.createElement("iframe");
        kD.style.display = "none", document.body.appendChild(kD);
        const sD = kD.contentWindow;
        if (!sD) return JD.prototype;
        const UD = sD[DD].prototype;
        if (!UD) return kD.remove(), FD;
        const xD = navigator.userAgent;
        return xD.includes("Safari") && !xD.includes("Chrome") ? (kD.classList.add("rr-block"), kD.setAttribute("__rrwebUntaintedMutationObserver", ""), vU[DD] = () => kD.remove()) : kD.remove(), gU[DD] = UD
      } catch {
        return FD
      }
    }
    const lU = {};

    function OU(DD, JD, FD) {
      var kD, sD;
      const UD = null == (kD = lU[DD]) ? void 0 : kD[FD];
      if (UD) return UD.call(JD);
      const xD = PU(DD),
        dD = null == (sD = Object.getOwnPropertyDescriptor(xD, FD)) ? void 0 : sD.get;
      return dD ? ((lU[DD] || (lU[DD] = {}))[FD] = dD, dD.call(JD)) : JD[FD]
    }
    const QU = {};

    function XU(DD, JD, FD) {
      const kD = `${DD}.${String(FD)}`;
      if (QU[kD]) return QU[kD].bind(JD);
      const sD = PU(DD)[FD];
      return "function" !== typeof sD ? JD[FD] : (QU[kD] = sD, sD.bind(JD))
    }

    function wU() {
      return [PU("MutationObserver").constructor, vU.MutationObserver ?? (() => {})]
    }
    let WU = Date.now;

    function AU(DD, JD, FD) {
      try {
        if (!(JD in DD)) return () => {};
        const kD = DD[JD],
          sD = FD(kD);
        return "function" === typeof sD && (sD.prototype = sD.prototype || {}, Object.defineProperties(sD, {
          __rrweb_original__: {
            enumerable: !1,
            value: kD
          }
        })), DD[JD] = sD, () => {
          DD[JD] = kD
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (WU = () => (new Date).getTime());
    const Dx = {
      ownerDocument: function(DD) {
        return OU("Node", DD, "ownerDocument")
      },
      childNodes: function(DD) {
        return OU("Node", DD, "childNodes")
      },
      parentNode: function(DD) {
        return OU("Node", DD, "parentNode")
      },
      parentElement: function(DD) {
        return OU("Node", DD, "parentElement")
      },
      textContent: function(DD) {
        return OU("Node", DD, "textContent")
      },
      firstChild: function(DD) {
        return OU("Node", DD, "firstChild")
      },
      lastChild: function(DD) {
        return OU("Node", DD, "lastChild")
      },
      nextSibling: function(DD) {
        return OU("Node", DD, "nextSibling")
      },
      previousSibling: function(DD) {
        return OU("Node", DD, "previousSibling")
      },
      contains: function(DD, JD) {
        return XU("Node", DD, "contains")(JD)
      },
      getRootNode: function(DD) {
        return XU("Node", DD, "getRootNode")()
      },
      host: function(DD) {
        return DD && "host" in DD ? OU("ShadowRoot", DD, "host") : null
      },
      styleSheets: function(DD) {
        return DD.styleSheets
      },
      shadowRoot: function(DD) {
        return DD && "shadowRoot" in DD ? OU("Element", DD, "shadowRoot") : null
      },
      querySelector: function(DD, JD) {
        return OU("Element", DD, "querySelector")(JD)
      },
      querySelectorAll: function(DD, JD) {
        return OU("Element", DD, "querySelectorAll")(JD)
      },
      nowTimestamp: WU,
      mutationObserverCtor: wU,
      patch: AU
    };

    function Jx(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const kD = {
        capture: !0,
        passive: !0
      };
      return FD.addEventListener(DD, JD, kD), () => FD.removeEventListener(DD, JD, kD)
    }
    const Fx = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let kx = {
      map: {},
      getId: () => (console.error(Fx), -1),
      vY: () => (console.error(Fx), null),
      removeNodeFromMap() {
        console.error(Fx)
      },
      has: () => (console.error(Fx), !1),
      reset() {
        console.error(Fx)
      }
    };

    function sx(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        kD = null,
        sD = 0;
      return function() {
        for (var UD = arguments.length, xD = new Array(UD), dD = 0; dD < UD; dD++) xD[dD] = arguments[dD];
        const uD = Date.now();
        sD || !1 !== FD.leading || (sD = uD);
        const pD = JD - (uD - sD),
          zD = this;
        pD <= 0 || pD > JD ? (kD && (clearTimeout(kD), kD = null), sD = uD, DD.apply(zD, xD)) : kD || !1 === FD.trailing || (kD = setTimeout((() => {
          sD = !1 === FD.leading ? 0 : Date.now(), kD = null, DD.apply(zD, xD)
        }), pD))
      }
    }

    function Ux(DD, JD, FD, kD) {
      let sD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const UD = sD.Object.getOwnPropertyDescriptor(DD, JD);
      return sD.Object.defineProperty(DD, JD, kD ? FD : {
        set(DD) {
          setTimeout((() => {
            FD.set.call(this, DD)
          }), 0), UD && UD.set && UD.set.call(this, DD)
        }
      }), () => Ux(DD, JD, UD || {}, !0)
    }

    function xx(DD) {
      var JD, FD, kD, sD;
      const UD = DD.document;
      return {
        left: UD.scrollingElement ? UD.scrollingElement.scrollLeft : void 0 !== DD.pageXOffset ? DD.pageXOffset : UD.documentElement.scrollLeft || (null == UD ? void 0 : UD.body) && (null == (JD = Dx.parentElement(UD.body)) ? void 0 : JD.scrollLeft) || (null == (FD = null == UD ? void 0 : UD.body) ? void 0 : FD.scrollLeft) || 0,
        top: UD.scrollingElement ? UD.scrollingElement.scrollTop : void 0 !== DD.pageYOffset ? DD.pageYOffset : (null == UD ? void 0 : UD.documentElement.scrollTop) || (null == UD ? void 0 : UD.body) && (null == (kD = Dx.parentElement(UD.body)) ? void 0 : kD.scrollTop) || (null == (sD = null == UD ? void 0 : UD.body) ? void 0 : sD.scrollTop) || 0
      }
    }

    function dx() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function ux() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function px(DD) {
      if (!DD) return null;
      return DD.nodeType === DD.ELEMENT_NODE ? DD : Dx.parentElement(DD)
    }

    function zx(DD, JD, FD, kD) {
      if (!DD) return !1;
      const sD = px(DD);
      if (!sD) return !1;
      try {
        if ("string" === typeof JD) {
          if (sD.classList.contains(JD)) return !0;
          if (kD && null !== sD.closest("." + JD)) return !0
        } else if (kJ(sD, JD, kD)) return !0
      } catch (UD) {}
      if (FD) {
        if (sD.matches(FD)) return !0;
        if (kD && null !== sD.closest(FD)) return !0
      }
      return !1
    }

    function jx(DD, JD) {
      return -1 !== JD.getId(DD)
    }

    function tx(DD, JD, FD) {
      return !("TITLE" !== DD.tagName || !FD.headTitleMutations) || -2 === JD.getId(DD)
    }

    function ex(DD, JD) {
      if (fD(DD)) return !1;
      const FD = JD.getId(DD);
      if (!JD.has(FD)) return !0;
      const kD = Dx.parentNode(DD);
      return (!kD || kD.nodeType !== DD.DOCUMENT_NODE) && (!kD || ex(kD, JD))
    }

    function yx(DD) {
      return Boolean(DD.changedTouches)
    }

    function hx() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in DD && !DD.NodeList.prototype.forEach && (DD.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in DD && !DD.DOMTokenList.prototype.forEach && (DD.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function rx(DD) {
      const JD = {},
        FD = (DD, FD) => {
          const kD = {
            value: DD,
            parent: FD,
            children: []
          };
          return JD[DD.node.id] = kD, kD
        },
        kD = [];
      for (const sD of DD) {
        const {
          nextId: DD,
          parentId: UD
        } = sD;
        if (DD && DD in JD) {
          const UD = JD[DD];
          if (UD.parent) {
            const DD = UD.parent.children.indexOf(UD);
            UD.parent.children.splice(DD, 0, FD(sD, UD.parent))
          } else {
            const DD = kD.indexOf(UD);
            kD.splice(DD, 0, FD(sD, null))
          }
        } else if (UD in JD) {
          const DD = JD[UD];
          DD.children.push(FD(sD, DD))
        } else kD.push(FD(sD, null))
      }
      return kD
    }

    function Gx(DD, JD) {
      JD(DD.value);
      for (let FD = DD.children.length - 1; FD >= 0; FD--) Gx(DD.children[FD], JD)
    }

    function Bx(DD, JD) {
      return Boolean("IFRAME" === DD.nodeName && JD.getMeta(DD))
    }

    function Lx(DD, JD) {
      return Boolean("LINK" === DD.nodeName && DD.nodeType === DD.ELEMENT_NODE && DD.getAttribute && "stylesheet" === DD.getAttribute("rel") && JD.getMeta(DD))
    }

    function Sx(DD, JD) {
      var FD, kD;
      const sD = null == (kD = null == (FD = DD.ownerDocument) ? void 0 : FD.defaultView) ? void 0 : kD.frameElement;
      if (!sD || sD === JD) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const UD = sD.getBoundingClientRect(),
        xD = Sx(sD, JD),
        dD = UD.height / sD.clientHeight;
      return {
        x: UD.x * xD.relativeScale + xD.x,
        y: UD.y * xD.relativeScale + xD.y,
        relativeScale: dD,
        absoluteScale: xD.absoluteScale * dD
      }
    }

    function fx(DD) {
      return !!DD && (DD instanceof kU && "shadowRoot" in DD ? Boolean(DD.shadowRoot) : Boolean(Dx.shadowRoot(DD)))
    }

    function nx(DD, JD) {
      const FD = null == DD ? void 0 : DD[JD[0]];
      return FD ? 1 === JD.length ? FD : nx(FD.cssRules, JD.slice(1)) : null
    }

    function qx(DD) {
      const JD = [...DD],
        FD = JD.pop();
      return {
        positions: JD,
        index: FD
      }
    }

    function Ix(DD) {
      const JD = new Set,
        FD = [];
      for (let kD = DD.length; kD--;) {
        const sD = DD[kD];
        JD.has(sD.id) || (FD.push(sD), JD.add(sD.id))
      }
      return FD
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (kx = new Proxy(kx, {
      get: (DD, JD, FD) => ("map" === JD && console.error(Fx), Reflect.get(DD, JD, FD))
    }));
    class cx {
      constructor() {
        UD(this, "id", 1), UD(this, "styleIDMap", new WeakMap), UD(this, "idStyleMap", new Map)
      }
      getId(DD) {
        return this.styleIDMap.get(DD) ?? -1
      }
      has(DD) {
        return this.styleIDMap.has(DD)
      }
      add(DD, JD) {
        if (this.has(DD)) return this.getId(DD);
        let FD;
        return FD = void 0 === JD ? this.id++ : JD, this.styleIDMap.set(DD, FD), this.idStyleMap.set(FD, DD), FD
      }
      getStyle(DD) {
        return this.idStyleMap.get(DD) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function Cx(DD) {
      var JD;
      let FD = null;
      return "getRootNode" in DD && (null == (JD = Dx.getRootNode(DD)) ? void 0 : JD.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Dx.host(Dx.getRootNode(DD)) && (FD = Dx.host(Dx.getRootNode(DD))), FD
    }

    function Zx(DD) {
      let JD, FD = DD;
      for (; JD = Cx(FD);) FD = JD;
      return FD
    }

    function Vx(DD) {
      const JD = Dx.ownerDocument(DD);
      if (!JD) return !1;
      const FD = Zx(DD);
      return Dx.contains(JD, FD)
    }

    function bx(DD) {
      const JD = Dx.ownerDocument(DD);
      return !!JD && (Dx.contains(JD, DD) || Vx(DD))
    }
    Symbol.toStringTag;
    var Tx = (DD => (DD[DD.DomContentLoaded = 0] = "DomContentLoaded", DD[DD.Load = 1] = "Load", DD[DD.FullSnapshot = 2] = "FullSnapshot", DD[DD.IncrementalSnapshot = 3] = "IncrementalSnapshot", DD[DD.Meta = 4] = "Meta", DD[DD.Custom = 5] = "Custom", DD[DD.Plugin = 6] = "Plugin", DD[DD.Asset = 7] = "Asset", DD))(Tx || {}),
      ix = (DD => (DD[DD.Mutation = 0] = "Mutation", DD[DD.MouseMove = 1] = "MouseMove", DD[DD.MouseInteraction = 2] = "MouseInteraction", DD[DD.Scroll = 3] = "Scroll", DD[DD.ViewportResize = 4] = "ViewportResize", DD[DD.Input = 5] = "Input", DD[DD.TouchMove = 6] = "TouchMove", DD[DD.MediaInteraction = 7] = "MediaInteraction", DD[DD.StyleSheetRule = 8] = "StyleSheetRule", DD[DD.CanvasMutation = 9] = "CanvasMutation", DD[DD.Font = 10] = "Font", DD[DD.Log = 11] = "Log", DD[DD.Drag = 12] = "Drag", DD[DD.StyleDeclaration = 13] = "StyleDeclaration", DD[DD.Selection = 14] = "Selection", DD[DD.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", DD[DD.CustomElement = 16] = "CustomElement", DD))(ix || {}),
      mx = (DD => (DD[DD.MouseUp = 0] = "MouseUp", DD[DD.MouseDown = 1] = "MouseDown", DD[DD.Click = 2] = "Click", DD[DD.ContextMenu = 3] = "ContextMenu", DD[DD.DblClick = 4] = "DblClick", DD[DD.Focus = 5] = "Focus", DD[DD.Blur = 6] = "Blur", DD[DD.TouchStart = 7] = "TouchStart", DD[DD.TouchMove_Departed = 8] = "TouchMove_Departed", DD[DD.TouchEnd = 9] = "TouchEnd", DD[DD.TouchCancel = 10] = "TouchCancel", DD))(mx || {}),
      Kx = (DD => (DD[DD.Mouse = 0] = "Mouse", DD[DD.Pen = 1] = "Pen", DD[DD.Touch = 2] = "Touch", DD))(Kx || {}),
      Ex = (DD => (DD[DD["2D"] = 0] = "2D", DD[DD.WebGL = 1] = "WebGL", DD[DD.WebGL2 = 2] = "WebGL2", DD))(Ex || {}),
      Yx = (DD => (DD[DD.Play = 0] = "Play", DD[DD.Pause = 1] = "Pause", DD[DD.Seeked = 2] = "Seeked", DD[DD.VolumeChange = 3] = "VolumeChange", DD[DD.RateChange = 4] = "RateChange", DD))(Yx || {}),
      Mx = (DD => (DD.Start = "start", DD.Pause = "pause", DD.Resume = "resume", DD.Resize = "resize", DD.Finish = "finish", DD.FullsnapshotRebuilded = "fullsnapshot-rebuilded", DD.LoadStylesheetStart = "load-stylesheet-start", DD.LoadStylesheetEnd = "load-stylesheet-end", DD.SkipStart = "skip-start", DD.SkipEnd = "skip-end", DD.MouseInteraction = "mouse-interaction", DD.EventCast = "event-cast", DD.CustomEvent = "custom-event", DD.Flush = "flush", DD.StateChange = "state-change", DD.PlayBack = "play-back", DD.Destroy = "destroy", DD))(Mx || {}),
      Nx = (DD => (DD[DD.Document = 0] = "Document", DD[DD.DocumentType = 1] = "DocumentType", DD[DD.Element = 2] = "Element", DD[DD.Text = 3] = "Text", DD[DD.CDATA = 4] = "CDATA", DD[DD.Comment = 5] = "Comment", DD))(Nx || {});
    const ax = (DD, JD) => `${DD}@${JD}`;
    class Rx {
      constructor() {
        UD(this, "frozen", !1), UD(this, "locked", !1), UD(this, "texts", []), UD(this, "attributes", []), UD(this, "attributeMap", new WeakMap), UD(this, "removes", []), UD(this, "mapRemoves", []), UD(this, "movedMap", {}), UD(this, "addedSet", new Set), UD(this, "movedSet", new Set), UD(this, "droppedSet", new Set), UD(this, "removesSubTreeCache", new Set), UD(this, "mutationCb"), UD(this, "blockClass"), UD(this, "blockSelector"), UD(this, "maskTextClass"), UD(this, "maskTextSelector"), UD(this, "inlineStylesheet"), UD(this, "maskInputOptions"), UD(this, "maskTextFn"), UD(this, "maskInputFn"), UD(this, "keepIframeSrcFn"), UD(this, "recordCanvas"), UD(this, "inlineImages"), UD(this, "slimDOMOptions"), UD(this, "dataURLOptions"), UD(this, "doc"), UD(this, "mirror"), UD(this, "iframeManager"), UD(this, "stylesheetManager"), UD(this, "shadowDomManager"), UD(this, "canvasManager"), UD(this, "processedNodeManager"), UD(this, "unattachedDoc"), UD(this, "processMutations", (DD => {
          DD.forEach(this.processMutation), this.emit()
        })), UD(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const DD = [],
            JD = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const jD of this.movedSet) {
            const DD = Dx.parentNode(jD);
            this.removesSubTreeCache.has(DD) && !this.movedSet.has(DD) || this.addedSet.add(jD)
          }
          let FD = null,
            kD = null,
            sD = -1,
            UD = null,
            xD = !1;
          const dD = new Set,
            uD = this.addedSet.values();
          let pD = uD.next();
          for (; this.addedSet.size;) {
            if (null !== FD && this.addedSet.has(Dx.previousSibling(FD))) UD = FD, FD = Dx.previousSibling(FD);
            else {
              for (this.addedSet.has(pD.value) || (pD = uD.next()), FD = pD.value; kD = Dx.parentNode(FD), this.addedSet.has(kD);) FD = kD;
              if (dD.has(kD)) kD = null;
              else if (kD) {
                if (bx(kD) ? (xD = ox(this.droppedSet, kD) || this.removesSubTreeCache.has(kD), xD && ox(this.movedSet, FD) && (xD = !1)) : xD = !0, this.addedSet.has(Dx.lastChild(kD))) FD = Dx.lastChild(kD), UD = null;
                else
                  for (; UD = Dx.nextSibling(FD), this.addedSet.has(UD);) FD = UD;
                if (sD = fD(kD) ? this.mirror.getId(Cx(FD)) : this.mirror.getId(kD), -1 === sD && kD.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const DD = Dx.host(kD);
                  sD = this.mirror.getId(DD)
                }
              }
            }
            if (this.addedSet.delete(FD), !kD || -1 === sD) {
              dD.add(FD);
              continue
            }
            if (xD) {
              this.droppedSet.add(FD);
              continue
            }
            let zD = !1;
            if (FD.nodeType === Node.TEXT_NODE) {
              const DD = kD.tagName;
              if ("TEXTAREA" === DD) continue;
              "STYLE" === DD && JD.has(sD) && (zD = !0)
            }
            let jD = UD ? this.mirror.getId(UD) : null;
            for (; - 2 === jD;) UD = UD && Dx.nextSibling(UD), jD = UD && this.mirror.getId(UD);
            if (-1 === jD) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", UD), FD = null;
              continue
            }
            const tD = uJ(FD, {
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
              onSerialize: DD => {
                Bx(DD, this.mirror) && this.iframeManager.addIframe(DD), Lx(DD, this.mirror) && this.stylesheetManager.trackLinkElement(DD), fx(FD) && this.shadowDomManager.addShadowRoot(Dx.shadowRoot(FD), this.doc)
              },
              onIframeLoad: (DD, JD) => {
                this.iframeManager.attachIframe(DD, JD), this.shadowDomManager.observeAttachShadow(DD)
              },
              onStylesheetLoad: (DD, JD) => {
                this.stylesheetManager.attachLinkElement(DD, JD)
              },
              cssCaptured: zD
            });
            tD && (DD.push({
              parentId: sD,
              nextId: jD,
              node: tD
            }), JD.add(tD.id))
          }
          const zD = {
            texts: this.texts.map((DD => {
              const JD = DD.node,
                FD = Dx.parentNode(JD);
              return FD && "TEXTAREA" === FD.tagName && this.genTextAreaValueMutation(FD), {
                id: this.mirror.getId(JD),
                value: DD.value
              }
            })).filter((DD => !JD.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
            attributes: this.attributes.map((DD => {
              const {
                attributes: JD
              } = DD;
              if ("string" === typeof JD.style) {
                const FD = JSON.stringify(DD.styleDiff),
                  kD = JSON.stringify(DD._unchangedStyles);
                FD.length < JD.style.length && (FD + kD).split("var(").length === JD.style.split("var(").length && (JD.style = DD.styleDiff)
              }
              return {
                id: this.mirror.getId(DD.node),
                attributes: JD
              }
            })).filter((DD => !JD.has(DD.id))).filter((DD => this.mirror.has(DD.id))),
            removes: this.removes,
            adds: DD
          };
          (zD.texts.length || zD.attributes.length || zD.removes.length || zD.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(zD))
        })), UD(this, "genTextAreaValueMutation", (DD => {
          let JD = this.attributeMap.get(DD);
          JD || (JD = {
            node: DD,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(JD), this.attributeMap.set(DD, JD));
          const FD = Array.from(Dx.childNodes(DD), (DD => Dx.textContent(DD) || "")).join("");
          JD.attributes.value = ZD({
            element: DD,
            maskInputOptions: this.maskInputOptions,
            tagName: DD.tagName,
            type: TD(DD),
            value: FD,
            maskInputFn: this.maskInputFn
          })
        })), UD(this, "processMutation", (DD => {
          if (!tx(DD.target, this.mirror, this.slimDOMOptions)) switch (DD.type) {
            case "characterData": {
              const JD = Dx.textContent(DD.target);
              zx(DD.target, this.blockClass, this.blockSelector, !1) || JD === DD.oldValue || this.texts.push({
                value: sJ(DD.target, this.maskTextClass, this.maskTextSelector, !0) && JD ? this.maskTextFn ? this.maskTextFn(JD, px(DD.target)) : JD.replace(/[\S]/g, "*") : JD,
                node: DD.target
              });
              break
            }
            case "attributes": {
              const FD = DD.target,
                kD = VD(FD.tagName);
              let sD = DD.attributeName,
                UD = DD.target.getAttribute(sD);
              if ("value" === sD) {
                const DD = TD(FD);
                UD = ZD({
                  element: FD,
                  maskInputOptions: this.maskInputOptions,
                  tagName: FD.tagName,
                  type: DD,
                  value: UD,
                  maskInputFn: this.maskInputFn
                })
              }
              if (zx(DD.target, this.blockClass, this.blockSelector, !1) || UD === DD.oldValue) return;
              let xD = this.attributeMap.get(DD.target);
              if ("iframe" === kD && "src" === sD && !this.keepIframeSrcFn(UD)) {
                if (FD.contentDocument) return;
                sD = "rr_src"
              }
              if (xD || (xD = {
                  node: DD.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(xD), this.attributeMap.set(DD.target, xD)), "type" === sD && "input" === kD && "password" === (DD.oldValue || "").toLowerCase() && FD.setAttribute("data-rr-is-password", "true"), !FJ(kD, sD))
                if (xD.attributes[sD] = JJ(this.doc, kD, VD(sD), UD), "style" === sD) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (JD) {
                    this.unattachedDoc = this.doc
                  }
                  const kD = this.unattachedDoc.createElement("span");
                  DD.oldValue && kD.setAttribute("style", DD.oldValue);
                  for (const DD of Array.from(FD.style)) {
                    const JD = FD.style.getPropertyValue(DD),
                      sD = FD.style.getPropertyPriority(DD);
                    JD !== kD.style.getPropertyValue(DD) || sD !== kD.style.getPropertyPriority(DD) ? xD.styleDiff[DD] = "" === sD ? JD : [JD, sD] : xD._unchangedStyles[DD] = [JD, sD]
                  }
                  for (const DD of Array.from(kD.style)) "" === FD.style.getPropertyValue(DD) && (xD.styleDiff[DD] = !1)
                } else "open" === sD && "DIALOG" === FD.tagName && (FD.matches("dialog:modal") ? xD.attributes.rr_open_mode = "modal" : xD.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (zx(DD.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === DD.target.tagName) return void this.genTextAreaValueMutation(DD.target);
              DD.addedNodes.forEach((JD => this.genAdds(JD, DD.target))), DD.removedNodes.forEach((JD => {
                const FD = this.mirror.getId(JD),
                  kD = fD(DD.target) ? this.mirror.getId(Dx.host(DD.target)) : this.mirror.getId(DD.target);
                zx(DD.target, this.blockClass, this.blockSelector, !1) || tx(JD, this.mirror, this.slimDOMOptions) || !jx(JD, this.mirror) || (this.addedSet.has(JD) ? (Hx(this.addedSet, JD), this.droppedSet.add(JD)) : this.addedSet.has(DD.target) && -1 === FD || ex(DD.target, this.mirror) || (this.movedSet.has(JD) && this.movedMap[ax(FD, kD)] ? Hx(this.movedSet, JD) : (this.removes.push({
                  parentId: kD,
                  id: FD,
                  isShadow: !(!fD(DD.target) || !nD(DD.target)) || void 0
                }), function(DD, JD) {
                  const FD = [DD];
                  for (; FD.length;) {
                    const DD = FD.pop();
                    JD.has(DD) || (JD.add(DD), Dx.childNodes(DD).forEach((DD => FD.push(DD))))
                  }
                }(JD, this.removesSubTreeCache))), this.mapRemoves.push(JD))
              }))
          }
        })), UD(this, "genAdds", ((DD, JD) => {
          if (!this.processedNodeManager.inOtherBuffer(DD, this) && !this.addedSet.has(DD) && !this.movedSet.has(DD)) {
            if (this.mirror.hasNode(DD)) {
              if (tx(DD, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(DD);
              let FD = null;
              JD && this.mirror.hasNode(JD) && (FD = this.mirror.getId(JD)), FD && -1 !== FD && (this.movedMap[ax(this.mirror.getId(DD), FD)] = !0)
            } else this.addedSet.add(DD), this.droppedSet.delete(DD);
            zx(DD, this.blockClass, this.blockSelector, !1) || (Dx.childNodes(DD).forEach((DD => this.genAdds(DD))), fx(DD) && Dx.childNodes(Dx.shadowRoot(DD)).forEach((JD => {
              this.processedNodeManager.add(JD, this), this.genAdds(JD, DD)
            })))
          }
        }))
      }
      init(DD) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((JD => {
          this[JD] = DD[JD]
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

    function Hx(DD, JD) {
      DD.delete(JD), Dx.childNodes(JD).forEach((JD => Hx(DD, JD)))
    }

    function ox(DD, JD) {
      return 0 !== DD.size && gx(DD, JD)
    }

    function gx(DD, JD) {
      if (DD.has(JD)) return !0;
      const FD = Dx.parentNode(JD);
      return !!FD && gx(DD, FD)
    }
    let vx;
    const Px = DD => {
        if (!vx) return DD;
        return function() {
          try {
            return DD(...arguments)
          } catch (JD) {
            if (vx && !0 === vx(JD)) return;
            throw JD
          }
        }
      },
      lx = [];

    function Ox(DD) {
      try {
        if ("composedPath" in DD) {
          const JD = DD.composedPath();
          if (JD.length) return JD[0]
        } else if ("path" in DD && DD.path.length) return DD.path[0]
      } catch {}
      return DD && DD.target
    }

    function Qx(DD, JD) {
      const FD = new Rx;
      lx.push(FD), FD.init(DD);
      const [kD, sD] = wU(), UD = new kD(Px(FD.processMutations.bind(FD)));
      return UD.observe(JD, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [UD, sD]
    }

    function Xx(DD) {
      let {
        mouseInteractionCb: JD,
        doc: FD,
        mirror: kD,
        blockClass: sD,
        blockSelector: UD,
        sampling: xD
      } = DD;
      if (!1 === xD.mouseInteraction) return () => {};
      const dD = !0 === xD.mouseInteraction || void 0 === xD.mouseInteraction ? {} : xD.mouseInteraction,
        uD = [];
      let pD = null;
      return Object.keys(mx).filter((DD => Number.isNaN(Number(DD)) && !DD.endsWith("_Departed") && !1 !== dD[DD])).forEach((DD => {
        let xD = VD(DD);
        const dD = (DD => FD => {
          const xD = Ox(FD);
          if (zx(xD, sD, UD, !0)) return;
          let dD = null,
            uD = DD;
          if ("pointerType" in FD) {
            switch (FD.pointerType) {
              case "mouse":
                dD = Kx.Mouse;
                break;
              case "touch":
                dD = Kx.Touch;
                break;
              case "pen":
                dD = Kx.Pen
            }
            dD === Kx.Touch ? mx[DD] === mx.MouseDown ? uD = "TouchStart" : mx[DD] === mx.MouseUp && (uD = "TouchEnd") : Kx.Pen
          } else yx(FD) && (dD = Kx.Touch);
          null !== dD ? (pD = dD, (uD.startsWith("Touch") && dD === Kx.Touch || uD.startsWith("Mouse") && dD === Kx.Mouse) && (dD = null)) : mx[DD] === mx.Click && (dD = pD, pD = null);
          const zD = yx(FD) ? FD.changedTouches[0] : FD;
          if (!zD) return;
          const jD = kD.getId(xD),
            {
              clientX: tD,
              clientY: eD
            } = zD;
          Px(JD)({
            type: mx[uD],
            id: jD,
            x: tD,
            y: eD,
            ...null !== dD && {
              pointerType: dD
            }
          })
        })(DD);
        if (window.PointerEvent) switch (mx[DD]) {
          case mx.MouseDown:
          case mx.MouseUp:
            xD = xD.replace("mouse", "pointer");
            break;
          case mx.TouchStart:
          case mx.TouchEnd:
            return
        }
        uD.push(Jx(xD, dD, FD))
      })), Px((() => {
        uD.forEach((DD => DD()))
      }))
    }

    function wx(DD) {
      let {
        scrollCb: JD,
        doc: FD,
        mirror: kD,
        blockClass: sD,
        blockSelector: UD,
        sampling: xD
      } = DD;
      const dD = Px(sx(Px((DD => {
        const xD = Ox(DD);
        if (!xD || zx(xD, sD, UD, !0)) return;
        const dD = kD.getId(xD);
        if (xD === FD && FD.defaultView) {
          const DD = xx(FD.defaultView);
          JD({
            id: dD,
            x: DD.left,
            y: DD.top
          })
        } else JD({
          id: dD,
          x: xD.scrollLeft,
          y: xD.scrollTop
        })
      })), xD.scroll || 100));
      return Jx("scroll", dD, FD)
    }
    const Wx = ["INPUT", "TEXTAREA", "SELECT"],
      Ax = new WeakMap;

    function Dd(DD) {
      return function DD(JD, FD) {
        if (sd("CSSGroupingRule") && JD.parentRule instanceof CSSGroupingRule || sd("CSSMediaRule") && JD.parentRule instanceof CSSMediaRule || sd("CSSSupportsRule") && JD.parentRule instanceof CSSSupportsRule || sd("CSSConditionRule") && JD.parentRule instanceof CSSConditionRule) {
          const kD = Array.from(JD.parentRule.cssRules).indexOf(JD);
          return FD.unshift(kD), DD(JD.parentRule, FD)
        }
        if (JD.parentStyleSheet) {
          const DD = Array.from(JD.parentStyleSheet.cssRules).indexOf(JD);
          FD.unshift(DD)
        }
        return FD
      }(DD, [])
    }

    function Jd(DD, JD, FD) {
      let kD, sD;
      return DD ? (DD.ownerNode ? kD = JD.getId(DD.ownerNode) : sD = FD.getId(DD), {
        styleId: sD,
        id: kD
      }) : {}
    }

    function Fd(DD, JD) {
      let {
        mirror: FD,
        stylesheetManager: kD
      } = DD;
      var sD, UD, xD;
      let dD = null;
      dD = "#document" === JD.nodeName ? FD.getId(JD) : FD.getId(Dx.host(JD));
      const uD = "#document" === JD.nodeName ? null == (sD = JD.defaultView) ? void 0 : sD.Document : null == (xD = null == (UD = JD.ownerDocument) ? void 0 : UD.defaultView) ? void 0 : xD.ShadowRoot,
        pD = (null == uD ? void 0 : uD.prototype) ? Object.getOwnPropertyDescriptor(null == uD ? void 0 : uD.prototype, "adoptedStyleSheets") : void 0;
      return null !== dD && -1 !== dD && uD && pD ? (Object.defineProperty(JD, "adoptedStyleSheets", {
        configurable: pD.configurable,
        enumerable: pD.enumerable,
        get() {
          var DD;
          return null == (DD = pD.get) ? void 0 : DD.call(this)
        },
        set(DD) {
          var JD;
          const FD = null == (JD = pD.set) ? void 0 : JD.call(this, DD);
          if (null !== dD && -1 !== dD) try {
            kD.adoptStyleSheets(DD, dD)
          } catch (sD) {}
          return FD
        }
      }), Px((() => {
        Object.defineProperty(JD, "adoptedStyleSheets", {
          configurable: pD.configurable,
          enumerable: pD.enumerable,
          get: pD.get,
          set: pD.set
        })
      }))) : () => {}
    }

    function kd(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const FD = DD.doc.defaultView;
      if (!FD) return () => {};
      let kD;
      ! function(DD, JD) {
        const {
          mutationCb: FD,
          mousemoveCb: kD,
          mouseInteractionCb: sD,
          scrollCb: UD,
          viewportResizeCb: xD,
          inputCb: dD,
          mediaInteractionCb: uD,
          styleSheetRuleCb: pD,
          styleDeclarationCb: zD,
          canvasMutationCb: jD,
          fontCb: tD,
          selectionCb: eD,
          customElementCb: yD
        } = DD;
        DD.mutationCb = function() {
          JD.mutation && JD.mutation(...arguments), FD(...arguments)
        }, DD.mousemoveCb = function() {
          JD.mousemove && JD.mousemove(...arguments), kD(...arguments)
        }, DD.mouseInteractionCb = function() {
          JD.mouseInteraction && JD.mouseInteraction(...arguments), sD(...arguments)
        }, DD.scrollCb = function() {
          JD.scroll && JD.scroll(...arguments), UD(...arguments)
        }, DD.viewportResizeCb = function() {
          JD.viewportResize && JD.viewportResize(...arguments), xD(...arguments)
        }, DD.inputCb = function() {
          JD.input && JD.input(...arguments), dD(...arguments)
        }, DD.mediaInteractionCb = function() {
          JD.mediaInteaction && JD.mediaInteaction(...arguments), uD(...arguments)
        }, DD.styleSheetRuleCb = function() {
          JD.styleSheetRule && JD.styleSheetRule(...arguments), pD(...arguments)
        }, DD.styleDeclarationCb = function() {
          JD.styleDeclaration && JD.styleDeclaration(...arguments), zD(...arguments)
        }, DD.canvasMutationCb = function() {
          JD.canvasMutation && JD.canvasMutation(...arguments), jD(...arguments)
        }, DD.fontCb = function() {
          JD.font && JD.font(...arguments), tD(...arguments)
        }, DD.selectionCb = function() {
          JD.selection && JD.selection(...arguments), eD(...arguments)
        }, DD.customElementCb = function() {
          JD.customElement && JD.customElement(...arguments), yD(...arguments)
        }
      }(DD, JD);
      let sD = () => {};
      DD.recordDOM && ([kD, sD] = Qx(DD, DD.doc));
      const UD = function(DD) {
          let {
            mousemoveCb: JD,
            sampling: FD,
            doc: kD,
            mirror: sD
          } = DD;
          if (!1 === FD.mousemove) return () => {};
          const UD = "number" === typeof FD.mousemove ? FD.mousemove : 50,
            xD = "number" === typeof FD.mousemoveCallback ? FD.mousemoveCallback : 500;
          let dD, uD = [];
          const pD = sx(Px((DD => {
              const FD = Date.now() - dD;
              JD(uD.map((DD => (DD.timeOffset -= FD, DD))), DD), uD = [], dD = null
            })), xD),
            zD = Px(sx(Px((DD => {
              const JD = Ox(DD),
                {
                  clientX: FD,
                  clientY: kD
                } = yx(DD) ? DD.changedTouches[0] : DD;
              dD || (dD = WU()), uD.push({
                x: FD,
                y: kD,
                id: sD.getId(JD),
                timeOffset: WU() - dD
              }), pD("undefined" !== typeof DragEvent && DD instanceof DragEvent ? ix.Drag : DD instanceof MouseEvent ? ix.MouseMove : ix.TouchMove)
            })), UD, {
              trailing: !1
            })),
            jD = [Jx("mousemove", zD, kD), Jx("touchmove", zD, kD), Jx("drag", zD, kD)];
          return Px((() => {
            jD.forEach((DD => DD()))
          }))
        }(DD),
        xD = Xx(DD),
        dD = wx(DD),
        uD = function(DD, JD) {
          let {
            viewportResizeCb: FD
          } = DD, {
            win: kD
          } = JD, sD = -1, UD = -1;
          return Jx("resize", Px(sx(Px((() => {
            const DD = dx(),
              JD = ux();
            sD === DD && UD === JD || (FD({
              width: Number(JD),
              height: Number(DD)
            }), sD = DD, UD = JD)
          })), 200)), kD)
        }(DD, {
          win: FD
        }),
        pD = function(DD) {
          let {
            inputCb: JD,
            doc: FD,
            mirror: kD,
            blockClass: sD,
            blockSelector: UD,
            ignoreClass: xD,
            ignoreSelector: dD,
            maskInputOptions: uD,
            maskInputFn: pD,
            sampling: zD,
            userTriggeredOnInput: jD
          } = DD;

          function tD(DD) {
            let JD = Ox(DD);
            const kD = DD.isTrusted,
              zD = JD && JD.tagName;
            if (JD && "OPTION" === zD && (JD = Dx.parentElement(JD)), !JD || !zD || Wx.indexOf(zD) < 0 || zx(JD, sD, UD, !0)) return;
            if (JD.classList.contains(xD) || dD && JD.matches(dD)) return;
            let tD = JD.value,
              yD = !1;
            const hD = TD(JD) || "";
            "radio" === hD || "checkbox" === hD ? yD = JD.checked : (uD[zD.toLowerCase()] || uD[hD]) && (tD = ZD({
              element: JD,
              maskInputOptions: uD,
              tagName: zD,
              type: hD,
              value: tD,
              maskInputFn: pD
            })), eD(JD, jD ? {
              text: tD,
              isChecked: yD,
              userTriggered: kD
            } : {
              text: tD,
              isChecked: yD
            });
            const rD = JD.name;
            "radio" === hD && rD && yD && FD.querySelectorAll(`input[type="radio"][name="${rD}"]`).forEach((DD => {
              if (DD !== JD) {
                const JD = DD.value;
                eD(DD, jD ? {
                  text: JD,
                  isChecked: !yD,
                  userTriggered: !1
                } : {
                  text: JD,
                  isChecked: !yD
                })
              }
            }))
          }

          function eD(DD, FD) {
            const sD = Ax.get(DD);
            if (!sD || sD.text !== FD.text || sD.isChecked !== FD.isChecked) {
              Ax.set(DD, FD);
              const sD = kD.getId(DD);
              Px(JD)({
                ...FD,
                id: sD
              })
            }
          }
          const yD = ("last" === zD.input ? ["change"] : ["input", "change"]).map((DD => Jx(DD, Px(tD), FD))),
            hD = FD.defaultView;
          if (!hD) return () => {
            yD.forEach((DD => DD()))
          };
          const rD = hD.Object.getOwnPropertyDescriptor(hD.HTMLInputElement.prototype, "value"),
            GD = [
              [hD.HTMLInputElement.prototype, "value"],
              [hD.HTMLInputElement.prototype, "checked"],
              [hD.HTMLSelectElement.prototype, "value"],
              [hD.HTMLTextAreaElement.prototype, "value"],
              [hD.HTMLSelectElement.prototype, "selectedIndex"],
              [hD.HTMLOptionElement.prototype, "selected"]
            ];
          return rD && rD.set && yD.push(...GD.map((DD => Ux(DD[0], DD[1], {
            set() {
              Px(tD)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, hD)))), Px((() => {
            yD.forEach((DD => DD()))
          }))
        }(DD),
        zD = function(DD) {
          let {
            mediaInteractionCb: JD,
            blockClass: FD,
            blockSelector: kD,
            mirror: sD,
            sampling: UD,
            doc: xD
          } = DD;
          const dD = Px((DD => sx(Px((UD => {
              const xD = Ox(UD);
              if (!xD || zx(xD, FD, kD, !0)) return;
              const {
                currentTime: dD,
                volume: uD,
                muted: pD,
                playbackRate: zD,
                loop: jD
              } = xD;
              JD({
                type: DD,
                id: sD.getId(xD),
                currentTime: dD,
                volume: uD,
                muted: pD,
                playbackRate: zD,
                loop: jD
              })
            })), UD.media || 500))),
            uD = [Jx("play", dD(Yx.Play), xD), Jx("pause", dD(Yx.Pause), xD), Jx("seeked", dD(Yx.Seeked), xD), Jx("volumechange", dD(Yx.VolumeChange), xD), Jx("ratechange", dD(Yx.RateChange), xD)];
          return Px((() => {
            uD.forEach((DD => DD()))
          }))
        }(DD);
      let jD = () => {},
        tD = () => {},
        eD = () => {},
        yD = () => {};
      DD.recordDOM && (jD = function(DD, JD) {
        let {
          styleSheetRuleCb: FD,
          mirror: kD,
          stylesheetManager: sD
        } = DD, {
          win: UD
        } = JD;
        if (!UD.CSSStyleSheet || !UD.CSSStyleSheet.prototype) return () => {};
        const xD = UD.CSSStyleSheet.prototype.insertRule;
        UD.CSSStyleSheet.prototype.insertRule = new Proxy(xD, {
          apply: Px(((DD, JD, UD) => {
            const [xD, dD] = UD, {
              id: uD,
              styleId: pD
            } = Jd(JD, kD, sD.styleMirror);
            return (uD && -1 !== uD || pD && -1 !== pD) && FD({
              id: uD,
              styleId: pD,
              adds: [{
                rule: xD,
                index: dD
              }]
            }), DD.apply(JD, UD)
          }))
        }), UD.CSSStyleSheet.prototype.addRule = function(DD, JD) {
          let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const kD = `${DD} { ${JD} }`;
          return UD.CSSStyleSheet.prototype.insertRule.apply(this, [kD, FD])
        };
        const dD = UD.CSSStyleSheet.prototype.deleteRule;
        let uD, pD;
        UD.CSSStyleSheet.prototype.deleteRule = new Proxy(dD, {
          apply: Px(((DD, JD, UD) => {
            const [xD] = UD, {
              id: dD,
              styleId: uD
            } = Jd(JD, kD, sD.styleMirror);
            return (dD && -1 !== dD || uD && -1 !== uD) && FD({
              id: dD,
              styleId: uD,
              removes: [{
                index: xD
              }]
            }), DD.apply(JD, UD)
          }))
        }), UD.CSSStyleSheet.prototype.removeRule = function(DD) {
          return UD.CSSStyleSheet.prototype.deleteRule.apply(this, [DD])
        }, UD.CSSStyleSheet.prototype.replace && (uD = UD.CSSStyleSheet.prototype.replace, UD.CSSStyleSheet.prototype.replace = new Proxy(uD, {
          apply: Px(((DD, JD, UD) => {
            const [xD] = UD, {
              id: dD,
              styleId: uD
            } = Jd(JD, kD, sD.styleMirror);
            return (dD && -1 !== dD || uD && -1 !== uD) && FD({
              id: dD,
              styleId: uD,
              replace: xD
            }), DD.apply(JD, UD)
          }))
        })), UD.CSSStyleSheet.prototype.replaceSync && (pD = UD.CSSStyleSheet.prototype.replaceSync, UD.CSSStyleSheet.prototype.replaceSync = new Proxy(pD, {
          apply: Px(((DD, JD, UD) => {
            const [xD] = UD, {
              id: dD,
              styleId: uD
            } = Jd(JD, kD, sD.styleMirror);
            return (dD && -1 !== dD || uD && -1 !== uD) && FD({
              id: dD,
              styleId: uD,
              replaceSync: xD
            }), DD.apply(JD, UD)
          }))
        }));
        const zD = {};
        Ud("CSSGroupingRule") ? zD.CSSGroupingRule = UD.CSSGroupingRule : (Ud("CSSMediaRule") && (zD.CSSMediaRule = UD.CSSMediaRule), Ud("CSSConditionRule") && (zD.CSSConditionRule = UD.CSSConditionRule), Ud("CSSSupportsRule") && (zD.CSSSupportsRule = UD.CSSSupportsRule));
        const jD = {};
        return Object.entries(zD).forEach((DD => {
          let [JD, UD] = DD;
          jD[JD] = {
            insertRule: UD.prototype.insertRule,
            deleteRule: UD.prototype.deleteRule
          }, UD.prototype.insertRule = new Proxy(jD[JD].insertRule, {
            apply: Px(((DD, JD, UD) => {
              const [xD, dD] = UD, {
                id: uD,
                styleId: pD
              } = Jd(JD.parentStyleSheet, kD, sD.styleMirror);
              return (uD && -1 !== uD || pD && -1 !== pD) && FD({
                id: uD,
                styleId: pD,
                adds: [{
                  rule: xD,
                  index: [...Dd(JD), dD || 0]
                }]
              }), DD.apply(JD, UD)
            }))
          }), UD.prototype.deleteRule = new Proxy(jD[JD].deleteRule, {
            apply: Px(((DD, JD, UD) => {
              const [xD] = UD, {
                id: dD,
                styleId: uD
              } = Jd(JD.parentStyleSheet, kD, sD.styleMirror);
              return (dD && -1 !== dD || uD && -1 !== uD) && FD({
                id: dD,
                styleId: uD,
                removes: [{
                  index: [...Dd(JD), xD]
                }]
              }), DD.apply(JD, UD)
            }))
          })
        })), Px((() => {
          UD.CSSStyleSheet.prototype.insertRule = xD, UD.CSSStyleSheet.prototype.deleteRule = dD, uD && (UD.CSSStyleSheet.prototype.replace = uD), pD && (UD.CSSStyleSheet.prototype.replaceSync = pD), Object.entries(zD).forEach((DD => {
            let [JD, FD] = DD;
            FD.prototype.insertRule = jD[JD].insertRule, FD.prototype.deleteRule = jD[JD].deleteRule
          }))
        }))
      }(DD, {
        win: FD
      }), tD = Fd(DD, DD.doc), eD = function(DD, JD) {
        let {
          styleDeclarationCb: FD,
          mirror: kD,
          ignoreCSSAttributes: sD,
          stylesheetManager: UD
        } = DD, {
          win: xD
        } = JD;
        const dD = xD.CSSStyleDeclaration.prototype.setProperty;
        xD.CSSStyleDeclaration.prototype.setProperty = new Proxy(dD, {
          apply: Px(((DD, JD, xD) => {
            var uD;
            const [pD, zD, jD] = xD;
            if (sD.has(pD)) return dD.apply(JD, [pD, zD, jD]);
            const {
              id: tD,
              styleId: eD
            } = Jd(null == (uD = JD.parentRule) ? void 0 : uD.parentStyleSheet, kD, UD.styleMirror);
            return (tD && -1 !== tD || eD && -1 !== eD) && FD({
              id: tD,
              styleId: eD,
              set: {
                property: pD,
                value: zD,
                priority: jD
              },
              index: Dd(JD.parentRule)
            }), DD.apply(JD, xD)
          }))
        });
        const uD = xD.CSSStyleDeclaration.prototype.removeProperty;
        return xD.CSSStyleDeclaration.prototype.removeProperty = new Proxy(uD, {
          apply: Px(((DD, JD, xD) => {
            var dD;
            const [pD] = xD;
            if (sD.has(pD)) return uD.apply(JD, [pD]);
            const {
              id: zD,
              styleId: jD
            } = Jd(null == (dD = JD.parentRule) ? void 0 : dD.parentStyleSheet, kD, UD.styleMirror);
            return (zD && -1 !== zD || jD && -1 !== jD) && FD({
              id: zD,
              styleId: jD,
              remove: {
                property: pD
              },
              index: Dd(JD.parentRule)
            }), DD.apply(JD, xD)
          }))
        }), Px((() => {
          xD.CSSStyleDeclaration.prototype.setProperty = dD, xD.CSSStyleDeclaration.prototype.removeProperty = uD
        }))
      }(DD, {
        win: FD
      }), DD.collectFonts && (yD = function(DD) {
        let {
          fontCb: JD,
          doc: FD
        } = DD;
        const kD = FD.defaultView;
        if (!kD) return () => {};
        const sD = [],
          UD = new WeakMap,
          xD = kD.FontFace;
        kD.FontFace = function(DD, JD, FD) {
          const kD = new xD(DD, JD, FD);
          return UD.set(kD, {
            family: DD,
            buffer: "string" !== typeof JD,
            descriptors: FD,
            fontSource: "string" === typeof JD ? JD : JSON.stringify(Array.from(new Uint8Array(JD)))
          }), kD
        };
        const dD = AU(FD.fonts, "add", (function(DD) {
          return function(FD) {
            return setTimeout(Px((() => {
              const DD = UD.get(FD);
              DD && (JD(DD), UD.delete(FD))
            })), 0), DD.apply(this, [FD])
          }
        }));
        return sD.push((() => {
          kD.FontFace = xD
        })), sD.push(dD), Px((() => {
          sD.forEach((DD => DD()))
        }))
      }(DD)));
      const hD = function(DD) {
          const {
            doc: JD,
            mirror: FD,
            blockClass: kD,
            blockSelector: sD,
            selectionCb: UD
          } = DD;
          let xD = !0;
          const dD = Px((() => {
            const DD = JD.getSelection();
            if (!DD || xD && (null == DD ? void 0 : DD.isCollapsed)) return;
            xD = DD.isCollapsed || !1;
            const dD = [],
              uD = DD.rangeCount || 0;
            for (let JD = 0; JD < uD; JD++) {
              const UD = DD.getRangeAt(JD),
                {
                  startContainer: xD,
                  startOffset: uD,
                  endContainer: pD,
                  endOffset: zD
                } = UD;
              zx(xD, kD, sD, !0) || zx(pD, kD, sD, !0) || dD.push({
                start: FD.getId(xD),
                startOffset: uD,
                end: FD.getId(pD),
                endOffset: zD
              })
            }
            UD({
              xt: dD
            })
          }));
          return dD(), Jx("selectionchange", dD)
        }(DD),
        rD = function(DD) {
          let {
            doc: JD,
            customElementCb: FD
          } = DD;
          const kD = JD.defaultView;
          return kD && kD.customElements ? AU(kD.customElements, "define", (function(DD) {
            return function(JD, kD, sD) {
              try {
                FD({
                  define: {
                    name: JD
                  }
                })
              } catch (UD) {
                console.warn(`Custom element callback failed for ${JD}`)
              }
              return DD.apply(this, [JD, kD, sD])
            }
          })) : () => {}
        }(DD),
        GD = [];
      for (const BD of DD.plugins) GD.push(BD.observer(BD.callback, FD, BD.options));
      return Px((() => {
        lx.forEach((DD => DD.reset())), null == kD || kD.disconnect(), sD(), UD(), xD(), dD(), uD(), pD(), zD(), jD(), tD(), eD(), yD(), hD(), rD(), GD.forEach((DD => DD()))
      }))
    }

    function sd(DD) {
      return "undefined" !== typeof window[DD]
    }

    function Ud(DD) {
      return Boolean("undefined" !== typeof window[DD] && window[DD].prototype && "insertRule" in window[DD].prototype && "deleteRule" in window[DD].prototype)
    }
    class xd {
      constructor(DD) {
        UD(this, "iframeIdToRemoteIdMap", new WeakMap), UD(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = DD
      }
      getId(DD, JD, FD, kD) {
        const sD = FD || this.getIdToRemoteIdMap(DD),
          UD = kD || this.getRemoteIdToIdMap(DD);
        let xD = sD.get(JD);
        return xD || (xD = this.generateIdFn(), sD.set(JD, xD), UD.set(xD, JD)), xD
      }
      getIds(DD, JD) {
        const FD = this.getIdToRemoteIdMap(DD),
          kD = this.getRemoteIdToIdMap(DD);
        return JD.map((JD => this.getId(DD, JD, FD, kD)))
      }
      getRemoteId(DD, JD, FD) {
        const kD = FD || this.getRemoteIdToIdMap(DD);
        if ("number" !== typeof JD) return JD;
        const sD = kD.get(JD);
        return sD || -1
      }
      getRemoteIds(DD, JD) {
        const FD = this.getRemoteIdToIdMap(DD);
        return JD.map((JD => this.getRemoteId(DD, JD, FD)))
      }
      reset(DD) {
        if (!DD) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(DD), this.iframeRemoteIdToIdMap.delete(DD)
      }
      getIdToRemoteIdMap(DD) {
        let JD = this.iframeIdToRemoteIdMap.get(DD);
        return JD || (JD = new Map, this.iframeIdToRemoteIdMap.set(DD, JD)), JD
      }
      getRemoteIdToIdMap(DD) {
        let JD = this.iframeRemoteIdToIdMap.get(DD);
        return JD || (JD = new Map, this.iframeRemoteIdToIdMap.set(DD, JD)), JD
      }
    }
    class dd {
      constructor(DD) {
        UD(this, "iframes", new WeakMap), UD(this, "crossOriginIframeMap", new WeakMap), UD(this, "crossOriginIframeMirror", new xd(PD)), UD(this, "crossOriginIframeStyleMirror"), UD(this, "crossOriginIframeRootIdMap", new WeakMap), UD(this, "mirror"), UD(this, "mutationCb"), UD(this, "wrappedEmit"), UD(this, "loadListener"), UD(this, "stylesheetManager"), UD(this, "recordCrossOriginIframes"), this.mutationCb = DD.mutationCb, this.wrappedEmit = DD.wrappedEmit, this.stylesheetManager = DD.stylesheetManager, this.recordCrossOriginIframes = DD.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new xd(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = DD.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(DD) {
        this.iframes.set(DD, !0), DD.contentWindow && this.crossOriginIframeMap.set(DD.contentWindow, DD)
      }
      addLoadListener(DD) {
        this.loadListener = DD
      }
      attachIframe(DD, JD) {
        var FD, kD;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(DD),
            nextId: null,
            node: JD
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (FD = DD.contentWindow) || FD.addEventListener("message", this.handleMessage.bind(this))), null == (kD = this.loadListener) || kD.call(this, DD), DD.contentDocument && DD.contentDocument.adoptedStyleSheets && DD.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(DD.contentDocument.adoptedStyleSheets, this.mirror.getId(DD.contentDocument))
      }
      handleMessage(DD) {
        const JD = DD;
        if ("rrweb" !== JD.data.type || JD.origin !== JD.data.origin) return;
        if (!DD.source) return;
        const FD = this.crossOriginIframeMap.get(DD.source);
        if (!FD) return;
        const kD = this.transformCrossOriginEvent(FD, JD.data.event);
        kD && this.wrappedEmit(kD, JD.data.isCheckout)
      }
      transformCrossOriginEvent(DD, JD) {
        var FD;
        switch (JD.type) {
          case Tx.FullSnapshot: {
            this.crossOriginIframeMirror.reset(DD), this.crossOriginIframeStyleMirror.reset(DD), this.replaceIdOnNode(JD.data.node, DD);
            const FD = JD.data.node.id;
            return this.crossOriginIframeRootIdMap.set(DD, FD), this.patchRootIdOnNode(JD.data.node, FD), {
              timestamp: JD.timestamp,
              type: Tx.IncrementalSnapshot,
              data: {
                source: ix.Mutation,
                adds: [{
                  parentId: this.mirror.getId(DD),
                  nextId: null,
                  node: JD.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Tx.Meta:
          case Tx.Load:
          case Tx.DomContentLoaded:
            return !1;
          case Tx.Plugin:
            return JD;
          case Tx.Custom:
            return this.replaceIds(JD.data.payload, DD, ["id", "parentId", "previousId", "nextId"]), JD;
          case Tx.IncrementalSnapshot:
            switch (JD.data.source) {
              case ix.Mutation:
                return JD.data.adds.forEach((JD => {
                  this.replaceIds(JD, DD, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(JD.node, DD);
                  const FD = this.crossOriginIframeRootIdMap.get(DD);
                  FD && this.patchRootIdOnNode(JD.node, FD)
                })), JD.data.removes.forEach((JD => {
                  this.replaceIds(JD, DD, ["parentId", "id"])
                })), JD.data.attributes.forEach((JD => {
                  this.replaceIds(JD, DD, ["id"])
                })), JD.data.texts.forEach((JD => {
                  this.replaceIds(JD, DD, ["id"])
                })), JD;
              case ix.Drag:
              case ix.TouchMove:
              case ix.MouseMove:
                return JD.data.positions.forEach((JD => {
                  this.replaceIds(JD, DD, ["id"])
                })), JD;
              case ix.ViewportResize:
                return !1;
              case ix.MediaInteraction:
              case ix.MouseInteraction:
              case ix.Scroll:
              case ix.CanvasMutation:
              case ix.Input:
                return this.replaceIds(JD.data, DD, ["id"]), JD;
              case ix.StyleSheetRule:
              case ix.StyleDeclaration:
                return this.replaceIds(JD.data, DD, ["id"]), this.replaceStyleIds(JD.data, DD, ["styleId"]), JD;
              case ix.Font:
                return JD;
              case ix.Selection:
                return JD.data.xt.forEach((JD => {
                  this.replaceIds(JD, DD, ["start", "end"])
                })), JD;
              case ix.AdoptedStyleSheet:
                return this.replaceIds(JD.data, DD, ["id"]), this.replaceStyleIds(JD.data, DD, ["styleIds"]), null == (FD = JD.data.styles) || FD.forEach((JD => {
                  this.replaceStyleIds(JD, DD, ["styleId"])
                })), JD
            }
        }
        return !1
      }
      replace(DD, JD, FD, kD) {
        for (const sD of kD)(Array.isArray(JD[sD]) || "number" === typeof JD[sD]) && (Array.isArray(JD[sD]) ? JD[sD] = DD.getIds(FD, JD[sD]) : JD[sD] = DD.getId(FD, JD[sD]));
        return JD
      }
      replaceIds(DD, JD, FD) {
        return this.replace(this.crossOriginIframeMirror, DD, JD, FD)
      }
      replaceStyleIds(DD, JD, FD) {
        return this.replace(this.crossOriginIframeStyleMirror, DD, JD, FD)
      }
      replaceIdOnNode(DD, JD) {
        this.replaceIds(DD, JD, ["id", "rootId"]), "childNodes" in DD && DD.childNodes.forEach((DD => {
          this.replaceIdOnNode(DD, JD)
        }))
      }
      patchRootIdOnNode(DD, JD) {
        DD.type === Nx.Document || DD.rootId || (DD.rootId = JD), "childNodes" in DD && DD.childNodes.forEach((DD => {
          this.patchRootIdOnNode(DD, JD)
        }))
      }
    }
    class ud {
      constructor(DD) {
        UD(this, "shadowDoms", new WeakSet), UD(this, "mutationCb"), UD(this, "scrollCb"), UD(this, "bypassOptions"), UD(this, "mirror"), UD(this, "restoreHandlers", []), this.mutationCb = DD.mutationCb, this.scrollCb = DD.scrollCb, this.bypassOptions = DD.bypassOptions, this.mirror = DD.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(DD, JD) {
        if (!nD(DD)) return;
        if (this.shadowDoms.has(DD)) return;
        this.shadowDoms.add(DD);
        const [FD] = Qx({
          ...this.bypassOptions,
          doc: JD,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, DD);
        this.restoreHandlers.push((() => FD.disconnect())), this.restoreHandlers.push(wx({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: DD,
          mirror: this.mirror
        })), setTimeout((() => {
          DD.adoptedStyleSheets && DD.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(DD.adoptedStyleSheets, this.mirror.getId(Dx.host(DD))), this.restoreHandlers.push(Fd({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, DD))
        }), 0)
      }
      observeAttachShadow(DD) {
        DD.contentWindow && DD.contentDocument && this.patchAttachShadow(DD.contentWindow.Element, DD.contentDocument)
      }
      patchAttachShadow(DD, JD) {
        const FD = this;
        this.restoreHandlers.push(AU(DD.prototype, "attachShadow", (function(DD) {
          return function(kD) {
            const sD = DD.call(this, kD),
              UD = Dx.shadowRoot(this);
            return UD && bx(this) && FD.addShadowRoot(UD, JD), sD
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((DD => {
          try {
            DD()
          } catch (JD) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var pd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", zd = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), jd = 0; jd < 64; jd++) zd[pd.charCodeAt(jd)] = jd;
    const td = new Map;
    const ed = (DD, JD, FD) => {
      if (!DD || !rd(DD, JD) && "object" !== typeof DD) return;
      const kD = function(DD, JD) {
        let FD = td.get(DD);
        return FD || (FD = new Map, td.set(DD, FD)), FD.has(JD) || FD.set(JD, []), FD.get(JD)
      }(FD, DD.constructor.name);
      let sD = kD.indexOf(DD);
      return -1 === sD && (sD = kD.length, kD.push(DD)), sD
    };

    function yd(DD, JD, FD) {
      if (DD instanceof Array) return DD.map((DD => yd(DD, JD, FD)));
      if (null === DD) return DD;
      if (DD instanceof Float32Array || DD instanceof Float64Array || DD instanceof Int32Array || DD instanceof Uint32Array || DD instanceof Uint8Array || DD instanceof Uint16Array || DD instanceof Int16Array || DD instanceof Int8Array || DD instanceof Uint8ClampedArray) {
        return {
          rr_type: DD.constructor.name,
          args: [Object.values(DD)]
        }
      }
      if (DD instanceof ArrayBuffer) {
        return {
          rr_type: DD.constructor.name,
          base64: function(DD) {
            var JD, FD = new Uint8Array(DD),
              kD = FD.length,
              sD = "";
            for (JD = 0; JD < kD; JD += 3) sD += pd[FD[JD] >> 2], sD += pd[(3 & FD[JD]) << 4 | FD[JD + 1] >> 4], sD += pd[(15 & FD[JD + 1]) << 2 | FD[JD + 2] >> 6], sD += pd[63 & FD[JD + 2]];
            return kD % 3 === 2 ? sD = sD.substring(0, sD.length - 1) + "=" : kD % 3 === 1 && (sD = sD.substring(0, sD.length - 2) + "=="), sD
          }(DD)
        }
      }
      if (DD instanceof DataView) {
        return {
          rr_type: DD.constructor.name,
          args: [yd(DD.buffer, JD, FD), DD.byteOffset, DD.byteLength]
        }
      }
      if (DD instanceof HTMLImageElement) {
        const JD = DD.constructor.name,
          {
            src: FD
          } = DD;
        return {
          rr_type: JD,
          src: FD
        }
      }
      if (DD instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: DD.toDataURL()
        }
      }
      if (DD instanceof ImageData) {
        return {
          rr_type: DD.constructor.name,
          args: [yd(DD.data, JD, FD), DD.width, DD.height]
        }
      }
      if (rd(DD, JD) || "object" === typeof DD) {
        return {
          rr_type: DD.constructor.name,
          index: ed(DD, JD, FD)
        }
      }
      return DD
    }
    const hd = (DD, JD, FD) => DD.map((DD => yd(DD, JD, FD))),
      rd = (DD, JD) => {
        const FD = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((DD => "function" === typeof JD[DD]));
        return Boolean(FD.find((FD => DD instanceof JD[FD])))
      };

    function Gd(DD, JD, FD, kD) {
      const sD = [];
      try {
        const UD = AU(DD.HTMLCanvasElement.prototype, "getContext", (function(DD) {
          return function(sD) {
            for (var UD = arguments.length, xD = new Array(UD > 1 ? UD - 1 : 0), dD = 1; dD < UD; dD++) xD[dD - 1] = arguments[dD];
            if (!zx(this, JD, FD, !0)) {
              const DD = function(DD) {
                return "experimental-webgl" === DD ? "webgl" : DD
              }(sD);
              if ("__context" in this || (this.__context = DD), kD && ["webgl", "webgl2"].includes(DD))
                if (xD[0] && "object" === typeof xD[0]) {
                  const DD = xD[0];
                  DD.preserveDrawingBuffer || (DD.preserveDrawingBuffer = !0)
                } else xD.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return DD.apply(this, [sD, ...xD])
          }
        }));
        sD.push(UD)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        sD.forEach((DD => DD()))
      }
    }

    function Bd(DD, JD, FD, kD, sD, UD) {
      const xD = [],
        dD = Object.getOwnPropertyNames(DD);
      for (const uD of dD)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(uD)) try {
          if ("function" !== typeof DD[uD]) continue;
          const dD = AU(DD, uD, (function(DD) {
            return function() {
              for (var xD = arguments.length, dD = new Array(xD), pD = 0; pD < xD; pD++) dD[pD] = arguments[pD];
              const zD = DD.apply(this, dD);
              if (ed(zD, UD, this), "tagName" in this.canvas && !zx(this.canvas, kD, sD, !0)) {
                const DD = hd(dD, UD, this),
                  kD = {
                    type: JD,
                    property: uD,
                    args: DD
                  };
                FD(this.canvas, kD)
              }
              return zD
            }
          }));
          xD.push(dD)
        } catch {
          const kD = Ux(DD, uD, {
            set(DD) {
              FD(this.canvas, {
                type: JD,
                property: uD,
                args: [DD],
                setter: !0
              })
            }
          });
          xD.push(kD)
        }
      return xD
    }
    const Ld = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Sd = "undefined" !== typeof self && self.Blob && new Blob([Ld], {
        type: "text/javascript;charset=utf-8"
      });

    function fd(DD) {
      let JD;
      try {
        if (JD = Sd && (self.URL || self.webkitURL).createObjectURL(Sd), !JD) throw "";
        const FD = new Worker(JD, {
          name: null == DD ? void 0 : DD.name
        });
        return FD.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(JD)
        })), FD
      } catch (FD) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Ld), {
          name: null == DD ? void 0 : DD.name
        })
      } finally {
        JD && (self.URL || self.webkitURL).revokeObjectURL(JD)
      }
    }
    class nd {
      constructor(DD) {
        UD(this, "pendingCanvasMutations", new Map), UD(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), UD(this, "mirror"), UD(this, "mutationCb"), UD(this, "resetObservers"), UD(this, "frozen", !1), UD(this, "locked", !1), UD(this, "processMutation", ((DD, JD) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(DD) || this.pendingCanvasMutations.set(DD, []), this.pendingCanvasMutations.get(DD).push(JD)
        }));
        const {
          sampling: JD = "all",
          win: FD,
          blockClass: kD,
          blockSelector: sD,
          recordCanvas: xD,
          dataURLOptions: dD
        } = DD;
        this.mutationCb = DD.mutationCb, this.mirror = DD.mirror, xD && "all" === JD && this.initCanvasMutationObserver(FD, kD, sD), xD && "number" === typeof JD && this.initCanvasFPSObserver(JD, FD, kD, sD, {
          dataURLOptions: dD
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
      initCanvasFPSObserver(DD, JD, FD, kD, sD) {
        const UD = Gd(JD, FD, kD, !0),
          xD = new Map,
          dD = new fd;
        dD.onmessage = DD => {
          const {
            id: JD
          } = DD.data;
          if (xD.set(JD, !1), !("base64" in DD.data)) return;
          const {
            base64: FD,
            type: kD,
            width: sD,
            height: UD
          } = DD.data;
          this.mutationCb({
            id: JD,
            type: Ex["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, sD, UD]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: FD
                  }],
                  type: kD
                }]
              }, 0, 0]
            }]
          })
        };
        const uD = 1e3 / DD;
        let pD, zD = 0;
        const jD = DD => {
          zD && DD - zD < uD || (zD = DD, (() => {
            const DD = [];
            return JD.document.querySelectorAll("canvas").forEach((JD => {
              zx(JD, FD, kD, !0) || DD.push(JD)
            })), DD
          })().forEach((async DD => {
            var JD;
            const FD = this.mirror.getId(DD);
            if (xD.get(FD)) return;
            if (0 === DD.width || 0 === DD.height) return;
            if (xD.set(FD, !0), ["webgl", "webgl2"].includes(DD.__context)) {
              const FD = DD.getContext(DD.__context);
              !1 === (null == (JD = null == FD ? void 0 : FD.getContextAttributes()) ? void 0 : JD.preserveDrawingBuffer) && FD.clear(FD.COLOR_BUFFER_BIT)
            }
            const kD = await createImageBitmap(DD);
            dD.postMessage({
              id: FD,
              bitmap: kD,
              width: DD.width,
              height: DD.height,
              dataURLOptions: sD.dataURLOptions
            }, [kD])
          }))), pD = requestAnimationFrame(jD)
        };
        pD = requestAnimationFrame(jD), this.resetObservers = () => {
          UD(), cancelAnimationFrame(pD)
        }
      }
      initCanvasMutationObserver(DD, JD, FD) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const kD = Gd(DD, JD, FD, !1),
          sD = function(DD, JD, FD, kD) {
            const sD = [],
              UD = Object.getOwnPropertyNames(JD.CanvasRenderingContext2D.prototype);
            for (const xD of UD) try {
              if ("function" !== typeof JD.CanvasRenderingContext2D.prototype[xD]) continue;
              const UD = AU(JD.CanvasRenderingContext2D.prototype, xD, (function(sD) {
                return function() {
                  for (var UD = arguments.length, dD = new Array(UD), uD = 0; uD < UD; uD++) dD[uD] = arguments[uD];
                  return zx(this.canvas, FD, kD, !0) || setTimeout((() => {
                    const FD = hd(dD, JD, this);
                    DD(this.canvas, {
                      type: Ex["2D"],
                      property: xD,
                      args: FD
                    })
                  }), 0), sD.apply(this, dD)
                }
              }));
              sD.push(UD)
            } catch {
              const FD = Ux(JD.CanvasRenderingContext2D.prototype, xD, {
                set(JD) {
                  DD(this.canvas, {
                    type: Ex["2D"],
                    property: xD,
                    args: [JD],
                    setter: !0
                  })
                }
              });
              sD.push(FD)
            }
            return () => {
              sD.forEach((DD => DD()))
            }
          }(this.processMutation.bind(this), DD, JD, FD),
          UD = function(DD, JD, FD, kD) {
            const sD = [];
            return "undefined" !== typeof JD.WebGLRenderingContext && sD.push(...Bd(JD.WebGLRenderingContext.prototype, Ex.WebGL, DD, FD, kD, JD)), "undefined" !== typeof JD.WebGL2RenderingContext && sD.push(...Bd(JD.WebGL2RenderingContext.prototype, Ex.WebGL2, DD, FD, kD, JD)), () => {
              sD.forEach((DD => DD()))
            }
          }(this.processMutation.bind(this), DD, JD, FD);
        this.resetObservers = () => {
          kD(), sD(), UD()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const DD = JD => {
          this.rafStamps.latestId = JD, requestAnimationFrame(DD)
        };
        requestAnimationFrame(DD)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((DD, JD) => {
          const FD = this.mirror.getId(JD);
          this.flushPendingCanvasMutationFor(JD, FD)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(DD, JD) {
        if (this.frozen || this.locked) return;
        const FD = this.pendingCanvasMutations.get(DD);
        if (!FD || -1 === JD) return;
        const kD = FD.map((DD => {
            const {
              type: JD,
              ...FD
            } = DD;
            return FD
          })),
          {
            type: sD
          } = FD[0];
        this.mutationCb({
          id: JD,
          type: sD,
          commands: kD
        }), this.pendingCanvasMutations.delete(DD)
      }
    }
    class qd {
      constructor(DD) {
        UD(this, "trackedLinkElements", new WeakSet), UD(this, "mutationCb"), UD(this, "adoptedStyleSheetCb"), UD(this, "styleMirror", new cx), this.mutationCb = DD.mutationCb, this.adoptedStyleSheetCb = DD.adoptedStyleSheetCb
      }
      attachLinkElement(DD, JD) {
        "_cssText" in JD.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: JD.id,
            attributes: JD.attributes
          }]
        }), this.trackLinkElement(DD)
      }
      trackLinkElement(DD) {
        this.trackedLinkElements.has(DD) || (this.trackedLinkElements.add(DD), this.trackStylesheetInLinkElement(DD))
      }
      adoptStyleSheets(DD, JD) {
        if (0 === DD.length) return;
        const FD = {
            id: JD,
            styleIds: []
          },
          kD = [];
        for (const sD of DD) {
          let DD;
          this.styleMirror.has(sD) ? DD = this.styleMirror.getId(sD) : (DD = this.styleMirror.add(sD), kD.push({
            styleId: DD,
            rules: Array.from(sD.rules || CSSRule, ((DD, JD) => ({
              rule: ID(DD, sD.href),
              index: JD
            })))
          })), FD.styleIds.push(DD)
        }
        kD.length > 0 && (FD.styles = kD), this.adoptedStyleSheetCb(FD)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(DD) {}
    }
    class Id {
      constructor() {
        UD(this, "nodeMap", new WeakMap), UD(this, "active", !1)
      }
      inOtherBuffer(DD, JD) {
        const FD = this.nodeMap.get(DD);
        return FD && Array.from(FD).some((DD => DD !== JD))
      }
      add(DD, JD) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(DD, (this.nodeMap.get(DD) || new Set).add(JD))
      }
      destroy() {}
    }
    let cd, Cd, Zd, Vd = !1;
    try {
      if (2 !== Array.from([1], (DD => 2 * DD))[0]) {
        const DD = document.createElement("iframe");
        document.body.appendChild(DD), Array.from = (null == (kD = DD.contentWindow) ? void 0 : kD.Array.from) || Array.from, document.body.removeChild(DD)
      }
    } catch (ru) {
      console.debug("Unable to override Array.from", ru)
    }
    const bd = CD();

    function Td() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: JD,
        checkoutEveryNms: FD,
        checkoutEveryNth: kD,
        blockClass: sD = "rr-block",
        blockSelector: UD = null,
        ignoreClass: xD = "rr-ignore",
        ignoreSelector: dD = null,
        maskTextClass: uD = "rr-mask",
        maskTextSelector: pD = null,
        inlineStylesheet: zD = !0,
        maskAllInputs: jD,
        maskInputOptions: tD,
        slimDOMOptions: eD,
        maskInputFn: yD,
        maskTextFn: hD,
        hooks: rD,
        packFn: GD,
        sampling: BD = {},
        dataURLOptions: LD = {},
        mousemoveWait: SD,
        recordDOM: fD = !0,
        recordCanvas: nD = !1,
        recordCrossOriginIframes: qD = !1,
        recordAfter: ID = ("DOMContentLoaded" === DD.recordAfter ? DD.recordAfter : "load"),
        userTriggeredOnInput: CD = !1,
        collectFonts: ZD = !1,
        inlineImages: VD = !1,
        plugins: bD,
        keepIframeSrcFn: TD = () => !1,
        ignoreCSSAttributes: iD = new Set([]),
        errorHandler: mD
      } = DD;
      vx = mD;
      const KD = !qD || window.parent === window;
      let ED = !1;
      if (!KD) try {
        window.parent.document && (ED = !1)
      } catch (QD) {
        ED = !0
      }
      if (KD && !JD) throw new Error("emit function is required");
      if (!KD && !ED) return () => {};
      void 0 !== SD && void 0 === BD.mousemove && (BD.mousemove = SD), bd.reset();
      const YD = !0 === jD ? {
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
        } : void 0 !== tD ? tD : {
          password: !0
        },
        MD = dJ(eD);
      let ND;
      hx();
      let aD = 0;
      const RD = DD => {
        for (const JD of bD || []) JD.eventProcessor && (DD = JD.eventProcessor(DD));
        return GD && !ED && (DD = GD(DD)), DD
      };
      cd = (DD, sD) => {
        var UD;
        const xD = DD;
        if (xD.timestamp = WU(), !(null == (UD = lx[0]) ? void 0 : UD.isFrozen()) || xD.type === Tx.FullSnapshot || xD.type === Tx.IncrementalSnapshot && xD.data.source === ix.Mutation || lx.forEach((DD => DD.unfreeze())), KD) null == JD || JD(RD(xD), sD);
        else if (ED) {
          const DD = {
            type: "rrweb",
            event: RD(xD),
            origin: window.location.origin,
            isCheckout: sD
          };
          window.parent.postMessage(DD, "*")
        }
        if (xD.type === Tx.FullSnapshot) ND = xD, aD = 0;
        else if (xD.type === Tx.IncrementalSnapshot) {
          if (xD.data.source === ix.Mutation && xD.data.isAttachIframe) return;
          aD++;
          const DD = kD && aD >= kD,
            JD = FD && xD.timestamp - ND.timestamp > FD;
          (DD || JD) && Cd(!0)
        }
      };
      const HD = DD => {
          cd({
            type: Tx.IncrementalSnapshot,
            data: {
              source: ix.Mutation,
              ...DD
            }
          })
        },
        oD = DD => cd({
          type: Tx.IncrementalSnapshot,
          data: {
            source: ix.Scroll,
            ...DD
          }
        }),
        gD = DD => cd({
          type: Tx.IncrementalSnapshot,
          data: {
            source: ix.CanvasMutation,
            ...DD
          }
        }),
        vD = new qd({
          mutationCb: HD,
          adoptedStyleSheetCb: DD => cd({
            type: Tx.IncrementalSnapshot,
            data: {
              source: ix.AdoptedStyleSheet,
              ...DD
            }
          })
        }),
        PD = new dd({
          mirror: bd,
          mutationCb: HD,
          stylesheetManager: vD,
          recordCrossOriginIframes: qD,
          wrappedEmit: cd
        });
      for (const cD of bD || []) cD.getMirror && cD.getMirror({
        nodeMirror: bd,
        crossOriginIframeMirror: PD.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: PD.crossOriginIframeStyleMirror
      });
      const lD = new Id;
      Zd = new nd({
        recordCanvas: nD,
        mutationCb: gD,
        win: window,
        blockClass: sD,
        blockSelector: UD,
        mirror: bd,
        sampling: BD.canvas,
        dataURLOptions: LD
      });
      const OD = new ud({
        mutationCb: HD,
        scrollCb: oD,
        bypassOptions: {
          blockClass: sD,
          blockSelector: UD,
          maskTextClass: uD,
          maskTextSelector: pD,
          inlineStylesheet: zD,
          maskInputOptions: YD,
          dataURLOptions: LD,
          maskTextFn: hD,
          maskInputFn: yD,
          recordCanvas: nD,
          inlineImages: VD,
          sampling: BD,
          slimDOMOptions: MD,
          iframeManager: PD,
          stylesheetManager: vD,
          canvasManager: Zd,
          keepIframeSrcFn: TD,
          processedNodeManager: lD
        },
        mirror: bd
      });
      Cd = function() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!fD) return;
        cd({
          type: Tx.Meta,
          data: {
            href: window.location.href,
            width: ux(),
            height: dx()
          }
        }, DD), vD.reset(), OD.init(), lx.forEach((DD => DD.lock()));
        const JD = function(DD, JD) {
          const {
            mirror: FD = new cD,
            blockClass: kD = "rr-block",
            blockSelector: sD = null,
            maskTextClass: UD = "rr-mask",
            maskTextSelector: xD = null,
            inlineStylesheet: dD = !0,
            inlineImages: uD = !1,
            recordCanvas: pD = !1,
            maskAllInputs: zD = !1,
            maskTextFn: jD,
            maskInputFn: tD,
            slimDOM: eD = !1,
            dataURLOptions: yD,
            preserveWhiteSpace: hD,
            onSerialize: rD,
            onIframeLoad: GD,
            iframeLoadTimeout: BD,
            onStylesheetLoad: LD,
            stylesheetLoadTimeout: SD,
            keepIframeSrcFn: fD = () => !1
          } = JD;
          return uJ(DD, {
            doc: DD,
            mirror: FD,
            blockClass: kD,
            blockSelector: sD,
            maskTextClass: UD,
            maskTextSelector: xD,
            skipChild: !1,
            inlineStylesheet: dD,
            maskInputOptions: !0 === zD ? {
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
            } : !1 === zD ? {
              password: !0
            } : zD,
            maskTextFn: jD,
            maskInputFn: tD,
            slimDOMOptions: dJ(eD),
            dataURLOptions: yD,
            inlineImages: uD,
            recordCanvas: pD,
            preserveWhiteSpace: hD,
            onSerialize: rD,
            onIframeLoad: GD,
            iframeLoadTimeout: BD,
            onStylesheetLoad: LD,
            stylesheetLoadTimeout: SD,
            keepIframeSrcFn: fD,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: bd,
          blockClass: sD,
          blockSelector: UD,
          maskTextClass: uD,
          maskTextSelector: pD,
          inlineStylesheet: zD,
          maskAllInputs: YD,
          maskTextFn: hD,
          maskInputFn: yD,
          slimDOM: MD,
          dataURLOptions: LD,
          recordCanvas: nD,
          inlineImages: VD,
          onSerialize: DD => {
            Bx(DD, bd) && PD.addIframe(DD), Lx(DD, bd) && vD.trackLinkElement(DD), fx(DD) && OD.addShadowRoot(Dx.shadowRoot(DD), document)
          },
          onIframeLoad: (DD, JD) => {
            PD.attachIframe(DD, JD), OD.observeAttachShadow(DD)
          },
          onStylesheetLoad: (DD, JD) => {
            vD.attachLinkElement(DD, JD)
          },
          keepIframeSrcFn: TD
        });
        if (!JD) return console.warn("Failed to snapshot the document");
        cd({
          type: Tx.FullSnapshot,
          data: {
            node: JD,
            initialOffset: xx(window)
          }
        }, DD), lx.forEach((DD => DD.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && vD.adoptStyleSheets(document.adoptedStyleSheets, bd.getId(document))
      };
      try {
        const DD = [],
          JD = DD => {
            var JD;
            return Px(kd)({
              mutationCb: HD,
              mousemoveCb: (DD, JD) => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: JD,
                  positions: DD
                }
              }),
              mouseInteractionCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.MouseInteraction,
                  ...DD
                }
              }),
              scrollCb: oD,
              viewportResizeCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.ViewportResize,
                  ...DD
                }
              }),
              inputCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.Input,
                  ...DD
                }
              }),
              mediaInteractionCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.MediaInteraction,
                  ...DD
                }
              }),
              styleSheetRuleCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.StyleSheetRule,
                  ...DD
                }
              }),
              styleDeclarationCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.StyleDeclaration,
                  ...DD
                }
              }),
              canvasMutationCb: gD,
              fontCb: DD => cd({
                type: Tx.IncrementalSnapshot,
                data: {
                  source: ix.Font,
                  ...DD
                }
              }),
              selectionCb: DD => {
                cd({
                  type: Tx.IncrementalSnapshot,
                  data: {
                    source: ix.Selection,
                    ...DD
                  }
                })
              },
              customElementCb: DD => {
                cd({
                  type: Tx.IncrementalSnapshot,
                  data: {
                    source: ix.CustomElement,
                    ...DD
                  }
                })
              },
              blockClass: sD,
              ignoreClass: xD,
              ignoreSelector: dD,
              maskTextClass: uD,
              maskTextSelector: pD,
              maskInputOptions: YD,
              inlineStylesheet: zD,
              sampling: BD,
              recordDOM: fD,
              recordCanvas: nD,
              inlineImages: VD,
              userTriggeredOnInput: CD,
              collectFonts: ZD,
              doc: DD,
              maskInputFn: yD,
              maskTextFn: hD,
              keepIframeSrcFn: TD,
              blockSelector: UD,
              slimDOMOptions: MD,
              dataURLOptions: LD,
              mirror: bd,
              iframeManager: PD,
              stylesheetManager: vD,
              shadowDomManager: OD,
              processedNodeManager: lD,
              canvasManager: Zd,
              ignoreCSSAttributes: iD,
              plugins: (null == (JD = null == bD ? void 0 : bD.filter((DD => DD.observer))) ? void 0 : JD.map((DD => ({
                observer: DD.observer,
                options: DD.options,
                callback: JD => cd({
                  type: Tx.Plugin,
                  data: {
                    plugin: DD.name,
                    payload: JD
                  }
                })
              })))) || []
            }, rD)
          };
        PD.addLoadListener((FD => {
          try {
            DD.push(JD(FD.contentDocument))
          } catch (kD) {
            console.warn(kD)
          }
        }));
        const FD = () => {
          Cd(), DD.push(JD(document)), Vd = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? FD() : (DD.push(Jx("DOMContentLoaded", (() => {
          cd({
            type: Tx.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === ID && FD()
        }))), DD.push(Jx("load", (() => {
          cd({
            type: Tx.Load,
            data: {}
          }), "load" === ID && FD()
        }), window))), () => {
          DD.forEach((DD => {
            try {
              DD()
            } catch (JD) {
              String(JD).toLowerCase().includes("cross-origin") || console.warn(JD)
            }
          })), lD.destroy(), Vd = !1, vx = void 0
        }
      } catch (XD) {
        console.warn(XD)
      }
    }

    function md() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in JD.documentElement.style && !0 !== DD.__forceSmoothScrollPolyfill__) return;
      const FD = DD.HTMLElement || DD.Element,
        kD = {
          scroll: DD.scroll || DD.scrollTo,
          scrollBy: DD.scrollBy,
          elementScroll: FD.prototype.scroll || dD,
          scrollIntoView: FD.prototype.scrollIntoView
        },
        sD = DD.performance && DD.performance.now ? DD.performance.now.bind(DD.performance) : Date.now;
      const UD = (xD = DD.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(xD) ? 1 : 0);
      var xD;

      function dD(DD, JD) {
        this.scrollLeft = DD, this.scrollTop = JD
      }

      function uD(DD) {
        if (null === DD || "object" !== typeof DD || void 0 === DD.behavior || "auto" === DD.behavior || "instant" === DD.behavior) return !0;
        if ("object" === typeof DD && "smooth" === DD.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + DD.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function pD(DD, JD) {
        return "Y" === JD ? DD.clientHeight + UD < DD.scrollHeight : "X" === JD ? DD.clientWidth + UD < DD.scrollWidth : void 0
      }

      function zD(JD, FD) {
        const kD = DD.getComputedStyle(JD, null)["overflow" + FD];
        return "auto" === kD || "scroll" === kD
      }

      function jD(DD) {
        const JD = pD(DD, "Y") && zD(DD, "Y"),
          FD = pD(DD, "X") && zD(DD, "X");
        return JD || FD
      }

      function tD(JD) {
        let FD, kD, UD, xD = (sD() - JD.startTime) / 468;
        var dD;
        xD = xD > 1 ? 1 : xD, dD = xD, FD = .5 * (1 - Math.cos(Math.PI * dD)), kD = JD.startX + (JD.x - JD.startX) * FD, UD = JD.startY + (JD.y - JD.startY) * FD, JD.method.call(JD.scrollable, kD, UD), kD === JD.x && UD === JD.y || DD.requestAnimationFrame(tD.bind(DD, JD))
      }

      function eD(FD, UD, xD) {
        let uD, pD, zD, jD;
        const eD = sD();
        FD === JD.body ? (uD = DD, pD = DD.scrollX || DD.pageXOffset, zD = DD.scrollY || DD.pageYOffset, jD = kD.scroll) : (uD = FD, pD = FD.scrollLeft, zD = FD.scrollTop, jD = dD), tD({
          scrollable: uD,
          method: jD,
          startTime: eD,
          startX: pD,
          startY: zD,
          x: UD,
          y: xD
        })
      }
      DD.scroll = DD.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== uD(arguments[0]) ? eD.call(DD, JD.body, void 0 !== arguments[0].left ? ~~arguments[0].left : DD.scrollX || DD.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : DD.scrollY || DD.pageYOffset) : kD.scroll.call(DD, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : DD.scrollX || DD.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : DD.scrollY || DD.pageYOffset))
      }, DD.scrollBy = function() {
        void 0 !== arguments[0] && (uD(arguments[0]) ? kD.scrollBy.call(DD, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : eD.call(DD, JD.body, ~~arguments[0].left + (DD.scrollX || DD.pageXOffset), ~~arguments[0].top + (DD.scrollY || DD.pageYOffset)))
      }, FD.prototype.scroll = FD.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === uD(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void kD.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const DD = arguments[0].left,
          JD = arguments[0].top;
        eD.call(this, this, "undefined" === typeof DD ? this.scrollLeft : ~~DD, "undefined" === typeof JD ? this.scrollTop : ~~JD)
      }, FD.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== uD(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : kD.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, FD.prototype.scrollIntoView = function() {
        if (!0 === uD(arguments[0])) return void kD.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const FD = function(DD) {
            for (; DD !== JD.body && !1 === jD(DD);) DD = DD.parentNode || DD.host;
            return DD
          }(this),
          sD = FD.getBoundingClientRect(),
          UD = this.getBoundingClientRect();
        FD !== JD.body ? (eD.call(this, FD, FD.scrollLeft + UD.left - sD.left, FD.scrollTop + UD.top - sD.top), "fixed" !== DD.getComputedStyle(FD).position && DD.scrollBy({
          left: sD.left,
          top: sD.top,
          behavior: "smooth"
        })) : DD.scrollBy({
          left: UD.left,
          top: UD.top,
          behavior: "smooth"
        })
      }
    }
    Td.addCustomEvent = (DD, JD) => {
      if (!Vd) throw new Error("please add custom event after start recording");
      cd({
        type: Tx.Custom,
        data: {
          tag: DD,
          payload: JD
        }
      })
    }, Td.freezePage = () => {
      lx.forEach((DD => DD.freeze()))
    }, Td.takeFullSnapshot = DD => {
      if (!Vd) throw new Error("please take full snapshot after start recording");
      Cd(DD)
    }, Td.mirror = bd;
    class Kd {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          JD = arguments.length > 1 ? arguments[1] : void 0;
        UD(this, "timeOffset", 0), UD(this, "speed"), UD(this, "actions"), UD(this, "raf", null), UD(this, "lastTimestamp"), this.actions = DD, this.speed = JD.speed
      }
      addAction(DD) {
        const JD = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= DD.delay) this.actions.push(DD);
        else {
          const JD = this.findActionIndex(DD);
          this.actions.splice(JD, 0, DD)
        }
        JD && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const DD = performance.now();
        for (this.timeOffset += (DD - this.lastTimestamp) * this.speed, this.lastTimestamp = DD; this.actions.length;) {
          const DD = this.actions[0];
          if (!(this.timeOffset >= DD.delay)) break;
          this.actions.shift(), DD.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(DD) {
        this.speed = DD
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(DD) {
        let JD = 0,
          FD = this.actions.length - 1;
        for (; JD <= FD;) {
          const kD = Math.floor((JD + FD) / 2);
          if (this.actions[kD].delay < DD.delay) JD = kD + 1;
          else {
            if (!(this.actions[kD].delay > DD.delay)) return kD + 1;
            FD = kD - 1
          }
        }
        return JD
      }
    }

    function Ed(DD, JD) {
      if (DD.type === Tx.IncrementalSnapshot && DD.data.source === ix.MouseMove && DD.data.positions && DD.data.positions.length) {
        const FD = DD.data.positions[0].timeOffset,
          kD = DD.timestamp + FD;
        return DD.delay = kD - JD, kD - JD
      }
      return DD.delay = DD.timestamp - JD, DD.delay
    }

    function Yd(DD, JD) {
      var FD = "function" == typeof Symbol && DD[Symbol.iterator];
      if (!FD) return DD;
      var kD, sD, UD = FD.call(DD),
        xD = [];
      try {
        for (;
          (void 0 === JD || JD-- > 0) && !(kD = UD.next()).done;) xD.push(kD.value)
      } catch (dD) {
        sD = {
          error: dD
        }
      } finally {
        try {
          kD && !kD.done && (FD = UD.return) && FD.call(UD)
        } finally {
          if (sD) throw sD.error
        }
      }
      return xD
    }
    var Md, Nd;
    (Nd = Md || (Md = {}))[Nd.NotStarted = 0] = "NotStarted", Nd[Nd.Running = 1] = "Running", Nd[Nd.Stopped = 2] = "Stopped";
    var Rd = {
      type: "xstate.init"
    };

    function Hd(DD) {
      return void 0 === DD ? [] : [].concat(DD)
    }

    function od(DD) {
      return {
        type: "xstate.assign",
        assignment: DD
      }
    }

    function gd(DD, JD) {
      return "string" == typeof(DD = "string" == typeof DD && JD && JD[DD] ? JD[DD] : DD) ? {
        type: DD
      } : "function" == typeof DD ? {
        type: DD.name,
        exec: DD
      } : DD
    }

    function vd(DD) {
      return function(JD) {
        return DD === JD
      }
    }

    function Pd(DD) {
      return "string" == typeof DD ? {
        type: DD
      } : DD
    }

    function ld(DD, JD) {
      return {
        value: DD,
        context: JD,
        actions: [],
        changed: !1,
        matches: vd(DD)
      }
    }

    function Od(DD, JD, FD) {
      var kD = JD,
        sD = !1;
      return [DD.filter((function(DD) {
        if ("xstate.assign" === DD.type) {
          sD = !0;
          var JD = Object.assign({}, kD);
          return "function" == typeof DD.assignment ? JD = DD.assignment(kD, FD) : Object.keys(DD.assignment).forEach((function(sD) {
            JD[sD] = "function" == typeof DD.assignment[sD] ? DD.assignment[sD](kD, FD) : DD.assignment[sD]
          })), kD = JD, !1
        }
        return !0
      })), kD, sD]
    }

    function Qd(DD, JD) {
      void 0 === JD && (JD = {});
      var FD = Yd(Od(Hd(DD.states[DD.initial].entry).map((function(DD) {
          return gd(DD, JD.actions)
        })), DD.context, Rd), 2),
        kD = FD[0],
        sD = FD[1],
        UD = {
          config: DD,
          _options: JD,
          initialState: {
            value: DD.initial,
            actions: kD,
            context: sD,
            matches: vd(DD.initial)
          },
          transition: function(JD, FD) {
            var kD, sD, xD = "string" == typeof JD ? {
                value: JD,
                context: DD.context
              } : JD,
              dD = xD.value,
              uD = xD.context,
              pD = Pd(FD),
              zD = DD.states[dD];
            if (zD.on) {
              var jD = Hd(zD.on[pD.type]);
              try {
                for (var tD = function(DD) {
                    var JD = "function" == typeof Symbol && Symbol.iterator,
                      FD = JD && DD[JD],
                      kD = 0;
                    if (FD) return FD.call(DD);
                    if (DD && "number" == typeof DD.length) return {
                      next: function() {
                        return DD && kD >= DD.length && (DD = void 0), {
                          value: DD && DD[kD++],
                          done: !DD
                        }
                      }
                    };
                    throw new TypeError(JD ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(jD), eD = tD.next(); !eD.done; eD = tD.next()) {
                  var yD = eD.value;
                  if (void 0 === yD) return ld(dD, uD);
                  var hD = "string" == typeof yD ? {
                      target: yD
                    } : yD,
                    rD = hD.target,
                    GD = hD.actions,
                    BD = void 0 === GD ? [] : GD,
                    LD = hD.cond,
                    SD = void 0 === LD ? function() {
                      return !0
                    } : LD,
                    fD = void 0 === rD,
                    nD = null != rD ? rD : dD,
                    qD = DD.states[nD];
                  if (SD(uD, pD)) {
                    var ID = Yd(Od((fD ? Hd(BD) : [].concat(zD.exit, BD, qD.entry).filter((function(DD) {
                        return DD
                      }))).map((function(DD) {
                        return gd(DD, UD._options.actions)
                      })), uD, pD), 3),
                      cD = ID[0],
                      CD = ID[1],
                      ZD = ID[2],
                      VD = null != rD ? rD : dD;
                    return {
                      value: VD,
                      context: CD,
                      actions: cD,
                      changed: rD !== dD || cD.length > 0 || ZD,
                      matches: vd(VD)
                    }
                  }
                }
              } catch (Nd) {
                kD = {
                  error: Nd
                }
              } finally {
                try {
                  eD && !eD.done && (sD = tD.return) && sD.call(tD)
                } finally {
                  if (kD) throw kD.error
                }
              }
            }
            return ld(dD, uD)
          }
        };
      return UD
    }
    var Xd = function(DD, JD) {
      return DD.actions.forEach((function(FD) {
        var kD = FD.exec;
        return kD && kD(DD.context, JD)
      }))
    };

    function wd(DD) {
      var JD = DD.initialState,
        FD = Md.NotStarted,
        kD = new Set,
        sD = {
          _machine: DD,
          send: function(sD) {
            FD === Md.Running && (JD = DD.transition(JD, sD), Xd(JD, Pd(sD)), kD.forEach((function(DD) {
              return DD(JD)
            })))
          },
          subscribe: function(DD) {
            return kD.add(DD), DD(JD), {
              unsubscribe: function() {
                return kD.delete(DD)
              }
            }
          },
          start: function(kD) {
            if (kD) {
              var UD = "object" == typeof kD ? kD : {
                context: DD.config.context,
                value: kD
              };
              JD = {
                value: UD.value,
                actions: [],
                context: UD.context,
                matches: vd(UD.value)
              }
            }
            return FD = Md.Running, Xd(JD, Rd), sD
          },
          stop: function() {
            return FD = Md.Stopped, kD.clear(), sD
          },
          get state() {
            return JD
          },
          get status() {
            return FD
          }
        };
      return sD
    }

    function Wd(DD, JD) {
      let {
        getCastFn: FD,
        applyEventsSynchronously: kD,
        emitter: sD
      } = JD;
      return wd(Qd({
        id: "player",
        context: DD,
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
          castEvent: od({
            lastPlayedEvent: (DD, JD) => "CAST_EVENT" === JD.type ? JD.payload.event : DD.lastPlayedEvent
          }),
          recordTimeOffset: od(((DD, JD) => {
            let FD = DD.timeOffset;
            return "payload" in JD && "timeOffset" in JD.payload && (FD = JD.payload.timeOffset), {
              ...DD,
              timeOffset: FD,
              baselineTime: DD.events[0].timestamp + FD
            }
          })),
          play(DD) {
            var JD;
            const {
              timer: UD,
              events: xD,
              baselineTime: dD,
              lastPlayedEvent: uD
            } = DD;
            UD.clear();
            for (const FD of xD) Ed(FD, dD);
            const pD = function(DD, JD) {
              for (let FD = DD.length - 1; FD >= 0; FD--) {
                const kD = DD[FD];
                if (kD.type === Tx.Meta && kD.timestamp <= JD) return DD.slice(FD)
              }
              return DD
            }(xD, dD);
            let zD = null == uD ? void 0 : uD.timestamp;
            (null == uD ? void 0 : uD.type) === Tx.IncrementalSnapshot && uD.data.source === ix.MouseMove && (zD = uD.timestamp + (null == (JD = uD.data.positions[0]) ? void 0 : JD.timeOffset)), dD < (zD || 0) && sD.emit(Mx.PlayBack);
            const jD = new Array;
            for (const kD of pD)
              if (!(zD && zD < dD && (kD.timestamp <= zD || kD === uD)))
                if (kD.timestamp < dD) jD.push(kD);
                else {
                  const DD = FD(kD, !1);
                  UD.addAction({
                    doAction: () => {
                      DD()
                    },
                    delay: kD.delay
                  })
                } kD(jD), sD.emit(Mx.Flush), UD.start()
          },
          pause(DD) {
            DD.timer.clear()
          },
          resetLastPlayedEvent: od((DD => ({
            ...DD,
            lastPlayedEvent: null
          }))),
          startLive: od({
            baselineTime: (DD, JD) => (DD.timer.start(), "TO_LIVE" === JD.type && JD.payload.baselineTime ? JD.payload.baselineTime : Date.now())
          }),
          addEvent: od(((DD, JD) => {
            const {
              baselineTime: kD,
              timer: sD,
              events: UD
            } = DD;
            if ("ADD_EVENT" === JD.type) {
              const {
                event: DD
              } = JD.payload;
              Ed(DD, kD);
              let xD = UD.length - 1;
              if (!UD[xD] || UD[xD].timestamp <= DD.timestamp) UD.push(DD);
              else {
                let JD = -1,
                  FD = 0;
                for (; FD <= xD;) {
                  const JD = Math.floor((FD + xD) / 2);
                  UD[JD].timestamp <= DD.timestamp ? FD = JD + 1 : xD = JD - 1
                } - 1 === JD && (JD = FD), UD.splice(JD, 0, DD)
              }
              const dD = DD.timestamp < kD,
                uD = FD(DD, dD);
              dD ? uD() : sD.isActive() && sD.addAction({
                doAction: () => {
                  uD()
                },
                delay: DD.delay
              })
            }
            return {
              ...DD,
              events: UD
            }
          }))
        }
      }))
    }
    const Ad = new Map;

    function Du(DD, JD) {
      let FD = Ad.get(DD);
      return FD || (FD = new Map, Ad.set(DD, FD)), FD.has(JD) || FD.set(JD, []), FD.get(JD)
    }

    function Ju(DD, JD, FD) {
      return async kD => {
        if (kD && "object" === typeof kD && "rr_type" in kD) {
          if (FD && (FD.isUnchanged = !1), "ImageBitmap" === kD.rr_type && "args" in kD) {
            const sD = await Ju(DD, JD, FD)(kD.args);
            return await createImageBitmap.apply(null, sD)
          }
          if ("index" in kD) {
            if (FD || null === JD) return kD;
            const {
              rr_type: DD,
              index: sD
            } = kD;
            return Du(JD, DD)[sD]
          }
          if ("args" in kD) {
            const {
              rr_type: sD,
              args: UD
            } = kD;
            return new(0, window[sD])(...await Promise.all(UD.map(Ju(DD, JD, FD))))
          }
          if ("base64" in kD) return function(DD) {
            var JD, FD, kD, sD, UD, xD = .75 * DD.length,
              dD = DD.length,
              uD = 0;
            "=" === DD[DD.length - 1] && (xD--, "=" === DD[DD.length - 2] && xD--);
            var pD = new ArrayBuffer(xD),
              zD = new Uint8Array(pD);
            for (JD = 0; JD < dD; JD += 4) FD = zd[DD.charCodeAt(JD)], kD = zd[DD.charCodeAt(JD + 1)], sD = zd[DD.charCodeAt(JD + 2)], UD = zd[DD.charCodeAt(JD + 3)], zD[uD++] = FD << 2 | kD >> 4, zD[uD++] = (15 & kD) << 4 | sD >> 2, zD[uD++] = (3 & sD) << 6 | 63 & UD;
            return pD
          }(kD.base64);
          if ("src" in kD) {
            const JD = DD.get(kD.src);
            if (JD) return JD;
            {
              const JD = new Image;
              return JD.src = kD.src, DD.set(kD.src, JD), JD
            }
          }
          if ("data" in kD && "Blob" === kD.rr_type) {
            const sD = await Promise.all(kD.data.map(Ju(DD, JD, FD)));
            return new Blob(sD, {
              type: kD.type
            })
          }
        } else if (Array.isArray(kD)) {
          return await Promise.all(kD.map(Ju(DD, JD, FD)))
        }
        return kD
      }
    }
    const Fu = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function ku(DD) {
      let {
        mutation: JD,
        target: FD,
        type: kD,
        imageMap: sD,
        errorHandler: UD
      } = DD;
      try {
        const DD = function(DD, JD) {
          try {
            return JD === Ex.WebGL ? DD.getContext("webgl") || DD.getContext("experimental-webgl") : DD.getContext("webgl2")
          } catch (FD) {
            return null
          }
        }(FD, kD);
        if (!DD) return;
        if (JD.setter) return void(DD[JD.property] = JD.args[0]);
        const UD = DD[JD.property],
          xD = await Promise.all(JD.args.map(Ju(sD, DD)));
        ! function(DD, JD) {
          if (!(null == JD ? void 0 : JD.constructor)) return;
          const {
            name: FD
          } = JD.constructor;
          if (!Fu.includes(FD)) return;
          const kD = Du(DD, FD);
          kD.includes(JD) || kD.push(JD)
        }(DD, UD.apply(DD, xD))
      } catch (xD) {
        UD(JD, xD)
      }
    }
    async function su(DD) {
      let {
        event: JD,
        mutation: FD,
        target: kD,
        imageMap: sD,
        canvasEventMap: UD,
        errorHandler: xD
      } = DD;
      try {
        const DD = UD.get(JD) || FD,
          dD = "commands" in DD ? DD.commands : [DD];
        if ([Ex.WebGL, Ex.WebGL2].includes(FD.type)) {
          for (let DD = 0; DD < dD.length; DD++) {
            const JD = dD[DD];
            await ku({
              mutation: JD,
              type: FD.type,
              target: kD,
              imageMap: sD,
              errorHandler: xD
            })
          }
          return
        }
        await async function(DD) {
          let {
            event: JD,
            mutations: FD,
            target: kD,
            imageMap: sD,
            errorHandler: UD
          } = DD;
          const xD = kD.getContext("2d");
          if (!xD) return void UD(FD[0], new Error("Canvas context is null"));
          const dD = FD.map((async DD => Promise.all(DD.args.map(Ju(sD, xD)))));
          (await Promise.all(dD)).forEach(((DD, kD) => {
            const dD = FD[kD];
            try {
              if (dD.setter) return void(xD[dD.property] = dD.args[0]);
              const FD = xD[dD.property];
              "drawImage" === dD.property && "string" === typeof dD.args[0] ? (sD.get(JD), FD.apply(xD, dD.args)) : FD.apply(xD, DD)
            } catch (uD) {
              UD(dD, uD)
            }
          }))
        }({
          event: JD,
          mutations: dD,
          target: kD,
          imageMap: sD,
          errorHandler: xD
        })
      } catch (dD) {
        xD(FD, dD)
      }
    }
    class Uu {
      constructor(DD) {
        UD(this, "mediaMap", new Map), UD(this, "warn"), UD(this, "service"), UD(this, "speedService"), UD(this, "emitter"), UD(this, "getCurrentTime"), UD(this, "metadataCallbackMap", new Map), this.warn = DD.warn, this.service = DD.service, this.speedService = DD.speedService, this.emitter = DD.emitter, this.getCurrentTime = DD.getCurrentTime, this.emitter.on(Mx.Start, this.start.bind(this)), this.emitter.on(Mx.SkipStart, this.start.bind(this)), this.emitter.on(Mx.Pause, this.pause.bind(this)), this.emitter.on(Mx.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((JD, FD) => {
          this.syncTargetWithState(FD), DD.pause && FD.pause()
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
      seekTo(DD) {
        let {
          time: JD,
          target: FD,
          mediaState: kD
        } = DD;
        if (kD.isPlaying) {
          const DD = (JD - kD.lastInteractionTimeOffset) / 1e3 * kD.playbackRate,
            sD = "duration" in FD && FD.duration;
          if (Number.isNaN(sD)) return void this.waitForMetadata(FD);
          let UD = kD.currentTimeAtLastInteraction + DD;
          FD.loop && !1 !== sD && (UD %= sD), FD.currentTime = UD
        } else FD.pause(), FD.currentTime = kD.currentTimeAtLastInteraction
      }
      waitForMetadata(DD) {
        if (this.metadataCallbackMap.has(DD)) return;
        if (!("addEventListener" in DD)) return;
        const JD = () => {
          this.metadataCallbackMap.delete(DD);
          const JD = this.mediaMap.get(DD);
          JD && this.seekTo({
            time: this.getCurrentTime(),
            target: DD,
            mediaState: JD
          })
        };
        this.metadataCallbackMap.set(DD, JD), DD.addEventListener("loadedmetadata", JD, {
          once: !0
        })
      }
      getMediaStateFromMutation(DD) {
        let {
          target: JD,
          timeOffset: FD,
          mutation: kD
        } = DD;
        const sD = this.mediaMap.get(JD),
          {
            type: UD,
            playbackRate: xD,
            currentTime: dD,
            muted: uD,
            volume: pD,
            loop: zD
          } = kD;
        return {
          isPlaying: UD === Yx.Play || UD !== Yx.Pause && ((null == sD ? void 0 : sD.isPlaying) || null !== JD.getAttribute("autoplay")),
          currentTimeAtLastInteraction: dD ?? (null == sD ? void 0 : sD.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: FD,
          playbackRate: xD ?? (null == sD ? void 0 : sD.playbackRate) ?? 1,
          volume: pD ?? (null == sD ? void 0 : sD.volume) ?? 1,
          muted: uD ?? (null == sD ? void 0 : sD.muted) ?? null === JD.getAttribute("muted"),
          loop: zD ?? (null == sD ? void 0 : sD.loop) ?? null === JD.getAttribute("loop")
        }
      }
      syncTargetWithState(DD) {
        const JD = this.mediaMap.get(DD);
        if (!JD) return;
        const {
          muted: FD,
          loop: kD,
          volume: sD,
          isPlaying: UD
        } = JD, xD = this.service.state.matches("paused"), dD = JD.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: DD,
            mediaState: JD
          }), DD.volume !== sD && (DD.volume = sD), DD.muted = FD, DD.loop = kD, DD.playbackRate !== dD && (DD.playbackRate = dD), UD && !xD ? DD.play() : DD.pause()
        } catch (uD) {
          this.warn(`Failed to replay media interactions: ${uD.message||uD}`)
        }
      }
      addMediaElements(DD, JD, FD) {
        if (!["AUDIO", "VIDEO"].includes(DD.nodeName)) return;
        const kD = DD,
          sD = FD.getMeta(kD);
        if (!sD || !("attributes" in sD)) return;
        const UD = this.service.state.matches("paused"),
          xD = sD.attributes;
        let dD = !1;
        dD = xD.rr_mediaState ? "played" === xD.rr_mediaState : null !== kD.getAttribute("autoplay"), dD && UD && kD.pause();
        let uD = 1;
        "number" === typeof xD.rr_mediaPlaybackRate && (uD = xD.rr_mediaPlaybackRate);
        let pD = !1;
        pD = "boolean" === typeof xD.rr_mediaMuted ? xD.rr_mediaMuted : null !== kD.getAttribute("muted");
        let zD = !1;
        zD = "boolean" === typeof xD.rr_mediaLoop ? xD.rr_mediaLoop : null !== kD.getAttribute("loop");
        let jD = 1;
        "number" === typeof xD.rr_mediaVolume && (jD = xD.rr_mediaVolume);
        let tD = 0;
        "number" === typeof xD.rr_mediaCurrentTime && (tD = xD.rr_mediaCurrentTime), this.mediaMap.set(kD, {
          isPlaying: dD,
          currentTimeAtLastInteraction: tD,
          lastInteractionTimeOffset: JD,
          playbackRate: uD,
          volume: jD,
          muted: pD,
          loop: zD
        }), this.syncTargetWithState(kD)
      }
      mediaMutation(DD) {
        let {
          target: JD,
          timeOffset: FD,
          mutation: kD
        } = DD;
        this.mediaMap.set(JD, this.getMediaStateFromMutation({
          target: JD,
          timeOffset: FD,
          mutation: kD
        })), this.syncTargetWithState(JD)
      }
      isSupportedMediaElement(DD) {
        return ["AUDIO", "VIDEO"].includes(DD.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function xu(DD, JD) {
      if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
      const FD = DD,
        kD = FD.open,
        sD = kD && FD.matches("dialog:modal"),
        UD = FD.getAttribute("rr_open_mode"),
        xD = "string" === typeof(null == JD ? void 0 : JD.attributes.open) || "string" === typeof FD.getAttribute("open"),
        dD = "modal" === UD;
      kD && !(sD && "non-modal" === UD || !sD && dD) || (FD.isConnected ? (kD && FD.close(), xD && (dD ? FD.showModal() : FD.show())) : console.warn("dialog is not attached to the dom", FD))
    }

    function du(DD, JD) {
      if ("DIALOG" !== DD.nodeName || DD instanceof kU) return;
      const FD = DD;
      FD.isConnected ? null === JD.attributes.open && (FD.removeAttribute("open"), FD.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", FD)
    }
    const uu = function(DD) {
        return {
          all: DD = DD || new Map,
          on: function(JD, FD) {
            var kD = DD.get(JD);
            kD ? kD.push(FD) : DD.set(JD, [FD])
          },
          off: function(JD, FD) {
            var kD = DD.get(JD);
            kD && (FD ? kD.splice(kD.indexOf(FD) >>> 0, 1) : DD.set(JD, []))
          },
          emit: function(JD, FD) {
            var kD = DD.get(JD);
            kD && kD.slice().map((function(DD) {
              DD(FD)
            })), (kD = DD.get("*")) && kD.slice().map((function(DD) {
              DD(JD, FD)
            }))
          }
        }
      },
      pu = "[replayer]",
      zu = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function ju(DD) {
      return DD.type == Tx.IncrementalSnapshot && (DD.data.source == ix.TouchMove || DD.data.source == ix.MouseInteraction && DD.data.type == mx.TouchStart)
    }
    class tu {
      constructor(DD, JD) {
        var FD = this;
        if (UD(this, "wrapper"), UD(this, "iframe"), UD(this, "UNSAFE_replayCanvas", !1), UD(this, "service"), UD(this, "speedService"), UD(this, "config"), UD(this, "usingVirtualDom", !1), UD(this, "virtualDom", new cU), UD(this, "mouse"), UD(this, "mouseTail", null), UD(this, "tailPositions", []), UD(this, "emitter", uu()), UD(this, "nextUserInteractionEvent"), UD(this, "legacy_missingNodeRetryMap", {}), UD(this, "cache", wF()), UD(this, "imageMap", new Map), UD(this, "canvasEventMap", new Map), UD(this, "mirror", CD()), UD(this, "styleMirror", new cx), UD(this, "mediaManager"), UD(this, "firstFullSnapshot", null), UD(this, "newDocumentQueue", []), UD(this, "mousePos", null), UD(this, "touchActive", null), UD(this, "lastMouseDownEvent", null), UD(this, "lastHoveredRootNode"), UD(this, "lastSelectionData", null), UD(this, "constructedStyleMutations", []), UD(this, "adoptedStyleSheets", []), UD(this, "handleResize", (DD => {
            this.iframe.style.display = "inherit";
            for (const JD of [this.mouseTail, this.iframe]) JD && (JD.setAttribute("width", String(DD.width)), JD.setAttribute("height", String(DD.height)))
          })), UD(this, "applyEventsSynchronously", (DD => {
            for (const JD of DD) {
              switch (JD.type) {
                case Tx.DomContentLoaded:
                case Tx.Load:
                  continue;
                case Tx.FullSnapshot:
                case Tx.Meta:
                case Tx.Plugin:
                case Tx.IncrementalSnapshot:
              }
              this.getCastFn(JD, !0)()
            }
          })), UD(this, "getCastFn", (function(DD) {
            let JD, kD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (DD.type) {
              case Tx.DomContentLoaded:
              case Tx.Load:
                break;
              case Tx.Custom:
                JD = () => {
                  FD.emitter.emit(Mx.CustomEvent, DD)
                };
                break;
              case Tx.Meta:
                JD = () => FD.emitter.emit(Mx.Resize, {
                  width: DD.data.width,
                  height: DD.data.height
                });
                break;
              case Tx.FullSnapshot:
                JD = () => {
                  var JD;
                  if (FD.firstFullSnapshot) {
                    if (FD.firstFullSnapshot === DD) return void(FD.firstFullSnapshot = !0)
                  } else FD.firstFullSnapshot = !0;
                  FD.mediaManager.reset(), FD.styleMirror.reset(), FD.rebuildFullSnapshot(DD, kD), null == (JD = FD.iframe.contentWindow) || JD.scrollTo(DD.data.initialOffset)
                };
                break;
              case Tx.IncrementalSnapshot:
                JD = () => {
                  if (FD.applyIncremental(DD, kD), !kD && (DD === FD.nextUserInteractionEvent && (FD.nextUserInteractionEvent = null, FD.backToNormal()), FD.config.skipInactive && !FD.nextUserInteractionEvent)) {
                    for (const JD of FD.service.state.context.events)
                      if (!(JD.timestamp <= DD.timestamp) && FD.isUserInteraction(JD)) {
                        JD.delay - DD.delay > FD.config.inactivePeriodThreshold * FD.speedService.state.context.timer.speed && (FD.nextUserInteractionEvent = JD);
                        break
                      } if (FD.nextUserInteractionEvent) {
                      const JD = FD.nextUserInteractionEvent.delay - DD.delay,
                        kD = {
                          speed: Math.min(Math.round(JD / 5e3), FD.config.maxSpeed)
                        };
                      FD.speedService.send({
                        type: "FAST_FORWARD",
                        payload: kD
                      }), FD.emitter.emit(Mx.SkipStart, kD)
                    }
                  }
                }
            }
            return () => {
              JD && JD();
              for (const JD of FD.config.plugins || []) JD.handler && JD.handler(DD, kD, {
                replayer: FD
              });
              FD.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: DD
                }
              });
              const sD = FD.service.state.context.events.length - 1;
              if (!FD.config.liveMode && DD === FD.service.state.context.events[sD]) {
                const JD = () => {
                  sD < FD.service.state.context.events.length - 1 || (FD.backToNormal(), FD.service.send("END"), FD.emitter.emit(Mx.Finish))
                };
                let kD = 50;
                DD.type === Tx.IncrementalSnapshot && DD.data.source === ix.MouseMove && DD.data.positions.length && (kD += Math.max(0, -DD.data.positions[0].timeOffset)), setTimeout(JD, kD)
              }
              FD.emitter.emit(Mx.EventCast, DD)
            }
          })), !(null == JD ? void 0 : JD.liveMode) && DD.length < 2) throw new Error("Replayer need at least 2 events.");
        const kD = {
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
          mouseTail: zu,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, kD, JD), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Mx.Resize, this.handleResize), this.setupDom();
        for (const UD of this.config.plugins || []) UD.getMirror && UD.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Mx.Flush, (() => {
          if (this.usingVirtualDom) {
            const FD = {
              mirror: this.mirror,
              applyCanvas: (DD, JD, FD) => {
                su({
                  event: DD,
                  mutation: JD,
                  target: FD,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (DD, JD) => {
                DD.source === ix.StyleSheetRule ? this.applyStyleSheetRule(DD, JD) : DD.source === ix.StyleDeclaration && this.applyStyleDeclaration(DD, JD)
              },
              afterAppend: (DD, JD) => {
                for (const FD of this.config.plugins || []) FD.onBuild && FD.onBuild(DD, {
                  id: JD,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              SU(this.iframe.contentDocument, this.virtualDom, FD, this.virtualDom.mirror)
            } catch (DD) {
              this.warn(DD)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const DD in this.legacy_missingNodeRetryMap) try {
                const JD = this.legacy_missingNodeRetryMap[DD],
                  kD = nU(JD.node, this.mirror, this.virtualDom.mirror);
                SU(kD, JD.node, FD, this.virtualDom.mirror), JD.node = kD
              } catch (JD) {
                this.warn(JD)
              }
            this.constructedStyleMutations.forEach((DD => {
              this.applyStyleSheetMutation(DD)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((DD => {
              this.applyAdoptedStyleSheet(DD)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [DD, JD] = this.lastMouseDownEvent;
            DD.dispatchEvent(JD)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Mx.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const sD = new Kd([], {
          speed: this.config.speed
        });
        this.service = Wd({
          events: DD.map((DD => JD && JD.unpackFn ? JD.unpackFn(DD) : DD)).sort(((DD, JD) => DD.timestamp - JD.timestamp)),
          timer: sD,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((DD => {
          this.emitter.emit(Mx.StateChange, {
            player: DD
          })
        })), this.speedService = wd(Qd({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: sD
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
            setSpeed: (DD, JD) => {
              "payload" in JD && DD.timer.setSpeed(JD.payload.speed)
            },
            recordSpeed: od({
              normalSpeed: DD => DD.timer.speed
            }),
            restoreSpeed: DD => {
              DD.timer.setSpeed(DD.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((DD => {
          this.emitter.emit(Mx.StateChange, {
            speed: DD
          })
        })), this.mediaManager = new Uu({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const xD = this.service.state.context.events.find((DD => DD.type === Tx.Meta)),
          dD = this.service.state.context.events.find((DD => DD.type === Tx.FullSnapshot));
        if (xD) {
          const {
            width: DD,
            height: JD
          } = xD.data;
          setTimeout((() => {
            this.emitter.emit(Mx.Resize, {
              width: DD,
              height: JD
            })
          }), 0)
        }
        dD && setTimeout((() => {
          var DD;
          this.firstFullSnapshot || (this.firstFullSnapshot = dD, this.rebuildFullSnapshot(dD), null == (DD = this.iframe.contentWindow) || DD.scrollTo(dD.data.initialOffset))
        }), 1), this.service.state.context.events.find(ju) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(DD, JD) {
        return this.emitter.on(DD, JD), this
      }
      off(DD, JD) {
        return this.emitter.off(DD, JD), this
      }
      setConfig(DD) {
        Object.keys(DD).forEach((JD => {
          DD[JD], this.config[JD] = DD[JD]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof DD.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: DD.speed
          }
        }), "undefined" !== typeof DD.mouseTail && (!1 === DD.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const DD = this.service.state.context.events[0],
          JD = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: DD.timestamp,
          endTime: JD.timestamp,
          totalTime: JD.timestamp - DD.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: DD,
          events: JD
        } = this.service.state.context;
        return DD - JD[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var JD, FD;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: DD
          }
        }), null == (FD = null == (JD = this.iframe.contentDocument) ? void 0 : JD.getElementsByTagName("html")[0]) || FD.classList.remove("rrweb-paused"), this.emitter.emit(Mx.Start)
      }
      pause(DD) {
        var JD, FD;
        void 0 === DD && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof DD && (this.play(DD), this.service.send({
          type: "PAUSE"
        })), null == (FD = null == (JD = this.iframe.contentDocument) ? void 0 : JD.getElementsByTagName("html")[0]) || FD.classList.add("rrweb-paused"), this.emitter.emit(Mx.Pause)
      }
      resume() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(DD), this.emitter.emit(Mx.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Mx.Destroy)
      }
      startLive(DD) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: DD
          }
        })
      }
      addEvent(DD) {
        const JD = this.config.unpackFn ? this.config.unpackFn(DD) : DD;
        ju(JD) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: JD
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
        this.cache = wF()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(DD) {
          var JD;
          if (!DD.root.isConnected) throw new Error(WF);
          const FD = DD.root.ownerDocument.createElement("iframe");
          for (const [sD, UD] of Object.entries(DD.iframeAttributes || {})) "sandbox" !== sD && FD.setAttribute(sD, UD);
          FD.setAttribute("sandbox", "allow-same-origin"), DD.root.appendChild(FD);
          const kD = FD.contentDocument;
          if (!kD || !FD.contentWindow) throw null == (JD = FD.parentNode) || JD.removeChild(FD), new Error(WF);
          return AF.add(kD), FD
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (md(this.iframe.contentWindow, this.iframe.contentDocument), hx(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const FD = [],
          kD = new Set,
          sD = (JD, sD) => {
            if ("DIALOG" === JD.nodeName && kD.add(JD), this.collectIframeAndAttachDocument(FD, JD), this.mediaManager.isSupportedMediaElement(JD)) {
              const {
                events: FD
              } = this.service.state.context;
              this.mediaManager.addMediaElements(JD, DD.timestamp - FD[0].timestamp, this.mirror)
            }
            for (const DD of this.config.plugins || []) DD.onBuild && DD.onBuild(JD, {
              id: sD,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), sk(DD.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: sD,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), sD(this.iframe.contentDocument, DD.data.node.id);
        for (const {
            mutationInQueue: dD,
            builtNode: uD
          }
          of FD) this.attachDocumentToIframe(dD, uD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== dD));
        const {
          documentElement: UD,
          head: xD
        } = this.iframe.contentDocument;
        this.insertStyleRules(UD, xD), kD.forEach((DD => xu(DD))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Mx.FullsnapshotRebuilded, DD), JD || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(DD, JD) {
        var FD;
        const kD = (sD = this.config.blockClass, [`.${sD} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var sD;
        if (this.config.pauseAnimation && kD.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), kD.length)
          if (this.usingVirtualDom) {
            const FD = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(FD, RU(FD, this.virtualDom.unserializedId)), DD.insertBefore(FD, JD), FD.rules.push({
              source: ix.StyleSheetRule,
              adds: kD.map(((DD, JD) => ({
                rule: DD,
                index: JD
              })))
            })
          } else {
            const sD = document.createElement("style");
            DD.insertBefore(sD, JD);
            for (let DD = 0; DD < kD.length; DD++) null == (FD = sD.sheet) || FD.insertRule(kD[DD], DD)
          }
      }
      attachDocumentToIframe(DD, JD) {
        const FD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          kD = [],
          sD = new Set,
          UD = (DD, UD) => {
            "DIALOG" === DD.nodeName && sD.add(DD), this.collectIframeAndAttachDocument(kD, DD);
            const xD = FD.getMeta(DD);
            if ((null == xD ? void 0 : xD.type) === Nx.Element && "HTML" === (null == xD ? void 0 : xD.tagName.toUpperCase())) {
              const {
                documentElement: DD,
                head: FD
              } = JD.contentDocument;
              this.insertStyleRules(DD, FD)
            }
            if (!this.usingVirtualDom)
              for (const JD of this.config.plugins || []) JD.onBuild && JD.onBuild(DD, {
                id: UD,
                replayer: this
              })
          };
        kk(DD.node, {
          doc: JD.contentDocument,
          mirror: FD,
          hackCss: !0,
          skipChild: !1,
          afterAppend: UD,
          cache: this.cache
        }), UD(JD.contentDocument, DD.node.id);
        for (const {
            mutationInQueue: xD,
            builtNode: dD
          }
          of kD) this.attachDocumentToIframe(xD, dD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== xD));
        sD.forEach((DD => xu(DD)))
      }
      collectIframeAndAttachDocument(DD, JD) {
        if (Bx(JD, this.mirror)) {
          const FD = this.newDocumentQueue.find((DD => DD.parentId === this.mirror.getId(JD)));
          FD && DD.push({
            mutationInQueue: FD,
            builtNode: JD
          })
        }
      }
      waitForStylesheetLoad() {
        var DD;
        const JD = null == (DD = this.iframe.contentDocument) ? void 0 : DD.head;
        if (JD) {
          const DD = new Set;
          let FD, kD = this.service.state;
          const sD = () => {
            kD = this.service.state
          };
          this.emitter.on(Mx.Start, sD), this.emitter.on(Mx.Pause, sD);
          const UD = () => {
            this.emitter.off(Mx.Start, sD), this.emitter.off(Mx.Pause, sD)
          };
          JD.querySelectorAll('link[rel="stylesheet"]').forEach((JD => {
            JD.sheet || (DD.add(JD), JD.addEventListener("load", (() => {
              DD.delete(JD), 0 === DD.size && -1 !== FD && (kD.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Mx.LoadStylesheetEnd), FD && clearTimeout(FD), UD())
            })))
          })), DD.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Mx.LoadStylesheetStart), FD = setTimeout((() => {
            kD.matches("playing") && this.play(this.getCurrentTime()), FD = -1, UD()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const DD = [];
        for (const JD of this.service.state.context.events)
          if (JD.type === Tx.IncrementalSnapshot && JD.data.source === ix.CanvasMutation) {
            DD.push(this.deserializeAndPreloadCanvasEvents(JD.data, JD));
            ("commands" in JD.data ? JD.data.commands : [JD.data]).forEach((DD => {
              this.preloadImages(DD, JD)
            }))
          } return Promise.all(DD)
      }
      preloadImages(DD, JD) {
        if ("drawImage" === DD.property && "string" === typeof DD.args[0] && !this.imageMap.has(JD)) {
          const DD = document.createElement("canvas"),
            JD = DD.getContext("2d"),
            FD = null == JD ? void 0 : JD.createImageData(DD.width, DD.height);
          null == JD || JD.putImageData(FD, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(DD, JD) {
        if (!this.canvasEventMap.has(JD)) {
          const FD = {
            isUnchanged: !0
          };
          if ("commands" in DD) {
            const kD = await Promise.all(DD.commands.map((async DD => {
              const JD = await Promise.all(DD.args.map(Ju(this.imageMap, null, FD)));
              return {
                ...DD,
                args: JD
              }
            })));
            !1 === FD.isUnchanged && this.canvasEventMap.set(JD, {
              ...DD,
              commands: kD
            })
          } else {
            const kD = await Promise.all(DD.args.map(Ju(this.imageMap, null, FD)));
            !1 === FD.isUnchanged && this.canvasEventMap.set(JD, {
              ...DD,
              args: kD
            })
          }
        }
      }
      applyIncremental(DD, JD) {
        var FD, kD, sD;
        const {
          data: UD
        } = DD;
        switch (UD.source) {
          case ix.Mutation:
            try {
              this.applyMutation(UD, JD)
            } catch (xD) {
              this.warn(`Exception in mutation ${xD.message||xD}`, UD)
            }
            break;
          case ix.Drag:
          case ix.TouchMove:
          case ix.MouseMove:
            if (JD) {
              const DD = UD.positions[UD.positions.length - 1];
              this.mousePos = {
                x: DD.x,
                y: DD.y,
                id: DD.id,
                debugData: UD
              }
            } else UD.positions.forEach((FD => {
              const kD = {
                doAction: () => {
                  this.moveAndHover(FD.x, FD.y, FD.id, JD, UD)
                },
                delay: FD.timeOffset + DD.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(kD)
            })), this.timer.addAction({
              doAction() {},
              delay: DD.delay - (null == (FD = UD.positions[0]) ? void 0 : FD.timeOffset)
            });
            break;
          case ix.MouseInteraction: {
            if (-1 === UD.id) break;
            const DD = new Event(VD(mx[UD.type])),
              FD = this.mirror.vY(UD.id);
            if (!FD) return this.debugNodeNotFound(UD, UD.id);
            this.emitter.emit(Mx.MouseInteraction, {
              type: UD.type,
              target: FD
            });
            const {
              triggerFocus: kD
            } = this.config;
            switch (UD.type) {
              case mx.Blur:
                "blur" in FD && FD.blur();
                break;
              case mx.Focus:
                kD && FD.focus && FD.focus({
                  preventScroll: !0
                });
                break;
              case mx.Click:
              case mx.TouchStart:
              case mx.TouchEnd:
              case mx.MouseDown:
              case mx.MouseUp:
                JD ? (UD.type === mx.TouchStart ? this.touchActive = !0 : UD.type === mx.TouchEnd && (this.touchActive = !1), UD.type === mx.MouseDown ? this.lastMouseDownEvent = [FD, DD] : UD.type === mx.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: UD.x || 0,
                  y: UD.y || 0,
                  id: UD.id,
                  debugData: UD
                }) : (UD.type === mx.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(UD.x || 0, UD.y || 0, UD.id, JD, UD), UD.type === mx.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : UD.type === mx.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : UD.type === mx.TouchEnd ? this.mouse.classList.remove("touch-active") : FD.dispatchEvent(DD));
                break;
              case mx.TouchCancel:
                JD ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                FD.dispatchEvent(DD)
            }
            break
          }
          case ix.Scroll:
            if (-1 === UD.id) break;
            if (this.usingVirtualDom) {
              const DD = this.virtualDom.mirror.vY(UD.id);
              if (!DD) return this.debugNodeNotFound(UD, UD.id);
              DD.scrollData = UD;
              break
            }
            this.applyScroll(UD, JD);
            break;
          case ix.ViewportResize:
            this.emitter.emit(Mx.Resize, {
              width: UD.width,
              height: UD.height
            });
            break;
          case ix.Input:
            if (-1 === UD.id) break;
            if (this.usingVirtualDom) {
              const DD = this.virtualDom.mirror.vY(UD.id);
              if (!DD) return this.debugNodeNotFound(UD, UD.id);
              DD.inputData = UD;
              break
            }
            this.applyInput(UD);
            break;
          case ix.MediaInteraction: {
            const JD = this.usingVirtualDom ? this.virtualDom.mirror.vY(UD.id) : this.mirror.vY(UD.id);
            if (!JD) return this.debugNodeNotFound(UD, UD.id);
            const FD = JD,
              {
                events: kD
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: FD,
              timeOffset: DD.timestamp - kD[0].timestamp,
              mutation: UD
            });
            break
          }
          case ix.StyleSheetRule:
          case ix.StyleDeclaration:
            this.usingVirtualDom ? UD.styleId ? this.constructedStyleMutations.push(UD) : UD.id && (null == (kD = this.virtualDom.mirror.vY(UD.id)) || kD.rules.push(UD)) : this.applyStyleSheetMutation(UD);
            break;
          case ix.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const JD = this.virtualDom.mirror.vY(UD.id);
              if (!JD) return this.debugNodeNotFound(UD, UD.id);
              JD.canvasMutations.push({
                event: DD,
                mutation: UD
              })
            } else {
              const JD = this.mirror.vY(UD.id);
              if (!JD) return this.debugNodeNotFound(UD, UD.id);
              su({
                event: DD,
                mutation: UD,
                target: JD,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case ix.Font:
            try {
              const DD = new FontFace(UD.family, UD.buffer ? new Uint8Array(JSON.parse(UD.fontSource)) : UD.fontSource, UD.descriptors);
              null == (sD = this.iframe.contentDocument) || sD.fonts.add(DD)
            } catch (xD) {
              this.warn(xD)
            }
            break;
          case ix.Selection:
            if (JD) {
              this.lastSelectionData = UD;
              break
            }
            this.applySelection(UD);
            break;
          case ix.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(UD) : this.applyAdoptedStyleSheet(UD)
        }
      }
      applyMutation(DD, JD) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && JD && (this.usingVirtualDom = !0, NU(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const uD in this.legacy_missingNodeRetryMap) try {
            const DD = this.legacy_missingNodeRetryMap[uD],
              JD = MU(DD.node, this.virtualDom, this.mirror);
            JD && (DD.node = JD)
          } catch (dD) {
            this.warn(dD)
          }
        const FD = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        DD.removes = DD.removes.filter((JD => !!FD.vY(JD.id) || (this.warnNodeNotFound(DD, JD.id), !1))), DD.removes.forEach((JD => {
          var kD;
          const sD = FD.vY(JD.id);
          if (!sD) return;
          let UD = FD.vY(JD.parentId);
          if (!UD) return this.warnNodeNotFound(DD, JD.parentId);
          if (JD.isShadow && fx(UD) && (UD = UD.shadowRoot), FD.removeNodeFromMap(sD), UD) try {
            UD.removeChild(sD), this.usingVirtualDom && "#text" === sD.nodeName && "STYLE" === UD.nodeName && (null == (kD = UD.rules) ? void 0 : kD.length) > 0 && (UD.rules = [])
          } catch (dD) {
            if (!(dD instanceof DOMException)) throw dD;
            this.warn("parent could not remove child in mutation", UD, sD, DD)
          }
        }));
        const kD = {
            ...this.legacy_missingNodeRetryMap
          },
          sD = [],
          UD = DD => {
            var JD, UD;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let xD = FD.vY(DD.parentId);
            if (!xD) return DD.node.type === Nx.Document ? this.newDocumentQueue.push(DD) : sD.push(DD);
            DD.node.isShadow && (fx(xD) || xD.attachShadow({
              mode: "open"
            }), xD = xD.shadowRoot);
            let dD = null,
              uD = null;
            if (DD.previousId && (dD = FD.vY(DD.previousId)), DD.nextId && (uD = FD.vY(DD.nextId)), (DD => {
                let JD = null;
                return DD.nextId && (JD = FD.vY(DD.nextId)), null !== DD.nextId && void 0 !== DD.nextId && -1 !== DD.nextId && !JD
              })(DD)) return sD.push(DD);
            if (DD.node.rootId && !FD.vY(DD.node.rootId)) return;
            const pD = DD.node.rootId ? FD.vY(DD.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Bx(xD, FD)) return void this.attachDocumentToIframe(DD, xD);
            const zD = (DD, JD) => {
                if (!this.usingVirtualDom) {
                  xu(DD);
                  for (const FD of this.config.plugins || []) FD.onBuild && FD.onBuild(DD, {
                    id: JD,
                    replayer: this
                  })
                }
              },
              jD = kk(DD.node, {
                doc: pD,
                mirror: FD,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: zD
              });
            if (-1 === DD.previousId || -1 === DD.nextId) return void(kD[DD.node.id] = {
              node: jD,
              mutation: DD
            });
            const tD = FD.getMeta(xD);
            if (tD && tD.type === Nx.Element && DD.node.type === Nx.Text) {
              const DD = Array.isArray(xD.childNodes) ? xD.childNodes : Array.from(xD.childNodes);
              if ("textarea" === tD.tagName)
                for (const JD of DD) JD.nodeType === xD.TEXT_NODE && xD.removeChild(JD);
              else if ("style" === tD.tagName && 1 === DD.length)
                for (const JD of DD) JD.nodeType !== xD.TEXT_NODE || FD.hasNode(JD) || (jD.textContent = JD.textContent, xD.removeChild(JD))
            } else if ((null == tD ? void 0 : tD.type) === Nx.Document) {
              const FD = xD;
              DD.node.type === Nx.DocumentType && (null == (JD = FD.childNodes[0]) ? void 0 : JD.nodeType) === Node.DOCUMENT_TYPE_NODE && FD.removeChild(FD.childNodes[0]), "HTML" === jD.nodeName && FD.documentElement && FD.removeChild(FD.documentElement)
            }
            if (dD && dD.nextSibling && dD.nextSibling.parentNode ? xD.insertBefore(jD, dD.nextSibling) : uD && uD.parentNode ? xD.contains(uD) ? xD.insertBefore(jD, uD) : xD.insertBefore(jD, null) : xD.appendChild(jD), zD(jD, DD.node.id), this.usingVirtualDom && "#text" === jD.nodeName && "STYLE" === xD.nodeName && (null == (UD = xD.rules) ? void 0 : UD.length) > 0 && (xD.rules = []), Bx(jD, this.mirror)) {
              const DD = this.mirror.getId(jD),
                JD = this.newDocumentQueue.find((JD => JD.parentId === DD));
              JD && (this.attachDocumentToIframe(JD, jD), this.newDocumentQueue = this.newDocumentQueue.filter((DD => DD !== JD)))
            }(DD.previousId || DD.nextId) && this.legacy_resolveMissingNode(kD, xD, jD, DD)
          };
        DD.adds.forEach((DD => {
          UD(DD)
        }));
        const xD = Date.now();
        for (; sD.length;) {
          const DD = rx(sD);
          if (sD.length = 0, Date.now() - xD > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", DD);
            break
          }
          for (const JD of DD) {
            FD.vY(JD.value.parentId) ? Gx(JD, (DD => {
              UD(DD)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", JD)
          }
        }
        Object.keys(kD).length && Object.assign(this.legacy_missingNodeRetryMap, kD), Ix(DD.texts).forEach((JD => {
          var kD;
          const sD = FD.vY(JD.id);
          if (!sD) {
            if (DD.removes.find((DD => DD.id === JD.id))) return;
            return this.warnNodeNotFound(DD, JD.id)
          }
          const UD = sD.parentElement;
          if (JD.value && UD && "STYLE" === UD.tagName ? sD.textContent = XF(JD.value, this.cache) : sD.textContent = JD.value, this.usingVirtualDom) {
            const DD = sD.parentNode;
            (null == (kD = null == DD ? void 0 : DD.rules) ? void 0 : kD.length) > 0 && (DD.rules = [])
          }
        })), DD.attributes.forEach((JD => {
          var kD;
          const sD = FD.vY(JD.id);
          if (!sD) {
            if (DD.removes.find((DD => DD.id === JD.id))) return;
            return this.warnNodeNotFound(DD, JD.id)
          }
          for (const DD in JD.attributes)
            if ("string" === typeof DD) {
              const xD = JD.attributes[DD];
              if (null === xD) sD.removeAttribute(DD), "open" === DD && du(sD, JD);
              else if ("string" === typeof xD) try {
                if ("_cssText" === DD && ("LINK" === sD.nodeName || "STYLE" === sD.nodeName)) try {
                  const DD = FD.getMeta(sD),
                    kD = kk({
                      ...DD,
                      attributes: {
                        ...DD.attributes,
                        ...JD.attributes
                      }
                    }, {
                      doc: sD.ownerDocument,
                      mirror: FD,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(DD.attributes, JD.attributes);
                  const UD = sD.nextSibling,
                    xD = sD.parentNode;
                  if (kD && xD) {
                    xD.removeChild(sD), xD.insertBefore(kD, UD), FD.replace(JD.id, kD);
                    break
                  }
                } catch (UD) {}
                if ("value" === DD && "TEXTAREA" === sD.nodeName) {
                  const DD = sD;
                  DD.childNodes.forEach((JD => DD.removeChild(JD)));
                  const JD = null == (kD = sD.ownerDocument) ? void 0 : kD.createTextNode(xD);
                  JD && DD.appendChild(JD)
                } else sD.setAttribute(DD, xD);
                "rr_open_mode" === DD && "DIALOG" === sD.nodeName && xu(sD, JD)
              } catch (dD) {
                this.warn("An error occurred may due to the checkout feature.", dD)
              } else if ("style" === DD) {
                const DD = xD,
                  JD = sD;
                for (const FD in DD)
                  if (!1 === DD[FD]) JD.style.removeProperty(FD);
                  else if (DD[FD] instanceof Array) {
                  const kD = DD[FD];
                  JD.style.setProperty(FD, kD[0], kD[1])
                } else {
                  const kD = DD[FD];
                  JD.style.setProperty(FD, kD)
                }
              }
            }
        }))
      }
      applyScroll(DD, JD) {
        var FD, kD;
        const sD = this.mirror.vY(DD.id);
        if (!sD) return this.debugNodeNotFound(DD, DD.id);
        const UD = this.mirror.getMeta(sD);
        if (sD === this.iframe.contentDocument) null == (FD = this.iframe.contentWindow) || FD.scrollTo({
          top: DD.y,
          left: DD.x,
          behavior: JD ? "auto" : "smooth"
        });
        else if ((null == UD ? void 0 : UD.type) === Nx.Document) null == (kD = sD.defaultView) || kD.scrollTo({
          top: DD.y,
          left: DD.x,
          behavior: JD ? "auto" : "smooth"
        });
        else try {
          sD.scrollTo({
            top: DD.y,
            left: DD.x,
            behavior: JD ? "auto" : "smooth"
          })
        } catch (xD) {}
      }
      applyInput(DD) {
        const JD = this.mirror.vY(DD.id);
        if (!JD) return this.debugNodeNotFound(DD, DD.id);
        try {
          JD.checked = DD.isChecked, JD.value = DD.text
        } catch (FD) {}
      }
      applySelection(DD) {
        try {
          const JD = new Set,
            FD = DD.xt.map((DD => {
              let {
                start: FD,
                startOffset: kD,
                end: sD,
                endOffset: UD
              } = DD;
              const xD = this.mirror.vY(FD),
                dD = this.mirror.vY(sD);
              if (!xD || !dD) return;
              const uD = new Range;
              uD.setStart(xD, kD), uD.setEnd(dD, UD);
              const pD = xD.ownerDocument,
                zD = null == pD ? void 0 : pD.getSelection();
              return zD && JD.add(zD), {
                range: uD,
                selection: zD
              }
            }));
          JD.forEach((DD => DD.removeAllRanges())), FD.forEach((DD => {
            var JD;
            return DD && (null == (JD = DD.selection) ? void 0 : JD.addRange(DD.range))
          }))
        } catch (JD) {}
      }
      applyStyleSheetMutation(DD) {
        var JD;
        let FD = null;
        DD.styleId ? FD = this.styleMirror.getStyle(DD.styleId) : DD.id && (FD = (null == (JD = this.mirror.vY(DD.id)) ? void 0 : JD.sheet) || null), FD && (DD.source === ix.StyleSheetRule ? this.applyStyleSheetRule(DD, FD) : DD.source === ix.StyleDeclaration && this.applyStyleDeclaration(DD, FD))
      }
      applyStyleSheetRule(DD, JD) {
        var FD, kD, sD, UD;
        if (null == (FD = DD.adds) || FD.forEach((DD => {
            let {
              rule: FD,
              index: kD
            } = DD;
            try {
              if (Array.isArray(kD)) {
                const {
                  positions: DD,
                  index: sD
                } = qx(kD), UD = nx(JD.cssRules, DD);
                null == UD || UD.insertRule(FD, sD)
              } else {
                const DD = void 0 === kD ? void 0 : Math.min(kD, JD.cssRules.length);
                null == JD || JD.insertRule(FD, DD)
              }
            } catch (sD) {}
          })), null == (kD = DD.removes) || kD.forEach((DD => {
            let {
              index: FD
            } = DD;
            try {
              if (Array.isArray(FD)) {
                const {
                  positions: DD,
                  index: kD
                } = qx(FD), sD = nx(JD.cssRules, DD);
                null == sD || sD.deleteRule(kD || 0)
              } else null == JD || JD.deleteRule(FD)
            } catch (kD) {}
          })), "string" === typeof DD.replace) try {
          null == (sD = JD.replace) || sD.call(JD, DD.replace)
        } catch (xD) {}
        if ("string" === typeof DD.replaceSync) try {
          null == (UD = JD.replaceSync) || UD.call(JD, DD.replaceSync)
        } catch (xD) {}
      }
      applyStyleDeclaration(DD, JD) {
        if (DD.set) {
          const FD = nx(JD.rules, DD.index);
          (null == FD ? void 0 : FD.style) && FD.style.setProperty(DD.set.property, DD.set.value, DD.set.priority)
        }
        if (DD.remove) {
          const FD = nx(JD.rules, DD.index);
          (null == FD ? void 0 : FD.style) && FD.style.removeProperty(DD.remove.property)
        }
      }
      applyAdoptedStyleSheet(DD) {
        var JD;
        const FD = this.mirror.vY(DD.id);
        if (!FD) return;
        null == (JD = DD.styles) || JD.forEach((DD => {
          var JD;
          let kD = null,
            sD = null;
          if (fx(FD) ? sD = (null == (JD = FD.ownerDocument) ? void 0 : JD.defaultView) || null : "#document" === FD.nodeName && (sD = FD.defaultView), sD) try {
            kD = new sD.CSSStyleSheet, this.styleMirror.add(kD, DD.styleId), this.applyStyleSheetRule({
              source: ix.StyleSheetRule,
              adds: DD.rules
            }, kD)
          } catch (UD) {}
        }));
        let kD = 0;
        const sD = (DD, JD) => {
          const FD = JD.map((DD => this.styleMirror.getStyle(DD))).filter((DD => null !== DD));
          fx(DD) ? DD.shadowRoot.adoptedStyleSheets = FD : "#document" === DD.nodeName && (DD.adoptedStyleSheets = FD), FD.length !== JD.length && kD < 10 && (setTimeout((() => sD(DD, JD)), 0 + 100 * kD), kD++)
        };
        sD(FD, DD.styleIds)
      }
      legacy_resolveMissingNode(DD, JD, FD, kD) {
        const {
          previousId: sD,
          nextId: UD
        } = kD, xD = sD && DD[sD], dD = UD && DD[UD];
        if (xD) {
          const {
            node: kD,
            mutation: sD
          } = xD;
          JD.insertBefore(kD, FD), delete DD[sD.node.id], delete this.legacy_missingNodeRetryMap[sD.node.id], (sD.previousId || sD.nextId) && this.legacy_resolveMissingNode(DD, JD, kD, sD)
        }
        if (dD) {
          const {
            node: kD,
            mutation: sD
          } = dD;
          JD.insertBefore(kD, FD.nextSibling), delete DD[sD.node.id], delete this.legacy_missingNodeRetryMap[sD.node.id], (sD.previousId || sD.nextId) && this.legacy_resolveMissingNode(DD, JD, kD, sD)
        }
      }
      moveAndHover(DD, JD, FD, kD, sD) {
        const UD = this.mirror.vY(FD);
        if (!UD) return this.debugNodeNotFound(sD, FD);
        const xD = Sx(UD, this.iframe),
          dD = DD * xD.absoluteScale + xD.x,
          uD = JD * xD.absoluteScale + xD.y;
        this.mouse.style.left = `${dD}px`, this.mouse.style.top = `${uD}px`, kD || this.drawMouseTail({
          x: dD,
          y: uD
        }), this.hoverElements(UD)
      }
      drawMouseTail(DD) {
        if (!this.mouseTail) return;
        const {
          lineCap: JD,
          lineWidth: FD,
          strokeStyle: kD,
          duration: sD
        } = !0 === this.config.mouseTail ? zu : Object.assign({}, zu, this.config.mouseTail), UD = () => {
          if (!this.mouseTail) return;
          const DD = this.mouseTail.getContext("2d");
          DD && this.tailPositions.length && (DD.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), DD.beginPath(), DD.lineWidth = FD, DD.lineCap = JD, DD.strokeStyle = kD, DD.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((JD => DD.lineTo(JD.x, JD.y))), DD.stroke())
        };
        this.tailPositions.push(DD), UD(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((JD => JD !== DD)), UD()
        }), sD / this.speedService.state.context.timer.speed)
      }
      hoverElements(DD) {
        var JD;
        null == (JD = this.lastHoveredRootNode || this.iframe.contentDocument) || JD.querySelectorAll(".\\:hover").forEach((DD => {
          DD.classList.remove(":hover")
        })), this.lastHoveredRootNode = DD.getRootNode();
        let FD = DD;
        for (; FD;) FD.classList && FD.classList.add(":hover"), FD = FD.parentElement
      }
      isUserInteraction(DD) {
        return DD.type === Tx.IncrementalSnapshot && (DD.data.source > ix.Mutation && DD.data.source <= ix.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Mx.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(DD, JD) {
        this.warn(`Node with id '${JD}' not found. `, DD)
      }
      warnCanvasMutationFailed(DD, JD) {
        this.warn("Has error on canvas update", JD, "canvas mutation:", DD)
      }
      debugNodeNotFound(DD, JD) {
        this.debug(`Node with id '${JD}' not found. `, DD)
      }
      warn() {
        if (this.config.showWarning) {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.config.logger.warn(pu, ...JD)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
          this.config.logger.log(pu, ...JD)
        }
      }
    }
    const {
      addCustomEvent: eu
    } = Td, {
      freezePage: yu
    } = Td, {
      takeFullSnapshot: hu
    } = Td
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);