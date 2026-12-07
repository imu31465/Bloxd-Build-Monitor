/*! For license information please see c6caxy.334.8f22b39b.chunk.js.LICENSE.txt */
export const id = 334;
export const ids = [334];
export const modules = {
  44687: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => eS,
      f: () => KS,
      i: () => pS,
      m: () => rf
    });
    var Yb, Vb = Object.defineProperty,
      Hb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Vb(bb, Lb, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qb
      }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
      Sb = Object.defineProperty,
      rb = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? Sb(bb, Lb, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qb
      }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
      fb = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(fb || {});
    const mb = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      Ab = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      Fb = {},
      wb = {};

    function Xb(bb) {
      if (Fb[bb]) return Fb[bb];
      const Lb = globalThis[bb],
        Qb = Lb.prototype,
        Yb = bb in mb ? mb[bb] : void 0,
        Vb = Boolean(Yb && Yb.every((bb => {
          var Lb, Yb;
          return Boolean(null == (Yb = null == (Lb = Object.getOwnPropertyDescriptor(Qb, bb)) ? void 0 : Lb.get) ? void 0 : Yb.toString().includes("[native code]"))
        }))),
        Hb = bb in Ab ? Ab[bb] : void 0,
        Sb = Boolean(Hb && Hb.every((bb => {
          var Lb;
          return "function" === typeof Qb[bb] && (null == (Lb = Qb[bb]) ? void 0 : Lb.toString().includes("[native code]"))
        })));
      if (Vb && Sb && !globalThis.Zone) return Fb[bb] = Lb.prototype, Lb.prototype;
      try {
        const Yb = document.createElement("iframe");
        Yb.style.display = "none", document.body.appendChild(Yb);
        const Vb = Yb.contentWindow;
        if (!Vb) return Lb.prototype;
        const Hb = Vb[bb].prototype;
        if (!Hb) return Yb.remove(), Qb;
        const Sb = navigator.userAgent;
        return Sb.includes("Safari") && !Sb.includes("Chrome") ? (Yb.classList.add("rr-block"), Yb.setAttribute("__rrwebUntaintedMutationObserver", ""), wb[bb] = () => Yb.remove()) : Yb.remove(), Fb[bb] = Hb
      } catch {
        return Qb
      }
    }
    const Gb = {};

    function Tb(bb, Lb, Qb) {
      var Yb, Vb;
      const Hb = null == (Yb = Gb[bb]) ? void 0 : Yb[Qb];
      if (Hb) return Hb.call(Lb);
      const Sb = Xb(bb),
        rb = null == (Vb = Object.getOwnPropertyDescriptor(Sb, Qb)) ? void 0 : Vb.get;
      return rb ? ((Gb[bb] || (Gb[bb] = {}))[Qb] = rb, rb.call(Lb)) : Lb[Qb]
    }
    const kb = {};

    function ib(bb, Lb, Qb) {
      const Yb = `${bb}.${String(Qb)}`;
      if (kb[Yb]) return kb[Yb].bind(Lb);
      const Vb = Xb(bb)[Qb];
      return "function" !== typeof Vb ? Lb[Qb] : (kb[Yb] = Vb, Vb.bind(Lb))
    }
    let ab = Date.now;
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ab = () => (new Date).getTime());
    const lb = {
      ownerDocument: function(bb) {
        return Tb("Node", bb, "ownerDocument")
      },
      childNodes: function(bb) {
        return Tb("Node", bb, "childNodes")
      },
      parentNode: function(bb) {
        return Tb("Node", bb, "parentNode")
      },
      parentElement: function(bb) {
        return Tb("Node", bb, "parentElement")
      },
      textContent: function(bb) {
        return Tb("Node", bb, "textContent")
      },
      firstChild: function(bb) {
        return Tb("Node", bb, "firstChild")
      },
      lastChild: function(bb) {
        return Tb("Node", bb, "lastChild")
      },
      nextSibling: function(bb) {
        return Tb("Node", bb, "nextSibling")
      },
      previousSibling: function(bb) {
        return Tb("Node", bb, "previousSibling")
      },
      contains: function(bb, Lb) {
        return ib("Node", bb, "contains")(Lb)
      },
      getRootNode: function(bb) {
        return ib("Node", bb, "getRootNode")()
      },
      host: function(bb) {
        return bb && "host" in bb ? Tb("ShadowRoot", bb, "host") : null
      },
      styleSheets: function(bb) {
        return bb.styleSheets
      },
      shadowRoot: function(bb) {
        return bb && "shadowRoot" in bb ? Tb("Element", bb, "shadowRoot") : null
      },
      querySelector: function(bb, Lb) {
        return Tb("Element", bb, "querySelector")(Lb)
      },
      querySelectorAll: function(bb, Lb) {
        return Tb("Element", bb, "querySelectorAll")(Lb)
      },
      nowTimestamp: ab,
      mutationObserverCtor: function() {
        return [Xb("MutationObserver").constructor, wb.MutationObserver ?? (() => {})]
      },
      patch: function(bb, Lb, Qb) {
        try {
          if (!(Lb in bb)) return () => {};
          const Yb = bb[Lb],
            Vb = Qb(Yb);
          return "function" === typeof Vb && (Vb.prototype = Vb.prototype || {}, Object.defineProperties(Vb, {
            __rrweb_original__: {
              enumerable: !1,
              value: Yb
            }
          })), bb[Lb] = Vb, () => {
            bb[Lb] = Yb
          }
        } catch {
          return () => {}
        }
      }
    };

    function Nb(bb) {
      return bb.nodeType === bb.ELEMENT_NODE
    }

    function sb(bb) {
      const Lb = bb && "host" in bb && "mode" in bb && lb.host(bb) || null;
      return Boolean(Lb && "shadowRoot" in Lb && lb.shadowRoot(Lb) === bb)
    }

    function xb(bb) {
      return "[object ShadowRoot]" === Object.prototype.toString.call(bb)
    }

    function zb(bb) {
      try {
        const Qb = bb.rules || bb.cssRules;
        if (!Qb) return null;
        let Yb = bb.href;
        !Yb && bb.ownerNode && (Yb = bb.ownerNode.baseURI);
        const Vb = Array.from(Qb, (bb => Pb(bb, Yb))).join("");
        return (Lb = Vb).includes(" background-clip: text;") && !Lb.includes(" -webkit-background-clip: text;") && (Lb = Lb.replace(/\sbackground-clip:\s*text;/g, " -webkit-background-clip: text; background-clip: text;")), Lb
      } catch (Qb) {
        return null
      }
      var Lb
    }

    function Pb(bb, Lb) {
      if (function(bb) {
          return "styleSheet" in bb
        }(bb)) {
        let Lb;
        try {
          Lb = zb(bb.styleSheet) || function(bb) {
            const {
              cssText: Lb
            } = bb;
            if (Lb.split('"').length < 3) return Lb;
            const Qb = ["@import", `url(${JSON.stringify(bb.href)})`];
            return "" === bb.layerName ? Qb.push("layer") : bb.layerName && Qb.push(`layer(${bb.layerName})`), bb.supportsText && Qb.push(`supports(${bb.supportsText})`), bb.media.length && Qb.push(bb.media.mediaText), Qb.join(" ") + ";"
          }(bb)
        } catch (Qb) {
          Lb = bb.cssText
        }
        return bb.styleSheet.href ? Bb(Lb, bb.styleSheet.href) : Lb
      } {
        let Qb = bb.cssText;
        return function(bb) {
          return "selectorText" in bb
        }(bb) && bb.selectorText.includes(":") && (Qb = function(bb) {
          const Lb = /(\[(?:[\w-]+)[^\\])(:(?:[\w-]+)\])/gm;
          return bb.replace(Lb, "$1\\$2")
        }(Qb)), Lb ? Bb(Qb, Lb) : Qb
      }
    }
    class gb {
      constructor() {
        rb(this, "idNodeMap", new Map), rb(this, "nodeMetaMap", new WeakMap)
      }
      getId(bb) {
        var Lb;
        if (!bb) return -1;
        return (null == (Lb = this.getMeta(bb)) ? void 0 : Lb.id) ?? -1
      }
      RSb(bb) {
        return this.idNodeMap.get(bb) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(bb) {
        return this.nodeMetaMap.get(bb) || null
      }
      removeNodeFromMap(bb) {
        const Lb = this.getId(bb);
        this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb)))
      }
      has(bb) {
        return this.idNodeMap.has(bb)
      }
      hasNode(bb) {
        return this.nodeMetaMap.has(bb)
      }
      add(bb, Lb) {
        const Qb = Lb.id;
        this.idNodeMap.set(Qb, bb), this.nodeMetaMap.set(bb, Lb)
      }
      replace(bb, Lb) {
        const Qb = this.RSb(bb);
        if (Qb) {
          const bb = this.nodeMetaMap.get(Qb);
          bb && this.nodeMetaMap.set(Lb, bb)
        }
        this.idNodeMap.set(bb, Lb)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function Jb() {
      return new gb
    }

    function eb(bb) {
      let {
        element: Lb,
        maskInputOptions: Qb,
        tagName: Yb,
        type: Vb,
        value: Hb,
        maskInputFn: Sb
      } = bb, rb = Hb || "";
      const fb = Vb && Kb(Vb);
      return (Qb[Yb.toLowerCase()] || fb && Qb[fb]) && (rb = Sb ? Sb(rb, Lb) : "*".repeat(rb.length)), rb
    }

    function Kb(bb) {
      return bb.toLowerCase()
    }
    const pb = "__rrweb_original__";

    function Mb(bb) {
      const Lb = bb.type;
      return bb.hasAttribute("data-rr-is-password") ? "password" : Lb ? Kb(Lb) : null
    }

    function ob(bb, Lb) {
      let Qb;
      try {
        Qb = new URL(bb, Lb ?? window.location.href)
      } catch (Vb) {
        return null
      }
      const Yb = Qb.pathname.match(/\.([0-9a-z]+)(?:$)/i);
      return (null == Yb ? void 0 : Yb[1]) ?? null
    }
    const jb = /url\((?:(')([^']*)'|(")(.*?)"|([^)]*))\)/gm,
      Ib = /^(?:[a-z+]+:)?\/\//i,
      Eb = /^www\..*/i,
      Ob = /^(data:)([^,]*),(.*)/i;

    function Bb(bb, Lb) {
      return (bb || "").replace(jb, ((bb, Qb, Yb, Vb, Hb, Sb) => {
        const rb = Yb || Hb || Sb,
          fb = Qb || Vb || "";
        if (!rb) return bb;
        if (Ib.test(rb) || Eb.test(rb)) return `url(${fb}${rb}${fb})`;
        if (Ob.test(rb)) return `url(${fb}${rb}${fb})`;
        if ("/" === rb[0]) return `url(${fb}${function(bb){let Lb="";return Lb=bb.indexOf("//")>-1?bb.split("/").slice(0,3).join("/"):bb.split("/")[0],Lb=Lb.split("?")[0],Lb}(Lb)+rb}${fb})`;
        const mb = rb.split("#")[0],
          Ab = rb.substring(mb.length),
          Fb = Lb.split("#")[0].split("/"),
          wb = mb.split("/");
        Fb.pop();
        for (const Lb of wb) "." !== Lb && (".." === Lb ? Fb.pop() : Fb.push(Lb));
        return `url(${fb}${Fb.join("/")}${Ab}${fb})`
      }))
    }
    const hb = "(?:/\\*[^*]*\\*/)|[\\s;]",
      tb = new RegExp(`${hb}|\\b(0)px?`, "g"),
      Cb = new RegExp(hb, "g");

    function qb(bb) {
      return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? bb.replace(Cb, "") : bb.replace(tb, "$1")
    }

    function ub(bb, Lb) {
      return function(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Yb = Array.from(Lb.childNodes),
          Vb = [];
        let Hb = 0;
        if (Yb.length > 1 && bb && "string" === typeof bb) {
          let Lb = qb(bb, Qb);
          const Sb = Lb.length / bb.length;
          for (let rb = 1; rb < Yb.length; rb++)
            if (Yb[rb].textContent && "string" === typeof Yb[rb].textContent) {
              const fb = qb(Yb[rb].textContent, Qb),
                mb = 100;
              let Ab = 3;
              for (; Ab < fb.length && (fb[Ab].match(/[a-zA-Z0-9]/) || -1 !== fb.indexOf(fb.substring(0, Ab), 1)); Ab++);
              for (; Ab < fb.length; Ab++) {
                let Fb = fb.substring(0, Ab),
                  wb = Lb.split(Fb),
                  Xb = -1;
                if (2 === wb.length) Xb = wb[0].length;
                else if (wb.length > 2 && "" === wb[0] && "" !== Yb[rb - 1].textContent) Xb = Lb.indexOf(Fb, 1);
                else if (1 === wb.length) {
                  if (Fb = Fb.substring(0, Fb.length - 1), wb = Lb.split(Fb), wb.length <= 1) return Vb.push(bb), Vb;
                  Ab = mb + 1
                } else Ab === fb.length - 1 && (Xb = Lb.indexOf(Fb));
                if (wb.length >= 2 && Ab > mb) {
                  const bb = Yb[rb - 1].textContent;
                  if (bb && "string" === typeof bb) {
                    const Qb = qb(bb).length;
                    Xb = Lb.indexOf(Fb, Qb)
                  } - 1 === Xb && (Xb = wb[0].length)
                }
                if (-1 !== Xb) {
                  let rb = Math.floor(Xb / Sb);
                  for (; rb > 0 && rb < bb.length;) {
                    if (Hb += 1, Hb > 50 * Yb.length) return Vb.push(bb), Vb;
                    const fb = qb(bb.substring(0, rb), Qb);
                    if (fb.length === Xb) {
                      Vb.push(bb.substring(0, rb)), bb = bb.substring(rb), Lb = Lb.substring(Xb);
                      break
                    }
                    fb.length < Xb ? rb += Math.max(1, Math.floor((Xb - fb.length) / Sb)) : rb -= Math.max(1, Math.floor((fb.length - Xb) * Sb))
                  }
                  break
                }
              }
            }
        }
        return Vb.push(bb), Vb
      }(bb, Lb).join("/* rr_split */")
    }
    let cb = 1;
    const yb = new RegExp("[^a-z0-9-_:]");

    function Wb() {
      return cb++
    }
    let Db, Ub;
    const Zb = /^[^ \t\n\r\u000c]+/,
      nb = /^[, \t\n\r\u000c]+/;
    const vb = new WeakMap;

    function Rb(bb, Lb) {
      return Lb && "" !== Lb.trim() ? bL(bb, Lb) : Lb
    }

    function db(bb) {
      return Boolean("svg" === bb.tagName || bb.ownerSVGElement)
    }

    function bL(bb, Lb) {
      let Qb = vb.get(bb);
      if (Qb || (Qb = bb.createElement("a"), vb.set(bb, Qb)), Lb) {
        if (Lb.startsWith("blob:") || Lb.startsWith("data:")) return Lb
      } else Lb = "";
      return Qb.setAttribute("href", Lb), Qb.href
    }

    function LL(bb, Lb, Qb, Yb) {
      return Yb ? "src" === Qb || "href" === Qb && ("use" !== Lb || "#" !== Yb[0]) || "xlink:href" === Qb && "#" !== Yb[0] || "background" === Qb && ["table", "td", "th"].includes(Lb) ? Rb(bb, Yb) : "srcset" === Qb ? function(bb, Lb) {
        if ("" === Lb.trim()) return Lb;
        let Qb = 0;

        function Yb(bb) {
          let Yb;
          const Vb = bb.exec(Lb.substring(Qb));
          return Vb ? (Yb = Vb[0], Qb += Yb.length, Yb) : ""
        }
        const Vb = [];
        for (; Yb(nb), !(Qb >= Lb.length);) {
          let Hb = Yb(Zb);
          if ("," === Hb.slice(-1)) Hb = Rb(bb, Hb.substring(0, Hb.length - 1)), Vb.push(Hb);
          else {
            let Yb = "";
            Hb = Rb(bb, Hb);
            let Sb = !1;
            for (;;) {
              const bb = Lb.charAt(Qb);
              if ("" === bb) {
                Vb.push((Hb + Yb).trim());
                break
              }
              if (Sb) ")" === bb && (Sb = !1);
              else {
                if ("," === bb) {
                  Qb += 1, Vb.push((Hb + Yb).trim());
                  break
                }
                "(" === bb && (Sb = !0)
              }
              Yb += bb, Qb += 1
            }
          }
        }
        return Vb.join(", ")
      }(bb, Yb) : "style" === Qb ? Bb(Yb, bL(bb)) : "object" === Lb && "data" === Qb ? Rb(bb, Yb) : Yb : Yb
    }

    function QL(bb, Lb, Qb) {
      return ["video", "audio"].includes(bb) && "autoplay" === Kb(Lb)
    }

    function YL(bb, Lb, Qb) {
      if (!bb) return !1;
      if (bb.nodeType !== bb.ELEMENT_NODE) return !!Qb && YL(lb.parentNode(bb), Lb, Qb);
      for (let Yb = bb.classList.length; Yb--;) {
        const Qb = bb.classList[Yb];
        if (Lb.test(Qb)) return !0
      }
      return !!Qb && YL(lb.parentNode(bb), Lb, Qb)
    }

    function VL(bb, Lb, Qb, Yb) {
      let Vb;
      if (Nb(bb)) {
        if (Vb = bb, !lb.childNodes(Vb).length) return !1
      } else {
        if (null === lb.parentElement(bb)) return !1;
        Vb = lb.parentElement(bb)
      }
      try {
        if ("string" === typeof Lb) {
          if (Yb) {
            if (Vb.closest(`.${Lb}`)) return !0
          } else if (Vb.classList.contains(Lb)) return !0
        } else if (YL(Vb, Lb, Yb)) return !0;
        if (Qb)
          if (Yb) {
            if (Vb.closest(Qb)) return !0
          } else if (Vb.matches(Qb)) return !0
      } catch (Hb) {}
      return !1
    }

    function HL(bb, Lb) {
      const {
        doc: Qb,
        mirror: Yb,
        blockClass: Vb,
        blockSelector: Hb,
        needsMask: Sb,
        inlineStylesheet: rb,
        maskInputOptions: mb = {},
        maskTextFn: Ab,
        maskInputFn: Fb,
        dataURLOptions: wb = {},
        inlineImages: Xb,
        recordCanvas: Gb,
        keepIframeSrcFn: Tb,
        newlyAddedElement: kb = !1,
        cssCaptured: ib = !1
      } = Lb, ab = function(bb, Lb) {
        if (!Lb.hasNode(bb)) return;
        const Qb = Lb.getId(bb);
        return 1 === Qb ? void 0 : Qb
      }(Qb, Yb);
      switch (bb.nodeType) {
        case bb.DOCUMENT_NODE:
          return "CSS1Compat" !== bb.compatMode ? {
            type: fb.Document,
            childNodes: [],
            compatMode: bb.compatMode
          } : {
            type: fb.Document,
            childNodes: []
          };
        case bb.DOCUMENT_TYPE_NODE:
          return {
            type: fb.DocumentType, name: bb.name, publicId: bb.publicId, systemId: bb.systemId, rootId: ab
          };
        case bb.ELEMENT_NODE:
          return function(bb, Lb) {
            const {
              doc: Qb,
              blockClass: Yb,
              blockSelector: Vb,
              inlineStylesheet: Hb,
              maskInputOptions: Sb = {},
              maskInputFn: rb,
              dataURLOptions: mb = {},
              inlineImages: Ab,
              recordCanvas: Fb,
              keepIframeSrcFn: wb,
              newlyAddedElement: Xb = !1,
              rootId: Gb
            } = Lb, Tb = function(bb, Lb, Qb) {
              try {
                if ("string" === typeof Lb) {
                  if (bb.classList.contains(Lb)) return !0
                } else
                  for (let Qb = bb.classList.length; Qb--;) {
                    const Yb = bb.classList[Qb];
                    if (Lb.test(Yb)) return !0
                  }
                if (Qb) return bb.matches(Qb)
              } catch (Yb) {}
              return !1
            }(bb, Yb, Vb), kb = function(bb) {
              if (bb instanceof HTMLFormElement) return "form";
              const Lb = Kb(bb.tagName);
              return yb.test(Lb) ? "div" : Lb
            }(bb);
            let ib = {};
            const ab = bb.attributes.length;
            for (let fb = 0; fb < ab; fb++) {
              const Lb = bb.attributes[fb];
              QL(kb, Lb.name, Lb.value) || (ib[Lb.name] = LL(Qb, kb, Kb(Lb.name), Lb.value))
            }
            if ("link" === kb && Hb) {
              const Lb = Array.from(Qb.styleSheets).find((Lb => Lb.href === bb.href));
              let Yb = null;
              Lb && (Yb = zb(Lb)), Yb && (delete ib.rel, delete ib.href, ib._cssText = Yb)
            }
            if ("style" === kb && bb.sheet) {
              let Lb = zb(bb.sheet);
              Lb && (bb.childNodes.length > 1 && (Lb = ub(Lb, bb)), ib._cssText = Lb)
            }
            if (["input", "textarea", "select"].includes(kb)) {
              const Lb = bb.value,
                Qb = bb.checked;
              "radio" !== ib.type && "checkbox" !== ib.type && "submit" !== ib.type && "button" !== ib.type && Lb ? ib.value = eb({
                element: bb,
                type: Mb(bb),
                tagName: kb,
                value: Lb,
                maskInputOptions: Sb,
                maskInputFn: rb
              }) : Qb && (ib.checked = Qb)
            }
            "option" === kb && (bb.selected && !Sb.select ? ib.selected = !0 : delete ib.selected);
            "dialog" === kb && bb.open && (ib.rr_open_mode = bb.matches("dialog:modal") ? "modal" : "non-modal");
            if ("canvas" === kb && Fb)
              if ("2d" === bb.__context)(function(bb) {
                const Lb = bb.getContext("2d");
                if (!Lb) return !0;
                for (let Qb = 0; Qb < bb.width; Qb += 50)
                  for (let Yb = 0; Yb < bb.height; Yb += 50) {
                    const Vb = Lb.getImageData,
                      Hb = pb in Vb ? Vb[pb] : Vb;
                    if (new Uint32Array(Hb.call(Lb, Qb, Yb, Math.min(50, bb.width - Qb), Math.min(50, bb.height - Yb)).data.buffer).some((bb => 0 !== bb))) return !1
                  }
                return !0
              })(bb) || (ib.rr_dataURL = bb.toDataURL(mb.type, mb.quality));
              else if (!("__context" in bb)) {
              const Lb = bb.toDataURL(mb.type, mb.quality),
                Yb = Qb.createElement("canvas");
              Yb.width = bb.width, Yb.height = bb.height;
              Lb !== Yb.toDataURL(mb.type, mb.quality) && (ib.rr_dataURL = Lb)
            }
            if ("img" === kb && Ab) {
              Db || (Db = Qb.createElement("canvas"), Ub = Db.getContext("2d"));
              const Lb = bb,
                Yb = Lb.currentSrc || Lb.getAttribute("src") || "<unknown-src>",
                Vb = Lb.crossOrigin,
                Hb = () => {
                  Lb.removeEventListener("load", Hb);
                  try {
                    Db.width = Lb.naturalWidth, Db.height = Lb.naturalHeight, Ub.drawImage(Lb, 0, 0), ib.rr_dataURL = Db.toDataURL(mb.type, mb.quality)
                  } catch (bb) {
                    if ("anonymous" !== Lb.crossOrigin) return Lb.crossOrigin = "anonymous", void(Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb));
                    console.warn(`Cannot inline img src=${Yb}! Error: ${bb}`)
                  }
                  "anonymous" === Lb.crossOrigin && (Vb ? ib.crossOrigin = Vb : Lb.removeAttribute("crossorigin"))
                };
              Lb.complete && 0 !== Lb.naturalWidth ? Hb() : Lb.addEventListener("load", Hb)
            }
            if (["audio", "video"].includes(kb)) {
              const Lb = ib;
              Lb.rr_mediaState = bb.paused ? "paused" : "played", Lb.rr_mediaCurrentTime = bb.currentTime, Lb.rr_mediaPlaybackRate = bb.playbackRate, Lb.rr_mediaMuted = bb.muted, Lb.rr_mediaLoop = bb.loop, Lb.rr_mediaVolume = bb.volume
            }
            Xb || (bb.scrollLeft && (ib.rr_scrollLeft = bb.scrollLeft), bb.scrollTop && (ib.rr_scrollTop = bb.scrollTop));
            if (Tb) {
              const {
                width: Lb,
                height: Qb
              } = bb.getBoundingClientRect();
              ib = {
                class: ib.class,
                rr_width: `${Lb}px`,
                rr_height: `${Qb}px`
              }
            }
            "iframe" !== kb || wb(ib.src) || (bb.contentDocument || (ib.rr_src = ib.src), delete ib.src);
            let lb;
            try {
              customElements.get(kb) && (lb = !0)
            } catch (Nb) {}
            return {
              type: fb.Element,
              tagName: kb,
              attributes: ib,
              childNodes: [],
              isSVG: db(bb) || void 0,
              needBlock: Tb,
              rootId: Gb,
              isCustom: lb
            }
          }(bb, {
            doc: Qb,
            blockClass: Vb,
            blockSelector: Hb,
            inlineStylesheet: rb,
            maskInputOptions: mb,
            maskInputFn: Fb,
            dataURLOptions: wb,
            inlineImages: Xb,
            recordCanvas: Gb,
            keepIframeSrcFn: Tb,
            newlyAddedElement: kb,
            rootId: ab
          });
        case bb.TEXT_NODE:
          return function(bb, Lb) {
            const {
              needsMask: Qb,
              maskTextFn: Yb,
              rootId: Vb,
              cssCaptured: Hb
            } = Lb, Sb = lb.parentNode(bb), rb = Sb && Sb.tagName;
            let mb = "";
            const Ab = "STYLE" === rb || void 0,
              Fb = "SCRIPT" === rb || void 0;
            Fb ? mb = "SCRIPT_PLACEHOLDER" : Hb || (mb = lb.textContent(bb), Ab && mb && (mb = Bb(mb, bL(Lb.doc))));
            !Ab && !Fb && mb && Qb && (mb = Yb ? Yb(mb, lb.parentElement(bb)) : mb.replace(/[\S]/g, "*"));
            return {
              type: fb.Text,
              textContent: mb || "",
              rootId: Vb
            }
          }(bb, {
            doc: Qb,
            needsMask: Sb,
            maskTextFn: Ab,
            rootId: ab,
            cssCaptured: ib
          });
        case bb.CDATA_SECTION_NODE:
          return {
            type: fb.CDATA, textContent: "", rootId: ab
          };
        case bb.COMMENT_NODE:
          return {
            type: fb.Comment, textContent: lb.textContent(bb) || "", rootId: ab
          };
        default:
          return !1
      }
    }

    function SL(bb) {
      return void 0 === bb || null === bb ? "" : bb.toLowerCase()
    }

    function rL(bb) {
      return !0 === bb || "all" === bb ? {
        script: !0,
        comment: !0,
        headFavicon: !0,
        headWhitespace: !0,
        headMetaSocial: !0,
        headMetaRobots: !0,
        headMetaHttpEquiv: !0,
        headMetaVerification: !0,
        headMetaAuthorship: "all" === bb,
        headMetaDescKeywords: "all" === bb,
        headTitleMutations: "all" === bb
      } : bb || {}
    }

    function fL(bb, Lb) {
      const {
        doc: Qb,
        mirror: Yb,
        blockClass: Vb,
        blockSelector: Hb,
        maskTextClass: Sb,
        maskTextSelector: rb,
        skipChild: mb = !1,
        inlineStylesheet: Ab = !0,
        maskInputOptions: Fb = {},
        maskTextFn: wb,
        maskInputFn: Xb,
        slimDOMOptions: Gb,
        dataURLOptions: Tb = {},
        inlineImages: kb = !1,
        recordCanvas: ib = !1,
        onSerialize: ab,
        onIframeLoad: zb,
        iframeLoadTimeout: Pb = 5e3,
        onStylesheetLoad: gb,
        stylesheetLoadTimeout: Jb = 5e3,
        keepIframeSrcFn: eb = () => !1,
        newlyAddedElement: Kb = !1,
        cssCaptured: pb = !1
      } = Lb;
      let {
        needsMask: Mb
      } = Lb, {
        preserveWhiteSpace: jb = !0
      } = Lb;
      if (!Mb) {
        Mb = VL(bb, Sb, rb, void 0 === Mb)
      }
      const Ib = HL(bb, {
        doc: Qb,
        mirror: Yb,
        blockClass: Vb,
        blockSelector: Hb,
        needsMask: Mb,
        inlineStylesheet: Ab,
        maskInputOptions: Fb,
        maskTextFn: wb,
        maskInputFn: Xb,
        dataURLOptions: Tb,
        inlineImages: kb,
        recordCanvas: ib,
        keepIframeSrcFn: eb,
        newlyAddedElement: Kb,
        cssCaptured: pb
      });
      if (!Ib) return console.warn(bb, "not serialized"), null;
      let Eb;
      Eb = Yb.hasNode(bb) ? Yb.getId(bb) : function(bb, Lb) {
        if (Lb.comment && bb.type === fb.Comment) return !0;
        if (bb.type === fb.Element) {
          if (Lb.script && ("script" === bb.tagName || "link" === bb.tagName && ("preload" === bb.attributes.rel && "script" === bb.attributes.as || "modulepreload" === bb.attributes.rel) || "link" === bb.tagName && "prefetch" === bb.attributes.rel && "string" === typeof bb.attributes.href && "js" === ob(bb.attributes.href))) return !0;
          if (Lb.headFavicon && ("link" === bb.tagName && "shortcut icon" === bb.attributes.rel || "meta" === bb.tagName && (SL(bb.attributes.name).match(/^msapplication-tile(image|color)$/) || "application-name" === SL(bb.attributes.name) || "icon" === SL(bb.attributes.rel) || "apple-touch-icon" === SL(bb.attributes.rel) || "shortcut icon" === SL(bb.attributes.rel)))) return !0;
          if ("meta" === bb.tagName) {
            if (Lb.headMetaDescKeywords && SL(bb.attributes.name).match(/^description|keywords$/)) return !0;
            if (Lb.headMetaSocial && (SL(bb.attributes.property).match(/^(og|twitter|fb):/) || SL(bb.attributes.name).match(/^(og|twitter):/) || "pinterest" === SL(bb.attributes.name))) return !0;
            if (Lb.headMetaRobots && ("robots" === SL(bb.attributes.name) || "googlebot" === SL(bb.attributes.name) || "bingbot" === SL(bb.attributes.name))) return !0;
            if (Lb.headMetaHttpEquiv && void 0 !== bb.attributes["http-equiv"]) return !0;
            if (Lb.headMetaAuthorship && ("author" === SL(bb.attributes.name) || "generator" === SL(bb.attributes.name) || "framework" === SL(bb.attributes.name) || "publisher" === SL(bb.attributes.name) || "progid" === SL(bb.attributes.name) || SL(bb.attributes.property).match(/^article:/) || SL(bb.attributes.property).match(/^product:/))) return !0;
            if (Lb.headMetaVerification && ("google-site-verification" === SL(bb.attributes.name) || "yandex-verification" === SL(bb.attributes.name) || "csrf-token" === SL(bb.attributes.name) || "p:domain_verify" === SL(bb.attributes.name) || "verify-v1" === SL(bb.attributes.name) || "verification" === SL(bb.attributes.name) || "shopify-checkout-api-token" === SL(bb.attributes.name))) return !0
          }
        }
        return !1
      }(Ib, Gb) || !jb && Ib.type === fb.Text && !Ib.textContent.replace(/^\s+|\s+$/gm, "").length ? -2 : Wb();
      const Ob = Object.assign(Ib, {
        id: Eb
      });
      if (Yb.add(bb, Ob), -2 === Eb) return null;
      ab && ab(bb);
      let Bb = !mb;
      if (Ob.type === fb.Element) {
        Bb = Bb && !Ob.needBlock, delete Ob.needBlock;
        const Lb = lb.shadowRoot(bb);
        Lb && xb(Lb) && (Ob.isShadowHost = !0)
      }
      if ((Ob.type === fb.Document || Ob.type === fb.Element) && Bb) {
        Gb.headWhitespace && Ob.type === fb.Element && "head" === Ob.tagName && (jb = !1);
        const Lb = {
          doc: Qb,
          mirror: Yb,
          blockClass: Vb,
          blockSelector: Hb,
          needsMask: Mb,
          maskTextClass: Sb,
          maskTextSelector: rb,
          skipChild: mb,
          inlineStylesheet: Ab,
          maskInputOptions: Fb,
          maskTextFn: wb,
          maskInputFn: Xb,
          slimDOMOptions: Gb,
          dataURLOptions: Tb,
          inlineImages: kb,
          recordCanvas: ib,
          preserveWhiteSpace: jb,
          onSerialize: ab,
          onIframeLoad: zb,
          iframeLoadTimeout: Pb,
          onStylesheetLoad: gb,
          stylesheetLoadTimeout: Jb,
          keepIframeSrcFn: eb,
          cssCaptured: !1
        };
        if (Ob.type === fb.Element && "textarea" === Ob.tagName && void 0 !== Ob.attributes.value);
        else {
          Ob.type === fb.Element && void 0 !== Ob.attributes._cssText && "string" === typeof Ob.attributes._cssText && (Lb.cssCaptured = !0);
          for (const Qb of Array.from(lb.childNodes(bb))) {
            const bb = fL(Qb, Lb);
            bb && Ob.childNodes.push(bb)
          }
        }
        let sb = null;
        if (Nb(bb) && (sb = lb.shadowRoot(bb)))
          for (const bb of Array.from(lb.childNodes(sb))) {
            const Qb = fL(bb, Lb);
            Qb && (xb(sb) && (Qb.isShadow = !0), Ob.childNodes.push(Qb))
          }
      }
      const hb = lb.parentNode(bb);
      return hb && sb(hb) && xb(hb) && (Ob.isShadow = !0), Ob.type === fb.Element && "iframe" === Ob.tagName && function(bb, Lb, Qb) {
        const Yb = bb.contentWindow;
        if (!Yb) return;
        let Vb, Hb = !1;
        try {
          Vb = Yb.document.readyState
        } catch (rb) {
          return
        }
        if ("complete" !== Vb) {
          const Yb = setTimeout((() => {
            Hb || (Lb(), Hb = !0)
          }), Qb);
          return void bb.addEventListener("load", (() => {
            clearTimeout(Yb), Hb = !0, Lb()
          }))
        }
        const Sb = "about:blank";
        if (Yb.location.href !== Sb || bb.src === Sb || "" === bb.src) return setTimeout(Lb, 0), bb.addEventListener("load", Lb);
        bb.addEventListener("load", Lb)
      }(bb, (() => {
        const Lb = bb.contentDocument;
        if (Lb && zb) {
          const Qb = fL(Lb, {
            doc: Lb,
            mirror: Yb,
            blockClass: Vb,
            blockSelector: Hb,
            needsMask: Mb,
            maskTextClass: Sb,
            maskTextSelector: rb,
            skipChild: !1,
            inlineStylesheet: Ab,
            maskInputOptions: Fb,
            maskTextFn: wb,
            maskInputFn: Xb,
            slimDOMOptions: Gb,
            dataURLOptions: Tb,
            inlineImages: kb,
            recordCanvas: ib,
            preserveWhiteSpace: jb,
            onSerialize: ab,
            onIframeLoad: zb,
            iframeLoadTimeout: Pb,
            onStylesheetLoad: gb,
            stylesheetLoadTimeout: Jb,
            keepIframeSrcFn: eb
          });
          Qb && zb(bb, Qb)
        }
      }), Pb), Ob.type === fb.Element && "link" === Ob.tagName && "string" === typeof Ob.attributes.rel && ("stylesheet" === Ob.attributes.rel || "preload" === Ob.attributes.rel && "string" === typeof Ob.attributes.href && "css" === ob(Ob.attributes.href)) && function(bb, Lb, Qb) {
        let Yb, Vb = !1;
        try {
          Yb = bb.sheet
        } catch (Sb) {
          return
        }
        if (Yb) return;
        const Hb = setTimeout((() => {
          Vb || (Lb(), Vb = !0)
        }), Qb);
        bb.addEventListener("load", (() => {
          clearTimeout(Hb), Vb = !0, Lb()
        }))
      }(bb, (() => {
        if (gb) {
          const Lb = fL(bb, {
            doc: Qb,
            mirror: Yb,
            blockClass: Vb,
            blockSelector: Hb,
            needsMask: Mb,
            maskTextClass: Sb,
            maskTextSelector: rb,
            skipChild: !1,
            inlineStylesheet: Ab,
            maskInputOptions: Fb,
            maskTextFn: wb,
            maskInputFn: Xb,
            slimDOMOptions: Gb,
            dataURLOptions: Tb,
            inlineImages: kb,
            recordCanvas: ib,
            preserveWhiteSpace: jb,
            onSerialize: ab,
            onIframeLoad: zb,
            iframeLoadTimeout: Pb,
            onStylesheetLoad: gb,
            stylesheetLoadTimeout: Jb,
            keepIframeSrcFn: eb
          });
          Lb && gb(bb, Lb)
        }
      }), Jb), Ob
    }
    const mL = new RegExp(/(max|min)-device-(width|height)/.source, "g"),
      AL = {
        postcssPlugin: "postcss-custom-selectors",
        prepare: () => ({
          postcssPlugin: "postcss-custom-selectors",
          AtRule: function(bb) {
            bb.params.match(mL) && (bb.params = bb.params.replace(mL, "$1-$2"))
          }
        })
      },
      FL = {
        postcssPlugin: "postcss-hover-classes",
        prepare: function() {
          const bb = [];
          return {
            Rule: function(Lb) {
              -1 === bb.indexOf(Lb) && (bb.push(Lb), Lb.selectors.forEach((function(bb) {
                bb.includes(":hover") && (Lb.selector += ",\n" + bb.replace(/:hover/g, ".\\:hover"))
              })))
            }
          }
        }
      };

    function wL(bb) {
      return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
    }

    function XL(bb) {
      if (bb.__esModule) return bb;
      var Lb = bb.default;
      if ("function" == typeof Lb) {
        var Qb = function bb() {
          return this instanceof bb ? Reflect.construct(Lb, arguments, this.constructor) : Lb.apply(this, arguments)
        };
        Qb.prototype = Lb.prototype
      } else Qb = {};
      return Object.defineProperty(Qb, "__esModule", {
        value: !0
      }), Object.keys(bb).forEach((function(Lb) {
        var Yb = Object.getOwnPropertyDescriptor(bb, Lb);
        Object.defineProperty(Qb, Lb, Yb.get ? Yb : {
          enumerable: !0,
          get: function() {
            return bb[Lb]
          }
        })
      })), Qb
    }
    var GL, TL = {
      exports: {}
    };

    function kL() {
      if (GL) return TL.exports;
      GL = 1;
      var bb = String,
        Lb = function() {
          return {
            isColorSupported: !1,
            reset: bb,
            bold: bb,
            dim: bb,
            italic: bb,
            underline: bb,
            inverse: bb,
            hidden: bb,
            strikethrough: bb,
            black: bb,
            red: bb,
            green: bb,
            yellow: bb,
            blue: bb,
            magenta: bb,
            cyan: bb,
            white: bb,
            gray: bb,
            bgBlack: bb,
            bgRed: bb,
            bgGreen: bb,
            bgYellow: bb,
            bgBlue: bb,
            bgMagenta: bb,
            bgCyan: bb,
            bgWhite: bb
          }
        };
      return TL.exports = Lb(), TL.exports.createColors = Lb, TL.exports
    }
    const iL = XL(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var aL, lL;

    function NL() {
      if (lL) return aL;
      lL = 1;
      let bb = kL(),
        Lb = iL;
      class Qb extends Error {
        constructor(bb, Lb, Yb, Vb, Hb, Sb) {
          super(bb), this.name = "CssSyntaxError", this.reason = bb, Hb && (this.file = Hb), Vb && (this.source = Vb), Sb && (this.plugin = Sb), "undefined" !== typeof Lb && "undefined" !== typeof Yb && ("number" === typeof Lb ? (this.line = Lb, this.column = Yb) : (this.line = Lb.line, this.column = Lb.column, this.endLine = Yb.line, this.endColumn = Yb.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Qb)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Qb) {
          if (!this.source) return "";
          let Yb = this.source;
          null == Qb && (Qb = bb.isColorSupported), Lb && Qb && (Yb = Lb(Yb));
          let Vb, Hb, Sb = Yb.split(/\r?\n/),
            rb = Math.max(this.line - 3, 0),
            fb = Math.min(this.line + 2, Sb.length),
            mb = String(fb).length;
          if (Qb) {
            let {
              bold: Lb,
              gray: Qb,
              red: Yb
            } = bb.createColors(!0);
            Vb = bb => Lb(Yb(bb)), Hb = bb => Qb(bb)
          } else Vb = Hb = bb => bb;
          return Sb.slice(rb, fb).map(((bb, Lb) => {
            let Qb = rb + 1 + Lb,
              Yb = " " + (" " + Qb).slice(-mb) + " | ";
            if (Qb === this.line) {
              let Lb = Hb(Yb.replace(/\d/g, " ")) + bb.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Vb(">") + Hb(Yb) + bb + "\n " + Lb + Vb("^")
            }
            return " " + Hb(Yb) + bb
          })).join("\n")
        }
        toString() {
          let bb = this.showSourceCode();
          return bb && (bb = "\n\n" + bb + "\n"), this.name + ": " + this.message + bb
        }
      }
      return aL = Qb, Qb.default = Qb, aL
    }
    var sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ, LQ, QQ, YQ, VQ, HQ, SQ, rQ, fQ, mQ, AQ, FQ, wQ, XQ, GQ, TQ, kQ, iQ, aQ, lQ, NQ, sQ, xQ = {};

    function zQ() {
      return sL || (sL = 1, xQ.isClean = Symbol("isClean"), xQ.my = Symbol("my")), xQ
    }

    function PQ() {
      if (zL) return xL;
      zL = 1;
      const bb = {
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
      class Lb {
        constructor(bb) {
          this.builder = bb
        }
        atrule(bb, Lb) {
          let Qb = "@" + bb.name,
            Yb = bb.params ? this.rawValue(bb, "params") : "";
          if ("undefined" !== typeof bb.raws.afterName ? Qb += bb.raws.afterName : Yb && (Qb += " "), bb.nodes) this.block(bb, Qb + Yb);
          else {
            let Vb = (bb.raws.between || "") + (Lb ? ";" : "");
            this.builder(Qb + Yb + Vb, bb)
          }
        }
        beforeAfter(bb, Lb) {
          let Qb;
          Qb = "decl" === bb.type ? this.raw(bb, null, "beforeDecl") : "comment" === bb.type ? this.raw(bb, null, "beforeComment") : "before" === Lb ? this.raw(bb, null, "beforeRule") : this.raw(bb, null, "beforeClose");
          let Yb = bb.parent,
            Vb = 0;
          for (; Yb && "root" !== Yb.type;) Vb += 1, Yb = Yb.parent;
          if (Qb.includes("\n")) {
            let Lb = this.raw(bb, null, "indent");
            if (Lb.length)
              for (let bb = 0; bb < Vb; bb++) Qb += Lb
          }
          return Qb
        }
        block(bb, Lb) {
          let Qb, Yb = this.raw(bb, "between", "beforeOpen");
          this.builder(Lb + Yb + "{", bb, "start"), bb.nodes && bb.nodes.length ? (this.body(bb), Qb = this.raw(bb, "after")) : Qb = this.raw(bb, "after", "emptyBody"), Qb && this.builder(Qb), this.builder("}", bb, "end")
        }
        body(bb) {
          let Lb = bb.nodes.length - 1;
          for (; Lb > 0 && "comment" === bb.nodes[Lb].type;) Lb -= 1;
          let Qb = this.raw(bb, "semicolon");
          for (let Yb = 0; Yb < bb.nodes.length; Yb++) {
            let Vb = bb.nodes[Yb],
              Hb = this.raw(Vb, "before");
            Hb && this.builder(Hb), this.stringify(Vb, Lb !== Yb || Qb)
          }
        }
        comment(bb) {
          let Lb = this.raw(bb, "left", "commentLeft"),
            Qb = this.raw(bb, "right", "commentRight");
          this.builder("/*" + Lb + bb.text + Qb + "*/", bb)
        }
        decl(bb, Lb) {
          let Qb = this.raw(bb, "between", "colon"),
            Yb = bb.prop + Qb + this.rawValue(bb, "value");
          bb.important && (Yb += bb.raws.important || " !important"), Lb && (Yb += ";"), this.builder(Yb, bb)
        }
        document(bb) {
          this.body(bb)
        }
        raw(Lb, Qb, Yb) {
          let Vb;
          if (Yb || (Yb = Qb), Qb && (Vb = Lb.raws[Qb], "undefined" !== typeof Vb)) return Vb;
          let Hb = Lb.parent;
          if ("before" === Yb) {
            if (!Hb || "root" === Hb.type && Hb.first === Lb) return "";
            if (Hb && "document" === Hb.type) return ""
          }
          if (!Hb) return bb[Yb];
          let Sb = Lb.root();
          if (Sb.rawCache || (Sb.rawCache = {}), "undefined" !== typeof Sb.rawCache[Yb]) return Sb.rawCache[Yb];
          if ("before" === Yb || "after" === Yb) return this.beforeAfter(Lb, Yb);
          {
            let bb = "raw" + ((rb = Yb)[0].toUpperCase() + rb.slice(1));
            this[bb] ? Vb = this[bb](Sb, Lb) : Sb.walk((bb => {
              if (Vb = bb.raws[Qb], "undefined" !== typeof Vb) return !1
            }))
          }
          var rb;
          return "undefined" === typeof Vb && (Vb = bb[Yb]), Sb.rawCache[Yb] = Vb, Vb
        }
        rawBeforeClose(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && bb.nodes.length > 0 && "undefined" !== typeof bb.raws.after) return Lb = bb.raws.after, Lb.includes("\n") && (Lb = Lb.replace(/[^\n]+$/, "")), !1
          })), Lb && (Lb = Lb.replace(/\S/g, "")), Lb
        }
        rawBeforeComment(bb, Lb) {
          let Qb;
          return bb.walkComments((bb => {
            if ("undefined" !== typeof bb.raws.before) return Qb = bb.raws.before, Qb.includes("\n") && (Qb = Qb.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qb ? Qb = this.raw(Lb, null, "beforeDecl") : Qb && (Qb = Qb.replace(/\S/g, "")), Qb
        }
        rawBeforeDecl(bb, Lb) {
          let Qb;
          return bb.walkDecls((bb => {
            if ("undefined" !== typeof bb.raws.before) return Qb = bb.raws.before, Qb.includes("\n") && (Qb = Qb.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qb ? Qb = this.raw(Lb, null, "beforeRule") : Qb && (Qb = Qb.replace(/\S/g, "")), Qb
        }
        rawBeforeOpen(bb) {
          let Lb;
          return bb.walk((bb => {
            if ("decl" !== bb.type && (Lb = bb.raws.between, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawBeforeRule(bb) {
          let Lb;
          return bb.walk((Qb => {
            if (Qb.nodes && (Qb.parent !== bb || bb.first !== Qb) && "undefined" !== typeof Qb.raws.before) return Lb = Qb.raws.before, Lb.includes("\n") && (Lb = Lb.replace(/[^\n]+$/, "")), !1
          })), Lb && (Lb = Lb.replace(/\S/g, "")), Lb
        }
        rawColon(bb) {
          let Lb;
          return bb.walkDecls((bb => {
            if ("undefined" !== typeof bb.raws.between) return Lb = bb.raws.between.replace(/[^\s:]/g, ""), !1
          })), Lb
        }
        rawEmptyBody(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && 0 === bb.nodes.length && (Lb = bb.raws.after, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawIndent(bb) {
          if (bb.raws.indent) return bb.raws.indent;
          let Lb;
          return bb.walk((Qb => {
            let Yb = Qb.parent;
            if (Yb && Yb !== bb && Yb.parent && Yb.parent === bb && "undefined" !== typeof Qb.raws.before) {
              let bb = Qb.raws.before.split("\n");
              return Lb = bb[bb.length - 1], Lb = Lb.replace(/\S/g, ""), !1
            }
          })), Lb
        }
        rawSemicolon(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && bb.nodes.length && "decl" === bb.last.type && (Lb = bb.raws.semicolon, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawValue(bb, Lb) {
          let Qb = bb[Lb],
            Yb = bb.raws[Lb];
          return Yb && Yb.value === Qb ? Yb.raw : Qb
        }
        root(bb) {
          this.body(bb), bb.raws.after && this.builder(bb.raws.after)
        }
        rule(bb) {
          this.block(bb, this.rawValue(bb, "selector")), bb.raws.ownSemicolon && this.builder(bb.raws.ownSemicolon, bb, "end")
        }
        stringify(bb, Lb) {
          if (!this[bb.type]) throw new Error("Unknown AST node type " + bb.type + ". Maybe you need to change PostCSS stringifier.");
          this[bb.type](bb, Lb)
        }
      }
      return xL = Lb, Lb.default = Lb, xL
    }

    function gQ() {
      if (gL) return PL;
      gL = 1;
      let bb = PQ();

      function Lb(Lb, Qb) {
        new bb(Qb).stringify(Lb)
      }
      return PL = Lb, Lb.default = Lb, PL
    }

    function JQ() {
      if (eL) return JL;
      eL = 1;
      let {
        isClean: bb,
        my: Lb
      } = zQ(), Qb = NL(), Yb = PQ(), Vb = gQ();

      function Hb(bb, Lb) {
        let Qb = new bb.constructor;
        for (let Yb in bb) {
          if (!Object.prototype.hasOwnProperty.call(bb, Yb)) continue;
          if ("proxyCache" === Yb) continue;
          let Vb = bb[Yb],
            Sb = typeof Vb;
          "parent" === Yb && "object" === Sb ? Lb && (Qb[Yb] = Lb) : "source" === Yb ? Qb[Yb] = Vb : Array.isArray(Vb) ? Qb[Yb] = Vb.map((bb => Hb(bb, Qb))) : ("object" === Sb && null !== Vb && (Vb = Hb(Vb)), Qb[Yb] = Vb)
        }
        return Qb
      }
      class Sb {
        constructor() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[bb] = !1, this[Lb] = !0;
          for (let bb in Qb)
            if ("nodes" === bb) {
              this.nodes = [];
              for (let Lb of Qb[bb]) "function" === typeof Lb.clone ? this.append(Lb.clone()) : this.append(Lb)
            } else this[bb] = Qb[bb]
        }
        addToError(bb) {
          if (bb.postcssNode = this, bb.stack && this.source && /\n\s{4}at /.test(bb.stack)) {
            let Lb = this.source;
            bb.stack = bb.stack.replace(/\n\s{4}at /, `$&${Lb.input.from}:${Lb.start.line}:${Lb.start.column}$&`)
          }
          return bb
        }
        after(bb) {
          return this.parent.insertAfter(this, bb), this
        }
        assign() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Lb in bb) this[Lb] = bb[Lb];
          return this
        }
        before(bb) {
          return this.parent.insertBefore(this, bb), this
        }
        cleanRaws(bb) {
          delete this.raws.before, delete this.raws.after, bb || delete this.raws.between
        }
        clone() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = Hb(this);
          for (let Qb in bb) Lb[Qb] = bb[Qb];
          return Lb
        }
        cloneAfter() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = this.clone(bb);
          return this.parent.insertAfter(this, Lb), Lb
        }
        cloneBefore() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = this.clone(bb);
          return this.parent.insertBefore(this, Lb), Lb
        }
        error(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Qb,
              start: Yb
            } = this.rangeBy(Lb);
            return this.source.input.error(bb, {
              column: Yb.column,
              line: Yb.line
            }, {
              column: Qb.column,
              line: Qb.line
            }, Lb)
          }
          return new Qb(bb)
        }
        getProxyProcessor() {
          return {
            get: (bb, Lb) => "proxyOf" === Lb ? bb : "root" === Lb ? () => bb.root().toProxy() : bb[Lb],
            set: (bb, Lb, Qb) => (bb[Lb] === Qb || (bb[Lb] = Qb, "prop" !== Lb && "value" !== Lb && "name" !== Lb && "params" !== Lb && "important" !== Lb && "text" !== Lb || bb.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[bb]) {
            this[bb] = !1;
            let Lb = this;
            for (; Lb = Lb.parent;) Lb[bb] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let bb = this.parent.index(this);
          return this.parent.nodes[bb + 1]
        }
        positionBy(bb, Lb) {
          let Qb = this.source.start;
          if (bb.index) Qb = this.positionInside(bb.index, Lb);
          else if (bb.word) {
            let Yb = (Lb = this.toString()).indexOf(bb.word); - 1 !== Yb && (Qb = this.positionInside(Yb, Lb))
          }
          return Qb
        }
        positionInside(bb, Lb) {
          let Qb = Lb || this.toString(),
            Yb = this.source.start.column,
            Vb = this.source.start.line;
          for (let Hb = 0; Hb < bb; Hb++) "\n" === Qb[Hb] ? (Yb = 1, Vb += 1) : Yb += 1;
          return {
            column: Yb,
            line: Vb
          }
        }
        prev() {
          if (!this.parent) return;
          let bb = this.parent.index(this);
          return this.parent.nodes[bb - 1]
        }
        rangeBy(bb) {
          let Lb = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Qb = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Lb.column + 1,
              line: Lb.line
            };
          if (bb.word) {
            let Yb = this.toString(),
              Vb = Yb.indexOf(bb.word); - 1 !== Vb && (Lb = this.positionInside(Vb, Yb), Qb = this.positionInside(Vb + bb.word.length, Yb))
          } else bb.start ? Lb = {
            column: bb.start.column,
            line: bb.start.line
          } : bb.index && (Lb = this.positionInside(bb.index)), bb.end ? Qb = {
            column: bb.end.column,
            line: bb.end.line
          } : "number" === typeof bb.endIndex ? Qb = this.positionInside(bb.endIndex) : bb.index && (Qb = this.positionInside(bb.index + 1));
          return (Qb.line < Lb.line || Qb.line === Lb.line && Qb.column <= Lb.column) && (Qb = {
            column: Lb.column + 1,
            line: Lb.line
          }), {
            end: Qb,
            start: Lb
          }
        }
        raw(bb, Lb) {
          return (new Yb).raw(this, bb, Lb)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Yb = this,
              Vb = !1;
            for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
            for (let bb of Lb) bb === this ? Vb = !0 : Vb ? (this.parent.insertAfter(Yb, bb), Yb = bb) : this.parent.insertBefore(Yb, bb);
            Vb || this.remove()
          }
          return this
        }
        root() {
          let bb = this;
          for (; bb.parent && "document" !== bb.parent.type;) bb = bb.parent;
          return bb
        }
        toJSON(bb, Lb) {
          let Qb = {},
            Yb = null == Lb;
          Lb = Lb || new Map;
          let Vb = 0;
          for (let Hb in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Hb)) continue;
            if ("parent" === Hb || "proxyCache" === Hb) continue;
            let bb = this[Hb];
            if (Array.isArray(bb)) Qb[Hb] = bb.map((bb => "object" === typeof bb && bb.toJSON ? bb.toJSON(null, Lb) : bb));
            else if ("object" === typeof bb && bb.toJSON) Qb[Hb] = bb.toJSON(null, Lb);
            else if ("source" === Hb) {
              let Yb = Lb.get(bb.input);
              null == Yb && (Yb = Vb, Lb.set(bb.input, Vb), Vb++), Qb[Hb] = {
                end: bb.end,
                inputId: Yb,
                start: bb.start
              }
            } else Qb[Hb] = bb
          }
          return Yb && (Qb.inputs = [...Lb.keys()].map((bb => bb.toJSON()))), Qb
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vb;
          bb.stringify && (bb = bb.stringify);
          let Lb = "";
          return bb(this, (bb => {
            Lb += bb
          })), Lb
        }
        warn(bb, Lb, Qb) {
          let Yb = {
            node: this
          };
          for (let Vb in Qb) Yb[Vb] = Qb[Vb];
          return bb.warn(Lb, Yb)
        }
        get proxyOf() {
          return this
        }
      }
      return JL = Sb, Sb.default = Sb, JL
    }

    function eQ() {
      if (pL) return KL;
      pL = 1;
      let bb = JQ();
      class Lb extends bb {
        constructor(bb) {
          bb && "undefined" !== typeof bb.value && "string" !== typeof bb.value && (bb = {
            ...bb,
            value: String(bb.value)
          }), super(bb), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return KL = Lb, Lb.default = Lb, KL
    }

    function KQ() {
      if (oL) return ML;
      oL = 1;
      return ML = {
        nanoid: function() {
          let bb = "",
            Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Lb--;) bb += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return bb
        },
        customAlphabet: function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Qb = "",
              Yb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lb;
            for (; Yb--;) Qb += bb[Math.random() * bb.length | 0];
            return Qb
          }
        }
      }, ML
    }

    function pQ() {
      if (IL) return jL;
      IL = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = iL, {
        existsSync: Qb,
        readFileSync: Yb
      } = iL, {
        dirname: Vb,
        join: Hb
      } = iL;
      class Sb {
        constructor(bb, Lb) {
          if (!1 === Lb.map) return;
          this.loadAnnotation(bb), this.inline = this.startWith(this.annotation, "data:");
          let Qb = Lb.map ? Lb.map.prev : void 0,
            Yb = this.loadMap(Lb.from, Qb);
          !this.mapFile && Lb.from && (this.mapFile = Lb.from), this.mapFile && (this.root = Vb(this.mapFile)), Yb && (this.text = Yb)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new bb(this.text)), this.consumerCache
        }
        decodeInline(bb) {
          if (/^data:application\/json;charset=utf-?8,/.test(bb) || /^data:application\/json,/.test(bb)) return decodeURIComponent(bb.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(bb) || /^data:application\/json;base64,/.test(bb)) return Lb = bb.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Lb, "base64").toString() : window.atob(Lb);
          var Lb;
          let Qb = bb.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Qb)
        }
        getAnnotationURL(bb) {
          return bb.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(bb) {
          return "object" === typeof bb && ("string" === typeof bb.mappings || "string" === typeof bb._mappings || Array.isArray(bb.sections))
        }
        loadAnnotation(bb) {
          let Lb = bb.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Lb) return;
          let Qb = bb.lastIndexOf(Lb.pop()),
            Yb = bb.indexOf("*/", Qb);
          Qb > -1 && Yb > -1 && (this.annotation = this.getAnnotationURL(bb.substring(Qb, Yb)))
        }
        loadFile(bb) {
          if (this.root = Vb(bb), Qb(bb)) return this.mapFile = bb, Yb(bb, "utf-8").toString().trim()
        }
        loadMap(Qb, Yb) {
          if (!1 === Yb) return !1;
          if (Yb) {
            if ("string" === typeof Yb) return Yb;
            if ("function" !== typeof Yb) {
              if (Yb instanceof bb) return Lb.fromSourceMap(Yb).toString();
              if (Yb instanceof Lb) return Yb.toString();
              if (this.isMap(Yb)) return JSON.stringify(Yb);
              throw new Error("Unsupported previous source map format: " + Yb.toString())
            } {
              let bb = Yb(Qb);
              if (bb) {
                let Lb = this.loadFile(bb);
                if (!Lb) throw new Error("Unable to load previous source map: " + bb.toString());
                return Lb
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let bb = this.annotation;
              return Qb && (bb = Hb(Vb(Qb), bb)), this.loadFile(bb)
            }
          }
        }
        startWith(bb, Lb) {
          return !!bb && bb.substr(0, Lb.length) === Lb
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return jL = Sb, Sb.default = Sb, jL
    }

    function MQ() {
      if (OL) return EL;
      OL = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = iL, {
        fileURLToPath: Qb,
        pathToFileURL: Yb
      } = iL, {
        isAbsolute: Vb,
        resolve: Hb
      } = iL, {
        nanoid: Sb
      } = KQ(), rb = iL, fb = NL(), mb = pQ(), Ab = Symbol("fromOffsetCache"), Fb = Boolean(bb && Lb), wb = Boolean(Hb && Vb);
      class Xb {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === bb || "undefined" === typeof bb || "object" === typeof bb && !bb.toString) throw new Error(`PostCSS received ${bb} instead of CSS string`);
          if (this.css = bb.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Lb.from && (!wb || /^\w+:\/\//.test(Lb.from) || Vb(Lb.from) ? this.file = Lb.from : this.file = Hb(Lb.from)), wb && Fb) {
            let bb = new mb(this.css, Lb);
            if (bb.text) {
              this.map = bb;
              let Lb = bb.consumer().file;
              !this.file && Lb && (this.file = this.mapResolve(Lb))
            }
          }
          this.file || (this.id = "<input css " + Sb(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(bb, Lb, Qb) {
          let Vb, Hb, Sb, rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Lb && "object" === typeof Lb) {
            let bb = Lb,
              Yb = Qb;
            if ("number" === typeof bb.offset) {
              let Yb = this.fromOffset(bb.offset);
              Lb = Yb.line, Qb = Yb.col
            } else Lb = bb.line, Qb = bb.column;
            if ("number" === typeof Yb.offset) {
              let bb = this.fromOffset(Yb.offset);
              Hb = bb.line, Sb = bb.col
            } else Hb = Yb.line, Sb = Yb.column
          } else if (!Qb) {
            let bb = this.fromOffset(Lb);
            Lb = bb.line, Qb = bb.col
          }
          let mb = this.origin(Lb, Qb, Hb, Sb);
          return Vb = mb ? new fb(bb, void 0 === mb.endLine ? mb.line : {
            column: mb.column,
            line: mb.line
          }, void 0 === mb.endLine ? mb.column : {
            column: mb.endColumn,
            line: mb.endLine
          }, mb.source, mb.file, rb.plugin) : new fb(bb, void 0 === Hb ? Lb : {
            column: Qb,
            line: Lb
          }, void 0 === Hb ? Qb : {
            column: Sb,
            line: Hb
          }, this.css, this.file, rb.plugin), Vb.input = {
            column: Qb,
            endColumn: Sb,
            endLine: Hb,
            line: Lb,
            source: this.css
          }, this.file && (Yb && (Vb.input.url = Yb(this.file).toString()), Vb.input.file = this.file), Vb
        }
        fromOffset(bb) {
          let Lb, Qb;
          if (this[Ab]) Qb = this[Ab];
          else {
            let bb = this.css.split("\n");
            Qb = new Array(bb.length);
            let Lb = 0;
            for (let Yb = 0, Vb = bb.length; Yb < Vb; Yb++) Qb[Yb] = Lb, Lb += bb[Yb].length + 1;
            this[Ab] = Qb
          }
          Lb = Qb[Qb.length - 1];
          let Yb = 0;
          if (bb >= Lb) Yb = Qb.length - 1;
          else {
            let Lb, Vb = Qb.length - 2;
            for (; Yb < Vb;)
              if (Lb = Yb + (Vb - Yb >> 1), bb < Qb[Lb]) Vb = Lb - 1;
              else {
                if (!(bb >= Qb[Lb + 1])) {
                  Yb = Lb;
                  break
                }
                Yb = Lb + 1
              }
          }
          return {
            col: bb - Qb[Yb] + 1,
            line: Yb + 1
          }
        }
        mapResolve(bb) {
          return /^\w+:\/\//.test(bb) ? bb : Hb(this.map.consumer().sourceRoot || this.map.root || ".", bb)
        }
        origin(bb, Lb, Hb, Sb) {
          if (!this.map) return !1;
          let rb, fb, mb = this.map.consumer(),
            Ab = mb.originalPositionFor({
              column: Lb,
              line: bb
            });
          if (!Ab.source) return !1;
          "number" === typeof Hb && (rb = mb.originalPositionFor({
            column: Sb,
            line: Hb
          })), fb = Vb(Ab.source) ? Yb(Ab.source) : new URL(Ab.source, this.map.consumer().sourceRoot || Yb(this.map.mapFile));
          let Fb = {
            column: Ab.column,
            endColumn: rb && rb.column,
            endLine: rb && rb.line,
            line: Ab.line,
            url: fb.toString()
          };
          if ("file:" === fb.protocol) {
            if (!Qb) throw new Error("file: protocol is not available in this PostCSS build");
            Fb.file = Qb(fb)
          }
          let wb = mb.sourceContentFor(Ab.source);
          return wb && (Fb.source = wb), Fb
        }
        toJSON() {
          let bb = {};
          for (let Lb of ["hasBOM", "css", "file", "id"]) null != this[Lb] && (bb[Lb] = this[Lb]);
          return this.map && (bb.map = {
            ...this.map
          }, bb.map.consumerCache && (bb.map.consumerCache = void 0)), bb
        }
        get from() {
          return this.file || this.id
        }
      }
      return EL = Xb, Xb.default = Xb, rb && rb.registerInput && rb.registerInput(Xb), EL
    }

    function oQ() {
      if (hL) return BL;
      hL = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = iL, {
        dirname: Qb,
        relative: Yb,
        resolve: Vb,
        sep: Hb
      } = iL, {
        pathToFileURL: Sb
      } = iL, rb = MQ(), fb = Boolean(bb && Lb), mb = Boolean(Qb && Vb && Yb && Hb);
      return BL = class {
        constructor(bb, Lb, Qb, Yb) {
          this.stringify = bb, this.mapOpts = Qb.map || {}, this.root = Lb, this.opts = Qb, this.css = Yb, this.originalCSS = Yb, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let bb;
          bb = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Lb = "\n";
          this.css.includes("\r\n") && (Lb = "\r\n"), this.css += Lb + "/*# sourceMappingURL=" + bb + " */"
        }
        applyPrevMaps() {
          for (let Lb of this.previous()) {
            let Yb, Vb = this.toUrl(this.path(Lb.file)),
              Hb = Lb.root || Qb(Lb.file);
            !1 === this.mapOpts.sourcesContent ? (Yb = new bb(Lb.text), Yb.sourcesContent && (Yb.sourcesContent = null)) : Yb = Lb.consumer(), this.map.applySourceMap(Yb, Vb, this.toUrl(this.path(Hb)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let bb;
              for (let Lb = this.root.nodes.length - 1; Lb >= 0; Lb--) bb = this.root.nodes[Lb], "comment" === bb.type && 0 === bb.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Lb)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), mb && fb && this.isMap()) return this.generateMap();
          {
            let bb = "";
            return this.stringify(this.root, (Lb => {
              bb += Lb
            })), [bb]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let bb = this.previous()[0].consumer();
            bb.file = this.outputFile(), this.map = Lb.fromSourceMap(bb, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Lb({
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
          this.css = "", this.map = new Lb({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let bb, Qb, Yb = 1,
            Vb = 1,
            Hb = "<no source>",
            Sb = {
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
          this.stringify(this.root, ((Lb, rb, fb) => {
            if (this.css += Lb, rb && "end" !== fb && (Sb.generated.line = Yb, Sb.generated.column = Vb - 1, rb.source && rb.source.start ? (Sb.source = this.sourcePath(rb), Sb.original.line = rb.source.start.line, Sb.original.column = rb.source.start.column - 1, this.map.addMapping(Sb)) : (Sb.source = Hb, Sb.original.line = 1, Sb.original.column = 0, this.map.addMapping(Sb))), bb = Lb.match(/\n/g), bb ? (Yb += bb.length, Qb = Lb.lastIndexOf("\n"), Vb = Lb.length - Qb) : Vb += Lb.length, rb && "start" !== fb) {
              let bb = rb.parent || {
                raws: {}
              };
              ("decl" === rb.type || "atrule" === rb.type && !rb.nodes) && rb === bb.last && !bb.raws.semicolon || (rb.source && rb.source.end ? (Sb.source = this.sourcePath(rb), Sb.original.line = rb.source.end.line, Sb.original.column = rb.source.end.column - 1, Sb.generated.line = Yb, Sb.generated.column = Vb - 2, this.map.addMapping(Sb)) : (Sb.source = Hb, Sb.original.line = 1, Sb.original.column = 0, Sb.generated.line = Yb, Sb.generated.column = Vb - 1, this.map.addMapping(Sb)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((bb => bb.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let bb = this.mapOpts.annotation;
          return ("undefined" === typeof bb || !0 === bb) && (!this.previous().length || this.previous().some((bb => bb.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((bb => bb.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(bb) {
          if (this.mapOpts.absolute) return bb;
          if (60 === bb.charCodeAt(0)) return bb;
          if (/^\w+:\/\//.test(bb)) return bb;
          let Lb = this.memoizedPaths.get(bb);
          if (Lb) return Lb;
          let Hb = this.opts.to ? Qb(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Hb = Qb(Vb(Hb, this.mapOpts.annotation)));
          let Sb = Yb(Hb, bb);
          return this.memoizedPaths.set(bb, Sb), Sb
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((bb => {
              if (bb.source && bb.source.input.map) {
                let Lb = bb.source.input.map;
                this.previousMaps.includes(Lb) || this.previousMaps.push(Lb)
              }
            }));
            else {
              let bb = new rb(this.originalCSS, this.opts);
              bb.map && this.previousMaps.push(bb.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let bb = {};
          if (this.root) this.root.walk((Lb => {
            if (Lb.source) {
              let Qb = Lb.source.input.from;
              if (Qb && !bb[Qb]) {
                bb[Qb] = !0;
                let Yb = this.usesFileUrls ? this.toFileUrl(Qb) : this.toUrl(this.path(Qb));
                this.map.setSourceContent(Yb, Lb.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let bb = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(bb, this.css)
          }
        }
        sourcePath(bb) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(bb.source.input.from) : this.toUrl(this.path(bb.source.input.from))
        }
        toBase64(bb) {
          return Buffer ? Buffer.from(bb).toString("base64") : window.btoa(unescape(encodeURIComponent(bb)))
        }
        toFileUrl(bb) {
          let Lb = this.memoizedFileURLs.get(bb);
          if (Lb) return Lb;
          if (Sb) {
            let Lb = Sb(bb).toString();
            return this.memoizedFileURLs.set(bb, Lb), Lb
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(bb) {
          let Lb = this.memoizedURLs.get(bb);
          if (Lb) return Lb;
          "\\" === Hb && (bb = bb.replace(/\\/g, "/"));
          let Qb = encodeURI(bb).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(bb, Qb), Qb
        }
      }
    }

    function jQ() {
      if (CL) return tL;
      CL = 1;
      let bb = JQ();
      class Lb extends bb {
        constructor(bb) {
          super(bb), this.type = "comment"
        }
      }
      return tL = Lb, Lb.default = Lb, tL
    }

    function IQ() {
      if (uL) return qL;
      uL = 1;
      let bb, Lb, Qb, Yb, {
          isClean: Vb,
          my: Hb
        } = zQ(),
        Sb = eQ(),
        rb = jQ(),
        fb = JQ();

      function mb(bb) {
        return bb.map((bb => (bb.nodes && (bb.nodes = mb(bb.nodes)), delete bb.source, bb)))
      }

      function Ab(bb) {
        if (bb[Vb] = !1, bb.proxyOf.nodes)
          for (let Lb of bb.proxyOf.nodes) Ab(Lb)
      }
      class Fb extends fb {
        append() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          for (let Yb of Lb) {
            let bb = this.normalize(Yb, this.last);
            for (let Lb of bb) this.proxyOf.nodes.push(Lb)
          }
          return this.markDirty(), this
        }
        cleanRaws(bb) {
          if (super.cleanRaws(bb), this.nodes)
            for (let Lb of this.nodes) Lb.cleanRaws(bb)
        }
        each(bb) {
          if (!this.proxyOf.nodes) return;
          let Lb, Qb, Yb = this.getIterator();
          for (; this.indexes[Yb] < this.proxyOf.nodes.length && (Lb = this.indexes[Yb], Qb = bb(this.proxyOf.nodes[Lb], Lb), !1 !== Qb);) this.indexes[Yb] += 1;
          return delete this.indexes[Yb], Qb
        }
        every(bb) {
          return this.nodes.every(bb)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let bb = this.lastEach;
          return this.indexes[bb] = 0, bb
        }
        getProxyProcessor() {
          return {
            get: (bb, Lb) => "proxyOf" === Lb ? bb : bb[Lb] ? "each" === Lb || "string" === typeof Lb && Lb.startsWith("walk") ? function() {
              for (var Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
              return bb[Lb](...Yb.map((bb => "function" === typeof bb ? (Lb, Qb) => bb(Lb.toProxy(), Qb) : bb)))
            } : "every" === Lb || "some" === Lb ? Qb => bb[Lb]((function(bb) {
              for (var Lb = arguments.length, Yb = new Array(Lb > 1 ? Lb - 1 : 0), Vb = 1; Vb < Lb; Vb++) Yb[Vb - 1] = arguments[Vb];
              return Qb(bb.toProxy(), ...Yb)
            })) : "root" === Lb ? () => bb.root().toProxy() : "nodes" === Lb ? bb.nodes.map((bb => bb.toProxy())) : "first" === Lb || "last" === Lb ? bb[Lb].toProxy() : bb[Lb] : bb[Lb],
            set: (bb, Lb, Qb) => (bb[Lb] === Qb || (bb[Lb] = Qb, "name" !== Lb && "params" !== Lb && "selector" !== Lb || bb.markDirty()), !0)
          }
        }
        index(bb) {
          return "number" === typeof bb ? bb : (bb.proxyOf && (bb = bb.proxyOf), this.proxyOf.nodes.indexOf(bb))
        }
        insertAfter(bb, Lb) {
          let Qb, Yb = this.index(bb),
            Vb = this.normalize(Lb, this.proxyOf.nodes[Yb]).reverse();
          Yb = this.index(bb);
          for (let Hb of Vb) this.proxyOf.nodes.splice(Yb + 1, 0, Hb);
          for (let Hb in this.indexes) Qb = this.indexes[Hb], Yb < Qb && (this.indexes[Hb] = Qb + Vb.length);
          return this.markDirty(), this
        }
        insertBefore(bb, Lb) {
          let Qb, Yb = this.index(bb),
            Vb = 0 === Yb && "prepend",
            Hb = this.normalize(Lb, this.proxyOf.nodes[Yb], Vb).reverse();
          Yb = this.index(bb);
          for (let Sb of Hb) this.proxyOf.nodes.splice(Yb, 0, Sb);
          for (let Sb in this.indexes) Qb = this.indexes[Sb], Yb <= Qb && (this.indexes[Sb] = Qb + Hb.length);
          return this.markDirty(), this
        }
        normalize(Yb, fb) {
          if ("string" === typeof Yb) Yb = mb(bb(Yb).nodes);
          else if ("undefined" === typeof Yb) Yb = [];
          else if (Array.isArray(Yb)) {
            Yb = Yb.slice(0);
            for (let bb of Yb) bb.parent && bb.parent.removeChild(bb, "ignore")
          } else if ("root" === Yb.type && "document" !== this.type) {
            Yb = Yb.nodes.slice(0);
            for (let bb of Yb) bb.parent && bb.parent.removeChild(bb, "ignore")
          } else if (Yb.type) Yb = [Yb];
          else if (Yb.prop) {
            if ("undefined" === typeof Yb.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Yb.value && (Yb.value = String(Yb.value)), Yb = [new Sb(Yb)]
          } else if (Yb.selector) Yb = [new Lb(Yb)];
          else if (Yb.name) Yb = [new Qb(Yb)];
          else {
            if (!Yb.text) throw new Error("Unknown node type in node creation");
            Yb = [new rb(Yb)]
          }
          return Yb.map((bb => (bb[Hb] || Fb.rebuild(bb), (bb = bb.proxyOf).parent && bb.parent.removeChild(bb), bb[Vb] && Ab(bb), "undefined" === typeof bb.raws.before && fb && "undefined" !== typeof fb.raws.before && (bb.raws.before = fb.raws.before.replace(/\S/g, "")), bb.parent = this.proxyOf, bb)))
        }
        prepend() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          Lb = Lb.reverse();
          for (let Yb of Lb) {
            let bb = this.normalize(Yb, this.first, "prepend").reverse();
            for (let Lb of bb) this.proxyOf.nodes.unshift(Lb);
            for (let Lb in this.indexes) this.indexes[Lb] = this.indexes[Lb] + bb.length
          }
          return this.markDirty(), this
        }
        push(bb) {
          return bb.parent = this, this.proxyOf.nodes.push(bb), this
        }
        removeAll() {
          for (let bb of this.proxyOf.nodes) bb.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(bb) {
          let Lb;
          bb = this.index(bb), this.proxyOf.nodes[bb].parent = void 0, this.proxyOf.nodes.splice(bb, 1);
          for (let Qb in this.indexes) Lb = this.indexes[Qb], Lb >= bb && (this.indexes[Qb] = Lb - 1);
          return this.markDirty(), this
        }
        replaceValues(bb, Lb, Qb) {
          return Qb || (Qb = Lb, Lb = {}), this.walkDecls((Yb => {
            Lb.props && !Lb.props.includes(Yb.prop) || Lb.fast && !Yb.value.includes(Lb.fast) || (Yb.value = Yb.value.replace(bb, Qb))
          })), this.markDirty(), this
        }
        some(bb) {
          return this.nodes.some(bb)
        }
        walk(bb) {
          return this.each(((Lb, Qb) => {
            let Yb;
            try {
              Yb = bb(Lb, Qb)
            } catch (Vb) {
              throw Lb.addToError(Vb)
            }
            return !1 !== Yb && Lb.walk && (Yb = Lb.walk(bb)), Yb
          }))
        }
        walkAtRules(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("atrule" === Qb.type && bb.test(Qb.name)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("atrule" === Qb.type && Qb.name === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("atrule" === bb.type) return Lb(bb, Qb)
          })))
        }
        walkComments(bb) {
          return this.walk(((Lb, Qb) => {
            if ("comment" === Lb.type) return bb(Lb, Qb)
          }))
        }
        walkDecls(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("decl" === Qb.type && bb.test(Qb.prop)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("decl" === Qb.type && Qb.prop === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("decl" === bb.type) return Lb(bb, Qb)
          })))
        }
        walkRules(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("rule" === Qb.type && bb.test(Qb.selector)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("rule" === Qb.type && Qb.selector === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("rule" === bb.type) return Lb(bb, Qb)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Fb.registerParse = Lb => {
        bb = Lb
      }, Fb.registerRule = bb => {
        Lb = bb
      }, Fb.registerAtRule = bb => {
        Qb = bb
      }, Fb.registerRoot = bb => {
        Yb = bb
      }, qL = Fb, Fb.default = Fb, Fb.rebuild = bb => {
        "atrule" === bb.type ? Object.setPrototypeOf(bb, Qb.prototype) : "rule" === bb.type ? Object.setPrototypeOf(bb, Lb.prototype) : "decl" === bb.type ? Object.setPrototypeOf(bb, Sb.prototype) : "comment" === bb.type ? Object.setPrototypeOf(bb, rb.prototype) : "root" === bb.type && Object.setPrototypeOf(bb, Yb.prototype), bb[Hb] = !0, bb.nodes && bb.nodes.forEach((bb => {
          Fb.rebuild(bb)
        }))
      }, qL
    }

    function EQ() {
      if (yL) return cL;
      yL = 1;
      let bb, Lb, Qb = IQ();
      class Yb extends Qb {
        constructor(bb) {
          super({
            type: "document",
            ...bb
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new bb(new Lb, this, Qb).stringify()
        }
      }
      return Yb.registerLazyResult = Lb => {
        bb = Lb
      }, Yb.registerProcessor = bb => {
        Lb = bb
      }, cL = Yb, Yb.default = Yb, cL
    }

    function OQ() {
      if (DL) return WL;
      DL = 1;
      let bb = {};
      return WL = function(Lb) {
        bb[Lb] || (bb[Lb] = !0, "undefined" !== typeof console && console.warn && console.warn(Lb))
      }
    }

    function BQ() {
      if (ZL) return UL;
      ZL = 1;
      class bb {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = bb, Lb.node && Lb.node.source) {
            let bb = Lb.node.rangeBy(Lb);
            this.line = bb.start.line, this.column = bb.start.column, this.endLine = bb.end.line, this.endColumn = bb.end.column
          }
          for (let Qb in Lb) this[Qb] = Lb[Qb]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return UL = bb, bb.default = bb, UL
    }

    function hQ() {
      if (vL) return nL;
      vL = 1;
      let bb = BQ();
      class Lb {
        constructor(bb, Lb, Qb) {
          this.processor = bb, this.messages = [], this.root = Lb, this.opts = Qb, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Qb.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qb.plugin = this.lastPlugin.postcssPlugin);
          let Yb = new bb(Lb, Qb);
          return this.messages.push(Yb), Yb
        }
        warnings() {
          return this.messages.filter((bb => "warning" === bb.type))
        }
        get content() {
          return this.css
        }
      }
      return nL = Lb, Lb.default = Lb, nL
    }

    function tQ() {
      if (LQ) return bQ;
      LQ = 1;
      let bb = IQ();
      class Lb extends bb {
        constructor(bb) {
          super(bb), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return bQ = Lb, Lb.default = Lb, bb.registerAtRule(Lb), bQ
    }

    function CQ() {
      if (YQ) return QQ;
      YQ = 1;
      let bb, Lb, Qb = IQ();
      class Yb extends Qb {
        constructor(bb) {
          super(bb), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(bb, Lb, Qb) {
          let Yb = super.normalize(bb);
          if (Lb)
            if ("prepend" === Qb) this.nodes.length > 1 ? Lb.raws.before = this.nodes[1].raws.before : delete Lb.raws.before;
            else if (this.first !== Lb)
            for (let Vb of Yb) Vb.raws.before = Lb.raws.before;
          return Yb
        }
        removeChild(bb, Lb) {
          let Qb = this.index(bb);
          return !Lb && 0 === Qb && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Qb].raws.before), super.removeChild(bb)
        }
        toResult() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new bb(new Lb, this, Qb).stringify()
        }
      }
      return Yb.registerLazyResult = Lb => {
        bb = Lb
      }, Yb.registerProcessor = bb => {
        Lb = bb
      }, QQ = Yb, Yb.default = Yb, Qb.registerRoot(Yb), QQ
    }

    function qQ() {
      if (HQ) return VQ;
      HQ = 1;
      let bb = {
        comma: Lb => bb.split(Lb, [","], !0),
        space: Lb => bb.split(Lb, [" ", "\n", "\t"]),
        split(bb, Lb, Qb) {
          let Yb = [],
            Vb = "",
            Hb = !1,
            Sb = 0,
            rb = !1,
            fb = "",
            mb = !1;
          for (let Ab of bb) mb ? mb = !1 : "\\" === Ab ? mb = !0 : rb ? Ab === fb && (rb = !1) : '"' === Ab || "'" === Ab ? (rb = !0, fb = Ab) : "(" === Ab ? Sb += 1 : ")" === Ab ? Sb > 0 && (Sb -= 1) : 0 === Sb && Lb.includes(Ab) && (Hb = !0), Hb ? ("" !== Vb && Yb.push(Vb.trim()), Vb = "", Hb = !1) : Vb += Ab;
          return (Qb || "" !== Vb) && Yb.push(Vb.trim()), Yb
        }
      };
      return VQ = bb, bb.default = bb, VQ
    }

    function uQ() {
      if (rQ) return SQ;
      rQ = 1;
      let bb = IQ(),
        Lb = qQ();
      class Qb extends bb {
        constructor(bb) {
          super(bb), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Lb.comma(this.selector)
        }
        set selectors(bb) {
          let Lb = this.selector ? this.selector.match(/,\s*/) : null,
            Qb = Lb ? Lb[0] : "," + this.raw("between", "beforeOpen");
          this.selector = bb.join(Qb)
        }
      }
      return SQ = Qb, Qb.default = Qb, bb.registerRule(Qb), SQ
    }

    function cQ() {
      if (mQ) return fQ;
      mQ = 1;
      let bb = eQ(),
        Lb = function() {
          if (dL) return RL;
          dL = 1;
          const bb = "'".charCodeAt(0),
            Lb = '"'.charCodeAt(0),
            Qb = "\\".charCodeAt(0),
            Yb = "/".charCodeAt(0),
            Vb = "\n".charCodeAt(0),
            Hb = " ".charCodeAt(0),
            Sb = "\f".charCodeAt(0),
            rb = "\t".charCodeAt(0),
            fb = "\r".charCodeAt(0),
            mb = "[".charCodeAt(0),
            Ab = "]".charCodeAt(0),
            Fb = "(".charCodeAt(0),
            wb = ")".charCodeAt(0),
            Xb = "{".charCodeAt(0),
            Gb = "}".charCodeAt(0),
            Tb = ";".charCodeAt(0),
            kb = "*".charCodeAt(0),
            ib = ":".charCodeAt(0),
            ab = "@".charCodeAt(0),
            lb = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Nb = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            sb = /.[\r\n"'(/\\]/,
            xb = /[\da-f]/i;
          return RL = function(zb) {
            let Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ob = zb.css.valueOf(),
              Bb = Eb.ignoreErrors,
              hb = Ob.length,
              tb = 0,
              Cb = [],
              qb = [];

            function ub(bb) {
              throw zb.error("Unclosed " + bb, tb)
            }
            return {
              back: function(bb) {
                qb.push(bb)
              },
              endOfFile: function() {
                return 0 === qb.length && tb >= hb
              },
              nextToken: function(zb) {
                if (qb.length) return qb.pop();
                if (tb >= hb) return;
                let Eb = !!zb && zb.ignoreUnclosed;
                switch (Pb = Ob.charCodeAt(tb), Pb) {
                  case Vb:
                  case Hb:
                  case rb:
                  case fb:
                  case Sb:
                    gb = tb;
                    do {
                      gb += 1, Pb = Ob.charCodeAt(gb)
                    } while (Pb === Hb || Pb === Vb || Pb === rb || Pb === fb || Pb === Sb);
                    Ib = ["space", Ob.slice(tb, gb)], tb = gb - 1;
                    break;
                  case mb:
                  case Ab:
                  case Xb:
                  case Gb:
                  case ib:
                  case Tb:
                  case wb: {
                    let bb = String.fromCharCode(Pb);
                    Ib = [bb, bb, tb];
                    break
                  }
                  case Fb:
                    if (ob = Cb.length ? Cb.pop()[1] : "", jb = Ob.charCodeAt(tb + 1), "url" === ob && jb !== bb && jb !== Lb && jb !== Hb && jb !== Vb && jb !== rb && jb !== Sb && jb !== fb) {
                      gb = tb;
                      do {
                        if (pb = !1, gb = Ob.indexOf(")", gb + 1), -1 === gb) {
                          if (Bb || Eb) {
                            gb = tb;
                            break
                          }
                          ub("bracket")
                        }
                        for (Mb = gb; Ob.charCodeAt(Mb - 1) === Qb;) Mb -= 1, pb = !pb
                      } while (pb);
                      Ib = ["brackets", Ob.slice(tb, gb + 1), tb, gb], tb = gb
                    } else gb = Ob.indexOf(")", tb + 1), eb = Ob.slice(tb, gb + 1), -1 === gb || sb.test(eb) ? Ib = ["(", "(", tb] : (Ib = ["brackets", eb, tb, gb], tb = gb);
                    break;
                  case bb:
                  case Lb:
                    Jb = Pb === bb ? "'" : '"', gb = tb;
                    do {
                      if (pb = !1, gb = Ob.indexOf(Jb, gb + 1), -1 === gb) {
                        if (Bb || Eb) {
                          gb = tb + 1;
                          break
                        }
                        ub("string")
                      }
                      for (Mb = gb; Ob.charCodeAt(Mb - 1) === Qb;) Mb -= 1, pb = !pb
                    } while (pb);
                    Ib = ["string", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  case ab:
                    lb.lastIndex = tb + 1, lb.test(Ob), gb = 0 === lb.lastIndex ? Ob.length - 1 : lb.lastIndex - 2, Ib = ["at-word", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  case Qb:
                    for (gb = tb, Kb = !0; Ob.charCodeAt(gb + 1) === Qb;) gb += 1, Kb = !Kb;
                    if (Pb = Ob.charCodeAt(gb + 1), Kb && Pb !== Yb && Pb !== Hb && Pb !== Vb && Pb !== rb && Pb !== fb && Pb !== Sb && (gb += 1, xb.test(Ob.charAt(gb)))) {
                      for (; xb.test(Ob.charAt(gb + 1));) gb += 1;
                      Ob.charCodeAt(gb + 1) === Hb && (gb += 1)
                    }
                    Ib = ["word", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  default:
                    Pb === Yb && Ob.charCodeAt(tb + 1) === kb ? (gb = Ob.indexOf("*/", tb + 2) + 1, 0 === gb && (Bb || Eb ? gb = Ob.length : ub("comment")), Ib = ["comment", Ob.slice(tb, gb + 1), tb, gb], tb = gb) : (Nb.lastIndex = tb + 1, Nb.test(Ob), gb = 0 === Nb.lastIndex ? Ob.length - 1 : Nb.lastIndex - 2, Ib = ["word", Ob.slice(tb, gb + 1), tb, gb], Cb.push(Ib), tb = gb)
                }
                return tb++, Ib
              },
              position: function() {
                return tb
              }
            }
          }, RL
        }(),
        Qb = jQ(),
        Yb = tQ(),
        Vb = CQ(),
        Hb = uQ();
      const Sb = {
        empty: !0,
        space: !0
      };
      return fQ = class {
        constructor(bb) {
          this.input = bb, this.root = new Vb, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: bb,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(bb) {
          let Lb, Qb, Vb, Hb = new Yb;
          Hb.name = bb[1].slice(1), "" === Hb.name && this.unnamedAtrule(Hb, bb), this.init(Hb, bb[2]);
          let Sb = !1,
            rb = !1,
            fb = [],
            mb = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Lb = (bb = this.tokenizer.nextToken())[0], "(" === Lb || "[" === Lb ? mb.push("(" === Lb ? ")" : "]") : "{" === Lb && mb.length > 0 ? mb.push("}") : Lb === mb[mb.length - 1] && mb.pop(), 0 === mb.length) {
              if (";" === Lb) {
                Hb.source.end = this.KJ(bb[2]), Hb.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Lb) {
                rb = !0;
                break
              }
              if ("}" === Lb) {
                if (fb.length > 0) {
                  for (Vb = fb.length - 1, Qb = fb[Vb]; Qb && "space" === Qb[0];) Qb = fb[--Vb];
                  Qb && (Hb.source.end = this.KJ(Qb[3] || Qb[2]), Hb.source.end.offset++)
                }
                this.end(bb);
                break
              }
              fb.push(bb)
            } else fb.push(bb);
            if (this.tokenizer.endOfFile()) {
              Sb = !0;
              break
            }
          }
          Hb.raws.between = this.spacesAndCommentsFromEnd(fb), fb.length ? (Hb.raws.afterName = this.spacesAndCommentsFromStart(fb), this.raw(Hb, "params", fb), Sb && (bb = fb[fb.length - 1], Hb.source.end = this.KJ(bb[3] || bb[2]), Hb.source.end.offset++, this.spaces = Hb.raws.between, Hb.raws.between = "")) : (Hb.raws.afterName = "", Hb.params = ""), rb && (Hb.nodes = [], this.current = Hb)
        }
        checkMissedSemicolon(bb) {
          let Lb = this.colon(bb);
          if (!1 === Lb) return;
          let Qb, Yb = 0;
          for (let Vb = Lb - 1; Vb >= 0 && (Qb = bb[Vb], "space" === Qb[0] || (Yb += 1, 2 !== Yb)); Vb--);
          throw this.input.error("Missed semicolon", "word" === Qb[0] ? Qb[3] + 1 : Qb[2])
        }
        colon(bb) {
          let Lb, Qb, Yb, Vb = 0;
          for (let [Hb, Sb] of bb.entries()) {
            if (Lb = Sb, Qb = Lb[0], "(" === Qb && (Vb += 1), ")" === Qb && (Vb -= 1), 0 === Vb && ":" === Qb) {
              if (Yb) {
                if ("word" === Yb[0] && "progid" === Yb[1]) continue;
                return Hb
              }
              this.doubleColon(Lb)
            }
            Yb = Lb
          }
          return !1
        }
        comment(bb) {
          let Lb = new Qb;
          this.init(Lb, bb[2]), Lb.source.end = this.KJ(bb[3] || bb[2]), Lb.source.end.offset++;
          let Yb = bb[1].slice(2, -2);
          if (/^\s*$/.test(Yb)) Lb.text = "", Lb.raws.left = Yb, Lb.raws.right = "";
          else {
            let bb = Yb.match(/^(\s*)([^]*\S)(\s*)$/);
            Lb.text = bb[2], Lb.raws.left = bb[1], Lb.raws.right = bb[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Lb(this.input)
        }
        decl(Lb, Qb) {
          let Yb = new bb;
          this.init(Yb, Lb[0][2]);
          let Vb, Hb = Lb[Lb.length - 1];
          for (";" === Hb[0] && (this.semicolon = !0, Lb.pop()), Yb.source.end = this.KJ(Hb[3] || Hb[2] || function(bb) {
              for (let Lb = bb.length - 1; Lb >= 0; Lb--) {
                let Qb = bb[Lb],
                  Yb = Qb[3] || Qb[2];
                if (Yb) return Yb
              }
            }(Lb)), Yb.source.end.offset++;
            "word" !== Lb[0][0];) 1 === Lb.length && this.unknownWord(Lb), Yb.raws.before += Lb.shift()[1];
          for (Yb.source.start = this.KJ(Lb[0][2]), Yb.prop = ""; Lb.length;) {
            let bb = Lb[0][0];
            if (":" === bb || "space" === bb || "comment" === bb) break;
            Yb.prop += Lb.shift()[1]
          }
          for (Yb.raws.between = ""; Lb.length;) {
            if (Vb = Lb.shift(), ":" === Vb[0]) {
              Yb.raws.between += Vb[1];
              break
            }
            "word" === Vb[0] && /\w/.test(Vb[1]) && this.unknownWord([Vb]), Yb.raws.between += Vb[1]
          }
          "_" !== Yb.prop[0] && "*" !== Yb.prop[0] || (Yb.raws.before += Yb.prop[0], Yb.prop = Yb.prop.slice(1));
          let Sb, rb = [];
          for (; Lb.length && (Sb = Lb[0][0], "space" === Sb || "comment" === Sb);) rb.push(Lb.shift());
          this.precheckMissedSemicolon(Lb);
          for (let bb = Lb.length - 1; bb >= 0; bb--) {
            if (Vb = Lb[bb], "!important" === Vb[1].toLowerCase()) {
              Yb.important = !0;
              let Qb = this.stringFrom(Lb, bb);
              Qb = this.spacesFromEnd(Lb) + Qb, " !important" !== Qb && (Yb.raws.important = Qb);
              break
            }
            if ("important" === Vb[1].toLowerCase()) {
              let Qb = Lb.slice(0),
                Vb = "";
              for (let Lb = bb; Lb > 0; Lb--) {
                let bb = Qb[Lb][0];
                if (0 === Vb.trim().indexOf("!") && "space" !== bb) break;
                Vb = Qb.pop()[1] + Vb
              }
              0 === Vb.trim().indexOf("!") && (Yb.important = !0, Yb.raws.important = Vb, Lb = Qb)
            }
            if ("space" !== Vb[0] && "comment" !== Vb[0]) break
          }
          Lb.some((bb => "space" !== bb[0] && "comment" !== bb[0])) && (Yb.raws.between += rb.map((bb => bb[1])).join(""), rb = []), this.raw(Yb, "value", rb.concat(Lb), Qb), Yb.value.includes(":") && !Qb && this.checkMissedSemicolon(Lb)
        }
        doubleColon(bb) {
          throw this.input.error("Double colon", {
            offset: bb[2]
          }, {
            offset: bb[2] + bb[1].length
          })
        }
        emptyRule(bb) {
          let Lb = new Hb;
          this.init(Lb, bb[2]), Lb.selector = "", Lb.raws.between = "", this.current = Lb
        }
        end(bb) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.KJ(bb[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(bb)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.KJ(this.tokenizer.position())
        }
        freeSemicolon(bb) {
          if (this.spaces += bb[1], this.current.nodes) {
            let bb = this.current.nodes[this.current.nodes.length - 1];
            bb && "rule" === bb.type && !bb.raws.ownSemicolon && (bb.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        KJ(bb) {
          let Lb = this.input.fromOffset(bb);
          return {
            column: Lb.col,
            line: Lb.line,
            offset: bb
          }
        }
        init(bb, Lb) {
          this.current.push(bb), bb.source = {
            input: this.input,
            start: this.KJ(Lb)
          }, bb.raws.before = this.spaces, this.spaces = "", "comment" !== bb.type && (this.semicolon = !1)
        }
        other(bb) {
          let Lb = !1,
            Qb = null,
            Yb = !1,
            Vb = null,
            Hb = [],
            Sb = bb[1].startsWith("--"),
            rb = [],
            fb = bb;
          for (; fb;) {
            if (Qb = fb[0], rb.push(fb), "(" === Qb || "[" === Qb) Vb || (Vb = fb), Hb.push("(" === Qb ? ")" : "]");
            else if (Sb && Yb && "{" === Qb) Vb || (Vb = fb), Hb.push("}");
            else if (0 === Hb.length) {
              if (";" === Qb) {
                if (Yb) return void this.decl(rb, Sb);
                break
              }
              if ("{" === Qb) return void this.rule(rb);
              if ("}" === Qb) {
                this.tokenizer.back(rb.pop()), Lb = !0;
                break
              }
              ":" === Qb && (Yb = !0)
            } else Qb === Hb[Hb.length - 1] && (Hb.pop(), 0 === Hb.length && (Vb = null));
            fb = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Lb = !0), Hb.length > 0 && this.unclosedBracket(Vb), Lb && Yb) {
            if (!Sb)
              for (; rb.length && (fb = rb[rb.length - 1][0], "space" === fb || "comment" === fb);) this.tokenizer.back(rb.pop());
            this.decl(rb, Sb)
          } else this.unknownWord(rb)
        }
        parse() {
          let bb;
          for (; !this.tokenizer.endOfFile();) switch (bb = this.tokenizer.nextToken(), bb[0]) {
            case "space":
              this.spaces += bb[1];
              break;
            case ";":
              this.freeSemicolon(bb);
              break;
            case "}":
              this.end(bb);
              break;
            case "comment":
              this.comment(bb);
              break;
            case "at-word":
              this.atrule(bb);
              break;
            case "{":
              this.emptyRule(bb);
              break;
            default:
              this.other(bb)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(bb, Lb, Qb, Yb) {
          let Vb, Hb, rb, fb, mb = Qb.length,
            Ab = "",
            Fb = !0;
          for (let wb = 0; wb < mb; wb += 1) Vb = Qb[wb], Hb = Vb[0], "space" !== Hb || wb !== mb - 1 || Yb ? "comment" === Hb ? (fb = Qb[wb - 1] ? Qb[wb - 1][0] : "empty", rb = Qb[wb + 1] ? Qb[wb + 1][0] : "empty", Sb[fb] || Sb[rb] || "," === Ab.slice(-1) ? Fb = !1 : Ab += Vb[1]) : Ab += Vb[1] : Fb = !1;
          if (!Fb) {
            let Yb = Qb.reduce(((bb, Lb) => bb + Lb[1]), "");
            bb.raws[Lb] = {
              raw: Yb,
              value: Ab
            }
          }
          bb[Lb] = Ab
        }
        rule(bb) {
          bb.pop();
          let Lb = new Hb;
          this.init(Lb, bb[0][2]), Lb.raws.between = this.spacesAndCommentsFromEnd(bb), this.raw(Lb, "selector", bb), this.current = Lb
        }
        spacesAndCommentsFromEnd(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[bb.length - 1][0], "space" === Lb || "comment" === Lb);) Qb = bb.pop()[1] + Qb;
          return Qb
        }
        spacesAndCommentsFromStart(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[0][0], "space" === Lb || "comment" === Lb);) Qb += bb.shift()[1];
          return Qb
        }
        spacesFromEnd(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[bb.length - 1][0], "space" === Lb);) Qb = bb.pop()[1] + Qb;
          return Qb
        }
        stringFrom(bb, Lb) {
          let Qb = "";
          for (let Yb = Lb; Yb < bb.length; Yb++) Qb += bb[Yb][1];
          return bb.splice(Lb, bb.length - Lb), Qb
        }
        unclosedBlock() {
          let bb = this.current.source.start;
          throw this.input.error("Unclosed block", bb.line, bb.column)
        }
        unclosedBracket(bb) {
          throw this.input.error("Unclosed bracket", {
            offset: bb[2]
          }, {
            offset: bb[2] + 1
          })
        }
        unexpectedClose(bb) {
          throw this.input.error("Unexpected }", {
            offset: bb[2]
          }, {
            offset: bb[2] + 1
          })
        }
        unknownWord(bb) {
          throw this.input.error("Unknown word", {
            offset: bb[0][2]
          }, {
            offset: bb[0][2] + bb[0][1].length
          })
        }
        unnamedAtrule(bb, Lb) {
          throw this.input.error("At-rule without name", {
            offset: Lb[2]
          }, {
            offset: Lb[2] + Lb[1].length
          })
        }
      }
    }

    function yQ() {
      if (FQ) return AQ;
      FQ = 1;
      let bb = IQ(),
        Lb = cQ(),
        Qb = MQ();

      function Yb(bb, Yb) {
        let Vb = new Qb(bb, Yb),
          Hb = new Lb(Vb);
        try {
          Hb.parse()
        } catch (Sb) {
          throw Sb
        }
        return Hb.root
      }
      return AQ = Yb, Yb.default = Yb, bb.registerParse(Yb), AQ
    }

    function WQ() {
      if (XQ) return wQ;
      XQ = 1;
      let {
        isClean: bb,
        my: Lb
      } = zQ(), Qb = oQ(), Yb = gQ(), Vb = IQ(), Hb = EQ(), Sb = (OQ(), hQ()), rb = yQ(), fb = CQ();
      const mb = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ab = {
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
        Fb = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function wb(bb) {
        return "object" === typeof bb && "function" === typeof bb.then
      }

      function Xb(bb) {
        let Lb = !1,
          Qb = mb[bb.type];
        return "decl" === bb.type ? Lb = bb.prop.toLowerCase() : "atrule" === bb.type && (Lb = bb.name.toLowerCase()), Lb && bb.append ? [Qb, Qb + "-" + Lb, 0, Qb + "Exit", Qb + "Exit-" + Lb] : Lb ? [Qb, Qb + "-" + Lb, Qb + "Exit", Qb + "Exit-" + Lb] : bb.append ? [Qb, 0, Qb + "Exit"] : [Qb, Qb + "Exit"]
      }

      function Gb(bb) {
        let Lb;
        return Lb = "document" === bb.type ? ["Document", 0, "DocumentExit"] : "root" === bb.type ? ["Root", 0, "RootExit"] : Xb(bb), {
          eventIndex: 0,
          events: Lb,
          iterator: 0,
          node: bb,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Tb(Lb) {
        return Lb[bb] = !1, Lb.nodes && Lb.nodes.forEach((bb => Tb(bb))), Lb
      }
      let kb = {};
      class ib {
        constructor(bb, Qb, Yb) {
          let Hb;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Qb || null === Qb || "root" !== Qb.type && "document" !== Qb.type)
            if (Qb instanceof ib || Qb instanceof Sb) Hb = Tb(Qb.root), Qb.map && ("undefined" === typeof Yb.map && (Yb.map = {}), Yb.map.inline || (Yb.map.inline = !1), Yb.map.prev = Qb.map);
            else {
              let bb = rb;
              Yb.syntax && (bb = Yb.syntax.parse), Yb.parser && (bb = Yb.parser), bb.parse && (bb = bb.parse);
              try {
                Hb = bb(Qb, Yb)
              } catch (fb) {
                this.processed = !0, this.error = fb
              }
              Hb && !Hb[Lb] && Vb.rebuild(Hb)
            }
          else Hb = Tb(Qb);
          this.result = new Sb(bb, Hb, Yb), this.helpers = {
            ...kb,
            postcss: kb,
            result: this.result
          }, this.plugins = this.processor.plugins.map((bb => "object" === typeof bb && bb.prepare ? {
            ...bb,
            ...bb.prepare(this.result)
          } : bb))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (bb) {
          return this.async().catch(bb)
        } finally(bb) {
          return this.async().then(bb, bb)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(bb, Lb) {
          let Qb = this.result.lastPlugin;
          try {
            Lb && Lb.addToError(bb), this.error = bb, "CssSyntaxError" !== bb.name || bb.plugin ? Qb.postcssVersion : (bb.plugin = Qb.postcssPlugin, bb.setMessage())
          } catch (Yb) {
            console && console.error && console.error(Yb)
          }
          return bb
        }
        prepareVisitors() {
          this.listeners = {};
          let bb = (bb, Lb, Qb) => {
            this.listeners[Lb] || (this.listeners[Lb] = []), this.listeners[Lb].push([bb, Qb])
          };
          for (let Lb of this.plugins)
            if ("object" === typeof Lb)
              for (let Qb in Lb) {
                if (!Ab[Qb] && /^[A-Z]/.test(Qb)) throw new Error(`Unknown event ${Qb} in ${Lb.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Fb[Qb])
                  if ("object" === typeof Lb[Qb])
                    for (let Yb in Lb[Qb]) bb(Lb, "*" === Yb ? Qb : Qb + "-" + Yb.toLowerCase(), Lb[Qb][Yb]);
                  else "function" === typeof Lb[Qb] && bb(Lb, Qb, Lb[Qb])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let bb = 0; bb < this.plugins.length; bb++) {
            let Qb = this.plugins[bb],
              Yb = this.runOnRoot(Qb);
            if (wb(Yb)) try {
              await Yb
            } catch (Lb) {
              throw this.handleError(Lb)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lb = this.result.root;
            for (; !Lb[bb];) {
              Lb[bb] = !0;
              let Yb = [Gb(Lb)];
              for (; Yb.length > 0;) {
                let bb = this.visitTick(Yb);
                if (wb(bb)) try {
                  await bb
                } catch (Qb) {
                  let bb = Yb[Yb.length - 1].node;
                  throw this.handleError(Qb, bb)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [bb, Yb] of this.listeners.OnceExit) {
                this.result.lastPlugin = bb;
                try {
                  if ("document" === Lb.type) {
                    let bb = Lb.nodes.map((bb => Yb(bb, this.helpers)));
                    await Promise.all(bb)
                  } else await Yb(Lb, this.helpers)
                } catch (Qb) {
                  throw this.handleError(Qb)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(bb) {
          this.result.lastPlugin = bb;
          try {
            if ("object" === typeof bb && bb.Once) {
              if ("document" === this.result.root.type) {
                let Lb = this.result.root.nodes.map((Lb => bb.Once(Lb, this.helpers)));
                return wb(Lb[0]) ? Promise.all(Lb) : Lb
              }
              return bb.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof bb) return bb(this.result.root, this.result)
          } catch (Lb) {
            throw this.handleError(Lb)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let bb = this.result.opts,
            Lb = Yb;
          bb.syntax && (Lb = bb.syntax.stringify), bb.stringifier && (Lb = bb.stringifier), Lb.stringify && (Lb = Lb.stringify);
          let Vb = new Qb(Lb, this.result.root, this.result.opts).generate();
          return this.result.css = Vb[0], this.result.map = Vb[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let bb of this.plugins) {
            if (wb(this.runOnRoot(bb))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lb = this.result.root;
            for (; !Lb[bb];) Lb[bb] = !0, this.walkSync(Lb);
            if (this.listeners.OnceExit)
              if ("document" === Lb.type)
                for (let bb of Lb.nodes) this.visitSync(this.listeners.OnceExit, bb);
              else this.visitSync(this.listeners.OnceExit, Lb)
          }
          return this.result
        }
        then(bb, Lb) {
          return this.async().then(bb, Lb)
        }
        toString() {
          return this.css
        }
        visitSync(bb, Lb) {
          for (let [Yb, Vb] of bb) {
            let bb;
            this.result.lastPlugin = Yb;
            try {
              bb = Vb(Lb, this.helpers)
            } catch (Qb) {
              throw this.handleError(Qb, Lb.proxyOf)
            }
            if ("root" !== Lb.type && "document" !== Lb.type && !Lb.parent) return !0;
            if (wb(bb)) throw this.getAsyncError()
          }
        }
        visitTick(Lb) {
          let Qb = Lb[Lb.length - 1],
            {
              node: Yb,
              visitors: Vb
            } = Qb;
          if ("root" !== Yb.type && "document" !== Yb.type && !Yb.parent) return void Lb.pop();
          if (Vb.length > 0 && Qb.visitorIndex < Vb.length) {
            let [bb, Lb] = Vb[Qb.visitorIndex];
            Qb.visitorIndex += 1, Qb.visitorIndex === Vb.length && (Qb.visitors = [], Qb.visitorIndex = 0), this.result.lastPlugin = bb;
            try {
              return Lb(Yb.toProxy(), this.helpers)
            } catch (Sb) {
              throw this.handleError(Sb, Yb)
            }
          }
          if (0 !== Qb.iterator) {
            let Vb, Hb = Qb.iterator;
            for (; Vb = Yb.nodes[Yb.indexes[Hb]];)
              if (Yb.indexes[Hb] += 1, !Vb[bb]) return Vb[bb] = !0, void Lb.push(Gb(Vb));
            Qb.iterator = 0, delete Yb.indexes[Hb]
          }
          let Hb = Qb.events;
          for (; Qb.eventIndex < Hb.length;) {
            let Lb = Hb[Qb.eventIndex];
            if (Qb.eventIndex += 1, 0 === Lb) return void(Yb.nodes && Yb.nodes.length && (Yb[bb] = !0, Qb.iterator = Yb.getIterator()));
            if (this.listeners[Lb]) return void(Qb.visitors = this.listeners[Lb])
          }
          Lb.pop()
        }
        walkSync(Lb) {
          Lb[bb] = !0;
          let Qb = Xb(Lb);
          for (let Yb of Qb)
            if (0 === Yb) Lb.nodes && Lb.each((Lb => {
              Lb[bb] || this.walkSync(Lb)
            }));
            else {
              let bb = this.listeners[Yb];
              if (bb && this.visitSync(bb, Lb.toProxy())) return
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
      return ib.registerPostcss = bb => {
        kb = bb
      }, wQ = ib, ib.default = ib, fb.registerLazyResult(ib), Hb.registerLazyResult(ib), wQ
    }

    function DQ() {
      if (iQ) return kQ;
      iQ = 1;
      let bb = function() {
          if (TQ) return GQ;
          TQ = 1;
          let bb = oQ(),
            Lb = gQ(),
            Qb = (OQ(), yQ());
          const Yb = hQ();
          class Vb {
            constructor(Qb, Vb, Hb) {
              let Sb;
              Vb = Vb.toString(), this.stringified = !1, this._processor = Qb, this._css = Vb, this._opts = Hb, this._map = void 0;
              let rb = Lb;
              this.result = new Yb(this._processor, Sb, this._opts), this.result.css = Vb;
              let fb = this;
              Object.defineProperty(this.result, "root", {
                get: () => fb.root
              });
              let mb = new bb(rb, Sb, this._opts, Vb);
              if (mb.isMap()) {
                let [bb, Lb] = mb.generate();
                bb && (this.result.css = bb), Lb && (this.result.map = Lb)
              } else mb.clearAnnotation(), this.result.css = mb.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (bb) {
              return this.async().catch(bb)
            } finally(bb) {
              return this.async().then(bb, bb)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(bb, Lb) {
              return this.async().then(bb, Lb)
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
              let bb, Lb = Qb;
              try {
                bb = Lb(this._css, this._opts)
              } catch (Yb) {
                this.error = Yb
              }
              if (this.error) throw this.error;
              return this._root = bb, bb
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return GQ = Vb, Vb.default = Vb, GQ
        }(),
        Lb = WQ(),
        Qb = EQ(),
        Yb = CQ();
      class Vb {
        constructor() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(bb)
        }
        normalize(bb) {
          let Lb = [];
          for (let Qb of bb)
            if (!0 === Qb.postcss ? Qb = Qb() : Qb.postcss && (Qb = Qb.postcss), "object" === typeof Qb && Array.isArray(Qb.plugins)) Lb = Lb.concat(Qb.plugins);
            else if ("object" === typeof Qb && Qb.postcssPlugin) Lb.push(Qb);
          else if ("function" === typeof Qb) Lb.push(Qb);
          else {
            if ("object" !== typeof Qb || !Qb.parse && !Qb.stringify) throw new Error(Qb + " is not a PostCSS plugin")
          }
          return Lb
        }
        process(Qb) {
          let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Yb.parser || Yb.stringifier || Yb.syntax ? new Lb(this, Qb, Yb) : new bb(this, Qb, Yb)
        }
        use(bb) {
          return this.plugins = this.plugins.concat(this.normalize([bb])), this
        }
      }
      return kQ = Vb, Vb.default = Vb, Yb.registerProcessor(Vb), Qb.registerProcessor(Vb), kQ
    }
    const UQ = wL(function() {
      if (sQ) return NQ;
      sQ = 1;
      let bb = NL(),
        Lb = eQ(),
        Qb = WQ(),
        Yb = IQ(),
        Vb = DQ(),
        Hb = gQ(),
        Sb = function() {
          if (lQ) return aQ;
          lQ = 1;
          let bb = eQ(),
            Lb = pQ(),
            Qb = jQ(),
            Yb = tQ(),
            Vb = MQ(),
            Hb = CQ(),
            Sb = uQ();

          function rb(fb, mb) {
            if (Array.isArray(fb)) return fb.map((bb => rb(bb)));
            let {
              inputs: Ab,
              ...Fb
            } = fb;
            if (Ab) {
              mb = [];
              for (let bb of Ab) {
                let Qb = {
                  ...bb,
                  __proto__: Vb.prototype
                };
                Qb.map && (Qb.map = {
                  ...Qb.map,
                  __proto__: Lb.prototype
                }), mb.push(Qb)
              }
            }
            if (Fb.nodes && (Fb.nodes = fb.nodes.map((bb => rb(bb, mb)))), Fb.source) {
              let {
                inputId: bb,
                ...Lb
              } = Fb.source;
              Fb.source = Lb, null != bb && (Fb.source.input = mb[bb])
            }
            if ("root" === Fb.type) return new Hb(Fb);
            if ("decl" === Fb.type) return new bb(Fb);
            if ("rule" === Fb.type) return new Sb(Fb);
            if ("comment" === Fb.type) return new Qb(Fb);
            if ("atrule" === Fb.type) return new Yb(Fb);
            throw new Error("Unknown node type: " + fb.type)
          }
          return aQ = rb, rb.default = rb, aQ
        }(),
        rb = EQ(),
        fb = BQ(),
        mb = jQ(),
        Ab = tQ(),
        Fb = hQ(),
        wb = MQ(),
        Xb = yQ(),
        Gb = qQ(),
        Tb = uQ(),
        kb = CQ(),
        ib = JQ();

      function ab() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return 1 === Lb.length && Array.isArray(Lb[0]) && (Lb = Lb[0]), new Vb(Lb)
      }
      return ab.plugin = function(bb, Lb) {
        let Qb, Yb = !1;

        function Hb() {
          console && console.warn && !Yb && (Yb = !0, console.warn(bb + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(bb + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Qb = Lb(...arguments);
          return Qb.postcssPlugin = bb, Qb.postcssVersion = (new Vb).version, Qb
        }
        return Object.defineProperty(Hb, "postcss", {
          get: () => (Qb || (Qb = Hb()), Qb)
        }), Hb.process = function(bb, Lb, Qb) {
          return ab([Hb(Qb)]).process(bb, Lb)
        }, Hb
      }, ab.stringify = Hb, ab.parse = Xb, ab.fromJSON = Sb, ab.list = Gb, ab.comment = bb => new mb(bb), ab.atRule = bb => new Ab(bb), ab.decl = bb => new Lb(bb), ab.rule = bb => new Tb(bb), ab.root = bb => new kb(bb), ab.document = bb => new rb(bb), ab.CssSyntaxError = bb, ab.Declaration = Lb, ab.R6 = Yb, ab.Processor = Vb, ab.Document = rb, ab.Comment = mb, ab.Warning = fb, ab.AtRule = Ab, ab.Result = Fb, ab.Input = wb, ab.Rule = Tb, ab.Root = kb, ab.Node = ib, Qb.registerPostcss(ab), NQ = ab, ab.default = ab, NQ
    }());
    UQ.stringify, UQ.fromJSON, UQ.plugin, UQ.parse, UQ.list, UQ.document, UQ.comment, UQ.atRule, UQ.rule, UQ.decl, UQ.root, UQ.CssSyntaxError, UQ.Declaration, UQ.R6, UQ.Processor, UQ.Document, UQ.Comment, UQ.Warning, UQ.AtRule, UQ.Result, UQ.Input, UQ.Rule, UQ.Root, UQ.Node;
    const ZQ = {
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

    function nQ(bb, Lb) {
      const Qb = null == Lb ? void 0 : Lb.stylesWithHoverClass.get(bb);
      if (Qb) return Qb;
      let Yb = bb;
      try {
        Yb = UQ([AL, FL]).process(bb).css
      } catch (Vb) {
        console.warn("Failed to adapt css for replay", Vb)
      }
      return null == Lb || Lb.stylesWithHoverClass.set(bb, Yb), Yb
    }

    function vQ() {
      return {
        stylesWithHoverClass: new Map
      }
    }
    const RQ = "rrweb-snapshot.createSandboxedIframe() requires root to be connected to a document before creating a sandboxed iframe.",
      dQ = new WeakSet;

    function bY(bb) {
      if (bb.UNSAFE_allowUnprotectedRebuild) return;
      const Lb = bb.doc.defaultView;
      if (Lb && (!dQ.has(bb.doc) || ! function(bb) {
          if (!bb || "IFRAME" !== bb.tagName) return !1;
          if (!("sandbox" in bb)) return !1;
          const Lb = Array.from(bb.sandbox);
          return 1 === Lb.length && "allow-same-origin" === Lb[0]
        }(Lb.frameElement))) throw new Error("rrweb-snapshot.rebuild() cannot rebuild into an unprotected browser document. Use rebuildIntoSandboxedIframe() or set UNSAFE_allowUnprotectedRebuild: true only when you accept the script-execution risk.")
    }

    function LY(bb, Lb, Qb, Yb) {
      const {
        doc: Vb,
        hackCss: Hb,
        cache: Sb
      } = Yb;
      bb.childNodes.length ? function(bb, Lb, Qb, Yb) {
        const Vb = [];
        for (const Ab of bb.childNodes) Ab.type === fb.Text && Vb.push(Ab);
        const Hb = Lb.split("/* rr_split */");
        for (; Hb.length > 1 && Hb.length > Vb.length;) Hb.splice(-2, 2, Hb.slice(-2).join(""));
        let Sb = "";
        Qb && (Sb = nQ(Hb.join(""), Yb));
        let rb = 0,
          mb = -1;
        for (let fb = 0; fb < Vb.length && fb !== Hb.length; fb++) {
          const bb = Vb[fb];
          let Lb = Hb[fb];
          const Yb = fb < Hb.length - 1 ? Hb[fb + 1] : null;
          if (Qb && Yb) {
            let bb = rb,
              Qb = Yb.length;
            Qb = Math.min(Qb, 30);
            let Vb = !1;
            for (; Qb > 2; Qb--) {
              const Lb = Yb.substring(0, Qb),
                Hb = Sb.substring(rb).indexOf(Lb);
              if (Vb = -1 !== Hb, Vb) {
                bb += Hb;
                break
              }
            }
            Vb || (bb += Lb.length), Lb = Sb.substring(rb, bb), rb = bb
          } else Qb && (Lb = Sb.substring(rb)); - 1 !== mb && (Lb = Lb.substring(mb)), Yb && (-1 !== mb || Lb.endsWith("0p") && Yb.startsWith("x")) && (mb = Yb.indexOf("}"), -1 !== mb && (mb += 1, Lb += Yb.substring(0, mb))), bb.textContent = Lb
        }
      }(bb, Qb, Hb, Sb) : (Hb && (Qb = nQ(Qb, Sb)), Lb.appendChild(Vb.createTextNode(Qb)))
    }

    function QY(bb, Lb) {
      var Qb;
      const {
        doc: Yb,
        hackCss: Vb,
        cache: Hb
      } = Lb;
      switch (bb.type) {
        case fb.Document:
          return Yb.implementation.createDocument(null, "", null);
        case fb.DocumentType:
          return Yb.implementation.createDocumentType(bb.name || "html", bb.publicId, bb.systemId);
        case fb.Element: {
          const Vb = function(bb) {
            let Lb = ZQ[bb.tagName] ? ZQ[bb.tagName] : bb.tagName;
            return "link" === Lb && bb.attributes._cssText && (Lb = "style"), Lb
          }(bb);
          let Hb;
          bb.isSVG ? Hb = Yb.createElementNS("http://www.w3.org/2000/svg", Vb) : (bb.isCustom && (null == (Qb = Yb.defaultView) ? void 0 : Qb.customElements) && !Yb.defaultView.customElements.get(bb.tagName) && Yb.defaultView.customElements.define(bb.tagName, class extends Yb.defaultView.HTMLElement {}), Hb = Yb.createElement(Vb));
          const rb = {};
          for (const Qb in bb.attributes) {
            if (!Object.prototype.hasOwnProperty.call(bb.attributes, Qb)) continue;
            let fb = bb.attributes[Qb];
            if (("option" !== Vb || "selected" !== Qb || !1 !== fb) && null !== fb)
              if (!0 === fb && (fb = ""), Qb.startsWith("rr_")) rb[Qb] = fb;
              else {
                if ("string" !== typeof fb);
                else {
                  if ("style" === Vb && "_cssText" === Qb) {
                    LY(bb, Hb, fb, Lb);
                    continue
                  }
                  if ("textarea" === Vb && "value" === Qb) {
                    Hb.appendChild(Yb.createTextNode(fb)), bb.childNodes = [];
                    continue
                  }
                }
                try {
                  if (bb.isSVG && "xlink:href" === Qb) Hb.setAttributeNS("http://www.w3.org/1999/xlink", Qb, fb.toString());
                  else if ("onload" === Qb || "onclick" === Qb || "onmouse" === Qb.substring(0, 7)) Hb.setAttribute("_" + Qb, fb.toString());
                  else {
                    if ("meta" === Vb && "Content-Security-Policy" === bb.attributes["http-equiv"] && "content" === Qb) {
                      Hb.setAttribute("csp-content", fb.toString());
                      continue
                    }
                    "link" === Vb && ("preload" === bb.attributes.rel && "script" === bb.attributes.as || "modulepreload" === bb.attributes.rel) || "link" === Vb && "prefetch" === bb.attributes.rel && "string" === typeof bb.attributes.href && "js" === ob(bb.attributes.href) || ("img" === Vb && bb.attributes.srcset && bb.attributes.rr_dataURL ? Hb.setAttribute("rrweb-original-srcset", bb.attributes.srcset) : Hb.setAttribute(Qb, fb.toString()))
                  }
                } catch (Sb) {}
              }
          }
          for (const Lb in rb) {
            const Qb = rb[Lb];
            if ("canvas" === Vb && "rr_dataURL" === Lb) {
              const bb = Yb.createElement("img");
              bb.onload = () => {
                const Lb = Hb.getContext("2d");
                Lb && Lb.drawImage(bb, 0, 0, bb.width, bb.height)
              }, bb.src = Qb.toString(), Hb.RRNodeType && (Hb.rr_dataURL = Qb.toString())
            } else if ("img" === Vb && "rr_dataURL" === Lb) {
              const Lb = Hb;
              Lb.currentSrc.startsWith("data:") || (Lb.setAttribute("rrweb-original-src", bb.attributes.src), Lb.src = Qb.toString())
            }
            if ("rr_width" === Lb) Hb.style.setProperty("width", Qb.toString());
            else if ("rr_height" === Lb) Hb.style.setProperty("height", Qb.toString());
            else if ("rr_mediaCurrentTime" === Lb && "number" === typeof Qb) Hb.currentTime = Qb;
            else if ("rr_mediaState" === Lb) switch (Qb) {
              case "played":
                Hb.play().catch((bb => console.warn("media playback error", bb)));
                break;
              case "paused":
                Hb.pause()
            } else "rr_mediaPlaybackRate" === Lb && "number" === typeof Qb ? Hb.playbackRate = Qb : "rr_mediaMuted" === Lb && "boolean" === typeof Qb ? Hb.muted = Qb : "rr_mediaLoop" === Lb && "boolean" === typeof Qb ? Hb.loop = Qb : "rr_mediaVolume" === Lb && "number" === typeof Qb ? Hb.volume = Qb : "rr_open_mode" === Lb && Hb.setAttribute("rr_open_mode", Qb)
          }
          if (bb.isShadowHost)
            if (Hb.shadowRoot)
              for (; Hb.shadowRoot.firstChild;) Hb.shadowRoot.removeChild(Hb.shadowRoot.firstChild);
            else Hb.attachShadow({
              mode: "open"
            });
          return "input" !== Vb && "textarea" !== Vb || Hb.setAttribute("autocomplete", "off"), Hb
        }
        case fb.Text:
          return bb.isStyle && Vb ? Yb.createTextNode(nQ(bb.textContent, Hb)) : Yb.createTextNode(bb.textContent);
        case fb.CDATA:
          return Yb.createCDATASection(bb.textContent);
        case fb.Comment:
          return Yb.createComment(bb.textContent);
        default:
          return null
      }
    }

    function YY(bb, Lb) {
      const {
        doc: Qb,
        mirror: Yb,
        skipChild: Vb = !1,
        hackCss: Hb = !0,
        afterAppend: Sb,
        cache: rb
      } = Lb;
      if (Yb.has(bb.id)) {
        const Lb = Yb.RSb(bb.id),
          Qb = Yb.getMeta(Lb);
        if (Ab = bb, (mb = Qb) && Ab && mb.type === Ab.type && (mb.type === fb.Document ? mb.compatMode === Ab.compatMode : mb.type === fb.DocumentType ? mb.name === Ab.name && mb.publicId === Ab.publicId && mb.systemId === Ab.systemId : mb.type === fb.Comment || mb.type === fb.Text || mb.type === fb.CDATA ? mb.textContent === Ab.textContent : mb.type === fb.Element && mb.tagName === Ab.tagName && JSON.stringify(mb.attributes) === JSON.stringify(Ab.attributes) && mb.isSVG === Ab.isSVG && mb.needBlock === Ab.needBlock)) return Yb.RSb(bb.id)
      }
      var mb, Ab;
      let Fb = QY(bb, {
        doc: Qb,
        hackCss: Hb,
        cache: rb
      });
      if (!Fb) return null;
      if (bb.rootId && Yb.RSb(bb.rootId) !== Qb && Yb.replace(bb.rootId, Qb), bb.type === fb.Document && (Qb.close(), Qb.open(), "BackCompat" === bb.compatMode && bb.childNodes && bb.childNodes[0].type !== fb.DocumentType && (bb.childNodes[0].type === fb.Element && "xmlns" in bb.childNodes[0].attributes && "http://www.w3.org/1999/xhtml" === bb.childNodes[0].attributes.xmlns ? Qb.write('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">') : Qb.write('<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">')), Fb = Qb), Yb.add(Fb, bb), (bb.type === fb.Document || bb.type === fb.Element) && !Vb)
        for (const wb of bb.childNodes) {
          const Lb = YY(wb, {
            doc: Qb,
            mirror: Yb,
            skipChild: !1,
            hackCss: Hb,
            afterAppend: Sb,
            cache: rb
          });
          if (Lb) {
            if (wb.isShadow && Nb(Fb) && Fb.shadowRoot) Fb.shadowRoot.appendChild(Lb);
            else if (bb.type === fb.Document && wb.type == fb.Element) {
              const bb = Lb;
              let Qb = null;
              bb.childNodes.forEach((bb => {
                "BODY" === bb.nodeName && (Qb = bb)
              })), Qb ? (bb.removeChild(Qb), Fb.appendChild(Lb), bb.appendChild(Qb)) : Fb.appendChild(Lb)
            } else Fb.appendChild(Lb);
            Sb && Sb(Lb, wb.id)
          } else console.warn("Failed to rebuild", wb)
        }
      return Fb
    }

    function VY(bb, Lb) {
      bY(Lb);
      const {
        doc: Qb,
        onVisit: Yb,
        hackCss: Vb = !0,
        afterAppend: Hb,
        cache: Sb,
        mirror: rb = new gb
      } = Lb, mb = YY(bb, {
        doc: Qb,
        mirror: rb,
        skipChild: !1,
        hackCss: Vb,
        afterAppend: Hb,
        cache: Sb
      });
      return function(bb, Lb) {
        for (const Yb of bb.getIds()) bb.has(Yb) && (Qb = bb.RSb(Yb), Lb(Qb));
        var Qb
      }(rb, (bb => {
        Yb && Yb(bb),
          function(bb, Lb) {
            const Qb = Lb.getMeta(bb);
            if ((null == Qb ? void 0 : Qb.type) !== fb.Element) return;
            const Yb = bb;
            for (const Vb in Qb.attributes) {
              if (!Object.prototype.hasOwnProperty.call(Qb.attributes, Vb) || !Vb.startsWith("rr_")) continue;
              const bb = Qb.attributes[Vb];
              "rr_scrollLeft" === Vb && (Yb.scrollLeft = bb), "rr_scrollTop" === Vb && (Yb.scrollTop = bb)
            }
          }(bb, rb)
      })), mb
    }
    var HY = Object.defineProperty,
      SY = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? HY(bb, Lb, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qb
      }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb),
      rY = Object.defineProperty,
      fY = (bb, Lb, Qb) => ((bb, Lb, Qb) => Lb in bb ? rY(bb, Lb, {
        enumerable: !0,
        configurable: !0,
        writable: !0,
        value: Qb
      }) : bb[Lb] = Qb)(bb, "symbol" !== typeof Lb ? Lb + "" : Lb, Qb);
    Date.now().toString();
    let mY = class {
      constructor() {
        fY(this, "idNodeMap", new Map), fY(this, "nodeMetaMap", new WeakMap)
      }
      getId(bb) {
        var Lb;
        if (!bb) return -1;
        return (null == (Lb = this.getMeta(bb)) ? void 0 : Lb.id) ?? -1
      }
      RSb(bb) {
        return this.idNodeMap.get(bb) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(bb) {
        return this.nodeMetaMap.get(bb) || null
      }
      removeNodeFromMap(bb) {
        const Lb = this.getId(bb);
        this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb)))
      }
      has(bb) {
        return this.idNodeMap.has(bb)
      }
      hasNode(bb) {
        return this.nodeMetaMap.has(bb)
      }
      add(bb, Lb) {
        const Qb = Lb.id;
        this.idNodeMap.set(Qb, bb), this.nodeMetaMap.set(bb, Lb)
      }
      replace(bb, Lb) {
        const Qb = this.RSb(bb);
        if (Qb) {
          const bb = this.nodeMetaMap.get(Qb);
          bb && this.nodeMetaMap.set(Lb, bb)
        }
        this.idNodeMap.set(bb, Lb)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    };

    function AY(bb) {
      return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
    }

    function FY(bb) {
      if (bb.__esModule) return bb;
      var Lb = bb.default;
      if ("function" == typeof Lb) {
        var Qb = function bb() {
          return this instanceof bb ? Reflect.construct(Lb, arguments, this.constructor) : Lb.apply(this, arguments)
        };
        Qb.prototype = Lb.prototype
      } else Qb = {};
      return Object.defineProperty(Qb, "__esModule", {
        value: !0
      }), Object.keys(bb).forEach((function(Lb) {
        var Yb = Object.getOwnPropertyDescriptor(bb, Lb);
        Object.defineProperty(Qb, Lb, Yb.get ? Yb : {
          enumerable: !0,
          get: function() {
            return bb[Lb]
          }
        })
      })), Qb
    }
    var wY, XY = {
      exports: {}
    };

    function GY() {
      if (wY) return XY.exports;
      wY = 1;
      var bb = String,
        Lb = function() {
          return {
            isColorSupported: !1,
            reset: bb,
            bold: bb,
            dim: bb,
            italic: bb,
            underline: bb,
            inverse: bb,
            hidden: bb,
            strikethrough: bb,
            black: bb,
            red: bb,
            green: bb,
            yellow: bb,
            blue: bb,
            magenta: bb,
            cyan: bb,
            white: bb,
            gray: bb,
            bgBlack: bb,
            bgRed: bb,
            bgGreen: bb,
            bgYellow: bb,
            bgBlue: bb,
            bgMagenta: bb,
            bgCyan: bb,
            bgWhite: bb
          }
        };
      return XY.exports = Lb(), XY.exports.createColors = Lb, XY.exports
    }
    const TY = FY(Object.freeze(Object.defineProperty({
      __proto__: null,
      default: {}
    }, Symbol.toStringTag, {
      value: "Module"
    })));
    var kY, iY;

    function aY() {
      if (iY) return kY;
      iY = 1;
      let bb = GY(),
        Lb = TY;
      class Qb extends Error {
        constructor(bb, Lb, Yb, Vb, Hb, Sb) {
          super(bb), this.name = "CssSyntaxError", this.reason = bb, Hb && (this.file = Hb), Vb && (this.source = Vb), Sb && (this.plugin = Sb), "undefined" !== typeof Lb && "undefined" !== typeof Yb && ("number" === typeof Lb ? (this.line = Lb, this.column = Yb) : (this.line = Lb.line, this.column = Lb.column, this.endLine = Yb.line, this.endColumn = Yb.column)), this.setMessage(), Error.captureStackTrace && Error.captureStackTrace(this, Qb)
        }
        setMessage() {
          this.message = this.plugin ? this.plugin + ": " : "", this.message += this.file ? this.file : "<css input>", "undefined" !== typeof this.line && (this.message += ":" + this.line + ":" + this.column), this.message += ": " + this.reason
        }
        showSourceCode(Qb) {
          if (!this.source) return "";
          let Yb = this.source;
          null == Qb && (Qb = bb.isColorSupported), Lb && Qb && (Yb = Lb(Yb));
          let Vb, Hb, Sb = Yb.split(/\r?\n/),
            rb = Math.max(this.line - 3, 0),
            fb = Math.min(this.line + 2, Sb.length),
            mb = String(fb).length;
          if (Qb) {
            let {
              bold: Lb,
              gray: Qb,
              red: Yb
            } = bb.createColors(!0);
            Vb = bb => Lb(Yb(bb)), Hb = bb => Qb(bb)
          } else Vb = Hb = bb => bb;
          return Sb.slice(rb, fb).map(((bb, Lb) => {
            let Qb = rb + 1 + Lb,
              Yb = " " + (" " + Qb).slice(-mb) + " | ";
            if (Qb === this.line) {
              let Lb = Hb(Yb.replace(/\d/g, " ")) + bb.slice(0, this.column - 1).replace(/[^\t]/g, " ");
              return Vb(">") + Hb(Yb) + bb + "\n " + Lb + Vb("^")
            }
            return " " + Hb(Yb) + bb
          })).join("\n")
        }
        toString() {
          let bb = this.showSourceCode();
          return bb && (bb = "\n\n" + bb + "\n"), this.name + ": " + this.message + bb
        }
      }
      return kY = Qb, Qb.default = Qb, kY
    }
    var lY, NY, sY, xY, zY, PY, gY, JY, eY, KY, pY, MY, oY, jY, IY, EY, OY, BY, hY, tY, CY, qY, uY, cY, yY, WY, DY, UY, ZY, nY, vY, RY, dY, bV, LV, QV, YV, VV, HV, SV, rV, fV, mV, AV, FV, wV, XV, GV, TV, kV, iV, aV, lV, NV = {};

    function sV() {
      return lY || (lY = 1, NV.isClean = Symbol("isClean"), NV.my = Symbol("my")), NV
    }

    function xV() {
      if (sY) return NY;
      sY = 1;
      const bb = {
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
      class Lb {
        constructor(bb) {
          this.builder = bb
        }
        atrule(bb, Lb) {
          let Qb = "@" + bb.name,
            Yb = bb.params ? this.rawValue(bb, "params") : "";
          if ("undefined" !== typeof bb.raws.afterName ? Qb += bb.raws.afterName : Yb && (Qb += " "), bb.nodes) this.block(bb, Qb + Yb);
          else {
            let Vb = (bb.raws.between || "") + (Lb ? ";" : "");
            this.builder(Qb + Yb + Vb, bb)
          }
        }
        beforeAfter(bb, Lb) {
          let Qb;
          Qb = "decl" === bb.type ? this.raw(bb, null, "beforeDecl") : "comment" === bb.type ? this.raw(bb, null, "beforeComment") : "before" === Lb ? this.raw(bb, null, "beforeRule") : this.raw(bb, null, "beforeClose");
          let Yb = bb.parent,
            Vb = 0;
          for (; Yb && "root" !== Yb.type;) Vb += 1, Yb = Yb.parent;
          if (Qb.includes("\n")) {
            let Lb = this.raw(bb, null, "indent");
            if (Lb.length)
              for (let bb = 0; bb < Vb; bb++) Qb += Lb
          }
          return Qb
        }
        block(bb, Lb) {
          let Qb, Yb = this.raw(bb, "between", "beforeOpen");
          this.builder(Lb + Yb + "{", bb, "start"), bb.nodes && bb.nodes.length ? (this.body(bb), Qb = this.raw(bb, "after")) : Qb = this.raw(bb, "after", "emptyBody"), Qb && this.builder(Qb), this.builder("}", bb, "end")
        }
        body(bb) {
          let Lb = bb.nodes.length - 1;
          for (; Lb > 0 && "comment" === bb.nodes[Lb].type;) Lb -= 1;
          let Qb = this.raw(bb, "semicolon");
          for (let Yb = 0; Yb < bb.nodes.length; Yb++) {
            let Vb = bb.nodes[Yb],
              Hb = this.raw(Vb, "before");
            Hb && this.builder(Hb), this.stringify(Vb, Lb !== Yb || Qb)
          }
        }
        comment(bb) {
          let Lb = this.raw(bb, "left", "commentLeft"),
            Qb = this.raw(bb, "right", "commentRight");
          this.builder("/*" + Lb + bb.text + Qb + "*/", bb)
        }
        decl(bb, Lb) {
          let Qb = this.raw(bb, "between", "colon"),
            Yb = bb.prop + Qb + this.rawValue(bb, "value");
          bb.important && (Yb += bb.raws.important || " !important"), Lb && (Yb += ";"), this.builder(Yb, bb)
        }
        document(bb) {
          this.body(bb)
        }
        raw(Lb, Qb, Yb) {
          let Vb;
          if (Yb || (Yb = Qb), Qb && (Vb = Lb.raws[Qb], "undefined" !== typeof Vb)) return Vb;
          let Hb = Lb.parent;
          if ("before" === Yb) {
            if (!Hb || "root" === Hb.type && Hb.first === Lb) return "";
            if (Hb && "document" === Hb.type) return ""
          }
          if (!Hb) return bb[Yb];
          let Sb = Lb.root();
          if (Sb.rawCache || (Sb.rawCache = {}), "undefined" !== typeof Sb.rawCache[Yb]) return Sb.rawCache[Yb];
          if ("before" === Yb || "after" === Yb) return this.beforeAfter(Lb, Yb);
          {
            let bb = "raw" + ((rb = Yb)[0].toUpperCase() + rb.slice(1));
            this[bb] ? Vb = this[bb](Sb, Lb) : Sb.walk((bb => {
              if (Vb = bb.raws[Qb], "undefined" !== typeof Vb) return !1
            }))
          }
          var rb;
          return "undefined" === typeof Vb && (Vb = bb[Yb]), Sb.rawCache[Yb] = Vb, Vb
        }
        rawBeforeClose(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && bb.nodes.length > 0 && "undefined" !== typeof bb.raws.after) return Lb = bb.raws.after, Lb.includes("\n") && (Lb = Lb.replace(/[^\n]+$/, "")), !1
          })), Lb && (Lb = Lb.replace(/\S/g, "")), Lb
        }
        rawBeforeComment(bb, Lb) {
          let Qb;
          return bb.walkComments((bb => {
            if ("undefined" !== typeof bb.raws.before) return Qb = bb.raws.before, Qb.includes("\n") && (Qb = Qb.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qb ? Qb = this.raw(Lb, null, "beforeDecl") : Qb && (Qb = Qb.replace(/\S/g, "")), Qb
        }
        rawBeforeDecl(bb, Lb) {
          let Qb;
          return bb.walkDecls((bb => {
            if ("undefined" !== typeof bb.raws.before) return Qb = bb.raws.before, Qb.includes("\n") && (Qb = Qb.replace(/[^\n]+$/, "")), !1
          })), "undefined" === typeof Qb ? Qb = this.raw(Lb, null, "beforeRule") : Qb && (Qb = Qb.replace(/\S/g, "")), Qb
        }
        rawBeforeOpen(bb) {
          let Lb;
          return bb.walk((bb => {
            if ("decl" !== bb.type && (Lb = bb.raws.between, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawBeforeRule(bb) {
          let Lb;
          return bb.walk((Qb => {
            if (Qb.nodes && (Qb.parent !== bb || bb.first !== Qb) && "undefined" !== typeof Qb.raws.before) return Lb = Qb.raws.before, Lb.includes("\n") && (Lb = Lb.replace(/[^\n]+$/, "")), !1
          })), Lb && (Lb = Lb.replace(/\S/g, "")), Lb
        }
        rawColon(bb) {
          let Lb;
          return bb.walkDecls((bb => {
            if ("undefined" !== typeof bb.raws.between) return Lb = bb.raws.between.replace(/[^\s:]/g, ""), !1
          })), Lb
        }
        rawEmptyBody(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && 0 === bb.nodes.length && (Lb = bb.raws.after, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawIndent(bb) {
          if (bb.raws.indent) return bb.raws.indent;
          let Lb;
          return bb.walk((Qb => {
            let Yb = Qb.parent;
            if (Yb && Yb !== bb && Yb.parent && Yb.parent === bb && "undefined" !== typeof Qb.raws.before) {
              let bb = Qb.raws.before.split("\n");
              return Lb = bb[bb.length - 1], Lb = Lb.replace(/\S/g, ""), !1
            }
          })), Lb
        }
        rawSemicolon(bb) {
          let Lb;
          return bb.walk((bb => {
            if (bb.nodes && bb.nodes.length && "decl" === bb.last.type && (Lb = bb.raws.semicolon, "undefined" !== typeof Lb)) return !1
          })), Lb
        }
        rawValue(bb, Lb) {
          let Qb = bb[Lb],
            Yb = bb.raws[Lb];
          return Yb && Yb.value === Qb ? Yb.raw : Qb
        }
        root(bb) {
          this.body(bb), bb.raws.after && this.builder(bb.raws.after)
        }
        rule(bb) {
          this.block(bb, this.rawValue(bb, "selector")), bb.raws.ownSemicolon && this.builder(bb.raws.ownSemicolon, bb, "end")
        }
        stringify(bb, Lb) {
          if (!this[bb.type]) throw new Error("Unknown AST node type " + bb.type + ". Maybe you need to change PostCSS stringifier.");
          this[bb.type](bb, Lb)
        }
      }
      return NY = Lb, Lb.default = Lb, NY
    }

    function zV() {
      if (zY) return xY;
      zY = 1;
      let bb = xV();

      function Lb(Lb, Qb) {
        new bb(Qb).stringify(Lb)
      }
      return xY = Lb, Lb.default = Lb, xY
    }

    function PV() {
      if (gY) return PY;
      gY = 1;
      let {
        isClean: bb,
        my: Lb
      } = sV(), Qb = aY(), Yb = xV(), Vb = zV();

      function Hb(bb, Lb) {
        let Qb = new bb.constructor;
        for (let Yb in bb) {
          if (!Object.prototype.hasOwnProperty.call(bb, Yb)) continue;
          if ("proxyCache" === Yb) continue;
          let Vb = bb[Yb],
            Sb = typeof Vb;
          "parent" === Yb && "object" === Sb ? Lb && (Qb[Yb] = Lb) : "source" === Yb ? Qb[Yb] = Vb : Array.isArray(Vb) ? Qb[Yb] = Vb.map((bb => Hb(bb, Qb))) : ("object" === Sb && null !== Vb && (Vb = Hb(Vb)), Qb[Yb] = Vb)
        }
        return Qb
      }
      class Sb {
        constructor() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          this.raws = {}, this[bb] = !1, this[Lb] = !0;
          for (let bb in Qb)
            if ("nodes" === bb) {
              this.nodes = [];
              for (let Lb of Qb[bb]) "function" === typeof Lb.clone ? this.append(Lb.clone()) : this.append(Lb)
            } else this[bb] = Qb[bb]
        }
        addToError(bb) {
          if (bb.postcssNode = this, bb.stack && this.source && /\n\s{4}at /.test(bb.stack)) {
            let Lb = this.source;
            bb.stack = bb.stack.replace(/\n\s{4}at /, `$&${Lb.input.from}:${Lb.start.line}:${Lb.start.column}$&`)
          }
          return bb
        }
        after(bb) {
          return this.parent.insertAfter(this, bb), this
        }
        assign() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          for (let Lb in bb) this[Lb] = bb[Lb];
          return this
        }
        before(bb) {
          return this.parent.insertBefore(this, bb), this
        }
        cleanRaws(bb) {
          delete this.raws.before, delete this.raws.after, bb || delete this.raws.between
        }
        clone() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = Hb(this);
          for (let Qb in bb) Lb[Qb] = bb[Qb];
          return Lb
        }
        cloneAfter() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = this.clone(bb);
          return this.parent.insertAfter(this, Lb), Lb
        }
        cloneBefore() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
            Lb = this.clone(bb);
          return this.parent.insertBefore(this, Lb), Lb
        }
        error(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.source) {
            let {
              end: Qb,
              start: Yb
            } = this.rangeBy(Lb);
            return this.source.input.error(bb, {
              column: Yb.column,
              line: Yb.line
            }, {
              column: Qb.column,
              line: Qb.line
            }, Lb)
          }
          return new Qb(bb)
        }
        getProxyProcessor() {
          return {
            get: (bb, Lb) => "proxyOf" === Lb ? bb : "root" === Lb ? () => bb.root().toProxy() : bb[Lb],
            set: (bb, Lb, Qb) => (bb[Lb] === Qb || (bb[Lb] = Qb, "prop" !== Lb && "value" !== Lb && "name" !== Lb && "params" !== Lb && "important" !== Lb && "text" !== Lb || bb.markDirty()), !0)
          }
        }
        markDirty() {
          if (this[bb]) {
            this[bb] = !1;
            let Lb = this;
            for (; Lb = Lb.parent;) Lb[bb] = !1
          }
        }
        next() {
          if (!this.parent) return;
          let bb = this.parent.index(this);
          return this.parent.nodes[bb + 1]
        }
        positionBy(bb, Lb) {
          let Qb = this.source.start;
          if (bb.index) Qb = this.positionInside(bb.index, Lb);
          else if (bb.word) {
            let Yb = (Lb = this.toString()).indexOf(bb.word); - 1 !== Yb && (Qb = this.positionInside(Yb, Lb))
          }
          return Qb
        }
        positionInside(bb, Lb) {
          let Qb = Lb || this.toString(),
            Yb = this.source.start.column,
            Vb = this.source.start.line;
          for (let Hb = 0; Hb < bb; Hb++) "\n" === Qb[Hb] ? (Yb = 1, Vb += 1) : Yb += 1;
          return {
            column: Yb,
            line: Vb
          }
        }
        prev() {
          if (!this.parent) return;
          let bb = this.parent.index(this);
          return this.parent.nodes[bb - 1]
        }
        rangeBy(bb) {
          let Lb = {
              column: this.source.start.column,
              line: this.source.start.line
            },
            Qb = this.source.end ? {
              column: this.source.end.column + 1,
              line: this.source.end.line
            } : {
              column: Lb.column + 1,
              line: Lb.line
            };
          if (bb.word) {
            let Yb = this.toString(),
              Vb = Yb.indexOf(bb.word); - 1 !== Vb && (Lb = this.positionInside(Vb, Yb), Qb = this.positionInside(Vb + bb.word.length, Yb))
          } else bb.start ? Lb = {
            column: bb.start.column,
            line: bb.start.line
          } : bb.index && (Lb = this.positionInside(bb.index)), bb.end ? Qb = {
            column: bb.end.column,
            line: bb.end.line
          } : "number" === typeof bb.endIndex ? Qb = this.positionInside(bb.endIndex) : bb.index && (Qb = this.positionInside(bb.index + 1));
          return (Qb.line < Lb.line || Qb.line === Lb.line && Qb.column <= Lb.column) && (Qb = {
            column: Lb.column + 1,
            line: Lb.line
          }), {
            end: Qb,
            start: Lb
          }
        }
        raw(bb, Lb) {
          return (new Yb).raw(this, bb, Lb)
        }
        remove() {
          return this.parent && this.parent.removeChild(this), this.parent = void 0, this
        }
        replaceWith() {
          if (this.parent) {
            let Yb = this,
              Vb = !1;
            for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
            for (let bb of Lb) bb === this ? Vb = !0 : Vb ? (this.parent.insertAfter(Yb, bb), Yb = bb) : this.parent.insertBefore(Yb, bb);
            Vb || this.remove()
          }
          return this
        }
        root() {
          let bb = this;
          for (; bb.parent && "document" !== bb.parent.type;) bb = bb.parent;
          return bb
        }
        toJSON(bb, Lb) {
          let Qb = {},
            Yb = null == Lb;
          Lb = Lb || new Map;
          let Vb = 0;
          for (let Hb in this) {
            if (!Object.prototype.hasOwnProperty.call(this, Hb)) continue;
            if ("parent" === Hb || "proxyCache" === Hb) continue;
            let bb = this[Hb];
            if (Array.isArray(bb)) Qb[Hb] = bb.map((bb => "object" === typeof bb && bb.toJSON ? bb.toJSON(null, Lb) : bb));
            else if ("object" === typeof bb && bb.toJSON) Qb[Hb] = bb.toJSON(null, Lb);
            else if ("source" === Hb) {
              let Yb = Lb.get(bb.input);
              null == Yb && (Yb = Vb, Lb.set(bb.input, Vb), Vb++), Qb[Hb] = {
                end: bb.end,
                inputId: Yb,
                start: bb.start
              }
            } else Qb[Hb] = bb
          }
          return Yb && (Qb.inputs = [...Lb.keys()].map((bb => bb.toJSON()))), Qb
        }
        toProxy() {
          return this.proxyCache || (this.proxyCache = new Proxy(this, this.getProxyProcessor())), this.proxyCache
        }
        toString() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vb;
          bb.stringify && (bb = bb.stringify);
          let Lb = "";
          return bb(this, (bb => {
            Lb += bb
          })), Lb
        }
        warn(bb, Lb, Qb) {
          let Yb = {
            node: this
          };
          for (let Vb in Qb) Yb[Vb] = Qb[Vb];
          return bb.warn(Lb, Yb)
        }
        get proxyOf() {
          return this
        }
      }
      return PY = Sb, Sb.default = Sb, PY
    }

    function gV() {
      if (eY) return JY;
      eY = 1;
      let bb = PV();
      class Lb extends bb {
        constructor(bb) {
          bb && "undefined" !== typeof bb.value && "string" !== typeof bb.value && (bb = {
            ...bb,
            value: String(bb.value)
          }), super(bb), this.type = "decl"
        }
        get variable() {
          return this.prop.startsWith("--") || "$" === this.prop[0]
        }
      }
      return JY = Lb, Lb.default = Lb, JY
    }

    function JV() {
      if (pY) return KY;
      pY = 1;
      return KY = {
        nanoid: function() {
          let bb = "",
            Lb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
          for (; Lb--;) bb += "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict" [64 * Math.random() | 0];
          return bb
        },
        customAlphabet: function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 21;
          return function() {
            let Qb = "",
              Yb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Lb;
            for (; Yb--;) Qb += bb[Math.random() * bb.length | 0];
            return Qb
          }
        }
      }, KY
    }

    function eV() {
      if (oY) return MY;
      oY = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = TY, {
        existsSync: Qb,
        readFileSync: Yb
      } = TY, {
        dirname: Vb,
        join: Hb
      } = TY;
      class Sb {
        constructor(bb, Lb) {
          if (!1 === Lb.map) return;
          this.loadAnnotation(bb), this.inline = this.startWith(this.annotation, "data:");
          let Qb = Lb.map ? Lb.map.prev : void 0,
            Yb = this.loadMap(Lb.from, Qb);
          !this.mapFile && Lb.from && (this.mapFile = Lb.from), this.mapFile && (this.root = Vb(this.mapFile)), Yb && (this.text = Yb)
        }
        consumer() {
          return this.consumerCache || (this.consumerCache = new bb(this.text)), this.consumerCache
        }
        decodeInline(bb) {
          if (/^data:application\/json;charset=utf-?8,/.test(bb) || /^data:application\/json,/.test(bb)) return decodeURIComponent(bb.substr(RegExp.lastMatch.length));
          if (/^data:application\/json;charset=utf-?8;base64,/.test(bb) || /^data:application\/json;base64,/.test(bb)) return Lb = bb.substr(RegExp.lastMatch.length), Buffer ? Buffer.from(Lb, "base64").toString() : window.atob(Lb);
          var Lb;
          let Qb = bb.match(/data:application\/json;([^,]+),/)[1];
          throw new Error("Unsupported source map encoding " + Qb)
        }
        getAnnotationURL(bb) {
          return bb.replace(/^\/\*\s*# sourceMappingURL=/, "").trim()
        }
        isMap(bb) {
          return "object" === typeof bb && ("string" === typeof bb.mappings || "string" === typeof bb._mappings || Array.isArray(bb.sections))
        }
        loadAnnotation(bb) {
          let Lb = bb.match(/\/\*\s*# sourceMappingURL=/gm);
          if (!Lb) return;
          let Qb = bb.lastIndexOf(Lb.pop()),
            Yb = bb.indexOf("*/", Qb);
          Qb > -1 && Yb > -1 && (this.annotation = this.getAnnotationURL(bb.substring(Qb, Yb)))
        }
        loadFile(bb) {
          if (this.root = Vb(bb), Qb(bb)) return this.mapFile = bb, Yb(bb, "utf-8").toString().trim()
        }
        loadMap(Qb, Yb) {
          if (!1 === Yb) return !1;
          if (Yb) {
            if ("string" === typeof Yb) return Yb;
            if ("function" !== typeof Yb) {
              if (Yb instanceof bb) return Lb.fromSourceMap(Yb).toString();
              if (Yb instanceof Lb) return Yb.toString();
              if (this.isMap(Yb)) return JSON.stringify(Yb);
              throw new Error("Unsupported previous source map format: " + Yb.toString())
            } {
              let bb = Yb(Qb);
              if (bb) {
                let Lb = this.loadFile(bb);
                if (!Lb) throw new Error("Unable to load previous source map: " + bb.toString());
                return Lb
              }
            }
          } else {
            if (this.inline) return this.decodeInline(this.annotation);
            if (this.annotation) {
              let bb = this.annotation;
              return Qb && (bb = Hb(Vb(Qb), bb)), this.loadFile(bb)
            }
          }
        }
        startWith(bb, Lb) {
          return !!bb && bb.substr(0, Lb.length) === Lb
        }
        withContent() {
          return !!(this.consumer().sourcesContent && this.consumer().sourcesContent.length > 0)
        }
      }
      return MY = Sb, Sb.default = Sb, MY
    }

    function KV() {
      if (IY) return jY;
      IY = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = TY, {
        fileURLToPath: Qb,
        pathToFileURL: Yb
      } = TY, {
        isAbsolute: Vb,
        resolve: Hb
      } = TY, {
        nanoid: Sb
      } = JV(), rb = TY, fb = aY(), mb = eV(), Ab = Symbol("fromOffsetCache"), Fb = Boolean(bb && Lb), wb = Boolean(Hb && Vb);
      class Xb {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null === bb || "undefined" === typeof bb || "object" === typeof bb && !bb.toString) throw new Error(`PostCSS received ${bb} instead of CSS string`);
          if (this.css = bb.toString(), "\ufeff" === this.css[0] || "\ufffe" === this.css[0] ? (this.hasBOM = !0, this.css = this.css.slice(1)) : this.hasBOM = !1, Lb.from && (!wb || /^\w+:\/\//.test(Lb.from) || Vb(Lb.from) ? this.file = Lb.from : this.file = Hb(Lb.from)), wb && Fb) {
            let bb = new mb(this.css, Lb);
            if (bb.text) {
              this.map = bb;
              let Lb = bb.consumer().file;
              !this.file && Lb && (this.file = this.mapResolve(Lb))
            }
          }
          this.file || (this.id = "<input css " + Sb(6) + ">"), this.map && (this.map.file = this.from)
        }
        error(bb, Lb, Qb) {
          let Vb, Hb, Sb, rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
          if (Lb && "object" === typeof Lb) {
            let bb = Lb,
              Yb = Qb;
            if ("number" === typeof bb.offset) {
              let Yb = this.fromOffset(bb.offset);
              Lb = Yb.line, Qb = Yb.col
            } else Lb = bb.line, Qb = bb.column;
            if ("number" === typeof Yb.offset) {
              let bb = this.fromOffset(Yb.offset);
              Hb = bb.line, Sb = bb.col
            } else Hb = Yb.line, Sb = Yb.column
          } else if (!Qb) {
            let bb = this.fromOffset(Lb);
            Lb = bb.line, Qb = bb.col
          }
          let mb = this.origin(Lb, Qb, Hb, Sb);
          return Vb = mb ? new fb(bb, void 0 === mb.endLine ? mb.line : {
            column: mb.column,
            line: mb.line
          }, void 0 === mb.endLine ? mb.column : {
            column: mb.endColumn,
            line: mb.endLine
          }, mb.source, mb.file, rb.plugin) : new fb(bb, void 0 === Hb ? Lb : {
            column: Qb,
            line: Lb
          }, void 0 === Hb ? Qb : {
            column: Sb,
            line: Hb
          }, this.css, this.file, rb.plugin), Vb.input = {
            column: Qb,
            endColumn: Sb,
            endLine: Hb,
            line: Lb,
            source: this.css
          }, this.file && (Yb && (Vb.input.url = Yb(this.file).toString()), Vb.input.file = this.file), Vb
        }
        fromOffset(bb) {
          let Lb, Qb;
          if (this[Ab]) Qb = this[Ab];
          else {
            let bb = this.css.split("\n");
            Qb = new Array(bb.length);
            let Lb = 0;
            for (let Yb = 0, Vb = bb.length; Yb < Vb; Yb++) Qb[Yb] = Lb, Lb += bb[Yb].length + 1;
            this[Ab] = Qb
          }
          Lb = Qb[Qb.length - 1];
          let Yb = 0;
          if (bb >= Lb) Yb = Qb.length - 1;
          else {
            let Lb, Vb = Qb.length - 2;
            for (; Yb < Vb;)
              if (Lb = Yb + (Vb - Yb >> 1), bb < Qb[Lb]) Vb = Lb - 1;
              else {
                if (!(bb >= Qb[Lb + 1])) {
                  Yb = Lb;
                  break
                }
                Yb = Lb + 1
              }
          }
          return {
            col: bb - Qb[Yb] + 1,
            line: Yb + 1
          }
        }
        mapResolve(bb) {
          return /^\w+:\/\//.test(bb) ? bb : Hb(this.map.consumer().sourceRoot || this.map.root || ".", bb)
        }
        origin(bb, Lb, Hb, Sb) {
          if (!this.map) return !1;
          let rb, fb, mb = this.map.consumer(),
            Ab = mb.originalPositionFor({
              column: Lb,
              line: bb
            });
          if (!Ab.source) return !1;
          "number" === typeof Hb && (rb = mb.originalPositionFor({
            column: Sb,
            line: Hb
          })), fb = Vb(Ab.source) ? Yb(Ab.source) : new URL(Ab.source, this.map.consumer().sourceRoot || Yb(this.map.mapFile));
          let Fb = {
            column: Ab.column,
            endColumn: rb && rb.column,
            endLine: rb && rb.line,
            line: Ab.line,
            url: fb.toString()
          };
          if ("file:" === fb.protocol) {
            if (!Qb) throw new Error("file: protocol is not available in this PostCSS build");
            Fb.file = Qb(fb)
          }
          let wb = mb.sourceContentFor(Ab.source);
          return wb && (Fb.source = wb), Fb
        }
        toJSON() {
          let bb = {};
          for (let Lb of ["hasBOM", "css", "file", "id"]) null != this[Lb] && (bb[Lb] = this[Lb]);
          return this.map && (bb.map = {
            ...this.map
          }, bb.map.consumerCache && (bb.map.consumerCache = void 0)), bb
        }
        get from() {
          return this.file || this.id
        }
      }
      return jY = Xb, Xb.default = Xb, rb && rb.registerInput && rb.registerInput(Xb), jY
    }

    function pV() {
      if (OY) return EY;
      OY = 1;
      let {
        SourceMapConsumer: bb,
        SourceMapGenerator: Lb
      } = TY, {
        dirname: Qb,
        relative: Yb,
        resolve: Vb,
        sep: Hb
      } = TY, {
        pathToFileURL: Sb
      } = TY, rb = KV(), fb = Boolean(bb && Lb), mb = Boolean(Qb && Vb && Yb && Hb);
      return EY = class {
        constructor(bb, Lb, Qb, Yb) {
          this.stringify = bb, this.mapOpts = Qb.map || {}, this.root = Lb, this.opts = Qb, this.css = Yb, this.originalCSS = Yb, this.usesFileUrls = !this.mapOpts.from && this.mapOpts.absolute, this.memoizedFileURLs = new Map, this.memoizedPaths = new Map, this.memoizedURLs = new Map
        }
        addAnnotation() {
          let bb;
          bb = this.isInline() ? "data:application/json;base64," + this.toBase64(this.map.toString()) : "string" === typeof this.mapOpts.annotation ? this.mapOpts.annotation : "function" === typeof this.mapOpts.annotation ? this.mapOpts.annotation(this.opts.to, this.root) : this.outputFile() + ".map";
          let Lb = "\n";
          this.css.includes("\r\n") && (Lb = "\r\n"), this.css += Lb + "/*# sourceMappingURL=" + bb + " */"
        }
        applyPrevMaps() {
          for (let Lb of this.previous()) {
            let Yb, Vb = this.toUrl(this.path(Lb.file)),
              Hb = Lb.root || Qb(Lb.file);
            !1 === this.mapOpts.sourcesContent ? (Yb = new bb(Lb.text), Yb.sourcesContent && (Yb.sourcesContent = null)) : Yb = Lb.consumer(), this.map.applySourceMap(Yb, Vb, this.toUrl(this.path(Hb)))
          }
        }
        clearAnnotation() {
          if (!1 !== this.mapOpts.annotation)
            if (this.root) {
              let bb;
              for (let Lb = this.root.nodes.length - 1; Lb >= 0; Lb--) bb = this.root.nodes[Lb], "comment" === bb.type && 0 === bb.text.indexOf("# sourceMappingURL=") && this.root.removeChild(Lb)
            } else this.css && (this.css = this.css.replace(/\n*?\/\*#[\S\s]*?\*\/$/gm, ""))
        }
        generate() {
          if (this.clearAnnotation(), mb && fb && this.isMap()) return this.generateMap();
          {
            let bb = "";
            return this.stringify(this.root, (Lb => {
              bb += Lb
            })), [bb]
          }
        }
        generateMap() {
          if (this.root) this.generateString();
          else if (1 === this.previous().length) {
            let bb = this.previous()[0].consumer();
            bb.file = this.outputFile(), this.map = Lb.fromSourceMap(bb, {
              ignoreInvalidMapping: !0
            })
          } else this.map = new Lb({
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
          this.css = "", this.map = new Lb({
            file: this.outputFile(),
            ignoreInvalidMapping: !0
          });
          let bb, Qb, Yb = 1,
            Vb = 1,
            Hb = "<no source>",
            Sb = {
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
          this.stringify(this.root, ((Lb, rb, fb) => {
            if (this.css += Lb, rb && "end" !== fb && (Sb.generated.line = Yb, Sb.generated.column = Vb - 1, rb.source && rb.source.start ? (Sb.source = this.sourcePath(rb), Sb.original.line = rb.source.start.line, Sb.original.column = rb.source.start.column - 1, this.map.addMapping(Sb)) : (Sb.source = Hb, Sb.original.line = 1, Sb.original.column = 0, this.map.addMapping(Sb))), bb = Lb.match(/\n/g), bb ? (Yb += bb.length, Qb = Lb.lastIndexOf("\n"), Vb = Lb.length - Qb) : Vb += Lb.length, rb && "start" !== fb) {
              let bb = rb.parent || {
                raws: {}
              };
              ("decl" === rb.type || "atrule" === rb.type && !rb.nodes) && rb === bb.last && !bb.raws.semicolon || (rb.source && rb.source.end ? (Sb.source = this.sourcePath(rb), Sb.original.line = rb.source.end.line, Sb.original.column = rb.source.end.column - 1, Sb.generated.line = Yb, Sb.generated.column = Vb - 2, this.map.addMapping(Sb)) : (Sb.source = Hb, Sb.original.line = 1, Sb.original.column = 0, Sb.generated.line = Yb, Sb.generated.column = Vb - 1, this.map.addMapping(Sb)))
            }
          }))
        }
        isAnnotation() {
          return !!this.isInline() || ("undefined" !== typeof this.mapOpts.annotation ? this.mapOpts.annotation : !this.previous().length || this.previous().some((bb => bb.annotation)))
        }
        isInline() {
          if ("undefined" !== typeof this.mapOpts.inline) return this.mapOpts.inline;
          let bb = this.mapOpts.annotation;
          return ("undefined" === typeof bb || !0 === bb) && (!this.previous().length || this.previous().some((bb => bb.inline)))
        }
        isMap() {
          return "undefined" !== typeof this.opts.map ? !!this.opts.map : this.previous().length > 0
        }
        isSourcesContent() {
          return "undefined" !== typeof this.mapOpts.sourcesContent ? this.mapOpts.sourcesContent : !this.previous().length || this.previous().some((bb => bb.withContent()))
        }
        outputFile() {
          return this.opts.to ? this.path(this.opts.to) : this.opts.from ? this.path(this.opts.from) : "to.css"
        }
        path(bb) {
          if (this.mapOpts.absolute) return bb;
          if (60 === bb.charCodeAt(0)) return bb;
          if (/^\w+:\/\//.test(bb)) return bb;
          let Lb = this.memoizedPaths.get(bb);
          if (Lb) return Lb;
          let Hb = this.opts.to ? Qb(this.opts.to) : ".";
          "string" === typeof this.mapOpts.annotation && (Hb = Qb(Vb(Hb, this.mapOpts.annotation)));
          let Sb = Yb(Hb, bb);
          return this.memoizedPaths.set(bb, Sb), Sb
        }
        previous() {
          if (!this.previousMaps)
            if (this.previousMaps = [], this.root) this.root.walk((bb => {
              if (bb.source && bb.source.input.map) {
                let Lb = bb.source.input.map;
                this.previousMaps.includes(Lb) || this.previousMaps.push(Lb)
              }
            }));
            else {
              let bb = new rb(this.originalCSS, this.opts);
              bb.map && this.previousMaps.push(bb.map)
            } return this.previousMaps
        }
        setSourcesContent() {
          let bb = {};
          if (this.root) this.root.walk((Lb => {
            if (Lb.source) {
              let Qb = Lb.source.input.from;
              if (Qb && !bb[Qb]) {
                bb[Qb] = !0;
                let Yb = this.usesFileUrls ? this.toFileUrl(Qb) : this.toUrl(this.path(Qb));
                this.map.setSourceContent(Yb, Lb.source.input.css)
              }
            }
          }));
          else if (this.css) {
            let bb = this.opts.from ? this.toUrl(this.path(this.opts.from)) : "<no source>";
            this.map.setSourceContent(bb, this.css)
          }
        }
        sourcePath(bb) {
          return this.mapOpts.from ? this.toUrl(this.mapOpts.from) : this.usesFileUrls ? this.toFileUrl(bb.source.input.from) : this.toUrl(this.path(bb.source.input.from))
        }
        toBase64(bb) {
          return Buffer ? Buffer.from(bb).toString("base64") : window.btoa(unescape(encodeURIComponent(bb)))
        }
        toFileUrl(bb) {
          let Lb = this.memoizedFileURLs.get(bb);
          if (Lb) return Lb;
          if (Sb) {
            let Lb = Sb(bb).toString();
            return this.memoizedFileURLs.set(bb, Lb), Lb
          }
          throw new Error("`map.absolute` option is not available in this PostCSS build")
        }
        toUrl(bb) {
          let Lb = this.memoizedURLs.get(bb);
          if (Lb) return Lb;
          "\\" === Hb && (bb = bb.replace(/\\/g, "/"));
          let Qb = encodeURI(bb).replace(/[#?]/g, encodeURIComponent);
          return this.memoizedURLs.set(bb, Qb), Qb
        }
      }
    }

    function MV() {
      if (hY) return BY;
      hY = 1;
      let bb = PV();
      class Lb extends bb {
        constructor(bb) {
          super(bb), this.type = "comment"
        }
      }
      return BY = Lb, Lb.default = Lb, BY
    }

    function oV() {
      if (CY) return tY;
      CY = 1;
      let bb, Lb, Qb, Yb, {
          isClean: Vb,
          my: Hb
        } = sV(),
        Sb = gV(),
        rb = MV(),
        fb = PV();

      function mb(bb) {
        return bb.map((bb => (bb.nodes && (bb.nodes = mb(bb.nodes)), delete bb.source, bb)))
      }

      function Ab(bb) {
        if (bb[Vb] = !1, bb.proxyOf.nodes)
          for (let Lb of bb.proxyOf.nodes) Ab(Lb)
      }
      class Fb extends fb {
        append() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          for (let Yb of Lb) {
            let bb = this.normalize(Yb, this.last);
            for (let Lb of bb) this.proxyOf.nodes.push(Lb)
          }
          return this.markDirty(), this
        }
        cleanRaws(bb) {
          if (super.cleanRaws(bb), this.nodes)
            for (let Lb of this.nodes) Lb.cleanRaws(bb)
        }
        each(bb) {
          if (!this.proxyOf.nodes) return;
          let Lb, Qb, Yb = this.getIterator();
          for (; this.indexes[Yb] < this.proxyOf.nodes.length && (Lb = this.indexes[Yb], Qb = bb(this.proxyOf.nodes[Lb], Lb), !1 !== Qb);) this.indexes[Yb] += 1;
          return delete this.indexes[Yb], Qb
        }
        every(bb) {
          return this.nodes.every(bb)
        }
        getIterator() {
          this.lastEach || (this.lastEach = 0), this.indexes || (this.indexes = {}), this.lastEach += 1;
          let bb = this.lastEach;
          return this.indexes[bb] = 0, bb
        }
        getProxyProcessor() {
          return {
            get: (bb, Lb) => "proxyOf" === Lb ? bb : bb[Lb] ? "each" === Lb || "string" === typeof Lb && Lb.startsWith("walk") ? function() {
              for (var Qb = arguments.length, Yb = new Array(Qb), Vb = 0; Vb < Qb; Vb++) Yb[Vb] = arguments[Vb];
              return bb[Lb](...Yb.map((bb => "function" === typeof bb ? (Lb, Qb) => bb(Lb.toProxy(), Qb) : bb)))
            } : "every" === Lb || "some" === Lb ? Qb => bb[Lb]((function(bb) {
              for (var Lb = arguments.length, Yb = new Array(Lb > 1 ? Lb - 1 : 0), Vb = 1; Vb < Lb; Vb++) Yb[Vb - 1] = arguments[Vb];
              return Qb(bb.toProxy(), ...Yb)
            })) : "root" === Lb ? () => bb.root().toProxy() : "nodes" === Lb ? bb.nodes.map((bb => bb.toProxy())) : "first" === Lb || "last" === Lb ? bb[Lb].toProxy() : bb[Lb] : bb[Lb],
            set: (bb, Lb, Qb) => (bb[Lb] === Qb || (bb[Lb] = Qb, "name" !== Lb && "params" !== Lb && "selector" !== Lb || bb.markDirty()), !0)
          }
        }
        index(bb) {
          return "number" === typeof bb ? bb : (bb.proxyOf && (bb = bb.proxyOf), this.proxyOf.nodes.indexOf(bb))
        }
        insertAfter(bb, Lb) {
          let Qb, Yb = this.index(bb),
            Vb = this.normalize(Lb, this.proxyOf.nodes[Yb]).reverse();
          Yb = this.index(bb);
          for (let Hb of Vb) this.proxyOf.nodes.splice(Yb + 1, 0, Hb);
          for (let Hb in this.indexes) Qb = this.indexes[Hb], Yb < Qb && (this.indexes[Hb] = Qb + Vb.length);
          return this.markDirty(), this
        }
        insertBefore(bb, Lb) {
          let Qb, Yb = this.index(bb),
            Vb = 0 === Yb && "prepend",
            Hb = this.normalize(Lb, this.proxyOf.nodes[Yb], Vb).reverse();
          Yb = this.index(bb);
          for (let Sb of Hb) this.proxyOf.nodes.splice(Yb, 0, Sb);
          for (let Sb in this.indexes) Qb = this.indexes[Sb], Yb <= Qb && (this.indexes[Sb] = Qb + Hb.length);
          return this.markDirty(), this
        }
        normalize(Yb, fb) {
          if ("string" === typeof Yb) Yb = mb(bb(Yb).nodes);
          else if ("undefined" === typeof Yb) Yb = [];
          else if (Array.isArray(Yb)) {
            Yb = Yb.slice(0);
            for (let bb of Yb) bb.parent && bb.parent.removeChild(bb, "ignore")
          } else if ("root" === Yb.type && "document" !== this.type) {
            Yb = Yb.nodes.slice(0);
            for (let bb of Yb) bb.parent && bb.parent.removeChild(bb, "ignore")
          } else if (Yb.type) Yb = [Yb];
          else if (Yb.prop) {
            if ("undefined" === typeof Yb.value) throw new Error("Value field is missed in node creation");
            "string" !== typeof Yb.value && (Yb.value = String(Yb.value)), Yb = [new Sb(Yb)]
          } else if (Yb.selector) Yb = [new Lb(Yb)];
          else if (Yb.name) Yb = [new Qb(Yb)];
          else {
            if (!Yb.text) throw new Error("Unknown node type in node creation");
            Yb = [new rb(Yb)]
          }
          return Yb.map((bb => (bb[Hb] || Fb.rebuild(bb), (bb = bb.proxyOf).parent && bb.parent.removeChild(bb), bb[Vb] && Ab(bb), "undefined" === typeof bb.raws.before && fb && "undefined" !== typeof fb.raws.before && (bb.raws.before = fb.raws.before.replace(/\S/g, "")), bb.parent = this.proxyOf, bb)))
        }
        prepend() {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          Lb = Lb.reverse();
          for (let Yb of Lb) {
            let bb = this.normalize(Yb, this.first, "prepend").reverse();
            for (let Lb of bb) this.proxyOf.nodes.unshift(Lb);
            for (let Lb in this.indexes) this.indexes[Lb] = this.indexes[Lb] + bb.length
          }
          return this.markDirty(), this
        }
        push(bb) {
          return bb.parent = this, this.proxyOf.nodes.push(bb), this
        }
        removeAll() {
          for (let bb of this.proxyOf.nodes) bb.parent = void 0;
          return this.proxyOf.nodes = [], this.markDirty(), this
        }
        removeChild(bb) {
          let Lb;
          bb = this.index(bb), this.proxyOf.nodes[bb].parent = void 0, this.proxyOf.nodes.splice(bb, 1);
          for (let Qb in this.indexes) Lb = this.indexes[Qb], Lb >= bb && (this.indexes[Qb] = Lb - 1);
          return this.markDirty(), this
        }
        replaceValues(bb, Lb, Qb) {
          return Qb || (Qb = Lb, Lb = {}), this.walkDecls((Yb => {
            Lb.props && !Lb.props.includes(Yb.prop) || Lb.fast && !Yb.value.includes(Lb.fast) || (Yb.value = Yb.value.replace(bb, Qb))
          })), this.markDirty(), this
        }
        some(bb) {
          return this.nodes.some(bb)
        }
        walk(bb) {
          return this.each(((Lb, Qb) => {
            let Yb;
            try {
              Yb = bb(Lb, Qb)
            } catch (Vb) {
              throw Lb.addToError(Vb)
            }
            return !1 !== Yb && Lb.walk && (Yb = Lb.walk(bb)), Yb
          }))
        }
        walkAtRules(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("atrule" === Qb.type && bb.test(Qb.name)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("atrule" === Qb.type && Qb.name === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("atrule" === bb.type) return Lb(bb, Qb)
          })))
        }
        walkComments(bb) {
          return this.walk(((Lb, Qb) => {
            if ("comment" === Lb.type) return bb(Lb, Qb)
          }))
        }
        walkDecls(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("decl" === Qb.type && bb.test(Qb.prop)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("decl" === Qb.type && Qb.prop === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("decl" === bb.type) return Lb(bb, Qb)
          })))
        }
        walkRules(bb, Lb) {
          return Lb ? bb instanceof RegExp ? this.walk(((Qb, Yb) => {
            if ("rule" === Qb.type && bb.test(Qb.selector)) return Lb(Qb, Yb)
          })) : this.walk(((Qb, Yb) => {
            if ("rule" === Qb.type && Qb.selector === bb) return Lb(Qb, Yb)
          })) : (Lb = bb, this.walk(((bb, Qb) => {
            if ("rule" === bb.type) return Lb(bb, Qb)
          })))
        }
        get first() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[0]
        }
        get last() {
          if (this.proxyOf.nodes) return this.proxyOf.nodes[this.proxyOf.nodes.length - 1]
        }
      }
      return Fb.registerParse = Lb => {
        bb = Lb
      }, Fb.registerRule = bb => {
        Lb = bb
      }, Fb.registerAtRule = bb => {
        Qb = bb
      }, Fb.registerRoot = bb => {
        Yb = bb
      }, tY = Fb, Fb.default = Fb, Fb.rebuild = bb => {
        "atrule" === bb.type ? Object.setPrototypeOf(bb, Qb.prototype) : "rule" === bb.type ? Object.setPrototypeOf(bb, Lb.prototype) : "decl" === bb.type ? Object.setPrototypeOf(bb, Sb.prototype) : "comment" === bb.type ? Object.setPrototypeOf(bb, rb.prototype) : "root" === bb.type && Object.setPrototypeOf(bb, Yb.prototype), bb[Hb] = !0, bb.nodes && bb.nodes.forEach((bb => {
          Fb.rebuild(bb)
        }))
      }, tY
    }

    function jV() {
      if (uY) return qY;
      uY = 1;
      let bb, Lb, Qb = oV();
      class Yb extends Qb {
        constructor(bb) {
          super({
            type: "document",
            ...bb
          }), this.nodes || (this.nodes = [])
        }
        toResult() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new bb(new Lb, this, Qb).stringify()
        }
      }
      return Yb.registerLazyResult = Lb => {
        bb = Lb
      }, Yb.registerProcessor = bb => {
        Lb = bb
      }, qY = Yb, Yb.default = Yb, qY
    }

    function IV() {
      if (yY) return cY;
      yY = 1;
      let bb = {};
      return cY = function(Lb) {
        bb[Lb] || (bb[Lb] = !0, "undefined" !== typeof console && console.warn && console.warn(Lb))
      }
    }

    function EV() {
      if (DY) return WY;
      DY = 1;
      class bb {
        constructor(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (this.type = "warning", this.text = bb, Lb.node && Lb.node.source) {
            let bb = Lb.node.rangeBy(Lb);
            this.line = bb.start.line, this.column = bb.start.column, this.endLine = bb.end.line, this.endColumn = bb.end.column
          }
          for (let Qb in Lb) this[Qb] = Lb[Qb]
        }
        toString() {
          return this.node ? this.node.error(this.text, {
            index: this.index,
            plugin: this.plugin,
            word: this.word
          }).message : this.plugin ? this.plugin + ": " + this.text : this.text
        }
      }
      return WY = bb, bb.default = bb, WY
    }

    function OV() {
      if (ZY) return UY;
      ZY = 1;
      let bb = EV();
      class Lb {
        constructor(bb, Lb, Qb) {
          this.processor = bb, this.messages = [], this.root = Lb, this.opts = Qb, this.css = void 0, this.map = void 0
        }
        toString() {
          return this.css
        }
        warn(Lb) {
          let Qb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          Qb.plugin || this.lastPlugin && this.lastPlugin.postcssPlugin && (Qb.plugin = this.lastPlugin.postcssPlugin);
          let Yb = new bb(Lb, Qb);
          return this.messages.push(Yb), Yb
        }
        warnings() {
          return this.messages.filter((bb => "warning" === bb.type))
        }
        get content() {
          return this.css
        }
      }
      return UY = Lb, Lb.default = Lb, UY
    }

    function BV() {
      if (dY) return RY;
      dY = 1;
      let bb = oV();
      class Lb extends bb {
        constructor(bb) {
          super(bb), this.type = "atrule"
        }
        append() {
          return this.proxyOf.nodes || (this.nodes = []), super.append(...arguments)
        }
        prepend() {
          return this.proxyOf.nodes || (this.nodes = []), super.prepend(...arguments)
        }
      }
      return RY = Lb, Lb.default = Lb, bb.registerAtRule(Lb), RY
    }

    function hV() {
      if (LV) return bV;
      LV = 1;
      let bb, Lb, Qb = oV();
      class Yb extends Qb {
        constructor(bb) {
          super(bb), this.type = "root", this.nodes || (this.nodes = [])
        }
        normalize(bb, Lb, Qb) {
          let Yb = super.normalize(bb);
          if (Lb)
            if ("prepend" === Qb) this.nodes.length > 1 ? Lb.raws.before = this.nodes[1].raws.before : delete Lb.raws.before;
            else if (this.first !== Lb)
            for (let Vb of Yb) Vb.raws.before = Lb.raws.before;
          return Yb
        }
        removeChild(bb, Lb) {
          let Qb = this.index(bb);
          return !Lb && 0 === Qb && this.nodes.length > 1 && (this.nodes[1].raws.before = this.nodes[Qb].raws.before), super.removeChild(bb)
        }
        toResult() {
          let Qb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return new bb(new Lb, this, Qb).stringify()
        }
      }
      return Yb.registerLazyResult = Lb => {
        bb = Lb
      }, Yb.registerProcessor = bb => {
        Lb = bb
      }, bV = Yb, Yb.default = Yb, Qb.registerRoot(Yb), bV
    }

    function tV() {
      if (YV) return QV;
      YV = 1;
      let bb = {
        comma: Lb => bb.split(Lb, [","], !0),
        space: Lb => bb.split(Lb, [" ", "\n", "\t"]),
        split(bb, Lb, Qb) {
          let Yb = [],
            Vb = "",
            Hb = !1,
            Sb = 0,
            rb = !1,
            fb = "",
            mb = !1;
          for (let Ab of bb) mb ? mb = !1 : "\\" === Ab ? mb = !0 : rb ? Ab === fb && (rb = !1) : '"' === Ab || "'" === Ab ? (rb = !0, fb = Ab) : "(" === Ab ? Sb += 1 : ")" === Ab ? Sb > 0 && (Sb -= 1) : 0 === Sb && Lb.includes(Ab) && (Hb = !0), Hb ? ("" !== Vb && Yb.push(Vb.trim()), Vb = "", Hb = !1) : Vb += Ab;
          return (Qb || "" !== Vb) && Yb.push(Vb.trim()), Yb
        }
      };
      return QV = bb, bb.default = bb, QV
    }

    function CV() {
      if (HV) return VV;
      HV = 1;
      let bb = oV(),
        Lb = tV();
      class Qb extends bb {
        constructor(bb) {
          super(bb), this.type = "rule", this.nodes || (this.nodes = [])
        }
        get selectors() {
          return Lb.comma(this.selector)
        }
        set selectors(bb) {
          let Lb = this.selector ? this.selector.match(/,\s*/) : null,
            Qb = Lb ? Lb[0] : "," + this.raw("between", "beforeOpen");
          this.selector = bb.join(Qb)
        }
      }
      return VV = Qb, Qb.default = Qb, bb.registerRule(Qb), VV
    }

    function qV() {
      if (rV) return SV;
      rV = 1;
      let bb = gV(),
        Lb = function() {
          if (vY) return nY;
          vY = 1;
          const bb = "'".charCodeAt(0),
            Lb = '"'.charCodeAt(0),
            Qb = "\\".charCodeAt(0),
            Yb = "/".charCodeAt(0),
            Vb = "\n".charCodeAt(0),
            Hb = " ".charCodeAt(0),
            Sb = "\f".charCodeAt(0),
            rb = "\t".charCodeAt(0),
            fb = "\r".charCodeAt(0),
            mb = "[".charCodeAt(0),
            Ab = "]".charCodeAt(0),
            Fb = "(".charCodeAt(0),
            wb = ")".charCodeAt(0),
            Xb = "{".charCodeAt(0),
            Gb = "}".charCodeAt(0),
            Tb = ";".charCodeAt(0),
            kb = "*".charCodeAt(0),
            ib = ":".charCodeAt(0),
            ab = "@".charCodeAt(0),
            lb = /[\t\n\f\r "#'()/;[\\\]{}]/g,
            Nb = /[\t\n\f\r !"#'():;@[\\\]{}]|\/(?=\*)/g,
            sb = /.[\r\n"'(/\\]/,
            xb = /[\da-f]/i;
          return nY = function(zb) {
            let Pb, gb, Jb, eb, Kb, pb, Mb, ob, jb, Ib, Eb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
              Ob = zb.css.valueOf(),
              Bb = Eb.ignoreErrors,
              hb = Ob.length,
              tb = 0,
              Cb = [],
              qb = [];

            function ub(bb) {
              throw zb.error("Unclosed " + bb, tb)
            }
            return {
              back: function(bb) {
                qb.push(bb)
              },
              endOfFile: function() {
                return 0 === qb.length && tb >= hb
              },
              nextToken: function(zb) {
                if (qb.length) return qb.pop();
                if (tb >= hb) return;
                let Eb = !!zb && zb.ignoreUnclosed;
                switch (Pb = Ob.charCodeAt(tb), Pb) {
                  case Vb:
                  case Hb:
                  case rb:
                  case fb:
                  case Sb:
                    gb = tb;
                    do {
                      gb += 1, Pb = Ob.charCodeAt(gb)
                    } while (Pb === Hb || Pb === Vb || Pb === rb || Pb === fb || Pb === Sb);
                    Ib = ["space", Ob.slice(tb, gb)], tb = gb - 1;
                    break;
                  case mb:
                  case Ab:
                  case Xb:
                  case Gb:
                  case ib:
                  case Tb:
                  case wb: {
                    let bb = String.fromCharCode(Pb);
                    Ib = [bb, bb, tb];
                    break
                  }
                  case Fb:
                    if (ob = Cb.length ? Cb.pop()[1] : "", jb = Ob.charCodeAt(tb + 1), "url" === ob && jb !== bb && jb !== Lb && jb !== Hb && jb !== Vb && jb !== rb && jb !== Sb && jb !== fb) {
                      gb = tb;
                      do {
                        if (pb = !1, gb = Ob.indexOf(")", gb + 1), -1 === gb) {
                          if (Bb || Eb) {
                            gb = tb;
                            break
                          }
                          ub("bracket")
                        }
                        for (Mb = gb; Ob.charCodeAt(Mb - 1) === Qb;) Mb -= 1, pb = !pb
                      } while (pb);
                      Ib = ["brackets", Ob.slice(tb, gb + 1), tb, gb], tb = gb
                    } else gb = Ob.indexOf(")", tb + 1), eb = Ob.slice(tb, gb + 1), -1 === gb || sb.test(eb) ? Ib = ["(", "(", tb] : (Ib = ["brackets", eb, tb, gb], tb = gb);
                    break;
                  case bb:
                  case Lb:
                    Jb = Pb === bb ? "'" : '"', gb = tb;
                    do {
                      if (pb = !1, gb = Ob.indexOf(Jb, gb + 1), -1 === gb) {
                        if (Bb || Eb) {
                          gb = tb + 1;
                          break
                        }
                        ub("string")
                      }
                      for (Mb = gb; Ob.charCodeAt(Mb - 1) === Qb;) Mb -= 1, pb = !pb
                    } while (pb);
                    Ib = ["string", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  case ab:
                    lb.lastIndex = tb + 1, lb.test(Ob), gb = 0 === lb.lastIndex ? Ob.length - 1 : lb.lastIndex - 2, Ib = ["at-word", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  case Qb:
                    for (gb = tb, Kb = !0; Ob.charCodeAt(gb + 1) === Qb;) gb += 1, Kb = !Kb;
                    if (Pb = Ob.charCodeAt(gb + 1), Kb && Pb !== Yb && Pb !== Hb && Pb !== Vb && Pb !== rb && Pb !== fb && Pb !== Sb && (gb += 1, xb.test(Ob.charAt(gb)))) {
                      for (; xb.test(Ob.charAt(gb + 1));) gb += 1;
                      Ob.charCodeAt(gb + 1) === Hb && (gb += 1)
                    }
                    Ib = ["word", Ob.slice(tb, gb + 1), tb, gb], tb = gb;
                    break;
                  default:
                    Pb === Yb && Ob.charCodeAt(tb + 1) === kb ? (gb = Ob.indexOf("*/", tb + 2) + 1, 0 === gb && (Bb || Eb ? gb = Ob.length : ub("comment")), Ib = ["comment", Ob.slice(tb, gb + 1), tb, gb], tb = gb) : (Nb.lastIndex = tb + 1, Nb.test(Ob), gb = 0 === Nb.lastIndex ? Ob.length - 1 : Nb.lastIndex - 2, Ib = ["word", Ob.slice(tb, gb + 1), tb, gb], Cb.push(Ib), tb = gb)
                }
                return tb++, Ib
              },
              position: function() {
                return tb
              }
            }
          }, nY
        }(),
        Qb = MV(),
        Yb = BV(),
        Vb = hV(),
        Hb = CV();
      const Sb = {
        empty: !0,
        space: !0
      };
      return SV = class {
        constructor(bb) {
          this.input = bb, this.root = new Vb, this.current = this.root, this.spaces = "", this.semicolon = !1, this.createTokenizer(), this.root.source = {
            input: bb,
            start: {
              column: 1,
              line: 1,
              offset: 0
            }
          }
        }
        atrule(bb) {
          let Lb, Qb, Vb, Hb = new Yb;
          Hb.name = bb[1].slice(1), "" === Hb.name && this.unnamedAtrule(Hb, bb), this.init(Hb, bb[2]);
          let Sb = !1,
            rb = !1,
            fb = [],
            mb = [];
          for (; !this.tokenizer.endOfFile();) {
            if (Lb = (bb = this.tokenizer.nextToken())[0], "(" === Lb || "[" === Lb ? mb.push("(" === Lb ? ")" : "]") : "{" === Lb && mb.length > 0 ? mb.push("}") : Lb === mb[mb.length - 1] && mb.pop(), 0 === mb.length) {
              if (";" === Lb) {
                Hb.source.end = this.KJ(bb[2]), Hb.source.end.offset++, this.semicolon = !0;
                break
              }
              if ("{" === Lb) {
                rb = !0;
                break
              }
              if ("}" === Lb) {
                if (fb.length > 0) {
                  for (Vb = fb.length - 1, Qb = fb[Vb]; Qb && "space" === Qb[0];) Qb = fb[--Vb];
                  Qb && (Hb.source.end = this.KJ(Qb[3] || Qb[2]), Hb.source.end.offset++)
                }
                this.end(bb);
                break
              }
              fb.push(bb)
            } else fb.push(bb);
            if (this.tokenizer.endOfFile()) {
              Sb = !0;
              break
            }
          }
          Hb.raws.between = this.spacesAndCommentsFromEnd(fb), fb.length ? (Hb.raws.afterName = this.spacesAndCommentsFromStart(fb), this.raw(Hb, "params", fb), Sb && (bb = fb[fb.length - 1], Hb.source.end = this.KJ(bb[3] || bb[2]), Hb.source.end.offset++, this.spaces = Hb.raws.between, Hb.raws.between = "")) : (Hb.raws.afterName = "", Hb.params = ""), rb && (Hb.nodes = [], this.current = Hb)
        }
        checkMissedSemicolon(bb) {
          let Lb = this.colon(bb);
          if (!1 === Lb) return;
          let Qb, Yb = 0;
          for (let Vb = Lb - 1; Vb >= 0 && (Qb = bb[Vb], "space" === Qb[0] || (Yb += 1, 2 !== Yb)); Vb--);
          throw this.input.error("Missed semicolon", "word" === Qb[0] ? Qb[3] + 1 : Qb[2])
        }
        colon(bb) {
          let Lb, Qb, Yb, Vb = 0;
          for (let [Hb, Sb] of bb.entries()) {
            if (Lb = Sb, Qb = Lb[0], "(" === Qb && (Vb += 1), ")" === Qb && (Vb -= 1), 0 === Vb && ":" === Qb) {
              if (Yb) {
                if ("word" === Yb[0] && "progid" === Yb[1]) continue;
                return Hb
              }
              this.doubleColon(Lb)
            }
            Yb = Lb
          }
          return !1
        }
        comment(bb) {
          let Lb = new Qb;
          this.init(Lb, bb[2]), Lb.source.end = this.KJ(bb[3] || bb[2]), Lb.source.end.offset++;
          let Yb = bb[1].slice(2, -2);
          if (/^\s*$/.test(Yb)) Lb.text = "", Lb.raws.left = Yb, Lb.raws.right = "";
          else {
            let bb = Yb.match(/^(\s*)([^]*\S)(\s*)$/);
            Lb.text = bb[2], Lb.raws.left = bb[1], Lb.raws.right = bb[3]
          }
        }
        createTokenizer() {
          this.tokenizer = Lb(this.input)
        }
        decl(Lb, Qb) {
          let Yb = new bb;
          this.init(Yb, Lb[0][2]);
          let Vb, Hb = Lb[Lb.length - 1];
          for (";" === Hb[0] && (this.semicolon = !0, Lb.pop()), Yb.source.end = this.KJ(Hb[3] || Hb[2] || function(bb) {
              for (let Lb = bb.length - 1; Lb >= 0; Lb--) {
                let Qb = bb[Lb],
                  Yb = Qb[3] || Qb[2];
                if (Yb) return Yb
              }
            }(Lb)), Yb.source.end.offset++;
            "word" !== Lb[0][0];) 1 === Lb.length && this.unknownWord(Lb), Yb.raws.before += Lb.shift()[1];
          for (Yb.source.start = this.KJ(Lb[0][2]), Yb.prop = ""; Lb.length;) {
            let bb = Lb[0][0];
            if (":" === bb || "space" === bb || "comment" === bb) break;
            Yb.prop += Lb.shift()[1]
          }
          for (Yb.raws.between = ""; Lb.length;) {
            if (Vb = Lb.shift(), ":" === Vb[0]) {
              Yb.raws.between += Vb[1];
              break
            }
            "word" === Vb[0] && /\w/.test(Vb[1]) && this.unknownWord([Vb]), Yb.raws.between += Vb[1]
          }
          "_" !== Yb.prop[0] && "*" !== Yb.prop[0] || (Yb.raws.before += Yb.prop[0], Yb.prop = Yb.prop.slice(1));
          let Sb, rb = [];
          for (; Lb.length && (Sb = Lb[0][0], "space" === Sb || "comment" === Sb);) rb.push(Lb.shift());
          this.precheckMissedSemicolon(Lb);
          for (let bb = Lb.length - 1; bb >= 0; bb--) {
            if (Vb = Lb[bb], "!important" === Vb[1].toLowerCase()) {
              Yb.important = !0;
              let Qb = this.stringFrom(Lb, bb);
              Qb = this.spacesFromEnd(Lb) + Qb, " !important" !== Qb && (Yb.raws.important = Qb);
              break
            }
            if ("important" === Vb[1].toLowerCase()) {
              let Qb = Lb.slice(0),
                Vb = "";
              for (let Lb = bb; Lb > 0; Lb--) {
                let bb = Qb[Lb][0];
                if (0 === Vb.trim().indexOf("!") && "space" !== bb) break;
                Vb = Qb.pop()[1] + Vb
              }
              0 === Vb.trim().indexOf("!") && (Yb.important = !0, Yb.raws.important = Vb, Lb = Qb)
            }
            if ("space" !== Vb[0] && "comment" !== Vb[0]) break
          }
          Lb.some((bb => "space" !== bb[0] && "comment" !== bb[0])) && (Yb.raws.between += rb.map((bb => bb[1])).join(""), rb = []), this.raw(Yb, "value", rb.concat(Lb), Qb), Yb.value.includes(":") && !Qb && this.checkMissedSemicolon(Lb)
        }
        doubleColon(bb) {
          throw this.input.error("Double colon", {
            offset: bb[2]
          }, {
            offset: bb[2] + bb[1].length
          })
        }
        emptyRule(bb) {
          let Lb = new Hb;
          this.init(Lb, bb[2]), Lb.selector = "", Lb.raws.between = "", this.current = Lb
        }
        end(bb) {
          this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.semicolon = !1, this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.spaces = "", this.current.parent ? (this.current.source.end = this.KJ(bb[2]), this.current.source.end.offset++, this.current = this.current.parent) : this.unexpectedClose(bb)
        }
        endFile() {
          this.current.parent && this.unclosedBlock(), this.current.nodes && this.current.nodes.length && (this.current.raws.semicolon = this.semicolon), this.current.raws.after = (this.current.raws.after || "") + this.spaces, this.root.source.end = this.KJ(this.tokenizer.position())
        }
        freeSemicolon(bb) {
          if (this.spaces += bb[1], this.current.nodes) {
            let bb = this.current.nodes[this.current.nodes.length - 1];
            bb && "rule" === bb.type && !bb.raws.ownSemicolon && (bb.raws.ownSemicolon = this.spaces, this.spaces = "")
          }
        }
        KJ(bb) {
          let Lb = this.input.fromOffset(bb);
          return {
            column: Lb.col,
            line: Lb.line,
            offset: bb
          }
        }
        init(bb, Lb) {
          this.current.push(bb), bb.source = {
            input: this.input,
            start: this.KJ(Lb)
          }, bb.raws.before = this.spaces, this.spaces = "", "comment" !== bb.type && (this.semicolon = !1)
        }
        other(bb) {
          let Lb = !1,
            Qb = null,
            Yb = !1,
            Vb = null,
            Hb = [],
            Sb = bb[1].startsWith("--"),
            rb = [],
            fb = bb;
          for (; fb;) {
            if (Qb = fb[0], rb.push(fb), "(" === Qb || "[" === Qb) Vb || (Vb = fb), Hb.push("(" === Qb ? ")" : "]");
            else if (Sb && Yb && "{" === Qb) Vb || (Vb = fb), Hb.push("}");
            else if (0 === Hb.length) {
              if (";" === Qb) {
                if (Yb) return void this.decl(rb, Sb);
                break
              }
              if ("{" === Qb) return void this.rule(rb);
              if ("}" === Qb) {
                this.tokenizer.back(rb.pop()), Lb = !0;
                break
              }
              ":" === Qb && (Yb = !0)
            } else Qb === Hb[Hb.length - 1] && (Hb.pop(), 0 === Hb.length && (Vb = null));
            fb = this.tokenizer.nextToken()
          }
          if (this.tokenizer.endOfFile() && (Lb = !0), Hb.length > 0 && this.unclosedBracket(Vb), Lb && Yb) {
            if (!Sb)
              for (; rb.length && (fb = rb[rb.length - 1][0], "space" === fb || "comment" === fb);) this.tokenizer.back(rb.pop());
            this.decl(rb, Sb)
          } else this.unknownWord(rb)
        }
        parse() {
          let bb;
          for (; !this.tokenizer.endOfFile();) switch (bb = this.tokenizer.nextToken(), bb[0]) {
            case "space":
              this.spaces += bb[1];
              break;
            case ";":
              this.freeSemicolon(bb);
              break;
            case "}":
              this.end(bb);
              break;
            case "comment":
              this.comment(bb);
              break;
            case "at-word":
              this.atrule(bb);
              break;
            case "{":
              this.emptyRule(bb);
              break;
            default:
              this.other(bb)
          }
          this.endFile()
        }
        precheckMissedSemicolon() {}
        raw(bb, Lb, Qb, Yb) {
          let Vb, Hb, rb, fb, mb = Qb.length,
            Ab = "",
            Fb = !0;
          for (let wb = 0; wb < mb; wb += 1) Vb = Qb[wb], Hb = Vb[0], "space" !== Hb || wb !== mb - 1 || Yb ? "comment" === Hb ? (fb = Qb[wb - 1] ? Qb[wb - 1][0] : "empty", rb = Qb[wb + 1] ? Qb[wb + 1][0] : "empty", Sb[fb] || Sb[rb] || "," === Ab.slice(-1) ? Fb = !1 : Ab += Vb[1]) : Ab += Vb[1] : Fb = !1;
          if (!Fb) {
            let Yb = Qb.reduce(((bb, Lb) => bb + Lb[1]), "");
            bb.raws[Lb] = {
              raw: Yb,
              value: Ab
            }
          }
          bb[Lb] = Ab
        }
        rule(bb) {
          bb.pop();
          let Lb = new Hb;
          this.init(Lb, bb[0][2]), Lb.raws.between = this.spacesAndCommentsFromEnd(bb), this.raw(Lb, "selector", bb), this.current = Lb
        }
        spacesAndCommentsFromEnd(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[bb.length - 1][0], "space" === Lb || "comment" === Lb);) Qb = bb.pop()[1] + Qb;
          return Qb
        }
        spacesAndCommentsFromStart(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[0][0], "space" === Lb || "comment" === Lb);) Qb += bb.shift()[1];
          return Qb
        }
        spacesFromEnd(bb) {
          let Lb, Qb = "";
          for (; bb.length && (Lb = bb[bb.length - 1][0], "space" === Lb);) Qb = bb.pop()[1] + Qb;
          return Qb
        }
        stringFrom(bb, Lb) {
          let Qb = "";
          for (let Yb = Lb; Yb < bb.length; Yb++) Qb += bb[Yb][1];
          return bb.splice(Lb, bb.length - Lb), Qb
        }
        unclosedBlock() {
          let bb = this.current.source.start;
          throw this.input.error("Unclosed block", bb.line, bb.column)
        }
        unclosedBracket(bb) {
          throw this.input.error("Unclosed bracket", {
            offset: bb[2]
          }, {
            offset: bb[2] + 1
          })
        }
        unexpectedClose(bb) {
          throw this.input.error("Unexpected }", {
            offset: bb[2]
          }, {
            offset: bb[2] + 1
          })
        }
        unknownWord(bb) {
          throw this.input.error("Unknown word", {
            offset: bb[0][2]
          }, {
            offset: bb[0][2] + bb[0][1].length
          })
        }
        unnamedAtrule(bb, Lb) {
          throw this.input.error("At-rule without name", {
            offset: Lb[2]
          }, {
            offset: Lb[2] + Lb[1].length
          })
        }
      }
    }

    function uV() {
      if (mV) return fV;
      mV = 1;
      let bb = oV(),
        Lb = qV(),
        Qb = KV();

      function Yb(bb, Yb) {
        let Vb = new Qb(bb, Yb),
          Hb = new Lb(Vb);
        try {
          Hb.parse()
        } catch (Sb) {
          throw Sb
        }
        return Hb.root
      }
      return fV = Yb, Yb.default = Yb, bb.registerParse(Yb), fV
    }

    function cV() {
      if (FV) return AV;
      FV = 1;
      let {
        isClean: bb,
        my: Lb
      } = sV(), Qb = pV(), Yb = zV(), Vb = oV(), Hb = jV(), Sb = (IV(), OV()), rb = uV(), fb = hV();
      const mb = {
          atrule: "AtRule",
          comment: "Comment",
          decl: "Declaration",
          document: "Document",
          root: "Root",
          rule: "Rule"
        },
        Ab = {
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
        Fb = {
          Once: !0,
          postcssPlugin: !0,
          prepare: !0
        };

      function wb(bb) {
        return "object" === typeof bb && "function" === typeof bb.then
      }

      function Xb(bb) {
        let Lb = !1,
          Qb = mb[bb.type];
        return "decl" === bb.type ? Lb = bb.prop.toLowerCase() : "atrule" === bb.type && (Lb = bb.name.toLowerCase()), Lb && bb.append ? [Qb, Qb + "-" + Lb, 0, Qb + "Exit", Qb + "Exit-" + Lb] : Lb ? [Qb, Qb + "-" + Lb, Qb + "Exit", Qb + "Exit-" + Lb] : bb.append ? [Qb, 0, Qb + "Exit"] : [Qb, Qb + "Exit"]
      }

      function Gb(bb) {
        let Lb;
        return Lb = "document" === bb.type ? ["Document", 0, "DocumentExit"] : "root" === bb.type ? ["Root", 0, "RootExit"] : Xb(bb), {
          eventIndex: 0,
          events: Lb,
          iterator: 0,
          node: bb,
          visitorIndex: 0,
          visitors: []
        }
      }

      function Tb(Lb) {
        return Lb[bb] = !1, Lb.nodes && Lb.nodes.forEach((bb => Tb(bb))), Lb
      }
      let kb = {};
      class ib {
        constructor(bb, Qb, Yb) {
          let Hb;
          if (this.stringified = !1, this.processed = !1, "object" !== typeof Qb || null === Qb || "root" !== Qb.type && "document" !== Qb.type)
            if (Qb instanceof ib || Qb instanceof Sb) Hb = Tb(Qb.root), Qb.map && ("undefined" === typeof Yb.map && (Yb.map = {}), Yb.map.inline || (Yb.map.inline = !1), Yb.map.prev = Qb.map);
            else {
              let bb = rb;
              Yb.syntax && (bb = Yb.syntax.parse), Yb.parser && (bb = Yb.parser), bb.parse && (bb = bb.parse);
              try {
                Hb = bb(Qb, Yb)
              } catch (fb) {
                this.processed = !0, this.error = fb
              }
              Hb && !Hb[Lb] && Vb.rebuild(Hb)
            }
          else Hb = Tb(Qb);
          this.result = new Sb(bb, Hb, Yb), this.helpers = {
            ...kb,
            postcss: kb,
            result: this.result
          }, this.plugins = this.processor.plugins.map((bb => "object" === typeof bb && bb.prepare ? {
            ...bb,
            ...bb.prepare(this.result)
          } : bb))
        }
        async () {
          return this.error ? Promise.reject(this.error) : this.processed ? Promise.resolve(this.result) : (this.processing || (this.processing = this.runAsync()), this.processing)
        } catch (bb) {
          return this.async().catch(bb)
        } finally(bb) {
          return this.async().then(bb, bb)
        }
        getAsyncError() {
          throw new Error("Use process(css).then(cb) to work with async plugins")
        }
        handleError(bb, Lb) {
          let Qb = this.result.lastPlugin;
          try {
            Lb && Lb.addToError(bb), this.error = bb, "CssSyntaxError" !== bb.name || bb.plugin ? Qb.postcssVersion : (bb.plugin = Qb.postcssPlugin, bb.setMessage())
          } catch (Yb) {
            console && console.error && console.error(Yb)
          }
          return bb
        }
        prepareVisitors() {
          this.listeners = {};
          let bb = (bb, Lb, Qb) => {
            this.listeners[Lb] || (this.listeners[Lb] = []), this.listeners[Lb].push([bb, Qb])
          };
          for (let Lb of this.plugins)
            if ("object" === typeof Lb)
              for (let Qb in Lb) {
                if (!Ab[Qb] && /^[A-Z]/.test(Qb)) throw new Error(`Unknown event ${Qb} in ${Lb.postcssPlugin}. Try to update PostCSS (${this.processor.version} now).`);
                if (!Fb[Qb])
                  if ("object" === typeof Lb[Qb])
                    for (let Yb in Lb[Qb]) bb(Lb, "*" === Yb ? Qb : Qb + "-" + Yb.toLowerCase(), Lb[Qb][Yb]);
                  else "function" === typeof Lb[Qb] && bb(Lb, Qb, Lb[Qb])
              }
          this.hasListener = Object.keys(this.listeners).length > 0
        }
        async runAsync() {
          this.plugin = 0;
          for (let bb = 0; bb < this.plugins.length; bb++) {
            let Qb = this.plugins[bb],
              Yb = this.runOnRoot(Qb);
            if (wb(Yb)) try {
              await Yb
            } catch (Lb) {
              throw this.handleError(Lb)
            }
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lb = this.result.root;
            for (; !Lb[bb];) {
              Lb[bb] = !0;
              let Yb = [Gb(Lb)];
              for (; Yb.length > 0;) {
                let bb = this.visitTick(Yb);
                if (wb(bb)) try {
                  await bb
                } catch (Qb) {
                  let bb = Yb[Yb.length - 1].node;
                  throw this.handleError(Qb, bb)
                }
              }
            }
            if (this.listeners.OnceExit)
              for (let [bb, Yb] of this.listeners.OnceExit) {
                this.result.lastPlugin = bb;
                try {
                  if ("document" === Lb.type) {
                    let bb = Lb.nodes.map((bb => Yb(bb, this.helpers)));
                    await Promise.all(bb)
                  } else await Yb(Lb, this.helpers)
                } catch (Qb) {
                  throw this.handleError(Qb)
                }
              }
          }
          return this.processed = !0, this.stringify()
        }
        runOnRoot(bb) {
          this.result.lastPlugin = bb;
          try {
            if ("object" === typeof bb && bb.Once) {
              if ("document" === this.result.root.type) {
                let Lb = this.result.root.nodes.map((Lb => bb.Once(Lb, this.helpers)));
                return wb(Lb[0]) ? Promise.all(Lb) : Lb
              }
              return bb.Once(this.result.root, this.helpers)
            }
            if ("function" === typeof bb) return bb(this.result.root, this.result)
          } catch (Lb) {
            throw this.handleError(Lb)
          }
        }
        stringify() {
          if (this.error) throw this.error;
          if (this.stringified) return this.result;
          this.stringified = !0, this.sync();
          let bb = this.result.opts,
            Lb = Yb;
          bb.syntax && (Lb = bb.syntax.stringify), bb.stringifier && (Lb = bb.stringifier), Lb.stringify && (Lb = Lb.stringify);
          let Vb = new Qb(Lb, this.result.root, this.result.opts).generate();
          return this.result.css = Vb[0], this.result.map = Vb[1], this.result
        }
        sync() {
          if (this.error) throw this.error;
          if (this.processed) return this.result;
          if (this.processed = !0, this.processing) throw this.getAsyncError();
          for (let bb of this.plugins) {
            if (wb(this.runOnRoot(bb))) throw this.getAsyncError()
          }
          if (this.prepareVisitors(), this.hasListener) {
            let Lb = this.result.root;
            for (; !Lb[bb];) Lb[bb] = !0, this.walkSync(Lb);
            if (this.listeners.OnceExit)
              if ("document" === Lb.type)
                for (let bb of Lb.nodes) this.visitSync(this.listeners.OnceExit, bb);
              else this.visitSync(this.listeners.OnceExit, Lb)
          }
          return this.result
        }
        then(bb, Lb) {
          return this.async().then(bb, Lb)
        }
        toString() {
          return this.css
        }
        visitSync(bb, Lb) {
          for (let [Yb, Vb] of bb) {
            let bb;
            this.result.lastPlugin = Yb;
            try {
              bb = Vb(Lb, this.helpers)
            } catch (Qb) {
              throw this.handleError(Qb, Lb.proxyOf)
            }
            if ("root" !== Lb.type && "document" !== Lb.type && !Lb.parent) return !0;
            if (wb(bb)) throw this.getAsyncError()
          }
        }
        visitTick(Lb) {
          let Qb = Lb[Lb.length - 1],
            {
              node: Yb,
              visitors: Vb
            } = Qb;
          if ("root" !== Yb.type && "document" !== Yb.type && !Yb.parent) return void Lb.pop();
          if (Vb.length > 0 && Qb.visitorIndex < Vb.length) {
            let [bb, Lb] = Vb[Qb.visitorIndex];
            Qb.visitorIndex += 1, Qb.visitorIndex === Vb.length && (Qb.visitors = [], Qb.visitorIndex = 0), this.result.lastPlugin = bb;
            try {
              return Lb(Yb.toProxy(), this.helpers)
            } catch (Sb) {
              throw this.handleError(Sb, Yb)
            }
          }
          if (0 !== Qb.iterator) {
            let Vb, Hb = Qb.iterator;
            for (; Vb = Yb.nodes[Yb.indexes[Hb]];)
              if (Yb.indexes[Hb] += 1, !Vb[bb]) return Vb[bb] = !0, void Lb.push(Gb(Vb));
            Qb.iterator = 0, delete Yb.indexes[Hb]
          }
          let Hb = Qb.events;
          for (; Qb.eventIndex < Hb.length;) {
            let Lb = Hb[Qb.eventIndex];
            if (Qb.eventIndex += 1, 0 === Lb) return void(Yb.nodes && Yb.nodes.length && (Yb[bb] = !0, Qb.iterator = Yb.getIterator()));
            if (this.listeners[Lb]) return void(Qb.visitors = this.listeners[Lb])
          }
          Lb.pop()
        }
        walkSync(Lb) {
          Lb[bb] = !0;
          let Qb = Xb(Lb);
          for (let Yb of Qb)
            if (0 === Yb) Lb.nodes && Lb.each((Lb => {
              Lb[bb] || this.walkSync(Lb)
            }));
            else {
              let bb = this.listeners[Yb];
              if (bb && this.visitSync(bb, Lb.toProxy())) return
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
      return ib.registerPostcss = bb => {
        kb = bb
      }, AV = ib, ib.default = ib, fb.registerLazyResult(ib), Hb.registerLazyResult(ib), AV
    }

    function yV() {
      if (TV) return GV;
      TV = 1;
      let bb = function() {
          if (XV) return wV;
          XV = 1;
          let bb = pV(),
            Lb = zV(),
            Qb = (IV(), uV());
          const Yb = OV();
          class Vb {
            constructor(Qb, Vb, Hb) {
              let Sb;
              Vb = Vb.toString(), this.stringified = !1, this._processor = Qb, this._css = Vb, this._opts = Hb, this._map = void 0;
              let rb = Lb;
              this.result = new Yb(this._processor, Sb, this._opts), this.result.css = Vb;
              let fb = this;
              Object.defineProperty(this.result, "root", {
                get: () => fb.root
              });
              let mb = new bb(rb, Sb, this._opts, Vb);
              if (mb.isMap()) {
                let [bb, Lb] = mb.generate();
                bb && (this.result.css = bb), Lb && (this.result.map = Lb)
              } else mb.clearAnnotation(), this.result.css = mb.css
            }
            async () {
              return this.error ? Promise.reject(this.error) : Promise.resolve(this.result)
            } catch (bb) {
              return this.async().catch(bb)
            } finally(bb) {
              return this.async().then(bb, bb)
            }
            sync() {
              if (this.error) throw this.error;
              return this.result
            }
            then(bb, Lb) {
              return this.async().then(bb, Lb)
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
              let bb, Lb = Qb;
              try {
                bb = Lb(this._css, this._opts)
              } catch (Yb) {
                this.error = Yb
              }
              if (this.error) throw this.error;
              return this._root = bb, bb
            }
            get[Symbol.toStringTag]() {
              return "NoWorkResult"
            }
          }
          return wV = Vb, Vb.default = Vb, wV
        }(),
        Lb = cV(),
        Qb = jV(),
        Yb = hV();
      class Vb {
        constructor() {
          let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
          this.version = "8.4.38", this.plugins = this.normalize(bb)
        }
        normalize(bb) {
          let Lb = [];
          for (let Qb of bb)
            if (!0 === Qb.postcss ? Qb = Qb() : Qb.postcss && (Qb = Qb.postcss), "object" === typeof Qb && Array.isArray(Qb.plugins)) Lb = Lb.concat(Qb.plugins);
            else if ("object" === typeof Qb && Qb.postcssPlugin) Lb.push(Qb);
          else if ("function" === typeof Qb) Lb.push(Qb);
          else {
            if ("object" !== typeof Qb || !Qb.parse && !Qb.stringify) throw new Error(Qb + " is not a PostCSS plugin")
          }
          return Lb
        }
        process(Qb) {
          let Yb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return this.plugins.length || Yb.parser || Yb.stringifier || Yb.syntax ? new Lb(this, Qb, Yb) : new bb(this, Qb, Yb)
        }
        use(bb) {
          return this.plugins = this.plugins.concat(this.normalize([bb])), this
        }
      }
      return GV = Vb, Vb.default = Vb, Yb.registerProcessor(Vb), Qb.registerProcessor(Vb), GV
    }
    const WV = AY(function() {
      if (lV) return aV;
      lV = 1;
      let bb = aY(),
        Lb = gV(),
        Qb = cV(),
        Yb = oV(),
        Vb = yV(),
        Hb = zV(),
        Sb = function() {
          if (iV) return kV;
          iV = 1;
          let bb = gV(),
            Lb = eV(),
            Qb = MV(),
            Yb = BV(),
            Vb = KV(),
            Hb = hV(),
            Sb = CV();

          function rb(fb, mb) {
            if (Array.isArray(fb)) return fb.map((bb => rb(bb)));
            let {
              inputs: Ab,
              ...Fb
            } = fb;
            if (Ab) {
              mb = [];
              for (let bb of Ab) {
                let Qb = {
                  ...bb,
                  __proto__: Vb.prototype
                };
                Qb.map && (Qb.map = {
                  ...Qb.map,
                  __proto__: Lb.prototype
                }), mb.push(Qb)
              }
            }
            if (Fb.nodes && (Fb.nodes = fb.nodes.map((bb => rb(bb, mb)))), Fb.source) {
              let {
                inputId: bb,
                ...Lb
              } = Fb.source;
              Fb.source = Lb, null != bb && (Fb.source.input = mb[bb])
            }
            if ("root" === Fb.type) return new Hb(Fb);
            if ("decl" === Fb.type) return new bb(Fb);
            if ("rule" === Fb.type) return new Sb(Fb);
            if ("comment" === Fb.type) return new Qb(Fb);
            if ("atrule" === Fb.type) return new Yb(Fb);
            throw new Error("Unknown node type: " + fb.type)
          }
          return kV = rb, rb.default = rb, kV
        }(),
        rb = jV(),
        fb = EV(),
        mb = MV(),
        Ab = BV(),
        Fb = OV(),
        wb = KV(),
        Xb = uV(),
        Gb = tV(),
        Tb = CV(),
        kb = hV(),
        ib = PV();

      function ab() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        return 1 === Lb.length && Array.isArray(Lb[0]) && (Lb = Lb[0]), new Vb(Lb)
      }
      return ab.plugin = function(bb, Lb) {
        let Qb, Yb = !1;

        function Hb() {
          console && console.warn && !Yb && (Yb = !0, console.warn(bb + ": postcss.plugin was deprecated. Migration guide:\nhttps://evilmartians.com/chronicles/postcss-8-plugin-migration"), {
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
          }.LANG.startsWith("cn") && console.warn(bb + ": \u91cc\u9762 postcss.plugin \u88ab\u5f03\u7528. \u8fc1\u79fb\u6307\u5357:\nhttps://www.w3ctech.com/topic/2226"));
          let Qb = Lb(...arguments);
          return Qb.postcssPlugin = bb, Qb.postcssVersion = (new Vb).version, Qb
        }
        return Object.defineProperty(Hb, "postcss", {
          get: () => (Qb || (Qb = Hb()), Qb)
        }), Hb.process = function(bb, Lb, Qb) {
          return ab([Hb(Qb)]).process(bb, Lb)
        }, Hb
      }, ab.stringify = Hb, ab.parse = Xb, ab.fromJSON = Sb, ab.list = Gb, ab.comment = bb => new mb(bb), ab.atRule = bb => new Ab(bb), ab.decl = bb => new Lb(bb), ab.rule = bb => new Tb(bb), ab.root = bb => new kb(bb), ab.document = bb => new rb(bb), ab.CssSyntaxError = bb, ab.Declaration = Lb, ab.R6 = Yb, ab.Processor = Vb, ab.Document = rb, ab.Comment = mb, ab.Warning = fb, ab.AtRule = Ab, ab.Result = Fb, ab.Input = wb, ab.Rule = Tb, ab.Root = kb, ab.Node = ib, Qb.registerPostcss(ab), aV = ab, ab.default = ab, aV
    }());
    WV.stringify, WV.fromJSON, WV.plugin, WV.parse, WV.list, WV.document, WV.comment, WV.atRule, WV.rule, WV.decl, WV.root, WV.CssSyntaxError, WV.Declaration, WV.R6, WV.Processor, WV.Document, WV.Comment, WV.Warning, WV.AtRule, WV.Result, WV.Input, WV.Rule, WV.Root, WV.Node;
    var DV = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(DV || {});

    function UV(bb) {
      const Lb = [];
      for (const Qb in bb) {
        const Yb = bb[Qb];
        if ("string" !== typeof Yb) continue;
        const Vb = dV(Qb);
        Lb.push(`${Vb}: ${Yb};`)
      }
      return Lb.join(" ")
    }
    const ZV = /-([a-z])/g,
      nV = /^--[a-zA-Z0-9-]+$/,
      vV = bb => nV.test(bb) ? bb : bb.replace(ZV, ((bb, Lb) => Lb ? Lb.toUpperCase() : "")),
      RV = /\B([A-Z])/g,
      dV = bb => bb.replace(RV, "-$1").toLowerCase();
    class bH {
      constructor() {
        SY(this, "parentElement", null), SY(this, "parentNode", null), SY(this, "ownerDocument"), SY(this, "firstChild", null), SY(this, "lastChild", null), SY(this, "previousSibling", null), SY(this, "nextSibling", null), SY(this, "ELEMENT_NODE", 1), SY(this, "TEXT_NODE", 3), SY(this, "nodeType"), SY(this, "nodeName"), SY(this, "RRNodeType")
      }
      get childNodes() {
        const bb = [];
        let Lb = this.firstChild;
        for (; Lb;) bb.push(Lb), Lb = Lb.nextSibling;
        return bb
      }
      contains(bb) {
        if (!(bb instanceof bH)) return !1;
        if (bb.ownerDocument !== this.ownerDocument) return !1;
        if (bb === this) return !0;
        for (; bb.parentNode;) {
          if (bb.parentNode === this) return !0;
          bb = bb.parentNode
        }
        return !1
      }
      appendChild(bb) {
        throw new Error("RRDomException: Failed to execute 'appendChild' on 'RRNode': This RRNode type does not support this method.")
      }
      insertBefore(bb, Lb) {
        throw new Error("RRDomException: Failed to execute 'insertBefore' on 'RRNode': This RRNode type does not support this method.")
      }
      removeChild(bb) {
        throw new Error("RRDomException: Failed to execute 'removeChild' on 'RRNode': This RRNode type does not support this method.")
      }
      toString() {
        return "RRNode"
      }
    }
    class LH extends bH {
      constructor() {
        for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
        super(Lb), SY(this, "nodeType", 9), SY(this, "nodeName", "#document"), SY(this, "compatMode", "CSS1Compat"), SY(this, "RRNodeType", DV.Document), SY(this, "textContent", null), this.ownerDocument = this
      }
      get documentElement() {
        return this.childNodes.find((bb => bb.RRNodeType === DV.Element && "HTML" === bb.tagName)) || null
      }
      get body() {
        var bb;
        return (null == (bb = this.documentElement) ? void 0 : bb.childNodes.find((bb => bb.RRNodeType === DV.Element && "BODY" === bb.tagName))) || null
      }
      get head() {
        var bb;
        return (null == (bb = this.documentElement) ? void 0 : bb.childNodes.find((bb => bb.RRNodeType === DV.Element && "HEAD" === bb.tagName))) || null
      }
      get implementation() {
        return this
      }
      get firstElementChild() {
        return this.documentElement
      }
      appendChild(bb) {
        const Lb = bb.RRNodeType;
        if ((Lb === DV.Element || Lb === DV.DocumentType) && this.childNodes.some((bb => bb.RRNodeType === Lb))) throw new Error(`RRDomException: Failed to execute 'appendChild' on 'RRNode': Only one ${Lb===DV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Qb = AH(this, bb);
        return Qb.parentElement = null, Qb
      }
      insertBefore(bb, Lb) {
        const Qb = bb.RRNodeType;
        if ((Qb === DV.Element || Qb === DV.DocumentType) && this.childNodes.some((bb => bb.RRNodeType === Qb))) throw new Error(`RRDomException: Failed to execute 'insertBefore' on 'RRNode': Only one ${Qb===DV.Element?"RRElement":"RRDoctype"} on RRDocument allowed.`);
        const Yb = FH(this, bb, Lb);
        return Yb.parentElement = null, Yb
      }
      removeChild(bb) {
        return wH(this, bb)
      }
      open() {
        this.firstChild = null, this.lastChild = null
      }
      close() {}
      write(bb) {
        let Lb;
        if ('<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "">' === bb ? Lb = "-//W3C//DTD XHTML 1.0 Transitional//EN" : '<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.0 Transitional//EN" "">' === bb && (Lb = "-//W3C//DTD HTML 4.0 Transitional//EN"), Lb) {
          const bb = this.createDocumentType("html", Lb, "");
          this.open(), this.appendChild(bb)
        }
      }
      createDocument(bb, Lb, Qb) {
        return new LH
      }
      createDocumentType(bb, Lb, Qb) {
        const Yb = new QH(bb, Lb, Qb);
        return Yb.ownerDocument = this, Yb
      }
      createElement(bb) {
        const Lb = new YH(bb);
        return Lb.ownerDocument = this, Lb
      }
      createElementNS(bb, Lb) {
        return this.createElement(Lb)
      }
      createTextNode(bb) {
        const Lb = new SH(bb);
        return Lb.ownerDocument = this, Lb
      }
      createComment(bb) {
        const Lb = new rH(bb);
        return Lb.ownerDocument = this, Lb
      }
      createCDATASection(bb) {
        const Lb = new fH(bb);
        return Lb.ownerDocument = this, Lb
      }
      toString() {
        return "RRDocument"
      }
    }
    class QH extends bH {
      constructor(bb, Lb, Qb) {
        super(), SY(this, "nodeType", 10), SY(this, "RRNodeType", DV.DocumentType), SY(this, "name"), SY(this, "publicId"), SY(this, "systemId"), SY(this, "textContent", null), this.name = bb, this.publicId = Lb, this.systemId = Qb, this.nodeName = bb
      }
      toString() {
        return "RRDocumentType"
      }
    }
    class YH extends bH {
      constructor(bb) {
        super(), SY(this, "nodeType", 1), SY(this, "RRNodeType", DV.Element), SY(this, "tagName"), SY(this, "attributes", {}), SY(this, "shadowRoot", null), SY(this, "scrollLeft"), SY(this, "scrollTop"), this.tagName = bb.toUpperCase(), this.nodeName = bb.toUpperCase()
      }
      get textContent() {
        let bb = "";
        return this.childNodes.forEach((Lb => bb += Lb.textContent)), bb
      }
      set textContent(bb) {
        this.firstChild = null, this.lastChild = null, this.appendChild(this.ownerDocument.createTextNode(bb))
      }
      get classList() {
        return new mH(this.attributes.class, (bb => {
          this.attributes.class = bb
        }))
      }
      get id() {
        return this.attributes.id || ""
      }
      get className() {
        return this.attributes.class || ""
      }
      get style() {
        const bb = this.attributes.style ? function(bb) {
            const Lb = {},
              Qb = /:(.+)/;
            return bb.replace(/\/\*.*?\*\//g, "").split(/;(?![^(]*\))/g).forEach((function(bb) {
              if (bb) {
                const Yb = bb.split(Qb);
                Yb.length > 1 && (Lb[vV(Yb[0].trim())] = Yb[1].trim())
              }
            })), Lb
          }(this.attributes.style) : {},
          Lb = /\B([A-Z])/g;
        return bb.setProperty = (Qb, Yb, Vb) => {
          if (Lb.test(Qb)) return;
          const Hb = vV(Qb);
          Yb ? bb[Hb] = Yb : delete bb[Hb], "important" === Vb && (bb[Hb] += " !important"), this.attributes.style = UV(bb)
        }, bb.removeProperty = Qb => {
          if (Lb.test(Qb)) return "";
          const Yb = vV(Qb),
            Vb = bb[Yb] || "";
          return delete bb[Yb], this.attributes.style = UV(bb), Vb
        }, bb
      }
      getAttribute(bb) {
        return void 0 === this.attributes[bb] ? null : this.attributes[bb]
      }
      setAttribute(bb, Lb) {
        this.attributes[bb] = Lb
      }
      setAttributeNS(bb, Lb, Qb) {
        this.setAttribute(Lb, Qb)
      }
      removeAttribute(bb) {
        delete this.attributes[bb]
      }
      appendChild(bb) {
        return AH(this, bb)
      }
      insertBefore(bb, Lb) {
        return FH(this, bb, Lb)
      }
      removeChild(bb) {
        return wH(this, bb)
      }
      attachShadow(bb) {
        const Lb = this.ownerDocument.createElement("SHADOWROOT");
        return this.shadowRoot = Lb, Lb
      }
      dispatchEvent(bb) {
        return !0
      }
      toString() {
        let bb = "";
        for (const Lb in this.attributes) bb += `${Lb}="${this.attributes[Lb]}" `;
        return `${this.tagName} ${bb}`
      }
    }
    class VH extends YH {
      constructor() {
        super(...arguments), SY(this, "currentTime"), SY(this, "volume"), SY(this, "paused"), SY(this, "muted"), SY(this, "playbackRate"), SY(this, "loop")
      }
      attachShadow(bb) {
        throw new Error("RRDomException: Failed to execute 'attachShadow' on 'RRElement': This RRElement does not support attachShadow")
      }
      play() {
        this.paused = !1
      }
      pause() {
        this.paused = !0
      }
    }
    class HH extends YH {
      constructor() {
        super(...arguments), SY(this, "tagName", "DIALOG"), SY(this, "nodeName", "DIALOG")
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
    class SH extends bH {
      constructor(bb) {
        super(), SY(this, "nodeType", 3), SY(this, "nodeName", "#text"), SY(this, "RRNodeType", DV.Text), SY(this, "data"), this.data = bb
      }
      get textContent() {
        return this.data
      }
      set textContent(bb) {
        this.data = bb
      }
      toString() {
        return `RRText text=${JSON.stringify(this.data)}`
      }
    }
    class rH extends bH {
      constructor(bb) {
        super(), SY(this, "nodeType", 8), SY(this, "nodeName", "#comment"), SY(this, "RRNodeType", DV.Comment), SY(this, "data"), this.data = bb
      }
      get textContent() {
        return this.data
      }
      set textContent(bb) {
        this.data = bb
      }
      toString() {
        return `RRComment text=${JSON.stringify(this.data)}`
      }
    }
    class fH extends bH {
      constructor(bb) {
        super(), SY(this, "nodeName", "#cdata-section"), SY(this, "nodeType", 4), SY(this, "RRNodeType", DV.CDATA), SY(this, "data"), this.data = bb
      }
      get textContent() {
        return this.data
      }
      set textContent(bb) {
        this.data = bb
      }
      toString() {
        return `RRCDATASection data=${JSON.stringify(this.data)}`
      }
    }
    class mH {
      constructor(bb, Lb) {
        var Qb = this;
        if (SY(this, "onChange"), SY(this, "classes", []), SY(this, "add", (function() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            for (const Vb of Lb) {
              const bb = String(Vb);
              Qb.classes.indexOf(bb) >= 0 || Qb.classes.push(bb)
            }
            Qb.onChange && Qb.onChange(Qb.classes.join(" "))
          })), SY(this, "remove", (function() {
            for (var bb = arguments.length, Lb = new Array(bb), Yb = 0; Yb < bb; Yb++) Lb[Yb] = arguments[Yb];
            Qb.classes = Qb.classes.filter((bb => -1 === Lb.indexOf(bb))), Qb.onChange && Qb.onChange(Qb.classes.join(" "))
          })), bb) {
          const Lb = bb.trim().split(/\s+/);
          this.classes.push(...Lb)
        }
        this.onChange = Lb
      }
    }

    function AH(bb, Lb) {
      return Lb.parentNode && Lb.parentNode.removeChild(Lb), bb.lastChild ? (bb.lastChild.nextSibling = Lb, Lb.previousSibling = bb.lastChild) : (bb.firstChild = Lb, Lb.previousSibling = null), bb.lastChild = Lb, Lb.nextSibling = null, Lb.parentNode = bb, Lb.parentElement = bb, Lb.ownerDocument = bb.ownerDocument, Lb
    }

    function FH(bb, Lb, Qb) {
      if (!Qb) return AH(bb, Lb);
      if (Qb.parentNode !== bb) throw new Error("Failed to execute 'insertBefore' on 'RRNode': The RRNode before which the new node is to be inserted is not a child of this RRNode.");
      return Lb === Qb || (Lb.parentNode && Lb.parentNode.removeChild(Lb), Lb.previousSibling = Qb.previousSibling, Qb.previousSibling = Lb, Lb.nextSibling = Qb, Lb.previousSibling ? Lb.previousSibling.nextSibling = Lb : bb.firstChild = Lb, Lb.parentElement = bb, Lb.parentNode = bb, Lb.ownerDocument = bb.ownerDocument), Lb
    }

    function wH(bb, Lb) {
      if (Lb.parentNode !== bb) throw new Error("Failed to execute 'removeChild' on 'RRNode': The RRNode to be removed is not a child of this RRNode.");
      return Lb.previousSibling ? Lb.previousSibling.nextSibling = Lb.nextSibling : bb.firstChild = Lb.nextSibling, Lb.nextSibling ? Lb.nextSibling.previousSibling = Lb.previousSibling : bb.lastChild = Lb.previousSibling, Lb.previousSibling = null, Lb.nextSibling = null, Lb.parentElement = null, Lb.parentNode = null, Lb
    }
    var XH = (bb => (bb[bb.PLACEHOLDER = 0] = "PLACEHOLDER", bb[bb.ELEMENT_NODE = 1] = "ELEMENT_NODE", bb[bb.ATTRIBUTE_NODE = 2] = "ATTRIBUTE_NODE", bb[bb.TEXT_NODE = 3] = "TEXT_NODE", bb[bb.CDATA_SECTION_NODE = 4] = "CDATA_SECTION_NODE", bb[bb.ENTITY_REFERENCE_NODE = 5] = "ENTITY_REFERENCE_NODE", bb[bb.ENTITY_NODE = 6] = "ENTITY_NODE", bb[bb.PROCESSING_INSTRUCTION_NODE = 7] = "PROCESSING_INSTRUCTION_NODE", bb[bb.COMMENT_NODE = 8] = "COMMENT_NODE", bb[bb.DOCUMENT_NODE = 9] = "DOCUMENT_NODE", bb[bb.DOCUMENT_TYPE_NODE = 10] = "DOCUMENT_TYPE_NODE", bb[bb.DOCUMENT_FRAGMENT_NODE = 11] = "DOCUMENT_FRAGMENT_NODE", bb))(XH || {});
    const GH = {
        svg: "http://www.w3.org/2000/svg",
        "xlink:href": "http://www.w3.org/1999/xlink",
        xmlns: "http://www.w3.org/2000/xmlns/"
      },
      TH = {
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
    let kH = null;

    function iH(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lb.mirror || Lb.ownerDocument.mirror;
      bb = function(bb, Lb, Qb, Yb) {
          var Vb;
          Qb.afterAppend && !kH && (kH = new WeakSet, setTimeout((() => {
            kH = null
          }), 0));
          if (!NH(bb, Lb)) {
            const Hb = lH(Lb, Qb.mirror, Yb);
            null == (Vb = bb.parentNode) || Vb.replaceChild(Hb, bb), bb = Hb
          }
          switch (Lb.RRNodeType) {
            case DV.Document:
              if (!sH(bb, Lb, Qb.mirror, Yb)) {
                const Vb = Yb.getMeta(Lb);
                Vb && (Qb.mirror.removeNodeFromMap(bb), bb.close(), bb.open(), Qb.mirror.add(bb, Vb), null == kH || kH.add(bb))
              }
              break;
            case DV.Element: {
              const Vb = bb,
                Hb = Lb;
              switch (Hb.tagName) {
                case "IFRAME": {
                  const Vb = bb.contentDocument;
                  if (!Vb) break;
                  iH(Vb, Lb.contentDocument, Qb, Yb);
                  break
                }
              }
              Hb.shadowRoot && (Vb.shadowRoot || Vb.attachShadow({
                  mode: "open"
                }), aH(Vb.shadowRoot, Hb.shadowRoot, Qb, Yb)),
                function(bb, Lb, Qb) {
                  const Yb = bb.attributes,
                    Vb = Lb.attributes;
                  for (const Sb in Vb) {
                    const Yb = Vb[Sb],
                      rb = Qb.getMeta(Lb);
                    if ((null == rb ? void 0 : rb.isSVG) && GH[Sb]) bb.setAttributeNS(GH[Sb], Sb, Yb);
                    else if ("CANVAS" === Lb.tagName && "rr_dataURL" === Sb) {
                      const Lb = document.createElement("img");
                      Lb.src = Yb, Lb.onload = () => {
                        const Qb = bb.getContext("2d");
                        Qb && Qb.drawImage(Lb, 0, 0, Lb.width, Lb.height)
                      }
                    } else {
                      if ("IFRAME" === Lb.tagName && "srcdoc" === Sb) continue;
                      try {
                        bb.setAttribute(Sb, Yb)
                      } catch (Hb) {
                        console.warn(Hb)
                      }
                    }
                  }
                  for (const {
                      name: Sb
                    }
                    of Array.from(Yb)) Sb in Vb || bb.removeAttribute(Sb);
                  Lb.scrollLeft && (bb.scrollLeft = Lb.scrollLeft), Lb.scrollTop && (bb.scrollTop = Lb.scrollTop)
                }(Vb, Hb, Yb);
              break
            }
          }
          return bb
        }(bb, Lb, Qb, Yb), aH(bb, Lb, Qb, Yb),
        function(bb, Lb, Qb) {
          var Yb;
          switch (Lb.RRNodeType) {
            case DV.Document: {
              const bb = Lb.scrollData;
              bb && Qb.applyScroll(bb, !0);
              break
            }
            case DV.Element: {
              const Yb = bb,
                Hb = Lb;
              switch (Hb.scrollData && Qb.applyScroll(Hb.scrollData, !0), Hb.inputData && Qb.applyInput(Hb.inputData), Hb.tagName) {
                case "AUDIO":
                case "VIDEO": {
                  const Lb = bb,
                    Qb = Hb;
                  void 0 !== Qb.paused && (Qb.paused ? Lb.pause() : Lb.play()), void 0 !== Qb.muted && (Lb.muted = Qb.muted), void 0 !== Qb.volume && (Lb.volume = Qb.volume), void 0 !== Qb.currentTime && (Lb.currentTime = Qb.currentTime), void 0 !== Qb.playbackRate && (Lb.playbackRate = Qb.playbackRate), void 0 !== Qb.loop && (Lb.loop = Qb.loop);
                  break
                }
                case "CANVAS": {
                  const Vb = Lb;
                  if (null !== Vb.rr_dataURL) {
                    const bb = document.createElement("img");
                    bb.onload = () => {
                      const Lb = Yb.getContext("2d");
                      Lb && Lb.drawImage(bb, 0, 0, bb.width, bb.height)
                    }, bb.src = Vb.rr_dataURL
                  }
                  Vb.canvasMutations.forEach((Lb => Qb.applyCanvas(Lb.event, Lb.mutation, bb)));
                  break
                }
                case "STYLE": {
                  const bb = Yb.sheet;
                  bb && Lb.rules.forEach((Lb => Qb.applyStyleSheetMutation(Lb, bb)));
                  break
                }
                case "DIALOG": {
                  const bb = Yb,
                    Lb = Hb,
                    Qb = bb.open,
                    Sb = bb.matches("dialog:modal"),
                    rb = Lb.open,
                    fb = Lb.isModal,
                    mb = Sb !== fb,
                    Ab = Qb !== rb;
                  if ((mb || Qb && Ab) && bb.close(), rb && (Ab || mb)) try {
                    fb ? bb.showModal() : bb.show()
                  } catch (Vb) {
                    console.warn(Vb)
                  }
                  break
                }
              }
              break
            }
            case DV.Text:
            case DV.Comment:
            case DV.CDATA:
              bb.textContent !== Lb.data && (bb.textContent = Lb.data)
          }(null == kH ? void 0 : kH.has(bb)) && (kH.delete(bb), null == (Yb = Qb.afterAppend) || Yb.call(Qb, bb, Qb.mirror.getId(bb)))
        }(bb, Lb, Qb)
    }

    function aH(bb, Lb, Qb, Yb) {
      const Vb = Array.from(bb.childNodes),
        Hb = Lb.childNodes;
      if (0 === Vb.length && 0 === Hb.length) return;
      let Sb, rb, fb = 0,
        mb = Vb.length - 1,
        Ab = 0,
        Fb = Hb.length - 1,
        wb = Vb[fb],
        Xb = Vb[mb],
        Gb = Hb[Ab],
        Tb = Hb[Fb];
      for (; fb <= mb && Ab <= Fb;)
        if (void 0 === wb) wb = Vb[++fb];
        else if (void 0 === Xb) Xb = Vb[--mb];
      else if (sH(wb, Gb, Qb.mirror, Yb)) wb = Vb[++fb], Gb = Hb[++Ab];
      else if (sH(Xb, Tb, Qb.mirror, Yb)) Xb = Vb[--mb], Tb = Hb[--Fb];
      else if (sH(wb, Tb, Qb.mirror, Yb)) {
        try {
          bb.insertBefore(wb, Xb.nextSibling)
        } catch (ab) {
          console.warn(ab)
        }
        wb = Vb[++fb], Tb = Hb[--Fb]
      } else if (sH(Xb, Gb, Qb.mirror, Yb)) {
        try {
          bb.insertBefore(Xb, wb)
        } catch (ab) {
          console.warn(ab)
        }
        Xb = Vb[--mb], Gb = Hb[++Ab]
      } else {
        if (!Sb) {
          Sb = {};
          for (let bb = fb; bb <= mb; bb++) {
            const Lb = Vb[bb];
            Lb && Qb.mirror.hasNode(Lb) && (Sb[Qb.mirror.getId(Lb)] = bb)
          }
        }
        rb = Sb[Yb.getId(Gb)];
        const Lb = Vb[rb];
        if (void 0 !== rb && Lb && sH(Lb, Gb, Qb.mirror, Yb)) {
          try {
            bb.insertBefore(Lb, wb)
          } catch (ab) {
            console.warn(ab)
          }
          Vb[rb] = void 0
        } else {
          const Lb = lH(Gb, Qb.mirror, Yb);
          "#document" === bb.nodeName && wb && (Lb.nodeType === Lb.DOCUMENT_TYPE_NODE && wb.nodeType === wb.DOCUMENT_TYPE_NODE || Lb.nodeType === Lb.ELEMENT_NODE && wb.nodeType === wb.ELEMENT_NODE) && (bb.removeChild(wb), Qb.mirror.removeNodeFromMap(wb), wb = Vb[++fb]);
          try {
            bb.insertBefore(Lb, wb || null)
          } catch (ab) {
            console.warn(ab)
          }
        }
        Gb = Hb[++Ab]
      }
      if (fb > mb) {
        const Lb = Hb[Fb + 1];
        let Vb = null;
        for (Lb && (Vb = Qb.mirror.RSb(Yb.getId(Lb))); Ab <= Fb; ++Ab) {
          const Lb = lH(Hb[Ab], Qb.mirror, Yb);
          try {
            bb.insertBefore(Lb, Vb)
          } catch (ab) {
            console.warn(ab)
          }
        }
      } else if (Ab > Fb)
        for (; fb <= mb; fb++) {
          const Lb = Vb[fb];
          if (Lb && Lb.parentNode === bb) try {
            bb.removeChild(Lb), Qb.mirror.removeNodeFromMap(Lb)
          } catch (ab) {
            console.warn(ab)
          }
        }
      let kb = bb.firstChild,
        ib = Lb.firstChild;
      for (; null !== kb && null !== ib;) iH(kb, ib, Qb, Yb), kb = kb.nextSibling, ib = ib.nextSibling
    }

    function lH(bb, Lb, Qb) {
      const Yb = Qb.getId(bb),
        Vb = Qb.getMeta(bb);
      let Hb = null;
      if (Yb > -1 && (Hb = Lb.RSb(Yb)), null !== Hb && NH(Hb, bb)) return Hb;
      switch (bb.RRNodeType) {
        case DV.Document:
          Hb = new Document;
          break;
        case DV.DocumentType:
          Hb = document.implementation.createDocumentType(bb.name, bb.publicId, bb.systemId);
          break;
        case DV.Element: {
          let Lb = bb.tagName.toLowerCase();
          Lb = TH[Lb] || Lb, Hb = Vb && "isSVG" in Vb && (null == Vb ? void 0 : Vb.isSVG) ? document.createElementNS(GH.svg, Lb) : document.createElement(bb.tagName);
          break
        }
        case DV.Text:
          Hb = document.createTextNode(bb.data);
          break;
        case DV.Comment:
          Hb = document.createComment(bb.data);
          break;
        case DV.CDATA:
          Hb = document.createCDATASection(bb.data)
      }
      Vb && Lb.add(Hb, {
        ...Vb
      });
      try {
        null == kH || kH.add(Hb)
      } catch (Sb) {}
      return Hb
    }

    function NH(bb, Lb) {
      return bb.nodeType === Lb.nodeType && (bb.nodeType !== bb.ELEMENT_NODE || bb.tagName.toUpperCase() === Lb.tagName)
    }

    function sH(bb, Lb, Qb, Yb) {
      const Vb = Qb.getId(bb),
        Hb = Yb.getId(Lb);
      return -1 !== Vb && Vb === Hb && NH(bb, Lb)
    }
    class xH extends LH {
      constructor(bb) {
        super(), SY(this, "UNSERIALIZED_STARTING_ID", -2), SY(this, "_unserializedId", this.UNSERIALIZED_STARTING_ID), SY(this, "mirror", new OH), SY(this, "scrollData", null), bb && (this.mirror = bb)
      }
      get unserializedId() {
        return this._unserializedId--
      }
      createDocument(bb, Lb, Qb) {
        return new xH
      }
      createDocumentType(bb, Lb, Qb) {
        const Yb = new zH(bb, Lb, Qb);
        return Yb.ownerDocument = this, Yb
      }
      createElement(bb) {
        const Lb = bb.toUpperCase();
        let Qb;
        switch (Lb) {
          case "AUDIO":
          case "VIDEO":
            Qb = new gH(Lb);
            break;
          case "IFRAME":
            Qb = new pH(Lb, this.mirror);
            break;
          case "CANVAS":
            Qb = new eH(Lb);
            break;
          case "STYLE":
            Qb = new KH(Lb);
            break;
          case "DIALOG":
            Qb = new JH(Lb);
            break;
          default:
            Qb = new PH(Lb)
        }
        return Qb.ownerDocument = this, Qb
      }
      createComment(bb) {
        const Lb = new oH(bb);
        return Lb.ownerDocument = this, Lb
      }
      createCDATASection(bb) {
        const Lb = new jH(bb);
        return Lb.ownerDocument = this, Lb
      }
      createTextNode(bb) {
        const Lb = new MH(bb);
        return Lb.ownerDocument = this, Lb
      }
      destroyTree() {
        this.firstChild = null, this.lastChild = null, this.mirror.reset()
      }
      open() {
        super.open(), this._unserializedId = this.UNSERIALIZED_STARTING_ID
      }
    }
    const zH = QH;
    class PH extends YH {
      constructor() {
        super(...arguments), SY(this, "inputData", null), SY(this, "scrollData", null)
      }
    }
    class gH extends VH {}
    class JH extends HH {}
    class eH extends PH {
      constructor() {
        super(...arguments), SY(this, "rr_dataURL", null), SY(this, "canvasMutations", [])
      }
      getContext() {
        return null
      }
    }
    class KH extends PH {
      constructor() {
        super(...arguments), SY(this, "rules", [])
      }
    }
    class pH extends PH {
      constructor(bb, Lb) {
        super(bb), SY(this, "contentDocument", new xH), this.contentDocument.mirror = Lb
      }
    }
    const MH = SH,
      oH = rH,
      jH = fH;

    function IH(bb, Lb, Qb, Yb) {
      let Vb;
      switch (bb.nodeType) {
        case XH.DOCUMENT_NODE:
          Yb && "IFRAME" === Yb.nodeName ? Vb = Yb.contentDocument : (Vb = Lb, Vb.compatMode = bb.compatMode);
          break;
        case XH.DOCUMENT_TYPE_NODE: {
          const Qb = bb;
          Vb = Lb.createDocumentType(Qb.name, Qb.publicId, Qb.systemId);
          break
        }
        case XH.ELEMENT_NODE: {
          const Qb = bb,
            Yb = (Hb = Qb) instanceof HTMLFormElement ? "FORM" : Hb.tagName.toUpperCase();
          Vb = Lb.createElement(Yb);
          const Sb = Vb;
          for (const {
              name: bb,
              value: Lb
            }
            of Array.from(Qb.attributes)) Sb.attributes[bb] = Lb;
          Qb.scrollLeft && (Sb.scrollLeft = Qb.scrollLeft), Qb.scrollTop && (Sb.scrollTop = Qb.scrollTop);
          break
        }
        case XH.TEXT_NODE:
          Vb = Lb.createTextNode(bb.textContent || "");
          break;
        case XH.CDATA_SECTION_NODE:
          Vb = Lb.createCDATASection(bb.data);
          break;
        case XH.COMMENT_NODE:
          Vb = Lb.createComment(bb.textContent || "");
          break;
        case XH.DOCUMENT_FRAGMENT_NODE:
          Vb = Yb.attachShadow({
            mode: "open"
          });
          break;
        default:
          return null
      }
      var Hb;
      let Sb = Qb.getMeta(bb);
      return Lb instanceof xH && (Sb || (Sb = BH(Vb, Lb.unserializedId), Qb.add(bb, Sb)), Lb.mirror.add(Vb, {
        ...Sb
      })), Vb
    }

    function EH(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new mY,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new xH;
      return function bb(Yb, Vb) {
        const Hb = IH(Yb, Qb, Lb, Vb);
        if (null !== Hb)
          if ("IFRAME" !== (null == Vb ? void 0 : Vb.nodeName) && Yb.nodeType !== XH.DOCUMENT_FRAGMENT_NODE && (null == Vb || Vb.appendChild(Hb), Hb.parentNode = Vb, Hb.parentElement = Vb), "IFRAME" === Yb.nodeName) {
            const Lb = Yb.contentDocument;
            Lb && bb(Lb, Hb)
          } else Yb.nodeType !== XH.DOCUMENT_NODE && Yb.nodeType !== XH.ELEMENT_NODE && Yb.nodeType !== XH.DOCUMENT_FRAGMENT_NODE || (Yb.nodeType === XH.ELEMENT_NODE && Yb.shadowRoot && bb(Yb.shadowRoot, Hb), Yb.childNodes.forEach((Lb => bb(Lb, Hb))))
      }(bb, null), Qb
    }
    class OH {
      constructor() {
        SY(this, "idNodeMap", new Map), SY(this, "nodeMetaMap", new WeakMap)
      }
      getId(bb) {
        var Lb;
        if (!bb) return -1;
        return (null == (Lb = this.getMeta(bb)) ? void 0 : Lb.id) ?? -1
      }
      RSb(bb) {
        return this.idNodeMap.get(bb) || null
      }
      getIds() {
        return Array.from(this.idNodeMap.keys())
      }
      getMeta(bb) {
        return this.nodeMetaMap.get(bb) || null
      }
      removeNodeFromMap(bb) {
        const Lb = this.getId(bb);
        this.idNodeMap.delete(Lb), bb.childNodes && bb.childNodes.forEach((bb => this.removeNodeFromMap(bb)))
      }
      has(bb) {
        return this.idNodeMap.has(bb)
      }
      hasNode(bb) {
        return this.nodeMetaMap.has(bb)
      }
      add(bb, Lb) {
        const Qb = Lb.id;
        this.idNodeMap.set(Qb, bb), this.nodeMetaMap.set(bb, Lb)
      }
      replace(bb, Lb) {
        const Qb = this.RSb(bb);
        if (Qb) {
          const bb = this.nodeMetaMap.get(Qb);
          bb && this.nodeMetaMap.set(Lb, bb)
        }
        this.idNodeMap.set(bb, Lb)
      }
      reset() {
        this.idNodeMap = new Map, this.nodeMetaMap = new WeakMap
      }
    }

    function BH(bb, Lb) {
      switch (bb.RRNodeType) {
        case DV.Document:
          return {
            id: Lb, type: bb.RRNodeType, childNodes: []
          };
        case DV.DocumentType: {
          const Qb = bb;
          return {
            id: Lb,
            type: bb.RRNodeType,
            name: Qb.name,
            publicId: Qb.publicId,
            systemId: Qb.systemId
          }
        }
        case DV.Element:
          return {
            id: Lb, type: bb.RRNodeType, tagName: bb.tagName.toLowerCase(), attributes: {}, childNodes: []
          };
        case DV.Text:
        case DV.Comment:
          return {
            id: Lb, type: bb.RRNodeType, textContent: bb.textContent || ""
          };
        case DV.CDATA:
          return {
            id: Lb, type: bb.RRNodeType, textContent: ""
          }
      }
    }
    const hH = {
        Node: ["childNodes", "parentNode", "parentElement", "textContent", "ownerDocument", "firstChild", "lastChild", "nextSibling", "previousSibling"],
        ShadowRoot: ["host", "styleSheets"],
        Element: ["shadowRoot", "querySelector", "querySelectorAll"],
        MutationObserver: []
      },
      tH = {
        Node: ["contains", "getRootNode"],
        ShadowRoot: ["getSelection"],
        Element: [],
        MutationObserver: ["constructor"]
      },
      CH = {},
      qH = {};

    function uH(bb) {
      if (CH[bb]) return CH[bb];
      const Lb = globalThis[bb],
        Qb = Lb.prototype,
        Yb = bb in hH ? hH[bb] : void 0,
        Vb = Boolean(Yb && Yb.every((bb => {
          var Lb, Yb;
          return Boolean(null == (Yb = null == (Lb = Object.getOwnPropertyDescriptor(Qb, bb)) ? void 0 : Lb.get) ? void 0 : Yb.toString().includes("[native code]"))
        }))),
        Hb = bb in tH ? tH[bb] : void 0,
        Sb = Boolean(Hb && Hb.every((bb => {
          var Lb;
          return "function" === typeof Qb[bb] && (null == (Lb = Qb[bb]) ? void 0 : Lb.toString().includes("[native code]"))
        })));
      if (Vb && Sb && !globalThis.Zone) return CH[bb] = Lb.prototype, Lb.prototype;
      try {
        const Yb = document.createElement("iframe");
        Yb.style.display = "none", document.body.appendChild(Yb);
        const Vb = Yb.contentWindow;
        if (!Vb) return Lb.prototype;
        const Hb = Vb[bb].prototype;
        if (!Hb) return Yb.remove(), Qb;
        const Sb = navigator.userAgent;
        return Sb.includes("Safari") && !Sb.includes("Chrome") ? (Yb.classList.add("rr-block"), Yb.setAttribute("__rrwebUntaintedMutationObserver", ""), qH[bb] = () => Yb.remove()) : Yb.remove(), CH[bb] = Hb
      } catch {
        return Qb
      }
    }
    const cH = {};

    function yH(bb, Lb, Qb) {
      var Yb, Vb;
      const Hb = null == (Yb = cH[bb]) ? void 0 : Yb[Qb];
      if (Hb) return Hb.call(Lb);
      const Sb = uH(bb),
        rb = null == (Vb = Object.getOwnPropertyDescriptor(Sb, Qb)) ? void 0 : Vb.get;
      return rb ? ((cH[bb] || (cH[bb] = {}))[Qb] = rb, rb.call(Lb)) : Lb[Qb]
    }
    const WH = {};

    function DH(bb, Lb, Qb) {
      const Yb = `${bb}.${String(Qb)}`;
      if (WH[Yb]) return WH[Yb].bind(Lb);
      const Vb = uH(bb)[Qb];
      return "function" !== typeof Vb ? Lb[Qb] : (WH[Yb] = Vb, Vb.bind(Lb))
    }

    function UH() {
      return [uH("MutationObserver").constructor, qH.MutationObserver ?? (() => {})]
    }
    let ZH = Date.now;

    function nH(bb, Lb, Qb) {
      try {
        if (!(Lb in bb)) return () => {};
        const Yb = bb[Lb],
          Vb = Qb(Yb);
        return "function" === typeof Vb && (Vb.prototype = Vb.prototype || {}, Object.defineProperties(Vb, {
          __rrweb_original__: {
            enumerable: !1,
            value: Yb
          }
        })), bb[Lb] = Vb, () => {
          bb[Lb] = Yb
        }
      } catch {
        return () => {}
      }
    }
    /[1-9][0-9]{12}/.test(Date.now().toString()) || (ZH = () => (new Date).getTime());
    const vH = {
      ownerDocument: function(bb) {
        return yH("Node", bb, "ownerDocument")
      },
      childNodes: function(bb) {
        return yH("Node", bb, "childNodes")
      },
      parentNode: function(bb) {
        return yH("Node", bb, "parentNode")
      },
      parentElement: function(bb) {
        return yH("Node", bb, "parentElement")
      },
      textContent: function(bb) {
        return yH("Node", bb, "textContent")
      },
      firstChild: function(bb) {
        return yH("Node", bb, "firstChild")
      },
      lastChild: function(bb) {
        return yH("Node", bb, "lastChild")
      },
      nextSibling: function(bb) {
        return yH("Node", bb, "nextSibling")
      },
      previousSibling: function(bb) {
        return yH("Node", bb, "previousSibling")
      },
      contains: function(bb, Lb) {
        return DH("Node", bb, "contains")(Lb)
      },
      getRootNode: function(bb) {
        return DH("Node", bb, "getRootNode")()
      },
      host: function(bb) {
        return bb && "host" in bb ? yH("ShadowRoot", bb, "host") : null
      },
      styleSheets: function(bb) {
        return bb.styleSheets
      },
      shadowRoot: function(bb) {
        return bb && "shadowRoot" in bb ? yH("Element", bb, "shadowRoot") : null
      },
      querySelector: function(bb, Lb) {
        return yH("Element", bb, "querySelector")(Lb)
      },
      querySelectorAll: function(bb, Lb) {
        return yH("Element", bb, "querySelectorAll")(Lb)
      },
      nowTimestamp: ZH,
      mutationObserverCtor: UH,
      patch: nH
    };

    function RH(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : document;
      const Yb = {
        capture: !0,
        passive: !0
      };
      return Qb.addEventListener(bb, Lb, Yb), () => Qb.removeEventListener(bb, Lb, Yb)
    }
    const dH = "Please stop import mirror directly. Instead of that,\r\nnow you can use replayer.getMirror() to access the mirror instance of a replayer,\r\nor you can use record.mirror to access the mirror instance during recording.";
    let bS = {
      map: {},
      getId: () => (console.error(dH), -1),
      RSb: () => (console.error(dH), null),
      removeNodeFromMap() {
        console.error(dH)
      },
      has: () => (console.error(dH), !1),
      reset() {
        console.error(dH)
      }
    };

    function LS(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        Yb = null,
        Vb = 0;
      return function() {
        for (var Hb = arguments.length, Sb = new Array(Hb), rb = 0; rb < Hb; rb++) Sb[rb] = arguments[rb];
        const fb = Date.now();
        Vb || !1 !== Qb.leading || (Vb = fb);
        const mb = Lb - (fb - Vb),
          Ab = this;
        mb <= 0 || mb > Lb ? (Yb && (clearTimeout(Yb), Yb = null), Vb = fb, bb.apply(Ab, Sb)) : Yb || !1 === Qb.trailing || (Yb = setTimeout((() => {
          Vb = !1 === Qb.leading ? 0 : Date.now(), Yb = null, bb.apply(Ab, Sb)
        }), mb))
      }
    }

    function QS(bb, Lb, Qb, Yb) {
      let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : window;
      const Hb = Vb.Object.getOwnPropertyDescriptor(bb, Lb);
      return Vb.Object.defineProperty(bb, Lb, Yb ? Qb : {
        set(bb) {
          setTimeout((() => {
            Qb.set.call(this, bb)
          }), 0), Hb && Hb.set && Hb.set.call(this, bb)
        }
      }), () => QS(bb, Lb, Hb || {}, !0)
    }

    function YS(bb) {
      var Lb, Qb, Yb, Vb;
      const Hb = bb.document;
      return {
        left: Hb.scrollingElement ? Hb.scrollingElement.scrollLeft : void 0 !== bb.pageXOffset ? bb.pageXOffset : Hb.documentElement.scrollLeft || (null == Hb ? void 0 : Hb.body) && (null == (Lb = vH.parentElement(Hb.body)) ? void 0 : Lb.scrollLeft) || (null == (Qb = null == Hb ? void 0 : Hb.body) ? void 0 : Qb.scrollLeft) || 0,
        top: Hb.scrollingElement ? Hb.scrollingElement.scrollTop : void 0 !== bb.pageYOffset ? bb.pageYOffset : (null == Hb ? void 0 : Hb.documentElement.scrollTop) || (null == Hb ? void 0 : Hb.body) && (null == (Yb = vH.parentElement(Hb.body)) ? void 0 : Yb.scrollTop) || (null == (Vb = null == Hb ? void 0 : Hb.body) ? void 0 : Vb.scrollTop) || 0
      }
    }

    function VS() {
      return window.innerHeight || document.documentElement && document.documentElement.clientHeight || document.body && document.body.clientHeight
    }

    function HS() {
      return window.innerWidth || document.documentElement && document.documentElement.clientWidth || document.body && document.body.clientWidth
    }

    function SS(bb) {
      if (!bb) return null;
      return bb.nodeType === bb.ELEMENT_NODE ? bb : vH.parentElement(bb)
    }

    function rS(bb, Lb, Qb, Yb) {
      if (!bb) return !1;
      const Vb = SS(bb);
      if (!Vb) return !1;
      try {
        if ("string" === typeof Lb) {
          if (Vb.classList.contains(Lb)) return !0;
          if (Yb && null !== Vb.closest("." + Lb)) return !0
        } else if (YL(Vb, Lb, Yb)) return !0
      } catch (Hb) {}
      if (Qb) {
        if (Vb.matches(Qb)) return !0;
        if (Yb && null !== Vb.closest(Qb)) return !0
      }
      return !1
    }

    function fS(bb, Lb) {
      return -1 !== Lb.getId(bb)
    }

    function mS(bb, Lb, Qb) {
      return !("TITLE" !== bb.tagName || !Qb.headTitleMutations) || -2 === Lb.getId(bb)
    }

    function AS(bb, Lb) {
      if (sb(bb)) return !1;
      const Qb = Lb.getId(bb);
      if (!Lb.has(Qb)) return !0;
      const Yb = vH.parentNode(bb);
      return (!Yb || Yb.nodeType !== bb.DOCUMENT_NODE) && (!Yb || AS(Yb, Lb))
    }

    function FS(bb) {
      return Boolean(bb.changedTouches)
    }

    function wS() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
      "NodeList" in bb && !bb.NodeList.prototype.forEach && (bb.NodeList.prototype.forEach = Array.prototype.forEach), "DOMTokenList" in bb && !bb.DOMTokenList.prototype.forEach && (bb.DOMTokenList.prototype.forEach = Array.prototype.forEach)
    }

    function XS(bb) {
      const Lb = {},
        Qb = (bb, Qb) => {
          const Yb = {
            value: bb,
            parent: Qb,
            children: []
          };
          return Lb[bb.node.id] = Yb, Yb
        },
        Yb = [];
      for (const Vb of bb) {
        const {
          nextId: bb,
          parentId: Hb
        } = Vb;
        if (bb && bb in Lb) {
          const Hb = Lb[bb];
          if (Hb.parent) {
            const bb = Hb.parent.children.indexOf(Hb);
            Hb.parent.children.splice(bb, 0, Qb(Vb, Hb.parent))
          } else {
            const bb = Yb.indexOf(Hb);
            Yb.splice(bb, 0, Qb(Vb, null))
          }
        } else if (Hb in Lb) {
          const bb = Lb[Hb];
          bb.children.push(Qb(Vb, bb))
        } else Yb.push(Qb(Vb, null))
      }
      return Yb
    }

    function GS(bb, Lb) {
      Lb(bb.value);
      for (let Qb = bb.children.length - 1; Qb >= 0; Qb--) GS(bb.children[Qb], Lb)
    }

    function TS(bb, Lb) {
      return Boolean("IFRAME" === bb.nodeName && Lb.getMeta(bb))
    }

    function kS(bb, Lb) {
      return Boolean("LINK" === bb.nodeName && bb.nodeType === bb.ELEMENT_NODE && bb.getAttribute && "stylesheet" === bb.getAttribute("rel") && Lb.getMeta(bb))
    }

    function iS(bb, Lb) {
      var Qb, Yb;
      const Vb = null == (Yb = null == (Qb = bb.ownerDocument) ? void 0 : Qb.defaultView) ? void 0 : Yb.frameElement;
      if (!Vb || Vb === Lb) return {
        x: 0,
        y: 0,
        relativeScale: 1,
        absoluteScale: 1
      };
      const Hb = Vb.getBoundingClientRect(),
        Sb = iS(Vb, Lb),
        rb = Hb.height / Vb.clientHeight;
      return {
        x: Hb.x * Sb.relativeScale + Sb.x,
        y: Hb.y * Sb.relativeScale + Sb.y,
        relativeScale: rb,
        absoluteScale: Sb.absoluteScale * rb
      }
    }

    function aS(bb) {
      return !!bb && (bb instanceof bH && "shadowRoot" in bb ? Boolean(bb.shadowRoot) : Boolean(vH.shadowRoot(bb)))
    }

    function lS(bb, Lb) {
      const Qb = null == bb ? void 0 : bb[Lb[0]];
      return Qb ? 1 === Lb.length ? Qb : lS(Qb.cssRules, Lb.slice(1)) : null
    }

    function NS(bb) {
      const Lb = [...bb],
        Qb = Lb.pop();
      return {
        positions: Lb,
        index: Qb
      }
    }

    function sS(bb) {
      const Lb = new Set,
        Qb = [];
      for (let Yb = bb.length; Yb--;) {
        const Vb = bb[Yb];
        Lb.has(Vb.id) || (Qb.push(Vb), Lb.add(Vb.id))
      }
      return Qb
    }
    "undefined" !== typeof window && window.Proxy && window.Reflect && (bS = new Proxy(bS, {
      get: (bb, Lb, Qb) => ("map" === Lb && console.error(dH), Reflect.get(bb, Lb, Qb))
    }));
    class xS {
      constructor() {
        Hb(this, "id", 1), Hb(this, "styleIDMap", new WeakMap), Hb(this, "idStyleMap", new Map)
      }
      getId(bb) {
        return this.styleIDMap.get(bb) ?? -1
      }
      has(bb) {
        return this.styleIDMap.has(bb)
      }
      add(bb, Lb) {
        if (this.has(bb)) return this.getId(bb);
        let Qb;
        return Qb = void 0 === Lb ? this.id++ : Lb, this.styleIDMap.set(bb, Qb), this.idStyleMap.set(Qb, bb), Qb
      }
      getStyle(bb) {
        return this.idStyleMap.get(bb) || null
      }
      reset() {
        this.styleIDMap = new WeakMap, this.idStyleMap = new Map, this.id = 1
      }
      generateId() {
        return this.id++
      }
    }

    function zS(bb) {
      var Lb;
      let Qb = null;
      return "getRootNode" in bb && (null == (Lb = vH.getRootNode(bb)) ? void 0 : Lb.nodeType) === Node.DOCUMENT_FRAGMENT_NODE && vH.host(vH.getRootNode(bb)) && (Qb = vH.host(vH.getRootNode(bb))), Qb
    }

    function PS(bb) {
      let Lb, Qb = bb;
      for (; Lb = zS(Qb);) Qb = Lb;
      return Qb
    }

    function gS(bb) {
      const Lb = vH.ownerDocument(bb);
      if (!Lb) return !1;
      const Qb = PS(bb);
      return vH.contains(Lb, Qb)
    }

    function JS(bb) {
      const Lb = vH.ownerDocument(bb);
      return !!Lb && (vH.contains(Lb, bb) || gS(bb))
    }
    Symbol.toStringTag;
    var eS = (bb => (bb[bb.DomContentLoaded = 0] = "DomContentLoaded", bb[bb.Load = 1] = "Load", bb[bb.FullSnapshot = 2] = "FullSnapshot", bb[bb.IncrementalSnapshot = 3] = "IncrementalSnapshot", bb[bb.Meta = 4] = "Meta", bb[bb.Custom = 5] = "Custom", bb[bb.Plugin = 6] = "Plugin", bb[bb.Asset = 7] = "Asset", bb))(eS || {}),
      KS = (bb => (bb[bb.Mutation = 0] = "Mutation", bb[bb.MouseMove = 1] = "MouseMove", bb[bb.MouseInteraction = 2] = "MouseInteraction", bb[bb.Scroll = 3] = "Scroll", bb[bb.ViewportResize = 4] = "ViewportResize", bb[bb.Input = 5] = "Input", bb[bb.TouchMove = 6] = "TouchMove", bb[bb.MediaInteraction = 7] = "MediaInteraction", bb[bb.StyleSheetRule = 8] = "StyleSheetRule", bb[bb.CanvasMutation = 9] = "CanvasMutation", bb[bb.Font = 10] = "Font", bb[bb.Log = 11] = "Log", bb[bb.Drag = 12] = "Drag", bb[bb.StyleDeclaration = 13] = "StyleDeclaration", bb[bb.Selection = 14] = "Selection", bb[bb.AdoptedStyleSheet = 15] = "AdoptedStyleSheet", bb[bb.CustomElement = 16] = "CustomElement", bb))(KS || {}),
      pS = (bb => (bb[bb.MouseUp = 0] = "MouseUp", bb[bb.MouseDown = 1] = "MouseDown", bb[bb.Click = 2] = "Click", bb[bb.ContextMenu = 3] = "ContextMenu", bb[bb.DblClick = 4] = "DblClick", bb[bb.Focus = 5] = "Focus", bb[bb.Blur = 6] = "Blur", bb[bb.TouchStart = 7] = "TouchStart", bb[bb.TouchMove_Departed = 8] = "TouchMove_Departed", bb[bb.TouchEnd = 9] = "TouchEnd", bb[bb.TouchCancel = 10] = "TouchCancel", bb))(pS || {}),
      MS = (bb => (bb[bb.Mouse = 0] = "Mouse", bb[bb.Pen = 1] = "Pen", bb[bb.Touch = 2] = "Touch", bb))(MS || {}),
      oS = (bb => (bb[bb["2D"] = 0] = "2D", bb[bb.WebGL = 1] = "WebGL", bb[bb.WebGL2 = 2] = "WebGL2", bb))(oS || {}),
      jS = (bb => (bb[bb.Play = 0] = "Play", bb[bb.Pause = 1] = "Pause", bb[bb.Seeked = 2] = "Seeked", bb[bb.VolumeChange = 3] = "VolumeChange", bb[bb.RateChange = 4] = "RateChange", bb))(jS || {}),
      IS = (bb => (bb.Start = "start", bb.Pause = "pause", bb.Resume = "resume", bb.Resize = "resize", bb.Finish = "finish", bb.FullsnapshotRebuilded = "fullsnapshot-rebuilded", bb.LoadStylesheetStart = "load-stylesheet-start", bb.LoadStylesheetEnd = "load-stylesheet-end", bb.SkipStart = "skip-start", bb.SkipEnd = "skip-end", bb.MouseInteraction = "mouse-interaction", bb.EventCast = "event-cast", bb.CustomEvent = "custom-event", bb.Flush = "flush", bb.StateChange = "state-change", bb.PlayBack = "play-back", bb.Destroy = "destroy", bb))(IS || {}),
      ES = (bb => (bb[bb.Document = 0] = "Document", bb[bb.DocumentType = 1] = "DocumentType", bb[bb.Element = 2] = "Element", bb[bb.Text = 3] = "Text", bb[bb.CDATA = 4] = "CDATA", bb[bb.Comment = 5] = "Comment", bb))(ES || {});
    const OS = (bb, Lb) => `${bb}@${Lb}`;
    class BS {
      constructor() {
        Hb(this, "frozen", !1), Hb(this, "locked", !1), Hb(this, "texts", []), Hb(this, "attributes", []), Hb(this, "attributeMap", new WeakMap), Hb(this, "removes", []), Hb(this, "mapRemoves", []), Hb(this, "movedMap", {}), Hb(this, "addedSet", new Set), Hb(this, "movedSet", new Set), Hb(this, "droppedSet", new Set), Hb(this, "removesSubTreeCache", new Set), Hb(this, "mutationCb"), Hb(this, "blockClass"), Hb(this, "blockSelector"), Hb(this, "maskTextClass"), Hb(this, "maskTextSelector"), Hb(this, "inlineStylesheet"), Hb(this, "maskInputOptions"), Hb(this, "maskTextFn"), Hb(this, "maskInputFn"), Hb(this, "keepIframeSrcFn"), Hb(this, "recordCanvas"), Hb(this, "inlineImages"), Hb(this, "slimDOMOptions"), Hb(this, "dataURLOptions"), Hb(this, "doc"), Hb(this, "mirror"), Hb(this, "iframeManager"), Hb(this, "stylesheetManager"), Hb(this, "shadowDomManager"), Hb(this, "canvasManager"), Hb(this, "processedNodeManager"), Hb(this, "unattachedDoc"), Hb(this, "processMutations", (bb => {
          bb.forEach(this.processMutation), this.emit()
        })), Hb(this, "emit", (() => {
          if (this.frozen || this.locked) return;
          const bb = [],
            Lb = new Set;
          for (; this.mapRemoves.length;) this.mirror.removeNodeFromMap(this.mapRemoves.shift());
          for (const Fb of this.movedSet) {
            const bb = vH.parentNode(Fb);
            this.removesSubTreeCache.has(bb) && !this.movedSet.has(bb) || this.addedSet.add(Fb)
          }
          let Qb = null,
            Yb = null,
            Vb = -1,
            Hb = null,
            Sb = !1;
          const rb = new Set,
            fb = this.addedSet.values();
          let mb = fb.next();
          for (; this.addedSet.size;) {
            if (null !== Qb && this.addedSet.has(vH.previousSibling(Qb))) Hb = Qb, Qb = vH.previousSibling(Qb);
            else {
              for (this.addedSet.has(mb.value) || (mb = fb.next()), Qb = mb.value; Yb = vH.parentNode(Qb), this.addedSet.has(Yb);) Qb = Yb;
              if (rb.has(Yb)) Yb = null;
              else if (Yb) {
                if (JS(Yb) ? (Sb = tS(this.droppedSet, Yb) || this.removesSubTreeCache.has(Yb), Sb && tS(this.movedSet, Qb) && (Sb = !1)) : Sb = !0, this.addedSet.has(vH.lastChild(Yb))) Qb = vH.lastChild(Yb), Hb = null;
                else
                  for (; Hb = vH.nextSibling(Qb), this.addedSet.has(Hb);) Qb = Hb;
                if (Vb = sb(Yb) ? this.mirror.getId(zS(Qb)) : this.mirror.getId(Yb), -1 === Vb && Yb.nodeType === Node.DOCUMENT_FRAGMENT_NODE) {
                  const bb = vH.host(Yb);
                  Vb = this.mirror.getId(bb)
                }
              }
            }
            if (this.addedSet.delete(Qb), !Yb || -1 === Vb) {
              rb.add(Qb);
              continue
            }
            if (Sb) {
              this.droppedSet.add(Qb);
              continue
            }
            let Ab = !1;
            if (Qb.nodeType === Node.TEXT_NODE) {
              const bb = Yb.tagName;
              if ("TEXTAREA" === bb) continue;
              "STYLE" === bb && Lb.has(Vb) && (Ab = !0)
            }
            let Fb = Hb ? this.mirror.getId(Hb) : null;
            for (; - 2 === Fb;) Hb = Hb && vH.nextSibling(Hb), Fb = Hb && this.mirror.getId(Hb);
            if (-1 === Fb) {
              console.warn("Couldn't record new node. Couldn't find mirror id for nextSibling:", Hb), Qb = null;
              continue
            }
            const wb = fL(Qb, {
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
              onSerialize: bb => {
                TS(bb, this.mirror) && this.iframeManager.addIframe(bb), kS(bb, this.mirror) && this.stylesheetManager.trackLinkElement(bb), aS(Qb) && this.shadowDomManager.addShadowRoot(vH.shadowRoot(Qb), this.doc)
              },
              onIframeLoad: (bb, Lb) => {
                this.iframeManager.attachIframe(bb, Lb), this.shadowDomManager.observeAttachShadow(bb)
              },
              onStylesheetLoad: (bb, Lb) => {
                this.stylesheetManager.attachLinkElement(bb, Lb)
              },
              cssCaptured: Ab
            });
            wb && (bb.push({
              parentId: Vb,
              nextId: Fb,
              node: wb
            }), Lb.add(wb.id))
          }
          const Ab = {
            texts: this.texts.map((bb => {
              const Lb = bb.node,
                Qb = vH.parentNode(Lb);
              return Qb && "TEXTAREA" === Qb.tagName && this.genTextAreaValueMutation(Qb), {
                id: this.mirror.getId(Lb),
                value: bb.value
              }
            })).filter((bb => !Lb.has(bb.id))).filter((bb => this.mirror.has(bb.id))),
            attributes: this.attributes.map((bb => {
              const {
                attributes: Lb
              } = bb;
              if ("string" === typeof Lb.style) {
                const Qb = JSON.stringify(bb.styleDiff),
                  Yb = JSON.stringify(bb._unchangedStyles);
                Qb.length < Lb.style.length && (Qb + Yb).split("var(").length === Lb.style.split("var(").length && (Lb.style = bb.styleDiff)
              }
              return {
                id: this.mirror.getId(bb.node),
                attributes: Lb
              }
            })).filter((bb => !Lb.has(bb.id))).filter((bb => this.mirror.has(bb.id))),
            removes: this.removes,
            adds: bb
          };
          (Ab.texts.length || Ab.attributes.length || Ab.removes.length || Ab.adds.length) && (this.texts = [], this.attributes = [], this.attributeMap = new WeakMap, this.removes = [], this.addedSet = new Set, this.movedSet = new Set, this.droppedSet = new Set, this.removesSubTreeCache = new Set, this.movedMap = {}, this.mutationCb(Ab))
        })), Hb(this, "genTextAreaValueMutation", (bb => {
          let Lb = this.attributeMap.get(bb);
          Lb || (Lb = {
            node: bb,
            attributes: {},
            styleDiff: {},
            _unchangedStyles: {}
          }, this.attributes.push(Lb), this.attributeMap.set(bb, Lb));
          const Qb = Array.from(vH.childNodes(bb), (bb => vH.textContent(bb) || "")).join("");
          Lb.attributes.value = eb({
            element: bb,
            maskInputOptions: this.maskInputOptions,
            tagName: bb.tagName,
            type: Mb(bb),
            value: Qb,
            maskInputFn: this.maskInputFn
          })
        })), Hb(this, "processMutation", (bb => {
          if (!mS(bb.target, this.mirror, this.slimDOMOptions)) switch (bb.type) {
            case "characterData": {
              const Lb = vH.textContent(bb.target);
              rS(bb.target, this.blockClass, this.blockSelector, !1) || Lb === bb.oldValue || this.texts.push({
                value: VL(bb.target, this.maskTextClass, this.maskTextSelector, !0) && Lb ? this.maskTextFn ? this.maskTextFn(Lb, SS(bb.target)) : Lb.replace(/[\S]/g, "*") : Lb,
                node: bb.target
              });
              break
            }
            case "attributes": {
              const Qb = bb.target,
                Yb = Kb(Qb.tagName);
              let Vb = bb.attributeName,
                Hb = bb.target.getAttribute(Vb);
              if ("value" === Vb) {
                const bb = Mb(Qb);
                Hb = eb({
                  element: Qb,
                  maskInputOptions: this.maskInputOptions,
                  tagName: Qb.tagName,
                  type: bb,
                  value: Hb,
                  maskInputFn: this.maskInputFn
                })
              }
              if (rS(bb.target, this.blockClass, this.blockSelector, !1) || Hb === bb.oldValue) return;
              let Sb = this.attributeMap.get(bb.target);
              if ("iframe" === Yb && "src" === Vb && !this.keepIframeSrcFn(Hb)) {
                if (Qb.contentDocument) return;
                Vb = "rr_src"
              }
              if (Sb || (Sb = {
                  node: bb.target,
                  attributes: {},
                  styleDiff: {},
                  _unchangedStyles: {}
                }, this.attributes.push(Sb), this.attributeMap.set(bb.target, Sb)), "type" === Vb && "input" === Yb && "password" === (bb.oldValue || "").toLowerCase() && Qb.setAttribute("data-rr-is-password", "true"), !QL(Yb, Vb))
                if (Sb.attributes[Vb] = LL(this.doc, Yb, Kb(Vb), Hb), "style" === Vb) {
                  if (!this.unattachedDoc) try {
                    this.unattachedDoc = document.implementation.createHTMLDocument()
                  } catch (Lb) {
                    this.unattachedDoc = this.doc
                  }
                  const Yb = this.unattachedDoc.createElement("span");
                  bb.oldValue && Yb.setAttribute("style", bb.oldValue);
                  for (const bb of Array.from(Qb.style)) {
                    const Lb = Qb.style.getPropertyValue(bb),
                      Vb = Qb.style.getPropertyPriority(bb);
                    Lb !== Yb.style.getPropertyValue(bb) || Vb !== Yb.style.getPropertyPriority(bb) ? Sb.styleDiff[bb] = "" === Vb ? Lb : [Lb, Vb] : Sb._unchangedStyles[bb] = [Lb, Vb]
                  }
                  for (const bb of Array.from(Yb.style)) "" === Qb.style.getPropertyValue(bb) && (Sb.styleDiff[bb] = !1)
                } else "open" === Vb && "DIALOG" === Qb.tagName && (Qb.matches("dialog:modal") ? Sb.attributes.rr_open_mode = "modal" : Sb.attributes.rr_open_mode = "non-modal");
              break
            }
            case "childList":
              if (rS(bb.target, this.blockClass, this.blockSelector, !0)) return;
              if ("TEXTAREA" === bb.target.tagName) return void this.genTextAreaValueMutation(bb.target);
              bb.addedNodes.forEach((Lb => this.genAdds(Lb, bb.target))), bb.removedNodes.forEach((Lb => {
                const Qb = this.mirror.getId(Lb),
                  Yb = sb(bb.target) ? this.mirror.getId(vH.host(bb.target)) : this.mirror.getId(bb.target);
                rS(bb.target, this.blockClass, this.blockSelector, !1) || mS(Lb, this.mirror, this.slimDOMOptions) || !fS(Lb, this.mirror) || (this.addedSet.has(Lb) ? (hS(this.addedSet, Lb), this.droppedSet.add(Lb)) : this.addedSet.has(bb.target) && -1 === Qb || AS(bb.target, this.mirror) || (this.movedSet.has(Lb) && this.movedMap[OS(Qb, Yb)] ? hS(this.movedSet, Lb) : (this.removes.push({
                  parentId: Yb,
                  id: Qb,
                  isShadow: !(!sb(bb.target) || !xb(bb.target)) || void 0
                }), function(bb, Lb) {
                  const Qb = [bb];
                  for (; Qb.length;) {
                    const bb = Qb.pop();
                    Lb.has(bb) || (Lb.add(bb), vH.childNodes(bb).forEach((bb => Qb.push(bb))))
                  }
                }(Lb, this.removesSubTreeCache))), this.mapRemoves.push(Lb))
              }))
          }
        })), Hb(this, "genAdds", ((bb, Lb) => {
          if (!this.processedNodeManager.inOtherBuffer(bb, this) && !this.addedSet.has(bb) && !this.movedSet.has(bb)) {
            if (this.mirror.hasNode(bb)) {
              if (mS(bb, this.mirror, this.slimDOMOptions)) return;
              this.movedSet.add(bb);
              let Qb = null;
              Lb && this.mirror.hasNode(Lb) && (Qb = this.mirror.getId(Lb)), Qb && -1 !== Qb && (this.movedMap[OS(this.mirror.getId(bb), Qb)] = !0)
            } else this.addedSet.add(bb), this.droppedSet.delete(bb);
            rS(bb, this.blockClass, this.blockSelector, !1) || (vH.childNodes(bb).forEach((bb => this.genAdds(bb))), aS(bb) && vH.childNodes(vH.shadowRoot(bb)).forEach((Lb => {
              this.processedNodeManager.add(Lb, this), this.genAdds(Lb, bb)
            })))
          }
        }))
      }
      init(bb) {
        ["mutationCb", "blockClass", "blockSelector", "maskTextClass", "maskTextSelector", "inlineStylesheet", "maskInputOptions", "maskTextFn", "maskInputFn", "keepIframeSrcFn", "recordCanvas", "inlineImages", "slimDOMOptions", "dataURLOptions", "doc", "mirror", "iframeManager", "stylesheetManager", "shadowDomManager", "canvasManager", "processedNodeManager"].forEach((Lb => {
          this[Lb] = bb[Lb]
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

    function hS(bb, Lb) {
      bb.delete(Lb), vH.childNodes(Lb).forEach((Lb => hS(bb, Lb)))
    }

    function tS(bb, Lb) {
      return 0 !== bb.size && CS(bb, Lb)
    }

    function CS(bb, Lb) {
      if (bb.has(Lb)) return !0;
      const Qb = vH.parentNode(Lb);
      return !!Qb && CS(bb, Qb)
    }
    let qS;
    const uS = bb => {
        if (!qS) return bb;
        return function() {
          try {
            return bb(...arguments)
          } catch (Lb) {
            if (qS && !0 === qS(Lb)) return;
            throw Lb
          }
        }
      },
      cS = [];

    function yS(bb) {
      try {
        if ("composedPath" in bb) {
          const Lb = bb.composedPath();
          if (Lb.length) return Lb[0]
        } else if ("path" in bb && bb.path.length) return bb.path[0]
      } catch {}
      return bb && bb.target
    }

    function WS(bb, Lb) {
      const Qb = new BS;
      cS.push(Qb), Qb.init(bb);
      const [Yb, Vb] = UH(), Hb = new Yb(uS(Qb.processMutations.bind(Qb)));
      return Hb.observe(Lb, {
        attributes: !0,
        attributeOldValue: !0,
        characterData: !0,
        characterDataOldValue: !0,
        childList: !0,
        subtree: !0
      }), [Hb, Vb]
    }

    function DS(bb) {
      let {
        mouseInteractionCb: Lb,
        doc: Qb,
        mirror: Yb,
        blockClass: Vb,
        blockSelector: Hb,
        sampling: Sb
      } = bb;
      if (!1 === Sb.mouseInteraction) return () => {};
      const rb = !0 === Sb.mouseInteraction || void 0 === Sb.mouseInteraction ? {} : Sb.mouseInteraction,
        fb = [];
      let mb = null;
      return Object.keys(pS).filter((bb => Number.isNaN(Number(bb)) && !bb.endsWith("_Departed") && !1 !== rb[bb])).forEach((bb => {
        let Sb = Kb(bb);
        const rb = (bb => Qb => {
          const Sb = yS(Qb);
          if (rS(Sb, Vb, Hb, !0)) return;
          let rb = null,
            fb = bb;
          if ("pointerType" in Qb) {
            switch (Qb.pointerType) {
              case "mouse":
                rb = MS.Mouse;
                break;
              case "touch":
                rb = MS.Touch;
                break;
              case "pen":
                rb = MS.Pen
            }
            rb === MS.Touch ? pS[bb] === pS.MouseDown ? fb = "TouchStart" : pS[bb] === pS.MouseUp && (fb = "TouchEnd") : MS.Pen
          } else FS(Qb) && (rb = MS.Touch);
          null !== rb ? (mb = rb, (fb.startsWith("Touch") && rb === MS.Touch || fb.startsWith("Mouse") && rb === MS.Mouse) && (rb = null)) : pS[bb] === pS.Click && (rb = mb, mb = null);
          const Ab = FS(Qb) ? Qb.changedTouches[0] : Qb;
          if (!Ab) return;
          const Fb = Yb.getId(Sb),
            {
              clientX: wb,
              clientY: Xb
            } = Ab;
          uS(Lb)({
            type: pS[fb],
            id: Fb,
            x: wb,
            y: Xb,
            ...null !== rb && {
              pointerType: rb
            }
          })
        })(bb);
        if (window.PointerEvent) switch (pS[bb]) {
          case pS.MouseDown:
          case pS.MouseUp:
            Sb = Sb.replace("mouse", "pointer");
            break;
          case pS.TouchStart:
          case pS.TouchEnd:
            return
        }
        fb.push(RH(Sb, rb, Qb))
      })), uS((() => {
        fb.forEach((bb => bb()))
      }))
    }

    function US(bb) {
      let {
        scrollCb: Lb,
        doc: Qb,
        mirror: Yb,
        blockClass: Vb,
        blockSelector: Hb,
        sampling: Sb
      } = bb;
      const rb = uS(LS(uS((bb => {
        const Sb = yS(bb);
        if (!Sb || rS(Sb, Vb, Hb, !0)) return;
        const rb = Yb.getId(Sb);
        if (Sb === Qb && Qb.defaultView) {
          const bb = YS(Qb.defaultView);
          Lb({
            id: rb,
            x: bb.left,
            y: bb.top
          })
        } else Lb({
          id: rb,
          x: Sb.scrollLeft,
          y: Sb.scrollTop
        })
      })), Sb.scroll || 100));
      return RH("scroll", rb, Qb)
    }
    const ZS = ["INPUT", "TEXTAREA", "SELECT"],
      nS = new WeakMap;

    function vS(bb) {
      return function bb(Lb, Qb) {
        if (Lr("CSSGroupingRule") && Lb.parentRule instanceof CSSGroupingRule || Lr("CSSMediaRule") && Lb.parentRule instanceof CSSMediaRule || Lr("CSSSupportsRule") && Lb.parentRule instanceof CSSSupportsRule || Lr("CSSConditionRule") && Lb.parentRule instanceof CSSConditionRule) {
          const Yb = Array.from(Lb.parentRule.cssRules).indexOf(Lb);
          return Qb.unshift(Yb), bb(Lb.parentRule, Qb)
        }
        if (Lb.parentStyleSheet) {
          const bb = Array.from(Lb.parentStyleSheet.cssRules).indexOf(Lb);
          Qb.unshift(bb)
        }
        return Qb
      }(bb, [])
    }

    function RS(bb, Lb, Qb) {
      let Yb, Vb;
      return bb ? (bb.ownerNode ? Yb = Lb.getId(bb.ownerNode) : Vb = Qb.getId(bb), {
        styleId: Vb,
        id: Yb
      }) : {}
    }

    function dS(bb, Lb) {
      let {
        mirror: Qb,
        stylesheetManager: Yb
      } = bb;
      var Vb, Hb, Sb;
      let rb = null;
      rb = "#document" === Lb.nodeName ? Qb.getId(Lb) : Qb.getId(vH.host(Lb));
      const fb = "#document" === Lb.nodeName ? null == (Vb = Lb.defaultView) ? void 0 : Vb.Document : null == (Sb = null == (Hb = Lb.ownerDocument) ? void 0 : Hb.defaultView) ? void 0 : Sb.ShadowRoot,
        mb = (null == fb ? void 0 : fb.prototype) ? Object.getOwnPropertyDescriptor(null == fb ? void 0 : fb.prototype, "adoptedStyleSheets") : void 0;
      return null !== rb && -1 !== rb && fb && mb ? (Object.defineProperty(Lb, "adoptedStyleSheets", {
        configurable: mb.configurable,
        enumerable: mb.enumerable,
        get() {
          var bb;
          return null == (bb = mb.get) ? void 0 : bb.call(this)
        },
        set(bb) {
          var Lb;
          const Qb = null == (Lb = mb.set) ? void 0 : Lb.call(this, bb);
          if (null !== rb && -1 !== rb) try {
            Yb.adoptStyleSheets(bb, rb)
          } catch (Vb) {}
          return Qb
        }
      }), uS((() => {
        Object.defineProperty(Lb, "adoptedStyleSheets", {
          configurable: mb.configurable,
          enumerable: mb.enumerable,
          get: mb.get,
          set: mb.set
        })
      }))) : () => {}
    }

    function br(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Qb = bb.doc.defaultView;
      if (!Qb) return () => {};
      let Yb;
      ! function(bb, Lb) {
        const {
          mutationCb: Qb,
          mousemoveCb: Yb,
          mouseInteractionCb: Vb,
          scrollCb: Hb,
          viewportResizeCb: Sb,
          inputCb: rb,
          mediaInteractionCb: fb,
          styleSheetRuleCb: mb,
          styleDeclarationCb: Ab,
          canvasMutationCb: Fb,
          fontCb: wb,
          selectionCb: Xb,
          customElementCb: Gb
        } = bb;
        bb.mutationCb = function() {
          Lb.mutation && Lb.mutation(...arguments), Qb(...arguments)
        }, bb.mousemoveCb = function() {
          Lb.mousemove && Lb.mousemove(...arguments), Yb(...arguments)
        }, bb.mouseInteractionCb = function() {
          Lb.mouseInteraction && Lb.mouseInteraction(...arguments), Vb(...arguments)
        }, bb.scrollCb = function() {
          Lb.scroll && Lb.scroll(...arguments), Hb(...arguments)
        }, bb.viewportResizeCb = function() {
          Lb.viewportResize && Lb.viewportResize(...arguments), Sb(...arguments)
        }, bb.inputCb = function() {
          Lb.input && Lb.input(...arguments), rb(...arguments)
        }, bb.mediaInteractionCb = function() {
          Lb.mediaInteaction && Lb.mediaInteaction(...arguments), fb(...arguments)
        }, bb.styleSheetRuleCb = function() {
          Lb.styleSheetRule && Lb.styleSheetRule(...arguments), mb(...arguments)
        }, bb.styleDeclarationCb = function() {
          Lb.styleDeclaration && Lb.styleDeclaration(...arguments), Ab(...arguments)
        }, bb.canvasMutationCb = function() {
          Lb.canvasMutation && Lb.canvasMutation(...arguments), Fb(...arguments)
        }, bb.fontCb = function() {
          Lb.font && Lb.font(...arguments), wb(...arguments)
        }, bb.selectionCb = function() {
          Lb.selection && Lb.selection(...arguments), Xb(...arguments)
        }, bb.customElementCb = function() {
          Lb.customElement && Lb.customElement(...arguments), Gb(...arguments)
        }
      }(bb, Lb);
      let Vb = () => {};
      bb.recordDOM && ([Yb, Vb] = WS(bb, bb.doc));
      const Hb = function(bb) {
          let {
            mousemoveCb: Lb,
            sampling: Qb,
            doc: Yb,
            mirror: Vb
          } = bb;
          if (!1 === Qb.mousemove) return () => {};
          const Hb = "number" === typeof Qb.mousemove ? Qb.mousemove : 50,
            Sb = "number" === typeof Qb.mousemoveCallback ? Qb.mousemoveCallback : 500;
          let rb, fb = [];
          const mb = LS(uS((bb => {
              const Qb = Date.now() - rb;
              Lb(fb.map((bb => (bb.timeOffset -= Qb, bb))), bb), fb = [], rb = null
            })), Sb),
            Ab = uS(LS(uS((bb => {
              const Lb = yS(bb),
                {
                  clientX: Qb,
                  clientY: Yb
                } = FS(bb) ? bb.changedTouches[0] : bb;
              rb || (rb = ZH()), fb.push({
                x: Qb,
                y: Yb,
                id: Vb.getId(Lb),
                timeOffset: ZH() - rb
              }), mb("undefined" !== typeof DragEvent && bb instanceof DragEvent ? KS.Drag : bb instanceof MouseEvent ? KS.MouseMove : KS.TouchMove)
            })), Hb, {
              trailing: !1
            })),
            Fb = [RH("mousemove", Ab, Yb), RH("touchmove", Ab, Yb), RH("drag", Ab, Yb)];
          return uS((() => {
            Fb.forEach((bb => bb()))
          }))
        }(bb),
        Sb = DS(bb),
        rb = US(bb),
        fb = function(bb, Lb) {
          let {
            viewportResizeCb: Qb
          } = bb, {
            win: Yb
          } = Lb, Vb = -1, Hb = -1;
          return RH("resize", uS(LS(uS((() => {
            const bb = VS(),
              Lb = HS();
            Vb === bb && Hb === Lb || (Qb({
              width: Number(Lb),
              height: Number(bb)
            }), Vb = bb, Hb = Lb)
          })), 200)), Yb)
        }(bb, {
          win: Qb
        }),
        mb = function(bb) {
          let {
            inputCb: Lb,
            doc: Qb,
            mirror: Yb,
            blockClass: Vb,
            blockSelector: Hb,
            ignoreClass: Sb,
            ignoreSelector: rb,
            maskInputOptions: fb,
            maskInputFn: mb,
            sampling: Ab,
            userTriggeredOnInput: Fb
          } = bb;

          function wb(bb) {
            let Lb = yS(bb);
            const Yb = bb.isTrusted,
              Ab = Lb && Lb.tagName;
            if (Lb && "OPTION" === Ab && (Lb = vH.parentElement(Lb)), !Lb || !Ab || ZS.indexOf(Ab) < 0 || rS(Lb, Vb, Hb, !0)) return;
            if (Lb.classList.contains(Sb) || rb && Lb.matches(rb)) return;
            let wb = Lb.value,
              Gb = !1;
            const Tb = Mb(Lb) || "";
            "radio" === Tb || "checkbox" === Tb ? Gb = Lb.checked : (fb[Ab.toLowerCase()] || fb[Tb]) && (wb = eb({
              element: Lb,
              maskInputOptions: fb,
              tagName: Ab,
              type: Tb,
              value: wb,
              maskInputFn: mb
            })), Xb(Lb, Fb ? {
              text: wb,
              isChecked: Gb,
              userTriggered: Yb
            } : {
              text: wb,
              isChecked: Gb
            });
            const kb = Lb.name;
            "radio" === Tb && kb && Gb && Qb.querySelectorAll(`input[type="radio"][name="${kb}"]`).forEach((bb => {
              if (bb !== Lb) {
                const Lb = bb.value;
                Xb(bb, Fb ? {
                  text: Lb,
                  isChecked: !Gb,
                  userTriggered: !1
                } : {
                  text: Lb,
                  isChecked: !Gb
                })
              }
            }))
          }

          function Xb(bb, Qb) {
            const Vb = nS.get(bb);
            if (!Vb || Vb.text !== Qb.text || Vb.isChecked !== Qb.isChecked) {
              nS.set(bb, Qb);
              const Vb = Yb.getId(bb);
              uS(Lb)({
                ...Qb,
                id: Vb
              })
            }
          }
          const Gb = ("last" === Ab.input ? ["change"] : ["input", "change"]).map((bb => RH(bb, uS(wb), Qb))),
            Tb = Qb.defaultView;
          if (!Tb) return () => {
            Gb.forEach((bb => bb()))
          };
          const kb = Tb.Object.getOwnPropertyDescriptor(Tb.HTMLInputElement.prototype, "value"),
            ib = [
              [Tb.HTMLInputElement.prototype, "value"],
              [Tb.HTMLInputElement.prototype, "checked"],
              [Tb.HTMLSelectElement.prototype, "value"],
              [Tb.HTMLTextAreaElement.prototype, "value"],
              [Tb.HTMLSelectElement.prototype, "selectedIndex"],
              [Tb.HTMLOptionElement.prototype, "selected"]
            ];
          return kb && kb.set && Gb.push(...ib.map((bb => QS(bb[0], bb[1], {
            set() {
              uS(wb)({
                target: this,
                isTrusted: !1
              })
            }
          }, !1, Tb)))), uS((() => {
            Gb.forEach((bb => bb()))
          }))
        }(bb),
        Ab = function(bb) {
          let {
            mediaInteractionCb: Lb,
            blockClass: Qb,
            blockSelector: Yb,
            mirror: Vb,
            sampling: Hb,
            doc: Sb
          } = bb;
          const rb = uS((bb => LS(uS((Hb => {
              const Sb = yS(Hb);
              if (!Sb || rS(Sb, Qb, Yb, !0)) return;
              const {
                currentTime: rb,
                volume: fb,
                muted: mb,
                playbackRate: Ab,
                loop: Fb
              } = Sb;
              Lb({
                type: bb,
                id: Vb.getId(Sb),
                currentTime: rb,
                volume: fb,
                muted: mb,
                playbackRate: Ab,
                loop: Fb
              })
            })), Hb.media || 500))),
            fb = [RH("play", rb(jS.Play), Sb), RH("pause", rb(jS.Pause), Sb), RH("seeked", rb(jS.Seeked), Sb), RH("volumechange", rb(jS.VolumeChange), Sb), RH("ratechange", rb(jS.RateChange), Sb)];
          return uS((() => {
            fb.forEach((bb => bb()))
          }))
        }(bb);
      let Fb = () => {},
        wb = () => {},
        Xb = () => {},
        Gb = () => {};
      bb.recordDOM && (Fb = function(bb, Lb) {
        let {
          styleSheetRuleCb: Qb,
          mirror: Yb,
          stylesheetManager: Vb
        } = bb, {
          win: Hb
        } = Lb;
        if (!Hb.CSSStyleSheet || !Hb.CSSStyleSheet.prototype) return () => {};
        const Sb = Hb.CSSStyleSheet.prototype.insertRule;
        Hb.CSSStyleSheet.prototype.insertRule = new Proxy(Sb, {
          apply: uS(((bb, Lb, Hb) => {
            const [Sb, rb] = Hb, {
              id: fb,
              styleId: mb
            } = RS(Lb, Yb, Vb.styleMirror);
            return (fb && -1 !== fb || mb && -1 !== mb) && Qb({
              id: fb,
              styleId: mb,
              adds: [{
                rule: Sb,
                index: rb
              }]
            }), bb.apply(Lb, Hb)
          }))
        }), Hb.CSSStyleSheet.prototype.addRule = function(bb, Lb) {
          let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.cssRules.length;
          const Yb = `${bb} { ${Lb} }`;
          return Hb.CSSStyleSheet.prototype.insertRule.apply(this, [Yb, Qb])
        };
        const rb = Hb.CSSStyleSheet.prototype.deleteRule;
        let fb, mb;
        Hb.CSSStyleSheet.prototype.deleteRule = new Proxy(rb, {
          apply: uS(((bb, Lb, Hb) => {
            const [Sb] = Hb, {
              id: rb,
              styleId: fb
            } = RS(Lb, Yb, Vb.styleMirror);
            return (rb && -1 !== rb || fb && -1 !== fb) && Qb({
              id: rb,
              styleId: fb,
              removes: [{
                index: Sb
              }]
            }), bb.apply(Lb, Hb)
          }))
        }), Hb.CSSStyleSheet.prototype.removeRule = function(bb) {
          return Hb.CSSStyleSheet.prototype.deleteRule.apply(this, [bb])
        }, Hb.CSSStyleSheet.prototype.replace && (fb = Hb.CSSStyleSheet.prototype.replace, Hb.CSSStyleSheet.prototype.replace = new Proxy(fb, {
          apply: uS(((bb, Lb, Hb) => {
            const [Sb] = Hb, {
              id: rb,
              styleId: fb
            } = RS(Lb, Yb, Vb.styleMirror);
            return (rb && -1 !== rb || fb && -1 !== fb) && Qb({
              id: rb,
              styleId: fb,
              replace: Sb
            }), bb.apply(Lb, Hb)
          }))
        })), Hb.CSSStyleSheet.prototype.replaceSync && (mb = Hb.CSSStyleSheet.prototype.replaceSync, Hb.CSSStyleSheet.prototype.replaceSync = new Proxy(mb, {
          apply: uS(((bb, Lb, Hb) => {
            const [Sb] = Hb, {
              id: rb,
              styleId: fb
            } = RS(Lb, Yb, Vb.styleMirror);
            return (rb && -1 !== rb || fb && -1 !== fb) && Qb({
              id: rb,
              styleId: fb,
              replaceSync: Sb
            }), bb.apply(Lb, Hb)
          }))
        }));
        const Ab = {};
        Qr("CSSGroupingRule") ? Ab.CSSGroupingRule = Hb.CSSGroupingRule : (Qr("CSSMediaRule") && (Ab.CSSMediaRule = Hb.CSSMediaRule), Qr("CSSConditionRule") && (Ab.CSSConditionRule = Hb.CSSConditionRule), Qr("CSSSupportsRule") && (Ab.CSSSupportsRule = Hb.CSSSupportsRule));
        const Fb = {};
        return Object.entries(Ab).forEach((bb => {
          let [Lb, Hb] = bb;
          Fb[Lb] = {
            insertRule: Hb.prototype.insertRule,
            deleteRule: Hb.prototype.deleteRule
          }, Hb.prototype.insertRule = new Proxy(Fb[Lb].insertRule, {
            apply: uS(((bb, Lb, Hb) => {
              const [Sb, rb] = Hb, {
                id: fb,
                styleId: mb
              } = RS(Lb.parentStyleSheet, Yb, Vb.styleMirror);
              return (fb && -1 !== fb || mb && -1 !== mb) && Qb({
                id: fb,
                styleId: mb,
                adds: [{
                  rule: Sb,
                  index: [...vS(Lb), rb || 0]
                }]
              }), bb.apply(Lb, Hb)
            }))
          }), Hb.prototype.deleteRule = new Proxy(Fb[Lb].deleteRule, {
            apply: uS(((bb, Lb, Hb) => {
              const [Sb] = Hb, {
                id: rb,
                styleId: fb
              } = RS(Lb.parentStyleSheet, Yb, Vb.styleMirror);
              return (rb && -1 !== rb || fb && -1 !== fb) && Qb({
                id: rb,
                styleId: fb,
                removes: [{
                  index: [...vS(Lb), Sb]
                }]
              }), bb.apply(Lb, Hb)
            }))
          })
        })), uS((() => {
          Hb.CSSStyleSheet.prototype.insertRule = Sb, Hb.CSSStyleSheet.prototype.deleteRule = rb, fb && (Hb.CSSStyleSheet.prototype.replace = fb), mb && (Hb.CSSStyleSheet.prototype.replaceSync = mb), Object.entries(Ab).forEach((bb => {
            let [Lb, Qb] = bb;
            Qb.prototype.insertRule = Fb[Lb].insertRule, Qb.prototype.deleteRule = Fb[Lb].deleteRule
          }))
        }))
      }(bb, {
        win: Qb
      }), wb = dS(bb, bb.doc), Xb = function(bb, Lb) {
        let {
          styleDeclarationCb: Qb,
          mirror: Yb,
          ignoreCSSAttributes: Vb,
          stylesheetManager: Hb
        } = bb, {
          win: Sb
        } = Lb;
        const rb = Sb.CSSStyleDeclaration.prototype.setProperty;
        Sb.CSSStyleDeclaration.prototype.setProperty = new Proxy(rb, {
          apply: uS(((bb, Lb, Sb) => {
            var fb;
            const [mb, Ab, Fb] = Sb;
            if (Vb.has(mb)) return rb.apply(Lb, [mb, Ab, Fb]);
            const {
              id: wb,
              styleId: Xb
            } = RS(null == (fb = Lb.parentRule) ? void 0 : fb.parentStyleSheet, Yb, Hb.styleMirror);
            return (wb && -1 !== wb || Xb && -1 !== Xb) && Qb({
              id: wb,
              styleId: Xb,
              set: {
                property: mb,
                value: Ab,
                priority: Fb
              },
              index: vS(Lb.parentRule)
            }), bb.apply(Lb, Sb)
          }))
        });
        const fb = Sb.CSSStyleDeclaration.prototype.removeProperty;
        return Sb.CSSStyleDeclaration.prototype.removeProperty = new Proxy(fb, {
          apply: uS(((bb, Lb, Sb) => {
            var rb;
            const [mb] = Sb;
            if (Vb.has(mb)) return fb.apply(Lb, [mb]);
            const {
              id: Ab,
              styleId: Fb
            } = RS(null == (rb = Lb.parentRule) ? void 0 : rb.parentStyleSheet, Yb, Hb.styleMirror);
            return (Ab && -1 !== Ab || Fb && -1 !== Fb) && Qb({
              id: Ab,
              styleId: Fb,
              remove: {
                property: mb
              },
              index: vS(Lb.parentRule)
            }), bb.apply(Lb, Sb)
          }))
        }), uS((() => {
          Sb.CSSStyleDeclaration.prototype.setProperty = rb, Sb.CSSStyleDeclaration.prototype.removeProperty = fb
        }))
      }(bb, {
        win: Qb
      }), bb.collectFonts && (Gb = function(bb) {
        let {
          fontCb: Lb,
          doc: Qb
        } = bb;
        const Yb = Qb.defaultView;
        if (!Yb) return () => {};
        const Vb = [],
          Hb = new WeakMap,
          Sb = Yb.FontFace;
        Yb.FontFace = function(bb, Lb, Qb) {
          const Yb = new Sb(bb, Lb, Qb);
          return Hb.set(Yb, {
            family: bb,
            buffer: "string" !== typeof Lb,
            descriptors: Qb,
            fontSource: "string" === typeof Lb ? Lb : JSON.stringify(Array.from(new Uint8Array(Lb)))
          }), Yb
        };
        const rb = nH(Qb.fonts, "add", (function(bb) {
          return function(Qb) {
            return setTimeout(uS((() => {
              const bb = Hb.get(Qb);
              bb && (Lb(bb), Hb.delete(Qb))
            })), 0), bb.apply(this, [Qb])
          }
        }));
        return Vb.push((() => {
          Yb.FontFace = Sb
        })), Vb.push(rb), uS((() => {
          Vb.forEach((bb => bb()))
        }))
      }(bb)));
      const Tb = function(bb) {
          const {
            doc: Lb,
            mirror: Qb,
            blockClass: Yb,
            blockSelector: Vb,
            selectionCb: Hb
          } = bb;
          let Sb = !0;
          const rb = uS((() => {
            const bb = Lb.getSelection();
            if (!bb || Sb && (null == bb ? void 0 : bb.isCollapsed)) return;
            Sb = bb.isCollapsed || !1;
            const rb = [],
              fb = bb.rangeCount || 0;
            for (let Lb = 0; Lb < fb; Lb++) {
              const Hb = bb.getRangeAt(Lb),
                {
                  startContainer: Sb,
                  startOffset: fb,
                  endContainer: mb,
                  endOffset: Ab
                } = Hb;
              rS(Sb, Yb, Vb, !0) || rS(mb, Yb, Vb, !0) || rb.push({
                start: Qb.getId(Sb),
                startOffset: fb,
                end: Qb.getId(mb),
                endOffset: Ab
              })
            }
            Hb({
              mk: rb
            })
          }));
          return rb(), RH("selectionchange", rb)
        }(bb),
        kb = function(bb) {
          let {
            doc: Lb,
            customElementCb: Qb
          } = bb;
          const Yb = Lb.defaultView;
          return Yb && Yb.customElements ? nH(Yb.customElements, "define", (function(bb) {
            return function(Lb, Yb, Vb) {
              try {
                Qb({
                  define: {
                    name: Lb
                  }
                })
              } catch (Hb) {
                console.warn(`Custom element callback failed for ${Lb}`)
              }
              return bb.apply(this, [Lb, Yb, Vb])
            }
          })) : () => {}
        }(bb),
        ib = [];
      for (const ab of bb.plugins) ib.push(ab.observer(ab.callback, Qb, ab.options));
      return uS((() => {
        cS.forEach((bb => bb.reset())), null == Yb || Yb.disconnect(), Vb(), Hb(), Sb(), rb(), fb(), mb(), Ab(), Fb(), wb(), Xb(), Gb(), Tb(), kb(), ib.forEach((bb => bb()))
      }))
    }

    function Lr(bb) {
      return "undefined" !== typeof window[bb]
    }

    function Qr(bb) {
      return Boolean("undefined" !== typeof window[bb] && window[bb].prototype && "insertRule" in window[bb].prototype && "deleteRule" in window[bb].prototype)
    }
    class Yr {
      constructor(bb) {
        Hb(this, "iframeIdToRemoteIdMap", new WeakMap), Hb(this, "iframeRemoteIdToIdMap", new WeakMap), this.generateIdFn = bb
      }
      getId(bb, Lb, Qb, Yb) {
        const Vb = Qb || this.getIdToRemoteIdMap(bb),
          Hb = Yb || this.getRemoteIdToIdMap(bb);
        let Sb = Vb.get(Lb);
        return Sb || (Sb = this.generateIdFn(), Vb.set(Lb, Sb), Hb.set(Sb, Lb)), Sb
      }
      getIds(bb, Lb) {
        const Qb = this.getIdToRemoteIdMap(bb),
          Yb = this.getRemoteIdToIdMap(bb);
        return Lb.map((Lb => this.getId(bb, Lb, Qb, Yb)))
      }
      getRemoteId(bb, Lb, Qb) {
        const Yb = Qb || this.getRemoteIdToIdMap(bb);
        if ("number" !== typeof Lb) return Lb;
        const Vb = Yb.get(Lb);
        return Vb || -1
      }
      getRemoteIds(bb, Lb) {
        const Qb = this.getRemoteIdToIdMap(bb);
        return Lb.map((Lb => this.getRemoteId(bb, Lb, Qb)))
      }
      reset(bb) {
        if (!bb) return this.iframeIdToRemoteIdMap = new WeakMap, void(this.iframeRemoteIdToIdMap = new WeakMap);
        this.iframeIdToRemoteIdMap.delete(bb), this.iframeRemoteIdToIdMap.delete(bb)
      }
      getIdToRemoteIdMap(bb) {
        let Lb = this.iframeIdToRemoteIdMap.get(bb);
        return Lb || (Lb = new Map, this.iframeIdToRemoteIdMap.set(bb, Lb)), Lb
      }
      getRemoteIdToIdMap(bb) {
        let Lb = this.iframeRemoteIdToIdMap.get(bb);
        return Lb || (Lb = new Map, this.iframeRemoteIdToIdMap.set(bb, Lb)), Lb
      }
    }
    class Vr {
      constructor(bb) {
        Hb(this, "iframes", new WeakMap), Hb(this, "crossOriginIframeMap", new WeakMap), Hb(this, "crossOriginIframeMirror", new Yr(Wb)), Hb(this, "crossOriginIframeStyleMirror"), Hb(this, "crossOriginIframeRootIdMap", new WeakMap), Hb(this, "mirror"), Hb(this, "mutationCb"), Hb(this, "wrappedEmit"), Hb(this, "loadListener"), Hb(this, "stylesheetManager"), Hb(this, "recordCrossOriginIframes"), this.mutationCb = bb.mutationCb, this.wrappedEmit = bb.wrappedEmit, this.stylesheetManager = bb.stylesheetManager, this.recordCrossOriginIframes = bb.recordCrossOriginIframes, this.crossOriginIframeStyleMirror = new Yr(this.stylesheetManager.styleMirror.generateId.bind(this.stylesheetManager.styleMirror)), this.mirror = bb.mirror, this.recordCrossOriginIframes && window.addEventListener("message", this.handleMessage.bind(this))
      }
      addIframe(bb) {
        this.iframes.set(bb, !0), bb.contentWindow && this.crossOriginIframeMap.set(bb.contentWindow, bb)
      }
      addLoadListener(bb) {
        this.loadListener = bb
      }
      attachIframe(bb, Lb) {
        var Qb, Yb;
        this.mutationCb({
          adds: [{
            parentId: this.mirror.getId(bb),
            nextId: null,
            node: Lb
          }],
          removes: [],
          texts: [],
          attributes: [],
          isAttachIframe: !0
        }), this.recordCrossOriginIframes && (null == (Qb = bb.contentWindow) || Qb.addEventListener("message", this.handleMessage.bind(this))), null == (Yb = this.loadListener) || Yb.call(this, bb), bb.contentDocument && bb.contentDocument.adoptedStyleSheets && bb.contentDocument.adoptedStyleSheets.length > 0 && this.stylesheetManager.adoptStyleSheets(bb.contentDocument.adoptedStyleSheets, this.mirror.getId(bb.contentDocument))
      }
      handleMessage(bb) {
        const Lb = bb;
        if ("rrweb" !== Lb.data.type || Lb.origin !== Lb.data.origin) return;
        if (!bb.source) return;
        const Qb = this.crossOriginIframeMap.get(bb.source);
        if (!Qb) return;
        const Yb = this.transformCrossOriginEvent(Qb, Lb.data.event);
        Yb && this.wrappedEmit(Yb, Lb.data.isCheckout)
      }
      transformCrossOriginEvent(bb, Lb) {
        var Qb;
        switch (Lb.type) {
          case eS.FullSnapshot: {
            this.crossOriginIframeMirror.reset(bb), this.crossOriginIframeStyleMirror.reset(bb), this.replaceIdOnNode(Lb.data.node, bb);
            const Qb = Lb.data.node.id;
            return this.crossOriginIframeRootIdMap.set(bb, Qb), this.patchRootIdOnNode(Lb.data.node, Qb), {
              timestamp: Lb.timestamp,
              type: eS.IncrementalSnapshot,
              data: {
                source: KS.Mutation,
                adds: [{
                  parentId: this.mirror.getId(bb),
                  nextId: null,
                  node: Lb.data.node
                }],
                removes: [],
                texts: [],
                attributes: [],
                isAttachIframe: !0
              }
            }
          }
          case eS.Meta:
          case eS.Load:
          case eS.DomContentLoaded:
            return !1;
          case eS.Plugin:
            return Lb;
          case eS.Custom:
            return this.replaceIds(Lb.data.payload, bb, ["id", "parentId", "previousId", "nextId"]), Lb;
          case eS.IncrementalSnapshot:
            switch (Lb.data.source) {
              case KS.Mutation:
                return Lb.data.adds.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["parentId", "nextId", "previousId"]), this.replaceIdOnNode(Lb.node, bb);
                  const Qb = this.crossOriginIframeRootIdMap.get(bb);
                  Qb && this.patchRootIdOnNode(Lb.node, Qb)
                })), Lb.data.removes.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["parentId", "id"])
                })), Lb.data.attributes.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["id"])
                })), Lb.data.texts.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["id"])
                })), Lb;
              case KS.Drag:
              case KS.TouchMove:
              case KS.MouseMove:
                return Lb.data.positions.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["id"])
                })), Lb;
              case KS.ViewportResize:
                return !1;
              case KS.MediaInteraction:
              case KS.MouseInteraction:
              case KS.Scroll:
              case KS.CanvasMutation:
              case KS.Input:
                return this.replaceIds(Lb.data, bb, ["id"]), Lb;
              case KS.StyleSheetRule:
              case KS.StyleDeclaration:
                return this.replaceIds(Lb.data, bb, ["id"]), this.replaceStyleIds(Lb.data, bb, ["styleId"]), Lb;
              case KS.Font:
                return Lb;
              case KS.Selection:
                return Lb.data.mk.forEach((Lb => {
                  this.replaceIds(Lb, bb, ["start", "end"])
                })), Lb;
              case KS.AdoptedStyleSheet:
                return this.replaceIds(Lb.data, bb, ["id"]), this.replaceStyleIds(Lb.data, bb, ["styleIds"]), null == (Qb = Lb.data.styles) || Qb.forEach((Lb => {
                  this.replaceStyleIds(Lb, bb, ["styleId"])
                })), Lb
            }
        }
        return !1
      }
      replace(bb, Lb, Qb, Yb) {
        for (const Vb of Yb)(Array.isArray(Lb[Vb]) || "number" === typeof Lb[Vb]) && (Array.isArray(Lb[Vb]) ? Lb[Vb] = bb.getIds(Qb, Lb[Vb]) : Lb[Vb] = bb.getId(Qb, Lb[Vb]));
        return Lb
      }
      replaceIds(bb, Lb, Qb) {
        return this.replace(this.crossOriginIframeMirror, bb, Lb, Qb)
      }
      replaceStyleIds(bb, Lb, Qb) {
        return this.replace(this.crossOriginIframeStyleMirror, bb, Lb, Qb)
      }
      replaceIdOnNode(bb, Lb) {
        this.replaceIds(bb, Lb, ["id", "rootId"]), "childNodes" in bb && bb.childNodes.forEach((bb => {
          this.replaceIdOnNode(bb, Lb)
        }))
      }
      patchRootIdOnNode(bb, Lb) {
        bb.type === ES.Document || bb.rootId || (bb.rootId = Lb), "childNodes" in bb && bb.childNodes.forEach((bb => {
          this.patchRootIdOnNode(bb, Lb)
        }))
      }
    }
    class Hr {
      constructor(bb) {
        Hb(this, "shadowDoms", new WeakSet), Hb(this, "mutationCb"), Hb(this, "scrollCb"), Hb(this, "bypassOptions"), Hb(this, "mirror"), Hb(this, "restoreHandlers", []), this.mutationCb = bb.mutationCb, this.scrollCb = bb.scrollCb, this.bypassOptions = bb.bypassOptions, this.mirror = bb.mirror, this.init()
      }
      init() {
        this.reset(), this.patchAttachShadow(Element, document)
      }
      addShadowRoot(bb, Lb) {
        if (!xb(bb)) return;
        if (this.shadowDoms.has(bb)) return;
        this.shadowDoms.add(bb);
        const [Qb] = WS({
          ...this.bypassOptions,
          doc: Lb,
          mutationCb: this.mutationCb,
          mirror: this.mirror,
          shadowDomManager: this
        }, bb);
        this.restoreHandlers.push((() => Qb.disconnect())), this.restoreHandlers.push(US({
          ...this.bypassOptions,
          scrollCb: this.scrollCb,
          doc: bb,
          mirror: this.mirror
        })), setTimeout((() => {
          bb.adoptedStyleSheets && bb.adoptedStyleSheets.length > 0 && this.bypassOptions.stylesheetManager.adoptStyleSheets(bb.adoptedStyleSheets, this.mirror.getId(vH.host(bb))), this.restoreHandlers.push(dS({
            mirror: this.mirror,
            stylesheetManager: this.bypassOptions.stylesheetManager
          }, bb))
        }), 0)
      }
      observeAttachShadow(bb) {
        bb.contentWindow && bb.contentDocument && this.patchAttachShadow(bb.contentWindow.Element, bb.contentDocument)
      }
      patchAttachShadow(bb, Lb) {
        const Qb = this;
        this.restoreHandlers.push(nH(bb.prototype, "attachShadow", (function(bb) {
          return function(Yb) {
            const Vb = bb.call(this, Yb),
              Hb = vH.shadowRoot(this);
            return Hb && JS(this) && Qb.addShadowRoot(Hb, Lb), Vb
          }
        })))
      }
      reset() {
        this.restoreHandlers.forEach((bb => {
          try {
            bb()
          } catch (Lb) {}
        })), this.restoreHandlers = [], this.shadowDoms = new WeakSet
      }
    }
    for (var Sr = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", rr = "undefined" === typeof Uint8Array ? [] : new Uint8Array(256), fr = 0; fr < 64; fr++) rr[Sr.charCodeAt(fr)] = fr;
    const mr = new Map;
    const Ar = (bb, Lb, Qb) => {
      if (!bb || !Xr(bb, Lb) && "object" !== typeof bb) return;
      const Yb = function(bb, Lb) {
        let Qb = mr.get(bb);
        return Qb || (Qb = new Map, mr.set(bb, Qb)), Qb.has(Lb) || Qb.set(Lb, []), Qb.get(Lb)
      }(Qb, bb.constructor.name);
      let Vb = Yb.indexOf(bb);
      return -1 === Vb && (Vb = Yb.length, Yb.push(bb)), Vb
    };

    function Fr(bb, Lb, Qb) {
      if (bb instanceof Array) return bb.map((bb => Fr(bb, Lb, Qb)));
      if (null === bb) return bb;
      if (bb instanceof Float32Array || bb instanceof Float64Array || bb instanceof Int32Array || bb instanceof Uint32Array || bb instanceof Uint8Array || bb instanceof Uint16Array || bb instanceof Int16Array || bb instanceof Int8Array || bb instanceof Uint8ClampedArray) {
        return {
          rr_type: bb.constructor.name,
          args: [Object.values(bb)]
        }
      }
      if (bb instanceof ArrayBuffer) {
        return {
          rr_type: bb.constructor.name,
          base64: function(bb) {
            var Lb, Qb = new Uint8Array(bb),
              Yb = Qb.length,
              Vb = "";
            for (Lb = 0; Lb < Yb; Lb += 3) Vb += Sr[Qb[Lb] >> 2], Vb += Sr[(3 & Qb[Lb]) << 4 | Qb[Lb + 1] >> 4], Vb += Sr[(15 & Qb[Lb + 1]) << 2 | Qb[Lb + 2] >> 6], Vb += Sr[63 & Qb[Lb + 2]];
            return Yb % 3 === 2 ? Vb = Vb.substring(0, Vb.length - 1) + "=" : Yb % 3 === 1 && (Vb = Vb.substring(0, Vb.length - 2) + "=="), Vb
          }(bb)
        }
      }
      if (bb instanceof DataView) {
        return {
          rr_type: bb.constructor.name,
          args: [Fr(bb.buffer, Lb, Qb), bb.byteOffset, bb.byteLength]
        }
      }
      if (bb instanceof HTMLImageElement) {
        const Lb = bb.constructor.name,
          {
            src: Qb
          } = bb;
        return {
          rr_type: Lb,
          src: Qb
        }
      }
      if (bb instanceof HTMLCanvasElement) {
        return {
          rr_type: "HTMLImageElement",
          src: bb.toDataURL()
        }
      }
      if (bb instanceof ImageData) {
        return {
          rr_type: bb.constructor.name,
          args: [Fr(bb.data, Lb, Qb), bb.width, bb.height]
        }
      }
      if (Xr(bb, Lb) || "object" === typeof bb) {
        return {
          rr_type: bb.constructor.name,
          index: Ar(bb, Lb, Qb)
        }
      }
      return bb
    }
    const wr = (bb, Lb, Qb) => bb.map((bb => Fr(bb, Lb, Qb))),
      Xr = (bb, Lb) => {
        const Qb = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject", "WebGLVertexArrayObjectOES"].filter((bb => "function" === typeof Lb[bb]));
        return Boolean(Qb.find((Qb => bb instanceof Lb[Qb])))
      };

    function Gr(bb, Lb, Qb, Yb) {
      const Vb = [];
      try {
        const Hb = nH(bb.HTMLCanvasElement.prototype, "getContext", (function(bb) {
          return function(Vb) {
            for (var Hb = arguments.length, Sb = new Array(Hb > 1 ? Hb - 1 : 0), rb = 1; rb < Hb; rb++) Sb[rb - 1] = arguments[rb];
            if (!rS(this, Lb, Qb, !0)) {
              const bb = function(bb) {
                return "experimental-webgl" === bb ? "webgl" : bb
              }(Vb);
              if ("__context" in this || (this.__context = bb), Yb && ["webgl", "webgl2"].includes(bb))
                if (Sb[0] && "object" === typeof Sb[0]) {
                  const bb = Sb[0];
                  bb.preserveDrawingBuffer || (bb.preserveDrawingBuffer = !0)
                } else Sb.splice(0, 1, {
                  preserveDrawingBuffer: !0
                })
            }
            return bb.apply(this, [Vb, ...Sb])
          }
        }));
        Vb.push(Hb)
      } catch {
        console.error("failed to patch HTMLCanvasElement.prototype.getContext")
      }
      return () => {
        Vb.forEach((bb => bb()))
      }
    }

    function Tr(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = [],
        rb = Object.getOwnPropertyNames(bb);
      for (const fb of rb)
        if (!["isContextLost", "canvas", "drawingBufferWidth", "drawingBufferHeight"].includes(fb)) try {
          if ("function" !== typeof bb[fb]) continue;
          const rb = nH(bb, fb, (function(bb) {
            return function() {
              for (var Sb = arguments.length, rb = new Array(Sb), mb = 0; mb < Sb; mb++) rb[mb] = arguments[mb];
              const Ab = bb.apply(this, rb);
              if (Ar(Ab, Hb, this), "tagName" in this.canvas && !rS(this.canvas, Yb, Vb, !0)) {
                const bb = wr(rb, Hb, this),
                  Yb = {
                    type: Lb,
                    property: fb,
                    args: bb
                  };
                Qb(this.canvas, Yb)
              }
              return Ab
            }
          }));
          Sb.push(rb)
        } catch {
          const Yb = QS(bb, fb, {
            set(bb) {
              Qb(this.canvas, {
                type: Lb,
                property: fb,
                args: [bb],
                setter: !0
              })
            }
          });
          Sb.push(Yb)
        }
      return Sb
    }
    const kr = '(function() {\n  "use strict";\n  var chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";\n  var lookup = typeof Uint8Array === "undefined" ? [] : new Uint8Array(256);\n  for (var i = 0; i < chars.length; i++) {\n    lookup[chars.charCodeAt(i)] = i;\n  }\n  var encode = function(arraybuffer) {\n    var bytes = new Uint8Array(arraybuffer), i2, len = bytes.length, base64 = "";\n    for (i2 = 0; i2 < len; i2 += 3) {\n      base64 += chars[bytes[i2] >> 2];\n      base64 += chars[(bytes[i2] & 3) << 4 | bytes[i2 + 1] >> 4];\n      base64 += chars[(bytes[i2 + 1] & 15) << 2 | bytes[i2 + 2] >> 6];\n      base64 += chars[bytes[i2 + 2] & 63];\n    }\n    if (len % 3 === 2) {\n      base64 = base64.substring(0, base64.length - 1) + "=";\n    } else if (len % 3 === 1) {\n      base64 = base64.substring(0, base64.length - 2) + "==";\n    }\n    return base64;\n  };\n  const lastBlobMap = /* @__PURE__ */ new Map();\n  const transparentBlobMap = /* @__PURE__ */ new Map();\n  async function getTransparentBlobFor(width, height, dataURLOptions) {\n    const id = `${width}-${height}`;\n    if ("OffscreenCanvas" in globalThis) {\n      if (transparentBlobMap.has(id)) return transparentBlobMap.get(id);\n      const offscreen = new OffscreenCanvas(width, height);\n      offscreen.getContext("2d");\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      transparentBlobMap.set(id, base64);\n      return base64;\n    } else {\n      return "";\n    }\n  }\n  const worker = self;\n  worker.onmessage = async function(e) {\n    if ("OffscreenCanvas" in globalThis) {\n      const { id, bitmap, width, height, dataURLOptions } = e.data;\n      const transparentBase64 = getTransparentBlobFor(\n        width,\n        height,\n        dataURLOptions\n      );\n      const offscreen = new OffscreenCanvas(width, height);\n      const ctx = offscreen.getContext("2d");\n      ctx.drawImage(bitmap, 0, 0);\n      bitmap.close();\n      const blob = await offscreen.convertToBlob(dataURLOptions);\n      const type = blob.type;\n      const arrayBuffer = await blob.arrayBuffer();\n      const base64 = encode(arrayBuffer);\n      if (!lastBlobMap.has(id) && await transparentBase64 === base64) {\n        lastBlobMap.set(id, base64);\n        return worker.postMessage({ id });\n      }\n      if (lastBlobMap.get(id) === base64) return worker.postMessage({ id });\n      worker.postMessage({\n        id,\n        type,\n        base64,\n        width,\n        height\n      });\n      lastBlobMap.set(id, base64);\n    } else {\n      return worker.postMessage({ id: e.data.id });\n    }\n  };\n})();\n//# sourceMappingURL=image-bitmap-data-url-worker-IJpC7g_b.js.map\n',
      ir = "undefined" !== typeof self && self.Blob && new Blob([kr], {
        type: "text/javascript;charset=utf-8"
      });

    function ar(bb) {
      let Lb;
      try {
        if (Lb = ir && (self.URL || self.webkitURL).createObjectURL(ir), !Lb) throw "";
        const Qb = new Worker(Lb, {
          name: null == bb ? void 0 : bb.name
        });
        return Qb.addEventListener("error", (() => {
          (self.URL || self.webkitURL).revokeObjectURL(Lb)
        })), Qb
      } catch (Qb) {
        return new Worker("data:text/javascript;charset=utf-8," + encodeURIComponent(kr), {
          name: null == bb ? void 0 : bb.name
        })
      } finally {
        Lb && (self.URL || self.webkitURL).revokeObjectURL(Lb)
      }
    }
    class lr {
      constructor(bb) {
        Hb(this, "pendingCanvasMutations", new Map), Hb(this, "rafStamps", {
          latestId: 0,
          invokeId: null
        }), Hb(this, "mirror"), Hb(this, "mutationCb"), Hb(this, "resetObservers"), Hb(this, "frozen", !1), Hb(this, "locked", !1), Hb(this, "processMutation", ((bb, Lb) => {
          !(this.rafStamps.invokeId && this.rafStamps.latestId !== this.rafStamps.invokeId) && this.rafStamps.invokeId || (this.rafStamps.invokeId = this.rafStamps.latestId), this.pendingCanvasMutations.has(bb) || this.pendingCanvasMutations.set(bb, []), this.pendingCanvasMutations.get(bb).push(Lb)
        }));
        const {
          sampling: Lb = "all",
          win: Qb,
          blockClass: Yb,
          blockSelector: Vb,
          recordCanvas: Sb,
          dataURLOptions: rb
        } = bb;
        this.mutationCb = bb.mutationCb, this.mirror = bb.mirror, Sb && "all" === Lb && this.initCanvasMutationObserver(Qb, Yb, Vb), Sb && "number" === typeof Lb && this.initCanvasFPSObserver(Lb, Qb, Yb, Vb, {
          dataURLOptions: rb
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
      initCanvasFPSObserver(bb, Lb, Qb, Yb, Vb) {
        const Hb = Gr(Lb, Qb, Yb, !0),
          Sb = new Map,
          rb = new ar;
        rb.onmessage = bb => {
          const {
            id: Lb
          } = bb.data;
          if (Sb.set(Lb, !1), !("base64" in bb.data)) return;
          const {
            base64: Qb,
            type: Yb,
            width: Vb,
            height: Hb
          } = bb.data;
          this.mutationCb({
            id: Lb,
            type: oS["2D"],
            commands: [{
              property: "clearRect",
              args: [0, 0, Vb, Hb]
            }, {
              property: "drawImage",
              args: [{
                rr_type: "ImageBitmap",
                args: [{
                  rr_type: "Blob",
                  data: [{
                    rr_type: "ArrayBuffer",
                    base64: Qb
                  }],
                  type: Yb
                }]
              }, 0, 0]
            }]
          })
        };
        const fb = 1e3 / bb;
        let mb, Ab = 0;
        const Fb = bb => {
          Ab && bb - Ab < fb || (Ab = bb, (() => {
            const bb = [];
            return Lb.document.querySelectorAll("canvas").forEach((Lb => {
              rS(Lb, Qb, Yb, !0) || bb.push(Lb)
            })), bb
          })().forEach((async bb => {
            var Lb;
            const Qb = this.mirror.getId(bb);
            if (Sb.get(Qb)) return;
            if (0 === bb.width || 0 === bb.height) return;
            if (Sb.set(Qb, !0), ["webgl", "webgl2"].includes(bb.__context)) {
              const Qb = bb.getContext(bb.__context);
              !1 === (null == (Lb = null == Qb ? void 0 : Qb.getContextAttributes()) ? void 0 : Lb.preserveDrawingBuffer) && Qb.clear(Qb.COLOR_BUFFER_BIT)
            }
            const Yb = await createImageBitmap(bb);
            rb.postMessage({
              id: Qb,
              bitmap: Yb,
              width: bb.width,
              height: bb.height,
              dataURLOptions: Vb.dataURLOptions
            }, [Yb])
          }))), mb = requestAnimationFrame(Fb)
        };
        mb = requestAnimationFrame(Fb), this.resetObservers = () => {
          Hb(), cancelAnimationFrame(mb)
        }
      }
      initCanvasMutationObserver(bb, Lb, Qb) {
        this.startRAFTimestamping(), this.startPendingCanvasMutationFlusher();
        const Yb = Gr(bb, Lb, Qb, !1),
          Vb = function(bb, Lb, Qb, Yb) {
            const Vb = [],
              Hb = Object.getOwnPropertyNames(Lb.CanvasRenderingContext2D.prototype);
            for (const Sb of Hb) try {
              if ("function" !== typeof Lb.CanvasRenderingContext2D.prototype[Sb]) continue;
              const Hb = nH(Lb.CanvasRenderingContext2D.prototype, Sb, (function(Vb) {
                return function() {
                  for (var Hb = arguments.length, rb = new Array(Hb), fb = 0; fb < Hb; fb++) rb[fb] = arguments[fb];
                  return rS(this.canvas, Qb, Yb, !0) || setTimeout((() => {
                    const Qb = wr(rb, Lb, this);
                    bb(this.canvas, {
                      type: oS["2D"],
                      property: Sb,
                      args: Qb
                    })
                  }), 0), Vb.apply(this, rb)
                }
              }));
              Vb.push(Hb)
            } catch {
              const Qb = QS(Lb.CanvasRenderingContext2D.prototype, Sb, {
                set(Lb) {
                  bb(this.canvas, {
                    type: oS["2D"],
                    property: Sb,
                    args: [Lb],
                    setter: !0
                  })
                }
              });
              Vb.push(Qb)
            }
            return () => {
              Vb.forEach((bb => bb()))
            }
          }(this.processMutation.bind(this), bb, Lb, Qb),
          Hb = function(bb, Lb, Qb, Yb) {
            const Vb = [];
            return "undefined" !== typeof Lb.WebGLRenderingContext && Vb.push(...Tr(Lb.WebGLRenderingContext.prototype, oS.WebGL, bb, Qb, Yb, Lb)), "undefined" !== typeof Lb.WebGL2RenderingContext && Vb.push(...Tr(Lb.WebGL2RenderingContext.prototype, oS.WebGL2, bb, Qb, Yb, Lb)), () => {
              Vb.forEach((bb => bb()))
            }
          }(this.processMutation.bind(this), bb, Lb, Qb);
        this.resetObservers = () => {
          Yb(), Vb(), Hb()
        }
      }
      startPendingCanvasMutationFlusher() {
        requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      startRAFTimestamping() {
        const bb = Lb => {
          this.rafStamps.latestId = Lb, requestAnimationFrame(bb)
        };
        requestAnimationFrame(bb)
      }
      flushPendingCanvasMutations() {
        this.pendingCanvasMutations.forEach(((bb, Lb) => {
          const Qb = this.mirror.getId(Lb);
          this.flushPendingCanvasMutationFor(Lb, Qb)
        })), requestAnimationFrame((() => this.flushPendingCanvasMutations()))
      }
      flushPendingCanvasMutationFor(bb, Lb) {
        if (this.frozen || this.locked) return;
        const Qb = this.pendingCanvasMutations.get(bb);
        if (!Qb || -1 === Lb) return;
        const Yb = Qb.map((bb => {
            const {
              type: Lb,
              ...Qb
            } = bb;
            return Qb
          })),
          {
            type: Vb
          } = Qb[0];
        this.mutationCb({
          id: Lb,
          type: Vb,
          commands: Yb
        }), this.pendingCanvasMutations.delete(bb)
      }
    }
    class Nr {
      constructor(bb) {
        Hb(this, "trackedLinkElements", new WeakSet), Hb(this, "mutationCb"), Hb(this, "adoptedStyleSheetCb"), Hb(this, "styleMirror", new xS), this.mutationCb = bb.mutationCb, this.adoptedStyleSheetCb = bb.adoptedStyleSheetCb
      }
      attachLinkElement(bb, Lb) {
        "_cssText" in Lb.attributes && this.mutationCb({
          adds: [],
          removes: [],
          texts: [],
          attributes: [{
            id: Lb.id,
            attributes: Lb.attributes
          }]
        }), this.trackLinkElement(bb)
      }
      trackLinkElement(bb) {
        this.trackedLinkElements.has(bb) || (this.trackedLinkElements.add(bb), this.trackStylesheetInLinkElement(bb))
      }
      adoptStyleSheets(bb, Lb) {
        if (0 === bb.length) return;
        const Qb = {
            id: Lb,
            styleIds: []
          },
          Yb = [];
        for (const Vb of bb) {
          let bb;
          this.styleMirror.has(Vb) ? bb = this.styleMirror.getId(Vb) : (bb = this.styleMirror.add(Vb), Yb.push({
            styleId: bb,
            rules: Array.from(Vb.rules || CSSRule, ((bb, Lb) => ({
              rule: Pb(bb, Vb.href),
              index: Lb
            })))
          })), Qb.styleIds.push(bb)
        }
        Yb.length > 0 && (Qb.styles = Yb), this.adoptedStyleSheetCb(Qb)
      }
      reset() {
        this.styleMirror.reset(), this.trackedLinkElements = new WeakSet
      }
      trackStylesheetInLinkElement(bb) {}
    }
    class sr {
      constructor() {
        Hb(this, "nodeMap", new WeakMap), Hb(this, "active", !1)
      }
      inOtherBuffer(bb, Lb) {
        const Qb = this.nodeMap.get(bb);
        return Qb && Array.from(Qb).some((bb => bb !== Lb))
      }
      add(bb, Lb) {
        this.active || (this.active = !0, requestAnimationFrame((() => {
          this.nodeMap = new WeakMap, this.active = !1
        }))), this.nodeMap.set(bb, (this.nodeMap.get(bb) || new Set).add(Lb))
      }
      destroy() {}
    }
    let xr, zr, Pr, gr = !1;
    try {
      if (2 !== Array.from([1], (bb => 2 * bb))[0]) {
        const bb = document.createElement("iframe");
        document.body.appendChild(bb), Array.from = (null == (Yb = bb.contentWindow) ? void 0 : Yb.Array.from) || Array.from, document.body.removeChild(bb)
      }
    } catch (Ff) {
      console.debug("Unable to override Array.from", Ff)
    }
    const Jr = Jb();

    function er() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const {
        emit: Lb,
        checkoutEveryNms: Qb,
        checkoutEveryNth: Yb,
        blockClass: Vb = "rr-block",
        blockSelector: Hb = null,
        ignoreClass: Sb = "rr-ignore",
        ignoreSelector: rb = null,
        maskTextClass: fb = "rr-mask",
        maskTextSelector: mb = null,
        inlineStylesheet: Ab = !0,
        maskAllInputs: Fb,
        maskInputOptions: wb,
        slimDOMOptions: Xb,
        maskInputFn: Gb,
        maskTextFn: Tb,
        hooks: kb,
        packFn: ib,
        sampling: ab = {},
        dataURLOptions: lb = {},
        mousemoveWait: Nb,
        recordDOM: sb = !0,
        recordCanvas: xb = !1,
        recordCrossOriginIframes: zb = !1,
        recordAfter: Pb = ("DOMContentLoaded" === bb.recordAfter ? bb.recordAfter : "load"),
        userTriggeredOnInput: Jb = !1,
        collectFonts: eb = !1,
        inlineImages: Kb = !1,
        plugins: pb,
        keepIframeSrcFn: Mb = () => !1,
        ignoreCSSAttributes: ob = new Set([]),
        errorHandler: jb
      } = bb;
      qS = jb;
      const Ib = !zb || window.parent === window;
      let Eb = !1;
      if (!Ib) try {
        window.parent.document && (Eb = !1)
      } catch (Zb) {
        Eb = !0
      }
      if (Ib && !Lb) throw new Error("emit function is required");
      if (!Ib && !Eb) return () => {};
      void 0 !== Nb && void 0 === ab.mousemove && (ab.mousemove = Nb), Jr.reset();
      const Ob = !0 === Fb ? {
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
        } : void 0 !== wb ? wb : {
          password: !0
        },
        Bb = rL(Xb);
      let hb;
      wS();
      let tb = 0;
      const Cb = bb => {
        for (const Lb of pb || []) Lb.eventProcessor && (bb = Lb.eventProcessor(bb));
        return ib && !Eb && (bb = ib(bb)), bb
      };
      xr = (bb, Vb) => {
        var Hb;
        const Sb = bb;
        if (Sb.timestamp = ZH(), !(null == (Hb = cS[0]) ? void 0 : Hb.isFrozen()) || Sb.type === eS.FullSnapshot || Sb.type === eS.IncrementalSnapshot && Sb.data.source === KS.Mutation || cS.forEach((bb => bb.unfreeze())), Ib) null == Lb || Lb(Cb(Sb), Vb);
        else if (Eb) {
          const bb = {
            type: "rrweb",
            event: Cb(Sb),
            origin: window.location.origin,
            isCheckout: Vb
          };
          window.parent.postMessage(bb, "*")
        }
        if (Sb.type === eS.FullSnapshot) hb = Sb, tb = 0;
        else if (Sb.type === eS.IncrementalSnapshot) {
          if (Sb.data.source === KS.Mutation && Sb.data.isAttachIframe) return;
          tb++;
          const bb = Yb && tb >= Yb,
            Lb = Qb && Sb.timestamp - hb.timestamp > Qb;
          (bb || Lb) && zr(!0)
        }
      };
      const qb = bb => {
          xr({
            type: eS.IncrementalSnapshot,
            data: {
              source: KS.Mutation,
              ...bb
            }
          })
        },
        ub = bb => xr({
          type: eS.IncrementalSnapshot,
          data: {
            source: KS.Scroll,
            ...bb
          }
        }),
        cb = bb => xr({
          type: eS.IncrementalSnapshot,
          data: {
            source: KS.CanvasMutation,
            ...bb
          }
        }),
        yb = new Nr({
          mutationCb: qb,
          adoptedStyleSheetCb: bb => xr({
            type: eS.IncrementalSnapshot,
            data: {
              source: KS.AdoptedStyleSheet,
              ...bb
            }
          })
        }),
        Wb = new Vr({
          mirror: Jr,
          mutationCb: qb,
          stylesheetManager: yb,
          recordCrossOriginIframes: zb,
          wrappedEmit: xr
        });
      for (const gb of pb || []) gb.getMirror && gb.getMirror({
        nodeMirror: Jr,
        crossOriginIframeMirror: Wb.crossOriginIframeMirror,
        crossOriginIframeStyleMirror: Wb.crossOriginIframeStyleMirror
      });
      const Db = new sr;
      Pr = new lr({
        recordCanvas: xb,
        mutationCb: cb,
        win: window,
        blockClass: Vb,
        blockSelector: Hb,
        mirror: Jr,
        sampling: ab.canvas,
        dataURLOptions: lb
      });
      const Ub = new Hr({
        mutationCb: qb,
        scrollCb: ub,
        bypassOptions: {
          blockClass: Vb,
          blockSelector: Hb,
          maskTextClass: fb,
          maskTextSelector: mb,
          inlineStylesheet: Ab,
          maskInputOptions: Ob,
          dataURLOptions: lb,
          maskTextFn: Tb,
          maskInputFn: Gb,
          recordCanvas: xb,
          inlineImages: Kb,
          sampling: ab,
          slimDOMOptions: Bb,
          iframeManager: Wb,
          stylesheetManager: yb,
          canvasManager: Pr,
          keepIframeSrcFn: Mb,
          processedNodeManager: Db
        },
        mirror: Jr
      });
      zr = function() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        if (!sb) return;
        xr({
          type: eS.Meta,
          data: {
            href: window.location.href,
            width: HS(),
            height: VS()
          }
        }, bb), yb.reset(), Ub.init(), cS.forEach((bb => bb.lock()));
        const Lb = function(bb, Lb) {
          const {
            mirror: Qb = new gb,
            blockClass: Yb = "rr-block",
            blockSelector: Vb = null,
            maskTextClass: Hb = "rr-mask",
            maskTextSelector: Sb = null,
            inlineStylesheet: rb = !0,
            inlineImages: fb = !1,
            recordCanvas: mb = !1,
            maskAllInputs: Ab = !1,
            maskTextFn: Fb,
            maskInputFn: wb,
            slimDOM: Xb = !1,
            dataURLOptions: Gb,
            preserveWhiteSpace: Tb,
            onSerialize: kb,
            onIframeLoad: ib,
            iframeLoadTimeout: ab,
            onStylesheetLoad: lb,
            stylesheetLoadTimeout: Nb,
            keepIframeSrcFn: sb = () => !1
          } = Lb;
          return fL(bb, {
            doc: bb,
            mirror: Qb,
            blockClass: Yb,
            blockSelector: Vb,
            maskTextClass: Hb,
            maskTextSelector: Sb,
            skipChild: !1,
            inlineStylesheet: rb,
            maskInputOptions: !0 === Ab ? {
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
            } : !1 === Ab ? {
              password: !0
            } : Ab,
            maskTextFn: Fb,
            maskInputFn: wb,
            slimDOMOptions: rL(Xb),
            dataURLOptions: Gb,
            inlineImages: fb,
            recordCanvas: mb,
            preserveWhiteSpace: Tb,
            onSerialize: kb,
            onIframeLoad: ib,
            iframeLoadTimeout: ab,
            onStylesheetLoad: lb,
            stylesheetLoadTimeout: Nb,
            keepIframeSrcFn: sb,
            newlyAddedElement: !1
          })
        }(document, {
          mirror: Jr,
          blockClass: Vb,
          blockSelector: Hb,
          maskTextClass: fb,
          maskTextSelector: mb,
          inlineStylesheet: Ab,
          maskAllInputs: Ob,
          maskTextFn: Tb,
          maskInputFn: Gb,
          slimDOM: Bb,
          dataURLOptions: lb,
          recordCanvas: xb,
          inlineImages: Kb,
          onSerialize: bb => {
            TS(bb, Jr) && Wb.addIframe(bb), kS(bb, Jr) && yb.trackLinkElement(bb), aS(bb) && Ub.addShadowRoot(vH.shadowRoot(bb), document)
          },
          onIframeLoad: (bb, Lb) => {
            Wb.attachIframe(bb, Lb), Ub.observeAttachShadow(bb)
          },
          onStylesheetLoad: (bb, Lb) => {
            yb.attachLinkElement(bb, Lb)
          },
          keepIframeSrcFn: Mb
        });
        if (!Lb) return console.warn("Failed to snapshot the document");
        xr({
          type: eS.FullSnapshot,
          data: {
            node: Lb,
            initialOffset: YS(window)
          }
        }, bb), cS.forEach((bb => bb.unlock())), document.adoptedStyleSheets && document.adoptedStyleSheets.length > 0 && yb.adoptStyleSheets(document.adoptedStyleSheets, Jr.getId(document))
      };
      try {
        const bb = [],
          Lb = bb => {
            var Lb;
            return uS(br)({
              mutationCb: qb,
              mousemoveCb: (bb, Lb) => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: Lb,
                  positions: bb
                }
              }),
              mouseInteractionCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.MouseInteraction,
                  ...bb
                }
              }),
              scrollCb: ub,
              viewportResizeCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.ViewportResize,
                  ...bb
                }
              }),
              inputCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.Input,
                  ...bb
                }
              }),
              mediaInteractionCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.MediaInteraction,
                  ...bb
                }
              }),
              styleSheetRuleCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.StyleSheetRule,
                  ...bb
                }
              }),
              styleDeclarationCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.StyleDeclaration,
                  ...bb
                }
              }),
              canvasMutationCb: cb,
              fontCb: bb => xr({
                type: eS.IncrementalSnapshot,
                data: {
                  source: KS.Font,
                  ...bb
                }
              }),
              selectionCb: bb => {
                xr({
                  type: eS.IncrementalSnapshot,
                  data: {
                    source: KS.Selection,
                    ...bb
                  }
                })
              },
              customElementCb: bb => {
                xr({
                  type: eS.IncrementalSnapshot,
                  data: {
                    source: KS.CustomElement,
                    ...bb
                  }
                })
              },
              blockClass: Vb,
              ignoreClass: Sb,
              ignoreSelector: rb,
              maskTextClass: fb,
              maskTextSelector: mb,
              maskInputOptions: Ob,
              inlineStylesheet: Ab,
              sampling: ab,
              recordDOM: sb,
              recordCanvas: xb,
              inlineImages: Kb,
              userTriggeredOnInput: Jb,
              collectFonts: eb,
              doc: bb,
              maskInputFn: Gb,
              maskTextFn: Tb,
              keepIframeSrcFn: Mb,
              blockSelector: Hb,
              slimDOMOptions: Bb,
              dataURLOptions: lb,
              mirror: Jr,
              iframeManager: Wb,
              stylesheetManager: yb,
              shadowDomManager: Ub,
              processedNodeManager: Db,
              canvasManager: Pr,
              ignoreCSSAttributes: ob,
              plugins: (null == (Lb = null == pb ? void 0 : pb.filter((bb => bb.observer))) ? void 0 : Lb.map((bb => ({
                observer: bb.observer,
                options: bb.options,
                callback: Lb => xr({
                  type: eS.Plugin,
                  data: {
                    plugin: bb.name,
                    payload: Lb
                  }
                })
              })))) || []
            }, kb)
          };
        Wb.addLoadListener((Qb => {
          try {
            bb.push(Lb(Qb.contentDocument))
          } catch (Yb) {
            console.warn(Yb)
          }
        }));
        const Qb = () => {
          zr(), bb.push(Lb(document)), gr = !0
        };
        return ["interactive", "complete"].includes(document.readyState) ? Qb() : (bb.push(RH("DOMContentLoaded", (() => {
          xr({
            type: eS.DomContentLoaded,
            data: {}
          }), "DOMContentLoaded" === Pb && Qb()
        }))), bb.push(RH("load", (() => {
          xr({
            type: eS.Load,
            data: {}
          }), "load" === Pb && Qb()
        }), window))), () => {
          bb.forEach((bb => {
            try {
              bb()
            } catch (Lb) {
              String(Lb).toLowerCase().includes("cross-origin") || console.warn(Lb)
            }
          })), Db.destroy(), gr = !1, qS = void 0
        }
      } catch (nb) {
        console.warn(nb)
      }
    }

    function Kr() {
      let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window,
        Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : document;
      if ("scrollBehavior" in Lb.documentElement.style && !0 !== bb.__forceSmoothScrollPolyfill__) return;
      const Qb = bb.HTMLElement || bb.Element,
        Yb = {
          scroll: bb.scroll || bb.scrollTo,
          scrollBy: bb.scrollBy,
          elementScroll: Qb.prototype.scroll || rb,
          scrollIntoView: Qb.prototype.scrollIntoView
        },
        Vb = bb.performance && bb.performance.now ? bb.performance.now.bind(bb.performance) : Date.now;
      const Hb = (Sb = bb.navigator.userAgent, new RegExp(["MSIE ", "Trident/", "Edge/"].join("|")).test(Sb) ? 1 : 0);
      var Sb;

      function rb(bb, Lb) {
        this.scrollLeft = bb, this.scrollTop = Lb
      }

      function fb(bb) {
        if (null === bb || "object" !== typeof bb || void 0 === bb.behavior || "auto" === bb.behavior || "instant" === bb.behavior) return !0;
        if ("object" === typeof bb && "smooth" === bb.behavior) return !1;
        throw new TypeError("behavior member of ScrollOptions " + bb.behavior + " is not a valid value for enumeration ScrollBehavior.")
      }

      function mb(bb, Lb) {
        return "Y" === Lb ? bb.clientHeight + Hb < bb.scrollHeight : "X" === Lb ? bb.clientWidth + Hb < bb.scrollWidth : void 0
      }

      function Ab(Lb, Qb) {
        const Yb = bb.getComputedStyle(Lb, null)["overflow" + Qb];
        return "auto" === Yb || "scroll" === Yb
      }

      function Fb(bb) {
        const Lb = mb(bb, "Y") && Ab(bb, "Y"),
          Qb = mb(bb, "X") && Ab(bb, "X");
        return Lb || Qb
      }

      function wb(Lb) {
        let Qb, Yb, Hb, Sb = (Vb() - Lb.startTime) / 468;
        var rb;
        Sb = Sb > 1 ? 1 : Sb, rb = Sb, Qb = .5 * (1 - Math.cos(Math.PI * rb)), Yb = Lb.startX + (Lb.x - Lb.startX) * Qb, Hb = Lb.startY + (Lb.y - Lb.startY) * Qb, Lb.method.call(Lb.scrollable, Yb, Hb), Yb === Lb.x && Hb === Lb.y || bb.requestAnimationFrame(wb.bind(bb, Lb))
      }

      function Xb(Qb, Hb, Sb) {
        let fb, mb, Ab, Fb;
        const Xb = Vb();
        Qb === Lb.body ? (fb = bb, mb = bb.scrollX || bb.pageXOffset, Ab = bb.scrollY || bb.pageYOffset, Fb = Yb.scroll) : (fb = Qb, mb = Qb.scrollLeft, Ab = Qb.scrollTop, Fb = rb), wb({
          scrollable: fb,
          method: Fb,
          startTime: Xb,
          startX: mb,
          startY: Ab,
          x: Hb,
          y: Sb
        })
      }
      bb.scroll = bb.scrollTo = function() {
        void 0 !== arguments[0] && (!0 !== fb(arguments[0]) ? Xb.call(bb, Lb.body, void 0 !== arguments[0].left ? ~~arguments[0].left : bb.scrollX || bb.pageXOffset, void 0 !== arguments[0].top ? ~~arguments[0].top : bb.scrollY || bb.pageYOffset) : Yb.scroll.call(bb, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : bb.scrollX || bb.pageXOffset, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : bb.scrollY || bb.pageYOffset))
      }, bb.scrollBy = function() {
        void 0 !== arguments[0] && (fb(arguments[0]) ? Yb.scrollBy.call(bb, void 0 !== arguments[0].left ? arguments[0].left : "object" !== typeof arguments[0] ? arguments[0] : 0, void 0 !== arguments[0].top ? arguments[0].top : void 0 !== arguments[1] ? arguments[1] : 0) : Xb.call(bb, Lb.body, ~~arguments[0].left + (bb.scrollX || bb.pageXOffset), ~~arguments[0].top + (bb.scrollY || bb.pageYOffset)))
      }, Qb.prototype.scroll = Qb.prototype.scrollTo = function() {
        if (void 0 === arguments[0]) return;
        if (!0 === fb(arguments[0])) {
          if ("number" === typeof arguments[0] && void 0 === arguments[1]) throw new SyntaxError("Value could not be converted");
          return void Yb.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left : "object" !== typeof arguments[0] ? ~~arguments[0] : this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top : void 0 !== arguments[1] ? ~~arguments[1] : this.scrollTop)
        }
        const bb = arguments[0].left,
          Lb = arguments[0].top;
        Xb.call(this, this, "undefined" === typeof bb ? this.scrollLeft : ~~bb, "undefined" === typeof Lb ? this.scrollTop : ~~Lb)
      }, Qb.prototype.scrollBy = function() {
        void 0 !== arguments[0] && (!0 !== fb(arguments[0]) ? this.scroll({
          left: ~~arguments[0].left + this.scrollLeft,
          top: ~~arguments[0].top + this.scrollTop,
          behavior: arguments[0].behavior
        }) : Yb.elementScroll.call(this, void 0 !== arguments[0].left ? ~~arguments[0].left + this.scrollLeft : ~~arguments[0] + this.scrollLeft, void 0 !== arguments[0].top ? ~~arguments[0].top + this.scrollTop : ~~arguments[1] + this.scrollTop))
      }, Qb.prototype.scrollIntoView = function() {
        if (!0 === fb(arguments[0])) return void Yb.scrollIntoView.call(this, void 0 === arguments[0] || arguments[0]);
        const Qb = function(bb) {
            for (; bb !== Lb.body && !1 === Fb(bb);) bb = bb.parentNode || bb.host;
            return bb
          }(this),
          Vb = Qb.getBoundingClientRect(),
          Hb = this.getBoundingClientRect();
        Qb !== Lb.body ? (Xb.call(this, Qb, Qb.scrollLeft + Hb.left - Vb.left, Qb.scrollTop + Hb.top - Vb.top), "fixed" !== bb.getComputedStyle(Qb).position && bb.scrollBy({
          left: Vb.left,
          top: Vb.top,
          behavior: "smooth"
        })) : bb.scrollBy({
          left: Hb.left,
          top: Hb.top,
          behavior: "smooth"
        })
      }
    }
    er.addCustomEvent = (bb, Lb) => {
      if (!gr) throw new Error("please add custom event after start recording");
      xr({
        type: eS.Custom,
        data: {
          tag: bb,
          payload: Lb
        }
      })
    }, er.freezePage = () => {
      cS.forEach((bb => bb.freeze()))
    }, er.takeFullSnapshot = bb => {
      if (!gr) throw new Error("please take full snapshot after start recording");
      zr(bb)
    }, er.mirror = Jr;
    class pr {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Lb = arguments.length > 1 ? arguments[1] : void 0;
        Hb(this, "timeOffset", 0), Hb(this, "speed"), Hb(this, "actions"), Hb(this, "raf", null), Hb(this, "lastTimestamp"), this.actions = bb, this.speed = Lb.speed
      }
      addAction(bb) {
        const Lb = !0 === this.raf;
        if (!this.actions.length || this.actions[this.actions.length - 1].delay <= bb.delay) this.actions.push(bb);
        else {
          const Lb = this.findActionIndex(bb);
          this.actions.splice(Lb, 0, bb)
        }
        Lb && (this.raf = requestAnimationFrame(this.rafCheck.bind(this)))
      }
      start() {
        this.timeOffset = 0, this.lastTimestamp = performance.now(), this.raf = requestAnimationFrame(this.rafCheck.bind(this))
      }
      updateLiveTime() {
        !0 === this.raf && this.rafCheck()
      }
      rafCheck() {
        const bb = performance.now();
        for (this.timeOffset += (bb - this.lastTimestamp) * this.speed, this.lastTimestamp = bb; this.actions.length;) {
          const bb = this.actions[0];
          if (!(this.timeOffset >= bb.delay)) break;
          this.actions.shift(), bb.doAction()
        }
        this.actions.length > 0 ? this.raf = requestAnimationFrame(this.rafCheck.bind(this)) : this.raf = !0
      }
      clear() {
        this.raf && (!0 !== this.raf && cancelAnimationFrame(this.raf), this.raf = null), this.actions.length = 0
      }
      setSpeed(bb) {
        this.speed = bb
      }
      isActive() {
        return null !== this.raf
      }
      findActionIndex(bb) {
        let Lb = 0,
          Qb = this.actions.length - 1;
        for (; Lb <= Qb;) {
          const Yb = Math.floor((Lb + Qb) / 2);
          if (this.actions[Yb].delay < bb.delay) Lb = Yb + 1;
          else {
            if (!(this.actions[Yb].delay > bb.delay)) return Yb + 1;
            Qb = Yb - 1
          }
        }
        return Lb
      }
    }

    function Mr(bb, Lb) {
      if (bb.type === eS.IncrementalSnapshot && bb.data.source === KS.MouseMove && bb.data.positions && bb.data.positions.length) {
        const Qb = bb.data.positions[0].timeOffset,
          Yb = bb.timestamp + Qb;
        return bb.delay = Yb - Lb, Yb - Lb
      }
      return bb.delay = bb.timestamp - Lb, bb.delay
    }

    function or(bb, Lb) {
      var Qb = "function" == typeof Symbol && bb[Symbol.iterator];
      if (!Qb) return bb;
      var Yb, Vb, Hb = Qb.call(bb),
        Sb = [];
      try {
        for (;
          (void 0 === Lb || Lb-- > 0) && !(Yb = Hb.next()).done;) Sb.push(Yb.value)
      } catch (rb) {
        Vb = {
          error: rb
        }
      } finally {
        try {
          Yb && !Yb.done && (Qb = Hb.return) && Qb.call(Hb)
        } finally {
          if (Vb) throw Vb.error
        }
      }
      return Sb
    }
    var jr, Ir;
    (Ir = jr || (jr = {}))[Ir.NotStarted = 0] = "NotStarted", Ir[Ir.Running = 1] = "Running", Ir[Ir.Stopped = 2] = "Stopped";
    var Er = {
      type: "xstate.init"
    };

    function Or(bb) {
      return void 0 === bb ? [] : [].concat(bb)
    }

    function Br(bb) {
      return {
        type: "xstate.assign",
        assignment: bb
      }
    }

    function hr(bb, Lb) {
      return "string" == typeof(bb = "string" == typeof bb && Lb && Lb[bb] ? Lb[bb] : bb) ? {
        type: bb
      } : "function" == typeof bb ? {
        type: bb.name,
        exec: bb
      } : bb
    }

    function tr(bb) {
      return function(Lb) {
        return bb === Lb
      }
    }

    function Cr(bb) {
      return "string" == typeof bb ? {
        type: bb
      } : bb
    }

    function qr(bb, Lb) {
      return {
        value: bb,
        context: Lb,
        actions: [],
        changed: !1,
        matches: tr(bb)
      }
    }

    function ur(bb, Lb, Qb) {
      var Yb = Lb,
        Vb = !1;
      return [bb.filter((function(bb) {
        if ("xstate.assign" === bb.type) {
          Vb = !0;
          var Lb = Object.assign({}, Yb);
          return "function" == typeof bb.assignment ? Lb = bb.assignment(Yb, Qb) : Object.keys(bb.assignment).forEach((function(Vb) {
            Lb[Vb] = "function" == typeof bb.assignment[Vb] ? bb.assignment[Vb](Yb, Qb) : bb.assignment[Vb]
          })), Yb = Lb, !1
        }
        return !0
      })), Yb, Vb]
    }

    function cr(bb, Lb) {
      void 0 === Lb && (Lb = {});
      var Qb = or(ur(Or(bb.states[bb.initial].entry).map((function(bb) {
          return hr(bb, Lb.actions)
        })), bb.context, Er), 2),
        Yb = Qb[0],
        Vb = Qb[1],
        Hb = {
          config: bb,
          _options: Lb,
          initialState: {
            value: bb.initial,
            actions: Yb,
            context: Vb,
            matches: tr(bb.initial)
          },
          transition: function(Lb, Qb) {
            var Yb, Vb, Sb = "string" == typeof Lb ? {
                value: Lb,
                context: bb.context
              } : Lb,
              rb = Sb.value,
              fb = Sb.context,
              mb = Cr(Qb),
              Ab = bb.states[rb];
            if (Ab.on) {
              var Fb = Or(Ab.on[mb.type]);
              try {
                for (var wb = function(bb) {
                    var Lb = "function" == typeof Symbol && Symbol.iterator,
                      Qb = Lb && bb[Lb],
                      Yb = 0;
                    if (Qb) return Qb.call(bb);
                    if (bb && "number" == typeof bb.length) return {
                      next: function() {
                        return bb && Yb >= bb.length && (bb = void 0), {
                          value: bb && bb[Yb++],
                          done: !bb
                        }
                      }
                    };
                    throw new TypeError(Lb ? "Object is not iterable." : "Symbol.iterator is not defined.")
                  }(Fb), Xb = wb.next(); !Xb.done; Xb = wb.next()) {
                  var Gb = Xb.value;
                  if (void 0 === Gb) return qr(rb, fb);
                  var Tb = "string" == typeof Gb ? {
                      target: Gb
                    } : Gb,
                    kb = Tb.target,
                    ib = Tb.actions,
                    ab = void 0 === ib ? [] : ib,
                    lb = Tb.cond,
                    Nb = void 0 === lb ? function() {
                      return !0
                    } : lb,
                    sb = void 0 === kb,
                    xb = null != kb ? kb : rb,
                    zb = bb.states[xb];
                  if (Nb(fb, mb)) {
                    var Pb = or(ur((sb ? Or(ab) : [].concat(Ab.exit, ab, zb.entry).filter((function(bb) {
                        return bb
                      }))).map((function(bb) {
                        return hr(bb, Hb._options.actions)
                      })), fb, mb), 3),
                      gb = Pb[0],
                      Jb = Pb[1],
                      eb = Pb[2],
                      Kb = null != kb ? kb : rb;
                    return {
                      value: Kb,
                      context: Jb,
                      actions: gb,
                      changed: kb !== rb || gb.length > 0 || eb,
                      matches: tr(Kb)
                    }
                  }
                }
              } catch (Ir) {
                Yb = {
                  error: Ir
                }
              } finally {
                try {
                  Xb && !Xb.done && (Vb = wb.return) && Vb.call(wb)
                } finally {
                  if (Yb) throw Yb.error
                }
              }
            }
            return qr(rb, fb)
          }
        };
      return Hb
    }
    var yr = function(bb, Lb) {
      return bb.actions.forEach((function(Qb) {
        var Yb = Qb.exec;
        return Yb && Yb(bb.context, Lb)
      }))
    };

    function Wr(bb) {
      var Lb = bb.initialState,
        Qb = jr.NotStarted,
        Yb = new Set,
        Vb = {
          _machine: bb,
          send: function(Vb) {
            Qb === jr.Running && (Lb = bb.transition(Lb, Vb), yr(Lb, Cr(Vb)), Yb.forEach((function(bb) {
              return bb(Lb)
            })))
          },
          subscribe: function(bb) {
            return Yb.add(bb), bb(Lb), {
              unsubscribe: function() {
                return Yb.delete(bb)
              }
            }
          },
          start: function(Yb) {
            if (Yb) {
              var Hb = "object" == typeof Yb ? Yb : {
                context: bb.config.context,
                value: Yb
              };
              Lb = {
                value: Hb.value,
                actions: [],
                context: Hb.context,
                matches: tr(Hb.value)
              }
            }
            return Qb = jr.Running, yr(Lb, Er), Vb
          },
          stop: function() {
            return Qb = jr.Stopped, Yb.clear(), Vb
          },
          get state() {
            return Lb
          },
          get status() {
            return Qb
          }
        };
      return Vb
    }

    function Dr(bb, Lb) {
      let {
        getCastFn: Qb,
        applyEventsSynchronously: Yb,
        emitter: Vb
      } = Lb;
      return Wr(cr({
        id: "player",
        context: bb,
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
          castEvent: Br({
            lastPlayedEvent: (bb, Lb) => "CAST_EVENT" === Lb.type ? Lb.payload.event : bb.lastPlayedEvent
          }),
          recordTimeOffset: Br(((bb, Lb) => {
            let Qb = bb.timeOffset;
            return "payload" in Lb && "timeOffset" in Lb.payload && (Qb = Lb.payload.timeOffset), {
              ...bb,
              timeOffset: Qb,
              baselineTime: bb.events[0].timestamp + Qb
            }
          })),
          play(bb) {
            var Lb;
            const {
              timer: Hb,
              events: Sb,
              baselineTime: rb,
              lastPlayedEvent: fb
            } = bb;
            Hb.clear();
            for (const Qb of Sb) Mr(Qb, rb);
            const mb = function(bb, Lb) {
              for (let Qb = bb.length - 1; Qb >= 0; Qb--) {
                const Yb = bb[Qb];
                if (Yb.type === eS.Meta && Yb.timestamp <= Lb) return bb.slice(Qb)
              }
              return bb
            }(Sb, rb);
            let Ab = null == fb ? void 0 : fb.timestamp;
            (null == fb ? void 0 : fb.type) === eS.IncrementalSnapshot && fb.data.source === KS.MouseMove && (Ab = fb.timestamp + (null == (Lb = fb.data.positions[0]) ? void 0 : Lb.timeOffset)), rb < (Ab || 0) && Vb.emit(IS.PlayBack);
            const Fb = new Array;
            for (const Yb of mb)
              if (!(Ab && Ab < rb && (Yb.timestamp <= Ab || Yb === fb)))
                if (Yb.timestamp < rb) Fb.push(Yb);
                else {
                  const bb = Qb(Yb, !1);
                  Hb.addAction({
                    doAction: () => {
                      bb()
                    },
                    delay: Yb.delay
                  })
                } Yb(Fb), Vb.emit(IS.Flush), Hb.start()
          },
          pause(bb) {
            bb.timer.clear()
          },
          resetLastPlayedEvent: Br((bb => ({
            ...bb,
            lastPlayedEvent: null
          }))),
          startLive: Br({
            baselineTime: (bb, Lb) => (bb.timer.start(), "TO_LIVE" === Lb.type && Lb.payload.baselineTime ? Lb.payload.baselineTime : Date.now())
          }),
          addEvent: Br(((bb, Lb) => {
            const {
              baselineTime: Yb,
              timer: Vb,
              events: Hb
            } = bb;
            if ("ADD_EVENT" === Lb.type) {
              const {
                event: bb
              } = Lb.payload;
              Mr(bb, Yb);
              let Sb = Hb.length - 1;
              if (!Hb[Sb] || Hb[Sb].timestamp <= bb.timestamp) Hb.push(bb);
              else {
                let Lb = -1,
                  Qb = 0;
                for (; Qb <= Sb;) {
                  const Lb = Math.floor((Qb + Sb) / 2);
                  Hb[Lb].timestamp <= bb.timestamp ? Qb = Lb + 1 : Sb = Lb - 1
                } - 1 === Lb && (Lb = Qb), Hb.splice(Lb, 0, bb)
              }
              const rb = bb.timestamp < Yb,
                fb = Qb(bb, rb);
              rb ? fb() : Vb.isActive() && Vb.addAction({
                doAction: () => {
                  fb()
                },
                delay: bb.delay
              })
            }
            return {
              ...bb,
              events: Hb
            }
          }))
        }
      }))
    }
    const Ur = new Map;

    function Zr(bb, Lb) {
      let Qb = Ur.get(bb);
      return Qb || (Qb = new Map, Ur.set(bb, Qb)), Qb.has(Lb) || Qb.set(Lb, []), Qb.get(Lb)
    }

    function nr(bb, Lb, Qb) {
      return async Yb => {
        if (Yb && "object" === typeof Yb && "rr_type" in Yb) {
          if (Qb && (Qb.isUnchanged = !1), "ImageBitmap" === Yb.rr_type && "args" in Yb) {
            const Vb = await nr(bb, Lb, Qb)(Yb.args);
            return await createImageBitmap.apply(null, Vb)
          }
          if ("index" in Yb) {
            if (Qb || null === Lb) return Yb;
            const {
              rr_type: bb,
              index: Vb
            } = Yb;
            return Zr(Lb, bb)[Vb]
          }
          if ("args" in Yb) {
            const {
              rr_type: Vb,
              args: Hb
            } = Yb;
            return new(0, window[Vb])(...await Promise.all(Hb.map(nr(bb, Lb, Qb))))
          }
          if ("base64" in Yb) return function(bb) {
            var Lb, Qb, Yb, Vb, Hb, Sb = .75 * bb.length,
              rb = bb.length,
              fb = 0;
            "=" === bb[bb.length - 1] && (Sb--, "=" === bb[bb.length - 2] && Sb--);
            var mb = new ArrayBuffer(Sb),
              Ab = new Uint8Array(mb);
            for (Lb = 0; Lb < rb; Lb += 4) Qb = rr[bb.charCodeAt(Lb)], Yb = rr[bb.charCodeAt(Lb + 1)], Vb = rr[bb.charCodeAt(Lb + 2)], Hb = rr[bb.charCodeAt(Lb + 3)], Ab[fb++] = Qb << 2 | Yb >> 4, Ab[fb++] = (15 & Yb) << 4 | Vb >> 2, Ab[fb++] = (3 & Vb) << 6 | 63 & Hb;
            return mb
          }(Yb.base64);
          if ("src" in Yb) {
            const Lb = bb.get(Yb.src);
            if (Lb) return Lb;
            {
              const Lb = new Image;
              return Lb.src = Yb.src, bb.set(Yb.src, Lb), Lb
            }
          }
          if ("data" in Yb && "Blob" === Yb.rr_type) {
            const Vb = await Promise.all(Yb.data.map(nr(bb, Lb, Qb)));
            return new Blob(Vb, {
              type: Yb.type
            })
          }
        } else if (Array.isArray(Yb)) {
          return await Promise.all(Yb.map(nr(bb, Lb, Qb)))
        }
        return Yb
      }
    }
    const vr = ["WebGLActiveInfo", "WebGLBuffer", "WebGLFramebuffer", "WebGLProgram", "WebGLRenderbuffer", "WebGLShader", "WebGLShaderPrecisionFormat", "WebGLTexture", "WebGLUniformLocation", "WebGLVertexArrayObject"];
    async function Rr(bb) {
      let {
        mutation: Lb,
        target: Qb,
        type: Yb,
        imageMap: Vb,
        errorHandler: Hb
      } = bb;
      try {
        const bb = function(bb, Lb) {
          try {
            return Lb === oS.WebGL ? bb.getContext("webgl") || bb.getContext("experimental-webgl") : bb.getContext("webgl2")
          } catch (Qb) {
            return null
          }
        }(Qb, Yb);
        if (!bb) return;
        if (Lb.setter) return void(bb[Lb.property] = Lb.args[0]);
        const Hb = bb[Lb.property],
          Sb = await Promise.all(Lb.args.map(nr(Vb, bb)));
        ! function(bb, Lb) {
          if (!(null == Lb ? void 0 : Lb.constructor)) return;
          const {
            name: Qb
          } = Lb.constructor;
          if (!vr.includes(Qb)) return;
          const Yb = Zr(bb, Qb);
          Yb.includes(Lb) || Yb.push(Lb)
        }(bb, Hb.apply(bb, Sb))
      } catch (Sb) {
        Hb(Lb, Sb)
      }
    }
    async function dr(bb) {
      let {
        event: Lb,
        mutation: Qb,
        target: Yb,
        imageMap: Vb,
        canvasEventMap: Hb,
        errorHandler: Sb
      } = bb;
      try {
        const bb = Hb.get(Lb) || Qb,
          rb = "commands" in bb ? bb.commands : [bb];
        if ([oS.WebGL, oS.WebGL2].includes(Qb.type)) {
          for (let bb = 0; bb < rb.length; bb++) {
            const Lb = rb[bb];
            await Rr({
              mutation: Lb,
              type: Qb.type,
              target: Yb,
              imageMap: Vb,
              errorHandler: Sb
            })
          }
          return
        }
        await async function(bb) {
          let {
            event: Lb,
            mutations: Qb,
            target: Yb,
            imageMap: Vb,
            errorHandler: Hb
          } = bb;
          const Sb = Yb.getContext("2d");
          if (!Sb) return void Hb(Qb[0], new Error("Canvas context is null"));
          const rb = Qb.map((async bb => Promise.all(bb.args.map(nr(Vb, Sb)))));
          (await Promise.all(rb)).forEach(((bb, Yb) => {
            const rb = Qb[Yb];
            try {
              if (rb.setter) return void(Sb[rb.property] = rb.args[0]);
              const Qb = Sb[rb.property];
              "drawImage" === rb.property && "string" === typeof rb.args[0] ? (Vb.get(Lb), Qb.apply(Sb, rb.args)) : Qb.apply(Sb, bb)
            } catch (fb) {
              Hb(rb, fb)
            }
          }))
        }({
          event: Lb,
          mutations: rb,
          target: Yb,
          imageMap: Vb,
          errorHandler: Sb
        })
      } catch (rb) {
        Sb(Qb, rb)
      }
    }
    class bf {
      constructor(bb) {
        Hb(this, "mediaMap", new Map), Hb(this, "warn"), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "emitter"), Hb(this, "getCurrentTime"), Hb(this, "metadataCallbackMap", new Map), this.warn = bb.warn, this.service = bb.service, this.speedService = bb.speedService, this.emitter = bb.emitter, this.getCurrentTime = bb.getCurrentTime, this.emitter.on(IS.Start, this.start.bind(this)), this.emitter.on(IS.SkipStart, this.start.bind(this)), this.emitter.on(IS.Pause, this.pause.bind(this)), this.emitter.on(IS.Finish, this.pause.bind(this)), this.speedService.subscribe((() => {
          this.syncAllMediaElements()
        }))
      }
      syncAllMediaElements() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          pause: !1
        };
        this.mediaMap.forEach(((Lb, Qb) => {
          this.syncTargetWithState(Qb), bb.pause && Qb.pause()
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
      seekTo(bb) {
        let {
          time: Lb,
          target: Qb,
          mediaState: Yb
        } = bb;
        if (Yb.isPlaying) {
          const bb = (Lb - Yb.lastInteractionTimeOffset) / 1e3 * Yb.playbackRate,
            Vb = "duration" in Qb && Qb.duration;
          if (Number.isNaN(Vb)) return void this.waitForMetadata(Qb);
          let Hb = Yb.currentTimeAtLastInteraction + bb;
          Qb.loop && !1 !== Vb && (Hb %= Vb), Qb.currentTime = Hb
        } else Qb.pause(), Qb.currentTime = Yb.currentTimeAtLastInteraction
      }
      waitForMetadata(bb) {
        if (this.metadataCallbackMap.has(bb)) return;
        if (!("addEventListener" in bb)) return;
        const Lb = () => {
          this.metadataCallbackMap.delete(bb);
          const Lb = this.mediaMap.get(bb);
          Lb && this.seekTo({
            time: this.getCurrentTime(),
            target: bb,
            mediaState: Lb
          })
        };
        this.metadataCallbackMap.set(bb, Lb), bb.addEventListener("loadedmetadata", Lb, {
          once: !0
        })
      }
      getMediaStateFromMutation(bb) {
        let {
          target: Lb,
          timeOffset: Qb,
          mutation: Yb
        } = bb;
        const Vb = this.mediaMap.get(Lb),
          {
            type: Hb,
            playbackRate: Sb,
            currentTime: rb,
            muted: fb,
            volume: mb,
            loop: Ab
          } = Yb;
        return {
          isPlaying: Hb === jS.Play || Hb !== jS.Pause && ((null == Vb ? void 0 : Vb.isPlaying) || null !== Lb.getAttribute("autoplay")),
          currentTimeAtLastInteraction: rb ?? (null == Vb ? void 0 : Vb.currentTimeAtLastInteraction) ?? 0,
          lastInteractionTimeOffset: Qb,
          playbackRate: Sb ?? (null == Vb ? void 0 : Vb.playbackRate) ?? 1,
          volume: mb ?? (null == Vb ? void 0 : Vb.volume) ?? 1,
          muted: fb ?? (null == Vb ? void 0 : Vb.muted) ?? null === Lb.getAttribute("muted"),
          loop: Ab ?? (null == Vb ? void 0 : Vb.loop) ?? null === Lb.getAttribute("loop")
        }
      }
      syncTargetWithState(bb) {
        const Lb = this.mediaMap.get(bb);
        if (!Lb) return;
        const {
          muted: Qb,
          loop: Yb,
          volume: Vb,
          isPlaying: Hb
        } = Lb, Sb = this.service.state.matches("paused"), rb = Lb.playbackRate * this.speedService.state.context.timer.speed;
        try {
          this.seekTo({
            time: this.getCurrentTime(),
            target: bb,
            mediaState: Lb
          }), bb.volume !== Vb && (bb.volume = Vb), bb.muted = Qb, bb.loop = Yb, bb.playbackRate !== rb && (bb.playbackRate = rb), Hb && !Sb ? bb.play() : bb.pause()
        } catch (fb) {
          this.warn(`Failed to replay media interactions: ${fb.message||fb}`)
        }
      }
      addMediaElements(bb, Lb, Qb) {
        if (!["AUDIO", "VIDEO"].includes(bb.nodeName)) return;
        const Yb = bb,
          Vb = Qb.getMeta(Yb);
        if (!Vb || !("attributes" in Vb)) return;
        const Hb = this.service.state.matches("paused"),
          Sb = Vb.attributes;
        let rb = !1;
        rb = Sb.rr_mediaState ? "played" === Sb.rr_mediaState : null !== Yb.getAttribute("autoplay"), rb && Hb && Yb.pause();
        let fb = 1;
        "number" === typeof Sb.rr_mediaPlaybackRate && (fb = Sb.rr_mediaPlaybackRate);
        let mb = !1;
        mb = "boolean" === typeof Sb.rr_mediaMuted ? Sb.rr_mediaMuted : null !== Yb.getAttribute("muted");
        let Ab = !1;
        Ab = "boolean" === typeof Sb.rr_mediaLoop ? Sb.rr_mediaLoop : null !== Yb.getAttribute("loop");
        let Fb = 1;
        "number" === typeof Sb.rr_mediaVolume && (Fb = Sb.rr_mediaVolume);
        let wb = 0;
        "number" === typeof Sb.rr_mediaCurrentTime && (wb = Sb.rr_mediaCurrentTime), this.mediaMap.set(Yb, {
          isPlaying: rb,
          currentTimeAtLastInteraction: wb,
          lastInteractionTimeOffset: Lb,
          playbackRate: fb,
          volume: Fb,
          muted: mb,
          loop: Ab
        }), this.syncTargetWithState(Yb)
      }
      mediaMutation(bb) {
        let {
          target: Lb,
          timeOffset: Qb,
          mutation: Yb
        } = bb;
        this.mediaMap.set(Lb, this.getMediaStateFromMutation({
          target: Lb,
          timeOffset: Qb,
          mutation: Yb
        })), this.syncTargetWithState(Lb)
      }
      isSupportedMediaElement(bb) {
        return ["AUDIO", "VIDEO"].includes(bb.nodeName)
      }
      reset() {
        this.mediaMap.clear()
      }
    }

    function Lf(bb, Lb) {
      if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
      const Qb = bb,
        Yb = Qb.open,
        Vb = Yb && Qb.matches("dialog:modal"),
        Hb = Qb.getAttribute("rr_open_mode"),
        Sb = "string" === typeof(null == Lb ? void 0 : Lb.attributes.open) || "string" === typeof Qb.getAttribute("open"),
        rb = "modal" === Hb;
      Yb && !(Vb && "non-modal" === Hb || !Vb && rb) || (Qb.isConnected ? (Yb && Qb.close(), Sb && (rb ? Qb.showModal() : Qb.show())) : console.warn("dialog is not attached to the dom", Qb))
    }

    function Qf(bb, Lb) {
      if ("DIALOG" !== bb.nodeName || bb instanceof bH) return;
      const Qb = bb;
      Qb.isConnected ? null === Lb.attributes.open && (Qb.removeAttribute("open"), Qb.removeAttribute("rr_open_mode")) : console.warn("dialog is not attached to the dom", Qb)
    }
    const Yf = function(bb) {
        return {
          all: bb = bb || new Map,
          on: function(Lb, Qb) {
            var Yb = bb.get(Lb);
            Yb ? Yb.push(Qb) : bb.set(Lb, [Qb])
          },
          off: function(Lb, Qb) {
            var Yb = bb.get(Lb);
            Yb && (Qb ? Yb.splice(Yb.indexOf(Qb) >>> 0, 1) : bb.set(Lb, []))
          },
          emit: function(Lb, Qb) {
            var Yb = bb.get(Lb);
            Yb && Yb.slice().map((function(bb) {
              bb(Qb)
            })), (Yb = bb.get("*")) && Yb.slice().map((function(bb) {
              bb(Lb, Qb)
            }))
          }
        }
      },
      Vf = "[replayer]",
      Hf = {
        duration: 500,
        lineCap: "round",
        lineWidth: 3,
        strokeStyle: "red"
      };

    function Sf(bb) {
      return bb.type == eS.IncrementalSnapshot && (bb.data.source == KS.TouchMove || bb.data.source == KS.MouseInteraction && bb.data.type == pS.TouchStart)
    }
    class rf {
      constructor(bb, Lb) {
        var Qb = this;
        if (Hb(this, "wrapper"), Hb(this, "iframe"), Hb(this, "UNSAFE_replayCanvas", !1), Hb(this, "service"), Hb(this, "speedService"), Hb(this, "config"), Hb(this, "usingVirtualDom", !1), Hb(this, "virtualDom", new xH), Hb(this, "mouse"), Hb(this, "mouseTail", null), Hb(this, "tailPositions", []), Hb(this, "emitter", Yf()), Hb(this, "nextUserInteractionEvent"), Hb(this, "legacy_missingNodeRetryMap", {}), Hb(this, "cache", vQ()), Hb(this, "imageMap", new Map), Hb(this, "canvasEventMap", new Map), Hb(this, "mirror", Jb()), Hb(this, "styleMirror", new xS), Hb(this, "mediaManager"), Hb(this, "firstFullSnapshot", null), Hb(this, "newDocumentQueue", []), Hb(this, "mousePos", null), Hb(this, "touchActive", null), Hb(this, "lastMouseDownEvent", null), Hb(this, "lastHoveredRootNode"), Hb(this, "lastSelectionData", null), Hb(this, "constructedStyleMutations", []), Hb(this, "adoptedStyleSheets", []), Hb(this, "handleResize", (bb => {
            this.iframe.style.display = "inherit";
            for (const Lb of [this.mouseTail, this.iframe]) Lb && (Lb.setAttribute("width", String(bb.width)), Lb.setAttribute("height", String(bb.height)))
          })), Hb(this, "applyEventsSynchronously", (bb => {
            for (const Lb of bb) {
              switch (Lb.type) {
                case eS.DomContentLoaded:
                case eS.Load:
                  continue;
                case eS.FullSnapshot:
                case eS.Meta:
                case eS.Plugin:
                case eS.IncrementalSnapshot:
              }
              this.getCastFn(Lb, !0)()
            }
          })), Hb(this, "getCastFn", (function(bb) {
            let Lb, Yb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            switch (bb.type) {
              case eS.DomContentLoaded:
              case eS.Load:
                break;
              case eS.Custom:
                Lb = () => {
                  Qb.emitter.emit(IS.CustomEvent, bb)
                };
                break;
              case eS.Meta:
                Lb = () => Qb.emitter.emit(IS.Resize, {
                  width: bb.data.width,
                  height: bb.data.height
                });
                break;
              case eS.FullSnapshot:
                Lb = () => {
                  var Lb;
                  if (Qb.firstFullSnapshot) {
                    if (Qb.firstFullSnapshot === bb) return void(Qb.firstFullSnapshot = !0)
                  } else Qb.firstFullSnapshot = !0;
                  Qb.mediaManager.reset(), Qb.styleMirror.reset(), Qb.rebuildFullSnapshot(bb, Yb), null == (Lb = Qb.iframe.contentWindow) || Lb.scrollTo(bb.data.initialOffset)
                };
                break;
              case eS.IncrementalSnapshot:
                Lb = () => {
                  if (Qb.applyIncremental(bb, Yb), !Yb && (bb === Qb.nextUserInteractionEvent && (Qb.nextUserInteractionEvent = null, Qb.backToNormal()), Qb.config.skipInactive && !Qb.nextUserInteractionEvent)) {
                    for (const Lb of Qb.service.state.context.events)
                      if (!(Lb.timestamp <= bb.timestamp) && Qb.isUserInteraction(Lb)) {
                        Lb.delay - bb.delay > Qb.config.inactivePeriodThreshold * Qb.speedService.state.context.timer.speed && (Qb.nextUserInteractionEvent = Lb);
                        break
                      } if (Qb.nextUserInteractionEvent) {
                      const Lb = Qb.nextUserInteractionEvent.delay - bb.delay,
                        Yb = {
                          speed: Math.min(Math.round(Lb / 5e3), Qb.config.maxSpeed)
                        };
                      Qb.speedService.send({
                        type: "FAST_FORWARD",
                        payload: Yb
                      }), Qb.emitter.emit(IS.SkipStart, Yb)
                    }
                  }
                }
            }
            return () => {
              Lb && Lb();
              for (const Lb of Qb.config.plugins || []) Lb.handler && Lb.handler(bb, Yb, {
                replayer: Qb
              });
              Qb.service.send({
                type: "CAST_EVENT",
                payload: {
                  event: bb
                }
              });
              const Vb = Qb.service.state.context.events.length - 1;
              if (!Qb.config.liveMode && bb === Qb.service.state.context.events[Vb]) {
                const Lb = () => {
                  Vb < Qb.service.state.context.events.length - 1 || (Qb.backToNormal(), Qb.service.send("END"), Qb.emitter.emit(IS.Finish))
                };
                let Yb = 50;
                bb.type === eS.IncrementalSnapshot && bb.data.source === KS.MouseMove && bb.data.positions.length && (Yb += Math.max(0, -bb.data.positions[0].timeOffset)), setTimeout(Lb, Yb)
              }
              Qb.emitter.emit(IS.EventCast, bb)
            }
          })), !(null == Lb ? void 0 : Lb.liveMode) && bb.length < 2) throw new Error("Replayer need at least 2 events.");
        const Yb = {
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
          mouseTail: Hf,
          useVirtualDom: !0,
          logger: console
        };
        this.config = Object.assign({}, Yb, Lb), this.handleResize = this.handleResize.bind(this), this.getCastFn = this.getCastFn.bind(this), this.applyEventsSynchronously = this.applyEventsSynchronously.bind(this), this.emitter.on(IS.Resize, this.handleResize), this.setupDom();
        for (const Hb of this.config.plugins || []) Hb.getMirror && Hb.getMirror({
          nodeMirror: this.mirror
        });
        this.emitter.on(IS.Flush, (() => {
          if (this.usingVirtualDom) {
            const Qb = {
              mirror: this.mirror,
              applyCanvas: (bb, Lb, Qb) => {
                dr({
                  event: bb,
                  mutation: Lb,
                  target: Qb,
                  imageMap: this.imageMap,
                  canvasEventMap: this.canvasEventMap,
                  errorHandler: this.warnCanvasMutationFailed.bind(this)
                })
              },
              applyInput: this.applyInput.bind(this),
              applyScroll: this.applyScroll.bind(this),
              applyStyleSheetMutation: (bb, Lb) => {
                bb.source === KS.StyleSheetRule ? this.applyStyleSheetRule(bb, Lb) : bb.source === KS.StyleDeclaration && this.applyStyleDeclaration(bb, Lb)
              },
              afterAppend: (bb, Lb) => {
                for (const Qb of this.config.plugins || []) Qb.onBuild && Qb.onBuild(bb, {
                  id: Lb,
                  replayer: this
                })
              }
            };
            if (this.iframe.contentDocument) try {
              iH(this.iframe.contentDocument, this.virtualDom, Qb, this.virtualDom.mirror)
            } catch (bb) {
              this.warn(bb)
            }
            if (this.virtualDom.destroyTree(), this.usingVirtualDom = !1, Object.keys(this.legacy_missingNodeRetryMap).length)
              for (const bb in this.legacy_missingNodeRetryMap) try {
                const Lb = this.legacy_missingNodeRetryMap[bb],
                  Yb = lH(Lb.node, this.mirror, this.virtualDom.mirror);
                iH(Yb, Lb.node, Qb, this.virtualDom.mirror), Lb.node = Yb
              } catch (Lb) {
                this.warn(Lb)
              }
            this.constructedStyleMutations.forEach((bb => {
              this.applyStyleSheetMutation(bb)
            })), this.constructedStyleMutations = [], this.adoptedStyleSheets.forEach((bb => {
              this.applyAdoptedStyleSheet(bb)
            })), this.adoptedStyleSheets = []
          }
          if (this.mousePos && (this.moveAndHover(this.mousePos.x, this.mousePos.y, this.mousePos.id, !0, this.mousePos.debugData), this.mousePos = null), !0 === this.touchActive ? this.mouse.classList.add("touch-active") : !1 === this.touchActive && this.mouse.classList.remove("touch-active"), this.touchActive = null, this.lastMouseDownEvent) {
            const [bb, Lb] = this.lastMouseDownEvent;
            bb.dispatchEvent(Lb)
          }
          this.lastMouseDownEvent = null, this.lastSelectionData && (this.applySelection(this.lastSelectionData), this.lastSelectionData = null)
        })), this.emitter.on(IS.PlayBack, (() => {
          this.firstFullSnapshot = null, this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset()
        }));
        const Vb = new pr([], {
          speed: this.config.speed
        });
        this.service = Dr({
          events: bb.map((bb => Lb && Lb.unpackFn ? Lb.unpackFn(bb) : bb)).sort(((bb, Lb) => bb.timestamp - Lb.timestamp)),
          timer: Vb,
          timeOffset: 0,
          baselineTime: 0,
          lastPlayedEvent: null
        }, {
          getCastFn: this.getCastFn,
          applyEventsSynchronously: this.applyEventsSynchronously,
          emitter: this.emitter
        }), this.service.start(), this.service.subscribe((bb => {
          this.emitter.emit(IS.StateChange, {
            player: bb
          })
        })), this.speedService = Wr(cr({
          id: "speed",
          context: {
            normalSpeed: -1,
            timer: Vb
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
            setSpeed: (bb, Lb) => {
              "payload" in Lb && bb.timer.setSpeed(Lb.payload.speed)
            },
            recordSpeed: Br({
              normalSpeed: bb => bb.timer.speed
            }),
            restoreSpeed: bb => {
              bb.timer.setSpeed(bb.normalSpeed)
            }
          }
        })), this.speedService.start(), this.speedService.subscribe((bb => {
          this.emitter.emit(IS.StateChange, {
            speed: bb
          })
        })), this.mediaManager = new bf({
          warn: this.warn.bind(this),
          service: this.service,
          speedService: this.speedService,
          emitter: this.emitter,
          getCurrentTime: this.getCurrentTime.bind(this)
        });
        const Sb = this.service.state.context.events.find((bb => bb.type === eS.Meta)),
          rb = this.service.state.context.events.find((bb => bb.type === eS.FullSnapshot));
        if (Sb) {
          const {
            width: bb,
            height: Lb
          } = Sb.data;
          setTimeout((() => {
            this.emitter.emit(IS.Resize, {
              width: bb,
              height: Lb
            })
          }), 0)
        }
        rb && setTimeout((() => {
          var bb;
          this.firstFullSnapshot || (this.firstFullSnapshot = rb, this.rebuildFullSnapshot(rb), null == (bb = this.iframe.contentWindow) || bb.scrollTo(rb.data.initialOffset))
        }), 1), this.service.state.context.events.find(Sf) && this.mouse.classList.add("touch-device")
      }
      get timer() {
        return this.service.state.context.timer
      }
      on(bb, Lb) {
        return this.emitter.on(bb, Lb), this
      }
      off(bb, Lb) {
        return this.emitter.off(bb, Lb), this
      }
      setConfig(bb) {
        Object.keys(bb).forEach((Lb => {
          bb[Lb], this.config[Lb] = bb[Lb]
        })), this.config.skipInactive || this.backToNormal(), "undefined" !== typeof bb.speed && this.speedService.send({
          type: "SET_SPEED",
          payload: {
            speed: bb.speed
          }
        }), "undefined" !== typeof bb.mouseTail && (!1 === bb.mouseTail ? this.mouseTail && (this.mouseTail.style.display = "none") : (this.mouseTail || (this.mouseTail = document.createElement("canvas"), this.mouseTail.width = Number.parseFloat(this.iframe.width), this.mouseTail.height = Number.parseFloat(this.iframe.height), this.mouseTail.classList.add("replayer-mouse-tail"), this.wrapper.insertBefore(this.mouseTail, this.iframe)), this.mouseTail.style.display = "inherit"))
      }
      getMetaData() {
        const bb = this.service.state.context.events[0],
          Lb = this.service.state.context.events[this.service.state.context.events.length - 1];
        return {
          startTime: bb.timestamp,
          endTime: Lb.timestamp,
          totalTime: Lb.timestamp - bb.timestamp
        }
      }
      getCurrentTime() {
        return this.config.liveMode && this.timer.updateLiveTime(), this.timer.timeOffset + this.getTimeOffset()
      }
      getTimeOffset() {
        const {
          baselineTime: bb,
          events: Lb
        } = this.service.state.context;
        return bb - Lb[0].timestamp
      }
      getMirror() {
        return this.mirror
      }
      play() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        var Lb, Qb;
        this.service.state.matches("paused") || this.service.send({
          type: "PAUSE"
        }), this.service.send({
          type: "PLAY",
          payload: {
            timeOffset: bb
          }
        }), null == (Qb = null == (Lb = this.iframe.contentDocument) ? void 0 : Lb.getElementsByTagName("html")[0]) || Qb.classList.remove("rrweb-paused"), this.emitter.emit(IS.Start)
      }
      pause(bb) {
        var Lb, Qb;
        void 0 === bb && this.service.state.matches("playing") && this.service.send({
          type: "PAUSE"
        }), "number" === typeof bb && (this.play(bb), this.service.send({
          type: "PAUSE"
        })), null == (Qb = null == (Lb = this.iframe.contentDocument) ? void 0 : Lb.getElementsByTagName("html")[0]) || Qb.classList.add("rrweb-paused"), this.emitter.emit(IS.Pause)
      }
      resume() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.warn("The 'resume' was deprecated in 1.0. Please use 'play' method which has the same interface."), this.play(bb), this.emitter.emit(IS.Resume)
      }
      destroy() {
        this.pause(), this.mirror.reset(), this.styleMirror.reset(), this.mediaManager.reset(), this.config.root.removeChild(this.wrapper), this.emitter.emit(IS.Destroy)
      }
      startLive(bb) {
        this.service.send({
          type: "TO_LIVE",
          payload: {
            baselineTime: bb
          }
        })
      }
      addEvent(bb) {
        const Lb = this.config.unpackFn ? this.config.unpackFn(bb) : bb;
        Sf(Lb) && this.mouse.classList.add("touch-device"), Promise.resolve().then((() => this.service.send({
          type: "ADD_EVENT",
          payload: {
            event: Lb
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
        this.cache = vQ()
      }
      setupDom() {
        this.wrapper = document.createElement("div"), this.wrapper.classList.add("replayer-wrapper"), this.config.root.appendChild(this.wrapper), this.mouse = document.createElement("div"), this.mouse.classList.add("replayer-mouse"), this.wrapper.appendChild(this.mouse), !1 !== this.config.mouseTail && (this.mouseTail = document.createElement("canvas"), this.mouseTail.classList.add("replayer-mouse-tail"), this.mouseTail.style.display = "inherit", this.wrapper.appendChild(this.mouseTail)), this.config.UNSAFE_replayCanvas ? (this.iframe = document.createElement("iframe"), this.iframe.setAttribute("sandbox", "allow-same-origin allow-scripts"), this.wrapper.appendChild(this.iframe), this.UNSAFE_replayCanvas = !0) : (this.iframe = function(bb) {
          var Lb;
          if (!bb.root.isConnected) throw new Error(RQ);
          const Qb = bb.root.ownerDocument.createElement("iframe");
          for (const [Vb, Hb] of Object.entries(bb.iframeAttributes || {})) "sandbox" !== Vb && Qb.setAttribute(Vb, Hb);
          Qb.setAttribute("sandbox", "allow-same-origin"), bb.root.appendChild(Qb);
          const Yb = Qb.contentDocument;
          if (!Yb || !Qb.contentWindow) throw null == (Lb = Qb.parentNode) || Lb.removeChild(Qb), new Error(RQ);
          return dQ.add(Yb), Qb
        }({
          root: this.wrapper
        }), this.UNSAFE_replayCanvas = !1), this.iframe.style.display = "none", this.disableInteract(), this.iframe.contentWindow && this.iframe.contentDocument && (Kr(this.iframe.contentWindow, this.iframe.contentDocument), wS(this.iframe.contentWindow))
      }
      rebuildFullSnapshot(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
        Object.keys(this.legacy_missingNodeRetryMap).length && this.warn("Found unresolved missing node map", this.legacy_missingNodeRetryMap), this.legacy_missingNodeRetryMap = {};
        const Qb = [],
          Yb = new Set,
          Vb = (Lb, Vb) => {
            if ("DIALOG" === Lb.nodeName && Yb.add(Lb), this.collectIframeAndAttachDocument(Qb, Lb), this.mediaManager.isSupportedMediaElement(Lb)) {
              const {
                events: Qb
              } = this.service.state.context;
              this.mediaManager.addMediaElements(Lb, bb.timestamp - Qb[0].timestamp, this.mirror)
            }
            for (const bb of this.config.plugins || []) bb.onBuild && bb.onBuild(Lb, {
              id: Vb,
              replayer: this
            })
          };
        this.usingVirtualDom && (this.virtualDom.destroyTree(), this.usingVirtualDom = !1), this.mirror.reset(), VY(bb.data.node, {
          doc: this.iframe.contentDocument,
          afterAppend: Vb,
          cache: this.cache,
          mirror: this.mirror,
          UNSAFE_allowUnprotectedRebuild: this.UNSAFE_replayCanvas
        }), Vb(this.iframe.contentDocument, bb.data.node.id);
        for (const {
            mutationInQueue: rb,
            builtNode: fb
          }
          of Qb) this.attachDocumentToIframe(rb, fb), this.newDocumentQueue = this.newDocumentQueue.filter((bb => bb !== rb));
        const {
          documentElement: Hb,
          head: Sb
        } = this.iframe.contentDocument;
        this.insertStyleRules(Hb, Sb), Yb.forEach((bb => Lf(bb))), this.service.state.matches("playing") || this.iframe.contentDocument.getElementsByTagName("html")[0].classList.add("rrweb-paused"), this.emitter.emit(IS.FullsnapshotRebuilded, bb), Lb || this.waitForStylesheetLoad(), this.config.UNSAFE_replayCanvas && this.preloadAllImages()
      }
      insertStyleRules(bb, Lb) {
        var Qb;
        const Yb = (Vb = this.config.blockClass, [`.${Vb} { background: currentColor }`, "noscript { display: none !important; }"]).concat(this.config.insertStyleRules);
        var Vb;
        if (this.config.pauseAnimation && Yb.push("html.rrweb-paused *, html.rrweb-paused *:before, html.rrweb-paused *:after { animation-play-state: paused !important; }"), Yb.length)
          if (this.usingVirtualDom) {
            const Qb = this.virtualDom.createElement("style");
            this.virtualDom.mirror.add(Qb, BH(Qb, this.virtualDom.unserializedId)), bb.insertBefore(Qb, Lb), Qb.rules.push({
              source: KS.StyleSheetRule,
              adds: Yb.map(((bb, Lb) => ({
                rule: bb,
                index: Lb
              })))
            })
          } else {
            const Vb = document.createElement("style");
            bb.insertBefore(Vb, Lb);
            for (let bb = 0; bb < Yb.length; bb++) null == (Qb = Vb.sheet) || Qb.insertRule(Yb[bb], bb)
          }
      }
      attachDocumentToIframe(bb, Lb) {
        const Qb = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror,
          Yb = [],
          Vb = new Set,
          Hb = (bb, Hb) => {
            "DIALOG" === bb.nodeName && Vb.add(bb), this.collectIframeAndAttachDocument(Yb, bb);
            const Sb = Qb.getMeta(bb);
            if ((null == Sb ? void 0 : Sb.type) === ES.Element && "HTML" === (null == Sb ? void 0 : Sb.tagName.toUpperCase())) {
              const {
                documentElement: bb,
                head: Qb
              } = Lb.contentDocument;
              this.insertStyleRules(bb, Qb)
            }
            if (!this.usingVirtualDom)
              for (const Lb of this.config.plugins || []) Lb.onBuild && Lb.onBuild(bb, {
                id: Hb,
                replayer: this
              })
          };
        YY(bb.node, {
          doc: Lb.contentDocument,
          mirror: Qb,
          hackCss: !0,
          skipChild: !1,
          afterAppend: Hb,
          cache: this.cache
        }), Hb(Lb.contentDocument, bb.node.id);
        for (const {
            mutationInQueue: Sb,
            builtNode: rb
          }
          of Yb) this.attachDocumentToIframe(Sb, rb), this.newDocumentQueue = this.newDocumentQueue.filter((bb => bb !== Sb));
        Vb.forEach((bb => Lf(bb)))
      }
      collectIframeAndAttachDocument(bb, Lb) {
        if (TS(Lb, this.mirror)) {
          const Qb = this.newDocumentQueue.find((bb => bb.parentId === this.mirror.getId(Lb)));
          Qb && bb.push({
            mutationInQueue: Qb,
            builtNode: Lb
          })
        }
      }
      waitForStylesheetLoad() {
        var bb;
        const Lb = null == (bb = this.iframe.contentDocument) ? void 0 : bb.head;
        if (Lb) {
          const bb = new Set;
          let Qb, Yb = this.service.state;
          const Vb = () => {
            Yb = this.service.state
          };
          this.emitter.on(IS.Start, Vb), this.emitter.on(IS.Pause, Vb);
          const Hb = () => {
            this.emitter.off(IS.Start, Vb), this.emitter.off(IS.Pause, Vb)
          };
          Lb.querySelectorAll('link[rel="stylesheet"]').forEach((Lb => {
            Lb.sheet || (bb.add(Lb), Lb.addEventListener("load", (() => {
              bb.delete(Lb), 0 === bb.size && -1 !== Qb && (Yb.matches("playing") && this.play(this.getCurrentTime()), this.emitter.emit(IS.LoadStylesheetEnd), Qb && clearTimeout(Qb), Hb())
            })))
          })), bb.size > 0 && (this.service.send({
            type: "PAUSE"
          }), this.emitter.emit(IS.LoadStylesheetStart), Qb = setTimeout((() => {
            Yb.matches("playing") && this.play(this.getCurrentTime()), Qb = -1, Hb()
          }), this.config.loadTimeout))
        }
      }
      async preloadAllImages() {
        const bb = [];
        for (const Lb of this.service.state.context.events)
          if (Lb.type === eS.IncrementalSnapshot && Lb.data.source === KS.CanvasMutation) {
            bb.push(this.deserializeAndPreloadCanvasEvents(Lb.data, Lb));
            ("commands" in Lb.data ? Lb.data.commands : [Lb.data]).forEach((bb => {
              this.preloadImages(bb, Lb)
            }))
          } return Promise.all(bb)
      }
      preloadImages(bb, Lb) {
        if ("drawImage" === bb.property && "string" === typeof bb.args[0] && !this.imageMap.has(Lb)) {
          const bb = document.createElement("canvas"),
            Lb = bb.getContext("2d"),
            Qb = null == Lb ? void 0 : Lb.createImageData(bb.width, bb.height);
          null == Lb || Lb.putImageData(Qb, 0, 0)
        }
      }
      async deserializeAndPreloadCanvasEvents(bb, Lb) {
        if (!this.canvasEventMap.has(Lb)) {
          const Qb = {
            isUnchanged: !0
          };
          if ("commands" in bb) {
            const Yb = await Promise.all(bb.commands.map((async bb => {
              const Lb = await Promise.all(bb.args.map(nr(this.imageMap, null, Qb)));
              return {
                ...bb,
                args: Lb
              }
            })));
            !1 === Qb.isUnchanged && this.canvasEventMap.set(Lb, {
              ...bb,
              commands: Yb
            })
          } else {
            const Yb = await Promise.all(bb.args.map(nr(this.imageMap, null, Qb)));
            !1 === Qb.isUnchanged && this.canvasEventMap.set(Lb, {
              ...bb,
              args: Yb
            })
          }
        }
      }
      applyIncremental(bb, Lb) {
        var Qb, Yb, Vb;
        const {
          data: Hb
        } = bb;
        switch (Hb.source) {
          case KS.Mutation:
            try {
              this.applyMutation(Hb, Lb)
            } catch (Sb) {
              this.warn(`Exception in mutation ${Sb.message||Sb}`, Hb)
            }
            break;
          case KS.Drag:
          case KS.TouchMove:
          case KS.MouseMove:
            if (Lb) {
              const bb = Hb.positions[Hb.positions.length - 1];
              this.mousePos = {
                x: bb.x,
                y: bb.y,
                id: bb.id,
                debugData: Hb
              }
            } else Hb.positions.forEach((Qb => {
              const Yb = {
                doAction: () => {
                  this.moveAndHover(Qb.x, Qb.y, Qb.id, Lb, Hb)
                },
                delay: Qb.timeOffset + bb.timestamp - this.service.state.context.baselineTime
              };
              this.timer.addAction(Yb)
            })), this.timer.addAction({
              doAction() {},
              delay: bb.delay - (null == (Qb = Hb.positions[0]) ? void 0 : Qb.timeOffset)
            });
            break;
          case KS.MouseInteraction: {
            if (-1 === Hb.id) break;
            const bb = new Event(Kb(pS[Hb.type])),
              Qb = this.mirror.RSb(Hb.id);
            if (!Qb) return this.debugNodeNotFound(Hb, Hb.id);
            this.emitter.emit(IS.MouseInteraction, {
              type: Hb.type,
              target: Qb
            });
            const {
              triggerFocus: Yb
            } = this.config;
            switch (Hb.type) {
              case pS.Blur:
                "blur" in Qb && Qb.blur();
                break;
              case pS.Focus:
                Yb && Qb.focus && Qb.focus({
                  preventScroll: !0
                });
                break;
              case pS.Click:
              case pS.TouchStart:
              case pS.TouchEnd:
              case pS.MouseDown:
              case pS.MouseUp:
                Lb ? (Hb.type === pS.TouchStart ? this.touchActive = !0 : Hb.type === pS.TouchEnd && (this.touchActive = !1), Hb.type === pS.MouseDown ? this.lastMouseDownEvent = [Qb, bb] : Hb.type === pS.MouseUp && (this.lastMouseDownEvent = null), this.mousePos = {
                  x: Hb.x || 0,
                  y: Hb.y || 0,
                  id: Hb.id,
                  debugData: Hb
                }) : (Hb.type === pS.TouchStart && (this.tailPositions.length = 0), this.moveAndHover(Hb.x || 0, Hb.y || 0, Hb.id, Lb, Hb), Hb.type === pS.Click ? (this.mouse.classList.remove("active"), this.mouse.offsetWidth, this.mouse.classList.add("active")) : Hb.type === pS.TouchStart ? (this.mouse.offsetWidth, this.mouse.classList.add("touch-active")) : Hb.type === pS.TouchEnd ? this.mouse.classList.remove("touch-active") : Qb.dispatchEvent(bb));
                break;
              case pS.TouchCancel:
                Lb ? this.touchActive = !1 : this.mouse.classList.remove("touch-active");
                break;
              default:
                Qb.dispatchEvent(bb)
            }
            break
          }
          case KS.Scroll:
            if (-1 === Hb.id) break;
            if (this.usingVirtualDom) {
              const bb = this.virtualDom.mirror.RSb(Hb.id);
              if (!bb) return this.debugNodeNotFound(Hb, Hb.id);
              bb.scrollData = Hb;
              break
            }
            this.applyScroll(Hb, Lb);
            break;
          case KS.ViewportResize:
            this.emitter.emit(IS.Resize, {
              width: Hb.width,
              height: Hb.height
            });
            break;
          case KS.Input:
            if (-1 === Hb.id) break;
            if (this.usingVirtualDom) {
              const bb = this.virtualDom.mirror.RSb(Hb.id);
              if (!bb) return this.debugNodeNotFound(Hb, Hb.id);
              bb.inputData = Hb;
              break
            }
            this.applyInput(Hb);
            break;
          case KS.MediaInteraction: {
            const Lb = this.usingVirtualDom ? this.virtualDom.mirror.RSb(Hb.id) : this.mirror.RSb(Hb.id);
            if (!Lb) return this.debugNodeNotFound(Hb, Hb.id);
            const Qb = Lb,
              {
                events: Yb
              } = this.service.state.context;
            this.mediaManager.mediaMutation({
              target: Qb,
              timeOffset: bb.timestamp - Yb[0].timestamp,
              mutation: Hb
            });
            break
          }
          case KS.StyleSheetRule:
          case KS.StyleDeclaration:
            this.usingVirtualDom ? Hb.styleId ? this.constructedStyleMutations.push(Hb) : Hb.id && (null == (Yb = this.virtualDom.mirror.RSb(Hb.id)) || Yb.rules.push(Hb)) : this.applyStyleSheetMutation(Hb);
            break;
          case KS.CanvasMutation:
            if (!this.config.UNSAFE_replayCanvas) return;
            if (this.usingVirtualDom) {
              const Lb = this.virtualDom.mirror.RSb(Hb.id);
              if (!Lb) return this.debugNodeNotFound(Hb, Hb.id);
              Lb.canvasMutations.push({
                event: bb,
                mutation: Hb
              })
            } else {
              const Lb = this.mirror.RSb(Hb.id);
              if (!Lb) return this.debugNodeNotFound(Hb, Hb.id);
              dr({
                event: bb,
                mutation: Hb,
                target: Lb,
                imageMap: this.imageMap,
                canvasEventMap: this.canvasEventMap,
                errorHandler: this.warnCanvasMutationFailed.bind(this)
              })
            }
            break;
          case KS.Font:
            try {
              const bb = new FontFace(Hb.family, Hb.buffer ? new Uint8Array(JSON.parse(Hb.fontSource)) : Hb.fontSource, Hb.descriptors);
              null == (Vb = this.iframe.contentDocument) || Vb.fonts.add(bb)
            } catch (Sb) {
              this.warn(Sb)
            }
            break;
          case KS.Selection:
            if (Lb) {
              this.lastSelectionData = Hb;
              break
            }
            this.applySelection(Hb);
            break;
          case KS.AdoptedStyleSheet:
            this.usingVirtualDom ? this.adoptedStyleSheets.push(Hb) : this.applyAdoptedStyleSheet(Hb)
        }
      }
      applyMutation(bb, Lb) {
        if (this.config.useVirtualDom && !this.usingVirtualDom && Lb && (this.usingVirtualDom = !0, EH(this.iframe.contentDocument, this.mirror, this.virtualDom), Object.keys(this.legacy_missingNodeRetryMap).length))
          for (const fb in this.legacy_missingNodeRetryMap) try {
            const bb = this.legacy_missingNodeRetryMap[fb],
              Lb = IH(bb.node, this.virtualDom, this.mirror);
            Lb && (bb.node = Lb)
          } catch (rb) {
            this.warn(rb)
          }
        const Qb = this.usingVirtualDom ? this.virtualDom.mirror : this.mirror;
        bb.removes = bb.removes.filter((Lb => !!Qb.RSb(Lb.id) || (this.warnNodeNotFound(bb, Lb.id), !1))), bb.removes.forEach((Lb => {
          var Yb;
          const Vb = Qb.RSb(Lb.id);
          if (!Vb) return;
          let Hb = Qb.RSb(Lb.parentId);
          if (!Hb) return this.warnNodeNotFound(bb, Lb.parentId);
          if (Lb.isShadow && aS(Hb) && (Hb = Hb.shadowRoot), Qb.removeNodeFromMap(Vb), Hb) try {
            Hb.removeChild(Vb), this.usingVirtualDom && "#text" === Vb.nodeName && "STYLE" === Hb.nodeName && (null == (Yb = Hb.rules) ? void 0 : Yb.length) > 0 && (Hb.rules = [])
          } catch (rb) {
            if (!(rb instanceof DOMException)) throw rb;
            this.warn("parent could not remove child in mutation", Hb, Vb, bb)
          }
        }));
        const Yb = {
            ...this.legacy_missingNodeRetryMap
          },
          Vb = [],
          Hb = bb => {
            var Lb, Hb;
            if (!this.iframe.contentDocument) return this.warn("Looks like your replayer has been destroyed.");
            let Sb = Qb.RSb(bb.parentId);
            if (!Sb) return bb.node.type === ES.Document ? this.newDocumentQueue.push(bb) : Vb.push(bb);
            bb.node.isShadow && (aS(Sb) || Sb.attachShadow({
              mode: "open"
            }), Sb = Sb.shadowRoot);
            let rb = null,
              fb = null;
            if (bb.previousId && (rb = Qb.RSb(bb.previousId)), bb.nextId && (fb = Qb.RSb(bb.nextId)), (bb => {
                let Lb = null;
                return bb.nextId && (Lb = Qb.RSb(bb.nextId)), null !== bb.nextId && void 0 !== bb.nextId && -1 !== bb.nextId && !Lb
              })(bb)) return Vb.push(bb);
            if (bb.node.rootId && !Qb.RSb(bb.node.rootId)) return;
            const mb = bb.node.rootId ? Qb.RSb(bb.node.rootId) : this.usingVirtualDom ? this.virtualDom : this.iframe.contentDocument;
            if (TS(Sb, Qb)) return void this.attachDocumentToIframe(bb, Sb);
            const Ab = (bb, Lb) => {
                if (!this.usingVirtualDom) {
                  Lf(bb);
                  for (const Qb of this.config.plugins || []) Qb.onBuild && Qb.onBuild(bb, {
                    id: Lb,
                    replayer: this
                  })
                }
              },
              Fb = YY(bb.node, {
                doc: mb,
                mirror: Qb,
                skipChild: !0,
                hackCss: !0,
                cache: this.cache,
                afterAppend: Ab
              });
            if (-1 === bb.previousId || -1 === bb.nextId) return void(Yb[bb.node.id] = {
              node: Fb,
              mutation: bb
            });
            const wb = Qb.getMeta(Sb);
            if (wb && wb.type === ES.Element && bb.node.type === ES.Text) {
              const bb = Array.isArray(Sb.childNodes) ? Sb.childNodes : Array.from(Sb.childNodes);
              if ("textarea" === wb.tagName)
                for (const Lb of bb) Lb.nodeType === Sb.TEXT_NODE && Sb.removeChild(Lb);
              else if ("style" === wb.tagName && 1 === bb.length)
                for (const Lb of bb) Lb.nodeType !== Sb.TEXT_NODE || Qb.hasNode(Lb) || (Fb.textContent = Lb.textContent, Sb.removeChild(Lb))
            } else if ((null == wb ? void 0 : wb.type) === ES.Document) {
              const Qb = Sb;
              bb.node.type === ES.DocumentType && (null == (Lb = Qb.childNodes[0]) ? void 0 : Lb.nodeType) === Node.DOCUMENT_TYPE_NODE && Qb.removeChild(Qb.childNodes[0]), "HTML" === Fb.nodeName && Qb.documentElement && Qb.removeChild(Qb.documentElement)
            }
            if (rb && rb.nextSibling && rb.nextSibling.parentNode ? Sb.insertBefore(Fb, rb.nextSibling) : fb && fb.parentNode ? Sb.contains(fb) ? Sb.insertBefore(Fb, fb) : Sb.insertBefore(Fb, null) : Sb.appendChild(Fb), Ab(Fb, bb.node.id), this.usingVirtualDom && "#text" === Fb.nodeName && "STYLE" === Sb.nodeName && (null == (Hb = Sb.rules) ? void 0 : Hb.length) > 0 && (Sb.rules = []), TS(Fb, this.mirror)) {
              const bb = this.mirror.getId(Fb),
                Lb = this.newDocumentQueue.find((Lb => Lb.parentId === bb));
              Lb && (this.attachDocumentToIframe(Lb, Fb), this.newDocumentQueue = this.newDocumentQueue.filter((bb => bb !== Lb)))
            }(bb.previousId || bb.nextId) && this.legacy_resolveMissingNode(Yb, Sb, Fb, bb)
          };
        bb.adds.forEach((bb => {
          Hb(bb)
        }));
        const Sb = Date.now();
        for (; Vb.length;) {
          const bb = XS(Vb);
          if (Vb.length = 0, Date.now() - Sb > 500) {
            this.warn("Timeout in the loop, please check the resolve tree data:", bb);
            break
          }
          for (const Lb of bb) {
            Qb.RSb(Lb.value.parentId) ? GS(Lb, (bb => {
              Hb(bb)
            })) : this.debug("Drop resolve tree since there is no parent for the root node.", Lb)
          }
        }
        Object.keys(Yb).length && Object.assign(this.legacy_missingNodeRetryMap, Yb), sS(bb.texts).forEach((Lb => {
          var Yb;
          const Vb = Qb.RSb(Lb.id);
          if (!Vb) {
            if (bb.removes.find((bb => bb.id === Lb.id))) return;
            return this.warnNodeNotFound(bb, Lb.id)
          }
          const Hb = Vb.parentElement;
          if (Lb.value && Hb && "STYLE" === Hb.tagName ? Vb.textContent = nQ(Lb.value, this.cache) : Vb.textContent = Lb.value, this.usingVirtualDom) {
            const bb = Vb.parentNode;
            (null == (Yb = null == bb ? void 0 : bb.rules) ? void 0 : Yb.length) > 0 && (bb.rules = [])
          }
        })), bb.attributes.forEach((Lb => {
          var Yb;
          const Vb = Qb.RSb(Lb.id);
          if (!Vb) {
            if (bb.removes.find((bb => bb.id === Lb.id))) return;
            return this.warnNodeNotFound(bb, Lb.id)
          }
          for (const bb in Lb.attributes)
            if ("string" === typeof bb) {
              const Sb = Lb.attributes[bb];
              if (null === Sb) Vb.removeAttribute(bb), "open" === bb && Qf(Vb, Lb);
              else if ("string" === typeof Sb) try {
                if ("_cssText" === bb && ("LINK" === Vb.nodeName || "STYLE" === Vb.nodeName)) try {
                  const bb = Qb.getMeta(Vb),
                    Yb = YY({
                      ...bb,
                      attributes: {
                        ...bb.attributes,
                        ...Lb.attributes
                      }
                    }, {
                      doc: Vb.ownerDocument,
                      mirror: Qb,
                      skipChild: !0,
                      hackCss: !0,
                      cache: this.cache
                    });
                  Object.assign(bb.attributes, Lb.attributes);
                  const Hb = Vb.nextSibling,
                    Sb = Vb.parentNode;
                  if (Yb && Sb) {
                    Sb.removeChild(Vb), Sb.insertBefore(Yb, Hb), Qb.replace(Lb.id, Yb);
                    break
                  }
                } catch (Hb) {}
                if ("value" === bb && "TEXTAREA" === Vb.nodeName) {
                  const bb = Vb;
                  bb.childNodes.forEach((Lb => bb.removeChild(Lb)));
                  const Lb = null == (Yb = Vb.ownerDocument) ? void 0 : Yb.createTextNode(Sb);
                  Lb && bb.appendChild(Lb)
                } else Vb.setAttribute(bb, Sb);
                "rr_open_mode" === bb && "DIALOG" === Vb.nodeName && Lf(Vb, Lb)
              } catch (rb) {
                this.warn("An error occurred may due to the checkout feature.", rb)
              } else if ("style" === bb) {
                const bb = Sb,
                  Lb = Vb;
                for (const Qb in bb)
                  if (!1 === bb[Qb]) Lb.style.removeProperty(Qb);
                  else if (bb[Qb] instanceof Array) {
                  const Yb = bb[Qb];
                  Lb.style.setProperty(Qb, Yb[0], Yb[1])
                } else {
                  const Yb = bb[Qb];
                  Lb.style.setProperty(Qb, Yb)
                }
              }
            }
        }))
      }
      applyScroll(bb, Lb) {
        var Qb, Yb;
        const Vb = this.mirror.RSb(bb.id);
        if (!Vb) return this.debugNodeNotFound(bb, bb.id);
        const Hb = this.mirror.getMeta(Vb);
        if (Vb === this.iframe.contentDocument) null == (Qb = this.iframe.contentWindow) || Qb.scrollTo({
          top: bb.y,
          left: bb.x,
          behavior: Lb ? "auto" : "smooth"
        });
        else if ((null == Hb ? void 0 : Hb.type) === ES.Document) null == (Yb = Vb.defaultView) || Yb.scrollTo({
          top: bb.y,
          left: bb.x,
          behavior: Lb ? "auto" : "smooth"
        });
        else try {
          Vb.scrollTo({
            top: bb.y,
            left: bb.x,
            behavior: Lb ? "auto" : "smooth"
          })
        } catch (Sb) {}
      }
      applyInput(bb) {
        const Lb = this.mirror.RSb(bb.id);
        if (!Lb) return this.debugNodeNotFound(bb, bb.id);
        try {
          Lb.checked = bb.isChecked, Lb.value = bb.text
        } catch (Qb) {}
      }
      applySelection(bb) {
        try {
          const Lb = new Set,
            Qb = bb.mk.map((bb => {
              let {
                start: Qb,
                startOffset: Yb,
                end: Vb,
                endOffset: Hb
              } = bb;
              const Sb = this.mirror.RSb(Qb),
                rb = this.mirror.RSb(Vb);
              if (!Sb || !rb) return;
              const fb = new Range;
              fb.setStart(Sb, Yb), fb.setEnd(rb, Hb);
              const mb = Sb.ownerDocument,
                Ab = null == mb ? void 0 : mb.getSelection();
              return Ab && Lb.add(Ab), {
                range: fb,
                selection: Ab
              }
            }));
          Lb.forEach((bb => bb.removeAllRanges())), Qb.forEach((bb => {
            var Lb;
            return bb && (null == (Lb = bb.selection) ? void 0 : Lb.addRange(bb.range))
          }))
        } catch (Lb) {}
      }
      applyStyleSheetMutation(bb) {
        var Lb;
        let Qb = null;
        bb.styleId ? Qb = this.styleMirror.getStyle(bb.styleId) : bb.id && (Qb = (null == (Lb = this.mirror.RSb(bb.id)) ? void 0 : Lb.sheet) || null), Qb && (bb.source === KS.StyleSheetRule ? this.applyStyleSheetRule(bb, Qb) : bb.source === KS.StyleDeclaration && this.applyStyleDeclaration(bb, Qb))
      }
      applyStyleSheetRule(bb, Lb) {
        var Qb, Yb, Vb, Hb;
        if (null == (Qb = bb.adds) || Qb.forEach((bb => {
            let {
              rule: Qb,
              index: Yb
            } = bb;
            try {
              if (Array.isArray(Yb)) {
                const {
                  positions: bb,
                  index: Vb
                } = NS(Yb), Hb = lS(Lb.cssRules, bb);
                null == Hb || Hb.insertRule(Qb, Vb)
              } else {
                const bb = void 0 === Yb ? void 0 : Math.min(Yb, Lb.cssRules.length);
                null == Lb || Lb.insertRule(Qb, bb)
              }
            } catch (Vb) {}
          })), null == (Yb = bb.removes) || Yb.forEach((bb => {
            let {
              index: Qb
            } = bb;
            try {
              if (Array.isArray(Qb)) {
                const {
                  positions: bb,
                  index: Yb
                } = NS(Qb), Vb = lS(Lb.cssRules, bb);
                null == Vb || Vb.deleteRule(Yb || 0)
              } else null == Lb || Lb.deleteRule(Qb)
            } catch (Yb) {}
          })), "string" === typeof bb.replace) try {
          null == (Vb = Lb.replace) || Vb.call(Lb, bb.replace)
        } catch (Sb) {}
        if ("string" === typeof bb.replaceSync) try {
          null == (Hb = Lb.replaceSync) || Hb.call(Lb, bb.replaceSync)
        } catch (Sb) {}
      }
      applyStyleDeclaration(bb, Lb) {
        if (bb.set) {
          const Qb = lS(Lb.rules, bb.index);
          (null == Qb ? void 0 : Qb.style) && Qb.style.setProperty(bb.set.property, bb.set.value, bb.set.priority)
        }
        if (bb.remove) {
          const Qb = lS(Lb.rules, bb.index);
          (null == Qb ? void 0 : Qb.style) && Qb.style.removeProperty(bb.remove.property)
        }
      }
      applyAdoptedStyleSheet(bb) {
        var Lb;
        const Qb = this.mirror.RSb(bb.id);
        if (!Qb) return;
        null == (Lb = bb.styles) || Lb.forEach((bb => {
          var Lb;
          let Yb = null,
            Vb = null;
          if (aS(Qb) ? Vb = (null == (Lb = Qb.ownerDocument) ? void 0 : Lb.defaultView) || null : "#document" === Qb.nodeName && (Vb = Qb.defaultView), Vb) try {
            Yb = new Vb.CSSStyleSheet, this.styleMirror.add(Yb, bb.styleId), this.applyStyleSheetRule({
              source: KS.StyleSheetRule,
              adds: bb.rules
            }, Yb)
          } catch (Hb) {}
        }));
        let Yb = 0;
        const Vb = (bb, Lb) => {
          const Qb = Lb.map((bb => this.styleMirror.getStyle(bb))).filter((bb => null !== bb));
          aS(bb) ? bb.shadowRoot.adoptedStyleSheets = Qb : "#document" === bb.nodeName && (bb.adoptedStyleSheets = Qb), Qb.length !== Lb.length && Yb < 10 && (setTimeout((() => Vb(bb, Lb)), 0 + 100 * Yb), Yb++)
        };
        Vb(Qb, bb.styleIds)
      }
      legacy_resolveMissingNode(bb, Lb, Qb, Yb) {
        const {
          previousId: Vb,
          nextId: Hb
        } = Yb, Sb = Vb && bb[Vb], rb = Hb && bb[Hb];
        if (Sb) {
          const {
            node: Yb,
            mutation: Vb
          } = Sb;
          Lb.insertBefore(Yb, Qb), delete bb[Vb.node.id], delete this.legacy_missingNodeRetryMap[Vb.node.id], (Vb.previousId || Vb.nextId) && this.legacy_resolveMissingNode(bb, Lb, Yb, Vb)
        }
        if (rb) {
          const {
            node: Yb,
            mutation: Vb
          } = rb;
          Lb.insertBefore(Yb, Qb.nextSibling), delete bb[Vb.node.id], delete this.legacy_missingNodeRetryMap[Vb.node.id], (Vb.previousId || Vb.nextId) && this.legacy_resolveMissingNode(bb, Lb, Yb, Vb)
        }
      }
      moveAndHover(bb, Lb, Qb, Yb, Vb) {
        const Hb = this.mirror.RSb(Qb);
        if (!Hb) return this.debugNodeNotFound(Vb, Qb);
        const Sb = iS(Hb, this.iframe),
          rb = bb * Sb.absoluteScale + Sb.x,
          fb = Lb * Sb.absoluteScale + Sb.y;
        this.mouse.style.left = `${rb}px`, this.mouse.style.top = `${fb}px`, Yb || this.drawMouseTail({
          x: rb,
          y: fb
        }), this.hoverElements(Hb)
      }
      drawMouseTail(bb) {
        if (!this.mouseTail) return;
        const {
          lineCap: Lb,
          lineWidth: Qb,
          strokeStyle: Yb,
          duration: Vb
        } = !0 === this.config.mouseTail ? Hf : Object.assign({}, Hf, this.config.mouseTail), Hb = () => {
          if (!this.mouseTail) return;
          const bb = this.mouseTail.getContext("2d");
          bb && this.tailPositions.length && (bb.clearRect(0, 0, this.mouseTail.width, this.mouseTail.height), bb.beginPath(), bb.lineWidth = Qb, bb.lineCap = Lb, bb.strokeStyle = Yb, bb.moveTo(this.tailPositions[0].x, this.tailPositions[0].y), this.tailPositions.forEach((Lb => bb.lineTo(Lb.x, Lb.y))), bb.stroke())
        };
        this.tailPositions.push(bb), Hb(), setTimeout((() => {
          this.tailPositions = this.tailPositions.filter((Lb => Lb !== bb)), Hb()
        }), Vb / this.speedService.state.context.timer.speed)
      }
      hoverElements(bb) {
        var Lb;
        null == (Lb = this.lastHoveredRootNode || this.iframe.contentDocument) || Lb.querySelectorAll(".\\:hover").forEach((bb => {
          bb.classList.remove(":hover")
        })), this.lastHoveredRootNode = bb.getRootNode();
        let Qb = bb;
        for (; Qb;) Qb.classList && Qb.classList.add(":hover"), Qb = Qb.parentElement
      }
      isUserInteraction(bb) {
        return bb.type === eS.IncrementalSnapshot && (bb.data.source > KS.Mutation && bb.data.source <= KS.Input)
      }
      backToNormal() {
        this.nextUserInteractionEvent = null, this.speedService.state.matches("normal") || (this.speedService.send({
          type: "BACK_TO_NORMAL"
        }), this.emitter.emit(IS.SkipEnd, {
          speed: this.speedService.state.context.normalSpeed
        }))
      }
      warnNodeNotFound(bb, Lb) {
        this.warn(`Node with id '${Lb}' not found. `, bb)
      }
      warnCanvasMutationFailed(bb, Lb) {
        this.warn("Has error on canvas update", Lb, "canvas mutation:", bb)
      }
      debugNodeNotFound(bb, Lb) {
        this.debug(`Node with id '${Lb}' not found. `, bb)
      }
      warn() {
        if (this.config.showWarning) {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.config.logger.warn(Vf, ...Lb)
        }
      }
      debug() {
        if (this.config.showDebug) {
          for (var bb = arguments.length, Lb = new Array(bb), Qb = 0; Qb < bb; Qb++) Lb[Qb] = arguments[Qb];
          this.config.logger.log(Vf, ...Lb)
        }
      }
    }
    const {
      addCustomEvent: ff
    } = er, {
      freezePage: mf
    } = er, {
      takeFullSnapshot: Af
    } = er
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);