/*! For license information please see 0b7cto.334.b669875c.chunk.js.LICENSE.txt */
export const id = 334;
export const ids = [334];
export const modules = {
  44589: (xx, px, gx) => {
    gx.d(px, {
      b: () => Hb,
      c: () => Bb,
      f: () => eb,
      h: () => ff
    });
    var Zx, Px = Object.defineProperty,
      Ux = (xx, px, gx) => ((xx, px, gx) => px in xx ? Px(xx, px, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gx
      }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx),
      bx = Object.defineProperty,
      Fx = (xx, px, gx) => ((xx, px, gx) => px in xx ? bx(xx, px, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gx
      }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx),
      fx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(fx || {});
    const zx = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      kx = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      sx = {},
      ax = {};

    function wx(xx) {
      if (sx[xx]) return sx[xx];
      const px = globalThis[xx],
        gx = px.prototype,
        Zx = xx in zx ? zx[xx] : void 0,
        Px = Boolean(Zx && Zx.every((xx => {
          var px, Zx;
          return Boolean(null == (Zx = null == (px = Object.getOwnPropertyDescriptor(gx, xx)) ? void 0 : px.get) ? void 0 : Zx.toString().includes("[native code]"))
        }))),
        Ux = xx in kx ? kx[xx] : void 0,
        bx = Boolean(Ux && Ux.every((xx => {
          var px;
          return "function" === typeof gx[xx] && (null == (px = gx[xx]) ? void 0 : px.toString().includes("[native code]"))
        })));
      if (Px && bx && !globalThis.Zone) return sx[xx] = px.prototype, px.prototype;
      try {
        const Zx = document.createElement("iframe");
        Zx.style.display = "none", document.body.appendChild(Zx);
        const Px = Zx.contentWindow;
        if (!Px) return px.prototype;
        const Ux = Px[xx].prototype;
        if (!Ux) return Zx.remove(), gx;
        const bx = navigator.userAgent;
        return bx.includes("Safari") && !bx.includes("Chrome") ? (Zx.classList.add("rr-block"), Zx.setAttribute("__rrwebUntaintedMutationObserver", ""), ax[xx] = () => Zx.remove()) : Zx.remove(), sx[xx] = Ux
      } catch {
        return gx
      }
    }
    const Nx = {};

    function lx(xx, px, gx) {
      var Zx, Px;
      const Ux = null == (Zx = Nx[xx]) ? void 0 : Zx[gx];
      if (Ux) return Ux.call(px);
      const bx = wx(xx),
        Fx = null == (Px = Object.getOwnPropertyDescriptor(bx, gx)) ? void 0 : Px.get;
      return Fx ? ((Nx[xx] || (Nx[xx] = {}))[gx] = Fx, Fx.call(px)) : px[gx]
    }
    const Ix = {};

    function cx(xx, px, gx) {
      const Zx = `${xx}.${String(gx)}`;
      if (Ix[Zx]) return Ix[Zx].bind(px);
      const Px = wx(xx)[gx];
      return "function" !== typeof Px ? px[gx] : (Ix[Zx] = Px, Px.bind(px))
    }
    let vx = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (vx = () => (new Date).getTime());
    const dx = {
      ownerDocument: function(xx) {
        return lx("Node", xx, "ownerDocument")
      },
      childNodes: function(xx) {
        return lx("Node", xx, "childNodes")
      },
      parentNode: function(xx) {
        return lx("Node", xx, "parentNode")
      },
      parentElement: function(xx) {
        return lx("Node", xx, "parentElement")
      },
      textContent: function(xx) {
        return lx("Node", xx, "textContent")
      },
      firstChild: function(xx) {
        return lx("Node", xx, "firstChild")
      },
      lastChild: function(xx) {
        return lx("Node", xx, "lastChild")
      },
      nextSibling: function(xx) {
        return lx("Node", xx, "nextSibling")
      },
      previousSibling: function(xx) {
        return lx("Node", xx, "previousSibling")
      },
      contains: function(xx, px) {
        return cx("Node", xx, "contains")(px)
      },
      getRootNode: function(xx) {
        return cx("Node", xx, "getRootNode")()
      },
      host: function(xx) {
        return xx && "host" in xx ? lx("ShadowRoot", xx, "host") : null
      },
      styleSheets: function(xx) {
        return xx.styleSheets
      },
      shadowRoot: function(xx) {
        return xx && "shadowRoot" in xx ? lx("Element", xx, "shadowRoot") : null
      },
      querySelector: function(xx, px) {
        return lx("Element", xx, "querySelector")(px)
      },
      querySelectorAll: function(xx, px) {
        return lx("Element", xx, "querySelectorAll")(px)
      },
      nowTimestamp: vx,
      mutationObserverCtor: function() {
        return [wx("MutationObserver").constructor, ax.MutationObserver ?? (() => {})]
      },
      patch: function(xx, px, gx) {
        try {
          if (!(px in xx)) return () => {};
          const Zx = xx[px],
            Px = gx(Zx);
          return "function" === typeof Px && (Px.prototype = Px.prototype || {}, Object.defineProperties(Px, {
            __rrweb_original__: {
              enumerable: !1,
              value: Zx
            }
          })), xx[px] = Px, () => {
            xx[px] = Zx
          }
        } catch {
          return () => {}
        }
      }
    };

    function Yx(xx) {
      return xx.nodeType === xx.ELEMENT_NODE
    }

    function qx(xx) {
      const px = xx && "host" in xx && "mode" in xx && dx.host(xx) || null;
      return Boolean(px && "shadowRoot" in px && dx.shadowRoot(px) === xx)
    }

    function hx(xx) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
    }

    function nx(xx) {
      try {
        const gx = xx.rules || xx.cssRules;
        if (!gx) return null;
        let Zx = xx.href;
        !Zx && xx.ownerNode && (Zx = xx.ownerNode.baseURI);
        const Px = Array.from(gx, (xx => ox(xx, Zx))).join("");
        return (px = Px).includes(" background-clip: text;") && !px.includes(" -webkit-background-clip: text;") && (px = px.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), px
      } catch (gx) {
        return null
      }
      var px
    }

    function ox(xx, px) {
      if (function(xx) {
          return "styleSheet" in xx
        }(xx)) {
        let px;
        try {
          px = nx(xx.styleSheet) || function(xx) {
            const {
              cssText: px
            } = xx;
            if (px.split('"').length < 3) return px;
            const gx = ["@import", `url(${JSON.stringify(xx.href)})`];
            return "" === xx.layerName ? gx.push("layer") : xx.layerName && gx.push(`layer(${xx.layerName})`), xx.supportsText && gx.push(`supports(${xx.supportsText})`), xx.media.length && gx.push(xx.media.mediaText), gx.join(" ") + ";"
          }(xx)
        } catch (gx) {
          px = xx.cssText
        }
        return xx.styleSheet.href ? Kx(px, xx.styleSheet.href) : px
      } {
        let gx = xx.cssText;
        return function(xx) {
          return "selectorText" in xx
        }(xx) && xx.selectorText.includes(":") && (gx = function(xx) {
          const px = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return xx.replace(px, "$1\\$2")
        }(gx)), px ? Kx(gx, px) : gx
      }
    }
    class Lx {
      constructor() {
        Fx(this, "idNodeMap", new Map), Fx(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var px;
        if (!xx) return -1;
        return (null == (px = this.getMeta(xx)) ? void 0 : px.id) ?? -1
      }
      VUx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const px = this.getId(xx);
        this.idNodeMap.delete(px), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, px) {
        const gx = px.id;
        this.idNodeMap.set(gx, xx), this.nodeMetaMap.set(xx, px)
      }
      replace(xx, px) {
        const gx = this.VUx(xx);
        if (gx) {
          const xx = this.nodeMetaMap.get(gx);
          xx && this.nodeMetaMap.set(px, xx)
        }
        this.idNodeMap.set(xx, px)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Tx() {
      return new Lx
    }

    function Cx(xx) {
      let {
        element: px,
        maskInputOptions: gx,
        tagName: Zx,
        type: Px,
        value: Ux,
        maskInputFn: bx
      } = xx, Fx = Ux || "";
      const fx = Px && Hx(Px);
      return (gx[Zx.toLowerCase()] || fx && gx[fx]) && (Fx = bx ? bx(Fx, px) : "*".repeat(Fx.length)), Fx
    }

    function Hx(xx) {
      return xx.toLowerCase()
    }
    const Bx = "__rrweb_original__";

    function ex(xx) {
      const px = xx.type;
      return xx.hasAttribute("data-rr-is-password") ? "password" : px ? Hx(px) : null
    }

    function Xx(xx, px) {
      let gx;
      try {
        gx = new URL(xx, px ?? window.location.href)
      } catch (Px) {
        return null
      }
      const Zx = gx.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Zx ? void 0 : Zx[1]) ?? null
    }
    const yx = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Dx = /^(?:[a-z+]+:)?\/\//i,
      Jx = /^www\..*/i,
      Qx = /^(data:)([^,]*),(.*)/i;

    function Kx(xx, px) {
      return (xx || "").replace(yx, ((xx, gx, Zx, Px, Ux, bx) => {
        const Fx = Zx || Ux || bx,
          fx = gx || Px || "";
        if (!Fx) return xx;
        if (Dx.test(Fx) || Jx.test(Fx)) return `url(${fx}${Fx}${fx})`;
        if (Qx.test(Fx)) return `url(${fx}${Fx}${fx})`;
        if ("/" === Fx[0]) return `url(${fx}${function(xx){let px="";return px=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],px=px.split("?")[0],px}(px)+Fx}${fx})`;
        const zx = Fx.split("#")[0],
          kx = Fx.substring(zx.length),
          sx = px.split("#")[0].split("/"),
          ax = zx.split("/");
        sx.pop();
        for (const px of ax) "." !== px && (".." === px ? sx.pop() : sx.push(px));
        return `url(${fx}${sx.join("/")}${kx}${fx})`
      }))
    }
    const Wx = "(?:/\\*[^*]*\\*/)|[\\s;]",
      tx = new RegExp(`${Wx}|\\b(0)px?`, "g"),
      Ox = new RegExp(Wx, "g");

    function Vx(xx) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(Ox, "") : xx.replace(tx, "$1")
    }

    function Mx(xx, px) {
      return function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Zx = Array.from(px.childNodes),
          Px = [];
        let Ux = 0;
        if (Zx.length > 1 && xx && "string" === typeof xx) {
          let px = Vx(xx, gx);
          const bx = px.length / xx.length;
          for (let Fx = 1; Fx < Zx.length; Fx++)
            if (Zx[Fx].textContent && "string" === typeof Zx[Fx].textContent) {
              const fx = Vx(Zx[Fx].textContent, gx),
                zx = 100;
              let kx = 3;
              for (; kx < fx.length && (fx[kx].match(/[a-zA-Z0-9]/) || -1 !== fx.indexOf(fx.substring(0, kx), 1)); kx++);
              for (; kx < fx.length; kx++) {
                let sx = fx.substring(0, kx),
                  ax = px.split(sx),
                  wx = -1;
                if (2 === ax.length) wx = ax[0].length;
                else if (ax.length > 2 && "" === ax[0] && "" !== Zx[Fx - 1].textContent) wx = px.indexOf(sx, 1);
                else if (1 === ax.length) {
                  if (sx = sx.substring(0, sx.length - 1), ax = px.split(sx), ax.length <= 1) return Px.push(xx), Px;
                  kx = zx + 1
                } else kx === fx.length - 1 && (wx = px.indexOf(sx));
                if (ax.length >= 2 && kx > zx) {
                  const xx = Zx[Fx - 1].textContent;
                  if (xx && "string" === typeof xx) {
                    const gx = Vx(xx).length;
                    wx = px.indexOf(sx, gx)
                  } - 1 === wx && (wx = ax[0].length)
                }
                if (-1 !== wx) {
                  let Fx = Math.floor(wx / bx);
                  for (; Fx > 0 && Fx < xx.length;) {
                    if (Ux += 1, Ux > 50 * Zx.length) return Px.push(xx), Px;
                    const fx = Vx(xx.substring(0, Fx), gx);
                    if (fx.length === wx) {
                      Px.push(xx.substring(0, Fx)), xx = xx.substring(Fx), px = px.substring(wx);
                      break
                    }
                    fx.length < wx ? Fx += Math.max(1, Math.floor((wx - fx.length) / bx)) : Fx -= Math.max(1, Math.floor((fx.length - wx) * bx))
                  }
                  break
                }
              }
            }
        }
        return Px.push(xx), Px
      }(xx, px).join("/* rr_split */")
    }
    let Gx = 1;
    const Sx = new RegExp("[^a-z0-9-_:]");

    function ux() {
      return Gx++
    }
    let ix, rx;
    const mx = /^[^ \t\n\r\u000c]+/,
      Ex = /^[, \t\n\r\u000c]+/;
    const jx = new WeakMap;

    function Rx(xx, px) {
      return px && "" !== px.trim() ? xp(xx, px) : px
    }

    function Ax(xx) {
      return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
    }

    function xp(xx, px) {
      let gx = jx.get(xx);
      if (gx || (gx = xx.createElement("a"), jx.set(xx, gx)), px) {
        if (px.startsWith("blob:") || px.startsWith("data:")) return px
      } else px = "";
      return gx.setAttribute("href", px), gx.href
    }

    function pp(xx, px, gx, Zx) {
      return Zx ? "src" === gx || "href" === gx && ("use" !== px || "#" !== Zx[0]) || "xlink:href" === gx && "#" !== Zx[0] || "background" === gx && ["table", "td", "th"].includes(px) ? Rx(xx, Zx) : "srcset" === gx ? function(xx, px) {
        if ("" === px.trim()) return px;
        let gx = 0;

        function Zx(xx) {
          let Zx;
          const Px = xx.exec(px.substring(gx));
          return Px ? (Zx = Px[0], gx += Zx.length, Zx) : ""
        }
        const Px = [];
        for (; Zx(Ex), !(gx >= px.length);) {
          let Ux = Zx(mx);
          if ("," === Ux.slice(-1)) Ux = Rx(xx, Ux.substring(0, Ux.length - 1)), Px.push(Ux);
          else {
            let Zx = "";
            Ux = Rx(xx, Ux);
            let bx = !1;
            for (;;) {
              const xx = px.charAt(gx);
              if ("" === xx) {
                Px.push((Ux + Zx).trim());
                break
              }
              if (bx) ")" === xx && (bx = !1);
              else {
                if ("," === xx) {
                  gx += 1, Px.push((Ux + Zx).trim());
                  break
                }
                "(" === xx && (bx = !0)
              }
              Zx += xx, gx += 1
            }
          }
        }
        return Px.join(", ")
      }(xx, Zx) : "style" === gx ? Kx(Zx, xp(xx)) : "object" === px && "data" === gx ? Rx(xx, Zx) : Zx : Zx
    }

    function gp(xx, px, gx) {
      return ["video", "audio"].includes(xx) && "autoplay" === Hx(px)
    }

    function Zp(xx, px, gx) {
      if (!xx) return !1;
      if (xx.nodeType !== xx.ELEMENT_NODE) return !!gx && Zp(dx.parentNode(xx), px, gx);
      for (let Zx = xx.classList.length; Zx--;) {
        const gx = xx.classList[Zx];
        if (px.test(gx)) return !0
      }
      return !!gx && Zp(dx.parentNode(xx), px, gx)
    }

    function Pp(xx, px, gx, Zx) {
      let Px;
      if (Yx(xx)) {
        if (Px = xx, !dx.childNodes(Px).length) return !1
      } else {
        if (null === dx.parentElement(xx)) return !1;
        Px = dx.parentElement(xx)
      }
      try {
        if ("string" === typeof px) {
          if (Zx) {
            if (Px.closest(`.${px}`)) return !0
          } else if (Px.classList.contains(px)) return !0
        } else if (Zp(Px, px, Zx)) return !0;
        if (gx)
          if (Zx) {
            if (Px.closest(gx)) return !0
          } else if (Px.matches(gx)) return !0
      } catch (Ux) {}
      return !1
    }

    function Up(xx, px) {
      const {
        doc: gx,
        mirror: Zx,
        blockClass: Px,
        blockSelector: Ux,
        needsMask: bx,
        inlineStylesheet: Fx,
        maskInputOptions: zx = {},
        maskTextFn: kx,
        maskInputFn: sx,
        dataURLOptions: ax = {},
        inlineImages: wx,
        recordCanvas: Nx,
        keepIframeSrcFn: lx,
        newlyAddedElement: Ix = !1,
        cssCaptured: cx = !1
      } = px, vx = function(xx, px) {
        if (!px.hasNode(xx)) return;
        const gx = px.getId(xx);
        return 1 === gx ? void 0 : gx
      }(gx, Zx);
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
            type: fx.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: vx
          };
        case xx.ELEMENT_NODE:
          return function(xx, px) {
            const {
              doc: gx,
              blockClass: Zx,
              blockSelector: Px,
              inlineStylesheet: Ux,
              maskInputOptions: bx = {},
              maskInputFn: Fx,
              dataURLOptions: zx = {},
              inlineImages: kx,
              recordCanvas: sx,
              keepIframeSrcFn: ax,
              newlyAddedElement: wx = !1,
              rootId: Nx
            } = px, lx = function(xx, px, gx) {
              try {
                if ("string" === typeof px) {
                  if (xx.classList.contains(px)) return !0
                } else
                  for (let gx = xx.classList.length; gx--;) {
                    const Zx = xx.classList[gx];
                    if (px.test(Zx)) return !0
                  }
                if (gx) return xx.matches(gx)
              } catch (Zx) {}
              return !1
            }(xx, Zx, Px), Ix = function(xx) {
              if (xx instanceof HTMLFormElement) return "form";
              const px = Hx(xx.tagName);
              return Sx.test(px) ? "div" : px
            }(xx);
            let cx = {};
            const vx = xx.attributes.length;
            for (let fx = 0; fx < vx; fx++) {
              const px = xx.attributes[fx];
              gp(Ix, px.name, px.value) || (cx[px.name] = pp(gx, Ix, Hx(px.name), px.value))
            }
            if ("link" === Ix && Ux) {
              const px = Array.from(gx.styleSheets).find((px => px.href === xx.href));
              let Zx = null;
              px && (Zx = nx(px)), Zx && (delete cx.rel, delete cx.href, cx._cssText = Zx)
            }
            if ("style" === Ix && xx.sheet) {
              let px = nx(xx.sheet);
              px && (xx.childNodes.length > 1 && (px = Mx(px, xx)), cx._cssText = px)
            }
            if (["input", "textarea", "select"].includes(Ix)) {
              const px = xx.value,
                gx = xx.checked;
              "radio" !== cx.type && "checkbox" !== cx.type && "submit" !== cx.type && "button" !== cx.type && px ? cx.value = Cx({
                element: xx,
                type: ex(xx),
                tagName: Ix,
                value: px,
                maskInputOptions: bx,
                maskInputFn: Fx
              }) : gx && (cx.checked = gx)
            }
            "option" === Ix && (xx.selected && !bx.select ? cx.selected = !0 : delete cx.selected);
            "dialog" === Ix && xx.open && (cx.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Ix && sx)
              if ("2d" === xx.__context)(function(xx) {
                const px = xx.getContext("2d");
                if (!px) return !0;
                for (let gx = 0; gx < xx.width; gx += 50)
                  for (let Zx = 0; Zx < xx.height; Zx += 50) {
                    const Px = px.getImageData,
                      Ux = Bx in Px ? Px[Bx] : Px;
                    if (new Uint32Array(Ux.call(px, gx, Zx, Math.min(50, xx.width - gx), Math.min(50, xx.height - Zx)).data.buffer).some((xx => 0 !== xx))) return !1
                  }
                return !0
              })(xx) || (cx.rr_dataURL = xx.toDataURL(zx.type, zx.quality));
              else if (!("__context" in xx)) {
              const px = xx.toDataURL(zx.type, zx.quality),
                Zx = gx.createElement("canvas");
              Zx.width = xx.width, Zx.height = xx.height;
              px !== Zx.toDataURL(zx.type, zx.quality) && (cx.rr_dataURL = px)
            }
            if ("img" === Ix && kx) {
              ix || (ix = gx.createElement("canvas"), rx = ix.getContext("2d"));
              const px = xx,
                Zx = px.currentSrc || px.getAttribute("src") || "<unknown-src>",
                Px = px.crossOrigin,
                Ux = () => {
                  px.removeEventListener("load", Ux);
                  try {
                    ix.width = px.naturalWidth, ix.height = px.naturalHeight, rx.drawImage(px, 0, 0), cx.rr_dataURL = ix.toDataURL(zx.type, zx.quality)
                  } catch (xx) {
                    if ("anonymous" !== px.crossOrigin) return px.crossOrigin = "anonymous", void(px.complete && 0 !== px.naturalWidth ? Ux() : px.addEventListener("load", Ux));
                    console.warn(`Cannot inline img src=${Zx}! Error: ${xx}`)
                  }
                  "anonymous" === px.crossOrigin && (Px ? cx.crossOrigin = Px : px.removeAttribute("crossorigin"))
                };
              px.complete && 0 !== px.naturalWidth ? Ux() : px.addEventListener("load", Ux)
            }
            if (["audio", "video"].includes(Ix)) {
              const px = cx;
              px.rr_mediaState = xx.paused ? "paused" : "played", px.rr_mediaCurrentTime = xx.currentTime, px.rr_mediaPlaybackRate = xx.playbackRate, px.rr_mediaMuted = xx.muted, px.rr_mediaLoop = xx.loop, px.rr_mediaVolume = xx.volume
            }
            wx || (xx.scrollLeft && (cx.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (cx.rr_scrollTop = xx.scrollTop));
            if (lx) {
              const {
                width: px,
                height: gx
              } = xx.getBoundingClientRect();
              cx = {
                class: cx.class,
                rr_width: `${px}px`,
                rr_height: `${gx}px`
              }
            }
            "iframe" !== Ix || ax(cx.src) || (xx.contentDocument || (cx.rr_src = cx.src), delete cx.src);
            let dx;
            try {
              customElements.get(Ix) && (dx = !0)
            } catch (Yx) {}
            return {
              type: fx.Element,
              tagName: Ix,
              attributes: cx,
              childNodes: [],
              isSVG: Ax(xx) || void 0,
              needBlock: lx,
              rootId: Nx,
              isCustom: dx
            }
          }(xx, {
            doc: gx,
            blockClass: Px,
            blockSelector: Ux,
            inlineStylesheet: Fx,
            maskInputOptions: zx,
            maskInputFn: sx,
            dataURLOptions: ax,
            inlineImages: wx,
            recordCanvas: Nx,
            keepIframeSrcFn: lx,
            newlyAddedElement: Ix,
            rootId: vx
          });
        case xx.TEXT_NODE:
          return function(xx, px) {
            const {
              needsMask: gx,
              maskTextFn: Zx,
              rootId: Px,
              cssCaptured: Ux
            } = px, bx = dx.parentNode(xx), Fx = bx && bx.tagName;
            let zx = "";
            const kx = "STYLE" === Fx || void 0,
              sx = "SCRIPT" === Fx || void 0;
            sx ? zx = "SCRIPT_PLACEHOLDER" : Ux || (zx = dx.textContent(xx), kx && zx && (zx = Kx(zx, xp(px.doc))));
            !kx && !sx && zx && gx && (zx = Zx ? Zx(zx, dx.parentElement(xx)) : zx.replace(/[\S]/g, "*"));
            return {
              type: fx.Text,
              textContent: zx || "",
              rootId: Px
            }
          }(xx, {
            doc: gx,
            needsMask: bx,
            maskTextFn: kx,
            rootId: vx,
            cssCaptured: cx
          });
        case xx.CDATA_SECTION_NODE:
          return {
            type: fx.CDATA, textContent: "", rootId: vx
          };
        case xx.COMMENT_NODE:
          return {
            type: fx.Comment, textContent: dx.textContent(xx) || "", rootId: vx
          };
        default:
          return !1
      }
    }

    function bp(xx) {
      return void 0 === xx || null === xx ? "" : xx.toLowerCase()
    }

    function Fp(xx) {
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

    function fp(xx, px) {
      const {
        doc: gx,
        mirror: Zx,
        blockClass: Px,
        blockSelector: Ux,
        maskTextClass: bx,
        maskTextSelector: Fx,
        skipChild: zx = !1,
        inlineStylesheet: kx = !0,
        maskInputOptions: sx = {},
        maskTextFn: ax,
        maskInputFn: wx,
        slimDOMOptions: Nx,
        dataURLOptions: lx = {},
        inlineImages: Ix = !1,
        recordCanvas: cx = !1,
        onSerialize: vx,
        onIframeLoad: nx,
        iframeLoadTimeout: ox = 5e3,
        onStylesheetLoad: Lx,
        stylesheetLoadTimeout: Tx = 5e3,
        keepIframeSrcFn: Cx = () => !1,
        newlyAddedElement: Hx = !1,
        cssCaptured: Bx = !1
      } = px;
      let {
        needsMask: ex
      } = px, {
        preserveWhiteSpace: yx = !0
      } = px;
      if (!ex) {
        ex = Pp(xx, bx, Fx, void 0 === ex)
      }
      const Dx = Up(xx, {
        doc: gx,
        mirror: Zx,
        blockClass: Px,
        blockSelector: Ux,
        needsMask: ex,
        inlineStylesheet: kx,
        maskInputOptions: sx,
        maskTextFn: ax,
        maskInputFn: wx,
        dataURLOptions: lx,
        inlineImages: Ix,
        recordCanvas: cx,
        keepIframeSrcFn: Cx,
        newlyAddedElement: Hx,
        cssCaptured: Bx
      });
      if (!Dx) return console.warn(xx, "not serialized"), null;
      let Jx;
      Jx = Zx.hasNode(xx) ? Zx.getId(xx) : function(xx, px) {
        if (px.comment && xx.type === fx.Comment) return !0;
        if (xx.type === fx.Element) {
          if (px.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Xx(xx.attributes.href))) return !0;
          if (px.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (bp(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === bp(xx.attributes.name) || "icon" === bp(xx.attributes.rel) || "apple-touch-icon" === bp(xx.attributes.rel) || "shortcut icon" === bp(xx.attributes.rel)))) return !0;
          if ("meta" === xx.tagName) {
            if (px.headMetaDescKeywords && bp(xx.attributes.name).match(/^description|keywords$/)) return !0;
            if (px.headMetaSocial && (bp(xx.attributes.property).match(/^(og|twitter|fb):/) || bp(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === bp(xx.attributes.name))) return !0;
            if (px.headMetaRobots && ("robots" === bp(xx.attributes.name) || "googlebot" === bp(xx.attributes.name) || "bingbot" === bp(xx.attributes.name))) return !0;
            if (px.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
            if (px.headMetaAuthorship && ("author" === bp(xx.attributes.name) || "generator" === bp(xx.attributes.name) || "framework" === bp(xx.attributes.name) || "publisher" === bp(xx.attributes.name) || "progid" === bp(xx.attributes.name) || bp(xx.attributes.property).match(/^article:/) || bp(xx.attributes.property).match(/^product:/))) return !0;
            if (px.headMetaVerification && ("google-site-verification" === bp(xx.attributes.name) || "yandex-verification" === bp(xx.attributes.name) || "csrf-token" === bp(xx.attributes.name) || "p:domain_verify" === bp(xx.attributes.name) || "verify-v1" === bp(xx.attributes.name) || "verification" === bp(xx.attributes.name) || "shopify-checkout-api-token" === bp(xx.attributes.name))) return !0
          }
        }
        return !1
      }(Dx, Nx) || !yx && Dx.type === fx.Text && !Dx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : ux();
      const Qx = Object.assign(Dx, {
        id: Jx
      });
      if (Zx.add(xx, Qx), -2 === Jx) return null;
      vx && vx(xx);
      let Kx = !zx;
      if (Qx.type === fx.Element) {
        Kx = Kx && !Qx.needBlock, delete Qx.needBlock;
        const px = dx.shadowRoot(xx);
        px && hx(px) && (Qx.isShadowHost = !0)
      }
      if ((Qx.type === fx.Document || Qx.type === fx.Element) && Kx) {
        Nx.headWhitespace && Qx.type === fx.Element && "head" === Qx.tagName && (yx = !1);
        const px = {
          doc: gx,
          mirror: Zx,
          blockClass: Px,
          blockSelector: Ux,
          needsMask: ex,
          maskTextClass: bx,
          maskTextSelector: Fx,
          skipChild: zx,
          inlineStylesheet: kx,
          maskInputOptions: sx,
          maskTextFn: ax,
          maskInputFn: wx,
          slimDOMOptions: Nx,
          dataURLOptions: lx,
          inlineImages: Ix,
          recordCanvas: cx,
          preserveWhiteSpace: yx,
          onSerialize: vx,
          onIframeLoad: nx,
          iframeLoadTimeout: ox,
          onStylesheetLoad: Lx,
          stylesheetLoadTimeout: Tx,
          keepIframeSrcFn: Cx,
          cssCaptured: !1
        };
        if (Qx.type === fx.Element && "textarea" === Qx.tagName && void 0 !== Qx.attributes.value);
        else {
          Qx.type === fx.Element && void 0 !== Qx.attributes._cssText && "string" === typeof Qx.attributes._cssText && (px.cssCaptured = !0);
          for (const gx of Array.from(dx.childNodes(xx))) {
            const xx = fp(gx, px);
            xx && Qx.childNodes.push(xx)
          }
        }
        let qx = null;
        if (Yx(xx) && (qx = dx.shadowRoot(xx)))
          for (const xx of Array.from(dx.childNodes(qx))) {
            const gx = fp(xx, px);
            gx && (hx(qx) && (gx.isShadow = !0), Qx.childNodes.push(gx))
          }
      }
      const Wx = dx.parentNode(xx);
      return Wx && qx(Wx) && hx(Wx) && (Qx.isShadow = !0), Qx.type === fx.Element && "iframe" === Qx.tagName && function(xx, px, gx) {
        const Zx = xx.contentWindow;
        if (!Zx) return;
        let Px, Ux = !1;
        try {
          Px = Zx.document.readyState
        } catch (Fx) {
          return
        }
        if ("complete" !== Px) {
          const Zx = setTimeout((() => {
            Ux || (px(), Ux = !0)
          }), gx);
          return void xx.addEventListener("load", (() => {
            clearTimeout(Zx), Ux = !0, px()
          }))
        }
        const bx = "about:blank";
        if (Zx.location.href !== bx || xx.src === bx || "" === xx.src) return setTimeout(px, 0), xx.addEventListener("load", px);
        xx.addEventListener("load", px)
      }(xx, (() => {
        const px = xx.contentDocument;
        if (px && nx) {
          const gx = fp(px, {
            doc: px,
            mirror: Zx,
            blockClass: Px,
            blockSelector: Ux,
            needsMask: ex,
            maskTextClass: bx,
            maskTextSelector: Fx,
            skipChild: !1,
            inlineStylesheet: kx,
            maskInputOptions: sx,
            maskTextFn: ax,
            maskInputFn: wx,
            slimDOMOptions: Nx,
            dataURLOptions: lx,
            inlineImages: Ix,
            recordCanvas: cx,
            preserveWhiteSpace: yx,
            onSerialize: vx,
            onIframeLoad: nx,
            iframeLoadTimeout: ox,
            onStylesheetLoad: Lx,
            stylesheetLoadTimeout: Tx,
            keepIframeSrcFn: Cx
          });
          gx && nx(xx, gx)
        }
      }), ox), Qx.type === fx.Element && "link" === Qx.tagName && "string" === typeof Qx.attributes.rel && ("stylesheet" === Qx.attributes.rel || "preload" === Qx.attributes.rel && "string" === typeof Qx.attributes.href && "css" === Xx(Qx.attributes.href)) && function(xx, px, gx) {
        let Zx, Px = !1;
        try {
          Zx = xx.sheet
        } catch (bx) {
          return
        }
        if (Zx) return;
        const Ux = setTimeout((() => {
          Px || (px(), Px = !0)
        }), gx);
        xx.addEventListener("load", (() => {
          clearTimeout(Ux), Px = !0, px()
        }))
      }(xx, (() => {
        if (Lx) {
          const px = fp(xx, {
            doc: gx,
            mirror: Zx,
            blockClass: Px,
            blockSelector: Ux,
            needsMask: ex,
            maskTextClass: bx,
            maskTextSelector: Fx,
            skipChild: !1,
            inlineStylesheet: kx,
            maskInputOptions: sx,
            maskTextFn: ax,
            maskInputFn: wx,
            slimDOMOptions: Nx,
            dataURLOptions: lx,
            inlineImages: Ix,
            recordCanvas: cx,
            preserveWhiteSpace: yx,
            onSerialize: vx,
            onIframeLoad: nx,
            iframeLoadTimeout: ox,
            onStylesheetLoad: Lx,
            stylesheetLoadTimeout: Tx,
            keepIframeSrcFn: Cx
          });
          px && Lx(xx, px)
        }
      }), Tx), Qx
    }
    const zp = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      kp = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(xx) {
            xx.params.match(zp) && (xx.params = xx.params.replace(zp, "$1-$2"))
          }
        })
      },
      sp = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const xx = [];
          return {
            Rule: function(px) {
              -1 === xx.indexOf(px) && (xx.push(px), px.selectors.forEach((function(xx) {
                xx.includes(":hover") && (px.selector += ",\n" + xx.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function ap(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function wp(xx) {
      if (xx.__esModule) return xx;
      var px = xx.default;
      if ("function" == typeof px) {
        var gx = function xx() {
          return this instanceof xx ? Reflect.construct(px, arguments, this.constructor) : px.apply(this, arguments)
        };
        gx.prototype = px.prototype
      } else gx = {};
      return Object.defineProperty(gx, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(px) {
        var Zx = Object.getOwnPropertyDescriptor(xx, px);
        Object.defineProperty(gx, px, Zx.get ? Zx : {
          enumerable: !0,
          get: function() {
            return xx[px]
          }
        })
      })), gx
    }
    var Np, lp = {
      exports: {}
    };

    function Ip() {
      if (Np) return lp.exports;
      Np = 1;
      var xx = String,
        px = function() {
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
      return lp.exports = px(), lp.exports.createColors = px, lp.exports
    }
    const cp = wp(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var vp, dp;

    function Yp() {
      if (dp) return vp;
      dp = 1;
      let xx = Ip(),
        px = cp;
      class gx extends Error {
        constructor(xx, px, Zx, Px, Ux, bx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, Ux && (this.file = Ux), Px && (this.source = Px), bx && (this.plugin = bx), "undefined" !== typeof px && "undefined" !== typeof Zx && ("number" === typeof px ? (this.line = px, this.column = Zx) : (this.line = px.line, this.column = px.column, this.endLine = Zx.line, this.endColumn = Zx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, gx)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(gx) {
          if (!this.source) return "";
          let Zx = this.source;
          null == gx && (gx = xx.isColorSupported), px && gx && (Zx = px(Zx));
          let Px, Ux, bx = Zx.split(/\r?\n/),
            Fx = Math.max(this.line - 3, 0),
            fx = Math.min(this.line + 2, bx.length),
            zx = String(fx).length;
          if (gx) {
            let {
              bold: px,
              gray: gx,
              red: Zx
            } = xx.createColors(!0);
            Px = xx => px(Zx(xx)), Ux = xx => gx(xx)
          } else Px = Ux = xx => xx;
          return bx.slice(Fx, fx).map(((xx, px) => {
            let gx = Fx + 1 + px,
              Zx = " " + (" " + gx).slice(-zx) + " | ";
            if (gx === this.line) {
              let px = Ux(Zx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Px(">") + Ux(Zx) + xx + "\n " + px + Px("^")
            }
            return " " + Ux(Zx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return vp = gx, gx.default = gx, vp
    }
    var qp, hp, np, op, Lp, Tp, Cp, Hp, Bp, ep, Xp, yp, Dp, Jp, Qp, Kp, Wp, tp, Op, Vp, Mp, Gp, Sp, ip, rp, mp, Ep, jp, Rp, Ap, xg, pg, gg, Zg, Pg, Ug, bg, Fg, fg, zg, kg, sg, ag, wg, Ng, lg, Ig, cg, vg, dg, Yg, qg, hg, ng = {};

    function og() {
      return qp || (qp = 1, ng.isClean = Symbol("isClean"), ng.my = Symbol("my")), ng
    }

    function Lg() {
      if (np) return hp;
      np = 1;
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
      class px {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, px) {
          let gx = "@" + xx.name,
            Zx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? gx += xx.raws.afterName : Zx && (gx += " "), xx.nodes) this.block(xx, gx + Zx);
          else {
            let Px = (xx.raws.between || "") + (px ? ";" : "");
            this.builder(gx + Zx + Px, xx)
          }
        }
        beforeAfter(xx, px) {
          let gx;
          gx = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === px ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let Zx = xx.parent,
            Px = 0;
          for (; Zx && "root" !== Zx.type;) Px += 1, Zx = Zx.parent;
          if (gx.includes("\n")) {
            let px = this.raw(xx, null, "indent");
            if (px.length)
              for (let xx = 0; xx < Px; xx++) gx += px
          }
          return gx
        }
        block(xx, px) {
          let gx, Zx = this.raw(xx, "between", "beforeOpen");
          this.builder(px + Zx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), gx = this.raw(xx, "after")) : gx = this.raw(xx, "after", "emptyBody"), gx && this.builder(gx), this.builder("}", xx, "end")
        }
        body(xx) {
          let px = xx.nodes.length - 1;
          for (; px > 0 && "comment" === xx.nodes[px].type;) px -= 1;
          let gx = this.raw(xx, "semicolon");
          for (let Zx = 0; Zx < xx.nodes.length; Zx++) {
            let Px = xx.nodes[Zx],
              Ux = this.raw(Px, "before");
            Ux && this.builder(Ux), this.stringify(Px, px !== Zx || gx)
          }
        }
        comment(xx) {
          let px = this.raw(xx, "left", "commentLeft"),
            gx = this.raw(xx, "right", "commentRight");
          this.builder("/*" + px + xx.text + gx + "*/", xx)
        }
        decl(xx, px) {
          let gx = this.raw(xx, "between", "colon"),
            Zx = xx.prop + gx + this.rawValue(xx, "value");
          xx.important && (Zx += xx.raws.important || " !important"), px && (Zx += ";"), this.builder(Zx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(px, gx, Zx) {
          let Px;
          if (Zx || (Zx = gx), gx && (Px = px.raws[gx], "undefined" !== typeof Px)) return Px;
          let Ux = px.parent;
          if ("before" === Zx) {
            if (!Ux || "root" === Ux.type && Ux.first === px) return "";
            if (Ux && "document" === Ux.type) return ""
          }
          if (!Ux) return xx[Zx];
          let bx = px.root();
          if (bx.rawCache || (bx.rawCache = {}), "undefined" !== typeof bx.rawCache[Zx]) return bx.rawCache[Zx];
          if ("before" === Zx || "after" === Zx) return this.beforeAfter(px, Zx);
          {
            let xx = "raw" + ((Fx = Zx)[0].toUpperCase() + Fx.slice(1));
            this[xx] ? Px = this[xx](bx, px) : bx.walk((xx => {
              if (Px = xx.raws[gx], "undefined" !== typeof Px) return !1
            }))
          }
          var Fx;
          return "undefined" === typeof Px && (Px = xx[Zx]), bx.rawCache[Zx] = Px, Px
        }
        rawBeforeClose(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return px = xx.raws.after, px.includes("\n") && (px = px.replace(/[^\n]+$/, "")), !1
          })), px && (px = px.replace(/\S/g, "")), px
        }
        rawBeforeComment(xx, px) {
          let gx;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return gx = xx.raws.before, gx.includes("\n") && (gx = gx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gx ? gx = this.raw(px, null, "beforeDecl") : gx && (gx = gx.replace(/\S/g, "")), gx
        }
        rawBeforeDecl(xx, px) {
          let gx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return gx = xx.raws.before, gx.includes("\n") && (gx = gx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gx ? gx = this.raw(px, null, "beforeRule") : gx && (gx = gx.replace(/\S/g, "")), gx
        }
        rawBeforeOpen(xx) {
          let px;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (px = xx.raws.between, "undefined" !== typeof px)) return !1
          })), px
        }
        rawBeforeRule(xx) {
          let px;
          return xx.walk((gx => {
            if (gx.nodes && (gx.parent !== xx || xx.first !== gx) && "undefined" !== typeof gx.raws.before) return px = gx.raws.before, px.includes("\n") && (px = px.replace(/[^\n]+$/, "")), !1
          })), px && (px = px.replace(/\S/g, "")), px
        }
        rawColon(xx) {
          let px;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return px = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), px
        }
        rawEmptyBody(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (px = xx.raws.after, "undefined" !== typeof px)) return !1
          })), px
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let px;
          return xx.walk((gx => {
            let Zx = gx.parent;
            if (Zx && Zx !== xx && Zx.parent && Zx.parent === xx && "undefined" !== typeof gx.raws.before) {
              let xx = gx.raws.before.split("\n");
              return px = xx[xx.length - 1], px = px.replace(/\S/g, ""), !1
            }
          })), px
        }
        rawSemicolon(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (px = xx.raws.semicolon, "undefined" !== typeof px)) return !1
          })), px
        }
        rawValue(xx, px) {
          let gx = xx[px],
            Zx = xx.raws[px];
          return Zx && Zx.value === gx ? Zx.raw : gx
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, px) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, px)
        }
      }
      return hp = px, px.default = px, hp
    }

    function Tg() {
      if (Lp) return op;
      Lp = 1;
      let xx = Lg();

      function px(px, gx) {
        new xx(gx).stringify(px)
      }
      return op = px, px.default = px, op
    }

    function Cg() {
      if (Cp) return Tp;
      Cp = 1;
      let {
        isClean: xx,
        my: px
      } = og(), gx = Yp(), Zx = Lg(), Px = Tg();

      function Ux(xx, px) {
        let gx = new xx.constructor;
        for (let Zx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, Zx)) continue;
          if ("proxyCache" === Zx) continue;
          let Px = xx[Zx],
            bx = typeof Px;
          "parent" === Zx && "object" === bx ? px && (gx[Zx] = px) : "source" === Zx ? gx[Zx] = Px : Array.isArray(Px) ? gx[Zx] = Px.map((xx => Ux(xx, gx))) : ("object" === bx && null !== Px && (Px = Ux(Px)), gx[Zx] = Px)
        }
        return gx
      }
      class bx {
        constructor() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[px] = !0;
          for (let xx in gx)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let px of gx[xx]) "function" === typeof px.clone ? this.append(px.clone()) : this.append(px)
            } else this[xx] = gx[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let px = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${px.input.from}:${px.start.line}:${px.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let px in xx) this[px] = xx[px];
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
            px = Ux(this);
          for (let gx in xx) px[gx] = xx[gx];
          return px
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            px = this.clone(xx);
          return this.parent.insertAfter(this, px), px
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            px = this.clone(xx);
          return this.parent.insertBefore(this, px), px
        }
        error(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: gx,
              start: Zx
            } = this.rangeBy(px);
            return this.source.input.error(xx, {
              column: Zx.column,
              line: Zx.line
            }, {
              column: gx.column,
              line: gx.line
            }, px)
          }
          return new gx(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, px) => "proxyOf" === px ? xx : "root" === px ? () => xx.root().toProxy() : xx[px],
            set: (xx, px, gx) => (xx[px] === gx || (xx[px] = gx, "prop" !== px && "value" !== px && "name" !== px && "params" !== px && "important" !== px && "text" !== px || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let px = this;
            for (; px = px.parent;) px[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, px) {
          let gx = this.source.start;
          if (xx.index) gx = this.positionInside(xx.index, px);
          else if (xx.word) {
            let Zx = (px = this.toString()).indexOf(xx.word); - 1 !== Zx && (gx = this.positionInside(Zx, px))
          }
          return gx
        }
        positionInside(xx, px) {
          let gx = px || this.toString(),
            Zx = this.source.start.column,
            Px = this.source.start.line;
          for (let Ux = 0; Ux < xx; Ux++) "\n" === gx[Ux] ? (Zx = 1, Px += 1) : Zx += 1;
          return {
            column: Zx,
            line: Px
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let px = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            gx = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: px.column + 1,
              line: px.line
            };
          if (xx.word) {
            let Zx = this.toString(),
              Px = Zx.indexOf(xx.word); - 1 !== Px && (px = this.positionInside(Px, Zx), gx = this.positionInside(Px + xx.word.length, Zx))
          } else xx.start ? px = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (px = this.positionInside(xx.index)), xx.end ? gx = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? gx = this.positionInside(xx.endIndex) : xx.index && (gx = this.positionInside(xx.index + 1));
          return (gx.line < px.line || gx.line === px.line && gx.column <= px.column) && (gx = {
            column: px.column + 1,
            line: px.line
          }), {
            end: gx,
            start: px
          }
        }
        raw(xx, px) {
          return (new Zx).raw(this, xx, px)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Zx = this,
              Px = !1;
            for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
            for (let xx of px) xx === this ? Px = !0 : Px ? (this.parent.insertAfter(Zx, xx), Zx = xx) : this.parent.insertBefore(Zx, xx);
            Px || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, px) {
          let gx = {},
            Zx = null == px;
          px = px || new Map;
          let Px = 0;
          for (let Ux in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ux)) continue;
            if ("parent" === Ux || "proxyCache" === Ux) continue;
            let xx = this[Ux];
            if (Array.isArray(xx)) gx[Ux] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, px) : xx));
            else if ("object" === typeof xx && xx.toJSON) gx[Ux] = xx.toJSON(null, px);
            else if ("source" === Ux) {
              let Zx = px.get(xx.input);
              null == Zx && (Zx = Px, px.set(xx.input, Px), Px++), gx[Ux] = {
                end: xx.end,
                inputId: Zx,
                start: xx.start
              }
            } else gx[Ux] = xx
          }
          return Zx && (gx.inputs = [...px.keys()].map((xx => xx.toJSON()))), gx
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Px;
          xx.stringify && (xx = xx.stringify);
          let px = "";
          return xx(this, (xx => {
            px += xx
          })), px
        }
        warn(xx, px, gx) {
          let Zx = {
            node: this
          };
          for (let Px in gx) Zx[Px] = gx[Px];
          return xx.warn(px, Zx)
        }
        get proxyOf() {
          return this
        }
      }
      return Tp = bx, bx.default = bx, Tp
    }

    function Hg() {
      if (Bp) return Hp;
      Bp = 1;
      let xx = Cg();
      class px extends xx {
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
      return Hp = px, px.default = px, Hp
    }

    function Bg() {
      if (Xp) return ep;
      Xp = 1;
      return ep = {
        nanoid: function() {
          let xx = "",
            px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; px--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let gx = "",
              Zx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : px;
            for (; Zx--;) gx += xx[Math.random() * xx.length | 0];
            return gx
          }
        }
      }, ep
    }

    function eg() {
      if (Dp) return yp;
      Dp = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = cp, {
        existsSync: gx,
        readFileSync: Zx
      } = cp, {
        dirname: Px,
        join: Ux
      } = cp;
      class bx {
        constructor(xx, px) {
          if (!1 === px.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let gx = px.map ? px.map.prev : void 0,
            Zx = this.loadMap(px.from, gx);
          !this.mapFile && px.from && (this.mapFile = px.from), this.mapFile && (this.root = Px(this.mapFile)), Zx && (this.text = Zx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return px = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(px, "base64").toString() : window.atob(px);
          var px;
          let gx = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + gx)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let px = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!px) return;
          let gx = xx.lastIndexOf(px.pop()),
            Zx = xx.indexOf("*/", gx);
          gx > -1 && Zx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(gx, Zx)))
        }
        loadFile(xx) {
          if (this.root = Px(xx), gx(xx)) return this.mapFile = xx, Zx(xx, "utf-8").toString().trim()
        }
        loadMap(gx, Zx) {
          if (!1 === Zx) return !1;
          if (Zx) {
            if ("string" === typeof Zx) return Zx;
            if ("function" !== typeof Zx) {
              if (Zx instanceof xx) return px.fromSourceMap(Zx).toString();
              if (Zx instanceof px) return Zx.toString();
              if (this.isMap(Zx)) return JSON.stringify(Zx);
              throw new Error("Unsupported previous source map format: " + Zx.toString())
            } {
              let xx = Zx(gx);
              if (xx) {
                let px = this.loadFile(xx);
                if (!px) throw new Error("Unable to load previous source map: " + xx.toString());
                return px
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return gx && (xx = Ux(Px(gx), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, px) {
          return !!xx && xx.substr(0, px.length) === px
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return yp = bx, bx.default = bx, yp
    }

    function Xg() {
      if (Qp) return Jp;
      Qp = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = cp, {
        fileURLToPath: gx,
        pathToFileURL: Zx
      } = cp, {
        isAbsolute: Px,
        resolve: Ux
      } = cp, {
        nanoid: bx
      } = Bg(), Fx = cp, fx = Yp(), zx = eg(), kx = Symbol("fromOffsetCache"), sx = Boolean(xx && px), ax = Boolean(Ux && Px);
      class wx {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, px.from && (!ax || /^\w+:\/\//.test(px.from) || Px(px.from) ? this.file = px.from : this.file = Ux(px.from)), ax && sx) {
            let xx = new zx(this.css, px);
            if (xx.text) {
              this.map = xx;
              let px = xx.consumer().file;
              !this.file && px && (this.file = this.mapResolve(px))
            }
          }
          this.file || (this.id = "<input css " + bx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, px, gx) {
          let Px, Ux, bx, Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (px && "object" === typeof px) {
            let xx = px,
              Zx = gx;
            if ("number" === typeof xx.offset) {
              let Zx = this.fromOffset(xx.offset);
              px = Zx.line, gx = Zx.col
            } else px = xx.line, gx = xx.column;
            if ("number" === typeof Zx.offset) {
              let xx = this.fromOffset(Zx.offset);
              Ux = xx.line, bx = xx.col
            } else Ux = Zx.line, bx = Zx.column
          } else if (!gx) {
            let xx = this.fromOffset(px);
            px = xx.line, gx = xx.col
          }
          let zx = this.origin(px, gx, Ux, bx);
          return Px = zx ? new fx(xx, void 0 === zx.endLine ? zx.line : {
            column: zx.column,
            line: zx.line
          }, void 0 === zx.endLine ? zx.column : {
            column: zx.endColumn,
            line: zx.endLine
          }, zx.source, zx.file, Fx.plugin) : new fx(xx, void 0 === Ux ? px : {
            column: gx,
            line: px
          }, void 0 === Ux ? gx : {
            column: bx,
            line: Ux
          }, this.css, this.file, Fx.plugin), Px.input = {
            column: gx,
            endColumn: bx,
            endLine: Ux,
            line: px,
            source: this.css
          }, this.file && (Zx && (Px.input.url = Zx(this.file).toString()), Px.input.file = this.file), Px
        }
        fromOffset(xx) {
          let px, gx;
          if (this[kx]) gx = this[kx];
          else {
            let xx = this.css.split("\n");
            gx = new Array(xx.length);
            let px = 0;
            for (let Zx = 0, Px = xx.length; Zx < Px; Zx++) gx[Zx] = px, px += xx[Zx].length + 1;
            this[kx] = gx
          }
          px = gx[gx.length - 1];
          let Zx = 0;
          if (xx >= px) Zx = gx.length - 1;
          else {
            let px, Px = gx.length - 2;
            for (; Zx < Px;)
              if (px = Zx + (Px - Zx >> 1), xx < gx[px]) Px = px - 1;
              else {
                if (!(xx >= gx[px + 1])) {
                  Zx = px;
                  break
                }
                Zx = px + 1
              }
          }
          return {
            col: xx - gx[Zx] + 1,
            line: Zx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : Ux(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, px, Ux, bx) {
          if (!this.map) return !1;
          let Fx, fx, zx = this.map.consumer(),
            kx = zx.originalPositionFor({
              column: px,
              line: xx
            });
          if (!kx.source) return !1;
          "number" === typeof Ux && (Fx = zx.originalPositionFor({
            column: bx,
            line: Ux
          })), fx = Px(kx.source) ? Zx(kx.source) : new URL(kx.source, this.map.consumer().sourceRoot || Zx(this.map.mapFile));
          let sx = {
            column: kx.column,
            endColumn: Fx && Fx.column,
            endLine: Fx && Fx.line,
            line: kx.line,
            url: fx.toString()
          };
          if ("file:" === fx.protocol) {
            if (!gx) throw new Error("file: protocol is not available in this PostCSS build");
            sx.file = gx(fx)
          }
          let ax = zx.sourceContentFor(kx.source);
          return ax && (sx.source = ax), sx
        }
        toJSON() {
          let xx = {};
          for (let px of ["hasBOM", "css", "file", "id"]) null != this[px] && (xx[px] = this[px]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return Jp = wx, wx.default = wx, Fx && Fx.registerInput && Fx.registerInput(wx), Jp
    }

    function yg() {
      if (Wp) return Kp;
      Wp = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = cp, {
        dirname: gx,
        relative: Zx,
        resolve: Px,
        sep: Ux
      } = cp, {
        pathToFileURL: bx
      } = cp, Fx = Xg(), fx = Boolean(xx && px), zx = Boolean(gx && Px && Zx && Ux);
      return Kp = class {
        constructor(xx, px, gx, Zx) {
          this.stringify = xx, this.mapOpts = gx.map || {}, this.root = px, this.opts = gx, this.css = Zx, this.originalCSS = Zx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let px = "\n";
          this.css.includes("\r\n") && (px = "\r\n"), this.css += px + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let px of this.previous()) {
            let Zx, Px = this.toUrl(this.path(px.file)),
              Ux = px.root || gx(px.file);
            !1 === this.mapOpts.sourcesContent ? (Zx = new xx(px.text), Zx.sourcesContent && (Zx.sourcesContent = null)) : Zx = px.consumer(), this.map.applySourceMap(Zx, Px, this.toUrl(this.path(Ux)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let px = this.root.nodes.length - 1; px >= 0; px--) xx = this.root.nodes[px], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(px)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), zx && fx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (px => {
              xx += px
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = px.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new px({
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
          this.css = "", this.map = new px({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, gx, Zx = 1,
            Px = 1,
            Ux = "<no source>",
            bx = {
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
          this.stringify(this.root, ((px, Fx, fx) => {
            if (this.css += px, Fx && "end" !== fx && (bx.generated.line = Zx, bx.generated.column = Px - 1, Fx.source && Fx.source.start ? (bx.source = this.sourcePath(Fx), bx.original.line = Fx.source.start.line, bx.original.column = Fx.source.start.column - 1, this.map.addMapping(bx)) : (bx.source = Ux, bx.original.line = 1, bx.original.column = 0, this.map.addMapping(bx))), xx = px.match(/\n/g), xx ? (Zx += xx.length, gx = px.lastIndexOf("\n"), Px = px.length - gx) : Px += px.length, Fx && "start" !== fx) {
              let xx = Fx.parent || {
                raws: {}
              };
              ("decl" === Fx.type || "atrule" === Fx.type && !Fx.nodes) && Fx === xx.last && !xx.raws.semicolon || (Fx.source && Fx.source.end ? (bx.source = this.sourcePath(Fx), bx.original.line = Fx.source.end.line, bx.original.column = Fx.source.end.column - 1, bx.generated.line = Zx, bx.generated.column = Px - 2, this.map.addMapping(bx)) : (bx.source = Ux, bx.original.line = 1, bx.original.column = 0, bx.generated.line = Zx, bx.generated.column = Px - 1, this.map.addMapping(bx)))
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
          let px = this.memoizedPaths.get(xx);
          if (px) return px;
          let Ux = this.opts.to ? gx(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ux = gx(Px(Ux, this.mapOpts.annotation)));
          let bx = Zx(Ux, xx);
          return this.memoizedPaths.set(xx, bx), bx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let px = xx.source.input.map;
                this.previousMaps.includes(px) || this.previousMaps.push(px)
              }
            }));
            else {
              let xx = new Fx(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((px => {
            if (px.source) {
              let gx = px.source.input.from;
              if (gx && !xx[gx]) {
                xx[gx] = !0;
                let Zx = this.usesFileUrls ? this.toFileUrl(gx) : this.toUrl(this.path(gx));
                this.map.setSourceContent(Zx, px.source.input.css)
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
          let px = this.memoizedFileURLs.get(xx);
          if (px) return px;
          if (bx) {
            let px = bx(xx).toString();
            return this.memoizedFileURLs.set(xx, px), px
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let px = this.memoizedURLs.get(xx);
          if (px) return px;
          "\\" === Ux && (xx = xx.replace(/\\/g, "/"));
          let gx = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, gx), gx
        }
      }
    }

    function Dg() {
      if (Op) return tp;
      Op = 1;
      let xx = Cg();
      class px extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return tp = px, px.default = px, tp
    }

    function Jg() {
      if (Mp) return Vp;
      Mp = 1;
      let xx, px, gx, Zx, {
          isClean: Px,
          my: Ux
        } = og(),
        bx = Hg(),
        Fx = Dg(),
        fx = Cg();

      function zx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = zx(xx.nodes)), delete xx.source, xx)))
      }

      function kx(xx) {
        if (xx[Px] = !1, xx.proxyOf.nodes)
          for (let px of xx.proxyOf.nodes) kx(px)
      }
      class sx extends fx {
        append() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          for (let Zx of px) {
            let xx = this.normalize(Zx, this.last);
            for (let px of xx) this.proxyOf.nodes.push(px)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let px of this.nodes) px.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let px, gx, Zx = this.getIterator();
          for (; this.indexes[Zx] < this.proxyOf.nodes.length && (px = this.indexes[Zx], gx = xx(this.proxyOf.nodes[px], px), !1 !== gx);) this.indexes[Zx] += 1;
          return delete this.indexes[Zx], gx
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
            get: (xx, px) => "proxyOf" === px ? xx : xx[px] ? "each" === px || "string" === typeof px && px.startsWith("walk") ? function() {
              for (var gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
              return xx[px](...Zx.map((xx => "function" === typeof xx ? (px, gx) => xx(px.toProxy(), gx) : xx)))
            } : "every" === px || "some" === px ? gx => xx[px]((function(xx) {
              for (var px = arguments.length, Zx = new Array(px > 1 ? px - 1 : 0), Px = 1; Px < px; Px++) Zx[Px - 1] = arguments[Px];
              return gx(xx.toProxy(), ...Zx)
            })) : "root" === px ? () => xx.root().toProxy() : "nodes" === px ? xx.nodes.map((xx => xx.toProxy())) : "first" === px || "last" === px ? xx[px].toProxy() : xx[px] : xx[px],
            set: (xx, px, gx) => (xx[px] === gx || (xx[px] = gx, "name" !== px && "params" !== px && "selector" !== px || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, px) {
          let gx, Zx = this.index(xx),
            Px = this.normalize(px, this.proxyOf.nodes[Zx]).reverse();
          Zx = this.index(xx);
          for (let Ux of Px) this.proxyOf.nodes.splice(Zx + 1, 0, Ux);
          for (let Ux in this.indexes) gx = this.indexes[Ux], Zx < gx && (this.indexes[Ux] = gx + Px.length);
          return this.markDirty(), this
        }
        insertBefore(xx, px) {
          let gx, Zx = this.index(xx),
            Px = 0 === Zx && "prepend",
            Ux = this.normalize(px, this.proxyOf.nodes[Zx], Px).reverse();
          Zx = this.index(xx);
          for (let bx of Ux) this.proxyOf.nodes.splice(Zx, 0, bx);
          for (let bx in this.indexes) gx = this.indexes[bx], Zx <= gx && (this.indexes[bx] = gx + Ux.length);
          return this.markDirty(), this
        }
        normalize(Zx, fx) {
          if ("string" === typeof Zx) Zx = zx(xx(Zx).nodes);
          else if ("undefined" === typeof Zx) Zx = [];
          else if (Array.isArray(Zx)) {
            Zx = Zx.slice(0);
            for (let xx of Zx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === Zx.type && "document" !== this.type) {
            Zx = Zx.nodes.slice(0);
            for (let xx of Zx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (Zx.type) Zx = [Zx];
          else if (Zx.prop) {
            if ("undefined" === typeof Zx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Zx.value && (Zx.value = String(Zx.value)), Zx = [new bx(Zx)]
          } else if (Zx.selector) Zx = [new px(Zx)];
          else if (Zx.name) Zx = [new gx(Zx)];
          else {
            if (!Zx.text) throw new Error("Unknown node type in node creation");
            Zx = [new Fx(Zx)]
          }
          return Zx.map((xx => (xx[Ux] || sx.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[Px] && kx(xx), "undefined" === typeof xx.raws.before && fx && "undefined" !== typeof fx.raws.before && (xx.raws.before = fx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          px = px.reverse();
          for (let Zx of px) {
            let xx = this.normalize(Zx, this.first, "prepend").reverse();
            for (let px of xx) this.proxyOf.nodes.unshift(px);
            for (let px in this.indexes) this.indexes[px] = this.indexes[px] + xx.length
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
          let px;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let gx in this.indexes) px = this.indexes[gx], px >= xx && (this.indexes[gx] = px - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, px, gx) {
          return gx || (gx = px, px = {}), this.walkDecls((Zx => {
            px.props && !px.props.includes(Zx.prop) || px.fast && !Zx.value.includes(px.fast) || (Zx.value = Zx.value.replace(xx, gx))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((px, gx) => {
            let Zx;
            try {
              Zx = xx(px, gx)
            } catch (Px) {
              throw px.addToError(Px)
            }
            return !1 !== Zx && px.walk && (Zx = px.walk(xx)), Zx
          }))
        }
        walkAtRules(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("atrule" === gx.type && xx.test(gx.name)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("atrule" === gx.type && gx.name === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("atrule" === xx.type) return px(xx, gx)
          })))
        }
        walkComments(xx) {
          return this.walk(((px, gx) => {
            if ("comment" === px.type) return xx(px, gx)
          }))
        }
        walkDecls(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("decl" === gx.type && xx.test(gx.prop)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("decl" === gx.type && gx.prop === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("decl" === xx.type) return px(xx, gx)
          })))
        }
        walkRules(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("rule" === gx.type && xx.test(gx.selector)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("rule" === gx.type && gx.selector === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("rule" === xx.type) return px(xx, gx)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return sx.registerParse = px => {
        xx = px
      }, sx.registerRule = xx => {
        px = xx
      }, sx.registerAtRule = xx => {
        gx = xx
      }, sx.registerRoot = xx => {
        Zx = xx
      }, Vp = sx, sx.default = sx, sx.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, gx.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, px.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, bx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, Fx.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, Zx.prototype), xx[Ux] = !0, xx.nodes && xx.nodes.forEach((xx => {
          sx.rebuild(xx)
        }))
      }, Vp
    }

    function Qg() {
      if (Sp) return Gp;
      Sp = 1;
      let xx, px, gx = Jg();
      class Zx extends gx {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new px, this, gx).stringify()
        }
      }
      return Zx.registerLazyResult = px => {
        xx = px
      }, Zx.registerProcessor = xx => {
        px = xx
      }, Gp = Zx, Zx.default = Zx, Gp
    }

    function Kg() {
      if (rp) return ip;
      rp = 1;
      let xx = {};
      return ip = function(px) {
        xx[px] || (xx[px] = !0, "undefined" !== typeof console && console.warn && console.warn(px))
      }
    }

    function Wg() {
      if (Ep) return mp;
      Ep = 1;
      class xx {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, px.node && px.node.source) {
            let xx = px.node.rangeBy(px);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let gx in px) this[gx] = px[gx]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return mp = xx, xx.default = xx, mp
    }

    function tg() {
      if (Rp) return jp;
      Rp = 1;
      let xx = Wg();
      class px {
        constructor(xx, px, gx) {
          this.processor = xx, this.messages = [], this.root = px, this.opts = gx, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          gx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (gx.plugin = this.lastPlugin.postcssPlugin);
          let Zx = new xx(px, gx);
          return this.messages.push(Zx), Zx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return jp = px, px.default = px, jp
    }

    function Og() {
      if (gg) return pg;
      gg = 1;
      let xx = Jg();
      class px extends xx {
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
      return pg = px, px.default = px, xx.registerAtRule(px), pg
    }

    function Vg() {
      if (Pg) return Zg;
      Pg = 1;
      let xx, px, gx = Jg();
      class Zx extends gx {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, px, gx) {
          let Zx = super.normalize(xx);
          if (px)
            if ("prepend" === gx) this.nodes.length > 1 ? px.raws.before = this.nodes[1].raws.before : delete px.raws.before;
            else if (this.first !== px)
            for (let Px of Zx) Px.raws.before = px.raws.before;
          return Zx
        }
        removeChild(xx, px) {
          let gx = this.index(xx);
          return !px && 0 === gx && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[gx].raws.before), super.removeChild(xx)
        }
        toResult() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new px, this, gx).stringify()
        }
      }
      return Zx.registerLazyResult = px => {
        xx = px
      }, Zx.registerProcessor = xx => {
        px = xx
      }, Zg = Zx, Zx.default = Zx, gx.registerRoot(Zx), Zg
    }

    function Mg() {
      if (bg) return Ug;
      bg = 1;
      let xx = {
        comma: px => xx.split(px, [","], !0),
        space: px => xx.split(px, [" ", "\n", "\t"]),
        split(xx, px, gx) {
          let Zx = [],
            Px = "",
            Ux = !1,
            bx = 0,
            Fx = !1,
            fx = "",
            zx = !1;
          for (let kx of xx) zx ? zx = !1 : "\\" === kx ? zx = !0 : Fx ? kx === fx && (Fx = !1) : '"' === kx || "'" === kx ? (Fx = !0, fx = kx) : "(" === kx ? bx += 1 : ")" === kx ? bx > 0 && (bx -= 1) : 0 === bx && px.includes(kx) && (Ux = !0), Ux ? ("" !== Px && Zx.push(Px.trim()), Px = "", Ux = !1) : Px += kx;
          return (gx || "" !== Px) && Zx.push(Px.trim()), Zx
        }
      };
      return Ug = xx, xx.default = xx, Ug
    }

    function Gg() {
      if (fg) return Fg;
      fg = 1;
      let xx = Jg(),
        px = Mg();
      class gx extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return px.comma(this.selector)
        }
        set selectors(xx) {
          let px = this.selector ? this.selector.match(/,\s*/) : null,
            gx = px ? px[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(gx)
        }
      }
      return Fg = gx, gx.default = gx, xx.registerRule(gx), Fg
    }

    function Sg() {
      if (kg) return zg;
      kg = 1;
      let xx = Hg(),
        px = function() {
          if (xg) return Ap;
          xg = 1;
          const xx = "'".charCodeAt(0),
            px = '"'.charCodeAt(0),
            gx = "\\".charCodeAt(0),
            Zx = "/".charCodeAt(0),
            Px = "\n".charCodeAt(0),
            Ux = " ".charCodeAt(0),
            bx = "\f".charCodeAt(0),
            Fx = "\t".charCodeAt(0),
            fx = "\r".charCodeAt(0),
            zx = "[".charCodeAt(0),
            kx = "]".charCodeAt(0),
            sx = "(".charCodeAt(0),
            ax = ")".charCodeAt(0),
            wx = "{".charCodeAt(0),
            Nx = "}".charCodeAt(0),
            lx = ";".charCodeAt(0),
            Ix = "*".charCodeAt(0),
            cx = ":".charCodeAt(0),
            vx = "@".charCodeAt(0),
            dx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Yx = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            qx = /.[\r\n"'(/\\]/,
            hx = /[\da-f]/i;
          return Ap = function(nx) {
            let ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Qx = nx.css.valueOf(),
              Kx = Jx.ignoreErrors,
              Wx = Qx.length,
              tx = 0,
              Ox = [],
              Vx = [];

            function Mx(xx) {
              throw nx.error("Unclosed " + xx, tx)
            }
            return {
              back: function(xx) {
                Vx.push(xx)
              },
              endOfFile: function() {
                return 0 === Vx.length && tx >= Wx
              },
              nextToken: function(nx) {
                if (Vx.length) return Vx.pop();
                if (tx >= Wx) return;
                let Jx = !!nx && nx.ignoreUnclosed;
                switch (ox = Qx.charCodeAt(tx), ox) {
                  case Px:
                  case Ux:
                  case Fx:
                  case fx:
                  case bx:
                    Lx = tx;
                    do {
                      Lx += 1, ox = Qx.charCodeAt(Lx)
                    } while (ox === Ux || ox === Px || ox === Fx || ox === fx || ox === bx);
                    Dx = ["space", Qx.slice(tx, Lx)], tx = Lx - 1;
                    break;
                  case zx:
                  case kx:
                  case wx:
                  case Nx:
                  case cx:
                  case lx:
                  case ax: {
                    let xx = String.fromCharCode(ox);
                    Dx = [xx, xx, tx];
                    break
                  }
                  case sx:
                    if (Xx = Ox.length ? Ox.pop()[1] : "", yx = Qx.charCodeAt(tx + 1), "url" === Xx && yx !== xx && yx !== px && yx !== Ux && yx !== Px && yx !== Fx && yx !== bx && yx !== fx) {
                      Lx = tx;
                      do {
                        if (Bx = !1, Lx = Qx.indexOf(")", Lx + 1), -1 === Lx) {
                          if (Kx || Jx) {
                            Lx = tx;
                            break
                          }
                          Mx("bracket")
                        }
                        for (ex = Lx; Qx.charCodeAt(ex - 1) === gx;) ex -= 1, Bx = !Bx
                      } while (Bx);
                      Dx = ["brackets", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx
                    } else Lx = Qx.indexOf(")", tx + 1), Cx = Qx.slice(tx, Lx + 1), -1 === Lx || qx.test(Cx) ? Dx = ["(", "(", tx] : (Dx = ["brackets", Cx, tx, Lx], tx = Lx);
                    break;
                  case xx:
                  case px:
                    Tx = ox === xx ? "'" : '"', Lx = tx;
                    do {
                      if (Bx = !1, Lx = Qx.indexOf(Tx, Lx + 1), -1 === Lx) {
                        if (Kx || Jx) {
                          Lx = tx + 1;
                          break
                        }
                        Mx("string")
                      }
                      for (ex = Lx; Qx.charCodeAt(ex - 1) === gx;) ex -= 1, Bx = !Bx
                    } while (Bx);
                    Dx = ["string", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  case vx:
                    dx.lastIndex = tx + 1, dx.test(Qx), Lx = 0 === dx.lastIndex ? Qx.length - 1 : dx.lastIndex - 2, Dx = ["at-word", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  case gx:
                    for (Lx = tx, Hx = !0; Qx.charCodeAt(Lx + 1) === gx;) Lx += 1, Hx = !Hx;
                    if (ox = Qx.charCodeAt(Lx + 1), Hx && ox !== Zx && ox !== Ux && ox !== Px && ox !== Fx && ox !== fx && ox !== bx && (Lx += 1, hx.test(Qx.charAt(Lx)))) {
                      for (; hx.test(Qx.charAt(Lx + 1));) Lx += 1;
                      Qx.charCodeAt(Lx + 1) === Ux && (Lx += 1)
                    }
                    Dx = ["word", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  default:
                    ox === Zx && Qx.charCodeAt(tx + 1) === Ix ? (Lx = Qx.indexOf("*/", tx + 2) + 1, 0 === Lx && (Kx || Jx ? Lx = Qx.length : Mx("comment")), Dx = ["comment", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx) : (Yx.lastIndex = tx + 1, Yx.test(Qx), Lx = 0 === Yx.lastIndex ? Qx.length - 1 : Yx.lastIndex - 2, Dx = ["word", Qx.slice(tx, Lx + 1), tx, Lx], Ox.push(Dx), tx = Lx)
                }
                return tx++, Dx
              },
              position: function() {
                return tx
              }
            }
          }, Ap
        }(),
        gx = Dg(),
        Zx = Og(),
        Px = Vg(),
        Ux = Gg();
      const bx = {
        empty: !0,
        space: !0
      };
      return zg = class {
        constructor(xx) {
          this.input = xx, this.root = new Px, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let px, gx, Px, Ux = new Zx;
          Ux.name = xx[1].slice(1), "" === Ux.name && this.unnamedAtrule(Ux, xx), this.init(Ux, xx[2]);
          let bx = !1,
            Fx = !1,
            fx = [],
            zx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (px = (xx = this.tokenizer.nextToken())[0], "(" === px || "[" === px ? zx.push("(" === px ? ")" : "]") : "{" === px && zx.length > 0 ? zx.push("}") : px === zx[zx.length - 1] && zx.pop(), 0 === zx.length) {
              if (";" === px) {
                Ux.source.end = this.Qq(xx[2]), Ux.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === px) {
                Fx = !0;
                break
              }
              if ("}" === px) {
                if (fx.length > 0) {
                  for (Px = fx.length - 1, gx = fx[Px]; gx && "space" === gx[0];) gx = fx[--Px];
                  gx && (Ux.source.end = this.Qq(gx[3] || gx[2]), Ux.source.end.offset++)
                }
                this.end(xx);
                break
              }
              fx.push(xx)
            } else fx.push(xx);
            if (this.tokenizer.endOfFile()) {
              bx = !0;
              break
            }
          }
          Ux.raws.between = this.spacesAndCommentsFromEnd(fx), fx.length ? (Ux.raws.afterName = this.spacesAndCommentsFromStart(fx), this.raw(Ux, "params", fx), bx && (xx = fx[fx.length - 1], Ux.source.end = this.Qq(xx[3] || xx[2]), Ux.source.end.offset++, this.spaces = Ux.raws.between, Ux.raws.between = "")) : (Ux.raws.afterName = "", Ux.params = ""), Fx && (Ux.nodes = [], this.current = Ux)
        }
        checkMissedSemicolon(xx) {
          let px = this.colon(xx);
          if (!1 === px) return;
          let gx, Zx = 0;
          for (let Px = px - 1; Px >= 0 && (gx = xx[Px], "space" === gx[0] || (Zx += 1, 2 !== Zx)); Px--);
          throw this.input.error("Missed semicolon", "word" === gx[0] ? gx[3] + 1 : gx[2])
        }
        colon(xx) {
          let px, gx, Zx, Px = 0;
          for (let [Ux, bx] of xx.entries()) {
            if (px = bx, gx = px[0], "(" === gx && (Px += 1), ")" === gx && (Px -= 1), 0 === Px && ":" === gx) {
              if (Zx) {
                if ("word" === Zx[0] && "progid" === Zx[1]) continue;
                return Ux
              }
              this.doubleColon(px)
            }
            Zx = px
          }
          return !1
        }
        comment(xx) {
          let px = new gx;
          this.init(px, xx[2]), px.source.end = this.Qq(xx[3] || xx[2]), px.source.end.offset++;
          let Zx = xx[1].slice(2, -2);
          if (/^\s*$/.test(Zx)) px.text = "", px.raws.left = Zx, px.raws.right = "";
          else {
            let xx = Zx.match(/^(\s*)([^]*\S)(\s*)$/);
            px.text = xx[2], px.raws.left = xx[1], px.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = px(this.input)
        }
        decl(px, gx) {
          let Zx = new xx;
          this.init(Zx, px[0][2]);
          let Px, Ux = px[px.length - 1];
          for (";" === Ux[0] && (this.semicolon = !0, px.pop()), Zx.source.end = this.Qq(Ux[3] || Ux[2] || function(xx) {
              for (let px = xx.length - 1; px >= 0; px--) {
                let gx = xx[px],
                  Zx = gx[3] || gx[2];
                if (Zx) return Zx
              }
            }(px)), Zx.source.end.offset++;
            "word" !== px[0][0];) 1 === px.length && this.unknownWord(px), Zx.raws.before += px.shift()[1];
          for (Zx.source.start = this.Qq(px[0][2]), Zx.prop = ""; px.length;) {
            let xx = px[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            Zx.prop += px.shift()[1]
          }
          for (Zx.raws.between = ""; px.length;) {
            if (Px = px.shift(), ":" === Px[0]) {
              Zx.raws.between += Px[1];
              break
            }
            "word" === Px[0] && /\w/.test(Px[1]) && this.unknownWord([Px]), Zx.raws.between += Px[1]
          }
          "_" !== Zx.prop[0] && "*" !== Zx.prop[0] || (Zx.raws.before += Zx.prop[0], Zx.prop = Zx.prop.slice(1));
          let bx, Fx = [];
          for (; px.length && (bx = px[0][0], "space" === bx || "comment" === bx);) Fx.push(px.shift());
          this.precheckMissedSemicolon(px);
          for (let xx = px.length - 1; xx >= 0; xx--) {
            if (Px = px[xx], "!important" === Px[1].toLowerCase()) {
              Zx.important = !0;
              let gx = this.stringFrom(px, xx);
              gx = this.spacesFromEnd(px) + gx, " !important" !== gx && (Zx.raws.important = gx);
              break
            }
            if ("important" === Px[1].toLowerCase()) {
              let gx = px.slice(0),
                Px = "";
              for (let px = xx; px > 0; px--) {
                let xx = gx[px][0];
                if (0 === Px.trim().indexOf("!") && "space" !== xx) break;
                Px = gx.pop()[1] + Px
              }
              0 === Px.trim().indexOf("!") && (Zx.important = !0, Zx.raws.important = Px, px = gx)
            }
            if ("space" !== Px[0] && "comment" !== Px[0]) break
          }
          px.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (Zx.raws.between += Fx.map((xx => xx[1])).join(""), Fx = []), this.raw(Zx, "value", Fx.concat(px), gx), Zx.value.includes(":") && !gx && this.checkMissedSemicolon(px)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let px = new Ux;
          this.init(px, xx[2]), px.selector = "", px.raws.between = "", this.current = px
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Qq(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Qq(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Qq(xx) {
          let px = this.input.fromOffset(xx);
          return {
            column: px.col,
            line: px.line,
            offset: xx
          }
        }
        init(xx, px) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.Qq(px)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let px = !1,
            gx = null,
            Zx = !1,
            Px = null,
            Ux = [],
            bx = xx[1].startsWith("--"),
            Fx = [],
            fx = xx;
          for (; fx;) {
            if (gx = fx[0], Fx.push(fx), "(" === gx || "[" === gx) Px || (Px = fx), Ux.push("(" === gx ? ")" : "]");
            else if (bx && Zx && "{" === gx) Px || (Px = fx), Ux.push("}");
            else if (0 === Ux.length) {
              if (";" === gx) {
                if (Zx) return void this.decl(Fx, bx);
                break
              }
              if ("{" === gx) return void this.rule(Fx);
              if ("}" === gx) {
                this.tokenizer.back(Fx.pop()), px = !0;
                break
              }
              ":" === gx && (Zx = !0)
            } else gx === Ux[Ux.length - 1] && (Ux.pop(), 0 === Ux.length && (Px = null));
            fx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (px = !0), Ux.length > 0 && this.unclosedBracket(Px), px && Zx) {
            if (!bx)
              for (; Fx.length && (fx = Fx[Fx.length - 1][0], "space" === fx || "comment" === fx);) this.tokenizer.back(Fx.pop());
            this.decl(Fx, bx)
          } else this.unknownWord(Fx)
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
        raw(xx, px, gx, Zx) {
          let Px, Ux, Fx, fx, zx = gx.length,
            kx = "",
            sx = !0;
          for (let ax = 0; ax < zx; ax += 1) Px = gx[ax], Ux = Px[0], "space" !== Ux || ax !== zx - 1 || Zx ? "comment" === Ux ? (fx = gx[ax - 1] ? gx[ax - 1][0] : "empty", Fx = gx[ax + 1] ? gx[ax + 1][0] : "empty", bx[fx] || bx[Fx] || "," === kx.slice(-1) ? sx = !1 : kx += Px[1]) : kx += Px[1] : sx = !1;
          if (!sx) {
            let Zx = gx.reduce(((xx, px) => xx + px[1]), "");
            xx.raws[px] = {
              raw: Zx,
              value: kx
            }
          }
          xx[px] = kx
        }
        rule(xx) {
          xx.pop();
          let px = new Ux;
          this.init(px, xx[0][2]), px.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(px, "selector", xx), this.current = px
        }
        spacesAndCommentsFromEnd(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[xx.length - 1][0], "space" === px || "comment" === px);) gx = xx.pop()[1] + gx;
          return gx
        }
        spacesAndCommentsFromStart(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[0][0], "space" === px || "comment" === px);) gx += xx.shift()[1];
          return gx
        }
        spacesFromEnd(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[xx.length - 1][0], "space" === px);) gx = xx.pop()[1] + gx;
          return gx
        }
        stringFrom(xx, px) {
          let gx = "";
          for (let Zx = px; Zx < xx.length; Zx++) gx += xx[Zx][1];
          return xx.splice(px, xx.length - px), gx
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
        unnamedAtrule(xx, px) {
          throw this.input.error("At-rule without name", {
            offset: px[2]
          }, {
            offset: px[2] + px[1].length
          })
        }
      }
    }

    function ug() {
      if (ag) return sg;
      ag = 1;
      let xx = Jg(),
        px = Sg(),
        gx = Xg();

      function Zx(xx, Zx) {
        let Px = new gx(xx, Zx),
          Ux = new px(Px);
        try {
          Ux.parse()
        } catch (bx) {
          throw bx
        }
        return Ux.root
      }
      return sg = Zx, Zx.default = Zx, xx.registerParse(Zx), sg
    }

    function ig() {
      if (Ng) return wg;
      Ng = 1;
      let {
        isClean: xx,
        my: px
      } = og(), gx = yg(), Zx = Tg(), Px = Jg(), Ux = Qg(), bx = (Kg(), tg()), Fx = ug(), fx = Vg();
      const zx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        kx = {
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
        sx = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ax(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function wx(xx) {
        let px = !1,
          gx = zx[xx.type];
        return "decl" === xx.type ? px = xx.prop.toLowerCase() : "atrule" === xx.type && (px = xx.name.toLowerCase()), px && xx.append ? [gx, gx + "-" + px, 0, gx + "Exit", gx + "Exit-" + px] : px ? [gx, gx + "-" + px, gx + "Exit", gx + "Exit-" + px] : xx.append ? [gx, 0, gx + "Exit"] : [gx, gx + "Exit"]
      }

      function Nx(xx) {
        let px;
        return px = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : wx(xx), {
          eventIndex: 0,
          events: px,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function lx(px) {
        return px[xx] = !1, px.nodes && px.nodes.forEach((xx => lx(xx))), px
      }
      let Ix = {};
      class cx {
        constructor(xx, gx, Zx) {
          let Ux;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof gx || null === gx || "root" !== gx.type && "document" !== gx.type)
            if (gx instanceof cx || gx instanceof bx) Ux = lx(gx.root), gx.map && ("undefined" === typeof Zx.map && (Zx.map = {}), Zx.map.inline || (Zx.map.inline = !1), Zx.map.prev = gx.map);
            else {
              let xx = Fx;
              Zx.syntax && (xx = Zx.syntax.parse), Zx.parser && (xx = Zx.parser), xx.parse && (xx = xx.parse);
              try {
                Ux = xx(gx, Zx)
              } catch (fx) {
                this.processed = !0, this.error = fx
              }
              Ux && !Ux[px] && Px.rebuild(Ux)
            }
          else Ux = lx(gx);
          this.result = new bx(xx, Ux, Zx), this.helpers = {
            ...Ix,
            postcss: Ix,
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
        handleError(xx, px) {
          let gx = this.result.lastPlugin;
          try {
            px && px.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? gx.postcssVersion : (xx.plugin = gx.postcssPlugin, xx.setMessage())
          } catch (Zx) {
            console && console.error && console.error(Zx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, px, gx) => {
            this.listeners[px] || (this.listeners[px] = []), this.listeners[px].push([xx, gx])
          };
          for (let px of this.plugins)
            if ("object" === typeof px)
              for (let gx in px) {
                if (!kx[gx] && /^[A-Z]/.test(gx)) throw new Error(`Unknown event ${gx} in ${px.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!sx[gx])
                  if ("object" === typeof px[gx])
                    for (let Zx in px[gx]) xx(px, "*" === Zx ? gx : gx + "-" + Zx.toLowerCase(), px[gx][Zx]);
                  else "function" === typeof px[gx] && xx(px, gx, px[gx])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let gx = this.plugins[xx],
              Zx = this.runOnRoot(gx);
            if (ax(Zx)) try {
              await Zx
            } catch (px) {
              throw this.handleError(px)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let px = this.result.root;
            for (; !px[xx];) {
              px[xx] = !0;
              let Zx = [Nx(px)];
              for (; Zx.length > 0;) {
                let xx = this.visitTick(Zx);
                if (ax(xx)) try {
                  await xx
                } catch (gx) {
                  let xx = Zx[Zx.length - 1].node;
                  throw this.handleError(gx, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, Zx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === px.type) {
                    let xx = px.nodes.map((xx => Zx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await Zx(px, this.helpers)
                } catch (gx) {
                  throw this.handleError(gx)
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
                let px = this.result.root.nodes.map((px => xx.Once(px, this.helpers)));
                return ax(px[0]) ? Promise.all(px) : px
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (px) {
            throw this.handleError(px)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            px = Zx;
          xx.syntax && (px = xx.syntax.stringify), xx.stringifier && (px = xx.stringifier), px.stringify && (px = px.stringify);
          let Px = new gx(px, this.result.root, this.result.opts).generate();
          return this.result.css = Px[0], this.result.map = Px[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (ax(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let px = this.result.root;
            for (; !px[xx];) px[xx] = !0, this.walkSync(px);
            if (this.listeners.OnceExit)
              if ("document" === px.type)
                for (let xx of px.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, px)
          }
          return this.result
        }
        then(xx, px) {
          return this.async().then(xx, px)
        }
        toString() {
          return this.css
        }
        visitSync(xx, px) {
          for (let [Zx, Px] of xx) {
            let xx;
            this.result.lastPlugin = Zx;
            try {
              xx = Px(px, this.helpers)
            } catch (gx) {
              throw this.handleError(gx, px.proxyOf)
            }
            if ("root" !== px.type && "document" !== px.type && !px.parent) return !0;
            if (ax(xx)) throw this.getAsyncError()
          }
        }
        visitTick(px) {
          let gx = px[px.length - 1],
            {
              node: Zx,
              visitors: Px
            } = gx;
          if ("root" !== Zx.type && "document" !== Zx.type && !Zx.parent) return void px.pop();
          if (Px.length > 0 && gx.visitorIndex < Px.length) {
            let [xx, px] = Px[gx.visitorIndex];
            gx.visitorIndex += 1, gx.visitorIndex === Px.length && (gx.visitors = [], gx.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return px(Zx.toProxy(), this.helpers)
            } catch (bx) {
              throw this.handleError(bx, Zx)
            }
          }
          if (0 !== gx.iterator) {
            let Px, Ux = gx.iterator;
            for (; Px = Zx.nodes[Zx.indexes[Ux]];)
              if (Zx.indexes[Ux] += 1, !Px[xx]) return Px[xx] = !0, void px.push(Nx(Px));
            gx.iterator = 0, delete Zx.indexes[Ux]
          }
          let Ux = gx.events;
          for (; gx.eventIndex < Ux.length;) {
            let px = Ux[gx.eventIndex];
            if (gx.eventIndex += 1, 0 === px) return void(Zx.nodes && Zx.nodes.length && (Zx[xx] = !0, gx.iterator = Zx.getIterator()));
            if (this.listeners[px]) return void(gx.visitors = this.listeners[px])
          }
          px.pop()
        }
        walkSync(px) {
          px[xx] = !0;
          let gx = wx(px);
          for (let Zx of gx)
            if (0 === Zx) px.nodes && px.each((px => {
              px[xx] || this.walkSync(px)
            }));
            else {
              let xx = this.listeners[Zx];
              if (xx && this.visitSync(xx, px.toProxy())) return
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
      return cx.registerPostcss = xx => {
        Ix = xx
      }, wg = cx, cx.default = cx, fx.registerLazyResult(cx), Ux.registerLazyResult(cx), wg
    }

    function rg() {
      if (vg) return cg;
      vg = 1;
      let xx = function() {
          if (Ig) return lg;
          Ig = 1;
          let xx = yg(),
            px = Tg(),
            gx = (Kg(), ug());
          const Zx = tg();
          class Px {
            constructor(gx, Px, Ux) {
              let bx;
              Px = Px.toString(), this.stringified = !1, this._processor = gx, this._css = Px, this._opts = Ux, this._map = void 0;
              let Fx = px;
              this.result = new Zx(this._processor, bx, this._opts), this.result.css = Px;
              let fx = this;
              Object.defineProperty(this.result, "root", {
                get: () => fx.root
              });
              let zx = new xx(Fx, bx, this._opts, Px);
              if (zx.isMap()) {
                let [xx, px] = zx.generate();
                xx && (this.result.css = xx), px && (this.result.map = px)
              } else zx.clearAnnotation(), this.result.css = zx.css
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
            then(xx, px) {
              return this.async().then(xx, px)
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
              let xx, px = gx;
              try {
                xx = px(this._css, this._opts)
              } catch (Zx) {
                this.error = Zx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return lg = Px, Px.default = Px, lg
        }(),
        px = ig(),
        gx = Qg(),
        Zx = Vg();
      class Px {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let px = [];
          for (let gx of xx)
            if (!0 === gx.postcss ? gx = gx() : gx.postcss && (gx = gx.postcss), "object" === typeof gx && Array.isArray(gx.plugins)) px = px.concat(gx.plugins);
            else if ("object" === typeof gx && gx.postcssPlugin) px.push(gx);
          else if ("function" === typeof gx) px.push(gx);
          else {
            if ("object" !== typeof gx || !gx.parse && !gx.stringify) throw new Error(gx + " is not a PostCSS plugin")
          }
          return px
        }
        process(gx) {
          let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Zx.parser || Zx.stringifier || Zx.syntax ? new px(this, gx, Zx) : new xx(this, gx, Zx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return cg = Px, Px.default = Px, Zx.registerProcessor(Px), gx.registerProcessor(Px), cg
    }
    const mg = ap(function() {
      if (hg) return qg;
      hg = 1;
      let xx = Yp(),
        px = Hg(),
        gx = ig(),
        Zx = Jg(),
        Px = rg(),
        Ux = Tg(),
        bx = function() {
          if (Yg) return dg;
          Yg = 1;
          let xx = Hg(),
            px = eg(),
            gx = Dg(),
            Zx = Og(),
            Px = Xg(),
            Ux = Vg(),
            bx = Gg();

          function Fx(fx, zx) {
            if (Array.isArray(fx)) return fx.map((xx => Fx(xx)));
            let {
              inputs: kx,
              ...sx
            } = fx;
            if (kx) {
              zx = [];
              for (let xx of kx) {
                let gx = {
                  ...xx,
                  __proto__: Px.prototype
                };
                gx.map && (gx.map = {
                  ...gx.map,
                  __proto__: px.prototype
                }), zx.push(gx)
              }
            }
            if (sx.nodes && (sx.nodes = fx.nodes.map((xx => Fx(xx, zx)))), sx.source) {
              let {
                inputId: xx,
                ...px
              } = sx.source;
              sx.source = px, null != xx && (sx.source.input = zx[xx])
            }
            if ("root" === sx.type) return new Ux(sx);
            if ("decl" === sx.type) return new xx(sx);
            if ("rule" === sx.type) return new bx(sx);
            if ("comment" === sx.type) return new gx(sx);
            if ("atrule" === sx.type) return new Zx(sx);
            throw new Error("Unknown node type: " + fx.type)
          }
          return dg = Fx, Fx.default = Fx, dg
        }(),
        Fx = Qg(),
        fx = Wg(),
        zx = Dg(),
        kx = Og(),
        sx = tg(),
        ax = Xg(),
        wx = ug(),
        Nx = Mg(),
        lx = Gg(),
        Ix = Vg(),
        cx = Cg();

      function vx() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return 1 === px.length && Array.isArray(px[0]) && (px = px[0]), new Px(px)
      }
      return vx.plugin = function(xx, px) {
        let gx, Zx = !1;

        function Ux() {
          console && console.warn && !Zx && (Zx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let gx = px(...arguments);
          return gx.postcssPlugin = xx, gx.postcssVersion = (new Px).version, gx
        }
        return Object.defineProperty(Ux, "postcss", {
          get: () => (gx || (gx = Ux()), gx)
        }), Ux.process = function(xx, px, gx) {
          return vx([Ux(gx)]).process(xx, px)
        }, Ux
      }, vx.stringify = Ux, vx.parse = wx, vx.fromJSON = bx, vx.list = Nx, vx.comment = xx => new zx(xx), vx.atRule = xx => new kx(xx), vx.decl = xx => new px(xx), vx.rule = xx => new lx(xx), vx.root = xx => new Ix(xx), vx.document = xx => new Fx(xx), vx.CssSyntaxError = xx, vx.Declaration = px, vx.sE = Zx, vx.Processor = Px, vx.Document = Fx, vx.Comment = zx, vx.Warning = fx, vx.AtRule = kx, vx.Result = sx, vx.Input = ax, vx.Rule = lx, vx.Root = Ix, vx.Node = cx, gx.registerPostcss(vx), qg = vx, vx.default = vx, qg
    }());
    mg.stringify, mg.fromJSON, mg.plugin, mg.parse, mg.list, mg.document, mg.comment, mg.atRule, mg.rule, mg.decl, mg.root, mg.CssSyntaxError, mg.Declaration, mg.sE, mg.Processor, mg.Document, mg.Comment, mg.Warning, mg.AtRule, mg.Result, mg.Input, mg.Rule, mg.Root, mg.Node;
    const Eg = {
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

    function jg(xx, px) {
      const gx = null == px ? void 0 : px.stylesWithHoverClass.get(xx);
      if (gx) return gx;
      let Zx = xx;
      try {
        Zx = mg([kp, sp]).process(xx).css
      } catch (Px) {
        console.warn("Failed to adapt css for replay", Px)
      }
      return null == px || px.stylesWithHoverClass.set(xx, Zx), Zx
    }

    function Rg() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const Ag = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      xZ = new WeakSet;

    function pZ(xx) {
      if (xx.UNSAFE_allowUnprotectedRebuild) return;
      const px = xx.doc.defaultView;
      if (px && (!xZ.has(xx.doc) || ! function(xx) {
          if (!xx || "IFRAME" !== xx.tagName) return !1;
          if (!("sandbox" in xx)) return !1;
          const px = Array.from(xx.sandbox);
          return 1 === px.length && "allow-same-origin" === px[0]
        }(px.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function gZ(xx, px, gx, Zx) {
      const {
        doc: Px,
        hackCss: Ux,
        cache: bx
      } = Zx;
      xx.childNodes.length ? function(xx, px, gx, Zx) {
        const Px = [];
        for (const kx of xx.childNodes) kx.type === fx.Text && Px.push(kx);
        const Ux = px.split("/* rr_split */");
        for (; Ux.length > 1 && Ux.length > Px.length;) Ux.splice(-2, 2, Ux.slice(-2).join(""));
        let bx = "";
        gx && (bx = jg(Ux.join(""), Zx));
        let Fx = 0,
          zx = -1;
        for (let fx = 0; fx < Px.length && fx !== Ux.length; fx++) {
          const xx = Px[fx];
          let px = Ux[fx];
          const Zx = fx < Ux.length - 1 ? Ux[fx + 1] : null;
          if (gx && Zx) {
            let xx = Fx,
              gx = Zx.length;
            gx = Math.min(gx, 30);
            let Px = !1;
            for (; gx > 2; gx--) {
              const px = Zx.substring(0, gx),
                Ux = bx.substring(Fx).indexOf(px);
              if (Px = -1 !== Ux, Px) {
                xx += Ux;
                break
              }
            }
            Px || (xx += px.length), px = bx.substring(Fx, xx), Fx = xx
          } else gx && (px = bx.substring(Fx)); - 1 !== zx && (px = px.substring(zx)), Zx && (-1 !== zx || px.endsWith("0p") && Zx.startsWith("x")) && (zx = Zx.indexOf("}"), -1 !== zx && (zx += 1, px += Zx.substring(0, zx))), xx.textContent = px
        }
      }(xx, gx, Ux, bx) : (Ux && (gx = jg(gx, bx)), px.appendChild(Px.createTextNode(gx)))
    }

    function ZZ(xx, px) {
      var gx;
      const {
        doc: Zx,
        hackCss: Px,
        cache: Ux
      } = px;
      switch (xx.type) {
        case fx.Document:
          return Zx.implementation.createDocument(null, "", null);
        case fx.DocumentType:
          return Zx.implementation.createDocumentType(xx.name || "html", xx.publicId, xx.systemId);
        case fx.Element: {
          const Px = function(xx) {
            let px = Eg[xx.tagName] ? Eg[xx.tagName] : xx.tagName;
            return "link" === px && xx.attributes._cssText && (px = "style"), px
          }(xx);
          let Ux;
          xx.isSVG ? Ux = Zx.createElementNS("http://www.w3.org/2000/svg", Px) : (xx.isCustom && (null == (gx = Zx.defaultView) ? void 0 : gx.customElements) && !Zx.defaultView.customElements.get(xx.tagName) && Zx.defaultView.customElements.define(xx.tagName, class extends Zx.defaultView.HTMLElement {}), Ux = Zx.createElement(Px));
          const Fx = {};
          for (const gx in xx.attributes) {
            if (!Object.prototype.hasOwnProperty.call(xx.attributes, gx)) continue;
            let fx = xx.attributes[gx];
            if (("option" !== Px || "selected" !== gx || !1 !== fx) && null !== fx)
              if (!0 === fx && (fx = ""), gx.startsWith("rr_")) Fx[gx] = fx;
              else {
                if ("string" !== typeof fx);
                else {
                  if ("style" === Px && "_cssText" === gx) {
                    gZ(xx, Ux, fx, px);
                    continue
                  }
                  if ("textarea" === Px && "value" === gx) {
                    Ux.appendChild(Zx.createTextNode(fx)), xx.childNodes = [];
                    continue
                  }
                }
                try {
                  if (xx.isSVG && "xlink:href" === gx) Ux.setAttributeNS("http://www.w3.org/1999/xlink", gx, fx.toString());
                  else if ("onload" === gx || "onclick" === gx || "onmouse" === gx.substring(0, 7)) Ux.setAttribute("_" + gx, fx.toString());
                  else {
                    if ("meta" === Px && "Content-Security-Policy" === xx.attributes["http-equiv"] && "content" === gx) {
                      Ux.setAttribute("csp-content", fx.toString());
                      continue
                    }
                    "link" === Px && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === Px && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Xx(xx.attributes.href) || ("img" === Px && xx.attributes.srcset && xx.attributes.rr_dataURL ? Ux.setAttribute("rrweb-original-srcset", xx.attributes.srcset) : Ux.setAttribute(gx, fx.toString()))
                  }
                } catch (bx) {}
              }
          }
          for (const px in Fx) {
            const gx = Fx[px];
            if ("canvas" === Px && "rr_dataURL" === px) {
              const xx = Zx.createElement("img");
              xx.onload = () => {
                const px = Ux.getContext("2d");
                px && px.drawImage(xx, 0, 0, xx.width, xx.height)
              }, xx.src = gx.toString(), Ux.RRNodeType && (Ux.rr_dataURL = gx.toString())
            } else if ("img" === Px && "rr_dataURL" === px) {
              const px = Ux;
              px.currentSrc.startsWith("data:") || (px.setAttribute("rrweb-original-src", xx.attributes.src), px.src = gx.toString())
            }
            if ("rr_width" === px) Ux.style.setProperty("width", gx.toString());
            else if ("rr_height" === px) Ux.style.setProperty("height", gx.toString());
            else if ("rr_mediaCurrentTime" === px && "number" === typeof gx) Ux.currentTime = gx;
            else if ("rr_mediaState" === px) switch (gx) {
              case "played":
                Ux.play().catch((xx => console.warn("media playback error", xx)));
                break;
              case "paused":
                Ux.pause()
            } else "rr_mediaPlaybackRate" === px && "number" === typeof gx ? Ux.playbackRate = gx : "rr_mediaMuted" === px && "boolean" === typeof gx ? Ux.muted = gx : "rr_mediaLoop" === px && "boolean" === typeof gx ? Ux.loop = gx : "rr_mediaVolume" === px && "number" === typeof gx ? Ux.volume = gx : "rr_open_mode" === px && Ux.setAttribute("rr_open_mode", gx)
          }
          if (xx.isShadowHost)
            if (Ux.shadowRoot)
              for (; Ux.shadowRoot.firstChild;) Ux.shadowRoot.removeChild(Ux.shadowRoot.firstChild);
            else Ux.attachShadow({
              mode: "open"
            });
          return "input" !== Px && "textarea" !== Px || Ux.setAttribute("autocomplete", "off"), Ux
        }
        case fx.Text:
          return xx.isStyle && Px ? Zx.createTextNode(jg(xx.textContent, Ux)) : Zx.createTextNode(xx.textContent);
        case fx.CDATA:
          return Zx.createCDATASection(xx.textContent);
        case fx.Comment:
          return Zx.createComment(xx.textContent);
        default:
          return null
      }
    }

    function PZ(xx, px) {
      const {
        doc: gx,
        mirror: Zx,
        skipChild: Px = !1,
        hackCss: Ux = !0,
        afterAppend: bx,
        cache: Fx
      } = px;
      if (Zx.has(xx.id)) {
        const px = Zx.VUx(xx.id),
          gx = Zx.getMeta(px);
        if (kx = xx, (zx = gx) && kx && zx.type === kx.type && (zx.type === fx.Document ? zx.compatMode === kx.compatMode : zx.type === fx.DocumentType ? zx.name === kx.name && zx.publicId === kx.publicId && zx.systemId === kx.systemId : zx.type === fx.Comment || zx.type === fx.Text || zx.type === fx.CDATA ? zx.textContent === kx.textContent : zx.type === fx.Element && zx.tagName === kx.tagName && JSON.stringify(zx.attributes) === JSON.stringify(kx.attributes) && zx.isSVG === kx.isSVG && zx.needBlock === kx.needBlock)) return Zx.VUx(xx.id)
      }
      var zx, kx;
      let sx = ZZ(xx, {
        doc: gx,
        hackCss: Ux,
        cache: Fx
      });
      if (!sx) return null;
      if (xx.rootId && Zx.VUx(xx.rootId) !== gx && Zx.replace(xx.rootId, gx), xx.type === fx.Document && (gx.close(), gx.open(), "BackCompat" === xx.compatMode && xx.childNodes && xx.childNodes[0].type !== fx.DocumentType && (xx.childNodes[0].type === fx.Element && "xmlns" in xx.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === xx.childNodes[0].attributes.xmlns ? gx.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : gx.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), sx = gx), Zx.add(sx, xx), (xx.type === fx.Document || xx.type === fx.Element) && !Px)
        for (const ax of xx.childNodes) {
          const px = PZ(ax, {
            doc: gx,
            mirror: Zx,
            skipChild: !1,
            hackCss: Ux,
            afterAppend: bx,
            cache: Fx
          });
          if (px) {
            if (ax.isShadow && Yx(sx) && sx.shadowRoot) sx.shadowRoot.appendChild(px);
            else if (xx.type === fx.Document && ax.type == fx.Element) {
              const xx = px;
              let gx = null;
              xx.childNodes.forEach((xx => {
                "BODY" === xx.nodeName && (gx = xx)
              })), gx ? (xx.removeChild(gx), sx.appendChild(px), xx.appendChild(gx)) : sx.appendChild(px)
            } else sx.appendChild(px);
            bx && bx(px, ax.id)
          } else console.warn("Failed to rebuild", ax)
        }
      return sx
    }

    function UZ(xx, px) {
      pZ(px);
      const {
        doc: gx,
        onVisit: Zx,
        hackCss: Px = !0,
        afterAppend: Ux,
        cache: bx,
        mirror: Fx = new Lx
      } = px, zx = PZ(xx, {
        doc: gx,
        mirror: Fx,
        skipChild: !1,
        hackCss: Px,
        afterAppend: Ux,
        cache: bx
      });
      return function(xx, px) {
        for (const Zx of xx.getIds()) xx.has(Zx) && (gx = xx.VUx(Zx), px(gx));
        var gx
      }(Fx, (xx => {
        Zx && Zx(xx),
          function(xx, px) {
            const gx = px.getMeta(xx);
            if ((null == gx ? void 0 : gx.type) !== fx.Element) return;
            const Zx = xx;
            for (const Px in gx.attributes) {
              if (!Object.prototype.hasOwnProperty.call(gx.attributes, Px) || !Px.startsWith("rr_")) continue;
              const xx = gx.attributes[Px];
              "rr_scrollLeft" === Px && (Zx.scrollLeft = xx), "rr_scrollTop" === Px && (Zx.scrollTop = xx)
            }
          }(xx, Fx)
      })), zx
    }
    var bZ = Object.defineProperty,
      FZ = (xx, px, gx) => ((xx, px, gx) => px in xx ? bZ(xx, px, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gx
      }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx),
      fZ = Object.defineProperty,
      zZ = (xx, px, gx) => ((xx, px, gx) => px in xx ? fZ(xx, px, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: gx
      }) : xx[px] = gx)(xx, "symbol" !== typeof px ? px + "" : px, gx);
    Date.now().toString();
    let kZ = class {
      constructor() {
        zZ(this, "idNodeMap", new Map), zZ(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var px;
        if (!xx) return -1;
        return (null == (px = this.getMeta(xx)) ? void 0 : px.id) ?? -1
      }
      VUx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const px = this.getId(xx);
        this.idNodeMap.delete(px), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, px) {
        const gx = px.id;
        this.idNodeMap.set(gx, xx), this.nodeMetaMap.set(xx, px)
      }
      replace(xx, px) {
        const gx = this.VUx(xx);
        if (gx) {
          const xx = this.nodeMetaMap.get(gx);
          xx && this.nodeMetaMap.set(px, xx)
        }
        this.idNodeMap.set(xx, px)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function sZ(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function aZ(xx) {
      if (xx.__esModule) return xx;
      var px = xx.default;
      if ("function" == typeof px) {
        var gx = function xx() {
          return this instanceof xx ? Reflect.construct(px, arguments, this.constructor) : px.apply(this, arguments)
        };
        gx.prototype = px.prototype
      } else gx = {};
      return Object.defineProperty(gx, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(px) {
        var Zx = Object.getOwnPropertyDescriptor(xx, px);
        Object.defineProperty(gx, px, Zx.get ? Zx : {
          enumerable: !0,
          get: function() {
            return xx[px]
          }
        })
      })), gx
    }
    var wZ, NZ = {
      exports: {}
    };

    function lZ() {
      if (wZ) return NZ.exports;
      wZ = 1;
      var xx = String,
        px = function() {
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
      return NZ.exports = px(), NZ.exports.createColors = px, NZ.exports
    }
    const IZ = aZ(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var cZ, vZ;

    function dZ() {
      if (vZ) return cZ;
      vZ = 1;
      let xx = lZ(),
        px = IZ;
      class gx extends Error {
        constructor(xx, px, Zx, Px, Ux, bx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, Ux && (this.file = Ux), Px && (this.source = Px), bx && (this.plugin = bx), "undefined" !== typeof px && "undefined" !== typeof Zx && ("number" === typeof px ? (this.line = px, this.column = Zx) : (this.line = px.line, this.column = px.column, this.endLine = Zx.line, this.endColumn = Zx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, gx)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(gx) {
          if (!this.source) return "";
          let Zx = this.source;
          null == gx && (gx = xx.isColorSupported), px && gx && (Zx = px(Zx));
          let Px, Ux, bx = Zx.split(/\r?\n/),
            Fx = Math.max(this.line - 3, 0),
            fx = Math.min(this.line + 2, bx.length),
            zx = String(fx).length;
          if (gx) {
            let {
              bold: px,
              gray: gx,
              red: Zx
            } = xx.createColors(!0);
            Px = xx => px(Zx(xx)), Ux = xx => gx(xx)
          } else Px = Ux = xx => xx;
          return bx.slice(Fx, fx).map(((xx, px) => {
            let gx = Fx + 1 + px,
              Zx = " " + (" " + gx).slice(-zx) + " | ";
            if (gx === this.line) {
              let px = Ux(Zx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Px(">") + Ux(Zx) + xx + "\n " + px + Px("^")
            }
            return " " + Ux(Zx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return cZ = gx, gx.default = gx, cZ
    }
    var YZ, qZ, hZ, nZ, oZ, LZ, TZ, CZ, HZ, BZ, eZ, XZ, yZ, DZ, JZ, QZ, KZ, WZ, tZ, OZ, VZ, MZ, GZ, SZ, uZ, iZ, rZ, mZ, EZ, jZ, RZ, AZ, xP, pP, gP, ZP, PP, UP, bP, FP, fP, zP, kP, sP, aP, wP, NP, lP, IP, cP, vP, dP, YP, qP = {};

    function hP() {
      return YZ || (YZ = 1, qP.isClean = Symbol("isClean"), qP.my = Symbol("my")), qP
    }

    function nP() {
      if (hZ) return qZ;
      hZ = 1;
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
      class px {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, px) {
          let gx = "@" + xx.name,
            Zx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? gx += xx.raws.afterName : Zx && (gx += " "), xx.nodes) this.block(xx, gx + Zx);
          else {
            let Px = (xx.raws.between || "") + (px ? ";" : "");
            this.builder(gx + Zx + Px, xx)
          }
        }
        beforeAfter(xx, px) {
          let gx;
          gx = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === px ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let Zx = xx.parent,
            Px = 0;
          for (; Zx && "root" !== Zx.type;) Px += 1, Zx = Zx.parent;
          if (gx.includes("\n")) {
            let px = this.raw(xx, null, "indent");
            if (px.length)
              for (let xx = 0; xx < Px; xx++) gx += px
          }
          return gx
        }
        block(xx, px) {
          let gx, Zx = this.raw(xx, "between", "beforeOpen");
          this.builder(px + Zx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), gx = this.raw(xx, "after")) : gx = this.raw(xx, "after", "emptyBody"), gx && this.builder(gx), this.builder("}", xx, "end")
        }
        body(xx) {
          let px = xx.nodes.length - 1;
          for (; px > 0 && "comment" === xx.nodes[px].type;) px -= 1;
          let gx = this.raw(xx, "semicolon");
          for (let Zx = 0; Zx < xx.nodes.length; Zx++) {
            let Px = xx.nodes[Zx],
              Ux = this.raw(Px, "before");
            Ux && this.builder(Ux), this.stringify(Px, px !== Zx || gx)
          }
        }
        comment(xx) {
          let px = this.raw(xx, "left", "commentLeft"),
            gx = this.raw(xx, "right", "commentRight");
          this.builder("/*" + px + xx.text + gx + "*/", xx)
        }
        decl(xx, px) {
          let gx = this.raw(xx, "between", "colon"),
            Zx = xx.prop + gx + this.rawValue(xx, "value");
          xx.important && (Zx += xx.raws.important || " !important"), px && (Zx += ";"), this.builder(Zx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(px, gx, Zx) {
          let Px;
          if (Zx || (Zx = gx), gx && (Px = px.raws[gx], "undefined" !== typeof Px)) return Px;
          let Ux = px.parent;
          if ("before" === Zx) {
            if (!Ux || "root" === Ux.type && Ux.first === px) return "";
            if (Ux && "document" === Ux.type) return ""
          }
          if (!Ux) return xx[Zx];
          let bx = px.root();
          if (bx.rawCache || (bx.rawCache = {}), "undefined" !== typeof bx.rawCache[Zx]) return bx.rawCache[Zx];
          if ("before" === Zx || "after" === Zx) return this.beforeAfter(px, Zx);
          {
            let xx = "raw" + ((Fx = Zx)[0].toUpperCase() + Fx.slice(1));
            this[xx] ? Px = this[xx](bx, px) : bx.walk((xx => {
              if (Px = xx.raws[gx], "undefined" !== typeof Px) return !1
            }))
          }
          var Fx;
          return "undefined" === typeof Px && (Px = xx[Zx]), bx.rawCache[Zx] = Px, Px
        }
        rawBeforeClose(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return px = xx.raws.after, px.includes("\n") && (px = px.replace(/[^\n]+$/, "")), !1
          })), px && (px = px.replace(/\S/g, "")), px
        }
        rawBeforeComment(xx, px) {
          let gx;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return gx = xx.raws.before, gx.includes("\n") && (gx = gx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gx ? gx = this.raw(px, null, "beforeDecl") : gx && (gx = gx.replace(/\S/g, "")), gx
        }
        rawBeforeDecl(xx, px) {
          let gx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return gx = xx.raws.before, gx.includes("\n") && (gx = gx.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof gx ? gx = this.raw(px, null, "beforeRule") : gx && (gx = gx.replace(/\S/g, "")), gx
        }
        rawBeforeOpen(xx) {
          let px;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (px = xx.raws.between, "undefined" !== typeof px)) return !1
          })), px
        }
        rawBeforeRule(xx) {
          let px;
          return xx.walk((gx => {
            if (gx.nodes && (gx.parent !== xx || xx.first !== gx) && "undefined" !== typeof gx.raws.before) return px = gx.raws.before, px.includes("\n") && (px = px.replace(/[^\n]+$/, "")), !1
          })), px && (px = px.replace(/\S/g, "")), px
        }
        rawColon(xx) {
          let px;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return px = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), px
        }
        rawEmptyBody(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (px = xx.raws.after, "undefined" !== typeof px)) return !1
          })), px
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let px;
          return xx.walk((gx => {
            let Zx = gx.parent;
            if (Zx && Zx !== xx && Zx.parent && Zx.parent === xx && "undefined" !== typeof gx.raws.before) {
              let xx = gx.raws.before.split("\n");
              return px = xx[xx.length - 1], px = px.replace(/\S/g, ""), !1
            }
          })), px
        }
        rawSemicolon(xx) {
          let px;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (px = xx.raws.semicolon, "undefined" !== typeof px)) return !1
          })), px
        }
        rawValue(xx, px) {
          let gx = xx[px],
            Zx = xx.raws[px];
          return Zx && Zx.value === gx ? Zx.raw : gx
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, px) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, px)
        }
      }
      return qZ = px, px.default = px, qZ
    }

    function oP() {
      if (oZ) return nZ;
      oZ = 1;
      let xx = nP();

      function px(px, gx) {
        new xx(gx).stringify(px)
      }
      return nZ = px, px.default = px, nZ
    }

    function LP() {
      if (TZ) return LZ;
      TZ = 1;
      let {
        isClean: xx,
        my: px
      } = hP(), gx = dZ(), Zx = nP(), Px = oP();

      function Ux(xx, px) {
        let gx = new xx.constructor;
        for (let Zx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, Zx)) continue;
          if ("proxyCache" === Zx) continue;
          let Px = xx[Zx],
            bx = typeof Px;
          "parent" === Zx && "object" === bx ? px && (gx[Zx] = px) : "source" === Zx ? gx[Zx] = Px : Array.isArray(Px) ? gx[Zx] = Px.map((xx => Ux(xx, gx))) : ("object" === bx && null !== Px && (Px = Ux(Px)), gx[Zx] = Px)
        }
        return gx
      }
      class bx {
        constructor() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[px] = !0;
          for (let xx in gx)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let px of gx[xx]) "function" === typeof px.clone ? this.append(px.clone()) : this.append(px)
            } else this[xx] = gx[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let px = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${px.input.from}:${px.start.line}:${px.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let px in xx) this[px] = xx[px];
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
            px = Ux(this);
          for (let gx in xx) px[gx] = xx[gx];
          return px
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            px = this.clone(xx);
          return this.parent.insertAfter(this, px), px
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            px = this.clone(xx);
          return this.parent.insertBefore(this, px), px
        }
        error(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: gx,
              start: Zx
            } = this.rangeBy(px);
            return this.source.input.error(xx, {
              column: Zx.column,
              line: Zx.line
            }, {
              column: gx.column,
              line: gx.line
            }, px)
          }
          return new gx(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, px) => "proxyOf" === px ? xx : "root" === px ? () => xx.root().toProxy() : xx[px],
            set: (xx, px, gx) => (xx[px] === gx || (xx[px] = gx, "prop" !== px && "value" !== px && "name" !== px && "params" !== px && "important" !== px && "text" !== px || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let px = this;
            for (; px = px.parent;) px[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, px) {
          let gx = this.source.start;
          if (xx.index) gx = this.positionInside(xx.index, px);
          else if (xx.word) {
            let Zx = (px = this.toString()).indexOf(xx.word); - 1 !== Zx && (gx = this.positionInside(Zx, px))
          }
          return gx
        }
        positionInside(xx, px) {
          let gx = px || this.toString(),
            Zx = this.source.start.column,
            Px = this.source.start.line;
          for (let Ux = 0; Ux < xx; Ux++) "\n" === gx[Ux] ? (Zx = 1, Px += 1) : Zx += 1;
          return {
            column: Zx,
            line: Px
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let px = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            gx = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: px.column + 1,
              line: px.line
            };
          if (xx.word) {
            let Zx = this.toString(),
              Px = Zx.indexOf(xx.word); - 1 !== Px && (px = this.positionInside(Px, Zx), gx = this.positionInside(Px + xx.word.length, Zx))
          } else xx.start ? px = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (px = this.positionInside(xx.index)), xx.end ? gx = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? gx = this.positionInside(xx.endIndex) : xx.index && (gx = this.positionInside(xx.index + 1));
          return (gx.line < px.line || gx.line === px.line && gx.column <= px.column) && (gx = {
            column: px.column + 1,
            line: px.line
          }), {
            end: gx,
            start: px
          }
        }
        raw(xx, px) {
          return (new Zx).raw(this, xx, px)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Zx = this,
              Px = !1;
            for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
            for (let xx of px) xx === this ? Px = !0 : Px ? (this.parent.insertAfter(Zx, xx), Zx = xx) : this.parent.insertBefore(Zx, xx);
            Px || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, px) {
          let gx = {},
            Zx = null == px;
          px = px || new Map;
          let Px = 0;
          for (let Ux in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Ux)) continue;
            if ("parent" === Ux || "proxyCache" === Ux) continue;
            let xx = this[Ux];
            if (Array.isArray(xx)) gx[Ux] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, px) : xx));
            else if ("object" === typeof xx && xx.toJSON) gx[Ux] = xx.toJSON(null, px);
            else if ("source" === Ux) {
              let Zx = px.get(xx.input);
              null == Zx && (Zx = Px, px.set(xx.input, Px), Px++), gx[Ux] = {
                end: xx.end,
                inputId: Zx,
                start: xx.start
              }
            } else gx[Ux] = xx
          }
          return Zx && (gx.inputs = [...px.keys()].map((xx => xx.toJSON()))), gx
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Px;
          xx.stringify && (xx = xx.stringify);
          let px = "";
          return xx(this, (xx => {
            px += xx
          })), px
        }
        warn(xx, px, gx) {
          let Zx = {
            node: this
          };
          for (let Px in gx) Zx[Px] = gx[Px];
          return xx.warn(px, Zx)
        }
        get proxyOf() {
          return this
        }
      }
      return LZ = bx, bx.default = bx, LZ
    }

    function TP() {
      if (HZ) return CZ;
      HZ = 1;
      let xx = LP();
      class px extends xx {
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
      return CZ = px, px.default = px, CZ
    }

    function CP() {
      if (eZ) return BZ;
      eZ = 1;
      return BZ = {
        nanoid: function() {
          let xx = "",
            px = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; px--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let gx = "",
              Zx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : px;
            for (; Zx--;) gx += xx[Math.random() * xx.length | 0];
            return gx
          }
        }
      }, BZ
    }

    function HP() {
      if (yZ) return XZ;
      yZ = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = IZ, {
        existsSync: gx,
        readFileSync: Zx
      } = IZ, {
        dirname: Px,
        join: Ux
      } = IZ;
      class bx {
        constructor(xx, px) {
          if (!1 === px.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let gx = px.map ? px.map.prev : void 0,
            Zx = this.loadMap(px.from, gx);
          !this.mapFile && px.from && (this.mapFile = px.from), this.mapFile && (this.root = Px(this.mapFile)), Zx && (this.text = Zx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return px = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(px, "base64").toString() : window.atob(px);
          var px;
          let gx = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + gx)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let px = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!px) return;
          let gx = xx.lastIndexOf(px.pop()),
            Zx = xx.indexOf("*/", gx);
          gx > -1 && Zx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(gx, Zx)))
        }
        loadFile(xx) {
          if (this.root = Px(xx), gx(xx)) return this.mapFile = xx, Zx(xx, "utf-8").toString().trim()
        }
        loadMap(gx, Zx) {
          if (!1 === Zx) return !1;
          if (Zx) {
            if ("string" === typeof Zx) return Zx;
            if ("function" !== typeof Zx) {
              if (Zx instanceof xx) return px.fromSourceMap(Zx).toString();
              if (Zx instanceof px) return Zx.toString();
              if (this.isMap(Zx)) return JSON.stringify(Zx);
              throw new Error("Unsupported previous source map format: " + Zx.toString())
            } {
              let xx = Zx(gx);
              if (xx) {
                let px = this.loadFile(xx);
                if (!px) throw new Error("Unable to load previous source map: " + xx.toString());
                return px
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return gx && (xx = Ux(Px(gx), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, px) {
          return !!xx && xx.substr(0, px.length) === px
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return XZ = bx, bx.default = bx, XZ
    }

    function BP() {
      if (JZ) return DZ;
      JZ = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = IZ, {
        fileURLToPath: gx,
        pathToFileURL: Zx
      } = IZ, {
        isAbsolute: Px,
        resolve: Ux
      } = IZ, {
        nanoid: bx
      } = CP(), Fx = IZ, fx = dZ(), zx = HP(), kx = Symbol("fromOffsetCache"), sx = Boolean(xx && px), ax = Boolean(Ux && Px);
      class wx {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, px.from && (!ax || /^\w+:\/\//.test(px.from) || Px(px.from) ? this.file = px.from : this.file = Ux(px.from)), ax && sx) {
            let xx = new zx(this.css, px);
            if (xx.text) {
              this.map = xx;
              let px = xx.consumer().file;
              !this.file && px && (this.file = this.mapResolve(px))
            }
          }
          this.file || (this.id = "<input css " + bx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, px, gx) {
          let Px, Ux, bx, Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (px && "object" === typeof px) {
            let xx = px,
              Zx = gx;
            if ("number" === typeof xx.offset) {
              let Zx = this.fromOffset(xx.offset);
              px = Zx.line, gx = Zx.col
            } else px = xx.line, gx = xx.column;
            if ("number" === typeof Zx.offset) {
              let xx = this.fromOffset(Zx.offset);
              Ux = xx.line, bx = xx.col
            } else Ux = Zx.line, bx = Zx.column
          } else if (!gx) {
            let xx = this.fromOffset(px);
            px = xx.line, gx = xx.col
          }
          let zx = this.origin(px, gx, Ux, bx);
          return Px = zx ? new fx(xx, void 0 === zx.endLine ? zx.line : {
            column: zx.column,
            line: zx.line
          }, void 0 === zx.endLine ? zx.column : {
            column: zx.endColumn,
            line: zx.endLine
          }, zx.source, zx.file, Fx.plugin) : new fx(xx, void 0 === Ux ? px : {
            column: gx,
            line: px
          }, void 0 === Ux ? gx : {
            column: bx,
            line: Ux
          }, this.css, this.file, Fx.plugin), Px.input = {
            column: gx,
            endColumn: bx,
            endLine: Ux,
            line: px,
            source: this.css
          }, this.file && (Zx && (Px.input.url = Zx(this.file).toString()), Px.input.file = this.file), Px
        }
        fromOffset(xx) {
          let px, gx;
          if (this[kx]) gx = this[kx];
          else {
            let xx = this.css.split("\n");
            gx = new Array(xx.length);
            let px = 0;
            for (let Zx = 0, Px = xx.length; Zx < Px; Zx++) gx[Zx] = px, px += xx[Zx].length + 1;
            this[kx] = gx
          }
          px = gx[gx.length - 1];
          let Zx = 0;
          if (xx >= px) Zx = gx.length - 1;
          else {
            let px, Px = gx.length - 2;
            for (; Zx < Px;)
              if (px = Zx + (Px - Zx >> 1), xx < gx[px]) Px = px - 1;
              else {
                if (!(xx >= gx[px + 1])) {
                  Zx = px;
                  break
                }
                Zx = px + 1
              }
          }
          return {
            col: xx - gx[Zx] + 1,
            line: Zx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : Ux(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, px, Ux, bx) {
          if (!this.map) return !1;
          let Fx, fx, zx = this.map.consumer(),
            kx = zx.originalPositionFor({
              column: px,
              line: xx
            });
          if (!kx.source) return !1;
          "number" === typeof Ux && (Fx = zx.originalPositionFor({
            column: bx,
            line: Ux
          })), fx = Px(kx.source) ? Zx(kx.source) : new URL(kx.source, this.map.consumer().sourceRoot || Zx(this.map.mapFile));
          let sx = {
            column: kx.column,
            endColumn: Fx && Fx.column,
            endLine: Fx && Fx.line,
            line: kx.line,
            url: fx.toString()
          };
          if ("file:" === fx.protocol) {
            if (!gx) throw new Error("file: protocol is not available in this PostCSS build");
            sx.file = gx(fx)
          }
          let ax = zx.sourceContentFor(kx.source);
          return ax && (sx.source = ax), sx
        }
        toJSON() {
          let xx = {};
          for (let px of ["hasBOM", "css", "file", "id"]) null != this[px] && (xx[px] = this[px]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return DZ = wx, wx.default = wx, Fx && Fx.registerInput && Fx.registerInput(wx), DZ
    }

    function eP() {
      if (KZ) return QZ;
      KZ = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: px
      } = IZ, {
        dirname: gx,
        relative: Zx,
        resolve: Px,
        sep: Ux
      } = IZ, {
        pathToFileURL: bx
      } = IZ, Fx = BP(), fx = Boolean(xx && px), zx = Boolean(gx && Px && Zx && Ux);
      return QZ = class {
        constructor(xx, px, gx, Zx) {
          this.stringify = xx, this.mapOpts = gx.map || {}, this.root = px, this.opts = gx, this.css = Zx, this.originalCSS = Zx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let px = "\n";
          this.css.includes("\r\n") && (px = "\r\n"), this.css += px + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let px of this.previous()) {
            let Zx, Px = this.toUrl(this.path(px.file)),
              Ux = px.root || gx(px.file);
            !1 === this.mapOpts.sourcesContent ? (Zx = new xx(px.text), Zx.sourcesContent && (Zx.sourcesContent = null)) : Zx = px.consumer(), this.map.applySourceMap(Zx, Px, this.toUrl(this.path(Ux)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let px = this.root.nodes.length - 1; px >= 0; px--) xx = this.root.nodes[px], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(px)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), zx && fx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (px => {
              xx += px
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = px.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new px({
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
          this.css = "", this.map = new px({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, gx, Zx = 1,
            Px = 1,
            Ux = "<no source>",
            bx = {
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
          this.stringify(this.root, ((px, Fx, fx) => {
            if (this.css += px, Fx && "end" !== fx && (bx.generated.line = Zx, bx.generated.column = Px - 1, Fx.source && Fx.source.start ? (bx.source = this.sourcePath(Fx), bx.original.line = Fx.source.start.line, bx.original.column = Fx.source.start.column - 1, this.map.addMapping(bx)) : (bx.source = Ux, bx.original.line = 1, bx.original.column = 0, this.map.addMapping(bx))), xx = px.match(/\n/g), xx ? (Zx += xx.length, gx = px.lastIndexOf("\n"), Px = px.length - gx) : Px += px.length, Fx && "start" !== fx) {
              let xx = Fx.parent || {
                raws: {}
              };
              ("decl" === Fx.type || "atrule" === Fx.type && !Fx.nodes) && Fx === xx.last && !xx.raws.semicolon || (Fx.source && Fx.source.end ? (bx.source = this.sourcePath(Fx), bx.original.line = Fx.source.end.line, bx.original.column = Fx.source.end.column - 1, bx.generated.line = Zx, bx.generated.column = Px - 2, this.map.addMapping(bx)) : (bx.source = Ux, bx.original.line = 1, bx.original.column = 0, bx.generated.line = Zx, bx.generated.column = Px - 1, this.map.addMapping(bx)))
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
          let px = this.memoizedPaths.get(xx);
          if (px) return px;
          let Ux = this.opts.to ? gx(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Ux = gx(Px(Ux, this.mapOpts.annotation)));
          let bx = Zx(Ux, xx);
          return this.memoizedPaths.set(xx, bx), bx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let px = xx.source.input.map;
                this.previousMaps.includes(px) || this.previousMaps.push(px)
              }
            }));
            else {
              let xx = new Fx(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((px => {
            if (px.source) {
              let gx = px.source.input.from;
              if (gx && !xx[gx]) {
                xx[gx] = !0;
                let Zx = this.usesFileUrls ? this.toFileUrl(gx) : this.toUrl(this.path(gx));
                this.map.setSourceContent(Zx, px.source.input.css)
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
          let px = this.memoizedFileURLs.get(xx);
          if (px) return px;
          if (bx) {
            let px = bx(xx).toString();
            return this.memoizedFileURLs.set(xx, px), px
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let px = this.memoizedURLs.get(xx);
          if (px) return px;
          "\\" === Ux && (xx = xx.replace(/\\/g, "/"));
          let gx = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, gx), gx
        }
      }
    }

    function XP() {
      if (tZ) return WZ;
      tZ = 1;
      let xx = LP();
      class px extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return WZ = px, px.default = px, WZ
    }

    function yP() {
      if (VZ) return OZ;
      VZ = 1;
      let xx, px, gx, Zx, {
          isClean: Px,
          my: Ux
        } = hP(),
        bx = TP(),
        Fx = XP(),
        fx = LP();

      function zx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = zx(xx.nodes)), delete xx.source, xx)))
      }

      function kx(xx) {
        if (xx[Px] = !1, xx.proxyOf.nodes)
          for (let px of xx.proxyOf.nodes) kx(px)
      }
      class sx extends fx {
        append() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          for (let Zx of px) {
            let xx = this.normalize(Zx, this.last);
            for (let px of xx) this.proxyOf.nodes.push(px)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let px of this.nodes) px.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let px, gx, Zx = this.getIterator();
          for (; this.indexes[Zx] < this.proxyOf.nodes.length && (px = this.indexes[Zx], gx = xx(this.proxyOf.nodes[px], px), !1 !== gx);) this.indexes[Zx] += 1;
          return delete this.indexes[Zx], gx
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
            get: (xx, px) => "proxyOf" === px ? xx : xx[px] ? "each" === px || "string" === typeof px && px.startsWith("walk") ? function() {
              for (var gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
              return xx[px](...Zx.map((xx => "function" === typeof xx ? (px, gx) => xx(px.toProxy(), gx) : xx)))
            } : "every" === px || "some" === px ? gx => xx[px]((function(xx) {
              for (var px = arguments.length, Zx = new Array(px > 1 ? px - 1 : 0), Px = 1; Px < px; Px++) Zx[Px - 1] = arguments[Px];
              return gx(xx.toProxy(), ...Zx)
            })) : "root" === px ? () => xx.root().toProxy() : "nodes" === px ? xx.nodes.map((xx => xx.toProxy())) : "first" === px || "last" === px ? xx[px].toProxy() : xx[px] : xx[px],
            set: (xx, px, gx) => (xx[px] === gx || (xx[px] = gx, "name" !== px && "params" !== px && "selector" !== px || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, px) {
          let gx, Zx = this.index(xx),
            Px = this.normalize(px, this.proxyOf.nodes[Zx]).reverse();
          Zx = this.index(xx);
          for (let Ux of Px) this.proxyOf.nodes.splice(Zx + 1, 0, Ux);
          for (let Ux in this.indexes) gx = this.indexes[Ux], Zx < gx && (this.indexes[Ux] = gx + Px.length);
          return this.markDirty(), this
        }
        insertBefore(xx, px) {
          let gx, Zx = this.index(xx),
            Px = 0 === Zx && "prepend",
            Ux = this.normalize(px, this.proxyOf.nodes[Zx], Px).reverse();
          Zx = this.index(xx);
          for (let bx of Ux) this.proxyOf.nodes.splice(Zx, 0, bx);
          for (let bx in this.indexes) gx = this.indexes[bx], Zx <= gx && (this.indexes[bx] = gx + Ux.length);
          return this.markDirty(), this
        }
        normalize(Zx, fx) {
          if ("string" === typeof Zx) Zx = zx(xx(Zx).nodes);
          else if ("undefined" === typeof Zx) Zx = [];
          else if (Array.isArray(Zx)) {
            Zx = Zx.slice(0);
            for (let xx of Zx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === Zx.type && "document" !== this.type) {
            Zx = Zx.nodes.slice(0);
            for (let xx of Zx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (Zx.type) Zx = [Zx];
          else if (Zx.prop) {
            if ("undefined" === typeof Zx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Zx.value && (Zx.value = String(Zx.value)), Zx = [new bx(Zx)]
          } else if (Zx.selector) Zx = [new px(Zx)];
          else if (Zx.name) Zx = [new gx(Zx)];
          else {
            if (!Zx.text) throw new Error("Unknown node type in node creation");
            Zx = [new Fx(Zx)]
          }
          return Zx.map((xx => (xx[Ux] || sx.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[Px] && kx(xx), "undefined" === typeof xx.raws.before && fx && "undefined" !== typeof fx.raws.before && (xx.raws.before = fx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          px = px.reverse();
          for (let Zx of px) {
            let xx = this.normalize(Zx, this.first, "prepend").reverse();
            for (let px of xx) this.proxyOf.nodes.unshift(px);
            for (let px in this.indexes) this.indexes[px] = this.indexes[px] + xx.length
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
          let px;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let gx in this.indexes) px = this.indexes[gx], px >= xx && (this.indexes[gx] = px - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, px, gx) {
          return gx || (gx = px, px = {}), this.walkDecls((Zx => {
            px.props && !px.props.includes(Zx.prop) || px.fast && !Zx.value.includes(px.fast) || (Zx.value = Zx.value.replace(xx, gx))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((px, gx) => {
            let Zx;
            try {
              Zx = xx(px, gx)
            } catch (Px) {
              throw px.addToError(Px)
            }
            return !1 !== Zx && px.walk && (Zx = px.walk(xx)), Zx
          }))
        }
        walkAtRules(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("atrule" === gx.type && xx.test(gx.name)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("atrule" === gx.type && gx.name === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("atrule" === xx.type) return px(xx, gx)
          })))
        }
        walkComments(xx) {
          return this.walk(((px, gx) => {
            if ("comment" === px.type) return xx(px, gx)
          }))
        }
        walkDecls(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("decl" === gx.type && xx.test(gx.prop)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("decl" === gx.type && gx.prop === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("decl" === xx.type) return px(xx, gx)
          })))
        }
        walkRules(xx, px) {
          return px ? xx instanceof RegExp ? this.walk(((gx, Zx) => {
            if ("rule" === gx.type && xx.test(gx.selector)) return px(gx, Zx)
          })) : this.walk(((gx, Zx) => {
            if ("rule" === gx.type && gx.selector === xx) return px(gx, Zx)
          })) : (px = xx, this.walk(((xx, gx) => {
            if ("rule" === xx.type) return px(xx, gx)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return sx.registerParse = px => {
        xx = px
      }, sx.registerRule = xx => {
        px = xx
      }, sx.registerAtRule = xx => {
        gx = xx
      }, sx.registerRoot = xx => {
        Zx = xx
      }, OZ = sx, sx.default = sx, sx.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, gx.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, px.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, bx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, Fx.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, Zx.prototype), xx[Ux] = !0, xx.nodes && xx.nodes.forEach((xx => {
          sx.rebuild(xx)
        }))
      }, OZ
    }

    function DP() {
      if (GZ) return MZ;
      GZ = 1;
      let xx, px, gx = yP();
      class Zx extends gx {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new px, this, gx).stringify()
        }
      }
      return Zx.registerLazyResult = px => {
        xx = px
      }, Zx.registerProcessor = xx => {
        px = xx
      }, MZ = Zx, Zx.default = Zx, MZ
    }

    function JP() {
      if (uZ) return SZ;
      uZ = 1;
      let xx = {};
      return SZ = function(px) {
        xx[px] || (xx[px] = !0, "undefined" !== typeof console && console.warn && console.warn(px))
      }
    }

    function QP() {
      if (rZ) return iZ;
      rZ = 1;
      class xx {
        constructor(xx) {
          let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, px.node && px.node.source) {
            let xx = px.node.rangeBy(px);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let gx in px) this[gx] = px[gx]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return iZ = xx, xx.default = xx, iZ
    }

    function KP() {
      if (EZ) return mZ;
      EZ = 1;
      let xx = QP();
      class px {
        constructor(xx, px, gx) {
          this.processor = xx, this.messages = [], this.root = px, this.opts = gx, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(px) {
          let gx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          gx.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (gx.plugin = this.lastPlugin.postcssPlugin);
          let Zx = new xx(px, gx);
          return this.messages.push(Zx), Zx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return mZ = px, px.default = px, mZ
    }

    function WP() {
      if (xP) return AZ;
      xP = 1;
      let xx = yP();
      class px extends xx {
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
      return AZ = px, px.default = px, xx.registerAtRule(px), AZ
    }

    function tP() {
      if (gP) return pP;
      gP = 1;
      let xx, px, gx = yP();
      class Zx extends gx {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, px, gx) {
          let Zx = super.normalize(xx);
          if (px)
            if ("prepend" === gx) this.nodes.length > 1 ? px.raws.before = this.nodes[1].raws.before : delete px.raws.before;
            else if (this.first !== px)
            for (let Px of Zx) Px.raws.before = px.raws.before;
          return Zx
        }
        removeChild(xx, px) {
          let gx = this.index(xx);
          return !px && 0 === gx && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[gx].raws.before), super.removeChild(xx)
        }
        toResult() {
          let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new px, this, gx).stringify()
        }
      }
      return Zx.registerLazyResult = px => {
        xx = px
      }, Zx.registerProcessor = xx => {
        px = xx
      }, pP = Zx, Zx.default = Zx, gx.registerRoot(Zx), pP
    }

    function OP() {
      if (PP) return ZP;
      PP = 1;
      let xx = {
        comma: px => xx.split(px, [","], !0),
        space: px => xx.split(px, [" ", "\n", "\t"]),
        split(xx, px, gx) {
          let Zx = [],
            Px = "",
            Ux = !1,
            bx = 0,
            Fx = !1,
            fx = "",
            zx = !1;
          for (let kx of xx) zx ? zx = !1 : "\\" === kx ? zx = !0 : Fx ? kx === fx && (Fx = !1) : '"' === kx || "'" === kx ? (Fx = !0, fx = kx) : "(" === kx ? bx += 1 : ")" === kx ? bx > 0 && (bx -= 1) : 0 === bx && px.includes(kx) && (Ux = !0), Ux ? ("" !== Px && Zx.push(Px.trim()), Px = "", Ux = !1) : Px += kx;
          return (gx || "" !== Px) && Zx.push(Px.trim()), Zx
        }
      };
      return ZP = xx, xx.default = xx, ZP
    }

    function VP() {
      if (bP) return UP;
      bP = 1;
      let xx = yP(),
        px = OP();
      class gx extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return px.comma(this.selector)
        }
        set selectors(xx) {
          let px = this.selector ? this.selector.match(/,\s*/) : null,
            gx = px ? px[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(gx)
        }
      }
      return UP = gx, gx.default = gx, xx.registerRule(gx), UP
    }

    function MP() {
      if (fP) return FP;
      fP = 1;
      let xx = TP(),
        px = function() {
          if (RZ) return jZ;
          RZ = 1;
          const xx = "'".charCodeAt(0),
            px = '"'.charCodeAt(0),
            gx = "\\".charCodeAt(0),
            Zx = "/".charCodeAt(0),
            Px = "\n".charCodeAt(0),
            Ux = " ".charCodeAt(0),
            bx = "\f".charCodeAt(0),
            Fx = "\t".charCodeAt(0),
            fx = "\r".charCodeAt(0),
            zx = "[".charCodeAt(0),
            kx = "]".charCodeAt(0),
            sx = "(".charCodeAt(0),
            ax = ")".charCodeAt(0),
            wx = "{".charCodeAt(0),
            Nx = "}".charCodeAt(0),
            lx = ";".charCodeAt(0),
            Ix = "*".charCodeAt(0),
            cx = ":".charCodeAt(0),
            vx = "@".charCodeAt(0),
            dx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Yx = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            qx = /.[\r\n"'(/\\]/,
            hx = /[\da-f]/i;
          return jZ = function(nx) {
            let ox, Lx, Tx, Cx, Hx, Bx, ex, Xx, yx, Dx, Jx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Qx = nx.css.valueOf(),
              Kx = Jx.ignoreErrors,
              Wx = Qx.length,
              tx = 0,
              Ox = [],
              Vx = [];

            function Mx(xx) {
              throw nx.error("Unclosed " + xx, tx)
            }
            return {
              back: function(xx) {
                Vx.push(xx)
              },
              endOfFile: function() {
                return 0 === Vx.length && tx >= Wx
              },
              nextToken: function(nx) {
                if (Vx.length) return Vx.pop();
                if (tx >= Wx) return;
                let Jx = !!nx && nx.ignoreUnclosed;
                switch (ox = Qx.charCodeAt(tx), ox) {
                  case Px:
                  case Ux:
                  case Fx:
                  case fx:
                  case bx:
                    Lx = tx;
                    do {
                      Lx += 1, ox = Qx.charCodeAt(Lx)
                    } while (ox === Ux || ox === Px || ox === Fx || ox === fx || ox === bx);
                    Dx = ["space", Qx.slice(tx, Lx)], tx = Lx - 1;
                    break;
                  case zx:
                  case kx:
                  case wx:
                  case Nx:
                  case cx:
                  case lx:
                  case ax: {
                    let xx = String.fromCharCode(ox);
                    Dx = [xx, xx, tx];
                    break
                  }
                  case sx:
                    if (Xx = Ox.length ? Ox.pop()[1] : "", yx = Qx.charCodeAt(tx + 1), "url" === Xx && yx !== xx && yx !== px && yx !== Ux && yx !== Px && yx !== Fx && yx !== bx && yx !== fx) {
                      Lx = tx;
                      do {
                        if (Bx = !1, Lx = Qx.indexOf(")", Lx + 1), -1 === Lx) {
                          if (Kx || Jx) {
                            Lx = tx;
                            break
                          }
                          Mx("bracket")
                        }
                        for (ex = Lx; Qx.charCodeAt(ex - 1) === gx;) ex -= 1, Bx = !Bx
                      } while (Bx);
                      Dx = ["brackets", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx
                    } else Lx = Qx.indexOf(")", tx + 1), Cx = Qx.slice(tx, Lx + 1), -1 === Lx || qx.test(Cx) ? Dx = ["(", "(", tx] : (Dx = ["brackets", Cx, tx, Lx], tx = Lx);
                    break;
                  case xx:
                  case px:
                    Tx = ox === xx ? "'" : '"', Lx = tx;
                    do {
                      if (Bx = !1, Lx = Qx.indexOf(Tx, Lx + 1), -1 === Lx) {
                        if (Kx || Jx) {
                          Lx = tx + 1;
                          break
                        }
                        Mx("string")
                      }
                      for (ex = Lx; Qx.charCodeAt(ex - 1) === gx;) ex -= 1, Bx = !Bx
                    } while (Bx);
                    Dx = ["string", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  case vx:
                    dx.lastIndex = tx + 1, dx.test(Qx), Lx = 0 === dx.lastIndex ? Qx.length - 1 : dx.lastIndex - 2, Dx = ["at-word", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  case gx:
                    for (Lx = tx, Hx = !0; Qx.charCodeAt(Lx + 1) === gx;) Lx += 1, Hx = !Hx;
                    if (ox = Qx.charCodeAt(Lx + 1), Hx && ox !== Zx && ox !== Ux && ox !== Px && ox !== Fx && ox !== fx && ox !== bx && (Lx += 1, hx.test(Qx.charAt(Lx)))) {
                      for (; hx.test(Qx.charAt(Lx + 1));) Lx += 1;
                      Qx.charCodeAt(Lx + 1) === Ux && (Lx += 1)
                    }
                    Dx = ["word", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx;
                    break;
                  default:
                    ox === Zx && Qx.charCodeAt(tx + 1) === Ix ? (Lx = Qx.indexOf("*/", tx + 2) + 1, 0 === Lx && (Kx || Jx ? Lx = Qx.length : Mx("comment")), Dx = ["comment", Qx.slice(tx, Lx + 1), tx, Lx], tx = Lx) : (Yx.lastIndex = tx + 1, Yx.test(Qx), Lx = 0 === Yx.lastIndex ? Qx.length - 1 : Yx.lastIndex - 2, Dx = ["word", Qx.slice(tx, Lx + 1), tx, Lx], Ox.push(Dx), tx = Lx)
                }
                return tx++, Dx
              },
              position: function() {
                return tx
              }
            }
          }, jZ
        }(),
        gx = XP(),
        Zx = WP(),
        Px = tP(),
        Ux = VP();
      const bx = {
        empty: !0,
        space: !0
      };
      return FP = class {
        constructor(xx) {
          this.input = xx, this.root = new Px, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let px, gx, Px, Ux = new Zx;
          Ux.name = xx[1].slice(1), "" === Ux.name && this.unnamedAtrule(Ux, xx), this.init(Ux, xx[2]);
          let bx = !1,
            Fx = !1,
            fx = [],
            zx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (px = (xx = this.tokenizer.nextToken())[0], "(" === px || "[" === px ? zx.push("(" === px ? ")" : "]") : "{" === px && zx.length > 0 ? zx.push("}") : px === zx[zx.length - 1] && zx.pop(), 0 === zx.length) {
              if (";" === px) {
                Ux.source.end = this.Qq(xx[2]), Ux.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === px) {
                Fx = !0;
                break
              }
              if ("}" === px) {
                if (fx.length > 0) {
                  for (Px = fx.length - 1, gx = fx[Px]; gx && "space" === gx[0];) gx = fx[--Px];
                  gx && (Ux.source.end = this.Qq(gx[3] || gx[2]), Ux.source.end.offset++)
                }
                this.end(xx);
                break
              }
              fx.push(xx)
            } else fx.push(xx);
            if (this.tokenizer.endOfFile()) {
              bx = !0;
              break
            }
          }
          Ux.raws.between = this.spacesAndCommentsFromEnd(fx), fx.length ? (Ux.raws.afterName = this.spacesAndCommentsFromStart(fx), this.raw(Ux, "params", fx), bx && (xx = fx[fx.length - 1], Ux.source.end = this.Qq(xx[3] || xx[2]), Ux.source.end.offset++, this.spaces = Ux.raws.between, Ux.raws.between = "")) : (Ux.raws.afterName = "", Ux.params = ""), Fx && (Ux.nodes = [], this.current = Ux)
        }
        checkMissedSemicolon(xx) {
          let px = this.colon(xx);
          if (!1 === px) return;
          let gx, Zx = 0;
          for (let Px = px - 1; Px >= 0 && (gx = xx[Px], "space" === gx[0] || (Zx += 1, 2 !== Zx)); Px--);
          throw this.input.error("Missed semicolon", "word" === gx[0] ? gx[3] + 1 : gx[2])
        }
        colon(xx) {
          let px, gx, Zx, Px = 0;
          for (let [Ux, bx] of xx.entries()) {
            if (px = bx, gx = px[0], "(" === gx && (Px += 1), ")" === gx && (Px -= 1), 0 === Px && ":" === gx) {
              if (Zx) {
                if ("word" === Zx[0] && "progid" === Zx[1]) continue;
                return Ux
              }
              this.doubleColon(px)
            }
            Zx = px
          }
          return !1
        }
        comment(xx) {
          let px = new gx;
          this.init(px, xx[2]), px.source.end = this.Qq(xx[3] || xx[2]), px.source.end.offset++;
          let Zx = xx[1].slice(2, -2);
          if (/^\s*$/.test(Zx)) px.text = "", px.raws.left = Zx, px.raws.right = "";
          else {
            let xx = Zx.match(/^(\s*)([^]*\S)(\s*)$/);
            px.text = xx[2], px.raws.left = xx[1], px.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = px(this.input)
        }
        decl(px, gx) {
          let Zx = new xx;
          this.init(Zx, px[0][2]);
          let Px, Ux = px[px.length - 1];
          for (";" === Ux[0] && (this.semicolon = !0, px.pop()), Zx.source.end = this.Qq(Ux[3] || Ux[2] || function(xx) {
              for (let px = xx.length - 1; px >= 0; px--) {
                let gx = xx[px],
                  Zx = gx[3] || gx[2];
                if (Zx) return Zx
              }
            }(px)), Zx.source.end.offset++;
            "word" !== px[0][0];) 1 === px.length && this.unknownWord(px), Zx.raws.before += px.shift()[1];
          for (Zx.source.start = this.Qq(px[0][2]), Zx.prop = ""; px.length;) {
            let xx = px[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            Zx.prop += px.shift()[1]
          }
          for (Zx.raws.between = ""; px.length;) {
            if (Px = px.shift(), ":" === Px[0]) {
              Zx.raws.between += Px[1];
              break
            }
            "word" === Px[0] && /\w/.test(Px[1]) && this.unknownWord([Px]), Zx.raws.between += Px[1]
          }
          "_" !== Zx.prop[0] && "*" !== Zx.prop[0] || (Zx.raws.before += Zx.prop[0], Zx.prop = Zx.prop.slice(1));
          let bx, Fx = [];
          for (; px.length && (bx = px[0][0], "space" === bx || "comment" === bx);) Fx.push(px.shift());
          this.precheckMissedSemicolon(px);
          for (let xx = px.length - 1; xx >= 0; xx--) {
            if (Px = px[xx], "!important" === Px[1].toLowerCase()) {
              Zx.important = !0;
              let gx = this.stringFrom(px, xx);
              gx = this.spacesFromEnd(px) + gx, " !important" !== gx && (Zx.raws.important = gx);
              break
            }
            if ("important" === Px[1].toLowerCase()) {
              let gx = px.slice(0),
                Px = "";
              for (let px = xx; px > 0; px--) {
                let xx = gx[px][0];
                if (0 === Px.trim().indexOf("!") && "space" !== xx) break;
                Px = gx.pop()[1] + Px
              }
              0 === Px.trim().indexOf("!") && (Zx.important = !0, Zx.raws.important = Px, px = gx)
            }
            if ("space" !== Px[0] && "comment" !== Px[0]) break
          }
          px.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (Zx.raws.between += Fx.map((xx => xx[1])).join(""), Fx = []), this.raw(Zx, "value", Fx.concat(px), gx), Zx.value.includes(":") && !gx && this.checkMissedSemicolon(px)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let px = new Ux;
          this.init(px, xx[2]), px.selector = "", px.raws.between = "", this.current = px
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.Qq(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.Qq(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        Qq(xx) {
          let px = this.input.fromOffset(xx);
          return {
            column: px.col,
            line: px.line,
            offset: xx
          }
        }
        init(xx, px) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.Qq(px)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let px = !1,
            gx = null,
            Zx = !1,
            Px = null,
            Ux = [],
            bx = xx[1].startsWith("--"),
            Fx = [],
            fx = xx;
          for (; fx;) {
            if (gx = fx[0], Fx.push(fx), "(" === gx || "[" === gx) Px || (Px = fx), Ux.push("(" === gx ? ")" : "]");
            else if (bx && Zx && "{" === gx) Px || (Px = fx), Ux.push("}");
            else if (0 === Ux.length) {
              if (";" === gx) {
                if (Zx) return void this.decl(Fx, bx);
                break
              }
              if ("{" === gx) return void this.rule(Fx);
              if ("}" === gx) {
                this.tokenizer.back(Fx.pop()), px = !0;
                break
              }
              ":" === gx && (Zx = !0)
            } else gx === Ux[Ux.length - 1] && (Ux.pop(), 0 === Ux.length && (Px = null));
            fx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (px = !0), Ux.length > 0 && this.unclosedBracket(Px), px && Zx) {
            if (!bx)
              for (; Fx.length && (fx = Fx[Fx.length - 1][0], "space" === fx || "comment" === fx);) this.tokenizer.back(Fx.pop());
            this.decl(Fx, bx)
          } else this.unknownWord(Fx)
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
        raw(xx, px, gx, Zx) {
          let Px, Ux, Fx, fx, zx = gx.length,
            kx = "",
            sx = !0;
          for (let ax = 0; ax < zx; ax += 1) Px = gx[ax], Ux = Px[0], "space" !== Ux || ax !== zx - 1 || Zx ? "comment" === Ux ? (fx = gx[ax - 1] ? gx[ax - 1][0] : "empty", Fx = gx[ax + 1] ? gx[ax + 1][0] : "empty", bx[fx] || bx[Fx] || "," === kx.slice(-1) ? sx = !1 : kx += Px[1]) : kx += Px[1] : sx = !1;
          if (!sx) {
            let Zx = gx.reduce(((xx, px) => xx + px[1]), "");
            xx.raws[px] = {
              raw: Zx,
              value: kx
            }
          }
          xx[px] = kx
        }
        rule(xx) {
          xx.pop();
          let px = new Ux;
          this.init(px, xx[0][2]), px.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(px, "selector", xx), this.current = px
        }
        spacesAndCommentsFromEnd(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[xx.length - 1][0], "space" === px || "comment" === px);) gx = xx.pop()[1] + gx;
          return gx
        }
        spacesAndCommentsFromStart(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[0][0], "space" === px || "comment" === px);) gx += xx.shift()[1];
          return gx
        }
        spacesFromEnd(xx) {
          let px, gx = "";
          for (; xx.length && (px = xx[xx.length - 1][0], "space" === px);) gx = xx.pop()[1] + gx;
          return gx
        }
        stringFrom(xx, px) {
          let gx = "";
          for (let Zx = px; Zx < xx.length; Zx++) gx += xx[Zx][1];
          return xx.splice(px, xx.length - px), gx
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
        unnamedAtrule(xx, px) {
          throw this.input.error("At-rule without name", {
            offset: px[2]
          }, {
            offset: px[2] + px[1].length
          })
        }
      }
    }

    function GP() {
      if (kP) return zP;
      kP = 1;
      let xx = yP(),
        px = MP(),
        gx = BP();

      function Zx(xx, Zx) {
        let Px = new gx(xx, Zx),
          Ux = new px(Px);
        try {
          Ux.parse()
        } catch (bx) {
          throw bx
        }
        return Ux.root
      }
      return zP = Zx, Zx.default = Zx, xx.registerParse(Zx), zP
    }

    function SP() {
      if (aP) return sP;
      aP = 1;
      let {
        isClean: xx,
        my: px
      } = hP(), gx = eP(), Zx = oP(), Px = yP(), Ux = DP(), bx = (JP(), KP()), Fx = GP(), fx = tP();
      const zx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        kx = {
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
        sx = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ax(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function wx(xx) {
        let px = !1,
          gx = zx[xx.type];
        return "decl" === xx.type ? px = xx.prop.toLowerCase() : "atrule" === xx.type && (px = xx.name.toLowerCase()), px && xx.append ? [gx, gx + "-" + px, 0, gx + "Exit", gx + "Exit-" + px] : px ? [gx, gx + "-" + px, gx + "Exit", gx + "Exit-" + px] : xx.append ? [gx, 0, gx + "Exit"] : [gx, gx + "Exit"]
      }

      function Nx(xx) {
        let px;
        return px = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : wx(xx), {
          eventIndex: 0,
          events: px,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function lx(px) {
        return px[xx] = !1, px.nodes && px.nodes.forEach((xx => lx(xx))), px
      }
      let Ix = {};
      class cx {
        constructor(xx, gx, Zx) {
          let Ux;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof gx || null === gx || "root" !== gx.type && "document" !== gx.type)
            if (gx instanceof cx || gx instanceof bx) Ux = lx(gx.root), gx.map && ("undefined" === typeof Zx.map && (Zx.map = {}), Zx.map.inline || (Zx.map.inline = !1), Zx.map.prev = gx.map);
            else {
              let xx = Fx;
              Zx.syntax && (xx = Zx.syntax.parse), Zx.parser && (xx = Zx.parser), xx.parse && (xx = xx.parse);
              try {
                Ux = xx(gx, Zx)
              } catch (fx) {
                this.processed = !0, this.error = fx
              }
              Ux && !Ux[px] && Px.rebuild(Ux)
            }
          else Ux = lx(gx);
          this.result = new bx(xx, Ux, Zx), this.helpers = {
            ...Ix,
            postcss: Ix,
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
        handleError(xx, px) {
          let gx = this.result.lastPlugin;
          try {
            px && px.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? gx.postcssVersion : (xx.plugin = gx.postcssPlugin, xx.setMessage())
          } catch (Zx) {
            console && console.error && console.error(Zx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, px, gx) => {
            this.listeners[px] || (this.listeners[px] = []), this.listeners[px].push([xx, gx])
          };
          for (let px of this.plugins)
            if ("object" === typeof px)
              for (let gx in px) {
                if (!kx[gx] && /^[A-Z]/.test(gx)) throw new Error(`Unknown event ${gx} in ${px.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!sx[gx])
                  if ("object" === typeof px[gx])
                    for (let Zx in px[gx]) xx(px, "*" === Zx ? gx : gx + "-" + Zx.toLowerCase(), px[gx][Zx]);
                  else "function" === typeof px[gx] && xx(px, gx, px[gx])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let gx = this.plugins[xx],
              Zx = this.runOnRoot(gx);
            if (ax(Zx)) try {
              await Zx
            } catch (px) {
              throw this.handleError(px)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let px = this.result.root;
            for (; !px[xx];) {
              px[xx] = !0;
              let Zx = [Nx(px)];
              for (; Zx.length > 0;) {
                let xx = this.visitTick(Zx);
                if (ax(xx)) try {
                  await xx
                } catch (gx) {
                  let xx = Zx[Zx.length - 1].node;
                  throw this.handleError(gx, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, Zx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === px.type) {
                    let xx = px.nodes.map((xx => Zx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await Zx(px, this.helpers)
                } catch (gx) {
                  throw this.handleError(gx)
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
                let px = this.result.root.nodes.map((px => xx.Once(px, this.helpers)));
                return ax(px[0]) ? Promise.all(px) : px
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (px) {
            throw this.handleError(px)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            px = Zx;
          xx.syntax && (px = xx.syntax.stringify), xx.stringifier && (px = xx.stringifier), px.stringify && (px = px.stringify);
          let Px = new gx(px, this.result.root, this.result.opts).generate();
          return this.result.css = Px[0], this.result.map = Px[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (ax(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let px = this.result.root;
            for (; !px[xx];) px[xx] = !0, this.walkSync(px);
            if (this.listeners.OnceExit)
              if ("document" === px.type)
                for (let xx of px.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, px)
          }
          return this.result
        }
        then(xx, px) {
          return this.async().then(xx, px)
        }
        toString() {
          return this.css
        }
        visitSync(xx, px) {
          for (let [Zx, Px] of xx) {
            let xx;
            this.result.lastPlugin = Zx;
            try {
              xx = Px(px, this.helpers)
            } catch (gx) {
              throw this.handleError(gx, px.proxyOf)
            }
            if ("root" !== px.type && "document" !== px.type && !px.parent) return !0;
            if (ax(xx)) throw this.getAsyncError()
          }
        }
        visitTick(px) {
          let gx = px[px.length - 1],
            {
              node: Zx,
              visitors: Px
            } = gx;
          if ("root" !== Zx.type && "document" !== Zx.type && !Zx.parent) return void px.pop();
          if (Px.length > 0 && gx.visitorIndex < Px.length) {
            let [xx, px] = Px[gx.visitorIndex];
            gx.visitorIndex += 1, gx.visitorIndex === Px.length && (gx.visitors = [], gx.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return px(Zx.toProxy(), this.helpers)
            } catch (bx) {
              throw this.handleError(bx, Zx)
            }
          }
          if (0 !== gx.iterator) {
            let Px, Ux = gx.iterator;
            for (; Px = Zx.nodes[Zx.indexes[Ux]];)
              if (Zx.indexes[Ux] += 1, !Px[xx]) return Px[xx] = !0, void px.push(Nx(Px));
            gx.iterator = 0, delete Zx.indexes[Ux]
          }
          let Ux = gx.events;
          for (; gx.eventIndex < Ux.length;) {
            let px = Ux[gx.eventIndex];
            if (gx.eventIndex += 1, 0 === px) return void(Zx.nodes && Zx.nodes.length && (Zx[xx] = !0, gx.iterator = Zx.getIterator()));
            if (this.listeners[px]) return void(gx.visitors = this.listeners[px])
          }
          px.pop()
        }
        walkSync(px) {
          px[xx] = !0;
          let gx = wx(px);
          for (let Zx of gx)
            if (0 === Zx) px.nodes && px.each((px => {
              px[xx] || this.walkSync(px)
            }));
            else {
              let xx = this.listeners[Zx];
              if (xx && this.visitSync(xx, px.toProxy())) return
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
      return cx.registerPostcss = xx => {
        Ix = xx
      }, sP = cx, cx.default = cx, fx.registerLazyResult(cx), Ux.registerLazyResult(cx), sP
    }

    function uP() {
      if (IP) return lP;
      IP = 1;
      let xx = function() {
          if (NP) return wP;
          NP = 1;
          let xx = eP(),
            px = oP(),
            gx = (JP(), GP());
          const Zx = KP();
          class Px {
            constructor(gx, Px, Ux) {
              let bx;
              Px = Px.toString(), this.stringified = !1, this._processor = gx, this._css = Px, this._opts = Ux, this._map = void 0;
              let Fx = px;
              this.result = new Zx(this._processor, bx, this._opts), this.result.css = Px;
              let fx = this;
              Object.defineProperty(this.result, "root", {
                get: () => fx.root
              });
              let zx = new xx(Fx, bx, this._opts, Px);
              if (zx.isMap()) {
                let [xx, px] = zx.generate();
                xx && (this.result.css = xx), px && (this.result.map = px)
              } else zx.clearAnnotation(), this.result.css = zx.css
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
            then(xx, px) {
              return this.async().then(xx, px)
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
              let xx, px = gx;
              try {
                xx = px(this._css, this._opts)
              } catch (Zx) {
                this.error = Zx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return wP = Px, Px.default = Px, wP
        }(),
        px = SP(),
        gx = DP(),
        Zx = tP();
      class Px {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let px = [];
          for (let gx of xx)
            if (!0 === gx.postcss ? gx = gx() : gx.postcss && (gx = gx.postcss), "object" === typeof gx && Array.isArray(gx.plugins)) px = px.concat(gx.plugins);
            else if ("object" === typeof gx && gx.postcssPlugin) px.push(gx);
          else if ("function" === typeof gx) px.push(gx);
          else {
            if ("object" !== typeof gx || !gx.parse && !gx.stringify) throw new Error(gx + " is not a PostCSS plugin")
          }
          return px
        }
        process(gx) {
          let Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Zx.parser || Zx.stringifier || Zx.syntax ? new px(this, gx, Zx) : new xx(this, gx, Zx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return lP = Px, Px.default = Px, Zx.registerProcessor(Px), gx.registerProcessor(Px), lP
    }
    const iP = sZ(function() {
      if (YP) return dP;
      YP = 1;
      let xx = dZ(),
        px = TP(),
        gx = SP(),
        Zx = yP(),
        Px = uP(),
        Ux = oP(),
        bx = function() {
          if (vP) return cP;
          vP = 1;
          let xx = TP(),
            px = HP(),
            gx = XP(),
            Zx = WP(),
            Px = BP(),
            Ux = tP(),
            bx = VP();

          function Fx(fx, zx) {
            if (Array.isArray(fx)) return fx.map((xx => Fx(xx)));
            let {
              inputs: kx,
              ...sx
            } = fx;
            if (kx) {
              zx = [];
              for (let xx of kx) {
                let gx = {
                  ...xx,
                  __proto__: Px.prototype
                };
                gx.map && (gx.map = {
                  ...gx.map,
                  __proto__: px.prototype
                }), zx.push(gx)
              }
            }
            if (sx.nodes && (sx.nodes = fx.nodes.map((xx => Fx(xx, zx)))), sx.source) {
              let {
                inputId: xx,
                ...px
              } = sx.source;
              sx.source = px, null != xx && (sx.source.input = zx[xx])
            }
            if ("root" === sx.type) return new Ux(sx);
            if ("decl" === sx.type) return new xx(sx);
            if ("rule" === sx.type) return new bx(sx);
            if ("comment" === sx.type) return new gx(sx);
            if ("atrule" === sx.type) return new Zx(sx);
            throw new Error("Unknown node type: " + fx.type)
          }
          return cP = Fx, Fx.default = Fx, cP
        }(),
        Fx = DP(),
        fx = QP(),
        zx = XP(),
        kx = WP(),
        sx = KP(),
        ax = BP(),
        wx = GP(),
        Nx = OP(),
        lx = VP(),
        Ix = tP(),
        cx = LP();

      function vx() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return 1 === px.length && Array.isArray(px[0]) && (px = px[0]), new Px(px)
      }
      return vx.plugin = function(xx, px) {
        let gx, Zx = !1;

        function Ux() {
          console && console.warn && !Zx && (Zx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let gx = px(...arguments);
          return gx.postcssPlugin = xx, gx.postcssVersion = (new Px).version, gx
        }
        return Object.defineProperty(Ux, "postcss", {
          get: () => (gx || (gx = Ux()), gx)
        }), Ux.process = function(xx, px, gx) {
          return vx([Ux(gx)]).process(xx, px)
        }, Ux
      }, vx.stringify = Ux, vx.parse = wx, vx.fromJSON = bx, vx.list = Nx, vx.comment = xx => new zx(xx), vx.atRule = xx => new kx(xx), vx.decl = xx => new px(xx), vx.rule = xx => new lx(xx), vx.root = xx => new Ix(xx), vx.document = xx => new Fx(xx), vx.CssSyntaxError = xx, vx.Declaration = px, vx.sE = Zx, vx.Processor = Px, vx.Document = Fx, vx.Comment = zx, vx.Warning = fx, vx.AtRule = kx, vx.Result = sx, vx.Input = ax, vx.Rule = lx, vx.Root = Ix, vx.Node = cx, gx.registerPostcss(vx), dP = vx, vx.default = vx, dP
    }());
    iP.stringify, iP.fromJSON, iP.plugin, iP.parse, iP.list, iP.document, iP.comment, iP.atRule, iP.rule, iP.decl, iP.root, iP.CssSyntaxError, iP.Declaration, iP.sE, iP.Processor, iP.Document, iP.Comment, iP.Warning, iP.AtRule, iP.Result, iP.Input, iP.Rule, iP.Root, iP.Node;
    var rP = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(rP || {});

    function mP(xx) {
      const px = [];
      for (const gx in xx) {
        const Zx = xx[gx];
        if ("string" !== typeof Zx) continue;
        const Px = xU(gx);
        px.push(`${Px}: ${Zx};`)
      }
      return px.join(" ")
    }
    const EP = /-([a-z])/g,
      jP = /^--[a-zA-Z0-9-]+$/,
      RP = xx => jP.test(xx) ? xx : xx.replace(EP, ((xx, px) => px ? px.toUpperCase() : "")),
      AP = /\B([A-Z])/g,
      xU = xx => xx.replace(AP, "-$1").toLowerCase();
    class pU {
      constructor() {
        FZ(this, "parentElement", null), FZ(this, "parentNode", null), FZ(this, "ownerDocument"), FZ(this, "firstChild", null), FZ(this, "lastChild", null), FZ(this, "previousSibling", null), FZ(this, "nextSibling", null), FZ(this, "ELEMENT_NODE", 1), FZ(this, "TEXT_NODE", 3), FZ(this, "nodeType"), FZ(this, "nodeName"), FZ(this, "RRNodeType")
      }
      get childNodes() {
        const xx = [];
        let px = this.firstChild;
        for (; px;) xx.push(px), px = px.nextSibling;
        return xx
      }
      contains(xx) {
        if (!(xx instanceof pU)) return !1;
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
      insertBefore(xx, px) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(xx) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class gU extends pU {
      constructor() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        super(px), FZ(this, "nodeType", 9), FZ(this, "nodeName", "#document"), FZ(this, "compatMode", "CSS1Compat"), FZ(this, "RRNodeType", rP.Document), FZ(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((xx => xx.RRNodeType === rP.Element && "HTML" === xx.tagName)) || null
      }
      get body() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === rP.Element && "BODY" === xx.tagName))) || null
      }
      get head() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === rP.Element && "HEAD" === xx.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(xx) {
        const px = xx.RRNodeType;
        if ((px === rP.Element || px === rP.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === px))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${px===rP.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const gx = sU(this, xx);
        return gx.parentElement = null, gx
      }
      insertBefore(xx, px) {
        const gx = xx.RRNodeType;
        if ((gx === rP.Element || gx === rP.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === gx))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${gx===rP.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Zx = aU(this, xx, px);
        return Zx.parentElement = null, Zx
      }
      removeChild(xx) {
        return wU(this, xx)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(xx) {
        let px;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === xx ? px = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === xx && (px = "-//W3C//DTD HTML 4.0 Transitional//EN"), px) {
          const xx = this.createDocumentType("html", px, "");
          this.open(), this.appendChild(xx)
        }
      }
      createDocument(xx, px, gx) {
        return new gU
      }
      createDocumentType(xx, px, gx) {
        const Zx = new ZU(xx, px, gx);
        return Zx.ownerDocument = this, Zx
      }
      createElement(xx) {
        const px = new PU(xx);
        return px.ownerDocument = this, px
      }
      createElementNS(xx, px) {
        return this.createElement(px)
      }
      createTextNode(xx) {
        const px = new FU(xx);
        return px.ownerDocument = this, px
      }
      createComment(xx) {
        const px = new fU(xx);
        return px.ownerDocument = this, px
      }
      createCDATASection(xx) {
        const px = new zU(xx);
        return px.ownerDocument = this, px
      }
      toString() {
        return "RRDocument"
      }
    }
    class ZU extends pU {
      constructor(xx, px, gx) {
        super(), FZ(this, "nodeType", 10), FZ(this, "RRNodeType", rP.DocumentType), FZ(this, "name"), FZ(this, "publicId"), FZ(this, "systemId"), FZ(this, "textContent", null), this.name = xx, this.publicId = px, this.systemId = gx, this.nodeName = xx
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class PU extends pU {
      constructor(xx) {
        super(), FZ(this, "nodeType", 1), FZ(this, "RRNodeType", rP.Element), FZ(this, "tagName"), FZ(this, "attributes", {}), FZ(this, "shadowRoot", null), FZ(this, "scrollLeft"), FZ(this, "scrollTop"), this.tagName = xx.toUpperCase(), this.nodeName = xx.toUpperCase()
      }
      get textContent() {
        let xx = "";
        return this.childNodes.forEach((px => xx += px.textContent)), xx
      }
      set textContent(xx) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(xx))
      }
      get classList() {
        return new kU(this.attributes.class, (xx => {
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
            const px = {},
              gx = /:(.+)/;
            return xx.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(xx) {
              if (xx) {
                const Zx = xx.split(gx);
                Zx.length > 1 && (px[RP(Zx[0].trim())] = Zx[1].trim())
              }
            })), px
          }(this.attributes.style) : {},
          px = /\B([A-Z])/g;
        return xx.setProperty = (gx, Zx, Px) => {
          if (px.test(gx)) return;
          const Ux = RP(gx);
          Zx ? xx[Ux] = Zx : delete xx[Ux], "important" === Px && (xx[Ux] += " !important"), this.attributes.style = mP(xx)
        }, xx.removeProperty = gx => {
          if (px.test(gx)) return "";
          const Zx = RP(gx),
            Px = xx[Zx] || "";
          return delete xx[Zx], this.attributes.style = mP(xx), Px
        }, xx
      }
      getAttribute(xx) {
        return void 0 === this.attributes[xx] ? null : this.attributes[xx]
      }
      setAttribute(xx, px) {
        this.attributes[xx] = px
      }
      setAttributeNS(xx, px, gx) {
        this.setAttribute(px, gx)
      }
      removeAttribute(xx) {
        delete this.attributes[xx]
      }
      appendChild(xx) {
        return sU(this, xx)
      }
      insertBefore(xx, px) {
        return aU(this, xx, px)
      }
      removeChild(xx) {
        return wU(this, xx)
      }
      attachShadow(xx) {
        const px = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = px, px
      }
      dispatchEvent(xx) {
        return !0
      }
      toString() {
        let xx = "";
        for (const px in this.attributes) xx += `${px}="${this.attributes[px]}" `;
        return `${this.tagName} ${xx}`
      }
    }
    class UU extends PU {
      constructor() {
        super(...arguments), FZ(this, "currentTime"), FZ(this, "volume"), FZ(this, "paused"), FZ(this, "muted"), FZ(this, "playbackRate"), FZ(this, "loop")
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
    class bU extends PU {
      constructor() {
        super(...arguments), FZ(this, "tagName", "DIALOG"), FZ(this, "nodeName", "DIALOG")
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
    class FU extends pU {
      constructor(xx) {
        super(), FZ(this, "nodeType", 3), FZ(this, "nodeName", "#text"), FZ(this, "RRNodeType", rP.Text), FZ(this, "data"), this.data = xx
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
    class fU extends pU {
      constructor(xx) {
        super(), FZ(this, "nodeType", 8), FZ(this, "nodeName", "#comment"), FZ(this, "RRNodeType", rP.Comment), FZ(this, "data"), this.data = xx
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
    class zU extends pU {
      constructor(xx) {
        super(), FZ(this, "nodeName", "#cdata-section"), FZ(this, "nodeType", 4), FZ(this, "RRNodeType", rP.CDATA), FZ(this, "data"), this.data = xx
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
    class kU {
      constructor(xx, px) {
        var gx = this;
        if (FZ(this, "onChange"), FZ(this, "classes", []), FZ(this, "add", (function() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            for (const Px of px) {
              const xx = String(Px);
              gx.classes.indexOf(xx) >= 0 || gx.classes.push(xx)
            }
            gx.onChange && gx.onChange(gx.classes.join(" "))
          })), FZ(this, "remove", (function() {
            for (var xx = arguments.length, px = new Array(xx), Zx = 0; Zx < xx; Zx++) px[Zx] = arguments[Zx];
            gx.classes = gx.classes.filter((xx => -1 === px.indexOf(xx))), gx.onChange && gx.onChange(gx.classes.join(" "))
          })), xx) {
          const px = xx.trim().split(/\s+/);
          this.classes.push(...px)
        }
        this.onChange = px
      }
    }

    function sU(xx, px) {
      return px.parentNode && px.parentNode.removeChild(px), xx.lastChild ? (xx.lastChild.nextSibling = px, px.previousSibling = xx.lastChild) : (xx.firstChild = px, px.previousSibling = null), xx.lastChild = px, px.nextSibling = null, px.parentNode = xx, px.parentElement = xx, px.ownerDocument = xx.ownerDocument, px
    }

    function aU(xx, px, gx) {
      if (!gx) return sU(xx, px);
      if (gx.parentNode !== xx) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return px === gx || (px.parentNode && px.parentNode.removeChild(px), px.previousSibling = gx.previousSibling, gx.previousSibling = px, px.nextSibling = gx, px.previousSibling ? px.previousSibling.nextSibling = px : xx.firstChild = px, px.parentElement = xx, px.parentNode = xx, px.ownerDocument = xx.ownerDocument), px
    }

    function wU(xx, px) {
      if (px.parentNode !== xx) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return px.previousSibling ? px.previousSibling.nextSibling = px.nextSibling : xx.firstChild = px.nextSibling, px.nextSibling ? px.nextSibling.previousSibling = px.previousSibling : xx.lastChild = px.previousSibling, px.previousSibling = null, px.nextSibling = null, px.parentElement = null, px.parentNode = null, px
    }
    var NU = (xx => (xx[xx.PLACEHOLDER = 0] = "PLACEHOLDER", xx[xx.ELEMENT_NODE = 1] = "ELEMENT_NODE", xx[xx.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", xx[xx.TEXT_NODE = 3] = "TEXT_NODE", xx[xx.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", xx[xx.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", xx[xx.ENTITY_NODE = 6] = "ENTITY_NODE", xx[xx.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", xx[xx.COMMENT_NODE = 8] = "COMMENT_NODE", xx[xx.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", xx[xx.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", xx[xx.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", xx))(NU || {});
    const lU = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      IU = {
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
    let cU = null;

    function vU(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : px.mirror || px.ownerDocument.mirror;
      xx = function(xx, px, gx, Zx) {
          var Px;
          gx.afterAppend && !cU && (cU = new WeakSet, setTimeout((() => {
            cU = null
          }), 0));
          if (!qU(xx, px)) {
            const Ux = YU(px, gx.mirror, Zx);
            null == (Px = xx.parentNode) || Px.replaceChild(Ux, xx), xx = Ux
          }
          switch (px.RRNodeType) {
            case rP.Document:
              if (!hU(xx, px, gx.mirror, Zx)) {
                const Px = Zx.getMeta(px);
                Px && (gx.mirror.removeNodeFromMap(xx), xx.close(), xx.open(), gx.mirror.add(xx, Px), null == cU || cU.add(xx))
              }
              break;
            case rP.Element: {
              const Px = xx,
                Ux = px;
              switch (Ux.tagName) {
                case "IFRAME": {
                  const Px = xx.contentDocument;
                  if (!Px) break;
                  vU(Px, px.contentDocument, gx, Zx);
                  break
                }
              }
              Ux.shadowRoot && (Px.shadowRoot || Px.attachShadow({
                  mode: "open"
                }), dU(Px.shadowRoot, Ux.shadowRoot, gx, Zx)),
                function(xx, px, gx) {
                  const Zx = xx.attributes,
                    Px = px.attributes;
                  for (const bx in Px) {
                    const Zx = Px[bx],
                      Fx = gx.getMeta(px);
                    if ((null == Fx ? void 0 : Fx.isSVG) && lU[bx]) xx.setAttributeNS(lU[bx], bx, Zx);
                    else if ("CANVAS" === px.tagName && "rr_dataURL" === bx) {
                      const px = document.createElement("img");
                      px.src = Zx, px.onload = () => {
                        const gx = xx.getContext("2d");
                        gx && gx.drawImage(px, 0, 0, px.width, px.height)
                      }
                    } else {
                      if ("IFRAME" === px.tagName && "srcdoc" === bx) continue;
                      try {
                        xx.setAttribute(bx, Zx)
                      } catch (Ux) {
                        console.warn(Ux)
                      }
                    }
                  }
                  for (const {
                      name: bx
                    }
                    of Array.from(Zx)) bx in Px || xx.removeAttribute(bx);
                  px.scrollLeft && (xx.scrollLeft = px.scrollLeft), px.scrollTop && (xx.scrollTop = px.scrollTop)
                }(Px, Ux, Zx);
              break
            }
          }
          return xx
        }(xx, px, gx, Zx), dU(xx, px, gx, Zx),
        function(xx, px, gx) {
          var Zx;
          switch (px.RRNodeType) {
            case rP.Document: {
              const xx = px.scrollData;
              xx && gx.applyScroll(xx, !0);
              break
            }
            case rP.Element: {
              const Zx = xx,
                Ux = px;
              switch (Ux.scrollData && gx.applyScroll(Ux.scrollData, !0), Ux.inputData && gx.applyInput(Ux.inputData), Ux.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const px = xx,
                    gx = Ux;
                  void 0 !== gx.paused && (gx.paused ? px.pause() : px.play()), void 0 !== gx.muted && (px.muted = gx.muted), void 0 !== gx.volume && (px.volume = gx.volume), void 0 !== gx.currentTime && (px.currentTime = gx.currentTime), void 0 !== gx.playbackRate && (px.playbackRate = gx.playbackRate), void 0 !== gx.loop && (px.loop = gx.loop);
                  break
                }
                case "CANVAS": {
                  const Px = px;
                  if (null !== Px.rr_dataURL) {
                    const xx = document.createElement("img");
                    xx.onload = () => {
                      const px = Zx.getContext("2d");
                      px && px.drawImage(xx, 0, 0, xx.width, xx.height)
                    }, xx.src = Px.rr_dataURL
                  }
                  Px.canvasMutations.forEach((px => gx.applyCanvas(px.event, px.mutation, xx)));
                  break
                }
                case "STYLE": {
                  const xx = Zx.sheet;
                  xx && px.rules.forEach((px => gx.applyStyleSheetMutation(px, xx)));
                  break
                }
                case "DIALOG": {
                  const xx = Zx,
                    px = Ux,
                    gx = xx.open,
                    bx = xx.matches("dialog:modal"),
                    Fx = px.open,
                    fx = px.isModal,
                    zx = bx !== fx,
                    kx = gx !== Fx;
                  if ((zx || gx && kx) && xx.close(), Fx && (kx || zx)) try {
                    fx ? xx.showModal() : xx.show()
                  } catch (Px) {
                    console.warn(Px)
                  }
                  break
                }
              }
              break
            }
            case rP.Text:
            case rP.Comment:
            case rP.CDATA:
              xx.textContent !== px.data && (xx.textContent = px.data)
          }(null == cU ? void 0 : cU.has(xx)) && (cU.delete(xx), null == (Zx = gx.afterAppend) || Zx.call(gx, xx, gx.mirror.getId(xx)))
        }(xx, px, gx)
    }

    function dU(xx, px, gx, Zx) {
      const Px = Array.from(xx.childNodes),
        Ux = px.childNodes;
      if (0 === Px.length && 0 === Ux.length) return;
      let bx, Fx, fx = 0,
        zx = Px.length - 1,
        kx = 0,
        sx = Ux.length - 1,
        ax = Px[fx],
        wx = Px[zx],
        Nx = Ux[kx],
        lx = Ux[sx];
      for (; fx <= zx && kx <= sx;)
        if (void 0 === ax) ax = Px[++fx];
        else if (void 0 === wx) wx = Px[--zx];
      else if (hU(ax, Nx, gx.mirror, Zx)) ax = Px[++fx], Nx = Ux[++kx];
      else if (hU(wx, lx, gx.mirror, Zx)) wx = Px[--zx], lx = Ux[--sx];
      else if (hU(ax, lx, gx.mirror, Zx)) {
        try {
          xx.insertBefore(ax, wx.nextSibling)
        } catch (vx) {
          console.warn(vx)
        }
        ax = Px[++fx], lx = Ux[--sx]
      } else if (hU(wx, Nx, gx.mirror, Zx)) {
        try {
          xx.insertBefore(wx, ax)
        } catch (vx) {
          console.warn(vx)
        }
        wx = Px[--zx], Nx = Ux[++kx]
      } else {
        if (!bx) {
          bx = {};
          for (let xx = fx; xx <= zx; xx++) {
            const px = Px[xx];
            px && gx.mirror.hasNode(px) && (bx[gx.mirror.getId(px)] = xx)
          }
        }
        Fx = bx[Zx.getId(Nx)];
        const px = Px[Fx];
        if (void 0 !== Fx && px && hU(px, Nx, gx.mirror, Zx)) {
          try {
            xx.insertBefore(px, ax)
          } catch (vx) {
            console.warn(vx)
          }
          Px[Fx] = void 0
        } else {
          const px = YU(Nx, gx.mirror, Zx);
          "#document" === xx.nodeName && ax && (px.nodeType === px.DOCUMENT_TYPE_NODE && ax.nodeType === ax.DOCUMENT_TYPE_NODE || px.nodeType === px.ELEMENT_NODE && ax.nodeType === ax.ELEMENT_NODE) && (xx.removeChild(ax), gx.mirror.removeNodeFromMap(ax), ax = Px[++fx]);
          try {
            xx.insertBefore(px, ax || null)
          } catch (vx) {
            console.warn(vx)
          }
        }
        Nx = Ux[++kx]
      }
      if (fx > zx) {
        const px = Ux[sx + 1];
        let Px = null;
        for (px && (Px = gx.mirror.VUx(Zx.getId(px))); kx <= sx; ++kx) {
          const px = YU(Ux[kx], gx.mirror, Zx);
          try {
            xx.insertBefore(px, Px)
          } catch (vx) {
            console.warn(vx)
          }
        }
      } else if (kx > sx)
        for (; fx <= zx; fx++) {
          const px = Px[fx];
          if (px && px.parentNode === xx) try {
            xx.removeChild(px), gx.mirror.removeNodeFromMap(px)
          } catch (vx) {
            console.warn(vx)
          }
        }
      let Ix = xx.firstChild,
        cx = px.firstChild;
      for (; null !== Ix && null !== cx;) vU(Ix, cx, gx, Zx), Ix = Ix.nextSibling, cx = cx.nextSibling
    }

    function YU(xx, px, gx) {
      const Zx = gx.getId(xx),
        Px = gx.getMeta(xx);
      let Ux = null;
      if (Zx > -1 && (Ux = px.VUx(Zx)), null !== Ux && qU(Ux, xx)) return Ux;
      switch (xx.RRNodeType) {
        case rP.Document:
          Ux = new Document;
          break;
        case rP.DocumentType:
          Ux = document.implementation.createDocumentType(xx.name, xx.publicId, xx.systemId);
          break;
        case rP.Element: {
          let px = xx.tagName.toLowerCase();
          px = IU[px] || px, Ux = Px && "isSVG" in Px && (null == Px ? void 0 : Px.isSVG) ? document.createElementNS(lU.svg, px) : document.createElement(xx.tagName);
          break
        }
        case rP.Text:
          Ux = document.createTextNode(xx.data);
          break;
        case rP.Comment:
          Ux = document.createComment(xx.data);
          break;
        case rP.CDATA:
          Ux = document.createCDATASection(xx.data)
      }
      Px && px.add(Ux, {
        ...Px
      });
      try {
        null == cU || cU.add(Ux)
      } catch (bx) {}
      return Ux
    }

    function qU(xx, px) {
      return xx.nodeType === px.nodeType && (xx.nodeType !== xx.ELEMENT_NODE || xx.tagName.toUpperCase() === px.tagName)
    }

    function hU(xx, px, gx, Zx) {
      const Px = gx.getId(xx),
        Ux = Zx.getId(px);
      return -1 !== Px && Px === Ux && qU(xx, px)
    }
    class nU extends gU {
      constructor(xx) {
        super(), FZ(this, "UNSERIALIZED_STARTING_ID", -2), FZ(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), FZ(this, "mirror", new KU), FZ(this, "scrollData", null), xx && (this.mirror = xx)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(xx, px, gx) {
        return new nU
      }
      createDocumentType(xx, px, gx) {
        const Zx = new oU(xx, px, gx);
        return Zx.ownerDocument = this, Zx
      }
      createElement(xx) {
        const px = xx.toUpperCase();
        let gx;
        switch (px) {
          case "AUDIO":
          case "VIDEO":
            gx = new TU(px);
            break;
          case "IFRAME":
            gx = new eU(px, this.mirror);
            break;
          case "CANVAS":
            gx = new HU(px);
            break;
          case "STYLE":
            gx = new BU(px);
            break;
          case "DIALOG":
            gx = new CU(px);
            break;
          default:
            gx = new LU(px)
        }
        return gx.ownerDocument = this, gx
      }
      createComment(xx) {
        const px = new yU(xx);
        return px.ownerDocument = this, px
      }
      createCDATASection(xx) {
        const px = new DU(xx);
        return px.ownerDocument = this, px
      }
      createTextNode(xx) {
        const px = new XU(xx);
        return px.ownerDocument = this, px
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const oU = ZU;
    class LU extends PU {
      constructor() {
        super(...arguments), FZ(this, "inputData", null), FZ(this, "scrollData", null)
      }
    }
    class TU extends UU {}
    class CU extends bU {}
    class HU extends LU {
      constructor() {
        super(...arguments), FZ(this, "rr_dataURL", null), FZ(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class BU extends LU {
      constructor() {
        super(...arguments), FZ(this, "rules", [])
      }
    }
    class eU extends LU {
      constructor(xx, px) {
        super(xx), FZ(this, "contentDocument", new nU), this.contentDocument.mirror = px
      }
    }
    const XU = FU,
      yU = fU,
      DU = zU;

    function JU(xx, px, gx, Zx) {
      let Px;
      switch (xx.nodeType) {
        case NU.DOCUMENT_NODE:
          Zx && "IFRAME" === Zx.nodeName ? Px = Zx.contentDocument : (Px = px, Px.compatMode = xx.compatMode);
          break;
        case NU.DOCUMENT_TYPE_NODE: {
          const gx = xx;
          Px = px.createDocumentType(gx.name, gx.publicId, gx.systemId);
          break
        }
        case NU.ELEMENT_NODE: {
          const gx = xx,
            Zx = (Ux = gx) instanceof HTMLFormElement ? "FORM" : Ux.tagName.toUpperCase();
          Px = px.createElement(Zx);
          const bx = Px;
          for (const {
              name: xx,
              value: px
            }
            of Array.from(gx.attributes)) bx.attributes[xx] = px;
          gx.scrollLeft && (bx.scrollLeft = gx.scrollLeft), gx.scrollTop && (bx.scrollTop = gx.scrollTop);
          break
        }
        case NU.TEXT_NODE:
          Px = px.createTextNode(xx.textContent || "");
          break;
        case NU.CDATA_SECTION_NODE:
          Px = px.createCDATASection(xx.data);
          break;
        case NU.COMMENT_NODE:
          Px = px.createComment(xx.textContent || "");
          break;
        case NU.DOCUMENT_FRAGMENT_NODE:
          Px = Zx.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Ux;
      let bx = gx.getMeta(xx);
      return px instanceof nU && (bx || (bx = WU(Px, px.unserializedId), gx.add(xx, bx)), px.mirror.add(Px, {
        ...bx
      })), Px
    }

    function QU(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new kZ,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new nU;
      return function xx(Zx, Px) {
        const Ux = JU(Zx, gx, px, Px);
        if (null !== Ux)
          if ("IFRAME" !== (null == Px ? void 0 : Px.nodeName) && Zx.nodeType !== NU.DOCUMENT_FRAGMENT_NODE && (null == Px || Px.appendChild(Ux), Ux.parentNode = Px, Ux.parentElement = Px), "IFRAME" === Zx.nodeName) {
            const px = Zx.contentDocument;
            px && xx(px, Ux)
          } else Zx.nodeType !== NU.DOCUMENT_NODE && Zx.nodeType !== NU.ELEMENT_NODE && Zx.nodeType !== NU.DOCUMENT_FRAGMENT_NODE || (Zx.nodeType === NU.ELEMENT_NODE && Zx.shadowRoot && xx(Zx.shadowRoot, Ux), Zx.childNodes.forEach((px => xx(px, Ux))))
      }(xx, null), gx
    }
    class KU {
      constructor() {
        FZ(this, "idNodeMap", new Map), FZ(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var px;
        if (!xx) return -1;
        return (null == (px = this.getMeta(xx)) ? void 0 : px.id) ?? -1
      }
      VUx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const px = this.getId(xx);
        this.idNodeMap.delete(px), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, px) {
        const gx = px.id;
        this.idNodeMap.set(gx, xx), this.nodeMetaMap.set(xx, px)
      }
      replace(xx, px) {
        const gx = this.VUx(xx);
        if (gx) {
          const xx = this.nodeMetaMap.get(gx);
          xx && this.nodeMetaMap.set(px, xx)
        }
        this.idNodeMap.set(xx, px)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function WU(xx, px) {
      switch (xx.RRNodeType) {
        case rP.Document:
          return {
            id: px, type: xx.RRNodeType, childNodes: []
          };
        case rP.DocumentType: {
          const gx = xx;
          return {
            id: px,
            type: xx.RRNodeType,
            name: gx.name,
            publicId: gx.publicId,
            systemId: gx.systemId
          }
        }
        case rP.Element:
          return {
            id: px, type: xx.RRNodeType, tagName: xx.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case rP.Text:
        case rP.Comment:
          return {
            id: px, type: xx.RRNodeType, textContent: xx.textContent || ""
          };
        case rP.CDATA:
          return {
            id: px, type: xx.RRNodeType, textContent: ""
          }
      }
    }
    const tU = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      OU = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      VU = {},
      MU = {};

    function GU(xx) {
      if (VU[xx]) return VU[xx];
      const px = globalThis[xx],
        gx = px.prototype,
        Zx = xx in tU ? tU[xx] : void 0,
        Px = Boolean(Zx && Zx.every((xx => {
          var px, Zx;
          return Boolean(null == (Zx = null == (px = Object.getOwnPropertyDescriptor(gx, xx)) ? void 0 : px.get) ? void 0 : Zx.toString().includes("[native code]"))
        }))),
        Ux = xx in OU ? OU[xx] : void 0,
        bx = Boolean(Ux && Ux.every((xx => {
          var px;
          return "function" === typeof gx[xx] && (null == (px = gx[xx]) ? void 0 : px.toString().includes("[native code]"))
        })));
      if (Px && bx && !globalThis.Zone) return VU[xx] = px.prototype, px.prototype;
      try {
        const Zx = document.createElement("iframe");
        Zx.style.display = "none", document.body.appendChild(Zx);
        const Px = Zx.contentWindow;
        if (!Px) return px.prototype;
        const Ux = Px[xx].prototype;
        if (!Ux) return Zx.remove(), gx;
        const bx = navigator.userAgent;
        return bx.includes("Safari") && !bx.includes("Chrome") ? (Zx.classList.add("rr-block"), Zx.setAttribute("__rrwebUntaintedMutationObserver", ""), MU[xx] = () => Zx.remove()) : Zx.remove(), VU[xx] = Ux
      } catch {
        return gx
      }
    }
    const SU = {};

    function uU(xx, px, gx) {
      var Zx, Px;
      const Ux = null == (Zx = SU[xx]) ? void 0 : Zx[gx];
      if (Ux) return Ux.call(px);
      const bx = GU(xx),
        Fx = null == (Px = Object.getOwnPropertyDescriptor(bx, gx)) ? void 0 : Px.get;
      return Fx ? ((SU[xx] || (SU[xx] = {}))[gx] = Fx, Fx.call(px)) : px[gx]
    }
    const iU = {};

    function rU(xx, px, gx) {
      const Zx = `${xx}.${String(gx)}`;
      if (iU[Zx]) return iU[Zx].bind(px);
      const Px = GU(xx)[gx];
      return "function" !== typeof Px ? px[gx] : (iU[Zx] = Px, Px.bind(px))
    }

    function mU() {
      return [GU("MutationObserver").constructor, MU.MutationObserver ?? (() => {})]
    }
    let EU = Date.now;

    function jU(xx, px, gx) {
      try {
        if (!(px in xx)) return () => {};
        const Zx = xx[px],
          Px = gx(Zx);
        return "function" === typeof Px && (Px.prototype = Px.prototype || {}, Object.defineProperties(Px, {
          __rrweb_original__: {
            enumerable: !1,
            value: Zx
          }
        })), xx[px] = Px, () => {
          xx[px] = Zx
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (EU = () => (new Date).getTime());
    const RU = {
      ownerDocument: function(xx) {
        return uU("Node", xx, "ownerDocument")
      },
      childNodes: function(xx) {
        return uU("Node", xx, "childNodes")
      },
      parentNode: function(xx) {
        return uU("Node", xx, "parentNode")
      },
      parentElement: function(xx) {
        return uU("Node", xx, "parentElement")
      },
      textContent: function(xx) {
        return uU("Node", xx, "textContent")
      },
      firstChild: function(xx) {
        return uU("Node", xx, "firstChild")
      },
      lastChild: function(xx) {
        return uU("Node", xx, "lastChild")
      },
      nextSibling: function(xx) {
        return uU("Node", xx, "nextSibling")
      },
      previousSibling: function(xx) {
        return uU("Node", xx, "previousSibling")
      },
      contains: function(xx, px) {
        return rU("Node", xx, "contains")(px)
      },
      getRootNode: function(xx) {
        return rU("Node", xx, "getRootNode")()
      },
      host: function(xx) {
        return xx && "host" in xx ? uU("ShadowRoot", xx, "host") : null
      },
      styleSheets: function(xx) {
        return xx.styleSheets
      },
      shadowRoot: function(xx) {
        return xx && "shadowRoot" in xx ? uU("Element", xx, "shadowRoot") : null
      },
      querySelector: function(xx, px) {
        return uU("Element", xx, "querySelector")(px)
      },
      querySelectorAll: function(xx, px) {
        return uU("Element", xx, "querySelectorAll")(px)
      },
      nowTimestamp: EU,
      mutationObserverCtor: mU,
      patch: jU
    };

    function AU(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Zx = {
        capture: !0,
        passive: !0
      };
      return gx.addEventListener(xx, px, Zx), () => gx.removeEventListener(xx, px, Zx)
    }
    const xb = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let pb = {
      map: {},
      getId: () => (console.error(xb), -1),
      VUx: () => (console.error(xb), null),
      removeNodeFromMap() {
        console.error(xb)
      },
      has: () => (console.error(xb), !1),
      reset() {
        console.error(xb)
      }
    };

    function gb(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Zx = null,
        Px = 0;
      return function() {
        for (var Ux = arguments.length, bx = new Array(Ux), Fx = 0; Fx < Ux; Fx++) bx[Fx] = arguments[Fx];
        const fx = Date.now();
        Px || !1 !== gx.leading || (Px = fx);
        const zx = px - (fx - Px),
          kx = this;
        zx <= 0 || zx > px ? (Zx && (clearTimeout(Zx), Zx = null), Px = fx, xx.apply(kx, bx)) : Zx || !1 === gx.trailing || (Zx = setTimeout((() => {
          Px = !1 === gx.leading ? 0 : Date.now(), Zx = null, xx.apply(kx, bx)
        }), zx))
      }
    }

    function Zb(xx, px, gx, Zx) {
      let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Ux = Px.Object.getOwnPropertyDescriptor(xx, px);
      return Px.Object.defineProperty(xx, px, Zx ? gx : {
        set(xx) {
          setTimeout((() => {
            gx.set.call(this, xx)
          }), 0), Ux && Ux.set && Ux.set.call(this, xx)
        }
      }), () => Zb(xx, px, Ux || {}, !0)
    }

    function Pb(xx) {
      var px, gx, Zx, Px;
      const Ux = xx.document;
      return {
        left: Ux.scrollingElement ? Ux.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : Ux.documentElement.scrollLeft || (null == Ux ? void 0 : Ux.body) && (null == (px = RU.parentElement(Ux.body)) ? void 0 : px.scrollLeft) || (null == (gx = null == Ux ? void 0 : Ux.body) ? void 0 : gx.scrollLeft) || 0,
        top: Ux.scrollingElement ? Ux.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == Ux ? void 0 : Ux.documentElement.scrollTop) || (null == Ux ? void 0 : Ux.body) && (null == (Zx = RU.parentElement(Ux.body)) ? void 0 : Zx.scrollTop) || (null == (Px = null == Ux ? void 0 : Ux.body) ? void 0 : Px.scrollTop) || 0
      }
    }

    function Ub() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function bb() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function Fb(xx) {
      if (!xx) return null;
      return xx.nodeType === xx.ELEMENT_NODE ? xx : RU.parentElement(xx)
    }

    function fb(xx, px, gx, Zx) {
      if (!xx) return !1;
      const Px = Fb(xx);
      if (!Px) return !1;
      try {
        if ("string" === typeof px) {
          if (Px.classList.contains(px)) return !0;
          if (Zx && null !== Px.closest("." + px)) return !0
        } else if (Zp(Px, px, Zx)) return !0
      } catch (Ux) {}
      if (gx) {
        if (Px.matches(gx)) return !0;
        if (Zx && null !== Px.closest(gx)) return !0
      }
      return !1
    }

    function zb(xx, px) {
      return -1 !== px.getId(xx)
    }

    function kb(xx, px, gx) {
      return !("TITLE" !== xx.tagName || !gx.headTitleMutations) || -2 === px.getId(xx)
    }

    function sb(xx, px) {
      if (qx(xx)) return !1;
      const gx = px.getId(xx);
      if (!px.has(gx)) return !0;
      const Zx = RU.parentNode(xx);
      return (!Zx || Zx.nodeType !== xx.DOCUMENT_NODE) && (!Zx || sb(Zx, px))
    }

    function ab(xx) {
      return Boolean(xx.changedTouches)
    }

    function wb() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Nb(xx) {
      const px = {},
        gx = (xx, gx) => {
          const Zx = {
            value: xx,
            parent: gx,
            children: []
          };
          return px[xx.node.id] = Zx, Zx
        },
        Zx = [];
      for (const Px of xx) {
        const {
          nextId: xx,
          parentId: Ux
        } = Px;
        if (xx && xx in px) {
          const Ux = px[xx];
          if (Ux.parent) {
            const xx = Ux.parent.children.indexOf(Ux);
            Ux.parent.children.splice(xx, 0, gx(Px, Ux.parent))
          } else {
            const xx = Zx.indexOf(Ux);
            Zx.splice(xx, 0, gx(Px, null))
          }
        } else if (Ux in px) {
          const xx = px[Ux];
          xx.children.push(gx(Px, xx))
        } else Zx.push(gx(Px, null))
      }
      return Zx
    }

    function lb(xx, px) {
      px(xx.value);
      for (let gx = xx.children.length - 1; gx >= 0; gx--) lb(xx.children[gx], px)
    }

    function Ib(xx, px) {
      return Boolean("IFRAME" === xx.nodeName && px.getMeta(xx))
    }

    function cb(xx, px) {
      return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && px.getMeta(xx))
    }

    function vb(xx, px) {
      var gx, Zx;
      const Px = null == (Zx = null == (gx = xx.ownerDocument) ? void 0 : gx.defaultView) ? void 0 : Zx.frameElement;
      if (!Px || Px === px) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Ux = Px.getBoundingClientRect(),
        bx = vb(Px, px),
        Fx = Ux.height / Px.clientHeight;
      return {
        x: Ux.x * bx.relativeScale + bx.x,
        y: Ux.y * bx.relativeScale + bx.y,
        relativeScale: Fx,
        absoluteScale: bx.absoluteScale * Fx
      }
    }

    function db(xx) {
      return !!xx && (xx instanceof pU && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(RU.shadowRoot(xx)))
    }

    function Yb(xx, px) {
      const gx = null == xx ? void 0 : xx[px[0]];
      return gx ? 1 === px.length ? gx : Yb(gx.cssRules, px.slice(1)) : null
    }

    function qb(xx) {
      const px = [...xx],
        gx = px.pop();
      return {
        positions: px,
        index: gx
      }
    }

    function hb(xx) {
      const px = new Set,
        gx = [];
      for (let Zx = xx.length; Zx--;) {
        const Px = xx[Zx];
        px.has(Px.id) || (gx.push(Px), px.add(Px.id))
      }
      return gx
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (pb = new Proxy(pb, {
      get: (xx, px, gx) => ("map" === px && console.error(xb), Reflect.get(xx, px, gx))
    }));
    class nb {
      constructor() {
        Ux(this, "id", 1), Ux(this, "styleIDMap", new WeakMap), Ux(this, "idStyleMap", new Map)
      }
      getId(xx) {
        return this.styleIDMap.get(xx) ?? -1
      }
      has(xx) {
        return this.styleIDMap.has(xx)
      }
      add(xx, px) {
        if (this.has(xx)) return this.getId(xx);
        let gx;
        return gx = void 0 === px ? this.id++ : px, this.styleIDMap.set(xx, gx), this.idStyleMap.set(gx, xx), gx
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

    function ob(xx) {
      var px;
      let gx = null;
      return "getRootNode" in xx && (null == (px = RU.getRootNode(xx)) ? void 0 : px.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && RU.host(RU.getRootNode(xx)) && (gx = RU.host(RU.getRootNode(xx))), gx
    }

    function Lb(xx) {
      let px, gx = xx;
      for (; px = ob(gx);) gx = px;
      return gx
    }

    function Tb(xx) {
      const px = RU.ownerDocument(xx);
      if (!px) return !1;
      const gx = Lb(xx);
      return RU.contains(px, gx)
    }

    function Cb(xx) {
      const px = RU.ownerDocument(xx);
      return !!px && (RU.contains(px, xx) || Tb(xx))
    }
    Symbol.toStringTag;
    var Hb = (xx => (xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx[xx.Asset = 7] = "Asset", xx))(Hb || {}),
      Bb = (xx => (xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx))(Bb || {}),
      eb = (xx => (xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx))(eb || {}),
      Xb = (xx => (xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx))(Xb || {}),
      yb = (xx => (xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx))(yb || {}),
      Db = (xx => (xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx))(Db || {}),
      Jb = (xx => (xx.Start = "start", xx.Pause = "pause", xx.Resume = "resume", xx.Resize = "resize", xx.Finish = "finish", xx.FullsnapshotRebuilded = "fullsnapshot-rebuilded", xx.LoadStylesheetStart = "load-stylesheet-start", xx.LoadStylesheetEnd = "load-stylesheet-end", xx.SkipStart = "skip-start", xx.SkipEnd = "skip-end", xx.MouseInteraction = "mouse-interaction", xx.EventCast = "event-cast", xx.CustomEvent = "custom-event", xx.Flush = "flush", xx.StateChange = "state-change", xx.PlayBack = "play-back", xx.Destroy = "destroy", xx))(Jb || {}),
      Qb = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(Qb || {});
    const Kb = (xx, px) => `${xx}@${px}`;
    class Wb {
      constructor() {
        Ux(this, "frozen", !1), Ux(this, "locked", !1), Ux(this, "texts", []), Ux(this, "attributes", []), Ux(this, "attributeMap", new WeakMap), Ux(this, "removes", []), Ux(this, "mapRemoves", []), Ux(this, "movedMap", {}), Ux(this, "addedSet", new Set), Ux(this, "movedSet", new Set), Ux(this, "droppedSet", new Set), Ux(this, "removesSubTreeCache", new Set), Ux(this, "mutationCb"), Ux(this, "blockClass"), Ux(this, "blockSelector"), Ux(this, "maskTextClass"), Ux(this, "maskTextSelector"), Ux(this, "inlineStylesheet"), Ux(this, "maskInputOptions"), Ux(this, "maskTextFn"), Ux(this, "maskInputFn"), Ux(this, "keepIframeSrcFn"), Ux(this, "recordCanvas"), Ux(this, "inlineImages"), Ux(this, "slimDOMOptions"), Ux(this, "dataURLOptions"), Ux(this, "doc"), Ux(this, "mirror"), Ux(this, "iframeManager"), Ux(this, "stylesheetManager"), Ux(this, "shadowDomManager"), Ux(this, "canvasManager"), Ux(this, "processedNodeManager"), Ux(this, "unattachedDoc"), Ux(this, "processMutations", (xx => {
          xx.forEach(this.processMutation), this.emit()
        })), Ux(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const xx = [],
            px = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const sx of this.movedSet) {
            const xx = RU.parentNode(sx);
            this.removesSubTreeCache.has(xx) && !this.movedSet.has(xx) || this.addedSet.add(sx)
          }
          let gx = null,
            Zx = null,
            Px = -1,
            Ux = null,
            bx = !1;
          const Fx = new Set,
            fx = this.addedSet.values();
          let zx = fx.next();
          for (; this.addedSet.size;) {
            if (null !== gx && this.addedSet.has(RU.previousSibling(gx))) Ux = gx, gx = RU.previousSibling(gx);
            else {
              for (this.addedSet.has(zx.value) || (zx = fx.next()), gx = zx.value; Zx = RU.parentNode(gx), this.addedSet.has(Zx);) gx = Zx;
              if (Fx.has(Zx)) Zx = null;
              else if (Zx) {
                if (Cb(Zx) ? (bx = Ob(this.droppedSet, Zx) || this.removesSubTreeCache.has(Zx), bx && Ob(this.movedSet, gx) && (bx = !1)) : bx = !0, this.addedSet.has(RU.lastChild(Zx))) gx = RU.lastChild(Zx), Ux = null;
                else
                  for (; Ux = RU.nextSibling(gx), this.addedSet.has(Ux);) gx = Ux;
                if (Px = qx(Zx) ? this.mirror.getId(ob(gx)) : this.mirror.getId(Zx), -1 === Px && Zx.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const xx = RU.host(Zx);
                  Px = this.mirror.getId(xx)
                }
              }
            }
            if (this.addedSet.delete(gx), !Zx || -1 === Px) {
              Fx.add(gx);
              continue
            }
            if (bx) {
              this.droppedSet.add(gx);
              continue
            }
            let kx = !1;
            if (gx.nodeType === Node.TEXT_NODE) {
              const xx = Zx.tagName;
              if ("TEXTAREA" === xx) continue;
              "STYLE" === xx && px.has(Px) && (kx = !0)
            }
            let sx = Ux ? this.mirror.getId(Ux) : null;
            for (; - 2 === sx;) Ux = Ux && RU.nextSibling(Ux), sx = Ux && this.mirror.getId(Ux);
            if (-1 === sx) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Ux), gx = null;
              continue
            }
            const ax = fp(gx, {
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
                Ib(xx, this.mirror) && this.iframeManager.addIframe(xx), cb(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), db(gx) && this.shadowDomManager.addShadowRoot(RU.shadowRoot(gx), this.doc)
              },
              onIframeLoad: (xx, px) => {
                this.iframeManager.attachIframe(xx, px), this.shadowDomManager.observeAttachShadow(xx)
              },
              onStylesheetLoad: (xx, px) => {
                this.stylesheetManager.attachLinkElement(xx, px)
              },
              cssCaptured: kx
            });
            ax && (xx.push({
              parentId: Px,
              nextId: sx,
              node: ax
            }), px.add(ax.id))
          }
          const kx = {
            texts: this.texts.map((xx => {
              const px = xx.node,
                gx = RU.parentNode(px);
              return gx && "TEXTAREA" === gx.tagName && this.genTextAreaValueMutation(gx), {
                id: this.mirror.getId(px),
                value: xx.value
              }
            })).filter((xx => !px.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            attributes: this.attributes.map((xx => {
              const {
                attributes: px
              } = xx;
              if ("string" === typeof px.style) {
                const gx = JSON.stringify(xx.styleDiff),
                  Zx = JSON.stringify(xx._unchangedStyles);
                gx.length < px.style.length && (gx + Zx).split("var(").length === px.style.split("var(").length && (px.style = xx.styleDiff)
              }
              return {
                id: this.mirror.getId(xx.node),
                attributes: px
              }
            })).filter((xx => !px.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            removes: this.removes,
            adds: xx
          };
          (kx.texts.length || kx.attributes.length || kx.removes.length || kx.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(kx))
        })), Ux(this, "genTextAreaValueMutation", (xx => {
          let px = this.attributeMap.get(xx);
          px || (px = {
            node: xx,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(px), this.attributeMap.set(xx, px));
          const gx = Array.from(RU.childNodes(xx), (xx => RU.textContent(xx) || "")).join("");
          px.attributes.value = Cx({
            element: xx,
            maskInputOptions: this.maskInputOptions,
            tagName: xx.tagName,
            type: ex(xx),
            value: gx,
            maskInputFn: this.maskInputFn
          })
        })), Ux(this, "processMutation", (xx => {
          if (!kb(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
            case "characterData": {
              const px = RU.textContent(xx.target);
              fb(xx.target, this.blockClass, this.blockSelector, !1) || px === xx.oldValue || this.texts.push({
                value: Pp(xx.target, this.maskTextClass, this.maskTextSelector, !0) && px ? this.maskTextFn ? this.maskTextFn(px, Fb(xx.target)) : px.replace(/[\S]/g, "*") : px,
                node: xx.target
              });
              break
            }
            case "attributes": {
              const gx = xx.target,
                Zx = Hx(gx.tagName);
              let Px = xx.attributeName,
                Ux = xx.target.getAttribute(Px);
              if ("value" === Px) {
                const xx = ex(gx);
                Ux = Cx({
                  element: gx,
                  maskInputOptions: this.maskInputOptions,
                  tagName: gx.tagName,
                  type: xx,
                  value: Ux,
                  maskInputFn: this.maskInputFn
                })
              }
              if (fb(xx.target, this.blockClass, this.blockSelector, !1) || Ux === xx.oldValue) return;
              let bx = this.attributeMap.get(xx.target);
              if ("iframe" === Zx && "src" === Px && !this.keepIframeSrcFn(Ux)) {
                if (gx.contentDocument) return;
                Px = "rr_src"
              }
              if (bx || (bx = {
                  node: xx.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(bx), this.attributeMap.set(xx.target, bx)), "type" === Px && "input" === Zx && "password" === (xx.oldValue || "").toLowerCase() && gx.setAttribute("data-rr-is-password", "true"), !gp(Zx, Px))
                if (bx.attributes[Px] = pp(this.doc, Zx, Hx(Px), Ux), "style" === Px) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (px) {
                    this.unattachedDoc = this.doc
                  }
                  const Zx = this.unattachedDoc.createElement("span");
                  xx.oldValue && Zx.setAttribute("style", xx.oldValue);
                  for (const xx of Array.from(gx.style)) {
                    const px = gx.style.getPropertyValue(xx),
                      Px = gx.style.getPropertyPriority(xx);
                    px !== Zx.style.getPropertyValue(xx) || Px !== Zx.style.getPropertyPriority(xx) ? bx.styleDiff[xx] = "" === Px ? px : [px, Px] : bx._unchangedStyles[xx] = [px, Px]
                  }
                  for (const xx of Array.from(Zx.style)) "" === gx.style.getPropertyValue(xx) && (bx.styleDiff[xx] = !1)
                } else "open" === Px && "DIALOG" === gx.tagName && (gx.matches("dialog:modal") ? bx.attributes.rr_open_mode = "modal" : bx.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (fb(xx.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
              xx.addedNodes.forEach((px => this.genAdds(px, xx.target))), xx.removedNodes.forEach((px => {
                const gx = this.mirror.getId(px),
                  Zx = qx(xx.target) ? this.mirror.getId(RU.host(xx.target)) : this.mirror.getId(xx.target);
                fb(xx.target, this.blockClass, this.blockSelector, !1) || kb(px, this.mirror, this.slimDOMOptions) || !zb(px, this.mirror) || (this.addedSet.has(px) ? (tb(this.addedSet, px), this.droppedSet.add(px)) : this.addedSet.has(xx.target) && -1 === gx || sb(xx.target, this.mirror) || (this.movedSet.has(px) && this.movedMap[Kb(gx, Zx)] ? tb(this.movedSet, px) : (this.removes.push({
                  parentId: Zx,
                  id: gx,
                  isShadow: !(!qx(xx.target) || !hx(xx.target)) || void 0
                }), function(xx, px) {
                  const gx = [xx];
                  for (; gx.length;) {
                    const xx = gx.pop();
                    px.has(xx) || (px.add(xx), RU.childNodes(xx).forEach((xx => gx.push(xx))))
                  }
                }(px, this.removesSubTreeCache))), this.mapRemoves.push(px))
              }))
          }
        })), Ux(this, "genAdds", ((xx, px) => {
          if (!this.processedNodeManager.inOtherBuffer(xx, this) && !this.addedSet.has(xx) && !this.movedSet.has(xx)) {
            if (this.mirror.hasNode(xx)) {
              if (kb(xx, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(xx);
              let gx = null;
              px && this.mirror.hasNode(px) && (gx = this.mirror.getId(px)), gx && -1 !== gx && (this.movedMap[Kb(this.mirror.getId(xx), gx)] = !0)
            } else this.addedSet.add(xx), this.droppedSet.delete(xx);
            fb(xx, this.blockClass, this.blockSelector, !1) || (RU.childNodes(xx).forEach((xx => this.genAdds(xx))), db(xx) && RU.childNodes(RU.shadowRoot(xx)).forEach((px => {
              this.processedNodeManager.add(px, this), this.genAdds(px, xx)
            })))
          }
        }))
      }
      init(xx) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((px => {
          this[px] = xx[px]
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

    function tb(xx, px) {
      xx.delete(px), RU.childNodes(px).forEach((px => tb(xx, px)))
    }

    function Ob(xx, px) {
      return 0 !== xx.size && Vb(xx, px)
    }

    function Vb(xx, px) {
      if (xx.has(px)) return !0;
      const gx = RU.parentNode(px);
      return !!gx && Vb(xx, gx)
    }
    let Mb;
    const Gb = xx => {
        if (!Mb) return xx;
        return function() {
          try {
            return xx(...arguments)
          } catch (px) {
            if (Mb && !0 === Mb(px)) return;
            throw px
          }
        }
      },
      Sb = [];

    function ub(xx) {
      try {
        if ("composedPath" in xx) {
          const px = xx.composedPath();
          if (px.length) return px[0]
        } else if ("path" in xx && xx.path.length) return xx.path[0]
      } catch {}
      return xx && xx.target
    }

    function ib(xx, px) {
      const gx = new Wb;
      Sb.push(gx), gx.init(xx);
      const [Zx, Px] = mU(), Ux = new Zx(Gb(gx.processMutations.bind(gx)));
      return Ux.observe(px, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Ux, Px]
    }

    function rb(xx) {
      let {
        mouseInteractionCb: px,
        doc: gx,
        mirror: Zx,
        blockClass: Px,
        blockSelector: Ux,
        sampling: bx
      } = xx;
      if (!1 === bx.mouseInteraction) return () => {};
      const Fx = !0 === bx.mouseInteraction || void 0 === bx.mouseInteraction ? {} : bx.mouseInteraction,
        fx = [];
      let zx = null;
      return Object.keys(eb).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== Fx[xx])).forEach((xx => {
        let bx = Hx(xx);
        const Fx = (xx => gx => {
          const bx = ub(gx);
          if (fb(bx, Px, Ux, !0)) return;
          let Fx = null,
            fx = xx;
          if ("pointerType" in gx) {
            switch (gx.pointerType) {
              case "mouse":
                Fx = Xb.Mouse;
                break;
              case "touch":
                Fx = Xb.Touch;
                break;
              case "pen":
                Fx = Xb.Pen
            }
            Fx === Xb.Touch ? eb[xx] === eb.MouseDown ? fx = "TouchStart" : eb[xx] === eb.MouseUp && (fx = "TouchEnd") : Xb.Pen
          } else ab(gx) && (Fx = Xb.Touch);
          null !== Fx ? (zx = Fx, (fx.startsWith("Touch") && Fx === Xb.Touch || fx.startsWith("Mouse") && Fx === Xb.Mouse) && (Fx = null)) : eb[xx] === eb.Click && (Fx = zx, zx = null);
          const kx = ab(gx) ? gx.changedTouches[0] : gx;
          if (!kx) return;
          const sx = Zx.getId(bx),
            {
              clientX: ax,
              clientY: wx
            } = kx;
          Gb(px)({
            type: eb[fx],
            id: sx,
            x: ax,
            y: wx,
            ...null !== Fx && {
              pointerType: Fx
            }
          })
        })(xx);
        if (window.PointerEvent) switch (eb[xx]) {
          case eb.MouseDown:
          case eb.MouseUp:
            bx = bx.replace("mouse", "pointer");
            break;
          case eb.TouchStart:
          case eb.TouchEnd:
            return
        }
        fx.push(AU(bx, Fx, gx))
      })), Gb((() => {
        fx.forEach((xx => xx()))
      }))
    }

    function mb(xx) {
      let {
        scrollCb: px,
        doc: gx,
        mirror: Zx,
        blockClass: Px,
        blockSelector: Ux,
        sampling: bx
      } = xx;
      const Fx = Gb(gb(Gb((xx => {
        const bx = ub(xx);
        if (!bx || fb(bx, Px, Ux, !0)) return;
        const Fx = Zx.getId(bx);
        if (bx === gx && gx.defaultView) {
          const xx = Pb(gx.defaultView);
          px({
            id: Fx,
            x: xx.left,
            y: xx.top
          })
        } else px({
          id: Fx,
          x: bx.scrollLeft,
          y: bx.scrollTop
        })
      })), bx.scroll || 100));
      return AU("scroll", Fx, gx)
    }
    const Eb = ["INPUT", "TEXTAREA", "SELECT"],
      jb = new WeakMap;

    function Rb(xx) {
      return function xx(px, gx) {
        if (gF("CSSGroupingRule") && px.parentRule instanceof CSSGroupingRule || gF("CSSMediaRule") && px.parentRule instanceof CSSMediaRule || gF("CSSSupportsRule") && px.parentRule instanceof CSSSupportsRule || gF("CSSConditionRule") && px.parentRule instanceof CSSConditionRule) {
          const Zx = Array.from(px.parentRule.cssRules).indexOf(px);
          return gx.unshift(Zx), xx(px.parentRule, gx)
        }
        if (px.parentStyleSheet) {
          const xx = Array.from(px.parentStyleSheet.cssRules).indexOf(px);
          gx.unshift(xx)
        }
        return gx
      }(xx, [])
    }

    function Ab(xx, px, gx) {
      let Zx, Px;
      return xx ? (xx.ownerNode ? Zx = px.getId(xx.ownerNode) : Px = gx.getId(xx), {
        styleId: Px,
        id: Zx
      }) : {}
    }

    function xF(xx, px) {
      let {
        mirror: gx,
        stylesheetManager: Zx
      } = xx;
      var Px, Ux, bx;
      let Fx = null;
      Fx = "#document" === px.nodeName ? gx.getId(px) : gx.getId(RU.host(px));
      const fx = "#document" === px.nodeName ? null == (Px = px.defaultView) ? void 0 : Px.Document : null == (bx = null == (Ux = px.ownerDocument) ? void 0 : Ux.defaultView) ? void 0 : bx.ShadowRoot,
        zx = (null == fx ? void 0 : fx.prototype) ? Object.getOwnPropertyDescriptor(null == fx ? void 0 : fx.prototype, "adoptedStyleSheets") : void 0;
      return null !== Fx && -1 !== Fx && fx && zx ? (Object.defineProperty(px, "adoptedStyleSheets", {
        configurable: zx.configurable,
        enumerable: zx.enumerable,
        get() {
          var xx;
          return null == (xx = zx.get) ? void 0 : xx.call(this)
        },
        set(xx) {
          var px;
          const gx = null == (px = zx.set) ? void 0 : px.call(this, xx);
          if (null !== Fx && -1 !== Fx) try {
            Zx.adoptStyleSheets(xx, Fx)
          } catch (Px) {}
          return gx
        }
      }), Gb((() => {
        Object.defineProperty(px, "adoptedStyleSheets", {
          configurable: zx.configurable,
          enumerable: zx.enumerable,
          get: zx.get,
          set: zx.set
        })
      }))) : () => {}
    }

    function pF(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const gx = xx.doc.defaultView;
      if (!gx) return () => {};
      let Zx;
      ! function(xx, px) {
        const {
          mutationCb: gx,
          mousemoveCb: Zx,
          mouseInteractionCb: Px,
          scrollCb: Ux,
          viewportResizeCb: bx,
          inputCb: Fx,
          mediaInteractionCb: fx,
          styleSheetRuleCb: zx,
          styleDeclarationCb: kx,
          canvasMutationCb: sx,
          fontCb: ax,
          selectionCb: wx,
          customElementCb: Nx
        } = xx;
        xx.mutationCb = function() {
          px.mutation && px.mutation(...arguments), gx(...arguments)
        }, xx.mousemoveCb = function() {
          px.mousemove && px.mousemove(...arguments), Zx(...arguments)
        }, xx.mouseInteractionCb = function() {
          px.mouseInteraction && px.mouseInteraction(...arguments), Px(...arguments)
        }, xx.scrollCb = function() {
          px.scroll && px.scroll(...arguments), Ux(...arguments)
        }, xx.viewportResizeCb = function() {
          px.viewportResize && px.viewportResize(...arguments), bx(...arguments)
        }, xx.inputCb = function() {
          px.input && px.input(...arguments), Fx(...arguments)
        }, xx.mediaInteractionCb = function() {
          px.mediaInteaction && px.mediaInteaction(...arguments), fx(...arguments)
        }, xx.styleSheetRuleCb = function() {
          px.styleSheetRule && px.styleSheetRule(...arguments), zx(...arguments)
        }, xx.styleDeclarationCb = function() {
          px.styleDeclaration && px.styleDeclaration(...arguments), kx(...arguments)
        }, xx.canvasMutationCb = function() {
          px.canvasMutation && px.canvasMutation(...arguments), sx(...arguments)
        }, xx.fontCb = function() {
          px.font && px.font(...arguments), ax(...arguments)
        }, xx.selectionCb = function() {
          px.selection && px.selection(...arguments), wx(...arguments)
        }, xx.customElementCb = function() {
          px.customElement && px.customElement(...arguments), Nx(...arguments)
        }
      }(xx, px);
      let Px = () => {};
      xx.recordDOM && ([Zx, Px] = ib(xx, xx.doc));
      const Ux = function(xx) {
          let {
            mousemoveCb: px,
            sampling: gx,
            doc: Zx,
            mirror: Px
          } = xx;
          if (!1 === gx.mousemove) return () => {};
          const Ux = "number" === typeof gx.mousemove ? gx.mousemove : 50,
            bx = "number" === typeof gx.mousemoveCallback ? gx.mousemoveCallback : 500;
          let Fx, fx = [];
          const zx = gb(Gb((xx => {
              const gx = Date.now() - Fx;
              px(fx.map((xx => (xx.timeOffset -= gx, xx))), xx), fx = [], Fx = null
            })), bx),
            kx = Gb(gb(Gb((xx => {
              const px = ub(xx),
                {
                  clientX: gx,
                  clientY: Zx
                } = ab(xx) ? xx.changedTouches[0] : xx;
              Fx || (Fx = EU()), fx.push({
                x: gx,
                y: Zx,
                id: Px.getId(px),
                timeOffset: EU() - Fx
              }), zx("undefined" !== typeof DragEvent && xx instanceof DragEvent ? Bb.Drag : xx instanceof MouseEvent ? Bb.MouseMove : Bb.TouchMove)
            })), Ux, {
              trailing: !1
            })),
            sx = [AU("mousemove", kx, Zx), AU("touchmove", kx, Zx), AU("drag", kx, Zx)];
          return Gb((() => {
            sx.forEach((xx => xx()))
          }))
        }(xx),
        bx = rb(xx),
        Fx = mb(xx),
        fx = function(xx, px) {
          let {
            viewportResizeCb: gx
          } = xx, {
            win: Zx
          } = px, Px = -1, Ux = -1;
          return AU("resize", Gb(gb(Gb((() => {
            const xx = Ub(),
              px = bb();
            Px === xx && Ux === px || (gx({
              width: Number(px),
              height: Number(xx)
            }), Px = xx, Ux = px)
          })), 200)), Zx)
        }(xx, {
          win: gx
        }),
        zx = function(xx) {
          let {
            inputCb: px,
            doc: gx,
            mirror: Zx,
            blockClass: Px,
            blockSelector: Ux,
            ignoreClass: bx,
            ignoreSelector: Fx,
            maskInputOptions: fx,
            maskInputFn: zx,
            sampling: kx,
            userTriggeredOnInput: sx
          } = xx;

          function ax(xx) {
            let px = ub(xx);
            const Zx = xx.isTrusted,
              kx = px && px.tagName;
            if (px && "OPTION" === kx && (px = RU.parentElement(px)), !px || !kx || Eb.indexOf(kx) < 0 || fb(px, Px, Ux, !0)) return;
            if (px.classList.contains(bx) || Fx && px.matches(Fx)) return;
            let ax = px.value,
              Nx = !1;
            const lx = ex(px) || "";
            "radio" === lx || "checkbox" === lx ? Nx = px.checked : (fx[kx.toLowerCase()] || fx[lx]) && (ax = Cx({
              element: px,
              maskInputOptions: fx,
              tagName: kx,
              type: lx,
              value: ax,
              maskInputFn: zx
            })), wx(px, sx ? {
              text: ax,
              isChecked: Nx,
              userTriggered: Zx
            } : {
              text: ax,
              isChecked: Nx
            });
            const Ix = px.name;
            "radio" === lx && Ix && Nx && gx.querySelectorAll(`input[type="radio"][name="${Ix}"]`).forEach((xx => {
              if (xx !== px) {
                const px = xx.value;
                wx(xx, sx ? {
                  text: px,
                  isChecked: !Nx,
                  userTriggered: !1
                } : {
                  text: px,
                  isChecked: !Nx
                })
              }
            }))
          }

          function wx(xx, gx) {
            const Px = jb.get(xx);
            if (!Px || Px.text !== gx.text || Px.isChecked !== gx.isChecked) {
              jb.set(xx, gx);
              const Px = Zx.getId(xx);
              Gb(px)({
                ...gx,
                id: Px
              })
            }
          }
          const Nx = ("last" === kx.input ? ["change"] : ["input", "change"]).map((xx => AU(xx, Gb(ax), gx))),
            lx = gx.defaultView;
          if (!lx) return () => {
            Nx.forEach((xx => xx()))
          };
          const Ix = lx.Object.getOwnPropertyDescriptor(lx.HTMLInputElement.prototype, "value"),
            cx = [
              [lx.HTMLInputElement.prototype, "value"],
              [lx.HTMLInputElement.prototype, "checked"],
              [lx.HTMLSelectElement.prototype, "value"],
              [lx.HTMLTextAreaElement.prototype, "value"],
              [lx.HTMLSelectElement.prototype, "selectedIndex"],
              [lx.HTMLOptionElement.prototype, "selected"]
            ];
          return Ix && Ix.set && Nx.push(...cx.map((xx => Zb(xx[0], xx[1], {
            set() {
              Gb(ax)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, lx)))), Gb((() => {
            Nx.forEach((xx => xx()))
          }))
        }(xx),
        kx = function(xx) {
          let {
            mediaInteractionCb: px,
            blockClass: gx,
            blockSelector: Zx,
            mirror: Px,
            sampling: Ux,
            doc: bx
          } = xx;
          const Fx = Gb((xx => gb(Gb((Ux => {
              const bx = ub(Ux);
              if (!bx || fb(bx, gx, Zx, !0)) return;
              const {
                currentTime: Fx,
                volume: fx,
                muted: zx,
                playbackRate: kx,
                loop: sx
              } = bx;
              px({
                type: xx,
                id: Px.getId(bx),
                currentTime: Fx,
                volume: fx,
                muted: zx,
                playbackRate: kx,
                loop: sx
              })
            })), Ux.media || 500))),
            fx = [AU("play", Fx(Db.Play), bx), AU("pause", Fx(Db.Pause), bx), AU("seeked", Fx(Db.Seeked), bx), AU("volumechange", Fx(Db.VolumeChange), bx), AU("ratechange", Fx(Db.RateChange), bx)];
          return Gb((() => {
            fx.forEach((xx => xx()))
          }))
        }(xx);
      let sx = () => {},
        ax = () => {},
        wx = () => {},
        Nx = () => {};
      xx.recordDOM && (sx = function(xx, px) {
        let {
          styleSheetRuleCb: gx,
          mirror: Zx,
          stylesheetManager: Px
        } = xx, {
          win: Ux
        } = px;
        if (!Ux.CSSStyleSheet || !Ux.CSSStyleSheet.prototype) return () => {};
        const bx = Ux.CSSStyleSheet.prototype.insertRule;
        Ux.CSSStyleSheet.prototype.insertRule = new Proxy(bx, {
          apply: Gb(((xx, px, Ux) => {
            const [bx, Fx] = Ux, {
              id: fx,
              styleId: zx
            } = Ab(px, Zx, Px.styleMirror);
            return (fx && -1 !== fx || zx && -1 !== zx) && gx({
              id: fx,
              styleId: zx,
              adds: [{
                rule: bx,
                index: Fx
              }]
            }), xx.apply(px, Ux)
          }))
        }), Ux.CSSStyleSheet.prototype.addRule = function(xx, px) {
          let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Zx = `${xx} { ${px} }`;
          return Ux.CSSStyleSheet.prototype.insertRule.apply(this, [Zx, gx])
        };
        const Fx = Ux.CSSStyleSheet.prototype.deleteRule;
        let fx, zx;
        Ux.CSSStyleSheet.prototype.deleteRule = new Proxy(Fx, {
          apply: Gb(((xx, px, Ux) => {
            const [bx] = Ux, {
              id: Fx,
              styleId: fx
            } = Ab(px, Zx, Px.styleMirror);
            return (Fx && -1 !== Fx || fx && -1 !== fx) && gx({
              id: Fx,
              styleId: fx,
              removes: [{
                index: bx
              }]
            }), xx.apply(px, Ux)
          }))
        }), Ux.CSSStyleSheet.prototype.removeRule = function(xx) {
          return Ux.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
        }, Ux.CSSStyleSheet.prototype.replace && (fx = Ux.CSSStyleSheet.prototype.replace, Ux.CSSStyleSheet.prototype.replace = new Proxy(fx, {
          apply: Gb(((xx, px, Ux) => {
            const [bx] = Ux, {
              id: Fx,
              styleId: fx
            } = Ab(px, Zx, Px.styleMirror);
            return (Fx && -1 !== Fx || fx && -1 !== fx) && gx({
              id: Fx,
              styleId: fx,
              replace: bx
            }), xx.apply(px, Ux)
          }))
        })), Ux.CSSStyleSheet.prototype.replaceSync && (zx = Ux.CSSStyleSheet.prototype.replaceSync, Ux.CSSStyleSheet.prototype.replaceSync = new Proxy(zx, {
          apply: Gb(((xx, px, Ux) => {
            const [bx] = Ux, {
              id: Fx,
              styleId: fx
            } = Ab(px, Zx, Px.styleMirror);
            return (Fx && -1 !== Fx || fx && -1 !== fx) && gx({
              id: Fx,
              styleId: fx,
              replaceSync: bx
            }), xx.apply(px, Ux)
          }))
        }));
        const kx = {};
        ZF("CSSGroupingRule") ? kx.CSSGroupingRule = Ux.CSSGroupingRule : (ZF("CSSMediaRule") && (kx.CSSMediaRule = Ux.CSSMediaRule), ZF("CSSConditionRule") && (kx.CSSConditionRule = Ux.CSSConditionRule), ZF("CSSSupportsRule") && (kx.CSSSupportsRule = Ux.CSSSupportsRule));
        const sx = {};
        return Object.entries(kx).forEach((xx => {
          let [px, Ux] = xx;
          sx[px] = {
            insertRule: Ux.prototype.insertRule,
            deleteRule: Ux.prototype.deleteRule
          }, Ux.prototype.insertRule = new Proxy(sx[px].insertRule, {
            apply: Gb(((xx, px, Ux) => {
              const [bx, Fx] = Ux, {
                id: fx,
                styleId: zx
              } = Ab(px.parentStyleSheet, Zx, Px.styleMirror);
              return (fx && -1 !== fx || zx && -1 !== zx) && gx({
                id: fx,
                styleId: zx,
                adds: [{
                  rule: bx,
                  index: [...Rb(px), Fx || 0]
                }]
              }), xx.apply(px, Ux)
            }))
          }), Ux.prototype.deleteRule = new Proxy(sx[px].deleteRule, {
            apply: Gb(((xx, px, Ux) => {
              const [bx] = Ux, {
                id: Fx,
                styleId: fx
              } = Ab(px.parentStyleSheet, Zx, Px.styleMirror);
              return (Fx && -1 !== Fx || fx && -1 !== fx) && gx({
                id: Fx,
                styleId: fx,
                removes: [{
                  index: [...Rb(px), bx]
                }]
              }), xx.apply(px, Ux)
            }))
          })
        })), Gb((() => {
          Ux.CSSStyleSheet.prototype.insertRule = bx, Ux.CSSStyleSheet.prototype.deleteRule = Fx, fx && (Ux.CSSStyleSheet.prototype.replace = fx), zx && (Ux.CSSStyleSheet.prototype.replaceSync = zx), Object.entries(kx).forEach((xx => {
            let [px, gx] = xx;
            gx.prototype.insertRule = sx[px].insertRule, gx.prototype.deleteRule = sx[px].deleteRule
          }))
        }))
      }(xx, {
        win: gx
      }), ax = xF(xx, xx.doc), wx = function(xx, px) {
        let {
          styleDeclarationCb: gx,
          mirror: Zx,
          ignoreCSSAttributes: Px,
          stylesheetManager: Ux
        } = xx, {
          win: bx
        } = px;
        const Fx = bx.CSSStyleDeclaration.prototype.setProperty;
        bx.CSSStyleDeclaration.prototype.setProperty = new Proxy(Fx, {
          apply: Gb(((xx, px, bx) => {
            var fx;
            const [zx, kx, sx] = bx;
            if (Px.has(zx)) return Fx.apply(px, [zx, kx, sx]);
            const {
              id: ax,
              styleId: wx
            } = Ab(null == (fx = px.parentRule) ? void 0 : fx.parentStyleSheet, Zx, Ux.styleMirror);
            return (ax && -1 !== ax || wx && -1 !== wx) && gx({
              id: ax,
              styleId: wx,
              set: {
                property: zx,
                value: kx,
                priority: sx
              },
              index: Rb(px.parentRule)
            }), xx.apply(px, bx)
          }))
        });
        const fx = bx.CSSStyleDeclaration.prototype.removeProperty;
        return bx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(fx, {
          apply: Gb(((xx, px, bx) => {
            var Fx;
            const [zx] = bx;
            if (Px.has(zx)) return fx.apply(px, [zx]);
            const {
              id: kx,
              styleId: sx
            } = Ab(null == (Fx = px.parentRule) ? void 0 : Fx.parentStyleSheet, Zx, Ux.styleMirror);
            return (kx && -1 !== kx || sx && -1 !== sx) && gx({
              id: kx,
              styleId: sx,
              remove: {
                property: zx
              },
              index: Rb(px.parentRule)
            }), xx.apply(px, bx)
          }))
        }), Gb((() => {
          bx.CSSStyleDeclaration.prototype.setProperty = Fx, bx.CSSStyleDeclaration.prototype.removeProperty = fx
        }))
      }(xx, {
        win: gx
      }), xx.collectFonts && (Nx = function(xx) {
        let {
          fontCb: px,
          doc: gx
        } = xx;
        const Zx = gx.defaultView;
        if (!Zx) return () => {};
        const Px = [],
          Ux = new WeakMap,
          bx = Zx.FontFace;
        Zx.FontFace = function(xx, px, gx) {
          const Zx = new bx(xx, px, gx);
          return Ux.set(Zx, {
            family: xx,
            buffer: "string" !== typeof px,
            descriptors: gx,
            fontSource: "string" === typeof px ? px : JSON.stringify(Array.from(new Uint8Array(px)))
          }), Zx
        };
        const Fx = jU(gx.fonts, "add", (function(xx) {
          return function(gx) {
            return setTimeout(Gb((() => {
              const xx = Ux.get(gx);
              xx && (px(xx), Ux.delete(gx))
            })), 0), xx.apply(this, [gx])
          }
        }));
        return Px.push((() => {
          Zx.FontFace = bx
        })), Px.push(Fx), Gb((() => {
          Px.forEach((xx => xx()))
        }))
      }(xx)));
      const lx = function(xx) {
          const {
            doc: px,
            mirror: gx,
            blockClass: Zx,
            blockSelector: Px,
            selectionCb: Ux
          } = xx;
          let bx = !0;
          const Fx = Gb((() => {
            const xx = px.getSelection();
            if (!xx || bx && (null == xx ? void 0 : xx.isCollapsed)) return;
            bx = xx.isCollapsed || !1;
            const Fx = [],
              fx = xx.rangeCount || 0;
            for (let px = 0; px < fx; px++) {
              const Ux = xx.getRangeAt(px),
                {
                  startContainer: bx,
                  startOffset: fx,
                  endContainer: zx,
                  endOffset: kx
                } = Ux;
              fb(bx, Zx, Px, !0) || fb(zx, Zx, Px, !0) || Fx.push({
                start: gx.getId(bx),
                startOffset: fx,
                end: gx.getId(zx),
                endOffset: kx
              })
            }
            Ux({
              hI: Fx
            })
          }));
          return Fx(), AU("selectionchange", Fx)
        }(xx),
        Ix = function(xx) {
          let {
            doc: px,
            customElementCb: gx
          } = xx;
          const Zx = px.defaultView;
          return Zx && Zx.customElements ? jU(Zx.customElements, "define", (function(xx) {
            return function(px, Zx, Px) {
              try {
                gx({
                  define: {
                    name: px
                  }
                })
              } catch (Ux) {
                console.warn(`Custom element callback failed for ${px}`)
              }
              return xx.apply(this, [px, Zx, Px])
            }
          })) : () => {}
        }(xx),
        cx = [];
      for (const vx of xx.plugins) cx.push(vx.observer(vx.callback, gx, vx.options));
      return Gb((() => {
        Sb.forEach((xx => xx.reset())), null == Zx || Zx.disconnect(), Px(), Ux(), bx(), Fx(), fx(), zx(), kx(), sx(), ax(), wx(), Nx(), lx(), Ix(), cx.forEach((xx => xx()))
      }))
    }

    function gF(xx) {
      return "undefined" !== typeof window[xx]
    }

    function ZF(xx) {
      return Boolean("undefined" !== typeof window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
    }
    class PF {
      constructor(xx) {
        Ux(this, "iframeIdToRemoteIdMap", new WeakMap), Ux(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = xx
      }
      getId(xx, px, gx, Zx) {
        const Px = gx || this.getIdToRemoteIdMap(xx),
          Ux = Zx || this.getRemoteIdToIdMap(xx);
        let bx = Px.get(px);
        return bx || (bx = this.generateIdFn(), Px.set(px, bx), Ux.set(bx, px)), bx
      }
      getIds(xx, px) {
        const gx = this.getIdToRemoteIdMap(xx),
          Zx = this.getRemoteIdToIdMap(xx);
        return px.map((px => this.getId(xx, px, gx, Zx)))
      }
      getRemoteId(xx, px, gx) {
        const Zx = gx || this.getRemoteIdToIdMap(xx);
        if ("number" !== typeof px) return px;
        const Px = Zx.get(px);
        return Px || -1
      }
      getRemoteIds(xx, px) {
        const gx = this.getRemoteIdToIdMap(xx);
        return px.map((px => this.getRemoteId(xx, px, gx)))
      }
      reset(xx) {
        if (!xx) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(xx), this.iframeRemoteIdToIdMap.delete(xx)
      }
      getIdToRemoteIdMap(xx) {
        let px = this.iframeIdToRemoteIdMap.get(xx);
        return px || (px = new Map, this.iframeIdToRemoteIdMap.set(xx, px)), px
      }
      getRemoteIdToIdMap(xx) {
        let px = this.iframeRemoteIdToIdMap.get(xx);
        return px || (px = new Map, this.iframeRemoteIdToIdMap.set(xx, px)), px
      }
    }
    class UF {
      constructor(xx) {
        Ux(this, "iframes", new WeakMap), Ux(this, "crossOriginIframeMap", new WeakMap), Ux(this, "crossOriginIframeMirror", new PF(ux)), Ux(this, "crossOriginIframeStyleMirror"), Ux(this, "crossOriginIframeRootIdMap", new WeakMap), Ux(this, "mirror"), Ux(this, "mutationCb"), Ux(this, "wrappedEmit"), Ux(this, "loadListener"), Ux(this, "stylesheetManager"), Ux(this, "recordCrossOriginIframes"), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new PF(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(xx) {
        this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
      }
      addLoadListener(xx) {
        this.loadListener = xx
      }
      attachIframe(xx, px) {
        var gx, Zx;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(xx),
            nextId: null,
            node: px
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (gx = xx.contentWindow) || gx.addEventListener("message", this.handleMessage.bind(this))), null == (Zx = this.loadListener) || Zx.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
      }
      handleMessage(xx) {
        const px = xx;
        if ("rrweb" !== px.data.type || px.origin !== px.data.origin) return;
        if (!xx.source) return;
        const gx = this.crossOriginIframeMap.get(xx.source);
        if (!gx) return;
        const Zx = this.transformCrossOriginEvent(gx, px.data.event);
        Zx && this.wrappedEmit(Zx, px.data.isCheckout)
      }
      transformCrossOriginEvent(xx, px) {
        var gx;
        switch (px.type) {
          case Hb.FullSnapshot: {
            this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(px.data.node, xx);
            const gx = px.data.node.id;
            return this.crossOriginIframeRootIdMap.set(xx, gx), this.patchRootIdOnNode(px.data.node, gx), {
              timestamp: px.timestamp,
              type: Hb.IncrementalSnapshot,
              data: {
                source: Bb.Mutation,
                adds: [{
                  parentId: this.mirror.getId(xx),
                  nextId: null,
                  node: px.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case Hb.Meta:
          case Hb.Load:
          case Hb.DomContentLoaded:
            return !1;
          case Hb.Plugin:
            return px;
          case Hb.Custom:
            return this.replaceIds(px.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), px;
          case Hb.IncrementalSnapshot:
            switch (px.data.source) {
              case Bb.Mutation:
                return px.data.adds.forEach((px => {
                  this.replaceIds(px, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(px.node, xx);
                  const gx = this.crossOriginIframeRootIdMap.get(xx);
                  gx && this.patchRootIdOnNode(px.node, gx)
                })), px.data.removes.forEach((px => {
                  this.replaceIds(px, xx, ["parentId", "id"])
                })), px.data.attributes.forEach((px => {
                  this.replaceIds(px, xx, ["id"])
                })), px.data.texts.forEach((px => {
                  this.replaceIds(px, xx, ["id"])
                })), px;
              case Bb.Drag:
              case Bb.TouchMove:
              case Bb.MouseMove:
                return px.data.positions.forEach((px => {
                  this.replaceIds(px, xx, ["id"])
                })), px;
              case Bb.ViewportResize:
                return !1;
              case Bb.MediaInteraction:
              case Bb.MouseInteraction:
              case Bb.Scroll:
              case Bb.CanvasMutation:
              case Bb.Input:
                return this.replaceIds(px.data, xx, ["id"]), px;
              case Bb.StyleSheetRule:
              case Bb.StyleDeclaration:
                return this.replaceIds(px.data, xx, ["id"]), this.replaceStyleIds(px.data, xx, ["styleId"]), px;
              case Bb.Font:
                return px;
              case Bb.Selection:
                return px.data.hI.forEach((px => {
                  this.replaceIds(px, xx, ["start", "end"])
                })), px;
              case Bb.AdoptedStyleSheet:
                return this.replaceIds(px.data, xx, ["id"]), this.replaceStyleIds(px.data, xx, ["styleIds"]), null == (gx = px.data.styles) || gx.forEach((px => {
                  this.replaceStyleIds(px, xx, ["styleId"])
                })), px
            }
        }
        return !1
      }
      replace(xx, px, gx, Zx) {
        for (const Px of Zx)(Array.isArray(px[Px]) || "number" === typeof px[Px]) && (Array.isArray(px[Px]) ? px[Px] = xx.getIds(gx, px[Px]) : px[Px] = xx.getId(gx, px[Px]));
        return px
      }
      replaceIds(xx, px, gx) {
        return this.replace(this.crossOriginIframeMirror, xx, px, gx)
      }
      replaceStyleIds(xx, px, gx) {
        return this.replace(this.crossOriginIframeStyleMirror, xx, px, gx)
      }
      replaceIdOnNode(xx, px) {
        this.replaceIds(xx, px, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.replaceIdOnNode(xx, px)
        }))
      }
      patchRootIdOnNode(xx, px) {
        xx.type === Qb.Document || xx.rootId || (xx.rootId = px), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.patchRootIdOnNode(xx, px)
        }))
      }
    }
    class bF {
      constructor(xx) {
        Ux(this, "shadowDoms", new WeakSet), Ux(this, "mutationCb"), Ux(this, "scrollCb"), Ux(this, "bypassOptions"), Ux(this, "mirror"), Ux(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(xx, px) {
        if (!hx(xx)) return;
        if (this.shadowDoms.has(xx)) return;
        this.shadowDoms.add(xx);
        const [gx] = ib({
          ...this.bypassOptions,
          doc: px,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, xx);
        this.restoreHandlers.push((() => gx.disconnect())), this.restoreHandlers.push(mb({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: xx,
          mirror: this.mirror
        })), setTimeout((() => {
          xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(RU.host(xx))), this.restoreHandlers.push(xF({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, xx))
        }), 0)
      }
      observeAttachShadow(xx) {
        xx.contentWindow && xx.contentDocument && this.patchAttachShadow(xx.contentWindow.Element, xx.contentDocument)
      }
      patchAttachShadow(xx, px) {
        const gx = this;
        this.restoreHandlers.push(jU(xx.prototype, "attachShadow", (function(xx) {
          return function(Zx) {
            const Px = xx.call(this, Zx),
              Ux = RU.shadowRoot(this);
            return Ux && Cb(this) && gx.addShadowRoot(Ux, px), Px
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((xx => {
          try {
            xx()
          } catch (px) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var FF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", fF = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), zF = 0; zF < 64; zF++) fF[FF.charCodeAt(zF)] = zF;
    const kF = new Map;
    const sF = (xx, px, gx) => {
      if (!xx || !NF(xx, px) && "object" !== typeof xx) return;
      const Zx = function(xx, px) {
        let gx = kF.get(xx);
        return gx || (gx = new Map, kF.set(xx, gx)), gx.has(px) || gx.set(px, []), gx.get(px)
      }(gx, xx.constructor.name);
      let Px = Zx.indexOf(xx);
      return -1 === Px && (Px = Zx.length, Zx.push(xx)), Px
    };

    function aF(xx, px, gx) {
      if (xx instanceof Array) return xx.map((xx => aF(xx, px, gx)));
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
            var px, gx = new Uint8Array(xx),
              Zx = gx.length,
              Px = "";
            for (px = 0; px < Zx; px += 3) Px += FF[gx[px] >> 2], Px += FF[(3 & gx[px]) << 4 | gx[px + 1] >> 4], Px += FF[(15 & gx[px + 1]) << 2 | gx[px + 2] >> 6], Px += FF[63 & gx[px + 2]];
            return Zx % 3 === 2 ? Px = Px.substring(0, Px.length - 1) + "=" : Zx % 3 === 1 && (Px = Px.substring(0, Px.length - 2) + "=="), Px
          }(xx)
        }
      }
      if (xx instanceof DataView) {
        return {
          rr_type: xx.constructor.name,
          args: [aF(xx.buffer, px, gx), xx.byteOffset, xx.byteLength]
        }
      }
      if (xx instanceof HTMLImageElement) {
        const px = xx.constructor.name,
          {
            src: gx
          } = xx;
        return {
          rr_type: px,
          src: gx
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
          args: [aF(xx.data, px, gx), xx.width, xx.height]
        }
      }
      if (NF(xx, px) || "object" === typeof xx) {
        return {
          rr_type: xx.constructor.name,
          index: sF(xx, px, gx)
        }
      }
      return xx
    }
    const wF = (xx, px, gx) => xx.map((xx => aF(xx, px, gx))),
      NF = (xx, px) => {
        const gx = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" === typeof px[xx]));
        return Boolean(gx.find((gx => xx instanceof px[gx])))
      };

    function lF(xx, px, gx, Zx) {
      const Px = [];
      try {
        const Ux = jU(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
          return function(Px) {
            for (var Ux = arguments.length, bx = new Array(Ux > 1 ? Ux - 1 : 0), Fx = 1; Fx < Ux; Fx++) bx[Fx - 1] = arguments[Fx];
            if (!fb(this, px, gx, !0)) {
              const xx = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(Px);
              if ("__context" in this || (this.__context = xx), Zx && ["webgl", "webgl2"].includes(xx))
                if (bx[0] && "object" === typeof bx[0]) {
                  const xx = bx[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else bx.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return xx.apply(this, [Px, ...bx])
          }
        }));
        Px.push(Ux)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Px.forEach((xx => xx()))
      }
    }

    function IF(xx, px, gx, Zx, Px, Ux) {
      const bx = [],
        Fx = Object.getOwnPropertyNames(xx);
      for (const fx of Fx)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(fx)) try {
          if ("function" !== typeof xx[fx]) continue;
          const Fx = jU(xx, fx, (function(xx) {
            return function() {
              for (var bx = arguments.length, Fx = new Array(bx), zx = 0; zx < bx; zx++) Fx[zx] = arguments[zx];
              const kx = xx.apply(this, Fx);
              if (sF(kx, Ux, this), "tagName" in this.canvas && !fb(this.canvas, Zx, Px, !0)) {
                const xx = wF(Fx, Ux, this),
                  Zx = {
                    type: px,
                    property: fx,
                    args: xx
                  };
                gx(this.canvas, Zx)
              }
              return kx
            }
          }));
          bx.push(Fx)
        } catch {
          const Zx = Zb(xx, fx, {
            set(xx) {
              gx(this.canvas, {
                type: px,
                property: fx,
                args: [xx],
                setter: !0
              })
            }
          });
          bx.push(Zx)
        }
      return bx
    }
    const cF = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      vF = "undefined" !== typeof self && self.Blob && new Blob([cF], {
        type: "text/javascript;charset=utf-8"
      });

    function dF(xx) {
      let px;
      try {
        if (px = vF && (self.URL || self.webkitURL).createObjectURL(vF), !px) throw "";
        const gx = new Worker(px, {
          name: null == xx ? void 0 : xx.name
        });
        return gx.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(px)
        })), gx
      } catch (gx) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(cF), {
          name: null == xx ? void 0 : xx.name
        })
      } finally {
        px && (self.URL || self.webkitURL).revokeObjectURL(px)
      }
    }
    class YF {
      constructor(xx) {
        Ux(this, "pendingCanvasMutations", new Map), Ux(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Ux(this, "mirror"), Ux(this, "mutationCb"), Ux(this, "resetObservers"), Ux(this, "frozen", !1), Ux(this, "locked", !1), Ux(this, "processMutation", ((xx, px) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(px)
        }));
        const {
          sampling: px = "all",
          win: gx,
          blockClass: Zx,
          blockSelector: Px,
          recordCanvas: bx,
          dataURLOptions: Fx
        } = xx;
        this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, bx && "all" === px && this.initCanvasMutationObserver(gx, Zx, Px), bx && "number" === typeof px && this.initCanvasFPSObserver(px, gx, Zx, Px, {
          dataURLOptions: Fx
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
      initCanvasFPSObserver(xx, px, gx, Zx, Px) {
        const Ux = lF(px, gx, Zx, !0),
          bx = new Map,
          Fx = new dF;
        Fx.onmessage = xx => {
          const {
            id: px
          } = xx.data;
          if (bx.set(px, !1), !("base64" in xx.data)) return;
          const {
            base64: gx,
            type: Zx,
            width: Px,
            height: Ux
          } = xx.data;
          this.mutationCb({
            id: px,
            type: yb["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Px, Ux]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: gx
                  }],
                  type: Zx
                }]
              }, 0, 0]
            }]
          })
        };
        const fx = 1e3 / xx;
        let zx, kx = 0;
        const sx = xx => {
          kx && xx - kx < fx || (kx = xx, (() => {
            const xx = [];
            return px.document.querySelectorAll("canvas").forEach((px => {
              fb(px, gx, Zx, !0) || xx.push(px)
            })), xx
          })().forEach((async xx => {
            var px;
            const gx = this.mirror.getId(xx);
            if (bx.get(gx)) return;
            if (0 === xx.width || 0 === xx.height) return;
            if (bx.set(gx, !0), ["webgl", "webgl2"].includes(xx.__context)) {
              const gx = xx.getContext(xx.__context);
              !1 === (null == (px = null == gx ? void 0 : gx.getContextAttributes()) ? void 0 : px.preserveDrawingBuffer) && gx.clear(gx.COLOR_BUFFER_BIT)
            }
            const Zx = await createImageBitmap(xx);
            Fx.postMessage({
              id: gx,
              bitmap: Zx,
              width: xx.width,
              height: xx.height,
              dataURLOptions: Px.dataURLOptions
            }, [Zx])
          }))), zx = requestAnimationFrame(sx)
        };
        zx = requestAnimationFrame(sx), this.resetObservers = () => {
          Ux(), cancelAnimationFrame(zx)
        }
      }
      initCanvasMutationObserver(xx, px, gx) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Zx = lF(xx, px, gx, !1),
          Px = function(xx, px, gx, Zx) {
            const Px = [],
              Ux = Object.getOwnPropertyNames(px.CanvasRenderingContext2D.prototype);
            for (const bx of Ux) try {
              if ("function" !== typeof px.CanvasRenderingContext2D.prototype[bx]) continue;
              const Ux = jU(px.CanvasRenderingContext2D.prototype, bx, (function(Px) {
                return function() {
                  for (var Ux = arguments.length, Fx = new Array(Ux), fx = 0; fx < Ux; fx++) Fx[fx] = arguments[fx];
                  return fb(this.canvas, gx, Zx, !0) || setTimeout((() => {
                    const gx = wF(Fx, px, this);
                    xx(this.canvas, {
                      type: yb["2D"],
                      property: bx,
                      args: gx
                    })
                  }), 0), Px.apply(this, Fx)
                }
              }));
              Px.push(Ux)
            } catch {
              const gx = Zb(px.CanvasRenderingContext2D.prototype, bx, {
                set(px) {
                  xx(this.canvas, {
                    type: yb["2D"],
                    property: bx,
                    args: [px],
                    setter: !0
                  })
                }
              });
              Px.push(gx)
            }
            return () => {
              Px.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, px, gx),
          Ux = function(xx, px, gx, Zx) {
            const Px = [];
            return "undefined" !== typeof px.WebGLRenderingContext && Px.push(...IF(px.WebGLRenderingContext.prototype, yb.WebGL, xx, gx, Zx, px)), "undefined" !== typeof px.WebGL2RenderingContext && Px.push(...IF(px.WebGL2RenderingContext.prototype, yb.WebGL2, xx, gx, Zx, px)), () => {
              Px.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, px, gx);
        this.resetObservers = () => {
          Zx(), Px(), Ux()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const xx = px => {
          this.rafStamps.latestId = px, requestAnimationFrame(xx)
        };
        requestAnimationFrame(xx)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((xx, px) => {
          const gx = this.mirror.getId(px);
          this.flushPendingCanvasMutationFor(px, gx)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(xx, px) {
        if (this.frozen || this.locked) return;
        const gx = this.pendingCanvasMutations.get(xx);
        if (!gx || -1 === px) return;
        const Zx = gx.map((xx => {
            const {
              type: px,
              ...gx
            } = xx;
            return gx
          })),
          {
            type: Px
          } = gx[0];
        this.mutationCb({
          id: px,
          type: Px,
          commands: Zx
        }), this.pendingCanvasMutations.delete(xx)
      }
    }
    class qF {
      constructor(xx) {
        Ux(this, "trackedLinkElements", new WeakSet), Ux(this, "mutationCb"), Ux(this, "adoptedStyleSheetCb"), Ux(this, "styleMirror", new nb), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb
      }
      attachLinkElement(xx, px) {
        "_cssText" in px.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: px.id,
            attributes: px.attributes
          }]
        }), this.trackLinkElement(xx)
      }
      trackLinkElement(xx) {
        this.trackedLinkElements.has(xx) || (this.trackedLinkElements.add(xx), this.trackStylesheetInLinkElement(xx))
      }
      adoptStyleSheets(xx, px) {
        if (0 === xx.length) return;
        const gx = {
            id: px,
            styleIds: []
          },
          Zx = [];
        for (const Px of xx) {
          let xx;
          this.styleMirror.has(Px) ? xx = this.styleMirror.getId(Px) : (xx = this.styleMirror.add(Px), Zx.push({
            styleId: xx,
            rules: Array.from(Px.rules || CSSRule, ((xx, px) => ({
              rule: ox(xx, Px.href),
              index: px
            })))
          })), gx.styleIds.push(xx)
        }
        Zx.length > 0 && (gx.styles = Zx), this.adoptedStyleSheetCb(gx)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(xx) {}
    }
    class hF {
      constructor() {
        Ux(this, "nodeMap", new WeakMap), Ux(this, "active", !1)
      }
      inOtherBuffer(xx, px) {
        const gx = this.nodeMap.get(xx);
        return gx && Array.from(gx).some((xx => xx !== px))
      }
      add(xx, px) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(px))
      }
      destroy() {}
    }
    let nF, oF, LF, TF = !1;
    try {
      if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
        const xx = document.createElement("iframe");
        document.body.appendChild(xx), Array.from = (null == (Zx = xx.contentWindow) ? void 0 : Zx.Array.from) || Array.from, document.body.removeChild(xx)
      }
    } catch (af) {
      console.debug("Unable to override Array.from", af)
    }
    const CF = Tx();

    function HF() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: px,
        checkoutEveryNms: gx,
        checkoutEveryNth: Zx,
        blockClass: Px = "rr-block",
        blockSelector: Ux = null,
        ignoreClass: bx = "rr-ignore",
        ignoreSelector: Fx = null,
        maskTextClass: fx = "rr-mask",
        maskTextSelector: zx = null,
        inlineStylesheet: kx = !0,
        maskAllInputs: sx,
        maskInputOptions: ax,
        slimDOMOptions: wx,
        maskInputFn: Nx,
        maskTextFn: lx,
        hooks: Ix,
        packFn: cx,
        sampling: vx = {},
        dataURLOptions: dx = {},
        mousemoveWait: Yx,
        recordDOM: qx = !0,
        recordCanvas: hx = !1,
        recordCrossOriginIframes: nx = !1,
        recordAfter: ox = ("DOMContentLoaded" === xx.recordAfter ? xx.recordAfter : "load"),
        userTriggeredOnInput: Tx = !1,
        collectFonts: Cx = !1,
        inlineImages: Hx = !1,
        plugins: Bx,
        keepIframeSrcFn: ex = () => !1,
        ignoreCSSAttributes: Xx = new Set([]),
        errorHandler: yx
      } = xx;
      Mb = yx;
      const Dx = !nx || window.parent === window;
      let Jx = !1;
      if (!Dx) try {
        window.parent.document && (Jx = !1)
      } catch (mx) {
        Jx = !0
      }
      if (Dx && !px) throw new Error("emit function is required");
      if (!Dx && !Jx) return () => {};
      void 0 !== Yx && void 0 === vx.mousemove && (vx.mousemove = Yx), CF.reset();
      const Qx = !0 === sx ? {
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
        } : void 0 !== ax ? ax : {
          password: !0
        },
        Kx = Fp(wx);
      let Wx;
      wb();
      let tx = 0;
      const Ox = xx => {
        for (const px of Bx || []) px.eventProcessor && (xx = px.eventProcessor(xx));
        return cx && !Jx && (xx = cx(xx)), xx
      };
      nF = (xx, Px) => {
        var Ux;
        const bx = xx;
        if (bx.timestamp = EU(), !(null == (Ux = Sb[0]) ? void 0 : Ux.isFrozen()) || bx.type === Hb.FullSnapshot || bx.type === Hb.IncrementalSnapshot && bx.data.source === Bb.Mutation || Sb.forEach((xx => xx.unfreeze())), Dx) null == px || px(Ox(bx), Px);
        else if (Jx) {
          const xx = {
            type: "rrweb",
            event: Ox(bx),
            origin: window.location.origin,
            isCheckout: Px
          };
          window.parent.postMessage(xx, "*")
        }
        if (bx.type === Hb.FullSnapshot) Wx = bx, tx = 0;
        else if (bx.type === Hb.IncrementalSnapshot) {
          if (bx.data.source === Bb.Mutation && bx.data.isAttachIframe) return;
          tx++;
          const xx = Zx && tx >= Zx,
            px = gx && bx.timestamp - Wx.timestamp > gx;
          (xx || px) && oF(!0)
        }
      };
      const Vx = xx => {
          nF({
            type: Hb.IncrementalSnapshot,
            data: {
              source: Bb.Mutation,
              ...xx
            }
          })
        },
        Mx = xx => nF({
          type: Hb.IncrementalSnapshot,
          data: {
            source: Bb.Scroll,
            ...xx
          }
        }),
        Gx = xx => nF({
          type: Hb.IncrementalSnapshot,
          data: {
            source: Bb.CanvasMutation,
            ...xx
          }
        }),
        Sx = new qF({
          mutationCb: Vx,
          adoptedStyleSheetCb: xx => nF({
            type: Hb.IncrementalSnapshot,
            data: {
              source: Bb.AdoptedStyleSheet,
              ...xx
            }
          })
        }),
        ux = new UF({
          mirror: CF,
          mutationCb: Vx,
          stylesheetManager: Sx,
          recordCrossOriginIframes: nx,
          wrappedEmit: nF
        });
      for (const Lx of Bx || []) Lx.getMirror && Lx.getMirror({
        nodeMirror: CF,
        crossOriginIframeMirror: ux.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: ux.crossOriginIframeStyleMirror
      });
      const ix = new hF;
      LF = new YF({
        recordCanvas: hx,
        mutationCb: Gx,
        win: window,
        blockClass: Px,
        blockSelector: Ux,
        mirror: CF,
        sampling: vx.canvas,
        dataURLOptions: dx
      });
      const rx = new bF({
        mutationCb: Vx,
        scrollCb: Mx,
        bypassOptions: {
          blockClass: Px,
          blockSelector: Ux,
          maskTextClass: fx,
          maskTextSelector: zx,
          inlineStylesheet: kx,
          maskInputOptions: Qx,
          dataURLOptions: dx,
          maskTextFn: lx,
          maskInputFn: Nx,
          recordCanvas: hx,
          inlineImages: Hx,
          sampling: vx,
          slimDOMOptions: Kx,
          iframeManager: ux,
          stylesheetManager: Sx,
          canvasManager: LF,
          keepIframeSrcFn: ex,
          processedNodeManager: ix
        },
        mirror: CF
      });
      oF = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!qx) return;
        nF({
          type: Hb.Meta,
          data: {
            href: window.location.href,
            width: bb(),
            height: Ub()
          }
        }, xx), Sx.reset(), rx.init(), Sb.forEach((xx => xx.lock()));
        const px = function(xx, px) {
          const {
            mirror: gx = new Lx,
            blockClass: Zx = "rr-block",
            blockSelector: Px = null,
            maskTextClass: Ux = "rr-mask",
            maskTextSelector: bx = null,
            inlineStylesheet: Fx = !0,
            inlineImages: fx = !1,
            recordCanvas: zx = !1,
            maskAllInputs: kx = !1,
            maskTextFn: sx,
            maskInputFn: ax,
            slimDOM: wx = !1,
            dataURLOptions: Nx,
            preserveWhiteSpace: lx,
            onSerialize: Ix,
            onIframeLoad: cx,
            iframeLoadTimeout: vx,
            onStylesheetLoad: dx,
            stylesheetLoadTimeout: Yx,
            keepIframeSrcFn: qx = () => !1
          } = px;
          return fp(xx, {
            doc: xx,
            mirror: gx,
            blockClass: Zx,
            blockSelector: Px,
            maskTextClass: Ux,
            maskTextSelector: bx,
            skipChild: !1,
            inlineStylesheet: Fx,
            maskInputOptions: !0 === kx ? {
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
            } : !1 === kx ? {
              password: !0
            } : kx,
            maskTextFn: sx,
            maskInputFn: ax,
            slimDOMOptions: Fp(wx),
            dataURLOptions: Nx,
            inlineImages: fx,
            recordCanvas: zx,
            preserveWhiteSpace: lx,
            onSerialize: Ix,
            onIframeLoad: cx,
            iframeLoadTimeout: vx,
            onStylesheetLoad: dx,
            stylesheetLoadTimeout: Yx,
            keepIframeSrcFn: qx,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: CF,
          blockClass: Px,
          blockSelector: Ux,
          maskTextClass: fx,
          maskTextSelector: zx,
          inlineStylesheet: kx,
          maskAllInputs: Qx,
          maskTextFn: lx,
          maskInputFn: Nx,
          slimDOM: Kx,
          dataURLOptions: dx,
          recordCanvas: hx,
          inlineImages: Hx,
          onSerialize: xx => {
            Ib(xx, CF) && ux.addIframe(xx), cb(xx, CF) && Sx.trackLinkElement(xx), db(xx) && rx.addShadowRoot(RU.shadowRoot(xx), document)
          },
          onIframeLoad: (xx, px) => {
            ux.attachIframe(xx, px), rx.observeAttachShadow(xx)
          },
          onStylesheetLoad: (xx, px) => {
            Sx.attachLinkElement(xx, px)
          },
          keepIframeSrcFn: ex
        });
        if (!px) return console.warn("Failed to snapshot the document");
        nF({
          type: Hb.FullSnapshot,
          data: {
            node: px,
            initialOffset: Pb(window)
          }
        }, xx), Sb.forEach((xx => xx.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Sx.adoptStyleSheets(document.adoptedStyleSheets, CF.getId(document))
      };
      try {
        const xx = [],
          px = xx => {
            var px;
            return Gb(pF)({
              mutationCb: Vx,
              mousemoveCb: (xx, px) => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: px,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.MouseInteraction,
                  ...xx
                }
              }),
              scrollCb: Mx,
              viewportResizeCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.ViewportResize,
                  ...xx
                }
              }),
              inputCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.Input,
                  ...xx
                }
              }),
              mediaInteractionCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.MediaInteraction,
                  ...xx
                }
              }),
              styleSheetRuleCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.StyleSheetRule,
                  ...xx
                }
              }),
              styleDeclarationCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.StyleDeclaration,
                  ...xx
                }
              }),
              canvasMutationCb: Gx,
              fontCb: xx => nF({
                type: Hb.IncrementalSnapshot,
                data: {
                  source: Bb.Font,
                  ...xx
                }
              }),
              selectionCb: xx => {
                nF({
                  type: Hb.IncrementalSnapshot,
                  data: {
                    source: Bb.Selection,
                    ...xx
                  }
                })
              },
              customElementCb: xx => {
                nF({
                  type: Hb.IncrementalSnapshot,
                  data: {
                    source: Bb.CustomElement,
                    ...xx
                  }
                })
              },
              blockClass: Px,
              ignoreClass: bx,
              ignoreSelector: Fx,
              maskTextClass: fx,
              maskTextSelector: zx,
              maskInputOptions: Qx,
              inlineStylesheet: kx,
              sampling: vx,
              recordDOM: qx,
              recordCanvas: hx,
              inlineImages: Hx,
              userTriggeredOnInput: Tx,
              collectFonts: Cx,
              doc: xx,
              maskInputFn: Nx,
              maskTextFn: lx,
              keepIframeSrcFn: ex,
              blockSelector: Ux,
              slimDOMOptions: Kx,
              dataURLOptions: dx,
              mirror: CF,
              iframeManager: ux,
              stylesheetManager: Sx,
              shadowDomManager: rx,
              processedNodeManager: ix,
              canvasManager: LF,
              ignoreCSSAttributes: Xx,
              plugins: (null == (px = null == Bx ? void 0 : Bx.filter((xx => xx.observer))) ? void 0 : px.map((xx => ({
                observer: xx.observer,
                options: xx.options,
                callback: px => nF({
                  type: Hb.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: px
                  }
                })
              })))) || []
            }, Ix)
          };
        ux.addLoadListener((gx => {
          try {
            xx.push(px(gx.contentDocument))
          } catch (Zx) {
            console.warn(Zx)
          }
        }));
        const gx = () => {
          oF(), xx.push(px(document)), TF = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? gx() : (xx.push(AU("DOMContentLoaded", (() => {
          nF({
            type: Hb.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === ox && gx()
        }))), xx.push(AU("load", (() => {
          nF({
            type: Hb.Load,
            data: {}
          }), "load" === ox && gx()
        }), window))), () => {
          xx.forEach((xx => {
            try {
              xx()
            } catch (px) {
              String(px).toLowerCase().includes("cross-origin") || console.warn(px)
            }
          })), ix.destroy(), TF = !1, Mb = void 0
        }
      } catch (Ex) {
        console.warn(Ex)
      }
    }

    function BF() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in px.documentElement.style && !0 !== xx.__forceSmoothScrollPolyfill__) return;
      const gx = xx.HTMLElement || xx.Element,
        Zx = {
          scroll: xx.scroll || xx.scrollTo,
          scrollBy: xx.scrollBy,
          elementScroll: gx.prototype.scroll || Fx,
          scrollIntoView: gx.prototype.scrollIntoView
        },
        Px = xx.performance && xx.performance.now ? xx.performance.now.bind(xx.performance) : Date.now;
      const Ux = (bx = xx.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(bx) ? 1 : 0);
      var bx;

      function Fx(xx, px) {
        this.scrollLeft = xx, this.scrollTop = px
      }

      function fx(xx) {
        if (null === xx || "object" !== typeof xx || void 0 === xx.behavior || "auto" === xx.behavior || "instant" === xx.behavior) return !0;
        if ("object" === typeof xx && "smooth" === xx.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + xx.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function zx(xx, px) {
        return "Y" === px ? xx.clientHeight + Ux < xx.scrollHeight : "X" === px ? xx.clientWidth + Ux < xx.scrollWidth : void 0
      }

      function kx(px, gx) {
        const Zx = xx.getComputedStyle(px, null)["overflow" + gx];
        return "auto" === Zx || "scroll" === Zx
      }

      function sx(xx) {
        const px = zx(xx, "Y") && kx(xx, "Y"),
          gx = zx(xx, "X") && kx(xx, "X");
        return px || gx
      }

      function ax(px) {
        let gx, Zx, Ux, bx = (Px() - px.startTime) / 468;
        var Fx;
        bx = bx > 1 ? 1 : bx, Fx = bx, gx = .5 * (1 - Math.cos(Math.PI * Fx)), Zx = px.startX + (px.x - px.startX) * gx, Ux = px.startY + (px.y - px.startY) * gx, px.method.call(px.scrollable, Zx, Ux), Zx === px.x && Ux === px.y || xx.requestAnimationFrame(ax.bind(xx, px))
      }

      function wx(gx, Ux, bx) {
        let fx, zx, kx, sx;
        const wx = Px();
        gx === px.body ? (fx = xx, zx = xx.scrollX || xx.pageXOffset, kx = xx.scrollY || xx.pageYOffset, sx = Zx.scroll) : (fx = gx, zx = gx.scrollLeft, kx = gx.scrollTop, sx = Fx), ax({
          scrollable: fx,
          method: sx,
          startTime: wx,
          startX: zx,
          startY: kx,
          x: Ux,
          y: bx
        })
      }
      xx.scroll = xx.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== fx(arguments[0]) ? wx.call(xx, px.body, void 0 !== arguments[0].left ? ~~arguments[0].left : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : xx.scrollY || xx.pageYOffset) : Zx.scroll.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : xx.scrollY || xx.pageYOffset))
      }, xx.scrollBy = function() {
        void 0 !== arguments[0] && (fx(arguments[0]) ? Zx.scrollBy.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : wx.call(xx, px.body, ~~arguments[0].left + (xx.scrollX || xx.pageXOffset), ~~arguments[0].top + (xx.scrollY || xx.pageYOffset)))
      }, gx.prototype.scroll = gx.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === fx(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Zx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const xx = arguments[0].left,
          px = arguments[0].top;
        wx.call(this, this, "undefined" === typeof xx ? this.scrollLeft : ~~xx, "undefined" === typeof px ? this.scrollTop : ~~px)
      }, gx.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== fx(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Zx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, gx.prototype.scrollIntoView = function() {
        if (!0 === fx(arguments[0])) return void Zx.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const gx = function(xx) {
            for (; xx !== px.body && !1 === sx(xx);) xx = xx.parentNode || xx.host;
            return xx
          }(this),
          Px = gx.getBoundingClientRect(),
          Ux = this.getBoundingClientRect();
        gx !== px.body ? (wx.call(this, gx, gx.scrollLeft + Ux.left - Px.left, gx.scrollTop + Ux.top - Px.top), "fixed" !== xx.getComputedStyle(gx).position && xx.scrollBy({
          left: Px.left,
          top: Px.top,
          behavior: "smooth"
        })) : xx.scrollBy({
          left: Ux.left,
          top: Ux.top,
          behavior: "smooth"
        })
      }
    }
    HF.addCustomEvent = (xx, px) => {
      if (!TF) throw new Error("please add custom event after start recording");
      nF({
        type: Hb.Custom,
        data: {
          tag: xx,
          payload: px
        }
      })
    }, HF.freezePage = () => {
      Sb.forEach((xx => xx.freeze()))
    }, HF.takeFullSnapshot = xx => {
      if (!TF) throw new Error("please take full snapshot after start recording");
      oF(xx)
    }, HF.mirror = CF;
    class eF {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          px = arguments.length > 1 ? arguments[1] : void 0;
        Ux(this, "timeOffset", 0), Ux(this, "speed"), Ux(this, "actions"), Ux(this, "raf", null), Ux(this, "lastTimestamp"), this.actions = xx, this.speed = px.speed
      }
      addAction(xx) {
        const px = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= xx.delay) this.actions.push(xx);
        else {
          const px = this.findActionIndex(xx);
          this.actions.splice(px, 0, xx)
        }
        px && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let px = 0,
          gx = this.actions.length - 1;
        for (; px <= gx;) {
          const Zx = Math.floor((px + gx) / 2);
          if (this.actions[Zx].delay < xx.delay) px = Zx + 1;
          else {
            if (!(this.actions[Zx].delay > xx.delay)) return Zx + 1;
            gx = Zx - 1
          }
        }
        return px
      }
    }

    function XF(xx, px) {
      if (xx.type === Hb.IncrementalSnapshot && xx.data.source === Bb.MouseMove && xx.data.positions && xx.data.positions.length) {
        const gx = xx.data.positions[0].timeOffset,
          Zx = xx.timestamp + gx;
        return xx.delay = Zx - px, Zx - px
      }
      return xx.delay = xx.timestamp - px, xx.delay
    }

    function yF(xx, px) {
      var gx = "function" == typeof Symbol && xx[Symbol.iterator];
      if (!gx) return xx;
      var Zx, Px, Ux = gx.call(xx),
        bx = [];
      try {
        for (;
          (void 0 === px || px-- > 0) && !(Zx = Ux.next()).done;) bx.push(Zx.value)
      } catch (Fx) {
        Px = {
          error: Fx
        }
      } finally {
        try {
          Zx && !Zx.done && (gx = Ux.return) && gx.call(Ux)
        } finally {
          if (Px) throw Px.error
        }
      }
      return bx
    }
    var DF, JF;
    (JF = DF || (DF = {}))[JF.NotStarted = 0] = "NotStarted", JF[JF.Running = 1] = "Running", JF[JF.Stopped = 2] = "Stopped";
    var QF = {
      type: "xstate.init"
    };

    function KF(xx) {
      return void 0 === xx ? [] : [].concat(xx)
    }

    function WF(xx) {
      return {
        type: "xstate.assign",
        assignment: xx
      }
    }

    function tF(xx, px) {
      return "string" == typeof(xx = "string" == typeof xx && px && px[xx] ? px[xx] : xx) ? {
        type: xx
      } : "function" == typeof xx ? {
        type: xx.name,
        exec: xx
      } : xx
    }

    function OF(xx) {
      return function(px) {
        return xx === px
      }
    }

    function VF(xx) {
      return "string" == typeof xx ? {
        type: xx
      } : xx
    }

    function MF(xx, px) {
      return {
        value: xx,
        context: px,
        actions: [],
        changed: !1,
        matches: OF(xx)
      }
    }

    function GF(xx, px, gx) {
      var Zx = px,
        Px = !1;
      return [xx.filter((function(xx) {
        if ("xstate.assign" === xx.type) {
          Px = !0;
          var px = Object.assign({}, Zx);
          return "function" == typeof xx.assignment ? px = xx.assignment(Zx, gx) : Object.keys(xx.assignment).forEach((function(Px) {
            px[Px] = "function" == typeof xx.assignment[Px] ? xx.assignment[Px](Zx, gx) : xx.assignment[Px]
          })), Zx = px, !1
        }
        return !0
      })), Zx, Px]
    }

    function SF(xx, px) {
      void 0 === px && (px = {});
      var gx = yF(GF(KF(xx.states[xx.initial].entry).map((function(xx) {
          return tF(xx, px.actions)
        })), xx.context, QF), 2),
        Zx = gx[0],
        Px = gx[1],
        Ux = {
          config: xx,
          _options: px,
          initialState: {
            value: xx.initial,
            actions: Zx,
            context: Px,
            matches: OF(xx.initial)
          },
          transition: function(px, gx) {
            var Zx, Px, bx = "string" == typeof px ? {
                value: px,
                context: xx.context
              } : px,
              Fx = bx.value,
              fx = bx.context,
              zx = VF(gx),
              kx = xx.states[Fx];
            if (kx.on) {
              var sx = KF(kx.on[zx.type]);
              try {
                for (var ax = function(xx) {
                    var px = "function" == typeof Symbol && Symbol.iterator,
                      gx = px && xx[px],
                      Zx = 0;
                    if (gx) return gx.call(xx);
                    if (xx && "number" == typeof xx.length) return {
                      next: function() {
                        return xx && Zx >= xx.length && (xx = void 0), {
                          value: xx && xx[Zx++],
                          done: !xx
                        }
                      }
                    };
                    throw new TypeError(px ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(sx), wx = ax.next(); !wx.done; wx = ax.next()) {
                  var Nx = wx.value;
                  if (void 0 === Nx) return MF(Fx, fx);
                  var lx = "string" == typeof Nx ? {
                      target: Nx
                    } : Nx,
                    Ix = lx.target,
                    cx = lx.actions,
                    vx = void 0 === cx ? [] : cx,
                    dx = lx.cond,
                    Yx = void 0 === dx ? function() {
                      return !0
                    } : dx,
                    qx = void 0 === Ix,
                    hx = null != Ix ? Ix : Fx,
                    nx = xx.states[hx];
                  if (Yx(fx, zx)) {
                    var ox = yF(GF((qx ? KF(vx) : [].concat(kx.exit, vx, nx.entry).filter((function(xx) {
                        return xx
                      }))).map((function(xx) {
                        return tF(xx, Ux._options.actions)
                      })), fx, zx), 3),
                      Lx = ox[0],
                      Tx = ox[1],
                      Cx = ox[2],
                      Hx = null != Ix ? Ix : Fx;
                    return {
                      value: Hx,
                      context: Tx,
                      actions: Lx,
                      changed: Ix !== Fx || Lx.length > 0 || Cx,
                      matches: OF(Hx)
                    }
                  }
                }
              } catch (JF) {
                Zx = {
                  error: JF
                }
              } finally {
                try {
                  wx && !wx.done && (Px = ax.return) && Px.call(ax)
                } finally {
                  if (Zx) throw Zx.error
                }
              }
            }
            return MF(Fx, fx)
          }
        };
      return Ux
    }
    var uF = function(xx, px) {
      return xx.actions.forEach((function(gx) {
        var Zx = gx.exec;
        return Zx && Zx(xx.context, px)
      }))
    };

    function iF(xx) {
      var px = xx.initialState,
        gx = DF.NotStarted,
        Zx = new Set,
        Px = {
          _machine: xx,
          send: function(Px) {
            gx === DF.Running && (px = xx.transition(px, Px), uF(px, VF(Px)), Zx.forEach((function(xx) {
              return xx(px)
            })))
          },
          subscribe: function(xx) {
            return Zx.add(xx), xx(px), {
              unsubscribe: function() {
                return Zx.delete(xx)
              }
            }
          },
          start: function(Zx) {
            if (Zx) {
              var Ux = "object" == typeof Zx ? Zx : {
                context: xx.config.context,
                value: Zx
              };
              px = {
                value: Ux.value,
                actions: [],
                context: Ux.context,
                matches: OF(Ux.value)
              }
            }
            return gx = DF.Running, uF(px, QF), Px
          },
          stop: function() {
            return gx = DF.Stopped, Zx.clear(), Px
          },
          get state() {
            return px
          },
          get status() {
            return gx
          }
        };
      return Px
    }

    function rF(xx, px) {
      let {
        getCastFn: gx,
        applyEventsSynchronously: Zx,
        emitter: Px
      } = px;
      return iF(SF({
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
          castEvent: WF({
            lastPlayedEvent: (xx, px) => "CAST_EVENT" === px.type ? px.payload.event : xx.lastPlayedEvent
          }),
          recordTimeOffset: WF(((xx, px) => {
            let gx = xx.timeOffset;
            return "payload" in px && "timeOffset" in px.payload && (gx = px.payload.timeOffset), {
              ...xx,
              timeOffset: gx,
              baselineTime: xx.events[0].timestamp + gx
            }
          })),
          play(xx) {
            var px;
            const {
              timer: Ux,
              events: bx,
              baselineTime: Fx,
              lastPlayedEvent: fx
            } = xx;
            Ux.clear();
            for (const gx of bx) XF(gx, Fx);
            const zx = function(xx, px) {
              for (let gx = xx.length - 1; gx >= 0; gx--) {
                const Zx = xx[gx];
                if (Zx.type === Hb.Meta && Zx.timestamp <= px) return xx.slice(gx)
              }
              return xx
            }(bx, Fx);
            let kx = null == fx ? void 0 : fx.timestamp;
            (null == fx ? void 0 : fx.type) === Hb.IncrementalSnapshot && fx.data.source === Bb.MouseMove && (kx = fx.timestamp + (null == (px = fx.data.positions[0]) ? void 0 : px.timeOffset)), Fx < (kx || 0) && Px.emit(Jb.PlayBack);
            const sx = new Array;
            for (const Zx of zx)
              if (!(kx && kx < Fx && (Zx.timestamp <= kx || Zx === fx)))
                if (Zx.timestamp < Fx) sx.push(Zx);
                else {
                  const xx = gx(Zx, !1);
                  Ux.addAction({
                    doAction: () => {
                      xx()
                    },
                    delay: Zx.delay
                  })
                } Zx(sx), Px.emit(Jb.Flush), Ux.start()
          },
          pause(xx) {
            xx.timer.clear()
          },
          resetLastPlayedEvent: WF((xx => ({
            ...xx,
            lastPlayedEvent: null
          }))),
          startLive: WF({
            baselineTime: (xx, px) => (xx.timer.start(), "TO_LIVE" === px.type && px.payload.baselineTime ? px.payload.baselineTime : Date.now())
          }),
          addEvent: WF(((xx, px) => {
            const {
              baselineTime: Zx,
              timer: Px,
              events: Ux
            } = xx;
            if ("ADD_EVENT" === px.type) {
              const {
                event: xx
              } = px.payload;
              XF(xx, Zx);
              let bx = Ux.length - 1;
              if (!Ux[bx] || Ux[bx].timestamp <= xx.timestamp) Ux.push(xx);
              else {
                let px = -1,
                  gx = 0;
                for (; gx <= bx;) {
                  const px = Math.floor((gx + bx) / 2);
                  Ux[px].timestamp <= xx.timestamp ? gx = px + 1 : bx = px - 1
                } - 1 === px && (px = gx), Ux.splice(px, 0, xx)
              }
              const Fx = xx.timestamp < Zx,
                fx = gx(xx, Fx);
              Fx ? fx() : Px.isActive() && Px.addAction({
                doAction: () => {
                  fx()
                },
                delay: xx.delay
              })
            }
            return {
              ...xx,
              events: Ux
            }
          }))
        }
      }))
    }
    const mF = new Map;

    function EF(xx, px) {
      let gx = mF.get(xx);
      return gx || (gx = new Map, mF.set(xx, gx)), gx.has(px) || gx.set(px, []), gx.get(px)
    }

    function jF(xx, px, gx) {
      return async Zx => {
        if (Zx && "object" === typeof Zx && "rr_type" in Zx) {
          if (gx && (gx.isUnchanged = !1), "ImageBitmap" === Zx.rr_type && "args" in Zx) {
            const Px = await jF(xx, px, gx)(Zx.args);
            return await createImageBitmap.apply(null, Px)
          }
          if ("index" in Zx) {
            if (gx || null === px) return Zx;
            const {
              rr_type: xx,
              index: Px
            } = Zx;
            return EF(px, xx)[Px]
          }
          if ("args" in Zx) {
            const {
              rr_type: Px,
              args: Ux
            } = Zx;
            return new(0, window[Px])(...await Promise.all(Ux.map(jF(xx, px, gx))))
          }
          if ("base64" in Zx) return function(xx) {
            var px, gx, Zx, Px, Ux, bx = .75 * xx.length,
              Fx = xx.length,
              fx = 0;
            "=" === xx[xx.length - 1] && (bx--, "=" === xx[xx.length - 2] && bx--);
            var zx = new ArrayBuffer(bx),
              kx = new Uint8Array(zx);
            for (px = 0; px < Fx; px += 4) gx = fF[xx.charCodeAt(px)], Zx = fF[xx.charCodeAt(px + 1)], Px = fF[xx.charCodeAt(px + 2)], Ux = fF[xx.charCodeAt(px + 3)], kx[fx++] = gx << 2 | Zx >> 4, kx[fx++] = (15 & Zx) << 4 | Px >> 2, kx[fx++] = (3 & Px) << 6 | 63 & Ux;
            return zx
          }(Zx.base64);
          if ("src" in Zx) {
            const px = xx.get(Zx.src);
            if (px) return px;
            {
              const px = new Image;
              return px.src = Zx.src, xx.set(Zx.src, px), px
            }
          }
          if ("data" in Zx && "Blob" === Zx.rr_type) {
            const Px = await Promise.all(Zx.data.map(jF(xx, px, gx)));
            return new Blob(Px, {
              type: Zx.type
            })
          }
        } else if (Array.isArray(Zx)) {
          return await Promise.all(Zx.map(jF(xx, px, gx)))
        }
        return Zx
      }
    }
    const RF = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function AF(xx) {
      let {
        mutation: px,
        target: gx,
        type: Zx,
        imageMap: Px,
        errorHandler: Ux
      } = xx;
      try {
        const xx = function(xx, px) {
          try {
            return px === yb.WebGL ? xx.getContext("webgl") || xx.getContext("experimental-webgl") : xx.getContext("webgl2")
          } catch (gx) {
            return null
          }
        }(gx, Zx);
        if (!xx) return;
        if (px.setter) return void(xx[px.property] = px.args[0]);
        const Ux = xx[px.property],
          bx = await Promise.all(px.args.map(jF(Px, xx)));
        ! function(xx, px) {
          if (!(null == px ? void 0 : px.constructor)) return;
          const {
            name: gx
          } = px.constructor;
          if (!RF.includes(gx)) return;
          const Zx = EF(xx, gx);
          Zx.includes(px) || Zx.push(px)
        }(xx, Ux.apply(xx, bx))
      } catch (bx) {
        Ux(px, bx)
      }
    }
    async function xf(xx) {
      let {
        event: px,
        mutation: gx,
        target: Zx,
        imageMap: Px,
        canvasEventMap: Ux,
        errorHandler: bx
      } = xx;
      try {
        const xx = Ux.get(px) || gx,
          Fx = "commands" in xx ? xx.commands : [xx];
        if ([yb.WebGL, yb.WebGL2].includes(gx.type)) {
          for (let xx = 0; xx < Fx.length; xx++) {
            const px = Fx[xx];
            await AF({
              mutation: px,
              type: gx.type,
              target: Zx,
              imageMap: Px,
              errorHandler: bx
            })
          }
          return
        }
        await async function(xx) {
          let {
            event: px,
            mutations: gx,
            target: Zx,
            imageMap: Px,
            errorHandler: Ux
          } = xx;
          const bx = Zx.getContext("2d");
          if (!bx) return void Ux(gx[0], new Error("Canvas context is null"));
          const Fx = gx.map((async xx => Promise.all(xx.args.map(jF(Px, bx)))));
          (await Promise.all(Fx)).forEach(((xx, Zx) => {
            const Fx = gx[Zx];
            try {
              if (Fx.setter) return void(bx[Fx.property] = Fx.args[0]);
              const gx = bx[Fx.property];
              "drawImage" === Fx.property && "string" === typeof Fx.args[0] ? (Px.get(px), gx.apply(bx, Fx.args)) : gx.apply(bx, xx)
            } catch (fx) {
              Ux(Fx, fx)
            }
          }))
        }({
          event: px,
          mutations: Fx,
          target: Zx,
          imageMap: Px,
          errorHandler: bx
        })
      } catch (Fx) {
        bx(gx, Fx)
      }
    }
    class pf {
      constructor(xx) {
        Ux(this, "mediaMap", new Map), Ux(this, "warn"), Ux(this, "service"), Ux(this, "speedService"), Ux(this, "emitter"), Ux(this, "getCurrentTime"), Ux(this, "metadataCallbackMap", new Map), this.warn = xx.warn, this.service = xx.service, this.speedService = xx.speedService, this.emitter = xx.emitter, this.getCurrentTime = xx.getCurrentTime, this.emitter.on(Jb.Start, this.start.bind(this)), this.emitter.on(Jb.SkipStart, this.start.bind(this)), this.emitter.on(Jb.Pause, this.pause.bind(this)), this.emitter.on(Jb.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((px, gx) => {
          this.syncTargetWithState(gx), xx.pause && gx.pause()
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
          time: px,
          target: gx,
          mediaState: Zx
        } = xx;
        if (Zx.isPlaying) {
          const xx = (px - Zx.lastInteractionTimeOffset) / 1e3 * Zx.playbackRate,
            Px = "duration" in gx && gx.duration;
          if (Number.isNaN(Px)) return void this.waitForMetadata(gx);
          let Ux = Zx.currentTimeAtLastInteraction + xx;
          gx.loop && !1 !== Px && (Ux %= Px), gx.currentTime = Ux
        } else gx.pause(), gx.currentTime = Zx.currentTimeAtLastInteraction
      }
      waitForMetadata(xx) {
        if (this.metadataCallbackMap.has(xx)) return;
        if (!("addEventListener" in xx)) return;
        const px = () => {
          this.metadataCallbackMap.delete(xx);
          const px = this.mediaMap.get(xx);
          px && this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: px
          })
        };
        this.metadataCallbackMap.set(xx, px), xx.addEventListener("loadedmetadata", px, {
          once: !0
        })
      }
      getMediaStateFromMutation(xx) {
        let {
          target: px,
          timeOffset: gx,
          mutation: Zx
        } = xx;
        const Px = this.mediaMap.get(px),
          {
            type: Ux,
            playbackRate: bx,
            currentTime: Fx,
            muted: fx,
            volume: zx,
            loop: kx
          } = Zx;
        return {
          isPlaying: Ux === Db.Play || Ux !== Db.Pause && ((null == Px ? void 0 : Px.isPlaying) || null !== px.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Fx ?? (null == Px ? void 0 : Px.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: gx,
          playbackRate: bx ?? (null == Px ? void 0 : Px.playbackRate) ?? 1,
          volume: zx ?? (null == Px ? void 0 : Px.volume) ?? 1,
          muted: fx ?? (null == Px ? void 0 : Px.muted) ?? null === px.getAttribute("muted"),
          loop: kx ?? (null == Px ? void 0 : Px.loop) ?? null === px.getAttribute("loop")
        }
      }
      syncTargetWithState(xx) {
        const px = this.mediaMap.get(xx);
        if (!px) return;
        const {
          muted: gx,
          loop: Zx,
          volume: Px,
          isPlaying: Ux
        } = px, bx = this.service.state.matches("paused"), Fx = px.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: px
          }), xx.volume !== Px && (xx.volume = Px), xx.muted = gx, xx.loop = Zx, xx.playbackRate !== Fx && (xx.playbackRate = Fx), Ux && !bx ? xx.play() : xx.pause()
        } catch (fx) {
          this.warn(`Failed to replay media interactions: ${fx.message||fx}`)
        }
      }
      addMediaElements(xx, px, gx) {
        if (!["AUDIO", "VIDEO"].includes(xx.nodeName)) return;
        const Zx = xx,
          Px = gx.getMeta(Zx);
        if (!Px || !("attributes" in Px)) return;
        const Ux = this.service.state.matches("paused"),
          bx = Px.attributes;
        let Fx = !1;
        Fx = bx.rr_mediaState ? "played" === bx.rr_mediaState : null !== Zx.getAttribute("autoplay"), Fx && Ux && Zx.pause();
        let fx = 1;
        "number" === typeof bx.rr_mediaPlaybackRate && (fx = bx.rr_mediaPlaybackRate);
        let zx = !1;
        zx = "boolean" === typeof bx.rr_mediaMuted ? bx.rr_mediaMuted : null !== Zx.getAttribute("muted");
        let kx = !1;
        kx = "boolean" === typeof bx.rr_mediaLoop ? bx.rr_mediaLoop : null !== Zx.getAttribute("loop");
        let sx = 1;
        "number" === typeof bx.rr_mediaVolume && (sx = bx.rr_mediaVolume);
        let ax = 0;
        "number" === typeof bx.rr_mediaCurrentTime && (ax = bx.rr_mediaCurrentTime), this.mediaMap.set(Zx, {
          isPlaying: Fx,
          currentTimeAtLastInteraction: ax,
          lastInteractionTimeOffset: px,
          playbackRate: fx,
          volume: sx,
          muted: zx,
          loop: kx
        }), this.syncTargetWithState(Zx)
      }
      mediaMutation(xx) {
        let {
          target: px,
          timeOffset: gx,
          mutation: Zx
        } = xx;
        this.mediaMap.set(px, this.getMediaStateFromMutation({
          target: px,
          timeOffset: gx,
          mutation: Zx
        })), this.syncTargetWithState(px)
      }
      isSupportedMediaElement(xx) {
        return ["AUDIO", "VIDEO"].includes(xx.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function gf(xx, px) {
      if ("DIALOG" !== xx.nodeName || xx instanceof pU) return;
      const gx = xx,
        Zx = gx.open,
        Px = Zx && gx.matches("dialog:modal"),
        Ux = gx.getAttribute("rr_open_mode"),
        bx = "string" === typeof(null == px ? void 0 : px.attributes.open) || "string" === typeof gx.getAttribute("open"),
        Fx = "modal" === Ux;
      Zx && !(Px && "non-modal" === Ux || !Px && Fx) || (gx.isConnected ? (Zx && gx.close(), bx && (Fx ? gx.showModal() : gx.show())) : console.warn("dialog is not attached to the dom", gx))
    }

    function Zf(xx, px) {
      if ("DIALOG" !== xx.nodeName || xx instanceof pU) return;
      const gx = xx;
      gx.isConnected ? null === px.attributes.open && (gx.removeAttribute("open"), gx.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", gx)
    }
    const Pf = function(xx) {
        return {
          all: xx = xx || new Map,
          on: function(px, gx) {
            var Zx = xx.get(px);
            Zx ? Zx.push(gx) : xx.set(px, [gx])
          },
          off: function(px, gx) {
            var Zx = xx.get(px);
            Zx && (gx ? Zx.splice(Zx.indexOf(gx) >>> 0, 1) : xx.set(px, []))
          },
          emit: function(px, gx) {
            var Zx = xx.get(px);
            Zx && Zx.slice().map((function(xx) {
              xx(gx)
            })), (Zx = xx.get("*")) && Zx.slice().map((function(xx) {
              xx(px, gx)
            }))
          }
        }
      },
      Uf = "[replayer]",
      bf = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Ff(xx) {
      return xx.type == Hb.IncrementalSnapshot && (xx.data.source == Bb.TouchMove || xx.data.source == Bb.MouseInteraction && xx.data.type == eb.TouchStart)
    }
    class ff {
      constructor(xx, px) {
        var gx = this;
        if (Ux(this, "wrapper"), Ux(this, "iframe"), Ux(this, "UNSAFE_replayCanvas", !1), Ux(this, "service"), Ux(this, "speedService"), Ux(this, "config"), Ux(this, "usingVirtualDom", !1), Ux(this, "virtualDom", new nU), Ux(this, "mouse"), Ux(this, "mouseTail", null), Ux(this, "tailPositions", []), Ux(this, "emitter", Pf()), Ux(this, "nextUserInteractionEvent"), Ux(this, "legacy_missingNodeRetryMap", {}), Ux(this, "cache", Rg()), Ux(this, "imageMap", new Map), Ux(this, "canvasEventMap", new Map), Ux(this, "mirror", Tx()), Ux(this, "styleMirror", new nb), Ux(this, "mediaManager"), Ux(this, "firstFullSnapshot", null), Ux(this, "newDocumentQueue", []), Ux(this, "mousePos", null), Ux(this, "touchActive", null), Ux(this, "lastMouseDownEvent", null), Ux(this, "lastHoveredRootNode"), Ux(this, "lastSelectionData", null), Ux(this, "constructedStyleMutations", []), Ux(this, "adoptedStyleSheets", []), Ux(this, "handleResize", (xx => {
            this.iframe.style.display = "inherit";
            for (const px of [this.mouseTail, this.iframe]) px && (px.setAttribute("width", String(xx.width)), px.setAttribute("height", String(xx.height)))
          })), Ux(this, "applyEventsSynchronously", (xx => {
            for (const px of xx) {
              switch (px.type) {
                case Hb.DomContentLoaded:
                case Hb.Load:
                  continue;
                case Hb.FullSnapshot:
                case Hb.Meta:
                case Hb.Plugin:
                case Hb.IncrementalSnapshot:
              }
              this.getCastFn(px, !0)()
            }
          })), Ux(this, "getCastFn", (function(xx) {
            let px, Zx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (xx.type) {
              case Hb.DomContentLoaded:
              case Hb.Load:
                break;
              case Hb.Custom:
                px = () => {
                  gx.emitter.emit(Jb.CustomEvent, xx)
                };
                break;
              case Hb.Meta:
                px = () => gx.emitter.emit(Jb.Resize, {
                  width: xx.data.width,
                  height: xx.data.height
                });
                break;
              case Hb.FullSnapshot:
                px = () => {
                  var px;
                  if (gx.firstFullSnapshot) {
                    if (gx.firstFullSnapshot === xx) return void(gx.firstFullSnapshot = !0)
                  } else gx.firstFullSnapshot = !0;
                  gx.mediaManager.reset(), gx.styleMirror.reset(), gx.rebuildFullSnapshot(xx, Zx), null == (px = gx.iframe.contentWindow) || px.scrollTo(xx.data.initialOffset)
                };
                break;
              case Hb.IncrementalSnapshot:
                px = () => {
                  if (gx.applyIncremental(xx, Zx), !Zx && (xx === gx.nextUserInteractionEvent && (gx.nextUserInteractionEvent = null, gx.backToNormal()), gx.config.skipInactive && !gx.nextUserInteractionEvent)) {
                    for (const px of gx.service.state.context.events)
                      if (!(px.timestamp <= xx.timestamp) && gx.isUserInteraction(px)) {
                        px.delay - xx.delay > gx.config.inactivePeriodThreshold * gx.speedService.state.context.timer.speed && (gx.nextUserInteractionEvent = px);
                        break
                      } if (gx.nextUserInteractionEvent) {
                      const px = gx.nextUserInteractionEvent.delay - xx.delay,
                        Zx = {
                          speed: Math.min(Math.round(px / 5e3), gx.config.maxSpeed)
                        };
                      gx.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Zx
                      }), gx.emitter.emit(Jb.SkipStart, Zx)
                    }
                  }
                }
            }
            return () => {
              px && px();
              for (const px of gx.config.plugins || []) px.handler && px.handler(xx, Zx, {
                replayer: gx
              });
              gx.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: xx
                }
              });
              const Px = gx.service.state.context.events.length - 1;
              if (!gx.config.liveMode && xx === gx.service.state.context.events[Px]) {
                const px = () => {
                  Px < gx.service.state.context.events.length - 1 || (gx.backToNormal(), gx.service.send("END"), gx.emitter.emit(Jb.Finish))
                };
                let Zx = 50;
                xx.type === Hb.IncrementalSnapshot && xx.data.source === Bb.MouseMove && xx.data.positions.length && (Zx += Math.max(0, -xx.data.positions[0].timeOffset)), setTimeout(px, Zx)
              }
              gx.emitter.emit(Jb.EventCast, xx)
            }
          })), !(null == px ? void 0 : px.liveMode) && xx.length < 2) throw new Error("Replayer need at least 2 events.");
        const Zx = {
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
          mouseTail: bf,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Zx, px), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(Jb.Resize, this.handleResize), this.setupDom();
        for (const Ux of this.config.plugins || []) Ux.getMirror && Ux.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(Jb.Flush, (() => {
          if (this.usingVirtualDom) {
            const gx = {
              mirror: this.mirror,
              applyCanvas: (xx, px, gx) => {
                xf({
                  event: xx,
                  mutation: px,
                  target: gx,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (xx, px) => {
                xx.source === Bb.StyleSheetRule ? this.applyStyleSheetRule(xx, px) : xx.source === Bb.StyleDeclaration && this.applyStyleDeclaration(xx, px)
              },
              afterAppend: (xx, px) => {
                for (const gx of this.config.plugins || []) gx.onBuild && gx.onBuild(xx, {
                  id: px,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              vU(this.iframe.contentDocument, this.virtualDom, gx, this.virtualDom.mirror)
            } catch (xx) {
              this.warn(xx)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const xx in this.legacy_missingNodeRetryMap) try {
                const px = this.legacy_missingNodeRetryMap[xx],
                  Zx = YU(px.node, this.mirror, this.virtualDom.mirror);
                vU(Zx, px.node, gx, this.virtualDom.mirror), px.node = Zx
              } catch (px) {
                this.warn(px)
              }
            this.constructedStyleMutations.forEach((xx => {
              this.applyStyleSheetMutation(xx)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((xx => {
              this.applyAdoptedStyleSheet(xx)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [xx, px] = this.lastMouseDownEvent;
            xx.dispatchEvent(px)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(Jb.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Px = new eF([], {
          speed: this.config.speed
        });
        this.service = rF({
          events: xx.map((xx => px && px.unpackFn ? px.unpackFn(xx) : xx)).sort(((xx, px) => xx.timestamp - px.timestamp)),
          timer: Px,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((xx => {
          this.emitter.emit(Jb.StateChange, {
            player: xx
          })
        })), this.speedService = iF(SF({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Px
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
            setSpeed: (xx, px) => {
              "payload" in px && xx.timer.setSpeed(px.payload.speed)
            },
            recordSpeed: WF({
              normalSpeed: xx => xx.timer.speed
            }),
            restoreSpeed: xx => {
              xx.timer.setSpeed(xx.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((xx => {
          this.emitter.emit(Jb.StateChange, {
            speed: xx
          })
        })), this.mediaManager = new pf({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const bx = this.service.state.context.events.find((xx => xx.type === Hb.Meta)),
          Fx = this.service.state.context.events.find((xx => xx.type === Hb.FullSnapshot));
        if (bx) {
          const {
            width: xx,
            height: px
          } = bx.data;
          setTimeout((() => {
            this.emitter.emit(Jb.Resize, {
              width: xx,
              height: px
            })
          }), 0)
        }
        Fx && setTimeout((() => {
          var xx;
          this.firstFullSnapshot || (this.firstFullSnapshot = Fx, this.rebuildFullSnapshot(Fx), null == (xx = this.iframe.contentWindow) || xx.scrollTo(Fx.data.initialOffset))
        }), 1), this.service.state.context.events.find(Ff) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(xx, px) {
        return this.emitter.on(xx, px), this
      }
      off(xx, px) {
        return this.emitter.off(xx, px), this
      }
      setConfig(xx) {
        Object.keys(xx).forEach((px => {
          xx[px], this.config[px] = xx[px]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof xx.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: xx.speed
          }
        }), "undefined" !== typeof xx.mouseTail && (!1 === xx.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const xx = this.service.state.context.events[0],
          px = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: xx.timestamp,
          endTime: px.timestamp,
          totalTime: px.timestamp - xx.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: xx,
          events: px
        } = this.service.state.context;
        return xx - px[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var px, gx;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: xx
          }
        }), null == (gx = null == (px = this.iframe.contentDocument) ? void 0 : px.getElementsByTagName("html")[0]) || gx.classList.remove("rrweb-paused"), this.emitter.emit(Jb.Start)
      }
      pause(xx) {
        var px, gx;
        void 0 === xx && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof xx && (this.play(xx), this.service.send({
          type: "PAUSE"
        })), null == (gx = null == (px = this.iframe.contentDocument) ? void 0 : px.getElementsByTagName("html")[0]) || gx.classList.add("rrweb-paused"), this.emitter.emit(Jb.Pause)
      }
      resume() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(Jb.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(Jb.Destroy)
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
        const px = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
        Ff(px) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: px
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
        this.cache = Rg()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(xx) {
          var px;
          if (!xx.root.isConnected) throw new Error(Ag);
          const gx = xx.root.ownerDocument.createElement("iframe");
          for (const [Px, Ux] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== Px && gx.setAttribute(Px, Ux);
          gx.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(gx);
          const Zx = gx.contentDocument;
          if (!Zx || !gx.contentWindow) throw null == (px = gx.parentNode) || px.removeChild(gx), new Error(Ag);
          return xZ.add(Zx), gx
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (BF(this.iframe.contentWindow, this.iframe.contentDocument), wb(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const gx = [],
          Zx = new Set,
          Px = (px, Px) => {
            if ("DIALOG" === px.nodeName && Zx.add(px), this.collectIframeAndAttachDocument(gx, px), this.mediaManager.isSupportedMediaElement(px)) {
              const {
                events: gx
              } = this.service.state.context;
              this.mediaManager.addMediaElements(px, xx.timestamp - gx[0].timestamp, this.mirror)
            }
            for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(px, {
              id: Px,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), UZ(xx.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Px,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Px(this.iframe.contentDocument, xx.data.node.id);
        for (const {
            mutationInQueue: Fx,
            builtNode: fx
          }
          of gx) this.attachDocumentToIframe(Fx, fx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Fx));
        const {
          documentElement: Ux,
          head: bx
        } = this.iframe.contentDocument;
        this.insertStyleRules(Ux, bx), Zx.forEach((xx => gf(xx))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(Jb.FullsnapshotRebuilded, xx), px || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(xx, px) {
        var gx;
        const Zx = (Px = this.config.blockClass, [`.${Px} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Px;
        if (this.config.pauseAnimation && Zx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Zx.length)
          if (this.usingVirtualDom) {
            const gx = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(gx, WU(gx, this.virtualDom.unserializedId)), xx.insertBefore(gx, px), gx.rules.push({
              source: Bb.StyleSheetRule,
              adds: Zx.map(((xx, px) => ({
                rule: xx,
                index: px
              })))
            })
          } else {
            const Px = document.createElement("style");
            xx.insertBefore(Px, px);
            for (let xx = 0; xx < Zx.length; xx++) null == (gx = Px.sheet) || gx.insertRule(Zx[xx], xx)
          }
      }
      attachDocumentToIframe(xx, px) {
        const gx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Zx = [],
          Px = new Set,
          Ux = (xx, Ux) => {
            "DIALOG" === xx.nodeName && Px.add(xx), this.collectIframeAndAttachDocument(Zx, xx);
            const bx = gx.getMeta(xx);
            if ((null == bx ? void 0 : bx.type) === Qb.Element && "HTML" === (null == bx ? void 0 : bx.tagName.toUpperCase())) {
              const {
                documentElement: xx,
                head: gx
              } = px.contentDocument;
              this.insertStyleRules(xx, gx)
            }
            if (!this.usingVirtualDom)
              for (const px of this.config.plugins || []) px.onBuild && px.onBuild(xx, {
                id: Ux,
                replayer: this
              })
          };
        PZ(xx.node, {
          doc: px.contentDocument,
          mirror: gx,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Ux,
          cache: this.cache
        }), Ux(px.contentDocument, xx.node.id);
        for (const {
            mutationInQueue: bx,
            builtNode: Fx
          }
          of Zx) this.attachDocumentToIframe(bx, Fx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== bx));
        Px.forEach((xx => gf(xx)))
      }
      collectIframeAndAttachDocument(xx, px) {
        if (Ib(px, this.mirror)) {
          const gx = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(px)));
          gx && xx.push({
            mutationInQueue: gx,
            builtNode: px
          })
        }
      }
      waitForStylesheetLoad() {
        var xx;
        const px = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
        if (px) {
          const xx = new Set;
          let gx, Zx = this.service.state;
          const Px = () => {
            Zx = this.service.state
          };
          this.emitter.on(Jb.Start, Px), this.emitter.on(Jb.Pause, Px);
          const Ux = () => {
            this.emitter.off(Jb.Start, Px), this.emitter.off(Jb.Pause, Px)
          };
          px.querySelectorAll('link[rel="stylesheet"]').forEach((px => {
            px.sheet || (xx.add(px), px.addEventListener("load", (() => {
              xx.delete(px), 0 === xx.size && -1 !== gx && (Zx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(Jb.LoadStylesheetEnd), gx && clearTimeout(gx), Ux())
            })))
          })), xx.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(Jb.LoadStylesheetStart), gx = setTimeout((() => {
            Zx.matches("playing") && this.play(this.getCurrentTime()), gx = -1, Ux()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const xx = [];
        for (const px of this.service.state.context.events)
          if (px.type === Hb.IncrementalSnapshot && px.data.source === Bb.CanvasMutation) {
            xx.push(this.deserializeAndPreloadCanvasEvents(px.data, px));
            ("commands" in px.data ? px.data.commands : [px.data]).forEach((xx => {
              this.preloadImages(xx, px)
            }))
          } return Promise.all(xx)
      }
      preloadImages(xx, px) {
        if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(px)) {
          const xx = document.createElement("canvas"),
            px = xx.getContext("2d"),
            gx = null == px ? void 0 : px.createImageData(xx.width, xx.height);
          null == px || px.putImageData(gx, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(xx, px) {
        if (!this.canvasEventMap.has(px)) {
          const gx = {
            isUnchanged: !0
          };
          if ("commands" in xx) {
            const Zx = await Promise.all(xx.commands.map((async xx => {
              const px = await Promise.all(xx.args.map(jF(this.imageMap, null, gx)));
              return {
                ...xx,
                args: px
              }
            })));
            !1 === gx.isUnchanged && this.canvasEventMap.set(px, {
              ...xx,
              commands: Zx
            })
          } else {
            const Zx = await Promise.all(xx.args.map(jF(this.imageMap, null, gx)));
            !1 === gx.isUnchanged && this.canvasEventMap.set(px, {
              ...xx,
              args: Zx
            })
          }
        }
      }
      applyIncremental(xx, px) {
        var gx, Zx, Px;
        const {
          data: Ux
        } = xx;
        switch (Ux.source) {
          case Bb.Mutation:
            try {
              this.applyMutation(Ux, px)
            } catch (bx) {
              this.warn(`Exception in mutation ${bx.message||bx}`, Ux)
            }
            break;
          case Bb.Drag:
          case Bb.TouchMove:
          case Bb.MouseMove:
            if (px) {
              const xx = Ux.positions[Ux.positions.length - 1];
              this.mousePos = {
                x: xx.x,
                y: xx.y,
                id: xx.id,
                debugData: Ux
              }
            } else Ux.positions.forEach((gx => {
              const Zx = {
                doAction: () => {
                  this.moveAndHover(gx.x, gx.y, gx.id, px, Ux)
                },
                delay: gx.timeOffset + xx.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Zx)
            })), this.timer.addAction({
              doAction() {},
              delay: xx.delay - (null == (gx = Ux.positions[0]) ? void 0 : gx.timeOffset)
            });
            break;
          case Bb.MouseInteraction: {
            if (-1 === Ux.id) break;
            const xx = new Event(Hx(eb[Ux.type])),
              gx = this.mirror.VUx(Ux.id);
            if (!gx) return this.debugNodeNotFound(Ux, Ux.id);
            this.emitter.emit(Jb.MouseInteraction, {
              type: Ux.type,
              target: gx
            });
            const {
              triggerFocus: Zx
            } = this.config;
            switch (Ux.type) {
              case eb.Blur:
                "blur" in gx && gx.blur();
                break;
              case eb.Focus:
                Zx && gx.focus && gx.focus({
                  preventScroll: !0
                });
                break;
              case eb.Click:
              case eb.TouchStart:
              case eb.TouchEnd:
              case eb.MouseDown:
              case eb.MouseUp:
                px ? (Ux.type === eb.TouchStart ? this.touchActive = !0 : Ux.type === eb.TouchEnd && (this.touchActive = !1), Ux.type === eb.MouseDown ? this.lastMouseDownEvent = [gx, xx] : Ux.type === eb.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Ux.x || 0,
                  y: Ux.y || 0,
                  id: Ux.id,
                  debugData: Ux
                }) : (Ux.type === eb.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Ux.x || 0, Ux.y || 0, Ux.id, px, Ux), Ux.type === eb.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Ux.type === eb.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Ux.type === eb.TouchEnd ? this.mouse.classList.remove("touch-active") : gx.dispatchEvent(xx));
                break;
              case eb.TouchCancel:
                px ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                gx.dispatchEvent(xx)
            }
            break
          }
          case Bb.Scroll:
            if (-1 === Ux.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.VUx(Ux.id);
              if (!xx) return this.debugNodeNotFound(Ux, Ux.id);
              xx.scrollData = Ux;
              break
            }
            this.applyScroll(Ux, px);
            break;
          case Bb.ViewportResize:
            this.emitter.emit(Jb.Resize, {
              width: Ux.width,
              height: Ux.height
            });
            break;
          case Bb.Input:
            if (-1 === Ux.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.VUx(Ux.id);
              if (!xx) return this.debugNodeNotFound(Ux, Ux.id);
              xx.inputData = Ux;
              break
            }
            this.applyInput(Ux);
            break;
          case Bb.MediaInteraction: {
            const px = this.usingVirtualDom ? this.virtualDom.mirror.VUx(Ux.id) : this.mirror.VUx(Ux.id);
            if (!px) return this.debugNodeNotFound(Ux, Ux.id);
            const gx = px,
              {
                events: Zx
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: gx,
              timeOffset: xx.timestamp - Zx[0].timestamp,
              mutation: Ux
            });
            break
          }
          case Bb.StyleSheetRule:
          case Bb.StyleDeclaration:
            this.usingVirtualDom ? Ux.styleId ? this.constructedStyleMutations.push(Ux) : Ux.id && (null == (Zx = this.virtualDom.mirror.VUx(Ux.id)) || Zx.rules.push(Ux)) : this.applyStyleSheetMutation(Ux);
            break;
          case Bb.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const px = this.virtualDom.mirror.VUx(Ux.id);
              if (!px) return this.debugNodeNotFound(Ux, Ux.id);
              px.canvasMutations.push({
                event: xx,
                mutation: Ux
              })
            } else {
              const px = this.mirror.VUx(Ux.id);
              if (!px) return this.debugNodeNotFound(Ux, Ux.id);
              xf({
                event: xx,
                mutation: Ux,
                target: px,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Bb.Font:
            try {
              const xx = new FontFace(Ux.family, Ux.buffer ? new Uint8Array(JSON.parse(Ux.fontSource)) : Ux.fontSource, Ux.descriptors);
              null == (Px = this.iframe.contentDocument) || Px.fonts.add(xx)
            } catch (bx) {
              this.warn(bx)
            }
            break;
          case Bb.Selection:
            if (px) {
              this.lastSelectionData = Ux;
              break
            }
            this.applySelection(Ux);
            break;
          case Bb.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Ux) : this.applyAdoptedStyleSheet(Ux)
        }
      }
      applyMutation(xx, px) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && px && (this.usingVirtualDom = !0, QU(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const fx in this.legacy_missingNodeRetryMap) try {
            const xx = this.legacy_missingNodeRetryMap[fx],
              px = JU(xx.node, this.virtualDom, this.mirror);
            px && (xx.node = px)
          } catch (Fx) {
            this.warn(Fx)
          }
        const gx = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        xx.removes = xx.removes.filter((px => !!gx.VUx(px.id) || (this.warnNodeNotFound(xx, px.id), !1))), xx.removes.forEach((px => {
          var Zx;
          const Px = gx.VUx(px.id);
          if (!Px) return;
          let Ux = gx.VUx(px.parentId);
          if (!Ux) return this.warnNodeNotFound(xx, px.parentId);
          if (px.isShadow && db(Ux) && (Ux = Ux.shadowRoot), gx.removeNodeFromMap(Px), Ux) try {
            Ux.removeChild(Px), this.usingVirtualDom && "#text" === Px.nodeName && "STYLE" === Ux.nodeName && (null == (Zx = Ux.rules) ? void 0 : Zx.length) > 0 && (Ux.rules = [])
          } catch (Fx) {
            if (!(Fx instanceof DOMException)) throw Fx;
            this.warn("parent could not remove child in mutation", Ux, Px, xx)
          }
        }));
        const Zx = {
            ...this.legacy_missingNodeRetryMap
          },
          Px = [],
          Ux = xx => {
            var px, Ux;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let bx = gx.VUx(xx.parentId);
            if (!bx) return xx.node.type === Qb.Document ? this.newDocumentQueue.push(xx) : Px.push(xx);
            xx.node.isShadow && (db(bx) || bx.attachShadow({
              mode: "open"
            }), bx = bx.shadowRoot);
            let Fx = null,
              fx = null;
            if (xx.previousId && (Fx = gx.VUx(xx.previousId)), xx.nextId && (fx = gx.VUx(xx.nextId)), (xx => {
                let px = null;
                return xx.nextId && (px = gx.VUx(xx.nextId)), null !== xx.nextId && void 0 !== xx.nextId && -1 !== xx.nextId && !px
              })(xx)) return Px.push(xx);
            if (xx.node.rootId && !gx.VUx(xx.node.rootId)) return;
            const zx = xx.node.rootId ? gx.VUx(xx.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (Ib(bx, gx)) return void this.attachDocumentToIframe(xx, bx);
            const kx = (xx, px) => {
                if (!this.usingVirtualDom) {
                  gf(xx);
                  for (const gx of this.config.plugins || []) gx.onBuild && gx.onBuild(xx, {
                    id: px,
                    replayer: this
                  })
                }
              },
              sx = PZ(xx.node, {
                doc: zx,
                mirror: gx,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: kx
              });
            if (-1 === xx.previousId || -1 === xx.nextId) return void(Zx[xx.node.id] = {
              node: sx,
              mutation: xx
            });
            const ax = gx.getMeta(bx);
            if (ax && ax.type === Qb.Element && xx.node.type === Qb.Text) {
              const xx = Array.isArray(bx.childNodes) ? bx.childNodes : Array.from(bx.childNodes);
              if ("textarea" === ax.tagName)
                for (const px of xx) px.nodeType === bx.TEXT_NODE && bx.removeChild(px);
              else if ("style" === ax.tagName && 1 === xx.length)
                for (const px of xx) px.nodeType !== bx.TEXT_NODE || gx.hasNode(px) || (sx.textContent = px.textContent, bx.removeChild(px))
            } else if ((null == ax ? void 0 : ax.type) === Qb.Document) {
              const gx = bx;
              xx.node.type === Qb.DocumentType && (null == (px = gx.childNodes[0]) ? void 0 : px.nodeType) === Node.DOCUMENT_TYPE_NODE && gx.removeChild(gx.childNodes[0]), "HTML" === sx.nodeName && gx.documentElement && gx.removeChild(gx.documentElement)
            }
            if (Fx && Fx.nextSibling && Fx.nextSibling.parentNode ? bx.insertBefore(sx, Fx.nextSibling) : fx && fx.parentNode ? bx.contains(fx) ? bx.insertBefore(sx, fx) : bx.insertBefore(sx, null) : bx.appendChild(sx), kx(sx, xx.node.id), this.usingVirtualDom && "#text" === sx.nodeName && "STYLE" === bx.nodeName && (null == (Ux = bx.rules) ? void 0 : Ux.length) > 0 && (bx.rules = []), Ib(sx, this.mirror)) {
              const xx = this.mirror.getId(sx),
                px = this.newDocumentQueue.find((px => px.parentId === xx));
              px && (this.attachDocumentToIframe(px, sx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== px)))
            }(xx.previousId || xx.nextId) && this.legacy_resolveMissingNode(Zx, bx, sx, xx)
          };
        xx.adds.forEach((xx => {
          Ux(xx)
        }));
        const bx = Date.now();
        for (; Px.length;) {
          const xx = Nb(Px);
          if (Px.length = 0, Date.now() - bx > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", xx);
            break
          }
          for (const px of xx) {
            gx.VUx(px.value.parentId) ? lb(px, (xx => {
              Ux(xx)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", px)
          }
        }
        Object.keys(Zx).length && Object.assign(this.legacy_missingNodeRetryMap, Zx), hb(xx.texts).forEach((px => {
          var Zx;
          const Px = gx.VUx(px.id);
          if (!Px) {
            if (xx.removes.find((xx => xx.id === px.id))) return;
            return this.warnNodeNotFound(xx, px.id)
          }
          const Ux = Px.parentElement;
          if (px.value && Ux && "STYLE" === Ux.tagName ? Px.textContent = jg(px.value, this.cache) : Px.textContent = px.value, this.usingVirtualDom) {
            const xx = Px.parentNode;
            (null == (Zx = null == xx ? void 0 : xx.rules) ? void 0 : Zx.length) > 0 && (xx.rules = [])
          }
        })), xx.attributes.forEach((px => {
          var Zx;
          const Px = gx.VUx(px.id);
          if (!Px) {
            if (xx.removes.find((xx => xx.id === px.id))) return;
            return this.warnNodeNotFound(xx, px.id)
          }
          for (const xx in px.attributes)
            if ("string" === typeof xx) {
              const bx = px.attributes[xx];
              if (null === bx) Px.removeAttribute(xx), "open" === xx && Zf(Px, px);
              else if ("string" === typeof bx) try {
                if ("_cssText" === xx && ("LINK" === Px.nodeName || "STYLE" === Px.nodeName)) try {
                  const xx = gx.getMeta(Px),
                    Zx = PZ({
                      ...xx,
                      attributes: {
                        ...xx.attributes,
                        ...px.attributes
                      }
                    }, {
                      doc: Px.ownerDocument,
                      mirror: gx,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(xx.attributes, px.attributes);
                  const Ux = Px.nextSibling,
                    bx = Px.parentNode;
                  if (Zx && bx) {
                    bx.removeChild(Px), bx.insertBefore(Zx, Ux), gx.replace(px.id, Zx);
                    break
                  }
                } catch (Ux) {}
                if ("value" === xx && "TEXTAREA" === Px.nodeName) {
                  const xx = Px;
                  xx.childNodes.forEach((px => xx.removeChild(px)));
                  const px = null == (Zx = Px.ownerDocument) ? void 0 : Zx.createTextNode(bx);
                  px && xx.appendChild(px)
                } else Px.setAttribute(xx, bx);
                "rr_open_mode" === xx && "DIALOG" === Px.nodeName && gf(Px, px)
              } catch (Fx) {
                this.warn("An error occurred may due to the checkout feature.", Fx)
              } else if ("style" === xx) {
                const xx = bx,
                  px = Px;
                for (const gx in xx)
                  if (!1 === xx[gx]) px.style.removeProperty(gx);
                  else if (xx[gx] instanceof Array) {
                  const Zx = xx[gx];
                  px.style.setProperty(gx, Zx[0], Zx[1])
                } else {
                  const Zx = xx[gx];
                  px.style.setProperty(gx, Zx)
                }
              }
            }
        }))
      }
      applyScroll(xx, px) {
        var gx, Zx;
        const Px = this.mirror.VUx(xx.id);
        if (!Px) return this.debugNodeNotFound(xx, xx.id);
        const Ux = this.mirror.getMeta(Px);
        if (Px === this.iframe.contentDocument) null == (gx = this.iframe.contentWindow) || gx.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: px ? "auto" : "smooth"
        });
        else if ((null == Ux ? void 0 : Ux.type) === Qb.Document) null == (Zx = Px.defaultView) || Zx.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: px ? "auto" : "smooth"
        });
        else try {
          Px.scrollTo({
            top: xx.y,
            left: xx.x,
            behavior: px ? "auto" : "smooth"
          })
        } catch (bx) {}
      }
      applyInput(xx) {
        const px = this.mirror.VUx(xx.id);
        if (!px) return this.debugNodeNotFound(xx, xx.id);
        try {
          px.checked = xx.isChecked, px.value = xx.text
        } catch (gx) {}
      }
      applySelection(xx) {
        try {
          const px = new Set,
            gx = xx.hI.map((xx => {
              let {
                start: gx,
                startOffset: Zx,
                end: Px,
                endOffset: Ux
              } = xx;
              const bx = this.mirror.VUx(gx),
                Fx = this.mirror.VUx(Px);
              if (!bx || !Fx) return;
              const fx = new Range;
              fx.setStart(bx, Zx), fx.setEnd(Fx, Ux);
              const zx = bx.ownerDocument,
                kx = null == zx ? void 0 : zx.getSelection();
              return kx && px.add(kx), {
                range: fx,
                selection: kx
              }
            }));
          px.forEach((xx => xx.removeAllRanges())), gx.forEach((xx => {
            var px;
            return xx && (null == (px = xx.selection) ? void 0 : px.addRange(xx.range))
          }))
        } catch (px) {}
      }
      applyStyleSheetMutation(xx) {
        var px;
        let gx = null;
        xx.styleId ? gx = this.styleMirror.getStyle(xx.styleId) : xx.id && (gx = (null == (px = this.mirror.VUx(xx.id)) ? void 0 : px.sheet) || null), gx && (xx.source === Bb.StyleSheetRule ? this.applyStyleSheetRule(xx, gx) : xx.source === Bb.StyleDeclaration && this.applyStyleDeclaration(xx, gx))
      }
      applyStyleSheetRule(xx, px) {
        var gx, Zx, Px, Ux;
        if (null == (gx = xx.adds) || gx.forEach((xx => {
            let {
              rule: gx,
              index: Zx
            } = xx;
            try {
              if (Array.isArray(Zx)) {
                const {
                  positions: xx,
                  index: Px
                } = qb(Zx), Ux = Yb(px.cssRules, xx);
                null == Ux || Ux.insertRule(gx, Px)
              } else {
                const xx = void 0 === Zx ? void 0 : Math.min(Zx, px.cssRules.length);
                null == px || px.insertRule(gx, xx)
              }
            } catch (Px) {}
          })), null == (Zx = xx.removes) || Zx.forEach((xx => {
            let {
              index: gx
            } = xx;
            try {
              if (Array.isArray(gx)) {
                const {
                  positions: xx,
                  index: Zx
                } = qb(gx), Px = Yb(px.cssRules, xx);
                null == Px || Px.deleteRule(Zx || 0)
              } else null == px || px.deleteRule(gx)
            } catch (Zx) {}
          })), "string" === typeof xx.replace) try {
          null == (Px = px.replace) || Px.call(px, xx.replace)
        } catch (bx) {}
        if ("string" === typeof xx.replaceSync) try {
          null == (Ux = px.replaceSync) || Ux.call(px, xx.replaceSync)
        } catch (bx) {}
      }
      applyStyleDeclaration(xx, px) {
        if (xx.set) {
          const gx = Yb(px.rules, xx.index);
          (null == gx ? void 0 : gx.style) && gx.style.setProperty(xx.set.property, xx.set.value, xx.set.priority)
        }
        if (xx.remove) {
          const gx = Yb(px.rules, xx.index);
          (null == gx ? void 0 : gx.style) && gx.style.removeProperty(xx.remove.property)
        }
      }
      applyAdoptedStyleSheet(xx) {
        var px;
        const gx = this.mirror.VUx(xx.id);
        if (!gx) return;
        null == (px = xx.styles) || px.forEach((xx => {
          var px;
          let Zx = null,
            Px = null;
          if (db(gx) ? Px = (null == (px = gx.ownerDocument) ? void 0 : px.defaultView) || null : "#document" === gx.nodeName && (Px = gx.defaultView), Px) try {
            Zx = new Px.CSSStyleSheet, this.styleMirror.add(Zx, xx.styleId), this.applyStyleSheetRule({
              source: Bb.StyleSheetRule,
              adds: xx.rules
            }, Zx)
          } catch (Ux) {}
        }));
        let Zx = 0;
        const Px = (xx, px) => {
          const gx = px.map((xx => this.styleMirror.getStyle(xx))).filter((xx => null !== xx));
          db(xx) ? xx.shadowRoot.adoptedStyleSheets = gx : "#document" === xx.nodeName && (xx.adoptedStyleSheets = gx), gx.length !== px.length && Zx < 10 && (setTimeout((() => Px(xx, px)), 0 + 100 * Zx), Zx++)
        };
        Px(gx, xx.styleIds)
      }
      legacy_resolveMissingNode(xx, px, gx, Zx) {
        const {
          previousId: Px,
          nextId: Ux
        } = Zx, bx = Px && xx[Px], Fx = Ux && xx[Ux];
        if (bx) {
          const {
            node: Zx,
            mutation: Px
          } = bx;
          px.insertBefore(Zx, gx), delete xx[Px.node.id], delete this.legacy_missingNodeRetryMap[Px.node.id], (Px.previousId || Px.nextId) && this.legacy_resolveMissingNode(xx, px, Zx, Px)
        }
        if (Fx) {
          const {
            node: Zx,
            mutation: Px
          } = Fx;
          px.insertBefore(Zx, gx.nextSibling), delete xx[Px.node.id], delete this.legacy_missingNodeRetryMap[Px.node.id], (Px.previousId || Px.nextId) && this.legacy_resolveMissingNode(xx, px, Zx, Px)
        }
      }
      moveAndHover(xx, px, gx, Zx, Px) {
        const Ux = this.mirror.VUx(gx);
        if (!Ux) return this.debugNodeNotFound(Px, gx);
        const bx = vb(Ux, this.iframe),
          Fx = xx * bx.absoluteScale + bx.x,
          fx = px * bx.absoluteScale + bx.y;
        this.mouse.style.left = `${Fx}px`, this.mouse.style.top = `${fx}px`, Zx || this.drawMouseTail({
          x: Fx,
          y: fx
        }), this.hoverElements(Ux)
      }
      drawMouseTail(xx) {
        if (!this.mouseTail) return;
        const {
          lineCap: px,
          lineWidth: gx,
          strokeStyle: Zx,
          duration: Px
        } = !0 === this.config.mouseTail ? bf : Object.assign({}, bf, this.config.mouseTail), Ux = () => {
          if (!this.mouseTail) return;
          const xx = this.mouseTail.getContext("2d");
          xx && this.tailPositions.length && (xx.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), xx.beginPath(), xx.lineWidth = gx, xx.lineCap = px, xx.strokeStyle = Zx, xx.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((px => xx.lineTo(px.x, px.y))), xx.stroke())
        };
        this.tailPositions.push(xx), Ux(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((px => px !== xx)), Ux()
        }), Px / this.speedService.state.context.timer.speed)
      }
      hoverElements(xx) {
        var px;
        null == (px = this.lastHoveredRootNode || this.iframe.contentDocument) || px.querySelectorAll(".\\:hover").forEach((xx => {
          xx.classList.remove(":hover")
        })), this.lastHoveredRootNode = xx.getRootNode();
        let gx = xx;
        for (; gx;) gx.classList && gx.classList.add(":hover"), gx = gx.parentElement
      }
      isUserInteraction(xx) {
        return xx.type === Hb.IncrementalSnapshot && (xx.data.source > Bb.Mutation && xx.data.source <= Bb.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(Jb.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(xx, px) {
        this.warn(`Node with id '${px}' not found. `, xx)
      }
      warnCanvasMutationFailed(xx, px) {
        this.warn("Has error on canvas update", px, "canvas mutation:", xx)
      }
      debugNodeNotFound(xx, px) {
        this.debug(`Node with id '${px}' not found. `, xx)
      }
      warn() {
        if (this.config.showWarning) {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.config.logger.warn(Uf, ...px)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.config.logger.log(Uf, ...px)
        }
      }
    }
    const {
      addCustomEvent: zf
    } = HF, {
      freezePage: kf
    } = HF, {
      takeFullSnapshot: sf
    } = HF
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);