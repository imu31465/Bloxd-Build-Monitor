/*! For license information please see bvbs3a.308.8d8b7e92.chunk.js.LICENSE.txt */
export const id = 308;
export const ids = [308];
export const modules = {
  42005: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => nB,
      f: () => wB,
      i: () => DB,
      k: () => Tf
    });
    var Kx, rx = Object.defineProperty,
      vx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? rx(xx, Ex, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Hx
      }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
      Bx = Object.defineProperty,
      ox = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Bx(xx, Ex, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Hx
      }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
      fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
    const cx = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Tx = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      px = {},
      hx = {};

    function Px(xx) {
      if (px[xx]) return px[xx];
      const Ex = globalThis[xx],
        Hx = Ex.prototype,
        Kx = xx in cx ? cx[xx] : void 0,
        rx = Boolean(Kx && Kx.every((xx => {
          var Ex, Kx;
          return Boolean(null == (Kx = null == (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) ? void 0 : Ex.get) ? void 0 : Kx.toString().includes("[native code]"))
        }))),
        vx = xx in Tx ? Tx[xx] : void 0,
        Bx = Boolean(vx && vx.every((xx => {
          var Ex;
          return "function" === typeof Hx[xx] && (null == (Ex = Hx[xx]) ? void 0 : Ex.toString().includes("[native code]"))
        })));
      if (rx && Bx && !globalThis.Zone) return px[xx] = Ex.prototype, Ex.prototype;
      try {
        const Kx = document.createElement("iframe");
        Kx.style.display = "none", document.body.appendChild(Kx);
        const rx = Kx.contentWindow;
        if (!rx) return Ex.prototype;
        const vx = rx[xx].prototype;
        if (!vx) return Kx.remove(), Hx;
        const Bx = navigator.userAgent;
        return Bx.includes("Safari") && !Bx.includes("Chrome") ? (Kx.classList.add("rr-block"), Kx.setAttribute("__rrwebUntaintedMutationObserver", ""), hx[xx] = () => Kx.remove()) : Kx.remove(), px[xx] = vx
      } catch {
        return Hx
      }
    }
    const Zx = {};

    function jx(xx, Ex, Hx) {
      var Kx, rx;
      const vx = null == (Kx = Zx[xx]) ? void 0 : Kx[Hx];
      if (vx) return vx.call(Ex);
      const Bx = Px(xx),
        ox = null == (rx = Object.getOwnPropertyDescriptor(Bx, Hx)) ? void 0 : rx.get;
      return ox ? ((Zx[xx] || (Zx[xx] = {}))[Hx] = ox, ox.call(Ex)) : Ex[Hx]
    }
    const Yx = {};

    function Sx(xx, Ex, Hx) {
      const Kx = `${xx}.${String(Hx)}`;
      if (Yx[Kx]) return Yx[Kx].bind(Ex);
      const rx = Px(xx)[Hx];
      return "function" !== typeof rx ? Ex[Hx] : (Yx[Kx] = rx, rx.bind(Ex))
    }
    let dx = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (dx = () => (new Date).getTime());
    const Gx = {
      ownerDocument: function(xx) {
        return jx("Node", xx, "ownerDocument")
      },
      childNodes: function(xx) {
        return jx("Node", xx, "childNodes")
      },
      parentNode: function(xx) {
        return jx("Node", xx, "parentNode")
      },
      parentElement: function(xx) {
        return jx("Node", xx, "parentElement")
      },
      textContent: function(xx) {
        return jx("Node", xx, "textContent")
      },
      firstChild: function(xx) {
        return jx("Node", xx, "firstChild")
      },
      lastChild: function(xx) {
        return jx("Node", xx, "lastChild")
      },
      nextSibling: function(xx) {
        return jx("Node", xx, "nextSibling")
      },
      previousSibling: function(xx) {
        return jx("Node", xx, "previousSibling")
      },
      contains: function(xx, Ex) {
        return Sx("Node", xx, "contains")(Ex)
      },
      getRootNode: function(xx) {
        return Sx("Node", xx, "getRootNode")()
      },
      host: function(xx) {
        return xx && "host" in xx ? jx("ShadowRoot", xx, "host") : null
      },
      styleSheets: function(xx) {
        return xx.styleSheets
      },
      shadowRoot: function(xx) {
        return xx && "shadowRoot" in xx ? jx("Element", xx, "shadowRoot") : null
      },
      querySelector: function(xx, Ex) {
        return jx("Element", xx, "querySelector")(Ex)
      },
      querySelectorAll: function(xx, Ex) {
        return jx("Element", xx, "querySelectorAll")(Ex)
      },
      nowTimestamp: dx,
      mutationObserverCtor: function() {
        return [Px("MutationObserver").constructor, hx.MutationObserver ?? (() => {})]
      },
      patch: function(xx, Ex, Hx) {
        try {
          if (!(Ex in xx)) return () => {};
          const Kx = xx[Ex],
            rx = Hx(Kx);
          return "function" === typeof rx && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
            __rrweb_original__: {
              enumerable: !1,
              value: Kx
            }
          })), xx[Ex] = rx, () => {
            xx[Ex] = Kx
          }
        } catch {
          return () => {}
        }
      }
    };

    function ux(xx) {
      return xx.nodeType === xx.ELEMENT_NODE
    }

    function ax(xx) {
      const Ex = xx && "host" in xx && "mode" in xx && Gx.host(xx) || null;
      return Boolean(Ex && "shadowRoot" in Ex && Gx.shadowRoot(Ex) === xx)
    }

    function Rx(xx) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
    }

    function tx(xx) {
      try {
        const Hx = xx.rules || xx.cssRules;
        if (!Hx) return null;
        let Kx = xx.href;
        !Kx && xx.ownerNode && (Kx = xx.ownerNode.baseURI);
        const rx = Array.from(Hx, (xx => Ax(xx, Kx))).join("");
        return (Ex = rx).includes(" background-clip: text;") && !Ex.includes(" -webkit-background-clip: text;") && (Ex = Ex.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Ex
      } catch (Hx) {
        return null
      }
      var Ex
    }

    function Ax(xx, Ex) {
      if (function(xx) {
          return "styleSheet" in xx
        }(xx)) {
        let Ex;
        try {
          Ex = tx(xx.styleSheet) || function(xx) {
            const {
              cssText: Ex
            } = xx;
            if (Ex.split('"').length < 3) return Ex;
            const Hx = ["@import", `url(${JSON.stringify(xx.href)})`];
            return "" === xx.layerName ? Hx.push("layer") : xx.layerName && Hx.push(`layer(${xx.layerName})`), xx.supportsText && Hx.push(`supports(${xx.supportsText})`), xx.media.length && Hx.push(xx.media.mediaText), Hx.join(" ") + ";"
          }(xx)
        } catch (Hx) {
          Ex = xx.cssText
        }
        return xx.styleSheet.href ? lx(Ex, xx.styleSheet.href) : Ex
      } {
        let Hx = xx.cssText;
        return function(xx) {
          return "selectorText" in xx
        }(xx) && xx.selectorText.includes(":") && (Hx = function(xx) {
          const Ex = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return xx.replace(Ex, "$1\\$2")
        }(Hx)), Ex ? lx(Hx, Ex) : Hx
      }
    }
    class bx {
      constructor() {
        ox(this, "idNodeMap", new Map), ox(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Ex;
        if (!xx) return -1;
        return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
      }
      HJ(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Ex = this.getId(xx);
        this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Ex) {
        const Hx = Ex.id;
        this.idNodeMap.set(Hx, xx), this.nodeMetaMap.set(xx, Ex)
      }
      replace(xx, Ex) {
        const Hx = this.HJ(xx);
        if (Hx) {
          const xx = this.nodeMetaMap.get(Hx);
          xx && this.nodeMetaMap.set(Ex, xx)
        }
        this.idNodeMap.set(xx, Ex)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Qx() {
      return new bx
    }

    function nx(xx) {
      let {
        element: Ex,
        maskInputOptions: Hx,
        tagName: Kx,
        type: rx,
        value: vx,
        maskInputFn: Bx
      } = xx, ox = vx || "";
      const fx = rx && wx(rx);
      return (Hx[Kx.toLowerCase()] || fx && Hx[fx]) && (ox = Bx ? Bx(ox, Ex) : "*".repeat(ox.length)), ox
    }

    function wx(xx) {
      return xx.toLowerCase()
    }
    const Dx = "__rrweb_original__";

    function Fx(xx) {
      const Ex = xx.type;
      return xx.hasAttribute("data-rr-is-password") ? "password" : Ex ? wx(Ex) : null
    }

    function Xx(xx, Ex) {
      let Hx;
      try {
        Hx = new URL(xx, Ex ?? window.location.href)
      } catch (rx) {
        return null
      }
      const Kx = Hx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Kx ? void 0 : Kx[1]) ?? null
    }
    const qx = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      gx = /^(?:[a-z+]+:)?\/\//i,
      Vx = /^www\..*/i,
      Ix = /^(data:)([^,]*),(.*)/i;

    function lx(xx, Ex) {
      return (xx || "").replace(qx, ((xx, Hx, Kx, rx, vx, Bx) => {
        const ox = Kx || vx || Bx,
          fx = Hx || rx || "";
        if (!ox) return xx;
        if (gx.test(ox) || Vx.test(ox)) return `url(${fx}${ox}${fx})`;
        if (Ix.test(ox)) return `url(${fx}${ox}${fx})`;
        if ("/" === ox[0]) return `url(${fx}${function(xx){let Ex="";return Ex=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Ex=Ex.split("?")[0],Ex}(Ex)+ox}${fx})`;
        const cx = ox.split("#")[0],
          Tx = ox.substring(cx.length),
          px = Ex.split("#")[0].split("/"),
          hx = cx.split("/");
        px.pop();
        for (const Ex of hx) "." !== Ex && (".." === Ex ? px.pop() : px.push(Ex));
        return `url(${fx}${px.join("/")}${Tx}${fx})`
      }))
    }
    const yx = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ux = new RegExp(`${yx}|\\b(0)px?`, "g"),
      kx = new RegExp(yx, "g");

    function Mx(xx) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(kx, "") : xx.replace(Ux, "$1")
    }

    function Jx(xx, Ex) {
      return function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Kx = Array.from(Ex.childNodes),
          rx = [];
        let vx = 0;
        if (Kx.length > 1 && xx && "string" === typeof xx) {
          let Ex = Mx(xx, Hx);
          const Bx = Ex.length / xx.length;
          for (let ox = 1; ox < Kx.length; ox++)
            if (Kx[ox].textContent && "string" === typeof Kx[ox].textContent) {
              const fx = Mx(Kx[ox].textContent, Hx),
                cx = 100;
              let Tx = 3;
              for (; Tx < fx.length && (fx[Tx].match(/[a-zA-Z0-9]/) || -1 !== fx.indexOf(fx.substring(0, Tx), 1)); Tx++);
              for (; Tx < fx.length; Tx++) {
                let px = fx.substring(0, Tx),
                  hx = Ex.split(px),
                  Px = -1;
                if (2 === hx.length) Px = hx[0].length;
                else if (hx.length > 2 && "" === hx[0] && "" !== Kx[ox - 1].textContent) Px = Ex.indexOf(px, 1);
                else if (1 === hx.length) {
                  if (px = px.substring(0, px.length - 1), hx = Ex.split(px), hx.length <= 1) return rx.push(xx), rx;
                  Tx = cx + 1
                } else Tx === fx.length - 1 && (Px = Ex.indexOf(px));
                if (hx.length >= 2 && Tx > cx) {
                  const xx = Kx[ox - 1].textContent;
                  if (xx && "string" === typeof xx) {
                    const Hx = Mx(xx).length;
                    Px = Ex.indexOf(px, Hx)
                  } - 1 === Px && (Px = hx[0].length)
                }
                if (-1 !== Px) {
                  let ox = Math.floor(Px / Bx);
                  for (; ox > 0 && ox < xx.length;) {
                    if (vx += 1, vx > 50 * Kx.length) return rx.push(xx), rx;
                    const fx = Mx(xx.substring(0, ox), Hx);
                    if (fx.length === Px) {
                      rx.push(xx.substring(0, ox)), xx = xx.substring(ox), Ex = Ex.substring(Px);
                      break
                    }
                    fx.length < Px ? ox += Math.max(1, Math.floor((Px - fx.length) / Bx)) : ox -= Math.max(1, Math.floor((fx.length - Px) * Bx))
                  }
                  break
                }
              }
            }
        }
        return rx.push(xx), rx
      }(xx, Ex).join("/* rr_split */")
    }
    let ex = 1;
    const mx = new RegExp("[^a-z0-9-_:]");

    function Lx() {
      return ex++
    }
    let Ox, Wx;
    const ix = /^[^ \t\n\r\u000c]+/,
      zx = /^[, \t\n\r\u000c]+/;
    const Nx = new WeakMap;

    function Cx(xx, Ex) {
      return Ex && "" !== Ex.trim() ? xE(xx, Ex) : Ex
    }

    function sx(xx) {
      return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
    }

    function xE(xx, Ex) {
      let Hx = Nx.get(xx);
      if (Hx || (Hx = xx.createElement("a"), Nx.set(xx, Hx)), Ex) {
        if (Ex.startsWith("blob:") || Ex.startsWith("data:")) return Ex
      } else Ex = "";
      return Hx.setAttribute("href", Ex), Hx.href
    }

    function EE(xx, Ex, Hx, Kx) {
      return Kx ? "src" === Hx || "href" === Hx && ("use" !== Ex || "#" !== Kx[0]) || "xlink:href" === Hx && "#" !== Kx[0] || "background" === Hx && ["table", "td", "th"].includes(Ex) ? Cx(xx, Kx) : "srcset" === Hx ? function(xx, Ex) {
        if ("" === Ex.trim()) return Ex;
        let Hx = 0;

        function Kx(xx) {
          let Kx;
          const rx = xx.exec(Ex.substring(Hx));
          return rx ? (Kx = rx[0], Hx += Kx.length, Kx) : ""
        }
        const rx = [];
        for (; Kx(zx), !(Hx >= Ex.length);) {
          let vx = Kx(ix);
          if ("," === vx.slice(-1)) vx = Cx(xx, vx.substring(0, vx.length - 1)), rx.push(vx);
          else {
            let Kx = "";
            vx = Cx(xx, vx);
            let Bx = !1;
            for (;;) {
              const xx = Ex.charAt(Hx);
              if ("" === xx) {
                rx.push((vx + Kx).trim());
                break
              }
              if (Bx) ")" === xx && (Bx = !1);
              else {
                if ("," === xx) {
                  Hx += 1, rx.push((vx + Kx).trim());
                  break
                }
                "(" === xx && (Bx = !0)
              }
              Kx += xx, Hx += 1
            }
          }
        }
        return rx.join(", ")
      }(xx, Kx) : "style" === Hx ? lx(Kx, xE(xx)) : "object" === Ex && "data" === Hx ? Cx(xx, Kx) : Kx : Kx
    }

    function HE(xx, Ex, Hx) {
      return ["video", "audio"].includes(xx) && "autoplay" === wx(Ex)
    }

    function KE(xx, Ex, Hx) {
      if (!xx) return !1;
      if (xx.nodeType !== xx.ELEMENT_NODE) return !!Hx && KE(Gx.parentNode(xx), Ex, Hx);
      for (let Kx = xx.classList.length; Kx--;) {
        const Hx = xx.classList[Kx];
        if (Ex.test(Hx)) return !0
      }
      return !!Hx && KE(Gx.parentNode(xx), Ex, Hx)
    }

    function rE(xx, Ex, Hx, Kx) {
      let rx;
      if (ux(xx)) {
        if (rx = xx, !Gx.childNodes(rx).length) return !1
      } else {
        if (null === Gx.parentElement(xx)) return !1;
        rx = Gx.parentElement(xx)
      }
      try {
        if ("string" === typeof Ex) {
          if (Kx) {
            if (rx.closest(`.${Ex}`)) return !0
          } else if (rx.classList.contains(Ex)) return !0
        } else if (KE(rx, Ex, Kx)) return !0;
        if (Hx)
          if (Kx) {
            if (rx.closest(Hx)) return !0
          } else if (rx.matches(Hx)) return !0
      } catch (vx) {}
      return !1
    }

    function vE(xx, Ex) {
      const {
        doc: Hx,
        mirror: Kx,
        blockClass: rx,
        blockSelector: vx,
        needsMask: Bx,
        inlineStylesheet: ox,
        maskInputOptions: cx = {},
        maskTextFn: Tx,
        maskInputFn: px,
        dataURLOptions: hx = {},
        inlineImages: Px,
        recordCanvas: Zx,
        keepIframeSrcFn: jx,
        newlyAddedElement: Yx = !1,
        cssCaptured: Sx = !1
      } = Ex, dx = function(xx, Ex) {
        if (!Ex.hasNode(xx)) return;
        const Hx = Ex.getId(xx);
        return 1 === Hx ? void 0 : Hx
      }(Hx, Kx);
      switch (xx.nodeType) {
        case xx.DOCUMENT_NODE:
          return "CSS1Compat" !== xx.compatMode ? {
            type: fx.Document,
            childNodes: [],
            compatMode: xx.compatMode
          } : {
            type: fx.Document,
            childNodes: []
          };
        case xx.DOCUMENT_TYPE_NODE:
          return {
            type: fx.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: dx
          };
        case xx.ELEMENT_NODE:
          return function(xx, Ex) {
            const {
              doc: Hx,
              blockClass: Kx,
              blockSelector: rx,
              inlineStylesheet: vx,
              maskInputOptions: Bx = {},
              maskInputFn: ox,
              dataURLOptions: cx = {},
              inlineImages: Tx,
              recordCanvas: px,
              keepIframeSrcFn: hx,
              newlyAddedElement: Px = !1,
              rootId: Zx
            } = Ex, jx = function(xx, Ex, Hx) {
              try {
                if ("string" === typeof Ex) {
                  if (xx.classList.contains(Ex)) return !0
                } else
                  for (let Hx = xx.classList.length; Hx--;) {
                    const Kx = xx.classList[Hx];
                    if (Ex.test(Kx)) return !0
                  }
                if (Hx) return xx.matches(Hx)
              } catch (Kx) {}
              return !1
            }(xx, Kx, rx), Yx = function(xx) {
              if (xx instanceof HTMLFormElement) return "form";
              const Ex = wx(xx.tagName);
              return mx.test(Ex) ? "div" : Ex
            }(xx);
            let Sx = {};
            const dx = xx.attributes.length;
            for (let fx = 0; fx < dx; fx++) {
              const Ex = xx.attributes[fx];
              HE(Yx, Ex.name, Ex.value) || (Sx[Ex.name] = EE(Hx, Yx, wx(Ex.name), Ex.value))
            }
            if ("link" === Yx && vx) {
              const Ex = Array.from(Hx.styleSheets).find((Ex => Ex.href === xx.href));
              let Kx = null;
              Ex && (Kx = tx(Ex)), Kx && (delete Sx.rel, delete Sx.href, Sx._cssText = Kx)
            }
            if ("style" === Yx && xx.sheet) {
              let Ex = tx(xx.sheet);
              Ex && (xx.childNodes.length > 1 && (Ex = Jx(Ex, xx)), Sx._cssText = Ex)
            }
            if (["input", "textarea", "select"].includes(Yx)) {
              const Ex = xx.value,
                Hx = xx.checked;
              "radio" !== Sx.type && "checkbox" !== Sx.type && "submit" !== Sx.type && "button" !== Sx.type && Ex ? Sx.value = nx({
                element: xx,
                type: Fx(xx),
                tagName: Yx,
                value: Ex,
                maskInputOptions: Bx,
                maskInputFn: ox
              }) : Hx && (Sx.checked = Hx)
            }
            "option" === Yx && (xx.selected && !Bx.select ? Sx.selected = !0 : delete Sx.selected);
            "dialog" === Yx && xx.open && (Sx.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Yx && px)
              if ("2d" === xx.__context)(function(xx) {
                const Ex = xx.getContext("2d");
                if (!Ex) return !0;
                for (let Hx = 0; Hx < xx.width; Hx += 50)
                  for (let Kx = 0; Kx < xx.height; Kx += 50) {
                    const rx = Ex.getImageData,
                      vx = Dx in rx ? rx[Dx] : rx;
                    if (new Uint32Array(vx.call(Ex, Hx, Kx, Math.min(50, xx.width - Hx), Math.min(50, xx.height - Kx)).data.buffer).some((xx => 0 !== xx))) return !1
                  }
                return !0
              })(xx) || (Sx.rr_dataURL = xx.toDataURL(cx.type, cx.quality));
              else if (!("__context" in xx)) {
              const Ex = xx.toDataURL(cx.type, cx.quality),
                Kx = Hx.createElement("canvas");
              Kx.width = xx.width, Kx.height = xx.height;
              Ex !== Kx.toDataURL(cx.type, cx.quality) && (Sx.rr_dataURL = Ex)
            }
            if ("img" === Yx && Tx) {
              Ox || (Ox = Hx.createElement("canvas"), Wx = Ox.getContext("2d"));
              const Ex = xx,
                Kx = Ex.currentSrc || Ex.getAttribute("src") || "<unknown-src>",
                rx = Ex.crossOrigin,
                vx = () => {
                  Ex.removeEventListener("load", vx);
                  try {
                    Ox.width = Ex.naturalWidth, Ox.height = Ex.naturalHeight, Wx.drawImage(Ex, 0, 0), Sx.rr_dataURL = Ox.toDataURL(cx.type, cx.quality)
                  } catch (xx) {
                    if ("anonymous" !== Ex.crossOrigin) return Ex.crossOrigin = "anonymous", void(Ex.complete && 0 !== Ex.naturalWidth ? vx() : Ex.addEventListener("load", vx));
                    console.warn(`Cannot inline img src=${Kx}! Error: ${xx}`)
                  }
                  "anonymous" === Ex.crossOrigin && (rx ? Sx.crossOrigin = rx : Ex.removeAttribute("crossorigin"))
                };
              Ex.complete && 0 !== Ex.naturalWidth ? vx() : Ex.addEventListener("load", vx)
            }
            if (["audio", "video"].includes(Yx)) {
              const Ex = Sx;
              Ex.rr_mediaState = xx.paused ? "paused" : "played", Ex.rr_mediaCurrentTime = xx.currentTime, Ex.rr_mediaPlaybackRate = xx.playbackRate, Ex.rr_mediaMuted = xx.muted, Ex.rr_mediaLoop = xx.loop, Ex.rr_mediaVolume = xx.volume
            }
            Px || (xx.scrollLeft && (Sx.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (Sx.rr_scrollTop = xx.scrollTop));
            if (jx) {
              const {
                width: Ex,
                height: Hx
              } = xx.getBoundingClientRect();
              Sx = {
                class: Sx.class,
                rr_width: `${Ex}px`,
                rr_height: `${Hx}px`
              }
            }
            "iframe" !== Yx || hx(Sx.src) || (xx.contentDocument || (Sx.rr_src = Sx.src), delete Sx.src);
            let Gx;
            try {
              customElements.get(Yx) && (Gx = !0)
            } catch (ux) {}
            return {
              type: fx.Element,
              tagName: Yx,
              attributes: Sx,
              childNodes: [],
              isSVG: sx(xx) || void 0,
              needBlock: jx,
              rootId: Zx,
              isCustom: Gx
            }
          }(xx, {
            doc: Hx,
            blockClass: rx,
            blockSelector: vx,
            inlineStylesheet: ox,
            maskInputOptions: cx,
            maskInputFn: px,
            dataURLOptions: hx,
            inlineImages: Px,
            recordCanvas: Zx,
            keepIframeSrcFn: jx,
            newlyAddedElement: Yx,
            rootId: dx
          });
        case xx.TEXT_NODE:
          return function(xx, Ex) {
            const {
              needsMask: Hx,
              maskTextFn: Kx,
              rootId: rx,
              cssCaptured: vx
            } = Ex, Bx = Gx.parentNode(xx), ox = Bx && Bx.tagName;
            let cx = "";
            const Tx = "STYLE" === ox || void 0,
              px = "SCRIPT" === ox || void 0;
            px ? cx = "SCRIPT_PLACEHOLDER" : vx || (cx = Gx.textContent(xx), Tx && cx && (cx = lx(cx, xE(Ex.doc))));
            !Tx && !px && cx && Hx && (cx = Kx ? Kx(cx, Gx.parentElement(xx)) : cx.replace(/[\S]/g, "*"));
            return {
              type: fx.Text,
              textContent: cx || "",
              rootId: rx
            }
          }(xx, {
            doc: Hx,
            needsMask: Bx,
            maskTextFn: Tx,
            rootId: dx,
            cssCaptured: Sx
          });
        case xx.CDATA_SECTION_NODE:
          return {
            type: fx.CDATA, textContent: "", rootId: dx
          };
        case xx.COMMENT_NODE:
          return {
            type: fx.Comment, textContent: Gx.textContent(xx) || "", rootId: dx
          };
        default:
          return !1
      }
    }

    function BE(xx) {
      return void 0 === xx || null === xx ? "" : xx.toLowerCase()
    }

    function oE(xx) {
      return !0 === xx || "all" === xx ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === xx,
        headMetaDescKeywords: "all" === xx,
        headTitleMutations: "all" === xx
      } : xx || {}
    }

    function fE(xx, Ex) {
      const {
        doc: Hx,
        mirror: Kx,
        blockClass: rx,
        blockSelector: vx,
        maskTextClass: Bx,
        maskTextSelector: ox,
        skipChild: cx = !1,
        inlineStylesheet: Tx = !0,
        maskInputOptions: px = {},
        maskTextFn: hx,
        maskInputFn: Px,
        slimDOMOptions: Zx,
        dataURLOptions: jx = {},
        inlineImages: Yx = !1,
        recordCanvas: Sx = !1,
        onSerialize: dx,
        onIframeLoad: tx,
        iframeLoadTimeout: Ax = 5e3,
        onStylesheetLoad: bx,
        stylesheetLoadTimeout: Qx = 5e3,
        keepIframeSrcFn: nx = () => !1,
        newlyAddedElement: wx = !1,
        cssCaptured: Dx = !1
      } = Ex;
      let {
        needsMask: Fx
      } = Ex, {
        preserveWhiteSpace: qx = !0
      } = Ex;
      if (!Fx) {
        Fx = rE(xx, Bx, ox, void 0 === Fx)
      }
      const gx = vE(xx, {
        doc: Hx,
        mirror: Kx,
        blockClass: rx,
        blockSelector: vx,
        needsMask: Fx,
        inlineStylesheet: Tx,
        maskInputOptions: px,
        maskTextFn: hx,
        maskInputFn: Px,
        dataURLOptions: jx,
        inlineImages: Yx,
        recordCanvas: Sx,
        keepIframeSrcFn: nx,
        newlyAddedElement: wx,
        cssCaptured: Dx
      });
      if (!gx) return console.warn(xx, "not serialized"), null;
      let Vx;
      Vx = Kx.hasNode(xx) ? Kx.getId(xx) : function(xx, Ex) {
        if (Ex.comment && xx.type === fx.Comment) return !0;
        if (xx.type === fx.Element) {
          if (Ex.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Xx(xx.attributes.href))) return !0;
          if (Ex.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (BE(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === BE(xx.attributes.name) || "icon" === BE(xx.attributes.rel) || "apple-touch-icon" === BE(xx.attributes.rel) || "shortcut icon" === BE(xx.attributes.rel)))) return !0;
          if ("meta" === xx.tagName) {
            if (Ex.headMetaDescKeywords && BE(xx.attributes.name).match(/^description|keywords$/)) return !0;
            if (Ex.headMetaSocial && (BE(xx.attributes.property).match(/^(og|twitter|fb):/) || BE(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === BE(xx.attributes.name))) return !0;
            if (Ex.headMetaRobots && ("robots" === BE(xx.attributes.name) || "googlebot" === BE(xx.attributes.name) || "bingbot" === BE(xx.attributes.name))) return !0;
            if (Ex.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
            if (Ex.headMetaAuthorship && ("author" === BE(xx.attributes.name) || "generator" === BE(xx.attributes.name) || "framework" === BE(xx.attributes.name) || "publisher" === BE(xx.attributes.name) || "progid" === BE(xx.attributes.name) || BE(xx.attributes.property).match(/^article:/) || BE(xx.attributes.property).match(/^product:/))) return !0;
            if (Ex.headMetaVerification && ("google-site-verification" === BE(xx.attributes.name) || "yandex-verification" === BE(xx.attributes.name) || "csrf-token" === BE(xx.attributes.name) || "p:domain_verify" === BE(xx.attributes.name) || "verify-v1" === BE(xx.attributes.name) || "verification" === BE(xx.attributes.name) || "shopify-checkout-api-token" === BE(xx.attributes.name))) return !0
          }
        }
        return !1
      }(gx, Zx) || !qx && gx.type === fx.Text && !gx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Lx();
      const Ix = Object.assign(gx, {
        id: Vx
      });
      if (Kx.add(xx, Ix), -2 === Vx) return null;
      dx && dx(xx);
      let lx = !cx;
      if (Ix.type === fx.Element) {
        lx = lx && !Ix.needBlock, delete Ix.needBlock;
        const Ex = Gx.shadowRoot(xx);
        Ex && Rx(Ex) && (Ix.isShadowHost = !0)
      }
      if ((Ix.type === fx.Document || Ix.type === fx.Element) && lx) {
        Zx.headWhitespace && Ix.type === fx.Element && "head" === Ix.tagName && (qx = !1);
        const Ex = {
          doc: Hx,
          mirror: Kx,
          blockClass: rx,
          blockSelector: vx,
          needsMask: Fx,
          maskTextClass: Bx,
          maskTextSelector: ox,
          skipChild: cx,
          inlineStylesheet: Tx,
          maskInputOptions: px,
          maskTextFn: hx,
          maskInputFn: Px,
          slimDOMOptions: Zx,
          dataURLOptions: jx,
          inlineImages: Yx,
          recordCanvas: Sx,
          preserveWhiteSpace: qx,
          onSerialize: dx,
          onIframeLoad: tx,
          iframeLoadTimeout: Ax,
          onStylesheetLoad: bx,
          stylesheetLoadTimeout: Qx,
          keepIframeSrcFn: nx,
          cssCaptured: !1
        };
        if (Ix.type === fx.Element && "textarea" === Ix.tagName && void 0 !== Ix.attributes.value);
        else {
          Ix.type === fx.Element && void 0 !== Ix.attributes._cssText && "string" === typeof Ix.attributes._cssText && (Ex.cssCaptured = !0);
          for (const Hx of Array.from(Gx.childNodes(xx))) {
            const xx = fE(Hx, Ex);
            xx && Ix.childNodes.push(xx)
          }
        }
        let ax = null;
        if (ux(xx) && (ax = Gx.shadowRoot(xx)))
          for (const xx of Array.from(Gx.childNodes(ax))) {
            const Hx = fE(xx, Ex);
            Hx && (Rx(ax) && (Hx.isShadow = !0), Ix.childNodes.push(Hx))
          }
      }
      const yx = Gx.parentNode(xx);
      return yx && ax(yx) && Rx(yx) && (Ix.isShadow = !0), Ix.type === fx.Element && "iframe" === Ix.tagName && function(xx, Ex, Hx) {
        const Kx = xx.contentWindow;
        if (!Kx) return;
        let rx, vx = !1;
        try {
          rx = Kx.document.readyState
        } catch (ox) {
          return
        }
        if ("complete" !== rx) {
          const Kx = setTimeout((() => {
            vx || (Ex(), vx = !0)
          }), Hx);
          return void xx.addEventListener("load", (() => {
            clearTimeout(Kx), vx = !0, Ex()
          }))
        }
        const Bx = "about:blank";
        if (Kx.location.href !== Bx || xx.src === Bx || "" === xx.src) return setTimeout(Ex, 0), xx.addEventListener("load", Ex);
        xx.addEventListener("load", Ex)
      }(xx, (() => {
        const Ex = xx.contentDocument;
        if (Ex && tx) {
          const Hx = fE(Ex, {
            doc: Ex,
            mirror: Kx,
            blockClass: rx,
            blockSelector: vx,
            needsMask: Fx,
            maskTextClass: Bx,
            maskTextSelector: ox,
            skipChild: !1,
            inlineStylesheet: Tx,
            maskInputOptions: px,
            maskTextFn: hx,
            maskInputFn: Px,
            slimDOMOptions: Zx,
            dataURLOptions: jx,
            inlineImages: Yx,
            recordCanvas: Sx,
            preserveWhiteSpace: qx,
            onSerialize: dx,
            onIframeLoad: tx,
            iframeLoadTimeout: Ax,
            onStylesheetLoad: bx,
            stylesheetLoadTimeout: Qx,
            keepIframeSrcFn: nx
          });
          Hx && tx(xx, Hx)
        }
      }), Ax), Ix.type === fx.Element && "link" === Ix.tagName && "string" === typeof Ix.attributes.rel && ("stylesheet" === Ix.attributes.rel || "preload" === Ix.attributes.rel && "string" === typeof Ix.attributes.href && "css" === Xx(Ix.attributes.href)) && function(xx, Ex, Hx) {
        let Kx, rx = !1;
        try {
          Kx = xx.sheet
        } catch (Bx) {
          return
        }
        if (Kx) return;
        const vx = setTimeout((() => {
          rx || (Ex(), rx = !0)
        }), Hx);
        xx.addEventListener("load", (() => {
          clearTimeout(vx), rx = !0, Ex()
        }))
      }(xx, (() => {
        if (bx) {
          const Ex = fE(xx, {
            doc: Hx,
            mirror: Kx,
            blockClass: rx,
            blockSelector: vx,
            needsMask: Fx,
            maskTextClass: Bx,
            maskTextSelector: ox,
            skipChild: !1,
            inlineStylesheet: Tx,
            maskInputOptions: px,
            maskTextFn: hx,
            maskInputFn: Px,
            slimDOMOptions: Zx,
            dataURLOptions: jx,
            inlineImages: Yx,
            recordCanvas: Sx,
            preserveWhiteSpace: qx,
            onSerialize: dx,
            onIframeLoad: tx,
            iframeLoadTimeout: Ax,
            onStylesheetLoad: bx,
            stylesheetLoadTimeout: Qx,
            keepIframeSrcFn: nx
          });
          Ex && bx(xx, Ex)
        }
      }), Qx), Ix
    }
    const cE = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      TE = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(xx) {
            xx.params.match(cE) && (xx.params = xx.params.replace(cE, "$1-$2"))
          }
        })
      },
      pE = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const xx = [];
          return {
            Rule: function(Ex) {
              -1 === xx.indexOf(Ex) && (xx.push(Ex), Ex.selectors.forEach((function(xx) {
                xx.includes(":hover") && (Ex.selector += ",\n" + xx.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function hE(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function PE(xx) {
      if (xx.__esModule) return xx;
      var Ex = xx.default;
      if ("function" == typeof Ex) {
        var Hx = function xx() {
          return this instanceof xx ? Reflect.construct(Ex, arguments, this.constructor) : Ex.apply(this, arguments)
        };
        Hx.prototype = Ex.prototype
      } else Hx = {};
      return Object.defineProperty(Hx, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(Ex) {
        var Kx = Object.getOwnPropertyDescriptor(xx, Ex);
        Object.defineProperty(Hx, Ex, Kx.get ? Kx : {
          enumerable: !0,
          get: function() {
            return xx[Ex]
          }
        })
      })), Hx
    }
    var ZE, jE = {
      exports: {}
    };

    function YE() {
      if (ZE) return jE.exports;
      ZE = 1;
      var xx = String,
        Ex = function() {
          return {
            isColorSupported: !1,
            reset: xx,
            bold: xx,
            dim: xx,
            italic: xx,
            underline: xx,
            inverse: xx,
            hidden: xx,
            strikethrough: xx,
            black: xx,
            red: xx,
            green: xx,
            yellow: xx,
            blue: xx,
            magenta: xx,
            cyan: xx,
            white: xx,
            gray: xx,
            bgBlack: xx,
            bgRed: xx,
            bgGreen: xx,
            bgYellow: xx,
            bgBlue: xx,
            bgMagenta: xx,
            bgCyan: xx,
            bgWhite: xx
          }
        };
      return jE.exports = Ex(), jE.exports.createColors = Ex, jE.exports
    }
    const SE = PE(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var dE, GE;

    function uE() {
      if (GE) return dE;
      GE = 1;
      let xx = YE(),
        Ex = SE;
      class Hx extends Error {
        constructor(xx, Ex, Kx, rx, vx, Bx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, vx && (this.file = vx), rx && (this.source = rx), Bx && (this.plugin = Bx), "undefined" !== typeof Ex && "undefined" !== typeof Kx && ("number" === typeof Ex ? (this.line = Ex, this.column = Kx) : (this.line = Ex.line, this.column = Ex.column, this.endLine = Kx.line, this.endColumn = Kx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Hx)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Hx) {
          if (!this.source) return "";
          let Kx = this.source;
          null == Hx && (Hx = xx.isColorSupported), Ex && Hx && (Kx = Ex(Kx));
          let rx, vx, Bx = Kx.split(/\r?\n/),
            ox = Math.max(this.line - 3, 0),
            fx = Math.min(this.line + 2, Bx.length),
            cx = String(fx).length;
          if (Hx) {
            let {
              bold: Ex,
              gray: Hx,
              red: Kx
            } = xx.createColors(!0);
            rx = xx => Ex(Kx(xx)), vx = xx => Hx(xx)
          } else rx = vx = xx => xx;
          return Bx.slice(ox, fx).map(((xx, Ex) => {
            let Hx = ox + 1 + Ex,
              Kx = " " + (" " + Hx).slice(-cx) + " | ";
            if (Hx === this.line) {
              let Ex = vx(Kx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return rx(">") + vx(Kx) + xx + "\n " + Ex + rx("^")
            }
            return " " + vx(Kx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return dE = Hx, Hx.default = Hx, dE
    }
    var aE, RE, tE, AE, bE, QE, nE, wE, DE, FE, XE, qE, gE, VE, IE, lE, yE, UE, kE, ME, JE, eE, mE, LE, OE, WE, iE, zE, NE, CE, sE, xH, EH, HH, KH, rH, vH, BH, oH, fH, cH, TH, pH, hH, PH, ZH, jH, YH, SH, dH, GH, uH, aH, RH = {};

    function tH() {
      return aE || (aE = 1, RH.isClean = Symbol("isClean"), RH.my = Symbol("my")), RH
    }

    function AH() {
      if (tE) return RE;
      tE = 1;
      const xx = {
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
      class Ex {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, Ex) {
          let Hx = "@" + xx.name,
            Kx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? Hx += xx.raws.afterName : Kx && (Hx += " "), xx.nodes) this.block(xx, Hx + Kx);
          else {
            let rx = (xx.raws.between || "") + (Ex ? ";" : "");
            this.builder(Hx + Kx + rx, xx)
          }
        }
        beforeAfter(xx, Ex) {
          let Hx;
          Hx = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === Ex ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let Kx = xx.parent,
            rx = 0;
          for (; Kx && "root" !== Kx.type;) rx += 1, Kx = Kx.parent;
          if (Hx.includes("\n")) {
            let Ex = this.raw(xx, null, "indent");
            if (Ex.length)
              for (let xx = 0; xx < rx; xx++) Hx += Ex
          }
          return Hx
        }
        block(xx, Ex) {
          let Hx, Kx = this.raw(xx, "between", "beforeOpen");
          this.builder(Ex + Kx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), Hx = this.raw(xx, "after")) : Hx = this.raw(xx, "after", "emptyBody"), Hx && this.builder(Hx), this.builder("}", xx, "end")
        }
        body(xx) {
          let Ex = xx.nodes.length - 1;
          for (; Ex > 0 && "comment" === xx.nodes[Ex].type;) Ex -= 1;
          let Hx = this.raw(xx, "semicolon");
          for (let Kx = 0; Kx < xx.nodes.length; Kx++) {
            let rx = xx.nodes[Kx],
              vx = this.raw(rx, "before");
            vx && this.builder(vx), this.stringify(rx, Ex !== Kx || Hx)
          }
        }
        comment(xx) {
          let Ex = this.raw(xx, "left", "commentLeft"),
            Hx = this.raw(xx, "right", "commentRight");
          this.builder("/*" + Ex + xx.text + Hx + "*/", xx)
        }
        decl(xx, Ex) {
          let Hx = this.raw(xx, "between", "colon"),
            Kx = xx.prop + Hx + this.rawValue(xx, "value");
          xx.important && (Kx += xx.raws.important || " !important"), Ex && (Kx += ";"), this.builder(Kx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(Ex, Hx, Kx) {
          let rx;
          if (Kx || (Kx = Hx), Hx && (rx = Ex.raws[Hx], "undefined" !== typeof rx)) return rx;
          let vx = Ex.parent;
          if ("before" === Kx) {
            if (!vx || "root" === vx.type && vx.first === Ex) return "";
            if (vx && "document" === vx.type) return ""
          }
          if (!vx) return xx[Kx];
          let Bx = Ex.root();
          if (Bx.rawCache || (Bx.rawCache = {}), "undefined" !== typeof Bx.rawCache[Kx]) return Bx.rawCache[Kx];
          if ("before" === Kx || "after" === Kx) return this.beforeAfter(Ex, Kx);
          {
            let xx = "raw" + ((ox = Kx)[0].toUpperCase() + ox.slice(1));
            this[xx] ? rx = this[xx](Bx, Ex) : Bx.walk((xx => {
              if (rx = xx.raws[Hx], "undefined" !== typeof rx) return !1
            }))
          }
          var ox;
          return "undefined" === typeof rx && (rx = xx[Kx]), Bx.rawCache[Kx] = rx, rx
        }
        rawBeforeClose(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Ex = xx.raws.after, Ex.includes("\n") && (Ex = Ex.replace(/[^\n]+$/, "")), !1
          })), Ex && (Ex = Ex.replace(/\S/g, "")), Ex
        }
        rawBeforeComment(xx, Ex) {
          let Hx;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return Hx = xx.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Hx ? Hx = this.raw(Ex, null, "beforeDecl") : Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeDecl(xx, Ex) {
          let Hx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return Hx = xx.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Hx ? Hx = this.raw(Ex, null, "beforeRule") : Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeOpen(xx) {
          let Ex;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (Ex = xx.raws.between, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawBeforeRule(xx) {
          let Ex;
          return xx.walk((Hx => {
            if (Hx.nodes && (Hx.parent !== xx || xx.first !== Hx) && "undefined" !== typeof Hx.raws.before) return Ex = Hx.raws.before, Ex.includes("\n") && (Ex = Ex.replace(/[^\n]+$/, "")), !1
          })), Ex && (Ex = Ex.replace(/\S/g, "")), Ex
        }
        rawColon(xx) {
          let Ex;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return Ex = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), Ex
        }
        rawEmptyBody(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (Ex = xx.raws.after, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let Ex;
          return xx.walk((Hx => {
            let Kx = Hx.parent;
            if (Kx && Kx !== xx && Kx.parent && Kx.parent === xx && "undefined" !== typeof Hx.raws.before) {
              let xx = Hx.raws.before.split("\n");
              return Ex = xx[xx.length - 1], Ex = Ex.replace(/\S/g, ""), !1
            }
          })), Ex
        }
        rawSemicolon(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (Ex = xx.raws.semicolon, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawValue(xx, Ex) {
          let Hx = xx[Ex],
            Kx = xx.raws[Ex];
          return Kx && Kx.value === Hx ? Kx.raw : Hx
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, Ex) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, Ex)
        }
      }
      return RE = Ex, Ex.default = Ex, RE
    }

    function bH() {
      if (bE) return AE;
      bE = 1;
      let xx = AH();

      function Ex(Ex, Hx) {
        new xx(Hx).stringify(Ex)
      }
      return AE = Ex, Ex.default = Ex, AE
    }

    function QH() {
      if (nE) return QE;
      nE = 1;
      let {
        isClean: xx,
        my: Ex
      } = tH(), Hx = uE(), Kx = AH(), rx = bH();

      function vx(xx, Ex) {
        let Hx = new xx.constructor;
        for (let Kx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
          if ("proxyCache" === Kx) continue;
          let rx = xx[Kx],
            Bx = typeof rx;
          "parent" === Kx && "object" === Bx ? Ex && (Hx[Kx] = Ex) : "source" === Kx ? Hx[Kx] = rx : Array.isArray(rx) ? Hx[Kx] = rx.map((xx => vx(xx, Hx))) : ("object" === Bx && null !== rx && (rx = vx(rx)), Hx[Kx] = rx)
        }
        return Hx
      }
      class Bx {
        constructor() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[Ex] = !0;
          for (let xx in Hx)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let Ex of Hx[xx]) "function" === typeof Ex.clone ? this.append(Ex.clone()) : this.append(Ex)
            } else this[xx] = Hx[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let Ex = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${Ex.input.from}:${Ex.start.line}:${Ex.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Ex in xx) this[Ex] = xx[Ex];
          return this
        }
        before(xx) {
          return this.parent.insertBefore(this, xx), this
        }
        cleanRaws(xx) {
          delete this.raws.before, delete this.raws.after, xx || delete this.raws.between
        }
        clone() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = vx(this);
          for (let Hx in xx) Ex[Hx] = xx[Hx];
          return Ex
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = this.clone(xx);
          return this.parent.insertAfter(this, Ex), Ex
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = this.clone(xx);
          return this.parent.insertBefore(this, Ex), Ex
        }
        error(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Hx,
              start: Kx
            } = this.rangeBy(Ex);
            return this.source.input.error(xx, {
              column: Kx.column,
              line: Kx.line
            }, {
              column: Hx.column,
              line: Hx.line
            }, Ex)
          }
          return new Hx(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, Ex) => "proxyOf" === Ex ? xx : "root" === Ex ? () => xx.root().toProxy() : xx[Ex],
            set: (xx, Ex, Hx) => (xx[Ex] === Hx || (xx[Ex] = Hx, "prop" !== Ex && "value" !== Ex && "name" !== Ex && "params" !== Ex && "important" !== Ex && "text" !== Ex || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let Ex = this;
            for (; Ex = Ex.parent;) Ex[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, Ex) {
          let Hx = this.source.start;
          if (xx.index) Hx = this.positionInside(xx.index, Ex);
          else if (xx.word) {
            let Kx = (Ex = this.toString()).indexOf(xx.word); - 1 !== Kx && (Hx = this.positionInside(Kx, Ex))
          }
          return Hx
        }
        positionInside(xx, Ex) {
          let Hx = Ex || this.toString(),
            Kx = this.source.start.column,
            rx = this.source.start.line;
          for (let vx = 0; vx < xx; vx++) "\n" === Hx[vx] ? (Kx = 1, rx += 1) : Kx += 1;
          return {
            column: Kx,
            line: rx
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let Ex = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Hx = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Ex.column + 1,
              line: Ex.line
            };
          if (xx.word) {
            let Kx = this.toString(),
              rx = Kx.indexOf(xx.word); - 1 !== rx && (Ex = this.positionInside(rx, Kx), Hx = this.positionInside(rx + xx.word.length, Kx))
          } else xx.start ? Ex = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (Ex = this.positionInside(xx.index)), xx.end ? Hx = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? Hx = this.positionInside(xx.endIndex) : xx.index && (Hx = this.positionInside(xx.index + 1));
          return (Hx.line < Ex.line || Hx.line === Ex.line && Hx.column <= Ex.column) && (Hx = {
            column: Ex.column + 1,
            line: Ex.line
          }), {
            end: Hx,
            start: Ex
          }
        }
        raw(xx, Ex) {
          return (new Kx).raw(this, xx, Ex)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Kx = this,
              rx = !1;
            for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
            for (let xx of Ex) xx === this ? rx = !0 : rx ? (this.parent.insertAfter(Kx, xx), Kx = xx) : this.parent.insertBefore(Kx, xx);
            rx || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, Ex) {
          let Hx = {},
            Kx = null == Ex;
          Ex = Ex || new Map;
          let rx = 0;
          for (let vx in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vx)) continue;
            if ("parent" === vx || "proxyCache" === vx) continue;
            let xx = this[vx];
            if (Array.isArray(xx)) Hx[vx] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, Ex) : xx));
            else if ("object" === typeof xx && xx.toJSON) Hx[vx] = xx.toJSON(null, Ex);
            else if ("source" === vx) {
              let Kx = Ex.get(xx.input);
              null == Kx && (Kx = rx, Ex.set(xx.input, rx), rx++), Hx[vx] = {
                end: xx.end,
                inputId: Kx,
                start: xx.start
              }
            } else Hx[vx] = xx
          }
          return Kx && (Hx.inputs = [...Ex.keys()].map((xx => xx.toJSON()))), Hx
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
          xx.stringify && (xx = xx.stringify);
          let Ex = "";
          return xx(this, (xx => {
            Ex += xx
          })), Ex
        }
        warn(xx, Ex, Hx) {
          let Kx = {
            node: this
          };
          for (let rx in Hx) Kx[rx] = Hx[rx];
          return xx.warn(Ex, Kx)
        }
        get proxyOf() {
          return this
        }
      }
      return QE = Bx, Bx.default = Bx, QE
    }

    function nH() {
      if (DE) return wE;
      DE = 1;
      let xx = QH();
      class Ex extends xx {
        constructor(xx) {
          xx && "undefined" !== typeof xx.value && "string" !== typeof xx.value && (xx = {
            ...xx,
            value: String(xx.value)
          }), super(xx), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return wE = Ex, Ex.default = Ex, wE
    }

    function wH() {
      if (XE) return FE;
      XE = 1;
      return FE = {
        nanoid: function() {
          let xx = "",
            Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Ex--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Hx = "",
              Kx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ex;
            for (; Kx--;) Hx += xx[Math.random() * xx.length | 0];
            return Hx
          }
        }
      }, FE
    }

    function DH() {
      if (gE) return qE;
      gE = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = SE, {
        existsSync: Hx,
        readFileSync: Kx
      } = SE, {
        dirname: rx,
        join: vx
      } = SE;
      class Bx {
        constructor(xx, Ex) {
          if (!1 === Ex.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let Hx = Ex.map ? Ex.map.prev : void 0,
            Kx = this.loadMap(Ex.from, Hx);
          !this.mapFile && Ex.from && (this.mapFile = Ex.from), this.mapFile && (this.root = rx(this.mapFile)), Kx && (this.text = Kx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return Ex = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Ex, "base64").toString() : window.atob(Ex);
          var Ex;
          let Hx = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Hx)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let Ex = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Ex) return;
          let Hx = xx.lastIndexOf(Ex.pop()),
            Kx = xx.indexOf("*/", Hx);
          Hx > -1 && Kx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(Hx, Kx)))
        }
        loadFile(xx) {
          if (this.root = rx(xx), Hx(xx)) return this.mapFile = xx, Kx(xx, "utf-8").toString().trim()
        }
        loadMap(Hx, Kx) {
          if (!1 === Kx) return !1;
          if (Kx) {
            if ("string" === typeof Kx) return Kx;
            if ("function" !== typeof Kx) {
              if (Kx instanceof xx) return Ex.fromSourceMap(Kx).toString();
              if (Kx instanceof Ex) return Kx.toString();
              if (this.isMap(Kx)) return JSON.stringify(Kx);
              throw new Error("Unsupported previous source map format: " + Kx.toString())
            } {
              let xx = Kx(Hx);
              if (xx) {
                let Ex = this.loadFile(xx);
                if (!Ex) throw new Error("Unable to load previous source map: " + xx.toString());
                return Ex
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return Hx && (xx = vx(rx(Hx), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, Ex) {
          return !!xx && xx.substr(0, Ex.length) === Ex
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return qE = Bx, Bx.default = Bx, qE
    }

    function FH() {
      if (IE) return VE;
      IE = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = SE, {
        fileURLToPath: Hx,
        pathToFileURL: Kx
      } = SE, {
        isAbsolute: rx,
        resolve: vx
      } = SE, {
        nanoid: Bx
      } = wH(), ox = SE, fx = uE(), cx = DH(), Tx = Symbol("fromOffsetCache"), px = Boolean(xx && Ex), hx = Boolean(vx && rx);
      class Px {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Ex.from && (!hx || /^\w+:\/\//.test(Ex.from) || rx(Ex.from) ? this.file = Ex.from : this.file = vx(Ex.from)), hx && px) {
            let xx = new cx(this.css, Ex);
            if (xx.text) {
              this.map = xx;
              let Ex = xx.consumer().file;
              !this.file && Ex && (this.file = this.mapResolve(Ex))
            }
          }
          this.file || (this.id = "<input css " + Bx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, Ex, Hx) {
          let rx, vx, Bx, ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Ex && "object" === typeof Ex) {
            let xx = Ex,
              Kx = Hx;
            if ("number" === typeof xx.offset) {
              let Kx = this.fromOffset(xx.offset);
              Ex = Kx.line, Hx = Kx.col
            } else Ex = xx.line, Hx = xx.column;
            if ("number" === typeof Kx.offset) {
              let xx = this.fromOffset(Kx.offset);
              vx = xx.line, Bx = xx.col
            } else vx = Kx.line, Bx = Kx.column
          } else if (!Hx) {
            let xx = this.fromOffset(Ex);
            Ex = xx.line, Hx = xx.col
          }
          let cx = this.origin(Ex, Hx, vx, Bx);
          return rx = cx ? new fx(xx, void 0 === cx.endLine ? cx.line : {
            column: cx.column,
            line: cx.line
          }, void 0 === cx.endLine ? cx.column : {
            column: cx.endColumn,
            line: cx.endLine
          }, cx.source, cx.file, ox.plugin) : new fx(xx, void 0 === vx ? Ex : {
            column: Hx,
            line: Ex
          }, void 0 === vx ? Hx : {
            column: Bx,
            line: vx
          }, this.css, this.file, ox.plugin), rx.input = {
            column: Hx,
            endColumn: Bx,
            endLine: vx,
            line: Ex,
            source: this.css
          }, this.file && (Kx && (rx.input.url = Kx(this.file).toString()), rx.input.file = this.file), rx
        }
        fromOffset(xx) {
          let Ex, Hx;
          if (this[Tx]) Hx = this[Tx];
          else {
            let xx = this.css.split("\n");
            Hx = new Array(xx.length);
            let Ex = 0;
            for (let Kx = 0, rx = xx.length; Kx < rx; Kx++) Hx[Kx] = Ex, Ex += xx[Kx].length + 1;
            this[Tx] = Hx
          }
          Ex = Hx[Hx.length - 1];
          let Kx = 0;
          if (xx >= Ex) Kx = Hx.length - 1;
          else {
            let Ex, rx = Hx.length - 2;
            for (; Kx < rx;)
              if (Ex = Kx + (rx - Kx >> 1), xx < Hx[Ex]) rx = Ex - 1;
              else {
                if (!(xx >= Hx[Ex + 1])) {
                  Kx = Ex;
                  break
                }
                Kx = Ex + 1
              }
          }
          return {
            col: xx - Hx[Kx] + 1,
            line: Kx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : vx(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, Ex, vx, Bx) {
          if (!this.map) return !1;
          let ox, fx, cx = this.map.consumer(),
            Tx = cx.originalPositionFor({
              column: Ex,
              line: xx
            });
          if (!Tx.source) return !1;
          "number" === typeof vx && (ox = cx.originalPositionFor({
            column: Bx,
            line: vx
          })), fx = rx(Tx.source) ? Kx(Tx.source) : new URL(Tx.source, this.map.consumer().sourceRoot || Kx(this.map.mapFile));
          let px = {
            column: Tx.column,
            endColumn: ox && ox.column,
            endLine: ox && ox.line,
            line: Tx.line,
            url: fx.toString()
          };
          if ("file:" === fx.protocol) {
            if (!Hx) throw new Error("file: protocol is not available in this PostCSS build");
            px.file = Hx(fx)
          }
          let hx = cx.sourceContentFor(Tx.source);
          return hx && (px.source = hx), px
        }
        toJSON() {
          let xx = {};
          for (let Ex of ["hasBOM", "css", "file", "id"]) null != this[Ex] && (xx[Ex] = this[Ex]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return VE = Px, Px.default = Px, ox && ox.registerInput && ox.registerInput(Px), VE
    }

    function XH() {
      if (yE) return lE;
      yE = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = SE, {
        dirname: Hx,
        relative: Kx,
        resolve: rx,
        sep: vx
      } = SE, {
        pathToFileURL: Bx
      } = SE, ox = FH(), fx = Boolean(xx && Ex), cx = Boolean(Hx && rx && Kx && vx);
      return lE = class {
        constructor(xx, Ex, Hx, Kx) {
          this.stringify = xx, this.mapOpts = Hx.map || {}, this.root = Ex, this.opts = Hx, this.css = Kx, this.originalCSS = Kx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Ex = "\n";
          this.css.includes("\r\n") && (Ex = "\r\n"), this.css += Ex + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let Ex of this.previous()) {
            let Kx, rx = this.toUrl(this.path(Ex.file)),
              vx = Ex.root || Hx(Ex.file);
            !1 === this.mapOpts.sourcesContent ? (Kx = new xx(Ex.text), Kx.sourcesContent && (Kx.sourcesContent = null)) : Kx = Ex.consumer(), this.map.applySourceMap(Kx, rx, this.toUrl(this.path(vx)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let Ex = this.root.nodes.length - 1; Ex >= 0; Ex--) xx = this.root.nodes[Ex], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Ex)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), cx && fx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (Ex => {
              xx += Ex
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = Ex.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Ex({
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
          this.css = "", this.map = new Ex({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, Hx, Kx = 1,
            rx = 1,
            vx = "<no source>",
            Bx = {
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
          this.stringify(this.root, ((Ex, ox, fx) => {
            if (this.css += Ex, ox && "end" !== fx && (Bx.generated.line = Kx, Bx.generated.column = rx - 1, ox.source && ox.source.start ? (Bx.source = this.sourcePath(ox), Bx.original.line = ox.source.start.line, Bx.original.column = ox.source.start.column - 1, this.map.addMapping(Bx)) : (Bx.source = vx, Bx.original.line = 1, Bx.original.column = 0, this.map.addMapping(Bx))), xx = Ex.match(/\n/g), xx ? (Kx += xx.length, Hx = Ex.lastIndexOf("\n"), rx = Ex.length - Hx) : rx += Ex.length, ox && "start" !== fx) {
              let xx = ox.parent || {
                raws: {}
              };
              ("decl" === ox.type || "atrule" === ox.type && !ox.nodes) && ox === xx.last && !xx.raws.semicolon || (ox.source && ox.source.end ? (Bx.source = this.sourcePath(ox), Bx.original.line = ox.source.end.line, Bx.original.column = ox.source.end.column - 1, Bx.generated.line = Kx, Bx.generated.column = rx - 2, this.map.addMapping(Bx)) : (Bx.source = vx, Bx.original.line = 1, Bx.original.column = 0, Bx.generated.line = Kx, Bx.generated.column = rx - 1, this.map.addMapping(Bx)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((xx => xx.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let xx = this.mapOpts.annotation;
          return ("undefined" === typeof xx || !0 === xx) && (!this.previous().length || this.previous().some((xx => xx.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((xx => xx.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(xx) {
          if (this.mapOpts.absolute) return xx;
          if (60 === xx.charCodeAt(0)) return xx;
          if (/^\w+:\/\//.test(xx)) return xx;
          let Ex = this.memoizedPaths.get(xx);
          if (Ex) return Ex;
          let vx = this.opts.to ? Hx(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vx = Hx(rx(vx, this.mapOpts.annotation)));
          let Bx = Kx(vx, xx);
          return this.memoizedPaths.set(xx, Bx), Bx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let Ex = xx.source.input.map;
                this.previousMaps.includes(Ex) || this.previousMaps.push(Ex)
              }
            }));
            else {
              let xx = new ox(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((Ex => {
            if (Ex.source) {
              let Hx = Ex.source.input.from;
              if (Hx && !xx[Hx]) {
                xx[Hx] = !0;
                let Kx = this.usesFileUrls ? this.toFileUrl(Hx) : this.toUrl(this.path(Hx));
                this.map.setSourceContent(Kx, Ex.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let xx = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(xx, this.css)
          }
        }
        sourcePath(xx) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(xx.source.input.from) : this.toUrl(this.path(xx.source.input.from))
        }
        toBase64(xx) {
          return Buffer ? Buffer.from(xx).toString("base64") : window.btoa(unescape(encodeURIComponent(xx)))
        }
        toFileUrl(xx) {
          let Ex = this.memoizedFileURLs.get(xx);
          if (Ex) return Ex;
          if (Bx) {
            let Ex = Bx(xx).toString();
            return this.memoizedFileURLs.set(xx, Ex), Ex
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let Ex = this.memoizedURLs.get(xx);
          if (Ex) return Ex;
          "\\" === vx && (xx = xx.replace(/\\/g, "/"));
          let Hx = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, Hx), Hx
        }
      }
    }

    function qH() {
      if (kE) return UE;
      kE = 1;
      let xx = QH();
      class Ex extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return UE = Ex, Ex.default = Ex, UE
    }

    function gH() {
      if (JE) return ME;
      JE = 1;
      let xx, Ex, Hx, Kx, {
          isClean: rx,
          my: vx
        } = tH(),
        Bx = nH(),
        ox = qH(),
        fx = QH();

      function cx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = cx(xx.nodes)), delete xx.source, xx)))
      }

      function Tx(xx) {
        if (xx[rx] = !1, xx.proxyOf.nodes)
          for (let Ex of xx.proxyOf.nodes) Tx(Ex)
      }
      class px extends fx {
        append() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          for (let Kx of Ex) {
            let xx = this.normalize(Kx, this.last);
            for (let Ex of xx) this.proxyOf.nodes.push(Ex)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let Ex of this.nodes) Ex.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let Ex, Hx, Kx = this.getIterator();
          for (; this.indexes[Kx] < this.proxyOf.nodes.length && (Ex = this.indexes[Kx], Hx = xx(this.proxyOf.nodes[Ex], Ex), !1 !== Hx);) this.indexes[Kx] += 1;
          return delete this.indexes[Kx], Hx
        }
        every(xx) {
          return this.nodes.every(xx)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let xx = this.lastEach;
          return this.indexes[xx] = 0, xx
        }
        getProxyProcessor() {
          return {
            get: (xx, Ex) => "proxyOf" === Ex ? xx : xx[Ex] ? "each" === Ex || "string" === typeof Ex && Ex.startsWith("walk") ? function() {
              for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
              return xx[Ex](...Kx.map((xx => "function" === typeof xx ? (Ex, Hx) => xx(Ex.toProxy(), Hx) : xx)))
            } : "every" === Ex || "some" === Ex ? Hx => xx[Ex]((function(xx) {
              for (var Ex = arguments.length, Kx = new Array(Ex > 1 ? Ex - 1 : 0), rx = 1; rx < Ex; rx++) Kx[rx - 1] = arguments[rx];
              return Hx(xx.toProxy(), ...Kx)
            })) : "root" === Ex ? () => xx.root().toProxy() : "nodes" === Ex ? xx.nodes.map((xx => xx.toProxy())) : "first" === Ex || "last" === Ex ? xx[Ex].toProxy() : xx[Ex] : xx[Ex],
            set: (xx, Ex, Hx) => (xx[Ex] === Hx || (xx[Ex] = Hx, "name" !== Ex && "params" !== Ex && "selector" !== Ex || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, Ex) {
          let Hx, Kx = this.index(xx),
            rx = this.normalize(Ex, this.proxyOf.nodes[Kx]).reverse();
          Kx = this.index(xx);
          for (let vx of rx) this.proxyOf.nodes.splice(Kx + 1, 0, vx);
          for (let vx in this.indexes) Hx = this.indexes[vx], Kx < Hx && (this.indexes[vx] = Hx + rx.length);
          return this.markDirty(), this
        }
        insertBefore(xx, Ex) {
          let Hx, Kx = this.index(xx),
            rx = 0 === Kx && "prepend",
            vx = this.normalize(Ex, this.proxyOf.nodes[Kx], rx).reverse();
          Kx = this.index(xx);
          for (let Bx of vx) this.proxyOf.nodes.splice(Kx, 0, Bx);
          for (let Bx in this.indexes) Hx = this.indexes[Bx], Kx <= Hx && (this.indexes[Bx] = Hx + vx.length);
          return this.markDirty(), this
        }
        normalize(Kx, fx) {
          if ("string" === typeof Kx) Kx = cx(xx(Kx).nodes);
          else if ("undefined" === typeof Kx) Kx = [];
          else if (Array.isArray(Kx)) {
            Kx = Kx.slice(0);
            for (let xx of Kx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === Kx.type && "document" !== this.type) {
            Kx = Kx.nodes.slice(0);
            for (let xx of Kx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (Kx.type) Kx = [Kx];
          else if (Kx.prop) {
            if ("undefined" === typeof Kx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Kx.value && (Kx.value = String(Kx.value)), Kx = [new Bx(Kx)]
          } else if (Kx.selector) Kx = [new Ex(Kx)];
          else if (Kx.name) Kx = [new Hx(Kx)];
          else {
            if (!Kx.text) throw new Error("Unknown node type in node creation");
            Kx = [new ox(Kx)]
          }
          return Kx.map((xx => (xx[vx] || px.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[rx] && Tx(xx), "undefined" === typeof xx.raws.before && fx && "undefined" !== typeof fx.raws.before && (xx.raws.before = fx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          Ex = Ex.reverse();
          for (let Kx of Ex) {
            let xx = this.normalize(Kx, this.first, "prepend").reverse();
            for (let Ex of xx) this.proxyOf.nodes.unshift(Ex);
            for (let Ex in this.indexes) this.indexes[Ex] = this.indexes[Ex] + xx.length
          }
          return this.markDirty(), this
        }
        push(xx) {
          return xx.parent = this, this.proxyOf.nodes.push(xx), this
        }
        removeAll() {
          for (let xx of this.proxyOf.nodes) xx.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(xx) {
          let Ex;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let Hx in this.indexes) Ex = this.indexes[Hx], Ex >= xx && (this.indexes[Hx] = Ex - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, Ex, Hx) {
          return Hx || (Hx = Ex, Ex = {}), this.walkDecls((Kx => {
            Ex.props && !Ex.props.includes(Kx.prop) || Ex.fast && !Kx.value.includes(Ex.fast) || (Kx.value = Kx.value.replace(xx, Hx))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((Ex, Hx) => {
            let Kx;
            try {
              Kx = xx(Ex, Hx)
            } catch (rx) {
              throw Ex.addToError(rx)
            }
            return !1 !== Kx && Ex.walk && (Kx = Ex.walk(xx)), Kx
          }))
        }
        walkAtRules(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("atrule" === Hx.type && xx.test(Hx.name)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("atrule" === Hx.type && Hx.name === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("atrule" === xx.type) return Ex(xx, Hx)
          })))
        }
        walkComments(xx) {
          return this.walk(((Ex, Hx) => {
            if ("comment" === Ex.type) return xx(Ex, Hx)
          }))
        }
        walkDecls(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("decl" === Hx.type && xx.test(Hx.prop)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("decl" === Hx.type && Hx.prop === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("decl" === xx.type) return Ex(xx, Hx)
          })))
        }
        walkRules(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("rule" === Hx.type && xx.test(Hx.selector)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("rule" === Hx.type && Hx.selector === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("rule" === xx.type) return Ex(xx, Hx)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return px.registerParse = Ex => {
        xx = Ex
      }, px.registerRule = xx => {
        Ex = xx
      }, px.registerAtRule = xx => {
        Hx = xx
      }, px.registerRoot = xx => {
        Kx = xx
      }, ME = px, px.default = px, px.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, Hx.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, Ex.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, Bx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, ox.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, Kx.prototype), xx[vx] = !0, xx.nodes && xx.nodes.forEach((xx => {
          px.rebuild(xx)
        }))
      }, ME
    }

    function VH() {
      if (mE) return eE;
      mE = 1;
      let xx, Ex, Hx = gH();
      class Kx extends Hx {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Ex, this, Hx).stringify()
        }
      }
      return Kx.registerLazyResult = Ex => {
        xx = Ex
      }, Kx.registerProcessor = xx => {
        Ex = xx
      }, eE = Kx, Kx.default = Kx, eE
    }

    function IH() {
      if (OE) return LE;
      OE = 1;
      let xx = {};
      return LE = function(Ex) {
        xx[Ex] || (xx[Ex] = !0, "undefined" !== typeof console && console.warn && console.warn(Ex))
      }
    }

    function lH() {
      if (iE) return WE;
      iE = 1;
      class xx {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, Ex.node && Ex.node.source) {
            let xx = Ex.node.rangeBy(Ex);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let Hx in Ex) this[Hx] = Ex[Hx]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return WE = xx, xx.default = xx, WE
    }

    function yH() {
      if (NE) return zE;
      NE = 1;
      let xx = lH();
      class Ex {
        constructor(xx, Ex, Hx) {
          this.processor = xx, this.messages = [], this.root = Ex, this.opts = Hx, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Ex) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Hx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Hx.plugin = this.lastPlugin.postcssPlugin);
          let Kx = new xx(Ex, Hx);
          return this.messages.push(Kx), Kx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return zE = Ex, Ex.default = Ex, zE
    }

    function UH() {
      if (EH) return xH;
      EH = 1;
      let xx = gH();
      class Ex extends xx {
        constructor(xx) {
          super(xx), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return xH = Ex, Ex.default = Ex, xx.registerAtRule(Ex), xH
    }

    function kH() {
      if (KH) return HH;
      KH = 1;
      let xx, Ex, Hx = gH();
      class Kx extends Hx {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, Ex, Hx) {
          let Kx = super.normalize(xx);
          if (Ex)
            if ("prepend" === Hx) this.nodes.length > 1 ? Ex.raws.before = this.nodes[1].raws.before : delete Ex.raws.before;
            else if (this.first !== Ex)
            for (let rx of Kx) rx.raws.before = Ex.raws.before;
          return Kx
        }
        removeChild(xx, Ex) {
          let Hx = this.index(xx);
          return !Ex && 0 === Hx && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Hx].raws.before), super.removeChild(xx)
        }
        toResult() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Ex, this, Hx).stringify()
        }
      }
      return Kx.registerLazyResult = Ex => {
        xx = Ex
      }, Kx.registerProcessor = xx => {
        Ex = xx
      }, HH = Kx, Kx.default = Kx, Hx.registerRoot(Kx), HH
    }

    function MH() {
      if (vH) return rH;
      vH = 1;
      let xx = {
        comma: Ex => xx.split(Ex, [","], !0),
        space: Ex => xx.split(Ex, [" ", "\n", "\t"]),
        split(xx, Ex, Hx) {
          let Kx = [],
            rx = "",
            vx = !1,
            Bx = 0,
            ox = !1,
            fx = "",
            cx = !1;
          for (let Tx of xx) cx ? cx = !1 : "\\" === Tx ? cx = !0 : ox ? Tx === fx && (ox = !1) : '"' === Tx || "'" === Tx ? (ox = !0, fx = Tx) : "(" === Tx ? Bx += 1 : ")" === Tx ? Bx > 0 && (Bx -= 1) : 0 === Bx && Ex.includes(Tx) && (vx = !0), vx ? ("" !== rx && Kx.push(rx.trim()), rx = "", vx = !1) : rx += Tx;
          return (Hx || "" !== rx) && Kx.push(rx.trim()), Kx
        }
      };
      return rH = xx, xx.default = xx, rH
    }

    function JH() {
      if (oH) return BH;
      oH = 1;
      let xx = gH(),
        Ex = MH();
      class Hx extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Ex.comma(this.selector)
        }
        set selectors(xx) {
          let Ex = this.selector ? this.selector.match(/,\s*/) : null,
            Hx = Ex ? Ex[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(Hx)
        }
      }
      return BH = Hx, Hx.default = Hx, xx.registerRule(Hx), BH
    }

    function eH() {
      if (cH) return fH;
      cH = 1;
      let xx = nH(),
        Ex = function() {
          if (sE) return CE;
          sE = 1;
          const xx = "'".charCodeAt(0),
            Ex = '"'.charCodeAt(0),
            Hx = "\\".charCodeAt(0),
            Kx = "/".charCodeAt(0),
            rx = "\n".charCodeAt(0),
            vx = " ".charCodeAt(0),
            Bx = "\f".charCodeAt(0),
            ox = "\t".charCodeAt(0),
            fx = "\r".charCodeAt(0),
            cx = "[".charCodeAt(0),
            Tx = "]".charCodeAt(0),
            px = "(".charCodeAt(0),
            hx = ")".charCodeAt(0),
            Px = "{".charCodeAt(0),
            Zx = "}".charCodeAt(0),
            jx = ";".charCodeAt(0),
            Yx = "*".charCodeAt(0),
            Sx = ":".charCodeAt(0),
            dx = "@".charCodeAt(0),
            Gx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ux = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ax = /.[\r\n"'(/\\]/,
            Rx = /[\da-f]/i;
          return CE = function(tx) {
            let Ax, bx, Qx, nx, wx, Dx, Fx, Xx, qx, gx, Vx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ix = tx.css.valueOf(),
              lx = Vx.ignoreErrors,
              yx = Ix.length,
              Ux = 0,
              kx = [],
              Mx = [];

            function Jx(xx) {
              throw tx.error("Unclosed " + xx, Ux)
            }
            return {
              back: function(xx) {
                Mx.push(xx)
              },
              endOfFile: function() {
                return 0 === Mx.length && Ux >= yx
              },
              nextToken: function(tx) {
                if (Mx.length) return Mx.pop();
                if (Ux >= yx) return;
                let Vx = !!tx && tx.ignoreUnclosed;
                switch (Ax = Ix.charCodeAt(Ux), Ax) {
                  case rx:
                  case vx:
                  case ox:
                  case fx:
                  case Bx:
                    bx = Ux;
                    do {
                      bx += 1, Ax = Ix.charCodeAt(bx)
                    } while (Ax === vx || Ax === rx || Ax === ox || Ax === fx || Ax === Bx);
                    gx = ["space", Ix.slice(Ux, bx)], Ux = bx - 1;
                    break;
                  case cx:
                  case Tx:
                  case Px:
                  case Zx:
                  case Sx:
                  case jx:
                  case hx: {
                    let xx = String.fromCharCode(Ax);
                    gx = [xx, xx, Ux];
                    break
                  }
                  case px:
                    if (Xx = kx.length ? kx.pop()[1] : "", qx = Ix.charCodeAt(Ux + 1), "url" === Xx && qx !== xx && qx !== Ex && qx !== vx && qx !== rx && qx !== ox && qx !== Bx && qx !== fx) {
                      bx = Ux;
                      do {
                        if (Dx = !1, bx = Ix.indexOf(")", bx + 1), -1 === bx) {
                          if (lx || Vx) {
                            bx = Ux;
                            break
                          }
                          Jx("bracket")
                        }
                        for (Fx = bx; Ix.charCodeAt(Fx - 1) === Hx;) Fx -= 1, Dx = !Dx
                      } while (Dx);
                      gx = ["brackets", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx
                    } else bx = Ix.indexOf(")", Ux + 1), nx = Ix.slice(Ux, bx + 1), -1 === bx || ax.test(nx) ? gx = ["(", "(", Ux] : (gx = ["brackets", nx, Ux, bx], Ux = bx);
                    break;
                  case xx:
                  case Ex:
                    Qx = Ax === xx ? "'" : '"', bx = Ux;
                    do {
                      if (Dx = !1, bx = Ix.indexOf(Qx, bx + 1), -1 === bx) {
                        if (lx || Vx) {
                          bx = Ux + 1;
                          break
                        }
                        Jx("string")
                      }
                      for (Fx = bx; Ix.charCodeAt(Fx - 1) === Hx;) Fx -= 1, Dx = !Dx
                    } while (Dx);
                    gx = ["string", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  case dx:
                    Gx.lastIndex = Ux + 1, Gx.test(Ix), bx = 0 === Gx.lastIndex ? Ix.length - 1 : Gx.lastIndex - 2, gx = ["at-word", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  case Hx:
                    for (bx = Ux, wx = !0; Ix.charCodeAt(bx + 1) === Hx;) bx += 1, wx = !wx;
                    if (Ax = Ix.charCodeAt(bx + 1), wx && Ax !== Kx && Ax !== vx && Ax !== rx && Ax !== ox && Ax !== fx && Ax !== Bx && (bx += 1, Rx.test(Ix.charAt(bx)))) {
                      for (; Rx.test(Ix.charAt(bx + 1));) bx += 1;
                      Ix.charCodeAt(bx + 1) === vx && (bx += 1)
                    }
                    gx = ["word", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  default:
                    Ax === Kx && Ix.charCodeAt(Ux + 1) === Yx ? (bx = Ix.indexOf("*/", Ux + 2) + 1, 0 === bx && (lx || Vx ? bx = Ix.length : Jx("comment")), gx = ["comment", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx) : (ux.lastIndex = Ux + 1, ux.test(Ix), bx = 0 === ux.lastIndex ? Ix.length - 1 : ux.lastIndex - 2, gx = ["word", Ix.slice(Ux, bx + 1), Ux, bx], kx.push(gx), Ux = bx)
                }
                return Ux++, gx
              },
              position: function() {
                return Ux
              }
            }
          }, CE
        }(),
        Hx = qH(),
        Kx = UH(),
        rx = kH(),
        vx = JH();
      const Bx = {
        empty: !0,
        space: !0
      };
      return fH = class {
        constructor(xx) {
          this.input = xx, this.root = new rx, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let Ex, Hx, rx, vx = new Kx;
          vx.name = xx[1].slice(1), "" === vx.name && this.unnamedAtrule(vx, xx), this.init(vx, xx[2]);
          let Bx = !1,
            ox = !1,
            fx = [],
            cx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Ex = (xx = this.tokenizer.nextToken())[0], "(" === Ex || "[" === Ex ? cx.push("(" === Ex ? ")" : "]") : "{" === Ex && cx.length > 0 ? cx.push("}") : Ex === cx[cx.length - 1] && cx.pop(), 0 === cx.length) {
              if (";" === Ex) {
                vx.source.end = this.kG(xx[2]), vx.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Ex) {
                ox = !0;
                break
              }
              if ("}" === Ex) {
                if (fx.length > 0) {
                  for (rx = fx.length - 1, Hx = fx[rx]; Hx && "space" === Hx[0];) Hx = fx[--rx];
                  Hx && (vx.source.end = this.kG(Hx[3] || Hx[2]), vx.source.end.offset++)
                }
                this.end(xx);
                break
              }
              fx.push(xx)
            } else fx.push(xx);
            if (this.tokenizer.endOfFile()) {
              Bx = !0;
              break
            }
          }
          vx.raws.between = this.spacesAndCommentsFromEnd(fx), fx.length ? (vx.raws.afterName = this.spacesAndCommentsFromStart(fx), this.raw(vx, "params", fx), Bx && (xx = fx[fx.length - 1], vx.source.end = this.kG(xx[3] || xx[2]), vx.source.end.offset++, this.spaces = vx.raws.between, vx.raws.between = "")) : (vx.raws.afterName = "", vx.params = ""), ox && (vx.nodes = [], this.current = vx)
        }
        checkMissedSemicolon(xx) {
          let Ex = this.colon(xx);
          if (!1 === Ex) return;
          let Hx, Kx = 0;
          for (let rx = Ex - 1; rx >= 0 && (Hx = xx[rx], "space" === Hx[0] || (Kx += 1, 2 !== Kx)); rx--);
          throw this.input.error("Missed semicolon", "word" === Hx[0] ? Hx[3] + 1 : Hx[2])
        }
        colon(xx) {
          let Ex, Hx, Kx, rx = 0;
          for (let [vx, Bx] of xx.entries()) {
            if (Ex = Bx, Hx = Ex[0], "(" === Hx && (rx += 1), ")" === Hx && (rx -= 1), 0 === rx && ":" === Hx) {
              if (Kx) {
                if ("word" === Kx[0] && "progid" === Kx[1]) continue;
                return vx
              }
              this.doubleColon(Ex)
            }
            Kx = Ex
          }
          return !1
        }
        comment(xx) {
          let Ex = new Hx;
          this.init(Ex, xx[2]), Ex.source.end = this.kG(xx[3] || xx[2]), Ex.source.end.offset++;
          let Kx = xx[1].slice(2, -2);
          if (/^\s*$/.test(Kx)) Ex.text = "", Ex.raws.left = Kx, Ex.raws.right = "";
          else {
            let xx = Kx.match(/^(\s*)([^]*\S)(\s*)$/);
            Ex.text = xx[2], Ex.raws.left = xx[1], Ex.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Ex(this.input)
        }
        decl(Ex, Hx) {
          let Kx = new xx;
          this.init(Kx, Ex[0][2]);
          let rx, vx = Ex[Ex.length - 1];
          for (";" === vx[0] && (this.semicolon = !0, Ex.pop()), Kx.source.end = this.kG(vx[3] || vx[2] || function(xx) {
              for (let Ex = xx.length - 1; Ex >= 0; Ex--) {
                let Hx = xx[Ex],
                  Kx = Hx[3] || Hx[2];
                if (Kx) return Kx
              }
            }(Ex)), Kx.source.end.offset++;
            "word" !== Ex[0][0];) 1 === Ex.length && this.unknownWord(Ex), Kx.raws.before += Ex.shift()[1];
          for (Kx.source.start = this.kG(Ex[0][2]), Kx.prop = ""; Ex.length;) {
            let xx = Ex[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            Kx.prop += Ex.shift()[1]
          }
          for (Kx.raws.between = ""; Ex.length;) {
            if (rx = Ex.shift(), ":" === rx[0]) {
              Kx.raws.between += rx[1];
              break
            }
            "word" === rx[0] && /\w/.test(rx[1]) && this.unknownWord([rx]), Kx.raws.between += rx[1]
          }
          "_" !== Kx.prop[0] && "*" !== Kx.prop[0] || (Kx.raws.before += Kx.prop[0], Kx.prop = Kx.prop.slice(1));
          let Bx, ox = [];
          for (; Ex.length && (Bx = Ex[0][0], "space" === Bx || "comment" === Bx);) ox.push(Ex.shift());
          this.precheckMissedSemicolon(Ex);
          for (let xx = Ex.length - 1; xx >= 0; xx--) {
            if (rx = Ex[xx], "!important" === rx[1].toLowerCase()) {
              Kx.important = !0;
              let Hx = this.stringFrom(Ex, xx);
              Hx = this.spacesFromEnd(Ex) + Hx, " !important" !== Hx && (Kx.raws.important = Hx);
              break
            }
            if ("important" === rx[1].toLowerCase()) {
              let Hx = Ex.slice(0),
                rx = "";
              for (let Ex = xx; Ex > 0; Ex--) {
                let xx = Hx[Ex][0];
                if (0 === rx.trim().indexOf("!") && "space" !== xx) break;
                rx = Hx.pop()[1] + rx
              }
              0 === rx.trim().indexOf("!") && (Kx.important = !0, Kx.raws.important = rx, Ex = Hx)
            }
            if ("space" !== rx[0] && "comment" !== rx[0]) break
          }
          Ex.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (Kx.raws.between += ox.map((xx => xx[1])).join(""), ox = []), this.raw(Kx, "value", ox.concat(Ex), Hx), Kx.value.includes(":") && !Hx && this.checkMissedSemicolon(Ex)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let Ex = new vx;
          this.init(Ex, xx[2]), Ex.selector = "", Ex.raws.between = "", this.current = Ex
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kG(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kG(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kG(xx) {
          let Ex = this.input.fromOffset(xx);
          return {
            column: Ex.col,
            line: Ex.line,
            offset: xx
          }
        }
        init(xx, Ex) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.kG(Ex)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let Ex = !1,
            Hx = null,
            Kx = !1,
            rx = null,
            vx = [],
            Bx = xx[1].startsWith("--"),
            ox = [],
            fx = xx;
          for (; fx;) {
            if (Hx = fx[0], ox.push(fx), "(" === Hx || "[" === Hx) rx || (rx = fx), vx.push("(" === Hx ? ")" : "]");
            else if (Bx && Kx && "{" === Hx) rx || (rx = fx), vx.push("}");
            else if (0 === vx.length) {
              if (";" === Hx) {
                if (Kx) return void this.decl(ox, Bx);
                break
              }
              if ("{" === Hx) return void this.rule(ox);
              if ("}" === Hx) {
                this.tokenizer.back(ox.pop()), Ex = !0;
                break
              }
              ":" === Hx && (Kx = !0)
            } else Hx === vx[vx.length - 1] && (vx.pop(), 0 === vx.length && (rx = null));
            fx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Ex = !0), vx.length > 0 && this.unclosedBracket(rx), Ex && Kx) {
            if (!Bx)
              for (; ox.length && (fx = ox[ox.length - 1][0], "space" === fx || "comment" === fx);) this.tokenizer.back(ox.pop());
            this.decl(ox, Bx)
          } else this.unknownWord(ox)
        }
        parse() {
          let xx;
          for (; !this.tokenizer.endOfFile();) switch (xx = this.tokenizer.nextToken(), xx[0]) {
            case "space":
              this.spaces += xx[1];
              break;
            case ";":
              this.freeSemicolon(xx);
              break;
            case "}":
              this.end(xx);
              break;
            case "comment":
              this.comment(xx);
              break;
            case "at-word":
              this.atrule(xx);
              break;
            case "{":
              this.emptyRule(xx);
              break;
            default:
              this.other(xx)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(xx, Ex, Hx, Kx) {
          let rx, vx, ox, fx, cx = Hx.length,
            Tx = "",
            px = !0;
          for (let hx = 0; hx < cx; hx += 1) rx = Hx[hx], vx = rx[0], "space" !== vx || hx !== cx - 1 || Kx ? "comment" === vx ? (fx = Hx[hx - 1] ? Hx[hx - 1][0] : "empty", ox = Hx[hx + 1] ? Hx[hx + 1][0] : "empty", Bx[fx] || Bx[ox] || "," === Tx.slice(-1) ? px = !1 : Tx += rx[1]) : Tx += rx[1] : px = !1;
          if (!px) {
            let Kx = Hx.reduce(((xx, Ex) => xx + Ex[1]), "");
            xx.raws[Ex] = {
              raw: Kx,
              value: Tx
            }
          }
          xx[Ex] = Tx
        }
        rule(xx) {
          xx.pop();
          let Ex = new vx;
          this.init(Ex, xx[0][2]), Ex.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(Ex, "selector", xx), this.current = Ex
        }
        spacesAndCommentsFromEnd(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[xx.length - 1][0], "space" === Ex || "comment" === Ex);) Hx = xx.pop()[1] + Hx;
          return Hx
        }
        spacesAndCommentsFromStart(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[0][0], "space" === Ex || "comment" === Ex);) Hx += xx.shift()[1];
          return Hx
        }
        spacesFromEnd(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[xx.length - 1][0], "space" === Ex);) Hx = xx.pop()[1] + Hx;
          return Hx
        }
        stringFrom(xx, Ex) {
          let Hx = "";
          for (let Kx = Ex; Kx < xx.length; Kx++) Hx += xx[Kx][1];
          return xx.splice(Ex, xx.length - Ex), Hx
        }
        unclosedBlock() {
          let xx = this.current.source.start;
          throw this.input.error("Unclosed block", xx.line, xx.column)
        }
        unclosedBracket(xx) {
          throw this.input.error("Unclosed bracket", {
            offset: xx[2]
          }, {
            offset: xx[2] + 1
          })
        }
        unexpectedClose(xx) {
          throw this.input.error("Unexpected }", {
            offset: xx[2]
          }, {
            offset: xx[2] + 1
          })
        }
        unknownWord(xx) {
          throw this.input.error("Unknown word", {
            offset: xx[0][2]
          }, {
            offset: xx[0][2] + xx[0][1].length
          })
        }
        unnamedAtrule(xx, Ex) {
          throw this.input.error("At-rule without name", {
            offset: Ex[2]
          }, {
            offset: Ex[2] + Ex[1].length
          })
        }
      }
    }

    function mH() {
      if (pH) return TH;
      pH = 1;
      let xx = gH(),
        Ex = eH(),
        Hx = FH();

      function Kx(xx, Kx) {
        let rx = new Hx(xx, Kx),
          vx = new Ex(rx);
        try {
          vx.parse()
        } catch (Bx) {
          throw Bx
        }
        return vx.root
      }
      return TH = Kx, Kx.default = Kx, xx.registerParse(Kx), TH
    }

    function LH() {
      if (PH) return hH;
      PH = 1;
      let {
        isClean: xx,
        my: Ex
      } = tH(), Hx = XH(), Kx = bH(), rx = gH(), vx = VH(), Bx = (IH(), yH()), ox = mH(), fx = kH();
      const cx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Tx = {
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
        px = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hx(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function Px(xx) {
        let Ex = !1,
          Hx = cx[xx.type];
        return "decl" === xx.type ? Ex = xx.prop.toLowerCase() : "atrule" === xx.type && (Ex = xx.name.toLowerCase()), Ex && xx.append ? [Hx, Hx + "-" + Ex, 0, Hx + "Exit", Hx + "Exit-" + Ex] : Ex ? [Hx, Hx + "-" + Ex, Hx + "Exit", Hx + "Exit-" + Ex] : xx.append ? [Hx, 0, Hx + "Exit"] : [Hx, Hx + "Exit"]
      }

      function Zx(xx) {
        let Ex;
        return Ex = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : Px(xx), {
          eventIndex: 0,
          events: Ex,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jx(Ex) {
        return Ex[xx] = !1, Ex.nodes && Ex.nodes.forEach((xx => jx(xx))), Ex
      }
      let Yx = {};
      class Sx {
        constructor(xx, Hx, Kx) {
          let vx;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Hx || null === Hx || "root" !== Hx.type && "document" !== Hx.type)
            if (Hx instanceof Sx || Hx instanceof Bx) vx = jx(Hx.root), Hx.map && ("undefined" === typeof Kx.map && (Kx.map = {}), Kx.map.inline || (Kx.map.inline = !1), Kx.map.prev = Hx.map);
            else {
              let xx = ox;
              Kx.syntax && (xx = Kx.syntax.parse), Kx.parser && (xx = Kx.parser), xx.parse && (xx = xx.parse);
              try {
                vx = xx(Hx, Kx)
              } catch (fx) {
                this.processed = !0, this.error = fx
              }
              vx && !vx[Ex] && rx.rebuild(vx)
            }
          else vx = jx(Hx);
          this.result = new Bx(xx, vx, Kx), this.helpers = {
            ...Yx,
            postcss: Yx,
            result: this.result
          }, this.plugins = this.processor.plugins.map((xx => "object" === typeof xx && xx.prepare ? {
            ...xx,
            ...xx.prepare(this.result)
          } : xx))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (xx) {
          return this.async().catch(xx)
        } finally(xx) {
          return this.async().then(xx, xx)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(xx, Ex) {
          let Hx = this.result.lastPlugin;
          try {
            Ex && Ex.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? Hx.postcssVersion : (xx.plugin = Hx.postcssPlugin, xx.setMessage())
          } catch (Kx) {
            console && console.error && console.error(Kx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, Ex, Hx) => {
            this.listeners[Ex] || (this.listeners[Ex] = []), this.listeners[Ex].push([xx, Hx])
          };
          for (let Ex of this.plugins)
            if ("object" === typeof Ex)
              for (let Hx in Ex) {
                if (!Tx[Hx] && /^[A-Z]/.test(Hx)) throw new Error(`Unknown event ${Hx} in ${Ex.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!px[Hx])
                  if ("object" === typeof Ex[Hx])
                    for (let Kx in Ex[Hx]) xx(Ex, "*" === Kx ? Hx : Hx + "-" + Kx.toLowerCase(), Ex[Hx][Kx]);
                  else "function" === typeof Ex[Hx] && xx(Ex, Hx, Ex[Hx])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let Hx = this.plugins[xx],
              Kx = this.runOnRoot(Hx);
            if (hx(Kx)) try {
              await Kx
            } catch (Ex) {
              throw this.handleError(Ex)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ex = this.result.root;
            for (; !Ex[xx];) {
              Ex[xx] = !0;
              let Kx = [Zx(Ex)];
              for (; Kx.length > 0;) {
                let xx = this.visitTick(Kx);
                if (hx(xx)) try {
                  await xx
                } catch (Hx) {
                  let xx = Kx[Kx.length - 1].node;
                  throw this.handleError(Hx, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, Kx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === Ex.type) {
                    let xx = Ex.nodes.map((xx => Kx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await Kx(Ex, this.helpers)
                } catch (Hx) {
                  throw this.handleError(Hx)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(xx) {
          this.result.lastPlugin = xx;
          try {
            if ("object" === typeof xx && xx.Once) {
              if ("document" === this.result.root.type) {
                let Ex = this.result.root.nodes.map((Ex => xx.Once(Ex, this.helpers)));
                return hx(Ex[0]) ? Promise.all(Ex) : Ex
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (Ex) {
            throw this.handleError(Ex)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            Ex = Kx;
          xx.syntax && (Ex = xx.syntax.stringify), xx.stringifier && (Ex = xx.stringifier), Ex.stringify && (Ex = Ex.stringify);
          let rx = new Hx(Ex, this.result.root, this.result.opts).generate();
          return this.result.css = rx[0], this.result.map = rx[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (hx(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ex = this.result.root;
            for (; !Ex[xx];) Ex[xx] = !0, this.walkSync(Ex);
            if (this.listeners.OnceExit)
              if ("document" === Ex.type)
                for (let xx of Ex.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, Ex)
          }
          return this.result
        }
        then(xx, Ex) {
          return this.async().then(xx, Ex)
        }
        toString() {
          return this.css
        }
        visitSync(xx, Ex) {
          for (let [Kx, rx] of xx) {
            let xx;
            this.result.lastPlugin = Kx;
            try {
              xx = rx(Ex, this.helpers)
            } catch (Hx) {
              throw this.handleError(Hx, Ex.proxyOf)
            }
            if ("root" !== Ex.type && "document" !== Ex.type && !Ex.parent) return !0;
            if (hx(xx)) throw this.getAsyncError()
          }
        }
        visitTick(Ex) {
          let Hx = Ex[Ex.length - 1],
            {
              node: Kx,
              visitors: rx
            } = Hx;
          if ("root" !== Kx.type && "document" !== Kx.type && !Kx.parent) return void Ex.pop();
          if (rx.length > 0 && Hx.visitorIndex < rx.length) {
            let [xx, Ex] = rx[Hx.visitorIndex];
            Hx.visitorIndex += 1, Hx.visitorIndex === rx.length && (Hx.visitors = [], Hx.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return Ex(Kx.toProxy(), this.helpers)
            } catch (Bx) {
              throw this.handleError(Bx, Kx)
            }
          }
          if (0 !== Hx.iterator) {
            let rx, vx = Hx.iterator;
            for (; rx = Kx.nodes[Kx.indexes[vx]];)
              if (Kx.indexes[vx] += 1, !rx[xx]) return rx[xx] = !0, void Ex.push(Zx(rx));
            Hx.iterator = 0, delete Kx.indexes[vx]
          }
          let vx = Hx.events;
          for (; Hx.eventIndex < vx.length;) {
            let Ex = vx[Hx.eventIndex];
            if (Hx.eventIndex += 1, 0 === Ex) return void(Kx.nodes && Kx.nodes.length && (Kx[xx] = !0, Hx.iterator = Kx.getIterator()));
            if (this.listeners[Ex]) return void(Hx.visitors = this.listeners[Ex])
          }
          Ex.pop()
        }
        walkSync(Ex) {
          Ex[xx] = !0;
          let Hx = Px(Ex);
          for (let Kx of Hx)
            if (0 === Kx) Ex.nodes && Ex.each((Ex => {
              Ex[xx] || this.walkSync(Ex)
            }));
            else {
              let xx = this.listeners[Kx];
              if (xx && this.visitSync(xx, Ex.toProxy())) return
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
      return Sx.registerPostcss = xx => {
        Yx = xx
      }, hH = Sx, Sx.default = Sx, fx.registerLazyResult(Sx), vx.registerLazyResult(Sx), hH
    }

    function OH() {
      if (SH) return YH;
      SH = 1;
      let xx = function() {
          if (jH) return ZH;
          jH = 1;
          let xx = XH(),
            Ex = bH(),
            Hx = (IH(), mH());
          const Kx = yH();
          class rx {
            constructor(Hx, rx, vx) {
              let Bx;
              rx = rx.toString(), this.stringified = !1, this._processor = Hx, this._css = rx, this._opts = vx, this._map = void 0;
              let ox = Ex;
              this.result = new Kx(this._processor, Bx, this._opts), this.result.css = rx;
              let fx = this;
              Object.defineProperty(this.result, "root", {
                get: () => fx.root
              });
              let cx = new xx(ox, Bx, this._opts, rx);
              if (cx.isMap()) {
                let [xx, Ex] = cx.generate();
                xx && (this.result.css = xx), Ex && (this.result.map = Ex)
              } else cx.clearAnnotation(), this.result.css = cx.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (xx) {
              return this.async().catch(xx)
            } finally(xx) {
              return this.async().then(xx, xx)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(xx, Ex) {
              return this.async().then(xx, Ex)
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
              let xx, Ex = Hx;
              try {
                xx = Ex(this._css, this._opts)
              } catch (Kx) {
                this.error = Kx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return ZH = rx, rx.default = rx, ZH
        }(),
        Ex = LH(),
        Hx = VH(),
        Kx = kH();
      class rx {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let Ex = [];
          for (let Hx of xx)
            if (!0 === Hx.postcss ? Hx = Hx() : Hx.postcss && (Hx = Hx.postcss), "object" === typeof Hx && Array.isArray(Hx.plugins)) Ex = Ex.concat(Hx.plugins);
            else if ("object" === typeof Hx && Hx.postcssPlugin) Ex.push(Hx);
          else if ("function" === typeof Hx) Ex.push(Hx);
          else {
            if ("object" !== typeof Hx || !Hx.parse && !Hx.stringify) throw new Error(Hx + " is not a PostCSS plugin")
          }
          return Ex
        }
        process(Hx) {
          let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Kx.parser || Kx.stringifier || Kx.syntax ? new Ex(this, Hx, Kx) : new xx(this, Hx, Kx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return YH = rx, rx.default = rx, Kx.registerProcessor(rx), Hx.registerProcessor(rx), YH
    }
    const WH = hE(function() {
      if (aH) return uH;
      aH = 1;
      let xx = uE(),
        Ex = nH(),
        Hx = LH(),
        Kx = gH(),
        rx = OH(),
        vx = bH(),
        Bx = function() {
          if (GH) return dH;
          GH = 1;
          let xx = nH(),
            Ex = DH(),
            Hx = qH(),
            Kx = UH(),
            rx = FH(),
            vx = kH(),
            Bx = JH();

          function ox(fx, cx) {
            if (Array.isArray(fx)) return fx.map((xx => ox(xx)));
            let {
              inputs: Tx,
              ...px
            } = fx;
            if (Tx) {
              cx = [];
              for (let xx of Tx) {
                let Hx = {
                  ...xx,
                  __proto__: rx.prototype
                };
                Hx.map && (Hx.map = {
                  ...Hx.map,
                  __proto__: Ex.prototype
                }), cx.push(Hx)
              }
            }
            if (px.nodes && (px.nodes = fx.nodes.map((xx => ox(xx, cx)))), px.source) {
              let {
                inputId: xx,
                ...Ex
              } = px.source;
              px.source = Ex, null != xx && (px.source.input = cx[xx])
            }
            if ("root" === px.type) return new vx(px);
            if ("decl" === px.type) return new xx(px);
            if ("rule" === px.type) return new Bx(px);
            if ("comment" === px.type) return new Hx(px);
            if ("atrule" === px.type) return new Kx(px);
            throw new Error("Unknown node type: " + fx.type)
          }
          return dH = ox, ox.default = ox, dH
        }(),
        ox = VH(),
        fx = lH(),
        cx = qH(),
        Tx = UH(),
        px = yH(),
        hx = FH(),
        Px = mH(),
        Zx = MH(),
        jx = JH(),
        Yx = kH(),
        Sx = QH();

      function dx() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return 1 === Ex.length && Array.isArray(Ex[0]) && (Ex = Ex[0]), new rx(Ex)
      }
      return dx.plugin = function(xx, Ex) {
        let Hx, Kx = !1;

        function vx() {
          console && console.warn && !Kx && (Kx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(xx + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Hx = Ex(...arguments);
          return Hx.postcssPlugin = xx, Hx.postcssVersion = (new rx).version, Hx
        }
        return Object.defineProperty(vx, "postcss", {
          get: () => (Hx || (Hx = vx()), Hx)
        }), vx.process = function(xx, Ex, Hx) {
          return dx([vx(Hx)]).process(xx, Ex)
        }, vx
      }, dx.stringify = vx, dx.parse = Px, dx.fromJSON = Bx, dx.list = Zx, dx.comment = xx => new cx(xx), dx.atRule = xx => new Tx(xx), dx.decl = xx => new Ex(xx), dx.rule = xx => new jx(xx), dx.root = xx => new Yx(xx), dx.document = xx => new ox(xx), dx.CssSyntaxError = xx, dx.Declaration = Ex, dx.DKx = Kx, dx.Processor = rx, dx.Document = ox, dx.Comment = cx, dx.Warning = fx, dx.AtRule = Tx, dx.Result = px, dx.Input = hx, dx.Rule = jx, dx.Root = Yx, dx.Node = Sx, Hx.registerPostcss(dx), uH = dx, dx.default = dx, uH
    }());
    WH.stringify, WH.fromJSON, WH.plugin, WH.parse, WH.list, WH.document, WH.comment, WH.atRule, WH.rule, WH.decl, WH.root, WH.CssSyntaxError, WH.Declaration, WH.DKx, WH.Processor, WH.Document, WH.Comment, WH.Warning, WH.AtRule, WH.Result, WH.Input, WH.Rule, WH.Root, WH.Node;
    const iH = {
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

    function zH(xx, Ex) {
      const Hx = null == Ex ? void 0 : Ex.stylesWithHoverClass.get(xx);
      if (Hx) return Hx;
      let Kx = xx;
      try {
        Kx = WH([TE, pE]).process(xx).css
      } catch (rx) {
        console.warn("Failed to adapt css for replay", rx)
      }
      return null == Ex || Ex.stylesWithHoverClass.set(xx, Kx), Kx
    }

    function NH() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const CH = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      sH = new WeakSet;

    function xK(xx) {
      if (xx.UNSAFE_allowUnprotectedRebuild) return;
      const Ex = xx.doc.defaultView;
      if (Ex && (!sH.has(xx.doc) || ! function(xx) {
          if (!xx || "IFRAME" !== xx.tagName) return !1;
          if (!("sandbox" in xx)) return !1;
          const Ex = Array.from(xx.sandbox);
          return 1 === Ex.length && "allow-same-origin" === Ex[0]
        }(Ex.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function EK(xx, Ex, Hx, Kx) {
      const {
        doc: rx,
        hackCss: vx,
        cache: Bx
      } = Kx;
      xx.childNodes.length ? function(xx, Ex, Hx, Kx) {
        const rx = [];
        for (const Tx of xx.childNodes) Tx.type === fx.Text && rx.push(Tx);
        const vx = Ex.split("/* rr_split */");
        for (; vx.length > 1 && vx.length > rx.length;) vx.splice(-2, 2, vx.slice(-2).join(""));
        let Bx = "";
        Hx && (Bx = zH(vx.join(""), Kx));
        let ox = 0,
          cx = -1;
        for (let fx = 0; fx < rx.length && fx !== vx.length; fx++) {
          const xx = rx[fx];
          let Ex = vx[fx];
          const Kx = fx < vx.length - 1 ? vx[fx + 1] : null;
          if (Hx && Kx) {
            let xx = ox,
              Hx = Kx.length;
            Hx = Math.min(Hx, 30);
            let rx = !1;
            for (; Hx > 2; Hx--) {
              const Ex = Kx.substring(0, Hx),
                vx = Bx.substring(ox).indexOf(Ex);
              if (rx = -1 !== vx, rx) {
                xx += vx;
                break
              }
            }
            rx || (xx += Ex.length), Ex = Bx.substring(ox, xx), ox = xx
          } else Hx && (Ex = Bx.substring(ox)); - 1 !== cx && (Ex = Ex.substring(cx)), Kx && (-1 !== cx || Ex.endsWith("0p") && Kx.startsWith("x")) && (cx = Kx.indexOf("}"), -1 !== cx && (cx += 1, Ex += Kx.substring(0, cx))), xx.textContent = Ex
        }
      }(xx, Hx, vx, Bx) : (vx && (Hx = zH(Hx, Bx)), Ex.appendChild(rx.createTextNode(Hx)))
    }

    function HK(xx, Ex) {
      var Hx;
      const {
        doc: Kx,
        hackCss: rx,
        cache: vx
      } = Ex;
      switch (xx.type) {
        case fx.Document:
          return Kx.implementation.createDocument(null, "", null);
        case fx.DocumentType:
          return Kx.implementation.createDocumentType(xx.name || "html", xx.publicId, xx.systemId);
        case fx.Element: {
          const rx = function(xx) {
            let Ex = iH[xx.tagName] ? iH[xx.tagName] : xx.tagName;
            return "link" === Ex && xx.attributes._cssText && (Ex = "style"), Ex
          }(xx);
          let vx;
          xx.isSVG ? vx = Kx.createElementNS("http://www.w3.org/2000/svg", rx) : (xx.isCustom && (null == (Hx = Kx.defaultView) ? void 0 : Hx.customElements) && !Kx.defaultView.customElements.get(xx.tagName) && Kx.defaultView.customElements.define(xx.tagName, class extends Kx.defaultView.HTMLElement {}), vx = Kx.createElement(rx));
          const ox = {};
          for (const Hx in xx.attributes) {
            if (!Object.prototype.hasOwnProperty.call(xx.attributes, Hx)) continue;
            let fx = xx.attributes[Hx];
            if (("option" !== rx || "selected" !== Hx || !1 !== fx) && null !== fx)
              if (!0 === fx && (fx = ""), Hx.startsWith("rr_")) ox[Hx] = fx;
              else {
                if ("string" !== typeof fx);
                else {
                  if ("style" === rx && "_cssText" === Hx) {
                    EK(xx, vx, fx, Ex);
                    continue
                  }
                  if ("textarea" === rx && "value" === Hx) {
                    vx.appendChild(Kx.createTextNode(fx)), xx.childNodes = [];
                    continue
                  }
                }
                try {
                  if (xx.isSVG && "xlink:href" === Hx) vx.setAttributeNS("http://www.w3.org/1999/xlink", Hx, fx.toString());
                  else if ("onload" === Hx || "onclick" === Hx || "onmouse" === Hx.substring(0, 7)) vx.setAttribute("_" + Hx, fx.toString());
                  else {
                    if ("meta" === rx && "Content-Security-Policy" === xx.attributes["http-equiv"] && "content" === Hx) {
                      vx.setAttribute("csp-content", fx.toString());
                      continue
                    }
                    "link" === rx && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === rx && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Xx(xx.attributes.href) || ("img" === rx && xx.attributes.srcset && xx.attributes.rr_dataURL ? vx.setAttribute("rrweb-original-srcset", xx.attributes.srcset) : vx.setAttribute(Hx, fx.toString()))
                  }
                } catch (Bx) {}
              }
          }
          for (const Ex in ox) {
            const Hx = ox[Ex];
            if ("canvas" === rx && "rr_dataURL" === Ex) {
              const xx = Kx.createElement("img");
              xx.onload = () => {
                const Ex = vx.getContext("2d");
                Ex && Ex.drawImage(xx, 0, 0, xx.width, xx.height)
              }, xx.src = Hx.toString(), vx.RRNodeType && (vx.rr_dataURL = Hx.toString())
            } else if ("img" === rx && "rr_dataURL" === Ex) {
              const Ex = vx;
              Ex.currentSrc.startsWith("data:") || (Ex.setAttribute("rrweb-original-src", xx.attributes.src), Ex.src = Hx.toString())
            }
            if ("rr_width" === Ex) vx.style.setProperty("width", Hx.toString());
            else if ("rr_height" === Ex) vx.style.setProperty("height", Hx.toString());
            else if ("rr_mediaCurrentTime" === Ex && "number" === typeof Hx) vx.currentTime = Hx;
            else if ("rr_mediaState" === Ex) switch (Hx) {
              case "played":
                vx.play().catch((xx => console.warn("media playback error", xx)));
                break;
              case "paused":
                vx.pause()
            } else "rr_mediaPlaybackRate" === Ex && "number" === typeof Hx ? vx.playbackRate = Hx : "rr_mediaMuted" === Ex && "boolean" === typeof Hx ? vx.muted = Hx : "rr_mediaLoop" === Ex && "boolean" === typeof Hx ? vx.loop = Hx : "rr_mediaVolume" === Ex && "number" === typeof Hx ? vx.volume = Hx : "rr_open_mode" === Ex && vx.setAttribute("rr_open_mode", Hx)
          }
          if (xx.isShadowHost)
            if (vx.shadowRoot)
              for (; vx.shadowRoot.firstChild;) vx.shadowRoot.removeChild(vx.shadowRoot.firstChild);
            else vx.attachShadow({
              mode: "open"
            });
          return "input" !== rx && "textarea" !== rx || vx.setAttribute("autocomplete", "off"), vx
        }
        case fx.Text:
          return xx.isStyle && rx ? Kx.createTextNode(zH(xx.textContent, vx)) : Kx.createTextNode(xx.textContent);
        case fx.CDATA:
          return Kx.createCDATASection(xx.textContent);
        case fx.Comment:
          return Kx.createComment(xx.textContent);
        default:
          return null
      }
    }

    function KK(xx, Ex) {
      const {
        doc: Hx,
        mirror: Kx,
        skipChild: rx = !1,
        hackCss: vx = !0,
        afterAppend: Bx,
        cache: ox
      } = Ex;
      if (Kx.has(xx.id)) {
        const Ex = Kx.HJ(xx.id),
          Hx = Kx.getMeta(Ex);
        if (Tx = xx, (cx = Hx) && Tx && cx.type === Tx.type && (cx.type === fx.Document ? cx.compatMode === Tx.compatMode : cx.type === fx.DocumentType ? cx.name === Tx.name && cx.publicId === Tx.publicId && cx.systemId === Tx.systemId : cx.type === fx.Comment || cx.type === fx.Text || cx.type === fx.CDATA ? cx.textContent === Tx.textContent : cx.type === fx.Element && cx.tagName === Tx.tagName && JSON.stringify(cx.attributes) === JSON.stringify(Tx.attributes) && cx.isSVG === Tx.isSVG && cx.needBlock === Tx.needBlock)) return Kx.HJ(xx.id)
      }
      var cx, Tx;
      let px = HK(xx, {
        doc: Hx,
        hackCss: vx,
        cache: ox
      });
      if (!px) return null;
      if (xx.rootId && Kx.HJ(xx.rootId) !== Hx && Kx.replace(xx.rootId, Hx), xx.type === fx.Document && (Hx.close(), Hx.open(), "BackCompat" === xx.compatMode && xx.childNodes && xx.childNodes[0].type !== fx.DocumentType && (xx.childNodes[0].type === fx.Element && "xmlns" in xx.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === xx.childNodes[0].attributes.xmlns ? Hx.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Hx.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), px = Hx), Kx.add(px, xx), (xx.type === fx.Document || xx.type === fx.Element) && !rx)
        for (const hx of xx.childNodes) {
          const Ex = KK(hx, {
            doc: Hx,
            mirror: Kx,
            skipChild: !1,
            hackCss: vx,
            afterAppend: Bx,
            cache: ox
          });
          if (Ex) {
            if (hx.isShadow && ux(px) && px.shadowRoot) px.shadowRoot.appendChild(Ex);
            else if (xx.type === fx.Document && hx.type == fx.Element) {
              const xx = Ex;
              let Hx = null;
              xx.childNodes.forEach((xx => {
                "BODY" === xx.nodeName && (Hx = xx)
              })), Hx ? (xx.removeChild(Hx), px.appendChild(Ex), xx.appendChild(Hx)) : px.appendChild(Ex)
            } else px.appendChild(Ex);
            Bx && Bx(Ex, hx.id)
          } else console.warn("Failed to rebuild", hx)
        }
      return px
    }

    function rK(xx, Ex) {
      xK(Ex);
      const {
        doc: Hx,
        onVisit: Kx,
        hackCss: rx = !0,
        afterAppend: vx,
        cache: Bx,
        mirror: ox = new bx
      } = Ex, cx = KK(xx, {
        doc: Hx,
        mirror: ox,
        skipChild: !1,
        hackCss: rx,
        afterAppend: vx,
        cache: Bx
      });
      return function(xx, Ex) {
        for (const Kx of xx.getIds()) xx.has(Kx) && (Hx = xx.HJ(Kx), Ex(Hx));
        var Hx
      }(ox, (xx => {
        Kx && Kx(xx),
          function(xx, Ex) {
            const Hx = Ex.getMeta(xx);
            if ((null == Hx ? void 0 : Hx.type) !== fx.Element) return;
            const Kx = xx;
            for (const rx in Hx.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Hx.attributes, rx) || !rx.startsWith("rr_")) continue;
              const xx = Hx.attributes[rx];
              "rr_scrollLeft" === rx && (Kx.scrollLeft = xx), "rr_scrollTop" === rx && (Kx.scrollTop = xx)
            }
          }(xx, ox)
      })), cx
    }
    var vK = Object.defineProperty,
      BK = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? vK(xx, Ex, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Hx
      }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx),
      oK = Object.defineProperty,
      fK = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? oK(xx, Ex, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Hx
      }) : xx[Ex] = Hx)(xx, "symbol" !== typeof Ex ? Ex + "" : Ex, Hx);
    Date.now().toString();
    let cK = class {
      constructor() {
        fK(this, "idNodeMap", new Map), fK(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Ex;
        if (!xx) return -1;
        return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
      }
      HJ(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Ex = this.getId(xx);
        this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Ex) {
        const Hx = Ex.id;
        this.idNodeMap.set(Hx, xx), this.nodeMetaMap.set(xx, Ex)
      }
      replace(xx, Ex) {
        const Hx = this.HJ(xx);
        if (Hx) {
          const xx = this.nodeMetaMap.get(Hx);
          xx && this.nodeMetaMap.set(Ex, xx)
        }
        this.idNodeMap.set(xx, Ex)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function TK(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function pK(xx) {
      if (xx.__esModule) return xx;
      var Ex = xx.default;
      if ("function" == typeof Ex) {
        var Hx = function xx() {
          return this instanceof xx ? Reflect.construct(Ex, arguments, this.constructor) : Ex.apply(this, arguments)
        };
        Hx.prototype = Ex.prototype
      } else Hx = {};
      return Object.defineProperty(Hx, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(Ex) {
        var Kx = Object.getOwnPropertyDescriptor(xx, Ex);
        Object.defineProperty(Hx, Ex, Kx.get ? Kx : {
          enumerable: !0,
          get: function() {
            return xx[Ex]
          }
        })
      })), Hx
    }
    var hK, PK = {
      exports: {}
    };

    function ZK() {
      if (hK) return PK.exports;
      hK = 1;
      var xx = String,
        Ex = function() {
          return {
            isColorSupported: !1,
            reset: xx,
            bold: xx,
            dim: xx,
            italic: xx,
            underline: xx,
            inverse: xx,
            hidden: xx,
            strikethrough: xx,
            black: xx,
            red: xx,
            green: xx,
            yellow: xx,
            blue: xx,
            magenta: xx,
            cyan: xx,
            white: xx,
            gray: xx,
            bgBlack: xx,
            bgRed: xx,
            bgGreen: xx,
            bgYellow: xx,
            bgBlue: xx,
            bgMagenta: xx,
            bgCyan: xx,
            bgWhite: xx
          }
        };
      return PK.exports = Ex(), PK.exports.createColors = Ex, PK.exports
    }
    const jK = pK(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var YK, SK;

    function dK() {
      if (SK) return YK;
      SK = 1;
      let xx = ZK(),
        Ex = jK;
      class Hx extends Error {
        constructor(xx, Ex, Kx, rx, vx, Bx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, vx && (this.file = vx), rx && (this.source = rx), Bx && (this.plugin = Bx), "undefined" !== typeof Ex && "undefined" !== typeof Kx && ("number" === typeof Ex ? (this.line = Ex, this.column = Kx) : (this.line = Ex.line, this.column = Ex.column, this.endLine = Kx.line, this.endColumn = Kx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Hx)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Hx) {
          if (!this.source) return "";
          let Kx = this.source;
          null == Hx && (Hx = xx.isColorSupported), Ex && Hx && (Kx = Ex(Kx));
          let rx, vx, Bx = Kx.split(/\r?\n/),
            ox = Math.max(this.line - 3, 0),
            fx = Math.min(this.line + 2, Bx.length),
            cx = String(fx).length;
          if (Hx) {
            let {
              bold: Ex,
              gray: Hx,
              red: Kx
            } = xx.createColors(!0);
            rx = xx => Ex(Kx(xx)), vx = xx => Hx(xx)
          } else rx = vx = xx => xx;
          return Bx.slice(ox, fx).map(((xx, Ex) => {
            let Hx = ox + 1 + Ex,
              Kx = " " + (" " + Hx).slice(-cx) + " | ";
            if (Hx === this.line) {
              let Ex = vx(Kx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return rx(">") + vx(Kx) + xx + "\n " + Ex + rx("^")
            }
            return " " + vx(Kx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return YK = Hx, Hx.default = Hx, YK
    }
    var GK, uK, aK, RK, tK, AK, bK, QK, nK, wK, DK, FK, XK, qK, gK, VK, IK, lK, yK, UK, kK, MK, JK, eK, mK, LK, OK, WK, iK, zK, NK, CK, sK, xr, Er, Hr, Kr, rr, vr, Br, or, fr, cr, Tr, pr, hr, Pr, Zr, jr, Yr, Sr, dr, Gr, ur = {};

    function ar() {
      return GK || (GK = 1, ur.isClean = Symbol("isClean"), ur.my = Symbol("my")), ur
    }

    function Rr() {
      if (aK) return uK;
      aK = 1;
      const xx = {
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
      class Ex {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, Ex) {
          let Hx = "@" + xx.name,
            Kx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? Hx += xx.raws.afterName : Kx && (Hx += " "), xx.nodes) this.block(xx, Hx + Kx);
          else {
            let rx = (xx.raws.between || "") + (Ex ? ";" : "");
            this.builder(Hx + Kx + rx, xx)
          }
        }
        beforeAfter(xx, Ex) {
          let Hx;
          Hx = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === Ex ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let Kx = xx.parent,
            rx = 0;
          for (; Kx && "root" !== Kx.type;) rx += 1, Kx = Kx.parent;
          if (Hx.includes("\n")) {
            let Ex = this.raw(xx, null, "indent");
            if (Ex.length)
              for (let xx = 0; xx < rx; xx++) Hx += Ex
          }
          return Hx
        }
        block(xx, Ex) {
          let Hx, Kx = this.raw(xx, "between", "beforeOpen");
          this.builder(Ex + Kx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), Hx = this.raw(xx, "after")) : Hx = this.raw(xx, "after", "emptyBody"), Hx && this.builder(Hx), this.builder("}", xx, "end")
        }
        body(xx) {
          let Ex = xx.nodes.length - 1;
          for (; Ex > 0 && "comment" === xx.nodes[Ex].type;) Ex -= 1;
          let Hx = this.raw(xx, "semicolon");
          for (let Kx = 0; Kx < xx.nodes.length; Kx++) {
            let rx = xx.nodes[Kx],
              vx = this.raw(rx, "before");
            vx && this.builder(vx), this.stringify(rx, Ex !== Kx || Hx)
          }
        }
        comment(xx) {
          let Ex = this.raw(xx, "left", "commentLeft"),
            Hx = this.raw(xx, "right", "commentRight");
          this.builder("/*" + Ex + xx.text + Hx + "*/", xx)
        }
        decl(xx, Ex) {
          let Hx = this.raw(xx, "between", "colon"),
            Kx = xx.prop + Hx + this.rawValue(xx, "value");
          xx.important && (Kx += xx.raws.important || " !important"), Ex && (Kx += ";"), this.builder(Kx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(Ex, Hx, Kx) {
          let rx;
          if (Kx || (Kx = Hx), Hx && (rx = Ex.raws[Hx], "undefined" !== typeof rx)) return rx;
          let vx = Ex.parent;
          if ("before" === Kx) {
            if (!vx || "root" === vx.type && vx.first === Ex) return "";
            if (vx && "document" === vx.type) return ""
          }
          if (!vx) return xx[Kx];
          let Bx = Ex.root();
          if (Bx.rawCache || (Bx.rawCache = {}), "undefined" !== typeof Bx.rawCache[Kx]) return Bx.rawCache[Kx];
          if ("before" === Kx || "after" === Kx) return this.beforeAfter(Ex, Kx);
          {
            let xx = "raw" + ((ox = Kx)[0].toUpperCase() + ox.slice(1));
            this[xx] ? rx = this[xx](Bx, Ex) : Bx.walk((xx => {
              if (rx = xx.raws[Hx], "undefined" !== typeof rx) return !1
            }))
          }
          var ox;
          return "undefined" === typeof rx && (rx = xx[Kx]), Bx.rawCache[Kx] = rx, rx
        }
        rawBeforeClose(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Ex = xx.raws.after, Ex.includes("\n") && (Ex = Ex.replace(/[^\n]+$/, "")), !1
          })), Ex && (Ex = Ex.replace(/\S/g, "")), Ex
        }
        rawBeforeComment(xx, Ex) {
          let Hx;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return Hx = xx.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Hx ? Hx = this.raw(Ex, null, "beforeDecl") : Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeDecl(xx, Ex) {
          let Hx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return Hx = xx.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Hx ? Hx = this.raw(Ex, null, "beforeRule") : Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeOpen(xx) {
          let Ex;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (Ex = xx.raws.between, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawBeforeRule(xx) {
          let Ex;
          return xx.walk((Hx => {
            if (Hx.nodes && (Hx.parent !== xx || xx.first !== Hx) && "undefined" !== typeof Hx.raws.before) return Ex = Hx.raws.before, Ex.includes("\n") && (Ex = Ex.replace(/[^\n]+$/, "")), !1
          })), Ex && (Ex = Ex.replace(/\S/g, "")), Ex
        }
        rawColon(xx) {
          let Ex;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return Ex = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), Ex
        }
        rawEmptyBody(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (Ex = xx.raws.after, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let Ex;
          return xx.walk((Hx => {
            let Kx = Hx.parent;
            if (Kx && Kx !== xx && Kx.parent && Kx.parent === xx && "undefined" !== typeof Hx.raws.before) {
              let xx = Hx.raws.before.split("\n");
              return Ex = xx[xx.length - 1], Ex = Ex.replace(/\S/g, ""), !1
            }
          })), Ex
        }
        rawSemicolon(xx) {
          let Ex;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (Ex = xx.raws.semicolon, "undefined" !== typeof Ex)) return !1
          })), Ex
        }
        rawValue(xx, Ex) {
          let Hx = xx[Ex],
            Kx = xx.raws[Ex];
          return Kx && Kx.value === Hx ? Kx.raw : Hx
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, Ex) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, Ex)
        }
      }
      return uK = Ex, Ex.default = Ex, uK
    }

    function tr() {
      if (tK) return RK;
      tK = 1;
      let xx = Rr();

      function Ex(Ex, Hx) {
        new xx(Hx).stringify(Ex)
      }
      return RK = Ex, Ex.default = Ex, RK
    }

    function Ar() {
      if (bK) return AK;
      bK = 1;
      let {
        isClean: xx,
        my: Ex
      } = ar(), Hx = dK(), Kx = Rr(), rx = tr();

      function vx(xx, Ex) {
        let Hx = new xx.constructor;
        for (let Kx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, Kx)) continue;
          if ("proxyCache" === Kx) continue;
          let rx = xx[Kx],
            Bx = typeof rx;
          "parent" === Kx && "object" === Bx ? Ex && (Hx[Kx] = Ex) : "source" === Kx ? Hx[Kx] = rx : Array.isArray(rx) ? Hx[Kx] = rx.map((xx => vx(xx, Hx))) : ("object" === Bx && null !== rx && (rx = vx(rx)), Hx[Kx] = rx)
        }
        return Hx
      }
      class Bx {
        constructor() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[Ex] = !0;
          for (let xx in Hx)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let Ex of Hx[xx]) "function" === typeof Ex.clone ? this.append(Ex.clone()) : this.append(Ex)
            } else this[xx] = Hx[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let Ex = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${Ex.input.from}:${Ex.start.line}:${Ex.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Ex in xx) this[Ex] = xx[Ex];
          return this
        }
        before(xx) {
          return this.parent.insertBefore(this, xx), this
        }
        cleanRaws(xx) {
          delete this.raws.before, delete this.raws.after, xx || delete this.raws.between
        }
        clone() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = vx(this);
          for (let Hx in xx) Ex[Hx] = xx[Hx];
          return Ex
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = this.clone(xx);
          return this.parent.insertAfter(this, Ex), Ex
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Ex = this.clone(xx);
          return this.parent.insertBefore(this, Ex), Ex
        }
        error(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Hx,
              start: Kx
            } = this.rangeBy(Ex);
            return this.source.input.error(xx, {
              column: Kx.column,
              line: Kx.line
            }, {
              column: Hx.column,
              line: Hx.line
            }, Ex)
          }
          return new Hx(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, Ex) => "proxyOf" === Ex ? xx : "root" === Ex ? () => xx.root().toProxy() : xx[Ex],
            set: (xx, Ex, Hx) => (xx[Ex] === Hx || (xx[Ex] = Hx, "prop" !== Ex && "value" !== Ex && "name" !== Ex && "params" !== Ex && "important" !== Ex && "text" !== Ex || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let Ex = this;
            for (; Ex = Ex.parent;) Ex[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, Ex) {
          let Hx = this.source.start;
          if (xx.index) Hx = this.positionInside(xx.index, Ex);
          else if (xx.word) {
            let Kx = (Ex = this.toString()).indexOf(xx.word); - 1 !== Kx && (Hx = this.positionInside(Kx, Ex))
          }
          return Hx
        }
        positionInside(xx, Ex) {
          let Hx = Ex || this.toString(),
            Kx = this.source.start.column,
            rx = this.source.start.line;
          for (let vx = 0; vx < xx; vx++) "\n" === Hx[vx] ? (Kx = 1, rx += 1) : Kx += 1;
          return {
            column: Kx,
            line: rx
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let Ex = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Hx = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Ex.column + 1,
              line: Ex.line
            };
          if (xx.word) {
            let Kx = this.toString(),
              rx = Kx.indexOf(xx.word); - 1 !== rx && (Ex = this.positionInside(rx, Kx), Hx = this.positionInside(rx + xx.word.length, Kx))
          } else xx.start ? Ex = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (Ex = this.positionInside(xx.index)), xx.end ? Hx = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? Hx = this.positionInside(xx.endIndex) : xx.index && (Hx = this.positionInside(xx.index + 1));
          return (Hx.line < Ex.line || Hx.line === Ex.line && Hx.column <= Ex.column) && (Hx = {
            column: Ex.column + 1,
            line: Ex.line
          }), {
            end: Hx,
            start: Ex
          }
        }
        raw(xx, Ex) {
          return (new Kx).raw(this, xx, Ex)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Kx = this,
              rx = !1;
            for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
            for (let xx of Ex) xx === this ? rx = !0 : rx ? (this.parent.insertAfter(Kx, xx), Kx = xx) : this.parent.insertBefore(Kx, xx);
            rx || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, Ex) {
          let Hx = {},
            Kx = null == Ex;
          Ex = Ex || new Map;
          let rx = 0;
          for (let vx in this) {
            if (!Object.prototype.hasOwnProperty.call(this, vx)) continue;
            if ("parent" === vx || "proxyCache" === vx) continue;
            let xx = this[vx];
            if (Array.isArray(xx)) Hx[vx] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, Ex) : xx));
            else if ("object" === typeof xx && xx.toJSON) Hx[vx] = xx.toJSON(null, Ex);
            else if ("source" === vx) {
              let Kx = Ex.get(xx.input);
              null == Kx && (Kx = rx, Ex.set(xx.input, rx), rx++), Hx[vx] = {
                end: xx.end,
                inputId: Kx,
                start: xx.start
              }
            } else Hx[vx] = xx
          }
          return Kx && (Hx.inputs = [...Ex.keys()].map((xx => xx.toJSON()))), Hx
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rx;
          xx.stringify && (xx = xx.stringify);
          let Ex = "";
          return xx(this, (xx => {
            Ex += xx
          })), Ex
        }
        warn(xx, Ex, Hx) {
          let Kx = {
            node: this
          };
          for (let rx in Hx) Kx[rx] = Hx[rx];
          return xx.warn(Ex, Kx)
        }
        get proxyOf() {
          return this
        }
      }
      return AK = Bx, Bx.default = Bx, AK
    }

    function br() {
      if (nK) return QK;
      nK = 1;
      let xx = Ar();
      class Ex extends xx {
        constructor(xx) {
          xx && "undefined" !== typeof xx.value && "string" !== typeof xx.value && (xx = {
            ...xx,
            value: String(xx.value)
          }), super(xx), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return QK = Ex, Ex.default = Ex, QK
    }

    function Qr() {
      if (DK) return wK;
      DK = 1;
      return wK = {
        nanoid: function() {
          let xx = "",
            Ex = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Ex--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Hx = "",
              Kx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ex;
            for (; Kx--;) Hx += xx[Math.random() * xx.length | 0];
            return Hx
          }
        }
      }, wK
    }

    function nr() {
      if (XK) return FK;
      XK = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = jK, {
        existsSync: Hx,
        readFileSync: Kx
      } = jK, {
        dirname: rx,
        join: vx
      } = jK;
      class Bx {
        constructor(xx, Ex) {
          if (!1 === Ex.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let Hx = Ex.map ? Ex.map.prev : void 0,
            Kx = this.loadMap(Ex.from, Hx);
          !this.mapFile && Ex.from && (this.mapFile = Ex.from), this.mapFile && (this.root = rx(this.mapFile)), Kx && (this.text = Kx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return Ex = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Ex, "base64").toString() : window.atob(Ex);
          var Ex;
          let Hx = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Hx)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let Ex = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Ex) return;
          let Hx = xx.lastIndexOf(Ex.pop()),
            Kx = xx.indexOf("*/", Hx);
          Hx > -1 && Kx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(Hx, Kx)))
        }
        loadFile(xx) {
          if (this.root = rx(xx), Hx(xx)) return this.mapFile = xx, Kx(xx, "utf-8").toString().trim()
        }
        loadMap(Hx, Kx) {
          if (!1 === Kx) return !1;
          if (Kx) {
            if ("string" === typeof Kx) return Kx;
            if ("function" !== typeof Kx) {
              if (Kx instanceof xx) return Ex.fromSourceMap(Kx).toString();
              if (Kx instanceof Ex) return Kx.toString();
              if (this.isMap(Kx)) return JSON.stringify(Kx);
              throw new Error("Unsupported previous source map format: " + Kx.toString())
            } {
              let xx = Kx(Hx);
              if (xx) {
                let Ex = this.loadFile(xx);
                if (!Ex) throw new Error("Unable to load previous source map: " + xx.toString());
                return Ex
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return Hx && (xx = vx(rx(Hx), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, Ex) {
          return !!xx && xx.substr(0, Ex.length) === Ex
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return FK = Bx, Bx.default = Bx, FK
    }

    function wr() {
      if (gK) return qK;
      gK = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = jK, {
        fileURLToPath: Hx,
        pathToFileURL: Kx
      } = jK, {
        isAbsolute: rx,
        resolve: vx
      } = jK, {
        nanoid: Bx
      } = Qr(), ox = jK, fx = dK(), cx = nr(), Tx = Symbol("fromOffsetCache"), px = Boolean(xx && Ex), hx = Boolean(vx && rx);
      class Px {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Ex.from && (!hx || /^\w+:\/\//.test(Ex.from) || rx(Ex.from) ? this.file = Ex.from : this.file = vx(Ex.from)), hx && px) {
            let xx = new cx(this.css, Ex);
            if (xx.text) {
              this.map = xx;
              let Ex = xx.consumer().file;
              !this.file && Ex && (this.file = this.mapResolve(Ex))
            }
          }
          this.file || (this.id = "<input css " + Bx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, Ex, Hx) {
          let rx, vx, Bx, ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Ex && "object" === typeof Ex) {
            let xx = Ex,
              Kx = Hx;
            if ("number" === typeof xx.offset) {
              let Kx = this.fromOffset(xx.offset);
              Ex = Kx.line, Hx = Kx.col
            } else Ex = xx.line, Hx = xx.column;
            if ("number" === typeof Kx.offset) {
              let xx = this.fromOffset(Kx.offset);
              vx = xx.line, Bx = xx.col
            } else vx = Kx.line, Bx = Kx.column
          } else if (!Hx) {
            let xx = this.fromOffset(Ex);
            Ex = xx.line, Hx = xx.col
          }
          let cx = this.origin(Ex, Hx, vx, Bx);
          return rx = cx ? new fx(xx, void 0 === cx.endLine ? cx.line : {
            column: cx.column,
            line: cx.line
          }, void 0 === cx.endLine ? cx.column : {
            column: cx.endColumn,
            line: cx.endLine
          }, cx.source, cx.file, ox.plugin) : new fx(xx, void 0 === vx ? Ex : {
            column: Hx,
            line: Ex
          }, void 0 === vx ? Hx : {
            column: Bx,
            line: vx
          }, this.css, this.file, ox.plugin), rx.input = {
            column: Hx,
            endColumn: Bx,
            endLine: vx,
            line: Ex,
            source: this.css
          }, this.file && (Kx && (rx.input.url = Kx(this.file).toString()), rx.input.file = this.file), rx
        }
        fromOffset(xx) {
          let Ex, Hx;
          if (this[Tx]) Hx = this[Tx];
          else {
            let xx = this.css.split("\n");
            Hx = new Array(xx.length);
            let Ex = 0;
            for (let Kx = 0, rx = xx.length; Kx < rx; Kx++) Hx[Kx] = Ex, Ex += xx[Kx].length + 1;
            this[Tx] = Hx
          }
          Ex = Hx[Hx.length - 1];
          let Kx = 0;
          if (xx >= Ex) Kx = Hx.length - 1;
          else {
            let Ex, rx = Hx.length - 2;
            for (; Kx < rx;)
              if (Ex = Kx + (rx - Kx >> 1), xx < Hx[Ex]) rx = Ex - 1;
              else {
                if (!(xx >= Hx[Ex + 1])) {
                  Kx = Ex;
                  break
                }
                Kx = Ex + 1
              }
          }
          return {
            col: xx - Hx[Kx] + 1,
            line: Kx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : vx(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, Ex, vx, Bx) {
          if (!this.map) return !1;
          let ox, fx, cx = this.map.consumer(),
            Tx = cx.originalPositionFor({
              column: Ex,
              line: xx
            });
          if (!Tx.source) return !1;
          "number" === typeof vx && (ox = cx.originalPositionFor({
            column: Bx,
            line: vx
          })), fx = rx(Tx.source) ? Kx(Tx.source) : new URL(Tx.source, this.map.consumer().sourceRoot || Kx(this.map.mapFile));
          let px = {
            column: Tx.column,
            endColumn: ox && ox.column,
            endLine: ox && ox.line,
            line: Tx.line,
            url: fx.toString()
          };
          if ("file:" === fx.protocol) {
            if (!Hx) throw new Error("file: protocol is not available in this PostCSS build");
            px.file = Hx(fx)
          }
          let hx = cx.sourceContentFor(Tx.source);
          return hx && (px.source = hx), px
        }
        toJSON() {
          let xx = {};
          for (let Ex of ["hasBOM", "css", "file", "id"]) null != this[Ex] && (xx[Ex] = this[Ex]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return qK = Px, Px.default = Px, ox && ox.registerInput && ox.registerInput(Px), qK
    }

    function Dr() {
      if (IK) return VK;
      IK = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Ex
      } = jK, {
        dirname: Hx,
        relative: Kx,
        resolve: rx,
        sep: vx
      } = jK, {
        pathToFileURL: Bx
      } = jK, ox = wr(), fx = Boolean(xx && Ex), cx = Boolean(Hx && rx && Kx && vx);
      return VK = class {
        constructor(xx, Ex, Hx, Kx) {
          this.stringify = xx, this.mapOpts = Hx.map || {}, this.root = Ex, this.opts = Hx, this.css = Kx, this.originalCSS = Kx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Ex = "\n";
          this.css.includes("\r\n") && (Ex = "\r\n"), this.css += Ex + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let Ex of this.previous()) {
            let Kx, rx = this.toUrl(this.path(Ex.file)),
              vx = Ex.root || Hx(Ex.file);
            !1 === this.mapOpts.sourcesContent ? (Kx = new xx(Ex.text), Kx.sourcesContent && (Kx.sourcesContent = null)) : Kx = Ex.consumer(), this.map.applySourceMap(Kx, rx, this.toUrl(this.path(vx)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let Ex = this.root.nodes.length - 1; Ex >= 0; Ex--) xx = this.root.nodes[Ex], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Ex)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), cx && fx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (Ex => {
              xx += Ex
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = Ex.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Ex({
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
          this.css = "", this.map = new Ex({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, Hx, Kx = 1,
            rx = 1,
            vx = "<no source>",
            Bx = {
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
          this.stringify(this.root, ((Ex, ox, fx) => {
            if (this.css += Ex, ox && "end" !== fx && (Bx.generated.line = Kx, Bx.generated.column = rx - 1, ox.source && ox.source.start ? (Bx.source = this.sourcePath(ox), Bx.original.line = ox.source.start.line, Bx.original.column = ox.source.start.column - 1, this.map.addMapping(Bx)) : (Bx.source = vx, Bx.original.line = 1, Bx.original.column = 0, this.map.addMapping(Bx))), xx = Ex.match(/\n/g), xx ? (Kx += xx.length, Hx = Ex.lastIndexOf("\n"), rx = Ex.length - Hx) : rx += Ex.length, ox && "start" !== fx) {
              let xx = ox.parent || {
                raws: {}
              };
              ("decl" === ox.type || "atrule" === ox.type && !ox.nodes) && ox === xx.last && !xx.raws.semicolon || (ox.source && ox.source.end ? (Bx.source = this.sourcePath(ox), Bx.original.line = ox.source.end.line, Bx.original.column = ox.source.end.column - 1, Bx.generated.line = Kx, Bx.generated.column = rx - 2, this.map.addMapping(Bx)) : (Bx.source = vx, Bx.original.line = 1, Bx.original.column = 0, Bx.generated.line = Kx, Bx.generated.column = rx - 1, this.map.addMapping(Bx)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((xx => xx.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let xx = this.mapOpts.annotation;
          return ("undefined" === typeof xx || !0 === xx) && (!this.previous().length || this.previous().some((xx => xx.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((xx => xx.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(xx) {
          if (this.mapOpts.absolute) return xx;
          if (60 === xx.charCodeAt(0)) return xx;
          if (/^\w+:\/\//.test(xx)) return xx;
          let Ex = this.memoizedPaths.get(xx);
          if (Ex) return Ex;
          let vx = this.opts.to ? Hx(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (vx = Hx(rx(vx, this.mapOpts.annotation)));
          let Bx = Kx(vx, xx);
          return this.memoizedPaths.set(xx, Bx), Bx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let Ex = xx.source.input.map;
                this.previousMaps.includes(Ex) || this.previousMaps.push(Ex)
              }
            }));
            else {
              let xx = new ox(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((Ex => {
            if (Ex.source) {
              let Hx = Ex.source.input.from;
              if (Hx && !xx[Hx]) {
                xx[Hx] = !0;
                let Kx = this.usesFileUrls ? this.toFileUrl(Hx) : this.toUrl(this.path(Hx));
                this.map.setSourceContent(Kx, Ex.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let xx = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(xx, this.css)
          }
        }
        sourcePath(xx) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(xx.source.input.from) : this.toUrl(this.path(xx.source.input.from))
        }
        toBase64(xx) {
          return Buffer ? Buffer.from(xx).toString("base64") : window.btoa(unescape(encodeURIComponent(xx)))
        }
        toFileUrl(xx) {
          let Ex = this.memoizedFileURLs.get(xx);
          if (Ex) return Ex;
          if (Bx) {
            let Ex = Bx(xx).toString();
            return this.memoizedFileURLs.set(xx, Ex), Ex
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let Ex = this.memoizedURLs.get(xx);
          if (Ex) return Ex;
          "\\" === vx && (xx = xx.replace(/\\/g, "/"));
          let Hx = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, Hx), Hx
        }
      }
    }

    function Fr() {
      if (yK) return lK;
      yK = 1;
      let xx = Ar();
      class Ex extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return lK = Ex, Ex.default = Ex, lK
    }

    function Xr() {
      if (kK) return UK;
      kK = 1;
      let xx, Ex, Hx, Kx, {
          isClean: rx,
          my: vx
        } = ar(),
        Bx = br(),
        ox = Fr(),
        fx = Ar();

      function cx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = cx(xx.nodes)), delete xx.source, xx)))
      }

      function Tx(xx) {
        if (xx[rx] = !1, xx.proxyOf.nodes)
          for (let Ex of xx.proxyOf.nodes) Tx(Ex)
      }
      class px extends fx {
        append() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          for (let Kx of Ex) {
            let xx = this.normalize(Kx, this.last);
            for (let Ex of xx) this.proxyOf.nodes.push(Ex)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let Ex of this.nodes) Ex.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let Ex, Hx, Kx = this.getIterator();
          for (; this.indexes[Kx] < this.proxyOf.nodes.length && (Ex = this.indexes[Kx], Hx = xx(this.proxyOf.nodes[Ex], Ex), !1 !== Hx);) this.indexes[Kx] += 1;
          return delete this.indexes[Kx], Hx
        }
        every(xx) {
          return this.nodes.every(xx)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let xx = this.lastEach;
          return this.indexes[xx] = 0, xx
        }
        getProxyProcessor() {
          return {
            get: (xx, Ex) => "proxyOf" === Ex ? xx : xx[Ex] ? "each" === Ex || "string" === typeof Ex && Ex.startsWith("walk") ? function() {
              for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
              return xx[Ex](...Kx.map((xx => "function" === typeof xx ? (Ex, Hx) => xx(Ex.toProxy(), Hx) : xx)))
            } : "every" === Ex || "some" === Ex ? Hx => xx[Ex]((function(xx) {
              for (var Ex = arguments.length, Kx = new Array(Ex > 1 ? Ex - 1 : 0), rx = 1; rx < Ex; rx++) Kx[rx - 1] = arguments[rx];
              return Hx(xx.toProxy(), ...Kx)
            })) : "root" === Ex ? () => xx.root().toProxy() : "nodes" === Ex ? xx.nodes.map((xx => xx.toProxy())) : "first" === Ex || "last" === Ex ? xx[Ex].toProxy() : xx[Ex] : xx[Ex],
            set: (xx, Ex, Hx) => (xx[Ex] === Hx || (xx[Ex] = Hx, "name" !== Ex && "params" !== Ex && "selector" !== Ex || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, Ex) {
          let Hx, Kx = this.index(xx),
            rx = this.normalize(Ex, this.proxyOf.nodes[Kx]).reverse();
          Kx = this.index(xx);
          for (let vx of rx) this.proxyOf.nodes.splice(Kx + 1, 0, vx);
          for (let vx in this.indexes) Hx = this.indexes[vx], Kx < Hx && (this.indexes[vx] = Hx + rx.length);
          return this.markDirty(), this
        }
        insertBefore(xx, Ex) {
          let Hx, Kx = this.index(xx),
            rx = 0 === Kx && "prepend",
            vx = this.normalize(Ex, this.proxyOf.nodes[Kx], rx).reverse();
          Kx = this.index(xx);
          for (let Bx of vx) this.proxyOf.nodes.splice(Kx, 0, Bx);
          for (let Bx in this.indexes) Hx = this.indexes[Bx], Kx <= Hx && (this.indexes[Bx] = Hx + vx.length);
          return this.markDirty(), this
        }
        normalize(Kx, fx) {
          if ("string" === typeof Kx) Kx = cx(xx(Kx).nodes);
          else if ("undefined" === typeof Kx) Kx = [];
          else if (Array.isArray(Kx)) {
            Kx = Kx.slice(0);
            for (let xx of Kx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === Kx.type && "document" !== this.type) {
            Kx = Kx.nodes.slice(0);
            for (let xx of Kx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (Kx.type) Kx = [Kx];
          else if (Kx.prop) {
            if ("undefined" === typeof Kx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Kx.value && (Kx.value = String(Kx.value)), Kx = [new Bx(Kx)]
          } else if (Kx.selector) Kx = [new Ex(Kx)];
          else if (Kx.name) Kx = [new Hx(Kx)];
          else {
            if (!Kx.text) throw new Error("Unknown node type in node creation");
            Kx = [new ox(Kx)]
          }
          return Kx.map((xx => (xx[vx] || px.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[rx] && Tx(xx), "undefined" === typeof xx.raws.before && fx && "undefined" !== typeof fx.raws.before && (xx.raws.before = fx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          Ex = Ex.reverse();
          for (let Kx of Ex) {
            let xx = this.normalize(Kx, this.first, "prepend").reverse();
            for (let Ex of xx) this.proxyOf.nodes.unshift(Ex);
            for (let Ex in this.indexes) this.indexes[Ex] = this.indexes[Ex] + xx.length
          }
          return this.markDirty(), this
        }
        push(xx) {
          return xx.parent = this, this.proxyOf.nodes.push(xx), this
        }
        removeAll() {
          for (let xx of this.proxyOf.nodes) xx.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(xx) {
          let Ex;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let Hx in this.indexes) Ex = this.indexes[Hx], Ex >= xx && (this.indexes[Hx] = Ex - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, Ex, Hx) {
          return Hx || (Hx = Ex, Ex = {}), this.walkDecls((Kx => {
            Ex.props && !Ex.props.includes(Kx.prop) || Ex.fast && !Kx.value.includes(Ex.fast) || (Kx.value = Kx.value.replace(xx, Hx))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((Ex, Hx) => {
            let Kx;
            try {
              Kx = xx(Ex, Hx)
            } catch (rx) {
              throw Ex.addToError(rx)
            }
            return !1 !== Kx && Ex.walk && (Kx = Ex.walk(xx)), Kx
          }))
        }
        walkAtRules(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("atrule" === Hx.type && xx.test(Hx.name)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("atrule" === Hx.type && Hx.name === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("atrule" === xx.type) return Ex(xx, Hx)
          })))
        }
        walkComments(xx) {
          return this.walk(((Ex, Hx) => {
            if ("comment" === Ex.type) return xx(Ex, Hx)
          }))
        }
        walkDecls(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("decl" === Hx.type && xx.test(Hx.prop)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("decl" === Hx.type && Hx.prop === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("decl" === xx.type) return Ex(xx, Hx)
          })))
        }
        walkRules(xx, Ex) {
          return Ex ? xx instanceof RegExp ? this.walk(((Hx, Kx) => {
            if ("rule" === Hx.type && xx.test(Hx.selector)) return Ex(Hx, Kx)
          })) : this.walk(((Hx, Kx) => {
            if ("rule" === Hx.type && Hx.selector === xx) return Ex(Hx, Kx)
          })) : (Ex = xx, this.walk(((xx, Hx) => {
            if ("rule" === xx.type) return Ex(xx, Hx)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return px.registerParse = Ex => {
        xx = Ex
      }, px.registerRule = xx => {
        Ex = xx
      }, px.registerAtRule = xx => {
        Hx = xx
      }, px.registerRoot = xx => {
        Kx = xx
      }, UK = px, px.default = px, px.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, Hx.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, Ex.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, Bx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, ox.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, Kx.prototype), xx[vx] = !0, xx.nodes && xx.nodes.forEach((xx => {
          px.rebuild(xx)
        }))
      }, UK
    }

    function qr() {
      if (JK) return MK;
      JK = 1;
      let xx, Ex, Hx = Xr();
      class Kx extends Hx {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Ex, this, Hx).stringify()
        }
      }
      return Kx.registerLazyResult = Ex => {
        xx = Ex
      }, Kx.registerProcessor = xx => {
        Ex = xx
      }, MK = Kx, Kx.default = Kx, MK
    }

    function gr() {
      if (mK) return eK;
      mK = 1;
      let xx = {};
      return eK = function(Ex) {
        xx[Ex] || (xx[Ex] = !0, "undefined" !== typeof console && console.warn && console.warn(Ex))
      }
    }

    function Vr() {
      if (OK) return LK;
      OK = 1;
      class xx {
        constructor(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, Ex.node && Ex.node.source) {
            let xx = Ex.node.rangeBy(Ex);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let Hx in Ex) this[Hx] = Ex[Hx]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return LK = xx, xx.default = xx, LK
    }

    function Ir() {
      if (iK) return WK;
      iK = 1;
      let xx = Vr();
      class Ex {
        constructor(xx, Ex, Hx) {
          this.processor = xx, this.messages = [], this.root = Ex, this.opts = Hx, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Ex) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Hx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Hx.plugin = this.lastPlugin.postcssPlugin);
          let Kx = new xx(Ex, Hx);
          return this.messages.push(Kx), Kx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return WK = Ex, Ex.default = Ex, WK
    }

    function lr() {
      if (sK) return CK;
      sK = 1;
      let xx = Xr();
      class Ex extends xx {
        constructor(xx) {
          super(xx), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return CK = Ex, Ex.default = Ex, xx.registerAtRule(Ex), CK
    }

    function yr() {
      if (Er) return xr;
      Er = 1;
      let xx, Ex, Hx = Xr();
      class Kx extends Hx {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, Ex, Hx) {
          let Kx = super.normalize(xx);
          if (Ex)
            if ("prepend" === Hx) this.nodes.length > 1 ? Ex.raws.before = this.nodes[1].raws.before : delete Ex.raws.before;
            else if (this.first !== Ex)
            for (let rx of Kx) rx.raws.before = Ex.raws.before;
          return Kx
        }
        removeChild(xx, Ex) {
          let Hx = this.index(xx);
          return !Ex && 0 === Hx && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Hx].raws.before), super.removeChild(xx)
        }
        toResult() {
          let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Ex, this, Hx).stringify()
        }
      }
      return Kx.registerLazyResult = Ex => {
        xx = Ex
      }, Kx.registerProcessor = xx => {
        Ex = xx
      }, xr = Kx, Kx.default = Kx, Hx.registerRoot(Kx), xr
    }

    function Ur() {
      if (Kr) return Hr;
      Kr = 1;
      let xx = {
        comma: Ex => xx.split(Ex, [","], !0),
        space: Ex => xx.split(Ex, [" ", "\n", "\t"]),
        split(xx, Ex, Hx) {
          let Kx = [],
            rx = "",
            vx = !1,
            Bx = 0,
            ox = !1,
            fx = "",
            cx = !1;
          for (let Tx of xx) cx ? cx = !1 : "\\" === Tx ? cx = !0 : ox ? Tx === fx && (ox = !1) : '"' === Tx || "'" === Tx ? (ox = !0, fx = Tx) : "(" === Tx ? Bx += 1 : ")" === Tx ? Bx > 0 && (Bx -= 1) : 0 === Bx && Ex.includes(Tx) && (vx = !0), vx ? ("" !== rx && Kx.push(rx.trim()), rx = "", vx = !1) : rx += Tx;
          return (Hx || "" !== rx) && Kx.push(rx.trim()), Kx
        }
      };
      return Hr = xx, xx.default = xx, Hr
    }

    function kr() {
      if (vr) return rr;
      vr = 1;
      let xx = Xr(),
        Ex = Ur();
      class Hx extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Ex.comma(this.selector)
        }
        set selectors(xx) {
          let Ex = this.selector ? this.selector.match(/,\s*/) : null,
            Hx = Ex ? Ex[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(Hx)
        }
      }
      return rr = Hx, Hx.default = Hx, xx.registerRule(Hx), rr
    }

    function Mr() {
      if (or) return Br;
      or = 1;
      let xx = br(),
        Ex = function() {
          if (NK) return zK;
          NK = 1;
          const xx = "'".charCodeAt(0),
            Ex = '"'.charCodeAt(0),
            Hx = "\\".charCodeAt(0),
            Kx = "/".charCodeAt(0),
            rx = "\n".charCodeAt(0),
            vx = " ".charCodeAt(0),
            Bx = "\f".charCodeAt(0),
            ox = "\t".charCodeAt(0),
            fx = "\r".charCodeAt(0),
            cx = "[".charCodeAt(0),
            Tx = "]".charCodeAt(0),
            px = "(".charCodeAt(0),
            hx = ")".charCodeAt(0),
            Px = "{".charCodeAt(0),
            Zx = "}".charCodeAt(0),
            jx = ";".charCodeAt(0),
            Yx = "*".charCodeAt(0),
            Sx = ":".charCodeAt(0),
            dx = "@".charCodeAt(0),
            Gx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ux = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            ax = /.[\r\n"'(/\\]/,
            Rx = /[\da-f]/i;
          return zK = function(tx) {
            let Ax, bx, Qx, nx, wx, Dx, Fx, Xx, qx, gx, Vx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ix = tx.css.valueOf(),
              lx = Vx.ignoreErrors,
              yx = Ix.length,
              Ux = 0,
              kx = [],
              Mx = [];

            function Jx(xx) {
              throw tx.error("Unclosed " + xx, Ux)
            }
            return {
              back: function(xx) {
                Mx.push(xx)
              },
              endOfFile: function() {
                return 0 === Mx.length && Ux >= yx
              },
              nextToken: function(tx) {
                if (Mx.length) return Mx.pop();
                if (Ux >= yx) return;
                let Vx = !!tx && tx.ignoreUnclosed;
                switch (Ax = Ix.charCodeAt(Ux), Ax) {
                  case rx:
                  case vx:
                  case ox:
                  case fx:
                  case Bx:
                    bx = Ux;
                    do {
                      bx += 1, Ax = Ix.charCodeAt(bx)
                    } while (Ax === vx || Ax === rx || Ax === ox || Ax === fx || Ax === Bx);
                    gx = ["space", Ix.slice(Ux, bx)], Ux = bx - 1;
                    break;
                  case cx:
                  case Tx:
                  case Px:
                  case Zx:
                  case Sx:
                  case jx:
                  case hx: {
                    let xx = String.fromCharCode(Ax);
                    gx = [xx, xx, Ux];
                    break
                  }
                  case px:
                    if (Xx = kx.length ? kx.pop()[1] : "", qx = Ix.charCodeAt(Ux + 1), "url" === Xx && qx !== xx && qx !== Ex && qx !== vx && qx !== rx && qx !== ox && qx !== Bx && qx !== fx) {
                      bx = Ux;
                      do {
                        if (Dx = !1, bx = Ix.indexOf(")", bx + 1), -1 === bx) {
                          if (lx || Vx) {
                            bx = Ux;
                            break
                          }
                          Jx("bracket")
                        }
                        for (Fx = bx; Ix.charCodeAt(Fx - 1) === Hx;) Fx -= 1, Dx = !Dx
                      } while (Dx);
                      gx = ["brackets", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx
                    } else bx = Ix.indexOf(")", Ux + 1), nx = Ix.slice(Ux, bx + 1), -1 === bx || ax.test(nx) ? gx = ["(", "(", Ux] : (gx = ["brackets", nx, Ux, bx], Ux = bx);
                    break;
                  case xx:
                  case Ex:
                    Qx = Ax === xx ? "'" : '"', bx = Ux;
                    do {
                      if (Dx = !1, bx = Ix.indexOf(Qx, bx + 1), -1 === bx) {
                        if (lx || Vx) {
                          bx = Ux + 1;
                          break
                        }
                        Jx("string")
                      }
                      for (Fx = bx; Ix.charCodeAt(Fx - 1) === Hx;) Fx -= 1, Dx = !Dx
                    } while (Dx);
                    gx = ["string", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  case dx:
                    Gx.lastIndex = Ux + 1, Gx.test(Ix), bx = 0 === Gx.lastIndex ? Ix.length - 1 : Gx.lastIndex - 2, gx = ["at-word", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  case Hx:
                    for (bx = Ux, wx = !0; Ix.charCodeAt(bx + 1) === Hx;) bx += 1, wx = !wx;
                    if (Ax = Ix.charCodeAt(bx + 1), wx && Ax !== Kx && Ax !== vx && Ax !== rx && Ax !== ox && Ax !== fx && Ax !== Bx && (bx += 1, Rx.test(Ix.charAt(bx)))) {
                      for (; Rx.test(Ix.charAt(bx + 1));) bx += 1;
                      Ix.charCodeAt(bx + 1) === vx && (bx += 1)
                    }
                    gx = ["word", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx;
                    break;
                  default:
                    Ax === Kx && Ix.charCodeAt(Ux + 1) === Yx ? (bx = Ix.indexOf("*/", Ux + 2) + 1, 0 === bx && (lx || Vx ? bx = Ix.length : Jx("comment")), gx = ["comment", Ix.slice(Ux, bx + 1), Ux, bx], Ux = bx) : (ux.lastIndex = Ux + 1, ux.test(Ix), bx = 0 === ux.lastIndex ? Ix.length - 1 : ux.lastIndex - 2, gx = ["word", Ix.slice(Ux, bx + 1), Ux, bx], kx.push(gx), Ux = bx)
                }
                return Ux++, gx
              },
              position: function() {
                return Ux
              }
            }
          }, zK
        }(),
        Hx = Fr(),
        Kx = lr(),
        rx = yr(),
        vx = kr();
      const Bx = {
        empty: !0,
        space: !0
      };
      return Br = class {
        constructor(xx) {
          this.input = xx, this.root = new rx, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let Ex, Hx, rx, vx = new Kx;
          vx.name = xx[1].slice(1), "" === vx.name && this.unnamedAtrule(vx, xx), this.init(vx, xx[2]);
          let Bx = !1,
            ox = !1,
            fx = [],
            cx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Ex = (xx = this.tokenizer.nextToken())[0], "(" === Ex || "[" === Ex ? cx.push("(" === Ex ? ")" : "]") : "{" === Ex && cx.length > 0 ? cx.push("}") : Ex === cx[cx.length - 1] && cx.pop(), 0 === cx.length) {
              if (";" === Ex) {
                vx.source.end = this.kG(xx[2]), vx.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Ex) {
                ox = !0;
                break
              }
              if ("}" === Ex) {
                if (fx.length > 0) {
                  for (rx = fx.length - 1, Hx = fx[rx]; Hx && "space" === Hx[0];) Hx = fx[--rx];
                  Hx && (vx.source.end = this.kG(Hx[3] || Hx[2]), vx.source.end.offset++)
                }
                this.end(xx);
                break
              }
              fx.push(xx)
            } else fx.push(xx);
            if (this.tokenizer.endOfFile()) {
              Bx = !0;
              break
            }
          }
          vx.raws.between = this.spacesAndCommentsFromEnd(fx), fx.length ? (vx.raws.afterName = this.spacesAndCommentsFromStart(fx), this.raw(vx, "params", fx), Bx && (xx = fx[fx.length - 1], vx.source.end = this.kG(xx[3] || xx[2]), vx.source.end.offset++, this.spaces = vx.raws.between, vx.raws.between = "")) : (vx.raws.afterName = "", vx.params = ""), ox && (vx.nodes = [], this.current = vx)
        }
        checkMissedSemicolon(xx) {
          let Ex = this.colon(xx);
          if (!1 === Ex) return;
          let Hx, Kx = 0;
          for (let rx = Ex - 1; rx >= 0 && (Hx = xx[rx], "space" === Hx[0] || (Kx += 1, 2 !== Kx)); rx--);
          throw this.input.error("Missed semicolon", "word" === Hx[0] ? Hx[3] + 1 : Hx[2])
        }
        colon(xx) {
          let Ex, Hx, Kx, rx = 0;
          for (let [vx, Bx] of xx.entries()) {
            if (Ex = Bx, Hx = Ex[0], "(" === Hx && (rx += 1), ")" === Hx && (rx -= 1), 0 === rx && ":" === Hx) {
              if (Kx) {
                if ("word" === Kx[0] && "progid" === Kx[1]) continue;
                return vx
              }
              this.doubleColon(Ex)
            }
            Kx = Ex
          }
          return !1
        }
        comment(xx) {
          let Ex = new Hx;
          this.init(Ex, xx[2]), Ex.source.end = this.kG(xx[3] || xx[2]), Ex.source.end.offset++;
          let Kx = xx[1].slice(2, -2);
          if (/^\s*$/.test(Kx)) Ex.text = "", Ex.raws.left = Kx, Ex.raws.right = "";
          else {
            let xx = Kx.match(/^(\s*)([^]*\S)(\s*)$/);
            Ex.text = xx[2], Ex.raws.left = xx[1], Ex.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Ex(this.input)
        }
        decl(Ex, Hx) {
          let Kx = new xx;
          this.init(Kx, Ex[0][2]);
          let rx, vx = Ex[Ex.length - 1];
          for (";" === vx[0] && (this.semicolon = !0, Ex.pop()), Kx.source.end = this.kG(vx[3] || vx[2] || function(xx) {
              for (let Ex = xx.length - 1; Ex >= 0; Ex--) {
                let Hx = xx[Ex],
                  Kx = Hx[3] || Hx[2];
                if (Kx) return Kx
              }
            }(Ex)), Kx.source.end.offset++;
            "word" !== Ex[0][0];) 1 === Ex.length && this.unknownWord(Ex), Kx.raws.before += Ex.shift()[1];
          for (Kx.source.start = this.kG(Ex[0][2]), Kx.prop = ""; Ex.length;) {
            let xx = Ex[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            Kx.prop += Ex.shift()[1]
          }
          for (Kx.raws.between = ""; Ex.length;) {
            if (rx = Ex.shift(), ":" === rx[0]) {
              Kx.raws.between += rx[1];
              break
            }
            "word" === rx[0] && /\w/.test(rx[1]) && this.unknownWord([rx]), Kx.raws.between += rx[1]
          }
          "_" !== Kx.prop[0] && "*" !== Kx.prop[0] || (Kx.raws.before += Kx.prop[0], Kx.prop = Kx.prop.slice(1));
          let Bx, ox = [];
          for (; Ex.length && (Bx = Ex[0][0], "space" === Bx || "comment" === Bx);) ox.push(Ex.shift());
          this.precheckMissedSemicolon(Ex);
          for (let xx = Ex.length - 1; xx >= 0; xx--) {
            if (rx = Ex[xx], "!important" === rx[1].toLowerCase()) {
              Kx.important = !0;
              let Hx = this.stringFrom(Ex, xx);
              Hx = this.spacesFromEnd(Ex) + Hx, " !important" !== Hx && (Kx.raws.important = Hx);
              break
            }
            if ("important" === rx[1].toLowerCase()) {
              let Hx = Ex.slice(0),
                rx = "";
              for (let Ex = xx; Ex > 0; Ex--) {
                let xx = Hx[Ex][0];
                if (0 === rx.trim().indexOf("!") && "space" !== xx) break;
                rx = Hx.pop()[1] + rx
              }
              0 === rx.trim().indexOf("!") && (Kx.important = !0, Kx.raws.important = rx, Ex = Hx)
            }
            if ("space" !== rx[0] && "comment" !== rx[0]) break
          }
          Ex.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (Kx.raws.between += ox.map((xx => xx[1])).join(""), ox = []), this.raw(Kx, "value", ox.concat(Ex), Hx), Kx.value.includes(":") && !Hx && this.checkMissedSemicolon(Ex)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let Ex = new vx;
          this.init(Ex, xx[2]), Ex.selector = "", Ex.raws.between = "", this.current = Ex
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.kG(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.kG(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        kG(xx) {
          let Ex = this.input.fromOffset(xx);
          return {
            column: Ex.col,
            line: Ex.line,
            offset: xx
          }
        }
        init(xx, Ex) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.kG(Ex)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let Ex = !1,
            Hx = null,
            Kx = !1,
            rx = null,
            vx = [],
            Bx = xx[1].startsWith("--"),
            ox = [],
            fx = xx;
          for (; fx;) {
            if (Hx = fx[0], ox.push(fx), "(" === Hx || "[" === Hx) rx || (rx = fx), vx.push("(" === Hx ? ")" : "]");
            else if (Bx && Kx && "{" === Hx) rx || (rx = fx), vx.push("}");
            else if (0 === vx.length) {
              if (";" === Hx) {
                if (Kx) return void this.decl(ox, Bx);
                break
              }
              if ("{" === Hx) return void this.rule(ox);
              if ("}" === Hx) {
                this.tokenizer.back(ox.pop()), Ex = !0;
                break
              }
              ":" === Hx && (Kx = !0)
            } else Hx === vx[vx.length - 1] && (vx.pop(), 0 === vx.length && (rx = null));
            fx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Ex = !0), vx.length > 0 && this.unclosedBracket(rx), Ex && Kx) {
            if (!Bx)
              for (; ox.length && (fx = ox[ox.length - 1][0], "space" === fx || "comment" === fx);) this.tokenizer.back(ox.pop());
            this.decl(ox, Bx)
          } else this.unknownWord(ox)
        }
        parse() {
          let xx;
          for (; !this.tokenizer.endOfFile();) switch (xx = this.tokenizer.nextToken(), xx[0]) {
            case "space":
              this.spaces += xx[1];
              break;
            case ";":
              this.freeSemicolon(xx);
              break;
            case "}":
              this.end(xx);
              break;
            case "comment":
              this.comment(xx);
              break;
            case "at-word":
              this.atrule(xx);
              break;
            case "{":
              this.emptyRule(xx);
              break;
            default:
              this.other(xx)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(xx, Ex, Hx, Kx) {
          let rx, vx, ox, fx, cx = Hx.length,
            Tx = "",
            px = !0;
          for (let hx = 0; hx < cx; hx += 1) rx = Hx[hx], vx = rx[0], "space" !== vx || hx !== cx - 1 || Kx ? "comment" === vx ? (fx = Hx[hx - 1] ? Hx[hx - 1][0] : "empty", ox = Hx[hx + 1] ? Hx[hx + 1][0] : "empty", Bx[fx] || Bx[ox] || "," === Tx.slice(-1) ? px = !1 : Tx += rx[1]) : Tx += rx[1] : px = !1;
          if (!px) {
            let Kx = Hx.reduce(((xx, Ex) => xx + Ex[1]), "");
            xx.raws[Ex] = {
              raw: Kx,
              value: Tx
            }
          }
          xx[Ex] = Tx
        }
        rule(xx) {
          xx.pop();
          let Ex = new vx;
          this.init(Ex, xx[0][2]), Ex.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(Ex, "selector", xx), this.current = Ex
        }
        spacesAndCommentsFromEnd(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[xx.length - 1][0], "space" === Ex || "comment" === Ex);) Hx = xx.pop()[1] + Hx;
          return Hx
        }
        spacesAndCommentsFromStart(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[0][0], "space" === Ex || "comment" === Ex);) Hx += xx.shift()[1];
          return Hx
        }
        spacesFromEnd(xx) {
          let Ex, Hx = "";
          for (; xx.length && (Ex = xx[xx.length - 1][0], "space" === Ex);) Hx = xx.pop()[1] + Hx;
          return Hx
        }
        stringFrom(xx, Ex) {
          let Hx = "";
          for (let Kx = Ex; Kx < xx.length; Kx++) Hx += xx[Kx][1];
          return xx.splice(Ex, xx.length - Ex), Hx
        }
        unclosedBlock() {
          let xx = this.current.source.start;
          throw this.input.error("Unclosed block", xx.line, xx.column)
        }
        unclosedBracket(xx) {
          throw this.input.error("Unclosed bracket", {
            offset: xx[2]
          }, {
            offset: xx[2] + 1
          })
        }
        unexpectedClose(xx) {
          throw this.input.error("Unexpected }", {
            offset: xx[2]
          }, {
            offset: xx[2] + 1
          })
        }
        unknownWord(xx) {
          throw this.input.error("Unknown word", {
            offset: xx[0][2]
          }, {
            offset: xx[0][2] + xx[0][1].length
          })
        }
        unnamedAtrule(xx, Ex) {
          throw this.input.error("At-rule without name", {
            offset: Ex[2]
          }, {
            offset: Ex[2] + Ex[1].length
          })
        }
      }
    }

    function Jr() {
      if (cr) return fr;
      cr = 1;
      let xx = Xr(),
        Ex = Mr(),
        Hx = wr();

      function Kx(xx, Kx) {
        let rx = new Hx(xx, Kx),
          vx = new Ex(rx);
        try {
          vx.parse()
        } catch (Bx) {
          throw Bx
        }
        return vx.root
      }
      return fr = Kx, Kx.default = Kx, xx.registerParse(Kx), fr
    }

    function er() {
      if (pr) return Tr;
      pr = 1;
      let {
        isClean: xx,
        my: Ex
      } = ar(), Hx = Dr(), Kx = tr(), rx = Xr(), vx = qr(), Bx = (gr(), Ir()), ox = Jr(), fx = yr();
      const cx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Tx = {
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
        px = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function hx(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function Px(xx) {
        let Ex = !1,
          Hx = cx[xx.type];
        return "decl" === xx.type ? Ex = xx.prop.toLowerCase() : "atrule" === xx.type && (Ex = xx.name.toLowerCase()), Ex && xx.append ? [Hx, Hx + "-" + Ex, 0, Hx + "Exit", Hx + "Exit-" + Ex] : Ex ? [Hx, Hx + "-" + Ex, Hx + "Exit", Hx + "Exit-" + Ex] : xx.append ? [Hx, 0, Hx + "Exit"] : [Hx, Hx + "Exit"]
      }

      function Zx(xx) {
        let Ex;
        return Ex = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : Px(xx), {
          eventIndex: 0,
          events: Ex,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jx(Ex) {
        return Ex[xx] = !1, Ex.nodes && Ex.nodes.forEach((xx => jx(xx))), Ex
      }
      let Yx = {};
      class Sx {
        constructor(xx, Hx, Kx) {
          let vx;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Hx || null === Hx || "root" !== Hx.type && "document" !== Hx.type)
            if (Hx instanceof Sx || Hx instanceof Bx) vx = jx(Hx.root), Hx.map && ("undefined" === typeof Kx.map && (Kx.map = {}), Kx.map.inline || (Kx.map.inline = !1), Kx.map.prev = Hx.map);
            else {
              let xx = ox;
              Kx.syntax && (xx = Kx.syntax.parse), Kx.parser && (xx = Kx.parser), xx.parse && (xx = xx.parse);
              try {
                vx = xx(Hx, Kx)
              } catch (fx) {
                this.processed = !0, this.error = fx
              }
              vx && !vx[Ex] && rx.rebuild(vx)
            }
          else vx = jx(Hx);
          this.result = new Bx(xx, vx, Kx), this.helpers = {
            ...Yx,
            postcss: Yx,
            result: this.result
          }, this.plugins = this.processor.plugins.map((xx => "object" === typeof xx && xx.prepare ? {
            ...xx,
            ...xx.prepare(this.result)
          } : xx))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (xx) {
          return this.async().catch(xx)
        } finally(xx) {
          return this.async().then(xx, xx)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(xx, Ex) {
          let Hx = this.result.lastPlugin;
          try {
            Ex && Ex.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? Hx.postcssVersion : (xx.plugin = Hx.postcssPlugin, xx.setMessage())
          } catch (Kx) {
            console && console.error && console.error(Kx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, Ex, Hx) => {
            this.listeners[Ex] || (this.listeners[Ex] = []), this.listeners[Ex].push([xx, Hx])
          };
          for (let Ex of this.plugins)
            if ("object" === typeof Ex)
              for (let Hx in Ex) {
                if (!Tx[Hx] && /^[A-Z]/.test(Hx)) throw new Error(`Unknown event ${Hx} in ${Ex.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!px[Hx])
                  if ("object" === typeof Ex[Hx])
                    for (let Kx in Ex[Hx]) xx(Ex, "*" === Kx ? Hx : Hx + "-" + Kx.toLowerCase(), Ex[Hx][Kx]);
                  else "function" === typeof Ex[Hx] && xx(Ex, Hx, Ex[Hx])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let Hx = this.plugins[xx],
              Kx = this.runOnRoot(Hx);
            if (hx(Kx)) try {
              await Kx
            } catch (Ex) {
              throw this.handleError(Ex)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ex = this.result.root;
            for (; !Ex[xx];) {
              Ex[xx] = !0;
              let Kx = [Zx(Ex)];
              for (; Kx.length > 0;) {
                let xx = this.visitTick(Kx);
                if (hx(xx)) try {
                  await xx
                } catch (Hx) {
                  let xx = Kx[Kx.length - 1].node;
                  throw this.handleError(Hx, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, Kx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === Ex.type) {
                    let xx = Ex.nodes.map((xx => Kx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await Kx(Ex, this.helpers)
                } catch (Hx) {
                  throw this.handleError(Hx)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(xx) {
          this.result.lastPlugin = xx;
          try {
            if ("object" === typeof xx && xx.Once) {
              if ("document" === this.result.root.type) {
                let Ex = this.result.root.nodes.map((Ex => xx.Once(Ex, this.helpers)));
                return hx(Ex[0]) ? Promise.all(Ex) : Ex
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (Ex) {
            throw this.handleError(Ex)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            Ex = Kx;
          xx.syntax && (Ex = xx.syntax.stringify), xx.stringifier && (Ex = xx.stringifier), Ex.stringify && (Ex = Ex.stringify);
          let rx = new Hx(Ex, this.result.root, this.result.opts).generate();
          return this.result.css = rx[0], this.result.map = rx[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (hx(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Ex = this.result.root;
            for (; !Ex[xx];) Ex[xx] = !0, this.walkSync(Ex);
            if (this.listeners.OnceExit)
              if ("document" === Ex.type)
                for (let xx of Ex.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, Ex)
          }
          return this.result
        }
        then(xx, Ex) {
          return this.async().then(xx, Ex)
        }
        toString() {
          return this.css
        }
        visitSync(xx, Ex) {
          for (let [Kx, rx] of xx) {
            let xx;
            this.result.lastPlugin = Kx;
            try {
              xx = rx(Ex, this.helpers)
            } catch (Hx) {
              throw this.handleError(Hx, Ex.proxyOf)
            }
            if ("root" !== Ex.type && "document" !== Ex.type && !Ex.parent) return !0;
            if (hx(xx)) throw this.getAsyncError()
          }
        }
        visitTick(Ex) {
          let Hx = Ex[Ex.length - 1],
            {
              node: Kx,
              visitors: rx
            } = Hx;
          if ("root" !== Kx.type && "document" !== Kx.type && !Kx.parent) return void Ex.pop();
          if (rx.length > 0 && Hx.visitorIndex < rx.length) {
            let [xx, Ex] = rx[Hx.visitorIndex];
            Hx.visitorIndex += 1, Hx.visitorIndex === rx.length && (Hx.visitors = [], Hx.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return Ex(Kx.toProxy(), this.helpers)
            } catch (Bx) {
              throw this.handleError(Bx, Kx)
            }
          }
          if (0 !== Hx.iterator) {
            let rx, vx = Hx.iterator;
            for (; rx = Kx.nodes[Kx.indexes[vx]];)
              if (Kx.indexes[vx] += 1, !rx[xx]) return rx[xx] = !0, void Ex.push(Zx(rx));
            Hx.iterator = 0, delete Kx.indexes[vx]
          }
          let vx = Hx.events;
          for (; Hx.eventIndex < vx.length;) {
            let Ex = vx[Hx.eventIndex];
            if (Hx.eventIndex += 1, 0 === Ex) return void(Kx.nodes && Kx.nodes.length && (Kx[xx] = !0, Hx.iterator = Kx.getIterator()));
            if (this.listeners[Ex]) return void(Hx.visitors = this.listeners[Ex])
          }
          Ex.pop()
        }
        walkSync(Ex) {
          Ex[xx] = !0;
          let Hx = Px(Ex);
          for (let Kx of Hx)
            if (0 === Kx) Ex.nodes && Ex.each((Ex => {
              Ex[xx] || this.walkSync(Ex)
            }));
            else {
              let xx = this.listeners[Kx];
              if (xx && this.visitSync(xx, Ex.toProxy())) return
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
      return Sx.registerPostcss = xx => {
        Yx = xx
      }, Tr = Sx, Sx.default = Sx, fx.registerLazyResult(Sx), vx.registerLazyResult(Sx), Tr
    }

    function mr() {
      if (jr) return Zr;
      jr = 1;
      let xx = function() {
          if (Pr) return hr;
          Pr = 1;
          let xx = Dr(),
            Ex = tr(),
            Hx = (gr(), Jr());
          const Kx = Ir();
          class rx {
            constructor(Hx, rx, vx) {
              let Bx;
              rx = rx.toString(), this.stringified = !1, this._processor = Hx, this._css = rx, this._opts = vx, this._map = void 0;
              let ox = Ex;
              this.result = new Kx(this._processor, Bx, this._opts), this.result.css = rx;
              let fx = this;
              Object.defineProperty(this.result, "root", {
                get: () => fx.root
              });
              let cx = new xx(ox, Bx, this._opts, rx);
              if (cx.isMap()) {
                let [xx, Ex] = cx.generate();
                xx && (this.result.css = xx), Ex && (this.result.map = Ex)
              } else cx.clearAnnotation(), this.result.css = cx.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (xx) {
              return this.async().catch(xx)
            } finally(xx) {
              return this.async().then(xx, xx)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(xx, Ex) {
              return this.async().then(xx, Ex)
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
              let xx, Ex = Hx;
              try {
                xx = Ex(this._css, this._opts)
              } catch (Kx) {
                this.error = Kx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return hr = rx, rx.default = rx, hr
        }(),
        Ex = er(),
        Hx = qr(),
        Kx = yr();
      class rx {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let Ex = [];
          for (let Hx of xx)
            if (!0 === Hx.postcss ? Hx = Hx() : Hx.postcss && (Hx = Hx.postcss), "object" === typeof Hx && Array.isArray(Hx.plugins)) Ex = Ex.concat(Hx.plugins);
            else if ("object" === typeof Hx && Hx.postcssPlugin) Ex.push(Hx);
          else if ("function" === typeof Hx) Ex.push(Hx);
          else {
            if ("object" !== typeof Hx || !Hx.parse && !Hx.stringify) throw new Error(Hx + " is not a PostCSS plugin")
          }
          return Ex
        }
        process(Hx) {
          let Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Kx.parser || Kx.stringifier || Kx.syntax ? new Ex(this, Hx, Kx) : new xx(this, Hx, Kx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return Zr = rx, rx.default = rx, Kx.registerProcessor(rx), Hx.registerProcessor(rx), Zr
    }
    const Lr = TK(function() {
      if (Gr) return dr;
      Gr = 1;
      let xx = dK(),
        Ex = br(),
        Hx = er(),
        Kx = Xr(),
        rx = mr(),
        vx = tr(),
        Bx = function() {
          if (Sr) return Yr;
          Sr = 1;
          let xx = br(),
            Ex = nr(),
            Hx = Fr(),
            Kx = lr(),
            rx = wr(),
            vx = yr(),
            Bx = kr();

          function ox(fx, cx) {
            if (Array.isArray(fx)) return fx.map((xx => ox(xx)));
            let {
              inputs: Tx,
              ...px
            } = fx;
            if (Tx) {
              cx = [];
              for (let xx of Tx) {
                let Hx = {
                  ...xx,
                  __proto__: rx.prototype
                };
                Hx.map && (Hx.map = {
                  ...Hx.map,
                  __proto__: Ex.prototype
                }), cx.push(Hx)
              }
            }
            if (px.nodes && (px.nodes = fx.nodes.map((xx => ox(xx, cx)))), px.source) {
              let {
                inputId: xx,
                ...Ex
              } = px.source;
              px.source = Ex, null != xx && (px.source.input = cx[xx])
            }
            if ("root" === px.type) return new vx(px);
            if ("decl" === px.type) return new xx(px);
            if ("rule" === px.type) return new Bx(px);
            if ("comment" === px.type) return new Hx(px);
            if ("atrule" === px.type) return new Kx(px);
            throw new Error("Unknown node type: " + fx.type)
          }
          return Yr = ox, ox.default = ox, Yr
        }(),
        ox = qr(),
        fx = Vr(),
        cx = Fr(),
        Tx = lr(),
        px = Ir(),
        hx = wr(),
        Px = Jr(),
        Zx = Ur(),
        jx = kr(),
        Yx = yr(),
        Sx = Ar();

      function dx() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        return 1 === Ex.length && Array.isArray(Ex[0]) && (Ex = Ex[0]), new rx(Ex)
      }
      return dx.plugin = function(xx, Ex) {
        let Hx, Kx = !1;

        function vx() {
          console && console.warn && !Kx && (Kx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(xx + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Hx = Ex(...arguments);
          return Hx.postcssPlugin = xx, Hx.postcssVersion = (new rx).version, Hx
        }
        return Object.defineProperty(vx, "postcss", {
          get: () => (Hx || (Hx = vx()), Hx)
        }), vx.process = function(xx, Ex, Hx) {
          return dx([vx(Hx)]).process(xx, Ex)
        }, vx
      }, dx.stringify = vx, dx.parse = Px, dx.fromJSON = Bx, dx.list = Zx, dx.comment = xx => new cx(xx), dx.atRule = xx => new Tx(xx), dx.decl = xx => new Ex(xx), dx.rule = xx => new jx(xx), dx.root = xx => new Yx(xx), dx.document = xx => new ox(xx), dx.CssSyntaxError = xx, dx.Declaration = Ex, dx.DKx = Kx, dx.Processor = rx, dx.Document = ox, dx.Comment = cx, dx.Warning = fx, dx.AtRule = Tx, dx.Result = px, dx.Input = hx, dx.Rule = jx, dx.Root = Yx, dx.Node = Sx, Hx.registerPostcss(dx), dr = dx, dx.default = dx, dr
    }());
    Lr.stringify, Lr.fromJSON, Lr.plugin, Lr.parse, Lr.list, Lr.document, Lr.comment, Lr.atRule, Lr.rule, Lr.decl, Lr.root, Lr.CssSyntaxError, Lr.Declaration, Lr.DKx, Lr.Processor, Lr.Document, Lr.Comment, Lr.Warning, Lr.AtRule, Lr.Result, Lr.Input, Lr.Rule, Lr.Root, Lr.Node;
    var Or = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(Or || {});

    function Wr(xx) {
      const Ex = [];
      for (const Hx in xx) {
        const Kx = xx[Hx];
        if ("string" !== typeof Kx) continue;
        const rx = sr(Hx);
        Ex.push(`${rx}: ${Kx};`)
      }
      return Ex.join(" ")
    }
    const ir = /-([a-z])/g,
      zr = /^--[a-zA-Z0-9-]+$/,
      Nr = xx => zr.test(xx) ? xx : xx.replace(ir, ((xx, Ex) => Ex ? Ex.toUpperCase() : "")),
      Cr = /\B([A-Z])/g,
      sr = xx => xx.replace(Cr, "-$1").toLowerCase();
    class xv {
      constructor() {
        BK(this, "parentElement", null), BK(this, "parentNode", null), BK(this, "ownerDocument"), BK(this, "firstChild", null), BK(this, "lastChild", null), BK(this, "previousSibling", null), BK(this, "nextSibling", null), BK(this, "ELEMENT_NODE", 1), BK(this, "TEXT_NODE", 3), BK(this, "nodeType"), BK(this, "nodeName"), BK(this, "RRNodeType")
      }
      get childNodes() {
        const xx = [];
        let Ex = this.firstChild;
        for (; Ex;) xx.push(Ex), Ex = Ex.nextSibling;
        return xx
      }
      contains(xx) {
        if (!(xx instanceof xv)) return !1;
        if (xx.ownerDocument !== this.ownerDocument) return !1;
        if (xx === this) return !0;
        for (; xx.parentNode;) {
          if (xx.parentNode === this) return !0;
          xx = xx.parentNode
        }
        return !1
      }
      appendChild(xx) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(xx, Ex) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(xx) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Ev extends xv {
      constructor() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        super(Ex), BK(this, "nodeType", 9), BK(this, "nodeName", "#document"), BK(this, "compatMode", "CSS1Compat"), BK(this, "RRNodeType", Or.Document), BK(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((xx => xx.RRNodeType === Or.Element && "HTML" === xx.tagName)) || null
      }
      get body() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === Or.Element && "BODY" === xx.tagName))) || null
      }
      get head() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === Or.Element && "HEAD" === xx.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(xx) {
        const Ex = xx.RRNodeType;
        if ((Ex === Or.Element || Ex === Or.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === Ex))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Ex===Or.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Hx = Tv(this, xx);
        return Hx.parentElement = null, Hx
      }
      insertBefore(xx, Ex) {
        const Hx = xx.RRNodeType;
        if ((Hx === Or.Element || Hx === Or.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === Hx))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Hx===Or.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Kx = pv(this, xx, Ex);
        return Kx.parentElement = null, Kx
      }
      removeChild(xx) {
        return hv(this, xx)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(xx) {
        let Ex;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === xx ? Ex = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === xx && (Ex = "-//W3C//DTD HTML 4.0 Transitional//EN"), Ex) {
          const xx = this.createDocumentType("html", Ex, "");
          this.open(), this.appendChild(xx)
        }
      }
      createDocument(xx, Ex, Hx) {
        return new Ev
      }
      createDocumentType(xx, Ex, Hx) {
        const Kx = new Hv(xx, Ex, Hx);
        return Kx.ownerDocument = this, Kx
      }
      createElement(xx) {
        const Ex = new Kv(xx);
        return Ex.ownerDocument = this, Ex
      }
      createElementNS(xx, Ex) {
        return this.createElement(Ex)
      }
      createTextNode(xx) {
        const Ex = new Bv(xx);
        return Ex.ownerDocument = this, Ex
      }
      createComment(xx) {
        const Ex = new ov(xx);
        return Ex.ownerDocument = this, Ex
      }
      createCDATASection(xx) {
        const Ex = new fv(xx);
        return Ex.ownerDocument = this, Ex
      }
      toString() {
        return "RRDocument"
      }
    }
    class Hv extends xv {
      constructor(xx, Ex, Hx) {
        super(), BK(this, "nodeType", 10), BK(this, "RRNodeType", Or.DocumentType), BK(this, "name"), BK(this, "publicId"), BK(this, "systemId"), BK(this, "textContent", null), this.name = xx, this.publicId = Ex, this.systemId = Hx, this.nodeName = xx
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class Kv extends xv {
      constructor(xx) {
        super(), BK(this, "nodeType", 1), BK(this, "RRNodeType", Or.Element), BK(this, "tagName"), BK(this, "attributes", {}), BK(this, "shadowRoot", null), BK(this, "scrollLeft"), BK(this, "scrollTop"), this.tagName = xx.toUpperCase(), this.nodeName = xx.toUpperCase()
      }
      get textContent() {
        let xx = "";
        return this.childNodes.forEach((Ex => xx += Ex.textContent)), xx
      }
      set textContent(xx) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(xx))
      }
      get classList() {
        return new cv(this.attributes.class, (xx => {
          this.attributes.class = xx
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const xx = this.attributes.style ? function(xx) {
            const Ex = {},
              Hx = /:(.+)/;
            return xx.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(xx) {
              if (xx) {
                const Kx = xx.split(Hx);
                Kx.length > 1 && (Ex[Nr(Kx[0].trim())] = Kx[1].trim())
              }
            })), Ex
          }(this.attributes.style) : {},
          Ex = /\B([A-Z])/g;
        return xx.setProperty = (Hx, Kx, rx) => {
          if (Ex.test(Hx)) return;
          const vx = Nr(Hx);
          Kx ? xx[vx] = Kx : delete xx[vx], "important" === rx && (xx[vx] += " !important"), this.attributes.style = Wr(xx)
        }, xx.removeProperty = Hx => {
          if (Ex.test(Hx)) return "";
          const Kx = Nr(Hx),
            rx = xx[Kx] || "";
          return delete xx[Kx], this.attributes.style = Wr(xx), rx
        }, xx
      }
      getAttribute(xx) {
        return void 0 === this.attributes[xx] ? null : this.attributes[xx]
      }
      setAttribute(xx, Ex) {
        this.attributes[xx] = Ex
      }
      setAttributeNS(xx, Ex, Hx) {
        this.setAttribute(Ex, Hx)
      }
      removeAttribute(xx) {
        delete this.attributes[xx]
      }
      appendChild(xx) {
        return Tv(this, xx)
      }
      insertBefore(xx, Ex) {
        return pv(this, xx, Ex)
      }
      removeChild(xx) {
        return hv(this, xx)
      }
      attachShadow(xx) {
        const Ex = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Ex, Ex
      }
      dispatchEvent(xx) {
        return !0
      }
      toString() {
        let xx = "";
        for (const Ex in this.attributes) xx += `${Ex}="${this.attributes[Ex]}" `;
        return `${this.tagName} ${xx}`
      }
    }
    class rv extends Kv {
      constructor() {
        super(...arguments), BK(this, "currentTime"), BK(this, "volume"), BK(this, "paused"), BK(this, "muted"), BK(this, "playbackRate"), BK(this, "loop")
      }
      attachShadow(xx) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class vv extends Kv {
      constructor() {
        super(...arguments), BK(this, "tagName", "DIALOG"), BK(this, "nodeName", "DIALOG")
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
    class Bv extends xv {
      constructor(xx) {
        super(), BK(this, "nodeType", 3), BK(this, "nodeName", "#text"), BK(this, "RRNodeType", Or.Text), BK(this, "data"), this.data = xx
      }
      get textContent() {
        return this.data
      }
      set textContent(xx) {
        this.data = xx
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class ov extends xv {
      constructor(xx) {
        super(), BK(this, "nodeType", 8), BK(this, "nodeName", "#comment"), BK(this, "RRNodeType", Or.Comment), BK(this, "data"), this.data = xx
      }
      get textContent() {
        return this.data
      }
      set textContent(xx) {
        this.data = xx
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class fv extends xv {
      constructor(xx) {
        super(), BK(this, "nodeName", "#cdata-section"), BK(this, "nodeType", 4), BK(this, "RRNodeType", Or.CDATA), BK(this, "data"), this.data = xx
      }
      get textContent() {
        return this.data
      }
      set textContent(xx) {
        this.data = xx
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class cv {
      constructor(xx, Ex) {
        var Hx = this;
        if (BK(this, "onChange"), BK(this, "classes", []), BK(this, "add", (function() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            for (const rx of Ex) {
              const xx = String(rx);
              Hx.classes.indexOf(xx) >= 0 || Hx.classes.push(xx)
            }
            Hx.onChange && Hx.onChange(Hx.classes.join(" "))
          })), BK(this, "remove", (function() {
            for (var xx = arguments.length, Ex = new Array(xx), Kx = 0; Kx < xx; Kx++) Ex[Kx] = arguments[Kx];
            Hx.classes = Hx.classes.filter((xx => -1 === Ex.indexOf(xx))), Hx.onChange && Hx.onChange(Hx.classes.join(" "))
          })), xx) {
          const Ex = xx.trim().split(/\s+/);
          this.classes.push(...Ex)
        }
        this.onChange = Ex
      }
    }

    function Tv(xx, Ex) {
      return Ex.parentNode && Ex.parentNode.removeChild(Ex), xx.lastChild ? (xx.lastChild.nextSibling = Ex, Ex.previousSibling = xx.lastChild) : (xx.firstChild = Ex, Ex.previousSibling = null), xx.lastChild = Ex, Ex.nextSibling = null, Ex.parentNode = xx, Ex.parentElement = xx, Ex.ownerDocument = xx.ownerDocument, Ex
    }

    function pv(xx, Ex, Hx) {
      if (!Hx) return Tv(xx, Ex);
      if (Hx.parentNode !== xx) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Ex === Hx || (Ex.parentNode && Ex.parentNode.removeChild(Ex), Ex.previousSibling = Hx.previousSibling, Hx.previousSibling = Ex, Ex.nextSibling = Hx, Ex.previousSibling ? Ex.previousSibling.nextSibling = Ex : xx.firstChild = Ex, Ex.parentElement = xx, Ex.parentNode = xx, Ex.ownerDocument = xx.ownerDocument), Ex
    }

    function hv(xx, Ex) {
      if (Ex.parentNode !== xx) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Ex.previousSibling ? Ex.previousSibling.nextSibling = Ex.nextSibling : xx.firstChild = Ex.nextSibling, Ex.nextSibling ? Ex.nextSibling.previousSibling = Ex.previousSibling : xx.lastChild = Ex.previousSibling, Ex.previousSibling = null, Ex.nextSibling = null, Ex.parentElement = null, Ex.parentNode = null, Ex
    }
    var Pv = (xx => (xx[xx.PLACEHOLDER = 0] = "PLACEHOLDER", xx[xx.ELEMENT_NODE = 1] = "ELEMENT_NODE", xx[xx.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", xx[xx.TEXT_NODE = 3] = "TEXT_NODE", xx[xx.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", xx[xx.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", xx[xx.ENTITY_NODE = 6] = "ENTITY_NODE", xx[xx.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", xx[xx.COMMENT_NODE = 8] = "COMMENT_NODE", xx[xx.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", xx[xx.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", xx[xx.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", xx))(Pv || {});
    const Zv = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      jv = {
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
    let Yv = null;

    function Sv(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ex.mirror || Ex.ownerDocument.mirror;
      xx = function(xx, Ex, Hx, Kx) {
          var rx;
          Hx.afterAppend && !Yv && (Yv = new WeakSet, setTimeout((() => {
            Yv = null
          }), 0));
          if (!uv(xx, Ex)) {
            const vx = Gv(Ex, Hx.mirror, Kx);
            null == (rx = xx.parentNode) || rx.replaceChild(vx, xx), xx = vx
          }
          switch (Ex.RRNodeType) {
            case Or.Document:
              if (!av(xx, Ex, Hx.mirror, Kx)) {
                const rx = Kx.getMeta(Ex);
                rx && (Hx.mirror.removeNodeFromMap(xx), xx.close(), xx.open(), Hx.mirror.add(xx, rx), null == Yv || Yv.add(xx))
              }
              break;
            case Or.Element: {
              const rx = xx,
                vx = Ex;
              switch (vx.tagName) {
                case "IFRAME": {
                  const rx = xx.contentDocument;
                  if (!rx) break;
                  Sv(rx, Ex.contentDocument, Hx, Kx);
                  break
                }
              }
              vx.shadowRoot && (rx.shadowRoot || rx.attachShadow({
                  mode: "open"
                }), dv(rx.shadowRoot, vx.shadowRoot, Hx, Kx)),
                function(xx, Ex, Hx) {
                  const Kx = xx.attributes,
                    rx = Ex.attributes;
                  for (const Bx in rx) {
                    const Kx = rx[Bx],
                      ox = Hx.getMeta(Ex);
                    if ((null == ox ? void 0 : ox.isSVG) && Zv[Bx]) xx.setAttributeNS(Zv[Bx], Bx, Kx);
                    else if ("CANVAS" === Ex.tagName && "rr_dataURL" === Bx) {
                      const Ex = document.createElement("img");
                      Ex.src = Kx, Ex.onload = () => {
                        const Hx = xx.getContext("2d");
                        Hx && Hx.drawImage(Ex, 0, 0, Ex.width, Ex.height)
                      }
                    } else {
                      if ("IFRAME" === Ex.tagName && "srcdoc" === Bx) continue;
                      try {
                        xx.setAttribute(Bx, Kx)
                      } catch (vx) {
                        console.warn(vx)
                      }
                    }
                  }
                  for (const {
                      name: Bx
                    }
                    of Array.from(Kx)) Bx in rx || xx.removeAttribute(Bx);
                  Ex.scrollLeft && (xx.scrollLeft = Ex.scrollLeft), Ex.scrollTop && (xx.scrollTop = Ex.scrollTop)
                }(rx, vx, Kx);
              break
            }
          }
          return xx
        }(xx, Ex, Hx, Kx), dv(xx, Ex, Hx, Kx),
        function(xx, Ex, Hx) {
          var Kx;
          switch (Ex.RRNodeType) {
            case Or.Document: {
              const xx = Ex.scrollData;
              xx && Hx.applyScroll(xx, !0);
              break
            }
            case Or.Element: {
              const Kx = xx,
                vx = Ex;
              switch (vx.scrollData && Hx.applyScroll(vx.scrollData, !0), vx.inputData && Hx.applyInput(vx.inputData), vx.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Ex = xx,
                    Hx = vx;
                  void 0 !== Hx.paused && (Hx.paused ? Ex.pause() : Ex.play()), void 0 !== Hx.muted && (Ex.muted = Hx.muted), void 0 !== Hx.volume && (Ex.volume = Hx.volume), void 0 !== Hx.currentTime && (Ex.currentTime = Hx.currentTime), void 0 !== Hx.playbackRate && (Ex.playbackRate = Hx.playbackRate), void 0 !== Hx.loop && (Ex.loop = Hx.loop);
                  break
                }
                case "CANVAS": {
                  const rx = Ex;
                  if (null !== rx.rr_dataURL) {
                    const xx = document.createElement("img");
                    xx.onload = () => {
                      const Ex = Kx.getContext("2d");
                      Ex && Ex.drawImage(xx, 0, 0, xx.width, xx.height)
                    }, xx.src = rx.rr_dataURL
                  }
                  rx.canvasMutations.forEach((Ex => Hx.applyCanvas(Ex.event, Ex.mutation, xx)));
                  break
                }
                case "STYLE": {
                  const xx = Kx.sheet;
                  xx && Ex.rules.forEach((Ex => Hx.applyStyleSheetMutation(Ex, xx)));
                  break
                }
                case "DIALOG": {
                  const xx = Kx,
                    Ex = vx,
                    Hx = xx.open,
                    Bx = xx.matches("dialog:modal"),
                    ox = Ex.open,
                    fx = Ex.isModal,
                    cx = Bx !== fx,
                    Tx = Hx !== ox;
                  if ((cx || Hx && Tx) && xx.close(), ox && (Tx || cx)) try {
                    fx ? xx.showModal() : xx.show()
                  } catch (rx) {
                    console.warn(rx)
                  }
                  break
                }
              }
              break
            }
            case Or.Text:
            case Or.Comment:
            case Or.CDATA:
              xx.textContent !== Ex.data && (xx.textContent = Ex.data)
          }(null == Yv ? void 0 : Yv.has(xx)) && (Yv.delete(xx), null == (Kx = Hx.afterAppend) || Kx.call(Hx, xx, Hx.mirror.getId(xx)))
        }(xx, Ex, Hx)
    }

    function dv(xx, Ex, Hx, Kx) {
      const rx = Array.from(xx.childNodes),
        vx = Ex.childNodes;
      if (0 === rx.length && 0 === vx.length) return;
      let Bx, ox, fx = 0,
        cx = rx.length - 1,
        Tx = 0,
        px = vx.length - 1,
        hx = rx[fx],
        Px = rx[cx],
        Zx = vx[Tx],
        jx = vx[px];
      for (; fx <= cx && Tx <= px;)
        if (void 0 === hx) hx = rx[++fx];
        else if (void 0 === Px) Px = rx[--cx];
      else if (av(hx, Zx, Hx.mirror, Kx)) hx = rx[++fx], Zx = vx[++Tx];
      else if (av(Px, jx, Hx.mirror, Kx)) Px = rx[--cx], jx = vx[--px];
      else if (av(hx, jx, Hx.mirror, Kx)) {
        try {
          xx.insertBefore(hx, Px.nextSibling)
        } catch (dx) {
          console.warn(dx)
        }
        hx = rx[++fx], jx = vx[--px]
      } else if (av(Px, Zx, Hx.mirror, Kx)) {
        try {
          xx.insertBefore(Px, hx)
        } catch (dx) {
          console.warn(dx)
        }
        Px = rx[--cx], Zx = vx[++Tx]
      } else {
        if (!Bx) {
          Bx = {};
          for (let xx = fx; xx <= cx; xx++) {
            const Ex = rx[xx];
            Ex && Hx.mirror.hasNode(Ex) && (Bx[Hx.mirror.getId(Ex)] = xx)
          }
        }
        ox = Bx[Kx.getId(Zx)];
        const Ex = rx[ox];
        if (void 0 !== ox && Ex && av(Ex, Zx, Hx.mirror, Kx)) {
          try {
            xx.insertBefore(Ex, hx)
          } catch (dx) {
            console.warn(dx)
          }
          rx[ox] = void 0
        } else {
          const Ex = Gv(Zx, Hx.mirror, Kx);
          "#document" === xx.nodeName && hx && (Ex.nodeType === Ex.DOCUMENT_TYPE_NODE && hx.nodeType === hx.DOCUMENT_TYPE_NODE || Ex.nodeType === Ex.ELEMENT_NODE && hx.nodeType === hx.ELEMENT_NODE) && (xx.removeChild(hx), Hx.mirror.removeNodeFromMap(hx), hx = rx[++fx]);
          try {
            xx.insertBefore(Ex, hx || null)
          } catch (dx) {
            console.warn(dx)
          }
        }
        Zx = vx[++Tx]
      }
      if (fx > cx) {
        const Ex = vx[px + 1];
        let rx = null;
        for (Ex && (rx = Hx.mirror.HJ(Kx.getId(Ex))); Tx <= px; ++Tx) {
          const Ex = Gv(vx[Tx], Hx.mirror, Kx);
          try {
            xx.insertBefore(Ex, rx)
          } catch (dx) {
            console.warn(dx)
          }
        }
      } else if (Tx > px)
        for (; fx <= cx; fx++) {
          const Ex = rx[fx];
          if (Ex && Ex.parentNode === xx) try {
            xx.removeChild(Ex), Hx.mirror.removeNodeFromMap(Ex)
          } catch (dx) {
            console.warn(dx)
          }
        }
      let Yx = xx.firstChild,
        Sx = Ex.firstChild;
      for (; null !== Yx && null !== Sx;) Sv(Yx, Sx, Hx, Kx), Yx = Yx.nextSibling, Sx = Sx.nextSibling
    }

    function Gv(xx, Ex, Hx) {
      const Kx = Hx.getId(xx),
        rx = Hx.getMeta(xx);
      let vx = null;
      if (Kx > -1 && (vx = Ex.HJ(Kx)), null !== vx && uv(vx, xx)) return vx;
      switch (xx.RRNodeType) {
        case Or.Document:
          vx = new Document;
          break;
        case Or.DocumentType:
          vx = document.implementation.createDocumentType(xx.name, xx.publicId, xx.systemId);
          break;
        case Or.Element: {
          let Ex = xx.tagName.toLowerCase();
          Ex = jv[Ex] || Ex, vx = rx && "isSVG" in rx && (null == rx ? void 0 : rx.isSVG) ? document.createElementNS(Zv.svg, Ex) : document.createElement(xx.tagName);
          break
        }
        case Or.Text:
          vx = document.createTextNode(xx.data);
          break;
        case Or.Comment:
          vx = document.createComment(xx.data);
          break;
        case Or.CDATA:
          vx = document.createCDATASection(xx.data)
      }
      rx && Ex.add(vx, {
        ...rx
      });
      try {
        null == Yv || Yv.add(vx)
      } catch (Bx) {}
      return vx
    }

    function uv(xx, Ex) {
      return xx.nodeType === Ex.nodeType && (xx.nodeType !== xx.ELEMENT_NODE || xx.tagName.toUpperCase() === Ex.tagName)
    }

    function av(xx, Ex, Hx, Kx) {
      const rx = Hx.getId(xx),
        vx = Kx.getId(Ex);
      return -1 !== rx && rx === vx && uv(xx, Ex)
    }
    class Rv extends Ev {
      constructor(xx) {
        super(), BK(this, "UNSERIALIZED_STARTING_ID", -2), BK(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), BK(this, "mirror", new Iv), BK(this, "scrollData", null), xx && (this.mirror = xx)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(xx, Ex, Hx) {
        return new Rv
      }
      createDocumentType(xx, Ex, Hx) {
        const Kx = new tv(xx, Ex, Hx);
        return Kx.ownerDocument = this, Kx
      }
      createElement(xx) {
        const Ex = xx.toUpperCase();
        let Hx;
        switch (Ex) {
          case "AUDIO":
          case "VIDEO":
            Hx = new bv(Ex);
            break;
          case "IFRAME":
            Hx = new Dv(Ex, this.mirror);
            break;
          case "CANVAS":
            Hx = new nv(Ex);
            break;
          case "STYLE":
            Hx = new wv(Ex);
            break;
          case "DIALOG":
            Hx = new Qv(Ex);
            break;
          default:
            Hx = new Av(Ex)
        }
        return Hx.ownerDocument = this, Hx
      }
      createComment(xx) {
        const Ex = new Xv(xx);
        return Ex.ownerDocument = this, Ex
      }
      createCDATASection(xx) {
        const Ex = new qv(xx);
        return Ex.ownerDocument = this, Ex
      }
      createTextNode(xx) {
        const Ex = new Fv(xx);
        return Ex.ownerDocument = this, Ex
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const tv = Hv;
    class Av extends Kv {
      constructor() {
        super(...arguments), BK(this, "inputData", null), BK(this, "scrollData", null)
      }
    }
    class bv extends rv {}
    class Qv extends vv {}
    class nv extends Av {
      constructor() {
        super(...arguments), BK(this, "rr_dataURL", null), BK(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class wv extends Av {
      constructor() {
        super(...arguments), BK(this, "rules", [])
      }
    }
    class Dv extends Av {
      constructor(xx, Ex) {
        super(xx), BK(this, "contentDocument", new Rv), this.contentDocument.mirror = Ex
      }
    }
    const Fv = Bv,
      Xv = ov,
      qv = fv;

    function gv(xx, Ex, Hx, Kx) {
      let rx;
      switch (xx.nodeType) {
        case Pv.DOCUMENT_NODE:
          Kx && "IFRAME" === Kx.nodeName ? rx = Kx.contentDocument : (rx = Ex, rx.compatMode = xx.compatMode);
          break;
        case Pv.DOCUMENT_TYPE_NODE: {
          const Hx = xx;
          rx = Ex.createDocumentType(Hx.name, Hx.publicId, Hx.systemId);
          break
        }
        case Pv.ELEMENT_NODE: {
          const Hx = xx,
            Kx = (vx = Hx) instanceof HTMLFormElement ? "FORM" : vx.tagName.toUpperCase();
          rx = Ex.createElement(Kx);
          const Bx = rx;
          for (const {
              name: xx,
              value: Ex
            }
            of Array.from(Hx.attributes)) Bx.attributes[xx] = Ex;
          Hx.scrollLeft && (Bx.scrollLeft = Hx.scrollLeft), Hx.scrollTop && (Bx.scrollTop = Hx.scrollTop);
          break
        }
        case Pv.TEXT_NODE:
          rx = Ex.createTextNode(xx.textContent || "");
          break;
        case Pv.CDATA_SECTION_NODE:
          rx = Ex.createCDATASection(xx.data);
          break;
        case Pv.COMMENT_NODE:
          rx = Ex.createComment(xx.textContent || "");
          break;
        case Pv.DOCUMENT_FRAGMENT_NODE:
          rx = Kx.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var vx;
      let Bx = Hx.getMeta(xx);
      return Ex instanceof Rv && (Bx || (Bx = lv(rx, Ex.unserializedId), Hx.add(xx, Bx)), Ex.mirror.add(rx, {
        ...Bx
      })), rx
    }

    function Vv(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new cK,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Rv;
      return function xx(Kx, rx) {
        const vx = gv(Kx, Hx, Ex, rx);
        if (null !== vx)
          if ("IFRAME" !== (null == rx ? void 0 : rx.nodeName) && Kx.nodeType !== Pv.DOCUMENT_FRAGMENT_NODE && (null == rx || rx.appendChild(vx), vx.parentNode = rx, vx.parentElement = rx), "IFRAME" === Kx.nodeName) {
            const Ex = Kx.contentDocument;
            Ex && xx(Ex, vx)
          } else Kx.nodeType !== Pv.DOCUMENT_NODE && Kx.nodeType !== Pv.ELEMENT_NODE && Kx.nodeType !== Pv.DOCUMENT_FRAGMENT_NODE || (Kx.nodeType === Pv.ELEMENT_NODE && Kx.shadowRoot && xx(Kx.shadowRoot, vx), Kx.childNodes.forEach((Ex => xx(Ex, vx))))
      }(xx, null), Hx
    }
    class Iv {
      constructor() {
        BK(this, "idNodeMap", new Map), BK(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Ex;
        if (!xx) return -1;
        return (null == (Ex = this.getMeta(xx)) ? void 0 : Ex.id) ?? -1
      }
      HJ(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Ex = this.getId(xx);
        this.idNodeMap.delete(Ex), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Ex) {
        const Hx = Ex.id;
        this.idNodeMap.set(Hx, xx), this.nodeMetaMap.set(xx, Ex)
      }
      replace(xx, Ex) {
        const Hx = this.HJ(xx);
        if (Hx) {
          const xx = this.nodeMetaMap.get(Hx);
          xx && this.nodeMetaMap.set(Ex, xx)
        }
        this.idNodeMap.set(xx, Ex)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function lv(xx, Ex) {
      switch (xx.RRNodeType) {
        case Or.Document:
          return {
            id: Ex, type: xx.RRNodeType, childNodes: []
          };
        case Or.DocumentType: {
          const Hx = xx;
          return {
            id: Ex,
            type: xx.RRNodeType,
            name: Hx.name,
            publicId: Hx.publicId,
            systemId: Hx.systemId
          }
        }
        case Or.Element:
          return {
            id: Ex, type: xx.RRNodeType, tagName: xx.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case Or.Text:
        case Or.Comment:
          return {
            id: Ex, type: xx.RRNodeType, textContent: xx.textContent || ""
          };
        case Or.CDATA:
          return {
            id: Ex, type: xx.RRNodeType, textContent: ""
          }
      }
    }
    const yv = {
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
      kv = {},
      Mv = {};

    function Jv(xx) {
      if (kv[xx]) return kv[xx];
      const Ex = globalThis[xx],
        Hx = Ex.prototype,
        Kx = xx in yv ? yv[xx] : void 0,
        rx = Boolean(Kx && Kx.every((xx => {
          var Ex, Kx;
          return Boolean(null == (Kx = null == (Ex = Object.getOwnPropertyDescriptor(Hx, xx)) ? void 0 : Ex.get) ? void 0 : Kx.toString().includes("[native code]"))
        }))),
        vx = xx in Uv ? Uv[xx] : void 0,
        Bx = Boolean(vx && vx.every((xx => {
          var Ex;
          return "function" === typeof Hx[xx] && (null == (Ex = Hx[xx]) ? void 0 : Ex.toString().includes("[native code]"))
        })));
      if (rx && Bx && !globalThis.Zone) return kv[xx] = Ex.prototype, Ex.prototype;
      try {
        const Kx = document.createElement("iframe");
        Kx.style.display = "none", document.body.appendChild(Kx);
        const rx = Kx.contentWindow;
        if (!rx) return Ex.prototype;
        const vx = rx[xx].prototype;
        if (!vx) return Kx.remove(), Hx;
        const Bx = navigator.userAgent;
        return Bx.includes("Safari") && !Bx.includes("Chrome") ? (Kx.classList.add("rr-block"), Kx.setAttribute("__rrwebUntaintedMutationObserver", ""), Mv[xx] = () => Kx.remove()) : Kx.remove(), kv[xx] = vx
      } catch {
        return Hx
      }
    }
    const ev = {};

    function mv(xx, Ex, Hx) {
      var Kx, rx;
      const vx = null == (Kx = ev[xx]) ? void 0 : Kx[Hx];
      if (vx) return vx.call(Ex);
      const Bx = Jv(xx),
        ox = null == (rx = Object.getOwnPropertyDescriptor(Bx, Hx)) ? void 0 : rx.get;
      return ox ? ((ev[xx] || (ev[xx] = {}))[Hx] = ox, ox.call(Ex)) : Ex[Hx]
    }
    const Lv = {};

    function Ov(xx, Ex, Hx) {
      const Kx = `${xx}.${String(Hx)}`;
      if (Lv[Kx]) return Lv[Kx].bind(Ex);
      const rx = Jv(xx)[Hx];
      return "function" !== typeof rx ? Ex[Hx] : (Lv[Kx] = rx, rx.bind(Ex))
    }

    function Wv() {
      return [Jv("MutationObserver").constructor, Mv.MutationObserver ?? (() => {})]
    }
    let iv = Date.now;

    function zv(xx, Ex, Hx) {
      try {
        if (!(Ex in xx)) return () => {};
        const Kx = xx[Ex],
          rx = Hx(Kx);
        return "function" === typeof rx && (rx.prototype = rx.prototype || {}, Object.defineProperties(rx, {
          __rrweb_original__: {
            enumerable: !1,
            value: Kx
          }
        })), xx[Ex] = rx, () => {
          xx[Ex] = Kx
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (iv = () => (new Date).getTime());
    const Nv = {
      ownerDocument: function(xx) {
        return mv("Node", xx, "ownerDocument")
      },
      childNodes: function(xx) {
        return mv("Node", xx, "childNodes")
      },
      parentNode: function(xx) {
        return mv("Node", xx, "parentNode")
      },
      parentElement: function(xx) {
        return mv("Node", xx, "parentElement")
      },
      textContent: function(xx) {
        return mv("Node", xx, "textContent")
      },
      firstChild: function(xx) {
        return mv("Node", xx, "firstChild")
      },
      lastChild: function(xx) {
        return mv("Node", xx, "lastChild")
      },
      nextSibling: function(xx) {
        return mv("Node", xx, "nextSibling")
      },
      previousSibling: function(xx) {
        return mv("Node", xx, "previousSibling")
      },
      contains: function(xx, Ex) {
        return Ov("Node", xx, "contains")(Ex)
      },
      getRootNode: function(xx) {
        return Ov("Node", xx, "getRootNode")()
      },
      host: function(xx) {
        return xx && "host" in xx ? mv("ShadowRoot", xx, "host") : null
      },
      styleSheets: function(xx) {
        return xx.styleSheets
      },
      shadowRoot: function(xx) {
        return xx && "shadowRoot" in xx ? mv("Element", xx, "shadowRoot") : null
      },
      querySelector: function(xx, Ex) {
        return mv("Element", xx, "querySelector")(Ex)
      },
      querySelectorAll: function(xx, Ex) {
        return mv("Element", xx, "querySelectorAll")(Ex)
      },
      nowTimestamp: iv,
      mutationObserverCtor: Wv,
      patch: zv
    };

    function Cv(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Kx = {
        capture: !0,
        passive: !0
      };
      return Hx.addEventListener(xx, Ex, Kx), () => Hx.removeEventListener(xx, Ex, Kx)
    }
    const sv = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let xB = {
      map: {},
      getId: () => (console.error(sv), -1),
      HJ: () => (console.error(sv), null),
      removeNodeFromMap() {
        console.error(sv)
      },
      has: () => (console.error(sv), !1),
      reset() {
        console.error(sv)
      }
    };

    function EB(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Kx = null,
        rx = 0;
      return function() {
        for (var vx = arguments.length, Bx = new Array(vx), ox = 0; ox < vx; ox++) Bx[ox] = arguments[ox];
        const fx = Date.now();
        rx || !1 !== Hx.leading || (rx = fx);
        const cx = Ex - (fx - rx),
          Tx = this;
        cx <= 0 || cx > Ex ? (Kx && (clearTimeout(Kx), Kx = null), rx = fx, xx.apply(Tx, Bx)) : Kx || !1 === Hx.trailing || (Kx = setTimeout((() => {
          rx = !1 === Hx.leading ? 0 : Date.now(), Kx = null, xx.apply(Tx, Bx)
        }), cx))
      }
    }

    function HB(xx, Ex, Hx, Kx) {
      let rx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const vx = rx.Object.getOwnPropertyDescriptor(xx, Ex);
      return rx.Object.defineProperty(xx, Ex, Kx ? Hx : {
        set(xx) {
          setTimeout((() => {
            Hx.set.call(this, xx)
          }), 0), vx && vx.set && vx.set.call(this, xx)
        }
      }), () => HB(xx, Ex, vx || {}, !0)
    }

    function KB(xx) {
      var Ex, Hx, Kx, rx;
      const vx = xx.document;
      return {
        left: vx.scrollingElement ? vx.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : vx.documentElement.scrollLeft || (null == vx ? void 0 : vx.body) && (null == (Ex = Nv.parentElement(vx.body)) ? void 0 : Ex.scrollLeft) || (null == (Hx = null == vx ? void 0 : vx.body) ? void 0 : Hx.scrollLeft) || 0,
        top: vx.scrollingElement ? vx.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == vx ? void 0 : vx.documentElement.scrollTop) || (null == vx ? void 0 : vx.body) && (null == (Kx = Nv.parentElement(vx.body)) ? void 0 : Kx.scrollTop) || (null == (rx = null == vx ? void 0 : vx.body) ? void 0 : rx.scrollTop) || 0
      }
    }

    function rB() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function vB() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function BB(xx) {
      if (!xx) return null;
      return xx.nodeType === xx.ELEMENT_NODE ? xx : Nv.parentElement(xx)
    }

    function oB(xx, Ex, Hx, Kx) {
      if (!xx) return !1;
      const rx = BB(xx);
      if (!rx) return !1;
      try {
        if ("string" === typeof Ex) {
          if (rx.classList.contains(Ex)) return !0;
          if (Kx && null !== rx.closest("." + Ex)) return !0
        } else if (KE(rx, Ex, Kx)) return !0
      } catch (vx) {}
      if (Hx) {
        if (rx.matches(Hx)) return !0;
        if (Kx && null !== rx.closest(Hx)) return !0
      }
      return !1
    }

    function fB(xx, Ex) {
      return -1 !== Ex.getId(xx)
    }

    function cB(xx, Ex, Hx) {
      return !("TITLE" !== xx.tagName || !Hx.headTitleMutations) || -2 === Ex.getId(xx)
    }

    function TB(xx, Ex) {
      if (ax(xx)) return !1;
      const Hx = Ex.getId(xx);
      if (!Ex.has(Hx)) return !0;
      const Kx = Nv.parentNode(xx);
      return (!Kx || Kx.nodeType !== xx.DOCUMENT_NODE) && (!Kx || TB(Kx, Ex))
    }

    function pB(xx) {
      return Boolean(xx.changedTouches)
    }

    function hB() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function PB(xx) {
      const Ex = {},
        Hx = (xx, Hx) => {
          const Kx = {
            value: xx,
            parent: Hx,
            children: []
          };
          return Ex[xx.node.id] = Kx, Kx
        },
        Kx = [];
      for (const rx of xx) {
        const {
          nextId: xx,
          parentId: vx
        } = rx;
        if (xx && xx in Ex) {
          const vx = Ex[xx];
          if (vx.parent) {
            const xx = vx.parent.children.indexOf(vx);
            vx.parent.children.splice(xx, 0, Hx(rx, vx.parent))
          } else {
            const xx = Kx.indexOf(vx);
            Kx.splice(xx, 0, Hx(rx, null))
          }
        } else if (vx in Ex) {
          const xx = Ex[vx];
          xx.children.push(Hx(rx, xx))
        } else Kx.push(Hx(rx, null))
      }
      return Kx
    }

    function ZB(xx, Ex) {
      Ex(xx.value);
      for (let Hx = xx.children.length - 1; Hx >= 0; Hx--) ZB(xx.children[Hx], Ex)
    }

    function jB(xx, Ex) {
      return Boolean("IFRAME" === xx.nodeName && Ex.getMeta(xx))
    }

    function YB(xx, Ex) {
      return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && Ex.getMeta(xx))
    }

    function SB(xx, Ex) {
      var Hx, Kx;
      const rx = null == (Kx = null == (Hx = xx.ownerDocument) ? void 0 : Hx.defaultView) ? void 0 : Kx.frameElement;
      if (!rx || rx === Ex) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const vx = rx.getBoundingClientRect(),
        Bx = SB(rx, Ex),
        ox = vx.height / rx.clientHeight;
      return {
        x: vx.x * Bx.relativeScale + Bx.x,
        y: vx.y * Bx.relativeScale + Bx.y,
        relativeScale: ox,
        absoluteScale: Bx.absoluteScale * ox
      }
    }

    function dB(xx) {
      return !!xx && (xx instanceof xv && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(Nv.shadowRoot(xx)))
    }

    function GB(xx, Ex) {
      const Hx = null == xx ? void 0 : xx[Ex[0]];
      return Hx ? 1 === Ex.length ? Hx : GB(Hx.cssRules, Ex.slice(1)) : null
    }

    function uB(xx) {
      const Ex = [...xx],
        Hx = Ex.pop();
      return {
        positions: Ex,
        index: Hx
      }
    }

    function aB(xx) {
      const Ex = new Set,
        Hx = [];
      for (let Kx = xx.length; Kx--;) {
        const rx = xx[Kx];
        Ex.has(rx.id) || (Hx.push(rx), Ex.add(rx.id))
      }
      return Hx
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (xB = new Proxy(xB, {
      get: (xx, Ex, Hx) => ("map" === Ex && console.error(sv), Reflect.get(xx, Ex, Hx))
    }));
    class RB {
      constructor() {
        vx(this, "id", 1), vx(this, "styleIDMap", new WeakMap), vx(this, "idStyleMap", new Map)
      }
      getId(xx) {
        return this.styleIDMap.get(xx) ?? -1
      }
      has(xx) {
        return this.styleIDMap.has(xx)
      }
      add(xx, Ex) {
        if (this.has(xx)) return this.getId(xx);
        let Hx;
        return Hx = void 0 === Ex ? this.id++ : Ex, this.styleIDMap.set(xx, Hx), this.idStyleMap.set(Hx, xx), Hx
      }
      getStyle(xx) {
        return this.idStyleMap.get(xx) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function tB(xx) {
      var Ex;
      let Hx = null;
      return "getRootNode" in xx && (null == (Ex = Nv.getRootNode(xx)) ? void 0 : Ex.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && Nv.host(Nv.getRootNode(xx)) && (Hx = Nv.host(Nv.getRootNode(xx))), Hx
    }

    function AB(xx) {
      let Ex, Hx = xx;
      for (; Ex = tB(Hx);) Hx = Ex;
      return Hx
    }

    function bB(xx) {
      const Ex = Nv.ownerDocument(xx);
      if (!Ex) return !1;
      const Hx = AB(xx);
      return Nv.contains(Ex, Hx)
    }

    function QB(xx) {
      const Ex = Nv.ownerDocument(xx);
      return !!Ex && (Nv.contains(Ex, xx) || bB(xx))
    }
    Symbol.toStringTag;
    var nB = (xx => (xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx[xx.Asset = 7] = "Asset", xx))(nB || {}),
      wB = (xx => (xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx))(wB || {}),
      DB = (xx => (xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx))(DB || {}),
      FB = (xx => (xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx))(FB || {}),
      XB = (xx => (xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx))(XB || {}),
      qB = (xx => (xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx))(qB || {}),
      gB = (xx => (xx.Start = "start", xx.Pause = "pause", xx.Resume = "resume", xx.Resize = "resize", xx.Finish = "finish", xx.FullsnapshotRebuilded = "fullsnapshot-rebuilded", xx.LoadStylesheetStart = "load-stylesheet-start", xx.LoadStylesheetEnd = "load-stylesheet-end", xx.SkipStart = "skip-start", xx.SkipEnd = "skip-end", xx.MouseInteraction = "mouse-interaction", xx.EventCast = "event-cast", xx.CustomEvent = "custom-event", xx.Flush = "flush", xx.StateChange = "state-change", xx.PlayBack = "play-back", xx.Destroy = "destroy", xx))(gB || {}),
      VB = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(VB || {});
    const IB = (xx, Ex) => `${xx}@${Ex}`;
    class lB {
      constructor() {
        vx(this, "frozen", !1), vx(this, "locked", !1), vx(this, "texts", []), vx(this, "attributes", []), vx(this, "attributeMap", new WeakMap), vx(this, "removes", []), vx(this, "mapRemoves", []), vx(this, "movedMap", {}), vx(this, "addedSet", new Set), vx(this, "movedSet", new Set), vx(this, "droppedSet", new Set), vx(this, "removesSubTreeCache", new Set), vx(this, "mutationCb"), vx(this, "blockClass"), vx(this, "blockSelector"), vx(this, "maskTextClass"), vx(this, "maskTextSelector"), vx(this, "inlineStylesheet"), vx(this, "maskInputOptions"), vx(this, "maskTextFn"), vx(this, "maskInputFn"), vx(this, "keepIframeSrcFn"), vx(this, "recordCanvas"), vx(this, "inlineImages"), vx(this, "slimDOMOptions"), vx(this, "dataURLOptions"), vx(this, "doc"), vx(this, "mirror"), vx(this, "iframeManager"), vx(this, "stylesheetManager"), vx(this, "shadowDomManager"), vx(this, "canvasManager"), vx(this, "processedNodeManager"), vx(this, "unattachedDoc"), vx(this, "processMutations", (xx => {
          xx.forEach(this.processMutation), this.emit()
        })), vx(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const xx = [],
            Ex = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const px of this.movedSet) {
            const xx = Nv.parentNode(px);
            this.removesSubTreeCache.has(xx) && !this.movedSet.has(xx) || this.addedSet.add(px)
          }
          let Hx = null,
            Kx = null,
            rx = -1,
            vx = null,
            Bx = !1;
          const ox = new Set,
            fx = this.addedSet.values();
          let cx = fx.next();
          for (; this.addedSet.size;) {
            if (null !== Hx && this.addedSet.has(Nv.previousSibling(Hx))) vx = Hx, Hx = Nv.previousSibling(Hx);
            else {
              for (this.addedSet.has(cx.value) || (cx = fx.next()), Hx = cx.value; Kx = Nv.parentNode(Hx), this.addedSet.has(Kx);) Hx = Kx;
              if (ox.has(Kx)) Kx = null;
              else if (Kx) {
                if (QB(Kx) ? (Bx = UB(this.droppedSet, Kx) || this.removesSubTreeCache.has(Kx), Bx && UB(this.movedSet, Hx) && (Bx = !1)) : Bx = !0, this.addedSet.has(Nv.lastChild(Kx))) Hx = Nv.lastChild(Kx), vx = null;
                else
                  for (; vx = Nv.nextSibling(Hx), this.addedSet.has(vx);) Hx = vx;
                if (rx = ax(Kx) ? this.mirror.getId(tB(Hx)) : this.mirror.getId(Kx), -1 === rx && Kx.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const xx = Nv.host(Kx);
                  rx = this.mirror.getId(xx)
                }
              }
            }
            if (this.addedSet.delete(Hx), !Kx || -1 === rx) {
              ox.add(Hx);
              continue
            }
            if (Bx) {
              this.droppedSet.add(Hx);
              continue
            }
            let Tx = !1;
            if (Hx.nodeType === Node.TEXT_NODE) {
              const xx = Kx.tagName;
              if ("TEXTAREA" === xx) continue;
              "STYLE" === xx && Ex.has(rx) && (Tx = !0)
            }
            let px = vx ? this.mirror.getId(vx) : null;
            for (; - 2 === px;) vx = vx && Nv.nextSibling(vx), px = vx && this.mirror.getId(vx);
            if (-1 === px) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", vx), Hx = null;
              continue
            }
            const hx = fE(Hx, {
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
              onSerialize: xx => {
                jB(xx, this.mirror) && this.iframeManager.addIframe(xx), YB(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), dB(Hx) && this.shadowDomManager.addShadowRoot(Nv.shadowRoot(Hx), this.doc)
              },
              onIframeLoad: (xx, Ex) => {
                this.iframeManager.attachIframe(xx, Ex), this.shadowDomManager.observeAttachShadow(xx)
              },
              onStylesheetLoad: (xx, Ex) => {
                this.stylesheetManager.attachLinkElement(xx, Ex)
              },
              cssCaptured: Tx
            });
            hx && (xx.push({
              parentId: rx,
              nextId: px,
              node: hx
            }), Ex.add(hx.id))
          }
          const Tx = {
            texts: this.texts.map((xx => {
              const Ex = xx.node,
                Hx = Nv.parentNode(Ex);
              return Hx && "TEXTAREA" === Hx.tagName && this.genTextAreaValueMutation(Hx), {
                id: this.mirror.getId(Ex),
                value: xx.value
              }
            })).filter((xx => !Ex.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            attributes: this.attributes.map((xx => {
              const {
                attributes: Ex
              } = xx;
              if ("string" === typeof Ex.style) {
                const Hx = JSON.stringify(xx.styleDiff),
                  Kx = JSON.stringify(xx._unchangedStyles);
                Hx.length < Ex.style.length && (Hx + Kx).split("var(").length === Ex.style.split("var(").length && (Ex.style = xx.styleDiff)
              }
              return {
                id: this.mirror.getId(xx.node),
                attributes: Ex
              }
            })).filter((xx => !Ex.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            removes: this.removes,
            adds: xx
          };
          (Tx.texts.length || Tx.attributes.length || Tx.removes.length || Tx.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Tx))
        })), vx(this, "genTextAreaValueMutation", (xx => {
          let Ex = this.attributeMap.get(xx);
          Ex || (Ex = {
            node: xx,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Ex), this.attributeMap.set(xx, Ex));
          const Hx = Array.from(Nv.childNodes(xx), (xx => Nv.textContent(xx) || "")).join("");
          Ex.attributes.value = nx({
            element: xx,
            maskInputOptions: this.maskInputOptions,
            tagName: xx.tagName,
            type: Fx(xx),
            value: Hx,
            maskInputFn: this.maskInputFn
          })
        })), vx(this, "processMutation", (xx => {
          if (!cB(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
            case "characterData": {
              const Ex = Nv.textContent(xx.target);
              oB(xx.target, this.blockClass, this.blockSelector, !1) || Ex === xx.oldValue || this.texts.push({
                value: rE(xx.target, this.maskTextClass, this.maskTextSelector, !0) && Ex ? this.maskTextFn ? this.maskTextFn(Ex, BB(xx.target)) : Ex.replace(/[\S]/g, "*") : Ex,
                node: xx.target
              });
              break
            }
            case "attributes": {
              const Hx = xx.target,
                Kx = wx(Hx.tagName);
              let rx = xx.attributeName,
                vx = xx.target.getAttribute(rx);
              if ("value" === rx) {
                const xx = Fx(Hx);
                vx = nx({
                  element: Hx,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Hx.tagName,
                  type: xx,
                  value: vx,
                  maskInputFn: this.maskInputFn
                })
              }
              if (oB(xx.target, this.blockClass, this.blockSelector, !1) || vx === xx.oldValue) return;
              let Bx = this.attributeMap.get(xx.target);
              if ("iframe" === Kx && "src" === rx && !this.keepIframeSrcFn(vx)) {
                if (Hx.contentDocument) return;
                rx = "rr_src"
              }
              if (Bx || (Bx = {
                  node: xx.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Bx), this.attributeMap.set(xx.target, Bx)), "type" === rx && "input" === Kx && "password" === (xx.oldValue || "").toLowerCase() && Hx.setAttribute("data-rr-is-password", "true"), !HE(Kx, rx))
                if (Bx.attributes[rx] = EE(this.doc, Kx, wx(rx), vx), "style" === rx) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Ex) {
                    this.unattachedDoc = this.doc
                  }
                  const Kx = this.unattachedDoc.createElement("span");
                  xx.oldValue && Kx.setAttribute("style", xx.oldValue);
                  for (const xx of Array.from(Hx.style)) {
                    const Ex = Hx.style.getPropertyValue(xx),
                      rx = Hx.style.getPropertyPriority(xx);
                    Ex !== Kx.style.getPropertyValue(xx) || rx !== Kx.style.getPropertyPriority(xx) ? Bx.styleDiff[xx] = "" === rx ? Ex : [Ex, rx] : Bx._unchangedStyles[xx] = [Ex, rx]
                  }
                  for (const xx of Array.from(Kx.style)) "" === Hx.style.getPropertyValue(xx) && (Bx.styleDiff[xx] = !1)
                } else "open" === rx && "DIALOG" === Hx.tagName && (Hx.matches("dialog:modal") ? Bx.attributes.rr_open_mode = "modal" : Bx.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (oB(xx.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
              xx.addedNodes.forEach((Ex => this.genAdds(Ex, xx.target))), xx.removedNodes.forEach((Ex => {
                const Hx = this.mirror.getId(Ex),
                  Kx = ax(xx.target) ? this.mirror.getId(Nv.host(xx.target)) : this.mirror.getId(xx.target);
                oB(xx.target, this.blockClass, this.blockSelector, !1) || cB(Ex, this.mirror, this.slimDOMOptions) || !fB(Ex, this.mirror) || (this.addedSet.has(Ex) ? (yB(this.addedSet, Ex), this.droppedSet.add(Ex)) : this.addedSet.has(xx.target) && -1 === Hx || TB(xx.target, this.mirror) || (this.movedSet.has(Ex) && this.movedMap[IB(Hx, Kx)] ? yB(this.movedSet, Ex) : (this.removes.push({
                  parentId: Kx,
                  id: Hx,
                  isShadow: !(!ax(xx.target) || !Rx(xx.target)) || void 0
                }), function(xx, Ex) {
                  const Hx = [xx];
                  for (; Hx.length;) {
                    const xx = Hx.pop();
                    Ex.has(xx) || (Ex.add(xx), Nv.childNodes(xx).forEach((xx => Hx.push(xx))))
                  }
                }(Ex, this.removesSubTreeCache))), this.mapRemoves.push(Ex))
              }))
          }
        })), vx(this, "genAdds", ((xx, Ex) => {
          if (!this.processedNodeManager.inOtherBuffer(xx, this) && !this.addedSet.has(xx) && !this.movedSet.has(xx)) {
            if (this.mirror.hasNode(xx)) {
              if (cB(xx, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(xx);
              let Hx = null;
              Ex && this.mirror.hasNode(Ex) && (Hx = this.mirror.getId(Ex)), Hx && -1 !== Hx && (this.movedMap[IB(this.mirror.getId(xx), Hx)] = !0)
            } else this.addedSet.add(xx), this.droppedSet.delete(xx);
            oB(xx, this.blockClass, this.blockSelector, !1) || (Nv.childNodes(xx).forEach((xx => this.genAdds(xx))), dB(xx) && Nv.childNodes(Nv.shadowRoot(xx)).forEach((Ex => {
              this.processedNodeManager.add(Ex, this), this.genAdds(Ex, xx)
            })))
          }
        }))
      }
      init(xx) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Ex => {
          this[Ex] = xx[Ex]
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

    function yB(xx, Ex) {
      xx.delete(Ex), Nv.childNodes(Ex).forEach((Ex => yB(xx, Ex)))
    }

    function UB(xx, Ex) {
      return 0 !== xx.size && kB(xx, Ex)
    }

    function kB(xx, Ex) {
      if (xx.has(Ex)) return !0;
      const Hx = Nv.parentNode(Ex);
      return !!Hx && kB(xx, Hx)
    }
    let MB;
    const JB = xx => {
        if (!MB) return xx;
        return function() {
          try {
            return xx(...arguments)
          } catch (Ex) {
            if (MB && !0 === MB(Ex)) return;
            throw Ex
          }
        }
      },
      eB = [];

    function mB(xx) {
      try {
        if ("composedPath" in xx) {
          const Ex = xx.composedPath();
          if (Ex.length) return Ex[0]
        } else if ("path" in xx && xx.path.length) return xx.path[0]
      } catch {}
      return xx && xx.target
    }

    function LB(xx, Ex) {
      const Hx = new lB;
      eB.push(Hx), Hx.init(xx);
      const [Kx, rx] = Wv(), vx = new Kx(JB(Hx.processMutations.bind(Hx)));
      return vx.observe(Ex, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [vx, rx]
    }

    function OB(xx) {
      let {
        mouseInteractionCb: Ex,
        doc: Hx,
        mirror: Kx,
        blockClass: rx,
        blockSelector: vx,
        sampling: Bx
      } = xx;
      if (!1 === Bx.mouseInteraction) return () => {};
      const ox = !0 === Bx.mouseInteraction || void 0 === Bx.mouseInteraction ? {} : Bx.mouseInteraction,
        fx = [];
      let cx = null;
      return Object.keys(DB).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== ox[xx])).forEach((xx => {
        let Bx = wx(xx);
        const ox = (xx => Hx => {
          const Bx = mB(Hx);
          if (oB(Bx, rx, vx, !0)) return;
          let ox = null,
            fx = xx;
          if ("pointerType" in Hx) {
            switch (Hx.pointerType) {
              case "mouse":
                ox = FB.Mouse;
                break;
              case "touch":
                ox = FB.Touch;
                break;
              case "pen":
                ox = FB.Pen
            }
            ox === FB.Touch ? DB[xx] === DB.MouseDown ? fx = "TouchStart" : DB[xx] === DB.MouseUp && (fx = "TouchEnd") : FB.Pen
          } else pB(Hx) && (ox = FB.Touch);
          null !== ox ? (cx = ox, (fx.startsWith("Touch") && ox === FB.Touch || fx.startsWith("Mouse") && ox === FB.Mouse) && (ox = null)) : DB[xx] === DB.Click && (ox = cx, cx = null);
          const Tx = pB(Hx) ? Hx.changedTouches[0] : Hx;
          if (!Tx) return;
          const px = Kx.getId(Bx),
            {
              clientX: hx,
              clientY: Px
            } = Tx;
          JB(Ex)({
            type: DB[fx],
            id: px,
            x: hx,
            y: Px,
            ...null !== ox && {
              pointerType: ox
            }
          })
        })(xx);
        if (window.PointerEvent) switch (DB[xx]) {
          case DB.MouseDown:
          case DB.MouseUp:
            Bx = Bx.replace("mouse", "pointer");
            break;
          case DB.TouchStart:
          case DB.TouchEnd:
            return
        }
        fx.push(Cv(Bx, ox, Hx))
      })), JB((() => {
        fx.forEach((xx => xx()))
      }))
    }

    function WB(xx) {
      let {
        scrollCb: Ex,
        doc: Hx,
        mirror: Kx,
        blockClass: rx,
        blockSelector: vx,
        sampling: Bx
      } = xx;
      const ox = JB(EB(JB((xx => {
        const Bx = mB(xx);
        if (!Bx || oB(Bx, rx, vx, !0)) return;
        const ox = Kx.getId(Bx);
        if (Bx === Hx && Hx.defaultView) {
          const xx = KB(Hx.defaultView);
          Ex({
            id: ox,
            x: xx.left,
            y: xx.top
          })
        } else Ex({
          id: ox,
          x: Bx.scrollLeft,
          y: Bx.scrollTop
        })
      })), Bx.scroll || 100));
      return Cv("scroll", ox, Hx)
    }
    const iB = ["INPUT", "TEXTAREA", "SELECT"],
      zB = new WeakMap;

    function NB(xx) {
      return function xx(Ex, Hx) {
        if (Eo("CSSGroupingRule") && Ex.parentRule instanceof CSSGroupingRule || Eo("CSSMediaRule") && Ex.parentRule instanceof CSSMediaRule || Eo("CSSSupportsRule") && Ex.parentRule instanceof CSSSupportsRule || Eo("CSSConditionRule") && Ex.parentRule instanceof CSSConditionRule) {
          const Kx = Array.from(Ex.parentRule.cssRules).indexOf(Ex);
          return Hx.unshift(Kx), xx(Ex.parentRule, Hx)
        }
        if (Ex.parentStyleSheet) {
          const xx = Array.from(Ex.parentStyleSheet.cssRules).indexOf(Ex);
          Hx.unshift(xx)
        }
        return Hx
      }(xx, [])
    }

    function CB(xx, Ex, Hx) {
      let Kx, rx;
      return xx ? (xx.ownerNode ? Kx = Ex.getId(xx.ownerNode) : rx = Hx.getId(xx), {
        styleId: rx,
        id: Kx
      }) : {}
    }

    function sB(xx, Ex) {
      let {
        mirror: Hx,
        stylesheetManager: Kx
      } = xx;
      var rx, vx, Bx;
      let ox = null;
      ox = "#document" === Ex.nodeName ? Hx.getId(Ex) : Hx.getId(Nv.host(Ex));
      const fx = "#document" === Ex.nodeName ? null == (rx = Ex.defaultView) ? void 0 : rx.Document : null == (Bx = null == (vx = Ex.ownerDocument) ? void 0 : vx.defaultView) ? void 0 : Bx.ShadowRoot,
        cx = (null == fx ? void 0 : fx.prototype) ? Object.getOwnPropertyDescriptor(null == fx ? void 0 : fx.prototype, "adoptedStyleSheets") : void 0;
      return null !== ox && -1 !== ox && fx && cx ? (Object.defineProperty(Ex, "adoptedStyleSheets", {
        configurable: cx.configurable,
        enumerable: cx.enumerable,
        get() {
          var xx;
          return null == (xx = cx.get) ? void 0 : xx.call(this)
        },
        set(xx) {
          var Ex;
          const Hx = null == (Ex = cx.set) ? void 0 : Ex.call(this, xx);
          if (null !== ox && -1 !== ox) try {
            Kx.adoptStyleSheets(xx, ox)
          } catch (rx) {}
          return Hx
        }
      }), JB((() => {
        Object.defineProperty(Ex, "adoptedStyleSheets", {
          configurable: cx.configurable,
          enumerable: cx.enumerable,
          get: cx.get,
          set: cx.set
        })
      }))) : () => {}
    }

    function xo(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Hx = xx.doc.defaultView;
      if (!Hx) return () => {};
      let Kx;
      ! function(xx, Ex) {
        const {
          mutationCb: Hx,
          mousemoveCb: Kx,
          mouseInteractionCb: rx,
          scrollCb: vx,
          viewportResizeCb: Bx,
          inputCb: ox,
          mediaInteractionCb: fx,
          styleSheetRuleCb: cx,
          styleDeclarationCb: Tx,
          canvasMutationCb: px,
          fontCb: hx,
          selectionCb: Px,
          customElementCb: Zx
        } = xx;
        xx.mutationCb = function() {
          Ex.mutation && Ex.mutation(...arguments), Hx(...arguments)
        }, xx.mousemoveCb = function() {
          Ex.mousemove && Ex.mousemove(...arguments), Kx(...arguments)
        }, xx.mouseInteractionCb = function() {
          Ex.mouseInteraction && Ex.mouseInteraction(...arguments), rx(...arguments)
        }, xx.scrollCb = function() {
          Ex.scroll && Ex.scroll(...arguments), vx(...arguments)
        }, xx.viewportResizeCb = function() {
          Ex.viewportResize && Ex.viewportResize(...arguments), Bx(...arguments)
        }, xx.inputCb = function() {
          Ex.input && Ex.input(...arguments), ox(...arguments)
        }, xx.mediaInteractionCb = function() {
          Ex.mediaInteaction && Ex.mediaInteaction(...arguments), fx(...arguments)
        }, xx.styleSheetRuleCb = function() {
          Ex.styleSheetRule && Ex.styleSheetRule(...arguments), cx(...arguments)
        }, xx.styleDeclarationCb = function() {
          Ex.styleDeclaration && Ex.styleDeclaration(...arguments), Tx(...arguments)
        }, xx.canvasMutationCb = function() {
          Ex.canvasMutation && Ex.canvasMutation(...arguments), px(...arguments)
        }, xx.fontCb = function() {
          Ex.font && Ex.font(...arguments), hx(...arguments)
        }, xx.selectionCb = function() {
          Ex.selection && Ex.selection(...arguments), Px(...arguments)
        }, xx.customElementCb = function() {
          Ex.customElement && Ex.customElement(...arguments), Zx(...arguments)
        }
      }(xx, Ex);
      let rx = () => {};
      xx.recordDOM && ([Kx, rx] = LB(xx, xx.doc));
      const vx = function(xx) {
          let {
            mousemoveCb: Ex,
            sampling: Hx,
            doc: Kx,
            mirror: rx
          } = xx;
          if (!1 === Hx.mousemove) return () => {};
          const vx = "number" === typeof Hx.mousemove ? Hx.mousemove : 50,
            Bx = "number" === typeof Hx.mousemoveCallback ? Hx.mousemoveCallback : 500;
          let ox, fx = [];
          const cx = EB(JB((xx => {
              const Hx = Date.now() - ox;
              Ex(fx.map((xx => (xx.timeOffset -= Hx, xx))), xx), fx = [], ox = null
            })), Bx),
            Tx = JB(EB(JB((xx => {
              const Ex = mB(xx),
                {
                  clientX: Hx,
                  clientY: Kx
                } = pB(xx) ? xx.changedTouches[0] : xx;
              ox || (ox = iv()), fx.push({
                x: Hx,
                y: Kx,
                id: rx.getId(Ex),
                timeOffset: iv() - ox
              }), cx("undefined" !== typeof DragEvent && xx instanceof DragEvent ? wB.Drag : xx instanceof MouseEvent ? wB.MouseMove : wB.TouchMove)
            })), vx, {
              trailing: !1
            })),
            px = [Cv("mousemove", Tx, Kx), Cv("touchmove", Tx, Kx), Cv("drag", Tx, Kx)];
          return JB((() => {
            px.forEach((xx => xx()))
          }))
        }(xx),
        Bx = OB(xx),
        ox = WB(xx),
        fx = function(xx, Ex) {
          let {
            viewportResizeCb: Hx
          } = xx, {
            win: Kx
          } = Ex, rx = -1, vx = -1;
          return Cv("resize", JB(EB(JB((() => {
            const xx = rB(),
              Ex = vB();
            rx === xx && vx === Ex || (Hx({
              width: Number(Ex),
              height: Number(xx)
            }), rx = xx, vx = Ex)
          })), 200)), Kx)
        }(xx, {
          win: Hx
        }),
        cx = function(xx) {
          let {
            inputCb: Ex,
            doc: Hx,
            mirror: Kx,
            blockClass: rx,
            blockSelector: vx,
            ignoreClass: Bx,
            ignoreSelector: ox,
            maskInputOptions: fx,
            maskInputFn: cx,
            sampling: Tx,
            userTriggeredOnInput: px
          } = xx;

          function hx(xx) {
            let Ex = mB(xx);
            const Kx = xx.isTrusted,
              Tx = Ex && Ex.tagName;
            if (Ex && "OPTION" === Tx && (Ex = Nv.parentElement(Ex)), !Ex || !Tx || iB.indexOf(Tx) < 0 || oB(Ex, rx, vx, !0)) return;
            if (Ex.classList.contains(Bx) || ox && Ex.matches(ox)) return;
            let hx = Ex.value,
              Zx = !1;
            const jx = Fx(Ex) || "";
            "radio" === jx || "checkbox" === jx ? Zx = Ex.checked : (fx[Tx.toLowerCase()] || fx[jx]) && (hx = nx({
              element: Ex,
              maskInputOptions: fx,
              tagName: Tx,
              type: jx,
              value: hx,
              maskInputFn: cx
            })), Px(Ex, px ? {
              text: hx,
              isChecked: Zx,
              userTriggered: Kx
            } : {
              text: hx,
              isChecked: Zx
            });
            const Yx = Ex.name;
            "radio" === jx && Yx && Zx && Hx.querySelectorAll(`input[type="radio"][name="${Yx}"]`).forEach((xx => {
              if (xx !== Ex) {
                const Ex = xx.value;
                Px(xx, px ? {
                  text: Ex,
                  isChecked: !Zx,
                  userTriggered: !1
                } : {
                  text: Ex,
                  isChecked: !Zx
                })
              }
            }))
          }

          function Px(xx, Hx) {
            const rx = zB.get(xx);
            if (!rx || rx.text !== Hx.text || rx.isChecked !== Hx.isChecked) {
              zB.set(xx, Hx);
              const rx = Kx.getId(xx);
              JB(Ex)({
                ...Hx,
                id: rx
              })
            }
          }
          const Zx = ("last" === Tx.input ? ["change"] : ["input", "change"]).map((xx => Cv(xx, JB(hx), Hx))),
            jx = Hx.defaultView;
          if (!jx) return () => {
            Zx.forEach((xx => xx()))
          };
          const Yx = jx.Object.getOwnPropertyDescriptor(jx.HTMLInputElement.prototype, "value"),
            Sx = [
              [jx.HTMLInputElement.prototype, "value"],
              [jx.HTMLInputElement.prototype, "checked"],
              [jx.HTMLSelectElement.prototype, "value"],
              [jx.HTMLTextAreaElement.prototype, "value"],
              [jx.HTMLSelectElement.prototype, "selectedIndex"],
              [jx.HTMLOptionElement.prototype, "selected"]
            ];
          return Yx && Yx.set && Zx.push(...Sx.map((xx => HB(xx[0], xx[1], {
            set() {
              JB(hx)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, jx)))), JB((() => {
            Zx.forEach((xx => xx()))
          }))
        }(xx),
        Tx = function(xx) {
          let {
            mediaInteractionCb: Ex,
            blockClass: Hx,
            blockSelector: Kx,
            mirror: rx,
            sampling: vx,
            doc: Bx
          } = xx;
          const ox = JB((xx => EB(JB((vx => {
              const Bx = mB(vx);
              if (!Bx || oB(Bx, Hx, Kx, !0)) return;
              const {
                currentTime: ox,
                volume: fx,
                muted: cx,
                playbackRate: Tx,
                loop: px
              } = Bx;
              Ex({
                type: xx,
                id: rx.getId(Bx),
                currentTime: ox,
                volume: fx,
                muted: cx,
                playbackRate: Tx,
                loop: px
              })
            })), vx.media || 500))),
            fx = [Cv("play", ox(qB.Play), Bx), Cv("pause", ox(qB.Pause), Bx), Cv("seeked", ox(qB.Seeked), Bx), Cv("volumechange", ox(qB.VolumeChange), Bx), Cv("ratechange", ox(qB.RateChange), Bx)];
          return JB((() => {
            fx.forEach((xx => xx()))
          }))
        }(xx);
      let px = () => {},
        hx = () => {},
        Px = () => {},
        Zx = () => {};
      xx.recordDOM && (px = function(xx, Ex) {
        let {
          styleSheetRuleCb: Hx,
          mirror: Kx,
          stylesheetManager: rx
        } = xx, {
          win: vx
        } = Ex;
        if (!vx.CSSStyleSheet || !vx.CSSStyleSheet.prototype) return () => {};
        const Bx = vx.CSSStyleSheet.prototype.insertRule;
        vx.CSSStyleSheet.prototype.insertRule = new Proxy(Bx, {
          apply: JB(((xx, Ex, vx) => {
            const [Bx, ox] = vx, {
              id: fx,
              styleId: cx
            } = CB(Ex, Kx, rx.styleMirror);
            return (fx && -1 !== fx || cx && -1 !== cx) && Hx({
              id: fx,
              styleId: cx,
              adds: [{
                rule: Bx,
                index: ox
              }]
            }), xx.apply(Ex, vx)
          }))
        }), vx.CSSStyleSheet.prototype.addRule = function(xx, Ex) {
          let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Kx = `${xx} { ${Ex} }`;
          return vx.CSSStyleSheet.prototype.insertRule.apply(this, [Kx, Hx])
        };
        const ox = vx.CSSStyleSheet.prototype.deleteRule;
        let fx, cx;
        vx.CSSStyleSheet.prototype.deleteRule = new Proxy(ox, {
          apply: JB(((xx, Ex, vx) => {
            const [Bx] = vx, {
              id: ox,
              styleId: fx
            } = CB(Ex, Kx, rx.styleMirror);
            return (ox && -1 !== ox || fx && -1 !== fx) && Hx({
              id: ox,
              styleId: fx,
              removes: [{
                index: Bx
              }]
            }), xx.apply(Ex, vx)
          }))
        }), vx.CSSStyleSheet.prototype.removeRule = function(xx) {
          return vx.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
        }, vx.CSSStyleSheet.prototype.replace && (fx = vx.CSSStyleSheet.prototype.replace, vx.CSSStyleSheet.prototype.replace = new Proxy(fx, {
          apply: JB(((xx, Ex, vx) => {
            const [Bx] = vx, {
              id: ox,
              styleId: fx
            } = CB(Ex, Kx, rx.styleMirror);
            return (ox && -1 !== ox || fx && -1 !== fx) && Hx({
              id: ox,
              styleId: fx,
              replace: Bx
            }), xx.apply(Ex, vx)
          }))
        })), vx.CSSStyleSheet.prototype.replaceSync && (cx = vx.CSSStyleSheet.prototype.replaceSync, vx.CSSStyleSheet.prototype.replaceSync = new Proxy(cx, {
          apply: JB(((xx, Ex, vx) => {
            const [Bx] = vx, {
              id: ox,
              styleId: fx
            } = CB(Ex, Kx, rx.styleMirror);
            return (ox && -1 !== ox || fx && -1 !== fx) && Hx({
              id: ox,
              styleId: fx,
              replaceSync: Bx
            }), xx.apply(Ex, vx)
          }))
        }));
        const Tx = {};
        Ho("CSSGroupingRule") ? Tx.CSSGroupingRule = vx.CSSGroupingRule : (Ho("CSSMediaRule") && (Tx.CSSMediaRule = vx.CSSMediaRule), Ho("CSSConditionRule") && (Tx.CSSConditionRule = vx.CSSConditionRule), Ho("CSSSupportsRule") && (Tx.CSSSupportsRule = vx.CSSSupportsRule));
        const px = {};
        return Object.entries(Tx).forEach((xx => {
          let [Ex, vx] = xx;
          px[Ex] = {
            insertRule: vx.prototype.insertRule,
            deleteRule: vx.prototype.deleteRule
          }, vx.prototype.insertRule = new Proxy(px[Ex].insertRule, {
            apply: JB(((xx, Ex, vx) => {
              const [Bx, ox] = vx, {
                id: fx,
                styleId: cx
              } = CB(Ex.parentStyleSheet, Kx, rx.styleMirror);
              return (fx && -1 !== fx || cx && -1 !== cx) && Hx({
                id: fx,
                styleId: cx,
                adds: [{
                  rule: Bx,
                  index: [...NB(Ex), ox || 0]
                }]
              }), xx.apply(Ex, vx)
            }))
          }), vx.prototype.deleteRule = new Proxy(px[Ex].deleteRule, {
            apply: JB(((xx, Ex, vx) => {
              const [Bx] = vx, {
                id: ox,
                styleId: fx
              } = CB(Ex.parentStyleSheet, Kx, rx.styleMirror);
              return (ox && -1 !== ox || fx && -1 !== fx) && Hx({
                id: ox,
                styleId: fx,
                removes: [{
                  index: [...NB(Ex), Bx]
                }]
              }), xx.apply(Ex, vx)
            }))
          })
        })), JB((() => {
          vx.CSSStyleSheet.prototype.insertRule = Bx, vx.CSSStyleSheet.prototype.deleteRule = ox, fx && (vx.CSSStyleSheet.prototype.replace = fx), cx && (vx.CSSStyleSheet.prototype.replaceSync = cx), Object.entries(Tx).forEach((xx => {
            let [Ex, Hx] = xx;
            Hx.prototype.insertRule = px[Ex].insertRule, Hx.prototype.deleteRule = px[Ex].deleteRule
          }))
        }))
      }(xx, {
        win: Hx
      }), hx = sB(xx, xx.doc), Px = function(xx, Ex) {
        let {
          styleDeclarationCb: Hx,
          mirror: Kx,
          ignoreCSSAttributes: rx,
          stylesheetManager: vx
        } = xx, {
          win: Bx
        } = Ex;
        const ox = Bx.CSSStyleDeclaration.prototype.setProperty;
        Bx.CSSStyleDeclaration.prototype.setProperty = new Proxy(ox, {
          apply: JB(((xx, Ex, Bx) => {
            var fx;
            const [cx, Tx, px] = Bx;
            if (rx.has(cx)) return ox.apply(Ex, [cx, Tx, px]);
            const {
              id: hx,
              styleId: Px
            } = CB(null == (fx = Ex.parentRule) ? void 0 : fx.parentStyleSheet, Kx, vx.styleMirror);
            return (hx && -1 !== hx || Px && -1 !== Px) && Hx({
              id: hx,
              styleId: Px,
              set: {
                property: cx,
                value: Tx,
                priority: px
              },
              index: NB(Ex.parentRule)
            }), xx.apply(Ex, Bx)
          }))
        });
        const fx = Bx.CSSStyleDeclaration.prototype.removeProperty;
        return Bx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(fx, {
          apply: JB(((xx, Ex, Bx) => {
            var ox;
            const [cx] = Bx;
            if (rx.has(cx)) return fx.apply(Ex, [cx]);
            const {
              id: Tx,
              styleId: px
            } = CB(null == (ox = Ex.parentRule) ? void 0 : ox.parentStyleSheet, Kx, vx.styleMirror);
            return (Tx && -1 !== Tx || px && -1 !== px) && Hx({
              id: Tx,
              styleId: px,
              remove: {
                property: cx
              },
              index: NB(Ex.parentRule)
            }), xx.apply(Ex, Bx)
          }))
        }), JB((() => {
          Bx.CSSStyleDeclaration.prototype.setProperty = ox, Bx.CSSStyleDeclaration.prototype.removeProperty = fx
        }))
      }(xx, {
        win: Hx
      }), xx.collectFonts && (Zx = function(xx) {
        let {
          fontCb: Ex,
          doc: Hx
        } = xx;
        const Kx = Hx.defaultView;
        if (!Kx) return () => {};
        const rx = [],
          vx = new WeakMap,
          Bx = Kx.FontFace;
        Kx.FontFace = function(xx, Ex, Hx) {
          const Kx = new Bx(xx, Ex, Hx);
          return vx.set(Kx, {
            family: xx,
            buffer: "string" !== typeof Ex,
            descriptors: Hx,
            fontSource: "string" === typeof Ex ? Ex : JSON.stringify(Array.from(new Uint8Array(Ex)))
          }), Kx
        };
        const ox = zv(Hx.fonts, "add", (function(xx) {
          return function(Hx) {
            return setTimeout(JB((() => {
              const xx = vx.get(Hx);
              xx && (Ex(xx), vx.delete(Hx))
            })), 0), xx.apply(this, [Hx])
          }
        }));
        return rx.push((() => {
          Kx.FontFace = Bx
        })), rx.push(ox), JB((() => {
          rx.forEach((xx => xx()))
        }))
      }(xx)));
      const jx = function(xx) {
          const {
            doc: Ex,
            mirror: Hx,
            blockClass: Kx,
            blockSelector: rx,
            selectionCb: vx
          } = xx;
          let Bx = !0;
          const ox = JB((() => {
            const xx = Ex.getSelection();
            if (!xx || Bx && (null == xx ? void 0 : xx.isCollapsed)) return;
            Bx = xx.isCollapsed || !1;
            const ox = [],
              fx = xx.rangeCount || 0;
            for (let Ex = 0; Ex < fx; Ex++) {
              const vx = xx.getRangeAt(Ex),
                {
                  startContainer: Bx,
                  startOffset: fx,
                  endContainer: cx,
                  endOffset: Tx
                } = vx;
              oB(Bx, Kx, rx, !0) || oB(cx, Kx, rx, !0) || ox.push({
                start: Hx.getId(Bx),
                startOffset: fx,
                end: Hx.getId(cx),
                endOffset: Tx
              })
            }
            vx({
              Ph: ox
            })
          }));
          return ox(), Cv("selectionchange", ox)
        }(xx),
        Yx = function(xx) {
          let {
            doc: Ex,
            customElementCb: Hx
          } = xx;
          const Kx = Ex.defaultView;
          return Kx && Kx.customElements ? zv(Kx.customElements, "define", (function(xx) {
            return function(Ex, Kx, rx) {
              try {
                Hx({
                  define: {
                    name: Ex
                  }
                })
              } catch (vx) {
                console.warn(`Custom element callback failed for ${Ex}`)
              }
              return xx.apply(this, [Ex, Kx, rx])
            }
          })) : () => {}
        }(xx),
        Sx = [];
      for (const dx of xx.plugins) Sx.push(dx.observer(dx.callback, Hx, dx.options));
      return JB((() => {
        eB.forEach((xx => xx.reset())), null == Kx || Kx.disconnect(), rx(), vx(), Bx(), ox(), fx(), cx(), Tx(), px(), hx(), Px(), Zx(), jx(), Yx(), Sx.forEach((xx => xx()))
      }))
    }

    function Eo(xx) {
      return "undefined" !== typeof window[xx]
    }

    function Ho(xx) {
      return Boolean("undefined" !== typeof window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
    }
    class Ko {
      constructor(xx) {
        vx(this, "iframeIdToRemoteIdMap", new WeakMap), vx(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = xx
      }
      getId(xx, Ex, Hx, Kx) {
        const rx = Hx || this.getIdToRemoteIdMap(xx),
          vx = Kx || this.getRemoteIdToIdMap(xx);
        let Bx = rx.get(Ex);
        return Bx || (Bx = this.generateIdFn(), rx.set(Ex, Bx), vx.set(Bx, Ex)), Bx
      }
      getIds(xx, Ex) {
        const Hx = this.getIdToRemoteIdMap(xx),
          Kx = this.getRemoteIdToIdMap(xx);
        return Ex.map((Ex => this.getId(xx, Ex, Hx, Kx)))
      }
      getRemoteId(xx, Ex, Hx) {
        const Kx = Hx || this.getRemoteIdToIdMap(xx);
        if ("number" !== typeof Ex) return Ex;
        const rx = Kx.get(Ex);
        return rx || -1
      }
      getRemoteIds(xx, Ex) {
        const Hx = this.getRemoteIdToIdMap(xx);
        return Ex.map((Ex => this.getRemoteId(xx, Ex, Hx)))
      }
      reset(xx) {
        if (!xx) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(xx), this.iframeRemoteIdToIdMap.delete(xx)
      }
      getIdToRemoteIdMap(xx) {
        let Ex = this.iframeIdToRemoteIdMap.get(xx);
        return Ex || (Ex = new Map, this.iframeIdToRemoteIdMap.set(xx, Ex)), Ex
      }
      getRemoteIdToIdMap(xx) {
        let Ex = this.iframeRemoteIdToIdMap.get(xx);
        return Ex || (Ex = new Map, this.iframeRemoteIdToIdMap.set(xx, Ex)), Ex
      }
    }
    class ro {
      constructor(xx) {
        vx(this, "iframes", new WeakMap), vx(this, "crossOriginIframeMap", new WeakMap), vx(this, "crossOriginIframeMirror", new Ko(Lx)), vx(this, "crossOriginIframeStyleMirror"), vx(this, "crossOriginIframeRootIdMap", new WeakMap), vx(this, "mirror"), vx(this, "mutationCb"), vx(this, "wrappedEmit"), vx(this, "loadListener"), vx(this, "stylesheetManager"), vx(this, "recordCrossOriginIframes"), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Ko(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(xx) {
        this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
      }
      addLoadListener(xx) {
        this.loadListener = xx
      }
      attachIframe(xx, Ex) {
        var Hx, Kx;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(xx),
            nextId: null,
            node: Ex
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Hx = xx.contentWindow) || Hx.addEventListener("message", this.handleMessage.bind(this))), null == (Kx = this.loadListener) || Kx.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
      }
      handleMessage(xx) {
        const Ex = xx;
        if ("rrweb" !== Ex.data.type || Ex.origin !== Ex.data.origin) return;
        if (!xx.source) return;
        const Hx = this.crossOriginIframeMap.get(xx.source);
        if (!Hx) return;
        const Kx = this.transformCrossOriginEvent(Hx, Ex.data.event);
        Kx && this.wrappedEmit(Kx, Ex.data.isCheckout)
      }
      transformCrossOriginEvent(xx, Ex) {
        var Hx;
        switch (Ex.type) {
          case nB.FullSnapshot: {
            this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(Ex.data.node, xx);
            const Hx = Ex.data.node.id;
            return this.crossOriginIframeRootIdMap.set(xx, Hx), this.patchRootIdOnNode(Ex.data.node, Hx), {
              timestamp: Ex.timestamp,
              type: nB.IncrementalSnapshot,
              data: {
                source: wB.Mutation,
                adds: [{
                  parentId: this.mirror.getId(xx),
                  nextId: null,
                  node: Ex.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case nB.Meta:
          case nB.Load:
          case nB.DomContentLoaded:
            return !1;
          case nB.Plugin:
            return Ex;
          case nB.Custom:
            return this.replaceIds(Ex.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), Ex;
          case nB.IncrementalSnapshot:
            switch (Ex.data.source) {
              case wB.Mutation:
                return Ex.data.adds.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Ex.node, xx);
                  const Hx = this.crossOriginIframeRootIdMap.get(xx);
                  Hx && this.patchRootIdOnNode(Ex.node, Hx)
                })), Ex.data.removes.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["parentId", "id"])
                })), Ex.data.attributes.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["id"])
                })), Ex.data.texts.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["id"])
                })), Ex;
              case wB.Drag:
              case wB.TouchMove:
              case wB.MouseMove:
                return Ex.data.positions.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["id"])
                })), Ex;
              case wB.ViewportResize:
                return !1;
              case wB.MediaInteraction:
              case wB.MouseInteraction:
              case wB.Scroll:
              case wB.CanvasMutation:
              case wB.Input:
                return this.replaceIds(Ex.data, xx, ["id"]), Ex;
              case wB.StyleSheetRule:
              case wB.StyleDeclaration:
                return this.replaceIds(Ex.data, xx, ["id"]), this.replaceStyleIds(Ex.data, xx, ["styleId"]), Ex;
              case wB.Font:
                return Ex;
              case wB.Selection:
                return Ex.data.Ph.forEach((Ex => {
                  this.replaceIds(Ex, xx, ["start", "end"])
                })), Ex;
              case wB.AdoptedStyleSheet:
                return this.replaceIds(Ex.data, xx, ["id"]), this.replaceStyleIds(Ex.data, xx, ["styleIds"]), null == (Hx = Ex.data.styles) || Hx.forEach((Ex => {
                  this.replaceStyleIds(Ex, xx, ["styleId"])
                })), Ex
            }
        }
        return !1
      }
      replace(xx, Ex, Hx, Kx) {
        for (const rx of Kx)(Array.isArray(Ex[rx]) || "number" === typeof Ex[rx]) && (Array.isArray(Ex[rx]) ? Ex[rx] = xx.getIds(Hx, Ex[rx]) : Ex[rx] = xx.getId(Hx, Ex[rx]));
        return Ex
      }
      replaceIds(xx, Ex, Hx) {
        return this.replace(this.crossOriginIframeMirror, xx, Ex, Hx)
      }
      replaceStyleIds(xx, Ex, Hx) {
        return this.replace(this.crossOriginIframeStyleMirror, xx, Ex, Hx)
      }
      replaceIdOnNode(xx, Ex) {
        this.replaceIds(xx, Ex, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.replaceIdOnNode(xx, Ex)
        }))
      }
      patchRootIdOnNode(xx, Ex) {
        xx.type === VB.Document || xx.rootId || (xx.rootId = Ex), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.patchRootIdOnNode(xx, Ex)
        }))
      }
    }
    class vo {
      constructor(xx) {
        vx(this, "shadowDoms", new WeakSet), vx(this, "mutationCb"), vx(this, "scrollCb"), vx(this, "bypassOptions"), vx(this, "mirror"), vx(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(xx, Ex) {
        if (!Rx(xx)) return;
        if (this.shadowDoms.has(xx)) return;
        this.shadowDoms.add(xx);
        const [Hx] = LB({
          ...this.bypassOptions,
          doc: Ex,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, xx);
        this.restoreHandlers.push((() => Hx.disconnect())), this.restoreHandlers.push(WB({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: xx,
          mirror: this.mirror
        })), setTimeout((() => {
          xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(Nv.host(xx))), this.restoreHandlers.push(sB({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, xx))
        }), 0)
      }
      observeAttachShadow(xx) {
        xx.contentWindow && xx.contentDocument && this.patchAttachShadow(xx.contentWindow.Element, xx.contentDocument)
      }
      patchAttachShadow(xx, Ex) {
        const Hx = this;
        this.restoreHandlers.push(zv(xx.prototype, "attachShadow", (function(xx) {
          return function(Kx) {
            const rx = xx.call(this, Kx),
              vx = Nv.shadowRoot(this);
            return vx && QB(this) && Hx.addShadowRoot(vx, Ex), rx
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((xx => {
          try {
            xx()
          } catch (Ex) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Bo = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", oo = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), fo = 0; fo < 64; fo++) oo[Bo.charCodeAt(fo)] = fo;
    const co = new Map;
    const To = (xx, Ex, Hx) => {
      if (!xx || !Po(xx, Ex) && "object" !== typeof xx) return;
      const Kx = function(xx, Ex) {
        let Hx = co.get(xx);
        return Hx || (Hx = new Map, co.set(xx, Hx)), Hx.has(Ex) || Hx.set(Ex, []), Hx.get(Ex)
      }(Hx, xx.constructor.name);
      let rx = Kx.indexOf(xx);
      return -1 === rx && (rx = Kx.length, Kx.push(xx)), rx
    };

    function po(xx, Ex, Hx) {
      if (xx instanceof Array) return xx.map((xx => po(xx, Ex, Hx)));
      if (null === xx) return xx;
      if (xx instanceof Float32Array || xx instanceof Float64Array || xx instanceof Int32Array || xx instanceof Uint32Array || xx instanceof Uint8Array || xx instanceof Uint16Array || xx instanceof Int16Array || xx instanceof Int8Array || xx instanceof Uint8ClampedArray) {
        return {
          rr_type: xx.constructor.name,
          args: [Object.values(xx)]
        }
      }
      if (xx instanceof ArrayBuffer) {
        return {
          rr_type: xx.constructor.name,
          base64: function(xx) {
            var Ex, Hx = new Uint8Array(xx),
              Kx = Hx.length,
              rx = "";
            for (Ex = 0; Ex < Kx; Ex += 3) rx += Bo[Hx[Ex] >> 2], rx += Bo[(3 & Hx[Ex]) << 4 | Hx[Ex + 1] >> 4], rx += Bo[(15 & Hx[Ex + 1]) << 2 | Hx[Ex + 2] >> 6], rx += Bo[63 & Hx[Ex + 2]];
            return Kx % 3 === 2 ? rx = rx.substring(0, rx.length - 1) + "=" : Kx % 3 === 1 && (rx = rx.substring(0, rx.length - 2) + "=="), rx
          }(xx)
        }
      }
      if (xx instanceof DataView) {
        return {
          rr_type: xx.constructor.name,
          args: [po(xx.buffer, Ex, Hx), xx.byteOffset, xx.byteLength]
        }
      }
      if (xx instanceof HTMLImageElement) {
        const Ex = xx.constructor.name,
          {
            src: Hx
          } = xx;
        return {
          rr_type: Ex,
          src: Hx
        }
      }
      if (xx instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: xx.toDataURL()
        }
      }
      if (xx instanceof ImageData) {
        return {
          rr_type: xx.constructor.name,
          args: [po(xx.data, Ex, Hx), xx.width, xx.height]
        }
      }
      if (Po(xx, Ex) || "object" === typeof xx) {
        return {
          rr_type: xx.constructor.name,
          index: To(xx, Ex, Hx)
        }
      }
      return xx
    }
    const ho = (xx, Ex, Hx) => xx.map((xx => po(xx, Ex, Hx))),
      Po = (xx, Ex) => {
        const Hx = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" === typeof Ex[xx]));
        return Boolean(Hx.find((Hx => xx instanceof Ex[Hx])))
      };

    function Zo(xx, Ex, Hx, Kx) {
      const rx = [];
      try {
        const vx = zv(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
          return function(rx) {
            for (var vx = arguments.length, Bx = new Array(vx > 1 ? vx - 1 : 0), ox = 1; ox < vx; ox++) Bx[ox - 1] = arguments[ox];
            if (!oB(this, Ex, Hx, !0)) {
              const xx = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(rx);
              if ("__context" in this || (this.__context = xx), Kx && ["webgl", "webgl2"].includes(xx))
                if (Bx[0] && "object" === typeof Bx[0]) {
                  const xx = Bx[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else Bx.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return xx.apply(this, [rx, ...Bx])
          }
        }));
        rx.push(vx)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        rx.forEach((xx => xx()))
      }
    }

    function jo(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = [],
        ox = Object.getOwnPropertyNames(xx);
      for (const fx of ox)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(fx)) try {
          if ("function" !== typeof xx[fx]) continue;
          const ox = zv(xx, fx, (function(xx) {
            return function() {
              for (var Bx = arguments.length, ox = new Array(Bx), cx = 0; cx < Bx; cx++) ox[cx] = arguments[cx];
              const Tx = xx.apply(this, ox);
              if (To(Tx, vx, this), "tagName" in this.canvas && !oB(this.canvas, Kx, rx, !0)) {
                const xx = ho(ox, vx, this),
                  Kx = {
                    type: Ex,
                    property: fx,
                    args: xx
                  };
                Hx(this.canvas, Kx)
              }
              return Tx
            }
          }));
          Bx.push(ox)
        } catch {
          const Kx = HB(xx, fx, {
            set(xx) {
              Hx(this.canvas, {
                type: Ex,
                property: fx,
                args: [xx],
                setter: !0
              })
            }
          });
          Bx.push(Kx)
        }
      return Bx
    }
    const Yo = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      So = "undefined" !== typeof self && self.Blob && new Blob([Yo], {
        type: "text/javascript;charset=utf-8"
      });

    function Go(xx) {
      let Ex;
      try {
        if (Ex = So && (self.URL || self.webkitURL).createObjectURL(So), !Ex) throw "";
        const Hx = new Worker(Ex, {
          name: null == xx ? void 0 : xx.name
        });
        return Hx.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Ex)
        })), Hx
      } catch (Hx) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(Yo), {
          name: null == xx ? void 0 : xx.name
        })
      } finally {
        Ex && (self.URL || self.webkitURL).revokeObjectURL(Ex)
      }
    }
    class uo {
      constructor(xx) {
        vx(this, "pendingCanvasMutations", new Map), vx(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), vx(this, "mirror"), vx(this, "mutationCb"), vx(this, "resetObservers"), vx(this, "frozen", !1), vx(this, "locked", !1), vx(this, "processMutation", ((xx, Ex) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(Ex)
        }));
        const {
          sampling: Ex = "all",
          win: Hx,
          blockClass: Kx,
          blockSelector: rx,
          recordCanvas: Bx,
          dataURLOptions: ox
        } = xx;
        this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, Bx && "all" === Ex && this.initCanvasMutationObserver(Hx, Kx, rx), Bx && "number" === typeof Ex && this.initCanvasFPSObserver(Ex, Hx, Kx, rx, {
          dataURLOptions: ox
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
      initCanvasFPSObserver(xx, Ex, Hx, Kx, rx) {
        const vx = Zo(Ex, Hx, Kx, !0),
          Bx = new Map,
          ox = new Go;
        ox.onmessage = xx => {
          const {
            id: Ex
          } = xx.data;
          if (Bx.set(Ex, !1), !("base64" in xx.data)) return;
          const {
            base64: Hx,
            type: Kx,
            width: rx,
            height: vx
          } = xx.data;
          this.mutationCb({
            id: Ex,
            type: XB["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, rx, vx]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Hx
                  }],
                  type: Kx
                }]
              }, 0, 0]
            }]
          })
        };
        const fx = 1e3 / xx;
        let cx, Tx = 0;
        const px = xx => {
          Tx && xx - Tx < fx || (Tx = xx, (() => {
            const xx = [];
            return Ex.document.querySelectorAll("canvas").forEach((Ex => {
              oB(Ex, Hx, Kx, !0) || xx.push(Ex)
            })), xx
          })().forEach((async xx => {
            var Ex;
            const Hx = this.mirror.getId(xx);
            if (Bx.get(Hx)) return;
            if (0 === xx.width || 0 === xx.height) return;
            if (Bx.set(Hx, !0), ["webgl", "webgl2"].includes(xx.__context)) {
              const Hx = xx.getContext(xx.__context);
              !1 === (null == (Ex = null == Hx ? void 0 : Hx.getContextAttributes()) ? void 0 : Ex.preserveDrawingBuffer) && Hx.clear(Hx.COLOR_BUFFER_BIT)
            }
            const Kx = await createImageBitmap(xx);
            ox.postMessage({
              id: Hx,
              bitmap: Kx,
              width: xx.width,
              height: xx.height,
              dataURLOptions: rx.dataURLOptions
            }, [Kx])
          }))), cx = requestAnimationFrame(px)
        };
        cx = requestAnimationFrame(px), this.resetObservers = () => {
          vx(), cancelAnimationFrame(cx)
        }
      }
      initCanvasMutationObserver(xx, Ex, Hx) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Kx = Zo(xx, Ex, Hx, !1),
          rx = function(xx, Ex, Hx, Kx) {
            const rx = [],
              vx = Object.getOwnPropertyNames(Ex.CanvasRenderingContext2D.prototype);
            for (const Bx of vx) try {
              if ("function" !== typeof Ex.CanvasRenderingContext2D.prototype[Bx]) continue;
              const vx = zv(Ex.CanvasRenderingContext2D.prototype, Bx, (function(rx) {
                return function() {
                  for (var vx = arguments.length, ox = new Array(vx), fx = 0; fx < vx; fx++) ox[fx] = arguments[fx];
                  return oB(this.canvas, Hx, Kx, !0) || setTimeout((() => {
                    const Hx = ho(ox, Ex, this);
                    xx(this.canvas, {
                      type: XB["2D"],
                      property: Bx,
                      args: Hx
                    })
                  }), 0), rx.apply(this, ox)
                }
              }));
              rx.push(vx)
            } catch {
              const Hx = HB(Ex.CanvasRenderingContext2D.prototype, Bx, {
                set(Ex) {
                  xx(this.canvas, {
                    type: XB["2D"],
                    property: Bx,
                    args: [Ex],
                    setter: !0
                  })
                }
              });
              rx.push(Hx)
            }
            return () => {
              rx.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, Ex, Hx),
          vx = function(xx, Ex, Hx, Kx) {
            const rx = [];
            return "undefined" !== typeof Ex.WebGLRenderingContext && rx.push(...jo(Ex.WebGLRenderingContext.prototype, XB.WebGL, xx, Hx, Kx, Ex)), "undefined" !== typeof Ex.WebGL2RenderingContext && rx.push(...jo(Ex.WebGL2RenderingContext.prototype, XB.WebGL2, xx, Hx, Kx, Ex)), () => {
              rx.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, Ex, Hx);
        this.resetObservers = () => {
          Kx(), rx(), vx()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const xx = Ex => {
          this.rafStamps.latestId = Ex, requestAnimationFrame(xx)
        };
        requestAnimationFrame(xx)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((xx, Ex) => {
          const Hx = this.mirror.getId(Ex);
          this.flushPendingCanvasMutationFor(Ex, Hx)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(xx, Ex) {
        if (this.frozen || this.locked) return;
        const Hx = this.pendingCanvasMutations.get(xx);
        if (!Hx || -1 === Ex) return;
        const Kx = Hx.map((xx => {
            const {
              type: Ex,
              ...Hx
            } = xx;
            return Hx
          })),
          {
            type: rx
          } = Hx[0];
        this.mutationCb({
          id: Ex,
          type: rx,
          commands: Kx
        }), this.pendingCanvasMutations.delete(xx)
      }
    }
    class ao {
      constructor(xx) {
        vx(this, "trackedLinkElements", new WeakSet), vx(this, "mutationCb"), vx(this, "adoptedStyleSheetCb"), vx(this, "styleMirror", new RB), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb
      }
      attachLinkElement(xx, Ex) {
        "_cssText" in Ex.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Ex.id,
            attributes: Ex.attributes
          }]
        }), this.trackLinkElement(xx)
      }
      trackLinkElement(xx) {
        this.trackedLinkElements.has(xx) || (this.trackedLinkElements.add(xx), this.trackStylesheetInLinkElement(xx))
      }
      adoptStyleSheets(xx, Ex) {
        if (0 === xx.length) return;
        const Hx = {
            id: Ex,
            styleIds: []
          },
          Kx = [];
        for (const rx of xx) {
          let xx;
          this.styleMirror.has(rx) ? xx = this.styleMirror.getId(rx) : (xx = this.styleMirror.add(rx), Kx.push({
            styleId: xx,
            rules: Array.from(rx.rules || CSSRule, ((xx, Ex) => ({
              rule: Ax(xx, rx.href),
              index: Ex
            })))
          })), Hx.styleIds.push(xx)
        }
        Kx.length > 0 && (Hx.styles = Kx), this.adoptedStyleSheetCb(Hx)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(xx) {}
    }
    class Ro {
      constructor() {
        vx(this, "nodeMap", new WeakMap), vx(this, "active", !1)
      }
      inOtherBuffer(xx, Ex) {
        const Hx = this.nodeMap.get(xx);
        return Hx && Array.from(Hx).some((xx => xx !== Ex))
      }
      add(xx, Ex) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(Ex))
      }
      destroy() {}
    }
    let to, Ao, bo, Qo = !1;
    try {
      if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
        const xx = document.createElement("iframe");
        document.body.appendChild(xx), Array.from = (null == (Kx = xx.contentWindow) ? void 0 : Kx.Array.from) || Array.from, document.body.removeChild(xx)
      }
    } catch (Zf) {
      console.debug("Unable to override Array.from", Zf)
    }
    const no = Qx();

    function wo() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Ex,
        checkoutEveryNms: Hx,
        checkoutEveryNth: Kx,
        blockClass: rx = "rr-block",
        blockSelector: vx = null,
        ignoreClass: Bx = "rr-ignore",
        ignoreSelector: ox = null,
        maskTextClass: fx = "rr-mask",
        maskTextSelector: cx = null,
        inlineStylesheet: Tx = !0,
        maskAllInputs: px,
        maskInputOptions: hx,
        slimDOMOptions: Px,
        maskInputFn: Zx,
        maskTextFn: jx,
        hooks: Yx,
        packFn: Sx,
        sampling: dx = {},
        dataURLOptions: Gx = {},
        mousemoveWait: ux,
        recordDOM: ax = !0,
        recordCanvas: Rx = !1,
        recordCrossOriginIframes: tx = !1,
        recordAfter: Ax = ("DOMContentLoaded" === xx.recordAfter ? xx.recordAfter : "load"),
        userTriggeredOnInput: Qx = !1,
        collectFonts: nx = !1,
        inlineImages: wx = !1,
        plugins: Dx,
        keepIframeSrcFn: Fx = () => !1,
        ignoreCSSAttributes: Xx = new Set([]),
        errorHandler: qx
      } = xx;
      MB = qx;
      const gx = !tx || window.parent === window;
      let Vx = !1;
      if (!gx) try {
        window.parent.document && (Vx = !1)
      } catch (ix) {
        Vx = !0
      }
      if (gx && !Ex) throw new Error("emit function is required");
      if (!gx && !Vx) return () => {};
      void 0 !== ux && void 0 === dx.mousemove && (dx.mousemove = ux), no.reset();
      const Ix = !0 === px ? {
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
        } : void 0 !== hx ? hx : {
          password: !0
        },
        lx = oE(Px);
      let yx;
      hB();
      let Ux = 0;
      const kx = xx => {
        for (const Ex of Dx || []) Ex.eventProcessor && (xx = Ex.eventProcessor(xx));
        return Sx && !Vx && (xx = Sx(xx)), xx
      };
      to = (xx, rx) => {
        var vx;
        const Bx = xx;
        if (Bx.timestamp = iv(), !(null == (vx = eB[0]) ? void 0 : vx.isFrozen()) || Bx.type === nB.FullSnapshot || Bx.type === nB.IncrementalSnapshot && Bx.data.source === wB.Mutation || eB.forEach((xx => xx.unfreeze())), gx) null == Ex || Ex(kx(Bx), rx);
        else if (Vx) {
          const xx = {
            type: "rrweb",
            event: kx(Bx),
            origin: window.location.origin,
            isCheckout: rx
          };
          window.parent.postMessage(xx, "*")
        }
        if (Bx.type === nB.FullSnapshot) yx = Bx, Ux = 0;
        else if (Bx.type === nB.IncrementalSnapshot) {
          if (Bx.data.source === wB.Mutation && Bx.data.isAttachIframe) return;
          Ux++;
          const xx = Kx && Ux >= Kx,
            Ex = Hx && Bx.timestamp - yx.timestamp > Hx;
          (xx || Ex) && Ao(!0)
        }
      };
      const Mx = xx => {
          to({
            type: nB.IncrementalSnapshot,
            data: {
              source: wB.Mutation,
              ...xx
            }
          })
        },
        Jx = xx => to({
          type: nB.IncrementalSnapshot,
          data: {
            source: wB.Scroll,
            ...xx
          }
        }),
        ex = xx => to({
          type: nB.IncrementalSnapshot,
          data: {
            source: wB.CanvasMutation,
            ...xx
          }
        }),
        mx = new ao({
          mutationCb: Mx,
          adoptedStyleSheetCb: xx => to({
            type: nB.IncrementalSnapshot,
            data: {
              source: wB.AdoptedStyleSheet,
              ...xx
            }
          })
        }),
        Lx = new ro({
          mirror: no,
          mutationCb: Mx,
          stylesheetManager: mx,
          recordCrossOriginIframes: tx,
          wrappedEmit: to
        });
      for (const bx of Dx || []) bx.getMirror && bx.getMirror({
        nodeMirror: no,
        crossOriginIframeMirror: Lx.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Lx.crossOriginIframeStyleMirror
      });
      const Ox = new Ro;
      bo = new uo({
        recordCanvas: Rx,
        mutationCb: ex,
        win: window,
        blockClass: rx,
        blockSelector: vx,
        mirror: no,
        sampling: dx.canvas,
        dataURLOptions: Gx
      });
      const Wx = new vo({
        mutationCb: Mx,
        scrollCb: Jx,
        bypassOptions: {
          blockClass: rx,
          blockSelector: vx,
          maskTextClass: fx,
          maskTextSelector: cx,
          inlineStylesheet: Tx,
          maskInputOptions: Ix,
          dataURLOptions: Gx,
          maskTextFn: jx,
          maskInputFn: Zx,
          recordCanvas: Rx,
          inlineImages: wx,
          sampling: dx,
          slimDOMOptions: lx,
          iframeManager: Lx,
          stylesheetManager: mx,
          canvasManager: bo,
          keepIframeSrcFn: Fx,
          processedNodeManager: Ox
        },
        mirror: no
      });
      Ao = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!ax) return;
        to({
          type: nB.Meta,
          data: {
            href: window.location.href,
            width: vB(),
            height: rB()
          }
        }, xx), mx.reset(), Wx.init(), eB.forEach((xx => xx.lock()));
        const Ex = function(xx, Ex) {
          const {
            mirror: Hx = new bx,
            blockClass: Kx = "rr-block",
            blockSelector: rx = null,
            maskTextClass: vx = "rr-mask",
            maskTextSelector: Bx = null,
            inlineStylesheet: ox = !0,
            inlineImages: fx = !1,
            recordCanvas: cx = !1,
            maskAllInputs: Tx = !1,
            maskTextFn: px,
            maskInputFn: hx,
            slimDOM: Px = !1,
            dataURLOptions: Zx,
            preserveWhiteSpace: jx,
            onSerialize: Yx,
            onIframeLoad: Sx,
            iframeLoadTimeout: dx,
            onStylesheetLoad: Gx,
            stylesheetLoadTimeout: ux,
            keepIframeSrcFn: ax = () => !1
          } = Ex;
          return fE(xx, {
            doc: xx,
            mirror: Hx,
            blockClass: Kx,
            blockSelector: rx,
            maskTextClass: vx,
            maskTextSelector: Bx,
            skipChild: !1,
            inlineStylesheet: ox,
            maskInputOptions: !0 === Tx ? {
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
            } : !1 === Tx ? {
              password: !0
            } : Tx,
            maskTextFn: px,
            maskInputFn: hx,
            slimDOMOptions: oE(Px),
            dataURLOptions: Zx,
            inlineImages: fx,
            recordCanvas: cx,
            preserveWhiteSpace: jx,
            onSerialize: Yx,
            onIframeLoad: Sx,
            iframeLoadTimeout: dx,
            onStylesheetLoad: Gx,
            stylesheetLoadTimeout: ux,
            keepIframeSrcFn: ax,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: no,
          blockClass: rx,
          blockSelector: vx,
          maskTextClass: fx,
          maskTextSelector: cx,
          inlineStylesheet: Tx,
          maskAllInputs: Ix,
          maskTextFn: jx,
          maskInputFn: Zx,
          slimDOM: lx,
          dataURLOptions: Gx,
          recordCanvas: Rx,
          inlineImages: wx,
          onSerialize: xx => {
            jB(xx, no) && Lx.addIframe(xx), YB(xx, no) && mx.trackLinkElement(xx), dB(xx) && Wx.addShadowRoot(Nv.shadowRoot(xx), document)
          },
          onIframeLoad: (xx, Ex) => {
            Lx.attachIframe(xx, Ex), Wx.observeAttachShadow(xx)
          },
          onStylesheetLoad: (xx, Ex) => {
            mx.attachLinkElement(xx, Ex)
          },
          keepIframeSrcFn: Fx
        });
        if (!Ex) return console.warn("Failed to snapshot the document");
        to({
          type: nB.FullSnapshot,
          data: {
            node: Ex,
            initialOffset: KB(window)
          }
        }, xx), eB.forEach((xx => xx.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && mx.adoptStyleSheets(document.adoptedStyleSheets, no.getId(document))
      };
      try {
        const xx = [],
          Ex = xx => {
            var Ex;
            return JB(xo)({
              mutationCb: Mx,
              mousemoveCb: (xx, Ex) => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: Ex,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.MouseInteraction,
                  ...xx
                }
              }),
              scrollCb: Jx,
              viewportResizeCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.ViewportResize,
                  ...xx
                }
              }),
              inputCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.Input,
                  ...xx
                }
              }),
              mediaInteractionCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.MediaInteraction,
                  ...xx
                }
              }),
              styleSheetRuleCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.StyleSheetRule,
                  ...xx
                }
              }),
              styleDeclarationCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.StyleDeclaration,
                  ...xx
                }
              }),
              canvasMutationCb: ex,
              fontCb: xx => to({
                type: nB.IncrementalSnapshot,
                data: {
                  source: wB.Font,
                  ...xx
                }
              }),
              selectionCb: xx => {
                to({
                  type: nB.IncrementalSnapshot,
                  data: {
                    source: wB.Selection,
                    ...xx
                  }
                })
              },
              customElementCb: xx => {
                to({
                  type: nB.IncrementalSnapshot,
                  data: {
                    source: wB.CustomElement,
                    ...xx
                  }
                })
              },
              blockClass: rx,
              ignoreClass: Bx,
              ignoreSelector: ox,
              maskTextClass: fx,
              maskTextSelector: cx,
              maskInputOptions: Ix,
              inlineStylesheet: Tx,
              sampling: dx,
              recordDOM: ax,
              recordCanvas: Rx,
              inlineImages: wx,
              userTriggeredOnInput: Qx,
              collectFonts: nx,
              doc: xx,
              maskInputFn: Zx,
              maskTextFn: jx,
              keepIframeSrcFn: Fx,
              blockSelector: vx,
              slimDOMOptions: lx,
              dataURLOptions: Gx,
              mirror: no,
              iframeManager: Lx,
              stylesheetManager: mx,
              shadowDomManager: Wx,
              processedNodeManager: Ox,
              canvasManager: bo,
              ignoreCSSAttributes: Xx,
              plugins: (null == (Ex = null == Dx ? void 0 : Dx.filter((xx => xx.observer))) ? void 0 : Ex.map((xx => ({
                observer: xx.observer,
                options: xx.options,
                callback: Ex => to({
                  type: nB.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: Ex
                  }
                })
              })))) || []
            }, Yx)
          };
        Lx.addLoadListener((Hx => {
          try {
            xx.push(Ex(Hx.contentDocument))
          } catch (Kx) {
            console.warn(Kx)
          }
        }));
        const Hx = () => {
          Ao(), xx.push(Ex(document)), Qo = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Hx() : (xx.push(Cv("DOMContentLoaded", (() => {
          to({
            type: nB.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Ax && Hx()
        }))), xx.push(Cv("load", (() => {
          to({
            type: nB.Load,
            data: {}
          }), "load" === Ax && Hx()
        }), window))), () => {
          xx.forEach((xx => {
            try {
              xx()
            } catch (Ex) {
              String(Ex).toLowerCase().includes("cross-origin") || console.warn(Ex)
            }
          })), Ox.destroy(), Qo = !1, MB = void 0
        }
      } catch (zx) {
        console.warn(zx)
      }
    }

    function Do() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Ex.documentElement.style && !0 !== xx.__forceSmoothScrollPolyfill__) return;
      const Hx = xx.HTMLElement || xx.Element,
        Kx = {
          scroll: xx.scroll || xx.scrollTo,
          scrollBy: xx.scrollBy,
          elementScroll: Hx.prototype.scroll || ox,
          scrollIntoView: Hx.prototype.scrollIntoView
        },
        rx = xx.performance && xx.performance.now ? xx.performance.now.bind(xx.performance) : Date.now;
      const vx = (Bx = xx.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Bx) ? 1 : 0);
      var Bx;

      function ox(xx, Ex) {
        this.scrollLeft = xx, this.scrollTop = Ex
      }

      function fx(xx) {
        if (null === xx || "object" !== typeof xx || void 0 === xx.behavior || "auto" === xx.behavior || "instant" === xx.behavior) return !0;
        if ("object" === typeof xx && "smooth" === xx.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + xx.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function cx(xx, Ex) {
        return "Y" === Ex ? xx.clientHeight + vx < xx.scrollHeight : "X" === Ex ? xx.clientWidth + vx < xx.scrollWidth : void 0
      }

      function Tx(Ex, Hx) {
        const Kx = xx.getComputedStyle(Ex, null)["overflow" + Hx];
        return "auto" === Kx || "scroll" === Kx
      }

      function px(xx) {
        const Ex = cx(xx, "Y") && Tx(xx, "Y"),
          Hx = cx(xx, "X") && Tx(xx, "X");
        return Ex || Hx
      }

      function hx(Ex) {
        let Hx, Kx, vx, Bx = (rx() - Ex.startTime) / 468;
        var ox;
        Bx = Bx > 1 ? 1 : Bx, ox = Bx, Hx = .5 * (1 - Math.cos(Math.PI * ox)), Kx = Ex.startX + (Ex.x - Ex.startX) * Hx, vx = Ex.startY + (Ex.y - Ex.startY) * Hx, Ex.method.call(Ex.scrollable, Kx, vx), Kx === Ex.x && vx === Ex.y || xx.requestAnimationFrame(hx.bind(xx, Ex))
      }

      function Px(Hx, vx, Bx) {
        let fx, cx, Tx, px;
        const Px = rx();
        Hx === Ex.body ? (fx = xx, cx = xx.scrollX || xx.pageXOffset, Tx = xx.scrollY || xx.pageYOffset, px = Kx.scroll) : (fx = Hx, cx = Hx.scrollLeft, Tx = Hx.scrollTop, px = ox), hx({
          scrollable: fx,
          method: px,
          startTime: Px,
          startX: cx,
          startY: Tx,
          x: vx,
          y: Bx
        })
      }
      xx.scroll = xx.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== fx(arguments[0]) ? Px.call(xx, Ex.body, void 0 !== arguments[0].left ? ~~arguments[0].left : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : xx.scrollY || xx.pageYOffset) : Kx.scroll.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : xx.scrollY || xx.pageYOffset))
      }, xx.scrollBy = function() {
        void 0 !== arguments[0] && (fx(arguments[0]) ? Kx.scrollBy.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Px.call(xx, Ex.body, ~~arguments[0].left + (xx.scrollX || xx.pageXOffset), ~~arguments[0].top + (xx.scrollY || xx.pageYOffset)))
      }, Hx.prototype.scroll = Hx.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === fx(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Kx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const xx = arguments[0].left,
          Ex = arguments[0].top;
        Px.call(this, this, "undefined" === typeof xx ? this.scrollLeft : ~~xx, "undefined" === typeof Ex ? this.scrollTop : ~~Ex)
      }, Hx.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== fx(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Kx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Hx.prototype.scrollIntoView = function() {
        if (!0 === fx(arguments[0])) return void Kx.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Hx = function(xx) {
            for (; xx !== Ex.body && !1 === px(xx);) xx = xx.parentNode || xx.host;
            return xx
          }(this),
          rx = Hx.getBoundingClientRect(),
          vx = this.getBoundingClientRect();
        Hx !== Ex.body ? (Px.call(this, Hx, Hx.scrollLeft + vx.left - rx.left, Hx.scrollTop + vx.top - rx.top), "fixed" !== xx.getComputedStyle(Hx).position && xx.scrollBy({
          left: rx.left,
          top: rx.top,
          behavior: "smooth"
        })) : xx.scrollBy({
          left: vx.left,
          top: vx.top,
          behavior: "smooth"
        })
      }
    }
    wo.addCustomEvent = (xx, Ex) => {
      if (!Qo) throw new Error("please add custom event after start recording");
      to({
        type: nB.Custom,
        data: {
          tag: xx,
          payload: Ex
        }
      })
    }, wo.freezePage = () => {
      eB.forEach((xx => xx.freeze()))
    }, wo.takeFullSnapshot = xx => {
      if (!Qo) throw new Error("please take full snapshot after start recording");
      Ao(xx)
    }, wo.mirror = no;
    class Fo {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Ex = arguments.length > 1 ? arguments[1] : void 0;
        vx(this, "timeOffset", 0), vx(this, "speed"), vx(this, "actions"), vx(this, "raf", null), vx(this, "lastTimestamp"), this.actions = xx, this.speed = Ex.speed
      }
      addAction(xx) {
        const Ex = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= xx.delay) this.actions.push(xx);
        else {
          const Ex = this.findActionIndex(xx);
          this.actions.splice(Ex, 0, xx)
        }
        Ex && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const xx = performance.now();
        for (this.timeOffset += (xx - this.lastTimestamp) * this.speed, this.lastTimestamp = xx; this.actions.length;) {
          const xx = this.actions[0];
          if (!(this.timeOffset >= xx.delay)) break;
          this.actions.shift(), xx.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(xx) {
        this.speed = xx
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(xx) {
        let Ex = 0,
          Hx = this.actions.length - 1;
        for (; Ex <= Hx;) {
          const Kx = Math.floor((Ex + Hx) / 2);
          if (this.actions[Kx].delay < xx.delay) Ex = Kx + 1;
          else {
            if (!(this.actions[Kx].delay > xx.delay)) return Kx + 1;
            Hx = Kx - 1
          }
        }
        return Ex
      }
    }

    function Xo(xx, Ex) {
      if (xx.type === nB.IncrementalSnapshot && xx.data.source === wB.MouseMove && xx.data.positions && xx.data.positions.length) {
        const Hx = xx.data.positions[0].timeOffset,
          Kx = xx.timestamp + Hx;
        return xx.delay = Kx - Ex, Kx - Ex
      }
      return xx.delay = xx.timestamp - Ex, xx.delay
    }

    function qo(xx, Ex) {
      var Hx = "function" == typeof Symbol && xx[Symbol.iterator];
      if (!Hx) return xx;
      var Kx, rx, vx = Hx.call(xx),
        Bx = [];
      try {
        for (;
          (void 0 === Ex || Ex-- > 0) && !(Kx = vx.next()).done;) Bx.push(Kx.value)
      } catch (ox) {
        rx = {
          error: ox
        }
      } finally {
        try {
          Kx && !Kx.done && (Hx = vx.return) && Hx.call(vx)
        } finally {
          if (rx) throw rx.error
        }
      }
      return Bx
    }
    var go, Vo;
    (Vo = go || (go = {}))[Vo.NotStarted = 0] = "NotStarted", Vo[Vo.Running = 1] = "Running", Vo[Vo.Stopped = 2] = "Stopped";
    var Io = {
      type: "xstate.init"
    };

    function yo(xx) {
      return void 0 === xx ? [] : [].concat(xx)
    }

    function Uo(xx) {
      return {
        type: "xstate.assign",
        assignment: xx
      }
    }

    function ko(xx, Ex) {
      return "string" == typeof(xx = "string" == typeof xx && Ex && Ex[xx] ? Ex[xx] : xx) ? {
        type: xx
      } : "function" == typeof xx ? {
        type: xx.name,
        exec: xx
      } : xx
    }

    function Mo(xx) {
      return function(Ex) {
        return xx === Ex
      }
    }

    function Jo(xx) {
      return "string" == typeof xx ? {
        type: xx
      } : xx
    }

    function eo(xx, Ex) {
      return {
        value: xx,
        context: Ex,
        actions: [],
        changed: !1,
        matches: Mo(xx)
      }
    }

    function mo(xx, Ex, Hx) {
      var Kx = Ex,
        rx = !1;
      return [xx.filter((function(xx) {
        if ("xstate.assign" === xx.type) {
          rx = !0;
          var Ex = Object.assign({}, Kx);
          return "function" == typeof xx.assignment ? Ex = xx.assignment(Kx, Hx) : Object.keys(xx.assignment).forEach((function(rx) {
            Ex[rx] = "function" == typeof xx.assignment[rx] ? xx.assignment[rx](Kx, Hx) : xx.assignment[rx]
          })), Kx = Ex, !1
        }
        return !0
      })), Kx, rx]
    }

    function Lo(xx, Ex) {
      void 0 === Ex && (Ex = {});
      var Hx = qo(mo(yo(xx.states[xx.initial].entry).map((function(xx) {
          return ko(xx, Ex.actions)
        })), xx.context, Io), 2),
        Kx = Hx[0],
        rx = Hx[1],
        vx = {
          config: xx,
          _options: Ex,
          initialState: {
            value: xx.initial,
            actions: Kx,
            context: rx,
            matches: Mo(xx.initial)
          },
          transition: function(Ex, Hx) {
            var Kx, rx, Bx = "string" == typeof Ex ? {
                value: Ex,
                context: xx.context
              } : Ex,
              ox = Bx.value,
              fx = Bx.context,
              cx = Jo(Hx),
              Tx = xx.states[ox];
            if (Tx.on) {
              var px = yo(Tx.on[cx.type]);
              try {
                for (var hx = function(xx) {
                    var Ex = "function" == typeof Symbol && Symbol.iterator,
                      Hx = Ex && xx[Ex],
                      Kx = 0;
                    if (Hx) return Hx.call(xx);
                    if (xx && "number" == typeof xx.length) return {
                      next: function() {
                        return xx && Kx >= xx.length && (xx = void 0), {
                          value: xx && xx[Kx++],
                          done: !xx
                        }
                      }
                    };
                    throw new TypeError(Ex ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(px), Px = hx.next(); !Px.done; Px = hx.next()) {
                  var Zx = Px.value;
                  if (void 0 === Zx) return eo(ox, fx);
                  var jx = "string" == typeof Zx ? {
                      target: Zx
                    } : Zx,
                    Yx = jx.target,
                    Sx = jx.actions,
                    dx = void 0 === Sx ? [] : Sx,
                    Gx = jx.cond,
                    ux = void 0 === Gx ? function() {
                      return !0
                    } : Gx,
                    ax = void 0 === Yx,
                    Rx = null != Yx ? Yx : ox,
                    tx = xx.states[Rx];
                  if (ux(fx, cx)) {
                    var Ax = qo(mo((ax ? yo(dx) : [].concat(Tx.exit, dx, tx.entry).filter((function(xx) {
                        return xx
                      }))).map((function(xx) {
                        return ko(xx, vx._options.actions)
                      })), fx, cx), 3),
                      bx = Ax[0],
                      Qx = Ax[1],
                      nx = Ax[2],
                      wx = null != Yx ? Yx : ox;
                    return {
                      value: wx,
                      context: Qx,
                      actions: bx,
                      changed: Yx !== ox || bx.length > 0 || nx,
                      matches: Mo(wx)
                    }
                  }
                }
              } catch (Vo) {
                Kx = {
                  error: Vo
                }
              } finally {
                try {
                  Px && !Px.done && (rx = hx.return) && rx.call(hx)
                } finally {
                  if (Kx) throw Kx.error
                }
              }
            }
            return eo(ox, fx)
          }
        };
      return vx
    }
    var Oo = function(xx, Ex) {
      return xx.actions.forEach((function(Hx) {
        var Kx = Hx.exec;
        return Kx && Kx(xx.context, Ex)
      }))
    };

    function Wo(xx) {
      var Ex = xx.initialState,
        Hx = go.NotStarted,
        Kx = new Set,
        rx = {
          _machine: xx,
          send: function(rx) {
            Hx === go.Running && (Ex = xx.transition(Ex, rx), Oo(Ex, Jo(rx)), Kx.forEach((function(xx) {
              return xx(Ex)
            })))
          },
          subscribe: function(xx) {
            return Kx.add(xx), xx(Ex), {
              unsubscribe: function() {
                return Kx.delete(xx)
              }
            }
          },
          start: function(Kx) {
            if (Kx) {
              var vx = "object" == typeof Kx ? Kx : {
                context: xx.config.context,
                value: Kx
              };
              Ex = {
                value: vx.value,
                actions: [],
                context: vx.context,
                matches: Mo(vx.value)
              }
            }
            return Hx = go.Running, Oo(Ex, Io), rx
          },
          stop: function() {
            return Hx = go.Stopped, Kx.clear(), rx
          },
          get state() {
            return Ex
          },
          get status() {
            return Hx
          }
        };
      return rx
    }

    function io(xx, Ex) {
      let {
        getCastFn: Hx,
        applyEventsSynchronously: Kx,
        emitter: rx
      } = Ex;
      return Wo(Lo({
        id: "player",
        context: xx,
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
          castEvent: Uo({
            lastPlayedEvent: (xx, Ex) => "CAST_EVENT" === Ex.type ? Ex.payload.event : xx.lastPlayedEvent
          }),
          recordTimeOffset: Uo(((xx, Ex) => {
            let Hx = xx.timeOffset;
            return "payload" in Ex && "timeOffset" in Ex.payload && (Hx = Ex.payload.timeOffset), {
              ...xx,
              timeOffset: Hx,
              baselineTime: xx.events[0].timestamp + Hx
            }
          })),
          play(xx) {
            var Ex;
            const {
              timer: vx,
              events: Bx,
              baselineTime: ox,
              lastPlayedEvent: fx
            } = xx;
            vx.clear();
            for (const Hx of Bx) Xo(Hx, ox);
            const cx = function(xx, Ex) {
              for (let Hx = xx.length - 1; Hx >= 0; Hx--) {
                const Kx = xx[Hx];
                if (Kx.type === nB.Meta && Kx.timestamp <= Ex) return xx.slice(Hx)
              }
              return xx
            }(Bx, ox);
            let Tx = null == fx ? void 0 : fx.timestamp;
            (null == fx ? void 0 : fx.type) === nB.IncrementalSnapshot && fx.data.source === wB.MouseMove && (Tx = fx.timestamp + (null == (Ex = fx.data.positions[0]) ? void 0 : Ex.timeOffset)), ox < (Tx || 0) && rx.emit(gB.PlayBack);
            const px = new Array;
            for (const Kx of cx)
              if (!(Tx && Tx < ox && (Kx.timestamp <= Tx || Kx === fx)))
                if (Kx.timestamp < ox) px.push(Kx);
                else {
                  const xx = Hx(Kx, !1);
                  vx.addAction({
                    doAction: () => {
                      xx()
                    },
                    delay: Kx.delay
                  })
                } Kx(px), rx.emit(gB.Flush), vx.start()
          },
          pause(xx) {
            xx.timer.clear()
          },
          resetLastPlayedEvent: Uo((xx => ({
            ...xx,
            lastPlayedEvent: null
          }))),
          startLive: Uo({
            baselineTime: (xx, Ex) => (xx.timer.start(), "TO_LIVE" === Ex.type && Ex.payload.baselineTime ? Ex.payload.baselineTime : Date.now())
          }),
          addEvent: Uo(((xx, Ex) => {
            const {
              baselineTime: Kx,
              timer: rx,
              events: vx
            } = xx;
            if ("ADD_EVENT" === Ex.type) {
              const {
                event: xx
              } = Ex.payload;
              Xo(xx, Kx);
              let Bx = vx.length - 1;
              if (!vx[Bx] || vx[Bx].timestamp <= xx.timestamp) vx.push(xx);
              else {
                let Ex = -1,
                  Hx = 0;
                for (; Hx <= Bx;) {
                  const Ex = Math.floor((Hx + Bx) / 2);
                  vx[Ex].timestamp <= xx.timestamp ? Hx = Ex + 1 : Bx = Ex - 1
                } - 1 === Ex && (Ex = Hx), vx.splice(Ex, 0, xx)
              }
              const ox = xx.timestamp < Kx,
                fx = Hx(xx, ox);
              ox ? fx() : rx.isActive() && rx.addAction({
                doAction: () => {
                  fx()
                },
                delay: xx.delay
              })
            }
            return {
              ...xx,
              events: vx
            }
          }))
        }
      }))
    }
    const zo = new Map;

    function No(xx, Ex) {
      let Hx = zo.get(xx);
      return Hx || (Hx = new Map, zo.set(xx, Hx)), Hx.has(Ex) || Hx.set(Ex, []), Hx.get(Ex)
    }

    function Co(xx, Ex, Hx) {
      return async Kx => {
        if (Kx && "object" === typeof Kx && "rr_type" in Kx) {
          if (Hx && (Hx.isUnchanged = !1), "ImageBitmap" === Kx.rr_type && "args" in Kx) {
            const rx = await Co(xx, Ex, Hx)(Kx.args);
            return await createImageBitmap.apply(null, rx)
          }
          if ("index" in Kx) {
            if (Hx || null === Ex) return Kx;
            const {
              rr_type: xx,
              index: rx
            } = Kx;
            return No(Ex, xx)[rx]
          }
          if ("args" in Kx) {
            const {
              rr_type: rx,
              args: vx
            } = Kx;
            return new(0, window[rx])(...await Promise.all(vx.map(Co(xx, Ex, Hx))))
          }
          if ("base64" in Kx) return function(xx) {
            var Ex, Hx, Kx, rx, vx, Bx = .75 * xx.length,
              ox = xx.length,
              fx = 0;
            "=" === xx[xx.length - 1] && (Bx--, "=" === xx[xx.length - 2] && Bx--);
            var cx = new ArrayBuffer(Bx),
              Tx = new Uint8Array(cx);
            for (Ex = 0; Ex < ox; Ex += 4) Hx = oo[xx.charCodeAt(Ex)], Kx = oo[xx.charCodeAt(Ex + 1)], rx = oo[xx.charCodeAt(Ex + 2)], vx = oo[xx.charCodeAt(Ex + 3)], Tx[fx++] = Hx << 2 | Kx >> 4, Tx[fx++] = (15 & Kx) << 4 | rx >> 2, Tx[fx++] = (3 & rx) << 6 | 63 & vx;
            return cx
          }(Kx.base64);
          if ("src" in Kx) {
            const Ex = xx.get(Kx.src);
            if (Ex) return Ex;
            {
              const Ex = new Image;
              return Ex.src = Kx.src, xx.set(Kx.src, Ex), Ex
            }
          }
          if ("data" in Kx && "Blob" === Kx.rr_type) {
            const rx = await Promise.all(Kx.data.map(Co(xx, Ex, Hx)));
            return new Blob(rx, {
              type: Kx.type
            })
          }
        } else if (Array.isArray(Kx)) {
          return await Promise.all(Kx.map(Co(xx, Ex, Hx)))
        }
        return Kx
      }
    }
    const so = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function xf(xx) {
      let {
        mutation: Ex,
        target: Hx,
        type: Kx,
        imageMap: rx,
        errorHandler: vx
      } = xx;
      try {
        const xx = function(xx, Ex) {
          try {
            return Ex === XB.WebGL ? xx.getContext("webgl") || xx.getContext("experimental-webgl") : xx.getContext("webgl2")
          } catch (Hx) {
            return null
          }
        }(Hx, Kx);
        if (!xx) return;
        if (Ex.setter) return void(xx[Ex.property] = Ex.args[0]);
        const vx = xx[Ex.property],
          Bx = await Promise.all(Ex.args.map(Co(rx, xx)));
        ! function(xx, Ex) {
          if (!(null == Ex ? void 0 : Ex.constructor)) return;
          const {
            name: Hx
          } = Ex.constructor;
          if (!so.includes(Hx)) return;
          const Kx = No(xx, Hx);
          Kx.includes(Ex) || Kx.push(Ex)
        }(xx, vx.apply(xx, Bx))
      } catch (Bx) {
        vx(Ex, Bx)
      }
    }
    async function Ef(xx) {
      let {
        event: Ex,
        mutation: Hx,
        target: Kx,
        imageMap: rx,
        canvasEventMap: vx,
        errorHandler: Bx
      } = xx;
      try {
        const xx = vx.get(Ex) || Hx,
          ox = "commands" in xx ? xx.commands : [xx];
        if ([XB.WebGL, XB.WebGL2].includes(Hx.type)) {
          for (let xx = 0; xx < ox.length; xx++) {
            const Ex = ox[xx];
            await xf({
              mutation: Ex,
              type: Hx.type,
              target: Kx,
              imageMap: rx,
              errorHandler: Bx
            })
          }
          return
        }
        await async function(xx) {
          let {
            event: Ex,
            mutations: Hx,
            target: Kx,
            imageMap: rx,
            errorHandler: vx
          } = xx;
          const Bx = Kx.getContext("2d");
          if (!Bx) return void vx(Hx[0], new Error("Canvas context is null"));
          const ox = Hx.map((async xx => Promise.all(xx.args.map(Co(rx, Bx)))));
          (await Promise.all(ox)).forEach(((xx, Kx) => {
            const ox = Hx[Kx];
            try {
              if (ox.setter) return void(Bx[ox.property] = ox.args[0]);
              const Hx = Bx[ox.property];
              "drawImage" === ox.property && "string" === typeof ox.args[0] ? (rx.get(Ex), Hx.apply(Bx, ox.args)) : Hx.apply(Bx, xx)
            } catch (fx) {
              vx(ox, fx)
            }
          }))
        }({
          event: Ex,
          mutations: ox,
          target: Kx,
          imageMap: rx,
          errorHandler: Bx
        })
      } catch (ox) {
        Bx(Hx, ox)
      }
    }
    class Hf {
      constructor(xx) {
        vx(this, "mediaMap", new Map), vx(this, "warn"), vx(this, "service"), vx(this, "speedService"), vx(this, "emitter"), vx(this, "getCurrentTime"), vx(this, "metadataCallbackMap", new Map), this.warn = xx.warn, this.service = xx.service, this.speedService = xx.speedService, this.emitter = xx.emitter, this.getCurrentTime = xx.getCurrentTime, this.emitter.on(gB.Start, this.start.bind(this)), this.emitter.on(gB.SkipStart, this.start.bind(this)), this.emitter.on(gB.Pause, this.pause.bind(this)), this.emitter.on(gB.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Ex, Hx) => {
          this.syncTargetWithState(Hx), xx.pause && Hx.pause()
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
      seekTo(xx) {
        let {
          time: Ex,
          target: Hx,
          mediaState: Kx
        } = xx;
        if (Kx.isPlaying) {
          const xx = (Ex - Kx.lastInteractionTimeOffset) / 1e3 * Kx.playbackRate,
            rx = "duration" in Hx && Hx.duration;
          if (Number.isNaN(rx)) return void this.waitForMetadata(Hx);
          let vx = Kx.currentTimeAtLastInteraction + xx;
          Hx.loop && !1 !== rx && (vx %= rx), Hx.currentTime = vx
        } else Hx.pause(), Hx.currentTime = Kx.currentTimeAtLastInteraction
      }
      waitForMetadata(xx) {
        if (this.metadataCallbackMap.has(xx)) return;
        if (!("addEventListener" in xx)) return;
        const Ex = () => {
          this.metadataCallbackMap.delete(xx);
          const Ex = this.mediaMap.get(xx);
          Ex && this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: Ex
          })
        };
        this.metadataCallbackMap.set(xx, Ex), xx.addEventListener("loadedmetadata", Ex, {
          once: !0
        })
      }
      getMediaStateFromMutation(xx) {
        let {
          target: Ex,
          timeOffset: Hx,
          mutation: Kx
        } = xx;
        const rx = this.mediaMap.get(Ex),
          {
            type: vx,
            playbackRate: Bx,
            currentTime: ox,
            muted: fx,
            volume: cx,
            loop: Tx
          } = Kx;
        return {
          isPlaying: vx === qB.Play || vx !== qB.Pause && ((null == rx ? void 0 : rx.isPlaying) || null !== Ex.getAttribute("autoplay")),
          currentTimeAtLastInteraction: ox ?? (null == rx ? void 0 : rx.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Hx,
          playbackRate: Bx ?? (null == rx ? void 0 : rx.playbackRate) ?? 1,
          volume: cx ?? (null == rx ? void 0 : rx.volume) ?? 1,
          muted: fx ?? (null == rx ? void 0 : rx.muted) ?? null === Ex.getAttribute("muted"),
          loop: Tx ?? (null == rx ? void 0 : rx.loop) ?? null === Ex.getAttribute("loop")
        }
      }
      syncTargetWithState(xx) {
        const Ex = this.mediaMap.get(xx);
        if (!Ex) return;
        const {
          muted: Hx,
          loop: Kx,
          volume: rx,
          isPlaying: vx
        } = Ex, Bx = this.service.state.matches("paused"), ox = Ex.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: Ex
          }), xx.volume !== rx && (xx.volume = rx), xx.muted = Hx, xx.loop = Kx, xx.playbackRate !== ox && (xx.playbackRate = ox), vx && !Bx ? xx.play() : xx.pause()
        } catch (fx) {
          this.warn(`Failed to replay media interactions: ${fx.message||fx}`)
        }
      }
      addMediaElements(xx, Ex, Hx) {
        if (!["AUDIO", "VIDEO"].includes(xx.nodeName)) return;
        const Kx = xx,
          rx = Hx.getMeta(Kx);
        if (!rx || !("attributes" in rx)) return;
        const vx = this.service.state.matches("paused"),
          Bx = rx.attributes;
        let ox = !1;
        ox = Bx.rr_mediaState ? "played" === Bx.rr_mediaState : null !== Kx.getAttribute("autoplay"), ox && vx && Kx.pause();
        let fx = 1;
        "number" === typeof Bx.rr_mediaPlaybackRate && (fx = Bx.rr_mediaPlaybackRate);
        let cx = !1;
        cx = "boolean" === typeof Bx.rr_mediaMuted ? Bx.rr_mediaMuted : null !== Kx.getAttribute("muted");
        let Tx = !1;
        Tx = "boolean" === typeof Bx.rr_mediaLoop ? Bx.rr_mediaLoop : null !== Kx.getAttribute("loop");
        let px = 1;
        "number" === typeof Bx.rr_mediaVolume && (px = Bx.rr_mediaVolume);
        let hx = 0;
        "number" === typeof Bx.rr_mediaCurrentTime && (hx = Bx.rr_mediaCurrentTime), this.mediaMap.set(Kx, {
          isPlaying: ox,
          currentTimeAtLastInteraction: hx,
          lastInteractionTimeOffset: Ex,
          playbackRate: fx,
          volume: px,
          muted: cx,
          loop: Tx
        }), this.syncTargetWithState(Kx)
      }
      mediaMutation(xx) {
        let {
          target: Ex,
          timeOffset: Hx,
          mutation: Kx
        } = xx;
        this.mediaMap.set(Ex, this.getMediaStateFromMutation({
          target: Ex,
          timeOffset: Hx,
          mutation: Kx
        })), this.syncTargetWithState(Ex)
      }
      isSupportedMediaElement(xx) {
        return ["AUDIO", "VIDEO"].includes(xx.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Kf(xx, Ex) {
      if ("DIALOG" !== xx.nodeName || xx instanceof xv) return;
      const Hx = xx,
        Kx = Hx.open,
        rx = Kx && Hx.matches("dialog:modal"),
        vx = Hx.getAttribute("rr_open_mode"),
        Bx = "string" === typeof(null == Ex ? void 0 : Ex.attributes.open) || "string" === typeof Hx.getAttribute("open"),
        ox = "modal" === vx;
      Kx && !(rx && "non-modal" === vx || !rx && ox) || (Hx.isConnected ? (Kx && Hx.close(), Bx && (ox ? Hx.showModal() : Hx.show())) : console.warn("dialog is not attached to the dom", Hx))
    }

    function rf(xx, Ex) {
      if ("DIALOG" !== xx.nodeName || xx instanceof xv) return;
      const Hx = xx;
      Hx.isConnected ? null === Ex.attributes.open && (Hx.removeAttribute("open"), Hx.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Hx)
    }
    const vf = function(xx) {
        return {
          all: xx = xx || new Map,
          on: function(Ex, Hx) {
            var Kx = xx.get(Ex);
            Kx ? Kx.push(Hx) : xx.set(Ex, [Hx])
          },
          off: function(Ex, Hx) {
            var Kx = xx.get(Ex);
            Kx && (Hx ? Kx.splice(Kx.indexOf(Hx) >>> 0, 1) : xx.set(Ex, []))
          },
          emit: function(Ex, Hx) {
            var Kx = xx.get(Ex);
            Kx && Kx.slice().map((function(xx) {
              xx(Hx)
            })), (Kx = xx.get("*")) && Kx.slice().map((function(xx) {
              xx(Ex, Hx)
            }))
          }
        }
      },
      Bf = "[replayer]",
      of = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function ff(xx) {
      return xx.type == nB.IncrementalSnapshot && (xx.data.source == wB.TouchMove || xx.data.source == wB.MouseInteraction && xx.data.type == DB.TouchStart)
    }
    class Tf {
      constructor(xx, Ex) {
        var Hx = this;
        if (vx(this, "wrapper"), vx(this, "iframe"), vx(this, "UNSAFE_replayCanvas", !1), vx(this, "service"), vx(this, "speedService"), vx(this, "config"), vx(this, "usingVirtualDom", !1), vx(this, "virtualDom", new Rv), vx(this, "mouse"), vx(this, "mouseTail", null), vx(this, "tailPositions", []), vx(this, "emitter", vf()), vx(this, "nextUserInteractionEvent"), vx(this, "legacy_missingNodeRetryMap", {}), vx(this, "cache", NH()), vx(this, "imageMap", new Map), vx(this, "canvasEventMap", new Map), vx(this, "mirror", Qx()), vx(this, "styleMirror", new RB), vx(this, "mediaManager"), vx(this, "firstFullSnapshot", null), vx(this, "newDocumentQueue", []), vx(this, "mousePos", null), vx(this, "touchActive", null), vx(this, "lastMouseDownEvent", null), vx(this, "lastHoveredRootNode"), vx(this, "lastSelectionData", null), vx(this, "constructedStyleMutations", []), vx(this, "adoptedStyleSheets", []), vx(this, "handleResize", (xx => {
            this.iframe.style.display = "inherit";
            for (const Ex of [this.mouseTail, this.iframe]) Ex && (Ex.setAttribute("width", String(xx.width)), Ex.setAttribute("height", String(xx.height)))
          })), vx(this, "applyEventsSynchronously", (xx => {
            for (const Ex of xx) {
              switch (Ex.type) {
                case nB.DomContentLoaded:
                case nB.Load:
                  continue;
                case nB.FullSnapshot:
                case nB.Meta:
                case nB.Plugin:
                case nB.IncrementalSnapshot:
              }
              this.getCastFn(Ex, !0)()
            }
          })), vx(this, "getCastFn", (function(xx) {
            let Ex, Kx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (xx.type) {
              case nB.DomContentLoaded:
              case nB.Load:
                break;
              case nB.Custom:
                Ex = () => {
                  Hx.emitter.emit(gB.CustomEvent, xx)
                };
                break;
              case nB.Meta:
                Ex = () => Hx.emitter.emit(gB.Resize, {
                  width: xx.data.width,
                  height: xx.data.height
                });
                break;
              case nB.FullSnapshot:
                Ex = () => {
                  var Ex;
                  if (Hx.firstFullSnapshot) {
                    if (Hx.firstFullSnapshot === xx) return void(Hx.firstFullSnapshot = !0)
                  } else Hx.firstFullSnapshot = !0;
                  Hx.mediaManager.reset(), Hx.styleMirror.reset(), Hx.rebuildFullSnapshot(xx, Kx), null == (Ex = Hx.iframe.contentWindow) || Ex.scrollTo(xx.data.initialOffset)
                };
                break;
              case nB.IncrementalSnapshot:
                Ex = () => {
                  if (Hx.applyIncremental(xx, Kx), !Kx && (xx === Hx.nextUserInteractionEvent && (Hx.nextUserInteractionEvent = null, Hx.backToNormal()), Hx.config.skipInactive && !Hx.nextUserInteractionEvent)) {
                    for (const Ex of Hx.service.state.context.events)
                      if (!(Ex.timestamp <= xx.timestamp) && Hx.isUserInteraction(Ex)) {
                        Ex.delay - xx.delay > Hx.config.inactivePeriodThreshold * Hx.speedService.state.context.timer.speed && (Hx.nextUserInteractionEvent = Ex);
                        break
                      } if (Hx.nextUserInteractionEvent) {
                      const Ex = Hx.nextUserInteractionEvent.delay - xx.delay,
                        Kx = {
                          speed: Math.min(Math.round(Ex / 5e3), Hx.config.maxSpeed)
                        };
                      Hx.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Kx
                      }), Hx.emitter.emit(gB.SkipStart, Kx)
                    }
                  }
                }
            }
            return () => {
              Ex && Ex();
              for (const Ex of Hx.config.plugins || []) Ex.handler && Ex.handler(xx, Kx, {
                replayer: Hx
              });
              Hx.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: xx
                }
              });
              const rx = Hx.service.state.context.events.length - 1;
              if (!Hx.config.liveMode && xx === Hx.service.state.context.events[rx]) {
                const Ex = () => {
                  rx < Hx.service.state.context.events.length - 1 || (Hx.backToNormal(), Hx.service.send("END"), Hx.emitter.emit(gB.Finish))
                };
                let Kx = 50;
                xx.type === nB.IncrementalSnapshot && xx.data.source === wB.MouseMove && xx.data.positions.length && (Kx += Math.max(0, -xx.data.positions[0].timeOffset)), setTimeout(Ex, Kx)
              }
              Hx.emitter.emit(gB.EventCast, xx)
            }
          })), !(null == Ex ? void 0 : Ex.liveMode) && xx.length < 2) throw new Error("Replayer need at least 2 events.");
        const Kx = {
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
          mouseTail: of,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Kx, Ex), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(gB.Resize, this.handleResize), this.setupDom();
        for (const vx of this.config.plugins || []) vx.getMirror && vx.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(gB.Flush, (() => {
          if (this.usingVirtualDom) {
            const Hx = {
              mirror: this.mirror,
              applyCanvas: (xx, Ex, Hx) => {
                Ef({
                  event: xx,
                  mutation: Ex,
                  target: Hx,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (xx, Ex) => {
                xx.source === wB.StyleSheetRule ? this.applyStyleSheetRule(xx, Ex) : xx.source === wB.StyleDeclaration && this.applyStyleDeclaration(xx, Ex)
              },
              afterAppend: (xx, Ex) => {
                for (const Hx of this.config.plugins || []) Hx.onBuild && Hx.onBuild(xx, {
                  id: Ex,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Sv(this.iframe.contentDocument, this.virtualDom, Hx, this.virtualDom.mirror)
            } catch (xx) {
              this.warn(xx)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const xx in this.legacy_missingNodeRetryMap) try {
                const Ex = this.legacy_missingNodeRetryMap[xx],
                  Kx = Gv(Ex.node, this.mirror, this.virtualDom.mirror);
                Sv(Kx, Ex.node, Hx, this.virtualDom.mirror), Ex.node = Kx
              } catch (Ex) {
                this.warn(Ex)
              }
            this.constructedStyleMutations.forEach((xx => {
              this.applyStyleSheetMutation(xx)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((xx => {
              this.applyAdoptedStyleSheet(xx)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [xx, Ex] = this.lastMouseDownEvent;
            xx.dispatchEvent(Ex)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(gB.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const rx = new Fo([], {
          speed: this.config.speed
        });
        this.service = io({
          events: xx.map((xx => Ex && Ex.unpackFn ? Ex.unpackFn(xx) : xx)).sort(((xx, Ex) => xx.timestamp - Ex.timestamp)),
          timer: rx,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((xx => {
          this.emitter.emit(gB.StateChange, {
            player: xx
          })
        })), this.speedService = Wo(Lo({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: rx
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
            setSpeed: (xx, Ex) => {
              "payload" in Ex && xx.timer.setSpeed(Ex.payload.speed)
            },
            recordSpeed: Uo({
              normalSpeed: xx => xx.timer.speed
            }),
            restoreSpeed: xx => {
              xx.timer.setSpeed(xx.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((xx => {
          this.emitter.emit(gB.StateChange, {
            speed: xx
          })
        })), this.mediaManager = new Hf({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Bx = this.service.state.context.events.find((xx => xx.type === nB.Meta)),
          ox = this.service.state.context.events.find((xx => xx.type === nB.FullSnapshot));
        if (Bx) {
          const {
            width: xx,
            height: Ex
          } = Bx.data;
          setTimeout((() => {
            this.emitter.emit(gB.Resize, {
              width: xx,
              height: Ex
            })
          }), 0)
        }
        ox && setTimeout((() => {
          var xx;
          this.firstFullSnapshot || (this.firstFullSnapshot = ox, this.rebuildFullSnapshot(ox), null == (xx = this.iframe.contentWindow) || xx.scrollTo(ox.data.initialOffset))
        }), 1), this.service.state.context.events.find(ff) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(xx, Ex) {
        return this.emitter.on(xx, Ex), this
      }
      off(xx, Ex) {
        return this.emitter.off(xx, Ex), this
      }
      setConfig(xx) {
        Object.keys(xx).forEach((Ex => {
          xx[Ex], this.config[Ex] = xx[Ex]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof xx.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: xx.speed
          }
        }), "undefined" !== typeof xx.mouseTail && (!1 === xx.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const xx = this.service.state.context.events[0],
          Ex = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: xx.timestamp,
          endTime: Ex.timestamp,
          totalTime: Ex.timestamp - xx.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: xx,
          events: Ex
        } = this.service.state.context;
        return xx - Ex[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Ex, Hx;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: xx
          }
        }), null == (Hx = null == (Ex = this.iframe.contentDocument) ? void 0 : Ex.getElementsByTagName("html")[0]) || Hx.classList.remove("rrweb-paused"), this.emitter.emit(gB.Start)
      }
      pause(xx) {
        var Ex, Hx;
        void 0 === xx && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof xx && (this.play(xx), this.service.send({
          type: "PAUSE"
        })), null == (Hx = null == (Ex = this.iframe.contentDocument) ? void 0 : Ex.getElementsByTagName("html")[0]) || Hx.classList.add("rrweb-paused"), this.emitter.emit(gB.Pause)
      }
      resume() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(gB.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(gB.Destroy)
      }
      startLive(xx) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: xx
          }
        })
      }
      addEvent(xx) {
        const Ex = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
        ff(Ex) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Ex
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
        this.cache = NH()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(xx) {
          var Ex;
          if (!xx.root.isConnected) throw new Error(CH);
          const Hx = xx.root.ownerDocument.createElement("iframe");
          for (const [rx, vx] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== rx && Hx.setAttribute(rx, vx);
          Hx.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(Hx);
          const Kx = Hx.contentDocument;
          if (!Kx || !Hx.contentWindow) throw null == (Ex = Hx.parentNode) || Ex.removeChild(Hx), new Error(CH);
          return sH.add(Kx), Hx
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Do(this.iframe.contentWindow, this.iframe.contentDocument), hB(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Hx = [],
          Kx = new Set,
          rx = (Ex, rx) => {
            if ("DIALOG" === Ex.nodeName && Kx.add(Ex), this.collectIframeAndAttachDocument(Hx, Ex), this.mediaManager.isSupportedMediaElement(Ex)) {
              const {
                events: Hx
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Ex, xx.timestamp - Hx[0].timestamp, this.mirror)
            }
            for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(Ex, {
              id: rx,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), rK(xx.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: rx,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), rx(this.iframe.contentDocument, xx.data.node.id);
        for (const {
            mutationInQueue: ox,
            builtNode: fx
          }
          of Hx) this.attachDocumentToIframe(ox, fx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== ox));
        const {
          documentElement: vx,
          head: Bx
        } = this.iframe.contentDocument;
        this.insertStyleRules(vx, Bx), Kx.forEach((xx => Kf(xx))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(gB.FullsnapshotRebuilded, xx), Ex || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(xx, Ex) {
        var Hx;
        const Kx = (rx = this.config.blockClass, [`.${rx} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var rx;
        if (this.config.pauseAnimation && Kx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Kx.length)
          if (this.usingVirtualDom) {
            const Hx = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Hx, lv(Hx, this.virtualDom.unserializedId)), xx.insertBefore(Hx, Ex), Hx.rules.push({
              source: wB.StyleSheetRule,
              adds: Kx.map(((xx, Ex) => ({
                rule: xx,
                index: Ex
              })))
            })
          } else {
            const rx = document.createElement("style");
            xx.insertBefore(rx, Ex);
            for (let xx = 0; xx < Kx.length; xx++) null == (Hx = rx.sheet) || Hx.insertRule(Kx[xx], xx)
          }
      }
      attachDocumentToIframe(xx, Ex) {
        const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Kx = [],
          rx = new Set,
          vx = (xx, vx) => {
            "DIALOG" === xx.nodeName && rx.add(xx), this.collectIframeAndAttachDocument(Kx, xx);
            const Bx = Hx.getMeta(xx);
            if ((null == Bx ? void 0 : Bx.type) === VB.Element && "HTML" === (null == Bx ? void 0 : Bx.tagName.toUpperCase())) {
              const {
                documentElement: xx,
                head: Hx
              } = Ex.contentDocument;
              this.insertStyleRules(xx, Hx)
            }
            if (!this.usingVirtualDom)
              for (const Ex of this.config.plugins || []) Ex.onBuild && Ex.onBuild(xx, {
                id: vx,
                replayer: this
              })
          };
        KK(xx.node, {
          doc: Ex.contentDocument,
          mirror: Hx,
          hackCss: !0,
          skipChild: !1,
          afterAppend: vx,
          cache: this.cache
        }), vx(Ex.contentDocument, xx.node.id);
        for (const {
            mutationInQueue: Bx,
            builtNode: ox
          }
          of Kx) this.attachDocumentToIframe(Bx, ox), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Bx));
        rx.forEach((xx => Kf(xx)))
      }
      collectIframeAndAttachDocument(xx, Ex) {
        if (jB(Ex, this.mirror)) {
          const Hx = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(Ex)));
          Hx && xx.push({
            mutationInQueue: Hx,
            builtNode: Ex
          })
        }
      }
      waitForStylesheetLoad() {
        var xx;
        const Ex = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
        if (Ex) {
          const xx = new Set;
          let Hx, Kx = this.service.state;
          const rx = () => {
            Kx = this.service.state
          };
          this.emitter.on(gB.Start, rx), this.emitter.on(gB.Pause, rx);
          const vx = () => {
            this.emitter.off(gB.Start, rx), this.emitter.off(gB.Pause, rx)
          };
          Ex.querySelectorAll('link[rel="stylesheet"]').forEach((Ex => {
            Ex.sheet || (xx.add(Ex), Ex.addEventListener("load", (() => {
              xx.delete(Ex), 0 === xx.size && -1 !== Hx && (Kx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(gB.LoadStylesheetEnd), Hx && clearTimeout(Hx), vx())
            })))
          })), xx.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(gB.LoadStylesheetStart), Hx = setTimeout((() => {
            Kx.matches("playing") && this.play(this.getCurrentTime()), Hx = -1, vx()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const xx = [];
        for (const Ex of this.service.state.context.events)
          if (Ex.type === nB.IncrementalSnapshot && Ex.data.source === wB.CanvasMutation) {
            xx.push(this.deserializeAndPreloadCanvasEvents(Ex.data, Ex));
            ("commands" in Ex.data ? Ex.data.commands : [Ex.data]).forEach((xx => {
              this.preloadImages(xx, Ex)
            }))
          } return Promise.all(xx)
      }
      preloadImages(xx, Ex) {
        if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(Ex)) {
          const xx = document.createElement("canvas"),
            Ex = xx.getContext("2d"),
            Hx = null == Ex ? void 0 : Ex.createImageData(xx.width, xx.height);
          null == Ex || Ex.putImageData(Hx, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(xx, Ex) {
        if (!this.canvasEventMap.has(Ex)) {
          const Hx = {
            isUnchanged: !0
          };
          if ("commands" in xx) {
            const Kx = await Promise.all(xx.commands.map((async xx => {
              const Ex = await Promise.all(xx.args.map(Co(this.imageMap, null, Hx)));
              return {
                ...xx,
                args: Ex
              }
            })));
            !1 === Hx.isUnchanged && this.canvasEventMap.set(Ex, {
              ...xx,
              commands: Kx
            })
          } else {
            const Kx = await Promise.all(xx.args.map(Co(this.imageMap, null, Hx)));
            !1 === Hx.isUnchanged && this.canvasEventMap.set(Ex, {
              ...xx,
              args: Kx
            })
          }
        }
      }
      applyIncremental(xx, Ex) {
        var Hx, Kx, rx;
        const {
          data: vx
        } = xx;
        switch (vx.source) {
          case wB.Mutation:
            try {
              this.applyMutation(vx, Ex)
            } catch (Bx) {
              this.warn(`Exception in mutation ${Bx.message||Bx}`, vx)
            }
            break;
          case wB.Drag:
          case wB.TouchMove:
          case wB.MouseMove:
            if (Ex) {
              const xx = vx.positions[vx.positions.length - 1];
              this.mousePos = {
                x: xx.x,
                y: xx.y,
                id: xx.id,
                debugData: vx
              }
            } else vx.positions.forEach((Hx => {
              const Kx = {
                doAction: () => {
                  this.moveAndHover(Hx.x, Hx.y, Hx.id, Ex, vx)
                },
                delay: Hx.timeOffset + xx.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Kx)
            })), this.timer.addAction({
              doAction() {},
              delay: xx.delay - (null == (Hx = vx.positions[0]) ? void 0 : Hx.timeOffset)
            });
            break;
          case wB.MouseInteraction: {
            if (-1 === vx.id) break;
            const xx = new Event(wx(DB[vx.type])),
              Hx = this.mirror.HJ(vx.id);
            if (!Hx) return this.debugNodeNotFound(vx, vx.id);
            this.emitter.emit(gB.MouseInteraction, {
              type: vx.type,
              target: Hx
            });
            const {
              triggerFocus: Kx
            } = this.config;
            switch (vx.type) {
              case DB.Blur:
                "blur" in Hx && Hx.blur();
                break;
              case DB.Focus:
                Kx && Hx.focus && Hx.focus({
                  preventScroll: !0
                });
                break;
              case DB.Click:
              case DB.TouchStart:
              case DB.TouchEnd:
              case DB.MouseDown:
              case DB.MouseUp:
                Ex ? (vx.type === DB.TouchStart ? this.touchActive = !0 : vx.type === DB.TouchEnd && (this.touchActive = !1), vx.type === DB.MouseDown ? this.lastMouseDownEvent = [Hx, xx] : vx.type === DB.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: vx.x || 0,
                  y: vx.y || 0,
                  id: vx.id,
                  debugData: vx
                }) : (vx.type === DB.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(vx.x || 0, vx.y || 0, vx.id, Ex, vx), vx.type === DB.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : vx.type === DB.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : vx.type === DB.TouchEnd ? this.mouse.classList.remove("touch-active") : Hx.dispatchEvent(xx));
                break;
              case DB.TouchCancel:
                Ex ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Hx.dispatchEvent(xx)
            }
            break
          }
          case wB.Scroll:
            if (-1 === vx.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.HJ(vx.id);
              if (!xx) return this.debugNodeNotFound(vx, vx.id);
              xx.scrollData = vx;
              break
            }
            this.applyScroll(vx, Ex);
            break;
          case wB.ViewportResize:
            this.emitter.emit(gB.Resize, {
              width: vx.width,
              height: vx.height
            });
            break;
          case wB.Input:
            if (-1 === vx.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.HJ(vx.id);
              if (!xx) return this.debugNodeNotFound(vx, vx.id);
              xx.inputData = vx;
              break
            }
            this.applyInput(vx);
            break;
          case wB.MediaInteraction: {
            const Ex = this.usingVirtualDom ? this.virtualDom.mirror.HJ(vx.id) : this.mirror.HJ(vx.id);
            if (!Ex) return this.debugNodeNotFound(vx, vx.id);
            const Hx = Ex,
              {
                events: Kx
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Hx,
              timeOffset: xx.timestamp - Kx[0].timestamp,
              mutation: vx
            });
            break
          }
          case wB.StyleSheetRule:
          case wB.StyleDeclaration:
            this.usingVirtualDom ? vx.styleId ? this.constructedStyleMutations.push(vx) : vx.id && (null == (Kx = this.virtualDom.mirror.HJ(vx.id)) || Kx.rules.push(vx)) : this.applyStyleSheetMutation(vx);
            break;
          case wB.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Ex = this.virtualDom.mirror.HJ(vx.id);
              if (!Ex) return this.debugNodeNotFound(vx, vx.id);
              Ex.canvasMutations.push({
                event: xx,
                mutation: vx
              })
            } else {
              const Ex = this.mirror.HJ(vx.id);
              if (!Ex) return this.debugNodeNotFound(vx, vx.id);
              Ef({
                event: xx,
                mutation: vx,
                target: Ex,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case wB.Font:
            try {
              const xx = new FontFace(vx.family, vx.buffer ? new Uint8Array(JSON.parse(vx.fontSource)) : vx.fontSource, vx.descriptors);
              null == (rx = this.iframe.contentDocument) || rx.fonts.add(xx)
            } catch (Bx) {
              this.warn(Bx)
            }
            break;
          case wB.Selection:
            if (Ex) {
              this.lastSelectionData = vx;
              break
            }
            this.applySelection(vx);
            break;
          case wB.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(vx) : this.applyAdoptedStyleSheet(vx)
        }
      }
      applyMutation(xx, Ex) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Ex && (this.usingVirtualDom = !0, Vv(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const fx in this.legacy_missingNodeRetryMap) try {
            const xx = this.legacy_missingNodeRetryMap[fx],
              Ex = gv(xx.node, this.virtualDom, this.mirror);
            Ex && (xx.node = Ex)
          } catch (ox) {
            this.warn(ox)
          }
        const Hx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        xx.removes = xx.removes.filter((Ex => !!Hx.HJ(Ex.id) || (this.warnNodeNotFound(xx, Ex.id), !1))), xx.removes.forEach((Ex => {
          var Kx;
          const rx = Hx.HJ(Ex.id);
          if (!rx) return;
          let vx = Hx.HJ(Ex.parentId);
          if (!vx) return this.warnNodeNotFound(xx, Ex.parentId);
          if (Ex.isShadow && dB(vx) && (vx = vx.shadowRoot), Hx.removeNodeFromMap(rx), vx) try {
            vx.removeChild(rx), this.usingVirtualDom && "#text" === rx.nodeName && "STYLE" === vx.nodeName && (null == (Kx = vx.rules) ? void 0 : Kx.length) > 0 && (vx.rules = [])
          } catch (ox) {
            if (!(ox instanceof DOMException)) throw ox;
            this.warn("parent could not remove child in mutation", vx, rx, xx)
          }
        }));
        const Kx = {
            ...this.legacy_missingNodeRetryMap
          },
          rx = [],
          vx = xx => {
            var Ex, vx;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Bx = Hx.HJ(xx.parentId);
            if (!Bx) return xx.node.type === VB.Document ? this.newDocumentQueue.push(xx) : rx.push(xx);
            xx.node.isShadow && (dB(Bx) || Bx.attachShadow({
              mode: "open"
            }), Bx = Bx.shadowRoot);
            let ox = null,
              fx = null;
            if (xx.previousId && (ox = Hx.HJ(xx.previousId)), xx.nextId && (fx = Hx.HJ(xx.nextId)), (xx => {
                let Ex = null;
                return xx.nextId && (Ex = Hx.HJ(xx.nextId)), null !== xx.nextId && void 0 !== xx.nextId && -1 !== xx.nextId && !Ex
              })(xx)) return rx.push(xx);
            if (xx.node.rootId && !Hx.HJ(xx.node.rootId)) return;
            const cx = xx.node.rootId ? Hx.HJ(xx.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (jB(Bx, Hx)) return void this.attachDocumentToIframe(xx, Bx);
            const Tx = (xx, Ex) => {
                if (!this.usingVirtualDom) {
                  Kf(xx);
                  for (const Hx of this.config.plugins || []) Hx.onBuild && Hx.onBuild(xx, {
                    id: Ex,
                    replayer: this
                  })
                }
              },
              px = KK(xx.node, {
                doc: cx,
                mirror: Hx,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Tx
              });
            if (-1 === xx.previousId || -1 === xx.nextId) return void(Kx[xx.node.id] = {
              node: px,
              mutation: xx
            });
            const hx = Hx.getMeta(Bx);
            if (hx && hx.type === VB.Element && xx.node.type === VB.Text) {
              const xx = Array.isArray(Bx.childNodes) ? Bx.childNodes : Array.from(Bx.childNodes);
              if ("textarea" === hx.tagName)
                for (const Ex of xx) Ex.nodeType === Bx.TEXT_NODE && Bx.removeChild(Ex);
              else if ("style" === hx.tagName && 1 === xx.length)
                for (const Ex of xx) Ex.nodeType !== Bx.TEXT_NODE || Hx.hasNode(Ex) || (px.textContent = Ex.textContent, Bx.removeChild(Ex))
            } else if ((null == hx ? void 0 : hx.type) === VB.Document) {
              const Hx = Bx;
              xx.node.type === VB.DocumentType && (null == (Ex = Hx.childNodes[0]) ? void 0 : Ex.nodeType) === Node.DOCUMENT_TYPE_NODE && Hx.removeChild(Hx.childNodes[0]), "HTML" === px.nodeName && Hx.documentElement && Hx.removeChild(Hx.documentElement)
            }
            if (ox && ox.nextSibling && ox.nextSibling.parentNode ? Bx.insertBefore(px, ox.nextSibling) : fx && fx.parentNode ? Bx.contains(fx) ? Bx.insertBefore(px, fx) : Bx.insertBefore(px, null) : Bx.appendChild(px), Tx(px, xx.node.id), this.usingVirtualDom && "#text" === px.nodeName && "STYLE" === Bx.nodeName && (null == (vx = Bx.rules) ? void 0 : vx.length) > 0 && (Bx.rules = []), jB(px, this.mirror)) {
              const xx = this.mirror.getId(px),
                Ex = this.newDocumentQueue.find((Ex => Ex.parentId === xx));
              Ex && (this.attachDocumentToIframe(Ex, px), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Ex)))
            }(xx.previousId || xx.nextId) && this.legacy_resolveMissingNode(Kx, Bx, px, xx)
          };
        xx.adds.forEach((xx => {
          vx(xx)
        }));
        const Bx = Date.now();
        for (; rx.length;) {
          const xx = PB(rx);
          if (rx.length = 0, Date.now() - Bx > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", xx);
            break
          }
          for (const Ex of xx) {
            Hx.HJ(Ex.value.parentId) ? ZB(Ex, (xx => {
              vx(xx)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Ex)
          }
        }
        Object.keys(Kx).length && Object.assign(this.legacy_missingNodeRetryMap, Kx), aB(xx.texts).forEach((Ex => {
          var Kx;
          const rx = Hx.HJ(Ex.id);
          if (!rx) {
            if (xx.removes.find((xx => xx.id === Ex.id))) return;
            return this.warnNodeNotFound(xx, Ex.id)
          }
          const vx = rx.parentElement;
          if (Ex.value && vx && "STYLE" === vx.tagName ? rx.textContent = zH(Ex.value, this.cache) : rx.textContent = Ex.value, this.usingVirtualDom) {
            const xx = rx.parentNode;
            (null == (Kx = null == xx ? void 0 : xx.rules) ? void 0 : Kx.length) > 0 && (xx.rules = [])
          }
        })), xx.attributes.forEach((Ex => {
          var Kx;
          const rx = Hx.HJ(Ex.id);
          if (!rx) {
            if (xx.removes.find((xx => xx.id === Ex.id))) return;
            return this.warnNodeNotFound(xx, Ex.id)
          }
          for (const xx in Ex.attributes)
            if ("string" === typeof xx) {
              const Bx = Ex.attributes[xx];
              if (null === Bx) rx.removeAttribute(xx), "open" === xx && rf(rx, Ex);
              else if ("string" === typeof Bx) try {
                if ("_cssText" === xx && ("LINK" === rx.nodeName || "STYLE" === rx.nodeName)) try {
                  const xx = Hx.getMeta(rx),
                    Kx = KK({
                      ...xx,
                      attributes: {
                        ...xx.attributes,
                        ...Ex.attributes
                      }
                    }, {
                      doc: rx.ownerDocument,
                      mirror: Hx,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(xx.attributes, Ex.attributes);
                  const vx = rx.nextSibling,
                    Bx = rx.parentNode;
                  if (Kx && Bx) {
                    Bx.removeChild(rx), Bx.insertBefore(Kx, vx), Hx.replace(Ex.id, Kx);
                    break
                  }
                } catch (vx) {}
                if ("value" === xx && "TEXTAREA" === rx.nodeName) {
                  const xx = rx;
                  xx.childNodes.forEach((Ex => xx.removeChild(Ex)));
                  const Ex = null == (Kx = rx.ownerDocument) ? void 0 : Kx.createTextNode(Bx);
                  Ex && xx.appendChild(Ex)
                } else rx.setAttribute(xx, Bx);
                "rr_open_mode" === xx && "DIALOG" === rx.nodeName && Kf(rx, Ex)
              } catch (ox) {
                this.warn("An error occurred may due to the checkout feature.", ox)
              } else if ("style" === xx) {
                const xx = Bx,
                  Ex = rx;
                for (const Hx in xx)
                  if (!1 === xx[Hx]) Ex.style.removeProperty(Hx);
                  else if (xx[Hx] instanceof Array) {
                  const Kx = xx[Hx];
                  Ex.style.setProperty(Hx, Kx[0], Kx[1])
                } else {
                  const Kx = xx[Hx];
                  Ex.style.setProperty(Hx, Kx)
                }
              }
            }
        }))
      }
      applyScroll(xx, Ex) {
        var Hx, Kx;
        const rx = this.mirror.HJ(xx.id);
        if (!rx) return this.debugNodeNotFound(xx, xx.id);
        const vx = this.mirror.getMeta(rx);
        if (rx === this.iframe.contentDocument) null == (Hx = this.iframe.contentWindow) || Hx.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: Ex ? "auto" : "smooth"
        });
        else if ((null == vx ? void 0 : vx.type) === VB.Document) null == (Kx = rx.defaultView) || Kx.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: Ex ? "auto" : "smooth"
        });
        else try {
          rx.scrollTo({
            top: xx.y,
            left: xx.x,
            behavior: Ex ? "auto" : "smooth"
          })
        } catch (Bx) {}
      }
      applyInput(xx) {
        const Ex = this.mirror.HJ(xx.id);
        if (!Ex) return this.debugNodeNotFound(xx, xx.id);
        try {
          Ex.checked = xx.isChecked, Ex.value = xx.text
        } catch (Hx) {}
      }
      applySelection(xx) {
        try {
          const Ex = new Set,
            Hx = xx.Ph.map((xx => {
              let {
                start: Hx,
                startOffset: Kx,
                end: rx,
                endOffset: vx
              } = xx;
              const Bx = this.mirror.HJ(Hx),
                ox = this.mirror.HJ(rx);
              if (!Bx || !ox) return;
              const fx = new Range;
              fx.setStart(Bx, Kx), fx.setEnd(ox, vx);
              const cx = Bx.ownerDocument,
                Tx = null == cx ? void 0 : cx.getSelection();
              return Tx && Ex.add(Tx), {
                range: fx,
                selection: Tx
              }
            }));
          Ex.forEach((xx => xx.removeAllRanges())), Hx.forEach((xx => {
            var Ex;
            return xx && (null == (Ex = xx.selection) ? void 0 : Ex.addRange(xx.range))
          }))
        } catch (Ex) {}
      }
      applyStyleSheetMutation(xx) {
        var Ex;
        let Hx = null;
        xx.styleId ? Hx = this.styleMirror.getStyle(xx.styleId) : xx.id && (Hx = (null == (Ex = this.mirror.HJ(xx.id)) ? void 0 : Ex.sheet) || null), Hx && (xx.source === wB.StyleSheetRule ? this.applyStyleSheetRule(xx, Hx) : xx.source === wB.StyleDeclaration && this.applyStyleDeclaration(xx, Hx))
      }
      applyStyleSheetRule(xx, Ex) {
        var Hx, Kx, rx, vx;
        if (null == (Hx = xx.adds) || Hx.forEach((xx => {
            let {
              rule: Hx,
              index: Kx
            } = xx;
            try {
              if (Array.isArray(Kx)) {
                const {
                  positions: xx,
                  index: rx
                } = uB(Kx), vx = GB(Ex.cssRules, xx);
                null == vx || vx.insertRule(Hx, rx)
              } else {
                const xx = void 0 === Kx ? void 0 : Math.min(Kx, Ex.cssRules.length);
                null == Ex || Ex.insertRule(Hx, xx)
              }
            } catch (rx) {}
          })), null == (Kx = xx.removes) || Kx.forEach((xx => {
            let {
              index: Hx
            } = xx;
            try {
              if (Array.isArray(Hx)) {
                const {
                  positions: xx,
                  index: Kx
                } = uB(Hx), rx = GB(Ex.cssRules, xx);
                null == rx || rx.deleteRule(Kx || 0)
              } else null == Ex || Ex.deleteRule(Hx)
            } catch (Kx) {}
          })), "string" === typeof xx.replace) try {
          null == (rx = Ex.replace) || rx.call(Ex, xx.replace)
        } catch (Bx) {}
        if ("string" === typeof xx.replaceSync) try {
          null == (vx = Ex.replaceSync) || vx.call(Ex, xx.replaceSync)
        } catch (Bx) {}
      }
      applyStyleDeclaration(xx, Ex) {
        if (xx.set) {
          const Hx = GB(Ex.rules, xx.index);
          (null == Hx ? void 0 : Hx.style) && Hx.style.setProperty(xx.set.property, xx.set.value, xx.set.priority)
        }
        if (xx.remove) {
          const Hx = GB(Ex.rules, xx.index);
          (null == Hx ? void 0 : Hx.style) && Hx.style.removeProperty(xx.remove.property)
        }
      }
      applyAdoptedStyleSheet(xx) {
        var Ex;
        const Hx = this.mirror.HJ(xx.id);
        if (!Hx) return;
        null == (Ex = xx.styles) || Ex.forEach((xx => {
          var Ex;
          let Kx = null,
            rx = null;
          if (dB(Hx) ? rx = (null == (Ex = Hx.ownerDocument) ? void 0 : Ex.defaultView) || null : "#document" === Hx.nodeName && (rx = Hx.defaultView), rx) try {
            Kx = new rx.CSSStyleSheet, this.styleMirror.add(Kx, xx.styleId), this.applyStyleSheetRule({
              source: wB.StyleSheetRule,
              adds: xx.rules
            }, Kx)
          } catch (vx) {}
        }));
        let Kx = 0;
        const rx = (xx, Ex) => {
          const Hx = Ex.map((xx => this.styleMirror.getStyle(xx))).filter((xx => null !== xx));
          dB(xx) ? xx.shadowRoot.adoptedStyleSheets = Hx : "#document" === xx.nodeName && (xx.adoptedStyleSheets = Hx), Hx.length !== Ex.length && Kx < 10 && (setTimeout((() => rx(xx, Ex)), 0 + 100 * Kx), Kx++)
        };
        rx(Hx, xx.styleIds)
      }
      legacy_resolveMissingNode(xx, Ex, Hx, Kx) {
        const {
          previousId: rx,
          nextId: vx
        } = Kx, Bx = rx && xx[rx], ox = vx && xx[vx];
        if (Bx) {
          const {
            node: Kx,
            mutation: rx
          } = Bx;
          Ex.insertBefore(Kx, Hx), delete xx[rx.node.id], delete this.legacy_missingNodeRetryMap[rx.node.id], (rx.previousId || rx.nextId) && this.legacy_resolveMissingNode(xx, Ex, Kx, rx)
        }
        if (ox) {
          const {
            node: Kx,
            mutation: rx
          } = ox;
          Ex.insertBefore(Kx, Hx.nextSibling), delete xx[rx.node.id], delete this.legacy_missingNodeRetryMap[rx.node.id], (rx.previousId || rx.nextId) && this.legacy_resolveMissingNode(xx, Ex, Kx, rx)
        }
      }
      moveAndHover(xx, Ex, Hx, Kx, rx) {
        const vx = this.mirror.HJ(Hx);
        if (!vx) return this.debugNodeNotFound(rx, Hx);
        const Bx = SB(vx, this.iframe),
          ox = xx * Bx.absoluteScale + Bx.x,
          fx = Ex * Bx.absoluteScale + Bx.y;
        this.mouse.style.left = `${ox}px`, this.mouse.style.top = `${fx}px`, Kx || this.drawMouseTail({
          x: ox,
          y: fx
        }), this.hoverElements(vx)
      }
      drawMouseTail(xx) {
        if (!this.mouseTail) return;
        const {
          lineCap: Ex,
          lineWidth: Hx,
          strokeStyle: Kx,
          duration: rx
        } = !0 === this.config.mouseTail ? of : Object.assign({}, of, this.config.mouseTail), vx = () => {
          if (!this.mouseTail) return;
          const xx = this.mouseTail.getContext("2d");
          xx && this.tailPositions.length && (xx.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), xx.beginPath(), xx.lineWidth = Hx, xx.lineCap = Ex, xx.strokeStyle = Kx, xx.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Ex => xx.lineTo(Ex.x, Ex.y))), xx.stroke())
        };
        this.tailPositions.push(xx), vx(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Ex => Ex !== xx)), vx()
        }), rx / this.speedService.state.context.timer.speed)
      }
      hoverElements(xx) {
        var Ex;
        null == (Ex = this.lastHoveredRootNode || this.iframe.contentDocument) || Ex.querySelectorAll(".\\:hover").forEach((xx => {
          xx.classList.remove(":hover")
        })), this.lastHoveredRootNode = xx.getRootNode();
        let Hx = xx;
        for (; Hx;) Hx.classList && Hx.classList.add(":hover"), Hx = Hx.parentElement
      }
      isUserInteraction(xx) {
        return xx.type === nB.IncrementalSnapshot && (xx.data.source > wB.Mutation && xx.data.source <= wB.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(gB.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(xx, Ex) {
        this.warn(`Node with id '${Ex}' not found. `, xx)
      }
      warnCanvasMutationFailed(xx, Ex) {
        this.warn("Has error on canvas update", Ex, "canvas mutation:", xx)
      }
      debugNodeNotFound(xx, Ex) {
        this.debug(`Node with id '${Ex}' not found. `, xx)
      }
      warn() {
        if (this.config.showWarning) {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.config.logger.warn(Bf, ...Ex)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.config.logger.log(Bf, ...Ex)
        }
      }
    }
    const {
      addCustomEvent: pf
    } = wo, {
      freezePage: hf
    } = wo, {
      takeFullSnapshot: Pf
    } = wo
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);