/*! For license information please see 2goem.308.21fed703.chunk.js.LICENSE.txt */
export const id = 308;
export const ids = [308];
export const modules = {
  43245: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => dc,
      f: () => Gc,
      h: () => Jt
    });
    var rx, Kx = Object.defineProperty,
      hx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? Kx(xx, Hx, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ox
      }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox),
      cx = Object.defineProperty,
      Jx = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? cx(xx, Hx, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ox
      }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox),
      tx = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(tx || {});
    const Sx = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Dx = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      ox = {},
      ix = {};

    function Xx(xx) {
      if (ox[xx]) return ox[xx];
      const Hx = globalThis[xx],
        Ox = Hx.prototype,
        rx = xx in Sx ? Sx[xx] : void 0,
        Kx = Boolean(rx && rx.every((xx => {
          var Hx, rx;
          return Boolean(null == (rx = null == (Hx = Object.getOwnPropertyDescriptor(Ox, xx)) ? void 0 : Hx.get) ? void 0 : rx.toString().includes("[native code]"))
        }))),
        hx = xx in Dx ? Dx[xx] : void 0,
        cx = Boolean(hx && hx.every((xx => {
          var Hx;
          return "function" === typeof Ox[xx] && (null == (Hx = Ox[xx]) ? void 0 : Hx.toString().includes("[native code]"))
        })));
      if (Kx && cx && !globalThis.Zone) return ox[xx] = Hx.prototype, Hx.prototype;
      try {
        const rx = document.createElement("iframe");
        rx.style.display = "none", document.body.appendChild(rx);
        const Kx = rx.contentWindow;
        if (!Kx) return Hx.prototype;
        const hx = Kx[xx].prototype;
        if (!hx) return rx.remove(), Ox;
        const cx = navigator.userAgent;
        return cx.includes("Safari") && !cx.includes("Chrome") ? (rx.classList.add("rr-block"), rx.setAttribute("__rrwebUntaintedMutationObserver", ""), ix[xx] = () => rx.remove()) : rx.remove(), ox[xx] = hx
      } catch {
        return Ox
      }
    }
    const Ix = {};

    function jx(xx, Hx, Ox) {
      var rx, Kx;
      const hx = null == (rx = Ix[xx]) ? void 0 : rx[Ox];
      if (hx) return hx.call(Hx);
      const cx = Xx(xx),
        Jx = null == (Kx = Object.getOwnPropertyDescriptor(cx, Ox)) ? void 0 : Kx.get;
      return Jx ? ((Ix[xx] || (Ix[xx] = {}))[Ox] = Jx, Jx.call(Hx)) : Hx[Ox]
    }
    const Nx = {};

    function Ax(xx, Hx, Ox) {
      const rx = `${xx}.${String(Ox)}`;
      if (Nx[rx]) return Nx[rx].bind(Hx);
      const Kx = Xx(xx)[Ox];
      return "function" !== typeof Kx ? Hx[Ox] : (Nx[rx] = Kx, Kx.bind(Hx))
    }
    let fx = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (fx = () => (new Date).getTime());
    const Tx = {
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
      contains: function(xx, Hx) {
        return Ax("Node", xx, "contains")(Hx)
      },
      getRootNode: function(xx) {
        return Ax("Node", xx, "getRootNode")()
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
      querySelector: function(xx, Hx) {
        return jx("Element", xx, "querySelector")(Hx)
      },
      querySelectorAll: function(xx, Hx) {
        return jx("Element", xx, "querySelectorAll")(Hx)
      },
      nowTimestamp: fx,
      mutationObserverCtor: function() {
        return [Xx("MutationObserver").constructor, ix.MutationObserver ?? (() => {})]
      },
      patch: function(xx, Hx, Ox) {
        try {
          if (!(Hx in xx)) return () => {};
          const rx = xx[Hx],
            Kx = Ox(rx);
          return "function" === typeof Kx && (Kx.prototype = Kx.prototype || {}, Object.defineProperties(Kx, {
            __rrweb_original__: {
              enumerable: !1,
              value: rx
            }
          })), xx[Hx] = Kx, () => {
            xx[Hx] = rx
          }
        } catch {
          return () => {}
        }
      }
    };

    function ax(xx) {
      return xx.nodeType === xx.ELEMENT_NODE
    }

    function Px(xx) {
      const Hx = xx && "host" in xx && "mode" in xx && Tx.host(xx) || null;
      return Boolean(Hx && "shadowRoot" in Hx && Tx.shadowRoot(Hx) === xx)
    }

    function zx(xx) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(xx)
    }

    function Wx(xx) {
      try {
        const Ox = xx.rules || xx.cssRules;
        if (!Ox) return null;
        let rx = xx.href;
        !rx && xx.ownerNode && (rx = xx.ownerNode.baseURI);
        const Kx = Array.from(Ox, (xx => Yx(xx, rx))).join("");
        return (Hx = Kx).includes(" background-clip: text;") && !Hx.includes(" -webkit-background-clip: text;") && (Hx = Hx.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Hx
      } catch (Ox) {
        return null
      }
      var Hx
    }

    function Yx(xx, Hx) {
      if (function(xx) {
          return "styleSheet" in xx
        }(xx)) {
        let Hx;
        try {
          Hx = Wx(xx.styleSheet) || function(xx) {
            const {
              cssText: Hx
            } = xx;
            if (Hx.split('"').length < 3) return Hx;
            const Ox = ["@import", `url(${JSON.stringify(xx.href)})`];
            return "" === xx.layerName ? Ox.push("layer") : xx.layerName && Ox.push(`layer(${xx.layerName})`), xx.supportsText && Ox.push(`supports(${xx.supportsText})`), xx.media.length && Ox.push(xx.media.mediaText), Ox.join(" ") + ";"
          }(xx)
        } catch (Ox) {
          Hx = xx.cssText
        }
        return xx.styleSheet.href ? ex(Hx, xx.styleSheet.href) : Hx
      } {
        let Ox = xx.cssText;
        return function(xx) {
          return "selectorText" in xx
        }(xx) && xx.selectorText.includes(":") && (Ox = function(xx) {
          const Hx = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return xx.replace(Hx, "$1\\$2")
        }(Ox)), Hx ? ex(Ox, Hx) : Ox
      }
    }
    class Fx {
      constructor() {
        Jx(this, "idNodeMap", new Map), Jx(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Hx;
        if (!xx) return -1;
        return (null == (Hx = this.getMeta(xx)) ? void 0 : Hx.id) ?? -1
      }
      qKx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Hx = this.getId(xx);
        this.idNodeMap.delete(Hx), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Hx) {
        const Ox = Hx.id;
        this.idNodeMap.set(Ox, xx), this.nodeMetaMap.set(xx, Hx)
      }
      replace(xx, Hx) {
        const Ox = this.qKx(xx);
        if (Ox) {
          const xx = this.nodeMetaMap.get(Ox);
          xx && this.nodeMetaMap.set(Hx, xx)
        }
        this.idNodeMap.set(xx, Hx)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function ux() {
      return new Fx
    }

    function dx(xx) {
      let {
        element: Hx,
        maskInputOptions: Ox,
        tagName: rx,
        type: Kx,
        value: hx,
        maskInputFn: cx
      } = xx, Jx = hx || "";
      const tx = Kx && Gx(Kx);
      return (Ox[rx.toLowerCase()] || tx && Ox[tx]) && (Jx = cx ? cx(Jx, Hx) : "*".repeat(Jx.length)), Jx
    }

    function Gx(xx) {
      return xx.toLowerCase()
    }
    const bx = "__rrweb_original__";

    function Mx(xx) {
      const Hx = xx.type;
      return xx.hasAttribute("data-rr-is-password") ? "password" : Hx ? Gx(Hx) : null
    }

    function Qx(xx, Hx) {
      let Ox;
      try {
        Ox = new URL(xx, Hx ?? window.location.href)
      } catch (Kx) {
        return null
      }
      const rx = Ox.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == rx ? void 0 : rx[1]) ?? null
    }
    const mx = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      sx = /^(?:[a-z+]+:)?\/\//i,
      nx = /^www\..*/i,
      lx = /^(data:)([^,]*),(.*)/i;

    function ex(xx, Hx) {
      return (xx || "").replace(mx, ((xx, Ox, rx, Kx, hx, cx) => {
        const Jx = rx || hx || cx,
          tx = Ox || Kx || "";
        if (!Jx) return xx;
        if (sx.test(Jx) || nx.test(Jx)) return `url(${tx}${Jx}${tx})`;
        if (lx.test(Jx)) return `url(${tx}${Jx}${tx})`;
        if ("/" === Jx[0]) return `url(${tx}${function(xx){let Hx="";return Hx=xx.indexOf("//")>-1?xx.split("/").slice(0,3).join("/"):xx.split("/")[0],Hx=Hx.split("?")[0],Hx}(Hx)+Jx}${tx})`;
        const Sx = Jx.split("#")[0],
          Dx = Jx.substring(Sx.length),
          ox = Hx.split("#")[0].split("/"),
          ix = Sx.split("/");
        ox.pop();
        for (const Hx of ix) "." !== Hx && (".." === Hx ? ox.pop() : ox.push(Hx));
        return `url(${tx}${ox.join("/")}${Dx}${tx})`
      }))
    }
    const px = "(?:/\\*[^*]*\\*/)|[\\s;]",
      Ex = new RegExp(`${px}|\\b(0)px?`, "g"),
      Rx = new RegExp(px, "g");

    function Ux(xx) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? xx.replace(Rx, "") : xx.replace(Ex, "$1")
    }

    function qx(xx, Hx) {
      return function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const rx = Array.from(Hx.childNodes),
          Kx = [];
        let hx = 0;
        if (rx.length > 1 && xx && "string" === typeof xx) {
          let Hx = Ux(xx, Ox);
          const cx = Hx.length / xx.length;
          for (let Jx = 1; Jx < rx.length; Jx++)
            if (rx[Jx].textContent && "string" === typeof rx[Jx].textContent) {
              const tx = Ux(rx[Jx].textContent, Ox),
                Sx = 100;
              let Dx = 3;
              for (; Dx < tx.length && (tx[Dx].match(/[a-zA-Z0-9]/) || -1 !== tx.indexOf(tx.substring(0, Dx), 1)); Dx++);
              for (; Dx < tx.length; Dx++) {
                let ox = tx.substring(0, Dx),
                  ix = Hx.split(ox),
                  Xx = -1;
                if (2 === ix.length) Xx = ix[0].length;
                else if (ix.length > 2 && "" === ix[0] && "" !== rx[Jx - 1].textContent) Xx = Hx.indexOf(ox, 1);
                else if (1 === ix.length) {
                  if (ox = ox.substring(0, ox.length - 1), ix = Hx.split(ox), ix.length <= 1) return Kx.push(xx), Kx;
                  Dx = Sx + 1
                } else Dx === tx.length - 1 && (Xx = Hx.indexOf(ox));
                if (ix.length >= 2 && Dx > Sx) {
                  const xx = rx[Jx - 1].textContent;
                  if (xx && "string" === typeof xx) {
                    const Ox = Ux(xx).length;
                    Xx = Hx.indexOf(ox, Ox)
                  } - 1 === Xx && (Xx = ix[0].length)
                }
                if (-1 !== Xx) {
                  let Jx = Math.floor(Xx / cx);
                  for (; Jx > 0 && Jx < xx.length;) {
                    if (hx += 1, hx > 50 * rx.length) return Kx.push(xx), Kx;
                    const tx = Ux(xx.substring(0, Jx), Ox);
                    if (tx.length === Xx) {
                      Kx.push(xx.substring(0, Jx)), xx = xx.substring(Jx), Hx = Hx.substring(Xx);
                      break
                    }
                    tx.length < Xx ? Jx += Math.max(1, Math.floor((Xx - tx.length) / cx)) : Jx -= Math.max(1, Math.floor((tx.length - Xx) * cx))
                  }
                  break
                }
              }
            }
        }
        return Kx.push(xx), Kx
      }(xx, Hx).join("/* rr_split */")
    }
    let Lx = 1;
    const Vx = new RegExp("[^a-z0-9-_:]");

    function wx() {
      return Lx++
    }
    let Bx, Zx;
    const gx = /^[^ \t\n\r\u000c]+/,
      Cx = /^[, \t\n\r\u000c]+/;
    const kx = new WeakMap;

    function yx(xx, Hx) {
      return Hx && "" !== Hx.trim() ? xH(xx, Hx) : Hx
    }

    function vx(xx) {
      return Boolean("svg" === xx.tagName || xx.ownerSVGElement)
    }

    function xH(xx, Hx) {
      let Ox = kx.get(xx);
      if (Ox || (Ox = xx.createElement("a"), kx.set(xx, Ox)), Hx) {
        if (Hx.startsWith("blob:") || Hx.startsWith("data:")) return Hx
      } else Hx = "";
      return Ox.setAttribute("href", Hx), Ox.href
    }

    function HH(xx, Hx, Ox, rx) {
      return rx ? "src" === Ox || "href" === Ox && ("use" !== Hx || "#" !== rx[0]) || "xlink:href" === Ox && "#" !== rx[0] || "background" === Ox && ["table", "td", "th"].includes(Hx) ? yx(xx, rx) : "srcset" === Ox ? function(xx, Hx) {
        if ("" === Hx.trim()) return Hx;
        let Ox = 0;

        function rx(xx) {
          let rx;
          const Kx = xx.exec(Hx.substring(Ox));
          return Kx ? (rx = Kx[0], Ox += rx.length, rx) : ""
        }
        const Kx = [];
        for (; rx(Cx), !(Ox >= Hx.length);) {
          let hx = rx(gx);
          if ("," === hx.slice(-1)) hx = yx(xx, hx.substring(0, hx.length - 1)), Kx.push(hx);
          else {
            let rx = "";
            hx = yx(xx, hx);
            let cx = !1;
            for (;;) {
              const xx = Hx.charAt(Ox);
              if ("" === xx) {
                Kx.push((hx + rx).trim());
                break
              }
              if (cx) ")" === xx && (cx = !1);
              else {
                if ("," === xx) {
                  Ox += 1, Kx.push((hx + rx).trim());
                  break
                }
                "(" === xx && (cx = !0)
              }
              rx += xx, Ox += 1
            }
          }
        }
        return Kx.join(", ")
      }(xx, rx) : "style" === Ox ? ex(rx, xH(xx)) : "object" === Hx && "data" === Ox ? yx(xx, rx) : rx : rx
    }

    function OH(xx, Hx, Ox) {
      return ["video", "audio"].includes(xx) && "autoplay" === Gx(Hx)
    }

    function rH(xx, Hx, Ox) {
      if (!xx) return !1;
      if (xx.nodeType !== xx.ELEMENT_NODE) return !!Ox && rH(Tx.parentNode(xx), Hx, Ox);
      for (let rx = xx.classList.length; rx--;) {
        const Ox = xx.classList[rx];
        if (Hx.test(Ox)) return !0
      }
      return !!Ox && rH(Tx.parentNode(xx), Hx, Ox)
    }

    function KH(xx, Hx, Ox, rx) {
      let Kx;
      if (ax(xx)) {
        if (Kx = xx, !Tx.childNodes(Kx).length) return !1
      } else {
        if (null === Tx.parentElement(xx)) return !1;
        Kx = Tx.parentElement(xx)
      }
      try {
        if ("string" === typeof Hx) {
          if (rx) {
            if (Kx.closest(`.${Hx}`)) return !0
          } else if (Kx.classList.contains(Hx)) return !0
        } else if (rH(Kx, Hx, rx)) return !0;
        if (Ox)
          if (rx) {
            if (Kx.closest(Ox)) return !0
          } else if (Kx.matches(Ox)) return !0
      } catch (hx) {}
      return !1
    }

    function hH(xx, Hx) {
      const {
        doc: Ox,
        mirror: rx,
        blockClass: Kx,
        blockSelector: hx,
        needsMask: cx,
        inlineStylesheet: Jx,
        maskInputOptions: Sx = {},
        maskTextFn: Dx,
        maskInputFn: ox,
        dataURLOptions: ix = {},
        inlineImages: Xx,
        recordCanvas: Ix,
        keepIframeSrcFn: jx,
        newlyAddedElement: Nx = !1,
        cssCaptured: Ax = !1
      } = Hx, fx = function(xx, Hx) {
        if (!Hx.hasNode(xx)) return;
        const Ox = Hx.getId(xx);
        return 1 === Ox ? void 0 : Ox
      }(Ox, rx);
      switch (xx.nodeType) {
        case xx.DOCUMENT_NODE:
          return "CSS1Compat" !== xx.compatMode ? {
            type: tx.Document,
            childNodes: [],
            compatMode: xx.compatMode
          } : {
            type: tx.Document,
            childNodes: []
          };
        case xx.DOCUMENT_TYPE_NODE:
          return {
            type: tx.DocumentType, name: xx.name, publicId: xx.publicId, systemId: xx.systemId, rootId: fx
          };
        case xx.ELEMENT_NODE:
          return function(xx, Hx) {
            const {
              doc: Ox,
              blockClass: rx,
              blockSelector: Kx,
              inlineStylesheet: hx,
              maskInputOptions: cx = {},
              maskInputFn: Jx,
              dataURLOptions: Sx = {},
              inlineImages: Dx,
              recordCanvas: ox,
              keepIframeSrcFn: ix,
              newlyAddedElement: Xx = !1,
              rootId: Ix
            } = Hx, jx = function(xx, Hx, Ox) {
              try {
                if ("string" === typeof Hx) {
                  if (xx.classList.contains(Hx)) return !0
                } else
                  for (let Ox = xx.classList.length; Ox--;) {
                    const rx = xx.classList[Ox];
                    if (Hx.test(rx)) return !0
                  }
                if (Ox) return xx.matches(Ox)
              } catch (rx) {}
              return !1
            }(xx, rx, Kx), Nx = function(xx) {
              if (xx instanceof HTMLFormElement) return "form";
              const Hx = Gx(xx.tagName);
              return Vx.test(Hx) ? "div" : Hx
            }(xx);
            let Ax = {};
            const fx = xx.attributes.length;
            for (let tx = 0; tx < fx; tx++) {
              const Hx = xx.attributes[tx];
              OH(Nx, Hx.name, Hx.value) || (Ax[Hx.name] = HH(Ox, Nx, Gx(Hx.name), Hx.value))
            }
            if ("link" === Nx && hx) {
              const Hx = Array.from(Ox.styleSheets).find((Hx => Hx.href === xx.href));
              let rx = null;
              Hx && (rx = Wx(Hx)), rx && (delete Ax.rel, delete Ax.href, Ax._cssText = rx)
            }
            if ("style" === Nx && xx.sheet) {
              let Hx = Wx(xx.sheet);
              Hx && (xx.childNodes.length > 1 && (Hx = qx(Hx, xx)), Ax._cssText = Hx)
            }
            if (["input", "textarea", "select"].includes(Nx)) {
              const Hx = xx.value,
                Ox = xx.checked;
              "radio" !== Ax.type && "checkbox" !== Ax.type && "submit" !== Ax.type && "button" !== Ax.type && Hx ? Ax.value = dx({
                element: xx,
                type: Mx(xx),
                tagName: Nx,
                value: Hx,
                maskInputOptions: cx,
                maskInputFn: Jx
              }) : Ox && (Ax.checked = Ox)
            }
            "option" === Nx && (xx.selected && !cx.select ? Ax.selected = !0 : delete Ax.selected);
            "dialog" === Nx && xx.open && (Ax.rr_open_mode = xx.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === Nx && ox)
              if ("2d" === xx.__context)(function(xx) {
                const Hx = xx.getContext("2d");
                if (!Hx) return !0;
                for (let Ox = 0; Ox < xx.width; Ox += 50)
                  for (let rx = 0; rx < xx.height; rx += 50) {
                    const Kx = Hx.getImageData,
                      hx = bx in Kx ? Kx[bx] : Kx;
                    if (new Uint32Array(hx.call(Hx, Ox, rx, Math.min(50, xx.width - Ox), Math.min(50, xx.height - rx)).data.buffer).some((xx => 0 !== xx))) return !1
                  }
                return !0
              })(xx) || (Ax.rr_dataURL = xx.toDataURL(Sx.type, Sx.quality));
              else if (!("__context" in xx)) {
              const Hx = xx.toDataURL(Sx.type, Sx.quality),
                rx = Ox.createElement("canvas");
              rx.width = xx.width, rx.height = xx.height;
              Hx !== rx.toDataURL(Sx.type, Sx.quality) && (Ax.rr_dataURL = Hx)
            }
            if ("img" === Nx && Dx) {
              Bx || (Bx = Ox.createElement("canvas"), Zx = Bx.getContext("2d"));
              const Hx = xx,
                rx = Hx.currentSrc || Hx.getAttribute("src") || "<unknown-src>",
                Kx = Hx.crossOrigin,
                hx = () => {
                  Hx.removeEventListener("load", hx);
                  try {
                    Bx.width = Hx.naturalWidth, Bx.height = Hx.naturalHeight, Zx.drawImage(Hx, 0, 0), Ax.rr_dataURL = Bx.toDataURL(Sx.type, Sx.quality)
                  } catch (xx) {
                    if ("anonymous" !== Hx.crossOrigin) return Hx.crossOrigin = "anonymous", void(Hx.complete && 0 !== Hx.naturalWidth ? hx() : Hx.addEventListener("load", hx));
                    console.warn(`Cannot inline img src=${rx}! Error: ${xx}`)
                  }
                  "anonymous" === Hx.crossOrigin && (Kx ? Ax.crossOrigin = Kx : Hx.removeAttribute("crossorigin"))
                };
              Hx.complete && 0 !== Hx.naturalWidth ? hx() : Hx.addEventListener("load", hx)
            }
            if (["audio", "video"].includes(Nx)) {
              const Hx = Ax;
              Hx.rr_mediaState = xx.paused ? "paused" : "played", Hx.rr_mediaCurrentTime = xx.currentTime, Hx.rr_mediaPlaybackRate = xx.playbackRate, Hx.rr_mediaMuted = xx.muted, Hx.rr_mediaLoop = xx.loop, Hx.rr_mediaVolume = xx.volume
            }
            Xx || (xx.scrollLeft && (Ax.rr_scrollLeft = xx.scrollLeft), xx.scrollTop && (Ax.rr_scrollTop = xx.scrollTop));
            if (jx) {
              const {
                width: Hx,
                height: Ox
              } = xx.getBoundingClientRect();
              Ax = {
                class: Ax.class,
                rr_width: `${Hx}px`,
                rr_height: `${Ox}px`
              }
            }
            "iframe" !== Nx || ix(Ax.src) || (xx.contentDocument || (Ax.rr_src = Ax.src), delete Ax.src);
            let Tx;
            try {
              customElements.get(Nx) && (Tx = !0)
            } catch (ax) {}
            return {
              type: tx.Element,
              tagName: Nx,
              attributes: Ax,
              childNodes: [],
              isSVG: vx(xx) || void 0,
              needBlock: jx,
              rootId: Ix,
              isCustom: Tx
            }
          }(xx, {
            doc: Ox,
            blockClass: Kx,
            blockSelector: hx,
            inlineStylesheet: Jx,
            maskInputOptions: Sx,
            maskInputFn: ox,
            dataURLOptions: ix,
            inlineImages: Xx,
            recordCanvas: Ix,
            keepIframeSrcFn: jx,
            newlyAddedElement: Nx,
            rootId: fx
          });
        case xx.TEXT_NODE:
          return function(xx, Hx) {
            const {
              needsMask: Ox,
              maskTextFn: rx,
              rootId: Kx,
              cssCaptured: hx
            } = Hx, cx = Tx.parentNode(xx), Jx = cx && cx.tagName;
            let Sx = "";
            const Dx = "STYLE" === Jx || void 0,
              ox = "SCRIPT" === Jx || void 0;
            ox ? Sx = "SCRIPT_PLACEHOLDER" : hx || (Sx = Tx.textContent(xx), Dx && Sx && (Sx = ex(Sx, xH(Hx.doc))));
            !Dx && !ox && Sx && Ox && (Sx = rx ? rx(Sx, Tx.parentElement(xx)) : Sx.replace(/[\S]/g, "*"));
            return {
              type: tx.Text,
              textContent: Sx || "",
              rootId: Kx
            }
          }(xx, {
            doc: Ox,
            needsMask: cx,
            maskTextFn: Dx,
            rootId: fx,
            cssCaptured: Ax
          });
        case xx.CDATA_SECTION_NODE:
          return {
            type: tx.CDATA, textContent: "", rootId: fx
          };
        case xx.COMMENT_NODE:
          return {
            type: tx.Comment, textContent: Tx.textContent(xx) || "", rootId: fx
          };
        default:
          return !1
      }
    }

    function cH(xx) {
      return void 0 === xx || null === xx ? "" : xx.toLowerCase()
    }

    function JH(xx) {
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

    function tH(xx, Hx) {
      const {
        doc: Ox,
        mirror: rx,
        blockClass: Kx,
        blockSelector: hx,
        maskTextClass: cx,
        maskTextSelector: Jx,
        skipChild: Sx = !1,
        inlineStylesheet: Dx = !0,
        maskInputOptions: ox = {},
        maskTextFn: ix,
        maskInputFn: Xx,
        slimDOMOptions: Ix,
        dataURLOptions: jx = {},
        inlineImages: Nx = !1,
        recordCanvas: Ax = !1,
        onSerialize: fx,
        onIframeLoad: Wx,
        iframeLoadTimeout: Yx = 5e3,
        onStylesheetLoad: Fx,
        stylesheetLoadTimeout: ux = 5e3,
        keepIframeSrcFn: dx = () => !1,
        newlyAddedElement: Gx = !1,
        cssCaptured: bx = !1
      } = Hx;
      let {
        needsMask: Mx
      } = Hx, {
        preserveWhiteSpace: mx = !0
      } = Hx;
      if (!Mx) {
        Mx = KH(xx, cx, Jx, void 0 === Mx)
      }
      const sx = hH(xx, {
        doc: Ox,
        mirror: rx,
        blockClass: Kx,
        blockSelector: hx,
        needsMask: Mx,
        inlineStylesheet: Dx,
        maskInputOptions: ox,
        maskTextFn: ix,
        maskInputFn: Xx,
        dataURLOptions: jx,
        inlineImages: Nx,
        recordCanvas: Ax,
        keepIframeSrcFn: dx,
        newlyAddedElement: Gx,
        cssCaptured: bx
      });
      if (!sx) return console.warn(xx, "not serialized"), null;
      let nx;
      nx = rx.hasNode(xx) ? rx.getId(xx) : function(xx, Hx) {
        if (Hx.comment && xx.type === tx.Comment) return !0;
        if (xx.type === tx.Element) {
          if (Hx.script && ("script" === xx.tagName || "link" === xx.tagName && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === xx.tagName && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Qx(xx.attributes.href))) return !0;
          if (Hx.headFavicon && ("link" === xx.tagName && "shortcut icon" === xx.attributes.rel || "meta" === xx.tagName && (cH(xx.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === cH(xx.attributes.name) || "icon" === cH(xx.attributes.rel) || "apple-touch-icon" === cH(xx.attributes.rel) || "shortcut icon" === cH(xx.attributes.rel)))) return !0;
          if ("meta" === xx.tagName) {
            if (Hx.headMetaDescKeywords && cH(xx.attributes.name).match(/^description|keywords$/)) return !0;
            if (Hx.headMetaSocial && (cH(xx.attributes.property).match(/^(og|twitter|fb):/) || cH(xx.attributes.name).match(/^(og|twitter):/) || "pinterest" === cH(xx.attributes.name))) return !0;
            if (Hx.headMetaRobots && ("robots" === cH(xx.attributes.name) || "googlebot" === cH(xx.attributes.name) || "bingbot" === cH(xx.attributes.name))) return !0;
            if (Hx.headMetaHttpEquiv && void 0 !== xx.attributes["http-equiv"]) return !0;
            if (Hx.headMetaAuthorship && ("author" === cH(xx.attributes.name) || "generator" === cH(xx.attributes.name) || "framework" === cH(xx.attributes.name) || "publisher" === cH(xx.attributes.name) || "progid" === cH(xx.attributes.name) || cH(xx.attributes.property).match(/^article:/) || cH(xx.attributes.property).match(/^product:/))) return !0;
            if (Hx.headMetaVerification && ("google-site-verification" === cH(xx.attributes.name) || "yandex-verification" === cH(xx.attributes.name) || "csrf-token" === cH(xx.attributes.name) || "p:domain_verify" === cH(xx.attributes.name) || "verify-v1" === cH(xx.attributes.name) || "verification" === cH(xx.attributes.name) || "shopify-checkout-api-token" === cH(xx.attributes.name))) return !0
          }
        }
        return !1
      }(sx, Ix) || !mx && sx.type === tx.Text && !sx.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : wx();
      const lx = Object.assign(sx, {
        id: nx
      });
      if (rx.add(xx, lx), -2 === nx) return null;
      fx && fx(xx);
      let ex = !Sx;
      if (lx.type === tx.Element) {
        ex = ex && !lx.needBlock, delete lx.needBlock;
        const Hx = Tx.shadowRoot(xx);
        Hx && zx(Hx) && (lx.isShadowHost = !0)
      }
      if ((lx.type === tx.Document || lx.type === tx.Element) && ex) {
        Ix.headWhitespace && lx.type === tx.Element && "head" === lx.tagName && (mx = !1);
        const Hx = {
          doc: Ox,
          mirror: rx,
          blockClass: Kx,
          blockSelector: hx,
          needsMask: Mx,
          maskTextClass: cx,
          maskTextSelector: Jx,
          skipChild: Sx,
          inlineStylesheet: Dx,
          maskInputOptions: ox,
          maskTextFn: ix,
          maskInputFn: Xx,
          slimDOMOptions: Ix,
          dataURLOptions: jx,
          inlineImages: Nx,
          recordCanvas: Ax,
          preserveWhiteSpace: mx,
          onSerialize: fx,
          onIframeLoad: Wx,
          iframeLoadTimeout: Yx,
          onStylesheetLoad: Fx,
          stylesheetLoadTimeout: ux,
          keepIframeSrcFn: dx,
          cssCaptured: !1
        };
        if (lx.type === tx.Element && "textarea" === lx.tagName && void 0 !== lx.attributes.value);
        else {
          lx.type === tx.Element && void 0 !== lx.attributes._cssText && "string" === typeof lx.attributes._cssText && (Hx.cssCaptured = !0);
          for (const Ox of Array.from(Tx.childNodes(xx))) {
            const xx = tH(Ox, Hx);
            xx && lx.childNodes.push(xx)
          }
        }
        let Px = null;
        if (ax(xx) && (Px = Tx.shadowRoot(xx)))
          for (const xx of Array.from(Tx.childNodes(Px))) {
            const Ox = tH(xx, Hx);
            Ox && (zx(Px) && (Ox.isShadow = !0), lx.childNodes.push(Ox))
          }
      }
      const px = Tx.parentNode(xx);
      return px && Px(px) && zx(px) && (lx.isShadow = !0), lx.type === tx.Element && "iframe" === lx.tagName && function(xx, Hx, Ox) {
        const rx = xx.contentWindow;
        if (!rx) return;
        let Kx, hx = !1;
        try {
          Kx = rx.document.readyState
        } catch (Jx) {
          return
        }
        if ("complete" !== Kx) {
          const rx = setTimeout((() => {
            hx || (Hx(), hx = !0)
          }), Ox);
          return void xx.addEventListener("load", (() => {
            clearTimeout(rx), hx = !0, Hx()
          }))
        }
        const cx = "about:blank";
        if (rx.location.href !== cx || xx.src === cx || "" === xx.src) return setTimeout(Hx, 0), xx.addEventListener("load", Hx);
        xx.addEventListener("load", Hx)
      }(xx, (() => {
        const Hx = xx.contentDocument;
        if (Hx && Wx) {
          const Ox = tH(Hx, {
            doc: Hx,
            mirror: rx,
            blockClass: Kx,
            blockSelector: hx,
            needsMask: Mx,
            maskTextClass: cx,
            maskTextSelector: Jx,
            skipChild: !1,
            inlineStylesheet: Dx,
            maskInputOptions: ox,
            maskTextFn: ix,
            maskInputFn: Xx,
            slimDOMOptions: Ix,
            dataURLOptions: jx,
            inlineImages: Nx,
            recordCanvas: Ax,
            preserveWhiteSpace: mx,
            onSerialize: fx,
            onIframeLoad: Wx,
            iframeLoadTimeout: Yx,
            onStylesheetLoad: Fx,
            stylesheetLoadTimeout: ux,
            keepIframeSrcFn: dx
          });
          Ox && Wx(xx, Ox)
        }
      }), Yx), lx.type === tx.Element && "link" === lx.tagName && "string" === typeof lx.attributes.rel && ("stylesheet" === lx.attributes.rel || "preload" === lx.attributes.rel && "string" === typeof lx.attributes.href && "css" === Qx(lx.attributes.href)) && function(xx, Hx, Ox) {
        let rx, Kx = !1;
        try {
          rx = xx.sheet
        } catch (cx) {
          return
        }
        if (rx) return;
        const hx = setTimeout((() => {
          Kx || (Hx(), Kx = !0)
        }), Ox);
        xx.addEventListener("load", (() => {
          clearTimeout(hx), Kx = !0, Hx()
        }))
      }(xx, (() => {
        if (Fx) {
          const Hx = tH(xx, {
            doc: Ox,
            mirror: rx,
            blockClass: Kx,
            blockSelector: hx,
            needsMask: Mx,
            maskTextClass: cx,
            maskTextSelector: Jx,
            skipChild: !1,
            inlineStylesheet: Dx,
            maskInputOptions: ox,
            maskTextFn: ix,
            maskInputFn: Xx,
            slimDOMOptions: Ix,
            dataURLOptions: jx,
            inlineImages: Nx,
            recordCanvas: Ax,
            preserveWhiteSpace: mx,
            onSerialize: fx,
            onIframeLoad: Wx,
            iframeLoadTimeout: Yx,
            onStylesheetLoad: Fx,
            stylesheetLoadTimeout: ux,
            keepIframeSrcFn: dx
          });
          Hx && Fx(xx, Hx)
        }
      }), ux), lx
    }
    const SH = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      DH = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(xx) {
            xx.params.match(SH) && (xx.params = xx.params.replace(SH, "$1-$2"))
          }
        })
      },
      oH = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const xx = [];
          return {
            Rule: function(Hx) {
              -1 === xx.indexOf(Hx) && (xx.push(Hx), Hx.selectors.forEach((function(xx) {
                xx.includes(":hover") && (Hx.selector += ",\n" + xx.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function iH(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function XH(xx) {
      if (xx.__esModule) return xx;
      var Hx = xx.default;
      if ("function" == typeof Hx) {
        var Ox = function xx() {
          return this instanceof xx ? Reflect.construct(Hx, arguments, this.constructor) : Hx.apply(this, arguments)
        };
        Ox.prototype = Hx.prototype
      } else Ox = {};
      return Object.defineProperty(Ox, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(Hx) {
        var rx = Object.getOwnPropertyDescriptor(xx, Hx);
        Object.defineProperty(Ox, Hx, rx.get ? rx : {
          enumerable: !0,
          get: function() {
            return xx[Hx]
          }
        })
      })), Ox
    }
    var IH, jH = {
      exports: {}
    };

    function NH() {
      if (IH) return jH.exports;
      IH = 1;
      var xx = String,
        Hx = function() {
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
      return jH.exports = Hx(), jH.exports.createColors = Hx, jH.exports
    }
    const AH = XH(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var fH, TH;

    function aH() {
      if (TH) return fH;
      TH = 1;
      let xx = NH(),
        Hx = AH;
      class Ox extends Error {
        constructor(xx, Hx, rx, Kx, hx, cx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, hx && (this.file = hx), Kx && (this.source = Kx), cx && (this.plugin = cx), "undefined" !== typeof Hx && "undefined" !== typeof rx && ("number" === typeof Hx ? (this.line = Hx, this.column = rx) : (this.line = Hx.line, this.column = Hx.column, this.endLine = rx.line, this.endColumn = rx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ox)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ox) {
          if (!this.source) return "";
          let rx = this.source;
          null == Ox && (Ox = xx.isColorSupported), Hx && Ox && (rx = Hx(rx));
          let Kx, hx, cx = rx.split(/\r?\n/),
            Jx = Math.max(this.line - 3, 0),
            tx = Math.min(this.line + 2, cx.length),
            Sx = String(tx).length;
          if (Ox) {
            let {
              bold: Hx,
              gray: Ox,
              red: rx
            } = xx.createColors(!0);
            Kx = xx => Hx(rx(xx)), hx = xx => Ox(xx)
          } else Kx = hx = xx => xx;
          return cx.slice(Jx, tx).map(((xx, Hx) => {
            let Ox = Jx + 1 + Hx,
              rx = " " + (" " + Ox).slice(-Sx) + " | ";
            if (Ox === this.line) {
              let Hx = hx(rx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Kx(">") + hx(rx) + xx + "\n " + Hx + Kx("^")
            }
            return " " + hx(rx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return fH = Ox, Ox.default = Ox, fH
    }
    var PH, zH, WH, YH, FH, uH, dH, GH, bH, MH, QH, mH, sH, nH, lH, eH, pH, EH, RH, UH, qH, LH, VH, wH, BH, ZH, gH, CH, kH, yH, vH, xO, HO, OO, rO, KO, hO, cO, JO, tO, SO, DO, oO, iO, XO, IO, jO, NO, AO, fO, TO, aO, PO, zO = {};

    function WO() {
      return PH || (PH = 1, zO.isClean = Symbol("isClean"), zO.my = Symbol("my")), zO
    }

    function YO() {
      if (WH) return zH;
      WH = 1;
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
      class Hx {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, Hx) {
          let Ox = "@" + xx.name,
            rx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? Ox += xx.raws.afterName : rx && (Ox += " "), xx.nodes) this.block(xx, Ox + rx);
          else {
            let Kx = (xx.raws.between || "") + (Hx ? ";" : "");
            this.builder(Ox + rx + Kx, xx)
          }
        }
        beforeAfter(xx, Hx) {
          let Ox;
          Ox = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === Hx ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let rx = xx.parent,
            Kx = 0;
          for (; rx && "root" !== rx.type;) Kx += 1, rx = rx.parent;
          if (Ox.includes("\n")) {
            let Hx = this.raw(xx, null, "indent");
            if (Hx.length)
              for (let xx = 0; xx < Kx; xx++) Ox += Hx
          }
          return Ox
        }
        block(xx, Hx) {
          let Ox, rx = this.raw(xx, "between", "beforeOpen");
          this.builder(Hx + rx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), Ox = this.raw(xx, "after")) : Ox = this.raw(xx, "after", "emptyBody"), Ox && this.builder(Ox), this.builder("}", xx, "end")
        }
        body(xx) {
          let Hx = xx.nodes.length - 1;
          for (; Hx > 0 && "comment" === xx.nodes[Hx].type;) Hx -= 1;
          let Ox = this.raw(xx, "semicolon");
          for (let rx = 0; rx < xx.nodes.length; rx++) {
            let Kx = xx.nodes[rx],
              hx = this.raw(Kx, "before");
            hx && this.builder(hx), this.stringify(Kx, Hx !== rx || Ox)
          }
        }
        comment(xx) {
          let Hx = this.raw(xx, "left", "commentLeft"),
            Ox = this.raw(xx, "right", "commentRight");
          this.builder("/*" + Hx + xx.text + Ox + "*/", xx)
        }
        decl(xx, Hx) {
          let Ox = this.raw(xx, "between", "colon"),
            rx = xx.prop + Ox + this.rawValue(xx, "value");
          xx.important && (rx += xx.raws.important || " !important"), Hx && (rx += ";"), this.builder(rx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(Hx, Ox, rx) {
          let Kx;
          if (rx || (rx = Ox), Ox && (Kx = Hx.raws[Ox], "undefined" !== typeof Kx)) return Kx;
          let hx = Hx.parent;
          if ("before" === rx) {
            if (!hx || "root" === hx.type && hx.first === Hx) return "";
            if (hx && "document" === hx.type) return ""
          }
          if (!hx) return xx[rx];
          let cx = Hx.root();
          if (cx.rawCache || (cx.rawCache = {}), "undefined" !== typeof cx.rawCache[rx]) return cx.rawCache[rx];
          if ("before" === rx || "after" === rx) return this.beforeAfter(Hx, rx);
          {
            let xx = "raw" + ((Jx = rx)[0].toUpperCase() + Jx.slice(1));
            this[xx] ? Kx = this[xx](cx, Hx) : cx.walk((xx => {
              if (Kx = xx.raws[Ox], "undefined" !== typeof Kx) return !1
            }))
          }
          var Jx;
          return "undefined" === typeof Kx && (Kx = xx[rx]), cx.rawCache[rx] = Kx, Kx
        }
        rawBeforeClose(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Hx = xx.raws.after, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeComment(xx, Hx) {
          let Ox;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return Ox = xx.raws.before, Ox.includes("\n") && (Ox = Ox.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ox ? Ox = this.raw(Hx, null, "beforeDecl") : Ox && (Ox = Ox.replace(/\S/g, "")), Ox
        }
        rawBeforeDecl(xx, Hx) {
          let Ox;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return Ox = xx.raws.before, Ox.includes("\n") && (Ox = Ox.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ox ? Ox = this.raw(Hx, null, "beforeRule") : Ox && (Ox = Ox.replace(/\S/g, "")), Ox
        }
        rawBeforeOpen(xx) {
          let Hx;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (Hx = xx.raws.between, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawBeforeRule(xx) {
          let Hx;
          return xx.walk((Ox => {
            if (Ox.nodes && (Ox.parent !== xx || xx.first !== Ox) && "undefined" !== typeof Ox.raws.before) return Hx = Ox.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawColon(xx) {
          let Hx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return Hx = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), Hx
        }
        rawEmptyBody(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (Hx = xx.raws.after, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let Hx;
          return xx.walk((Ox => {
            let rx = Ox.parent;
            if (rx && rx !== xx && rx.parent && rx.parent === xx && "undefined" !== typeof Ox.raws.before) {
              let xx = Ox.raws.before.split("\n");
              return Hx = xx[xx.length - 1], Hx = Hx.replace(/\S/g, ""), !1
            }
          })), Hx
        }
        rawSemicolon(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (Hx = xx.raws.semicolon, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawValue(xx, Hx) {
          let Ox = xx[Hx],
            rx = xx.raws[Hx];
          return rx && rx.value === Ox ? rx.raw : Ox
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, Hx) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, Hx)
        }
      }
      return zH = Hx, Hx.default = Hx, zH
    }

    function FO() {
      if (FH) return YH;
      FH = 1;
      let xx = YO();

      function Hx(Hx, Ox) {
        new xx(Ox).stringify(Hx)
      }
      return YH = Hx, Hx.default = Hx, YH
    }

    function uO() {
      if (dH) return uH;
      dH = 1;
      let {
        isClean: xx,
        my: Hx
      } = WO(), Ox = aH(), rx = YO(), Kx = FO();

      function hx(xx, Hx) {
        let Ox = new xx.constructor;
        for (let rx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, rx)) continue;
          if ("proxyCache" === rx) continue;
          let Kx = xx[rx],
            cx = typeof Kx;
          "parent" === rx && "object" === cx ? Hx && (Ox[rx] = Hx) : "source" === rx ? Ox[rx] = Kx : Array.isArray(Kx) ? Ox[rx] = Kx.map((xx => hx(xx, Ox))) : ("object" === cx && null !== Kx && (Kx = hx(Kx)), Ox[rx] = Kx)
        }
        return Ox
      }
      class cx {
        constructor() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[Hx] = !0;
          for (let xx in Ox)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let Hx of Ox[xx]) "function" === typeof Hx.clone ? this.append(Hx.clone()) : this.append(Hx)
            } else this[xx] = Ox[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let Hx = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${Hx.input.from}:${Hx.start.line}:${Hx.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Hx in xx) this[Hx] = xx[Hx];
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
            Hx = hx(this);
          for (let Ox in xx) Hx[Ox] = xx[Ox];
          return Hx
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hx = this.clone(xx);
          return this.parent.insertAfter(this, Hx), Hx
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hx = this.clone(xx);
          return this.parent.insertBefore(this, Hx), Hx
        }
        error(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ox,
              start: rx
            } = this.rangeBy(Hx);
            return this.source.input.error(xx, {
              column: rx.column,
              line: rx.line
            }, {
              column: Ox.column,
              line: Ox.line
            }, Hx)
          }
          return new Ox(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, Hx) => "proxyOf" === Hx ? xx : "root" === Hx ? () => xx.root().toProxy() : xx[Hx],
            set: (xx, Hx, Ox) => (xx[Hx] === Ox || (xx[Hx] = Ox, "prop" !== Hx && "value" !== Hx && "name" !== Hx && "params" !== Hx && "important" !== Hx && "text" !== Hx || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let Hx = this;
            for (; Hx = Hx.parent;) Hx[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, Hx) {
          let Ox = this.source.start;
          if (xx.index) Ox = this.positionInside(xx.index, Hx);
          else if (xx.word) {
            let rx = (Hx = this.toString()).indexOf(xx.word); - 1 !== rx && (Ox = this.positionInside(rx, Hx))
          }
          return Ox
        }
        positionInside(xx, Hx) {
          let Ox = Hx || this.toString(),
            rx = this.source.start.column,
            Kx = this.source.start.line;
          for (let hx = 0; hx < xx; hx++) "\n" === Ox[hx] ? (rx = 1, Kx += 1) : rx += 1;
          return {
            column: rx,
            line: Kx
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let Hx = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ox = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Hx.column + 1,
              line: Hx.line
            };
          if (xx.word) {
            let rx = this.toString(),
              Kx = rx.indexOf(xx.word); - 1 !== Kx && (Hx = this.positionInside(Kx, rx), Ox = this.positionInside(Kx + xx.word.length, rx))
          } else xx.start ? Hx = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (Hx = this.positionInside(xx.index)), xx.end ? Ox = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? Ox = this.positionInside(xx.endIndex) : xx.index && (Ox = this.positionInside(xx.index + 1));
          return (Ox.line < Hx.line || Ox.line === Hx.line && Ox.column <= Hx.column) && (Ox = {
            column: Hx.column + 1,
            line: Hx.line
          }), {
            end: Ox,
            start: Hx
          }
        }
        raw(xx, Hx) {
          return (new rx).raw(this, xx, Hx)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let rx = this,
              Kx = !1;
            for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
            for (let xx of Hx) xx === this ? Kx = !0 : Kx ? (this.parent.insertAfter(rx, xx), rx = xx) : this.parent.insertBefore(rx, xx);
            Kx || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, Hx) {
          let Ox = {},
            rx = null == Hx;
          Hx = Hx || new Map;
          let Kx = 0;
          for (let hx in this) {
            if (!Object.prototype.hasOwnProperty.call(this, hx)) continue;
            if ("parent" === hx || "proxyCache" === hx) continue;
            let xx = this[hx];
            if (Array.isArray(xx)) Ox[hx] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, Hx) : xx));
            else if ("object" === typeof xx && xx.toJSON) Ox[hx] = xx.toJSON(null, Hx);
            else if ("source" === hx) {
              let rx = Hx.get(xx.input);
              null == rx && (rx = Kx, Hx.set(xx.input, Kx), Kx++), Ox[hx] = {
                end: xx.end,
                inputId: rx,
                start: xx.start
              }
            } else Ox[hx] = xx
          }
          return rx && (Ox.inputs = [...Hx.keys()].map((xx => xx.toJSON()))), Ox
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx;
          xx.stringify && (xx = xx.stringify);
          let Hx = "";
          return xx(this, (xx => {
            Hx += xx
          })), Hx
        }
        warn(xx, Hx, Ox) {
          let rx = {
            node: this
          };
          for (let Kx in Ox) rx[Kx] = Ox[Kx];
          return xx.warn(Hx, rx)
        }
        get proxyOf() {
          return this
        }
      }
      return uH = cx, cx.default = cx, uH
    }

    function dO() {
      if (bH) return GH;
      bH = 1;
      let xx = uO();
      class Hx extends xx {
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
      return GH = Hx, Hx.default = Hx, GH
    }

    function GO() {
      if (QH) return MH;
      QH = 1;
      return MH = {
        nanoid: function() {
          let xx = "",
            Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Hx--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ox = "",
              rx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hx;
            for (; rx--;) Ox += xx[Math.random() * xx.length | 0];
            return Ox
          }
        }
      }, MH
    }

    function bO() {
      if (sH) return mH;
      sH = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = AH, {
        existsSync: Ox,
        readFileSync: rx
      } = AH, {
        dirname: Kx,
        join: hx
      } = AH;
      class cx {
        constructor(xx, Hx) {
          if (!1 === Hx.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let Ox = Hx.map ? Hx.map.prev : void 0,
            rx = this.loadMap(Hx.from, Ox);
          !this.mapFile && Hx.from && (this.mapFile = Hx.from), this.mapFile && (this.root = Kx(this.mapFile)), rx && (this.text = rx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return Hx = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Hx, "base64").toString() : window.atob(Hx);
          var Hx;
          let Ox = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ox)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let Hx = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Hx) return;
          let Ox = xx.lastIndexOf(Hx.pop()),
            rx = xx.indexOf("*/", Ox);
          Ox > -1 && rx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(Ox, rx)))
        }
        loadFile(xx) {
          if (this.root = Kx(xx), Ox(xx)) return this.mapFile = xx, rx(xx, "utf-8").toString().trim()
        }
        loadMap(Ox, rx) {
          if (!1 === rx) return !1;
          if (rx) {
            if ("string" === typeof rx) return rx;
            if ("function" !== typeof rx) {
              if (rx instanceof xx) return Hx.fromSourceMap(rx).toString();
              if (rx instanceof Hx) return rx.toString();
              if (this.isMap(rx)) return JSON.stringify(rx);
              throw new Error("Unsupported previous source map format: " + rx.toString())
            } {
              let xx = rx(Ox);
              if (xx) {
                let Hx = this.loadFile(xx);
                if (!Hx) throw new Error("Unable to load previous source map: " + xx.toString());
                return Hx
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return Ox && (xx = hx(Kx(Ox), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, Hx) {
          return !!xx && xx.substr(0, Hx.length) === Hx
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return mH = cx, cx.default = cx, mH
    }

    function MO() {
      if (lH) return nH;
      lH = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = AH, {
        fileURLToPath: Ox,
        pathToFileURL: rx
      } = AH, {
        isAbsolute: Kx,
        resolve: hx
      } = AH, {
        nanoid: cx
      } = GO(), Jx = AH, tx = aH(), Sx = bO(), Dx = Symbol("fromOffsetCache"), ox = Boolean(xx && Hx), ix = Boolean(hx && Kx);
      class Xx {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Hx.from && (!ix || /^\w+:\/\//.test(Hx.from) || Kx(Hx.from) ? this.file = Hx.from : this.file = hx(Hx.from)), ix && ox) {
            let xx = new Sx(this.css, Hx);
            if (xx.text) {
              this.map = xx;
              let Hx = xx.consumer().file;
              !this.file && Hx && (this.file = this.mapResolve(Hx))
            }
          }
          this.file || (this.id = "<input css " + cx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, Hx, Ox) {
          let Kx, hx, cx, Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Hx && "object" === typeof Hx) {
            let xx = Hx,
              rx = Ox;
            if ("number" === typeof xx.offset) {
              let rx = this.fromOffset(xx.offset);
              Hx = rx.line, Ox = rx.col
            } else Hx = xx.line, Ox = xx.column;
            if ("number" === typeof rx.offset) {
              let xx = this.fromOffset(rx.offset);
              hx = xx.line, cx = xx.col
            } else hx = rx.line, cx = rx.column
          } else if (!Ox) {
            let xx = this.fromOffset(Hx);
            Hx = xx.line, Ox = xx.col
          }
          let Sx = this.origin(Hx, Ox, hx, cx);
          return Kx = Sx ? new tx(xx, void 0 === Sx.endLine ? Sx.line : {
            column: Sx.column,
            line: Sx.line
          }, void 0 === Sx.endLine ? Sx.column : {
            column: Sx.endColumn,
            line: Sx.endLine
          }, Sx.source, Sx.file, Jx.plugin) : new tx(xx, void 0 === hx ? Hx : {
            column: Ox,
            line: Hx
          }, void 0 === hx ? Ox : {
            column: cx,
            line: hx
          }, this.css, this.file, Jx.plugin), Kx.input = {
            column: Ox,
            endColumn: cx,
            endLine: hx,
            line: Hx,
            source: this.css
          }, this.file && (rx && (Kx.input.url = rx(this.file).toString()), Kx.input.file = this.file), Kx
        }
        fromOffset(xx) {
          let Hx, Ox;
          if (this[Dx]) Ox = this[Dx];
          else {
            let xx = this.css.split("\n");
            Ox = new Array(xx.length);
            let Hx = 0;
            for (let rx = 0, Kx = xx.length; rx < Kx; rx++) Ox[rx] = Hx, Hx += xx[rx].length + 1;
            this[Dx] = Ox
          }
          Hx = Ox[Ox.length - 1];
          let rx = 0;
          if (xx >= Hx) rx = Ox.length - 1;
          else {
            let Hx, Kx = Ox.length - 2;
            for (; rx < Kx;)
              if (Hx = rx + (Kx - rx >> 1), xx < Ox[Hx]) Kx = Hx - 1;
              else {
                if (!(xx >= Ox[Hx + 1])) {
                  rx = Hx;
                  break
                }
                rx = Hx + 1
              }
          }
          return {
            col: xx - Ox[rx] + 1,
            line: rx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : hx(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, Hx, hx, cx) {
          if (!this.map) return !1;
          let Jx, tx, Sx = this.map.consumer(),
            Dx = Sx.originalPositionFor({
              column: Hx,
              line: xx
            });
          if (!Dx.source) return !1;
          "number" === typeof hx && (Jx = Sx.originalPositionFor({
            column: cx,
            line: hx
          })), tx = Kx(Dx.source) ? rx(Dx.source) : new URL(Dx.source, this.map.consumer().sourceRoot || rx(this.map.mapFile));
          let ox = {
            column: Dx.column,
            endColumn: Jx && Jx.column,
            endLine: Jx && Jx.line,
            line: Dx.line,
            url: tx.toString()
          };
          if ("file:" === tx.protocol) {
            if (!Ox) throw new Error("file: protocol is not available in this PostCSS build");
            ox.file = Ox(tx)
          }
          let ix = Sx.sourceContentFor(Dx.source);
          return ix && (ox.source = ix), ox
        }
        toJSON() {
          let xx = {};
          for (let Hx of ["hasBOM", "css", "file", "id"]) null != this[Hx] && (xx[Hx] = this[Hx]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return nH = Xx, Xx.default = Xx, Jx && Jx.registerInput && Jx.registerInput(Xx), nH
    }

    function QO() {
      if (pH) return eH;
      pH = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = AH, {
        dirname: Ox,
        relative: rx,
        resolve: Kx,
        sep: hx
      } = AH, {
        pathToFileURL: cx
      } = AH, Jx = MO(), tx = Boolean(xx && Hx), Sx = Boolean(Ox && Kx && rx && hx);
      return eH = class {
        constructor(xx, Hx, Ox, rx) {
          this.stringify = xx, this.mapOpts = Ox.map || {}, this.root = Hx, this.opts = Ox, this.css = rx, this.originalCSS = rx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Hx = "\n";
          this.css.includes("\r\n") && (Hx = "\r\n"), this.css += Hx + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let Hx of this.previous()) {
            let rx, Kx = this.toUrl(this.path(Hx.file)),
              hx = Hx.root || Ox(Hx.file);
            !1 === this.mapOpts.sourcesContent ? (rx = new xx(Hx.text), rx.sourcesContent && (rx.sourcesContent = null)) : rx = Hx.consumer(), this.map.applySourceMap(rx, Kx, this.toUrl(this.path(hx)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let Hx = this.root.nodes.length - 1; Hx >= 0; Hx--) xx = this.root.nodes[Hx], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hx)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sx && tx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (Hx => {
              xx += Hx
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = Hx.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Hx({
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
          this.css = "", this.map = new Hx({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, Ox, rx = 1,
            Kx = 1,
            hx = "<no source>",
            cx = {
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
          this.stringify(this.root, ((Hx, Jx, tx) => {
            if (this.css += Hx, Jx && "end" !== tx && (cx.generated.line = rx, cx.generated.column = Kx - 1, Jx.source && Jx.source.start ? (cx.source = this.sourcePath(Jx), cx.original.line = Jx.source.start.line, cx.original.column = Jx.source.start.column - 1, this.map.addMapping(cx)) : (cx.source = hx, cx.original.line = 1, cx.original.column = 0, this.map.addMapping(cx))), xx = Hx.match(/\n/g), xx ? (rx += xx.length, Ox = Hx.lastIndexOf("\n"), Kx = Hx.length - Ox) : Kx += Hx.length, Jx && "start" !== tx) {
              let xx = Jx.parent || {
                raws: {}
              };
              ("decl" === Jx.type || "atrule" === Jx.type && !Jx.nodes) && Jx === xx.last && !xx.raws.semicolon || (Jx.source && Jx.source.end ? (cx.source = this.sourcePath(Jx), cx.original.line = Jx.source.end.line, cx.original.column = Jx.source.end.column - 1, cx.generated.line = rx, cx.generated.column = Kx - 2, this.map.addMapping(cx)) : (cx.source = hx, cx.original.line = 1, cx.original.column = 0, cx.generated.line = rx, cx.generated.column = Kx - 1, this.map.addMapping(cx)))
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
          let Hx = this.memoizedPaths.get(xx);
          if (Hx) return Hx;
          let hx = this.opts.to ? Ox(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (hx = Ox(Kx(hx, this.mapOpts.annotation)));
          let cx = rx(hx, xx);
          return this.memoizedPaths.set(xx, cx), cx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let Hx = xx.source.input.map;
                this.previousMaps.includes(Hx) || this.previousMaps.push(Hx)
              }
            }));
            else {
              let xx = new Jx(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((Hx => {
            if (Hx.source) {
              let Ox = Hx.source.input.from;
              if (Ox && !xx[Ox]) {
                xx[Ox] = !0;
                let rx = this.usesFileUrls ? this.toFileUrl(Ox) : this.toUrl(this.path(Ox));
                this.map.setSourceContent(rx, Hx.source.input.css)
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
          let Hx = this.memoizedFileURLs.get(xx);
          if (Hx) return Hx;
          if (cx) {
            let Hx = cx(xx).toString();
            return this.memoizedFileURLs.set(xx, Hx), Hx
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let Hx = this.memoizedURLs.get(xx);
          if (Hx) return Hx;
          "\\" === hx && (xx = xx.replace(/\\/g, "/"));
          let Ox = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, Ox), Ox
        }
      }
    }

    function mO() {
      if (RH) return EH;
      RH = 1;
      let xx = uO();
      class Hx extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return EH = Hx, Hx.default = Hx, EH
    }

    function sO() {
      if (qH) return UH;
      qH = 1;
      let xx, Hx, Ox, rx, {
          isClean: Kx,
          my: hx
        } = WO(),
        cx = dO(),
        Jx = mO(),
        tx = uO();

      function Sx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = Sx(xx.nodes)), delete xx.source, xx)))
      }

      function Dx(xx) {
        if (xx[Kx] = !1, xx.proxyOf.nodes)
          for (let Hx of xx.proxyOf.nodes) Dx(Hx)
      }
      class ox extends tx {
        append() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          for (let rx of Hx) {
            let xx = this.normalize(rx, this.last);
            for (let Hx of xx) this.proxyOf.nodes.push(Hx)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let Hx of this.nodes) Hx.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let Hx, Ox, rx = this.getIterator();
          for (; this.indexes[rx] < this.proxyOf.nodes.length && (Hx = this.indexes[rx], Ox = xx(this.proxyOf.nodes[Hx], Hx), !1 !== Ox);) this.indexes[rx] += 1;
          return delete this.indexes[rx], Ox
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
            get: (xx, Hx) => "proxyOf" === Hx ? xx : xx[Hx] ? "each" === Hx || "string" === typeof Hx && Hx.startsWith("walk") ? function() {
              for (var Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
              return xx[Hx](...rx.map((xx => "function" === typeof xx ? (Hx, Ox) => xx(Hx.toProxy(), Ox) : xx)))
            } : "every" === Hx || "some" === Hx ? Ox => xx[Hx]((function(xx) {
              for (var Hx = arguments.length, rx = new Array(Hx > 1 ? Hx - 1 : 0), Kx = 1; Kx < Hx; Kx++) rx[Kx - 1] = arguments[Kx];
              return Ox(xx.toProxy(), ...rx)
            })) : "root" === Hx ? () => xx.root().toProxy() : "nodes" === Hx ? xx.nodes.map((xx => xx.toProxy())) : "first" === Hx || "last" === Hx ? xx[Hx].toProxy() : xx[Hx] : xx[Hx],
            set: (xx, Hx, Ox) => (xx[Hx] === Ox || (xx[Hx] = Ox, "name" !== Hx && "params" !== Hx && "selector" !== Hx || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, Hx) {
          let Ox, rx = this.index(xx),
            Kx = this.normalize(Hx, this.proxyOf.nodes[rx]).reverse();
          rx = this.index(xx);
          for (let hx of Kx) this.proxyOf.nodes.splice(rx + 1, 0, hx);
          for (let hx in this.indexes) Ox = this.indexes[hx], rx < Ox && (this.indexes[hx] = Ox + Kx.length);
          return this.markDirty(), this
        }
        insertBefore(xx, Hx) {
          let Ox, rx = this.index(xx),
            Kx = 0 === rx && "prepend",
            hx = this.normalize(Hx, this.proxyOf.nodes[rx], Kx).reverse();
          rx = this.index(xx);
          for (let cx of hx) this.proxyOf.nodes.splice(rx, 0, cx);
          for (let cx in this.indexes) Ox = this.indexes[cx], rx <= Ox && (this.indexes[cx] = Ox + hx.length);
          return this.markDirty(), this
        }
        normalize(rx, tx) {
          if ("string" === typeof rx) rx = Sx(xx(rx).nodes);
          else if ("undefined" === typeof rx) rx = [];
          else if (Array.isArray(rx)) {
            rx = rx.slice(0);
            for (let xx of rx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === rx.type && "document" !== this.type) {
            rx = rx.nodes.slice(0);
            for (let xx of rx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (rx.type) rx = [rx];
          else if (rx.prop) {
            if ("undefined" === typeof rx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof rx.value && (rx.value = String(rx.value)), rx = [new cx(rx)]
          } else if (rx.selector) rx = [new Hx(rx)];
          else if (rx.name) rx = [new Ox(rx)];
          else {
            if (!rx.text) throw new Error("Unknown node type in node creation");
            rx = [new Jx(rx)]
          }
          return rx.map((xx => (xx[hx] || ox.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[Kx] && Dx(xx), "undefined" === typeof xx.raws.before && tx && "undefined" !== typeof tx.raws.before && (xx.raws.before = tx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          Hx = Hx.reverse();
          for (let rx of Hx) {
            let xx = this.normalize(rx, this.first, "prepend").reverse();
            for (let Hx of xx) this.proxyOf.nodes.unshift(Hx);
            for (let Hx in this.indexes) this.indexes[Hx] = this.indexes[Hx] + xx.length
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
          let Hx;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let Ox in this.indexes) Hx = this.indexes[Ox], Hx >= xx && (this.indexes[Ox] = Hx - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, Hx, Ox) {
          return Ox || (Ox = Hx, Hx = {}), this.walkDecls((rx => {
            Hx.props && !Hx.props.includes(rx.prop) || Hx.fast && !rx.value.includes(Hx.fast) || (rx.value = rx.value.replace(xx, Ox))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((Hx, Ox) => {
            let rx;
            try {
              rx = xx(Hx, Ox)
            } catch (Kx) {
              throw Hx.addToError(Kx)
            }
            return !1 !== rx && Hx.walk && (rx = Hx.walk(xx)), rx
          }))
        }
        walkAtRules(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("atrule" === Ox.type && xx.test(Ox.name)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("atrule" === Ox.type && Ox.name === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("atrule" === xx.type) return Hx(xx, Ox)
          })))
        }
        walkComments(xx) {
          return this.walk(((Hx, Ox) => {
            if ("comment" === Hx.type) return xx(Hx, Ox)
          }))
        }
        walkDecls(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("decl" === Ox.type && xx.test(Ox.prop)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("decl" === Ox.type && Ox.prop === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("decl" === xx.type) return Hx(xx, Ox)
          })))
        }
        walkRules(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("rule" === Ox.type && xx.test(Ox.selector)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("rule" === Ox.type && Ox.selector === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("rule" === xx.type) return Hx(xx, Ox)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ox.registerParse = Hx => {
        xx = Hx
      }, ox.registerRule = xx => {
        Hx = xx
      }, ox.registerAtRule = xx => {
        Ox = xx
      }, ox.registerRoot = xx => {
        rx = xx
      }, UH = ox, ox.default = ox, ox.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, Ox.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, Hx.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, cx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, Jx.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, rx.prototype), xx[hx] = !0, xx.nodes && xx.nodes.forEach((xx => {
          ox.rebuild(xx)
        }))
      }, UH
    }

    function nO() {
      if (VH) return LH;
      VH = 1;
      let xx, Hx, Ox = sO();
      class rx extends Ox {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Hx, this, Ox).stringify()
        }
      }
      return rx.registerLazyResult = Hx => {
        xx = Hx
      }, rx.registerProcessor = xx => {
        Hx = xx
      }, LH = rx, rx.default = rx, LH
    }

    function lO() {
      if (BH) return wH;
      BH = 1;
      let xx = {};
      return wH = function(Hx) {
        xx[Hx] || (xx[Hx] = !0, "undefined" !== typeof console && console.warn && console.warn(Hx))
      }
    }

    function eO() {
      if (gH) return ZH;
      gH = 1;
      class xx {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, Hx.node && Hx.node.source) {
            let xx = Hx.node.rangeBy(Hx);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let Ox in Hx) this[Ox] = Hx[Ox]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return ZH = xx, xx.default = xx, ZH
    }

    function pO() {
      if (kH) return CH;
      kH = 1;
      let xx = eO();
      class Hx {
        constructor(xx, Hx, Ox) {
          this.processor = xx, this.messages = [], this.root = Hx, this.opts = Ox, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ox.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ox.plugin = this.lastPlugin.postcssPlugin);
          let rx = new xx(Hx, Ox);
          return this.messages.push(rx), rx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return CH = Hx, Hx.default = Hx, CH
    }

    function EO() {
      if (HO) return xO;
      HO = 1;
      let xx = sO();
      class Hx extends xx {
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
      return xO = Hx, Hx.default = Hx, xx.registerAtRule(Hx), xO
    }

    function RO() {
      if (rO) return OO;
      rO = 1;
      let xx, Hx, Ox = sO();
      class rx extends Ox {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, Hx, Ox) {
          let rx = super.normalize(xx);
          if (Hx)
            if ("prepend" === Ox) this.nodes.length > 1 ? Hx.raws.before = this.nodes[1].raws.before : delete Hx.raws.before;
            else if (this.first !== Hx)
            for (let Kx of rx) Kx.raws.before = Hx.raws.before;
          return rx
        }
        removeChild(xx, Hx) {
          let Ox = this.index(xx);
          return !Hx && 0 === Ox && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ox].raws.before), super.removeChild(xx)
        }
        toResult() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Hx, this, Ox).stringify()
        }
      }
      return rx.registerLazyResult = Hx => {
        xx = Hx
      }, rx.registerProcessor = xx => {
        Hx = xx
      }, OO = rx, rx.default = rx, Ox.registerRoot(rx), OO
    }

    function UO() {
      if (hO) return KO;
      hO = 1;
      let xx = {
        comma: Hx => xx.split(Hx, [","], !0),
        space: Hx => xx.split(Hx, [" ", "\n", "\t"]),
        split(xx, Hx, Ox) {
          let rx = [],
            Kx = "",
            hx = !1,
            cx = 0,
            Jx = !1,
            tx = "",
            Sx = !1;
          for (let Dx of xx) Sx ? Sx = !1 : "\\" === Dx ? Sx = !0 : Jx ? Dx === tx && (Jx = !1) : '"' === Dx || "'" === Dx ? (Jx = !0, tx = Dx) : "(" === Dx ? cx += 1 : ")" === Dx ? cx > 0 && (cx -= 1) : 0 === cx && Hx.includes(Dx) && (hx = !0), hx ? ("" !== Kx && rx.push(Kx.trim()), Kx = "", hx = !1) : Kx += Dx;
          return (Ox || "" !== Kx) && rx.push(Kx.trim()), rx
        }
      };
      return KO = xx, xx.default = xx, KO
    }

    function qO() {
      if (JO) return cO;
      JO = 1;
      let xx = sO(),
        Hx = UO();
      class Ox extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Hx.comma(this.selector)
        }
        set selectors(xx) {
          let Hx = this.selector ? this.selector.match(/,\s*/) : null,
            Ox = Hx ? Hx[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(Ox)
        }
      }
      return cO = Ox, Ox.default = Ox, xx.registerRule(Ox), cO
    }

    function LO() {
      if (SO) return tO;
      SO = 1;
      let xx = dO(),
        Hx = function() {
          if (vH) return yH;
          vH = 1;
          const xx = "'".charCodeAt(0),
            Hx = '"'.charCodeAt(0),
            Ox = "\\".charCodeAt(0),
            rx = "/".charCodeAt(0),
            Kx = "\n".charCodeAt(0),
            hx = " ".charCodeAt(0),
            cx = "\f".charCodeAt(0),
            Jx = "\t".charCodeAt(0),
            tx = "\r".charCodeAt(0),
            Sx = "[".charCodeAt(0),
            Dx = "]".charCodeAt(0),
            ox = "(".charCodeAt(0),
            ix = ")".charCodeAt(0),
            Xx = "{".charCodeAt(0),
            Ix = "}".charCodeAt(0),
            jx = ";".charCodeAt(0),
            Nx = "*".charCodeAt(0),
            Ax = ":".charCodeAt(0),
            fx = "@".charCodeAt(0),
            Tx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ax = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Px = /.[\r\n"'(/\\]/,
            zx = /[\da-f]/i;
          return yH = function(Wx) {
            let Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              lx = Wx.css.valueOf(),
              ex = nx.ignoreErrors,
              px = lx.length,
              Ex = 0,
              Rx = [],
              Ux = [];

            function qx(xx) {
              throw Wx.error("Unclosed " + xx, Ex)
            }
            return {
              back: function(xx) {
                Ux.push(xx)
              },
              endOfFile: function() {
                return 0 === Ux.length && Ex >= px
              },
              nextToken: function(Wx) {
                if (Ux.length) return Ux.pop();
                if (Ex >= px) return;
                let nx = !!Wx && Wx.ignoreUnclosed;
                switch (Yx = lx.charCodeAt(Ex), Yx) {
                  case Kx:
                  case hx:
                  case Jx:
                  case tx:
                  case cx:
                    Fx = Ex;
                    do {
                      Fx += 1, Yx = lx.charCodeAt(Fx)
                    } while (Yx === hx || Yx === Kx || Yx === Jx || Yx === tx || Yx === cx);
                    sx = ["space", lx.slice(Ex, Fx)], Ex = Fx - 1;
                    break;
                  case Sx:
                  case Dx:
                  case Xx:
                  case Ix:
                  case Ax:
                  case jx:
                  case ix: {
                    let xx = String.fromCharCode(Yx);
                    sx = [xx, xx, Ex];
                    break
                  }
                  case ox:
                    if (Qx = Rx.length ? Rx.pop()[1] : "", mx = lx.charCodeAt(Ex + 1), "url" === Qx && mx !== xx && mx !== Hx && mx !== hx && mx !== Kx && mx !== Jx && mx !== cx && mx !== tx) {
                      Fx = Ex;
                      do {
                        if (bx = !1, Fx = lx.indexOf(")", Fx + 1), -1 === Fx) {
                          if (ex || nx) {
                            Fx = Ex;
                            break
                          }
                          qx("bracket")
                        }
                        for (Mx = Fx; lx.charCodeAt(Mx - 1) === Ox;) Mx -= 1, bx = !bx
                      } while (bx);
                      sx = ["brackets", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx
                    } else Fx = lx.indexOf(")", Ex + 1), dx = lx.slice(Ex, Fx + 1), -1 === Fx || Px.test(dx) ? sx = ["(", "(", Ex] : (sx = ["brackets", dx, Ex, Fx], Ex = Fx);
                    break;
                  case xx:
                  case Hx:
                    ux = Yx === xx ? "'" : '"', Fx = Ex;
                    do {
                      if (bx = !1, Fx = lx.indexOf(ux, Fx + 1), -1 === Fx) {
                        if (ex || nx) {
                          Fx = Ex + 1;
                          break
                        }
                        qx("string")
                      }
                      for (Mx = Fx; lx.charCodeAt(Mx - 1) === Ox;) Mx -= 1, bx = !bx
                    } while (bx);
                    sx = ["string", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  case fx:
                    Tx.lastIndex = Ex + 1, Tx.test(lx), Fx = 0 === Tx.lastIndex ? lx.length - 1 : Tx.lastIndex - 2, sx = ["at-word", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  case Ox:
                    for (Fx = Ex, Gx = !0; lx.charCodeAt(Fx + 1) === Ox;) Fx += 1, Gx = !Gx;
                    if (Yx = lx.charCodeAt(Fx + 1), Gx && Yx !== rx && Yx !== hx && Yx !== Kx && Yx !== Jx && Yx !== tx && Yx !== cx && (Fx += 1, zx.test(lx.charAt(Fx)))) {
                      for (; zx.test(lx.charAt(Fx + 1));) Fx += 1;
                      lx.charCodeAt(Fx + 1) === hx && (Fx += 1)
                    }
                    sx = ["word", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  default:
                    Yx === rx && lx.charCodeAt(Ex + 1) === Nx ? (Fx = lx.indexOf("*/", Ex + 2) + 1, 0 === Fx && (ex || nx ? Fx = lx.length : qx("comment")), sx = ["comment", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx) : (ax.lastIndex = Ex + 1, ax.test(lx), Fx = 0 === ax.lastIndex ? lx.length - 1 : ax.lastIndex - 2, sx = ["word", lx.slice(Ex, Fx + 1), Ex, Fx], Rx.push(sx), Ex = Fx)
                }
                return Ex++, sx
              },
              position: function() {
                return Ex
              }
            }
          }, yH
        }(),
        Ox = mO(),
        rx = EO(),
        Kx = RO(),
        hx = qO();
      const cx = {
        empty: !0,
        space: !0
      };
      return tO = class {
        constructor(xx) {
          this.input = xx, this.root = new Kx, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let Hx, Ox, Kx, hx = new rx;
          hx.name = xx[1].slice(1), "" === hx.name && this.unnamedAtrule(hx, xx), this.init(hx, xx[2]);
          let cx = !1,
            Jx = !1,
            tx = [],
            Sx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Hx = (xx = this.tokenizer.nextToken())[0], "(" === Hx || "[" === Hx ? Sx.push("(" === Hx ? ")" : "]") : "{" === Hx && Sx.length > 0 ? Sx.push("}") : Hx === Sx[Sx.length - 1] && Sx.pop(), 0 === Sx.length) {
              if (";" === Hx) {
                hx.source.end = this.fW(xx[2]), hx.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Hx) {
                Jx = !0;
                break
              }
              if ("}" === Hx) {
                if (tx.length > 0) {
                  for (Kx = tx.length - 1, Ox = tx[Kx]; Ox && "space" === Ox[0];) Ox = tx[--Kx];
                  Ox && (hx.source.end = this.fW(Ox[3] || Ox[2]), hx.source.end.offset++)
                }
                this.end(xx);
                break
              }
              tx.push(xx)
            } else tx.push(xx);
            if (this.tokenizer.endOfFile()) {
              cx = !0;
              break
            }
          }
          hx.raws.between = this.spacesAndCommentsFromEnd(tx), tx.length ? (hx.raws.afterName = this.spacesAndCommentsFromStart(tx), this.raw(hx, "params", tx), cx && (xx = tx[tx.length - 1], hx.source.end = this.fW(xx[3] || xx[2]), hx.source.end.offset++, this.spaces = hx.raws.between, hx.raws.between = "")) : (hx.raws.afterName = "", hx.params = ""), Jx && (hx.nodes = [], this.current = hx)
        }
        checkMissedSemicolon(xx) {
          let Hx = this.colon(xx);
          if (!1 === Hx) return;
          let Ox, rx = 0;
          for (let Kx = Hx - 1; Kx >= 0 && (Ox = xx[Kx], "space" === Ox[0] || (rx += 1, 2 !== rx)); Kx--);
          throw this.input.error("Missed semicolon", "word" === Ox[0] ? Ox[3] + 1 : Ox[2])
        }
        colon(xx) {
          let Hx, Ox, rx, Kx = 0;
          for (let [hx, cx] of xx.entries()) {
            if (Hx = cx, Ox = Hx[0], "(" === Ox && (Kx += 1), ")" === Ox && (Kx -= 1), 0 === Kx && ":" === Ox) {
              if (rx) {
                if ("word" === rx[0] && "progid" === rx[1]) continue;
                return hx
              }
              this.doubleColon(Hx)
            }
            rx = Hx
          }
          return !1
        }
        comment(xx) {
          let Hx = new Ox;
          this.init(Hx, xx[2]), Hx.source.end = this.fW(xx[3] || xx[2]), Hx.source.end.offset++;
          let rx = xx[1].slice(2, -2);
          if (/^\s*$/.test(rx)) Hx.text = "", Hx.raws.left = rx, Hx.raws.right = "";
          else {
            let xx = rx.match(/^(\s*)([^]*\S)(\s*)$/);
            Hx.text = xx[2], Hx.raws.left = xx[1], Hx.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Hx(this.input)
        }
        decl(Hx, Ox) {
          let rx = new xx;
          this.init(rx, Hx[0][2]);
          let Kx, hx = Hx[Hx.length - 1];
          for (";" === hx[0] && (this.semicolon = !0, Hx.pop()), rx.source.end = this.fW(hx[3] || hx[2] || function(xx) {
              for (let Hx = xx.length - 1; Hx >= 0; Hx--) {
                let Ox = xx[Hx],
                  rx = Ox[3] || Ox[2];
                if (rx) return rx
              }
            }(Hx)), rx.source.end.offset++;
            "word" !== Hx[0][0];) 1 === Hx.length && this.unknownWord(Hx), rx.raws.before += Hx.shift()[1];
          for (rx.source.start = this.fW(Hx[0][2]), rx.prop = ""; Hx.length;) {
            let xx = Hx[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            rx.prop += Hx.shift()[1]
          }
          for (rx.raws.between = ""; Hx.length;) {
            if (Kx = Hx.shift(), ":" === Kx[0]) {
              rx.raws.between += Kx[1];
              break
            }
            "word" === Kx[0] && /\w/.test(Kx[1]) && this.unknownWord([Kx]), rx.raws.between += Kx[1]
          }
          "_" !== rx.prop[0] && "*" !== rx.prop[0] || (rx.raws.before += rx.prop[0], rx.prop = rx.prop.slice(1));
          let cx, Jx = [];
          for (; Hx.length && (cx = Hx[0][0], "space" === cx || "comment" === cx);) Jx.push(Hx.shift());
          this.precheckMissedSemicolon(Hx);
          for (let xx = Hx.length - 1; xx >= 0; xx--) {
            if (Kx = Hx[xx], "!important" === Kx[1].toLowerCase()) {
              rx.important = !0;
              let Ox = this.stringFrom(Hx, xx);
              Ox = this.spacesFromEnd(Hx) + Ox, " !important" !== Ox && (rx.raws.important = Ox);
              break
            }
            if ("important" === Kx[1].toLowerCase()) {
              let Ox = Hx.slice(0),
                Kx = "";
              for (let Hx = xx; Hx > 0; Hx--) {
                let xx = Ox[Hx][0];
                if (0 === Kx.trim().indexOf("!") && "space" !== xx) break;
                Kx = Ox.pop()[1] + Kx
              }
              0 === Kx.trim().indexOf("!") && (rx.important = !0, rx.raws.important = Kx, Hx = Ox)
            }
            if ("space" !== Kx[0] && "comment" !== Kx[0]) break
          }
          Hx.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (rx.raws.between += Jx.map((xx => xx[1])).join(""), Jx = []), this.raw(rx, "value", Jx.concat(Hx), Ox), rx.value.includes(":") && !Ox && this.checkMissedSemicolon(Hx)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let Hx = new hx;
          this.init(Hx, xx[2]), Hx.selector = "", Hx.raws.between = "", this.current = Hx
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.fW(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.fW(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        fW(xx) {
          let Hx = this.input.fromOffset(xx);
          return {
            column: Hx.col,
            line: Hx.line,
            offset: xx
          }
        }
        init(xx, Hx) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.fW(Hx)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let Hx = !1,
            Ox = null,
            rx = !1,
            Kx = null,
            hx = [],
            cx = xx[1].startsWith("--"),
            Jx = [],
            tx = xx;
          for (; tx;) {
            if (Ox = tx[0], Jx.push(tx), "(" === Ox || "[" === Ox) Kx || (Kx = tx), hx.push("(" === Ox ? ")" : "]");
            else if (cx && rx && "{" === Ox) Kx || (Kx = tx), hx.push("}");
            else if (0 === hx.length) {
              if (";" === Ox) {
                if (rx) return void this.decl(Jx, cx);
                break
              }
              if ("{" === Ox) return void this.rule(Jx);
              if ("}" === Ox) {
                this.tokenizer.back(Jx.pop()), Hx = !0;
                break
              }
              ":" === Ox && (rx = !0)
            } else Ox === hx[hx.length - 1] && (hx.pop(), 0 === hx.length && (Kx = null));
            tx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Hx = !0), hx.length > 0 && this.unclosedBracket(Kx), Hx && rx) {
            if (!cx)
              for (; Jx.length && (tx = Jx[Jx.length - 1][0], "space" === tx || "comment" === tx);) this.tokenizer.back(Jx.pop());
            this.decl(Jx, cx)
          } else this.unknownWord(Jx)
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
        raw(xx, Hx, Ox, rx) {
          let Kx, hx, Jx, tx, Sx = Ox.length,
            Dx = "",
            ox = !0;
          for (let ix = 0; ix < Sx; ix += 1) Kx = Ox[ix], hx = Kx[0], "space" !== hx || ix !== Sx - 1 || rx ? "comment" === hx ? (tx = Ox[ix - 1] ? Ox[ix - 1][0] : "empty", Jx = Ox[ix + 1] ? Ox[ix + 1][0] : "empty", cx[tx] || cx[Jx] || "," === Dx.slice(-1) ? ox = !1 : Dx += Kx[1]) : Dx += Kx[1] : ox = !1;
          if (!ox) {
            let rx = Ox.reduce(((xx, Hx) => xx + Hx[1]), "");
            xx.raws[Hx] = {
              raw: rx,
              value: Dx
            }
          }
          xx[Hx] = Dx
        }
        rule(xx) {
          xx.pop();
          let Hx = new hx;
          this.init(Hx, xx[0][2]), Hx.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(Hx, "selector", xx), this.current = Hx
        }
        spacesAndCommentsFromEnd(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[xx.length - 1][0], "space" === Hx || "comment" === Hx);) Ox = xx.pop()[1] + Ox;
          return Ox
        }
        spacesAndCommentsFromStart(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[0][0], "space" === Hx || "comment" === Hx);) Ox += xx.shift()[1];
          return Ox
        }
        spacesFromEnd(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[xx.length - 1][0], "space" === Hx);) Ox = xx.pop()[1] + Ox;
          return Ox
        }
        stringFrom(xx, Hx) {
          let Ox = "";
          for (let rx = Hx; rx < xx.length; rx++) Ox += xx[rx][1];
          return xx.splice(Hx, xx.length - Hx), Ox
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
        unnamedAtrule(xx, Hx) {
          throw this.input.error("At-rule without name", {
            offset: Hx[2]
          }, {
            offset: Hx[2] + Hx[1].length
          })
        }
      }
    }

    function VO() {
      if (oO) return DO;
      oO = 1;
      let xx = sO(),
        Hx = LO(),
        Ox = MO();

      function rx(xx, rx) {
        let Kx = new Ox(xx, rx),
          hx = new Hx(Kx);
        try {
          hx.parse()
        } catch (cx) {
          throw cx
        }
        return hx.root
      }
      return DO = rx, rx.default = rx, xx.registerParse(rx), DO
    }

    function wO() {
      if (XO) return iO;
      XO = 1;
      let {
        isClean: xx,
        my: Hx
      } = WO(), Ox = QO(), rx = FO(), Kx = sO(), hx = nO(), cx = (lO(), pO()), Jx = VO(), tx = RO();
      const Sx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Dx = {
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
        ox = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ix(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function Xx(xx) {
        let Hx = !1,
          Ox = Sx[xx.type];
        return "decl" === xx.type ? Hx = xx.prop.toLowerCase() : "atrule" === xx.type && (Hx = xx.name.toLowerCase()), Hx && xx.append ? [Ox, Ox + "-" + Hx, 0, Ox + "Exit", Ox + "Exit-" + Hx] : Hx ? [Ox, Ox + "-" + Hx, Ox + "Exit", Ox + "Exit-" + Hx] : xx.append ? [Ox, 0, Ox + "Exit"] : [Ox, Ox + "Exit"]
      }

      function Ix(xx) {
        let Hx;
        return Hx = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : Xx(xx), {
          eventIndex: 0,
          events: Hx,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jx(Hx) {
        return Hx[xx] = !1, Hx.nodes && Hx.nodes.forEach((xx => jx(xx))), Hx
      }
      let Nx = {};
      class Ax {
        constructor(xx, Ox, rx) {
          let hx;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ox || null === Ox || "root" !== Ox.type && "document" !== Ox.type)
            if (Ox instanceof Ax || Ox instanceof cx) hx = jx(Ox.root), Ox.map && ("undefined" === typeof rx.map && (rx.map = {}), rx.map.inline || (rx.map.inline = !1), rx.map.prev = Ox.map);
            else {
              let xx = Jx;
              rx.syntax && (xx = rx.syntax.parse), rx.parser && (xx = rx.parser), xx.parse && (xx = xx.parse);
              try {
                hx = xx(Ox, rx)
              } catch (tx) {
                this.processed = !0, this.error = tx
              }
              hx && !hx[Hx] && Kx.rebuild(hx)
            }
          else hx = jx(Ox);
          this.result = new cx(xx, hx, rx), this.helpers = {
            ...Nx,
            postcss: Nx,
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
        handleError(xx, Hx) {
          let Ox = this.result.lastPlugin;
          try {
            Hx && Hx.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? Ox.postcssVersion : (xx.plugin = Ox.postcssPlugin, xx.setMessage())
          } catch (rx) {
            console && console.error && console.error(rx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, Hx, Ox) => {
            this.listeners[Hx] || (this.listeners[Hx] = []), this.listeners[Hx].push([xx, Ox])
          };
          for (let Hx of this.plugins)
            if ("object" === typeof Hx)
              for (let Ox in Hx) {
                if (!Dx[Ox] && /^[A-Z]/.test(Ox)) throw new Error(`Unknown event ${Ox} in ${Hx.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ox[Ox])
                  if ("object" === typeof Hx[Ox])
                    for (let rx in Hx[Ox]) xx(Hx, "*" === rx ? Ox : Ox + "-" + rx.toLowerCase(), Hx[Ox][rx]);
                  else "function" === typeof Hx[Ox] && xx(Hx, Ox, Hx[Ox])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let Ox = this.plugins[xx],
              rx = this.runOnRoot(Ox);
            if (ix(rx)) try {
              await rx
            } catch (Hx) {
              throw this.handleError(Hx)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hx = this.result.root;
            for (; !Hx[xx];) {
              Hx[xx] = !0;
              let rx = [Ix(Hx)];
              for (; rx.length > 0;) {
                let xx = this.visitTick(rx);
                if (ix(xx)) try {
                  await xx
                } catch (Ox) {
                  let xx = rx[rx.length - 1].node;
                  throw this.handleError(Ox, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, rx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === Hx.type) {
                    let xx = Hx.nodes.map((xx => rx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await rx(Hx, this.helpers)
                } catch (Ox) {
                  throw this.handleError(Ox)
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
                let Hx = this.result.root.nodes.map((Hx => xx.Once(Hx, this.helpers)));
                return ix(Hx[0]) ? Promise.all(Hx) : Hx
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (Hx) {
            throw this.handleError(Hx)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            Hx = rx;
          xx.syntax && (Hx = xx.syntax.stringify), xx.stringifier && (Hx = xx.stringifier), Hx.stringify && (Hx = Hx.stringify);
          let Kx = new Ox(Hx, this.result.root, this.result.opts).generate();
          return this.result.css = Kx[0], this.result.map = Kx[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (ix(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hx = this.result.root;
            for (; !Hx[xx];) Hx[xx] = !0, this.walkSync(Hx);
            if (this.listeners.OnceExit)
              if ("document" === Hx.type)
                for (let xx of Hx.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, Hx)
          }
          return this.result
        }
        then(xx, Hx) {
          return this.async().then(xx, Hx)
        }
        toString() {
          return this.css
        }
        visitSync(xx, Hx) {
          for (let [rx, Kx] of xx) {
            let xx;
            this.result.lastPlugin = rx;
            try {
              xx = Kx(Hx, this.helpers)
            } catch (Ox) {
              throw this.handleError(Ox, Hx.proxyOf)
            }
            if ("root" !== Hx.type && "document" !== Hx.type && !Hx.parent) return !0;
            if (ix(xx)) throw this.getAsyncError()
          }
        }
        visitTick(Hx) {
          let Ox = Hx[Hx.length - 1],
            {
              node: rx,
              visitors: Kx
            } = Ox;
          if ("root" !== rx.type && "document" !== rx.type && !rx.parent) return void Hx.pop();
          if (Kx.length > 0 && Ox.visitorIndex < Kx.length) {
            let [xx, Hx] = Kx[Ox.visitorIndex];
            Ox.visitorIndex += 1, Ox.visitorIndex === Kx.length && (Ox.visitors = [], Ox.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return Hx(rx.toProxy(), this.helpers)
            } catch (cx) {
              throw this.handleError(cx, rx)
            }
          }
          if (0 !== Ox.iterator) {
            let Kx, hx = Ox.iterator;
            for (; Kx = rx.nodes[rx.indexes[hx]];)
              if (rx.indexes[hx] += 1, !Kx[xx]) return Kx[xx] = !0, void Hx.push(Ix(Kx));
            Ox.iterator = 0, delete rx.indexes[hx]
          }
          let hx = Ox.events;
          for (; Ox.eventIndex < hx.length;) {
            let Hx = hx[Ox.eventIndex];
            if (Ox.eventIndex += 1, 0 === Hx) return void(rx.nodes && rx.nodes.length && (rx[xx] = !0, Ox.iterator = rx.getIterator()));
            if (this.listeners[Hx]) return void(Ox.visitors = this.listeners[Hx])
          }
          Hx.pop()
        }
        walkSync(Hx) {
          Hx[xx] = !0;
          let Ox = Xx(Hx);
          for (let rx of Ox)
            if (0 === rx) Hx.nodes && Hx.each((Hx => {
              Hx[xx] || this.walkSync(Hx)
            }));
            else {
              let xx = this.listeners[rx];
              if (xx && this.visitSync(xx, Hx.toProxy())) return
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
      return Ax.registerPostcss = xx => {
        Nx = xx
      }, iO = Ax, Ax.default = Ax, tx.registerLazyResult(Ax), hx.registerLazyResult(Ax), iO
    }

    function BO() {
      if (AO) return NO;
      AO = 1;
      let xx = function() {
          if (jO) return IO;
          jO = 1;
          let xx = QO(),
            Hx = FO(),
            Ox = (lO(), VO());
          const rx = pO();
          class Kx {
            constructor(Ox, Kx, hx) {
              let cx;
              Kx = Kx.toString(), this.stringified = !1, this._processor = Ox, this._css = Kx, this._opts = hx, this._map = void 0;
              let Jx = Hx;
              this.result = new rx(this._processor, cx, this._opts), this.result.css = Kx;
              let tx = this;
              Object.defineProperty(this.result, "root", {
                get: () => tx.root
              });
              let Sx = new xx(Jx, cx, this._opts, Kx);
              if (Sx.isMap()) {
                let [xx, Hx] = Sx.generate();
                xx && (this.result.css = xx), Hx && (this.result.map = Hx)
              } else Sx.clearAnnotation(), this.result.css = Sx.css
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
            then(xx, Hx) {
              return this.async().then(xx, Hx)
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
              let xx, Hx = Ox;
              try {
                xx = Hx(this._css, this._opts)
              } catch (rx) {
                this.error = rx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return IO = Kx, Kx.default = Kx, IO
        }(),
        Hx = wO(),
        Ox = nO(),
        rx = RO();
      class Kx {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let Hx = [];
          for (let Ox of xx)
            if (!0 === Ox.postcss ? Ox = Ox() : Ox.postcss && (Ox = Ox.postcss), "object" === typeof Ox && Array.isArray(Ox.plugins)) Hx = Hx.concat(Ox.plugins);
            else if ("object" === typeof Ox && Ox.postcssPlugin) Hx.push(Ox);
          else if ("function" === typeof Ox) Hx.push(Ox);
          else {
            if ("object" !== typeof Ox || !Ox.parse && !Ox.stringify) throw new Error(Ox + " is not a PostCSS plugin")
          }
          return Hx
        }
        process(Ox) {
          let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || rx.parser || rx.stringifier || rx.syntax ? new Hx(this, Ox, rx) : new xx(this, Ox, rx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return NO = Kx, Kx.default = Kx, rx.registerProcessor(Kx), Ox.registerProcessor(Kx), NO
    }
    const ZO = iH(function() {
      if (PO) return aO;
      PO = 1;
      let xx = aH(),
        Hx = dO(),
        Ox = wO(),
        rx = sO(),
        Kx = BO(),
        hx = FO(),
        cx = function() {
          if (TO) return fO;
          TO = 1;
          let xx = dO(),
            Hx = bO(),
            Ox = mO(),
            rx = EO(),
            Kx = MO(),
            hx = RO(),
            cx = qO();

          function Jx(tx, Sx) {
            if (Array.isArray(tx)) return tx.map((xx => Jx(xx)));
            let {
              inputs: Dx,
              ...ox
            } = tx;
            if (Dx) {
              Sx = [];
              for (let xx of Dx) {
                let Ox = {
                  ...xx,
                  __proto__: Kx.prototype
                };
                Ox.map && (Ox.map = {
                  ...Ox.map,
                  __proto__: Hx.prototype
                }), Sx.push(Ox)
              }
            }
            if (ox.nodes && (ox.nodes = tx.nodes.map((xx => Jx(xx, Sx)))), ox.source) {
              let {
                inputId: xx,
                ...Hx
              } = ox.source;
              ox.source = Hx, null != xx && (ox.source.input = Sx[xx])
            }
            if ("root" === ox.type) return new hx(ox);
            if ("decl" === ox.type) return new xx(ox);
            if ("rule" === ox.type) return new cx(ox);
            if ("comment" === ox.type) return new Ox(ox);
            if ("atrule" === ox.type) return new rx(ox);
            throw new Error("Unknown node type: " + tx.type)
          }
          return fO = Jx, Jx.default = Jx, fO
        }(),
        Jx = nO(),
        tx = eO(),
        Sx = mO(),
        Dx = EO(),
        ox = pO(),
        ix = MO(),
        Xx = VO(),
        Ix = UO(),
        jx = qO(),
        Nx = RO(),
        Ax = uO();

      function fx() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return 1 === Hx.length && Array.isArray(Hx[0]) && (Hx = Hx[0]), new Kx(Hx)
      }
      return fx.plugin = function(xx, Hx) {
        let Ox, rx = !1;

        function hx() {
          console && console.warn && !rx && (rx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Ox = Hx(...arguments);
          return Ox.postcssPlugin = xx, Ox.postcssVersion = (new Kx).version, Ox
        }
        return Object.defineProperty(hx, "postcss", {
          get: () => (Ox || (Ox = hx()), Ox)
        }), hx.process = function(xx, Hx, Ox) {
          return fx([hx(Ox)]).process(xx, Hx)
        }, hx
      }, fx.stringify = hx, fx.parse = Xx, fx.fromJSON = cx, fx.list = Ix, fx.comment = xx => new Sx(xx), fx.atRule = xx => new Dx(xx), fx.decl = xx => new Hx(xx), fx.rule = xx => new jx(xx), fx.root = xx => new Nx(xx), fx.document = xx => new Jx(xx), fx.CssSyntaxError = xx, fx.Declaration = Hx, fx.Iw = rx, fx.Processor = Kx, fx.Document = Jx, fx.Comment = Sx, fx.Warning = tx, fx.AtRule = Dx, fx.Result = ox, fx.Input = ix, fx.Rule = jx, fx.Root = Nx, fx.Node = Ax, Ox.registerPostcss(fx), aO = fx, fx.default = fx, aO
    }());
    ZO.stringify, ZO.fromJSON, ZO.plugin, ZO.parse, ZO.list, ZO.document, ZO.comment, ZO.atRule, ZO.rule, ZO.decl, ZO.root, ZO.CssSyntaxError, ZO.Declaration, ZO.Iw, ZO.Processor, ZO.Document, ZO.Comment, ZO.Warning, ZO.AtRule, ZO.Result, ZO.Input, ZO.Rule, ZO.Root, ZO.Node;
    const gO = {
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

    function CO(xx, Hx) {
      const Ox = null == Hx ? void 0 : Hx.stylesWithHoverClass.get(xx);
      if (Ox) return Ox;
      let rx = xx;
      try {
        rx = ZO([DH, oH]).process(xx).css
      } catch (Kx) {
        console.warn("Failed to adapt css for replay", Kx)
      }
      return null == Hx || Hx.stylesWithHoverClass.set(xx, rx), rx
    }

    function kO() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const yO = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      vO = new WeakSet;

    function xr(xx) {
      if (xx.UNSAFE_allowUnprotectedRebuild) return;
      const Hx = xx.doc.defaultView;
      if (Hx && (!vO.has(xx.doc) || ! function(xx) {
          if (!xx || "IFRAME" !== xx.tagName) return !1;
          if (!("sandbox" in xx)) return !1;
          const Hx = Array.from(xx.sandbox);
          return 1 === Hx.length && "allow-same-origin" === Hx[0]
        }(Hx.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function Hr(xx, Hx, Ox, rx) {
      const {
        doc: Kx,
        hackCss: hx,
        cache: cx
      } = rx;
      xx.childNodes.length ? function(xx, Hx, Ox, rx) {
        const Kx = [];
        for (const Dx of xx.childNodes) Dx.type === tx.Text && Kx.push(Dx);
        const hx = Hx.split("/* rr_split */");
        for (; hx.length > 1 && hx.length > Kx.length;) hx.splice(-2, 2, hx.slice(-2).join(""));
        let cx = "";
        Ox && (cx = CO(hx.join(""), rx));
        let Jx = 0,
          Sx = -1;
        for (let tx = 0; tx < Kx.length && tx !== hx.length; tx++) {
          const xx = Kx[tx];
          let Hx = hx[tx];
          const rx = tx < hx.length - 1 ? hx[tx + 1] : null;
          if (Ox && rx) {
            let xx = Jx,
              Ox = rx.length;
            Ox = Math.min(Ox, 30);
            let Kx = !1;
            for (; Ox > 2; Ox--) {
              const Hx = rx.substring(0, Ox),
                hx = cx.substring(Jx).indexOf(Hx);
              if (Kx = -1 !== hx, Kx) {
                xx += hx;
                break
              }
            }
            Kx || (xx += Hx.length), Hx = cx.substring(Jx, xx), Jx = xx
          } else Ox && (Hx = cx.substring(Jx)); - 1 !== Sx && (Hx = Hx.substring(Sx)), rx && (-1 !== Sx || Hx.endsWith("0p") && rx.startsWith("x")) && (Sx = rx.indexOf("}"), -1 !== Sx && (Sx += 1, Hx += rx.substring(0, Sx))), xx.textContent = Hx
        }
      }(xx, Ox, hx, cx) : (hx && (Ox = CO(Ox, cx)), Hx.appendChild(Kx.createTextNode(Ox)))
    }

    function Or(xx, Hx) {
      var Ox;
      const {
        doc: rx,
        hackCss: Kx,
        cache: hx
      } = Hx;
      switch (xx.type) {
        case tx.Document:
          return rx.implementation.createDocument(null, "", null);
        case tx.DocumentType:
          return rx.implementation.createDocumentType(xx.name || "html", xx.publicId, xx.systemId);
        case tx.Element: {
          const Kx = function(xx) {
            let Hx = gO[xx.tagName] ? gO[xx.tagName] : xx.tagName;
            return "link" === Hx && xx.attributes._cssText && (Hx = "style"), Hx
          }(xx);
          let hx;
          xx.isSVG ? hx = rx.createElementNS("http://www.w3.org/2000/svg", Kx) : (xx.isCustom && (null == (Ox = rx.defaultView) ? void 0 : Ox.customElements) && !rx.defaultView.customElements.get(xx.tagName) && rx.defaultView.customElements.define(xx.tagName, class extends rx.defaultView.HTMLElement {}), hx = rx.createElement(Kx));
          const Jx = {};
          for (const Ox in xx.attributes) {
            if (!Object.prototype.hasOwnProperty.call(xx.attributes, Ox)) continue;
            let tx = xx.attributes[Ox];
            if (("option" !== Kx || "selected" !== Ox || !1 !== tx) && null !== tx)
              if (!0 === tx && (tx = ""), Ox.startsWith("rr_")) Jx[Ox] = tx;
              else {
                if ("string" !== typeof tx);
                else {
                  if ("style" === Kx && "_cssText" === Ox) {
                    Hr(xx, hx, tx, Hx);
                    continue
                  }
                  if ("textarea" === Kx && "value" === Ox) {
                    hx.appendChild(rx.createTextNode(tx)), xx.childNodes = [];
                    continue
                  }
                }
                try {
                  if (xx.isSVG && "xlink:href" === Ox) hx.setAttributeNS("http://www.w3.org/1999/xlink", Ox, tx.toString());
                  else if ("onload" === Ox || "onclick" === Ox || "onmouse" === Ox.substring(0, 7)) hx.setAttribute("_" + Ox, tx.toString());
                  else {
                    if ("meta" === Kx && "Content-Security-Policy" === xx.attributes["http-equiv"] && "content" === Ox) {
                      hx.setAttribute("csp-content", tx.toString());
                      continue
                    }
                    "link" === Kx && ("preload" === xx.attributes.rel && "script" === xx.attributes.as || "modulepreload" === xx.attributes.rel) || "link" === Kx && "prefetch" === xx.attributes.rel && "string" === typeof xx.attributes.href && "js" === Qx(xx.attributes.href) || ("img" === Kx && xx.attributes.srcset && xx.attributes.rr_dataURL ? hx.setAttribute("rrweb-original-srcset", xx.attributes.srcset) : hx.setAttribute(Ox, tx.toString()))
                  }
                } catch (cx) {}
              }
          }
          for (const Hx in Jx) {
            const Ox = Jx[Hx];
            if ("canvas" === Kx && "rr_dataURL" === Hx) {
              const xx = rx.createElement("img");
              xx.onload = () => {
                const Hx = hx.getContext("2d");
                Hx && Hx.drawImage(xx, 0, 0, xx.width, xx.height)
              }, xx.src = Ox.toString(), hx.RRNodeType && (hx.rr_dataURL = Ox.toString())
            } else if ("img" === Kx && "rr_dataURL" === Hx) {
              const Hx = hx;
              Hx.currentSrc.startsWith("data:") || (Hx.setAttribute("rrweb-original-src", xx.attributes.src), Hx.src = Ox.toString())
            }
            if ("rr_width" === Hx) hx.style.setProperty("width", Ox.toString());
            else if ("rr_height" === Hx) hx.style.setProperty("height", Ox.toString());
            else if ("rr_mediaCurrentTime" === Hx && "number" === typeof Ox) hx.currentTime = Ox;
            else if ("rr_mediaState" === Hx) switch (Ox) {
              case "played":
                hx.play().catch((xx => console.warn("media playback error", xx)));
                break;
              case "paused":
                hx.pause()
            } else "rr_mediaPlaybackRate" === Hx && "number" === typeof Ox ? hx.playbackRate = Ox : "rr_mediaMuted" === Hx && "boolean" === typeof Ox ? hx.muted = Ox : "rr_mediaLoop" === Hx && "boolean" === typeof Ox ? hx.loop = Ox : "rr_mediaVolume" === Hx && "number" === typeof Ox ? hx.volume = Ox : "rr_open_mode" === Hx && hx.setAttribute("rr_open_mode", Ox)
          }
          if (xx.isShadowHost)
            if (hx.shadowRoot)
              for (; hx.shadowRoot.firstChild;) hx.shadowRoot.removeChild(hx.shadowRoot.firstChild);
            else hx.attachShadow({
              mode: "open"
            });
          return "input" !== Kx && "textarea" !== Kx || hx.setAttribute("autocomplete", "off"), hx
        }
        case tx.Text:
          return xx.isStyle && Kx ? rx.createTextNode(CO(xx.textContent, hx)) : rx.createTextNode(xx.textContent);
        case tx.CDATA:
          return rx.createCDATASection(xx.textContent);
        case tx.Comment:
          return rx.createComment(xx.textContent);
        default:
          return null
      }
    }

    function rr(xx, Hx) {
      const {
        doc: Ox,
        mirror: rx,
        skipChild: Kx = !1,
        hackCss: hx = !0,
        afterAppend: cx,
        cache: Jx
      } = Hx;
      if (rx.has(xx.id)) {
        const Hx = rx.qKx(xx.id),
          Ox = rx.getMeta(Hx);
        if (Dx = xx, (Sx = Ox) && Dx && Sx.type === Dx.type && (Sx.type === tx.Document ? Sx.compatMode === Dx.compatMode : Sx.type === tx.DocumentType ? Sx.name === Dx.name && Sx.publicId === Dx.publicId && Sx.systemId === Dx.systemId : Sx.type === tx.Comment || Sx.type === tx.Text || Sx.type === tx.CDATA ? Sx.textContent === Dx.textContent : Sx.type === tx.Element && Sx.tagName === Dx.tagName && JSON.stringify(Sx.attributes) === JSON.stringify(Dx.attributes) && Sx.isSVG === Dx.isSVG && Sx.needBlock === Dx.needBlock)) return rx.qKx(xx.id)
      }
      var Sx, Dx;
      let ox = Or(xx, {
        doc: Ox,
        hackCss: hx,
        cache: Jx
      });
      if (!ox) return null;
      if (xx.rootId && rx.qKx(xx.rootId) !== Ox && rx.replace(xx.rootId, Ox), xx.type === tx.Document && (Ox.close(), Ox.open(), "BackCompat" === xx.compatMode && xx.childNodes && xx.childNodes[0].type !== tx.DocumentType && (xx.childNodes[0].type === tx.Element && "xmlns" in xx.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === xx.childNodes[0].attributes.xmlns ? Ox.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Ox.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), ox = Ox), rx.add(ox, xx), (xx.type === tx.Document || xx.type === tx.Element) && !Kx)
        for (const ix of xx.childNodes) {
          const Hx = rr(ix, {
            doc: Ox,
            mirror: rx,
            skipChild: !1,
            hackCss: hx,
            afterAppend: cx,
            cache: Jx
          });
          if (Hx) {
            if (ix.isShadow && ax(ox) && ox.shadowRoot) ox.shadowRoot.appendChild(Hx);
            else if (xx.type === tx.Document && ix.type == tx.Element) {
              const xx = Hx;
              let Ox = null;
              xx.childNodes.forEach((xx => {
                "BODY" === xx.nodeName && (Ox = xx)
              })), Ox ? (xx.removeChild(Ox), ox.appendChild(Hx), xx.appendChild(Ox)) : ox.appendChild(Hx)
            } else ox.appendChild(Hx);
            cx && cx(Hx, ix.id)
          } else console.warn("Failed to rebuild", ix)
        }
      return ox
    }

    function Kr(xx, Hx) {
      xr(Hx);
      const {
        doc: Ox,
        onVisit: rx,
        hackCss: Kx = !0,
        afterAppend: hx,
        cache: cx,
        mirror: Jx = new Fx
      } = Hx, Sx = rr(xx, {
        doc: Ox,
        mirror: Jx,
        skipChild: !1,
        hackCss: Kx,
        afterAppend: hx,
        cache: cx
      });
      return function(xx, Hx) {
        for (const rx of xx.getIds()) xx.has(rx) && (Ox = xx.qKx(rx), Hx(Ox));
        var Ox
      }(Jx, (xx => {
        rx && rx(xx),
          function(xx, Hx) {
            const Ox = Hx.getMeta(xx);
            if ((null == Ox ? void 0 : Ox.type) !== tx.Element) return;
            const rx = xx;
            for (const Kx in Ox.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Ox.attributes, Kx) || !Kx.startsWith("rr_")) continue;
              const xx = Ox.attributes[Kx];
              "rr_scrollLeft" === Kx && (rx.scrollLeft = xx), "rr_scrollTop" === Kx && (rx.scrollTop = xx)
            }
          }(xx, Jx)
      })), Sx
    }
    var hr = Object.defineProperty,
      cr = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? hr(xx, Hx, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ox
      }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox),
      Jr = Object.defineProperty,
      tr = (xx, Hx, Ox) => ((xx, Hx, Ox) => Hx in xx ? Jr(xx, Hx, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Ox
      }) : xx[Hx] = Ox)(xx, "symbol" !== typeof Hx ? Hx + "" : Hx, Ox);
    Date.now().toString();
    let Sr = class {
      constructor() {
        tr(this, "idNodeMap", new Map), tr(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Hx;
        if (!xx) return -1;
        return (null == (Hx = this.getMeta(xx)) ? void 0 : Hx.id) ?? -1
      }
      qKx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Hx = this.getId(xx);
        this.idNodeMap.delete(Hx), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Hx) {
        const Ox = Hx.id;
        this.idNodeMap.set(Ox, xx), this.nodeMetaMap.set(xx, Hx)
      }
      replace(xx, Hx) {
        const Ox = this.qKx(xx);
        if (Ox) {
          const xx = this.nodeMetaMap.get(Ox);
          xx && this.nodeMetaMap.set(Hx, xx)
        }
        this.idNodeMap.set(xx, Hx)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function Dr(xx) {
      return xx && xx.__esModule && Object.prototype.hasOwnProperty.call(xx, "default") ? xx.default : xx
    }

    function or(xx) {
      if (xx.__esModule) return xx;
      var Hx = xx.default;
      if ("function" == typeof Hx) {
        var Ox = function xx() {
          return this instanceof xx ? Reflect.construct(Hx, arguments, this.constructor) : Hx.apply(this, arguments)
        };
        Ox.prototype = Hx.prototype
      } else Ox = {};
      return Object.defineProperty(Ox, "__esModule", {
        value: !0
      }), Object.keys(xx).forEach((function(Hx) {
        var rx = Object.getOwnPropertyDescriptor(xx, Hx);
        Object.defineProperty(Ox, Hx, rx.get ? rx : {
          enumerable: !0,
          get: function() {
            return xx[Hx]
          }
        })
      })), Ox
    }
    var ir, Xr = {
      exports: {}
    };

    function Ir() {
      if (ir) return Xr.exports;
      ir = 1;
      var xx = String,
        Hx = function() {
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
      return Xr.exports = Hx(), Xr.exports.createColors = Hx, Xr.exports
    }
    const jr = or(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var Nr, Ar;

    function fr() {
      if (Ar) return Nr;
      Ar = 1;
      let xx = Ir(),
        Hx = jr;
      class Ox extends Error {
        constructor(xx, Hx, rx, Kx, hx, cx) {
          super(xx), this.name = "CssSyntaxError", this.reason = xx, hx && (this.file = hx), Kx && (this.source = Kx), cx && (this.plugin = cx), "undefined" !== typeof Hx && "undefined" !== typeof rx && ("number" === typeof Hx ? (this.line = Hx, this.column = rx) : (this.line = Hx.line, this.column = Hx.column, this.endLine = rx.line, this.endColumn = rx.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Ox)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Ox) {
          if (!this.source) return "";
          let rx = this.source;
          null == Ox && (Ox = xx.isColorSupported), Hx && Ox && (rx = Hx(rx));
          let Kx, hx, cx = rx.split(/\r?\n/),
            Jx = Math.max(this.line - 3, 0),
            tx = Math.min(this.line + 2, cx.length),
            Sx = String(tx).length;
          if (Ox) {
            let {
              bold: Hx,
              gray: Ox,
              red: rx
            } = xx.createColors(!0);
            Kx = xx => Hx(rx(xx)), hx = xx => Ox(xx)
          } else Kx = hx = xx => xx;
          return cx.slice(Jx, tx).map(((xx, Hx) => {
            let Ox = Jx + 1 + Hx,
              rx = " " + (" " + Ox).slice(-Sx) + " | ";
            if (Ox === this.line) {
              let Hx = hx(rx.replace(/\d/g, " ")) + xx.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Kx(">") + hx(rx) + xx + "\n " + Hx + Kx("^")
            }
            return " " + hx(rx) + xx
          })).join("\n")
        }
        toString() {
          let xx = this.showSourceCode();
          return xx && (xx = "\n\n" + xx + "\n"), this.name + ": " + this.message + xx
        }
      }
      return Nr = Ox, Ox.default = Ox, Nr
    }
    var Tr, ar, Pr, zr, Wr, Yr, Fr, ur, dr, Gr, br, Mr, Qr, mr, sr, nr, lr, er, pr, Er, Rr, Ur, qr, Lr, Vr, wr, Br, Zr, gr, Cr, kr, yr, vr, xK, HK, OK, rK, KK, hK, cK, JK, tK, SK, DK, oK, iK, XK, IK, jK, NK, AK, fK, TK, aK = {};

    function PK() {
      return Tr || (Tr = 1, aK.isClean = Symbol("isClean"), aK.my = Symbol("my")), aK
    }

    function zK() {
      if (Pr) return ar;
      Pr = 1;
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
      class Hx {
        constructor(xx) {
          this.builder = xx
        }
        atrule(xx, Hx) {
          let Ox = "@" + xx.name,
            rx = xx.params ? this.rawValue(xx, "params") : "";
          if ("undefined" !== typeof xx.raws.afterName ? Ox += xx.raws.afterName : rx && (Ox += " "), xx.nodes) this.block(xx, Ox + rx);
          else {
            let Kx = (xx.raws.between || "") + (Hx ? ";" : "");
            this.builder(Ox + rx + Kx, xx)
          }
        }
        beforeAfter(xx, Hx) {
          let Ox;
          Ox = "decl" === xx.type ? this.raw(xx, null, "beforeDecl") : "comment" === xx.type ? this.raw(xx, null, "beforeComment") : "before" === Hx ? this.raw(xx, null, "beforeRule") : this.raw(xx, null, "beforeClose");
          let rx = xx.parent,
            Kx = 0;
          for (; rx && "root" !== rx.type;) Kx += 1, rx = rx.parent;
          if (Ox.includes("\n")) {
            let Hx = this.raw(xx, null, "indent");
            if (Hx.length)
              for (let xx = 0; xx < Kx; xx++) Ox += Hx
          }
          return Ox
        }
        block(xx, Hx) {
          let Ox, rx = this.raw(xx, "between", "beforeOpen");
          this.builder(Hx + rx + "{", xx, "start"), xx.nodes && xx.nodes.length ? (this.body(xx), Ox = this.raw(xx, "after")) : Ox = this.raw(xx, "after", "emptyBody"), Ox && this.builder(Ox), this.builder("}", xx, "end")
        }
        body(xx) {
          let Hx = xx.nodes.length - 1;
          for (; Hx > 0 && "comment" === xx.nodes[Hx].type;) Hx -= 1;
          let Ox = this.raw(xx, "semicolon");
          for (let rx = 0; rx < xx.nodes.length; rx++) {
            let Kx = xx.nodes[rx],
              hx = this.raw(Kx, "before");
            hx && this.builder(hx), this.stringify(Kx, Hx !== rx || Ox)
          }
        }
        comment(xx) {
          let Hx = this.raw(xx, "left", "commentLeft"),
            Ox = this.raw(xx, "right", "commentRight");
          this.builder("/*" + Hx + xx.text + Ox + "*/", xx)
        }
        decl(xx, Hx) {
          let Ox = this.raw(xx, "between", "colon"),
            rx = xx.prop + Ox + this.rawValue(xx, "value");
          xx.important && (rx += xx.raws.important || " !important"), Hx && (rx += ";"), this.builder(rx, xx)
        }
        document(xx) {
          this.body(xx)
        }
        raw(Hx, Ox, rx) {
          let Kx;
          if (rx || (rx = Ox), Ox && (Kx = Hx.raws[Ox], "undefined" !== typeof Kx)) return Kx;
          let hx = Hx.parent;
          if ("before" === rx) {
            if (!hx || "root" === hx.type && hx.first === Hx) return "";
            if (hx && "document" === hx.type) return ""
          }
          if (!hx) return xx[rx];
          let cx = Hx.root();
          if (cx.rawCache || (cx.rawCache = {}), "undefined" !== typeof cx.rawCache[rx]) return cx.rawCache[rx];
          if ("before" === rx || "after" === rx) return this.beforeAfter(Hx, rx);
          {
            let xx = "raw" + ((Jx = rx)[0].toUpperCase() + Jx.slice(1));
            this[xx] ? Kx = this[xx](cx, Hx) : cx.walk((xx => {
              if (Kx = xx.raws[Ox], "undefined" !== typeof Kx) return !1
            }))
          }
          var Jx;
          return "undefined" === typeof Kx && (Kx = xx[rx]), cx.rawCache[rx] = Kx, Kx
        }
        rawBeforeClose(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length > 0 && "undefined" !== typeof xx.raws.after) return Hx = xx.raws.after, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawBeforeComment(xx, Hx) {
          let Ox;
          return xx.walkComments((xx => {
            if ("undefined" !== typeof xx.raws.before) return Ox = xx.raws.before, Ox.includes("\n") && (Ox = Ox.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ox ? Ox = this.raw(Hx, null, "beforeDecl") : Ox && (Ox = Ox.replace(/\S/g, "")), Ox
        }
        rawBeforeDecl(xx, Hx) {
          let Ox;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.before) return Ox = xx.raws.before, Ox.includes("\n") && (Ox = Ox.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Ox ? Ox = this.raw(Hx, null, "beforeRule") : Ox && (Ox = Ox.replace(/\S/g, "")), Ox
        }
        rawBeforeOpen(xx) {
          let Hx;
          return xx.walk((xx => {
            if ("decl" !== xx.type && (Hx = xx.raws.between, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawBeforeRule(xx) {
          let Hx;
          return xx.walk((Ox => {
            if (Ox.nodes && (Ox.parent !== xx || xx.first !== Ox) && "undefined" !== typeof Ox.raws.before) return Hx = Ox.raws.before, Hx.includes("\n") && (Hx = Hx.replace(/[^\n]+$/, "")), !1
          })), Hx && (Hx = Hx.replace(/\S/g, "")), Hx
        }
        rawColon(xx) {
          let Hx;
          return xx.walkDecls((xx => {
            if ("undefined" !== typeof xx.raws.between) return Hx = xx.raws.between.replace(/[^\s:]/g, ""), !1
          })), Hx
        }
        rawEmptyBody(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && 0 === xx.nodes.length && (Hx = xx.raws.after, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawIndent(xx) {
          if (xx.raws.indent) return xx.raws.indent;
          let Hx;
          return xx.walk((Ox => {
            let rx = Ox.parent;
            if (rx && rx !== xx && rx.parent && rx.parent === xx && "undefined" !== typeof Ox.raws.before) {
              let xx = Ox.raws.before.split("\n");
              return Hx = xx[xx.length - 1], Hx = Hx.replace(/\S/g, ""), !1
            }
          })), Hx
        }
        rawSemicolon(xx) {
          let Hx;
          return xx.walk((xx => {
            if (xx.nodes && xx.nodes.length && "decl" === xx.last.type && (Hx = xx.raws.semicolon, "undefined" !== typeof Hx)) return !1
          })), Hx
        }
        rawValue(xx, Hx) {
          let Ox = xx[Hx],
            rx = xx.raws[Hx];
          return rx && rx.value === Ox ? rx.raw : Ox
        }
        root(xx) {
          this.body(xx), xx.raws.after && this.builder(xx.raws.after)
        }
        rule(xx) {
          this.block(xx, this.rawValue(xx, "selector")), xx.raws.ownSemicolon && this.builder(xx.raws.ownSemicolon, xx, "end")
        }
        stringify(xx, Hx) {
          if (!this[xx.type]) throw new Error("Unknown AST node type " + xx.type + ". Maybe you need to change PostCSS stringifier.");
          this[xx.type](xx, Hx)
        }
      }
      return ar = Hx, Hx.default = Hx, ar
    }

    function WK() {
      if (Wr) return zr;
      Wr = 1;
      let xx = zK();

      function Hx(Hx, Ox) {
        new xx(Ox).stringify(Hx)
      }
      return zr = Hx, Hx.default = Hx, zr
    }

    function YK() {
      if (Fr) return Yr;
      Fr = 1;
      let {
        isClean: xx,
        my: Hx
      } = PK(), Ox = fr(), rx = zK(), Kx = WK();

      function hx(xx, Hx) {
        let Ox = new xx.constructor;
        for (let rx in xx) {
          if (!Object.prototype.hasOwnProperty.call(xx, rx)) continue;
          if ("proxyCache" === rx) continue;
          let Kx = xx[rx],
            cx = typeof Kx;
          "parent" === rx && "object" === cx ? Hx && (Ox[rx] = Hx) : "source" === rx ? Ox[rx] = Kx : Array.isArray(Kx) ? Ox[rx] = Kx.map((xx => hx(xx, Ox))) : ("object" === cx && null !== Kx && (Kx = hx(Kx)), Ox[rx] = Kx)
        }
        return Ox
      }
      class cx {
        constructor() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[xx] = !1, this[Hx] = !0;
          for (let xx in Ox)
            if ("nodes" === xx) {
              this.nodes = [];
              for (let Hx of Ox[xx]) "function" === typeof Hx.clone ? this.append(Hx.clone()) : this.append(Hx)
            } else this[xx] = Ox[xx]
        }
        addToError(xx) {
          if (xx.postcssNode = this, xx.stack && this.source && /\n\s{4}at /.test(xx.stack)) {
            let Hx = this.source;
            xx.stack = xx.stack.replace(/\n\s{4}at /, `$&${Hx.input.from}:${Hx.start.line}:${Hx.start.column}$&`)
          }
          return xx
        }
        after(xx) {
          return this.parent.insertAfter(this, xx), this
        }
        assign() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Hx in xx) this[Hx] = xx[Hx];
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
            Hx = hx(this);
          for (let Ox in xx) Hx[Ox] = xx[Ox];
          return Hx
        }
        cloneAfter() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hx = this.clone(xx);
          return this.parent.insertAfter(this, Hx), Hx
        }
        cloneBefore() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Hx = this.clone(xx);
          return this.parent.insertBefore(this, Hx), Hx
        }
        error(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Ox,
              start: rx
            } = this.rangeBy(Hx);
            return this.source.input.error(xx, {
              column: rx.column,
              line: rx.line
            }, {
              column: Ox.column,
              line: Ox.line
            }, Hx)
          }
          return new Ox(xx)
        }
        getProxyProcessor() {
          return {
            get: (xx, Hx) => "proxyOf" === Hx ? xx : "root" === Hx ? () => xx.root().toProxy() : xx[Hx],
            set: (xx, Hx, Ox) => (xx[Hx] === Ox || (xx[Hx] = Ox, "prop" !== Hx && "value" !== Hx && "name" !== Hx && "params" !== Hx && "important" !== Hx && "text" !== Hx || xx.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[xx]) {
            this[xx] = !1;
            let Hx = this;
            for (; Hx = Hx.parent;) Hx[xx] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx + 1]
        }
        positionBy(xx, Hx) {
          let Ox = this.source.start;
          if (xx.index) Ox = this.positionInside(xx.index, Hx);
          else if (xx.word) {
            let rx = (Hx = this.toString()).indexOf(xx.word); - 1 !== rx && (Ox = this.positionInside(rx, Hx))
          }
          return Ox
        }
        positionInside(xx, Hx) {
          let Ox = Hx || this.toString(),
            rx = this.source.start.column,
            Kx = this.source.start.line;
          for (let hx = 0; hx < xx; hx++) "\n" === Ox[hx] ? (rx = 1, Kx += 1) : rx += 1;
          return {
            column: rx,
            line: Kx
          }
        }
        prev() {
          if (!this.parent) return;
          let xx = this.parent.index(this);
          return this.parent.nodes[xx - 1]
        }
        rangeBy(xx) {
          let Hx = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Ox = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Hx.column + 1,
              line: Hx.line
            };
          if (xx.word) {
            let rx = this.toString(),
              Kx = rx.indexOf(xx.word); - 1 !== Kx && (Hx = this.positionInside(Kx, rx), Ox = this.positionInside(Kx + xx.word.length, rx))
          } else xx.start ? Hx = {
            column: xx.start.column,
            line: xx.start.line
          } : xx.index && (Hx = this.positionInside(xx.index)), xx.end ? Ox = {
            column: xx.end.column,
            line: xx.end.line
          } : "number" === typeof xx.endIndex ? Ox = this.positionInside(xx.endIndex) : xx.index && (Ox = this.positionInside(xx.index + 1));
          return (Ox.line < Hx.line || Ox.line === Hx.line && Ox.column <= Hx.column) && (Ox = {
            column: Hx.column + 1,
            line: Hx.line
          }), {
            end: Ox,
            start: Hx
          }
        }
        raw(xx, Hx) {
          return (new rx).raw(this, xx, Hx)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let rx = this,
              Kx = !1;
            for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
            for (let xx of Hx) xx === this ? Kx = !0 : Kx ? (this.parent.insertAfter(rx, xx), rx = xx) : this.parent.insertBefore(rx, xx);
            Kx || this.remove()
          }
          return this
        }
        root() {
          let xx = this;
          for (; xx.parent && "document" !== xx.parent.type;) xx = xx.parent;
          return xx
        }
        toJSON(xx, Hx) {
          let Ox = {},
            rx = null == Hx;
          Hx = Hx || new Map;
          let Kx = 0;
          for (let hx in this) {
            if (!Object.prototype.hasOwnProperty.call(this, hx)) continue;
            if ("parent" === hx || "proxyCache" === hx) continue;
            let xx = this[hx];
            if (Array.isArray(xx)) Ox[hx] = xx.map((xx => "object" === typeof xx && xx.toJSON ? xx.toJSON(null, Hx) : xx));
            else if ("object" === typeof xx && xx.toJSON) Ox[hx] = xx.toJSON(null, Hx);
            else if ("source" === hx) {
              let rx = Hx.get(xx.input);
              null == rx && (rx = Kx, Hx.set(xx.input, Kx), Kx++), Ox[hx] = {
                end: xx.end,
                inputId: rx,
                start: xx.start
              }
            } else Ox[hx] = xx
          }
          return rx && (Ox.inputs = [...Hx.keys()].map((xx => xx.toJSON()))), Ox
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kx;
          xx.stringify && (xx = xx.stringify);
          let Hx = "";
          return xx(this, (xx => {
            Hx += xx
          })), Hx
        }
        warn(xx, Hx, Ox) {
          let rx = {
            node: this
          };
          for (let Kx in Ox) rx[Kx] = Ox[Kx];
          return xx.warn(Hx, rx)
        }
        get proxyOf() {
          return this
        }
      }
      return Yr = cx, cx.default = cx, Yr
    }

    function FK() {
      if (dr) return ur;
      dr = 1;
      let xx = YK();
      class Hx extends xx {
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
      return ur = Hx, Hx.default = Hx, ur
    }

    function uK() {
      if (br) return Gr;
      br = 1;
      return Gr = {
        nanoid: function() {
          let xx = "",
            Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Hx--;) xx += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return xx
        },
        customAlphabet: function(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Ox = "",
              rx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Hx;
            for (; rx--;) Ox += xx[Math.random() * xx.length | 0];
            return Ox
          }
        }
      }, Gr
    }

    function dK() {
      if (Qr) return Mr;
      Qr = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = jr, {
        existsSync: Ox,
        readFileSync: rx
      } = jr, {
        dirname: Kx,
        join: hx
      } = jr;
      class cx {
        constructor(xx, Hx) {
          if (!1 === Hx.map) return;
          this.loadAnnotation(xx), this.inline = this.startWith(this.annotation, "data:");
          let Ox = Hx.map ? Hx.map.prev : void 0,
            rx = this.loadMap(Hx.from, Ox);
          !this.mapFile && Hx.from && (this.mapFile = Hx.from), this.mapFile && (this.root = Kx(this.mapFile)), rx && (this.text = rx)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new xx(this.text)), this.consumerCache
        }
        decodeInline(xx) {
          if (/^data:application\/json;charset=utf-?8,/.test(xx) || /^data:application\/json,/.test(xx)) return decodeURIComponent(xx.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(xx) || /^data:application\/json;base64,/.test(xx)) return Hx = xx.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Hx, "base64").toString() : window.atob(Hx);
          var Hx;
          let Ox = xx.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Ox)
        }
        getAnnotationURL(xx) {
          return xx.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(xx) {
          return "object" === typeof xx && ("string" === typeof xx.mappings || "string" === typeof xx._mappings || Array.isArray(xx.sections))
        }
        loadAnnotation(xx) {
          let Hx = xx.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Hx) return;
          let Ox = xx.lastIndexOf(Hx.pop()),
            rx = xx.indexOf("*/", Ox);
          Ox > -1 && rx > -1 && (this.annotation = this.getAnnotationURL(xx.substring(Ox, rx)))
        }
        loadFile(xx) {
          if (this.root = Kx(xx), Ox(xx)) return this.mapFile = xx, rx(xx, "utf-8").toString().trim()
        }
        loadMap(Ox, rx) {
          if (!1 === rx) return !1;
          if (rx) {
            if ("string" === typeof rx) return rx;
            if ("function" !== typeof rx) {
              if (rx instanceof xx) return Hx.fromSourceMap(rx).toString();
              if (rx instanceof Hx) return rx.toString();
              if (this.isMap(rx)) return JSON.stringify(rx);
              throw new Error("Unsupported previous source map format: " + rx.toString())
            } {
              let xx = rx(Ox);
              if (xx) {
                let Hx = this.loadFile(xx);
                if (!Hx) throw new Error("Unable to load previous source map: " + xx.toString());
                return Hx
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let xx = this.annotation;
              return Ox && (xx = hx(Kx(Ox), xx)), this.loadFile(xx)
            }
          }
        }
        startWith(xx, Hx) {
          return !!xx && xx.substr(0, Hx.length) === Hx
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return Mr = cx, cx.default = cx, Mr
    }

    function GK() {
      if (sr) return mr;
      sr = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = jr, {
        fileURLToPath: Ox,
        pathToFileURL: rx
      } = jr, {
        isAbsolute: Kx,
        resolve: hx
      } = jr, {
        nanoid: cx
      } = uK(), Jx = jr, tx = fr(), Sx = dK(), Dx = Symbol("fromOffsetCache"), ox = Boolean(xx && Hx), ix = Boolean(hx && Kx);
      class Xx {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === xx || "undefined" === typeof xx || "object" === typeof xx && !xx.toString) throw new Error(`PostCSS received ${xx} instead of CSS string`);
          if (this.css = xx.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Hx.from && (!ix || /^\w+:\/\//.test(Hx.from) || Kx(Hx.from) ? this.file = Hx.from : this.file = hx(Hx.from)), ix && ox) {
            let xx = new Sx(this.css, Hx);
            if (xx.text) {
              this.map = xx;
              let Hx = xx.consumer().file;
              !this.file && Hx && (this.file = this.mapResolve(Hx))
            }
          }
          this.file || (this.id = "<input css " + cx(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(xx, Hx, Ox) {
          let Kx, hx, cx, Jx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Hx && "object" === typeof Hx) {
            let xx = Hx,
              rx = Ox;
            if ("number" === typeof xx.offset) {
              let rx = this.fromOffset(xx.offset);
              Hx = rx.line, Ox = rx.col
            } else Hx = xx.line, Ox = xx.column;
            if ("number" === typeof rx.offset) {
              let xx = this.fromOffset(rx.offset);
              hx = xx.line, cx = xx.col
            } else hx = rx.line, cx = rx.column
          } else if (!Ox) {
            let xx = this.fromOffset(Hx);
            Hx = xx.line, Ox = xx.col
          }
          let Sx = this.origin(Hx, Ox, hx, cx);
          return Kx = Sx ? new tx(xx, void 0 === Sx.endLine ? Sx.line : {
            column: Sx.column,
            line: Sx.line
          }, void 0 === Sx.endLine ? Sx.column : {
            column: Sx.endColumn,
            line: Sx.endLine
          }, Sx.source, Sx.file, Jx.plugin) : new tx(xx, void 0 === hx ? Hx : {
            column: Ox,
            line: Hx
          }, void 0 === hx ? Ox : {
            column: cx,
            line: hx
          }, this.css, this.file, Jx.plugin), Kx.input = {
            column: Ox,
            endColumn: cx,
            endLine: hx,
            line: Hx,
            source: this.css
          }, this.file && (rx && (Kx.input.url = rx(this.file).toString()), Kx.input.file = this.file), Kx
        }
        fromOffset(xx) {
          let Hx, Ox;
          if (this[Dx]) Ox = this[Dx];
          else {
            let xx = this.css.split("\n");
            Ox = new Array(xx.length);
            let Hx = 0;
            for (let rx = 0, Kx = xx.length; rx < Kx; rx++) Ox[rx] = Hx, Hx += xx[rx].length + 1;
            this[Dx] = Ox
          }
          Hx = Ox[Ox.length - 1];
          let rx = 0;
          if (xx >= Hx) rx = Ox.length - 1;
          else {
            let Hx, Kx = Ox.length - 2;
            for (; rx < Kx;)
              if (Hx = rx + (Kx - rx >> 1), xx < Ox[Hx]) Kx = Hx - 1;
              else {
                if (!(xx >= Ox[Hx + 1])) {
                  rx = Hx;
                  break
                }
                rx = Hx + 1
              }
          }
          return {
            col: xx - Ox[rx] + 1,
            line: rx + 1
          }
        }
        mapResolve(xx) {
          return /^\w+:\/\//.test(xx) ? xx : hx(this.map.consumer().sourceRoot || this.map.root || ".", xx)
        }
        origin(xx, Hx, hx, cx) {
          if (!this.map) return !1;
          let Jx, tx, Sx = this.map.consumer(),
            Dx = Sx.originalPositionFor({
              column: Hx,
              line: xx
            });
          if (!Dx.source) return !1;
          "number" === typeof hx && (Jx = Sx.originalPositionFor({
            column: cx,
            line: hx
          })), tx = Kx(Dx.source) ? rx(Dx.source) : new URL(Dx.source, this.map.consumer().sourceRoot || rx(this.map.mapFile));
          let ox = {
            column: Dx.column,
            endColumn: Jx && Jx.column,
            endLine: Jx && Jx.line,
            line: Dx.line,
            url: tx.toString()
          };
          if ("file:" === tx.protocol) {
            if (!Ox) throw new Error("file: protocol is not available in this PostCSS build");
            ox.file = Ox(tx)
          }
          let ix = Sx.sourceContentFor(Dx.source);
          return ix && (ox.source = ix), ox
        }
        toJSON() {
          let xx = {};
          for (let Hx of ["hasBOM", "css", "file", "id"]) null != this[Hx] && (xx[Hx] = this[Hx]);
          return this.map && (xx.map = {
            ...this.map
          }, xx.map.consumerCache && (xx.map.consumerCache = void 0)), xx
        }
        get from() {
          return this.file || this.id
        }
      }
      return mr = Xx, Xx.default = Xx, Jx && Jx.registerInput && Jx.registerInput(Xx), mr
    }

    function bK() {
      if (lr) return nr;
      lr = 1;
      let {
        SourceMapConsumer: xx,
        SourceMapGenerator: Hx
      } = jr, {
        dirname: Ox,
        relative: rx,
        resolve: Kx,
        sep: hx
      } = jr, {
        pathToFileURL: cx
      } = jr, Jx = GK(), tx = Boolean(xx && Hx), Sx = Boolean(Ox && Kx && rx && hx);
      return nr = class {
        constructor(xx, Hx, Ox, rx) {
          this.stringify = xx, this.mapOpts = Ox.map || {}, this.root = Hx, this.opts = Ox, this.css = rx, this.originalCSS = rx, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let xx;
          xx = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Hx = "\n";
          this.css.includes("\r\n") && (Hx = "\r\n"), this.css += Hx + "/*# sourceMappingURL=" + xx + " */"
        }
        applyPrevMaps() {
          for (let Hx of this.previous()) {
            let rx, Kx = this.toUrl(this.path(Hx.file)),
              hx = Hx.root || Ox(Hx.file);
            !1 === this.mapOpts.sourcesContent ? (rx = new xx(Hx.text), rx.sourcesContent && (rx.sourcesContent = null)) : rx = Hx.consumer(), this.map.applySourceMap(rx, Kx, this.toUrl(this.path(hx)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let xx;
              for (let Hx = this.root.nodes.length - 1; Hx >= 0; Hx--) xx = this.root.nodes[Hx], "comment" === xx.type && 0 === xx.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Hx)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), Sx && tx && this.isMap()) return this.generateMap();
          {
            let xx = "";
            return this.stringify(this.root, (Hx => {
              xx += Hx
            })), [xx]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let xx = this.previous()[0].consumer();
            xx.file = this.outputFile(), this.map = Hx.fromSourceMap(xx, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Hx({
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
          this.css = "", this.map = new Hx({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let xx, Ox, rx = 1,
            Kx = 1,
            hx = "<no source>",
            cx = {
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
          this.stringify(this.root, ((Hx, Jx, tx) => {
            if (this.css += Hx, Jx && "end" !== tx && (cx.generated.line = rx, cx.generated.column = Kx - 1, Jx.source && Jx.source.start ? (cx.source = this.sourcePath(Jx), cx.original.line = Jx.source.start.line, cx.original.column = Jx.source.start.column - 1, this.map.addMapping(cx)) : (cx.source = hx, cx.original.line = 1, cx.original.column = 0, this.map.addMapping(cx))), xx = Hx.match(/\n/g), xx ? (rx += xx.length, Ox = Hx.lastIndexOf("\n"), Kx = Hx.length - Ox) : Kx += Hx.length, Jx && "start" !== tx) {
              let xx = Jx.parent || {
                raws: {}
              };
              ("decl" === Jx.type || "atrule" === Jx.type && !Jx.nodes) && Jx === xx.last && !xx.raws.semicolon || (Jx.source && Jx.source.end ? (cx.source = this.sourcePath(Jx), cx.original.line = Jx.source.end.line, cx.original.column = Jx.source.end.column - 1, cx.generated.line = rx, cx.generated.column = Kx - 2, this.map.addMapping(cx)) : (cx.source = hx, cx.original.line = 1, cx.original.column = 0, cx.generated.line = rx, cx.generated.column = Kx - 1, this.map.addMapping(cx)))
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
          let Hx = this.memoizedPaths.get(xx);
          if (Hx) return Hx;
          let hx = this.opts.to ? Ox(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (hx = Ox(Kx(hx, this.mapOpts.annotation)));
          let cx = rx(hx, xx);
          return this.memoizedPaths.set(xx, cx), cx
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((xx => {
              if (xx.source && xx.source.input.map) {
                let Hx = xx.source.input.map;
                this.previousMaps.includes(Hx) || this.previousMaps.push(Hx)
              }
            }));
            else {
              let xx = new Jx(this.originalCSS, this.opts);
              xx.map && this.previousMaps.push(xx.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let xx = {};
          if (this.root) this.root.walk((Hx => {
            if (Hx.source) {
              let Ox = Hx.source.input.from;
              if (Ox && !xx[Ox]) {
                xx[Ox] = !0;
                let rx = this.usesFileUrls ? this.toFileUrl(Ox) : this.toUrl(this.path(Ox));
                this.map.setSourceContent(rx, Hx.source.input.css)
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
          let Hx = this.memoizedFileURLs.get(xx);
          if (Hx) return Hx;
          if (cx) {
            let Hx = cx(xx).toString();
            return this.memoizedFileURLs.set(xx, Hx), Hx
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(xx) {
          let Hx = this.memoizedURLs.get(xx);
          if (Hx) return Hx;
          "\\" === hx && (xx = xx.replace(/\\/g, "/"));
          let Ox = encodeURI(xx).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(xx, Ox), Ox
        }
      }
    }

    function MK() {
      if (pr) return er;
      pr = 1;
      let xx = YK();
      class Hx extends xx {
        constructor(xx) {
          super(xx), this.type = "comment"
        }
      }
      return er = Hx, Hx.default = Hx, er
    }

    function QK() {
      if (Rr) return Er;
      Rr = 1;
      let xx, Hx, Ox, rx, {
          isClean: Kx,
          my: hx
        } = PK(),
        cx = FK(),
        Jx = MK(),
        tx = YK();

      function Sx(xx) {
        return xx.map((xx => (xx.nodes && (xx.nodes = Sx(xx.nodes)), delete xx.source, xx)))
      }

      function Dx(xx) {
        if (xx[Kx] = !1, xx.proxyOf.nodes)
          for (let Hx of xx.proxyOf.nodes) Dx(Hx)
      }
      class ox extends tx {
        append() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          for (let rx of Hx) {
            let xx = this.normalize(rx, this.last);
            for (let Hx of xx) this.proxyOf.nodes.push(Hx)
          }
          return this.markDirty(), this
        }
        cleanRaws(xx) {
          if (super.cleanRaws(xx), this.nodes)
            for (let Hx of this.nodes) Hx.cleanRaws(xx)
        }
        each(xx) {
          if (!this.proxyOf.nodes) return;
          let Hx, Ox, rx = this.getIterator();
          for (; this.indexes[rx] < this.proxyOf.nodes.length && (Hx = this.indexes[rx], Ox = xx(this.proxyOf.nodes[Hx], Hx), !1 !== Ox);) this.indexes[rx] += 1;
          return delete this.indexes[rx], Ox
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
            get: (xx, Hx) => "proxyOf" === Hx ? xx : xx[Hx] ? "each" === Hx || "string" === typeof Hx && Hx.startsWith("walk") ? function() {
              for (var Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
              return xx[Hx](...rx.map((xx => "function" === typeof xx ? (Hx, Ox) => xx(Hx.toProxy(), Ox) : xx)))
            } : "every" === Hx || "some" === Hx ? Ox => xx[Hx]((function(xx) {
              for (var Hx = arguments.length, rx = new Array(Hx > 1 ? Hx - 1 : 0), Kx = 1; Kx < Hx; Kx++) rx[Kx - 1] = arguments[Kx];
              return Ox(xx.toProxy(), ...rx)
            })) : "root" === Hx ? () => xx.root().toProxy() : "nodes" === Hx ? xx.nodes.map((xx => xx.toProxy())) : "first" === Hx || "last" === Hx ? xx[Hx].toProxy() : xx[Hx] : xx[Hx],
            set: (xx, Hx, Ox) => (xx[Hx] === Ox || (xx[Hx] = Ox, "name" !== Hx && "params" !== Hx && "selector" !== Hx || xx.markDirty()), !0)
          }
        }
        index(xx) {
          return "number" === typeof xx ? xx : (xx.proxyOf && (xx = xx.proxyOf), this.proxyOf.nodes.indexOf(xx))
        }
        insertAfter(xx, Hx) {
          let Ox, rx = this.index(xx),
            Kx = this.normalize(Hx, this.proxyOf.nodes[rx]).reverse();
          rx = this.index(xx);
          for (let hx of Kx) this.proxyOf.nodes.splice(rx + 1, 0, hx);
          for (let hx in this.indexes) Ox = this.indexes[hx], rx < Ox && (this.indexes[hx] = Ox + Kx.length);
          return this.markDirty(), this
        }
        insertBefore(xx, Hx) {
          let Ox, rx = this.index(xx),
            Kx = 0 === rx && "prepend",
            hx = this.normalize(Hx, this.proxyOf.nodes[rx], Kx).reverse();
          rx = this.index(xx);
          for (let cx of hx) this.proxyOf.nodes.splice(rx, 0, cx);
          for (let cx in this.indexes) Ox = this.indexes[cx], rx <= Ox && (this.indexes[cx] = Ox + hx.length);
          return this.markDirty(), this
        }
        normalize(rx, tx) {
          if ("string" === typeof rx) rx = Sx(xx(rx).nodes);
          else if ("undefined" === typeof rx) rx = [];
          else if (Array.isArray(rx)) {
            rx = rx.slice(0);
            for (let xx of rx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if ("root" === rx.type && "document" !== this.type) {
            rx = rx.nodes.slice(0);
            for (let xx of rx) xx.parent && xx.parent.removeChild(xx, "ignore")
          } else if (rx.type) rx = [rx];
          else if (rx.prop) {
            if ("undefined" === typeof rx.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof rx.value && (rx.value = String(rx.value)), rx = [new cx(rx)]
          } else if (rx.selector) rx = [new Hx(rx)];
          else if (rx.name) rx = [new Ox(rx)];
          else {
            if (!rx.text) throw new Error("Unknown node type in node creation");
            rx = [new Jx(rx)]
          }
          return rx.map((xx => (xx[hx] || ox.rebuild(xx), (xx = xx.proxyOf).parent && xx.parent.removeChild(xx), xx[Kx] && Dx(xx), "undefined" === typeof xx.raws.before && tx && "undefined" !== typeof tx.raws.before && (xx.raws.before = tx.raws.before.replace(/\S/g, "")), xx.parent = this.proxyOf, xx)))
        }
        prepend() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          Hx = Hx.reverse();
          for (let rx of Hx) {
            let xx = this.normalize(rx, this.first, "prepend").reverse();
            for (let Hx of xx) this.proxyOf.nodes.unshift(Hx);
            for (let Hx in this.indexes) this.indexes[Hx] = this.indexes[Hx] + xx.length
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
          let Hx;
          xx = this.index(xx), this.proxyOf.nodes[xx].parent = void 0, this.proxyOf.nodes.splice(xx, 1);
          for (let Ox in this.indexes) Hx = this.indexes[Ox], Hx >= xx && (this.indexes[Ox] = Hx - 1);
          return this.markDirty(), this
        }
        replaceValues(xx, Hx, Ox) {
          return Ox || (Ox = Hx, Hx = {}), this.walkDecls((rx => {
            Hx.props && !Hx.props.includes(rx.prop) || Hx.fast && !rx.value.includes(Hx.fast) || (rx.value = rx.value.replace(xx, Ox))
          })), this.markDirty(), this
        }
        some(xx) {
          return this.nodes.some(xx)
        }
        walk(xx) {
          return this.each(((Hx, Ox) => {
            let rx;
            try {
              rx = xx(Hx, Ox)
            } catch (Kx) {
              throw Hx.addToError(Kx)
            }
            return !1 !== rx && Hx.walk && (rx = Hx.walk(xx)), rx
          }))
        }
        walkAtRules(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("atrule" === Ox.type && xx.test(Ox.name)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("atrule" === Ox.type && Ox.name === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("atrule" === xx.type) return Hx(xx, Ox)
          })))
        }
        walkComments(xx) {
          return this.walk(((Hx, Ox) => {
            if ("comment" === Hx.type) return xx(Hx, Ox)
          }))
        }
        walkDecls(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("decl" === Ox.type && xx.test(Ox.prop)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("decl" === Ox.type && Ox.prop === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("decl" === xx.type) return Hx(xx, Ox)
          })))
        }
        walkRules(xx, Hx) {
          return Hx ? xx instanceof RegExp ? this.walk(((Ox, rx) => {
            if ("rule" === Ox.type && xx.test(Ox.selector)) return Hx(Ox, rx)
          })) : this.walk(((Ox, rx) => {
            if ("rule" === Ox.type && Ox.selector === xx) return Hx(Ox, rx)
          })) : (Hx = xx, this.walk(((xx, Ox) => {
            if ("rule" === xx.type) return Hx(xx, Ox)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return ox.registerParse = Hx => {
        xx = Hx
      }, ox.registerRule = xx => {
        Hx = xx
      }, ox.registerAtRule = xx => {
        Ox = xx
      }, ox.registerRoot = xx => {
        rx = xx
      }, Er = ox, ox.default = ox, ox.rebuild = xx => {
        "atrule" === xx.type ? Object.setPrototypeOf(xx, Ox.prototype) : "rule" === xx.type ? Object.setPrototypeOf(xx, Hx.prototype) : "decl" === xx.type ? Object.setPrototypeOf(xx, cx.prototype) : "comment" === xx.type ? Object.setPrototypeOf(xx, Jx.prototype) : "root" === xx.type && Object.setPrototypeOf(xx, rx.prototype), xx[hx] = !0, xx.nodes && xx.nodes.forEach((xx => {
          ox.rebuild(xx)
        }))
      }, Er
    }

    function mK() {
      if (qr) return Ur;
      qr = 1;
      let xx, Hx, Ox = QK();
      class rx extends Ox {
        constructor(xx) {
          super({
            type: "document",
            ...xx
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Hx, this, Ox).stringify()
        }
      }
      return rx.registerLazyResult = Hx => {
        xx = Hx
      }, rx.registerProcessor = xx => {
        Hx = xx
      }, Ur = rx, rx.default = rx, Ur
    }

    function sK() {
      if (Vr) return Lr;
      Vr = 1;
      let xx = {};
      return Lr = function(Hx) {
        xx[Hx] || (xx[Hx] = !0, "undefined" !== typeof console && console.warn && console.warn(Hx))
      }
    }

    function nK() {
      if (Br) return wr;
      Br = 1;
      class xx {
        constructor(xx) {
          let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = xx, Hx.node && Hx.node.source) {
            let xx = Hx.node.rangeBy(Hx);
            this.line = xx.start.line, this.column = xx.start.column, this.endLine = xx.end.line, this.endColumn = xx.end.column
          }
          for (let Ox in Hx) this[Ox] = Hx[Ox]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return wr = xx, xx.default = xx, wr
    }

    function lK() {
      if (gr) return Zr;
      gr = 1;
      let xx = nK();
      class Hx {
        constructor(xx, Hx, Ox) {
          this.processor = xx, this.messages = [], this.root = Hx, this.opts = Ox, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Hx) {
          let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Ox.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Ox.plugin = this.lastPlugin.postcssPlugin);
          let rx = new xx(Hx, Ox);
          return this.messages.push(rx), rx
        }
        warnings() {
          return this.messages.filter((xx => "warning" === xx.type))
        }
        get content() {
          return this.css
        }
      }
      return Zr = Hx, Hx.default = Hx, Zr
    }

    function eK() {
      if (vr) return yr;
      vr = 1;
      let xx = QK();
      class Hx extends xx {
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
      return yr = Hx, Hx.default = Hx, xx.registerAtRule(Hx), yr
    }

    function pK() {
      if (HK) return xK;
      HK = 1;
      let xx, Hx, Ox = QK();
      class rx extends Ox {
        constructor(xx) {
          super(xx), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(xx, Hx, Ox) {
          let rx = super.normalize(xx);
          if (Hx)
            if ("prepend" === Ox) this.nodes.length > 1 ? Hx.raws.before = this.nodes[1].raws.before : delete Hx.raws.before;
            else if (this.first !== Hx)
            for (let Kx of rx) Kx.raws.before = Hx.raws.before;
          return rx
        }
        removeChild(xx, Hx) {
          let Ox = this.index(xx);
          return !Hx && 0 === Ox && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Ox].raws.before), super.removeChild(xx)
        }
        toResult() {
          let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new xx(new Hx, this, Ox).stringify()
        }
      }
      return rx.registerLazyResult = Hx => {
        xx = Hx
      }, rx.registerProcessor = xx => {
        Hx = xx
      }, xK = rx, rx.default = rx, Ox.registerRoot(rx), xK
    }

    function EK() {
      if (rK) return OK;
      rK = 1;
      let xx = {
        comma: Hx => xx.split(Hx, [","], !0),
        space: Hx => xx.split(Hx, [" ", "\n", "\t"]),
        split(xx, Hx, Ox) {
          let rx = [],
            Kx = "",
            hx = !1,
            cx = 0,
            Jx = !1,
            tx = "",
            Sx = !1;
          for (let Dx of xx) Sx ? Sx = !1 : "\\" === Dx ? Sx = !0 : Jx ? Dx === tx && (Jx = !1) : '"' === Dx || "'" === Dx ? (Jx = !0, tx = Dx) : "(" === Dx ? cx += 1 : ")" === Dx ? cx > 0 && (cx -= 1) : 0 === cx && Hx.includes(Dx) && (hx = !0), hx ? ("" !== Kx && rx.push(Kx.trim()), Kx = "", hx = !1) : Kx += Dx;
          return (Ox || "" !== Kx) && rx.push(Kx.trim()), rx
        }
      };
      return OK = xx, xx.default = xx, OK
    }

    function RK() {
      if (hK) return KK;
      hK = 1;
      let xx = QK(),
        Hx = EK();
      class Ox extends xx {
        constructor(xx) {
          super(xx), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Hx.comma(this.selector)
        }
        set selectors(xx) {
          let Hx = this.selector ? this.selector.match(/,\s*/) : null,
            Ox = Hx ? Hx[0] : "," + this.raw("between", "beforeOpen");
          this.selector = xx.join(Ox)
        }
      }
      return KK = Ox, Ox.default = Ox, xx.registerRule(Ox), KK
    }

    function UK() {
      if (JK) return cK;
      JK = 1;
      let xx = FK(),
        Hx = function() {
          if (kr) return Cr;
          kr = 1;
          const xx = "'".charCodeAt(0),
            Hx = '"'.charCodeAt(0),
            Ox = "\\".charCodeAt(0),
            rx = "/".charCodeAt(0),
            Kx = "\n".charCodeAt(0),
            hx = " ".charCodeAt(0),
            cx = "\f".charCodeAt(0),
            Jx = "\t".charCodeAt(0),
            tx = "\r".charCodeAt(0),
            Sx = "[".charCodeAt(0),
            Dx = "]".charCodeAt(0),
            ox = "(".charCodeAt(0),
            ix = ")".charCodeAt(0),
            Xx = "{".charCodeAt(0),
            Ix = "}".charCodeAt(0),
            jx = ";".charCodeAt(0),
            Nx = "*".charCodeAt(0),
            Ax = ":".charCodeAt(0),
            fx = "@".charCodeAt(0),
            Tx = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            ax = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            Px = /.[\r\n"'(/\\]/,
            zx = /[\da-f]/i;
          return Cr = function(Wx) {
            let Yx, Fx, ux, dx, Gx, bx, Mx, Qx, mx, sx, nx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              lx = Wx.css.valueOf(),
              ex = nx.ignoreErrors,
              px = lx.length,
              Ex = 0,
              Rx = [],
              Ux = [];

            function qx(xx) {
              throw Wx.error("Unclosed " + xx, Ex)
            }
            return {
              back: function(xx) {
                Ux.push(xx)
              },
              endOfFile: function() {
                return 0 === Ux.length && Ex >= px
              },
              nextToken: function(Wx) {
                if (Ux.length) return Ux.pop();
                if (Ex >= px) return;
                let nx = !!Wx && Wx.ignoreUnclosed;
                switch (Yx = lx.charCodeAt(Ex), Yx) {
                  case Kx:
                  case hx:
                  case Jx:
                  case tx:
                  case cx:
                    Fx = Ex;
                    do {
                      Fx += 1, Yx = lx.charCodeAt(Fx)
                    } while (Yx === hx || Yx === Kx || Yx === Jx || Yx === tx || Yx === cx);
                    sx = ["space", lx.slice(Ex, Fx)], Ex = Fx - 1;
                    break;
                  case Sx:
                  case Dx:
                  case Xx:
                  case Ix:
                  case Ax:
                  case jx:
                  case ix: {
                    let xx = String.fromCharCode(Yx);
                    sx = [xx, xx, Ex];
                    break
                  }
                  case ox:
                    if (Qx = Rx.length ? Rx.pop()[1] : "", mx = lx.charCodeAt(Ex + 1), "url" === Qx && mx !== xx && mx !== Hx && mx !== hx && mx !== Kx && mx !== Jx && mx !== cx && mx !== tx) {
                      Fx = Ex;
                      do {
                        if (bx = !1, Fx = lx.indexOf(")", Fx + 1), -1 === Fx) {
                          if (ex || nx) {
                            Fx = Ex;
                            break
                          }
                          qx("bracket")
                        }
                        for (Mx = Fx; lx.charCodeAt(Mx - 1) === Ox;) Mx -= 1, bx = !bx
                      } while (bx);
                      sx = ["brackets", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx
                    } else Fx = lx.indexOf(")", Ex + 1), dx = lx.slice(Ex, Fx + 1), -1 === Fx || Px.test(dx) ? sx = ["(", "(", Ex] : (sx = ["brackets", dx, Ex, Fx], Ex = Fx);
                    break;
                  case xx:
                  case Hx:
                    ux = Yx === xx ? "'" : '"', Fx = Ex;
                    do {
                      if (bx = !1, Fx = lx.indexOf(ux, Fx + 1), -1 === Fx) {
                        if (ex || nx) {
                          Fx = Ex + 1;
                          break
                        }
                        qx("string")
                      }
                      for (Mx = Fx; lx.charCodeAt(Mx - 1) === Ox;) Mx -= 1, bx = !bx
                    } while (bx);
                    sx = ["string", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  case fx:
                    Tx.lastIndex = Ex + 1, Tx.test(lx), Fx = 0 === Tx.lastIndex ? lx.length - 1 : Tx.lastIndex - 2, sx = ["at-word", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  case Ox:
                    for (Fx = Ex, Gx = !0; lx.charCodeAt(Fx + 1) === Ox;) Fx += 1, Gx = !Gx;
                    if (Yx = lx.charCodeAt(Fx + 1), Gx && Yx !== rx && Yx !== hx && Yx !== Kx && Yx !== Jx && Yx !== tx && Yx !== cx && (Fx += 1, zx.test(lx.charAt(Fx)))) {
                      for (; zx.test(lx.charAt(Fx + 1));) Fx += 1;
                      lx.charCodeAt(Fx + 1) === hx && (Fx += 1)
                    }
                    sx = ["word", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx;
                    break;
                  default:
                    Yx === rx && lx.charCodeAt(Ex + 1) === Nx ? (Fx = lx.indexOf("*/", Ex + 2) + 1, 0 === Fx && (ex || nx ? Fx = lx.length : qx("comment")), sx = ["comment", lx.slice(Ex, Fx + 1), Ex, Fx], Ex = Fx) : (ax.lastIndex = Ex + 1, ax.test(lx), Fx = 0 === ax.lastIndex ? lx.length - 1 : ax.lastIndex - 2, sx = ["word", lx.slice(Ex, Fx + 1), Ex, Fx], Rx.push(sx), Ex = Fx)
                }
                return Ex++, sx
              },
              position: function() {
                return Ex
              }
            }
          }, Cr
        }(),
        Ox = MK(),
        rx = eK(),
        Kx = pK(),
        hx = RK();
      const cx = {
        empty: !0,
        space: !0
      };
      return cK = class {
        constructor(xx) {
          this.input = xx, this.root = new Kx, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: xx,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(xx) {
          let Hx, Ox, Kx, hx = new rx;
          hx.name = xx[1].slice(1), "" === hx.name && this.unnamedAtrule(hx, xx), this.init(hx, xx[2]);
          let cx = !1,
            Jx = !1,
            tx = [],
            Sx = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Hx = (xx = this.tokenizer.nextToken())[0], "(" === Hx || "[" === Hx ? Sx.push("(" === Hx ? ")" : "]") : "{" === Hx && Sx.length > 0 ? Sx.push("}") : Hx === Sx[Sx.length - 1] && Sx.pop(), 0 === Sx.length) {
              if (";" === Hx) {
                hx.source.end = this.fW(xx[2]), hx.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Hx) {
                Jx = !0;
                break
              }
              if ("}" === Hx) {
                if (tx.length > 0) {
                  for (Kx = tx.length - 1, Ox = tx[Kx]; Ox && "space" === Ox[0];) Ox = tx[--Kx];
                  Ox && (hx.source.end = this.fW(Ox[3] || Ox[2]), hx.source.end.offset++)
                }
                this.end(xx);
                break
              }
              tx.push(xx)
            } else tx.push(xx);
            if (this.tokenizer.endOfFile()) {
              cx = !0;
              break
            }
          }
          hx.raws.between = this.spacesAndCommentsFromEnd(tx), tx.length ? (hx.raws.afterName = this.spacesAndCommentsFromStart(tx), this.raw(hx, "params", tx), cx && (xx = tx[tx.length - 1], hx.source.end = this.fW(xx[3] || xx[2]), hx.source.end.offset++, this.spaces = hx.raws.between, hx.raws.between = "")) : (hx.raws.afterName = "", hx.params = ""), Jx && (hx.nodes = [], this.current = hx)
        }
        checkMissedSemicolon(xx) {
          let Hx = this.colon(xx);
          if (!1 === Hx) return;
          let Ox, rx = 0;
          for (let Kx = Hx - 1; Kx >= 0 && (Ox = xx[Kx], "space" === Ox[0] || (rx += 1, 2 !== rx)); Kx--);
          throw this.input.error("Missed semicolon", "word" === Ox[0] ? Ox[3] + 1 : Ox[2])
        }
        colon(xx) {
          let Hx, Ox, rx, Kx = 0;
          for (let [hx, cx] of xx.entries()) {
            if (Hx = cx, Ox = Hx[0], "(" === Ox && (Kx += 1), ")" === Ox && (Kx -= 1), 0 === Kx && ":" === Ox) {
              if (rx) {
                if ("word" === rx[0] && "progid" === rx[1]) continue;
                return hx
              }
              this.doubleColon(Hx)
            }
            rx = Hx
          }
          return !1
        }
        comment(xx) {
          let Hx = new Ox;
          this.init(Hx, xx[2]), Hx.source.end = this.fW(xx[3] || xx[2]), Hx.source.end.offset++;
          let rx = xx[1].slice(2, -2);
          if (/^\s*$/.test(rx)) Hx.text = "", Hx.raws.left = rx, Hx.raws.right = "";
          else {
            let xx = rx.match(/^(\s*)([^]*\S)(\s*)$/);
            Hx.text = xx[2], Hx.raws.left = xx[1], Hx.raws.right = xx[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Hx(this.input)
        }
        decl(Hx, Ox) {
          let rx = new xx;
          this.init(rx, Hx[0][2]);
          let Kx, hx = Hx[Hx.length - 1];
          for (";" === hx[0] && (this.semicolon = !0, Hx.pop()), rx.source.end = this.fW(hx[3] || hx[2] || function(xx) {
              for (let Hx = xx.length - 1; Hx >= 0; Hx--) {
                let Ox = xx[Hx],
                  rx = Ox[3] || Ox[2];
                if (rx) return rx
              }
            }(Hx)), rx.source.end.offset++;
            "word" !== Hx[0][0];) 1 === Hx.length && this.unknownWord(Hx), rx.raws.before += Hx.shift()[1];
          for (rx.source.start = this.fW(Hx[0][2]), rx.prop = ""; Hx.length;) {
            let xx = Hx[0][0];
            if (":" === xx || "space" === xx || "comment" === xx) break;
            rx.prop += Hx.shift()[1]
          }
          for (rx.raws.between = ""; Hx.length;) {
            if (Kx = Hx.shift(), ":" === Kx[0]) {
              rx.raws.between += Kx[1];
              break
            }
            "word" === Kx[0] && /\w/.test(Kx[1]) && this.unknownWord([Kx]), rx.raws.between += Kx[1]
          }
          "_" !== rx.prop[0] && "*" !== rx.prop[0] || (rx.raws.before += rx.prop[0], rx.prop = rx.prop.slice(1));
          let cx, Jx = [];
          for (; Hx.length && (cx = Hx[0][0], "space" === cx || "comment" === cx);) Jx.push(Hx.shift());
          this.precheckMissedSemicolon(Hx);
          for (let xx = Hx.length - 1; xx >= 0; xx--) {
            if (Kx = Hx[xx], "!important" === Kx[1].toLowerCase()) {
              rx.important = !0;
              let Ox = this.stringFrom(Hx, xx);
              Ox = this.spacesFromEnd(Hx) + Ox, " !important" !== Ox && (rx.raws.important = Ox);
              break
            }
            if ("important" === Kx[1].toLowerCase()) {
              let Ox = Hx.slice(0),
                Kx = "";
              for (let Hx = xx; Hx > 0; Hx--) {
                let xx = Ox[Hx][0];
                if (0 === Kx.trim().indexOf("!") && "space" !== xx) break;
                Kx = Ox.pop()[1] + Kx
              }
              0 === Kx.trim().indexOf("!") && (rx.important = !0, rx.raws.important = Kx, Hx = Ox)
            }
            if ("space" !== Kx[0] && "comment" !== Kx[0]) break
          }
          Hx.some((xx => "space" !== xx[0] && "comment" !== xx[0])) && (rx.raws.between += Jx.map((xx => xx[1])).join(""), Jx = []), this.raw(rx, "value", Jx.concat(Hx), Ox), rx.value.includes(":") && !Ox && this.checkMissedSemicolon(Hx)
        }
        doubleColon(xx) {
          throw this.input.error("Double colon", {
            offset: xx[2]
          }, {
            offset: xx[2] + xx[1].length
          })
        }
        emptyRule(xx) {
          let Hx = new hx;
          this.init(Hx, xx[2]), Hx.selector = "", Hx.raws.between = "", this.current = Hx
        }
        end(xx) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.fW(xx[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(xx)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.fW(this.tokenizer.position())
        }
        freeSemicolon(xx) {
          if (this.spaces += xx[1], this.current.nodes) {
            let xx = this.current.nodes[this.current.nodes.length - 1];
            xx && "rule" === xx.type && !xx.raws.ownSemicolon && (xx.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        fW(xx) {
          let Hx = this.input.fromOffset(xx);
          return {
            column: Hx.col,
            line: Hx.line,
            offset: xx
          }
        }
        init(xx, Hx) {
          this.current.push(xx), xx.source = {
            input: this.input,
            start: this.fW(Hx)
          }, xx.raws.before = this.spaces, this.spaces = "", "comment" !== xx.type && (this.semicolon = !1)
        }
        other(xx) {
          let Hx = !1,
            Ox = null,
            rx = !1,
            Kx = null,
            hx = [],
            cx = xx[1].startsWith("--"),
            Jx = [],
            tx = xx;
          for (; tx;) {
            if (Ox = tx[0], Jx.push(tx), "(" === Ox || "[" === Ox) Kx || (Kx = tx), hx.push("(" === Ox ? ")" : "]");
            else if (cx && rx && "{" === Ox) Kx || (Kx = tx), hx.push("}");
            else if (0 === hx.length) {
              if (";" === Ox) {
                if (rx) return void this.decl(Jx, cx);
                break
              }
              if ("{" === Ox) return void this.rule(Jx);
              if ("}" === Ox) {
                this.tokenizer.back(Jx.pop()), Hx = !0;
                break
              }
              ":" === Ox && (rx = !0)
            } else Ox === hx[hx.length - 1] && (hx.pop(), 0 === hx.length && (Kx = null));
            tx = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Hx = !0), hx.length > 0 && this.unclosedBracket(Kx), Hx && rx) {
            if (!cx)
              for (; Jx.length && (tx = Jx[Jx.length - 1][0], "space" === tx || "comment" === tx);) this.tokenizer.back(Jx.pop());
            this.decl(Jx, cx)
          } else this.unknownWord(Jx)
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
        raw(xx, Hx, Ox, rx) {
          let Kx, hx, Jx, tx, Sx = Ox.length,
            Dx = "",
            ox = !0;
          for (let ix = 0; ix < Sx; ix += 1) Kx = Ox[ix], hx = Kx[0], "space" !== hx || ix !== Sx - 1 || rx ? "comment" === hx ? (tx = Ox[ix - 1] ? Ox[ix - 1][0] : "empty", Jx = Ox[ix + 1] ? Ox[ix + 1][0] : "empty", cx[tx] || cx[Jx] || "," === Dx.slice(-1) ? ox = !1 : Dx += Kx[1]) : Dx += Kx[1] : ox = !1;
          if (!ox) {
            let rx = Ox.reduce(((xx, Hx) => xx + Hx[1]), "");
            xx.raws[Hx] = {
              raw: rx,
              value: Dx
            }
          }
          xx[Hx] = Dx
        }
        rule(xx) {
          xx.pop();
          let Hx = new hx;
          this.init(Hx, xx[0][2]), Hx.raws.between = this.spacesAndCommentsFromEnd(xx), this.raw(Hx, "selector", xx), this.current = Hx
        }
        spacesAndCommentsFromEnd(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[xx.length - 1][0], "space" === Hx || "comment" === Hx);) Ox = xx.pop()[1] + Ox;
          return Ox
        }
        spacesAndCommentsFromStart(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[0][0], "space" === Hx || "comment" === Hx);) Ox += xx.shift()[1];
          return Ox
        }
        spacesFromEnd(xx) {
          let Hx, Ox = "";
          for (; xx.length && (Hx = xx[xx.length - 1][0], "space" === Hx);) Ox = xx.pop()[1] + Ox;
          return Ox
        }
        stringFrom(xx, Hx) {
          let Ox = "";
          for (let rx = Hx; rx < xx.length; rx++) Ox += xx[rx][1];
          return xx.splice(Hx, xx.length - Hx), Ox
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
        unnamedAtrule(xx, Hx) {
          throw this.input.error("At-rule without name", {
            offset: Hx[2]
          }, {
            offset: Hx[2] + Hx[1].length
          })
        }
      }
    }

    function qK() {
      if (SK) return tK;
      SK = 1;
      let xx = QK(),
        Hx = UK(),
        Ox = GK();

      function rx(xx, rx) {
        let Kx = new Ox(xx, rx),
          hx = new Hx(Kx);
        try {
          hx.parse()
        } catch (cx) {
          throw cx
        }
        return hx.root
      }
      return tK = rx, rx.default = rx, xx.registerParse(rx), tK
    }

    function LK() {
      if (oK) return DK;
      oK = 1;
      let {
        isClean: xx,
        my: Hx
      } = PK(), Ox = bK(), rx = WK(), Kx = QK(), hx = mK(), cx = (sK(), lK()), Jx = qK(), tx = pK();
      const Sx = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Dx = {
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
        ox = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function ix(xx) {
        return "object" === typeof xx && "function" === typeof xx.then
      }

      function Xx(xx) {
        let Hx = !1,
          Ox = Sx[xx.type];
        return "decl" === xx.type ? Hx = xx.prop.toLowerCase() : "atrule" === xx.type && (Hx = xx.name.toLowerCase()), Hx && xx.append ? [Ox, Ox + "-" + Hx, 0, Ox + "Exit", Ox + "Exit-" + Hx] : Hx ? [Ox, Ox + "-" + Hx, Ox + "Exit", Ox + "Exit-" + Hx] : xx.append ? [Ox, 0, Ox + "Exit"] : [Ox, Ox + "Exit"]
      }

      function Ix(xx) {
        let Hx;
        return Hx = "document" === xx.type ? ["Document", 0, "DocumentExit"] : "root" === xx.type ? ["Root", 0, "RootExit"] : Xx(xx), {
          eventIndex: 0,
          events: Hx,
          iterator: 0,
          node: xx,
          visitorIndex: 0,
          visitors: []
        }
      }

      function jx(Hx) {
        return Hx[xx] = !1, Hx.nodes && Hx.nodes.forEach((xx => jx(xx))), Hx
      }
      let Nx = {};
      class Ax {
        constructor(xx, Ox, rx) {
          let hx;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Ox || null === Ox || "root" !== Ox.type && "document" !== Ox.type)
            if (Ox instanceof Ax || Ox instanceof cx) hx = jx(Ox.root), Ox.map && ("undefined" === typeof rx.map && (rx.map = {}), rx.map.inline || (rx.map.inline = !1), rx.map.prev = Ox.map);
            else {
              let xx = Jx;
              rx.syntax && (xx = rx.syntax.parse), rx.parser && (xx = rx.parser), xx.parse && (xx = xx.parse);
              try {
                hx = xx(Ox, rx)
              } catch (tx) {
                this.processed = !0, this.error = tx
              }
              hx && !hx[Hx] && Kx.rebuild(hx)
            }
          else hx = jx(Ox);
          this.result = new cx(xx, hx, rx), this.helpers = {
            ...Nx,
            postcss: Nx,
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
        handleError(xx, Hx) {
          let Ox = this.result.lastPlugin;
          try {
            Hx && Hx.addToError(xx), this.error = xx, "CssSyntaxError" !== xx.name || xx.plugin ? Ox.postcssVersion : (xx.plugin = Ox.postcssPlugin, xx.setMessage())
          } catch (rx) {
            console && console.error && console.error(rx)
          }
          return xx
        }
        prepareVisitors() {
          this.listeners = {};
          let xx = (xx, Hx, Ox) => {
            this.listeners[Hx] || (this.listeners[Hx] = []), this.listeners[Hx].push([xx, Ox])
          };
          for (let Hx of this.plugins)
            if ("object" === typeof Hx)
              for (let Ox in Hx) {
                if (!Dx[Ox] && /^[A-Z]/.test(Ox)) throw new Error(`Unknown event ${Ox} in ${Hx.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!ox[Ox])
                  if ("object" === typeof Hx[Ox])
                    for (let rx in Hx[Ox]) xx(Hx, "*" === rx ? Ox : Ox + "-" + rx.toLowerCase(), Hx[Ox][rx]);
                  else "function" === typeof Hx[Ox] && xx(Hx, Ox, Hx[Ox])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let xx = 0; xx < this.plugins.length; xx++) {
            let Ox = this.plugins[xx],
              rx = this.runOnRoot(Ox);
            if (ix(rx)) try {
              await rx
            } catch (Hx) {
              throw this.handleError(Hx)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hx = this.result.root;
            for (; !Hx[xx];) {
              Hx[xx] = !0;
              let rx = [Ix(Hx)];
              for (; rx.length > 0;) {
                let xx = this.visitTick(rx);
                if (ix(xx)) try {
                  await xx
                } catch (Ox) {
                  let xx = rx[rx.length - 1].node;
                  throw this.handleError(Ox, xx)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [xx, rx] of this.listeners.OnceExit) {
                this.result.lastPlugin = xx;
                try {
                  if ("document" === Hx.type) {
                    let xx = Hx.nodes.map((xx => rx(xx, this.helpers)));
                    await Promise.all(xx)
                  } else await rx(Hx, this.helpers)
                } catch (Ox) {
                  throw this.handleError(Ox)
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
                let Hx = this.result.root.nodes.map((Hx => xx.Once(Hx, this.helpers)));
                return ix(Hx[0]) ? Promise.all(Hx) : Hx
              }
              return xx.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof xx) return xx(this.result.root, this.result)
          } catch (Hx) {
            throw this.handleError(Hx)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let xx = this.result.opts,
            Hx = rx;
          xx.syntax && (Hx = xx.syntax.stringify), xx.stringifier && (Hx = xx.stringifier), Hx.stringify && (Hx = Hx.stringify);
          let Kx = new Ox(Hx, this.result.root, this.result.opts).generate();
          return this.result.css = Kx[0], this.result.map = Kx[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let xx of this.plugins) {
            if (ix(this.runOnRoot(xx))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Hx = this.result.root;
            for (; !Hx[xx];) Hx[xx] = !0, this.walkSync(Hx);
            if (this.listeners.OnceExit)
              if ("document" === Hx.type)
                for (let xx of Hx.nodes) this.visitSync(this.listeners.OnceExit, xx);
              else this.visitSync(this.listeners.OnceExit, Hx)
          }
          return this.result
        }
        then(xx, Hx) {
          return this.async().then(xx, Hx)
        }
        toString() {
          return this.css
        }
        visitSync(xx, Hx) {
          for (let [rx, Kx] of xx) {
            let xx;
            this.result.lastPlugin = rx;
            try {
              xx = Kx(Hx, this.helpers)
            } catch (Ox) {
              throw this.handleError(Ox, Hx.proxyOf)
            }
            if ("root" !== Hx.type && "document" !== Hx.type && !Hx.parent) return !0;
            if (ix(xx)) throw this.getAsyncError()
          }
        }
        visitTick(Hx) {
          let Ox = Hx[Hx.length - 1],
            {
              node: rx,
              visitors: Kx
            } = Ox;
          if ("root" !== rx.type && "document" !== rx.type && !rx.parent) return void Hx.pop();
          if (Kx.length > 0 && Ox.visitorIndex < Kx.length) {
            let [xx, Hx] = Kx[Ox.visitorIndex];
            Ox.visitorIndex += 1, Ox.visitorIndex === Kx.length && (Ox.visitors = [], Ox.visitorIndex = 0), this.result.lastPlugin = xx;
            try {
              return Hx(rx.toProxy(), this.helpers)
            } catch (cx) {
              throw this.handleError(cx, rx)
            }
          }
          if (0 !== Ox.iterator) {
            let Kx, hx = Ox.iterator;
            for (; Kx = rx.nodes[rx.indexes[hx]];)
              if (rx.indexes[hx] += 1, !Kx[xx]) return Kx[xx] = !0, void Hx.push(Ix(Kx));
            Ox.iterator = 0, delete rx.indexes[hx]
          }
          let hx = Ox.events;
          for (; Ox.eventIndex < hx.length;) {
            let Hx = hx[Ox.eventIndex];
            if (Ox.eventIndex += 1, 0 === Hx) return void(rx.nodes && rx.nodes.length && (rx[xx] = !0, Ox.iterator = rx.getIterator()));
            if (this.listeners[Hx]) return void(Ox.visitors = this.listeners[Hx])
          }
          Hx.pop()
        }
        walkSync(Hx) {
          Hx[xx] = !0;
          let Ox = Xx(Hx);
          for (let rx of Ox)
            if (0 === rx) Hx.nodes && Hx.each((Hx => {
              Hx[xx] || this.walkSync(Hx)
            }));
            else {
              let xx = this.listeners[rx];
              if (xx && this.visitSync(xx, Hx.toProxy())) return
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
      return Ax.registerPostcss = xx => {
        Nx = xx
      }, DK = Ax, Ax.default = Ax, tx.registerLazyResult(Ax), hx.registerLazyResult(Ax), DK
    }

    function VK() {
      if (jK) return IK;
      jK = 1;
      let xx = function() {
          if (XK) return iK;
          XK = 1;
          let xx = bK(),
            Hx = WK(),
            Ox = (sK(), qK());
          const rx = lK();
          class Kx {
            constructor(Ox, Kx, hx) {
              let cx;
              Kx = Kx.toString(), this.stringified = !1, this._processor = Ox, this._css = Kx, this._opts = hx, this._map = void 0;
              let Jx = Hx;
              this.result = new rx(this._processor, cx, this._opts), this.result.css = Kx;
              let tx = this;
              Object.defineProperty(this.result, "root", {
                get: () => tx.root
              });
              let Sx = new xx(Jx, cx, this._opts, Kx);
              if (Sx.isMap()) {
                let [xx, Hx] = Sx.generate();
                xx && (this.result.css = xx), Hx && (this.result.map = Hx)
              } else Sx.clearAnnotation(), this.result.css = Sx.css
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
            then(xx, Hx) {
              return this.async().then(xx, Hx)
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
              let xx, Hx = Ox;
              try {
                xx = Hx(this._css, this._opts)
              } catch (rx) {
                this.error = rx
              }
              if (this.error) throw this.error;
              return this._root = xx, xx
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return iK = Kx, Kx.default = Kx, iK
        }(),
        Hx = LK(),
        Ox = mK(),
        rx = pK();
      class Kx {
        constructor() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(xx)
        }
        normalize(xx) {
          let Hx = [];
          for (let Ox of xx)
            if (!0 === Ox.postcss ? Ox = Ox() : Ox.postcss && (Ox = Ox.postcss), "object" === typeof Ox && Array.isArray(Ox.plugins)) Hx = Hx.concat(Ox.plugins);
            else if ("object" === typeof Ox && Ox.postcssPlugin) Hx.push(Ox);
          else if ("function" === typeof Ox) Hx.push(Ox);
          else {
            if ("object" !== typeof Ox || !Ox.parse && !Ox.stringify) throw new Error(Ox + " is not a PostCSS plugin")
          }
          return Hx
        }
        process(Ox) {
          let rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || rx.parser || rx.stringifier || rx.syntax ? new Hx(this, Ox, rx) : new xx(this, Ox, rx)
        }
        use(xx) {
          return this.plugins = this.plugins.concat(this.normalize([xx])), this
        }
      }
      return IK = Kx, Kx.default = Kx, rx.registerProcessor(Kx), Ox.registerProcessor(Kx), IK
    }
    const wK = Dr(function() {
      if (TK) return fK;
      TK = 1;
      let xx = fr(),
        Hx = FK(),
        Ox = LK(),
        rx = QK(),
        Kx = VK(),
        hx = WK(),
        cx = function() {
          if (AK) return NK;
          AK = 1;
          let xx = FK(),
            Hx = dK(),
            Ox = MK(),
            rx = eK(),
            Kx = GK(),
            hx = pK(),
            cx = RK();

          function Jx(tx, Sx) {
            if (Array.isArray(tx)) return tx.map((xx => Jx(xx)));
            let {
              inputs: Dx,
              ...ox
            } = tx;
            if (Dx) {
              Sx = [];
              for (let xx of Dx) {
                let Ox = {
                  ...xx,
                  __proto__: Kx.prototype
                };
                Ox.map && (Ox.map = {
                  ...Ox.map,
                  __proto__: Hx.prototype
                }), Sx.push(Ox)
              }
            }
            if (ox.nodes && (ox.nodes = tx.nodes.map((xx => Jx(xx, Sx)))), ox.source) {
              let {
                inputId: xx,
                ...Hx
              } = ox.source;
              ox.source = Hx, null != xx && (ox.source.input = Sx[xx])
            }
            if ("root" === ox.type) return new hx(ox);
            if ("decl" === ox.type) return new xx(ox);
            if ("rule" === ox.type) return new cx(ox);
            if ("comment" === ox.type) return new Ox(ox);
            if ("atrule" === ox.type) return new rx(ox);
            throw new Error("Unknown node type: " + tx.type)
          }
          return NK = Jx, Jx.default = Jx, NK
        }(),
        Jx = mK(),
        tx = nK(),
        Sx = MK(),
        Dx = eK(),
        ox = lK(),
        ix = GK(),
        Xx = qK(),
        Ix = EK(),
        jx = RK(),
        Nx = pK(),
        Ax = YK();

      function fx() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return 1 === Hx.length && Array.isArray(Hx[0]) && (Hx = Hx[0]), new Kx(Hx)
      }
      return fx.plugin = function(xx, Hx) {
        let Ox, rx = !1;

        function hx() {
          console && console.warn && !rx && (rx = !0, console.warn(xx + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          let Ox = Hx(...arguments);
          return Ox.postcssPlugin = xx, Ox.postcssVersion = (new Kx).version, Ox
        }
        return Object.defineProperty(hx, "postcss", {
          get: () => (Ox || (Ox = hx()), Ox)
        }), hx.process = function(xx, Hx, Ox) {
          return fx([hx(Ox)]).process(xx, Hx)
        }, hx
      }, fx.stringify = hx, fx.parse = Xx, fx.fromJSON = cx, fx.list = Ix, fx.comment = xx => new Sx(xx), fx.atRule = xx => new Dx(xx), fx.decl = xx => new Hx(xx), fx.rule = xx => new jx(xx), fx.root = xx => new Nx(xx), fx.document = xx => new Jx(xx), fx.CssSyntaxError = xx, fx.Declaration = Hx, fx.Iw = rx, fx.Processor = Kx, fx.Document = Jx, fx.Comment = Sx, fx.Warning = tx, fx.AtRule = Dx, fx.Result = ox, fx.Input = ix, fx.Rule = jx, fx.Root = Nx, fx.Node = Ax, Ox.registerPostcss(fx), fK = fx, fx.default = fx, fK
    }());
    wK.stringify, wK.fromJSON, wK.plugin, wK.parse, wK.list, wK.document, wK.comment, wK.atRule, wK.rule, wK.decl, wK.root, wK.CssSyntaxError, wK.Declaration, wK.Iw, wK.Processor, wK.Document, wK.Comment, wK.Warning, wK.AtRule, wK.Result, wK.Input, wK.Rule, wK.Root, wK.Node;
    var BK = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(BK || {});

    function ZK(xx) {
      const Hx = [];
      for (const Ox in xx) {
        const rx = xx[Ox];
        if ("string" !== typeof rx) continue;
        const Kx = vK(Ox);
        Hx.push(`${Kx}: ${rx};`)
      }
      return Hx.join(" ")
    }
    const gK = /-([a-z])/g,
      CK = /^--[a-zA-Z0-9-]+$/,
      kK = xx => CK.test(xx) ? xx : xx.replace(gK, ((xx, Hx) => Hx ? Hx.toUpperCase() : "")),
      yK = /\B([A-Z])/g,
      vK = xx => xx.replace(yK, "-$1").toLowerCase();
    class xh {
      constructor() {
        cr(this, "parentElement", null), cr(this, "parentNode", null), cr(this, "ownerDocument"), cr(this, "firstChild", null), cr(this, "lastChild", null), cr(this, "previousSibling", null), cr(this, "nextSibling", null), cr(this, "ELEMENT_NODE", 1), cr(this, "TEXT_NODE", 3), cr(this, "nodeType"), cr(this, "nodeName"), cr(this, "RRNodeType")
      }
      get childNodes() {
        const xx = [];
        let Hx = this.firstChild;
        for (; Hx;) xx.push(Hx), Hx = Hx.nextSibling;
        return xx
      }
      contains(xx) {
        if (!(xx instanceof xh)) return !1;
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
      insertBefore(xx, Hx) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(xx) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class Hh extends xh {
      constructor() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        super(Hx), cr(this, "nodeType", 9), cr(this, "nodeName", "#document"), cr(this, "compatMode", "CSS1Compat"), cr(this, "RRNodeType", BK.Document), cr(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((xx => xx.RRNodeType === BK.Element && "HTML" === xx.tagName)) || null
      }
      get body() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === BK.Element && "BODY" === xx.tagName))) || null
      }
      get head() {
        var xx;
        return (null == (xx = this.documentElement) ? void 0 : xx.childNodes.find((xx => xx.RRNodeType === BK.Element && "HEAD" === xx.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(xx) {
        const Hx = xx.RRNodeType;
        if ((Hx === BK.Element || Hx === BK.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === Hx))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Hx===BK.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Ox = Dh(this, xx);
        return Ox.parentElement = null, Ox
      }
      insertBefore(xx, Hx) {
        const Ox = xx.RRNodeType;
        if ((Ox === BK.Element || Ox === BK.DocumentType) && this.childNodes.some((xx => xx.RRNodeType === Ox))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Ox===BK.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const rx = oh(this, xx, Hx);
        return rx.parentElement = null, rx
      }
      removeChild(xx) {
        return ih(this, xx)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(xx) {
        let Hx;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === xx ? Hx = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === xx && (Hx = "-//W3C//DTD HTML 4.0 Transitional//EN"), Hx) {
          const xx = this.createDocumentType("html", Hx, "");
          this.open(), this.appendChild(xx)
        }
      }
      createDocument(xx, Hx, Ox) {
        return new Hh
      }
      createDocumentType(xx, Hx, Ox) {
        const rx = new Oh(xx, Hx, Ox);
        return rx.ownerDocument = this, rx
      }
      createElement(xx) {
        const Hx = new rh(xx);
        return Hx.ownerDocument = this, Hx
      }
      createElementNS(xx, Hx) {
        return this.createElement(Hx)
      }
      createTextNode(xx) {
        const Hx = new ch(xx);
        return Hx.ownerDocument = this, Hx
      }
      createComment(xx) {
        const Hx = new Jh(xx);
        return Hx.ownerDocument = this, Hx
      }
      createCDATASection(xx) {
        const Hx = new th(xx);
        return Hx.ownerDocument = this, Hx
      }
      toString() {
        return "RRDocument"
      }
    }
    class Oh extends xh {
      constructor(xx, Hx, Ox) {
        super(), cr(this, "nodeType", 10), cr(this, "RRNodeType", BK.DocumentType), cr(this, "name"), cr(this, "publicId"), cr(this, "systemId"), cr(this, "textContent", null), this.name = xx, this.publicId = Hx, this.systemId = Ox, this.nodeName = xx
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class rh extends xh {
      constructor(xx) {
        super(), cr(this, "nodeType", 1), cr(this, "RRNodeType", BK.Element), cr(this, "tagName"), cr(this, "attributes", {}), cr(this, "shadowRoot", null), cr(this, "scrollLeft"), cr(this, "scrollTop"), this.tagName = xx.toUpperCase(), this.nodeName = xx.toUpperCase()
      }
      get textContent() {
        let xx = "";
        return this.childNodes.forEach((Hx => xx += Hx.textContent)), xx
      }
      set textContent(xx) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(xx))
      }
      get classList() {
        return new Sh(this.attributes.class, (xx => {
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
            const Hx = {},
              Ox = /:(.+)/;
            return xx.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(xx) {
              if (xx) {
                const rx = xx.split(Ox);
                rx.length > 1 && (Hx[kK(rx[0].trim())] = rx[1].trim())
              }
            })), Hx
          }(this.attributes.style) : {},
          Hx = /\B([A-Z])/g;
        return xx.setProperty = (Ox, rx, Kx) => {
          if (Hx.test(Ox)) return;
          const hx = kK(Ox);
          rx ? xx[hx] = rx : delete xx[hx], "important" === Kx && (xx[hx] += " !important"), this.attributes.style = ZK(xx)
        }, xx.removeProperty = Ox => {
          if (Hx.test(Ox)) return "";
          const rx = kK(Ox),
            Kx = xx[rx] || "";
          return delete xx[rx], this.attributes.style = ZK(xx), Kx
        }, xx
      }
      getAttribute(xx) {
        return void 0 === this.attributes[xx] ? null : this.attributes[xx]
      }
      setAttribute(xx, Hx) {
        this.attributes[xx] = Hx
      }
      setAttributeNS(xx, Hx, Ox) {
        this.setAttribute(Hx, Ox)
      }
      removeAttribute(xx) {
        delete this.attributes[xx]
      }
      appendChild(xx) {
        return Dh(this, xx)
      }
      insertBefore(xx, Hx) {
        return oh(this, xx, Hx)
      }
      removeChild(xx) {
        return ih(this, xx)
      }
      attachShadow(xx) {
        const Hx = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Hx, Hx
      }
      dispatchEvent(xx) {
        return !0
      }
      toString() {
        let xx = "";
        for (const Hx in this.attributes) xx += `${Hx}="${this.attributes[Hx]}" `;
        return `${this.tagName} ${xx}`
      }
    }
    class Kh extends rh {
      constructor() {
        super(...arguments), cr(this, "currentTime"), cr(this, "volume"), cr(this, "paused"), cr(this, "muted"), cr(this, "playbackRate"), cr(this, "loop")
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
    class hh extends rh {
      constructor() {
        super(...arguments), cr(this, "tagName", "DIALOG"), cr(this, "nodeName", "DIALOG")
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
    class ch extends xh {
      constructor(xx) {
        super(), cr(this, "nodeType", 3), cr(this, "nodeName", "#text"), cr(this, "RRNodeType", BK.Text), cr(this, "data"), this.data = xx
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
    class Jh extends xh {
      constructor(xx) {
        super(), cr(this, "nodeType", 8), cr(this, "nodeName", "#comment"), cr(this, "RRNodeType", BK.Comment), cr(this, "data"), this.data = xx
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
    class th extends xh {
      constructor(xx) {
        super(), cr(this, "nodeName", "#cdata-section"), cr(this, "nodeType", 4), cr(this, "RRNodeType", BK.CDATA), cr(this, "data"), this.data = xx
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
    class Sh {
      constructor(xx, Hx) {
        var Ox = this;
        if (cr(this, "onChange"), cr(this, "classes", []), cr(this, "add", (function() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            for (const Kx of Hx) {
              const xx = String(Kx);
              Ox.classes.indexOf(xx) >= 0 || Ox.classes.push(xx)
            }
            Ox.onChange && Ox.onChange(Ox.classes.join(" "))
          })), cr(this, "remove", (function() {
            for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
            Ox.classes = Ox.classes.filter((xx => -1 === Hx.indexOf(xx))), Ox.onChange && Ox.onChange(Ox.classes.join(" "))
          })), xx) {
          const Hx = xx.trim().split(/\s+/);
          this.classes.push(...Hx)
        }
        this.onChange = Hx
      }
    }

    function Dh(xx, Hx) {
      return Hx.parentNode && Hx.parentNode.removeChild(Hx), xx.lastChild ? (xx.lastChild.nextSibling = Hx, Hx.previousSibling = xx.lastChild) : (xx.firstChild = Hx, Hx.previousSibling = null), xx.lastChild = Hx, Hx.nextSibling = null, Hx.parentNode = xx, Hx.parentElement = xx, Hx.ownerDocument = xx.ownerDocument, Hx
    }

    function oh(xx, Hx, Ox) {
      if (!Ox) return Dh(xx, Hx);
      if (Ox.parentNode !== xx) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Hx === Ox || (Hx.parentNode && Hx.parentNode.removeChild(Hx), Hx.previousSibling = Ox.previousSibling, Ox.previousSibling = Hx, Hx.nextSibling = Ox, Hx.previousSibling ? Hx.previousSibling.nextSibling = Hx : xx.firstChild = Hx, Hx.parentElement = xx, Hx.parentNode = xx, Hx.ownerDocument = xx.ownerDocument), Hx
    }

    function ih(xx, Hx) {
      if (Hx.parentNode !== xx) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Hx.previousSibling ? Hx.previousSibling.nextSibling = Hx.nextSibling : xx.firstChild = Hx.nextSibling, Hx.nextSibling ? Hx.nextSibling.previousSibling = Hx.previousSibling : xx.lastChild = Hx.previousSibling, Hx.previousSibling = null, Hx.nextSibling = null, Hx.parentElement = null, Hx.parentNode = null, Hx
    }
    var Xh = (xx => (xx[xx.PLACEHOLDER = 0] = "PLACEHOLDER", xx[xx.ELEMENT_NODE = 1] = "ELEMENT_NODE", xx[xx.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", xx[xx.TEXT_NODE = 3] = "TEXT_NODE", xx[xx.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", xx[xx.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", xx[xx.ENTITY_NODE = 6] = "ENTITY_NODE", xx[xx.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", xx[xx.COMMENT_NODE = 8] = "COMMENT_NODE", xx[xx.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", xx[xx.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", xx[xx.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", xx))(Xh || {});
    const Ih = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      jh = {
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
    let Nh = null;

    function Ah(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Hx.mirror || Hx.ownerDocument.mirror;
      xx = function(xx, Hx, Ox, rx) {
          var Kx;
          Ox.afterAppend && !Nh && (Nh = new WeakSet, setTimeout((() => {
            Nh = null
          }), 0));
          if (!ah(xx, Hx)) {
            const hx = Th(Hx, Ox.mirror, rx);
            null == (Kx = xx.parentNode) || Kx.replaceChild(hx, xx), xx = hx
          }
          switch (Hx.RRNodeType) {
            case BK.Document:
              if (!Ph(xx, Hx, Ox.mirror, rx)) {
                const Kx = rx.getMeta(Hx);
                Kx && (Ox.mirror.removeNodeFromMap(xx), xx.close(), xx.open(), Ox.mirror.add(xx, Kx), null == Nh || Nh.add(xx))
              }
              break;
            case BK.Element: {
              const Kx = xx,
                hx = Hx;
              switch (hx.tagName) {
                case "IFRAME": {
                  const Kx = xx.contentDocument;
                  if (!Kx) break;
                  Ah(Kx, Hx.contentDocument, Ox, rx);
                  break
                }
              }
              hx.shadowRoot && (Kx.shadowRoot || Kx.attachShadow({
                  mode: "open"
                }), fh(Kx.shadowRoot, hx.shadowRoot, Ox, rx)),
                function(xx, Hx, Ox) {
                  const rx = xx.attributes,
                    Kx = Hx.attributes;
                  for (const cx in Kx) {
                    const rx = Kx[cx],
                      Jx = Ox.getMeta(Hx);
                    if ((null == Jx ? void 0 : Jx.isSVG) && Ih[cx]) xx.setAttributeNS(Ih[cx], cx, rx);
                    else if ("CANVAS" === Hx.tagName && "rr_dataURL" === cx) {
                      const Hx = document.createElement("img");
                      Hx.src = rx, Hx.onload = () => {
                        const Ox = xx.getContext("2d");
                        Ox && Ox.drawImage(Hx, 0, 0, Hx.width, Hx.height)
                      }
                    } else {
                      if ("IFRAME" === Hx.tagName && "srcdoc" === cx) continue;
                      try {
                        xx.setAttribute(cx, rx)
                      } catch (hx) {
                        console.warn(hx)
                      }
                    }
                  }
                  for (const {
                      name: cx
                    }
                    of Array.from(rx)) cx in Kx || xx.removeAttribute(cx);
                  Hx.scrollLeft && (xx.scrollLeft = Hx.scrollLeft), Hx.scrollTop && (xx.scrollTop = Hx.scrollTop)
                }(Kx, hx, rx);
              break
            }
          }
          return xx
        }(xx, Hx, Ox, rx), fh(xx, Hx, Ox, rx),
        function(xx, Hx, Ox) {
          var rx;
          switch (Hx.RRNodeType) {
            case BK.Document: {
              const xx = Hx.scrollData;
              xx && Ox.applyScroll(xx, !0);
              break
            }
            case BK.Element: {
              const rx = xx,
                hx = Hx;
              switch (hx.scrollData && Ox.applyScroll(hx.scrollData, !0), hx.inputData && Ox.applyInput(hx.inputData), hx.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Hx = xx,
                    Ox = hx;
                  void 0 !== Ox.paused && (Ox.paused ? Hx.pause() : Hx.play()), void 0 !== Ox.muted && (Hx.muted = Ox.muted), void 0 !== Ox.volume && (Hx.volume = Ox.volume), void 0 !== Ox.currentTime && (Hx.currentTime = Ox.currentTime), void 0 !== Ox.playbackRate && (Hx.playbackRate = Ox.playbackRate), void 0 !== Ox.loop && (Hx.loop = Ox.loop);
                  break
                }
                case "CANVAS": {
                  const Kx = Hx;
                  if (null !== Kx.rr_dataURL) {
                    const xx = document.createElement("img");
                    xx.onload = () => {
                      const Hx = rx.getContext("2d");
                      Hx && Hx.drawImage(xx, 0, 0, xx.width, xx.height)
                    }, xx.src = Kx.rr_dataURL
                  }
                  Kx.canvasMutations.forEach((Hx => Ox.applyCanvas(Hx.event, Hx.mutation, xx)));
                  break
                }
                case "STYLE": {
                  const xx = rx.sheet;
                  xx && Hx.rules.forEach((Hx => Ox.applyStyleSheetMutation(Hx, xx)));
                  break
                }
                case "DIALOG": {
                  const xx = rx,
                    Hx = hx,
                    Ox = xx.open,
                    cx = xx.matches("dialog:modal"),
                    Jx = Hx.open,
                    tx = Hx.isModal,
                    Sx = cx !== tx,
                    Dx = Ox !== Jx;
                  if ((Sx || Ox && Dx) && xx.close(), Jx && (Dx || Sx)) try {
                    tx ? xx.showModal() : xx.show()
                  } catch (Kx) {
                    console.warn(Kx)
                  }
                  break
                }
              }
              break
            }
            case BK.Text:
            case BK.Comment:
            case BK.CDATA:
              xx.textContent !== Hx.data && (xx.textContent = Hx.data)
          }(null == Nh ? void 0 : Nh.has(xx)) && (Nh.delete(xx), null == (rx = Ox.afterAppend) || rx.call(Ox, xx, Ox.mirror.getId(xx)))
        }(xx, Hx, Ox)
    }

    function fh(xx, Hx, Ox, rx) {
      const Kx = Array.from(xx.childNodes),
        hx = Hx.childNodes;
      if (0 === Kx.length && 0 === hx.length) return;
      let cx, Jx, tx = 0,
        Sx = Kx.length - 1,
        Dx = 0,
        ox = hx.length - 1,
        ix = Kx[tx],
        Xx = Kx[Sx],
        Ix = hx[Dx],
        jx = hx[ox];
      for (; tx <= Sx && Dx <= ox;)
        if (void 0 === ix) ix = Kx[++tx];
        else if (void 0 === Xx) Xx = Kx[--Sx];
      else if (Ph(ix, Ix, Ox.mirror, rx)) ix = Kx[++tx], Ix = hx[++Dx];
      else if (Ph(Xx, jx, Ox.mirror, rx)) Xx = Kx[--Sx], jx = hx[--ox];
      else if (Ph(ix, jx, Ox.mirror, rx)) {
        try {
          xx.insertBefore(ix, Xx.nextSibling)
        } catch (fx) {
          console.warn(fx)
        }
        ix = Kx[++tx], jx = hx[--ox]
      } else if (Ph(Xx, Ix, Ox.mirror, rx)) {
        try {
          xx.insertBefore(Xx, ix)
        } catch (fx) {
          console.warn(fx)
        }
        Xx = Kx[--Sx], Ix = hx[++Dx]
      } else {
        if (!cx) {
          cx = {};
          for (let xx = tx; xx <= Sx; xx++) {
            const Hx = Kx[xx];
            Hx && Ox.mirror.hasNode(Hx) && (cx[Ox.mirror.getId(Hx)] = xx)
          }
        }
        Jx = cx[rx.getId(Ix)];
        const Hx = Kx[Jx];
        if (void 0 !== Jx && Hx && Ph(Hx, Ix, Ox.mirror, rx)) {
          try {
            xx.insertBefore(Hx, ix)
          } catch (fx) {
            console.warn(fx)
          }
          Kx[Jx] = void 0
        } else {
          const Hx = Th(Ix, Ox.mirror, rx);
          "#document" === xx.nodeName && ix && (Hx.nodeType === Hx.DOCUMENT_TYPE_NODE && ix.nodeType === ix.DOCUMENT_TYPE_NODE || Hx.nodeType === Hx.ELEMENT_NODE && ix.nodeType === ix.ELEMENT_NODE) && (xx.removeChild(ix), Ox.mirror.removeNodeFromMap(ix), ix = Kx[++tx]);
          try {
            xx.insertBefore(Hx, ix || null)
          } catch (fx) {
            console.warn(fx)
          }
        }
        Ix = hx[++Dx]
      }
      if (tx > Sx) {
        const Hx = hx[ox + 1];
        let Kx = null;
        for (Hx && (Kx = Ox.mirror.qKx(rx.getId(Hx))); Dx <= ox; ++Dx) {
          const Hx = Th(hx[Dx], Ox.mirror, rx);
          try {
            xx.insertBefore(Hx, Kx)
          } catch (fx) {
            console.warn(fx)
          }
        }
      } else if (Dx > ox)
        for (; tx <= Sx; tx++) {
          const Hx = Kx[tx];
          if (Hx && Hx.parentNode === xx) try {
            xx.removeChild(Hx), Ox.mirror.removeNodeFromMap(Hx)
          } catch (fx) {
            console.warn(fx)
          }
        }
      let Nx = xx.firstChild,
        Ax = Hx.firstChild;
      for (; null !== Nx && null !== Ax;) Ah(Nx, Ax, Ox, rx), Nx = Nx.nextSibling, Ax = Ax.nextSibling
    }

    function Th(xx, Hx, Ox) {
      const rx = Ox.getId(xx),
        Kx = Ox.getMeta(xx);
      let hx = null;
      if (rx > -1 && (hx = Hx.qKx(rx)), null !== hx && ah(hx, xx)) return hx;
      switch (xx.RRNodeType) {
        case BK.Document:
          hx = new Document;
          break;
        case BK.DocumentType:
          hx = document.implementation.createDocumentType(xx.name, xx.publicId, xx.systemId);
          break;
        case BK.Element: {
          let Hx = xx.tagName.toLowerCase();
          Hx = jh[Hx] || Hx, hx = Kx && "isSVG" in Kx && (null == Kx ? void 0 : Kx.isSVG) ? document.createElementNS(Ih.svg, Hx) : document.createElement(xx.tagName);
          break
        }
        case BK.Text:
          hx = document.createTextNode(xx.data);
          break;
        case BK.Comment:
          hx = document.createComment(xx.data);
          break;
        case BK.CDATA:
          hx = document.createCDATASection(xx.data)
      }
      Kx && Hx.add(hx, {
        ...Kx
      });
      try {
        null == Nh || Nh.add(hx)
      } catch (cx) {}
      return hx
    }

    function ah(xx, Hx) {
      return xx.nodeType === Hx.nodeType && (xx.nodeType !== xx.ELEMENT_NODE || xx.tagName.toUpperCase() === Hx.tagName)
    }

    function Ph(xx, Hx, Ox, rx) {
      const Kx = Ox.getId(xx),
        hx = rx.getId(Hx);
      return -1 !== Kx && Kx === hx && ah(xx, Hx)
    }
    class zh extends Hh {
      constructor(xx) {
        super(), cr(this, "UNSERIALIZED_STARTING_ID", -2), cr(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), cr(this, "mirror", new lh), cr(this, "scrollData", null), xx && (this.mirror = xx)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(xx, Hx, Ox) {
        return new zh
      }
      createDocumentType(xx, Hx, Ox) {
        const rx = new Wh(xx, Hx, Ox);
        return rx.ownerDocument = this, rx
      }
      createElement(xx) {
        const Hx = xx.toUpperCase();
        let Ox;
        switch (Hx) {
          case "AUDIO":
          case "VIDEO":
            Ox = new Fh(Hx);
            break;
          case "IFRAME":
            Ox = new bh(Hx, this.mirror);
            break;
          case "CANVAS":
            Ox = new dh(Hx);
            break;
          case "STYLE":
            Ox = new Gh(Hx);
            break;
          case "DIALOG":
            Ox = new uh(Hx);
            break;
          default:
            Ox = new Yh(Hx)
        }
        return Ox.ownerDocument = this, Ox
      }
      createComment(xx) {
        const Hx = new Qh(xx);
        return Hx.ownerDocument = this, Hx
      }
      createCDATASection(xx) {
        const Hx = new mh(xx);
        return Hx.ownerDocument = this, Hx
      }
      createTextNode(xx) {
        const Hx = new Mh(xx);
        return Hx.ownerDocument = this, Hx
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const Wh = Oh;
    class Yh extends rh {
      constructor() {
        super(...arguments), cr(this, "inputData", null), cr(this, "scrollData", null)
      }
    }
    class Fh extends Kh {}
    class uh extends hh {}
    class dh extends Yh {
      constructor() {
        super(...arguments), cr(this, "rr_dataURL", null), cr(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class Gh extends Yh {
      constructor() {
        super(...arguments), cr(this, "rules", [])
      }
    }
    class bh extends Yh {
      constructor(xx, Hx) {
        super(xx), cr(this, "contentDocument", new zh), this.contentDocument.mirror = Hx
      }
    }
    const Mh = ch,
      Qh = Jh,
      mh = th;

    function sh(xx, Hx, Ox, rx) {
      let Kx;
      switch (xx.nodeType) {
        case Xh.DOCUMENT_NODE:
          rx && "IFRAME" === rx.nodeName ? Kx = rx.contentDocument : (Kx = Hx, Kx.compatMode = xx.compatMode);
          break;
        case Xh.DOCUMENT_TYPE_NODE: {
          const Ox = xx;
          Kx = Hx.createDocumentType(Ox.name, Ox.publicId, Ox.systemId);
          break
        }
        case Xh.ELEMENT_NODE: {
          const Ox = xx,
            rx = (hx = Ox) instanceof HTMLFormElement ? "FORM" : hx.tagName.toUpperCase();
          Kx = Hx.createElement(rx);
          const cx = Kx;
          for (const {
              name: xx,
              value: Hx
            }
            of Array.from(Ox.attributes)) cx.attributes[xx] = Hx;
          Ox.scrollLeft && (cx.scrollLeft = Ox.scrollLeft), Ox.scrollTop && (cx.scrollTop = Ox.scrollTop);
          break
        }
        case Xh.TEXT_NODE:
          Kx = Hx.createTextNode(xx.textContent || "");
          break;
        case Xh.CDATA_SECTION_NODE:
          Kx = Hx.createCDATASection(xx.data);
          break;
        case Xh.COMMENT_NODE:
          Kx = Hx.createComment(xx.textContent || "");
          break;
        case Xh.DOCUMENT_FRAGMENT_NODE:
          Kx = rx.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var hx;
      let cx = Ox.getMeta(xx);
      return Hx instanceof zh && (cx || (cx = eh(Kx, Hx.unserializedId), Ox.add(xx, cx)), Hx.mirror.add(Kx, {
        ...cx
      })), Kx
    }

    function nh(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Sr,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new zh;
      return function xx(rx, Kx) {
        const hx = sh(rx, Ox, Hx, Kx);
        if (null !== hx)
          if ("IFRAME" !== (null == Kx ? void 0 : Kx.nodeName) && rx.nodeType !== Xh.DOCUMENT_FRAGMENT_NODE && (null == Kx || Kx.appendChild(hx), hx.parentNode = Kx, hx.parentElement = Kx), "IFRAME" === rx.nodeName) {
            const Hx = rx.contentDocument;
            Hx && xx(Hx, hx)
          } else rx.nodeType !== Xh.DOCUMENT_NODE && rx.nodeType !== Xh.ELEMENT_NODE && rx.nodeType !== Xh.DOCUMENT_FRAGMENT_NODE || (rx.nodeType === Xh.ELEMENT_NODE && rx.shadowRoot && xx(rx.shadowRoot, hx), rx.childNodes.forEach((Hx => xx(Hx, hx))))
      }(xx, null), Ox
    }
    class lh {
      constructor() {
        cr(this, "idNodeMap", new Map), cr(this, "nodeMetaMap", new WeakMap)
      }
      getId(xx) {
        var Hx;
        if (!xx) return -1;
        return (null == (Hx = this.getMeta(xx)) ? void 0 : Hx.id) ?? -1
      }
      qKx(xx) {
        return this.idNodeMap.get(xx) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(xx) {
        return this.nodeMetaMap.get(xx) || null
      }
      removeNodeFromMap(xx) {
        const Hx = this.getId(xx);
        this.idNodeMap.delete(Hx), xx.childNodes && xx.childNodes.forEach((xx => this.removeNodeFromMap(xx)))
      }
      has(xx) {
        return this.idNodeMap.has(xx)
      }
      hasNode(xx) {
        return this.nodeMetaMap.has(xx)
      }
      add(xx, Hx) {
        const Ox = Hx.id;
        this.idNodeMap.set(Ox, xx), this.nodeMetaMap.set(xx, Hx)
      }
      replace(xx, Hx) {
        const Ox = this.qKx(xx);
        if (Ox) {
          const xx = this.nodeMetaMap.get(Ox);
          xx && this.nodeMetaMap.set(Hx, xx)
        }
        this.idNodeMap.set(xx, Hx)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function eh(xx, Hx) {
      switch (xx.RRNodeType) {
        case BK.Document:
          return {
            id: Hx, type: xx.RRNodeType, childNodes: []
          };
        case BK.DocumentType: {
          const Ox = xx;
          return {
            id: Hx,
            type: xx.RRNodeType,
            name: Ox.name,
            publicId: Ox.publicId,
            systemId: Ox.systemId
          }
        }
        case BK.Element:
          return {
            id: Hx, type: xx.RRNodeType, tagName: xx.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case BK.Text:
        case BK.Comment:
          return {
            id: Hx, type: xx.RRNodeType, textContent: xx.textContent || ""
          };
        case BK.CDATA:
          return {
            id: Hx, type: xx.RRNodeType, textContent: ""
          }
      }
    }
    const ph = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Eh = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Rh = {},
      Uh = {};

    function qh(xx) {
      if (Rh[xx]) return Rh[xx];
      const Hx = globalThis[xx],
        Ox = Hx.prototype,
        rx = xx in ph ? ph[xx] : void 0,
        Kx = Boolean(rx && rx.every((xx => {
          var Hx, rx;
          return Boolean(null == (rx = null == (Hx = Object.getOwnPropertyDescriptor(Ox, xx)) ? void 0 : Hx.get) ? void 0 : rx.toString().includes("[native code]"))
        }))),
        hx = xx in Eh ? Eh[xx] : void 0,
        cx = Boolean(hx && hx.every((xx => {
          var Hx;
          return "function" === typeof Ox[xx] && (null == (Hx = Ox[xx]) ? void 0 : Hx.toString().includes("[native code]"))
        })));
      if (Kx && cx && !globalThis.Zone) return Rh[xx] = Hx.prototype, Hx.prototype;
      try {
        const rx = document.createElement("iframe");
        rx.style.display = "none", document.body.appendChild(rx);
        const Kx = rx.contentWindow;
        if (!Kx) return Hx.prototype;
        const hx = Kx[xx].prototype;
        if (!hx) return rx.remove(), Ox;
        const cx = navigator.userAgent;
        return cx.includes("Safari") && !cx.includes("Chrome") ? (rx.classList.add("rr-block"), rx.setAttribute("__rrwebUntaintedMutationObserver", ""), Uh[xx] = () => rx.remove()) : rx.remove(), Rh[xx] = hx
      } catch {
        return Ox
      }
    }
    const Lh = {};

    function Vh(xx, Hx, Ox) {
      var rx, Kx;
      const hx = null == (rx = Lh[xx]) ? void 0 : rx[Ox];
      if (hx) return hx.call(Hx);
      const cx = qh(xx),
        Jx = null == (Kx = Object.getOwnPropertyDescriptor(cx, Ox)) ? void 0 : Kx.get;
      return Jx ? ((Lh[xx] || (Lh[xx] = {}))[Ox] = Jx, Jx.call(Hx)) : Hx[Ox]
    }
    const wh = {};

    function Bh(xx, Hx, Ox) {
      const rx = `${xx}.${String(Ox)}`;
      if (wh[rx]) return wh[rx].bind(Hx);
      const Kx = qh(xx)[Ox];
      return "function" !== typeof Kx ? Hx[Ox] : (wh[rx] = Kx, Kx.bind(Hx))
    }

    function Zh() {
      return [qh("MutationObserver").constructor, Uh.MutationObserver ?? (() => {})]
    }
    let gh = Date.now;

    function Ch(xx, Hx, Ox) {
      try {
        if (!(Hx in xx)) return () => {};
        const rx = xx[Hx],
          Kx = Ox(rx);
        return "function" === typeof Kx && (Kx.prototype = Kx.prototype || {}, Object.defineProperties(Kx, {
          __rrweb_original__: {
            enumerable: !1,
            value: rx
          }
        })), xx[Hx] = Kx, () => {
          xx[Hx] = rx
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (gh = () => (new Date).getTime());
    const kh = {
      ownerDocument: function(xx) {
        return Vh("Node", xx, "ownerDocument")
      },
      childNodes: function(xx) {
        return Vh("Node", xx, "childNodes")
      },
      parentNode: function(xx) {
        return Vh("Node", xx, "parentNode")
      },
      parentElement: function(xx) {
        return Vh("Node", xx, "parentElement")
      },
      textContent: function(xx) {
        return Vh("Node", xx, "textContent")
      },
      firstChild: function(xx) {
        return Vh("Node", xx, "firstChild")
      },
      lastChild: function(xx) {
        return Vh("Node", xx, "lastChild")
      },
      nextSibling: function(xx) {
        return Vh("Node", xx, "nextSibling")
      },
      previousSibling: function(xx) {
        return Vh("Node", xx, "previousSibling")
      },
      contains: function(xx, Hx) {
        return Bh("Node", xx, "contains")(Hx)
      },
      getRootNode: function(xx) {
        return Bh("Node", xx, "getRootNode")()
      },
      host: function(xx) {
        return xx && "host" in xx ? Vh("ShadowRoot", xx, "host") : null
      },
      styleSheets: function(xx) {
        return xx.styleSheets
      },
      shadowRoot: function(xx) {
        return xx && "shadowRoot" in xx ? Vh("Element", xx, "shadowRoot") : null
      },
      querySelector: function(xx, Hx) {
        return Vh("Element", xx, "querySelector")(Hx)
      },
      querySelectorAll: function(xx, Hx) {
        return Vh("Element", xx, "querySelectorAll")(Hx)
      },
      nowTimestamp: gh,
      mutationObserverCtor: Zh,
      patch: Ch
    };

    function yh(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const rx = {
        capture: !0,
        passive: !0
      };
      return Ox.addEventListener(xx, Hx, rx), () => Ox.removeEventListener(xx, Hx, rx)
    }
    const vh = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let xc = {
      map: {},
      getId: () => (console.error(vh), -1),
      qKx: () => (console.error(vh), null),
      removeNodeFromMap() {
        console.error(vh)
      },
      has: () => (console.error(vh), !1),
      reset() {
        console.error(vh)
      }
    };

    function Hc(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        rx = null,
        Kx = 0;
      return function() {
        for (var hx = arguments.length, cx = new Array(hx), Jx = 0; Jx < hx; Jx++) cx[Jx] = arguments[Jx];
        const tx = Date.now();
        Kx || !1 !== Ox.leading || (Kx = tx);
        const Sx = Hx - (tx - Kx),
          Dx = this;
        Sx <= 0 || Sx > Hx ? (rx && (clearTimeout(rx), rx = null), Kx = tx, xx.apply(Dx, cx)) : rx || !1 === Ox.trailing || (rx = setTimeout((() => {
          Kx = !1 === Ox.leading ? 0 : Date.now(), rx = null, xx.apply(Dx, cx)
        }), Sx))
      }
    }

    function Oc(xx, Hx, Ox, rx) {
      let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const hx = Kx.Object.getOwnPropertyDescriptor(xx, Hx);
      return Kx.Object.defineProperty(xx, Hx, rx ? Ox : {
        set(xx) {
          setTimeout((() => {
            Ox.set.call(this, xx)
          }), 0), hx && hx.set && hx.set.call(this, xx)
        }
      }), () => Oc(xx, Hx, hx || {}, !0)
    }

    function rc(xx) {
      var Hx, Ox, rx, Kx;
      const hx = xx.document;
      return {
        left: hx.scrollingElement ? hx.scrollingElement.scrollLeft : void 0 !== xx.pageXOffset ? xx.pageXOffset : hx.documentElement.scrollLeft || (null == hx ? void 0 : hx.body) && (null == (Hx = kh.parentElement(hx.body)) ? void 0 : Hx.scrollLeft) || (null == (Ox = null == hx ? void 0 : hx.body) ? void 0 : Ox.scrollLeft) || 0,
        top: hx.scrollingElement ? hx.scrollingElement.scrollTop : void 0 !== xx.pageYOffset ? xx.pageYOffset : (null == hx ? void 0 : hx.documentElement.scrollTop) || (null == hx ? void 0 : hx.body) && (null == (rx = kh.parentElement(hx.body)) ? void 0 : rx.scrollTop) || (null == (Kx = null == hx ? void 0 : hx.body) ? void 0 : Kx.scrollTop) || 0
      }
    }

    function Kc() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function hc() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function cc(xx) {
      if (!xx) return null;
      return xx.nodeType === xx.ELEMENT_NODE ? xx : kh.parentElement(xx)
    }

    function Jc(xx, Hx, Ox, rx) {
      if (!xx) return !1;
      const Kx = cc(xx);
      if (!Kx) return !1;
      try {
        if ("string" === typeof Hx) {
          if (Kx.classList.contains(Hx)) return !0;
          if (rx && null !== Kx.closest("." + Hx)) return !0
        } else if (rH(Kx, Hx, rx)) return !0
      } catch (hx) {}
      if (Ox) {
        if (Kx.matches(Ox)) return !0;
        if (rx && null !== Kx.closest(Ox)) return !0
      }
      return !1
    }

    function tc(xx, Hx) {
      return -1 !== Hx.getId(xx)
    }

    function Sc(xx, Hx, Ox) {
      return !("TITLE" !== xx.tagName || !Ox.headTitleMutations) || -2 === Hx.getId(xx)
    }

    function Dc(xx, Hx) {
      if (Px(xx)) return !1;
      const Ox = Hx.getId(xx);
      if (!Hx.has(Ox)) return !0;
      const rx = kh.parentNode(xx);
      return (!rx || rx.nodeType !== xx.DOCUMENT_NODE) && (!rx || Dc(rx, Hx))
    }

    function oc(xx) {
      return Boolean(xx.changedTouches)
    }

    function ic() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in xx && !xx.NodeList.prototype.forEach && (xx.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in xx && !xx.DOMTokenList.prototype.forEach && (xx.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function Xc(xx) {
      const Hx = {},
        Ox = (xx, Ox) => {
          const rx = {
            value: xx,
            parent: Ox,
            children: []
          };
          return Hx[xx.node.id] = rx, rx
        },
        rx = [];
      for (const Kx of xx) {
        const {
          nextId: xx,
          parentId: hx
        } = Kx;
        if (xx && xx in Hx) {
          const hx = Hx[xx];
          if (hx.parent) {
            const xx = hx.parent.children.indexOf(hx);
            hx.parent.children.splice(xx, 0, Ox(Kx, hx.parent))
          } else {
            const xx = rx.indexOf(hx);
            rx.splice(xx, 0, Ox(Kx, null))
          }
        } else if (hx in Hx) {
          const xx = Hx[hx];
          xx.children.push(Ox(Kx, xx))
        } else rx.push(Ox(Kx, null))
      }
      return rx
    }

    function Ic(xx, Hx) {
      Hx(xx.value);
      for (let Ox = xx.children.length - 1; Ox >= 0; Ox--) Ic(xx.children[Ox], Hx)
    }

    function jc(xx, Hx) {
      return Boolean("IFRAME" === xx.nodeName && Hx.getMeta(xx))
    }

    function Nc(xx, Hx) {
      return Boolean("LINK" === xx.nodeName && xx.nodeType === xx.ELEMENT_NODE && xx.getAttribute && "stylesheet" === xx.getAttribute("rel") && Hx.getMeta(xx))
    }

    function Ac(xx, Hx) {
      var Ox, rx;
      const Kx = null == (rx = null == (Ox = xx.ownerDocument) ? void 0 : Ox.defaultView) ? void 0 : rx.frameElement;
      if (!Kx || Kx === Hx) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const hx = Kx.getBoundingClientRect(),
        cx = Ac(Kx, Hx),
        Jx = hx.height / Kx.clientHeight;
      return {
        x: hx.x * cx.relativeScale + cx.x,
        y: hx.y * cx.relativeScale + cx.y,
        relativeScale: Jx,
        absoluteScale: cx.absoluteScale * Jx
      }
    }

    function fc(xx) {
      return !!xx && (xx instanceof xh && "shadowRoot" in xx ? Boolean(xx.shadowRoot) : Boolean(kh.shadowRoot(xx)))
    }

    function Tc(xx, Hx) {
      const Ox = null == xx ? void 0 : xx[Hx[0]];
      return Ox ? 1 === Hx.length ? Ox : Tc(Ox.cssRules, Hx.slice(1)) : null
    }

    function ac(xx) {
      const Hx = [...xx],
        Ox = Hx.pop();
      return {
        positions: Hx,
        index: Ox
      }
    }

    function Pc(xx) {
      const Hx = new Set,
        Ox = [];
      for (let rx = xx.length; rx--;) {
        const Kx = xx[rx];
        Hx.has(Kx.id) || (Ox.push(Kx), Hx.add(Kx.id))
      }
      return Ox
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (xc = new Proxy(xc, {
      get: (xx, Hx, Ox) => ("map" === Hx && console.error(vh), Reflect.get(xx, Hx, Ox))
    }));
    class zc {
      constructor() {
        hx(this, "id", 1), hx(this, "styleIDMap", new WeakMap), hx(this, "idStyleMap", new Map)
      }
      getId(xx) {
        return this.styleIDMap.get(xx) ?? -1
      }
      has(xx) {
        return this.styleIDMap.has(xx)
      }
      add(xx, Hx) {
        if (this.has(xx)) return this.getId(xx);
        let Ox;
        return Ox = void 0 === Hx ? this.id++ : Hx, this.styleIDMap.set(xx, Ox), this.idStyleMap.set(Ox, xx), Ox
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

    function Wc(xx) {
      var Hx;
      let Ox = null;
      return "getRootNode" in xx && (null == (Hx = kh.getRootNode(xx)) ? void 0 : Hx.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && kh.host(kh.getRootNode(xx)) && (Ox = kh.host(kh.getRootNode(xx))), Ox
    }

    function Yc(xx) {
      let Hx, Ox = xx;
      for (; Hx = Wc(Ox);) Ox = Hx;
      return Ox
    }

    function Fc(xx) {
      const Hx = kh.ownerDocument(xx);
      if (!Hx) return !1;
      const Ox = Yc(xx);
      return kh.contains(Hx, Ox)
    }

    function uc(xx) {
      const Hx = kh.ownerDocument(xx);
      return !!Hx && (kh.contains(Hx, xx) || Fc(xx))
    }
    Symbol.toStringTag;
    var dc = (xx => (xx[xx.DomContentLoaded = 0] = "DomContentLoaded", xx[xx.Load = 1] = "Load", xx[xx.FullSnapshot = 2] = "FullSnapshot", xx[xx.IncrementalSnapshot = 3] = "IncrementalSnapshot", xx[xx.Meta = 4] = "Meta", xx[xx.Custom = 5] = "Custom", xx[xx.Plugin = 6] = "Plugin", xx[xx.Asset = 7] = "Asset", xx))(dc || {}),
      Gc = (xx => (xx[xx.Mutation = 0] = "Mutation", xx[xx.MouseMove = 1] = "MouseMove", xx[xx.MouseInteraction = 2] = "MouseInteraction", xx[xx.Scroll = 3] = "Scroll", xx[xx.ViewportResize = 4] = "ViewportResize", xx[xx.Input = 5] = "Input", xx[xx.TouchMove = 6] = "TouchMove", xx[xx.MediaInteraction = 7] = "MediaInteraction", xx[xx.StyleSheetRule = 8] = "StyleSheetRule", xx[xx.CanvasMutation = 9] = "CanvasMutation", xx[xx.Font = 10] = "Font", xx[xx.Log = 11] = "Log", xx[xx.Drag = 12] = "Drag", xx[xx.StyleDeclaration = 13] = "StyleDeclaration", xx[xx.Selection = 14] = "Selection", xx[xx.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", xx[xx.CustomElement = 16] = "CustomElement", xx))(Gc || {}),
      bc = (xx => (xx[xx.MouseUp = 0] = "MouseUp", xx[xx.MouseDown = 1] = "MouseDown", xx[xx.Click = 2] = "Click", xx[xx.ContextMenu = 3] = "ContextMenu", xx[xx.DblClick = 4] = "DblClick", xx[xx.Focus = 5] = "Focus", xx[xx.Blur = 6] = "Blur", xx[xx.TouchStart = 7] = "TouchStart", xx[xx.TouchMove_Departed = 8] = "TouchMove_Departed", xx[xx.TouchEnd = 9] = "TouchEnd", xx[xx.TouchCancel = 10] = "TouchCancel", xx))(bc || {}),
      Mc = (xx => (xx[xx.Mouse = 0] = "Mouse", xx[xx.Pen = 1] = "Pen", xx[xx.Touch = 2] = "Touch", xx))(Mc || {}),
      Qc = (xx => (xx[xx["2D"] = 0] = "2D", xx[xx.WebGL = 1] = "WebGL", xx[xx.WebGL2 = 2] = "WebGL2", xx))(Qc || {}),
      mc = (xx => (xx[xx.Play = 0] = "Play", xx[xx.Pause = 1] = "Pause", xx[xx.Seeked = 2] = "Seeked", xx[xx.VolumeChange = 3] = "VolumeChange", xx[xx.RateChange = 4] = "RateChange", xx))(mc || {}),
      sc = (xx => (xx.Start = "start", xx.Pause = "pause", xx.Resume = "resume", xx.Resize = "resize", xx.Finish = "finish", xx.FullsnapshotRebuilded = "fullsnapshot-rebuilded", xx.LoadStylesheetStart = "load-stylesheet-start", xx.LoadStylesheetEnd = "load-stylesheet-end", xx.SkipStart = "skip-start", xx.SkipEnd = "skip-end", xx.MouseInteraction = "mouse-interaction", xx.EventCast = "event-cast", xx.CustomEvent = "custom-event", xx.Flush = "flush", xx.StateChange = "state-change", xx.PlayBack = "play-back", xx.Destroy = "destroy", xx))(sc || {}),
      nc = (xx => (xx[xx.Document = 0] = "Document", xx[xx.DocumentType = 1] = "DocumentType", xx[xx.Element = 2] = "Element", xx[xx.Text = 3] = "Text", xx[xx.CDATA = 4] = "CDATA", xx[xx.Comment = 5] = "Comment", xx))(nc || {});
    const lc = (xx, Hx) => `${xx}@${Hx}`;
    class ec {
      constructor() {
        hx(this, "frozen", !1), hx(this, "locked", !1), hx(this, "texts", []), hx(this, "attributes", []), hx(this, "attributeMap", new WeakMap), hx(this, "removes", []), hx(this, "mapRemoves", []), hx(this, "movedMap", {}), hx(this, "addedSet", new Set), hx(this, "movedSet", new Set), hx(this, "droppedSet", new Set), hx(this, "removesSubTreeCache", new Set), hx(this, "mutationCb"), hx(this, "blockClass"), hx(this, "blockSelector"), hx(this, "maskTextClass"), hx(this, "maskTextSelector"), hx(this, "inlineStylesheet"), hx(this, "maskInputOptions"), hx(this, "maskTextFn"), hx(this, "maskInputFn"), hx(this, "keepIframeSrcFn"), hx(this, "recordCanvas"), hx(this, "inlineImages"), hx(this, "slimDOMOptions"), hx(this, "dataURLOptions"), hx(this, "doc"), hx(this, "mirror"), hx(this, "iframeManager"), hx(this, "stylesheetManager"), hx(this, "shadowDomManager"), hx(this, "canvasManager"), hx(this, "processedNodeManager"), hx(this, "unattachedDoc"), hx(this, "processMutations", (xx => {
          xx.forEach(this.processMutation), this.emit()
        })), hx(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const xx = [],
            Hx = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const ox of this.movedSet) {
            const xx = kh.parentNode(ox);
            this.removesSubTreeCache.has(xx) && !this.movedSet.has(xx) || this.addedSet.add(ox)
          }
          let Ox = null,
            rx = null,
            Kx = -1,
            hx = null,
            cx = !1;
          const Jx = new Set,
            tx = this.addedSet.values();
          let Sx = tx.next();
          for (; this.addedSet.size;) {
            if (null !== Ox && this.addedSet.has(kh.previousSibling(Ox))) hx = Ox, Ox = kh.previousSibling(Ox);
            else {
              for (this.addedSet.has(Sx.value) || (Sx = tx.next()), Ox = Sx.value; rx = kh.parentNode(Ox), this.addedSet.has(rx);) Ox = rx;
              if (Jx.has(rx)) rx = null;
              else if (rx) {
                if (uc(rx) ? (cx = Ec(this.droppedSet, rx) || this.removesSubTreeCache.has(rx), cx && Ec(this.movedSet, Ox) && (cx = !1)) : cx = !0, this.addedSet.has(kh.lastChild(rx))) Ox = kh.lastChild(rx), hx = null;
                else
                  for (; hx = kh.nextSibling(Ox), this.addedSet.has(hx);) Ox = hx;
                if (Kx = Px(rx) ? this.mirror.getId(Wc(Ox)) : this.mirror.getId(rx), -1 === Kx && rx.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const xx = kh.host(rx);
                  Kx = this.mirror.getId(xx)
                }
              }
            }
            if (this.addedSet.delete(Ox), !rx || -1 === Kx) {
              Jx.add(Ox);
              continue
            }
            if (cx) {
              this.droppedSet.add(Ox);
              continue
            }
            let Dx = !1;
            if (Ox.nodeType === Node.TEXT_NODE) {
              const xx = rx.tagName;
              if ("TEXTAREA" === xx) continue;
              "STYLE" === xx && Hx.has(Kx) && (Dx = !0)
            }
            let ox = hx ? this.mirror.getId(hx) : null;
            for (; - 2 === ox;) hx = hx && kh.nextSibling(hx), ox = hx && this.mirror.getId(hx);
            if (-1 === ox) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", hx), Ox = null;
              continue
            }
            const ix = tH(Ox, {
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
                jc(xx, this.mirror) && this.iframeManager.addIframe(xx), Nc(xx, this.mirror) && this.stylesheetManager.trackLinkElement(xx), fc(Ox) && this.shadowDomManager.addShadowRoot(kh.shadowRoot(Ox), this.doc)
              },
              onIframeLoad: (xx, Hx) => {
                this.iframeManager.attachIframe(xx, Hx), this.shadowDomManager.observeAttachShadow(xx)
              },
              onStylesheetLoad: (xx, Hx) => {
                this.stylesheetManager.attachLinkElement(xx, Hx)
              },
              cssCaptured: Dx
            });
            ix && (xx.push({
              parentId: Kx,
              nextId: ox,
              node: ix
            }), Hx.add(ix.id))
          }
          const Dx = {
            texts: this.texts.map((xx => {
              const Hx = xx.node,
                Ox = kh.parentNode(Hx);
              return Ox && "TEXTAREA" === Ox.tagName && this.genTextAreaValueMutation(Ox), {
                id: this.mirror.getId(Hx),
                value: xx.value
              }
            })).filter((xx => !Hx.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            attributes: this.attributes.map((xx => {
              const {
                attributes: Hx
              } = xx;
              if ("string" === typeof Hx.style) {
                const Ox = JSON.stringify(xx.styleDiff),
                  rx = JSON.stringify(xx._unchangedStyles);
                Ox.length < Hx.style.length && (Ox + rx).split("var(").length === Hx.style.split("var(").length && (Hx.style = xx.styleDiff)
              }
              return {
                id: this.mirror.getId(xx.node),
                attributes: Hx
              }
            })).filter((xx => !Hx.has(xx.id))).filter((xx => this.mirror.has(xx.id))),
            removes: this.removes,
            adds: xx
          };
          (Dx.texts.length || Dx.attributes.length || Dx.removes.length || Dx.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Dx))
        })), hx(this, "genTextAreaValueMutation", (xx => {
          let Hx = this.attributeMap.get(xx);
          Hx || (Hx = {
            node: xx,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Hx), this.attributeMap.set(xx, Hx));
          const Ox = Array.from(kh.childNodes(xx), (xx => kh.textContent(xx) || "")).join("");
          Hx.attributes.value = dx({
            element: xx,
            maskInputOptions: this.maskInputOptions,
            tagName: xx.tagName,
            type: Mx(xx),
            value: Ox,
            maskInputFn: this.maskInputFn
          })
        })), hx(this, "processMutation", (xx => {
          if (!Sc(xx.target, this.mirror, this.slimDOMOptions)) switch (xx.type) {
            case "characterData": {
              const Hx = kh.textContent(xx.target);
              Jc(xx.target, this.blockClass, this.blockSelector, !1) || Hx === xx.oldValue || this.texts.push({
                value: KH(xx.target, this.maskTextClass, this.maskTextSelector, !0) && Hx ? this.maskTextFn ? this.maskTextFn(Hx, cc(xx.target)) : Hx.replace(/[\S]/g, "*") : Hx,
                node: xx.target
              });
              break
            }
            case "attributes": {
              const Ox = xx.target,
                rx = Gx(Ox.tagName);
              let Kx = xx.attributeName,
                hx = xx.target.getAttribute(Kx);
              if ("value" === Kx) {
                const xx = Mx(Ox);
                hx = dx({
                  element: Ox,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Ox.tagName,
                  type: xx,
                  value: hx,
                  maskInputFn: this.maskInputFn
                })
              }
              if (Jc(xx.target, this.blockClass, this.blockSelector, !1) || hx === xx.oldValue) return;
              let cx = this.attributeMap.get(xx.target);
              if ("iframe" === rx && "src" === Kx && !this.keepIframeSrcFn(hx)) {
                if (Ox.contentDocument) return;
                Kx = "rr_src"
              }
              if (cx || (cx = {
                  node: xx.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(cx), this.attributeMap.set(xx.target, cx)), "type" === Kx && "input" === rx && "password" === (xx.oldValue || "").toLowerCase() && Ox.setAttribute("data-rr-is-password", "true"), !OH(rx, Kx))
                if (cx.attributes[Kx] = HH(this.doc, rx, Gx(Kx), hx), "style" === Kx) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Hx) {
                    this.unattachedDoc = this.doc
                  }
                  const rx = this.unattachedDoc.createElement("span");
                  xx.oldValue && rx.setAttribute("style", xx.oldValue);
                  for (const xx of Array.from(Ox.style)) {
                    const Hx = Ox.style.getPropertyValue(xx),
                      Kx = Ox.style.getPropertyPriority(xx);
                    Hx !== rx.style.getPropertyValue(xx) || Kx !== rx.style.getPropertyPriority(xx) ? cx.styleDiff[xx] = "" === Kx ? Hx : [Hx, Kx] : cx._unchangedStyles[xx] = [Hx, Kx]
                  }
                  for (const xx of Array.from(rx.style)) "" === Ox.style.getPropertyValue(xx) && (cx.styleDiff[xx] = !1)
                } else "open" === Kx && "DIALOG" === Ox.tagName && (Ox.matches("dialog:modal") ? cx.attributes.rr_open_mode = "modal" : cx.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (Jc(xx.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === xx.target.tagName) return void this.genTextAreaValueMutation(xx.target);
              xx.addedNodes.forEach((Hx => this.genAdds(Hx, xx.target))), xx.removedNodes.forEach((Hx => {
                const Ox = this.mirror.getId(Hx),
                  rx = Px(xx.target) ? this.mirror.getId(kh.host(xx.target)) : this.mirror.getId(xx.target);
                Jc(xx.target, this.blockClass, this.blockSelector, !1) || Sc(Hx, this.mirror, this.slimDOMOptions) || !tc(Hx, this.mirror) || (this.addedSet.has(Hx) ? (pc(this.addedSet, Hx), this.droppedSet.add(Hx)) : this.addedSet.has(xx.target) && -1 === Ox || Dc(xx.target, this.mirror) || (this.movedSet.has(Hx) && this.movedMap[lc(Ox, rx)] ? pc(this.movedSet, Hx) : (this.removes.push({
                  parentId: rx,
                  id: Ox,
                  isShadow: !(!Px(xx.target) || !zx(xx.target)) || void 0
                }), function(xx, Hx) {
                  const Ox = [xx];
                  for (; Ox.length;) {
                    const xx = Ox.pop();
                    Hx.has(xx) || (Hx.add(xx), kh.childNodes(xx).forEach((xx => Ox.push(xx))))
                  }
                }(Hx, this.removesSubTreeCache))), this.mapRemoves.push(Hx))
              }))
          }
        })), hx(this, "genAdds", ((xx, Hx) => {
          if (!this.processedNodeManager.inOtherBuffer(xx, this) && !this.addedSet.has(xx) && !this.movedSet.has(xx)) {
            if (this.mirror.hasNode(xx)) {
              if (Sc(xx, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(xx);
              let Ox = null;
              Hx && this.mirror.hasNode(Hx) && (Ox = this.mirror.getId(Hx)), Ox && -1 !== Ox && (this.movedMap[lc(this.mirror.getId(xx), Ox)] = !0)
            } else this.addedSet.add(xx), this.droppedSet.delete(xx);
            Jc(xx, this.blockClass, this.blockSelector, !1) || (kh.childNodes(xx).forEach((xx => this.genAdds(xx))), fc(xx) && kh.childNodes(kh.shadowRoot(xx)).forEach((Hx => {
              this.processedNodeManager.add(Hx, this), this.genAdds(Hx, xx)
            })))
          }
        }))
      }
      init(xx) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Hx => {
          this[Hx] = xx[Hx]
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

    function pc(xx, Hx) {
      xx.delete(Hx), kh.childNodes(Hx).forEach((Hx => pc(xx, Hx)))
    }

    function Ec(xx, Hx) {
      return 0 !== xx.size && Rc(xx, Hx)
    }

    function Rc(xx, Hx) {
      if (xx.has(Hx)) return !0;
      const Ox = kh.parentNode(Hx);
      return !!Ox && Rc(xx, Ox)
    }
    let Uc;
    const qc = xx => {
        if (!Uc) return xx;
        return function() {
          try {
            return xx(...arguments)
          } catch (Hx) {
            if (Uc && !0 === Uc(Hx)) return;
            throw Hx
          }
        }
      },
      Lc = [];

    function Vc(xx) {
      try {
        if ("composedPath" in xx) {
          const Hx = xx.composedPath();
          if (Hx.length) return Hx[0]
        } else if ("path" in xx && xx.path.length) return xx.path[0]
      } catch {}
      return xx && xx.target
    }

    function wc(xx, Hx) {
      const Ox = new ec;
      Lc.push(Ox), Ox.init(xx);
      const [rx, Kx] = Zh(), hx = new rx(qc(Ox.processMutations.bind(Ox)));
      return hx.observe(Hx, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [hx, Kx]
    }

    function Bc(xx) {
      let {
        mouseInteractionCb: Hx,
        doc: Ox,
        mirror: rx,
        blockClass: Kx,
        blockSelector: hx,
        sampling: cx
      } = xx;
      if (!1 === cx.mouseInteraction) return () => {};
      const Jx = !0 === cx.mouseInteraction || void 0 === cx.mouseInteraction ? {} : cx.mouseInteraction,
        tx = [];
      let Sx = null;
      return Object.keys(bc).filter((xx => Number.isNaN(Number(xx)) && !xx.endsWith("_Departed") && !1 !== Jx[xx])).forEach((xx => {
        let cx = Gx(xx);
        const Jx = (xx => Ox => {
          const cx = Vc(Ox);
          if (Jc(cx, Kx, hx, !0)) return;
          let Jx = null,
            tx = xx;
          if ("pointerType" in Ox) {
            switch (Ox.pointerType) {
              case "mouse":
                Jx = Mc.Mouse;
                break;
              case "touch":
                Jx = Mc.Touch;
                break;
              case "pen":
                Jx = Mc.Pen
            }
            Jx === Mc.Touch ? bc[xx] === bc.MouseDown ? tx = "TouchStart" : bc[xx] === bc.MouseUp && (tx = "TouchEnd") : Mc.Pen
          } else oc(Ox) && (Jx = Mc.Touch);
          null !== Jx ? (Sx = Jx, (tx.startsWith("Touch") && Jx === Mc.Touch || tx.startsWith("Mouse") && Jx === Mc.Mouse) && (Jx = null)) : bc[xx] === bc.Click && (Jx = Sx, Sx = null);
          const Dx = oc(Ox) ? Ox.changedTouches[0] : Ox;
          if (!Dx) return;
          const ox = rx.getId(cx),
            {
              clientX: ix,
              clientY: Xx
            } = Dx;
          qc(Hx)({
            type: bc[tx],
            id: ox,
            x: ix,
            y: Xx,
            ...null !== Jx && {
              pointerType: Jx
            }
          })
        })(xx);
        if (window.PointerEvent) switch (bc[xx]) {
          case bc.MouseDown:
          case bc.MouseUp:
            cx = cx.replace("mouse", "pointer");
            break;
          case bc.TouchStart:
          case bc.TouchEnd:
            return
        }
        tx.push(yh(cx, Jx, Ox))
      })), qc((() => {
        tx.forEach((xx => xx()))
      }))
    }

    function Zc(xx) {
      let {
        scrollCb: Hx,
        doc: Ox,
        mirror: rx,
        blockClass: Kx,
        blockSelector: hx,
        sampling: cx
      } = xx;
      const Jx = qc(Hc(qc((xx => {
        const cx = Vc(xx);
        if (!cx || Jc(cx, Kx, hx, !0)) return;
        const Jx = rx.getId(cx);
        if (cx === Ox && Ox.defaultView) {
          const xx = rc(Ox.defaultView);
          Hx({
            id: Jx,
            x: xx.left,
            y: xx.top
          })
        } else Hx({
          id: Jx,
          x: cx.scrollLeft,
          y: cx.scrollTop
        })
      })), cx.scroll || 100));
      return yh("scroll", Jx, Ox)
    }
    const gc = ["INPUT", "TEXTAREA", "SELECT"],
      Cc = new WeakMap;

    function kc(xx) {
      return function xx(Hx, Ox) {
        if (HJ("CSSGroupingRule") && Hx.parentRule instanceof CSSGroupingRule || HJ("CSSMediaRule") && Hx.parentRule instanceof CSSMediaRule || HJ("CSSSupportsRule") && Hx.parentRule instanceof CSSSupportsRule || HJ("CSSConditionRule") && Hx.parentRule instanceof CSSConditionRule) {
          const rx = Array.from(Hx.parentRule.cssRules).indexOf(Hx);
          return Ox.unshift(rx), xx(Hx.parentRule, Ox)
        }
        if (Hx.parentStyleSheet) {
          const xx = Array.from(Hx.parentStyleSheet.cssRules).indexOf(Hx);
          Ox.unshift(xx)
        }
        return Ox
      }(xx, [])
    }

    function yc(xx, Hx, Ox) {
      let rx, Kx;
      return xx ? (xx.ownerNode ? rx = Hx.getId(xx.ownerNode) : Kx = Ox.getId(xx), {
        styleId: Kx,
        id: rx
      }) : {}
    }

    function vc(xx, Hx) {
      let {
        mirror: Ox,
        stylesheetManager: rx
      } = xx;
      var Kx, hx, cx;
      let Jx = null;
      Jx = "#document" === Hx.nodeName ? Ox.getId(Hx) : Ox.getId(kh.host(Hx));
      const tx = "#document" === Hx.nodeName ? null == (Kx = Hx.defaultView) ? void 0 : Kx.Document : null == (cx = null == (hx = Hx.ownerDocument) ? void 0 : hx.defaultView) ? void 0 : cx.ShadowRoot,
        Sx = (null == tx ? void 0 : tx.prototype) ? Object.getOwnPropertyDescriptor(null == tx ? void 0 : tx.prototype, "adoptedStyleSheets") : void 0;
      return null !== Jx && -1 !== Jx && tx && Sx ? (Object.defineProperty(Hx, "adoptedStyleSheets", {
        configurable: Sx.configurable,
        enumerable: Sx.enumerable,
        get() {
          var xx;
          return null == (xx = Sx.get) ? void 0 : xx.call(this)
        },
        set(xx) {
          var Hx;
          const Ox = null == (Hx = Sx.set) ? void 0 : Hx.call(this, xx);
          if (null !== Jx && -1 !== Jx) try {
            rx.adoptStyleSheets(xx, Jx)
          } catch (Kx) {}
          return Ox
        }
      }), qc((() => {
        Object.defineProperty(Hx, "adoptedStyleSheets", {
          configurable: Sx.configurable,
          enumerable: Sx.enumerable,
          get: Sx.get,
          set: Sx.set
        })
      }))) : () => {}
    }

    function xJ(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Ox = xx.doc.defaultView;
      if (!Ox) return () => {};
      let rx;
      ! function(xx, Hx) {
        const {
          mutationCb: Ox,
          mousemoveCb: rx,
          mouseInteractionCb: Kx,
          scrollCb: hx,
          viewportResizeCb: cx,
          inputCb: Jx,
          mediaInteractionCb: tx,
          styleSheetRuleCb: Sx,
          styleDeclarationCb: Dx,
          canvasMutationCb: ox,
          fontCb: ix,
          selectionCb: Xx,
          customElementCb: Ix
        } = xx;
        xx.mutationCb = function() {
          Hx.mutation && Hx.mutation(...arguments), Ox(...arguments)
        }, xx.mousemoveCb = function() {
          Hx.mousemove && Hx.mousemove(...arguments), rx(...arguments)
        }, xx.mouseInteractionCb = function() {
          Hx.mouseInteraction && Hx.mouseInteraction(...arguments), Kx(...arguments)
        }, xx.scrollCb = function() {
          Hx.scroll && Hx.scroll(...arguments), hx(...arguments)
        }, xx.viewportResizeCb = function() {
          Hx.viewportResize && Hx.viewportResize(...arguments), cx(...arguments)
        }, xx.inputCb = function() {
          Hx.input && Hx.input(...arguments), Jx(...arguments)
        }, xx.mediaInteractionCb = function() {
          Hx.mediaInteaction && Hx.mediaInteaction(...arguments), tx(...arguments)
        }, xx.styleSheetRuleCb = function() {
          Hx.styleSheetRule && Hx.styleSheetRule(...arguments), Sx(...arguments)
        }, xx.styleDeclarationCb = function() {
          Hx.styleDeclaration && Hx.styleDeclaration(...arguments), Dx(...arguments)
        }, xx.canvasMutationCb = function() {
          Hx.canvasMutation && Hx.canvasMutation(...arguments), ox(...arguments)
        }, xx.fontCb = function() {
          Hx.font && Hx.font(...arguments), ix(...arguments)
        }, xx.selectionCb = function() {
          Hx.selection && Hx.selection(...arguments), Xx(...arguments)
        }, xx.customElementCb = function() {
          Hx.customElement && Hx.customElement(...arguments), Ix(...arguments)
        }
      }(xx, Hx);
      let Kx = () => {};
      xx.recordDOM && ([rx, Kx] = wc(xx, xx.doc));
      const hx = function(xx) {
          let {
            mousemoveCb: Hx,
            sampling: Ox,
            doc: rx,
            mirror: Kx
          } = xx;
          if (!1 === Ox.mousemove) return () => {};
          const hx = "number" === typeof Ox.mousemove ? Ox.mousemove : 50,
            cx = "number" === typeof Ox.mousemoveCallback ? Ox.mousemoveCallback : 500;
          let Jx, tx = [];
          const Sx = Hc(qc((xx => {
              const Ox = Date.now() - Jx;
              Hx(tx.map((xx => (xx.timeOffset -= Ox, xx))), xx), tx = [], Jx = null
            })), cx),
            Dx = qc(Hc(qc((xx => {
              const Hx = Vc(xx),
                {
                  clientX: Ox,
                  clientY: rx
                } = oc(xx) ? xx.changedTouches[0] : xx;
              Jx || (Jx = gh()), tx.push({
                x: Ox,
                y: rx,
                id: Kx.getId(Hx),
                timeOffset: gh() - Jx
              }), Sx("undefined" !== typeof DragEvent && xx instanceof DragEvent ? Gc.Drag : xx instanceof MouseEvent ? Gc.MouseMove : Gc.TouchMove)
            })), hx, {
              trailing: !1
            })),
            ox = [yh("mousemove", Dx, rx), yh("touchmove", Dx, rx), yh("drag", Dx, rx)];
          return qc((() => {
            ox.forEach((xx => xx()))
          }))
        }(xx),
        cx = Bc(xx),
        Jx = Zc(xx),
        tx = function(xx, Hx) {
          let {
            viewportResizeCb: Ox
          } = xx, {
            win: rx
          } = Hx, Kx = -1, hx = -1;
          return yh("resize", qc(Hc(qc((() => {
            const xx = Kc(),
              Hx = hc();
            Kx === xx && hx === Hx || (Ox({
              width: Number(Hx),
              height: Number(xx)
            }), Kx = xx, hx = Hx)
          })), 200)), rx)
        }(xx, {
          win: Ox
        }),
        Sx = function(xx) {
          let {
            inputCb: Hx,
            doc: Ox,
            mirror: rx,
            blockClass: Kx,
            blockSelector: hx,
            ignoreClass: cx,
            ignoreSelector: Jx,
            maskInputOptions: tx,
            maskInputFn: Sx,
            sampling: Dx,
            userTriggeredOnInput: ox
          } = xx;

          function ix(xx) {
            let Hx = Vc(xx);
            const rx = xx.isTrusted,
              Dx = Hx && Hx.tagName;
            if (Hx && "OPTION" === Dx && (Hx = kh.parentElement(Hx)), !Hx || !Dx || gc.indexOf(Dx) < 0 || Jc(Hx, Kx, hx, !0)) return;
            if (Hx.classList.contains(cx) || Jx && Hx.matches(Jx)) return;
            let ix = Hx.value,
              Ix = !1;
            const jx = Mx(Hx) || "";
            "radio" === jx || "checkbox" === jx ? Ix = Hx.checked : (tx[Dx.toLowerCase()] || tx[jx]) && (ix = dx({
              element: Hx,
              maskInputOptions: tx,
              tagName: Dx,
              type: jx,
              value: ix,
              maskInputFn: Sx
            })), Xx(Hx, ox ? {
              text: ix,
              isChecked: Ix,
              userTriggered: rx
            } : {
              text: ix,
              isChecked: Ix
            });
            const Nx = Hx.name;
            "radio" === jx && Nx && Ix && Ox.querySelectorAll(`input[type="radio"][name="${Nx}"]`).forEach((xx => {
              if (xx !== Hx) {
                const Hx = xx.value;
                Xx(xx, ox ? {
                  text: Hx,
                  isChecked: !Ix,
                  userTriggered: !1
                } : {
                  text: Hx,
                  isChecked: !Ix
                })
              }
            }))
          }

          function Xx(xx, Ox) {
            const Kx = Cc.get(xx);
            if (!Kx || Kx.text !== Ox.text || Kx.isChecked !== Ox.isChecked) {
              Cc.set(xx, Ox);
              const Kx = rx.getId(xx);
              qc(Hx)({
                ...Ox,
                id: Kx
              })
            }
          }
          const Ix = ("last" === Dx.input ? ["change"] : ["input", "change"]).map((xx => yh(xx, qc(ix), Ox))),
            jx = Ox.defaultView;
          if (!jx) return () => {
            Ix.forEach((xx => xx()))
          };
          const Nx = jx.Object.getOwnPropertyDescriptor(jx.HTMLInputElement.prototype, "value"),
            Ax = [
              [jx.HTMLInputElement.prototype, "value"],
              [jx.HTMLInputElement.prototype, "checked"],
              [jx.HTMLSelectElement.prototype, "value"],
              [jx.HTMLTextAreaElement.prototype, "value"],
              [jx.HTMLSelectElement.prototype, "selectedIndex"],
              [jx.HTMLOptionElement.prototype, "selected"]
            ];
          return Nx && Nx.set && Ix.push(...Ax.map((xx => Oc(xx[0], xx[1], {
            set() {
              qc(ix)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, jx)))), qc((() => {
            Ix.forEach((xx => xx()))
          }))
        }(xx),
        Dx = function(xx) {
          let {
            mediaInteractionCb: Hx,
            blockClass: Ox,
            blockSelector: rx,
            mirror: Kx,
            sampling: hx,
            doc: cx
          } = xx;
          const Jx = qc((xx => Hc(qc((hx => {
              const cx = Vc(hx);
              if (!cx || Jc(cx, Ox, rx, !0)) return;
              const {
                currentTime: Jx,
                volume: tx,
                muted: Sx,
                playbackRate: Dx,
                loop: ox
              } = cx;
              Hx({
                type: xx,
                id: Kx.getId(cx),
                currentTime: Jx,
                volume: tx,
                muted: Sx,
                playbackRate: Dx,
                loop: ox
              })
            })), hx.media || 500))),
            tx = [yh("play", Jx(mc.Play), cx), yh("pause", Jx(mc.Pause), cx), yh("seeked", Jx(mc.Seeked), cx), yh("volumechange", Jx(mc.VolumeChange), cx), yh("ratechange", Jx(mc.RateChange), cx)];
          return qc((() => {
            tx.forEach((xx => xx()))
          }))
        }(xx);
      let ox = () => {},
        ix = () => {},
        Xx = () => {},
        Ix = () => {};
      xx.recordDOM && (ox = function(xx, Hx) {
        let {
          styleSheetRuleCb: Ox,
          mirror: rx,
          stylesheetManager: Kx
        } = xx, {
          win: hx
        } = Hx;
        if (!hx.CSSStyleSheet || !hx.CSSStyleSheet.prototype) return () => {};
        const cx = hx.CSSStyleSheet.prototype.insertRule;
        hx.CSSStyleSheet.prototype.insertRule = new Proxy(cx, {
          apply: qc(((xx, Hx, hx) => {
            const [cx, Jx] = hx, {
              id: tx,
              styleId: Sx
            } = yc(Hx, rx, Kx.styleMirror);
            return (tx && -1 !== tx || Sx && -1 !== Sx) && Ox({
              id: tx,
              styleId: Sx,
              adds: [{
                rule: cx,
                index: Jx
              }]
            }), xx.apply(Hx, hx)
          }))
        }), hx.CSSStyleSheet.prototype.addRule = function(xx, Hx) {
          let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const rx = `${xx} { ${Hx} }`;
          return hx.CSSStyleSheet.prototype.insertRule.apply(this, [rx, Ox])
        };
        const Jx = hx.CSSStyleSheet.prototype.deleteRule;
        let tx, Sx;
        hx.CSSStyleSheet.prototype.deleteRule = new Proxy(Jx, {
          apply: qc(((xx, Hx, hx) => {
            const [cx] = hx, {
              id: Jx,
              styleId: tx
            } = yc(Hx, rx, Kx.styleMirror);
            return (Jx && -1 !== Jx || tx && -1 !== tx) && Ox({
              id: Jx,
              styleId: tx,
              removes: [{
                index: cx
              }]
            }), xx.apply(Hx, hx)
          }))
        }), hx.CSSStyleSheet.prototype.removeRule = function(xx) {
          return hx.CSSStyleSheet.prototype.deleteRule.apply(this, [xx])
        }, hx.CSSStyleSheet.prototype.replace && (tx = hx.CSSStyleSheet.prototype.replace, hx.CSSStyleSheet.prototype.replace = new Proxy(tx, {
          apply: qc(((xx, Hx, hx) => {
            const [cx] = hx, {
              id: Jx,
              styleId: tx
            } = yc(Hx, rx, Kx.styleMirror);
            return (Jx && -1 !== Jx || tx && -1 !== tx) && Ox({
              id: Jx,
              styleId: tx,
              replace: cx
            }), xx.apply(Hx, hx)
          }))
        })), hx.CSSStyleSheet.prototype.replaceSync && (Sx = hx.CSSStyleSheet.prototype.replaceSync, hx.CSSStyleSheet.prototype.replaceSync = new Proxy(Sx, {
          apply: qc(((xx, Hx, hx) => {
            const [cx] = hx, {
              id: Jx,
              styleId: tx
            } = yc(Hx, rx, Kx.styleMirror);
            return (Jx && -1 !== Jx || tx && -1 !== tx) && Ox({
              id: Jx,
              styleId: tx,
              replaceSync: cx
            }), xx.apply(Hx, hx)
          }))
        }));
        const Dx = {};
        OJ("CSSGroupingRule") ? Dx.CSSGroupingRule = hx.CSSGroupingRule : (OJ("CSSMediaRule") && (Dx.CSSMediaRule = hx.CSSMediaRule), OJ("CSSConditionRule") && (Dx.CSSConditionRule = hx.CSSConditionRule), OJ("CSSSupportsRule") && (Dx.CSSSupportsRule = hx.CSSSupportsRule));
        const ox = {};
        return Object.entries(Dx).forEach((xx => {
          let [Hx, hx] = xx;
          ox[Hx] = {
            insertRule: hx.prototype.insertRule,
            deleteRule: hx.prototype.deleteRule
          }, hx.prototype.insertRule = new Proxy(ox[Hx].insertRule, {
            apply: qc(((xx, Hx, hx) => {
              const [cx, Jx] = hx, {
                id: tx,
                styleId: Sx
              } = yc(Hx.parentStyleSheet, rx, Kx.styleMirror);
              return (tx && -1 !== tx || Sx && -1 !== Sx) && Ox({
                id: tx,
                styleId: Sx,
                adds: [{
                  rule: cx,
                  index: [...kc(Hx), Jx || 0]
                }]
              }), xx.apply(Hx, hx)
            }))
          }), hx.prototype.deleteRule = new Proxy(ox[Hx].deleteRule, {
            apply: qc(((xx, Hx, hx) => {
              const [cx] = hx, {
                id: Jx,
                styleId: tx
              } = yc(Hx.parentStyleSheet, rx, Kx.styleMirror);
              return (Jx && -1 !== Jx || tx && -1 !== tx) && Ox({
                id: Jx,
                styleId: tx,
                removes: [{
                  index: [...kc(Hx), cx]
                }]
              }), xx.apply(Hx, hx)
            }))
          })
        })), qc((() => {
          hx.CSSStyleSheet.prototype.insertRule = cx, hx.CSSStyleSheet.prototype.deleteRule = Jx, tx && (hx.CSSStyleSheet.prototype.replace = tx), Sx && (hx.CSSStyleSheet.prototype.replaceSync = Sx), Object.entries(Dx).forEach((xx => {
            let [Hx, Ox] = xx;
            Ox.prototype.insertRule = ox[Hx].insertRule, Ox.prototype.deleteRule = ox[Hx].deleteRule
          }))
        }))
      }(xx, {
        win: Ox
      }), ix = vc(xx, xx.doc), Xx = function(xx, Hx) {
        let {
          styleDeclarationCb: Ox,
          mirror: rx,
          ignoreCSSAttributes: Kx,
          stylesheetManager: hx
        } = xx, {
          win: cx
        } = Hx;
        const Jx = cx.CSSStyleDeclaration.prototype.setProperty;
        cx.CSSStyleDeclaration.prototype.setProperty = new Proxy(Jx, {
          apply: qc(((xx, Hx, cx) => {
            var tx;
            const [Sx, Dx, ox] = cx;
            if (Kx.has(Sx)) return Jx.apply(Hx, [Sx, Dx, ox]);
            const {
              id: ix,
              styleId: Xx
            } = yc(null == (tx = Hx.parentRule) ? void 0 : tx.parentStyleSheet, rx, hx.styleMirror);
            return (ix && -1 !== ix || Xx && -1 !== Xx) && Ox({
              id: ix,
              styleId: Xx,
              set: {
                property: Sx,
                value: Dx,
                priority: ox
              },
              index: kc(Hx.parentRule)
            }), xx.apply(Hx, cx)
          }))
        });
        const tx = cx.CSSStyleDeclaration.prototype.removeProperty;
        return cx.CSSStyleDeclaration.prototype.removeProperty = new Proxy(tx, {
          apply: qc(((xx, Hx, cx) => {
            var Jx;
            const [Sx] = cx;
            if (Kx.has(Sx)) return tx.apply(Hx, [Sx]);
            const {
              id: Dx,
              styleId: ox
            } = yc(null == (Jx = Hx.parentRule) ? void 0 : Jx.parentStyleSheet, rx, hx.styleMirror);
            return (Dx && -1 !== Dx || ox && -1 !== ox) && Ox({
              id: Dx,
              styleId: ox,
              remove: {
                property: Sx
              },
              index: kc(Hx.parentRule)
            }), xx.apply(Hx, cx)
          }))
        }), qc((() => {
          cx.CSSStyleDeclaration.prototype.setProperty = Jx, cx.CSSStyleDeclaration.prototype.removeProperty = tx
        }))
      }(xx, {
        win: Ox
      }), xx.collectFonts && (Ix = function(xx) {
        let {
          fontCb: Hx,
          doc: Ox
        } = xx;
        const rx = Ox.defaultView;
        if (!rx) return () => {};
        const Kx = [],
          hx = new WeakMap,
          cx = rx.FontFace;
        rx.FontFace = function(xx, Hx, Ox) {
          const rx = new cx(xx, Hx, Ox);
          return hx.set(rx, {
            family: xx,
            buffer: "string" !== typeof Hx,
            descriptors: Ox,
            fontSource: "string" === typeof Hx ? Hx : JSON.stringify(Array.from(new Uint8Array(Hx)))
          }), rx
        };
        const Jx = Ch(Ox.fonts, "add", (function(xx) {
          return function(Ox) {
            return setTimeout(qc((() => {
              const xx = hx.get(Ox);
              xx && (Hx(xx), hx.delete(Ox))
            })), 0), xx.apply(this, [Ox])
          }
        }));
        return Kx.push((() => {
          rx.FontFace = cx
        })), Kx.push(Jx), qc((() => {
          Kx.forEach((xx => xx()))
        }))
      }(xx)));
      const jx = function(xx) {
          const {
            doc: Hx,
            mirror: Ox,
            blockClass: rx,
            blockSelector: Kx,
            selectionCb: hx
          } = xx;
          let cx = !0;
          const Jx = qc((() => {
            const xx = Hx.getSelection();
            if (!xx || cx && (null == xx ? void 0 : xx.isCollapsed)) return;
            cx = xx.isCollapsed || !1;
            const Jx = [],
              tx = xx.rangeCount || 0;
            for (let Hx = 0; Hx < tx; Hx++) {
              const hx = xx.getRangeAt(Hx),
                {
                  startContainer: cx,
                  startOffset: tx,
                  endContainer: Sx,
                  endOffset: Dx
                } = hx;
              Jc(cx, rx, Kx, !0) || Jc(Sx, rx, Kx, !0) || Jx.push({
                start: Ox.getId(cx),
                startOffset: tx,
                end: Ox.getId(Sx),
                endOffset: Dx
              })
            }
            hx({
              bN: Jx
            })
          }));
          return Jx(), yh("selectionchange", Jx)
        }(xx),
        Nx = function(xx) {
          let {
            doc: Hx,
            customElementCb: Ox
          } = xx;
          const rx = Hx.defaultView;
          return rx && rx.customElements ? Ch(rx.customElements, "define", (function(xx) {
            return function(Hx, rx, Kx) {
              try {
                Ox({
                  define: {
                    name: Hx
                  }
                })
              } catch (hx) {
                console.warn(`Custom element callback failed for ${Hx}`)
              }
              return xx.apply(this, [Hx, rx, Kx])
            }
          })) : () => {}
        }(xx),
        Ax = [];
      for (const fx of xx.plugins) Ax.push(fx.observer(fx.callback, Ox, fx.options));
      return qc((() => {
        Lc.forEach((xx => xx.reset())), null == rx || rx.disconnect(), Kx(), hx(), cx(), Jx(), tx(), Sx(), Dx(), ox(), ix(), Xx(), Ix(), jx(), Nx(), Ax.forEach((xx => xx()))
      }))
    }

    function HJ(xx) {
      return "undefined" !== typeof window[xx]
    }

    function OJ(xx) {
      return Boolean("undefined" !== typeof window[xx] && window[xx].prototype && "insertRule" in window[xx].prototype && "deleteRule" in window[xx].prototype)
    }
    class rJ {
      constructor(xx) {
        hx(this, "iframeIdToRemoteIdMap", new WeakMap), hx(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = xx
      }
      getId(xx, Hx, Ox, rx) {
        const Kx = Ox || this.getIdToRemoteIdMap(xx),
          hx = rx || this.getRemoteIdToIdMap(xx);
        let cx = Kx.get(Hx);
        return cx || (cx = this.generateIdFn(), Kx.set(Hx, cx), hx.set(cx, Hx)), cx
      }
      getIds(xx, Hx) {
        const Ox = this.getIdToRemoteIdMap(xx),
          rx = this.getRemoteIdToIdMap(xx);
        return Hx.map((Hx => this.getId(xx, Hx, Ox, rx)))
      }
      getRemoteId(xx, Hx, Ox) {
        const rx = Ox || this.getRemoteIdToIdMap(xx);
        if ("number" !== typeof Hx) return Hx;
        const Kx = rx.get(Hx);
        return Kx || -1
      }
      getRemoteIds(xx, Hx) {
        const Ox = this.getRemoteIdToIdMap(xx);
        return Hx.map((Hx => this.getRemoteId(xx, Hx, Ox)))
      }
      reset(xx) {
        if (!xx) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(xx), this.iframeRemoteIdToIdMap.delete(xx)
      }
      getIdToRemoteIdMap(xx) {
        let Hx = this.iframeIdToRemoteIdMap.get(xx);
        return Hx || (Hx = new Map, this.iframeIdToRemoteIdMap.set(xx, Hx)), Hx
      }
      getRemoteIdToIdMap(xx) {
        let Hx = this.iframeRemoteIdToIdMap.get(xx);
        return Hx || (Hx = new Map, this.iframeRemoteIdToIdMap.set(xx, Hx)), Hx
      }
    }
    class KJ {
      constructor(xx) {
        hx(this, "iframes", new WeakMap), hx(this, "crossOriginIframeMap", new WeakMap), hx(this, "crossOriginIframeMirror", new rJ(wx)), hx(this, "crossOriginIframeStyleMirror"), hx(this, "crossOriginIframeRootIdMap", new WeakMap), hx(this, "mirror"), hx(this, "mutationCb"), hx(this, "wrappedEmit"), hx(this, "loadListener"), hx(this, "stylesheetManager"), hx(this, "recordCrossOriginIframes"), this.mutationCb = xx.mutationCb, this.wrappedEmit = xx.wrappedEmit, this.stylesheetManager = xx.stylesheetManager, this.recordCrossOriginIframes = xx.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new rJ(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = xx.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(xx) {
        this.iframes.set(xx, !0), xx.contentWindow && this.crossOriginIframeMap.set(xx.contentWindow, xx)
      }
      addLoadListener(xx) {
        this.loadListener = xx
      }
      attachIframe(xx, Hx) {
        var Ox, rx;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(xx),
            nextId: null,
            node: Hx
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Ox = xx.contentWindow) || Ox.addEventListener("message", this.handleMessage.bind(this))), null == (rx = this.loadListener) || rx.call(this, xx), xx.contentDocument && xx.contentDocument.adoptedStyleSheets && xx.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(xx.contentDocument.adoptedStyleSheets, this.mirror.getId(xx.contentDocument))
      }
      handleMessage(xx) {
        const Hx = xx;
        if ("rrweb" !== Hx.data.type || Hx.origin !== Hx.data.origin) return;
        if (!xx.source) return;
        const Ox = this.crossOriginIframeMap.get(xx.source);
        if (!Ox) return;
        const rx = this.transformCrossOriginEvent(Ox, Hx.data.event);
        rx && this.wrappedEmit(rx, Hx.data.isCheckout)
      }
      transformCrossOriginEvent(xx, Hx) {
        var Ox;
        switch (Hx.type) {
          case dc.FullSnapshot: {
            this.crossOriginIframeMirror.reset(xx), this.crossOriginIframeStyleMirror.reset(xx), this.replaceIdOnNode(Hx.data.node, xx);
            const Ox = Hx.data.node.id;
            return this.crossOriginIframeRootIdMap.set(xx, Ox), this.patchRootIdOnNode(Hx.data.node, Ox), {
              timestamp: Hx.timestamp,
              type: dc.IncrementalSnapshot,
              data: {
                source: Gc.Mutation,
                adds: [{
                  parentId: this.mirror.getId(xx),
                  nextId: null,
                  node: Hx.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case dc.Meta:
          case dc.Load:
          case dc.DomContentLoaded:
            return !1;
          case dc.Plugin:
            return Hx;
          case dc.Custom:
            return this.replaceIds(Hx.data.payload, xx, ["id", "parentId", "previousId", "nextId"]), Hx;
          case dc.IncrementalSnapshot:
            switch (Hx.data.source) {
              case Gc.Mutation:
                return Hx.data.adds.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Hx.node, xx);
                  const Ox = this.crossOriginIframeRootIdMap.get(xx);
                  Ox && this.patchRootIdOnNode(Hx.node, Ox)
                })), Hx.data.removes.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["parentId", "id"])
                })), Hx.data.attributes.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["id"])
                })), Hx.data.texts.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["id"])
                })), Hx;
              case Gc.Drag:
              case Gc.TouchMove:
              case Gc.MouseMove:
                return Hx.data.positions.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["id"])
                })), Hx;
              case Gc.ViewportResize:
                return !1;
              case Gc.MediaInteraction:
              case Gc.MouseInteraction:
              case Gc.Scroll:
              case Gc.CanvasMutation:
              case Gc.Input:
                return this.replaceIds(Hx.data, xx, ["id"]), Hx;
              case Gc.StyleSheetRule:
              case Gc.StyleDeclaration:
                return this.replaceIds(Hx.data, xx, ["id"]), this.replaceStyleIds(Hx.data, xx, ["styleId"]), Hx;
              case Gc.Font:
                return Hx;
              case Gc.Selection:
                return Hx.data.bN.forEach((Hx => {
                  this.replaceIds(Hx, xx, ["start", "end"])
                })), Hx;
              case Gc.AdoptedStyleSheet:
                return this.replaceIds(Hx.data, xx, ["id"]), this.replaceStyleIds(Hx.data, xx, ["styleIds"]), null == (Ox = Hx.data.styles) || Ox.forEach((Hx => {
                  this.replaceStyleIds(Hx, xx, ["styleId"])
                })), Hx
            }
        }
        return !1
      }
      replace(xx, Hx, Ox, rx) {
        for (const Kx of rx)(Array.isArray(Hx[Kx]) || "number" === typeof Hx[Kx]) && (Array.isArray(Hx[Kx]) ? Hx[Kx] = xx.getIds(Ox, Hx[Kx]) : Hx[Kx] = xx.getId(Ox, Hx[Kx]));
        return Hx
      }
      replaceIds(xx, Hx, Ox) {
        return this.replace(this.crossOriginIframeMirror, xx, Hx, Ox)
      }
      replaceStyleIds(xx, Hx, Ox) {
        return this.replace(this.crossOriginIframeStyleMirror, xx, Hx, Ox)
      }
      replaceIdOnNode(xx, Hx) {
        this.replaceIds(xx, Hx, ["id", "rootId"]), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.replaceIdOnNode(xx, Hx)
        }))
      }
      patchRootIdOnNode(xx, Hx) {
        xx.type === nc.Document || xx.rootId || (xx.rootId = Hx), "childNodes" in xx && xx.childNodes.forEach((xx => {
          this.patchRootIdOnNode(xx, Hx)
        }))
      }
    }
    class hJ {
      constructor(xx) {
        hx(this, "shadowDoms", new WeakSet), hx(this, "mutationCb"), hx(this, "scrollCb"), hx(this, "bypassOptions"), hx(this, "mirror"), hx(this, "restoreHandlers", []), this.mutationCb = xx.mutationCb, this.scrollCb = xx.scrollCb, this.bypassOptions = xx.bypassOptions, this.mirror = xx.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(xx, Hx) {
        if (!zx(xx)) return;
        if (this.shadowDoms.has(xx)) return;
        this.shadowDoms.add(xx);
        const [Ox] = wc({
          ...this.bypassOptions,
          doc: Hx,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, xx);
        this.restoreHandlers.push((() => Ox.disconnect())), this.restoreHandlers.push(Zc({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: xx,
          mirror: this.mirror
        })), setTimeout((() => {
          xx.adoptedStyleSheets && xx.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(xx.adoptedStyleSheets, this.mirror.getId(kh.host(xx))), this.restoreHandlers.push(vc({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, xx))
        }), 0)
      }
      observeAttachShadow(xx) {
        xx.contentWindow && xx.contentDocument && this.patchAttachShadow(xx.contentWindow.Element, xx.contentDocument)
      }
      patchAttachShadow(xx, Hx) {
        const Ox = this;
        this.restoreHandlers.push(Ch(xx.prototype, "attachShadow", (function(xx) {
          return function(rx) {
            const Kx = xx.call(this, rx),
              hx = kh.shadowRoot(this);
            return hx && uc(this) && Ox.addShadowRoot(hx, Hx), Kx
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((xx => {
          try {
            xx()
          } catch (Hx) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var cJ = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", JJ = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), tJ = 0; tJ < 64; tJ++) JJ[cJ.charCodeAt(tJ)] = tJ;
    const SJ = new Map;
    const DJ = (xx, Hx, Ox) => {
      if (!xx || !XJ(xx, Hx) && "object" !== typeof xx) return;
      const rx = function(xx, Hx) {
        let Ox = SJ.get(xx);
        return Ox || (Ox = new Map, SJ.set(xx, Ox)), Ox.has(Hx) || Ox.set(Hx, []), Ox.get(Hx)
      }(Ox, xx.constructor.name);
      let Kx = rx.indexOf(xx);
      return -1 === Kx && (Kx = rx.length, rx.push(xx)), Kx
    };

    function oJ(xx, Hx, Ox) {
      if (xx instanceof Array) return xx.map((xx => oJ(xx, Hx, Ox)));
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
            var Hx, Ox = new Uint8Array(xx),
              rx = Ox.length,
              Kx = "";
            for (Hx = 0; Hx < rx; Hx += 3) Kx += cJ[Ox[Hx] >> 2], Kx += cJ[(3 & Ox[Hx]) << 4 | Ox[Hx + 1] >> 4], Kx += cJ[(15 & Ox[Hx + 1]) << 2 | Ox[Hx + 2] >> 6], Kx += cJ[63 & Ox[Hx + 2]];
            return rx % 3 === 2 ? Kx = Kx.substring(0, Kx.length - 1) + "=" : rx % 3 === 1 && (Kx = Kx.substring(0, Kx.length - 2) + "=="), Kx
          }(xx)
        }
      }
      if (xx instanceof DataView) {
        return {
          rr_type: xx.constructor.name,
          args: [oJ(xx.buffer, Hx, Ox), xx.byteOffset, xx.byteLength]
        }
      }
      if (xx instanceof HTMLImageElement) {
        const Hx = xx.constructor.name,
          {
            src: Ox
          } = xx;
        return {
          rr_type: Hx,
          src: Ox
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
          args: [oJ(xx.data, Hx, Ox), xx.width, xx.height]
        }
      }
      if (XJ(xx, Hx) || "object" === typeof xx) {
        return {
          rr_type: xx.constructor.name,
          index: DJ(xx, Hx, Ox)
        }
      }
      return xx
    }
    const iJ = (xx, Hx, Ox) => xx.map((xx => oJ(xx, Hx, Ox))),
      XJ = (xx, Hx) => {
        const Ox = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((xx => "function" === typeof Hx[xx]));
        return Boolean(Ox.find((Ox => xx instanceof Hx[Ox])))
      };

    function IJ(xx, Hx, Ox, rx) {
      const Kx = [];
      try {
        const hx = Ch(xx.HTMLCanvasElement.prototype, "getContext", (function(xx) {
          return function(Kx) {
            for (var hx = arguments.length, cx = new Array(hx > 1 ? hx - 1 : 0), Jx = 1; Jx < hx; Jx++) cx[Jx - 1] = arguments[Jx];
            if (!Jc(this, Hx, Ox, !0)) {
              const xx = function(xx) {
                return "experimental-webgl" === xx ? "webgl" : xx
              }(Kx);
              if ("__context" in this || (this.__context = xx), rx && ["webgl", "webgl2"].includes(xx))
                if (cx[0] && "object" === typeof cx[0]) {
                  const xx = cx[0];
                  xx.preserveDrawingBuffer || (xx.preserveDrawingBuffer = !0)
                } else cx.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return xx.apply(this, [Kx, ...cx])
          }
        }));
        Kx.push(hx)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Kx.forEach((xx => xx()))
      }
    }

    function jJ(xx, Hx, Ox, rx, Kx, hx) {
      const cx = [],
        Jx = Object.getOwnPropertyNames(xx);
      for (const tx of Jx)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(tx)) try {
          if ("function" !== typeof xx[tx]) continue;
          const Jx = Ch(xx, tx, (function(xx) {
            return function() {
              for (var cx = arguments.length, Jx = new Array(cx), Sx = 0; Sx < cx; Sx++) Jx[Sx] = arguments[Sx];
              const Dx = xx.apply(this, Jx);
              if (DJ(Dx, hx, this), "tagName" in this.canvas && !Jc(this.canvas, rx, Kx, !0)) {
                const xx = iJ(Jx, hx, this),
                  rx = {
                    type: Hx,
                    property: tx,
                    args: xx
                  };
                Ox(this.canvas, rx)
              }
              return Dx
            }
          }));
          cx.push(Jx)
        } catch {
          const rx = Oc(xx, tx, {
            set(xx) {
              Ox(this.canvas, {
                type: Hx,
                property: tx,
                args: [xx],
                setter: !0
              })
            }
          });
          cx.push(rx)
        }
      return cx
    }
    const NJ = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      AJ = "undefined" !== typeof self && self.Blob && new Blob([NJ], {
        type: "text/javascript;charset=utf-8"
      });

    function fJ(xx) {
      let Hx;
      try {
        if (Hx = AJ && (self.URL || self.webkitURL).createObjectURL(AJ), !Hx) throw "";
        const Ox = new Worker(Hx, {
          name: null == xx ? void 0 : xx.name
        });
        return Ox.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Hx)
        })), Ox
      } catch (Ox) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(NJ), {
          name: null == xx ? void 0 : xx.name
        })
      } finally {
        Hx && (self.URL || self.webkitURL).revokeObjectURL(Hx)
      }
    }
    class TJ {
      constructor(xx) {
        hx(this, "pendingCanvasMutations", new Map), hx(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), hx(this, "mirror"), hx(this, "mutationCb"), hx(this, "resetObservers"), hx(this, "frozen", !1), hx(this, "locked", !1), hx(this, "processMutation", ((xx, Hx) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(xx) || this.pendingCanvasMutations.set(xx, []), this.pendingCanvasMutations.get(xx).push(Hx)
        }));
        const {
          sampling: Hx = "all",
          win: Ox,
          blockClass: rx,
          blockSelector: Kx,
          recordCanvas: cx,
          dataURLOptions: Jx
        } = xx;
        this.mutationCb = xx.mutationCb, this.mirror = xx.mirror, cx && "all" === Hx && this.initCanvasMutationObserver(Ox, rx, Kx), cx && "number" === typeof Hx && this.initCanvasFPSObserver(Hx, Ox, rx, Kx, {
          dataURLOptions: Jx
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
      initCanvasFPSObserver(xx, Hx, Ox, rx, Kx) {
        const hx = IJ(Hx, Ox, rx, !0),
          cx = new Map,
          Jx = new fJ;
        Jx.onmessage = xx => {
          const {
            id: Hx
          } = xx.data;
          if (cx.set(Hx, !1), !("base64" in xx.data)) return;
          const {
            base64: Ox,
            type: rx,
            width: Kx,
            height: hx
          } = xx.data;
          this.mutationCb({
            id: Hx,
            type: Qc["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Kx, hx]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Ox
                  }],
                  type: rx
                }]
              }, 0, 0]
            }]
          })
        };
        const tx = 1e3 / xx;
        let Sx, Dx = 0;
        const ox = xx => {
          Dx && xx - Dx < tx || (Dx = xx, (() => {
            const xx = [];
            return Hx.document.querySelectorAll("canvas").forEach((Hx => {
              Jc(Hx, Ox, rx, !0) || xx.push(Hx)
            })), xx
          })().forEach((async xx => {
            var Hx;
            const Ox = this.mirror.getId(xx);
            if (cx.get(Ox)) return;
            if (0 === xx.width || 0 === xx.height) return;
            if (cx.set(Ox, !0), ["webgl", "webgl2"].includes(xx.__context)) {
              const Ox = xx.getContext(xx.__context);
              !1 === (null == (Hx = null == Ox ? void 0 : Ox.getContextAttributes()) ? void 0 : Hx.preserveDrawingBuffer) && Ox.clear(Ox.COLOR_BUFFER_BIT)
            }
            const rx = await createImageBitmap(xx);
            Jx.postMessage({
              id: Ox,
              bitmap: rx,
              width: xx.width,
              height: xx.height,
              dataURLOptions: Kx.dataURLOptions
            }, [rx])
          }))), Sx = requestAnimationFrame(ox)
        };
        Sx = requestAnimationFrame(ox), this.resetObservers = () => {
          hx(), cancelAnimationFrame(Sx)
        }
      }
      initCanvasMutationObserver(xx, Hx, Ox) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const rx = IJ(xx, Hx, Ox, !1),
          Kx = function(xx, Hx, Ox, rx) {
            const Kx = [],
              hx = Object.getOwnPropertyNames(Hx.CanvasRenderingContext2D.prototype);
            for (const cx of hx) try {
              if ("function" !== typeof Hx.CanvasRenderingContext2D.prototype[cx]) continue;
              const hx = Ch(Hx.CanvasRenderingContext2D.prototype, cx, (function(Kx) {
                return function() {
                  for (var hx = arguments.length, Jx = new Array(hx), tx = 0; tx < hx; tx++) Jx[tx] = arguments[tx];
                  return Jc(this.canvas, Ox, rx, !0) || setTimeout((() => {
                    const Ox = iJ(Jx, Hx, this);
                    xx(this.canvas, {
                      type: Qc["2D"],
                      property: cx,
                      args: Ox
                    })
                  }), 0), Kx.apply(this, Jx)
                }
              }));
              Kx.push(hx)
            } catch {
              const Ox = Oc(Hx.CanvasRenderingContext2D.prototype, cx, {
                set(Hx) {
                  xx(this.canvas, {
                    type: Qc["2D"],
                    property: cx,
                    args: [Hx],
                    setter: !0
                  })
                }
              });
              Kx.push(Ox)
            }
            return () => {
              Kx.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, Hx, Ox),
          hx = function(xx, Hx, Ox, rx) {
            const Kx = [];
            return "undefined" !== typeof Hx.WebGLRenderingContext && Kx.push(...jJ(Hx.WebGLRenderingContext.prototype, Qc.WebGL, xx, Ox, rx, Hx)), "undefined" !== typeof Hx.WebGL2RenderingContext && Kx.push(...jJ(Hx.WebGL2RenderingContext.prototype, Qc.WebGL2, xx, Ox, rx, Hx)), () => {
              Kx.forEach((xx => xx()))
            }
          }(this.processMutation.bind(this), xx, Hx, Ox);
        this.resetObservers = () => {
          rx(), Kx(), hx()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const xx = Hx => {
          this.rafStamps.latestId = Hx, requestAnimationFrame(xx)
        };
        requestAnimationFrame(xx)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((xx, Hx) => {
          const Ox = this.mirror.getId(Hx);
          this.flushPendingCanvasMutationFor(Hx, Ox)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(xx, Hx) {
        if (this.frozen || this.locked) return;
        const Ox = this.pendingCanvasMutations.get(xx);
        if (!Ox || -1 === Hx) return;
        const rx = Ox.map((xx => {
            const {
              type: Hx,
              ...Ox
            } = xx;
            return Ox
          })),
          {
            type: Kx
          } = Ox[0];
        this.mutationCb({
          id: Hx,
          type: Kx,
          commands: rx
        }), this.pendingCanvasMutations.delete(xx)
      }
    }
    class aJ {
      constructor(xx) {
        hx(this, "trackedLinkElements", new WeakSet), hx(this, "mutationCb"), hx(this, "adoptedStyleSheetCb"), hx(this, "styleMirror", new zc), this.mutationCb = xx.mutationCb, this.adoptedStyleSheetCb = xx.adoptedStyleSheetCb
      }
      attachLinkElement(xx, Hx) {
        "_cssText" in Hx.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Hx.id,
            attributes: Hx.attributes
          }]
        }), this.trackLinkElement(xx)
      }
      trackLinkElement(xx) {
        this.trackedLinkElements.has(xx) || (this.trackedLinkElements.add(xx), this.trackStylesheetInLinkElement(xx))
      }
      adoptStyleSheets(xx, Hx) {
        if (0 === xx.length) return;
        const Ox = {
            id: Hx,
            styleIds: []
          },
          rx = [];
        for (const Kx of xx) {
          let xx;
          this.styleMirror.has(Kx) ? xx = this.styleMirror.getId(Kx) : (xx = this.styleMirror.add(Kx), rx.push({
            styleId: xx,
            rules: Array.from(Kx.rules || CSSRule, ((xx, Hx) => ({
              rule: Yx(xx, Kx.href),
              index: Hx
            })))
          })), Ox.styleIds.push(xx)
        }
        rx.length > 0 && (Ox.styles = rx), this.adoptedStyleSheetCb(Ox)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(xx) {}
    }
    class PJ {
      constructor() {
        hx(this, "nodeMap", new WeakMap), hx(this, "active", !1)
      }
      inOtherBuffer(xx, Hx) {
        const Ox = this.nodeMap.get(xx);
        return Ox && Array.from(Ox).some((xx => xx !== Hx))
      }
      add(xx, Hx) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(xx, (this.nodeMap.get(xx) || new Set).add(Hx))
      }
      destroy() {}
    }
    let zJ, WJ, YJ, FJ = !1;
    try {
      if (2 !== Array.from([1], (xx => 2 * xx))[0]) {
        const xx = document.createElement("iframe");
        document.body.appendChild(xx), Array.from = (null == (rx = xx.contentWindow) ? void 0 : rx.Array.from) || Array.from, document.body.removeChild(xx)
      }
    } catch (ot) {
      console.debug("Unable to override Array.from", ot)
    }
    const uJ = ux();

    function dJ() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Hx,
        checkoutEveryNms: Ox,
        checkoutEveryNth: rx,
        blockClass: Kx = "rr-block",
        blockSelector: hx = null,
        ignoreClass: cx = "rr-ignore",
        ignoreSelector: Jx = null,
        maskTextClass: tx = "rr-mask",
        maskTextSelector: Sx = null,
        inlineStylesheet: Dx = !0,
        maskAllInputs: ox,
        maskInputOptions: ix,
        slimDOMOptions: Xx,
        maskInputFn: Ix,
        maskTextFn: jx,
        hooks: Nx,
        packFn: Ax,
        sampling: fx = {},
        dataURLOptions: Tx = {},
        mousemoveWait: ax,
        recordDOM: Px = !0,
        recordCanvas: zx = !1,
        recordCrossOriginIframes: Wx = !1,
        recordAfter: Yx = ("DOMContentLoaded" === xx.recordAfter ? xx.recordAfter : "load"),
        userTriggeredOnInput: ux = !1,
        collectFonts: dx = !1,
        inlineImages: Gx = !1,
        plugins: bx,
        keepIframeSrcFn: Mx = () => !1,
        ignoreCSSAttributes: Qx = new Set([]),
        errorHandler: mx
      } = xx;
      Uc = mx;
      const sx = !Wx || window.parent === window;
      let nx = !1;
      if (!sx) try {
        window.parent.document && (nx = !1)
      } catch (gx) {
        nx = !0
      }
      if (sx && !Hx) throw new Error("emit function is required");
      if (!sx && !nx) return () => {};
      void 0 !== ax && void 0 === fx.mousemove && (fx.mousemove = ax), uJ.reset();
      const lx = !0 === ox ? {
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
        } : void 0 !== ix ? ix : {
          password: !0
        },
        ex = JH(Xx);
      let px;
      ic();
      let Ex = 0;
      const Rx = xx => {
        for (const Hx of bx || []) Hx.eventProcessor && (xx = Hx.eventProcessor(xx));
        return Ax && !nx && (xx = Ax(xx)), xx
      };
      zJ = (xx, Kx) => {
        var hx;
        const cx = xx;
        if (cx.timestamp = gh(), !(null == (hx = Lc[0]) ? void 0 : hx.isFrozen()) || cx.type === dc.FullSnapshot || cx.type === dc.IncrementalSnapshot && cx.data.source === Gc.Mutation || Lc.forEach((xx => xx.unfreeze())), sx) null == Hx || Hx(Rx(cx), Kx);
        else if (nx) {
          const xx = {
            type: "rrweb",
            event: Rx(cx),
            origin: window.location.origin,
            isCheckout: Kx
          };
          window.parent.postMessage(xx, "*")
        }
        if (cx.type === dc.FullSnapshot) px = cx, Ex = 0;
        else if (cx.type === dc.IncrementalSnapshot) {
          if (cx.data.source === Gc.Mutation && cx.data.isAttachIframe) return;
          Ex++;
          const xx = rx && Ex >= rx,
            Hx = Ox && cx.timestamp - px.timestamp > Ox;
          (xx || Hx) && WJ(!0)
        }
      };
      const Ux = xx => {
          zJ({
            type: dc.IncrementalSnapshot,
            data: {
              source: Gc.Mutation,
              ...xx
            }
          })
        },
        qx = xx => zJ({
          type: dc.IncrementalSnapshot,
          data: {
            source: Gc.Scroll,
            ...xx
          }
        }),
        Lx = xx => zJ({
          type: dc.IncrementalSnapshot,
          data: {
            source: Gc.CanvasMutation,
            ...xx
          }
        }),
        Vx = new aJ({
          mutationCb: Ux,
          adoptedStyleSheetCb: xx => zJ({
            type: dc.IncrementalSnapshot,
            data: {
              source: Gc.AdoptedStyleSheet,
              ...xx
            }
          })
        }),
        wx = new KJ({
          mirror: uJ,
          mutationCb: Ux,
          stylesheetManager: Vx,
          recordCrossOriginIframes: Wx,
          wrappedEmit: zJ
        });
      for (const Fx of bx || []) Fx.getMirror && Fx.getMirror({
        nodeMirror: uJ,
        crossOriginIframeMirror: wx.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: wx.crossOriginIframeStyleMirror
      });
      const Bx = new PJ;
      YJ = new TJ({
        recordCanvas: zx,
        mutationCb: Lx,
        win: window,
        blockClass: Kx,
        blockSelector: hx,
        mirror: uJ,
        sampling: fx.canvas,
        dataURLOptions: Tx
      });
      const Zx = new hJ({
        mutationCb: Ux,
        scrollCb: qx,
        bypassOptions: {
          blockClass: Kx,
          blockSelector: hx,
          maskTextClass: tx,
          maskTextSelector: Sx,
          inlineStylesheet: Dx,
          maskInputOptions: lx,
          dataURLOptions: Tx,
          maskTextFn: jx,
          maskInputFn: Ix,
          recordCanvas: zx,
          inlineImages: Gx,
          sampling: fx,
          slimDOMOptions: ex,
          iframeManager: wx,
          stylesheetManager: Vx,
          canvasManager: YJ,
          keepIframeSrcFn: Mx,
          processedNodeManager: Bx
        },
        mirror: uJ
      });
      WJ = function() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!Px) return;
        zJ({
          type: dc.Meta,
          data: {
            href: window.location.href,
            width: hc(),
            height: Kc()
          }
        }, xx), Vx.reset(), Zx.init(), Lc.forEach((xx => xx.lock()));
        const Hx = function(xx, Hx) {
          const {
            mirror: Ox = new Fx,
            blockClass: rx = "rr-block",
            blockSelector: Kx = null,
            maskTextClass: hx = "rr-mask",
            maskTextSelector: cx = null,
            inlineStylesheet: Jx = !0,
            inlineImages: tx = !1,
            recordCanvas: Sx = !1,
            maskAllInputs: Dx = !1,
            maskTextFn: ox,
            maskInputFn: ix,
            slimDOM: Xx = !1,
            dataURLOptions: Ix,
            preserveWhiteSpace: jx,
            onSerialize: Nx,
            onIframeLoad: Ax,
            iframeLoadTimeout: fx,
            onStylesheetLoad: Tx,
            stylesheetLoadTimeout: ax,
            keepIframeSrcFn: Px = () => !1
          } = Hx;
          return tH(xx, {
            doc: xx,
            mirror: Ox,
            blockClass: rx,
            blockSelector: Kx,
            maskTextClass: hx,
            maskTextSelector: cx,
            skipChild: !1,
            inlineStylesheet: Jx,
            maskInputOptions: !0 === Dx ? {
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
            } : !1 === Dx ? {
              password: !0
            } : Dx,
            maskTextFn: ox,
            maskInputFn: ix,
            slimDOMOptions: JH(Xx),
            dataURLOptions: Ix,
            inlineImages: tx,
            recordCanvas: Sx,
            preserveWhiteSpace: jx,
            onSerialize: Nx,
            onIframeLoad: Ax,
            iframeLoadTimeout: fx,
            onStylesheetLoad: Tx,
            stylesheetLoadTimeout: ax,
            keepIframeSrcFn: Px,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: uJ,
          blockClass: Kx,
          blockSelector: hx,
          maskTextClass: tx,
          maskTextSelector: Sx,
          inlineStylesheet: Dx,
          maskAllInputs: lx,
          maskTextFn: jx,
          maskInputFn: Ix,
          slimDOM: ex,
          dataURLOptions: Tx,
          recordCanvas: zx,
          inlineImages: Gx,
          onSerialize: xx => {
            jc(xx, uJ) && wx.addIframe(xx), Nc(xx, uJ) && Vx.trackLinkElement(xx), fc(xx) && Zx.addShadowRoot(kh.shadowRoot(xx), document)
          },
          onIframeLoad: (xx, Hx) => {
            wx.attachIframe(xx, Hx), Zx.observeAttachShadow(xx)
          },
          onStylesheetLoad: (xx, Hx) => {
            Vx.attachLinkElement(xx, Hx)
          },
          keepIframeSrcFn: Mx
        });
        if (!Hx) return console.warn("Failed to snapshot the document");
        zJ({
          type: dc.FullSnapshot,
          data: {
            node: Hx,
            initialOffset: rc(window)
          }
        }, xx), Lc.forEach((xx => xx.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && Vx.adoptStyleSheets(document.adoptedStyleSheets, uJ.getId(document))
      };
      try {
        const xx = [],
          Hx = xx => {
            var Hx;
            return qc(xJ)({
              mutationCb: Ux,
              mousemoveCb: (xx, Hx) => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Hx,
                  positions: xx
                }
              }),
              mouseInteractionCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.MouseInteraction,
                  ...xx
                }
              }),
              scrollCb: qx,
              viewportResizeCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.ViewportResize,
                  ...xx
                }
              }),
              inputCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.Input,
                  ...xx
                }
              }),
              mediaInteractionCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.MediaInteraction,
                  ...xx
                }
              }),
              styleSheetRuleCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.StyleSheetRule,
                  ...xx
                }
              }),
              styleDeclarationCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.StyleDeclaration,
                  ...xx
                }
              }),
              canvasMutationCb: Lx,
              fontCb: xx => zJ({
                type: dc.IncrementalSnapshot,
                data: {
                  source: Gc.Font,
                  ...xx
                }
              }),
              selectionCb: xx => {
                zJ({
                  type: dc.IncrementalSnapshot,
                  data: {
                    source: Gc.Selection,
                    ...xx
                  }
                })
              },
              customElementCb: xx => {
                zJ({
                  type: dc.IncrementalSnapshot,
                  data: {
                    source: Gc.CustomElement,
                    ...xx
                  }
                })
              },
              blockClass: Kx,
              ignoreClass: cx,
              ignoreSelector: Jx,
              maskTextClass: tx,
              maskTextSelector: Sx,
              maskInputOptions: lx,
              inlineStylesheet: Dx,
              sampling: fx,
              recordDOM: Px,
              recordCanvas: zx,
              inlineImages: Gx,
              userTriggeredOnInput: ux,
              collectFonts: dx,
              doc: xx,
              maskInputFn: Ix,
              maskTextFn: jx,
              keepIframeSrcFn: Mx,
              blockSelector: hx,
              slimDOMOptions: ex,
              dataURLOptions: Tx,
              mirror: uJ,
              iframeManager: wx,
              stylesheetManager: Vx,
              shadowDomManager: Zx,
              processedNodeManager: Bx,
              canvasManager: YJ,
              ignoreCSSAttributes: Qx,
              plugins: (null == (Hx = null == bx ? void 0 : bx.filter((xx => xx.observer))) ? void 0 : Hx.map((xx => ({
                observer: xx.observer,
                options: xx.options,
                callback: Hx => zJ({
                  type: dc.Plugin,
                  data: {
                    plugin: xx.name,
                    payload: Hx
                  }
                })
              })))) || []
            }, Nx)
          };
        wx.addLoadListener((Ox => {
          try {
            xx.push(Hx(Ox.contentDocument))
          } catch (rx) {
            console.warn(rx)
          }
        }));
        const Ox = () => {
          WJ(), xx.push(Hx(document)), FJ = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Ox() : (xx.push(yh("DOMContentLoaded", (() => {
          zJ({
            type: dc.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Yx && Ox()
        }))), xx.push(yh("load", (() => {
          zJ({
            type: dc.Load,
            data: {}
          }), "load" === Yx && Ox()
        }), window))), () => {
          xx.forEach((xx => {
            try {
              xx()
            } catch (Hx) {
              String(Hx).toLowerCase().includes("cross-origin") || console.warn(Hx)
            }
          })), Bx.destroy(), FJ = !1, Uc = void 0
        }
      } catch (Cx) {
        console.warn(Cx)
      }
    }

    function GJ() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Hx.documentElement.style && !0 !== xx.__forceSmoothScrollPolyfill__) return;
      const Ox = xx.HTMLElement || xx.Element,
        rx = {
          scroll: xx.scroll || xx.scrollTo,
          scrollBy: xx.scrollBy,
          elementScroll: Ox.prototype.scroll || Jx,
          scrollIntoView: Ox.prototype.scrollIntoView
        },
        Kx = xx.performance && xx.performance.now ? xx.performance.now.bind(xx.performance) : Date.now;
      const hx = (cx = xx.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(cx) ? 1 : 0);
      var cx;

      function Jx(xx, Hx) {
        this.scrollLeft = xx, this.scrollTop = Hx
      }

      function tx(xx) {
        if (null === xx || "object" !== typeof xx || void 0 === xx.behavior || "auto" === xx.behavior || "instant" === xx.behavior) return !0;
        if ("object" === typeof xx && "smooth" === xx.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + xx.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function Sx(xx, Hx) {
        return "Y" === Hx ? xx.clientHeight + hx < xx.scrollHeight : "X" === Hx ? xx.clientWidth + hx < xx.scrollWidth : void 0
      }

      function Dx(Hx, Ox) {
        const rx = xx.getComputedStyle(Hx, null)["overflow" + Ox];
        return "auto" === rx || "scroll" === rx
      }

      function ox(xx) {
        const Hx = Sx(xx, "Y") && Dx(xx, "Y"),
          Ox = Sx(xx, "X") && Dx(xx, "X");
        return Hx || Ox
      }

      function ix(Hx) {
        let Ox, rx, hx, cx = (Kx() - Hx.startTime) / 468;
        var Jx;
        cx = cx > 1 ? 1 : cx, Jx = cx, Ox = .5 * (1 - Math.cos(Math.PI * Jx)), rx = Hx.startX + (Hx.x - Hx.startX) * Ox, hx = Hx.startY + (Hx.y - Hx.startY) * Ox, Hx.method.call(Hx.scrollable, rx, hx), rx === Hx.x && hx === Hx.y || xx.requestAnimationFrame(ix.bind(xx, Hx))
      }

      function Xx(Ox, hx, cx) {
        let tx, Sx, Dx, ox;
        const Xx = Kx();
        Ox === Hx.body ? (tx = xx, Sx = xx.scrollX || xx.pageXOffset, Dx = xx.scrollY || xx.pageYOffset, ox = rx.scroll) : (tx = Ox, Sx = Ox.scrollLeft, Dx = Ox.scrollTop, ox = Jx), ix({
          scrollable: tx,
          method: ox,
          startTime: Xx,
          startX: Sx,
          startY: Dx,
          x: hx,
          y: cx
        })
      }
      xx.scroll = xx.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== tx(arguments[0]) ? Xx.call(xx, Hx.body, void 0 !== arguments[0].left ? ~~arguments[0].left : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : xx.scrollY || xx.pageYOffset) : rx.scroll.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : xx.scrollX || xx.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : xx.scrollY || xx.pageYOffset))
      }, xx.scrollBy = function() {
        void 0 !== arguments[0] && (tx(arguments[0]) ? rx.scrollBy.call(xx, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Xx.call(xx, Hx.body, ~~arguments[0].left + (xx.scrollX || xx.pageXOffset), ~~arguments[0].top + (xx.scrollY || xx.pageYOffset)))
      }, Ox.prototype.scroll = Ox.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === tx(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void rx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const xx = arguments[0].left,
          Hx = arguments[0].top;
        Xx.call(this, this, "undefined" === typeof xx ? this.scrollLeft : ~~xx, "undefined" === typeof Hx ? this.scrollTop : ~~Hx)
      }, Ox.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== tx(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : rx.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Ox.prototype.scrollIntoView = function() {
        if (!0 === tx(arguments[0])) return void rx.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Ox = function(xx) {
            for (; xx !== Hx.body && !1 === ox(xx);) xx = xx.parentNode || xx.host;
            return xx
          }(this),
          Kx = Ox.getBoundingClientRect(),
          hx = this.getBoundingClientRect();
        Ox !== Hx.body ? (Xx.call(this, Ox, Ox.scrollLeft + hx.left - Kx.left, Ox.scrollTop + hx.top - Kx.top), "fixed" !== xx.getComputedStyle(Ox).position && xx.scrollBy({
          left: Kx.left,
          top: Kx.top,
          behavior: "smooth"
        })) : xx.scrollBy({
          left: hx.left,
          top: hx.top,
          behavior: "smooth"
        })
      }
    }
    dJ.addCustomEvent = (xx, Hx) => {
      if (!FJ) throw new Error("please add custom event after start recording");
      zJ({
        type: dc.Custom,
        data: {
          tag: xx,
          payload: Hx
        }
      })
    }, dJ.freezePage = () => {
      Lc.forEach((xx => xx.freeze()))
    }, dJ.takeFullSnapshot = xx => {
      if (!FJ) throw new Error("please take full snapshot after start recording");
      WJ(xx)
    }, dJ.mirror = uJ;
    class bJ {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Hx = arguments.length > 1 ? arguments[1] : void 0;
        hx(this, "timeOffset", 0), hx(this, "speed"), hx(this, "actions"), hx(this, "raf", null), hx(this, "lastTimestamp"), this.actions = xx, this.speed = Hx.speed
      }
      addAction(xx) {
        const Hx = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= xx.delay) this.actions.push(xx);
        else {
          const Hx = this.findActionIndex(xx);
          this.actions.splice(Hx, 0, xx)
        }
        Hx && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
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
        let Hx = 0,
          Ox = this.actions.length - 1;
        for (; Hx <= Ox;) {
          const rx = Math.floor((Hx + Ox) / 2);
          if (this.actions[rx].delay < xx.delay) Hx = rx + 1;
          else {
            if (!(this.actions[rx].delay > xx.delay)) return rx + 1;
            Ox = rx - 1
          }
        }
        return Hx
      }
    }

    function MJ(xx, Hx) {
      if (xx.type === dc.IncrementalSnapshot && xx.data.source === Gc.MouseMove && xx.data.positions && xx.data.positions.length) {
        const Ox = xx.data.positions[0].timeOffset,
          rx = xx.timestamp + Ox;
        return xx.delay = rx - Hx, rx - Hx
      }
      return xx.delay = xx.timestamp - Hx, xx.delay
    }

    function QJ(xx, Hx) {
      var Ox = "function" == typeof Symbol && xx[Symbol.iterator];
      if (!Ox) return xx;
      var rx, Kx, hx = Ox.call(xx),
        cx = [];
      try {
        for (;
          (void 0 === Hx || Hx-- > 0) && !(rx = hx.next()).done;) cx.push(rx.value)
      } catch (Jx) {
        Kx = {
          error: Jx
        }
      } finally {
        try {
          rx && !rx.done && (Ox = hx.return) && Ox.call(hx)
        } finally {
          if (Kx) throw Kx.error
        }
      }
      return cx
    }
    var mJ, sJ;
    (sJ = mJ || (mJ = {}))[sJ.NotStarted = 0] = "NotStarted", sJ[sJ.Running = 1] = "Running", sJ[sJ.Stopped = 2] = "Stopped";
    var nJ = {
      type: "xstate.init"
    };

    function lJ(xx) {
      return void 0 === xx ? [] : [].concat(xx)
    }

    function eJ(xx) {
      return {
        type: "xstate.assign",
        assignment: xx
      }
    }

    function pJ(xx, Hx) {
      return "string" == typeof(xx = "string" == typeof xx && Hx && Hx[xx] ? Hx[xx] : xx) ? {
        type: xx
      } : "function" == typeof xx ? {
        type: xx.name,
        exec: xx
      } : xx
    }

    function EJ(xx) {
      return function(Hx) {
        return xx === Hx
      }
    }

    function RJ(xx) {
      return "string" == typeof xx ? {
        type: xx
      } : xx
    }

    function UJ(xx, Hx) {
      return {
        value: xx,
        context: Hx,
        actions: [],
        changed: !1,
        matches: EJ(xx)
      }
    }

    function qJ(xx, Hx, Ox) {
      var rx = Hx,
        Kx = !1;
      return [xx.filter((function(xx) {
        if ("xstate.assign" === xx.type) {
          Kx = !0;
          var Hx = Object.assign({}, rx);
          return "function" == typeof xx.assignment ? Hx = xx.assignment(rx, Ox) : Object.keys(xx.assignment).forEach((function(Kx) {
            Hx[Kx] = "function" == typeof xx.assignment[Kx] ? xx.assignment[Kx](rx, Ox) : xx.assignment[Kx]
          })), rx = Hx, !1
        }
        return !0
      })), rx, Kx]
    }

    function LJ(xx, Hx) {
      void 0 === Hx && (Hx = {});
      var Ox = QJ(qJ(lJ(xx.states[xx.initial].entry).map((function(xx) {
          return pJ(xx, Hx.actions)
        })), xx.context, nJ), 2),
        rx = Ox[0],
        Kx = Ox[1],
        hx = {
          config: xx,
          _options: Hx,
          initialState: {
            value: xx.initial,
            actions: rx,
            context: Kx,
            matches: EJ(xx.initial)
          },
          transition: function(Hx, Ox) {
            var rx, Kx, cx = "string" == typeof Hx ? {
                value: Hx,
                context: xx.context
              } : Hx,
              Jx = cx.value,
              tx = cx.context,
              Sx = RJ(Ox),
              Dx = xx.states[Jx];
            if (Dx.on) {
              var ox = lJ(Dx.on[Sx.type]);
              try {
                for (var ix = function(xx) {
                    var Hx = "function" == typeof Symbol && Symbol.iterator,
                      Ox = Hx && xx[Hx],
                      rx = 0;
                    if (Ox) return Ox.call(xx);
                    if (xx && "number" == typeof xx.length) return {
                      next: function() {
                        return xx && rx >= xx.length && (xx = void 0), {
                          value: xx && xx[rx++],
                          done: !xx
                        }
                      }
                    };
                    throw new TypeError(Hx ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(ox), Xx = ix.next(); !Xx.done; Xx = ix.next()) {
                  var Ix = Xx.value;
                  if (void 0 === Ix) return UJ(Jx, tx);
                  var jx = "string" == typeof Ix ? {
                      target: Ix
                    } : Ix,
                    Nx = jx.target,
                    Ax = jx.actions,
                    fx = void 0 === Ax ? [] : Ax,
                    Tx = jx.cond,
                    ax = void 0 === Tx ? function() {
                      return !0
                    } : Tx,
                    Px = void 0 === Nx,
                    zx = null != Nx ? Nx : Jx,
                    Wx = xx.states[zx];
                  if (ax(tx, Sx)) {
                    var Yx = QJ(qJ((Px ? lJ(fx) : [].concat(Dx.exit, fx, Wx.entry).filter((function(xx) {
                        return xx
                      }))).map((function(xx) {
                        return pJ(xx, hx._options.actions)
                      })), tx, Sx), 3),
                      Fx = Yx[0],
                      ux = Yx[1],
                      dx = Yx[2],
                      Gx = null != Nx ? Nx : Jx;
                    return {
                      value: Gx,
                      context: ux,
                      actions: Fx,
                      changed: Nx !== Jx || Fx.length > 0 || dx,
                      matches: EJ(Gx)
                    }
                  }
                }
              } catch (sJ) {
                rx = {
                  error: sJ
                }
              } finally {
                try {
                  Xx && !Xx.done && (Kx = ix.return) && Kx.call(ix)
                } finally {
                  if (rx) throw rx.error
                }
              }
            }
            return UJ(Jx, tx)
          }
        };
      return hx
    }
    var VJ = function(xx, Hx) {
      return xx.actions.forEach((function(Ox) {
        var rx = Ox.exec;
        return rx && rx(xx.context, Hx)
      }))
    };

    function wJ(xx) {
      var Hx = xx.initialState,
        Ox = mJ.NotStarted,
        rx = new Set,
        Kx = {
          _machine: xx,
          send: function(Kx) {
            Ox === mJ.Running && (Hx = xx.transition(Hx, Kx), VJ(Hx, RJ(Kx)), rx.forEach((function(xx) {
              return xx(Hx)
            })))
          },
          subscribe: function(xx) {
            return rx.add(xx), xx(Hx), {
              unsubscribe: function() {
                return rx.delete(xx)
              }
            }
          },
          start: function(rx) {
            if (rx) {
              var hx = "object" == typeof rx ? rx : {
                context: xx.config.context,
                value: rx
              };
              Hx = {
                value: hx.value,
                actions: [],
                context: hx.context,
                matches: EJ(hx.value)
              }
            }
            return Ox = mJ.Running, VJ(Hx, nJ), Kx
          },
          stop: function() {
            return Ox = mJ.Stopped, rx.clear(), Kx
          },
          get state() {
            return Hx
          },
          get status() {
            return Ox
          }
        };
      return Kx
    }

    function BJ(xx, Hx) {
      let {
        getCastFn: Ox,
        applyEventsSynchronously: rx,
        emitter: Kx
      } = Hx;
      return wJ(LJ({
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
          castEvent: eJ({
            lastPlayedEvent: (xx, Hx) => "CAST_EVENT" === Hx.type ? Hx.payload.event : xx.lastPlayedEvent
          }),
          recordTimeOffset: eJ(((xx, Hx) => {
            let Ox = xx.timeOffset;
            return "payload" in Hx && "timeOffset" in Hx.payload && (Ox = Hx.payload.timeOffset), {
              ...xx,
              timeOffset: Ox,
              baselineTime: xx.events[0].timestamp + Ox
            }
          })),
          play(xx) {
            var Hx;
            const {
              timer: hx,
              events: cx,
              baselineTime: Jx,
              lastPlayedEvent: tx
            } = xx;
            hx.clear();
            for (const Ox of cx) MJ(Ox, Jx);
            const Sx = function(xx, Hx) {
              for (let Ox = xx.length - 1; Ox >= 0; Ox--) {
                const rx = xx[Ox];
                if (rx.type === dc.Meta && rx.timestamp <= Hx) return xx.slice(Ox)
              }
              return xx
            }(cx, Jx);
            let Dx = null == tx ? void 0 : tx.timestamp;
            (null == tx ? void 0 : tx.type) === dc.IncrementalSnapshot && tx.data.source === Gc.MouseMove && (Dx = tx.timestamp + (null == (Hx = tx.data.positions[0]) ? void 0 : Hx.timeOffset)), Jx < (Dx || 0) && Kx.emit(sc.PlayBack);
            const ox = new Array;
            for (const rx of Sx)
              if (!(Dx && Dx < Jx && (rx.timestamp <= Dx || rx === tx)))
                if (rx.timestamp < Jx) ox.push(rx);
                else {
                  const xx = Ox(rx, !1);
                  hx.addAction({
                    doAction: () => {
                      xx()
                    },
                    delay: rx.delay
                  })
                } rx(ox), Kx.emit(sc.Flush), hx.start()
          },
          pause(xx) {
            xx.timer.clear()
          },
          resetLastPlayedEvent: eJ((xx => ({
            ...xx,
            lastPlayedEvent: null
          }))),
          startLive: eJ({
            baselineTime: (xx, Hx) => (xx.timer.start(), "TO_LIVE" === Hx.type && Hx.payload.baselineTime ? Hx.payload.baselineTime : Date.now())
          }),
          addEvent: eJ(((xx, Hx) => {
            const {
              baselineTime: rx,
              timer: Kx,
              events: hx
            } = xx;
            if ("ADD_EVENT" === Hx.type) {
              const {
                event: xx
              } = Hx.payload;
              MJ(xx, rx);
              let cx = hx.length - 1;
              if (!hx[cx] || hx[cx].timestamp <= xx.timestamp) hx.push(xx);
              else {
                let Hx = -1,
                  Ox = 0;
                for (; Ox <= cx;) {
                  const Hx = Math.floor((Ox + cx) / 2);
                  hx[Hx].timestamp <= xx.timestamp ? Ox = Hx + 1 : cx = Hx - 1
                } - 1 === Hx && (Hx = Ox), hx.splice(Hx, 0, xx)
              }
              const Jx = xx.timestamp < rx,
                tx = Ox(xx, Jx);
              Jx ? tx() : Kx.isActive() && Kx.addAction({
                doAction: () => {
                  tx()
                },
                delay: xx.delay
              })
            }
            return {
              ...xx,
              events: hx
            }
          }))
        }
      }))
    }
    const ZJ = new Map;

    function gJ(xx, Hx) {
      let Ox = ZJ.get(xx);
      return Ox || (Ox = new Map, ZJ.set(xx, Ox)), Ox.has(Hx) || Ox.set(Hx, []), Ox.get(Hx)
    }

    function CJ(xx, Hx, Ox) {
      return async rx => {
        if (rx && "object" === typeof rx && "rr_type" in rx) {
          if (Ox && (Ox.isUnchanged = !1), "ImageBitmap" === rx.rr_type && "args" in rx) {
            const Kx = await CJ(xx, Hx, Ox)(rx.args);
            return await createImageBitmap.apply(null, Kx)
          }
          if ("index" in rx) {
            if (Ox || null === Hx) return rx;
            const {
              rr_type: xx,
              index: Kx
            } = rx;
            return gJ(Hx, xx)[Kx]
          }
          if ("args" in rx) {
            const {
              rr_type: Kx,
              args: hx
            } = rx;
            return new(0, window[Kx])(...await Promise.all(hx.map(CJ(xx, Hx, Ox))))
          }
          if ("base64" in rx) return function(xx) {
            var Hx, Ox, rx, Kx, hx, cx = .75 * xx.length,
              Jx = xx.length,
              tx = 0;
            "=" === xx[xx.length - 1] && (cx--, "=" === xx[xx.length - 2] && cx--);
            var Sx = new ArrayBuffer(cx),
              Dx = new Uint8Array(Sx);
            for (Hx = 0; Hx < Jx; Hx += 4) Ox = JJ[xx.charCodeAt(Hx)], rx = JJ[xx.charCodeAt(Hx + 1)], Kx = JJ[xx.charCodeAt(Hx + 2)], hx = JJ[xx.charCodeAt(Hx + 3)], Dx[tx++] = Ox << 2 | rx >> 4, Dx[tx++] = (15 & rx) << 4 | Kx >> 2, Dx[tx++] = (3 & Kx) << 6 | 63 & hx;
            return Sx
          }(rx.base64);
          if ("src" in rx) {
            const Hx = xx.get(rx.src);
            if (Hx) return Hx;
            {
              const Hx = new Image;
              return Hx.src = rx.src, xx.set(rx.src, Hx), Hx
            }
          }
          if ("data" in rx && "Blob" === rx.rr_type) {
            const Kx = await Promise.all(rx.data.map(CJ(xx, Hx, Ox)));
            return new Blob(Kx, {
              type: rx.type
            })
          }
        } else if (Array.isArray(rx)) {
          return await Promise.all(rx.map(CJ(xx, Hx, Ox)))
        }
        return rx
      }
    }
    const kJ = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function yJ(xx) {
      let {
        mutation: Hx,
        target: Ox,
        type: rx,
        imageMap: Kx,
        errorHandler: hx
      } = xx;
      try {
        const xx = function(xx, Hx) {
          try {
            return Hx === Qc.WebGL ? xx.getContext("webgl") || xx.getContext("experimental-webgl") : xx.getContext("webgl2")
          } catch (Ox) {
            return null
          }
        }(Ox, rx);
        if (!xx) return;
        if (Hx.setter) return void(xx[Hx.property] = Hx.args[0]);
        const hx = xx[Hx.property],
          cx = await Promise.all(Hx.args.map(CJ(Kx, xx)));
        ! function(xx, Hx) {
          if (!(null == Hx ? void 0 : Hx.constructor)) return;
          const {
            name: Ox
          } = Hx.constructor;
          if (!kJ.includes(Ox)) return;
          const rx = gJ(xx, Ox);
          rx.includes(Hx) || rx.push(Hx)
        }(xx, hx.apply(xx, cx))
      } catch (cx) {
        hx(Hx, cx)
      }
    }
    async function vJ(xx) {
      let {
        event: Hx,
        mutation: Ox,
        target: rx,
        imageMap: Kx,
        canvasEventMap: hx,
        errorHandler: cx
      } = xx;
      try {
        const xx = hx.get(Hx) || Ox,
          Jx = "commands" in xx ? xx.commands : [xx];
        if ([Qc.WebGL, Qc.WebGL2].includes(Ox.type)) {
          for (let xx = 0; xx < Jx.length; xx++) {
            const Hx = Jx[xx];
            await yJ({
              mutation: Hx,
              type: Ox.type,
              target: rx,
              imageMap: Kx,
              errorHandler: cx
            })
          }
          return
        }
        await async function(xx) {
          let {
            event: Hx,
            mutations: Ox,
            target: rx,
            imageMap: Kx,
            errorHandler: hx
          } = xx;
          const cx = rx.getContext("2d");
          if (!cx) return void hx(Ox[0], new Error("Canvas context is null"));
          const Jx = Ox.map((async xx => Promise.all(xx.args.map(CJ(Kx, cx)))));
          (await Promise.all(Jx)).forEach(((xx, rx) => {
            const Jx = Ox[rx];
            try {
              if (Jx.setter) return void(cx[Jx.property] = Jx.args[0]);
              const Ox = cx[Jx.property];
              "drawImage" === Jx.property && "string" === typeof Jx.args[0] ? (Kx.get(Hx), Ox.apply(cx, Jx.args)) : Ox.apply(cx, xx)
            } catch (tx) {
              hx(Jx, tx)
            }
          }))
        }({
          event: Hx,
          mutations: Jx,
          target: rx,
          imageMap: Kx,
          errorHandler: cx
        })
      } catch (Jx) {
        cx(Ox, Jx)
      }
    }
    class xt {
      constructor(xx) {
        hx(this, "mediaMap", new Map), hx(this, "warn"), hx(this, "service"), hx(this, "speedService"), hx(this, "emitter"), hx(this, "getCurrentTime"), hx(this, "metadataCallbackMap", new Map), this.warn = xx.warn, this.service = xx.service, this.speedService = xx.speedService, this.emitter = xx.emitter, this.getCurrentTime = xx.getCurrentTime, this.emitter.on(sc.Start, this.start.bind(this)), this.emitter.on(sc.SkipStart, this.start.bind(this)), this.emitter.on(sc.Pause, this.pause.bind(this)), this.emitter.on(sc.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Hx, Ox) => {
          this.syncTargetWithState(Ox), xx.pause && Ox.pause()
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
          time: Hx,
          target: Ox,
          mediaState: rx
        } = xx;
        if (rx.isPlaying) {
          const xx = (Hx - rx.lastInteractionTimeOffset) / 1e3 * rx.playbackRate,
            Kx = "duration" in Ox && Ox.duration;
          if (Number.isNaN(Kx)) return void this.waitForMetadata(Ox);
          let hx = rx.currentTimeAtLastInteraction + xx;
          Ox.loop && !1 !== Kx && (hx %= Kx), Ox.currentTime = hx
        } else Ox.pause(), Ox.currentTime = rx.currentTimeAtLastInteraction
      }
      waitForMetadata(xx) {
        if (this.metadataCallbackMap.has(xx)) return;
        if (!("addEventListener" in xx)) return;
        const Hx = () => {
          this.metadataCallbackMap.delete(xx);
          const Hx = this.mediaMap.get(xx);
          Hx && this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: Hx
          })
        };
        this.metadataCallbackMap.set(xx, Hx), xx.addEventListener("loadedmetadata", Hx, {
          once: !0
        })
      }
      getMediaStateFromMutation(xx) {
        let {
          target: Hx,
          timeOffset: Ox,
          mutation: rx
        } = xx;
        const Kx = this.mediaMap.get(Hx),
          {
            type: hx,
            playbackRate: cx,
            currentTime: Jx,
            muted: tx,
            volume: Sx,
            loop: Dx
          } = rx;
        return {
          isPlaying: hx === mc.Play || hx !== mc.Pause && ((null == Kx ? void 0 : Kx.isPlaying) || null !== Hx.getAttribute("autoplay")),
          currentTimeAtLastInteraction: Jx ?? (null == Kx ? void 0 : Kx.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Ox,
          playbackRate: cx ?? (null == Kx ? void 0 : Kx.playbackRate) ?? 1,
          volume: Sx ?? (null == Kx ? void 0 : Kx.volume) ?? 1,
          muted: tx ?? (null == Kx ? void 0 : Kx.muted) ?? null === Hx.getAttribute("muted"),
          loop: Dx ?? (null == Kx ? void 0 : Kx.loop) ?? null === Hx.getAttribute("loop")
        }
      }
      syncTargetWithState(xx) {
        const Hx = this.mediaMap.get(xx);
        if (!Hx) return;
        const {
          muted: Ox,
          loop: rx,
          volume: Kx,
          isPlaying: hx
        } = Hx, cx = this.service.state.matches("paused"), Jx = Hx.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: xx,
            mediaState: Hx
          }), xx.volume !== Kx && (xx.volume = Kx), xx.muted = Ox, xx.loop = rx, xx.playbackRate !== Jx && (xx.playbackRate = Jx), hx && !cx ? xx.play() : xx.pause()
        } catch (tx) {
          this.warn(`Failed to replay media interactions: ${tx.message||tx}`)
        }
      }
      addMediaElements(xx, Hx, Ox) {
        if (!["AUDIO", "VIDEO"].includes(xx.nodeName)) return;
        const rx = xx,
          Kx = Ox.getMeta(rx);
        if (!Kx || !("attributes" in Kx)) return;
        const hx = this.service.state.matches("paused"),
          cx = Kx.attributes;
        let Jx = !1;
        Jx = cx.rr_mediaState ? "played" === cx.rr_mediaState : null !== rx.getAttribute("autoplay"), Jx && hx && rx.pause();
        let tx = 1;
        "number" === typeof cx.rr_mediaPlaybackRate && (tx = cx.rr_mediaPlaybackRate);
        let Sx = !1;
        Sx = "boolean" === typeof cx.rr_mediaMuted ? cx.rr_mediaMuted : null !== rx.getAttribute("muted");
        let Dx = !1;
        Dx = "boolean" === typeof cx.rr_mediaLoop ? cx.rr_mediaLoop : null !== rx.getAttribute("loop");
        let ox = 1;
        "number" === typeof cx.rr_mediaVolume && (ox = cx.rr_mediaVolume);
        let ix = 0;
        "number" === typeof cx.rr_mediaCurrentTime && (ix = cx.rr_mediaCurrentTime), this.mediaMap.set(rx, {
          isPlaying: Jx,
          currentTimeAtLastInteraction: ix,
          lastInteractionTimeOffset: Hx,
          playbackRate: tx,
          volume: ox,
          muted: Sx,
          loop: Dx
        }), this.syncTargetWithState(rx)
      }
      mediaMutation(xx) {
        let {
          target: Hx,
          timeOffset: Ox,
          mutation: rx
        } = xx;
        this.mediaMap.set(Hx, this.getMediaStateFromMutation({
          target: Hx,
          timeOffset: Ox,
          mutation: rx
        })), this.syncTargetWithState(Hx)
      }
      isSupportedMediaElement(xx) {
        return ["AUDIO", "VIDEO"].includes(xx.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Ht(xx, Hx) {
      if ("DIALOG" !== xx.nodeName || xx instanceof xh) return;
      const Ox = xx,
        rx = Ox.open,
        Kx = rx && Ox.matches("dialog:modal"),
        hx = Ox.getAttribute("rr_open_mode"),
        cx = "string" === typeof(null == Hx ? void 0 : Hx.attributes.open) || "string" === typeof Ox.getAttribute("open"),
        Jx = "modal" === hx;
      rx && !(Kx && "non-modal" === hx || !Kx && Jx) || (Ox.isConnected ? (rx && Ox.close(), cx && (Jx ? Ox.showModal() : Ox.show())) : console.warn("dialog is not attached to the dom", Ox))
    }

    function Ot(xx, Hx) {
      if ("DIALOG" !== xx.nodeName || xx instanceof xh) return;
      const Ox = xx;
      Ox.isConnected ? null === Hx.attributes.open && (Ox.removeAttribute("open"), Ox.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Ox)
    }
    const rt = function(xx) {
        return {
          all: xx = xx || new Map,
          on: function(Hx, Ox) {
            var rx = xx.get(Hx);
            rx ? rx.push(Ox) : xx.set(Hx, [Ox])
          },
          off: function(Hx, Ox) {
            var rx = xx.get(Hx);
            rx && (Ox ? rx.splice(rx.indexOf(Ox) >>> 0, 1) : xx.set(Hx, []))
          },
          emit: function(Hx, Ox) {
            var rx = xx.get(Hx);
            rx && rx.slice().map((function(xx) {
              xx(Ox)
            })), (rx = xx.get("*")) && rx.slice().map((function(xx) {
              xx(Hx, Ox)
            }))
          }
        }
      },
      Kt = "[replayer]",
      ht = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function ct(xx) {
      return xx.type == dc.IncrementalSnapshot && (xx.data.source == Gc.TouchMove || xx.data.source == Gc.MouseInteraction && xx.data.type == bc.TouchStart)
    }
    class Jt {
      constructor(xx, Hx) {
        var Ox = this;
        if (hx(this, "wrapper"), hx(this, "iframe"), hx(this, "UNSAFE_replayCanvas", !1), hx(this, "service"), hx(this, "speedService"), hx(this, "config"), hx(this, "usingVirtualDom", !1), hx(this, "virtualDom", new zh), hx(this, "mouse"), hx(this, "mouseTail", null), hx(this, "tailPositions", []), hx(this, "emitter", rt()), hx(this, "nextUserInteractionEvent"), hx(this, "legacy_missingNodeRetryMap", {}), hx(this, "cache", kO()), hx(this, "imageMap", new Map), hx(this, "canvasEventMap", new Map), hx(this, "mirror", ux()), hx(this, "styleMirror", new zc), hx(this, "mediaManager"), hx(this, "firstFullSnapshot", null), hx(this, "newDocumentQueue", []), hx(this, "mousePos", null), hx(this, "touchActive", null), hx(this, "lastMouseDownEvent", null), hx(this, "lastHoveredRootNode"), hx(this, "lastSelectionData", null), hx(this, "constructedStyleMutations", []), hx(this, "adoptedStyleSheets", []), hx(this, "handleResize", (xx => {
            this.iframe.style.display = "inherit";
            for (const Hx of [this.mouseTail, this.iframe]) Hx && (Hx.setAttribute("width", String(xx.width)), Hx.setAttribute("height", String(xx.height)))
          })), hx(this, "applyEventsSynchronously", (xx => {
            for (const Hx of xx) {
              switch (Hx.type) {
                case dc.DomContentLoaded:
                case dc.Load:
                  continue;
                case dc.FullSnapshot:
                case dc.Meta:
                case dc.Plugin:
                case dc.IncrementalSnapshot:
              }
              this.getCastFn(Hx, !0)()
            }
          })), hx(this, "getCastFn", (function(xx) {
            let Hx, rx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (xx.type) {
              case dc.DomContentLoaded:
              case dc.Load:
                break;
              case dc.Custom:
                Hx = () => {
                  Ox.emitter.emit(sc.CustomEvent, xx)
                };
                break;
              case dc.Meta:
                Hx = () => Ox.emitter.emit(sc.Resize, {
                  width: xx.data.width,
                  height: xx.data.height
                });
                break;
              case dc.FullSnapshot:
                Hx = () => {
                  var Hx;
                  if (Ox.firstFullSnapshot) {
                    if (Ox.firstFullSnapshot === xx) return void(Ox.firstFullSnapshot = !0)
                  } else Ox.firstFullSnapshot = !0;
                  Ox.mediaManager.reset(), Ox.styleMirror.reset(), Ox.rebuildFullSnapshot(xx, rx), null == (Hx = Ox.iframe.contentWindow) || Hx.scrollTo(xx.data.initialOffset)
                };
                break;
              case dc.IncrementalSnapshot:
                Hx = () => {
                  if (Ox.applyIncremental(xx, rx), !rx && (xx === Ox.nextUserInteractionEvent && (Ox.nextUserInteractionEvent = null, Ox.backToNormal()), Ox.config.skipInactive && !Ox.nextUserInteractionEvent)) {
                    for (const Hx of Ox.service.state.context.events)
                      if (!(Hx.timestamp <= xx.timestamp) && Ox.isUserInteraction(Hx)) {
                        Hx.delay - xx.delay > Ox.config.inactivePeriodThreshold * Ox.speedService.state.context.timer.speed && (Ox.nextUserInteractionEvent = Hx);
                        break
                      } if (Ox.nextUserInteractionEvent) {
                      const Hx = Ox.nextUserInteractionEvent.delay - xx.delay,
                        rx = {
                          speed: Math.min(Math.round(Hx / 5e3), Ox.config.maxSpeed)
                        };
                      Ox.speedService.send({
                        type: "FAST_FORWARD",
                        payload: rx
                      }), Ox.emitter.emit(sc.SkipStart, rx)
                    }
                  }
                }
            }
            return () => {
              Hx && Hx();
              for (const Hx of Ox.config.plugins || []) Hx.handler && Hx.handler(xx, rx, {
                replayer: Ox
              });
              Ox.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: xx
                }
              });
              const Kx = Ox.service.state.context.events.length - 1;
              if (!Ox.config.liveMode && xx === Ox.service.state.context.events[Kx]) {
                const Hx = () => {
                  Kx < Ox.service.state.context.events.length - 1 || (Ox.backToNormal(), Ox.service.send("END"), Ox.emitter.emit(sc.Finish))
                };
                let rx = 50;
                xx.type === dc.IncrementalSnapshot && xx.data.source === Gc.MouseMove && xx.data.positions.length && (rx += Math.max(0, -xx.data.positions[0].timeOffset)), setTimeout(Hx, rx)
              }
              Ox.emitter.emit(sc.EventCast, xx)
            }
          })), !(null == Hx ? void 0 : Hx.liveMode) && xx.length < 2) throw new Error("Replayer need at least 2 events.");
        const rx = {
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
          mouseTail: ht,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, rx, Hx), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(sc.Resize, this.handleResize), this.setupDom();
        for (const hx of this.config.plugins || []) hx.getMirror && hx.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(sc.Flush, (() => {
          if (this.usingVirtualDom) {
            const Ox = {
              mirror: this.mirror,
              applyCanvas: (xx, Hx, Ox) => {
                vJ({
                  event: xx,
                  mutation: Hx,
                  target: Ox,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (xx, Hx) => {
                xx.source === Gc.StyleSheetRule ? this.applyStyleSheetRule(xx, Hx) : xx.source === Gc.StyleDeclaration && this.applyStyleDeclaration(xx, Hx)
              },
              afterAppend: (xx, Hx) => {
                for (const Ox of this.config.plugins || []) Ox.onBuild && Ox.onBuild(xx, {
                  id: Hx,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              Ah(this.iframe.contentDocument, this.virtualDom, Ox, this.virtualDom.mirror)
            } catch (xx) {
              this.warn(xx)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const xx in this.legacy_missingNodeRetryMap) try {
                const Hx = this.legacy_missingNodeRetryMap[xx],
                  rx = Th(Hx.node, this.mirror, this.virtualDom.mirror);
                Ah(rx, Hx.node, Ox, this.virtualDom.mirror), Hx.node = rx
              } catch (Hx) {
                this.warn(Hx)
              }
            this.constructedStyleMutations.forEach((xx => {
              this.applyStyleSheetMutation(xx)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((xx => {
              this.applyAdoptedStyleSheet(xx)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [xx, Hx] = this.lastMouseDownEvent;
            xx.dispatchEvent(Hx)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(sc.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Kx = new bJ([], {
          speed: this.config.speed
        });
        this.service = BJ({
          events: xx.map((xx => Hx && Hx.unpackFn ? Hx.unpackFn(xx) : xx)).sort(((xx, Hx) => xx.timestamp - Hx.timestamp)),
          timer: Kx,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((xx => {
          this.emitter.emit(sc.StateChange, {
            player: xx
          })
        })), this.speedService = wJ(LJ({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Kx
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
            setSpeed: (xx, Hx) => {
              "payload" in Hx && xx.timer.setSpeed(Hx.payload.speed)
            },
            recordSpeed: eJ({
              normalSpeed: xx => xx.timer.speed
            }),
            restoreSpeed: xx => {
              xx.timer.setSpeed(xx.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((xx => {
          this.emitter.emit(sc.StateChange, {
            speed: xx
          })
        })), this.mediaManager = new xt({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const cx = this.service.state.context.events.find((xx => xx.type === dc.Meta)),
          Jx = this.service.state.context.events.find((xx => xx.type === dc.FullSnapshot));
        if (cx) {
          const {
            width: xx,
            height: Hx
          } = cx.data;
          setTimeout((() => {
            this.emitter.emit(sc.Resize, {
              width: xx,
              height: Hx
            })
          }), 0)
        }
        Jx && setTimeout((() => {
          var xx;
          this.firstFullSnapshot || (this.firstFullSnapshot = Jx, this.rebuildFullSnapshot(Jx), null == (xx = this.iframe.contentWindow) || xx.scrollTo(Jx.data.initialOffset))
        }), 1), this.service.state.context.events.find(ct) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(xx, Hx) {
        return this.emitter.on(xx, Hx), this
      }
      off(xx, Hx) {
        return this.emitter.off(xx, Hx), this
      }
      setConfig(xx) {
        Object.keys(xx).forEach((Hx => {
          xx[Hx], this.config[Hx] = xx[Hx]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof xx.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: xx.speed
          }
        }), "undefined" !== typeof xx.mouseTail && (!1 === xx.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const xx = this.service.state.context.events[0],
          Hx = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: xx.timestamp,
          endTime: Hx.timestamp,
          totalTime: Hx.timestamp - xx.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: xx,
          events: Hx
        } = this.service.state.context;
        return xx - Hx[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Hx, Ox;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: xx
          }
        }), null == (Ox = null == (Hx = this.iframe.contentDocument) ? void 0 : Hx.getElementsByTagName("html")[0]) || Ox.classList.remove("rrweb-paused"), this.emitter.emit(sc.Start)
      }
      pause(xx) {
        var Hx, Ox;
        void 0 === xx && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof xx && (this.play(xx), this.service.send({
          type: "PAUSE"
        })), null == (Ox = null == (Hx = this.iframe.contentDocument) ? void 0 : Hx.getElementsByTagName("html")[0]) || Ox.classList.add("rrweb-paused"), this.emitter.emit(sc.Pause)
      }
      resume() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(xx), this.emitter.emit(sc.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(sc.Destroy)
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
        const Hx = this.config.unpackFn ? this.config.unpackFn(xx) : xx;
        ct(Hx) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Hx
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
        this.cache = kO()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(xx) {
          var Hx;
          if (!xx.root.isConnected) throw new Error(yO);
          const Ox = xx.root.ownerDocument.createElement("iframe");
          for (const [Kx, hx] of Object.entries(xx.iframeAttributes || {})) "sandbox" !== Kx && Ox.setAttribute(Kx, hx);
          Ox.setAttribute("sandbox", "allow-same-origin"), xx.root.appendChild(Ox);
          const rx = Ox.contentDocument;
          if (!rx || !Ox.contentWindow) throw null == (Hx = Ox.parentNode) || Hx.removeChild(Ox), new Error(yO);
          return vO.add(rx), Ox
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (GJ(this.iframe.contentWindow, this.iframe.contentDocument), ic(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Ox = [],
          rx = new Set,
          Kx = (Hx, Kx) => {
            if ("DIALOG" === Hx.nodeName && rx.add(Hx), this.collectIframeAndAttachDocument(Ox, Hx), this.mediaManager.isSupportedMediaElement(Hx)) {
              const {
                events: Ox
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Hx, xx.timestamp - Ox[0].timestamp, this.mirror)
            }
            for (const xx of this.config.plugins || []) xx.onBuild && xx.onBuild(Hx, {
              id: Kx,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), Kr(xx.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Kx,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Kx(this.iframe.contentDocument, xx.data.node.id);
        for (const {
            mutationInQueue: Jx,
            builtNode: tx
          }
          of Ox) this.attachDocumentToIframe(Jx, tx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Jx));
        const {
          documentElement: hx,
          head: cx
        } = this.iframe.contentDocument;
        this.insertStyleRules(hx, cx), rx.forEach((xx => Ht(xx))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(sc.FullsnapshotRebuilded, xx), Hx || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(xx, Hx) {
        var Ox;
        const rx = (Kx = this.config.blockClass, [`.${Kx} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Kx;
        if (this.config.pauseAnimation && rx.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), rx.length)
          if (this.usingVirtualDom) {
            const Ox = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Ox, eh(Ox, this.virtualDom.unserializedId)), xx.insertBefore(Ox, Hx), Ox.rules.push({
              source: Gc.StyleSheetRule,
              adds: rx.map(((xx, Hx) => ({
                rule: xx,
                index: Hx
              })))
            })
          } else {
            const Kx = document.createElement("style");
            xx.insertBefore(Kx, Hx);
            for (let xx = 0; xx < rx.length; xx++) null == (Ox = Kx.sheet) || Ox.insertRule(rx[xx], xx)
          }
      }
      attachDocumentToIframe(xx, Hx) {
        const Ox = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          rx = [],
          Kx = new Set,
          hx = (xx, hx) => {
            "DIALOG" === xx.nodeName && Kx.add(xx), this.collectIframeAndAttachDocument(rx, xx);
            const cx = Ox.getMeta(xx);
            if ((null == cx ? void 0 : cx.type) === nc.Element && "HTML" === (null == cx ? void 0 : cx.tagName.toUpperCase())) {
              const {
                documentElement: xx,
                head: Ox
              } = Hx.contentDocument;
              this.insertStyleRules(xx, Ox)
            }
            if (!this.usingVirtualDom)
              for (const Hx of this.config.plugins || []) Hx.onBuild && Hx.onBuild(xx, {
                id: hx,
                replayer: this
              })
          };
        rr(xx.node, {
          doc: Hx.contentDocument,
          mirror: Ox,
          hackCss: !0,
          skipChild: !1,
          afterAppend: hx,
          cache: this.cache
        }), hx(Hx.contentDocument, xx.node.id);
        for (const {
            mutationInQueue: cx,
            builtNode: Jx
          }
          of rx) this.attachDocumentToIframe(cx, Jx), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== cx));
        Kx.forEach((xx => Ht(xx)))
      }
      collectIframeAndAttachDocument(xx, Hx) {
        if (jc(Hx, this.mirror)) {
          const Ox = this.newDocumentQueue.find((xx => xx.parentId === this.mirror.getId(Hx)));
          Ox && xx.push({
            mutationInQueue: Ox,
            builtNode: Hx
          })
        }
      }
      waitForStylesheetLoad() {
        var xx;
        const Hx = null == (xx = this.iframe.contentDocument) ? void 0 : xx.head;
        if (Hx) {
          const xx = new Set;
          let Ox, rx = this.service.state;
          const Kx = () => {
            rx = this.service.state
          };
          this.emitter.on(sc.Start, Kx), this.emitter.on(sc.Pause, Kx);
          const hx = () => {
            this.emitter.off(sc.Start, Kx), this.emitter.off(sc.Pause, Kx)
          };
          Hx.querySelectorAll('link[rel="stylesheet"]').forEach((Hx => {
            Hx.sheet || (xx.add(Hx), Hx.addEventListener("load", (() => {
              xx.delete(Hx), 0 === xx.size && -1 !== Ox && (rx.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(sc.LoadStylesheetEnd), Ox && clearTimeout(Ox), hx())
            })))
          })), xx.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(sc.LoadStylesheetStart), Ox = setTimeout((() => {
            rx.matches("playing") && this.play(this.getCurrentTime()), Ox = -1, hx()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const xx = [];
        for (const Hx of this.service.state.context.events)
          if (Hx.type === dc.IncrementalSnapshot && Hx.data.source === Gc.CanvasMutation) {
            xx.push(this.deserializeAndPreloadCanvasEvents(Hx.data, Hx));
            ("commands" in Hx.data ? Hx.data.commands : [Hx.data]).forEach((xx => {
              this.preloadImages(xx, Hx)
            }))
          } return Promise.all(xx)
      }
      preloadImages(xx, Hx) {
        if ("drawImage" === xx.property && "string" === typeof xx.args[0] && !this.imageMap.has(Hx)) {
          const xx = document.createElement("canvas"),
            Hx = xx.getContext("2d"),
            Ox = null == Hx ? void 0 : Hx.createImageData(xx.width, xx.height);
          null == Hx || Hx.putImageData(Ox, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(xx, Hx) {
        if (!this.canvasEventMap.has(Hx)) {
          const Ox = {
            isUnchanged: !0
          };
          if ("commands" in xx) {
            const rx = await Promise.all(xx.commands.map((async xx => {
              const Hx = await Promise.all(xx.args.map(CJ(this.imageMap, null, Ox)));
              return {
                ...xx,
                args: Hx
              }
            })));
            !1 === Ox.isUnchanged && this.canvasEventMap.set(Hx, {
              ...xx,
              commands: rx
            })
          } else {
            const rx = await Promise.all(xx.args.map(CJ(this.imageMap, null, Ox)));
            !1 === Ox.isUnchanged && this.canvasEventMap.set(Hx, {
              ...xx,
              args: rx
            })
          }
        }
      }
      applyIncremental(xx, Hx) {
        var Ox, rx, Kx;
        const {
          data: hx
        } = xx;
        switch (hx.source) {
          case Gc.Mutation:
            try {
              this.applyMutation(hx, Hx)
            } catch (cx) {
              this.warn(`Exception in mutation ${cx.message||cx}`, hx)
            }
            break;
          case Gc.Drag:
          case Gc.TouchMove:
          case Gc.MouseMove:
            if (Hx) {
              const xx = hx.positions[hx.positions.length - 1];
              this.mousePos = {
                x: xx.x,
                y: xx.y,
                id: xx.id,
                debugData: hx
              }
            } else hx.positions.forEach((Ox => {
              const rx = {
                doAction: () => {
                  this.moveAndHover(Ox.x, Ox.y, Ox.id, Hx, hx)
                },
                delay: Ox.timeOffset + xx.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(rx)
            })), this.timer.addAction({
              doAction() {},
              delay: xx.delay - (null == (Ox = hx.positions[0]) ? void 0 : Ox.timeOffset)
            });
            break;
          case Gc.MouseInteraction: {
            if (-1 === hx.id) break;
            const xx = new Event(Gx(bc[hx.type])),
              Ox = this.mirror.qKx(hx.id);
            if (!Ox) return this.debugNodeNotFound(hx, hx.id);
            this.emitter.emit(sc.MouseInteraction, {
              type: hx.type,
              target: Ox
            });
            const {
              triggerFocus: rx
            } = this.config;
            switch (hx.type) {
              case bc.Blur:
                "blur" in Ox && Ox.blur();
                break;
              case bc.Focus:
                rx && Ox.focus && Ox.focus({
                  preventScroll: !0
                });
                break;
              case bc.Click:
              case bc.TouchStart:
              case bc.TouchEnd:
              case bc.MouseDown:
              case bc.MouseUp:
                Hx ? (hx.type === bc.TouchStart ? this.touchActive = !0 : hx.type === bc.TouchEnd && (this.touchActive = !1), hx.type === bc.MouseDown ? this.lastMouseDownEvent = [Ox, xx] : hx.type === bc.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: hx.x || 0,
                  y: hx.y || 0,
                  id: hx.id,
                  debugData: hx
                }) : (hx.type === bc.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(hx.x || 0, hx.y || 0, hx.id, Hx, hx), hx.type === bc.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : hx.type === bc.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : hx.type === bc.TouchEnd ? this.mouse.classList.remove("touch-active") : Ox.dispatchEvent(xx));
                break;
              case bc.TouchCancel:
                Hx ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Ox.dispatchEvent(xx)
            }
            break
          }
          case Gc.Scroll:
            if (-1 === hx.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.qKx(hx.id);
              if (!xx) return this.debugNodeNotFound(hx, hx.id);
              xx.scrollData = hx;
              break
            }
            this.applyScroll(hx, Hx);
            break;
          case Gc.ViewportResize:
            this.emitter.emit(sc.Resize, {
              width: hx.width,
              height: hx.height
            });
            break;
          case Gc.Input:
            if (-1 === hx.id) break;
            if (this.usingVirtualDom) {
              const xx = this.virtualDom.mirror.qKx(hx.id);
              if (!xx) return this.debugNodeNotFound(hx, hx.id);
              xx.inputData = hx;
              break
            }
            this.applyInput(hx);
            break;
          case Gc.MediaInteraction: {
            const Hx = this.usingVirtualDom ? this.virtualDom.mirror.qKx(hx.id) : this.mirror.qKx(hx.id);
            if (!Hx) return this.debugNodeNotFound(hx, hx.id);
            const Ox = Hx,
              {
                events: rx
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Ox,
              timeOffset: xx.timestamp - rx[0].timestamp,
              mutation: hx
            });
            break
          }
          case Gc.StyleSheetRule:
          case Gc.StyleDeclaration:
            this.usingVirtualDom ? hx.styleId ? this.constructedStyleMutations.push(hx) : hx.id && (null == (rx = this.virtualDom.mirror.qKx(hx.id)) || rx.rules.push(hx)) : this.applyStyleSheetMutation(hx);
            break;
          case Gc.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Hx = this.virtualDom.mirror.qKx(hx.id);
              if (!Hx) return this.debugNodeNotFound(hx, hx.id);
              Hx.canvasMutations.push({
                event: xx,
                mutation: hx
              })
            } else {
              const Hx = this.mirror.qKx(hx.id);
              if (!Hx) return this.debugNodeNotFound(hx, hx.id);
              vJ({
                event: xx,
                mutation: hx,
                target: Hx,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case Gc.Font:
            try {
              const xx = new FontFace(hx.family, hx.buffer ? new Uint8Array(JSON.parse(hx.fontSource)) : hx.fontSource, hx.descriptors);
              null == (Kx = this.iframe.contentDocument) || Kx.fonts.add(xx)
            } catch (cx) {
              this.warn(cx)
            }
            break;
          case Gc.Selection:
            if (Hx) {
              this.lastSelectionData = hx;
              break
            }
            this.applySelection(hx);
            break;
          case Gc.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(hx) : this.applyAdoptedStyleSheet(hx)
        }
      }
      applyMutation(xx, Hx) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Hx && (this.usingVirtualDom = !0, nh(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const tx in this.legacy_missingNodeRetryMap) try {
            const xx = this.legacy_missingNodeRetryMap[tx],
              Hx = sh(xx.node, this.virtualDom, this.mirror);
            Hx && (xx.node = Hx)
          } catch (Jx) {
            this.warn(Jx)
          }
        const Ox = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        xx.removes = xx.removes.filter((Hx => !!Ox.qKx(Hx.id) || (this.warnNodeNotFound(xx, Hx.id), !1))), xx.removes.forEach((Hx => {
          var rx;
          const Kx = Ox.qKx(Hx.id);
          if (!Kx) return;
          let hx = Ox.qKx(Hx.parentId);
          if (!hx) return this.warnNodeNotFound(xx, Hx.parentId);
          if (Hx.isShadow && fc(hx) && (hx = hx.shadowRoot), Ox.removeNodeFromMap(Kx), hx) try {
            hx.removeChild(Kx), this.usingVirtualDom && "#text" === Kx.nodeName && "STYLE" === hx.nodeName && (null == (rx = hx.rules) ? void 0 : rx.length) > 0 && (hx.rules = [])
          } catch (Jx) {
            if (!(Jx instanceof DOMException)) throw Jx;
            this.warn("parent could not remove child in mutation", hx, Kx, xx)
          }
        }));
        const rx = {
            ...this.legacy_missingNodeRetryMap
          },
          Kx = [],
          hx = xx => {
            var Hx, hx;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let cx = Ox.qKx(xx.parentId);
            if (!cx) return xx.node.type === nc.Document ? this.newDocumentQueue.push(xx) : Kx.push(xx);
            xx.node.isShadow && (fc(cx) || cx.attachShadow({
              mode: "open"
            }), cx = cx.shadowRoot);
            let Jx = null,
              tx = null;
            if (xx.previousId && (Jx = Ox.qKx(xx.previousId)), xx.nextId && (tx = Ox.qKx(xx.nextId)), (xx => {
                let Hx = null;
                return xx.nextId && (Hx = Ox.qKx(xx.nextId)), null !== xx.nextId && void 0 !== xx.nextId && -1 !== xx.nextId && !Hx
              })(xx)) return Kx.push(xx);
            if (xx.node.rootId && !Ox.qKx(xx.node.rootId)) return;
            const Sx = xx.node.rootId ? Ox.qKx(xx.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (jc(cx, Ox)) return void this.attachDocumentToIframe(xx, cx);
            const Dx = (xx, Hx) => {
                if (!this.usingVirtualDom) {
                  Ht(xx);
                  for (const Ox of this.config.plugins || []) Ox.onBuild && Ox.onBuild(xx, {
                    id: Hx,
                    replayer: this
                  })
                }
              },
              ox = rr(xx.node, {
                doc: Sx,
                mirror: Ox,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Dx
              });
            if (-1 === xx.previousId || -1 === xx.nextId) return void(rx[xx.node.id] = {
              node: ox,
              mutation: xx
            });
            const ix = Ox.getMeta(cx);
            if (ix && ix.type === nc.Element && xx.node.type === nc.Text) {
              const xx = Array.isArray(cx.childNodes) ? cx.childNodes : Array.from(cx.childNodes);
              if ("textarea" === ix.tagName)
                for (const Hx of xx) Hx.nodeType === cx.TEXT_NODE && cx.removeChild(Hx);
              else if ("style" === ix.tagName && 1 === xx.length)
                for (const Hx of xx) Hx.nodeType !== cx.TEXT_NODE || Ox.hasNode(Hx) || (ox.textContent = Hx.textContent, cx.removeChild(Hx))
            } else if ((null == ix ? void 0 : ix.type) === nc.Document) {
              const Ox = cx;
              xx.node.type === nc.DocumentType && (null == (Hx = Ox.childNodes[0]) ? void 0 : Hx.nodeType) === Node.DOCUMENT_TYPE_NODE && Ox.removeChild(Ox.childNodes[0]), "HTML" === ox.nodeName && Ox.documentElement && Ox.removeChild(Ox.documentElement)
            }
            if (Jx && Jx.nextSibling && Jx.nextSibling.parentNode ? cx.insertBefore(ox, Jx.nextSibling) : tx && tx.parentNode ? cx.contains(tx) ? cx.insertBefore(ox, tx) : cx.insertBefore(ox, null) : cx.appendChild(ox), Dx(ox, xx.node.id), this.usingVirtualDom && "#text" === ox.nodeName && "STYLE" === cx.nodeName && (null == (hx = cx.rules) ? void 0 : hx.length) > 0 && (cx.rules = []), jc(ox, this.mirror)) {
              const xx = this.mirror.getId(ox),
                Hx = this.newDocumentQueue.find((Hx => Hx.parentId === xx));
              Hx && (this.attachDocumentToIframe(Hx, ox), this.newDocumentQueue = this.newDocumentQueue.filter((xx => xx !== Hx)))
            }(xx.previousId || xx.nextId) && this.legacy_resolveMissingNode(rx, cx, ox, xx)
          };
        xx.adds.forEach((xx => {
          hx(xx)
        }));
        const cx = Date.now();
        for (; Kx.length;) {
          const xx = Xc(Kx);
          if (Kx.length = 0, Date.now() - cx > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", xx);
            break
          }
          for (const Hx of xx) {
            Ox.qKx(Hx.value.parentId) ? Ic(Hx, (xx => {
              hx(xx)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Hx)
          }
        }
        Object.keys(rx).length && Object.assign(this.legacy_missingNodeRetryMap, rx), Pc(xx.texts).forEach((Hx => {
          var rx;
          const Kx = Ox.qKx(Hx.id);
          if (!Kx) {
            if (xx.removes.find((xx => xx.id === Hx.id))) return;
            return this.warnNodeNotFound(xx, Hx.id)
          }
          const hx = Kx.parentElement;
          if (Hx.value && hx && "STYLE" === hx.tagName ? Kx.textContent = CO(Hx.value, this.cache) : Kx.textContent = Hx.value, this.usingVirtualDom) {
            const xx = Kx.parentNode;
            (null == (rx = null == xx ? void 0 : xx.rules) ? void 0 : rx.length) > 0 && (xx.rules = [])
          }
        })), xx.attributes.forEach((Hx => {
          var rx;
          const Kx = Ox.qKx(Hx.id);
          if (!Kx) {
            if (xx.removes.find((xx => xx.id === Hx.id))) return;
            return this.warnNodeNotFound(xx, Hx.id)
          }
          for (const xx in Hx.attributes)
            if ("string" === typeof xx) {
              const cx = Hx.attributes[xx];
              if (null === cx) Kx.removeAttribute(xx), "open" === xx && Ot(Kx, Hx);
              else if ("string" === typeof cx) try {
                if ("_cssText" === xx && ("LINK" === Kx.nodeName || "STYLE" === Kx.nodeName)) try {
                  const xx = Ox.getMeta(Kx),
                    rx = rr({
                      ...xx,
                      attributes: {
                        ...xx.attributes,
                        ...Hx.attributes
                      }
                    }, {
                      doc: Kx.ownerDocument,
                      mirror: Ox,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(xx.attributes, Hx.attributes);
                  const hx = Kx.nextSibling,
                    cx = Kx.parentNode;
                  if (rx && cx) {
                    cx.removeChild(Kx), cx.insertBefore(rx, hx), Ox.replace(Hx.id, rx);
                    break
                  }
                } catch (hx) {}
                if ("value" === xx && "TEXTAREA" === Kx.nodeName) {
                  const xx = Kx;
                  xx.childNodes.forEach((Hx => xx.removeChild(Hx)));
                  const Hx = null == (rx = Kx.ownerDocument) ? void 0 : rx.createTextNode(cx);
                  Hx && xx.appendChild(Hx)
                } else Kx.setAttribute(xx, cx);
                "rr_open_mode" === xx && "DIALOG" === Kx.nodeName && Ht(Kx, Hx)
              } catch (Jx) {
                this.warn("An error occurred may due to the checkout feature.", Jx)
              } else if ("style" === xx) {
                const xx = cx,
                  Hx = Kx;
                for (const Ox in xx)
                  if (!1 === xx[Ox]) Hx.style.removeProperty(Ox);
                  else if (xx[Ox] instanceof Array) {
                  const rx = xx[Ox];
                  Hx.style.setProperty(Ox, rx[0], rx[1])
                } else {
                  const rx = xx[Ox];
                  Hx.style.setProperty(Ox, rx)
                }
              }
            }
        }))
      }
      applyScroll(xx, Hx) {
        var Ox, rx;
        const Kx = this.mirror.qKx(xx.id);
        if (!Kx) return this.debugNodeNotFound(xx, xx.id);
        const hx = this.mirror.getMeta(Kx);
        if (Kx === this.iframe.contentDocument) null == (Ox = this.iframe.contentWindow) || Ox.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: Hx ? "auto" : "smooth"
        });
        else if ((null == hx ? void 0 : hx.type) === nc.Document) null == (rx = Kx.defaultView) || rx.scrollTo({
          top: xx.y,
          left: xx.x,
          behavior: Hx ? "auto" : "smooth"
        });
        else try {
          Kx.scrollTo({
            top: xx.y,
            left: xx.x,
            behavior: Hx ? "auto" : "smooth"
          })
        } catch (cx) {}
      }
      applyInput(xx) {
        const Hx = this.mirror.qKx(xx.id);
        if (!Hx) return this.debugNodeNotFound(xx, xx.id);
        try {
          Hx.checked = xx.isChecked, Hx.value = xx.text
        } catch (Ox) {}
      }
      applySelection(xx) {
        try {
          const Hx = new Set,
            Ox = xx.bN.map((xx => {
              let {
                start: Ox,
                startOffset: rx,
                end: Kx,
                endOffset: hx
              } = xx;
              const cx = this.mirror.qKx(Ox),
                Jx = this.mirror.qKx(Kx);
              if (!cx || !Jx) return;
              const tx = new Range;
              tx.setStart(cx, rx), tx.setEnd(Jx, hx);
              const Sx = cx.ownerDocument,
                Dx = null == Sx ? void 0 : Sx.getSelection();
              return Dx && Hx.add(Dx), {
                range: tx,
                selection: Dx
              }
            }));
          Hx.forEach((xx => xx.removeAllRanges())), Ox.forEach((xx => {
            var Hx;
            return xx && (null == (Hx = xx.selection) ? void 0 : Hx.addRange(xx.range))
          }))
        } catch (Hx) {}
      }
      applyStyleSheetMutation(xx) {
        var Hx;
        let Ox = null;
        xx.styleId ? Ox = this.styleMirror.getStyle(xx.styleId) : xx.id && (Ox = (null == (Hx = this.mirror.qKx(xx.id)) ? void 0 : Hx.sheet) || null), Ox && (xx.source === Gc.StyleSheetRule ? this.applyStyleSheetRule(xx, Ox) : xx.source === Gc.StyleDeclaration && this.applyStyleDeclaration(xx, Ox))
      }
      applyStyleSheetRule(xx, Hx) {
        var Ox, rx, Kx, hx;
        if (null == (Ox = xx.adds) || Ox.forEach((xx => {
            let {
              rule: Ox,
              index: rx
            } = xx;
            try {
              if (Array.isArray(rx)) {
                const {
                  positions: xx,
                  index: Kx
                } = ac(rx), hx = Tc(Hx.cssRules, xx);
                null == hx || hx.insertRule(Ox, Kx)
              } else {
                const xx = void 0 === rx ? void 0 : Math.min(rx, Hx.cssRules.length);
                null == Hx || Hx.insertRule(Ox, xx)
              }
            } catch (Kx) {}
          })), null == (rx = xx.removes) || rx.forEach((xx => {
            let {
              index: Ox
            } = xx;
            try {
              if (Array.isArray(Ox)) {
                const {
                  positions: xx,
                  index: rx
                } = ac(Ox), Kx = Tc(Hx.cssRules, xx);
                null == Kx || Kx.deleteRule(rx || 0)
              } else null == Hx || Hx.deleteRule(Ox)
            } catch (rx) {}
          })), "string" === typeof xx.replace) try {
          null == (Kx = Hx.replace) || Kx.call(Hx, xx.replace)
        } catch (cx) {}
        if ("string" === typeof xx.replaceSync) try {
          null == (hx = Hx.replaceSync) || hx.call(Hx, xx.replaceSync)
        } catch (cx) {}
      }
      applyStyleDeclaration(xx, Hx) {
        if (xx.set) {
          const Ox = Tc(Hx.rules, xx.index);
          (null == Ox ? void 0 : Ox.style) && Ox.style.setProperty(xx.set.property, xx.set.value, xx.set.priority)
        }
        if (xx.remove) {
          const Ox = Tc(Hx.rules, xx.index);
          (null == Ox ? void 0 : Ox.style) && Ox.style.removeProperty(xx.remove.property)
        }
      }
      applyAdoptedStyleSheet(xx) {
        var Hx;
        const Ox = this.mirror.qKx(xx.id);
        if (!Ox) return;
        null == (Hx = xx.styles) || Hx.forEach((xx => {
          var Hx;
          let rx = null,
            Kx = null;
          if (fc(Ox) ? Kx = (null == (Hx = Ox.ownerDocument) ? void 0 : Hx.defaultView) || null : "#document" === Ox.nodeName && (Kx = Ox.defaultView), Kx) try {
            rx = new Kx.CSSStyleSheet, this.styleMirror.add(rx, xx.styleId), this.applyStyleSheetRule({
              source: Gc.StyleSheetRule,
              adds: xx.rules
            }, rx)
          } catch (hx) {}
        }));
        let rx = 0;
        const Kx = (xx, Hx) => {
          const Ox = Hx.map((xx => this.styleMirror.getStyle(xx))).filter((xx => null !== xx));
          fc(xx) ? xx.shadowRoot.adoptedStyleSheets = Ox : "#document" === xx.nodeName && (xx.adoptedStyleSheets = Ox), Ox.length !== Hx.length && rx < 10 && (setTimeout((() => Kx(xx, Hx)), 0 + 100 * rx), rx++)
        };
        Kx(Ox, xx.styleIds)
      }
      legacy_resolveMissingNode(xx, Hx, Ox, rx) {
        const {
          previousId: Kx,
          nextId: hx
        } = rx, cx = Kx && xx[Kx], Jx = hx && xx[hx];
        if (cx) {
          const {
            node: rx,
            mutation: Kx
          } = cx;
          Hx.insertBefore(rx, Ox), delete xx[Kx.node.id], delete this.legacy_missingNodeRetryMap[Kx.node.id], (Kx.previousId || Kx.nextId) && this.legacy_resolveMissingNode(xx, Hx, rx, Kx)
        }
        if (Jx) {
          const {
            node: rx,
            mutation: Kx
          } = Jx;
          Hx.insertBefore(rx, Ox.nextSibling), delete xx[Kx.node.id], delete this.legacy_missingNodeRetryMap[Kx.node.id], (Kx.previousId || Kx.nextId) && this.legacy_resolveMissingNode(xx, Hx, rx, Kx)
        }
      }
      moveAndHover(xx, Hx, Ox, rx, Kx) {
        const hx = this.mirror.qKx(Ox);
        if (!hx) return this.debugNodeNotFound(Kx, Ox);
        const cx = Ac(hx, this.iframe),
          Jx = xx * cx.absoluteScale + cx.x,
          tx = Hx * cx.absoluteScale + cx.y;
        this.mouse.style.left = `${Jx}px`, this.mouse.style.top = `${tx}px`, rx || this.drawMouseTail({
          x: Jx,
          y: tx
        }), this.hoverElements(hx)
      }
      drawMouseTail(xx) {
        if (!this.mouseTail) return;
        const {
          lineCap: Hx,
          lineWidth: Ox,
          strokeStyle: rx,
          duration: Kx
        } = !0 === this.config.mouseTail ? ht : Object.assign({}, ht, this.config.mouseTail), hx = () => {
          if (!this.mouseTail) return;
          const xx = this.mouseTail.getContext("2d");
          xx && this.tailPositions.length && (xx.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), xx.beginPath(), xx.lineWidth = Ox, xx.lineCap = Hx, xx.strokeStyle = rx, xx.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Hx => xx.lineTo(Hx.x, Hx.y))), xx.stroke())
        };
        this.tailPositions.push(xx), hx(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Hx => Hx !== xx)), hx()
        }), Kx / this.speedService.state.context.timer.speed)
      }
      hoverElements(xx) {
        var Hx;
        null == (Hx = this.lastHoveredRootNode || this.iframe.contentDocument) || Hx.querySelectorAll(".\\:hover").forEach((xx => {
          xx.classList.remove(":hover")
        })), this.lastHoveredRootNode = xx.getRootNode();
        let Ox = xx;
        for (; Ox;) Ox.classList && Ox.classList.add(":hover"), Ox = Ox.parentElement
      }
      isUserInteraction(xx) {
        return xx.type === dc.IncrementalSnapshot && (xx.data.source > Gc.Mutation && xx.data.source <= Gc.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(sc.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(xx, Hx) {
        this.warn(`Node with id '${Hx}' not found. `, xx)
      }
      warnCanvasMutationFailed(xx, Hx) {
        this.warn("Has error on canvas update", Hx, "canvas mutation:", xx)
      }
      debugNodeNotFound(xx, Hx) {
        this.debug(`Node with id '${Hx}' not found. `, xx)
      }
      warn() {
        if (this.config.showWarning) {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.config.logger.warn(Kt, ...Hx)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.config.logger.log(Kt, ...Hx)
        }
      }
    }
    const {
      addCustomEvent: tt
    } = dJ, {
      freezePage: St
    } = dJ, {
      takeFullSnapshot: Dt
    } = dJ
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);