/*! For license information please see v5qzeo.323.6f22805b.chunk.js.LICENSE.txt */
export const id = 323;
export const ids = [323];
export const modules = {
  43082: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => cq,
      f: () => hq,
      g: () => wq,
      i: () => BV
    });
    var lY, HY = Object.defineProperty,
      vY = (YY, QY, bY) => ((YY, QY, bY) => QY in YY ? HY(YY, QY, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bY
      }) : YY[QY] = bY)(YY, "symbol" !== typeof QY ? QY + "" : QY, bY),
      qY = Object.defineProperty,
      BY = (YY, QY, bY) => ((YY, QY, bY) => QY in YY ? qY(YY, QY, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bY
      }) : YY[QY] = bY)(YY, "symbol" !== typeof QY ? QY + "" : QY, bY),
      VY = (YY => (YY[YY.Document = 0] = "Document", YY[YY.DocumentType = 1] = "DocumentType", YY[YY.Element = 2] = "Element", YY[YY.Text = 3] = "Text", YY[YY.CDATA = 4] = "CDATA", YY[YY.Comment = 5] = "Comment", YY))(VY || {});
    const yY = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      pY = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ZY = {},
      fY = {};

    function CY(YY) {
      if (ZY[YY]) return ZY[YY];
      const QY = globalThis[YY],
        bY = QY.prototype,
        lY = YY in yY ? yY[YY] : void 0,
        HY = Boolean(lY && lY.every((YY => {
          var QY, lY;
          return Boolean(null == (lY = null == (QY = Object.getOwnPropertyDescriptor(bY, YY)) ? void 0 : QY.get) ? void 0 : lY.toString().includes("[native code]"))
        }))),
        vY = YY in pY ? pY[YY] : void 0,
        qY = Boolean(vY && vY.every((YY => {
          var QY;
          return "function" === typeof bY[YY] && (null == (QY = bY[YY]) ? void 0 : QY.toString().includes("[native code]"))
        })));
      if (HY && qY && !globalThis.Zone) return ZY[YY] = QY.prototype, QY.prototype;
      try {
        const lY = document.createElement("iframe");
        lY.style.display = "none", document.body.appendChild(lY);
        const HY = lY.contentWindow;
        if (!HY) return QY.prototype;
        const vY = HY[YY].prototype;
        if (!vY) return lY.remove(), bY;
        const qY = navigator.userAgent;
        return qY.includes("Safari") && !qY.includes("Chrome") ? (lY.classList.add("rr-block"), lY.setAttribute("__rrwebUntaintedMutationObserver", ""), fY[YY] = () => lY.remove()) : lY.remove(), ZY[YY] = vY
      } catch {
        return bY
      }
    }
    const oY = {};

    function FY(YY, QY, bY) {
      var lY, HY;
      const vY = null == (lY = oY[YY]) ? void 0 : lY[bY];
      if (vY) return vY.call(QY);
      const qY = CY(YY),
        BY = null == (HY = Object.getOwnPropertyDescriptor(qY, bY)) ? void 0 : HY.get;
      return BY ? ((oY[YY] || (oY[YY] = {}))[bY] = BY, BY.call(QY)) : QY[bY]
    }
    const xY = {};

    function KY(YY, QY, bY) {
      const lY = `${YY}.${String(bY)}`;
      if (xY[lY]) return xY[lY].bind(QY);
      const HY = CY(YY)[bY];
      return "function" !== typeof HY ? QY[bY] : (xY[lY] = HY, HY.bind(QY))
    }
    let eY = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (eY = () => (new Date).getTime());
    const DY = {
      ownerDocument: function(YY) {
        return FY("Node", YY, "ownerDocument")
      },
      childNodes: function(YY) {
        return FY("Node", YY, "childNodes")
      },
      parentNode: function(YY) {
        return FY("Node", YY, "parentNode")
      },
      parentElement: function(YY) {
        return FY("Node", YY, "parentElement")
      },
      textContent: function(YY) {
        return FY("Node", YY, "textContent")
      },
      firstChild: function(YY) {
        return FY("Node", YY, "firstChild")
      },
      lastChild: function(YY) {
        return FY("Node", YY, "lastChild")
      },
      nextSibling: function(YY) {
        return FY("Node", YY, "nextSibling")
      },
      previousSibling: function(YY) {
        return FY("Node", YY, "previousSibling")
      },
      contains: function(YY, QY) {
        return KY("Node", YY, "contains")(QY)
      },
      getRootNode: function(YY) {
        return KY("Node", YY, "getRootNode")()
      },
      host: function(YY) {
        return YY && "host" in YY ? FY("ShadowRoot", YY, "host") : null
      },
      styleSheets: function(YY) {
        return YY.styleSheets
      },
      shadowRoot: function(YY) {
        return YY && "shadowRoot" in YY ? FY("Element", YY, "shadowRoot") : null
      },
      querySelector: function(YY, QY) {
        return FY("Element", YY, "querySelector")(QY)
      },
      querySelectorAll: function(YY, QY) {
        return FY("Element", YY, "querySelectorAll")(QY)
      },
      nowTimestamp: eY,
      mutationObserverCtor: function() {
        return [CY("MutationObserver").constructor, fY.MutationObserver ?? (() => {})]
      },
      patch: function(YY, QY, bY) {
        try {
          if (!(QY in YY)) return () => {};
          const lY = YY[QY],
            HY = bY(lY);
          return "function" === typeof HY && (HY.prototype = HY.prototype || {}, Object.defineProperties(HY, {
            __rrweb_original__: {
              enumerable: !1,
              value: lY
            }
          })), YY[QY] = HY, () => {
            YY[QY] = lY
          }
        } catch {
          return () => {}
        }
      }
    };

    function GY(YY) {
      return YY.nodeType === YY.ELEMENT_NODE
    }

    function AY(YY) {
      const QY = YY && "host" in YY && "mode" in YY && DY.host(YY) || null;
      return Boolean(QY && "shadowRoot" in QY && DY.shadowRoot(QY) === YY)
    }

    function LY(YY) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(YY)
    }

    function mY(YY) {
      try {
        const bY = YY.rules || YY.cssRules;
        if (!bY) return null;
        let lY = YY.href;
        !lY && YY.ownerNode && (lY = YY.ownerNode.baseURI);
        const HY = Array.from(bY, (YY => PY(YY, lY))).join("");
        return (QY = HY).includes(" background-clip: text;") && !QY.includes(" -webkit-background-clip: text;") && (QY = QY.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), QY
      } catch (bY) {
        return null
      }
      var QY
    }

    function PY(YY, QY) {
      if (function(YY) {
          return "styleSheet" in YY
        }(YY)) {
        let QY;
        try {
          QY = mY(YY.styleSheet) || function(YY) {
            const {
              cssText: QY
            } = YY;
            if (QY.split('"').length < 3) return QY;
            const bY = ["@import", `url(${JSON.stringify(YY.href)})`];
            return "" === YY.layerName ? bY.push("layer") : YY.layerName && bY.push(`layer(${YY.layerName})`), YY.supportsText && bY.push(`supports(${YY.supportsText})`), YY.media.length && bY.push(YY.media.mediaText), bY.join(" ") + ";"
          }(YY)
        } catch (bY) {
          QY = YY.cssText
        }
        return YY.styleSheet.href ? WY(QY, YY.styleSheet.href) : QY
      } {
        let bY = YY.cssText;
        return function(YY) {
          return "selectorText" in YY
        }(YY) && YY.selectorText.includes(":") && (bY = function(YY) {
          const QY = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return YY.replace(QY, "$1\\$2")
        }(bY)), QY ? WY(bY, QY) : bY
      }
    }
    class rY {
      constructor() {
        BY(this, "idNodeMap", new Map), BY(this, "nodeMetaMap", new WeakMap)
      }
      getId(YY) {
        var QY;
        if (!YY) return -1;
        return (null == (QY = this.getMeta(YY)) ? void 0 : QY.id) ?? -1
      }
      eT(YY) {
        return this.idNodeMap.get(YY) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(YY) {
        return this.nodeMetaMap.get(YY) || null
      }
      removeNodeFromMap(YY) {
        const QY = this.getId(YY);
        this.idNodeMap.delete(QY), YY.childNodes && YY.childNodes.forEach((YY => this.removeNodeFromMap(YY)))
      }
      has(YY) {
        return this.idNodeMap.has(YY)
      }
      hasNode(YY) {
        return this.nodeMetaMap.has(YY)
      }
      add(YY, QY) {
        const bY = QY.id;
        this.idNodeMap.set(bY, YY), this.nodeMetaMap.set(YY, QY)
      }
      replace(YY, QY) {
        const bY = this.eT(YY);
        if (bY) {
          const YY = this.nodeMetaMap.get(bY);
          YY && this.nodeMetaMap.set(QY, YY)
        }
        this.idNodeMap.set(YY, QY)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function jY() {
      return new rY
    }

    function cY(YY) {
      let {
        element: QY,
        maskInputOptions: bY,
        tagName: lY,
        type: HY,
        value: vY,
        maskInputFn: qY
      } = YY, BY = vY || "";
      const VY = HY && hY(HY);
      return (bY[lY.toLowerCase()] || VY && bY[VY]) && (BY = qY ? qY(BY, QY) : "*".repeat(BY.length)), BY
    }

    function hY(YY) {
      return YY.toLowerCase()
    }
    const wY = "__rrweb_original__";

    function dY(YY) {
      const QY = YY.type;
      return YY.hasAttribute("data-rr-is-password") ? "password" : QY ? hY(QY) : null
    }

    function gY(YY, QY) {
      let bY;
      try {
        bY = new URL(YY, QY ?? window.location.href)
      } catch (HY) {
        return null
      }
      const lY = bY.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == lY ? void 0 : lY[1]) ?? null
    }
    const zY = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      iY = /^(?:[a-z+]+:)?\/\//i,
      uY = /^www\..*/i,
      OY = /^(data:)([^,]*),(.*)/i;

    function WY(YY, QY) {
      return (YY || "").replace(zY, ((YY, bY, lY, HY, vY, qY) => {
        const BY = lY || vY || qY,
          VY = bY || HY || "";
        if (!BY) return YY;
        if (iY.test(BY) || uY.test(BY)) return `url(${VY}${BY}${VY})`;
        if (OY.test(BY)) return `url(${VY}${BY}${VY})`;
        if ("/" === BY[0]) return `url(${VY}${function(YY){let QY="";return QY=YY.indexOf("//")>-1?YY.split("/").slice(0,3).join("/"):YY.split("/")[0],QY=QY.split("?")[0],QY}(QY)+BY}${VY})`;
        const yY = BY.split("#")[0],
          pY = BY.substring(yY.length),
          ZY = QY.split("#")[0].split("/"),
          fY = yY.split("/");
        ZY.pop();
        for (const QY of fY) "." !== QY && (".." === QY ? ZY.pop() : ZY.push(QY));
        return `url(${VY}${ZY.join("/")}${pY}${VY})`
      }))
    }
    const tY = "(?:/\\*[^*]*\\*/)|[\\s;]",
      EY = new RegExp(`${tY}|\\b(0)px?`, "g"),
      UY = new RegExp(tY, "g");

    function NY(YY) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? YY.replace(UY, "") : YY.replace(EY, "$1")
    }

    function IY(YY, QY) {
      return function(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const lY = Array.from(QY.childNodes),
          HY = [];
        let vY = 0;
        if (lY.length > 1 && YY && "string" === typeof YY) {
          let QY = NY(YY, bY);
          const qY = QY.length / YY.length;
          for (let BY = 1; BY < lY.length; BY++)
            if (lY[BY].textContent && "string" === typeof lY[BY].textContent) {
              const VY = NY(lY[BY].textContent, bY),
                yY = 100;
              let pY = 3;
              for (; pY < VY.length && (VY[pY].match(/[a-zA-Z0-9]/) || -1 !== VY.indexOf(VY.substring(0, pY), 1)); pY++);
              for (; pY < VY.length; pY++) {
                let ZY = VY.substring(0, pY),
                  fY = QY.split(ZY),
                  CY = -1;
                if (2 === fY.length) CY = fY[0].length;
                else if (fY.length > 2 && "" === fY[0] && "" !== lY[BY - 1].textContent) CY = QY.indexOf(ZY, 1);
                else if (1 === fY.length) {
                  if (ZY = ZY.substring(0, ZY.length - 1), fY = QY.split(ZY), fY.length <= 1) return HY.push(YY), HY;
                  pY = yY + 1
                } else pY === VY.length - 1 && (CY = QY.indexOf(ZY));
                if (fY.length >= 2 && pY > yY) {
                  const YY = lY[BY - 1].textContent;
                  if (YY && "string" === typeof YY) {
                    const bY = NY(YY).length;
                    CY = QY.indexOf(ZY, bY)
                  } - 1 === CY && (CY = fY[0].length)
                }
                if (-1 !== CY) {
                  let BY = Math.floor(CY / qY);
                  for (; BY > 0 && BY < YY.length;) {
                    if (vY += 1, vY > 50 * lY.length) return HY.push(YY), HY;
                    const VY = NY(YY.substring(0, BY), bY);
                    if (VY.length === CY) {
                      HY.push(YY.substring(0, BY)), YY = YY.substring(BY), QY = QY.substring(CY);
                      break
                    }
                    VY.length < CY ? BY += Math.max(1, Math.floor((CY - VY.length) / qY)) : BY -= Math.max(1, Math.floor((VY.length - CY) * qY))
                  }
                  break
                }
              }
            }
        }
        return HY.push(YY), HY
      }(YY, QY).join("/* rr_split */")
    }
    let sY = 1;
    const nY = new RegExp("[^a-z0-9-_:]");

    function MY() {
      return sY++
    }
    let aY, XY;
    const TY = /^[^ \t\n\r\u000c]+/,
      RY = /^[, \t\n\r\u000c]+/;
    const SY = new WeakMap;

    function JY(YY, QY) {
      return QY && "" !== QY.trim() ? YQ(YY, QY) : QY
    }

    function kY(YY) {
      return Boolean("svg" === YY.tagName || YY.ownerSVGElement)
    }

    function YQ(YY, QY) {
      let bY = SY.get(YY);
      if (bY || (bY = YY.createElement("a"), SY.set(YY, bY)), QY) {
        if (QY.startsWith("blob:") || QY.startsWith("data:")) return QY
      } else QY = "";
      return bY.setAttribute("href", QY), bY.href
    }

    function QQ(YY, QY, bY, lY) {
      return lY ? "src" === bY || "href" === bY && ("use" !== QY || "#" !== lY[0]) || "xlink:href" === bY && "#" !== lY[0] || "background" === bY && ["table", "td", "th"].includes(QY) ? JY(YY, lY) : "srcset" === bY ? function(YY, QY) {
        if ("" === QY.trim()) return QY;
        let bY = 0;

        function lY(YY) {
          let lY;
          const HY = YY.exec(QY.substring(bY));
          return HY ? (lY = HY[0], bY += lY.length, lY) : ""
        }
        const HY = [];
        for (; lY(RY), !(bY >= QY.length);) {
          let vY = lY(TY);
          if ("," === vY.slice(-1)) vY = JY(YY, vY.substring(0, vY.length - 1)), HY.push(vY);
          else {
            let lY = "";
            vY = JY(YY, vY);
            let qY = !1;
            for (;;) {
              const YY = QY.charAt(bY);
              if ("" === YY) {
                HY.push((vY + lY).trim());
                break
              }
              if (qY) ")" === YY && (qY = !1);
              else {
                if ("," === YY) {
                  bY += 1, HY.push((vY + lY).trim());
                  break
                }
                "(" === YY && (qY = !0)
              }
              lY += YY, bY += 1
            }
          }
        }
        return HY.join(", ")
      }(YY, lY) : "style" === bY ? WY(lY, YQ(YY)) : "object" === QY && "data" === bY ? JY(YY, lY) : lY : lY
    }

    function bQ(YY, QY, bY) {
      return ["video", "audio"].includes(YY) && "autoplay" === hY(QY)
    }

    function lQ(YY, QY, bY) {
      if (!YY) return !1;
      if (YY.nodeType !== YY.ELEMENT_NODE) return !!bY && lQ(DY.parentNode(YY), QY, bY);
      for (let lY = YY.classList.length; lY--;) {
        const bY = YY.classList[lY];
        if (QY.test(bY)) return !0
      }
      return !!bY && lQ(DY.parentNode(YY), QY, bY)
    }

    function HQ(YY, QY, bY, lY) {
      let HY;
      if (GY(YY)) {
        if (HY = YY, !DY.childNodes(HY).length) return !1
      } else {
        if (null === DY.parentElement(YY)) return !1;
        HY = DY.parentElement(YY)
      }
      try {
        if ("string" === typeof QY) {
          if (lY) {
            if (HY.closest(`.${QY}`)) return !0
          } else if (HY.classList.contains(QY)) return !0
        } else if (lQ(HY, QY, lY)) return !0;
        if (bY)
          if (lY) {
            if (HY.closest(bY)) return !0
          } else if (HY.matches(bY)) return !0
      } catch (vY) {}
      return !1
    }

    function vQ(YY, QY) {
      const {
        doc: bY,
        mirror: lY,
        blockClass: HY,
        blockSelector: vY,
        needsMask: qY,
        inlineStylesheet: BY,
        maskInputOptions: yY = {},
        maskTextFn: pY,
        maskInputFn: ZY,
        dataURLOptions: fY = {},
        inlineImages: CY,
        recordCanvas: oY,
        keepIframeSrcFn: FY,
        newlyAddedElement: xY = !1,
        cssCaptured: KY = !1
      } = QY, eY = function(YY, QY) {
        if (!QY.hasNode(YY)) return;
        const bY = QY.getId(YY);
        return 1 === bY ? void 0 : bY
      }(bY, lY);
      switch (YY.nodeType) {
        case YY.DOCUMENT_NODE:
          return "CSS1Compat" !== YY.compatMode ? {
            type: VY.Document,
            childNodes: [],
            compatMode: YY.compatMode
          } : {
            type: VY.Document,
            childNodes: []
          };
        case YY.DOCUMENT_TYPE_NODE:
          return {
            type: VY.DocumentType, name: YY.name, publicId: YY.publicId, systemId: YY.systemId, rootId: eY
          };
        case YY.ELEMENT_NODE:
          return function(YY, QY) {
            const {
              doc: bY,
              blockClass: lY,
              blockSelector: HY,
              inlineStylesheet: vY,
              maskInputOptions: qY = {},
              maskInputFn: BY,
              dataURLOptions: yY = {},
              inlineImages: pY,
              recordCanvas: ZY,
              keepIframeSrcFn: fY,
              newlyAddedElement: CY = !1,
              rootId: oY
            } = QY, FY = function(YY, QY, bY) {
              try {
                if ("string" === typeof QY) {
                  if (YY.classList.contains(QY)) return !0
                } else
                  for (let bY = YY.classList.length; bY--;) {
                    const lY = YY.classList[bY];
                    if (QY.test(lY)) return !0
                  }
                if (bY) return YY.matches(bY)
              } catch (lY) {}
              return !1
            }(YY, lY, HY), xY = function(YY) {
              if (YY instanceof HTMLFormElement) return "form";
              const QY = hY(YY.tagName);
              return nY.test(QY) ? "div" : QY
            }(YY);
            let KY = {};
            const eY = YY.attributes.length;
            for (let VY = 0; VY < eY; VY++) {
              const QY = YY.attributes[VY];
              bQ(xY, QY.name, QY.value) || (KY[QY.name] = QQ(bY, xY, hY(QY.name), QY.value))
            }
            if ("link" === xY && vY) {
              const QY = Array.from(bY.styleSheets).find((QY => QY.href === YY.href));
              let lY = null;
              QY && (lY = mY(QY)), lY && (delete KY.rel, delete KY.href, KY._cssText = lY)
            }
            if ("style" === xY && YY.sheet) {
              let QY = mY(YY.sheet);
              QY && (YY.childNodes.length > 1 && (QY = IY(QY, YY)), KY._cssText = QY)
            }
            if (["input", "textarea", "select"].includes(xY)) {
              const QY = YY.value,
                bY = YY.checked;
              "radio" !== KY.type && "checkbox" !== KY.type && "submit" !== KY.type && "button" !== KY.type && QY ? KY.value = cY({
                element: YY,
                type: dY(YY),
                tagName: xY,
                value: QY,
                maskInputOptions: qY,
                maskInputFn: BY
              }) : bY && (KY.checked = bY)
            }
            "option" === xY && (YY.selected && !qY.select ? KY.selected = !0 : delete KY.selected);
            "dialog" === xY && YY.open && (KY.rr_open_mode = YY.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === xY && ZY)
              if ("2d" === YY.__context)(function(YY) {
                const QY = YY.getContext("2d");
                if (!QY) return !0;
                for (let bY = 0; bY < YY.width; bY += 50)
                  for (let lY = 0; lY < YY.height; lY += 50) {
                    const HY = QY.getImageData,
                      vY = wY in HY ? HY[wY] : HY;
                    if (new Uint32Array(vY.call(QY, bY, lY, Math.min(50, YY.width - bY), Math.min(50, YY.height - lY)).data.buffer).some((YY => 0 !== YY))) return !1
                  }
                return !0
              })(YY) || (KY.rr_dataURL = YY.toDataURL(yY.type, yY.quality));
              else if (!("__context" in YY)) {
              const QY = YY.toDataURL(yY.type, yY.quality),
                lY = bY.createElement("canvas");
              lY.width = YY.width, lY.height = YY.height;
              QY !== lY.toDataURL(yY.type, yY.quality) && (KY.rr_dataURL = QY)
            }
            if ("img" === xY && pY) {
              aY || (aY = bY.createElement("canvas"), XY = aY.getContext("2d"));
              const QY = YY,
                lY = QY.currentSrc || QY.getAttribute("src") || "<unknown-src>",
                HY = QY.crossOrigin,
                vY = () => {
                  QY.removeEventListener("load", vY);
                  try {
                    aY.width = QY.naturalWidth, aY.height = QY.naturalHeight, XY.drawImage(QY, 0, 0), KY.rr_dataURL = aY.toDataURL(yY.type, yY.quality)
                  } catch (YY) {
                    if ("anonymous" !== QY.crossOrigin) return QY.crossOrigin = "anonymous", void(QY.complete && 0 !== QY.naturalWidth ? vY() : QY.addEventListener("load", vY));
                    console.warn(`Cannot inline img src=${lY}! Error: ${YY}`)
                  }
                  "anonymous" === QY.crossOrigin && (HY ? KY.crossOrigin = HY : QY.removeAttribute("crossorigin"))
                };
              QY.complete && 0 !== QY.naturalWidth ? vY() : QY.addEventListener("load", vY)
            }
            if (["audio", "video"].includes(xY)) {
              const QY = KY;
              QY.rr_mediaState = YY.paused ? "paused" : "played", QY.rr_mediaCurrentTime = YY.currentTime, QY.rr_mediaPlaybackRate = YY.playbackRate, QY.rr_mediaMuted = YY.muted, QY.rr_mediaLoop = YY.loop, QY.rr_mediaVolume = YY.volume
            }
            CY || (YY.scrollLeft && (KY.rr_scrollLeft = YY.scrollLeft), YY.scrollTop && (KY.rr_scrollTop = YY.scrollTop));
            if (FY) {
              const {
                width: QY,
                height: bY
              } = YY.getBoundingClientRect();
              KY = {
                class: KY.class,
                rr_width: `${QY}px`,
                rr_height: `${bY}px`
              }
            }
            "iframe" !== xY || fY(KY.src) || (YY.contentDocument || (KY.rr_src = KY.src), delete KY.src);
            let DY;
            try {
              customElements.get(xY) && (DY = !0)
            } catch (GY) {}
            return {
              type: VY.Element,
              tagName: xY,
              attributes: KY,
              childNodes: [],
              isSVG: kY(YY) || void 0,
              needBlock: FY,
              rootId: oY,
              isCustom: DY
            }
          }(YY, {
            doc: bY,
            blockClass: HY,
            blockSelector: vY,
            inlineStylesheet: BY,
            maskInputOptions: yY,
            maskInputFn: ZY,
            dataURLOptions: fY,
            inlineImages: CY,
            recordCanvas: oY,
            keepIframeSrcFn: FY,
            newlyAddedElement: xY,
            rootId: eY
          });
        case YY.TEXT_NODE:
          return function(YY, QY) {
            const {
              needsMask: bY,
              maskTextFn: lY,
              rootId: HY,
              cssCaptured: vY
            } = QY, qY = DY.parentNode(YY), BY = qY && qY.tagName;
            let yY = "";
            const pY = "STYLE" === BY || void 0,
              ZY = "SCRIPT" === BY || void 0;
            ZY ? yY = "SCRIPT_PLACEHOLDER" : vY || (yY = DY.textContent(YY), pY && yY && (yY = WY(yY, YQ(QY.doc))));
            !pY && !ZY && yY && bY && (yY = lY ? lY(yY, DY.parentElement(YY)) : yY.replace(/[\S]/g, "*"));
            return {
              type: VY.Text,
              textContent: yY || "",
              rootId: HY
            }
          }(YY, {
            doc: bY,
            needsMask: qY,
            maskTextFn: pY,
            rootId: eY,
            cssCaptured: KY
          });
        case YY.CDATA_SECTION_NODE:
          return {
            type: VY.CDATA, textContent: "", rootId: eY
          };
        case YY.COMMENT_NODE:
          return {
            type: VY.Comment, textContent: DY.textContent(YY) || "", rootId: eY
          };
        default:
          return !1
      }
    }

    function qQ(YY) {
      return void 0 === YY || null === YY ? "" : YY.toLowerCase()
    }

    function BQ(YY) {
      return !0 === YY || "all" === YY ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === YY,
        headMetaDescKeywords: "all" === YY,
        headTitleMutations: "all" === YY
      } : YY || {}
    }

    function VQ(YY, QY) {
      const {
        doc: bY,
        mirror: lY,
        blockClass: HY,
        blockSelector: vY,
        maskTextClass: qY,
        maskTextSelector: BY,
        skipChild: yY = !1,
        inlineStylesheet: pY = !0,
        maskInputOptions: ZY = {},
        maskTextFn: fY,
        maskInputFn: CY,
        slimDOMOptions: oY,
        dataURLOptions: FY = {},
        inlineImages: xY = !1,
        recordCanvas: KY = !1,
        onSerialize: eY,
        onIframeLoad: mY,
        iframeLoadTimeout: PY = 5e3,
        onStylesheetLoad: rY,
        stylesheetLoadTimeout: jY = 5e3,
        keepIframeSrcFn: cY = () => !1,
        newlyAddedElement: hY = !1,
        cssCaptured: wY = !1
      } = QY;
      let {
        needsMask: dY
      } = QY, {
        preserveWhiteSpace: zY = !0
      } = QY;
      if (!dY) {
        dY = HQ(YY, qY, BY, void 0 === dY)
      }
      const iY = vQ(YY, {
        doc: bY,
        mirror: lY,
        blockClass: HY,
        blockSelector: vY,
        needsMask: dY,
        inlineStylesheet: pY,
        maskInputOptions: ZY,
        maskTextFn: fY,
        maskInputFn: CY,
        dataURLOptions: FY,
        inlineImages: xY,
        recordCanvas: KY,
        keepIframeSrcFn: cY,
        newlyAddedElement: hY,
        cssCaptured: wY
      });
      if (!iY) return console.warn(YY, "not serialized"), null;
      let uY;
      uY = lY.hasNode(YY) ? lY.getId(YY) : function(YY, QY) {
        if (QY.comment && YY.type === VY.Comment) return !0;
        if (YY.type === VY.Element) {
          if (QY.script && ("script" === YY.tagName || "link" === YY.tagName && ("preload" === YY.attributes.rel && "script" === YY.attributes.as || "modulepreload" === YY.attributes.rel) || "link" === YY.tagName && "prefetch" === YY.attributes.rel && "string" === typeof YY.attributes.href && "js" === gY(YY.attributes.href))) return !0;
          if (QY.headFavicon && ("link" === YY.tagName && "shortcut icon" === YY.attributes.rel || "meta" === YY.tagName && (qQ(YY.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === qQ(YY.attributes.name) || "icon" === qQ(YY.attributes.rel) || "apple-touch-icon" === qQ(YY.attributes.rel) || "shortcut icon" === qQ(YY.attributes.rel)))) return !0;
          if ("meta" === YY.tagName) {
            if (QY.headMetaDescKeywords && qQ(YY.attributes.name).match(/^description|keywords$/)) return !0;
            if (QY.headMetaSocial && (qQ(YY.attributes.property).match(/^(og|twitter|fb):/) || qQ(YY.attributes.name).match(/^(og|twitter):/) || "pinterest" === qQ(YY.attributes.name))) return !0;
            if (QY.headMetaRobots && ("robots" === qQ(YY.attributes.name) || "googlebot" === qQ(YY.attributes.name) || "bingbot" === qQ(YY.attributes.name))) return !0;
            if (QY.headMetaHttpEquiv && void 0 !== YY.attributes["http-equiv"]) return !0;
            if (QY.headMetaAuthorship && ("author" === qQ(YY.attributes.name) || "generator" === qQ(YY.attributes.name) || "framework" === qQ(YY.attributes.name) || "publisher" === qQ(YY.attributes.name) || "progid" === qQ(YY.attributes.name) || qQ(YY.attributes.property).match(/^article:/) || qQ(YY.attributes.property).match(/^product:/))) return !0;
            if (QY.headMetaVerification && ("google-site-verification" === qQ(YY.attributes.name) || "yandex-verification" === qQ(YY.attributes.name) || "csrf-token" === qQ(YY.attributes.name) || "p:domain_verify" === qQ(YY.attributes.name) || "verify-v1" === qQ(YY.attributes.name) || "verification" === qQ(YY.attributes.name) || "shopify-checkout-api-token" === qQ(YY.attributes.name))) return !0
          }
        }
        return !1
      }(iY, oY) || !zY && iY.type === VY.Text && !iY.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : MY();
      const OY = Object.assign(iY, {
        id: uY
      });
      if (lY.add(YY, OY), -2 === uY) return null;
      eY && eY(YY);
      let WY = !yY;
      if (OY.type === VY.Element) {
        WY = WY && !OY.needBlock, delete OY.needBlock;
        const QY = DY.shadowRoot(YY);
        QY && LY(QY) && (OY.isShadowHost = !0)
      }
      if ((OY.type === VY.Document || OY.type === VY.Element) && WY) {
        oY.headWhitespace && OY.type === VY.Element && "head" === OY.tagName && (zY = !1);
        const QY = {
          doc: bY,
          mirror: lY,
          blockClass: HY,
          blockSelector: vY,
          needsMask: dY,
          maskTextClass: qY,
          maskTextSelector: BY,
          skipChild: yY,
          inlineStylesheet: pY,
          maskInputOptions: ZY,
          maskTextFn: fY,
          maskInputFn: CY,
          slimDOMOptions: oY,
          dataURLOptions: FY,
          inlineImages: xY,
          recordCanvas: KY,
          preserveWhiteSpace: zY,
          onSerialize: eY,
          onIframeLoad: mY,
          iframeLoadTimeout: PY,
          onStylesheetLoad: rY,
          stylesheetLoadTimeout: jY,
          keepIframeSrcFn: cY,
          cssCaptured: !1
        };
        if (OY.type === VY.Element && "textarea" === OY.tagName && void 0 !== OY.attributes.value);
        else {
          OY.type === VY.Element && void 0 !== OY.attributes._cssText && "string" === typeof OY.attributes._cssText && (QY.cssCaptured = !0);
          for (const bY of Array.from(DY.childNodes(YY))) {
            const YY = VQ(bY, QY);
            YY && OY.childNodes.push(YY)
          }
        }
        let AY = null;
        if (GY(YY) && (AY = DY.shadowRoot(YY)))
          for (const YY of Array.from(DY.childNodes(AY))) {
            const bY = VQ(YY, QY);
            bY && (LY(AY) && (bY.isShadow = !0), OY.childNodes.push(bY))
          }
      }
      const tY = DY.parentNode(YY);
      return tY && AY(tY) && LY(tY) && (OY.isShadow = !0), OY.type === VY.Element && "iframe" === OY.tagName && function(YY, QY, bY) {
        const lY = YY.contentWindow;
        if (!lY) return;
        let HY, vY = !1;
        try {
          HY = lY.document.readyState
        } catch (BY) {
          return
        }
        if ("complete" !== HY) {
          const lY = setTimeout((() => {
            vY || (QY(), vY = !0)
          }), bY);
          return void YY.addEventListener("load", (() => {
            clearTimeout(lY), vY = !0, QY()
          }))
        }
        const qY = "about:blank";
        if (lY.location.href !== qY || YY.src === qY || "" === YY.src) return setTimeout(QY, 0), YY.addEventListener("load", QY);
        YY.addEventListener("load", QY)
      }(YY, (() => {
        const QY = YY.contentDocument;
        if (QY && mY) {
          const bY = VQ(QY, {
            doc: QY,
            mirror: lY,
            blockClass: HY,
            blockSelector: vY,
            needsMask: dY,
            maskTextClass: qY,
            maskTextSelector: BY,
            skipChild: !1,
            inlineStylesheet: pY,
            maskInputOptions: ZY,
            maskTextFn: fY,
            maskInputFn: CY,
            slimDOMOptions: oY,
            dataURLOptions: FY,
            inlineImages: xY,
            recordCanvas: KY,
            preserveWhiteSpace: zY,
            onSerialize: eY,
            onIframeLoad: mY,
            iframeLoadTimeout: PY,
            onStylesheetLoad: rY,
            stylesheetLoadTimeout: jY,
            keepIframeSrcFn: cY
          });
          bY && mY(YY, bY)
        }
      }), PY), OY.type === VY.Element && "link" === OY.tagName && "string" === typeof OY.attributes.rel && ("stylesheet" === OY.attributes.rel || "preload" === OY.attributes.rel && "string" === typeof OY.attributes.href && "css" === gY(OY.attributes.href)) && function(YY, QY, bY) {
        let lY, HY = !1;
        try {
          lY = YY.sheet
        } catch (qY) {
          return
        }
        if (lY) return;
        const vY = setTimeout((() => {
          HY || (QY(), HY = !0)
        }), bY);
        YY.addEventListener("load", (() => {
          clearTimeout(vY), HY = !0, QY()
        }))
      }(YY, (() => {
        if (rY) {
          const QY = VQ(YY, {
            doc: bY,
            mirror: lY,
            blockClass: HY,
            blockSelector: vY,
            needsMask: dY,
            maskTextClass: qY,
            maskTextSelector: BY,
            skipChild: !1,
            inlineStylesheet: pY,
            maskInputOptions: ZY,
            maskTextFn: fY,
            maskInputFn: CY,
            slimDOMOptions: oY,
            dataURLOptions: FY,
            inlineImages: xY,
            recordCanvas: KY,
            preserveWhiteSpace: zY,
            onSerialize: eY,
            onIframeLoad: mY,
            iframeLoadTimeout: PY,
            onStylesheetLoad: rY,
            stylesheetLoadTimeout: jY,
            keepIframeSrcFn: cY
          });
          QY && rY(YY, QY)
        }
      }), jY), OY
    }
    const yQ = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      pQ = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(YY) {
            YY.params.match(yQ) && (YY.params = YY.params.replace(yQ, "$1-$2"))
          }
        })
      },
      ZQ = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const YY = [];
          return {
            Rule: function(QY) {
              -1 === YY.indexOf(QY) && (YY.push(QY), QY.selectors.forEach((function(YY) {
                YY.includes(":hover") && (QY.selector += ",\n" + YY.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function fQ(YY) {
      return YY && YY.__esModule && Object.prototype.hasOwnProperty.call(YY, "default") ? YY.default : YY
    }

    function CQ(YY) {
      if (YY.__esModule) return YY;
      var QY = YY.default;
      if ("function" == typeof QY) {
        var bY = function YY() {
          return this instanceof YY ? Reflect.construct(QY, arguments, this.constructor) : QY.apply(this, arguments)
        };
        bY.prototype = QY.prototype
      } else bY = {};
      return Object.defineProperty(bY, "__esModule", {
        value: !0
      }), Object.keys(YY).forEach((function(QY) {
        var lY = Object.getOwnPropertyDescriptor(YY, QY);
        Object.defineProperty(bY, QY, lY.get ? lY : {
          enumerable: !0,
          get: function() {
            return YY[QY]
          }
        })
      })), bY
    }
    var oQ, FQ = {
      exports: {}
    };

    function xQ() {
      if (oQ) return FQ.exports;
      oQ = 1;
      var YY = String,
        QY = function() {
          return {
            isColorSupported: !1,
            reset: YY,
            bold: YY,
            dim: YY,
            italic: YY,
            underline: YY,
            inverse: YY,
            hidden: YY,
            strikethrough: YY,
            black: YY,
            red: YY,
            green: YY,
            yellow: YY,
            blue: YY,
            magenta: YY,
            cyan: YY,
            white: YY,
            gray: YY,
            bgBlack: YY,
            bgRed: YY,
            bgGreen: YY,
            bgYellow: YY,
            bgBlue: YY,
            bgMagenta: YY,
            bgCyan: YY,
            bgWhite: YY
          }
        };
      return FQ.exports = QY(), FQ.exports.createColors = QY, FQ.exports
    }
    const KQ = CQ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var eQ, DQ;

    function GQ() {
      if (DQ) return eQ;
      DQ = 1;
      let YY = xQ(),
        QY = KQ;
      class bY extends Error {
        constructor(YY, QY, lY, HY, vY, qY) {
          super(YY), this.name = "CssSyntaxError", this.reason = YY, vY && (this.file = vY), HY && (this.source = HY), qY && (this.plugin = qY), "undefined" !== typeof QY && "undefined" !== typeof lY && ("number" === typeof QY ? (this.line = QY, this.column = lY) : (this.line = QY.line, this.column = QY.column, this.endLine = lY.line, this.endColumn = lY.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, bY)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(bY) {
          if (!this.source) return "";
          let lY = this.source;
          null == bY && (bY = YY.isColorSupported), QY && bY && (lY = QY(lY));
          let HY, vY, qY = lY.split(/\r?\n/),
            BY = Math.max(this.line - 3, 0),
            VY = Math.min(this.line + 2, qY.length),
            yY = String(VY).length;
          if (bY) {
            let {
              bold: QY,
              gray: bY,
              red: lY
            } = YY.createColors(!0);
            HY = YY => QY(lY(YY)), vY = YY => bY(YY)
          } else HY = vY = YY => YY;
          return qY.slice(BY, VY).map(((YY, QY) => {
            let bY = BY + 1 + QY,
              lY = " " + (" " + bY).slice(-yY) + " | ";
            if (bY === this.line) {
              let QY = vY(lY.replace(/\d/g, " ")) + YY.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return HY(">") + vY(lY) + YY + "\n " + QY + HY("^")
            }
            return " " + vY(lY) + YY
          })).join("\n")
        }
        toString() {
          let YY = this.showSourceCode();
          return YY && (YY = "\n\n" + YY + "\n"), this.name + ": " + this.message + YY
        }
      }
      return eQ = bY, bY.default = bY, eQ
    }
    var AQ, LQ, mQ, PQ, rQ, jQ, cQ, hQ, wQ, dQ, gQ, zQ, iQ, uQ, OQ, WQ, tQ, EQ, UQ, NQ, IQ, sQ, nQ, MQ, aQ, XQ, TQ, RQ, SQ, JQ, kQ, Yb, Qb, bb, lb, Hb, vb, qb, Bb, Vb, yb, pb, Zb, fb, Cb, ob, Fb, xb, Kb, eb, Db, Gb, Ab, Lb = {};

    function mb() {
      return AQ || (AQ = 1, Lb.isClean = Symbol("isClean"), Lb.my = Symbol("my")), Lb
    }

    function Pb() {
      if (mQ) return LQ;
      mQ = 1;
      const YY = {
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
      class QY {
        constructor(YY) {
          this.builder = YY
        }
        atrule(YY, QY) {
          let bY = "@" + YY.name,
            lY = YY.params ? this.rawValue(YY, "params") : "";
          if ("undefined" !== typeof YY.raws.afterName ? bY += YY.raws.afterName : lY && (bY += " "), YY.nodes) this.block(YY, bY + lY);
          else {
            let HY = (YY.raws.between || "") + (QY ? ";" : "");
            this.builder(bY + lY + HY, YY)
          }
        }
        beforeAfter(YY, QY) {
          let bY;
          bY = "decl" === YY.type ? this.raw(YY, null, "beforeDecl") : "comment" === YY.type ? this.raw(YY, null, "beforeComment") : "before" === QY ? this.raw(YY, null, "beforeRule") : this.raw(YY, null, "beforeClose");
          let lY = YY.parent,
            HY = 0;
          for (; lY && "root" !== lY.type;) HY += 1, lY = lY.parent;
          if (bY.includes("\n")) {
            let QY = this.raw(YY, null, "indent");
            if (QY.length)
              for (let YY = 0; YY < HY; YY++) bY += QY
          }
          return bY
        }
        block(YY, QY) {
          let bY, lY = this.raw(YY, "between", "beforeOpen");
          this.builder(QY + lY + "{", YY, "start"), YY.nodes && YY.nodes.length ? (this.body(YY), bY = this.raw(YY, "after")) : bY = this.raw(YY, "after", "emptyBody"), bY && this.builder(bY), this.builder("}", YY, "end")
        }
        body(YY) {
          let QY = YY.nodes.length - 1;
          for (; QY > 0 && "comment" === YY.nodes[QY].type;) QY -= 1;
          let bY = this.raw(YY, "semicolon");
          for (let lY = 0; lY < YY.nodes.length; lY++) {
            let HY = YY.nodes[lY],
              vY = this.raw(HY, "before");
            vY && this.builder(vY), this.stringify(HY, QY !== lY || bY)
          }
        }
        comment(YY) {
          let QY = this.raw(YY, "left", "commentLeft"),
            bY = this.raw(YY, "right", "commentRight");
          this.builder("/*" + QY + YY.text + bY + "*/", YY)
        }
        decl(YY, QY) {
          let bY = this.raw(YY, "between", "colon"),
            lY = YY.prop + bY + this.rawValue(YY, "value");
          YY.important && (lY += YY.raws.important || " !important"), QY && (lY += ";"), this.builder(lY, YY)
        }
        document(YY) {
          this.body(YY)
        }
        raw(QY, bY, lY) {
          let HY;
          if (lY || (lY = bY), bY && (HY = QY.raws[bY], "undefined" !== typeof HY)) return HY;
          let vY = QY.parent;
          if ("before" === lY) {
            if (!vY || "root" === vY.type && vY.first === QY) return "";
            if (vY && "document" === vY.type) return ""
          }
          if (!vY) return YY[lY];
          let qY = QY.root();
          if (qY.rawCache || (qY.rawCache = {}), "undefined" !== typeof qY.rawCache[lY]) return qY.rawCache[lY];
          if ("before" === lY || "after" === lY) return this.beforeAfter(QY, lY);
          {
            let YY = "raw" + ((BY = lY)[0].toUpperCase() + BY.slice(1));
            this[YY] ? HY = this[YY](qY, QY) : qY.walk((YY => {
              if (HY = YY.raws[bY], "undefined" !== typeof HY) return !1
            }))
          }
          var BY;
          return "undefined" === typeof HY && (HY = YY[lY]), qY.rawCache[lY] = HY, HY
        }
        rawBeforeClose(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && YY.nodes.length > 0 && "undefined" !== typeof YY.raws.after) return QY = YY.raws.after, QY.includes("\n") && (QY = QY.replace(/[^\n]+$/, "")), !1
          })), QY && (QY = QY.replace(/\S/g, "")), QY
        }
        rawBeforeComment(YY, QY) {
          let bY;
          return YY.walkComments((YY => {
            if ("undefined" !== typeof YY.raws.before) return bY = YY.raws.before, bY.includes("\n") && (bY = bY.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bY ? bY = this.raw(QY, null, "beforeDecl") : bY && (bY = bY.replace(/\S/g, "")), bY
        }
        rawBeforeDecl(YY, QY) {
          let bY;
          return YY.walkDecls((YY => {
            if ("undefined" !== typeof YY.raws.before) return bY = YY.raws.before, bY.includes("\n") && (bY = bY.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bY ? bY = this.raw(QY, null, "beforeRule") : bY && (bY = bY.replace(/\S/g, "")), bY
        }
        rawBeforeOpen(YY) {
          let QY;
          return YY.walk((YY => {
            if ("decl" !== YY.type && (QY = YY.raws.between, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawBeforeRule(YY) {
          let QY;
          return YY.walk((bY => {
            if (bY.nodes && (bY.parent !== YY || YY.first !== bY) && "undefined" !== typeof bY.raws.before) return QY = bY.raws.before, QY.includes("\n") && (QY = QY.replace(/[^\n]+$/, "")), !1
          })), QY && (QY = QY.replace(/\S/g, "")), QY
        }
        rawColon(YY) {
          let QY;
          return YY.walkDecls((YY => {
            if ("undefined" !== typeof YY.raws.between) return QY = YY.raws.between.replace(/[^\s:]/g, ""), !1
          })), QY
        }
        rawEmptyBody(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && 0 === YY.nodes.length && (QY = YY.raws.after, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawIndent(YY) {
          if (YY.raws.indent) return YY.raws.indent;
          let QY;
          return YY.walk((bY => {
            let lY = bY.parent;
            if (lY && lY !== YY && lY.parent && lY.parent === YY && "undefined" !== typeof bY.raws.before) {
              let YY = bY.raws.before.split("\n");
              return QY = YY[YY.length - 1], QY = QY.replace(/\S/g, ""), !1
            }
          })), QY
        }
        rawSemicolon(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && YY.nodes.length && "decl" === YY.last.type && (QY = YY.raws.semicolon, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawValue(YY, QY) {
          let bY = YY[QY],
            lY = YY.raws[QY];
          return lY && lY.value === bY ? lY.raw : bY
        }
        root(YY) {
          this.body(YY), YY.raws.after && this.builder(YY.raws.after)
        }
        rule(YY) {
          this.block(YY, this.rawValue(YY, "selector")), YY.raws.ownSemicolon && this.builder(YY.raws.ownSemicolon, YY, "end")
        }
        stringify(YY, QY) {
          if (!this[YY.type]) throw new Error("Unknown AST node type " + YY.type + ". Maybe you need to change PostCSS stringifier.");
          this[YY.type](YY, QY)
        }
      }
      return LQ = QY, QY.default = QY, LQ
    }

    function rb() {
      if (rQ) return PQ;
      rQ = 1;
      let YY = Pb();

      function QY(QY, bY) {
        new YY(bY).stringify(QY)
      }
      return PQ = QY, QY.default = QY, PQ
    }

    function jb() {
      if (cQ) return jQ;
      cQ = 1;
      let {
        isClean: YY,
        my: QY
      } = mb(), bY = GQ(), lY = Pb(), HY = rb();

      function vY(YY, QY) {
        let bY = new YY.constructor;
        for (let lY in YY) {
          if (!Object.prototype.hasOwnProperty.call(YY, lY)) continue;
          if ("proxyCache" === lY) continue;
          let HY = YY[lY],
            qY = typeof HY;
          "parent" === lY && "object" === qY ? QY && (bY[lY] = QY) : "source" === lY ? bY[lY] = HY : Array.isArray(HY) ? bY[lY] = HY.map((YY => vY(YY, bY))) : ("object" === qY && null !== HY && (HY = vY(HY)), bY[lY] = HY)
        }
        return bY
      }
      class qY {
        constructor() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[YY] = !1, this[QY] = !0;
          for (let YY in bY)
            if ("nodes" === YY) {
              this.nodes = [];
              for (let QY of bY[YY]) "function" === typeof QY.clone ? this.append(QY.clone()) : this.append(QY)
            } else this[YY] = bY[YY]
        }
        addToError(YY) {
          if (YY.postcssNode = this, YY.stack && this.source && /\n\s{4}at /.test(YY.stack)) {
            let QY = this.source;
            YY.stack = YY.stack.replace(/\n\s{4}at /, `$&${QY.input.from}:${QY.start.line}:${QY.start.column}$&`)
          }
          return YY
        }
        after(YY) {
          return this.parent.insertAfter(this, YY), this
        }
        assign() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let QY in YY) this[QY] = YY[QY];
          return this
        }
        before(YY) {
          return this.parent.insertBefore(this, YY), this
        }
        cleanRaws(YY) {
          delete this.raws.before, delete this.raws.after, YY || delete this.raws.between
        }
        clone() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = vY(this);
          for (let bY in YY) QY[bY] = YY[bY];
          return QY
        }
        cloneAfter() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = this.clone(YY);
          return this.parent.insertAfter(this, QY), QY
        }
        cloneBefore() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = this.clone(YY);
          return this.parent.insertBefore(this, QY), QY
        }
        error(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: bY,
              start: lY
            } = this.rangeBy(QY);
            return this.source.input.error(YY, {
              column: lY.column,
              line: lY.line
            }, {
              column: bY.column,
              line: bY.line
            }, QY)
          }
          return new bY(YY)
        }
        getProxyProcessor() {
          return {
            get: (YY, QY) => "proxyOf" === QY ? YY : "root" === QY ? () => YY.root().toProxy() : YY[QY],
            set: (YY, QY, bY) => (YY[QY] === bY || (YY[QY] = bY, "prop" !== QY && "value" !== QY && "name" !== QY && "params" !== QY && "important" !== QY && "text" !== QY || YY.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[YY]) {
            this[YY] = !1;
            let QY = this;
            for (; QY = QY.parent;) QY[YY] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let YY = this.parent.index(this);
          return this.parent.nodes[YY + 1]
        }
        positionBy(YY, QY) {
          let bY = this.source.start;
          if (YY.index) bY = this.positionInside(YY.index, QY);
          else if (YY.word) {
            let lY = (QY = this.toString()).indexOf(YY.word); - 1 !== lY && (bY = this.positionInside(lY, QY))
          }
          return bY
        }
        positionInside(YY, QY) {
          let bY = QY || this.toString(),
            lY = this.source.start.column,
            HY = this.source.start.line;
          for (let vY = 0; vY < YY; vY++) "\n" === bY[vY] ? (lY = 1, HY += 1) : lY += 1;
          return {
            column: lY,
            line: HY
          }
        }
        prev() {
          if (!this.parent) return;
          let YY = this.parent.index(this);
          return this.parent.nodes[YY - 1]
        }
        rangeBy(YY) {
          let QY = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            bY = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: QY.column + 1,
              line: QY.line
            };
          if (YY.word) {
            let lY = this.toString(),
              HY = lY.indexOf(YY.word); - 1 !== HY && (QY = this.positionInside(HY, lY), bY = this.positionInside(HY + YY.word.length, lY))
          } else YY.start ? QY = {
            column: YY.start.column,
            line: YY.start.line
          } : YY.index && (QY = this.positionInside(YY.index)), YY.end ? bY = {
            column: YY.end.column,
            line: YY.end.line
          } : "number" === typeof YY.endIndex ? bY = this.positionInside(YY.endIndex) : YY.index && (bY = this.positionInside(YY.index + 1));
          return (bY.line < QY.line || bY.line === QY.line && bY.column <= QY.column) && (bY = {
            column: QY.column + 1,
            line: QY.line
          }), {
            end: bY,
            start: QY
          }
        }
        raw(YY, QY) {
          return (new lY).raw(this, YY, QY)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let lY = this,
              HY = !1;
            for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
            for (let YY of QY) YY === this ? HY = !0 : HY ? (this.parent.insertAfter(lY, YY), lY = YY) : this.parent.insertBefore(lY, YY);
            HY || this.remove()
          }
          return this
        }
        root() {
          let YY = this;
          for (; YY.parent && "document" !== YY.parent.type;) YY = YY.parent;
          return YY
        }
        toJSON(YY, QY) {
          let bY = {},
            lY = null == QY;
          QY = QY || new Map;
          let HY = 0;
          for (let vY in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vY)) continue;
            if ("parent" === vY || "proxyCache" === vY) continue;
            let YY = this[vY];
            if (Array.isArray(YY)) bY[vY] = YY.map((YY => "object" === typeof YY && YY.toJSON ? YY.toJSON(null, QY) : YY));
            else if ("object" === typeof YY && YY.toJSON) bY[vY] = YY.toJSON(null, QY);
            else if ("source" === vY) {
              let lY = QY.get(YY.input);
              null == lY && (lY = HY, QY.set(YY.input, HY), HY++), bY[vY] = {
                end: YY.end,
                inputId: lY,
                start: YY.start
              }
            } else bY[vY] = YY
          }
          return lY && (bY.inputs = [...QY.keys()].map((YY => YY.toJSON()))), bY
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY;
          YY.stringify && (YY = YY.stringify);
          let QY = "";
          return YY(this, (YY => {
            QY += YY
          })), QY
        }
        warn(YY, QY, bY) {
          let lY = {
            node: this
          };
          for (let HY in bY) lY[HY] = bY[HY];
          return YY.warn(QY, lY)
        }
        get proxyOf() {
          return this
        }
      }
      return jQ = qY, qY.default = qY, jQ
    }

    function cb() {
      if (wQ) return hQ;
      wQ = 1;
      let YY = jb();
      class QY extends YY {
        constructor(YY) {
          YY && "undefined" !== typeof YY.value && "string" !== typeof YY.value && (YY = {
            ...YY,
            value: String(YY.value)
          }), super(YY), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return hQ = QY, QY.default = QY, hQ
    }

    function hb() {
      if (gQ) return dQ;
      gQ = 1;
      return dQ = {
        nanoid: function() {
          let YY = "",
            QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; QY--;) YY += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return YY
        },
        customAlphabet: function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let bY = "",
              lY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QY;
            for (; lY--;) bY += YY[Math.random() * YY.length | 0];
            return bY
          }
        }
      }, dQ
    }

    function wb() {
      if (iQ) return zQ;
      iQ = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = KQ, {
        existsSync: bY,
        readFileSync: lY
      } = KQ, {
        dirname: HY,
        join: vY
      } = KQ;
      class qY {
        constructor(YY, QY) {
          if (!1 === QY.map) return;
          this.loadAnnotation(YY), this.inline = this.startWith(this.annotation, "data:");
          let bY = QY.map ? QY.map.prev : void 0,
            lY = this.loadMap(QY.from, bY);
          !this.mapFile && QY.from && (this.mapFile = QY.from), this.mapFile && (this.root = HY(this.mapFile)), lY && (this.text = lY)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new YY(this.text)), this.consumerCache
        }
        decodeInline(YY) {
          if (/^data:application\/json;charset=utf-?8,/.test(YY) || /^data:application\/json,/.test(YY)) return decodeURIComponent(YY.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(YY) || /^data:application\/json;base64,/.test(YY)) return QY = YY.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(QY, "base64").toString() : window.atob(QY);
          var QY;
          let bY = YY.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + bY)
        }
        getAnnotationURL(YY) {
          return YY.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(YY) {
          return "object" === typeof YY && ("string" === typeof YY.mappings || "string" === typeof YY._mappings || Array.isArray(YY.sections))
        }
        loadAnnotation(YY) {
          let QY = YY.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!QY) return;
          let bY = YY.lastIndexOf(QY.pop()),
            lY = YY.indexOf("*/", bY);
          bY > -1 && lY > -1 && (this.annotation = this.getAnnotationURL(YY.substring(bY, lY)))
        }
        loadFile(YY) {
          if (this.root = HY(YY), bY(YY)) return this.mapFile = YY, lY(YY, "utf-8").toString().trim()
        }
        loadMap(bY, lY) {
          if (!1 === lY) return !1;
          if (lY) {
            if ("string" === typeof lY) return lY;
            if ("function" !== typeof lY) {
              if (lY instanceof YY) return QY.fromSourceMap(lY).toString();
              if (lY instanceof QY) return lY.toString();
              if (this.isMap(lY)) return JSON.stringify(lY);
              throw new Error("Unsupported previous source map format: " + lY.toString())
            } {
              let YY = lY(bY);
              if (YY) {
                let QY = this.loadFile(YY);
                if (!QY) throw new Error("Unable to load previous source map: " + YY.toString());
                return QY
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let YY = this.annotation;
              return bY && (YY = vY(HY(bY), YY)), this.loadFile(YY)
            }
          }
        }
        startWith(YY, QY) {
          return !!YY && YY.substr(0, QY.length) === QY
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return zQ = qY, qY.default = qY, zQ
    }

    function db() {
      if (OQ) return uQ;
      OQ = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = KQ, {
        fileURLToPath: bY,
        pathToFileURL: lY
      } = KQ, {
        isAbsolute: HY,
        resolve: vY
      } = KQ, {
        nanoid: qY
      } = hb(), BY = KQ, VY = GQ(), yY = wb(), pY = Symbol("fromOffsetCache"), ZY = Boolean(YY && QY), fY = Boolean(vY && HY);
      class CY {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === YY || "undefined" === typeof YY || "object" === typeof YY && !YY.toString) throw new Error(`PostCSS received ${YY} instead of CSS string`);
          if (this.css = YY.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, QY.from && (!fY || /^\w+:\/\//.test(QY.from) || HY(QY.from) ? this.file = QY.from : this.file = vY(QY.from)), fY && ZY) {
            let YY = new yY(this.css, QY);
            if (YY.text) {
              this.map = YY;
              let QY = YY.consumer().file;
              !this.file && QY && (this.file = this.mapResolve(QY))
            }
          }
          this.file || (this.id = "<input css " + qY(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(YY, QY, bY) {
          let HY, vY, qY, BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (QY && "object" === typeof QY) {
            let YY = QY,
              lY = bY;
            if ("number" === typeof YY.offset) {
              let lY = this.fromOffset(YY.offset);
              QY = lY.line, bY = lY.col
            } else QY = YY.line, bY = YY.column;
            if ("number" === typeof lY.offset) {
              let YY = this.fromOffset(lY.offset);
              vY = YY.line, qY = YY.col
            } else vY = lY.line, qY = lY.column
          } else if (!bY) {
            let YY = this.fromOffset(QY);
            QY = YY.line, bY = YY.col
          }
          let yY = this.origin(QY, bY, vY, qY);
          return HY = yY ? new VY(YY, void 0 === yY.endLine ? yY.line : {
            column: yY.column,
            line: yY.line
          }, void 0 === yY.endLine ? yY.column : {
            column: yY.endColumn,
            line: yY.endLine
          }, yY.source, yY.file, BY.plugin) : new VY(YY, void 0 === vY ? QY : {
            column: bY,
            line: QY
          }, void 0 === vY ? bY : {
            column: qY,
            line: vY
          }, this.css, this.file, BY.plugin), HY.input = {
            column: bY,
            endColumn: qY,
            endLine: vY,
            line: QY,
            source: this.css
          }, this.file && (lY && (HY.input.url = lY(this.file).toString()), HY.input.file = this.file), HY
        }
        fromOffset(YY) {
          let QY, bY;
          if (this[pY]) bY = this[pY];
          else {
            let YY = this.css.split("\n");
            bY = new Array(YY.length);
            let QY = 0;
            for (let lY = 0, HY = YY.length; lY < HY; lY++) bY[lY] = QY, QY += YY[lY].length + 1;
            this[pY] = bY
          }
          QY = bY[bY.length - 1];
          let lY = 0;
          if (YY >= QY) lY = bY.length - 1;
          else {
            let QY, HY = bY.length - 2;
            for (; lY < HY;)
              if (QY = lY + (HY - lY >> 1), YY < bY[QY]) HY = QY - 1;
              else {
                if (!(YY >= bY[QY + 1])) {
                  lY = QY;
                  break
                }
                lY = QY + 1
              }
          }
          return {
            col: YY - bY[lY] + 1,
            line: lY + 1
          }
        }
        mapResolve(YY) {
          return /^\w+:\/\//.test(YY) ? YY : vY(this.map.consumer().sourceRoot || this.map.root || ".", YY)
        }
        origin(YY, QY, vY, qY) {
          if (!this.map) return !1;
          let BY, VY, yY = this.map.consumer(),
            pY = yY.originalPositionFor({
              column: QY,
              line: YY
            });
          if (!pY.source) return !1;
          "number" === typeof vY && (BY = yY.originalPositionFor({
            column: qY,
            line: vY
          })), VY = HY(pY.source) ? lY(pY.source) : new URL(pY.source, this.map.consumer().sourceRoot || lY(this.map.mapFile));
          let ZY = {
            column: pY.column,
            endColumn: BY && BY.column,
            endLine: BY && BY.line,
            line: pY.line,
            url: VY.toString()
          };
          if ("file:" === VY.protocol) {
            if (!bY) throw new Error("file: protocol is not available in this PostCSS build");
            ZY.file = bY(VY)
          }
          let fY = yY.sourceContentFor(pY.source);
          return fY && (ZY.source = fY), ZY
        }
        toJSON() {
          let YY = {};
          for (let QY of ["hasBOM", "css", "file", "id"]) null != this[QY] && (YY[QY] = this[QY]);
          return this.map && (YY.map = {
            ...this.map
          }, YY.map.consumerCache && (YY.map.consumerCache = void 0)), YY
        }
        get from() {
          return this.file || this.id
        }
      }
      return uQ = CY, CY.default = CY, BY && BY.registerInput && BY.registerInput(CY), uQ
    }

    function gb() {
      if (tQ) return WQ;
      tQ = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = KQ, {
        dirname: bY,
        relative: lY,
        resolve: HY,
        sep: vY
      } = KQ, {
        pathToFileURL: qY
      } = KQ, BY = db(), VY = Boolean(YY && QY), yY = Boolean(bY && HY && lY && vY);
      return WQ = class {
        constructor(YY, QY, bY, lY) {
          this.stringify = YY, this.mapOpts = bY.map || {}, this.root = QY, this.opts = bY, this.css = lY, this.originalCSS = lY, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let YY;
          YY = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let QY = "\n";
          this.css.includes("\r\n") && (QY = "\r\n"), this.css += QY + "/*# sourceMappingURL=" + YY + " */"
        }
        applyPrevMaps() {
          for (let QY of this.previous()) {
            let lY, HY = this.toUrl(this.path(QY.file)),
              vY = QY.root || bY(QY.file);
            !1 === this.mapOpts.sourcesContent ? (lY = new YY(QY.text), lY.sourcesContent && (lY.sourcesContent = null)) : lY = QY.consumer(), this.map.applySourceMap(lY, HY, this.toUrl(this.path(vY)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let YY;
              for (let QY = this.root.nodes.length - 1; QY >= 0; QY--) YY = this.root.nodes[QY], "comment" === YY.type && 0 === YY.text.indexOf("# sourceMappingURL=") && this.root.removeChild(QY)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), yY && VY && this.isMap()) return this.generateMap();
          {
            let YY = "";
            return this.stringify(this.root, (QY => {
              YY += QY
            })), [YY]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let YY = this.previous()[0].consumer();
            YY.file = this.outputFile(), this.map = QY.fromSourceMap(YY, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new QY({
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
          this.css = "", this.map = new QY({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let YY, bY, lY = 1,
            HY = 1,
            vY = "<no source>",
            qY = {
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
          this.stringify(this.root, ((QY, BY, VY) => {
            if (this.css += QY, BY && "end" !== VY && (qY.generated.line = lY, qY.generated.column = HY - 1, BY.source && BY.source.start ? (qY.source = this.sourcePath(BY), qY.original.line = BY.source.start.line, qY.original.column = BY.source.start.column - 1, this.map.addMapping(qY)) : (qY.source = vY, qY.original.line = 1, qY.original.column = 0, this.map.addMapping(qY))), YY = QY.match(/\n/g), YY ? (lY += YY.length, bY = QY.lastIndexOf("\n"), HY = QY.length - bY) : HY += QY.length, BY && "start" !== VY) {
              let YY = BY.parent || {
                raws: {}
              };
              ("decl" === BY.type || "atrule" === BY.type && !BY.nodes) && BY === YY.last && !YY.raws.semicolon || (BY.source && BY.source.end ? (qY.source = this.sourcePath(BY), qY.original.line = BY.source.end.line, qY.original.column = BY.source.end.column - 1, qY.generated.line = lY, qY.generated.column = HY - 2, this.map.addMapping(qY)) : (qY.source = vY, qY.original.line = 1, qY.original.column = 0, qY.generated.line = lY, qY.generated.column = HY - 1, this.map.addMapping(qY)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((YY => YY.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let YY = this.mapOpts.annotation;
          return ("undefined" === typeof YY || !0 === YY) && (!this.previous().length || this.previous().some((YY => YY.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((YY => YY.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(YY) {
          if (this.mapOpts.absolute) return YY;
          if (60 === YY.charCodeAt(0)) return YY;
          if (/^\w+:\/\//.test(YY)) return YY;
          let QY = this.memoizedPaths.get(YY);
          if (QY) return QY;
          let vY = this.opts.to ? bY(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vY = bY(HY(vY, this.mapOpts.annotation)));
          let qY = lY(vY, YY);
          return this.memoizedPaths.set(YY, qY), qY
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((YY => {
              if (YY.source && YY.source.input.map) {
                let QY = YY.source.input.map;
                this.previousMaps.includes(QY) || this.previousMaps.push(QY)
              }
            }));
            else {
              let YY = new BY(this.originalCSS, this.opts);
              YY.map && this.previousMaps.push(YY.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let YY = {};
          if (this.root) this.root.walk((QY => {
            if (QY.source) {
              let bY = QY.source.input.from;
              if (bY && !YY[bY]) {
                YY[bY] = !0;
                let lY = this.usesFileUrls ? this.toFileUrl(bY) : this.toUrl(this.path(bY));
                this.map.setSourceContent(lY, QY.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let YY = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(YY, this.css)
          }
        }
        sourcePath(YY) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(YY.source.input.from) : this.toUrl(this.path(YY.source.input.from))
        }
        toBase64(YY) {
          return Buffer ? Buffer.from(YY).toString("base64") : window.btoa(unescape(encodeURIComponent(YY)))
        }
        toFileUrl(YY) {
          let QY = this.memoizedFileURLs.get(YY);
          if (QY) return QY;
          if (qY) {
            let QY = qY(YY).toString();
            return this.memoizedFileURLs.set(YY, QY), QY
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(YY) {
          let QY = this.memoizedURLs.get(YY);
          if (QY) return QY;
          "\\" === vY && (YY = YY.replace(/\\/g, "/"));
          let bY = encodeURI(YY).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(YY, bY), bY
        }
      }
    }

    function zb() {
      if (UQ) return EQ;
      UQ = 1;
      let YY = jb();
      class QY extends YY {
        constructor(YY) {
          super(YY), this.type = "comment"
        }
      }
      return EQ = QY, QY.default = QY, EQ
    }

    function ib() {
      if (IQ) return NQ;
      IQ = 1;
      let YY, QY, bY, lY, {
          isClean: HY,
          my: vY
        } = mb(),
        qY = cb(),
        BY = zb(),
        VY = jb();

      function yY(YY) {
        return YY.map((YY => (YY.nodes && (YY.nodes = yY(YY.nodes)), delete YY.source, YY)))
      }

      function pY(YY) {
        if (YY[HY] = !1, YY.proxyOf.nodes)
          for (let QY of YY.proxyOf.nodes) pY(QY)
      }
      class ZY extends VY {
        append() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          for (let lY of QY) {
            let YY = this.normalize(lY, this.last);
            for (let QY of YY) this.proxyOf.nodes.push(QY)
          }
          return this.markDirty(), this
        }
        cleanRaws(YY) {
          if (super.cleanRaws(YY), this.nodes)
            for (let QY of this.nodes) QY.cleanRaws(YY)
        }
        each(YY) {
          if (!this.proxyOf.nodes) return;
          let QY, bY, lY = this.getIterator();
          for (; this.indexes[lY] < this.proxyOf.nodes.length && (QY = this.indexes[lY], bY = YY(this.proxyOf.nodes[QY], QY), !1 !== bY);) this.indexes[lY] += 1;
          return delete this.indexes[lY], bY
        }
        every(YY) {
          return this.nodes.every(YY)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let YY = this.lastEach;
          return this.indexes[YY] = 0, YY
        }
        getProxyProcessor() {
          return {
            get: (YY, QY) => "proxyOf" === QY ? YY : YY[QY] ? "each" === QY || "string" === typeof QY && QY.startsWith("walk") ? function() {
              for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
              return YY[QY](...lY.map((YY => "function" === typeof YY ? (QY, bY) => YY(QY.toProxy(), bY) : YY)))
            } : "every" === QY || "some" === QY ? bY => YY[QY]((function(YY) {
              for (var QY = arguments.length, lY = new Array(QY > 1 ? QY - 1 : 0), HY = 1; HY < QY; HY++) lY[HY - 1] = arguments[HY];
              return bY(YY.toProxy(), ...lY)
            })) : "root" === QY ? () => YY.root().toProxy() : "nodes" === QY ? YY.nodes.map((YY => YY.toProxy())) : "first" === QY || "last" === QY ? YY[QY].toProxy() : YY[QY] : YY[QY],
            set: (YY, QY, bY) => (YY[QY] === bY || (YY[QY] = bY, "name" !== QY && "params" !== QY && "selector" !== QY || YY.markDirty()), !0)
          }
        }
        index(YY) {
          return "number" === typeof YY ? YY : (YY.proxyOf && (YY = YY.proxyOf), this.proxyOf.nodes.indexOf(YY))
        }
        insertAfter(YY, QY) {
          let bY, lY = this.index(YY),
            HY = this.normalize(QY, this.proxyOf.nodes[lY]).reverse();
          lY = this.index(YY);
          for (let vY of HY) this.proxyOf.nodes.splice(lY + 1, 0, vY);
          for (let vY in this.indexes) bY = this.indexes[vY], lY < bY && (this.indexes[vY] = bY + HY.length);
          return this.markDirty(), this
        }
        insertBefore(YY, QY) {
          let bY, lY = this.index(YY),
            HY = 0 === lY && "prepend",
            vY = this.normalize(QY, this.proxyOf.nodes[lY], HY).reverse();
          lY = this.index(YY);
          for (let qY of vY) this.proxyOf.nodes.splice(lY, 0, qY);
          for (let qY in this.indexes) bY = this.indexes[qY], lY <= bY && (this.indexes[qY] = bY + vY.length);
          return this.markDirty(), this
        }
        normalize(lY, VY) {
          if ("string" === typeof lY) lY = yY(YY(lY).nodes);
          else if ("undefined" === typeof lY) lY = [];
          else if (Array.isArray(lY)) {
            lY = lY.slice(0);
            for (let YY of lY) YY.parent && YY.parent.removeChild(YY, "ignore")
          } else if ("root" === lY.type && "document" !== this.type) {
            lY = lY.nodes.slice(0);
            for (let YY of lY) YY.parent && YY.parent.removeChild(YY, "ignore")
          } else if (lY.type) lY = [lY];
          else if (lY.prop) {
            if ("undefined" === typeof lY.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof lY.value && (lY.value = String(lY.value)), lY = [new qY(lY)]
          } else if (lY.selector) lY = [new QY(lY)];
          else if (lY.name) lY = [new bY(lY)];
          else {
            if (!lY.text) throw new Error("Unknown node type in node creation");
            lY = [new BY(lY)]
          }
          return lY.map((YY => (YY[vY] || ZY.rebuild(YY), (YY = YY.proxyOf).parent && YY.parent.removeChild(YY), YY[HY] && pY(YY), "undefined" === typeof YY.raws.before && VY && "undefined" !== typeof VY.raws.before && (YY.raws.before = VY.raws.before.replace(/\S/g, "")), YY.parent = this.proxyOf, YY)))
        }
        prepend() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          QY = QY.reverse();
          for (let lY of QY) {
            let YY = this.normalize(lY, this.first, "prepend").reverse();
            for (let QY of YY) this.proxyOf.nodes.unshift(QY);
            for (let QY in this.indexes) this.indexes[QY] = this.indexes[QY] + YY.length
          }
          return this.markDirty(), this
        }
        push(YY) {
          return YY.parent = this, this.proxyOf.nodes.push(YY), this
        }
        removeAll() {
          for (let YY of this.proxyOf.nodes) YY.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(YY) {
          let QY;
          YY = this.index(YY), this.proxyOf.nodes[YY].parent = void 0, this.proxyOf.nodes.splice(YY, 1);
          for (let bY in this.indexes) QY = this.indexes[bY], QY >= YY && (this.indexes[bY] = QY - 1);
          return this.markDirty(), this
        }
        replaceValues(YY, QY, bY) {
          return bY || (bY = QY, QY = {}), this.walkDecls((lY => {
            QY.props && !QY.props.includes(lY.prop) || QY.fast && !lY.value.includes(QY.fast) || (lY.value = lY.value.replace(YY, bY))
          })), this.markDirty(), this
        }
        some(YY) {
          return this.nodes.some(YY)
        }
        walk(YY) {
          return this.each(((QY, bY) => {
            let lY;
            try {
              lY = YY(QY, bY)
            } catch (HY) {
              throw QY.addToError(HY)
            }
            return !1 !== lY && QY.walk && (lY = QY.walk(YY)), lY
          }))
        }
        walkAtRules(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("atrule" === bY.type && YY.test(bY.name)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("atrule" === bY.type && bY.name === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("atrule" === YY.type) return QY(YY, bY)
          })))
        }
        walkComments(YY) {
          return this.walk(((QY, bY) => {
            if ("comment" === QY.type) return YY(QY, bY)
          }))
        }
        walkDecls(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("decl" === bY.type && YY.test(bY.prop)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("decl" === bY.type && bY.prop === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("decl" === YY.type) return QY(YY, bY)
          })))
        }
        walkRules(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("rule" === bY.type && YY.test(bY.selector)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("rule" === bY.type && bY.selector === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("rule" === YY.type) return QY(YY, bY)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ZY.registerParse = QY => {
        YY = QY
      }, ZY.registerRule = YY => {
        QY = YY
      }, ZY.registerAtRule = YY => {
        bY = YY
      }, ZY.registerRoot = YY => {
        lY = YY
      }, NQ = ZY, ZY.default = ZY, ZY.rebuild = YY => {
        "atrule" === YY.type ? Object.setPrototypeOf(YY, bY.prototype) : "rule" === YY.type ? Object.setPrototypeOf(YY, QY.prototype) : "decl" === YY.type ? Object.setPrototypeOf(YY, qY.prototype) : "comment" === YY.type ? Object.setPrototypeOf(YY, BY.prototype) : "root" === YY.type && Object.setPrototypeOf(YY, lY.prototype), YY[vY] = !0, YY.nodes && YY.nodes.forEach((YY => {
          ZY.rebuild(YY)
        }))
      }, NQ
    }

    function ub() {
      if (nQ) return sQ;
      nQ = 1;
      let YY, QY, bY = ib();
      class lY extends bY {
        constructor(YY) {
          super({
            type: "document",
            ...YY
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new YY(new QY, this, bY).stringify()
        }
      }
      return lY.registerLazyResult = QY => {
        YY = QY
      }, lY.registerProcessor = YY => {
        QY = YY
      }, sQ = lY, lY.default = lY, sQ
    }

    function Ob() {
      if (aQ) return MQ;
      aQ = 1;
      let YY = {};
      return MQ = function(QY) {
        YY[QY] || (YY[QY] = !0, "undefined" !== typeof console && console.warn && console.warn(QY))
      }
    }

    function Wb() {
      if (TQ) return XQ;
      TQ = 1;
      class YY {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = YY, QY.node && QY.node.source) {
            let YY = QY.node.rangeBy(QY);
            this.line = YY.start.line, this.column = YY.start.column, this.endLine = YY.end.line, this.endColumn = YY.end.column
          }
          for (let bY in QY) this[bY] = QY[bY]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return XQ = YY, YY.default = YY, XQ
    }

    function tb() {
      if (SQ) return RQ;
      SQ = 1;
      let YY = Wb();
      class QY {
        constructor(YY, QY, bY) {
          this.processor = YY, this.messages = [], this.root = QY, this.opts = bY, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(QY) {
          let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          bY.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (bY.plugin = this.lastPlugin.postcssPlugin);
          let lY = new YY(QY, bY);
          return this.messages.push(lY), lY
        }
        warnings() {
          return this.messages.filter((YY => "warning" === YY.type))
        }
        get content() {
          return this.css
        }
      }
      return RQ = QY, QY.default = QY, RQ
    }

    function Eb() {
      if (Qb) return Yb;
      Qb = 1;
      let YY = ib();
      class QY extends YY {
        constructor(YY) {
          super(YY), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Yb = QY, QY.default = QY, YY.registerAtRule(QY), Yb
    }

    function Ub() {
      if (lb) return bb;
      lb = 1;
      let YY, QY, bY = ib();
      class lY extends bY {
        constructor(YY) {
          super(YY), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(YY, QY, bY) {
          let lY = super.normalize(YY);
          if (QY)
            if ("prepend" === bY) this.nodes.length > 1 ? QY.raws.before = this.nodes[1].raws.before : delete QY.raws.before;
            else if (this.first !== QY)
            for (let HY of lY) HY.raws.before = QY.raws.before;
          return lY
        }
        removeChild(YY, QY) {
          let bY = this.index(YY);
          return !QY && 0 === bY && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[bY].raws.before), super.removeChild(YY)
        }
        toResult() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new YY(new QY, this, bY).stringify()
        }
      }
      return lY.registerLazyResult = QY => {
        YY = QY
      }, lY.registerProcessor = YY => {
        QY = YY
      }, bb = lY, lY.default = lY, bY.registerRoot(lY), bb
    }

    function Nb() {
      if (vb) return Hb;
      vb = 1;
      let YY = {
        comma: QY => YY.split(QY, [","], !0),
        space: QY => YY.split(QY, [" ", "\n", "\t"]),
        split(YY, QY, bY) {
          let lY = [],
            HY = "",
            vY = !1,
            qY = 0,
            BY = !1,
            VY = "",
            yY = !1;
          for (let pY of YY) yY ? yY = !1 : "\\" === pY ? yY = !0 : BY ? pY === VY && (BY = !1) : '"' === pY || "'" === pY ? (BY = !0, VY = pY) : "(" === pY ? qY += 1 : ")" === pY ? qY > 0 && (qY -= 1) : 0 === qY && QY.includes(pY) && (vY = !0), vY ? ("" !== HY && lY.push(HY.trim()), HY = "", vY = !1) : HY += pY;
          return (bY || "" !== HY) && lY.push(HY.trim()), lY
        }
      };
      return Hb = YY, YY.default = YY, Hb
    }

    function Ib() {
      if (Bb) return qb;
      Bb = 1;
      let YY = ib(),
        QY = Nb();
      class bY extends YY {
        constructor(YY) {
          super(YY), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return QY.comma(this.selector)
        }
        set selectors(YY) {
          let QY = this.selector ? this.selector.match(/,\s*/) : null,
            bY = QY ? QY[0] : "," + this.raw("between", "beforeOpen");
          this.selector = YY.join(bY)
        }
      }
      return qb = bY, bY.default = bY, YY.registerRule(bY), qb
    }

    function sb() {
      if (yb) return Vb;
      yb = 1;
      let YY = cb(),
        QY = function() {
          if (kQ) return JQ;
          kQ = 1;
          const YY = "'".charCodeAt(0),
            QY = '"'.charCodeAt(0),
            bY = "\\".charCodeAt(0),
            lY = "/".charCodeAt(0),
            HY = "\n".charCodeAt(0),
            vY = " ".charCodeAt(0),
            qY = "\f".charCodeAt(0),
            BY = "\t".charCodeAt(0),
            VY = "\r".charCodeAt(0),
            yY = "[".charCodeAt(0),
            pY = "]".charCodeAt(0),
            ZY = "(".charCodeAt(0),
            fY = ")".charCodeAt(0),
            CY = "{".charCodeAt(0),
            oY = "}".charCodeAt(0),
            FY = ";".charCodeAt(0),
            xY = "*".charCodeAt(0),
            KY = ":".charCodeAt(0),
            eY = "@".charCodeAt(0),
            DY = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            GY = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            AY = /.[\r\n"'(/\\]/,
            LY = /[\da-f]/i;
          return JQ = function(mY) {
            let PY, rY, jY, cY, hY, wY, dY, gY, zY, iY, uY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              OY = mY.css.valueOf(),
              WY = uY.ignoreErrors,
              tY = OY.length,
              EY = 0,
              UY = [],
              NY = [];

            function IY(YY) {
              throw mY.error("Unclosed " + YY, EY)
            }
            return {
              back: function(YY) {
                NY.push(YY)
              },
              endOfFile: function() {
                return 0 === NY.length && EY >= tY
              },
              nextToken: function(mY) {
                if (NY.length) return NY.pop();
                if (EY >= tY) return;
                let uY = !!mY && mY.ignoreUnclosed;
                switch (PY = OY.charCodeAt(EY), PY) {
                  case HY:
                  case vY:
                  case BY:
                  case VY:
                  case qY:
                    rY = EY;
                    do {
                      rY += 1, PY = OY.charCodeAt(rY)
                    } while (PY === vY || PY === HY || PY === BY || PY === VY || PY === qY);
                    iY = ["space", OY.slice(EY, rY)], EY = rY - 1;
                    break;
                  case yY:
                  case pY:
                  case CY:
                  case oY:
                  case KY:
                  case FY:
                  case fY: {
                    let YY = String.fromCharCode(PY);
                    iY = [YY, YY, EY];
                    break
                  }
                  case ZY:
                    if (gY = UY.length ? UY.pop()[1] : "", zY = OY.charCodeAt(EY + 1), "url" === gY && zY !== YY && zY !== QY && zY !== vY && zY !== HY && zY !== BY && zY !== qY && zY !== VY) {
                      rY = EY;
                      do {
                        if (wY = !1, rY = OY.indexOf(")", rY + 1), -1 === rY) {
                          if (WY || uY) {
                            rY = EY;
                            break
                          }
                          IY("bracket")
                        }
                        for (dY = rY; OY.charCodeAt(dY - 1) === bY;) dY -= 1, wY = !wY
                      } while (wY);
                      iY = ["brackets", OY.slice(EY, rY + 1), EY, rY], EY = rY
                    } else rY = OY.indexOf(")", EY + 1), cY = OY.slice(EY, rY + 1), -1 === rY || AY.test(cY) ? iY = ["(", "(", EY] : (iY = ["brackets", cY, EY, rY], EY = rY);
                    break;
                  case YY:
                  case QY:
                    jY = PY === YY ? "'" : '"', rY = EY;
                    do {
                      if (wY = !1, rY = OY.indexOf(jY, rY + 1), -1 === rY) {
                        if (WY || uY) {
                          rY = EY + 1;
                          break
                        }
                        IY("string")
                      }
                      for (dY = rY; OY.charCodeAt(dY - 1) === bY;) dY -= 1, wY = !wY
                    } while (wY);
                    iY = ["string", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  case eY:
                    DY.lastIndex = EY + 1, DY.test(OY), rY = 0 === DY.lastIndex ? OY.length - 1 : DY.lastIndex - 2, iY = ["at-word", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  case bY:
                    for (rY = EY, hY = !0; OY.charCodeAt(rY + 1) === bY;) rY += 1, hY = !hY;
                    if (PY = OY.charCodeAt(rY + 1), hY && PY !== lY && PY !== vY && PY !== HY && PY !== BY && PY !== VY && PY !== qY && (rY += 1, LY.test(OY.charAt(rY)))) {
                      for (; LY.test(OY.charAt(rY + 1));) rY += 1;
                      OY.charCodeAt(rY + 1) === vY && (rY += 1)
                    }
                    iY = ["word", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  default:
                    PY === lY && OY.charCodeAt(EY + 1) === xY ? (rY = OY.indexOf("*/", EY + 2) + 1, 0 === rY && (WY || uY ? rY = OY.length : IY("comment")), iY = ["comment", OY.slice(EY, rY + 1), EY, rY], EY = rY) : (GY.lastIndex = EY + 1, GY.test(OY), rY = 0 === GY.lastIndex ? OY.length - 1 : GY.lastIndex - 2, iY = ["word", OY.slice(EY, rY + 1), EY, rY], UY.push(iY), EY = rY)
                }
                return EY++, iY
              },
              position: function() {
                return EY
              }
            }
          }, JQ
        }(),
        bY = zb(),
        lY = Eb(),
        HY = Ub(),
        vY = Ib();
      const qY = {
        empty: !0,
        space: !0
      };
      return Vb = class {
        constructor(YY) {
          this.input = YY, this.root = new HY, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: YY,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(YY) {
          let QY, bY, HY, vY = new lY;
          vY.name = YY[1].slice(1), "" === vY.name && this.unnamedAtrule(vY, YY), this.init(vY, YY[2]);
          let qY = !1,
            BY = !1,
            VY = [],
            yY = [];
          for (; !this.tokenizer.endOfFile();) {
            if (QY = (YY = this.tokenizer.nextToken())[0], "(" === QY || "[" === QY ? yY.push("(" === QY ? ")" : "]") : "{" === QY && yY.length > 0 ? yY.push("}") : QY === yY[yY.length - 1] && yY.pop(), 0 === yY.length) {
              if (";" === QY) {
                vY.source.end = this.PD(YY[2]), vY.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === QY) {
                BY = !0;
                break
              }
              if ("}" === QY) {
                if (VY.length > 0) {
                  for (HY = VY.length - 1, bY = VY[HY]; bY && "space" === bY[0];) bY = VY[--HY];
                  bY && (vY.source.end = this.PD(bY[3] || bY[2]), vY.source.end.offset++)
                }
                this.end(YY);
                break
              }
              VY.push(YY)
            } else VY.push(YY);
            if (this.tokenizer.endOfFile()) {
              qY = !0;
              break
            }
          }
          vY.raws.between = this.spacesAndCommentsFromEnd(VY), VY.length ? (vY.raws.afterName = this.spacesAndCommentsFromStart(VY), this.raw(vY, "params", VY), qY && (YY = VY[VY.length - 1], vY.source.end = this.PD(YY[3] || YY[2]), vY.source.end.offset++, this.spaces = vY.raws.between, vY.raws.between = "")) : (vY.raws.afterName = "", vY.params = ""), BY && (vY.nodes = [], this.current = vY)
        }
        checkMissedSemicolon(YY) {
          let QY = this.colon(YY);
          if (!1 === QY) return;
          let bY, lY = 0;
          for (let HY = QY - 1; HY >= 0 && (bY = YY[HY], "space" === bY[0] || (lY += 1, 2 !== lY)); HY--);
          throw this.input.error("Missed semicolon", "word" === bY[0] ? bY[3] + 1 : bY[2])
        }
        colon(YY) {
          let QY, bY, lY, HY = 0;
          for (let [vY, qY] of YY.entries()) {
            if (QY = qY, bY = QY[0], "(" === bY && (HY += 1), ")" === bY && (HY -= 1), 0 === HY && ":" === bY) {
              if (lY) {
                if ("word" === lY[0] && "progid" === lY[1]) continue;
                return vY
              }
              this.doubleColon(QY)
            }
            lY = QY
          }
          return !1
        }
        comment(YY) {
          let QY = new bY;
          this.init(QY, YY[2]), QY.source.end = this.PD(YY[3] || YY[2]), QY.source.end.offset++;
          let lY = YY[1].slice(2, -2);
          if (/^\s*$/.test(lY)) QY.text = "", QY.raws.left = lY, QY.raws.right = "";
          else {
            let YY = lY.match(/^(\s*)([^]*\S)(\s*)$/);
            QY.text = YY[2], QY.raws.left = YY[1], QY.raws.right = YY[3]
          }
        }
        createTokenizer() {
          this.tokenizer = QY(this.input)
        }
        decl(QY, bY) {
          let lY = new YY;
          this.init(lY, QY[0][2]);
          let HY, vY = QY[QY.length - 1];
          for (";" === vY[0] && (this.semicolon = !0, QY.pop()), lY.source.end = this.PD(vY[3] || vY[2] || function(YY) {
              for (let QY = YY.length - 1; QY >= 0; QY--) {
                let bY = YY[QY],
                  lY = bY[3] || bY[2];
                if (lY) return lY
              }
            }(QY)), lY.source.end.offset++;
            "word" !== QY[0][0];) 1 === QY.length && this.unknownWord(QY), lY.raws.before += QY.shift()[1];
          for (lY.source.start = this.PD(QY[0][2]), lY.prop = ""; QY.length;) {
            let YY = QY[0][0];
            if (":" === YY || "space" === YY || "comment" === YY) break;
            lY.prop += QY.shift()[1]
          }
          for (lY.raws.between = ""; QY.length;) {
            if (HY = QY.shift(), ":" === HY[0]) {
              lY.raws.between += HY[1];
              break
            }
            "word" === HY[0] && /\w/.test(HY[1]) && this.unknownWord([HY]), lY.raws.between += HY[1]
          }
          "_" !== lY.prop[0] && "*" !== lY.prop[0] || (lY.raws.before += lY.prop[0], lY.prop = lY.prop.slice(1));
          let qY, BY = [];
          for (; QY.length && (qY = QY[0][0], "space" === qY || "comment" === qY);) BY.push(QY.shift());
          this.precheckMissedSemicolon(QY);
          for (let YY = QY.length - 1; YY >= 0; YY--) {
            if (HY = QY[YY], "!important" === HY[1].toLowerCase()) {
              lY.important = !0;
              let bY = this.stringFrom(QY, YY);
              bY = this.spacesFromEnd(QY) + bY, " !important" !== bY && (lY.raws.important = bY);
              break
            }
            if ("important" === HY[1].toLowerCase()) {
              let bY = QY.slice(0),
                HY = "";
              for (let QY = YY; QY > 0; QY--) {
                let YY = bY[QY][0];
                if (0 === HY.trim().indexOf("!") && "space" !== YY) break;
                HY = bY.pop()[1] + HY
              }
              0 === HY.trim().indexOf("!") && (lY.important = !0, lY.raws.important = HY, QY = bY)
            }
            if ("space" !== HY[0] && "comment" !== HY[0]) break
          }
          QY.some((YY => "space" !== YY[0] && "comment" !== YY[0])) && (lY.raws.between += BY.map((YY => YY[1])).join(""), BY = []), this.raw(lY, "value", BY.concat(QY), bY), lY.value.includes(":") && !bY && this.checkMissedSemicolon(QY)
        }
        doubleColon(YY) {
          throw this.input.error("Double colon", {
            offset: YY[2]
          }, {
            offset: YY[2] + YY[1].length
          })
        }
        emptyRule(YY) {
          let QY = new vY;
          this.init(QY, YY[2]), QY.selector = "", QY.raws.between = "", this.current = QY
        }
        end(YY) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PD(YY[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(YY)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PD(this.tokenizer.position())
        }
        freeSemicolon(YY) {
          if (this.spaces += YY[1], this.current.nodes) {
            let YY = this.current.nodes[this.current.nodes.length - 1];
            YY && "rule" === YY.type && !YY.raws.ownSemicolon && (YY.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PD(YY) {
          let QY = this.input.fromOffset(YY);
          return {
            column: QY.col,
            line: QY.line,
            offset: YY
          }
        }
        init(YY, QY) {
          this.current.push(YY), YY.source = {
            input: this.input,
            start: this.PD(QY)
          }, YY.raws.before = this.spaces, this.spaces = "", "comment" !== YY.type && (this.semicolon = !1)
        }
        other(YY) {
          let QY = !1,
            bY = null,
            lY = !1,
            HY = null,
            vY = [],
            qY = YY[1].startsWith("--"),
            BY = [],
            VY = YY;
          for (; VY;) {
            if (bY = VY[0], BY.push(VY), "(" === bY || "[" === bY) HY || (HY = VY), vY.push("(" === bY ? ")" : "]");
            else if (qY && lY && "{" === bY) HY || (HY = VY), vY.push("}");
            else if (0 === vY.length) {
              if (";" === bY) {
                if (lY) return void this.decl(BY, qY);
                break
              }
              if ("{" === bY) return void this.rule(BY);
              if ("}" === bY) {
                this.tokenizer.back(BY.pop()), QY = !0;
                break
              }
              ":" === bY && (lY = !0)
            } else bY === vY[vY.length - 1] && (vY.pop(), 0 === vY.length && (HY = null));
            VY = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (QY = !0), vY.length > 0 && this.unclosedBracket(HY), QY && lY) {
            if (!qY)
              for (; BY.length && (VY = BY[BY.length - 1][0], "space" === VY || "comment" === VY);) this.tokenizer.back(BY.pop());
            this.decl(BY, qY)
          } else this.unknownWord(BY)
        }
        parse() {
          let YY;
          for (; !this.tokenizer.endOfFile();) switch (YY = this.tokenizer.nextToken(), YY[0]) {
            case "space":
              this.spaces += YY[1];
              break;
            case ";":
              this.freeSemicolon(YY);
              break;
            case "}":
              this.end(YY);
              break;
            case "comment":
              this.comment(YY);
              break;
            case "at-word":
              this.atrule(YY);
              break;
            case "{":
              this.emptyRule(YY);
              break;
            default:
              this.other(YY)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(YY, QY, bY, lY) {
          let HY, vY, BY, VY, yY = bY.length,
            pY = "",
            ZY = !0;
          for (let fY = 0; fY < yY; fY += 1) HY = bY[fY], vY = HY[0], "space" !== vY || fY !== yY - 1 || lY ? "comment" === vY ? (VY = bY[fY - 1] ? bY[fY - 1][0] : "empty", BY = bY[fY + 1] ? bY[fY + 1][0] : "empty", qY[VY] || qY[BY] || "," === pY.slice(-1) ? ZY = !1 : pY += HY[1]) : pY += HY[1] : ZY = !1;
          if (!ZY) {
            let lY = bY.reduce(((YY, QY) => YY + QY[1]), "");
            YY.raws[QY] = {
              raw: lY,
              value: pY
            }
          }
          YY[QY] = pY
        }
        rule(YY) {
          YY.pop();
          let QY = new vY;
          this.init(QY, YY[0][2]), QY.raws.between = this.spacesAndCommentsFromEnd(YY), this.raw(QY, "selector", YY), this.current = QY
        }
        spacesAndCommentsFromEnd(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[YY.length - 1][0], "space" === QY || "comment" === QY);) bY = YY.pop()[1] + bY;
          return bY
        }
        spacesAndCommentsFromStart(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[0][0], "space" === QY || "comment" === QY);) bY += YY.shift()[1];
          return bY
        }
        spacesFromEnd(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[YY.length - 1][0], "space" === QY);) bY = YY.pop()[1] + bY;
          return bY
        }
        stringFrom(YY, QY) {
          let bY = "";
          for (let lY = QY; lY < YY.length; lY++) bY += YY[lY][1];
          return YY.splice(QY, YY.length - QY), bY
        }
        unclosedBlock() {
          let YY = this.current.source.start;
          throw this.input.error("Unclosed block", YY.line, YY.column)
        }
        unclosedBracket(YY) {
          throw this.input.error("Unclosed bracket", {
            offset: YY[2]
          }, {
            offset: YY[2] + 1
          })
        }
        unexpectedClose(YY) {
          throw this.input.error("Unexpected }", {
            offset: YY[2]
          }, {
            offset: YY[2] + 1
          })
        }
        unknownWord(YY) {
          throw this.input.error("Unknown word", {
            offset: YY[0][2]
          }, {
            offset: YY[0][2] + YY[0][1].length
          })
        }
        unnamedAtrule(YY, QY) {
          throw this.input.error("At-rule without name", {
            offset: QY[2]
          }, {
            offset: QY[2] + QY[1].length
          })
        }
      }
    }

    function nb() {
      if (Zb) return pb;
      Zb = 1;
      let YY = ib(),
        QY = sb(),
        bY = db();

      function lY(YY, lY) {
        let HY = new bY(YY, lY),
          vY = new QY(HY);
        try {
          vY.parse()
        } catch (qY) {
          throw qY
        }
        return vY.root
      }
      return pb = lY, lY.default = lY, YY.registerParse(lY), pb
    }

    function Mb() {
      if (Cb) return fb;
      Cb = 1;
      let {
        isClean: YY,
        my: QY
      } = mb(), bY = gb(), lY = rb(), HY = ib(), vY = ub(), qY = (Ob(), tb()), BY = nb(), VY = Ub();
      const yY = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        pY = {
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
        ZY = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function fY(YY) {
        return "object" === typeof YY && "function" === typeof YY.then
      }

      function CY(YY) {
        let QY = !1,
          bY = yY[YY.type];
        return "decl" === YY.type ? QY = YY.prop.toLowerCase() : "atrule" === YY.type && (QY = YY.name.toLowerCase()), QY && YY.append ? [bY, bY + "-" + QY, 0, bY + "Exit", bY + "Exit-" + QY] : QY ? [bY, bY + "-" + QY, bY + "Exit", bY + "Exit-" + QY] : YY.append ? [bY, 0, bY + "Exit"] : [bY, bY + "Exit"]
      }

      function oY(YY) {
        let QY;
        return QY = "document" === YY.type ? ["Document", 0, "DocumentExit"] : "root" === YY.type ? ["Root", 0, "RootExit"] : CY(YY), {
          eventIndex: 0,
          events: QY,
          iterator: 0,
          node: YY,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FY(QY) {
        return QY[YY] = !1, QY.nodes && QY.nodes.forEach((YY => FY(YY))), QY
      }
      let xY = {};
      class KY {
        constructor(YY, bY, lY) {
          let vY;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof bY || null === bY || "root" !== bY.type && "document" !== bY.type)
            if (bY instanceof KY || bY instanceof qY) vY = FY(bY.root), bY.map && ("undefined" === typeof lY.map && (lY.map = {}), lY.map.inline || (lY.map.inline = !1), lY.map.prev = bY.map);
            else {
              let YY = BY;
              lY.syntax && (YY = lY.syntax.parse), lY.parser && (YY = lY.parser), YY.parse && (YY = YY.parse);
              try {
                vY = YY(bY, lY)
              } catch (VY) {
                this.processed = !0, this.error = VY
              }
              vY && !vY[QY] && HY.rebuild(vY)
            }
          else vY = FY(bY);
          this.result = new qY(YY, vY, lY), this.helpers = {
            ...xY,
            postcss: xY,
            result: this.result
          }, this.plugins = this.processor.plugins.map((YY => "object" === typeof YY && YY.prepare ? {
            ...YY,
            ...YY.prepare(this.result)
          } : YY))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (YY) {
          return this.async().catch(YY)
        } finally(YY) {
          return this.async().then(YY, YY)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(YY, QY) {
          let bY = this.result.lastPlugin;
          try {
            QY && QY.addToError(YY), this.error = YY, "CssSyntaxError" !== YY.name || YY.plugin ? bY.postcssVersion : (YY.plugin = bY.postcssPlugin, YY.setMessage())
          } catch (lY) {
            console && console.error && console.error(lY)
          }
          return YY
        }
        prepareVisitors() {
          this.listeners = {};
          let YY = (YY, QY, bY) => {
            this.listeners[QY] || (this.listeners[QY] = []), this.listeners[QY].push([YY, bY])
          };
          for (let QY of this.plugins)
            if ("object" === typeof QY)
              for (let bY in QY) {
                if (!pY[bY] && /^[A-Z]/.test(bY)) throw new Error(`Unknown event ${bY} in ${QY.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ZY[bY])
                  if ("object" === typeof QY[bY])
                    for (let lY in QY[bY]) YY(QY, "*" === lY ? bY : bY + "-" + lY.toLowerCase(), QY[bY][lY]);
                  else "function" === typeof QY[bY] && YY(QY, bY, QY[bY])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let YY = 0; YY < this.plugins.length; YY++) {
            let bY = this.plugins[YY],
              lY = this.runOnRoot(bY);
            if (fY(lY)) try {
              await lY
            } catch (QY) {
              throw this.handleError(QY)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let QY = this.result.root;
            for (; !QY[YY];) {
              QY[YY] = !0;
              let lY = [oY(QY)];
              for (; lY.length > 0;) {
                let YY = this.visitTick(lY);
                if (fY(YY)) try {
                  await YY
                } catch (bY) {
                  let YY = lY[lY.length - 1].node;
                  throw this.handleError(bY, YY)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [YY, lY] of this.listeners.OnceExit) {
                this.result.lastPlugin = YY;
                try {
                  if ("document" === QY.type) {
                    let YY = QY.nodes.map((YY => lY(YY, this.helpers)));
                    await Promise.all(YY)
                  } else await lY(QY, this.helpers)
                } catch (bY) {
                  throw this.handleError(bY)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(YY) {
          this.result.lastPlugin = YY;
          try {
            if ("object" === typeof YY && YY.Once) {
              if ("document" === this.result.root.type) {
                let QY = this.result.root.nodes.map((QY => YY.Once(QY, this.helpers)));
                return fY(QY[0]) ? Promise.all(QY) : QY
              }
              return YY.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof YY) return YY(this.result.root, this.result)
          } catch (QY) {
            throw this.handleError(QY)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let YY = this.result.opts,
            QY = lY;
          YY.syntax && (QY = YY.syntax.stringify), YY.stringifier && (QY = YY.stringifier), QY.stringify && (QY = QY.stringify);
          let HY = new bY(QY, this.result.root, this.result.opts).generate();
          return this.result.css = HY[0], this.result.map = HY[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let YY of this.plugins) {
            if (fY(this.runOnRoot(YY))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let QY = this.result.root;
            for (; !QY[YY];) QY[YY] = !0, this.walkSync(QY);
            if (this.listeners.OnceExit)
              if ("document" === QY.type)
                for (let YY of QY.nodes) this.visitSync(this.listeners.OnceExit, YY);
              else this.visitSync(this.listeners.OnceExit, QY)
          }
          return this.result
        }
        then(YY, QY) {
          return this.async().then(YY, QY)
        }
        toString() {
          return this.css
        }
        visitSync(YY, QY) {
          for (let [lY, HY] of YY) {
            let YY;
            this.result.lastPlugin = lY;
            try {
              YY = HY(QY, this.helpers)
            } catch (bY) {
              throw this.handleError(bY, QY.proxyOf)
            }
            if ("root" !== QY.type && "document" !== QY.type && !QY.parent) return !0;
            if (fY(YY)) throw this.getAsyncError()
          }
        }
        visitTick(QY) {
          let bY = QY[QY.length - 1],
            {
              node: lY,
              visitors: HY
            } = bY;
          if ("root" !== lY.type && "document" !== lY.type && !lY.parent) return void QY.pop();
          if (HY.length > 0 && bY.visitorIndex < HY.length) {
            let [YY, QY] = HY[bY.visitorIndex];
            bY.visitorIndex += 1, bY.visitorIndex === HY.length && (bY.visitors = [], bY.visitorIndex = 0), this.result.lastPlugin = YY;
            try {
              return QY(lY.toProxy(), this.helpers)
            } catch (qY) {
              throw this.handleError(qY, lY)
            }
          }
          if (0 !== bY.iterator) {
            let HY, vY = bY.iterator;
            for (; HY = lY.nodes[lY.indexes[vY]];)
              if (lY.indexes[vY] += 1, !HY[YY]) return HY[YY] = !0, void QY.push(oY(HY));
            bY.iterator = 0, delete lY.indexes[vY]
          }
          let vY = bY.events;
          for (; bY.eventIndex < vY.length;) {
            let QY = vY[bY.eventIndex];
            if (bY.eventIndex += 1, 0 === QY) return void(lY.nodes && lY.nodes.length && (lY[YY] = !0, bY.iterator = lY.getIterator()));
            if (this.listeners[QY]) return void(bY.visitors = this.listeners[QY])
          }
          QY.pop()
        }
        walkSync(QY) {
          QY[YY] = !0;
          let bY = CY(QY);
          for (let lY of bY)
            if (0 === lY) QY.nodes && QY.each((QY => {
              QY[YY] || this.walkSync(QY)
            }));
            else {
              let YY = this.listeners[lY];
              if (YY && this.visitSync(YY, QY.toProxy())) return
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
      return KY.registerPostcss = YY => {
        xY = YY
      }, fb = KY, KY.default = KY, VY.registerLazyResult(KY), vY.registerLazyResult(KY), fb
    }

    function ab() {
      if (Kb) return xb;
      Kb = 1;
      let YY = function() {
          if (Fb) return ob;
          Fb = 1;
          let YY = gb(),
            QY = rb(),
            bY = (Ob(), nb());
          const lY = tb();
          class HY {
            constructor(bY, HY, vY) {
              let qY;
              HY = HY.toString(), this.stringified = !1, this._processor = bY, this._css = HY, this._opts = vY, this._map = void 0;
              let BY = QY;
              this.result = new lY(this._processor, qY, this._opts), this.result.css = HY;
              let VY = this;
              Object.defineProperty(this.result, "root", {
                get: () => VY.root
              });
              let yY = new YY(BY, qY, this._opts, HY);
              if (yY.isMap()) {
                let [YY, QY] = yY.generate();
                YY && (this.result.css = YY), QY && (this.result.map = QY)
              } else yY.clearAnnotation(), this.result.css = yY.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (YY) {
              return this.async().catch(YY)
            } finally(YY) {
              return this.async().then(YY, YY)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(YY, QY) {
              return this.async().then(YY, QY)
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
              let YY, QY = bY;
              try {
                YY = QY(this._css, this._opts)
              } catch (lY) {
                this.error = lY
              }
              if (this.error) throw this.error;
              return this._root = YY, YY
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return ob = HY, HY.default = HY, ob
        }(),
        QY = Mb(),
        bY = ub(),
        lY = Ub();
      class HY {
        constructor() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(YY)
        }
        normalize(YY) {
          let QY = [];
          for (let bY of YY)
            if (!0 === bY.postcss ? bY = bY() : bY.postcss && (bY = bY.postcss), "object" === typeof bY && Array.isArray(bY.plugins)) QY = QY.concat(bY.plugins);
            else if ("object" === typeof bY && bY.postcssPlugin) QY.push(bY);
          else if ("function" === typeof bY) QY.push(bY);
          else {
            if ("object" !== typeof bY || !bY.parse && !bY.stringify) throw new Error(bY + " is not a PostCSS plugin")
          }
          return QY
        }
        process(bY) {
          let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || lY.parser || lY.stringifier || lY.syntax ? new QY(this, bY, lY) : new YY(this, bY, lY)
        }
        use(YY) {
          return this.plugins = this.plugins.concat(this.normalize([YY])), this
        }
      }
      return xb = HY, HY.default = HY, lY.registerProcessor(HY), bY.registerProcessor(HY), xb
    }
    const Xb = fQ(function() {
      if (Ab) return Gb;
      Ab = 1;
      let YY = GQ(),
        QY = cb(),
        bY = Mb(),
        lY = ib(),
        HY = ab(),
        vY = rb(),
        qY = function() {
          if (Db) return eb;
          Db = 1;
          let YY = cb(),
            QY = wb(),
            bY = zb(),
            lY = Eb(),
            HY = db(),
            vY = Ub(),
            qY = Ib();

          function BY(VY, yY) {
            if (Array.isArray(VY)) return VY.map((YY => BY(YY)));
            let {
              inputs: pY,
              ...ZY
            } = VY;
            if (pY) {
              yY = [];
              for (let YY of pY) {
                let bY = {
                  ...YY,
                  __proto__: HY.prototype
                };
                bY.map && (bY.map = {
                  ...bY.map,
                  __proto__: QY.prototype
                }), yY.push(bY)
              }
            }
            if (ZY.nodes && (ZY.nodes = VY.nodes.map((YY => BY(YY, yY)))), ZY.source) {
              let {
                inputId: YY,
                ...QY
              } = ZY.source;
              ZY.source = QY, null != YY && (ZY.source.input = yY[YY])
            }
            if ("root" === ZY.type) return new vY(ZY);
            if ("decl" === ZY.type) return new YY(ZY);
            if ("rule" === ZY.type) return new qY(ZY);
            if ("comment" === ZY.type) return new bY(ZY);
            if ("atrule" === ZY.type) return new lY(ZY);
            throw new Error("Unknown node type: " + VY.type)
          }
          return eb = BY, BY.default = BY, eb
        }(),
        BY = ub(),
        VY = Wb(),
        yY = zb(),
        pY = Eb(),
        ZY = tb(),
        fY = db(),
        CY = nb(),
        oY = Nb(),
        FY = Ib(),
        xY = Ub(),
        KY = jb();

      function eY() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return 1 === QY.length && Array.isArray(QY[0]) && (QY = QY[0]), new HY(QY)
      }
      return eY.plugin = function(YY, QY) {
        let bY, lY = !1;

        function vY() {
          console && console.warn && !lY && (lY = !0, console.warn(YY + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(YY + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let bY = QY(...arguments);
          return bY.postcssPlugin = YY, bY.postcssVersion = (new HY).version, bY
        }
        return Object.defineProperty(vY, "postcss", {
          get: () => (bY || (bY = vY()), bY)
        }), vY.process = function(YY, QY, bY) {
          return eY([vY(bY)]).process(YY, QY)
        }, vY
      }, eY.stringify = vY, eY.parse = CY, eY.fromJSON = qY, eY.list = oY, eY.comment = YY => new yY(YY), eY.atRule = YY => new pY(YY), eY.decl = YY => new QY(YY), eY.rule = YY => new FY(YY), eY.root = YY => new xY(YY), eY.document = YY => new BY(YY), eY.CssSyntaxError = YY, eY.Declaration = QY, eY.ZHY = lY, eY.Processor = HY, eY.Document = BY, eY.Comment = yY, eY.Warning = VY, eY.AtRule = pY, eY.Result = ZY, eY.Input = fY, eY.Rule = FY, eY.Root = xY, eY.Node = KY, bY.registerPostcss(eY), Gb = eY, eY.default = eY, Gb
    }());
    Xb.stringify, Xb.fromJSON, Xb.plugin, Xb.parse, Xb.list, Xb.document, Xb.comment, Xb.atRule, Xb.rule, Xb.decl, Xb.root, Xb.CssSyntaxError, Xb.Declaration, Xb.ZHY, Xb.Processor, Xb.Document, Xb.Comment, Xb.Warning, Xb.AtRule, Xb.Result, Xb.Input, Xb.Rule, Xb.Root, Xb.Node;
    const Tb = {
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

    function Rb(YY, QY) {
      const bY = null == QY ? void 0 : QY.stylesWithHoverClass.get(YY);
      if (bY) return bY;
      let lY = YY;
      try {
        lY = Xb([pQ, ZQ]).process(YY).css
      } catch (HY) {
        console.warn("Failed to adapt css for replay", HY)
      }
      return null == QY || QY.stylesWithHoverClass.set(YY, lY), lY
    }

    function Sb() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Jb = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      kb = new WeakSet;

    function Yl(YY) {
      if (YY.UNSAFE_allowUnprotectedRebuild) return;
      const QY = YY.doc.defaultView;
      if (QY && (!kb.has(YY.doc) || ! function(YY) {
          if (!YY || "IFRAME" !== YY.tagName) return !1;
          if (!("sandbox" in YY)) return !1;
          const QY = Array.from(YY.sandbox);
          return 1 === QY.length && "allow-same-origin" === QY[0]
        }(QY.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Ql(YY, QY, bY, lY) {
      const {
        doc: HY,
        hackCss: vY,
        cache: qY
      } = lY;
      YY.childNodes.length ? function(YY, QY, bY, lY) {
        const HY = [];
        for (const pY of YY.childNodes) pY.type === VY.Text && HY.push(pY);
        const vY = QY.split("/* rr_split */");
        for (; vY.length > 1 && vY.length > HY.length;) vY.splice(-2, 2, vY.slice(-2).join(""));
        let qY = "";
        bY && (qY = Rb(vY.join(""), lY));
        let BY = 0,
          yY = -1;
        for (let VY = 0; VY < HY.length && VY !== vY.length; VY++) {
          const YY = HY[VY];
          let QY = vY[VY];
          const lY = VY < vY.length - 1 ? vY[VY + 1] : null;
          if (bY && lY) {
            let YY = BY,
              bY = lY.length;
            bY = Math.min(bY, 30);
            let HY = !1;
            for (; bY > 2; bY--) {
              const QY = lY.substring(0, bY),
                vY = qY.substring(BY).indexOf(QY);
              if (HY = -1 !== vY, HY) {
                YY += vY;
                break
              }
            }
            HY || (YY += QY.length), QY = qY.substring(BY, YY), BY = YY
          } else bY && (QY = qY.substring(BY)); - 1 !== yY && (QY = QY.substring(yY)), lY && (-1 !== yY || QY.endsWith("0p") && lY.startsWith("x")) && (yY = lY.indexOf("}"), -1 !== yY && (yY += 1, QY += lY.substring(0, yY))), YY.textContent = QY
        }
      }(YY, bY, vY, qY) : (vY && (bY = Rb(bY, qY)), QY.appendChild(HY.createTextNode(bY)))
    }

    function bl(YY, QY) {
      var bY;
      const {
        doc: lY,
        hackCss: HY,
        cache: vY
      } = QY;
      switch (YY.type) {
        case VY.Document:
          return lY.implementation.createDocument(null, "", null);
        case VY.DocumentType:
          return lY.implementation.createDocumentType(YY.name || "html", YY.publicId, YY.systemId);
        case VY.Element: {
          const HY = function(YY) {
            let QY = Tb[YY.tagName] ? Tb[YY.tagName] : YY.tagName;
            return "link" === QY && YY.attributes._cssText && (QY = "style"), QY
          }(YY);
          let vY;
          YY.isSVG ? vY = lY.createElementNS("http://www.w3.org/2000/svg", HY) : (YY.isCustom && (null == (bY = lY.defaultView) ? void 0 : bY.customElements) && !lY.defaultView.customElements.get(YY.tagName) && lY.defaultView.customElements.define(YY.tagName, class extends lY.defaultView.HTMLElement {}), vY = lY.createElement(HY));
          const BY = {};
          for (const bY in YY.attributes) {
            if (!Object.prototype.hasOwnProperty.call(YY.attributes, bY)) continue;
            let VY = YY.attributes[bY];
            if (("option" !== HY || "selected" !== bY || !1 !== VY) && null !== VY)
              if (!0 === VY && (VY = ""), bY.startsWith("rr_")) BY[bY] = VY;
              else {
                if ("string" !== typeof VY);
                else {
                  if ("style" === HY && "_cssText" === bY) {
                    Ql(YY, vY, VY, QY);
                    continue
                  }
                  if ("textarea" === HY && "value" === bY) {
                    vY.appendChild(lY.createTextNode(VY)), YY.childNodes = [];
                    continue
                  }
                }
                try {
                  if (YY.isSVG && "xlink:href" === bY) vY.setAttributeNS("http://www.w3.org/1999/xlink", bY, VY.toString());
                  else if ("onload" === bY || "onclick" === bY || "onmouse" === bY.substring(0, 7)) vY.setAttribute("_" + bY, VY.toString());
                  else {
                    if ("meta" === HY && "Content-Security-Policy" === YY.attributes["http-equiv"] && "content" === bY) {
                      vY.setAttribute("csp-content", VY.toString());
                      continue
                    }
                    "link" === HY && ("preload" === YY.attributes.rel && "script" === YY.attributes.as || "modulepreload" === YY.attributes.rel) || "link" === HY && "prefetch" === YY.attributes.rel && "string" === typeof YY.attributes.href && "js" === gY(YY.attributes.href) || ("img" === HY && YY.attributes.srcset && YY.attributes.rr_dataURL ? vY.setAttribute("rrweb-original-srcset", YY.attributes.srcset) : vY.setAttribute(bY, VY.toString()))
                  }
                } catch (qY) {}
              }
          }
          for (const QY in BY) {
            const bY = BY[QY];
            if ("canvas" === HY && "rr_dataURL" === QY) {
              const YY = lY.createElement("img");
              YY.onload = () => {
                const QY = vY.getContext("2d");
                QY && QY.drawImage(YY, 0, 0, YY.width, YY.height)
              }, YY.src = bY.toString(), vY.RRNodeType && (vY.rr_dataURL = bY.toString())
            } else if ("img" === HY && "rr_dataURL" === QY) {
              const QY = vY;
              QY.currentSrc.startsWith("data:") || (QY.setAttribute("rrweb-original-src", YY.attributes.src), QY.src = bY.toString())
            }
            if ("rr_width" === QY) vY.style.setProperty("width", bY.toString());
            else if ("rr_height" === QY) vY.style.setProperty("height", bY.toString());
            else if ("rr_mediaCurrentTime" === QY && "number" === typeof bY) vY.currentTime = bY;
            else if ("rr_mediaState" === QY) switch (bY) {
              case "played":
                vY.play().catch((YY => console.warn("media playback error", YY)));
                break;
              case "paused":
                vY.pause()
            } else "rr_mediaPlaybackRate" === QY && "number" === typeof bY ? vY.playbackRate = bY : "rr_mediaMuted" === QY && "boolean" === typeof bY ? vY.muted = bY : "rr_mediaLoop" === QY && "boolean" === typeof bY ? vY.loop = bY : "rr_mediaVolume" === QY && "number" === typeof bY ? vY.volume = bY : "rr_open_mode" === QY && vY.setAttribute("rr_open_mode", bY)
          }
          if (YY.isShadowHost)
            if (vY.shadowRoot)
              for (; vY.shadowRoot.firstChild;) vY.shadowRoot.removeChild(vY.shadowRoot.firstChild);
            else vY.attachShadow({
              mode: "open"
            });
          return "input" !== HY && "textarea" !== HY || vY.setAttribute("autocomplete", "off"), vY
        }
        case VY.Text:
          return YY.isStyle && HY ? lY.createTextNode(Rb(YY.textContent, vY)) : lY.createTextNode(YY.textContent);
        case VY.CDATA:
          return lY.createCDATASection(YY.textContent);
        case VY.Comment:
          return lY.createComment(YY.textContent);
        default:
          return null
      }
    }

    function ll(YY, QY) {
      const {
        doc: bY,
        mirror: lY,
        skipChild: HY = !1,
        hackCss: vY = !0,
        afterAppend: qY,
        cache: BY
      } = QY;
      if (lY.has(YY.id)) {
        const QY = lY.eT(YY.id),
          bY = lY.getMeta(QY);
        if (pY = YY, (yY = bY) && pY && yY.type === pY.type && (yY.type === VY.Document ? yY.compatMode === pY.compatMode : yY.type === VY.DocumentType ? yY.name === pY.name && yY.publicId === pY.publicId && yY.systemId === pY.systemId : yY.type === VY.Comment || yY.type === VY.Text || yY.type === VY.CDATA ? yY.textContent === pY.textContent : yY.type === VY.Element && yY.tagName === pY.tagName && JSON.stringify(yY.attributes) === JSON.stringify(pY.attributes) && yY.isSVG === pY.isSVG && yY.needBlock === pY.needBlock)) return lY.eT(YY.id)
      }
      var yY, pY;
      let ZY = bl(YY, {
        doc: bY,
        hackCss: vY,
        cache: BY
      });
      if (!ZY) return null;
      if (YY.rootId && lY.eT(YY.rootId) !== bY && lY.replace(YY.rootId, bY), YY.type === VY.Document && (bY.close(), bY.open(), "BackCompat" === YY.compatMode && YY.childNodes && YY.childNodes[0].type !== VY.DocumentType && (YY.childNodes[0].type === VY.Element && "xmlns" in YY.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === YY.childNodes[0].attributes.xmlns ? bY.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : bY.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), ZY = bY), lY.add(ZY, YY), (YY.type === VY.Document || YY.type === VY.Element) && !HY)
        for (const fY of YY.childNodes) {
          const QY = ll(fY, {
            doc: bY,
            mirror: lY,
            skipChild: !1,
            hackCss: vY,
            afterAppend: qY,
            cache: BY
          });
          if (QY) {
            if (fY.isShadow && GY(ZY) && ZY.shadowRoot) ZY.shadowRoot.appendChild(QY);
            else if (YY.type === VY.Document && fY.type == VY.Element) {
              const YY = QY;
              let bY = null;
              YY.childNodes.forEach((YY => {
                "BODY" === YY.nodeName && (bY = YY)
              })), bY ? (YY.removeChild(bY), ZY.appendChild(QY), YY.appendChild(bY)) : ZY.appendChild(QY)
            } else ZY.appendChild(QY);
            qY && qY(QY, fY.id)
          } else console.warn("Failed to rebuild", fY)
        }
      return ZY
    }

    function Hl(YY, QY) {
      Yl(QY);
      const {
        doc: bY,
        onVisit: lY,
        hackCss: HY = !0,
        afterAppend: vY,
        cache: qY,
        mirror: BY = new rY
      } = QY, yY = ll(YY, {
        doc: bY,
        mirror: BY,
        skipChild: !1,
        hackCss: HY,
        afterAppend: vY,
        cache: qY
      });
      return function(YY, QY) {
        for (const lY of YY.getIds()) YY.has(lY) && (bY = YY.eT(lY), QY(bY));
        var bY
      }(BY, (YY => {
        lY && lY(YY),
          function(YY, QY) {
            const bY = QY.getMeta(YY);
            if ((null == bY ? void 0 : bY.type) !== VY.Element) return;
            const lY = YY;
            for (const HY in bY.attributes) {
              if (!Object.prototype.hasOwnProperty.call(bY.attributes, HY) || !HY.startsWith("rr_")) continue;
              const YY = bY.attributes[HY];
              "rr_scrollLeft" === HY && (lY.scrollLeft = YY), "rr_scrollTop" === HY && (lY.scrollTop = YY)
            }
          }(YY, BY)
      })), yY
    }
    var vl = Object.defineProperty,
      ql = (YY, QY, bY) => ((YY, QY, bY) => QY in YY ? vl(YY, QY, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bY
      }) : YY[QY] = bY)(YY, "symbol" !== typeof QY ? QY + "" : QY, bY),
      Bl = Object.defineProperty,
      Vl = (YY, QY, bY) => ((YY, QY, bY) => QY in YY ? Bl(YY, QY, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: bY
      }) : YY[QY] = bY)(YY, "symbol" !== typeof QY ? QY + "" : QY, bY);
    Date.now().toString();
    let yl = class {
      constructor() {
        Vl(this, "idNodeMap", new Map), Vl(this, "nodeMetaMap", new WeakMap)
      }
      getId(YY) {
        var QY;
        if (!YY) return -1;
        return (null == (QY = this.getMeta(YY)) ? void 0 : QY.id) ?? -1
      }
      eT(YY) {
        return this.idNodeMap.get(YY) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(YY) {
        return this.nodeMetaMap.get(YY) || null
      }
      removeNodeFromMap(YY) {
        const QY = this.getId(YY);
        this.idNodeMap.delete(QY), YY.childNodes && YY.childNodes.forEach((YY => this.removeNodeFromMap(YY)))
      }
      has(YY) {
        return this.idNodeMap.has(YY)
      }
      hasNode(YY) {
        return this.nodeMetaMap.has(YY)
      }
      add(YY, QY) {
        const bY = QY.id;
        this.idNodeMap.set(bY, YY), this.nodeMetaMap.set(YY, QY)
      }
      replace(YY, QY) {
        const bY = this.eT(YY);
        if (bY) {
          const YY = this.nodeMetaMap.get(bY);
          YY && this.nodeMetaMap.set(QY, YY)
        }
        this.idNodeMap.set(YY, QY)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function pl(YY) {
      return YY && YY.__esModule && Object.prototype.hasOwnProperty.call(YY, "default") ? YY.default : YY
    }

    function Zl(YY) {
      if (YY.__esModule) return YY;
      var QY = YY.default;
      if ("function" == typeof QY) {
        var bY = function YY() {
          return this instanceof YY ? Reflect.construct(QY, arguments, this.constructor) : QY.apply(this, arguments)
        };
        bY.prototype = QY.prototype
      } else bY = {};
      return Object.defineProperty(bY, "__esModule", {
        value: !0
      }), Object.keys(YY).forEach((function(QY) {
        var lY = Object.getOwnPropertyDescriptor(YY, QY);
        Object.defineProperty(bY, QY, lY.get ? lY : {
          enumerable: !0,
          get: function() {
            return YY[QY]
          }
        })
      })), bY
    }
    var fl, Cl = {
      exports: {}
    };

    function ol() {
      if (fl) return Cl.exports;
      fl = 1;
      var YY = String,
        QY = function() {
          return {
            isColorSupported: !1,
            reset: YY,
            bold: YY,
            dim: YY,
            italic: YY,
            underline: YY,
            inverse: YY,
            hidden: YY,
            strikethrough: YY,
            black: YY,
            red: YY,
            green: YY,
            yellow: YY,
            blue: YY,
            magenta: YY,
            cyan: YY,
            white: YY,
            gray: YY,
            bgBlack: YY,
            bgRed: YY,
            bgGreen: YY,
            bgYellow: YY,
            bgBlue: YY,
            bgMagenta: YY,
            bgCyan: YY,
            bgWhite: YY
          }
        };
      return Cl.exports = QY(), Cl.exports.createColors = QY, Cl.exports
    }
    const Fl = Zl(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var xl, Kl;

    function el() {
      if (Kl) return xl;
      Kl = 1;
      let YY = ol(),
        QY = Fl;
      class bY extends Error {
        constructor(YY, QY, lY, HY, vY, qY) {
          super(YY), this.name = "CssSyntaxError", this.reason = YY, vY && (this.file = vY), HY && (this.source = HY), qY && (this.plugin = qY), "undefined" !== typeof QY && "undefined" !== typeof lY && ("number" === typeof QY ? (this.line = QY, this.column = lY) : (this.line = QY.line, this.column = QY.column, this.endLine = lY.line, this.endColumn = lY.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, bY)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(bY) {
          if (!this.source) return "";
          let lY = this.source;
          null == bY && (bY = YY.isColorSupported), QY && bY && (lY = QY(lY));
          let HY, vY, qY = lY.split(/\r?\n/),
            BY = Math.max(this.line - 3, 0),
            VY = Math.min(this.line + 2, qY.length),
            yY = String(VY).length;
          if (bY) {
            let {
              bold: QY,
              gray: bY,
              red: lY
            } = YY.createColors(!0);
            HY = YY => QY(lY(YY)), vY = YY => bY(YY)
          } else HY = vY = YY => YY;
          return qY.slice(BY, VY).map(((YY, QY) => {
            let bY = BY + 1 + QY,
              lY = " " + (" " + bY).slice(-yY) + " | ";
            if (bY === this.line) {
              let QY = vY(lY.replace(/\d/g, " ")) + YY.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return HY(">") + vY(lY) + YY + "\n " + QY + HY("^")
            }
            return " " + vY(lY) + YY
          })).join("\n")
        }
        toString() {
          let YY = this.showSourceCode();
          return YY && (YY = "\n\n" + YY + "\n"), this.name + ": " + this.message + YY
        }
      }
      return xl = bY, bY.default = bY, xl
    }
    var Dl, Gl, Al, Ll, ml, Pl, rl, jl, cl, hl, wl, dl, gl, zl, il, ul, Ol, Wl, tl, El, Ul, Nl, Il, sl, nl, Ml, al, Xl, Tl, Rl, Sl, Jl, kl, YH, QH, bH, lH, HH, vH, qH, BH, VH, yH, pH, ZH, fH, CH, oH, FH, xH, KH, eH, DH, GH = {};

    function AH() {
      return Dl || (Dl = 1, GH.isClean = Symbol("isClean"), GH.my = Symbol("my")), GH
    }

    function LH() {
      if (Al) return Gl;
      Al = 1;
      const YY = {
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
      class QY {
        constructor(YY) {
          this.builder = YY
        }
        atrule(YY, QY) {
          let bY = "@" + YY.name,
            lY = YY.params ? this.rawValue(YY, "params") : "";
          if ("undefined" !== typeof YY.raws.afterName ? bY += YY.raws.afterName : lY && (bY += " "), YY.nodes) this.block(YY, bY + lY);
          else {
            let HY = (YY.raws.between || "") + (QY ? ";" : "");
            this.builder(bY + lY + HY, YY)
          }
        }
        beforeAfter(YY, QY) {
          let bY;
          bY = "decl" === YY.type ? this.raw(YY, null, "beforeDecl") : "comment" === YY.type ? this.raw(YY, null, "beforeComment") : "before" === QY ? this.raw(YY, null, "beforeRule") : this.raw(YY, null, "beforeClose");
          let lY = YY.parent,
            HY = 0;
          for (; lY && "root" !== lY.type;) HY += 1, lY = lY.parent;
          if (bY.includes("\n")) {
            let QY = this.raw(YY, null, "indent");
            if (QY.length)
              for (let YY = 0; YY < HY; YY++) bY += QY
          }
          return bY
        }
        block(YY, QY) {
          let bY, lY = this.raw(YY, "between", "beforeOpen");
          this.builder(QY + lY + "{", YY, "start"), YY.nodes && YY.nodes.length ? (this.body(YY), bY = this.raw(YY, "after")) : bY = this.raw(YY, "after", "emptyBody"), bY && this.builder(bY), this.builder("}", YY, "end")
        }
        body(YY) {
          let QY = YY.nodes.length - 1;
          for (; QY > 0 && "comment" === YY.nodes[QY].type;) QY -= 1;
          let bY = this.raw(YY, "semicolon");
          for (let lY = 0; lY < YY.nodes.length; lY++) {
            let HY = YY.nodes[lY],
              vY = this.raw(HY, "before");
            vY && this.builder(vY), this.stringify(HY, QY !== lY || bY)
          }
        }
        comment(YY) {
          let QY = this.raw(YY, "left", "commentLeft"),
            bY = this.raw(YY, "right", "commentRight");
          this.builder("/*" + QY + YY.text + bY + "*/", YY)
        }
        decl(YY, QY) {
          let bY = this.raw(YY, "between", "colon"),
            lY = YY.prop + bY + this.rawValue(YY, "value");
          YY.important && (lY += YY.raws.important || " !important"), QY && (lY += ";"), this.builder(lY, YY)
        }
        document(YY) {
          this.body(YY)
        }
        raw(QY, bY, lY) {
          let HY;
          if (lY || (lY = bY), bY && (HY = QY.raws[bY], "undefined" !== typeof HY)) return HY;
          let vY = QY.parent;
          if ("before" === lY) {
            if (!vY || "root" === vY.type && vY.first === QY) return "";
            if (vY && "document" === vY.type) return ""
          }
          if (!vY) return YY[lY];
          let qY = QY.root();
          if (qY.rawCache || (qY.rawCache = {}), "undefined" !== typeof qY.rawCache[lY]) return qY.rawCache[lY];
          if ("before" === lY || "after" === lY) return this.beforeAfter(QY, lY);
          {
            let YY = "raw" + ((BY = lY)[0].toUpperCase() + BY.slice(1));
            this[YY] ? HY = this[YY](qY, QY) : qY.walk((YY => {
              if (HY = YY.raws[bY], "undefined" !== typeof HY) return !1
            }))
          }
          var BY;
          return "undefined" === typeof HY && (HY = YY[lY]), qY.rawCache[lY] = HY, HY
        }
        rawBeforeClose(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && YY.nodes.length > 0 && "undefined" !== typeof YY.raws.after) return QY = YY.raws.after, QY.includes("\n") && (QY = QY.replace(/[^\n]+$/, "")), !1
          })), QY && (QY = QY.replace(/\S/g, "")), QY
        }
        rawBeforeComment(YY, QY) {
          let bY;
          return YY.walkComments((YY => {
            if ("undefined" !== typeof YY.raws.before) return bY = YY.raws.before, bY.includes("\n") && (bY = bY.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bY ? bY = this.raw(QY, null, "beforeDecl") : bY && (bY = bY.replace(/\S/g, "")), bY
        }
        rawBeforeDecl(YY, QY) {
          let bY;
          return YY.walkDecls((YY => {
            if ("undefined" !== typeof YY.raws.before) return bY = YY.raws.before, bY.includes("\n") && (bY = bY.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof bY ? bY = this.raw(QY, null, "beforeRule") : bY && (bY = bY.replace(/\S/g, "")), bY
        }
        rawBeforeOpen(YY) {
          let QY;
          return YY.walk((YY => {
            if ("decl" !== YY.type && (QY = YY.raws.between, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawBeforeRule(YY) {
          let QY;
          return YY.walk((bY => {
            if (bY.nodes && (bY.parent !== YY || YY.first !== bY) && "undefined" !== typeof bY.raws.before) return QY = bY.raws.before, QY.includes("\n") && (QY = QY.replace(/[^\n]+$/, "")), !1
          })), QY && (QY = QY.replace(/\S/g, "")), QY
        }
        rawColon(YY) {
          let QY;
          return YY.walkDecls((YY => {
            if ("undefined" !== typeof YY.raws.between) return QY = YY.raws.between.replace(/[^\s:]/g, ""), !1
          })), QY
        }
        rawEmptyBody(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && 0 === YY.nodes.length && (QY = YY.raws.after, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawIndent(YY) {
          if (YY.raws.indent) return YY.raws.indent;
          let QY;
          return YY.walk((bY => {
            let lY = bY.parent;
            if (lY && lY !== YY && lY.parent && lY.parent === YY && "undefined" !== typeof bY.raws.before) {
              let YY = bY.raws.before.split("\n");
              return QY = YY[YY.length - 1], QY = QY.replace(/\S/g, ""), !1
            }
          })), QY
        }
        rawSemicolon(YY) {
          let QY;
          return YY.walk((YY => {
            if (YY.nodes && YY.nodes.length && "decl" === YY.last.type && (QY = YY.raws.semicolon, "undefined" !== typeof QY)) return !1
          })), QY
        }
        rawValue(YY, QY) {
          let bY = YY[QY],
            lY = YY.raws[QY];
          return lY && lY.value === bY ? lY.raw : bY
        }
        root(YY) {
          this.body(YY), YY.raws.after && this.builder(YY.raws.after)
        }
        rule(YY) {
          this.block(YY, this.rawValue(YY, "selector")), YY.raws.ownSemicolon && this.builder(YY.raws.ownSemicolon, YY, "end")
        }
        stringify(YY, QY) {
          if (!this[YY.type]) throw new Error("Unknown AST node type " + YY.type + ". Maybe you need to change PostCSS stringifier.");
          this[YY.type](YY, QY)
        }
      }
      return Gl = QY, QY.default = QY, Gl
    }

    function mH() {
      if (ml) return Ll;
      ml = 1;
      let YY = LH();

      function QY(QY, bY) {
        new YY(bY).stringify(QY)
      }
      return Ll = QY, QY.default = QY, Ll
    }

    function PH() {
      if (rl) return Pl;
      rl = 1;
      let {
        isClean: YY,
        my: QY
      } = AH(), bY = el(), lY = LH(), HY = mH();

      function vY(YY, QY) {
        let bY = new YY.constructor;
        for (let lY in YY) {
          if (!Object.prototype.hasOwnProperty.call(YY, lY)) continue;
          if ("proxyCache" === lY) continue;
          let HY = YY[lY],
            qY = typeof HY;
          "parent" === lY && "object" === qY ? QY && (bY[lY] = QY) : "source" === lY ? bY[lY] = HY : Array.isArray(HY) ? bY[lY] = HY.map((YY => vY(YY, bY))) : ("object" === qY && null !== HY && (HY = vY(HY)), bY[lY] = HY)
        }
        return bY
      }
      class qY {
        constructor() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[YY] = !1, this[QY] = !0;
          for (let YY in bY)
            if ("nodes" === YY) {
              this.nodes = [];
              for (let QY of bY[YY]) "function" === typeof QY.clone ? this.append(QY.clone()) : this.append(QY)
            } else this[YY] = bY[YY]
        }
        addToError(YY) {
          if (YY.postcssNode = this, YY.stack && this.source && /\n\s{4}at /.test(YY.stack)) {
            let QY = this.source;
            YY.stack = YY.stack.replace(/\n\s{4}at /, `$&${QY.input.from}:${QY.start.line}:${QY.start.column}$&`)
          }
          return YY
        }
        after(YY) {
          return this.parent.insertAfter(this, YY), this
        }
        assign() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let QY in YY) this[QY] = YY[QY];
          return this
        }
        before(YY) {
          return this.parent.insertBefore(this, YY), this
        }
        cleanRaws(YY) {
          delete this.raws.before, delete this.raws.after, YY || delete this.raws.between
        }
        clone() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = vY(this);
          for (let bY in YY) QY[bY] = YY[bY];
          return QY
        }
        cloneAfter() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = this.clone(YY);
          return this.parent.insertAfter(this, QY), QY
        }
        cloneBefore() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            QY = this.clone(YY);
          return this.parent.insertBefore(this, QY), QY
        }
        error(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: bY,
              start: lY
            } = this.rangeBy(QY);
            return this.source.input.error(YY, {
              column: lY.column,
              line: lY.line
            }, {
              column: bY.column,
              line: bY.line
            }, QY)
          }
          return new bY(YY)
        }
        getProxyProcessor() {
          return {
            get: (YY, QY) => "proxyOf" === QY ? YY : "root" === QY ? () => YY.root().toProxy() : YY[QY],
            set: (YY, QY, bY) => (YY[QY] === bY || (YY[QY] = bY, "prop" !== QY && "value" !== QY && "name" !== QY && "params" !== QY && "important" !== QY && "text" !== QY || YY.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[YY]) {
            this[YY] = !1;
            let QY = this;
            for (; QY = QY.parent;) QY[YY] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let YY = this.parent.index(this);
          return this.parent.nodes[YY + 1]
        }
        positionBy(YY, QY) {
          let bY = this.source.start;
          if (YY.index) bY = this.positionInside(YY.index, QY);
          else if (YY.word) {
            let lY = (QY = this.toString()).indexOf(YY.word); - 1 !== lY && (bY = this.positionInside(lY, QY))
          }
          return bY
        }
        positionInside(YY, QY) {
          let bY = QY || this.toString(),
            lY = this.source.start.column,
            HY = this.source.start.line;
          for (let vY = 0; vY < YY; vY++) "\n" === bY[vY] ? (lY = 1, HY += 1) : lY += 1;
          return {
            column: lY,
            line: HY
          }
        }
        prev() {
          if (!this.parent) return;
          let YY = this.parent.index(this);
          return this.parent.nodes[YY - 1]
        }
        rangeBy(YY) {
          let QY = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            bY = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: QY.column + 1,
              line: QY.line
            };
          if (YY.word) {
            let lY = this.toString(),
              HY = lY.indexOf(YY.word); - 1 !== HY && (QY = this.positionInside(HY, lY), bY = this.positionInside(HY + YY.word.length, lY))
          } else YY.start ? QY = {
            column: YY.start.column,
            line: YY.start.line
          } : YY.index && (QY = this.positionInside(YY.index)), YY.end ? bY = {
            column: YY.end.column,
            line: YY.end.line
          } : "number" === typeof YY.endIndex ? bY = this.positionInside(YY.endIndex) : YY.index && (bY = this.positionInside(YY.index + 1));
          return (bY.line < QY.line || bY.line === QY.line && bY.column <= QY.column) && (bY = {
            column: QY.column + 1,
            line: QY.line
          }), {
            end: bY,
            start: QY
          }
        }
        raw(YY, QY) {
          return (new lY).raw(this, YY, QY)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let lY = this,
              HY = !1;
            for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
            for (let YY of QY) YY === this ? HY = !0 : HY ? (this.parent.insertAfter(lY, YY), lY = YY) : this.parent.insertBefore(lY, YY);
            HY || this.remove()
          }
          return this
        }
        root() {
          let YY = this;
          for (; YY.parent && "document" !== YY.parent.type;) YY = YY.parent;
          return YY
        }
        toJSON(YY, QY) {
          let bY = {},
            lY = null == QY;
          QY = QY || new Map;
          let HY = 0;
          for (let vY in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vY)) continue;
            if ("parent" === vY || "proxyCache" === vY) continue;
            let YY = this[vY];
            if (Array.isArray(YY)) bY[vY] = YY.map((YY => "object" === typeof YY && YY.toJSON ? YY.toJSON(null, QY) : YY));
            else if ("object" === typeof YY && YY.toJSON) bY[vY] = YY.toJSON(null, QY);
            else if ("source" === vY) {
              let lY = QY.get(YY.input);
              null == lY && (lY = HY, QY.set(YY.input, HY), HY++), bY[vY] = {
                end: YY.end,
                inputId: lY,
                start: YY.start
              }
            } else bY[vY] = YY
          }
          return lY && (bY.inputs = [...QY.keys()].map((YY => YY.toJSON()))), bY
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HY;
          YY.stringify && (YY = YY.stringify);
          let QY = "";
          return YY(this, (YY => {
            QY += YY
          })), QY
        }
        warn(YY, QY, bY) {
          let lY = {
            node: this
          };
          for (let HY in bY) lY[HY] = bY[HY];
          return YY.warn(QY, lY)
        }
        get proxyOf() {
          return this
        }
      }
      return Pl = qY, qY.default = qY, Pl
    }

    function rH() {
      if (cl) return jl;
      cl = 1;
      let YY = PH();
      class QY extends YY {
        constructor(YY) {
          YY && "undefined" !== typeof YY.value && "string" !== typeof YY.value && (YY = {
            ...YY,
            value: String(YY.value)
          }), super(YY), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return jl = QY, QY.default = QY, jl
    }

    function jH() {
      if (wl) return hl;
      wl = 1;
      return hl = {
        nanoid: function() {
          let YY = "",
            QY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; QY--;) YY += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return YY
        },
        customAlphabet: function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let bY = "",
              lY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : QY;
            for (; lY--;) bY += YY[Math.random() * YY.length | 0];
            return bY
          }
        }
      }, hl
    }

    function cH() {
      if (gl) return dl;
      gl = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = Fl, {
        existsSync: bY,
        readFileSync: lY
      } = Fl, {
        dirname: HY,
        join: vY
      } = Fl;
      class qY {
        constructor(YY, QY) {
          if (!1 === QY.map) return;
          this.loadAnnotation(YY), this.inline = this.startWith(this.annotation, "data:");
          let bY = QY.map ? QY.map.prev : void 0,
            lY = this.loadMap(QY.from, bY);
          !this.mapFile && QY.from && (this.mapFile = QY.from), this.mapFile && (this.root = HY(this.mapFile)), lY && (this.text = lY)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new YY(this.text)), this.consumerCache
        }
        decodeInline(YY) {
          if (/^data:application\/json;charset=utf-?8,/.test(YY) || /^data:application\/json,/.test(YY)) return decodeURIComponent(YY.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(YY) || /^data:application\/json;base64,/.test(YY)) return QY = YY.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(QY, "base64").toString() : window.atob(QY);
          var QY;
          let bY = YY.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + bY)
        }
        getAnnotationURL(YY) {
          return YY.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(YY) {
          return "object" === typeof YY && ("string" === typeof YY.mappings || "string" === typeof YY._mappings || Array.isArray(YY.sections))
        }
        loadAnnotation(YY) {
          let QY = YY.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!QY) return;
          let bY = YY.lastIndexOf(QY.pop()),
            lY = YY.indexOf("*/", bY);
          bY > -1 && lY > -1 && (this.annotation = this.getAnnotationURL(YY.substring(bY, lY)))
        }
        loadFile(YY) {
          if (this.root = HY(YY), bY(YY)) return this.mapFile = YY, lY(YY, "utf-8").toString().trim()
        }
        loadMap(bY, lY) {
          if (!1 === lY) return !1;
          if (lY) {
            if ("string" === typeof lY) return lY;
            if ("function" !== typeof lY) {
              if (lY instanceof YY) return QY.fromSourceMap(lY).toString();
              if (lY instanceof QY) return lY.toString();
              if (this.isMap(lY)) return JSON.stringify(lY);
              throw new Error("Unsupported previous source map format: " + lY.toString())
            } {
              let YY = lY(bY);
              if (YY) {
                let QY = this.loadFile(YY);
                if (!QY) throw new Error("Unable to load previous source map: " + YY.toString());
                return QY
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let YY = this.annotation;
              return bY && (YY = vY(HY(bY), YY)), this.loadFile(YY)
            }
          }
        }
        startWith(YY, QY) {
          return !!YY && YY.substr(0, QY.length) === QY
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return dl = qY, qY.default = qY, dl
    }

    function hH() {
      if (il) return zl;
      il = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = Fl, {
        fileURLToPath: bY,
        pathToFileURL: lY
      } = Fl, {
        isAbsolute: HY,
        resolve: vY
      } = Fl, {
        nanoid: qY
      } = jH(), BY = Fl, VY = el(), yY = cH(), pY = Symbol("fromOffsetCache"), ZY = Boolean(YY && QY), fY = Boolean(vY && HY);
      class CY {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === YY || "undefined" === typeof YY || "object" === typeof YY && !YY.toString) throw new Error(`PostCSS received ${YY} instead of CSS string`);
          if (this.css = YY.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, QY.from && (!fY || /^\w+:\/\//.test(QY.from) || HY(QY.from) ? this.file = QY.from : this.file = vY(QY.from)), fY && ZY) {
            let YY = new yY(this.css, QY);
            if (YY.text) {
              this.map = YY;
              let QY = YY.consumer().file;
              !this.file && QY && (this.file = this.mapResolve(QY))
            }
          }
          this.file || (this.id = "<input css " + qY(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(YY, QY, bY) {
          let HY, vY, qY, BY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (QY && "object" === typeof QY) {
            let YY = QY,
              lY = bY;
            if ("number" === typeof YY.offset) {
              let lY = this.fromOffset(YY.offset);
              QY = lY.line, bY = lY.col
            } else QY = YY.line, bY = YY.column;
            if ("number" === typeof lY.offset) {
              let YY = this.fromOffset(lY.offset);
              vY = YY.line, qY = YY.col
            } else vY = lY.line, qY = lY.column
          } else if (!bY) {
            let YY = this.fromOffset(QY);
            QY = YY.line, bY = YY.col
          }
          let yY = this.origin(QY, bY, vY, qY);
          return HY = yY ? new VY(YY, void 0 === yY.endLine ? yY.line : {
            column: yY.column,
            line: yY.line
          }, void 0 === yY.endLine ? yY.column : {
            column: yY.endColumn,
            line: yY.endLine
          }, yY.source, yY.file, BY.plugin) : new VY(YY, void 0 === vY ? QY : {
            column: bY,
            line: QY
          }, void 0 === vY ? bY : {
            column: qY,
            line: vY
          }, this.css, this.file, BY.plugin), HY.input = {
            column: bY,
            endColumn: qY,
            endLine: vY,
            line: QY,
            source: this.css
          }, this.file && (lY && (HY.input.url = lY(this.file).toString()), HY.input.file = this.file), HY
        }
        fromOffset(YY) {
          let QY, bY;
          if (this[pY]) bY = this[pY];
          else {
            let YY = this.css.split("\n");
            bY = new Array(YY.length);
            let QY = 0;
            for (let lY = 0, HY = YY.length; lY < HY; lY++) bY[lY] = QY, QY += YY[lY].length + 1;
            this[pY] = bY
          }
          QY = bY[bY.length - 1];
          let lY = 0;
          if (YY >= QY) lY = bY.length - 1;
          else {
            let QY, HY = bY.length - 2;
            for (; lY < HY;)
              if (QY = lY + (HY - lY >> 1), YY < bY[QY]) HY = QY - 1;
              else {
                if (!(YY >= bY[QY + 1])) {
                  lY = QY;
                  break
                }
                lY = QY + 1
              }
          }
          return {
            col: YY - bY[lY] + 1,
            line: lY + 1
          }
        }
        mapResolve(YY) {
          return /^\w+:\/\//.test(YY) ? YY : vY(this.map.consumer().sourceRoot || this.map.root || ".", YY)
        }
        origin(YY, QY, vY, qY) {
          if (!this.map) return !1;
          let BY, VY, yY = this.map.consumer(),
            pY = yY.originalPositionFor({
              column: QY,
              line: YY
            });
          if (!pY.source) return !1;
          "number" === typeof vY && (BY = yY.originalPositionFor({
            column: qY,
            line: vY
          })), VY = HY(pY.source) ? lY(pY.source) : new URL(pY.source, this.map.consumer().sourceRoot || lY(this.map.mapFile));
          let ZY = {
            column: pY.column,
            endColumn: BY && BY.column,
            endLine: BY && BY.line,
            line: pY.line,
            url: VY.toString()
          };
          if ("file:" === VY.protocol) {
            if (!bY) throw new Error("file: protocol is not available in this PostCSS build");
            ZY.file = bY(VY)
          }
          let fY = yY.sourceContentFor(pY.source);
          return fY && (ZY.source = fY), ZY
        }
        toJSON() {
          let YY = {};
          for (let QY of ["hasBOM", "css", "file", "id"]) null != this[QY] && (YY[QY] = this[QY]);
          return this.map && (YY.map = {
            ...this.map
          }, YY.map.consumerCache && (YY.map.consumerCache = void 0)), YY
        }
        get from() {
          return this.file || this.id
        }
      }
      return zl = CY, CY.default = CY, BY && BY.registerInput && BY.registerInput(CY), zl
    }

    function wH() {
      if (Ol) return ul;
      Ol = 1;
      let {
        SourceMapConsumer: YY,
        SourceMapGenerator: QY
      } = Fl, {
        dirname: bY,
        relative: lY,
        resolve: HY,
        sep: vY
      } = Fl, {
        pathToFileURL: qY
      } = Fl, BY = hH(), VY = Boolean(YY && QY), yY = Boolean(bY && HY && lY && vY);
      return ul = class {
        constructor(YY, QY, bY, lY) {
          this.stringify = YY, this.mapOpts = bY.map || {}, this.root = QY, this.opts = bY, this.css = lY, this.originalCSS = lY, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let YY;
          YY = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let QY = "\n";
          this.css.includes("\r\n") && (QY = "\r\n"), this.css += QY + "/*# sourceMappingURL=" + YY + " */"
        }
        applyPrevMaps() {
          for (let QY of this.previous()) {
            let lY, HY = this.toUrl(this.path(QY.file)),
              vY = QY.root || bY(QY.file);
            !1 === this.mapOpts.sourcesContent ? (lY = new YY(QY.text), lY.sourcesContent && (lY.sourcesContent = null)) : lY = QY.consumer(), this.map.applySourceMap(lY, HY, this.toUrl(this.path(vY)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let YY;
              for (let QY = this.root.nodes.length - 1; QY >= 0; QY--) YY = this.root.nodes[QY], "comment" === YY.type && 0 === YY.text.indexOf("# sourceMappingURL=") && this.root.removeChild(QY)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), yY && VY && this.isMap()) return this.generateMap();
          {
            let YY = "";
            return this.stringify(this.root, (QY => {
              YY += QY
            })), [YY]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let YY = this.previous()[0].consumer();
            YY.file = this.outputFile(), this.map = QY.fromSourceMap(YY, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new QY({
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
          this.css = "", this.map = new QY({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let YY, bY, lY = 1,
            HY = 1,
            vY = "<no source>",
            qY = {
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
          this.stringify(this.root, ((QY, BY, VY) => {
            if (this.css += QY, BY && "end" !== VY && (qY.generated.line = lY, qY.generated.column = HY - 1, BY.source && BY.source.start ? (qY.source = this.sourcePath(BY), qY.original.line = BY.source.start.line, qY.original.column = BY.source.start.column - 1, this.map.addMapping(qY)) : (qY.source = vY, qY.original.line = 1, qY.original.column = 0, this.map.addMapping(qY))), YY = QY.match(/\n/g), YY ? (lY += YY.length, bY = QY.lastIndexOf("\n"), HY = QY.length - bY) : HY += QY.length, BY && "start" !== VY) {
              let YY = BY.parent || {
                raws: {}
              };
              ("decl" === BY.type || "atrule" === BY.type && !BY.nodes) && BY === YY.last && !YY.raws.semicolon || (BY.source && BY.source.end ? (qY.source = this.sourcePath(BY), qY.original.line = BY.source.end.line, qY.original.column = BY.source.end.column - 1, qY.generated.line = lY, qY.generated.column = HY - 2, this.map.addMapping(qY)) : (qY.source = vY, qY.original.line = 1, qY.original.column = 0, qY.generated.line = lY, qY.generated.column = HY - 1, this.map.addMapping(qY)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((YY => YY.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let YY = this.mapOpts.annotation;
          return ("undefined" === typeof YY || !0 === YY) && (!this.previous().length || this.previous().some((YY => YY.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((YY => YY.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(YY) {
          if (this.mapOpts.absolute) return YY;
          if (60 === YY.charCodeAt(0)) return YY;
          if (/^\w+:\/\//.test(YY)) return YY;
          let QY = this.memoizedPaths.get(YY);
          if (QY) return QY;
          let vY = this.opts.to ? bY(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vY = bY(HY(vY, this.mapOpts.annotation)));
          let qY = lY(vY, YY);
          return this.memoizedPaths.set(YY, qY), qY
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((YY => {
              if (YY.source && YY.source.input.map) {
                let QY = YY.source.input.map;
                this.previousMaps.includes(QY) || this.previousMaps.push(QY)
              }
            }));
            else {
              let YY = new BY(this.originalCSS, this.opts);
              YY.map && this.previousMaps.push(YY.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let YY = {};
          if (this.root) this.root.walk((QY => {
            if (QY.source) {
              let bY = QY.source.input.from;
              if (bY && !YY[bY]) {
                YY[bY] = !0;
                let lY = this.usesFileUrls ? this.toFileUrl(bY) : this.toUrl(this.path(bY));
                this.map.setSourceContent(lY, QY.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let YY = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(YY, this.css)
          }
        }
        sourcePath(YY) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(YY.source.input.from) : this.toUrl(this.path(YY.source.input.from))
        }
        toBase64(YY) {
          return Buffer ? Buffer.from(YY).toString("base64") : window.btoa(unescape(encodeURIComponent(YY)))
        }
        toFileUrl(YY) {
          let QY = this.memoizedFileURLs.get(YY);
          if (QY) return QY;
          if (qY) {
            let QY = qY(YY).toString();
            return this.memoizedFileURLs.set(YY, QY), QY
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(YY) {
          let QY = this.memoizedURLs.get(YY);
          if (QY) return QY;
          "\\" === vY && (YY = YY.replace(/\\/g, "/"));
          let bY = encodeURI(YY).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(YY, bY), bY
        }
      }
    }

    function dH() {
      if (tl) return Wl;
      tl = 1;
      let YY = PH();
      class QY extends YY {
        constructor(YY) {
          super(YY), this.type = "comment"
        }
      }
      return Wl = QY, QY.default = QY, Wl
    }

    function gH() {
      if (Ul) return El;
      Ul = 1;
      let YY, QY, bY, lY, {
          isClean: HY,
          my: vY
        } = AH(),
        qY = rH(),
        BY = dH(),
        VY = PH();

      function yY(YY) {
        return YY.map((YY => (YY.nodes && (YY.nodes = yY(YY.nodes)), delete YY.source, YY)))
      }

      function pY(YY) {
        if (YY[HY] = !1, YY.proxyOf.nodes)
          for (let QY of YY.proxyOf.nodes) pY(QY)
      }
      class ZY extends VY {
        append() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          for (let lY of QY) {
            let YY = this.normalize(lY, this.last);
            for (let QY of YY) this.proxyOf.nodes.push(QY)
          }
          return this.markDirty(), this
        }
        cleanRaws(YY) {
          if (super.cleanRaws(YY), this.nodes)
            for (let QY of this.nodes) QY.cleanRaws(YY)
        }
        each(YY) {
          if (!this.proxyOf.nodes) return;
          let QY, bY, lY = this.getIterator();
          for (; this.indexes[lY] < this.proxyOf.nodes.length && (QY = this.indexes[lY], bY = YY(this.proxyOf.nodes[QY], QY), !1 !== bY);) this.indexes[lY] += 1;
          return delete this.indexes[lY], bY
        }
        every(YY) {
          return this.nodes.every(YY)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let YY = this.lastEach;
          return this.indexes[YY] = 0, YY
        }
        getProxyProcessor() {
          return {
            get: (YY, QY) => "proxyOf" === QY ? YY : YY[QY] ? "each" === QY || "string" === typeof QY && QY.startsWith("walk") ? function() {
              for (var bY = arguments.length, lY = new Array(bY), HY = 0; HY < bY; HY++) lY[HY] = arguments[HY];
              return YY[QY](...lY.map((YY => "function" === typeof YY ? (QY, bY) => YY(QY.toProxy(), bY) : YY)))
            } : "every" === QY || "some" === QY ? bY => YY[QY]((function(YY) {
              for (var QY = arguments.length, lY = new Array(QY > 1 ? QY - 1 : 0), HY = 1; HY < QY; HY++) lY[HY - 1] = arguments[HY];
              return bY(YY.toProxy(), ...lY)
            })) : "root" === QY ? () => YY.root().toProxy() : "nodes" === QY ? YY.nodes.map((YY => YY.toProxy())) : "first" === QY || "last" === QY ? YY[QY].toProxy() : YY[QY] : YY[QY],
            set: (YY, QY, bY) => (YY[QY] === bY || (YY[QY] = bY, "name" !== QY && "params" !== QY && "selector" !== QY || YY.markDirty()), !0)
          }
        }
        index(YY) {
          return "number" === typeof YY ? YY : (YY.proxyOf && (YY = YY.proxyOf), this.proxyOf.nodes.indexOf(YY))
        }
        insertAfter(YY, QY) {
          let bY, lY = this.index(YY),
            HY = this.normalize(QY, this.proxyOf.nodes[lY]).reverse();
          lY = this.index(YY);
          for (let vY of HY) this.proxyOf.nodes.splice(lY + 1, 0, vY);
          for (let vY in this.indexes) bY = this.indexes[vY], lY < bY && (this.indexes[vY] = bY + HY.length);
          return this.markDirty(), this
        }
        insertBefore(YY, QY) {
          let bY, lY = this.index(YY),
            HY = 0 === lY && "prepend",
            vY = this.normalize(QY, this.proxyOf.nodes[lY], HY).reverse();
          lY = this.index(YY);
          for (let qY of vY) this.proxyOf.nodes.splice(lY, 0, qY);
          for (let qY in this.indexes) bY = this.indexes[qY], lY <= bY && (this.indexes[qY] = bY + vY.length);
          return this.markDirty(), this
        }
        normalize(lY, VY) {
          if ("string" === typeof lY) lY = yY(YY(lY).nodes);
          else if ("undefined" === typeof lY) lY = [];
          else if (Array.isArray(lY)) {
            lY = lY.slice(0);
            for (let YY of lY) YY.parent && YY.parent.removeChild(YY, "ignore")
          } else if ("root" === lY.type && "document" !== this.type) {
            lY = lY.nodes.slice(0);
            for (let YY of lY) YY.parent && YY.parent.removeChild(YY, "ignore")
          } else if (lY.type) lY = [lY];
          else if (lY.prop) {
            if ("undefined" === typeof lY.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof lY.value && (lY.value = String(lY.value)), lY = [new qY(lY)]
          } else if (lY.selector) lY = [new QY(lY)];
          else if (lY.name) lY = [new bY(lY)];
          else {
            if (!lY.text) throw new Error("Unknown node type in node creation");
            lY = [new BY(lY)]
          }
          return lY.map((YY => (YY[vY] || ZY.rebuild(YY), (YY = YY.proxyOf).parent && YY.parent.removeChild(YY), YY[HY] && pY(YY), "undefined" === typeof YY.raws.before && VY && "undefined" !== typeof VY.raws.before && (YY.raws.before = VY.raws.before.replace(/\S/g, "")), YY.parent = this.proxyOf, YY)))
        }
        prepend() {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          QY = QY.reverse();
          for (let lY of QY) {
            let YY = this.normalize(lY, this.first, "prepend").reverse();
            for (let QY of YY) this.proxyOf.nodes.unshift(QY);
            for (let QY in this.indexes) this.indexes[QY] = this.indexes[QY] + YY.length
          }
          return this.markDirty(), this
        }
        push(YY) {
          return YY.parent = this, this.proxyOf.nodes.push(YY), this
        }
        removeAll() {
          for (let YY of this.proxyOf.nodes) YY.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(YY) {
          let QY;
          YY = this.index(YY), this.proxyOf.nodes[YY].parent = void 0, this.proxyOf.nodes.splice(YY, 1);
          for (let bY in this.indexes) QY = this.indexes[bY], QY >= YY && (this.indexes[bY] = QY - 1);
          return this.markDirty(), this
        }
        replaceValues(YY, QY, bY) {
          return bY || (bY = QY, QY = {}), this.walkDecls((lY => {
            QY.props && !QY.props.includes(lY.prop) || QY.fast && !lY.value.includes(QY.fast) || (lY.value = lY.value.replace(YY, bY))
          })), this.markDirty(), this
        }
        some(YY) {
          return this.nodes.some(YY)
        }
        walk(YY) {
          return this.each(((QY, bY) => {
            let lY;
            try {
              lY = YY(QY, bY)
            } catch (HY) {
              throw QY.addToError(HY)
            }
            return !1 !== lY && QY.walk && (lY = QY.walk(YY)), lY
          }))
        }
        walkAtRules(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("atrule" === bY.type && YY.test(bY.name)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("atrule" === bY.type && bY.name === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("atrule" === YY.type) return QY(YY, bY)
          })))
        }
        walkComments(YY) {
          return this.walk(((QY, bY) => {
            if ("comment" === QY.type) return YY(QY, bY)
          }))
        }
        walkDecls(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("decl" === bY.type && YY.test(bY.prop)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("decl" === bY.type && bY.prop === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("decl" === YY.type) return QY(YY, bY)
          })))
        }
        walkRules(YY, QY) {
          return QY ? YY instanceof RegExp ? this.walk(((bY, lY) => {
            if ("rule" === bY.type && YY.test(bY.selector)) return QY(bY, lY)
          })) : this.walk(((bY, lY) => {
            if ("rule" === bY.type && bY.selector === YY) return QY(bY, lY)
          })) : (QY = YY, this.walk(((YY, bY) => {
            if ("rule" === YY.type) return QY(YY, bY)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ZY.registerParse = QY => {
        YY = QY
      }, ZY.registerRule = YY => {
        QY = YY
      }, ZY.registerAtRule = YY => {
        bY = YY
      }, ZY.registerRoot = YY => {
        lY = YY
      }, El = ZY, ZY.default = ZY, ZY.rebuild = YY => {
        "atrule" === YY.type ? Object.setPrototypeOf(YY, bY.prototype) : "rule" === YY.type ? Object.setPrototypeOf(YY, QY.prototype) : "decl" === YY.type ? Object.setPrototypeOf(YY, qY.prototype) : "comment" === YY.type ? Object.setPrototypeOf(YY, BY.prototype) : "root" === YY.type && Object.setPrototypeOf(YY, lY.prototype), YY[vY] = !0, YY.nodes && YY.nodes.forEach((YY => {
          ZY.rebuild(YY)
        }))
      }, El
    }

    function zH() {
      if (Il) return Nl;
      Il = 1;
      let YY, QY, bY = gH();
      class lY extends bY {
        constructor(YY) {
          super({
            type: "document",
            ...YY
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new YY(new QY, this, bY).stringify()
        }
      }
      return lY.registerLazyResult = QY => {
        YY = QY
      }, lY.registerProcessor = YY => {
        QY = YY
      }, Nl = lY, lY.default = lY, Nl
    }

    function iH() {
      if (nl) return sl;
      nl = 1;
      let YY = {};
      return sl = function(QY) {
        YY[QY] || (YY[QY] = !0, "undefined" !== typeof console && console.warn && console.warn(QY))
      }
    }

    function uH() {
      if (al) return Ml;
      al = 1;
      class YY {
        constructor(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = YY, QY.node && QY.node.source) {
            let YY = QY.node.rangeBy(QY);
            this.line = YY.start.line, this.column = YY.start.column, this.endLine = YY.end.line, this.endColumn = YY.end.column
          }
          for (let bY in QY) this[bY] = QY[bY]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return Ml = YY, YY.default = YY, Ml
    }

    function OH() {
      if (Tl) return Xl;
      Tl = 1;
      let YY = uH();
      class QY {
        constructor(YY, QY, bY) {
          this.processor = YY, this.messages = [], this.root = QY, this.opts = bY, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(QY) {
          let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          bY.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (bY.plugin = this.lastPlugin.postcssPlugin);
          let lY = new YY(QY, bY);
          return this.messages.push(lY), lY
        }
        warnings() {
          return this.messages.filter((YY => "warning" === YY.type))
        }
        get content() {
          return this.css
        }
      }
      return Xl = QY, QY.default = QY, Xl
    }

    function WH() {
      if (kl) return Jl;
      kl = 1;
      let YY = gH();
      class QY extends YY {
        constructor(YY) {
          super(YY), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Jl = QY, QY.default = QY, YY.registerAtRule(QY), Jl
    }

    function tH() {
      if (QH) return YH;
      QH = 1;
      let YY, QY, bY = gH();
      class lY extends bY {
        constructor(YY) {
          super(YY), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(YY, QY, bY) {
          let lY = super.normalize(YY);
          if (QY)
            if ("prepend" === bY) this.nodes.length > 1 ? QY.raws.before = this.nodes[1].raws.before : delete QY.raws.before;
            else if (this.first !== QY)
            for (let HY of lY) HY.raws.before = QY.raws.before;
          return lY
        }
        removeChild(YY, QY) {
          let bY = this.index(YY);
          return !QY && 0 === bY && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[bY].raws.before), super.removeChild(YY)
        }
        toResult() {
          let bY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new YY(new QY, this, bY).stringify()
        }
      }
      return lY.registerLazyResult = QY => {
        YY = QY
      }, lY.registerProcessor = YY => {
        QY = YY
      }, YH = lY, lY.default = lY, bY.registerRoot(lY), YH
    }

    function EH() {
      if (lH) return bH;
      lH = 1;
      let YY = {
        comma: QY => YY.split(QY, [","], !0),
        space: QY => YY.split(QY, [" ", "\n", "\t"]),
        split(YY, QY, bY) {
          let lY = [],
            HY = "",
            vY = !1,
            qY = 0,
            BY = !1,
            VY = "",
            yY = !1;
          for (let pY of YY) yY ? yY = !1 : "\\" === pY ? yY = !0 : BY ? pY === VY && (BY = !1) : '"' === pY || "'" === pY ? (BY = !0, VY = pY) : "(" === pY ? qY += 1 : ")" === pY ? qY > 0 && (qY -= 1) : 0 === qY && QY.includes(pY) && (vY = !0), vY ? ("" !== HY && lY.push(HY.trim()), HY = "", vY = !1) : HY += pY;
          return (bY || "" !== HY) && lY.push(HY.trim()), lY
        }
      };
      return bH = YY, YY.default = YY, bH
    }

    function UH() {
      if (vH) return HH;
      vH = 1;
      let YY = gH(),
        QY = EH();
      class bY extends YY {
        constructor(YY) {
          super(YY), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return QY.comma(this.selector)
        }
        set selectors(YY) {
          let QY = this.selector ? this.selector.match(/,\s*/) : null,
            bY = QY ? QY[0] : "," + this.raw("between", "beforeOpen");
          this.selector = YY.join(bY)
        }
      }
      return HH = bY, bY.default = bY, YY.registerRule(bY), HH
    }

    function NH() {
      if (BH) return qH;
      BH = 1;
      let YY = rH(),
        QY = function() {
          if (Sl) return Rl;
          Sl = 1;
          const YY = "'".charCodeAt(0),
            QY = '"'.charCodeAt(0),
            bY = "\\".charCodeAt(0),
            lY = "/".charCodeAt(0),
            HY = "\n".charCodeAt(0),
            vY = " ".charCodeAt(0),
            qY = "\f".charCodeAt(0),
            BY = "\t".charCodeAt(0),
            VY = "\r".charCodeAt(0),
            yY = "[".charCodeAt(0),
            pY = "]".charCodeAt(0),
            ZY = "(".charCodeAt(0),
            fY = ")".charCodeAt(0),
            CY = "{".charCodeAt(0),
            oY = "}".charCodeAt(0),
            FY = ";".charCodeAt(0),
            xY = "*".charCodeAt(0),
            KY = ":".charCodeAt(0),
            eY = "@".charCodeAt(0),
            DY = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            GY = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            AY = /.[\r\n"'(/\\]/,
            LY = /[\da-f]/i;
          return Rl = function(mY) {
            let PY, rY, jY, cY, hY, wY, dY, gY, zY, iY, uY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              OY = mY.css.valueOf(),
              WY = uY.ignoreErrors,
              tY = OY.length,
              EY = 0,
              UY = [],
              NY = [];

            function IY(YY) {
              throw mY.error("Unclosed " + YY, EY)
            }
            return {
              back: function(YY) {
                NY.push(YY)
              },
              endOfFile: function() {
                return 0 === NY.length && EY >= tY
              },
              nextToken: function(mY) {
                if (NY.length) return NY.pop();
                if (EY >= tY) return;
                let uY = !!mY && mY.ignoreUnclosed;
                switch (PY = OY.charCodeAt(EY), PY) {
                  case HY:
                  case vY:
                  case BY:
                  case VY:
                  case qY:
                    rY = EY;
                    do {
                      rY += 1, PY = OY.charCodeAt(rY)
                    } while (PY === vY || PY === HY || PY === BY || PY === VY || PY === qY);
                    iY = ["space", OY.slice(EY, rY)], EY = rY - 1;
                    break;
                  case yY:
                  case pY:
                  case CY:
                  case oY:
                  case KY:
                  case FY:
                  case fY: {
                    let YY = String.fromCharCode(PY);
                    iY = [YY, YY, EY];
                    break
                  }
                  case ZY:
                    if (gY = UY.length ? UY.pop()[1] : "", zY = OY.charCodeAt(EY + 1), "url" === gY && zY !== YY && zY !== QY && zY !== vY && zY !== HY && zY !== BY && zY !== qY && zY !== VY) {
                      rY = EY;
                      do {
                        if (wY = !1, rY = OY.indexOf(")", rY + 1), -1 === rY) {
                          if (WY || uY) {
                            rY = EY;
                            break
                          }
                          IY("bracket")
                        }
                        for (dY = rY; OY.charCodeAt(dY - 1) === bY;) dY -= 1, wY = !wY
                      } while (wY);
                      iY = ["brackets", OY.slice(EY, rY + 1), EY, rY], EY = rY
                    } else rY = OY.indexOf(")", EY + 1), cY = OY.slice(EY, rY + 1), -1 === rY || AY.test(cY) ? iY = ["(", "(", EY] : (iY = ["brackets", cY, EY, rY], EY = rY);
                    break;
                  case YY:
                  case QY:
                    jY = PY === YY ? "'" : '"', rY = EY;
                    do {
                      if (wY = !1, rY = OY.indexOf(jY, rY + 1), -1 === rY) {
                        if (WY || uY) {
                          rY = EY + 1;
                          break
                        }
                        IY("string")
                      }
                      for (dY = rY; OY.charCodeAt(dY - 1) === bY;) dY -= 1, wY = !wY
                    } while (wY);
                    iY = ["string", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  case eY:
                    DY.lastIndex = EY + 1, DY.test(OY), rY = 0 === DY.lastIndex ? OY.length - 1 : DY.lastIndex - 2, iY = ["at-word", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  case bY:
                    for (rY = EY, hY = !0; OY.charCodeAt(rY + 1) === bY;) rY += 1, hY = !hY;
                    if (PY = OY.charCodeAt(rY + 1), hY && PY !== lY && PY !== vY && PY !== HY && PY !== BY && PY !== VY && PY !== qY && (rY += 1, LY.test(OY.charAt(rY)))) {
                      for (; LY.test(OY.charAt(rY + 1));) rY += 1;
                      OY.charCodeAt(rY + 1) === vY && (rY += 1)
                    }
                    iY = ["word", OY.slice(EY, rY + 1), EY, rY], EY = rY;
                    break;
                  default:
                    PY === lY && OY.charCodeAt(EY + 1) === xY ? (rY = OY.indexOf("*/", EY + 2) + 1, 0 === rY && (WY || uY ? rY = OY.length : IY("comment")), iY = ["comment", OY.slice(EY, rY + 1), EY, rY], EY = rY) : (GY.lastIndex = EY + 1, GY.test(OY), rY = 0 === GY.lastIndex ? OY.length - 1 : GY.lastIndex - 2, iY = ["word", OY.slice(EY, rY + 1), EY, rY], UY.push(iY), EY = rY)
                }
                return EY++, iY
              },
              position: function() {
                return EY
              }
            }
          }, Rl
        }(),
        bY = dH(),
        lY = WH(),
        HY = tH(),
        vY = UH();
      const qY = {
        empty: !0,
        space: !0
      };
      return qH = class {
        constructor(YY) {
          this.input = YY, this.root = new HY, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: YY,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(YY) {
          let QY, bY, HY, vY = new lY;
          vY.name = YY[1].slice(1), "" === vY.name && this.unnamedAtrule(vY, YY), this.init(vY, YY[2]);
          let qY = !1,
            BY = !1,
            VY = [],
            yY = [];
          for (; !this.tokenizer.endOfFile();) {
            if (QY = (YY = this.tokenizer.nextToken())[0], "(" === QY || "[" === QY ? yY.push("(" === QY ? ")" : "]") : "{" === QY && yY.length > 0 ? yY.push("}") : QY === yY[yY.length - 1] && yY.pop(), 0 === yY.length) {
              if (";" === QY) {
                vY.source.end = this.PD(YY[2]), vY.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === QY) {
                BY = !0;
                break
              }
              if ("}" === QY) {
                if (VY.length > 0) {
                  for (HY = VY.length - 1, bY = VY[HY]; bY && "space" === bY[0];) bY = VY[--HY];
                  bY && (vY.source.end = this.PD(bY[3] || bY[2]), vY.source.end.offset++)
                }
                this.end(YY);
                break
              }
              VY.push(YY)
            } else VY.push(YY);
            if (this.tokenizer.endOfFile()) {
              qY = !0;
              break
            }
          }
          vY.raws.between = this.spacesAndCommentsFromEnd(VY), VY.length ? (vY.raws.afterName = this.spacesAndCommentsFromStart(VY), this.raw(vY, "params", VY), qY && (YY = VY[VY.length - 1], vY.source.end = this.PD(YY[3] || YY[2]), vY.source.end.offset++, this.spaces = vY.raws.between, vY.raws.between = "")) : (vY.raws.afterName = "", vY.params = ""), BY && (vY.nodes = [], this.current = vY)
        }
        checkMissedSemicolon(YY) {
          let QY = this.colon(YY);
          if (!1 === QY) return;
          let bY, lY = 0;
          for (let HY = QY - 1; HY >= 0 && (bY = YY[HY], "space" === bY[0] || (lY += 1, 2 !== lY)); HY--);
          throw this.input.error("Missed semicolon", "word" === bY[0] ? bY[3] + 1 : bY[2])
        }
        colon(YY) {
          let QY, bY, lY, HY = 0;
          for (let [vY, qY] of YY.entries()) {
            if (QY = qY, bY = QY[0], "(" === bY && (HY += 1), ")" === bY && (HY -= 1), 0 === HY && ":" === bY) {
              if (lY) {
                if ("word" === lY[0] && "progid" === lY[1]) continue;
                return vY
              }
              this.doubleColon(QY)
            }
            lY = QY
          }
          return !1
        }
        comment(YY) {
          let QY = new bY;
          this.init(QY, YY[2]), QY.source.end = this.PD(YY[3] || YY[2]), QY.source.end.offset++;
          let lY = YY[1].slice(2, -2);
          if (/^\s*$/.test(lY)) QY.text = "", QY.raws.left = lY, QY.raws.right = "";
          else {
            let YY = lY.match(/^(\s*)([^]*\S)(\s*)$/);
            QY.text = YY[2], QY.raws.left = YY[1], QY.raws.right = YY[3]
          }
        }
        createTokenizer() {
          this.tokenizer = QY(this.input)
        }
        decl(QY, bY) {
          let lY = new YY;
          this.init(lY, QY[0][2]);
          let HY, vY = QY[QY.length - 1];
          for (";" === vY[0] && (this.semicolon = !0, QY.pop()), lY.source.end = this.PD(vY[3] || vY[2] || function(YY) {
              for (let QY = YY.length - 1; QY >= 0; QY--) {
                let bY = YY[QY],
                  lY = bY[3] || bY[2];
                if (lY) return lY
              }
            }(QY)), lY.source.end.offset++;
            "word" !== QY[0][0];) 1 === QY.length && this.unknownWord(QY), lY.raws.before += QY.shift()[1];
          for (lY.source.start = this.PD(QY[0][2]), lY.prop = ""; QY.length;) {
            let YY = QY[0][0];
            if (":" === YY || "space" === YY || "comment" === YY) break;
            lY.prop += QY.shift()[1]
          }
          for (lY.raws.between = ""; QY.length;) {
            if (HY = QY.shift(), ":" === HY[0]) {
              lY.raws.between += HY[1];
              break
            }
            "word" === HY[0] && /\w/.test(HY[1]) && this.unknownWord([HY]), lY.raws.between += HY[1]
          }
          "_" !== lY.prop[0] && "*" !== lY.prop[0] || (lY.raws.before += lY.prop[0], lY.prop = lY.prop.slice(1));
          let qY, BY = [];
          for (; QY.length && (qY = QY[0][0], "space" === qY || "comment" === qY);) BY.push(QY.shift());
          this.precheckMissedSemicolon(QY);
          for (let YY = QY.length - 1; YY >= 0; YY--) {
            if (HY = QY[YY], "!important" === HY[1].toLowerCase()) {
              lY.important = !0;
              let bY = this.stringFrom(QY, YY);
              bY = this.spacesFromEnd(QY) + bY, " !important" !== bY && (lY.raws.important = bY);
              break
            }
            if ("important" === HY[1].toLowerCase()) {
              let bY = QY.slice(0),
                HY = "";
              for (let QY = YY; QY > 0; QY--) {
                let YY = bY[QY][0];
                if (0 === HY.trim().indexOf("!") && "space" !== YY) break;
                HY = bY.pop()[1] + HY
              }
              0 === HY.trim().indexOf("!") && (lY.important = !0, lY.raws.important = HY, QY = bY)
            }
            if ("space" !== HY[0] && "comment" !== HY[0]) break
          }
          QY.some((YY => "space" !== YY[0] && "comment" !== YY[0])) && (lY.raws.between += BY.map((YY => YY[1])).join(""), BY = []), this.raw(lY, "value", BY.concat(QY), bY), lY.value.includes(":") && !bY && this.checkMissedSemicolon(QY)
        }
        doubleColon(YY) {
          throw this.input.error("Double colon", {
            offset: YY[2]
          }, {
            offset: YY[2] + YY[1].length
          })
        }
        emptyRule(YY) {
          let QY = new vY;
          this.init(QY, YY[2]), QY.selector = "", QY.raws.between = "", this.current = QY
        }
        end(YY) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.PD(YY[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(YY)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.PD(this.tokenizer.position())
        }
        freeSemicolon(YY) {
          if (this.spaces += YY[1], this.current.nodes) {
            let YY = this.current.nodes[this.current.nodes.length - 1];
            YY && "rule" === YY.type && !YY.raws.ownSemicolon && (YY.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        PD(YY) {
          let QY = this.input.fromOffset(YY);
          return {
            column: QY.col,
            line: QY.line,
            offset: YY
          }
        }
        init(YY, QY) {
          this.current.push(YY), YY.source = {
            input: this.input,
            start: this.PD(QY)
          }, YY.raws.before = this.spaces, this.spaces = "", "comment" !== YY.type && (this.semicolon = !1)
        }
        other(YY) {
          let QY = !1,
            bY = null,
            lY = !1,
            HY = null,
            vY = [],
            qY = YY[1].startsWith("--"),
            BY = [],
            VY = YY;
          for (; VY;) {
            if (bY = VY[0], BY.push(VY), "(" === bY || "[" === bY) HY || (HY = VY), vY.push("(" === bY ? ")" : "]");
            else if (qY && lY && "{" === bY) HY || (HY = VY), vY.push("}");
            else if (0 === vY.length) {
              if (";" === bY) {
                if (lY) return void this.decl(BY, qY);
                break
              }
              if ("{" === bY) return void this.rule(BY);
              if ("}" === bY) {
                this.tokenizer.back(BY.pop()), QY = !0;
                break
              }
              ":" === bY && (lY = !0)
            } else bY === vY[vY.length - 1] && (vY.pop(), 0 === vY.length && (HY = null));
            VY = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (QY = !0), vY.length > 0 && this.unclosedBracket(HY), QY && lY) {
            if (!qY)
              for (; BY.length && (VY = BY[BY.length - 1][0], "space" === VY || "comment" === VY);) this.tokenizer.back(BY.pop());
            this.decl(BY, qY)
          } else this.unknownWord(BY)
        }
        parse() {
          let YY;
          for (; !this.tokenizer.endOfFile();) switch (YY = this.tokenizer.nextToken(), YY[0]) {
            case "space":
              this.spaces += YY[1];
              break;
            case ";":
              this.freeSemicolon(YY);
              break;
            case "}":
              this.end(YY);
              break;
            case "comment":
              this.comment(YY);
              break;
            case "at-word":
              this.atrule(YY);
              break;
            case "{":
              this.emptyRule(YY);
              break;
            default:
              this.other(YY)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(YY, QY, bY, lY) {
          let HY, vY, BY, VY, yY = bY.length,
            pY = "",
            ZY = !0;
          for (let fY = 0; fY < yY; fY += 1) HY = bY[fY], vY = HY[0], "space" !== vY || fY !== yY - 1 || lY ? "comment" === vY ? (VY = bY[fY - 1] ? bY[fY - 1][0] : "empty", BY = bY[fY + 1] ? bY[fY + 1][0] : "empty", qY[VY] || qY[BY] || "," === pY.slice(-1) ? ZY = !1 : pY += HY[1]) : pY += HY[1] : ZY = !1;
          if (!ZY) {
            let lY = bY.reduce(((YY, QY) => YY + QY[1]), "");
            YY.raws[QY] = {
              raw: lY,
              value: pY
            }
          }
          YY[QY] = pY
        }
        rule(YY) {
          YY.pop();
          let QY = new vY;
          this.init(QY, YY[0][2]), QY.raws.between = this.spacesAndCommentsFromEnd(YY), this.raw(QY, "selector", YY), this.current = QY
        }
        spacesAndCommentsFromEnd(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[YY.length - 1][0], "space" === QY || "comment" === QY);) bY = YY.pop()[1] + bY;
          return bY
        }
        spacesAndCommentsFromStart(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[0][0], "space" === QY || "comment" === QY);) bY += YY.shift()[1];
          return bY
        }
        spacesFromEnd(YY) {
          let QY, bY = "";
          for (; YY.length && (QY = YY[YY.length - 1][0], "space" === QY);) bY = YY.pop()[1] + bY;
          return bY
        }
        stringFrom(YY, QY) {
          let bY = "";
          for (let lY = QY; lY < YY.length; lY++) bY += YY[lY][1];
          return YY.splice(QY, YY.length - QY), bY
        }
        unclosedBlock() {
          let YY = this.current.source.start;
          throw this.input.error("Unclosed block", YY.line, YY.column)
        }
        unclosedBracket(YY) {
          throw this.input.error("Unclosed bracket", {
            offset: YY[2]
          }, {
            offset: YY[2] + 1
          })
        }
        unexpectedClose(YY) {
          throw this.input.error("Unexpected }", {
            offset: YY[2]
          }, {
            offset: YY[2] + 1
          })
        }
        unknownWord(YY) {
          throw this.input.error("Unknown word", {
            offset: YY[0][2]
          }, {
            offset: YY[0][2] + YY[0][1].length
          })
        }
        unnamedAtrule(YY, QY) {
          throw this.input.error("At-rule without name", {
            offset: QY[2]
          }, {
            offset: QY[2] + QY[1].length
          })
        }
      }
    }

    function IH() {
      if (yH) return VH;
      yH = 1;
      let YY = gH(),
        QY = NH(),
        bY = hH();

      function lY(YY, lY) {
        let HY = new bY(YY, lY),
          vY = new QY(HY);
        try {
          vY.parse()
        } catch (qY) {
          throw qY
        }
        return vY.root
      }
      return VH = lY, lY.default = lY, YY.registerParse(lY), VH
    }

    function sH() {
      if (ZH) return pH;
      ZH = 1;
      let {
        isClean: YY,
        my: QY
      } = AH(), bY = wH(), lY = mH(), HY = gH(), vY = zH(), qY = (iH(), OH()), BY = IH(), VY = tH();
      const yY = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        pY = {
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
        ZY = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function fY(YY) {
        return "object" === typeof YY && "function" === typeof YY.then
      }

      function CY(YY) {
        let QY = !1,
          bY = yY[YY.type];
        return "decl" === YY.type ? QY = YY.prop.toLowerCase() : "atrule" === YY.type && (QY = YY.name.toLowerCase()), QY && YY.append ? [bY, bY + "-" + QY, 0, bY + "Exit", bY + "Exit-" + QY] : QY ? [bY, bY + "-" + QY, bY + "Exit", bY + "Exit-" + QY] : YY.append ? [bY, 0, bY + "Exit"] : [bY, bY + "Exit"]
      }

      function oY(YY) {
        let QY;
        return QY = "document" === YY.type ? ["Document", 0, "DocumentExit"] : "root" === YY.type ? ["Root", 0, "RootExit"] : CY(YY), {
          eventIndex: 0,
          events: QY,
          iterator: 0,
          node: YY,
          visitorIndex: 0,
          visitors: []
        }
      }

      function FY(QY) {
        return QY[YY] = !1, QY.nodes && QY.nodes.forEach((YY => FY(YY))), QY
      }
      let xY = {};
      class KY {
        constructor(YY, bY, lY) {
          let vY;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof bY || null === bY || "root" !== bY.type && "document" !== bY.type)
            if (bY instanceof KY || bY instanceof qY) vY = FY(bY.root), bY.map && ("undefined" === typeof lY.map && (lY.map = {}), lY.map.inline || (lY.map.inline = !1), lY.map.prev = bY.map);
            else {
              let YY = BY;
              lY.syntax && (YY = lY.syntax.parse), lY.parser && (YY = lY.parser), YY.parse && (YY = YY.parse);
              try {
                vY = YY(bY, lY)
              } catch (VY) {
                this.processed = !0, this.error = VY
              }
              vY && !vY[QY] && HY.rebuild(vY)
            }
          else vY = FY(bY);
          this.result = new qY(YY, vY, lY), this.helpers = {
            ...xY,
            postcss: xY,
            result: this.result
          }, this.plugins = this.processor.plugins.map((YY => "object" === typeof YY && YY.prepare ? {
            ...YY,
            ...YY.prepare(this.result)
          } : YY))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (YY) {
          return this.async().catch(YY)
        } finally(YY) {
          return this.async().then(YY, YY)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(YY, QY) {
          let bY = this.result.lastPlugin;
          try {
            QY && QY.addToError(YY), this.error = YY, "CssSyntaxError" !== YY.name || YY.plugin ? bY.postcssVersion : (YY.plugin = bY.postcssPlugin, YY.setMessage())
          } catch (lY) {
            console && console.error && console.error(lY)
          }
          return YY
        }
        prepareVisitors() {
          this.listeners = {};
          let YY = (YY, QY, bY) => {
            this.listeners[QY] || (this.listeners[QY] = []), this.listeners[QY].push([YY, bY])
          };
          for (let QY of this.plugins)
            if ("object" === typeof QY)
              for (let bY in QY) {
                if (!pY[bY] && /^[A-Z]/.test(bY)) throw new Error(`Unknown event ${bY} in ${QY.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ZY[bY])
                  if ("object" === typeof QY[bY])
                    for (let lY in QY[bY]) YY(QY, "*" === lY ? bY : bY + "-" + lY.toLowerCase(), QY[bY][lY]);
                  else "function" === typeof QY[bY] && YY(QY, bY, QY[bY])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let YY = 0; YY < this.plugins.length; YY++) {
            let bY = this.plugins[YY],
              lY = this.runOnRoot(bY);
            if (fY(lY)) try {
              await lY
            } catch (QY) {
              throw this.handleError(QY)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let QY = this.result.root;
            for (; !QY[YY];) {
              QY[YY] = !0;
              let lY = [oY(QY)];
              for (; lY.length > 0;) {
                let YY = this.visitTick(lY);
                if (fY(YY)) try {
                  await YY
                } catch (bY) {
                  let YY = lY[lY.length - 1].node;
                  throw this.handleError(bY, YY)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [YY, lY] of this.listeners.OnceExit) {
                this.result.lastPlugin = YY;
                try {
                  if ("document" === QY.type) {
                    let YY = QY.nodes.map((YY => lY(YY, this.helpers)));
                    await Promise.all(YY)
                  } else await lY(QY, this.helpers)
                } catch (bY) {
                  throw this.handleError(bY)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(YY) {
          this.result.lastPlugin = YY;
          try {
            if ("object" === typeof YY && YY.Once) {
              if ("document" === this.result.root.type) {
                let QY = this.result.root.nodes.map((QY => YY.Once(QY, this.helpers)));
                return fY(QY[0]) ? Promise.all(QY) : QY
              }
              return YY.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof YY) return YY(this.result.root, this.result)
          } catch (QY) {
            throw this.handleError(QY)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let YY = this.result.opts,
            QY = lY;
          YY.syntax && (QY = YY.syntax.stringify), YY.stringifier && (QY = YY.stringifier), QY.stringify && (QY = QY.stringify);
          let HY = new bY(QY, this.result.root, this.result.opts).generate();
          return this.result.css = HY[0], this.result.map = HY[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let YY of this.plugins) {
            if (fY(this.runOnRoot(YY))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let QY = this.result.root;
            for (; !QY[YY];) QY[YY] = !0, this.walkSync(QY);
            if (this.listeners.OnceExit)
              if ("document" === QY.type)
                for (let YY of QY.nodes) this.visitSync(this.listeners.OnceExit, YY);
              else this.visitSync(this.listeners.OnceExit, QY)
          }
          return this.result
        }
        then(YY, QY) {
          return this.async().then(YY, QY)
        }
        toString() {
          return this.css
        }
        visitSync(YY, QY) {
          for (let [lY, HY] of YY) {
            let YY;
            this.result.lastPlugin = lY;
            try {
              YY = HY(QY, this.helpers)
            } catch (bY) {
              throw this.handleError(bY, QY.proxyOf)
            }
            if ("root" !== QY.type && "document" !== QY.type && !QY.parent) return !0;
            if (fY(YY)) throw this.getAsyncError()
          }
        }
        visitTick(QY) {
          let bY = QY[QY.length - 1],
            {
              node: lY,
              visitors: HY
            } = bY;
          if ("root" !== lY.type && "document" !== lY.type && !lY.parent) return void QY.pop();
          if (HY.length > 0 && bY.visitorIndex < HY.length) {
            let [YY, QY] = HY[bY.visitorIndex];
            bY.visitorIndex += 1, bY.visitorIndex === HY.length && (bY.visitors = [], bY.visitorIndex = 0), this.result.lastPlugin = YY;
            try {
              return QY(lY.toProxy(), this.helpers)
            } catch (qY) {
              throw this.handleError(qY, lY)
            }
          }
          if (0 !== bY.iterator) {
            let HY, vY = bY.iterator;
            for (; HY = lY.nodes[lY.indexes[vY]];)
              if (lY.indexes[vY] += 1, !HY[YY]) return HY[YY] = !0, void QY.push(oY(HY));
            bY.iterator = 0, delete lY.indexes[vY]
          }
          let vY = bY.events;
          for (; bY.eventIndex < vY.length;) {
            let QY = vY[bY.eventIndex];
            if (bY.eventIndex += 1, 0 === QY) return void(lY.nodes && lY.nodes.length && (lY[YY] = !0, bY.iterator = lY.getIterator()));
            if (this.listeners[QY]) return void(bY.visitors = this.listeners[QY])
          }
          QY.pop()
        }
        walkSync(QY) {
          QY[YY] = !0;
          let bY = CY(QY);
          for (let lY of bY)
            if (0 === lY) QY.nodes && QY.each((QY => {
              QY[YY] || this.walkSync(QY)
            }));
            else {
              let YY = this.listeners[lY];
              if (YY && this.visitSync(YY, QY.toProxy())) return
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
      return KY.registerPostcss = YY => {
        xY = YY
      }, pH = KY, KY.default = KY, VY.registerLazyResult(KY), vY.registerLazyResult(KY), pH
    }

    function nH() {
      if (FH) return oH;
      FH = 1;
      let YY = function() {
          if (CH) return fH;
          CH = 1;
          let YY = wH(),
            QY = mH(),
            bY = (iH(), IH());
          const lY = OH();
          class HY {
            constructor(bY, HY, vY) {
              let qY;
              HY = HY.toString(), this.stringified = !1, this._processor = bY, this._css = HY, this._opts = vY, this._map = void 0;
              let BY = QY;
              this.result = new lY(this._processor, qY, this._opts), this.result.css = HY;
              let VY = this;
              Object.defineProperty(this.result, "root", {
                get: () => VY.root
              });
              let yY = new YY(BY, qY, this._opts, HY);
              if (yY.isMap()) {
                let [YY, QY] = yY.generate();
                YY && (this.result.css = YY), QY && (this.result.map = QY)
              } else yY.clearAnnotation(), this.result.css = yY.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (YY) {
              return this.async().catch(YY)
            } finally(YY) {
              return this.async().then(YY, YY)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(YY, QY) {
              return this.async().then(YY, QY)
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
              let YY, QY = bY;
              try {
                YY = QY(this._css, this._opts)
              } catch (lY) {
                this.error = lY
              }
              if (this.error) throw this.error;
              return this._root = YY, YY
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return fH = HY, HY.default = HY, fH
        }(),
        QY = sH(),
        bY = zH(),
        lY = tH();
      class HY {
        constructor() {
          let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(YY)
        }
        normalize(YY) {
          let QY = [];
          for (let bY of YY)
            if (!0 === bY.postcss ? bY = bY() : bY.postcss && (bY = bY.postcss), "object" === typeof bY && Array.isArray(bY.plugins)) QY = QY.concat(bY.plugins);
            else if ("object" === typeof bY && bY.postcssPlugin) QY.push(bY);
          else if ("function" === typeof bY) QY.push(bY);
          else {
            if ("object" !== typeof bY || !bY.parse && !bY.stringify) throw new Error(bY + " is not a PostCSS plugin")
          }
          return QY
        }
        process(bY) {
          let lY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || lY.parser || lY.stringifier || lY.syntax ? new QY(this, bY, lY) : new YY(this, bY, lY)
        }
        use(YY) {
          return this.plugins = this.plugins.concat(this.normalize([YY])), this
        }
      }
      return oH = HY, HY.default = HY, lY.registerProcessor(HY), bY.registerProcessor(HY), oH
    }
    const MH = pl(function() {
      if (DH) return eH;
      DH = 1;
      let YY = el(),
        QY = rH(),
        bY = sH(),
        lY = gH(),
        HY = nH(),
        vY = mH(),
        qY = function() {
          if (KH) return xH;
          KH = 1;
          let YY = rH(),
            QY = cH(),
            bY = dH(),
            lY = WH(),
            HY = hH(),
            vY = tH(),
            qY = UH();

          function BY(VY, yY) {
            if (Array.isArray(VY)) return VY.map((YY => BY(YY)));
            let {
              inputs: pY,
              ...ZY
            } = VY;
            if (pY) {
              yY = [];
              for (let YY of pY) {
                let bY = {
                  ...YY,
                  __proto__: HY.prototype
                };
                bY.map && (bY.map = {
                  ...bY.map,
                  __proto__: QY.prototype
                }), yY.push(bY)
              }
            }
            if (ZY.nodes && (ZY.nodes = VY.nodes.map((YY => BY(YY, yY)))), ZY.source) {
              let {
                inputId: YY,
                ...QY
              } = ZY.source;
              ZY.source = QY, null != YY && (ZY.source.input = yY[YY])
            }
            if ("root" === ZY.type) return new vY(ZY);
            if ("decl" === ZY.type) return new YY(ZY);
            if ("rule" === ZY.type) return new qY(ZY);
            if ("comment" === ZY.type) return new bY(ZY);
            if ("atrule" === ZY.type) return new lY(ZY);
            throw new Error("Unknown node type: " + VY.type)
          }
          return xH = BY, BY.default = BY, xH
        }(),
        BY = zH(),
        VY = uH(),
        yY = dH(),
        pY = WH(),
        ZY = OH(),
        fY = hH(),
        CY = IH(),
        oY = EH(),
        FY = UH(),
        xY = tH(),
        KY = PH();

      function eY() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        return 1 === QY.length && Array.isArray(QY[0]) && (QY = QY[0]), new HY(QY)
      }
      return eY.plugin = function(YY, QY) {
        let bY, lY = !1;

        function vY() {
          console && console.warn && !lY && (lY = !0, console.warn(YY + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(YY + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let bY = QY(...arguments);
          return bY.postcssPlugin = YY, bY.postcssVersion = (new HY).version, bY
        }
        return Object.defineProperty(vY, "postcss", {
          get: () => (bY || (bY = vY()), bY)
        }), vY.process = function(YY, QY, bY) {
          return eY([vY(bY)]).process(YY, QY)
        }, vY
      }, eY.stringify = vY, eY.parse = CY, eY.fromJSON = qY, eY.list = oY, eY.comment = YY => new yY(YY), eY.atRule = YY => new pY(YY), eY.decl = YY => new QY(YY), eY.rule = YY => new FY(YY), eY.root = YY => new xY(YY), eY.document = YY => new BY(YY), eY.CssSyntaxError = YY, eY.Declaration = QY, eY.ZHY = lY, eY.Processor = HY, eY.Document = BY, eY.Comment = yY, eY.Warning = VY, eY.AtRule = pY, eY.Result = ZY, eY.Input = fY, eY.Rule = FY, eY.Root = xY, eY.Node = KY, bY.registerPostcss(eY), eH = eY, eY.default = eY, eH
    }());
    MH.stringify, MH.fromJSON, MH.plugin, MH.parse, MH.list, MH.document, MH.comment, MH.atRule, MH.rule, MH.decl, MH.root, MH.CssSyntaxError, MH.Declaration, MH.ZHY, MH.Processor, MH.Document, MH.Comment, MH.Warning, MH.AtRule, MH.Result, MH.Input, MH.Rule, MH.Root, MH.Node;
    var aH = (YY => (YY[YY.Document = 0] = "Document", YY[YY.DocumentType = 1] = "DocumentType", YY[YY.Element = 2] = "Element", YY[YY.Text = 3] = "Text", YY[YY.CDATA = 4] = "CDATA", YY[YY.Comment = 5] = "Comment", YY))(aH || {});

    function XH(YY) {
      const QY = [];
      for (const bY in YY) {
        const lY = YY[bY];
        if ("string" !== typeof lY) continue;
        const HY = kH(bY);
        QY.push(`${HY}: ${lY};`)
      }
      return QY.join(" ")
    }
    const TH = /-([a-z])/g,
      RH = /^--[a-zA-Z0-9-]+$/,
      SH = YY => RH.test(YY) ? YY : YY.replace(TH, ((YY, QY) => QY ? QY.toUpperCase() : "")),
      JH = /\B([A-Z])/g,
      kH = YY => YY.replace(JH, "-$1").toLowerCase();
    class Yv {
      constructor() {
        ql(this, "parentElement", null), ql(this, "parentNode", null), ql(this, "ownerDocument"), ql(this, "firstChild", null), ql(this, "lastChild", null), ql(this, "previousSibling", null), ql(this, "nextSibling", null), ql(this, "ELEMENT_NODE", 1), ql(this, "TEXT_NODE", 3), ql(this, "nodeType"), ql(this, "nodeName"), ql(this, "RRNodeType")
      }
      get childNodes() {
        const YY = [];
        let QY = this.firstChild;
        for (; QY;) YY.push(QY), QY = QY.nextSibling;
        return YY
      }
      contains(YY) {
        if (!(YY instanceof Yv)) return !1;
        if (YY.ownerDocument !== this.ownerDocument) return !1;
        if (YY === this) return !0;
        for (; YY.parentNode;) {
          if (YY.parentNode === this) return !0;
          YY = YY.parentNode
        }
        return !1
      }
      appendChild(YY) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(YY, QY) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(YY) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Qv extends Yv {
      constructor() {
        for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
        super(QY), ql(this, "nodeType", 9), ql(this, "nodeName", "#document"), ql(this, "compatMode", "CSS1Compat"), ql(this, "RRNodeType", aH.Document), ql(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((YY => YY.RRNodeType === aH.Element && "HTML" === YY.tagName)) || null
      }
      get body() {
        var YY;
        return (null == (YY = this.documentElement) ? void 0 : YY.childNodes.find((YY => YY.RRNodeType === aH.Element && "BODY" === YY.tagName))) || null
      }
      get head() {
        var YY;
        return (null == (YY = this.documentElement) ? void 0 : YY.childNodes.find((YY => YY.RRNodeType === aH.Element && "HEAD" === YY.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(YY) {
        const QY = YY.RRNodeType;
        if ((QY === aH.Element || QY === aH.DocumentType) && this.childNodes.some((YY => YY.RRNodeType === QY))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${QY===aH.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const bY = pv(this, YY);
        return bY.parentElement = null, bY
      }
      insertBefore(YY, QY) {
        const bY = YY.RRNodeType;
        if ((bY === aH.Element || bY === aH.DocumentType) && this.childNodes.some((YY => YY.RRNodeType === bY))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${bY===aH.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const lY = Zv(this, YY, QY);
        return lY.parentElement = null, lY
      }
      removeChild(YY) {
        return fv(this, YY)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(YY) {
        let QY;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === YY ? QY = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === YY && (QY = "-//W3C//DTD HTML 4.0 Transitional//EN"), QY) {
          const YY = this.createDocumentType("html", QY, "");
          this.open(), this.appendChild(YY)
        }
      }
      createDocument(YY, QY, bY) {
        return new Qv
      }
      createDocumentType(YY, QY, bY) {
        const lY = new bv(YY, QY, bY);
        return lY.ownerDocument = this, lY
      }
      createElement(YY) {
        const QY = new lv(YY);
        return QY.ownerDocument = this, QY
      }
      createElementNS(YY, QY) {
        return this.createElement(QY)
      }
      createTextNode(YY) {
        const QY = new qv(YY);
        return QY.ownerDocument = this, QY
      }
      createComment(YY) {
        const QY = new Bv(YY);
        return QY.ownerDocument = this, QY
      }
      createCDATASection(YY) {
        const QY = new Vv(YY);
        return QY.ownerDocument = this, QY
      }
      toString() {
        return "RRDocument"
      }
    }
    class bv extends Yv {
      constructor(YY, QY, bY) {
        super(), ql(this, "nodeType", 10), ql(this, "RRNodeType", aH.DocumentType), ql(this, "name"), ql(this, "publicId"), ql(this, "systemId"), ql(this, "textContent", null), this.name = YY, this.publicId = QY, this.systemId = bY, this.nodeName = YY
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class lv extends Yv {
      constructor(YY) {
        super(), ql(this, "nodeType", 1), ql(this, "RRNodeType", aH.Element), ql(this, "tagName"), ql(this, "attributes", {}), ql(this, "shadowRoot", null), ql(this, "scrollLeft"), ql(this, "scrollTop"), this.tagName = YY.toUpperCase(), this.nodeName = YY.toUpperCase()
      }
      get textContent() {
        let YY = "";
        return this.childNodes.forEach((QY => YY += QY.textContent)), YY
      }
      set textContent(YY) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(YY))
      }
      get classList() {
        return new yv(this.attributes.class, (YY => {
          this.attributes.class = YY
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const YY = this.attributes.style ? function(YY) {
            const QY = {},
              bY = /:(.+)/;
            return YY.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(YY) {
              if (YY) {
                const lY = YY.split(bY);
                lY.length > 1 && (QY[SH(lY[0].trim())] = lY[1].trim())
              }
            })), QY
          }(this.attributes.style) : {},
          QY = /\B([A-Z])/g;
        return YY.setProperty = (bY, lY, HY) => {
          if (QY.test(bY)) return;
          const vY = SH(bY);
          lY ? YY[vY] = lY : delete YY[vY], "important" === HY && (YY[vY] += " !important"), this.attributes.style = XH(YY)
        }, YY.removeProperty = bY => {
          if (QY.test(bY)) return "";
          const lY = SH(bY),
            HY = YY[lY] || "";
          return delete YY[lY], this.attributes.style = XH(YY), HY
        }, YY
      }
      getAttribute(YY) {
        return void 0 === this.attributes[YY] ? null : this.attributes[YY]
      }
      setAttribute(YY, QY) {
        this.attributes[YY] = QY
      }
      setAttributeNS(YY, QY, bY) {
        this.setAttribute(QY, bY)
      }
      removeAttribute(YY) {
        delete this.attributes[YY]
      }
      appendChild(YY) {
        return pv(this, YY)
      }
      insertBefore(YY, QY) {
        return Zv(this, YY, QY)
      }
      removeChild(YY) {
        return fv(this, YY)
      }
      attachShadow(YY) {
        const QY = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = QY, QY
      }
      dispatchEvent(YY) {
        return !0
      }
      toString() {
        let YY = "";
        for (const QY in this.attributes) YY += `${QY}="${this.attributes[QY]}" `;
        return `${this.tagName} ${YY}`
      }
    }
    class Hv extends lv {
      constructor() {
        super(...arguments), ql(this, "currentTime"), ql(this, "volume"), ql(this, "paused"), ql(this, "muted"), ql(this, "playbackRate"), ql(this, "loop")
      }
      attachShadow(YY) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class vv extends lv {
      constructor() {
        super(...arguments), ql(this, "tagName", "DIALOG"), ql(this, "nodeName", "DIALOG")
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
    class qv extends Yv {
      constructor(YY) {
        super(), ql(this, "nodeType", 3), ql(this, "nodeName", "#text"), ql(this, "RRNodeType", aH.Text), ql(this, "data"), this.data = YY
      }
      get textContent() {
        return this.data
      }
      set textContent(YY) {
        this.data = YY
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class Bv extends Yv {
      constructor(YY) {
        super(), ql(this, "nodeType", 8), ql(this, "nodeName", "#comment"), ql(this, "RRNodeType", aH.Comment), ql(this, "data"), this.data = YY
      }
      get textContent() {
        return this.data
      }
      set textContent(YY) {
        this.data = YY
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class Vv extends Yv {
      constructor(YY) {
        super(), ql(this, "nodeName", "#cdata-section"), ql(this, "nodeType", 4), ql(this, "RRNodeType", aH.CDATA), ql(this, "data"), this.data = YY
      }
      get textContent() {
        return this.data
      }
      set textContent(YY) {
        this.data = YY
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class yv {
      constructor(YY, QY) {
        var bY = this;
        if (ql(this, "onChange"), ql(this, "classes", []), ql(this, "add", (function() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            for (const HY of QY) {
              const YY = String(HY);
              bY.classes.indexOf(YY) >= 0 || bY.classes.push(YY)
            }
            bY.onChange && bY.onChange(bY.classes.join(" "))
          })), ql(this, "remove", (function() {
            for (var YY = arguments.length, QY = new Array(YY), lY = 0; lY < YY; lY++) QY[lY] = arguments[lY];
            bY.classes = bY.classes.filter((YY => -1 === QY.indexOf(YY))), bY.onChange && bY.onChange(bY.classes.join(" "))
          })), YY) {
          const QY = YY.trim().split(/\s+/);
          this.classes.push(...QY)
        }
        this.onChange = QY
      }
    }

    function pv(YY, QY) {
      return QY.parentNode && QY.parentNode.removeChild(QY), YY.lastChild ? (YY.lastChild.nextSibling = QY, QY.previousSibling = YY.lastChild) : (YY.firstChild = QY, QY.previousSibling = null), YY.lastChild = QY, QY.nextSibling = null, QY.parentNode = YY, QY.parentElement = YY, QY.ownerDocument = YY.ownerDocument, QY
    }

    function Zv(YY, QY, bY) {
      if (!bY) return pv(YY, QY);
      if (bY.parentNode !== YY) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return QY === bY || (QY.parentNode && QY.parentNode.removeChild(QY), QY.previousSibling = bY.previousSibling, bY.previousSibling = QY, QY.nextSibling = bY, QY.previousSibling ? QY.previousSibling.nextSibling = QY : YY.firstChild = QY, QY.parentElement = YY, QY.parentNode = YY, QY.ownerDocument = YY.ownerDocument), QY
    }

    function fv(YY, QY) {
      if (QY.parentNode !== YY) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return QY.previousSibling ? QY.previousSibling.nextSibling = QY.nextSibling : YY.firstChild = QY.nextSibling, QY.nextSibling ? QY.nextSibling.previousSibling = QY.previousSibling : YY.lastChild = QY.previousSibling, QY.previousSibling = null, QY.nextSibling = null, QY.parentElement = null, QY.parentNode = null, QY
    }
    var Cv = (YY => (YY[YY.PLACEHOLDER = 0] = "PLACEHOLDER", YY[YY.ELEMENT_NODE = 1] = "ELEMENT_NODE", YY[YY.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", YY[YY.TEXT_NODE = 3] = "TEXT_NODE", YY[YY.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", YY[YY.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", YY[YY.ENTITY_NODE = 6] = "ENTITY_NODE", YY[YY.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", YY[YY.COMMENT_NODE = 8] = "COMMENT_NODE", YY[YY.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", YY[YY.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", YY[YY.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", YY))(Cv || {});
    const ov = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      Fv = {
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
    let xv = null;

    function Kv(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QY.mirror || QY.ownerDocument.mirror;
      YY = function(YY, QY, bY, lY) {
          var HY;
          bY.afterAppend && !xv && (xv = new WeakSet, setTimeout((() => {
            xv = null
          }), 0));
          if (!Gv(YY, QY)) {
            const vY = Dv(QY, bY.mirror, lY);
            null == (HY = YY.parentNode) || HY.replaceChild(vY, YY), YY = vY
          }
          switch (QY.RRNodeType) {
            case aH.Document:
              if (!Av(YY, QY, bY.mirror, lY)) {
                const HY = lY.getMeta(QY);
                HY && (bY.mirror.removeNodeFromMap(YY), YY.close(), YY.open(), bY.mirror.add(YY, HY), null == xv || xv.add(YY))
              }
              break;
            case aH.Element: {
              const HY = YY,
                vY = QY;
              switch (vY.tagName) {
                case "IFRAME": {
                  const HY = YY.contentDocument;
                  if (!HY) break;
                  Kv(HY, QY.contentDocument, bY, lY);
                  break
                }
              }
              vY.shadowRoot && (HY.shadowRoot || HY.attachShadow({
                  mode: "open"
                }), ev(HY.shadowRoot, vY.shadowRoot, bY, lY)),
                function(YY, QY, bY) {
                  const lY = YY.attributes,
                    HY = QY.attributes;
                  for (const qY in HY) {
                    const lY = HY[qY],
                      BY = bY.getMeta(QY);
                    if ((null == BY ? void 0 : BY.isSVG) && ov[qY]) YY.setAttributeNS(ov[qY], qY, lY);
                    else if ("CANVAS" === QY.tagName && "rr_dataURL" === qY) {
                      const QY = document.createElement("img");
                      QY.src = lY, QY.onload = () => {
                        const bY = YY.getContext("2d");
                        bY && bY.drawImage(QY, 0, 0, QY.width, QY.height)
                      }
                    } else {
                      if ("IFRAME" === QY.tagName && "srcdoc" === qY) continue;
                      try {
                        YY.setAttribute(qY, lY)
                      } catch (vY) {
                        console.warn(vY)
                      }
                    }
                  }
                  for (const {
                      name: qY
                    }
                    of Array.from(lY)) qY in HY || YY.removeAttribute(qY);
                  QY.scrollLeft && (YY.scrollLeft = QY.scrollLeft), QY.scrollTop && (YY.scrollTop = QY.scrollTop)
                }(HY, vY, lY);
              break
            }
          }
          return YY
        }(YY, QY, bY, lY), ev(YY, QY, bY, lY),
        function(YY, QY, bY) {
          var lY;
          switch (QY.RRNodeType) {
            case aH.Document: {
              const YY = QY.scrollData;
              YY && bY.applyScroll(YY, !0);
              break
            }
            case aH.Element: {
              const lY = YY,
                vY = QY;
              switch (vY.scrollData && bY.applyScroll(vY.scrollData, !0), vY.inputData && bY.applyInput(vY.inputData), vY.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const QY = YY,
                    bY = vY;
                  void 0 !== bY.paused && (bY.paused ? QY.pause() : QY.play()), void 0 !== bY.muted && (QY.muted = bY.muted), void 0 !== bY.volume && (QY.volume = bY.volume), void 0 !== bY.currentTime && (QY.currentTime = bY.currentTime), void 0 !== bY.playbackRate && (QY.playbackRate = bY.playbackRate), void 0 !== bY.loop && (QY.loop = bY.loop);
                  break
                }
                case "CANVAS": {
                  const HY = QY;
                  if (null !== HY.rr_dataURL) {
                    const YY = document.createElement("img");
                    YY.onload = () => {
                      const QY = lY.getContext("2d");
                      QY && QY.drawImage(YY, 0, 0, YY.width, YY.height)
                    }, YY.src = HY.rr_dataURL
                  }
                  HY.canvasMutations.forEach((QY => bY.applyCanvas(QY.event, QY.mutation, YY)));
                  break
                }
                case "STYLE": {
                  const YY = lY.sheet;
                  YY && QY.rules.forEach((QY => bY.applyStyleSheetMutation(QY, YY)));
                  break
                }
                case "DIALOG": {
                  const YY = lY,
                    QY = vY,
                    bY = YY.open,
                    qY = YY.matches("dialog:modal"),
                    BY = QY.open,
                    VY = QY.isModal,
                    yY = qY !== VY,
                    pY = bY !== BY;
                  if ((yY || bY && pY) && YY.close(), BY && (pY || yY)) try {
                    VY ? YY.showModal() : YY.show()
                  } catch (HY) {
                    console.warn(HY)
                  }
                  break
                }
              }
              break
            }
            case aH.Text:
            case aH.Comment:
            case aH.CDATA:
              YY.textContent !== QY.data && (YY.textContent = QY.data)
          }(null == xv ? void 0 : xv.has(YY)) && (xv.delete(YY), null == (lY = bY.afterAppend) || lY.call(bY, YY, bY.mirror.getId(YY)))
        }(YY, QY, bY)
    }

    function ev(YY, QY, bY, lY) {
      const HY = Array.from(YY.childNodes),
        vY = QY.childNodes;
      if (0 === HY.length && 0 === vY.length) return;
      let qY, BY, VY = 0,
        yY = HY.length - 1,
        pY = 0,
        ZY = vY.length - 1,
        fY = HY[VY],
        CY = HY[yY],
        oY = vY[pY],
        FY = vY[ZY];
      for (; VY <= yY && pY <= ZY;)
        if (void 0 === fY) fY = HY[++VY];
        else if (void 0 === CY) CY = HY[--yY];
      else if (Av(fY, oY, bY.mirror, lY)) fY = HY[++VY], oY = vY[++pY];
      else if (Av(CY, FY, bY.mirror, lY)) CY = HY[--yY], FY = vY[--ZY];
      else if (Av(fY, FY, bY.mirror, lY)) {
        try {
          YY.insertBefore(fY, CY.nextSibling)
        } catch (eY) {
          console.warn(eY)
        }
        fY = HY[++VY], FY = vY[--ZY]
      } else if (Av(CY, oY, bY.mirror, lY)) {
        try {
          YY.insertBefore(CY, fY)
        } catch (eY) {
          console.warn(eY)
        }
        CY = HY[--yY], oY = vY[++pY]
      } else {
        if (!qY) {
          qY = {};
          for (let YY = VY; YY <= yY; YY++) {
            const QY = HY[YY];
            QY && bY.mirror.hasNode(QY) && (qY[bY.mirror.getId(QY)] = YY)
          }
        }
        BY = qY[lY.getId(oY)];
        const QY = HY[BY];
        if (void 0 !== BY && QY && Av(QY, oY, bY.mirror, lY)) {
          try {
            YY.insertBefore(QY, fY)
          } catch (eY) {
            console.warn(eY)
          }
          HY[BY] = void 0
        } else {
          const QY = Dv(oY, bY.mirror, lY);
          "#document" === YY.nodeName && fY && (QY.nodeType === QY.DOCUMENT_TYPE_NODE && fY.nodeType === fY.DOCUMENT_TYPE_NODE || QY.nodeType === QY.ELEMENT_NODE && fY.nodeType === fY.ELEMENT_NODE) && (YY.removeChild(fY), bY.mirror.removeNodeFromMap(fY), fY = HY[++VY]);
          try {
            YY.insertBefore(QY, fY || null)
          } catch (eY) {
            console.warn(eY)
          }
        }
        oY = vY[++pY]
      }
      if (VY > yY) {
        const QY = vY[ZY + 1];
        let HY = null;
        for (QY && (HY = bY.mirror.eT(lY.getId(QY))); pY <= ZY; ++pY) {
          const QY = Dv(vY[pY], bY.mirror, lY);
          try {
            YY.insertBefore(QY, HY)
          } catch (eY) {
            console.warn(eY)
          }
        }
      } else if (pY > ZY)
        for (; VY <= yY; VY++) {
          const QY = HY[VY];
          if (QY && QY.parentNode === YY) try {
            YY.removeChild(QY), bY.mirror.removeNodeFromMap(QY)
          } catch (eY) {
            console.warn(eY)
          }
        }
      let xY = YY.firstChild,
        KY = QY.firstChild;
      for (; null !== xY && null !== KY;) Kv(xY, KY, bY, lY), xY = xY.nextSibling, KY = KY.nextSibling
    }

    function Dv(YY, QY, bY) {
      const lY = bY.getId(YY),
        HY = bY.getMeta(YY);
      let vY = null;
      if (lY > -1 && (vY = QY.eT(lY)), null !== vY && Gv(vY, YY)) return vY;
      switch (YY.RRNodeType) {
        case aH.Document:
          vY = new Document;
          break;
        case aH.DocumentType:
          vY = document.implementation.createDocumentType(YY.name, YY.publicId, YY.systemId);
          break;
        case aH.Element: {
          let QY = YY.tagName.toLowerCase();
          QY = Fv[QY] || QY, vY = HY && "isSVG" in HY && (null == HY ? void 0 : HY.isSVG) ? document.createElementNS(ov.svg, QY) : document.createElement(YY.tagName);
          break
        }
        case aH.Text:
          vY = document.createTextNode(YY.data);
          break;
        case aH.Comment:
          vY = document.createComment(YY.data);
          break;
        case aH.CDATA:
          vY = document.createCDATASection(YY.data)
      }
      HY && QY.add(vY, {
        ...HY
      });
      try {
        null == xv || xv.add(vY)
      } catch (qY) {}
      return vY
    }

    function Gv(YY, QY) {
      return YY.nodeType === QY.nodeType && (YY.nodeType !== YY.ELEMENT_NODE || YY.tagName.toUpperCase() === QY.tagName)
    }

    function Av(YY, QY, bY, lY) {
      const HY = bY.getId(YY),
        vY = lY.getId(QY);
      return -1 !== HY && HY === vY && Gv(YY, QY)
    }
    class Lv extends Qv {
      constructor(YY) {
        super(), ql(this, "UNSERIALIZED_STARTING_ID", -2), ql(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), ql(this, "mirror", new Ov), ql(this, "scrollData", null), YY && (this.mirror = YY)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(YY, QY, bY) {
        return new Lv
      }
      createDocumentType(YY, QY, bY) {
        const lY = new mv(YY, QY, bY);
        return lY.ownerDocument = this, lY
      }
      createElement(YY) {
        const QY = YY.toUpperCase();
        let bY;
        switch (QY) {
          case "AUDIO":
          case "VIDEO":
            bY = new rv(QY);
            break;
          case "IFRAME":
            bY = new wv(QY, this.mirror);
            break;
          case "CANVAS":
            bY = new cv(QY);
            break;
          case "STYLE":
            bY = new hv(QY);
            break;
          case "DIALOG":
            bY = new jv(QY);
            break;
          default:
            bY = new Pv(QY)
        }
        return bY.ownerDocument = this, bY
      }
      createComment(YY) {
        const QY = new gv(YY);
        return QY.ownerDocument = this, QY
      }
      createCDATASection(YY) {
        const QY = new zv(YY);
        return QY.ownerDocument = this, QY
      }
      createTextNode(YY) {
        const QY = new dv(YY);
        return QY.ownerDocument = this, QY
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const mv = bv;
    class Pv extends lv {
      constructor() {
        super(...arguments), ql(this, "inputData", null), ql(this, "scrollData", null)
      }
    }
    class rv extends Hv {}
    class jv extends vv {}
    class cv extends Pv {
      constructor() {
        super(...arguments), ql(this, "rr_dataURL", null), ql(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class hv extends Pv {
      constructor() {
        super(...arguments), ql(this, "rules", [])
      }
    }
    class wv extends Pv {
      constructor(YY, QY) {
        super(YY), ql(this, "contentDocument", new Lv), this.contentDocument.mirror = QY
      }
    }
    const dv = qv,
      gv = Bv,
      zv = Vv;

    function iv(YY, QY, bY, lY) {
      let HY;
      switch (YY.nodeType) {
        case Cv.DOCUMENT_NODE:
          lY && "IFRAME" === lY.nodeName ? HY = lY.contentDocument : (HY = QY, HY.compatMode = YY.compatMode);
          break;
        case Cv.DOCUMENT_TYPE_NODE: {
          const bY = YY;
          HY = QY.createDocumentType(bY.name, bY.publicId, bY.systemId);
          break
        }
        case Cv.ELEMENT_NODE: {
          const bY = YY,
            lY = (vY = bY) instanceof HTMLFormElement ? "FORM" : vY.tagName.toUpperCase();
          HY = QY.createElement(lY);
          const qY = HY;
          for (const {
              name: YY,
              value: QY
            }
            of Array.from(bY.attributes)) qY.attributes[YY] = QY;
          bY.scrollLeft && (qY.scrollLeft = bY.scrollLeft), bY.scrollTop && (qY.scrollTop = bY.scrollTop);
          break
        }
        case Cv.TEXT_NODE:
          HY = QY.createTextNode(YY.textContent || "");
          break;
        case Cv.CDATA_SECTION_NODE:
          HY = QY.createCDATASection(YY.data);
          break;
        case Cv.COMMENT_NODE:
          HY = QY.createComment(YY.textContent || "");
          break;
        case Cv.DOCUMENT_FRAGMENT_NODE:
          HY = lY.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var vY;
      let qY = bY.getMeta(YY);
      return QY instanceof Lv && (qY || (qY = Wv(HY, QY.unserializedId), bY.add(YY, qY)), QY.mirror.add(HY, {
        ...qY
      })), HY
    }

    function uv(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new yl,
        bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Lv;
      return function YY(lY, HY) {
        const vY = iv(lY, bY, QY, HY);
        if (null !== vY)
          if ("IFRAME" !== (null == HY ? void 0 : HY.nodeName) && lY.nodeType !== Cv.DOCUMENT_FRAGMENT_NODE && (null == HY || HY.appendChild(vY), vY.parentNode = HY, vY.parentElement = HY), "IFRAME" === lY.nodeName) {
            const QY = lY.contentDocument;
            QY && YY(QY, vY)
          } else lY.nodeType !== Cv.DOCUMENT_NODE && lY.nodeType !== Cv.ELEMENT_NODE && lY.nodeType !== Cv.DOCUMENT_FRAGMENT_NODE || (lY.nodeType === Cv.ELEMENT_NODE && lY.shadowRoot && YY(lY.shadowRoot, vY), lY.childNodes.forEach((QY => YY(QY, vY))))
      }(YY, null), bY
    }
    class Ov {
      constructor() {
        ql(this, "idNodeMap", new Map), ql(this, "nodeMetaMap", new WeakMap)
      }
      getId(YY) {
        var QY;
        if (!YY) return -1;
        return (null == (QY = this.getMeta(YY)) ? void 0 : QY.id) ?? -1
      }
      eT(YY) {
        return this.idNodeMap.get(YY) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(YY) {
        return this.nodeMetaMap.get(YY) || null
      }
      removeNodeFromMap(YY) {
        const QY = this.getId(YY);
        this.idNodeMap.delete(QY), YY.childNodes && YY.childNodes.forEach((YY => this.removeNodeFromMap(YY)))
      }
      has(YY) {
        return this.idNodeMap.has(YY)
      }
      hasNode(YY) {
        return this.nodeMetaMap.has(YY)
      }
      add(YY, QY) {
        const bY = QY.id;
        this.idNodeMap.set(bY, YY), this.nodeMetaMap.set(YY, QY)
      }
      replace(YY, QY) {
        const bY = this.eT(YY);
        if (bY) {
          const YY = this.nodeMetaMap.get(bY);
          YY && this.nodeMetaMap.set(QY, YY)
        }
        this.idNodeMap.set(YY, QY)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Wv(YY, QY) {
      switch (YY.RRNodeType) {
        case aH.Document:
          return {
            id: QY, type: YY.RRNodeType, childNodes: []
          };
        case aH.DocumentType: {
          const bY = YY;
          return {
            id: QY,
            type: YY.RRNodeType,
            name: bY.name,
            publicId: bY.publicId,
            systemId: bY.systemId
          }
        }
        case aH.Element:
          return {
            id: QY, type: YY.RRNodeType, tagName: YY.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case aH.Text:
        case aH.Comment:
          return {
            id: QY, type: YY.RRNodeType, textContent: YY.textContent || ""
          };
        case aH.CDATA:
          return {
            id: QY, type: YY.RRNodeType, textContent: ""
          }
      }
    }
    const tv = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ev = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Uv = {},
      Nv = {};

    function Iv(YY) {
      if (Uv[YY]) return Uv[YY];
      const QY = globalThis[YY],
        bY = QY.prototype,
        lY = YY in tv ? tv[YY] : void 0,
        HY = Boolean(lY && lY.every((YY => {
          var QY, lY;
          return Boolean(null == (lY = null == (QY = Object.getOwnPropertyDescriptor(bY, YY)) ? void 0 : QY.get) ? void 0 : lY.toString().includes("[native code]"))
        }))),
        vY = YY in Ev ? Ev[YY] : void 0,
        qY = Boolean(vY && vY.every((YY => {
          var QY;
          return "function" === typeof bY[YY] && (null == (QY = bY[YY]) ? void 0 : QY.toString().includes("[native code]"))
        })));
      if (HY && qY && !globalThis.Zone) return Uv[YY] = QY.prototype, QY.prototype;
      try {
        const lY = document.createElement("iframe");
        lY.style.display = "none", document.body.appendChild(lY);
        const HY = lY.contentWindow;
        if (!HY) return QY.prototype;
        const vY = HY[YY].prototype;
        if (!vY) return lY.remove(), bY;
        const qY = navigator.userAgent;
        return qY.includes("Safari") && !qY.includes("Chrome") ? (lY.classList.add("rr-block"), lY.setAttribute("__rrwebUntaintedMutationObserver", ""), Nv[YY] = () => lY.remove()) : lY.remove(), Uv[YY] = vY
      } catch {
        return bY
      }
    }
    const sv = {};

    function nv(YY, QY, bY) {
      var lY, HY;
      const vY = null == (lY = sv[YY]) ? void 0 : lY[bY];
      if (vY) return vY.call(QY);
      const qY = Iv(YY),
        BY = null == (HY = Object.getOwnPropertyDescriptor(qY, bY)) ? void 0 : HY.get;
      return BY ? ((sv[YY] || (sv[YY] = {}))[bY] = BY, BY.call(QY)) : QY[bY]
    }
    const Mv = {};

    function av(YY, QY, bY) {
      const lY = `${YY}.${String(bY)}`;
      if (Mv[lY]) return Mv[lY].bind(QY);
      const HY = Iv(YY)[bY];
      return "function" !== typeof HY ? QY[bY] : (Mv[lY] = HY, HY.bind(QY))
    }

    function Xv() {
      return [Iv("MutationObserver").constructor, Nv.MutationObserver ?? (() => {})]
    }
    let Tv = Date.now;

    function Rv(YY, QY, bY) {
      try {
        if (!(QY in YY)) return () => {};
        const lY = YY[QY],
          HY = bY(lY);
        return "function" === typeof HY && (HY.prototype = HY.prototype || {}, Object.defineProperties(HY, {
          __rrweb_original__: {
            enumerable: !1,
            value: lY
          }
        })), YY[QY] = HY, () => {
          YY[QY] = lY
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Tv = () => (new Date).getTime());
    const Sv = {
      ownerDocument: function(YY) {
        return nv("Node", YY, "ownerDocument")
      },
      childNodes: function(YY) {
        return nv("Node", YY, "childNodes")
      },
      parentNode: function(YY) {
        return nv("Node", YY, "parentNode")
      },
      parentElement: function(YY) {
        return nv("Node", YY, "parentElement")
      },
      textContent: function(YY) {
        return nv("Node", YY, "textContent")
      },
      firstChild: function(YY) {
        return nv("Node", YY, "firstChild")
      },
      lastChild: function(YY) {
        return nv("Node", YY, "lastChild")
      },
      nextSibling: function(YY) {
        return nv("Node", YY, "nextSibling")
      },
      previousSibling: function(YY) {
        return nv("Node", YY, "previousSibling")
      },
      contains: function(YY, QY) {
        return av("Node", YY, "contains")(QY)
      },
      getRootNode: function(YY) {
        return av("Node", YY, "getRootNode")()
      },
      host: function(YY) {
        return YY && "host" in YY ? nv("ShadowRoot", YY, "host") : null
      },
      styleSheets: function(YY) {
        return YY.styleSheets
      },
      shadowRoot: function(YY) {
        return YY && "shadowRoot" in YY ? nv("Element", YY, "shadowRoot") : null
      },
      querySelector: function(YY, QY) {
        return nv("Element", YY, "querySelector")(QY)
      },
      querySelectorAll: function(YY, QY) {
        return nv("Element", YY, "querySelectorAll")(QY)
      },
      nowTimestamp: Tv,
      mutationObserverCtor: Xv,
      patch: Rv
    };

    function Jv(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const lY = {
        capture: !0,
        passive: !0
      };
      return bY.addEventListener(YY, QY, lY), () => bY.removeEventListener(YY, QY, lY)
    }
    const kv = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let Yq = {
      map: {},
      getId: () => (console.error(kv), -1),
      eT: () => (console.error(kv), null),
      removeNodeFromMap() {
        console.error(kv)
      },
      has: () => (console.error(kv), !1),
      reset() {
        console.error(kv)
      }
    };

    function Qq(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        lY = null,
        HY = 0;
      return function() {
        for (var vY = arguments.length, qY = new Array(vY), BY = 0; BY < vY; BY++) qY[BY] = arguments[BY];
        const VY = Date.now();
        HY || !1 !== bY.leading || (HY = VY);
        const yY = QY - (VY - HY),
          pY = this;
        yY <= 0 || yY > QY ? (lY && (clearTimeout(lY), lY = null), HY = VY, YY.apply(pY, qY)) : lY || !1 === bY.trailing || (lY = setTimeout((() => {
          HY = !1 === bY.leading ? 0 : Date.now(), lY = null, YY.apply(pY, qY)
        }), yY))
      }
    }

    function bq(YY, QY, bY, lY) {
      let HY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const vY = HY.Object.getOwnPropertyDescriptor(YY, QY);
      return HY.Object.defineProperty(YY, QY, lY ? bY : {
        set(YY) {
          setTimeout((() => {
            bY.set.call(this, YY)
          }), 0), vY && vY.set && vY.set.call(this, YY)
        }
      }), () => bq(YY, QY, vY || {}, !0)
    }

    function lq(YY) {
      var QY, bY, lY, HY;
      const vY = YY.document;
      return {
        left: vY.scrollingElement ? vY.scrollingElement.scrollLeft : void 0 !== YY.pageXOffset ? YY.pageXOffset : vY.documentElement.scrollLeft || (null == vY ? void 0 : vY.body) && (null == (QY = Sv.parentElement(vY.body)) ? void 0 : QY.scrollLeft) || (null == (bY = null == vY ? void 0 : vY.body) ? void 0 : bY.scrollLeft) || 0,
        top: vY.scrollingElement ? vY.scrollingElement.scrollTop : void 0 !== YY.pageYOffset ? YY.pageYOffset : (null == vY ? void 0 : vY.documentElement.scrollTop) || (null == vY ? void 0 : vY.body) && (null == (lY = Sv.parentElement(vY.body)) ? void 0 : lY.scrollTop) || (null == (HY = null == vY ? void 0 : vY.body) ? void 0 : HY.scrollTop) || 0
      }
    }

    function Hq() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function vq() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function qq(YY) {
      if (!YY) return null;
      return YY.nodeType === YY.ELEMENT_NODE ? YY : Sv.parentElement(YY)
    }

    function Bq(YY, QY, bY, lY) {
      if (!YY) return !1;
      const HY = qq(YY);
      if (!HY) return !1;
      try {
        if ("string" === typeof QY) {
          if (HY.classList.contains(QY)) return !0;
          if (lY && null !== HY.closest("." + QY)) return !0
        } else if (lQ(HY, QY, lY)) return !0
      } catch (vY) {}
      if (bY) {
        if (HY.matches(bY)) return !0;
        if (lY && null !== HY.closest(bY)) return !0
      }
      return !1
    }

    function Vq(YY, QY) {
      return -1 !== QY.getId(YY)
    }

    function yq(YY, QY, bY) {
      return !("TITLE" !== YY.tagName || !bY.headTitleMutations) || -2 === QY.getId(YY)
    }

    function pq(YY, QY) {
      if (AY(YY)) return !1;
      const bY = QY.getId(YY);
      if (!QY.has(bY)) return !0;
      const lY = Sv.parentNode(YY);
      return (!lY || lY.nodeType !== YY.DOCUMENT_NODE) && (!lY || pq(lY, QY))
    }

    function Zq(YY) {
      return Boolean(YY.changedTouches)
    }

    function fq() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in YY && !YY.NodeList.prototype.forEach && (YY.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in YY && !YY.DOMTokenList.prototype.forEach && (YY.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Cq(YY) {
      const QY = {},
        bY = (YY, bY) => {
          const lY = {
            value: YY,
            parent: bY,
            children: []
          };
          return QY[YY.node.id] = lY, lY
        },
        lY = [];
      for (const HY of YY) {
        const {
          nextId: YY,
          parentId: vY
        } = HY;
        if (YY && YY in QY) {
          const vY = QY[YY];
          if (vY.parent) {
            const YY = vY.parent.children.indexOf(vY);
            vY.parent.children.splice(YY, 0, bY(HY, vY.parent))
          } else {
            const YY = lY.indexOf(vY);
            lY.splice(YY, 0, bY(HY, null))
          }
        } else if (vY in QY) {
          const YY = QY[vY];
          YY.children.push(bY(HY, YY))
        } else lY.push(bY(HY, null))
      }
      return lY
    }

    function oq(YY, QY) {
      QY(YY.value);
      for (let bY = YY.children.length - 1; bY >= 0; bY--) oq(YY.children[bY], QY)
    }

    function Fq(YY, QY) {
      return Boolean("IFRAME" === YY.nodeName && QY.getMeta(YY))
    }

    function xq(YY, QY) {
      return Boolean("LINK" === YY.nodeName && YY.nodeType === YY.ELEMENT_NODE && YY.getAttribute && "stylesheet" === YY.getAttribute("rel") && QY.getMeta(YY))
    }

    function Kq(YY, QY) {
      var bY, lY;
      const HY = null == (lY = null == (bY = YY.ownerDocument) ? void 0 : bY.defaultView) ? void 0 : lY.frameElement;
      if (!HY || HY === QY) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const vY = HY.getBoundingClientRect(),
        qY = Kq(HY, QY),
        BY = vY.height / HY.clientHeight;
      return {
        x: vY.x * qY.relativeScale + qY.x,
        y: vY.y * qY.relativeScale + qY.y,
        relativeScale: BY,
        absoluteScale: qY.absoluteScale * BY
      }
    }

    function eq(YY) {
      return !!YY && (YY instanceof Yv && "shadowRoot" in YY ? Boolean(YY.shadowRoot) : Boolean(Sv.shadowRoot(YY)))
    }

    function Dq(YY, QY) {
      const bY = null == YY ? void 0 : YY[QY[0]];
      return bY ? 1 === QY.length ? bY : Dq(bY.cssRules, QY.slice(1)) : null
    }

    function Gq(YY) {
      const QY = [...YY],
        bY = QY.pop();
      return {
        positions: QY,
        index: bY
      }
    }

    function Aq(YY) {
      const QY = new Set,
        bY = [];
      for (let lY = YY.length; lY--;) {
        const HY = YY[lY];
        QY.has(HY.id) || (bY.push(HY), QY.add(HY.id))
      }
      return bY
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (Yq = new Proxy(Yq, {
      get: (YY, QY, bY) => ("map" === QY && console.error(kv), Reflect.get(YY, QY, bY))
    }));
    class Lq {
      constructor() {
        vY(this, "id", 1), vY(this, "styleIDMap", new WeakMap), vY(this, "idStyleMap", new Map)
      }
      getId(YY) {
        return this.styleIDMap.get(YY) ?? -1
      }
      has(YY) {
        return this.styleIDMap.has(YY)
      }
      add(YY, QY) {
        if (this.has(YY)) return this.getId(YY);
        let bY;
        return bY = void 0 === QY ? this.id++ : QY, this.styleIDMap.set(YY, bY), this.idStyleMap.set(bY, YY), bY
      }
      getStyle(YY) {
        return this.idStyleMap.get(YY) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function mq(YY) {
      var QY;
      let bY = null;
      return "getRootNode" in YY && (null == (QY = Sv.getRootNode(YY)) ? void 0 : QY.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Sv.host(Sv.getRootNode(YY)) && (bY = Sv.host(Sv.getRootNode(YY))), bY
    }

    function Pq(YY) {
      let QY, bY = YY;
      for (; QY = mq(bY);) bY = QY;
      return bY
    }

    function rq(YY) {
      const QY = Sv.ownerDocument(YY);
      if (!QY) return !1;
      const bY = Pq(YY);
      return Sv.contains(QY, bY)
    }

    function jq(YY) {
      const QY = Sv.ownerDocument(YY);
      return !!QY && (Sv.contains(QY, YY) || rq(YY))
    }
    Symbol.toStringTag;
    var cq = (YY => (YY[YY.DomContentLoaded = 0] = "DomContentLoaded", YY[YY.Load = 1] = "Load", YY[YY.FullSnapshot = 2] = "FullSnapshot", YY[YY.IncrementalSnapshot = 3] = "IncrementalSnapshot", YY[YY.Meta = 4] = "Meta", YY[YY.Custom = 5] = "Custom", YY[YY.Plugin = 6] = "Plugin", YY[YY.Asset = 7] = "Asset", YY))(cq || {}),
      hq = (YY => (YY[YY.Mutation = 0] = "Mutation", YY[YY.MouseMove = 1] = "MouseMove", YY[YY.MouseInteraction = 2] = "MouseInteraction", YY[YY.Scroll = 3] = "Scroll", YY[YY.ViewportResize = 4] = "ViewportResize", YY[YY.Input = 5] = "Input", YY[YY.TouchMove = 6] = "TouchMove", YY[YY.MediaInteraction = 7] = "MediaInteraction", YY[YY.StyleSheetRule = 8] = "StyleSheetRule", YY[YY.CanvasMutation = 9] = "CanvasMutation", YY[YY.Font = 10] = "Font", YY[YY.Log = 11] = "Log", YY[YY.Drag = 12] = "Drag", YY[YY.StyleDeclaration = 13] = "StyleDeclaration", YY[YY.Selection = 14] = "Selection", YY[YY.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", YY[YY.CustomElement = 16] = "CustomElement", YY))(hq || {}),
      wq = (YY => (YY[YY.MouseUp = 0] = "MouseUp", YY[YY.MouseDown = 1] = "MouseDown", YY[YY.Click = 2] = "Click", YY[YY.ContextMenu = 3] = "ContextMenu", YY[YY.DblClick = 4] = "DblClick", YY[YY.Focus = 5] = "Focus", YY[YY.Blur = 6] = "Blur", YY[YY.TouchStart = 7] = "TouchStart", YY[YY.TouchMove_Departed = 8] = "TouchMove_Departed", YY[YY.TouchEnd = 9] = "TouchEnd", YY[YY.TouchCancel = 10] = "TouchCancel", YY))(wq || {}),
      dq = (YY => (YY[YY.Mouse = 0] = "Mouse", YY[YY.Pen = 1] = "Pen", YY[YY.Touch = 2] = "Touch", YY))(dq || {}),
      gq = (YY => (YY[YY["2D"] = 0] = "2D", YY[YY.WebGL = 1] = "WebGL", YY[YY.WebGL2 = 2] = "WebGL2", YY))(gq || {}),
      zq = (YY => (YY[YY.Play = 0] = "Play", YY[YY.Pause = 1] = "Pause", YY[YY.Seeked = 2] = "Seeked", YY[YY.VolumeChange = 3] = "VolumeChange", YY[YY.RateChange = 4] = "RateChange", YY))(zq || {}),
      iq = (YY => (YY.Start = "start", YY.Pause = "pause", YY.Resume = "resume", YY.Resize = "resize", YY.Finish = "finish", YY.FullsnapshotRebuilded = "fullsnapshot-rebuilded", YY.LoadStylesheetStart = "load-stylesheet-start", YY.LoadStylesheetEnd = "load-stylesheet-end", YY.SkipStart = "skip-start", YY.SkipEnd = "skip-end", YY.MouseInteraction = "mouse-interaction", YY.EventCast = "event-cast", YY.CustomEvent = "custom-event", YY.Flush = "flush", YY.StateChange = "state-change", YY.PlayBack = "play-back", YY.Destroy = "destroy", YY))(iq || {}),
      uq = (YY => (YY[YY.Document = 0] = "Document", YY[YY.DocumentType = 1] = "DocumentType", YY[YY.Element = 2] = "Element", YY[YY.Text = 3] = "Text", YY[YY.CDATA = 4] = "CDATA", YY[YY.Comment = 5] = "Comment", YY))(uq || {});
    const Oq = (YY, QY) => `${YY}@${QY}`;
    class Wq {
      constructor() {
        vY(this, "frozen", !1), vY(this, "locked", !1), vY(this, "texts", []), vY(this, "attributes", []), vY(this, "attributeMap", new WeakMap), vY(this, "removes", []), vY(this, "mapRemoves", []), vY(this, "movedMap", {}), vY(this, "addedSet", new Set), vY(this, "movedSet", new Set), vY(this, "droppedSet", new Set), vY(this, "removesSubTreeCache", new Set), vY(this, "mutationCb"), vY(this, "blockClass"), vY(this, "blockSelector"), vY(this, "maskTextClass"), vY(this, "maskTextSelector"), vY(this, "inlineStylesheet"), vY(this, "maskInputOptions"), vY(this, "maskTextFn"), vY(this, "maskInputFn"), vY(this, "keepIframeSrcFn"), vY(this, "recordCanvas"), vY(this, "inlineImages"), vY(this, "slimDOMOptions"), vY(this, "dataURLOptions"), vY(this, "doc"), vY(this, "mirror"), vY(this, "iframeManager"), vY(this, "stylesheetManager"), vY(this, "shadowDomManager"), vY(this, "canvasManager"), vY(this, "processedNodeManager"), vY(this, "unattachedDoc"), vY(this, "processMutations", (YY => {
          YY.forEach(this.processMutation), this.emit()
        })), vY(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const YY = [],
            QY = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const ZY of this.movedSet) {
            const YY = Sv.parentNode(ZY);
            this.removesSubTreeCache.has(YY) && !this.movedSet.has(YY) || this.addedSet.add(ZY)
          }
          let bY = null,
            lY = null,
            HY = -1,
            vY = null,
            qY = !1;
          const BY = new Set,
            VY = this.addedSet.values();
          let yY = VY.next();
          for (; this.addedSet.size;) {
            if (null !== bY && this.addedSet.has(Sv.previousSibling(bY))) vY = bY, bY = Sv.previousSibling(bY);
            else {
              for (this.addedSet.has(yY.value) || (yY = VY.next()), bY = yY.value; lY = Sv.parentNode(bY), this.addedSet.has(lY);) bY = lY;
              if (BY.has(lY)) lY = null;
              else if (lY) {
                if (jq(lY) ? (qY = Eq(this.droppedSet, lY) || this.removesSubTreeCache.has(lY), qY && Eq(this.movedSet, bY) && (qY = !1)) : qY = !0, this.addedSet.has(Sv.lastChild(lY))) bY = Sv.lastChild(lY), vY = null;
                else
                  for (; vY = Sv.nextSibling(bY), this.addedSet.has(vY);) bY = vY;
                if (HY = AY(lY) ? this.mirror.getId(mq(bY)) : this.mirror.getId(lY), -1 === HY && lY.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const YY = Sv.host(lY);
                  HY = this.mirror.getId(YY)
                }
              }
            }
            if (this.addedSet.delete(bY), !lY || -1 === HY) {
              BY.add(bY);
              continue
            }
            if (qY) {
              this.droppedSet.add(bY);
              continue
            }
            let pY = !1;
            if (bY.nodeType === Node.TEXT_NODE) {
              const YY = lY.tagName;
              if ("TEXTAREA" === YY) continue;
              "STYLE" === YY && QY.has(HY) && (pY = !0)
            }
            let ZY = vY ? this.mirror.getId(vY) : null;
            for (; - 2 === ZY;) vY = vY && Sv.nextSibling(vY), ZY = vY && this.mirror.getId(vY);
            if (-1 === ZY) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", vY), bY = null;
              continue
            }
            const fY = VQ(bY, {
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
              onSerialize: YY => {
                Fq(YY, this.mirror) && this.iframeManager.addIframe(YY), xq(YY, this.mirror) && this.stylesheetManager.trackLinkElement(YY), eq(bY) && this.shadowDomManager.addShadowRoot(Sv.shadowRoot(bY), this.doc)
              },
              onIframeLoad: (YY, QY) => {
                this.iframeManager.attachIframe(YY, QY), this.shadowDomManager.observeAttachShadow(YY)
              },
              onStylesheetLoad: (YY, QY) => {
                this.stylesheetManager.attachLinkElement(YY, QY)
              },
              cssCaptured: pY
            });
            fY && (YY.push({
              parentId: HY,
              nextId: ZY,
              node: fY
            }), QY.add(fY.id))
          }
          const pY = {
            texts: this.texts.map((YY => {
              const QY = YY.node,
                bY = Sv.parentNode(QY);
              return bY && "TEXTAREA" === bY.tagName && this.genTextAreaValueMutation(bY), {
                id: this.mirror.getId(QY),
                value: YY.value
              }
            })).filter((YY => !QY.has(YY.id))).filter((YY => this.mirror.has(YY.id))),
            attributes: this.attributes.map((YY => {
              const {
                attributes: QY
              } = YY;
              if ("string" === typeof QY.style) {
                const bY = JSON.stringify(YY.styleDiff),
                  lY = JSON.stringify(YY._unchangedStyles);
                bY.length < QY.style.length && (bY + lY).split("var(").length === QY.style.split("var(").length && (QY.style = YY.styleDiff)
              }
              return {
                id: this.mirror.getId(YY.node),
                attributes: QY
              }
            })).filter((YY => !QY.has(YY.id))).filter((YY => this.mirror.has(YY.id))),
            removes: this.removes,
            adds: YY
          };
          (pY.texts.length || pY.attributes.length || pY.removes.length || pY.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(pY))
        })), vY(this, "genTextAreaValueMutation", (YY => {
          let QY = this.attributeMap.get(YY);
          QY || (QY = {
            node: YY,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(QY), this.attributeMap.set(YY, QY));
          const bY = Array.from(Sv.childNodes(YY), (YY => Sv.textContent(YY) || "")).join("");
          QY.attributes.value = cY({
            element: YY,
            maskInputOptions: this.maskInputOptions,
            tagName: YY.tagName,
            type: dY(YY),
            value: bY,
            maskInputFn: this.maskInputFn
          })
        })), vY(this, "processMutation", (YY => {
          if (!yq(YY.target, this.mirror, this.slimDOMOptions)) switch (YY.type) {
            case "characterData": {
              const QY = Sv.textContent(YY.target);
              Bq(YY.target, this.blockClass, this.blockSelector, !1) || QY === YY.oldValue || this.texts.push({
                value: HQ(YY.target, this.maskTextClass, this.maskTextSelector, !0) && QY ? this.maskTextFn ? this.maskTextFn(QY, qq(YY.target)) : QY.replace(/[\S]/g, "*") : QY,
                node: YY.target
              });
              break
            }
            case "attributes": {
              const bY = YY.target,
                lY = hY(bY.tagName);
              let HY = YY.attributeName,
                vY = YY.target.getAttribute(HY);
              if ("value" === HY) {
                const YY = dY(bY);
                vY = cY({
                  element: bY,
                  maskInputOptions: this.maskInputOptions,
                  tagName: bY.tagName,
                  type: YY,
                  value: vY,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Bq(YY.target, this.blockClass, this.blockSelector, !1) || vY === YY.oldValue) return;
              let qY = this.attributeMap.get(YY.target);
              if ("iframe" === lY && "src" === HY && !this.keepIframeSrcFn(vY)) {
                if (bY.contentDocument) return;
                HY = "rr_src"
              }
              if (qY || (qY = {
                  node: YY.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(qY), this.attributeMap.set(YY.target, qY)), "type" === HY && "input" === lY && "password" === (YY.oldValue || "").toLowerCase() && bY.setAttribute("data-rr-is-password", "true"), !bQ(lY, HY))
                if (qY.attributes[HY] = QQ(this.doc, lY, hY(HY), vY), "style" === HY) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (QY) {
                    this.unattachedDoc = this.doc
                  }
                  const lY = this.unattachedDoc.createElement("span");
                  YY.oldValue && lY.setAttribute("style", YY.oldValue);
                  for (const YY of Array.from(bY.style)) {
                    const QY = bY.style.getPropertyValue(YY),
                      HY = bY.style.getPropertyPriority(YY);
                    QY !== lY.style.getPropertyValue(YY) || HY !== lY.style.getPropertyPriority(YY) ? qY.styleDiff[YY] = "" === HY ? QY : [QY, HY] : qY._unchangedStyles[YY] = [QY, HY]
                  }
                  for (const YY of Array.from(lY.style)) "" === bY.style.getPropertyValue(YY) && (qY.styleDiff[YY] = !1)
                } else "open" === HY && "DIALOG" === bY.tagName && (bY.matches("dialog:modal") ? qY.attributes.rr_open_mode = "modal" : qY.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Bq(YY.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === YY.target.tagName) return void this.genTextAreaValueMutation(YY.target);
              YY.addedNodes.forEach((QY => this.genAdds(QY, YY.target))), YY.removedNodes.forEach((QY => {
                const bY = this.mirror.getId(QY),
                  lY = AY(YY.target) ? this.mirror.getId(Sv.host(YY.target)) : this.mirror.getId(YY.target);
                Bq(YY.target, this.blockClass, this.blockSelector, !1) || yq(QY, this.mirror, this.slimDOMOptions) || !Vq(QY, this.mirror) || (this.addedSet.has(QY) ? (tq(this.addedSet, QY), this.droppedSet.add(QY)) : this.addedSet.has(YY.target) && -1 === bY || pq(YY.target, this.mirror) || (this.movedSet.has(QY) && this.movedMap[Oq(bY, lY)] ? tq(this.movedSet, QY) : (this.removes.push({
                  parentId: lY,
                  id: bY,
                  isShadow: !(!AY(YY.target) || !LY(YY.target)) || void 0
                }), function(YY, QY) {
                  const bY = [YY];
                  for (; bY.length;) {
                    const YY = bY.pop();
                    QY.has(YY) || (QY.add(YY), Sv.childNodes(YY).forEach((YY => bY.push(YY))))
                  }
                }(QY, this.removesSubTreeCache))), this.mapRemoves.push(QY))
              }))
          }
        })), vY(this, "genAdds", ((YY, QY) => {
          if (!this.processedNodeManager.inOtherBuffer(YY, this) && !this.addedSet.has(YY) && !this.movedSet.has(YY)) {
            if (this.mirror.hasNode(YY)) {
              if (yq(YY, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(YY);
              let bY = null;
              QY && this.mirror.hasNode(QY) && (bY = this.mirror.getId(QY)), bY && -1 !== bY && (this.movedMap[Oq(this.mirror.getId(YY), bY)] = !0)
            } else this.addedSet.add(YY), this.droppedSet.delete(YY);
            Bq(YY, this.blockClass, this.blockSelector, !1) || (Sv.childNodes(YY).forEach((YY => this.genAdds(YY))), eq(YY) && Sv.childNodes(Sv.shadowRoot(YY)).forEach((QY => {
              this.processedNodeManager.add(QY, this), this.genAdds(QY, YY)
            })))
          }
        }))
      }
      init(YY) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((QY => {
          this[QY] = YY[QY]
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

    function tq(YY, QY) {
      YY.delete(QY), Sv.childNodes(QY).forEach((QY => tq(YY, QY)))
    }

    function Eq(YY, QY) {
      return 0 !== YY.size && Uq(YY, QY)
    }

    function Uq(YY, QY) {
      if (YY.has(QY)) return !0;
      const bY = Sv.parentNode(QY);
      return !!bY && Uq(YY, bY)
    }
    let Nq;
    const Iq = YY => {
        if (!Nq) return YY;
        return function() {
          try {
            return YY(...arguments)
          } catch (QY) {
            if (Nq && !0 === Nq(QY)) return;
            throw QY
          }
        }
      },
      sq = [];

    function nq(YY) {
      try {
        if ("composedPath" in YY) {
          const QY = YY.composedPath();
          if (QY.length) return QY[0]
        } else if ("path" in YY && YY.path.length) return YY.path[0]
      } catch {}
      return YY && YY.target
    }

    function Mq(YY, QY) {
      const bY = new Wq;
      sq.push(bY), bY.init(YY);
      const [lY, HY] = Xv(), vY = new lY(Iq(bY.processMutations.bind(bY)));
      return vY.observe(QY, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [vY, HY]
    }

    function aq(YY) {
      let {
        mouseInteractionCb: QY,
        doc: bY,
        mirror: lY,
        blockClass: HY,
        blockSelector: vY,
        sampling: qY
      } = YY;
      if (!1 === qY.mouseInteraction) return () => {};
      const BY = !0 === qY.mouseInteraction || void 0 === qY.mouseInteraction ? {} : qY.mouseInteraction,
        VY = [];
      let yY = null;
      return Object.keys(wq).filter((YY => Number.isNaN(Number(YY)) && !YY.endsWith("_Departed") && !1 !== BY[YY])).forEach((YY => {
        let qY = hY(YY);
        const BY = (YY => bY => {
          const qY = nq(bY);
          if (Bq(qY, HY, vY, !0)) return;
          let BY = null,
            VY = YY;
          if ("pointerType" in bY) {
            switch (bY.pointerType) {
              case "mouse":
                BY = dq.Mouse;
                break;
              case "touch":
                BY = dq.Touch;
                break;
              case "pen":
                BY = dq.Pen
            }
            BY === dq.Touch ? wq[YY] === wq.MouseDown ? VY = "TouchStart" : wq[YY] === wq.MouseUp && (VY = "TouchEnd") : dq.Pen
          } else Zq(bY) && (BY = dq.Touch);
          null !== BY ? (yY = BY, (VY.startsWith("Touch") && BY === dq.Touch || VY.startsWith("Mouse") && BY === dq.Mouse) && (BY = null)) : wq[YY] === wq.Click && (BY = yY, yY = null);
          const pY = Zq(bY) ? bY.changedTouches[0] : bY;
          if (!pY) return;
          const ZY = lY.getId(qY),
            {
              clientX: fY,
              clientY: CY
            } = pY;
          Iq(QY)({
            type: wq[VY],
            id: ZY,
            x: fY,
            y: CY,
            ...null !== BY && {
              pointerType: BY
            }
          })
        })(YY);
        if (window.PointerEvent) switch (wq[YY]) {
          case wq.MouseDown:
          case wq.MouseUp:
            qY = qY.replace("mouse", "pointer");
            break;
          case wq.TouchStart:
          case wq.TouchEnd:
            return
        }
        VY.push(Jv(qY, BY, bY))
      })), Iq((() => {
        VY.forEach((YY => YY()))
      }))
    }

    function Xq(YY) {
      let {
        scrollCb: QY,
        doc: bY,
        mirror: lY,
        blockClass: HY,
        blockSelector: vY,
        sampling: qY
      } = YY;
      const BY = Iq(Qq(Iq((YY => {
        const qY = nq(YY);
        if (!qY || Bq(qY, HY, vY, !0)) return;
        const BY = lY.getId(qY);
        if (qY === bY && bY.defaultView) {
          const YY = lq(bY.defaultView);
          QY({
            id: BY,
            x: YY.left,
            y: YY.top
          })
        } else QY({
          id: BY,
          x: qY.scrollLeft,
          y: qY.scrollTop
        })
      })), qY.scroll || 100));
      return Jv("scroll", BY, bY)
    }
    const Tq = ["INPUT", "TEXTAREA", "SELECT"],
      Rq = new WeakMap;

    function Sq(YY) {
      return function YY(QY, bY) {
        if (QB("CSSGroupingRule") && QY.parentRule instanceof CSSGroupingRule || QB("CSSMediaRule") && QY.parentRule instanceof CSSMediaRule || QB("CSSSupportsRule") && QY.parentRule instanceof CSSSupportsRule || QB("CSSConditionRule") && QY.parentRule instanceof CSSConditionRule) {
          const lY = Array.from(QY.parentRule.cssRules).indexOf(QY);
          return bY.unshift(lY), YY(QY.parentRule, bY)
        }
        if (QY.parentStyleSheet) {
          const YY = Array.from(QY.parentStyleSheet.cssRules).indexOf(QY);
          bY.unshift(YY)
        }
        return bY
      }(YY, [])
    }

    function Jq(YY, QY, bY) {
      let lY, HY;
      return YY ? (YY.ownerNode ? lY = QY.getId(YY.ownerNode) : HY = bY.getId(YY), {
        styleId: HY,
        id: lY
      }) : {}
    }

    function kq(YY, QY) {
      let {
        mirror: bY,
        stylesheetManager: lY
      } = YY;
      var HY, vY, qY;
      let BY = null;
      BY = "#document" === QY.nodeName ? bY.getId(QY) : bY.getId(Sv.host(QY));
      const VY = "#document" === QY.nodeName ? null == (HY = QY.defaultView) ? void 0 : HY.Document : null == (qY = null == (vY = QY.ownerDocument) ? void 0 : vY.defaultView) ? void 0 : qY.ShadowRoot,
        yY = (null == VY ? void 0 : VY.prototype) ? Object.getOwnPropertyDescriptor(null == VY ? void 0 : VY.prototype, "adoptedStyleSheets") : void 0;
      return null !== BY && -1 !== BY && VY && yY ? (Object.defineProperty(QY, "adoptedStyleSheets", {
        configurable: yY.configurable,
        enumerable: yY.enumerable,
        get() {
          var YY;
          return null == (YY = yY.get) ? void 0 : YY.call(this)
        },
        set(YY) {
          var QY;
          const bY = null == (QY = yY.set) ? void 0 : QY.call(this, YY);
          if (null !== BY && -1 !== BY) try {
            lY.adoptStyleSheets(YY, BY)
          } catch (HY) {}
          return bY
        }
      }), Iq((() => {
        Object.defineProperty(QY, "adoptedStyleSheets", {
          configurable: yY.configurable,
          enumerable: yY.enumerable,
          get: yY.get,
          set: yY.set
        })
      }))) : () => {}
    }

    function YB(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const bY = YY.doc.defaultView;
      if (!bY) return () => {};
      let lY;
      ! function(YY, QY) {
        const {
          mutationCb: bY,
          mousemoveCb: lY,
          mouseInteractionCb: HY,
          scrollCb: vY,
          viewportResizeCb: qY,
          inputCb: BY,
          mediaInteractionCb: VY,
          styleSheetRuleCb: yY,
          styleDeclarationCb: pY,
          canvasMutationCb: ZY,
          fontCb: fY,
          selectionCb: CY,
          customElementCb: oY
        } = YY;
        YY.mutationCb = function() {
          QY.mutation && QY.mutation(...arguments), bY(...arguments)
        }, YY.mousemoveCb = function() {
          QY.mousemove && QY.mousemove(...arguments), lY(...arguments)
        }, YY.mouseInteractionCb = function() {
          QY.mouseInteraction && QY.mouseInteraction(...arguments), HY(...arguments)
        }, YY.scrollCb = function() {
          QY.scroll && QY.scroll(...arguments), vY(...arguments)
        }, YY.viewportResizeCb = function() {
          QY.viewportResize && QY.viewportResize(...arguments), qY(...arguments)
        }, YY.inputCb = function() {
          QY.input && QY.input(...arguments), BY(...arguments)
        }, YY.mediaInteractionCb = function() {
          QY.mediaInteaction && QY.mediaInteaction(...arguments), VY(...arguments)
        }, YY.styleSheetRuleCb = function() {
          QY.styleSheetRule && QY.styleSheetRule(...arguments), yY(...arguments)
        }, YY.styleDeclarationCb = function() {
          QY.styleDeclaration && QY.styleDeclaration(...arguments), pY(...arguments)
        }, YY.canvasMutationCb = function() {
          QY.canvasMutation && QY.canvasMutation(...arguments), ZY(...arguments)
        }, YY.fontCb = function() {
          QY.font && QY.font(...arguments), fY(...arguments)
        }, YY.selectionCb = function() {
          QY.selection && QY.selection(...arguments), CY(...arguments)
        }, YY.customElementCb = function() {
          QY.customElement && QY.customElement(...arguments), oY(...arguments)
        }
      }(YY, QY);
      let HY = () => {};
      YY.recordDOM && ([lY, HY] = Mq(YY, YY.doc));
      const vY = function(YY) {
          let {
            mousemoveCb: QY,
            sampling: bY,
            doc: lY,
            mirror: HY
          } = YY;
          if (!1 === bY.mousemove) return () => {};
          const vY = "number" === typeof bY.mousemove ? bY.mousemove : 50,
            qY = "number" === typeof bY.mousemoveCallback ? bY.mousemoveCallback : 500;
          let BY, VY = [];
          const yY = Qq(Iq((YY => {
              const bY = Date.now() - BY;
              QY(VY.map((YY => (YY.timeOffset -= bY, YY))), YY), VY = [], BY = null
            })), qY),
            pY = Iq(Qq(Iq((YY => {
              const QY = nq(YY),
                {
                  clientX: bY,
                  clientY: lY
                } = Zq(YY) ? YY.changedTouches[0] : YY;
              BY || (BY = Tv()), VY.push({
                x: bY,
                y: lY,
                id: HY.getId(QY),
                timeOffset: Tv() - BY
              }), yY("undefined" !== typeof DragEvent && YY instanceof DragEvent ? hq.Drag : YY instanceof MouseEvent ? hq.MouseMove : hq.TouchMove)
            })), vY, {
              trailing: !1
            })),
            ZY = [Jv("mousemove", pY, lY), Jv("touchmove", pY, lY), Jv("drag", pY, lY)];
          return Iq((() => {
            ZY.forEach((YY => YY()))
          }))
        }(YY),
        qY = aq(YY),
        BY = Xq(YY),
        VY = function(YY, QY) {
          let {
            viewportResizeCb: bY
          } = YY, {
            win: lY
          } = QY, HY = -1, vY = -1;
          return Jv("resize", Iq(Qq(Iq((() => {
            const YY = Hq(),
              QY = vq();
            HY === YY && vY === QY || (bY({
              width: Number(QY),
              height: Number(YY)
            }), HY = YY, vY = QY)
          })), 200)), lY)
        }(YY, {
          win: bY
        }),
        yY = function(YY) {
          let {
            inputCb: QY,
            doc: bY,
            mirror: lY,
            blockClass: HY,
            blockSelector: vY,
            ignoreClass: qY,
            ignoreSelector: BY,
            maskInputOptions: VY,
            maskInputFn: yY,
            sampling: pY,
            userTriggeredOnInput: ZY
          } = YY;

          function fY(YY) {
            let QY = nq(YY);
            const lY = YY.isTrusted,
              pY = QY && QY.tagName;
            if (QY && "OPTION" === pY && (QY = Sv.parentElement(QY)), !QY || !pY || Tq.indexOf(pY) < 0 || Bq(QY, HY, vY, !0)) return;
            if (QY.classList.contains(qY) || BY && QY.matches(BY)) return;
            let fY = QY.value,
              oY = !1;
            const FY = dY(QY) || "";
            "radio" === FY || "checkbox" === FY ? oY = QY.checked : (VY[pY.toLowerCase()] || VY[FY]) && (fY = cY({
              element: QY,
              maskInputOptions: VY,
              tagName: pY,
              type: FY,
              value: fY,
              maskInputFn: yY
            })), CY(QY, ZY ? {
              text: fY,
              isChecked: oY,
              userTriggered: lY
            } : {
              text: fY,
              isChecked: oY
            });
            const xY = QY.name;
            "radio" === FY && xY && oY && bY.querySelectorAll(`input[type="radio"][name="${xY}"]`).forEach((YY => {
              if (YY !== QY) {
                const QY = YY.value;
                CY(YY, ZY ? {
                  text: QY,
                  isChecked: !oY,
                  userTriggered: !1
                } : {
                  text: QY,
                  isChecked: !oY
                })
              }
            }))
          }

          function CY(YY, bY) {
            const HY = Rq.get(YY);
            if (!HY || HY.text !== bY.text || HY.isChecked !== bY.isChecked) {
              Rq.set(YY, bY);
              const HY = lY.getId(YY);
              Iq(QY)({
                ...bY,
                id: HY
              })
            }
          }
          const oY = ("last" === pY.input ? ["change"] : ["input", "change"]).map((YY => Jv(YY, Iq(fY), bY))),
            FY = bY.defaultView;
          if (!FY) return () => {
            oY.forEach((YY => YY()))
          };
          const xY = FY.Object.getOwnPropertyDescriptor(FY.HTMLInputElement.prototype, "value"),
            KY = [
              [FY.HTMLInputElement.prototype, "value"],
              [FY.HTMLInputElement.prototype, "checked"],
              [FY.HTMLSelectElement.prototype, "value"],
              [FY.HTMLTextAreaElement.prototype, "value"],
              [FY.HTMLSelectElement.prototype, "selectedIndex"],
              [FY.HTMLOptionElement.prototype, "selected"]
            ];
          return xY && xY.set && oY.push(...KY.map((YY => bq(YY[0], YY[1], {
            set() {
              Iq(fY)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, FY)))), Iq((() => {
            oY.forEach((YY => YY()))
          }))
        }(YY),
        pY = function(YY) {
          let {
            mediaInteractionCb: QY,
            blockClass: bY,
            blockSelector: lY,
            mirror: HY,
            sampling: vY,
            doc: qY
          } = YY;
          const BY = Iq((YY => Qq(Iq((vY => {
              const qY = nq(vY);
              if (!qY || Bq(qY, bY, lY, !0)) return;
              const {
                currentTime: BY,
                volume: VY,
                muted: yY,
                playbackRate: pY,
                loop: ZY
              } = qY;
              QY({
                type: YY,
                id: HY.getId(qY),
                currentTime: BY,
                volume: VY,
                muted: yY,
                playbackRate: pY,
                loop: ZY
              })
            })), vY.media || 500))),
            VY = [Jv("play", BY(zq.Play), qY), Jv("pause", BY(zq.Pause), qY), Jv("seeked", BY(zq.Seeked), qY), Jv("volumechange", BY(zq.VolumeChange), qY), Jv("ratechange", BY(zq.RateChange), qY)];
          return Iq((() => {
            VY.forEach((YY => YY()))
          }))
        }(YY);
      let ZY = () => {},
        fY = () => {},
        CY = () => {},
        oY = () => {};
      YY.recordDOM && (ZY = function(YY, QY) {
        let {
          styleSheetRuleCb: bY,
          mirror: lY,
          stylesheetManager: HY
        } = YY, {
          win: vY
        } = QY;
        if (!vY.CSSStyleSheet || !vY.CSSStyleSheet.prototype) return () => {};
        const qY = vY.CSSStyleSheet.prototype.insertRule;
        vY.CSSStyleSheet.prototype.insertRule = new Proxy(qY, {
          apply: Iq(((YY, QY, vY) => {
            const [qY, BY] = vY, {
              id: VY,
              styleId: yY
            } = Jq(QY, lY, HY.styleMirror);
            return (VY && -1 !== VY || yY && -1 !== yY) && bY({
              id: VY,
              styleId: yY,
              adds: [{
                rule: qY,
                index: BY
              }]
            }), YY.apply(QY, vY)
          }))
        }), vY.CSSStyleSheet.prototype.addRule = function(YY, QY) {
          let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const lY = `${YY} { ${QY} }`;
          return vY.CSSStyleSheet.prototype.insertRule.apply(this, [lY, bY])
        };
        const BY = vY.CSSStyleSheet.prototype.deleteRule;
        let VY, yY;
        vY.CSSStyleSheet.prototype.deleteRule = new Proxy(BY, {
          apply: Iq(((YY, QY, vY) => {
            const [qY] = vY, {
              id: BY,
              styleId: VY
            } = Jq(QY, lY, HY.styleMirror);
            return (BY && -1 !== BY || VY && -1 !== VY) && bY({
              id: BY,
              styleId: VY,
              removes: [{
                index: qY
              }]
            }), YY.apply(QY, vY)
          }))
        }), vY.CSSStyleSheet.prototype.removeRule = function(YY) {
          return vY.CSSStyleSheet.prototype.deleteRule.apply(this, [YY])
        }, vY.CSSStyleSheet.prototype.replace && (VY = vY.CSSStyleSheet.prototype.replace, vY.CSSStyleSheet.prototype.replace = new Proxy(VY, {
          apply: Iq(((YY, QY, vY) => {
            const [qY] = vY, {
              id: BY,
              styleId: VY
            } = Jq(QY, lY, HY.styleMirror);
            return (BY && -1 !== BY || VY && -1 !== VY) && bY({
              id: BY,
              styleId: VY,
              replace: qY
            }), YY.apply(QY, vY)
          }))
        })), vY.CSSStyleSheet.prototype.replaceSync && (yY = vY.CSSStyleSheet.prototype.replaceSync, vY.CSSStyleSheet.prototype.replaceSync = new Proxy(yY, {
          apply: Iq(((YY, QY, vY) => {
            const [qY] = vY, {
              id: BY,
              styleId: VY
            } = Jq(QY, lY, HY.styleMirror);
            return (BY && -1 !== BY || VY && -1 !== VY) && bY({
              id: BY,
              styleId: VY,
              replaceSync: qY
            }), YY.apply(QY, vY)
          }))
        }));
        const pY = {};
        bB("CSSGroupingRule") ? pY.CSSGroupingRule = vY.CSSGroupingRule : (bB("CSSMediaRule") && (pY.CSSMediaRule = vY.CSSMediaRule), bB("CSSConditionRule") && (pY.CSSConditionRule = vY.CSSConditionRule), bB("CSSSupportsRule") && (pY.CSSSupportsRule = vY.CSSSupportsRule));
        const ZY = {};
        return Object.entries(pY).forEach((YY => {
          let [QY, vY] = YY;
          ZY[QY] = {
            insertRule: vY.prototype.insertRule,
            deleteRule: vY.prototype.deleteRule
          }, vY.prototype.insertRule = new Proxy(ZY[QY].insertRule, {
            apply: Iq(((YY, QY, vY) => {
              const [qY, BY] = vY, {
                id: VY,
                styleId: yY
              } = Jq(QY.parentStyleSheet, lY, HY.styleMirror);
              return (VY && -1 !== VY || yY && -1 !== yY) && bY({
                id: VY,
                styleId: yY,
                adds: [{
                  rule: qY,
                  index: [...Sq(QY), BY || 0]
                }]
              }), YY.apply(QY, vY)
            }))
          }), vY.prototype.deleteRule = new Proxy(ZY[QY].deleteRule, {
            apply: Iq(((YY, QY, vY) => {
              const [qY] = vY, {
                id: BY,
                styleId: VY
              } = Jq(QY.parentStyleSheet, lY, HY.styleMirror);
              return (BY && -1 !== BY || VY && -1 !== VY) && bY({
                id: BY,
                styleId: VY,
                removes: [{
                  index: [...Sq(QY), qY]
                }]
              }), YY.apply(QY, vY)
            }))
          })
        })), Iq((() => {
          vY.CSSStyleSheet.prototype.insertRule = qY, vY.CSSStyleSheet.prototype.deleteRule = BY, VY && (vY.CSSStyleSheet.prototype.replace = VY), yY && (vY.CSSStyleSheet.prototype.replaceSync = yY), Object.entries(pY).forEach((YY => {
            let [QY, bY] = YY;
            bY.prototype.insertRule = ZY[QY].insertRule, bY.prototype.deleteRule = ZY[QY].deleteRule
          }))
        }))
      }(YY, {
        win: bY
      }), fY = kq(YY, YY.doc), CY = function(YY, QY) {
        let {
          styleDeclarationCb: bY,
          mirror: lY,
          ignoreCSSAttributes: HY,
          stylesheetManager: vY
        } = YY, {
          win: qY
        } = QY;
        const BY = qY.CSSStyleDeclaration.prototype.setProperty;
        qY.CSSStyleDeclaration.prototype.setProperty = new Proxy(BY, {
          apply: Iq(((YY, QY, qY) => {
            var VY;
            const [yY, pY, ZY] = qY;
            if (HY.has(yY)) return BY.apply(QY, [yY, pY, ZY]);
            const {
              id: fY,
              styleId: CY
            } = Jq(null == (VY = QY.parentRule) ? void 0 : VY.parentStyleSheet, lY, vY.styleMirror);
            return (fY && -1 !== fY || CY && -1 !== CY) && bY({
              id: fY,
              styleId: CY,
              set: {
                property: yY,
                value: pY,
                priority: ZY
              },
              index: Sq(QY.parentRule)
            }), YY.apply(QY, qY)
          }))
        });
        const VY = qY.CSSStyleDeclaration.prototype.removeProperty;
        return qY.CSSStyleDeclaration.prototype.removeProperty = new Proxy(VY, {
          apply: Iq(((YY, QY, qY) => {
            var BY;
            const [yY] = qY;
            if (HY.has(yY)) return VY.apply(QY, [yY]);
            const {
              id: pY,
              styleId: ZY
            } = Jq(null == (BY = QY.parentRule) ? void 0 : BY.parentStyleSheet, lY, vY.styleMirror);
            return (pY && -1 !== pY || ZY && -1 !== ZY) && bY({
              id: pY,
              styleId: ZY,
              remove: {
                property: yY
              },
              index: Sq(QY.parentRule)
            }), YY.apply(QY, qY)
          }))
        }), Iq((() => {
          qY.CSSStyleDeclaration.prototype.setProperty = BY, qY.CSSStyleDeclaration.prototype.removeProperty = VY
        }))
      }(YY, {
        win: bY
      }), YY.collectFonts && (oY = function(YY) {
        let {
          fontCb: QY,
          doc: bY
        } = YY;
        const lY = bY.defaultView;
        if (!lY) return () => {};
        const HY = [],
          vY = new WeakMap,
          qY = lY.FontFace;
        lY.FontFace = function(YY, QY, bY) {
          const lY = new qY(YY, QY, bY);
          return vY.set(lY, {
            family: YY,
            buffer: "string" !== typeof QY,
            descriptors: bY,
            fontSource: "string" === typeof QY ? QY : JSON.stringify(Array.from(new Uint8Array(QY)))
          }), lY
        };
        const BY = Rv(bY.fonts, "add", (function(YY) {
          return function(bY) {
            return setTimeout(Iq((() => {
              const YY = vY.get(bY);
              YY && (QY(YY), vY.delete(bY))
            })), 0), YY.apply(this, [bY])
          }
        }));
        return HY.push((() => {
          lY.FontFace = qY
        })), HY.push(BY), Iq((() => {
          HY.forEach((YY => YY()))
        }))
      }(YY)));
      const FY = function(YY) {
          const {
            doc: QY,
            mirror: bY,
            blockClass: lY,
            blockSelector: HY,
            selectionCb: vY
          } = YY;
          let qY = !0;
          const BY = Iq((() => {
            const YY = QY.getSelection();
            if (!YY || qY && (null == YY ? void 0 : YY.isCollapsed)) return;
            qY = YY.isCollapsed || !1;
            const BY = [],
              VY = YY.rangeCount || 0;
            for (let QY = 0; QY < VY; QY++) {
              const vY = YY.getRangeAt(QY),
                {
                  startContainer: qY,
                  startOffset: VY,
                  endContainer: yY,
                  endOffset: pY
                } = vY;
              Bq(qY, lY, HY, !0) || Bq(yY, lY, HY, !0) || BY.push({
                start: bY.getId(qY),
                startOffset: VY,
                end: bY.getId(yY),
                endOffset: pY
              })
            }
            vY({
              TZ: BY
            })
          }));
          return BY(), Jv("selectionchange", BY)
        }(YY),
        xY = function(YY) {
          let {
            doc: QY,
            customElementCb: bY
          } = YY;
          const lY = QY.defaultView;
          return lY && lY.customElements ? Rv(lY.customElements, "define", (function(YY) {
            return function(QY, lY, HY) {
              try {
                bY({
                  define: {
                    name: QY
                  }
                })
              } catch (vY) {
                console.warn(`Custom element callback failed for ${QY}`)
              }
              return YY.apply(this, [QY, lY, HY])
            }
          })) : () => {}
        }(YY),
        KY = [];
      for (const eY of YY.plugins) KY.push(eY.observer(eY.callback, bY, eY.options));
      return Iq((() => {
        sq.forEach((YY => YY.reset())), null == lY || lY.disconnect(), HY(), vY(), qY(), BY(), VY(), yY(), pY(), ZY(), fY(), CY(), oY(), FY(), xY(), KY.forEach((YY => YY()))
      }))
    }

    function QB(YY) {
      return "undefined" !== typeof window[YY]
    }

    function bB(YY) {
      return Boolean("undefined" !== typeof window[YY] && window[YY].prototype && "insertRule" in window[YY].prototype && "deleteRule" in window[YY].prototype)
    }
    class lB {
      constructor(YY) {
        vY(this, "iframeIdToRemoteIdMap", new WeakMap), vY(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = YY
      }
      getId(YY, QY, bY, lY) {
        const HY = bY || this.getIdToRemoteIdMap(YY),
          vY = lY || this.getRemoteIdToIdMap(YY);
        let qY = HY.get(QY);
        return qY || (qY = this.generateIdFn(), HY.set(QY, qY), vY.set(qY, QY)), qY
      }
      getIds(YY, QY) {
        const bY = this.getIdToRemoteIdMap(YY),
          lY = this.getRemoteIdToIdMap(YY);
        return QY.map((QY => this.getId(YY, QY, bY, lY)))
      }
      getRemoteId(YY, QY, bY) {
        const lY = bY || this.getRemoteIdToIdMap(YY);
        if ("number" !== typeof QY) return QY;
        const HY = lY.get(QY);
        return HY || -1
      }
      getRemoteIds(YY, QY) {
        const bY = this.getRemoteIdToIdMap(YY);
        return QY.map((QY => this.getRemoteId(YY, QY, bY)))
      }
      reset(YY) {
        if (!YY) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(YY), this.iframeRemoteIdToIdMap.delete(YY)
      }
      getIdToRemoteIdMap(YY) {
        let QY = this.iframeIdToRemoteIdMap.get(YY);
        return QY || (QY = new Map, this.iframeIdToRemoteIdMap.set(YY, QY)), QY
      }
      getRemoteIdToIdMap(YY) {
        let QY = this.iframeRemoteIdToIdMap.get(YY);
        return QY || (QY = new Map, this.iframeRemoteIdToIdMap.set(YY, QY)), QY
      }
    }
    class HB {
      constructor(YY) {
        vY(this, "iframes", new WeakMap), vY(this, "crossOriginIframeMap", new WeakMap), vY(this, "crossOriginIframeMirror", new lB(MY)), vY(this, "crossOriginIframeStyleMirror"), vY(this, "crossOriginIframeRootIdMap", new WeakMap), vY(this, "mirror"), vY(this, "mutationCb"), vY(this, "wrappedEmit"), vY(this, "loadListener"), vY(this, "stylesheetManager"), vY(this, "recordCrossOriginIframes"), this.mutationCb = YY.mutationCb, this.wrappedEmit = YY.wrappedEmit, this.stylesheetManager = YY.stylesheetManager, this.recordCrossOriginIframes = YY.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new lB(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = YY.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(YY) {
        this.iframes.set(YY, !0), YY.contentWindow && this.crossOriginIframeMap.set(YY.contentWindow, YY)
      }
      addLoadListener(YY) {
        this.loadListener = YY
      }
      attachIframe(YY, QY) {
        var bY, lY;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(YY),
            nextId: null,
            node: QY
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (bY = YY.contentWindow) || bY.addEventListener("message", this.handleMessage.bind(this))), null == (lY = this.loadListener) || lY.call(this, YY), YY.contentDocument && YY.contentDocument.adoptedStyleSheets && YY.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(YY.contentDocument.adoptedStyleSheets, this.mirror.getId(YY.contentDocument))
      }
      handleMessage(YY) {
        const QY = YY;
        if ("rrweb" !== QY.data.type || QY.origin !== QY.data.origin) return;
        if (!YY.source) return;
        const bY = this.crossOriginIframeMap.get(YY.source);
        if (!bY) return;
        const lY = this.transformCrossOriginEvent(bY, QY.data.event);
        lY && this.wrappedEmit(lY, QY.data.isCheckout)
      }
      transformCrossOriginEvent(YY, QY) {
        var bY;
        switch (QY.type) {
          case cq.FullSnapshot: {
            this.crossOriginIframeMirror.reset(YY), this.crossOriginIframeStyleMirror.reset(YY), this.replaceIdOnNode(QY.data.node, YY);
            const bY = QY.data.node.id;
            return this.crossOriginIframeRootIdMap.set(YY, bY), this.patchRootIdOnNode(QY.data.node, bY), {
              timestamp: QY.timestamp,
              type: cq.IncrementalSnapshot,
              data: {
                source: hq.Mutation,
                adds: [{
                  parentId: this.mirror.getId(YY),
                  nextId: null,
                  node: QY.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case cq.Meta:
          case cq.Load:
          case cq.DomContentLoaded:
            return !1;
          case cq.Plugin:
            return QY;
          case cq.Custom:
            return this.replaceIds(QY.data.payload, YY, ["id", "parentId", "previousId", "nextId"]), QY;
          case cq.IncrementalSnapshot:
            switch (QY.data.source) {
              case hq.Mutation:
                return QY.data.adds.forEach((QY => {
                  this.replaceIds(QY, YY, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(QY.node, YY);
                  const bY = this.crossOriginIframeRootIdMap.get(YY);
                  bY && this.patchRootIdOnNode(QY.node, bY)
                })), QY.data.removes.forEach((QY => {
                  this.replaceIds(QY, YY, ["parentId", "id"])
                })), QY.data.attributes.forEach((QY => {
                  this.replaceIds(QY, YY, ["id"])
                })), QY.data.texts.forEach((QY => {
                  this.replaceIds(QY, YY, ["id"])
                })), QY;
              case hq.Drag:
              case hq.TouchMove:
              case hq.MouseMove:
                return QY.data.positions.forEach((QY => {
                  this.replaceIds(QY, YY, ["id"])
                })), QY;
              case hq.ViewportResize:
                return !1;
              case hq.MediaInteraction:
              case hq.MouseInteraction:
              case hq.Scroll:
              case hq.CanvasMutation:
              case hq.Input:
                return this.replaceIds(QY.data, YY, ["id"]), QY;
              case hq.StyleSheetRule:
              case hq.StyleDeclaration:
                return this.replaceIds(QY.data, YY, ["id"]), this.replaceStyleIds(QY.data, YY, ["styleId"]), QY;
              case hq.Font:
                return QY;
              case hq.Selection:
                return QY.data.TZ.forEach((QY => {
                  this.replaceIds(QY, YY, ["start", "end"])
                })), QY;
              case hq.AdoptedStyleSheet:
                return this.replaceIds(QY.data, YY, ["id"]), this.replaceStyleIds(QY.data, YY, ["styleIds"]), null == (bY = QY.data.styles) || bY.forEach((QY => {
                  this.replaceStyleIds(QY, YY, ["styleId"])
                })), QY
            }
        }
        return !1
      }
      replace(YY, QY, bY, lY) {
        for (const HY of lY)(Array.isArray(QY[HY]) || "number" === typeof QY[HY]) && (Array.isArray(QY[HY]) ? QY[HY] = YY.getIds(bY, QY[HY]) : QY[HY] = YY.getId(bY, QY[HY]));
        return QY
      }
      replaceIds(YY, QY, bY) {
        return this.replace(this.crossOriginIframeMirror, YY, QY, bY)
      }
      replaceStyleIds(YY, QY, bY) {
        return this.replace(this.crossOriginIframeStyleMirror, YY, QY, bY)
      }
      replaceIdOnNode(YY, QY) {
        this.replaceIds(YY, QY, ["id", "rootId"]), "childNodes" in YY && YY.childNodes.forEach((YY => {
          this.replaceIdOnNode(YY, QY)
        }))
      }
      patchRootIdOnNode(YY, QY) {
        YY.type === uq.Document || YY.rootId || (YY.rootId = QY), "childNodes" in YY && YY.childNodes.forEach((YY => {
          this.patchRootIdOnNode(YY, QY)
        }))
      }
    }
    class vB {
      constructor(YY) {
        vY(this, "shadowDoms", new WeakSet), vY(this, "mutationCb"), vY(this, "scrollCb"), vY(this, "bypassOptions"), vY(this, "mirror"), vY(this, "restoreHandlers", []), this.mutationCb = YY.mutationCb, this.scrollCb = YY.scrollCb, this.bypassOptions = YY.bypassOptions, this.mirror = YY.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(YY, QY) {
        if (!LY(YY)) return;
        if (this.shadowDoms.has(YY)) return;
        this.shadowDoms.add(YY);
        const [bY] = Mq({
          ...this.bypassOptions,
          doc: QY,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, YY);
        this.restoreHandlers.push((() => bY.disconnect())), this.restoreHandlers.push(Xq({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: YY,
          mirror: this.mirror
        })), setTimeout((() => {
          YY.adoptedStyleSheets && YY.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(YY.adoptedStyleSheets, this.mirror.getId(Sv.host(YY))), this.restoreHandlers.push(kq({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, YY))
        }), 0)
      }
      observeAttachShadow(YY) {
        YY.contentWindow && YY.contentDocument && this.patchAttachShadow(YY.contentWindow.Element, YY.contentDocument)
      }
      patchAttachShadow(YY, QY) {
        const bY = this;
        this.restoreHandlers.push(Rv(YY.prototype, "attachShadow", (function(YY) {
          return function(lY) {
            const HY = YY.call(this, lY),
              vY = Sv.shadowRoot(this);
            return vY && jq(this) && bY.addShadowRoot(vY, QY), HY
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((YY => {
          try {
            YY()
          } catch (QY) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var qB = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", BB = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), VB = 0; VB < 64; VB++) BB[qB.charCodeAt(VB)] = VB;
    const yB = new Map;
    const pB = (YY, QY, bY) => {
      if (!YY || !CB(YY, QY) && "object" !== typeof YY) return;
      const lY = function(YY, QY) {
        let bY = yB.get(YY);
        return bY || (bY = new Map, yB.set(YY, bY)), bY.has(QY) || bY.set(QY, []), bY.get(QY)
      }(bY, YY.constructor.name);
      let HY = lY.indexOf(YY);
      return -1 === HY && (HY = lY.length, lY.push(YY)), HY
    };

    function ZB(YY, QY, bY) {
      if (YY instanceof Array) return YY.map((YY => ZB(YY, QY, bY)));
      if (null === YY) return YY;
      if (YY instanceof Float32Array || YY instanceof Float64Array || YY instanceof Int32Array || YY instanceof Uint32Array || YY instanceof Uint8Array || YY instanceof Uint16Array || YY instanceof Int16Array || YY instanceof Int8Array || YY instanceof Uint8ClampedArray) {
        return {
          rr_type: YY.constructor.name,
          args: [Object.values(YY)]
        }
      }
      if (YY instanceof ArrayBuffer) {
        return {
          rr_type: YY.constructor.name,
          base64: function(YY) {
            var QY, bY = new Uint8Array(YY),
              lY = bY.length,
              HY = "";
            for (QY = 0; QY < lY; QY += 3) HY += qB[bY[QY] >> 2], HY += qB[(3 & bY[QY]) << 4 | bY[QY + 1] >> 4], HY += qB[(15 & bY[QY + 1]) << 2 | bY[QY + 2] >> 6], HY += qB[63 & bY[QY + 2]];
            return lY % 3 === 2 ? HY = HY.substring(0, HY.length - 1) + "=" : lY % 3 === 1 && (HY = HY.substring(0, HY.length - 2) + "=="), HY
          }(YY)
        }
      }
      if (YY instanceof DataView) {
        return {
          rr_type: YY.constructor.name,
          args: [ZB(YY.buffer, QY, bY), YY.byteOffset, YY.byteLength]
        }
      }
      if (YY instanceof HTMLImageElement) {
        const QY = YY.constructor.name,
          {
            src: bY
          } = YY;
        return {
          rr_type: QY,
          src: bY
        }
      }
      if (YY instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: YY.toDataURL()
        }
      }
      if (YY instanceof ImageData) {
        return {
          rr_type: YY.constructor.name,
          args: [ZB(YY.data, QY, bY), YY.width, YY.height]
        }
      }
      if (CB(YY, QY) || "object" === typeof YY) {
        return {
          rr_type: YY.constructor.name,
          index: pB(YY, QY, bY)
        }
      }
      return YY
    }
    const fB = (YY, QY, bY) => YY.map((YY => ZB(YY, QY, bY))),
      CB = (YY, QY) => {
        const bY = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((YY => "function" === typeof QY[YY]));
        return Boolean(bY.find((bY => YY instanceof QY[bY])))
      };

    function oB(YY, QY, bY, lY) {
      const HY = [];
      try {
        const vY = Rv(YY.HTMLCanvasElement.prototype, "getContext", (function(YY) {
          return function(HY) {
            for (var vY = arguments.length, qY = new Array(vY > 1 ? vY - 1 : 0), BY = 1; BY < vY; BY++) qY[BY - 1] = arguments[BY];
            if (!Bq(this, QY, bY, !0)) {
              const YY = function(YY) {
                return "experimental-webgl" === YY ? "webgl" : YY
              }(HY);
              if ("__context" in this || (this.__context = YY), lY && ["webgl", "webgl2"].includes(YY))
                if (qY[0] && "object" === typeof qY[0]) {
                  const YY = qY[0];
                  YY.preserveDrawingBuffer || (YY.preserveDrawingBuffer = !0)
                } else qY.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return YY.apply(this, [HY, ...qY])
          }
        }));
        HY.push(vY)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        HY.forEach((YY => YY()))
      }
    }

    function FB(YY, QY, bY, lY, HY, vY) {
      const qY = [],
        BY = Object.getOwnPropertyNames(YY);
      for (const VY of BY)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(VY)) try {
          if ("function" !== typeof YY[VY]) continue;
          const BY = Rv(YY, VY, (function(YY) {
            return function() {
              for (var qY = arguments.length, BY = new Array(qY), yY = 0; yY < qY; yY++) BY[yY] = arguments[yY];
              const pY = YY.apply(this, BY);
              if (pB(pY, vY, this), "tagName" in this.canvas && !Bq(this.canvas, lY, HY, !0)) {
                const YY = fB(BY, vY, this),
                  lY = {
                    type: QY,
                    property: VY,
                    args: YY
                  };
                bY(this.canvas, lY)
              }
              return pY
            }
          }));
          qY.push(BY)
        } catch {
          const lY = bq(YY, VY, {
            set(YY) {
              bY(this.canvas, {
                type: QY,
                property: VY,
                args: [YY],
                setter: !0
              })
            }
          });
          qY.push(lY)
        }
      return qY
    }
    const xB = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      KB = "undefined" !== typeof self && self.Blob && new Blob([xB], {
        type: "text/javascript;charset=utf-8"
      });

    function eB(YY) {
      let QY;
      try {
        if (QY = KB && (self.URL || self.webkitURL).createObjectURL(KB), !QY) throw "";
        const bY = new Worker(QY, {
          name: null == YY ? void 0 : YY.name
        });
        return bY.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(QY)
        })), bY
      } catch (bY) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(xB), {
          name: null == YY ? void 0 : YY.name
        })
      } finally {
        QY && (self.URL || self.webkitURL).revokeObjectURL(QY)
      }
    }
    class DB {
      constructor(YY) {
        vY(this, "pendingCanvasMutations", new Map), vY(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), vY(this, "mirror"), vY(this, "mutationCb"), vY(this, "resetObservers"), vY(this, "frozen", !1), vY(this, "locked", !1), vY(this, "processMutation", ((YY, QY) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(YY) || this.pendingCanvasMutations.set(YY, []), this.pendingCanvasMutations.get(YY).push(QY)
        }));
        const {
          sampling: QY = "all",
          win: bY,
          blockClass: lY,
          blockSelector: HY,
          recordCanvas: qY,
          dataURLOptions: BY
        } = YY;
        this.mutationCb = YY.mutationCb, this.mirror = YY.mirror, qY && "all" === QY && this.initCanvasMutationObserver(bY, lY, HY), qY && "number" === typeof QY && this.initCanvasFPSObserver(QY, bY, lY, HY, {
          dataURLOptions: BY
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
      initCanvasFPSObserver(YY, QY, bY, lY, HY) {
        const vY = oB(QY, bY, lY, !0),
          qY = new Map,
          BY = new eB;
        BY.onmessage = YY => {
          const {
            id: QY
          } = YY.data;
          if (qY.set(QY, !1), !("base64" in YY.data)) return;
          const {
            base64: bY,
            type: lY,
            width: HY,
            height: vY
          } = YY.data;
          this.mutationCb({
            id: QY,
            type: gq["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, HY, vY]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: bY
                  }],
                  type: lY
                }]
              }, 0, 0]
            }]
          })
        };
        const VY = 1e3 / YY;
        let yY, pY = 0;
        const ZY = YY => {
          pY && YY - pY < VY || (pY = YY, (() => {
            const YY = [];
            return QY.document.querySelectorAll("canvas").forEach((QY => {
              Bq(QY, bY, lY, !0) || YY.push(QY)
            })), YY
          })().forEach((async YY => {
            var QY;
            const bY = this.mirror.getId(YY);
            if (qY.get(bY)) return;
            if (0 === YY.width || 0 === YY.height) return;
            if (qY.set(bY, !0), ["webgl", "webgl2"].includes(YY.__context)) {
              const bY = YY.getContext(YY.__context);
              !1 === (null == (QY = null == bY ? void 0 : bY.getContextAttributes()) ? void 0 : QY.preserveDrawingBuffer) && bY.clear(bY.COLOR_BUFFER_BIT)
            }
            const lY = await createImageBitmap(YY);
            BY.postMessage({
              id: bY,
              bitmap: lY,
              width: YY.width,
              height: YY.height,
              dataURLOptions: HY.dataURLOptions
            }, [lY])
          }))), yY = requestAnimationFrame(ZY)
        };
        yY = requestAnimationFrame(ZY), this.resetObservers = () => {
          vY(), cancelAnimationFrame(yY)
        }
      }
      initCanvasMutationObserver(YY, QY, bY) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const lY = oB(YY, QY, bY, !1),
          HY = function(YY, QY, bY, lY) {
            const HY = [],
              vY = Object.getOwnPropertyNames(QY.CanvasRenderingContext2D.prototype);
            for (const qY of vY) try {
              if ("function" !== typeof QY.CanvasRenderingContext2D.prototype[qY]) continue;
              const vY = Rv(QY.CanvasRenderingContext2D.prototype, qY, (function(HY) {
                return function() {
                  for (var vY = arguments.length, BY = new Array(vY), VY = 0; VY < vY; VY++) BY[VY] = arguments[VY];
                  return Bq(this.canvas, bY, lY, !0) || setTimeout((() => {
                    const bY = fB(BY, QY, this);
                    YY(this.canvas, {
                      type: gq["2D"],
                      property: qY,
                      args: bY
                    })
                  }), 0), HY.apply(this, BY)
                }
              }));
              HY.push(vY)
            } catch {
              const bY = bq(QY.CanvasRenderingContext2D.prototype, qY, {
                set(QY) {
                  YY(this.canvas, {
                    type: gq["2D"],
                    property: qY,
                    args: [QY],
                    setter: !0
                  })
                }
              });
              HY.push(bY)
            }
            return () => {
              HY.forEach((YY => YY()))
            }
          }(this.processMutation.bind(this), YY, QY, bY),
          vY = function(YY, QY, bY, lY) {
            const HY = [];
            return "undefined" !== typeof QY.WebGLRenderingContext && HY.push(...FB(QY.WebGLRenderingContext.prototype, gq.WebGL, YY, bY, lY, QY)), "undefined" !== typeof QY.WebGL2RenderingContext && HY.push(...FB(QY.WebGL2RenderingContext.prototype, gq.WebGL2, YY, bY, lY, QY)), () => {
              HY.forEach((YY => YY()))
            }
          }(this.processMutation.bind(this), YY, QY, bY);
        this.resetObservers = () => {
          lY(), HY(), vY()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const YY = QY => {
          this.rafStamps.latestId = QY, requestAnimationFrame(YY)
        };
        requestAnimationFrame(YY)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((YY, QY) => {
          const bY = this.mirror.getId(QY);
          this.flushPendingCanvasMutationFor(QY, bY)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(YY, QY) {
        if (this.frozen || this.locked) return;
        const bY = this.pendingCanvasMutations.get(YY);
        if (!bY || -1 === QY) return;
        const lY = bY.map((YY => {
            const {
              type: QY,
              ...bY
            } = YY;
            return bY
          })),
          {
            type: HY
          } = bY[0];
        this.mutationCb({
          id: QY,
          type: HY,
          commands: lY
        }), this.pendingCanvasMutations.delete(YY)
      }
    }
    class GB {
      constructor(YY) {
        vY(this, "trackedLinkElements", new WeakSet), vY(this, "mutationCb"), vY(this, "adoptedStyleSheetCb"), vY(this, "styleMirror", new Lq), this.mutationCb = YY.mutationCb, this.adoptedStyleSheetCb = YY.adoptedStyleSheetCb
      }
      attachLinkElement(YY, QY) {
        "_cssText" in QY.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: QY.id,
            attributes: QY.attributes
          }]
        }), this.trackLinkElement(YY)
      }
      trackLinkElement(YY) {
        this.trackedLinkElements.has(YY) || (this.trackedLinkElements.add(YY), this.trackStylesheetInLinkElement(YY))
      }
      adoptStyleSheets(YY, QY) {
        if (0 === YY.length) return;
        const bY = {
            id: QY,
            styleIds: []
          },
          lY = [];
        for (const HY of YY) {
          let YY;
          this.styleMirror.has(HY) ? YY = this.styleMirror.getId(HY) : (YY = this.styleMirror.add(HY), lY.push({
            styleId: YY,
            rules: Array.from(HY.rules || CSSRule, ((YY, QY) => ({
              rule: PY(YY, HY.href),
              index: QY
            })))
          })), bY.styleIds.push(YY)
        }
        lY.length > 0 && (bY.styles = lY), this.adoptedStyleSheetCb(bY)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(YY) {}
    }
    class AB {
      constructor() {
        vY(this, "nodeMap", new WeakMap), vY(this, "active", !1)
      }
      inOtherBuffer(YY, QY) {
        const bY = this.nodeMap.get(YY);
        return bY && Array.from(bY).some((YY => YY !== QY))
      }
      add(YY, QY) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(YY, (this.nodeMap.get(YY) || new Set).add(QY))
      }
      destroy() {}
    }
    let LB, mB, PB, rB = !1;
    try {
      if (2 !== Array.from([1], (YY => 2 * YY))[0]) {
        const YY = document.createElement("iframe");
        document.body.appendChild(YY), Array.from = (null == (lY = YY.contentWindow) ? void 0 : lY.Array.from) || Array.from, document.body.removeChild(YY)
      }
    } catch (ZV) {
      console.debug("Unable to override Array.from", ZV)
    }
    const jB = jY();

    function cB() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: QY,
        checkoutEveryNms: bY,
        checkoutEveryNth: lY,
        blockClass: HY = "rr-block",
        blockSelector: vY = null,
        ignoreClass: qY = "rr-ignore",
        ignoreSelector: BY = null,
        maskTextClass: VY = "rr-mask",
        maskTextSelector: yY = null,
        inlineStylesheet: pY = !0,
        maskAllInputs: ZY,
        maskInputOptions: fY,
        slimDOMOptions: CY,
        maskInputFn: oY,
        maskTextFn: FY,
        hooks: xY,
        packFn: KY,
        sampling: eY = {},
        dataURLOptions: DY = {},
        mousemoveWait: GY,
        recordDOM: AY = !0,
        recordCanvas: LY = !1,
        recordCrossOriginIframes: mY = !1,
        recordAfter: PY = ("DOMContentLoaded" === YY.recordAfter ? YY.recordAfter : "load"),
        userTriggeredOnInput: jY = !1,
        collectFonts: cY = !1,
        inlineImages: hY = !1,
        plugins: wY,
        keepIframeSrcFn: dY = () => !1,
        ignoreCSSAttributes: gY = new Set([]),
        errorHandler: zY
      } = YY;
      Nq = zY;
      const iY = !mY || window.parent === window;
      let uY = !1;
      if (!iY) try {
        window.parent.document && (uY = !1)
      } catch (TY) {
        uY = !0
      }
      if (iY && !QY) throw new Error("emit function is required");
      if (!iY && !uY) return () => {};
      void 0 !== GY && void 0 === eY.mousemove && (eY.mousemove = GY), jB.reset();
      const OY = !0 === ZY ? {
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
        } : void 0 !== fY ? fY : {
          password: !0
        },
        WY = BQ(CY);
      let tY;
      fq();
      let EY = 0;
      const UY = YY => {
        for (const QY of wY || []) QY.eventProcessor && (YY = QY.eventProcessor(YY));
        return KY && !uY && (YY = KY(YY)), YY
      };
      LB = (YY, HY) => {
        var vY;
        const qY = YY;
        if (qY.timestamp = Tv(), !(null == (vY = sq[0]) ? void 0 : vY.isFrozen()) || qY.type === cq.FullSnapshot || qY.type === cq.IncrementalSnapshot && qY.data.source === hq.Mutation || sq.forEach((YY => YY.unfreeze())), iY) null == QY || QY(UY(qY), HY);
        else if (uY) {
          const YY = {
            type: "rrweb",
            event: UY(qY),
            origin: window.location.origin,
            isCheckout: HY
          };
          window.parent.postMessage(YY, "*")
        }
        if (qY.type === cq.FullSnapshot) tY = qY, EY = 0;
        else if (qY.type === cq.IncrementalSnapshot) {
          if (qY.data.source === hq.Mutation && qY.data.isAttachIframe) return;
          EY++;
          const YY = lY && EY >= lY,
            QY = bY && qY.timestamp - tY.timestamp > bY;
          (YY || QY) && mB(!0)
        }
      };
      const NY = YY => {
          LB({
            type: cq.IncrementalSnapshot,
            data: {
              source: hq.Mutation,
              ...YY
            }
          })
        },
        IY = YY => LB({
          type: cq.IncrementalSnapshot,
          data: {
            source: hq.Scroll,
            ...YY
          }
        }),
        sY = YY => LB({
          type: cq.IncrementalSnapshot,
          data: {
            source: hq.CanvasMutation,
            ...YY
          }
        }),
        nY = new GB({
          mutationCb: NY,
          adoptedStyleSheetCb: YY => LB({
            type: cq.IncrementalSnapshot,
            data: {
              source: hq.AdoptedStyleSheet,
              ...YY
            }
          })
        }),
        MY = new HB({
          mirror: jB,
          mutationCb: NY,
          stylesheetManager: nY,
          recordCrossOriginIframes: mY,
          wrappedEmit: LB
        });
      for (const rY of wY || []) rY.getMirror && rY.getMirror({
        nodeMirror: jB,
        crossOriginIframeMirror: MY.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: MY.crossOriginIframeStyleMirror
      });
      const aY = new AB;
      PB = new DB({
        recordCanvas: LY,
        mutationCb: sY,
        win: window,
        blockClass: HY,
        blockSelector: vY,
        mirror: jB,
        sampling: eY.canvas,
        dataURLOptions: DY
      });
      const XY = new vB({
        mutationCb: NY,
        scrollCb: IY,
        bypassOptions: {
          blockClass: HY,
          blockSelector: vY,
          maskTextClass: VY,
          maskTextSelector: yY,
          inlineStylesheet: pY,
          maskInputOptions: OY,
          dataURLOptions: DY,
          maskTextFn: FY,
          maskInputFn: oY,
          recordCanvas: LY,
          inlineImages: hY,
          sampling: eY,
          slimDOMOptions: WY,
          iframeManager: MY,
          stylesheetManager: nY,
          canvasManager: PB,
          keepIframeSrcFn: dY,
          processedNodeManager: aY
        },
        mirror: jB
      });
      mB = function() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!AY) return;
        LB({
          type: cq.Meta,
          data: {
            href: window.location.href,
            width: vq(),
            height: Hq()
          }
        }, YY), nY.reset(), XY.init(), sq.forEach((YY => YY.lock()));
        const QY = function(YY, QY) {
          const {
            mirror: bY = new rY,
            blockClass: lY = "rr-block",
            blockSelector: HY = null,
            maskTextClass: vY = "rr-mask",
            maskTextSelector: qY = null,
            inlineStylesheet: BY = !0,
            inlineImages: VY = !1,
            recordCanvas: yY = !1,
            maskAllInputs: pY = !1,
            maskTextFn: ZY,
            maskInputFn: fY,
            slimDOM: CY = !1,
            dataURLOptions: oY,
            preserveWhiteSpace: FY,
            onSerialize: xY,
            onIframeLoad: KY,
            iframeLoadTimeout: eY,
            onStylesheetLoad: DY,
            stylesheetLoadTimeout: GY,
            keepIframeSrcFn: AY = () => !1
          } = QY;
          return VQ(YY, {
            doc: YY,
            mirror: bY,
            blockClass: lY,
            blockSelector: HY,
            maskTextClass: vY,
            maskTextSelector: qY,
            skipChild: !1,
            inlineStylesheet: BY,
            maskInputOptions: !0 === pY ? {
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
            } : !1 === pY ? {
              password: !0
            } : pY,
            maskTextFn: ZY,
            maskInputFn: fY,
            slimDOMOptions: BQ(CY),
            dataURLOptions: oY,
            inlineImages: VY,
            recordCanvas: yY,
            preserveWhiteSpace: FY,
            onSerialize: xY,
            onIframeLoad: KY,
            iframeLoadTimeout: eY,
            onStylesheetLoad: DY,
            stylesheetLoadTimeout: GY,
            keepIframeSrcFn: AY,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: jB,
          blockClass: HY,
          blockSelector: vY,
          maskTextClass: VY,
          maskTextSelector: yY,
          inlineStylesheet: pY,
          maskAllInputs: OY,
          maskTextFn: FY,
          maskInputFn: oY,
          slimDOM: WY,
          dataURLOptions: DY,
          recordCanvas: LY,
          inlineImages: hY,
          onSerialize: YY => {
            Fq(YY, jB) && MY.addIframe(YY), xq(YY, jB) && nY.trackLinkElement(YY), eq(YY) && XY.addShadowRoot(Sv.shadowRoot(YY), document)
          },
          onIframeLoad: (YY, QY) => {
            MY.attachIframe(YY, QY), XY.observeAttachShadow(YY)
          },
          onStylesheetLoad: (YY, QY) => {
            nY.attachLinkElement(YY, QY)
          },
          keepIframeSrcFn: dY
        });
        if (!QY) return console.warn("Failed to snapshot the document");
        LB({
          type: cq.FullSnapshot,
          data: {
            node: QY,
            initialOffset: lq(window)
          }
        }, YY), sq.forEach((YY => YY.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && nY.adoptStyleSheets(document.adoptedStyleSheets, jB.getId(document))
      };
      try {
        const YY = [],
          QY = YY => {
            var QY;
            return Iq(YB)({
              mutationCb: NY,
              mousemoveCb: (YY, QY) => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: QY,
                  positions: YY
                }
              }),
              mouseInteractionCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.MouseInteraction,
                  ...YY
                }
              }),
              scrollCb: IY,
              viewportResizeCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.ViewportResize,
                  ...YY
                }
              }),
              inputCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.Input,
                  ...YY
                }
              }),
              mediaInteractionCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.MediaInteraction,
                  ...YY
                }
              }),
              styleSheetRuleCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.StyleSheetRule,
                  ...YY
                }
              }),
              styleDeclarationCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.StyleDeclaration,
                  ...YY
                }
              }),
              canvasMutationCb: sY,
              fontCb: YY => LB({
                type: cq.IncrementalSnapshot,
                data: {
                  source: hq.Font,
                  ...YY
                }
              }),
              selectionCb: YY => {
                LB({
                  type: cq.IncrementalSnapshot,
                  data: {
                    source: hq.Selection,
                    ...YY
                  }
                })
              },
              customElementCb: YY => {
                LB({
                  type: cq.IncrementalSnapshot,
                  data: {
                    source: hq.CustomElement,
                    ...YY
                  }
                })
              },
              blockClass: HY,
              ignoreClass: qY,
              ignoreSelector: BY,
              maskTextClass: VY,
              maskTextSelector: yY,
              maskInputOptions: OY,
              inlineStylesheet: pY,
              sampling: eY,
              recordDOM: AY,
              recordCanvas: LY,
              inlineImages: hY,
              userTriggeredOnInput: jY,
              collectFonts: cY,
              doc: YY,
              maskInputFn: oY,
              maskTextFn: FY,
              keepIframeSrcFn: dY,
              blockSelector: vY,
              slimDOMOptions: WY,
              dataURLOptions: DY,
              mirror: jB,
              iframeManager: MY,
              stylesheetManager: nY,
              shadowDomManager: XY,
              processedNodeManager: aY,
              canvasManager: PB,
              ignoreCSSAttributes: gY,
              plugins: (null == (QY = null == wY ? void 0 : wY.filter((YY => YY.observer))) ? void 0 : QY.map((YY => ({
                observer: YY.observer,
                options: YY.options,
                callback: QY => LB({
                  type: cq.Plugin,
                  data: {
                    plugin: YY.name,
                    payload: QY
                  }
                })
              })))) || []
            }, xY)
          };
        MY.addLoadListener((bY => {
          try {
            YY.push(QY(bY.contentDocument))
          } catch (lY) {
            console.warn(lY)
          }
        }));
        const bY = () => {
          mB(), YY.push(QY(document)), rB = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? bY() : (YY.push(Jv("DOMContentLoaded", (() => {
          LB({
            type: cq.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === PY && bY()
        }))), YY.push(Jv("load", (() => {
          LB({
            type: cq.Load,
            data: {}
          }), "load" === PY && bY()
        }), window))), () => {
          YY.forEach((YY => {
            try {
              YY()
            } catch (QY) {
              String(QY).toLowerCase().includes("cross-origin") || console.warn(QY)
            }
          })), aY.destroy(), rB = !1, Nq = void 0
        }
      } catch (RY) {
        console.warn(RY)
      }
    }

    function hB() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in QY.documentElement.style && !0 !== YY.__forceSmoothScrollPolyfill__) return;
      const bY = YY.HTMLElement || YY.Element,
        lY = {
          scroll: YY.scroll || YY.scrollTo,
          scrollBy: YY.scrollBy,
          elementScroll: bY.prototype.scroll || BY,
          scrollIntoView: bY.prototype.scrollIntoView
        },
        HY = YY.performance && YY.performance.now ? YY.performance.now.bind(YY.performance) : Date.now;
      const vY = (qY = YY.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(qY) ? 1 : 0);
      var qY;

      function BY(YY, QY) {
        this.scrollLeft = YY, this.scrollTop = QY
      }

      function VY(YY) {
        if (null === YY || "object" !== typeof YY || void 0 === YY.behavior || "auto" === YY.behavior || "instant" === YY.behavior) return !0;
        if ("object" === typeof YY && "smooth" === YY.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + YY.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function yY(YY, QY) {
        return "Y" === QY ? YY.clientHeight + vY < YY.scrollHeight : "X" === QY ? YY.clientWidth + vY < YY.scrollWidth : void 0
      }

      function pY(QY, bY) {
        const lY = YY.getComputedStyle(QY, null)["overflow" + bY];
        return "auto" === lY || "scroll" === lY
      }

      function ZY(YY) {
        const QY = yY(YY, "Y") && pY(YY, "Y"),
          bY = yY(YY, "X") && pY(YY, "X");
        return QY || bY
      }

      function fY(QY) {
        let bY, lY, vY, qY = (HY() - QY.startTime) / 468;
        var BY;
        qY = qY > 1 ? 1 : qY, BY = qY, bY = .5 * (1 - Math.cos(Math.PI * BY)), lY = QY.startX + (QY.x - QY.startX) * bY, vY = QY.startY + (QY.y - QY.startY) * bY, QY.method.call(QY.scrollable, lY, vY), lY === QY.x && vY === QY.y || YY.requestAnimationFrame(fY.bind(YY, QY))
      }

      function CY(bY, vY, qY) {
        let VY, yY, pY, ZY;
        const CY = HY();
        bY === QY.body ? (VY = YY, yY = YY.scrollX || YY.pageXOffset, pY = YY.scrollY || YY.pageYOffset, ZY = lY.scroll) : (VY = bY, yY = bY.scrollLeft, pY = bY.scrollTop, ZY = BY), fY({
          scrollable: VY,
          method: ZY,
          startTime: CY,
          startX: yY,
          startY: pY,
          x: vY,
          y: qY
        })
      }
      YY.scroll = YY.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== VY(arguments[0]) ? CY.call(YY, QY.body, void 0 !== arguments[0].left ? ~~arguments[0].left : YY.scrollX || YY.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : YY.scrollY || YY.pageYOffset) : lY.scroll.call(YY, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : YY.scrollX || YY.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : YY.scrollY || YY.pageYOffset))
      }, YY.scrollBy = function() {
        void 0 !== arguments[0] && (VY(arguments[0]) ? lY.scrollBy.call(YY, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : CY.call(YY, QY.body, ~~arguments[0].left + (YY.scrollX || YY.pageXOffset), ~~arguments[0].top + (YY.scrollY || YY.pageYOffset)))
      }, bY.prototype.scroll = bY.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === VY(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void lY.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const YY = arguments[0].left,
          QY = arguments[0].top;
        CY.call(this, this, "undefined" === typeof YY ? this.scrollLeft : ~~YY, "undefined" === typeof QY ? this.scrollTop : ~~QY)
      }, bY.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== VY(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : lY.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, bY.prototype.scrollIntoView = function() {
        if (!0 === VY(arguments[0])) return void lY.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const bY = function(YY) {
            for (; YY !== QY.body && !1 === ZY(YY);) YY = YY.parentNode || YY.host;
            return YY
          }(this),
          HY = bY.getBoundingClientRect(),
          vY = this.getBoundingClientRect();
        bY !== QY.body ? (CY.call(this, bY, bY.scrollLeft + vY.left - HY.left, bY.scrollTop + vY.top - HY.top), "fixed" !== YY.getComputedStyle(bY).position && YY.scrollBy({
          left: HY.left,
          top: HY.top,
          behavior: "smooth"
        })) : YY.scrollBy({
          left: vY.left,
          top: vY.top,
          behavior: "smooth"
        })
      }
    }
    cB.addCustomEvent = (YY, QY) => {
      if (!rB) throw new Error("please add custom event after start recording");
      LB({
        type: cq.Custom,
        data: {
          tag: YY,
          payload: QY
        }
      })
    }, cB.freezePage = () => {
      sq.forEach((YY => YY.freeze()))
    }, cB.takeFullSnapshot = YY => {
      if (!rB) throw new Error("please take full snapshot after start recording");
      mB(YY)
    }, cB.mirror = jB;
    class wB {
      constructor() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          QY = arguments.length > 1 ? arguments[1] : void 0;
        vY(this, "timeOffset", 0), vY(this, "speed"), vY(this, "actions"), vY(this, "raf", null), vY(this, "lastTimestamp"), this.actions = YY, this.speed = QY.speed
      }
      addAction(YY) {
        const QY = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= YY.delay) this.actions.push(YY);
        else {
          const QY = this.findActionIndex(YY);
          this.actions.splice(QY, 0, YY)
        }
        QY && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const YY = performance.now();
        for (this.timeOffset += (YY - this.lastTimestamp) * this.speed, this.lastTimestamp = YY; this.actions.length;) {
          const YY = this.actions[0];
          if (!(this.timeOffset >= YY.delay)) break;
          this.actions.shift(), YY.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(YY) {
        this.speed = YY
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(YY) {
        let QY = 0,
          bY = this.actions.length - 1;
        for (; QY <= bY;) {
          const lY = Math.floor((QY + bY) / 2);
          if (this.actions[lY].delay < YY.delay) QY = lY + 1;
          else {
            if (!(this.actions[lY].delay > YY.delay)) return lY + 1;
            bY = lY - 1
          }
        }
        return QY
      }
    }

    function dB(YY, QY) {
      if (YY.type === cq.IncrementalSnapshot && YY.data.source === hq.MouseMove && YY.data.positions && YY.data.positions.length) {
        const bY = YY.data.positions[0].timeOffset,
          lY = YY.timestamp + bY;
        return YY.delay = lY - QY, lY - QY
      }
      return YY.delay = YY.timestamp - QY, YY.delay
    }

    function gB(YY, QY) {
      var bY = "function" == typeof Symbol && YY[Symbol.iterator];
      if (!bY) return YY;
      var lY, HY, vY = bY.call(YY),
        qY = [];
      try {
        for (;
          (void 0 === QY || QY-- > 0) && !(lY = vY.next()).done;) qY.push(lY.value)
      } catch (BY) {
        HY = {
          error: BY
        }
      } finally {
        try {
          lY && !lY.done && (bY = vY.return) && bY.call(vY)
        } finally {
          if (HY) throw HY.error
        }
      }
      return qY
    }
    var zB, iB;
    (iB = zB || (zB = {}))[iB.NotStarted = 0] = "NotStarted", iB[iB.Running = 1] = "Running", iB[iB.Stopped = 2] = "Stopped";
    var uB = {
      type: "xstate.init"
    };

    function OB(YY) {
      return void 0 === YY ? [] : [].concat(YY)
    }

    function WB(YY) {
      return {
        type: "xstate.assign",
        assignment: YY
      }
    }

    function tB(YY, QY) {
      return "string" == typeof(YY = "string" == typeof YY && QY && QY[YY] ? QY[YY] : YY) ? {
        type: YY
      } : "function" == typeof YY ? {
        type: YY.name,
        exec: YY
      } : YY
    }

    function EB(YY) {
      return function(QY) {
        return YY === QY
      }
    }

    function UB(YY) {
      return "string" == typeof YY ? {
        type: YY
      } : YY
    }

    function NB(YY, QY) {
      return {
        value: YY,
        context: QY,
        actions: [],
        changed: !1,
        matches: EB(YY)
      }
    }

    function IB(YY, QY, bY) {
      var lY = QY,
        HY = !1;
      return [YY.filter((function(YY) {
        if ("xstate.assign" === YY.type) {
          HY = !0;
          var QY = Object.assign({}, lY);
          return "function" == typeof YY.assignment ? QY = YY.assignment(lY, bY) : Object.keys(YY.assignment).forEach((function(HY) {
            QY[HY] = "function" == typeof YY.assignment[HY] ? YY.assignment[HY](lY, bY) : YY.assignment[HY]
          })), lY = QY, !1
        }
        return !0
      })), lY, HY]
    }

    function sB(YY, QY) {
      void 0 === QY && (QY = {});
      var bY = gB(IB(OB(YY.states[YY.initial].entry).map((function(YY) {
          return tB(YY, QY.actions)
        })), YY.context, uB), 2),
        lY = bY[0],
        HY = bY[1],
        vY = {
          config: YY,
          _options: QY,
          initialState: {
            value: YY.initial,
            actions: lY,
            context: HY,
            matches: EB(YY.initial)
          },
          transition: function(QY, bY) {
            var lY, HY, qY = "string" == typeof QY ? {
                value: QY,
                context: YY.context
              } : QY,
              BY = qY.value,
              VY = qY.context,
              yY = UB(bY),
              pY = YY.states[BY];
            if (pY.on) {
              var ZY = OB(pY.on[yY.type]);
              try {
                for (var fY = function(YY) {
                    var QY = "function" == typeof Symbol && Symbol.iterator,
                      bY = QY && YY[QY],
                      lY = 0;
                    if (bY) return bY.call(YY);
                    if (YY && "number" == typeof YY.length) return {
                      next: function() {
                        return YY && lY >= YY.length && (YY = void 0), {
                          value: YY && YY[lY++],
                          done: !YY
                        }
                      }
                    };
                    throw new TypeError(QY ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(ZY), CY = fY.next(); !CY.done; CY = fY.next()) {
                  var oY = CY.value;
                  if (void 0 === oY) return NB(BY, VY);
                  var FY = "string" == typeof oY ? {
                      target: oY
                    } : oY,
                    xY = FY.target,
                    KY = FY.actions,
                    eY = void 0 === KY ? [] : KY,
                    DY = FY.cond,
                    GY = void 0 === DY ? function() {
                      return !0
                    } : DY,
                    AY = void 0 === xY,
                    LY = null != xY ? xY : BY,
                    mY = YY.states[LY];
                  if (GY(VY, yY)) {
                    var PY = gB(IB((AY ? OB(eY) : [].concat(pY.exit, eY, mY.entry).filter((function(YY) {
                        return YY
                      }))).map((function(YY) {
                        return tB(YY, vY._options.actions)
                      })), VY, yY), 3),
                      rY = PY[0],
                      jY = PY[1],
                      cY = PY[2],
                      hY = null != xY ? xY : BY;
                    return {
                      value: hY,
                      context: jY,
                      actions: rY,
                      changed: xY !== BY || rY.length > 0 || cY,
                      matches: EB(hY)
                    }
                  }
                }
              } catch (iB) {
                lY = {
                  error: iB
                }
              } finally {
                try {
                  CY && !CY.done && (HY = fY.return) && HY.call(fY)
                } finally {
                  if (lY) throw lY.error
                }
              }
            }
            return NB(BY, VY)
          }
        };
      return vY
    }
    var nB = function(YY, QY) {
      return YY.actions.forEach((function(bY) {
        var lY = bY.exec;
        return lY && lY(YY.context, QY)
      }))
    };

    function MB(YY) {
      var QY = YY.initialState,
        bY = zB.NotStarted,
        lY = new Set,
        HY = {
          _machine: YY,
          send: function(HY) {
            bY === zB.Running && (QY = YY.transition(QY, HY), nB(QY, UB(HY)), lY.forEach((function(YY) {
              return YY(QY)
            })))
          },
          subscribe: function(YY) {
            return lY.add(YY), YY(QY), {
              unsubscribe: function() {
                return lY.delete(YY)
              }
            }
          },
          start: function(lY) {
            if (lY) {
              var vY = "object" == typeof lY ? lY : {
                context: YY.config.context,
                value: lY
              };
              QY = {
                value: vY.value,
                actions: [],
                context: vY.context,
                matches: EB(vY.value)
              }
            }
            return bY = zB.Running, nB(QY, uB), HY
          },
          stop: function() {
            return bY = zB.Stopped, lY.clear(), HY
          },
          get state() {
            return QY
          },
          get status() {
            return bY
          }
        };
      return HY
    }

    function aB(YY, QY) {
      let {
        getCastFn: bY,
        applyEventsSynchronously: lY,
        emitter: HY
      } = QY;
      return MB(sB({
        id: "player",
        context: YY,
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
          castEvent: WB({
            lastPlayedEvent: (YY, QY) => "CAST_EVENT" === QY.type ? QY.payload.event : YY.lastPlayedEvent
          }),
          recordTimeOffset: WB(((YY, QY) => {
            let bY = YY.timeOffset;
            return "payload" in QY && "timeOffset" in QY.payload && (bY = QY.payload.timeOffset), {
              ...YY,
              timeOffset: bY,
              baselineTime: YY.events[0].timestamp + bY
            }
          })),
          play(YY) {
            var QY;
            const {
              timer: vY,
              events: qY,
              baselineTime: BY,
              lastPlayedEvent: VY
            } = YY;
            vY.clear();
            for (const bY of qY) dB(bY, BY);
            const yY = function(YY, QY) {
              for (let bY = YY.length - 1; bY >= 0; bY--) {
                const lY = YY[bY];
                if (lY.type === cq.Meta && lY.timestamp <= QY) return YY.slice(bY)
              }
              return YY
            }(qY, BY);
            let pY = null == VY ? void 0 : VY.timestamp;
            (null == VY ? void 0 : VY.type) === cq.IncrementalSnapshot && VY.data.source === hq.MouseMove && (pY = VY.timestamp + (null == (QY = VY.data.positions[0]) ? void 0 : QY.timeOffset)), BY < (pY || 0) && HY.emit(iq.PlayBack);
            const ZY = new Array;
            for (const lY of yY)
              if (!(pY && pY < BY && (lY.timestamp <= pY || lY === VY)))
                if (lY.timestamp < BY) ZY.push(lY);
                else {
                  const YY = bY(lY, !1);
                  vY.addAction({
                    doAction: () => {
                      YY()
                    },
                    delay: lY.delay
                  })
                } lY(ZY), HY.emit(iq.Flush), vY.start()
          },
          pause(YY) {
            YY.timer.clear()
          },
          resetLastPlayedEvent: WB((YY => ({
            ...YY,
            lastPlayedEvent: null
          }))),
          startLive: WB({
            baselineTime: (YY, QY) => (YY.timer.start(), "TO_LIVE" === QY.type && QY.payload.baselineTime ? QY.payload.baselineTime : Date.now())
          }),
          addEvent: WB(((YY, QY) => {
            const {
              baselineTime: lY,
              timer: HY,
              events: vY
            } = YY;
            if ("ADD_EVENT" === QY.type) {
              const {
                event: YY
              } = QY.payload;
              dB(YY, lY);
              let qY = vY.length - 1;
              if (!vY[qY] || vY[qY].timestamp <= YY.timestamp) vY.push(YY);
              else {
                let QY = -1,
                  bY = 0;
                for (; bY <= qY;) {
                  const QY = Math.floor((bY + qY) / 2);
                  vY[QY].timestamp <= YY.timestamp ? bY = QY + 1 : qY = QY - 1
                } - 1 === QY && (QY = bY), vY.splice(QY, 0, YY)
              }
              const BY = YY.timestamp < lY,
                VY = bY(YY, BY);
              BY ? VY() : HY.isActive() && HY.addAction({
                doAction: () => {
                  VY()
                },
                delay: YY.delay
              })
            }
            return {
              ...YY,
              events: vY
            }
          }))
        }
      }))
    }
    const XB = new Map;

    function TB(YY, QY) {
      let bY = XB.get(YY);
      return bY || (bY = new Map, XB.set(YY, bY)), bY.has(QY) || bY.set(QY, []), bY.get(QY)
    }

    function RB(YY, QY, bY) {
      return async lY => {
        if (lY && "object" === typeof lY && "rr_type" in lY) {
          if (bY && (bY.isUnchanged = !1), "ImageBitmap" === lY.rr_type && "args" in lY) {
            const HY = await RB(YY, QY, bY)(lY.args);
            return await createImageBitmap.apply(null, HY)
          }
          if ("index" in lY) {
            if (bY || null === QY) return lY;
            const {
              rr_type: YY,
              index: HY
            } = lY;
            return TB(QY, YY)[HY]
          }
          if ("args" in lY) {
            const {
              rr_type: HY,
              args: vY
            } = lY;
            return new(0, window[HY])(...await Promise.all(vY.map(RB(YY, QY, bY))))
          }
          if ("base64" in lY) return function(YY) {
            var QY, bY, lY, HY, vY, qY = .75 * YY.length,
              BY = YY.length,
              VY = 0;
            "=" === YY[YY.length - 1] && (qY--, "=" === YY[YY.length - 2] && qY--);
            var yY = new ArrayBuffer(qY),
              pY = new Uint8Array(yY);
            for (QY = 0; QY < BY; QY += 4) bY = BB[YY.charCodeAt(QY)], lY = BB[YY.charCodeAt(QY + 1)], HY = BB[YY.charCodeAt(QY + 2)], vY = BB[YY.charCodeAt(QY + 3)], pY[VY++] = bY << 2 | lY >> 4, pY[VY++] = (15 & lY) << 4 | HY >> 2, pY[VY++] = (3 & HY) << 6 | 63 & vY;
            return yY
          }(lY.base64);
          if ("src" in lY) {
            const QY = YY.get(lY.src);
            if (QY) return QY;
            {
              const QY = new Image;
              return QY.src = lY.src, YY.set(lY.src, QY), QY
            }
          }
          if ("data" in lY && "Blob" === lY.rr_type) {
            const HY = await Promise.all(lY.data.map(RB(YY, QY, bY)));
            return new Blob(HY, {
              type: lY.type
            })
          }
        } else if (Array.isArray(lY)) {
          return await Promise.all(lY.map(RB(YY, QY, bY)))
        }
        return lY
      }
    }
    const SB = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function JB(YY) {
      let {
        mutation: QY,
        target: bY,
        type: lY,
        imageMap: HY,
        errorHandler: vY
      } = YY;
      try {
        const YY = function(YY, QY) {
          try {
            return QY === gq.WebGL ? YY.getContext("webgl") || YY.getContext("experimental-webgl") : YY.getContext("webgl2")
          } catch (bY) {
            return null
          }
        }(bY, lY);
        if (!YY) return;
        if (QY.setter) return void(YY[QY.property] = QY.args[0]);
        const vY = YY[QY.property],
          qY = await Promise.all(QY.args.map(RB(HY, YY)));
        ! function(YY, QY) {
          if (!(null == QY ? void 0 : QY.constructor)) return;
          const {
            name: bY
          } = QY.constructor;
          if (!SB.includes(bY)) return;
          const lY = TB(YY, bY);
          lY.includes(QY) || lY.push(QY)
        }(YY, vY.apply(YY, qY))
      } catch (qY) {
        vY(QY, qY)
      }
    }
    async function kB(YY) {
      let {
        event: QY,
        mutation: bY,
        target: lY,
        imageMap: HY,
        canvasEventMap: vY,
        errorHandler: qY
      } = YY;
      try {
        const YY = vY.get(QY) || bY,
          BY = "commands" in YY ? YY.commands : [YY];
        if ([gq.WebGL, gq.WebGL2].includes(bY.type)) {
          for (let YY = 0; YY < BY.length; YY++) {
            const QY = BY[YY];
            await JB({
              mutation: QY,
              type: bY.type,
              target: lY,
              imageMap: HY,
              errorHandler: qY
            })
          }
          return
        }
        await async function(YY) {
          let {
            event: QY,
            mutations: bY,
            target: lY,
            imageMap: HY,
            errorHandler: vY
          } = YY;
          const qY = lY.getContext("2d");
          if (!qY) return void vY(bY[0], new Error("Canvas context is null"));
          const BY = bY.map((async YY => Promise.all(YY.args.map(RB(HY, qY)))));
          (await Promise.all(BY)).forEach(((YY, lY) => {
            const BY = bY[lY];
            try {
              if (BY.setter) return void(qY[BY.property] = BY.args[0]);
              const bY = qY[BY.property];
              "drawImage" === BY.property && "string" === typeof BY.args[0] ? (HY.get(QY), bY.apply(qY, BY.args)) : bY.apply(qY, YY)
            } catch (VY) {
              vY(BY, VY)
            }
          }))
        }({
          event: QY,
          mutations: BY,
          target: lY,
          imageMap: HY,
          errorHandler: qY
        })
      } catch (BY) {
        qY(bY, BY)
      }
    }
    class YV {
      constructor(YY) {
        vY(this, "mediaMap", new Map), vY(this, "warn"), vY(this, "service"), vY(this, "speedService"), vY(this, "emitter"), vY(this, "getCurrentTime"), vY(this, "metadataCallbackMap", new Map), this.warn = YY.warn, this.service = YY.service, this.speedService = YY.speedService, this.emitter = YY.emitter, this.getCurrentTime = YY.getCurrentTime, this.emitter.on(iq.Start, this.start.bind(this)), this.emitter.on(iq.SkipStart, this.start.bind(this)), this.emitter.on(iq.Pause, this.pause.bind(this)), this.emitter.on(iq.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((QY, bY) => {
          this.syncTargetWithState(bY), YY.pause && bY.pause()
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
      seekTo(YY) {
        let {
          time: QY,
          target: bY,
          mediaState: lY
        } = YY;
        if (lY.isPlaying) {
          const YY = (QY - lY.lastInteractionTimeOffset) / 1e3 * lY.playbackRate,
            HY = "duration" in bY && bY.duration;
          if (Number.isNaN(HY)) return void this.waitForMetadata(bY);
          let vY = lY.currentTimeAtLastInteraction + YY;
          bY.loop && !1 !== HY && (vY %= HY), bY.currentTime = vY
        } else bY.pause(), bY.currentTime = lY.currentTimeAtLastInteraction
      }
      waitForMetadata(YY) {
        if (this.metadataCallbackMap.has(YY)) return;
        if (!("addEventListener" in YY)) return;
        const QY = () => {
          this.metadataCallbackMap.delete(YY);
          const QY = this.mediaMap.get(YY);
          QY && this.seekTo({
            time: this.getCurrentTime(),
            target: YY,
            mediaState: QY
          })
        };
        this.metadataCallbackMap.set(YY, QY), YY.addEventListener("loadedmetadata", QY, {
          once: !0
        })
      }
      getMediaStateFromMutation(YY) {
        let {
          target: QY,
          timeOffset: bY,
          mutation: lY
        } = YY;
        const HY = this.mediaMap.get(QY),
          {
            type: vY,
            playbackRate: qY,
            currentTime: BY,
            muted: VY,
            volume: yY,
            loop: pY
          } = lY;
        return {
          isPlaying: vY === zq.Play || vY !== zq.Pause && ((null == HY ? void 0 : HY.isPlaying) || null !== QY.getAttribute("autoplay")),
          currentTimeAtLastInteraction: BY ?? (null == HY ? void 0 : HY.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: bY,
          playbackRate: qY ?? (null == HY ? void 0 : HY.playbackRate) ?? 1,
          volume: yY ?? (null == HY ? void 0 : HY.volume) ?? 1,
          muted: VY ?? (null == HY ? void 0 : HY.muted) ?? null === QY.getAttribute("muted"),
          loop: pY ?? (null == HY ? void 0 : HY.loop) ?? null === QY.getAttribute("loop")
        }
      }
      syncTargetWithState(YY) {
        const QY = this.mediaMap.get(YY);
        if (!QY) return;
        const {
          muted: bY,
          loop: lY,
          volume: HY,
          isPlaying: vY
        } = QY, qY = this.service.state.matches("paused"), BY = QY.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: YY,
            mediaState: QY
          }), YY.volume !== HY && (YY.volume = HY), YY.muted = bY, YY.loop = lY, YY.playbackRate !== BY && (YY.playbackRate = BY), vY && !qY ? YY.play() : YY.pause()
        } catch (VY) {
          this.warn(`Failed to replay media interactions: ${VY.message||VY}`)
        }
      }
      addMediaElements(YY, QY, bY) {
        if (!["AUDIO", "VIDEO"].includes(YY.nodeName)) return;
        const lY = YY,
          HY = bY.getMeta(lY);
        if (!HY || !("attributes" in HY)) return;
        const vY = this.service.state.matches("paused"),
          qY = HY.attributes;
        let BY = !1;
        BY = qY.rr_mediaState ? "played" === qY.rr_mediaState : null !== lY.getAttribute("autoplay"), BY && vY && lY.pause();
        let VY = 1;
        "number" === typeof qY.rr_mediaPlaybackRate && (VY = qY.rr_mediaPlaybackRate);
        let yY = !1;
        yY = "boolean" === typeof qY.rr_mediaMuted ? qY.rr_mediaMuted : null !== lY.getAttribute("muted");
        let pY = !1;
        pY = "boolean" === typeof qY.rr_mediaLoop ? qY.rr_mediaLoop : null !== lY.getAttribute("loop");
        let ZY = 1;
        "number" === typeof qY.rr_mediaVolume && (ZY = qY.rr_mediaVolume);
        let fY = 0;
        "number" === typeof qY.rr_mediaCurrentTime && (fY = qY.rr_mediaCurrentTime), this.mediaMap.set(lY, {
          isPlaying: BY,
          currentTimeAtLastInteraction: fY,
          lastInteractionTimeOffset: QY,
          playbackRate: VY,
          volume: ZY,
          muted: yY,
          loop: pY
        }), this.syncTargetWithState(lY)
      }
      mediaMutation(YY) {
        let {
          target: QY,
          timeOffset: bY,
          mutation: lY
        } = YY;
        this.mediaMap.set(QY, this.getMediaStateFromMutation({
          target: QY,
          timeOffset: bY,
          mutation: lY
        })), this.syncTargetWithState(QY)
      }
      isSupportedMediaElement(YY) {
        return ["AUDIO", "VIDEO"].includes(YY.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function QV(YY, QY) {
      if ("DIALOG" !== YY.nodeName || YY instanceof Yv) return;
      const bY = YY,
        lY = bY.open,
        HY = lY && bY.matches("dialog:modal"),
        vY = bY.getAttribute("rr_open_mode"),
        qY = "string" === typeof(null == QY ? void 0 : QY.attributes.open) || "string" === typeof bY.getAttribute("open"),
        BY = "modal" === vY;
      lY && !(HY && "non-modal" === vY || !HY && BY) || (bY.isConnected ? (lY && bY.close(), qY && (BY ? bY.showModal() : bY.show())) : console.warn("dialog is not attached to the dom", bY))
    }

    function bV(YY, QY) {
      if ("DIALOG" !== YY.nodeName || YY instanceof Yv) return;
      const bY = YY;
      bY.isConnected ? null === QY.attributes.open && (bY.removeAttribute("open"), bY.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", bY)
    }
    const lV = function(YY) {
        return {
          all: YY = YY || new Map,
          on: function(QY, bY) {
            var lY = YY.get(QY);
            lY ? lY.push(bY) : YY.set(QY, [bY])
          },
          off: function(QY, bY) {
            var lY = YY.get(QY);
            lY && (bY ? lY.splice(lY.indexOf(bY) >>> 0, 1) : YY.set(QY, []))
          },
          emit: function(QY, bY) {
            var lY = YY.get(QY);
            lY && lY.slice().map((function(YY) {
              YY(bY)
            })), (lY = YY.get("*")) && lY.slice().map((function(YY) {
              YY(QY, bY)
            }))
          }
        }
      },
      HV = "[replayer]",
      vV = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function qV(YY) {
      return YY.type == cq.IncrementalSnapshot && (YY.data.source == hq.TouchMove || YY.data.source == hq.MouseInteraction && YY.data.type == wq.TouchStart)
    }
    class BV {
      constructor(YY, QY) {
        var bY = this;
        if (vY(this, "wrapper"), vY(this, "iframe"), vY(this, "UNSAFE_replayCanvas", !1), vY(this, "service"), vY(this, "speedService"), vY(this, "config"), vY(this, "usingVirtualDom", !1), vY(this, "virtualDom", new Lv), vY(this, "mouse"), vY(this, "mouseTail", null), vY(this, "tailPositions", []), vY(this, "emitter", lV()), vY(this, "nextUserInteractionEvent"), vY(this, "legacy_missingNodeRetryMap", {}), vY(this, "cache", Sb()), vY(this, "imageMap", new Map), vY(this, "canvasEventMap", new Map), vY(this, "mirror", jY()), vY(this, "styleMirror", new Lq), vY(this, "mediaManager"), vY(this, "firstFullSnapshot", null), vY(this, "newDocumentQueue", []), vY(this, "mousePos", null), vY(this, "touchActive", null), vY(this, "lastMouseDownEvent", null), vY(this, "lastHoveredRootNode"), vY(this, "lastSelectionData", null), vY(this, "constructedStyleMutations", []), vY(this, "adoptedStyleSheets", []), vY(this, "handleResize", (YY => {
            this.iframe.style.display = "inherit";
            for (const QY of [this.mouseTail, this.iframe]) QY && (QY.setAttribute("width", String(YY.width)), QY.setAttribute("height", String(YY.height)))
          })), vY(this, "applyEventsSynchronously", (YY => {
            for (const QY of YY) {
              switch (QY.type) {
                case cq.DomContentLoaded:
                case cq.Load:
                  continue;
                case cq.FullSnapshot:
                case cq.Meta:
                case cq.Plugin:
                case cq.IncrementalSnapshot:
              }
              this.getCastFn(QY, !0)()
            }
          })), vY(this, "getCastFn", (function(YY) {
            let QY, lY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (YY.type) {
              case cq.DomContentLoaded:
              case cq.Load:
                break;
              case cq.Custom:
                QY = () => {
                  bY.emitter.emit(iq.CustomEvent, YY)
                };
                break;
              case cq.Meta:
                QY = () => bY.emitter.emit(iq.Resize, {
                  width: YY.data.width,
                  height: YY.data.height
                });
                break;
              case cq.FullSnapshot:
                QY = () => {
                  var QY;
                  if (bY.firstFullSnapshot) {
                    if (bY.firstFullSnapshot === YY) return void(bY.firstFullSnapshot = !0)
                  } else bY.firstFullSnapshot = !0;
                  bY.mediaManager.reset(), bY.styleMirror.reset(), bY.rebuildFullSnapshot(YY, lY), null == (QY = bY.iframe.contentWindow) || QY.scrollTo(YY.data.initialOffset)
                };
                break;
              case cq.IncrementalSnapshot:
                QY = () => {
                  if (bY.applyIncremental(YY, lY), !lY && (YY === bY.nextUserInteractionEvent && (bY.nextUserInteractionEvent = null, bY.backToNormal()), bY.config.skipInactive && !bY.nextUserInteractionEvent)) {
                    for (const QY of bY.service.state.context.events)
                      if (!(QY.timestamp <= YY.timestamp) && bY.isUserInteraction(QY)) {
                        QY.delay - YY.delay > bY.config.inactivePeriodThreshold * bY.speedService.state.context.timer.speed && (bY.nextUserInteractionEvent = QY);
                        break
                      } if (bY.nextUserInteractionEvent) {
                      const QY = bY.nextUserInteractionEvent.delay - YY.delay,
                        lY = {
                          speed: Math.min(Math.round(QY / 5e3), bY.config.maxSpeed)
                        };
                      bY.speedService.send({
                        type: "FAST_FORWARD",
                        payload: lY
                      }), bY.emitter.emit(iq.SkipStart, lY)
                    }
                  }
                }
            }
            return () => {
              QY && QY();
              for (const QY of bY.config.plugins || []) QY.handler && QY.handler(YY, lY, {
                replayer: bY
              });
              bY.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: YY
                }
              });
              const HY = bY.service.state.context.events.length - 1;
              if (!bY.config.liveMode && YY === bY.service.state.context.events[HY]) {
                const QY = () => {
                  HY < bY.service.state.context.events.length - 1 || (bY.backToNormal(), bY.service.send("END"), bY.emitter.emit(iq.Finish))
                };
                let lY = 50;
                YY.type === cq.IncrementalSnapshot && YY.data.source === hq.MouseMove && YY.data.positions.length && (lY += Math.max(0, -YY.data.positions[0].timeOffset)), setTimeout(QY, lY)
              }
              bY.emitter.emit(iq.EventCast, YY)
            }
          })), !(null == QY ? void 0 : QY.liveMode) && YY.length < 2) throw new Error("Replayer need at least 2 events.");
        const lY = {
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
          mouseTail: vV,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, lY, QY), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(iq.Resize, this.handleResize), this.setupDom();
        for (const vY of this.config.plugins || []) vY.getMirror && vY.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(iq.Flush, (() => {
          if (this.usingVirtualDom) {
            const bY = {
              mirror: this.mirror,
              applyCanvas: (YY, QY, bY) => {
                kB({
                  event: YY,
                  mutation: QY,
                  target: bY,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (YY, QY) => {
                YY.source === hq.StyleSheetRule ? this.applyStyleSheetRule(YY, QY) : YY.source === hq.StyleDeclaration && this.applyStyleDeclaration(YY, QY)
              },
              afterAppend: (YY, QY) => {
                for (const bY of this.config.plugins || []) bY.onBuild && bY.onBuild(YY, {
                  id: QY,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Kv(this.iframe.contentDocument, this.virtualDom, bY, this.virtualDom.mirror)
            } catch (YY) {
              this.warn(YY)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const YY in this.legacy_missingNodeRetryMap) try {
                const QY = this.legacy_missingNodeRetryMap[YY],
                  lY = Dv(QY.node, this.mirror, this.virtualDom.mirror);
                Kv(lY, QY.node, bY, this.virtualDom.mirror), QY.node = lY
              } catch (QY) {
                this.warn(QY)
              }
            this.constructedStyleMutations.forEach((YY => {
              this.applyStyleSheetMutation(YY)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((YY => {
              this.applyAdoptedStyleSheet(YY)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [YY, QY] = this.lastMouseDownEvent;
            YY.dispatchEvent(QY)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(iq.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const HY = new wB([], {
          speed: this.config.speed
        });
        this.service = aB({
          events: YY.map((YY => QY && QY.unpackFn ? QY.unpackFn(YY) : YY)).sort(((YY, QY) => YY.timestamp - QY.timestamp)),
          timer: HY,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((YY => {
          this.emitter.emit(iq.StateChange, {
            player: YY
          })
        })), this.speedService = MB(sB({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: HY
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
            setSpeed: (YY, QY) => {
              "payload" in QY && YY.timer.setSpeed(QY.payload.speed)
            },
            recordSpeed: WB({
              normalSpeed: YY => YY.timer.speed
            }),
            restoreSpeed: YY => {
              YY.timer.setSpeed(YY.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((YY => {
          this.emitter.emit(iq.StateChange, {
            speed: YY
          })
        })), this.mediaManager = new YV({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const qY = this.service.state.context.events.find((YY => YY.type === cq.Meta)),
          BY = this.service.state.context.events.find((YY => YY.type === cq.FullSnapshot));
        if (qY) {
          const {
            width: YY,
            height: QY
          } = qY.data;
          setTimeout((() => {
            this.emitter.emit(iq.Resize, {
              width: YY,
              height: QY
            })
          }), 0)
        }
        BY && setTimeout((() => {
          var YY;
          this.firstFullSnapshot || (this.firstFullSnapshot = BY, this.rebuildFullSnapshot(BY), null == (YY = this.iframe.contentWindow) || YY.scrollTo(BY.data.initialOffset))
        }), 1), this.service.state.context.events.find(qV) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(YY, QY) {
        return this.emitter.on(YY, QY), this
      }
      off(YY, QY) {
        return this.emitter.off(YY, QY), this
      }
      setConfig(YY) {
        Object.keys(YY).forEach((QY => {
          YY[QY], this.config[QY] = YY[QY]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof YY.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: YY.speed
          }
        }), "undefined" !== typeof YY.mouseTail && (!1 === YY.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const YY = this.service.state.context.events[0],
          QY = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: YY.timestamp,
          endTime: QY.timestamp,
          totalTime: QY.timestamp - YY.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: YY,
          events: QY
        } = this.service.state.context;
        return YY - QY[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var QY, bY;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: YY
          }
        }), null == (bY = null == (QY = this.iframe.contentDocument) ? void 0 : QY.getElementsByTagName("html")[0]) || bY.classList.remove("rrweb-paused"), this.emitter.emit(iq.Start)
      }
      pause(YY) {
        var QY, bY;
        void 0 === YY && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof YY && (this.play(YY), this.service.send({
          type: "PAUSE"
        })), null == (bY = null == (QY = this.iframe.contentDocument) ? void 0 : QY.getElementsByTagName("html")[0]) || bY.classList.add("rrweb-paused"), this.emitter.emit(iq.Pause)
      }
      resume() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(YY), this.emitter.emit(iq.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(iq.Destroy)
      }
      startLive(YY) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: YY
          }
        })
      }
      addEvent(YY) {
        const QY = this.config.unpackFn ? this.config.unpackFn(YY) : YY;
        qV(QY) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: QY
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
        this.cache = Sb()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(YY) {
          var QY;
          if (!YY.root.isConnected) throw new Error(Jb);
          const bY = YY.root.ownerDocument.createElement("iframe");
          for (const [HY, vY] of Object.entries(YY.iframeAttributes || {})) "sandbox" !== HY && bY.setAttribute(HY, vY);
          bY.setAttribute("sandbox", "allow-same-origin"), YY.root.appendChild(bY);
          const lY = bY.contentDocument;
          if (!lY || !bY.contentWindow) throw null == (QY = bY.parentNode) || QY.removeChild(bY), new Error(Jb);
          return kb.add(lY), bY
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (hB(this.iframe.contentWindow, this.iframe.contentDocument), fq(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const bY = [],
          lY = new Set,
          HY = (QY, HY) => {
            if ("DIALOG" === QY.nodeName && lY.add(QY), this.collectIframeAndAttachDocument(bY, QY), this.mediaManager.isSupportedMediaElement(QY)) {
              const {
                events: bY
              } = this.service.state.context;
              this.mediaManager.addMediaElements(QY, YY.timestamp - bY[0].timestamp, this.mirror)
            }
            for (const YY of this.config.plugins || []) YY.onBuild && YY.onBuild(QY, {
              id: HY,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Hl(YY.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: HY,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), HY(this.iframe.contentDocument, YY.data.node.id);
        for (const {
            mutationInQueue: BY,
            builtNode: VY
          }
          of bY) this.attachDocumentToIframe(BY, VY), this.newDocumentQueue = this.newDocumentQueue.filter((YY => YY !== BY));
        const {
          documentElement: vY,
          head: qY
        } = this.iframe.contentDocument;
        this.insertStyleRules(vY, qY), lY.forEach((YY => QV(YY))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(iq.FullsnapshotRebuilded, YY), QY || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(YY, QY) {
        var bY;
        const lY = (HY = this.config.blockClass, [`.${HY} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var HY;
        if (this.config.pauseAnimation && lY.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), lY.length)
          if (this.usingVirtualDom) {
            const bY = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(bY, Wv(bY, this.virtualDom.unserializedId)), YY.insertBefore(bY, QY), bY.rules.push({
              source: hq.StyleSheetRule,
              adds: lY.map(((YY, QY) => ({
                rule: YY,
                index: QY
              })))
            })
          } else {
            const HY = document.createElement("style");
            YY.insertBefore(HY, QY);
            for (let YY = 0; YY < lY.length; YY++) null == (bY = HY.sheet) || bY.insertRule(lY[YY], YY)
          }
      }
      attachDocumentToIframe(YY, QY) {
        const bY = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          lY = [],
          HY = new Set,
          vY = (YY, vY) => {
            "DIALOG" === YY.nodeName && HY.add(YY), this.collectIframeAndAttachDocument(lY, YY);
            const qY = bY.getMeta(YY);
            if ((null == qY ? void 0 : qY.type) === uq.Element && "HTML" === (null == qY ? void 0 : qY.tagName.toUpperCase())) {
              const {
                documentElement: YY,
                head: bY
              } = QY.contentDocument;
              this.insertStyleRules(YY, bY)
            }
            if (!this.usingVirtualDom)
              for (const QY of this.config.plugins || []) QY.onBuild && QY.onBuild(YY, {
                id: vY,
                replayer: this
              })
          };
        ll(YY.node, {
          doc: QY.contentDocument,
          mirror: bY,
          hackCss: !0,
          skipChild: !1,
          afterAppend: vY,
          cache: this.cache
        }), vY(QY.contentDocument, YY.node.id);
        for (const {
            mutationInQueue: qY,
            builtNode: BY
          }
          of lY) this.attachDocumentToIframe(qY, BY), this.newDocumentQueue = this.newDocumentQueue.filter((YY => YY !== qY));
        HY.forEach((YY => QV(YY)))
      }
      collectIframeAndAttachDocument(YY, QY) {
        if (Fq(QY, this.mirror)) {
          const bY = this.newDocumentQueue.find((YY => YY.parentId === this.mirror.getId(QY)));
          bY && YY.push({
            mutationInQueue: bY,
            builtNode: QY
          })
        }
      }
      waitForStylesheetLoad() {
        var YY;
        const QY = null == (YY = this.iframe.contentDocument) ? void 0 : YY.head;
        if (QY) {
          const YY = new Set;
          let bY, lY = this.service.state;
          const HY = () => {
            lY = this.service.state
          };
          this.emitter.on(iq.Start, HY), this.emitter.on(iq.Pause, HY);
          const vY = () => {
            this.emitter.off(iq.Start, HY), this.emitter.off(iq.Pause, HY)
          };
          QY.querySelectorAll('link[rel="stylesheet"]').forEach((QY => {
            QY.sheet || (YY.add(QY), QY.addEventListener("load", (() => {
              YY.delete(QY), 0 === YY.size && -1 !== bY && (lY.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(iq.LoadStylesheetEnd), bY && clearTimeout(bY), vY())
            })))
          })), YY.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(iq.LoadStylesheetStart), bY = setTimeout((() => {
            lY.matches("playing") && this.play(this.getCurrentTime()), bY = -1, vY()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const YY = [];
        for (const QY of this.service.state.context.events)
          if (QY.type === cq.IncrementalSnapshot && QY.data.source === hq.CanvasMutation) {
            YY.push(this.deserializeAndPreloadCanvasEvents(QY.data, QY));
            ("commands" in QY.data ? QY.data.commands : [QY.data]).forEach((YY => {
              this.preloadImages(YY, QY)
            }))
          } return Promise.all(YY)
      }
      preloadImages(YY, QY) {
        if ("drawImage" === YY.property && "string" === typeof YY.args[0] && !this.imageMap.has(QY)) {
          const YY = document.createElement("canvas"),
            QY = YY.getContext("2d"),
            bY = null == QY ? void 0 : QY.createImageData(YY.width, YY.height);
          null == QY || QY.putImageData(bY, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(YY, QY) {
        if (!this.canvasEventMap.has(QY)) {
          const bY = {
            isUnchanged: !0
          };
          if ("commands" in YY) {
            const lY = await Promise.all(YY.commands.map((async YY => {
              const QY = await Promise.all(YY.args.map(RB(this.imageMap, null, bY)));
              return {
                ...YY,
                args: QY
              }
            })));
            !1 === bY.isUnchanged && this.canvasEventMap.set(QY, {
              ...YY,
              commands: lY
            })
          } else {
            const lY = await Promise.all(YY.args.map(RB(this.imageMap, null, bY)));
            !1 === bY.isUnchanged && this.canvasEventMap.set(QY, {
              ...YY,
              args: lY
            })
          }
        }
      }
      applyIncremental(YY, QY) {
        var bY, lY, HY;
        const {
          data: vY
        } = YY;
        switch (vY.source) {
          case hq.Mutation:
            try {
              this.applyMutation(vY, QY)
            } catch (qY) {
              this.warn(`Exception in mutation ${qY.message||qY}`, vY)
            }
            break;
          case hq.Drag:
          case hq.TouchMove:
          case hq.MouseMove:
            if (QY) {
              const YY = vY.positions[vY.positions.length - 1];
              this.mousePos = {
                x: YY.x,
                y: YY.y,
                id: YY.id,
                debugData: vY
              }
            } else vY.positions.forEach((bY => {
              const lY = {
                doAction: () => {
                  this.moveAndHover(bY.x, bY.y, bY.id, QY, vY)
                },
                delay: bY.timeOffset + YY.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(lY)
            })), this.timer.addAction({
              doAction() {},
              delay: YY.delay - (null == (bY = vY.positions[0]) ? void 0 : bY.timeOffset)
            });
            break;
          case hq.MouseInteraction: {
            if (-1 === vY.id) break;
            const YY = new Event(hY(wq[vY.type])),
              bY = this.mirror.eT(vY.id);
            if (!bY) return this.debugNodeNotFound(vY, vY.id);
            this.emitter.emit(iq.MouseInteraction, {
              type: vY.type,
              target: bY
            });
            const {
              triggerFocus: lY
            } = this.config;
            switch (vY.type) {
              case wq.Blur:
                "blur" in bY && bY.blur();
                break;
              case wq.Focus:
                lY && bY.focus && bY.focus({
                  preventScroll: !0
                });
                break;
              case wq.Click:
              case wq.TouchStart:
              case wq.TouchEnd:
              case wq.MouseDown:
              case wq.MouseUp:
                QY ? (vY.type === wq.TouchStart ? this.touchActive = !0 : vY.type === wq.TouchEnd && (this.touchActive = !1), vY.type === wq.MouseDown ? this.lastMouseDownEvent = [bY, YY] : vY.type === wq.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: vY.x || 0,
                  y: vY.y || 0,
                  id: vY.id,
                  debugData: vY
                }) : (vY.type === wq.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(vY.x || 0, vY.y || 0, vY.id, QY, vY), vY.type === wq.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : vY.type === wq.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : vY.type === wq.TouchEnd ? this.mouse.classList.remove("touch-active") : bY.dispatchEvent(YY));
                break;
              case wq.TouchCancel:
                QY ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                bY.dispatchEvent(YY)
            }
            break
          }
          case hq.Scroll:
            if (-1 === vY.id) break;
            if (this.usingVirtualDom) {
              const YY = this.virtualDom.mirror.eT(vY.id);
              if (!YY) return this.debugNodeNotFound(vY, vY.id);
              YY.scrollData = vY;
              break
            }
            this.applyScroll(vY, QY);
            break;
          case hq.ViewportResize:
            this.emitter.emit(iq.Resize, {
              width: vY.width,
              height: vY.height
            });
            break;
          case hq.Input:
            if (-1 === vY.id) break;
            if (this.usingVirtualDom) {
              const YY = this.virtualDom.mirror.eT(vY.id);
              if (!YY) return this.debugNodeNotFound(vY, vY.id);
              YY.inputData = vY;
              break
            }
            this.applyInput(vY);
            break;
          case hq.MediaInteraction: {
            const QY = this.usingVirtualDom ? this.virtualDom.mirror.eT(vY.id) : this.mirror.eT(vY.id);
            if (!QY) return this.debugNodeNotFound(vY, vY.id);
            const bY = QY,
              {
                events: lY
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: bY,
              timeOffset: YY.timestamp - lY[0].timestamp,
              mutation: vY
            });
            break
          }
          case hq.StyleSheetRule:
          case hq.StyleDeclaration:
            this.usingVirtualDom ? vY.styleId ? this.constructedStyleMutations.push(vY) : vY.id && (null == (lY = this.virtualDom.mirror.eT(vY.id)) || lY.rules.push(vY)) : this.applyStyleSheetMutation(vY);
            break;
          case hq.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const QY = this.virtualDom.mirror.eT(vY.id);
              if (!QY) return this.debugNodeNotFound(vY, vY.id);
              QY.canvasMutations.push({
                event: YY,
                mutation: vY
              })
            } else {
              const QY = this.mirror.eT(vY.id);
              if (!QY) return this.debugNodeNotFound(vY, vY.id);
              kB({
                event: YY,
                mutation: vY,
                target: QY,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case hq.Font:
            try {
              const YY = new FontFace(vY.family, vY.buffer ? new Uint8Array(JSON.parse(vY.fontSource)) : vY.fontSource, vY.descriptors);
              null == (HY = this.iframe.contentDocument) || HY.fonts.add(YY)
            } catch (qY) {
              this.warn(qY)
            }
            break;
          case hq.Selection:
            if (QY) {
              this.lastSelectionData = vY;
              break
            }
            this.applySelection(vY);
            break;
          case hq.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(vY) : this.applyAdoptedStyleSheet(vY)
        }
      }
      applyMutation(YY, QY) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && QY && (this.usingVirtualDom = !0, uv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const VY in this.legacy_missingNodeRetryMap) try {
            const YY = this.legacy_missingNodeRetryMap[VY],
              QY = iv(YY.node, this.virtualDom, this.mirror);
            QY && (YY.node = QY)
          } catch (BY) {
            this.warn(BY)
          }
        const bY = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        YY.removes = YY.removes.filter((QY => !!bY.eT(QY.id) || (this.warnNodeNotFound(YY, QY.id), !1))), YY.removes.forEach((QY => {
          var lY;
          const HY = bY.eT(QY.id);
          if (!HY) return;
          let vY = bY.eT(QY.parentId);
          if (!vY) return this.warnNodeNotFound(YY, QY.parentId);
          if (QY.isShadow && eq(vY) && (vY = vY.shadowRoot), bY.removeNodeFromMap(HY), vY) try {
            vY.removeChild(HY), this.usingVirtualDom && "#text" === HY.nodeName && "STYLE" === vY.nodeName && (null == (lY = vY.rules) ? void 0 : lY.length) > 0 && (vY.rules = [])
          } catch (BY) {
            if (!(BY instanceof DOMException)) throw BY;
            this.warn("parent could not remove child in mutation", vY, HY, YY)
          }
        }));
        const lY = {
            ...this.legacy_missingNodeRetryMap
          },
          HY = [],
          vY = YY => {
            var QY, vY;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let qY = bY.eT(YY.parentId);
            if (!qY) return YY.node.type === uq.Document ? this.newDocumentQueue.push(YY) : HY.push(YY);
            YY.node.isShadow && (eq(qY) || qY.attachShadow({
              mode: "open"
            }), qY = qY.shadowRoot);
            let BY = null,
              VY = null;
            if (YY.previousId && (BY = bY.eT(YY.previousId)), YY.nextId && (VY = bY.eT(YY.nextId)), (YY => {
                let QY = null;
                return YY.nextId && (QY = bY.eT(YY.nextId)), null !== YY.nextId && void 0 !== YY.nextId && -1 !== YY.nextId && !QY
              })(YY)) return HY.push(YY);
            if (YY.node.rootId && !bY.eT(YY.node.rootId)) return;
            const yY = YY.node.rootId ? bY.eT(YY.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Fq(qY, bY)) return void this.attachDocumentToIframe(YY, qY);
            const pY = (YY, QY) => {
                if (!this.usingVirtualDom) {
                  QV(YY);
                  for (const bY of this.config.plugins || []) bY.onBuild && bY.onBuild(YY, {
                    id: QY,
                    replayer: this
                  })
                }
              },
              ZY = ll(YY.node, {
                doc: yY,
                mirror: bY,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: pY
              });
            if (-1 === YY.previousId || -1 === YY.nextId) return void(lY[YY.node.id] = {
              node: ZY,
              mutation: YY
            });
            const fY = bY.getMeta(qY);
            if (fY && fY.type === uq.Element && YY.node.type === uq.Text) {
              const YY = Array.isArray(qY.childNodes) ? qY.childNodes : Array.from(qY.childNodes);
              if ("textarea" === fY.tagName)
                for (const QY of YY) QY.nodeType === qY.TEXT_NODE && qY.removeChild(QY);
              else if ("style" === fY.tagName && 1 === YY.length)
                for (const QY of YY) QY.nodeType !== qY.TEXT_NODE || bY.hasNode(QY) || (ZY.textContent = QY.textContent, qY.removeChild(QY))
            } else if ((null == fY ? void 0 : fY.type) === uq.Document) {
              const bY = qY;
              YY.node.type === uq.DocumentType && (null == (QY = bY.childNodes[0]) ? void 0 : QY.nodeType) === Node.DOCUMENT_TYPE_NODE && bY.removeChild(bY.childNodes[0]), "HTML" === ZY.nodeName && bY.documentElement && bY.removeChild(bY.documentElement)
            }
            if (BY && BY.nextSibling && BY.nextSibling.parentNode ? qY.insertBefore(ZY, BY.nextSibling) : VY && VY.parentNode ? qY.contains(VY) ? qY.insertBefore(ZY, VY) : qY.insertBefore(ZY, null) : qY.appendChild(ZY), pY(ZY, YY.node.id), this.usingVirtualDom && "#text" === ZY.nodeName && "STYLE" === qY.nodeName && (null == (vY = qY.rules) ? void 0 : vY.length) > 0 && (qY.rules = []), Fq(ZY, this.mirror)) {
              const YY = this.mirror.getId(ZY),
                QY = this.newDocumentQueue.find((QY => QY.parentId === YY));
              QY && (this.attachDocumentToIframe(QY, ZY), this.newDocumentQueue = this.newDocumentQueue.filter((YY => YY !== QY)))
            }(YY.previousId || YY.nextId) && this.legacy_resolveMissingNode(lY, qY, ZY, YY)
          };
        YY.adds.forEach((YY => {
          vY(YY)
        }));
        const qY = Date.now();
        for (; HY.length;) {
          const YY = Cq(HY);
          if (HY.length = 0, Date.now() - qY > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", YY);
            break
          }
          for (const QY of YY) {
            bY.eT(QY.value.parentId) ? oq(QY, (YY => {
              vY(YY)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", QY)
          }
        }
        Object.keys(lY).length && Object.assign(this.legacy_missingNodeRetryMap, lY), Aq(YY.texts).forEach((QY => {
          var lY;
          const HY = bY.eT(QY.id);
          if (!HY) {
            if (YY.removes.find((YY => YY.id === QY.id))) return;
            return this.warnNodeNotFound(YY, QY.id)
          }
          const vY = HY.parentElement;
          if (QY.value && vY && "STYLE" === vY.tagName ? HY.textContent = Rb(QY.value, this.cache) : HY.textContent = QY.value, this.usingVirtualDom) {
            const YY = HY.parentNode;
            (null == (lY = null == YY ? void 0 : YY.rules) ? void 0 : lY.length) > 0 && (YY.rules = [])
          }
        })), YY.attributes.forEach((QY => {
          var lY;
          const HY = bY.eT(QY.id);
          if (!HY) {
            if (YY.removes.find((YY => YY.id === QY.id))) return;
            return this.warnNodeNotFound(YY, QY.id)
          }
          for (const YY in QY.attributes)
            if ("string" === typeof YY) {
              const qY = QY.attributes[YY];
              if (null === qY) HY.removeAttribute(YY), "open" === YY && bV(HY, QY);
              else if ("string" === typeof qY) try {
                if ("_cssText" === YY && ("LINK" === HY.nodeName || "STYLE" === HY.nodeName)) try {
                  const YY = bY.getMeta(HY),
                    lY = ll({
                      ...YY,
                      attributes: {
                        ...YY.attributes,
                        ...QY.attributes
                      }
                    }, {
                      doc: HY.ownerDocument,
                      mirror: bY,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(YY.attributes, QY.attributes);
                  const vY = HY.nextSibling,
                    qY = HY.parentNode;
                  if (lY && qY) {
                    qY.removeChild(HY), qY.insertBefore(lY, vY), bY.replace(QY.id, lY);
                    break
                  }
                } catch (vY) {}
                if ("value" === YY && "TEXTAREA" === HY.nodeName) {
                  const YY = HY;
                  YY.childNodes.forEach((QY => YY.removeChild(QY)));
                  const QY = null == (lY = HY.ownerDocument) ? void 0 : lY.createTextNode(qY);
                  QY && YY.appendChild(QY)
                } else HY.setAttribute(YY, qY);
                "rr_open_mode" === YY && "DIALOG" === HY.nodeName && QV(HY, QY)
              } catch (BY) {
                this.warn("An error occurred may due to the checkout feature.", BY)
              } else if ("style" === YY) {
                const YY = qY,
                  QY = HY;
                for (const bY in YY)
                  if (!1 === YY[bY]) QY.style.removeProperty(bY);
                  else if (YY[bY] instanceof Array) {
                  const lY = YY[bY];
                  QY.style.setProperty(bY, lY[0], lY[1])
                } else {
                  const lY = YY[bY];
                  QY.style.setProperty(bY, lY)
                }
              }
            }
        }))
      }
      applyScroll(YY, QY) {
        var bY, lY;
        const HY = this.mirror.eT(YY.id);
        if (!HY) return this.debugNodeNotFound(YY, YY.id);
        const vY = this.mirror.getMeta(HY);
        if (HY === this.iframe.contentDocument) null == (bY = this.iframe.contentWindow) || bY.scrollTo({
          top: YY.y,
          left: YY.x,
          behavior: QY ? "auto" : "smooth"
        });
        else if ((null == vY ? void 0 : vY.type) === uq.Document) null == (lY = HY.defaultView) || lY.scrollTo({
          top: YY.y,
          left: YY.x,
          behavior: QY ? "auto" : "smooth"
        });
        else try {
          HY.scrollTo({
            top: YY.y,
            left: YY.x,
            behavior: QY ? "auto" : "smooth"
          })
        } catch (qY) {}
      }
      applyInput(YY) {
        const QY = this.mirror.eT(YY.id);
        if (!QY) return this.debugNodeNotFound(YY, YY.id);
        try {
          QY.checked = YY.isChecked, QY.value = YY.text
        } catch (bY) {}
      }
      applySelection(YY) {
        try {
          const QY = new Set,
            bY = YY.TZ.map((YY => {
              let {
                start: bY,
                startOffset: lY,
                end: HY,
                endOffset: vY
              } = YY;
              const qY = this.mirror.eT(bY),
                BY = this.mirror.eT(HY);
              if (!qY || !BY) return;
              const VY = new Range;
              VY.setStart(qY, lY), VY.setEnd(BY, vY);
              const yY = qY.ownerDocument,
                pY = null == yY ? void 0 : yY.getSelection();
              return pY && QY.add(pY), {
                range: VY,
                selection: pY
              }
            }));
          QY.forEach((YY => YY.removeAllRanges())), bY.forEach((YY => {
            var QY;
            return YY && (null == (QY = YY.selection) ? void 0 : QY.addRange(YY.range))
          }))
        } catch (QY) {}
      }
      applyStyleSheetMutation(YY) {
        var QY;
        let bY = null;
        YY.styleId ? bY = this.styleMirror.getStyle(YY.styleId) : YY.id && (bY = (null == (QY = this.mirror.eT(YY.id)) ? void 0 : QY.sheet) || null), bY && (YY.source === hq.StyleSheetRule ? this.applyStyleSheetRule(YY, bY) : YY.source === hq.StyleDeclaration && this.applyStyleDeclaration(YY, bY))
      }
      applyStyleSheetRule(YY, QY) {
        var bY, lY, HY, vY;
        if (null == (bY = YY.adds) || bY.forEach((YY => {
            let {
              rule: bY,
              index: lY
            } = YY;
            try {
              if (Array.isArray(lY)) {
                const {
                  positions: YY,
                  index: HY
                } = Gq(lY), vY = Dq(QY.cssRules, YY);
                null == vY || vY.insertRule(bY, HY)
              } else {
                const YY = void 0 === lY ? void 0 : Math.min(lY, QY.cssRules.length);
                null == QY || QY.insertRule(bY, YY)
              }
            } catch (HY) {}
          })), null == (lY = YY.removes) || lY.forEach((YY => {
            let {
              index: bY
            } = YY;
            try {
              if (Array.isArray(bY)) {
                const {
                  positions: YY,
                  index: lY
                } = Gq(bY), HY = Dq(QY.cssRules, YY);
                null == HY || HY.deleteRule(lY || 0)
              } else null == QY || QY.deleteRule(bY)
            } catch (lY) {}
          })), "string" === typeof YY.replace) try {
          null == (HY = QY.replace) || HY.call(QY, YY.replace)
        } catch (qY) {}
        if ("string" === typeof YY.replaceSync) try {
          null == (vY = QY.replaceSync) || vY.call(QY, YY.replaceSync)
        } catch (qY) {}
      }
      applyStyleDeclaration(YY, QY) {
        if (YY.set) {
          const bY = Dq(QY.rules, YY.index);
          (null == bY ? void 0 : bY.style) && bY.style.setProperty(YY.set.property, YY.set.value, YY.set.priority)
        }
        if (YY.remove) {
          const bY = Dq(QY.rules, YY.index);
          (null == bY ? void 0 : bY.style) && bY.style.removeProperty(YY.remove.property)
        }
      }
      applyAdoptedStyleSheet(YY) {
        var QY;
        const bY = this.mirror.eT(YY.id);
        if (!bY) return;
        null == (QY = YY.styles) || QY.forEach((YY => {
          var QY;
          let lY = null,
            HY = null;
          if (eq(bY) ? HY = (null == (QY = bY.ownerDocument) ? void 0 : QY.defaultView) || null : "#document" === bY.nodeName && (HY = bY.defaultView), HY) try {
            lY = new HY.CSSStyleSheet, this.styleMirror.add(lY, YY.styleId), this.applyStyleSheetRule({
              source: hq.StyleSheetRule,
              adds: YY.rules
            }, lY)
          } catch (vY) {}
        }));
        let lY = 0;
        const HY = (YY, QY) => {
          const bY = QY.map((YY => this.styleMirror.getStyle(YY))).filter((YY => null !== YY));
          eq(YY) ? YY.shadowRoot.adoptedStyleSheets = bY : "#document" === YY.nodeName && (YY.adoptedStyleSheets = bY), bY.length !== QY.length && lY < 10 && (setTimeout((() => HY(YY, QY)), 0 + 100 * lY), lY++)
        };
        HY(bY, YY.styleIds)
      }
      legacy_resolveMissingNode(YY, QY, bY, lY) {
        const {
          previousId: HY,
          nextId: vY
        } = lY, qY = HY && YY[HY], BY = vY && YY[vY];
        if (qY) {
          const {
            node: lY,
            mutation: HY
          } = qY;
          QY.insertBefore(lY, bY), delete YY[HY.node.id], delete this.legacy_missingNodeRetryMap[HY.node.id], (HY.previousId || HY.nextId) && this.legacy_resolveMissingNode(YY, QY, lY, HY)
        }
        if (BY) {
          const {
            node: lY,
            mutation: HY
          } = BY;
          QY.insertBefore(lY, bY.nextSibling), delete YY[HY.node.id], delete this.legacy_missingNodeRetryMap[HY.node.id], (HY.previousId || HY.nextId) && this.legacy_resolveMissingNode(YY, QY, lY, HY)
        }
      }
      moveAndHover(YY, QY, bY, lY, HY) {
        const vY = this.mirror.eT(bY);
        if (!vY) return this.debugNodeNotFound(HY, bY);
        const qY = Kq(vY, this.iframe),
          BY = YY * qY.absoluteScale + qY.x,
          VY = QY * qY.absoluteScale + qY.y;
        this.mouse.style.left = `${BY}px`, this.mouse.style.top = `${VY}px`, lY || this.drawMouseTail({
          x: BY,
          y: VY
        }), this.hoverElements(vY)
      }
      drawMouseTail(YY) {
        if (!this.mouseTail) return;
        const {
          lineCap: QY,
          lineWidth: bY,
          strokeStyle: lY,
          duration: HY
        } = !0 === this.config.mouseTail ? vV : Object.assign({}, vV, this.config.mouseTail), vY = () => {
          if (!this.mouseTail) return;
          const YY = this.mouseTail.getContext("2d");
          YY && this.tailPositions.length && (YY.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), YY.beginPath(), YY.lineWidth = bY, YY.lineCap = QY, YY.strokeStyle = lY, YY.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((QY => YY.lineTo(QY.x, QY.y))), YY.stroke())
        };
        this.tailPositions.push(YY), vY(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((QY => QY !== YY)), vY()
        }), HY / this.speedService.state.context.timer.speed)
      }
      hoverElements(YY) {
        var QY;
        null == (QY = this.lastHoveredRootNode || this.iframe.contentDocument) || QY.querySelectorAll(".\\:hover").forEach((YY => {
          YY.classList.remove(":hover")
        })), this.lastHoveredRootNode = YY.getRootNode();
        let bY = YY;
        for (; bY;) bY.classList && bY.classList.add(":hover"), bY = bY.parentElement
      }
      isUserInteraction(YY) {
        return YY.type === cq.IncrementalSnapshot && (YY.data.source > hq.Mutation && YY.data.source <= hq.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(iq.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(YY, QY) {
        this.warn(`Node with id '${QY}' not found. `, YY)
      }
      warnCanvasMutationFailed(YY, QY) {
        this.warn("Has error on canvas update", QY, "canvas mutation:", YY)
      }
      debugNodeNotFound(YY, QY) {
        this.debug(`Node with id '${QY}' not found. `, YY)
      }
      warn() {
        if (this.config.showWarning) {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.config.logger.warn(HV, ...QY)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var YY = arguments.length, QY = new Array(YY), bY = 0; bY < YY; bY++) QY[bY] = arguments[bY];
          this.config.logger.log(HV, ...QY)
        }
      }
    }
    const {
      addCustomEvent: VV
    } = cB, {
      freezePage: yV
    } = cB, {
      takeFullSnapshot: pV
    } = cB
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);