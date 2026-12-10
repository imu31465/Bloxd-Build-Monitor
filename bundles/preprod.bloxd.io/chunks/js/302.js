/*! For license information please see u5xdw.302.36a39505.chunk.js.LICENSE.txt */
export const id = 302;
export const ids = [302];
export const modules = {
  41862: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => OZ,
      e: () => kZ,
      g: () => hZ,
      k: () => SR
    });
    var mr, xr = Object.defineProperty,
      Vr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? xr(rr, Wr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: or
      }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
      Zr = Object.defineProperty,
      dr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? Zr(rr, Wr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: or
      }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
      Rr = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(Rr || {});
    const gr = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Xr = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      nr = {},
      Sr = {};

    function Er(rr) {
      if (nr[rr]) return nr[rr];
      const Wr = globalThis[rr],
        or = Wr.prototype,
        mr = rr in gr ? gr[rr] : void 0,
        xr = Boolean(mr && mr.every((rr => {
          var Wr, mr;
          return Boolean(null == (mr = null == (Wr = Object.getOwnPropertyDescriptor(or, rr)) ? void 0 : Wr.get) ? void 0 : mr.toString().includes("[native code]"))
        }))),
        Vr = rr in Xr ? Xr[rr] : void 0,
        Zr = Boolean(Vr && Vr.every((rr => {
          var Wr;
          return "function" === typeof or[rr] && (null == (Wr = or[rr]) ? void 0 : Wr.toString().includes("[native code]"))
        })));
      if (xr && Zr && !globalThis.Zone) return nr[rr] = Wr.prototype, Wr.prototype;
      try {
        const mr = document.createElement("iframe");
        mr.style.display = "none", document.body.appendChild(mr);
        const xr = mr.contentWindow;
        if (!xr) return Wr.prototype;
        const Vr = xr[rr].prototype;
        if (!Vr) return mr.remove(), or;
        const Zr = navigator.userAgent;
        return Zr.includes("Safari") && !Zr.includes("Chrome") ? (mr.classList.add("rr-block"), mr.setAttribute("__rrwebUntaintedMutationObserver", ""), Sr[rr] = () => mr.remove()) : mr.remove(), nr[rr] = Vr
      } catch {
        return or
      }
    }
    const Br = {};

    function Nr(rr, Wr, or) {
      var mr, xr;
      const Vr = null == (mr = Br[rr]) ? void 0 : mr[or];
      if (Vr) return Vr.call(Wr);
      const Zr = Er(rr),
        dr = null == (xr = Object.getOwnPropertyDescriptor(Zr, or)) ? void 0 : xr.get;
      return dr ? ((Br[rr] || (Br[rr] = {}))[or] = dr, dr.call(Wr)) : Wr[or]
    }
    const Ur = {};

    function zr(rr, Wr, or) {
      const mr = `${rr}.${String(or)}`;
      if (Ur[mr]) return Ur[mr].bind(Wr);
      const xr = Er(rr)[or];
      return "function" !== typeof xr ? Wr[or] : (Ur[mr] = xr, xr.bind(Wr))
    }
    let Dr = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (Dr = () => (new Date).getTime());
    const pr = {
      ownerDocument: function(rr) {
        return Nr("Node", rr, "ownerDocument")
      },
      childNodes: function(rr) {
        return Nr("Node", rr, "childNodes")
      },
      parentNode: function(rr) {
        return Nr("Node", rr, "parentNode")
      },
      parentElement: function(rr) {
        return Nr("Node", rr, "parentElement")
      },
      textContent: function(rr) {
        return Nr("Node", rr, "textContent")
      },
      firstChild: function(rr) {
        return Nr("Node", rr, "firstChild")
      },
      lastChild: function(rr) {
        return Nr("Node", rr, "lastChild")
      },
      nextSibling: function(rr) {
        return Nr("Node", rr, "nextSibling")
      },
      previousSibling: function(rr) {
        return Nr("Node", rr, "previousSibling")
      },
      contains: function(rr, Wr) {
        return zr("Node", rr, "contains")(Wr)
      },
      getRootNode: function(rr) {
        return zr("Node", rr, "getRootNode")()
      },
      host: function(rr) {
        return rr && "host" in rr ? Nr("ShadowRoot", rr, "host") : null
      },
      styleSheets: function(rr) {
        return rr.styleSheets
      },
      shadowRoot: function(rr) {
        return rr && "shadowRoot" in rr ? Nr("Element", rr, "shadowRoot") : null
      },
      querySelector: function(rr, Wr) {
        return Nr("Element", rr, "querySelector")(Wr)
      },
      querySelectorAll: function(rr, Wr) {
        return Nr("Element", rr, "querySelectorAll")(Wr)
      },
      nowTimestamp: Dr,
      mutationObserverCtor: function() {
        return [Er("MutationObserver").constructor, Sr.MutationObserver ?? (() => {})]
      },
      patch: function(rr, Wr, or) {
        try {
          if (!(Wr in rr)) return () => {};
          const mr = rr[Wr],
            xr = or(mr);
          return "function" === typeof xr && (xr.prototype = xr.prototype || {}, Object.defineProperties(xr, {
            __rrweb_original__: {
              enumerable: !1,
              value: mr
            }
          })), rr[Wr] = xr, () => {
            rr[Wr] = mr
          }
        } catch {
          return () => {}
        }
      }
    };

    function Kr(rr) {
      return rr.nodeType === rr.ELEMENT_NODE
    }

    function Lr(rr) {
      const Wr = rr && "host" in rr && "mode" in rr && pr.host(rr) || null;
      return Boolean(Wr && "shadowRoot" in Wr && pr.shadowRoot(Wr) === rr)
    }

    function lr(rr) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(rr)
    }

    function Qr(rr) {
      try {
        const or = rr.rules || rr.cssRules;
        if (!or) return null;
        let mr = rr.href;
        !mr && rr.ownerNode && (mr = rr.ownerNode.baseURI);
        const xr = Array.from(or, (rr => Fr(rr, mr))).join("");
        return (Wr = xr).includes(" background-clip: text;") && !Wr.includes(" -webkit-background-clip: text;") && (Wr = Wr.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Wr
      } catch (or) {
        return null
      }
      var Wr
    }

    function Fr(rr, Wr) {
      if (function(rr) {
          return "styleSheet" in rr
        }(rr)) {
        let Wr;
        try {
          Wr = Qr(rr.styleSheet) || function(rr) {
            const {
              cssText: Wr
            } = rr;
            if (Wr.split('"').length < 3) return Wr;
            const or = ["@import", `url(${JSON.stringify(rr.href)})`];
            return "" === rr.layerName ? or.push("layer") : rr.layerName && or.push(`layer(${rr.layerName})`), rr.supportsText && or.push(`supports(${rr.supportsText})`), rr.media.length && or.push(rr.media.mediaText), or.join(" ") + ";"
          }(rr)
        } catch (or) {
          Wr = rr.cssText
        }
        return rr.styleSheet.href ? tr(Wr, rr.styleSheet.href) : Wr
      } {
        let or = rr.cssText;
        return function(rr) {
          return "selectorText" in rr
        }(rr) && rr.selectorText.includes(":") && (or = function(rr) {
          const Wr = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return rr.replace(Wr, "$1\\$2")
        }(or)), Wr ? tr(or, Wr) : or
      }
    }
    class ar {
      constructor() {
        dr(this, "idNodeMap", new Map), dr(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Wr;
        if (!rr) return -1;
        return (null == (Wr = this.getMeta(rr)) ? void 0 : Wr.id) ?? -1
      }
      RH(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Wr = this.getId(rr);
        this.idNodeMap.delete(Wr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Wr) {
        const or = Wr.id;
        this.idNodeMap.set(or, rr), this.nodeMetaMap.set(rr, Wr)
      }
      replace(rr, Wr) {
        const or = this.RH(rr);
        if (or) {
          const rr = this.nodeMetaMap.get(or);
          rr && this.nodeMetaMap.set(Wr, rr)
        }
        this.idNodeMap.set(rr, Wr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Cr() {
      return new ar
    }

    function Ar(rr) {
      let {
        element: Wr,
        maskInputOptions: or,
        tagName: mr,
        type: xr,
        value: Vr,
        maskInputFn: Zr
      } = rr, dr = Vr || "";
      const Rr = xr && fr(xr);
      return (or[mr.toLowerCase()] || Rr && or[Rr]) && (dr = Zr ? Zr(dr, Wr) : "*".repeat(dr.length)), dr
    }

    function fr(rr) {
      return rr.toLowerCase()
    }
    const wr = "__rrweb_original__";

    function Or(rr) {
      const Wr = rr.type;
      return rr.hasAttribute("data-rr-is-password") ? "password" : Wr ? fr(Wr) : null
    }

    function kr(rr, Wr) {
      let or;
      try {
        or = new URL(rr, Wr ?? window.location.href)
      } catch (xr) {
        return null
      }
      const mr = or.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == mr ? void 0 : mr[1]) ?? null
    }
    const hr = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      cr = /^(?:[a-z+]+:)?\/\//i,
      br = /^www\..*/i,
      Gr = /^(data:)([^,]*),(.*)/i;

    function tr(rr, Wr) {
      return (rr || "").replace(hr, ((rr, or, mr, xr, Vr, Zr) => {
        const dr = mr || Vr || Zr,
          Rr = or || xr || "";
        if (!dr) return rr;
        if (cr.test(dr) || br.test(dr)) return `url(${Rr}${dr}${Rr})`;
        if (Gr.test(dr)) return `url(${Rr}${dr}${Rr})`;
        if ("/" === dr[0]) return `url(${Rr}${function(rr){let Wr="";return Wr=rr.indexOf("//")>-1?rr.split("/").slice(0,3).join("/"):rr.split("/")[0],Wr=Wr.split("?")[0],Wr}(Wr)+dr}${Rr})`;
        const gr = dr.split("#")[0],
          Xr = dr.substring(gr.length),
          nr = Wr.split("#")[0].split("/"),
          Sr = gr.split("/");
        nr.pop();
        for (const Wr of Sr) "." !== Wr && (".." === Wr ? nr.pop() : nr.push(Wr));
        return `url(${Rr}${nr.join("/")}${Xr}${Rr})`
      }))
    }
    const er = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ir = new RegExp(`${er}|\\b(0)px?`, "g"),
      vr = new RegExp(er, "g");

    function Mr(rr) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? rr.replace(vr, "") : rr.replace(Ir, "$1")
    }

    function Jr(rr, Wr) {
      return function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const mr = Array.from(Wr.childNodes),
          xr = [];
        let Vr = 0;
        if (mr.length > 1 && rr && "string" === typeof rr) {
          let Wr = Mr(rr, or);
          const Zr = Wr.length / rr.length;
          for (let dr = 1; dr < mr.length; dr++)
            if (mr[dr].textContent && "string" === typeof mr[dr].textContent) {
              const Rr = Mr(mr[dr].textContent, or),
                gr = 100;
              let Xr = 3;
              for (; Xr < Rr.length && (Rr[Xr].match(/[a-zA-Z0-9]/) || -1 !== Rr.indexOf(Rr.substring(0, Xr), 1)); Xr++);
              for (; Xr < Rr.length; Xr++) {
                let nr = Rr.substring(0, Xr),
                  Sr = Wr.split(nr),
                  Er = -1;
                if (2 === Sr.length) Er = Sr[0].length;
                else if (Sr.length > 2 && "" === Sr[0] && "" !== mr[dr - 1].textContent) Er = Wr.indexOf(nr, 1);
                else if (1 === Sr.length) {
                  if (nr = nr.substring(0, nr.length - 1), Sr = Wr.split(nr), Sr.length <= 1) return xr.push(rr), xr;
                  Xr = gr + 1
                } else Xr === Rr.length - 1 && (Er = Wr.indexOf(nr));
                if (Sr.length >= 2 && Xr > gr) {
                  const rr = mr[dr - 1].textContent;
                  if (rr && "string" === typeof rr) {
                    const or = Mr(rr).length;
                    Er = Wr.indexOf(nr, or)
                  } - 1 === Er && (Er = Sr[0].length)
                }
                if (-1 !== Er) {
                  let dr = Math.floor(Er / Zr);
                  for (; dr > 0 && dr < rr.length;) {
                    if (Vr += 1, Vr > 50 * mr.length) return xr.push(rr), xr;
                    const Rr = Mr(rr.substring(0, dr), or);
                    if (Rr.length === Er) {
                      xr.push(rr.substring(0, dr)), rr = rr.substring(dr), Wr = Wr.substring(Er);
                      break
                    }
                    Rr.length < Er ? dr += Math.max(1, Math.floor((Er - Rr.length) / Zr)) : dr -= Math.max(1, Math.floor((Rr.length - Er) * Zr))
                  }
                  break
                }
              }
            }
        }
        return xr.push(rr), xr
      }(rr, Wr).join("/* rr_split */")
    }
    let qr = 1;
    const Hr = new RegExp("[^a-z0-9-_:]");

    function ur() {
      return qr++
    }
    let Tr, Yr;
    const sr = /^[^ \t\n\r\u000c]+/,
      yr = /^[, \t\n\r\u000c]+/;
    const ir = new WeakMap;

    function Pr(rr, Wr) {
      return Wr && "" !== Wr.trim() ? rW(rr, Wr) : Wr
    }

    function jr(rr) {
      return Boolean("svg" === rr.tagName || rr.ownerSVGElement)
    }

    function rW(rr, Wr) {
      let or = ir.get(rr);
      if (or || (or = rr.createElement("a"), ir.set(rr, or)), Wr) {
        if (Wr.startsWith("blob:") || Wr.startsWith("data:")) return Wr
      } else Wr = "";
      return or.setAttribute("href", Wr), or.href
    }

    function WW(rr, Wr, or, mr) {
      return mr ? "src" === or || "href" === or && ("use" !== Wr || "#" !== mr[0]) || "xlink:href" === or && "#" !== mr[0] || "background" === or && ["table", "td", "th"].includes(Wr) ? Pr(rr, mr) : "srcset" === or ? function(rr, Wr) {
        if ("" === Wr.trim()) return Wr;
        let or = 0;

        function mr(rr) {
          let mr;
          const xr = rr.exec(Wr.substring(or));
          return xr ? (mr = xr[0], or += mr.length, mr) : ""
        }
        const xr = [];
        for (; mr(yr), !(or >= Wr.length);) {
          let Vr = mr(sr);
          if ("," === Vr.slice(-1)) Vr = Pr(rr, Vr.substring(0, Vr.length - 1)), xr.push(Vr);
          else {
            let mr = "";
            Vr = Pr(rr, Vr);
            let Zr = !1;
            for (;;) {
              const rr = Wr.charAt(or);
              if ("" === rr) {
                xr.push((Vr + mr).trim());
                break
              }
              if (Zr) ")" === rr && (Zr = !1);
              else {
                if ("," === rr) {
                  or += 1, xr.push((Vr + mr).trim());
                  break
                }
                "(" === rr && (Zr = !0)
              }
              mr += rr, or += 1
            }
          }
        }
        return xr.join(", ")
      }(rr, mr) : "style" === or ? tr(mr, rW(rr)) : "object" === Wr && "data" === or ? Pr(rr, mr) : mr : mr
    }

    function oW(rr, Wr, or) {
      return ["video", "audio"].includes(rr) && "autoplay" === fr(Wr)
    }

    function mW(rr, Wr, or) {
      if (!rr) return !1;
      if (rr.nodeType !== rr.ELEMENT_NODE) return !!or && mW(pr.parentNode(rr), Wr, or);
      for (let mr = rr.classList.length; mr--;) {
        const or = rr.classList[mr];
        if (Wr.test(or)) return !0
      }
      return !!or && mW(pr.parentNode(rr), Wr, or)
    }

    function xW(rr, Wr, or, mr) {
      let xr;
      if (Kr(rr)) {
        if (xr = rr, !pr.childNodes(xr).length) return !1
      } else {
        if (null === pr.parentElement(rr)) return !1;
        xr = pr.parentElement(rr)
      }
      try {
        if ("string" === typeof Wr) {
          if (mr) {
            if (xr.closest(`.${Wr}`)) return !0
          } else if (xr.classList.contains(Wr)) return !0
        } else if (mW(xr, Wr, mr)) return !0;
        if (or)
          if (mr) {
            if (xr.closest(or)) return !0
          } else if (xr.matches(or)) return !0
      } catch (Vr) {}
      return !1
    }

    function VW(rr, Wr) {
      const {
        doc: or,
        mirror: mr,
        blockClass: xr,
        blockSelector: Vr,
        needsMask: Zr,
        inlineStylesheet: dr,
        maskInputOptions: gr = {},
        maskTextFn: Xr,
        maskInputFn: nr,
        dataURLOptions: Sr = {},
        inlineImages: Er,
        recordCanvas: Br,
        keepIframeSrcFn: Nr,
        newlyAddedElement: Ur = !1,
        cssCaptured: zr = !1
      } = Wr, Dr = function(rr, Wr) {
        if (!Wr.hasNode(rr)) return;
        const or = Wr.getId(rr);
        return 1 === or ? void 0 : or
      }(or, mr);
      switch (rr.nodeType) {
        case rr.DOCUMENT_NODE:
          return "CSS1Compat" !== rr.compatMode ? {
            type: Rr.Document,
            childNodes: [],
            compatMode: rr.compatMode
          } : {
            type: Rr.Document,
            childNodes: []
          };
        case rr.DOCUMENT_TYPE_NODE:
          return {
            type: Rr.DocumentType, name: rr.name, publicId: rr.publicId, systemId: rr.systemId, rootId: Dr
          };
        case rr.ELEMENT_NODE:
          return function(rr, Wr) {
            const {
              doc: or,
              blockClass: mr,
              blockSelector: xr,
              inlineStylesheet: Vr,
              maskInputOptions: Zr = {},
              maskInputFn: dr,
              dataURLOptions: gr = {},
              inlineImages: Xr,
              recordCanvas: nr,
              keepIframeSrcFn: Sr,
              newlyAddedElement: Er = !1,
              rootId: Br
            } = Wr, Nr = function(rr, Wr, or) {
              try {
                if ("string" === typeof Wr) {
                  if (rr.classList.contains(Wr)) return !0
                } else
                  for (let or = rr.classList.length; or--;) {
                    const mr = rr.classList[or];
                    if (Wr.test(mr)) return !0
                  }
                if (or) return rr.matches(or)
              } catch (mr) {}
              return !1
            }(rr, mr, xr), Ur = function(rr) {
              if (rr instanceof HTMLFormElement) return "form";
              const Wr = fr(rr.tagName);
              return Hr.test(Wr) ? "div" : Wr
            }(rr);
            let zr = {};
            const Dr = rr.attributes.length;
            for (let Rr = 0; Rr < Dr; Rr++) {
              const Wr = rr.attributes[Rr];
              oW(Ur, Wr.name, Wr.value) || (zr[Wr.name] = WW(or, Ur, fr(Wr.name), Wr.value))
            }
            if ("link" === Ur && Vr) {
              const Wr = Array.from(or.styleSheets).find((Wr => Wr.href === rr.href));
              let mr = null;
              Wr && (mr = Qr(Wr)), mr && (delete zr.rel, delete zr.href, zr._cssText = mr)
            }
            if ("style" === Ur && rr.sheet) {
              let Wr = Qr(rr.sheet);
              Wr && (rr.childNodes.length > 1 && (Wr = Jr(Wr, rr)), zr._cssText = Wr)
            }
            if (["input", "textarea", "select"].includes(Ur)) {
              const Wr = rr.value,
                or = rr.checked;
              "radio" !== zr.type && "checkbox" !== zr.type && "submit" !== zr.type && "button" !== zr.type && Wr ? zr.value = Ar({
                element: rr,
                type: Or(rr),
                tagName: Ur,
                value: Wr,
                maskInputOptions: Zr,
                maskInputFn: dr
              }) : or && (zr.checked = or)
            }
            "option" === Ur && (rr.selected && !Zr.select ? zr.selected = !0 : delete zr.selected);
            "dialog" === Ur && rr.open && (zr.rr_open_mode = rr.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Ur && nr)
              if ("2d" === rr.__context)(function(rr) {
                const Wr = rr.getContext("2d");
                if (!Wr) return !0;
                for (let or = 0; or < rr.width; or += 50)
                  for (let mr = 0; mr < rr.height; mr += 50) {
                    const xr = Wr.getImageData,
                      Vr = wr in xr ? xr[wr] : xr;
                    if (new Uint32Array(Vr.call(Wr, or, mr, Math.min(50, rr.width - or), Math.min(50, rr.height - mr)).data.buffer).some((rr => 0 !== rr))) return !1
                  }
                return !0
              })(rr) || (zr.rr_dataURL = rr.toDataURL(gr.type, gr.quality));
              else if (!("__context" in rr)) {
              const Wr = rr.toDataURL(gr.type, gr.quality),
                mr = or.createElement("canvas");
              mr.width = rr.width, mr.height = rr.height;
              Wr !== mr.toDataURL(gr.type, gr.quality) && (zr.rr_dataURL = Wr)
            }
            if ("img" === Ur && Xr) {
              Tr || (Tr = or.createElement("canvas"), Yr = Tr.getContext("2d"));
              const Wr = rr,
                mr = Wr.currentSrc || Wr.getAttribute("src") || "<unknown-src>",
                xr = Wr.crossOrigin,
                Vr = () => {
                  Wr.removeEventListener("load", Vr);
                  try {
                    Tr.width = Wr.naturalWidth, Tr.height = Wr.naturalHeight, Yr.drawImage(Wr, 0, 0), zr.rr_dataURL = Tr.toDataURL(gr.type, gr.quality)
                  } catch (rr) {
                    if ("anonymous" !== Wr.crossOrigin) return Wr.crossOrigin = "anonymous", void(Wr.complete && 0 !== Wr.naturalWidth ? Vr() : Wr.addEventListener("load", Vr));
                    console.warn(`Cannot inline img src=${mr}! Error: ${rr}`)
                  }
                  "anonymous" === Wr.crossOrigin && (xr ? zr.crossOrigin = xr : Wr.removeAttribute("crossorigin"))
                };
              Wr.complete && 0 !== Wr.naturalWidth ? Vr() : Wr.addEventListener("load", Vr)
            }
            if (["audio", "video"].includes(Ur)) {
              const Wr = zr;
              Wr.rr_mediaState = rr.paused ? "paused" : "played", Wr.rr_mediaCurrentTime = rr.currentTime, Wr.rr_mediaPlaybackRate = rr.playbackRate, Wr.rr_mediaMuted = rr.muted, Wr.rr_mediaLoop = rr.loop, Wr.rr_mediaVolume = rr.volume
            }
            Er || (rr.scrollLeft && (zr.rr_scrollLeft = rr.scrollLeft), rr.scrollTop && (zr.rr_scrollTop = rr.scrollTop));
            if (Nr) {
              const {
                width: Wr,
                height: or
              } = rr.getBoundingClientRect();
              zr = {
                class: zr.class,
                rr_width: `${Wr}px`,
                rr_height: `${or}px`
              }
            }
            "iframe" !== Ur || Sr(zr.src) || (rr.contentDocument || (zr.rr_src = zr.src), delete zr.src);
            let pr;
            try {
              customElements.get(Ur) && (pr = !0)
            } catch (Kr) {}
            return {
              type: Rr.Element,
              tagName: Ur,
              attributes: zr,
              childNodes: [],
              isSVG: jr(rr) || void 0,
              needBlock: Nr,
              rootId: Br,
              isCustom: pr
            }
          }(rr, {
            doc: or,
            blockClass: xr,
            blockSelector: Vr,
            inlineStylesheet: dr,
            maskInputOptions: gr,
            maskInputFn: nr,
            dataURLOptions: Sr,
            inlineImages: Er,
            recordCanvas: Br,
            keepIframeSrcFn: Nr,
            newlyAddedElement: Ur,
            rootId: Dr
          });
        case rr.TEXT_NODE:
          return function(rr, Wr) {
            const {
              needsMask: or,
              maskTextFn: mr,
              rootId: xr,
              cssCaptured: Vr
            } = Wr, Zr = pr.parentNode(rr), dr = Zr && Zr.tagName;
            let gr = "";
            const Xr = "STYLE" === dr || void 0,
              nr = "SCRIPT" === dr || void 0;
            nr ? gr = "SCRIPT_PLACEHOLDER" : Vr || (gr = pr.textContent(rr), Xr && gr && (gr = tr(gr, rW(Wr.doc))));
            !Xr && !nr && gr && or && (gr = mr ? mr(gr, pr.parentElement(rr)) : gr.replace(/[\S]/g, "*"));
            return {
              type: Rr.Text,
              textContent: gr || "",
              rootId: xr
            }
          }(rr, {
            doc: or,
            needsMask: Zr,
            maskTextFn: Xr,
            rootId: Dr,
            cssCaptured: zr
          });
        case rr.CDATA_SECTION_NODE:
          return {
            type: Rr.CDATA, textContent: "", rootId: Dr
          };
        case rr.COMMENT_NODE:
          return {
            type: Rr.Comment, textContent: pr.textContent(rr) || "", rootId: Dr
          };
        default:
          return !1
      }
    }

    function ZW(rr) {
      return void 0 === rr || null === rr ? "" : rr.toLowerCase()
    }

    function dW(rr) {
      return !0 === rr || "all" === rr ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === rr,
        headMetaDescKeywords: "all" === rr,
        headTitleMutations: "all" === rr
      } : rr || {}
    }

    function RW(rr, Wr) {
      const {
        doc: or,
        mirror: mr,
        blockClass: xr,
        blockSelector: Vr,
        maskTextClass: Zr,
        maskTextSelector: dr,
        skipChild: gr = !1,
        inlineStylesheet: Xr = !0,
        maskInputOptions: nr = {},
        maskTextFn: Sr,
        maskInputFn: Er,
        slimDOMOptions: Br,
        dataURLOptions: Nr = {},
        inlineImages: Ur = !1,
        recordCanvas: zr = !1,
        onSerialize: Dr,
        onIframeLoad: Qr,
        iframeLoadTimeout: Fr = 5e3,
        onStylesheetLoad: ar,
        stylesheetLoadTimeout: Cr = 5e3,
        keepIframeSrcFn: Ar = () => !1,
        newlyAddedElement: fr = !1,
        cssCaptured: wr = !1
      } = Wr;
      let {
        needsMask: Or
      } = Wr, {
        preserveWhiteSpace: hr = !0
      } = Wr;
      if (!Or) {
        Or = xW(rr, Zr, dr, void 0 === Or)
      }
      const cr = VW(rr, {
        doc: or,
        mirror: mr,
        blockClass: xr,
        blockSelector: Vr,
        needsMask: Or,
        inlineStylesheet: Xr,
        maskInputOptions: nr,
        maskTextFn: Sr,
        maskInputFn: Er,
        dataURLOptions: Nr,
        inlineImages: Ur,
        recordCanvas: zr,
        keepIframeSrcFn: Ar,
        newlyAddedElement: fr,
        cssCaptured: wr
      });
      if (!cr) return console.warn(rr, "not serialized"), null;
      let br;
      br = mr.hasNode(rr) ? mr.getId(rr) : function(rr, Wr) {
        if (Wr.comment && rr.type === Rr.Comment) return !0;
        if (rr.type === Rr.Element) {
          if (Wr.script && ("script" === rr.tagName || "link" === rr.tagName && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === rr.tagName && "prefetch" === rr.attributes.rel && "string" === typeof rr.attributes.href && "js" === kr(rr.attributes.href))) return !0;
          if (Wr.headFavicon && ("link" === rr.tagName && "shortcut icon" === rr.attributes.rel || "meta" === rr.tagName && (ZW(rr.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === ZW(rr.attributes.name) || "icon" === ZW(rr.attributes.rel) || "apple-touch-icon" === ZW(rr.attributes.rel) || "shortcut icon" === ZW(rr.attributes.rel)))) return !0;
          if ("meta" === rr.tagName) {
            if (Wr.headMetaDescKeywords && ZW(rr.attributes.name).match(/^description|keywords$/)) return !0;
            if (Wr.headMetaSocial && (ZW(rr.attributes.property).match(/^(og|twitter|fb):/) || ZW(rr.attributes.name).match(/^(og|twitter):/) || "pinterest" === ZW(rr.attributes.name))) return !0;
            if (Wr.headMetaRobots && ("robots" === ZW(rr.attributes.name) || "googlebot" === ZW(rr.attributes.name) || "bingbot" === ZW(rr.attributes.name))) return !0;
            if (Wr.headMetaHttpEquiv && void 0 !== rr.attributes["http-equiv"]) return !0;
            if (Wr.headMetaAuthorship && ("author" === ZW(rr.attributes.name) || "generator" === ZW(rr.attributes.name) || "framework" === ZW(rr.attributes.name) || "publisher" === ZW(rr.attributes.name) || "progid" === ZW(rr.attributes.name) || ZW(rr.attributes.property).match(/^article:/) || ZW(rr.attributes.property).match(/^product:/))) return !0;
            if (Wr.headMetaVerification && ("google-site-verification" === ZW(rr.attributes.name) || "yandex-verification" === ZW(rr.attributes.name) || "csrf-token" === ZW(rr.attributes.name) || "p:domain_verify" === ZW(rr.attributes.name) || "verify-v1" === ZW(rr.attributes.name) || "verification" === ZW(rr.attributes.name) || "shopify-checkout-api-token" === ZW(rr.attributes.name))) return !0
          }
        }
        return !1
      }(cr, Br) || !hr && cr.type === Rr.Text && !cr.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ur();
      const Gr = Object.assign(cr, {
        id: br
      });
      if (mr.add(rr, Gr), -2 === br) return null;
      Dr && Dr(rr);
      let tr = !gr;
      if (Gr.type === Rr.Element) {
        tr = tr && !Gr.needBlock, delete Gr.needBlock;
        const Wr = pr.shadowRoot(rr);
        Wr && lr(Wr) && (Gr.isShadowHost = !0)
      }
      if ((Gr.type === Rr.Document || Gr.type === Rr.Element) && tr) {
        Br.headWhitespace && Gr.type === Rr.Element && "head" === Gr.tagName && (hr = !1);
        const Wr = {
          doc: or,
          mirror: mr,
          blockClass: xr,
          blockSelector: Vr,
          needsMask: Or,
          maskTextClass: Zr,
          maskTextSelector: dr,
          skipChild: gr,
          inlineStylesheet: Xr,
          maskInputOptions: nr,
          maskTextFn: Sr,
          maskInputFn: Er,
          slimDOMOptions: Br,
          dataURLOptions: Nr,
          inlineImages: Ur,
          recordCanvas: zr,
          preserveWhiteSpace: hr,
          onSerialize: Dr,
          onIframeLoad: Qr,
          iframeLoadTimeout: Fr,
          onStylesheetLoad: ar,
          stylesheetLoadTimeout: Cr,
          keepIframeSrcFn: Ar,
          cssCaptured: !1
        };
        if (Gr.type === Rr.Element && "textarea" === Gr.tagName && void 0 !== Gr.attributes.value);
        else {
          Gr.type === Rr.Element && void 0 !== Gr.attributes._cssText && "string" === typeof Gr.attributes._cssText && (Wr.cssCaptured = !0);
          for (const or of Array.from(pr.childNodes(rr))) {
            const rr = RW(or, Wr);
            rr && Gr.childNodes.push(rr)
          }
        }
        let Lr = null;
        if (Kr(rr) && (Lr = pr.shadowRoot(rr)))
          for (const rr of Array.from(pr.childNodes(Lr))) {
            const or = RW(rr, Wr);
            or && (lr(Lr) && (or.isShadow = !0), Gr.childNodes.push(or))
          }
      }
      const er = pr.parentNode(rr);
      return er && Lr(er) && lr(er) && (Gr.isShadow = !0), Gr.type === Rr.Element && "iframe" === Gr.tagName && function(rr, Wr, or) {
        const mr = rr.contentWindow;
        if (!mr) return;
        let xr, Vr = !1;
        try {
          xr = mr.document.readyState
        } catch (dr) {
          return
        }
        if ("complete" !== xr) {
          const mr = setTimeout((() => {
            Vr || (Wr(), Vr = !0)
          }), or);
          return void rr.addEventListener("load", (() => {
            clearTimeout(mr), Vr = !0, Wr()
          }))
        }
        const Zr = "about:blank";
        if (mr.location.href !== Zr || rr.src === Zr || "" === rr.src) return setTimeout(Wr, 0), rr.addEventListener("load", Wr);
        rr.addEventListener("load", Wr)
      }(rr, (() => {
        const Wr = rr.contentDocument;
        if (Wr && Qr) {
          const or = RW(Wr, {
            doc: Wr,
            mirror: mr,
            blockClass: xr,
            blockSelector: Vr,
            needsMask: Or,
            maskTextClass: Zr,
            maskTextSelector: dr,
            skipChild: !1,
            inlineStylesheet: Xr,
            maskInputOptions: nr,
            maskTextFn: Sr,
            maskInputFn: Er,
            slimDOMOptions: Br,
            dataURLOptions: Nr,
            inlineImages: Ur,
            recordCanvas: zr,
            preserveWhiteSpace: hr,
            onSerialize: Dr,
            onIframeLoad: Qr,
            iframeLoadTimeout: Fr,
            onStylesheetLoad: ar,
            stylesheetLoadTimeout: Cr,
            keepIframeSrcFn: Ar
          });
          or && Qr(rr, or)
        }
      }), Fr), Gr.type === Rr.Element && "link" === Gr.tagName && "string" === typeof Gr.attributes.rel && ("stylesheet" === Gr.attributes.rel || "preload" === Gr.attributes.rel && "string" === typeof Gr.attributes.href && "css" === kr(Gr.attributes.href)) && function(rr, Wr, or) {
        let mr, xr = !1;
        try {
          mr = rr.sheet
        } catch (Zr) {
          return
        }
        if (mr) return;
        const Vr = setTimeout((() => {
          xr || (Wr(), xr = !0)
        }), or);
        rr.addEventListener("load", (() => {
          clearTimeout(Vr), xr = !0, Wr()
        }))
      }(rr, (() => {
        if (ar) {
          const Wr = RW(rr, {
            doc: or,
            mirror: mr,
            blockClass: xr,
            blockSelector: Vr,
            needsMask: Or,
            maskTextClass: Zr,
            maskTextSelector: dr,
            skipChild: !1,
            inlineStylesheet: Xr,
            maskInputOptions: nr,
            maskTextFn: Sr,
            maskInputFn: Er,
            slimDOMOptions: Br,
            dataURLOptions: Nr,
            inlineImages: Ur,
            recordCanvas: zr,
            preserveWhiteSpace: hr,
            onSerialize: Dr,
            onIframeLoad: Qr,
            iframeLoadTimeout: Fr,
            onStylesheetLoad: ar,
            stylesheetLoadTimeout: Cr,
            keepIframeSrcFn: Ar
          });
          Wr && ar(rr, Wr)
        }
      }), Cr), Gr
    }
    const gW = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      XW = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(rr) {
            rr.params.match(gW) && (rr.params = rr.params.replace(gW, "$1-$2"))
          }
        })
      },
      nW = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const rr = [];
          return {
            Rule: function(Wr) {
              -1 === rr.indexOf(Wr) && (rr.push(Wr), Wr.selectors.forEach((function(rr) {
                rr.includes(":hover") && (Wr.selector += ",\n" + rr.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function SW(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }

    function EW(rr) {
      if (rr.__esModule) return rr;
      var Wr = rr.default;
      if ("function" == typeof Wr) {
        var or = function rr() {
          return this instanceof rr ? Reflect.construct(Wr, arguments, this.constructor) : Wr.apply(this, arguments)
        };
        or.prototype = Wr.prototype
      } else or = {};
      return Object.defineProperty(or, "__esModule", {
        value: !0
      }), Object.keys(rr).forEach((function(Wr) {
        var mr = Object.getOwnPropertyDescriptor(rr, Wr);
        Object.defineProperty(or, Wr, mr.get ? mr : {
          enumerable: !0,
          get: function() {
            return rr[Wr]
          }
        })
      })), or
    }
    var BW, NW = {
      exports: {}
    };

    function UW() {
      if (BW) return NW.exports;
      BW = 1;
      var rr = String,
        Wr = function() {
          return {
            isColorSupported: !1,
            reset: rr,
            bold: rr,
            dim: rr,
            italic: rr,
            underline: rr,
            inverse: rr,
            hidden: rr,
            strikethrough: rr,
            black: rr,
            red: rr,
            green: rr,
            yellow: rr,
            blue: rr,
            magenta: rr,
            cyan: rr,
            white: rr,
            gray: rr,
            bgBlack: rr,
            bgRed: rr,
            bgGreen: rr,
            bgYellow: rr,
            bgBlue: rr,
            bgMagenta: rr,
            bgCyan: rr,
            bgWhite: rr
          }
        };
      return NW.exports = Wr(), NW.exports.createColors = Wr, NW.exports
    }
    const zW = EW(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var DW, pW;

    function KW() {
      if (pW) return DW;
      pW = 1;
      let rr = UW(),
        Wr = zW;
      class or extends Error {
        constructor(rr, Wr, mr, xr, Vr, Zr) {
          super(rr), this.name = "CssSyntaxError", this.reason = rr, Vr && (this.file = Vr), xr && (this.source = xr), Zr && (this.plugin = Zr), "undefined" !== typeof Wr && "undefined" !== typeof mr && ("number" === typeof Wr ? (this.line = Wr, this.column = mr) : (this.line = Wr.line, this.column = Wr.column, this.endLine = mr.line, this.endColumn = mr.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, or)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(or) {
          if (!this.source) return "";
          let mr = this.source;
          null == or && (or = rr.isColorSupported), Wr && or && (mr = Wr(mr));
          let xr, Vr, Zr = mr.split(/\r?\n/),
            dr = Math.max(this.line - 3, 0),
            Rr = Math.min(this.line + 2, Zr.length),
            gr = String(Rr).length;
          if (or) {
            let {
              bold: Wr,
              gray: or,
              red: mr
            } = rr.createColors(!0);
            xr = rr => Wr(mr(rr)), Vr = rr => or(rr)
          } else xr = Vr = rr => rr;
          return Zr.slice(dr, Rr).map(((rr, Wr) => {
            let or = dr + 1 + Wr,
              mr = " " + (" " + or).slice(-gr) + " | ";
            if (or === this.line) {
              let Wr = Vr(mr.replace(/\d/g, " ")) + rr.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return xr(">") + Vr(mr) + rr + "\n " + Wr + xr("^")
            }
            return " " + Vr(mr) + rr
          })).join("\n")
        }
        toString() {
          let rr = this.showSourceCode();
          return rr && (rr = "\n\n" + rr + "\n"), this.name + ": " + this.message + rr
        }
      }
      return DW = or, or.default = or, DW
    }
    var LW, lW, QW, FW, aW, CW, AW, fW, wW, OW, kW, hW, cW, bW, GW, tW, eW, IW, vW, MW, JW, qW, HW, uW, TW, YW, sW, yW, iW, PW, jW, ro, Wo, oo, mo, xo, Vo, Zo, Ro, go, Xo, no, So, Eo, Bo, No, Uo, zo, Do, po, Ko, Lo, Qo, Fo = {};

    function ao() {
      return LW || (LW = 1, Fo.isClean = Symbol("isClean"), Fo.my = Symbol("my")), Fo
    }

    function Co() {
      if (QW) return lW;
      QW = 1;
      const rr = {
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
      class Wr {
        constructor(rr) {
          this.builder = rr
        }
        atrule(rr, Wr) {
          let or = "@" + rr.name,
            mr = rr.params ? this.rawValue(rr, "params") : "";
          if ("undefined" !== typeof rr.raws.afterName ? or += rr.raws.afterName : mr && (or += " "), rr.nodes) this.block(rr, or + mr);
          else {
            let xr = (rr.raws.between || "") + (Wr ? ";" : "");
            this.builder(or + mr + xr, rr)
          }
        }
        beforeAfter(rr, Wr) {
          let or;
          or = "decl" === rr.type ? this.raw(rr, null, "beforeDecl") : "comment" === rr.type ? this.raw(rr, null, "beforeComment") : "before" === Wr ? this.raw(rr, null, "beforeRule") : this.raw(rr, null, "beforeClose");
          let mr = rr.parent,
            xr = 0;
          for (; mr && "root" !== mr.type;) xr += 1, mr = mr.parent;
          if (or.includes("\n")) {
            let Wr = this.raw(rr, null, "indent");
            if (Wr.length)
              for (let rr = 0; rr < xr; rr++) or += Wr
          }
          return or
        }
        block(rr, Wr) {
          let or, mr = this.raw(rr, "between", "beforeOpen");
          this.builder(Wr + mr + "{", rr, "start"), rr.nodes && rr.nodes.length ? (this.body(rr), or = this.raw(rr, "after")) : or = this.raw(rr, "after", "emptyBody"), or && this.builder(or), this.builder("}", rr, "end")
        }
        body(rr) {
          let Wr = rr.nodes.length - 1;
          for (; Wr > 0 && "comment" === rr.nodes[Wr].type;) Wr -= 1;
          let or = this.raw(rr, "semicolon");
          for (let mr = 0; mr < rr.nodes.length; mr++) {
            let xr = rr.nodes[mr],
              Vr = this.raw(xr, "before");
            Vr && this.builder(Vr), this.stringify(xr, Wr !== mr || or)
          }
        }
        comment(rr) {
          let Wr = this.raw(rr, "left", "commentLeft"),
            or = this.raw(rr, "right", "commentRight");
          this.builder("/*" + Wr + rr.text + or + "*/", rr)
        }
        decl(rr, Wr) {
          let or = this.raw(rr, "between", "colon"),
            mr = rr.prop + or + this.rawValue(rr, "value");
          rr.important && (mr += rr.raws.important || " !important"), Wr && (mr += ";"), this.builder(mr, rr)
        }
        document(rr) {
          this.body(rr)
        }
        raw(Wr, or, mr) {
          let xr;
          if (mr || (mr = or), or && (xr = Wr.raws[or], "undefined" !== typeof xr)) return xr;
          let Vr = Wr.parent;
          if ("before" === mr) {
            if (!Vr || "root" === Vr.type && Vr.first === Wr) return "";
            if (Vr && "document" === Vr.type) return ""
          }
          if (!Vr) return rr[mr];
          let Zr = Wr.root();
          if (Zr.rawCache || (Zr.rawCache = {}), "undefined" !== typeof Zr.rawCache[mr]) return Zr.rawCache[mr];
          if ("before" === mr || "after" === mr) return this.beforeAfter(Wr, mr);
          {
            let rr = "raw" + ((dr = mr)[0].toUpperCase() + dr.slice(1));
            this[rr] ? xr = this[rr](Zr, Wr) : Zr.walk((rr => {
              if (xr = rr.raws[or], "undefined" !== typeof xr) return !1
            }))
          }
          var dr;
          return "undefined" === typeof xr && (xr = rr[mr]), Zr.rawCache[mr] = xr, xr
        }
        rawBeforeClose(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length > 0 && "undefined" !== typeof rr.raws.after) return Wr = rr.raws.after, Wr.includes("\n") && (Wr = Wr.replace(/[^\n]+$/, "")), !1
          })), Wr && (Wr = Wr.replace(/\S/g, "")), Wr
        }
        rawBeforeComment(rr, Wr) {
          let or;
          return rr.walkComments((rr => {
            if ("undefined" !== typeof rr.raws.before) return or = rr.raws.before, or.includes("\n") && (or = or.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof or ? or = this.raw(Wr, null, "beforeDecl") : or && (or = or.replace(/\S/g, "")), or
        }
        rawBeforeDecl(rr, Wr) {
          let or;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.before) return or = rr.raws.before, or.includes("\n") && (or = or.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof or ? or = this.raw(Wr, null, "beforeRule") : or && (or = or.replace(/\S/g, "")), or
        }
        rawBeforeOpen(rr) {
          let Wr;
          return rr.walk((rr => {
            if ("decl" !== rr.type && (Wr = rr.raws.between, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawBeforeRule(rr) {
          let Wr;
          return rr.walk((or => {
            if (or.nodes && (or.parent !== rr || rr.first !== or) && "undefined" !== typeof or.raws.before) return Wr = or.raws.before, Wr.includes("\n") && (Wr = Wr.replace(/[^\n]+$/, "")), !1
          })), Wr && (Wr = Wr.replace(/\S/g, "")), Wr
        }
        rawColon(rr) {
          let Wr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.between) return Wr = rr.raws.between.replace(/[^\s:]/g, ""), !1
          })), Wr
        }
        rawEmptyBody(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && 0 === rr.nodes.length && (Wr = rr.raws.after, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawIndent(rr) {
          if (rr.raws.indent) return rr.raws.indent;
          let Wr;
          return rr.walk((or => {
            let mr = or.parent;
            if (mr && mr !== rr && mr.parent && mr.parent === rr && "undefined" !== typeof or.raws.before) {
              let rr = or.raws.before.split("\n");
              return Wr = rr[rr.length - 1], Wr = Wr.replace(/\S/g, ""), !1
            }
          })), Wr
        }
        rawSemicolon(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length && "decl" === rr.last.type && (Wr = rr.raws.semicolon, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawValue(rr, Wr) {
          let or = rr[Wr],
            mr = rr.raws[Wr];
          return mr && mr.value === or ? mr.raw : or
        }
        root(rr) {
          this.body(rr), rr.raws.after && this.builder(rr.raws.after)
        }
        rule(rr) {
          this.block(rr, this.rawValue(rr, "selector")), rr.raws.ownSemicolon && this.builder(rr.raws.ownSemicolon, rr, "end")
        }
        stringify(rr, Wr) {
          if (!this[rr.type]) throw new Error("Unknown AST node type " + rr.type + ". Maybe you need to change PostCSS stringifier.");
          this[rr.type](rr, Wr)
        }
      }
      return lW = Wr, Wr.default = Wr, lW
    }

    function Ao() {
      if (aW) return FW;
      aW = 1;
      let rr = Co();

      function Wr(Wr, or) {
        new rr(or).stringify(Wr)
      }
      return FW = Wr, Wr.default = Wr, FW
    }

    function fo() {
      if (AW) return CW;
      AW = 1;
      let {
        isClean: rr,
        my: Wr
      } = ao(), or = KW(), mr = Co(), xr = Ao();

      function Vr(rr, Wr) {
        let or = new rr.constructor;
        for (let mr in rr) {
          if (!Object.prototype.hasOwnProperty.call(rr, mr)) continue;
          if ("proxyCache" === mr) continue;
          let xr = rr[mr],
            Zr = typeof xr;
          "parent" === mr && "object" === Zr ? Wr && (or[mr] = Wr) : "source" === mr ? or[mr] = xr : Array.isArray(xr) ? or[mr] = xr.map((rr => Vr(rr, or))) : ("object" === Zr && null !== xr && (xr = Vr(xr)), or[mr] = xr)
        }
        return or
      }
      class Zr {
        constructor() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[rr] = !1, this[Wr] = !0;
          for (let rr in or)
            if ("nodes" === rr) {
              this.nodes = [];
              for (let Wr of or[rr]) "function" === typeof Wr.clone ? this.append(Wr.clone()) : this.append(Wr)
            } else this[rr] = or[rr]
        }
        addToError(rr) {
          if (rr.postcssNode = this, rr.stack && this.source && /\n\s{4}at /.test(rr.stack)) {
            let Wr = this.source;
            rr.stack = rr.stack.replace(/\n\s{4}at /, `$&${Wr.input.from}:${Wr.start.line}:${Wr.start.column}$&`)
          }
          return rr
        }
        after(rr) {
          return this.parent.insertAfter(this, rr), this
        }
        assign() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Wr in rr) this[Wr] = rr[Wr];
          return this
        }
        before(rr) {
          return this.parent.insertBefore(this, rr), this
        }
        cleanRaws(rr) {
          delete this.raws.before, delete this.raws.after, rr || delete this.raws.between
        }
        clone() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = Vr(this);
          for (let or in rr) Wr[or] = rr[or];
          return Wr
        }
        cloneAfter() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = this.clone(rr);
          return this.parent.insertAfter(this, Wr), Wr
        }
        cloneBefore() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = this.clone(rr);
          return this.parent.insertBefore(this, Wr), Wr
        }
        error(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: or,
              start: mr
            } = this.rangeBy(Wr);
            return this.source.input.error(rr, {
              column: mr.column,
              line: mr.line
            }, {
              column: or.column,
              line: or.line
            }, Wr)
          }
          return new or(rr)
        }
        getProxyProcessor() {
          return {
            get: (rr, Wr) => "proxyOf" === Wr ? rr : "root" === Wr ? () => rr.root().toProxy() : rr[Wr],
            set: (rr, Wr, or) => (rr[Wr] === or || (rr[Wr] = or, "prop" !== Wr && "value" !== Wr && "name" !== Wr && "params" !== Wr && "important" !== Wr && "text" !== Wr || rr.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[rr]) {
            this[rr] = !1;
            let Wr = this;
            for (; Wr = Wr.parent;) Wr[rr] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr + 1]
        }
        positionBy(rr, Wr) {
          let or = this.source.start;
          if (rr.index) or = this.positionInside(rr.index, Wr);
          else if (rr.word) {
            let mr = (Wr = this.toString()).indexOf(rr.word); - 1 !== mr && (or = this.positionInside(mr, Wr))
          }
          return or
        }
        positionInside(rr, Wr) {
          let or = Wr || this.toString(),
            mr = this.source.start.column,
            xr = this.source.start.line;
          for (let Vr = 0; Vr < rr; Vr++) "\n" === or[Vr] ? (mr = 1, xr += 1) : mr += 1;
          return {
            column: mr,
            line: xr
          }
        }
        prev() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr - 1]
        }
        rangeBy(rr) {
          let Wr = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            or = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Wr.column + 1,
              line: Wr.line
            };
          if (rr.word) {
            let mr = this.toString(),
              xr = mr.indexOf(rr.word); - 1 !== xr && (Wr = this.positionInside(xr, mr), or = this.positionInside(xr + rr.word.length, mr))
          } else rr.start ? Wr = {
            column: rr.start.column,
            line: rr.start.line
          } : rr.index && (Wr = this.positionInside(rr.index)), rr.end ? or = {
            column: rr.end.column,
            line: rr.end.line
          } : "number" === typeof rr.endIndex ? or = this.positionInside(rr.endIndex) : rr.index && (or = this.positionInside(rr.index + 1));
          return (or.line < Wr.line || or.line === Wr.line && or.column <= Wr.column) && (or = {
            column: Wr.column + 1,
            line: Wr.line
          }), {
            end: or,
            start: Wr
          }
        }
        raw(rr, Wr) {
          return (new mr).raw(this, rr, Wr)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let mr = this,
              xr = !1;
            for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
            for (let rr of Wr) rr === this ? xr = !0 : xr ? (this.parent.insertAfter(mr, rr), mr = rr) : this.parent.insertBefore(mr, rr);
            xr || this.remove()
          }
          return this
        }
        root() {
          let rr = this;
          for (; rr.parent && "document" !== rr.parent.type;) rr = rr.parent;
          return rr
        }
        toJSON(rr, Wr) {
          let or = {},
            mr = null == Wr;
          Wr = Wr || new Map;
          let xr = 0;
          for (let Vr in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Vr)) continue;
            if ("parent" === Vr || "proxyCache" === Vr) continue;
            let rr = this[Vr];
            if (Array.isArray(rr)) or[Vr] = rr.map((rr => "object" === typeof rr && rr.toJSON ? rr.toJSON(null, Wr) : rr));
            else if ("object" === typeof rr && rr.toJSON) or[Vr] = rr.toJSON(null, Wr);
            else if ("source" === Vr) {
              let mr = Wr.get(rr.input);
              null == mr && (mr = xr, Wr.set(rr.input, xr), xr++), or[Vr] = {
                end: rr.end,
                inputId: mr,
                start: rr.start
              }
            } else or[Vr] = rr
          }
          return mr && (or.inputs = [...Wr.keys()].map((rr => rr.toJSON()))), or
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xr;
          rr.stringify && (rr = rr.stringify);
          let Wr = "";
          return rr(this, (rr => {
            Wr += rr
          })), Wr
        }
        warn(rr, Wr, or) {
          let mr = {
            node: this
          };
          for (let xr in or) mr[xr] = or[xr];
          return rr.warn(Wr, mr)
        }
        get proxyOf() {
          return this
        }
      }
      return CW = Zr, Zr.default = Zr, CW
    }

    function wo() {
      if (wW) return fW;
      wW = 1;
      let rr = fo();
      class Wr extends rr {
        constructor(rr) {
          rr && "undefined" !== typeof rr.value && "string" !== typeof rr.value && (rr = {
            ...rr,
            value: String(rr.value)
          }), super(rr), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return fW = Wr, Wr.default = Wr, fW
    }

    function Oo() {
      if (kW) return OW;
      kW = 1;
      return OW = {
        nanoid: function() {
          let rr = "",
            Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Wr--;) rr += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return rr
        },
        customAlphabet: function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let or = "",
              mr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wr;
            for (; mr--;) or += rr[Math.random() * rr.length | 0];
            return or
          }
        }
      }, OW
    }

    function ko() {
      if (cW) return hW;
      cW = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zW, {
        existsSync: or,
        readFileSync: mr
      } = zW, {
        dirname: xr,
        join: Vr
      } = zW;
      class Zr {
        constructor(rr, Wr) {
          if (!1 === Wr.map) return;
          this.loadAnnotation(rr), this.inline = this.startWith(this.annotation, "data:");
          let or = Wr.map ? Wr.map.prev : void 0,
            mr = this.loadMap(Wr.from, or);
          !this.mapFile && Wr.from && (this.mapFile = Wr.from), this.mapFile && (this.root = xr(this.mapFile)), mr && (this.text = mr)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new rr(this.text)), this.consumerCache
        }
        decodeInline(rr) {
          if (/^data:application\/json;charset=utf-?8,/.test(rr) || /^data:application\/json,/.test(rr)) return decodeURIComponent(rr.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(rr) || /^data:application\/json;base64,/.test(rr)) return Wr = rr.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Wr, "base64").toString() : window.atob(Wr);
          var Wr;
          let or = rr.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + or)
        }
        getAnnotationURL(rr) {
          return rr.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(rr) {
          return "object" === typeof rr && ("string" === typeof rr.mappings || "string" === typeof rr._mappings || Array.isArray(rr.sections))
        }
        loadAnnotation(rr) {
          let Wr = rr.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Wr) return;
          let or = rr.lastIndexOf(Wr.pop()),
            mr = rr.indexOf("*/", or);
          or > -1 && mr > -1 && (this.annotation = this.getAnnotationURL(rr.substring(or, mr)))
        }
        loadFile(rr) {
          if (this.root = xr(rr), or(rr)) return this.mapFile = rr, mr(rr, "utf-8").toString().trim()
        }
        loadMap(or, mr) {
          if (!1 === mr) return !1;
          if (mr) {
            if ("string" === typeof mr) return mr;
            if ("function" !== typeof mr) {
              if (mr instanceof rr) return Wr.fromSourceMap(mr).toString();
              if (mr instanceof Wr) return mr.toString();
              if (this.isMap(mr)) return JSON.stringify(mr);
              throw new Error("Unsupported previous source map format: " + mr.toString())
            } {
              let rr = mr(or);
              if (rr) {
                let Wr = this.loadFile(rr);
                if (!Wr) throw new Error("Unable to load previous source map: " + rr.toString());
                return Wr
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let rr = this.annotation;
              return or && (rr = Vr(xr(or), rr)), this.loadFile(rr)
            }
          }
        }
        startWith(rr, Wr) {
          return !!rr && rr.substr(0, Wr.length) === Wr
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return hW = Zr, Zr.default = Zr, hW
    }

    function ho() {
      if (GW) return bW;
      GW = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zW, {
        fileURLToPath: or,
        pathToFileURL: mr
      } = zW, {
        isAbsolute: xr,
        resolve: Vr
      } = zW, {
        nanoid: Zr
      } = Oo(), dr = zW, Rr = KW(), gr = ko(), Xr = Symbol("fromOffsetCache"), nr = Boolean(rr && Wr), Sr = Boolean(Vr && xr);
      class Er {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === rr || "undefined" === typeof rr || "object" === typeof rr && !rr.toString) throw new Error(`PostCSS received ${rr} instead of CSS string`);
          if (this.css = rr.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Wr.from && (!Sr || /^\w+:\/\//.test(Wr.from) || xr(Wr.from) ? this.file = Wr.from : this.file = Vr(Wr.from)), Sr && nr) {
            let rr = new gr(this.css, Wr);
            if (rr.text) {
              this.map = rr;
              let Wr = rr.consumer().file;
              !this.file && Wr && (this.file = this.mapResolve(Wr))
            }
          }
          this.file || (this.id = "<input css " + Zr(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(rr, Wr, or) {
          let xr, Vr, Zr, dr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Wr && "object" === typeof Wr) {
            let rr = Wr,
              mr = or;
            if ("number" === typeof rr.offset) {
              let mr = this.fromOffset(rr.offset);
              Wr = mr.line, or = mr.col
            } else Wr = rr.line, or = rr.column;
            if ("number" === typeof mr.offset) {
              let rr = this.fromOffset(mr.offset);
              Vr = rr.line, Zr = rr.col
            } else Vr = mr.line, Zr = mr.column
          } else if (!or) {
            let rr = this.fromOffset(Wr);
            Wr = rr.line, or = rr.col
          }
          let gr = this.origin(Wr, or, Vr, Zr);
          return xr = gr ? new Rr(rr, void 0 === gr.endLine ? gr.line : {
            column: gr.column,
            line: gr.line
          }, void 0 === gr.endLine ? gr.column : {
            column: gr.endColumn,
            line: gr.endLine
          }, gr.source, gr.file, dr.plugin) : new Rr(rr, void 0 === Vr ? Wr : {
            column: or,
            line: Wr
          }, void 0 === Vr ? or : {
            column: Zr,
            line: Vr
          }, this.css, this.file, dr.plugin), xr.input = {
            column: or,
            endColumn: Zr,
            endLine: Vr,
            line: Wr,
            source: this.css
          }, this.file && (mr && (xr.input.url = mr(this.file).toString()), xr.input.file = this.file), xr
        }
        fromOffset(rr) {
          let Wr, or;
          if (this[Xr]) or = this[Xr];
          else {
            let rr = this.css.split("\n");
            or = new Array(rr.length);
            let Wr = 0;
            for (let mr = 0, xr = rr.length; mr < xr; mr++) or[mr] = Wr, Wr += rr[mr].length + 1;
            this[Xr] = or
          }
          Wr = or[or.length - 1];
          let mr = 0;
          if (rr >= Wr) mr = or.length - 1;
          else {
            let Wr, xr = or.length - 2;
            for (; mr < xr;)
              if (Wr = mr + (xr - mr >> 1), rr < or[Wr]) xr = Wr - 1;
              else {
                if (!(rr >= or[Wr + 1])) {
                  mr = Wr;
                  break
                }
                mr = Wr + 1
              }
          }
          return {
            col: rr - or[mr] + 1,
            line: mr + 1
          }
        }
        mapResolve(rr) {
          return /^\w+:\/\//.test(rr) ? rr : Vr(this.map.consumer().sourceRoot || this.map.root || ".", rr)
        }
        origin(rr, Wr, Vr, Zr) {
          if (!this.map) return !1;
          let dr, Rr, gr = this.map.consumer(),
            Xr = gr.originalPositionFor({
              column: Wr,
              line: rr
            });
          if (!Xr.source) return !1;
          "number" === typeof Vr && (dr = gr.originalPositionFor({
            column: Zr,
            line: Vr
          })), Rr = xr(Xr.source) ? mr(Xr.source) : new URL(Xr.source, this.map.consumer().sourceRoot || mr(this.map.mapFile));
          let nr = {
            column: Xr.column,
            endColumn: dr && dr.column,
            endLine: dr && dr.line,
            line: Xr.line,
            url: Rr.toString()
          };
          if ("file:" === Rr.protocol) {
            if (!or) throw new Error("file: protocol is not available in this PostCSS build");
            nr.file = or(Rr)
          }
          let Sr = gr.sourceContentFor(Xr.source);
          return Sr && (nr.source = Sr), nr
        }
        toJSON() {
          let rr = {};
          for (let Wr of ["hasBOM", "css", "file", "id"]) null != this[Wr] && (rr[Wr] = this[Wr]);
          return this.map && (rr.map = {
            ...this.map
          }, rr.map.consumerCache && (rr.map.consumerCache = void 0)), rr
        }
        get from() {
          return this.file || this.id
        }
      }
      return bW = Er, Er.default = Er, dr && dr.registerInput && dr.registerInput(Er), bW
    }

    function co() {
      if (eW) return tW;
      eW = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zW, {
        dirname: or,
        relative: mr,
        resolve: xr,
        sep: Vr
      } = zW, {
        pathToFileURL: Zr
      } = zW, dr = ho(), Rr = Boolean(rr && Wr), gr = Boolean(or && xr && mr && Vr);
      return tW = class {
        constructor(rr, Wr, or, mr) {
          this.stringify = rr, this.mapOpts = or.map || {}, this.root = Wr, this.opts = or, this.css = mr, this.originalCSS = mr, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let rr;
          rr = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Wr = "\n";
          this.css.includes("\r\n") && (Wr = "\r\n"), this.css += Wr + "/*# sourceMappingURL=" + rr + " */"
        }
        applyPrevMaps() {
          for (let Wr of this.previous()) {
            let mr, xr = this.toUrl(this.path(Wr.file)),
              Vr = Wr.root || or(Wr.file);
            !1 === this.mapOpts.sourcesContent ? (mr = new rr(Wr.text), mr.sourcesContent && (mr.sourcesContent = null)) : mr = Wr.consumer(), this.map.applySourceMap(mr, xr, this.toUrl(this.path(Vr)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let rr;
              for (let Wr = this.root.nodes.length - 1; Wr >= 0; Wr--) rr = this.root.nodes[Wr], "comment" === rr.type && 0 === rr.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Wr)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), gr && Rr && this.isMap()) return this.generateMap();
          {
            let rr = "";
            return this.stringify(this.root, (Wr => {
              rr += Wr
            })), [rr]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let rr = this.previous()[0].consumer();
            rr.file = this.outputFile(), this.map = Wr.fromSourceMap(rr, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Wr({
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
          this.css = "", this.map = new Wr({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let rr, or, mr = 1,
            xr = 1,
            Vr = "<no source>",
            Zr = {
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
          this.stringify(this.root, ((Wr, dr, Rr) => {
            if (this.css += Wr, dr && "end" !== Rr && (Zr.generated.line = mr, Zr.generated.column = xr - 1, dr.source && dr.source.start ? (Zr.source = this.sourcePath(dr), Zr.original.line = dr.source.start.line, Zr.original.column = dr.source.start.column - 1, this.map.addMapping(Zr)) : (Zr.source = Vr, Zr.original.line = 1, Zr.original.column = 0, this.map.addMapping(Zr))), rr = Wr.match(/\n/g), rr ? (mr += rr.length, or = Wr.lastIndexOf("\n"), xr = Wr.length - or) : xr += Wr.length, dr && "start" !== Rr) {
              let rr = dr.parent || {
                raws: {}
              };
              ("decl" === dr.type || "atrule" === dr.type && !dr.nodes) && dr === rr.last && !rr.raws.semicolon || (dr.source && dr.source.end ? (Zr.source = this.sourcePath(dr), Zr.original.line = dr.source.end.line, Zr.original.column = dr.source.end.column - 1, Zr.generated.line = mr, Zr.generated.column = xr - 2, this.map.addMapping(Zr)) : (Zr.source = Vr, Zr.original.line = 1, Zr.original.column = 0, Zr.generated.line = mr, Zr.generated.column = xr - 1, this.map.addMapping(Zr)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((rr => rr.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let rr = this.mapOpts.annotation;
          return ("undefined" === typeof rr || !0 === rr) && (!this.previous().length || this.previous().some((rr => rr.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((rr => rr.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(rr) {
          if (this.mapOpts.absolute) return rr;
          if (60 === rr.charCodeAt(0)) return rr;
          if (/^\w+:\/\//.test(rr)) return rr;
          let Wr = this.memoizedPaths.get(rr);
          if (Wr) return Wr;
          let Vr = this.opts.to ? or(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Vr = or(xr(Vr, this.mapOpts.annotation)));
          let Zr = mr(Vr, rr);
          return this.memoizedPaths.set(rr, Zr), Zr
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((rr => {
              if (rr.source && rr.source.input.map) {
                let Wr = rr.source.input.map;
                this.previousMaps.includes(Wr) || this.previousMaps.push(Wr)
              }
            }));
            else {
              let rr = new dr(this.originalCSS, this.opts);
              rr.map && this.previousMaps.push(rr.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let rr = {};
          if (this.root) this.root.walk((Wr => {
            if (Wr.source) {
              let or = Wr.source.input.from;
              if (or && !rr[or]) {
                rr[or] = !0;
                let mr = this.usesFileUrls ? this.toFileUrl(or) : this.toUrl(this.path(or));
                this.map.setSourceContent(mr, Wr.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let rr = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(rr, this.css)
          }
        }
        sourcePath(rr) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(rr.source.input.from) : this.toUrl(this.path(rr.source.input.from))
        }
        toBase64(rr) {
          return Buffer ? Buffer.from(rr).toString("base64") : window.btoa(unescape(encodeURIComponent(rr)))
        }
        toFileUrl(rr) {
          let Wr = this.memoizedFileURLs.get(rr);
          if (Wr) return Wr;
          if (Zr) {
            let Wr = Zr(rr).toString();
            return this.memoizedFileURLs.set(rr, Wr), Wr
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(rr) {
          let Wr = this.memoizedURLs.get(rr);
          if (Wr) return Wr;
          "\\" === Vr && (rr = rr.replace(/\\/g, "/"));
          let or = encodeURI(rr).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(rr, or), or
        }
      }
    }

    function bo() {
      if (vW) return IW;
      vW = 1;
      let rr = fo();
      class Wr extends rr {
        constructor(rr) {
          super(rr), this.type = "comment"
        }
      }
      return IW = Wr, Wr.default = Wr, IW
    }

    function Go() {
      if (JW) return MW;
      JW = 1;
      let rr, Wr, or, mr, {
          isClean: xr,
          my: Vr
        } = ao(),
        Zr = wo(),
        dr = bo(),
        Rr = fo();

      function gr(rr) {
        return rr.map((rr => (rr.nodes && (rr.nodes = gr(rr.nodes)), delete rr.source, rr)))
      }

      function Xr(rr) {
        if (rr[xr] = !1, rr.proxyOf.nodes)
          for (let Wr of rr.proxyOf.nodes) Xr(Wr)
      }
      class nr extends Rr {
        append() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          for (let mr of Wr) {
            let rr = this.normalize(mr, this.last);
            for (let Wr of rr) this.proxyOf.nodes.push(Wr)
          }
          return this.markDirty(), this
        }
        cleanRaws(rr) {
          if (super.cleanRaws(rr), this.nodes)
            for (let Wr of this.nodes) Wr.cleanRaws(rr)
        }
        each(rr) {
          if (!this.proxyOf.nodes) return;
          let Wr, or, mr = this.getIterator();
          for (; this.indexes[mr] < this.proxyOf.nodes.length && (Wr = this.indexes[mr], or = rr(this.proxyOf.nodes[Wr], Wr), !1 !== or);) this.indexes[mr] += 1;
          return delete this.indexes[mr], or
        }
        every(rr) {
          return this.nodes.every(rr)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let rr = this.lastEach;
          return this.indexes[rr] = 0, rr
        }
        getProxyProcessor() {
          return {
            get: (rr, Wr) => "proxyOf" === Wr ? rr : rr[Wr] ? "each" === Wr || "string" === typeof Wr && Wr.startsWith("walk") ? function() {
              for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
              return rr[Wr](...mr.map((rr => "function" === typeof rr ? (Wr, or) => rr(Wr.toProxy(), or) : rr)))
            } : "every" === Wr || "some" === Wr ? or => rr[Wr]((function(rr) {
              for (var Wr = arguments.length, mr = new Array(Wr > 1 ? Wr - 1 : 0), xr = 1; xr < Wr; xr++) mr[xr - 1] = arguments[xr];
              return or(rr.toProxy(), ...mr)
            })) : "root" === Wr ? () => rr.root().toProxy() : "nodes" === Wr ? rr.nodes.map((rr => rr.toProxy())) : "first" === Wr || "last" === Wr ? rr[Wr].toProxy() : rr[Wr] : rr[Wr],
            set: (rr, Wr, or) => (rr[Wr] === or || (rr[Wr] = or, "name" !== Wr && "params" !== Wr && "selector" !== Wr || rr.markDirty()), !0)
          }
        }
        index(rr) {
          return "number" === typeof rr ? rr : (rr.proxyOf && (rr = rr.proxyOf), this.proxyOf.nodes.indexOf(rr))
        }
        insertAfter(rr, Wr) {
          let or, mr = this.index(rr),
            xr = this.normalize(Wr, this.proxyOf.nodes[mr]).reverse();
          mr = this.index(rr);
          for (let Vr of xr) this.proxyOf.nodes.splice(mr + 1, 0, Vr);
          for (let Vr in this.indexes) or = this.indexes[Vr], mr < or && (this.indexes[Vr] = or + xr.length);
          return this.markDirty(), this
        }
        insertBefore(rr, Wr) {
          let or, mr = this.index(rr),
            xr = 0 === mr && "prepend",
            Vr = this.normalize(Wr, this.proxyOf.nodes[mr], xr).reverse();
          mr = this.index(rr);
          for (let Zr of Vr) this.proxyOf.nodes.splice(mr, 0, Zr);
          for (let Zr in this.indexes) or = this.indexes[Zr], mr <= or && (this.indexes[Zr] = or + Vr.length);
          return this.markDirty(), this
        }
        normalize(mr, Rr) {
          if ("string" === typeof mr) mr = gr(rr(mr).nodes);
          else if ("undefined" === typeof mr) mr = [];
          else if (Array.isArray(mr)) {
            mr = mr.slice(0);
            for (let rr of mr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if ("root" === mr.type && "document" !== this.type) {
            mr = mr.nodes.slice(0);
            for (let rr of mr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if (mr.type) mr = [mr];
          else if (mr.prop) {
            if ("undefined" === typeof mr.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof mr.value && (mr.value = String(mr.value)), mr = [new Zr(mr)]
          } else if (mr.selector) mr = [new Wr(mr)];
          else if (mr.name) mr = [new or(mr)];
          else {
            if (!mr.text) throw new Error("Unknown node type in node creation");
            mr = [new dr(mr)]
          }
          return mr.map((rr => (rr[Vr] || nr.rebuild(rr), (rr = rr.proxyOf).parent && rr.parent.removeChild(rr), rr[xr] && Xr(rr), "undefined" === typeof rr.raws.before && Rr && "undefined" !== typeof Rr.raws.before && (rr.raws.before = Rr.raws.before.replace(/\S/g, "")), rr.parent = this.proxyOf, rr)))
        }
        prepend() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          Wr = Wr.reverse();
          for (let mr of Wr) {
            let rr = this.normalize(mr, this.first, "prepend").reverse();
            for (let Wr of rr) this.proxyOf.nodes.unshift(Wr);
            for (let Wr in this.indexes) this.indexes[Wr] = this.indexes[Wr] + rr.length
          }
          return this.markDirty(), this
        }
        push(rr) {
          return rr.parent = this, this.proxyOf.nodes.push(rr), this
        }
        removeAll() {
          for (let rr of this.proxyOf.nodes) rr.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(rr) {
          let Wr;
          rr = this.index(rr), this.proxyOf.nodes[rr].parent = void 0, this.proxyOf.nodes.splice(rr, 1);
          for (let or in this.indexes) Wr = this.indexes[or], Wr >= rr && (this.indexes[or] = Wr - 1);
          return this.markDirty(), this
        }
        replaceValues(rr, Wr, or) {
          return or || (or = Wr, Wr = {}), this.walkDecls((mr => {
            Wr.props && !Wr.props.includes(mr.prop) || Wr.fast && !mr.value.includes(Wr.fast) || (mr.value = mr.value.replace(rr, or))
          })), this.markDirty(), this
        }
        some(rr) {
          return this.nodes.some(rr)
        }
        walk(rr) {
          return this.each(((Wr, or) => {
            let mr;
            try {
              mr = rr(Wr, or)
            } catch (xr) {
              throw Wr.addToError(xr)
            }
            return !1 !== mr && Wr.walk && (mr = Wr.walk(rr)), mr
          }))
        }
        walkAtRules(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("atrule" === or.type && rr.test(or.name)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("atrule" === or.type && or.name === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("atrule" === rr.type) return Wr(rr, or)
          })))
        }
        walkComments(rr) {
          return this.walk(((Wr, or) => {
            if ("comment" === Wr.type) return rr(Wr, or)
          }))
        }
        walkDecls(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("decl" === or.type && rr.test(or.prop)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("decl" === or.type && or.prop === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("decl" === rr.type) return Wr(rr, or)
          })))
        }
        walkRules(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("rule" === or.type && rr.test(or.selector)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("rule" === or.type && or.selector === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("rule" === rr.type) return Wr(rr, or)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return nr.registerParse = Wr => {
        rr = Wr
      }, nr.registerRule = rr => {
        Wr = rr
      }, nr.registerAtRule = rr => {
        or = rr
      }, nr.registerRoot = rr => {
        mr = rr
      }, MW = nr, nr.default = nr, nr.rebuild = rr => {
        "atrule" === rr.type ? Object.setPrototypeOf(rr, or.prototype) : "rule" === rr.type ? Object.setPrototypeOf(rr, Wr.prototype) : "decl" === rr.type ? Object.setPrototypeOf(rr, Zr.prototype) : "comment" === rr.type ? Object.setPrototypeOf(rr, dr.prototype) : "root" === rr.type && Object.setPrototypeOf(rr, mr.prototype), rr[Vr] = !0, rr.nodes && rr.nodes.forEach((rr => {
          nr.rebuild(rr)
        }))
      }, MW
    }

    function to() {
      if (HW) return qW;
      HW = 1;
      let rr, Wr, or = Go();
      class mr extends or {
        constructor(rr) {
          super({
            type: "document",
            ...rr
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Wr, this, or).stringify()
        }
      }
      return mr.registerLazyResult = Wr => {
        rr = Wr
      }, mr.registerProcessor = rr => {
        Wr = rr
      }, qW = mr, mr.default = mr, qW
    }

    function eo() {
      if (TW) return uW;
      TW = 1;
      let rr = {};
      return uW = function(Wr) {
        rr[Wr] || (rr[Wr] = !0, "undefined" !== typeof console && console.warn && console.warn(Wr))
      }
    }

    function Io() {
      if (sW) return YW;
      sW = 1;
      class rr {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = rr, Wr.node && Wr.node.source) {
            let rr = Wr.node.rangeBy(Wr);
            this.line = rr.start.line, this.column = rr.start.column, this.endLine = rr.end.line, this.endColumn = rr.end.column
          }
          for (let or in Wr) this[or] = Wr[or]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return YW = rr, rr.default = rr, YW
    }

    function vo() {
      if (iW) return yW;
      iW = 1;
      let rr = Io();
      class Wr {
        constructor(rr, Wr, or) {
          this.processor = rr, this.messages = [], this.root = Wr, this.opts = or, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Wr) {
          let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          or.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (or.plugin = this.lastPlugin.postcssPlugin);
          let mr = new rr(Wr, or);
          return this.messages.push(mr), mr
        }
        warnings() {
          return this.messages.filter((rr => "warning" === rr.type))
        }
        get content() {
          return this.css
        }
      }
      return yW = Wr, Wr.default = Wr, yW
    }

    function Mo() {
      if (Wo) return ro;
      Wo = 1;
      let rr = Go();
      class Wr extends rr {
        constructor(rr) {
          super(rr), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return ro = Wr, Wr.default = Wr, rr.registerAtRule(Wr), ro
    }

    function Jo() {
      if (mo) return oo;
      mo = 1;
      let rr, Wr, or = Go();
      class mr extends or {
        constructor(rr) {
          super(rr), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(rr, Wr, or) {
          let mr = super.normalize(rr);
          if (Wr)
            if ("prepend" === or) this.nodes.length > 1 ? Wr.raws.before = this.nodes[1].raws.before : delete Wr.raws.before;
            else if (this.first !== Wr)
            for (let xr of mr) xr.raws.before = Wr.raws.before;
          return mr
        }
        removeChild(rr, Wr) {
          let or = this.index(rr);
          return !Wr && 0 === or && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[or].raws.before), super.removeChild(rr)
        }
        toResult() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Wr, this, or).stringify()
        }
      }
      return mr.registerLazyResult = Wr => {
        rr = Wr
      }, mr.registerProcessor = rr => {
        Wr = rr
      }, oo = mr, mr.default = mr, or.registerRoot(mr), oo
    }

    function qo() {
      if (Vo) return xo;
      Vo = 1;
      let rr = {
        comma: Wr => rr.split(Wr, [","], !0),
        space: Wr => rr.split(Wr, [" ", "\n", "\t"]),
        split(rr, Wr, or) {
          let mr = [],
            xr = "",
            Vr = !1,
            Zr = 0,
            dr = !1,
            Rr = "",
            gr = !1;
          for (let Xr of rr) gr ? gr = !1 : "\\" === Xr ? gr = !0 : dr ? Xr === Rr && (dr = !1) : '"' === Xr || "'" === Xr ? (dr = !0, Rr = Xr) : "(" === Xr ? Zr += 1 : ")" === Xr ? Zr > 0 && (Zr -= 1) : 0 === Zr && Wr.includes(Xr) && (Vr = !0), Vr ? ("" !== xr && mr.push(xr.trim()), xr = "", Vr = !1) : xr += Xr;
          return (or || "" !== xr) && mr.push(xr.trim()), mr
        }
      };
      return xo = rr, rr.default = rr, xo
    }

    function Ho() {
      if (Ro) return Zo;
      Ro = 1;
      let rr = Go(),
        Wr = qo();
      class or extends rr {
        constructor(rr) {
          super(rr), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Wr.comma(this.selector)
        }
        set selectors(rr) {
          let Wr = this.selector ? this.selector.match(/,\s*/) : null,
            or = Wr ? Wr[0] : "," + this.raw("between", "beforeOpen");
          this.selector = rr.join(or)
        }
      }
      return Zo = or, or.default = or, rr.registerRule(or), Zo
    }

    function uo() {
      if (Xo) return go;
      Xo = 1;
      let rr = wo(),
        Wr = function() {
          if (jW) return PW;
          jW = 1;
          const rr = "'".charCodeAt(0),
            Wr = '"'.charCodeAt(0),
            or = "\\".charCodeAt(0),
            mr = "/".charCodeAt(0),
            xr = "\n".charCodeAt(0),
            Vr = " ".charCodeAt(0),
            Zr = "\f".charCodeAt(0),
            dr = "\t".charCodeAt(0),
            Rr = "\r".charCodeAt(0),
            gr = "[".charCodeAt(0),
            Xr = "]".charCodeAt(0),
            nr = "(".charCodeAt(0),
            Sr = ")".charCodeAt(0),
            Er = "{".charCodeAt(0),
            Br = "}".charCodeAt(0),
            Nr = ";".charCodeAt(0),
            Ur = "*".charCodeAt(0),
            zr = ":".charCodeAt(0),
            Dr = "@".charCodeAt(0),
            pr = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Kr = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Lr = /.[\r\n"'(/\\]/,
            lr = /[\da-f]/i;
          return PW = function(Qr) {
            let Fr, ar, Cr, Ar, fr, wr, Or, kr, hr, cr, br = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Gr = Qr.css.valueOf(),
              tr = br.ignoreErrors,
              er = Gr.length,
              Ir = 0,
              vr = [],
              Mr = [];

            function Jr(rr) {
              throw Qr.error("Unclosed " + rr, Ir)
            }
            return {
              back: function(rr) {
                Mr.push(rr)
              },
              endOfFile: function() {
                return 0 === Mr.length && Ir >= er
              },
              nextToken: function(Qr) {
                if (Mr.length) return Mr.pop();
                if (Ir >= er) return;
                let br = !!Qr && Qr.ignoreUnclosed;
                switch (Fr = Gr.charCodeAt(Ir), Fr) {
                  case xr:
                  case Vr:
                  case dr:
                  case Rr:
                  case Zr:
                    ar = Ir;
                    do {
                      ar += 1, Fr = Gr.charCodeAt(ar)
                    } while (Fr === Vr || Fr === xr || Fr === dr || Fr === Rr || Fr === Zr);
                    cr = ["space", Gr.slice(Ir, ar)], Ir = ar - 1;
                    break;
                  case gr:
                  case Xr:
                  case Er:
                  case Br:
                  case zr:
                  case Nr:
                  case Sr: {
                    let rr = String.fromCharCode(Fr);
                    cr = [rr, rr, Ir];
                    break
                  }
                  case nr:
                    if (kr = vr.length ? vr.pop()[1] : "", hr = Gr.charCodeAt(Ir + 1), "url" === kr && hr !== rr && hr !== Wr && hr !== Vr && hr !== xr && hr !== dr && hr !== Zr && hr !== Rr) {
                      ar = Ir;
                      do {
                        if (wr = !1, ar = Gr.indexOf(")", ar + 1), -1 === ar) {
                          if (tr || br) {
                            ar = Ir;
                            break
                          }
                          Jr("bracket")
                        }
                        for (Or = ar; Gr.charCodeAt(Or - 1) === or;) Or -= 1, wr = !wr
                      } while (wr);
                      cr = ["brackets", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar
                    } else ar = Gr.indexOf(")", Ir + 1), Ar = Gr.slice(Ir, ar + 1), -1 === ar || Lr.test(Ar) ? cr = ["(", "(", Ir] : (cr = ["brackets", Ar, Ir, ar], Ir = ar);
                    break;
                  case rr:
                  case Wr:
                    Cr = Fr === rr ? "'" : '"', ar = Ir;
                    do {
                      if (wr = !1, ar = Gr.indexOf(Cr, ar + 1), -1 === ar) {
                        if (tr || br) {
                          ar = Ir + 1;
                          break
                        }
                        Jr("string")
                      }
                      for (Or = ar; Gr.charCodeAt(Or - 1) === or;) Or -= 1, wr = !wr
                    } while (wr);
                    cr = ["string", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  case Dr:
                    pr.lastIndex = Ir + 1, pr.test(Gr), ar = 0 === pr.lastIndex ? Gr.length - 1 : pr.lastIndex - 2, cr = ["at-word", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  case or:
                    for (ar = Ir, fr = !0; Gr.charCodeAt(ar + 1) === or;) ar += 1, fr = !fr;
                    if (Fr = Gr.charCodeAt(ar + 1), fr && Fr !== mr && Fr !== Vr && Fr !== xr && Fr !== dr && Fr !== Rr && Fr !== Zr && (ar += 1, lr.test(Gr.charAt(ar)))) {
                      for (; lr.test(Gr.charAt(ar + 1));) ar += 1;
                      Gr.charCodeAt(ar + 1) === Vr && (ar += 1)
                    }
                    cr = ["word", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  default:
                    Fr === mr && Gr.charCodeAt(Ir + 1) === Ur ? (ar = Gr.indexOf("*/", Ir + 2) + 1, 0 === ar && (tr || br ? ar = Gr.length : Jr("comment")), cr = ["comment", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar) : (Kr.lastIndex = Ir + 1, Kr.test(Gr), ar = 0 === Kr.lastIndex ? Gr.length - 1 : Kr.lastIndex - 2, cr = ["word", Gr.slice(Ir, ar + 1), Ir, ar], vr.push(cr), Ir = ar)
                }
                return Ir++, cr
              },
              position: function() {
                return Ir
              }
            }
          }, PW
        }(),
        or = bo(),
        mr = Mo(),
        xr = Jo(),
        Vr = Ho();
      const Zr = {
        empty: !0,
        space: !0
      };
      return go = class {
        constructor(rr) {
          this.input = rr, this.root = new xr, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: rr,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(rr) {
          let Wr, or, xr, Vr = new mr;
          Vr.name = rr[1].slice(1), "" === Vr.name && this.unnamedAtrule(Vr, rr), this.init(Vr, rr[2]);
          let Zr = !1,
            dr = !1,
            Rr = [],
            gr = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Wr = (rr = this.tokenizer.nextToken())[0], "(" === Wr || "[" === Wr ? gr.push("(" === Wr ? ")" : "]") : "{" === Wr && gr.length > 0 ? gr.push("}") : Wr === gr[gr.length - 1] && gr.pop(), 0 === gr.length) {
              if (";" === Wr) {
                Vr.source.end = this.GK(rr[2]), Vr.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Wr) {
                dr = !0;
                break
              }
              if ("}" === Wr) {
                if (Rr.length > 0) {
                  for (xr = Rr.length - 1, or = Rr[xr]; or && "space" === or[0];) or = Rr[--xr];
                  or && (Vr.source.end = this.GK(or[3] || or[2]), Vr.source.end.offset++)
                }
                this.end(rr);
                break
              }
              Rr.push(rr)
            } else Rr.push(rr);
            if (this.tokenizer.endOfFile()) {
              Zr = !0;
              break
            }
          }
          Vr.raws.between = this.spacesAndCommentsFromEnd(Rr), Rr.length ? (Vr.raws.afterName = this.spacesAndCommentsFromStart(Rr), this.raw(Vr, "params", Rr), Zr && (rr = Rr[Rr.length - 1], Vr.source.end = this.GK(rr[3] || rr[2]), Vr.source.end.offset++, this.spaces = Vr.raws.between, Vr.raws.between = "")) : (Vr.raws.afterName = "", Vr.params = ""), dr && (Vr.nodes = [], this.current = Vr)
        }
        checkMissedSemicolon(rr) {
          let Wr = this.colon(rr);
          if (!1 === Wr) return;
          let or, mr = 0;
          for (let xr = Wr - 1; xr >= 0 && (or = rr[xr], "space" === or[0] || (mr += 1, 2 !== mr)); xr--);
          throw this.input.error("Missed semicolon", "word" === or[0] ? or[3] + 1 : or[2])
        }
        colon(rr) {
          let Wr, or, mr, xr = 0;
          for (let [Vr, Zr] of rr.entries()) {
            if (Wr = Zr, or = Wr[0], "(" === or && (xr += 1), ")" === or && (xr -= 1), 0 === xr && ":" === or) {
              if (mr) {
                if ("word" === mr[0] && "progid" === mr[1]) continue;
                return Vr
              }
              this.doubleColon(Wr)
            }
            mr = Wr
          }
          return !1
        }
        comment(rr) {
          let Wr = new or;
          this.init(Wr, rr[2]), Wr.source.end = this.GK(rr[3] || rr[2]), Wr.source.end.offset++;
          let mr = rr[1].slice(2, -2);
          if (/^\s*$/.test(mr)) Wr.text = "", Wr.raws.left = mr, Wr.raws.right = "";
          else {
            let rr = mr.match(/^(\s*)([^]*\S)(\s*)$/);
            Wr.text = rr[2], Wr.raws.left = rr[1], Wr.raws.right = rr[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Wr(this.input)
        }
        decl(Wr, or) {
          let mr = new rr;
          this.init(mr, Wr[0][2]);
          let xr, Vr = Wr[Wr.length - 1];
          for (";" === Vr[0] && (this.semicolon = !0, Wr.pop()), mr.source.end = this.GK(Vr[3] || Vr[2] || function(rr) {
              for (let Wr = rr.length - 1; Wr >= 0; Wr--) {
                let or = rr[Wr],
                  mr = or[3] || or[2];
                if (mr) return mr
              }
            }(Wr)), mr.source.end.offset++;
            "word" !== Wr[0][0];) 1 === Wr.length && this.unknownWord(Wr), mr.raws.before += Wr.shift()[1];
          for (mr.source.start = this.GK(Wr[0][2]), mr.prop = ""; Wr.length;) {
            let rr = Wr[0][0];
            if (":" === rr || "space" === rr || "comment" === rr) break;
            mr.prop += Wr.shift()[1]
          }
          for (mr.raws.between = ""; Wr.length;) {
            if (xr = Wr.shift(), ":" === xr[0]) {
              mr.raws.between += xr[1];
              break
            }
            "word" === xr[0] && /\w/.test(xr[1]) && this.unknownWord([xr]), mr.raws.between += xr[1]
          }
          "_" !== mr.prop[0] && "*" !== mr.prop[0] || (mr.raws.before += mr.prop[0], mr.prop = mr.prop.slice(1));
          let Zr, dr = [];
          for (; Wr.length && (Zr = Wr[0][0], "space" === Zr || "comment" === Zr);) dr.push(Wr.shift());
          this.precheckMissedSemicolon(Wr);
          for (let rr = Wr.length - 1; rr >= 0; rr--) {
            if (xr = Wr[rr], "!important" === xr[1].toLowerCase()) {
              mr.important = !0;
              let or = this.stringFrom(Wr, rr);
              or = this.spacesFromEnd(Wr) + or, " !important" !== or && (mr.raws.important = or);
              break
            }
            if ("important" === xr[1].toLowerCase()) {
              let or = Wr.slice(0),
                xr = "";
              for (let Wr = rr; Wr > 0; Wr--) {
                let rr = or[Wr][0];
                if (0 === xr.trim().indexOf("!") && "space" !== rr) break;
                xr = or.pop()[1] + xr
              }
              0 === xr.trim().indexOf("!") && (mr.important = !0, mr.raws.important = xr, Wr = or)
            }
            if ("space" !== xr[0] && "comment" !== xr[0]) break
          }
          Wr.some((rr => "space" !== rr[0] && "comment" !== rr[0])) && (mr.raws.between += dr.map((rr => rr[1])).join(""), dr = []), this.raw(mr, "value", dr.concat(Wr), or), mr.value.includes(":") && !or && this.checkMissedSemicolon(Wr)
        }
        doubleColon(rr) {
          throw this.input.error("Double colon", {
            offset: rr[2]
          }, {
            offset: rr[2] + rr[1].length
          })
        }
        emptyRule(rr) {
          let Wr = new Vr;
          this.init(Wr, rr[2]), Wr.selector = "", Wr.raws.between = "", this.current = Wr
        }
        end(rr) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.GK(rr[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(rr)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.GK(this.tokenizer.position())
        }
        freeSemicolon(rr) {
          if (this.spaces += rr[1], this.current.nodes) {
            let rr = this.current.nodes[this.current.nodes.length - 1];
            rr && "rule" === rr.type && !rr.raws.ownSemicolon && (rr.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        GK(rr) {
          let Wr = this.input.fromOffset(rr);
          return {
            column: Wr.col,
            line: Wr.line,
            offset: rr
          }
        }
        init(rr, Wr) {
          this.current.push(rr), rr.source = {
            input: this.input,
            start: this.GK(Wr)
          }, rr.raws.before = this.spaces, this.spaces = "", "comment" !== rr.type && (this.semicolon = !1)
        }
        other(rr) {
          let Wr = !1,
            or = null,
            mr = !1,
            xr = null,
            Vr = [],
            Zr = rr[1].startsWith("--"),
            dr = [],
            Rr = rr;
          for (; Rr;) {
            if (or = Rr[0], dr.push(Rr), "(" === or || "[" === or) xr || (xr = Rr), Vr.push("(" === or ? ")" : "]");
            else if (Zr && mr && "{" === or) xr || (xr = Rr), Vr.push("}");
            else if (0 === Vr.length) {
              if (";" === or) {
                if (mr) return void this.decl(dr, Zr);
                break
              }
              if ("{" === or) return void this.rule(dr);
              if ("}" === or) {
                this.tokenizer.back(dr.pop()), Wr = !0;
                break
              }
              ":" === or && (mr = !0)
            } else or === Vr[Vr.length - 1] && (Vr.pop(), 0 === Vr.length && (xr = null));
            Rr = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Wr = !0), Vr.length > 0 && this.unclosedBracket(xr), Wr && mr) {
            if (!Zr)
              for (; dr.length && (Rr = dr[dr.length - 1][0], "space" === Rr || "comment" === Rr);) this.tokenizer.back(dr.pop());
            this.decl(dr, Zr)
          } else this.unknownWord(dr)
        }
        parse() {
          let rr;
          for (; !this.tokenizer.endOfFile();) switch (rr = this.tokenizer.nextToken(), rr[0]) {
            case "space":
              this.spaces += rr[1];
              break;
            case ";":
              this.freeSemicolon(rr);
              break;
            case "}":
              this.end(rr);
              break;
            case "comment":
              this.comment(rr);
              break;
            case "at-word":
              this.atrule(rr);
              break;
            case "{":
              this.emptyRule(rr);
              break;
            default:
              this.other(rr)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(rr, Wr, or, mr) {
          let xr, Vr, dr, Rr, gr = or.length,
            Xr = "",
            nr = !0;
          for (let Sr = 0; Sr < gr; Sr += 1) xr = or[Sr], Vr = xr[0], "space" !== Vr || Sr !== gr - 1 || mr ? "comment" === Vr ? (Rr = or[Sr - 1] ? or[Sr - 1][0] : "empty", dr = or[Sr + 1] ? or[Sr + 1][0] : "empty", Zr[Rr] || Zr[dr] || "," === Xr.slice(-1) ? nr = !1 : Xr += xr[1]) : Xr += xr[1] : nr = !1;
          if (!nr) {
            let mr = or.reduce(((rr, Wr) => rr + Wr[1]), "");
            rr.raws[Wr] = {
              raw: mr,
              value: Xr
            }
          }
          rr[Wr] = Xr
        }
        rule(rr) {
          rr.pop();
          let Wr = new Vr;
          this.init(Wr, rr[0][2]), Wr.raws.between = this.spacesAndCommentsFromEnd(rr), this.raw(Wr, "selector", rr), this.current = Wr
        }
        spacesAndCommentsFromEnd(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[rr.length - 1][0], "space" === Wr || "comment" === Wr);) or = rr.pop()[1] + or;
          return or
        }
        spacesAndCommentsFromStart(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[0][0], "space" === Wr || "comment" === Wr);) or += rr.shift()[1];
          return or
        }
        spacesFromEnd(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[rr.length - 1][0], "space" === Wr);) or = rr.pop()[1] + or;
          return or
        }
        stringFrom(rr, Wr) {
          let or = "";
          for (let mr = Wr; mr < rr.length; mr++) or += rr[mr][1];
          return rr.splice(Wr, rr.length - Wr), or
        }
        unclosedBlock() {
          let rr = this.current.source.start;
          throw this.input.error("Unclosed block", rr.line, rr.column)
        }
        unclosedBracket(rr) {
          throw this.input.error("Unclosed bracket", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unexpectedClose(rr) {
          throw this.input.error("Unexpected }", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unknownWord(rr) {
          throw this.input.error("Unknown word", {
            offset: rr[0][2]
          }, {
            offset: rr[0][2] + rr[0][1].length
          })
        }
        unnamedAtrule(rr, Wr) {
          throw this.input.error("At-rule without name", {
            offset: Wr[2]
          }, {
            offset: Wr[2] + Wr[1].length
          })
        }
      }
    }

    function To() {
      if (So) return no;
      So = 1;
      let rr = Go(),
        Wr = uo(),
        or = ho();

      function mr(rr, mr) {
        let xr = new or(rr, mr),
          Vr = new Wr(xr);
        try {
          Vr.parse()
        } catch (Zr) {
          throw Zr
        }
        return Vr.root
      }
      return no = mr, mr.default = mr, rr.registerParse(mr), no
    }

    function Yo() {
      if (Bo) return Eo;
      Bo = 1;
      let {
        isClean: rr,
        my: Wr
      } = ao(), or = co(), mr = Ao(), xr = Go(), Vr = to(), Zr = (eo(), vo()), dr = To(), Rr = Jo();
      const gr = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Xr = {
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
        nr = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Sr(rr) {
        return "object" === typeof rr && "function" === typeof rr.then
      }

      function Er(rr) {
        let Wr = !1,
          or = gr[rr.type];
        return "decl" === rr.type ? Wr = rr.prop.toLowerCase() : "atrule" === rr.type && (Wr = rr.name.toLowerCase()), Wr && rr.append ? [or, or + "-" + Wr, 0, or + "Exit", or + "Exit-" + Wr] : Wr ? [or, or + "-" + Wr, or + "Exit", or + "Exit-" + Wr] : rr.append ? [or, 0, or + "Exit"] : [or, or + "Exit"]
      }

      function Br(rr) {
        let Wr;
        return Wr = "document" === rr.type ? ["Document", 0, "DocumentExit"] : "root" === rr.type ? ["Root", 0, "RootExit"] : Er(rr), {
          eventIndex: 0,
          events: Wr,
          iterator: 0,
          node: rr,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Nr(Wr) {
        return Wr[rr] = !1, Wr.nodes && Wr.nodes.forEach((rr => Nr(rr))), Wr
      }
      let Ur = {};
      class zr {
        constructor(rr, or, mr) {
          let Vr;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof or || null === or || "root" !== or.type && "document" !== or.type)
            if (or instanceof zr || or instanceof Zr) Vr = Nr(or.root), or.map && ("undefined" === typeof mr.map && (mr.map = {}), mr.map.inline || (mr.map.inline = !1), mr.map.prev = or.map);
            else {
              let rr = dr;
              mr.syntax && (rr = mr.syntax.parse), mr.parser && (rr = mr.parser), rr.parse && (rr = rr.parse);
              try {
                Vr = rr(or, mr)
              } catch (Rr) {
                this.processed = !0, this.error = Rr
              }
              Vr && !Vr[Wr] && xr.rebuild(Vr)
            }
          else Vr = Nr(or);
          this.result = new Zr(rr, Vr, mr), this.helpers = {
            ...Ur,
            postcss: Ur,
            result: this.result
          }, this.plugins = this.processor.plugins.map((rr => "object" === typeof rr && rr.prepare ? {
            ...rr,
            ...rr.prepare(this.result)
          } : rr))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (rr) {
          return this.async().catch(rr)
        } finally(rr) {
          return this.async().then(rr, rr)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(rr, Wr) {
          let or = this.result.lastPlugin;
          try {
            Wr && Wr.addToError(rr), this.error = rr, "CssSyntaxError" !== rr.name || rr.plugin ? or.postcssVersion : (rr.plugin = or.postcssPlugin, rr.setMessage())
          } catch (mr) {
            console && console.error && console.error(mr)
          }
          return rr
        }
        prepareVisitors() {
          this.listeners = {};
          let rr = (rr, Wr, or) => {
            this.listeners[Wr] || (this.listeners[Wr] = []), this.listeners[Wr].push([rr, or])
          };
          for (let Wr of this.plugins)
            if ("object" === typeof Wr)
              for (let or in Wr) {
                if (!Xr[or] && /^[A-Z]/.test(or)) throw new Error(`Unknown event ${or} in ${Wr.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!nr[or])
                  if ("object" === typeof Wr[or])
                    for (let mr in Wr[or]) rr(Wr, "*" === mr ? or : or + "-" + mr.toLowerCase(), Wr[or][mr]);
                  else "function" === typeof Wr[or] && rr(Wr, or, Wr[or])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let rr = 0; rr < this.plugins.length; rr++) {
            let or = this.plugins[rr],
              mr = this.runOnRoot(or);
            if (Sr(mr)) try {
              await mr
            } catch (Wr) {
              throw this.handleError(Wr)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Wr = this.result.root;
            for (; !Wr[rr];) {
              Wr[rr] = !0;
              let mr = [Br(Wr)];
              for (; mr.length > 0;) {
                let rr = this.visitTick(mr);
                if (Sr(rr)) try {
                  await rr
                } catch (or) {
                  let rr = mr[mr.length - 1].node;
                  throw this.handleError(or, rr)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [rr, mr] of this.listeners.OnceExit) {
                this.result.lastPlugin = rr;
                try {
                  if ("document" === Wr.type) {
                    let rr = Wr.nodes.map((rr => mr(rr, this.helpers)));
                    await Promise.all(rr)
                  } else await mr(Wr, this.helpers)
                } catch (or) {
                  throw this.handleError(or)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(rr) {
          this.result.lastPlugin = rr;
          try {
            if ("object" === typeof rr && rr.Once) {
              if ("document" === this.result.root.type) {
                let Wr = this.result.root.nodes.map((Wr => rr.Once(Wr, this.helpers)));
                return Sr(Wr[0]) ? Promise.all(Wr) : Wr
              }
              return rr.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof rr) return rr(this.result.root, this.result)
          } catch (Wr) {
            throw this.handleError(Wr)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let rr = this.result.opts,
            Wr = mr;
          rr.syntax && (Wr = rr.syntax.stringify), rr.stringifier && (Wr = rr.stringifier), Wr.stringify && (Wr = Wr.stringify);
          let xr = new or(Wr, this.result.root, this.result.opts).generate();
          return this.result.css = xr[0], this.result.map = xr[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let rr of this.plugins) {
            if (Sr(this.runOnRoot(rr))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Wr = this.result.root;
            for (; !Wr[rr];) Wr[rr] = !0, this.walkSync(Wr);
            if (this.listeners.OnceExit)
              if ("document" === Wr.type)
                for (let rr of Wr.nodes) this.visitSync(this.listeners.OnceExit, rr);
              else this.visitSync(this.listeners.OnceExit, Wr)
          }
          return this.result
        }
        then(rr, Wr) {
          return this.async().then(rr, Wr)
        }
        toString() {
          return this.css
        }
        visitSync(rr, Wr) {
          for (let [mr, xr] of rr) {
            let rr;
            this.result.lastPlugin = mr;
            try {
              rr = xr(Wr, this.helpers)
            } catch (or) {
              throw this.handleError(or, Wr.proxyOf)
            }
            if ("root" !== Wr.type && "document" !== Wr.type && !Wr.parent) return !0;
            if (Sr(rr)) throw this.getAsyncError()
          }
        }
        visitTick(Wr) {
          let or = Wr[Wr.length - 1],
            {
              node: mr,
              visitors: xr
            } = or;
          if ("root" !== mr.type && "document" !== mr.type && !mr.parent) return void Wr.pop();
          if (xr.length > 0 && or.visitorIndex < xr.length) {
            let [rr, Wr] = xr[or.visitorIndex];
            or.visitorIndex += 1, or.visitorIndex === xr.length && (or.visitors = [], or.visitorIndex = 0), this.result.lastPlugin = rr;
            try {
              return Wr(mr.toProxy(), this.helpers)
            } catch (Zr) {
              throw this.handleError(Zr, mr)
            }
          }
          if (0 !== or.iterator) {
            let xr, Vr = or.iterator;
            for (; xr = mr.nodes[mr.indexes[Vr]];)
              if (mr.indexes[Vr] += 1, !xr[rr]) return xr[rr] = !0, void Wr.push(Br(xr));
            or.iterator = 0, delete mr.indexes[Vr]
          }
          let Vr = or.events;
          for (; or.eventIndex < Vr.length;) {
            let Wr = Vr[or.eventIndex];
            if (or.eventIndex += 1, 0 === Wr) return void(mr.nodes && mr.nodes.length && (mr[rr] = !0, or.iterator = mr.getIterator()));
            if (this.listeners[Wr]) return void(or.visitors = this.listeners[Wr])
          }
          Wr.pop()
        }
        walkSync(Wr) {
          Wr[rr] = !0;
          let or = Er(Wr);
          for (let mr of or)
            if (0 === mr) Wr.nodes && Wr.each((Wr => {
              Wr[rr] || this.walkSync(Wr)
            }));
            else {
              let rr = this.listeners[mr];
              if (rr && this.visitSync(rr, Wr.toProxy())) return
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
      return zr.registerPostcss = rr => {
        Ur = rr
      }, Eo = zr, zr.default = zr, Rr.registerLazyResult(zr), Vr.registerLazyResult(zr), Eo
    }

    function so() {
      if (Do) return zo;
      Do = 1;
      let rr = function() {
          if (Uo) return No;
          Uo = 1;
          let rr = co(),
            Wr = Ao(),
            or = (eo(), To());
          const mr = vo();
          class xr {
            constructor(or, xr, Vr) {
              let Zr;
              xr = xr.toString(), this.stringified = !1, this._processor = or, this._css = xr, this._opts = Vr, this._map = void 0;
              let dr = Wr;
              this.result = new mr(this._processor, Zr, this._opts), this.result.css = xr;
              let Rr = this;
              Object.defineProperty(this.result, "root", {
                get: () => Rr.root
              });
              let gr = new rr(dr, Zr, this._opts, xr);
              if (gr.isMap()) {
                let [rr, Wr] = gr.generate();
                rr && (this.result.css = rr), Wr && (this.result.map = Wr)
              } else gr.clearAnnotation(), this.result.css = gr.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (rr) {
              return this.async().catch(rr)
            } finally(rr) {
              return this.async().then(rr, rr)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(rr, Wr) {
              return this.async().then(rr, Wr)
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
              let rr, Wr = or;
              try {
                rr = Wr(this._css, this._opts)
              } catch (mr) {
                this.error = mr
              }
              if (this.error) throw this.error;
              return this._root = rr, rr
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return No = xr, xr.default = xr, No
        }(),
        Wr = Yo(),
        or = to(),
        mr = Jo();
      class xr {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(rr)
        }
        normalize(rr) {
          let Wr = [];
          for (let or of rr)
            if (!0 === or.postcss ? or = or() : or.postcss && (or = or.postcss), "object" === typeof or && Array.isArray(or.plugins)) Wr = Wr.concat(or.plugins);
            else if ("object" === typeof or && or.postcssPlugin) Wr.push(or);
          else if ("function" === typeof or) Wr.push(or);
          else {
            if ("object" !== typeof or || !or.parse && !or.stringify) throw new Error(or + " is not a PostCSS plugin")
          }
          return Wr
        }
        process(or) {
          let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || mr.parser || mr.stringifier || mr.syntax ? new Wr(this, or, mr) : new rr(this, or, mr)
        }
        use(rr) {
          return this.plugins = this.plugins.concat(this.normalize([rr])), this
        }
      }
      return zo = xr, xr.default = xr, mr.registerProcessor(xr), or.registerProcessor(xr), zo
    }
    const yo = SW(function() {
      if (Qo) return Lo;
      Qo = 1;
      let rr = KW(),
        Wr = wo(),
        or = Yo(),
        mr = Go(),
        xr = so(),
        Vr = Ao(),
        Zr = function() {
          if (Ko) return po;
          Ko = 1;
          let rr = wo(),
            Wr = ko(),
            or = bo(),
            mr = Mo(),
            xr = ho(),
            Vr = Jo(),
            Zr = Ho();

          function dr(Rr, gr) {
            if (Array.isArray(Rr)) return Rr.map((rr => dr(rr)));
            let {
              inputs: Xr,
              ...nr
            } = Rr;
            if (Xr) {
              gr = [];
              for (let rr of Xr) {
                let or = {
                  ...rr,
                  __proto__: xr.prototype
                };
                or.map && (or.map = {
                  ...or.map,
                  __proto__: Wr.prototype
                }), gr.push(or)
              }
            }
            if (nr.nodes && (nr.nodes = Rr.nodes.map((rr => dr(rr, gr)))), nr.source) {
              let {
                inputId: rr,
                ...Wr
              } = nr.source;
              nr.source = Wr, null != rr && (nr.source.input = gr[rr])
            }
            if ("root" === nr.type) return new Vr(nr);
            if ("decl" === nr.type) return new rr(nr);
            if ("rule" === nr.type) return new Zr(nr);
            if ("comment" === nr.type) return new or(nr);
            if ("atrule" === nr.type) return new mr(nr);
            throw new Error("Unknown node type: " + Rr.type)
          }
          return po = dr, dr.default = dr, po
        }(),
        dr = to(),
        Rr = Io(),
        gr = bo(),
        Xr = Mo(),
        nr = vo(),
        Sr = ho(),
        Er = To(),
        Br = qo(),
        Nr = Ho(),
        Ur = Jo(),
        zr = fo();

      function Dr() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return 1 === Wr.length && Array.isArray(Wr[0]) && (Wr = Wr[0]), new xr(Wr)
      }
      return Dr.plugin = function(rr, Wr) {
        let or, mr = !1;

        function Vr() {
          console && console.warn && !mr && (mr = !0, console.warn(rr + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(rr + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let or = Wr(...arguments);
          return or.postcssPlugin = rr, or.postcssVersion = (new xr).version, or
        }
        return Object.defineProperty(Vr, "postcss", {
          get: () => (or || (or = Vr()), or)
        }), Vr.process = function(rr, Wr, or) {
          return Dr([Vr(or)]).process(rr, Wr)
        }, Vr
      }, Dr.stringify = Vr, Dr.parse = Er, Dr.fromJSON = Zr, Dr.list = Br, Dr.comment = rr => new gr(rr), Dr.atRule = rr => new Xr(rr), Dr.decl = rr => new Wr(rr), Dr.rule = rr => new Nr(rr), Dr.root = rr => new Ur(rr), Dr.document = rr => new dr(rr), Dr.CssSyntaxError = rr, Dr.Declaration = Wr, Dr.zxr = mr, Dr.Processor = xr, Dr.Document = dr, Dr.Comment = gr, Dr.Warning = Rr, Dr.AtRule = Xr, Dr.Result = nr, Dr.Input = Sr, Dr.Rule = Nr, Dr.Root = Ur, Dr.Node = zr, or.registerPostcss(Dr), Lo = Dr, Dr.default = Dr, Lo
    }());
    yo.stringify, yo.fromJSON, yo.plugin, yo.parse, yo.list, yo.document, yo.comment, yo.atRule, yo.rule, yo.decl, yo.root, yo.CssSyntaxError, yo.Declaration, yo.zxr, yo.Processor, yo.Document, yo.Comment, yo.Warning, yo.AtRule, yo.Result, yo.Input, yo.Rule, yo.Root, yo.Node;
    const io = {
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

    function Po(rr, Wr) {
      const or = null == Wr ? void 0 : Wr.stylesWithHoverClass.get(rr);
      if (or) return or;
      let mr = rr;
      try {
        mr = yo([XW, nW]).process(rr).css
      } catch (xr) {
        console.warn("Failed to adapt css for replay", xr)
      }
      return null == Wr || Wr.stylesWithHoverClass.set(rr, mr), mr
    }

    function jo() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const rm = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      Wm = new WeakSet;

    function om(rr) {
      if (rr.UNSAFE_allowUnprotectedRebuild) return;
      const Wr = rr.doc.defaultView;
      if (Wr && (!Wm.has(rr.doc) || ! function(rr) {
          if (!rr || "IFRAME" !== rr.tagName) return !1;
          if (!("sandbox" in rr)) return !1;
          const Wr = Array.from(rr.sandbox);
          return 1 === Wr.length && "allow-same-origin" === Wr[0]
        }(Wr.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function mm(rr, Wr, or, mr) {
      const {
        doc: xr,
        hackCss: Vr,
        cache: Zr
      } = mr;
      rr.childNodes.length ? function(rr, Wr, or, mr) {
        const xr = [];
        for (const Xr of rr.childNodes) Xr.type === Rr.Text && xr.push(Xr);
        const Vr = Wr.split("/* rr_split */");
        for (; Vr.length > 1 && Vr.length > xr.length;) Vr.splice(-2, 2, Vr.slice(-2).join(""));
        let Zr = "";
        or && (Zr = Po(Vr.join(""), mr));
        let dr = 0,
          gr = -1;
        for (let Rr = 0; Rr < xr.length && Rr !== Vr.length; Rr++) {
          const rr = xr[Rr];
          let Wr = Vr[Rr];
          const mr = Rr < Vr.length - 1 ? Vr[Rr + 1] : null;
          if (or && mr) {
            let rr = dr,
              or = mr.length;
            or = Math.min(or, 30);
            let xr = !1;
            for (; or > 2; or--) {
              const Wr = mr.substring(0, or),
                Vr = Zr.substring(dr).indexOf(Wr);
              if (xr = -1 !== Vr, xr) {
                rr += Vr;
                break
              }
            }
            xr || (rr += Wr.length), Wr = Zr.substring(dr, rr), dr = rr
          } else or && (Wr = Zr.substring(dr)); - 1 !== gr && (Wr = Wr.substring(gr)), mr && (-1 !== gr || Wr.endsWith("0p") && mr.startsWith("x")) && (gr = mr.indexOf("}"), -1 !== gr && (gr += 1, Wr += mr.substring(0, gr))), rr.textContent = Wr
        }
      }(rr, or, Vr, Zr) : (Vr && (or = Po(or, Zr)), Wr.appendChild(xr.createTextNode(or)))
    }

    function xm(rr, Wr) {
      var or;
      const {
        doc: mr,
        hackCss: xr,
        cache: Vr
      } = Wr;
      switch (rr.type) {
        case Rr.Document:
          return mr.implementation.createDocument(null, "", null);
        case Rr.DocumentType:
          return mr.implementation.createDocumentType(rr.name || "html", rr.publicId, rr.systemId);
        case Rr.Element: {
          const xr = function(rr) {
            let Wr = io[rr.tagName] ? io[rr.tagName] : rr.tagName;
            return "link" === Wr && rr.attributes._cssText && (Wr = "style"), Wr
          }(rr);
          let Vr;
          rr.isSVG ? Vr = mr.createElementNS("http://www.w3.org/2000/svg", xr) : (rr.isCustom && (null == (or = mr.defaultView) ? void 0 : or.customElements) && !mr.defaultView.customElements.get(rr.tagName) && mr.defaultView.customElements.define(rr.tagName, class extends mr.defaultView.HTMLElement {}), Vr = mr.createElement(xr));
          const dr = {};
          for (const or in rr.attributes) {
            if (!Object.prototype.hasOwnProperty.call(rr.attributes, or)) continue;
            let Rr = rr.attributes[or];
            if (("option" !== xr || "selected" !== or || !1 !== Rr) && null !== Rr)
              if (!0 === Rr && (Rr = ""), or.startsWith("rr_")) dr[or] = Rr;
              else {
                if ("string" !== typeof Rr);
                else {
                  if ("style" === xr && "_cssText" === or) {
                    mm(rr, Vr, Rr, Wr);
                    continue
                  }
                  if ("textarea" === xr && "value" === or) {
                    Vr.appendChild(mr.createTextNode(Rr)), rr.childNodes = [];
                    continue
                  }
                }
                try {
                  if (rr.isSVG && "xlink:href" === or) Vr.setAttributeNS("http://www.w3.org/1999/xlink", or, Rr.toString());
                  else if ("onload" === or || "onclick" === or || "onmouse" === or.substring(0, 7)) Vr.setAttribute("_" + or, Rr.toString());
                  else {
                    if ("meta" === xr && "Content-Security-Policy" === rr.attributes["http-equiv"] && "content" === or) {
                      Vr.setAttribute("csp-content", Rr.toString());
                      continue
                    }
                    "link" === xr && ("preload" === rr.attributes.rel && "script" === rr.attributes.as || "modulepreload" === rr.attributes.rel) || "link" === xr && "prefetch" === rr.attributes.rel && "string" === typeof rr.attributes.href && "js" === kr(rr.attributes.href) || ("img" === xr && rr.attributes.srcset && rr.attributes.rr_dataURL ? Vr.setAttribute("rrweb-original-srcset", rr.attributes.srcset) : Vr.setAttribute(or, Rr.toString()))
                  }
                } catch (Zr) {}
              }
          }
          for (const Wr in dr) {
            const or = dr[Wr];
            if ("canvas" === xr && "rr_dataURL" === Wr) {
              const rr = mr.createElement("img");
              rr.onload = () => {
                const Wr = Vr.getContext("2d");
                Wr && Wr.drawImage(rr, 0, 0, rr.width, rr.height)
              }, rr.src = or.toString(), Vr.RRNodeType && (Vr.rr_dataURL = or.toString())
            } else if ("img" === xr && "rr_dataURL" === Wr) {
              const Wr = Vr;
              Wr.currentSrc.startsWith("data:") || (Wr.setAttribute("rrweb-original-src", rr.attributes.src), Wr.src = or.toString())
            }
            if ("rr_width" === Wr) Vr.style.setProperty("width", or.toString());
            else if ("rr_height" === Wr) Vr.style.setProperty("height", or.toString());
            else if ("rr_mediaCurrentTime" === Wr && "number" === typeof or) Vr.currentTime = or;
            else if ("rr_mediaState" === Wr) switch (or) {
              case "played":
                Vr.play().catch((rr => console.warn("media playback error", rr)));
                break;
              case "paused":
                Vr.pause()
            } else "rr_mediaPlaybackRate" === Wr && "number" === typeof or ? Vr.playbackRate = or : "rr_mediaMuted" === Wr && "boolean" === typeof or ? Vr.muted = or : "rr_mediaLoop" === Wr && "boolean" === typeof or ? Vr.loop = or : "rr_mediaVolume" === Wr && "number" === typeof or ? Vr.volume = or : "rr_open_mode" === Wr && Vr.setAttribute("rr_open_mode", or)
          }
          if (rr.isShadowHost)
            if (Vr.shadowRoot)
              for (; Vr.shadowRoot.firstChild;) Vr.shadowRoot.removeChild(Vr.shadowRoot.firstChild);
            else Vr.attachShadow({
              mode: "open"
            });
          return "input" !== xr && "textarea" !== xr || Vr.setAttribute("autocomplete", "off"), Vr
        }
        case Rr.Text:
          return rr.isStyle && xr ? mr.createTextNode(Po(rr.textContent, Vr)) : mr.createTextNode(rr.textContent);
        case Rr.CDATA:
          return mr.createCDATASection(rr.textContent);
        case Rr.Comment:
          return mr.createComment(rr.textContent);
        default:
          return null
      }
    }

    function Vm(rr, Wr) {
      const {
        doc: or,
        mirror: mr,
        skipChild: xr = !1,
        hackCss: Vr = !0,
        afterAppend: Zr,
        cache: dr
      } = Wr;
      if (mr.has(rr.id)) {
        const Wr = mr.RH(rr.id),
          or = mr.getMeta(Wr);
        if (Xr = rr, (gr = or) && Xr && gr.type === Xr.type && (gr.type === Rr.Document ? gr.compatMode === Xr.compatMode : gr.type === Rr.DocumentType ? gr.name === Xr.name && gr.publicId === Xr.publicId && gr.systemId === Xr.systemId : gr.type === Rr.Comment || gr.type === Rr.Text || gr.type === Rr.CDATA ? gr.textContent === Xr.textContent : gr.type === Rr.Element && gr.tagName === Xr.tagName && JSON.stringify(gr.attributes) === JSON.stringify(Xr.attributes) && gr.isSVG === Xr.isSVG && gr.needBlock === Xr.needBlock)) return mr.RH(rr.id)
      }
      var gr, Xr;
      let nr = xm(rr, {
        doc: or,
        hackCss: Vr,
        cache: dr
      });
      if (!nr) return null;
      if (rr.rootId && mr.RH(rr.rootId) !== or && mr.replace(rr.rootId, or), rr.type === Rr.Document && (or.close(), or.open(), "BackCompat" === rr.compatMode && rr.childNodes && rr.childNodes[0].type !== Rr.DocumentType && (rr.childNodes[0].type === Rr.Element && "xmlns" in rr.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === rr.childNodes[0].attributes.xmlns ? or.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : or.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), nr = or), mr.add(nr, rr), (rr.type === Rr.Document || rr.type === Rr.Element) && !xr)
        for (const Sr of rr.childNodes) {
          const Wr = Vm(Sr, {
            doc: or,
            mirror: mr,
            skipChild: !1,
            hackCss: Vr,
            afterAppend: Zr,
            cache: dr
          });
          if (Wr) {
            if (Sr.isShadow && Kr(nr) && nr.shadowRoot) nr.shadowRoot.appendChild(Wr);
            else if (rr.type === Rr.Document && Sr.type == Rr.Element) {
              const rr = Wr;
              let or = null;
              rr.childNodes.forEach((rr => {
                "BODY" === rr.nodeName && (or = rr)
              })), or ? (rr.removeChild(or), nr.appendChild(Wr), rr.appendChild(or)) : nr.appendChild(Wr)
            } else nr.appendChild(Wr);
            Zr && Zr(Wr, Sr.id)
          } else console.warn("Failed to rebuild", Sr)
        }
      return nr
    }

    function Zm(rr, Wr) {
      om(Wr);
      const {
        doc: or,
        onVisit: mr,
        hackCss: xr = !0,
        afterAppend: Vr,
        cache: Zr,
        mirror: dr = new ar
      } = Wr, gr = Vm(rr, {
        doc: or,
        mirror: dr,
        skipChild: !1,
        hackCss: xr,
        afterAppend: Vr,
        cache: Zr
      });
      return function(rr, Wr) {
        for (const mr of rr.getIds()) rr.has(mr) && (or = rr.RH(mr), Wr(or));
        var or
      }(dr, (rr => {
        mr && mr(rr),
          function(rr, Wr) {
            const or = Wr.getMeta(rr);
            if ((null == or ? void 0 : or.type) !== Rr.Element) return;
            const mr = rr;
            for (const xr in or.attributes) {
              if (!Object.prototype.hasOwnProperty.call(or.attributes, xr) || !xr.startsWith("rr_")) continue;
              const rr = or.attributes[xr];
              "rr_scrollLeft" === xr && (mr.scrollLeft = rr), "rr_scrollTop" === xr && (mr.scrollTop = rr)
            }
          }(rr, dr)
      })), gr
    }
    var dm = Object.defineProperty,
      Rm = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? dm(rr, Wr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: or
      }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or),
      gm = Object.defineProperty,
      Xm = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? gm(rr, Wr, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: or
      }) : rr[Wr] = or)(rr, "symbol" !== typeof Wr ? Wr + "" : Wr, or);
    Date.now().toString();
    let nm = class {
      constructor() {
        Xm(this, "idNodeMap", new Map), Xm(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Wr;
        if (!rr) return -1;
        return (null == (Wr = this.getMeta(rr)) ? void 0 : Wr.id) ?? -1
      }
      RH(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Wr = this.getId(rr);
        this.idNodeMap.delete(Wr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Wr) {
        const or = Wr.id;
        this.idNodeMap.set(or, rr), this.nodeMetaMap.set(rr, Wr)
      }
      replace(rr, Wr) {
        const or = this.RH(rr);
        if (or) {
          const rr = this.nodeMetaMap.get(or);
          rr && this.nodeMetaMap.set(Wr, rr)
        }
        this.idNodeMap.set(rr, Wr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Sm(rr) {
      return rr && rr.__esModule && Object.prototype.hasOwnProperty.call(rr, "default") ? rr.default : rr
    }

    function Em(rr) {
      if (rr.__esModule) return rr;
      var Wr = rr.default;
      if ("function" == typeof Wr) {
        var or = function rr() {
          return this instanceof rr ? Reflect.construct(Wr, arguments, this.constructor) : Wr.apply(this, arguments)
        };
        or.prototype = Wr.prototype
      } else or = {};
      return Object.defineProperty(or, "__esModule", {
        value: !0
      }), Object.keys(rr).forEach((function(Wr) {
        var mr = Object.getOwnPropertyDescriptor(rr, Wr);
        Object.defineProperty(or, Wr, mr.get ? mr : {
          enumerable: !0,
          get: function() {
            return rr[Wr]
          }
        })
      })), or
    }
    var Bm, Nm = {
      exports: {}
    };

    function Um() {
      if (Bm) return Nm.exports;
      Bm = 1;
      var rr = String,
        Wr = function() {
          return {
            isColorSupported: !1,
            reset: rr,
            bold: rr,
            dim: rr,
            italic: rr,
            underline: rr,
            inverse: rr,
            hidden: rr,
            strikethrough: rr,
            black: rr,
            red: rr,
            green: rr,
            yellow: rr,
            blue: rr,
            magenta: rr,
            cyan: rr,
            white: rr,
            gray: rr,
            bgBlack: rr,
            bgRed: rr,
            bgGreen: rr,
            bgYellow: rr,
            bgBlue: rr,
            bgMagenta: rr,
            bgCyan: rr,
            bgWhite: rr
          }
        };
      return Nm.exports = Wr(), Nm.exports.createColors = Wr, Nm.exports
    }
    const zm = Em(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Dm, pm;

    function Km() {
      if (pm) return Dm;
      pm = 1;
      let rr = Um(),
        Wr = zm;
      class or extends Error {
        constructor(rr, Wr, mr, xr, Vr, Zr) {
          super(rr), this.name = "CssSyntaxError", this.reason = rr, Vr && (this.file = Vr), xr && (this.source = xr), Zr && (this.plugin = Zr), "undefined" !== typeof Wr && "undefined" !== typeof mr && ("number" === typeof Wr ? (this.line = Wr, this.column = mr) : (this.line = Wr.line, this.column = Wr.column, this.endLine = mr.line, this.endColumn = mr.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, or)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(or) {
          if (!this.source) return "";
          let mr = this.source;
          null == or && (or = rr.isColorSupported), Wr && or && (mr = Wr(mr));
          let xr, Vr, Zr = mr.split(/\r?\n/),
            dr = Math.max(this.line - 3, 0),
            Rr = Math.min(this.line + 2, Zr.length),
            gr = String(Rr).length;
          if (or) {
            let {
              bold: Wr,
              gray: or,
              red: mr
            } = rr.createColors(!0);
            xr = rr => Wr(mr(rr)), Vr = rr => or(rr)
          } else xr = Vr = rr => rr;
          return Zr.slice(dr, Rr).map(((rr, Wr) => {
            let or = dr + 1 + Wr,
              mr = " " + (" " + or).slice(-gr) + " | ";
            if (or === this.line) {
              let Wr = Vr(mr.replace(/\d/g, " ")) + rr.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return xr(">") + Vr(mr) + rr + "\n " + Wr + xr("^")
            }
            return " " + Vr(mr) + rr
          })).join("\n")
        }
        toString() {
          let rr = this.showSourceCode();
          return rr && (rr = "\n\n" + rr + "\n"), this.name + ": " + this.message + rr
        }
      }
      return Dm = or, or.default = or, Dm
    }
    var Lm, lm, Qm, Fm, am, Cm, Am, fm, wm, Om, km, hm, cm, bm, Gm, tm, em, Im, Mm, Jm, qm, Hm, um, Tm, Ym, sm, ym, im, Pm, jm, rx, Wx, ox, mx, xx, Vx, Zx, dx, Rx, gx, Xx, nx, Sx, Ex, Bx, Nx, Ux, zx, Dx, px, Kx, Lx, lx, Qx = {};

    function Fx() {
      return Lm || (Lm = 1, Qx.isClean = Symbol("isClean"), Qx.my = Symbol("my")), Qx
    }

    function ax() {
      if (Qm) return lm;
      Qm = 1;
      const rr = {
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
      class Wr {
        constructor(rr) {
          this.builder = rr
        }
        atrule(rr, Wr) {
          let or = "@" + rr.name,
            mr = rr.params ? this.rawValue(rr, "params") : "";
          if ("undefined" !== typeof rr.raws.afterName ? or += rr.raws.afterName : mr && (or += " "), rr.nodes) this.block(rr, or + mr);
          else {
            let xr = (rr.raws.between || "") + (Wr ? ";" : "");
            this.builder(or + mr + xr, rr)
          }
        }
        beforeAfter(rr, Wr) {
          let or;
          or = "decl" === rr.type ? this.raw(rr, null, "beforeDecl") : "comment" === rr.type ? this.raw(rr, null, "beforeComment") : "before" === Wr ? this.raw(rr, null, "beforeRule") : this.raw(rr, null, "beforeClose");
          let mr = rr.parent,
            xr = 0;
          for (; mr && "root" !== mr.type;) xr += 1, mr = mr.parent;
          if (or.includes("\n")) {
            let Wr = this.raw(rr, null, "indent");
            if (Wr.length)
              for (let rr = 0; rr < xr; rr++) or += Wr
          }
          return or
        }
        block(rr, Wr) {
          let or, mr = this.raw(rr, "between", "beforeOpen");
          this.builder(Wr + mr + "{", rr, "start"), rr.nodes && rr.nodes.length ? (this.body(rr), or = this.raw(rr, "after")) : or = this.raw(rr, "after", "emptyBody"), or && this.builder(or), this.builder("}", rr, "end")
        }
        body(rr) {
          let Wr = rr.nodes.length - 1;
          for (; Wr > 0 && "comment" === rr.nodes[Wr].type;) Wr -= 1;
          let or = this.raw(rr, "semicolon");
          for (let mr = 0; mr < rr.nodes.length; mr++) {
            let xr = rr.nodes[mr],
              Vr = this.raw(xr, "before");
            Vr && this.builder(Vr), this.stringify(xr, Wr !== mr || or)
          }
        }
        comment(rr) {
          let Wr = this.raw(rr, "left", "commentLeft"),
            or = this.raw(rr, "right", "commentRight");
          this.builder("/*" + Wr + rr.text + or + "*/", rr)
        }
        decl(rr, Wr) {
          let or = this.raw(rr, "between", "colon"),
            mr = rr.prop + or + this.rawValue(rr, "value");
          rr.important && (mr += rr.raws.important || " !important"), Wr && (mr += ";"), this.builder(mr, rr)
        }
        document(rr) {
          this.body(rr)
        }
        raw(Wr, or, mr) {
          let xr;
          if (mr || (mr = or), or && (xr = Wr.raws[or], "undefined" !== typeof xr)) return xr;
          let Vr = Wr.parent;
          if ("before" === mr) {
            if (!Vr || "root" === Vr.type && Vr.first === Wr) return "";
            if (Vr && "document" === Vr.type) return ""
          }
          if (!Vr) return rr[mr];
          let Zr = Wr.root();
          if (Zr.rawCache || (Zr.rawCache = {}), "undefined" !== typeof Zr.rawCache[mr]) return Zr.rawCache[mr];
          if ("before" === mr || "after" === mr) return this.beforeAfter(Wr, mr);
          {
            let rr = "raw" + ((dr = mr)[0].toUpperCase() + dr.slice(1));
            this[rr] ? xr = this[rr](Zr, Wr) : Zr.walk((rr => {
              if (xr = rr.raws[or], "undefined" !== typeof xr) return !1
            }))
          }
          var dr;
          return "undefined" === typeof xr && (xr = rr[mr]), Zr.rawCache[mr] = xr, xr
        }
        rawBeforeClose(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length > 0 && "undefined" !== typeof rr.raws.after) return Wr = rr.raws.after, Wr.includes("\n") && (Wr = Wr.replace(/[^\n]+$/, "")), !1
          })), Wr && (Wr = Wr.replace(/\S/g, "")), Wr
        }
        rawBeforeComment(rr, Wr) {
          let or;
          return rr.walkComments((rr => {
            if ("undefined" !== typeof rr.raws.before) return or = rr.raws.before, or.includes("\n") && (or = or.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof or ? or = this.raw(Wr, null, "beforeDecl") : or && (or = or.replace(/\S/g, "")), or
        }
        rawBeforeDecl(rr, Wr) {
          let or;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.before) return or = rr.raws.before, or.includes("\n") && (or = or.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof or ? or = this.raw(Wr, null, "beforeRule") : or && (or = or.replace(/\S/g, "")), or
        }
        rawBeforeOpen(rr) {
          let Wr;
          return rr.walk((rr => {
            if ("decl" !== rr.type && (Wr = rr.raws.between, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawBeforeRule(rr) {
          let Wr;
          return rr.walk((or => {
            if (or.nodes && (or.parent !== rr || rr.first !== or) && "undefined" !== typeof or.raws.before) return Wr = or.raws.before, Wr.includes("\n") && (Wr = Wr.replace(/[^\n]+$/, "")), !1
          })), Wr && (Wr = Wr.replace(/\S/g, "")), Wr
        }
        rawColon(rr) {
          let Wr;
          return rr.walkDecls((rr => {
            if ("undefined" !== typeof rr.raws.between) return Wr = rr.raws.between.replace(/[^\s:]/g, ""), !1
          })), Wr
        }
        rawEmptyBody(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && 0 === rr.nodes.length && (Wr = rr.raws.after, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawIndent(rr) {
          if (rr.raws.indent) return rr.raws.indent;
          let Wr;
          return rr.walk((or => {
            let mr = or.parent;
            if (mr && mr !== rr && mr.parent && mr.parent === rr && "undefined" !== typeof or.raws.before) {
              let rr = or.raws.before.split("\n");
              return Wr = rr[rr.length - 1], Wr = Wr.replace(/\S/g, ""), !1
            }
          })), Wr
        }
        rawSemicolon(rr) {
          let Wr;
          return rr.walk((rr => {
            if (rr.nodes && rr.nodes.length && "decl" === rr.last.type && (Wr = rr.raws.semicolon, "undefined" !== typeof Wr)) return !1
          })), Wr
        }
        rawValue(rr, Wr) {
          let or = rr[Wr],
            mr = rr.raws[Wr];
          return mr && mr.value === or ? mr.raw : or
        }
        root(rr) {
          this.body(rr), rr.raws.after && this.builder(rr.raws.after)
        }
        rule(rr) {
          this.block(rr, this.rawValue(rr, "selector")), rr.raws.ownSemicolon && this.builder(rr.raws.ownSemicolon, rr, "end")
        }
        stringify(rr, Wr) {
          if (!this[rr.type]) throw new Error("Unknown AST node type " + rr.type + ". Maybe you need to change PostCSS stringifier.");
          this[rr.type](rr, Wr)
        }
      }
      return lm = Wr, Wr.default = Wr, lm
    }

    function Cx() {
      if (am) return Fm;
      am = 1;
      let rr = ax();

      function Wr(Wr, or) {
        new rr(or).stringify(Wr)
      }
      return Fm = Wr, Wr.default = Wr, Fm
    }

    function Ax() {
      if (Am) return Cm;
      Am = 1;
      let {
        isClean: rr,
        my: Wr
      } = Fx(), or = Km(), mr = ax(), xr = Cx();

      function Vr(rr, Wr) {
        let or = new rr.constructor;
        for (let mr in rr) {
          if (!Object.prototype.hasOwnProperty.call(rr, mr)) continue;
          if ("proxyCache" === mr) continue;
          let xr = rr[mr],
            Zr = typeof xr;
          "parent" === mr && "object" === Zr ? Wr && (or[mr] = Wr) : "source" === mr ? or[mr] = xr : Array.isArray(xr) ? or[mr] = xr.map((rr => Vr(rr, or))) : ("object" === Zr && null !== xr && (xr = Vr(xr)), or[mr] = xr)
        }
        return or
      }
      class Zr {
        constructor() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[rr] = !1, this[Wr] = !0;
          for (let rr in or)
            if ("nodes" === rr) {
              this.nodes = [];
              for (let Wr of or[rr]) "function" === typeof Wr.clone ? this.append(Wr.clone()) : this.append(Wr)
            } else this[rr] = or[rr]
        }
        addToError(rr) {
          if (rr.postcssNode = this, rr.stack && this.source && /\n\s{4}at /.test(rr.stack)) {
            let Wr = this.source;
            rr.stack = rr.stack.replace(/\n\s{4}at /, `$&${Wr.input.from}:${Wr.start.line}:${Wr.start.column}$&`)
          }
          return rr
        }
        after(rr) {
          return this.parent.insertAfter(this, rr), this
        }
        assign() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Wr in rr) this[Wr] = rr[Wr];
          return this
        }
        before(rr) {
          return this.parent.insertBefore(this, rr), this
        }
        cleanRaws(rr) {
          delete this.raws.before, delete this.raws.after, rr || delete this.raws.between
        }
        clone() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = Vr(this);
          for (let or in rr) Wr[or] = rr[or];
          return Wr
        }
        cloneAfter() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = this.clone(rr);
          return this.parent.insertAfter(this, Wr), Wr
        }
        cloneBefore() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Wr = this.clone(rr);
          return this.parent.insertBefore(this, Wr), Wr
        }
        error(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: or,
              start: mr
            } = this.rangeBy(Wr);
            return this.source.input.error(rr, {
              column: mr.column,
              line: mr.line
            }, {
              column: or.column,
              line: or.line
            }, Wr)
          }
          return new or(rr)
        }
        getProxyProcessor() {
          return {
            get: (rr, Wr) => "proxyOf" === Wr ? rr : "root" === Wr ? () => rr.root().toProxy() : rr[Wr],
            set: (rr, Wr, or) => (rr[Wr] === or || (rr[Wr] = or, "prop" !== Wr && "value" !== Wr && "name" !== Wr && "params" !== Wr && "important" !== Wr && "text" !== Wr || rr.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[rr]) {
            this[rr] = !1;
            let Wr = this;
            for (; Wr = Wr.parent;) Wr[rr] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr + 1]
        }
        positionBy(rr, Wr) {
          let or = this.source.start;
          if (rr.index) or = this.positionInside(rr.index, Wr);
          else if (rr.word) {
            let mr = (Wr = this.toString()).indexOf(rr.word); - 1 !== mr && (or = this.positionInside(mr, Wr))
          }
          return or
        }
        positionInside(rr, Wr) {
          let or = Wr || this.toString(),
            mr = this.source.start.column,
            xr = this.source.start.line;
          for (let Vr = 0; Vr < rr; Vr++) "\n" === or[Vr] ? (mr = 1, xr += 1) : mr += 1;
          return {
            column: mr,
            line: xr
          }
        }
        prev() {
          if (!this.parent) return;
          let rr = this.parent.index(this);
          return this.parent.nodes[rr - 1]
        }
        rangeBy(rr) {
          let Wr = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            or = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Wr.column + 1,
              line: Wr.line
            };
          if (rr.word) {
            let mr = this.toString(),
              xr = mr.indexOf(rr.word); - 1 !== xr && (Wr = this.positionInside(xr, mr), or = this.positionInside(xr + rr.word.length, mr))
          } else rr.start ? Wr = {
            column: rr.start.column,
            line: rr.start.line
          } : rr.index && (Wr = this.positionInside(rr.index)), rr.end ? or = {
            column: rr.end.column,
            line: rr.end.line
          } : "number" === typeof rr.endIndex ? or = this.positionInside(rr.endIndex) : rr.index && (or = this.positionInside(rr.index + 1));
          return (or.line < Wr.line || or.line === Wr.line && or.column <= Wr.column) && (or = {
            column: Wr.column + 1,
            line: Wr.line
          }), {
            end: or,
            start: Wr
          }
        }
        raw(rr, Wr) {
          return (new mr).raw(this, rr, Wr)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let mr = this,
              xr = !1;
            for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
            for (let rr of Wr) rr === this ? xr = !0 : xr ? (this.parent.insertAfter(mr, rr), mr = rr) : this.parent.insertBefore(mr, rr);
            xr || this.remove()
          }
          return this
        }
        root() {
          let rr = this;
          for (; rr.parent && "document" !== rr.parent.type;) rr = rr.parent;
          return rr
        }
        toJSON(rr, Wr) {
          let or = {},
            mr = null == Wr;
          Wr = Wr || new Map;
          let xr = 0;
          for (let Vr in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Vr)) continue;
            if ("parent" === Vr || "proxyCache" === Vr) continue;
            let rr = this[Vr];
            if (Array.isArray(rr)) or[Vr] = rr.map((rr => "object" === typeof rr && rr.toJSON ? rr.toJSON(null, Wr) : rr));
            else if ("object" === typeof rr && rr.toJSON) or[Vr] = rr.toJSON(null, Wr);
            else if ("source" === Vr) {
              let mr = Wr.get(rr.input);
              null == mr && (mr = xr, Wr.set(rr.input, xr), xr++), or[Vr] = {
                end: rr.end,
                inputId: mr,
                start: rr.start
              }
            } else or[Vr] = rr
          }
          return mr && (or.inputs = [...Wr.keys()].map((rr => rr.toJSON()))), or
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xr;
          rr.stringify && (rr = rr.stringify);
          let Wr = "";
          return rr(this, (rr => {
            Wr += rr
          })), Wr
        }
        warn(rr, Wr, or) {
          let mr = {
            node: this
          };
          for (let xr in or) mr[xr] = or[xr];
          return rr.warn(Wr, mr)
        }
        get proxyOf() {
          return this
        }
      }
      return Cm = Zr, Zr.default = Zr, Cm
    }

    function fx() {
      if (wm) return fm;
      wm = 1;
      let rr = Ax();
      class Wr extends rr {
        constructor(rr) {
          rr && "undefined" !== typeof rr.value && "string" !== typeof rr.value && (rr = {
            ...rr,
            value: String(rr.value)
          }), super(rr), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return fm = Wr, Wr.default = Wr, fm
    }

    function wx() {
      if (km) return Om;
      km = 1;
      return Om = {
        nanoid: function() {
          let rr = "",
            Wr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Wr--;) rr += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return rr
        },
        customAlphabet: function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let or = "",
              mr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wr;
            for (; mr--;) or += rr[Math.random() * rr.length | 0];
            return or
          }
        }
      }, Om
    }

    function Ox() {
      if (cm) return hm;
      cm = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zm, {
        existsSync: or,
        readFileSync: mr
      } = zm, {
        dirname: xr,
        join: Vr
      } = zm;
      class Zr {
        constructor(rr, Wr) {
          if (!1 === Wr.map) return;
          this.loadAnnotation(rr), this.inline = this.startWith(this.annotation, "data:");
          let or = Wr.map ? Wr.map.prev : void 0,
            mr = this.loadMap(Wr.from, or);
          !this.mapFile && Wr.from && (this.mapFile = Wr.from), this.mapFile && (this.root = xr(this.mapFile)), mr && (this.text = mr)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new rr(this.text)), this.consumerCache
        }
        decodeInline(rr) {
          if (/^data:application\/json;charset=utf-?8,/.test(rr) || /^data:application\/json,/.test(rr)) return decodeURIComponent(rr.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(rr) || /^data:application\/json;base64,/.test(rr)) return Wr = rr.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Wr, "base64").toString() : window.atob(Wr);
          var Wr;
          let or = rr.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + or)
        }
        getAnnotationURL(rr) {
          return rr.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(rr) {
          return "object" === typeof rr && ("string" === typeof rr.mappings || "string" === typeof rr._mappings || Array.isArray(rr.sections))
        }
        loadAnnotation(rr) {
          let Wr = rr.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Wr) return;
          let or = rr.lastIndexOf(Wr.pop()),
            mr = rr.indexOf("*/", or);
          or > -1 && mr > -1 && (this.annotation = this.getAnnotationURL(rr.substring(or, mr)))
        }
        loadFile(rr) {
          if (this.root = xr(rr), or(rr)) return this.mapFile = rr, mr(rr, "utf-8").toString().trim()
        }
        loadMap(or, mr) {
          if (!1 === mr) return !1;
          if (mr) {
            if ("string" === typeof mr) return mr;
            if ("function" !== typeof mr) {
              if (mr instanceof rr) return Wr.fromSourceMap(mr).toString();
              if (mr instanceof Wr) return mr.toString();
              if (this.isMap(mr)) return JSON.stringify(mr);
              throw new Error("Unsupported previous source map format: " + mr.toString())
            } {
              let rr = mr(or);
              if (rr) {
                let Wr = this.loadFile(rr);
                if (!Wr) throw new Error("Unable to load previous source map: " + rr.toString());
                return Wr
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let rr = this.annotation;
              return or && (rr = Vr(xr(or), rr)), this.loadFile(rr)
            }
          }
        }
        startWith(rr, Wr) {
          return !!rr && rr.substr(0, Wr.length) === Wr
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return hm = Zr, Zr.default = Zr, hm
    }

    function kx() {
      if (Gm) return bm;
      Gm = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zm, {
        fileURLToPath: or,
        pathToFileURL: mr
      } = zm, {
        isAbsolute: xr,
        resolve: Vr
      } = zm, {
        nanoid: Zr
      } = wx(), dr = zm, Rr = Km(), gr = Ox(), Xr = Symbol("fromOffsetCache"), nr = Boolean(rr && Wr), Sr = Boolean(Vr && xr);
      class Er {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === rr || "undefined" === typeof rr || "object" === typeof rr && !rr.toString) throw new Error(`PostCSS received ${rr} instead of CSS string`);
          if (this.css = rr.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Wr.from && (!Sr || /^\w+:\/\//.test(Wr.from) || xr(Wr.from) ? this.file = Wr.from : this.file = Vr(Wr.from)), Sr && nr) {
            let rr = new gr(this.css, Wr);
            if (rr.text) {
              this.map = rr;
              let Wr = rr.consumer().file;
              !this.file && Wr && (this.file = this.mapResolve(Wr))
            }
          }
          this.file || (this.id = "<input css " + Zr(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(rr, Wr, or) {
          let xr, Vr, Zr, dr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Wr && "object" === typeof Wr) {
            let rr = Wr,
              mr = or;
            if ("number" === typeof rr.offset) {
              let mr = this.fromOffset(rr.offset);
              Wr = mr.line, or = mr.col
            } else Wr = rr.line, or = rr.column;
            if ("number" === typeof mr.offset) {
              let rr = this.fromOffset(mr.offset);
              Vr = rr.line, Zr = rr.col
            } else Vr = mr.line, Zr = mr.column
          } else if (!or) {
            let rr = this.fromOffset(Wr);
            Wr = rr.line, or = rr.col
          }
          let gr = this.origin(Wr, or, Vr, Zr);
          return xr = gr ? new Rr(rr, void 0 === gr.endLine ? gr.line : {
            column: gr.column,
            line: gr.line
          }, void 0 === gr.endLine ? gr.column : {
            column: gr.endColumn,
            line: gr.endLine
          }, gr.source, gr.file, dr.plugin) : new Rr(rr, void 0 === Vr ? Wr : {
            column: or,
            line: Wr
          }, void 0 === Vr ? or : {
            column: Zr,
            line: Vr
          }, this.css, this.file, dr.plugin), xr.input = {
            column: or,
            endColumn: Zr,
            endLine: Vr,
            line: Wr,
            source: this.css
          }, this.file && (mr && (xr.input.url = mr(this.file).toString()), xr.input.file = this.file), xr
        }
        fromOffset(rr) {
          let Wr, or;
          if (this[Xr]) or = this[Xr];
          else {
            let rr = this.css.split("\n");
            or = new Array(rr.length);
            let Wr = 0;
            for (let mr = 0, xr = rr.length; mr < xr; mr++) or[mr] = Wr, Wr += rr[mr].length + 1;
            this[Xr] = or
          }
          Wr = or[or.length - 1];
          let mr = 0;
          if (rr >= Wr) mr = or.length - 1;
          else {
            let Wr, xr = or.length - 2;
            for (; mr < xr;)
              if (Wr = mr + (xr - mr >> 1), rr < or[Wr]) xr = Wr - 1;
              else {
                if (!(rr >= or[Wr + 1])) {
                  mr = Wr;
                  break
                }
                mr = Wr + 1
              }
          }
          return {
            col: rr - or[mr] + 1,
            line: mr + 1
          }
        }
        mapResolve(rr) {
          return /^\w+:\/\//.test(rr) ? rr : Vr(this.map.consumer().sourceRoot || this.map.root || ".", rr)
        }
        origin(rr, Wr, Vr, Zr) {
          if (!this.map) return !1;
          let dr, Rr, gr = this.map.consumer(),
            Xr = gr.originalPositionFor({
              column: Wr,
              line: rr
            });
          if (!Xr.source) return !1;
          "number" === typeof Vr && (dr = gr.originalPositionFor({
            column: Zr,
            line: Vr
          })), Rr = xr(Xr.source) ? mr(Xr.source) : new URL(Xr.source, this.map.consumer().sourceRoot || mr(this.map.mapFile));
          let nr = {
            column: Xr.column,
            endColumn: dr && dr.column,
            endLine: dr && dr.line,
            line: Xr.line,
            url: Rr.toString()
          };
          if ("file:" === Rr.protocol) {
            if (!or) throw new Error("file: protocol is not available in this PostCSS build");
            nr.file = or(Rr)
          }
          let Sr = gr.sourceContentFor(Xr.source);
          return Sr && (nr.source = Sr), nr
        }
        toJSON() {
          let rr = {};
          for (let Wr of ["hasBOM", "css", "file", "id"]) null != this[Wr] && (rr[Wr] = this[Wr]);
          return this.map && (rr.map = {
            ...this.map
          }, rr.map.consumerCache && (rr.map.consumerCache = void 0)), rr
        }
        get from() {
          return this.file || this.id
        }
      }
      return bm = Er, Er.default = Er, dr && dr.registerInput && dr.registerInput(Er), bm
    }

    function hx() {
      if (em) return tm;
      em = 1;
      let {
        SourceMapConsumer: rr,
        SourceMapGenerator: Wr
      } = zm, {
        dirname: or,
        relative: mr,
        resolve: xr,
        sep: Vr
      } = zm, {
        pathToFileURL: Zr
      } = zm, dr = kx(), Rr = Boolean(rr && Wr), gr = Boolean(or && xr && mr && Vr);
      return tm = class {
        constructor(rr, Wr, or, mr) {
          this.stringify = rr, this.mapOpts = or.map || {}, this.root = Wr, this.opts = or, this.css = mr, this.originalCSS = mr, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let rr;
          rr = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Wr = "\n";
          this.css.includes("\r\n") && (Wr = "\r\n"), this.css += Wr + "/*# sourceMappingURL=" + rr + " */"
        }
        applyPrevMaps() {
          for (let Wr of this.previous()) {
            let mr, xr = this.toUrl(this.path(Wr.file)),
              Vr = Wr.root || or(Wr.file);
            !1 === this.mapOpts.sourcesContent ? (mr = new rr(Wr.text), mr.sourcesContent && (mr.sourcesContent = null)) : mr = Wr.consumer(), this.map.applySourceMap(mr, xr, this.toUrl(this.path(Vr)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let rr;
              for (let Wr = this.root.nodes.length - 1; Wr >= 0; Wr--) rr = this.root.nodes[Wr], "comment" === rr.type && 0 === rr.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Wr)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), gr && Rr && this.isMap()) return this.generateMap();
          {
            let rr = "";
            return this.stringify(this.root, (Wr => {
              rr += Wr
            })), [rr]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let rr = this.previous()[0].consumer();
            rr.file = this.outputFile(), this.map = Wr.fromSourceMap(rr, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Wr({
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
          this.css = "", this.map = new Wr({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let rr, or, mr = 1,
            xr = 1,
            Vr = "<no source>",
            Zr = {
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
          this.stringify(this.root, ((Wr, dr, Rr) => {
            if (this.css += Wr, dr && "end" !== Rr && (Zr.generated.line = mr, Zr.generated.column = xr - 1, dr.source && dr.source.start ? (Zr.source = this.sourcePath(dr), Zr.original.line = dr.source.start.line, Zr.original.column = dr.source.start.column - 1, this.map.addMapping(Zr)) : (Zr.source = Vr, Zr.original.line = 1, Zr.original.column = 0, this.map.addMapping(Zr))), rr = Wr.match(/\n/g), rr ? (mr += rr.length, or = Wr.lastIndexOf("\n"), xr = Wr.length - or) : xr += Wr.length, dr && "start" !== Rr) {
              let rr = dr.parent || {
                raws: {}
              };
              ("decl" === dr.type || "atrule" === dr.type && !dr.nodes) && dr === rr.last && !rr.raws.semicolon || (dr.source && dr.source.end ? (Zr.source = this.sourcePath(dr), Zr.original.line = dr.source.end.line, Zr.original.column = dr.source.end.column - 1, Zr.generated.line = mr, Zr.generated.column = xr - 2, this.map.addMapping(Zr)) : (Zr.source = Vr, Zr.original.line = 1, Zr.original.column = 0, Zr.generated.line = mr, Zr.generated.column = xr - 1, this.map.addMapping(Zr)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((rr => rr.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let rr = this.mapOpts.annotation;
          return ("undefined" === typeof rr || !0 === rr) && (!this.previous().length || this.previous().some((rr => rr.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((rr => rr.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(rr) {
          if (this.mapOpts.absolute) return rr;
          if (60 === rr.charCodeAt(0)) return rr;
          if (/^\w+:\/\//.test(rr)) return rr;
          let Wr = this.memoizedPaths.get(rr);
          if (Wr) return Wr;
          let Vr = this.opts.to ? or(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Vr = or(xr(Vr, this.mapOpts.annotation)));
          let Zr = mr(Vr, rr);
          return this.memoizedPaths.set(rr, Zr), Zr
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((rr => {
              if (rr.source && rr.source.input.map) {
                let Wr = rr.source.input.map;
                this.previousMaps.includes(Wr) || this.previousMaps.push(Wr)
              }
            }));
            else {
              let rr = new dr(this.originalCSS, this.opts);
              rr.map && this.previousMaps.push(rr.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let rr = {};
          if (this.root) this.root.walk((Wr => {
            if (Wr.source) {
              let or = Wr.source.input.from;
              if (or && !rr[or]) {
                rr[or] = !0;
                let mr = this.usesFileUrls ? this.toFileUrl(or) : this.toUrl(this.path(or));
                this.map.setSourceContent(mr, Wr.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let rr = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(rr, this.css)
          }
        }
        sourcePath(rr) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(rr.source.input.from) : this.toUrl(this.path(rr.source.input.from))
        }
        toBase64(rr) {
          return Buffer ? Buffer.from(rr).toString("base64") : window.btoa(unescape(encodeURIComponent(rr)))
        }
        toFileUrl(rr) {
          let Wr = this.memoizedFileURLs.get(rr);
          if (Wr) return Wr;
          if (Zr) {
            let Wr = Zr(rr).toString();
            return this.memoizedFileURLs.set(rr, Wr), Wr
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(rr) {
          let Wr = this.memoizedURLs.get(rr);
          if (Wr) return Wr;
          "\\" === Vr && (rr = rr.replace(/\\/g, "/"));
          let or = encodeURI(rr).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(rr, or), or
        }
      }
    }

    function cx() {
      if (Mm) return Im;
      Mm = 1;
      let rr = Ax();
      class Wr extends rr {
        constructor(rr) {
          super(rr), this.type = "comment"
        }
      }
      return Im = Wr, Wr.default = Wr, Im
    }

    function bx() {
      if (qm) return Jm;
      qm = 1;
      let rr, Wr, or, mr, {
          isClean: xr,
          my: Vr
        } = Fx(),
        Zr = fx(),
        dr = cx(),
        Rr = Ax();

      function gr(rr) {
        return rr.map((rr => (rr.nodes && (rr.nodes = gr(rr.nodes)), delete rr.source, rr)))
      }

      function Xr(rr) {
        if (rr[xr] = !1, rr.proxyOf.nodes)
          for (let Wr of rr.proxyOf.nodes) Xr(Wr)
      }
      class nr extends Rr {
        append() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          for (let mr of Wr) {
            let rr = this.normalize(mr, this.last);
            for (let Wr of rr) this.proxyOf.nodes.push(Wr)
          }
          return this.markDirty(), this
        }
        cleanRaws(rr) {
          if (super.cleanRaws(rr), this.nodes)
            for (let Wr of this.nodes) Wr.cleanRaws(rr)
        }
        each(rr) {
          if (!this.proxyOf.nodes) return;
          let Wr, or, mr = this.getIterator();
          for (; this.indexes[mr] < this.proxyOf.nodes.length && (Wr = this.indexes[mr], or = rr(this.proxyOf.nodes[Wr], Wr), !1 !== or);) this.indexes[mr] += 1;
          return delete this.indexes[mr], or
        }
        every(rr) {
          return this.nodes.every(rr)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let rr = this.lastEach;
          return this.indexes[rr] = 0, rr
        }
        getProxyProcessor() {
          return {
            get: (rr, Wr) => "proxyOf" === Wr ? rr : rr[Wr] ? "each" === Wr || "string" === typeof Wr && Wr.startsWith("walk") ? function() {
              for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
              return rr[Wr](...mr.map((rr => "function" === typeof rr ? (Wr, or) => rr(Wr.toProxy(), or) : rr)))
            } : "every" === Wr || "some" === Wr ? or => rr[Wr]((function(rr) {
              for (var Wr = arguments.length, mr = new Array(Wr > 1 ? Wr - 1 : 0), xr = 1; xr < Wr; xr++) mr[xr - 1] = arguments[xr];
              return or(rr.toProxy(), ...mr)
            })) : "root" === Wr ? () => rr.root().toProxy() : "nodes" === Wr ? rr.nodes.map((rr => rr.toProxy())) : "first" === Wr || "last" === Wr ? rr[Wr].toProxy() : rr[Wr] : rr[Wr],
            set: (rr, Wr, or) => (rr[Wr] === or || (rr[Wr] = or, "name" !== Wr && "params" !== Wr && "selector" !== Wr || rr.markDirty()), !0)
          }
        }
        index(rr) {
          return "number" === typeof rr ? rr : (rr.proxyOf && (rr = rr.proxyOf), this.proxyOf.nodes.indexOf(rr))
        }
        insertAfter(rr, Wr) {
          let or, mr = this.index(rr),
            xr = this.normalize(Wr, this.proxyOf.nodes[mr]).reverse();
          mr = this.index(rr);
          for (let Vr of xr) this.proxyOf.nodes.splice(mr + 1, 0, Vr);
          for (let Vr in this.indexes) or = this.indexes[Vr], mr < or && (this.indexes[Vr] = or + xr.length);
          return this.markDirty(), this
        }
        insertBefore(rr, Wr) {
          let or, mr = this.index(rr),
            xr = 0 === mr && "prepend",
            Vr = this.normalize(Wr, this.proxyOf.nodes[mr], xr).reverse();
          mr = this.index(rr);
          for (let Zr of Vr) this.proxyOf.nodes.splice(mr, 0, Zr);
          for (let Zr in this.indexes) or = this.indexes[Zr], mr <= or && (this.indexes[Zr] = or + Vr.length);
          return this.markDirty(), this
        }
        normalize(mr, Rr) {
          if ("string" === typeof mr) mr = gr(rr(mr).nodes);
          else if ("undefined" === typeof mr) mr = [];
          else if (Array.isArray(mr)) {
            mr = mr.slice(0);
            for (let rr of mr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if ("root" === mr.type && "document" !== this.type) {
            mr = mr.nodes.slice(0);
            for (let rr of mr) rr.parent && rr.parent.removeChild(rr, "ignore")
          } else if (mr.type) mr = [mr];
          else if (mr.prop) {
            if ("undefined" === typeof mr.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof mr.value && (mr.value = String(mr.value)), mr = [new Zr(mr)]
          } else if (mr.selector) mr = [new Wr(mr)];
          else if (mr.name) mr = [new or(mr)];
          else {
            if (!mr.text) throw new Error("Unknown node type in node creation");
            mr = [new dr(mr)]
          }
          return mr.map((rr => (rr[Vr] || nr.rebuild(rr), (rr = rr.proxyOf).parent && rr.parent.removeChild(rr), rr[xr] && Xr(rr), "undefined" === typeof rr.raws.before && Rr && "undefined" !== typeof Rr.raws.before && (rr.raws.before = Rr.raws.before.replace(/\S/g, "")), rr.parent = this.proxyOf, rr)))
        }
        prepend() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          Wr = Wr.reverse();
          for (let mr of Wr) {
            let rr = this.normalize(mr, this.first, "prepend").reverse();
            for (let Wr of rr) this.proxyOf.nodes.unshift(Wr);
            for (let Wr in this.indexes) this.indexes[Wr] = this.indexes[Wr] + rr.length
          }
          return this.markDirty(), this
        }
        push(rr) {
          return rr.parent = this, this.proxyOf.nodes.push(rr), this
        }
        removeAll() {
          for (let rr of this.proxyOf.nodes) rr.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(rr) {
          let Wr;
          rr = this.index(rr), this.proxyOf.nodes[rr].parent = void 0, this.proxyOf.nodes.splice(rr, 1);
          for (let or in this.indexes) Wr = this.indexes[or], Wr >= rr && (this.indexes[or] = Wr - 1);
          return this.markDirty(), this
        }
        replaceValues(rr, Wr, or) {
          return or || (or = Wr, Wr = {}), this.walkDecls((mr => {
            Wr.props && !Wr.props.includes(mr.prop) || Wr.fast && !mr.value.includes(Wr.fast) || (mr.value = mr.value.replace(rr, or))
          })), this.markDirty(), this
        }
        some(rr) {
          return this.nodes.some(rr)
        }
        walk(rr) {
          return this.each(((Wr, or) => {
            let mr;
            try {
              mr = rr(Wr, or)
            } catch (xr) {
              throw Wr.addToError(xr)
            }
            return !1 !== mr && Wr.walk && (mr = Wr.walk(rr)), mr
          }))
        }
        walkAtRules(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("atrule" === or.type && rr.test(or.name)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("atrule" === or.type && or.name === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("atrule" === rr.type) return Wr(rr, or)
          })))
        }
        walkComments(rr) {
          return this.walk(((Wr, or) => {
            if ("comment" === Wr.type) return rr(Wr, or)
          }))
        }
        walkDecls(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("decl" === or.type && rr.test(or.prop)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("decl" === or.type && or.prop === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("decl" === rr.type) return Wr(rr, or)
          })))
        }
        walkRules(rr, Wr) {
          return Wr ? rr instanceof RegExp ? this.walk(((or, mr) => {
            if ("rule" === or.type && rr.test(or.selector)) return Wr(or, mr)
          })) : this.walk(((or, mr) => {
            if ("rule" === or.type && or.selector === rr) return Wr(or, mr)
          })) : (Wr = rr, this.walk(((rr, or) => {
            if ("rule" === rr.type) return Wr(rr, or)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return nr.registerParse = Wr => {
        rr = Wr
      }, nr.registerRule = rr => {
        Wr = rr
      }, nr.registerAtRule = rr => {
        or = rr
      }, nr.registerRoot = rr => {
        mr = rr
      }, Jm = nr, nr.default = nr, nr.rebuild = rr => {
        "atrule" === rr.type ? Object.setPrototypeOf(rr, or.prototype) : "rule" === rr.type ? Object.setPrototypeOf(rr, Wr.prototype) : "decl" === rr.type ? Object.setPrototypeOf(rr, Zr.prototype) : "comment" === rr.type ? Object.setPrototypeOf(rr, dr.prototype) : "root" === rr.type && Object.setPrototypeOf(rr, mr.prototype), rr[Vr] = !0, rr.nodes && rr.nodes.forEach((rr => {
          nr.rebuild(rr)
        }))
      }, Jm
    }

    function Gx() {
      if (um) return Hm;
      um = 1;
      let rr, Wr, or = bx();
      class mr extends or {
        constructor(rr) {
          super({
            type: "document",
            ...rr
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Wr, this, or).stringify()
        }
      }
      return mr.registerLazyResult = Wr => {
        rr = Wr
      }, mr.registerProcessor = rr => {
        Wr = rr
      }, Hm = mr, mr.default = mr, Hm
    }

    function tx() {
      if (Ym) return Tm;
      Ym = 1;
      let rr = {};
      return Tm = function(Wr) {
        rr[Wr] || (rr[Wr] = !0, "undefined" !== typeof console && console.warn && console.warn(Wr))
      }
    }

    function ex() {
      if (ym) return sm;
      ym = 1;
      class rr {
        constructor(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = rr, Wr.node && Wr.node.source) {
            let rr = Wr.node.rangeBy(Wr);
            this.line = rr.start.line, this.column = rr.start.column, this.endLine = rr.end.line, this.endColumn = rr.end.column
          }
          for (let or in Wr) this[or] = Wr[or]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return sm = rr, rr.default = rr, sm
    }

    function Ix() {
      if (Pm) return im;
      Pm = 1;
      let rr = ex();
      class Wr {
        constructor(rr, Wr, or) {
          this.processor = rr, this.messages = [], this.root = Wr, this.opts = or, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Wr) {
          let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          or.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (or.plugin = this.lastPlugin.postcssPlugin);
          let mr = new rr(Wr, or);
          return this.messages.push(mr), mr
        }
        warnings() {
          return this.messages.filter((rr => "warning" === rr.type))
        }
        get content() {
          return this.css
        }
      }
      return im = Wr, Wr.default = Wr, im
    }

    function vx() {
      if (ox) return Wx;
      ox = 1;
      let rr = bx();
      class Wr extends rr {
        constructor(rr) {
          super(rr), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return Wx = Wr, Wr.default = Wr, rr.registerAtRule(Wr), Wx
    }

    function Mx() {
      if (xx) return mx;
      xx = 1;
      let rr, Wr, or = bx();
      class mr extends or {
        constructor(rr) {
          super(rr), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(rr, Wr, or) {
          let mr = super.normalize(rr);
          if (Wr)
            if ("prepend" === or) this.nodes.length > 1 ? Wr.raws.before = this.nodes[1].raws.before : delete Wr.raws.before;
            else if (this.first !== Wr)
            for (let xr of mr) xr.raws.before = Wr.raws.before;
          return mr
        }
        removeChild(rr, Wr) {
          let or = this.index(rr);
          return !Wr && 0 === or && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[or].raws.before), super.removeChild(rr)
        }
        toResult() {
          let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new rr(new Wr, this, or).stringify()
        }
      }
      return mr.registerLazyResult = Wr => {
        rr = Wr
      }, mr.registerProcessor = rr => {
        Wr = rr
      }, mx = mr, mr.default = mr, or.registerRoot(mr), mx
    }

    function Jx() {
      if (Zx) return Vx;
      Zx = 1;
      let rr = {
        comma: Wr => rr.split(Wr, [","], !0),
        space: Wr => rr.split(Wr, [" ", "\n", "\t"]),
        split(rr, Wr, or) {
          let mr = [],
            xr = "",
            Vr = !1,
            Zr = 0,
            dr = !1,
            Rr = "",
            gr = !1;
          for (let Xr of rr) gr ? gr = !1 : "\\" === Xr ? gr = !0 : dr ? Xr === Rr && (dr = !1) : '"' === Xr || "'" === Xr ? (dr = !0, Rr = Xr) : "(" === Xr ? Zr += 1 : ")" === Xr ? Zr > 0 && (Zr -= 1) : 0 === Zr && Wr.includes(Xr) && (Vr = !0), Vr ? ("" !== xr && mr.push(xr.trim()), xr = "", Vr = !1) : xr += Xr;
          return (or || "" !== xr) && mr.push(xr.trim()), mr
        }
      };
      return Vx = rr, rr.default = rr, Vx
    }

    function qx() {
      if (Rx) return dx;
      Rx = 1;
      let rr = bx(),
        Wr = Jx();
      class or extends rr {
        constructor(rr) {
          super(rr), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Wr.comma(this.selector)
        }
        set selectors(rr) {
          let Wr = this.selector ? this.selector.match(/,\s*/) : null,
            or = Wr ? Wr[0] : "," + this.raw("between", "beforeOpen");
          this.selector = rr.join(or)
        }
      }
      return dx = or, or.default = or, rr.registerRule(or), dx
    }

    function Hx() {
      if (Xx) return gx;
      Xx = 1;
      let rr = fx(),
        Wr = function() {
          if (rx) return jm;
          rx = 1;
          const rr = "'".charCodeAt(0),
            Wr = '"'.charCodeAt(0),
            or = "\\".charCodeAt(0),
            mr = "/".charCodeAt(0),
            xr = "\n".charCodeAt(0),
            Vr = " ".charCodeAt(0),
            Zr = "\f".charCodeAt(0),
            dr = "\t".charCodeAt(0),
            Rr = "\r".charCodeAt(0),
            gr = "[".charCodeAt(0),
            Xr = "]".charCodeAt(0),
            nr = "(".charCodeAt(0),
            Sr = ")".charCodeAt(0),
            Er = "{".charCodeAt(0),
            Br = "}".charCodeAt(0),
            Nr = ";".charCodeAt(0),
            Ur = "*".charCodeAt(0),
            zr = ":".charCodeAt(0),
            Dr = "@".charCodeAt(0),
            pr = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Kr = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Lr = /.[\r\n"'(/\\]/,
            lr = /[\da-f]/i;
          return jm = function(Qr) {
            let Fr, ar, Cr, Ar, fr, wr, Or, kr, hr, cr, br = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Gr = Qr.css.valueOf(),
              tr = br.ignoreErrors,
              er = Gr.length,
              Ir = 0,
              vr = [],
              Mr = [];

            function Jr(rr) {
              throw Qr.error("Unclosed " + rr, Ir)
            }
            return {
              back: function(rr) {
                Mr.push(rr)
              },
              endOfFile: function() {
                return 0 === Mr.length && Ir >= er
              },
              nextToken: function(Qr) {
                if (Mr.length) return Mr.pop();
                if (Ir >= er) return;
                let br = !!Qr && Qr.ignoreUnclosed;
                switch (Fr = Gr.charCodeAt(Ir), Fr) {
                  case xr:
                  case Vr:
                  case dr:
                  case Rr:
                  case Zr:
                    ar = Ir;
                    do {
                      ar += 1, Fr = Gr.charCodeAt(ar)
                    } while (Fr === Vr || Fr === xr || Fr === dr || Fr === Rr || Fr === Zr);
                    cr = ["space", Gr.slice(Ir, ar)], Ir = ar - 1;
                    break;
                  case gr:
                  case Xr:
                  case Er:
                  case Br:
                  case zr:
                  case Nr:
                  case Sr: {
                    let rr = String.fromCharCode(Fr);
                    cr = [rr, rr, Ir];
                    break
                  }
                  case nr:
                    if (kr = vr.length ? vr.pop()[1] : "", hr = Gr.charCodeAt(Ir + 1), "url" === kr && hr !== rr && hr !== Wr && hr !== Vr && hr !== xr && hr !== dr && hr !== Zr && hr !== Rr) {
                      ar = Ir;
                      do {
                        if (wr = !1, ar = Gr.indexOf(")", ar + 1), -1 === ar) {
                          if (tr || br) {
                            ar = Ir;
                            break
                          }
                          Jr("bracket")
                        }
                        for (Or = ar; Gr.charCodeAt(Or - 1) === or;) Or -= 1, wr = !wr
                      } while (wr);
                      cr = ["brackets", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar
                    } else ar = Gr.indexOf(")", Ir + 1), Ar = Gr.slice(Ir, ar + 1), -1 === ar || Lr.test(Ar) ? cr = ["(", "(", Ir] : (cr = ["brackets", Ar, Ir, ar], Ir = ar);
                    break;
                  case rr:
                  case Wr:
                    Cr = Fr === rr ? "'" : '"', ar = Ir;
                    do {
                      if (wr = !1, ar = Gr.indexOf(Cr, ar + 1), -1 === ar) {
                        if (tr || br) {
                          ar = Ir + 1;
                          break
                        }
                        Jr("string")
                      }
                      for (Or = ar; Gr.charCodeAt(Or - 1) === or;) Or -= 1, wr = !wr
                    } while (wr);
                    cr = ["string", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  case Dr:
                    pr.lastIndex = Ir + 1, pr.test(Gr), ar = 0 === pr.lastIndex ? Gr.length - 1 : pr.lastIndex - 2, cr = ["at-word", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  case or:
                    for (ar = Ir, fr = !0; Gr.charCodeAt(ar + 1) === or;) ar += 1, fr = !fr;
                    if (Fr = Gr.charCodeAt(ar + 1), fr && Fr !== mr && Fr !== Vr && Fr !== xr && Fr !== dr && Fr !== Rr && Fr !== Zr && (ar += 1, lr.test(Gr.charAt(ar)))) {
                      for (; lr.test(Gr.charAt(ar + 1));) ar += 1;
                      Gr.charCodeAt(ar + 1) === Vr && (ar += 1)
                    }
                    cr = ["word", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar;
                    break;
                  default:
                    Fr === mr && Gr.charCodeAt(Ir + 1) === Ur ? (ar = Gr.indexOf("*/", Ir + 2) + 1, 0 === ar && (tr || br ? ar = Gr.length : Jr("comment")), cr = ["comment", Gr.slice(Ir, ar + 1), Ir, ar], Ir = ar) : (Kr.lastIndex = Ir + 1, Kr.test(Gr), ar = 0 === Kr.lastIndex ? Gr.length - 1 : Kr.lastIndex - 2, cr = ["word", Gr.slice(Ir, ar + 1), Ir, ar], vr.push(cr), Ir = ar)
                }
                return Ir++, cr
              },
              position: function() {
                return Ir
              }
            }
          }, jm
        }(),
        or = cx(),
        mr = vx(),
        xr = Mx(),
        Vr = qx();
      const Zr = {
        empty: !0,
        space: !0
      };
      return gx = class {
        constructor(rr) {
          this.input = rr, this.root = new xr, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: rr,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(rr) {
          let Wr, or, xr, Vr = new mr;
          Vr.name = rr[1].slice(1), "" === Vr.name && this.unnamedAtrule(Vr, rr), this.init(Vr, rr[2]);
          let Zr = !1,
            dr = !1,
            Rr = [],
            gr = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Wr = (rr = this.tokenizer.nextToken())[0], "(" === Wr || "[" === Wr ? gr.push("(" === Wr ? ")" : "]") : "{" === Wr && gr.length > 0 ? gr.push("}") : Wr === gr[gr.length - 1] && gr.pop(), 0 === gr.length) {
              if (";" === Wr) {
                Vr.source.end = this.GK(rr[2]), Vr.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Wr) {
                dr = !0;
                break
              }
              if ("}" === Wr) {
                if (Rr.length > 0) {
                  for (xr = Rr.length - 1, or = Rr[xr]; or && "space" === or[0];) or = Rr[--xr];
                  or && (Vr.source.end = this.GK(or[3] || or[2]), Vr.source.end.offset++)
                }
                this.end(rr);
                break
              }
              Rr.push(rr)
            } else Rr.push(rr);
            if (this.tokenizer.endOfFile()) {
              Zr = !0;
              break
            }
          }
          Vr.raws.between = this.spacesAndCommentsFromEnd(Rr), Rr.length ? (Vr.raws.afterName = this.spacesAndCommentsFromStart(Rr), this.raw(Vr, "params", Rr), Zr && (rr = Rr[Rr.length - 1], Vr.source.end = this.GK(rr[3] || rr[2]), Vr.source.end.offset++, this.spaces = Vr.raws.between, Vr.raws.between = "")) : (Vr.raws.afterName = "", Vr.params = ""), dr && (Vr.nodes = [], this.current = Vr)
        }
        checkMissedSemicolon(rr) {
          let Wr = this.colon(rr);
          if (!1 === Wr) return;
          let or, mr = 0;
          for (let xr = Wr - 1; xr >= 0 && (or = rr[xr], "space" === or[0] || (mr += 1, 2 !== mr)); xr--);
          throw this.input.error("Missed semicolon", "word" === or[0] ? or[3] + 1 : or[2])
        }
        colon(rr) {
          let Wr, or, mr, xr = 0;
          for (let [Vr, Zr] of rr.entries()) {
            if (Wr = Zr, or = Wr[0], "(" === or && (xr += 1), ")" === or && (xr -= 1), 0 === xr && ":" === or) {
              if (mr) {
                if ("word" === mr[0] && "progid" === mr[1]) continue;
                return Vr
              }
              this.doubleColon(Wr)
            }
            mr = Wr
          }
          return !1
        }
        comment(rr) {
          let Wr = new or;
          this.init(Wr, rr[2]), Wr.source.end = this.GK(rr[3] || rr[2]), Wr.source.end.offset++;
          let mr = rr[1].slice(2, -2);
          if (/^\s*$/.test(mr)) Wr.text = "", Wr.raws.left = mr, Wr.raws.right = "";
          else {
            let rr = mr.match(/^(\s*)([^]*\S)(\s*)$/);
            Wr.text = rr[2], Wr.raws.left = rr[1], Wr.raws.right = rr[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Wr(this.input)
        }
        decl(Wr, or) {
          let mr = new rr;
          this.init(mr, Wr[0][2]);
          let xr, Vr = Wr[Wr.length - 1];
          for (";" === Vr[0] && (this.semicolon = !0, Wr.pop()), mr.source.end = this.GK(Vr[3] || Vr[2] || function(rr) {
              for (let Wr = rr.length - 1; Wr >= 0; Wr--) {
                let or = rr[Wr],
                  mr = or[3] || or[2];
                if (mr) return mr
              }
            }(Wr)), mr.source.end.offset++;
            "word" !== Wr[0][0];) 1 === Wr.length && this.unknownWord(Wr), mr.raws.before += Wr.shift()[1];
          for (mr.source.start = this.GK(Wr[0][2]), mr.prop = ""; Wr.length;) {
            let rr = Wr[0][0];
            if (":" === rr || "space" === rr || "comment" === rr) break;
            mr.prop += Wr.shift()[1]
          }
          for (mr.raws.between = ""; Wr.length;) {
            if (xr = Wr.shift(), ":" === xr[0]) {
              mr.raws.between += xr[1];
              break
            }
            "word" === xr[0] && /\w/.test(xr[1]) && this.unknownWord([xr]), mr.raws.between += xr[1]
          }
          "_" !== mr.prop[0] && "*" !== mr.prop[0] || (mr.raws.before += mr.prop[0], mr.prop = mr.prop.slice(1));
          let Zr, dr = [];
          for (; Wr.length && (Zr = Wr[0][0], "space" === Zr || "comment" === Zr);) dr.push(Wr.shift());
          this.precheckMissedSemicolon(Wr);
          for (let rr = Wr.length - 1; rr >= 0; rr--) {
            if (xr = Wr[rr], "!important" === xr[1].toLowerCase()) {
              mr.important = !0;
              let or = this.stringFrom(Wr, rr);
              or = this.spacesFromEnd(Wr) + or, " !important" !== or && (mr.raws.important = or);
              break
            }
            if ("important" === xr[1].toLowerCase()) {
              let or = Wr.slice(0),
                xr = "";
              for (let Wr = rr; Wr > 0; Wr--) {
                let rr = or[Wr][0];
                if (0 === xr.trim().indexOf("!") && "space" !== rr) break;
                xr = or.pop()[1] + xr
              }
              0 === xr.trim().indexOf("!") && (mr.important = !0, mr.raws.important = xr, Wr = or)
            }
            if ("space" !== xr[0] && "comment" !== xr[0]) break
          }
          Wr.some((rr => "space" !== rr[0] && "comment" !== rr[0])) && (mr.raws.between += dr.map((rr => rr[1])).join(""), dr = []), this.raw(mr, "value", dr.concat(Wr), or), mr.value.includes(":") && !or && this.checkMissedSemicolon(Wr)
        }
        doubleColon(rr) {
          throw this.input.error("Double colon", {
            offset: rr[2]
          }, {
            offset: rr[2] + rr[1].length
          })
        }
        emptyRule(rr) {
          let Wr = new Vr;
          this.init(Wr, rr[2]), Wr.selector = "", Wr.raws.between = "", this.current = Wr
        }
        end(rr) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.GK(rr[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(rr)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.GK(this.tokenizer.position())
        }
        freeSemicolon(rr) {
          if (this.spaces += rr[1], this.current.nodes) {
            let rr = this.current.nodes[this.current.nodes.length - 1];
            rr && "rule" === rr.type && !rr.raws.ownSemicolon && (rr.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        GK(rr) {
          let Wr = this.input.fromOffset(rr);
          return {
            column: Wr.col,
            line: Wr.line,
            offset: rr
          }
        }
        init(rr, Wr) {
          this.current.push(rr), rr.source = {
            input: this.input,
            start: this.GK(Wr)
          }, rr.raws.before = this.spaces, this.spaces = "", "comment" !== rr.type && (this.semicolon = !1)
        }
        other(rr) {
          let Wr = !1,
            or = null,
            mr = !1,
            xr = null,
            Vr = [],
            Zr = rr[1].startsWith("--"),
            dr = [],
            Rr = rr;
          for (; Rr;) {
            if (or = Rr[0], dr.push(Rr), "(" === or || "[" === or) xr || (xr = Rr), Vr.push("(" === or ? ")" : "]");
            else if (Zr && mr && "{" === or) xr || (xr = Rr), Vr.push("}");
            else if (0 === Vr.length) {
              if (";" === or) {
                if (mr) return void this.decl(dr, Zr);
                break
              }
              if ("{" === or) return void this.rule(dr);
              if ("}" === or) {
                this.tokenizer.back(dr.pop()), Wr = !0;
                break
              }
              ":" === or && (mr = !0)
            } else or === Vr[Vr.length - 1] && (Vr.pop(), 0 === Vr.length && (xr = null));
            Rr = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Wr = !0), Vr.length > 0 && this.unclosedBracket(xr), Wr && mr) {
            if (!Zr)
              for (; dr.length && (Rr = dr[dr.length - 1][0], "space" === Rr || "comment" === Rr);) this.tokenizer.back(dr.pop());
            this.decl(dr, Zr)
          } else this.unknownWord(dr)
        }
        parse() {
          let rr;
          for (; !this.tokenizer.endOfFile();) switch (rr = this.tokenizer.nextToken(), rr[0]) {
            case "space":
              this.spaces += rr[1];
              break;
            case ";":
              this.freeSemicolon(rr);
              break;
            case "}":
              this.end(rr);
              break;
            case "comment":
              this.comment(rr);
              break;
            case "at-word":
              this.atrule(rr);
              break;
            case "{":
              this.emptyRule(rr);
              break;
            default:
              this.other(rr)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(rr, Wr, or, mr) {
          let xr, Vr, dr, Rr, gr = or.length,
            Xr = "",
            nr = !0;
          for (let Sr = 0; Sr < gr; Sr += 1) xr = or[Sr], Vr = xr[0], "space" !== Vr || Sr !== gr - 1 || mr ? "comment" === Vr ? (Rr = or[Sr - 1] ? or[Sr - 1][0] : "empty", dr = or[Sr + 1] ? or[Sr + 1][0] : "empty", Zr[Rr] || Zr[dr] || "," === Xr.slice(-1) ? nr = !1 : Xr += xr[1]) : Xr += xr[1] : nr = !1;
          if (!nr) {
            let mr = or.reduce(((rr, Wr) => rr + Wr[1]), "");
            rr.raws[Wr] = {
              raw: mr,
              value: Xr
            }
          }
          rr[Wr] = Xr
        }
        rule(rr) {
          rr.pop();
          let Wr = new Vr;
          this.init(Wr, rr[0][2]), Wr.raws.between = this.spacesAndCommentsFromEnd(rr), this.raw(Wr, "selector", rr), this.current = Wr
        }
        spacesAndCommentsFromEnd(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[rr.length - 1][0], "space" === Wr || "comment" === Wr);) or = rr.pop()[1] + or;
          return or
        }
        spacesAndCommentsFromStart(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[0][0], "space" === Wr || "comment" === Wr);) or += rr.shift()[1];
          return or
        }
        spacesFromEnd(rr) {
          let Wr, or = "";
          for (; rr.length && (Wr = rr[rr.length - 1][0], "space" === Wr);) or = rr.pop()[1] + or;
          return or
        }
        stringFrom(rr, Wr) {
          let or = "";
          for (let mr = Wr; mr < rr.length; mr++) or += rr[mr][1];
          return rr.splice(Wr, rr.length - Wr), or
        }
        unclosedBlock() {
          let rr = this.current.source.start;
          throw this.input.error("Unclosed block", rr.line, rr.column)
        }
        unclosedBracket(rr) {
          throw this.input.error("Unclosed bracket", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unexpectedClose(rr) {
          throw this.input.error("Unexpected }", {
            offset: rr[2]
          }, {
            offset: rr[2] + 1
          })
        }
        unknownWord(rr) {
          throw this.input.error("Unknown word", {
            offset: rr[0][2]
          }, {
            offset: rr[0][2] + rr[0][1].length
          })
        }
        unnamedAtrule(rr, Wr) {
          throw this.input.error("At-rule without name", {
            offset: Wr[2]
          }, {
            offset: Wr[2] + Wr[1].length
          })
        }
      }
    }

    function ux() {
      if (Sx) return nx;
      Sx = 1;
      let rr = bx(),
        Wr = Hx(),
        or = kx();

      function mr(rr, mr) {
        let xr = new or(rr, mr),
          Vr = new Wr(xr);
        try {
          Vr.parse()
        } catch (Zr) {
          throw Zr
        }
        return Vr.root
      }
      return nx = mr, mr.default = mr, rr.registerParse(mr), nx
    }

    function Tx() {
      if (Bx) return Ex;
      Bx = 1;
      let {
        isClean: rr,
        my: Wr
      } = Fx(), or = hx(), mr = Cx(), xr = bx(), Vr = Gx(), Zr = (tx(), Ix()), dr = ux(), Rr = Mx();
      const gr = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Xr = {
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
        nr = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function Sr(rr) {
        return "object" === typeof rr && "function" === typeof rr.then
      }

      function Er(rr) {
        let Wr = !1,
          or = gr[rr.type];
        return "decl" === rr.type ? Wr = rr.prop.toLowerCase() : "atrule" === rr.type && (Wr = rr.name.toLowerCase()), Wr && rr.append ? [or, or + "-" + Wr, 0, or + "Exit", or + "Exit-" + Wr] : Wr ? [or, or + "-" + Wr, or + "Exit", or + "Exit-" + Wr] : rr.append ? [or, 0, or + "Exit"] : [or, or + "Exit"]
      }

      function Br(rr) {
        let Wr;
        return Wr = "document" === rr.type ? ["Document", 0, "DocumentExit"] : "root" === rr.type ? ["Root", 0, "RootExit"] : Er(rr), {
          eventIndex: 0,
          events: Wr,
          iterator: 0,
          node: rr,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Nr(Wr) {
        return Wr[rr] = !1, Wr.nodes && Wr.nodes.forEach((rr => Nr(rr))), Wr
      }
      let Ur = {};
      class zr {
        constructor(rr, or, mr) {
          let Vr;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof or || null === or || "root" !== or.type && "document" !== or.type)
            if (or instanceof zr || or instanceof Zr) Vr = Nr(or.root), or.map && ("undefined" === typeof mr.map && (mr.map = {}), mr.map.inline || (mr.map.inline = !1), mr.map.prev = or.map);
            else {
              let rr = dr;
              mr.syntax && (rr = mr.syntax.parse), mr.parser && (rr = mr.parser), rr.parse && (rr = rr.parse);
              try {
                Vr = rr(or, mr)
              } catch (Rr) {
                this.processed = !0, this.error = Rr
              }
              Vr && !Vr[Wr] && xr.rebuild(Vr)
            }
          else Vr = Nr(or);
          this.result = new Zr(rr, Vr, mr), this.helpers = {
            ...Ur,
            postcss: Ur,
            result: this.result
          }, this.plugins = this.processor.plugins.map((rr => "object" === typeof rr && rr.prepare ? {
            ...rr,
            ...rr.prepare(this.result)
          } : rr))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (rr) {
          return this.async().catch(rr)
        } finally(rr) {
          return this.async().then(rr, rr)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(rr, Wr) {
          let or = this.result.lastPlugin;
          try {
            Wr && Wr.addToError(rr), this.error = rr, "CssSyntaxError" !== rr.name || rr.plugin ? or.postcssVersion : (rr.plugin = or.postcssPlugin, rr.setMessage())
          } catch (mr) {
            console && console.error && console.error(mr)
          }
          return rr
        }
        prepareVisitors() {
          this.listeners = {};
          let rr = (rr, Wr, or) => {
            this.listeners[Wr] || (this.listeners[Wr] = []), this.listeners[Wr].push([rr, or])
          };
          for (let Wr of this.plugins)
            if ("object" === typeof Wr)
              for (let or in Wr) {
                if (!Xr[or] && /^[A-Z]/.test(or)) throw new Error(`Unknown event ${or} in ${Wr.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!nr[or])
                  if ("object" === typeof Wr[or])
                    for (let mr in Wr[or]) rr(Wr, "*" === mr ? or : or + "-" + mr.toLowerCase(), Wr[or][mr]);
                  else "function" === typeof Wr[or] && rr(Wr, or, Wr[or])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let rr = 0; rr < this.plugins.length; rr++) {
            let or = this.plugins[rr],
              mr = this.runOnRoot(or);
            if (Sr(mr)) try {
              await mr
            } catch (Wr) {
              throw this.handleError(Wr)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Wr = this.result.root;
            for (; !Wr[rr];) {
              Wr[rr] = !0;
              let mr = [Br(Wr)];
              for (; mr.length > 0;) {
                let rr = this.visitTick(mr);
                if (Sr(rr)) try {
                  await rr
                } catch (or) {
                  let rr = mr[mr.length - 1].node;
                  throw this.handleError(or, rr)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [rr, mr] of this.listeners.OnceExit) {
                this.result.lastPlugin = rr;
                try {
                  if ("document" === Wr.type) {
                    let rr = Wr.nodes.map((rr => mr(rr, this.helpers)));
                    await Promise.all(rr)
                  } else await mr(Wr, this.helpers)
                } catch (or) {
                  throw this.handleError(or)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(rr) {
          this.result.lastPlugin = rr;
          try {
            if ("object" === typeof rr && rr.Once) {
              if ("document" === this.result.root.type) {
                let Wr = this.result.root.nodes.map((Wr => rr.Once(Wr, this.helpers)));
                return Sr(Wr[0]) ? Promise.all(Wr) : Wr
              }
              return rr.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof rr) return rr(this.result.root, this.result)
          } catch (Wr) {
            throw this.handleError(Wr)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let rr = this.result.opts,
            Wr = mr;
          rr.syntax && (Wr = rr.syntax.stringify), rr.stringifier && (Wr = rr.stringifier), Wr.stringify && (Wr = Wr.stringify);
          let xr = new or(Wr, this.result.root, this.result.opts).generate();
          return this.result.css = xr[0], this.result.map = xr[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let rr of this.plugins) {
            if (Sr(this.runOnRoot(rr))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Wr = this.result.root;
            for (; !Wr[rr];) Wr[rr] = !0, this.walkSync(Wr);
            if (this.listeners.OnceExit)
              if ("document" === Wr.type)
                for (let rr of Wr.nodes) this.visitSync(this.listeners.OnceExit, rr);
              else this.visitSync(this.listeners.OnceExit, Wr)
          }
          return this.result
        }
        then(rr, Wr) {
          return this.async().then(rr, Wr)
        }
        toString() {
          return this.css
        }
        visitSync(rr, Wr) {
          for (let [mr, xr] of rr) {
            let rr;
            this.result.lastPlugin = mr;
            try {
              rr = xr(Wr, this.helpers)
            } catch (or) {
              throw this.handleError(or, Wr.proxyOf)
            }
            if ("root" !== Wr.type && "document" !== Wr.type && !Wr.parent) return !0;
            if (Sr(rr)) throw this.getAsyncError()
          }
        }
        visitTick(Wr) {
          let or = Wr[Wr.length - 1],
            {
              node: mr,
              visitors: xr
            } = or;
          if ("root" !== mr.type && "document" !== mr.type && !mr.parent) return void Wr.pop();
          if (xr.length > 0 && or.visitorIndex < xr.length) {
            let [rr, Wr] = xr[or.visitorIndex];
            or.visitorIndex += 1, or.visitorIndex === xr.length && (or.visitors = [], or.visitorIndex = 0), this.result.lastPlugin = rr;
            try {
              return Wr(mr.toProxy(), this.helpers)
            } catch (Zr) {
              throw this.handleError(Zr, mr)
            }
          }
          if (0 !== or.iterator) {
            let xr, Vr = or.iterator;
            for (; xr = mr.nodes[mr.indexes[Vr]];)
              if (mr.indexes[Vr] += 1, !xr[rr]) return xr[rr] = !0, void Wr.push(Br(xr));
            or.iterator = 0, delete mr.indexes[Vr]
          }
          let Vr = or.events;
          for (; or.eventIndex < Vr.length;) {
            let Wr = Vr[or.eventIndex];
            if (or.eventIndex += 1, 0 === Wr) return void(mr.nodes && mr.nodes.length && (mr[rr] = !0, or.iterator = mr.getIterator()));
            if (this.listeners[Wr]) return void(or.visitors = this.listeners[Wr])
          }
          Wr.pop()
        }
        walkSync(Wr) {
          Wr[rr] = !0;
          let or = Er(Wr);
          for (let mr of or)
            if (0 === mr) Wr.nodes && Wr.each((Wr => {
              Wr[rr] || this.walkSync(Wr)
            }));
            else {
              let rr = this.listeners[mr];
              if (rr && this.visitSync(rr, Wr.toProxy())) return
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
      return zr.registerPostcss = rr => {
        Ur = rr
      }, Ex = zr, zr.default = zr, Rr.registerLazyResult(zr), Vr.registerLazyResult(zr), Ex
    }

    function Yx() {
      if (Dx) return zx;
      Dx = 1;
      let rr = function() {
          if (Ux) return Nx;
          Ux = 1;
          let rr = hx(),
            Wr = Cx(),
            or = (tx(), ux());
          const mr = Ix();
          class xr {
            constructor(or, xr, Vr) {
              let Zr;
              xr = xr.toString(), this.stringified = !1, this._processor = or, this._css = xr, this._opts = Vr, this._map = void 0;
              let dr = Wr;
              this.result = new mr(this._processor, Zr, this._opts), this.result.css = xr;
              let Rr = this;
              Object.defineProperty(this.result, "root", {
                get: () => Rr.root
              });
              let gr = new rr(dr, Zr, this._opts, xr);
              if (gr.isMap()) {
                let [rr, Wr] = gr.generate();
                rr && (this.result.css = rr), Wr && (this.result.map = Wr)
              } else gr.clearAnnotation(), this.result.css = gr.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (rr) {
              return this.async().catch(rr)
            } finally(rr) {
              return this.async().then(rr, rr)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(rr, Wr) {
              return this.async().then(rr, Wr)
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
              let rr, Wr = or;
              try {
                rr = Wr(this._css, this._opts)
              } catch (mr) {
                this.error = mr
              }
              if (this.error) throw this.error;
              return this._root = rr, rr
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return Nx = xr, xr.default = xr, Nx
        }(),
        Wr = Tx(),
        or = Gx(),
        mr = Mx();
      class xr {
        constructor() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(rr)
        }
        normalize(rr) {
          let Wr = [];
          for (let or of rr)
            if (!0 === or.postcss ? or = or() : or.postcss && (or = or.postcss), "object" === typeof or && Array.isArray(or.plugins)) Wr = Wr.concat(or.plugins);
            else if ("object" === typeof or && or.postcssPlugin) Wr.push(or);
          else if ("function" === typeof or) Wr.push(or);
          else {
            if ("object" !== typeof or || !or.parse && !or.stringify) throw new Error(or + " is not a PostCSS plugin")
          }
          return Wr
        }
        process(or) {
          let mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || mr.parser || mr.stringifier || mr.syntax ? new Wr(this, or, mr) : new rr(this, or, mr)
        }
        use(rr) {
          return this.plugins = this.plugins.concat(this.normalize([rr])), this
        }
      }
      return zx = xr, xr.default = xr, mr.registerProcessor(xr), or.registerProcessor(xr), zx
    }
    const sx = Sm(function() {
      if (lx) return Lx;
      lx = 1;
      let rr = Km(),
        Wr = fx(),
        or = Tx(),
        mr = bx(),
        xr = Yx(),
        Vr = Cx(),
        Zr = function() {
          if (Kx) return px;
          Kx = 1;
          let rr = fx(),
            Wr = Ox(),
            or = cx(),
            mr = vx(),
            xr = kx(),
            Vr = Mx(),
            Zr = qx();

          function dr(Rr, gr) {
            if (Array.isArray(Rr)) return Rr.map((rr => dr(rr)));
            let {
              inputs: Xr,
              ...nr
            } = Rr;
            if (Xr) {
              gr = [];
              for (let rr of Xr) {
                let or = {
                  ...rr,
                  __proto__: xr.prototype
                };
                or.map && (or.map = {
                  ...or.map,
                  __proto__: Wr.prototype
                }), gr.push(or)
              }
            }
            if (nr.nodes && (nr.nodes = Rr.nodes.map((rr => dr(rr, gr)))), nr.source) {
              let {
                inputId: rr,
                ...Wr
              } = nr.source;
              nr.source = Wr, null != rr && (nr.source.input = gr[rr])
            }
            if ("root" === nr.type) return new Vr(nr);
            if ("decl" === nr.type) return new rr(nr);
            if ("rule" === nr.type) return new Zr(nr);
            if ("comment" === nr.type) return new or(nr);
            if ("atrule" === nr.type) return new mr(nr);
            throw new Error("Unknown node type: " + Rr.type)
          }
          return px = dr, dr.default = dr, px
        }(),
        dr = Gx(),
        Rr = ex(),
        gr = cx(),
        Xr = vx(),
        nr = Ix(),
        Sr = kx(),
        Er = ux(),
        Br = Jx(),
        Nr = qx(),
        Ur = Mx(),
        zr = Ax();

      function Dr() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        return 1 === Wr.length && Array.isArray(Wr[0]) && (Wr = Wr[0]), new xr(Wr)
      }
      return Dr.plugin = function(rr, Wr) {
        let or, mr = !1;

        function Vr() {
          console && console.warn && !mr && (mr = !0, console.warn(rr + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(rr + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let or = Wr(...arguments);
          return or.postcssPlugin = rr, or.postcssVersion = (new xr).version, or
        }
        return Object.defineProperty(Vr, "postcss", {
          get: () => (or || (or = Vr()), or)
        }), Vr.process = function(rr, Wr, or) {
          return Dr([Vr(or)]).process(rr, Wr)
        }, Vr
      }, Dr.stringify = Vr, Dr.parse = Er, Dr.fromJSON = Zr, Dr.list = Br, Dr.comment = rr => new gr(rr), Dr.atRule = rr => new Xr(rr), Dr.decl = rr => new Wr(rr), Dr.rule = rr => new Nr(rr), Dr.root = rr => new Ur(rr), Dr.document = rr => new dr(rr), Dr.CssSyntaxError = rr, Dr.Declaration = Wr, Dr.zxr = mr, Dr.Processor = xr, Dr.Document = dr, Dr.Comment = gr, Dr.Warning = Rr, Dr.AtRule = Xr, Dr.Result = nr, Dr.Input = Sr, Dr.Rule = Nr, Dr.Root = Ur, Dr.Node = zr, or.registerPostcss(Dr), Lx = Dr, Dr.default = Dr, Lx
    }());
    sx.stringify, sx.fromJSON, sx.plugin, sx.parse, sx.list, sx.document, sx.comment, sx.atRule, sx.rule, sx.decl, sx.root, sx.CssSyntaxError, sx.Declaration, sx.zxr, sx.Processor, sx.Document, sx.Comment, sx.Warning, sx.AtRule, sx.Result, sx.Input, sx.Rule, sx.Root, sx.Node;
    var yx = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(yx || {});

    function ix(rr) {
      const Wr = [];
      for (const or in rr) {
        const mr = rr[or];
        if ("string" !== typeof mr) continue;
        const xr = oV(or);
        Wr.push(`${xr}: ${mr};`)
      }
      return Wr.join(" ")
    }
    const Px = /-([a-z])/g,
      jx = /^--[a-zA-Z0-9-]+$/,
      rV = rr => jx.test(rr) ? rr : rr.replace(Px, ((rr, Wr) => Wr ? Wr.toUpperCase() : "")),
      WV = /\B([A-Z])/g,
      oV = rr => rr.replace(WV, "-$1").toLowerCase();
    class mV {
      constructor() {
        Rm(this, "parentElement", null), Rm(this, "parentNode", null), Rm(this, "ownerDocument"), Rm(this, "firstChild", null), Rm(this, "lastChild", null), Rm(this, "previousSibling", null), Rm(this, "nextSibling", null), Rm(this, "ELEMENT_NODE", 1), Rm(this, "TEXT_NODE", 3), Rm(this, "nodeType"), Rm(this, "nodeName"), Rm(this, "RRNodeType")
      }
      get childNodes() {
        const rr = [];
        let Wr = this.firstChild;
        for (; Wr;) rr.push(Wr), Wr = Wr.nextSibling;
        return rr
      }
      contains(rr) {
        if (!(rr instanceof mV)) return !1;
        if (rr.ownerDocument !== this.ownerDocument) return !1;
        if (rr === this) return !0;
        for (; rr.parentNode;) {
          if (rr.parentNode === this) return !0;
          rr = rr.parentNode
        }
        return !1
      }
      appendChild(rr) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(rr, Wr) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(rr) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class xV extends mV {
      constructor() {
        for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
        super(Wr), Rm(this, "nodeType", 9), Rm(this, "nodeName", "#document"), Rm(this, "compatMode", "CSS1Compat"), Rm(this, "RRNodeType", yx.Document), Rm(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((rr => rr.RRNodeType === yx.Element && "HTML" === rr.tagName)) || null
      }
      get body() {
        var rr;
        return (null == (rr = this.documentElement) ? void 0 : rr.childNodes.find((rr => rr.RRNodeType === yx.Element && "BODY" === rr.tagName))) || null
      }
      get head() {
        var rr;
        return (null == (rr = this.documentElement) ? void 0 : rr.childNodes.find((rr => rr.RRNodeType === yx.Element && "HEAD" === rr.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(rr) {
        const Wr = rr.RRNodeType;
        if ((Wr === yx.Element || Wr === yx.DocumentType) && this.childNodes.some((rr => rr.RRNodeType === Wr))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Wr===yx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const or = EV(this, rr);
        return or.parentElement = null, or
      }
      insertBefore(rr, Wr) {
        const or = rr.RRNodeType;
        if ((or === yx.Element || or === yx.DocumentType) && this.childNodes.some((rr => rr.RRNodeType === or))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${or===yx.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const mr = BV(this, rr, Wr);
        return mr.parentElement = null, mr
      }
      removeChild(rr) {
        return NV(this, rr)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(rr) {
        let Wr;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === rr ? Wr = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === rr && (Wr = "-//W3C//DTD HTML 4.0 Transitional//EN"), Wr) {
          const rr = this.createDocumentType("html", Wr, "");
          this.open(), this.appendChild(rr)
        }
      }
      createDocument(rr, Wr, or) {
        return new xV
      }
      createDocumentType(rr, Wr, or) {
        const mr = new VV(rr, Wr, or);
        return mr.ownerDocument = this, mr
      }
      createElement(rr) {
        const Wr = new ZV(rr);
        return Wr.ownerDocument = this, Wr
      }
      createElementNS(rr, Wr) {
        return this.createElement(Wr)
      }
      createTextNode(rr) {
        const Wr = new gV(rr);
        return Wr.ownerDocument = this, Wr
      }
      createComment(rr) {
        const Wr = new XV(rr);
        return Wr.ownerDocument = this, Wr
      }
      createCDATASection(rr) {
        const Wr = new nV(rr);
        return Wr.ownerDocument = this, Wr
      }
      toString() {
        return "RRDocument"
      }
    }
    class VV extends mV {
      constructor(rr, Wr, or) {
        super(), Rm(this, "nodeType", 10), Rm(this, "RRNodeType", yx.DocumentType), Rm(this, "name"), Rm(this, "publicId"), Rm(this, "systemId"), Rm(this, "textContent", null), this.name = rr, this.publicId = Wr, this.systemId = or, this.nodeName = rr
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class ZV extends mV {
      constructor(rr) {
        super(), Rm(this, "nodeType", 1), Rm(this, "RRNodeType", yx.Element), Rm(this, "tagName"), Rm(this, "attributes", {}), Rm(this, "shadowRoot", null), Rm(this, "scrollLeft"), Rm(this, "scrollTop"), this.tagName = rr.toUpperCase(), this.nodeName = rr.toUpperCase()
      }
      get textContent() {
        let rr = "";
        return this.childNodes.forEach((Wr => rr += Wr.textContent)), rr
      }
      set textContent(rr) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(rr))
      }
      get classList() {
        return new SV(this.attributes.class, (rr => {
          this.attributes.class = rr
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const rr = this.attributes.style ? function(rr) {
            const Wr = {},
              or = /:(.+)/;
            return rr.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(rr) {
              if (rr) {
                const mr = rr.split(or);
                mr.length > 1 && (Wr[rV(mr[0].trim())] = mr[1].trim())
              }
            })), Wr
          }(this.attributes.style) : {},
          Wr = /\B([A-Z])/g;
        return rr.setProperty = (or, mr, xr) => {
          if (Wr.test(or)) return;
          const Vr = rV(or);
          mr ? rr[Vr] = mr : delete rr[Vr], "important" === xr && (rr[Vr] += " !important"), this.attributes.style = ix(rr)
        }, rr.removeProperty = or => {
          if (Wr.test(or)) return "";
          const mr = rV(or),
            xr = rr[mr] || "";
          return delete rr[mr], this.attributes.style = ix(rr), xr
        }, rr
      }
      getAttribute(rr) {
        return void 0 === this.attributes[rr] ? null : this.attributes[rr]
      }
      setAttribute(rr, Wr) {
        this.attributes[rr] = Wr
      }
      setAttributeNS(rr, Wr, or) {
        this.setAttribute(Wr, or)
      }
      removeAttribute(rr) {
        delete this.attributes[rr]
      }
      appendChild(rr) {
        return EV(this, rr)
      }
      insertBefore(rr, Wr) {
        return BV(this, rr, Wr)
      }
      removeChild(rr) {
        return NV(this, rr)
      }
      attachShadow(rr) {
        const Wr = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Wr, Wr
      }
      dispatchEvent(rr) {
        return !0
      }
      toString() {
        let rr = "";
        for (const Wr in this.attributes) rr += `${Wr}="${this.attributes[Wr]}" `;
        return `${this.tagName} ${rr}`
      }
    }
    class dV extends ZV {
      constructor() {
        super(...arguments), Rm(this, "currentTime"), Rm(this, "volume"), Rm(this, "paused"), Rm(this, "muted"), Rm(this, "playbackRate"), Rm(this, "loop")
      }
      attachShadow(rr) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class RV extends ZV {
      constructor() {
        super(...arguments), Rm(this, "tagName", "DIALOG"), Rm(this, "nodeName", "DIALOG")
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
    class gV extends mV {
      constructor(rr) {
        super(), Rm(this, "nodeType", 3), Rm(this, "nodeName", "#text"), Rm(this, "RRNodeType", yx.Text), Rm(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class XV extends mV {
      constructor(rr) {
        super(), Rm(this, "nodeType", 8), Rm(this, "nodeName", "#comment"), Rm(this, "RRNodeType", yx.Comment), Rm(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class nV extends mV {
      constructor(rr) {
        super(), Rm(this, "nodeName", "#cdata-section"), Rm(this, "nodeType", 4), Rm(this, "RRNodeType", yx.CDATA), Rm(this, "data"), this.data = rr
      }
      get textContent() {
        return this.data
      }
      set textContent(rr) {
        this.data = rr
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class SV {
      constructor(rr, Wr) {
        var or = this;
        if (Rm(this, "onChange"), Rm(this, "classes", []), Rm(this, "add", (function() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            for (const xr of Wr) {
              const rr = String(xr);
              or.classes.indexOf(rr) >= 0 || or.classes.push(rr)
            }
            or.onChange && or.onChange(or.classes.join(" "))
          })), Rm(this, "remove", (function() {
            for (var rr = arguments.length, Wr = new Array(rr), mr = 0; mr < rr; mr++) Wr[mr] = arguments[mr];
            or.classes = or.classes.filter((rr => -1 === Wr.indexOf(rr))), or.onChange && or.onChange(or.classes.join(" "))
          })), rr) {
          const Wr = rr.trim().split(/\s+/);
          this.classes.push(...Wr)
        }
        this.onChange = Wr
      }
    }

    function EV(rr, Wr) {
      return Wr.parentNode && Wr.parentNode.removeChild(Wr), rr.lastChild ? (rr.lastChild.nextSibling = Wr, Wr.previousSibling = rr.lastChild) : (rr.firstChild = Wr, Wr.previousSibling = null), rr.lastChild = Wr, Wr.nextSibling = null, Wr.parentNode = rr, Wr.parentElement = rr, Wr.ownerDocument = rr.ownerDocument, Wr
    }

    function BV(rr, Wr, or) {
      if (!or) return EV(rr, Wr);
      if (or.parentNode !== rr) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Wr === or || (Wr.parentNode && Wr.parentNode.removeChild(Wr), Wr.previousSibling = or.previousSibling, or.previousSibling = Wr, Wr.nextSibling = or, Wr.previousSibling ? Wr.previousSibling.nextSibling = Wr : rr.firstChild = Wr, Wr.parentElement = rr, Wr.parentNode = rr, Wr.ownerDocument = rr.ownerDocument), Wr
    }

    function NV(rr, Wr) {
      if (Wr.parentNode !== rr) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Wr.previousSibling ? Wr.previousSibling.nextSibling = Wr.nextSibling : rr.firstChild = Wr.nextSibling, Wr.nextSibling ? Wr.nextSibling.previousSibling = Wr.previousSibling : rr.lastChild = Wr.previousSibling, Wr.previousSibling = null, Wr.nextSibling = null, Wr.parentElement = null, Wr.parentNode = null, Wr
    }
    var UV = (rr => (rr[rr.PLACEHOLDER = 0] = "PLACEHOLDER", rr[rr.ELEMENT_NODE = 1] = "ELEMENT_NODE", rr[rr.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", rr[rr.TEXT_NODE = 3] = "TEXT_NODE", rr[rr.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", rr[rr.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", rr[rr.ENTITY_NODE = 6] = "ENTITY_NODE", rr[rr.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", rr[rr.COMMENT_NODE = 8] = "COMMENT_NODE", rr[rr.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", rr[rr.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", rr[rr.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", rr))(UV || {});
    const zV = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      DV = {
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
    let pV = null;

    function KV(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Wr.mirror || Wr.ownerDocument.mirror;
      rr = function(rr, Wr, or, mr) {
          var xr;
          or.afterAppend && !pV && (pV = new WeakSet, setTimeout((() => {
            pV = null
          }), 0));
          if (!QV(rr, Wr)) {
            const Vr = lV(Wr, or.mirror, mr);
            null == (xr = rr.parentNode) || xr.replaceChild(Vr, rr), rr = Vr
          }
          switch (Wr.RRNodeType) {
            case yx.Document:
              if (!FV(rr, Wr, or.mirror, mr)) {
                const xr = mr.getMeta(Wr);
                xr && (or.mirror.removeNodeFromMap(rr), rr.close(), rr.open(), or.mirror.add(rr, xr), null == pV || pV.add(rr))
              }
              break;
            case yx.Element: {
              const xr = rr,
                Vr = Wr;
              switch (Vr.tagName) {
                case "IFRAME": {
                  const xr = rr.contentDocument;
                  if (!xr) break;
                  KV(xr, Wr.contentDocument, or, mr);
                  break
                }
              }
              Vr.shadowRoot && (xr.shadowRoot || xr.attachShadow({
                  mode: "open"
                }), LV(xr.shadowRoot, Vr.shadowRoot, or, mr)),
                function(rr, Wr, or) {
                  const mr = rr.attributes,
                    xr = Wr.attributes;
                  for (const Zr in xr) {
                    const mr = xr[Zr],
                      dr = or.getMeta(Wr);
                    if ((null == dr ? void 0 : dr.isSVG) && zV[Zr]) rr.setAttributeNS(zV[Zr], Zr, mr);
                    else if ("CANVAS" === Wr.tagName && "rr_dataURL" === Zr) {
                      const Wr = document.createElement("img");
                      Wr.src = mr, Wr.onload = () => {
                        const or = rr.getContext("2d");
                        or && or.drawImage(Wr, 0, 0, Wr.width, Wr.height)
                      }
                    } else {
                      if ("IFRAME" === Wr.tagName && "srcdoc" === Zr) continue;
                      try {
                        rr.setAttribute(Zr, mr)
                      } catch (Vr) {
                        console.warn(Vr)
                      }
                    }
                  }
                  for (const {
                      name: Zr
                    }
                    of Array.from(mr)) Zr in xr || rr.removeAttribute(Zr);
                  Wr.scrollLeft && (rr.scrollLeft = Wr.scrollLeft), Wr.scrollTop && (rr.scrollTop = Wr.scrollTop)
                }(xr, Vr, mr);
              break
            }
          }
          return rr
        }(rr, Wr, or, mr), LV(rr, Wr, or, mr),
        function(rr, Wr, or) {
          var mr;
          switch (Wr.RRNodeType) {
            case yx.Document: {
              const rr = Wr.scrollData;
              rr && or.applyScroll(rr, !0);
              break
            }
            case yx.Element: {
              const mr = rr,
                Vr = Wr;
              switch (Vr.scrollData && or.applyScroll(Vr.scrollData, !0), Vr.inputData && or.applyInput(Vr.inputData), Vr.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Wr = rr,
                    or = Vr;
                  void 0 !== or.paused && (or.paused ? Wr.pause() : Wr.play()), void 0 !== or.muted && (Wr.muted = or.muted), void 0 !== or.volume && (Wr.volume = or.volume), void 0 !== or.currentTime && (Wr.currentTime = or.currentTime), void 0 !== or.playbackRate && (Wr.playbackRate = or.playbackRate), void 0 !== or.loop && (Wr.loop = or.loop);
                  break
                }
                case "CANVAS": {
                  const xr = Wr;
                  if (null !== xr.rr_dataURL) {
                    const rr = document.createElement("img");
                    rr.onload = () => {
                      const Wr = mr.getContext("2d");
                      Wr && Wr.drawImage(rr, 0, 0, rr.width, rr.height)
                    }, rr.src = xr.rr_dataURL
                  }
                  xr.canvasMutations.forEach((Wr => or.applyCanvas(Wr.event, Wr.mutation, rr)));
                  break
                }
                case "STYLE": {
                  const rr = mr.sheet;
                  rr && Wr.rules.forEach((Wr => or.applyStyleSheetMutation(Wr, rr)));
                  break
                }
                case "DIALOG": {
                  const rr = mr,
                    Wr = Vr,
                    or = rr.open,
                    Zr = rr.matches("dialog:modal"),
                    dr = Wr.open,
                    Rr = Wr.isModal,
                    gr = Zr !== Rr,
                    Xr = or !== dr;
                  if ((gr || or && Xr) && rr.close(), dr && (Xr || gr)) try {
                    Rr ? rr.showModal() : rr.show()
                  } catch (xr) {
                    console.warn(xr)
                  }
                  break
                }
              }
              break
            }
            case yx.Text:
            case yx.Comment:
            case yx.CDATA:
              rr.textContent !== Wr.data && (rr.textContent = Wr.data)
          }(null == pV ? void 0 : pV.has(rr)) && (pV.delete(rr), null == (mr = or.afterAppend) || mr.call(or, rr, or.mirror.getId(rr)))
        }(rr, Wr, or)
    }

    function LV(rr, Wr, or, mr) {
      const xr = Array.from(rr.childNodes),
        Vr = Wr.childNodes;
      if (0 === xr.length && 0 === Vr.length) return;
      let Zr, dr, Rr = 0,
        gr = xr.length - 1,
        Xr = 0,
        nr = Vr.length - 1,
        Sr = xr[Rr],
        Er = xr[gr],
        Br = Vr[Xr],
        Nr = Vr[nr];
      for (; Rr <= gr && Xr <= nr;)
        if (void 0 === Sr) Sr = xr[++Rr];
        else if (void 0 === Er) Er = xr[--gr];
      else if (FV(Sr, Br, or.mirror, mr)) Sr = xr[++Rr], Br = Vr[++Xr];
      else if (FV(Er, Nr, or.mirror, mr)) Er = xr[--gr], Nr = Vr[--nr];
      else if (FV(Sr, Nr, or.mirror, mr)) {
        try {
          rr.insertBefore(Sr, Er.nextSibling)
        } catch (Dr) {
          console.warn(Dr)
        }
        Sr = xr[++Rr], Nr = Vr[--nr]
      } else if (FV(Er, Br, or.mirror, mr)) {
        try {
          rr.insertBefore(Er, Sr)
        } catch (Dr) {
          console.warn(Dr)
        }
        Er = xr[--gr], Br = Vr[++Xr]
      } else {
        if (!Zr) {
          Zr = {};
          for (let rr = Rr; rr <= gr; rr++) {
            const Wr = xr[rr];
            Wr && or.mirror.hasNode(Wr) && (Zr[or.mirror.getId(Wr)] = rr)
          }
        }
        dr = Zr[mr.getId(Br)];
        const Wr = xr[dr];
        if (void 0 !== dr && Wr && FV(Wr, Br, or.mirror, mr)) {
          try {
            rr.insertBefore(Wr, Sr)
          } catch (Dr) {
            console.warn(Dr)
          }
          xr[dr] = void 0
        } else {
          const Wr = lV(Br, or.mirror, mr);
          "#document" === rr.nodeName && Sr && (Wr.nodeType === Wr.DOCUMENT_TYPE_NODE && Sr.nodeType === Sr.DOCUMENT_TYPE_NODE || Wr.nodeType === Wr.ELEMENT_NODE && Sr.nodeType === Sr.ELEMENT_NODE) && (rr.removeChild(Sr), or.mirror.removeNodeFromMap(Sr), Sr = xr[++Rr]);
          try {
            rr.insertBefore(Wr, Sr || null)
          } catch (Dr) {
            console.warn(Dr)
          }
        }
        Br = Vr[++Xr]
      }
      if (Rr > gr) {
        const Wr = Vr[nr + 1];
        let xr = null;
        for (Wr && (xr = or.mirror.RH(mr.getId(Wr))); Xr <= nr; ++Xr) {
          const Wr = lV(Vr[Xr], or.mirror, mr);
          try {
            rr.insertBefore(Wr, xr)
          } catch (Dr) {
            console.warn(Dr)
          }
        }
      } else if (Xr > nr)
        for (; Rr <= gr; Rr++) {
          const Wr = xr[Rr];
          if (Wr && Wr.parentNode === rr) try {
            rr.removeChild(Wr), or.mirror.removeNodeFromMap(Wr)
          } catch (Dr) {
            console.warn(Dr)
          }
        }
      let Ur = rr.firstChild,
        zr = Wr.firstChild;
      for (; null !== Ur && null !== zr;) KV(Ur, zr, or, mr), Ur = Ur.nextSibling, zr = zr.nextSibling
    }

    function lV(rr, Wr, or) {
      const mr = or.getId(rr),
        xr = or.getMeta(rr);
      let Vr = null;
      if (mr > -1 && (Vr = Wr.RH(mr)), null !== Vr && QV(Vr, rr)) return Vr;
      switch (rr.RRNodeType) {
        case yx.Document:
          Vr = new Document;
          break;
        case yx.DocumentType:
          Vr = document.implementation.createDocumentType(rr.name, rr.publicId, rr.systemId);
          break;
        case yx.Element: {
          let Wr = rr.tagName.toLowerCase();
          Wr = DV[Wr] || Wr, Vr = xr && "isSVG" in xr && (null == xr ? void 0 : xr.isSVG) ? document.createElementNS(zV.svg, Wr) : document.createElement(rr.tagName);
          break
        }
        case yx.Text:
          Vr = document.createTextNode(rr.data);
          break;
        case yx.Comment:
          Vr = document.createComment(rr.data);
          break;
        case yx.CDATA:
          Vr = document.createCDATASection(rr.data)
      }
      xr && Wr.add(Vr, {
        ...xr
      });
      try {
        null == pV || pV.add(Vr)
      } catch (Zr) {}
      return Vr
    }

    function QV(rr, Wr) {
      return rr.nodeType === Wr.nodeType && (rr.nodeType !== rr.ELEMENT_NODE || rr.tagName.toUpperCase() === Wr.tagName)
    }

    function FV(rr, Wr, or, mr) {
      const xr = or.getId(rr),
        Vr = mr.getId(Wr);
      return -1 !== xr && xr === Vr && QV(rr, Wr)
    }
    class aV extends xV {
      constructor(rr) {
        super(), Rm(this, "UNSERIALIZED_STARTING_ID", -2), Rm(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), Rm(this, "mirror", new IV), Rm(this, "scrollData", null), rr && (this.mirror = rr)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(rr, Wr, or) {
        return new aV
      }
      createDocumentType(rr, Wr, or) {
        const mr = new CV(rr, Wr, or);
        return mr.ownerDocument = this, mr
      }
      createElement(rr) {
        const Wr = rr.toUpperCase();
        let or;
        switch (Wr) {
          case "AUDIO":
          case "VIDEO":
            or = new fV(Wr);
            break;
          case "IFRAME":
            or = new hV(Wr, this.mirror);
            break;
          case "CANVAS":
            or = new OV(Wr);
            break;
          case "STYLE":
            or = new kV(Wr);
            break;
          case "DIALOG":
            or = new wV(Wr);
            break;
          default:
            or = new AV(Wr)
        }
        return or.ownerDocument = this, or
      }
      createComment(rr) {
        const Wr = new bV(rr);
        return Wr.ownerDocument = this, Wr
      }
      createCDATASection(rr) {
        const Wr = new GV(rr);
        return Wr.ownerDocument = this, Wr
      }
      createTextNode(rr) {
        const Wr = new cV(rr);
        return Wr.ownerDocument = this, Wr
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const CV = VV;
    class AV extends ZV {
      constructor() {
        super(...arguments), Rm(this, "inputData", null), Rm(this, "scrollData", null)
      }
    }
    class fV extends dV {}
    class wV extends RV {}
    class OV extends AV {
      constructor() {
        super(...arguments), Rm(this, "rr_dataURL", null), Rm(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class kV extends AV {
      constructor() {
        super(...arguments), Rm(this, "rules", [])
      }
    }
    class hV extends AV {
      constructor(rr, Wr) {
        super(rr), Rm(this, "contentDocument", new aV), this.contentDocument.mirror = Wr
      }
    }
    const cV = gV,
      bV = XV,
      GV = nV;

    function tV(rr, Wr, or, mr) {
      let xr;
      switch (rr.nodeType) {
        case UV.DOCUMENT_NODE:
          mr && "IFRAME" === mr.nodeName ? xr = mr.contentDocument : (xr = Wr, xr.compatMode = rr.compatMode);
          break;
        case UV.DOCUMENT_TYPE_NODE: {
          const or = rr;
          xr = Wr.createDocumentType(or.name, or.publicId, or.systemId);
          break
        }
        case UV.ELEMENT_NODE: {
          const or = rr,
            mr = (Vr = or) instanceof HTMLFormElement ? "FORM" : Vr.tagName.toUpperCase();
          xr = Wr.createElement(mr);
          const Zr = xr;
          for (const {
              name: rr,
              value: Wr
            }
            of Array.from(or.attributes)) Zr.attributes[rr] = Wr;
          or.scrollLeft && (Zr.scrollLeft = or.scrollLeft), or.scrollTop && (Zr.scrollTop = or.scrollTop);
          break
        }
        case UV.TEXT_NODE:
          xr = Wr.createTextNode(rr.textContent || "");
          break;
        case UV.CDATA_SECTION_NODE:
          xr = Wr.createCDATASection(rr.data);
          break;
        case UV.COMMENT_NODE:
          xr = Wr.createComment(rr.textContent || "");
          break;
        case UV.DOCUMENT_FRAGMENT_NODE:
          xr = mr.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Vr;
      let Zr = or.getMeta(rr);
      return Wr instanceof aV && (Zr || (Zr = vV(xr, Wr.unserializedId), or.add(rr, Zr)), Wr.mirror.add(xr, {
        ...Zr
      })), xr
    }

    function eV(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new nm,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new aV;
      return function rr(mr, xr) {
        const Vr = tV(mr, or, Wr, xr);
        if (null !== Vr)
          if ("IFRAME" !== (null == xr ? void 0 : xr.nodeName) && mr.nodeType !== UV.DOCUMENT_FRAGMENT_NODE && (null == xr || xr.appendChild(Vr), Vr.parentNode = xr, Vr.parentElement = xr), "IFRAME" === mr.nodeName) {
            const Wr = mr.contentDocument;
            Wr && rr(Wr, Vr)
          } else mr.nodeType !== UV.DOCUMENT_NODE && mr.nodeType !== UV.ELEMENT_NODE && mr.nodeType !== UV.DOCUMENT_FRAGMENT_NODE || (mr.nodeType === UV.ELEMENT_NODE && mr.shadowRoot && rr(mr.shadowRoot, Vr), mr.childNodes.forEach((Wr => rr(Wr, Vr))))
      }(rr, null), or
    }
    class IV {
      constructor() {
        Rm(this, "idNodeMap", new Map), Rm(this, "nodeMetaMap", new WeakMap)
      }
      getId(rr) {
        var Wr;
        if (!rr) return -1;
        return (null == (Wr = this.getMeta(rr)) ? void 0 : Wr.id) ?? -1
      }
      RH(rr) {
        return this.idNodeMap.get(rr) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(rr) {
        return this.nodeMetaMap.get(rr) || null
      }
      removeNodeFromMap(rr) {
        const Wr = this.getId(rr);
        this.idNodeMap.delete(Wr), rr.childNodes && rr.childNodes.forEach((rr => this.removeNodeFromMap(rr)))
      }
      has(rr) {
        return this.idNodeMap.has(rr)
      }
      hasNode(rr) {
        return this.nodeMetaMap.has(rr)
      }
      add(rr, Wr) {
        const or = Wr.id;
        this.idNodeMap.set(or, rr), this.nodeMetaMap.set(rr, Wr)
      }
      replace(rr, Wr) {
        const or = this.RH(rr);
        if (or) {
          const rr = this.nodeMetaMap.get(or);
          rr && this.nodeMetaMap.set(Wr, rr)
        }
        this.idNodeMap.set(rr, Wr)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function vV(rr, Wr) {
      switch (rr.RRNodeType) {
        case yx.Document:
          return {
            id: Wr, type: rr.RRNodeType, childNodes: []
          };
        case yx.DocumentType: {
          const or = rr;
          return {
            id: Wr,
            type: rr.RRNodeType,
            name: or.name,
            publicId: or.publicId,
            systemId: or.systemId
          }
        }
        case yx.Element:
          return {
            id: Wr, type: rr.RRNodeType, tagName: rr.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case yx.Text:
        case yx.Comment:
          return {
            id: Wr, type: rr.RRNodeType, textContent: rr.textContent || ""
          };
        case yx.CDATA:
          return {
            id: Wr, type: rr.RRNodeType, textContent: ""
          }
      }
    }
    const MV = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      JV = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      qV = {},
      HV = {};

    function uV(rr) {
      if (qV[rr]) return qV[rr];
      const Wr = globalThis[rr],
        or = Wr.prototype,
        mr = rr in MV ? MV[rr] : void 0,
        xr = Boolean(mr && mr.every((rr => {
          var Wr, mr;
          return Boolean(null == (mr = null == (Wr = Object.getOwnPropertyDescriptor(or, rr)) ? void 0 : Wr.get) ? void 0 : mr.toString().includes("[native code]"))
        }))),
        Vr = rr in JV ? JV[rr] : void 0,
        Zr = Boolean(Vr && Vr.every((rr => {
          var Wr;
          return "function" === typeof or[rr] && (null == (Wr = or[rr]) ? void 0 : Wr.toString().includes("[native code]"))
        })));
      if (xr && Zr && !globalThis.Zone) return qV[rr] = Wr.prototype, Wr.prototype;
      try {
        const mr = document.createElement("iframe");
        mr.style.display = "none", document.body.appendChild(mr);
        const xr = mr.contentWindow;
        if (!xr) return Wr.prototype;
        const Vr = xr[rr].prototype;
        if (!Vr) return mr.remove(), or;
        const Zr = navigator.userAgent;
        return Zr.includes("Safari") && !Zr.includes("Chrome") ? (mr.classList.add("rr-block"), mr.setAttribute("__rrwebUntaintedMutationObserver", ""), HV[rr] = () => mr.remove()) : mr.remove(), qV[rr] = Vr
      } catch {
        return or
      }
    }
    const TV = {};

    function YV(rr, Wr, or) {
      var mr, xr;
      const Vr = null == (mr = TV[rr]) ? void 0 : mr[or];
      if (Vr) return Vr.call(Wr);
      const Zr = uV(rr),
        dr = null == (xr = Object.getOwnPropertyDescriptor(Zr, or)) ? void 0 : xr.get;
      return dr ? ((TV[rr] || (TV[rr] = {}))[or] = dr, dr.call(Wr)) : Wr[or]
    }
    const sV = {};

    function yV(rr, Wr, or) {
      const mr = `${rr}.${String(or)}`;
      if (sV[mr]) return sV[mr].bind(Wr);
      const xr = uV(rr)[or];
      return "function" !== typeof xr ? Wr[or] : (sV[mr] = xr, xr.bind(Wr))
    }

    function iV() {
      return [uV("MutationObserver").constructor, HV.MutationObserver ?? (() => {})]
    }
    let PV = Date.now;

    function jV(rr, Wr, or) {
      try {
        if (!(Wr in rr)) return () => {};
        const mr = rr[Wr],
          xr = or(mr);
        return "function" === typeof xr && (xr.prototype = xr.prototype || {}, Object.defineProperties(xr, {
          __rrweb_original__: {
            enumerable: !1,
            value: mr
          }
        })), rr[Wr] = xr, () => {
          rr[Wr] = mr
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (PV = () => (new Date).getTime());
    const rZ = {
      ownerDocument: function(rr) {
        return YV("Node", rr, "ownerDocument")
      },
      childNodes: function(rr) {
        return YV("Node", rr, "childNodes")
      },
      parentNode: function(rr) {
        return YV("Node", rr, "parentNode")
      },
      parentElement: function(rr) {
        return YV("Node", rr, "parentElement")
      },
      textContent: function(rr) {
        return YV("Node", rr, "textContent")
      },
      firstChild: function(rr) {
        return YV("Node", rr, "firstChild")
      },
      lastChild: function(rr) {
        return YV("Node", rr, "lastChild")
      },
      nextSibling: function(rr) {
        return YV("Node", rr, "nextSibling")
      },
      previousSibling: function(rr) {
        return YV("Node", rr, "previousSibling")
      },
      contains: function(rr, Wr) {
        return yV("Node", rr, "contains")(Wr)
      },
      getRootNode: function(rr) {
        return yV("Node", rr, "getRootNode")()
      },
      host: function(rr) {
        return rr && "host" in rr ? YV("ShadowRoot", rr, "host") : null
      },
      styleSheets: function(rr) {
        return rr.styleSheets
      },
      shadowRoot: function(rr) {
        return rr && "shadowRoot" in rr ? YV("Element", rr, "shadowRoot") : null
      },
      querySelector: function(rr, Wr) {
        return YV("Element", rr, "querySelector")(Wr)
      },
      querySelectorAll: function(rr, Wr) {
        return YV("Element", rr, "querySelectorAll")(Wr)
      },
      nowTimestamp: PV,
      mutationObserverCtor: iV,
      patch: jV
    };

    function WZ(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const mr = {
        capture: !0,
        passive: !0
      };
      return or.addEventListener(rr, Wr, mr), () => or.removeEventListener(rr, Wr, mr)
    }
    const oZ = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let mZ = {
      map: {},
      getId: () => (console.error(oZ), -1),
      RH: () => (console.error(oZ), null),
      removeNodeFromMap() {
        console.error(oZ)
      },
      has: () => (console.error(oZ), !1),
      reset() {
        console.error(oZ)
      }
    };

    function xZ(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        mr = null,
        xr = 0;
      return function() {
        for (var Vr = arguments.length, Zr = new Array(Vr), dr = 0; dr < Vr; dr++) Zr[dr] = arguments[dr];
        const Rr = Date.now();
        xr || !1 !== or.leading || (xr = Rr);
        const gr = Wr - (Rr - xr),
          Xr = this;
        gr <= 0 || gr > Wr ? (mr && (clearTimeout(mr), mr = null), xr = Rr, rr.apply(Xr, Zr)) : mr || !1 === or.trailing || (mr = setTimeout((() => {
          xr = !1 === or.leading ? 0 : Date.now(), mr = null, rr.apply(Xr, Zr)
        }), gr))
      }
    }

    function VZ(rr, Wr, or, mr) {
      let xr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Vr = xr.Object.getOwnPropertyDescriptor(rr, Wr);
      return xr.Object.defineProperty(rr, Wr, mr ? or : {
        set(rr) {
          setTimeout((() => {
            or.set.call(this, rr)
          }), 0), Vr && Vr.set && Vr.set.call(this, rr)
        }
      }), () => VZ(rr, Wr, Vr || {}, !0)
    }

    function ZZ(rr) {
      var Wr, or, mr, xr;
      const Vr = rr.document;
      return {
        left: Vr.scrollingElement ? Vr.scrollingElement.scrollLeft : void 0 !== rr.pageXOffset ? rr.pageXOffset : Vr.documentElement.scrollLeft || (null == Vr ? void 0 : Vr.body) && (null == (Wr = rZ.parentElement(Vr.body)) ? void 0 : Wr.scrollLeft) || (null == (or = null == Vr ? void 0 : Vr.body) ? void 0 : or.scrollLeft) || 0,
        top: Vr.scrollingElement ? Vr.scrollingElement.scrollTop : void 0 !== rr.pageYOffset ? rr.pageYOffset : (null == Vr ? void 0 : Vr.documentElement.scrollTop) || (null == Vr ? void 0 : Vr.body) && (null == (mr = rZ.parentElement(Vr.body)) ? void 0 : mr.scrollTop) || (null == (xr = null == Vr ? void 0 : Vr.body) ? void 0 : xr.scrollTop) || 0
      }
    }

    function dZ() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function RZ() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function gZ(rr) {
      if (!rr) return null;
      return rr.nodeType === rr.ELEMENT_NODE ? rr : rZ.parentElement(rr)
    }

    function XZ(rr, Wr, or, mr) {
      if (!rr) return !1;
      const xr = gZ(rr);
      if (!xr) return !1;
      try {
        if ("string" === typeof Wr) {
          if (xr.classList.contains(Wr)) return !0;
          if (mr && null !== xr.closest("." + Wr)) return !0
        } else if (mW(xr, Wr, mr)) return !0
      } catch (Vr) {}
      if (or) {
        if (xr.matches(or)) return !0;
        if (mr && null !== xr.closest(or)) return !0
      }
      return !1
    }

    function nZ(rr, Wr) {
      return -1 !== Wr.getId(rr)
    }

    function SZ(rr, Wr, or) {
      return !("TITLE" !== rr.tagName || !or.headTitleMutations) || -2 === Wr.getId(rr)
    }

    function EZ(rr, Wr) {
      if (Lr(rr)) return !1;
      const or = Wr.getId(rr);
      if (!Wr.has(or)) return !0;
      const mr = rZ.parentNode(rr);
      return (!mr || mr.nodeType !== rr.DOCUMENT_NODE) && (!mr || EZ(mr, Wr))
    }

    function BZ(rr) {
      return Boolean(rr.changedTouches)
    }

    function NZ() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in rr && !rr.NodeList.prototype.forEach && (rr.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in rr && !rr.DOMTokenList.prototype.forEach && (rr.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function UZ(rr) {
      const Wr = {},
        or = (rr, or) => {
          const mr = {
            value: rr,
            parent: or,
            children: []
          };
          return Wr[rr.node.id] = mr, mr
        },
        mr = [];
      for (const xr of rr) {
        const {
          nextId: rr,
          parentId: Vr
        } = xr;
        if (rr && rr in Wr) {
          const Vr = Wr[rr];
          if (Vr.parent) {
            const rr = Vr.parent.children.indexOf(Vr);
            Vr.parent.children.splice(rr, 0, or(xr, Vr.parent))
          } else {
            const rr = mr.indexOf(Vr);
            mr.splice(rr, 0, or(xr, null))
          }
        } else if (Vr in Wr) {
          const rr = Wr[Vr];
          rr.children.push(or(xr, rr))
        } else mr.push(or(xr, null))
      }
      return mr
    }

    function zZ(rr, Wr) {
      Wr(rr.value);
      for (let or = rr.children.length - 1; or >= 0; or--) zZ(rr.children[or], Wr)
    }

    function DZ(rr, Wr) {
      return Boolean("IFRAME" === rr.nodeName && Wr.getMeta(rr))
    }

    function pZ(rr, Wr) {
      return Boolean("LINK" === rr.nodeName && rr.nodeType === rr.ELEMENT_NODE && rr.getAttribute && "stylesheet" === rr.getAttribute("rel") && Wr.getMeta(rr))
    }

    function KZ(rr, Wr) {
      var or, mr;
      const xr = null == (mr = null == (or = rr.ownerDocument) ? void 0 : or.defaultView) ? void 0 : mr.frameElement;
      if (!xr || xr === Wr) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Vr = xr.getBoundingClientRect(),
        Zr = KZ(xr, Wr),
        dr = Vr.height / xr.clientHeight;
      return {
        x: Vr.x * Zr.relativeScale + Zr.x,
        y: Vr.y * Zr.relativeScale + Zr.y,
        relativeScale: dr,
        absoluteScale: Zr.absoluteScale * dr
      }
    }

    function LZ(rr) {
      return !!rr && (rr instanceof mV && "shadowRoot" in rr ? Boolean(rr.shadowRoot) : Boolean(rZ.shadowRoot(rr)))
    }

    function lZ(rr, Wr) {
      const or = null == rr ? void 0 : rr[Wr[0]];
      return or ? 1 === Wr.length ? or : lZ(or.cssRules, Wr.slice(1)) : null
    }

    function QZ(rr) {
      const Wr = [...rr],
        or = Wr.pop();
      return {
        positions: Wr,
        index: or
      }
    }

    function FZ(rr) {
      const Wr = new Set,
        or = [];
      for (let mr = rr.length; mr--;) {
        const xr = rr[mr];
        Wr.has(xr.id) || (or.push(xr), Wr.add(xr.id))
      }
      return or
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (mZ = new Proxy(mZ, {
      get: (rr, Wr, or) => ("map" === Wr && console.error(oZ), Reflect.get(rr, Wr, or))
    }));
    class aZ {
      constructor() {
        Vr(this, "id", 1), Vr(this, "styleIDMap", new WeakMap), Vr(this, "idStyleMap", new Map)
      }
      getId(rr) {
        return this.styleIDMap.get(rr) ?? -1
      }
      has(rr) {
        return this.styleIDMap.has(rr)
      }
      add(rr, Wr) {
        if (this.has(rr)) return this.getId(rr);
        let or;
        return or = void 0 === Wr ? this.id++ : Wr, this.styleIDMap.set(rr, or), this.idStyleMap.set(or, rr), or
      }
      getStyle(rr) {
        return this.idStyleMap.get(rr) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function CZ(rr) {
      var Wr;
      let or = null;
      return "getRootNode" in rr && (null == (Wr = rZ.getRootNode(rr)) ? void 0 : Wr.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && rZ.host(rZ.getRootNode(rr)) && (or = rZ.host(rZ.getRootNode(rr))), or
    }

    function AZ(rr) {
      let Wr, or = rr;
      for (; Wr = CZ(or);) or = Wr;
      return or
    }

    function fZ(rr) {
      const Wr = rZ.ownerDocument(rr);
      if (!Wr) return !1;
      const or = AZ(rr);
      return rZ.contains(Wr, or)
    }

    function wZ(rr) {
      const Wr = rZ.ownerDocument(rr);
      return !!Wr && (rZ.contains(Wr, rr) || fZ(rr))
    }
    Symbol.toStringTag;
    var OZ = (rr => (rr[rr.DomContentLoaded = 0] = "DomContentLoaded", rr[rr.Load = 1] = "Load", rr[rr.FullSnapshot = 2] = "FullSnapshot", rr[rr.IncrementalSnapshot = 3] = "IncrementalSnapshot", rr[rr.Meta = 4] = "Meta", rr[rr.Custom = 5] = "Custom", rr[rr.Plugin = 6] = "Plugin", rr[rr.Asset = 7] = "Asset", rr))(OZ || {}),
      kZ = (rr => (rr[rr.Mutation = 0] = "Mutation", rr[rr.MouseMove = 1] = "MouseMove", rr[rr.MouseInteraction = 2] = "MouseInteraction", rr[rr.Scroll = 3] = "Scroll", rr[rr.ViewportResize = 4] = "ViewportResize", rr[rr.Input = 5] = "Input", rr[rr.TouchMove = 6] = "TouchMove", rr[rr.MediaInteraction = 7] = "MediaInteraction", rr[rr.StyleSheetRule = 8] = "StyleSheetRule", rr[rr.CanvasMutation = 9] = "CanvasMutation", rr[rr.Font = 10] = "Font", rr[rr.Log = 11] = "Log", rr[rr.Drag = 12] = "Drag", rr[rr.StyleDeclaration = 13] = "StyleDeclaration", rr[rr.Selection = 14] = "Selection", rr[rr.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", rr[rr.CustomElement = 16] = "CustomElement", rr))(kZ || {}),
      hZ = (rr => (rr[rr.MouseUp = 0] = "MouseUp", rr[rr.MouseDown = 1] = "MouseDown", rr[rr.Click = 2] = "Click", rr[rr.ContextMenu = 3] = "ContextMenu", rr[rr.DblClick = 4] = "DblClick", rr[rr.Focus = 5] = "Focus", rr[rr.Blur = 6] = "Blur", rr[rr.TouchStart = 7] = "TouchStart", rr[rr.TouchMove_Departed = 8] = "TouchMove_Departed", rr[rr.TouchEnd = 9] = "TouchEnd", rr[rr.TouchCancel = 10] = "TouchCancel", rr))(hZ || {}),
      cZ = (rr => (rr[rr.Mouse = 0] = "Mouse", rr[rr.Pen = 1] = "Pen", rr[rr.Touch = 2] = "Touch", rr))(cZ || {}),
      bZ = (rr => (rr[rr["2D"] = 0] = "2D", rr[rr.WebGL = 1] = "WebGL", rr[rr.WebGL2 = 2] = "WebGL2", rr))(bZ || {}),
      GZ = (rr => (rr[rr.Play = 0] = "Play", rr[rr.Pause = 1] = "Pause", rr[rr.Seeked = 2] = "Seeked", rr[rr.VolumeChange = 3] = "VolumeChange", rr[rr.RateChange = 4] = "RateChange", rr))(GZ || {}),
      tZ = (rr => (rr.Start = "start", rr.Pause = "pause", rr.Resume = "resume", rr.Resize = "resize", rr.Finish = "finish", rr.FullsnapshotRebuilded = "fullsnapshot-rebuilded", rr.LoadStylesheetStart = "load-stylesheet-start", rr.LoadStylesheetEnd = "load-stylesheet-end", rr.SkipStart = "skip-start", rr.SkipEnd = "skip-end", rr.MouseInteraction = "mouse-interaction", rr.EventCast = "event-cast", rr.CustomEvent = "custom-event", rr.Flush = "flush", rr.StateChange = "state-change", rr.PlayBack = "play-back", rr.Destroy = "destroy", rr))(tZ || {}),
      eZ = (rr => (rr[rr.Document = 0] = "Document", rr[rr.DocumentType = 1] = "DocumentType", rr[rr.Element = 2] = "Element", rr[rr.Text = 3] = "Text", rr[rr.CDATA = 4] = "CDATA", rr[rr.Comment = 5] = "Comment", rr))(eZ || {});
    const IZ = (rr, Wr) => `${rr}@${Wr}`;
    class vZ {
      constructor() {
        Vr(this, "frozen", !1), Vr(this, "locked", !1), Vr(this, "texts", []), Vr(this, "attributes", []), Vr(this, "attributeMap", new WeakMap), Vr(this, "removes", []), Vr(this, "mapRemoves", []), Vr(this, "movedMap", {}), Vr(this, "addedSet", new Set), Vr(this, "movedSet", new Set), Vr(this, "droppedSet", new Set), Vr(this, "removesSubTreeCache", new Set), Vr(this, "mutationCb"), Vr(this, "blockClass"), Vr(this, "blockSelector"), Vr(this, "maskTextClass"), Vr(this, "maskTextSelector"), Vr(this, "inlineStylesheet"), Vr(this, "maskInputOptions"), Vr(this, "maskTextFn"), Vr(this, "maskInputFn"), Vr(this, "keepIframeSrcFn"), Vr(this, "recordCanvas"), Vr(this, "inlineImages"), Vr(this, "slimDOMOptions"), Vr(this, "dataURLOptions"), Vr(this, "doc"), Vr(this, "mirror"), Vr(this, "iframeManager"), Vr(this, "stylesheetManager"), Vr(this, "shadowDomManager"), Vr(this, "canvasManager"), Vr(this, "processedNodeManager"), Vr(this, "unattachedDoc"), Vr(this, "processMutations", (rr => {
          rr.forEach(this.processMutation), this.emit()
        })), Vr(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const rr = [],
            Wr = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const nr of this.movedSet) {
            const rr = rZ.parentNode(nr);
            this.removesSubTreeCache.has(rr) && !this.movedSet.has(rr) || this.addedSet.add(nr)
          }
          let or = null,
            mr = null,
            xr = -1,
            Vr = null,
            Zr = !1;
          const dr = new Set,
            Rr = this.addedSet.values();
          let gr = Rr.next();
          for (; this.addedSet.size;) {
            if (null !== or && this.addedSet.has(rZ.previousSibling(or))) Vr = or, or = rZ.previousSibling(or);
            else {
              for (this.addedSet.has(gr.value) || (gr = Rr.next()), or = gr.value; mr = rZ.parentNode(or), this.addedSet.has(mr);) or = mr;
              if (dr.has(mr)) mr = null;
              else if (mr) {
                if (wZ(mr) ? (Zr = JZ(this.droppedSet, mr) || this.removesSubTreeCache.has(mr), Zr && JZ(this.movedSet, or) && (Zr = !1)) : Zr = !0, this.addedSet.has(rZ.lastChild(mr))) or = rZ.lastChild(mr), Vr = null;
                else
                  for (; Vr = rZ.nextSibling(or), this.addedSet.has(Vr);) or = Vr;
                if (xr = Lr(mr) ? this.mirror.getId(CZ(or)) : this.mirror.getId(mr), -1 === xr && mr.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const rr = rZ.host(mr);
                  xr = this.mirror.getId(rr)
                }
              }
            }
            if (this.addedSet.delete(or), !mr || -1 === xr) {
              dr.add(or);
              continue
            }
            if (Zr) {
              this.droppedSet.add(or);
              continue
            }
            let Xr = !1;
            if (or.nodeType === Node.TEXT_NODE) {
              const rr = mr.tagName;
              if ("TEXTAREA" === rr) continue;
              "STYLE" === rr && Wr.has(xr) && (Xr = !0)
            }
            let nr = Vr ? this.mirror.getId(Vr) : null;
            for (; - 2 === nr;) Vr = Vr && rZ.nextSibling(Vr), nr = Vr && this.mirror.getId(Vr);
            if (-1 === nr) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Vr), or = null;
              continue
            }
            const Sr = RW(or, {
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
              onSerialize: rr => {
                DZ(rr, this.mirror) && this.iframeManager.addIframe(rr), pZ(rr, this.mirror) && this.stylesheetManager.trackLinkElement(rr), LZ(or) && this.shadowDomManager.addShadowRoot(rZ.shadowRoot(or), this.doc)
              },
              onIframeLoad: (rr, Wr) => {
                this.iframeManager.attachIframe(rr, Wr), this.shadowDomManager.observeAttachShadow(rr)
              },
              onStylesheetLoad: (rr, Wr) => {
                this.stylesheetManager.attachLinkElement(rr, Wr)
              },
              cssCaptured: Xr
            });
            Sr && (rr.push({
              parentId: xr,
              nextId: nr,
              node: Sr
            }), Wr.add(Sr.id))
          }
          const Xr = {
            texts: this.texts.map((rr => {
              const Wr = rr.node,
                or = rZ.parentNode(Wr);
              return or && "TEXTAREA" === or.tagName && this.genTextAreaValueMutation(or), {
                id: this.mirror.getId(Wr),
                value: rr.value
              }
            })).filter((rr => !Wr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
            attributes: this.attributes.map((rr => {
              const {
                attributes: Wr
              } = rr;
              if ("string" === typeof Wr.style) {
                const or = JSON.stringify(rr.styleDiff),
                  mr = JSON.stringify(rr._unchangedStyles);
                or.length < Wr.style.length && (or + mr).split("var(").length === Wr.style.split("var(").length && (Wr.style = rr.styleDiff)
              }
              return {
                id: this.mirror.getId(rr.node),
                attributes: Wr
              }
            })).filter((rr => !Wr.has(rr.id))).filter((rr => this.mirror.has(rr.id))),
            removes: this.removes,
            adds: rr
          };
          (Xr.texts.length || Xr.attributes.length || Xr.removes.length || Xr.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Xr))
        })), Vr(this, "genTextAreaValueMutation", (rr => {
          let Wr = this.attributeMap.get(rr);
          Wr || (Wr = {
            node: rr,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Wr), this.attributeMap.set(rr, Wr));
          const or = Array.from(rZ.childNodes(rr), (rr => rZ.textContent(rr) || "")).join("");
          Wr.attributes.value = Ar({
            element: rr,
            maskInputOptions: this.maskInputOptions,
            tagName: rr.tagName,
            type: Or(rr),
            value: or,
            maskInputFn: this.maskInputFn
          })
        })), Vr(this, "processMutation", (rr => {
          if (!SZ(rr.target, this.mirror, this.slimDOMOptions)) switch (rr.type) {
            case "characterData": {
              const Wr = rZ.textContent(rr.target);
              XZ(rr.target, this.blockClass, this.blockSelector, !1) || Wr === rr.oldValue || this.texts.push({
                value: xW(rr.target, this.maskTextClass, this.maskTextSelector, !0) && Wr ? this.maskTextFn ? this.maskTextFn(Wr, gZ(rr.target)) : Wr.replace(/[\S]/g, "*") : Wr,
                node: rr.target
              });
              break
            }
            case "attributes": {
              const or = rr.target,
                mr = fr(or.tagName);
              let xr = rr.attributeName,
                Vr = rr.target.getAttribute(xr);
              if ("value" === xr) {
                const rr = Or(or);
                Vr = Ar({
                  element: or,
                  maskInputOptions: this.maskInputOptions,
                  tagName: or.tagName,
                  type: rr,
                  value: Vr,
                  maskInputFn: this.maskInputFn
                })
              }
              if (XZ(rr.target, this.blockClass, this.blockSelector, !1) || Vr === rr.oldValue) return;
              let Zr = this.attributeMap.get(rr.target);
              if ("iframe" === mr && "src" === xr && !this.keepIframeSrcFn(Vr)) {
                if (or.contentDocument) return;
                xr = "rr_src"
              }
              if (Zr || (Zr = {
                  node: rr.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Zr), this.attributeMap.set(rr.target, Zr)), "type" === xr && "input" === mr && "password" === (rr.oldValue || "").toLowerCase() && or.setAttribute("data-rr-is-password", "true"), !oW(mr, xr))
                if (Zr.attributes[xr] = WW(this.doc, mr, fr(xr), Vr), "style" === xr) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Wr) {
                    this.unattachedDoc = this.doc
                  }
                  const mr = this.unattachedDoc.createElement("span");
                  rr.oldValue && mr.setAttribute("style", rr.oldValue);
                  for (const rr of Array.from(or.style)) {
                    const Wr = or.style.getPropertyValue(rr),
                      xr = or.style.getPropertyPriority(rr);
                    Wr !== mr.style.getPropertyValue(rr) || xr !== mr.style.getPropertyPriority(rr) ? Zr.styleDiff[rr] = "" === xr ? Wr : [Wr, xr] : Zr._unchangedStyles[rr] = [Wr, xr]
                  }
                  for (const rr of Array.from(mr.style)) "" === or.style.getPropertyValue(rr) && (Zr.styleDiff[rr] = !1)
                } else "open" === xr && "DIALOG" === or.tagName && (or.matches("dialog:modal") ? Zr.attributes.rr_open_mode = "modal" : Zr.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (XZ(rr.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === rr.target.tagName) return void this.genTextAreaValueMutation(rr.target);
              rr.addedNodes.forEach((Wr => this.genAdds(Wr, rr.target))), rr.removedNodes.forEach((Wr => {
                const or = this.mirror.getId(Wr),
                  mr = Lr(rr.target) ? this.mirror.getId(rZ.host(rr.target)) : this.mirror.getId(rr.target);
                XZ(rr.target, this.blockClass, this.blockSelector, !1) || SZ(Wr, this.mirror, this.slimDOMOptions) || !nZ(Wr, this.mirror) || (this.addedSet.has(Wr) ? (MZ(this.addedSet, Wr), this.droppedSet.add(Wr)) : this.addedSet.has(rr.target) && -1 === or || EZ(rr.target, this.mirror) || (this.movedSet.has(Wr) && this.movedMap[IZ(or, mr)] ? MZ(this.movedSet, Wr) : (this.removes.push({
                  parentId: mr,
                  id: or,
                  isShadow: !(!Lr(rr.target) || !lr(rr.target)) || void 0
                }), function(rr, Wr) {
                  const or = [rr];
                  for (; or.length;) {
                    const rr = or.pop();
                    Wr.has(rr) || (Wr.add(rr), rZ.childNodes(rr).forEach((rr => or.push(rr))))
                  }
                }(Wr, this.removesSubTreeCache))), this.mapRemoves.push(Wr))
              }))
          }
        })), Vr(this, "genAdds", ((rr, Wr) => {
          if (!this.processedNodeManager.inOtherBuffer(rr, this) && !this.addedSet.has(rr) && !this.movedSet.has(rr)) {
            if (this.mirror.hasNode(rr)) {
              if (SZ(rr, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(rr);
              let or = null;
              Wr && this.mirror.hasNode(Wr) && (or = this.mirror.getId(Wr)), or && -1 !== or && (this.movedMap[IZ(this.mirror.getId(rr), or)] = !0)
            } else this.addedSet.add(rr), this.droppedSet.delete(rr);
            XZ(rr, this.blockClass, this.blockSelector, !1) || (rZ.childNodes(rr).forEach((rr => this.genAdds(rr))), LZ(rr) && rZ.childNodes(rZ.shadowRoot(rr)).forEach((Wr => {
              this.processedNodeManager.add(Wr, this), this.genAdds(Wr, rr)
            })))
          }
        }))
      }
      init(rr) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Wr => {
          this[Wr] = rr[Wr]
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

    function MZ(rr, Wr) {
      rr.delete(Wr), rZ.childNodes(Wr).forEach((Wr => MZ(rr, Wr)))
    }

    function JZ(rr, Wr) {
      return 0 !== rr.size && qZ(rr, Wr)
    }

    function qZ(rr, Wr) {
      if (rr.has(Wr)) return !0;
      const or = rZ.parentNode(Wr);
      return !!or && qZ(rr, or)
    }
    let HZ;
    const uZ = rr => {
        if (!HZ) return rr;
        return function() {
          try {
            return rr(...arguments)
          } catch (Wr) {
            if (HZ && !0 === HZ(Wr)) return;
            throw Wr
          }
        }
      },
      TZ = [];

    function YZ(rr) {
      try {
        if ("composedPath" in rr) {
          const Wr = rr.composedPath();
          if (Wr.length) return Wr[0]
        } else if ("path" in rr && rr.path.length) return rr.path[0]
      } catch {}
      return rr && rr.target
    }

    function sZ(rr, Wr) {
      const or = new vZ;
      TZ.push(or), or.init(rr);
      const [mr, xr] = iV(), Vr = new mr(uZ(or.processMutations.bind(or)));
      return Vr.observe(Wr, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Vr, xr]
    }

    function yZ(rr) {
      let {
        mouseInteractionCb: Wr,
        doc: or,
        mirror: mr,
        blockClass: xr,
        blockSelector: Vr,
        sampling: Zr
      } = rr;
      if (!1 === Zr.mouseInteraction) return () => {};
      const dr = !0 === Zr.mouseInteraction || void 0 === Zr.mouseInteraction ? {} : Zr.mouseInteraction,
        Rr = [];
      let gr = null;
      return Object.keys(hZ).filter((rr => Number.isNaN(Number(rr)) && !rr.endsWith("_Departed") && !1 !== dr[rr])).forEach((rr => {
        let Zr = fr(rr);
        const dr = (rr => or => {
          const Zr = YZ(or);
          if (XZ(Zr, xr, Vr, !0)) return;
          let dr = null,
            Rr = rr;
          if ("pointerType" in or) {
            switch (or.pointerType) {
              case "mouse":
                dr = cZ.Mouse;
                break;
              case "touch":
                dr = cZ.Touch;
                break;
              case "pen":
                dr = cZ.Pen
            }
            dr === cZ.Touch ? hZ[rr] === hZ.MouseDown ? Rr = "TouchStart" : hZ[rr] === hZ.MouseUp && (Rr = "TouchEnd") : cZ.Pen
          } else BZ(or) && (dr = cZ.Touch);
          null !== dr ? (gr = dr, (Rr.startsWith("Touch") && dr === cZ.Touch || Rr.startsWith("Mouse") && dr === cZ.Mouse) && (dr = null)) : hZ[rr] === hZ.Click && (dr = gr, gr = null);
          const Xr = BZ(or) ? or.changedTouches[0] : or;
          if (!Xr) return;
          const nr = mr.getId(Zr),
            {
              clientX: Sr,
              clientY: Er
            } = Xr;
          uZ(Wr)({
            type: hZ[Rr],
            id: nr,
            x: Sr,
            y: Er,
            ...null !== dr && {
              pointerType: dr
            }
          })
        })(rr);
        if (window.PointerEvent) switch (hZ[rr]) {
          case hZ.MouseDown:
          case hZ.MouseUp:
            Zr = Zr.replace("mouse", "pointer");
            break;
          case hZ.TouchStart:
          case hZ.TouchEnd:
            return
        }
        Rr.push(WZ(Zr, dr, or))
      })), uZ((() => {
        Rr.forEach((rr => rr()))
      }))
    }

    function iZ(rr) {
      let {
        scrollCb: Wr,
        doc: or,
        mirror: mr,
        blockClass: xr,
        blockSelector: Vr,
        sampling: Zr
      } = rr;
      const dr = uZ(xZ(uZ((rr => {
        const Zr = YZ(rr);
        if (!Zr || XZ(Zr, xr, Vr, !0)) return;
        const dr = mr.getId(Zr);
        if (Zr === or && or.defaultView) {
          const rr = ZZ(or.defaultView);
          Wr({
            id: dr,
            x: rr.left,
            y: rr.top
          })
        } else Wr({
          id: dr,
          x: Zr.scrollLeft,
          y: Zr.scrollTop
        })
      })), Zr.scroll || 100));
      return WZ("scroll", dr, or)
    }
    const PZ = ["INPUT", "TEXTAREA", "SELECT"],
      jZ = new WeakMap;

    function rd(rr) {
      return function rr(Wr, or) {
        if (xd("CSSGroupingRule") && Wr.parentRule instanceof CSSGroupingRule || xd("CSSMediaRule") && Wr.parentRule instanceof CSSMediaRule || xd("CSSSupportsRule") && Wr.parentRule instanceof CSSSupportsRule || xd("CSSConditionRule") && Wr.parentRule instanceof CSSConditionRule) {
          const mr = Array.from(Wr.parentRule.cssRules).indexOf(Wr);
          return or.unshift(mr), rr(Wr.parentRule, or)
        }
        if (Wr.parentStyleSheet) {
          const rr = Array.from(Wr.parentStyleSheet.cssRules).indexOf(Wr);
          or.unshift(rr)
        }
        return or
      }(rr, [])
    }

    function Wd(rr, Wr, or) {
      let mr, xr;
      return rr ? (rr.ownerNode ? mr = Wr.getId(rr.ownerNode) : xr = or.getId(rr), {
        styleId: xr,
        id: mr
      }) : {}
    }

    function od(rr, Wr) {
      let {
        mirror: or,
        stylesheetManager: mr
      } = rr;
      var xr, Vr, Zr;
      let dr = null;
      dr = "#document" === Wr.nodeName ? or.getId(Wr) : or.getId(rZ.host(Wr));
      const Rr = "#document" === Wr.nodeName ? null == (xr = Wr.defaultView) ? void 0 : xr.Document : null == (Zr = null == (Vr = Wr.ownerDocument) ? void 0 : Vr.defaultView) ? void 0 : Zr.ShadowRoot,
        gr = (null == Rr ? void 0 : Rr.prototype) ? Object.getOwnPropertyDescriptor(null == Rr ? void 0 : Rr.prototype, "adoptedStyleSheets") : void 0;
      return null !== dr && -1 !== dr && Rr && gr ? (Object.defineProperty(Wr, "adoptedStyleSheets", {
        configurable: gr.configurable,
        enumerable: gr.enumerable,
        get() {
          var rr;
          return null == (rr = gr.get) ? void 0 : rr.call(this)
        },
        set(rr) {
          var Wr;
          const or = null == (Wr = gr.set) ? void 0 : Wr.call(this, rr);
          if (null !== dr && -1 !== dr) try {
            mr.adoptStyleSheets(rr, dr)
          } catch (xr) {}
          return or
        }
      }), uZ((() => {
        Object.defineProperty(Wr, "adoptedStyleSheets", {
          configurable: gr.configurable,
          enumerable: gr.enumerable,
          get: gr.get,
          set: gr.set
        })
      }))) : () => {}
    }

    function md(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const or = rr.doc.defaultView;
      if (!or) return () => {};
      let mr;
      ! function(rr, Wr) {
        const {
          mutationCb: or,
          mousemoveCb: mr,
          mouseInteractionCb: xr,
          scrollCb: Vr,
          viewportResizeCb: Zr,
          inputCb: dr,
          mediaInteractionCb: Rr,
          styleSheetRuleCb: gr,
          styleDeclarationCb: Xr,
          canvasMutationCb: nr,
          fontCb: Sr,
          selectionCb: Er,
          customElementCb: Br
        } = rr;
        rr.mutationCb = function() {
          Wr.mutation && Wr.mutation(...arguments), or(...arguments)
        }, rr.mousemoveCb = function() {
          Wr.mousemove && Wr.mousemove(...arguments), mr(...arguments)
        }, rr.mouseInteractionCb = function() {
          Wr.mouseInteraction && Wr.mouseInteraction(...arguments), xr(...arguments)
        }, rr.scrollCb = function() {
          Wr.scroll && Wr.scroll(...arguments), Vr(...arguments)
        }, rr.viewportResizeCb = function() {
          Wr.viewportResize && Wr.viewportResize(...arguments), Zr(...arguments)
        }, rr.inputCb = function() {
          Wr.input && Wr.input(...arguments), dr(...arguments)
        }, rr.mediaInteractionCb = function() {
          Wr.mediaInteaction && Wr.mediaInteaction(...arguments), Rr(...arguments)
        }, rr.styleSheetRuleCb = function() {
          Wr.styleSheetRule && Wr.styleSheetRule(...arguments), gr(...arguments)
        }, rr.styleDeclarationCb = function() {
          Wr.styleDeclaration && Wr.styleDeclaration(...arguments), Xr(...arguments)
        }, rr.canvasMutationCb = function() {
          Wr.canvasMutation && Wr.canvasMutation(...arguments), nr(...arguments)
        }, rr.fontCb = function() {
          Wr.font && Wr.font(...arguments), Sr(...arguments)
        }, rr.selectionCb = function() {
          Wr.selection && Wr.selection(...arguments), Er(...arguments)
        }, rr.customElementCb = function() {
          Wr.customElement && Wr.customElement(...arguments), Br(...arguments)
        }
      }(rr, Wr);
      let xr = () => {};
      rr.recordDOM && ([mr, xr] = sZ(rr, rr.doc));
      const Vr = function(rr) {
          let {
            mousemoveCb: Wr,
            sampling: or,
            doc: mr,
            mirror: xr
          } = rr;
          if (!1 === or.mousemove) return () => {};
          const Vr = "number" === typeof or.mousemove ? or.mousemove : 50,
            Zr = "number" === typeof or.mousemoveCallback ? or.mousemoveCallback : 500;
          let dr, Rr = [];
          const gr = xZ(uZ((rr => {
              const or = Date.now() - dr;
              Wr(Rr.map((rr => (rr.timeOffset -= or, rr))), rr), Rr = [], dr = null
            })), Zr),
            Xr = uZ(xZ(uZ((rr => {
              const Wr = YZ(rr),
                {
                  clientX: or,
                  clientY: mr
                } = BZ(rr) ? rr.changedTouches[0] : rr;
              dr || (dr = PV()), Rr.push({
                x: or,
                y: mr,
                id: xr.getId(Wr),
                timeOffset: PV() - dr
              }), gr("undefined" !== typeof DragEvent && rr instanceof DragEvent ? kZ.Drag : rr instanceof MouseEvent ? kZ.MouseMove : kZ.TouchMove)
            })), Vr, {
              trailing: !1
            })),
            nr = [WZ("mousemove", Xr, mr), WZ("touchmove", Xr, mr), WZ("drag", Xr, mr)];
          return uZ((() => {
            nr.forEach((rr => rr()))
          }))
        }(rr),
        Zr = yZ(rr),
        dr = iZ(rr),
        Rr = function(rr, Wr) {
          let {
            viewportResizeCb: or
          } = rr, {
            win: mr
          } = Wr, xr = -1, Vr = -1;
          return WZ("resize", uZ(xZ(uZ((() => {
            const rr = dZ(),
              Wr = RZ();
            xr === rr && Vr === Wr || (or({
              width: Number(Wr),
              height: Number(rr)
            }), xr = rr, Vr = Wr)
          })), 200)), mr)
        }(rr, {
          win: or
        }),
        gr = function(rr) {
          let {
            inputCb: Wr,
            doc: or,
            mirror: mr,
            blockClass: xr,
            blockSelector: Vr,
            ignoreClass: Zr,
            ignoreSelector: dr,
            maskInputOptions: Rr,
            maskInputFn: gr,
            sampling: Xr,
            userTriggeredOnInput: nr
          } = rr;

          function Sr(rr) {
            let Wr = YZ(rr);
            const mr = rr.isTrusted,
              Xr = Wr && Wr.tagName;
            if (Wr && "OPTION" === Xr && (Wr = rZ.parentElement(Wr)), !Wr || !Xr || PZ.indexOf(Xr) < 0 || XZ(Wr, xr, Vr, !0)) return;
            if (Wr.classList.contains(Zr) || dr && Wr.matches(dr)) return;
            let Sr = Wr.value,
              Br = !1;
            const Nr = Or(Wr) || "";
            "radio" === Nr || "checkbox" === Nr ? Br = Wr.checked : (Rr[Xr.toLowerCase()] || Rr[Nr]) && (Sr = Ar({
              element: Wr,
              maskInputOptions: Rr,
              tagName: Xr,
              type: Nr,
              value: Sr,
              maskInputFn: gr
            })), Er(Wr, nr ? {
              text: Sr,
              isChecked: Br,
              userTriggered: mr
            } : {
              text: Sr,
              isChecked: Br
            });
            const Ur = Wr.name;
            "radio" === Nr && Ur && Br && or.querySelectorAll(`input[type="radio"][name="${Ur}"]`).forEach((rr => {
              if (rr !== Wr) {
                const Wr = rr.value;
                Er(rr, nr ? {
                  text: Wr,
                  isChecked: !Br,
                  userTriggered: !1
                } : {
                  text: Wr,
                  isChecked: !Br
                })
              }
            }))
          }

          function Er(rr, or) {
            const xr = jZ.get(rr);
            if (!xr || xr.text !== or.text || xr.isChecked !== or.isChecked) {
              jZ.set(rr, or);
              const xr = mr.getId(rr);
              uZ(Wr)({
                ...or,
                id: xr
              })
            }
          }
          const Br = ("last" === Xr.input ? ["change"] : ["input", "change"]).map((rr => WZ(rr, uZ(Sr), or))),
            Nr = or.defaultView;
          if (!Nr) return () => {
            Br.forEach((rr => rr()))
          };
          const Ur = Nr.Object.getOwnPropertyDescriptor(Nr.HTMLInputElement.prototype, "value"),
            zr = [
              [Nr.HTMLInputElement.prototype, "value"],
              [Nr.HTMLInputElement.prototype, "checked"],
              [Nr.HTMLSelectElement.prototype, "value"],
              [Nr.HTMLTextAreaElement.prototype, "value"],
              [Nr.HTMLSelectElement.prototype, "selectedIndex"],
              [Nr.HTMLOptionElement.prototype, "selected"]
            ];
          return Ur && Ur.set && Br.push(...zr.map((rr => VZ(rr[0], rr[1], {
            set() {
              uZ(Sr)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Nr)))), uZ((() => {
            Br.forEach((rr => rr()))
          }))
        }(rr),
        Xr = function(rr) {
          let {
            mediaInteractionCb: Wr,
            blockClass: or,
            blockSelector: mr,
            mirror: xr,
            sampling: Vr,
            doc: Zr
          } = rr;
          const dr = uZ((rr => xZ(uZ((Vr => {
              const Zr = YZ(Vr);
              if (!Zr || XZ(Zr, or, mr, !0)) return;
              const {
                currentTime: dr,
                volume: Rr,
                muted: gr,
                playbackRate: Xr,
                loop: nr
              } = Zr;
              Wr({
                type: rr,
                id: xr.getId(Zr),
                currentTime: dr,
                volume: Rr,
                muted: gr,
                playbackRate: Xr,
                loop: nr
              })
            })), Vr.media || 500))),
            Rr = [WZ("play", dr(GZ.Play), Zr), WZ("pause", dr(GZ.Pause), Zr), WZ("seeked", dr(GZ.Seeked), Zr), WZ("volumechange", dr(GZ.VolumeChange), Zr), WZ("ratechange", dr(GZ.RateChange), Zr)];
          return uZ((() => {
            Rr.forEach((rr => rr()))
          }))
        }(rr);
      let nr = () => {},
        Sr = () => {},
        Er = () => {},
        Br = () => {};
      rr.recordDOM && (nr = function(rr, Wr) {
        let {
          styleSheetRuleCb: or,
          mirror: mr,
          stylesheetManager: xr
        } = rr, {
          win: Vr
        } = Wr;
        if (!Vr.CSSStyleSheet || !Vr.CSSStyleSheet.prototype) return () => {};
        const Zr = Vr.CSSStyleSheet.prototype.insertRule;
        Vr.CSSStyleSheet.prototype.insertRule = new Proxy(Zr, {
          apply: uZ(((rr, Wr, Vr) => {
            const [Zr, dr] = Vr, {
              id: Rr,
              styleId: gr
            } = Wd(Wr, mr, xr.styleMirror);
            return (Rr && -1 !== Rr || gr && -1 !== gr) && or({
              id: Rr,
              styleId: gr,
              adds: [{
                rule: Zr,
                index: dr
              }]
            }), rr.apply(Wr, Vr)
          }))
        }), Vr.CSSStyleSheet.prototype.addRule = function(rr, Wr) {
          let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const mr = `${rr} { ${Wr} }`;
          return Vr.CSSStyleSheet.prototype.insertRule.apply(this, [mr, or])
        };
        const dr = Vr.CSSStyleSheet.prototype.deleteRule;
        let Rr, gr;
        Vr.CSSStyleSheet.prototype.deleteRule = new Proxy(dr, {
          apply: uZ(((rr, Wr, Vr) => {
            const [Zr] = Vr, {
              id: dr,
              styleId: Rr
            } = Wd(Wr, mr, xr.styleMirror);
            return (dr && -1 !== dr || Rr && -1 !== Rr) && or({
              id: dr,
              styleId: Rr,
              removes: [{
                index: Zr
              }]
            }), rr.apply(Wr, Vr)
          }))
        }), Vr.CSSStyleSheet.prototype.removeRule = function(rr) {
          return Vr.CSSStyleSheet.prototype.deleteRule.apply(this, [rr])
        }, Vr.CSSStyleSheet.prototype.replace && (Rr = Vr.CSSStyleSheet.prototype.replace, Vr.CSSStyleSheet.prototype.replace = new Proxy(Rr, {
          apply: uZ(((rr, Wr, Vr) => {
            const [Zr] = Vr, {
              id: dr,
              styleId: Rr
            } = Wd(Wr, mr, xr.styleMirror);
            return (dr && -1 !== dr || Rr && -1 !== Rr) && or({
              id: dr,
              styleId: Rr,
              replace: Zr
            }), rr.apply(Wr, Vr)
          }))
        })), Vr.CSSStyleSheet.prototype.replaceSync && (gr = Vr.CSSStyleSheet.prototype.replaceSync, Vr.CSSStyleSheet.prototype.replaceSync = new Proxy(gr, {
          apply: uZ(((rr, Wr, Vr) => {
            const [Zr] = Vr, {
              id: dr,
              styleId: Rr
            } = Wd(Wr, mr, xr.styleMirror);
            return (dr && -1 !== dr || Rr && -1 !== Rr) && or({
              id: dr,
              styleId: Rr,
              replaceSync: Zr
            }), rr.apply(Wr, Vr)
          }))
        }));
        const Xr = {};
        Vd("CSSGroupingRule") ? Xr.CSSGroupingRule = Vr.CSSGroupingRule : (Vd("CSSMediaRule") && (Xr.CSSMediaRule = Vr.CSSMediaRule), Vd("CSSConditionRule") && (Xr.CSSConditionRule = Vr.CSSConditionRule), Vd("CSSSupportsRule") && (Xr.CSSSupportsRule = Vr.CSSSupportsRule));
        const nr = {};
        return Object.entries(Xr).forEach((rr => {
          let [Wr, Vr] = rr;
          nr[Wr] = {
            insertRule: Vr.prototype.insertRule,
            deleteRule: Vr.prototype.deleteRule
          }, Vr.prototype.insertRule = new Proxy(nr[Wr].insertRule, {
            apply: uZ(((rr, Wr, Vr) => {
              const [Zr, dr] = Vr, {
                id: Rr,
                styleId: gr
              } = Wd(Wr.parentStyleSheet, mr, xr.styleMirror);
              return (Rr && -1 !== Rr || gr && -1 !== gr) && or({
                id: Rr,
                styleId: gr,
                adds: [{
                  rule: Zr,
                  index: [...rd(Wr), dr || 0]
                }]
              }), rr.apply(Wr, Vr)
            }))
          }), Vr.prototype.deleteRule = new Proxy(nr[Wr].deleteRule, {
            apply: uZ(((rr, Wr, Vr) => {
              const [Zr] = Vr, {
                id: dr,
                styleId: Rr
              } = Wd(Wr.parentStyleSheet, mr, xr.styleMirror);
              return (dr && -1 !== dr || Rr && -1 !== Rr) && or({
                id: dr,
                styleId: Rr,
                removes: [{
                  index: [...rd(Wr), Zr]
                }]
              }), rr.apply(Wr, Vr)
            }))
          })
        })), uZ((() => {
          Vr.CSSStyleSheet.prototype.insertRule = Zr, Vr.CSSStyleSheet.prototype.deleteRule = dr, Rr && (Vr.CSSStyleSheet.prototype.replace = Rr), gr && (Vr.CSSStyleSheet.prototype.replaceSync = gr), Object.entries(Xr).forEach((rr => {
            let [Wr, or] = rr;
            or.prototype.insertRule = nr[Wr].insertRule, or.prototype.deleteRule = nr[Wr].deleteRule
          }))
        }))
      }(rr, {
        win: or
      }), Sr = od(rr, rr.doc), Er = function(rr, Wr) {
        let {
          styleDeclarationCb: or,
          mirror: mr,
          ignoreCSSAttributes: xr,
          stylesheetManager: Vr
        } = rr, {
          win: Zr
        } = Wr;
        const dr = Zr.CSSStyleDeclaration.prototype.setProperty;
        Zr.CSSStyleDeclaration.prototype.setProperty = new Proxy(dr, {
          apply: uZ(((rr, Wr, Zr) => {
            var Rr;
            const [gr, Xr, nr] = Zr;
            if (xr.has(gr)) return dr.apply(Wr, [gr, Xr, nr]);
            const {
              id: Sr,
              styleId: Er
            } = Wd(null == (Rr = Wr.parentRule) ? void 0 : Rr.parentStyleSheet, mr, Vr.styleMirror);
            return (Sr && -1 !== Sr || Er && -1 !== Er) && or({
              id: Sr,
              styleId: Er,
              set: {
                property: gr,
                value: Xr,
                priority: nr
              },
              index: rd(Wr.parentRule)
            }), rr.apply(Wr, Zr)
          }))
        });
        const Rr = Zr.CSSStyleDeclaration.prototype.removeProperty;
        return Zr.CSSStyleDeclaration.prototype.removeProperty = new Proxy(Rr, {
          apply: uZ(((rr, Wr, Zr) => {
            var dr;
            const [gr] = Zr;
            if (xr.has(gr)) return Rr.apply(Wr, [gr]);
            const {
              id: Xr,
              styleId: nr
            } = Wd(null == (dr = Wr.parentRule) ? void 0 : dr.parentStyleSheet, mr, Vr.styleMirror);
            return (Xr && -1 !== Xr || nr && -1 !== nr) && or({
              id: Xr,
              styleId: nr,
              remove: {
                property: gr
              },
              index: rd(Wr.parentRule)
            }), rr.apply(Wr, Zr)
          }))
        }), uZ((() => {
          Zr.CSSStyleDeclaration.prototype.setProperty = dr, Zr.CSSStyleDeclaration.prototype.removeProperty = Rr
        }))
      }(rr, {
        win: or
      }), rr.collectFonts && (Br = function(rr) {
        let {
          fontCb: Wr,
          doc: or
        } = rr;
        const mr = or.defaultView;
        if (!mr) return () => {};
        const xr = [],
          Vr = new WeakMap,
          Zr = mr.FontFace;
        mr.FontFace = function(rr, Wr, or) {
          const mr = new Zr(rr, Wr, or);
          return Vr.set(mr, {
            family: rr,
            buffer: "string" !== typeof Wr,
            descriptors: or,
            fontSource: "string" === typeof Wr ? Wr : JSON.stringify(Array.from(new Uint8Array(Wr)))
          }), mr
        };
        const dr = jV(or.fonts, "add", (function(rr) {
          return function(or) {
            return setTimeout(uZ((() => {
              const rr = Vr.get(or);
              rr && (Wr(rr), Vr.delete(or))
            })), 0), rr.apply(this, [or])
          }
        }));
        return xr.push((() => {
          mr.FontFace = Zr
        })), xr.push(dr), uZ((() => {
          xr.forEach((rr => rr()))
        }))
      }(rr)));
      const Nr = function(rr) {
          const {
            doc: Wr,
            mirror: or,
            blockClass: mr,
            blockSelector: xr,
            selectionCb: Vr
          } = rr;
          let Zr = !0;
          const dr = uZ((() => {
            const rr = Wr.getSelection();
            if (!rr || Zr && (null == rr ? void 0 : rr.isCollapsed)) return;
            Zr = rr.isCollapsed || !1;
            const dr = [],
              Rr = rr.rangeCount || 0;
            for (let Wr = 0; Wr < Rr; Wr++) {
              const Vr = rr.getRangeAt(Wr),
                {
                  startContainer: Zr,
                  startOffset: Rr,
                  endContainer: gr,
                  endOffset: Xr
                } = Vr;
              XZ(Zr, mr, xr, !0) || XZ(gr, mr, xr, !0) || dr.push({
                start: or.getId(Zr),
                startOffset: Rr,
                end: or.getId(gr),
                endOffset: Xr
              })
            }
            Vr({
              zS: dr
            })
          }));
          return dr(), WZ("selectionchange", dr)
        }(rr),
        Ur = function(rr) {
          let {
            doc: Wr,
            customElementCb: or
          } = rr;
          const mr = Wr.defaultView;
          return mr && mr.customElements ? jV(mr.customElements, "define", (function(rr) {
            return function(Wr, mr, xr) {
              try {
                or({
                  define: {
                    name: Wr
                  }
                })
              } catch (Vr) {
                console.warn(`Custom element callback failed for ${Wr}`)
              }
              return rr.apply(this, [Wr, mr, xr])
            }
          })) : () => {}
        }(rr),
        zr = [];
      for (const Dr of rr.plugins) zr.push(Dr.observer(Dr.callback, or, Dr.options));
      return uZ((() => {
        TZ.forEach((rr => rr.reset())), null == mr || mr.disconnect(), xr(), Vr(), Zr(), dr(), Rr(), gr(), Xr(), nr(), Sr(), Er(), Br(), Nr(), Ur(), zr.forEach((rr => rr()))
      }))
    }

    function xd(rr) {
      return "undefined" !== typeof window[rr]
    }

    function Vd(rr) {
      return Boolean("undefined" !== typeof window[rr] && window[rr].prototype && "insertRule" in window[rr].prototype && "deleteRule" in window[rr].prototype)
    }
    class Zd {
      constructor(rr) {
        Vr(this, "iframeIdToRemoteIdMap", new WeakMap), Vr(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = rr
      }
      getId(rr, Wr, or, mr) {
        const xr = or || this.getIdToRemoteIdMap(rr),
          Vr = mr || this.getRemoteIdToIdMap(rr);
        let Zr = xr.get(Wr);
        return Zr || (Zr = this.generateIdFn(), xr.set(Wr, Zr), Vr.set(Zr, Wr)), Zr
      }
      getIds(rr, Wr) {
        const or = this.getIdToRemoteIdMap(rr),
          mr = this.getRemoteIdToIdMap(rr);
        return Wr.map((Wr => this.getId(rr, Wr, or, mr)))
      }
      getRemoteId(rr, Wr, or) {
        const mr = or || this.getRemoteIdToIdMap(rr);
        if ("number" !== typeof Wr) return Wr;
        const xr = mr.get(Wr);
        return xr || -1
      }
      getRemoteIds(rr, Wr) {
        const or = this.getRemoteIdToIdMap(rr);
        return Wr.map((Wr => this.getRemoteId(rr, Wr, or)))
      }
      reset(rr) {
        if (!rr) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(rr), this.iframeRemoteIdToIdMap.delete(rr)
      }
      getIdToRemoteIdMap(rr) {
        let Wr = this.iframeIdToRemoteIdMap.get(rr);
        return Wr || (Wr = new Map, this.iframeIdToRemoteIdMap.set(rr, Wr)), Wr
      }
      getRemoteIdToIdMap(rr) {
        let Wr = this.iframeRemoteIdToIdMap.get(rr);
        return Wr || (Wr = new Map, this.iframeRemoteIdToIdMap.set(rr, Wr)), Wr
      }
    }
    class dd {
      constructor(rr) {
        Vr(this, "iframes", new WeakMap), Vr(this, "crossOriginIframeMap", new WeakMap), Vr(this, "crossOriginIframeMirror", new Zd(ur)), Vr(this, "crossOriginIframeStyleMirror"), Vr(this, "crossOriginIframeRootIdMap", new WeakMap), Vr(this, "mirror"), Vr(this, "mutationCb"), Vr(this, "wrappedEmit"), Vr(this, "loadListener"), Vr(this, "stylesheetManager"), Vr(this, "recordCrossOriginIframes"), this.mutationCb = rr.mutationCb, this.wrappedEmit = rr.wrappedEmit, this.stylesheetManager = rr.stylesheetManager, this.recordCrossOriginIframes = rr.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Zd(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = rr.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(rr) {
        this.iframes.set(rr, !0), rr.contentWindow && this.crossOriginIframeMap.set(rr.contentWindow, rr)
      }
      addLoadListener(rr) {
        this.loadListener = rr
      }
      attachIframe(rr, Wr) {
        var or, mr;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(rr),
            nextId: null,
            node: Wr
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (or = rr.contentWindow) || or.addEventListener("message", this.handleMessage.bind(this))), null == (mr = this.loadListener) || mr.call(this, rr), rr.contentDocument && rr.contentDocument.adoptedStyleSheets && rr.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(rr.contentDocument.adoptedStyleSheets, this.mirror.getId(rr.contentDocument))
      }
      handleMessage(rr) {
        const Wr = rr;
        if ("rrweb" !== Wr.data.type || Wr.origin !== Wr.data.origin) return;
        if (!rr.source) return;
        const or = this.crossOriginIframeMap.get(rr.source);
        if (!or) return;
        const mr = this.transformCrossOriginEvent(or, Wr.data.event);
        mr && this.wrappedEmit(mr, Wr.data.isCheckout)
      }
      transformCrossOriginEvent(rr, Wr) {
        var or;
        switch (Wr.type) {
          case OZ.FullSnapshot: {
            this.crossOriginIframeMirror.reset(rr), this.crossOriginIframeStyleMirror.reset(rr), this.replaceIdOnNode(Wr.data.node, rr);
            const or = Wr.data.node.id;
            return this.crossOriginIframeRootIdMap.set(rr, or), this.patchRootIdOnNode(Wr.data.node, or), {
              timestamp: Wr.timestamp,
              type: OZ.IncrementalSnapshot,
              data: {
                source: kZ.Mutation,
                adds: [{
                  parentId: this.mirror.getId(rr),
                  nextId: null,
                  node: Wr.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case OZ.Meta:
          case OZ.Load:
          case OZ.DomContentLoaded:
            return !1;
          case OZ.Plugin:
            return Wr;
          case OZ.Custom:
            return this.replaceIds(Wr.data.payload, rr, ["id", "parentId", "previousId", "nextId"]), Wr;
          case OZ.IncrementalSnapshot:
            switch (Wr.data.source) {
              case kZ.Mutation:
                return Wr.data.adds.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Wr.node, rr);
                  const or = this.crossOriginIframeRootIdMap.get(rr);
                  or && this.patchRootIdOnNode(Wr.node, or)
                })), Wr.data.removes.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["parentId", "id"])
                })), Wr.data.attributes.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["id"])
                })), Wr.data.texts.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["id"])
                })), Wr;
              case kZ.Drag:
              case kZ.TouchMove:
              case kZ.MouseMove:
                return Wr.data.positions.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["id"])
                })), Wr;
              case kZ.ViewportResize:
                return !1;
              case kZ.MediaInteraction:
              case kZ.MouseInteraction:
              case kZ.Scroll:
              case kZ.CanvasMutation:
              case kZ.Input:
                return this.replaceIds(Wr.data, rr, ["id"]), Wr;
              case kZ.StyleSheetRule:
              case kZ.StyleDeclaration:
                return this.replaceIds(Wr.data, rr, ["id"]), this.replaceStyleIds(Wr.data, rr, ["styleId"]), Wr;
              case kZ.Font:
                return Wr;
              case kZ.Selection:
                return Wr.data.zS.forEach((Wr => {
                  this.replaceIds(Wr, rr, ["start", "end"])
                })), Wr;
              case kZ.AdoptedStyleSheet:
                return this.replaceIds(Wr.data, rr, ["id"]), this.replaceStyleIds(Wr.data, rr, ["styleIds"]), null == (or = Wr.data.styles) || or.forEach((Wr => {
                  this.replaceStyleIds(Wr, rr, ["styleId"])
                })), Wr
            }
        }
        return !1
      }
      replace(rr, Wr, or, mr) {
        for (const xr of mr)(Array.isArray(Wr[xr]) || "number" === typeof Wr[xr]) && (Array.isArray(Wr[xr]) ? Wr[xr] = rr.getIds(or, Wr[xr]) : Wr[xr] = rr.getId(or, Wr[xr]));
        return Wr
      }
      replaceIds(rr, Wr, or) {
        return this.replace(this.crossOriginIframeMirror, rr, Wr, or)
      }
      replaceStyleIds(rr, Wr, or) {
        return this.replace(this.crossOriginIframeStyleMirror, rr, Wr, or)
      }
      replaceIdOnNode(rr, Wr) {
        this.replaceIds(rr, Wr, ["id", "rootId"]), "childNodes" in rr && rr.childNodes.forEach((rr => {
          this.replaceIdOnNode(rr, Wr)
        }))
      }
      patchRootIdOnNode(rr, Wr) {
        rr.type === eZ.Document || rr.rootId || (rr.rootId = Wr), "childNodes" in rr && rr.childNodes.forEach((rr => {
          this.patchRootIdOnNode(rr, Wr)
        }))
      }
    }
    class Rd {
      constructor(rr) {
        Vr(this, "shadowDoms", new WeakSet), Vr(this, "mutationCb"), Vr(this, "scrollCb"), Vr(this, "bypassOptions"), Vr(this, "mirror"), Vr(this, "restoreHandlers", []), this.mutationCb = rr.mutationCb, this.scrollCb = rr.scrollCb, this.bypassOptions = rr.bypassOptions, this.mirror = rr.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(rr, Wr) {
        if (!lr(rr)) return;
        if (this.shadowDoms.has(rr)) return;
        this.shadowDoms.add(rr);
        const [or] = sZ({
          ...this.bypassOptions,
          doc: Wr,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, rr);
        this.restoreHandlers.push((() => or.disconnect())), this.restoreHandlers.push(iZ({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: rr,
          mirror: this.mirror
        })), setTimeout((() => {
          rr.adoptedStyleSheets && rr.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(rr.adoptedStyleSheets, this.mirror.getId(rZ.host(rr))), this.restoreHandlers.push(od({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, rr))
        }), 0)
      }
      observeAttachShadow(rr) {
        rr.contentWindow && rr.contentDocument && this.patchAttachShadow(rr.contentWindow.Element, rr.contentDocument)
      }
      patchAttachShadow(rr, Wr) {
        const or = this;
        this.restoreHandlers.push(jV(rr.prototype, "attachShadow", (function(rr) {
          return function(mr) {
            const xr = rr.call(this, mr),
              Vr = rZ.shadowRoot(this);
            return Vr && wZ(this) && or.addShadowRoot(Vr, Wr), xr
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((rr => {
          try {
            rr()
          } catch (Wr) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var gd = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", Xd = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), nd = 0; nd < 64; nd++) Xd[gd.charCodeAt(nd)] = nd;
    const Sd = new Map;
    const Ed = (rr, Wr, or) => {
      if (!rr || !Ud(rr, Wr) && "object" !== typeof rr) return;
      const mr = function(rr, Wr) {
        let or = Sd.get(rr);
        return or || (or = new Map, Sd.set(rr, or)), or.has(Wr) || or.set(Wr, []), or.get(Wr)
      }(or, rr.constructor.name);
      let xr = mr.indexOf(rr);
      return -1 === xr && (xr = mr.length, mr.push(rr)), xr
    };

    function Bd(rr, Wr, or) {
      if (rr instanceof Array) return rr.map((rr => Bd(rr, Wr, or)));
      if (null === rr) return rr;
      if (rr instanceof Float32Array || rr instanceof Float64Array || rr instanceof Int32Array || rr instanceof Uint32Array || rr instanceof Uint8Array || rr instanceof Uint16Array || rr instanceof Int16Array || rr instanceof Int8Array || rr instanceof Uint8ClampedArray) {
        return {
          rr_type: rr.constructor.name,
          args: [Object.values(rr)]
        }
      }
      if (rr instanceof ArrayBuffer) {
        return {
          rr_type: rr.constructor.name,
          base64: function(rr) {
            var Wr, or = new Uint8Array(rr),
              mr = or.length,
              xr = "";
            for (Wr = 0; Wr < mr; Wr += 3) xr += gd[or[Wr] >> 2], xr += gd[(3 & or[Wr]) << 4 | or[Wr + 1] >> 4], xr += gd[(15 & or[Wr + 1]) << 2 | or[Wr + 2] >> 6], xr += gd[63 & or[Wr + 2]];
            return mr % 3 === 2 ? xr = xr.substring(0, xr.length - 1) + "=" : mr % 3 === 1 && (xr = xr.substring(0, xr.length - 2) + "=="), xr
          }(rr)
        }
      }
      if (rr instanceof DataView) {
        return {
          rr_type: rr.constructor.name,
          args: [Bd(rr.buffer, Wr, or), rr.byteOffset, rr.byteLength]
        }
      }
      if (rr instanceof HTMLImageElement) {
        const Wr = rr.constructor.name,
          {
            src: or
          } = rr;
        return {
          rr_type: Wr,
          src: or
        }
      }
      if (rr instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: rr.toDataURL()
        }
      }
      if (rr instanceof ImageData) {
        return {
          rr_type: rr.constructor.name,
          args: [Bd(rr.data, Wr, or), rr.width, rr.height]
        }
      }
      if (Ud(rr, Wr) || "object" === typeof rr) {
        return {
          rr_type: rr.constructor.name,
          index: Ed(rr, Wr, or)
        }
      }
      return rr
    }
    const Nd = (rr, Wr, or) => rr.map((rr => Bd(rr, Wr, or))),
      Ud = (rr, Wr) => {
        const or = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((rr => "function" === typeof Wr[rr]));
        return Boolean(or.find((or => rr instanceof Wr[or])))
      };

    function zd(rr, Wr, or, mr) {
      const xr = [];
      try {
        const Vr = jV(rr.HTMLCanvasElement.prototype, "getContext", (function(rr) {
          return function(xr) {
            for (var Vr = arguments.length, Zr = new Array(Vr > 1 ? Vr - 1 : 0), dr = 1; dr < Vr; dr++) Zr[dr - 1] = arguments[dr];
            if (!XZ(this, Wr, or, !0)) {
              const rr = function(rr) {
                return "experimental-webgl" === rr ? "webgl" : rr
              }(xr);
              if ("__context" in this || (this.__context = rr), mr && ["webgl", "webgl2"].includes(rr))
                if (Zr[0] && "object" === typeof Zr[0]) {
                  const rr = Zr[0];
                  rr.preserveDrawingBuffer || (rr.preserveDrawingBuffer = !0)
                } else Zr.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return rr.apply(this, [xr, ...Zr])
          }
        }));
        xr.push(Vr)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        xr.forEach((rr => rr()))
      }
    }

    function Dd(rr, Wr, or, mr, xr, Vr) {
      const Zr = [],
        dr = Object.getOwnPropertyNames(rr);
      for (const Rr of dr)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(Rr)) try {
          if ("function" !== typeof rr[Rr]) continue;
          const dr = jV(rr, Rr, (function(rr) {
            return function() {
              for (var Zr = arguments.length, dr = new Array(Zr), gr = 0; gr < Zr; gr++) dr[gr] = arguments[gr];
              const Xr = rr.apply(this, dr);
              if (Ed(Xr, Vr, this), "tagName" in this.canvas && !XZ(this.canvas, mr, xr, !0)) {
                const rr = Nd(dr, Vr, this),
                  mr = {
                    type: Wr,
                    property: Rr,
                    args: rr
                  };
                or(this.canvas, mr)
              }
              return Xr
            }
          }));
          Zr.push(dr)
        } catch {
          const mr = VZ(rr, Rr, {
            set(rr) {
              or(this.canvas, {
                type: Wr,
                property: Rr,
                args: [rr],
                setter: !0
              })
            }
          });
          Zr.push(mr)
        }
      return Zr
    }
    const pd = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      Kd = "undefined" !== typeof self && self.Blob && new Blob([pd], {
        type: "text/javascript;charset=utf-8"
      });

    function Ld(rr) {
      let Wr;
      try {
        if (Wr = Kd && (self.URL || self.webkitURL).createObjectURL(Kd), !Wr) throw "";
        const or = new Worker(Wr, {
          name: null == rr ? void 0 : rr.name
        });
        return or.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Wr)
        })), or
      } catch (or) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(pd), {
          name: null == rr ? void 0 : rr.name
        })
      } finally {
        Wr && (self.URL || self.webkitURL).revokeObjectURL(Wr)
      }
    }
    class ld {
      constructor(rr) {
        Vr(this, "pendingCanvasMutations", new Map), Vr(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Vr(this, "mirror"), Vr(this, "mutationCb"), Vr(this, "resetObservers"), Vr(this, "frozen", !1), Vr(this, "locked", !1), Vr(this, "processMutation", ((rr, Wr) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(rr) || this.pendingCanvasMutations.set(rr, []), this.pendingCanvasMutations.get(rr).push(Wr)
        }));
        const {
          sampling: Wr = "all",
          win: or,
          blockClass: mr,
          blockSelector: xr,
          recordCanvas: Zr,
          dataURLOptions: dr
        } = rr;
        this.mutationCb = rr.mutationCb, this.mirror = rr.mirror, Zr && "all" === Wr && this.initCanvasMutationObserver(or, mr, xr), Zr && "number" === typeof Wr && this.initCanvasFPSObserver(Wr, or, mr, xr, {
          dataURLOptions: dr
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
      initCanvasFPSObserver(rr, Wr, or, mr, xr) {
        const Vr = zd(Wr, or, mr, !0),
          Zr = new Map,
          dr = new Ld;
        dr.onmessage = rr => {
          const {
            id: Wr
          } = rr.data;
          if (Zr.set(Wr, !1), !("base64" in rr.data)) return;
          const {
            base64: or,
            type: mr,
            width: xr,
            height: Vr
          } = rr.data;
          this.mutationCb({
            id: Wr,
            type: bZ["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, xr, Vr]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: or
                  }],
                  type: mr
                }]
              }, 0, 0]
            }]
          })
        };
        const Rr = 1e3 / rr;
        let gr, Xr = 0;
        const nr = rr => {
          Xr && rr - Xr < Rr || (Xr = rr, (() => {
            const rr = [];
            return Wr.document.querySelectorAll("canvas").forEach((Wr => {
              XZ(Wr, or, mr, !0) || rr.push(Wr)
            })), rr
          })().forEach((async rr => {
            var Wr;
            const or = this.mirror.getId(rr);
            if (Zr.get(or)) return;
            if (0 === rr.width || 0 === rr.height) return;
            if (Zr.set(or, !0), ["webgl", "webgl2"].includes(rr.__context)) {
              const or = rr.getContext(rr.__context);
              !1 === (null == (Wr = null == or ? void 0 : or.getContextAttributes()) ? void 0 : Wr.preserveDrawingBuffer) && or.clear(or.COLOR_BUFFER_BIT)
            }
            const mr = await createImageBitmap(rr);
            dr.postMessage({
              id: or,
              bitmap: mr,
              width: rr.width,
              height: rr.height,
              dataURLOptions: xr.dataURLOptions
            }, [mr])
          }))), gr = requestAnimationFrame(nr)
        };
        gr = requestAnimationFrame(nr), this.resetObservers = () => {
          Vr(), cancelAnimationFrame(gr)
        }
      }
      initCanvasMutationObserver(rr, Wr, or) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const mr = zd(rr, Wr, or, !1),
          xr = function(rr, Wr, or, mr) {
            const xr = [],
              Vr = Object.getOwnPropertyNames(Wr.CanvasRenderingContext2D.prototype);
            for (const Zr of Vr) try {
              if ("function" !== typeof Wr.CanvasRenderingContext2D.prototype[Zr]) continue;
              const Vr = jV(Wr.CanvasRenderingContext2D.prototype, Zr, (function(xr) {
                return function() {
                  for (var Vr = arguments.length, dr = new Array(Vr), Rr = 0; Rr < Vr; Rr++) dr[Rr] = arguments[Rr];
                  return XZ(this.canvas, or, mr, !0) || setTimeout((() => {
                    const or = Nd(dr, Wr, this);
                    rr(this.canvas, {
                      type: bZ["2D"],
                      property: Zr,
                      args: or
                    })
                  }), 0), xr.apply(this, dr)
                }
              }));
              xr.push(Vr)
            } catch {
              const or = VZ(Wr.CanvasRenderingContext2D.prototype, Zr, {
                set(Wr) {
                  rr(this.canvas, {
                    type: bZ["2D"],
                    property: Zr,
                    args: [Wr],
                    setter: !0
                  })
                }
              });
              xr.push(or)
            }
            return () => {
              xr.forEach((rr => rr()))
            }
          }(this.processMutation.bind(this), rr, Wr, or),
          Vr = function(rr, Wr, or, mr) {
            const xr = [];
            return "undefined" !== typeof Wr.WebGLRenderingContext && xr.push(...Dd(Wr.WebGLRenderingContext.prototype, bZ.WebGL, rr, or, mr, Wr)), "undefined" !== typeof Wr.WebGL2RenderingContext && xr.push(...Dd(Wr.WebGL2RenderingContext.prototype, bZ.WebGL2, rr, or, mr, Wr)), () => {
              xr.forEach((rr => rr()))
            }
          }(this.processMutation.bind(this), rr, Wr, or);
        this.resetObservers = () => {
          mr(), xr(), Vr()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const rr = Wr => {
          this.rafStamps.latestId = Wr, requestAnimationFrame(rr)
        };
        requestAnimationFrame(rr)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((rr, Wr) => {
          const or = this.mirror.getId(Wr);
          this.flushPendingCanvasMutationFor(Wr, or)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(rr, Wr) {
        if (this.frozen || this.locked) return;
        const or = this.pendingCanvasMutations.get(rr);
        if (!or || -1 === Wr) return;
        const mr = or.map((rr => {
            const {
              type: Wr,
              ...or
            } = rr;
            return or
          })),
          {
            type: xr
          } = or[0];
        this.mutationCb({
          id: Wr,
          type: xr,
          commands: mr
        }), this.pendingCanvasMutations.delete(rr)
      }
    }
    class Qd {
      constructor(rr) {
        Vr(this, "trackedLinkElements", new WeakSet), Vr(this, "mutationCb"), Vr(this, "adoptedStyleSheetCb"), Vr(this, "styleMirror", new aZ), this.mutationCb = rr.mutationCb, this.adoptedStyleSheetCb = rr.adoptedStyleSheetCb
      }
      attachLinkElement(rr, Wr) {
        "_cssText" in Wr.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Wr.id,
            attributes: Wr.attributes
          }]
        }), this.trackLinkElement(rr)
      }
      trackLinkElement(rr) {
        this.trackedLinkElements.has(rr) || (this.trackedLinkElements.add(rr), this.trackStylesheetInLinkElement(rr))
      }
      adoptStyleSheets(rr, Wr) {
        if (0 === rr.length) return;
        const or = {
            id: Wr,
            styleIds: []
          },
          mr = [];
        for (const xr of rr) {
          let rr;
          this.styleMirror.has(xr) ? rr = this.styleMirror.getId(xr) : (rr = this.styleMirror.add(xr), mr.push({
            styleId: rr,
            rules: Array.from(xr.rules || CSSRule, ((rr, Wr) => ({
              rule: Fr(rr, xr.href),
              index: Wr
            })))
          })), or.styleIds.push(rr)
        }
        mr.length > 0 && (or.styles = mr), this.adoptedStyleSheetCb(or)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(rr) {}
    }
    class Fd {
      constructor() {
        Vr(this, "nodeMap", new WeakMap), Vr(this, "active", !1)
      }
      inOtherBuffer(rr, Wr) {
        const or = this.nodeMap.get(rr);
        return or && Array.from(or).some((rr => rr !== Wr))
      }
      add(rr, Wr) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(rr, (this.nodeMap.get(rr) || new Set).add(Wr))
      }
      destroy() {}
    }
    let Cd, Ad, fd, wd = !1;
    try {
      if (2 !== Array.from([1], (rr => 2 * rr))[0]) {
        const rr = document.createElement("iframe");
        document.body.appendChild(rr), Array.from = (null == (mr = rr.contentWindow) ? void 0 : mr.Array.from) || Array.from, document.body.removeChild(rr)
      }
    } catch (UR) {
      console.debug("Unable to override Array.from", UR)
    }
    const Od = Cr();

    function kd() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Wr,
        checkoutEveryNms: or,
        checkoutEveryNth: mr,
        blockClass: xr = "rr-block",
        blockSelector: Vr = null,
        ignoreClass: Zr = "rr-ignore",
        ignoreSelector: dr = null,
        maskTextClass: Rr = "rr-mask",
        maskTextSelector: gr = null,
        inlineStylesheet: Xr = !0,
        maskAllInputs: nr,
        maskInputOptions: Sr,
        slimDOMOptions: Er,
        maskInputFn: Br,
        maskTextFn: Nr,
        hooks: Ur,
        packFn: zr,
        sampling: Dr = {},
        dataURLOptions: pr = {},
        mousemoveWait: Kr,
        recordDOM: Lr = !0,
        recordCanvas: lr = !1,
        recordCrossOriginIframes: Qr = !1,
        recordAfter: Fr = ("DOMContentLoaded" === rr.recordAfter ? rr.recordAfter : "load"),
        userTriggeredOnInput: Cr = !1,
        collectFonts: Ar = !1,
        inlineImages: fr = !1,
        plugins: wr,
        keepIframeSrcFn: Or = () => !1,
        ignoreCSSAttributes: kr = new Set([]),
        errorHandler: hr
      } = rr;
      HZ = hr;
      const cr = !Qr || window.parent === window;
      let br = !1;
      if (!cr) try {
        window.parent.document && (br = !1)
      } catch (sr) {
        br = !0
      }
      if (cr && !Wr) throw new Error("emit function is required");
      if (!cr && !br) return () => {};
      void 0 !== Kr && void 0 === Dr.mousemove && (Dr.mousemove = Kr), Od.reset();
      const Gr = !0 === nr ? {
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
        } : void 0 !== Sr ? Sr : {
          password: !0
        },
        tr = dW(Er);
      let er;
      NZ();
      let Ir = 0;
      const vr = rr => {
        for (const Wr of wr || []) Wr.eventProcessor && (rr = Wr.eventProcessor(rr));
        return zr && !br && (rr = zr(rr)), rr
      };
      Cd = (rr, xr) => {
        var Vr;
        const Zr = rr;
        if (Zr.timestamp = PV(), !(null == (Vr = TZ[0]) ? void 0 : Vr.isFrozen()) || Zr.type === OZ.FullSnapshot || Zr.type === OZ.IncrementalSnapshot && Zr.data.source === kZ.Mutation || TZ.forEach((rr => rr.unfreeze())), cr) null == Wr || Wr(vr(Zr), xr);
        else if (br) {
          const rr = {
            type: "rrweb",
            event: vr(Zr),
            origin: window.location.origin,
            isCheckout: xr
          };
          window.parent.postMessage(rr, "*")
        }
        if (Zr.type === OZ.FullSnapshot) er = Zr, Ir = 0;
        else if (Zr.type === OZ.IncrementalSnapshot) {
          if (Zr.data.source === kZ.Mutation && Zr.data.isAttachIframe) return;
          Ir++;
          const rr = mr && Ir >= mr,
            Wr = or && Zr.timestamp - er.timestamp > or;
          (rr || Wr) && Ad(!0)
        }
      };
      const Mr = rr => {
          Cd({
            type: OZ.IncrementalSnapshot,
            data: {
              source: kZ.Mutation,
              ...rr
            }
          })
        },
        Jr = rr => Cd({
          type: OZ.IncrementalSnapshot,
          data: {
            source: kZ.Scroll,
            ...rr
          }
        }),
        qr = rr => Cd({
          type: OZ.IncrementalSnapshot,
          data: {
            source: kZ.CanvasMutation,
            ...rr
          }
        }),
        Hr = new Qd({
          mutationCb: Mr,
          adoptedStyleSheetCb: rr => Cd({
            type: OZ.IncrementalSnapshot,
            data: {
              source: kZ.AdoptedStyleSheet,
              ...rr
            }
          })
        }),
        ur = new dd({
          mirror: Od,
          mutationCb: Mr,
          stylesheetManager: Hr,
          recordCrossOriginIframes: Qr,
          wrappedEmit: Cd
        });
      for (const ar of wr || []) ar.getMirror && ar.getMirror({
        nodeMirror: Od,
        crossOriginIframeMirror: ur.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: ur.crossOriginIframeStyleMirror
      });
      const Tr = new Fd;
      fd = new ld({
        recordCanvas: lr,
        mutationCb: qr,
        win: window,
        blockClass: xr,
        blockSelector: Vr,
        mirror: Od,
        sampling: Dr.canvas,
        dataURLOptions: pr
      });
      const Yr = new Rd({
        mutationCb: Mr,
        scrollCb: Jr,
        bypassOptions: {
          blockClass: xr,
          blockSelector: Vr,
          maskTextClass: Rr,
          maskTextSelector: gr,
          inlineStylesheet: Xr,
          maskInputOptions: Gr,
          dataURLOptions: pr,
          maskTextFn: Nr,
          maskInputFn: Br,
          recordCanvas: lr,
          inlineImages: fr,
          sampling: Dr,
          slimDOMOptions: tr,
          iframeManager: ur,
          stylesheetManager: Hr,
          canvasManager: fd,
          keepIframeSrcFn: Or,
          processedNodeManager: Tr
        },
        mirror: Od
      });
      Ad = function() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Lr) return;
        Cd({
          type: OZ.Meta,
          data: {
            href: window.location.href,
            width: RZ(),
            height: dZ()
          }
        }, rr), Hr.reset(), Yr.init(), TZ.forEach((rr => rr.lock()));
        const Wr = function(rr, Wr) {
          const {
            mirror: or = new ar,
            blockClass: mr = "rr-block",
            blockSelector: xr = null,
            maskTextClass: Vr = "rr-mask",
            maskTextSelector: Zr = null,
            inlineStylesheet: dr = !0,
            inlineImages: Rr = !1,
            recordCanvas: gr = !1,
            maskAllInputs: Xr = !1,
            maskTextFn: nr,
            maskInputFn: Sr,
            slimDOM: Er = !1,
            dataURLOptions: Br,
            preserveWhiteSpace: Nr,
            onSerialize: Ur,
            onIframeLoad: zr,
            iframeLoadTimeout: Dr,
            onStylesheetLoad: pr,
            stylesheetLoadTimeout: Kr,
            keepIframeSrcFn: Lr = () => !1
          } = Wr;
          return RW(rr, {
            doc: rr,
            mirror: or,
            blockClass: mr,
            blockSelector: xr,
            maskTextClass: Vr,
            maskTextSelector: Zr,
            skipChild: !1,
            inlineStylesheet: dr,
            maskInputOptions: !0 === Xr ? {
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
            } : !1 === Xr ? {
              password: !0
            } : Xr,
            maskTextFn: nr,
            maskInputFn: Sr,
            slimDOMOptions: dW(Er),
            dataURLOptions: Br,
            inlineImages: Rr,
            recordCanvas: gr,
            preserveWhiteSpace: Nr,
            onSerialize: Ur,
            onIframeLoad: zr,
            iframeLoadTimeout: Dr,
            onStylesheetLoad: pr,
            stylesheetLoadTimeout: Kr,
            keepIframeSrcFn: Lr,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Od,
          blockClass: xr,
          blockSelector: Vr,
          maskTextClass: Rr,
          maskTextSelector: gr,
          inlineStylesheet: Xr,
          maskAllInputs: Gr,
          maskTextFn: Nr,
          maskInputFn: Br,
          slimDOM: tr,
          dataURLOptions: pr,
          recordCanvas: lr,
          inlineImages: fr,
          onSerialize: rr => {
            DZ(rr, Od) && ur.addIframe(rr), pZ(rr, Od) && Hr.trackLinkElement(rr), LZ(rr) && Yr.addShadowRoot(rZ.shadowRoot(rr), document)
          },
          onIframeLoad: (rr, Wr) => {
            ur.attachIframe(rr, Wr), Yr.observeAttachShadow(rr)
          },
          onStylesheetLoad: (rr, Wr) => {
            Hr.attachLinkElement(rr, Wr)
          },
          keepIframeSrcFn: Or
        });
        if (!Wr) return console.warn("Failed to snapshot the document");
        Cd({
          type: OZ.FullSnapshot,
          data: {
            node: Wr,
            initialOffset: ZZ(window)
          }
        }, rr), TZ.forEach((rr => rr.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Hr.adoptStyleSheets(document.adoptedStyleSheets, Od.getId(document))
      };
      try {
        const rr = [],
          Wr = rr => {
            var Wr;
            return uZ(md)({
              mutationCb: Mr,
              mousemoveCb: (rr, Wr) => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: Wr,
                  positions: rr
                }
              }),
              mouseInteractionCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.MouseInteraction,
                  ...rr
                }
              }),
              scrollCb: Jr,
              viewportResizeCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.ViewportResize,
                  ...rr
                }
              }),
              inputCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.Input,
                  ...rr
                }
              }),
              mediaInteractionCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.MediaInteraction,
                  ...rr
                }
              }),
              styleSheetRuleCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.StyleSheetRule,
                  ...rr
                }
              }),
              styleDeclarationCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.StyleDeclaration,
                  ...rr
                }
              }),
              canvasMutationCb: qr,
              fontCb: rr => Cd({
                type: OZ.IncrementalSnapshot,
                data: {
                  source: kZ.Font,
                  ...rr
                }
              }),
              selectionCb: rr => {
                Cd({
                  type: OZ.IncrementalSnapshot,
                  data: {
                    source: kZ.Selection,
                    ...rr
                  }
                })
              },
              customElementCb: rr => {
                Cd({
                  type: OZ.IncrementalSnapshot,
                  data: {
                    source: kZ.CustomElement,
                    ...rr
                  }
                })
              },
              blockClass: xr,
              ignoreClass: Zr,
              ignoreSelector: dr,
              maskTextClass: Rr,
              maskTextSelector: gr,
              maskInputOptions: Gr,
              inlineStylesheet: Xr,
              sampling: Dr,
              recordDOM: Lr,
              recordCanvas: lr,
              inlineImages: fr,
              userTriggeredOnInput: Cr,
              collectFonts: Ar,
              doc: rr,
              maskInputFn: Br,
              maskTextFn: Nr,
              keepIframeSrcFn: Or,
              blockSelector: Vr,
              slimDOMOptions: tr,
              dataURLOptions: pr,
              mirror: Od,
              iframeManager: ur,
              stylesheetManager: Hr,
              shadowDomManager: Yr,
              processedNodeManager: Tr,
              canvasManager: fd,
              ignoreCSSAttributes: kr,
              plugins: (null == (Wr = null == wr ? void 0 : wr.filter((rr => rr.observer))) ? void 0 : Wr.map((rr => ({
                observer: rr.observer,
                options: rr.options,
                callback: Wr => Cd({
                  type: OZ.Plugin,
                  data: {
                    plugin: rr.name,
                    payload: Wr
                  }
                })
              })))) || []
            }, Ur)
          };
        ur.addLoadListener((or => {
          try {
            rr.push(Wr(or.contentDocument))
          } catch (mr) {
            console.warn(mr)
          }
        }));
        const or = () => {
          Ad(), rr.push(Wr(document)), wd = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? or() : (rr.push(WZ("DOMContentLoaded", (() => {
          Cd({
            type: OZ.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Fr && or()
        }))), rr.push(WZ("load", (() => {
          Cd({
            type: OZ.Load,
            data: {}
          }), "load" === Fr && or()
        }), window))), () => {
          rr.forEach((rr => {
            try {
              rr()
            } catch (Wr) {
              String(Wr).toLowerCase().includes("cross-origin") || console.warn(Wr)
            }
          })), Tr.destroy(), wd = !1, HZ = void 0
        }
      } catch (yr) {
        console.warn(yr)
      }
    }

    function hd() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Wr.documentElement.style && !0 !== rr.__forceSmoothScrollPolyfill__) return;
      const or = rr.HTMLElement || rr.Element,
        mr = {
          scroll: rr.scroll || rr.scrollTo,
          scrollBy: rr.scrollBy,
          elementScroll: or.prototype.scroll || dr,
          scrollIntoView: or.prototype.scrollIntoView
        },
        xr = rr.performance && rr.performance.now ? rr.performance.now.bind(rr.performance) : Date.now;
      const Vr = (Zr = rr.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Zr) ? 1 : 0);
      var Zr;

      function dr(rr, Wr) {
        this.scrollLeft = rr, this.scrollTop = Wr
      }

      function Rr(rr) {
        if (null === rr || "object" !== typeof rr || void 0 === rr.behavior || "auto" === rr.behavior || "instant" === rr.behavior) return !0;
        if ("object" === typeof rr && "smooth" === rr.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + rr.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function gr(rr, Wr) {
        return "Y" === Wr ? rr.clientHeight + Vr < rr.scrollHeight : "X" === Wr ? rr.clientWidth + Vr < rr.scrollWidth : void 0
      }

      function Xr(Wr, or) {
        const mr = rr.getComputedStyle(Wr, null)["overflow" + or];
        return "auto" === mr || "scroll" === mr
      }

      function nr(rr) {
        const Wr = gr(rr, "Y") && Xr(rr, "Y"),
          or = gr(rr, "X") && Xr(rr, "X");
        return Wr || or
      }

      function Sr(Wr) {
        let or, mr, Vr, Zr = (xr() - Wr.startTime) / 468;
        var dr;
        Zr = Zr > 1 ? 1 : Zr, dr = Zr, or = .5 * (1 - Math.cos(Math.PI * dr)), mr = Wr.startX + (Wr.x - Wr.startX) * or, Vr = Wr.startY + (Wr.y - Wr.startY) * or, Wr.method.call(Wr.scrollable, mr, Vr), mr === Wr.x && Vr === Wr.y || rr.requestAnimationFrame(Sr.bind(rr, Wr))
      }

      function Er(or, Vr, Zr) {
        let Rr, gr, Xr, nr;
        const Er = xr();
        or === Wr.body ? (Rr = rr, gr = rr.scrollX || rr.pageXOffset, Xr = rr.scrollY || rr.pageYOffset, nr = mr.scroll) : (Rr = or, gr = or.scrollLeft, Xr = or.scrollTop, nr = dr), Sr({
          scrollable: Rr,
          method: nr,
          startTime: Er,
          startX: gr,
          startY: Xr,
          x: Vr,
          y: Zr
        })
      }
      rr.scroll = rr.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== Rr(arguments[0]) ? Er.call(rr, Wr.body, void 0 !== arguments[0].left ? ~~arguments[0].left : rr.scrollX || rr.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : rr.scrollY || rr.pageYOffset) : mr.scroll.call(rr, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : rr.scrollX || rr.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : rr.scrollY || rr.pageYOffset))
      }, rr.scrollBy = function() {
        void 0 !== arguments[0] && (Rr(arguments[0]) ? mr.scrollBy.call(rr, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Er.call(rr, Wr.body, ~~arguments[0].left + (rr.scrollX || rr.pageXOffset), ~~arguments[0].top + (rr.scrollY || rr.pageYOffset)))
      }, or.prototype.scroll = or.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === Rr(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void mr.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const rr = arguments[0].left,
          Wr = arguments[0].top;
        Er.call(this, this, "undefined" === typeof rr ? this.scrollLeft : ~~rr, "undefined" === typeof Wr ? this.scrollTop : ~~Wr)
      }, or.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== Rr(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : mr.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, or.prototype.scrollIntoView = function() {
        if (!0 === Rr(arguments[0])) return void mr.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const or = function(rr) {
            for (; rr !== Wr.body && !1 === nr(rr);) rr = rr.parentNode || rr.host;
            return rr
          }(this),
          xr = or.getBoundingClientRect(),
          Vr = this.getBoundingClientRect();
        or !== Wr.body ? (Er.call(this, or, or.scrollLeft + Vr.left - xr.left, or.scrollTop + Vr.top - xr.top), "fixed" !== rr.getComputedStyle(or).position && rr.scrollBy({
          left: xr.left,
          top: xr.top,
          behavior: "smooth"
        })) : rr.scrollBy({
          left: Vr.left,
          top: Vr.top,
          behavior: "smooth"
        })
      }
    }
    kd.addCustomEvent = (rr, Wr) => {
      if (!wd) throw new Error("please add custom event after start recording");
      Cd({
        type: OZ.Custom,
        data: {
          tag: rr,
          payload: Wr
        }
      })
    }, kd.freezePage = () => {
      TZ.forEach((rr => rr.freeze()))
    }, kd.takeFullSnapshot = rr => {
      if (!wd) throw new Error("please take full snapshot after start recording");
      Ad(rr)
    }, kd.mirror = Od;
    class cd {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Wr = arguments.length > 1 ? arguments[1] : void 0;
        Vr(this, "timeOffset", 0), Vr(this, "speed"), Vr(this, "actions"), Vr(this, "raf", null), Vr(this, "lastTimestamp"), this.actions = rr, this.speed = Wr.speed
      }
      addAction(rr) {
        const Wr = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= rr.delay) this.actions.push(rr);
        else {
          const Wr = this.findActionIndex(rr);
          this.actions.splice(Wr, 0, rr)
        }
        Wr && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const rr = performance.now();
        for (this.timeOffset += (rr - this.lastTimestamp) * this.speed, this.lastTimestamp = rr; this.actions.length;) {
          const rr = this.actions[0];
          if (!(this.timeOffset >= rr.delay)) break;
          this.actions.shift(), rr.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(rr) {
        this.speed = rr
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(rr) {
        let Wr = 0,
          or = this.actions.length - 1;
        for (; Wr <= or;) {
          const mr = Math.floor((Wr + or) / 2);
          if (this.actions[mr].delay < rr.delay) Wr = mr + 1;
          else {
            if (!(this.actions[mr].delay > rr.delay)) return mr + 1;
            or = mr - 1
          }
        }
        return Wr
      }
    }

    function bd(rr, Wr) {
      if (rr.type === OZ.IncrementalSnapshot && rr.data.source === kZ.MouseMove && rr.data.positions && rr.data.positions.length) {
        const or = rr.data.positions[0].timeOffset,
          mr = rr.timestamp + or;
        return rr.delay = mr - Wr, mr - Wr
      }
      return rr.delay = rr.timestamp - Wr, rr.delay
    }

    function Gd(rr, Wr) {
      var or = "function" == typeof Symbol && rr[Symbol.iterator];
      if (!or) return rr;
      var mr, xr, Vr = or.call(rr),
        Zr = [];
      try {
        for (;
          (void 0 === Wr || Wr-- > 0) && !(mr = Vr.next()).done;) Zr.push(mr.value)
      } catch (dr) {
        xr = {
          error: dr
        }
      } finally {
        try {
          mr && !mr.done && (or = Vr.return) && or.call(Vr)
        } finally {
          if (xr) throw xr.error
        }
      }
      return Zr
    }
    var td, ed;
    (ed = td || (td = {}))[ed.NotStarted = 0] = "NotStarted", ed[ed.Running = 1] = "Running", ed[ed.Stopped = 2] = "Stopped";
    var Id = {
      type: "xstate.init"
    };

    function vd(rr) {
      return void 0 === rr ? [] : [].concat(rr)
    }

    function Md(rr) {
      return {
        type: "xstate.assign",
        assignment: rr
      }
    }

    function Jd(rr, Wr) {
      return "string" == typeof(rr = "string" == typeof rr && Wr && Wr[rr] ? Wr[rr] : rr) ? {
        type: rr
      } : "function" == typeof rr ? {
        type: rr.name,
        exec: rr
      } : rr
    }

    function qd(rr) {
      return function(Wr) {
        return rr === Wr
      }
    }

    function Hd(rr) {
      return "string" == typeof rr ? {
        type: rr
      } : rr
    }

    function ud(rr, Wr) {
      return {
        value: rr,
        context: Wr,
        actions: [],
        changed: !1,
        matches: qd(rr)
      }
    }

    function Td(rr, Wr, or) {
      var mr = Wr,
        xr = !1;
      return [rr.filter((function(rr) {
        if ("xstate.assign" === rr.type) {
          xr = !0;
          var Wr = Object.assign({}, mr);
          return "function" == typeof rr.assignment ? Wr = rr.assignment(mr, or) : Object.keys(rr.assignment).forEach((function(xr) {
            Wr[xr] = "function" == typeof rr.assignment[xr] ? rr.assignment[xr](mr, or) : rr.assignment[xr]
          })), mr = Wr, !1
        }
        return !0
      })), mr, xr]
    }

    function Yd(rr, Wr) {
      void 0 === Wr && (Wr = {});
      var or = Gd(Td(vd(rr.states[rr.initial].entry).map((function(rr) {
          return Jd(rr, Wr.actions)
        })), rr.context, Id), 2),
        mr = or[0],
        xr = or[1],
        Vr = {
          config: rr,
          _options: Wr,
          initialState: {
            value: rr.initial,
            actions: mr,
            context: xr,
            matches: qd(rr.initial)
          },
          transition: function(Wr, or) {
            var mr, xr, Zr = "string" == typeof Wr ? {
                value: Wr,
                context: rr.context
              } : Wr,
              dr = Zr.value,
              Rr = Zr.context,
              gr = Hd(or),
              Xr = rr.states[dr];
            if (Xr.on) {
              var nr = vd(Xr.on[gr.type]);
              try {
                for (var Sr = function(rr) {
                    var Wr = "function" == typeof Symbol && Symbol.iterator,
                      or = Wr && rr[Wr],
                      mr = 0;
                    if (or) return or.call(rr);
                    if (rr && "number" == typeof rr.length) return {
                      next: function() {
                        return rr && mr >= rr.length && (rr = void 0), {
                          value: rr && rr[mr++],
                          done: !rr
                        }
                      }
                    };
                    throw new TypeError(Wr ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(nr), Er = Sr.next(); !Er.done; Er = Sr.next()) {
                  var Br = Er.value;
                  if (void 0 === Br) return ud(dr, Rr);
                  var Nr = "string" == typeof Br ? {
                      target: Br
                    } : Br,
                    Ur = Nr.target,
                    zr = Nr.actions,
                    Dr = void 0 === zr ? [] : zr,
                    pr = Nr.cond,
                    Kr = void 0 === pr ? function() {
                      return !0
                    } : pr,
                    Lr = void 0 === Ur,
                    lr = null != Ur ? Ur : dr,
                    Qr = rr.states[lr];
                  if (Kr(Rr, gr)) {
                    var Fr = Gd(Td((Lr ? vd(Dr) : [].concat(Xr.exit, Dr, Qr.entry).filter((function(rr) {
                        return rr
                      }))).map((function(rr) {
                        return Jd(rr, Vr._options.actions)
                      })), Rr, gr), 3),
                      ar = Fr[0],
                      Cr = Fr[1],
                      Ar = Fr[2],
                      fr = null != Ur ? Ur : dr;
                    return {
                      value: fr,
                      context: Cr,
                      actions: ar,
                      changed: Ur !== dr || ar.length > 0 || Ar,
                      matches: qd(fr)
                    }
                  }
                }
              } catch (ed) {
                mr = {
                  error: ed
                }
              } finally {
                try {
                  Er && !Er.done && (xr = Sr.return) && xr.call(Sr)
                } finally {
                  if (mr) throw mr.error
                }
              }
            }
            return ud(dr, Rr)
          }
        };
      return Vr
    }
    var sd = function(rr, Wr) {
      return rr.actions.forEach((function(or) {
        var mr = or.exec;
        return mr && mr(rr.context, Wr)
      }))
    };

    function yd(rr) {
      var Wr = rr.initialState,
        or = td.NotStarted,
        mr = new Set,
        xr = {
          _machine: rr,
          send: function(xr) {
            or === td.Running && (Wr = rr.transition(Wr, xr), sd(Wr, Hd(xr)), mr.forEach((function(rr) {
              return rr(Wr)
            })))
          },
          subscribe: function(rr) {
            return mr.add(rr), rr(Wr), {
              unsubscribe: function() {
                return mr.delete(rr)
              }
            }
          },
          start: function(mr) {
            if (mr) {
              var Vr = "object" == typeof mr ? mr : {
                context: rr.config.context,
                value: mr
              };
              Wr = {
                value: Vr.value,
                actions: [],
                context: Vr.context,
                matches: qd(Vr.value)
              }
            }
            return or = td.Running, sd(Wr, Id), xr
          },
          stop: function() {
            return or = td.Stopped, mr.clear(), xr
          },
          get state() {
            return Wr
          },
          get status() {
            return or
          }
        };
      return xr
    }

    function Pd(rr, Wr) {
      let {
        getCastFn: or,
        applyEventsSynchronously: mr,
        emitter: xr
      } = Wr;
      return yd(Yd({
        id: "player",
        context: rr,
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
          castEvent: Md({
            lastPlayedEvent: (rr, Wr) => "CAST_EVENT" === Wr.type ? Wr.payload.event : rr.lastPlayedEvent
          }),
          recordTimeOffset: Md(((rr, Wr) => {
            let or = rr.timeOffset;
            return "payload" in Wr && "timeOffset" in Wr.payload && (or = Wr.payload.timeOffset), {
              ...rr,
              timeOffset: or,
              baselineTime: rr.events[0].timestamp + or
            }
          })),
          play(rr) {
            var Wr;
            const {
              timer: Vr,
              events: Zr,
              baselineTime: dr,
              lastPlayedEvent: Rr
            } = rr;
            Vr.clear();
            for (const or of Zr) bd(or, dr);
            const gr = function(rr, Wr) {
              for (let or = rr.length - 1; or >= 0; or--) {
                const mr = rr[or];
                if (mr.type === OZ.Meta && mr.timestamp <= Wr) return rr.slice(or)
              }
              return rr
            }(Zr, dr);
            let Xr = null == Rr ? void 0 : Rr.timestamp;
            (null == Rr ? void 0 : Rr.type) === OZ.IncrementalSnapshot && Rr.data.source === kZ.MouseMove && (Xr = Rr.timestamp + (null == (Wr = Rr.data.positions[0]) ? void 0 : Wr.timeOffset)), dr < (Xr || 0) && xr.emit(tZ.PlayBack);
            const nr = new Array;
            for (const mr of gr)
              if (!(Xr && Xr < dr && (mr.timestamp <= Xr || mr === Rr)))
                if (mr.timestamp < dr) nr.push(mr);
                else {
                  const rr = or(mr, !1);
                  Vr.addAction({
                    doAction: () => {
                      rr()
                    },
                    delay: mr.delay
                  })
                } mr(nr), xr.emit(tZ.Flush), Vr.start()
          },
          pause(rr) {
            rr.timer.clear()
          },
          resetLastPlayedEvent: Md((rr => ({
            ...rr,
            lastPlayedEvent: null
          }))),
          startLive: Md({
            baselineTime: (rr, Wr) => (rr.timer.start(), "TO_LIVE" === Wr.type && Wr.payload.baselineTime ? Wr.payload.baselineTime : Date.now())
          }),
          addEvent: Md(((rr, Wr) => {
            const {
              baselineTime: mr,
              timer: xr,
              events: Vr
            } = rr;
            if ("ADD_EVENT" === Wr.type) {
              const {
                event: rr
              } = Wr.payload;
              bd(rr, mr);
              let Zr = Vr.length - 1;
              if (!Vr[Zr] || Vr[Zr].timestamp <= rr.timestamp) Vr.push(rr);
              else {
                let Wr = -1,
                  or = 0;
                for (; or <= Zr;) {
                  const Wr = Math.floor((or + Zr) / 2);
                  Vr[Wr].timestamp <= rr.timestamp ? or = Wr + 1 : Zr = Wr - 1
                } - 1 === Wr && (Wr = or), Vr.splice(Wr, 0, rr)
              }
              const dr = rr.timestamp < mr,
                Rr = or(rr, dr);
              dr ? Rr() : xr.isActive() && xr.addAction({
                doAction: () => {
                  Rr()
                },
                delay: rr.delay
              })
            }
            return {
              ...rr,
              events: Vr
            }
          }))
        }
      }))
    }
    const jd = new Map;

    function rR(rr, Wr) {
      let or = jd.get(rr);
      return or || (or = new Map, jd.set(rr, or)), or.has(Wr) || or.set(Wr, []), or.get(Wr)
    }

    function WR(rr, Wr, or) {
      return async mr => {
        if (mr && "object" === typeof mr && "rr_type" in mr) {
          if (or && (or.isUnchanged = !1), "ImageBitmap" === mr.rr_type && "args" in mr) {
            const xr = await WR(rr, Wr, or)(mr.args);
            return await createImageBitmap.apply(null, xr)
          }
          if ("index" in mr) {
            if (or || null === Wr) return mr;
            const {
              rr_type: rr,
              index: xr
            } = mr;
            return rR(Wr, rr)[xr]
          }
          if ("args" in mr) {
            const {
              rr_type: xr,
              args: Vr
            } = mr;
            return new(0, window[xr])(...await Promise.all(Vr.map(WR(rr, Wr, or))))
          }
          if ("base64" in mr) return function(rr) {
            var Wr, or, mr, xr, Vr, Zr = .75 * rr.length,
              dr = rr.length,
              Rr = 0;
            "=" === rr[rr.length - 1] && (Zr--, "=" === rr[rr.length - 2] && Zr--);
            var gr = new ArrayBuffer(Zr),
              Xr = new Uint8Array(gr);
            for (Wr = 0; Wr < dr; Wr += 4) or = Xd[rr.charCodeAt(Wr)], mr = Xd[rr.charCodeAt(Wr + 1)], xr = Xd[rr.charCodeAt(Wr + 2)], Vr = Xd[rr.charCodeAt(Wr + 3)], Xr[Rr++] = or << 2 | mr >> 4, Xr[Rr++] = (15 & mr) << 4 | xr >> 2, Xr[Rr++] = (3 & xr) << 6 | 63 & Vr;
            return gr
          }(mr.base64);
          if ("src" in mr) {
            const Wr = rr.get(mr.src);
            if (Wr) return Wr;
            {
              const Wr = new Image;
              return Wr.src = mr.src, rr.set(mr.src, Wr), Wr
            }
          }
          if ("data" in mr && "Blob" === mr.rr_type) {
            const xr = await Promise.all(mr.data.map(WR(rr, Wr, or)));
            return new Blob(xr, {
              type: mr.type
            })
          }
        } else if (Array.isArray(mr)) {
          return await Promise.all(mr.map(WR(rr, Wr, or)))
        }
        return mr
      }
    }
    const oR = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function mR(rr) {
      let {
        mutation: Wr,
        target: or,
        type: mr,
        imageMap: xr,
        errorHandler: Vr
      } = rr;
      try {
        const rr = function(rr, Wr) {
          try {
            return Wr === bZ.WebGL ? rr.getContext("webgl") || rr.getContext("experimental-webgl") : rr.getContext("webgl2")
          } catch (or) {
            return null
          }
        }(or, mr);
        if (!rr) return;
        if (Wr.setter) return void(rr[Wr.property] = Wr.args[0]);
        const Vr = rr[Wr.property],
          Zr = await Promise.all(Wr.args.map(WR(xr, rr)));
        ! function(rr, Wr) {
          if (!(null == Wr ? void 0 : Wr.constructor)) return;
          const {
            name: or
          } = Wr.constructor;
          if (!oR.includes(or)) return;
          const mr = rR(rr, or);
          mr.includes(Wr) || mr.push(Wr)
        }(rr, Vr.apply(rr, Zr))
      } catch (Zr) {
        Vr(Wr, Zr)
      }
    }
    async function xR(rr) {
      let {
        event: Wr,
        mutation: or,
        target: mr,
        imageMap: xr,
        canvasEventMap: Vr,
        errorHandler: Zr
      } = rr;
      try {
        const rr = Vr.get(Wr) || or,
          dr = "commands" in rr ? rr.commands : [rr];
        if ([bZ.WebGL, bZ.WebGL2].includes(or.type)) {
          for (let rr = 0; rr < dr.length; rr++) {
            const Wr = dr[rr];
            await mR({
              mutation: Wr,
              type: or.type,
              target: mr,
              imageMap: xr,
              errorHandler: Zr
            })
          }
          return
        }
        await async function(rr) {
          let {
            event: Wr,
            mutations: or,
            target: mr,
            imageMap: xr,
            errorHandler: Vr
          } = rr;
          const Zr = mr.getContext("2d");
          if (!Zr) return void Vr(or[0], new Error("Canvas context is null"));
          const dr = or.map((async rr => Promise.all(rr.args.map(WR(xr, Zr)))));
          (await Promise.all(dr)).forEach(((rr, mr) => {
            const dr = or[mr];
            try {
              if (dr.setter) return void(Zr[dr.property] = dr.args[0]);
              const or = Zr[dr.property];
              "drawImage" === dr.property && "string" === typeof dr.args[0] ? (xr.get(Wr), or.apply(Zr, dr.args)) : or.apply(Zr, rr)
            } catch (Rr) {
              Vr(dr, Rr)
            }
          }))
        }({
          event: Wr,
          mutations: dr,
          target: mr,
          imageMap: xr,
          errorHandler: Zr
        })
      } catch (dr) {
        Zr(or, dr)
      }
    }
    class VR {
      constructor(rr) {
        Vr(this, "mediaMap", new Map), Vr(this, "warn"), Vr(this, "service"), Vr(this, "speedService"), Vr(this, "emitter"), Vr(this, "getCurrentTime"), Vr(this, "metadataCallbackMap", new Map), this.warn = rr.warn, this.service = rr.service, this.speedService = rr.speedService, this.emitter = rr.emitter, this.getCurrentTime = rr.getCurrentTime, this.emitter.on(tZ.Start, this.start.bind(this)), this.emitter.on(tZ.SkipStart, this.start.bind(this)), this.emitter.on(tZ.Pause, this.pause.bind(this)), this.emitter.on(tZ.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Wr, or) => {
          this.syncTargetWithState(or), rr.pause && or.pause()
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
      seekTo(rr) {
        let {
          time: Wr,
          target: or,
          mediaState: mr
        } = rr;
        if (mr.isPlaying) {
          const rr = (Wr - mr.lastInteractionTimeOffset) / 1e3 * mr.playbackRate,
            xr = "duration" in or && or.duration;
          if (Number.isNaN(xr)) return void this.waitForMetadata(or);
          let Vr = mr.currentTimeAtLastInteraction + rr;
          or.loop && !1 !== xr && (Vr %= xr), or.currentTime = Vr
        } else or.pause(), or.currentTime = mr.currentTimeAtLastInteraction
      }
      waitForMetadata(rr) {
        if (this.metadataCallbackMap.has(rr)) return;
        if (!("addEventListener" in rr)) return;
        const Wr = () => {
          this.metadataCallbackMap.delete(rr);
          const Wr = this.mediaMap.get(rr);
          Wr && this.seekTo({
            time: this.getCurrentTime(),
            target: rr,
            mediaState: Wr
          })
        };
        this.metadataCallbackMap.set(rr, Wr), rr.addEventListener("loadedmetadata", Wr, {
          once: !0
        })
      }
      getMediaStateFromMutation(rr) {
        let {
          target: Wr,
          timeOffset: or,
          mutation: mr
        } = rr;
        const xr = this.mediaMap.get(Wr),
          {
            type: Vr,
            playbackRate: Zr,
            currentTime: dr,
            muted: Rr,
            volume: gr,
            loop: Xr
          } = mr;
        return {
          isPlaying: Vr === GZ.Play || Vr !== GZ.Pause && ((null == xr ? void 0 : xr.isPlaying) || null !== Wr.getAttribute("autoplay")),
          currentTimeAtLastInteraction: dr ?? (null == xr ? void 0 : xr.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: or,
          playbackRate: Zr ?? (null == xr ? void 0 : xr.playbackRate) ?? 1,
          volume: gr ?? (null == xr ? void 0 : xr.volume) ?? 1,
          muted: Rr ?? (null == xr ? void 0 : xr.muted) ?? null === Wr.getAttribute("muted"),
          loop: Xr ?? (null == xr ? void 0 : xr.loop) ?? null === Wr.getAttribute("loop")
        }
      }
      syncTargetWithState(rr) {
        const Wr = this.mediaMap.get(rr);
        if (!Wr) return;
        const {
          muted: or,
          loop: mr,
          volume: xr,
          isPlaying: Vr
        } = Wr, Zr = this.service.state.matches("paused"), dr = Wr.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: rr,
            mediaState: Wr
          }), rr.volume !== xr && (rr.volume = xr), rr.muted = or, rr.loop = mr, rr.playbackRate !== dr && (rr.playbackRate = dr), Vr && !Zr ? rr.play() : rr.pause()
        } catch (Rr) {
          this.warn(`Failed to replay media interactions: ${Rr.message||Rr}`)
        }
      }
      addMediaElements(rr, Wr, or) {
        if (!["AUDIO", "VIDEO"].includes(rr.nodeName)) return;
        const mr = rr,
          xr = or.getMeta(mr);
        if (!xr || !("attributes" in xr)) return;
        const Vr = this.service.state.matches("paused"),
          Zr = xr.attributes;
        let dr = !1;
        dr = Zr.rr_mediaState ? "played" === Zr.rr_mediaState : null !== mr.getAttribute("autoplay"), dr && Vr && mr.pause();
        let Rr = 1;
        "number" === typeof Zr.rr_mediaPlaybackRate && (Rr = Zr.rr_mediaPlaybackRate);
        let gr = !1;
        gr = "boolean" === typeof Zr.rr_mediaMuted ? Zr.rr_mediaMuted : null !== mr.getAttribute("muted");
        let Xr = !1;
        Xr = "boolean" === typeof Zr.rr_mediaLoop ? Zr.rr_mediaLoop : null !== mr.getAttribute("loop");
        let nr = 1;
        "number" === typeof Zr.rr_mediaVolume && (nr = Zr.rr_mediaVolume);
        let Sr = 0;
        "number" === typeof Zr.rr_mediaCurrentTime && (Sr = Zr.rr_mediaCurrentTime), this.mediaMap.set(mr, {
          isPlaying: dr,
          currentTimeAtLastInteraction: Sr,
          lastInteractionTimeOffset: Wr,
          playbackRate: Rr,
          volume: nr,
          muted: gr,
          loop: Xr
        }), this.syncTargetWithState(mr)
      }
      mediaMutation(rr) {
        let {
          target: Wr,
          timeOffset: or,
          mutation: mr
        } = rr;
        this.mediaMap.set(Wr, this.getMediaStateFromMutation({
          target: Wr,
          timeOffset: or,
          mutation: mr
        })), this.syncTargetWithState(Wr)
      }
      isSupportedMediaElement(rr) {
        return ["AUDIO", "VIDEO"].includes(rr.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function ZR(rr, Wr) {
      if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
      const or = rr,
        mr = or.open,
        xr = mr && or.matches("dialog:modal"),
        Vr = or.getAttribute("rr_open_mode"),
        Zr = "string" === typeof(null == Wr ? void 0 : Wr.attributes.open) || "string" === typeof or.getAttribute("open"),
        dr = "modal" === Vr;
      mr && !(xr && "non-modal" === Vr || !xr && dr) || (or.isConnected ? (mr && or.close(), Zr && (dr ? or.showModal() : or.show())) : console.warn("dialog is not attached to the dom", or))
    }

    function dR(rr, Wr) {
      if ("DIALOG" !== rr.nodeName || rr instanceof mV) return;
      const or = rr;
      or.isConnected ? null === Wr.attributes.open && (or.removeAttribute("open"), or.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", or)
    }
    const RR = function(rr) {
        return {
          all: rr = rr || new Map,
          on: function(Wr, or) {
            var mr = rr.get(Wr);
            mr ? mr.push(or) : rr.set(Wr, [or])
          },
          off: function(Wr, or) {
            var mr = rr.get(Wr);
            mr && (or ? mr.splice(mr.indexOf(or) >>> 0, 1) : rr.set(Wr, []))
          },
          emit: function(Wr, or) {
            var mr = rr.get(Wr);
            mr && mr.slice().map((function(rr) {
              rr(or)
            })), (mr = rr.get("*")) && mr.slice().map((function(rr) {
              rr(Wr, or)
            }))
          }
        }
      },
      gR = "[replayer]",
      XR = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function nR(rr) {
      return rr.type == OZ.IncrementalSnapshot && (rr.data.source == kZ.TouchMove || rr.data.source == kZ.MouseInteraction && rr.data.type == hZ.TouchStart)
    }
    class SR {
      constructor(rr, Wr) {
        var or = this;
        if (Vr(this, "wrapper"), Vr(this, "iframe"), Vr(this, "UNSAFE_replayCanvas", !1), Vr(this, "service"), Vr(this, "speedService"), Vr(this, "config"), Vr(this, "usingVirtualDom", !1), Vr(this, "virtualDom", new aV), Vr(this, "mouse"), Vr(this, "mouseTail", null), Vr(this, "tailPositions", []), Vr(this, "emitter", RR()), Vr(this, "nextUserInteractionEvent"), Vr(this, "legacy_missingNodeRetryMap", {}), Vr(this, "cache", jo()), Vr(this, "imageMap", new Map), Vr(this, "canvasEventMap", new Map), Vr(this, "mirror", Cr()), Vr(this, "styleMirror", new aZ), Vr(this, "mediaManager"), Vr(this, "firstFullSnapshot", null), Vr(this, "newDocumentQueue", []), Vr(this, "mousePos", null), Vr(this, "touchActive", null), Vr(this, "lastMouseDownEvent", null), Vr(this, "lastHoveredRootNode"), Vr(this, "lastSelectionData", null), Vr(this, "constructedStyleMutations", []), Vr(this, "adoptedStyleSheets", []), Vr(this, "handleResize", (rr => {
            this.iframe.style.display = "inherit";
            for (const Wr of [this.mouseTail, this.iframe]) Wr && (Wr.setAttribute("width", String(rr.width)), Wr.setAttribute("height", String(rr.height)))
          })), Vr(this, "applyEventsSynchronously", (rr => {
            for (const Wr of rr) {
              switch (Wr.type) {
                case OZ.DomContentLoaded:
                case OZ.Load:
                  continue;
                case OZ.FullSnapshot:
                case OZ.Meta:
                case OZ.Plugin:
                case OZ.IncrementalSnapshot:
              }
              this.getCastFn(Wr, !0)()
            }
          })), Vr(this, "getCastFn", (function(rr) {
            let Wr, mr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (rr.type) {
              case OZ.DomContentLoaded:
              case OZ.Load:
                break;
              case OZ.Custom:
                Wr = () => {
                  or.emitter.emit(tZ.CustomEvent, rr)
                };
                break;
              case OZ.Meta:
                Wr = () => or.emitter.emit(tZ.Resize, {
                  width: rr.data.width,
                  height: rr.data.height
                });
                break;
              case OZ.FullSnapshot:
                Wr = () => {
                  var Wr;
                  if (or.firstFullSnapshot) {
                    if (or.firstFullSnapshot === rr) return void(or.firstFullSnapshot = !0)
                  } else or.firstFullSnapshot = !0;
                  or.mediaManager.reset(), or.styleMirror.reset(), or.rebuildFullSnapshot(rr, mr), null == (Wr = or.iframe.contentWindow) || Wr.scrollTo(rr.data.initialOffset)
                };
                break;
              case OZ.IncrementalSnapshot:
                Wr = () => {
                  if (or.applyIncremental(rr, mr), !mr && (rr === or.nextUserInteractionEvent && (or.nextUserInteractionEvent = null, or.backToNormal()), or.config.skipInactive && !or.nextUserInteractionEvent)) {
                    for (const Wr of or.service.state.context.events)
                      if (!(Wr.timestamp <= rr.timestamp) && or.isUserInteraction(Wr)) {
                        Wr.delay - rr.delay > or.config.inactivePeriodThreshold * or.speedService.state.context.timer.speed && (or.nextUserInteractionEvent = Wr);
                        break
                      } if (or.nextUserInteractionEvent) {
                      const Wr = or.nextUserInteractionEvent.delay - rr.delay,
                        mr = {
                          speed: Math.min(Math.round(Wr / 5e3), or.config.maxSpeed)
                        };
                      or.speedService.send({
                        type: "FAST_FORWARD",
                        payload: mr
                      }), or.emitter.emit(tZ.SkipStart, mr)
                    }
                  }
                }
            }
            return () => {
              Wr && Wr();
              for (const Wr of or.config.plugins || []) Wr.handler && Wr.handler(rr, mr, {
                replayer: or
              });
              or.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: rr
                }
              });
              const xr = or.service.state.context.events.length - 1;
              if (!or.config.liveMode && rr === or.service.state.context.events[xr]) {
                const Wr = () => {
                  xr < or.service.state.context.events.length - 1 || (or.backToNormal(), or.service.send("END"), or.emitter.emit(tZ.Finish))
                };
                let mr = 50;
                rr.type === OZ.IncrementalSnapshot && rr.data.source === kZ.MouseMove && rr.data.positions.length && (mr += Math.max(0, -rr.data.positions[0].timeOffset)), setTimeout(Wr, mr)
              }
              or.emitter.emit(tZ.EventCast, rr)
            }
          })), !(null == Wr ? void 0 : Wr.liveMode) && rr.length < 2) throw new Error("Replayer need at least 2 events.");
        const mr = {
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
          mouseTail: XR,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, mr, Wr), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(tZ.Resize, this.handleResize), this.setupDom();
        for (const Vr of this.config.plugins || []) Vr.getMirror && Vr.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(tZ.Flush, (() => {
          if (this.usingVirtualDom) {
            const or = {
              mirror: this.mirror,
              applyCanvas: (rr, Wr, or) => {
                xR({
                  event: rr,
                  mutation: Wr,
                  target: or,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (rr, Wr) => {
                rr.source === kZ.StyleSheetRule ? this.applyStyleSheetRule(rr, Wr) : rr.source === kZ.StyleDeclaration && this.applyStyleDeclaration(rr, Wr)
              },
              afterAppend: (rr, Wr) => {
                for (const or of this.config.plugins || []) or.onBuild && or.onBuild(rr, {
                  id: Wr,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              KV(this.iframe.contentDocument, this.virtualDom, or, this.virtualDom.mirror)
            } catch (rr) {
              this.warn(rr)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const rr in this.legacy_missingNodeRetryMap) try {
                const Wr = this.legacy_missingNodeRetryMap[rr],
                  mr = lV(Wr.node, this.mirror, this.virtualDom.mirror);
                KV(mr, Wr.node, or, this.virtualDom.mirror), Wr.node = mr
              } catch (Wr) {
                this.warn(Wr)
              }
            this.constructedStyleMutations.forEach((rr => {
              this.applyStyleSheetMutation(rr)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((rr => {
              this.applyAdoptedStyleSheet(rr)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [rr, Wr] = this.lastMouseDownEvent;
            rr.dispatchEvent(Wr)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(tZ.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const xr = new cd([], {
          speed: this.config.speed
        });
        this.service = Pd({
          events: rr.map((rr => Wr && Wr.unpackFn ? Wr.unpackFn(rr) : rr)).sort(((rr, Wr) => rr.timestamp - Wr.timestamp)),
          timer: xr,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((rr => {
          this.emitter.emit(tZ.StateChange, {
            player: rr
          })
        })), this.speedService = yd(Yd({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: xr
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
            setSpeed: (rr, Wr) => {
              "payload" in Wr && rr.timer.setSpeed(Wr.payload.speed)
            },
            recordSpeed: Md({
              normalSpeed: rr => rr.timer.speed
            }),
            restoreSpeed: rr => {
              rr.timer.setSpeed(rr.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((rr => {
          this.emitter.emit(tZ.StateChange, {
            speed: rr
          })
        })), this.mediaManager = new VR({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Zr = this.service.state.context.events.find((rr => rr.type === OZ.Meta)),
          dr = this.service.state.context.events.find((rr => rr.type === OZ.FullSnapshot));
        if (Zr) {
          const {
            width: rr,
            height: Wr
          } = Zr.data;
          setTimeout((() => {
            this.emitter.emit(tZ.Resize, {
              width: rr,
              height: Wr
            })
          }), 0)
        }
        dr && setTimeout((() => {
          var rr;
          this.firstFullSnapshot || (this.firstFullSnapshot = dr, this.rebuildFullSnapshot(dr), null == (rr = this.iframe.contentWindow) || rr.scrollTo(dr.data.initialOffset))
        }), 1), this.service.state.context.events.find(nR) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(rr, Wr) {
        return this.emitter.on(rr, Wr), this
      }
      off(rr, Wr) {
        return this.emitter.off(rr, Wr), this
      }
      setConfig(rr) {
        Object.keys(rr).forEach((Wr => {
          rr[Wr], this.config[Wr] = rr[Wr]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof rr.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: rr.speed
          }
        }), "undefined" !== typeof rr.mouseTail && (!1 === rr.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const rr = this.service.state.context.events[0],
          Wr = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: rr.timestamp,
          endTime: Wr.timestamp,
          totalTime: Wr.timestamp - rr.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: rr,
          events: Wr
        } = this.service.state.context;
        return rr - Wr[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Wr, or;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: rr
          }
        }), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.remove("rrweb-paused"), this.emitter.emit(tZ.Start)
      }
      pause(rr) {
        var Wr, or;
        void 0 === rr && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof rr && (this.play(rr), this.service.send({
          type: "PAUSE"
        })), null == (or = null == (Wr = this.iframe.contentDocument) ? void 0 : Wr.getElementsByTagName("html")[0]) || or.classList.add("rrweb-paused"), this.emitter.emit(tZ.Pause)
      }
      resume() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(rr), this.emitter.emit(tZ.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(tZ.Destroy)
      }
      startLive(rr) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: rr
          }
        })
      }
      addEvent(rr) {
        const Wr = this.config.unpackFn ? this.config.unpackFn(rr) : rr;
        nR(Wr) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Wr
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
        this.cache = jo()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(rr) {
          var Wr;
          if (!rr.root.isConnected) throw new Error(rm);
          const or = rr.root.ownerDocument.createElement("iframe");
          for (const [xr, Vr] of Object.entries(rr.iframeAttributes || {})) "sandbox" !== xr && or.setAttribute(xr, Vr);
          or.setAttribute("sandbox", "allow-same-origin"), rr.root.appendChild(or);
          const mr = or.contentDocument;
          if (!mr || !or.contentWindow) throw null == (Wr = or.parentNode) || Wr.removeChild(or), new Error(rm);
          return Wm.add(mr), or
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (hd(this.iframe.contentWindow, this.iframe.contentDocument), NZ(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const or = [],
          mr = new Set,
          xr = (Wr, xr) => {
            if ("DIALOG" === Wr.nodeName && mr.add(Wr), this.collectIframeAndAttachDocument(or, Wr), this.mediaManager.isSupportedMediaElement(Wr)) {
              const {
                events: or
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Wr, rr.timestamp - or[0].timestamp, this.mirror)
            }
            for (const rr of this.config.plugins || []) rr.onBuild && rr.onBuild(Wr, {
              id: xr,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Zm(rr.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: xr,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), xr(this.iframe.contentDocument, rr.data.node.id);
        for (const {
            mutationInQueue: dr,
            builtNode: Rr
          }
          of or) this.attachDocumentToIframe(dr, Rr), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== dr));
        const {
          documentElement: Vr,
          head: Zr
        } = this.iframe.contentDocument;
        this.insertStyleRules(Vr, Zr), mr.forEach((rr => ZR(rr))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(tZ.FullsnapshotRebuilded, rr), Wr || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(rr, Wr) {
        var or;
        const mr = (xr = this.config.blockClass, [`.${xr} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var xr;
        if (this.config.pauseAnimation && mr.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), mr.length)
          if (this.usingVirtualDom) {
            const or = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(or, vV(or, this.virtualDom.unserializedId)), rr.insertBefore(or, Wr), or.rules.push({
              source: kZ.StyleSheetRule,
              adds: mr.map(((rr, Wr) => ({
                rule: rr,
                index: Wr
              })))
            })
          } else {
            const xr = document.createElement("style");
            rr.insertBefore(xr, Wr);
            for (let rr = 0; rr < mr.length; rr++) null == (or = xr.sheet) || or.insertRule(mr[rr], rr)
          }
      }
      attachDocumentToIframe(rr, Wr) {
        const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          mr = [],
          xr = new Set,
          Vr = (rr, Vr) => {
            "DIALOG" === rr.nodeName && xr.add(rr), this.collectIframeAndAttachDocument(mr, rr);
            const Zr = or.getMeta(rr);
            if ((null == Zr ? void 0 : Zr.type) === eZ.Element && "HTML" === (null == Zr ? void 0 : Zr.tagName.toUpperCase())) {
              const {
                documentElement: rr,
                head: or
              } = Wr.contentDocument;
              this.insertStyleRules(rr, or)
            }
            if (!this.usingVirtualDom)
              for (const Wr of this.config.plugins || []) Wr.onBuild && Wr.onBuild(rr, {
                id: Vr,
                replayer: this
              })
          };
        Vm(rr.node, {
          doc: Wr.contentDocument,
          mirror: or,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Vr,
          cache: this.cache
        }), Vr(Wr.contentDocument, rr.node.id);
        for (const {
            mutationInQueue: Zr,
            builtNode: dr
          }
          of mr) this.attachDocumentToIframe(Zr, dr), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== Zr));
        xr.forEach((rr => ZR(rr)))
      }
      collectIframeAndAttachDocument(rr, Wr) {
        if (DZ(Wr, this.mirror)) {
          const or = this.newDocumentQueue.find((rr => rr.parentId === this.mirror.getId(Wr)));
          or && rr.push({
            mutationInQueue: or,
            builtNode: Wr
          })
        }
      }
      waitForStylesheetLoad() {
        var rr;
        const Wr = null == (rr = this.iframe.contentDocument) ? void 0 : rr.head;
        if (Wr) {
          const rr = new Set;
          let or, mr = this.service.state;
          const xr = () => {
            mr = this.service.state
          };
          this.emitter.on(tZ.Start, xr), this.emitter.on(tZ.Pause, xr);
          const Vr = () => {
            this.emitter.off(tZ.Start, xr), this.emitter.off(tZ.Pause, xr)
          };
          Wr.querySelectorAll('link[rel="stylesheet"]').forEach((Wr => {
            Wr.sheet || (rr.add(Wr), Wr.addEventListener("load", (() => {
              rr.delete(Wr), 0 === rr.size && -1 !== or && (mr.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(tZ.LoadStylesheetEnd), or && clearTimeout(or), Vr())
            })))
          })), rr.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(tZ.LoadStylesheetStart), or = setTimeout((() => {
            mr.matches("playing") && this.play(this.getCurrentTime()), or = -1, Vr()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const rr = [];
        for (const Wr of this.service.state.context.events)
          if (Wr.type === OZ.IncrementalSnapshot && Wr.data.source === kZ.CanvasMutation) {
            rr.push(this.deserializeAndPreloadCanvasEvents(Wr.data, Wr));
            ("commands" in Wr.data ? Wr.data.commands : [Wr.data]).forEach((rr => {
              this.preloadImages(rr, Wr)
            }))
          } return Promise.all(rr)
      }
      preloadImages(rr, Wr) {
        if ("drawImage" === rr.property && "string" === typeof rr.args[0] && !this.imageMap.has(Wr)) {
          const rr = document.createElement("canvas"),
            Wr = rr.getContext("2d"),
            or = null == Wr ? void 0 : Wr.createImageData(rr.width, rr.height);
          null == Wr || Wr.putImageData(or, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(rr, Wr) {
        if (!this.canvasEventMap.has(Wr)) {
          const or = {
            isUnchanged: !0
          };
          if ("commands" in rr) {
            const mr = await Promise.all(rr.commands.map((async rr => {
              const Wr = await Promise.all(rr.args.map(WR(this.imageMap, null, or)));
              return {
                ...rr,
                args: Wr
              }
            })));
            !1 === or.isUnchanged && this.canvasEventMap.set(Wr, {
              ...rr,
              commands: mr
            })
          } else {
            const mr = await Promise.all(rr.args.map(WR(this.imageMap, null, or)));
            !1 === or.isUnchanged && this.canvasEventMap.set(Wr, {
              ...rr,
              args: mr
            })
          }
        }
      }
      applyIncremental(rr, Wr) {
        var or, mr, xr;
        const {
          data: Vr
        } = rr;
        switch (Vr.source) {
          case kZ.Mutation:
            try {
              this.applyMutation(Vr, Wr)
            } catch (Zr) {
              this.warn(`Exception in mutation ${Zr.message||Zr}`, Vr)
            }
            break;
          case kZ.Drag:
          case kZ.TouchMove:
          case kZ.MouseMove:
            if (Wr) {
              const rr = Vr.positions[Vr.positions.length - 1];
              this.mousePos = {
                x: rr.x,
                y: rr.y,
                id: rr.id,
                debugData: Vr
              }
            } else Vr.positions.forEach((or => {
              const mr = {
                doAction: () => {
                  this.moveAndHover(or.x, or.y, or.id, Wr, Vr)
                },
                delay: or.timeOffset + rr.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(mr)
            })), this.timer.addAction({
              doAction() {},
              delay: rr.delay - (null == (or = Vr.positions[0]) ? void 0 : or.timeOffset)
            });
            break;
          case kZ.MouseInteraction: {
            if (-1 === Vr.id) break;
            const rr = new Event(fr(hZ[Vr.type])),
              or = this.mirror.RH(Vr.id);
            if (!or) return this.debugNodeNotFound(Vr, Vr.id);
            this.emitter.emit(tZ.MouseInteraction, {
              type: Vr.type,
              target: or
            });
            const {
              triggerFocus: mr
            } = this.config;
            switch (Vr.type) {
              case hZ.Blur:
                "blur" in or && or.blur();
                break;
              case hZ.Focus:
                mr && or.focus && or.focus({
                  preventScroll: !0
                });
                break;
              case hZ.Click:
              case hZ.TouchStart:
              case hZ.TouchEnd:
              case hZ.MouseDown:
              case hZ.MouseUp:
                Wr ? (Vr.type === hZ.TouchStart ? this.touchActive = !0 : Vr.type === hZ.TouchEnd && (this.touchActive = !1), Vr.type === hZ.MouseDown ? this.lastMouseDownEvent = [or, rr] : Vr.type === hZ.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Vr.x || 0,
                  y: Vr.y || 0,
                  id: Vr.id,
                  debugData: Vr
                }) : (Vr.type === hZ.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Vr.x || 0, Vr.y || 0, Vr.id, Wr, Vr), Vr.type === hZ.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Vr.type === hZ.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Vr.type === hZ.TouchEnd ? this.mouse.classList.remove("touch-active") : or.dispatchEvent(rr));
                break;
              case hZ.TouchCancel:
                Wr ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                or.dispatchEvent(rr)
            }
            break
          }
          case kZ.Scroll:
            if (-1 === Vr.id) break;
            if (this.usingVirtualDom) {
              const rr = this.virtualDom.mirror.RH(Vr.id);
              if (!rr) return this.debugNodeNotFound(Vr, Vr.id);
              rr.scrollData = Vr;
              break
            }
            this.applyScroll(Vr, Wr);
            break;
          case kZ.ViewportResize:
            this.emitter.emit(tZ.Resize, {
              width: Vr.width,
              height: Vr.height
            });
            break;
          case kZ.Input:
            if (-1 === Vr.id) break;
            if (this.usingVirtualDom) {
              const rr = this.virtualDom.mirror.RH(Vr.id);
              if (!rr) return this.debugNodeNotFound(Vr, Vr.id);
              rr.inputData = Vr;
              break
            }
            this.applyInput(Vr);
            break;
          case kZ.MediaInteraction: {
            const Wr = this.usingVirtualDom ? this.virtualDom.mirror.RH(Vr.id) : this.mirror.RH(Vr.id);
            if (!Wr) return this.debugNodeNotFound(Vr, Vr.id);
            const or = Wr,
              {
                events: mr
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: or,
              timeOffset: rr.timestamp - mr[0].timestamp,
              mutation: Vr
            });
            break
          }
          case kZ.StyleSheetRule:
          case kZ.StyleDeclaration:
            this.usingVirtualDom ? Vr.styleId ? this.constructedStyleMutations.push(Vr) : Vr.id && (null == (mr = this.virtualDom.mirror.RH(Vr.id)) || mr.rules.push(Vr)) : this.applyStyleSheetMutation(Vr);
            break;
          case kZ.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Wr = this.virtualDom.mirror.RH(Vr.id);
              if (!Wr) return this.debugNodeNotFound(Vr, Vr.id);
              Wr.canvasMutations.push({
                event: rr,
                mutation: Vr
              })
            } else {
              const Wr = this.mirror.RH(Vr.id);
              if (!Wr) return this.debugNodeNotFound(Vr, Vr.id);
              xR({
                event: rr,
                mutation: Vr,
                target: Wr,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case kZ.Font:
            try {
              const rr = new FontFace(Vr.family, Vr.buffer ? new Uint8Array(JSON.parse(Vr.fontSource)) : Vr.fontSource, Vr.descriptors);
              null == (xr = this.iframe.contentDocument) || xr.fonts.add(rr)
            } catch (Zr) {
              this.warn(Zr)
            }
            break;
          case kZ.Selection:
            if (Wr) {
              this.lastSelectionData = Vr;
              break
            }
            this.applySelection(Vr);
            break;
          case kZ.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Vr) : this.applyAdoptedStyleSheet(Vr)
        }
      }
      applyMutation(rr, Wr) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Wr && (this.usingVirtualDom = !0, eV(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const Rr in this.legacy_missingNodeRetryMap) try {
            const rr = this.legacy_missingNodeRetryMap[Rr],
              Wr = tV(rr.node, this.virtualDom, this.mirror);
            Wr && (rr.node = Wr)
          } catch (dr) {
            this.warn(dr)
          }
        const or = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        rr.removes = rr.removes.filter((Wr => !!or.RH(Wr.id) || (this.warnNodeNotFound(rr, Wr.id), !1))), rr.removes.forEach((Wr => {
          var mr;
          const xr = or.RH(Wr.id);
          if (!xr) return;
          let Vr = or.RH(Wr.parentId);
          if (!Vr) return this.warnNodeNotFound(rr, Wr.parentId);
          if (Wr.isShadow && LZ(Vr) && (Vr = Vr.shadowRoot), or.removeNodeFromMap(xr), Vr) try {
            Vr.removeChild(xr), this.usingVirtualDom && "#text" === xr.nodeName && "STYLE" === Vr.nodeName && (null == (mr = Vr.rules) ? void 0 : mr.length) > 0 && (Vr.rules = [])
          } catch (dr) {
            if (!(dr instanceof DOMException)) throw dr;
            this.warn("parent could not remove child in mutation", Vr, xr, rr)
          }
        }));
        const mr = {
            ...this.legacy_missingNodeRetryMap
          },
          xr = [],
          Vr = rr => {
            var Wr, Vr;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Zr = or.RH(rr.parentId);
            if (!Zr) return rr.node.type === eZ.Document ? this.newDocumentQueue.push(rr) : xr.push(rr);
            rr.node.isShadow && (LZ(Zr) || Zr.attachShadow({
              mode: "open"
            }), Zr = Zr.shadowRoot);
            let dr = null,
              Rr = null;
            if (rr.previousId && (dr = or.RH(rr.previousId)), rr.nextId && (Rr = or.RH(rr.nextId)), (rr => {
                let Wr = null;
                return rr.nextId && (Wr = or.RH(rr.nextId)), null !== rr.nextId && void 0 !== rr.nextId && -1 !== rr.nextId && !Wr
              })(rr)) return xr.push(rr);
            if (rr.node.rootId && !or.RH(rr.node.rootId)) return;
            const gr = rr.node.rootId ? or.RH(rr.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (DZ(Zr, or)) return void this.attachDocumentToIframe(rr, Zr);
            const Xr = (rr, Wr) => {
                if (!this.usingVirtualDom) {
                  ZR(rr);
                  for (const or of this.config.plugins || []) or.onBuild && or.onBuild(rr, {
                    id: Wr,
                    replayer: this
                  })
                }
              },
              nr = Vm(rr.node, {
                doc: gr,
                mirror: or,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Xr
              });
            if (-1 === rr.previousId || -1 === rr.nextId) return void(mr[rr.node.id] = {
              node: nr,
              mutation: rr
            });
            const Sr = or.getMeta(Zr);
            if (Sr && Sr.type === eZ.Element && rr.node.type === eZ.Text) {
              const rr = Array.isArray(Zr.childNodes) ? Zr.childNodes : Array.from(Zr.childNodes);
              if ("textarea" === Sr.tagName)
                for (const Wr of rr) Wr.nodeType === Zr.TEXT_NODE && Zr.removeChild(Wr);
              else if ("style" === Sr.tagName && 1 === rr.length)
                for (const Wr of rr) Wr.nodeType !== Zr.TEXT_NODE || or.hasNode(Wr) || (nr.textContent = Wr.textContent, Zr.removeChild(Wr))
            } else if ((null == Sr ? void 0 : Sr.type) === eZ.Document) {
              const or = Zr;
              rr.node.type === eZ.DocumentType && (null == (Wr = or.childNodes[0]) ? void 0 : Wr.nodeType) === Node.DOCUMENT_TYPE_NODE && or.removeChild(or.childNodes[0]), "HTML" === nr.nodeName && or.documentElement && or.removeChild(or.documentElement)
            }
            if (dr && dr.nextSibling && dr.nextSibling.parentNode ? Zr.insertBefore(nr, dr.nextSibling) : Rr && Rr.parentNode ? Zr.contains(Rr) ? Zr.insertBefore(nr, Rr) : Zr.insertBefore(nr, null) : Zr.appendChild(nr), Xr(nr, rr.node.id), this.usingVirtualDom && "#text" === nr.nodeName && "STYLE" === Zr.nodeName && (null == (Vr = Zr.rules) ? void 0 : Vr.length) > 0 && (Zr.rules = []), DZ(nr, this.mirror)) {
              const rr = this.mirror.getId(nr),
                Wr = this.newDocumentQueue.find((Wr => Wr.parentId === rr));
              Wr && (this.attachDocumentToIframe(Wr, nr), this.newDocumentQueue = this.newDocumentQueue.filter((rr => rr !== Wr)))
            }(rr.previousId || rr.nextId) && this.legacy_resolveMissingNode(mr, Zr, nr, rr)
          };
        rr.adds.forEach((rr => {
          Vr(rr)
        }));
        const Zr = Date.now();
        for (; xr.length;) {
          const rr = UZ(xr);
          if (xr.length = 0, Date.now() - Zr > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", rr);
            break
          }
          for (const Wr of rr) {
            or.RH(Wr.value.parentId) ? zZ(Wr, (rr => {
              Vr(rr)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Wr)
          }
        }
        Object.keys(mr).length && Object.assign(this.legacy_missingNodeRetryMap, mr), FZ(rr.texts).forEach((Wr => {
          var mr;
          const xr = or.RH(Wr.id);
          if (!xr) {
            if (rr.removes.find((rr => rr.id === Wr.id))) return;
            return this.warnNodeNotFound(rr, Wr.id)
          }
          const Vr = xr.parentElement;
          if (Wr.value && Vr && "STYLE" === Vr.tagName ? xr.textContent = Po(Wr.value, this.cache) : xr.textContent = Wr.value, this.usingVirtualDom) {
            const rr = xr.parentNode;
            (null == (mr = null == rr ? void 0 : rr.rules) ? void 0 : mr.length) > 0 && (rr.rules = [])
          }
        })), rr.attributes.forEach((Wr => {
          var mr;
          const xr = or.RH(Wr.id);
          if (!xr) {
            if (rr.removes.find((rr => rr.id === Wr.id))) return;
            return this.warnNodeNotFound(rr, Wr.id)
          }
          for (const rr in Wr.attributes)
            if ("string" === typeof rr) {
              const Zr = Wr.attributes[rr];
              if (null === Zr) xr.removeAttribute(rr), "open" === rr && dR(xr, Wr);
              else if ("string" === typeof Zr) try {
                if ("_cssText" === rr && ("LINK" === xr.nodeName || "STYLE" === xr.nodeName)) try {
                  const rr = or.getMeta(xr),
                    mr = Vm({
                      ...rr,
                      attributes: {
                        ...rr.attributes,
                        ...Wr.attributes
                      }
                    }, {
                      doc: xr.ownerDocument,
                      mirror: or,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(rr.attributes, Wr.attributes);
                  const Vr = xr.nextSibling,
                    Zr = xr.parentNode;
                  if (mr && Zr) {
                    Zr.removeChild(xr), Zr.insertBefore(mr, Vr), or.replace(Wr.id, mr);
                    break
                  }
                } catch (Vr) {}
                if ("value" === rr && "TEXTAREA" === xr.nodeName) {
                  const rr = xr;
                  rr.childNodes.forEach((Wr => rr.removeChild(Wr)));
                  const Wr = null == (mr = xr.ownerDocument) ? void 0 : mr.createTextNode(Zr);
                  Wr && rr.appendChild(Wr)
                } else xr.setAttribute(rr, Zr);
                "rr_open_mode" === rr && "DIALOG" === xr.nodeName && ZR(xr, Wr)
              } catch (dr) {
                this.warn("An error occurred may due to the checkout feature.", dr)
              } else if ("style" === rr) {
                const rr = Zr,
                  Wr = xr;
                for (const or in rr)
                  if (!1 === rr[or]) Wr.style.removeProperty(or);
                  else if (rr[or] instanceof Array) {
                  const mr = rr[or];
                  Wr.style.setProperty(or, mr[0], mr[1])
                } else {
                  const mr = rr[or];
                  Wr.style.setProperty(or, mr)
                }
              }
            }
        }))
      }
      applyScroll(rr, Wr) {
        var or, mr;
        const xr = this.mirror.RH(rr.id);
        if (!xr) return this.debugNodeNotFound(rr, rr.id);
        const Vr = this.mirror.getMeta(xr);
        if (xr === this.iframe.contentDocument) null == (or = this.iframe.contentWindow) || or.scrollTo({
          top: rr.y,
          left: rr.x,
          behavior: Wr ? "auto" : "smooth"
        });
        else if ((null == Vr ? void 0 : Vr.type) === eZ.Document) null == (mr = xr.defaultView) || mr.scrollTo({
          top: rr.y,
          left: rr.x,
          behavior: Wr ? "auto" : "smooth"
        });
        else try {
          xr.scrollTo({
            top: rr.y,
            left: rr.x,
            behavior: Wr ? "auto" : "smooth"
          })
        } catch (Zr) {}
      }
      applyInput(rr) {
        const Wr = this.mirror.RH(rr.id);
        if (!Wr) return this.debugNodeNotFound(rr, rr.id);
        try {
          Wr.checked = rr.isChecked, Wr.value = rr.text
        } catch (or) {}
      }
      applySelection(rr) {
        try {
          const Wr = new Set,
            or = rr.zS.map((rr => {
              let {
                start: or,
                startOffset: mr,
                end: xr,
                endOffset: Vr
              } = rr;
              const Zr = this.mirror.RH(or),
                dr = this.mirror.RH(xr);
              if (!Zr || !dr) return;
              const Rr = new Range;
              Rr.setStart(Zr, mr), Rr.setEnd(dr, Vr);
              const gr = Zr.ownerDocument,
                Xr = null == gr ? void 0 : gr.getSelection();
              return Xr && Wr.add(Xr), {
                range: Rr,
                selection: Xr
              }
            }));
          Wr.forEach((rr => rr.removeAllRanges())), or.forEach((rr => {
            var Wr;
            return rr && (null == (Wr = rr.selection) ? void 0 : Wr.addRange(rr.range))
          }))
        } catch (Wr) {}
      }
      applyStyleSheetMutation(rr) {
        var Wr;
        let or = null;
        rr.styleId ? or = this.styleMirror.getStyle(rr.styleId) : rr.id && (or = (null == (Wr = this.mirror.RH(rr.id)) ? void 0 : Wr.sheet) || null), or && (rr.source === kZ.StyleSheetRule ? this.applyStyleSheetRule(rr, or) : rr.source === kZ.StyleDeclaration && this.applyStyleDeclaration(rr, or))
      }
      applyStyleSheetRule(rr, Wr) {
        var or, mr, xr, Vr;
        if (null == (or = rr.adds) || or.forEach((rr => {
            let {
              rule: or,
              index: mr
            } = rr;
            try {
              if (Array.isArray(mr)) {
                const {
                  positions: rr,
                  index: xr
                } = QZ(mr), Vr = lZ(Wr.cssRules, rr);
                null == Vr || Vr.insertRule(or, xr)
              } else {
                const rr = void 0 === mr ? void 0 : Math.min(mr, Wr.cssRules.length);
                null == Wr || Wr.insertRule(or, rr)
              }
            } catch (xr) {}
          })), null == (mr = rr.removes) || mr.forEach((rr => {
            let {
              index: or
            } = rr;
            try {
              if (Array.isArray(or)) {
                const {
                  positions: rr,
                  index: mr
                } = QZ(or), xr = lZ(Wr.cssRules, rr);
                null == xr || xr.deleteRule(mr || 0)
              } else null == Wr || Wr.deleteRule(or)
            } catch (mr) {}
          })), "string" === typeof rr.replace) try {
          null == (xr = Wr.replace) || xr.call(Wr, rr.replace)
        } catch (Zr) {}
        if ("string" === typeof rr.replaceSync) try {
          null == (Vr = Wr.replaceSync) || Vr.call(Wr, rr.replaceSync)
        } catch (Zr) {}
      }
      applyStyleDeclaration(rr, Wr) {
        if (rr.set) {
          const or = lZ(Wr.rules, rr.index);
          (null == or ? void 0 : or.style) && or.style.setProperty(rr.set.property, rr.set.value, rr.set.priority)
        }
        if (rr.remove) {
          const or = lZ(Wr.rules, rr.index);
          (null == or ? void 0 : or.style) && or.style.removeProperty(rr.remove.property)
        }
      }
      applyAdoptedStyleSheet(rr) {
        var Wr;
        const or = this.mirror.RH(rr.id);
        if (!or) return;
        null == (Wr = rr.styles) || Wr.forEach((rr => {
          var Wr;
          let mr = null,
            xr = null;
          if (LZ(or) ? xr = (null == (Wr = or.ownerDocument) ? void 0 : Wr.defaultView) || null : "#document" === or.nodeName && (xr = or.defaultView), xr) try {
            mr = new xr.CSSStyleSheet, this.styleMirror.add(mr, rr.styleId), this.applyStyleSheetRule({
              source: kZ.StyleSheetRule,
              adds: rr.rules
            }, mr)
          } catch (Vr) {}
        }));
        let mr = 0;
        const xr = (rr, Wr) => {
          const or = Wr.map((rr => this.styleMirror.getStyle(rr))).filter((rr => null !== rr));
          LZ(rr) ? rr.shadowRoot.adoptedStyleSheets = or : "#document" === rr.nodeName && (rr.adoptedStyleSheets = or), or.length !== Wr.length && mr < 10 && (setTimeout((() => xr(rr, Wr)), 0 + 100 * mr), mr++)
        };
        xr(or, rr.styleIds)
      }
      legacy_resolveMissingNode(rr, Wr, or, mr) {
        const {
          previousId: xr,
          nextId: Vr
        } = mr, Zr = xr && rr[xr], dr = Vr && rr[Vr];
        if (Zr) {
          const {
            node: mr,
            mutation: xr
          } = Zr;
          Wr.insertBefore(mr, or), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
        }
        if (dr) {
          const {
            node: mr,
            mutation: xr
          } = dr;
          Wr.insertBefore(mr, or.nextSibling), delete rr[xr.node.id], delete this.legacy_missingNodeRetryMap[xr.node.id], (xr.previousId || xr.nextId) && this.legacy_resolveMissingNode(rr, Wr, mr, xr)
        }
      }
      moveAndHover(rr, Wr, or, mr, xr) {
        const Vr = this.mirror.RH(or);
        if (!Vr) return this.debugNodeNotFound(xr, or);
        const Zr = KZ(Vr, this.iframe),
          dr = rr * Zr.absoluteScale + Zr.x,
          Rr = Wr * Zr.absoluteScale + Zr.y;
        this.mouse.style.left = `${dr}px`, this.mouse.style.top = `${Rr}px`, mr || this.drawMouseTail({
          x: dr,
          y: Rr
        }), this.hoverElements(Vr)
      }
      drawMouseTail(rr) {
        if (!this.mouseTail) return;
        const {
          lineCap: Wr,
          lineWidth: or,
          strokeStyle: mr,
          duration: xr
        } = !0 === this.config.mouseTail ? XR : Object.assign({}, XR, this.config.mouseTail), Vr = () => {
          if (!this.mouseTail) return;
          const rr = this.mouseTail.getContext("2d");
          rr && this.tailPositions.length && (rr.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), rr.beginPath(), rr.lineWidth = or, rr.lineCap = Wr, rr.strokeStyle = mr, rr.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Wr => rr.lineTo(Wr.x, Wr.y))), rr.stroke())
        };
        this.tailPositions.push(rr), Vr(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Wr => Wr !== rr)), Vr()
        }), xr / this.speedService.state.context.timer.speed)
      }
      hoverElements(rr) {
        var Wr;
        null == (Wr = this.lastHoveredRootNode || this.iframe.contentDocument) || Wr.querySelectorAll(".\\:hover").forEach((rr => {
          rr.classList.remove(":hover")
        })), this.lastHoveredRootNode = rr.getRootNode();
        let or = rr;
        for (; or;) or.classList && or.classList.add(":hover"), or = or.parentElement
      }
      isUserInteraction(rr) {
        return rr.type === OZ.IncrementalSnapshot && (rr.data.source > kZ.Mutation && rr.data.source <= kZ.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(tZ.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(rr, Wr) {
        this.warn(`Node with id '${Wr}' not found. `, rr)
      }
      warnCanvasMutationFailed(rr, Wr) {
        this.warn("Has error on canvas update", Wr, "canvas mutation:", rr)
      }
      debugNodeNotFound(rr, Wr) {
        this.debug(`Node with id '${Wr}' not found. `, rr)
      }
      warn() {
        if (this.config.showWarning) {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.config.logger.warn(gR, ...Wr)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.config.logger.log(gR, ...Wr)
        }
      }
    }
    const {
      addCustomEvent: ER
    } = kd, {
      freezePage: BR
    } = kd, {
      takeFullSnapshot: NR
    } = kd
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);